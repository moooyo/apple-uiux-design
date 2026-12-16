import type { ComponentItem } from '../../engine/types';

const DATE_ADDED = '2026-12-16';

export const MOTION_GROUP_09B: ComponentItem[] = [
  {
    slug: 'motion-transform-gizmo-bar',
    section: 'motion',
    group: 'creative-media',
    titleZh: '位移旋转缩放三态工具条',
    titleEn: 'Move/Rotate/Scale Gizmo Bar',
    summaryZh: '三维变换悬浮工具条（Move / Rotate / Scale），液态光晕选中框弹簧滑移并驱动三态几何图标微动效。',
    summaryEn: '3D transform mode switcher (Move / Rotate / Scale) with a spring-gliding luminous glass indicator and live animated vector gizmos.',
    tags: ['设计工具', '3D 动效'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'dark',
    params: [
      {
        key: 'mode', labelZh: '变换模式', labelEn: 'Gizmo Mode', type: 'select', defaultValue: 'move',
        options: [
          { value: 'move', labelZh: '位移 Move (W)', labelEn: 'Move (W)' },
          { value: 'rotate', labelZh: '旋转 Rotate (E)', labelEn: 'Rotate (E)' },
          { value: 'scale', labelZh: '缩放 Scale (R)', labelEn: 'Scale (R)' },
        ],
      },
      { key: 'gizmoScale', labelZh: '工具条比例', labelEn: 'Bar Scale', type: 'range', defaultValue: 1, min: 0.85, max: 1.2, step: 0.05 },
      { key: 'accent', labelZh: '选中主色', labelEn: 'Accent', type: 'color', defaultValue: '#3b9eff' },
    ],
    html: `
      <div class="tg-shell" id="tg-shell">
        <div class="tg-dock" id="tg-dock">
          <div class="tg-glow" id="tg-glow"></div>
          <div class="tg-pill" id="tg-pill"></div>
          <button class="tg-btn active" data-m="move" data-i="0">
            <span class="tg-key mono">W</span>
            <svg class="tg-ico" width="38" height="38" viewBox="0 0 38 38" fill="none">
              <g id="tg-move-g" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">
                <line x1="19" y1="5" x2="19" y2="33"/>
                <line x1="5" y1="19" x2="33" y2="19"/>
                <polyline points="15.2,9 19,4.8 22.8,9"/>
                <polyline points="15.2,29 19,33.2 22.8,29"/>
                <polyline points="9,15.2 4.8,19 9,22.8"/>
                <polyline points="29,15.2 33.2,19 29,22.8"/>
              </g>
              <circle cx="19" cy="19" r="2.2" fill="currentColor"/>
            </svg>
            <span class="tg-lbl mono">MOVE</span>
          </button>
          <button class="tg-btn" data-m="rotate" data-i="1">
            <span class="tg-key mono">E</span>
            <svg class="tg-ico" width="38" height="38" viewBox="0 0 38 38" fill="none">
              <circle cx="19" cy="19" r="12.5" stroke="currentColor" stroke-width="1.35" stroke-opacity="0.32" stroke-dasharray="3 3"/>
              <ellipse cx="19" cy="19" rx="12" ry="5.4" stroke="currentColor" stroke-width="1.2" stroke-opacity="0.34"/>
              <circle cx="19" cy="19" r="4.2" stroke="currentColor" stroke-width="1.6"/>
              <circle cx="19" cy="19" r="1.5" fill="currentColor"/>
              <g id="tg-rot-g" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
                <path d="M11.5 9.2A12.5 12.5 0 0 1 30.8 15.2" stroke-width="1.9"/>
                <polyline points="27.4,13.6 31.1,15.5 32.1,11.6" stroke-width="1.75"/>
                <path d="M26.5 28.8A12.5 12.5 0 0 1 7.2 22.8" stroke-width="1.9"/>
                <polyline points="10.6,24.4 6.9,22.5 5.9,26.4" stroke-width="1.75"/>
              </g>
            </svg>
            <span class="tg-lbl mono">ROTATE</span>
          </button>
          <button class="tg-btn" data-m="scale" data-i="2">
            <span class="tg-key mono">R</span>
            <svg class="tg-ico" width="38" height="38" viewBox="0 0 38 38" fill="none">
              <g id="tg-scale-g" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
                <rect x="7.5" y="7.5" width="23" height="23" rx="3"/>
                <line x1="13" y1="25" x2="25" y2="13"/>
                <polyline points="18.8,13 25,13 25,19.2"/>
                <polyline points="19.2,25 13,25 13,18.8"/>
              </g>
              <circle cx="7.5" cy="7.5" r="1.7" fill="currentColor" opacity="0.8"/>
              <circle cx="30.5" cy="7.5" r="1.7" fill="currentColor" opacity="0.8"/>
              <circle cx="7.5" cy="30.5" r="1.7" fill="currentColor" opacity="0.8"/>
              <circle cx="30.5" cy="30.5" r="1.7" fill="currentColor" opacity="0.8"/>
            </svg>
            <span class="tg-lbl mono">SCALE</span>
          </button>
        </div>
      </div>
    `,
    css: `
      .tg-shell {
        position: relative;
        display: grid;
        place-items: center;
        padding: 28px;
      }
      .tg-dock {
        position: relative;
        display: grid;
        grid-template-columns: repeat(3, 102px);
        gap: 6px;
        padding: 8px;
        border-radius: 22px;
        background: linear-gradient(180deg, #13161e 0%, #0b0d12 100%);
        border: 1px solid rgba(255,255,255,0.1);
        box-shadow: 0 22px 54px rgba(0,0,0,0.68), inset 0 1px 0 rgba(255,255,255,0.08);
        transform-origin: center;
      }
      [data-theme="light"] .tg-dock {
        background: linear-gradient(180deg, #ffffff 0%, #f1f5f9 100%);
        border-color: rgba(15,23,42,0.1);
        box-shadow: 0 16px 40px rgba(15,23,42,0.12), inset 0 1px 0 rgba(255,255,255,0.9);
      }
      .tg-glow {
        position: absolute;
        top: 50%;
        left: 8px;
        width: 102px;
        height: 98px;
        border-radius: 50%;
        background: radial-gradient(circle, color-mix(in srgb, var(--accent) 62%, transparent) 0%, color-mix(in srgb, var(--accent) 22%, transparent) 48%, transparent 78%);
        filter: blur(22px);
        transform: translate3d(0, -50%, 0);
        pointer-events: none;
        z-index: 0;
      }
      .tg-pill {
        position: absolute;
        top: 8px;
        left: 8px;
        width: 102px;
        height: 86px;
        border-radius: 15px;
        background: linear-gradient(180deg,
          color-mix(in srgb, var(--accent) 34%, rgba(255,255,255,0.08)) 0%,
          color-mix(in srgb, var(--accent) 18%, rgba(8,16,32,0.52)) 100%);
        border: 1.5px solid color-mix(in srgb, var(--accent) 88%, #ffffff);
        box-shadow:
          0 0 34px color-mix(in srgb, var(--accent) 46%, transparent),
          0 8px 24px color-mix(in srgb, var(--accent) 28%, transparent),
          inset 0 1px 0 rgba(255,255,255,0.44),
          inset 0 -10px 20px color-mix(in srgb, var(--accent) 22%, transparent);
        pointer-events: none;
        z-index: 1;
        will-change: transform;
      }
      .tg-btn {
        position: relative;
        z-index: 2;
        width: 102px;
        height: 86px;
        border-radius: 15px;
        border: 1px solid rgba(255,255,255,0.04);
        background: transparent;
        color: rgba(255,255,255,0.34);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 7px;
        cursor: pointer;
        transition: color 200ms ease;
      }
      [data-theme="light"] .tg-btn {
        color: rgba(15,23,42,0.42);
        border-color: rgba(15,23,42,0.04);
      }
      .tg-btn.active {
        color: #f8fbff;
        border-color: transparent;
      }
      [data-theme="light"] .tg-btn.active {
        color: #0f172a;
      }
      .tg-key {
        position: absolute;
        top: 7px;
        right: 9px;
        font-size: 8px;
        font-weight: 700;
        opacity: 0.38;
        letter-spacing: 0.04em;
      }
      .tg-btn.active .tg-key { opacity: 0.72; color: color-mix(in srgb, var(--accent) 70%, #ffffff); }
      .tg-ico {
        display: block;
        filter: drop-shadow(0 0 0 transparent);
        transition: filter 220ms ease;
      }
      .tg-btn.active .tg-ico {
        filter: drop-shadow(0 0 10px color-mix(in srgb, var(--accent) 68%, transparent));
      }
      .tg-lbl {
        font-size: 9px;
        font-weight: 700;
        letter-spacing: 0.12em;
      }
    `,
    js: `
      const dock = document.getElementById('tg-dock');
      const pill = document.getElementById('tg-pill');
      const glow = document.getElementById('tg-glow');
      const moveG = document.getElementById('tg-move-g');
      const rotG = document.getElementById('tg-rot-g');
      const scaleG = document.getElementById('tg-scale-g');
      const btns = Array.from(stage.querySelectorAll('.tg-btn'));
      const idle = FORMA.createIdleController(dock, 2600);

      const order = ['move', 'rotate', 'scale'];
      let mode = String(FORMA.params.mode || 'move');
      let idx = Math.max(0, order.indexOf(mode));
      const stepX = 108; // 102 + 6 gap
      const spX = new FORMA.Spring(idx * stepX, { stiffness: 250, damping: 23 });
      const spPress = new FORMA.Spring(1, { stiffness: 360, damping: 22 });

      function setMode(m) {
        const nextIdx = order.indexOf(m);
        if (nextIdx < 0) return;
        mode = m;
        idx = nextIdx;
        spX.set(idx * stepX);
        spPress.snap(0.92);
        spPress.set(1);
        btns.forEach((b, i) => b.classList.toggle('active', i === idx));
      }
      setMode(mode);

      btns.forEach((b) => {
        b.addEventListener('click', () => {
          idle.markInput();
          setMode(b.dataset.m);
        });
      });

      FORMA.onUpdate(({ reason, params }) => {
        if (reason === 'params' || reason === 'reset') {
          setMode(String(params.mode || 'move'));
        }
      });

      let last = 0;
      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle && elapsed - last > 1.25) {
          last = elapsed;
          setMode(order[(idx + 1) % order.length]);
        }
        const x = spX.step(dt);
        const vel = spX.velocity;
        const press = spPress.step(dt);
        const stretchX = 1 + Math.min(0.14, Math.abs(vel) * 0.00018);
        const stretchY = 1 / Math.sqrt(stretchX);
        const barScale = Number(FORMA.params.gizmoScale) || 1;

        dock.style.transform = 'scale(' + barScale.toFixed(3) + ')';
        pill.style.transform =
          'translate3d(' + x.toFixed(2) + 'px,0,0) scale(' +
          (stretchX * press).toFixed(3) + ',' + (stretchY * press).toFixed(3) + ')';
        glow.style.transform = 'translate3d(' + x.toFixed(2) + 'px,-50%,0) scale(1.35)';

        // Subtle live micro-motion on the active vector glyph
        const mShift = mode === 'move' ? Math.sin(elapsed * 4.2) * 1.4 : 0;
        moveG.setAttribute('transform', 'translate(' + mShift.toFixed(2) + ',0)');

        const rDeg = mode === 'rotate' ? (elapsed * 145) % 360 : 0;
        rotG.setAttribute('transform', 'rotate(' + rDeg.toFixed(1) + ' 19 19)');

        const sPulse = mode === 'scale' ? 1 + Math.sin(elapsed * 4.4) * 0.09 : 1;
        scaleG.setAttribute(
          'transform',
          'translate(19 19) scale(' + sPulse.toFixed(3) + ') translate(-19 -19)'
        );
      });
    `,
  },

  // =========================================================================
  // 221. motion-wireframe-shade-pill
  // =========================================================================
  {
    slug: 'motion-wireframe-shade-pill',
    section: 'motion',
    group: 'creative-media',
    titleZh: '着色与线框视口切换器',
    titleEn: 'Wireframe/Clay/Shaded Pill',
    summaryZh: '极简白瓷三维视口着色胶囊，平滑切换球体的线框网格、工作室白模与高光钴蓝 PBR 金属视图。',
    summaryEn: 'Crisp studio shader card transitioning a 3D sphere seamlessly across Wireframe, Clay, and glossy PBR Shaded modes.',
    tags: ['设计工具', '3D 动效'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'light',
    params: [
      {
        key: 'mode', labelZh: '着色模式', labelEn: 'Shading Mode', type: 'select', defaultValue: 'clay',
        options: [
          { value: 'wireframe', labelZh: '线框 Wire', labelEn: 'Wireframe' },
          { value: 'clay', labelZh: '白模 Clay', labelEn: 'Clay' },
          { value: 'shaded', labelZh: '金属 PBR', labelEn: 'Shaded' },
        ],
      },
      { key: 'accent', labelZh: 'PBR 材质色', labelEn: 'Material Accent', type: 'color', defaultValue: '#0a7aff' },
    ],
    html: `
      <div class="ws-card" id="ws-card">
        <canvas id="ws-cv" width="216" height="168"></canvas>
        <div class="ws-pill" id="ws-pill">
          <div class="ws-thumb" id="ws-thumb"></div>
          <button class="ws-btn" data-m="wireframe" data-i="0" aria-label="Wireframe">
            <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
              <circle cx="9" cy="9" r="6.5" stroke="currentColor" stroke-width="1.3"/>
              <ellipse cx="9" cy="9" rx="3.1" ry="6.5" stroke="currentColor" stroke-width="1.1"/>
              <line x1="2.5" y1="9" x2="15.5" y2="9" stroke="currentColor" stroke-width="1.1"/>
            </svg>
          </button>
          <button class="ws-btn active" data-m="clay" data-i="1" aria-label="Clay">
            <span class="ws-dot clay"></span>
          </button>
          <button class="ws-btn" data-m="shaded" data-i="2" aria-label="Shaded PBR">
            <span class="ws-dot shaded"></span>
          </button>
        </div>
      </div>
    `,
    css: `
      .ws-card {
        width: 242px;
        padding: 18px 13px 16px;
        border-radius: 28px;
        background: #ffffff;
        border: 1px solid rgba(15,23,42,0.06);
        box-shadow: 0 22px 52px rgba(15,23,42,0.09), 0 2px 8px rgba(15,23,42,0.04);
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 6px;
      }
      [data-theme="dark"] .ws-card {
        background: #14171f;
        border-color: rgba(255,255,255,0.08);
        box-shadow: 0 22px 56px rgba(0,0,0,0.52);
      }
      #ws-cv {
        width: 216px;
        height: 168px;
        display: block;
        cursor: pointer;
      }
      .ws-pill {
        position: relative;
        display: grid;
        grid-template-columns: repeat(3, 34px);
        gap: 4px;
        padding: 4px;
        border-radius: 99px;
        background: #f1f5f9;
        border: 1px solid rgba(15,23,42,0.06);
        box-shadow: inset 0 1px 3px rgba(15,23,42,0.06);
      }
      [data-theme="dark"] .ws-pill {
        background: #0b0d12;
        border-color: rgba(255,255,255,0.08);
      }
      .ws-thumb {
        position: absolute;
        top: 4px;
        left: 4px;
        width: 34px;
        height: 28px;
        border-radius: 99px;
        background: #ffffff;
        box-shadow: 0 2px 8px rgba(15,23,42,0.12), 0 0 0 1.5px color-mix(in srgb, var(--accent) 45%, transparent);
        pointer-events: none;
      }
      [data-theme="dark"] .ws-thumb {
        background: #1f2533;
        box-shadow: 0 2px 10px rgba(0,0,0,0.45), 0 0 0 1.5px color-mix(in srgb, var(--accent) 60%, transparent);
      }
      .ws-btn {
        position: relative;
        z-index: 2;
        width: 34px;
        height: 28px;
        border: none;
        background: transparent;
        color: #64748b;
        display: grid;
        place-items: center;
        cursor: pointer;
        border-radius: 99px;
        padding: 0;
        transition: color 180ms ease;
      }
      .ws-btn.active { color: var(--accent); }
      .ws-dot {
        width: 14px;
        height: 14px;
        border-radius: 50%;
        display: block;
      }
      .ws-dot.clay {
        background: radial-gradient(circle at 35% 30%, #ffffff 0%, #dbe2ec 62%, #94a3b8 100%);
        box-shadow: inset 0 0 0 1px rgba(15,23,42,0.12);
      }
      .ws-dot.shaded {
        background: radial-gradient(circle at 32% 28%, #e0f2fe 0%, var(--accent) 46%, #0a1e5e 100%);
        box-shadow: 0 2px 6px color-mix(in srgb, var(--accent) 45%, transparent);
      }
    `,
    js: `
      const card = document.getElementById('ws-card');
      const cv = document.getElementById('ws-cv');
      const ctx = cv.getContext('2d');
      const thumb = document.getElementById('ws-thumb');
      const btns = Array.from(stage.querySelectorAll('.ws-btn'));
      const idle = FORMA.createIdleController(card, 2600);

      const W = 216, H = 168, CX = W / 2, CY = H / 2 - 4, R = 56;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.scale(dpr, dpr);

      const order = ['wireframe', 'clay', 'shaded'];
      const cycleOrder = ['clay', 'shaded', 'wireframe'];
      let mode = String(FORMA.params.mode || 'clay');
      const spW = new FORMA.Spring(0, { stiffness: 190, damping: 22 });
      const spC = new FORMA.Spring(1, { stiffness: 190, damping: 22 });
      const spS = new FORMA.Spring(0, { stiffness: 190, damping: 22 });
      const spThumb = new FORMA.Spring(38, { stiffness: 280, damping: 24 });
      const spPop = new FORMA.Spring(1, { stiffness: 260, damping: 18 });

      function setMode(m) {
        if (!order.includes(m)) return;
        mode = m;
        const idx = order.indexOf(m);
        spW.set(m === 'wireframe' ? 1 : 0);
        spC.set(m === 'clay' ? 1 : 0);
        spS.set(m === 'shaded' ? 1 : 0);
        spThumb.set(idx * 38);
        spPop.snap(0.93);
        spPop.set(1);
        btns.forEach((b) => b.classList.toggle('active', b.dataset.m === m));
      }
      setMode(mode);

      btns.forEach((b) => b.addEventListener('click', () => { idle.markInput(); setMode(b.dataset.m); }));
      cv.addEventListener('click', () => {
        idle.markInput();
        setMode(cycleOrder[(cycleOrder.indexOf(mode) + 1) % cycleOrder.length]);
      });
      FORMA.onUpdate(({ reason, params }) => {
        if (reason === 'params' || reason === 'reset') setMode(String(params.mode || 'clay'));
      });

      let last = 0;
      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle && elapsed - last > 1.25) {
          last = elapsed;
          setMode(cycleOrder[(cycleOrder.indexOf(mode) + 1) % cycleOrder.length]);
        }
        const wA = FORMA.clamp(spW.step(dt), 0, 1);
        const cA = FORMA.clamp(spC.step(dt), 0, 1);
        const sA = FORMA.clamp(spS.step(dt), 0, 1);
        const tx = spThumb.step(dt);
        const pop = spPop.step(dt);
        const accent = String(FORMA.params.accent || '#0a7aff');
        const dark = FORMA.theme === 'dark';
        const rot = elapsed * 0.65;

        thumb.style.transform = 'translate3d(' + tx.toFixed(2) + 'px,0,0)';
        ctx.clearRect(0, 0, W, H);

        // Soft studio floor contact shadow
        const shCol = sA > 0.4 ? 'rgba(10, 122, 255, ' + (0.24 * sA + 0.08).toFixed(2) + ')' : 'rgba(15, 23, 42, 0.14)';
        const sh = ctx.createRadialGradient(CX, CY + R + 12, 2, CX, CY + R + 12, 48);
        sh.addColorStop(0, shCol);
        sh.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = sh;
        ctx.beginPath();
        ctx.ellipse(CX, CY + R + 12, 46, 10, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.save();
        ctx.translate(CX, CY);
        ctx.scale(pop, pop);

        // 1. Matte Studio Clay pass
        if (cA > 0.01) {
          ctx.save();
          ctx.globalAlpha = cA;
          const cg = ctx.createRadialGradient(-18, -22, 4, 0, 0, R * 1.08);
          cg.addColorStop(0, '#ffffff');
          cg.addColorStop(0.55, '#e8eef6');
          cg.addColorStop(0.86, '#c2cedf');
          cg.addColorStop(1, '#94a3b8');
          ctx.fillStyle = cg;
          ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = 'rgba(148,163,184,0.45)';
          ctx.lineWidth = 1.2;
          ctx.stroke();
          ctx.restore();
        }

        // 2. Shaded Glossy Cobalt PBR pass
        if (sA > 0.01) {
          ctx.save();
          ctx.globalAlpha = sA;
          // Outer ambient bloom
          const halo = ctx.createRadialGradient(0, 0, R * 0.85, 0, 0, R * 1.32);
          halo.addColorStop(0, 'rgba(14,165,233,0.28)');
          halo.addColorStop(1, 'rgba(14,165,233,0)');
          ctx.fillStyle = halo;
          ctx.beginPath(); ctx.arc(0, 0, R * 1.32, 0, Math.PI * 2); ctx.fill();

          const lx = -20 + Math.cos(rot) * 6;
          const ly = -22 + Math.sin(rot * 0.8) * 4;
          const pg = ctx.createRadialGradient(lx, ly, 3, 0, 0, R);
          pg.addColorStop(0, '#ffffff');
          pg.addColorStop(0.18, '#7dd3fc');
          pg.addColorStop(0.48, accent);
          pg.addColorStop(0.84, '#08276b');
          pg.addColorStop(1, '#041235');
          ctx.fillStyle = pg;
          ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2); ctx.fill();

          // Sharp key specular oval
          ctx.fillStyle = 'rgba(255,255,255,0.88)';
          ctx.beginPath();
          ctx.ellipse(lx + 4, ly + 4, 11, 7, -0.55, 0, Math.PI * 2);
          ctx.fill();

          // Lower rim bounce light
          const rim = ctx.createRadialGradient(14, 34, 2, 0, 0, R);
          rim.addColorStop(0, 'rgba(56,189,248,0.45)');
          rim.addColorStop(0.5, 'rgba(56,189,248,0)');
          ctx.fillStyle = rim;
          ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
        }

        // 3. Architectural Wireframe pass (frosted pale-blue translucent body + crisp spherical grid)
        if (wA > 0.01) {
          ctx.save();
          ctx.globalAlpha = wA;
          // Soft translucent studio blue spherical body underneath wireframe
          const wg = ctx.createRadialGradient(-18, -22, 4, 0, 0, R * 1.06);
          if (dark) {
            wg.addColorStop(0, 'rgba(186,230,253,0.28)');
            wg.addColorStop(0.55, 'rgba(56,189,248,0.16)');
            wg.addColorStop(1, 'rgba(15,23,42,0.52)');
          } else {
            wg.addColorStop(0, '#ffffff');
            wg.addColorStop(0.45, '#e8f1fd');
            wg.addColorStop(0.82, '#c5daf7');
            wg.addColorStop(1, '#a8c4ec');
          }
          ctx.fillStyle = wg;
          ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2); ctx.fill();

          ctx.save();
          ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2); ctx.clip();

          // Subtle curved back-hemisphere lines
          const backStroke = dark ? 'rgba(147,197,253,0.24)' : 'rgba(59,105,175,0.22)';
          const frontStroke = dark ? 'rgba(186,230,253,0.68)' : 'rgba(51,88,148,0.58)';

          // Latitude parallels (curved front/back arcs)
          [-0.64, -0.32, 0, 0.32, 0.64].forEach((f) => {
            const y = f * R;
            const r = Math.sqrt(Math.max(0, R * R - y * y));
            const ry = r * 0.28;
            ctx.strokeStyle = backStroke;
            ctx.lineWidth = 0.9;
            ctx.beginPath();
            ctx.ellipse(0, y, r, ry, 0, Math.PI, Math.PI * 2);
            ctx.stroke();

            ctx.strokeStyle = frontStroke;
            ctx.lineWidth = f === 0 ? 1.25 : 1.0;
            ctx.beginPath();
            ctx.ellipse(0, y, r, ry, 0, 0, Math.PI);
            ctx.stroke();
          });

          // Rotating meridians
          for (let j = 0; j < 4; j++) {
            const a = rot + (j * Math.PI) / 4;
            const rx = Math.abs(Math.cos(a)) * R;
            ctx.strokeStyle = frontStroke;
            ctx.lineWidth = 1.0;
            ctx.beginPath();
            ctx.ellipse(0, 0, Math.max(1.2, rx), R, 0, 0, Math.PI * 2);
            ctx.stroke();
          }
          ctx.restore();

          // Soft specular glass sheen on top-left
          const wSpec = ctx.createRadialGradient(-20, -22, 2, -16, -18, R * 0.62);
          wSpec.addColorStop(0, 'rgba(255,255,255,0.65)');
          wSpec.addColorStop(1, 'rgba(255,255,255,0)');
          ctx.fillStyle = wSpec;
          ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2); ctx.fill();

          // Crisp outer silhouette ring
          ctx.strokeStyle = dark ? 'rgba(186,230,253,0.75)' : 'rgba(59,98,162,0.65)';
          ctx.lineWidth = 1.3;
          ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2); ctx.stroke();
          ctx.restore();
        }

        ctx.restore();
      });
    `,
  },

  // =========================================================================
  // 222. motion-fov-focal-slider
  // =========================================================================
  {
    slug: 'motion-fov-focal-slider',
    section: 'motion',
    group: 'creative-media',
    titleZh: '镜头焦距 24-85mm 滑控条',
    titleEn: 'Focal Length 24–85mm Slider',
    summaryZh: '交互式光学焦距滑控条（24mm–85mm），实时重塑侧视三维光学视锥开角、视场角读数与标尺滑钮。',
    summaryEn: 'Optical focal length scrubber (24–85mm) dynamically narrowing a volumetric 3D camera frustum and live FOV readout.',
    tags: ['设计工具', '3D 动效'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'dark',
    params: [
      { key: 'focal', labelZh: '焦距 mm', labelEn: 'Focal (mm)', type: 'range', defaultValue: 25, min: 24, max: 85, step: 1, unit: 'mm' },
      { key: 'accent', labelZh: '视锥光色', labelEn: 'Frustum Accent', type: 'color', defaultValue: '#3b9eff' },
    ],
    html: `
      <div class="fv-card" id="fv-card">
        <div class="fv-vp">
          <canvas id="fv-cv" width="320" height="146"></canvas>
          <span class="fv-fov mono" id="fv-fov"><i></i>FOV 73.6°</span>
          <span class="fv-mm mono" id="fv-mm">25mm</span>
        </div>
        <div class="fv-bar" id="fv-bar">
          <div class="fv-ticks"></div>
          <div class="fv-track" id="fv-track">
            <div class="fv-fill" id="fv-fill"></div>
            <div class="fv-thumb" id="fv-thumb"><i></i></div>
          </div>
          <div class="fv-marks mono">
            <span data-v="24">24mm</span>
            <span data-v="50">50mm</span>
            <span data-v="85">85mm</span>
          </div>
        </div>
      </div>
    `,
    css: `
      .fv-card {
        width: 348px;
        background: linear-gradient(180deg, #11151d 0%, #090b10 100%);
        border: 1px solid rgba(255,255,255,0.09);
        border-radius: 22px;
        padding: 13px 14px 14px;
        box-shadow: 0 24px 58px rgba(0,0,0,0.65), inset 0 1px 0 rgba(255,255,255,0.08);
      }
      [data-theme="light"] .fv-card {
        background: #ffffff;
        border-color: rgba(15,23,42,0.09);
        box-shadow: 0 16px 38px rgba(15,23,42,0.1);
      }
      .fv-vp {
        position: relative;
        border-radius: 14px;
        overflow: hidden;
        background: radial-gradient(circle at 26% 52%, #0e1828 0%, #06080d 76%);
        border: 1px solid rgba(255,255,255,0.08);
      }
      #fv-cv { width: 320px; height: 146px; display: block; }
      .fv-fov {
        position: absolute;
        left: 11px;
        top: 10px;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-size: 9px;
        font-weight: 700;
        letter-spacing: 0.08em;
        color: rgba(226,232,240,0.78);
      }
      .fv-fov i {
        width: 5px;
        height: 5px;
        border-radius: 50%;
        background: var(--accent);
        box-shadow: 0 0 8px var(--accent);
      }
      .fv-mm {
        position: absolute;
        right: 10px;
        top: 8px;
        font-size: 10px;
        font-weight: 700;
        color: #f8fafc;
        background: rgba(15,23,42,0.72);
        border: 1px solid rgba(255,255,255,0.12);
        padding: 3px 8px;
        border-radius: 7px;
      }
      .fv-bar {
        position: relative;
        margin-top: 14px;
        padding: 8px 4px 0;
        cursor: ew-resize;
        touch-action: none;
      }
      .fv-ticks {
        position: absolute;
        left: 4px;
        right: 4px;
        top: 0;
        height: 5px;
        background-image: repeating-linear-gradient(
          90deg,
          rgba(148,163,184,0.32) 0 1px,
          transparent 1px 12px
        );
      }
      .fv-track {
        position: relative;
        height: 4px;
        border-radius: 99px;
        background: rgba(148,163,184,0.18);
      }
      .fv-fill {
        position: absolute;
        inset: 0 auto 0 0;
        border-radius: 99px;
        background: linear-gradient(90deg, color-mix(in srgb, var(--accent) 55%, #1d4ed8), var(--accent));
        box-shadow: 0 0 12px color-mix(in srgb, var(--accent) 55%, transparent);
      }
      .fv-thumb {
        position: absolute;
        top: 50%;
        width: 16px;
        height: 22px;
        border-radius: 7px;
        background: #0f172a;
        border: 1.5px solid var(--accent);
        transform: translate(-50%, -50%);
        box-shadow: 0 0 16px color-mix(in srgb, var(--accent) 55%, transparent), 0 4px 10px rgba(0,0,0,0.45);
        display: grid;
        place-items: center;
      }
      .fv-thumb i {
        width: 2px;
        height: 10px;
        border-radius: 2px;
        background: #ffffff;
      }
      .fv-marks {
        display: flex;
        justify-content: space-between;
        margin-top: 12px;
        font-size: 9px;
        font-weight: 700;
        color: rgba(148,163,184,0.55);
      }
      .fv-marks span.near { color: #f8fafc; }
      [data-theme="light"] .fv-marks span.near { color: #0f172a; }
    `,
    js: `
      const card = document.getElementById('fv-card');
      const cv = document.getElementById('fv-cv');
      const ctx = cv.getContext('2d');
      const bar = document.getElementById('fv-bar');
      const track = document.getElementById('fv-track');
      const fill = document.getElementById('fv-fill');
      const thumb = document.getElementById('fv-thumb');
      const fovEl = document.getElementById('fv-fov');
      const mmEl = document.getElementById('fv-mm');
      const markEls = Array.from(stage.querySelectorAll('.fv-marks span'));
      const idle = FORMA.createIdleController(card, 2500);

      const W = 320, H = 146;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.scale(dpr, dpr);

      const spF = new FORMA.Spring(Number(FORMA.params.focal) || 25, { stiffness: 180, damping: 22 });
      let down = false;
      function scrub(e) {
        const r = track.getBoundingClientRect();
        const t = FORMA.clamp((e.clientX - r.left) / r.width, 0, 1);
        spF.set(24 + t * 61);
      }
      bar.addEventListener('pointerdown', (e) => { down = true; idle.markInput(); bar.setPointerCapture(e.pointerId); scrub(e); });
      bar.addEventListener('pointermove', (e) => { if (down) { idle.markInput(); scrub(e); } });
      window.addEventListener('pointerup', () => { down = false; });

      FORMA.onUpdate(({ reason, params }) => {
        if (reason === 'params' || reason === 'reset') spF.set(Number(params.focal) || 25);
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          // Smooth sweep from 24mm -> 85mm -> 24mm
          const phase = (elapsed * 0.34) % 2;
          const tri = phase <= 1 ? phase : 2 - phase;
          const eased = tri * tri * (3 - 2 * tri);
          spF.set(24 + eased * 61);
        }
        const focal = FORMA.clamp(spF.step(dt), 24, 85);
        const fovRad = 2 * Math.atan(18 / focal);
        const fovDeg = (fovRad * 180) / Math.PI;
        const accent = String(FORMA.params.accent || '#3b9eff');

        ctx.clearRect(0, 0, W, H);

        // Subtle perspective ground lines
        ctx.strokeStyle = 'rgba(148,163,184,0.06)';
        ctx.lineWidth = 1;
        for (let g = 0; g < 5; g++) {
          const gy = 26 + g * 24;
          ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke();
        }

        // Camera optical origin on left, frustum projecting right
        const ox = 66, oy = H / 2 + 4;
        const fx = 262; // far plane center x
        const spreadH = FORMA.clamp(Math.tan(fovRad * 0.5) * 62, 13, 46);
        const depthDx = 18;
        const depthDy = spreadH * 0.22;

        // 4 corners of far rectangular plane in 3D isometric tilt
        const cTL = [fx - depthDx, oy - spreadH + depthDy];
        const cTR = [fx + depthDx, oy - spreadH - depthDy];
        const cBR = [fx + depthDx, oy + spreadH - depthDy];
        const cBL = [fx - depthDx, oy + spreadH + depthDy];

        // Volumetric cone fill
        const cg = ctx.createLinearGradient(ox, oy, fx + depthDx, oy);
        cg.addColorStop(0, 'rgba(59,158,255,0.28)');
        cg.addColorStop(0.6, 'rgba(59,158,255,0.10)');
        cg.addColorStop(1, 'rgba(59,158,255,0.04)');
        ctx.fillStyle = cg;
        ctx.beginPath();
        ctx.moveTo(ox, oy);
        ctx.lineTo(cTR[0], cTR[1]);
        ctx.lineTo(cBR[0], cBR[1]);
        ctx.lineTo(cBL[0], cBL[1]);
        ctx.closePath();
        ctx.fill();

        // Far plane translucent glass face
        ctx.fillStyle = 'rgba(59,158,255,0.09)';
        ctx.beginPath();
        ctx.moveTo(cTL[0], cTL[1]); ctx.lineTo(cTR[0], cTR[1]);
        ctx.lineTo(cBR[0], cBR[1]); ctx.lineTo(cBL[0], cBL[1]);
        ctx.closePath();
        ctx.fill();

        // Wireframe frustum rays
        ctx.strokeStyle = accent;
        ctx.lineWidth = 1.1;
        [cTL, cTR, cBR, cBL].forEach((pt, idx) => {
          ctx.globalAlpha = idx === 0 || idx === 3 ? 0.55 : 0.32;
          ctx.beginPath();
          ctx.moveTo(ox, oy);
          ctx.lineTo(pt[0], pt[1]);
          ctx.stroke();
        });

        // Far plane crisp outline
        ctx.globalAlpha = 0.82;
        ctx.lineWidth = 1.35;
        ctx.beginPath();
        ctx.moveTo(cTL[0], cTL[1]); ctx.lineTo(cTR[0], cTR[1]);
        ctx.lineTo(cBR[0], cBR[1]); ctx.lineTo(cBL[0], cBL[1]);
        ctx.closePath();
        ctx.stroke();

        // Rotating 3D wireframe octahedron subject suspended inside the cone
        const sx = 192, sy = oy;
        const sr = 12 + (focal - 24) * 0.05;
        const ang = elapsed * 0.9;
        const ring = [0, 1, 2, 3].map((k) => {
          const a = ang + (k * Math.PI) / 2;
          return [sx + Math.cos(a) * sr, sy + Math.sin(a) * sr * 0.42];
        });
        const topP = [sx, sy - sr * 1.1];
        const botP = [sx, sy + sr * 1.1];
        ctx.strokeStyle = 'rgba(224,242,254,0.82)';
        ctx.globalAlpha = 0.85;
        ctx.lineWidth = 1.1;
        ring.forEach((p, i) => {
          const n = ring[(i + 1) % 4];
          ctx.beginPath();
          ctx.moveTo(topP[0], topP[1]); ctx.lineTo(p[0], p[1]); ctx.lineTo(botP[0], botP[1]);
          ctx.moveTo(p[0], p[1]); ctx.lineTo(n[0], n[1]);
          ctx.stroke();
        });

        // Center optical axis dashed line
        ctx.setLineDash([3, 4]);
        ctx.strokeStyle = 'rgba(255,255,255,0.22)';
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(fx, oy); ctx.stroke();
        ctx.setLineDash([]);

        // Glowing camera lens origin point
        ctx.globalAlpha = 1;
        const lg = ctx.createRadialGradient(ox, oy, 1, ox, oy, 18);
        lg.addColorStop(0, '#ffffff');
        lg.addColorStop(0.28, accent);
        lg.addColorStop(1, 'rgba(59,158,255,0)');
        ctx.fillStyle = lg;
        ctx.beginPath(); ctx.arc(ox, oy, 18, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.arc(ox, oy, 3, 0, Math.PI * 2); ctx.fill();

        const pct = ((focal - 24) / 61) * 100;
        fill.style.width = pct.toFixed(2) + '%';
        thumb.style.left = pct.toFixed(2) + '%';
        fovEl.innerHTML = '<i></i>FOV ' + fovDeg.toFixed(1) + '°';
        mmEl.textContent = Math.round(focal) + 'mm';
        markEls.forEach((el) => {
          el.classList.toggle('near', Math.abs(focal - Number(el.dataset.v)) < 12);
        });
      });
    `,
  },

  // =========================================================================
  // 223. motion-keyframe-diamond-bar
  // =========================================================================
  {
    slug: 'motion-keyframe-diamond-bar',
    section: 'motion',
    group: 'creative-media',
    titleZh: '关键帧菱形缓动轨道',
    titleEn: 'Keyframe Diamond Track',
    summaryZh: '极简白瓷动效关键帧轨道条，含实时贝塞尔缓动曲线窗、可拖拽菱形关键帧与蓝光吸附播放头。',
    summaryEn: 'Crisp studio keyframe bar with live Bezier easing preview, draggable diamond markers, and luminous playhead.',
    tags: ['设计工具', '弹簧动画'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '关键帧高亮', labelEn: 'Keyframe Color', type: 'color', defaultValue: '#007aff' },
      { key: 'playheadSpeed', labelZh: '播放倍速', labelEn: 'Playhead Speed', type: 'range', defaultValue: 0.28, min: 0.1, max: 0.7, step: 0.04 },
    ],
    html: `
      <div class="kf-card" id="kf-card">
        <div class="kf-glow" id="kf-glow"></div>
        <div class="kf-top">
          <div class="kf-curve-box">
            <canvas id="kf-curve" width="76" height="36"></canvas>
          </div>
          <div class="kf-props">
            <div class="kf-prop-row">
              <div class="kf-prop-rail"><div class="kf-prop-dot" id="kf-pd0"></div></div>
              <div class="kf-dots" id="kf-dots"><i></i><i></i><i></i></div>
            </div>
            <div class="kf-prop-row">
              <div class="kf-prop-rail full"><div class="kf-prop-pill" id="kf-pp"></div></div>
            </div>
          </div>
        </div>
        <div class="kf-track-area" id="kf-tracks">
          <div class="kf-ruler"></div>
          <div class="kf-rail">
            <div class="kf-fill" id="kf-fill"></div>
          </div>
          <div class="kf-playhead" id="kf-ph"><i></i></div>
        </div>
      </div>
    `,
    css: `
      .kf-card {
        position: relative;
        width: 360px;
        background: rgba(255,255,255,0.94);
        border: 1px solid rgba(15,23,42,0.055);
        border-radius: 22px;
        padding: 14px 16px 16px;
        box-shadow: 0 18px 42px rgba(15,23,42,0.065), 0 2px 6px rgba(15,23,42,0.03), inset 0 1px 0 rgba(255,255,255,0.95);
      }
      .kf-glow {
        position: absolute;
        bottom: -14px;
        left: 20%;
        width: 84px;
        height: 28px;
        border-radius: 50%;
        background: radial-gradient(circle, color-mix(in srgb, var(--accent) 42%, transparent) 0%, transparent 72%);
        filter: blur(12px);
        transform: translateX(-50%);
        pointer-events: none;
        z-index: -1;
      }
      [data-theme="dark"] .kf-card {
        background: #141720;
        border-color: rgba(255,255,255,0.09);
        box-shadow: 0 20px 52px rgba(0,0,0,0.52);
      }
      .kf-top {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-bottom: 12px;
      }
      .kf-curve-box {
        width: 76px;
        height: 36px;
        border-radius: 10px;
        background: #f4f8ff;
        border: 1px solid rgba(0,122,255,0.12);
        overflow: hidden;
        flex-shrink: 0;
      }
      [data-theme="dark"] .kf-curve-box {
        background: rgba(56,189,248,0.08);
        border-color: rgba(56,189,248,0.18);
      }
      #kf-curve { width: 76px; height: 36px; display: block; }
      .kf-props {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 9px;
      }
      .kf-prop-row {
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .kf-prop-rail {
        position: relative;
        flex: 1;
        height: 5px;
        border-radius: 99px;
        background: #edf2f7;
        overflow: hidden;
      }
      [data-theme="dark"] .kf-prop-rail { background: rgba(255,255,255,0.08); }
      .kf-prop-dot {
        position: absolute;
        top: 0;
        bottom: 0;
        width: 24%;
        border-radius: 99px;
        background: rgba(148,163,184,0.45);
      }
      .kf-prop-pill {
        position: absolute;
        top: 0;
        bottom: 0;
        width: 26px;
        border-radius: 99px;
        background: var(--accent);
        box-shadow: 0 0 10px color-mix(in srgb, var(--accent) 45%, transparent);
        transform: translateX(-50%);
      }
      .kf-dots {
        display: flex;
        gap: 5px;
      }
      .kf-dots i {
        display: block;
        width: 5px;
        height: 5px;
        border-radius: 50%;
        background: #cbd5e1;
        transition: background-color 180ms ease, transform 180ms ease;
      }
      [data-theme="dark"] .kf-dots i { background: rgba(255,255,255,0.2); }
      .kf-dots i.on {
        background: var(--accent);
        transform: scale(1.25);
        box-shadow: 0 0 8px var(--accent);
      }
      .kf-track-area {
        position: relative;
        height: 40px;
        border-radius: 12px;
        background: #f8fafc;
        border: 1px solid rgba(15,23,42,0.06);
        cursor: ew-resize;
        touch-action: none;
      }
      [data-theme="dark"] .kf-track-area {
        background: #0d1017;
        border-color: rgba(255,255,255,0.07);
      }
      .kf-ruler {
        position: absolute;
        left: 14px;
        right: 14px;
        top: 5px;
        height: 5px;
        background-image: repeating-linear-gradient(
          90deg,
          rgba(148,163,184,0.38) 0 1px,
          transparent 1px 16px
        );
      }
      .kf-rail {
        position: absolute;
        left: 14px;
        right: 14px;
        top: 23px;
        height: 3px;
        border-radius: 99px;
        background: #e2e8f0;
      }
      [data-theme="dark"] .kf-rail { background: rgba(255,255,255,0.12); }
      .kf-fill {
        position: absolute;
        inset: 0 auto 0 0;
        border-radius: 99px;
        background: linear-gradient(90deg, color-mix(in srgb, var(--accent) 45%, #60a5fa), var(--accent));
      }
      .kf-dia {
        position: absolute;
        top: 24.5px;
        width: 10px;
        height: 10px;
        border-radius: 2.5px;
        background: #ffffff;
        border: 1.7px solid #94a3b8;
        transform: translate(-50%, -50%) rotate(45deg);
        cursor: ew-resize;
        z-index: 3;
        transition: border-color 150ms ease, background-color 150ms ease, box-shadow 180ms ease, transform 180ms cubic-bezier(0.34,1.5,0.64,1);
      }
      [data-theme="dark"] .kf-dia { background: #1e293b; border-color: #64748b; }
      .kf-dia.hit {
        background: var(--accent);
        border-color: #ffffff;
        transform: translate(-50%, -50%) rotate(45deg) scale(1.36);
        box-shadow: 0 0 18px color-mix(in srgb, var(--accent) 75%, transparent), 0 0 0 4px color-mix(in srgb, var(--accent) 22%, transparent);
      }
      .kf-playhead {
        position: absolute;
        top: 9px;
        bottom: 5px;
        width: 1.6px;
        border-radius: 2px;
        background: var(--accent);
        box-shadow: 0 0 10px color-mix(in srgb, var(--accent) 65%, transparent);
        pointer-events: none;
        z-index: 4;
        transform: translateX(-50%);
      }
      .kf-playhead i {
        position: absolute;
        top: -3.5px;
        left: 50%;
        transform: translateX(-50%);
        width: 6.5px;
        height: 6.5px;
        border-radius: 50%;
        background: var(--accent);
        box-shadow: 0 0 8px color-mix(in srgb, var(--accent) 75%, transparent);
      }
    `,
    js: `
      const tracks = document.getElementById('kf-tracks');
      const fill = document.getElementById('kf-fill');
      const ph = document.getElementById('kf-ph');
      const glowEl = document.getElementById('kf-glow');
      const pp = document.getElementById('kf-pp');
      const pd0 = document.getElementById('kf-pd0');
      const dotEls = Array.from(document.getElementById('kf-dots').children);
      const cCv = document.getElementById('kf-curve');
      const cCtx = cCv.getContext('2d');
      const idle = FORMA.createIdleController(tracks, 2400);

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cCv.width = 76 * dpr; cCv.height = 36 * dpr;
      cCtx.scale(dpr, dpr);

      const kfs = [{ pos: 0.16 }, { pos: 0.50 }, { pos: 0.84 }];
      let dragKf = null, scrubPh = false, phPos = 0.22;

      kfs.forEach((k) => {
        const el = document.createElement('div');
        el.className = 'kf-dia';
        k.el = el;
        el.addEventListener('pointerdown', (e) => {
          e.stopPropagation();
          idle.markInput();
          dragKf = k;
          el.setPointerCapture(e.pointerId);
        });
        tracks.appendChild(el);
      });

      function trackPct(clientX) {
        const r = tracks.getBoundingClientRect();
        return FORMA.clamp((clientX - (r.left + 14)) / (r.width - 28), 0.02, 0.98);
      }

      tracks.addEventListener('pointerdown', (e) => {
        if (dragKf) return;
        idle.markInput();
        scrubPh = true;
        phPos = trackPct(e.clientX);
        tracks.setPointerCapture(e.pointerId);
      });
      tracks.addEventListener('pointermove', (e) => {
        const p = trackPct(e.clientX);
        if (dragKf) { idle.markInput(); dragKf.pos = FORMA.clamp(p, 0.06, 0.94); }
        else if (scrubPh) { idle.markInput(); phPos = p; }
      });
      window.addEventListener('pointerup', () => { dragKf = null; scrubPh = false; });

      function easeInOutCubic(t) {
        return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      }

      FORMA.createLoop(({ dt }) => {
        if (!scrubPh) {
          phPos = (phPos + dt * (Number(FORMA.params.playheadSpeed) || 0.28)) % 1;
        }
        const accent = String(FORMA.params.accent || '#007aff');
        const railW = tracks.clientWidth - 28;
        const px = 14 + phPos * railW;

        ph.style.left = px.toFixed(1) + 'px';
        glowEl.style.left = (16 + px).toFixed(1) + 'px';
        fill.style.width = (phPos * 100).toFixed(2) + '%';

        const eased = easeInOutCubic(phPos);
        pp.style.left = (10 + eased * 80).toFixed(1) + '%';
        pd0.style.left = (eased * 74).toFixed(1) + '%';

        kfs.forEach((k, i) => {
          const kx = 14 + k.pos * railW;
          k.el.style.left = kx.toFixed(1) + 'px';
          const hit = Math.abs(k.pos - phPos) < 0.065;
          k.el.classList.toggle('hit', hit);
          dotEls[i].classList.toggle('on', phPos >= k.pos - 0.04);
        });

        // Draw Bezier easing preview curve + live bead
        cCtx.clearRect(0, 0, 76, 36);
        cCtx.strokeStyle = 'rgba(148,163,184,0.28)';
        cCtx.lineWidth = 1;
        cCtx.beginPath();
        cCtx.moveTo(8, 28); cCtx.lineTo(68, 28);
        cCtx.stroke();

        cCtx.strokeStyle = accent;
        cCtx.lineWidth = 1.8;
        cCtx.beginPath();
        cCtx.moveTo(8, 28);
        cCtx.bezierCurveTo(34, 28, 42, 8, 68, 8);
        cCtx.stroke();

        const bx = 8 + phPos * 60;
        const by = 28 - eased * 20;
        const bg = cCtx.createRadialGradient(bx, by, 0.5, bx, by, 7);
        bg.addColorStop(0, accent);
        bg.addColorStop(1, 'rgba(0,122,255,0)');
        cCtx.fillStyle = bg;
        cCtx.beginPath(); cCtx.arc(bx, by, 7, 0, Math.PI * 2); cCtx.fill();
        cCtx.fillStyle = '#ffffff';
        cCtx.beginPath(); cCtx.arc(bx, by, 2.3, 0, Math.PI * 2); cCtx.fill();
      });
    `,
  },

  // =========================================================================
  // 224. motion-material-roughness
  // =========================================================================
  {
    slug: 'motion-material-roughness',
    section: 'motion',
    group: 'creative-media',
    titleZh: '材质粗糙度实时球面条',
    titleEn: 'Material Roughness Sphere',
    summaryZh: '暗黑棚级 PBR 粗糙度调节卡，连续平滑地将暗铬金属球体从锐利镜面（0.05）过渡至柔雾缎面（0.95）。',
    summaryEn: 'Dark studio PBR roughness scrubber morphing a metallic horizon sphere from sharp mirror chrome to soft satin.',
    tags: ['设计工具', '光学材质'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'dark',
    params: [
      { key: 'roughness', labelZh: '粗糙度', labelEn: 'Roughness', type: 'range', defaultValue: 0.25, min: 0.05, max: 0.95, step: 0.01 },
      { key: 'tint', labelZh: '环境反射色', labelEn: 'Env Tint', type: 'color', defaultValue: '#3b9eff' },
    ],
    html: `
      <div class="mr-card" id="mr-card">
        <div class="mr-head">
          <span class="mr-title mono">ROUGHNESS</span>
          <span class="mr-val mono" id="mr-val">0.25</span>
        </div>
        <canvas id="mr-cv" width="256" height="148"></canvas>
        <div class="mr-ctrl" id="mr-row">
          <div class="mr-ends mono">
            <span id="mr-e0">MIRROR</span>
            <span id="mr-e1">SATIN</span>
          </div>
          <div class="mr-track" id="mr-track">
            <div class="mr-fill" id="mr-fill"></div>
            <div class="mr-thumb" id="mr-thumb"></div>
          </div>
          <div class="mr-ticks"></div>
        </div>
      </div>
    `,
    css: `
      .mr-card {
        width: 312px;
        background: linear-gradient(180deg, #131720 0%, #090b10 100%);
        border: 1px solid rgba(255,255,255,0.09);
        border-radius: 22px;
        padding: 14px 16px 15px;
        box-shadow: 0 24px 58px rgba(0,0,0,0.68), inset 0 1px 0 rgba(255,255,255,0.08);
      }
      [data-theme="light"] .mr-card {
        background: #ffffff;
        border-color: rgba(15,23,42,0.09);
        box-shadow: 0 16px 38px rgba(15,23,42,0.1);
      }
      .mr-head {
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      .mr-title {
        font-size: 9px;
        font-weight: 700;
        letter-spacing: 0.14em;
        color: rgba(148,163,184,0.68);
      }
      .mr-val {
        font-size: 11px;
        font-weight: 700;
        color: #f8fafc;
        background: rgba(255,255,255,0.06);
        border: 1px solid rgba(255,255,255,0.1);
        padding: 2px 8px;
        border-radius: 7px;
      }
      [data-theme="light"] .mr-val {
        color: #0f172a;
        background: #f1f5f9;
        border-color: rgba(15,23,42,0.08);
      }
      #mr-cv {
        width: 252px;
        height: 144px;
        display: block;
        margin: 2px auto 0;
      }
      .mr-ctrl {
        margin-top: 6px;
        cursor: ew-resize;
        touch-action: none;
      }
      .mr-ends {
        display: flex;
        justify-content: space-between;
        font-size: 8px;
        font-weight: 700;
        letter-spacing: 0.1em;
        color: rgba(148,163,184,0.5);
        margin-bottom: 7px;
      }
      .mr-ends span.on { color: #f8fafc; }
      [data-theme="light"] .mr-ends span.on { color: #0f172a; }
      .mr-track {
        position: relative;
        height: 4px;
        border-radius: 99px;
        background: rgba(148,163,184,0.18);
      }
      .mr-fill {
        position: absolute;
        inset: 0 auto 0 0;
        border-radius: 99px;
        background: linear-gradient(90deg, #1d64f2, #38bdf8);
        box-shadow: 0 0 12px rgba(56,189,248,0.55);
      }
      .mr-thumb {
        position: absolute;
        top: 50%;
        width: 15px;
        height: 15px;
        border-radius: 50%;
        background: #0b101b;
        border: 2.5px solid #38bdf8;
        transform: translate(-50%, -50%);
        box-shadow: 0 0 14px rgba(56,189,248,0.75);
      }
      .mr-ticks {
        margin-top: 7px;
        height: 4px;
        background-image: repeating-linear-gradient(
          90deg,
          rgba(148,163,184,0.28) 0 1px,
          transparent 1px 16px
        );
      }
    `,
    js: `
      const card = document.getElementById('mr-card');
      const cv = document.getElementById('mr-cv');
      const ctx = cv.getContext('2d');
      const row = document.getElementById('mr-row');
      const track = document.getElementById('mr-track');
      const fill = document.getElementById('mr-fill');
      const thumb = document.getElementById('mr-thumb');
      const valEl = document.getElementById('mr-val');
      const e0 = document.getElementById('mr-e0'), e1 = document.getElementById('mr-e1');
      const idle = FORMA.createIdleController(card, 2400);

      const W = 252, H = 144, CX = W / 2, CY = H / 2 - 2, R = 56;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.scale(dpr, dpr);

      const spR = new FORMA.Spring(Number(FORMA.params.roughness) || 0.25, { stiffness: 190, damping: 22 });
      let down = false;
      function setPtr(e) {
        const r = track.getBoundingClientRect();
        spR.set(0.05 + FORMA.clamp((e.clientX - r.left) / r.width, 0, 1) * 0.9);
      }
      row.addEventListener('pointerdown', (e) => { down = true; idle.markInput(); row.setPointerCapture(e.pointerId); setPtr(e); });
      row.addEventListener('pointermove', (e) => { if (down) { idle.markInput(); setPtr(e); } });
      window.addEventListener('pointerup', () => { down = false; });

      FORMA.onUpdate(({ reason, params }) => {
        if (reason === 'params' || reason === 'reset') spR.set(Number(params.roughness) || 0.25);
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          spR.set(0.45 + Math.cos(elapsed * 1.15) * 0.37);
        }
        const rough = FORMA.clamp(spR.step(dt), 0.05, 0.95);
        const gloss = 1 - rough;
        const tint = String(FORMA.params.tint || '#3b9eff');

        ctx.clearRect(0, 0, W, H);

        // Ambient glow behind sphere
        const backGlow = ctx.createRadialGradient(CX, CY, R * 0.7, CX, CY, R * 1.28);
        backGlow.addColorStop(0, 'rgba(59,158,255,' + (0.08 + gloss * 0.14).toFixed(2) + ')');
        backGlow.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = backGlow;
        ctx.beginPath(); ctx.arc(CX, CY, R * 1.28, 0, Math.PI * 2); ctx.fill();

        // Clipped dark metallic PBR sphere
        ctx.save();
        ctx.beginPath(); ctx.arc(CX, CY, R, 0, Math.PI * 2); ctx.clip();

        // Base dark obsidian metal gradient
        const base = ctx.createRadialGradient(CX - 22, CY - 24, 6, CX, CY, R * 1.14);
        base.addColorStop(0, '#334155');
        base.addColorStop(0.45, '#151c29');
        base.addColorStop(0.84, '#090d16');
        base.addColorStop(1, '#04060a');
        ctx.fillStyle = base;
        ctx.fillRect(CX - R, CY - R, R * 2, R * 2);

        // Curved studio horizon reflection on spherical surface (sharp dark chrome when mirror, dissolves smoothly when satin)
        const sharp = Math.pow(gloss, 1.65);
        if (sharp > 0.02) {
          ctx.save();
          ctx.translate(CX, CY);
          ctx.rotate(-0.14);
          ctx.globalAlpha = sharp;

          // Subtle upper sky reflection band fading smoothly above the horizon
          const skyG = ctx.createLinearGradient(0, -R * 0.72, 0, 14);
          skyG.addColorStop(0, 'rgba(148,163,184,0)');
          skyG.addColorStop(0.62, 'rgba(148,163,184,0.12)');
          skyG.addColorStop(0.92, 'rgba(226,232,240,0.28)');
          skyG.addColorStop(1, 'rgba(226,232,240,0)');
          ctx.fillStyle = skyG;
          ctx.beginPath();
          ctx.moveTo(-R - 6, -R - 6);
          ctx.lineTo(R + 6, -R - 6);
          ctx.lineTo(R + 6, -3);
          ctx.quadraticCurveTo(0, 12, -R - 6, -3);
          ctx.closePath();
          ctx.fill();

          // Dark obsidian ground reflection curving below horizon
          const gndG = ctx.createLinearGradient(0, 0, 0, R);
          gndG.addColorStop(0, 'rgba(4,8,16,0.68)');
          gndG.addColorStop(0.6, 'rgba(8,16,32,0.34)');
          gndG.addColorStop(1, 'rgba(56,189,248,0.16)');
          ctx.fillStyle = gndG;
          ctx.beginPath();
          ctx.moveTo(-R - 6, -2);
          ctx.quadraticCurveTo(0, 13, R + 6, -2);
          ctx.lineTo(R + 6, R + 6);
          ctx.lineTo(-R - 6, R + 6);
          ctx.closePath();
          ctx.fill();

          // Crisp curved chrome horizon highlight line
          ctx.strokeStyle = 'rgba(226,232,240,0.54)';
          ctx.lineWidth = 1.2 + rough * 5;
          ctx.beginPath();
          ctx.moveTo(-R - 4, -2.5);
          ctx.quadraticCurveTo(0, 12.5, R + 4, -2.5);
          ctx.stroke();
          ctx.restore();
        }

        // Broad soft satin diffuse scatter at high roughness
        if (rough > 0.25) {
          const satG = ctx.createRadialGradient(CX - 14, CY - 16, 4, CX, CY, R * 0.95);
          satG.addColorStop(0, 'rgba(203,213,225,' + (rough * 0.22).toFixed(2) + ')');
          satG.addColorStop(0.55, 'rgba(100,116,139,' + (rough * 0.1).toFixed(2) + ')');
          satG.addColorStop(1, 'rgba(15,23,42,0)');
          ctx.fillStyle = satG;
          ctx.fillRect(CX - R, CY - R, R * 2, R * 2);
        }

        // Lower-right cool blue studio bounce reflection
        const bRad = 18 + rough * 30;
        const bg = ctx.createRadialGradient(CX + 22, CY + 24, 2, CX + 20, CY + 22, bRad);
        bg.addColorStop(0, tint);
        bg.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.globalAlpha = 0.24 + gloss * 0.42;
        ctx.fillStyle = bg;
        ctx.beginPath(); ctx.arc(CX, CY, R, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = 1;

        // Upper-left key light specular lobe (tight white highlight when mirror, broad soft satin when rough)
        const sx = CX - 20 + Math.cos(elapsed * 0.7) * 4;
        const sy = CY - 20 + Math.sin(elapsed * 0.5) * 3;
        const specR = 11 + rough * 44;
        const sg = ctx.createRadialGradient(sx, sy, 1, sx, sy, specR);
        sg.addColorStop(0, 'rgba(255,255,255,' + (0.26 + gloss * 0.72).toFixed(2) + ')');
        sg.addColorStop(0.32, 'rgba(226,232,240,' + (0.14 + gloss * 0.34).toFixed(2) + ')');
        sg.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = sg;
        ctx.fillRect(CX - R, CY - R, R * 2, R * 2);

        // Crisp specular rim
        ctx.strokeStyle = 'rgba(226,232,240,' + (0.12 + gloss * 0.38).toFixed(2) + ')';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(CX, CY, R - 1, 0, Math.PI * 2); ctx.stroke();
        ctx.restore();

        const pct = ((rough - 0.05) / 0.9) * 100;
        fill.style.width = pct.toFixed(2) + '%';
        thumb.style.left = pct.toFixed(2) + '%';
        valEl.textContent = rough.toFixed(2);
        e0.classList.toggle('on', rough < 0.45);
        e1.classList.toggle('on', rough >= 0.45);
      });
    `,
  },

  // =========================================================================
  // 225. motion-filmstrip-scrub
  // =========================================================================
  {
    slug: 'motion-filmstrip-scrub',
    section: 'motion',
    group: 'creative-media',
    titleZh: '液态胶片帧刮擦预览条',
    titleEn: 'Filmstrip Scrub Lens',
    summaryZh: '极简白瓷悬浮电影预览镜与暗黑胶片轨道，刮擦时依据速度惯性倾斜预览窗并同步更新专业帧码。',
    summaryEn: 'White frosted cinema loupe with velocity-tilted spring glide above a dark thumbnail filmstrip and live SMPTE timecode.',
    tags: ['弹簧动画', '微交互'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'light',
    params: [
      { key: 'loupeZoom', labelZh: '预览镜尺寸', labelEn: 'Loupe Scale', type: 'range', defaultValue: 1, min: 0.85, max: 1.18, step: 0.05 },
      { key: 'accent', labelZh: '指针高亮', labelEn: 'Playhead Color', type: 'color', defaultValue: '#0a7aff' },
    ],
    html: `
      <div class="fs-wrap" id="fs-wrap">
        <div class="fs-loupe" id="fs-loupe">
          <div class="fs-loupe-vp">
            <canvas id="fs-lcv" width="144" height="78"></canvas>
            <span class="fs-fnum mono" id="fs-fnum">FRAME 012 / 060</span>
            <span class="fs-fps mono">24 FPS</span>
          </div>
          <div class="fs-loupe-foot">
            <span class="fs-tc mono" id="fs-tc"><i></i>00:00:16</span>
            <span class="fs-badge mono">HD</span>
          </div>
          <div class="fs-caret"></div>
        </div>
        <div class="fs-strip" id="fs-strip">
          <canvas id="fs-scv" width="356" height="44"></canvas>
          <div class="fs-head" id="fs-head"><i></i></div>
        </div>
      </div>
    `,
    css: `
      .fs-wrap {
        position: relative;
        width: 372px;
        height: 196px;
        display: flex;
        flex-direction: column;
        justify-content: flex-end;
        touch-action: none;
        cursor: ew-resize;
      }
      .fs-loupe {
        position: absolute;
        top: 6px;
        width: 158px;
        padding: 7px 7px 6px;
        border-radius: 16px;
        background: #ffffff;
        border: 1px solid rgba(15,23,42,0.08);
        box-shadow: 0 18px 42px rgba(15,23,42,0.16), 0 2px 8px rgba(15,23,42,0.06);
        transform-origin: center bottom;
        pointer-events: none;
        will-change: transform;
      }
      [data-theme="dark"] .fs-loupe {
        background: #171b24;
        border-color: rgba(255,255,255,0.12);
        box-shadow: 0 18px 46px rgba(0,0,0,0.62);
      }
      .fs-loupe-vp {
        position: relative;
        width: 144px;
        height: 78px;
        border-radius: 10px;
        overflow: hidden;
        background: #060910;
      }
      #fs-lcv { width: 144px; height: 78px; display: block; }
      .fs-fnum, .fs-fps {
        position: absolute;
        top: 5px;
        font-size: 7px;
        font-weight: 700;
        letter-spacing: 0.06em;
        color: rgba(226,232,240,0.72);
      }
      .fs-fnum { left: 6px; }
      .fs-fps { right: 6px; }
      .fs-loupe-foot {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 6px 3px 1px;
      }
      .fs-tc {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        font-size: 9.5px;
        font-weight: 700;
        color: #0f172a;
      }
      [data-theme="dark"] .fs-tc { color: #f8fafc; }
      .fs-tc i {
        width: 5px;
        height: 5px;
        border-radius: 50%;
        background: var(--accent);
      }
      .fs-badge {
        font-size: 8px;
        font-weight: 800;
        color: var(--accent);
        background: color-mix(in srgb, var(--accent) 12%, transparent);
        padding: 1px 5px;
        border-radius: 4px;
      }
      .fs-caret {
        position: absolute;
        left: 50%;
        bottom: -5px;
        width: 10px;
        height: 10px;
        background: #ffffff;
        border-right: 1px solid rgba(15,23,42,0.08);
        border-bottom: 1px solid rgba(15,23,42,0.08);
        transform: translateX(-50%) rotate(45deg);
      }
      [data-theme="dark"] .fs-caret {
        background: #171b24;
        border-color: rgba(255,255,255,0.12);
      }
      .fs-strip {
        position: relative;
        height: 54px;
        border-radius: 13px;
        background: #0a0d14;
        border: 1px solid rgba(15,23,42,0.12);
        padding: 5px 8px;
        box-shadow: 0 12px 30px rgba(15,23,42,0.14);
      }
      #fs-scv { width: 356px; height: 44px; border-radius: 8px; display: block; }
      .fs-head {
        position: absolute;
        top: -8px;
        bottom: -6px;
        width: 2px;
        background: var(--accent);
        box-shadow: 0 0 10px color-mix(in srgb, var(--accent) 65%, transparent);
        pointer-events: none;
        transform: translateX(-50%);
      }
      .fs-head i {
        position: absolute;
        top: -3px;
        left: 50%;
        transform: translateX(-50%);
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: var(--accent);
        border: 1.5px solid #ffffff;
      }
    `,
    js: `
      const wrap = document.getElementById('fs-wrap');
      const strip = document.getElementById('fs-strip');
      const loupe = document.getElementById('fs-loupe');
      const lcv = document.getElementById('fs-lcv');
      const lctx = lcv.getContext('2d');
      const scv = document.getElementById('fs-scv');
      const sctx = scv.getContext('2d');
      const fnum = document.getElementById('fs-fnum');
      const tc = document.getElementById('fs-tc');
      const head = document.getElementById('fs-head');
      const idle = FORMA.createIdleController(wrap, 2400);

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      lcv.width = 144 * dpr; lcv.height = 78 * dpr; lctx.scale(dpr, dpr);
      scv.width = 356 * dpr; scv.height = 44 * dpr; sctx.scale(dpr, dpr);

      function drawCinemaFrame(ctx, x, y, w, h, t, accent) {
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(x, y, w, h, 4);
        ctx.clip();

        const bg = ctx.createLinearGradient(x, y, x + w, y + h);
        bg.addColorStop(0, '#070b14');
        bg.addColorStop(1, '#0d1829');
        ctx.fillStyle = bg;
        ctx.fillRect(x, y, w, h);

        // Undulating acoustic wave ribbon
        ctx.strokeStyle = 'rgba(125,211,252,0.28)';
        ctx.lineWidth = 0.9;
        for (let k = 0; k < 3; k++) {
          ctx.beginPath();
          for (let px = 0; px <= w; px += 4) {
            const u = px / w;
            const wy = y + h * 0.56 + Math.sin(u * 5.2 + t * 8 + k * 0.6) * (h * 0.22);
            if (px === 0) ctx.moveTo(x + px, wy);
            else ctx.lineTo(x + px, wy);
          }
          ctx.stroke();
        }

        // Floating luminous blue cinema orb
        const ox = x + w * (0.28 + t * 0.44);
        const oy = y + h * (0.52 + Math.sin(t * 6.28) * 0.14);
        const or = Math.min(w, h) * 0.27;
        const glow = ctx.createRadialGradient(ox, oy, 1, ox, oy, or * 2.2);
        glow.addColorStop(0, accent);
        glow.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = glow;
        ctx.beginPath(); ctx.arc(ox, oy, or * 2.2, 0, Math.PI * 2); ctx.fill();

        const orb = ctx.createRadialGradient(ox - or * 0.3, oy - or * 0.3, 1, ox, oy, or);
        orb.addColorStop(0, '#ffffff');
        orb.addColorStop(0.32, '#7dd3fc');
        orb.addColorStop(0.75, accent);
        orb.addColorStop(1, '#082052');
        ctx.fillStyle = orb;
        ctx.beginPath(); ctx.arc(ox, oy, or, 0, Math.PI * 2); ctx.fill();

        ctx.restore();
      }

      const spT = new FORMA.Spring(0.16, { stiffness: 210, damping: 22 });
      function setPtr(e) {
        const r = strip.getBoundingClientRect();
        spT.set(FORMA.clamp((e.clientX - r.left) / r.width, 0.05, 0.95));
      }
      wrap.addEventListener('pointermove', (e) => { idle.markInput(); setPtr(e); });
      wrap.addEventListener('pointerdown', (e) => { idle.markInput(); setPtr(e); });

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          const phase = (elapsed * 0.30) % 2;
          const tri = phase <= 1 ? phase : 2 - phase;
          const eased = tri * tri * (3 - 2 * tri);
          spT.set(0.10 + eased * 0.80);
        }
        const t = FORMA.clamp(spT.step(dt), 0.04, 0.96);
        const tilt = FORMA.clamp(spT.velocity * 4.5, -6, 6);
        const accent = String(FORMA.params.accent || '#0a7aff');
        const zoom = Number(FORMA.params.loupeZoom) || 1;

        // Render 8 miniature filmstrip thumbnails
        sctx.clearRect(0, 0, 356, 44);
        const count = 8, gap = 3, fw = (356 - gap * (count - 1)) / count;
        const activeIdx = Math.min(count - 1, Math.floor(t * count));
        for (let i = 0; i < count; i++) {
          const fx = i * (fw + gap);
          drawCinemaFrame(sctx, fx, 2, fw, 40, (i + 0.5) / count, accent);
          if (i === activeIdx) {
            sctx.strokeStyle = accent;
            sctx.lineWidth = 1.6;
            sctx.strokeRect(fx + 0.8, 2.8, fw - 1.6, 38.4);
          }
        }

        // Render high-res loupe cinema frame
        lctx.clearRect(0, 0, 144, 78);
        drawCinemaFrame(lctx, 0, 0, 144, 78, t, accent);

        const x = 8 + t * 356;
        const lx = FORMA.clamp(x, 82, 372 - 82);
        loupe.style.left = lx.toFixed(1) + 'px';
        loupe.style.transform =
          'translateX(-50%) rotate(' + tilt.toFixed(2) + 'deg) scale(' + zoom.toFixed(2) + ')';
        head.style.left = x.toFixed(1) + 'px';

        const frameIdx = Math.max(1, Math.min(60, Math.round(t * 60)));
        fnum.textContent = 'FRAME ' + String(frameIdx).padStart(3, '0') + ' / 060';
        const totalFrames = Math.round(t * 240);
        const ff = totalFrames % 24;
        const ss = Math.floor(totalFrames / 24);
        tc.innerHTML = '<i></i>00:' + String(ss).padStart(2, '0') + ':' + String(ff).padStart(2, '0');
      });
    `,
  },

  // =========================================================================
  // 226. motion-vinyl-deck
  // =========================================================================
  {
    slug: 'motion-vinyl-deck',
    section: 'motion',
    group: 'creative-media',
    titleZh: '物理黑胶唱盘变速控台',
    titleEn: 'Physical Vinyl Turntable Deck',
    summaryZh: '精密阳极氧化暗黑黑胶唱盘，含微纹光带唱片、S 形金属唱臂抬落摆动、33/45 RPM 切换与 Pitch 变调推子。',
    summaryEn: 'Precision anodized vinyl deck with anisotropic grooved platter, articulated S-tonearm, 33/45 RPM toggle, and pitch fader.',
    tags: ['暗黑质感', '微交互'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'dark',
    params: [
      {
        key: 'rpm', labelZh: '基础转速', labelEn: 'Base RPM', type: 'select', defaultValue: '33',
        options: [
          { value: '33', labelZh: '33 RPM', labelEn: '33 RPM' },
          { value: '45', labelZh: '45 RPM', labelEn: '45 RPM' },
        ],
      },
      { key: 'pitch', labelZh: '变速 Pitch', labelEn: 'Pitch %', type: 'range', defaultValue: 0, min: -12, max: 12, step: 1, unit: '%' },
      { key: 'accent', labelZh: '唱片标色', labelEn: 'Label Color', type: 'color', defaultValue: '#3b9eff' },
    ],
    html: `
      <div class="vn-deck" id="vn-deck">
        <div class="vn-well">
          <div class="vn-platter" id="vn-platter">
            <canvas id="vn-cv" width="192" height="192"></canvas>
          </div>
          <div class="vn-arm-base">
            <div class="vn-arm" id="vn-arm">
              <div class="vn-cw"></div>
              <div class="vn-head"><i></i></div>
            </div>
          </div>
        </div>
        <div class="vn-side">
          <div class="vn-rpm-row">
            <button class="vn-rpm active mono" data-r="33">33</button>
            <button class="vn-rpm mono" data-r="45">45</button>
          </div>
          <div class="vn-pitch-wrap">
            <div class="vn-pticks"></div>
            <div class="vn-pitch" id="vn-pitch">
              <div class="vn-pzero"></div>
              <div class="vn-pknob" id="vn-pknob"><i></i></div>
            </div>
          </div>
          <div class="vn-read mono" id="vn-read">33.3 RPM</div>
          <button class="vn-play on mono" id="vn-play"><i></i>PLAY</button>
        </div>
      </div>
    `,
    css: `
      .vn-deck {
        position: relative;
        width: 354px;
        height: 228px;
        border-radius: 24px;
        background: linear-gradient(160deg, #161922 0%, #0b0d13 100%);
        border: 1px solid rgba(255,255,255,0.09);
        padding: 16px 18px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 14px;
        box-shadow: 0 26px 62px rgba(0,0,0,0.68), inset 0 1px 0 rgba(255,255,255,0.08);
      }
      [data-theme="light"] .vn-deck {
        background: linear-gradient(160deg, #f8fafc 0%, #e2e8f0 100%);
        border-color: rgba(15,23,42,0.1);
        box-shadow: 0 18px 42px rgba(15,23,42,0.14);
      }
      .vn-well {
        position: relative;
        width: 214px;
        height: 196px;
        display: flex;
        align-items: center;
      }
      .vn-platter {
        width: 192px;
        height: 192px;
        border-radius: 50%;
        background: #07080c;
        box-shadow:
          0 10px 28px rgba(0,0,0,0.65),
          0 0 0 2px rgba(255,255,255,0.08),
          inset 0 0 12px rgba(0,0,0,0.8);
        cursor: pointer;
      }
      #vn-cv { width: 100%; height: 100%; border-radius: 50%; display: block; }
      .vn-arm-base {
        position: absolute;
        right: 2px;
        top: 10px;
        width: 30px;
        height: 30px;
        border-radius: 50%;
        background: radial-gradient(circle at 35% 30%, #4b5563, #181c24 72%);
        border: 1.5px solid rgba(255,255,255,0.18);
        box-shadow: 0 6px 14px rgba(0,0,0,0.55);
        z-index: 3;
        pointer-events: none;
      }
      .vn-arm {
        position: absolute;
        left: 13px;
        top: 13px;
        width: 3.5px;
        height: 126px;
        background: linear-gradient(90deg, #64748b, #f8fafc 50%, #475569);
        border-radius: 4px;
        transform-origin: 1.75px 0;
        box-shadow: 0 8px 14px rgba(0,0,0,0.55);
      }
      .vn-cw {
        position: absolute;
        left: -4.5px;
        top: -16px;
        width: 12.5px;
        height: 14px;
        border-radius: 3px;
        background: linear-gradient(90deg, #334155, #94a3b8 50%, #1e293b);
        border: 1px solid rgba(255,255,255,0.2);
      }
      .vn-head {
        position: absolute;
        left: -5px;
        bottom: -8px;
        width: 13px;
        height: 22px;
        border-radius: 3.5px;
        background: linear-gradient(180deg, #272b36, #111319);
        border: 1px solid rgba(255,255,255,0.28);
        transform: rotate(16deg);
      }
      .vn-head i {
        position: absolute;
        left: 50%;
        bottom: 3px;
        transform: translateX(-50%);
        width: 4px;
        height: 4px;
        border-radius: 50%;
        background: var(--accent);
        box-shadow: 0 0 8px var(--accent);
      }
      .vn-side {
        width: 86px;
        height: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: space-between;
      }
      .vn-rpm-row { display: grid; grid-template-columns: 1fr 1fr; gap: 5px; width: 100%; }
      .vn-rpm {
        border: 1px solid rgba(255,255,255,0.09);
        background: rgba(255,255,255,0.05);
        color: rgba(226,232,240,0.62);
        font-size: 10px;
        font-weight: 700;
        padding: 5px 0;
        border-radius: 8px;
        cursor: pointer;
        transition: all 160ms ease;
      }
      [data-theme="light"] .vn-rpm {
        background: rgba(255,255,255,0.75);
        border-color: rgba(15,23,42,0.1);
        color: #475569;
      }
      .vn-rpm.active {
        background: var(--accent);
        color: #ffffff;
        border-color: transparent;
        box-shadow: 0 0 14px color-mix(in srgb, var(--accent) 45%, transparent);
      }
      .vn-pitch-wrap {
        position: relative;
        width: 46px;
        height: 90px;
        display: grid;
        place-items: center;
      }
      .vn-pticks {
        position: absolute;
        inset: 8px 4px;
        background-image: repeating-linear-gradient(
          180deg,
          rgba(148,163,184,0.32) 0 1px,
          transparent 1px 9px
        );
        pointer-events: none;
      }
      .vn-pitch {
        position: relative;
        width: 14px;
        height: 86px;
        border-radius: 99px;
        background: #06080d;
        border: 1px solid rgba(255,255,255,0.1);
        box-shadow: inset 0 2px 6px rgba(0,0,0,0.75);
        cursor: ns-resize;
        touch-action: none;
      }
      .vn-pzero {
        position: absolute;
        left: -6px;
        right: -6px;
        top: 50%;
        height: 1px;
        background: var(--accent);
        opacity: 0.65;
        pointer-events: none;
      }
      .vn-pknob {
        position: absolute;
        left: 50%;
        width: 28px;
        height: 13px;
        border-radius: 4px;
        background: linear-gradient(180deg, #f8fafc, #94a3b8);
        border: 1px solid #475569;
        transform: translate(-50%, -50%);
        box-shadow: 0 3px 10px rgba(0,0,0,0.55);
        display: grid;
        place-items: center;
        pointer-events: none;
      }
      .vn-pknob i { width: 16px; height: 1.5px; background: #0f172a; border-radius: 2px; }
      .vn-read {
        font-size: 9.5px;
        color: rgba(226,232,240,0.82);
        font-weight: 700;
        letter-spacing: 0.05em;
      }
      [data-theme="light"] .vn-read { color: #334155; }
      .vn-play {
        width: 100%;
        padding: 6px 0;
        border-radius: 9px;
        border: 1px solid rgba(255,255,255,0.1);
        background: rgba(255,255,255,0.06);
        color: #f8fafc;
        font-size: 9.5px;
        font-weight: 700;
        letter-spacing: 0.08em;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        transition: all 160ms ease;
      }
      .vn-play i {
        width: 5px;
        height: 5px;
        border-radius: 50%;
        background: #64748b;
      }
      .vn-play.on {
        background: color-mix(in srgb, var(--accent) 20%, #0f172a);
        border-color: color-mix(in srgb, var(--accent) 70%, transparent);
        color: #ffffff;
      }
      .vn-play.on i {
        background: #30d158;
        box-shadow: 0 0 8px #30d158;
      }
    `,
    js: `
      const deck = document.getElementById('vn-deck');
      const cv = document.getElementById('vn-cv');
      const ctx = cv.getContext('2d');
      const arm = document.getElementById('vn-arm');
      const pitchTrack = document.getElementById('vn-pitch');
      const pknob = document.getElementById('vn-pknob');
      const read = document.getElementById('vn-read');
      const playBtn = document.getElementById('vn-play');
      const rpmBtns = Array.from(stage.querySelectorAll('.vn-rpm'));
      const idle = FORMA.createIdleController(deck, 2800);

      const S = 192, C = S / 2;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = S * dpr; cv.height = S * dpr;
      ctx.scale(dpr, dpr);

      let playing = true;
      let baseRpm = Number(FORMA.params.rpm) || 33;
      const spPitch = new FORMA.Spring(Number(FORMA.params.pitch) || 0, { stiffness: 220, damping: 24 });
      const spSpeed = new FORMA.Spring(1, { stiffness: 75, damping: 16 });
      const spArm = new FORMA.Spring(25, { stiffness: 130, damping: 18 });
      let angle = 0;

      function syncBtns() {
        rpmBtns.forEach((b) => b.classList.toggle('active', Number(b.dataset.r) === baseRpm));
        playBtn.classList.toggle('on', playing);
        playBtn.innerHTML = '<i></i>' + (playing ? 'PLAYING' : 'PAUSED');
        spArm.set(playing ? 25 : 4);
      }
      syncBtns();
      rpmBtns.forEach((b) => b.addEventListener('click', () => { idle.markInput(); baseRpm = Number(b.dataset.r); syncBtns(); }));
      playBtn.addEventListener('click', () => { idle.markInput(); playing = !playing; syncBtns(); });
      cv.addEventListener('click', () => { idle.markInput(); playing = !playing; syncBtns(); });

      let down = false;
      function scrubPitch(e) {
        const r = pitchTrack.getBoundingClientRect();
        const t = FORMA.clamp((e.clientY - r.top) / r.height, 0, 1);
        spPitch.set((0.5 - t) * 24);
      }
      pitchTrack.addEventListener('pointerdown', (e) => { down = true; idle.markInput(); pitchTrack.setPointerCapture(e.pointerId); scrubPitch(e); });
      pitchTrack.addEventListener('pointermove', (e) => { if (down) { idle.markInput(); scrubPitch(e); } });
      window.addEventListener('pointerup', () => { down = false; });

      FORMA.onUpdate(({ reason, params }) => {
        if (reason === 'params' || reason === 'reset') {
          baseRpm = Number(params.rpm) || 33;
          spPitch.set(Number(params.pitch) || 0);
          syncBtns();
        }
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          spPitch.set(Math.sin(elapsed * 0.78) * 7.5);
        }
        const pitch = spPitch.step(dt);
        const effRpm = (baseRpm === 45 ? 45 : 33.3) * (1 + pitch / 100);
        spSpeed.set(playing ? effRpm / 33.3 : 0);
        const spd = spSpeed.step(dt);
        angle += dt * spd * 2.8;
        const armDeg = spArm.step(dt);
        arm.style.transform = 'rotate(' + armDeg.toFixed(2) + 'deg)';
        pknob.style.top = ((0.5 - pitch / 24) * 100).toFixed(1) + '%';
        read.textContent = (playing ? effRpm.toFixed(1) : '0.0') + ' RPM';

        const accent = String(FORMA.params.accent || '#3b9eff');
        ctx.clearRect(0, 0, S, S);

        // Strobe rim dots
        ctx.save();
        ctx.translate(C, C);
        ctx.rotate(angle);
        ctx.fillStyle = '#090b10';
        ctx.beginPath(); ctx.arc(0, 0, 93, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(226,232,240,0.28)';
        for (let d = 0; d < 36; d++) {
          const da = (d * Math.PI * 2) / 36;
          ctx.beginPath();
          ctx.arc(Math.cos(da) * 90.2, Math.sin(da) * 90.2, d % 3 === 0 ? 1.3 : 0.8, 0, Math.PI * 2);
          ctx.fill();
        }

        // Vinyl disc body & fine concentric grooves
        ctx.fillStyle = '#0c0e14';
        ctx.beginPath(); ctx.arc(0, 0, 86, 0, Math.PI * 2); ctx.fill();
        for (let r = 34; r <= 83; r += 2.6) {
          ctx.strokeStyle = (Math.round(r) % 8 === 0) ? 'rgba(255,255,255,0.09)' : 'rgba(255,255,255,0.035)';
          ctx.lineWidth = 0.85;
          ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke();
        }

        // Center record label
        const lg = ctx.createRadialGradient(-8, -8, 2, 0, 0, 30);
        lg.addColorStop(0, '#7dd3fc');
        lg.addColorStop(0.45, accent);
        lg.addColorStop(1, '#0c2359');
        ctx.fillStyle = lg;
        ctx.beginPath(); ctx.arc(0, 0, 29, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.38)';
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.arc(0, 0, 23, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = 'rgba(255,255,255,0.86)';
        ctx.fillRect(-13, -10, 26, 2.5);
        ctx.fillStyle = 'rgba(255,255,255,0.45)';
        ctx.fillRect(-9, 8, 18, 2);

        // Machined aluminum spindle
        ctx.fillStyle = '#e2e8f0';
        ctx.beginPath(); ctx.arc(0, 0, 4.2, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#0f172a';
        ctx.beginPath(); ctx.arc(0, 0, 1.5, 0, Math.PI * 2); ctx.fill();
        ctx.restore();

        // Stationary dual-wedge anisotropic optical sheen across grooves
        ctx.save();
        ctx.beginPath(); ctx.arc(C, C, 86, 0, Math.PI * 2); ctx.clip();
        const sh1 = ctx.createConicGradient(-0.7, C, C);
        sh1.addColorStop(0, 'rgba(255,255,255,0)');
        sh1.addColorStop(0.08, 'rgba(255,255,255,0.14)');
        sh1.addColorStop(0.16, 'rgba(255,255,255,0)');
        sh1.addColorStop(0.5, 'rgba(255,255,255,0)');
        sh1.addColorStop(0.58, 'rgba(255,255,255,0.12)');
        sh1.addColorStop(0.66, 'rgba(255,255,255,0)');
        sh1.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = sh1;
        ctx.fillRect(0, 0, S, S);
        ctx.restore();
      });
    `,
  },

  // =========================================================================
  // 227. motion-dual-timeline
  // =========================================================================
  {
    slug: 'motion-dual-timeline',
    section: 'motion',
    group: 'creative-media',
    titleZh: '双轨磁吸剪辑时间线',
    titleEn: 'Dual-Track Magnetic Timeline',
    summaryZh: '极简白瓷视频 V1 与音频 A1 双轨磁吸剪辑时间线，拖拽片段靠近剪切点触发精准磁吸与吸附光束反馈。',
    summaryEn: 'Crisp studio dual-track V1/A1 NLE timeline where dragged clips magnetically lock onto cut points with luminous guide feedback.',
    tags: ['设计工具', '微交互'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'light',
    params: [
      { key: 'snapRadius', labelZh: '吸附半径', labelEn: 'Snap Radius', type: 'range', defaultValue: 18, min: 6, max: 32, step: 2, unit: 'px' },
      { key: 'accent', labelZh: '磁吸线色', labelEn: 'Snap Line', type: 'color', defaultValue: '#0a7aff' },
    ],
    html: `
      <div class="dt-card" id="dt-card">
        <div class="dt-head">
          <span class="dt-title mono"><i></i>MAGNETIC TIMELINE · V1 / A1</span>
          <span class="dt-badge mono" id="dt-badge">SNAPPED</span>
        </div>
        <div class="dt-board" id="dt-board">
          <div class="dt-ruler mono"><span>00:00</span><span>00:04</span><span>00:08</span><span>00:12</span></div>
          <div class="dt-track">
            <span class="dt-tag mono">V1</span>
            <div class="dt-lane" id="dt-v1">
              <div class="dt-clip fixed" style="left:4px;width:108px;">
                <span class="dt-clbl">A-Roll 01</span>
              </div>
              <div class="dt-clip drag" id="dt-dclip" style="width:124px;">
                <span class="dt-clbl">B-Roll Cut</span>
                <span class="dt-grip"></span>
              </div>
            </div>
          </div>
          <div class="dt-track">
            <span class="dt-tag mono">A1</span>
            <div class="dt-lane">
              <div class="dt-clip audio" style="left:4px;width:196px;">
                <canvas id="dt-w1" width="184" height="24"></canvas>
              </div>
              <div class="dt-clip audio" style="left:204px;width:124px;">
                <canvas id="dt-w2" width="112" height="24"></canvas>
              </div>
            </div>
          </div>
          <div class="dt-snapline" id="dt-snap"><i></i></div>
          <div class="dt-playhead" id="dt-ph"><i></i></div>
        </div>
      </div>
    `,
    css: `
      .dt-card {
        width: 404px;
        background: #ffffff;
        border: 1px solid rgba(15,23,42,0.07);
        border-radius: 22px;
        padding: 14px 16px 16px;
        box-shadow: 0 22px 54px rgba(15,23,42,0.09), 0 2px 8px rgba(15,23,42,0.04);
      }
      [data-theme="dark"] .dt-card {
        background: #131620;
        border-color: rgba(255,255,255,0.09);
        box-shadow: 0 22px 54px rgba(0,0,0,0.55);
      }
      .dt-head {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 10px;
      }
      .dt-title {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-size: 9.5px;
        font-weight: 700;
        letter-spacing: 0.08em;
        color: #64748b;
      }
      .dt-title i {
        width: 5px;
        height: 5px;
        border-radius: 50%;
        background: var(--accent);
      }
      .dt-badge {
        font-size: 9px;
        font-weight: 800;
        padding: 2px 8px;
        border-radius: 99px;
        background: color-mix(in srgb, var(--accent) 14%, transparent);
        color: var(--accent);
        opacity: 0.3;
        transition: opacity 140ms ease, transform 160ms ease;
      }
      .dt-badge.on { opacity: 1; transform: scale(1.04); }
      .dt-board {
        position: relative;
        display: flex;
        flex-direction: column;
        gap: 8px;
        padding: 24px 10px 10px;
        border-radius: 14px;
        background: #f8fafc;
        border: 1px solid rgba(15,23,42,0.06);
        touch-action: none;
      }
      [data-theme="dark"] .dt-board {
        background: #0b0e15;
        border-color: rgba(255,255,255,0.07);
      }
      .dt-ruler {
        position: absolute;
        left: 38px;
        right: 12px;
        top: 6px;
        display: flex;
        justify-content: space-between;
        font-size: 8px;
        font-weight: 700;
        color: #94a3b8;
        pointer-events: none;
      }
      .dt-track { display: flex; align-items: center; gap: 8px; }
      .dt-tag { width: 20px; font-size: 9.5px; font-weight: 800; color: #64748b; }
      .dt-lane {
        position: relative;
        flex: 1;
        height: 40px;
        border-radius: 9px;
        background: rgba(15,23,42,0.035);
        border: 1px solid rgba(15,23,42,0.05);
        overflow: hidden;
      }
      [data-theme="dark"] .dt-lane {
        background: rgba(255,255,255,0.04);
        border-color: rgba(255,255,255,0.05);
      }
      .dt-clip {
        position: absolute;
        top: 3px;
        height: 32px;
        border-radius: 7px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0 9px;
        font-size: 10px;
        font-weight: 700;
        color: #ffffff;
      }
      .dt-clip.fixed {
        background: linear-gradient(135deg, #1e293b, #334155);
        border: 1px solid rgba(255,255,255,0.16);
      }
      .dt-clip.drag {
        background: linear-gradient(135deg, #0a7aff, #38bdf8);
        border: 1px solid rgba(255,255,255,0.45);
        cursor: grab;
        box-shadow: 0 6px 16px rgba(10,122,255,0.32);
      }
      .dt-clip.drag:active { cursor: grabbing; }
      .dt-grip {
        width: 3px;
        height: 14px;
        border-radius: 2px;
        background: rgba(255,255,255,0.55);
      }
      .dt-clip.audio {
        background: linear-gradient(180deg, #e0f2fe, #dbeafe);
        border: 1px solid rgba(10,122,255,0.22);
        padding: 0 6px;
      }
      [data-theme="dark"] .dt-clip.audio {
        background: linear-gradient(180deg, rgba(14,165,233,0.22), rgba(37,99,235,0.16));
        border-color: rgba(56,189,248,0.28);
      }
      .dt-snapline {
        position: absolute;
        top: 18px;
        bottom: 6px;
        width: 2px;
        background: var(--accent);
        box-shadow: 0 0 12px color-mix(in srgb, var(--accent) 70%, transparent);
        opacity: 0;
        pointer-events: none;
        transition: opacity 110ms ease;
        z-index: 4;
      }
      .dt-snapline i {
        position: absolute;
        top: -4px;
        left: 50%;
        width: 7px;
        height: 7px;
        background: var(--accent);
        transform: translateX(-50%) rotate(45deg);
        border-radius: 1.5px;
      }
      .dt-playhead {
        position: absolute;
        top: 16px;
        bottom: 6px;
        width: 1.5px;
        background: #ef4444;
        pointer-events: none;
        z-index: 5;
      }
      .dt-playhead i {
        position: absolute;
        top: -2px;
        left: 50%;
        transform: translateX(-50%);
        width: 8px;
        height: 6px;
        background: #ef4444;
        clip-path: polygon(0 0, 100% 0, 50% 100%);
      }
    `,
    js: `
      const board = document.getElementById('dt-board');
      const v1 = document.getElementById('dt-v1');
      const dclip = document.getElementById('dt-dclip');
      const snapLine = document.getElementById('dt-snap');
      const badge = document.getElementById('dt-badge');
      const ph = document.getElementById('dt-ph');
      const idle = FORMA.createIdleController(board, 2500);

      function drawWave(id, w, seed) {
        const c = document.getElementById(id);
        const cx = c.getContext('2d');
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        c.width = w * dpr; c.height = 24 * dpr; cx.scale(dpr, dpr);
        cx.fillStyle = '#0a7aff';
        const bars = Math.floor(w / 4);
        for (let i = 0; i < bars; i++) {
          const h = 4 + Math.abs(Math.sin(i * 0.45 + seed) * Math.cos(i * 0.19 - seed)) * 16;
          cx.globalAlpha = 0.55 + (h / 20) * 0.4;
          cx.beginPath();
          cx.roundRect(i * 4, 12 - h / 2, 2.2, h, 1.1);
          cx.fill();
        }
      }
      drawWave('dt-w1', 184, 0.4);
      drawWave('dt-w2', 112, 2.1);

      const stops = [116, 204];
      const spX = new FORMA.Spring(116, { stiffness: 320, damping: 26 });
      let dragging = false, offX = 0;

      dclip.addEventListener('pointerdown', (e) => {
        dragging = true; idle.markInput();
        const r = v1.getBoundingClientRect();
        offX = e.clientX - r.left - spX.value;
        dclip.setPointerCapture(e.pointerId);
      });
      board.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        idle.markInput();
        const r = v1.getBoundingClientRect();
        const rad = Number(FORMA.params.snapRadius) || 18;
        const raw = FORMA.clamp(e.clientX - r.left - offX, 114, r.width - 126);
        spX.set(FORMA.magneticSnap(raw, stops, rad, 0.92));
      });
      window.addEventListener('pointerup', () => { dragging = false; });

      FORMA.createLoop(({ dt, elapsed }) => {
        const rad = Number(FORMA.params.snapRadius) || 18;
        if (idle.idle) {
          const raw = 160 + Math.sin(elapsed * 1.35) * 48;
          spX.set(FORMA.magneticSnap(raw, stops, rad, 0.9));
        }
        const x = spX.step(dt);
        dclip.style.left = x.toFixed(1) + 'px';

        let hit = -1;
        for (let i = 0; i < stops.length; i++) {
          if (Math.abs(x - stops[i]) < 2.6) hit = stops[i];
        }
        const laneOffset = 38;
        if (hit >= 0) {
          snapLine.style.left = (laneOffset + hit) + 'px';
          snapLine.style.opacity = '1';
          badge.classList.add('on');
        } else {
          snapLine.style.opacity = '0';
          badge.classList.remove('on');
        }

        const phX = laneOffset + ((elapsed * 46) % 324);
        ph.style.left = phX.toFixed(1) + 'px';
      });
    `,
  },

  // =========================================================================
  // 228. motion-eq-console
  // =========================================================================
  {
    slug: 'motion-eq-console',
    section: 'motion',
    group: 'creative-media',
    titleZh: '棚级多段 EQ 推子台',
    titleEn: 'Studio Multi-Band EQ Console',
    summaryZh: '6 段暗黑棚级参数均衡器控台，带实时频谱底图、发光样条频响曲线与精密机械阻尼推子。',
    summaryEn: 'Six-band studio parametric EQ console with subtle live spectrum underlay, glowing spline response, and damped faders.',
    tags: ['暗黑质感', '微交互'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '曲线光色', labelEn: 'Curve Color', type: 'color', defaultValue: '#3b9eff' },
      { key: 'glowIntensity', labelZh: '泛光强度', labelEn: 'Glow', type: 'range', defaultValue: 0.78, min: 0.1, max: 1, step: 0.05 },
    ],
    html: `
      <div class="eq-card" id="eq-card">
        <div class="eq-head">
          <span class="eq-title mono"><i></i>PRO EQ · 6-BAND</span>
          <span class="eq-peak mono" id="eq-peak">+3.8 dB</span>
        </div>
        <canvas id="eq-cv" width="364" height="110"></canvas>
        <div class="eq-faders" id="eq-faders"></div>
      </div>
    `,
    css: `
      .eq-card {
        width: 392px;
        background: linear-gradient(180deg, #131721 0%, #090b10 100%);
        border: 1px solid rgba(255,255,255,0.09);
        border-radius: 22px;
        padding: 13px 14px 14px;
        box-shadow: 0 24px 60px rgba(0,0,0,0.66), inset 0 1px 0 rgba(255,255,255,0.08);
      }
      [data-theme="light"] .eq-card {
        background: #ffffff;
        border-color: rgba(15,23,42,0.08);
        box-shadow: 0 16px 40px rgba(15,23,42,0.1);
      }
      .eq-head {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 9px;
      }
      .eq-title {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-size: 9px;
        font-weight: 700;
        letter-spacing: 0.12em;
        color: rgba(148,163,184,0.72);
      }
      .eq-title i {
        width: 5px;
        height: 5px;
        border-radius: 50%;
        background: var(--accent);
        box-shadow: 0 0 8px var(--accent);
      }
      .eq-peak {
        font-size: 10px;
        font-weight: 700;
        color: #f8fafc;
        background: rgba(255,255,255,0.06);
        border: 1px solid rgba(255,255,255,0.1);
        padding: 2px 8px;
        border-radius: 7px;
      }
      [data-theme="light"] .eq-peak {
        color: #0f172a;
        background: #f1f5f9;
        border-color: rgba(15,23,42,0.08);
      }
      #eq-cv {
        width: 364px;
        height: 110px;
        border-radius: 13px;
        display: block;
        background: radial-gradient(circle at 50% 0%, #10192b 0%, #07090e 82%);
        border: 1px solid rgba(255,255,255,0.08);
      }
      [data-theme="light"] #eq-cv { background: #f1f5f9; border-color: rgba(15,23,42,0.07); }
      .eq-faders {
        display: grid;
        grid-template-columns: repeat(6, 1fr);
        gap: 8px;
        margin-top: 11px;
      }
      .eq-col { display: flex; flex-direction: column; align-items: center; gap: 6px; }
      .eq-slot {
        position: relative;
        width: 28px;
        height: 76px;
        border-radius: 9px;
        background: #080a10;
        border: 1px solid rgba(255,255,255,0.08);
        box-shadow: inset 0 2px 6px rgba(0,0,0,0.65);
        cursor: ns-resize;
        touch-action: none;
      }
      [data-theme="light"] .eq-slot {
        background: #f1f5f9;
        border-color: rgba(15,23,42,0.08);
        box-shadow: inset 0 1px 4px rgba(15,23,42,0.08);
      }
      .eq-slot::before {
        content: "";
        position: absolute;
        left: 50%;
        top: 8px;
        bottom: 8px;
        width: 2px;
        background: rgba(148,163,184,0.22);
        transform: translateX(-50%);
        border-radius: 2px;
      }
      .eq-bar {
        position: absolute;
        left: 50%;
        width: 2.5px;
        background: var(--accent);
        transform: translateX(-50%);
        border-radius: 2px;
        box-shadow: 0 0 8px color-mix(in srgb, var(--accent) 65%, transparent);
        pointer-events: none;
      }
      .eq-cap {
        position: absolute;
        left: 50%;
        width: 22px;
        height: 11px;
        border-radius: 4px;
        background: linear-gradient(180deg, #f8fafc, #cbd5e1);
        border: 1px solid #475569;
        transform: translate(-50%, -50%);
        box-shadow: 0 3px 8px rgba(0,0,0,0.45);
        display: grid;
        place-items: center;
        pointer-events: none;
      }
      .eq-cap::after {
        content: "";
        width: 12px;
        height: 1.5px;
        border-radius: 2px;
        background: var(--accent);
      }
      .eq-hz {
        font-size: 8.5px;
        font-weight: 700;
        color: rgba(148,163,184,0.68);
        letter-spacing: 0.04em;
      }
    `,
    js: `
      const card = document.getElementById('eq-card');
      const cv = document.getElementById('eq-cv');
      const ctx = cv.getContext('2d');
      const fadersEl = document.getElementById('eq-faders');
      const peakEl = document.getElementById('eq-peak');
      const idle = FORMA.createIdleController(card, 2500);

      const W = 364, H = 110;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.scale(dpr, dpr);

      const labels = ['60', '200', '600', '2k', '6k', '14k'];
      const init = [0.68, 0.56, 0.36, 0.54, 0.76, 0.62];
      const bands = labels.map((hz, i) => {
        const col = document.createElement('div');
        col.className = 'eq-col';
        col.innerHTML = '<div class="eq-slot"><div class="eq-bar"></div><div class="eq-cap"></div></div><span class="eq-hz mono">' + hz + '</span>';
        fadersEl.appendChild(col);
        const slot = col.children[0], bar = slot.children[0], cap = slot.children[1];
        const sp = new FORMA.Spring(init[i], { stiffness: 240, damping: 22 });
        let down = false;
        function setPtr(e) {
          const r = slot.getBoundingClientRect();
          sp.set(1 - FORMA.clamp((e.clientY - r.top) / r.height, 0.08, 0.92));
        }
        slot.addEventListener('pointerdown', (e) => { down = true; idle.markInput(); slot.setPointerCapture(e.pointerId); setPtr(e); });
        slot.addEventListener('pointermove', (e) => { if (down) { idle.markInput(); setPtr(e); } });
        window.addEventListener('pointerup', () => { down = false; });
        return { sp, bar, cap };
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          bands.forEach((b, i) => {
            b.sp.set(0.5 + Math.sin(elapsed * 1.45 + i * 0.95) * 0.32);
          });
        }
        let maxDb = -12;
        const vals = bands.map((b) => {
          const v = FORMA.clamp(b.sp.step(dt), 0.08, 0.92);
          const pct = (1 - v) * 100;
          b.cap.style.top = pct.toFixed(1) + '%';
          const topPct = Math.min(50, pct);
          const botPct = Math.max(50, pct);
          b.bar.style.top = topPct.toFixed(1) + '%';
          b.bar.style.height = (botPct - topPct).toFixed(1) + '%';
          const db = (v - 0.5) * 24;
          if (db > maxDb) maxDb = db;
          return v;
        });
        peakEl.textContent = (maxDb >= 0 ? '+' : '') + maxDb.toFixed(1) + ' dB';

        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#3b9eff');
        const glow = Number(FORMA.params.glowIntensity) || 0.78;
        ctx.clearRect(0, 0, W, H);

        // dB grid lines
        ctx.strokeStyle = dark ? 'rgba(148,163,184,0.1)' : 'rgba(15,23,42,0.08)';
        ctx.lineWidth = 1;
        [0.25, 0.5, 0.75].forEach((f) => {
          ctx.beginPath(); ctx.moveTo(0, H * f); ctx.lineTo(W, H * f); ctx.stroke();
        });

        // Subtle live background FFT bars
        const fftN = 28;
        ctx.fillStyle = dark ? 'rgba(59,158,255,0.13)' : 'rgba(10,122,255,0.1)';
        for (let i = 0; i < fftN; i++) {
          const u = i / (fftN - 1);
          const bIdx = Math.min(5, Math.floor(u * 5.99));
          const bh = (0.2 + 0.5 * vals[bIdx] + 0.18 * Math.sin(elapsed * 6.5 + i * 0.7)) * (H * 0.62);
          ctx.fillRect(10 + u * (W - 24), H - bh, 5, bh);
        }

        const pts = vals.map((v, i) => [28 + (i * (W - 56)) / 5, (1 - v) * (H - 22) + 11]);
        ctx.beginPath();
        ctx.moveTo(0, pts[0][1]);
        ctx.lineTo(pts[0][0], pts[0][1]);
        for (let i = 0; i < pts.length - 1; i++) {
          const mx = (pts[i][0] + pts[i + 1][0]) * 0.5;
          const my = (pts[i][1] + pts[i + 1][1]) * 0.5;
          ctx.quadraticCurveTo(pts[i][0], pts[i][1], mx, my);
        }
        ctx.lineTo(pts[pts.length - 1][0], pts[pts.length - 1][1]);
        ctx.lineTo(W, pts[pts.length - 1][1]);

        ctx.save();
        ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath();
        const grad = ctx.createLinearGradient(0, 0, 0, H);
        grad.addColorStop(0, accent);
        grad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.globalAlpha = 0.28 * glow;
        ctx.fillStyle = grad; ctx.fill();
        ctx.restore();

        ctx.strokeStyle = accent;
        ctx.lineWidth = 2.4;
        ctx.shadowColor = accent;
        ctx.shadowBlur = 14 * glow;
        ctx.stroke();
        ctx.shadowBlur = 0;

        pts.forEach(([x, y]) => {
          ctx.fillStyle = accent;
          ctx.beginPath(); ctx.arc(x, y, 4.6, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.beginPath(); ctx.arc(x, y, 2.2, 0, Math.PI * 2); ctx.fill();
        });
      });
    `,
  },

  // =========================================================================
  // 229. motion-magnetic-pip
  // =========================================================================
  {
    slug: 'motion-magnetic-pip',
    section: 'motion',
    group: 'creative-media',
    titleZh: '四角磁吸悬浮画中画窗',
    titleEn: 'Magnetic 4-Corner PiP Window',
    summaryZh: '极简白瓷桌面四象限磁吸画中画视窗，拖拽或切换时呈现虚线磁力牵引向量与物理弹性四角吸附。',
    summaryEn: 'Desktop quadrant PiP stage with dashed magnetic pull vector, glowing target dock bullseye, and spring corner snapping.',
    tags: ['弹簧动画', '微交互'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'light',
    params: [
      { key: 'stiffness', labelZh: '吸附刚度', labelEn: 'Snap Stiffness', type: 'range', defaultValue: 250, min: 120, max: 440, step: 10 },
      { key: 'damping', labelZh: '弹簧阻尼', labelEn: 'Damping', type: 'range', defaultValue: 21, min: 12, max: 36, step: 1 },
      { key: 'accent', labelZh: '磁吸高亮', labelEn: 'Dock Highlight', type: 'color', defaultValue: '#0a7aff' },
    ],
    html: `
      <div class="pip-stage" id="pip-stage">
        <div class="pip-bar">
          <div class="pip-dots"><i></i><i></i><i></i></div>
          <span class="pip-cap mono">DESKTOP VIEWPORT · QUADRANT MAGNET</span>
          <span class="pip-stat mono" id="pip-stat">SNAP · TL</span>
        </div>
        <div class="pip-body" id="pip-body">
          <svg class="pip-vec" viewBox="0 0 376 184" fill="none">
            <line id="pip-line" x1="75" y1="48" x2="301" y2="136" stroke="var(--accent)" stroke-width="1.25" stroke-dasharray="3.5 3.5" opacity="0"/>
          </svg>
          <div class="pip-slot tl" data-c="0"><span class="pip-brk"></span><span class="pip-dlbl mono">DOCK · TL</span><span class="pip-bull"><i></i></span></div>
          <div class="pip-slot tr" data-c="1"><span class="pip-brk"></span><span class="pip-dlbl mono">DOCK · TR</span><span class="pip-bull"><i></i></span></div>
          <div class="pip-slot bl" data-c="2"><span class="pip-brk"></span><span class="pip-dlbl mono">DOCK · BL</span><span class="pip-bull"><i></i></span></div>
          <div class="pip-slot br" data-c="3"><span class="pip-brk"></span><span class="pip-dlbl mono">DOCK · BR</span><span class="pip-bull"><i></i></span></div>
          <div class="pip-win" id="pip-win">
            <canvas id="pip-cv" width="118" height="68"></canvas>
            <div class="pip-top">
              <span class="pip-live mono"><i></i>LIVE</span>
              <span class="pip-res mono">1080P</span>
            </div>
          </div>
        </div>
      </div>
    `,
    css: `
      .pip-stage {
        position: relative;
        width: 376px;
        border-radius: 20px;
        background: #ffffff;
        border: 1px solid rgba(15,23,42,0.07);
        box-shadow: 0 22px 54px rgba(15,23,42,0.09), 0 2px 8px rgba(15,23,42,0.04);
        overflow: hidden;
        touch-action: none;
      }
      [data-theme="dark"] .pip-stage {
        background: #141720;
        border-color: rgba(255,255,255,0.09);
        box-shadow: 0 22px 54px rgba(0,0,0,0.55);
      }
      .pip-bar {
        height: 30px;
        padding: 0 12px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        border-bottom: 1px solid rgba(15,23,42,0.05);
      }
      [data-theme="dark"] .pip-bar { border-color: rgba(255,255,255,0.06); }
      .pip-dots { display: flex; gap: 4.5px; }
      .pip-dots i { width: 5.5px; height: 5.5px; border-radius: 50%; background: #e2e8f0; }
      [data-theme="dark"] .pip-dots i { background: rgba(255,255,255,0.18); }
      .pip-cap {
        font-size: 7.5px;
        font-weight: 700;
        letter-spacing: 0.1em;
        color: #94a3b8;
      }
      .pip-stat {
        font-size: 8px;
        font-weight: 800;
        letter-spacing: 0.06em;
        color: var(--accent);
      }
      .pip-body {
        position: relative;
        width: 376px;
        height: 184px;
      }
      .pip-vec {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 2;
      }
      .pip-slot {
        position: absolute;
        width: 118px;
        height: 68px;
        border-radius: 12px;
        background: #f8fafc;
        border: 1px solid rgba(15,23,42,0.06);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 4px;
        pointer-events: none;
        transition: background-color 200ms ease, border-color 200ms ease, box-shadow 200ms ease;
      }
      [data-theme="dark"] .pip-slot {
        background: rgba(255,255,255,0.03);
        border-color: rgba(255,255,255,0.07);
      }
      .pip-slot.tl { left: 16px; top: 14px; }
      .pip-slot.tr { right: 16px; top: 14px; }
      .pip-slot.bl { left: 16px; bottom: 14px; }
      .pip-slot.br { right: 16px; bottom: 14px; }
      .pip-slot.aim {
        background: color-mix(in srgb, var(--accent) 8%, #ffffff);
        border-color: color-mix(in srgb, var(--accent) 26%, transparent);
        box-shadow: 0 0 20px color-mix(in srgb, var(--accent) 12%, transparent);
      }
      .pip-brk {
        position: absolute;
        inset: -2px;
        border-radius: 13px;
        pointer-events: none;
        opacity: 0;
        transition: opacity 180ms ease;
        background:
          linear-gradient(to right, var(--accent) 2px, transparent 2px) 0 0 / 12px 12px no-repeat,
          linear-gradient(to bottom, var(--accent) 2px, transparent 2px) 0 0 / 12px 12px no-repeat,
          linear-gradient(to left, var(--accent) 2px, transparent 2px) 100% 0 / 12px 12px no-repeat,
          linear-gradient(to bottom, var(--accent) 2px, transparent 2px) 100% 0 / 12px 12px no-repeat,
          linear-gradient(to right, var(--accent) 2px, transparent 2px) 0 100% / 12px 12px no-repeat,
          linear-gradient(to top, var(--accent) 2px, transparent 2px) 0 100% / 12px 12px no-repeat,
          linear-gradient(to left, var(--accent) 2px, transparent 2px) 100% 100% / 12px 12px no-repeat,
          linear-gradient(to top, var(--accent) 2px, transparent 2px) 100% 100% / 12px 12px no-repeat;
      }
      .pip-slot.aim .pip-brk { opacity: 0.92; }
      [data-theme="dark"] .pip-slot.aim {
        background: color-mix(in srgb, var(--accent) 16%, #0f172a);
      }
      .pip-dlbl {
        font-size: 7.5px;
        font-weight: 700;
        letter-spacing: 0.08em;
        color: #94a3b8;
      }
      .pip-slot.aim .pip-dlbl { color: var(--accent); }
      .pip-bull {
        width: 16px;
        height: 16px;
        border-radius: 50%;
        background: color-mix(in srgb, var(--accent) 18%, transparent);
        display: grid;
        place-items: center;
        opacity: 0;
        transform: scale(0.5);
        transition: opacity 180ms ease, transform 200ms cubic-bezier(0.34,1.5,0.64,1);
      }
      .pip-bull i {
        width: 5px;
        height: 5px;
        border-radius: 50%;
        background: var(--accent);
      }
      .pip-slot.aim .pip-bull { opacity: 1; transform: scale(1); }
      .pip-win {
        position: absolute;
        left: 0;
        top: 0;
        width: 118px;
        height: 68px;
        border-radius: 12px;
        overflow: hidden;
        background: #060b16;
        border: 1.5px solid rgba(255,255,255,0.85);
        box-shadow: 0 12px 26px rgba(15,23,42,0.28), 0 0 0 1px rgba(15,23,42,0.08);
        cursor: grab;
        z-index: 4;
        will-change: transform;
      }
      .pip-win:active { cursor: grabbing; }
      #pip-cv { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
      .pip-top {
        position: relative;
        z-index: 2;
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 5px 7px;
      }
      .pip-live {
        display: inline-flex;
        align-items: center;
        gap: 3px;
        font-size: 6.5px;
        font-weight: 800;
        color: #e2e8f0;
        letter-spacing: 0.06em;
      }
      .pip-live i {
        width: 4px;
        height: 4px;
        border-radius: 50%;
        background: #38bdf8;
        box-shadow: 0 0 6px #38bdf8;
      }
      .pip-res {
        font-size: 6.5px;
        font-weight: 700;
        color: rgba(226,232,240,0.62);
      }
    `,
    js: `
      const stg = document.getElementById('pip-stage');
      const body = document.getElementById('pip-body');
      const win = document.getElementById('pip-win');
      const stat = document.getElementById('pip-stat');
      const line = document.getElementById('pip-line');
      const slots = Array.from(body.querySelectorAll('.pip-slot'));
      const cv = document.getElementById('pip-cv');
      const ctx = cv.getContext('2d');
      const idle = FORMA.createIdleController(stg, 2600);

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = 118 * dpr; cv.height = 68 * dpr; ctx.scale(dpr, dpr);

      const names = ['TL', 'TR', 'BL', 'BR'];
      const corners = [[16, 14], [242, 14], [16, 102], [242, 102]];
      let curIdx = 0;
      let aimIdx = -1;
      const sx = new FORMA.Spring(corners[0][0], { stiffness: 250, damping: 21 });
      const sy = new FORMA.Spring(corners[0][1], { stiffness: 250, damping: 21 });

      function setAim(idx) {
        aimIdx = idx;
        slots.forEach((s, i) => s.classList.toggle('aim', i === idx));
        if (idx >= 0) stat.textContent = 'SNAP · ' + names[idx];
      }

      function snapCorner(idx) {
        curIdx = idx;
        sx.set(corners[idx][0]);
        sy.set(corners[idx][1]);
        stat.textContent = 'SNAP · ' + names[idx];
        setAim(-1);
      }
      snapCorner(0);

      let dragging = false, ox = 0, oy = 0, vx = 0, vy = 0, lastX = 0, lastY = 0;
      win.addEventListener('pointerdown', (e) => {
        dragging = true; idle.markInput();
        const r = body.getBoundingClientRect();
        ox = e.clientX - r.left - sx.value;
        oy = e.clientY - r.top - sy.value;
        lastX = e.clientX; lastY = e.clientY; vx = 0; vy = 0;
        win.setPointerCapture(e.pointerId);
      });
      body.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        idle.markInput();
        vx = (e.clientX - lastX) * 14;
        vy = (e.clientY - lastY) * 14;
        lastX = e.clientX; lastY = e.clientY;
        const r = body.getBoundingClientRect();
        const nx = FORMA.clamp(e.clientX - r.left - ox, 6, 376 - 124);
        const ny = FORMA.clamp(e.clientY - r.top - oy, 6, 184 - 74);
        sx.snap(nx); sy.snap(ny);
        const right = (nx + 59) > 188 ? 1 : 0;
        const bottom = (ny + 34) > 92 ? 2 : 0;
        setAim(bottom + right);
      });
      window.addEventListener('pointerup', () => {
        if (!dragging) return;
        dragging = false;
        const projX = sx.value + vx * 0.14;
        const projY = sy.value + vy * 0.14;
        const right = (projX + 59) > 188 ? 1 : 0;
        const bottom = (projY + 34) > 92 ? 2 : 0;
        sx.impulse(vx); sy.impulse(vy);
        snapCorner(bottom + right);
      });
      body.addEventListener('click', (e) => {
        if (e.target.closest('#pip-win')) return;
        idle.markInput();
        const r = body.getBoundingClientRect();
        const right = (e.clientX - r.left) > r.width / 2 ? 1 : 0;
        const bottom = (e.clientY - r.top) > r.height / 2 ? 2 : 0;
        snapCorner(bottom + right);
      });

      // Choreography: TL -> aim BR -> snap BR -> aim TR -> snap TR -> aim BL -> snap BL -> TL
      const seq = [0, 3, 1, 2];
      let seqIdx = 0;
      let phaseT = 0;

      FORMA.createLoop(({ dt, elapsed }) => {
        const k = Number(FORMA.params.stiffness) || 250;
        const d = Number(FORMA.params.damping) || 21;
        sx.stiffness = k; sx.damping = d; sy.stiffness = k; sy.damping = d;

        if (idle.idle) {
          phaseT += dt;
          const nextIdx = seq[(seqIdx + 1) % seq.length];
          if (phaseT > 0.85 && phaseT < 1.55) {
            if (aimIdx !== nextIdx) setAim(nextIdx);
          } else if (phaseT >= 1.55) {
            phaseT = 0;
            seqIdx = (seqIdx + 1) % seq.length;
            snapCorner(seq[seqIdx]);
          }
        }

        const x = sx.step(dt), y = sy.step(dt);
        const tilt = FORMA.clamp(sx.velocity * 0.008, -6, 6);
        win.style.transform =
          'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) rotate(' + tilt.toFixed(2) + 'deg)';

        // Magnetic vector line between PiP center and aimed quadrant bullseye
        if (aimIdx >= 0 && aimIdx !== curIdx) {
          const x1 = x + 59, y1 = y + 34;
          const x2 = corners[aimIdx][0] + 59, y2 = corners[aimIdx][1] + 34;
          line.setAttribute('x1', x1.toFixed(1));
          line.setAttribute('y1', y1.toFixed(1));
          line.setAttribute('x2', x2.toFixed(1));
          line.setAttribute('y2', y2.toFixed(1));
          line.setAttribute('opacity', '0.72');
        } else {
          line.setAttribute('opacity', '0');
        }

        // Render sleek dark cinema orb + micro audio wave inside PiP
        const accent = String(FORMA.params.accent || '#0a7aff');
        const bg = ctx.createLinearGradient(0, 0, 118, 68);
        bg.addColorStop(0, '#070b14'); bg.addColorStop(1, '#0e2042');
        ctx.fillStyle = bg; ctx.fillRect(0, 0, 118, 68);

        const ox = 56 + Math.sin(elapsed * 1.1) * 14, oy = 30 + Math.cos(elapsed * 0.8) * 5;
        const rg = ctx.createRadialGradient(ox, oy, 1, ox, oy, 28);
        rg.addColorStop(0, '#e0f2fe'); rg.addColorStop(0.32, accent); rg.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = rg;
        ctx.beginPath(); ctx.arc(ox, oy, 28, 0, Math.PI * 2); ctx.fill();

        // Ambient flowing cinema ribbon wave lines
        ctx.strokeStyle = 'rgba(125,211,252,0.34)';
        ctx.lineWidth = 1;
        for (let w = 0; w < 2; w++) {
          ctx.beginPath();
          for (let px = 0; px <= 118; px += 4) {
            const py = 40 + w * 5 + Math.sin(px * 0.055 + elapsed * 1.8 + w * 1.2) * 7;
            if (px === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
          ctx.stroke();
        }

        // Micro centered visualizer bars
        ctx.fillStyle = 'rgba(224,242,254,0.9)';
        for (let i = 0; i < 11; i++) {
          const bh = 3 + Math.abs(Math.sin(elapsed * 4.5 + i * 0.65)) * 10;
          ctx.fillRect(38 + i * 4, 53 - bh / 2, 2, bh);
        }
      });
    `,
  },

  // =========================================================================
  // 230. motion-aperture-finder
  // =========================================================================
  {
    slug: 'motion-aperture-finder',
    section: 'motion',
    group: 'creative-media',
    titleZh: '机械光圈叶片对焦取景框',
    titleEn: 'Camera Aperture Viewfinder',
    summaryZh: '精密圆形机械相机光圈镜头，由多片暗金属重叠光圈叶片、外环扫掠指示弧与蓝光对焦晶镜组成。',
    summaryEn: 'Precision circular mechanical camera iris with overlapping metallic blades, sweeping rim arc, and sapphire AF glass.',
    tags: ['暗黑质感', '光学材质'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'dark',
    params: [
      { key: 'blades', labelZh: '光圈叶片数', labelEn: 'Blades', type: 'range', defaultValue: 7, min: 5, max: 9, step: 1 },
      { key: 'accent', labelZh: '对焦光色', labelEn: 'AF Accent', type: 'color', defaultValue: '#3b9eff' },
      { key: 'showHud', labelZh: '显示曝光栏', labelEn: 'Exposure HUD', type: 'toggle', defaultValue: false },
    ],
    html: `
      <div class="af-wrap" id="af-box">
        <canvas id="af-cv" width="224" height="224"></canvas>
        <div class="af-hud mono" id="af-hud">
          <span>f/1.8</span><span>1/250</span><span>ISO 100</span><span id="af-state">AF-S</span>
        </div>
      </div>
    `,
    css: `
      .af-wrap {
        position: relative;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 10px;
        cursor: pointer;
      }
      #af-cv {
        width: 224px;
        height: 224px;
        display: block;
      }
      .af-hud {
        display: flex;
        gap: 12px;
        font-size: 9.5px;
        font-weight: 700;
        letter-spacing: 0.06em;
        color: rgba(226,232,240,0.72);
        background: rgba(15,23,42,0.7);
        border: 1px solid rgba(255,255,255,0.09);
        padding: 4px 12px;
        border-radius: 99px;
        transition: opacity 200ms ease;
      }
      #af-state { color: var(--accent); }
    `,
    js: `
      const box = document.getElementById('af-box');
      const cv = document.getElementById('af-cv');
      const ctx = cv.getContext('2d');
      const hud = document.getElementById('af-hud');
      const stateEl = document.getElementById('af-state');
      const idle = FORMA.createIdleController(box, 2500);

      const S = 224, C = S / 2;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = S * dpr; cv.height = S * dpr;
      ctx.scale(dpr, dpr);

      const spIris = new FORMA.Spring(0.45, { stiffness: 140, damping: 18 });
      const spRet = new FORMA.Spring(1, { stiffness: 280, damping: 18 });

      function pulseShutter() {
        spIris.snap(0.14);
        spIris.set(0.54);
        spRet.snap(1.42);
        spRet.set(1);
      }

      box.addEventListener('pointerdown', () => {
        idle.markInput();
        pulseShutter();
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const showHud = FORMA.params.showHud === true;
        hud.style.opacity = showHud ? '1' : '0';
        hud.style.pointerEvents = showHud ? 'auto' : 'none';

        if (idle.idle) {
          // Smooth breathing iris opening/closing
          const targetOpen = 0.44 + Math.sin(elapsed * 1.45) * 0.20;
          spIris.set(targetOpen);
        }
        const iris = FORMA.clamp(spIris.step(dt), 0.14, 0.78);
        const ret = spRet.step(dt);
        const blades = Math.round(Number(FORMA.params.blades) || 7);
        const accent = String(FORMA.params.accent || '#3b9eff');

        const fStop = (1.4 + (1 - iris) * 9.6).toFixed(1);
        hud.children[0].textContent = 'f/' + fStop;
        stateEl.textContent = Math.abs(ret - 1) < 0.08 ? 'AF-S LOCK' : 'FOCUS';

        ctx.clearRect(0, 0, S, S);

        // Outer ambient lens halo
        const outerR = 96;
        const halo = ctx.createRadialGradient(C, C, outerR * 0.8, C, C, outerR + 14);
        halo.addColorStop(0, 'rgba(59,158,255,0.12)');
        halo.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = halo;
        ctx.beginPath(); ctx.arc(C, C, outerR + 14, 0, Math.PI * 2); ctx.fill();

        // Outer machined lens barrel ring
        const bezel = ctx.createLinearGradient(C - outerR, C - outerR, C + outerR, C + outerR);
        bezel.addColorStop(0, '#2a303d');
        bezel.addColorStop(0.5, '#12151d');
        bezel.addColorStop(1, '#202633');
        ctx.fillStyle = bezel;
        ctx.beginPath(); ctx.arc(C, C, outerR, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.12)';
        ctx.lineWidth = 1.2;
        ctx.stroke();

        // Inner recessed groove ring
        const innerR = 86;
        ctx.fillStyle = '#07090e';
        ctx.beginPath(); ctx.arc(C, C, innerR, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.09)';
        ctx.lineWidth = 1;
        ctx.stroke();

        // Glowing sapphire optical glass lens inside iris
        ctx.save();
        ctx.beginPath(); ctx.arc(C, C, innerR - 1, 0, Math.PI * 2); ctx.clip();

        const glass = ctx.createRadialGradient(C - 8, C - 10, 2, C, C, 46);
        glass.addColorStop(0, '#7dd3fc');
        glass.addColorStop(0.26, accent);
        glass.addColorStop(0.65, '#0b224f');
        glass.addColorStop(1, '#03060e');
        ctx.fillStyle = glass;
        ctx.fillRect(C - innerR, C - innerR, innerR * 2, innerR * 2);

        // Crisp cyan autofocus brackets inside the optical opening
        const rs = 9.5 * ret;
        const cl = 4.5;
        ctx.strokeStyle = 'rgba(224,242,254,0.92)';
        ctx.lineWidth = 1.4;
        [[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([sx, sy]) => {
          const rx = C + sx * rs, ry = C + sy * rs;
          ctx.beginPath();
          ctx.moveTo(rx - sx * cl, ry); ctx.lineTo(rx, ry); ctx.lineTo(rx, ry - sy * cl);
          ctx.stroke();
        });
        ctx.fillStyle = '#e0f2fe';
        ctx.beginPath(); ctx.arc(C, C, 1.9, 0, Math.PI * 2); ctx.fill();

        // Overlapping precision dark gunmetal aperture blades
        const openR = FORMA.lerp(24, 48, iris);
        const bladeTwist = FORMA.lerp(0.18, 0.56, iris);
        for (let i = 0; i < blades; i++) {
          const a = (i * Math.PI * 2) / blades + elapsed * 0.14;
          ctx.save();
          ctx.translate(C, C);
          ctx.rotate(a);

          const bg = ctx.createLinearGradient(openR, -50, openR + 65, 50);
          bg.addColorStop(0, '#2a3140');
          bg.addColorStop(0.45, '#191e29');
          bg.addColorStop(1, '#0d1017');

          ctx.fillStyle = bg;
          ctx.strokeStyle = 'rgba(226,232,240,0.16)';
          ctx.lineWidth = 1.1;

          ctx.beginPath();
          ctx.moveTo(openR, -108);
          ctx.lineTo(openR, 108);
          ctx.lineTo(openR + 96, 108);
          ctx.lineTo(openR + 96, -108);
          ctx.closePath();
          ctx.save();
          ctx.rotate(bladeTwist);
          ctx.fill();
          ctx.stroke();
          // Subtle chamfer highlight along the active iris edge
          ctx.strokeStyle = 'rgba(255,255,255,0.22)';
          ctx.lineWidth = 0.9;
          ctx.beginPath();
          ctx.moveTo(openR + 1, -76);
          ctx.lineTo(openR + 1, 76);
          ctx.stroke();
          ctx.restore();
          ctx.restore();
        }
        ctx.restore();

        // Sweeping luminous cyan indicator arc on the outer bezel rim
        const arcStart = -Math.PI * 0.78 + Math.sin(elapsed * 0.85) * 0.35;
        const arcLen = 0.62 + iris * 0.45;
        ctx.save();
        ctx.strokeStyle = accent;
        ctx.lineWidth = 2.4;
        ctx.lineCap = 'round';
        ctx.shadowColor = accent;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(C, C, outerR - 3.5, arcStart, arcStart + arcLen);
        ctx.stroke();
        ctx.restore();
      });
    `,
  },

  // =========================================================================
  // 231. motion-picture-zoom-pill
  // =========================================================================
  {
    slug: 'motion-picture-zoom-pill',
    section: 'motion',
    group: 'creative-media',
    titleZh: '画面缩放适应切换条',
    titleEn: 'Video Fit/Fill/16:9 Pill',
    summaryZh: '白瓷画幅适应悬浮卡，点击 Fit / Fill 胶囊弹簧展开画面，四角裁切框平滑变形为蓝光外扩箭头。',
    summaryEn: 'Crisp studio Fit/Fill aspect card spring-expanding a serene sky-wave frame while corner brackets morph into outward blue arrows.',
    tags: ['微交互', '弹簧动画'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'light',
    params: [
      {
        key: 'mode', labelZh: '缩放模式', labelEn: 'Zoom Mode', type: 'select', defaultValue: 'fit',
        options: [
          { value: 'fit', labelZh: '适应 Fit', labelEn: 'Fit' },
          { value: 'fill', labelZh: '填充 Fill', labelEn: 'Fill' },
          { value: 'cinema', labelZh: '宽银幕 2.39:1', labelEn: 'Cinema' },
        ],
      },
      { key: 'accent', labelZh: 'Fill 高亮色', labelEn: 'Fill Accent', type: 'color', defaultValue: '#0a7aff' },
    ],
    html: `
      <div class="pz-card" id="pz-card">
        <div class="pz-bezel">
          <div class="pz-screen" id="pz-screen">
            <canvas id="pz-cv" width="268" height="168"></canvas>
          </div>
          <svg class="pz-corners" id="pz-corners" viewBox="0 0 268 168" fill="none">
            <!-- Fit L-brackets (inset) -->
            <g id="pz-fit-g" stroke="#475569" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="22,30 22,22 30,22"/>
              <polyline points="238,22 246,22 246,30"/>
              <polyline points="22,138 22,146 30,146"/>
              <polyline points="238,146 246,146 246,138"/>
            </g>
            <!-- Fill outward arrows (outer corners) -->
            <g id="pz-fill-g" stroke="var(--accent)" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" opacity="0">
              <path d="M21 21L13 13M13 19V13H19"/>
              <path d="M247 21L255 13M249 13H255V19"/>
              <path d="M21 147L13 155M13 149V155H19"/>
              <path d="M247 147L255 155M249 155H255V149"/>
            </g>
          </svg>
          <div class="pz-bar-top" id="pz-bt"></div>
          <div class="pz-bar-btm" id="pz-bb"></div>
          <div class="pz-pill" id="pz-pill">
            <div class="pz-thumb" id="pz-thumb"></div>
            <button class="pz-btn active" data-m="fit">Fit</button>
            <button class="pz-btn" data-m="fill">Fill</button>
          </div>
        </div>
      </div>
    `,
    css: `
      .pz-card {
        width: 284px;
        padding: 8px;
        border-radius: 24px;
        background: #ffffff;
        border: 1px solid rgba(15,23,42,0.07);
        box-shadow: 0 22px 54px rgba(15,23,42,0.1), 0 2px 8px rgba(15,23,42,0.04);
      }
      [data-theme="dark"] .pz-card {
        background: #141720;
        border-color: rgba(255,255,255,0.09);
        box-shadow: 0 22px 54px rgba(0,0,0,0.55);
      }
      .pz-bezel {
        position: relative;
        width: 268px;
        height: 168px;
        border-radius: 17px;
        background: #f4f7fb;
        overflow: hidden;
        display: grid;
        place-items: center;
      }
      [data-theme="dark"] .pz-bezel { background: #0c1018; }
      .pz-screen {
        position: relative;
        width: 268px;
        height: 168px;
        border-radius: 14px;
        overflow: hidden;
        will-change: transform, border-radius;
        box-shadow: 0 8px 24px rgba(15,23,42,0.08);
      }
      #pz-cv { width: 100%; height: 100%; display: block; }
      .pz-corners {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 3;
      }
      .pz-bar-top, .pz-bar-btm {
        position: absolute;
        left: 0;
        right: 0;
        background: #0b0d12;
        pointer-events: none;
        z-index: 4;
      }
      .pz-bar-top { top: 0; }
      .pz-bar-btm { bottom: 0; }
      .pz-pill {
        position: absolute;
        left: 50%;
        bottom: 12px;
        transform: translateX(-50%);
        z-index: 5;
        display: grid;
        grid-template-columns: 44px 44px;
        padding: 3px;
        border-radius: 99px;
        background: rgba(255,255,255,0.92);
        backdrop-filter: blur(12px);
        border: 1px solid rgba(15,23,42,0.08);
        box-shadow: 0 6px 18px rgba(15,23,42,0.14);
      }
      [data-theme="dark"] .pz-pill {
        background: rgba(15,23,42,0.86);
        border-color: rgba(255,255,255,0.12);
      }
      .pz-thumb {
        position: absolute;
        top: 3px;
        left: 3px;
        width: 44px;
        height: 22px;
        border-radius: 99px;
        background: #0f172a;
        pointer-events: none;
        transition: background-color 220ms ease;
      }
      .pz-thumb.fill-on {
        background: var(--accent);
        box-shadow: 0 2px 10px color-mix(in srgb, var(--accent) 48%, transparent);
      }
      .pz-btn {
        position: relative;
        z-index: 2;
        height: 22px;
        border: none;
        background: transparent;
        color: #64748b;
        font-size: 10px;
        font-weight: 700;
        cursor: pointer;
        border-radius: 99px;
        transition: color 180ms ease;
      }
      .pz-btn.active { color: #ffffff; }
    `,
    js: `
      const card = document.getElementById('pz-card');
      const scr = document.getElementById('pz-screen');
      const cv = document.getElementById('pz-cv');
      const ctx = cv.getContext('2d');
      const fitG = document.getElementById('pz-fit-g');
      const fillG = document.getElementById('pz-fill-g');
      const thumb = document.getElementById('pz-thumb');
      const bt = document.getElementById('pz-bt'), bb = document.getElementById('pz-bb');
      const btns = Array.from(stage.querySelectorAll('.pz-btn'));
      const idle = FORMA.createIdleController(card, 2600);

      const W = 268, H = 168;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.scale(dpr, dpr);

      const cfg = {
        fit:    { scale: 0.78, bar: 0,  fillA: 0, tx: 0 },
        fill:   { scale: 1.00, bar: 0,  fillA: 1, tx: 44 },
        cinema: { scale: 1.00, bar: 24, fillA: 1, tx: 44 },
      };
      let cur = String(FORMA.params.mode || 'fit');
      if (!cfg[cur]) cur = 'fit';

      const spS = new FORMA.Spring(cfg[cur].scale, { stiffness: 210, damping: 20 });
      const spB = new FORMA.Spring(cfg[cur].bar, { stiffness: 210, damping: 22 });
      const spA = new FORMA.Spring(cfg[cur].fillA, { stiffness: 220, damping: 22 });
      const spT = new FORMA.Spring(cfg[cur].tx, { stiffness: 280, damping: 24 });

      function setMode(m) {
        if (!cfg[m]) return;
        cur = m;
        spS.set(cfg[m].scale);
        spB.set(cfg[m].bar);
        spA.set(cfg[m].fillA);
        spT.set(cfg[m].tx);
        const isFill = m !== 'fit';
        thumb.classList.toggle('fill-on', isFill);
        btns.forEach((b) => b.classList.toggle('active', b.dataset.m === (isFill ? 'fill' : 'fit')));
      }
      setMode(cur);

      btns.forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); idle.markInput(); setMode(b.dataset.m); }));
      card.addEventListener('click', () => { idle.markInput(); setMode(cur === 'fit' ? 'fill' : 'fit'); });
      FORMA.onUpdate(({ reason, params }) => {
        if (reason === 'params' || reason === 'reset') setMode(String(params.mode || 'fit'));
      });

      let last = -1.05;
      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle && elapsed - last > 1.45) {
          last = elapsed;
          setMode(cur === 'fit' ? 'fill' : 'fit');
        }
        const sc = spS.step(dt);
        const bh = Math.max(0, spB.step(dt));
        const fa = FORMA.clamp(spA.step(dt), 0, 1);
        const tx = spT.step(dt);

        scr.style.transform = 'scale(' + sc.toFixed(3) + ')';
        scr.style.borderRadius = (14 - fa * 2).toFixed(1) + 'px';
        bt.style.height = bh.toFixed(1) + 'px';
        bb.style.height = bh.toFixed(1) + 'px';
        thumb.style.transform = 'translate3d(' + tx.toFixed(1) + 'px,0,0)';
        fitG.setAttribute('opacity', (1 - fa).toFixed(2));
        fillG.setAttribute('opacity', fa.toFixed(2));

        // Draw serene pastel sky + glowing sun + layered translucent wave hills
        const sky = ctx.createLinearGradient(0, 0, W, H);
        sky.addColorStop(0, '#ebf4ff');
        sky.addColorStop(0.55, '#d7e9ff');
        sky.addColorStop(1, '#c3dcfa');
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, W, H);

        // Soft glowing sun orb upper-right
        const sx = 196 + Math.sin(elapsed * 0.7) * 5;
        const sy = 46 + Math.cos(elapsed * 0.5) * 3;
        const sg = ctx.createRadialGradient(sx, sy, 2, sx, sy, 48);
        sg.addColorStop(0, '#ffffff');
        sg.addColorStop(0.35, 'rgba(255,255,255,0.75)');
        sg.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = sg;
        ctx.beginPath(); ctx.arc(sx, sy, 48, 0, Math.PI * 2); ctx.fill();

        // Back translucent hill wave
        ctx.fillStyle = 'rgba(147,183,230,0.48)';
        ctx.beginPath();
        ctx.moveTo(0, H);
        ctx.lineTo(0, 102);
        ctx.bezierCurveTo(78, 72, 162, 128, W, 94);
        ctx.lineTo(W, H);
        ctx.closePath();
        ctx.fill();

        // Front deeper slate-blue wave
        const wg = ctx.createLinearGradient(0, 92, 0, H);
        wg.addColorStop(0, 'rgba(126,158,205,0.72)');
        wg.addColorStop(1, 'rgba(100,132,182,0.9)');
        ctx.fillStyle = wg;
        ctx.beginPath();
        ctx.moveTo(0, H);
        ctx.lineTo(0, 118);
        ctx.bezierCurveTo(96, 102, 174, 140, W, 114);
        ctx.lineTo(W, H);
        ctx.closePath();
        ctx.fill();

        // Subtle rule-of-thirds composition grid fades in cleanly when Fill is active
        if (fa > 0.05) {
          ctx.strokeStyle = 'rgba(255,255,255,' + (fa * 0.42).toFixed(2) + ')';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(W / 3, 0); ctx.lineTo(W / 3, H);
          ctx.moveTo((W * 2) / 3, 0); ctx.lineTo((W * 2) / 3, H);
          ctx.moveTo(0, H / 3); ctx.lineTo(W, H / 3);
          ctx.moveTo(0, (H * 2) / 3); ctx.lineTo(W, (H * 2) / 3);
          ctx.stroke();
        }
      });
    `,
  },

  // =========================================================================
  // 232. motion-podcast-skip-ring
  // =========================================================================
  {
    slug: 'motion-podcast-skip-ring',
    section: 'motion',
    group: 'creative-media',
    titleZh: '快进快退 15 秒弹跳钮',
    titleEn: '±15s Skip Bounce Buttons',
    summaryZh: '暗黑玻璃播客 ±15 秒快进快退双胶囊，点击触发方向性弹簧旋转回弹、蓝光涟漪与上浮秒数徽章。',
    summaryEn: 'Dark frosted glass -15s / +15s skip pill with directional spring recoil, luminous ring halo, and rising delta badge.',
    tags: ['微交互', '弹簧动画'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'dark',
    params: [
      {
        key: 'skipSec', labelZh: '跳转秒数', labelEn: 'Skip Seconds', type: 'select', defaultValue: '15',
        options: [
          { value: '10', labelZh: '10 秒', labelEn: '10s' },
          { value: '15', labelZh: '15 秒', labelEn: '15s' },
          { value: '30', labelZh: '30 秒', labelEn: '30s' },
        ],
      },
      { key: 'accent', labelZh: '高亮光色', labelEn: 'Accent', type: 'color', defaultValue: '#3b9eff' },
    ],
    html: `
      <div class="ps-wrap" id="ps-card">
        <div class="ps-pill">
          <div class="ps-cell">
            <span class="ps-delta mono" id="ps-db">-15s</span>
            <button class="ps-skip" id="ps-back" aria-label="Skip back">
              <span class="ps-halo" id="ps-hb"></span>
              <span class="ps-ring" id="ps-rb"></span>
              <svg id="ps-sb" width="48" height="48" viewBox="0 0 48 48" fill="none">
                <path d="M16.2 12.6A14.2 14.2 0 1 0 38.2 24.8" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/>
                <path d="M17 7.6L12.2 12.8L18.2 16.4" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <span class="ps-num mono" id="ps-nb">15</span>
            </button>
          </div>
          <div class="ps-div"></div>
          <div class="ps-cell">
            <span class="ps-delta mono" id="ps-df">+15s</span>
            <button class="ps-skip" id="ps-fwd" aria-label="Skip forward">
              <span class="ps-halo" id="ps-hf"></span>
              <span class="ps-ring" id="ps-rf"></span>
              <svg id="ps-sf" width="48" height="48" viewBox="0 0 48 48" fill="none">
                <path d="M31.8 12.6A14.2 14.2 0 1 1 9.8 24.8" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/>
                <path d="M31 7.6L35.8 12.8L29.8 16.4" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <span class="ps-num mono" id="ps-nf">15</span>
            </button>
          </div>
        </div>
      </div>
    `,
    css: `
      .ps-wrap {
        position: relative;
        padding: 44px 32px 28px;
        display: grid;
        place-items: center;
      }
      .ps-pill {
        position: relative;
        display: flex;
        align-items: center;
        padding: 14px 26px;
        gap: 20px;
        border-radius: 99px;
        background: linear-gradient(180deg, #171c28 0%, #0d1018 100%);
        border: 1px solid rgba(255,255,255,0.12);
        box-shadow: 0 26px 64px rgba(0,0,0,0.72), inset 0 1px 0 rgba(255,255,255,0.11);
      }
      [data-theme="light"] .ps-pill {
        background: #ffffff;
        border-color: rgba(15,23,42,0.09);
        box-shadow: 0 16px 38px rgba(15,23,42,0.1);
      }
      .ps-cell {
        position: relative;
        display: grid;
        place-items: center;
      }
      .ps-div {
        width: 1px;
        height: 36px;
        background: rgba(255,255,255,0.09);
      }
      [data-theme="light"] .ps-div { background: rgba(15,23,42,0.08); }
      .ps-delta {
        position: absolute;
        top: -38px;
        left: 50%;
        transform: translateX(-50%);
        font-size: 11px;
        font-weight: 800;
        letter-spacing: 0.03em;
        color: #f0f9ff;
        background: color-mix(in srgb, var(--accent) 34%, #0b1930);
        border: 1px solid color-mix(in srgb, var(--accent) 68%, #ffffff);
        padding: 3px 10px;
        border-radius: 99px;
        box-shadow: 0 0 22px color-mix(in srgb, var(--accent) 58%, transparent);
        opacity: 0;
        pointer-events: none;
        white-space: nowrap;
      }
      .ps-skip {
        position: relative;
        width: 78px;
        height: 68px;
        border-radius: 99px;
        border: none;
        background: transparent;
        color: rgba(226,232,240,0.82);
        display: grid;
        place-items: center;
        cursor: pointer;
        transition: color 180ms ease;
      }
      [data-theme="light"] .ps-skip { color: #475569; }
      .ps-skip.lit {
        color: color-mix(in srgb, var(--accent) 72%, #ffffff);
      }
      .ps-halo {
        position: absolute;
        inset: -20px -16px;
        border-radius: 50%;
        background: radial-gradient(circle, color-mix(in srgb, var(--accent) 56%, transparent) 0%, color-mix(in srgb, var(--accent) 22%, transparent) 44%, transparent 74%);
        filter: blur(8px);
        opacity: 0;
        pointer-events: none;
      }
      .ps-ring {
        position: absolute;
        width: 58px;
        height: 58px;
        border-radius: 50%;
        border: 1.5px solid color-mix(in srgb, var(--accent) 78%, #ffffff);
        box-shadow: 0 0 18px color-mix(in srgb, var(--accent) 75%, transparent), inset 0 0 14px color-mix(in srgb, var(--accent) 32%, transparent);
        opacity: 0;
        pointer-events: none;
      }
      .ps-skip svg {
        position: relative;
        z-index: 2;
        will-change: transform;
      }
      .ps-skip.lit svg {
        filter: drop-shadow(0 0 14px color-mix(in srgb, var(--accent) 88%, transparent));
      }
      .ps-num {
        position: absolute;
        z-index: 3;
        font-size: 13px;
        font-weight: 800;
        top: 52.5%;
        transform: translateY(-50%);
        pointer-events: none;
      }
    `,
    js: `
      const card = document.getElementById('ps-card');
      const backBtn = document.getElementById('ps-back'), fwdBtn = document.getElementById('ps-fwd');
      const sb = document.getElementById('ps-sb'), sf = document.getElementById('ps-sf');
      const hb = document.getElementById('ps-hb'), hf = document.getElementById('ps-hf');
      const rbEl = document.getElementById('ps-rb'), rfEl = document.getElementById('ps-rf');
      const db = document.getElementById('ps-db'), df = document.getElementById('ps-df');
      const nb = document.getElementById('ps-nb'), nf = document.getElementById('ps-nf');
      const idle = FORMA.createIdleController(card, 2600);

      const spBack = new FORMA.Spring(0, { stiffness: 260, damping: 14 });
      const spFwd = new FORMA.Spring(0, { stiffness: 260, damping: 14 });
      let glowB = 0, glowF = 0;

      function doSkip(dir) {
        const step = Number(FORMA.params.skipSec) || 15;
        if (dir < 0) {
          spBack.impulse(-720);
          glowB = 1;
          db.textContent = '-' + step + 's';
        } else {
          spFwd.impulse(720);
          glowF = 1;
          df.textContent = '+' + step + 's';
        }
      }

      backBtn.addEventListener('click', (e) => { e.stopPropagation(); idle.markInput(); doSkip(-1); });
      fwdBtn.addEventListener('click', (e) => { e.stopPropagation(); idle.markInput(); doSkip(1); });
      card.addEventListener('click', () => { idle.markInput(); doSkip(dir); dir = -dir; });

      let last = -0.95, dir = 1;
      FORMA.createLoop(({ dt, elapsed }) => {
        const step = String(FORMA.params.skipSec || '15');
        nb.textContent = step; nf.textContent = step;

        if (idle.idle && elapsed - last > 1.2) {
          last = elapsed;
          doSkip(dir);
          dir = -dir;
        }
        const rb = spBack.step(dt), rf = spFwd.step(dt);
        glowB = Math.max(0, glowB - dt * 1.15);
        glowF = Math.max(0, glowF - dt * 1.15);
        const gb = glowB * glowB * (3 - 2 * glowB);
        const gf = glowF * glowF * (3 - 2 * glowF);

        sb.style.transform = 'rotate(' + rb.toFixed(1) + 'deg) scale(' + (1 + gb * 0.1).toFixed(3) + ')';
        sf.style.transform = 'rotate(' + rf.toFixed(1) + 'deg) scale(' + (1 + gf * 0.1).toFixed(3) + ')';

        backBtn.classList.toggle('lit', gb > 0.12);
        fwdBtn.classList.toggle('lit', gf > 0.12);
        hb.style.opacity = gb.toFixed(2);
        hf.style.opacity = gf.toFixed(2);
        rbEl.style.opacity = (gb * 0.85).toFixed(2);
        rbEl.style.transform = 'scale(' + (0.88 + (1 - gb) * 0.34).toFixed(3) + ')';
        rfEl.style.opacity = (gf * 0.85).toFixed(2);
        rfEl.style.transform = 'scale(' + (0.88 + (1 - gf) * 0.34).toFixed(3) + ')';

        db.style.opacity = (gb > 0.05 ? Math.min(1, gb * 1.25) : 0).toFixed(2);
        db.style.transform = 'translateX(-50%) translateY(' + ((1 - gb) * -10).toFixed(1) + 'px)';
        df.style.opacity = (gf > 0.05 ? Math.min(1, gf * 1.25) : 0).toFixed(2);
        df.style.transform = 'translateX(-50%) translateY(' + ((1 - gf) * -10).toFixed(1) + 'px)';
      });
    `,
  },

  // =========================================================================
  // 233. motion-chapter-scrub-bar
  // =========================================================================
  {
    slug: 'motion-chapter-scrub-bar',
    section: 'motion',
    group: 'creative-media',
    titleZh: '分段章节视频进度条',
    titleEn: 'Segmented Chapter Scrub Bar',
    summaryZh: '极简白瓷多章节分段进度条，刮擦时平滑抬高当前章节轨道、绽放蓝光圆珠并浮现暗黑章节时间码气泡。',
    summaryEn: 'Minimal segmented chapter scrubber expanding the active chapter with a glowing bead and floating dark timecode pill.',
    tags: ['微交互', '弹簧动画'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '进度高亮色', labelEn: 'Progress Color', type: 'color', defaultValue: '#0a7aff' },
      { key: 'expandedHeight', labelZh: '激活轨道高度', labelEn: 'Expanded Height', type: 'range', defaultValue: 8, min: 6, max: 14, step: 1, unit: 'px' },
    ],
    html: `
      <div class="ch-wrap" id="ch-card">
        <div class="ch-tip" id="ch-tip">
          <span class="ch-ts mono" id="ch-ts">01:17</span>
          <span class="ch-title" id="ch-title">Optics</span>
          <i class="ch-caret"></i>
        </div>
        <div class="ch-bar" id="ch-bar"></div>
        <div class="ch-bead" id="ch-bead"></div>
      </div>
    `,
    css: `
      .ch-wrap {
        position: relative;
        width: 380px;
        padding: 48px 10px 20px;
        cursor: ew-resize;
        touch-action: none;
      }
      .ch-tip {
        position: absolute;
        top: 8px;
        transform: translateX(-50%);
        background: #0f172a;
        color: #ffffff;
        border-radius: 99px;
        padding: 5px 11px;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        white-space: nowrap;
        pointer-events: none;
        box-shadow: 0 10px 24px rgba(15,23,42,0.22);
      }
      [data-theme="dark"] .ch-tip {
        background: #1e293b;
        border: 1px solid rgba(255,255,255,0.12);
      }
      .ch-ts {
        font-size: 9.5px;
        font-weight: 700;
        color: #7dd3fc;
      }
      .ch-title {
        font-size: 10px;
        font-weight: 600;
        color: #f8fafc;
      }
      .ch-caret {
        position: absolute;
        left: 50%;
        bottom: -3px;
        width: 6px;
        height: 6px;
        background: #0f172a;
        transform: translateX(-50%) rotate(45deg);
      }
      [data-theme="dark"] .ch-caret { background: #1e293b; }
      .ch-bar {
        position: relative;
        display: flex;
        align-items: center;
        gap: 4px;
        height: 18px;
      }
      .ch-seg {
        position: relative;
        height: 3.5px;
        border-radius: 99px;
        background: #e2e8f0;
        overflow: hidden;
        transition: height 200ms cubic-bezier(0.34,1.4,0.64,1);
      }
      [data-theme="dark"] .ch-seg { background: rgba(255,255,255,0.14); }
      .ch-fill {
        position: absolute;
        inset: 0 auto 0 0;
        background: var(--accent);
        border-radius: 99px;
      }
      .ch-bead {
        position: absolute;
        top: 57px;
        width: 11px;
        height: 11px;
        border-radius: 50%;
        background: #ffffff;
        border: 2.5px solid var(--accent);
        transform: translate(-50%, -50%);
        box-shadow:
          0 0 0 6px color-mix(in srgb, var(--accent) 16%, transparent),
          0 4px 12px color-mix(in srgb, var(--accent) 35%, transparent);
        pointer-events: none;
      }
    `,
    js: `
      const card = document.getElementById('ch-card');
      const bar = document.getElementById('ch-bar');
      const tip = document.getElementById('ch-tip');
      const bead = document.getElementById('ch-bead');
      const titleEl = document.getElementById('ch-title');
      const tsEl = document.getElementById('ch-ts');
      const idle = FORMA.createIdleController(card, 2500);

      const chapters = [
        { name: 'Intro', w: 20 },
        { name: 'Optics', w: 30 },
        { name: 'Motion', w: 28 },
        { name: 'Finish', w: 22 },
      ];
      let acc = 0;
      const segs = chapters.map((c) => {
        const start = acc / 100;
        acc += c.w;
        const end = acc / 100;
        const el = document.createElement('div');
        el.className = 'ch-seg';
        el.style.flex = String(c.w);
        const fill = document.createElement('div');
        fill.className = 'ch-fill';
        el.appendChild(fill);
        bar.appendChild(el);
        return { el, fill, start, end, name: c.name };
      });

      const spP = new FORMA.Spring(0.24, { stiffness: 210, damping: 23 });
      function setPtr(e) {
        const r = bar.getBoundingClientRect();
        spP.set(FORMA.clamp((e.clientX - r.left) / r.width, 0.02, 0.98));
      }
      card.addEventListener('pointermove', (e) => { idle.markInput(); setPtr(e); });
      card.addEventListener('pointerdown', (e) => { idle.markInput(); setPtr(e); });

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          const phase = (elapsed * 0.24) % 2;
          const tri = phase <= 1 ? phase : 2 - phase;
          const eased = tri * tri * (3 - 2 * tri);
          spP.set(0.18 + eased * 0.72);
        }
        const p = FORMA.clamp(spP.step(dt), 0.01, 0.99);
        const expH = Number(FORMA.params.expandedHeight) || 8;
        let activeSeg = segs[0];
        segs.forEach((s) => {
          const local = FORMA.clamp((p - s.start) / (s.end - s.start), 0, 1);
          const isCur = p >= s.start && p <= s.end;
          if (isCur) activeSeg = s;
          s.el.style.height = (isCur ? expH : 3.5) + 'px';
          s.fill.style.width = (local * 100).toFixed(1) + '%';
        });

        const totalSec = Math.round(p * 300);
        const mm = String(Math.floor(totalSec / 60)).padStart(2, '0');
        const ss = String(totalSec % 60).padStart(2, '0');
        tsEl.textContent = mm + ':' + ss;
        titleEl.textContent = activeSeg.name;

        const barW = 360;
        const bx = 10 + p * barW;
        bead.style.left = bx.toFixed(1) + 'px';
        tip.style.left = FORMA.clamp(bx, 56, 380 - 56).toFixed(1) + 'px';
      });
    `,
  },

  // =========================================================================
  // 234. motion-mic-mute-toggle
  // =========================================================================
  {
    slug: 'motion-mic-mute-toggle',
    section: 'motion',
    group: 'creative-media',
    titleZh: '麦克风静音斜线切钮',
    titleEn: 'Mic Mute Slash Toggle',
    summaryZh: '暗黑悬浮圆形录音麦克风开关，收音态环绕三层同心声波雷达环，静音态收束光环并划出斜线伴随弹性微震。',
    summaryEn: 'Circular studio mic toggle radiating concentric acoustic rings when live, collapsing cleanly with an animated slash when muted.',
    tags: ['微交互', '暗黑质感'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '声波高亮色', labelEn: 'Live Ring Color', type: 'color', defaultValue: '#3b9eff' },
      { key: 'recoil', labelZh: '静音震感', labelEn: 'Mute Recoil', type: 'range', defaultValue: 1, min: 0.3, max: 1.8, step: 0.1 },
    ],
    html: `
      <div class="mm-stage" id="mm-stage">
        <canvas id="mm-cv" width="248" height="248"></canvas>
        <button class="mm-btn" id="mm-pill" aria-label="Toggle microphone">
          <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">
            <rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor" stroke="none"/>
            <path d="M5.5 11a6.5 6.5 0 0 0 13 0"/>
            <line x1="12" y1="17.5" x2="12" y2="20.5"/>
            <line x1="9" y1="20.5" x2="15" y2="20.5"/>
            <line class="mm-slash-bg" x1="4" y1="4" x2="20" y2="20" stroke="#141822" stroke-width="4.4"/>
            <line class="mm-slash" x1="4" y1="4" x2="20" y2="20" stroke="#cbd5e1" stroke-width="2.1"/>
          </svg>
        </button>
      </div>
    `,
    css: `
      .mm-stage {
        position: relative;
        width: 248px;
        height: 248px;
        display: grid;
        place-items: center;
      }
      #mm-cv {
        position: absolute;
        inset: 0;
        width: 248px;
        height: 248px;
        pointer-events: none;
      }
      .mm-btn {
        position: relative;
        z-index: 2;
        width: 102px;
        height: 102px;
        border-radius: 50%;
        background: radial-gradient(circle at 35% 28%, #283146, #131824 72%, #0c0f18 100%);
        border: 1.5px solid rgba(255,255,255,0.16);
        color: #f8fafc;
        display: grid;
        place-items: center;
        cursor: pointer;
        box-shadow: 0 18px 46px rgba(0,0,0,0.65), inset 0 1px 0 rgba(255,255,255,0.2);
        transition: color 220ms ease, border-color 220ms ease, background 220ms ease;
      }
      [data-theme="light"] .mm-btn {
        background: #ffffff;
        color: #0f172a;
        border-color: rgba(15,23,42,0.12);
        box-shadow: 0 14px 32px rgba(15,23,42,0.12);
      }
      .mm-btn.muted {
        color: #7c8aa0;
        border-color: rgba(255,255,255,0.09);
        background: radial-gradient(circle at 35% 30%, #1c212e, #10131b 76%);
      }
      [data-theme="light"] .mm-btn.muted { background: #f1f5f9; color: #94a3b8; }
      .mm-slash-bg, .mm-slash {
        stroke-dasharray: 24;
        stroke-dashoffset: 24;
        transition: stroke-dashoffset 240ms cubic-bezier(0.22,1,0.36,1);
      }
      .mm-btn.muted .mm-slash-bg,
      .mm-btn.muted .mm-slash {
        stroke-dashoffset: 0;
      }
    `,
    js: `
      const stg = document.getElementById('mm-stage');
      const pill = document.getElementById('mm-pill');
      const cv = document.getElementById('mm-cv');
      const ctx = cv.getContext('2d');
      const idle = FORMA.createIdleController(stg, 2600);

      const S = 248, C = S / 2;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = S * dpr; cv.height = S * dpr;
      ctx.scale(dpr, dpr);

      let muted = false;
      const spShake = new FORMA.Spring(0, { stiffness: 520, damping: 14 });
      const spLive = new FORMA.Spring(1, { stiffness: 160, damping: 20 });

      function setMuted(m) {
        muted = m;
        pill.classList.toggle('muted', muted);
        spLive.set(muted ? 0 : 1);
        if (muted) {
          spShake.impulse(220 * (Number(FORMA.params.recoil) || 1));
        }
      }
      pill.addEventListener('click', () => { idle.markInput(); setMuted(!muted); });

      let last = 0;
      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle && elapsed - last > 1.75) {
          last = elapsed;
          setMuted(!muted);
        }
        const sx = spShake.step(dt);
        const live = FORMA.clamp(spLive.step(dt), 0, 1);
        pill.style.transform = 'translateX(' + sx.toFixed(1) + 'px)';

        const accent = String(FORMA.params.accent || '#3b9eff');
        ctx.clearRect(0, 0, S, S);

        if (live > 0.01) {
          // Soft central ambient glow
          const glow = ctx.createRadialGradient(C, C, 38, C, C, 114);
          glow.addColorStop(0, 'rgba(59,158,255,' + (0.34 * live).toFixed(2) + ')');
          glow.addColorStop(0.55, 'rgba(59,158,255,' + (0.14 * live).toFixed(2) + ')');
          glow.addColorStop(1, 'rgba(59,158,255,0)');
          ctx.fillStyle = glow;
          ctx.beginPath(); ctx.arc(C, C, 114, 0, Math.PI * 2); ctx.fill();

          // 3 concentric breathing acoustic rings
          const lvl = 0.5 + 0.5 * Math.sin(elapsed * 4.2);
          [64, 82, 100].forEach((baseR, i) => {
            const r = (baseR + Math.sin(elapsed * 3.2 - i * 0.9) * 4.5 + lvl * 3.2) * (0.74 + 0.26 * live);
            ctx.strokeStyle = accent;
            ctx.globalAlpha = live * (0.62 - i * 0.17);
            ctx.lineWidth = i === 0 ? 2.0 : 1.35;
            ctx.beginPath();
            ctx.arc(C, C, r, 0, Math.PI * 2);
            ctx.stroke();
          });
          ctx.globalAlpha = 1;
        }
      });
    `,
  },

  // =========================================================================
  // 235. motion-eq-preset-pills
  // =========================================================================
  {
    slug: 'motion-eq-preset-pills',
    section: 'motion',
    group: 'creative-media',
    titleZh: '声学均衡器预设胶囊',
    titleEn: 'Acoustic EQ Preset Pills',
    summaryZh: '极简白瓷声学均衡预设卡（Flat / Vocal / Bass），白底滑块胶囊弹簧切换并平滑重塑三节点蓝光频响曲线。',
    summaryEn: 'Clean porcelain EQ preset card smoothly spring-morphing a 3-node acoustic frequency curve across Flat, Vocal, and Bass.',
    tags: ['微交互', '弹簧动画'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'light',
    params: [
      {
        key: 'preset', labelZh: '声学预设', labelEn: 'EQ Preset', type: 'select', defaultValue: 'flat',
        options: [
          { value: 'flat', labelZh: '平直 Flat', labelEn: 'Flat' },
          { value: 'vocal', labelZh: '人声 Vocal', labelEn: 'Vocal' },
          { value: 'bass', labelZh: '低音 Bass', labelEn: 'Bass' },
          { value: 'studio', labelZh: '监听 Studio', labelEn: 'Studio' },
        ],
      },
      { key: 'accent', labelZh: '曲线主色', labelEn: 'Curve Color', type: 'color', defaultValue: '#0a7aff' },
      { key: 'energy', labelZh: '律动幅度', labelEn: 'Motion Energy', type: 'range', defaultValue: 0.35, min: 0, max: 1.4, step: 0.1 },
    ],
    html: `
      <div class="ep-card" id="ep-card">
        <div class="ep-vp">
          <canvas id="ep-cv" width="272" height="106"></canvas>
          <div class="ep-hz mono"><span>60Hz</span><span>1kHz</span><span>8kHz</span></div>
        </div>
        <div class="ep-pills" id="ep-pills">
          <div class="ep-thumb" id="ep-thumb"></div>
          <button class="ep-btn active" data-p="flat" data-i="0">Flat</button>
          <button class="ep-btn" data-p="vocal" data-i="1">Vocal</button>
          <button class="ep-btn" data-p="bass" data-i="2">Bass</button>
        </div>
      </div>
    `,
    css: `
      .ep-card {
        width: 296px;
        background: #ffffff;
        border: 1px solid rgba(15,23,42,0.07);
        border-radius: 22px;
        padding: 12px;
        box-shadow: 0 22px 54px rgba(15,23,42,0.09), 0 2px 8px rgba(15,23,42,0.04);
      }
      [data-theme="dark"] .ep-card {
        background: #141720;
        border-color: rgba(255,255,255,0.09);
        box-shadow: 0 22px 54px rgba(0,0,0,0.55);
      }
      .ep-vp {
        position: relative;
        border-radius: 14px;
        overflow: hidden;
        background: #f8fbff;
        border: 1px solid rgba(15,23,42,0.05);
      }
      [data-theme="dark"] .ep-vp { background: #0c1018; border-color: rgba(255,255,255,0.07); }
      #ep-cv { width: 272px; height: 106px; display: block; }
      .ep-hz {
        position: absolute;
        left: 28px;
        right: 28px;
        bottom: 6px;
        display: flex;
        justify-content: space-between;
        font-size: 8px;
        font-weight: 700;
        color: #94a3b8;
        pointer-events: none;
      }
      .ep-pills {
        position: relative;
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        padding: 3px;
        margin-top: 10px;
        border-radius: 12px;
        background: #f1f5f9;
      }
      [data-theme="dark"] .ep-pills { background: #0b0e15; }
      .ep-thumb {
        position: absolute;
        top: 3px;
        left: 3px;
        width: calc((100% - 6px) / 3);
        height: calc(100% - 6px);
        border-radius: 9px;
        background: #ffffff;
        box-shadow: 0 2px 8px rgba(15,23,42,0.1);
        pointer-events: none;
      }
      [data-theme="dark"] .ep-thumb { background: #1e2433; box-shadow: 0 2px 10px rgba(0,0,0,0.45); }
      .ep-btn {
        position: relative;
        z-index: 2;
        border: none;
        background: transparent;
        color: #64748b;
        font-size: 11px;
        font-weight: 700;
        padding: 7px 0;
        border-radius: 9px;
        cursor: pointer;
        transition: color 180ms ease;
      }
      .ep-btn.active { color: var(--accent); }
    `,
    js: `
      const card = document.getElementById('ep-card');
      const cv = document.getElementById('ep-cv');
      const ctx = cv.getContext('2d');
      const thumb = document.getElementById('ep-thumb');
      const btns = Array.from(stage.querySelectorAll('.ep-btn'));
      const idle = FORMA.createIdleController(card, 2600);

      const W = 272, H = 106;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.scale(dpr, dpr);

      // 3 key nodes: 60Hz, 1kHz, 8kHz
      const shapes = {
        flat:   [0.54, 0.56, 0.54],
        vocal:  [0.44, 0.80, 0.62],
        bass:   [0.82, 0.52, 0.46],
        studio: [0.68, 0.50, 0.76],
      };
      const order = ['flat', 'vocal', 'bass'];
      let cur = String(FORMA.params.preset || 'flat');
      if (!shapes[cur]) cur = 'flat';
      const springs = shapes[cur].map((v) => new FORMA.Spring(v, { stiffness: 170, damping: 18 }));
      const spT = new FORMA.Spring(Math.max(0, order.indexOf(cur)), { stiffness: 280, damping: 24 });

      function setPreset(p) {
        if (!shapes[p]) return;
        cur = p;
        shapes[p].forEach((v, i) => springs[i].set(v));
        const idx = order.indexOf(p);
        if (idx >= 0) spT.set(idx);
        btns.forEach((b) => b.classList.toggle('active', b.dataset.p === p));
      }
      setPreset(cur);
      btns.forEach((b) => b.addEventListener('click', () => { idle.markInput(); setPreset(b.dataset.p); }));
      FORMA.onUpdate(({ reason, params }) => {
        if (reason === 'params' || reason === 'reset') setPreset(String(params.preset || 'flat'));
      });

      let last = 0;
      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle && elapsed - last > 1.25) {
          last = elapsed;
          const next = order[(order.indexOf(cur) + 1) % order.length];
          setPreset(next);
        }
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#0a7aff');
        const energy = Number(FORMA.params.energy) ?? 0.35;
        const tIdx = spT.step(dt);
        thumb.style.transform = 'translate3d(' + (tIdx * 100).toFixed(2) + '%,0,0)';

        ctx.clearRect(0, 0, W, H);

        // Subtle horizontal + vertical hairlines
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.06)' : 'rgba(15,23,42,0.05)';
        ctx.lineWidth = 1;
        [0.3, 0.55, 0.78].forEach((f) => {
          ctx.beginPath(); ctx.moveTo(0, H * f); ctx.lineTo(W, H * f); ctx.stroke();
        });

        const nodeXs = [48, 136, 224];
        const nodes = springs.map((sp, i) => {
          const base = sp.step(dt);
          const osc = Math.sin(elapsed * 3.1 + i * 1.1) * 0.025 * energy;
          const y = (1 - FORMA.clamp(base + osc, 0.14, 0.90)) * (H - 30) + 12;
          return [nodeXs[i], y];
        });

        // Build smooth spline across full width
        const pts = [[0, nodes[0][1] + 4], nodes[0], nodes[1], nodes[2], [W, nodes[2][1] + 5]];
        ctx.beginPath();
        ctx.moveTo(pts[0][0], pts[0][1]);
        for (let i = 0; i < pts.length - 1; i++) {
          const p0 = pts[Math.max(0, i - 1)];
          const p1 = pts[i];
          const p2 = pts[i + 1];
          const p3 = pts[Math.min(pts.length - 1, i + 2)];
          const cp1x = p1[0] + (p2[0] - p0[0]) / 6;
          const cp1y = p1[1] + (p2[1] - p0[1]) / 6;
          const cp2x = p2[0] - (p3[0] - p1[0]) / 6;
          const cp2y = p2[1] - (p3[1] - p1[1]) / 6;
          ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, p2[0], p2[1]);
        }

        // Soft vertical gradient fill
        ctx.save();
        ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath();
        const g = ctx.createLinearGradient(0, 10, 0, H);
        g.addColorStop(0, accent);
        g.addColorStop(1, 'rgba(10,122,255,0)');
        ctx.globalAlpha = dark ? 0.28 : 0.18;
        ctx.fillStyle = g;
        ctx.fill();
        ctx.restore();

        // Crisp curve stroke
        ctx.strokeStyle = accent;
        ctx.lineWidth = 2.2;
        ctx.stroke();

        // Subtle vertical drop stems + crisp hollow white-centered control nodes
        nodes.forEach(([x, y]) => {
          ctx.strokeStyle = 'rgba(10,122,255,0.16)';
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(x, y + 4); ctx.lineTo(x, H - 18); ctx.stroke();

          ctx.fillStyle = dark ? '#141720' : '#ffffff';
          ctx.strokeStyle = accent;
          ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(x, y, 3.6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        });
      });
    `,
  },

  // =========================================================================
  // 236. motion-loop-shuffle-bar
  // =========================================================================
  {
    slug: 'motion-loop-shuffle-bar',
    section: 'motion',
    group: 'creative-media',
    titleZh: '循环与随机双态控制条',
    titleEn: 'Loop & Shuffle Transport Bar',
    summaryZh: '暗黑玻璃随机与循环双态胶囊，激活态绽放内部蓝光、路径描边高亮、单曲循环 1 徽章与底部蓝点指示。',
    summaryEn: 'Minimal dark glass Shuffle & Loop capsule with internal cobalt glow, active indicator dot, and Repeat-One badge.',
    tags: ['微交互', '暗黑质感'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '激活高亮色', labelEn: 'Active Color', type: 'color', defaultValue: '#3b9eff' },
      { key: 'showLabels', labelZh: '显示状态文字', labelEn: 'Status Labels', type: 'toggle', defaultValue: false },
    ],
    html: `
      <div class="ls-wrap" id="ls-wrap">
        <div class="ls-bar">
          <button class="ls-btn" id="ls-shuf" title="Shuffle">
            <span class="ls-glow"></span>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
              <path d="M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>
            </svg>
            <i class="ls-dot"></i>
          </button>
          <div class="ls-div"></div>
          <button class="ls-btn on" id="ls-loop" title="Loop">
            <span class="ls-glow"></span>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
              <path d="M17 2l4 4-4 4"/>
              <path d="M3 11V9a4 4 0 0 1 4-4h14"/>
              <path d="M7 22l-4-4 4-4"/>
              <path d="M21 13v2a4 4 0 0 1-4 4H3"/>
            </svg>
            <span class="ls-one mono" id="ls-one">1</span>
            <i class="ls-dot"></i>
          </button>
        </div>
        <div class="ls-status mono" id="ls-status">SHUFFLE OFF · REPEAT ALL</div>
      </div>
    `,
    css: `
      .ls-wrap { display: flex; flex-direction: column; align-items: center; gap: 12px; }
      .ls-bar {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 10px 14px;
        border-radius: 99px;
        background: linear-gradient(180deg, #161b26 0%, #0c0f17 100%);
        border: 1px solid rgba(255,255,255,0.12);
        box-shadow: 0 24px 60px rgba(0,0,0,0.72), inset 0 1px 0 rgba(255,255,255,0.1);
      }
      [data-theme="light"] .ls-bar {
        background: #ffffff;
        border-color: rgba(15,23,42,0.09);
        box-shadow: 0 16px 38px rgba(15,23,42,0.1);
      }
      .ls-div { width: 1px; height: 32px; background: rgba(255,255,255,0.08); }
      [data-theme="light"] .ls-div { background: rgba(15,23,42,0.08); }
      .ls-btn {
        position: relative;
        width: 96px;
        height: 64px;
        border-radius: 99px;
        border: none;
        background: transparent;
        color: rgba(226,232,240,0.48);
        display: grid;
        place-items: center;
        cursor: pointer;
        transition: color 200ms ease, transform 160ms cubic-bezier(0.34,1.5,0.64,1);
      }
      [data-theme="light"] .ls-btn { color: #94a3b8; }
      .ls-btn:active { transform: scale(0.92); }
      .ls-btn.on { color: color-mix(in srgb, var(--accent) 82%, #e0f2fe); }
      .ls-glow {
        position: absolute;
        inset: -10px -6px;
        border-radius: 99px;
        background: radial-gradient(circle, color-mix(in srgb, var(--accent) 44%, transparent) 0%, color-mix(in srgb, var(--accent) 14%, transparent) 48%, transparent 76%);
        filter: blur(10px);
        opacity: 0;
        transition: opacity 220ms ease;
        pointer-events: none;
      }
      .ls-btn.on .ls-glow { opacity: 1; }
      .ls-btn svg { position: relative; z-index: 2; }
      .ls-btn.on svg { filter: drop-shadow(0 0 12px color-mix(in srgb, var(--accent) 80%, transparent)); }
      .ls-dot {
        position: absolute;
        bottom: 8px;
        width: 4.5px;
        height: 4.5px;
        border-radius: 50%;
        background: color-mix(in srgb, var(--accent) 70%, #ffffff);
        box-shadow: 0 0 10px var(--accent);
        transform: scale(0);
        transition: transform 220ms cubic-bezier(0.34,1.6,0.64,1);
      }
      .ls-btn.on .ls-dot { transform: scale(1); }
      .ls-one {
        position: absolute;
        z-index: 3;
        font-size: 9px;
        font-weight: 800;
        color: #f0f9ff;
        background: #0c172b;
        border: 1.4px solid color-mix(in srgb, var(--accent) 85%, #ffffff);
        width: 15px;
        height: 15px;
        border-radius: 50%;
        display: grid;
        place-items: center;
        box-shadow: 0 0 10px color-mix(in srgb, var(--accent) 70%, transparent);
        transform: scale(0);
        transition: transform 220ms cubic-bezier(0.34,1.6,0.64,1);
      }
      .ls-btn.one .ls-one { transform: scale(1); }
      .ls-status {
        font-size: 9.5px;
        font-weight: 700;
        color: rgba(148,163,184,0.72);
        letter-spacing: 0.08em;
        transition: opacity 200ms ease;
      }
    `,
    js: `
      const wrap = document.getElementById('ls-wrap');
      const shufBtn = document.getElementById('ls-shuf');
      const loopBtn = document.getElementById('ls-loop');
      const status = document.getElementById('ls-status');
      const idle = FORMA.createIdleController(wrap, 2600);

      let shuffle = false, loopMode = 1; // loopMode: 0 off, 1 all, 2 one

      function sync() {
        shufBtn.classList.toggle('on', shuffle);
        loopBtn.classList.toggle('on', loopMode > 0);
        loopBtn.classList.toggle('one', loopMode === 2);
        const ltxt = loopMode === 0 ? 'REPEAT OFF' : loopMode === 1 ? 'REPEAT ALL' : 'REPEAT ONE';
        status.textContent = (shuffle ? 'SHUFFLE ON' : 'SHUFFLE OFF') + ' · ' + ltxt;
        status.style.opacity = FORMA.params.showLabels === true ? '1' : '0';
      }
      sync();

      shufBtn.addEventListener('click', (e) => { e.stopPropagation(); idle.markInput(); shuffle = !shuffle; sync(); });
      loopBtn.addEventListener('click', (e) => { e.stopPropagation(); idle.markInput(); loopMode = (loopMode + 1) % 3; sync(); });
      wrap.addEventListener('click', () => {
        idle.markInput();
        sIdx = (sIdx + 1) % states.length;
        shuffle = states[sIdx][0];
        loopMode = states[sIdx][1];
        sync();
      });
      FORMA.onUpdate(sync);

      // Choreography matching ref: [off, loopAll] -> [off, loopOne] -> [shuf, loopAll] -> [shuf, off]
      const states = [
        [false, 1],
        [false, 2],
        [true, 1],
        [true, 0],
      ];
      let sIdx = 0, last = -0.78;
      FORMA.createLoop(({ elapsed }) => {
        if (idle.idle && elapsed - last > 1.15) {
          last = elapsed;
          sIdx = (sIdx + 1) % states.length;
          shuffle = states[sIdx][0];
          loopMode = states[sIdx][1];
          sync();
        }
      });
    `,
  },

  // =========================================================================
  // 237. motion-subtitle-cc-pill
  // =========================================================================
  {
    slug: 'motion-subtitle-cc-pill',
    section: 'motion',
    group: 'creative-media',
    titleZh: '字幕轨道切换悬浮胶囊',
    titleEn: 'Subtitle CC Track Pill',
    summaryZh: 'Apple TV 风格悬浮白瓷 CC 字幕菜单（Off / English / 中文），浅蓝勾选条顺滑切换并联动底部蓝色 CC 胶囊按钮。',
    summaryEn: 'Crisp Apple-style floating CC track popover (Off / English / 中文) with spring-gliding blue selection row and CC toggle pill.',
    tags: ['微交互', '弹簧动画'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'light',
    params: [
      {
        key: 'lang', labelZh: '字幕语言', labelEn: 'Subtitle Track', type: 'select', defaultValue: 'off',
        options: [
          { value: 'off', labelZh: '关闭 Off', labelEn: 'Off' },
          { value: 'en', labelZh: 'English', labelEn: 'English' },
          { value: 'zh', labelZh: '中文', labelEn: 'Chinese' },
        ],
      },
      { key: 'accent', labelZh: '选中高亮', labelEn: 'Accent', type: 'color', defaultValue: '#0a7aff' },
    ],
    html: `
      <div class="cc-wrap" id="cc-stage">
        <div class="cc-menu open" id="cc-menu">
          <div class="cc-hi" id="cc-hi"></div>
          <button class="cc-opt active" data-l="off" data-i="0">
            <span>Off</span>
            <svg class="cc-chk" width="13" height="13" viewBox="0 0 16 16" fill="none"><path d="M3.5 8.5L6.5 11.5L12.5 4.8" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
          <button class="cc-opt" data-l="en" data-i="1">
            <span>English</span>
            <svg class="cc-chk" width="13" height="13" viewBox="0 0 16 16" fill="none"><path d="M3.5 8.5L6.5 11.5L12.5 4.8" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
          <button class="cc-opt" data-l="zh" data-i="2">
            <span>中文</span>
            <svg class="cc-chk" width="13" height="13" viewBox="0 0 16 16" fill="none"><path d="M3.5 8.5L6.5 11.5L12.5 4.8" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
        </div>
        <button class="cc-btn" id="cc-btn" aria-label="Toggle CC menu">
          <span class="cc-box mono">CC</span>
        </button>
      </div>
    `,
    css: `
      .cc-wrap {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 12px;
      }
      .cc-menu {
        position: relative;
        width: 174px;
        padding: 7px;
        border-radius: 18px;
        background: #ffffff;
        border: 1px solid rgba(15,23,42,0.07);
        box-shadow: 0 18px 42px rgba(15,23,42,0.11), 0 2px 8px rgba(15,23,42,0.04);
        display: flex;
        flex-direction: column;
        gap: 2px;
        transform-origin: bottom center;
        transition: transform 240ms cubic-bezier(0.34,1.4,0.64,1), opacity 180ms ease;
        transform: scale(0.88) translateY(8px);
        opacity: 0;
        pointer-events: none;
      }
      [data-theme="dark"] .cc-menu {
        background: #171b24;
        border-color: rgba(255,255,255,0.1);
        box-shadow: 0 20px 48px rgba(0,0,0,0.58);
      }
      .cc-menu.open {
        transform: scale(1) translateY(0);
        opacity: 1;
        pointer-events: auto;
      }
      .cc-hi {
        position: absolute;
        left: 7px;
        right: 7px;
        top: 7px;
        height: 34px;
        border-radius: 10px;
        background: color-mix(in srgb, var(--accent) 11%, #ffffff);
        border: 1px solid color-mix(in srgb, var(--accent) 20%, transparent);
        pointer-events: none;
        will-change: transform;
      }
      [data-theme="dark"] .cc-hi {
        background: color-mix(in srgb, var(--accent) 22%, #171b24);
      }
      .cc-opt {
        position: relative;
        z-index: 2;
        height: 34px;
        padding: 0 11px;
        border: none;
        border-radius: 10px;
        background: transparent;
        color: #334155;
        font-size: 12px;
        font-weight: 600;
        display: flex;
        align-items: center;
        justify-content: space-between;
        cursor: pointer;
        transition: color 180ms ease;
      }
      [data-theme="dark"] .cc-opt { color: #cbd5e1; }
      .cc-opt.active { color: var(--accent); font-weight: 700; }
      .cc-chk {
        opacity: 0;
        transform: scale(0.6);
        transition: opacity 180ms ease, transform 200ms cubic-bezier(0.34,1.5,0.64,1);
      }
      .cc-opt.active .cc-chk { opacity: 1; transform: scale(1); }
      .cc-btn {
        width: 58px;
        height: 34px;
        border-radius: 11px;
        border: 1px solid rgba(15,23,42,0.1);
        background: #ffffff;
        color: #475569;
        display: grid;
        place-items: center;
        cursor: pointer;
        box-shadow: 0 6px 18px rgba(15,23,42,0.08);
        transition: background-color 220ms ease, border-color 220ms ease, color 220ms ease, box-shadow 220ms ease, transform 140ms ease;
      }
      [data-theme="dark"] .cc-btn {
        background: #171b24;
        border-color: rgba(255,255,255,0.12);
        color: #cbd5e1;
      }
      .cc-btn:active { transform: scale(0.93); }
      .cc-btn.on {
        background: var(--accent);
        border-color: transparent;
        color: #ffffff;
        box-shadow: 0 8px 20px color-mix(in srgb, var(--accent) 42%, transparent);
      }
      .cc-box {
        font-size: 10px;
        font-weight: 800;
        letter-spacing: 0.04em;
        padding: 1.5px 5px;
        border-radius: 4.5px;
        border: 1.5px solid currentColor;
        line-height: 1.1;
      }
    `,
    js: `
      const stg = document.getElementById('cc-stage');
      const menu = document.getElementById('cc-menu');
      const hi = document.getElementById('cc-hi');
      const btn = document.getElementById('cc-btn');
      const opts = Array.from(stage.querySelectorAll('.cc-opt'));
      const idle = FORMA.createIdleController(stg, 2600);

      const order = ['off', 'en', 'zh'];
      let lang = String(FORMA.params.lang || 'off');
      if (!order.includes(lang)) lang = 'off';
      let open = true;
      const spY = new FORMA.Spring(order.indexOf(lang) * 36, { stiffness: 300, damping: 25 });

      function sync() {
        const idx = Math.max(0, order.indexOf(lang));
        spY.set(idx * 36);
        btn.classList.toggle('on', lang !== 'off');
        menu.classList.toggle('open', open);
        opts.forEach((o) => o.classList.toggle('active', o.dataset.l === lang));
      }
      sync();

      btn.addEventListener('click', (e) => { e.stopPropagation(); idle.markInput(); open = !open; sync(); });
      opts.forEach((o) => o.addEventListener('click', (e) => { e.stopPropagation(); idle.markInput(); lang = o.dataset.l; sync(); }));
      stg.addEventListener('click', () => {
        idle.markInput();
        lang = order[(order.indexOf(lang) + 1) % order.length];
        open = true;
        sync();
      });
      FORMA.onUpdate(({ reason, params }) => {
        if (reason === 'params' || reason === 'reset') {
          const next = String(params.lang || 'off');
          if (order.includes(next)) { lang = next; sync(); }
        }
      });

      let last = 0;
      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle && elapsed - last > 1.2) {
          last = elapsed;
          open = true;
          lang = order[(order.indexOf(lang) + 1) % order.length];
          sync();
        }
        const y = spY.step(dt);
        hi.style.transform = 'translate3d(0,' + y.toFixed(1) + 'px,0)';
      });
    `,
  },

  // =========================================================================
  // 238. motion-airplay-cast-ring
  // =========================================================================
  {
    slug: 'motion-airplay-cast-ring',
    section: 'motion',
    group: 'creative-media',
    titleZh: '无线投屏声波连接钮',
    titleEn: 'AirPlay Cast Wave Button',
    summaryZh: '暗黑玻璃无线投屏胶囊，点击顺序点亮三层同心投屏声波弧线并从 Cast Device 平滑切换至 Studio Display。',
    summaryEn: 'Dark frosted AirPlay cast pill pulsing concentric radio arcs while sliding smoothly from Cast Device to Connecting and Studio Display.',
    tags: ['微交互', '暗黑质感'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '声波主色', labelEn: 'Wave Color', type: 'color', defaultValue: '#3b9eff' },
      { key: 'pulseSpeed', labelZh: '扩散速率', labelEn: 'Pulse Speed', type: 'range', defaultValue: 1, min: 0.5, max: 2, step: 0.1 },
    ],
    html: `
      <button class="ap-pill" id="ap-card" aria-label="AirPlay Cast">
        <span class="ap-halo" id="ap-halo"></span>
        <span class="ap-ico-well" id="ap-well">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round">
            <path id="ap-a3" d="M4.2 15.8A9 9 0 1 1 19.8 15.8"/>
            <path id="ap-a2" d="M7.1 14.5A5.8 5.8 0 1 1 16.9 14.5"/>
            <path id="ap-a1" d="M9.8 13.4A2.8 2.8 0 1 1 14.2 13.4"/>
            <polygon points="12 13.4 16 19 8 19 12 13.4" fill="currentColor" stroke="none"/>
          </svg>
        </span>
        <span class="ap-txt-clip">
          <span class="ap-lbl" id="ap-l0">Cast Device</span>
          <span class="ap-lbl" id="ap-l1">Connecting...</span>
          <span class="ap-lbl" id="ap-l2">Studio Display</span>
        </span>
        <span class="ap-dot" id="ap-dot"></span>
      </button>
    `,
    css: `
      .ap-pill {
        position: relative;
        width: 320px;
        height: 74px;
        padding: 0 24px 0 13px;
        border-radius: 99px;
        background: linear-gradient(180deg, #161b26 0%, #0b0e16 100%);
        border: 1px solid rgba(255,255,255,0.11);
        box-shadow: 0 26px 64px rgba(0,0,0,0.72), inset 0 1px 0 rgba(255,255,255,0.1);
        display: flex;
        align-items: center;
        gap: 15px;
        cursor: pointer;
        color: #f8fafc;
        transition: border-color 240ms ease;
      }
      [data-theme="light"] .ap-pill {
        background: #ffffff;
        border-color: rgba(15,23,42,0.09);
        color: #0f172a;
        box-shadow: 0 16px 38px rgba(15,23,42,0.1);
      }
      .ap-pill.active {
        border-color: color-mix(in srgb, var(--accent) 48%, rgba(255,255,255,0.14));
      }
      .ap-halo {
        position: absolute;
        left: -2px;
        top: 50%;
        width: 82px;
        height: 82px;
        border-radius: 50%;
        transform: translateY(-50%);
        background: radial-gradient(circle, color-mix(in srgb, var(--accent) 62%, transparent) 0%, color-mix(in srgb, var(--accent) 22%, transparent) 46%, transparent 74%);
        filter: blur(14px);
        opacity: 0;
        pointer-events: none;
        transition: opacity 260ms ease;
      }
      .ap-pill.active .ap-halo { opacity: 1; }
      .ap-ico-well {
        position: relative;
        z-index: 2;
        width: 48px;
        height: 48px;
        border-radius: 50%;
        background: rgba(255,255,255,0.06);
        border: 1.2px solid rgba(255,255,255,0.12);
        color: rgba(226,232,240,0.72);
        display: grid;
        place-items: center;
        flex-shrink: 0;
        transition: color 220ms ease, background-color 220ms ease, border-color 220ms ease, box-shadow 240ms ease;
      }
      [data-theme="light"] .ap-ico-well { background: #f1f5f9; border-color: rgba(15,23,42,0.08); color: #64748b; }
      .ap-pill.active .ap-ico-well {
        background: color-mix(in srgb, var(--accent) 28%, rgba(12,24,48,0.72));
        border-color: color-mix(in srgb, var(--accent) 78%, #ffffff);
        color: #f0f9ff;
        box-shadow: 0 0 22px color-mix(in srgb, var(--accent) 52%, transparent), inset 0 1px 0 rgba(255,255,255,0.3);
      }
      .ap-txt-clip {
        position: relative;
        flex: 1;
        height: 36px;
        overflow: hidden;
        text-align: left;
      }
      .ap-lbl {
        position: absolute;
        left: 0;
        right: 0;
        top: 50%;
        height: 24px;
        line-height: 24px;
        margin-top: -12px;
        font-size: 14.5px;
        font-weight: 600;
        letter-spacing: -0.01em;
        color: rgba(248,250,252,0.94);
        will-change: transform, opacity;
      }
      [data-theme="light"] .ap-lbl { color: #0f172a; }
      .ap-dot {
        width: 7px;
        height: 7px;
        border-radius: 50%;
        border: 1.5px solid rgba(148,163,184,0.42);
        background: transparent;
        flex-shrink: 0;
        transition: all 220ms ease;
      }
      .ap-pill.active .ap-dot {
        border-color: transparent;
        background: var(--accent);
        box-shadow: 0 0 12px var(--accent);
      }
    `,
    js: `
      const card = document.getElementById('ap-card');
      const lbls = [
        document.getElementById('ap-l0'),
        document.getElementById('ap-l1'),
        document.getElementById('ap-l2'),
      ];
      const arcs = [
        document.getElementById('ap-a1'),
        document.getElementById('ap-a2'),
        document.getElementById('ap-a3'),
      ];
      const idle = FORMA.createIdleController(card, 3200);

      // 0: idle (Cast Device), 1: connecting, 2: connected (Studio Display)
      let state = 1;
      let phaseT = 0;
      const spS = new FORMA.Spring(1, { stiffness: 170, damping: 22 });

      function setState(s) {
        state = s;
        spS.set(s);
        card.classList.toggle('active', s > 0);
      }
      setState(1);

      card.addEventListener('click', () => {
        idle.markInput();
        setState((state + 1) % 3);
        phaseT = 0;
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const spd = Number(FORMA.params.pulseSpeed) || 1;
        phaseT += dt * spd;

        if (idle.idle) {
          if (state === 0 && phaseT > 1.0) { setState(1); phaseT = 0; }
          else if (state === 1 && phaseT > 1.3) { setState(2); phaseT = 0; }
          else if (state === 2 && phaseT > 1.8) { setState(0); phaseT = 0; }
        }

        const cur = spS.step(dt);
        lbls.forEach((el, idx) => {
          const diff = idx - cur;
          const op = FORMA.clamp(1 - Math.abs(diff) * 1.25, 0, 1);
          el.style.transform = 'translate3d(0,' + (diff * 15).toFixed(2) + 'px,0)';
          el.style.opacity = op.toFixed(3);
        });

        const accent = String(FORMA.params.accent || '#3b9eff');
        arcs.forEach((a, i) => {
          if (state === 0) {
            a.style.opacity = (0.45 - i * 0.08).toFixed(2);
            a.style.stroke = 'currentColor';
          } else if (state === 1) {
            const p = (elapsed * 2.6 * spd - i * 0.28) % 1;
            const wave = Math.sin(FORMA.clamp(p, 0, 1) * Math.PI);
            a.style.opacity = (0.38 + wave * 0.62).toFixed(2);
            a.style.stroke = i === 0 ? '#ffffff' : '#bae6fd';
          } else {
            const breathe = 0.82 + 0.18 * Math.sin(elapsed * 2.8 - i * 0.45);
            a.style.opacity = breathe.toFixed(2);
            a.style.stroke = i === 0 ? '#ffffff' : i === 1 ? '#bae6fd' : accent;
          }
        });
      });
    `,
  },

  // =========================================================================
  // 239. motion-play-pause-morph
  // =========================================================================
  {
    slug: 'motion-play-pause-morph',
    section: 'motion',
    group: 'creative-media',
    titleZh: '播放暂停矢量形变钮',
    titleEn: 'Play/Pause Vector Morph',
    summaryZh: '极简白瓷悬浮圆钮，高精度双多边形顶点插值在黑曜播放三角与亮蓝暂停双条间无缝形变，外环蓝弧随播放扫掠。',
    summaryEn: 'Pure white circular button morphing via dual-polygon vertex interpolation between obsidian Play and Apple-blue Pause with a sweeping progress ring.',
    tags: ['微交互', '弹簧动画'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '播放高亮色', labelEn: 'Playing Accent', type: 'color', defaultValue: '#0a7aff' },
      { key: 'stiffness', labelZh: '形变刚度', labelEn: 'Morph Stiffness', type: 'range', defaultValue: 220, min: 110, max: 460, step: 10 },
    ],
    html: `
      <button class="pm-btn" id="pm-btn" aria-label="Play Pause Morph">
        <span class="pm-halo"></span>
        <svg class="pm-ring" width="166" height="166" viewBox="0 0 166 166">
          <circle cx="83" cy="83" r="68" fill="none" stroke="var(--pm-track)" stroke-width="2.6"/>
          <circle id="pm-prog" cx="83" cy="83" r="68" fill="none" stroke="var(--accent)" stroke-width="3" stroke-linecap="round" stroke-dasharray="427.26" stroke-dashoffset="427.26" transform="rotate(-90 83 83)"/>
          <circle id="pm-tip" cx="83" cy="15" r="3.6" fill="var(--accent)" opacity="0"/>
        </svg>
        <span class="pm-disc">
          <svg class="pm-glyph" width="56" height="56" viewBox="0 0 40 40">
            <polygon id="pm-p1" fill="#0f172a"/>
            <polygon id="pm-p2" fill="#0f172a"/>
          </svg>
        </span>
      </button>
    `,
    css: `
      .pm-btn {
        --pm-track: rgba(15,23,42,0.08);
        position: relative;
        width: 166px;
        height: 166px;
        border-radius: 50%;
        border: none;
        background: transparent;
        cursor: pointer;
        display: grid;
        place-items: center;
        padding: 0;
      }
      [data-theme="dark"] .pm-btn { --pm-track: rgba(255,255,255,0.12); }
      .pm-halo {
        position: absolute;
        inset: 7px;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(255,255,255,0.92) 45%, rgba(241,245,249,0.55) 100%);
        border: 1px solid rgba(15,23,42,0.055);
        box-shadow: 0 18px 44px rgba(15,23,42,0.08), inset 0 1px 0 rgba(255,255,255,0.95);
        pointer-events: none;
      }
      [data-theme="dark"] .pm-halo {
        background: radial-gradient(circle, rgba(23,27,36,0.9) 45%, rgba(15,18,26,0.5) 100%);
        border-color: rgba(255,255,255,0.07);
        box-shadow: 0 18px 44px rgba(0,0,0,0.45);
      }
      .pm-disc {
        position: relative;
        z-index: 2;
        width: 112px;
        height: 112px;
        border-radius: 50%;
        background: #ffffff;
        border: 1px solid rgba(15,23,42,0.06);
        box-shadow:
          0 14px 32px rgba(15,23,42,0.1),
          0 2px 8px rgba(15,23,42,0.05),
          inset 0 1px 0 rgba(255,255,255,0.96);
        display: grid;
        place-items: center;
        transition: transform 160ms cubic-bezier(0.34,1.5,0.64,1), box-shadow 220ms ease;
      }
      [data-theme="dark"] .pm-disc {
        background: #171b24;
        border-color: rgba(255,255,255,0.1);
        box-shadow: 0 14px 34px rgba(0,0,0,0.55);
      }
      .pm-btn.playing .pm-disc {
        box-shadow:
          0 14px 36px color-mix(in srgb, var(--accent) 22%, rgba(15,23,42,0.08)),
          0 2px 8px rgba(15,23,42,0.05);
      }
      .pm-btn:active .pm-disc { transform: scale(0.93); }
      .pm-ring { position: absolute; inset: 0; z-index: 3; pointer-events: none; }
      .pm-glyph { display: block; }
    `,
    js: `
      const btn = document.getElementById('pm-btn');
      const p1 = document.getElementById('pm-p1'), p2 = document.getElementById('pm-p2');
      const prog = document.getElementById('pm-prog');
      const tip = document.getElementById('pm-tip');
      const idle = FORMA.createIdleController(btn, 2500);

      const playA  = [[13, 9.5],  [22.5, 14.8], [22.5, 25.2], [13, 30.5]];
      const playB  = [[22.5, 14.8],[31.5, 20],  [31.5, 20],   [22.5, 25.2]];
      const pauseA = [[12.5, 10], [18, 10],     [18, 30],     [12.5, 30]];
      const pauseB = [[22, 10],   [27.5, 10],   [27.5, 30],   [22, 30]];

      let playing = true;
      const spM = new FORMA.Spring(1, { stiffness: 220, damping: 20 });
      const spRingAlpha = new FORMA.Spring(1, { stiffness: 160, damping: 20 });
      let ringProg = 0.08;
      const C = 427.26;

      function ptsStr(a, b, t) {
        return a.map((pt, i) =>
          FORMA.lerp(pt[0], b[i][0], t).toFixed(2) + ',' + FORMA.lerp(pt[1], b[i][1], t).toFixed(2)
        ).join(' ');
      }

      function setPlaying(p) {
        playing = p;
        btn.classList.toggle('playing', p);
        spM.set(p ? 1 : 0);
        spRingAlpha.set(p ? 1 : 0);
        if (p) ringProg = 0.08;
      }
      setPlaying(true);

      btn.addEventListener('click', () => {
        idle.markInput();
        setPlaying(!playing);
      });

      function hexToRgb(hex) {
        const clean = hex.replace('#', '');
        const n = parseInt(clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean, 16);
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      let last = 0;
      FORMA.createLoop(({ dt, elapsed }) => {
        spM.stiffness = Number(FORMA.params.stiffness) || 220;
        if (idle.idle) {
          if (playing && elapsed - last > 2.25) { last = elapsed; setPlaying(false); }
          else if (!playing && elapsed - last > 1.35) { last = elapsed; setPlaying(true); }
        }
        const m = FORMA.clamp(spM.step(dt), 0, 1);
        const ra = FORMA.clamp(spRingAlpha.step(dt), 0, 1);

        p1.setAttribute('points', ptsStr(playA, pauseA, m));
        p2.setAttribute('points', ptsStr(playB, pauseB, m));

        const dark = FORMA.theme === 'dark';
        const baseRgb = dark ? [248, 250, 252] : [15, 23, 42];
        const accRgb = hexToRgb(String(FORMA.params.accent || '#0a7aff'));
        const fillCol = 'rgb(' +
          Math.round(FORMA.lerp(baseRgb[0], accRgb[0], m)) + ',' +
          Math.round(FORMA.lerp(baseRgb[1], accRgb[1], m)) + ',' +
          Math.round(FORMA.lerp(baseRgb[2], accRgb[2], m)) + ')';
        p1.setAttribute('fill', fillCol);
        p2.setAttribute('fill', fillCol);

        if (playing) ringProg = (ringProg + dt * 0.34) % 1;
        const dash = C * (1 - ringProg * ra);
        prog.setAttribute('stroke-dashoffset', dash.toFixed(2));
        prog.setAttribute('opacity', ra.toFixed(2));

        const ang = -Math.PI / 2 + ringProg * Math.PI * 2;
        tip.setAttribute('cx', (83 + Math.cos(ang) * 68).toFixed(1));
        tip.setAttribute('cy', (83 + Math.sin(ang) * 68).toFixed(1));
        tip.setAttribute('opacity', (ra > 0.08 ? ra : 0).toFixed(2));
      });
    `,
  },

  // =========================================================================
  // 240. motion-mini-player-bar
  // =========================================================================
  {
    slug: 'motion-mini-player-bar',
    section: 'motion',
    group: 'creative-media',
    titleZh: '悬浮迷你音乐播放条',
    titleEn: 'Floating Mini Music Player',
    summaryZh: '暗黑悬浮毛玻璃迷你音乐胶囊，含旋转微黑胶光环、三柱蓝光声学频谱、播控按钮与底部发光进度光带。',
    summaryEn: 'Sleek dark glass mini player capsule with spinning disc ring, dancing cyan micro-equalizer, and glowing bottom progress beam.',
    tags: ['暗黑质感', '微交互'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '进度光色', labelEn: 'Accent', type: 'color', defaultValue: '#3b9eff' },
      { key: 'barEnergy', labelZh: '频谱活力', labelEn: 'EQ Energy', type: 'range', defaultValue: 1, min: 0.3, max: 1.6, step: 0.1 },
    ],
    html: `
      <div class="mp-bar" id="mp-bar">
        <div class="mp-disc" id="mp-cover">
          <canvas id="mp-dcv" width="40" height="40"></canvas>
        </div>
        <div class="mp-meta">
          <div class="mp-title">Nocturne 04</div>
          <div class="mp-artist">Ambient</div>
        </div>
        <div class="mp-eq" id="mp-eq"><i></i><i></i><i></i></div>
        <button class="mp-btn" id="mp-play" aria-label="Play pause">
          <svg id="mp-ico" width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
            <rect x="6" y="4" width="4.5" height="16" rx="1.5"/><rect x="13.5" y="4" width="4.5" height="16" rx="1.5"/>
          </svg>
        </button>
        <div class="mp-scrub" id="mp-scrub">
          <div class="mp-fill" id="mp-fill"></div>
          <div class="mp-glow" id="mp-glow"></div>
        </div>
      </div>
    `,
    css: `
      .mp-bar {
        position: relative;
        width: 344px;
        height: 64px;
        padding: 0 14px 0 12px;
        border-radius: 99px;
        background: linear-gradient(180deg, #151923 0%, #0b0e15 100%);
        border: 1px solid rgba(255,255,255,0.1);
        box-shadow: 0 24px 58px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.09);
        display: flex;
        align-items: center;
        gap: 12px;
        overflow: visible;
      }
      [data-theme="light"] .mp-bar {
        background: #ffffff;
        border-color: rgba(15,23,42,0.09);
        box-shadow: 0 16px 38px rgba(15,23,42,0.1);
      }
      .mp-disc {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        flex-shrink: 0;
        background: #0a0d14;
        border: 1px solid rgba(255,255,255,0.12);
        box-shadow: 0 0 16px color-mix(in srgb, var(--accent) 26%, transparent);
        overflow: hidden;
      }
      #mp-dcv { width: 40px; height: 40px; display: block; }
      .mp-meta { flex: 1; min-width: 0; }
      .mp-title {
        font-size: 12.5px;
        font-weight: 600;
        color: #f8fafc;
        letter-spacing: -0.01em;
      }
      [data-theme="light"] .mp-title { color: #0f172a; }
      .mp-artist {
        font-size: 10px;
        color: rgba(148,163,184,0.72);
        margin-top: 1px;
      }
      .mp-eq {
        display: flex;
        align-items: center;
        gap: 3px;
        height: 16px;
        margin-right: 4px;
      }
      .mp-eq i {
        display: block;
        width: 2.5px;
        border-radius: 99px;
        background: var(--accent);
        box-shadow: 0 0 8px color-mix(in srgb, var(--accent) 65%, transparent);
        height: 4px;
      }
      .mp-btn {
        width: 34px;
        height: 34px;
        border-radius: 50%;
        border: 1px solid rgba(255,255,255,0.12);
        background: rgba(255,255,255,0.07);
        color: #f8fafc;
        cursor: pointer;
        display: grid;
        place-items: center;
        flex-shrink: 0;
        transition: transform 140ms ease, background-color 180ms ease;
      }
      [data-theme="light"] .mp-btn { background: #f1f5f9; border-color: rgba(15,23,42,0.08); color: #0f172a; }
      .mp-btn:active { transform: scale(0.9); }
      .mp-scrub {
        position: absolute;
        left: 26px;
        right: 26px;
        bottom: 0;
        height: 8px;
        cursor: ew-resize;
        touch-action: none;
      }
      .mp-fill {
        position: absolute;
        left: 0;
        bottom: 0;
        height: 2px;
        border-radius: 99px;
        background: linear-gradient(90deg, color-mix(in srgb, var(--accent) 35%, transparent), var(--accent) 75%, #e0f2fe);
        box-shadow: 0 0 10px var(--accent);
        pointer-events: none;
      }
      .mp-glow {
        position: absolute;
        bottom: -8px;
        width: 56px;
        height: 16px;
        border-radius: 50%;
        transform: translateX(-50%);
        background: radial-gradient(circle, color-mix(in srgb, var(--accent) 45%, transparent) 0%, transparent 72%);
        filter: blur(6px);
        pointer-events: none;
      }
    `,
    js: `
      const bar = document.getElementById('mp-bar');
      const dcv = document.getElementById('mp-dcv');
      const dctx = dcv.getContext('2d');
      const eqBars = Array.from(document.getElementById('mp-eq').children);
      const playBtn = document.getElementById('mp-play');
      const ico = document.getElementById('mp-ico');
      const scrub = document.getElementById('mp-scrub');
      const fill = document.getElementById('mp-fill');
      const glow = document.getElementById('mp-glow');
      const idle = FORMA.createIdleController(bar, 2400);

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      dcv.width = 40 * dpr; dcv.height = 40 * dpr; dctx.scale(dpr, dpr);

      let playing = true, prog = 0.24, down = false, spin = 0;

      function syncIcon() {
        ico.innerHTML = playing
          ? '<rect x="6" y="4" width="4.5" height="16" rx="1.5"/><rect x="13.5" y="4" width="4.5" height="16" rx="1.5"/>'
          : '<path d="M7 4.8L20 12L7 19.2Z"/>';
      }
      playBtn.addEventListener('click', () => { idle.markInput(); playing = !playing; syncIcon(); });

      function setScrub(e) {
        const r = scrub.getBoundingClientRect();
        prog = FORMA.clamp((e.clientX - r.left) / r.width, 0.04, 0.98);
      }
      scrub.addEventListener('pointerdown', (e) => { down = true; idle.markInput(); scrub.setPointerCapture(e.pointerId); setScrub(e); });
      scrub.addEventListener('pointermove', (e) => { if (down) { idle.markInput(); setScrub(e); } });
      window.addEventListener('pointerup', () => { down = false; });

      let lastToggle = 0;
      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle && elapsed - lastToggle > 2.95) {
          lastToggle = elapsed;
          playing = !playing;
          syncIcon();
        }
        if (playing && !down) {
          prog = (prog + dt * 0.16) % 1;
          spin += dt * 2.1;
        }
        const energy = Number(FORMA.params.barEnergy) || 1;
        const accent = String(FORMA.params.accent || '#3b9eff');

        eqBars.forEach((b, i) => {
          const h = playing
            ? (4 + (0.5 + 0.5 * Math.sin(elapsed * (5.4 + i * 1.8) + i * 1.3)) * 11 * energy)
            : 2.5;
          b.style.height = FORMA.clamp(h, 2.5, 16).toFixed(1) + 'px';
          b.style.opacity = playing ? '1' : '0.35';
        });

        const pct = (prog * 100).toFixed(2) + '%';
        fill.style.width = pct;
        glow.style.left = pct;

        // Render mini spinning cyan-grooved disc
        dctx.clearRect(0, 0, 40, 40);
        dctx.save();
        dctx.translate(20, 20);
        dctx.rotate(spin);
        dctx.strokeStyle = 'rgba(148,163,184,0.22)';
        dctx.lineWidth = 1;
        [10, 14.5].forEach((r) => {
          dctx.beginPath(); dctx.arc(0, 0, r, 0, Math.PI * 2); dctx.stroke();
        });
        dctx.strokeStyle = accent;
        dctx.lineWidth = 1.6;
        dctx.lineCap = 'round';
        dctx.beginPath(); dctx.arc(0, 0, 13, 0, Math.PI * 0.85); dctx.stroke();
        dctx.fillStyle = '#bae6fd';
        dctx.beginPath(); dctx.arc(0, 0, 3.2, 0, Math.PI * 2); dctx.fill();
        dctx.restore();
      });
    `,
  },

  // =========================================================================
  // 241. motion-zoom-lens-toggle
  // =========================================================================
  {
    slug: 'motion-zoom-lens-toggle',
    section: 'motion',
    group: 'creative-media',
    titleZh: '光学变焦倍率切换轮',
    titleEn: 'Optical Zoom Step Dial',
    summaryZh: 'Apple Pro 风格弧形光学变焦刻度轮与步进胶囊（0.5× / 1× / 2× / 5×），指针与倍率气泡随弹簧顺滑扫掠。',
    summaryEn: 'Precision white curved optical zoom arc dial paired with a floating 0.5× / 1× / 2× / 5× step capsule and live floating readout.',
    tags: ['微交互', '弹簧动画'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'light',
    params: [
      {
        key: 'zoom', labelZh: '光学倍率', labelEn: 'Optical Zoom', type: 'select', defaultValue: '1',
        options: [
          { value: '0.5', labelZh: '0.5× 超广角', labelEn: '0.5× Ultra' },
          { value: '1', labelZh: '1× 主摄', labelEn: '1× Wide' },
          { value: '2', labelZh: '2× 中焦', labelEn: '2× Mid' },
          { value: '5', labelZh: '5× 长焦', labelEn: '5× Tele' },
        ],
      },
      { key: 'accent', labelZh: '指针高亮', labelEn: 'Dial Accent', type: 'color', defaultValue: '#0a7aff' },
    ],
    html: `
      <div class="zl-wrap" id="zl-frame">
        <div class="zl-arc-box">
          <canvas id="zl-cv" width="368" height="138"></canvas>
          <span class="zl-tip mono" id="zl-tip">1.0×</span>
        </div>
        <div class="zl-dial">
          <div class="zl-ring" id="zl-ring"></div>
          <button class="zl-btn mono" data-z="0.5" data-i="0">0.5</button>
          <button class="zl-btn mono active" data-z="1" data-i="1">1×</button>
          <button class="zl-btn mono" data-z="2" data-i="2">2</button>
          <button class="zl-btn mono" data-z="5" data-i="3">5</button>
        </div>
      </div>
    `,
    css: `
      .zl-wrap {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 10px;
      }
      .zl-arc-box {
        position: relative;
        width: 368px;
        height: 138px;
        cursor: ew-resize;
        touch-action: none;
      }
      #zl-cv { width: 368px; height: 138px; display: block; }
      .zl-tip {
        position: absolute;
        transform: translate(-50%, -50%);
        font-size: 11px;
        font-weight: 800;
        color: #0f172a;
        background: #ffffff;
        border: 1px solid rgba(15,23,42,0.08);
        padding: 3.5px 9px;
        border-radius: 99px;
        box-shadow: 0 5px 14px rgba(15,23,42,0.12);
        pointer-events: none;
        white-space: nowrap;
      }
      [data-theme="dark"] .zl-tip {
        background: #171b24;
        color: #f8fafc;
        border-color: rgba(255,255,255,0.12);
      }
      .zl-dial {
        position: relative;
        display: grid;
        grid-template-columns: repeat(4, 48px);
        gap: 6px;
        padding: 5px;
        border-radius: 99px;
        background: #f8fafc;
        border: 1px solid rgba(15,23,42,0.07);
        box-shadow: 0 12px 28px rgba(15,23,42,0.08), inset 0 1px 2px rgba(15,23,42,0.04);
      }
      [data-theme="dark"] .zl-dial {
        background: #141720;
        border-color: rgba(255,255,255,0.09);
      }
      .zl-ring {
        position: absolute;
        top: 5px;
        left: 5px;
        width: 48px;
        height: 36px;
        border-radius: 99px;
        background: #ffffff;
        border: 1.6px solid var(--accent);
        box-shadow: 0 3px 12px color-mix(in srgb, var(--accent) 28%, transparent);
        pointer-events: none;
        will-change: transform;
      }
      [data-theme="dark"] .zl-ring { background: #1e2433; }
      .zl-btn {
        position: relative;
        z-index: 2;
        width: 48px;
        height: 36px;
        border-radius: 99px;
        border: none;
        background: transparent;
        color: #64748b;
        font-size: 11.5px;
        font-weight: 700;
        cursor: pointer;
        transition: color 180ms ease;
      }
      .zl-btn.active { color: var(--accent); font-weight: 800; }
    `,
    js: `
      const frame = document.getElementById('zl-frame');
      const cv = document.getElementById('zl-cv');
      const ctx = cv.getContext('2d');
      const tip = document.getElementById('zl-tip');
      const ring = document.getElementById('zl-ring');
      const btns = Array.from(stage.querySelectorAll('.zl-btn'));
      const idle = FORMA.createIdleController(frame, 2500);

      const W = 368, H = 138, CX = W / 2, CY = 204;
      const R_OUT = 158, R_IN = 122;
      const A_START = -Math.PI * 0.74;
      const A_END = -Math.PI * 0.26;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.scale(dpr, dpr);

      const stops = [
        { k: '0.5', v: 0.5, u: 0.04, idx: 0 },
        { k: '1',   v: 1.0, u: 0.34, idx: 1 },
        { k: '2',   v: 2.0, u: 0.66, idx: 2 },
        { k: '5',   v: 5.0, u: 0.96, idx: 3 },
      ];
      const order = ['1', '2', '5', '0.5'];
      let cur = String(FORMA.params.zoom || '1');
      if (!stops.some((s) => s.k === cur)) cur = '1';

      const curStop = () => stops.find((s) => s.k === cur) || stops[1];
      const spU = new FORMA.Spring(curStop().u, { stiffness: 200, damping: 22 });
      const spVal = new FORMA.Spring(curStop().v, { stiffness: 200, damping: 22 });
      const spIdx = new FORMA.Spring(curStop().idx, { stiffness: 280, damping: 26 });

      function setZoom(z) {
        const st = stops.find((s) => s.k === z);
        if (!st) return;
        cur = z;
        spU.set(st.u);
        spVal.set(st.v);
        spIdx.set(st.idx);
        btns.forEach((b) => {
          const on = b.dataset.z === z;
          b.classList.toggle('active', on);
          b.textContent = on ? (b.dataset.z + '×') : b.dataset.z;
        });
      }
      setZoom(cur);

      btns.forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); idle.markInput(); setZoom(b.dataset.z); }));
      frame.addEventListener('click', () => {
        idle.markInput();
        setZoom(order[(order.indexOf(cur) + 1) % order.length]);
      });
      FORMA.onUpdate(({ reason, params }) => {
        if (reason === 'params' || reason === 'reset') {
          const next = String(params.zoom || '1');
          setZoom(next === '3' ? '5' : next);
        }
      });

      let last = -0.82;
      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle && elapsed - last > 1.15) {
          last = elapsed;
          setZoom(order[(order.indexOf(cur) + 1) % order.length]);
        }
        const u = FORMA.clamp(spU.step(dt), 0, 1);
        const val = Math.max(0.5, spVal.step(dt));
        const idx = FORMA.clamp(spIdx.step(dt), 0, 3);
        const accent = String(FORMA.params.accent || '#0a7aff');
        const dark = FORMA.theme === 'dark';

        ring.style.transform = 'translate3d(' + (idx * 54).toFixed(2) + 'px,0,0)';

        ctx.clearRect(0, 0, W, H);

        // Curved porcelain arc band
        ctx.save();
        ctx.beginPath();
        ctx.arc(CX, CY, R_OUT, A_START, A_END);
        ctx.arc(CX, CY, R_IN, A_END, A_START, true);
        ctx.closePath();
        ctx.fillStyle = dark ? '#141720' : '#f8fafc';
        ctx.fill();
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.1)' : 'rgba(15,23,42,0.08)';
        ctx.lineWidth = 1.1;
        ctx.stroke();

        // Luminous blue arc progress along outer edge
        const curA = FORMA.lerp(A_START, A_END, u);
        ctx.strokeStyle = accent;
        ctx.lineWidth = 2.4;
        ctx.globalAlpha = 0.56;
        ctx.beginPath();
        ctx.arc(CX, CY, R_OUT - 1.2, A_START, curA);
        ctx.stroke();
        ctx.globalAlpha = 1;

        // Precision radial ticks
        const totalTicks = 32;
        for (let i = 0; i <= totalTicks; i++) {
          const tu = i / totalTicks;
          const a = FORMA.lerp(A_START, A_END, tu);
          const major = i % 8 === 0;
          const r1 = R_OUT - 4;
          const r2 = major ? R_OUT - 15 : R_OUT - 9;
          ctx.strokeStyle = dark ? 'rgba(203,213,225,0.35)' : (major ? '#94a3b8' : '#cbd5e1');
          ctx.lineWidth = major ? 1.3 : 1;
          ctx.beginPath();
          ctx.moveTo(CX + Math.cos(a) * r1, CY + Math.sin(a) * r1);
          ctx.lineTo(CX + Math.cos(a) * r2, CY + Math.sin(a) * r2);
          ctx.stroke();
        }

        // Scale numbers along inner curve
        ctx.fillStyle = dark ? 'rgba(148,163,184,0.65)' : '#94a3b8';
        ctx.font = '700 9.5px ui-monospace, monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        stops.forEach((s) => {
          const a = FORMA.lerp(A_START, A_END, s.u);
          const rt = R_IN + 11;
          ctx.fillText(s.k, CX + Math.cos(a) * rt, CY + Math.sin(a) * rt);
        });

        // Glowing Apple-blue indicator needle
        const nx1 = CX + Math.cos(curA) * (R_IN + 2);
        const ny1 = CY + Math.sin(curA) * (R_IN + 2);
        const nx2 = CX + Math.cos(curA) * (R_OUT + 3);
        const ny2 = CY + Math.sin(curA) * (R_OUT + 3);
        const ng = ctx.createRadialGradient((nx1 + nx2) / 2, (ny1 + ny2) / 2, 1, (nx1 + nx2) / 2, (ny1 + ny2) / 2, 20);
        ng.addColorStop(0, 'rgba(10,122,255,0.38)');
        ng.addColorStop(1, 'rgba(10,122,255,0)');
        ctx.fillStyle = ng;
        ctx.beginPath(); ctx.arc((nx1 + nx2) / 2, (ny1 + ny2) / 2, 20, 0, Math.PI * 2); ctx.fill();

        ctx.strokeStyle = accent;
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(nx1, ny1);
        ctx.lineTo(nx2, ny2);
        ctx.stroke();
        ctx.restore();

        // Position floating white readout badge orbiting cleanly above needle tip
        const tipR = R_OUT + 18;
        tip.style.left = (CX + Math.cos(curA) * tipR).toFixed(1) + 'px';
        tip.style.top = (CY + Math.sin(curA) * tipR).toFixed(1) + 'px';
        tip.textContent = val.toFixed(1) + '×';
      });
    `,
  },

  // =========================================================================
  // 242. motion-audio-trim-bar
  // =========================================================================
  {
    slug: 'motion-audio-trim-bar',
    section: 'motion',
    group: 'creative-media',
    titleZh: '波形音频裁剪选区条',
    titleEn: 'Audio Waveform Trim Bar',
    summaryZh: '暗黑棚级波形音频裁剪条，选区内冰蓝高光声波、发光钴蓝双侧拉柄与锐利白光播放头实时往复巡航。',
    summaryEn: 'Dark studio audio waveform trim strip with illuminated icy-blue active selection, glowing cobalt handles, and gliding playhead.',
    tags: ['微交互', '暗黑质感'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '选区光色', labelEn: 'Selection Color', type: 'color', defaultValue: '#3b9eff' },
      { key: 'minSpan', labelZh: '最小选区', labelEn: 'Min Span %', type: 'range', defaultValue: 22, min: 12, max: 42, step: 2, unit: '%' },
    ],
    html: `
      <div class="tr-strip" id="tr-strip">
        <canvas id="tr-cv" width="368" height="86"></canvas>
        <div class="tr-box" id="tr-box">
          <div class="tr-handle l" id="tr-hl"><i></i></div>
          <div class="tr-handle r" id="tr-hr"><i></i></div>
        </div>
        <div class="tr-head-line" id="tr-ph"></div>
      </div>
    `,
    css: `
      .tr-strip {
        position: relative;
        width: 368px;
        height: 86px;
        border-radius: 15px;
        background: linear-gradient(180deg, #111520 0%, #090b10 100%);
        border: 1px solid rgba(255,255,255,0.09);
        box-shadow: 0 24px 58px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.07);
        touch-action: none;
      }
      [data-theme="light"] .tr-strip {
        background: #0f172a;
        border-color: rgba(15,23,42,0.14);
        box-shadow: 0 16px 38px rgba(15,23,42,0.18);
      }
      #tr-cv {
        width: 368px;
        height: 86px;
        border-radius: 15px;
        display: block;
        pointer-events: none;
      }
      .tr-box {
        position: absolute;
        top: 0;
        bottom: 0;
        border-top: 2px solid var(--accent);
        border-bottom: 2px solid var(--accent);
        box-shadow:
          0 0 32px color-mix(in srgb, var(--accent) 34%, transparent),
          inset 0 0 22px color-mix(in srgb, var(--accent) 18%, transparent);
        border-radius: 8px;
        pointer-events: none;
      }
      .tr-handle {
        position: absolute;
        top: -2px;
        bottom: -2px;
        width: 11px;
        background: linear-gradient(180deg, #7dd3fc 0%, var(--accent) 45%, #1d4ed8 100%);
        box-shadow: 0 0 16px color-mix(in srgb, var(--accent) 75%, transparent);
        pointer-events: auto;
        cursor: ew-resize;
        display: grid;
        place-items: center;
      }
      .tr-handle i {
        width: 1.6px;
        height: 18px;
        border-radius: 2px;
        background: rgba(255,255,255,0.9);
      }
      .tr-handle.l { left: -2px; border-radius: 6px 2px 2px 6px; }
      .tr-handle.r { right: -2px; border-radius: 2px 6px 6px 2px; }
      .tr-head-line {
        position: absolute;
        top: 2px;
        bottom: 2px;
        width: 2px;
        border-radius: 2px;
        background: #e0f2fe;
        box-shadow: 0 0 10px #38bdf8, 0 0 4px #ffffff;
        pointer-events: none;
        transform: translateX(-50%);
      }
    `,
    js: `
      const strip = document.getElementById('tr-strip');
      const cv = document.getElementById('tr-cv');
      const ctx = cv.getContext('2d');
      const box = document.getElementById('tr-box');
      const hl = document.getElementById('tr-hl'), hr = document.getElementById('tr-hr');
      const ph = document.getElementById('tr-ph');
      const idle = FORMA.createIdleController(strip, 2600);

      const W = 368, H = 86, N = 58;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.scale(dpr, dpr);

      const heights = Array.from({ length: N }, (_, i) => {
        const u = i / (N - 1);
        const env = 0.56 + 0.44 * Math.sin(u * Math.PI);
        const raw = 0.48 + Math.abs(Math.sin(i * 0.62) * 0.36 + Math.cos(i * 0.27) * 0.18) + (i % 3 === 0 ? 0.09 : 0);
        return FORMA.clamp(raw * env, 0.28, 0.94);
      });

      const spL = new FORMA.Spring(0.20, { stiffness: 240, damping: 24 });
      const spR = new FORMA.Spring(0.76, { stiffness: 240, damping: 24 });
      let drag = 0, playT = 0.15;

      hl.addEventListener('pointerdown', (e) => { drag = 1; idle.markInput(); hl.setPointerCapture(e.pointerId); });
      hr.addEventListener('pointerdown', (e) => { drag = 2; idle.markInput(); hr.setPointerCapture(e.pointerId); });
      stage.addEventListener('pointermove', (e) => {
        if (!drag) return;
        idle.markInput();
        const r = strip.getBoundingClientRect();
        const p = FORMA.clamp((e.clientX - r.left) / r.width, 0.04, 0.96);
        const minS = (Number(FORMA.params.minSpan) || 22) / 100;
        if (drag === 1) spL.set(Math.min(p, spR.target - minS));
        else spR.set(Math.max(p, spL.target + minS));
      });
      window.addEventListener('pointerup', () => { drag = 0; });

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          // Smooth breathing trim selection widths matching studio editing workflow
          const cycle = elapsed * 0.72;
          const leftT = 0.18 + Math.sin(cycle) * 0.09 + (Math.sin(cycle * 0.5) > 0.5 ? 0.05 : 0);
          const rightT = 0.78 - Math.cos(cycle * 0.85) * 0.12;
          spL.set(FORMA.clamp(leftT, 0.08, 0.36));
          spR.set(FORMA.clamp(rightT, 0.62, 0.92));
        }
        const l = spL.step(dt), r = spR.step(dt);
        const accent = String(FORMA.params.accent || '#3b9eff');

        box.style.left = (l * 100).toFixed(2) + '%';
        box.style.width = ((r - l) * 100).toFixed(2) + '%';

        playT = (playT + dt * 0.38) % 1;
        const phU = l + playT * (r - l);
        ph.style.left = (phU * 100).toFixed(2) + '%';

        // Render waveform bars (dim outside trim, luminous ice-cyan inside trim)
        ctx.clearRect(0, 0, W, H);
        const pad = 12, gap = (W - pad * 2) / N;
        for (let i = 0; i < N; i++) {
          const x = pad + i * gap + gap * 0.5;
          const u = x / W;
          const inside = u >= l + 0.015 && u <= r - 0.015;
          const bh = heights[i] * (H - 22);
          if (inside) {
            const g = ctx.createLinearGradient(0, H / 2 - bh / 2, 0, H / 2 + bh / 2);
            g.addColorStop(0, '#e0f2fe');
            g.addColorStop(0.5, '#93c5fd');
            g.addColorStop(1, accent);
            ctx.fillStyle = g;
            ctx.globalAlpha = 0.92;
          } else {
            ctx.fillStyle = 'rgba(148,163,184,0.22)';
            ctx.globalAlpha = 1;
          }
          ctx.beginPath();
          ctx.roundRect(x - 1.1, H / 2 - bh / 2, 2.2, bh, 1.1);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      });
    `,
  },

  // =========================================================================
  // 243. motion-pulse-waveform
  // =========================================================================
  {
    slug: 'motion-pulse-waveform',
    section: 'motion',
    group: 'creative-media',
    titleZh: '液态声学共振条',
    titleEn: 'Liquid Acoustic Resonance Bars',
    summaryZh: '19 根无边框液态蓝光声学胶囊柱与微弱地面倒影，平滑巡航的高斯波峰可随指针实时共振放大。',
    summaryEn: 'Borderless floating cobalt-blue acoustic capsule bars with soft floor reflections and a cursor-steered Gaussian wave packet.',
    tags: ['暗黑质感', '光学材质'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '声波光色', labelEn: 'Wave Color', type: 'color', defaultValue: '#3b9eff' },
      { key: 'amplitude', labelZh: '基础振幅', labelEn: 'Amplitude', type: 'range', defaultValue: 1, min: 0.4, max: 1.4, step: 0.05 },
      { key: 'resonance', labelZh: '波峰聚焦', labelEn: 'Peak Boost', type: 'range', defaultValue: 1.2, min: 0.4, max: 2, step: 0.1 },
    ],
    html: `
      <div class="pw-stage" id="pw-card">
        <canvas id="pw-cv" width="368" height="180"></canvas>
      </div>
    `,
    css: `
      .pw-stage {
        width: 368px;
        height: 180px;
        cursor: ew-resize;
        touch-action: none;
        display: grid;
        place-items: center;
      }
      #pw-cv {
        width: 368px;
        height: 180px;
        display: block;
      }
    `,
    js: `
      const card = document.getElementById('pw-card');
      const cv = document.getElementById('pw-cv');
      const ctx = cv.getContext('2d');
      const idle = FORMA.createIdleController(card, 2400);

      const W = 368, H = 180, N = 19;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.scale(dpr, dpr);

      const spPeak = new FORMA.Spring(0.26, { stiffness: 150, damping: 20 });
      const barSprings = Array.from({ length: N }, () => new FORMA.Spring(14, { stiffness: 210, damping: 18 }));

      function move(e) {
        const r = cv.getBoundingClientRect();
        spPeak.set(FORMA.clamp((e.clientX - r.left) / r.width, 0.08, 0.92));
      }
      card.addEventListener('pointermove', (e) => { idle.markInput(); move(e); });
      card.addEventListener('pointerdown', (e) => { idle.markInput(); move(e); });

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          // Smooth travelling Gaussian wave packet across the bars
          spPeak.set(0.5 + Math.sin(elapsed * 0.92 - 0.9) * 0.34);
        }
        const pk = spPeak.step(dt);
        const amp = Number(FORMA.params.amplitude) || 1;
        const res = Number(FORMA.params.resonance) || 1.2;
        const accent = String(FORMA.params.accent || '#3b9eff');

        ctx.clearRect(0, 0, W, H);
        const padX = 24;
        const span = W - padX * 2;
        const step = span / (N - 1);
        const bw = 8.2;
        const midY = H * 0.48;

        // Ambient glow behind peak center
        const peakX = padX + pk * span;
        const glow = ctx.createRadialGradient(peakX, midY, 4, peakX, midY, 96);
        glow.addColorStop(0, 'rgba(59,158,255,0.26)');
        glow.addColorStop(1, 'rgba(59,158,255,0)');
        ctx.fillStyle = glow;
        ctx.beginPath(); ctx.arc(peakX, midY, 96, 0, Math.PI * 2); ctx.fill();

        for (let i = 0; i < N; i++) {
          const u = i / (N - 1);
          const dist = u - pk;
          const gauss = Math.exp(-(dist * dist) / 0.048);
          const ripple = 0.88 + 0.12 * Math.sin(elapsed * 4.2 + i * 0.55);
          const targetH = 8 + (gauss * 86 * res * amp * ripple) + (1 - gauss) * 6 * Math.abs(Math.sin(elapsed * 2 + i));
          barSprings[i].set(FORMA.clamp(targetH, 7, 112));
          const h = barSprings[i].step(dt);
          const x = padX + i * step - bw / 2;

          // Main 3D-shaded liquid cobalt capsule
          const g = ctx.createLinearGradient(x, midY - h / 2, x, midY + h / 2);
          g.addColorStop(0, '#bae6fd');
          g.addColorStop(0.28, accent);
          g.addColorStop(0.8, '#1e40af');
          g.addColorStop(1, '#172554');

          ctx.save();
          ctx.globalAlpha = 0.26 + gauss * 0.74;
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.roundRect(x, midY - h / 2, bw, h, bw / 2);
          ctx.fill();

          // Subtle glossy top specular dot on tall bars
          if (h > 14) {
            ctx.fillStyle = 'rgba(255,255,255,' + (0.28 * gauss).toFixed(2) + ')';
            ctx.beginPath();
            ctx.roundRect(x + 1.5, midY - h / 2 + 2, bw - 3, Math.min(8, h * 0.25), 2);
            ctx.fill();
          }

          // Subtle soft floor reflection beneath
          const refH = h * 0.26;
          const refY = midY + 52;
          const rg = ctx.createLinearGradient(0, refY, 0, refY + refH);
          rg.addColorStop(0, accent);
          rg.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.globalAlpha = 0.16 * gauss;
          ctx.fillStyle = rg;
          ctx.beginPath();
          ctx.roundRect(x, refY, bw, refH, bw / 2);
          ctx.fill();
          ctx.restore();
        }
      });
    `,
  },

  // =========================================================================
  // 244. motion-audio-pronounce-btn
  // =========================================================================
  {
    slug: 'motion-audio-pronounce-btn',
    section: 'motion',
    group: 'creative-media',
    titleZh: '单词发音声波朗读钮',
    titleEn: 'Word Pronounce Wave Button',
    summaryZh: '极简白瓷词汇朗读胶囊（Clarity），右侧高亮钴蓝圆形发声钮轻点时向外顺序扩散三层蓝光声波弧线。',
    summaryEn: 'Crisp porcelain pronunciation pill (Clarity) with a glossy cobalt speaker orb radiating three sequential outward blue acoustic wave arcs.',
    tags: ['微交互', '弹簧动画'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '声波高亮色', labelEn: 'Wave Accent', type: 'color', defaultValue: '#0a7aff' },
      { key: 'waveSpeed', labelZh: '声波速率', labelEn: 'Wave Speed', type: 'range', defaultValue: 1, min: 0.5, max: 2, step: 0.1 },
      { key: 'showPhonetic', labelZh: '显示音标', labelEn: 'Show Phonetic', type: 'toggle', defaultValue: true },
    ],
    html: `
      <div class="apb-stage" id="apb-card">
        <canvas id="apb-cv" width="420" height="168"></canvas>
        <div class="apb-pill">
          <div class="apb-txt">
            <div class="apb-word">Clarity</div>
            <div class="apb-ipa mono" id="apb-ipa">/ˈklær.ə.ti/</div>
          </div>
          <button class="apb-btn" id="apb-btn" aria-label="Pronounce Clarity">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
              <path d="M12.5 5.8L8.2 9.2H4.8C4.1 9.2 3.5 9.8 3.5 10.5V13.5C3.5 14.2 4.1 14.8 4.8 14.8H8.2L12.5 18.2C13.2 18.7 14.2 18.2 14.2 17.3V6.7C14.2 5.8 13.2 5.3 12.5 5.8Z" fill="#ffffff"/>
              <path id="apb-iw" d="M16.8 9.2a4 4 0 0 1 0 5.6" stroke="#ffffff" stroke-width="1.9" stroke-linecap="round"/>
            </svg>
          </button>
        </div>
      </div>
    `,
    css: `
      .apb-stage {
        position: relative;
        width: 420px;
        height: 168px;
        display: grid;
        place-items: center;
        cursor: pointer;
      }
      #apb-cv {
        position: absolute;
        inset: 0;
        width: 420px;
        height: 168px;
        pointer-events: none;
      }
      .apb-pill {
        position: relative;
        z-index: 2;
        width: 292px;
        height: 78px;
        padding: 0 11px 0 28px;
        border-radius: 99px;
        background: #ffffff;
        border: 1px solid rgba(15,23,42,0.07);
        box-shadow: 0 20px 48px rgba(15,23,42,0.09), 0 2px 8px rgba(15,23,42,0.04);
        display: flex;
        align-items: center;
        justify-content: space-between;
        transform: translateX(-20px);
      }
      [data-theme="dark"] .apb-pill {
        background: #171b24;
        border-color: rgba(255,255,255,0.1);
        box-shadow: 0 20px 48px rgba(0,0,0,0.58);
      }
      .apb-txt { display: flex; flex-direction: column; gap: 2px; }
      .apb-word {
        font-size: 21px;
        font-weight: 700;
        letter-spacing: -0.02em;
        color: #0f172a;
      }
      [data-theme="dark"] .apb-word { color: #f8fafc; }
      .apb-ipa {
        font-size: 13px;
        color: #64748b;
        transition: opacity 180ms ease;
      }
      .apb-btn {
        width: 56px;
        height: 56px;
        border-radius: 50%;
        border: none;
        background: radial-gradient(circle at 32% 28%, #60a5fa 0%, var(--accent) 52%, #1d4ed8 100%);
        color: #ffffff;
        display: grid;
        place-items: center;
        cursor: pointer;
        box-shadow:
          0 8px 24px color-mix(in srgb, var(--accent) 52%, transparent),
          inset 0 1px 2px rgba(255,255,255,0.48);
        flex-shrink: 0;
        will-change: transform;
      }
    `,
    js: `
      const card = document.getElementById('apb-card');
      const btn = document.getElementById('apb-btn');
      const ipa = document.getElementById('apb-ipa');
      const iw = document.getElementById('apb-iw');
      const cv = document.getElementById('apb-cv');
      const ctx = cv.getContext('2d');
      const idle = FORMA.createIdleController(card, 2600);

      const W = 420, H = 168;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.scale(dpr, dpr);

      let speakingT = 0.25, speaking = true;
      const spScale = new FORMA.Spring(1, { stiffness: 320, damping: 18 });

      function speak() {
        speaking = true;
        speakingT = 0;
        spScale.snap(0.90);
        spScale.set(1);
      }
      btn.addEventListener('click', (e) => { e.stopPropagation(); idle.markInput(); speak(); });
      card.addEventListener('click', () => { idle.markInput(); speak(); });

      let lastAuto = 0;
      FORMA.createLoop(({ dt, elapsed }) => {
        ipa.style.opacity = FORMA.params.showPhonetic === false ? '0' : '1';
        const spd = Number(FORMA.params.waveSpeed) || 1;
        const accent = String(FORMA.params.accent || '#0a7aff');

        if (idle.idle && elapsed - lastAuto > 1.25) {
          lastAuto = elapsed;
          speak();
        }
        if (speaking) {
          speakingT += dt * spd;
          if (speakingT > 1.45) speaking = false;
        }
        const sc = spScale.step(dt);
        btn.style.transform = 'scale(' + sc.toFixed(3) + ')';
        iw.style.opacity = speaking ? (0.55 + 0.45 * Math.sin(speakingT * 10)).toFixed(2) : '0.85';

        // Draw 3 sequential outward acoustic wave arcs radiating from the blue speaker orb center
        // Pill center = 210 - 20 = 190, right edge = 190 + 146 = 336, orb center = 336 - 11 - 28 = 297
        const ox = 297, oy = H / 2;
        ctx.clearRect(0, 0, W, H);

        if (speaking) {
          // Soft blue ambient halo around speaker orb
          const envAll = Math.sin(FORMA.clamp(speakingT / 1.45, 0, 1) * Math.PI);
          const halo = ctx.createRadialGradient(ox, oy, 22, ox, oy, 82);
          halo.addColorStop(0, 'rgba(10,122,255,' + (0.28 * envAll).toFixed(2) + ')');
          halo.addColorStop(0.55, 'rgba(10,122,255,' + (0.10 * envAll).toFixed(2) + ')');
          halo.addColorStop(1, 'rgba(10,122,255,0)');
          ctx.fillStyle = halo;
          ctx.beginPath(); ctx.arc(ox, oy, 82, 0, Math.PI * 2); ctx.fill();

          // 3 outward arcs
          for (let i = 0; i < 3; i++) {
            const p = speakingT * 1.15 - i * 0.18;
            const t = FORMA.clamp(p, 0, 1);
            if (p <= 0 || p >= 1.18) continue;
            const alpha = Math.sin(FORMA.clamp(p / 1.18, 0, 1) * Math.PI) * (0.72 - i * 0.16);
            const r = 34 + i * 11 + t * 20;
            ctx.strokeStyle = accent;
            ctx.globalAlpha = Math.max(0, alpha);
            ctx.lineWidth = 2.2 - i * 0.3;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.arc(ox, oy, r, -0.82, 0.82);
            ctx.stroke();
          }
          ctx.globalAlpha = 1;
        }
      });
    `,
  },
];
