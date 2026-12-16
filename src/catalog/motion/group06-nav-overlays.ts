import type { ComponentItem } from '../../engine/types';

export const MOTION_GROUP_06: ComponentItem[] = [
  // 112. Floating Magnetic Toolbar
  {
    slug: 'motion-floating-toolbar',
    section: 'motion',
    group: 'nav-overlays',
    titleZh: '悬浮磁吸工具栏',
    titleEn: 'Floating Magnetic Toolbar',
    summaryZh: '极简纯白悬浮胶囊工具栏，高光蓝宝石指示胶囊随速度产生弹性拉伸并磁吸滑行至激活图标。',
    summaryEn: 'Pure floating frosted pill toolbar with a glossy sapphire indicator capsule that elastically stretches and glides between tool icons.',
    tags: ['微交互', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '强调色', labelEn: 'Accent', type: 'color', defaultValue: '#1d74f5' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 320, min: 160, max: 520, step: 10 },
      { key: 'scale', labelZh: '组件缩放', labelEn: 'Scale', type: 'range', defaultValue: 1, min: 0.85, max: 1.25, step: 0.05 },
    ],
    html: `
      <div class="ft-wrap">
        <div class="ft-bar" role="toolbar" aria-label="Floating Magnetic Toolbar">
          <div class="ft-glow"></div>
          <div class="ft-pill"></div>
          <button class="ft-btn is-active" data-idx="0" aria-label="Select">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M6 4.5l12.5 7.2-5.4 1.6-2.5 5.4L6 4.5z"/></svg>
          </button>
          <button class="ft-btn" data-idx="1" aria-label="Frame">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round"><path d="M9 5v14M15 5v14M5 9h14M5 15h14"/></svg>
          </button>
          <button class="ft-btn" data-idx="2" aria-label="Vector">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4l5.5 7.5L12 19.5 6.5 11.5 12 4z"/><circle cx="12" cy="11.8" r="1.4" fill="currentColor" stroke="none"/></svg>
          </button>
          <button class="ft-btn" data-idx="3" aria-label="Layers">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5l8 4.2-8 4.2-8-4.2L12 5z"/><path d="M4 13.4l8 4.2 8-4.2"/><path d="M4 17l8 4.2 8-4.2"/></svg>
          </button>
          <button class="ft-btn" data-idx="4" aria-label="Spark">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4l1.9 6.1L20 12l-6.1 1.9L12 20l-1.9-6.1L4 12l6.1-1.9L12 4z"/></svg>
          </button>
        </div>
      </div>
    `,
    css: `
      .ft-wrap {
        display: flex;
        align-items: center;
        justify-content: center;
        transform-origin: center;
      }
      .ft-bar {
        position: relative;
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 9px 11px;
        border-radius: 999px;
        background: linear-gradient(180deg, #ffffff 0%, #f7f9fc 100%);
        border: 1px solid rgba(15, 23, 42, 0.065);
        box-shadow:
          0 22px 46px -14px rgba(15, 23, 42, 0.14),
          0 4px 12px -2px rgba(15, 23, 42, 0.05),
          inset 0 1.5px 0 rgba(255, 255, 255, 0.96);
      }
      [data-theme="dark"] .ft-bar {
        background: linear-gradient(180deg, #1b1e26 0%, #12141a 100%);
        border-color: rgba(255, 255, 255, 0.11);
        box-shadow:
          0 26px 52px -14px rgba(0, 0, 0, 0.78),
          inset 0 1px 0 rgba(255, 255, 255, 0.14);
      }
      .ft-glow {
        position: absolute;
        top: 50%;
        left: 0;
        width: 80px;
        height: 54px;
        margin-top: -21px;
        border-radius: 999px;
        background: radial-gradient(ellipse at center, color-mix(in srgb, var(--accent) 44%, transparent) 0%, transparent 72%);
        filter: blur(12px);
        pointer-events: none;
        will-change: transform, width;
      }
      .ft-pill {
        position: absolute;
        top: 9px;
        left: 0;
        height: 46px;
        border-radius: 999px;
        background: linear-gradient(
          180deg,
          color-mix(in srgb, var(--accent) 72%, #ffffff) 0%,
          var(--accent) 52%,
          color-mix(in srgb, var(--accent) 78%, #002166) 100%
        );
        box-shadow:
          0 10px 24px -4px color-mix(in srgb, var(--accent) 62%, transparent),
          0 2px 6px color-mix(in srgb, var(--accent) 34%, transparent),
          inset 0 1.5px 1px rgba(255, 255, 255, 0.56),
          inset 0 -1.5px 2px rgba(0, 24, 92, 0.28);
        pointer-events: none;
        transform-origin: center;
        will-change: transform, width;
      }
      .ft-pill::after {
        content: "";
        position: absolute;
        top: 3px;
        left: 16%;
        right: 16%;
        height: 40%;
        border-radius: 999px;
        background: linear-gradient(180deg, rgba(255, 255, 255, 0.42), rgba(255, 255, 255, 0));
      }
      .ft-btn {
        position: relative;
        z-index: 2;
        width: 56px;
        height: 46px;
        padding: 0;
        border: 0;
        background: transparent;
        color: #8f97a6;
        border-radius: 999px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: color 180ms ease, background 180ms ease, transform 150ms cubic-bezier(0.2, 0.8, 0.2, 1);
      }
      [data-theme="dark"] .ft-btn {
        color: #6f7787;
      }
      .ft-btn:not(.is-active):hover {
        color: #334155;
        background: rgba(15, 23, 42, 0.055);
      }
      [data-theme="dark"] .ft-btn:not(.is-active):hover {
        color: #e2e8f0;
        background: rgba(255, 255, 255, 0.075);
      }
      .ft-btn:not(.is-active):hover svg {
        transform: scale(1.06);
      }
      .ft-btn:active {
        transform: scale(0.96);
      }
      .ft-btn svg {
        width: 19px;
        height: 19px;
        transition: transform 220ms cubic-bezier(0.2, 0.8, 0.2, 1);
      }
      .ft-btn.is-active {
        color: #ffffff;
      }
      .ft-btn.is-active svg {
        filter: drop-shadow(0 1px 2px rgba(0, 32, 108, 0.28));
      }
    `,
    js: `
      const wrap = stage.querySelector('.ft-wrap');
      const bar = stage.querySelector('.ft-bar');
      const pill = stage.querySelector('.ft-pill');
      const glow = stage.querySelector('.ft-glow');
      const btns = Array.from(stage.querySelectorAll('.ft-btn'));

      let activeIdx = 0;
      let pressed = false;
      let idleTimer = 0.08;

      const xSpring = new FORMA.Spring(11, { stiffness: 320, damping: 25 });
      const wSpring = new FORMA.Spring(56, { stiffness: 320, damping: 25 });
      const pressSpring = new FORMA.Spring(1, { stiffness: 460, damping: 26 });
      const idle = FORMA.createIdleController(stage, 2200);

      function syncParams() {
        stage.style.setProperty('--accent', String(FORMA.params.accent || '#1d74f5'));
        const k = Number(FORMA.params.stiffness) || 320;
        const d = Math.round(Math.sqrt(k) * 1.42);
        xSpring.stiffness = k; xSpring.damping = d;
        wSpring.stiffness = k; wSpring.damping = d;
        const s = Number(FORMA.params.scale) || 1;
        wrap.style.transform = 'scale(' + s + ')';
      }

      function selectIdx(idx, snap) {
        activeIdx = idx;
        const btn = btns[idx];
        if (!btn) return;
        const tx = btn.offsetLeft;
        const tw = btn.offsetWidth;
        if (snap) { xSpring.snap(tx); wSpring.snap(tw); }
        else { xSpring.set(tx); wSpring.set(tw); }
        btns.forEach((b, i) => b.classList.toggle('is-active', i === idx));
      }

      btns.forEach((btn, idx) => {
        btn.addEventListener('pointerdown', () => {
          idle.markInput();
          if (idx === activeIdx) {
            pressed = true;
            pressSpring.set(0.94);
          }
        });
        btn.addEventListener('click', () => {
          idle.markInput();
          selectIdx(idx, false);
          pressSpring.impulse(-1.4);
        });
      });

      window.addEventListener('pointerup', () => {
        if (pressed) {
          pressed = false;
          pressSpring.set(1);
        }
      });

      syncParams();
      selectIdx(0, true);
      FORMA.onUpdate(syncParams);

      FORMA.createLoop(({ dt }) => {
        if (idle.idle) {
          idleTimer += dt;
          if (idleTimer >= 0.85) {
            idleTimer = 0;
            selectIdx((activeIdx + 1) % btns.length, false);
          }
        }
        const x = xSpring.step(dt);
        const w = wSpring.step(dt);
        const p = pressSpring.step(dt);
        const vel = Math.abs(xSpring.velocity);
        const extraW = Math.min(vel * 0.042, 26);
        const stretchX = 1 + Math.min(vel * 0.00055, 0.16);
        const squashY = 1 - Math.min(vel * 0.00024, 0.07);
        const dirShift = xSpring.velocity > 0 ? -extraW * 0.55 : -extraW * 0.45;
        const drawW = w + extraW;
        const drawX = x + dirShift;

        pill.style.width = drawW.toFixed(2) + 'px';
        pill.style.transform =
          'translate3d(' + drawX.toFixed(2) + 'px, 0, 0) scale(' + (p * stretchX).toFixed(4) + ',' + (p * squashY).toFixed(4) + ')';
        glow.style.width = (drawW + 28).toFixed(2) + 'px';
        glow.style.transform = 'translate3d(' + (drawX - 14).toFixed(2) + 'px, 0, 0)';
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
    summaryZh: '三张暗黑玻璃仪表卡片在三维透视中叠加展开扇面，激活主卡伴随天蓝辉光柱图与柔和阻尼倾角呼吸。',
    summaryEn: 'Three dark obsidian dashboard cards fanning in 3D perspective with glowing sky-blue metric bars and damped spatial depth.',
    tags: ['3D 动效', '卡片', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '强调色', labelEn: 'Accent', type: 'color', defaultValue: '#38bdf8' },
      { key: 'spread', labelZh: '扇面张角', labelEn: 'Fan Spread', type: 'range', defaultValue: 1, min: 0.5, max: 1.4, step: 0.05 },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 220, min: 120, max: 420, step: 10 },
    ],
    html: `
      <div class="scf-stage">
        <div class="scf-ambient"></div>
        <div class="scf-card" data-card="0">
          <div class="scf-head">
            <span class="scf-dot"></span>
            <div class="scf-lines"><i class="scf-l1"></i><i class="scf-l2"></i></div>
          </div>
          <div class="scf-bars">
            <span style="height:38%"></span>
            <span style="height:64%"></span>
            <span class="is-hi" style="height:56%"></span>
            <span style="height:46%"></span>
            <span style="height:32%"></span>
          </div>
        </div>
        <div class="scf-card is-focus" data-card="1">
          <div class="scf-head">
            <span class="scf-dot"></span>
            <div class="scf-lines"><i class="scf-l1"></i><i class="scf-l2"></i></div>
          </div>
          <div class="scf-bars">
            <span style="height:30%"></span>
            <span style="height:48%"></span>
            <span class="is-hi" style="height:82%"></span>
            <span style="height:42%"></span>
            <span style="height:62%"></span>
          </div>
        </div>
        <div class="scf-card" data-card="2">
          <div class="scf-head">
            <span class="scf-dot"></span>
            <div class="scf-lines"><i class="scf-l1"></i><i class="scf-l2"></i></div>
          </div>
          <div class="scf-bars">
            <span style="height:42%"></span>
            <span class="is-hi" style="height:66%"></span>
            <span style="height:52%"></span>
            <span style="height:36%"></span>
            <span style="height:48%"></span>
          </div>
        </div>
      </div>
    `,
    css: `
      .scf-stage {
        position: relative;
        width: min(440px, 92vw);
        height: 240px;
        perspective: 1100px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .scf-ambient {
        position: absolute;
        width: 240px;
        height: 110px;
        border-radius: 50%;
        background: radial-gradient(ellipse at center, color-mix(in srgb, var(--accent) 26%, transparent) 0%, transparent 72%);
        filter: blur(22px);
        transform: translateY(34px);
        pointer-events: none;
      }
      .scf-card {
        position: absolute;
        width: 196px;
        height: 124px;
        padding: 15px 16px 14px;
        border-radius: 17px;
        background: linear-gradient(160deg, #1b2431 0%, #0e131b 58%, #090d13 100%);
        border: 1px solid rgba(255, 255, 255, 0.1);
        box-shadow:
          0 24px 48px -14px rgba(0, 0, 0, 0.85),
          inset 0 1px 0 rgba(255, 255, 255, 0.14);
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        cursor: pointer;
        transform-style: preserve-3d;
        will-change: transform, opacity;
      }
      [data-theme="light"] .scf-card {
        background: linear-gradient(160deg, #ffffff 0%, #f1f5f9 100%);
        border-color: rgba(15, 23, 42, 0.1);
        box-shadow: 0 22px 44px -14px rgba(15, 23, 42, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.95);
      }
      .scf-card.is-focus {
        border-color: color-mix(in srgb, var(--accent) 22%, rgba(255, 255, 255, 0.16));
        box-shadow:
          0 28px 54px -12px rgba(0, 0, 0, 0.9),
          0 0 36px -10px color-mix(in srgb, var(--accent) 28%, transparent),
          inset 0 1px 0 color-mix(in srgb, var(--accent) 44%, rgba(255, 255, 255, 0.32));
      }
      .scf-card::before {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: 17px;
        background: radial-gradient(155px circle at 28% -8%, color-mix(in srgb, var(--accent) 24%, rgba(255, 255, 255, 0.08)), transparent 68%);
        opacity: 0.4;
        pointer-events: none;
        transition: opacity 260ms ease;
      }
      .scf-card.is-focus::before {
        opacity: 1;
      }
      .scf-head {
        position: relative;
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .scf-dot {
        width: 11px;
        height: 11px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.22);
        flex-shrink: 0;
        transition: background 240ms ease, box-shadow 240ms ease;
      }
      .scf-card.is-focus .scf-dot {
        background: var(--accent);
        box-shadow: 0 0 12px color-mix(in srgb, var(--accent) 85%, transparent);
      }
      .scf-lines {
        display: flex;
        flex-direction: column;
        gap: 5px;
        flex: 1;
      }
      .scf-l1, .scf-l2 {
        display: block;
        border-radius: 99px;
      }
      .scf-l1 {
        width: 58%;
        height: 4px;
        background: rgba(255, 255, 255, 0.3);
      }
      .scf-card.is-focus .scf-l1 {
        background: rgba(236, 245, 255, 0.82);
      }
      .scf-l2 {
        width: 34%;
        height: 3px;
        background: rgba(255, 255, 255, 0.12);
      }
      [data-theme="light"] .scf-l1 { background: rgba(15, 23, 42, 0.55); }
      [data-theme="light"] .scf-l2 { background: rgba(15, 23, 42, 0.18); }
      .scf-bars {
        position: relative;
        height: 44px;
        display: grid;
        grid-template-columns: repeat(5, 1fr);
        align-items: end;
        gap: 7px;
      }
      .scf-bars span {
        display: block;
        border-radius: 4px;
        background: rgba(255, 255, 255, 0.09);
        transition: background 260ms ease, box-shadow 260ms ease, height 380ms cubic-bezier(0.2, 0.8, 0.2, 1);
      }
      [data-theme="light"] .scf-bars span {
        background: rgba(15, 23, 42, 0.08);
      }
      .scf-card.is-focus .scf-bars span.is-hi {
        background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 76%, #ffffff) 0%, var(--accent) 100%);
        box-shadow: 0 0 18px color-mix(in srgb, var(--accent) 68%, transparent);
      }
      .scf-card:not(.is-focus) .scf-bars span.is-hi {
        background: color-mix(in srgb, var(--accent) 34%, rgba(255, 255, 255, 0.08));
      }
    `,
    js: `
      const wrap = stage.querySelector('.scf-stage');
      const cards = Array.from(stage.querySelectorAll('.scf-card'));
      const hiBars = cards.map((c) => c.querySelector('.scf-bars .is-hi'));
      const idle = FORMA.createIdleController(stage, 2200);

      let focusIdx = 1;
      let targetSpread = 0.88;
      let pointerX = 0;
      let pointerY = 0;

      const spreadSpring = new FORMA.Spring(0.55, { stiffness: 220, damping: 21 });
      const focusSprings = cards.map((_, i) => new FORMA.Spring(i === 1 ? 1 : 0, { stiffness: 240, damping: 22 }));
      const txSpring = new FORMA.Spring(0, { stiffness: 180, damping: 20 });
      const tySpring = new FORMA.Spring(0, { stiffness: 180, damping: 20 });

      function syncParams() {
        stage.style.setProperty('--accent', String(FORMA.params.accent || '#38bdf8'));
        const k = Number(FORMA.params.stiffness) || 220;
        const d = Math.round(Math.sqrt(k) * 1.42);
        spreadSpring.stiffness = k; spreadSpring.damping = d;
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
          targetSpread = 1.08;
          setFocus(idx);
        });
        card.addEventListener('click', () => {
          idle.markInput();
          targetSpread = 1.12;
          setFocus(idx);
        });
      });

      wrap.addEventListener('pointermove', (e) => {
        idle.markInput();
        const r = wrap.getBoundingClientRect();
        pointerX = ((e.clientX - r.left) / r.width - 0.5) * 2;
        pointerY = ((e.clientY - r.top) / r.height - 0.5) * 2;
      });
      wrap.addEventListener('pointerleave', () => {
        pointerX = 0;
        pointerY = 0;
        targetSpread = 0.92;
      });

      syncParams();
      setFocus(1);
      FORMA.onUpdate(syncParams);

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          const wave = Math.sin(elapsed * 1.65);
          targetSpread = 0.72 + 0.36 * (0.5 + 0.5 * wave);
          pointerX = Math.sin(elapsed * 1.15) * 0.48;
          pointerY = Math.cos(elapsed * 0.9) * 0.26;
          if (hiBars[1]) {
            const bh = 38 + 48 * (0.5 + 0.5 * Math.sin(elapsed * 2.4 - 0.6));
            hiBars[1].style.height = bh.toFixed(1) + '%';
          }
        }
        spreadSpring.set(targetSpread);
        txSpring.set(pointerX);
        tySpring.set(pointerY);

        const open = spreadSpring.step(dt) * (Number(FORMA.params.spread) || 1);
        const px = txSpring.step(dt);
        const py = tySpring.step(dt);

        cards.forEach((card, i) => {
          const slot = i - 1;
          const f = focusSprings[i].step(dt);
          const tx = slot * (104 * open) + px * (10 + f * 8);
          const ty = Math.abs(slot) * (12 * open) - f * 10 + py * 6;
          const tz = f * 48 - Math.abs(slot) * 32;
          const rz = slot * (11 * open) + px * 2.2;
          const ry = -slot * (15 * open) + px * 11;
          const rx = -py * 8;
          const sc = 0.9 + f * 0.12;
          const op = 0.66 + f * 0.34;
          card.style.opacity = op.toFixed(3);
          card.style.zIndex = String(10 + Math.round(f * 10) - Math.abs(slot));
          card.style.transform =
            'translate3d(' + tx.toFixed(2) + 'px,' + ty.toFixed(2) + 'px,' + tz.toFixed(2) + 'px) ' +
            'rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg) rotateZ(' + rz.toFixed(2) + 'deg) scale(' + sc.toFixed(4) + ')';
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
    summaryZh: '蓝宝石光泽圆形悬浮按钮在原位通过阻尼弹簧水平舒展为发光快捷胶囊栏，加号平滑旋转为关闭图标并揭示快捷动作。',
    summaryEn: 'Glossy sapphire circular floating action button morphing horizontally into a luminous quick-action pill toolbar with spring continuity.',
    tags: ['微交互', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '强调色', labelEn: 'Accent', type: 'color', defaultValue: '#1d74f5' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 280, min: 150, max: 460, step: 10 },
      { key: 'damping', labelZh: '阻尼系数', labelEn: 'Damping', type: 'range', defaultValue: 22, min: 14, max: 36, step: 1 },
    ],
    html: `
      <div class="mf-shell">
        <div class="mf-halo"></div>
        <div class="mf-pill" role="toolbar" aria-label="Quick Action FAB">
          <div class="mf-sheen"></div>
          <button class="mf-trigger" type="button" aria-label="Toggle Actions">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round"><path d="M12 5.5v13M5.5 12h13"/></svg>
          </button>
          <div class="mf-sep"></div>
          <div class="mf-actions">
            <button class="mf-act" type="button" aria-label="Duplicate">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="8.5" y="8.5" width="9.5" height="9.5" rx="2"/><path d="M6 15.5V7a2 2 0 012-2h8.5"/></svg>
            </button>
            <button class="mf-act" type="button" aria-label="Upload">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 18V6"/><path d="M7.5 10.5L12 6l4.5 4.5"/></svg>
            </button>
            <button class="mf-act" type="button" aria-label="Bookmark">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M7 5.5a1.5 1.5 0 011.5-1.5h7A1.5 1.5 0 0117 5.5v14l-5-3.2-5 3.2v-14z"/></svg>
            </button>
          </div>
        </div>
      </div>
    `,
    css: `
      .mf-shell {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
        width: 300px;
        height: 150px;
      }
      .mf-halo {
        position: absolute;
        height: 62px;
        border-radius: 999px;
        background: radial-gradient(ellipse at center, color-mix(in srgb, var(--accent) 46%, transparent) 0%, transparent 74%);
        filter: blur(18px);
        transform: translateY(14px);
        pointer-events: none;
        will-change: width, opacity;
      }
      .mf-pill {
        position: relative;
        height: 58px;
        border-radius: 999px;
        overflow: hidden;
        background: linear-gradient(
          180deg,
          color-mix(in srgb, var(--accent) 68%, #ffffff) 0%,
          var(--accent) 52%,
          color-mix(in srgb, var(--accent) 78%, #002375) 100%
        );
        box-shadow:
          0 16px 34px -6px color-mix(in srgb, var(--accent) 58%, transparent),
          0 4px 12px color-mix(in srgb, var(--accent) 28%, transparent),
          inset 0 1.5px 1.5px rgba(255, 255, 255, 0.54),
          inset 0 -2px 3px rgba(0, 22, 84, 0.3);
        display: flex;
        align-items: center;
        cursor: pointer;
        will-change: width, transform;
      }
      .mf-sheen {
        position: absolute;
        inset: 0;
        background: linear-gradient(125deg, rgba(255,255,255,0.34) 0%, rgba(255,255,255,0.08) 38%, transparent 60%);
        pointer-events: none;
      }
      .mf-trigger {
        position: relative;
        z-index: 2;
        width: 58px;
        height: 58px;
        flex-shrink: 0;
        border: 0;
        background: transparent;
        color: #ffffff;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
      }
      .mf-trigger svg {
        width: 21px;
        height: 21px;
        will-change: transform;
      }
      .mf-sep {
        width: 1px;
        height: 22px;
        background: rgba(255, 255, 255, 0.24);
        flex-shrink: 0;
        will-change: opacity;
      }
      .mf-actions {
        position: relative;
        z-index: 2;
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 0 14px 0 10px;
      }
      .mf-act {
        width: 44px;
        height: 44px;
        border: 0;
        border-radius: 999px;
        background: transparent;
        color: rgba(255, 255, 255, 0.94);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: background 160ms ease;
        will-change: transform, opacity;
      }
      .mf-act:hover {
        background: rgba(255, 255, 255, 0.16);
      }
      .mf-act svg {
        width: 19px;
        height: 19px;
      }
    `,
    js: `
      const pill = stage.querySelector('.mf-pill');
      const halo = stage.querySelector('.mf-halo');
      const trigger = stage.querySelector('.mf-trigger');
      const plusSvg = trigger.querySelector('svg');
      const sep = stage.querySelector('.mf-sep');
      const acts = Array.from(stage.querySelectorAll('.mf-act'));
      const idle = FORMA.createIdleController(stage, 2300);

      let isOpen = false;
      const openSpring = new FORMA.Spring(0, { stiffness: 280, damping: 22 });
      const pressSpring = new FORMA.Spring(1, { stiffness: 440, damping: 24 });

      function syncParams() {
        stage.style.setProperty('--accent', String(FORMA.params.accent || '#1d74f5'));
        openSpring.stiffness = Number(FORMA.params.stiffness) || 280;
        openSpring.damping = Number(FORMA.params.damping) || 22;
      }

      function toggle(force) {
        isOpen = typeof force === 'boolean' ? force : !isOpen;
        openSpring.set(isOpen ? 1 : 0);
      }

      pill.addEventListener('pointerdown', () => {
        idle.markInput();
        pressSpring.set(0.96);
      });
      window.addEventListener('pointerup', () => pressSpring.set(1));

      trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        idle.markInput();
        toggle();
      });
      pill.addEventListener('click', () => {
        idle.markInput();
        if (!isOpen) toggle(true);
      });
      acts.forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          idle.markInput();
          pressSpring.impulse(-1.4);
          toggle(false);
        });
      });

      syncParams();
      openSpring.snap(0);
      FORMA.onUpdate(syncParams);

      let idleClock = 1.45;
      FORMA.createLoop(({ dt }) => {
        if (idle.idle) {
          idleClock += dt;
          const threshold = isOpen ? 2.55 : 2.25;
          if (idleClock >= threshold) {
            idleClock = 0;
            toggle(!isOpen);
          }
        }
        const t = FORMA.clamp(openSpring.step(dt), -0.04, 1.1);
        const tc = FORMA.clamp(t, 0, 1);
        const sc = pressSpring.step(dt);

        const w = FORMA.lerp(58, 228, t);
        pill.style.width = w.toFixed(2) + 'px';
        pill.style.transform = 'scale(' + sc.toFixed(4) + ')';
        halo.style.width = (w + 34).toFixed(2) + 'px';
        halo.style.opacity = (0.68 + tc * 0.28).toFixed(3);

        plusSvg.style.transform = 'rotate(' + (t * 45).toFixed(2) + 'deg)';
        sep.style.opacity = FORMA.smoothstep(0.35, 0.85, tc).toFixed(3);

        acts.forEach((el, idx) => {
          const st = FORMA.smoothstep(0.24 + idx * 0.14, 0.72 + idx * 0.12, tc);
          el.style.opacity = st.toFixed(3);
          el.style.transform = 'translateX(' + ((1 - st) * -14).toFixed(2) + 'px) scale(' + (0.76 + st * 0.24).toFixed(3) + ')';
          el.style.pointerEvents = tc > 0.55 ? 'auto' : 'none';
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
    summaryZh: '极简暗黑垂直光轨导航卡片，白炽天蓝信标沿细轨阻尼滑行并点亮当前章节胶囊与冷光晕。',
    summaryEn: 'Minimalist dark vertical section rail card with a luminous white-cyan beacon gliding along a hairline track and illuminating the active bar.',
    tags: ['暗黑质感', '弹簧动画', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '光轨主色', labelEn: 'Beacon Accent', type: 'color', defaultValue: '#38bdf8' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 300, min: 150, max: 480, step: 10 },
      { key: 'glow', labelZh: '光晕强度', labelEn: 'Glow Intensity', type: 'range', defaultValue: 1, min: 0.3, max: 1.6, step: 0.1 },
    ],
    html: `
      <div class="br-wrap">
        <div class="br-spill"></div>
        <div class="br-card">
          <div class="br-rail">
            <div class="br-track"></div>
            <div class="br-bloom"></div>
            <div class="br-beacon"></div>
          </div>
          <div class="br-rows">
            <div class="br-active-pill"></div>
            <button class="br-row is-active" data-i="0" type="button" aria-label="Section 1"><span style="width:66%"></span></button>
            <button class="br-row" data-i="1" type="button" aria-label="Section 2"><span style="width:54%"></span></button>
            <button class="br-row" data-i="2" type="button" aria-label="Section 3"><span style="width:76%"></span></button>
            <button class="br-row" data-i="3" type="button" aria-label="Section 4"><span style="width:50%"></span></button>
            <button class="br-row" data-i="4" type="button" aria-label="Section 5"><span style="width:70%"></span></button>
          </div>
        </div>
      </div>
    `,
    css: `
      .br-wrap {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .br-spill {
        position: absolute;
        left: -26px;
        top: 0;
        width: 110px;
        height: 110px;
        margin-top: -55px;
        border-radius: 50%;
        background: radial-gradient(circle, color-mix(in srgb, var(--accent) 28%, transparent) 0%, transparent 72%);
        filter: blur(18px);
        pointer-events: none;
        will-change: transform, opacity;
      }
      .br-card {
        position: relative;
        width: 212px;
        padding: 22px 20px 22px 22px;
        border-radius: 22px;
        background: linear-gradient(180deg, #131720 0%, #0b0e14 100%);
        border: 1px solid rgba(255, 255, 255, 0.09);
        box-shadow:
          0 28px 56px -14px rgba(0, 0, 0, 0.82),
          inset 0 1px 0 rgba(255, 255, 255, 0.12);
        display: flex;
        align-items: stretch;
        gap: 14px;
      }
      [data-theme="light"] .br-card {
        background: linear-gradient(180deg, #ffffff 0%, #f4f7fb 100%);
        border-color: rgba(15, 23, 42, 0.09);
        box-shadow: 0 24px 48px -14px rgba(15, 23, 42, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.95);
      }
      .br-rail {
        position: relative;
        width: 12px;
        flex-shrink: 0;
      }
      .br-track {
        position: absolute;
        top: 8px;
        bottom: 8px;
        left: 50%;
        width: 1.5px;
        margin-left: -0.75px;
        border-radius: 99px;
        background: rgba(255, 255, 255, 0.12);
      }
      [data-theme="light"] .br-track { background: rgba(15, 23, 42, 0.12); }
      .br-bloom {
        position: absolute;
        top: 0;
        left: 50%;
        width: 56px;
        height: 56px;
        margin-left: -28px;
        margin-top: -28px;
        border-radius: 50%;
        background: radial-gradient(circle, color-mix(in srgb, var(--accent) 44%, transparent) 0%, transparent 66%);
        pointer-events: none;
        will-change: transform, opacity;
      }
      .br-beacon {
        position: absolute;
        top: 0;
        left: 50%;
        width: 2.5px;
        height: 16px;
        margin-left: -1.25px;
        margin-top: -8px;
        border-radius: 99px;
        background: #f6fcff;
        box-shadow:
          0 0 6px #ffffff,
          0 0 14px color-mix(in srgb, var(--accent) 92%, transparent),
          0 0 26px color-mix(in srgb, var(--accent) 62%, transparent);
        pointer-events: none;
        will-change: transform;
      }
      .br-rows {
        position: relative;
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .br-active-pill {
        position: absolute;
        left: 0;
        right: 0;
        top: 0;
        height: 32px;
        border-radius: 9px;
        background: rgba(255, 255, 255, 0.045);
        border: 1px solid color-mix(in srgb, var(--accent) 20%, rgba(255, 255, 255, 0.08));
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06);
        pointer-events: none;
        will-change: transform;
      }
      [data-theme="light"] .br-active-pill {
        background: color-mix(in srgb, var(--accent) 10%, transparent);
        border-color: color-mix(in srgb, var(--accent) 26%, transparent);
      }
      .br-row {
        position: relative;
        z-index: 2;
        height: 32px;
        padding: 0 11px;
        border: 0;
        border-radius: 9px;
        background: transparent;
        display: flex;
        align-items: center;
        cursor: pointer;
        transition: background 180ms ease, transform 150ms cubic-bezier(0.2, 0.8, 0.2, 1);
      }
      .br-row:not(.is-active):hover {
        background: rgba(255, 255, 255, 0.045);
      }
      [data-theme="light"] .br-row:not(.is-active):hover {
        background: rgba(15, 23, 42, 0.045);
      }
      .br-row:not(.is-active):hover span {
        background: rgba(255, 255, 255, 0.42);
        transform: translateX(2px);
      }
      [data-theme="light"] .br-row:not(.is-active):hover span {
        background: rgba(15, 23, 42, 0.42);
      }
      .br-row:active {
        transform: scale(0.97);
      }
      .br-row span {
        display: block;
        height: 4px;
        border-radius: 99px;
        background: rgba(255, 255, 255, 0.16);
        transition: background 220ms ease, box-shadow 220ms ease, transform 220ms ease;
      }
      [data-theme="light"] .br-row span {
        background: rgba(15, 23, 42, 0.16);
      }
      .br-row.is-active span {
        background: #f2f8ff;
        box-shadow: 0 0 12px color-mix(in srgb, var(--accent) 62%, transparent);
        transform: translateX(2px);
      }
      [data-theme="light"] .br-row.is-active span {
        background: var(--accent);
      }
    `,
    js: `
      const card = stage.querySelector('.br-card');
      const rows = Array.from(stage.querySelectorAll('.br-row'));
      const beacon = stage.querySelector('.br-beacon');
      const bloom = stage.querySelector('.br-bloom');
      const spill = stage.querySelector('.br-spill');
      const activePill = stage.querySelector('.br-active-pill');
      const idle = FORMA.createIdleController(stage, 2200);

      let active = 1;
      const ySpring = new FORMA.Spring(54, { stiffness: 300, damping: 24 });
      const pressSpring = new FORMA.Spring(1, { stiffness: 460, damping: 26 });

      function syncParams() {
        stage.style.setProperty('--accent', String(FORMA.params.accent || '#38bdf8'));
        const k = Number(FORMA.params.stiffness) || 300;
        ySpring.stiffness = k;
        ySpring.damping = Math.round(Math.sqrt(k) * 1.4);
        const g = FORMA.clamp(Number(FORMA.params.glow) || 1, 0.2, 1.6);
        bloom.style.opacity = String(g);
        spill.style.opacity = String(g * 0.9);
      }

      function select(idx, snap) {
        active = idx;
        const row = rows[idx];
        const targetY = row.offsetTop + row.offsetHeight / 2;
        if (snap) ySpring.snap(targetY);
        else ySpring.set(targetY);
        rows.forEach((r, i) => r.classList.toggle('is-active', i === idx));
      }

      rows.forEach((row, i) => {
        row.addEventListener('pointerdown', () => {
          idle.markInput();
          if (i === active) pressSpring.set(0.96);
        });
        row.addEventListener('click', () => {
          idle.markInput();
          select(i, false);
          pressSpring.impulse(-1.2);
        });
      });
      window.addEventListener('pointerup', () => pressSpring.set(1));

      syncParams();
      select(1, true);
      FORMA.onUpdate(syncParams);

      let tClock = 0.0;
      FORMA.createLoop(({ dt }) => {
        if (idle.idle) {
          tClock += dt;
          if (tClock >= 0.85) {
            tClock = 0;
            select((active + 1) % rows.length, false);
          }
        }
        const y = ySpring.step(dt);
        const p = pressSpring.step(dt);
        const stretch = 1 + Math.min(Math.abs(ySpring.velocity) * 0.0014, 0.52);
        beacon.style.transform = 'translate3d(0,' + y.toFixed(2) + 'px,0) scaleY(' + stretch.toFixed(3) + ')';
        bloom.style.transform = 'translate3d(0,' + y.toFixed(2) + 'px,0)';
        spill.style.transform = 'translate3d(0,' + (y + 22).toFixed(2) + 'px,0)';
        activePill.style.transform = 'translate3d(0,' + (y - 16).toFixed(2) + 'px,0) scale(' + p.toFixed(4) + ')';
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
    summaryZh: '极简苹果移动端视口阻尼底栏抽屉，随三档高度弹簧吸附联动背景卡片景深缩放与前景亮蓝卡片渐显。',
    summaryEn: 'Minimalist iOS viewport bottom sheet snapping across three spring detents with background depth scale and luminous hero card reveal.',
    tags: ['弹簧动画', '交互', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '强调色', labelEn: 'Accent', type: 'color', defaultValue: '#1d74f5' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 260, min: 150, max: 460, step: 10 },
      { key: 'damping', labelZh: '阻尼系数', labelEn: 'Damping', type: 'range', defaultValue: 24, min: 14, max: 36, step: 1 },
    ],
    html: `
      <div class="sd-phone">
        <div class="sd-bg">
          <div class="sd-bg-card">
            <div class="sd-bg-head">
              <span class="sd-avatar"></span>
              <div class="sd-bg-lines">
                <i class="sd-bl1"></i>
                <i class="sd-bl2"></i>
              </div>
            </div>
          </div>
          <div class="sd-scrim"></div>
        </div>
        <div class="sd-sheet">
          <div class="sd-handle-area"><div class="sd-handle"></div></div>
          <div class="sd-title-bar"></div>
          <div class="sd-hero">
            <i class="sd-hl1"></i>
            <i class="sd-hl2"></i>
          </div>
          <div class="sd-tiles">
            <div class="sd-tile"></div>
            <div class="sd-tile"></div>
          </div>
        </div>
      </div>
    `,
    css: `
      .sd-phone {
        position: relative;
        width: 218px;
        height: 256px;
        border-radius: 30px;
        overflow: hidden;
        background: #dfe4ec;
        border: 1px solid rgba(15, 23, 42, 0.08);
        box-shadow:
          0 28px 56px -14px rgba(15, 23, 42, 0.16),
          0 6px 16px -4px rgba(15, 23, 42, 0.06);
      }
      [data-theme="dark"] .sd-phone {
        background: #14171f;
        border-color: rgba(255, 255, 255, 0.11);
        box-shadow: 0 28px 58px -12px rgba(0, 0, 0, 0.85);
      }
      .sd-bg {
        position: absolute;
        inset: 0;
        padding: 16px;
        background: linear-gradient(180deg, #e5e9f1 0%, #d4dbe6 100%);
      }
      [data-theme="dark"] .sd-bg {
        background: linear-gradient(180deg, #1b202b 0%, #11151d 100%);
      }
      .sd-bg-card {
        width: 100%;
        height: 118px;
        border-radius: 18px;
        padding: 15px 14px;
        background: rgba(255, 255, 255, 0.62);
        border: 1px solid rgba(255, 255, 255, 0.72);
        transform-origin: center top;
        will-change: transform, opacity;
      }
      [data-theme="dark"] .sd-bg-card {
        background: rgba(255, 255, 255, 0.06);
        border-color: rgba(255, 255, 255, 0.08);
      }
      .sd-bg-head {
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .sd-avatar {
        width: 17px;
        height: 17px;
        border-radius: 50%;
        background: linear-gradient(180deg, #38bdf8 0%, #0ea5e9 100%);
        box-shadow: 0 2px 6px rgba(14, 165, 233, 0.35);
        flex-shrink: 0;
      }
      .sd-bg-lines {
        display: flex;
        flex-direction: column;
        gap: 5px;
        flex: 1;
      }
      .sd-bl1, .sd-bl2 {
        display: block;
        border-radius: 99px;
      }
      .sd-bl1 { width: 66%; height: 4px; background: rgba(15, 23, 42, 0.42); }
      .sd-bl2 { width: 42%; height: 3.5px; background: rgba(15, 23, 42, 0.14); }
      [data-theme="dark"] .sd-bl1 { background: rgba(255, 255, 255, 0.45); }
      [data-theme="dark"] .sd-bl2 { background: rgba(255, 255, 255, 0.16); }
      .sd-scrim {
        position: absolute;
        inset: 0;
        background: rgba(15, 23, 42, 0.24);
        pointer-events: none;
        will-change: opacity;
      }
      .sd-sheet {
        position: absolute;
        left: 0;
        right: 0;
        top: 0;
        height: 256px;
        border-radius: 24px 24px 0 0;
        background: #ffffff;
        box-shadow:
          0 -10px 28px -6px rgba(15, 23, 42, 0.12),
          inset 0 1px 0 rgba(255, 255, 255, 0.96);
        padding: 0 16px 16px;
        cursor: grab;
        touch-action: none;
        will-change: transform;
      }
      [data-theme="dark"] .sd-sheet {
        background: #1c2029;
        box-shadow: 0 -12px 30px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.12);
      }
      .sd-sheet:active { cursor: grabbing; }
      .sd-handle-area {
        height: 24px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .sd-handle {
        width: 34px;
        height: 4px;
        border-radius: 99px;
        background: color-mix(in srgb, var(--accent) 44%, #cbd5e1);
      }
      .sd-title-bar {
        width: 52%;
        height: 5.5px;
        border-radius: 99px;
        background: #141821;
        margin: 4px 0 14px;
      }
      [data-theme="dark"] .sd-title-bar {
        background: #f1f5f9;
      }
      .sd-hero {
        height: 54px;
        border-radius: 15px;
        padding: 13px 14px;
        background: linear-gradient(
          135deg,
          color-mix(in srgb, var(--accent) 68%, #ffffff) 0%,
          var(--accent) 62%,
          color-mix(in srgb, var(--accent) 84%, #002a80) 100%
        );
        box-shadow: 0 10px 22px -8px color-mix(in srgb, var(--accent) 52%, transparent);
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 6px;
        will-change: opacity, transform;
      }
      .sd-hl1, .sd-hl2 {
        display: block;
        border-radius: 99px;
      }
      .sd-hl1 { width: 54%; height: 4px; background: rgba(255, 255, 255, 0.92); }
      .sd-hl2 { width: 34%; height: 3.5px; background: rgba(255, 255, 255, 0.52); }
      .sd-tiles {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 10px;
        margin-top: 12px;
        will-change: opacity, transform;
      }
      .sd-tile {
        height: 56px;
        border-radius: 13px;
        background: #f1f4f9;
        border: 1px solid rgba(15, 23, 42, 0.04);
      }
      [data-theme="dark"] .sd-tile {
        background: rgba(255, 255, 255, 0.06);
        border-color: rgba(255, 255, 255, 0.06);
      }
    `,
    js: `
      const sheet = stage.querySelector('.sd-sheet');
      const bgCard = stage.querySelector('.sd-bg-card');
      const scrim = stage.querySelector('.sd-scrim');
      const hero = stage.querySelector('.sd-hero');
      const tiles = stage.querySelector('.sd-tiles');
      const idle = FORMA.createIdleController(stage, 2400);

      // Y offsets from top of 256px viewport: Peek=118, Half=72, Full=26
      const DETENTS = [118, 72, 26];
      let detentIdx = 0;
      let dragging = false;
      let startY = 0;
      let baseY = DETENTS[0];
      let lastY = 0;
      let dragVel = 0;
      let moved = false;

      const ySpring = new FORMA.Spring(DETENTS[0], { stiffness: 260, damping: 24 });

      function syncParams() {
        stage.style.setProperty('--accent', String(FORMA.params.accent || '#1d74f5'));
        ySpring.stiffness = Number(FORMA.params.stiffness) || 260;
        ySpring.damping = Number(FORMA.params.damping) || 24;
      }

      function goDetent(idx) {
        detentIdx = FORMA.clamp(idx, 0, 2);
        ySpring.set(DETENTS[detentIdx]);
      }

      sheet.addEventListener('pointerdown', (e) => {
        idle.markInput();
        dragging = true;
        moved = false;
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
        if (Math.abs(dy) > 4) moved = true;
        dragVel = (e.clientY - lastY) * 60;
        lastY = e.clientY;
        let nextY = baseY + dy;
        if (nextY < DETENTS[2]) nextY = DETENTS[2] + FORMA.rubberBand(nextY - DETENTS[2], 70, 0.45);
        if (nextY > DETENTS[0]) nextY = DETENTS[0] + FORMA.rubberBand(nextY - DETENTS[0], 70, 0.45);
        ySpring.snap(nextY);
      });

      function endDrag() {
        if (!dragging) return;
        dragging = false;
        if (!moved) {
          goDetent((detentIdx + 1) % 3);
          return;
        }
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
      goDetent(0);
      FORMA.onUpdate(syncParams);

      let clock = 0.05;
      FORMA.createLoop(({ dt }) => {
        if (idle.idle && !dragging) {
          clock += dt;
          if (clock >= 1.05) {
            clock = 0;
            goDetent((detentIdx + 1) % 3);
          }
        }
        const y = dragging ? ySpring.value : ySpring.step(dt);
        const p = FORMA.clamp((DETENTS[0] - y) / (DETENTS[0] - DETENTS[2]), 0, 1);

        sheet.style.transform = 'translate3d(0,' + y.toFixed(2) + 'px,0)';
        bgCard.style.transform = 'scale(' + (1 - p * 0.075).toFixed(4) + ') translateY(' + (-p * 5).toFixed(2) + 'px)';
        bgCard.style.opacity = (1 - p * 0.32).toFixed(3);
        scrim.style.opacity = (p * 0.72).toFixed(3);
        hero.style.opacity = '1';
        hero.style.transform = 'scale(' + (0.985 + p * 0.015).toFixed(4) + ')';
        tiles.style.opacity = FORMA.smoothstep(0.22, 0.82, p).toFixed(3);
        tiles.style.transform = 'translateY(' + ((1 - FORMA.smoothstep(0.32, 0.88, p)) * 10).toFixed(2) + 'px)';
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
    summaryZh: '暗黑非对称 2×2 便当盒微瓷砖，游动聚光灯实时照亮 1px 轮廓描边、内表面冷光晕与波纹/靶环/点阵图元。',
    summaryEn: 'Asymmetric dark 2x2 bento micro-tiles with a roaming cursor spotlight illuminating 1px hairlines, inner radial sheen, and minimalist icons.',
    tags: ['暗黑质感', '微交互', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '聚光色调', labelEn: 'Spotlight Color', type: 'color', defaultValue: '#38bdf8' },
      { key: 'radius', labelZh: '光斑半径', labelEn: 'Light Radius', type: 'range', defaultValue: 135, min: 80, max: 240, step: 5, unit: 'px' },
      { key: 'intensity', labelZh: '发光强度', labelEn: 'Intensity', type: 'range', defaultValue: 1, min: 0.4, max: 1.5, step: 0.1 },
    ],
    html: `
      <div class="st-grid">
        <div class="st-tile st-t1">
          <div class="st-inner">
            <svg class="st-wave" viewBox="0 0 140 52" fill="none">
              <path d="M8 28 C 28 28, 34 40, 52 28 C 70 16, 78 12, 94 26 C 110 40, 120 30, 132 24" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </div>
        </div>
        <div class="st-tile st-t2">
          <div class="st-inner">
            <svg class="st-rings" viewBox="0 0 60 60" fill="none">
              <circle cx="30" cy="30" r="19" stroke="currentColor" stroke-width="1.6" opacity="0.48"/>
              <circle cx="30" cy="30" r="11.5" stroke="currentColor" stroke-width="1.7" opacity="0.78"/>
              <circle cx="30" cy="30" r="3.6" fill="currentColor"/>
            </svg>
          </div>
        </div>
        <div class="st-tile st-t3">
          <div class="st-inner">
            <div class="st-dots">
              <i></i><i></i><i></i><i></i><i></i><i></i>
            </div>
          </div>
        </div>
        <div class="st-tile st-t4">
          <div class="st-inner">
            <div class="st-bars">
              <span class="st-b1"></span>
              <span class="st-b2"></span>
              <span class="st-b3"></span>
            </div>
          </div>
        </div>
      </div>
    `,
    css: `
      .st-grid {
        display: grid;
        grid-template-columns: repeat(12, 1fr);
        gap: 10px;
        width: min(352px, 88vw);
      }
      .st-t1 { grid-column: span 7; }
      .st-t2 { grid-column: span 5; }
      .st-t3 { grid-column: span 5; }
      .st-t4 { grid-column: span 7; }
      .st-tile {
        position: relative;
        height: 92px;
        padding: 1px;
        border-radius: 17px;
        background: radial-gradient(
          var(--rad, 135px) circle at var(--mx, 50%) var(--my, 50%),
          color-mix(in srgb, var(--accent) calc(var(--int, 1) * 84%), #ffffff 12%),
          rgba(255, 255, 255, 0.08) 68%
        );
        cursor: pointer;
        transition: transform 180ms cubic-bezier(0.2, 0.8, 0.2, 1);
      }
      [data-theme="light"] .st-tile {
        background: radial-gradient(
          var(--rad, 135px) circle at var(--mx, 50%) var(--my, 50%),
          color-mix(in srgb, var(--accent) calc(var(--int, 1) * 85%), transparent),
          rgba(15, 23, 42, 0.09) 68%
        );
      }
      .st-tile:active { transform: scale(0.97); }
      .st-inner {
        position: relative;
        width: 100%;
        height: 100%;
        border-radius: 16px;
        padding: 16px 18px;
        background: linear-gradient(180deg, #10141c 0%, #0a0d13 100%);
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        color: rgba(255, 255, 255, 0.24);
      }
      [data-theme="light"] .st-inner {
        background: linear-gradient(180deg, #ffffff 0%, #f5f7fb 100%);
        color: rgba(15, 23, 42, 0.28);
      }
      .st-inner::before {
        content: "";
        position: absolute;
        inset: 0;
        background: radial-gradient(
          var(--rad, 135px) circle at var(--mx, 50%) var(--my, 50%),
          color-mix(in srgb, var(--accent) calc(var(--int, 1) * 24%), transparent),
          transparent 66%
        );
        pointer-events: none;
      }
      .st-wave {
        position: relative;
        width: 100%;
        height: 52px;
        color: color-mix(in srgb, var(--accent) calc(var(--lit, 0) * 65%), rgba(226, 236, 255, calc(0.22 + var(--lit, 0) * 0.72)));
        filter: drop-shadow(0 0 calc(var(--lit, 0) * 8px) color-mix(in srgb, var(--accent) 70%, transparent));
      }
      .st-rings {
        position: relative;
        width: 54px;
        height: 54px;
        color: color-mix(in srgb, var(--accent) calc(var(--lit, 0) * 72%), rgba(226, 236, 255, calc(0.22 + var(--lit, 0) * 0.72)));
        filter: drop-shadow(0 0 calc(var(--lit, 0) * 9px) color-mix(in srgb, var(--accent) 75%, transparent));
      }
      .st-dots {
        position: relative;
        display: grid;
        grid-template-columns: repeat(3, 6px);
        gap: 9px 11px;
      }
      .st-dots i {
        display: block;
        width: 5.5px;
        height: 5.5px;
        border-radius: 50%;
        background: color-mix(in srgb, var(--accent) calc(var(--lit, 0) * 58%), rgba(226, 236, 255, calc(0.22 + var(--lit, 0) * 0.72)));
        box-shadow: 0 0 calc(var(--lit, 0) * 8px) color-mix(in srgb, var(--accent) 65%, transparent);
      }
      .st-bars {
        position: relative;
        width: 100%;
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .st-bars span {
        display: block;
        height: 4px;
        border-radius: 99px;
      }
      .st-b1 {
        width: 78%;
        background: linear-gradient(90deg, var(--accent), color-mix(in srgb, var(--accent) 45%, #e0f2fe));
        opacity: calc(0.45 + var(--lit, 0) * 0.55);
        box-shadow: 0 0 calc(var(--lit, 0) * 10px) color-mix(in srgb, var(--accent) 60%, transparent);
      }
      .st-b2 {
        width: 56%;
        background: rgba(226, 236, 255, calc(0.24 + var(--lit, 0) * 0.54));
      }
      .st-b3 {
        width: 68%;
        background: rgba(226, 236, 255, calc(0.14 + var(--lit, 0) * 0.28));
      }
      [data-theme="light"] .st-b2 { background: rgba(15, 23, 42, calc(0.2 + var(--lit, 0) * 0.45)); }
      [data-theme="light"] .st-b3 { background: rgba(15, 23, 42, calc(0.12 + var(--lit, 0) * 0.25)); }
    `,
    js: `
      const grid = stage.querySelector('.st-grid');
      const tiles = Array.from(stage.querySelectorAll('.st-tile'));
      const idle = FORMA.createIdleController(stage, 2000);

      const px = new FORMA.Spring(0.62, { stiffness: 150, damping: 22 });
      const py = new FORMA.Spring(0.74, { stiffness: 150, damping: 22 });

      function syncParams() {
        stage.style.setProperty('--accent', String(FORMA.params.accent || '#38bdf8'));
        const rad = (Number(FORMA.params.radius) || 135) + 'px';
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
          // Orbit across the 4 tiles smoothly
          const a = elapsed * 1.45 - 0.5;
          px.set(0.5 + Math.cos(a) * 0.36);
          py.set(0.5 + Math.sin(a * 1.35) * 0.36);
        }
        const nx = px.step(dt);
        const ny = py.step(dt);
        const gr = grid.getBoundingClientRect();
        const absX = gr.left + nx * gr.width;
        const absY = gr.top + ny * gr.height;
        const radVal = Number(FORMA.params.radius) || 135;

        for (let i = 0; i < tiles.length; i++) {
          const tr = tiles[i].getBoundingClientRect();
          const lx = absX - tr.left;
          const ly = absY - tr.top;
          const cx = tr.left + tr.width * 0.5;
          const cy = tr.top + tr.height * 0.5;
          const dist = Math.hypot(absX - cx, absY - cy);
          const lit = FORMA.clamp(1 - dist / (radVal * 1.05), 0, 1);
          tiles[i].style.setProperty('--mx', lx.toFixed(1) + 'px');
          tiles[i].style.setProperty('--my', ly.toFixed(1) + 'px');
          tiles[i].style.setProperty('--lit', lit.toFixed(3));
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
    summaryZh: '三层极简纯白卡片手风琴，激活卡片弹性舒展并点亮天蓝左侧光柱与流畅曲线波形预览，相邻卡片平滑让位。',
    summaryEn: 'Three minimalist white accordion cards expanding elastically with a luminous accent bar and animated waveform preview.',
    tags: ['弹簧动画', '卡片', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '强调色', labelEn: 'Accent', type: 'color', defaultValue: '#38bdf8' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 260, min: 140, max: 440, step: 10 },
      { key: 'damping', labelZh: '阻尼系数', labelEn: 'Damping', type: 'range', defaultValue: 20, min: 12, max: 34, step: 1 },
    ],
    html: `
      <div class="ea-stack">
        <div class="ea-card is-open" data-i="0">
          <div class="ea-rail"></div>
          <div class="ea-head">
            <span class="ea-ico">
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="10" cy="10" r="4.5"/></svg>
            </span>
            <div class="ea-lines"><i class="ea-l1" style="width:42%"></i><i class="ea-l2" style="width:24%"></i></div>
            <svg class="ea-chev" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="7.5 6 12 10 7.5 14"/></svg>
          </div>
          <div class="ea-body">
            <div class="ea-wave-box">
              <svg viewBox="0 0 240 42" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="eaG0" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.22"/>
                    <stop offset="100%" stop-color="var(--accent)" stop-opacity="0"/>
                  </linearGradient>
                </defs>
                <path class="ea-area" fill="url(#eaG0)" d="M4 26 C 42 18, 72 10, 114 22 C 154 33, 192 24, 236 18 L236 42 L4 42 Z"/>
                <path class="ea-stroke" fill="none" stroke="var(--accent)" stroke-width="1.8" stroke-linecap="round" d="M4 26 C 42 18, 72 10, 114 22 C 154 33, 192 24, 236 18"/>
              </svg>
            </div>
          </div>
        </div>
        <div class="ea-card" data-i="1">
          <div class="ea-rail"></div>
          <div class="ea-head">
            <span class="ea-ico">
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 11 7.2 11 9.2 6.5 11.4 13.5 13.4 9.5 16 9.5"/></svg>
            </span>
            <div class="ea-lines"><i class="ea-l1" style="width:46%"></i><i class="ea-l2" style="width:28%"></i></div>
            <svg class="ea-chev" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="7.5 6 12 10 7.5 14"/></svg>
          </div>
          <div class="ea-body">
            <div class="ea-wave-box">
              <svg viewBox="0 0 240 42" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="eaG1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.22"/>
                    <stop offset="100%" stop-color="var(--accent)" stop-opacity="0"/>
                  </linearGradient>
                </defs>
                <path class="ea-area" fill="url(#eaG1)" d="M4 22 C 48 30, 84 30, 126 18 C 166 8, 198 22, 236 26 L236 42 L4 42 Z"/>
                <path class="ea-stroke" fill="none" stroke="var(--accent)" stroke-width="1.8" stroke-linecap="round" d="M4 22 C 48 30, 84 30, 126 18 C 166 8, 198 22, 236 26"/>
              </svg>
            </div>
          </div>
        </div>
        <div class="ea-card" data-i="2">
          <div class="ea-rail"></div>
          <div class="ea-head">
            <span class="ea-ico">
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="10" cy="10" r="2.2"/><path d="M10 4.5v1.6M10 13.9v1.6M4.5 10h1.6M13.9 10h1.6M6.1 6.1l1.1 1.1M12.8 12.8l1.1 1.1M13.9 6.1l-1.1 1.1M7.2 12.8l-1.1 1.1"/></svg>
            </span>
            <div class="ea-lines"><i class="ea-l1" style="width:40%"></i><i class="ea-l2" style="width:22%"></i></div>
            <svg class="ea-chev" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="7.5 6 12 10 7.5 14"/></svg>
          </div>
          <div class="ea-body">
            <div class="ea-wave-box">
              <svg viewBox="0 0 240 42" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="eaG2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.22"/>
                    <stop offset="100%" stop-color="var(--accent)" stop-opacity="0"/>
                  </linearGradient>
                </defs>
                <path class="ea-area" fill="url(#eaG2)" d="M4 24 C 40 28, 76 12, 118 20 C 160 28, 196 14, 236 22 L236 42 L4 42 Z"/>
                <path class="ea-stroke" fill="none" stroke="var(--accent)" stroke-width="1.8" stroke-linecap="round" d="M4 24 C 40 28, 76 12, 118 20 C 160 28, 196 14, 236 22"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
    `,
    css: `
      .ea-stack {
        width: min(334px, 88vw);
        display: flex;
        flex-direction: column;
        gap: 9px;
      }
      .ea-card {
        position: relative;
        overflow: hidden;
        border-radius: 16px;
        background: #ffffff;
        border: 1px solid rgba(15, 23, 42, 0.065);
        box-shadow: 0 8px 22px -12px rgba(15, 23, 42, 0.1), 0 1px 2px rgba(15, 23, 42, 0.04);
        cursor: pointer;
        will-change: height;
        transition: border-color 220ms ease, box-shadow 220ms ease, background 220ms ease, transform 160ms cubic-bezier(0.2, 0.8, 0.2, 1);
      }
      [data-theme="dark"] .ea-card {
        background: #13161e;
        border-color: rgba(255, 255, 255, 0.08);
        box-shadow: 0 14px 28px -12px rgba(0, 0, 0, 0.65);
      }
      .ea-card:not(.is-open):hover {
        background: linear-gradient(135deg, color-mix(in srgb, var(--accent) 5%, #ffffff) 0%, #ffffff 60%);
        border-color: color-mix(in srgb, var(--accent) 22%, rgba(15, 23, 42, 0.1));
        box-shadow: 0 12px 26px -12px rgba(15, 23, 42, 0.14), 0 2px 4px rgba(15, 23, 42, 0.05);
      }
      [data-theme="dark"] .ea-card:not(.is-open):hover {
        background: linear-gradient(135deg, color-mix(in srgb, var(--accent) 8%, #13161e) 0%, #171b26 60%);
        border-color: color-mix(in srgb, var(--accent) 26%, rgba(255, 255, 255, 0.14));
      }
      .ea-card:not(.is-open):hover .ea-rail {
        background: color-mix(in srgb, var(--accent) 55%, rgba(15, 23, 42, 0.18));
      }
      .ea-card:not(.is-open):hover .ea-ico {
        background: color-mix(in srgb, var(--accent) 10%, #f1f5f9);
        color: color-mix(in srgb, var(--accent) 75%, #475569);
      }
      [data-theme="dark"] .ea-card:not(.is-open):hover .ea-ico {
        background: color-mix(in srgb, var(--accent) 12%, rgba(255, 255, 255, 0.08));
        color: #cbd5e1;
      }
      .ea-card:not(.is-open):hover .ea-l1 {
        background: rgba(15, 23, 42, 0.68);
      }
      [data-theme="dark"] .ea-card:not(.is-open):hover .ea-l1 {
        background: rgba(255, 255, 255, 0.64);
      }
      .ea-card:not(.is-open):hover .ea-chev {
        color: color-mix(in srgb, var(--accent) 78%, #64748b);
      }
      .ea-card:active {
        transform: scale(0.985);
      }
      .ea-card.is-open {
        background: linear-gradient(135deg, color-mix(in srgb, var(--accent) 12%, #ffffff) 0%, #ffffff 54%);
        border-color: color-mix(in srgb, var(--accent) 36%, rgba(15, 23, 42, 0.08));
        box-shadow:
          0 16px 34px -12px color-mix(in srgb, var(--accent) 26%, rgba(15, 23, 42, 0.12)),
          0 2px 6px rgba(15, 23, 42, 0.04);
      }
      [data-theme="dark"] .ea-card.is-open {
        background: linear-gradient(135deg, color-mix(in srgb, var(--accent) 16%, #13161e) 0%, #13161e 56%);
        border-color: color-mix(in srgb, var(--accent) 44%, rgba(255, 255, 255, 0.12));
      }
      .ea-rail {
        position: absolute;
        left: 7px;
        top: 13px;
        width: 2.5px;
        height: 18px;
        border-radius: 99px;
        background: rgba(15, 23, 42, 0.12);
        transition: background 220ms ease, height 260ms ease, box-shadow 220ms ease;
      }
      [data-theme="dark"] .ea-rail { background: rgba(255, 255, 255, 0.14); }
      .ea-card.is-open .ea-rail {
        height: 32px;
        background: var(--accent);
        box-shadow: 0 0 10px color-mix(in srgb, var(--accent) 65%, transparent);
      }
      .ea-head {
        height: 46px;
        padding: 0 14px 0 20px;
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .ea-ico {
        width: 22px;
        height: 22px;
        border-radius: 50%;
        background: #f1f5f9;
        color: #94a3b8;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        transition: background 220ms ease, color 220ms ease;
      }
      [data-theme="dark"] .ea-ico {
        background: rgba(255, 255, 255, 0.07);
        color: #64748b;
      }
      .ea-ico svg { width: 14px; height: 14px; }
      .ea-card.is-open .ea-ico {
        background: color-mix(in srgb, var(--accent) 16%, transparent);
        color: color-mix(in srgb, var(--accent) 90%, #0284c7);
      }
      .ea-lines {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 5px;
      }
      .ea-l1, .ea-l2 { display: block; border-radius: 99px; }
      .ea-l1 {
        height: 4.5px;
        background: rgba(15, 23, 42, 0.44);
        transition: background 220ms ease;
      }
      .ea-card.is-open .ea-l1 { background: #1e293b; }
      .ea-l2 {
        height: 3px;
        background: rgba(15, 23, 42, 0.13);
      }
      [data-theme="dark"] .ea-l1 { background: rgba(255, 255, 255, 0.35); }
      [data-theme="dark"] .ea-card.is-open .ea-l1 { background: #f1f5f9; }
      [data-theme="dark"] .ea-l2 { background: rgba(255, 255, 255, 0.14); }
      .ea-chev {
        width: 14px;
        height: 14px;
        color: #94a3b8;
        will-change: transform;
      }
      .ea-body {
        padding: 2px 14px 13px 20px;
        will-change: transform, opacity;
      }
      .ea-wave-box {
        height: 50px;
        border-radius: 11px;
        padding: 4px 8px;
        background: color-mix(in srgb, var(--accent) 7%, #f8fafc);
        border: 1px solid color-mix(in srgb, var(--accent) 16%, transparent);
        overflow: hidden;
      }
      [data-theme="dark"] .ea-wave-box {
        background: color-mix(in srgb, var(--accent) 8%, #0d1017);
      }
      .ea-wave-box svg {
        width: 100%;
        height: 100%;
        display: block;
      }
    `,
    js: `
      const cards = Array.from(stage.querySelectorAll('.ea-card'));
      const idle = FORMA.createIdleController(stage, 2200);
      const CLOSED_H = 46;
      const OPEN_H = 112;

      let active = 0;
      const springs = cards.map((_, i) => new FORMA.Spring(i === 0 ? 1 : 0, { stiffness: 260, damping: 20 }));

      function syncParams() {
        stage.style.setProperty('--accent', String(FORMA.params.accent || '#38bdf8'));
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
      });

      syncParams();
      FORMA.onUpdate(syncParams);

      let clock = 0.0;
      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          clock += dt;
          if (clock >= 1.65) {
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
          chev.style.transform = 'rotate(' + (tc * 90).toFixed(1) + 'deg)';
          body.style.opacity = FORMA.smoothstep(0.22, 0.88, tc).toFixed(3);
          body.style.transform = 'translateY(' + ((1 - tc) * -6).toFixed(2) + 'px)';
          if (tc > 0.1) {
            const w1 = 10 + Math.sin(elapsed * 2.1 + i * 1.1) * 6;
            const w2 = 34 + Math.cos(elapsed * 1.9 + i * 1.4) * 5;
            const w3 = 11 + Math.sin(elapsed * 2.3 + i * 1.8 + 1.0) * 6;
            const w4 = 33 + Math.cos(elapsed * 2.0 + i * 0.9 + 0.6) * 5;
            const dStroke = 'M4 28 C 36 ' + w1.toFixed(1) + ', 68 ' + w1.toFixed(1) + ', 102 ' + ((w1 + w2) * 0.5).toFixed(1) + ' C 134 ' + w2.toFixed(1) + ', 166 ' + w3.toFixed(1) + ', 198 ' + ((w3 + w4) * 0.48).toFixed(1) + ' C 216 ' + w4.toFixed(1) + ', 228 24, 236 20';
            const strokeEl = card.querySelector('.ea-stroke');
            const areaEl = card.querySelector('.ea-area');
            if (strokeEl) strokeEl.setAttribute('d', dStroke);
            if (areaEl) areaEl.setAttribute('d', dStroke + ' L236 42 L4 42 Z');
          }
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
    summaryZh: '三张磨砂玻璃通知卡默认叠放，弹性展开后沿通知列表依次点亮冰蓝光晕聚焦，并支持拖拽轻扫归位。',
    summaryEn: 'Three frosted glass notifications unfurling from a compact deck with sequential ice-blue focus glow and elastic swipe-to-dismiss.',
    tags: ['微交互', '弹簧动画', '卡片', '交互'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '强调色', labelEn: 'Accent', type: 'color', defaultValue: '#38bdf8' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 260, min: 150, max: 460, step: 10 },
      { key: 'spread', labelZh: '展开间距', labelEn: 'Unfurl Gap', type: 'range', defaultValue: 64, min: 48, max: 76, step: 2, unit: 'px' },
    ],
    html: `
      <div class="td-deck">
        <div class="td-toast is-hi" data-id="0">
          <span class="td-ico">
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="5.5 10.5 8.5 13.5 14.5 7"/></svg>
          </span>
          <div class="td-copy">
            <div class="td-title">Export Complete · 2.4MB</div>
            <div class="td-sub">Production bundle verified · SHA-256</div>
          </div>
          <div class="td-meta">
            <span class="td-dot"></span>
            <span class="td-time mono">now</span>
          </div>
        </div>
        <div class="td-toast" data-id="1">
          <span class="td-ico">
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 4.5l4.8 5.5L10 15.5 5.2 10 10 4.5z"/></svg>
          </span>
          <div class="td-copy">
            <div class="td-title">Preview Baked · 60fps</div>
            <div class="td-sub">1280×800 lossless loop &amp; cover frame</div>
          </div>
          <div class="td-meta">
            <span class="td-dot"></span>
            <span class="td-time mono">2s ago</span>
          </div>
        </div>
        <div class="td-toast" data-id="2">
          <span class="td-ico">
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="10" cy="10" r="4.5"/><circle cx="10" cy="10" r="1.6" fill="currentColor" stroke="none"/></svg>
          </span>
          <div class="td-copy">
            <div class="td-title">Synced to Library</div>
            <div class="td-sub">Cloud workspace archived · 108 entries</div>
          </div>
          <div class="td-meta">
            <span class="td-dot"></span>
            <span class="td-time mono">9s ago</span>
          </div>
        </div>
      </div>
    `,
    css: `
      .td-deck {
        position: relative;
        width: min(344px, 90vw);
        height: 204px;
        display: flex;
        align-items: flex-start;
        justify-content: center;
      }
      .td-toast {
        position: absolute;
        top: 6px;
        left: 0;
        right: 0;
        height: 56px;
        padding: 0 14px;
        border-radius: 16px;
        background: rgba(255, 255, 255, 0.94);
        border: 1px solid rgba(15, 23, 42, 0.075);
        backdrop-filter: blur(22px) saturate(160%);
        -webkit-backdrop-filter: blur(22px) saturate(160%);
        box-shadow: 0 12px 28px -12px rgba(15, 23, 42, 0.12), 0 1px 0 inset rgba(255, 255, 255, 0.95);
        display: flex;
        align-items: center;
        gap: 11px;
        cursor: grab;
        touch-action: none;
        will-change: transform, opacity;
        transition: border-color 240ms ease, background 240ms ease, box-shadow 240ms ease;
      }
      [data-theme="dark"] .td-toast {
        background: rgba(20, 24, 32, 0.92);
        border-color: rgba(255, 255, 255, 0.09);
        box-shadow: 0 16px 32px -12px rgba(0, 0, 0, 0.72), 0 1px 0 inset rgba(255, 255, 255, 0.1);
      }
      .td-toast.is-hi {
        background: linear-gradient(95deg, #ffffff 10%, color-mix(in srgb, var(--accent) 20%, #ffffff) 100%);
        border-color: color-mix(in srgb, var(--accent) 44%, rgba(15, 23, 42, 0.08));
        box-shadow:
          0 16px 34px -10px color-mix(in srgb, var(--accent) 30%, rgba(15, 23, 42, 0.14)),
          0 1px 0 inset rgba(255, 255, 255, 0.96);
      }
      [data-theme="dark"] .td-toast.is-hi {
        background: linear-gradient(95deg, #141820 12%, color-mix(in srgb, var(--accent) 20%, #141820) 100%);
        border-color: color-mix(in srgb, var(--accent) 46%, rgba(255, 255, 255, 0.12));
      }
      .td-toast:active { cursor: grabbing; }
      .td-ico {
        width: 26px;
        height: 26px;
        border-radius: 50%;
        background: #f1f5f9;
        color: #64748b;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        transition: background 220ms ease, color 220ms ease;
      }
      [data-theme="dark"] .td-ico { background: rgba(255, 255, 255, 0.07); color: #94a3b8; }
      .td-toast.is-hi .td-ico {
        background: color-mix(in srgb, var(--accent) 18%, #e0f2fe);
        color: color-mix(in srgb, var(--accent) 82%, #0369a1);
      }
      .td-ico svg { width: 14px; height: 14px; }
      .td-copy { flex: 1; min-width: 0; }
      .td-title { font-size: 12.5px; font-weight: 600; color: var(--ink); letter-spacing: -0.01em; }
      .td-sub { font-size: 10.5px; color: var(--ink-3); margin-top: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .td-meta {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: 5px;
        flex-shrink: 0;
      }
      .td-dot {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: rgba(15, 23, 42, 0.14);
        transition: background 220ms ease, box-shadow 220ms ease;
      }
      [data-theme="dark"] .td-dot { background: rgba(255, 255, 255, 0.18); }
      .td-toast.is-hi .td-dot {
        background: var(--accent);
        box-shadow: 0 0 8px color-mix(in srgb, var(--accent) 85%, transparent);
      }
      .td-time {
        font-size: 9.5px;
        color: var(--ink-3);
        transition: color 220ms ease;
      }
      .td-toast.is-hi .td-time {
        color: color-mix(in srgb, var(--accent) 86%, #0369a1);
        font-weight: 600;
      }
    `,
    js: `
      const deck = stage.querySelector('.td-deck');
      const els = Array.from(stage.querySelectorAll('.td-toast'));
      const idle = FORMA.createIdleController(stage, 2300);

      let order = [0, 1, 2];
      let expanded = false;
      let hiIdx = -1;
      let dragIdx = -1;
      let dragStartX = 0;

      const expSpring = new FORMA.Spring(0, { stiffness: 260, damping: 24 });
      const xSprings = els.map(() => new FORMA.Spring(0, { stiffness: 300, damping: 24 }));
      const ySprings = els.map((_, i) => new FORMA.Spring(i * 9, { stiffness: 260, damping: 24 }));
      const sSprings = els.map((_, i) => new FORMA.Spring(1 - i * 0.045, { stiffness: 260, damping: 24 }));

      function syncParams() {
        stage.style.setProperty('--accent', String(FORMA.params.accent || '#38bdf8'));
        const k = Number(FORMA.params.stiffness) || 260;
        const d = Math.round(Math.sqrt(k) * 1.44);
        expSpring.stiffness = k; expSpring.damping = d;
        ySprings.forEach((s) => { s.stiffness = k; s.damping = d; });
        sSprings.forEach((s) => { s.stiffness = k; s.damping = d; });
      }

      function setHighlight(idx) {
        hiIdx = idx;
        els.forEach((el, i) => el.classList.toggle('is-hi', i === idx));
      }

      function dismiss(elIdx) {
        const pos = order.indexOf(elIdx);
        if (pos === -1) return;
        order.splice(pos, 1);
        order.push(elIdx);
        xSprings[elIdx].snap(-140);
        xSprings[elIdx].set(0);
      }

      deck.addEventListener('pointerenter', () => { idle.markInput(); expanded = true; if (hiIdx < 0) setHighlight(order[0]); });
      deck.addEventListener('pointerleave', () => { if (dragIdx === -1) { expanded = false; setHighlight(-1); } });

      els.forEach((el, idx) => {
        el.addEventListener('pointerenter', () => { idle.markInput(); expanded = true; setHighlight(idx); });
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
            if (Math.abs(dx) < 6) {
              expanded = !expanded;
              setHighlight(expanded ? idx : -1);
            }
          }
        };
        el.addEventListener('pointerup', finish);
        el.addEventListener('pointercancel', finish);
      });

      syncParams();
      setHighlight(-1);
      FORMA.onUpdate(syncParams);

      let clock = 0;
      FORMA.createLoop(({ dt }) => {
        if (idle.idle && dragIdx === -1) {
          clock += dt;
          const cyc = clock % 4.6;
          if (cyc < 0.85) {
            expanded = false;
            setHighlight(-1);
          } else if (cyc < 2.35) {
            expanded = true;
            setHighlight(order[0]);
          } else if (cyc < 3.45) {
            expanded = true;
            setHighlight(order[1]);
          } else {
            expanded = true;
            setHighlight(order[2]);
          }
        }
        expSpring.set(expanded ? 1 : 0);
        const ex = FORMA.clamp(expSpring.step(dt), 0, 1.08);
        const gap = Number(FORMA.params.spread) || 64;

        order.forEach((elIdx, slot) => {
          const ty = FORMA.lerp(slot * 9 + 46, slot * gap, ex);
          const ts = FORMA.lerp(1 - slot * 0.045, 1, ex);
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
    summaryZh: '暗黑桌面控制台顶部悬浮的液态状态胶囊，随 108 项资产同步进度流光推进并弹簧收拢为 All Synced 校验胶囊。',
    summaryEn: 'Dark studio console featuring a top aurora status pill morphing smoothly from live 108-asset sync progress to a compact All Synced pill.',
    tags: ['微交互', '弹簧动画', '暗黑质感'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '同步强调色', labelEn: 'Sync Accent', type: 'color', defaultValue: '#38bdf8' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 300, min: 160, max: 480, step: 10 },
      { key: 'damping', labelZh: '阻尼系数', labelEn: 'Damping', type: 'range', defaultValue: 24, min: 14, max: 36, step: 1 },
    ],
    html: `
      <div class="sp-window">
        <div class="sp-aurora"></div>
        <div class="sp-topbar">
          <div class="sp-dots"><i></i><i></i><i></i></div>
          <div class="sp-top-tags mono"><span>STREAM</span><span>CLOUD</span></div>
        </div>
        <div class="sp-pill-dock">
          <button class="sp-pill" type="button" aria-label="Restart Sync">
            <span class="sp-ico">
              <span class="sp-ring"></span>
              <span class="sp-check">
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3.5 8.5 6.8 11.5 12.5 5"/></svg>
              </span>
            </span>
            <span class="sp-text">Syncing 108 Assets...</span>
            <span class="sp-pct mono">0%</span>
            <span class="sp-beam"><i></i></span>
          </button>
        </div>
        <div class="sp-cards">
          <div class="sp-card">
            <div class="sp-skel"><i style="width:68%"></i><i style="width:42%"></i></div>
            <div class="sp-bar"><span data-b="0"></span></div>
          </div>
          <div class="sp-card">
            <div class="sp-skel"><i style="width:58%"></i><i style="width:36%"></i></div>
            <div class="sp-bar"><span data-b="1"></span></div>
          </div>
          <div class="sp-card">
            <div class="sp-skel"><i style="width:64%"></i><i style="width:46%"></i></div>
            <div class="sp-bar"><span data-b="2"></span></div>
          </div>
        </div>
        <div class="sp-footer mono">
          <span class="sp-count">LIBRARY INDEX · 000 / 108 MODULES</span>
          <span class="sp-badge">STREAMING</span>
        </div>
      </div>
    `,
    css: `
      .sp-window {
        position: relative;
        width: min(432px, 92vw);
        padding: 14px 16px 15px;
        border-radius: 18px;
        background: linear-gradient(180deg, #0d1118 0%, #080a0f 100%);
        border: 1px solid rgba(255, 255, 255, 0.09);
        box-shadow:
          0 28px 60px -14px rgba(0, 0, 0, 0.85),
          inset 0 1px 0 rgba(255, 255, 255, 0.1);
        overflow: hidden;
      }
      [data-theme="light"] .sp-window {
        background: linear-gradient(180deg, #131823 0%, #0a0d14 100%);
      }
      .sp-aurora {
        position: absolute;
        top: -28px;
        left: 50%;
        width: 240px;
        height: 110px;
        margin-left: -120px;
        border-radius: 50%;
        background: radial-gradient(ellipse at center, color-mix(in srgb, var(--accent) 40%, transparent) 0%, transparent 70%);
        filter: blur(20px);
        pointer-events: none;
      }
      .sp-topbar {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 10px;
      }
      .sp-dots {
        display: flex;
        gap: 5px;
      }
      .sp-dots i {
        display: block;
        width: 5.5px;
        height: 5.5px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.16);
      }
      .sp-top-tags {
        display: flex;
        gap: 10px;
        font-size: 8.5px;
        letter-spacing: 0.1em;
        color: rgba(255, 255, 255, 0.28);
      }
      .sp-pill-dock {
        position: relative;
        display: flex;
        justify-content: center;
        margin: -18px 0 16px;
        z-index: 3;
      }
      .sp-pill {
        position: relative;
        height: 36px;
        padding: 0 14px;
        border-radius: 999px;
        background: linear-gradient(180deg, #121a28 0%, #0b1019 100%);
        color: #f1f5f9;
        border: 1px solid color-mix(in srgb, var(--accent) 36%, rgba(255, 255, 255, 0.14));
        box-shadow:
          0 12px 28px -8px rgba(0, 0, 0, 0.72),
          0 0 22px -4px color-mix(in srgb, var(--accent) 44%, transparent),
          inset 0 1px 0 color-mix(in srgb, var(--accent) 40%, rgba(255, 255, 255, 0.24));
        display: flex;
        align-items: center;
        gap: 9px;
        overflow: hidden;
        cursor: pointer;
        font: 500 11.5px/1 inherit;
        will-change: width, transform;
      }
      .sp-ico {
        position: relative;
        width: 16px;
        height: 16px;
        flex-shrink: 0;
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }
      .sp-ring {
        position: absolute;
        width: 14px;
        height: 14px;
        border-radius: 50%;
        border: 1.8px solid rgba(255, 255, 255, 0.16);
        border-top-color: var(--accent);
        animation: spSpin 0.8s linear infinite;
        transition: opacity 200ms ease;
      }
      @keyframes spSpin { to { transform: rotate(360deg); } }
      .sp-check {
        position: absolute;
        width: 15px;
        height: 15px;
        border-radius: 50%;
        background: color-mix(in srgb, var(--accent) 20%, transparent);
        border: 1px solid color-mix(in srgb, var(--accent) 55%, transparent);
        color: var(--accent);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        opacity: 0;
        transform: scale(0.7);
        transition: opacity 220ms ease, transform 240ms ease;
      }
      .sp-check svg { width: 10px; height: 10px; }
      .sp-pill.is-done .sp-ring { opacity: 0; }
      .sp-pill.is-done .sp-check { opacity: 1; transform: scale(1); }
      .sp-text {
        white-space: nowrap;
        flex: 1;
        text-align: left;
        letter-spacing: -0.01em;
      }
      .sp-pct {
        font-size: 10px;
        padding: 2px 6px;
        border-radius: 99px;
        background: color-mix(in srgb, var(--accent) 16%, transparent);
        color: var(--accent);
        white-space: nowrap;
        transition: opacity 200ms ease;
      }
      .sp-pill.is-done .sp-pct {
        opacity: 0;
        width: 0;
        padding: 0;
        overflow: hidden;
      }
      .sp-beam {
        position: absolute;
        left: 12px;
        right: 12px;
        bottom: 0;
        height: 2px;
        border-radius: 99px;
        overflow: hidden;
        background: rgba(255, 255, 255, 0.06);
      }
      .sp-beam i {
        display: block;
        height: 100%;
        width: 100%;
        background: linear-gradient(90deg, color-mix(in srgb, var(--accent) 55%, transparent), var(--accent), #e0f2fe);
        box-shadow: 0 0 10px var(--accent);
        transform-origin: left center;
        will-change: transform;
      }
      .sp-cards {
        position: relative;
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 10px;
        margin-bottom: 14px;
      }
      .sp-card {
        height: 82px;
        padding: 12px 11px 10px;
        border-radius: 12px;
        background: rgba(255, 255, 255, 0.025);
        border: 1px solid rgba(255, 255, 255, 0.065);
        display: flex;
        flex-direction: column;
        justify-content: space-between;
      }
      .sp-skel { display: flex; flex-direction: column; gap: 6px; }
      .sp-skel i {
        display: block;
        height: 3.5px;
        border-radius: 99px;
        background: rgba(255, 255, 255, 0.14);
      }
      .sp-skel i:last-child { height: 2.5px; background: rgba(255, 255, 255, 0.07); }
      .sp-bar {
        height: 3px;
        border-radius: 99px;
        background: rgba(255, 255, 255, 0.06);
        overflow: hidden;
      }
      .sp-bar span {
        display: block;
        height: 100%;
        width: 0%;
        border-radius: 99px;
        background: linear-gradient(90deg, color-mix(in srgb, var(--accent) 60%, #0284c7), var(--accent));
        box-shadow: 0 0 8px color-mix(in srgb, var(--accent) 65%, transparent);
      }
      .sp-footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding-top: 10px;
        border-top: 1px solid rgba(255, 255, 255, 0.06);
        font-size: 9px;
        letter-spacing: 0.08em;
        color: rgba(255, 255, 255, 0.34);
      }
      .sp-badge {
        color: rgba(255, 255, 255, 0.62);
        padding: 2px 7px;
        border-radius: 6px;
        background: rgba(255, 255, 255, 0.05);
        transition: color 220ms ease, background 220ms ease;
      }
      .sp-badge.is-done {
        color: var(--accent);
        background: color-mix(in srgb, var(--accent) 14%, transparent);
      }
    `,
    js: `
      const pill = stage.querySelector('.sp-pill');
      const textEl = stage.querySelector('.sp-text');
      const pctEl = stage.querySelector('.sp-pct');
      const beamEl = stage.querySelector('.sp-beam i');
      const bars = Array.from(stage.querySelectorAll('.sp-bar span'));
      const countEl = stage.querySelector('.sp-count');
      const badgeEl = stage.querySelector('.sp-badge');
      const idle = FORMA.createIdleController(stage, 2400);

      let progress = 0;
      let isDone = false;
      let holdTimer = 0;
      const wSpring = new FORMA.Spring(228, { stiffness: 300, damping: 24 });
      const pressSpring = new FORMA.Spring(1, { stiffness: 460, damping: 24 });

      function syncParams() {
        stage.style.setProperty('--accent', String(FORMA.params.accent || '#38bdf8'));
        wSpring.stiffness = Number(FORMA.params.stiffness) || 300;
        wSpring.damping = Number(FORMA.params.damping) || 24;
      }

      function setMode(done) {
        if (isDone === done) return;
        isDone = done;
        pill.classList.toggle('is-done', done);
        badgeEl.classList.toggle('is-done', done);
        wSpring.set(done ? 132 : 228);
        pressSpring.impulse(done ? -0.9 : 0.8);
        textEl.textContent = done ? 'All Synced' : 'Syncing 108 Assets...';
        badgeEl.textContent = done ? 'VERIFIED' : 'STREAMING';
      }

      function restart() {
        progress = 0;
        holdTimer = 0;
        setMode(false);
      }

      pill.addEventListener('pointerdown', () => { idle.markInput(); pressSpring.set(0.96); });
      window.addEventListener('pointerup', () => pressSpring.set(1));
      pill.addEventListener('click', () => {
        idle.markInput();
        if (isDone) restart();
        else { progress = 1; setMode(true); }
      });

      syncParams();
      FORMA.onUpdate(syncParams);

      FORMA.createLoop(({ dt }) => {
        if (!isDone) {
          progress = Math.min(1, progress + dt * 0.39);
          if (progress >= 1) {
            setMode(true);
            holdTimer = 0;
          }
        } else if (idle.idle) {
          holdTimer += dt;
          if (holdTimer >= 2.2) {
            restart();
          }
        }

        const pct = Math.round(progress * 100);
        const mods = String(Math.round(progress * 108)).padStart(3, '0');
        pctEl.textContent = pct + '%';
        countEl.textContent = 'LIBRARY INDEX · ' + mods + ' / 108 MODULES';
        beamEl.style.transform = 'scaleX(' + progress.toFixed(4) + ')';

        bars.forEach((b, i) => {
          const seg = FORMA.clamp((progress - i * 0.28) / 0.44, 0, 1);
          b.style.width = (seg * 100).toFixed(1) + '%';
        });

        const w = wSpring.step(dt);
        const s = pressSpring.step(dt);
        pill.style.width = w.toFixed(2) + 'px';
        pill.style.transform = 'scale(' + s.toFixed(4) + ')';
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
    summaryZh: '发布控制台主界面随模态确认浮层弹簧升起而向后景深退行、微模糊与压暗，营造 Apple 级层次焦点。',
    summaryEn: 'Release Console dashboard smoothly receding and blurring in depth as a Publish Release v2.0 modal sheet springs forward.',
    tags: ['3D 动效', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '强调色', labelEn: 'Accent', type: 'color', defaultValue: '#1d74f5' },
      { key: 'depth', labelZh: '景深退行', labelEn: 'Recede Depth', type: 'range', defaultValue: 1, min: 0.4, max: 1.5, step: 0.1 },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 260, min: 150, max: 460, step: 10 },
    ],
    html: `
      <div class="dm-frame">
        <div class="dm-bg">
          <div class="dm-nav">
            <div class="dm-nav-l">
              <span class="dm-dots"><i></i><i></i><i></i></span>
              <span class="dm-brand">Release Console</span>
              <span class="dm-ver mono">v2.0</span>
            </div>
            <button class="dm-open-btn" type="button">Publish</button>
          </div>
          <div class="dm-kpis">
            <div class="dm-kpi"><span class="dm-kl mono">MODULES</span><strong class="mono">108</strong><em class="mono">108 READY</em></div>
            <div class="dm-kpi"><span class="dm-kl mono">FRAME RATE</span><strong class="mono">60.0</strong><em class="mono">LOCKED FPS</em></div>
            <div class="dm-kpi"><span class="dm-kl mono">BUNDLE SIZE</span><strong class="mono">14.2</strong><em class="mono">KB GZIP</em></div>
          </div>
          <div class="dm-bottom">
            <div class="dm-chart-card">
              <div class="dm-cl mono">FRAME BUDGET · MS</div>
              <svg viewBox="0 0 180 48" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="dmCG" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.24"/>
                    <stop offset="100%" stop-color="var(--accent)" stop-opacity="0"/>
                  </linearGradient>
                </defs>
                <path fill="url(#dmCG)" d="M2 36 L26 30 L52 34 L78 24 L106 27 L134 16 L160 19 L178 13 L178 48 L2 48 Z"/>
                <path fill="none" stroke="var(--accent)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" d="M2 36 L26 30 L52 34 L78 24 L106 27 L134 16 L160 19 L178 13"/>
              </svg>
            </div>
            <div class="dm-check-card">
              <div class="dm-cl mono">VERIFICATION</div>
              <div class="dm-chk"><i></i>Motion Loops</div>
              <div class="dm-chk"><i></i>WebP Covers</div>
              <div class="dm-chk"><i></i>CDN Manifest</div>
            </div>
          </div>
        </div>
        <div class="dm-scrim"></div>
        <div class="dm-modal">
          <div class="dm-m-head">
            <span class="dm-m-ico">
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M10 14V5.5"/><path d="M6.5 9L10 5.5 13.5 9"/></svg>
            </span>
            <div>
              <div class="dm-m-title">Publish Release v2.0</div>
              <div class="dm-m-sub">Push 108 verified modules to production.</div>
            </div>
          </div>
          <div class="dm-m-strip mono">
            <span>BUILD #204 · 60FPS</span>
            <strong class="dm-ready">READY ✓</strong>
          </div>
          <div class="dm-m-actions">
            <button class="dm-btn-ghost" type="button">Cancel</button>
            <button class="dm-btn-primary" type="button">Publish Now</button>
          </div>
        </div>
      </div>
    `,
    css: `
      .dm-frame {
        position: relative;
        width: min(442px, 92vw);
        height: 262px;
        border-radius: 20px;
        overflow: hidden;
        background: #e9edf4;
        border: 1px solid rgba(15, 23, 42, 0.08);
        box-shadow: 0 24px 52px -16px rgba(15, 23, 42, 0.16);
      }
      [data-theme="dark"] .dm-frame {
        background: #0d1016;
        border-color: rgba(255, 255, 255, 0.1);
        box-shadow: 0 28px 58px -14px rgba(0, 0, 0, 0.82);
      }
      .dm-bg {
        position: absolute;
        inset: 0;
        padding: 13px 15px;
        background: linear-gradient(180deg, #f7f9fc 0%, #eff3f8 100%);
        display: flex;
        flex-direction: column;
        gap: 10px;
        transform-origin: center center;
        will-change: transform, filter;
      }
      [data-theme="dark"] .dm-bg {
        background: linear-gradient(180deg, #141821 0%, #0e1118 100%);
      }
      .dm-nav { display: flex; align-items: center; justify-content: space-between; }
      .dm-nav-l { display: flex; align-items: center; gap: 8px; }
      .dm-dots { display: flex; gap: 4px; }
      .dm-dots i { display: block; width: 5px; height: 5px; border-radius: 50%; background: rgba(15, 23, 42, 0.18); }
      [data-theme="dark"] .dm-dots i { background: rgba(255, 255, 255, 0.2); }
      .dm-brand { font-size: 11.5px; font-weight: 600; color: var(--ink); }
      .dm-ver {
        font-size: 9px;
        padding: 2px 6px;
        border-radius: 99px;
        background: color-mix(in srgb, var(--accent) 14%, transparent);
        color: var(--accent);
        font-weight: 600;
      }
      .dm-open-btn {
        border: 0;
        padding: 5px 12px;
        border-radius: 8px;
        background: #0f172a;
        color: #fff;
        font: 600 10.5px/1 inherit;
        cursor: pointer;
      }
      [data-theme="dark"] .dm-open-btn { background: var(--accent); }
      .dm-kpis { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
      .dm-kpi {
        padding: 10px 11px;
        border-radius: 11px;
        background: #ffffff;
        border: 1px solid rgba(15, 23, 42, 0.06);
        display: flex;
        flex-direction: column;
        gap: 3px;
      }
      [data-theme="dark"] .dm-kpi { background: #1a1f2b; border-color: rgba(255, 255, 255, 0.07); }
      .dm-kl { font-size: 8px; letter-spacing: 0.06em; color: var(--ink-3); }
      .dm-kpi strong { font-size: 16px; font-weight: 700; color: var(--ink); line-height: 1.1; }
      .dm-kpi em { font-style: normal; font-size: 8px; color: var(--ink-3); }
      .dm-bottom { display: grid; grid-template-columns: 1.35fr 1fr; gap: 8px; flex: 1; }
      .dm-chart-card, .dm-check-card {
        padding: 10px 11px;
        border-radius: 11px;
        background: #ffffff;
        border: 1px solid rgba(15, 23, 42, 0.06);
        display: flex;
        flex-direction: column;
      }
      [data-theme="dark"] .dm-chart-card, [data-theme="dark"] .dm-check-card {
        background: #1a1f2b;
        border-color: rgba(255, 255, 255, 0.07);
      }
      .dm-cl { font-size: 8px; letter-spacing: 0.06em; color: var(--ink-3); margin-bottom: 6px; }
      .dm-chart-card svg { width: 100%; height: 48px; margin-top: auto; }
      .dm-chk {
        display: flex;
        align-items: center;
        gap: 6px;
        font-size: 10px;
        color: var(--ink-2);
        margin-top: 5px;
      }
      .dm-chk i {
        width: 5px;
        height: 5px;
        border-radius: 50%;
        background: var(--accent);
        flex-shrink: 0;
      }
      .dm-scrim {
        position: absolute;
        inset: 0;
        background: rgba(15, 23, 42, 0.2);
        opacity: 0;
        pointer-events: none;
      }
      .dm-modal {
        position: absolute;
        left: 50%;
        top: 50%;
        width: 274px;
        margin-left: -137px;
        margin-top: -78px;
        padding: 16px;
        border-radius: 18px;
        background: #ffffff;
        border: 1px solid rgba(15, 23, 42, 0.08);
        box-shadow: 0 28px 56px -12px rgba(15, 23, 42, 0.24), 0 4px 14px rgba(15, 23, 42, 0.08);
        will-change: transform, opacity;
      }
      [data-theme="dark"] .dm-modal {
        background: #1b202c;
        border-color: rgba(255, 255, 255, 0.12);
        box-shadow: 0 28px 60px -10px rgba(0, 0, 0, 0.8);
      }
      .dm-m-head {
        display: flex;
        align-items: flex-start;
        gap: 10px;
        margin-bottom: 12px;
      }
      .dm-m-ico {
        width: 28px;
        height: 28px;
        border-radius: 50%;
        background: color-mix(in srgb, var(--accent) 14%, #e0f2fe);
        color: var(--accent);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }
      .dm-m-ico svg { width: 15px; height: 15px; }
      .dm-m-title { font-size: 13px; font-weight: 700; color: var(--ink); letter-spacing: -0.01em; }
      .dm-m-sub { font-size: 10.5px; color: var(--ink-3); margin-top: 2px; line-height: 1.35; }
      .dm-m-strip {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 8px 10px;
        border-radius: 10px;
        background: #f4f7fb;
        border: 1px solid rgba(15, 23, 42, 0.05);
        font-size: 9px;
        color: var(--ink-3);
        margin-bottom: 12px;
      }
      [data-theme="dark"] .dm-m-strip { background: rgba(255, 255, 255, 0.05); border-color: rgba(255, 255, 255, 0.07); }
      .dm-ready { color: var(--accent); font-weight: 600; }
      .dm-m-actions { display: grid; grid-template-columns: 1fr 1.15fr; gap: 8px; }
      .dm-btn-ghost, .dm-btn-primary {
        height: 32px;
        border-radius: 10px;
        font: 600 11.5px/1 inherit;
        cursor: pointer;
        transition: transform 140ms ease;
      }
      .dm-btn-ghost:active, .dm-btn-primary:active { transform: scale(0.96); }
      .dm-btn-ghost {
        background: #ffffff;
        color: var(--ink-2);
        border: 1px solid rgba(15, 23, 42, 0.12);
      }
      [data-theme="dark"] .dm-btn-ghost { background: transparent; border-color: rgba(255, 255, 255, 0.16); color: #cbd5e1; }
      .dm-btn-primary {
        border: 0;
        background: #0f172a;
        color: #ffffff;
      }
      [data-theme="dark"] .dm-btn-primary { background: var(--accent); }
    `,
    js: `
      const bg = stage.querySelector('.dm-bg');
      const scrim = stage.querySelector('.dm-scrim');
      const modal = stage.querySelector('.dm-modal');
      const openBtn = stage.querySelector('.dm-open-btn');
      const closeBtns = stage.querySelectorAll('.dm-btn-ghost, .dm-btn-primary');
      const idle = FORMA.createIdleController(stage, 2400);

      let isOpen = false;
      const openSpring = new FORMA.Spring(0.18, { stiffness: 260, damping: 24 });

      function syncParams() {
        stage.style.setProperty('--accent', String(FORMA.params.accent || '#1d74f5'));
        const k = Number(FORMA.params.stiffness) || 260;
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
      setOpen(false);
      FORMA.onUpdate(syncParams);

      let clock = 0;
      FORMA.createLoop(({ dt }) => {
        if (idle.idle) {
          clock += dt;
          const cyc = clock % 4.4;
          const wantOpen = cyc >= 0.65 && cyc < 3.65;
          if (wantOpen !== isOpen) setOpen(wantOpen);
        }
        const t = openSpring.step(dt);
        const tc = FORMA.clamp(t, 0, 1);
        const dep = Number(FORMA.params.depth) || 1;

        const bgScale = 1 - 0.065 * dep * tc;
        const bgY = -5 * dep * tc;
        const blur = 2.0 * dep * tc;
        bg.style.transform = 'translate3d(0,' + bgY.toFixed(2) + 'px,0) scale(' + bgScale.toFixed(4) + ')';
        bg.style.filter = blur > 0.05 ? 'blur(' + blur.toFixed(2) + 'px)' : 'none';

        scrim.style.opacity = tc.toFixed(3);
        const mScale = FORMA.lerp(0.94, 1, t);
        const mY = FORMA.lerp(132, 0, t);
        modal.style.opacity = FORMA.smoothstep(0.02, 0.35, tc).toFixed(3);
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
    summaryZh: '暗黑细网格画布上的边缘微光右键菜单，弹簧高光胶囊沿操作行顺滑游走，聚焦导出项时优雅弹出二级子菜单。',
    summaryEn: 'Dark edge-lit context menu over a subtle coordinate grid with a spring-gliding highlight pill and cascading Export submenu.',
    tags: ['暗黑质感', '微交互', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '边缘高光色', labelEn: 'Edge Accent', type: 'color', defaultValue: '#38bdf8' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 340, min: 180, max: 540, step: 10 },
      { key: 'glow', labelZh: '高光亮度', labelEn: 'Edge Glow', type: 'range', defaultValue: 1, min: 0.3, max: 1.6, step: 0.1 },
    ],
    html: `
      <div class="cm-canvas">
        <div class="cm-shell">
          <div class="cm-menu">
            <div class="cm-head mono"><span>LAYER ACTIONS</span><span class="cm-tag">FRAME 01</span></div>
            <div class="cm-list">
              <div class="cm-rim"></div>
              <div class="cm-hl"></div>
              <button class="cm-row" data-i="0">
                <span class="cm-l"><svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="6" y="6" width="8" height="8" rx="1.6"/><path d="M4 12V5.5A1.5 1.5 0 015.5 4H12"/></svg>Copy Rebuild Pack</span>
                <kbd class="mono">⌘C</kbd>
              </button>
              <button class="cm-row is-active" data-i="1">
                <span class="cm-l"><svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M9 3.5l4.8 5.5L9 14.5 4.2 9 9 3.5z"/></svg>Inspect Shader</span>
                <kbd class="mono">⌘I</kbd>
              </button>
              <button class="cm-row" data-i="2">
                <span class="cm-l"><svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3.5" y="3.5" width="4.5" height="4.5" rx="1"/><rect x="10" y="3.5" width="4.5" height="4.5" rx="1"/><rect x="3.5" y="10" width="4.5" height="4.5" rx="1"/><rect x="10" y="10" width="4.5" height="4.5" rx="1"/></svg>Toggle Grid</span>
                <kbd class="mono">⌘G</kbd>
              </button>
              <div class="cm-sep"></div>
              <button class="cm-row" data-i="3" data-sub="1">
                <span class="cm-l"><svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M9 12V4.5"/><path d="M6 7.5L9 4.5 12 7.5"/><path d="M4 13.5h10"/></svg>Export HTML</span>
                <span class="cm-r"><kbd class="mono">⌘E</kbd><i class="cm-arr">›</i></span>
              </button>
              <button class="cm-row" data-i="4">
                <span class="cm-l"><svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="7.5" cy="9" r="3.5"/><circle cx="11" cy="9" r="3.5"/></svg>Duplicate</span>
                <kbd class="mono">⌘D</kbd>
              </button>
            </div>
          </div>
          <div class="cm-sub">
            <button class="cm-srow is-on" type="button"><span>Single HTML</span><kbd class="mono">HTML</kbd></button>
            <button class="cm-srow" type="button"><span>Motion Bundle</span><kbd class="mono">ZIP</kbd></button>
            <button class="cm-srow" type="button"><span>Copy Snippet</span><kbd class="mono">JSX</kbd></button>
          </div>
        </div>
      </div>
    `,
    css: `
      .cm-canvas {
        position: relative;
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        background-image:
          linear-gradient(90deg, rgba(148, 163, 184, 0.045) 1px, transparent 1px),
          linear-gradient(0deg, rgba(148, 163, 184, 0.045) 1px, transparent 1px);
        background-size: 24px 24px;
      }
      .cm-canvas::after {
        content: "";
        position: absolute;
        inset: 0;
        background: radial-gradient(circle at center, transparent 28%, var(--stage-bg) 78%);
        pointer-events: none;
      }
      .cm-shell {
        position: relative;
        z-index: 2;
        display: flex;
        align-items: flex-start;
      }
      .cm-menu {
        position: relative;
        width: 246px;
        padding: 8px;
        border-radius: 16px;
        background: linear-gradient(180deg, #131823 0%, #0b0e15 100%);
        border: 1px solid rgba(255, 255, 255, 0.11);
        box-shadow:
          0 28px 60px -14px rgba(0, 0, 0, 0.85),
          0 0 32px -12px color-mix(in srgb, var(--accent) 30%, transparent),
          inset 0 1px 0 color-mix(in srgb, var(--accent) 28%, rgba(255, 255, 255, 0.16));
      }
      .cm-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 4px 9px 8px;
        margin-bottom: 4px;
        border-bottom: 1px solid rgba(255, 255, 255, 0.06);
        font-size: 8.5px;
        letter-spacing: 0.1em;
        color: rgba(255, 255, 255, 0.35);
      }
      .cm-tag {
        color: var(--accent);
        background: color-mix(in srgb, var(--accent) 14%, transparent);
        padding: 2px 6px;
        border-radius: 6px;
      }
      .cm-list { position: relative; }
      .cm-rim {
        position: absolute;
        left: -8px;
        top: 0;
        width: 2.5px;
        height: 30px;
        border-radius: 99px;
        background: var(--accent);
        box-shadow: 0 0 12px var(--accent);
        pointer-events: none;
        will-change: transform, opacity;
      }
      .cm-hl {
        position: absolute;
        left: 0;
        right: 0;
        top: 0;
        height: 34px;
        border-radius: 10px;
        background: linear-gradient(90deg, color-mix(in srgb, var(--accent) 22%, transparent), color-mix(in srgb, var(--accent) 8%, transparent));
        border: 1px solid color-mix(in srgb, var(--accent) 42%, transparent);
        box-shadow: 0 4px 16px -6px color-mix(in srgb, var(--accent) 45%, transparent);
        pointer-events: none;
        will-change: transform;
      }
      .cm-row {
        position: relative;
        z-index: 2;
        width: 100%;
        height: 34px;
        padding: 0 9px;
        border: 0;
        background: transparent;
        color: rgba(226, 232, 240, 0.62);
        display: flex;
        align-items: center;
        justify-content: space-between;
        font: 500 12px/1 inherit;
        cursor: pointer;
        border-radius: 10px;
        transition: color 150ms ease;
      }
      .cm-row.is-active { color: #f8fafc; }
      .cm-l {
        display: inline-flex;
        align-items: center;
        gap: 8px;
      }
      .cm-l svg { width: 14px; height: 14px; opacity: 0.7; }
      .cm-row.is-active .cm-l svg { color: var(--accent); opacity: 1; }
      .cm-r { display: inline-flex; align-items: center; gap: 5px; }
      .cm-arr { font-style: normal; font-size: 13px; color: rgba(255, 255, 255, 0.35); }
      .cm-row.is-active .cm-arr { color: var(--accent); }
      .cm-row kbd, .cm-srow kbd {
        font-size: 9.5px;
        color: rgba(255, 255, 255, 0.42);
        padding: 2px 6px;
        border-radius: 6px;
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid rgba(255, 255, 255, 0.08);
      }
      .cm-row.is-active kbd, .cm-srow.is-on kbd {
        color: var(--accent);
        background: color-mix(in srgb, var(--accent) 14%, transparent);
        border-color: color-mix(in srgb, var(--accent) 40%, transparent);
      }
      .cm-sep {
        height: 1px;
        margin: 5px 6px;
        background: rgba(255, 255, 255, 0.07);
      }
      .cm-sub {
        position: absolute;
        left: calc(100% + 8px);
        top: 134px;
        width: 148px;
        padding: 6px;
        border-radius: 13px;
        background: linear-gradient(180deg, #131823 0%, #0b0e15 100%);
        border: 1px solid rgba(255, 255, 255, 0.11);
        box-shadow: 0 22px 46px -12px rgba(0, 0, 0, 0.85), inset 0 1px 0 rgba(255, 255, 255, 0.12);
        display: flex;
        flex-direction: column;
        gap: 2px;
        transform-origin: left center;
        will-change: transform, opacity;
      }
      .cm-srow {
        height: 29px;
        padding: 0 8px;
        border: 0;
        border-radius: 8px;
        background: transparent;
        color: rgba(226, 232, 240, 0.64);
        display: flex;
        align-items: center;
        justify-content: space-between;
        font: 500 11px/1 inherit;
        cursor: pointer;
      }
      .cm-srow.is-on, .cm-srow:hover {
        background: color-mix(in srgb, var(--accent) 18%, transparent);
        color: #f8fafc;
      }
    `,
    js: `
      const rows = Array.from(stage.querySelectorAll('.cm-row'));
      const hl = stage.querySelector('.cm-hl');
      const rim = stage.querySelector('.cm-rim');
      const sub = stage.querySelector('.cm-sub');
      const srows = Array.from(stage.querySelectorAll('.cm-srow'));
      const idle = FORMA.createIdleController(stage, 2100);

      let active = 1;
      const ySpring = new FORMA.Spring(34, { stiffness: 340, damping: 27 });
      const subSpring = new FORMA.Spring(0, { stiffness: 320, damping: 24 });
      const pressSpring = new FORMA.Spring(1, { stiffness: 450, damping: 25 });

      function syncParams() {
        stage.style.setProperty('--accent', String(FORMA.params.accent || '#38bdf8'));
        const k = Number(FORMA.params.stiffness) || 340;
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
        const hasSub = rows[idx].dataset.sub === '1';
        subSpring.set(hasSub ? 1 : 0);
        sub.style.pointerEvents = hasSub ? 'auto' : 'none';
      }

      rows.forEach((row, i) => {
        row.addEventListener('pointerenter', () => { idle.markInput(); focusRow(i, false); });
        row.addEventListener('pointerdown', () => { idle.markInput(); focusRow(i, false); pressSpring.set(0.97); });
      });
      srows.forEach((sr, i) => {
        sr.addEventListener('pointerenter', () => {
          idle.markInput();
          srows.forEach((x, j) => x.classList.toggle('is-on', j === i));
        });
      });
      window.addEventListener('pointerup', () => pressSpring.set(1));

      syncParams();
      focusRow(1, true);
      FORMA.onUpdate(syncParams);

      let clock = 0;
      const seq = [1, 2, 3, 4, 0];
      let seqIdx = 0;
      FORMA.createLoop(({ dt }) => {
        if (idle.idle) {
          clock += dt;
          if (clock >= 1.15) {
            clock = 0;
            seqIdx = (seqIdx + 1) % seq.length;
            focusRow(seq[seqIdx], false);
          }
        }
        const y = ySpring.step(dt);
        const s = pressSpring.step(dt);
        const st = subSpring.step(dt);
        const stc = FORMA.clamp(st, 0, 1);
        hl.style.transform = 'translate3d(0,' + y.toFixed(2) + 'px,0) scale(' + s.toFixed(4) + ')';
        rim.style.transform = 'translate3d(0,' + (y + 2).toFixed(2) + 'px,0)';
        sub.style.opacity = stc.toFixed(3);
        sub.style.transform = 'translate3d(' + ((1 - st) * -10).toFixed(2) + 'px,0,0) scale(' + (0.94 + st * 0.06).toFixed(4) + ')';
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
    summaryZh: '画布图层面板与底部环形倒计时撤销胶囊联动，支持横向弹性拖拽、一键撤销并平滑变形为 Restored 恢复确认胶囊。',
    summaryEn: 'Canvas layer panel paired with a floating countdown-ring Undo pill that morphs into a Restored badge and revives the archived layer.',
    tags: ['微交互', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '强调色', labelEn: 'Accent', type: 'color', defaultValue: '#1d74f5' },
      { key: 'duration', labelZh: '倒计时时长', labelEn: 'Countdown', type: 'range', defaultValue: 4.5, min: 2, max: 8, step: 0.5, unit: 's' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 300, min: 160, max: 460, step: 10 },
    ],
    html: `
      <div class="ub-wrap">
        <div class="ub-panel">
          <div class="ub-phead mono">
            <span>LAYERS · CANVAS 01</span>
            <span class="ub-pstat">2 ACTIVE · 1 ARCHIVED</span>
          </div>
          <div class="ub-row"><span class="ub-num mono">01</span><span class="ub-name">Hero Surface</span><span class="ub-dim mono">1280 × 800</span></div>
          <div class="ub-row"><span class="ub-num mono">02</span><span class="ub-name">Specular Grid</span><span class="ub-dim mono">OPACITY 18%</span></div>
          <div class="ub-slot is-archived" role="button" tabindex="0">
            <div class="ub-slot-empty mono">03 · GLASS VEIL ARCHIVED</div>
            <div class="ub-slot-live">
              <span class="ub-num mono">03</span>
              <span class="ub-name">Glass Veil</span>
              <span class="ub-rtag mono">RESTORED</span>
            </div>
          </div>
        </div>
        <div class="ub-bar">
          <div class="ub-arc-wrap">
            <svg class="ub-ring-svg" viewBox="0 0 28 28">
              <circle class="ub-rbg" cx="14" cy="14" r="10.5"/>
              <circle class="ub-rfg" cx="14" cy="14" r="10.5"/>
            </svg>
            <span class="ub-ring-ico">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="3.5 8.5 6.8 11.5 12.5 5"/></svg>
            </span>
          </div>
          <div class="ub-copy">
            <div class="ub-title">Layer archived</div>
            <div class="ub-sub mono">SWIPE TO DISMISS</div>
          </div>
          <button class="ub-undo" type="button">Undo</button>
          <span class="ub-done-tag mono">03 LAYER</span>
        </div>
      </div>
    `,
    css: `
      .ub-wrap {
        width: min(362px, 90vw);
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 14px;
      }
      .ub-panel {
        width: 100%;
        padding: 13px 14px 12px;
        border-radius: 18px;
        background: #ffffff;
        border: 1px solid rgba(15, 23, 42, 0.075);
        box-shadow: 0 16px 36px -14px rgba(15, 23, 42, 0.1), 0 1px 2px rgba(15, 23, 42, 0.04);
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      [data-theme="dark"] .ub-panel {
        background: #131720;
        border-color: rgba(255, 255, 255, 0.09);
        box-shadow: 0 20px 42px -12px rgba(0, 0, 0, 0.72);
      }
      .ub-phead {
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: 8.5px;
        letter-spacing: 0.08em;
        color: var(--ink-3);
        padding: 0 2px 4px;
      }
      .ub-pstat.is-ok { color: var(--accent); font-weight: 600; }
      .ub-row {
        height: 31px;
        padding: 0 10px;
        border-radius: 10px;
        background: #f8fafc;
        border: 1px solid rgba(15, 23, 42, 0.04);
        display: flex;
        align-items: center;
        gap: 9px;
      }
      [data-theme="dark"] .ub-row { background: rgba(255, 255, 255, 0.035); border-color: rgba(255, 255, 255, 0.05); }
      .ub-num { font-size: 9.5px; color: var(--ink-3); }
      .ub-name { font-size: 11.5px; font-weight: 600; color: var(--ink); flex: 1; }
      .ub-dim { font-size: 9px; color: var(--ink-3); }
      .ub-slot {
        position: relative;
        height: 33px;
        border-radius: 10px;
        cursor: pointer;
        overflow: hidden;
      }
      .ub-slot-empty {
        position: absolute;
        inset: 0;
        border-radius: 10px;
        border: 1px dashed rgba(15, 23, 42, 0.14);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 9px;
        letter-spacing: 0.07em;
        color: var(--ink-3);
        transition: opacity 220ms ease;
      }
      [data-theme="dark"] .ub-slot-empty { border-color: rgba(255, 255, 255, 0.16); }
      .ub-slot-live {
        position: absolute;
        inset: 0;
        padding: 0 10px;
        border-radius: 10px;
        background: color-mix(in srgb, var(--accent) 12%, #f0f9ff);
        border: 1px solid color-mix(in srgb, var(--accent) 34%, transparent);
        display: flex;
        align-items: center;
        gap: 9px;
        opacity: 0;
        transform: translateY(6px);
        transition: opacity 260ms ease, transform 280ms cubic-bezier(0.2, 0.8, 0.2, 1);
      }
      [data-theme="dark"] .ub-slot-live {
        background: color-mix(in srgb, var(--accent) 18%, #101624);
      }
      .ub-slot:not(.is-archived) .ub-slot-empty { opacity: 0; }
      .ub-slot:not(.is-archived) .ub-slot-live { opacity: 1; transform: translateY(0); }
      .ub-rtag {
        font-size: 8.5px;
        font-weight: 700;
        color: var(--accent);
        padding: 2px 6px;
        border-radius: 99px;
        background: color-mix(in srgb, var(--accent) 14%, #ffffff);
      }
      .ub-bar {
        position: relative;
        height: 46px;
        padding: 0 8px 0 12px;
        border-radius: 999px;
        background: #ffffff;
        border: 1px solid rgba(15, 23, 42, 0.08);
        box-shadow: 0 16px 34px -10px rgba(15, 23, 42, 0.14), 0 2px 6px rgba(15, 23, 42, 0.05);
        display: flex;
        align-items: center;
        gap: 10px;
        cursor: grab;
        touch-action: none;
        will-change: transform, width, opacity;
        transition: background 240ms ease, border-color 240ms ease, box-shadow 240ms ease;
      }
      [data-theme="dark"] .ub-bar {
        background: #171c26;
        border-color: rgba(255, 255, 255, 0.11);
        box-shadow: 0 20px 42px -12px rgba(0, 0, 0, 0.78);
      }
      .ub-bar.is-restored {
        background: linear-gradient(95deg, #f0f9ff 0%, color-mix(in srgb, var(--accent) 16%, #ffffff) 100%);
        border-color: color-mix(in srgb, var(--accent) 40%, rgba(15, 23, 42, 0.08));
        box-shadow: 0 14px 30px -10px color-mix(in srgb, var(--accent) 34%, transparent);
      }
      [data-theme="dark"] .ub-bar.is-restored {
        background: linear-gradient(95deg, #141c2c 0%, color-mix(in srgb, var(--accent) 22%, #141c2c) 100%);
      }
      .ub-bar:active { cursor: grabbing; }
      .ub-arc-wrap {
        position: relative;
        width: 26px;
        height: 26px;
        flex-shrink: 0;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .ub-ring-svg { width: 26px; height: 26px; transform: rotate(-90deg); }
      .ub-rbg { fill: none; stroke: rgba(15, 23, 42, 0.1); stroke-width: 2.2; }
      [data-theme="dark"] .ub-rbg { stroke: rgba(255, 255, 255, 0.12); }
      .ub-rfg {
        fill: none;
        stroke: var(--accent);
        stroke-width: 2.3;
        stroke-linecap: round;
        stroke-dasharray: 66;
        stroke-dashoffset: 0;
      }
      .ub-ring-ico {
        position: absolute;
        width: 14px;
        height: 14px;
        color: var(--accent);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        opacity: 0.85;
      }
      .ub-ring-ico svg { width: 11px; height: 11px; }
      .ub-copy { flex: 1; min-width: 0; white-space: nowrap; }
      .ub-title { font-size: 12px; font-weight: 600; color: var(--ink); line-height: 1.15; }
      .ub-sub { font-size: 8.5px; letter-spacing: 0.06em; color: var(--ink-3); margin-top: 2px; }
      .ub-bar.is-restored .ub-sub { display: none; }
      .ub-undo {
        border: 0;
        height: 30px;
        padding: 0 16px;
        border-radius: 999px;
        background: var(--accent);
        color: #ffffff;
        font: 600 11.5px/1 inherit;
        cursor: pointer;
        box-shadow: 0 6px 14px -4px color-mix(in srgb, var(--accent) 55%, transparent);
        flex-shrink: 0;
      }
      .ub-bar.is-restored .ub-undo { display: none; }
      .ub-done-tag {
        display: none;
        font-size: 9px;
        font-weight: 600;
        letter-spacing: 0.06em;
        color: var(--accent);
        padding: 4px 9px;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.72);
        flex-shrink: 0;
      }
      [data-theme="dark"] .ub-done-tag { background: rgba(255, 255, 255, 0.08); }
      .ub-bar.is-restored .ub-done-tag { display: inline-flex; }
    `,
    js: `
      const bar = stage.querySelector('.ub-bar');
      const slot = stage.querySelector('.ub-slot');
      const pstat = stage.querySelector('.ub-pstat');
      const titleEl = stage.querySelector('.ub-title');
      const undoBtn = stage.querySelector('.ub-undo');
      const rfg = stage.querySelector('.ub-rfg');
      const idle = FORMA.createIdleController(stage, 2400);

      const CIRC = 66;
      let progress = 1;
      let isRestored = false;
      let dragging = false;
      let startX = 0;

      const xSpring = new FORMA.Spring(0, { stiffness: 300, damping: 24 });
      const wSpring = new FORMA.Spring(292, { stiffness: 300, damping: 24 });
      const sSpring = new FORMA.Spring(1, { stiffness: 380, damping: 22 });

      function syncParams() {
        stage.style.setProperty('--accent', String(FORMA.params.accent || '#1d74f5'));
        const k = Number(FORMA.params.stiffness) || 300;
        const d = Math.round(Math.sqrt(k) * 1.42);
        xSpring.stiffness = k; xSpring.damping = d;
        wSpring.stiffness = k; wSpring.damping = d;
      }

      function setRestored(val) {
        isRestored = val;
        bar.classList.toggle('is-restored', val);
        slot.classList.toggle('is-archived', !val);
        pstat.classList.toggle('is-ok', val);
        pstat.textContent = val ? '3 ACTIVE' : '2 ACTIVE · 1 ARCHIVED';
        titleEl.textContent = val ? 'Restored ✓' : 'Layer archived';
        wSpring.set(val ? 204 : 292);
        if (val) {
          progress = 1;
          sSpring.impulse(1.1);
          xSpring.set(0);
        }
      }

      undoBtn.addEventListener('pointerdown', (e) => e.stopPropagation());
      undoBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        idle.markInput();
        setRestored(true);
      });
      slot.addEventListener('click', () => {
        idle.markInput();
        setRestored(!isRestored);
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
        if (Math.abs(xSpring.value) > 85) {
          setRestored(!isRestored);
          xSpring.set(0);
        } else {
          xSpring.set(0);
        }
      };
      bar.addEventListener('pointerup', finish);
      bar.addEventListener('pointercancel', finish);

      syncParams();
      setRestored(false);
      FORMA.onUpdate(syncParams);

      let clock = 1.35;
      FORMA.createLoop(({ dt }) => {
        const dur = Number(FORMA.params.duration) || 4.5;
        if (idle.idle && !dragging) {
          clock += dt;
          const cyc = clock % 4.0;
          if (cyc < 2.1) {
            if (isRestored) setRestored(false);
            progress = FORMA.clamp(1 - cyc / 2.3, 0.08, 1);
            xSpring.set(0);
          } else {
            if (!isRestored) setRestored(true);
            xSpring.set(0);
          }
        } else if (!isRestored && !dragging) {
          progress = Math.max(0, progress - dt / dur);
          if (progress <= 0) progress = 1;
        }

        const x = dragging ? xSpring.value : xSpring.step(dt);
        const w = wSpring.step(dt);
        const s = sSpring.step(dt);
        const rot = x * 0.11;
        const op = FORMA.clamp(1 - Math.abs(x) / 190, 0.25, 1);
        bar.style.width = w.toFixed(2) + 'px';
        bar.style.opacity = op.toFixed(3);
        bar.style.transform = 'translate3d(' + x.toFixed(2) + 'px,0,0) rotate(' + rot.toFixed(2) + 'deg) scale(' + s.toFixed(4) + ')';
        rfg.style.strokeDashoffset = (CIRC * (1 - (isRestored ? 1 : progress))).toFixed(2);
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
    summaryZh: '暗黑硬件级三键 HUD 悬浮舱，按序或实时键盘按下 ⌘ + ⇧ + K 时展现精确键程下沉、冰蓝背光描边与命令栏点亮。',
    summaryEn: 'Obsidian hardware keycap HUD depressing ⌘ + ⇧ + K in chord sequence or live keyboard input with icy cyan rim backlight.',
    tags: ['暗黑质感', '微交互', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '按键背光', labelEn: 'Backlight', type: 'color', defaultValue: '#38bdf8' },
      { key: 'stiffness', labelZh: '回弹刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 420, min: 220, max: 600, step: 20 },
      { key: 'travel', labelZh: '下压键程', labelEn: 'Key Travel', type: 'range', defaultValue: 4, min: 2, max: 7, step: 0.5, unit: 'px' },
    ],
    html: `
      <div class="kh-wrap">
        <div class="kh-aura"></div>
        <div class="kh-bay">
          <div class="kh-head mono">
            <span>KEYCAP HUD · LIVE</span>
            <i class="kh-led"></i>
          </div>
          <div class="kh-row">
            <button class="kh-key" data-k="Meta" type="button">
              <span class="kh-glyph">⌘</span>
              <span class="kh-sub mono">CMD</span>
            </button>
            <span class="kh-sep">+</span>
            <button class="kh-key" data-k="Shift" type="button">
              <span class="kh-glyph">⇧</span>
              <span class="kh-sub mono">SHIFT</span>
            </button>
            <span class="kh-sep">+</span>
            <button class="kh-key" data-k="k" type="button">
              <span class="kh-glyph">K</span>
              <span class="kh-sub mono">KEY</span>
            </button>
          </div>
          <div class="kh-foot mono">OPEN COMMAND PALETTE</div>
        </div>
      </div>
    `,
    css: `
      .kh-wrap {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .kh-aura {
        position: absolute;
        width: 310px;
        height: 168px;
        border-radius: 36px;
        background: radial-gradient(ellipse at center, color-mix(in srgb, var(--accent) 36%, transparent) 0%, transparent 72%);
        filter: blur(26px);
        opacity: 0.2;
        pointer-events: none;
        will-change: opacity;
      }
      .kh-bay {
        position: relative;
        width: min(306px, 88vw);
        padding: 13px 18px 14px;
        border-radius: 20px;
        background: linear-gradient(180deg, #121620 0%, #090c12 100%);
        border: 1px solid rgba(255, 255, 255, 0.09);
        box-shadow:
          0 28px 58px -14px rgba(0, 0, 0, 0.85),
          inset 0 1px 0 rgba(255, 255, 255, 0.12);
        display: flex;
        flex-direction: column;
        gap: 13px;
        transition: border-color 220ms ease;
      }
      .kh-bay.is-chord {
        border-color: color-mix(in srgb, var(--accent) 36%, rgba(255, 255, 255, 0.12));
      }
      .kh-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 8.5px;
        letter-spacing: 0.12em;
        color: rgba(255, 255, 255, 0.34);
      }
      .kh-led {
        display: block;
        width: 5.5px;
        height: 5.5px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.18);
        transition: background 180ms ease, box-shadow 180ms ease;
      }
      .kh-bay.is-any .kh-led {
        background: var(--accent);
        box-shadow: 0 0 10px var(--accent);
      }
      .kh-row {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 9px;
      }
      .kh-sep {
        font-size: 11px;
        color: rgba(255, 255, 255, 0.22);
      }
      .kh-key {
        position: relative;
        width: 72px;
        height: 64px;
        padding: 0;
        border-radius: 14px;
        border: 1px solid rgba(255, 255, 255, 0.11);
        background: linear-gradient(180deg, #1d222e 0%, #11151d 100%);
        color: rgba(226, 232, 240, 0.68);
        display: inline-flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 5px;
        cursor: pointer;
        box-shadow:
          0 5px 0 #05070b,
          0 10px 18px -6px rgba(0, 0, 0, 0.72),
          inset 0 1px 0 rgba(255, 255, 255, 0.16);
        will-change: transform, box-shadow;
        transition: border-color 140ms ease, color 140ms ease, background 140ms ease;
      }
      .kh-glyph {
        font-size: 19px;
        font-weight: 600;
        line-height: 1;
      }
      .kh-sub {
        font-size: 7.5px;
        letter-spacing: 0.12em;
        color: rgba(255, 255, 255, 0.3);
      }
      .kh-key.is-down {
        border-color: color-mix(in srgb, var(--accent) 78%, #ffffff 15%);
        background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 26%, #182334) 0%, #0e1624 100%);
        color: #f8fafc;
      }
      .kh-key.is-down .kh-glyph {
        color: #ffffff;
        text-shadow: 0 0 14px var(--accent);
      }
      .kh-key.is-down .kh-sub {
        color: var(--accent);
      }
      .kh-foot {
        text-align: center;
        font-size: 8.5px;
        letter-spacing: 0.14em;
        color: rgba(255, 255, 255, 0.32);
        padding-top: 4px;
        border-top: 1px solid rgba(255, 255, 255, 0.05);
        transition: color 200ms ease, text-shadow 200ms ease;
      }
      .kh-bay.is-chord .kh-foot {
        color: #e0f2fe;
        text-shadow: 0 0 12px color-mix(in srgb, var(--accent) 65%, transparent);
      }
    `,
    js: `
      const bay = stage.querySelector('.kh-bay');
      const aura = stage.querySelector('.kh-aura');
      const keys = Array.from(stage.querySelectorAll('.kh-key'));
      const idle = FORMA.createIdleController(stage, 2100);

      const springs = keys.map(() => new FORMA.Spring(0, { stiffness: 420, damping: 24 }));
      const down = keys.map(() => false);

      function syncParams() {
        stage.style.setProperty('--accent', String(FORMA.params.accent || '#38bdf8'));
        const k = Number(FORMA.params.stiffness) || 420;
        const d = Math.round(Math.sqrt(k) * 1.2);
        springs.forEach((s) => { s.stiffness = k; s.damping = d; });
      }

      function setKey(idx, isDown) {
        if (idx < 0 || idx >= keys.length) return;
        down[idx] = isDown;
        springs[idx].set(isDown ? 1 : 0);
        keys[idx].classList.toggle('is-down', isDown);
      }

      keys.forEach((btn, i) => {
        btn.addEventListener('pointerdown', () => { idle.markInput(); setKey(i, true); });
        btn.addEventListener('pointerup', () => setKey(i, false));
        btn.addEventListener('pointerleave', () => { if (down[i]) setKey(i, false); });
      });

      window.addEventListener('keydown', (e) => {
        idle.markInput();
        const kLower = e.key.toLowerCase();
        const idx = keys.findIndex((b) => b.dataset.k.toLowerCase() === kLower);
        if (idx !== -1) setKey(idx, true);
      });
      window.addEventListener('keyup', (e) => {
        const kLower = e.key.toLowerCase();
        const idx = keys.findIndex((b) => b.dataset.k.toLowerCase() === kLower);
        if (idx !== -1) setKey(idx, false);
      });

      syncParams();
      FORMA.onUpdate(syncParams);

      let clock = 0.55;
      FORMA.createLoop(({ dt }) => {
        if (idle.idle) {
          clock += dt;
          const cyc = clock % 3.6;
          setKey(0, cyc >= 0.72 && cyc < 3.25);
          setKey(1, cyc >= 1.25 && cyc < 3.15);
          setKey(2, cyc >= 1.55 && cyc < 3.05);
        }
        const travel = Number(FORMA.params.travel) || 4;
        let sum = 0;
        for (let i = 0; i < keys.length; i++) {
          const t = FORMA.clamp(springs[i].step(dt), 0, 1.12);
          sum += t;
          const y = t * travel;
          const depth = Math.max(0.8, (1 - t) * 5);
          const glow = t > 0.04
            ? ', 0 0 ' + (22 * t).toFixed(1) + 'px color-mix(in srgb, var(--accent) ' + Math.round(t * 58) + '%, transparent), inset 0 0 ' + (12 * t).toFixed(1) + 'px color-mix(in srgb, var(--accent) ' + Math.round(t * 28) + '%, transparent)'
            : ', inset 0 1px 0 rgba(255,255,255,0.16)';
          keys[i].style.transform = 'translate3d(0,' + y.toFixed(2) + 'px,0) scale(' + (1 - t * 0.025).toFixed(4) + ')';
          keys[i].style.boxShadow = '0 ' + depth.toFixed(2) + 'px 0 #05070b, 0 8px 18px -6px rgba(0,0,0,0.72)' + glow;
        }
        const anyDown = sum > 0.2;
        const fullChord = down[0] && down[1] && down[2];
        bay.classList.toggle('is-any', anyDown);
        bay.classList.toggle('is-chord', fullChord);
        aura.style.opacity = (0.14 + (sum / 3) * 0.78).toFixed(3);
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
    summaryZh: '暗黑悬浮 ⌘ + K 雕塑键帽徽章，错峰下压时释放柔和的冰蓝圆角声波扩散环与背光微晕。',
    summaryEn: 'Sculpted obsidian ⌘ + K physical keycaps depressing in crisp stagger while radiating an expanding cyan acoustic pulse ring.',
    tags: ['暗黑质感', '微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '激活强调色', labelEn: 'Accent', type: 'color', defaultValue: '#38bdf8' },
      { key: 'stiffness', labelZh: '回弹刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 400, min: 200, max: 580, step: 20 },
      { key: 'travel', labelZh: '下压深度', labelEn: 'Key Travel', type: 'range', defaultValue: 4, min: 2, max: 6.5, step: 0.5, unit: 'px' },
    ],
    html: `
      <div class="scb-stage" role="button" tabindex="0" aria-label="Trigger Shortcut Chord">
        <div class="scb-glow"></div>
        <div class="scb-ring scb-ring-a"></div>
        <div class="scb-ring scb-ring-b"></div>
        <div class="scb-chord">
          <div class="scb-cap">⌘</div>
          <span class="scb-plus">+</span>
          <div class="scb-cap">K</div>
        </div>
      </div>
    `,
    css: `
      .scb-stage {
        position: relative;
        width: 240px;
        height: 140px;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
      }
      .scb-glow {
        position: absolute;
        width: 190px;
        height: 94px;
        border-radius: 30px;
        background: radial-gradient(ellipse at center, color-mix(in srgb, var(--accent) 42%, transparent) 0%, transparent 72%);
        filter: blur(22px);
        opacity: 0.18;
        pointer-events: none;
        will-change: opacity, transform;
      }
      .scb-ring {
        position: absolute;
        width: 184px;
        height: 94px;
        border-radius: 26px;
        border: 1.5px solid color-mix(in srgb, var(--accent) 68%, rgba(255, 255, 255, 0.26));
        box-shadow: 0 0 22px -3px color-mix(in srgb, var(--accent) 48%, transparent);
        pointer-events: none;
        opacity: 0;
        will-change: transform, opacity;
      }
      .scb-chord {
        position: relative;
        z-index: 2;
        display: flex;
        align-items: center;
        gap: 11px;
      }
      .scb-plus {
        font-size: 13px;
        font-weight: 600;
        color: rgba(255, 255, 255, 0.34);
      }
      [data-theme="light"] .scb-plus { color: rgba(15, 23, 42, 0.34); }
      .scb-cap {
        width: 74px;
        height: 74px;
        border-radius: 17px;
        background: linear-gradient(180deg, #232a38 0%, #121620 100%);
        border: 1px solid rgba(255, 255, 255, 0.14);
        color: rgba(244, 248, 255, 0.92);
        font-size: 24px;
        font-weight: 500;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow:
          0 6px 0 #06080d,
          0 14px 26px -6px rgba(0, 0, 0, 0.78),
          inset 0 1px 0 rgba(255, 255, 255, 0.22);
        will-change: transform, box-shadow;
        transition: border-color 140ms ease, color 140ms ease;
      }
      [data-theme="light"] .scb-cap {
        background: linear-gradient(180deg, #ffffff 0%, #eef2f7 100%);
        border-color: rgba(15, 23, 42, 0.12);
        color: #0f172a;
        box-shadow: 0 5px 0 rgba(15, 23, 42, 0.14), 0 12px 22px -6px rgba(15, 23, 42, 0.16), inset 0 1px 0 #ffffff;
      }
      .scb-cap.is-lit {
        border-color: color-mix(in srgb, var(--accent) 72%, #ffffff 18%);
        color: #ffffff;
      }
      [data-theme="light"] .scb-cap.is-lit { color: var(--accent); }
    `,
    js: `
      const wrap = stage.querySelector('.scb-stage');
      const caps = Array.from(stage.querySelectorAll('.scb-cap'));
      const glow = stage.querySelector('.scb-glow');
      const ringA = stage.querySelector('.scb-ring-a');
      const ringB = stage.querySelector('.scb-ring-b');
      const idle = FORMA.createIdleController(stage, 2200);

      const springs = caps.map(() => new FORMA.Spring(0, { stiffness: 400, damping: 24 }));
      let chordElapsed = 0.02;

      function syncParams() {
        stage.style.setProperty('--accent', String(FORMA.params.accent || '#38bdf8'));
        const k = Number(FORMA.params.stiffness) || 400;
        const d = Math.round(Math.sqrt(k) * 1.22);
        springs.forEach((s) => { s.stiffness = k; s.damping = d; });
      }

      function fireChord() {
        chordElapsed = 0;
      }

      wrap.addEventListener('pointerdown', () => {
        idle.markInput();
        fireChord();
      });
      window.addEventListener('keydown', (e) => {
        if (e.key.toLowerCase() === 'k' || e.key === 'Meta') {
          idle.markInput();
          fireChord();
        }
      });

      syncParams();
      FORMA.onUpdate(syncParams);

      let idleTimer = 0;
      FORMA.createLoop(({ dt }) => {
        if (idle.idle && chordElapsed < 0) {
          idleTimer += dt;
          if (idleTimer >= 0.45) {
            idleTimer = 0;
            fireChord();
          }
        }
        let pulseT = 0;
        if (chordElapsed >= 0) {
          chordElapsed += dt;
          const aDown = chordElapsed >= 0 && chordElapsed < 0.62;
          const bDown = chordElapsed >= 0.08 && chordElapsed < 0.62;
          springs[0].set(aDown ? 1 : 0);
          springs[1].set(bDown ? 1 : 0);
          caps[0].classList.toggle('is-lit', aDown);
          caps[1].classList.toggle('is-lit', bDown);
          if (chordElapsed >= 0.06) {
            pulseT = FORMA.clamp((chordElapsed - 0.06) / 1.05, 0, 1);
          }
          if (chordElapsed >= 1.15) {
            chordElapsed = -1;
            springs[0].set(0);
            springs[1].set(0);
            caps[0].classList.remove('is-lit');
            caps[1].classList.remove('is-lit');
          }
        }

        const travel = Number(FORMA.params.travel) || 4;
        const isLight = FORMA.theme === 'light';
        let sum = 0;
        for (let i = 0; i < caps.length; i++) {
          const t = FORMA.clamp(springs[i].step(dt), 0, 1.15);
          sum += t;
          const y = t * travel;
          const sh = Math.max(0.8, (1 - t) * 6);
          const rimSh = isLight ? 'rgba(15,23,42,0.14)' : '#06080d';
          const litGlow = t > 0.04
            ? ', 0 0 ' + (24 * t).toFixed(1) + 'px color-mix(in srgb, var(--accent) ' + Math.round(t * 64) + '%, transparent)'
            : '';
          caps[i].style.transform = 'translate3d(0,' + y.toFixed(2) + 'px,0) scale(' + (1 - t * 0.03).toFixed(4) + ')';
          caps[i].style.boxShadow = '0 ' + sh.toFixed(2) + 'px 0 ' + rimSh + ', 0 12px 24px -6px rgba(0,0,0,' + (isLight ? '0.16' : '0.78') + ')' + litGlow;
        }

        glow.style.opacity = (0.18 + (sum / 2) * 0.72).toFixed(3);
        const rOpA = pulseT > 0 && pulseT < 1 ? Math.sin(pulseT * Math.PI) * 0.85 : 0;
        const rScA = 1 + pulseT * 0.26;
        ringA.style.opacity = rOpA.toFixed(3);
        ringA.style.transform = 'scale(' + rScA.toFixed(4) + ')';

        const pB = FORMA.clamp((pulseT - 0.16) / 0.84, 0, 1);
        const rOpB = pB > 0 && pB < 1 ? Math.sin(pB * Math.PI) * 0.52 : 0;
        const rScB = 1 + pB * 0.44;
        ringB.style.opacity = rOpB.toFixed(3);
        ringB.style.transform = 'scale(' + rScB.toFixed(4) + ')';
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
    summaryZh: '纯白画廊级四联物理光学卡片堆，支持横向拖拽飞出、阻尼倾斜与底部胶囊指示点联动循环补位。',
    summaryEn: 'Editorial white 4-card spring poker deck with velocity-tilted swipe dismissal, depth scale-up recycling, and synced pill dots.',
    tags: ['卡片', '弹簧动画', '交互', '3D 动效'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '强调色', labelEn: 'Accent', type: 'color', defaultValue: '#38bdf8' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 260, min: 140, max: 440, step: 10 },
      { key: 'damping', labelZh: '阻尼系数', labelEn: 'Damping', type: 'range', defaultValue: 20, min: 12, max: 34, step: 1 },
    ],
    html: `
      <div class="spd-wrap">
        <div class="spd-deck">
          <div class="spd-card" data-c="0">
            <div class="spd-top">
              <span class="spd-tl mono"><i></i>CARD 01 / 04</span>
              <span class="spd-tr mono">IOR 1.52</span>
            </div>
            <div class="spd-glyph">
              <svg viewBox="0 0 64 44" fill="none" stroke="currentColor" stroke-width="1.5">
                <circle cx="32" cy="22" r="13" opacity="0.85"/>
                <circle cx="32" cy="22" r="7.5" stroke="var(--accent)" opacity="0.65"/>
                <circle cx="32" cy="22" r="2.2" fill="currentColor" stroke="none"/>
              </svg>
            </div>
            <div class="spd-title">01 · Optics</div>
            <div class="spd-sub">Refraction &amp; Specular Index</div>
            <div class="spd-foot mono"><span>SPRING INERTIA</span><em>12.5 DEG</em></div>
          </div>
          <div class="spd-card" data-c="1">
            <div class="spd-top">
              <span class="spd-tl mono"><i></i>CARD 02 / 04</span>
              <span class="spd-tr mono">K 260 N/M</span>
            </div>
            <div class="spd-glyph">
              <svg viewBox="0 0 64 44" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 24 L20 24 L24 12 L29 31 L34 16 L39 27 L44 21 L52 22"/>
                <circle cx="52" cy="22" r="2" fill="var(--accent)" stroke="none"/>
              </svg>
            </div>
            <div class="spd-title">02 · Kinetics</div>
            <div class="spd-sub">Critically Damped Impulse</div>
            <div class="spd-foot mono"><span>SPRING INERTIA</span><em>ZETA 0.85</em></div>
          </div>
          <div class="spd-card" data-c="2">
            <div class="spd-top">
              <span class="spd-tl mono"><i></i>CARD 03 / 04</span>
              <span class="spd-tr mono">ARC 18.0°</span>
            </div>
            <div class="spd-glyph">
              <svg viewBox="0 0 64 44" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <rect x="22" y="13" width="20" height="14" rx="4"/>
                <path d="M26 31h12" stroke="var(--accent)" stroke-width="1.8"/>
              </svg>
            </div>
            <div class="spd-title">03 · Tactile</div>
            <div class="spd-sub">Weighted Gesture Momentum</div>
            <div class="spd-foot mono"><span>SPRING INERTIA</span><em>16.6 MS</em></div>
          </div>
          <div class="spd-card" data-c="3">
            <div class="spd-top">
              <span class="spd-tl mono"><i></i>CARD 04 / 04</span>
              <span class="spd-tr mono">DEPTH 3X</span>
            </div>
            <div class="spd-glyph">
              <svg viewBox="0 0 64 44" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M32 10l12 6-12 6-12-6 12-6z"/>
                <path d="M20 22l12 6 12-6" stroke="var(--accent)"/>
                <path d="M20 28l12 6 12-6" opacity="0.45"/>
              </svg>
            </div>
            <div class="spd-title">04 · Spatial</div>
            <div class="spd-sub">Layered Elevation Hierarchy</div>
            <div class="spd-foot mono"><span>SPRING INERTIA</span><em>ZETA 0.85</em></div>
          </div>
        </div>
        <div class="spd-dots">
          <i class="is-on"></i><i></i><i></i><i></i>
        </div>
      </div>
    `,
    css: `
      .spd-wrap {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 16px;
      }
      .spd-deck {
        position: relative;
        width: 244px;
        height: 222px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .spd-card {
        position: absolute;
        width: 218px;
        height: 210px;
        padding: 14px 15px 12px;
        border-radius: 20px;
        background: #ffffff;
        border: 1px solid rgba(15, 23, 42, 0.08);
        box-shadow: 0 22px 44px -16px rgba(15, 23, 42, 0.14), 0 2px 6px rgba(15, 23, 42, 0.04);
        display: flex;
        flex-direction: column;
        cursor: grab;
        touch-action: none;
        will-change: transform, opacity;
      }
      [data-theme="dark"] .spd-card {
        background: #141822;
        border-color: rgba(255, 255, 255, 0.1);
        box-shadow: 0 24px 48px -12px rgba(0, 0, 0, 0.78);
      }
      .spd-card:active { cursor: grabbing; }
      .spd-top {
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: 8.5px;
        letter-spacing: 0.08em;
        color: var(--ink-3);
      }
      .spd-tl {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        color: var(--ink-2);
        font-weight: 600;
      }
      .spd-tl i {
        width: 5px;
        height: 5px;
        border-radius: 50%;
        background: var(--accent);
      }
      .spd-tr {
        padding: 2px 6px;
        border-radius: 6px;
        background: #f1f5f9;
        color: var(--ink-2);
      }
      [data-theme="dark"] .spd-tr { background: rgba(255, 255, 255, 0.06); }
      .spd-glyph {
        flex: 1;
        margin: 10px 0 11px;
        border-radius: 13px;
        background: #f6f8fb;
        border: 1px solid rgba(15, 23, 42, 0.045);
        display: flex;
        align-items: center;
        justify-content: center;
        color: #1e293b;
      }
      [data-theme="dark"] .spd-glyph {
        background: rgba(255, 255, 255, 0.035);
        border-color: rgba(255, 255, 255, 0.06);
        color: #e2e8f0;
      }
      .spd-glyph svg { width: 64px; height: 44px; }
      .spd-title { font-size: 13.5px; font-weight: 700; color: var(--ink); letter-spacing: -0.015em; }
      .spd-sub { font-size: 10px; color: var(--ink-3); margin-top: 2px; }
      .spd-foot {
        margin-top: 9px;
        padding-top: 7px;
        border-top: 1px solid rgba(15, 23, 42, 0.06);
        display: flex;
        justify-content: space-between;
        font-size: 8px;
        letter-spacing: 0.08em;
        color: var(--ink-3);
      }
      [data-theme="dark"] .spd-foot { border-color: rgba(255, 255, 255, 0.07); }
      .spd-foot em { font-style: normal; color: color-mix(in srgb, var(--accent) 88%, #0284c7); font-weight: 600; }
      .spd-dots {
        display: flex;
        align-items: center;
        gap: 5px;
      }
      .spd-dots i {
        display: block;
        width: 4.5px;
        height: 4.5px;
        border-radius: 99px;
        background: rgba(15, 23, 42, 0.18);
        transition: width 260ms cubic-bezier(0.2, 0.8, 0.2, 1), background 220ms ease;
      }
      [data-theme="dark"] .spd-dots i { background: rgba(255, 255, 255, 0.22); }
      .spd-dots i.is-on {
        width: 14px;
        background: #0f172a;
      }
      [data-theme="dark"] .spd-dots i.is-on { background: var(--accent); }
    `,
    js: `
      const cards = Array.from(stage.querySelectorAll('.spd-card'));
      const dots = Array.from(stage.querySelectorAll('.spd-dots i'));
      const idle = FORMA.createIdleController(stage, 2300);

      let order = [0, 1, 2, 3];
      let dragCard = -1;
      let startX = 0;
      let startY = 0;

      const xs = cards.map(() => new FORMA.Spring(0, { stiffness: 260, damping: 20 }));
      const ys = cards.map((_, i) => new FORMA.Spring(i * 6, { stiffness: 260, damping: 22 }));
      const rs = cards.map((_, i) => new FORMA.Spring(i === 0 ? 0 : (i % 2 === 1 ? 2.4 : -2.2), { stiffness: 260, damping: 20 }));
      const ss = cards.map((_, i) => new FORMA.Spring(1 - i * 0.045, { stiffness: 260, damping: 22 }));

      function syncParams() {
        stage.style.setProperty('--accent', String(FORMA.params.accent || '#38bdf8'));
        const k = Number(FORMA.params.stiffness) || 260;
        const d = Number(FORMA.params.damping) || 20;
        [xs, ys, rs, ss].forEach((arr) => arr.forEach((s) => { s.stiffness = k; s.damping = d; }));
      }

      function syncDots() {
        const top = order[0];
        dots.forEach((d, i) => d.classList.toggle('is-on', i === top));
      }

      function recycleTop(dir) {
        const top = order.shift();
        order.push(top);
        xs[top].snap(dir * 165);
        rs[top].snap(dir * 14);
        xs[top].set(0);
        rs[top].set(0);
        syncDots();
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
          rs[idx].snap(dx * 0.1);
        });
        const end = () => {
          if (dragCard !== idx) return;
          const dx = xs[idx].value;
          dragCard = -1;
          if (Math.abs(dx) > 68) {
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
      syncDots();
      FORMA.onUpdate(syncParams);

      let clock = 0.0;
      FORMA.createLoop(({ dt }) => {
        if (idle.idle && dragCard === -1) {
          clock += dt;
          if (clock >= 1.12) {
            clock = 0;
            recycleTop(1);
          }
        }
        order.forEach((idx, slot) => {
          if (dragCard !== idx) {
            const sign = slot === 0 ? 0 : (slot % 2 === 1 ? 1 : -1);
            xs[idx].set(sign * (slot * 8));
            ys[idx].set(slot * 8);
            rs[idx].set(sign * (slot * 2.6 + 1.4));
            ss[idx].set(1 - slot * 0.048);
          }
          const x = dragCard === idx ? xs[idx].value : xs[idx].step(dt);
          const y = dragCard === idx ? ys[idx].value : ys[idx].step(dt);
          const r = dragCard === idx ? rs[idx].value : rs[idx].step(dt);
          const s = ss[idx].step(dt);
          const op = FORMA.clamp(1 - Math.abs(x) / 250, 0.22, 1) * (1 - slot * 0.09);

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
    titleZh: '全息偏振光通行卡',
    titleEn: 'Holographic Polarized Pass',
    summaryZh: '钛黑精密防伪全息偏振卡，随 3D 倾斜实时驱动中心光学扭索花纹衍射与流动虹彩偏振光带。',
    summaryEn: 'Obsidian titanium collector pass with a live tilt-reactive holographic guilloche interference rosette and polarized foil sheen.',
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
        <div class="hp-aura"></div>
        <div class="hp-card">
          <canvas class="hp-canvas"></canvas>
          <div class="hp-top">
            <div class="hp-brand-wrap">
              <span class="hp-mark">F</span>
              <span class="hp-brand">FORMA STUDIO</span>
            </div>
            <span class="hp-tier mono">POLARIZED FOIL</span>
          </div>
          <div class="hp-mid">
            <div class="hp-chip"><i></i><i></i><i></i></div>
            <div class="hp-diff mono">
              <span>DIFFRACTION</span>
              <strong class="hp-nm">618 NM · COLD</strong>
            </div>
          </div>
          <div class="hp-foot">
            <div>
              <div class="hp-holder mono">COLLECTOR PASS · OBSIDIAN</div>
              <div class="hp-id mono">EDITION 01 / 100</div>
            </div>
            <div class="hp-serial mono">FM-2026-PRO</div>
          </div>
        </div>
      </div>
    `,
    css: `
      .hp-scene {
        position: relative;
        perspective: 950px;
        padding: 18px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .hp-aura {
        position: absolute;
        width: 340px;
        height: 200px;
        border-radius: 40px;
        background: radial-gradient(ellipse at center, color-mix(in srgb, var(--accent) 34%, transparent) 0%, transparent 72%);
        filter: blur(28px);
        opacity: 0.72;
        pointer-events: none;
      }
      .hp-card {
        position: relative;
        width: min(378px, 88vw);
        height: 232px;
        padding: 18px 20px;
        border-radius: 20px;
        overflow: hidden;
        background: linear-gradient(145deg, #161b25 0%, #090c12 58%, #111620 100%);
        border: 1px solid rgba(186, 230, 253, 0.22);
        box-shadow:
          0 30px 62px -14px rgba(0, 0, 0, 0.88),
          inset 0 1px 0 rgba(255, 255, 255, 0.26);
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        color: #f8fafc;
        cursor: pointer;
        transform-style: preserve-3d;
        will-change: transform;
      }
      .hp-canvas {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
      }
      .hp-top, .hp-mid, .hp-foot {
        position: relative;
        z-index: 2;
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .hp-brand-wrap {
        display: inline-flex;
        align-items: center;
        gap: 8px;
      }
      .hp-mark {
        width: 22px;
        height: 22px;
        border-radius: 6px;
        border: 1.5px solid rgba(255, 255, 255, 0.75);
        font-size: 11px;
        font-weight: 800;
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }
      .hp-brand { font-size: 11.5px; font-weight: 700; letter-spacing: 0.14em; }
      .hp-tier {
        font-size: 8.5px;
        letter-spacing: 0.1em;
        padding: 4px 8px;
        border-radius: 7px;
        background: rgba(255, 255, 255, 0.08);
        border: 1px solid rgba(255, 255, 255, 0.16);
        color: rgba(241, 245, 249, 0.86);
      }
      .hp-chip {
        width: 34px;
        height: 24px;
        border-radius: 6px;
        border: 1px solid rgba(255, 255, 255, 0.28);
        background: linear-gradient(135deg, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.04));
        display: flex;
        flex-direction: column;
        justify-content: space-evenly;
        padding: 3px 4px;
      }
      .hp-chip i { display: block; height: 1px; background: rgba(255, 255, 255, 0.3); }
      .hp-diff {
        text-align: right;
        display: flex;
        flex-direction: column;
        gap: 3px;
        font-size: 8px;
        letter-spacing: 0.1em;
        color: rgba(255, 255, 255, 0.44);
      }
      .hp-nm { color: color-mix(in srgb, var(--accent) 78%, #e0f2fe); font-weight: 600; font-size: 8.5px; }
      .hp-holder { font-size: 7.5px; letter-spacing: 0.12em; color: rgba(255, 255, 255, 0.46); }
      .hp-id { font-size: 11.5px; font-weight: 600; margin-top: 3px; letter-spacing: 0.1em; color: #f8fafc; }
      .hp-serial { font-size: 8px; letter-spacing: 0.1em; color: rgba(255, 255, 255, 0.44); align-self: flex-end; }
    `,
    js: `
      const card = stage.querySelector('.hp-card');
      const canvas = stage.querySelector('.hp-canvas');
      const nmEl = stage.querySelector('.hp-nm');
      const ctx = canvas.getContext('2d');
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = 378, H = 232;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.scale(dpr, dpr);

      const idle = FORMA.createIdleController(stage, 2000);
      const rx = new FORMA.Spring(0, { stiffness: 180, damping: 20 });
      const ry = new FORMA.Spring(0, { stiffness: 180, damping: 20 });

      function hexToRgb(hex) {
        const clean = (hex || '#38bdf8').replace('#', '');
        const n = parseInt(clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean, 16);
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      function syncParams() {
        stage.style.setProperty('--accent', String(FORMA.params.accent || '#38bdf8'));
      }

      stage.addEventListener('pointermove', (e) => {
        idle.markInput();
        const r = card.getBoundingClientRect();
        const nx = FORMA.clamp((e.clientX - r.left) / r.width - 0.5, -0.6, 0.6);
        const ny = FORMA.clamp((e.clientY - r.top) / r.height - 0.5, -0.6, 0.6);
        rx.set(-ny * 2);
        ry.set(nx * 2);
      });
      stage.addEventListener('pointerleave', () => { rx.set(0); ry.set(0); });

      syncParams();
      FORMA.onUpdate(syncParams);

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          ry.set(Math.sin(elapsed * 1.45) * 0.85);
          rx.set(Math.cos(elapsed * 1.15) * 0.52);
        }
        const tx = rx.step(dt);
        const ty = ry.step(dt);
        const maxDeg = Number(FORMA.params.tiltMax) || 16;
        const foilStr = FORMA.clamp(Number(FORMA.params.foil) || 1, 0.3, 1.6);
        const [ar, ag, ab] = hexToRgb(String(FORMA.params.accent || '#38bdf8'));

        card.style.transform = 'rotateX(' + (tx * maxDeg).toFixed(2) + 'deg) rotateY(' + (ty * maxDeg).toFixed(2) + 'deg)';
        const nm = Math.round(520 + (ty + 1) * 68);
        nmEl.textContent = nm + ' NM · COLD';

        // Render guilloche background waves + luminous holographic rosette + polarized sheen
        ctx.clearRect(0, 0, W, H);
        const lx = W * (0.5 + ty * 0.42);
        const ly = H * (0.5 - tx * 0.38);

        // Background contour waves (fine engraved guilloche field)
        ctx.lineWidth = 0.72;
        for (let row = 0; row < 34; row++) {
          const baseY = 8 + row * 6.6;
          ctx.beginPath();
          for (let x = 0; x <= W; x += 10) {
            const dy = Math.sin(x * 0.024 + row * 0.22 + ty * 1.4) * 5.2 + Math.cos(x * 0.011 - row * 0.15) * 2.2;
            if (x === 0) ctx.moveTo(x, baseY + dy);
            else ctx.lineTo(x, baseY + dy);
          }
          const d = Math.abs(baseY - ly) / H;
          const alpha = (0.065 + Math.max(0, 0.22 - d * 0.30)) * foilStr;
          const cr = Math.round(FORMA.lerp(ar, 224, Math.max(0, 0.7 - d)));
          const cg = Math.round(FORMA.lerp(ag, 240, Math.max(0, 0.7 - d)));
          const cb = Math.round(FORMA.lerp(ab, 255, Math.max(0, 0.8 - d)));
          ctx.strokeStyle = 'rgba(' + cr + ',' + cg + ',' + cb + ',' + Math.min(0.42, alpha).toFixed(3) + ')';
          ctx.stroke();
        }

        // Center iridescent dense guilloche rosette
        const cx = W * 0.5;
        const cy = H * 0.5;
        const lightFocus = Math.max(0.32, 1 - Math.hypot(lx - cx, ly - cy) / 195);
        const rotOffset = ty * 0.55 + elapsed * 0.16;

        // Outer dense guilloche ring (30 petals)
        const petals = 30;
        for (let p = 0; p < petals; p++) {
          const ang = (p / petals) * Math.PI * 2 + rotOffset;
          const px = cx + Math.cos(ang) * 32;
          const py = cy + Math.sin(ang) * 32;
          const distLight = Math.hypot(px - lx, py - ly);
          const lit = Math.max(0.18, 1 - distLight / 150) * foilStr;
          const hueMix = 0.5 + 0.5 * Math.sin(ang * 3 + ty * 4.2);
          const rr = Math.round(FORMA.lerp(ar, 246, lit * 0.72 + hueMix * 0.18));
          const gg = Math.round(FORMA.lerp(ag, 250, lit * 0.75));
          const bb = Math.round(FORMA.lerp(ab, 255, lit * 0.9));

          ctx.beginPath();
          ctx.ellipse(px, py, 37, 13.5, ang + 0.58, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(' + rr + ',' + gg + ',' + bb + ',' + Math.min(0.95, lit * 0.72).toFixed(3) + ')';
          ctx.lineWidth = 0.75 + lit * 0.55;
          ctx.stroke();
        }

        // Inner counter-rotated filigree ring (24 petals)
        const innerPetals = 24;
        for (let p = 0; p < innerPetals; p++) {
          const ang = (p / innerPetals) * Math.PI * 2 - rotOffset * 0.7;
          const px = cx + Math.cos(ang) * 20;
          const py = cy + Math.sin(ang) * 20;
          const distLight = Math.hypot(px - lx, py - ly);
          const lit = Math.max(0.16, 1 - distLight / 135) * foilStr;
          ctx.beginPath();
          ctx.ellipse(px, py, 23, 9, ang - 0.52, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(226, 244, 255, ' + Math.min(0.85, lit * 0.58).toFixed(3) + ')';
          ctx.lineWidth = 0.65 + lit * 0.4;
          ctx.stroke();
        }

        // Inner aperture ring
        const innerGrad = ctx.createRadialGradient(cx, cy, 4, cx, cy, 68);
        innerGrad.addColorStop(0, 'rgba(7, 10, 16, 0.88)');
        innerGrad.addColorStop(0.25, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.28 * lightFocus * foilStr).toFixed(3) + ')');
        innerGrad.addColorStop(0.65, 'rgba(224, 242, 254, ' + (0.14 * lightFocus * foilStr).toFixed(3) + ')');
        innerGrad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = innerGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, 68, 0, Math.PI * 2);
        ctx.fill();

        // Sweeping specular polarized light band
        const sheen = ctx.createRadialGradient(lx, ly, 6, lx, ly, 155);
        sheen.addColorStop(0, 'rgba(255, 255, 255, ' + (0.28 * foilStr).toFixed(3) + ')');
        sheen.addColorStop(0.35, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.22 * foilStr).toFixed(3) + ')');
        sheen.addColorStop(0.7, 'rgba(139, 92, 246, ' + (0.09 * foilStr).toFixed(3) + ')');
        sheen.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = sheen;
        ctx.fillRect(0, 0, W, H);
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
    summaryZh: '画廊级光学蓝宝石标本卡，顶部金属铰链磨砂玻璃罩随悬停或点击 3D 平滑掀起，流光扫过并揭示底层精密参数。',
    summaryEn: 'Museum-grade gallery specimen plate with a top-hinged frosted glass cover lifting smoothly in 3D with specular sweep.',
    tags: ['3D 动效', '卡片', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '强调色', labelEn: 'Accent', type: 'color', defaultValue: '#1d74f5' },
      { key: 'openAngle', labelZh: '掀起角度', labelEn: 'Lift Angle', type: 'range', defaultValue: 52, min: 20, max: 72, step: 2, unit: '°' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 230, min: 130, max: 420, step: 10 },
    ],
    html: `
      <div class="gf-scene">
        <div class="gf-base">
          <div class="gf-under-top">
            <span class="gf-under-tag mono"><i></i>SPECIMEN · 04</span>
            <span class="gf-under-rev mono">OPTICAL GRADE</span>
          </div>
          <div class="gf-under-title">Sapphire Crystal</div>
          <div class="gf-under-grid">
            <div><span class="mono">REFRACTION</span><strong class="mono">1.77 IOR</strong></div>
            <div><span class="mono">HARDNESS</span><strong class="mono">9 MOHS</strong></div>
            <div><span class="mono">CLARITY</span><strong class="mono">99.4 %</strong></div>
            <div><span class="mono">TOLERANCE</span><strong class="mono">±0.01 mm</strong></div>
          </div>
          <div class="gf-shadow"></div>
          <div class="gf-lid">
            <div class="gf-sheen"></div>
            <div class="gf-hinge"></div>
            <div class="gf-orb">
              <div class="gf-orb-inner"></div>
            </div>
            <div class="gf-lid-foot">
              <span class="gf-lid-title">Optical Glass Cover</span>
              <span class="gf-lid-chip mono">3D HINGE</span>
            </div>
          </div>
        </div>
      </div>
    `,
    css: `
      .gf-scene {
        perspective: 1050px;
      }
      .gf-base {
        position: relative;
        width: min(312px, 88vw);
        height: 214px;
        padding: 18px 20px;
        border-radius: 24px;
        background: linear-gradient(180deg, #ffffff 0%, #f7f9fc 100%);
        border: 1px solid rgba(15, 23, 42, 0.08);
        box-shadow:
          0 26px 54px -16px rgba(15, 23, 42, 0.16),
          0 4px 12px rgba(15, 23, 42, 0.04);
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        cursor: pointer;
        transform-style: preserve-3d;
      }
      [data-theme="dark"] .gf-base {
        background: linear-gradient(180deg, #161b25 0%, #0e1118 100%);
        border-color: rgba(255, 255, 255, 0.1);
        box-shadow: 0 28px 56px -14px rgba(0, 0, 0, 0.82);
      }
      .gf-under-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .gf-under-tag {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-size: 9px;
        letter-spacing: 0.1em;
        color: var(--accent);
        font-weight: 600;
      }
      .gf-under-tag i {
        width: 5.5px;
        height: 5.5px;
        border-radius: 50%;
        background: var(--accent);
      }
      .gf-under-rev {
        font-size: 8.5px;
        letter-spacing: 0.08em;
        color: var(--ink-3);
      }
      .gf-under-title {
        font-size: 18px;
        font-weight: 700;
        color: var(--ink);
        letter-spacing: -0.025em;
      }
      .gf-under-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 8px;
      }
      .gf-under-grid div {
        padding: 8px 10px;
        border-radius: 12px;
        background: #f1f5f9;
        border: 1px solid rgba(15, 23, 42, 0.045);
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      [data-theme="dark"] .gf-under-grid div {
        background: rgba(255, 255, 255, 0.045);
        border-color: rgba(255, 255, 255, 0.06);
      }
      .gf-under-grid span { font-size: 8px; letter-spacing: 0.07em; color: var(--ink-3); }
      .gf-under-grid strong { font-size: 11.5px; font-weight: 600; color: var(--ink); }
      .gf-shadow {
        position: absolute;
        inset: 14px 16px 6px;
        border-radius: 18px;
        background: rgba(15, 23, 42, 0.16);
        filter: blur(14px);
        pointer-events: none;
        will-change: transform, opacity;
      }
      .gf-lid {
        position: absolute;
        inset: -1px;
        padding: 13px 20px 16px;
        border-radius: 24px;
        overflow: hidden;
        background: linear-gradient(155deg, rgba(255, 255, 255, 0.84) 0%, rgba(240, 247, 255, 0.72) 100%);
        border: 1px solid rgba(255, 255, 255, 0.94);
        backdrop-filter: blur(18px) saturate(165%);
        -webkit-backdrop-filter: blur(18px) saturate(165%);
        box-shadow:
          0 14px 30px -10px rgba(15, 23, 42, 0.16),
          inset 0 1.5px 0 rgba(255, 255, 255, 0.95),
          inset 0 -1px 0 rgba(15, 23, 42, 0.06);
        transform-origin: top center;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: space-between;
        will-change: transform;
      }
      [data-theme="dark"] .gf-lid {
        background: linear-gradient(155deg, rgba(32, 40, 56, 0.76) 0%, rgba(16, 20, 30, 0.68) 100%);
        border-color: rgba(255, 255, 255, 0.2);
        box-shadow: 0 18px 36px -10px rgba(0, 0, 0, 0.72), inset 0 1px 0 rgba(255, 255, 255, 0.24);
      }
      .gf-sheen {
        position: absolute;
        inset: -40%;
        background: linear-gradient(120deg, transparent 36%, rgba(255, 255, 255, 0.62) 50%, transparent 64%);
        pointer-events: none;
        will-change: transform;
      }
      .gf-hinge {
        position: relative;
        width: 54px;
        height: 4px;
        border-radius: 99px;
        background: rgba(15, 23, 42, 0.16);
      }
      [data-theme="dark"] .gf-hinge { background: rgba(255, 255, 255, 0.22); }
      .gf-orb {
        position: relative;
        width: 68px;
        height: 68px;
        border-radius: 50%;
        background: radial-gradient(circle at 34% 28%, color-mix(in srgb, var(--accent) 52%, #ffffff), color-mix(in srgb, var(--accent) 16%, transparent) 72%);
        border: 1px solid color-mix(in srgb, var(--accent) 36%, rgba(255, 255, 255, 0.65));
        box-shadow: 0 12px 26px -8px color-mix(in srgb, var(--accent) 35%, transparent), inset 0 1px 2px rgba(255, 255, 255, 0.85);
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .gf-orb-inner {
        width: 30px;
        height: 30px;
        border-radius: 50%;
        border: 1.5px solid color-mix(in srgb, var(--accent) 55%, #ffffff);
      }
      .gf-lid-foot {
        position: relative;
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .gf-lid-title { font-size: 11.5px; font-weight: 600; color: var(--ink-2); }
      .gf-lid-chip {
        font-size: 8.5px;
        letter-spacing: 0.08em;
        padding: 3px 7px;
        border-radius: 99px;
        background: color-mix(in srgb, var(--accent) 12%, transparent);
        color: var(--accent);
        font-weight: 600;
      }
    `,
    js: `
      const base = stage.querySelector('.gf-base');
      const lid = stage.querySelector('.gf-lid');
      const sheen = stage.querySelector('.gf-sheen');
      const sh = stage.querySelector('.gf-shadow');
      const idle = FORMA.createIdleController(stage, 2200);

      let lifted = false;
      const liftSpring = new FORMA.Spring(0, { stiffness: 230, damping: 20 });

      function syncParams() {
        stage.style.setProperty('--accent', String(FORMA.params.accent || '#1d74f5'));
        const k = Number(FORMA.params.stiffness) || 230;
        liftSpring.stiffness = k;
        liftSpring.damping = Math.round(Math.sqrt(k) * 1.32);
      }

      base.addEventListener('pointerenter', () => { idle.markInput(); lifted = true; });
      base.addEventListener('pointerleave', () => { lifted = false; });
      base.addEventListener('click', () => { idle.markInput(); lifted = !lifted; });

      syncParams();
      FORMA.onUpdate(syncParams);

      let clock = 0.55;
      FORMA.createLoop(({ dt }) => {
        if (idle.idle) {
          clock += dt;
          if (clock >= 1.45) {
            clock = 0;
            lifted = !lifted;
          }
        }
        liftSpring.set(lifted ? 1 : 0);
        const t = FORMA.clamp(liftSpring.step(dt), -0.04, 1.12);
        const maxAngle = Number(FORMA.params.openAngle) || 52;
        lid.style.transform = 'rotateX(' + (t * maxAngle).toFixed(2) + 'deg)';
        sheen.style.transform = 'translate3d(' + (-35 + t * 72).toFixed(1) + '%,0,0)';
        sh.style.opacity = (FORMA.clamp(t, 0, 1) * 0.72).toFixed(3);
        sh.style.transform = 'translateY(' + (t * 16).toFixed(2) + 'px) scale(' + (1 - t * 0.08).toFixed(4) + ')';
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
    summaryZh: '纯白建筑拱门画廊窗口卡，内嵌四层独立景深拱廊与悬浮光学蓝玻璃球，随指针实时偏移并同步 X/Y 坐标读数。',
    summaryEn: 'White architectural gallery frame with four nested parallax depth planes, a floating optical glass orb, and live X/Y readout.',
    tags: ['3D 动效', '卡片', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '氛围色调', labelEn: 'Atmosphere', type: 'color', defaultValue: '#38bdf8' },
      { key: 'depth', labelZh: '视差倍率', labelEn: 'Parallax Depth', type: 'range', defaultValue: 1.0, min: 0.4, max: 1.8, step: 0.1 },
      { key: 'stiffness', labelZh: '跟随刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 200, min: 100, max: 360, step: 10 },
    ],
    html: `
      <div class="pw-card">
        <div class="pw-win">
          <div class="pw-layer pw-back-wall"></div>
          <div class="pw-layer pw-arch-deep"></div>
          <div class="pw-layer pw-plinth"></div>
          <div class="pw-layer pw-orb">
            <div class="pw-orb-ring"></div>
            <div class="pw-orb-spec"></div>
          </div>
          <div class="pw-layer pw-arch-mid"></div>
          <div class="pw-layer pw-arch-front"></div>
        </div>
        <div class="pw-meta">
          <div class="pw-ml">
            <div class="pw-title">ATELIER 05</div>
            <div class="pw-sub mono">LAYERED ARCHITECTURAL PARALLAX</div>
          </div>
          <div class="pw-mr mono">
            <div class="pw-coords">X +0.00  Y +0.00</div>
            <div class="pw-planes"><i></i>4× DEPTH PLANES</div>
          </div>
        </div>
      </div>
    `,
    css: `
      .pw-card {
        width: min(298px, 86vw);
        padding: 12px 12px 14px;
        border-radius: 26px;
        background: #ffffff;
        border: 1px solid rgba(15, 23, 42, 0.065);
        box-shadow:
          0 28px 56px -16px rgba(15, 23, 42, 0.14),
          0 4px 12px rgba(15, 23, 42, 0.04);
        cursor: pointer;
        will-change: transform;
      }
      [data-theme="dark"] .pw-card {
        background: #131722;
        border-color: rgba(255, 255, 255, 0.1);
        box-shadow: 0 28px 60px -12px rgba(0, 0, 0, 0.85);
      }
      .pw-win {
        position: relative;
        height: 202px;
        border-radius: 18px;
        overflow: hidden;
        background: linear-gradient(180deg, #e7edf5 0%, #f2f5fa 100%);
        border: 1px solid rgba(15, 23, 42, 0.06);
        box-shadow: inset 0 8px 22px rgba(15, 23, 42, 0.07);
      }
      [data-theme="dark"] .pw-win {
        background: linear-gradient(180deg, #101522 0%, #192132 100%);
        border-color: rgba(255, 255, 255, 0.08);
      }
      .pw-layer {
        position: absolute;
        will-change: transform;
      }
      .pw-back-wall {
        inset: -24px;
        background: radial-gradient(circle at 50% 42%, #f9fafc 0%, #e4e9f0 74%);
      }
      [data-theme="dark"] .pw-back-wall {
        background: radial-gradient(circle at 50% 42%, color-mix(in srgb, var(--accent) 26%, #131c2e) 0%, #0b0f18 76%);
      }
      .pw-arch-deep {
        left: 50%;
        bottom: -16px;
        width: 112px;
        height: 158px;
        margin-left: -56px;
        border-radius: 999px 999px 0 0;
        background: linear-gradient(180deg, #dde4ee 0%, #edf1f6 52%, #f6f8fb 100%);
        box-shadow: inset 0 14px 26px rgba(15, 23, 42, 0.14), inset 0 2px 6px rgba(15, 23, 42, 0.08);
      }
      [data-theme="dark"] .pw-arch-deep {
        background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 22%, #182336) 0%, #0f1624 100%);
      }
      .pw-plinth {
        left: 50%;
        bottom: -10px;
        width: 82px;
        height: 52px;
        margin-left: -41px;
        border-radius: 16px 16px 0 0;
        background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 34%, #d6ecfc) 0%, color-mix(in srgb, var(--accent) 14%, #eef5fb) 100%);
        box-shadow: 0 -6px 18px color-mix(in srgb, var(--accent) 24%, transparent), inset 0 1px 0 rgba(255, 255, 255, 0.85);
      }
      .pw-orb {
        left: 50%;
        top: 66px;
        width: 78px;
        height: 78px;
        margin-left: -39px;
        border-radius: 50%;
        background: radial-gradient(circle at 36% 30%, #ffffff 0%, color-mix(in srgb, var(--accent) 42%, #e0f2fe) 42%, color-mix(in srgb, var(--accent) 82%, #0284c7) 100%);
        box-shadow:
          0 16px 32px -6px color-mix(in srgb, var(--accent) 48%, transparent),
          inset 0 2px 6px rgba(255, 255, 255, 0.92);
      }
      .pw-orb-ring {
        position: absolute;
        inset: 10px;
        border-radius: 50%;
        border: 1px solid rgba(255, 255, 255, 0.55);
      }
      .pw-orb-spec {
        position: absolute;
        left: 16px;
        top: 13px;
        width: 24px;
        height: 15px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.72);
        filter: blur(2px);
        transform: rotate(-22deg);
      }
      .pw-arch-mid {
        left: 50%;
        bottom: -20px;
        width: 144px;
        height: 174px;
        margin-left: -72px;
        border-radius: 999px 999px 0 0;
        border: 15px solid #f4f6f9;
        border-bottom: 0;
        box-shadow: 0 0 0 1px rgba(15, 23, 42, 0.06), inset 0 10px 20px rgba(15, 23, 42, 0.11);
        pointer-events: none;
      }
      [data-theme="dark"] .pw-arch-mid {
        border-color: rgba(24, 30, 44, 0.92);
        box-shadow: inset 0 8px 20px rgba(0, 0, 0, 0.55);
      }
      .pw-arch-front {
        inset: -20px;
        pointer-events: none;
        box-shadow: inset 0 0 0 46px rgba(246, 248, 251, 0.62);
      }
      [data-theme="dark"] .pw-arch-front {
        box-shadow: inset 0 0 0 44px rgba(12, 16, 24, 0.36);
      }
      .pw-meta {
        display: flex;
        align-items: flex-end;
        justify-content: space-between;
        padding: 12px 4px 0;
        gap: 8px;
      }
      .pw-title { font-size: 11px; font-weight: 800; letter-spacing: 0.06em; color: var(--ink); }
      .pw-sub { font-size: 6.8px; letter-spacing: 0.08em; color: var(--ink-3); margin-top: 3px; }
      .pw-mr { text-align: right; }
      .pw-coords { font-size: 7.5px; letter-spacing: 0.04em; color: var(--ink-2); }
      .pw-planes {
        margin-top: 3px;
        font-size: 7px;
        letter-spacing: 0.07em;
        color: color-mix(in srgb, var(--accent) 88%, #0284c7);
        font-weight: 600;
        display: inline-flex;
        align-items: center;
        gap: 4px;
      }
      .pw-planes i {
        width: 4.5px;
        height: 4.5px;
        border-radius: 50%;
        background: var(--accent);
      }
    `,
    js: `
      const card = stage.querySelector('.pw-card');
      const backWall = stage.querySelector('.pw-back-wall');
      const archDeep = stage.querySelector('.pw-arch-deep');
      const plinth = stage.querySelector('.pw-plinth');
      const orb = stage.querySelector('.pw-orb');
      const archMid = stage.querySelector('.pw-arch-mid');
      const coordsEl = stage.querySelector('.pw-coords');
      const idle = FORMA.createIdleController(stage, 2000);

      const px = new FORMA.Spring(-0.2, { stiffness: 200, damping: 22 });
      const py = new FORMA.Spring(0.3, { stiffness: 200, damping: 22 });

      function syncParams() {
        stage.style.setProperty('--accent', String(FORMA.params.accent || '#38bdf8'));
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

      function fmt(n) {
        return (n >= 0 ? '+' : '') + n.toFixed(2);
      }

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          px.set(Math.sin(elapsed * 1.45 - 0.8) * 0.78);
          py.set(Math.cos(elapsed * 1.1) * 0.54);
        }
        const rawX = px.step(dt);
        const rawY = py.step(dt);
        const dep = Number(FORMA.params.depth) || 1.0;
        const x = rawX * dep;
        const y = rawY * dep;

        card.style.transform = 'perspective(900px) rotateY(' + (x * 5.5).toFixed(2) + 'deg) rotateX(' + (-y * 4.5).toFixed(2) + 'deg)';
        backWall.style.transform = 'translate3d(' + (-x * 5).toFixed(2) + 'px,' + (-y * 4).toFixed(2) + 'px,0)';
        archDeep.style.transform = 'translate3d(' + (-x * 9).toFixed(2) + 'px,' + (-y * 6).toFixed(2) + 'px,0)';
        plinth.style.transform = 'translate3d(' + (x * 6).toFixed(2) + 'px,' + (y * 5).toFixed(2) + 'px,0)';
        orb.style.transform = 'translate3d(' + (x * 16).toFixed(2) + 'px,' + (y * 12).toFixed(2) + 'px,0)';
        archMid.style.transform = 'translate3d(' + (x * 11).toFixed(2) + 'px,' + (y * 8).toFixed(2) + 'px,0)';
        coordsEl.textContent = 'X ' + fmt(rawX) + '  Y ' + fmt(rawY);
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
    summaryZh: '精密钛黑工业参数铭牌卡，以阻尼弹簧执行 180° 空间翻转并伴随冷光高光扫过，背部揭示精密光学参数矩阵。',
    summaryEn: 'Machined obsidian titanium spec plate executing a damped 180° 3D spring flip with specular sweep to reveal technical metrics.',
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
        <div class="fsc-aura"></div>
        <div class="fsc-card" role="button" tabindex="0" aria-label="Flip Specification Plate">
          <div class="fsc-face fsc-front">
            <div class="fsc-sheen"></div>
            <div class="fsc-row-top">
              <span class="fsc-series mono"><i></i>SERIES IV · TITANIUM</span>
              <span class="fsc-pill mono">TAP TO FLIP</span>
            </div>
            <div class="fsc-core">
              <div class="fsc-mark">
                <svg viewBox="0 0 44 44" fill="none">
                  <circle cx="22" cy="22" r="15" stroke="currentColor" stroke-width="1.3" opacity="0.45"/>
                  <circle cx="22" cy="22" r="9.5" stroke="var(--accent)" stroke-width="1.6"/>
                  <circle cx="22" cy="22" r="3" fill="var(--accent)"/>
                </svg>
              </div>
              <div>
                <div class="fsc-name">M4 Optical Engine</div>
                <div class="fsc-desc">CNC Grade-5 Anodized Plate</div>
              </div>
            </div>
            <div class="fsc-foot">
              <div class="fsc-bar"><span></span></div>
              <span class="mono">60 HZ · LOCKED</span>
            </div>
          </div>
          <div class="fsc-face fsc-back">
            <div class="fsc-sheen"></div>
            <div class="fsc-row-top">
              <span class="fsc-series mono"><i></i>SPECIFICATIONS</span>
              <span class="fsc-pill mono">REV 2.6</span>
            </div>
            <div class="fsc-specs">
              <div><span class="mono">REFRESH</span><strong class="mono">120 Hz</strong></div>
              <div><span class="mono">LATENCY</span><strong class="mono">4.2 ms</strong></div>
              <div><span class="mono">TOLERANCE</span><strong class="mono">0.001 mm</strong></div>
              <div><span class="mono">WEIGHT</span><strong class="mono">42.8 g</strong></div>
            </div>
            <div class="fsc-back-foot mono">
              <span>SN · FM-0426-TI</span>
              <span class="fsc-ok">VERIFIED ✓</span>
            </div>
          </div>
        </div>
      </div>
    `,
    css: `
      .fsc-scene {
        position: relative;
        perspective: 1150px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .fsc-aura {
        position: absolute;
        width: 310px;
        height: 170px;
        border-radius: 40px;
        background: radial-gradient(ellipse at center, color-mix(in srgb, var(--accent) 28%, transparent) 0%, transparent 72%);
        filter: blur(26px);
        pointer-events: none;
      }
      .fsc-card {
        position: relative;
        width: min(338px, 88vw);
        height: 208px;
        transform-style: preserve-3d;
        cursor: pointer;
        will-change: transform;
      }
      .fsc-face {
        position: absolute;
        inset: 0;
        padding: 18px 20px 16px;
        border-radius: 22px;
        overflow: hidden;
        background: linear-gradient(155deg, #171c28 0%, #0b0e15 58%, #101520 100%);
        border: 1px solid rgba(255, 255, 255, 0.13);
        box-shadow:
          0 28px 56px -14px rgba(0, 0, 0, 0.86),
          inset 0 1px 0 rgba(255, 255, 255, 0.18);
        backface-visibility: hidden;
        -webkit-backface-visibility: hidden;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        color: #f8fafc;
      }
      [data-theme="light"] .fsc-face {
        background: linear-gradient(155deg, #ffffff 0%, #f1f5f9 100%);
        border-color: rgba(15, 23, 42, 0.1);
        color: #0f172a;
        box-shadow: 0 24px 48px -14px rgba(15, 23, 42, 0.16), inset 0 1px 0 #ffffff;
      }
      .fsc-back {
        transform: rotateY(180deg);
      }
      .fsc-sheen {
        position: absolute;
        inset: -30%;
        background: linear-gradient(118deg, transparent 40%, color-mix(in srgb, var(--accent) 18%, rgba(255,255,255,0.22)) 50%, transparent 60%);
        pointer-events: none;
        will-change: transform;
      }
      .fsc-row-top {
        position: relative;
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: 9px;
        color: rgba(255, 255, 255, 0.45);
        letter-spacing: 0.1em;
      }
      [data-theme="light"] .fsc-row-top { color: rgba(15, 23, 42, 0.48); }
      .fsc-series {
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }
      .fsc-series i {
        width: 5px;
        height: 5px;
        border-radius: 50%;
        background: var(--accent);
        box-shadow: 0 0 8px var(--accent);
      }
      .fsc-pill {
        padding: 3px 8px;
        border-radius: 99px;
        background: color-mix(in srgb, var(--accent) 16%, transparent);
        border: 1px solid color-mix(in srgb, var(--accent) 34%, transparent);
        color: var(--accent);
        font-weight: 600;
      }
      .fsc-core {
        position: relative;
        display: flex;
        align-items: center;
        gap: 15px;
      }
      .fsc-mark {
        width: 52px;
        height: 52px;
        border-radius: 15px;
        background: linear-gradient(145deg, rgba(255,255,255,0.06), rgba(255,255,255,0.01));
        border: 1px solid color-mix(in srgb, var(--accent) 38%, rgba(255,255,255,0.12));
        box-shadow: inset 0 0 16px color-mix(in srgb, var(--accent) 20%, transparent);
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }
      .fsc-mark svg { width: 40px; height: 40px; }
      .fsc-name { font-size: 16px; font-weight: 700; letter-spacing: -0.02em; }
      .fsc-desc { font-size: 11px; color: rgba(255, 255, 255, 0.48); margin-top: 3px; }
      [data-theme="light"] .fsc-desc { color: rgba(15, 23, 42, 0.52); }
      .fsc-foot {
        position: relative;
        display: flex;
        align-items: center;
        gap: 12px;
        font-size: 8.5px;
        letter-spacing: 0.08em;
        color: rgba(255, 255, 255, 0.42);
      }
      .fsc-bar {
        flex: 1;
        height: 3.5px;
        border-radius: 99px;
        background: rgba(255, 255, 255, 0.08);
        overflow: hidden;
      }
      .fsc-bar span {
        display: block;
        width: 68%;
        height: 100%;
        border-radius: 99px;
        background: linear-gradient(90deg, color-mix(in srgb, var(--accent) 55%, #0284c7), var(--accent));
        box-shadow: 0 0 10px var(--accent);
      }
      .fsc-specs {
        position: relative;
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 8px;
      }
      .fsc-specs div {
        padding: 9px 11px;
        border-radius: 12px;
        background: rgba(255, 255, 255, 0.04);
        border: 1px solid rgba(255, 255, 255, 0.075);
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      [data-theme="light"] .fsc-specs div { background: rgba(15, 23, 42, 0.04); border-color: rgba(15, 23, 42, 0.07); }
      .fsc-specs span { font-size: 7.5px; letter-spacing: 0.08em; color: rgba(255, 255, 255, 0.42); }
      [data-theme="light"] .fsc-specs span { color: rgba(15, 23, 42, 0.45); }
      .fsc-specs strong { font-size: 12.5px; font-weight: 600; color: #f8fafc; }
      [data-theme="light"] .fsc-specs strong { color: #0f172a; }
      .fsc-back-foot {
        position: relative;
        display: flex;
        justify-content: space-between;
        font-size: 8px;
        letter-spacing: 0.1em;
        color: rgba(255, 255, 255, 0.36);
      }
      .fsc-ok { color: var(--accent); font-weight: 600; }
    `,
    js: `
      const card = stage.querySelector('.fsc-card');
      const sheens = Array.from(stage.querySelectorAll('.fsc-sheen'));
      const idle = FORMA.createIdleController(stage, 2300);

      let flipped = false;
      const rotSpring = new FORMA.Spring(0, { stiffness: 210, damping: 19 });

      function syncParams() {
        stage.style.setProperty('--accent', String(FORMA.params.accent || '#38bdf8'));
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
          if (clock >= 1.55) {
            clock = 0;
            toggleFlip();
          }
        }
        const deg = rotSpring.step(dt);
        const midBoost = Math.sin((FORMA.clamp(deg, 0, 180) / 180) * Math.PI);
        const scale = 1 - midBoost * 0.06;
        const subtleTilt = Math.sin(elapsed * 1.6) * 6;
        const tiltX = Math.cos(elapsed * 1.1) * 3.5;
        card.style.transform =
          'rotateX(' + tiltX.toFixed(2) + 'deg) rotateY(' + (deg + subtleTilt).toFixed(2) + 'deg) scale(' + scale.toFixed(4) + ')';
        const sx = Math.sin(elapsed * 1.4 + deg * 0.02) * 36;
        sheens.forEach((sh) => {
          sh.style.transform = 'translate3d(' + sx.toFixed(1) + '%,0,0)';
        });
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
    summaryZh: '纯白悬浮胶囊底栏结合 SVG 液态粘滞滤镜与双弹簧冰蓝液滴，在 Explore、Motion、Saved、Studio 间流畅拉丝融合。',
    summaryEn: 'Pure white floating pill tab bar with an SVG metaball gooey ice-blue droplet stretching between Explore, Motion, Saved, and Studio.',
    tags: ['微交互', '弹簧动画', '交互'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '液滴色彩', labelEn: 'Droplet Accent', type: 'color', defaultValue: '#38bdf8' },
      { key: 'stiffness', labelZh: '主液滴刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 260, min: 140, max: 440, step: 10 },
      { key: 'damping', labelZh: '阻尼系数', labelEn: 'Damping', type: 'range', defaultValue: 21, min: 12, max: 32, step: 1 },
    ],
    html: `
      <div class="gt-shell">
        <svg width="0" height="0" style="position:absolute">
          <defs>
            <filter id="gt-goo">
              <feGaussianBlur in="SourceGraphic" stdDeviation="6.5" result="blur" />
              <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -8" result="goo" />
              <feComposite in="SourceGraphic" in2="goo" operator="atop" />
            </filter>
          </defs>
        </svg>
        <div class="gt-bar">
          <div class="gt-glow"></div>
          <div class="gt-goo-layer">
            <div class="gt-drop gt-d1"></div>
            <div class="gt-drop gt-d2"></div>
          </div>
          <div class="gt-gloss"></div>
          <button class="gt-tab is-active" data-i="0" type="button">
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="10" r="6.5"/><polygon points="12.6 7.4 11.1 11.1 7.4 12.6 8.9 8.9 12.6 7.4"/></svg>
            <span>Explore</span>
          </button>
          <button class="gt-tab" data-i="1" type="button">
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="10" r="6.5"/><path d="M10 6.5V10l2.4 1.6"/></svg>
            <span>Motion</span>
          </button>
          <button class="gt-tab" data-i="2" type="button">
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M6.2 4.8a1.2 1.2 0 011.2-1.2h5.2a1.2 1.2 0 011.2 1.2v11.4L10 13.5l-3.8 2.7V4.8z"/></svg>
            <span>Saved</span>
          </button>
          <button class="gt-tab" data-i="3" type="button">
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="4.8" height="4.8" rx="1.2"/><rect x="11.2" y="4" width="4.8" height="4.8" rx="1.2"/><rect x="4" y="11.2" width="4.8" height="4.8" rx="1.2"/><rect x="11.2" y="11.2" width="4.8" height="4.8" rx="1.2"/></svg>
            <span>Studio</span>
          </button>
        </div>
      </div>
    `,
    css: `
      .gt-shell {
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .gt-bar {
        position: relative;
        width: min(378px, 90vw);
        height: 60px;
        padding: 0 10px;
        border-radius: 999px;
        background: linear-gradient(180deg, #ffffff 0%, #f8fafc 100%);
        border: 1px solid rgba(15, 23, 42, 0.075);
        box-shadow:
          0 22px 44px -14px rgba(15, 23, 42, 0.13),
          0 4px 12px rgba(15, 23, 42, 0.04),
          inset 0 1.5px 0 rgba(255, 255, 255, 0.96);
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        align-items: center;
      }
      [data-theme="dark"] .gt-bar {
        background: linear-gradient(180deg, #171c26 0%, #10131a 100%);
        border-color: rgba(255, 255, 255, 0.1);
        box-shadow: 0 24px 48px -12px rgba(0, 0, 0, 0.8);
      }
      .gt-glow {
        position: absolute;
        top: 50%;
        left: 0;
        width: 88px;
        height: 44px;
        margin-top: -22px;
        margin-left: -44px;
        border-radius: 999px;
        background: radial-gradient(ellipse at center, color-mix(in srgb, var(--accent) 46%, transparent) 0%, transparent 74%);
        filter: blur(12px);
        pointer-events: none;
        will-change: transform;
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
        width: 78px;
        height: 42px;
        margin-top: -21px;
        margin-left: -39px;
        border-radius: 999px;
        background: color-mix(in srgb, var(--accent) 52%, #e0f2fe);
        will-change: transform;
      }
      .gt-d2 {
        width: 54px;
        height: 30px;
        margin-top: -15px;
        margin-left: -27px;
      }
      .gt-gloss {
        position: absolute;
        top: 50%;
        left: 0;
        width: 74px;
        height: 40px;
        margin-top: -20px;
        margin-left: -37px;
        border-radius: 999px;
        background: linear-gradient(180deg, rgba(255, 255, 255, 0.72) 0%, rgba(255, 255, 255, 0.1) 52%, color-mix(in srgb, var(--accent) 18%, transparent) 100%);
        border: 1px solid color-mix(in srgb, var(--accent) 44%, rgba(255, 255, 255, 0.85));
        box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.9);
        pointer-events: none;
        will-change: transform;
      }
      .gt-gloss::after {
        content: "";
        position: absolute;
        bottom: -5px;
        left: 50%;
        width: 4px;
        height: 4px;
        margin-left: -2px;
        border-radius: 50%;
        background: var(--accent);
        box-shadow: 0 0 6px var(--accent);
      }
      .gt-tab {
        position: relative;
        z-index: 2;
        height: 48px;
        border: 0;
        border-radius: 999px;
        background: transparent;
        color: #64748b;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 3px;
        cursor: pointer;
        font: 500 9.5px/1 inherit;
        transition: color 180ms ease, background 180ms ease, transform 150ms cubic-bezier(0.2, 0.8, 0.2, 1);
      }
      .gt-tab svg { width: 17px; height: 17px; transition: transform 180ms cubic-bezier(0.2, 0.8, 0.2, 1); }
      .gt-tab:not(.is-active):hover {
        color: #1e293b;
        background: rgba(15, 23, 42, 0.045);
      }
      [data-theme="dark"] .gt-tab:not(.is-active):hover {
        color: #cbd5e1;
        background: rgba(255, 255, 255, 0.06);
      }
      .gt-tab:not(.is-active):hover svg {
        transform: scale(1.06);
      }
      .gt-tab:active {
        transform: scale(0.96);
      }
      .gt-tab.is-active {
        color: color-mix(in srgb, var(--accent) 68%, #0c4a6e);
        font-weight: 600;
      }
      [data-theme="dark"] .gt-tab.is-active { color: #e0f2fe; }
    `,
    js: `
      const tabs = Array.from(stage.querySelectorAll('.gt-tab'));
      const d1 = stage.querySelector('.gt-d1');
      const d2 = stage.querySelector('.gt-d2');
      const gloss = stage.querySelector('.gt-gloss');
      const glow = stage.querySelector('.gt-glow');
      const idle = FORMA.createIdleController(stage, 2200);

      let active = 0;
      const leadSpring = new FORMA.Spring(56, { stiffness: 260, damping: 21 });
      const trailSpring = new FORMA.Spring(56, { stiffness: 120, damping: 17 });
      const pressSpring = new FORMA.Spring(1, { stiffness: 460, damping: 25 });

      function syncParams() {
        stage.style.setProperty('--accent', String(FORMA.params.accent || '#38bdf8'));
        const k = Number(FORMA.params.stiffness) || 260;
        const d = Number(FORMA.params.damping) || 21;
        leadSpring.stiffness = k; leadSpring.damping = d;
        trailSpring.stiffness = Math.round(k * 0.46);
        trailSpring.damping = Math.round(d * 0.84);
      }

      function select(idx, snap) {
        active = idx;
        const cx = tabs[idx].offsetLeft + tabs[idx].offsetWidth / 2;
        if (snap) { leadSpring.snap(cx); trailSpring.snap(cx); }
        else { leadSpring.set(cx); trailSpring.set(cx); }
        tabs.forEach((t, i) => t.classList.toggle('is-active', i === idx));
      }

      tabs.forEach((t, i) => {
        t.addEventListener('pointerdown', () => {
          idle.markInput();
          if (i === active) pressSpring.set(0.94);
        });
        t.addEventListener('click', () => {
          idle.markInput();
          select(i, false);
          pressSpring.impulse(-1.4);
        });
      });
      window.addEventListener('pointerup', () => pressSpring.set(1));

      syncParams();
      select(0, true);
      FORMA.onUpdate(syncParams);

      let clock = 0.05;
      FORMA.createLoop(({ dt }) => {
        if (idle.idle) {
          clock += dt;
          if (clock >= 0.92) {
            clock = 0;
            select((active + 1) % tabs.length, false);
          }
        }
        const x1 = leadSpring.step(dt);
        const x2 = trailSpring.step(dt);
        const p = pressSpring.step(dt);
        const dist = Math.abs(x1 - x2);
        const stretch = 1 + Math.min(dist * 0.0055, 0.34);
        const squash = 1 - Math.min(dist * 0.0022, 0.14);
        d1.style.transform = 'translate3d(' + x1.toFixed(2) + 'px,0,0) scale(' + (stretch * p).toFixed(3) + ',' + (squash * p).toFixed(3) + ')';
        d2.style.transform = 'translate3d(' + x2.toFixed(2) + 'px,0,0) scale(' + (1 - Math.min(dist * 0.003, 0.2)).toFixed(3) + ')';
        const midX = (x1 * 0.72 + x2 * 0.28);
        gloss.style.transform = 'translate3d(' + midX.toFixed(2) + 'px,0,0) scale(' + ((1 + Math.min(dist * 0.005, 0.3)) * p).toFixed(3) + ',' + p.toFixed(3) + ')';
        glow.style.transform = 'translate3d(' + midX.toFixed(2) + 'px,0,0)';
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
    summaryZh: '纯白悬浮底栏顶缘通过实时 SVG 三次贝塞尔曲线雕刻圆润液态凹槽，柔和承托上方悬浮的蓝宝石球体与微点指示。',
    summaryEn: 'White floating bottom nav carving a spring-animated SVG concave cradle directly beneath a glossy sapphire orb and dot.',
    tags: ['微交互', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '激活强调色', labelEn: 'Accent', type: 'color', defaultValue: '#1d74f5' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 280, min: 150, max: 460, step: 10 },
      { key: 'notchDepth', labelZh: '凹槽深度', labelEn: 'Notch Depth', type: 'range', defaultValue: 24, min: 14, max: 34, step: 2, unit: 'px' },
    ],
    html: `
      <div class="bnn-wrap">
        <div class="bnn-bar">
          <svg class="bnn-svg" viewBox="0 0 364 84" preserveAspectRatio="none">
            <path class="bnn-path" d="" />
          </svg>
          <div class="bnn-orb"></div>
          <div class="bnn-dot"></div>
          <button class="bnn-btn" data-i="0" aria-label="Home">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11L12 4.5 20 11v8.5a1 1 0 01-1 1h-4.5v-5.5h-5v5.5H5a1 1 0 01-1-1V11z"/></svg>
          </button>
          <button class="bnn-btn is-active" data-i="1" aria-label="Explore">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8"/><polygon points="15.4 8.6 13.6 13.6 8.6 15.4 10.4 10.4 15.4 8.6"/></svg>
          </button>
          <button class="bnn-btn" data-i="2" aria-label="Spark">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4l2.1 6 6 2-6 2.1L12 20l-2-5.9L4 12l6-2L12 4z"/></svg>
          </button>
          <button class="bnn-btn" data-i="3" aria-label="Profile">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8.5" r="3.5"/><path d="M5.5 19c1.4-3.4 4.1-5 6.5-5s5.1 1.6 6.5 5"/></svg>
          </button>
        </div>
      </div>
    `,
    css: `
      .bnn-wrap {
        padding-top: 22px;
      }
      .bnn-bar {
        position: relative;
        width: min(364px, 90vw);
        height: 84px;
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        align-items: end;
        padding: 0 14px 10px;
        filter: drop-shadow(0 18px 28px rgba(15, 23, 42, 0.12));
      }
      [data-theme="dark"] .bnn-bar {
        filter: drop-shadow(0 20px 32px rgba(0, 0, 0, 0.72));
      }
      .bnn-svg {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
      }
      .bnn-path {
        fill: #ffffff;
        stroke: rgba(15, 23, 42, 0.07);
        stroke-width: 1;
      }
      [data-theme="dark"] .bnn-path {
        fill: #151923;
        stroke: rgba(255, 255, 255, 0.1);
      }
      .bnn-orb {
        position: absolute;
        top: 0;
        left: 0;
        width: 46px;
        height: 46px;
        margin-left: -23px;
        border-radius: 50%;
        background: linear-gradient(
          180deg,
          color-mix(in srgb, var(--accent) 68%, #ffffff) 0%,
          var(--accent) 54%,
          color-mix(in srgb, var(--accent) 78%, #002375) 100%
        );
        box-shadow:
          0 12px 24px -4px color-mix(in srgb, var(--accent) 62%, transparent),
          0 0 18px color-mix(in srgb, var(--accent) 32%, transparent),
          inset 0 1.5px 1.5px rgba(255, 255, 255, 0.56);
        pointer-events: none;
        will-change: transform;
      }
      .bnn-dot {
        position: absolute;
        bottom: 9px;
        left: 0;
        width: 4.5px;
        height: 4.5px;
        margin-left: -2.25px;
        border-radius: 50%;
        background: var(--accent);
        box-shadow: 0 0 8px color-mix(in srgb, var(--accent) 75%, transparent);
        pointer-events: none;
        will-change: transform;
      }
      .bnn-btn {
        position: relative;
        z-index: 2;
        height: 48px;
        border: 0;
        background: transparent;
        color: #7c8594;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        will-change: transform, color;
        transition: color 180ms ease;
      }
      .bnn-btn::before {
        content: "";
        position: absolute;
        width: 38px;
        height: 38px;
        border-radius: 50%;
        background: transparent;
        pointer-events: none;
        transition: background 180ms ease, transform 180ms cubic-bezier(0.2, 0.8, 0.2, 1);
      }
      .bnn-btn svg {
        position: relative;
        width: 19px;
        height: 19px;
        transition: transform 180ms cubic-bezier(0.2, 0.8, 0.2, 1);
      }
      .bnn-btn:not(.is-active):hover { color: #334155; }
      [data-theme="dark"] .bnn-btn:not(.is-active):hover { color: #e2e8f0; }
      .bnn-btn:not(.is-active):hover::before {
        background: rgba(15, 23, 42, 0.055);
        transform: scale(1.04);
      }
      [data-theme="dark"] .bnn-btn:not(.is-active):hover::before {
        background: rgba(255, 255, 255, 0.075);
      }
      .bnn-btn:not(.is-active):hover svg { transform: scale(1.08); }
      .bnn-btn:active svg { transform: scale(0.92); }
      .bnn-btn.is-active { color: #ffffff; }
    `,
    js: `
      const bar = stage.querySelector('.bnn-bar');
      const pathEl = stage.querySelector('.bnn-path');
      const orb = stage.querySelector('.bnn-orb');
      const dot = stage.querySelector('.bnn-dot');
      const btns = Array.from(stage.querySelectorAll('.bnn-btn'));
      const idle = FORMA.createIdleController(stage, 2200);

      let active = 1;
      const xSpring = new FORMA.Spring(136, { stiffness: 280, damping: 24 });
      const liftSprings = btns.map((_, i) => new FORMA.Spring(i === 1 ? 1 : 0, { stiffness: 320, damping: 22 }));
      const pressSpring = new FORMA.Spring(1, { stiffness: 460, damping: 25 });

      function syncParams() {
        stage.style.setProperty('--accent', String(FORMA.params.accent || '#1d74f5'));
        const k = Number(FORMA.params.stiffness) || 280;
        const d = Math.round(Math.sqrt(k) * 1.42);
        xSpring.stiffness = k; xSpring.damping = d;
        liftSprings.forEach((s) => { s.stiffness = k + 30; s.damping = d; });
      }

      function buildNotchPath(cxSvg, depth) {
        const W = 364, H = 84, topY = 22, r = 24;
        const half = 44;
        const left = FORMA.clamp(cxSvg - half, r + 2, W - r - half * 2 - 2);
        const mid = left + half;
        const right = left + half * 2;
        const dip = topY + depth;
        return [
          'M', r, topY,
          'L', left.toFixed(2), topY,
          'C', (left + 18).toFixed(2), topY, (mid - 22).toFixed(2), dip.toFixed(2), mid.toFixed(2), dip.toFixed(2),
          'C', (mid + 22).toFixed(2), dip.toFixed(2), (right - 18).toFixed(2), topY, right.toFixed(2), topY,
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
        b.addEventListener('pointerdown', () => {
          idle.markInput();
          if (i === active) pressSpring.set(0.93);
        });
        b.addEventListener('click', () => {
          idle.markInput();
          select(i, false);
          pressSpring.impulse(-1.4);
        });
      });
      window.addEventListener('pointerup', () => pressSpring.set(1));

      syncParams();
      select(1, true);
      FORMA.onUpdate(syncParams);

      let clock = 0.0;
      FORMA.createLoop(({ dt }) => {
        if (idle.idle) {
          clock += dt;
          if (clock >= 1.15) {
            clock = 0;
            select((active + 1) % btns.length, false);
          }
        }
        const cx = xSpring.step(dt);
        const p = pressSpring.step(dt);
        const barW = bar.offsetWidth || 364;
        const cxSvg = (cx / barW) * 364;
        const depth = Number(FORMA.params.notchDepth) || 24;
        pathEl.setAttribute('d', buildNotchPath(cxSvg, depth));
        const orbY = 18 - depth * 0.72;
        orb.style.transform = 'translate3d(' + cx.toFixed(2) + 'px,' + orbY.toFixed(2) + 'px,0) scale(' + p.toFixed(4) + ')';
        dot.style.transform = 'translate3d(' + cx.toFixed(2) + 'px,0,0)';
        btns.forEach((b, i) => {
          const l = liftSprings[i].step(dt);
          b.style.transform = 'translate3d(0,' + (-l * (22 + depth * 0.36)).toFixed(2) + 'px,0)';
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
    summaryZh: '暗黑细网格舞台上方的移动式天花板灯轨向底栏投射体积感冰蓝锥形聚光灯，同步点亮激活项胶囊与底部微光。',
    summaryEn: 'Dark navigation pill lit from above by a spring-gliding overhead lamp rail casting a volumetric spotlight cone onto the active link.',
    tags: ['暗黑质感', '微交互', '弹簧动画'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '光束色彩', labelEn: 'Beam Accent', type: 'color', defaultValue: '#38bdf8' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 290, min: 160, max: 480, step: 10 },
      { key: 'beamGlow', labelZh: '光锥亮度', labelEn: 'Cone Glow', type: 'range', defaultValue: 1, min: 0.3, max: 1.6, step: 0.1 },
    ],
    html: `
      <div class="sn-canvas">
        <div class="sn-rig">
          <div class="sn-ceiling-rail"></div>
          <div class="sn-lamp"><i></i></div>
          <div class="sn-cone"></div>
          <div class="sn-floor-glow"></div>
          <nav class="sn-bar">
            <div class="sn-pill"></div>
            <button class="sn-link" data-i="0">Overview</button>
            <button class="sn-link is-active" data-i="1">Library</button>
            <button class="sn-link" data-i="2">Shaders</button>
            <button class="sn-link" data-i="3">Pricing</button>
            <button class="sn-link" data-i="4">Docs</button>
          </nav>
        </div>
      </div>
    `,
    css: `
      .sn-canvas {
        position: relative;
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        background-image:
          linear-gradient(90deg, rgba(148, 163, 184, 0.04) 1px, transparent 1px),
          linear-gradient(0deg, rgba(148, 163, 184, 0.04) 1px, transparent 1px);
        background-size: 24px 24px;
      }
      .sn-canvas::after {
        content: "";
        position: absolute;
        inset: 0;
        background: radial-gradient(circle at center, transparent 30%, var(--stage-bg) 80%);
        pointer-events: none;
      }
      .sn-rig {
        position: relative;
        z-index: 2;
        padding-top: 66px;
        padding-bottom: 24px;
      }
      .sn-ceiling-rail {
        position: absolute;
        top: 6px;
        left: 26px;
        right: 26px;
        height: 1px;
        background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.14) 20%, rgba(255, 255, 255, 0.14) 80%, transparent);
      }
      .sn-lamp {
        position: absolute;
        top: 0;
        left: 0;
        width: 26px;
        height: 12px;
        margin-left: -13px;
        border-radius: 5px 5px 8px 8px;
        background: linear-gradient(180deg, #273244 0%, #111722 100%);
        border: 1px solid rgba(255, 255, 255, 0.22);
        display: flex;
        align-items: flex-end;
        justify-content: center;
        padding-bottom: 1px;
        pointer-events: none;
        will-change: transform;
      }
      .sn-lamp i {
        display: block;
        width: 18px;
        height: 3.5px;
        border-radius: 99px;
        background: #f0f9ff;
        box-shadow: 0 0 10px #ffffff, 0 0 22px 4px var(--accent);
      }
      .sn-cone {
        position: absolute;
        top: 10px;
        left: 0;
        width: 128px;
        height: 62px;
        margin-left: -64px;
        background: linear-gradient(
          180deg,
          color-mix(in srgb, var(--accent) 56%, #ffffff 18%) 0%,
          color-mix(in srgb, var(--accent) 22%, transparent) 58%,
          color-mix(in srgb, var(--accent) 5%, transparent) 100%
        );
        clip-path: polygon(41% 0%, 59% 0%, 100% 100%, 0% 100%);
        filter: blur(2px);
        pointer-events: none;
        will-change: transform, opacity;
      }
      .sn-floor-glow {
        position: absolute;
        bottom: 6px;
        left: 0;
        width: 112px;
        height: 34px;
        margin-left: -56px;
        border-radius: 50%;
        background: radial-gradient(ellipse at center, color-mix(in srgb, var(--accent) 44%, transparent) 0%, transparent 74%);
        filter: blur(12px);
        pointer-events: none;
        will-change: transform, opacity;
      }
      .sn-bar {
        position: relative;
        display: flex;
        align-items: center;
        gap: 4px;
        height: 46px;
        padding: 0 8px;
        border-radius: 999px;
        background: linear-gradient(180deg, #141923 0%, #0b0e14 100%);
        border: 1px solid rgba(255, 255, 255, 0.1);
        box-shadow:
          0 24px 52px -14px rgba(0, 0, 0, 0.85),
          inset 0 1px 0 rgba(255, 255, 255, 0.1);
        overflow: hidden;
      }
      .sn-pill {
        position: absolute;
        top: 5px;
        bottom: 5px;
        left: 0;
        border-radius: 999px;
        background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 32%, transparent) 0%, color-mix(in srgb, var(--accent) 10%, transparent) 100%);
        border-top: 1.5px solid color-mix(in srgb, var(--accent) 85%, #ffffff);
        box-shadow: 0 0 18px -2px color-mix(in srgb, var(--accent) 45%, transparent);
        pointer-events: none;
        will-change: transform, width;
      }
      .sn-pill::after {
        content: "";
        position: absolute;
        bottom: 2px;
        left: 50%;
        width: 4px;
        height: 4px;
        margin-left: -2px;
        border-radius: 50%;
        background: var(--accent);
        box-shadow: 0 0 8px var(--accent);
      }
      .sn-link {
        position: relative;
        z-index: 2;
        height: 36px;
        padding: 0 16px;
        border: 0;
        border-radius: 999px;
        background: transparent;
        color: rgba(203, 213, 225, 0.45);
        font: 500 11.5px/1 inherit;
        cursor: pointer;
        white-space: nowrap;
        transition: color 180ms ease, text-shadow 180ms ease, background 180ms ease, transform 150ms cubic-bezier(0.2, 0.8, 0.2, 1);
      }
      .sn-link:not(.is-active):hover {
        color: rgba(241, 245, 249, 0.85);
        background: rgba(255, 255, 255, 0.06);
      }
      .sn-link:active {
        transform: scale(0.96);
      }
      .sn-link.is-active {
        color: #ffffff;
        text-shadow: 0 0 14px color-mix(in srgb, var(--accent) 70%, transparent);
      }
    `,
    js: `
      const links = Array.from(stage.querySelectorAll('.sn-link'));
      const lamp = stage.querySelector('.sn-lamp');
      const cone = stage.querySelector('.sn-cone');
      const floorGlow = stage.querySelector('.sn-floor-glow');
      const pill = stage.querySelector('.sn-pill');
      const idle = FORMA.createIdleController(stage, 2100);

      let active = 1;
      const xSpring = new FORMA.Spring(110, { stiffness: 290, damping: 24 });
      const wSpring = new FORMA.Spring(76, { stiffness: 290, damping: 24 });
      const pressSpring = new FORMA.Spring(1, { stiffness: 460, damping: 25 });

      function syncParams() {
        stage.style.setProperty('--accent', String(FORMA.params.accent || '#38bdf8'));
        const k = Number(FORMA.params.stiffness) || 290;
        const d = Math.round(Math.sqrt(k) * 1.44);
        xSpring.stiffness = k; xSpring.damping = d;
        wSpring.stiffness = k; wSpring.damping = d;
        const g = FORMA.clamp(Number(FORMA.params.beamGlow) || 1, 0.25, 1.6);
        cone.style.opacity = String(g);
        floorGlow.style.opacity = String(g * 0.9);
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
        l.addEventListener('pointerdown', () => {
          idle.markInput();
          if (i === active) pressSpring.set(0.95);
        });
        l.addEventListener('click', () => {
          idle.markInput();
          select(i, false);
          pressSpring.impulse(-1.3);
        });
      });
      window.addEventListener('pointerup', () => pressSpring.set(1));

      syncParams();
      select(1, true);
      FORMA.onUpdate(syncParams);

      let clock = 0.2;
      FORMA.createLoop(({ dt }) => {
        if (idle.idle) {
          clock += dt;
          if (clock >= 0.92) {
            clock = 0;
            select((active + 1) % links.length, false);
          }
        }
        const x = xSpring.step(dt);
        const w = wSpring.step(dt);
        const p = pressSpring.step(dt);
        const cx = x + w * 0.5;
        pill.style.width = w.toFixed(2) + 'px';
        pill.style.transform = 'translate3d(' + x.toFixed(2) + 'px,0,0) scale(' + p.toFixed(4) + ')';
        lamp.style.transform = 'translate3d(' + cx.toFixed(2) + 'px,0,0)';
        cone.style.transform = 'translate3d(' + cx.toFixed(2) + 'px,0,0)';
        floorGlow.style.transform = 'translate3d(' + cx.toFixed(2) + 'px,0,0)';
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
    summaryZh: '纯白悬浮磨砂面包屑玻璃胶囊轨，默认将中间层级折叠为省略号芯片，悬停或点击后阻尼弹性展开完整路径。',
    summaryEn: 'Pure white frosted breadcrumb pill rail elastically expanding collapsed middle hierarchy nodes with spring width continuity.',
    tags: ['微交互', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '强调色', labelEn: 'Accent', type: 'color', defaultValue: '#1d74f5' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 270, min: 140, max: 440, step: 10 },
      { key: 'damping', labelZh: '阻尼系数', labelEn: 'Damping', type: 'range', defaultValue: 23, min: 14, max: 35, step: 1 },
    ],
    html: `
      <div class="eb-wrap">
        <div class="eb-rail">
          <button class="eb-node eb-home" type="button">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 7.5L8 3l5.5 4.5v5.5a.8.8 0 01-.8.8H9.8V10H6.2v3.8H3.3a.8.8 0 01-.8-.8V7.5z"/></svg>
            <span>Forma</span>
          </button>
          <span class="eb-sep">›</span>
          <button class="eb-dots" type="button" aria-label="Expand Path">•••</button>
          <div class="eb-mid">
            <div class="eb-mid-inner">
              <button class="eb-node" type="button">Design</button>
              <span class="eb-sep">›</span>
              <button class="eb-node" type="button">System</button>
              <span class="eb-sep">›</span>
            </div>
          </div>
          <span class="eb-sep eb-sep-dot">›</span>
          <button class="eb-node" type="button">Motion</button>
          <span class="eb-sep">›</span>
          <span class="eb-node is-current"><i></i>Overlays</span>
        </div>
      </div>
    `,
    css: `
      .eb-wrap {
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 12px;
      }
      .eb-rail {
        display: inline-flex;
        align-items: center;
        height: 48px;
        padding: 0 10px 0 12px;
        border-radius: 999px;
        background: linear-gradient(180deg, #ffffff 0%, #f8fafc 100%);
        border: 1px solid rgba(15, 23, 42, 0.075);
        box-shadow:
          0 20px 42px -14px rgba(15, 23, 42, 0.13),
          0 4px 12px rgba(15, 23, 42, 0.04),
          inset 0 1.5px 0 rgba(255, 255, 255, 0.96);
      }
      [data-theme="dark"] .eb-rail {
        background: linear-gradient(180deg, #171c26 0%, #10131a 100%);
        border-color: rgba(255, 255, 255, 0.1);
        box-shadow: 0 24px 48px -12px rgba(0, 0, 0, 0.8);
      }
      .eb-node {
        border: 0;
        background: transparent;
        color: #64748b;
        font: 500 12.5px/1 inherit;
        padding: 7px 9px;
        border-radius: 999px;
        cursor: pointer;
        white-space: nowrap;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        transition: background 150ms, color 150ms;
      }
      .eb-node:hover { background: rgba(15, 23, 42, 0.045); color: var(--ink); }
      [data-theme="dark"] .eb-node:hover { background: rgba(255, 255, 255, 0.06); }
      .eb-home svg { width: 13px; height: 13px; color: #94a3b8; }
      .eb-node.is-current {
        color: var(--accent);
        background: color-mix(in srgb, var(--accent) 12%, transparent);
        border: 1px solid color-mix(in srgb, var(--accent) 24%, transparent);
        font-weight: 600;
        padding: 6px 12px;
        cursor: default;
      }
      .eb-node.is-current i {
        width: 5.5px;
        height: 5.5px;
        border-radius: 50%;
        background: var(--accent);
        box-shadow: 0 0 8px color-mix(in srgb, var(--accent) 70%, transparent);
      }
      .eb-sep {
        font-size: 13px;
        color: #cbd5e1;
        margin: 0 2px;
      }
      [data-theme="dark"] .eb-sep { color: rgba(255, 255, 255, 0.22); }
      .eb-dots {
        border: 1px solid rgba(15, 23, 42, 0.08);
        background: #f1f5f9;
        color: #475569;
        font: 700 9.5px/1 inherit;
        letter-spacing: 0.08em;
        height: 24px;
        border-radius: 999px;
        cursor: pointer;
        overflow: hidden;
        padding: 0;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        will-change: width, opacity;
      }
      [data-theme="dark"] .eb-dots {
        background: rgba(255, 255, 255, 0.07);
        border-color: rgba(255, 255, 255, 0.1);
        color: #cbd5e1;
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
    `,
    js: `
      const rail = stage.querySelector('.eb-rail');
      const dots = stage.querySelector('.eb-dots');
      const sepDot = stage.querySelector('.eb-sep-dot');
      const mid = stage.querySelector('.eb-mid');
      const midInner = stage.querySelector('.eb-mid-inner');
      const idle = FORMA.createIdleController(stage, 2200);

      let expanded = false;
      const expSpring = new FORMA.Spring(0, { stiffness: 270, damping: 23 });

      function syncParams() {
        stage.style.setProperty('--accent', String(FORMA.params.accent || '#1d74f5'));
        expSpring.stiffness = Number(FORMA.params.stiffness) || 270;
        expSpring.damping = Number(FORMA.params.damping) || 23;
      }

      function setExpanded(next) {
        expanded = next;
        expSpring.set(expanded ? 1 : 0);
      }

      rail.addEventListener('pointerenter', () => { idle.markInput(); setExpanded(true); });
      rail.addEventListener('pointerleave', () => { setExpanded(false); });
      dots.addEventListener('click', () => { idle.markInput(); setExpanded(!expanded); });

      syncParams();
      FORMA.onUpdate(syncParams);

      let clock = 0.65;
      FORMA.createLoop(({ dt }) => {
        if (idle.idle) {
          clock += dt;
          if (clock >= 1.35) {
            clock = 0;
            setExpanded(!expanded);
          }
        }
        const t = FORMA.clamp(expSpring.step(dt), 0, 1.08);
        const tc = FORMA.clamp(t, 0, 1);
        const fullW = midInner.scrollWidth || 140;

        mid.style.width = (fullW * tc).toFixed(2) + 'px';
        mid.style.opacity = FORMA.smoothstep(0.16, 0.85, tc).toFixed(3);
        const inv = 1 - tc;
        dots.style.width = (34 * inv).toFixed(2) + 'px';
        dots.style.opacity = FORMA.smoothstep(0.12, 0.85, inv).toFixed(3);
        dots.style.borderWidth = inv > 0.1 ? '1px' : '0px';
        sepDot.style.width = (10 * inv).toFixed(2) + 'px';
        sepDot.style.opacity = inv.toFixed(3);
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
    summaryZh: '暗黑精密六扇区径向命令罗盘，激活扇区沿角平分线弹性外凸并点亮冰蓝弧缘、外圈刻度与中心快捷键读数。',
    summaryEn: 'Dark six-sector precision command wheel with active wedge radial pop-out, luminous cyan arc rim, dial ticks, and center shortcut hub.',
    tags: ['暗黑质感', '交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '扇区高光色', labelEn: 'Wedge Accent', type: 'color', defaultValue: '#38bdf8' },
      { key: 'stiffness', labelZh: '绽放刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 290, min: 160, max: 460, step: 10 },
      { key: 'radius', labelZh: '圆盘半径', labelEn: 'Wheel Radius', type: 'range', defaultValue: 108, min: 84, max: 122, step: 2, unit: 'px' },
    ],
    html: `
      <div class="rm-stage">
        <div class="rm-wheel">
          <svg class="rm-svg" viewBox="-146 -146 292 292"></svg>
          <div class="rm-icons"></div>
        </div>
        <button class="rm-center" type="button" aria-label="Toggle Radial Menu">
          <span class="rm-c-label">Inspect</span>
          <span class="rm-c-sub mono">⌘I</span>
        </button>
      </div>
    `,
    css: `
      .rm-stage {
        position: relative;
        width: 288px;
        height: 288px;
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
        width: 288px;
        height: 288px;
        overflow: visible;
      }
      .rm-tick {
        stroke: rgba(255, 255, 255, 0.18);
        stroke-width: 1.1;
        transition: stroke 180ms ease;
      }
      .rm-tick.is-lit {
        stroke: color-mix(in srgb, var(--accent) 92%, #ffffff);
        filter: drop-shadow(0 0 5px var(--accent));
      }
      .rm-wedge-g {
        cursor: pointer;
        will-change: transform;
      }
      .rm-wedge-g.is-active {
        filter: drop-shadow(0 0 16px color-mix(in srgb, var(--accent) 44%, transparent));
      }
      .rm-wedge {
        fill: #0f141e;
        stroke: rgba(255, 255, 255, 0.1);
        stroke-width: 1;
        transition: fill 180ms ease, stroke 180ms ease;
      }
      .rm-wedge-g:not(.is-active):hover .rm-wedge,
      .rm-wedge-g.is-hover:not(.is-active) .rm-wedge {
        fill: color-mix(in srgb, var(--accent) 10%, #141c2a);
        stroke: color-mix(in srgb, var(--accent) 38%, rgba(255, 255, 255, 0.22));
      }
      .rm-wedge-g.is-active .rm-wedge {
        fill: color-mix(in srgb, var(--accent) 22%, #0e1928);
        stroke: color-mix(in srgb, var(--accent) 75%, #e0f2fe);
        stroke-width: 1.3;
      }
      .rm-arc-rim {
        fill: none;
        stroke: color-mix(in srgb, var(--accent) 85%, #ffffff);
        stroke-width: 2.2;
        stroke-linecap: round;
        opacity: 0;
        filter: drop-shadow(0 0 8px var(--accent));
        transition: opacity 180ms ease;
      }
      .rm-wedge-g:not(.is-active):hover .rm-arc-rim,
      .rm-wedge-g.is-hover:not(.is-active) .rm-arc-rim { opacity: 0.34; }
      .rm-wedge-g.is-active .rm-arc-rim { opacity: 1; }
      .rm-icons {
        position: absolute;
        inset: 0;
        pointer-events: none;
      }
      .rm-ico-tag {
        position: absolute;
        left: 50%;
        top: 50%;
        width: 48px;
        height: 36px;
        margin-left: -24px;
        margin-top: -18px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 3px;
        color: rgba(203, 213, 225, 0.45);
        transition: color 180ms ease;
        will-change: transform;
      }
      .rm-ico-tag svg { width: 14px; height: 14px; }
      .rm-ico-tag span { font-size: 8.5px; font-weight: 500; letter-spacing: 0.02em; }
      .rm-ico-tag.is-hover:not(.is-active) {
        color: rgba(241, 245, 249, 0.85);
      }
      .rm-ico-tag.is-active {
        color: #ffffff;
        filter: drop-shadow(0 0 8px color-mix(in srgb, var(--accent) 65%, transparent));
      }
      .rm-center {
        position: relative;
        z-index: 3;
        width: 78px;
        height: 78px;
        border-radius: 50%;
        border: 1px solid color-mix(in srgb, var(--accent) 34%, rgba(255, 255, 255, 0.14));
        background: radial-gradient(circle at 50% 38%, color-mix(in srgb, var(--accent) 28%, #152236) 0%, #0b0f17 78%);
        box-shadow:
          0 16px 36px -8px rgba(0, 0, 0, 0.85),
          0 0 24px -6px color-mix(in srgb, var(--accent) 45%, transparent),
          0 0 0 5px #040406;
        color: #f8fafc;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 3px;
        cursor: pointer;
        transition: transform 150ms ease;
      }
      .rm-center:active { transform: scale(0.95); }
      .rm-c-label { font-size: 11px; font-weight: 600; letter-spacing: -0.01em; }
      .rm-c-sub { font-size: 8.5px; color: var(--accent); opacity: 0.9; }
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
        { name: 'Copy', key: '⌘C', svg: '<path d="M8.5 11.5l-2 2a2.1 2.1 0 01-3-3l2-2m5-1l2-2a2.1 2.1 0 013 3l-2 2M7 10l4-4"/>' },
        { name: 'Inspect', key: '⌘I', svg: '<path d="M9 3.5l5 5.5-5 5.5L4 9l5-5.5z"/><circle cx="9" cy="9" r="1.4" fill="currentColor" stroke="none"/>' },
        { name: 'Export', key: '⌘E', svg: '<path d="M10.5 4H14v3.5M14 4L8.5 9.5M12.5 10.5v2.7a.8.8 0 01-.8.8H4.8a.8.8 0 01-.8-.8V6.3a.8.8 0 01.8-.8h2.7"/>' },
        { name: 'Grid', key: '⌘G', svg: '<path d="M6.5 3.5v11M11.5 3.5v11M3.5 6.5h11M3.5 11.5h11"/>' },
        { name: 'Zoom', key: '⌘Z', svg: '<circle cx="8" cy="8" r="4.2"/><path d="M11.2 11.2L14.5 14.5"/>' },
        { name: 'Reset', key: '⌘R', svg: '<path d="M5 7.5A4.8 4.8 0 116.2 12.5"/><polyline points="4.5 4.2 4.8 7.8 8.3 7.4"/>' },
      ];

      let isOpen = true;
      let activeIdx = 1;
      const openSpring = new FORMA.Spring(1, { stiffness: 290, damping: 22 });
      const popSprings = ITEMS.map((_, i) => new FORMA.Spring(i === 1 ? 1 : 0, { stiffness: 320, damping: 22 }));
      const wedgeGs = [];
      const icoTags = [];
      const ticks = [];
      let baseCoords = [];

      function polar(r, deg) {
        const rad = (deg - 90) * Math.PI / 180;
        return [Math.cos(rad) * r, Math.sin(rad) * r];
      }

      function buildWheel() {
        svg.innerHTML = '';
        iconsLayer.innerHTML = '';
        wedgeGs.length = 0;
        icoTags.length = 0;
        ticks.length = 0;
        baseCoords = [];

        const R = Number(FORMA.params.radius) || 108;
        const rIn = 46;
        const step = 360 / ITEMS.length;
        const gap = 3.2;

        // Outer graduation ticks
        for (let k = 0; k < 48; k++) {
          const deg = k * 7.5;
          const isMajor = k % 4 === 0;
          const [x0, y0] = polar(R + 5, deg);
          const [x1, y1] = polar(R + (isMajor ? 10 : 7.5), deg);
          const ln = document.createElementNS('http://www.w3.org/2000/svg', 'line');
          ln.setAttribute('x1', x0.toFixed(1));
          ln.setAttribute('y1', y0.toFixed(1));
          ln.setAttribute('x2', x1.toFixed(1));
          ln.setAttribute('y2', y1.toFixed(1));
          ln.setAttribute('class', 'rm-tick');
          ln.dataset.deg = String(deg);
          svg.appendChild(ln);
          ticks.push(ln);
        }

        ITEMS.forEach((item, i) => {
          const midDeg = i * step;
          const a0 = midDeg - step / 2 + gap / 2;
          const a1 = midDeg + step / 2 - gap / 2;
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
          const dRim = ['M', x0.toFixed(2), y0.toFixed(2), 'A', R, R, 0, 0, 1, x1.toFixed(2), y1.toFixed(2)].join(' ');

          const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
          g.setAttribute('class', 'rm-wedge-g' + (i === activeIdx ? ' is-active' : ''));
          const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
          p.setAttribute('d', d);
          p.setAttribute('class', 'rm-wedge');
          const rim = document.createElementNS('http://www.w3.org/2000/svg', 'path');
          rim.setAttribute('d', dRim);
          rim.setAttribute('class', 'rm-arc-rim');
          g.appendChild(p);
          g.appendChild(rim);
          g.addEventListener('pointerenter', () => {
            g.classList.add('is-hover');
            if (icoTags[i]) icoTags[i].classList.add('is-hover');
          });
          g.addEventListener('pointerleave', () => {
            g.classList.remove('is-hover');
            if (icoTags[i]) icoTags[i].classList.remove('is-hover');
          });
          g.addEventListener('pointerdown', () => {
            idle.markInput();
            popSprings[i].impulse(-2.6);
          });
          g.addEventListener('click', () => {
            idle.markInput();
            setActive(i);
            popSprings[i].impulse(2.2);
          });
          svg.appendChild(g);
          wedgeGs.push(g);

          const [ux, uy] = polar(1, midDeg);
          const [ix, iy] = polar((R + rIn) * 0.5, midDeg);
          baseCoords.push({ ux, uy, ix, iy, midDeg });

          const tag = document.createElement('div');
          tag.className = 'rm-ico-tag' + (i === activeIdx ? ' is-active' : '');
          tag.innerHTML = '<svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + item.svg + '</svg><span>' + item.name + '</span>';
          tag.style.transform = 'translate3d(' + ix.toFixed(1) + 'px,' + iy.toFixed(1) + 'px,0)';
          iconsLayer.appendChild(tag);
          icoTags.push(tag);
        });
        updateTicks();
      }

      function updateTicks() {
        const targetDeg = activeIdx * 60;
        ticks.forEach((ln) => {
          const d = Number(ln.dataset.deg) || 0;
          let diff = Math.abs(d - targetDeg) % 360;
          if (diff > 180) diff = 360 - diff;
          ln.classList.toggle('is-lit', diff <= 28);
        });
      }

      function setActive(idx) {
        activeIdx = idx;
        wedgeGs.forEach((g, i) => g.classList.toggle('is-active', i === idx));
        icoTags.forEach((t, i) => t.classList.toggle('is-active', i === idx));
        popSprings.forEach((s, i) => s.set(i === idx ? 1 : 0));
        cLabel.textContent = ITEMS[idx].name;
        cSub.textContent = ITEMS[idx].key;
        updateTicks();
      }

      function syncParams() {
        stage.style.setProperty('--accent', String(FORMA.params.accent || '#38bdf8'));
        const k = Number(FORMA.params.stiffness) || 290;
        openSpring.stiffness = k;
        openSpring.damping = Math.round(Math.sqrt(k) * 1.32);
        buildWheel();
      }

      centerBtn.addEventListener('click', () => {
        idle.markInput();
        if (!isOpen) {
          isOpen = true;
          openSpring.set(1);
        } else {
          openSpring.impulse(1.6);
          setActive((activeIdx + 1) % ITEMS.length);
        }
      });
      centerBtn.addEventListener('dblclick', () => {
        idle.markInput();
        isOpen = !isOpen;
        openSpring.set(isOpen ? 1 : 0);
      });

      syncParams();
      setActive(1);
      FORMA.onUpdate(syncParams);

      let clock = 0.0;
      FORMA.createLoop(({ dt }) => {
        if (idle.idle) {
          clock += dt;
          if (clock >= 0.85) {
            clock = 0;
            if (!isOpen) { isOpen = true; openSpring.set(1); }
            setActive((activeIdx + 1) % ITEMS.length);
          }
        }
        const t = FORMA.clamp(openSpring.step(dt), 0, 1.12);
        const sc = 0.35 + t * 0.65;
        const rot = (1 - FORMA.clamp(t, 0, 1)) * -24;
        wheel.style.opacity = FORMA.clamp(t, 0, 1).toFixed(3);
        wheel.style.transform = 'scale(' + sc.toFixed(4) + ') rotate(' + rot.toFixed(2) + 'deg)';

        for (let i = 0; i < wedgeGs.length; i++) {
          const p = popSprings[i].step(dt);
          const bc = baseCoords[i];
          if (!bc) continue;
          const dx = bc.ux * p * 7.5;
          const dy = bc.uy * p * 7.5;
          wedgeGs[i].style.transform = 'translate(' + dx.toFixed(2) + 'px,' + dy.toFixed(2) + 'px)';
          icoTags[i].style.transform = 'translate3d(' + (bc.ix + dx).toFixed(1) + 'px,' + (bc.iy + dy).toFixed(1) + 'px,0)';
        }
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
    summaryZh: 'Apple 风格工作室桌面窗口与阻尼折叠左侧导航轨，展开收拢时右侧内容画布与 Reflow 像素宽度实时同步重排。',
    summaryEn: 'macOS-style studio workspace window whose collapsible left sidebar springs open and shut with live content reflow readout.',
    tags: ['弹簧动画', '交互', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '强调色', labelEn: 'Accent', type: 'color', defaultValue: '#38bdf8' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 260, min: 150, max: 460, step: 10 },
      { key: 'damping', labelZh: '阻尼系数', labelEn: 'Damping', type: 'range', defaultValue: 24, min: 14, max: 36, step: 1 },
    ],
    html: `
      <div class="ssb-app">
        <div class="ssb-chrome">
          <div class="ssb-c-left">
            <span class="ssb-dots"><i></i><i></i><i></i></span>
            <button class="ssb-top-tog" type="button" aria-label="Toggle Rail">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="3" width="12" height="10" rx="2"/><line x1="6" y1="3" x2="6" y2="13"/></svg>
            </button>
          </div>
          <div class="ssb-addr mono">forma.studio / library</div>
          <div class="ssb-fps mono">120FPS</div>
        </div>
        <div class="ssb-body">
          <aside class="ssb-side">
            <div class="ssb-brand-row">
              <span class="ssb-logo">F</span>
              <div class="ssb-brand-text">
                <strong>Forma</strong>
                <span class="mono">UI STUDIO</span>
              </div>
            </div>
            <div class="ssb-nav">
              <button class="ssb-item" data-i="0" data-title="Workspace Overview" data-sub="SYSTEM PULSE · 48 ACTIVE">
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2.5" y="2.5" width="4.5" height="4.5" rx="1"/><rect x="9" y="2.5" width="4.5" height="4.5" rx="1"/><rect x="2.5" y="9" width="4.5" height="4.5" rx="1"/><rect x="9" y="9" width="4.5" height="4.5" rx="1"/></svg>
                <span class="ssb-lbl">Overview</span>
              </button>
              <button class="ssb-item is-active" data-i="1" data-title="Motion · 108" data-sub="KINETICS ARCHIVE · 60FPS">
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><circle cx="8" cy="8" r="5.5"/><path d="M6.8 5.8L10.4 8l-3.6 2.2V5.8z"/></svg>
                <span class="ssb-lbl">Motion</span>
                <em class="ssb-cnt mono">108</em>
              </button>
              <button class="ssb-item" data-i="2" data-title="Optical Shaders" data-sub="WEBGL2 REFRACTION LAB">
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M8 2.5l4.8 5.5L8 13.5 3.2 8 8 2.5z"/></svg>
                <span class="ssb-lbl">Optical</span>
                <em class="ssb-cnt mono">36</em>
              </button>
              <button class="ssb-item" data-i="3" data-title="Saved Presets" data-sub="PERSONAL COLLECTION">
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4.5 3a1 1 0 011-1h5a1 1 0 011 1v10.5L8 11l-3.5 2.5V3z"/></svg>
                <span class="ssb-lbl">Saved</span>
              </button>
            </div>
            <button class="ssb-collapse" type="button">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><polyline points="9.5 4.5 6 8 9.5 11.5"/></svg>
              <span class="ssb-lbl">Collapse Rail</span>
            </button>
          </aside>
          <main class="ssb-main">
            <div class="ssb-m-head">
              <div>
                <div class="ssb-m-title">Motion · 108</div>
                <div class="ssb-m-sub mono">KINETICS ARCHIVE · 60FPS</div>
              </div>
              <span class="ssb-m-pill mono">+ 60FPS</span>
            </div>
            <div class="ssb-hero">
              <div class="ssb-h-k mono">OPTICAL SPRING ENGINE</div>
              <div class="ssb-h-t">Spatial Layout Continuity</div>
              <svg class="ssb-wave" viewBox="0 0 240 34" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="ssbWG" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.22"/>
                    <stop offset="100%" stop-color="var(--accent)" stop-opacity="0"/>
                  </linearGradient>
                </defs>
                <path fill="url(#ssbWG)" d="M2 20 C 48 10, 86 10, 128 20 C 166 29, 200 26, 238 18 L238 34 L2 34 Z"/>
                <path fill="none" stroke="var(--accent)" stroke-width="1.6" stroke-linecap="round" d="M2 20 C 48 10, 86 10, 128 20 C 166 29, 200 26, 238 18"/>
              </svg>
            </div>
            <div class="ssb-kpis">
              <div class="ssb-kpi">
                <span class="mono">DAMPING</span>
                <strong class="mono">0.94</strong>
                <div class="ssb-kbar"><i style="width:62%;background:var(--accent)"></i></div>
              </div>
              <div class="ssb-kpi">
                <span class="mono">REFLOW</span>
                <strong class="ssb-reflow mono">264px</strong>
                <div class="ssb-kbar"><i class="ssb-rbar" style="width:72%;background:#0f172a"></i></div>
              </div>
            </div>
          </main>
        </div>
      </div>
    `,
    css: `
      .ssb-app {
        width: min(464px, 92vw);
        height: 274px;
        border-radius: 18px;
        overflow: hidden;
        background: #ffffff;
        border: 1px solid rgba(15, 23, 42, 0.085);
        box-shadow:
          0 26px 54px -16px rgba(15, 23, 42, 0.14),
          0 4px 12px rgba(15, 23, 42, 0.04);
        display: flex;
        flex-direction: column;
      }
      [data-theme="dark"] .ssb-app {
        background: #131720;
        border-color: rgba(255, 255, 255, 0.1);
        box-shadow: 0 28px 60px -14px rgba(0, 0, 0, 0.85);
      }
      .ssb-chrome {
        height: 32px;
        padding: 0 12px;
        border-bottom: 1px solid rgba(15, 23, 42, 0.06);
        background: #fafbfd;
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      [data-theme="dark"] .ssb-chrome { background: #0f131c; border-color: rgba(255, 255, 255, 0.07); }
      .ssb-c-left { display: flex; align-items: center; gap: 10px; }
      .ssb-dots { display: flex; gap: 4.5px; }
      .ssb-dots i { display: block; width: 5.5px; height: 5.5px; border-radius: 50%; background: rgba(15, 23, 42, 0.16); }
      [data-theme="dark"] .ssb-dots i { background: rgba(255, 255, 255, 0.2); }
      .ssb-top-tog {
        width: 22px;
        height: 20px;
        border-radius: 6px;
        border: 1px solid rgba(15, 23, 42, 0.08);
        background: #ffffff;
        color: #64748b;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
      }
      [data-theme="dark"] .ssb-top-tog { background: rgba(255,255,255,0.06); border-color: rgba(255,255,255,0.1); color: #94a3b8; }
      .ssb-top-tog svg { width: 12px; height: 12px; }
      .ssb-addr {
        font-size: 8.5px;
        color: var(--ink-3);
        padding: 3px 12px;
        border-radius: 99px;
        background: #f1f5f9;
        border: 1px solid rgba(15, 23, 42, 0.05);
      }
      [data-theme="dark"] .ssb-addr { background: rgba(255,255,255,0.05); border-color: rgba(255,255,255,0.07); }
      .ssb-fps { font-size: 8.5px; font-weight: 600; color: color-mix(in srgb, var(--accent) 85%, #0284c7); }
      .ssb-body {
        flex: 1;
        display: flex;
        min-height: 0;
      }
      .ssb-side {
        height: 100%;
        padding: 11px 8px 9px;
        background: #fbfcfe;
        border-right: 1px solid rgba(15, 23, 42, 0.06);
        display: flex;
        flex-direction: column;
        gap: 9px;
        overflow: hidden;
        flex-shrink: 0;
        will-change: width;
      }
      [data-theme="dark"] .ssb-side { background: #10141d; border-color: rgba(255, 255, 255, 0.07); }
      .ssb-brand-row {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 0 4px 4px;
      }
      .ssb-logo {
        width: 24px;
        height: 24px;
        border-radius: 7px;
        background: #0f172a;
        color: #ffffff;
        font-size: 11px;
        font-weight: 800;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }
      [data-theme="dark"] .ssb-logo { background: var(--accent); color: #04101a; }
      .ssb-brand-text {
        display: flex;
        flex-direction: column;
        white-space: nowrap;
        line-height: 1.1;
      }
      .ssb-brand-text strong { font-size: 11px; color: var(--ink); }
      .ssb-brand-text span { font-size: 7px; letter-spacing: 0.08em; color: var(--ink-3); margin-top: 2px; }
      .ssb-nav { display: flex; flex-direction: column; gap: 3px; flex: 1; }
      .ssb-item {
        position: relative;
        height: 30px;
        padding: 0 9px;
        border-radius: 9px;
        border: 0;
        background: transparent;
        color: #64748b;
        display: flex;
        align-items: center;
        gap: 9px;
        cursor: pointer;
        font: 500 11px/1 inherit;
        white-space: nowrap;
        transition: background 150ms, color 150ms;
      }
      .ssb-item svg { width: 13.5px; height: 13.5px; flex-shrink: 0; }
      .ssb-item.is-active {
        background: color-mix(in srgb, var(--accent) 13%, #eff6ff);
        color: color-mix(in srgb, var(--accent) 74%, #0369a1);
        font-weight: 600;
      }
      [data-theme="dark"] .ssb-item.is-active { background: color-mix(in srgb, var(--accent) 18%, transparent); color: #e0f2fe; }
      .ssb-item.is-active::before {
        content: "";
        position: absolute;
        left: 0;
        top: 6px;
        bottom: 6px;
        width: 2.5px;
        border-radius: 99px;
        background: var(--accent);
      }
      .ssb-lbl { flex: 1; text-align: left; }
      .ssb-cnt {
        font-style: normal;
        font-size: 8.5px;
        padding: 2px 5px;
        border-radius: 6px;
        background: rgba(15, 23, 42, 0.05);
        color: var(--ink-3);
      }
      .ssb-item.is-active .ssb-cnt {
        background: #ffffff;
        color: color-mix(in srgb, var(--accent) 85%, #0284c7);
      }
      [data-theme="dark"] .ssb-item.is-active .ssb-cnt { background: rgba(255,255,255,0.1); color: var(--accent); }
      .ssb-collapse {
        height: 26px;
        padding: 0 9px;
        border: 0;
        border-top: 1px solid rgba(15, 23, 42, 0.05);
        background: transparent;
        color: var(--ink-3);
        display: flex;
        align-items: center;
        gap: 8px;
        cursor: pointer;
        font: 500 9.5px/1 inherit;
        white-space: nowrap;
      }
      [data-theme="dark"] .ssb-collapse { border-color: rgba(255,255,255,0.06); }
      .ssb-collapse svg { width: 12px; height: 12px; flex-shrink: 0; will-change: transform; }
      .ssb-main {
        flex: 1;
        padding: 13px 15px 12px;
        display: flex;
        flex-direction: column;
        gap: 10px;
        min-width: 0;
      }
      .ssb-m-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; }
      .ssb-m-title { font-size: 13px; font-weight: 700; color: var(--ink); letter-spacing: -0.015em; }
      .ssb-m-sub { font-size: 7.5px; letter-spacing: 0.08em; color: var(--ink-3); margin-top: 2px; }
      .ssb-m-pill {
        font-size: 8.5px;
        font-weight: 600;
        padding: 4px 8px;
        border-radius: 99px;
        background: color-mix(in srgb, var(--accent) 14%, #e0f2fe);
        color: color-mix(in srgb, var(--accent) 85%, #0284c7);
        white-space: nowrap;
      }
      .ssb-hero {
        flex: 1;
        padding: 11px 12px 6px;
        border-radius: 13px;
        background: linear-gradient(155deg, color-mix(in srgb, var(--accent) 12%, #f8fbff) 0%, #f4f8fc 100%);
        border: 1px solid color-mix(in srgb, var(--accent) 20%, rgba(15, 23, 42, 0.05));
        display: flex;
        flex-direction: column;
      }
      [data-theme="dark"] .ssb-hero {
        background: linear-gradient(155deg, color-mix(in srgb, var(--accent) 14%, #151b26) 0%, #111620 100%);
      }
      .ssb-h-k { font-size: 7.5px; letter-spacing: 0.08em; color: color-mix(in srgb, var(--accent) 85%, #0284c7); font-weight: 600; }
      .ssb-h-t { font-size: 11.5px; font-weight: 600; color: var(--ink); margin-top: 2px; }
      .ssb-wave { width: 100%; height: 34px; margin-top: auto; }
      .ssb-kpis { display: grid; grid-template-columns: 1fr 1fr; gap: 9px; }
      .ssb-kpi {
        padding: 9px 10px 8px;
        border-radius: 11px;
        background: #f8fafc;
        border: 1px solid rgba(15, 23, 42, 0.055);
        display: flex;
        flex-direction: column;
        gap: 3px;
      }
      [data-theme="dark"] .ssb-kpi { background: rgba(255,255,255,0.035); border-color: rgba(255,255,255,0.06); }
      .ssb-kpi span { font-size: 7px; letter-spacing: 0.08em; color: var(--ink-3); }
      .ssb-kpi strong { font-size: 13px; font-weight: 700; color: var(--ink); }
      .ssb-kbar { height: 2.5px; border-radius: 99px; background: rgba(15, 23, 42, 0.08); margin-top: 3px; overflow: hidden; }
      [data-theme="dark"] .ssb-kbar { background: rgba(255,255,255,0.08); }
      .ssb-kbar i { display: block; height: 100%; border-radius: 99px; }
      [data-theme="dark"] .ssb-rbar { background: #e2e8f0 !important; }
    `,
    js: `
      const side = stage.querySelector('.ssb-side');
      const main = stage.querySelector('.ssb-main');
      const brandText = stage.querySelector('.ssb-brand-text');
      const topTog = stage.querySelector('.ssb-top-tog');
      const colBtn = stage.querySelector('.ssb-collapse');
      const colSvg = colBtn.querySelector('svg');
      const items = Array.from(stage.querySelectorAll('.ssb-item'));
      const hideEls = Array.from(stage.querySelectorAll('.ssb-lbl, .ssb-cnt'));
      const mainTitle = stage.querySelector('.ssb-m-title');
      const mainSub = stage.querySelector('.ssb-m-sub');
      const reflowEl = stage.querySelector('.ssb-reflow');
      const idle = FORMA.createIdleController(stage, 2300);

      let expanded = true;
      let active = 1;
      const wSpring = new FORMA.Spring(64, { stiffness: 260, damping: 24 });

      function syncParams() {
        stage.style.setProperty('--accent', String(FORMA.params.accent || '#38bdf8'));
        wSpring.stiffness = Number(FORMA.params.stiffness) || 260;
        wSpring.damping = Number(FORMA.params.damping) || 24;
      }

      function setExpanded(next) {
        expanded = next;
        wSpring.set(expanded ? 150 : 48);
      }

      function selectItem(idx) {
        active = idx;
        items.forEach((it, i) => it.classList.toggle('is-active', i === idx));
        mainTitle.textContent = items[idx].dataset.title || '';
        mainSub.textContent = items[idx].dataset.sub || '';
      }

      topTog.addEventListener('click', () => { idle.markInput(); setExpanded(!expanded); });
      colBtn.addEventListener('click', () => { idle.markInput(); setExpanded(!expanded); });
      items.forEach((it, i) => {
        it.addEventListener('click', () => { idle.markInput(); selectItem(i); });
      });

      syncParams();
      selectItem(0);
      setExpanded(true);
      FORMA.onUpdate(syncParams);

      let clock = 0;
      FORMA.createLoop(({ dt }) => {
        if (idle.idle) {
          clock += dt;
          const cyc = clock % 4.6;
          if (cyc < 0.7) {
            if (!expanded) setExpanded(true);
            if (active !== 0) selectItem(0);
          } else if (cyc < 2.55) {
            if (!expanded) setExpanded(true);
            if (active !== 1) selectItem(1);
          } else if (cyc < 2.85) {
            if (!expanded) setExpanded(true);
            if (active !== 2) selectItem(2);
          } else {
            if (expanded) setExpanded(false);
          }
        }
        const w = wSpring.step(dt);
        const t = FORMA.clamp((w - 48) / (150 - 48), 0, 1);
        side.style.width = w.toFixed(2) + 'px';
        brandText.style.opacity = FORMA.smoothstep(0.35, 0.9, t).toFixed(3);
        colSvg.style.transform = 'rotate(' + ((1 - t) * 180).toFixed(1) + 'deg)';
        hideEls.forEach((el) => {
          const st = FORMA.smoothstep(0.24, 0.82, t);
          el.style.opacity = st.toFixed(3);
        });
        const mw = Math.round(main.offsetWidth || (464 - w));
        reflowEl.textContent = mw + 'px';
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
    summaryZh: '暗黑悬浮精简图标导轨，平滑弹簧展开为完整文字导航栏，蓝宝石高光胶囊携左侧亮光针与微点顺滑游走。',
    summaryEn: 'Dark floating icon rail gliding open with spring physics while a glowing sapphire highlight capsule tracks the active item.',
    tags: ['暗黑质感', '微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '强调色', labelEn: 'Accent', type: 'color', defaultValue: '#38bdf8' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 280, min: 150, max: 480, step: 10 },
      { key: 'damping', labelZh: '阻尼系数', labelEn: 'Damping', type: 'range', defaultValue: 24, min: 14, max: 36, step: 1 },
    ],
    html: `
      <div class="ren-wrap">
        <div class="ren-aura"></div>
        <nav class="ren-rail">
          <div class="ren-pill"><i></i><em></em></div>
          <button class="ren-btn is-active" data-i="0" type="button">
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 9.2L10 3.8l6.5 5.4v6.6a1 1 0 01-1 1h-3.8v-4.4H8.3v4.4H4.5a1 1 0 01-1-1V9.2z"/></svg>
            <span>Home</span>
          </button>
          <button class="ren-btn" data-i="1" type="button">
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.65"><rect x="3.5" y="3.5" width="5" height="5" rx="1.2"/><rect x="11.5" y="3.5" width="5" height="5" rx="1.2"/><rect x="3.5" y="11.5" width="5" height="5" rx="1.2"/><rect x="11.5" y="11.5" width="5" height="5" rx="1.2"/></svg>
            <span>Library</span>
          </button>
          <button class="ren-btn" data-i="2" type="button">
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round"><path d="M10 3.5l5.5 6.5L10 16.5 4.5 10 10 3.5z"/></svg>
            <span>Tokens</span>
          </button>
          <button class="ren-btn" data-i="3" type="button">
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round"><line x1="4" y1="6.5" x2="16" y2="6.5"/><line x1="4" y1="13.5" x2="16" y2="13.5"/><circle cx="7.5" cy="6.5" r="1.8" fill="#0d111a"/><circle cx="12.5" cy="13.5" r="1.8" fill="#0d111a"/></svg>
            <span>Settings</span>
          </button>
        </nav>
      </div>
    `,
    css: `
      .ren-wrap {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .ren-aura {
        position: absolute;
        left: 50%;
        top: 0;
        width: 120px;
        height: 82px;
        margin-left: -60px;
        border-radius: 50%;
        background: radial-gradient(ellipse at center, color-mix(in srgb, var(--accent) 42%, transparent) 0%, transparent 72%);
        filter: blur(22px);
        pointer-events: none;
        will-change: transform;
      }
      .ren-rail {
        position: relative;
        padding: 10px 9px;
        border-radius: 19px;
        background: linear-gradient(180deg, #131823 0%, #0a0d14 100%);
        border: 1px solid rgba(255, 255, 255, 0.1);
        box-shadow:
          0 28px 56px -14px rgba(0, 0, 0, 0.85),
          inset 0 1px 0 rgba(255, 255, 255, 0.14);
        display: flex;
        flex-direction: column;
        gap: 6px;
        overflow: hidden;
        will-change: width;
      }
      [data-theme="light"] .ren-rail {
        background: linear-gradient(180deg, #ffffff 0%, #f5f7fb 100%);
        border-color: rgba(15, 23, 42, 0.09);
        box-shadow: 0 22px 44px -14px rgba(15, 23, 42, 0.14), inset 0 1px 0 #ffffff;
      }
      .ren-pill {
        position: absolute;
        left: 9px;
        right: 9px;
        top: 0;
        height: 40px;
        border-radius: 12px;
        background: linear-gradient(95deg, color-mix(in srgb, var(--accent) 46%, #1d4ed8) 0%, color-mix(in srgb, var(--accent) 22%, #0f1b33) 100%);
        border: 1px solid color-mix(in srgb, var(--accent) 62%, rgba(255, 255, 255, 0.3));
        box-shadow:
          0 8px 22px -6px color-mix(in srgb, var(--accent) 55%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.34);
        pointer-events: none;
        will-change: transform;
      }
      .ren-pill i {
        position: absolute;
        left: 3px;
        top: 9px;
        bottom: 9px;
        width: 2.5px;
        border-radius: 99px;
        background: #f0f9ff;
        box-shadow: 0 0 8px #ffffff, 0 0 12px var(--accent);
      }
      .ren-pill em {
        position: absolute;
        right: 10px;
        top: 50%;
        width: 4px;
        height: 4px;
        margin-top: -2px;
        border-radius: 50%;
        background: #e0f2fe;
        box-shadow: 0 0 8px var(--accent);
        will-change: opacity;
      }
      .ren-btn {
        position: relative;
        z-index: 2;
        height: 40px;
        padding: 0 11px;
        border-radius: 12px;
        border: 0;
        background: transparent;
        color: rgba(203, 213, 225, 0.44);
        display: flex;
        align-items: center;
        gap: 12px;
        cursor: pointer;
        font: 500 12.5px/1 inherit;
        white-space: nowrap;
        transition: color 180ms ease, background 180ms ease, transform 150ms cubic-bezier(0.2, 0.8, 0.2, 1);
      }
      [data-theme="light"] .ren-btn { color: #64748b; }
      .ren-btn:not(.is-active):hover {
        color: rgba(241, 245, 249, 0.88);
        background: rgba(255, 255, 255, 0.065);
      }
      [data-theme="light"] .ren-btn:not(.is-active):hover {
        color: #0f172a;
        background: rgba(15, 23, 42, 0.055);
      }
      .ren-btn:active {
        transform: scale(0.97);
      }
      .ren-btn svg { width: 18px; height: 18px; flex-shrink: 0; }
      .ren-btn.is-active { color: #ffffff; }
      .ren-btn span { will-change: transform, opacity; }
    `,
    js: `
      const rail = stage.querySelector('.ren-rail');
      const aura = stage.querySelector('.ren-aura');
      const pill = stage.querySelector('.ren-pill');
      const pillDot = pill.querySelector('em');
      const btns = Array.from(stage.querySelectorAll('.ren-btn'));
      const labels = btns.map((b) => b.querySelector('span'));
      const idle = FORMA.createIdleController(stage, 2200);

      let active = 0;
      let expanded = false;
      const wSpring = new FORMA.Spring(58, { stiffness: 280, damping: 24 });
      const ySpring = new FORMA.Spring(10, { stiffness: 320, damping: 26 });
      const pressSpring = new FORMA.Spring(1, { stiffness: 460, damping: 25 });

      function syncParams() {
        stage.style.setProperty('--accent', String(FORMA.params.accent || '#38bdf8'));
        const k = Number(FORMA.params.stiffness) || 280;
        const d = Number(FORMA.params.damping) || 24;
        wSpring.stiffness = k; wSpring.damping = d;
        ySpring.stiffness = k + 40; ySpring.damping = d;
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
        b.addEventListener('pointerdown', () => {
          idle.markInput();
          if (i === active) pressSpring.set(0.96);
        });
        b.addEventListener('click', () => {
          idle.markInput();
          select(i, false);
          pressSpring.impulse(-1.3);
        });
      });
      window.addEventListener('pointerup', () => pressSpring.set(1));

      syncParams();
      select(0, true);
      FORMA.onUpdate(syncParams);

      let clock = 0;
      FORMA.createLoop(({ dt }) => {
        if (idle.idle) {
          clock += dt;
          const cyc = clock % 4.6;
          if (cyc < 0.78) {
            expanded = false;
            if (active !== 0) select(0, false);
          } else if (cyc < 1.72) {
            expanded = true;
            if (active !== 0) select(0, false);
          } else if (cyc < 2.58) {
            expanded = true;
            if (active !== 1) select(1, false);
          } else if (cyc < 3.45) {
            expanded = true;
            if (active !== 2) select(2, false);
          } else {
            expanded = true;
            if (active !== 3) select(3, false);
          }
        }
        wSpring.set(expanded ? 184 : 58);
        const w = wSpring.step(dt);
        const y = ySpring.step(dt);
        const p = pressSpring.step(dt);
        const t = FORMA.clamp((w - 58) / (184 - 58), 0, 1);
        rail.style.width = w.toFixed(2) + 'px';
        pill.style.transform = 'translate3d(0,' + y.toFixed(2) + 'px,0) scale(' + p.toFixed(4) + ')';
        aura.style.transform = 'translate3d(0,' + (y - 16).toFixed(2) + 'px,0)';
        pillDot.style.opacity = FORMA.smoothstep(0.55, 0.95, t).toFixed(3);
        labels.forEach((sp, i) => {
          const st = FORMA.smoothstep(0.18 + i * 0.06, 0.74 + i * 0.06, t);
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
    summaryZh: '暗黑精密游标卡尺分页仪，指针近邻刻度按高斯钟形发光抬升，上方光学缩略图预览卡随游标阻尼追踪联动。',
    summaryEn: 'Dark optical vernier scale pagination with Gaussian-magnified luminous ticks and a gliding thumbnail preview card.',
    tags: ['暗黑质感', '微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '指针色彩', labelEn: 'Needle Color', type: 'color', defaultValue: '#38bdf8' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 300, min: 160, max: 500, step: 10 },
      { key: 'pages', labelZh: '总页数', labelEn: 'Total Pages', type: 'range', defaultValue: 12, min: 6, max: 18, step: 2 },
    ],
    html: `
      <div class="vp-stage">
        <div class="vp-preview">
          <div class="vp-art">
            <canvas class="vp-canvas" width="320" height="104"></canvas>
          </div>
          <div class="vp-meta mono">
            <span class="vp-idx"><i></i><strong class="vp-cur">03</strong> / <span class="vp-tot">12</span></span>
            <span class="vp-name">CAUSTIC FIELD</span>
          </div>
          <div class="vp-stem"></div>
        </div>
        <div class="vp-ruler">
          <div class="vp-glow"></div>
          <div class="vp-ticks"></div>
        </div>
      </div>
    `,
    css: `
      .vp-stage {
        position: relative;
        width: min(378px, 90vw);
        padding-top: 96px;
        display: flex;
        flex-direction: column;
        align-items: center;
      }
      .vp-preview {
        position: absolute;
        top: 0;
        left: 0;
        width: 174px;
        margin-left: -87px;
        padding: 7px 7px 6px;
        border-radius: 13px;
        background: linear-gradient(180deg, #131926 0%, #0b0f17 100%);
        border: 1px solid rgba(186, 230, 253, 0.16);
        box-shadow:
          0 18px 36px -10px rgba(0, 0, 0, 0.85),
          0 0 24px -8px color-mix(in srgb, var(--accent) 32%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.14);
        pointer-events: none;
        will-change: transform;
      }
      .vp-art {
        height: 48px;
        border-radius: 8px;
        overflow: hidden;
        background: #070a10;
        border: 1px solid rgba(255, 255, 255, 0.06);
      }
      .vp-canvas { width: 100%; height: 100%; display: block; }
      .vp-meta {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 6px 3px 0;
        font-size: 7.5px;
        letter-spacing: 0.08em;
        color: rgba(255, 255, 255, 0.45);
      }
      .vp-idx {
        display: inline-flex;
        align-items: center;
        gap: 4px;
      }
      .vp-idx i {
        width: 4px;
        height: 4px;
        border-radius: 50%;
        background: var(--accent);
        box-shadow: 0 0 6px var(--accent);
      }
      .vp-cur { color: #f8fafc; font-weight: 600; }
      .vp-name { color: rgba(226, 232, 240, 0.72); }
      .vp-stem {
        position: absolute;
        left: 50%;
        bottom: -16px;
        width: 1px;
        height: 16px;
        background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 65%, #ffffff), transparent);
      }
      .vp-ruler {
        position: relative;
        width: 100%;
        height: 48px;
        border-radius: 14px;
        background: linear-gradient(180deg, #121722 0%, #090c12 100%);
        border: 1px solid rgba(255, 255, 255, 0.09);
        box-shadow: 0 22px 44px -12px rgba(0, 0, 0, 0.85), inset 0 1px 0 rgba(255, 255, 255, 0.1);
        padding: 0 16px;
        display: flex;
        align-items: flex-end;
        cursor: ew-resize;
        touch-action: none;
        overflow: hidden;
      }
      .vp-glow {
        position: absolute;
        bottom: -12px;
        left: 0;
        width: 92px;
        height: 44px;
        margin-left: -46px;
        border-radius: 50%;
        background: radial-gradient(ellipse at center, color-mix(in srgb, var(--accent) 52%, transparent) 0%, transparent 72%);
        filter: blur(10px);
        pointer-events: none;
        will-change: transform;
      }
      .vp-ticks {
        position: relative;
        z-index: 2;
        width: 100%;
        height: 100%;
        display: flex;
        align-items: flex-end;
        justify-content: space-between;
        padding-bottom: 9px;
      }
      .vp-tick {
        width: 1.6px;
        height: 9px;
        border-radius: 99px;
        background: rgba(255, 255, 255, 0.14);
        will-change: height, background-color;
      }
    `,
    js: `
      const ruler = stage.querySelector('.vp-ruler');
      const ticksBox = stage.querySelector('.vp-ticks');
      const glow = stage.querySelector('.vp-glow');
      const preview = stage.querySelector('.vp-preview');
      const curEl = stage.querySelector('.vp-cur');
      const totEl = stage.querySelector('.vp-tot');
      const nameEl = stage.querySelector('.vp-name');
      const canvas = stage.querySelector('.vp-canvas');
      const ctx = canvas.getContext('2d');
      const idle = FORMA.createIdleController(stage, 2200);

      const NAMES = [
        'PRISM REFRACT', 'LIQUID SHEEN', 'CAUSTIC FIELD', 'OPTICAL LENSES',
        'FLUTED GLASS', 'SPRING MATRIX', 'PHASE SHIFT', 'DEPTH PLANE',
        'SPECULAR ARC', 'VERNIER SCALE', 'ORBITAL BLOOM', 'FINAL SPEC'
      ];

      let total = 12;
      let page = 2; // 0-indexed -> 03
      let dragging = false;
      const nSpring = new FORMA.Spring(2 / 11, { stiffness: 300, damping: 25 });
      let tickEls = [];

      function hexToRgb(hex) {
        const clean = (hex || '#38bdf8').replace('#', '');
        const n = parseInt(clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean, 16);
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      function buildTicks() {
        total = Math.max(6, Math.round(Number(FORMA.params.pages) || 12));
        page = FORMA.clamp(page, 0, total - 1);
        totEl.textContent = String(total).padStart(2, '0');
        ticksBox.innerHTML = '';
        tickEls = [];
        const count = 37;
        for (let i = 0; i < count; i++) {
          const el = document.createElement('span');
          el.className = 'vp-tick';
          ticksBox.appendChild(el);
          tickEls.push(el);
        }
        setPage(page, false);
      }

      function setPage(idx, snap) {
        page = FORMA.clamp(idx, 0, total - 1);
        const norm = total > 1 ? page / (total - 1) : 0;
        if (snap) nSpring.snap(norm);
        else nSpring.set(norm);
        curEl.textContent = String(page + 1).padStart(2, '0');
        nameEl.textContent = NAMES[page % NAMES.length];
      }

      function drawArt(pg, elapsed) {
        const W = 320, H = 104;
        ctx.clearRect(0, 0, W, H);
        const [r, g, b] = hexToRgb(String(FORMA.params.accent || '#38bdf8'));
        const bg = ctx.createRadialGradient(W * 0.5, H * 0.5, 4, W * 0.5, H * 0.5, 130);
        bg.addColorStop(0, 'rgba(' + r + ',' + g + ',' + b + ',0.24)');
        bg.addColorStop(1, 'rgba(7,10,16,0)');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, W, H);

        const mode = pg % 3;
        if (mode === 0) {
          // Elliptical caustic field
          for (let i = 1; i <= 5; i++) {
            ctx.beginPath();
            ctx.ellipse(W * 0.5, H * 0.5, 22 * i + Math.sin(elapsed * 2 + i) * 4, 8 * i, 0.14, 0, Math.PI * 2);
            ctx.strokeStyle = 'rgba(' + r + ',' + g + ',' + b + ',' + (0.65 - i * 0.1).toFixed(2) + ')';
            ctx.lineWidth = 1.6;
            ctx.stroke();
          }
        } else if (mode === 1) {
          // Concentric optical lenses
          for (let i = 1; i <= 5; i++) {
            ctx.beginPath();
            ctx.arc(W * 0.5, H * 0.5, 8 * i + 2, 0, Math.PI * 2);
            ctx.strokeStyle = 'rgba(' + r + ',' + g + ',' + b + ',' + (0.78 - i * 0.12).toFixed(2) + ')';
            ctx.lineWidth = 1.7;
            ctx.stroke();
          }
          ctx.fillStyle = '#e0f2fe';
          ctx.beginPath();
          ctx.arc(W * 0.5, H * 0.5, 3, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Fluted vertical glass ribs
          for (let i = 0; i < 15; i++) {
            const x = 34 + i * 18;
            const d = Math.abs(i - 7) / 7;
            const alpha = 0.78 * (1 - d * 0.75);
            ctx.fillStyle = 'rgba(' + r + ',' + g + ',' + b + ',' + alpha.toFixed(2) + ')';
            ctx.fillRect(x, 16 + d * 14, 3, H - 32 - d * 28);
          }
        }
      }

      function syncParams() {
        stage.style.setProperty('--accent', String(FORMA.params.accent || '#38bdf8'));
        const k = Number(FORMA.params.stiffness) || 300;
        nSpring.stiffness = k;
        nSpring.damping = Math.round(Math.sqrt(k) * 1.44);
        buildTicks();
      }

      function scrub(clientX) {
        const r = ruler.getBoundingClientRect();
        const pad = 16;
        const norm = FORMA.clamp((clientX - r.left - pad) / (r.width - pad * 2), 0, 1);
        setPage(Math.round(norm * (total - 1)), false);
      }

      ruler.addEventListener('pointerdown', (e) => {
        idle.markInput();
        dragging = true;
        ruler.setPointerCapture(e.pointerId);
        scrub(e.clientX);
      });
      ruler.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        idle.markInput();
        scrub(e.clientX);
      });
      const stopDrag = () => { dragging = false; };
      ruler.addEventListener('pointerup', stopDrag);
      ruler.addEventListener('pointercancel', stopDrag);

      syncParams();
      setPage(2, true);
      FORMA.onUpdate(syncParams);

      let clock = 0.52;
      const seq = [2, 3, 4, 9, 5, 1];
      let seqIdx = 0;
      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle && !dragging) {
          clock += dt;
          if (clock >= 0.88) {
            clock = 0;
            seqIdx = (seqIdx + 1) % seq.length;
            setPage(seq[seqIdx] % total, false);
          }
        }
        const n = FORMA.clamp(nSpring.step(dt), 0, 1);
        const pad = 16;
        const usable = Math.max(10, ruler.clientWidth - pad * 2);
        const cx = pad + n * usable;
        const clampedPrevX = FORMA.clamp(cx, 88, Math.max(88, ruler.clientWidth - 88));

        glow.style.transform = 'translate3d(' + cx.toFixed(2) + 'px,0,0)';
        preview.style.transform = 'translate3d(' + clampedPrevX.toFixed(2) + 'px,0,0)';

        const totalTicks = tickEls.length;
        const activeF = n * (totalTicks - 1);
        for (let i = 0; i < totalTicks; i++) {
          const dist = Math.abs(i - activeF);
          const bell = Math.exp(-(dist * dist) / 5.2);
          const isMajor = i % 3 === 0;
          const h = (isMajor ? 11 : 7) + bell * 19;
          tickEls[i].style.height = h.toFixed(1) + 'px';
          if (bell > 0.78) {
            tickEls[i].style.background = '#f0f9ff';
            tickEls[i].style.boxShadow = '0 0 10px var(--accent)';
          } else if (bell > 0.14) {
            tickEls[i].style.background = 'color-mix(in srgb, var(--accent) ' + Math.round(bell * 100) + '%, rgba(255,255,255,0.16))';
            tickEls[i].style.boxShadow = 'none';
          } else {
            tickEls[i].style.background = 'rgba(255,255,255,' + (isMajor ? '0.18' : '0.1') + ')';
            tickEls[i].style.boxShadow = 'none';
          }
        }
        drawArt(page, elapsed);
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
    summaryZh: '纯白悬浮页码快速跳转胶囊，顶部采用垂直滚轮翻页计数器与左右微调钮，底部配备蓝宝石胶囊滑轨。',
    summaryEn: 'Pure white floating page-jump pill combining a spring-rolling odometer page badge, prev/next steppers, and scrubbable sapphire thumb.',
    tags: ['微交互', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '强调色', labelEn: 'Accent', type: 'color', defaultValue: '#1d74f5' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 320, min: 160, max: 520, step: 10 },
      { key: 'maxPages', labelZh: '总页数', labelEn: 'Page Count', type: 'range', defaultValue: 12, min: 8, max: 48, step: 4 },
    ],
    html: `
      <div class="pjp-pill">
        <div class="pjp-top">
          <button class="pjp-btn" data-dir="-1" type="button" aria-label="Previous Page">‹</button>
          <div class="pjp-counter mono">
            <span class="pjp-cur-badge">
              <span class="pjp-reel">02</span>
            </span>
            <span class="pjp-slash">/</span>
            <span class="pjp-max">12</span>
          </div>
          <button class="pjp-btn" data-dir="1" type="button" aria-label="Next Page">›</button>
        </div>
        <div class="pjp-track">
          <div class="pjp-fill"></div>
          <div class="pjp-thumb"></div>
        </div>
      </div>
    `,
    css: `
      .pjp-pill {
        width: min(312px, 88vw);
        padding: 13px 18px 15px;
        border-radius: 20px;
        background: #ffffff;
        border: 1px solid rgba(15, 23, 42, 0.075);
        box-shadow:
          0 20px 44px -14px rgba(15, 23, 42, 0.13),
          0 4px 12px rgba(15, 23, 42, 0.04),
          inset 0 1px 0 rgba(255, 255, 255, 0.96);
        display: flex;
        flex-direction: column;
        gap: 13px;
        cursor: ew-resize;
        touch-action: none;
      }
      [data-theme="dark"] .pjp-pill {
        background: #141822;
        border-color: rgba(255, 255, 255, 0.1);
        box-shadow: 0 24px 48px -12px rgba(0, 0, 0, 0.8);
      }
      .pjp-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .pjp-btn {
        width: 26px;
        height: 26px;
        border-radius: 50%;
        border: 0;
        background: transparent;
        color: #475569;
        font-size: 16px;
        line-height: 1;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: background 160ms ease, color 160ms ease, transform 140ms ease;
      }
      .pjp-btn:hover, .pjp-btn.is-pulse {
        background: color-mix(in srgb, var(--accent) 12%, transparent);
        color: var(--accent);
      }
      .pjp-btn:active { transform: scale(0.92); }
      .pjp-counter {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-size: 13px;
        color: #94a3b8;
      }
      .pjp-cur-badge {
        position: relative;
        height: 24px;
        min-width: 32px;
        padding: 0 7px;
        border-radius: 7px;
        background: color-mix(in srgb, var(--accent) 10%, #f1f5f9);
        color: #0f172a;
        font-weight: 800;
        overflow: hidden;
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }
      [data-theme="dark"] .pjp-cur-badge {
        background: color-mix(in srgb, var(--accent) 18%, transparent);
        color: #e0f2fe;
      }
      .pjp-reel {
        display: block;
        will-change: transform, opacity;
      }
      .pjp-track {
        position: relative;
        width: 100%;
        height: 4px;
        border-radius: 99px;
        background: rgba(15, 23, 42, 0.08);
      }
      [data-theme="dark"] .pjp-track { background: rgba(255, 255, 255, 0.1); }
      .pjp-fill {
        position: absolute;
        left: 0;
        top: 0;
        bottom: 0;
        border-radius: 99px;
        background: linear-gradient(90deg, color-mix(in srgb, var(--accent) 55%, #7dd3fc), var(--accent));
        will-change: width;
      }
      .pjp-thumb {
        position: absolute;
        top: 50%;
        left: 0;
        width: 30px;
        height: 8px;
        margin-left: -15px;
        margin-top: -4px;
        border-radius: 999px;
        background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 70%, #ffffff) 0%, var(--accent) 100%);
        box-shadow: 0 3px 12px color-mix(in srgb, var(--accent) 68%, transparent);
        will-change: transform;
      }
    `,
    js: `
      const pill = stage.querySelector('.pjp-pill');
      const track = stage.querySelector('.pjp-track');
      const fill = stage.querySelector('.pjp-fill');
      const thumb = stage.querySelector('.pjp-thumb');
      const reel = stage.querySelector('.pjp-reel');
      const maxEl = stage.querySelector('.pjp-max');
      const stepBtns = Array.from(stage.querySelectorAll('.pjp-btn'));
      const idle = FORMA.createIdleController(stage, 2100);

      let maxP = 12;
      let curPage = 2;
      let dragging = false;
      const tSpring = new FORMA.Spring(1 / 11, { stiffness: 320, damping: 26 });
      const rollSpring = new FORMA.Spring(0, { stiffness: 580, damping: 34 });

      function syncParams() {
        stage.style.setProperty('--accent', String(FORMA.params.accent || '#1d74f5'));
        const k = Number(FORMA.params.stiffness) || 320;
        tSpring.stiffness = k;
        tSpring.damping = Math.round(Math.sqrt(k) * 1.44);
        maxP = Math.round(Number(FORMA.params.maxPages) || 12);
        maxEl.textContent = String(maxP).padStart(2, '0');
        curPage = FORMA.clamp(curPage, 1, maxP);
      }

      function goPage(pg, snap) {
        const next = FORMA.clamp(pg, 1, maxP);
        if (next !== curPage) {
          const dir = next > curPage ? 1 : -1;
          curPage = next;
          reel.textContent = String(curPage).padStart(2, '0');
          rollSpring.snap(dir * 7);
          rollSpring.set(0);
          stepBtns.forEach((b) => {
            const match = Number(b.dataset.dir) === dir;
            b.classList.toggle('is-pulse', match);
          });
        }
        const norm = maxP > 1 ? (curPage - 1) / (maxP - 1) : 0;
        if (snap) tSpring.snap(norm);
        else tSpring.set(norm);
      }

      function scrub(clientX) {
        const r = track.getBoundingClientRect();
        const norm = FORMA.clamp((clientX - r.left) / r.width, 0, 1);
        const pg = Math.round(1 + norm * (maxP - 1));
        goPage(pg, false);
        tSpring.set(norm);
      }

      stepBtns.forEach((b) => {
        b.addEventListener('pointerdown', (e) => e.stopPropagation());
        b.addEventListener('click', (e) => {
          e.stopPropagation();
          idle.markInput();
          goPage(curPage + Number(b.dataset.dir), false);
        });
      });

      pill.addEventListener('pointerdown', (e) => {
        idle.markInput();
        dragging = true;
        pill.setPointerCapture(e.pointerId);
        scrub(e.clientX);
      });
      pill.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        idle.markInput();
        scrub(e.clientX);
      });
      const stop = () => { dragging = false; };
      pill.addEventListener('pointerup', stop);
      pill.addEventListener('pointercancel', stop);

      syncParams();
      goPage(2, true);
      FORMA.onUpdate(syncParams);

      let clock = 0;
      const seq = [2, 5, 8, 10, 3];
      let seqIdx = 0;
      FORMA.createLoop(({ dt }) => {
        if (idle.idle && !dragging) {
          clock += dt;
          if (clock >= 0.92) {
            clock = 0;
            seqIdx = (seqIdx + 1) % seq.length;
            goPage(Math.min(maxP, seq[seqIdx]), false);
          }
        }
        const n = FORMA.clamp(tSpring.step(dt), 0, 1);
        const ry = rollSpring.step(dt);
        const trackW = track.clientWidth || 276;
        const px = FORMA.clamp(n * trackW, 15, trackW - 15);
        fill.style.width = px.toFixed(2) + 'px';
        thumb.style.transform = 'translate3d(' + px.toFixed(2) + 'px,0,0) scale(' + (dragging ? 1.08 : 1) + ')';
        reel.style.transform = 'translate3d(0,' + ry.toFixed(2) + 'px,0)';
        reel.style.opacity = FORMA.clamp(1 - Math.abs(ry) / 18, 0.72, 1).toFixed(3);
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
    summaryZh: '极简暗黑悬浮章节锚点胶囊条，高光蓝宝石液态指示胶囊沿 Intro、Optics、Motion、Ship 速度弹性拉伸滑行。',
    summaryEn: 'Ultra-minimal dark floating section anchor pill with a glowing sapphire capsule stretching elastically across tabs.',
    tags: ['暗黑质感', '微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '强调色', labelEn: 'Accent', type: 'color', defaultValue: '#38bdf8' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 280, min: 150, max: 480, step: 10 },
      { key: 'damping', labelZh: '阻尼系数', labelEn: 'Damping', type: 'range', defaultValue: 23, min: 14, max: 36, step: 1 },
    ],
    html: `
      <div class="apb-wrap">
        <div class="apb-glow"></div>
        <div class="apb-bar">
          <div class="apb-active"></div>
          <button class="apb-tab" data-i="0">Intro</button>
          <button class="apb-tab is-active" data-i="1">Optics</button>
          <button class="apb-tab" data-i="2">Motion</button>
          <button class="apb-tab" data-i="3">Ship</button>
        </div>
      </div>
    `,
    css: `
      .apb-wrap {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .apb-glow {
        position: absolute;
        top: 50%;
        left: 0;
        width: 96px;
        height: 54px;
        margin-top: -27px;
        border-radius: 999px;
        background: radial-gradient(ellipse at center, color-mix(in srgb, var(--accent) 44%, transparent) 0%, transparent 72%);
        filter: blur(16px);
        pointer-events: none;
        will-change: transform, width;
      }
      .apb-bar {
        position: relative;
        display: flex;
        align-items: center;
        gap: 4px;
        padding: 6px;
        border-radius: 999px;
        background: linear-gradient(180deg, #141924 0%, #0a0d14 100%);
        border: 1px solid rgba(255, 255, 255, 0.1);
        box-shadow:
          0 24px 52px -14px rgba(0, 0, 0, 0.85),
          inset 0 1px 0 rgba(255, 255, 255, 0.12);
      }
      [data-theme="light"] .apb-bar {
        background: linear-gradient(180deg, #ffffff 0%, #f4f7fb 100%);
        border-color: rgba(15, 23, 42, 0.08);
        box-shadow: 0 20px 42px -14px rgba(15, 23, 42, 0.14), inset 0 1px 0 #ffffff;
      }
      .apb-active {
        position: absolute;
        top: 6px;
        left: 0;
        height: 36px;
        border-radius: 999px;
        background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 48%, #2563eb) 0%, color-mix(in srgb, var(--accent) 26%, #132544) 100%);
        border: 1px solid color-mix(in srgb, var(--accent) 72%, #e0f2fe);
        box-shadow:
          0 6px 20px -4px color-mix(in srgb, var(--accent) 62%, transparent),
          inset 0 1.5px 1px rgba(255, 255, 255, 0.44),
          inset 0 -3px 8px color-mix(in srgb, var(--accent) 32%, transparent);
        pointer-events: none;
        will-change: transform, width;
      }
      .apb-tab {
        position: relative;
        z-index: 2;
        height: 36px;
        padding: 0 22px;
        border: 0;
        border-radius: 999px;
        background: transparent;
        color: rgba(203, 213, 225, 0.44);
        font: 500 12px/1 inherit;
        cursor: pointer;
        transition: color 180ms ease, background 180ms ease, transform 150ms cubic-bezier(0.2, 0.8, 0.2, 1);
      }
      [data-theme="light"] .apb-tab { color: #64748b; }
      .apb-tab:not(.is-active):hover {
        color: rgba(241, 245, 249, 0.86);
        background: rgba(255, 255, 255, 0.065);
      }
      [data-theme="light"] .apb-tab:not(.is-active):hover {
        color: #0f172a;
        background: rgba(15, 23, 42, 0.055);
      }
      .apb-tab:active {
        transform: scale(0.96);
      }
      .apb-tab.is-active {
        color: #ffffff;
        font-weight: 600;
        text-shadow: 0 1px 3px rgba(0, 20, 60, 0.4);
      }
    `,
    js: `
      const tabs = Array.from(stage.querySelectorAll('.apb-tab'));
      const activePill = stage.querySelector('.apb-active');
      const glow = stage.querySelector('.apb-glow');
      const idle = FORMA.createIdleController(stage, 2200);

      let active = 0;
      const xSpring = new FORMA.Spring(6, { stiffness: 280, damping: 23 });
      const wSpring = new FORMA.Spring(70, { stiffness: 280, damping: 23 });
      const pressSpring = new FORMA.Spring(1, { stiffness: 460, damping: 25 });

      function syncParams() {
        stage.style.setProperty('--accent', String(FORMA.params.accent || '#38bdf8'));
        const k = Number(FORMA.params.stiffness) || 280;
        const d = Number(FORMA.params.damping) || 23;
        xSpring.stiffness = k; xSpring.damping = d;
        wSpring.stiffness = k; wSpring.damping = d;
      }

      function select(idx, snap) {
        active = idx;
        const el = tabs[idx];
        if (snap) { xSpring.snap(el.offsetLeft); wSpring.snap(el.offsetWidth); }
        else { xSpring.set(el.offsetLeft); wSpring.set(el.offsetWidth); }
        tabs.forEach((t, i) => t.classList.toggle('is-active', i === idx));
      }

      tabs.forEach((t, i) => {
        t.addEventListener('pointerdown', () => {
          idle.markInput();
          if (i === active) pressSpring.set(0.95);
        });
        t.addEventListener('click', () => {
          idle.markInput();
          select(i, false);
          pressSpring.impulse(-1.4);
        });
      });
      window.addEventListener('pointerup', () => pressSpring.set(1));

      syncParams();
      select(0, true);
      select(1, false);
      FORMA.onUpdate(syncParams);

      let clock = 0;
      FORMA.createLoop(({ dt }) => {
        if (idle.idle) {
          clock += dt;
          if (clock >= 1.05) {
            clock = 0;
            select((active + 1) % tabs.length, false);
          }
        }
        const x = xSpring.step(dt);
        const w = wSpring.step(dt);
        const p = pressSpring.step(dt);
        const vel = Math.abs(xSpring.velocity);
        const extraW = Math.min(vel * 0.052, 34);
        const drawW = w + extraW;
        const drawX = x - extraW * 0.5;
        activePill.style.width = drawW.toFixed(2) + 'px';
        activePill.style.transform = 'translate3d(' + drawX.toFixed(2) + 'px,0,0) scale(' + p.toFixed(4) + ')';
        glow.style.width = (drawW + 24).toFixed(2) + 'px';
        glow.style.transform = 'translate3d(' + (drawX - 12).toFixed(2) + 'px,0,0)';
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
    summaryZh: '极简纯白层级目录卡片，左侧连续折线 SVG 导轨随嵌套标题平滑缩进，发光天蓝高亮段沿折轨顺滑游走。',
    summaryEn: 'Minimalist white hierarchical TOC card with a bent SVG indent rail along which a glowing sapphire segment glides smoothly.',
    tags: ['微交互', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '指示条色彩', labelEn: 'Rail Accent', type: 'color', defaultValue: '#38bdf8' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 280, min: 160, max: 480, step: 10 },
      { key: 'damping', labelZh: '阻尼系数', labelEn: 'Damping', type: 'range', defaultValue: 24, min: 14, max: 36, step: 1 },
    ],
    html: `
      <div class="sst-card">
        <div class="sst-list">
          <svg class="sst-svg" viewBox="0 0 28 170" preserveAspectRatio="none">
            <path class="sst-track" d="M 5 8 L 5 54 Q 5 64 13 68 L 17 70 Q 19 72 19 78 L 19 124 Q 19 130 13 134 L 7 137 Q 5 139 5 144 L 5 162" />
            <path class="sst-active-path" d="M 5 8 L 5 54 Q 5 64 13 68 L 17 70 Q 19 72 19 78 L 19 124 Q 19 130 13 134 L 7 137 Q 5 139 5 144 L 5 162" />
          </svg>
          <div class="sst-wash"><i></i></div>
          <button class="sst-item" data-i="0">Introduction</button>
          <button class="sst-item is-active" data-i="1">Color Spec</button>
          <button class="sst-item sst-sub" data-i="2">Cold-Blue</button>
          <button class="sst-item sst-sub" data-i="3">Contrast</button>
          <button class="sst-item" data-i="4">Export</button>
        </div>
      </div>
    `,
    css: `
      .sst-card {
        width: 244px;
        padding: 18px 16px;
        border-radius: 20px;
        background: #ffffff;
        border: 1px solid rgba(15, 23, 42, 0.075);
        box-shadow: 0 22px 46px -16px rgba(15, 23, 42, 0.13), 0 4px 12px rgba(15, 23, 42, 0.04);
      }
      [data-theme="dark"] .sst-card {
        background: #141822;
        border-color: rgba(255, 255, 255, 0.1);
        box-shadow: 0 24px 50px -12px rgba(0, 0, 0, 0.8);
      }
      .sst-list {
        position: relative;
        height: 170px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
      }
      .sst-svg {
        position: absolute;
        left: 0;
        top: 0;
        width: 28px;
        height: 170px;
        overflow: visible;
        pointer-events: none;
        z-index: 3;
      }
      .sst-track {
        fill: none;
        stroke: rgba(15, 23, 42, 0.11);
        stroke-width: 1.4;
        stroke-linecap: round;
      }
      [data-theme="dark"] .sst-track { stroke: rgba(255, 255, 255, 0.14); }
      .sst-active-path {
        fill: none;
        stroke: var(--accent);
        stroke-width: 3;
        stroke-linecap: round;
        filter: drop-shadow(0 0 6px color-mix(in srgb, var(--accent) 78%, transparent));
      }
      .sst-wash {
        position: absolute;
        left: 6px;
        right: 0;
        top: 0;
        height: 30px;
        border-radius: 9px;
        background: linear-gradient(90deg, color-mix(in srgb, var(--accent) 16%, transparent) 0%, color-mix(in srgb, var(--accent) 4%, transparent) 80%, transparent 100%);
        pointer-events: none;
        will-change: transform;
      }
      .sst-wash i {
        position: absolute;
        right: 8px;
        top: 50%;
        width: 4px;
        height: 4px;
        margin-top: -2px;
        border-radius: 50%;
        background: var(--accent);
      }
      .sst-item {
        position: relative;
        z-index: 2;
        height: 30px;
        border: 0;
        background: transparent;
        text-align: left;
        padding: 0 18px 0 22px;
        border-radius: 9px;
        font: 500 12px/1 inherit;
        color: #64748b;
        cursor: pointer;
        transition: color 180ms ease, background 180ms ease, transform 150ms cubic-bezier(0.2, 0.8, 0.2, 1);
      }
      .sst-item:not(.is-active):hover {
        color: #1e293b;
        background: rgba(15, 23, 42, 0.045);
      }
      [data-theme="dark"] .sst-item:not(.is-active):hover {
        color: #e2e8f0;
        background: rgba(255, 255, 255, 0.06);
      }
      .sst-item:active {
        transform: scale(0.975);
      }
      .sst-item.sst-sub {
        padding-left: 34px;
        font-size: 11.5px;
        font-weight: 400;
      }
      .sst-item.is-active {
        color: color-mix(in srgb, var(--accent) 72%, #0369a1);
        font-weight: 600;
      }
      [data-theme="dark"] .sst-item.is-active { color: #e0f2fe; }
    `,
    js: `
      const items = Array.from(stage.querySelectorAll('.sst-item'));
      const activePath = stage.querySelector('.sst-active-path');
      const wash = stage.querySelector('.sst-wash');
      const idle = FORMA.createIdleController(stage, 2100);

      const totalLen = activePath.getTotalLength ? activePath.getTotalLength() : 180;
      const SEG_LEN = 22;
      const STOPS = [0.04, 0.24, 0.49, 0.72, 0.94];

      let active = 1;
      const sSpring = new FORMA.Spring(STOPS[1], { stiffness: 280, damping: 24 });
      const ySpring = new FORMA.Spring(35, { stiffness: 280, damping: 24 });
      const pressSpring = new FORMA.Spring(1, { stiffness: 460, damping: 25 });

      function syncParams() {
        stage.style.setProperty('--accent', String(FORMA.params.accent || '#38bdf8'));
        const k = Number(FORMA.params.stiffness) || 280;
        const d = Number(FORMA.params.damping) || 24;
        sSpring.stiffness = k; sSpring.damping = d;
        ySpring.stiffness = k; ySpring.damping = d;
      }

      function select(idx, snap) {
        active = idx;
        const el = items[idx];
        const targetStop = STOPS[idx];
        const targetY = el.offsetTop;
        if (snap) { sSpring.snap(targetStop); ySpring.snap(targetY); }
        else { sSpring.set(targetStop); ySpring.set(targetY); }
        items.forEach((it, i) => it.classList.toggle('is-active', i === idx));
      }

      items.forEach((it, i) => {
        it.addEventListener('pointerdown', () => {
          idle.markInput();
          if (i === active) pressSpring.set(0.97);
        });
        it.addEventListener('click', () => {
          idle.markInput();
          select(i, false);
          pressSpring.impulse(-1.1);
        });
      });
      window.addEventListener('pointerup', () => pressSpring.set(1));

      activePath.setAttribute('stroke-dasharray', SEG_LEN + ' ' + (totalLen + 40));
      syncParams();
      select(1, true);
      FORMA.onUpdate(syncParams);

      let clock = 0;
      FORMA.createLoop(({ dt }) => {
        if (idle.idle) {
          clock += dt;
          if (clock >= 0.96) {
            clock = 0;
            select((active + 1) % items.length, false);
          }
        }
        const s = FORMA.clamp(sSpring.step(dt), 0, 1);
        const y = ySpring.step(dt);
        const p = pressSpring.step(dt);
        const offset = -(s * (totalLen - SEG_LEN));
        activePath.setAttribute('stroke-dashoffset', offset.toFixed(2));
        wash.style.transform = 'translate3d(0,' + y.toFixed(2) + 'px,0) scale(' + p.toFixed(4) + ')';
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
    summaryZh: '底部锚定式章节胶囊，点击后向上阻尼展开带章节时长、蓝光高亮行与进度计数的悬浮目录抽屉。',
    summaryEn: 'Bottom-anchored chapter pill unfolding upward with spring continuity into a timed outline drawer with active sapphire highlight.',
    tags: ['微交互', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '强调色', labelEn: 'Accent', type: 'color', defaultValue: '#38bdf8' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 260, min: 150, max: 460, step: 10 },
      { key: 'damping', labelZh: '阻尼系数', labelEn: 'Damping', type: 'range', defaultValue: 23, min: 14, max: 36, step: 1 },
    ],
    html: `
      <div class="tdp-stage">
        <div class="tdp-box">
          <div class="tdp-drawer">
            <div class="tdp-dhead mono">
              <span>CONTENTS</span>
              <span class="tdp-cnt">02 / 04</span>
            </div>
            <div class="tdp-list">
              <button class="tdp-row" data-i="0" data-num="01" data-title="Core Principles">
                <span class="tdp-num mono">01</span>
                <span class="tdp-ttl">Core Principles</span>
                <span class="tdp-dur mono">01:20</span>
              </button>
              <button class="tdp-row is-active" data-i="1" data-num="02" data-title="Motion Curves">
                <span class="tdp-num mono">02</span>
                <span class="tdp-ttl">Motion Curves</span>
                <span class="tdp-dur mono">02:45</span>
              </button>
              <button class="tdp-row" data-i="2" data-num="03" data-title="Spring Physics">
                <span class="tdp-num mono">03</span>
                <span class="tdp-ttl">Spring Physics</span>
                <span class="tdp-dur mono">04:10</span>
              </button>
              <button class="tdp-row" data-i="3" data-num="04" data-title="Micro-Interactions">
                <span class="tdp-num mono">04</span>
                <span class="tdp-ttl">Micro-Interactions</span>
                <span class="tdp-dur mono">05:30</span>
              </button>
            </div>
          </div>
          <button class="tdp-foot" type="button">
            <span class="tdp-dot"></span>
            <span class="tdp-fnum mono">02</span>
            <span class="tdp-fsep">·</span>
            <span class="tdp-fcur">Motion Curves</span>
            <svg class="tdp-chev" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="5.5 7 9 10.5 12.5 7"/></svg>
          </button>
        </div>
      </div>
    `,
    css: `
      .tdp-stage {
        height: 256px;
        display: flex;
        align-items: flex-end;
        justify-content: center;
        padding-bottom: 18px;
      }
      .tdp-box {
        width: min(296px, 88vw);
        overflow: hidden;
        border-radius: 18px;
        background: #ffffff;
        border: 1px solid rgba(15, 23, 42, 0.08);
        box-shadow:
          0 22px 46px -14px rgba(15, 23, 42, 0.14),
          0 4px 12px rgba(15, 23, 42, 0.04);
        display: flex;
        flex-direction: column;
        justify-content: flex-end;
        will-change: height;
      }
      [data-theme="dark"] .tdp-box {
        background: #141822;
        border-color: rgba(255, 255, 255, 0.1);
        box-shadow: 0 24px 52px -12px rgba(0, 0, 0, 0.85);
      }
      .tdp-drawer {
        padding: 12px 12px 6px;
        will-change: opacity, transform;
      }
      .tdp-dhead {
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: 8.5px;
        letter-spacing: 0.1em;
        color: var(--ink-3);
        padding: 0 6px 8px;
      }
      .tdp-cnt { color: color-mix(in srgb, var(--accent) 85%, #0284c7); font-weight: 600; }
      .tdp-list {
        display: flex;
        flex-direction: column;
        gap: 3px;
      }
      .tdp-row {
        position: relative;
        height: 34px;
        padding: 0 12px 0 11px;
        border-radius: 10px;
        border: 0;
        background: transparent;
        color: #64748b;
        display: flex;
        align-items: center;
        gap: 10px;
        font: 500 12px/1 inherit;
        cursor: pointer;
        white-space: nowrap;
        transition: background 160ms ease, color 160ms ease;
      }
      .tdp-row:hover { background: rgba(15, 23, 42, 0.035); }
      .tdp-num { font-size: 10px; color: #94a3b8; }
      .tdp-ttl { flex: 1; text-align: left; }
      .tdp-dur { font-size: 10px; color: #94a3b8; }
      .tdp-row.is-active {
        background: color-mix(in srgb, var(--accent) 12%, #f0f9ff);
        color: var(--ink);
        font-weight: 600;
      }
      [data-theme="dark"] .tdp-row.is-active { background: color-mix(in srgb, var(--accent) 16%, transparent); }
      .tdp-row.is-active::before {
        content: "";
        position: absolute;
        left: 0;
        top: 7px;
        bottom: 7px;
        width: 2.5px;
        border-radius: 99px;
        background: var(--accent);
      }
      .tdp-row.is-active .tdp-num,
      .tdp-row.is-active .tdp-dur {
        color: color-mix(in srgb, var(--accent) 85%, #0284c7);
      }
      .tdp-row.is-active::after {
        content: "";
        width: 4px;
        height: 4px;
        border-radius: 50%;
        background: var(--accent);
        margin-left: -2px;
      }
      .tdp-foot {
        width: 100%;
        height: 44px;
        padding: 0 14px;
        border: 0;
        border-top: 1px solid rgba(15, 23, 42, 0.06);
        background: #ffffff;
        color: var(--ink);
        display: flex;
        align-items: center;
        gap: 7px;
        cursor: pointer;
        font: 600 12px/1 inherit;
        flex-shrink: 0;
      }
      [data-theme="dark"] .tdp-foot { background: #141822; border-color: rgba(255, 255, 255, 0.07); }
      .tdp-dot {
        width: 5.5px;
        height: 5.5px;
        border-radius: 50%;
        background: var(--accent);
        box-shadow: 0 0 8px color-mix(in srgb, var(--accent) 75%, transparent);
      }
      .tdp-fnum { font-size: 10.5px; color: color-mix(in srgb, var(--accent) 85%, #0284c7); }
      .tdp-fsep { color: #cbd5e1; }
      .tdp-fcur { flex: 1; text-align: left; }
      .tdp-chev { width: 15px; height: 15px; color: #94a3b8; will-change: transform; }
    `,
    js: `
      const box = stage.querySelector('.tdp-box');
      const drawer = stage.querySelector('.tdp-drawer');
      const foot = stage.querySelector('.tdp-foot');
      const cntEl = stage.querySelector('.tdp-cnt');
      const fnumEl = stage.querySelector('.tdp-fnum');
      const fcurEl = stage.querySelector('.tdp-fcur');
      const chev = stage.querySelector('.tdp-chev');
      const rows = Array.from(stage.querySelectorAll('.tdp-row'));
      const idle = FORMA.createIdleController(stage, 2300);

      let isOpen = true;
      let active = 1;
      const openSpring = new FORMA.Spring(0.32, { stiffness: 260, damping: 23 });

      function syncParams() {
        stage.style.setProperty('--accent', String(FORMA.params.accent || '#38bdf8'));
        openSpring.stiffness = Number(FORMA.params.stiffness) || 260;
        openSpring.damping = Number(FORMA.params.damping) || 23;
      }

      function selectChapter(idx) {
        active = idx;
        const row = rows[idx];
        const num = row.dataset.num || '01';
        const ttl = row.dataset.title || '';
        cntEl.textContent = num + ' / 04';
        fnumEl.textContent = num;
        fcurEl.textContent = ttl;
        rows.forEach((r, i) => r.classList.toggle('is-active', i === idx));
      }

      foot.addEventListener('click', () => {
        idle.markInput();
        isOpen = !isOpen;
        openSpring.set(isOpen ? 1 : 0);
      });

      rows.forEach((r, i) => {
        r.addEventListener('click', () => {
          idle.markInput();
          selectChapter(i);
        });
      });

      syncParams();
      selectChapter(1);
      openSpring.set(1);
      FORMA.onUpdate(syncParams);

      let clock = 0;
      FORMA.createLoop(({ dt }) => {
        if (idle.idle) {
          clock += dt;
          const cyc = clock % 4.4;
          if (cyc < 2.35) {
            isOpen = true;
            openSpring.set(1);
            if (active !== 1) selectChapter(1);
          } else if (cyc < 3.55) {
            isOpen = true;
            openSpring.set(1);
            if (active !== 2) selectChapter(2);
          } else {
            isOpen = false;
            openSpring.set(0);
          }
        }
        const t = FORMA.clamp(openSpring.step(dt), -0.02, 1.06);
        const tc = FORMA.clamp(t, 0, 1);
        const h = FORMA.lerp(44, 224, t);
        box.style.height = Math.max(44, h).toFixed(2) + 'px';
        drawer.style.opacity = FORMA.smoothstep(0.15, 0.85, tc).toFixed(3);
        chev.style.transform = 'rotate(' + ((1 - tc) * -90).toFixed(1) + 'deg)';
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
    summaryZh: '暗黑悬浮金属环形阅读进度回顶按钮，外圈天蓝发光进度弧携白炽彗星端点推进，触顶点击即刻弹性向上发射复位。',
    summaryEn: 'Dark floating circular back-to-top dial with a luminous sapphire progress arc, comet tip, and spring upward launch reset.',
    tags: ['暗黑质感', '微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '进度环色彩', labelEn: 'Ring Accent', type: 'color', defaultValue: '#38bdf8' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 300, min: 160, max: 480, step: 10 },
      { key: 'damping', labelZh: '阻尼系数', labelEn: 'Damping', type: 'range', defaultValue: 22, min: 12, max: 34, step: 1 },
    ],
    html: `
      <div class="fbt-stage">
        <div class="fbt-aura"></div>
        <button class="fbt-btn" type="button" aria-label="Back to top">
          <svg class="fbt-svg" viewBox="0 0 120 120">
            <defs>
              <linearGradient id="fbtArcG" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#1d74f5"/>
                <stop offset="60%" stop-color="var(--accent)"/>
                <stop offset="100%" stop-color="#e0f2fe"/>
              </linearGradient>
            </defs>
            <circle cx="60" cy="60" r="54" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="1"/>
            <circle cx="60" cy="60" r="46" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="4.0"/>
            <circle class="fbt-arc" cx="60" cy="60" r="46" fill="none" stroke="url(#fbtArcG)" stroke-width="4.4" stroke-linecap="round" stroke-dasharray="289.03" stroke-dashoffset="289.03" transform="rotate(-90 60 60)"/>
            <circle class="fbt-tip" cx="60" cy="14" r="4.2" fill="#ffffff"/>
          </svg>
          <div class="fbt-core">
            <svg class="fbt-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="18" x2="12" y2="6"/><polyline points="6.5 11.5 12 6 17.5 11.5"/></svg>
            <span class="fbt-pct mono">0%</span>
          </div>
        </button>
      </div>
    `,
    css: `
      .fbt-stage {
        position: relative;
        width: 230px;
        height: 230px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .fbt-aura {
        position: absolute;
        width: 206px;
        height: 206px;
        border-radius: 50%;
        background: radial-gradient(circle, color-mix(in srgb, var(--accent) 50%, #1d74f5) 0%, transparent 70%);
        filter: blur(28px);
        opacity: 0.56;
        pointer-events: none;
        will-change: opacity, transform;
      }
      .fbt-btn {
        position: relative;
        width: 164px;
        height: 164px;
        border-radius: 50%;
        border: 1px solid rgba(255, 255, 255, 0.11);
        background: radial-gradient(circle at 50% 26%, #1a2130 0%, #0b0f17 74%, #07090f 100%);
        box-shadow:
          0 26px 56px -12px rgba(0, 0, 0, 0.92),
          inset 0 1.5px 0 rgba(255, 255, 255, 0.16);
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #f8fafc;
        will-change: transform;
      }
      [data-theme="light"] .fbt-btn {
        background: radial-gradient(circle at 50% 26%, #ffffff 0%, #f1f5f9 100%);
        border-color: rgba(15, 23, 42, 0.1);
        color: #0f172a;
        box-shadow: 0 20px 42px -12px rgba(15, 23, 42, 0.16), inset 0 1px 0 #ffffff;
      }
      .fbt-svg {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        overflow: visible;
      }
      .fbt-arc {
        filter: drop-shadow(0 0 7px color-mix(in srgb, var(--accent) 80%, transparent));
      }
      .fbt-tip {
        filter: drop-shadow(0 0 6px #ffffff) drop-shadow(0 0 12px var(--accent));
      }
      .fbt-core {
        position: relative;
        z-index: 2;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 6px;
      }
      .fbt-arrow {
        width: 26px;
        height: 26px;
        will-change: transform;
      }
      .fbt-pct {
        font-size: 11.5px;
        font-weight: 600;
        letter-spacing: 0.04em;
        color: rgba(226, 232, 240, 0.78);
      }
      [data-theme="light"] .fbt-pct { color: #64748b; }
    `,
    js: `
      const btn = stage.querySelector('.fbt-btn');
      const aura = stage.querySelector('.fbt-aura');
      const arc = stage.querySelector('.fbt-arc');
      const tip = stage.querySelector('.fbt-tip');
      const pctEl = stage.querySelector('.fbt-pct');
      const arrow = stage.querySelector('.fbt-arrow');
      const idle = FORMA.createIdleController(stage, 2100);

      const R = 46;
      const CIRC = 2 * Math.PI * R;
      let progress = 0.05;
      const scrollSpring = new FORMA.Spring(0.05, { stiffness: 160, damping: 22 });
      const launchSpring = new FORMA.Spring(0, { stiffness: 300, damping: 22 });

      function syncParams() {
        stage.style.setProperty('--accent', String(FORMA.params.accent || '#38bdf8'));
        const k = Number(FORMA.params.stiffness) || 300;
        const d = Number(FORMA.params.damping) || 22;
        launchSpring.stiffness = k;
        launchSpring.damping = d;
      }

      function launchToTop() {
        progress = 0.04;
        scrollSpring.set(0.04);
        launchSpring.impulse(-16);
      }

      btn.addEventListener('click', () => { idle.markInput(); launchToTop(); });
      stage.addEventListener('wheel', (e) => {
        idle.markInput();
        progress = FORMA.clamp(progress + e.deltaY * 0.002, 0, 1);
        scrollSpring.set(progress);
      }, { passive: true });

      syncParams();
      FORMA.onUpdate(syncParams);

      let holdFull = 0;
      FORMA.createLoop(({ dt }) => {
        if (idle.idle) {
          if (holdFull > 0) {
            holdFull -= dt;
            if (holdFull <= 0) launchToTop();
          } else {
            progress += dt * 0.44;
            if (progress >= 1) {
              progress = 1;
              scrollSpring.set(1);
              holdFull = 1.05;
            } else {
              scrollSpring.set(progress);
            }
          }
        }
        const p = FORMA.clamp(scrollSpring.step(dt), 0, 1);
        const ly = launchSpring.step(dt);

        arc.setAttribute('stroke-dashoffset', (CIRC * (1 - p)).toFixed(2));
        const ang = (p * 360 - 90) * Math.PI / 180;
        const tx = 60 + Math.cos(ang) * R;
        const ty = 60 + Math.sin(ang) * R;
        tip.setAttribute('cx', tx.toFixed(2));
        tip.setAttribute('cy', ty.toFixed(2));
        tip.style.opacity = p > 0.02 ? '1' : '0';

        pctEl.textContent = Math.round(p * 100) + '%';
        arrow.style.transform = 'translate3d(0,' + (ly * 1.1).toFixed(2) + 'px,0)';
        btn.style.transform = 'translate3d(0,' + (ly * 0.45).toFixed(2) + 'px,0) scale(' + (1 + Math.max(0, -ly) * 0.004).toFixed(4) + ')';
        aura.style.opacity = (0.28 + p * 0.62).toFixed(3);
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
    summaryZh: '极简纯白方形故事画报卡，顶部四段蓝宝石进度条自动推进，切换轨道圆弧、双生正弦波、等距点阵与旋转晶格四重动态几何。',
    summaryEn: 'Pure white square gallery story card with a four-segment sapphire progress bar cycling through four live kinetic geometric sculptures.',
    tags: ['卡片', '微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '高亮主色', labelEn: 'Highlight', type: 'color', defaultValue: '#1d74f5' },
      { key: 'stepSec', labelZh: '单段时长', labelEn: 'Step Duration', type: 'range', defaultValue: 1.15, min: 0.8, max: 4, step: 0.05, unit: 's' },
      { key: 'stiffness', labelZh: '切换刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 290, min: 150, max: 460, step: 10 },
    ],
    html: `
      <div class="spd2-card">
        <div class="spd2-segs">
          <button class="spd2-seg" data-i="0" type="button" aria-label="Story 1"><i></i></button>
          <button class="spd2-seg" data-i="1" type="button" aria-label="Story 2"><i></i></button>
          <button class="spd2-seg" data-i="2" type="button" aria-label="Story 3"><i></i></button>
          <button class="spd2-seg" data-i="3" type="button" aria-label="Story 4"><i></i></button>
        </div>
        <div class="spd2-visual">
          <canvas class="spd2-canvas"></canvas>
        </div>
      </div>
    `,
    css: `
      .spd2-card {
        position: relative;
        width: 224px;
        height: 224px;
        padding: 14px 16px 16px;
        border-radius: 26px;
        overflow: hidden;
        background: #ffffff;
        border: 1px solid rgba(15, 23, 42, 0.07);
        box-shadow:
          0 26px 54px -16px rgba(15, 23, 42, 0.14),
          0 4px 12px rgba(15, 23, 42, 0.04);
        display: flex;
        flex-direction: column;
        cursor: pointer;
      }
      [data-theme="dark"] .spd2-card {
        background: #131722;
        border-color: rgba(255, 255, 255, 0.1);
        box-shadow: 0 28px 56px -12px rgba(0, 0, 0, 0.84);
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
        height: 3.2px;
        border-radius: 99px;
        background: rgba(15, 23, 42, 0.09);
        overflow: hidden;
      }
      [data-theme="dark"] .spd2-seg i { background: rgba(255, 255, 255, 0.14); }
      .spd2-seg i::after {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: 99px;
        background: linear-gradient(90deg, var(--accent), color-mix(in srgb, var(--accent) 52%, #7dd3fc));
        transform-origin: left center;
        transform: scaleX(var(--p, 0));
      }
      .spd2-visual {
        flex: 1;
        display: flex;
        align-items: center;
        justify-content: center;
        will-change: transform, opacity;
      }
      .spd2-canvas {
        width: 184px;
        height: 168px;
        display: block;
      }
    `,
    js: `
      const card = stage.querySelector('.spd2-card');
      const segs = Array.from(stage.querySelectorAll('.spd2-seg'));
      const segBars = segs.map((s) => s.querySelector('i'));
      const visual = stage.querySelector('.spd2-visual');
      const canvas = stage.querySelector('.spd2-canvas');
      const ctx = canvas.getContext('2d');
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = 184, H = 168;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.scale(dpr, dpr);

      const idle = FORMA.createIdleController(stage, 2600);
      let idx = 0;
      let segProgress = 0.2;
      const enterSpring = new FORMA.Spring(1, { stiffness: 290, damping: 24 });

      function hexToRgb(hex) {
        const clean = (hex || '#1d74f5').replace('#', '');
        const n = parseInt(clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean, 16);
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      function syncParams() {
        stage.style.setProperty('--accent', String(FORMA.params.accent || '#1d74f5'));
        const k = Number(FORMA.params.stiffness) || 290;
        enterSpring.stiffness = k;
        enterSpring.damping = Math.round(Math.sqrt(k) * 1.42);
      }

      function goSlide(next) {
        idx = (next + 4) % 4;
        segProgress = 0;
        enterSpring.snap(0.25);
        enterSpring.set(1);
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

      function drawSlide(slideIdx, t) {
        ctx.clearRect(0, 0, W, H);
        const cx = W * 0.5, cy = H * 0.5;
        const [r, g, b] = hexToRgb(String(FORMA.params.accent || '#1d74f5'));
        const isDark = FORMA.theme === 'dark';
        const ink = isDark ? 'rgba(241,245,249,0.9)' : 'rgba(15,23,42,0.88)';

        // Subtle halo
        const halo = ctx.createRadialGradient(cx, cy, 4, cx, cy, 62);
        halo.addColorStop(0, 'rgba(' + r + ',' + g + ',' + b + ',0.14)');
        halo.addColorStop(1, 'rgba(' + r + ',' + g + ',' + b + ',0)');
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(cx, cy, 62, 0, Math.PI * 2);
        ctx.fill();

        if (slideIdx === 0) {
          // Concentric orbital arcs + center nucleus
          [44, 30, 17].forEach((rad, k) => {
            ctx.beginPath();
            ctx.arc(cx, cy, rad, 0, Math.PI * 2);
            ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.07)';
            ctx.lineWidth = 1;
            ctx.stroke();

            const a0 = t * (k % 2 === 0 ? 1.4 : -1.9) + k * 1.6;
            ctx.beginPath();
            ctx.arc(cx, cy, rad, a0, a0 + 1.85);
            ctx.strokeStyle = 'rgba(' + r + ',' + g + ',' + b + ',' + (0.95 - k * 0.16).toFixed(2) + ')';
            ctx.lineWidth = 2.1 - k * 0.25;
            ctx.lineCap = 'round';
            ctx.stroke();

            const dx = cx + Math.cos(a0 + 1.85) * rad;
            const dy = cy + Math.sin(a0 + 1.85) * rad;
            ctx.fillStyle = 'rgb(' + r + ',' + g + ',' + b + ')';
            ctx.beginPath();
            ctx.arc(dx, dy, 2.3, 0, Math.PI * 2);
            ctx.fill();
          });
          ctx.fillStyle = ink;
          ctx.beginPath();
          ctx.arc(cx, cy, 3.6, 0, Math.PI * 2);
          ctx.fill();
        } else if (slideIdx === 1) {
          // Twin interlaced sine waves
          for (let w = 0; w < 2; w++) {
            ctx.beginPath();
            for (let x = 22; x <= W - 22; x += 2) {
              const u = (x - 22) / (W - 44);
              const env = Math.sin(u * Math.PI);
              const y = cy + Math.sin(u * Math.PI * 2.6 + t * 2.8 + w * 1.1) * 20 * env;
              if (x === 22) ctx.moveTo(x, y);
              else ctx.lineTo(x, y);
            }
            ctx.strokeStyle = w === 0 ? 'rgba(' + r + ',' + g + ',' + b + ',0.95)' : 'rgba(' + r + ',' + g + ',' + b + ',0.38)';
            ctx.lineWidth = w === 0 ? 2.2 : 1.5;
            ctx.lineCap = 'round';
            ctx.stroke();
          }
          const nx = 22 + ((t * 0.35) % 1) * (W - 44);
          const nu = (nx - 22) / (W - 44);
          const ny = cy + Math.sin(nu * Math.PI * 2.6 + t * 2.8) * 20 * Math.sin(nu * Math.PI);
          ctx.fillStyle = '#ffffff';
          ctx.strokeStyle = 'rgb(' + r + ',' + g + ',' + b + ')';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(nx, ny, 3.4, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        } else if (slideIdx === 2) {
          // 5x5 isometric diamond particle lattice
          for (let ix = -2; ix <= 2; ix++) {
            for (let iz = -2; iz <= 2; iz++) {
              const wave = Math.sin(t * 2.6 + ix * 0.7 + iz * 0.7) * 6;
              const px = cx + (ix - iz) * 14;
              const py = cy + (ix + iz) * 7.5 - wave;
              const dist = Math.hypot(ix, iz);
              const rad = Math.max(1.3, 3.1 - dist * 0.52);
              const alpha = Math.max(0.22, 0.96 - dist * 0.22);
              ctx.fillStyle = 'rgba(' + r + ',' + g + ',' + b + ',' + alpha.toFixed(2) + ')';
              ctx.beginPath();
              ctx.arc(px, py, rad, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        } else {
          // Rotating 3D wireframe octahedron crystal
          const pts = [[0, -1, 0], [0, 1, 0], [1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1]];
          const edges = [[0,2],[0,3],[0,4],[0,5],[1,2],[1,3],[1,4],[1,5],[2,4],[4,3],[3,5],[5,2]];
          const ay = t * 1.4, ax = 0.42;
          const proj = pts.map(([x, y, z]) => {
            const x1 = x * Math.cos(ay) - z * Math.sin(ay);
            const z1 = x * Math.sin(ay) + z * Math.cos(ay);
            const y2 = y * Math.cos(ax) - z1 * Math.sin(ax);
            return [cx + x1 * 44, cy + y2 * 40];
          });
          ctx.strokeStyle = 'rgba(' + r + ',' + g + ',' + b + ',0.55)';
          ctx.lineWidth = 1.25;
          edges.forEach(([a, bIdx]) => {
            ctx.beginPath();
            ctx.moveTo(proj[a][0], proj[a][1]);
            ctx.lineTo(proj[bIdx][0], proj[bIdx][1]);
            ctx.stroke();
          });
          proj.forEach(([px, py]) => {
            ctx.fillStyle = 'rgb(' + r + ',' + g + ',' + b + ')';
            ctx.beginPath();
            ctx.arc(px, py, 2.4, 0, Math.PI * 2);
            ctx.fill();
          });
        }
      }

      syncParams();
      FORMA.onUpdate(syncParams);

      FORMA.createLoop(({ dt, elapsed }) => {
        const dur = Number(FORMA.params.stepSec) || 1.15;
        segProgress += dt / dur;
        if (segProgress >= 1) goSlide(idx + 1);
        for (let i = 0; i < segBars.length; i++) {
          const val = i < idx ? 1 : i === idx ? FORMA.clamp(segProgress, 0, 1) : 0;
          segBars[i].style.setProperty('--p', val.toFixed(4));
        }
        const st = FORMA.clamp(enterSpring.step(dt), 0, 1.08);
        const stc = FORMA.clamp(st, 0, 1);
        visual.style.opacity = stc.toFixed(3);
        visual.style.transform = 'scale(' + (0.92 + st * 0.08).toFixed(4) + ')';
        drawSlide(idx, elapsed);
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
    summaryZh: '纯白画廊三卡视差横向轮播，两侧预览卡片柔雾景深退行，底部蓝宝石指示圆点随滑动实时弹性拉伸为胶囊。',
    summaryEn: 'Pure white 3-peek horizontal gallery carousel with internal vector parallax and continuously morphing sapphire pill pagination dots.',
    tags: ['卡片', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '指示胶囊色', labelEn: 'Dot Accent', type: 'color', defaultValue: '#1d74f5' },
      { key: 'stiffness', labelZh: '轮播刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 260, min: 140, max: 440, step: 10 },
      { key: 'parallax', labelZh: '视差强度', labelEn: 'Parallax', type: 'range', defaultValue: 1, min: 0.2, max: 1.8, step: 0.1 },
    ],
    html: `
      <div class="cdm-wrap">
        <div class="cdm-viewport">
          <div class="cdm-stage">
            <div class="cdm-card" data-i="0">
              <div class="cdm-head"><span class="cdm-num mono">01</span><i></i></div>
              <div class="cdm-art">
                <svg class="cdm-svg" viewBox="0 0 180 74" fill="none">
                  <circle cx="90" cy="37" r="26" stroke="var(--accent)" stroke-width="1.3" opacity="0.22"/>
                  <circle cx="90" cy="37" r="17" stroke="var(--accent)" stroke-width="1.5" opacity="0.72"/>
                  <circle cx="90" cy="37" r="3" fill="var(--accent)"/>
                </svg>
              </div>
              <div class="cdm-foot"><span class="cdm-bar"></span><span class="cdm-chip"></span></div>
            </div>
            <div class="cdm-card" data-i="1">
              <div class="cdm-head"><span class="cdm-num mono">02</span><i></i></div>
              <div class="cdm-art">
                <svg class="cdm-svg" viewBox="0 0 180 74" fill="none">
                  <defs>
                    <linearGradient id="cdmW" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.2"/>
                      <stop offset="100%" stop-color="var(--accent)" stop-opacity="0"/>
                    </linearGradient>
                  </defs>
                  <path fill="url(#cdmW)" d="M10 46 C 48 44, 72 22, 102 24 C 132 26, 152 44, 170 42 L170 70 L10 70 Z"/>
                  <path d="M10 46 C 48 44, 72 22, 102 24 C 132 26, 152 44, 170 42" stroke="var(--accent)" stroke-width="1.8" stroke-linecap="round"/>
                  <circle cx="102" cy="24" r="3" fill="var(--accent)"/>
                </svg>
              </div>
              <div class="cdm-foot"><span class="cdm-bar"></span><span class="cdm-chip"></span></div>
            </div>
            <div class="cdm-card" data-i="2">
              <div class="cdm-head"><span class="cdm-num mono">03</span><i></i></div>
              <div class="cdm-art">
                <svg class="cdm-svg" viewBox="0 0 180 74" fill="none">
                  <path d="M90 15l28 13-28 13-28-13 28-13z" fill="color-mix(in srgb, var(--accent) 14%, transparent)" stroke="var(--accent)" stroke-width="1.4"/>
                  <path d="M62 36l28 13 28-13" stroke="var(--accent)" stroke-width="1.3" opacity="0.55"/>
                  <path d="M62 44l28 13 28-13" stroke="var(--accent)" stroke-width="1.2" opacity="0.28"/>
                </svg>
              </div>
              <div class="cdm-foot"><span class="cdm-bar"></span><span class="cdm-chip"></span></div>
            </div>
            <div class="cdm-card" data-i="3">
              <div class="cdm-head"><span class="cdm-num mono">04</span><i></i></div>
              <div class="cdm-art">
                <svg class="cdm-svg" viewBox="0 0 180 74" fill="none">
                  <circle cx="90" cy="39" r="22" stroke="var(--accent)" stroke-width="1.3" stroke-dasharray="3 4" opacity="0.45"/>
                  <line x1="90" y1="39" x2="104" y2="23" stroke="var(--accent)" stroke-width="1.9" stroke-linecap="round"/>
                  <circle cx="90" cy="39" r="3" fill="#0f172a"/>
                </svg>
              </div>
              <div class="cdm-foot"><span class="cdm-bar"></span><span class="cdm-chip"></span></div>
            </div>
          </div>
        </div>
        <div class="cdm-dots">
          <button class="cdm-dot is-active" data-i="0" aria-label="Slide 1"></button>
          <button class="cdm-dot" data-i="1" aria-label="Slide 2"></button>
          <button class="cdm-dot" data-i="2" aria-label="Slide 3"></button>
          <button class="cdm-dot" data-i="3" aria-label="Slide 4"></button>
        </div>
      </div>
    `,
    css: `
      .cdm-wrap {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 18px;
        width: min(460px, 94vw);
      }
      .cdm-viewport {
        position: relative;
        width: 100%;
        height: 158px;
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        cursor: grab;
        touch-action: none;
        mask-image: linear-gradient(90deg, transparent 0%, #000 18%, #000 82%, transparent 100%);
        -webkit-mask-image: linear-gradient(90deg, transparent 0%, #000 18%, #000 82%, transparent 100%);
      }
      .cdm-viewport:active { cursor: grabbing; }
      .cdm-stage {
        position: relative;
        width: 224px;
        height: 138px;
      }
      .cdm-card {
        position: absolute;
        inset: 0;
        padding: 11px 13px 12px;
        border-radius: 19px;
        background: #ffffff;
        border: 1px solid rgba(15, 23, 42, 0.075);
        box-shadow:
          0 20px 42px -14px rgba(15, 23, 42, 0.13),
          0 2px 6px rgba(15, 23, 42, 0.04);
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        will-change: transform, opacity;
      }
      [data-theme="dark"] .cdm-card {
        background: #141822;
        border-color: rgba(255, 255, 255, 0.1);
        box-shadow: 0 24px 48px -12px rgba(0, 0, 0, 0.8);
      }
      .cdm-head {
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      .cdm-num {
        font-size: 8.5px;
        font-weight: 700;
        color: var(--accent);
        background: color-mix(in srgb, var(--accent) 11%, #eff6ff);
        padding: 2px 6px;
        border-radius: 6px;
      }
      .cdm-head i {
        width: 4px;
        height: 4px;
        border-radius: 50%;
        background: rgba(15, 23, 42, 0.14);
      }
      .cdm-art {
        flex: 1;
        margin: 6px 0 8px;
        border-radius: 11px;
        background: #f8fafc;
        border: 1px solid rgba(15, 23, 42, 0.04);
        overflow: hidden;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      [data-theme="dark"] .cdm-art { background: rgba(255, 255, 255, 0.03); border-color: rgba(255, 255, 255, 0.06); }
      .cdm-svg {
        width: 100%;
        height: 100%;
        will-change: transform;
      }
      .cdm-foot {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
      }
      .cdm-bar {
        width: 46%;
        height: 4px;
        border-radius: 99px;
        background: #1e293b;
      }
      [data-theme="dark"] .cdm-bar { background: #e2e8f0; }
      .cdm-chip {
        width: 24px;
        height: 7px;
        border-radius: 99px;
        background: color-mix(in srgb, var(--accent) 14%, #f1f5f9);
      }
      .cdm-dots {
        display: flex;
        align-items: center;
        gap: 6px;
      }
      .cdm-dot {
        height: 5px;
        width: 5px;
        padding: 0;
        border: 0;
        border-radius: 99px;
        background: rgba(15, 23, 42, 0.16);
        cursor: pointer;
        will-change: width, background-color;
      }
      [data-theme="dark"] .cdm-dot { background: rgba(255, 255, 255, 0.22); }
      .cdm-dot.is-active {
        background: var(--accent);
        box-shadow: 0 0 10px color-mix(in srgb, var(--accent) 60%, transparent);
      }
    `,
    js: `
      const vp = stage.querySelector('.cdm-viewport');
      const cards = Array.from(stage.querySelectorAll('.cdm-card'));
      const svgs = cards.map((c) => c.querySelector('.cdm-svg'));
      const dots = Array.from(stage.querySelectorAll('.cdm-dot'));
      const idle = FORMA.createIdleController(stage, 2300);

      const CARD_GAP = 236;
      const N = cards.length;
      let active = 0;
      let dragging = false;
      let startX = 0;
      let basePos = 0;

      const posSpring = new FORMA.Spring(0, { stiffness: 260, damping: 24 });

      function syncParams() {
        stage.style.setProperty('--accent', String(FORMA.params.accent || '#1d74f5'));
        const k = Number(FORMA.params.stiffness) || 260;
        posSpring.stiffness = k;
        posSpring.damping = Math.round(Math.sqrt(k) * 1.46);
      }

      function goTo(idx) {
        active = ((idx % N) + N) % N;
        posSpring.set(active);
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
        const delta = -(e.clientX - startX) / CARD_GAP;
        let p = basePos + delta;
        if (p < 0) p = FORMA.rubberBand(p, 0.5, 0.45);
        if (p > N - 1) p = (N - 1) + FORMA.rubberBand(p - (N - 1), 0.5, 0.45);
        posSpring.snap(p);
      });
      const finish = () => {
        if (!dragging) return;
        dragging = false;
        goTo(Math.round(FORMA.clamp(posSpring.value, 0, N - 1)));
      };
      vp.addEventListener('pointerup', finish);
      vp.addEventListener('pointercancel', finish);

      syncParams();
      FORMA.onUpdate(syncParams);

      let clock = 0;
      FORMA.createLoop(({ dt }) => {
        if (idle.idle && !dragging) {
          clock += dt;
          if (clock >= 1.45) {
            clock = 0;
            goTo(active + 1);
          }
        }
        const pos = dragging ? posSpring.value : posSpring.step(dt);
        const pxFactor = (Number(FORMA.params.parallax) || 1) * 24;

        cards.forEach((card, i) => {
          let rel = i - pos;
          if (rel > N / 2) rel -= N;
          if (rel < -N / 2) rel += N;
          const absRel = Math.abs(rel);
          const sc = Math.max(0.84, 1 - absRel * 0.12);
          const op = Math.max(0, 1 - absRel * 0.52);
          card.style.zIndex = String(10 - Math.round(absRel * 4));
          card.style.opacity = op.toFixed(3);
          card.style.transform = 'translate3d(' + (rel * CARD_GAP).toFixed(2) + 'px,' + (absRel * 6).toFixed(2) + 'px,0) scale(' + sc.toFixed(4) + ')';
          svgs[i].style.transform = 'translate3d(' + (-rel * pxFactor).toFixed(2) + 'px,0,0)';
        });

        dots.forEach((d, i) => {
          const dist = Math.abs(pos - i);
          const morph = FORMA.clamp(1 - dist, 0, 1);
          d.style.width = (5 + morph * 15).toFixed(2) + 'px';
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
    summaryZh: '极简纯白悬浮标签栏，底部发光蓝宝石游标下划线同步插值坐标与文字精确宽度，并伴随柔和底光漫射。',
    summaryEn: 'Pure white floating tab bar with a luminous sapphire spring underline smoothly morphing both X position and text width.',
    tags: ['微交互', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '下划线主色', labelEn: 'Underline Color', type: 'color', defaultValue: '#1d74f5' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 330, min: 160, max: 520, step: 10 },
      { key: 'damping', labelZh: '阻尼系数', labelEn: 'Damping', type: 'range', defaultValue: 26, min: 14, max: 38, step: 1 },
    ],
    html: `
      <div class="ptu-wrap">
        <div class="ptu-bloom"></div>
        <div class="ptu-tabs">
          <button class="ptu-tab is-active" data-i="0">Overview</button>
          <button class="ptu-tab" data-i="1">Specs</button>
          <button class="ptu-tab" data-i="2">Code</button>
          <button class="ptu-tab" data-i="3">Notes</button>
          <div class="ptu-line"></div>
        </div>
      </div>
    `,
    css: `
      .ptu-wrap {
        position: relative;
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }
      .ptu-bloom {
        position: absolute;
        bottom: -10px;
        left: 0;
        height: 26px;
        border-radius: 999px;
        background: radial-gradient(ellipse at center, color-mix(in srgb, var(--accent) 34%, transparent) 0%, transparent 72%);
        filter: blur(11px);
        pointer-events: none;
        will-change: transform, width;
      }
      .ptu-tabs {
        position: relative;
        display: inline-flex;
        align-items: center;
        gap: 28px;
        height: 52px;
        padding: 0 24px;
        border-radius: 16px;
        background: #ffffff;
        border: 1px solid rgba(15, 23, 42, 0.07);
        box-shadow:
          0 20px 44px -14px rgba(15, 23, 42, 0.12),
          0 4px 12px rgba(15, 23, 42, 0.04);
      }
      [data-theme="dark"] .ptu-tabs {
        background: #141822;
        border-color: rgba(255, 255, 255, 0.1);
        box-shadow: 0 24px 48px -12px rgba(0, 0, 0, 0.8);
      }
      .ptu-tab {
        position: relative;
        border: 0;
        padding: 12px 0;
        background: transparent;
        color: #94a3b8;
        font: 500 12.5px/1 inherit;
        cursor: pointer;
        white-space: nowrap;
        transition: color 180ms ease, transform 150ms cubic-bezier(0.2, 0.8, 0.2, 1);
      }
      .ptu-tab::before {
        content: "";
        position: absolute;
        inset: 7px -10px;
        border-radius: 8px;
        background: transparent;
        pointer-events: none;
        transition: background 180ms ease;
      }
      .ptu-tab:not(.is-active):hover {
        color: #475569;
      }
      [data-theme="dark"] .ptu-tab:not(.is-active):hover {
        color: #cbd5e1;
      }
      .ptu-tab:not(.is-active):hover::before {
        background: rgba(15, 23, 42, 0.045);
      }
      [data-theme="dark"] .ptu-tab:not(.is-active):hover::before {
        background: rgba(255, 255, 255, 0.06);
      }
      .ptu-tab:active {
        transform: scale(0.96);
      }
      .ptu-tab.is-active {
        color: var(--ink);
        font-weight: 600;
      }
      .ptu-line {
        position: absolute;
        left: 0;
        bottom: 6px;
        height: 2.5px;
        border-radius: 99px;
        background: linear-gradient(90deg, color-mix(in srgb, var(--accent) 55%, #38bdf8), var(--accent));
        box-shadow: 0 2px 10px color-mix(in srgb, var(--accent) 72%, transparent);
        pointer-events: none;
        will-change: transform, width;
      }
    `,
    js: `
      const tabs = Array.from(stage.querySelectorAll('.ptu-tab'));
      const line = stage.querySelector('.ptu-line');
      const bloom = stage.querySelector('.ptu-bloom');
      const idle = FORMA.createIdleController(stage, 2100);

      let active = 0;
      const xSpring = new FORMA.Spring(24, { stiffness: 330, damping: 26 });
      const wSpring = new FORMA.Spring(56, { stiffness: 330, damping: 26 });
      const pressSpring = new FORMA.Spring(1, { stiffness: 460, damping: 25 });

      function syncParams() {
        stage.style.setProperty('--accent', String(FORMA.params.accent || '#1d74f5'));
        const k = Number(FORMA.params.stiffness) || 330;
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
      }

      tabs.forEach((t, i) => {
        t.addEventListener('pointerdown', () => {
          idle.markInput();
          if (i === active) pressSpring.set(0.93);
        });
        t.addEventListener('click', () => {
          idle.markInput();
          select(i, false);
          pressSpring.impulse(-1.4);
        });
      });
      window.addEventListener('pointerup', () => pressSpring.set(1));

      syncParams();
      select(0, true);
      FORMA.onUpdate(syncParams);

      let clock = 0.0;
      FORMA.createLoop(({ dt }) => {
        if (idle.idle) {
          clock += dt;
          if (clock >= 1.1) {
            clock = 0;
            select((active + 1) % tabs.length, false);
          }
        }
        const x = xSpring.step(dt);
        const w = wSpring.step(dt);
        const p = pressSpring.step(dt);
        const vel = Math.abs(xSpring.velocity);
        const extra = Math.min(vel * 0.032, 22);
        const drawW = w + extra;
        const drawX = x - extra * 0.5;
        line.style.width = drawW.toFixed(2) + 'px';
        line.style.transform = 'translate3d(' + drawX.toFixed(2) + 'px,0,0) scaleX(' + p.toFixed(4) + ')';
        bloom.style.width = (drawW + 26).toFixed(2) + 'px';
        bloom.style.transform = 'translate3d(' + (drawX - 13).toFixed(2) + 'px,0,0)';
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
    summaryZh: '暗黑三项顶栏共享同一块悬浮玻璃超级菜单，切换 Product、Resources 与 Pricing 时宽高、指针与内容平滑连续变形。',
    summaryEn: 'Dark floating navbar sharing a single spring-morphing mega-menu panel resizing smoothly between Product, Resources, and Pricing.',
    tags: ['暗黑质感', '微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '强调色', labelEn: 'Accent', type: 'color', defaultValue: '#38bdf8' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 280, min: 150, max: 460, step: 10 },
      { key: 'damping', labelZh: '阻尼系数', labelEn: 'Damping', type: 'range', defaultValue: 24, min: 14, max: 36, step: 1 },
    ],
    html: `
      <div class="mmm-wrap">
        <nav class="mmm-nav">
          <div class="mmm-nav-pill"></div>
          <button class="mmm-trig is-active" data-i="0">Product <i>⌄</i></button>
          <button class="mmm-trig" data-i="1">Resources <i>⌄</i></button>
          <button class="mmm-trig" data-i="2">Pricing</button>
        </nav>
        <div class="mmm-stage">
          <div class="mmm-caret"></div>
          <div class="mmm-panel">
            <div class="mmm-pane is-active" data-p="0">
              <div class="mmm-grid-2">
                <div class="mmm-tile is-hi">
                  <span class="mmm-ico"><svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M9 3.5l1.6 4.1 4.1 1.4-4.1 1.5L9 14.5l-1.6-4-4.1-1.5 4.1-1.4L9 3.5z"/></svg></span>
                  <div><strong>Motion</strong><span>60fps primitives</span></div>
                </div>
                <div class="mmm-tile">
                  <span class="mmm-ico"><svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="4" y="4" width="10" height="10" rx="2.5"/><circle cx="9" cy="9" r="2"/></svg></span>
                  <div><strong>Tokens</strong><span>Design variables</span></div>
                </div>
                <div class="mmm-tile">
                  <span class="mmm-ico"><svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><polyline points="6.5 6 3.5 9 6.5 12"/><polyline points="11.5 6 14.5 9 11.5 12"/></svg></span>
                  <div><strong>Export</strong><span>Zero-dep HTML</span></div>
                </div>
                <div class="mmm-tile">
                  <span class="mmm-ico"><svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><line x1="4" y1="6.5" x2="14" y2="6.5"/><line x1="4" y1="11.5" x2="14" y2="11.5"/><circle cx="7" cy="6.5" r="1.4" fill="#0d1422"/><circle cx="11" cy="11.5" r="1.4" fill="#0d1422"/></svg></span>
                  <div><strong>Studio</strong><span>Live tuning</span></div>
                </div>
              </div>
            </div>
            <div class="mmm-pane" data-p="1">
              <div class="mmm-list">
                <div class="mmm-row is-hi">
                  <span class="mmm-ico"><svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="4.5" y="3.5" width="9" height="11" rx="1.6"/><line x1="7" y1="7" x2="11" y2="7"/><line x1="7" y1="10" x2="10" y2="10"/></svg></span>
                  <strong>Documentation</strong><em>›</em>
                </div>
                <div class="mmm-row">
                  <span class="mmm-ico"><svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M9 3.5l5 2.8v5.4L9 14.5l-5-2.8V6.3L9 3.5z"/></svg></span>
                  <strong>Starter Kits</strong><em>›</em>
                </div>
                <div class="mmm-row">
                  <span class="mmm-ico"><svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="9" cy="9" r="5"/><polyline points="9 6.5 9 9 11 10.2"/></svg></span>
                  <strong>Changelog</strong><em>›</em>
                </div>
              </div>
            </div>
            <div class="mmm-pane" data-p="2">
              <div class="mmm-tiers">
                <div class="mmm-tile is-hi">
                  <span class="mmm-ico"><svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="9" cy="9" r="4.8"/></svg></span>
                  <div><strong>Studio Pro</strong><span>$29 / month</span></div>
                </div>
                <div class="mmm-tile">
                  <span class="mmm-ico"><svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="4" y="4" width="10" height="10" rx="2.5"/></svg></span>
                  <div><strong>Team License</strong><span>Unlimited seats</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `,
    css: `
      .mmm-wrap {
        width: min(410px, 92vw);
        height: 226px;
        display: flex;
        flex-direction: column;
        align-items: center;
        padding-top: 10px;
      }
      .mmm-nav {
        position: relative;
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 4px;
        border-radius: 999px;
        background: linear-gradient(180deg, #131823 0%, #0b0e15 100%);
        border: 1px solid rgba(255, 255, 255, 0.09);
        box-shadow: 0 16px 34px -10px rgba(0, 0, 0, 0.8), inset 0 1px 0 rgba(255, 255, 255, 0.1);
      }
      .mmm-nav-pill {
        position: absolute;
        top: 4px;
        left: 0;
        height: 30px;
        border-radius: 999px;
        background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 42%, #1e3a8a) 0%, color-mix(in srgb, var(--accent) 22%, #0f1b33) 100%);
        border: 1px solid color-mix(in srgb, var(--accent) 62%, #e0f2fe);
        box-shadow: 0 4px 16px -4px color-mix(in srgb, var(--accent) 55%, transparent);
        pointer-events: none;
        will-change: transform, width;
      }
      .mmm-trig {
        position: relative;
        z-index: 2;
        height: 30px;
        border: 0;
        padding: 0 14px;
        border-radius: 999px;
        background: transparent;
        color: rgba(203, 213, 225, 0.56);
        font: 500 11.5px/1 inherit;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 4px;
        transition: color 160ms ease;
      }
      .mmm-trig i {
        font-style: normal;
        font-size: 11px;
        display: inline-block;
        transition: transform 200ms ease;
      }
      .mmm-trig.is-active { color: #ffffff; font-weight: 600; }
      .mmm-trig.is-active i { transform: rotate(180deg); color: var(--accent); }
      .mmm-stage {
        position: relative;
        width: 100%;
        margin-top: 12px;
        display: flex;
        justify-content: center;
      }
      .mmm-caret {
        position: absolute;
        top: -4.5px;
        left: 0;
        width: 9px;
        height: 9px;
        margin-left: -4.5px;
        background: #131926;
        border-left: 1px solid color-mix(in srgb, var(--accent) 32%, rgba(255, 255, 255, 0.14));
        border-top: 1px solid color-mix(in srgb, var(--accent) 32%, rgba(255, 255, 255, 0.14));
        z-index: 3;
        pointer-events: none;
        will-change: transform;
      }
      .mmm-panel {
        position: relative;
        overflow: hidden;
        border-radius: 17px;
        background: linear-gradient(180deg, #131926 0%, #0a0e16 100%);
        border: 1px solid rgba(186, 230, 253, 0.14);
        box-shadow:
          0 28px 58px -12px rgba(0, 0, 0, 0.88),
          0 0 32px -12px color-mix(in srgb, var(--accent) 26%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.14);
        will-change: width, height;
      }
      .mmm-pane {
        position: absolute;
        inset: 0;
        padding: 12px;
        opacity: 0;
        pointer-events: none;
        transition: opacity 75ms ease, transform 120ms ease;
        transform: translateX(6px);
      }
      .mmm-pane.is-active {
        opacity: 1;
        pointer-events: auto;
        transform: translateX(0);
        transition: opacity 150ms ease 55ms, transform 200ms cubic-bezier(0.2, 0.8, 0.2, 1) 40ms;
      }
      .mmm-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
      .mmm-tiers { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
      .mmm-list { display: flex; flex-direction: column; gap: 6px; }
      .mmm-tile {
        padding: 9px 10px;
        border-radius: 11px;
        background: rgba(255, 255, 255, 0.03);
        border: 1px solid rgba(255, 255, 255, 0.06);
        display: flex;
        align-items: center;
        gap: 9px;
      }
      .mmm-tile.is-hi, .mmm-row.is-hi {
        background: color-mix(in srgb, var(--accent) 14%, rgba(255, 255, 255, 0.04));
        border-color: color-mix(in srgb, var(--accent) 44%, transparent);
      }
      .mmm-ico {
        width: 26px;
        height: 26px;
        border-radius: 8px;
        background: color-mix(in srgb, var(--accent) 16%, rgba(255, 255, 255, 0.05));
        color: var(--accent);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }
      .mmm-ico svg { width: 14px; height: 14px; }
      .mmm-tile strong { display: block; font-size: 11.5px; color: #f8fafc; font-weight: 600; }
      .mmm-tile span { display: block; font-size: 9.5px; color: rgba(203, 213, 225, 0.48); margin-top: 2px; }
      .mmm-row {
        height: 36px;
        padding: 0 10px;
        border-radius: 10px;
        background: rgba(255, 255, 255, 0.03);
        border: 1px solid rgba(255, 255, 255, 0.06);
        display: flex;
        align-items: center;
        gap: 9px;
      }
      .mmm-row strong { flex: 1; font-size: 11.5px; color: #f8fafc; font-weight: 600; }
      .mmm-row em { font-style: normal; font-size: 13px; color: rgba(203, 213, 225, 0.45); }
      .mmm-row.is-hi em { color: var(--accent); }
    `,
    js: `
      const trigs = Array.from(stage.querySelectorAll('.mmm-trig'));
      const navPill = stage.querySelector('.mmm-nav-pill');
      const stageBox = stage.querySelector('.mmm-stage');
      const panel = stage.querySelector('.mmm-panel');
      const caret = stage.querySelector('.mmm-caret');
      const panes = Array.from(stage.querySelectorAll('.mmm-pane'));
      const idle = FORMA.createIdleController(stage, 2200);

      const DIMS = [
        { w: 348, h: 126 },
        { w: 256, h: 144 },
        { w: 306, h: 74 },
      ];

      let active = 0;
      const wSpring = new FORMA.Spring(DIMS[0].w, { stiffness: 280, damping: 24 });
      const hSpring = new FORMA.Spring(DIMS[0].h, { stiffness: 280, damping: 24 });
      const cxSpring = new FORMA.Spring(150, { stiffness: 310, damping: 25 });
      const nxSpring = new FORMA.Spring(4, { stiffness: 310, damping: 25 });
      const nwSpring = new FORMA.Spring(80, { stiffness: 310, damping: 25 });

      function syncParams() {
        stage.style.setProperty('--accent', String(FORMA.params.accent || '#38bdf8'));
        const k = Number(FORMA.params.stiffness) || 280;
        const d = Number(FORMA.params.damping) || 24;
        [wSpring, hSpring].forEach((s) => { s.stiffness = k; s.damping = d; });
        [cxSpring, nxSpring, nwSpring].forEach((s) => { s.stiffness = k + 30; s.damping = d + 1; });
      }

      function select(idx, snap) {
        active = idx;
        const d = DIMS[idx];
        const el = trigs[idx];
        const tr = el.getBoundingClientRect();
        const sr = stageBox.getBoundingClientRect();
        const cx = tr.left - sr.left + tr.width / 2;
        if (snap) {
          wSpring.snap(d.w); hSpring.snap(d.h); cxSpring.snap(cx);
          nxSpring.snap(el.offsetLeft); nwSpring.snap(el.offsetWidth);
        } else {
          wSpring.set(d.w); hSpring.set(d.h); cxSpring.set(cx);
          nxSpring.set(el.offsetLeft); nwSpring.set(el.offsetWidth);
        }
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

      const pane0Tiles = Array.from(stage.querySelectorAll('.mmm-pane[data-p="0"] .mmm-tile'));
      let clock = 0.0;
      let tileClock = 0;
      let hiTile = 0;
      FORMA.createLoop(({ dt }) => {
        if (idle.idle) {
          clock += dt;
          tileClock += dt;
          if (tileClock >= 0.52) {
            tileClock = 0;
            hiTile = (hiTile + 1) % pane0Tiles.length;
            pane0Tiles.forEach((el, i) => el.classList.toggle('is-hi', i === hiTile));
          }
          const cyc = clock % 4.2;
          const want = cyc < 1.35 ? 0 : cyc < 2.85 ? 1 : 2;
          if (want !== active) select(want, false);
        }
        panel.style.width = wSpring.step(dt).toFixed(2) + 'px';
        panel.style.height = hSpring.step(dt).toFixed(2) + 'px';
        caret.style.transform = 'translate3d(' + cxSpring.step(dt).toFixed(2) + 'px,0,0) rotate(45deg)';
        navPill.style.width = nwSpring.step(dt).toFixed(2) + 'px';
        navPill.style.transform = 'translate3d(' + nxSpring.step(dt).toFixed(2) + 'px,0,0)';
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
    summaryZh: '极简纯白四联图标工具栏上方共享单一墨黑蓝点气泡提示条，随焦点图标丝滑滑行并动态插值气泡宽度。',
    summaryEn: 'Pure white 4-icon toolbar with a single dark gliding tooltip pill and cyan indicator dot smoothly morphing width and position.',
    tags: ['微交互', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '高亮主色', labelEn: 'Accent', type: 'color', defaultValue: '#1d74f5' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 340, min: 180, max: 540, step: 10 },
      { key: 'damping', labelZh: '阻尼系数', labelEn: 'Damping', type: 'range', defaultValue: 26, min: 14, max: 38, step: 1 },
    ],
    html: `
      <div class="tag-stage">
        <div class="tag-tip">
          <i class="tag-dot"></i>
          <span class="tag-tip-text">Layers</span>
          <i class="tag-tip-arrow"></i>
        </div>
        <div class="tag-bar">
          <button class="tag-btn is-active" data-label="Layers" data-w="74" aria-label="Layers">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round"><polygon points="12 4 4 8.2 12 12.4 20 8.2 12 4"/><polyline points="4 12.6 12 16.8 20 12.6"/><polyline points="4 16.6 12 20.8 20 16.6"/></svg>
          </button>
          <button class="tag-btn" data-label="Layout Grid" data-w="104" aria-label="Layout Grid">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85"><rect x="4" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.6"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.6"/></svg>
          </button>
          <button class="tag-btn" data-label="Adjustments" data-w="108" aria-label="Adjustments">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round"><line x1="4" y1="8" x2="20" y2="8"/><line x1="4" y1="16" x2="20" y2="16"/><circle cx="9" cy="8" r="2.2" fill="currentColor" stroke="none"/><circle cx="15" cy="16" r="2.2" fill="currentColor" stroke="none"/></svg>
          </button>
          <button class="tag-btn" data-label="Export" data-w="74" aria-label="Export">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5v4a1.5 1.5 0 01-1.5 1.5h-13A1.5 1.5 0 014 18.5v-4"/><polyline points="16.5 8.5 12 4 7.5 8.5"/><line x1="12" y1="4" x2="12" y2="15"/></svg>
          </button>
        </div>
      </div>
    `,
    css: `
      .tag-stage {
        position: relative;
        padding-top: 50px;
        display: inline-flex;
        flex-direction: column;
        align-items: center;
      }
      .tag-tip {
        position: absolute;
        top: 0;
        left: 0;
        height: 31px;
        padding: 0 12px;
        border-radius: 9px;
        background: linear-gradient(180deg, #1b2232 0%, #101520 100%);
        color: #f8fafc;
        border: 1px solid rgba(255, 255, 255, 0.12);
        box-shadow: 0 12px 24px -6px rgba(15, 23, 42, 0.34);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        font-size: 11px;
        font-weight: 500;
        white-space: nowrap;
        pointer-events: none;
        will-change: transform, width;
      }
      .tag-dot {
        width: 4.5px;
        height: 4.5px;
        border-radius: 50%;
        background: #38bdf8;
        box-shadow: 0 0 7px #38bdf8;
        flex-shrink: 0;
      }
      .tag-tip-arrow {
        position: absolute;
        bottom: -4px;
        left: 50%;
        width: 8px;
        height: 8px;
        margin-left: -4px;
        background: #101520;
        transform: rotate(45deg);
      }
      .tag-bar {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 8px;
        border-radius: 17px;
        background: #ffffff;
        border: 1px solid rgba(15, 23, 42, 0.07);
        box-shadow:
          0 20px 42px -14px rgba(15, 23, 42, 0.12),
          0 4px 12px rgba(15, 23, 42, 0.04);
      }
      [data-theme="dark"] .tag-bar {
        background: #141822;
        border-color: rgba(255, 255, 255, 0.1);
        box-shadow: 0 22px 44px -12px rgba(0, 0, 0, 0.8);
      }
      .tag-btn {
        width: 48px;
        height: 44px;
        border-radius: 12px;
        border: 1px solid transparent;
        background: transparent;
        color: #64748b;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: background 180ms ease, color 180ms ease, border-color 180ms ease, transform 140ms ease;
      }
      .tag-btn svg { width: 18px; height: 18px; }
      .tag-btn.is-active {
        background: color-mix(in srgb, var(--accent) 10%, #eff6ff);
        border-color: color-mix(in srgb, var(--accent) 32%, transparent);
        color: var(--accent);
      }
      [data-theme="dark"] .tag-btn.is-active {
        background: color-mix(in srgb, var(--accent) 18%, transparent);
      }
      .tag-btn:active { transform: scale(0.95); }
    `,
    js: `
      const wrap = stage.querySelector('.tag-stage');
      const tip = stage.querySelector('.tag-tip');
      const tipText = stage.querySelector('.tag-tip-text');
      const btns = Array.from(stage.querySelectorAll('.tag-btn'));
      const idle = FORMA.createIdleController(stage, 2000);

      let active = 0;
      const xSpring = new FORMA.Spring(32, { stiffness: 340, damping: 26 });
      const wSpring = new FORMA.Spring(74, { stiffness: 340, damping: 26 });

      function syncParams() {
        stage.style.setProperty('--accent', String(FORMA.params.accent || '#1d74f5'));
        const k = Number(FORMA.params.stiffness) || 340;
        const d = Number(FORMA.params.damping) || 26;
        xSpring.stiffness = k; xSpring.damping = d;
        wSpring.stiffness = k; wSpring.damping = d;
      }

      function focusBtn(idx, snap) {
        active = idx;
        const btn = btns[idx];
        tipText.textContent = btn.dataset.label || '';
        btns.forEach((b, i) => b.classList.toggle('is-active', i === idx));

        const wr = wrap.getBoundingClientRect();
        const br = btn.getBoundingClientRect();
        const cx = br.left - wr.left + br.width / 2;
        const targetW = Number(btn.dataset.w) || 88;
        if (snap) { xSpring.snap(cx); wSpring.snap(targetW); }
        else { xSpring.set(cx); wSpring.set(targetW); }
      }

      btns.forEach((b, i) => {
        b.addEventListener('pointerenter', () => { idle.markInput(); focusBtn(i, false); });
        b.addEventListener('click', () => { idle.markInput(); focusBtn(i, false); });
      });

      syncParams();
      focusBtn(0, true);
      FORMA.onUpdate(syncParams);

      let clock = 0.48;
      FORMA.createLoop(({ dt }) => {
        if (idle.idle) {
          clock += dt;
          if (clock >= 0.85) {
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
    summaryZh: '暗黑三层手风琴折叠通知卡堆，折叠态顶部展现 +2 聚合徽章与景深叠卡，悬停或点击阻尼错峰展开三张完整通知。',
    summaryEn: 'Dark 3-card accordion notification stack displaying a +2 counter badge when collapsed and unfolding smoothly with spring stagger.',
    tags: ['暗黑质感', '卡片', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '强调色', labelEn: 'Accent', type: 'color', defaultValue: '#38bdf8' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 260, min: 150, max: 440, step: 10 },
      { key: 'damping', labelZh: '阻尼系数', labelEn: 'Damping', type: 'range', defaultValue: 23, min: 14, max: 35, step: 1 },
    ],
    html: `
      <div class="ans-stack" role="button" tabindex="0" aria-label="Toggle Notification Stack">
        <div class="ans-card ans-c0" data-i="0">
          <span class="ans-ico ans-i0">
            <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M9 12V4.5"/><polyline points="6 7.5 9 4.5 12 7.5"/><line x1="4.5" y1="14" x2="13.5" y2="14"/></svg>
          </span>
          <div class="ans-body">
            <div class="ans-row"><strong>Build Exported</strong><span class="ans-now mono">Now</span></div>
            <div class="ans-sub-row">
              <div class="ans-msg">Production bundle · 60fps ready</div>
              <span class="ans-plus mono">+2</span>
            </div>
          </div>
        </div>
        <div class="ans-card" data-i="1">
          <span class="ans-ico ans-i1">
            <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="4.5 9.5 7.5 12.5 13.5 6"/></svg>
          </span>
          <div class="ans-body">
            <div class="ans-row"><strong>Design Approved</strong><span class="mono">2m</span></div>
            <div class="ans-msg">Motion spec v2.4 signed off</div>
          </div>
        </div>
        <div class="ans-card" data-i="2">
          <span class="ans-ico ans-i2">
            <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M4 5.5A1.5 1.5 0 015.5 4h7A1.5 1.5 0 0114 5.5v5a1.5 1.5 0 01-1.5 1.5H8l-3 2.5V12H5.5A1.5 1.5 0 014 10.5v-5z"/></svg>
          </span>
          <div class="ans-body">
            <div class="ans-row"><strong>New Comment</strong><span class="mono">8m</span></div>
            <div class="ans-msg">Spring damping feels razor sharp</div>
          </div>
        </div>
      </div>
    `,
    css: `
      .ans-stack {
        position: relative;
        width: min(326px, 88vw);
        height: 196px;
        cursor: pointer;
      }
      .ans-card {
        position: absolute;
        left: 0;
        right: 0;
        top: 0;
        height: 58px;
        padding: 0 13px;
        border-radius: 15px;
        background: linear-gradient(180deg, #131926 0%, #0b0f17 100%);
        border: 1px solid rgba(255, 255, 255, 0.09);
        box-shadow:
          0 18px 36px -10px rgba(0, 0, 0, 0.85),
          inset 0 1px 0 rgba(255, 255, 255, 0.11);
        display: flex;
        align-items: center;
        gap: 11px;
        will-change: transform, opacity;
      }
      [data-theme="light"] .ans-card {
        background: #ffffff;
        border-color: rgba(15, 23, 42, 0.08);
        box-shadow: 0 16px 32px -12px rgba(15, 23, 42, 0.14);
      }
      .ans-c0 {
        border-color: color-mix(in srgb, var(--accent) 26%, rgba(255, 255, 255, 0.12));
      }
      .ans-ico {
        width: 30px;
        height: 30px;
        border-radius: 9px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }
      .ans-ico svg { width: 15px; height: 15px; }
      .ans-i0 {
        background: color-mix(in srgb, var(--accent) 22%, #0e1c33);
        border: 1px solid color-mix(in srgb, var(--accent) 44%, transparent);
        color: var(--accent);
      }
      .ans-i1 {
        background: color-mix(in srgb, var(--accent) 14%, rgba(255, 255, 255, 0.04));
        border: 1px solid rgba(255, 255, 255, 0.1);
        color: #7dd3fc;
      }
      .ans-i2 {
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid rgba(255, 255, 255, 0.09);
        color: #94a3b8;
      }
      .ans-body { flex: 1; min-width: 0; }
      .ans-row {
        display: flex;
        justify-content: space-between;
        align-items: baseline;
      }
      .ans-row strong { font-size: 11.5px; font-weight: 600; color: #f8fafc; }
      [data-theme="light"] .ans-row strong { color: #0f172a; }
      .ans-row span { font-size: 9.5px; color: rgba(203, 213, 225, 0.45); }
      .ans-now { color: var(--accent) !important; font-weight: 600; }
      .ans-sub-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-top: 2px;
      }
      .ans-msg {
        font-size: 10px;
        color: rgba(203, 213, 225, 0.52);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      [data-theme="light"] .ans-msg { color: #64748b; }
      .ans-plus {
        font-size: 9px;
        font-weight: 700;
        padding: 2px 6px;
        border-radius: 99px;
        background: color-mix(in srgb, var(--accent) 22%, #0e1c33);
        border: 1px solid color-mix(in srgb, var(--accent) 44%, transparent);
        color: var(--accent);
        flex-shrink: 0;
        will-change: opacity, transform;
      }
    `,
    js: `
      const stack = stage.querySelector('.ans-stack');
      const cards = Array.from(stage.querySelectorAll('.ans-card'));
      const plusBadge = stage.querySelector('.ans-plus');
      const idle = FORMA.createIdleController(stage, 2200);

      let expanded = false;
      const springs = cards.map(() => new FORMA.Spring(0, { stiffness: 260, damping: 23 }));

      function syncParams() {
        stage.style.setProperty('--accent', String(FORMA.params.accent || '#38bdf8'));
        const k = Number(FORMA.params.stiffness) || 260;
        const d = Number(FORMA.params.damping) || 23;
        springs.forEach((s, i) => {
          s.stiffness = Math.max(120, k - i * 24);
          s.damping = d;
        });
      }

      function setExpanded(next) {
        expanded = next;
        springs.forEach((s) => s.set(expanded ? 1 : 0));
      }

      stack.addEventListener('click', () => { idle.markInput(); setExpanded(!expanded); });
      stack.addEventListener('pointerenter', () => { idle.markInput(); setExpanded(true); });
      stack.addEventListener('pointerleave', () => { setExpanded(false); });

      syncParams();
      FORMA.onUpdate(syncParams);

      let clock = 0;
      FORMA.createLoop(({ dt }) => {
        if (idle.idle) {
          clock += dt;
          const cyc = clock % 4.2;
          const want = cyc >= 0.8 && cyc < 2.85;
          if (want !== expanded) setExpanded(want);
        }
        let t0 = 0;
        cards.forEach((card, i) => {
          const t = FORMA.clamp(springs[i].step(dt), -0.04, 1.1);
          const tc = FORMA.clamp(t, 0, 1);
          if (i === 0) t0 = tc;
          const baseOffset = (1 - tc) * 48;
          const y = baseOffset + FORMA.lerp(i * 9, i * 66, t);
          const sc = FORMA.lerp(1 - i * 0.055, 1, tc);
          const op = FORMA.lerp(1 - i * 0.24, 1, tc);
          card.style.zIndex = String(10 - i);
          card.style.opacity = op.toFixed(3);
          card.style.transform = 'translate3d(0,' + y.toFixed(2) + 'px,0) scale(' + sc.toFixed(4) + ')';
        });
        const badgeOp = 1 - FORMA.smoothstep(0, 0.45, t0);
        plusBadge.style.opacity = badgeOp.toFixed(3);
        plusBadge.style.transform = 'scale(' + (0.7 + badgeOp * 0.3).toFixed(3) + ')';
      });
    `,
  },
];
