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
        <canvas id="tg-cv" width="468" height="204" role="toolbar" aria-label="Transform Gizmo Bar"></canvas>
      </div>
    `,
    css: `
      [data-theme="dark"] { background: #050608; }
      .tg-shell {
        position: relative;
        display: grid;
        place-items: center;
      }
      #tg-cv {
        width: 468px;
        height: 204px;
        display: block;
        cursor: pointer;
        touch-action: none;
        transform-origin: center;
      }
    `,
    js: `
      const cv = document.getElementById('tg-cv');
      const ctx = cv.getContext('2d');
      const idle = FORMA.createIdleController(cv, 2600);

      const W = 468, H = 204;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.scale(dpr, dpr);

      const dockW = 408, dockH = 140;
      const dockX = (W - dockW) / 2, dockY = (H - dockH) / 2;
      const pad = 10, gap = 8;
      const cellW = (dockW - pad * 2 - gap * 2) / 3;
      const cellH = dockH - pad * 2;
      const stepX = cellW + gap;

      const order = ['move', 'rotate', 'scale'];
      const labels = ['MOVE', 'ROTATE', 'SCALE'];
      const keys = ['W', 'E', 'R'];
      let mode = String(FORMA.params.mode || 'move');
      let idx = Math.max(0, order.indexOf(mode));
      let hoverIdx = -1;
      let dragging = false;

      const spX = new FORMA.Spring(idx * stepX, { stiffness: 220, damping: 22 });
      const spPress = new FORMA.Spring(1, { stiffness: 360, damping: 22 });
      const spActive = order.map((_, i) => new FORMA.Spring(i === idx ? 1 : 0, { stiffness: 240, damping: 24 }));

      function setMode(m) {
        const nextIdx = order.indexOf(m);
        if (nextIdx < 0) return;
        mode = m;
        idx = nextIdx;
        spX.set(idx * stepX);
        spPress.snap(0.93);
        spPress.set(1);
        spActive.forEach((s, i) => s.set(i === idx ? 1 : 0));
      }
      setMode(mode);

      function hitCell(e) {
        const r = cv.getBoundingClientRect();
        const x = ((e.clientX - r.left) / r.width) * W;
        const y = ((e.clientY - r.top) / r.height) * H;
        if (y < dockY - 12 || y > dockY + dockH + 12) return -1;
        const rel = x - (dockX + pad);
        if (rel < -12 || rel > dockW - pad * 2 + 12) return -1;
        return FORMA.clamp(Math.floor(rel / stepX), 0, 2);
      }

      cv.addEventListener('pointermove', (e) => {
        const c = hitCell(e);
        hoverIdx = c;
        if (dragging && c >= 0) {
          idle.markInput();
          if (c !== idx) setMode(order[c]);
        }
      });
      cv.addEventListener('pointerleave', () => { hoverIdx = -1; });
      cv.addEventListener('pointerdown', (e) => {
        const c = hitCell(e);
        idle.markInput();
        dragging = true;
        cv.setPointerCapture(e.pointerId);
        if (c >= 0) setMode(order[c]);
      });
      window.addEventListener('pointerup', () => { dragging = false; });

      FORMA.onUpdate(({ reason, params }) => {
        if (reason === 'params' || reason === 'reset') {
          setMode(String(params.mode || 'move'));
        }
      });

      function rrect(x, y, w, h, r) {
        ctx.beginPath();
        ctx.roundRect(x, y, w, h, r);
      }

      function hexRgb(hex) {
        const h = String(hex || '#3b9eff').replace('#', '');
        const n = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16) || 0x3b9eff;
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      let last = 0;
      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle && elapsed - last > 1.35) {
          last = elapsed;
          setMode(order[(idx + 1) % order.length]);
        }
        const xOff = spX.step(dt);
        const vel = spX.velocity;
        const press = spPress.step(dt);
        const acts = spActive.map((s) => FORMA.clamp(s.step(dt), 0, 1));
        const dark = FORMA.theme !== 'light';
        const [ar, ag, ab] = hexRgb(FORMA.params.accent || '#3b9eff');
        const barScale = Number(FORMA.params.gizmoScale) || 1;
        cv.style.transform = 'scale(' + barScale.toFixed(3) + ')';

        ctx.clearRect(0, 0, W, H);

        // Ambient bloom beneath active pill
        const px = dockX + pad + xOff;
        const py = dockY + pad;
        const pCx = px + cellW / 2;
        const pCy = py + cellH / 2;
        const outerBloom = ctx.createRadialGradient(pCx, pCy, 8, pCx, pCy, 118);
        outerBloom.addColorStop(0, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (dark ? 0.44 : 0.24) + ')');
        outerBloom.addColorStop(0.45, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (dark ? 0.16 : 0.08) + ')');
        outerBloom.addColorStop(1, 'rgba(' + ar + ',' + ag + ',' + ab + ',0)');
        ctx.fillStyle = outerBloom;
        ctx.fillRect(0, 0, W, H);

        // Dock outer shadow + chassis
        ctx.save();
        ctx.shadowColor = dark ? 'rgba(0,0,0,0.78)' : 'rgba(15,23,42,0.14)';
        ctx.shadowBlur = 36;
        ctx.shadowOffsetY = 14;
        const dGrad = ctx.createLinearGradient(0, dockY, 0, dockY + dockH);
        if (dark) {
          dGrad.addColorStop(0, '#12161f');
          dGrad.addColorStop(1, '#090b10');
        } else {
          dGrad.addColorStop(0, '#ffffff');
          dGrad.addColorStop(1, '#f1f5f9');
        }
        rrect(dockX, dockY, dockW, dockH, 26);
        ctx.fillStyle = dGrad;
        ctx.fill();
        ctx.restore();

        // Dock crisp hairline border & top specular sheen
        rrect(dockX + 0.5, dockY + 0.5, dockW - 1, dockH - 1, 26);
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.10)' : 'rgba(15,23,42,0.09)';
        ctx.lineWidth = 1;
        ctx.stroke();

        // Subtle recessed inner cell wells
        for (let i = 0; i < 3; i++) {
          const cx = dockX + pad + i * stepX;
          rrect(cx, py, cellW, cellH, 18);
          const isHov = hoverIdx === i && i !== idx;
          ctx.fillStyle = isHov
            ? (dark ? 'rgba(255,255,255,0.035)' : 'rgba(15,23,42,0.035)')
            : (dark ? 'rgba(255,255,255,0.012)' : 'rgba(15,23,42,0.015)');
          ctx.fill();
        }

        // Velocity-stretched sliding luminous glass pill
        const stretchX = 1 + Math.min(0.18, Math.abs(vel) * 0.00024);
        const stretchY = 1 / Math.sqrt(stretchX);
        const sw = cellW * stretchX * press;
        const sh = cellH * stretchY * press;
        const sx = pCx - sw / 2;
        const sy = pCy - sh / 2;

        // Motion trail glow during glide
        if (Math.abs(vel) > 15) {
          const trailDir = vel > 0 ? -1 : 1;
          const trailW = Math.min(54, Math.abs(vel) * 0.045);
          const tg = ctx.createLinearGradient(pCx, pCy, pCx + trailDir * (sw * 0.6 + trailW), pCy);
          tg.addColorStop(0, 'rgba(' + ar + ',' + ag + ',' + ab + ',0.32)');
          tg.addColorStop(1, 'rgba(' + ar + ',' + ag + ',' + ab + ',0)');
          rrect(Math.min(sx, sx + trailDir * trailW), sy + 4, sw + trailW, sh - 8, 18);
          ctx.fillStyle = tg;
          ctx.fill();
        }

        ctx.save();
        ctx.shadowColor = 'rgba(' + ar + ',' + ag + ',' + ab + ',0.52)';
        ctx.shadowBlur = 24;
        const pGrad = ctx.createLinearGradient(0, sy, 0, sy + sh);
        pGrad.addColorStop(0, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (dark ? 0.34 : 0.24) + ')');
        pGrad.addColorStop(0.55, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (dark ? 0.18 : 0.14) + ')');
        pGrad.addColorStop(1, 'rgba(' + Math.round(ar * 0.35) + ',' + Math.round(ag * 0.45) + ',' + Math.round(ab * 0.7) + ',' + (dark ? 0.34 : 0.18) + ')');
        rrect(sx, sy, sw, sh, 18);
        ctx.fillStyle = pGrad;
        ctx.fill();
        ctx.restore();

        // Inner top specular rim on active pill
        const rimGrad = ctx.createLinearGradient(0, sy, 0, sy + sh);
        rimGrad.addColorStop(0, 'rgba(210,238,255,0.92)');
        rimGrad.addColorStop(0.35, 'rgba(' + ar + ',' + ag + ',' + ab + ',0.85)');
        rimGrad.addColorStop(1, 'rgba(' + ar + ',' + ag + ',' + ab + ',0.45)');
        rrect(sx + 0.75, sy + 0.75, sw - 1.5, sh - 1.5, 18);
        ctx.strokeStyle = rimGrad;
        ctx.lineWidth = 1.6;
        ctx.stroke();

        // Draw 3 gizmo icons + labels + shortcut keys
        for (let i = 0; i < 3; i++) {
          const a = acts[i];
          const cx = dockX + pad + i * stepX + cellW / 2;
          const cy = py + cellH * 0.43;
          const alpha = dark ? (0.36 + a * 0.64) : (0.42 + a * 0.58);
          const col = dark
            ? 'rgba(240,248,255,' + alpha.toFixed(3) + ')'
            : 'rgba(15,23,42,' + alpha.toFixed(3) + ')';

          // Shortcut key top-right
          ctx.font = '700 9px ui-monospace, SFMono-Regular, Menlo, monospace';
          ctx.textAlign = 'right';
          ctx.textBaseline = 'top';
          ctx.fillStyle = a > 0.4
            ? 'rgba(' + Math.min(255, ar + 90) + ',' + Math.min(255, ag + 70) + ',255,' + (0.45 + a * 0.4).toFixed(2) + ')'
            : (dark ? 'rgba(255,255,255,0.22)' : 'rgba(15,23,42,0.25)');
          ctx.fillText(keys[i], dockX + pad + i * stepX + cellW - 11, py + 9);

          ctx.save();
          ctx.translate(cx, cy);
          if (a > 0.15) {
            ctx.shadowColor = 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.7 * a).toFixed(2) + ')';
            ctx.shadowBlur = 12 * a;
          }
          ctx.strokeStyle = col;
          ctx.fillStyle = col;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';

          if (i === 0) {
            // MOVE 4-way crosshair gizmo
            const mShift = a * Math.sin(elapsed * 4.2) * 1.8;
            ctx.translate(mShift, 0);
            ctx.lineWidth = 1.9;
            const arm = 19;
            ctx.beginPath();
            ctx.moveTo(0, -arm); ctx.lineTo(0, arm);
            ctx.moveTo(-arm, 0); ctx.lineTo(arm, 0);
            ctx.moveTo(-4.5, -arm + 5); ctx.lineTo(0, -arm); ctx.lineTo(4.5, -arm + 5);
            ctx.moveTo(-4.5, arm - 5); ctx.lineTo(0, arm); ctx.lineTo(4.5, arm - 5);
            ctx.moveTo(-arm + 5, -4.5); ctx.lineTo(-arm, 0); ctx.lineTo(-arm + 5, 4.5);
            ctx.moveTo(arm - 5, -4.5); ctx.lineTo(arm, 0); ctx.lineTo(arm - 5, 4.5);
            ctx.stroke();
            ctx.beginPath(); ctx.arc(0, 0, 2.5, 0, Math.PI * 2); ctx.fill();
          } else if (i === 1) {
            // ROTATE 3D orbital rings + live orbiting spark
            const rAng = elapsed * (1.2 + a * 1.6);
            ctx.save();
            ctx.globalAlpha = 0.35 + a * 0.25;
            ctx.lineWidth = 1.25;
            ctx.setLineDash([3, 3]);
            ctx.beginPath(); ctx.arc(0, 0, 16, 0, Math.PI * 2); ctx.stroke();
            ctx.setLineDash([]);
            ctx.beginPath(); ctx.ellipse(0, 0, 16, 6.8, -0.35, 0, Math.PI * 2); ctx.stroke();
            ctx.restore();

            ctx.lineWidth = 1.65;
            ctx.beginPath(); ctx.arc(0, 0, 5.2, 0, Math.PI * 2); ctx.stroke();
            ctx.beginPath(); ctx.arc(0, 0, 1.8, 0, Math.PI * 2); ctx.fill();

            ctx.save();
            ctx.rotate(rAng);
            ctx.lineWidth = 1.9;
            ctx.beginPath(); ctx.arc(0, 0, 16, -2.2, -0.35); ctx.stroke();
            ctx.beginPath(); ctx.arc(0, 0, 16, 0.94, 2.78); ctx.stroke();
            // Orbiting luminous spark dot
            if (a > 0.1) {
              const spx = Math.cos(-0.35) * 16;
              const spy = Math.sin(-0.35) * 16;
              ctx.fillStyle = '#ffffff';
              ctx.beginPath(); ctx.arc(spx, spy, 2.6 * a + 0.8, 0, Math.PI * 2); ctx.fill();
            }
            ctx.restore();
          } else {
            // SCALE bounding frame + diagonal double-arrow
            const sPulse = 1 + a * Math.sin(elapsed * 4.4) * 0.085;
            ctx.scale(sPulse, sPulse);
            ctx.lineWidth = 1.75;
            rrect(-13.5, -13.5, 27, 27, 4);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(-7.5, 7.5); ctx.lineTo(7.5, -7.5);
            ctx.moveTo(1.5, -7.5); ctx.lineTo(7.5, -7.5); ctx.lineTo(7.5, -1.5);
            ctx.moveTo(-1.5, 7.5); ctx.lineTo(-7.5, 7.5); ctx.lineTo(-7.5, 1.5);
            ctx.stroke();
            [[-13.5, -13.5], [13.5, -13.5], [-13.5, 13.5], [13.5, 13.5]].forEach(([vx, vy]) => {
              ctx.beginPath(); ctx.arc(vx, vy, 2.0, 0, Math.PI * 2); ctx.fill();
            });
          }
          ctx.restore();

          // Label below icon
          ctx.font = '700 10px ui-monospace, SFMono-Regular, Menlo, monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = dark
            ? 'rgba(236,246,255,' + (0.34 + a * 0.62).toFixed(3) + ')'
            : 'rgba(15,23,42,' + (0.4 + a * 0.56).toFixed(3) + ')';
          ctx.fillText(labels[i], cx, py + cellH - 18);
        }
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
      { key: 'accent', labelZh: 'PBR 材质色', labelEn: 'Material Accent', type: 'color', defaultValue: '#2b7fff' },
    ],
    html: `
      <div class="ws-card" id="ws-card">
        <canvas id="ws-cv" width="262" height="214"></canvas>
        <div class="ws-pill" id="ws-pill">
          <div class="ws-thumb" id="ws-thumb"></div>
          <button class="ws-btn" data-m="wireframe" data-i="0" aria-label="Wireframe">
            <svg width="17" height="17" viewBox="0 0 18 18" fill="none">
              <circle cx="9" cy="9" r="6.6" stroke="currentColor" stroke-width="1.25"/>
              <ellipse cx="9" cy="9" rx="3.2" ry="6.6" stroke="currentColor" stroke-width="1.05"/>
              <line x1="2.4" y1="9" x2="15.6" y2="9" stroke="currentColor" stroke-width="1.05"/>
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
      [data-theme="light"] { background: #f8f9fb; }
      .ws-card {
        width: 288px;
        padding: 20px 13px 20px;
        border-radius: 32px;
        background: #ffffff;
        border: 1px solid rgba(15,23,42,0.055);
        box-shadow: 0 24px 56px rgba(15,23,42,0.075), 0 3px 10px rgba(15,23,42,0.035);
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 10px;
      }
      [data-theme="dark"] .ws-card {
        background: #14171f;
        border-color: rgba(255,255,255,0.08);
        box-shadow: 0 24px 58px rgba(0,0,0,0.56);
      }
      #ws-cv {
        width: 262px;
        height: 214px;
        display: block;
        cursor: grab;
        touch-action: none;
      }
      #ws-cv:active { cursor: grabbing; }
      .ws-pill {
        position: relative;
        display: grid;
        grid-template-columns: repeat(3, 38px);
        gap: 4px;
        padding: 4px;
        border-radius: 99px;
        background: #f1f5f9;
        border: 1px solid rgba(15,23,42,0.055);
        box-shadow: inset 0 1px 3px rgba(15,23,42,0.05);
      }
      [data-theme="dark"] .ws-pill {
        background: #0b0d12;
        border-color: rgba(255,255,255,0.08);
      }
      .ws-thumb {
        position: absolute;
        top: 4px;
        left: 4px;
        width: 38px;
        height: 32px;
        border-radius: 99px;
        background: #ffffff;
        box-shadow: 0 2px 8px rgba(15,23,42,0.11), 0 0 0 1.4px color-mix(in srgb, var(--accent) 42%, transparent);
        pointer-events: none;
      }
      [data-theme="dark"] .ws-thumb {
        background: #1f2533;
        box-shadow: 0 2px 10px rgba(0,0,0,0.45), 0 0 0 1.4px color-mix(in srgb, var(--accent) 60%, transparent);
      }
      .ws-btn {
        position: relative;
        z-index: 2;
        width: 38px;
        height: 32px;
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
        width: 15px;
        height: 15px;
        border-radius: 50%;
        display: block;
      }
      .ws-dot.clay {
        background: radial-gradient(circle at 35% 30%, #ffffff 0%, #e1e8f0 64%, #9fb0c6 100%);
        box-shadow: inset 0 0 0 1px rgba(15,23,42,0.1);
      }
      .ws-dot.shaded {
        background: radial-gradient(circle at 32% 28%, #e0f2fe 0%, var(--accent) 48%, #143f96 100%);
        box-shadow: 0 2px 6px color-mix(in srgb, var(--accent) 40%, transparent);
      }
    `,
    js: `
      const card = document.getElementById('ws-card');
      const cv = document.getElementById('ws-cv');
      const ctx = cv.getContext('2d');
      const thumb = document.getElementById('ws-thumb');
      const btns = Array.from(stage.querySelectorAll('.ws-btn'));
      const idle = FORMA.createIdleController(card, 3200);

      const W = 262, H = 214, CX = W / 2, CY = H / 2 - 8, R = 74;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.scale(dpr, dpr);

      const order = ['wireframe', 'clay', 'shaded'];
      const cycleOrder = ['clay', 'wireframe', 'shaded'];
      let mode = String(FORMA.params.mode || 'clay');
      const spW = new FORMA.Spring(0, { stiffness: 185, damping: 22 });
      const spC = new FORMA.Spring(1, { stiffness: 185, damping: 22 });
      const spS = new FORMA.Spring(0, { stiffness: 185, damping: 22 });
      const spThumb = new FORMA.Spring(42, { stiffness: 280, damping: 24 });
      const spPop = new FORMA.Spring(1, { stiffness: 260, damping: 18 });
      const spRotOffset = new FORMA.Spring(0, { stiffness: 140, damping: 20 });

      let dragging = false, dragMoved = false, lastX = 0;

      function setMode(m) {
        if (!order.includes(m)) return;
        mode = m;
        const idx = order.indexOf(m);
        spW.set(m === 'wireframe' ? 1 : 0);
        spC.set(m === 'clay' ? 1 : 0);
        spS.set(m === 'shaded' ? 1 : 0);
        spThumb.set(idx * 42);
        spPop.snap(0.95);
        spPop.set(1);
        btns.forEach((b) => b.classList.toggle('active', b.dataset.m === m));
      }
      setMode(mode);

      btns.forEach((b) => b.addEventListener('click', () => { idle.markInput(); setMode(b.dataset.m); }));
      cv.addEventListener('pointerdown', (e) => {
        idle.markInput();
        dragging = true; dragMoved = false; lastX = e.clientX;
        cv.setPointerCapture(e.pointerId);
      });
      cv.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const dx = e.clientX - lastX;
        if (Math.abs(dx) > 2) dragMoved = true;
        lastX = e.clientX;
        spRotOffset.set(spRotOffset.target + dx * 0.018);
      });
      window.addEventListener('pointerup', () => {
        if (dragging && !dragMoved) {
          setMode(cycleOrder[(cycleOrder.indexOf(mode) + 1) % cycleOrder.length]);
        }
        dragging = false;
      });

      FORMA.onUpdate(({ reason, params }) => {
        if (reason === 'params' || reason === 'reset') setMode(String(params.mode || 'clay'));
      });

      let last = 0;
      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle && elapsed - last > 2.2) {
          last = elapsed;
          setMode(cycleOrder[(cycleOrder.indexOf(mode) + 1) % cycleOrder.length]);
        }
        const wA = FORMA.clamp(spW.step(dt), 0, 1);
        const cA = FORMA.clamp(spC.step(dt), 0, 1);
        const sA = FORMA.clamp(spS.step(dt), 0, 1);
        const tx = spThumb.step(dt);
        const pop = spPop.step(dt);
        const rotOff = spRotOffset.step(dt);
        const accent = String(FORMA.params.accent || '#2b7fff');
        const dark = FORMA.theme === 'dark';
        const rot = elapsed * 0.55 + rotOff;

        thumb.style.transform = 'translate3d(' + tx.toFixed(2) + 'px,0,0)';
        ctx.clearRect(0, 0, W, H);

        // Soft studio floor contact shadow
        const shCol = sA > 0.4 ? 'rgba(43, 127, 255, ' + (0.20 * sA + 0.08).toFixed(2) + ')' : 'rgba(15, 23, 42, 0.13)';
        const sh = ctx.createRadialGradient(CX, CY + R + 16, 2, CX, CY + R + 16, 60);
        sh.addColorStop(0, shCol);
        sh.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = sh;
        ctx.beginPath();
        ctx.ellipse(CX, CY + R + 16, 56, 12, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.save();
        ctx.translate(CX, CY);
        ctx.scale(pop, pop);

        // 1. Matte Studio Clay pass (porcelain satin finish)
        if (cA > 0.01) {
          ctx.save();
          ctx.globalAlpha = cA;
          const cg = ctx.createRadialGradient(-24, -28, 6, 4, 6, R * 1.12);
          cg.addColorStop(0, '#ffffff');
          cg.addColorStop(0.48, '#f0f4f9');
          cg.addColorStop(0.80, '#d2dce8');
          cg.addColorStop(0.96, '#b5c3d5');
          cg.addColorStop(1, '#c8d4e3');
          ctx.fillStyle = cg;
          ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = 'rgba(148,163,184,0.34)';
          ctx.lineWidth = 1.1;
          ctx.stroke();
          ctx.restore();
        }

        // 2. Shaded Glossy Studio Cobalt PBR pass (luminous, never muddy black)
        if (sA > 0.01) {
          ctx.save();
          ctx.globalAlpha = sA;
          const halo = ctx.createRadialGradient(0, 0, R * 0.85, 0, 0, R * 1.28);
          halo.addColorStop(0, 'rgba(59,130,246,0.22)');
          halo.addColorStop(1, 'rgba(59,130,246,0)');
          ctx.fillStyle = halo;
          ctx.beginPath(); ctx.arc(0, 0, R * 1.28, 0, Math.PI * 2); ctx.fill();

          const lx = -24 + Math.cos(rot) * 6;
          const ly = -26 + Math.sin(rot * 0.8) * 4;
          const pg = ctx.createRadialGradient(lx, ly, 4, 0, 0, R * 1.08);
          pg.addColorStop(0, '#ffffff');
          pg.addColorStop(0.24, '#dbeeff');
          pg.addColorStop(0.56, '#7cb8ff');
          pg.addColorStop(0.84, accent);
          pg.addColorStop(1, '#4f8ef7');
          ctx.fillStyle = pg;
          ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2); ctx.fill();

          // Softbox key specular highlight
          ctx.fillStyle = 'rgba(255,255,255,0.82)';
          ctx.beginPath();
          ctx.ellipse(lx + 4, ly + 4, 15, 9, -0.55, 0, Math.PI * 2);
          ctx.fill();

          // Lower studio bounce rim light
          const rim = ctx.createRadialGradient(18, 44, 2, 0, 0, R);
          rim.addColorStop(0, 'rgba(147,197,253,0.48)');
          rim.addColorStop(0.55, 'rgba(147,197,253,0)');
          ctx.fillStyle = rim;
          ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
        }

        // 3. Architectural Wireframe pass
        if (wA > 0.01) {
          ctx.save();
          ctx.globalAlpha = wA;
          const wg = ctx.createRadialGradient(-22, -26, 5, 0, 0, R * 1.08);
          if (dark) {
            wg.addColorStop(0, 'rgba(186,230,253,0.24)');
            wg.addColorStop(0.55, 'rgba(56,189,248,0.12)');
            wg.addColorStop(1, 'rgba(15,23,42,0.45)');
          } else {
            wg.addColorStop(0, '#ffffff');
            wg.addColorStop(0.5, '#eef5ff');
            wg.addColorStop(0.85, '#d2e3fa');
            wg.addColorStop(1, '#bbd2f2');
          }
          ctx.fillStyle = wg;
          ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2); ctx.fill();

          ctx.save();
          ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2); ctx.clip();

          const backStroke = dark ? 'rgba(147,197,253,0.20)' : 'rgba(59,105,175,0.18)';
          const frontStroke = dark ? 'rgba(186,230,253,0.68)' : 'rgba(51,88,148,0.56)';

          [-0.68, -0.34, 0, 0.34, 0.68].forEach((f) => {
            const y = f * R;
            const r = Math.sqrt(Math.max(0, R * R - y * y));
            const ry = r * 0.28;
            ctx.strokeStyle = backStroke;
            ctx.lineWidth = 0.9;
            ctx.beginPath(); ctx.ellipse(0, y, r, ry, 0, Math.PI, Math.PI * 2); ctx.stroke();

            ctx.strokeStyle = frontStroke;
            ctx.lineWidth = f === 0 ? 1.25 : 1.0;
            ctx.beginPath(); ctx.ellipse(0, y, r, ry, 0, 0, Math.PI); ctx.stroke();
          });

          for (let j = 0; j < 4; j++) {
            const a = rot + (j * Math.PI) / 4;
            const rx = Math.abs(Math.cos(a)) * R;
            ctx.strokeStyle = frontStroke;
            ctx.lineWidth = 1.0;
            ctx.beginPath(); ctx.ellipse(0, 0, Math.max(1.2, rx), R, 0, 0, Math.PI * 2); ctx.stroke();
          }
          ctx.restore();

          ctx.strokeStyle = dark ? 'rgba(186,230,253,0.72)' : 'rgba(59,98,162,0.58)';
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
        <div class="fv-vp" id="fv-vp">
          <canvas id="fv-cv" width="408" height="176"></canvas>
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
      [data-theme="dark"] { background: #040507; }
      .fv-card {
        width: 444px;
        background: linear-gradient(180deg, #11151d 0%, #080a0f 100%);
        border: 1px solid rgba(255,255,255,0.09);
        border-radius: 24px;
        padding: 16px 18px 17px;
        box-shadow: 0 26px 64px rgba(0,0,0,0.72), inset 0 1px 0 rgba(255,255,255,0.08);
        touch-action: none;
        user-select: none;
      }
      [data-theme="light"] .fv-card {
        background: #ffffff;
        border-color: rgba(15,23,42,0.09);
        box-shadow: 0 18px 44px rgba(15,23,42,0.1);
      }
      .fv-vp {
        position: relative;
        border-radius: 15px;
        overflow: hidden;
        background: radial-gradient(circle at 22% 52%, #0e192c 0%, #06080d 78%);
        border: 1px solid rgba(255,255,255,0.08);
        cursor: ew-resize;
      }
      #fv-cv { width: 408px; height: 176px; display: block; }
      .fv-fov {
        position: absolute;
        left: 14px;
        top: 12px;
        display: inline-flex;
        align-items: center;
        gap: 7px;
        font-size: 10px;
        font-weight: 700;
        letter-spacing: 0.08em;
        color: rgba(226,232,240,0.82);
      }
      .fv-fov i {
        width: 5.5px;
        height: 5.5px;
        border-radius: 50%;
        background: var(--accent);
        box-shadow: 0 0 9px var(--accent);
      }
      .fv-mm {
        position: absolute;
        right: 12px;
        top: 10px;
        font-size: 11px;
        font-weight: 700;
        color: #f8fafc;
        background: rgba(15,23,42,0.78);
        border: 1px solid rgba(255,255,255,0.12);
        padding: 3px 10px;
        border-radius: 8px;
      }
      .fv-bar {
        position: relative;
        margin-top: 17px;
        padding: 10px 4px 0;
        cursor: ew-resize;
        touch-action: none;
      }
      .fv-ticks {
        position: absolute;
        left: 4px;
        right: 4px;
        top: 0;
        height: 6px;
        background-image: repeating-linear-gradient(
          90deg,
          rgba(148,163,184,0.34) 0 1px,
          transparent 1px 13px
        );
      }
      .fv-track {
        position: relative;
        height: 4.5px;
        border-radius: 99px;
        background: rgba(148,163,184,0.18);
      }
      .fv-fill {
        position: absolute;
        inset: 0 auto 0 0;
        border-radius: 99px;
        background: linear-gradient(90deg, color-mix(in srgb, var(--accent) 55%, #1d4ed8), var(--accent));
        box-shadow: 0 0 14px color-mix(in srgb, var(--accent) 58%, transparent);
      }
      .fv-thumb {
        position: absolute;
        top: 50%;
        width: 18px;
        height: 25px;
        border-radius: 8px;
        background: #0f172a;
        border: 1.6px solid var(--accent);
        transform: translate(-50%, -50%);
        box-shadow: 0 0 18px color-mix(in srgb, var(--accent) 62%, transparent), 0 4px 12px rgba(0,0,0,0.5);
        display: grid;
        place-items: center;
      }
      .fv-thumb i {
        width: 2px;
        height: 11px;
        border-radius: 2px;
        background: #ffffff;
      }
      .fv-marks {
        display: flex;
        justify-content: space-between;
        margin-top: 14px;
        font-size: 10px;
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
      const track = document.getElementById('fv-track');
      const fill = document.getElementById('fv-fill');
      const thumb = document.getElementById('fv-thumb');
      const fovEl = document.getElementById('fv-fov');
      const mmEl = document.getElementById('fv-mm');
      const markEls = Array.from(stage.querySelectorAll('.fv-marks span'));
      const idle = FORMA.createIdleController(card, 2500);

      const W = 408, H = 176;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.scale(dpr, dpr);

      const spF = new FORMA.Spring(Number(FORMA.params.focal) || 34, { stiffness: 185, damping: 22 });
      let down = false;
      function scrub(e) {
        const r = track.getBoundingClientRect();
        const t = FORMA.clamp((e.clientX - r.left) / r.width, 0, 1);
        spF.set(24 + t * 61);
      }
      card.addEventListener('pointerdown', (e) => { down = true; idle.markInput(); card.setPointerCapture(e.pointerId); scrub(e); });
      card.addEventListener('pointermove', (e) => { if (down) { idle.markInput(); scrub(e); } });
      window.addEventListener('pointerup', () => { down = false; });

      FORMA.onUpdate(({ reason, params }) => {
        if (reason === 'params' || reason === 'reset') spF.set(Number(params.focal) || 34);
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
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

        // Subtle perspective grid lines
        ctx.strokeStyle = 'rgba(148,163,184,0.055)';
        ctx.lineWidth = 1;
        for (let g = 0; g < 6; g++) {
          const gy = 26 + g * 26;
          ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke();
        }

        // Camera optical origin on left, frustum projecting right
        const ox = 82, oy = H / 2 + 6;
        const fx = 336;
        const spreadH = FORMA.clamp(Math.tan(fovRad * 0.5) * 76, 16, 58);
        const depthDx = 22;
        const depthDy = spreadH * 0.22;

        const cTL = [fx - depthDx, oy - spreadH + depthDy];
        const cTR = [fx + depthDx, oy - spreadH - depthDy];
        const cBR = [fx + depthDx, oy + spreadH - depthDy];
        const cBL = [fx - depthDx, oy + spreadH + depthDy];

        // Volumetric cone fill
        const cg = ctx.createLinearGradient(ox, oy, fx + depthDx, oy);
        cg.addColorStop(0, 'rgba(59,158,255,0.30)');
        cg.addColorStop(0.58, 'rgba(59,158,255,0.11)');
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
        ctx.fillStyle = 'rgba(59,158,255,0.095)';
        ctx.beginPath();
        ctx.moveTo(cTL[0], cTL[1]); ctx.lineTo(cTR[0], cTR[1]);
        ctx.lineTo(cBR[0], cBR[1]); ctx.lineTo(cBL[0], cBL[1]);
        ctx.closePath();
        ctx.fill();

        // Wireframe frustum rays
        ctx.strokeStyle = accent;
        ctx.lineWidth = 1.2;
        [cTL, cTR, cBR, cBL].forEach((pt, idx) => {
          ctx.globalAlpha = idx === 0 || idx === 3 ? 0.60 : 0.34;
          ctx.beginPath();
          ctx.moveTo(ox, oy);
          ctx.lineTo(pt[0], pt[1]);
          ctx.stroke();
        });

        // Far plane crisp outline
        ctx.globalAlpha = 0.85;
        ctx.lineWidth = 1.45;
        ctx.beginPath();
        ctx.moveTo(cTL[0], cTL[1]); ctx.lineTo(cTR[0], cTR[1]);
        ctx.lineTo(cBR[0], cBR[1]); ctx.lineTo(cBL[0], cBL[1]);
        ctx.closePath();
        ctx.stroke();

        // Rotating 3D wireframe octahedron subject inside cone
        const sx = 244, sy = oy;
        const sr = 15 + (focal - 24) * 0.06;
        const ang = elapsed * 0.9;
        const ring = [0, 1, 2, 3].map((k) => {
          const a = ang + (k * Math.PI) / 2;
          return [sx + Math.cos(a) * sr, sy + Math.sin(a) * sr * 0.42];
        });
        const topP = [sx, sy - sr * 1.12];
        const botP = [sx, sy + sr * 1.12];
        ctx.strokeStyle = 'rgba(224,242,254,0.86)';
        ctx.globalAlpha = 0.88;
        ctx.lineWidth = 1.2;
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
        const lg = ctx.createRadialGradient(ox, oy, 1, ox, oy, 22);
        lg.addColorStop(0, '#ffffff');
        lg.addColorStop(0.28, accent);
        lg.addColorStop(1, 'rgba(59,158,255,0)');
        ctx.fillStyle = lg;
        ctx.beginPath(); ctx.arc(ox, oy, 22, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.arc(ox, oy, 3.6, 0, Math.PI * 2); ctx.fill();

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
            <canvas id="kf-curve" width="96" height="46"></canvas>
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
        width: 446px;
        background: rgba(255,255,255,0.96);
        border: 1px solid rgba(15,23,42,0.055);
        border-radius: 26px;
        padding: 18px 20px 20px;
        box-shadow: 0 22px 52px rgba(15,23,42,0.075), 0 3px 8px rgba(15,23,42,0.03), inset 0 1px 0 rgba(255,255,255,0.98);
        touch-action: none;
        user-select: none;
      }
      .kf-glow {
        position: absolute;
        bottom: -16px;
        left: 20%;
        width: 108px;
        height: 36px;
        border-radius: 50%;
        background: radial-gradient(circle, color-mix(in srgb, var(--accent) 44%, transparent) 0%, transparent 72%);
        filter: blur(14px);
        transform: translateX(-50%);
        pointer-events: none;
        z-index: -1;
      }
      [data-theme="dark"] .kf-card {
        background: #141720;
        border-color: rgba(255,255,255,0.09);
        box-shadow: 0 24px 58px rgba(0,0,0,0.56);
      }
      .kf-top {
        display: flex;
        align-items: center;
        gap: 15px;
        margin-bottom: 16px;
      }
      .kf-curve-box {
        width: 96px;
        height: 46px;
        border-radius: 12px;
        background: #f5f9ff;
        border: 1px solid rgba(0,122,255,0.11);
        overflow: hidden;
        flex-shrink: 0;
      }
      [data-theme="dark"] .kf-curve-box {
        background: rgba(56,189,248,0.08);
        border-color: rgba(56,189,248,0.18);
      }
      #kf-curve { width: 96px; height: 46px; display: block; }
      .kf-props {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 11px;
      }
      .kf-prop-row {
        display: flex;
        align-items: center;
        gap: 12px;
      }
      .kf-prop-rail {
        position: relative;
        flex: 1;
        height: 6px;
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
        background: rgba(148,163,184,0.42);
      }
      .kf-prop-pill {
        position: absolute;
        top: 0;
        bottom: 0;
        width: 34px;
        border-radius: 99px;
        background: var(--accent);
        box-shadow: 0 0 12px color-mix(in srgb, var(--accent) 48%, transparent);
        transform: translateX(-50%);
      }
      .kf-dots {
        display: flex;
        gap: 6px;
      }
      .kf-dots i {
        display: block;
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: #cbd5e1;
        transition: background-color 180ms ease, transform 180ms ease;
      }
      [data-theme="dark"] .kf-dots i { background: rgba(255,255,255,0.2); }
      .kf-dots i.on {
        background: var(--accent);
        transform: scale(1.25);
        box-shadow: 0 0 9px var(--accent);
      }
      .kf-track-area {
        position: relative;
        height: 52px;
        border-radius: 14px;
        background: #f8fafc;
        border: 1px solid rgba(15,23,42,0.055);
        cursor: ew-resize;
        touch-action: none;
      }
      [data-theme="dark"] .kf-track-area {
        background: #0d1017;
        border-color: rgba(255,255,255,0.07);
      }
      .kf-ruler {
        position: absolute;
        left: 18px;
        right: 18px;
        top: 7px;
        height: 6px;
        background-image: repeating-linear-gradient(
          90deg,
          rgba(148,163,184,0.36) 0 1px,
          transparent 1px 18px
        );
      }
      .kf-rail {
        position: absolute;
        left: 18px;
        right: 18px;
        top: 30px;
        height: 3.5px;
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
        top: 31.5px;
        width: 12px;
        height: 12px;
        border-radius: 3px;
        background: #ffffff;
        border: 1.8px solid #94a3b8;
        transform: translate(-50%, -50%) rotate(45deg);
        cursor: ew-resize;
        z-index: 3;
        transition: border-color 150ms ease, background-color 150ms ease, box-shadow 180ms ease, transform 180ms cubic-bezier(0.34,1.5,0.64,1);
      }
      [data-theme="dark"] .kf-dia { background: #1e293b; border-color: #64748b; }
      .kf-dia.hit {
        background: var(--accent);
        border-color: #ffffff;
        transform: translate(-50%, -50%) rotate(45deg) scale(1.38);
        box-shadow: 0 0 22px color-mix(in srgb, var(--accent) 78%, transparent), 0 0 0 5px color-mix(in srgb, var(--accent) 22%, transparent);
      }
      .kf-playhead {
        position: absolute;
        top: 11px;
        bottom: 6px;
        width: 1.8px;
        border-radius: 2px;
        background: var(--accent);
        box-shadow: 0 0 12px color-mix(in srgb, var(--accent) 68%, transparent);
        pointer-events: none;
        z-index: 4;
        transform: translateX(-50%);
      }
      .kf-playhead i {
        position: absolute;
        top: -4px;
        left: 50%;
        transform: translateX(-50%);
        width: 7.5px;
        height: 7.5px;
        border-radius: 50%;
        background: var(--accent);
        box-shadow: 0 0 10px color-mix(in srgb, var(--accent) 78%, transparent);
      }
    `,
    js: `
      const card = document.getElementById('kf-card');
      const tracks = document.getElementById('kf-tracks');
      const fill = document.getElementById('kf-fill');
      const ph = document.getElementById('kf-ph');
      const glowEl = document.getElementById('kf-glow');
      const pp = document.getElementById('kf-pp');
      const pd0 = document.getElementById('kf-pd0');
      const dotEls = Array.from(document.getElementById('kf-dots').children);
      const cCv = document.getElementById('kf-curve');
      const cCtx = cCv.getContext('2d');
      const idle = FORMA.createIdleController(card, 2400);

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cCv.width = 96 * dpr; cCv.height = 46 * dpr;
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
        return FORMA.clamp((clientX - (r.left + 18)) / (r.width - 36), 0.02, 0.98);
      }

      card.addEventListener('pointerdown', (e) => {
        if (dragKf) return;
        idle.markInput();
        scrubPh = true;
        phPos = trackPct(e.clientX);
        card.setPointerCapture(e.pointerId);
      });
      card.addEventListener('pointermove', (e) => {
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
        const railW = tracks.clientWidth - 36;
        const px = 18 + phPos * railW;

        ph.style.left = px.toFixed(1) + 'px';
        glowEl.style.left = (20 + px).toFixed(1) + 'px';
        fill.style.width = (phPos * 100).toFixed(2) + '%';

        const eased = easeInOutCubic(phPos);
        pp.style.left = (10 + eased * 80).toFixed(1) + '%';
        pd0.style.left = (eased * 74).toFixed(1) + '%';

        kfs.forEach((k, i) => {
          const kx = 18 + k.pos * railW;
          k.el.style.left = kx.toFixed(1) + 'px';
          const hit = Math.abs(k.pos - phPos) < 0.07;
          k.el.classList.toggle('hit', hit);
          dotEls[i].classList.toggle('on', phPos >= k.pos - 0.04);
        });

        cCtx.clearRect(0, 0, 96, 46);
        cCtx.strokeStyle = 'rgba(148,163,184,0.28)';
        cCtx.lineWidth = 1;
        cCtx.beginPath();
        cCtx.moveTo(10, 36); cCtx.lineTo(86, 36);
        cCtx.stroke();

        cCtx.strokeStyle = accent;
        cCtx.lineWidth = 2.0;
        cCtx.beginPath();
        cCtx.moveTo(10, 36);
        cCtx.bezierCurveTo(42, 36, 54, 10, 86, 10);
        cCtx.stroke();

        const bx = 10 + phPos * 76;
        const by = 36 - eased * 26;
        const bg = cCtx.createRadialGradient(bx, by, 0.5, bx, by, 9);
        bg.addColorStop(0, accent);
        bg.addColorStop(1, 'rgba(0,122,255,0)');
        cCtx.fillStyle = bg;
        cCtx.beginPath(); cCtx.arc(bx, by, 9, 0, Math.PI * 2); cCtx.fill();
        cCtx.fillStyle = '#ffffff';
        cCtx.beginPath(); cCtx.arc(bx, by, 2.8, 0, Math.PI * 2); cCtx.fill();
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
          <span class="mr-val mono" id="mr-val">0.46</span>
        </div>
        <canvas id="mr-cv" width="276" height="198"></canvas>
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
      [data-theme="dark"] { background: #050608; }
      .mr-card {
        width: 320px;
        background: linear-gradient(180deg, #131720 0%, #090b10 100%);
        border: 1px solid rgba(255,255,255,0.09);
        border-radius: 28px;
        padding: 20px 22px 20px;
        box-shadow: 0 28px 66px rgba(0,0,0,0.72), inset 0 1px 0 rgba(255,255,255,0.08);
        cursor: ew-resize;
        touch-action: none;
        user-select: none;
      }
      [data-theme="light"] .mr-card {
        background: #ffffff;
        border-color: rgba(15,23,42,0.09);
        box-shadow: 0 18px 42px rgba(15,23,42,0.1);
      }
      .mr-head {
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      .mr-title {
        font-size: 10px;
        font-weight: 700;
        letter-spacing: 0.14em;
        color: rgba(148,163,184,0.68);
      }
      .mr-val {
        font-size: 12px;
        font-weight: 700;
        color: #f8fafc;
        background: rgba(255,255,255,0.06);
        border: 1px solid rgba(255,255,255,0.1);
        padding: 3px 10px;
        border-radius: 8px;
      }
      [data-theme="light"] .mr-val {
        color: #0f172a;
        background: #f1f5f9;
        border-color: rgba(15,23,42,0.08);
      }
      #mr-cv {
        width: 276px;
        height: 198px;
        display: block;
        margin: 4px auto 0;
      }
      .mr-ctrl {
        margin-top: 8px;
        cursor: ew-resize;
        touch-action: none;
      }
      .mr-ends {
        display: flex;
        justify-content: space-between;
        font-size: 9px;
        font-weight: 700;
        letter-spacing: 0.1em;
        color: rgba(148,163,184,0.5);
        margin-bottom: 8px;
      }
      .mr-ends span.on { color: #f8fafc; }
      [data-theme="light"] .mr-ends span.on { color: #0f172a; }
      .mr-track {
        position: relative;
        height: 4.5px;
        border-radius: 99px;
        background: rgba(148,163,184,0.18);
      }
      .mr-fill {
        position: absolute;
        inset: 0 auto 0 0;
        border-radius: 99px;
        background: linear-gradient(90deg, #1d64f2, #38bdf8);
        box-shadow: 0 0 14px rgba(56,189,248,0.58);
      }
      .mr-thumb {
        position: absolute;
        top: 50%;
        width: 17px;
        height: 17px;
        border-radius: 50%;
        background: #0b101b;
        border: 2.5px solid #38bdf8;
        transform: translate(-50%, -50%);
        box-shadow: 0 0 16px rgba(56,189,248,0.78);
      }
      .mr-ticks {
        margin-top: 8px;
        height: 4.5px;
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
      const track = document.getElementById('mr-track');
      const fill = document.getElementById('mr-fill');
      const thumb = document.getElementById('mr-thumb');
      const valEl = document.getElementById('mr-val');
      const e0 = document.getElementById('mr-e0'), e1 = document.getElementById('mr-e1');
      const idle = FORMA.createIdleController(card, 2400);

      const W = 276, H = 198, CX = W / 2, CY = H / 2 - 2, R = 74;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.scale(dpr, dpr);

      const spR = new FORMA.Spring(Number(FORMA.params.roughness) || 0.25, { stiffness: 190, damping: 22 });
      let down = false;
      function setPtr(e) {
        const r = track.getBoundingClientRect();
        spR.set(0.05 + FORMA.clamp((e.clientX - r.left) / r.width, 0, 1) * 0.9);
      }
      card.addEventListener('pointerdown', (e) => { down = true; idle.markInput(); card.setPointerCapture(e.pointerId); setPtr(e); });
      card.addEventListener('pointermove', (e) => { if (down) { idle.markInput(); setPtr(e); } });
      window.addEventListener('pointerup', () => { down = false; });

      FORMA.onUpdate(({ reason, params }) => {
        if (reason === 'params' || reason === 'reset') spR.set(Number(params.roughness) || 0.25);
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          spR.set(0.48 + Math.cos(elapsed * 1.15) * 0.36);
        }
        const rough = FORMA.clamp(spR.step(dt), 0.05, 0.95);
        const gloss = 1 - rough;
        const tint = String(FORMA.params.tint || '#3b9eff');

        ctx.clearRect(0, 0, W, H);

        // Ambient glow behind sphere
        const backGlow = ctx.createRadialGradient(CX, CY, R * 0.72, CX, CY, R * 1.28);
        backGlow.addColorStop(0, 'rgba(59,158,255,' + (0.08 + gloss * 0.14).toFixed(2) + ')');
        backGlow.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = backGlow;
        ctx.beginPath(); ctx.arc(CX, CY, R * 1.28, 0, Math.PI * 2); ctx.fill();

        // Clipped dark metallic PBR sphere
        ctx.save();
        ctx.beginPath(); ctx.arc(CX, CY, R, 0, Math.PI * 2); ctx.clip();

        const base = ctx.createRadialGradient(CX - 28, CY - 30, 8, CX, CY, R * 1.14);
        base.addColorStop(0, '#334155');
        base.addColorStop(0.45, '#151c29');
        base.addColorStop(0.84, '#090d16');
        base.addColorStop(1, '#04060a');
        ctx.fillStyle = base;
        ctx.fillRect(CX - R, CY - R, R * 2, R * 2);

        const sharp = Math.pow(gloss, 1.55);
        if (sharp > 0.02) {
          ctx.save();
          ctx.translate(CX, CY);
          ctx.rotate(-0.14);
          ctx.globalAlpha = sharp;

          const skyG = ctx.createLinearGradient(0, -R * 0.72, 0, 16);
          skyG.addColorStop(0, 'rgba(148,163,184,0)');
          skyG.addColorStop(0.62, 'rgba(148,163,184,0.12)');
          skyG.addColorStop(0.92, 'rgba(226,232,240,0.30)');
          skyG.addColorStop(1, 'rgba(226,232,240,0)');
          ctx.fillStyle = skyG;
          ctx.beginPath();
          ctx.moveTo(-R - 6, -R - 6);
          ctx.lineTo(R + 6, -R - 6);
          ctx.lineTo(R + 6, -4);
          ctx.quadraticCurveTo(0, 15, -R - 6, -4);
          ctx.closePath();
          ctx.fill();

          const gndG = ctx.createLinearGradient(0, 0, 0, R);
          gndG.addColorStop(0, 'rgba(4,8,16,0.70)');
          gndG.addColorStop(0.6, 'rgba(8,16,32,0.34)');
          gndG.addColorStop(1, 'rgba(56,189,248,0.18)');
          ctx.fillStyle = gndG;
          ctx.beginPath();
          ctx.moveTo(-R - 6, -3);
          ctx.quadraticCurveTo(0, 16, R + 6, -3);
          ctx.lineTo(R + 6, R + 6);
          ctx.lineTo(-R - 6, R + 6);
          ctx.closePath();
          ctx.fill();

          ctx.strokeStyle = 'rgba(226,232,240,0.56)';
          ctx.lineWidth = 1.4 + rough * 6;
          ctx.beginPath();
          ctx.moveTo(-R - 4, -3.5);
          ctx.quadraticCurveTo(0, 15.5, R + 4, -3.5);
          ctx.stroke();
          ctx.restore();
        }

        if (rough > 0.22) {
          const satG = ctx.createRadialGradient(CX - 18, CY - 20, 6, CX, CY, R * 0.96);
          satG.addColorStop(0, 'rgba(203,213,225,' + (rough * 0.24).toFixed(2) + ')');
          satG.addColorStop(0.55, 'rgba(100,116,139,' + (rough * 0.11).toFixed(2) + ')');
          satG.addColorStop(1, 'rgba(15,23,42,0)');
          ctx.fillStyle = satG;
          ctx.fillRect(CX - R, CY - R, R * 2, R * 2);
        }

        const bRad = 22 + rough * 36;
        const bg = ctx.createRadialGradient(CX + 28, CY + 30, 3, CX + 26, CY + 28, bRad);
        bg.addColorStop(0, tint);
        bg.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.globalAlpha = 0.24 + gloss * 0.44;
        ctx.fillStyle = bg;
        ctx.beginPath(); ctx.arc(CX, CY, R, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = 1;

        const sx = CX - 26 + Math.cos(elapsed * 0.7) * 5;
        const sy = CY - 26 + Math.sin(elapsed * 0.5) * 4;
        const specR = 14 + rough * 54;
        const sg = ctx.createRadialGradient(sx, sy, 1, sx, sy, specR);
        sg.addColorStop(0, 'rgba(255,255,255,' + (0.26 + gloss * 0.72).toFixed(2) + ')');
        sg.addColorStop(0.32, 'rgba(226,232,240,' + (0.14 + gloss * 0.34).toFixed(2) + ')');
        sg.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = sg;
        ctx.fillRect(CX - R, CY - R, R * 2, R * 2);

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
        <canvas id="fs-cv" width="580" height="330"></canvas>
      </div>
    `,
    css: `
      [data-theme="light"] { background: #f8f9fb; }
      .fs-wrap {
        position: relative;
        width: 580px;
        height: 330px;
        display: grid;
        place-items: center;
        touch-action: none;
        cursor: ew-resize;
        user-select: none;
      }
      #fs-cv {
        width: 580px;
        height: 330px;
        display: block;
      }
    `,
    js: `
      const wrap = document.getElementById('fs-wrap');
      const cv = document.getElementById('fs-cv');
      const ctx = cv.getContext('2d');
      const idle = FORMA.createIdleController(wrap, 2400);

      const W = 580, H = 330;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.scale(dpr, dpr);

      const stripW = 508, stripH = 60;
      const stripX = (W - stripW) / 2, stripY = 230;
      const innerPad = 7;

      function drawCinemaScene(x, y, w, h, t, accent, isBig) {
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(x, y, w, h, isBig ? 12 : 6);
        ctx.clip();

        const bg = ctx.createLinearGradient(x, y, x + w, y + h);
        bg.addColorStop(0, '#050811');
        bg.addColorStop(0.55, '#091122');
        bg.addColorStop(1, '#0d1b33');
        ctx.fillStyle = bg;
        ctx.fillRect(x, y, w, h);

        // Flowing translucent silk acoustic wave lines
        const strands = isBig ? 6 : 2;
        for (let k = 0; k < strands; k++) {
          ctx.strokeStyle = isBig
            ? 'rgba(147,197,253,' + (0.14 + (k / strands) * 0.24).toFixed(2) + ')'
            : 'rgba(125,211,252,0.22)';
          ctx.lineWidth = isBig ? 1.15 : 0.75;
          ctx.beginPath();
          for (let px = 0; px <= w; px += isBig ? 4 : 6) {
            const u = px / w;
            const wy = y + h * 0.56
              + Math.sin(u * 4.6 + t * 7.5 + k * 0.42) * (h * 0.24)
              + Math.cos(u * 2.4 - t * 4.2 + k * 0.3) * (h * 0.08);
            if (px === 0) ctx.moveTo(x + px, wy);
            else ctx.lineTo(x + px, wy);
          }
          ctx.stroke();
        }

        // Luminous floating cobalt cinema sphere
        const ox = x + w * (0.26 + t * 0.48);
        const oy = y + h * (0.52 + Math.sin(t * 6.28) * 0.12);
        const or = Math.min(w, h) * (isBig ? 0.27 : 0.28);

        const glow = ctx.createRadialGradient(ox, oy, 1, ox, oy, or * 2.35);
        glow.addColorStop(0, accent);
        glow.addColorStop(0.45, 'rgba(37,99,235,0.28)');
        glow.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = glow;
        ctx.beginPath(); ctx.arc(ox, oy, or * 2.35, 0, Math.PI * 2); ctx.fill();

        const orb = ctx.createRadialGradient(ox - or * 0.32, oy - or * 0.32, 1, ox, oy, or);
        orb.addColorStop(0, '#ffffff');
        orb.addColorStop(0.28, '#93c5fd');
        orb.addColorStop(0.70, accent);
        orb.addColorStop(1, '#081d4f');
        ctx.fillStyle = orb;
        ctx.beginPath(); ctx.arc(ox, oy, or, 0, Math.PI * 2); ctx.fill();

        if (isBig) {
          ctx.font = '700 8.5px ui-monospace, SFMono-Regular, Menlo, monospace';
          ctx.fillStyle = 'rgba(226,232,240,0.72)';
          ctx.textBaseline = 'top';
          ctx.textAlign = 'left';
          const frameIdx = Math.max(1, Math.min(60, Math.round(t * 60)));
          ctx.fillText('FRAME #' + String(frameIdx).padStart(2, '0') + ' / 060', x + 10, y + 8);
          ctx.textAlign = 'right';
          ctx.fillText('24 FPS', x + w - 10, y + 8);
        }

        ctx.restore();
      }

      const spT = new FORMA.Spring(0.18, { stiffness: 190, damping: 21 });
      function setPtr(e) {
        const r = cv.getBoundingClientRect();
        const cx = ((e.clientX - r.left) / r.width) * W;
        spT.set(FORMA.clamp((cx - (stripX + innerPad)) / (stripW - innerPad * 2), 0.04, 0.96));
      }
      wrap.addEventListener('pointermove', (e) => { idle.markInput(); setPtr(e); });
      wrap.addEventListener('pointerdown', (e) => { idle.markInput(); setPtr(e); });

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          const phase = (elapsed * 0.34) % 2;
          const tri = phase <= 1 ? phase : 2 - phase;
          const eased = tri * tri * (3 - 2 * tri);
          spT.set(0.08 + eased * 0.84);
        }
        const t = FORMA.clamp(spT.step(dt), 0.04, 0.96);
        const tiltDeg = FORMA.clamp(spT.velocity * 5.2, -7.5, 7.5);
        const accent = String(FORMA.params.accent || '#0a7aff');
        const zoom = Number(FORMA.params.loupeZoom) || 1;
        const dark = FORMA.theme === 'dark';

        ctx.clearRect(0, 0, W, H);

        // Filmstrip outer shadow + chassis
        ctx.save();
        ctx.shadowColor = dark ? 'rgba(0,0,0,0.62)' : 'rgba(15,23,42,0.16)';
        ctx.shadowBlur = 28;
        ctx.shadowOffsetY = 12;
        ctx.fillStyle = '#090c14';
        ctx.beginPath();
        ctx.roundRect(stripX, stripY, stripW, stripH, 14);
        ctx.fill();
        ctx.restore();

        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.14)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(stripX + 0.5, stripY + 0.5, stripW - 1, stripH - 1, 14);
        ctx.stroke();

        // 8 crisp dark thumbnail cells
        const count = 8, gap = 4;
        const innerW = stripW - innerPad * 2;
        const cellW = (innerW - gap * (count - 1)) / count;
        const cellH = stripH - innerPad * 2;
        const activeIdx = Math.min(count - 1, Math.floor(t * count));

        for (let i = 0; i < count; i++) {
          const fx = stripX + innerPad + i * (cellW + gap);
          const fy = stripY + innerPad;
          drawCinemaScene(fx, fy, cellW, cellH, (i + 0.5) / count, accent, false);
          if (i === activeIdx) {
            ctx.strokeStyle = accent;
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.roundRect(fx, fy, cellW, cellH, 6);
            ctx.stroke();
          }
        }

        // Playhead needle + luminous top dot
        const headX = stripX + innerPad + t * innerW;
        ctx.save();
        ctx.shadowColor = accent;
        ctx.shadowBlur = 10;
        ctx.strokeStyle = accent;
        ctx.lineWidth = 2.1;
        ctx.beginPath();
        ctx.moveTo(headX, stripY - 11);
        ctx.lineTo(headX, stripY + stripH + 8);
        ctx.stroke();
        ctx.fillStyle = accent;
        ctx.beginPath(); ctx.arc(headX, stripY - 11, 4.2, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.6;
        ctx.stroke();
        ctx.restore();

        // Velocity-tilted floating cinema preview loupe card
        const cardW = 212, cardH = 158;
        const cx = FORMA.clamp(headX, stripX + cardW * 0.5 - 6, stripX + stripW - cardW * 0.5 + 6);
        const anchorY = stripY - 22;

        ctx.save();
        ctx.translate(cx, anchorY);
        ctx.rotate((tiltDeg * Math.PI) / 180);
        ctx.scale(zoom, zoom);

        // Soft floating elevation shadow
        ctx.save();
        ctx.shadowColor = dark ? 'rgba(0,0,0,0.65)' : 'rgba(15,23,42,0.16)';
        ctx.shadowBlur = 34;
        ctx.shadowOffsetY = 14;
        ctx.fillStyle = dark ? '#161b26' : '#ffffff';
        ctx.beginPath();
        ctx.roundRect(-cardW / 2, -cardH, cardW, cardH, 18);
        ctx.fill();
        ctx.restore();

        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.07)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(-cardW / 2 + 0.5, -cardH + 0.5, cardW - 1, cardH - 1, 18);
        ctx.stroke();

        // Loupe cinema viewport
        drawCinemaScene(-cardW / 2 + 9, -cardH + 9, cardW - 18, 110, t, accent, true);

        // Footer bar: blue status dot + SMPTE timecode + mini blue EQ bars
        const fy = -22;
        ctx.fillStyle = accent;
        ctx.beginPath(); ctx.arc(-cardW / 2 + 16, fy, 3.2, 0, Math.PI * 2); ctx.fill();

        const totalFrames = Math.round(t * 168);
        const ff = totalFrames % 24;
        const ss = Math.floor(totalFrames / 24);
        const mm = Math.floor(ss / 60);
        const tcText = String(mm).padStart(2, '0') + ':' + String(ss % 60).padStart(2, '0') + ':' + String(ff).padStart(2, '0');
        ctx.font = '700 11px ui-monospace, SFMono-Regular, Menlo, monospace';
        ctx.fillStyle = dark ? '#f8fafc' : '#0f172a';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(tcText, -cardW / 2 + 25, fy + 0.5);

        // Subtle mini waveform icon on footer right
        for (let b = 0; b < 7; b++) {
          const bh = 4 + Math.abs(Math.sin(t * 16 + b * 0.9)) * 9;
          ctx.fillStyle = b < 4 ? accent : (dark ? 'rgba(148,163,184,0.3)' : 'rgba(148,163,184,0.45)');
          ctx.beginPath();
          ctx.roundRect(cardW / 2 - 36 + b * 3.8, fy - bh / 2, 2.2, bh, 1.1);
          ctx.fill();
        }

        ctx.restore();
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
        <div class="vn-brand mono">DN-01 · ANISOTROPIC DECK</div>
        <div class="vn-well">
          <div class="vn-platter" id="vn-platter">
            <canvas id="vn-cv" width="256" height="256"></canvas>
          </div>
        </div>
        <div class="vn-arm-base">
          <div class="vn-arm" id="vn-arm">
            <div class="vn-cw"></div>
            <div class="vn-head"><i></i></div>
          </div>
        </div>
        <div class="vn-oled" id="vn-oled">
          <span class="vn-q mono"><i></i>QUARTZ</span>
          <div class="vn-read-row mono">
            <span class="vn-read" id="vn-read">33.3</span>
            <span class="vn-unit">RPM</span>
          </div>
        </div>
      </div>
    `,
    css: `
      [data-theme="dark"] { background: #050608; }
      .vn-deck {
        position: relative;
        width: 438px;
        height: 320px;
        border-radius: 26px;
        background: linear-gradient(160deg, #151821 0%, #0a0c12 100%);
        border: 1px solid rgba(255,255,255,0.085);
        box-shadow: 0 30px 72px rgba(0,0,0,0.76), inset 0 1px 0 rgba(255,255,255,0.08);
        touch-action: none;
        user-select: none;
      }
      [data-theme="light"] .vn-deck {
        background: linear-gradient(160deg, #f8fafc 0%, #e2e8f0 100%);
        border-color: rgba(15,23,42,0.1);
        box-shadow: 0 20px 48px rgba(15,23,42,0.14);
      }
      .vn-brand {
        position: absolute;
        left: 22px;
        top: 16px;
        font-size: 8.5px;
        font-weight: 700;
        letter-spacing: 0.14em;
        color: rgba(148,163,184,0.48);
        pointer-events: none;
      }
      .vn-well {
        position: absolute;
        left: 42px;
        top: 38px;
        width: 264px;
        height: 264px;
        border-radius: 50%;
        background: radial-gradient(circle, #040508 64%, #0d1018 100%);
        border: 1px solid rgba(255,255,255,0.07);
        display: grid;
        place-items: center;
        box-shadow: inset 0 6px 18px rgba(0,0,0,0.85);
      }
      .vn-platter {
        width: 256px;
        height: 256px;
        border-radius: 50%;
        cursor: grab;
        touch-action: none;
      }
      .vn-platter:active { cursor: grabbing; }
      #vn-cv { width: 256px; height: 256px; border-radius: 50%; display: block; }
      .vn-arm-base {
        position: absolute;
        right: 36px;
        top: 42px;
        width: 38px;
        height: 38px;
        border-radius: 50%;
        background: radial-gradient(circle at 35% 30%, #4b5563, #171b24 72%);
        border: 1.5px solid rgba(255,255,255,0.16);
        box-shadow: 0 10px 22px rgba(0,0,0,0.65);
        z-index: 3;
        pointer-events: none;
      }
      .vn-arm {
        position: absolute;
        left: 17px;
        top: 17px;
        width: 4px;
        height: 162px;
        background: linear-gradient(90deg, #64748b, #f8fafc 48%, #475569);
        border-radius: 4px;
        transform-origin: 2px 0;
        box-shadow: 0 10px 18px rgba(0,0,0,0.6);
      }
      .vn-cw {
        position: absolute;
        left: -5.5px;
        top: -20px;
        width: 15px;
        height: 17px;
        border-radius: 4px;
        background: linear-gradient(90deg, #2a3342, #94a3b8 50%, #1c222d);
        border: 1px solid rgba(255,255,255,0.18);
      }
      .vn-head {
        position: absolute;
        left: -6px;
        bottom: -10px;
        width: 16px;
        height: 28px;
        border-radius: 4px;
        background: linear-gradient(180deg, #2b3140, #0f1218);
        border: 1px solid rgba(255,255,255,0.28);
        transform: rotate(24deg);
      }
      .vn-head i {
        position: absolute;
        left: 50%;
        bottom: 4px;
        transform: translateX(-50%);
        width: 4.5px;
        height: 4.5px;
        border-radius: 50%;
        background: var(--accent);
        box-shadow: 0 0 10px var(--accent);
      }
      .vn-oled {
        position: absolute;
        right: 22px;
        bottom: 20px;
        width: 102px;
        padding: 8px 10px 8px;
        border-radius: 12px;
        background: #06080d;
        border: 1px solid rgba(255,255,255,0.09);
        box-shadow: inset 0 2px 8px rgba(0,0,0,0.8);
        cursor: pointer;
      }
      [data-theme="light"] .vn-oled {
        background: #0f172a;
        border-color: rgba(15,23,42,0.16);
      }
      .vn-q {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        font-size: 7.5px;
        font-weight: 700;
        letter-spacing: 0.12em;
        color: rgba(148,163,184,0.68);
      }
      .vn-q i {
        width: 4.5px;
        height: 4.5px;
        border-radius: 50%;
        background: var(--accent);
        box-shadow: 0 0 7px var(--accent);
      }
      .vn-read-row {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        margin-top: 4px;
      }
      .vn-read {
        font-size: 16px;
        font-weight: 700;
        color: #f8fafc;
        letter-spacing: -0.02em;
      }
      .vn-unit {
        font-size: 7.5px;
        font-weight: 700;
        color: rgba(148,163,184,0.55);
      }
    `,
    js: `
      const deck = document.getElementById('vn-deck');
      const platter = document.getElementById('vn-platter');
      const cv = document.getElementById('vn-cv');
      const ctx = cv.getContext('2d');
      const arm = document.getElementById('vn-arm');
      const read = document.getElementById('vn-read');
      const oled = document.getElementById('vn-oled');
      const idle = FORMA.createIdleController(deck, 2600);

      const S = 256, C = S / 2;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = S * dpr; cv.height = S * dpr;
      ctx.scale(dpr, dpr);

      let playing = true;
      let baseRpm = Number(FORMA.params.rpm) || 33;
      const spArm = new FORMA.Spring(27, { stiffness: 120, damping: 18 });
      let angle = 0.4;
      let angVel = 3.49; // rad/s (~33.3 RPM)
      let scratching = false, lastPtrAng = 0, scratchVel = 0, moved = false;

      function ptrAngle(e) {
        const r = platter.getBoundingClientRect();
        return Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2));
      }

      deck.addEventListener('pointerdown', (e) => {
        if (e.target.closest('#vn-oled')) return;
        idle.markInput();
        scratching = true;
        moved = false;
        lastPtrAng = ptrAngle(e);
        scratchVel = 0;
        deck.setPointerCapture(e.pointerId);
      });
      deck.addEventListener('pointermove', (e) => {
        if (!scratching) return;
        idle.markInput();
        const a = ptrAngle(e);
        let da = a - lastPtrAng;
        if (da > Math.PI) da -= Math.PI * 2;
        if (da < -Math.PI) da += Math.PI * 2;
        if (Math.abs(da) > 0.006) moved = true;
        lastPtrAng = a;
        angle += da * 1.45;
        scratchVel = FORMA.clamp(da * 72, -32, 32);
      });
      window.addEventListener('pointerup', () => {
        if (scratching) {
          if (!moved) {
            playing = !playing;
            spArm.set(playing ? 24 : 5);
          } else {
            angVel = scratchVel;
          }
        }
        scratching = false;
      });
      oled.addEventListener('click', () => {
        idle.markInput();
        playing = !playing;
        spArm.set(playing ? 24 : 5);
      });

      FORMA.onUpdate(({ reason, params }) => {
        if (reason === 'params' || reason === 'reset') {
          baseRpm = Number(params.rpm) || 33;
        }
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const pitch = Number(FORMA.params.pitch) || 0;
        const targetRpm = playing ? (baseRpm === 45 ? 45 : 33.3) * (1 + pitch / 100) : 0;
        // Subtle idle quartz/wow micro-modulation
        const idleWow = idle.idle && playing ? Math.sin(elapsed * 1.6) * 3.8 : 0;
        const targetVel = ((targetRpm + idleWow) / 60) * Math.PI * 2;

        if (scratching) {
          angVel += (scratchVel - angVel) * Math.min(1, dt * 22);
          scratchVel *= Math.pow(0.05, dt);
        } else {
          angVel += (targetVel - angVel) * Math.min(1, dt * 4.5);
          angle += angVel * dt;
        }

        const displayRpm = (angVel / (Math.PI * 2)) * 60;
        read.textContent = Math.abs(displayRpm) < 0.05 ? '0.0' : displayRpm.toFixed(1);
        const armDeg = spArm.step(dt) + (playing ? Math.sin(elapsed * 1.1) * 0.45 : 0);
        arm.style.transform = 'rotate(' + armDeg.toFixed(2) + 'deg)';

        const accent = String(FORMA.params.accent || '#3b9eff');
        ctx.clearRect(0, 0, S, S);

        // Outer dark platter rim + strobe dots
        ctx.save();
        ctx.translate(C, C);
        ctx.rotate(angle);
        ctx.fillStyle = '#090b11';
        ctx.beginPath(); ctx.arc(0, 0, 125, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(226,232,240,0.22)';
        for (let d = 0; d < 48; d++) {
          const da = (d * Math.PI * 2) / 48;
          ctx.beginPath();
          ctx.arc(Math.cos(da) * 121.5, Math.sin(da) * 121.5, d % 4 === 0 ? 1.35 : 0.75, 0, Math.PI * 2);
          ctx.fill();
        }

        // Vinyl disc body & fine concentric microgrooves
        ctx.fillStyle = '#0c0f15';
        ctx.beginPath(); ctx.arc(0, 0, 117, 0, Math.PI * 2); ctx.fill();
        for (let r = 42; r <= 114; r += 2.35) {
          ctx.strokeStyle = (Math.round(r) % 9 === 0) ? 'rgba(255,255,255,0.085)' : 'rgba(255,255,255,0.032)';
          ctx.lineWidth = 0.85;
          ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke();
        }

        // Crisp studio porcelain-white circular center record label
        const lg = ctx.createRadialGradient(-8, -8, 2, 0, 0, 38);
        lg.addColorStop(0, '#ffffff');
        lg.addColorStop(0.75, '#eef3f9');
        lg.addColorStop(1, '#cbd5e1');
        ctx.fillStyle = lg;
        ctx.beginPath(); ctx.arc(0, 0, 36, 0, Math.PI * 2); ctx.fill();

        ctx.strokeStyle = 'rgba(15,23,42,0.14)';
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.arc(0, 0, 31, 0, Math.PI * 2); ctx.stroke();

        // Minimalist record typography on white label
        ctx.fillStyle = '#0f172a';
        ctx.font = '800 6.5px ui-monospace, SFMono-Regular, Menlo, monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SIDE A', 0, -17);
        ctx.fillStyle = 'rgba(15,23,42,0.52)';
        ctx.font = '700 5.5px ui-monospace, SFMono-Regular, Menlo, monospace';
        ctx.fillText(baseRpm === 45 ? '45 RPM' : '33.3 RPM', 0, 18);

        // Accent dot marker on label so spin speed reads instantaneously
        ctx.fillStyle = accent;
        ctx.beginPath(); ctx.arc(17, -4, 3.2, 0, Math.PI * 2); ctx.fill();

        // Machined steel spindle
        ctx.fillStyle = '#e2e8f0';
        ctx.beginPath(); ctx.arc(0, 0, 5.2, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#0f172a';
        ctx.beginPath(); ctx.arc(0, 0, 2.0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();

        // Stationary anisotropic brushed-vinyl dual specular sheen
        ctx.save();
        ctx.beginPath(); ctx.arc(C, C, 117, 0, Math.PI * 2); ctx.clip();
        ctx.beginPath(); ctx.arc(C, C, 37, 0, Math.PI * 2);
        const sh1 = ctx.createConicGradient(-0.85, C, C);
        sh1.addColorStop(0, 'rgba(255,255,255,0)');
        sh1.addColorStop(0.08, 'rgba(255,255,255,0.22)');
        sh1.addColorStop(0.16, 'rgba(255,255,255,0)');
        sh1.addColorStop(0.50, 'rgba(255,255,255,0)');
        sh1.addColorStop(0.58, 'rgba(255,255,255,0.20)');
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
      { key: 'snapRadius', labelZh: '吸附半径', labelEn: 'Snap Radius', type: 'range', defaultValue: 22, min: 6, max: 36, step: 2, unit: 'px' },
      { key: 'accent', labelZh: '磁吸线色', labelEn: 'Snap Line', type: 'color', defaultValue: '#0a7aff' },
    ],
    html: `
      <div class="dt-shell" id="dt-shell">
        <div class="dt-pill mono" id="dt-pill"><i></i>SNAP · 03.00s</div>
        <div class="dt-card" id="dt-card">
          <div class="dt-head">
            <span class="dt-title mono">TIMELINE · DUAL TRACK</span>
            <span class="dt-mag mono" id="dt-mag"><i></i>MAGNET ON</span>
          </div>
          <div class="dt-board" id="dt-board">
            <div class="dt-ruler mono">
              <span>00.00s</span><span>01.00s</span><span>02.00s</span><span>03.00s</span><span>04.00s</span><span>05.00s</span><span>06.00s</span><span>07.00s</span>
            </div>
            <div class="dt-grid"></div>
            <div class="dt-track">
              <span class="dt-tag v1 mono">V1</span>
              <div class="dt-lane" id="dt-v1">
                <div class="dt-clip video" id="dt-dclip" style="width:146px;">
                  <span class="dt-clbl mono">V1 · MOTION_CLIP</span>
                  <svg class="dt-vcurve" viewBox="0 0 132 28" fill="none">
                    <path d="M4 22 C 32 22, 42 6, 70 11 C 94 15, 108 5, 128 9" stroke="rgba(147,197,253,0.75)" stroke-width="1.5" stroke-linecap="round"/>
                    <circle cx="4" cy="22" r="2.2" fill="#60a5fa"/>
                    <circle cx="70" cy="11" r="2.2" fill="#ffffff"/>
                    <circle cx="128" cy="9" r="2.2" fill="#60a5fa"/>
                  </svg>
                </div>
              </div>
            </div>
            <div class="dt-track">
              <span class="dt-tag a1 mono">A1</span>
              <div class="dt-lane">
                <div class="dt-clip ghost" style="left:6px;width:168px;">
                  <span class="dt-glbl mono">A1 · ROOM_TONE.WAV</span>
                </div>
                <div class="dt-clip audio" id="dt-aclip" style="left:178px;width:188px;">
                  <span class="dt-albl mono">A1 · STUDIO_BEAT_04.WAV</span>
                  <canvas id="dt-w1" width="172" height="32"></canvas>
                </div>
              </div>
            </div>
            <div class="dt-snapline" id="dt-snap"><i></i></div>
          </div>
        </div>
      </div>
    `,
    css: `
      [data-theme="light"] { background: #f8f9fb; }
      .dt-shell {
        position: relative;
        padding-top: 34px;
        user-select: none;
        touch-action: none;
      }
      .dt-pill {
        position: absolute;
        top: 0;
        left: 50%;
        transform: translateX(-50%) translateY(6px) scale(0.94);
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 5px 12px;
        border-radius: 99px;
        background: #0f172a;
        color: #f8fafc;
        font-size: 9.5px;
        font-weight: 700;
        letter-spacing: 0.08em;
        box-shadow: 0 10px 24px rgba(15,23,42,0.22);
        opacity: 0;
        pointer-events: none;
        transition: opacity 180ms ease, transform 220ms cubic-bezier(0.34,1.5,0.64,1);
      }
      .dt-pill.on {
        opacity: 1;
        transform: translateX(-50%) translateY(0) scale(1);
      }
      .dt-pill i {
        width: 5.5px;
        height: 5.5px;
        border-radius: 50%;
        background: #38bdf8;
        box-shadow: 0 0 8px #38bdf8;
      }
      .dt-card {
        width: 498px;
        background: #ffffff;
        border: 1px solid rgba(15,23,42,0.065);
        border-radius: 24px;
        padding: 16px 18px 18px;
        box-shadow: 0 24px 58px rgba(15,23,42,0.085), 0 3px 10px rgba(15,23,42,0.035);
      }
      [data-theme="dark"] .dt-card {
        background: #131620;
        border-color: rgba(255,255,255,0.09);
        box-shadow: 0 24px 58px rgba(0,0,0,0.58);
      }
      .dt-head {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 12px;
      }
      .dt-title {
        font-size: 9.5px;
        font-weight: 700;
        letter-spacing: 0.1em;
        color: #64748b;
      }
      .dt-mag {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-size: 9px;
        font-weight: 800;
        letter-spacing: 0.06em;
        padding: 4px 10px;
        border-radius: 99px;
        background: color-mix(in srgb, var(--accent) 11%, transparent);
        color: var(--accent);
      }
      .dt-mag i {
        width: 5px;
        height: 5px;
        border-radius: 50%;
        background: var(--accent);
      }
      .dt-board {
        position: relative;
        display: flex;
        flex-direction: column;
        gap: 10px;
        padding: 28px 10px 10px;
        border-radius: 16px;
        background: #fafbfd;
        border: 1px solid rgba(15,23,42,0.055);
        cursor: ew-resize;
        touch-action: none;
      }
      [data-theme="dark"] .dt-board {
        background: #0b0e15;
        border-color: rgba(255,255,255,0.07);
      }
      .dt-ruler {
        position: absolute;
        left: 48px;
        right: 12px;
        top: 8px;
        display: flex;
        justify-content: space-between;
        font-size: 8px;
        font-weight: 700;
        color: #94a3b8;
        pointer-events: none;
      }
      .dt-grid {
        position: absolute;
        left: 48px;
        right: 12px;
        top: 24px;
        bottom: 8px;
        background-image: repeating-linear-gradient(
          90deg,
          rgba(148,163,184,0.14) 0 1px,
          transparent 1px 57px
        );
        pointer-events: none;
      }
      .dt-track {
        position: relative;
        display: flex;
        align-items: center;
        gap: 10px;
        z-index: 2;
      }
      .dt-tag {
        width: 28px;
        height: 22px;
        border-radius: 6px;
        display: grid;
        place-items: center;
        font-size: 9px;
        font-weight: 800;
        flex-shrink: 0;
      }
      .dt-tag.v1 {
        background: #0f172a;
        color: #ffffff;
      }
      .dt-tag.a1 {
        background: #f1f5f9;
        color: #475569;
        border: 1px solid rgba(15,23,42,0.08);
      }
      [data-theme="dark"] .dt-tag.a1 {
        background: rgba(255,255,255,0.08);
        color: #cbd5e1;
      }
      .dt-lane {
        position: relative;
        flex: 1;
        height: 76px;
        border-radius: 11px;
        background: rgba(15,23,42,0.022);
        border: 1px solid rgba(15,23,42,0.045);
        overflow: hidden;
      }
      [data-theme="dark"] .dt-lane {
        background: rgba(255,255,255,0.03);
        border-color: rgba(255,255,255,0.05);
      }
      .dt-clip {
        position: absolute;
        top: 6px;
        height: 62px;
        border-radius: 11px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        padding: 7px 10px 6px;
      }
      .dt-clip.video {
        background: linear-gradient(155deg, #1b2232 0%, #0b0f18 100%);
        border: 1px solid rgba(255,255,255,0.16);
        box-shadow: 0 10px 22px rgba(15,23,42,0.22);
        cursor: grab;
      }
      .dt-clip.video:active { cursor: grabbing; }
      .dt-clbl {
        font-size: 8.5px;
        font-weight: 700;
        letter-spacing: 0.05em;
        color: rgba(248,250,252,0.88);
      }
      .dt-vcurve { width: 100%; height: 28px; display: block; }
      .dt-clip.ghost {
        background: rgba(148,163,184,0.08);
        border: 1px dashed rgba(148,163,184,0.32);
      }
      .dt-glbl {
        font-size: 8px;
        font-weight: 700;
        color: rgba(100,116,139,0.52);
      }
      .dt-clip.audio {
        background: linear-gradient(180deg, #eff6ff 0%, #e0eeff 100%);
        border: 1.4px solid color-mix(in srgb, var(--accent) 42%, transparent);
        padding: 6px 8px 4px;
      }
      [data-theme="dark"] .dt-clip.audio {
        background: linear-gradient(180deg, rgba(14,165,233,0.18), rgba(37,99,235,0.12));
        border-color: rgba(56,189,248,0.34);
      }
      .dt-albl {
        font-size: 8px;
        font-weight: 700;
        color: var(--accent);
      }
      #dt-w1 { width: 172px; height: 32px; display: block; }
      .dt-snapline {
        position: absolute;
        top: 20px;
        bottom: 6px;
        width: 2px;
        background: var(--accent);
        box-shadow: 0 0 14px color-mix(in srgb, var(--accent) 75%, transparent);
        opacity: 0;
        pointer-events: none;
        transition: opacity 130ms ease;
        z-index: 6;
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
    `,
    js: `
      const board = document.getElementById('dt-board');
      const v1 = document.getElementById('dt-v1');
      const dclip = document.getElementById('dt-dclip');
      const snapLine = document.getElementById('dt-snap');
      const pill = document.getElementById('dt-pill');
      const idle = FORMA.createIdleController(board, 2500);

      const wCv = document.getElementById('dt-w1');
      const wCtx = wCv.getContext('2d');
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      wCv.width = 172 * dpr; wCv.height = 32 * dpr; wCtx.scale(dpr, dpr);

      function renderWave(accent) {
        wCtx.clearRect(0, 0, 172, 32);
        wCtx.fillStyle = accent;
        const bars = 48;
        for (let i = 0; i < bars; i++) {
          const env = Math.sin((i / bars) * Math.PI);
          const h = 4 + Math.abs(Math.sin(i * 0.55 + 0.7) * Math.cos(i * 0.23 - 0.4)) * 22 * (0.45 + 0.55 * env);
          wCtx.globalAlpha = 0.45 + (h / 26) * 0.5;
          wCtx.beginPath();
          wCtx.roundRect(i * 3.55, 16 - h / 2, 2.0, h, 1);
          wCtx.fill();
        }
      }
      renderWave(String(FORMA.params.accent || '#0a7aff'));

      // Primary magnetic cut point at 03.00s (x = 178) & secondary at 01.00s (x = 64)
      const cutX = 178;
      const stops = [cutX - 146, cutX]; // right edge aligns to cut, or left edge aligns to cut
      const spX = new FORMA.Spring(cutX - 146, { stiffness: 280, damping: 25 });
      let dragging = false, offX = 73;

      board.addEventListener('pointerdown', (e) => {
        dragging = true;
        idle.markInput();
        const r = v1.getBoundingClientRect();
        const clickX = e.clientX - r.left;
        if (clickX >= spX.value && clickX <= spX.value + 146) {
          offX = clickX - spX.value;
        } else {
          offX = 73;
          const rad = Number(FORMA.params.snapRadius) || 22;
          const raw = FORMA.clamp(clickX - offX, 6, r.width - 152);
          spX.set(FORMA.magneticSnap(raw, stops, rad, 0.94));
        }
        board.setPointerCapture(e.pointerId);
      });
      board.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        idle.markInput();
        const r = v1.getBoundingClientRect();
        const rad = Number(FORMA.params.snapRadius) || 22;
        const raw = FORMA.clamp(e.clientX - r.left - offX, 6, r.width - 152);
        spX.set(FORMA.magneticSnap(raw, stops, rad, 0.94));
      });
      window.addEventListener('pointerup', () => { dragging = false; });

      FORMA.onUpdate(({ reason, params }) => {
        if (reason === 'params' || reason === 'reset') {
          renderWave(String(params.accent || '#0a7aff'));
        }
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const rad = Number(FORMA.params.snapRadius) || 22;
        if (idle.idle) {
          const raw = 122 + Math.sin(elapsed * 1.15) * 96;
          spX.set(FORMA.magneticSnap(raw, stops, rad, 0.92));
        }
        const x = spX.step(dt);
        dclip.style.left = x.toFixed(1) + 'px';

        const alignedRight = Math.abs((x + 146) - cutX) < 3.5;
        const alignedLeft = Math.abs(x - cutX) < 3.5;
        const snapped = alignedRight || alignedLeft;
        const laneOffset = 48;
        if (snapped) {
          snapLine.style.left = (laneOffset + cutX) + 'px';
          snapLine.style.opacity = '1';
          pill.classList.add('on');
        } else {
          snapLine.style.opacity = '0';
          pill.classList.remove('on');
        }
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
          <span class="eq-title mono">EQ-7 · MASTERING CONSOLE</span>
          <span class="eq-mode mono" id="eq-mode">WARM SUB</span>
        </div>
        <canvas id="eq-cv" width="426" height="114"></canvas>
        <div class="eq-faders" id="eq-faders"></div>
      </div>
    `,
    css: `
      [data-theme="dark"] { background: #050608; }
      .eq-card {
        width: 462px;
        background: linear-gradient(180deg, #11151e 0%, #080a10 100%);
        border: 1px solid rgba(255,255,255,0.085);
        border-radius: 22px;
        padding: 15px 18px 16px;
        box-shadow: 0 28px 68px rgba(0,0,0,0.74), inset 0 1px 0 rgba(255,255,255,0.08);
        user-select: none;
        touch-action: none;
      }
      [data-theme="light"] .eq-card {
        background: #ffffff;
        border-color: rgba(15,23,42,0.08);
        box-shadow: 0 18px 44px rgba(15,23,42,0.1);
      }
      .eq-head {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 10px;
      }
      .eq-title {
        font-size: 8.5px;
        font-weight: 700;
        letter-spacing: 0.14em;
        color: rgba(148,163,184,0.68);
      }
      .eq-mode {
        font-size: 8.5px;
        font-weight: 700;
        letter-spacing: 0.1em;
        color: var(--accent);
      }
      #eq-cv {
        width: 426px;
        height: 114px;
        border-radius: 13px;
        display: block;
        background: radial-gradient(circle at 50% 0%, #0f182a 0%, #06080d 84%);
        border: 1px solid rgba(255,255,255,0.075);
        cursor: crosshair;
      }
      [data-theme="light"] #eq-cv { background: #f1f5f9; border-color: rgba(15,23,42,0.07); }
      .eq-faders {
        display: grid;
        grid-template-columns: repeat(7, 1fr);
        gap: 6px;
        margin-top: 14px;
      }
      .eq-col { display: flex; flex-direction: column; align-items: center; gap: 8px; }
      .eq-slot {
        position: relative;
        width: 34px;
        height: 132px;
        border-radius: 10px;
        background: rgba(255,255,255,0.015);
        cursor: ns-resize;
        touch-action: none;
      }
      .eq-slot::before {
        content: "";
        position: absolute;
        left: 50%;
        top: 6px;
        bottom: 6px;
        width: 3px;
        background: rgba(148,163,184,0.16);
        transform: translateX(-50%);
        border-radius: 99px;
      }
      .eq-slot::after {
        content: "";
        position: absolute;
        left: 2px;
        right: 2px;
        top: 10px;
        bottom: 10px;
        background-image: repeating-linear-gradient(
          180deg,
          rgba(148,163,184,0.22) 0 1px,
          transparent 1px 11px
        );
        mask-image: linear-gradient(90deg, #000 0 5px, transparent 5px calc(100% - 5px), #000 calc(100% - 5px));
        -webkit-mask-image: linear-gradient(90deg, #000 0 5px, transparent 5px calc(100% - 5px), #000 calc(100% - 5px));
        pointer-events: none;
      }
      .eq-bar {
        position: absolute;
        left: 50%;
        bottom: 6px;
        width: 3px;
        background: linear-gradient(180deg, var(--accent), color-mix(in srgb, var(--accent) 45%, #1d4ed8));
        transform: translateX(-50%);
        border-radius: 99px;
        box-shadow: 0 0 10px color-mix(in srgb, var(--accent) 62%, transparent);
        pointer-events: none;
      }
      .eq-cap {
        position: absolute;
        left: 50%;
        width: 24px;
        height: 11px;
        border-radius: 3.5px;
        background: linear-gradient(180deg, #2d3546 0%, #151923 100%);
        border: 1px solid rgba(255,255,255,0.22);
        transform: translate(-50%, -50%);
        box-shadow: 0 4px 10px rgba(0,0,0,0.65);
        display: grid;
        place-items: center;
        pointer-events: none;
      }
      [data-theme="light"] .eq-cap {
        background: linear-gradient(180deg, #ffffff, #cbd5e1);
        border-color: rgba(15,23,42,0.2);
      }
      .eq-cap::after {
        content: "";
        width: 14px;
        height: 1.5px;
        border-radius: 2px;
        background: var(--accent);
        box-shadow: 0 0 6px var(--accent);
      }
      .eq-hz {
        font-size: 8px;
        font-weight: 700;
        color: rgba(148,163,184,0.58);
        letter-spacing: 0.03em;
      }
    `,
    js: `
      const card = document.getElementById('eq-card');
      const cv = document.getElementById('eq-cv');
      const ctx = cv.getContext('2d');
      const fadersEl = document.getElementById('eq-faders');
      const modeEl = document.getElementById('eq-mode');
      const idle = FORMA.createIdleController(card, 2600);

      const W = 426, H = 114;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.scale(dpr, dpr);

      const labels = ['60Hz', '150Hz', '400Hz', '1kHz', '2.5kHz', '6kHz', '16kHz'];
      const presets = [
        { name: 'WARM SUB',    vals: [0.76, 0.68, 0.46, 0.42, 0.56, 0.72, 0.64] },
        { name: 'VOCAL AIR',   vals: [0.38, 0.46, 0.58, 0.70, 0.78, 0.74, 0.66] },
        { name: 'STUDIO FLAT', vals: [0.52, 0.50, 0.48, 0.52, 0.54, 0.50, 0.48] },
        { name: 'PUNCH CLUB',  vals: [0.82, 0.66, 0.34, 0.48, 0.68, 0.80, 0.62] },
      ];
      let pIdx = 0;

      const bands = labels.map((hz, i) => {
        const col = document.createElement('div');
        col.className = 'eq-col';
        col.innerHTML = '<div class="eq-slot"><div class="eq-bar"></div><div class="eq-cap"></div></div><span class="eq-hz mono">' + hz + '</span>';
        fadersEl.appendChild(col);
        const slot = col.children[0], bar = slot.children[0], cap = slot.children[1];
        const sp = new FORMA.Spring(presets[0].vals[i], { stiffness: 210, damping: 22 });
        return { sp, slot, bar, cap };
      });

      let dragging = false;
      function paintAt(e) {
        const fr = fadersEl.getBoundingClientRect();
        const cr = cv.getBoundingClientRect();
        const inCurve = e.clientY <= cr.bottom + 8;
        const rx = inCurve ? (e.clientX - cr.left) / cr.width : (e.clientX - fr.left) / fr.width;
        const ry = inCurve
          ? 1 - FORMA.clamp((e.clientY - cr.top) / cr.height, 0.14, 0.88)
          : 1 - FORMA.clamp((e.clientY - fr.top) / Math.max(1, fr.height), 0.14, 0.88);
        const idx = FORMA.clamp(Math.floor(rx * bands.length), 0, bands.length - 1);
        bands[idx].sp.set(ry);
        if (idx > 0) bands[idx - 1].sp.set(FORMA.lerp(bands[idx - 1].sp.target, ry, 0.35));
        if (idx < bands.length - 1) bands[idx + 1].sp.set(FORMA.lerp(bands[idx + 1].sp.target, ry, 0.35));
        modeEl.textContent = 'MANUAL TRIM';
      }

      card.addEventListener('pointerdown', (e) => {
        dragging = true; idle.markInput();
        card.setPointerCapture(e.pointerId);
        paintAt(e);
      });
      card.addEventListener('pointermove', (e) => {
        if (dragging) { idle.markInput(); paintAt(e); }
      });
      window.addEventListener('pointerup', () => { dragging = false; });

      let lastPreset = 0;
      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle && elapsed - lastPreset > 1.8) {
          lastPreset = elapsed;
          pIdx = (pIdx + 1) % presets.length;
          modeEl.textContent = presets[pIdx].name;
          presets[pIdx].vals.forEach((v, i) => bands[i].sp.set(v));
        }

        const vals = bands.map((b, i) => {
          const wobble = idle.idle ? Math.sin(elapsed * 2.1 + i * 0.8) * 0.035 : 0;
          const v = FORMA.clamp(b.sp.step(dt) + wobble, 0.08, 0.92);
          const pct = (1 - v) * 100;
          b.cap.style.top = pct.toFixed(1) + '%';
          b.bar.style.height = (v * 90).toFixed(1) + '%';
          return v;
        });

        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#3b9eff');
        const glow = Number(FORMA.params.glowIntensity) || 0.78;
        ctx.clearRect(0, 0, W, H);

        // Subtle horizontal +12 / 0 / -12 dB grid lines
        ctx.strokeStyle = dark ? 'rgba(148,163,184,0.09)' : 'rgba(15,23,42,0.08)';
        ctx.lineWidth = 1;
        [0.2, 0.5, 0.8].forEach((f) => {
          ctx.beginPath(); ctx.moveTo(0, H * f); ctx.lineTo(W, H * f); ctx.stroke();
        });

        // Vertical frequency lane hairlines
        const pts = vals.map((v, i) => [30 + (i * (W - 60)) / 6, (1 - v) * (H - 26) + 13]);
        ctx.setLineDash([2, 3]);
        ctx.strokeStyle = dark ? 'rgba(148,163,184,0.08)' : 'rgba(15,23,42,0.07)';
        pts.forEach(([x]) => {
          ctx.beginPath(); ctx.moveTo(x, 8); ctx.lineTo(x, H - 8); ctx.stroke();
        });
        ctx.setLineDash([]);

        // Smooth mastering EQ spline curve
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
        ctx.globalAlpha = 0.24 * glow;
        ctx.fillStyle = grad; ctx.fill();
        ctx.restore();

        ctx.strokeStyle = accent;
        ctx.lineWidth = 2.2;
        ctx.shadowColor = accent;
        ctx.shadowBlur = 14 * glow;
        ctx.stroke();
        ctx.shadowBlur = 0;

        pts.forEach(([x, y]) => {
          ctx.fillStyle = accent;
          ctx.beginPath(); ctx.arc(x, y, 4.2, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.beginPath(); ctx.arc(x, y, 2.0, 0, Math.PI * 2); ctx.fill();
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
          <svg class="pip-vec" viewBox="0 0 464 276" fill="none">
            <line id="pip-line" x1="94" y1="64" x2="370" y2="212" stroke="var(--accent)" stroke-width="1.35" stroke-dasharray="4 4" opacity="0"/>
          </svg>
          <div class="pip-slot tl" data-c="0"><span class="pip-brk"></span><span class="pip-dlbl mono">DOCK · TL</span><span class="pip-bull"><i></i></span></div>
          <div class="pip-slot tr" data-c="1"><span class="pip-brk"></span><span class="pip-dlbl mono">DOCK · TR</span><span class="pip-bull"><i></i></span></div>
          <div class="pip-slot bl" data-c="2"><span class="pip-brk"></span><span class="pip-dlbl mono">DOCK · BL</span><span class="pip-bull"><i></i></span></div>
          <div class="pip-slot br" data-c="3"><span class="pip-brk"></span><span class="pip-dlbl mono">DOCK · BR</span><span class="pip-bull"><i></i></span></div>
          <div class="pip-win" id="pip-win">
            <canvas id="pip-cv" width="148" height="88"></canvas>
            <div class="pip-top">
              <span class="pip-live mono"><i></i>LIVE</span>
              <span class="pip-res mono">1080P</span>
            </div>
          </div>
        </div>
      </div>
    `,
    css: `
      [data-theme="light"] { background: #f8f9fb; }
      .pip-stage {
        position: relative;
        width: 464px;
        border-radius: 22px;
        background: #ffffff;
        border: 1px solid rgba(15,23,42,0.065);
        box-shadow: 0 24px 58px rgba(15,23,42,0.085), 0 3px 10px rgba(15,23,42,0.035);
        overflow: hidden;
        touch-action: none;
        user-select: none;
      }
      [data-theme="dark"] .pip-stage {
        background: #141720;
        border-color: rgba(255,255,255,0.09);
        box-shadow: 0 24px 58px rgba(0,0,0,0.58);
      }
      .pip-bar {
        height: 36px;
        padding: 0 16px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        border-bottom: 1px solid rgba(15,23,42,0.05);
      }
      [data-theme="dark"] .pip-bar { border-color: rgba(255,255,255,0.06); }
      .pip-dots { display: flex; gap: 5.5px; }
      .pip-dots i { width: 6.5px; height: 6.5px; border-radius: 50%; background: #e2e8f0; }
      [data-theme="dark"] .pip-dots i { background: rgba(255,255,255,0.18); }
      .pip-cap {
        font-size: 8.5px;
        font-weight: 700;
        letter-spacing: 0.12em;
        color: #94a3b8;
      }
      .pip-stat {
        font-size: 8.5px;
        font-weight: 800;
        letter-spacing: 0.08em;
        color: var(--accent);
      }
      .pip-body {
        position: relative;
        width: 464px;
        height: 276px;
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
        width: 148px;
        height: 88px;
        border-radius: 15px;
        background: #f8fafc;
        border: 1px dashed rgba(15,23,42,0.11);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 6px;
        pointer-events: none;
        transition: background-color 200ms ease, border-color 200ms ease, box-shadow 200ms ease;
      }
      [data-theme="dark"] .pip-slot {
        background: rgba(255,255,255,0.03);
        border-color: rgba(255,255,255,0.09);
      }
      .pip-slot.tl { left: 20px; top: 20px; }
      .pip-slot.tr { right: 20px; top: 20px; }
      .pip-slot.bl { left: 20px; bottom: 20px; }
      .pip-slot.br { right: 20px; bottom: 20px; }
      .pip-slot.aim {
        background: color-mix(in srgb, var(--accent) 8%, #ffffff);
        border-color: color-mix(in srgb, var(--accent) 34%, transparent);
        box-shadow: 0 0 24px color-mix(in srgb, var(--accent) 14%, transparent);
      }
      .pip-brk {
        position: absolute;
        inset: -2px;
        border-radius: 16px;
        pointer-events: none;
        opacity: 0;
        transition: opacity 180ms ease;
        background:
          linear-gradient(to right, var(--accent) 2px, transparent 2px) 0 0 / 14px 14px no-repeat,
          linear-gradient(to bottom, var(--accent) 2px, transparent 2px) 0 0 / 14px 14px no-repeat,
          linear-gradient(to left, var(--accent) 2px, transparent 2px) 100% 0 / 14px 14px no-repeat,
          linear-gradient(to bottom, var(--accent) 2px, transparent 2px) 100% 0 / 14px 14px no-repeat,
          linear-gradient(to right, var(--accent) 2px, transparent 2px) 0 100% / 14px 14px no-repeat,
          linear-gradient(to top, var(--accent) 2px, transparent 2px) 0 100% / 14px 14px no-repeat,
          linear-gradient(to left, var(--accent) 2px, transparent 2px) 100% 100% / 14px 14px no-repeat,
          linear-gradient(to top, var(--accent) 2px, transparent 2px) 100% 100% / 14px 14px no-repeat;
      }
      .pip-slot.aim .pip-brk { opacity: 0.92; }
      [data-theme="dark"] .pip-slot.aim {
        background: color-mix(in srgb, var(--accent) 16%, #0f172a);
      }
      .pip-dlbl {
        font-size: 8.5px;
        font-weight: 700;
        letter-spacing: 0.08em;
        color: #94a3b8;
      }
      .pip-slot.aim .pip-dlbl { color: var(--accent); }
      .pip-bull {
        width: 18px;
        height: 18px;
        border-radius: 50%;
        background: color-mix(in srgb, var(--accent) 18%, transparent);
        display: grid;
        place-items: center;
        opacity: 0;
        transform: scale(0.5);
        transition: opacity 180ms ease, transform 200ms cubic-bezier(0.34,1.5,0.64,1);
      }
      .pip-bull i {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: var(--accent);
      }
      .pip-slot.aim .pip-bull { opacity: 1; transform: scale(1); }
      .pip-win {
        position: absolute;
        left: 0;
        top: 0;
        width: 148px;
        height: 88px;
        border-radius: 15px;
        overflow: hidden;
        background: #060b16;
        border: 1.5px solid rgba(255,255,255,0.88);
        box-shadow: 0 16px 34px rgba(15,23,42,0.28), 0 0 0 1px rgba(15,23,42,0.08);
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
        padding: 7px 9px;
      }
      .pip-live {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        font-size: 7.5px;
        font-weight: 800;
        color: #e2e8f0;
        letter-spacing: 0.06em;
      }
      .pip-live i {
        width: 4.5px;
        height: 4.5px;
        border-radius: 50%;
        background: #38bdf8;
        box-shadow: 0 0 6px #38bdf8;
      }
      .pip-res {
        font-size: 7.5px;
        font-weight: 700;
        color: rgba(226,232,240,0.65);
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
      cv.width = 148 * dpr; cv.height = 88 * dpr; ctx.scale(dpr, dpr);

      const names = ['TL', 'TR', 'BL', 'BR'];
      const corners = [[20, 20], [296, 20], [20, 168], [296, 168]];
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

      let dragging = false, ox = 74, oy = 44, vx = 0, vy = 0, lastX = 0, lastY = 0;
      body.addEventListener('pointerdown', (e) => {
        dragging = true; idle.markInput();
        const r = body.getBoundingClientRect();
        const lx = e.clientX - r.left, ly = e.clientY - r.top;
        if (lx >= sx.value && lx <= sx.value + 148 && ly >= sy.value && ly <= sy.value + 88) {
          ox = lx - sx.value; oy = ly - sy.value;
        } else {
          ox = 74; oy = 44;
          const nx = FORMA.clamp(lx - ox, 8, 464 - 156);
          const ny = FORMA.clamp(ly - oy, 8, 276 - 96);
          sx.set(nx); sy.set(ny);
        }
        lastX = e.clientX; lastY = e.clientY; vx = 0; vy = 0;
        body.setPointerCapture(e.pointerId);
      });
      body.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        idle.markInput();
        vx = (e.clientX - lastX) * 14;
        vy = (e.clientY - lastY) * 14;
        lastX = e.clientX; lastY = e.clientY;
        const r = body.getBoundingClientRect();
        const nx = FORMA.clamp(e.clientX - r.left - ox, 8, 464 - 156);
        const ny = FORMA.clamp(e.clientY - r.top - oy, 8, 276 - 96);
        sx.snap(nx); sy.snap(ny);
        const right = (nx + 74) > 232 ? 1 : 0;
        const bottom = (ny + 44) > 138 ? 2 : 0;
        setAim(bottom + right);
      });
      window.addEventListener('pointerup', () => {
        if (!dragging) return;
        dragging = false;
        const projX = sx.value + vx * 0.14;
        const projY = sy.value + vy * 0.14;
        const right = (projX + 74) > 232 ? 1 : 0;
        const bottom = (projY + 44) > 138 ? 2 : 0;
        sx.impulse(vx); sy.impulse(vy);
        snapCorner(bottom + right);
      });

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
          if (phaseT > 0.72 && phaseT < 1.38) {
            if (aimIdx !== nextIdx) setAim(nextIdx);
          } else if (phaseT >= 1.38) {
            phaseT = 0;
            seqIdx = (seqIdx + 1) % seq.length;
            snapCorner(seq[seqIdx]);
          }
        }

        const x = sx.step(dt), y = sy.step(dt);
        const tilt = FORMA.clamp(sx.velocity * 0.008, -7, 7);
        win.style.transform =
          'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) rotate(' + tilt.toFixed(2) + 'deg)';

        if (aimIdx >= 0 && aimIdx !== curIdx) {
          const x1 = x + 74, y1 = y + 44;
          const x2 = corners[aimIdx][0] + 74, y2 = corners[aimIdx][1] + 44;
          line.setAttribute('x1', x1.toFixed(1));
          line.setAttribute('y1', y1.toFixed(1));
          line.setAttribute('x2', x2.toFixed(1));
          line.setAttribute('y2', y2.toFixed(1));
          line.setAttribute('opacity', '0.72');
        } else {
          line.setAttribute('opacity', '0');
        }

        const accent = String(FORMA.params.accent || '#0a7aff');
        const bg = ctx.createLinearGradient(0, 0, 148, 88);
        bg.addColorStop(0, '#070b14'); bg.addColorStop(1, '#0e2042');
        ctx.fillStyle = bg; ctx.fillRect(0, 0, 148, 88);

        const oxP = 72 + Math.sin(elapsed * 1.1) * 18, oyP = 38 + Math.cos(elapsed * 0.8) * 6;
        const rg = ctx.createRadialGradient(oxP, oyP, 1, oxP, oyP, 34);
        rg.addColorStop(0, '#e0f2fe'); rg.addColorStop(0.32, accent); rg.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = rg;
        ctx.beginPath(); ctx.arc(oxP, oyP, 34, 0, Math.PI * 2); ctx.fill();

        ctx.strokeStyle = 'rgba(125,211,252,0.34)';
        ctx.lineWidth = 1.1;
        for (let w = 0; w < 2; w++) {
          ctx.beginPath();
          for (let px = 0; px <= 148; px += 4) {
            const py = 52 + w * 6 + Math.sin(px * 0.05 + elapsed * 1.8 + w * 1.2) * 9;
            if (px === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
          ctx.stroke();
        }

        ctx.fillStyle = 'rgba(224,242,254,0.9)';
        for (let i = 0; i < 13; i++) {
          const bh = 3.5 + Math.abs(Math.sin(elapsed * 4.5 + i * 0.65)) * 13;
          ctx.fillRect(46 + i * 4.4, 68 - bh / 2, 2.2, bh);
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
      { key: 'blades', labelZh: '光圈叶片数', labelEn: 'Blades', type: 'range', defaultValue: 9, min: 5, max: 11, step: 1 },
      { key: 'accent', labelZh: '对焦光色', labelEn: 'AF Accent', type: 'color', defaultValue: '#3b9eff' },
      { key: 'showHud', labelZh: '显示曝光栏', labelEn: 'Exposure HUD', type: 'toggle', defaultValue: false },
    ],
    html: `
      <div class="af-wrap" id="af-box">
        <canvas id="af-cv" width="296" height="296"></canvas>
        <div class="af-hud mono" id="af-hud">
          <span>f/1.8</span><span>1/250</span><span>ISO 100</span><span id="af-state">AF-S</span>
        </div>
      </div>
    `,
    css: `
      [data-theme="dark"] { background: #050608; }
      .af-wrap {
        position: relative;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 10px;
        cursor: ew-resize;
        touch-action: none;
        user-select: none;
      }
      #af-cv {
        width: 296px;
        height: 296px;
        display: block;
      }
      .af-hud {
        position: absolute;
        bottom: -24px;
        display: flex;
        gap: 12px;
        font-size: 9.5px;
        font-weight: 700;
        letter-spacing: 0.06em;
        color: rgba(226,232,240,0.72);
        background: rgba(15,23,42,0.78);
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

      const S = 296, C = S / 2;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = S * dpr; cv.height = S * dpr;
      ctx.scale(dpr, dpr);

      const spIris = new FORMA.Spring(0.52, { stiffness: 150, damping: 18 });
      const spRet = new FORMA.Spring(1, { stiffness: 280, damping: 18 });

      function pulseShutter() {
        spIris.snap(0.16);
        spIris.set(0.60);
        spRet.snap(1.42);
        spRet.set(1);
      }

      let down = false, moved = false, startX = 0, startVal = 0.52;
      box.addEventListener('pointerdown', (e) => {
        idle.markInput();
        down = true; moved = false; startX = e.clientX; startVal = spIris.value;
        box.setPointerCapture(e.pointerId);
      });
      box.addEventListener('pointermove', (e) => {
        if (!down) return;
        const dx = e.clientX - startX;
        if (Math.abs(dx) > 4) moved = true;
        if (moved) {
          idle.markInput();
          spIris.set(FORMA.clamp(startVal + dx / 160, 0.14, 0.82));
        }
      });
      window.addEventListener('pointerup', () => {
        if (down && !moved) pulseShutter();
        down = false;
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const showHud = FORMA.params.showHud === true;
        hud.style.opacity = showHud ? '1' : '0';
        hud.style.pointerEvents = showHud ? 'auto' : 'none';

        if (idle.idle) {
          const targetOpen = 0.48 + Math.sin(elapsed * 1.45) * 0.24;
          spIris.set(targetOpen);
        }
        const iris = FORMA.clamp(spIris.step(dt), 0.14, 0.82);
        const ret = spRet.step(dt);
        const blades = Math.round(Number(FORMA.params.blades) || 9);
        const accent = String(FORMA.params.accent || '#3b9eff');

        const fStop = (1.4 + (1 - iris) * 9.6).toFixed(1);
        hud.children[0].textContent = 'f/' + fStop;
        stateEl.textContent = Math.abs(ret - 1) < 0.08 ? 'AF-S LOCK' : 'FOCUS';

        ctx.clearRect(0, 0, S, S);

        const outerR = 132;
        const innerR = 119;

        // Subtle outer ambient lens glow
        const halo = ctx.createRadialGradient(C, C, outerR * 0.82, C, C, outerR + 14);
        halo.addColorStop(0, 'rgba(59,158,255,0.11)');
        halo.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = halo;
        ctx.beginPath(); ctx.arc(C, C, outerR + 14, 0, Math.PI * 2); ctx.fill();

        // Outer machined dark anodized lens barrel
        const bezel = ctx.createLinearGradient(C - outerR, C - outerR, C + outerR, C + outerR);
        bezel.addColorStop(0, '#1e2430');
        bezel.addColorStop(0.5, '#0b0e14');
        bezel.addColorStop(1, '#161b25');
        ctx.fillStyle = bezel;
        ctx.beginPath(); ctx.arc(C, C, outerR, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.09)';
        ctx.lineWidth = 1.1;
        ctx.stroke();

        // Inner recessed chamber
        ctx.fillStyle = '#06080d';
        ctx.beginPath(); ctx.arc(C, C, innerR, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.08)';
        ctx.lineWidth = 1;
        ctx.stroke();

        // Glowing sapphire optical glass lens inside iris
        ctx.save();
        ctx.beginPath(); ctx.arc(C, C, innerR - 1, 0, Math.PI * 2); ctx.clip();

        const glass = ctx.createRadialGradient(C - 10, C - 12, 3, C, C, 68);
        glass.addColorStop(0, '#93c5fd');
        glass.addColorStop(0.28, accent);
        glass.addColorStop(0.68, '#0b2250');
        glass.addColorStop(1, '#03060e');
        ctx.fillStyle = glass;
        ctx.fillRect(C - innerR, C - innerR, innerR * 2, innerR * 2);

        // Crisp cyan-white autofocus brackets inside opening
        const rs = 12.5 * ret;
        const cl = 5.5;
        ctx.strokeStyle = 'rgba(224,242,254,0.92)';
        ctx.lineWidth = 1.5;
        [[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([sx, sy]) => {
          const rx = C + sx * rs, ry = C + sy * rs;
          ctx.beginPath();
          ctx.moveTo(rx - sx * cl, ry); ctx.lineTo(rx, ry); ctx.lineTo(rx, ry - sy * cl);
          ctx.stroke();
        });
        ctx.fillStyle = '#e0f2fe';
        ctx.beginPath(); ctx.arc(C, C, 2.2, 0, Math.PI * 2); ctx.fill();

        // Overlapping precision dark gunmetal aperture blades
        const openR = FORMA.lerp(28, 66, iris);
        const bladeTwist = FORMA.lerp(0.18, 0.54, iris);
        for (let i = 0; i < blades; i++) {
          const a = (i * Math.PI * 2) / blades + elapsed * 0.14;
          ctx.save();
          ctx.translate(C, C);
          ctx.rotate(a);

          const bg = ctx.createLinearGradient(openR, -68, openR + 90, 68);
          bg.addColorStop(0, '#252b38');
          bg.addColorStop(0.45, '#151923');
          bg.addColorStop(1, '#0b0e14');

          ctx.fillStyle = bg;
          ctx.strokeStyle = 'rgba(226,232,240,0.14)';
          ctx.lineWidth = 1.05;

          ctx.beginPath();
          ctx.moveTo(openR, -190);
          ctx.lineTo(openR, 190);
          ctx.lineTo(openR + 220, 190);
          ctx.lineTo(openR + 220, -190);
          ctx.closePath();
          ctx.save();
          ctx.rotate(bladeTwist);
          ctx.fill();
          ctx.stroke();
          ctx.strokeStyle = 'rgba(255,255,255,0.20)';
          ctx.lineWidth = 0.85;
          ctx.beginPath();
          ctx.moveTo(openR + 1, -104);
          ctx.lineTo(openR + 1, 104);
          ctx.stroke();
          ctx.restore();
          ctx.restore();
        }
        ctx.restore();

        // Thin sweeping luminous cyan arc on the outer bezel rim
        const arcStart = -Math.PI * 0.78 + Math.sin(elapsed * 0.85) * 0.25;
        const arcLen = 0.58 + iris * 0.48;
        ctx.save();
        ctx.strokeStyle = accent;
        ctx.lineWidth = 2.6;
        ctx.lineCap = 'round';
        ctx.shadowColor = accent;
        ctx.shadowBlur = 11;
        ctx.beginPath();
        ctx.arc(C, C, outerR - 4, arcStart, arcStart + arcLen);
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
            <canvas id="pz-cv" width="340" height="226"></canvas>
          </div>
          <svg class="pz-corners" id="pz-corners" viewBox="0 0 340 226" fill="none">
            <g id="pz-fit-g" stroke="#475569" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="26,37 26,26 37,26"/>
              <polyline points="303,26 314,26 314,37"/>
              <polyline points="26,189 26,200 37,200"/>
              <polyline points="303,200 314,200 314,189"/>
            </g>
            <g id="pz-fill-g" stroke="var(--accent)" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" opacity="0">
              <path d="M24 24L14 14M14 21V14H21"/>
              <path d="M316 24L326 14M319 14H326V21"/>
              <path d="M24 202L14 212M14 205V212H21"/>
              <path d="M316 202L326 212M319 212H326V205"/>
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
        width: 360px;
        padding: 10px;
        border-radius: 26px;
        background: #ffffff;
        border: 1px solid rgba(15,23,42,0.065);
        box-shadow: 0 24px 58px rgba(15,23,42,0.095), 0 3px 10px rgba(15,23,42,0.04);
        user-select: none;
      }
      [data-theme="dark"] .pz-card {
        background: #141720;
        border-color: rgba(255,255,255,0.09);
        box-shadow: 0 24px 58px rgba(0,0,0,0.58);
      }
      .pz-bezel {
        position: relative;
        width: 340px;
        height: 226px;
        border-radius: 18px;
        background: #f4f7fb;
        overflow: hidden;
        display: grid;
        place-items: center;
      }
      [data-theme="dark"] .pz-bezel { background: #0c1018; }
      .pz-screen {
        position: relative;
        width: 340px;
        height: 226px;
        border-radius: 15px;
        overflow: hidden;
        will-change: transform, border-radius;
        box-shadow: 0 10px 28px rgba(15,23,42,0.09);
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
        bottom: 14px;
        transform: translateX(-50%);
        z-index: 5;
        display: grid;
        grid-template-columns: 52px 52px;
        padding: 3.5px;
        border-radius: 99px;
        background: rgba(255,255,255,0.94);
        backdrop-filter: blur(12px);
        border: 1px solid rgba(15,23,42,0.08);
        box-shadow: 0 8px 22px rgba(15,23,42,0.14);
      }
      [data-theme="dark"] .pz-pill {
        background: rgba(15,23,42,0.86);
        border-color: rgba(255,255,255,0.12);
      }
      .pz-thumb {
        position: absolute;
        top: 3.5px;
        left: 3.5px;
        width: 52px;
        height: 26px;
        border-radius: 99px;
        background: #0f172a;
        pointer-events: none;
        transition: background-color 220ms ease;
      }
      .pz-thumb.fill-on {
        background: var(--accent);
        box-shadow: 0 2px 12px color-mix(in srgb, var(--accent) 48%, transparent);
      }
      .pz-btn {
        position: relative;
        z-index: 2;
        height: 26px;
        border: none;
        background: transparent;
        color: #64748b;
        font-size: 11px;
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

      const W = 340, H = 226;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.scale(dpr, dpr);

      const cfg = {
        fit:    { scale: 0.78, bar: 0,  fillA: 0, tx: 0 },
        fill:   { scale: 1.00, bar: 0,  fillA: 1, tx: 52 },
        cinema: { scale: 1.00, bar: 32, fillA: 1, tx: 52 },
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
        scr.style.borderRadius = (15 - fa * 3).toFixed(1) + 'px';
        bt.style.height = bh.toFixed(1) + 'px';
        bb.style.height = bh.toFixed(1) + 'px';
        thumb.style.transform = 'translate3d(' + tx.toFixed(1) + 'px,0,0)';
        fitG.setAttribute('opacity', (1 - fa).toFixed(2));
        fillG.setAttribute('opacity', fa.toFixed(2));

        const sky = ctx.createLinearGradient(0, 0, W, H);
        sky.addColorStop(0, '#edf5ff');
        sky.addColorStop(0.55, '#d7e9ff');
        sky.addColorStop(1, '#c3dcfa');
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, W, H);

        // Glowing studio sun orb upper-right
        const sx = 248 + Math.sin(elapsed * 0.7) * 6;
        const sy = 62 + Math.cos(elapsed * 0.5) * 4;
        const sg = ctx.createRadialGradient(sx, sy, 3, sx, sy, 62);
        sg.addColorStop(0, '#ffffff');
        sg.addColorStop(0.36, 'rgba(255,255,255,0.78)');
        sg.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = sg;
        ctx.beginPath(); ctx.arc(sx, sy, 62, 0, Math.PI * 2); ctx.fill();

        // Back translucent hill wave
        ctx.fillStyle = 'rgba(147,183,230,0.48)';
        ctx.beginPath();
        ctx.moveTo(0, H);
        ctx.lineTo(0, 138);
        ctx.bezierCurveTo(98, 98, 206, 172, W, 126);
        ctx.lineTo(W, H);
        ctx.closePath();
        ctx.fill();

        // Front deeper slate-blue wave
        const wg = ctx.createLinearGradient(0, 124, 0, H);
        wg.addColorStop(0, 'rgba(126,158,205,0.74)');
        wg.addColorStop(1, 'rgba(98,132,184,0.92)');
        ctx.fillStyle = wg;
        ctx.beginPath();
        ctx.moveTo(0, H);
        ctx.lineTo(0, 160);
        ctx.bezierCurveTo(122, 138, 220, 188, W, 152);
        ctx.lineTo(W, H);
        ctx.closePath();
        ctx.fill();

        // Subtle optical center crosshair circle + rule-of-thirds grid in Fill
        ctx.strokeStyle = 'rgba(255,255,255,' + (0.28 + fa * 0.28).toFixed(2) + ')';
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.arc(W / 2, H / 2, 14, 0, Math.PI * 2); ctx.stroke();
        if (fa > 0.05) {
          ctx.strokeStyle = 'rgba(255,255,255,' + (fa * 0.36).toFixed(2) + ')';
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
        <canvas id="ps-cv" width="324" height="220" role="group" aria-label="Skip back and forward 15 seconds"></canvas>
      </div>
    `,
    css: `
      [data-theme="dark"] { background: #050608; }
      .ps-wrap {
        position: relative;
        display: grid;
        place-items: center;
        user-select: none;
        touch-action: none;
      }
      #ps-cv {
        width: 324px;
        height: 220px;
        display: block;
        cursor: pointer;
      }
    `,
    js: `
      const cv = document.getElementById('ps-cv');
      const ctx = cv.getContext('2d');
      const idle = FORMA.createIdleController(cv, 2800);

      const W = 324, H = 220;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.scale(dpr, dpr);

      const pillW = 276, pillH = 114;
      const pillX = (W - pillW) / 2, pillY = (H - pillH) / 2 + 12;
      const leftCx = pillX + pillW * 0.26, rightCx = pillX + pillW * 0.74, cy = pillY + pillH / 2;

      const spBack = new FORMA.Spring(0, { stiffness: 250, damping: 14 });
      const spFwd = new FORMA.Spring(0, { stiffness: 250, damping: 14 });
      const spHovB = new FORMA.Spring(0, { stiffness: 210, damping: 22 });
      const spHovF = new FORMA.Spring(0, { stiffness: 210, damping: 22 });
      let pulseB = 0, pulseF = 0;
      let hovSide = 0; // -1 left, +1 right, 0 none

      function sideOf(e) {
        const r = cv.getBoundingClientRect();
        const x = ((e.clientX - r.left) / r.width) * W;
        const y = ((e.clientY - r.top) / r.height) * H;
        if (y < pillY - 24 || y > pillY + pillH + 24 || x < pillX - 24 || x > pillX + pillW + 24) return 0;
        return x < W / 2 ? -1 : 1;
      }

      function doSkip(dir) {
        if (dir < 0) {
          spBack.impulse(-680);
          pulseB = 1;
        } else {
          spFwd.impulse(680);
          pulseF = 1;
        }
      }

      cv.addEventListener('pointermove', (e) => {
        if (e.buttons !== 0) return;
        const s = sideOf(e);
        if (s !== 0) idle.markInput();
        hovSide = s;
        spHovB.set(s < 0 ? 1 : 0);
        spHovF.set(s > 0 ? 1 : 0);
      });
      cv.addEventListener('pointerleave', () => {
        hovSide = 0; spHovB.set(0); spHovF.set(0);
      });
      cv.addEventListener('click', (e) => {
        idle.markInput();
        const s = sideOf(e) || 1;
        hovSide = s;
        spHovB.set(s < 0 ? 1 : 0);
        spHovF.set(s > 0 ? 1 : 0);
        doSkip(s);
      });

      function hexRgb(hex) {
        const h = String(hex || '#3b9eff').replace('#', '');
        const n = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16) || 0x3b9eff;
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      function drawSkipSide(cx, dir, rotDeg, lit, pulse, step, ar, ag, ab, dark) {
        const glow = Math.min(1, lit * 0.72 + pulse * 0.85);
        if (glow > 0.01) {
          const halo = ctx.createRadialGradient(cx, cy, 8, cx, cy, 62);
          halo.addColorStop(0, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.44 * glow).toFixed(2) + ')');
          halo.addColorStop(0.5, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.14 * glow).toFixed(2) + ')');
          halo.addColorStop(1, 'rgba(' + ar + ',' + ag + ',' + ab + ',0)');
          ctx.fillStyle = halo;
          ctx.beginPath(); ctx.arc(cx, cy, 62, 0, Math.PI * 2); ctx.fill();

          // Luminous inner circular disc + expanding pulse ring
          const ringR = 28 + (1 - pulse) * 14 * (pulse > 0.02 ? 1 : 0);
          ctx.strokeStyle = 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.72 * glow).toFixed(2) + ')';
          ctx.lineWidth = 1.6;
          ctx.beginPath(); ctx.arc(cx, cy, ringR, 0, Math.PI * 2); ctx.stroke();
        }

        // Circular ~300-degree skip arrow icon
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate((rotDeg * Math.PI) / 180);
        const sc = 1 + glow * 0.08;
        ctx.scale(sc, sc);
        if (glow > 0.1) {
          ctx.shadowColor = 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.85 * glow).toFixed(2) + ')';
          ctx.shadowBlur = 12;
        }
        const strokeCol = glow > 0.15
          ? 'rgba(' + Math.round(FORMA.lerp(dark ? 226 : 71, 232, glow)) + ',' + Math.round(FORMA.lerp(dark ? 232 : 85, 246, glow)) + ',255,0.96)'
          : (dark ? 'rgba(226,232,240,0.78)' : 'rgba(51,65,85,0.78)');
        ctx.strokeStyle = strokeCol;
        ctx.lineWidth = 2.0;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        const r = 17.5;
        ctx.beginPath();
        if (dir < 0) {
          ctx.arc(0, 0, r, -Math.PI * 0.72, Math.PI * 1.08, false);
          // Arrowhead pointing counter-clockwise at top-left
          const ax = Math.cos(-Math.PI * 0.72) * r;
          const ay = Math.sin(-Math.PI * 0.72) * r;
          ctx.moveTo(ax + 5.5, ay - 2.2); ctx.lineTo(ax - 1.2, ay + 1.2); ctx.lineTo(ax + 2.5, ay + 6.2);
        } else {
          ctx.arc(0, 0, r, -Math.PI * 0.28, -Math.PI * 2.08, true);
          const ax = Math.cos(-Math.PI * 0.28) * r;
          const ay = Math.sin(-Math.PI * 0.28) * r;
          ctx.moveTo(ax - 5.5, ay - 2.2); ctx.lineTo(ax + 1.2, ay + 1.2); ctx.lineTo(ax - 2.5, ay + 6.2);
        }
        ctx.stroke();
        ctx.restore();

        // Crisp centered number "15"
        ctx.font = '700 12.5px ui-monospace, SFMono-Regular, Menlo, monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = glow > 0.15 ? '#f8fcff' : (dark ? 'rgba(226,232,240,0.82)' : '#334155');
        ctx.fillText(step, cx, cy + 1);

        // Floating rising delta badge (-15s / +15s) above pill
        const badgeA = Math.min(1, lit * 0.95 + pulse * 1.25);
        if (badgeA > 0.03) {
          const rise = (1 - Math.max(lit, pulse)) * 8 + (pulse > 0.1 ? (1 - pulse) * 8 : 0);
          const by = pillY - 24 - rise;
          const bw = 46, bh = 22;
          ctx.save();
          ctx.globalAlpha = badgeA;
          ctx.shadowColor = 'rgba(' + ar + ',' + ag + ',' + ab + ',0.55)';
          ctx.shadowBlur = 16;
          ctx.fillStyle = 'rgba(' + Math.round(ar * 0.35 + 10) + ',' + Math.round(ag * 0.35 + 22) + ',' + Math.round(ab * 0.45 + 38) + ',0.92)';
          ctx.beginPath(); ctx.roundRect(cx - bw / 2, by - bh / 2, bw, bh, 99); ctx.fill();
          ctx.strokeStyle = 'rgba(' + Math.min(255, ar + 70) + ',' + Math.min(255, ag + 70) + ',255,0.75)';
          ctx.lineWidth = 1.1;
          ctx.stroke();
          ctx.shadowBlur = 0;
          ctx.font = '700 10px ui-monospace, SFMono-Regular, Menlo, monospace';
          ctx.fillStyle = '#f0f9ff';
          ctx.fillText((dir < 0 ? '-' : '+') + step + 's', cx, by + 0.5);
          ctx.restore();
        }
      }

      FORMA.createLoop(({ dt }) => {
        const step = String(FORMA.params.skipSec || '15');
        const dark = FORMA.theme !== 'light';
        const [ar, ag, ab] = hexRgb(FORMA.params.accent || '#3b9eff');

        const rb = spBack.step(dt), rf = spFwd.step(dt);
        const hb = FORMA.clamp(spHovB.step(dt), 0, 1);
        const hf = FORMA.clamp(spHovF.step(dt), 0, 1);
        pulseB = Math.max(0, pulseB - dt * 1.1);
        pulseF = Math.max(0, pulseF - dt * 1.1);

        ctx.clearRect(0, 0, W, H);

        // Dark obsidian pill chassis
        ctx.save();
        ctx.shadowColor = dark ? 'rgba(0,0,0,0.78)' : 'rgba(15,23,42,0.14)';
        ctx.shadowBlur = 36;
        ctx.shadowOffsetY = 14;
        const g = ctx.createLinearGradient(0, pillY, 0, pillY + pillH);
        if (dark) {
          g.addColorStop(0, '#161b26');
          g.addColorStop(1, '#0c0f16');
        } else {
          g.addColorStop(0, '#ffffff');
          g.addColorStop(1, '#f1f5f9');
        }
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.roundRect(pillX, pillY, pillW, pillH, pillH / 2); ctx.fill();
        ctx.restore();

        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.11)' : 'rgba(15,23,42,0.09)';
        ctx.lineWidth = 1.1;
        ctx.beginPath(); ctx.roundRect(pillX + 0.5, pillY + 0.5, pillW - 1, pillH - 1, pillH / 2); ctx.stroke();

        // Subtle center divider
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.08)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(W / 2, pillY + 30);
        ctx.lineTo(W / 2, pillY + pillH - 30);
        ctx.stroke();

        drawSkipSide(leftCx, -1, rb, hb, pulseB, step, ar, ag, ab, dark);
        drawSkipSide(rightCx, 1, rf, hf, pulseF, step, ar, ag, ab, dark);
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
        <canvas id="ch-cv" width="520" height="160"></canvas>
      </div>
    `,
    css: `
      [data-theme="light"] { background: #f8f9fb; }
      .ch-wrap {
        position: relative;
        width: 520px;
        height: 160px;
        display: grid;
        place-items: center;
        cursor: ew-resize;
        touch-action: none;
        user-select: none;
      }
      #ch-cv {
        width: 520px;
        height: 160px;
        display: block;
      }
    `,
    js: `
      const card = document.getElementById('ch-card');
      const cv = document.getElementById('ch-cv');
      const ctx = cv.getContext('2d');
      const idle = FORMA.createIdleController(card, 2500);

      const W = 520, H = 160;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.scale(dpr, dpr);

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
        return { start, end, w: c.w, name: c.name, spH: new FORMA.Spring(4, { stiffness: 240, damping: 22 }) };
      });

      const barX = 32, barW = 456, barY = 98, gap = 6;
      const spP = new FORMA.Spring(0.16, { stiffness: 195, damping: 22 });

      function setPtr(e) {
        const r = cv.getBoundingClientRect();
        const cx = ((e.clientX - r.left) / r.width) * W;
        spP.set(FORMA.clamp((cx - barX) / barW, 0.02, 0.98));
      }
      card.addEventListener('pointermove', (e) => { idle.markInput(); setPtr(e); });
      card.addEventListener('pointerdown', (e) => { idle.markInput(); setPtr(e); });

      function hexRgb(hex) {
        const h = String(hex || '#0a7aff').replace('#', '');
        const n = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16) || 0x0a7aff;
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          const phase = (elapsed * 0.28) % 2;
          const tri = phase <= 1 ? phase : 2 - phase;
          const eased = tri * tri * (3 - 2 * tri);
          spP.set(0.10 + eased * 0.78);
        }
        const p = FORMA.clamp(spP.step(dt), 0.01, 0.99);
        const expH = Number(FORMA.params.expandedHeight) || 8;
        const accent = String(FORMA.params.accent || '#0a7aff');
        const [ar, ag, ab] = hexRgb(accent);
        const dark = FORMA.theme === 'dark';

        ctx.clearRect(0, 0, W, H);

        // Luminous soft bloom around active playhead
        const bx = barX + p * barW;
        const bloom = ctx.createRadialGradient(bx, barY, 2, bx, barY, 34);
        bloom.addColorStop(0, 'rgba(' + ar + ',' + ag + ',' + ab + ',0.32)');
        bloom.addColorStop(0.55, 'rgba(' + ar + ',' + ag + ',' + ab + ',0.10)');
        bloom.addColorStop(1, 'rgba(' + ar + ',' + ag + ',' + ab + ',0)');
        ctx.fillStyle = bloom;
        ctx.beginPath(); ctx.arc(bx, barY, 34, 0, Math.PI * 2); ctx.fill();

        // Draw segmented chapter rails
        const usableW = barW - gap * (segs.length - 1);
        let curX = barX;
        let activeSeg = segs[0];
        segs.forEach((s) => {
          const segW = usableW * (s.w / 100);
          const isCur = p >= s.start && p <= s.end;
          if (isCur) activeSeg = s;
          s.spH.set(isCur ? expH : 4);
          const h = s.spH.step(dt);
          const local = FORMA.clamp((p - s.start) / (s.end - s.start), 0, 1);

          // Track base
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.14)' : '#e2e8f0';
          ctx.beginPath(); ctx.roundRect(curX, barY - h / 2, segW, h, h / 2); ctx.fill();

          // Active blue progress fill
          if (local > 0.002) {
            const fw = Math.max(h, segW * local);
            ctx.fillStyle = accent;
            ctx.beginPath(); ctx.roundRect(curX, barY - h / 2, Math.min(segW, fw), h, h / 2); ctx.fill();
          }
          curX += segW + gap;
        });

        // Glowing circular bead playhead
        ctx.save();
        ctx.shadowColor = 'rgba(' + ar + ',' + ag + ',' + ab + ',0.45)';
        ctx.shadowBlur = 12;
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = accent;
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(bx, barY, 6.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.restore();

        // Floating dark timecode + chapter pill above bead
        const totalSec = Math.round(p * 300);
        const mm = String(Math.floor(totalSec / 60)).padStart(2, '0');
        const ss = String(totalSec % 60).padStart(2, '0');
        const tsText = mm + ':' + ss;
        const nameText = activeSeg.name;

        ctx.font = '700 11.5px ui-monospace, SFMono-Regular, Menlo, monospace';
        const tsW = ctx.measureText(tsText).width;
        ctx.font = '600 11.5px -apple-system, BlinkMacSystemFont, sans-serif';
        const nameW = ctx.measureText(nameText).width;

        const padX = 14, innerGap = 8;
        const tipW = padX * 2 + tsW + innerGap + nameW;
        const tipH = 30;
        const tipX = FORMA.clamp(bx, barX + tipW / 2, barX + barW - tipW / 2);
        const tipY = barY - 36;

        ctx.save();
        ctx.shadowColor = dark ? 'rgba(0,0,0,0.6)' : 'rgba(15,23,42,0.22)';
        ctx.shadowBlur = 22;
        ctx.shadowOffsetY = 8;
        ctx.fillStyle = dark ? '#1e293b' : '#0f172a';
        ctx.beginPath(); ctx.roundRect(tipX - tipW / 2, tipY - tipH / 2, tipW, tipH, 99); ctx.fill();
        ctx.restore();

        // Caret triangle pointing to bead
        ctx.fillStyle = dark ? '#1e293b' : '#0f172a';
        ctx.beginPath();
        ctx.moveTo(tipX - 5, tipY + tipH / 2 - 1);
        ctx.lineTo(tipX + 5, tipY + tipH / 2 - 1);
        ctx.lineTo(tipX, tipY + tipH / 2 + 5);
        ctx.closePath();
        ctx.fill();

        const textStartX = tipX - tipW / 2 + padX;
        ctx.textBaseline = 'middle';
        ctx.textAlign = 'left';
        ctx.font = '700 11.5px ui-monospace, SFMono-Regular, Menlo, monospace';
        ctx.fillStyle = '#7dd3fc';
        ctx.fillText(tsText, textStartX, tipY + 0.5);
        ctx.font = '600 11.5px -apple-system, BlinkMacSystemFont, sans-serif';
        ctx.fillStyle = '#f8fafc';
        ctx.fillText(nameText, textStartX + tsW + innerGap, tipY + 0.5);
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
        <canvas id="mm-cv" width="296" height="296"></canvas>
        <button class="mm-btn" id="mm-pill" aria-label="Toggle microphone">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">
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
      [data-theme="dark"] { background: #040507; }
      .mm-stage {
        position: relative;
        width: 296px;
        height: 296px;
        display: grid;
        place-items: center;
        cursor: pointer;
        user-select: none;
        touch-action: none;
      }
      #mm-cv {
        position: absolute;
        inset: 0;
        width: 296px;
        height: 296px;
        pointer-events: none;
      }
      .mm-btn {
        position: relative;
        z-index: 2;
        width: 118px;
        height: 118px;
        border-radius: 50%;
        background: radial-gradient(circle at 35% 28%, #283146, #131824 72%, #0c0f18 100%);
        border: 1.5px solid rgba(255,255,255,0.16);
        color: #f8fafc;
        display: grid;
        place-items: center;
        cursor: pointer;
        box-shadow: 0 22px 54px rgba(0,0,0,0.72), inset 0 1px 0 rgba(255,255,255,0.2);
        transition: color 220ms ease, border-color 220ms ease, background 220ms ease;
      }
      [data-theme="light"] .mm-btn {
        background: #ffffff;
        color: #0f172a;
        border-color: rgba(15,23,42,0.12);
        box-shadow: 0 16px 38px rgba(15,23,42,0.12);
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

      const S = 296, C = S / 2;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = S * dpr; cv.height = S * dpr;
      ctx.scale(dpr, dpr);

      let muted = false;
      let hovered = false;
      const spShake = new FORMA.Spring(0, { stiffness: 520, damping: 14 });
      const spLive = new FORMA.Spring(1, { stiffness: 165, damping: 20 });
      const spScale = new FORMA.Spring(1, { stiffness: 280, damping: 20 });

      function setMuted(m) {
        muted = m;
        pill.classList.toggle('muted', muted);
        spLive.set(muted ? 0 : 1);
        spScale.snap(0.92);
        spScale.set(hovered ? 1.04 : 1);
        if (muted) {
          spShake.impulse(240 * (Number(FORMA.params.recoil) || 1));
        }
      }
      stg.addEventListener('pointerenter', () => { hovered = true; spScale.set(1.04); });
      stg.addEventListener('pointerleave', () => { hovered = false; spScale.set(1); });
      stg.addEventListener('click', () => { idle.markInput(); setMuted(!muted); });

      let last = 0;
      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle && elapsed - last > 1.85) {
          last = elapsed;
          setMuted(!muted);
        }
        const sx = spShake.step(dt);
        const live = FORMA.clamp(spLive.step(dt), 0, 1);
        const sc = spScale.step(dt);
        pill.style.transform = 'translateX(' + sx.toFixed(1) + 'px) scale(' + sc.toFixed(3) + ')';

        const accent = String(FORMA.params.accent || '#3b9eff');
        ctx.clearRect(0, 0, S, S);

        if (live > 0.01) {
          const boost = hovered ? 1.25 : 1.0;
          const glow = ctx.createRadialGradient(C, C, 44, C, C, 138);
          glow.addColorStop(0, 'rgba(59,158,255,' + (0.36 * live * boost).toFixed(2) + ')');
          glow.addColorStop(0.55, 'rgba(59,158,255,' + (0.14 * live * boost).toFixed(2) + ')');
          glow.addColorStop(1, 'rgba(59,158,255,0)');
          ctx.fillStyle = glow;
          ctx.beginPath(); ctx.arc(C, C, 138, 0, Math.PI * 2); ctx.fill();

          const lvl = 0.5 + 0.5 * Math.sin(elapsed * 4.2);
          [76, 98, 120].forEach((baseR, i) => {
            const r = (baseR + Math.sin(elapsed * 3.2 - i * 0.9) * 5.5 + lvl * 4.2 * boost) * (0.74 + 0.26 * live);
            ctx.strokeStyle = accent;
            ctx.globalAlpha = Math.min(1, live * (0.64 - i * 0.17) * boost);
            ctx.lineWidth = i === 0 ? 2.1 : 1.4;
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
        <div class="ep-vp" id="ep-vp">
          <canvas id="ep-cv" width="408" height="176"></canvas>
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
        width: 440px;
        background: #ffffff;
        border: 1px solid rgba(15,23,42,0.065);
        border-radius: 26px;
        padding: 16px;
        box-shadow: 0 24px 58px rgba(15,23,42,0.085), 0 3px 10px rgba(15,23,42,0.035);
        user-select: none;
        touch-action: none;
      }
      [data-theme="dark"] .ep-card {
        background: #141720;
        border-color: rgba(255,255,255,0.09);
        box-shadow: 0 24px 58px rgba(0,0,0,0.58);
      }
      .ep-vp {
        position: relative;
        border-radius: 16px;
        overflow: hidden;
        background: #f8fbff;
        border: 1px solid rgba(15,23,42,0.05);
        cursor: crosshair;
      }
      [data-theme="dark"] .ep-vp { background: #0c1018; border-color: rgba(255,255,255,0.07); }
      #ep-cv { width: 408px; height: 176px; display: block; }
      .ep-hz {
        position: absolute;
        left: 48px;
        right: 48px;
        bottom: 9px;
        display: flex;
        justify-content: space-between;
        font-size: 9.5px;
        font-weight: 700;
        color: #94a3b8;
        pointer-events: none;
      }
      .ep-pills {
        position: relative;
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        padding: 4px;
        margin-top: 14px;
        border-radius: 14px;
        background: #f1f5f9;
      }
      [data-theme="dark"] .ep-pills { background: #0b0e15; }
      .ep-thumb {
        position: absolute;
        top: 4px;
        left: 4px;
        width: calc((100% - 8px) / 3);
        height: calc(100% - 8px);
        border-radius: 10px;
        background: #ffffff;
        box-shadow: 0 3px 10px rgba(15,23,42,0.1);
        pointer-events: none;
      }
      [data-theme="dark"] .ep-thumb { background: #1e2433; box-shadow: 0 3px 10px rgba(0,0,0,0.45); }
      .ep-btn {
        position: relative;
        z-index: 2;
        border: none;
        background: transparent;
        color: #64748b;
        font-size: 13px;
        font-weight: 700;
        padding: 9px 0;
        border-radius: 10px;
        cursor: pointer;
        transition: color 180ms ease;
      }
      .ep-btn.active { color: var(--accent); }
    `,
    js: `
      const card = document.getElementById('ep-card');
      const vp = document.getElementById('ep-vp');
      const cv = document.getElementById('ep-cv');
      const ctx = cv.getContext('2d');
      const thumb = document.getElementById('ep-thumb');
      const btns = Array.from(stage.querySelectorAll('.ep-btn'));
      const idle = FORMA.createIdleController(card, 2600);

      const W = 408, H = 176;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.scale(dpr, dpr);

      const shapes = {
        flat:   [0.54, 0.56, 0.54],
        vocal:  [0.40, 0.84, 0.62],
        bass:   [0.84, 0.48, 0.44],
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
      btns.forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); idle.markInput(); setPreset(b.dataset.p); }));

      let dragging = false, moved = false;
      function sculptCurve(e) {
        const r = vp.getBoundingClientRect();
        const rx = FORMA.clamp((e.clientX - r.left) / r.width, 0, 1);
        const ry = 1 - FORMA.clamp((e.clientY - r.top) / r.height, 0.14, 0.88);
        const idx = rx < 0.34 ? 0 : rx < 0.67 ? 1 : 2;
        springs[idx].set(ry);
      }
      vp.addEventListener('pointerdown', (e) => {
        dragging = true; moved = false; idle.markInput();
        vp.setPointerCapture(e.pointerId);
        sculptCurve(e);
      });
      vp.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        moved = true; idle.markInput();
        sculptCurve(e);
      });
      window.addEventListener('pointerup', () => {
        if (dragging && !moved) {
          setPreset(order[(order.indexOf(cur) + 1) % order.length]);
        }
        dragging = false;
      });

      FORMA.onUpdate(({ reason, params }) => {
        if (reason === 'params' || reason === 'reset') setPreset(String(params.preset || 'flat'));
      });

      let last = 0;
      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle && elapsed - last > 1.25) {
          last = elapsed;
          setPreset(order[(order.indexOf(cur) + 1) % order.length]);
        }
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#0a7aff');
        const energy = Number(FORMA.params.energy) ?? 0.35;
        const tIdx = spT.step(dt);
        thumb.style.transform = 'translate3d(' + (tIdx * 100).toFixed(2) + '%,0,0)';

        ctx.clearRect(0, 0, W, H);

        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.06)' : 'rgba(15,23,42,0.05)';
        ctx.lineWidth = 1;
        [0.28, 0.54, 0.78].forEach((f) => {
          ctx.beginPath(); ctx.moveTo(0, H * f); ctx.lineTo(W, H * f); ctx.stroke();
        });

        const nodeXs = [68, 204, 340];
        const nodes = springs.map((sp, i) => {
          const base = sp.step(dt);
          const osc = Math.sin(elapsed * 3.1 + i * 1.1) * 0.025 * energy;
          const y = (1 - FORMA.clamp(base + osc, 0.14, 0.90)) * (H - 46) + 18;
          return [nodeXs[i], y];
        });

        const pts = [[0, nodes[0][1] + 6], nodes[0], nodes[1], nodes[2], [W, nodes[2][1] + 7]];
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

        ctx.save();
        ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath();
        const g = ctx.createLinearGradient(0, 14, 0, H);
        g.addColorStop(0, accent);
        g.addColorStop(1, 'rgba(10,122,255,0)');
        ctx.globalAlpha = dark ? 0.28 : 0.18;
        ctx.fillStyle = g;
        ctx.fill();
        ctx.restore();

        ctx.strokeStyle = accent;
        ctx.lineWidth = 2.6;
        ctx.stroke();

        nodes.forEach(([x, y]) => {
          ctx.strokeStyle = 'rgba(10,122,255,0.16)';
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(x, y + 5); ctx.lineTo(x, H - 24); ctx.stroke();

          ctx.fillStyle = dark ? '#141720' : '#ffffff';
          ctx.strokeStyle = accent;
          ctx.lineWidth = 2.3;
          ctx.beginPath(); ctx.arc(x, y, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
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
        <canvas id="ls-cv" width="336" height="192" role="toolbar" aria-label="Shuffle and Loop Controls"></canvas>
        <div class="ls-status mono" id="ls-status">SHUFFLE OFF · REPEAT ALL</div>
      </div>
    `,
    css: `
      [data-theme="dark"] { background: #050608; }
      .ls-wrap {
        position: relative;
        display: flex;
        flex-direction: column;
        align-items: center;
        user-select: none;
        touch-action: none;
      }
      #ls-cv {
        width: 336px;
        height: 192px;
        display: block;
        cursor: pointer;
      }
      .ls-status {
        position: absolute;
        bottom: 6px;
        font-size: 9.5px;
        font-weight: 700;
        color: rgba(148,163,184,0.72);
        letter-spacing: 0.08em;
        transition: opacity 200ms ease;
        pointer-events: none;
      }
    `,
    js: `
      const cv = document.getElementById('ls-cv');
      const ctx = cv.getContext('2d');
      const status = document.getElementById('ls-status');
      const idle = FORMA.createIdleController(cv, 2600);

      const W = 336, H = 192;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.scale(dpr, dpr);

      const pillW = 256, pillH = 108;
      const pillX = (W - pillW) / 2, pillY = (H - pillH) / 2;
      const leftCx = pillX + pillW * 0.255, rightCx = pillX + pillW * 0.745, cy = pillY + pillH / 2;

      let shuffle = true, loopMode = 0; // 0 off, 1 all, 2 one
      const spShuf = new FORMA.Spring(1, { stiffness: 220, damping: 22 });
      const spLoop = new FORMA.Spring(0, { stiffness: 220, damping: 22 });
      const spOne  = new FORMA.Spring(0, { stiffness: 260, damping: 18 });
      const spSpinS = new FORMA.Spring(0, { stiffness: 240, damping: 15 });
      const spSpinL = new FORMA.Spring(0, { stiffness: 220, damping: 15 });

      function sync(bounceSide) {
        spShuf.set(shuffle ? 1 : 0);
        spLoop.set(loopMode > 0 ? 1 : 0);
        spOne.set(loopMode === 2 ? 1 : 0);
        if (bounceSide === -1) spSpinS.impulse(280);
        if (bounceSide === 1) spSpinL.impulse(560);
        const ltxt = loopMode === 0 ? 'REPEAT OFF' : loopMode === 1 ? 'REPEAT ALL' : 'REPEAT ONE';
        status.textContent = (shuffle ? 'SHUFFLE ON' : 'SHUFFLE OFF') + ' · ' + ltxt;
        status.style.opacity = FORMA.params.showLabels === true ? '1' : '0';
      }
      sync(0);

      cv.addEventListener('pointerdown', (e) => {
        idle.markInput();
        const r = cv.getBoundingClientRect();
        const x = ((e.clientX - r.left) / r.width) * W;
        if (x < W / 2) {
          shuffle = !shuffle;
          sync(-1);
        } else {
          loopMode = (loopMode + 1) % 3;
          sync(1);
        }
      });
      FORMA.onUpdate(() => sync(0));

      function hexRgb(hex) {
        const h = String(hex || '#3b9eff').replace('#', '');
        const n = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16) || 0x3b9eff;
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      const states = [
        [true, 0, -1],
        [false, 2, 1],
        [true, 1, -1],
        [false, 1, 1],
      ];
      let sIdx = 0, last = 0;

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle && elapsed - last > 1.2) {
          last = elapsed;
          sIdx = (sIdx + 1) % states.length;
          shuffle = states[sIdx][0];
          loopMode = states[sIdx][1];
          sync(states[sIdx][2]);
        }

        const aS = FORMA.clamp(spShuf.step(dt), 0, 1);
        const aL = FORMA.clamp(spLoop.step(dt), 0, 1);
        const a1 = FORMA.clamp(spOne.step(dt), 0, 1);
        const rotS = spSpinS.step(dt) * 0.04;
        const rotL = spSpinL.step(dt) * 0.22;
        const dark = FORMA.theme !== 'light';
        const [ar, ag, ab] = hexRgb(FORMA.params.accent || '#3b9eff');

        ctx.clearRect(0, 0, W, H);

        // Capsule outer shadow & chassis
        ctx.save();
        ctx.shadowColor = dark ? 'rgba(0,0,0,0.78)' : 'rgba(15,23,42,0.14)';
        ctx.shadowBlur = 36;
        ctx.shadowOffsetY = 14;
        const g = ctx.createLinearGradient(0, pillY, 0, pillY + pillH);
        if (dark) { g.addColorStop(0, '#161b26'); g.addColorStop(1, '#0b0e15'); }
        else { g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#f1f5f9'); }
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.roundRect(pillX, pillY, pillW, pillH, pillH / 2); ctx.fill();
        ctx.restore();

        // Clip internal active radial blooms cleanly inside pill
        ctx.save();
        ctx.beginPath(); ctx.roundRect(pillX, pillY, pillW, pillH, pillH / 2); ctx.clip();
        if (aS > 0.01) {
          const sg = ctx.createRadialGradient(leftCx, cy, 4, leftCx, cy, 72);
          sg.addColorStop(0, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.38 * aS).toFixed(2) + ')');
          sg.addColorStop(0.55, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.12 * aS).toFixed(2) + ')');
          sg.addColorStop(1, 'rgba(' + ar + ',' + ag + ',' + ab + ',0)');
          ctx.fillStyle = sg;
          ctx.fillRect(pillX, pillY, pillW / 2 + 24, pillH);
        }
        if (aL > 0.01) {
          const lg = ctx.createRadialGradient(rightCx, cy, 4, rightCx, cy, 72);
          lg.addColorStop(0, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.38 * aL).toFixed(2) + ')');
          lg.addColorStop(0.55, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.12 * aL).toFixed(2) + ')');
          lg.addColorStop(1, 'rgba(' + ar + ',' + ag + ',' + ab + ',0)');
          ctx.fillStyle = lg;
          ctx.fillRect(W / 2 - 24, pillY, pillW / 2 + 24, pillH);
        }
        ctx.restore();

        // Crisp pill border + center hairline divider
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.11)' : 'rgba(15,23,42,0.09)';
        ctx.lineWidth = 1.1;
        ctx.beginPath(); ctx.roundRect(pillX + 0.5, pillY + 0.5, pillW - 1, pillH - 1, pillH / 2); ctx.stroke();

        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.08)';
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(W / 2, pillY + 28); ctx.lineTo(W / 2, pillY + pillH - 28); ctx.stroke();

        // LEFT: Shuffle crossed-arrows icon
        ctx.save();
        ctx.translate(leftCx, cy - 3);
        ctx.rotate((rotS * Math.PI) / 180);
        const sCol = aS > 0.1
          ? 'rgba(' + Math.round(FORMA.lerp(dark ? 210 : 120, Math.min(255, ar + 65), aS)) + ',' + Math.round(FORMA.lerp(dark ? 220 : 130, Math.min(255, ag + 70), aS)) + ',255,' + (0.55 + aS * 0.45).toFixed(2) + ')'
          : (dark ? 'rgba(226,232,240,0.46)' : 'rgba(100,116,139,0.58)');
        if (aS > 0.1) { ctx.shadowColor = 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.85 * aS).toFixed(2) + ')'; ctx.shadowBlur = 14; }
        ctx.strokeStyle = sCol;
        ctx.lineWidth = 2.2;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(-13, 9); ctx.bezierCurveTo(-4, 9, 4, -9, 13, -9);
        ctx.moveTo(8, -13.5); ctx.lineTo(13, -9); ctx.lineTo(8, -4.5);
        ctx.moveTo(-13, -9); ctx.bezierCurveTo(-4, -9, 4, 9, 13, 9);
        ctx.moveTo(8, 4.5); ctx.lineTo(13, 9); ctx.lineTo(8, 13.5);
        ctx.stroke();
        ctx.restore();

        // Bottom active cyan dot (Shuffle)
        if (aS > 0.03) {
          ctx.save();
          ctx.shadowColor = 'rgba(' + ar + ',' + ag + ',' + ab + ',0.9)';
          ctx.shadowBlur = 10;
          ctx.fillStyle = '#e0f2fe';
          ctx.beginPath(); ctx.arc(leftCx, pillY + pillH - 17, 2.7 * aS, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
        }

        // RIGHT: Loop arrows icon + optional Repeat-1 badge
        ctx.save();
        ctx.translate(rightCx, cy - 3);
        ctx.rotate((rotL * Math.PI) / 180);
        const lCol = aL > 0.1
          ? 'rgba(' + Math.round(FORMA.lerp(dark ? 210 : 120, Math.min(255, ar + 65), aL)) + ',' + Math.round(FORMA.lerp(dark ? 220 : 130, Math.min(255, ag + 70), aL)) + ',255,' + (0.55 + aL * 0.45).toFixed(2) + ')'
          : (dark ? 'rgba(226,232,240,0.46)' : 'rgba(100,116,139,0.58)');
        if (aL > 0.1) { ctx.shadowColor = 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.85 * aL).toFixed(2) + ')'; ctx.shadowBlur = 14; }
        ctx.strokeStyle = lCol;
        ctx.lineWidth = 2.2;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(-13, -1); ctx.lineTo(-13, -5); ctx.quadraticCurveTo(-13, -10, -8, -10); ctx.lineTo(12, -10);
        ctx.moveTo(7.5, -14.5); ctx.lineTo(12, -10); ctx.lineTo(7.5, -5.5);
        ctx.moveTo(13, 1); ctx.lineTo(13, 5); ctx.quadraticCurveTo(13, 10, 8, 10); ctx.lineTo(-12, 10);
        ctx.moveTo(-7.5, 5.5); ctx.lineTo(-12, 10); ctx.lineTo(-7.5, 14.5);
        ctx.stroke();
        ctx.restore();

        if (a1 > 0.04) {
          ctx.save();
          ctx.translate(rightCx, cy - 3);
          ctx.scale(a1, a1);
          ctx.fillStyle = '#0c172b';
          ctx.strokeStyle = 'rgba(' + Math.min(255, ar + 70) + ',' + Math.min(255, ag + 70) + ',255,0.95)';
          ctx.lineWidth = 1.5;
          ctx.beginPath(); ctx.arc(0, 0, 8.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.font = '800 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
          ctx.fillStyle = '#f0f9ff';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('1', 0, 0.5);
          ctx.restore();
        }

        // Bottom active cyan dot (Loop)
        if (aL > 0.03) {
          ctx.save();
          ctx.shadowColor = 'rgba(' + ar + ',' + ag + ',' + ab + ',0.9)';
          ctx.shadowBlur = 10;
          ctx.fillStyle = '#e0f2fe';
          ctx.beginPath(); ctx.arc(rightCx, pillY + pillH - 17, 2.7 * aL, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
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
        key: 'lang', labelZh: '字幕语言', labelEn: 'Subtitle Track', type: 'select', defaultValue: 'en',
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
        <canvas id="cc-glow" width="240" height="240"></canvas>
        <div class="cc-menu open" id="cc-menu">
          <div class="cc-hi" id="cc-hi"></div>
          <button class="cc-opt" data-l="off" data-i="0">
            <span>Off</span>
            <svg class="cc-chk" width="15" height="15" viewBox="0 0 16 16" fill="none"><path d="M3.5 8.5L6.5 11.5L12.5 4.8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
          <button class="cc-opt active" data-l="en" data-i="1">
            <span>English</span>
            <svg class="cc-chk" width="15" height="15" viewBox="0 0 16 16" fill="none"><path d="M3.5 8.5L6.5 11.5L12.5 4.8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
          <button class="cc-opt" data-l="zh" data-i="2">
            <span>中文</span>
            <svg class="cc-chk" width="15" height="15" viewBox="0 0 16 16" fill="none"><path d="M3.5 8.5L6.5 11.5L12.5 4.8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
        </div>
        <button class="cc-btn on" id="cc-btn" aria-label="Toggle CC menu">
          <span class="cc-box mono">CC</span>
        </button>
      </div>
    `,
    css: `
      [data-theme="light"] { background: #f8f9fb; }
      .cc-wrap {
        position: relative;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 16px;
        user-select: none;
      }
      #cc-glow {
        position: absolute;
        left: 50%;
        top: 52%;
        width: 240px;
        height: 240px;
        transform: translate(-50%, -50%);
        pointer-events: none;
        z-index: 0;
      }
      .cc-menu {
        position: relative;
        z-index: 2;
        width: 196px;
        padding: 9px;
        border-radius: 22px;
        background: #ffffff;
        border: 1px solid rgba(15,23,42,0.065);
        box-shadow: 0 22px 52px rgba(15,23,42,0.095), 0 3px 10px rgba(15,23,42,0.04);
        display: flex;
        flex-direction: column;
        gap: 4px;
        transform-origin: bottom center;
        transition: transform 240ms cubic-bezier(0.34,1.4,0.64,1), opacity 180ms ease;
        transform: scale(0.88) translateY(10px);
        opacity: 0;
        pointer-events: none;
      }
      [data-theme="dark"] .cc-menu {
        background: #171b24;
        border-color: rgba(255,255,255,0.1);
        box-shadow: 0 22px 54px rgba(0,0,0,0.6);
      }
      .cc-menu.open {
        transform: scale(1) translateY(0);
        opacity: 1;
        pointer-events: auto;
      }
      .cc-hi {
        position: absolute;
        left: 9px;
        right: 9px;
        top: 9px;
        height: 44px;
        border-radius: 12px;
        background: color-mix(in srgb, var(--accent) 10%, #ffffff);
        border: 1px solid color-mix(in srgb, var(--accent) 22%, transparent);
        pointer-events: none;
        will-change: transform;
      }
      [data-theme="dark"] .cc-hi {
        background: color-mix(in srgb, var(--accent) 22%, #171b24);
      }
      .cc-opt {
        position: relative;
        z-index: 2;
        height: 44px;
        padding: 0 14px;
        border: none;
        border-radius: 12px;
        background: transparent;
        color: #334155;
        font-size: 13.5px;
        font-weight: 600;
        display: flex;
        align-items: center;
        justify-content: space-between;
        cursor: pointer;
        transition: color 180ms ease, background-color 160ms ease;
      }
      .cc-opt:hover:not(.active) {
        background: rgba(15,23,42,0.045);
      }
      [data-theme="dark"] .cc-opt { color: #cbd5e1; }
      [data-theme="dark"] .cc-opt:hover:not(.active) { background: rgba(255,255,255,0.05); }
      .cc-opt.active { color: var(--accent); font-weight: 700; }
      .cc-chk {
        opacity: 0;
        transform: scale(0.6);
        transition: opacity 180ms ease, transform 200ms cubic-bezier(0.34,1.5,0.64,1);
      }
      .cc-opt.active .cc-chk { opacity: 1; transform: scale(1); }
      .cc-btn {
        position: relative;
        z-index: 2;
        width: 70px;
        height: 42px;
        border-radius: 14px;
        border: 1px solid rgba(15,23,42,0.09);
        background: #ffffff;
        color: #475569;
        display: grid;
        place-items: center;
        cursor: pointer;
        box-shadow: 0 8px 22px rgba(15,23,42,0.08);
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
        box-shadow: 0 10px 26px color-mix(in srgb, var(--accent) 44%, transparent);
      }
      .cc-box {
        font-size: 11.5px;
        font-weight: 800;
        letter-spacing: 0.04em;
        padding: 2px 6px;
        border-radius: 5.5px;
        border: 1.6px solid currentColor;
        line-height: 1.1;
      }
    `,
    js: `
      const stg = document.getElementById('cc-stage');
      const gCv = document.getElementById('cc-glow');
      const gCtx = gCv.getContext('2d');
      const menu = document.getElementById('cc-menu');
      const hi = document.getElementById('cc-hi');
      const btn = document.getElementById('cc-btn');
      const opts = Array.from(stage.querySelectorAll('.cc-opt'));
      const idle = FORMA.createIdleController(stg, 2600);

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      gCv.width = 240 * dpr; gCv.height = 240 * dpr;
      gCtx.scale(dpr, dpr);

      const order = ['off', 'en', 'zh'];
      let lang = 'off';
      let open = false;
      const spY = new FORMA.Spring(0, { stiffness: 300, damping: 25 });
      const spOn = new FORMA.Spring(0, { stiffness: 180, damping: 22 });

      function sync() {
        const idx = Math.max(0, order.indexOf(lang));
        spY.set(idx * 48);
        spOn.set(lang !== 'off' ? 1 : 0);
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
          const next = String(params.lang || 'en');
          if (order.includes(next)) { lang = next; open = true; sync(); }
        }
      });

      let last = 0, step = 0;
      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle && elapsed - last > (step === 0 ? 0.72 : 1.45)) {
          last = elapsed;
          step++;
          if (step % 4 === 1) { open = true; lang = 'en'; }
          else if (step % 4 === 2) { open = true; lang = 'zh'; }
          else if (step % 4 === 3) { open = true; lang = 'off'; }
          else { open = false; lang = 'off'; }
          sync();
        }
        const y = spY.step(dt);
        const onA = FORMA.clamp(spOn.step(dt), 0, 1);
        hi.style.transform = 'translate3d(0,' + y.toFixed(1) + 'px,0)';

        gCtx.clearRect(0, 0, 240, 240);
        if (onA > 0.01) {
          const bg = gCtx.createRadialGradient(120, 200, 6, 120, 200, 74);
          bg.addColorStop(0, 'rgba(10,122,255,' + (0.20 * onA).toFixed(2) + ')');
          bg.addColorStop(1, 'rgba(10,122,255,0)');
          gCtx.fillStyle = bg;
          gCtx.beginPath(); gCtx.arc(120, 200, 74, 0, Math.PI * 2); gCtx.fill();
        }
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
      <div class="ap-wrap" id="ap-card">
        <canvas id="ap-cv" width="424" height="176" role="button" aria-label="AirPlay Cast"></canvas>
      </div>
    `,
    css: `
      [data-theme="dark"] { background: #040507; }
      .ap-wrap {
        position: relative;
        display: grid;
        place-items: center;
        user-select: none;
        touch-action: none;
      }
      #ap-cv {
        width: 424px;
        height: 176px;
        display: block;
        cursor: pointer;
      }
    `,
    js: `
      const cv = document.getElementById('ap-cv');
      const ctx = cv.getContext('2d');
      const idle = FORMA.createIdleController(cv, 3000);

      const W = 424, H = 176;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.scale(dpr, dpr);

      const pillW = 344, pillH = 92;
      const pillX = (W - pillW) / 2, pillY = (H - pillH) / 2;
      const icoCx = pillX + 46, icoCy = H / 2;
      const labels = ['Cast Device', 'Connecting...', 'Studio Display'];

      let state = 1; // 0 idle, 1 connecting, 2 connected
      let phaseT = 0;
      let hovered = false;
      const spS = new FORMA.Spring(1, { stiffness: 175, damping: 22 });
      const spOn = new FORMA.Spring(1, { stiffness: 180, damping: 22 });
      const spHov = new FORMA.Spring(0, { stiffness: 220, damping: 22 });

      function setState(s) {
        state = s;
        spS.set(s);
        spOn.set(s > 0 ? 1 : 0);
      }
      setState(1);

      cv.addEventListener('pointerenter', () => { hovered = true; spHov.set(1); });
      cv.addEventListener('pointerleave', () => { hovered = false; spHov.set(0); });
      cv.addEventListener('pointerdown', () => {
        idle.markInput();
        setState((state + 1) % 3);
        phaseT = 0;
      });

      function hexRgb(hex) {
        const h = String(hex || '#3b9eff').replace('#', '');
        const n = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16) || 0x3b9eff;
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      FORMA.createLoop(({ dt, elapsed }) => {
        const spd = Number(FORMA.params.pulseSpeed) || 1;
        phaseT += dt * spd;
        if (idle.idle) {
          if (state === 0 && phaseT > 1.0) { setState(1); phaseT = 0; }
          else if (state === 1 && phaseT > 1.25) { setState(2); phaseT = 0; }
          else if (state === 2 && phaseT > 1.6) { setState(0); phaseT = 0; }
        }

        const cur = spS.step(dt);
        const onA = FORMA.clamp(spOn.step(dt), 0, 1);
        const hov = FORMA.clamp(spHov.step(dt), 0, 1);
        const dark = FORMA.theme !== 'light';
        const [ar, ag, ab] = hexRgb(FORMA.params.accent || '#3b9eff');

        ctx.clearRect(0, 0, W, H);

        // Ambient sonar halo radiating behind the AirPlay icon
        const glowAmt = onA * (0.85 + hov * 0.25);
        if (glowAmt > 0.01) {
          const halo = ctx.createRadialGradient(icoCx, icoCy, 12, icoCx, icoCy, 78);
          halo.addColorStop(0, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.48 * glowAmt).toFixed(2) + ')');
          halo.addColorStop(0.5, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.16 * glowAmt).toFixed(2) + ')');
          halo.addColorStop(1, 'rgba(' + ar + ',' + ag + ',' + ab + ',0)');
          ctx.fillStyle = halo;
          ctx.beginPath(); ctx.arc(icoCx, icoCy, 78, 0, Math.PI * 2); ctx.fill();
        }

        // Pill chassis
        ctx.save();
        ctx.shadowColor = dark ? 'rgba(0,0,0,0.78)' : 'rgba(15,23,42,0.14)';
        ctx.shadowBlur = 36;
        ctx.shadowOffsetY = 14;
        const pg = ctx.createLinearGradient(0, pillY, 0, pillY + pillH);
        if (dark) { pg.addColorStop(0, '#161b26'); pg.addColorStop(1, '#0b0e15'); }
        else { pg.addColorStop(0, '#ffffff'); pg.addColorStop(1, '#f1f5f9'); }
        ctx.fillStyle = pg;
        ctx.beginPath(); ctx.roundRect(pillX, pillY, pillW, pillH, pillH / 2); ctx.fill();
        ctx.restore();

        // Pill rim border
        ctx.strokeStyle = onA > 0.1
          ? 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.16 + onA * 0.34 + hov * 0.14).toFixed(2) + ')'
          : (dark ? 'rgba(255,255,255,0.11)' : 'rgba(15,23,42,0.09)');
        ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.roundRect(pillX + 0.5, pillY + 0.5, pillW - 1, pillH - 1, pillH / 2); ctx.stroke();

        // Expanding subtle outer sonar ring around icon well when connecting/connected
        if (onA > 0.05) {
          const waveP = (elapsed * 0.9 * spd) % 1;
          const wr = 29 + waveP * 26;
          ctx.strokeStyle = 'rgba(' + ar + ',' + ag + ',' + ab + ',' + ((1 - waveP) * 0.42 * onA).toFixed(2) + ')';
          ctx.lineWidth = 1.3;
          ctx.beginPath(); ctx.arc(icoCx, icoCy, wr, 0, Math.PI * 2); ctx.stroke();
        }

        // Left circular AirPlay icon well
        const wellR = 29;
        ctx.save();
        if (onA > 0.1) {
          ctx.shadowColor = 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.55 * onA).toFixed(2) + ')';
          ctx.shadowBlur = 18;
        }
        ctx.fillStyle = onA > 0.1
          ? 'rgba(' + Math.round(ar * 0.35 + 14) + ',' + Math.round(ag * 0.35 + 24) + ',' + Math.round(ab * 0.45 + 44) + ',' + (0.4 + 0.52 * onA).toFixed(2) + ')'
          : (dark ? 'rgba(255,255,255,0.055)' : '#f1f5f9');
        ctx.beginPath(); ctx.arc(icoCx, icoCy, wellR, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = onA > 0.1
          ? 'rgba(' + Math.min(255, ar + 75) + ',' + Math.min(255, ag + 75) + ',255,' + (0.35 + 0.5 * onA).toFixed(2) + ')'
          : (dark ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.08)');
        ctx.lineWidth = 1.3;
        ctx.stroke();
        ctx.restore();

        // AirPlay 3 concentric radio arcs + bottom triangle
        ctx.save();
        ctx.translate(icoCx, icoCy + 1);
        ctx.lineCap = 'round';
        [5.5, 9.8, 14.2].forEach((r, i) => {
          let op = 0.42 - i * 0.08;
          let col = dark ? '#cbd5e1' : '#64748b';
          if (state === 1) {
            const p = (elapsed * 2.5 * spd - i * 0.28 + 10) % 1;
            const wave = Math.sin(FORMA.clamp(p, 0, 1) * Math.PI);
            op = 0.35 + wave * 0.65;
            col = i === 0 ? '#ffffff' : '#bae6fd';
          } else if (state === 2) {
            op = 0.8 + 0.2 * Math.sin(elapsed * 2.8 - i * 0.45);
            col = i === 0 ? '#ffffff' : i === 1 ? '#bae6fd' : 'rgb(' + ar + ',' + ag + ',' + ab + ')';
          }
          ctx.strokeStyle = col;
          ctx.globalAlpha = op;
          ctx.lineWidth = 2.0;
          ctx.beginPath();
          ctx.arc(0, 0, r, Math.PI * 0.78, Math.PI * 2.22);
          ctx.stroke();
        });
        ctx.globalAlpha = 0.7 + onA * 0.3;
        ctx.fillStyle = onA > 0.2 ? '#f8fcff' : (dark ? '#cbd5e1' : '#64748b');
        ctx.beginPath();
        ctx.moveTo(0, 2.5);
        ctx.lineTo(5.6, 10.5);
        ctx.lineTo(-5.6, 10.5);
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        // Clipped vertical sliding text labels
        ctx.save();
        ctx.beginPath();
        ctx.rect(pillX + 86, pillY + 22, pillW - 134, pillH - 44);
        ctx.clip();
        ctx.font = '600 17px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        labels.forEach((txt, idx) => {
          const diff = idx - cur;
          const op = FORMA.clamp(1 - Math.abs(diff) * 1.3, 0, 1);
          if (op > 0.01) {
            ctx.globalAlpha = op;
            ctx.fillStyle = dark ? '#f8fafc' : '#0f172a';
            ctx.fillText(txt, pillX + 94, H / 2 + diff * 22);
          }
        });
        ctx.restore();

        // Right status LED dot
        const dotX = pillX + pillW - 30, dotY = H / 2;
        ctx.save();
        if (onA > 0.1) {
          ctx.shadowColor = 'rgb(' + ar + ',' + ag + ',' + ab + ')';
          ctx.shadowBlur = 12;
          ctx.fillStyle = 'rgb(' + ar + ',' + ag + ',' + ab + ')';
          ctx.beginPath(); ctx.arc(dotX, dotY, 4.2, 0, Math.PI * 2); ctx.fill();
        } else {
          ctx.strokeStyle = dark ? 'rgba(148,163,184,0.42)' : 'rgba(100,116,139,0.42)';
          ctx.lineWidth = 1.6;
          ctx.beginPath(); ctx.arc(dotX, dotY, 3.8, 0, Math.PI * 2); ctx.stroke();
        }
        ctx.restore();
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
      <div class="pm-wrap" id="pm-btn">
        <canvas id="pm-cv" width="240" height="240" role="button" aria-label="Play Pause Morph"></canvas>
      </div>
    `,
    css: `
      .pm-wrap {
        position: relative;
        display: grid;
        place-items: center;
        user-select: none;
        touch-action: none;
      }
      #pm-cv {
        width: 240px;
        height: 240px;
        display: block;
        cursor: pointer;
      }
    `,
    js: `
      const cv = document.getElementById('pm-cv');
      const ctx = cv.getContext('2d');
      const idle = FORMA.createIdleController(cv, 2500);

      const S = 240, C = S / 2;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = S * dpr; cv.height = S * dpr;
      ctx.scale(dpr, dpr);

      const playA  = [[-12, -16], [2.5, -7.8], [2.5, 7.8], [-12, 16]];
      const playB  = [[2.5, -7.8],[17, 0],     [17, 0],    [2.5, 7.8]];
      const pauseA = [[-12, -15], [-3.8, -15], [-3.8, 15], [-12, 15]];
      const pauseB = [[3.8, -15], [12, -15],   [12, 15],   [3.8, 15]];

      let playing = true;
      let hovered = false;
      const spM = new FORMA.Spring(1, { stiffness: 220, damping: 20 });
      const spRingAlpha = new FORMA.Spring(1, { stiffness: 165, damping: 20 });
      const spPress = new FORMA.Spring(1, { stiffness: 320, damping: 20 });
      let ringProg = 0.14;

      function setPlaying(p) {
        playing = p;
        spM.set(p ? 1 : 0);
        spRingAlpha.set(p ? 1 : 0);
        spPress.snap(0.92);
        spPress.set(hovered ? 1.03 : 1);
        if (p) ringProg = 0.12;
      }
      setPlaying(true);

      cv.addEventListener('pointerenter', () => { hovered = true; spPress.set(1.03); });
      cv.addEventListener('pointerleave', () => { hovered = false; spPress.set(1); });
      cv.addEventListener('click', () => {
        idle.markInput();
        setPlaying(!playing);
      });

      function hexToRgb(hex) {
        const clean = String(hex || '#0a7aff').replace('#', '');
        const n = parseInt(clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean, 16) || 0x0a7aff;
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      let last = 0;
      FORMA.createLoop(({ dt, elapsed }) => {
        spM.stiffness = Number(FORMA.params.stiffness) || 220;
        if (idle.idle) {
          if (playing && elapsed - last > 2.2) { last = elapsed; setPlaying(false); }
          else if (!playing && elapsed - last > 1.3) { last = elapsed; setPlaying(true); }
        }
        const m = FORMA.clamp(spM.step(dt), 0, 1);
        const ra = FORMA.clamp(spRingAlpha.step(dt), 0, 1);
        const sc = spPress.step(dt);
        if (playing) ringProg = (ringProg + dt * 0.34) % 1;

        const dark = FORMA.theme === 'dark';
        const [ar, ag, ab] = hexToRgb(FORMA.params.accent || '#0a7aff');
        ctx.clearRect(0, 0, S, S);

        // Soft outer luminous halo ring
        const haloR = 86;
        ctx.save();
        ctx.shadowColor = dark ? 'rgba(0,0,0,0.52)' : 'rgba(15,23,42,0.08)';
        ctx.shadowBlur = 32;
        ctx.shadowOffsetY = 12;
        ctx.fillStyle = dark ? 'rgba(23,27,36,0.9)' : 'rgba(255,255,255,0.92)';
        ctx.beginPath(); ctx.arc(C, C, haloR, 0, Math.PI * 2); ctx.fill();
        ctx.restore();

        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.055)';
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.arc(C, C, haloR, 0, Math.PI * 2); ctx.stroke();

        // Subtle track ring
        const ringR = 80;
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.10)' : 'rgba(15,23,42,0.075)';
        ctx.lineWidth = 2.8;
        ctx.beginPath(); ctx.arc(C, C, ringR, 0, Math.PI * 2); ctx.stroke();

        // Active blue progress arc + luminous comet tip
        if (ra > 0.01) {
          const startA = -Math.PI / 2;
          const endA = startA + ringProg * Math.PI * 2 * ra;
          ctx.save();
          ctx.strokeStyle = 'rgba(' + ar + ',' + ag + ',' + ab + ',' + ra.toFixed(2) + ')';
          ctx.lineWidth = 3.2;
          ctx.lineCap = 'round';
          ctx.shadowColor = 'rgba(' + ar + ',' + ag + ',' + ab + ',0.55)';
          ctx.shadowBlur = 10;
          ctx.beginPath(); ctx.arc(C, C, ringR, startA, endA); ctx.stroke();

          const tx = C + Math.cos(endA) * ringR;
          const ty = C + Math.sin(endA) * ringR;
          ctx.fillStyle = 'rgba(' + ar + ',' + ag + ',' + ab + ',' + ra.toFixed(2) + ')';
          ctx.beginPath(); ctx.arc(tx, ty, 4.2, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
        }

        // Inner crisp porcelain circular disc button
        ctx.save();
        ctx.translate(C, C);
        ctx.scale(sc, sc);

        ctx.save();
        ctx.shadowColor = ra > 0.2
          ? 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.20 * ra).toFixed(2) + ')'
          : (dark ? 'rgba(0,0,0,0.58)' : 'rgba(15,23,42,0.10)');
        ctx.shadowBlur = 28;
        ctx.shadowOffsetY = 10;
        ctx.fillStyle = dark ? '#171b24' : '#ffffff';
        ctx.beginPath(); ctx.arc(0, 0, 62, 0, Math.PI * 2); ctx.fill();
        ctx.restore();

        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.1)' : 'rgba(15,23,42,0.06)';
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.arc(0, 0, 62, 0, Math.PI * 2); ctx.stroke();

        // Dual-polygon vertex-interpolated Play <-> Pause glyph
        const baseRgb = dark ? [248, 250, 252] : [15, 23, 42];
        const fillCol = 'rgb(' +
          Math.round(FORMA.lerp(baseRgb[0], ar, m)) + ',' +
          Math.round(FORMA.lerp(baseRgb[1], ag, m)) + ',' +
          Math.round(FORMA.lerp(baseRgb[2], ab, m)) + ')';
        ctx.fillStyle = fillCol;
        [
          [playA, pauseA],
          [playB, pauseB],
        ].forEach(([a, b]) => {
          ctx.beginPath();
          for (let i = 0; i < 4; i++) {
            const x = FORMA.lerp(a[i][0], b[i][0], m);
            const y = FORMA.lerp(a[i][1], b[i][1], m);
            if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          ctx.closePath();
          ctx.fill();
        });
        ctx.restore();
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
          <canvas id="mp-dcv" width="52" height="52"></canvas>
        </div>
        <div class="mp-meta">
          <div class="mp-title">Nocturne 04</div>
          <div class="mp-artist">Ambient</div>
        </div>
        <div class="mp-eq" id="mp-eq"><i></i><i></i><i></i></div>
        <button class="mp-btn" id="mp-play" aria-label="Play pause">
          <svg id="mp-ico" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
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
      [data-theme="dark"] { background: #050608; }
      .mp-bar {
        position: relative;
        width: 416px;
        height: 82px;
        padding: 0 18px 0 15px;
        border-radius: 99px;
        background: linear-gradient(180deg, #161b26 0%, #0a0d14 100%);
        border: 1px solid rgba(255,255,255,0.105);
        box-shadow: 0 28px 66px rgba(0,0,0,0.76), inset 0 1px 0 rgba(255,255,255,0.09);
        display: flex;
        align-items: center;
        gap: 15px;
        overflow: visible;
        cursor: pointer;
        touch-action: none;
        user-select: none;
      }
      [data-theme="light"] .mp-bar {
        background: #ffffff;
        border-color: rgba(15,23,42,0.09);
        box-shadow: 0 18px 42px rgba(15,23,42,0.1);
      }
      .mp-disc {
        width: 52px;
        height: 52px;
        border-radius: 50%;
        flex-shrink: 0;
        background: #090c14;
        border: 1px solid rgba(255,255,255,0.12);
        box-shadow: 0 0 20px color-mix(in srgb, var(--accent) 30%, transparent);
        overflow: hidden;
      }
      #mp-dcv { width: 52px; height: 52px; display: block; }
      .mp-meta { flex: 1; min-width: 0; }
      .mp-title {
        font-size: 15px;
        font-weight: 600;
        color: #f8fafc;
        letter-spacing: -0.01em;
      }
      [data-theme="light"] .mp-title { color: #0f172a; }
      .mp-artist {
        font-size: 11.5px;
        color: rgba(148,163,184,0.72);
        margin-top: 2px;
      }
      .mp-eq {
        display: flex;
        align-items: center;
        gap: 3.5px;
        height: 20px;
        margin-right: 6px;
      }
      .mp-eq i {
        display: block;
        width: 3px;
        border-radius: 99px;
        background: var(--accent);
        box-shadow: 0 0 9px color-mix(in srgb, var(--accent) 68%, transparent);
        height: 5px;
      }
      .mp-btn {
        width: 44px;
        height: 44px;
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
        left: 34px;
        right: 34px;
        bottom: 0;
        height: 10px;
        cursor: ew-resize;
        touch-action: none;
      }
      .mp-fill {
        position: absolute;
        left: 0;
        bottom: 0;
        height: 2.4px;
        border-radius: 99px;
        background: linear-gradient(90deg, color-mix(in srgb, var(--accent) 35%, transparent), var(--accent) 75%, #e0f2fe);
        box-shadow: 0 0 12px var(--accent);
        pointer-events: none;
      }
      .mp-glow {
        position: absolute;
        bottom: -9px;
        width: 68px;
        height: 18px;
        border-radius: 50%;
        transform: translateX(-50%);
        background: radial-gradient(circle, color-mix(in srgb, var(--accent) 48%, transparent) 0%, transparent 72%);
        filter: blur(7px);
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
      dcv.width = 52 * dpr; dcv.height = 52 * dpr; dctx.scale(dpr, dpr);

      let playing = true, prog = 0.28, down = false, moved = false, startX = 0, spin = 0;

      function syncIcon() {
        ico.innerHTML = playing
          ? '<rect x="6" y="4" width="4.5" height="16" rx="1.5"/><rect x="13.5" y="4" width="4.5" height="16" rx="1.5"/>'
          : '<path d="M7 4.8L20 12L7 19.2Z"/>';
      }
      playBtn.addEventListener('click', (e) => { e.stopPropagation(); idle.markInput(); playing = !playing; syncIcon(); });

      function setScrub(e) {
        const r = scrub.getBoundingClientRect();
        prog = FORMA.clamp((e.clientX - r.left) / r.width, 0.04, 0.98);
      }
      bar.addEventListener('pointerdown', (e) => {
        if (e.target.closest('#mp-play')) return;
        down = true; moved = false; startX = e.clientX;
        idle.markInput();
        bar.setPointerCapture(e.pointerId);
      });
      bar.addEventListener('pointermove', (e) => {
        if (!down) return;
        if (Math.abs(e.clientX - startX) > 4) moved = true;
        if (moved) { idle.markInput(); setScrub(e); }
      });
      window.addEventListener('pointerup', () => {
        if (down && !moved) { playing = !playing; syncIcon(); }
        down = false;
      });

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
            ? (5 + (0.5 + 0.5 * Math.sin(elapsed * (5.4 + i * 1.8) + i * 1.3)) * 13 * energy)
            : 3;
          b.style.height = FORMA.clamp(h, 3, 20).toFixed(1) + 'px';
          b.style.opacity = playing ? '1' : '0.35';
        });

        const pct = (prog * 100).toFixed(2) + '%';
        fill.style.width = pct;
        glow.style.left = pct;

        dctx.clearRect(0, 0, 52, 52);
        dctx.save();
        dctx.translate(26, 26);
        dctx.rotate(spin);
        dctx.strokeStyle = 'rgba(148,163,184,0.22)';
        dctx.lineWidth = 1.1;
        [12, 18.5].forEach((r) => {
          dctx.beginPath(); dctx.arc(0, 0, r, 0, Math.PI * 2); dctx.stroke();
        });
        dctx.strokeStyle = accent;
        dctx.lineWidth = 1.8;
        dctx.lineCap = 'round';
        dctx.beginPath(); dctx.arc(0, 0, 16.5, 0, Math.PI * 0.85); dctx.stroke();
        dctx.fillStyle = '#bae6fd';
        dctx.beginPath(); dctx.arc(0, 0, 4.2, 0, Math.PI * 2); dctx.fill();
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
        <div class="zl-arc-box" id="zl-arc">
          <canvas id="zl-cv" width="448" height="172"></canvas>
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
        gap: 12px;
        user-select: none;
      }
      .zl-arc-box {
        position: relative;
        width: 448px;
        height: 172px;
        cursor: ew-resize;
        touch-action: none;
      }
      #zl-cv { width: 448px; height: 172px; display: block; }
      .zl-tip {
        position: absolute;
        transform: translate(-50%, -50%);
        font-size: 12px;
        font-weight: 800;
        color: #0f172a;
        background: #ffffff;
        border: 1px solid rgba(15,23,42,0.08);
        padding: 4px 11px;
        border-radius: 99px;
        box-shadow: 0 6px 16px rgba(15,23,42,0.12);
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
        grid-template-columns: repeat(4, 56px);
        gap: 6px;
        padding: 6px;
        border-radius: 99px;
        background: #f8fafc;
        border: 1px solid rgba(15,23,42,0.07);
        box-shadow: 0 14px 32px rgba(15,23,42,0.085), inset 0 1px 2px rgba(15,23,42,0.04);
      }
      [data-theme="dark"] .zl-dial {
        background: #141720;
        border-color: rgba(255,255,255,0.09);
      }
      .zl-ring {
        position: absolute;
        top: 6px;
        left: 6px;
        width: 56px;
        height: 44px;
        border-radius: 99px;
        background: #ffffff;
        border: 1.8px solid var(--accent);
        box-shadow: 0 4px 14px color-mix(in srgb, var(--accent) 28%, transparent);
        pointer-events: none;
        will-change: transform;
      }
      [data-theme="dark"] .zl-ring { background: #1e2433; }
      .zl-btn {
        position: relative;
        z-index: 2;
        width: 56px;
        height: 44px;
        border-radius: 99px;
        border: none;
        background: transparent;
        color: #64748b;
        font-size: 13px;
        font-weight: 700;
        cursor: pointer;
        transition: color 180ms ease;
      }
      .zl-btn.active { color: var(--accent); font-weight: 800; }
    `,
    js: `
      const frame = document.getElementById('zl-frame');
      const arcBox = document.getElementById('zl-arc');
      const cv = document.getElementById('zl-cv');
      const ctx = cv.getContext('2d');
      const tip = document.getElementById('zl-tip');
      const ring = document.getElementById('zl-ring');
      const btns = Array.from(stage.querySelectorAll('.zl-btn'));
      const idle = FORMA.createIdleController(frame, 2500);

      const W = 448, H = 172, CX = W / 2, CY = 252;
      const R_OUT = 196, R_IN = 150;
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

      function scrubArc(e) {
        const r = arcBox.getBoundingClientRect();
        const u = FORMA.clamp((e.clientX - (r.left + 80)) / (r.width - 160), 0.02, 0.98);
        const val = 0.5 * Math.pow(10, u); // log scale 0.5x -> 5.0x
        spU.set(u);
        spVal.set(val);
        let best = stops[0], bestD = 9;
        stops.forEach((s) => { const d = Math.abs(s.u - u); if (d < bestD) { bestD = d; best = s; } });
        cur = best.k;
        spIdx.set(best.idx);
        btns.forEach((b) => {
          const on = b.dataset.z === cur;
          b.classList.toggle('active', on);
          b.textContent = on ? (val.toFixed(1) + '×') : b.dataset.z;
        });
      }

      btns.forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); idle.markInput(); setZoom(b.dataset.z); }));
      let down = false;
      arcBox.addEventListener('pointerdown', (e) => { down = true; idle.markInput(); arcBox.setPointerCapture(e.pointerId); scrubArc(e); });
      arcBox.addEventListener('pointermove', (e) => { idle.markInput(); if (down || e.buttons === 0) scrubArc(e); });
      window.addEventListener('pointerup', () => { down = false; });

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

        ring.style.transform = 'translate3d(' + (idx * 62).toFixed(2) + 'px,0,0)';

        ctx.clearRect(0, 0, W, H);

        ctx.save();
        ctx.beginPath();
        ctx.arc(CX, CY, R_OUT, A_START, A_END);
        ctx.arc(CX, CY, R_IN, A_END, A_START, true);
        ctx.closePath();
        ctx.fillStyle = dark ? '#141720' : '#f8fafc';
        ctx.fill();
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.1)' : 'rgba(15,23,42,0.08)';
        ctx.lineWidth = 1.2;
        ctx.stroke();

        const curA = FORMA.lerp(A_START, A_END, u);
        ctx.strokeStyle = accent;
        ctx.lineWidth = 2.6;
        ctx.globalAlpha = 0.58;
        ctx.beginPath();
        ctx.arc(CX, CY, R_OUT - 1.3, A_START, curA);
        ctx.stroke();
        ctx.globalAlpha = 1;

        const totalTicks = 32;
        for (let i = 0; i <= totalTicks; i++) {
          const tu = i / totalTicks;
          const a = FORMA.lerp(A_START, A_END, tu);
          const major = i % 8 === 0;
          const r1 = R_OUT - 5;
          const r2 = major ? R_OUT - 19 : R_OUT - 11;
          ctx.strokeStyle = dark ? 'rgba(203,213,225,0.35)' : (major ? '#94a3b8' : '#cbd5e1');
          ctx.lineWidth = major ? 1.4 : 1.05;
          ctx.beginPath();
          ctx.moveTo(CX + Math.cos(a) * r1, CY + Math.sin(a) * r1);
          ctx.lineTo(CX + Math.cos(a) * r2, CY + Math.sin(a) * r2);
          ctx.stroke();
        }

        ctx.fillStyle = dark ? 'rgba(148,163,184,0.65)' : '#94a3b8';
        ctx.font = '700 10.5px ui-monospace, monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        stops.forEach((s) => {
          const a = FORMA.lerp(A_START, A_END, s.u);
          const rt = R_IN + 13;
          ctx.fillText(s.k, CX + Math.cos(a) * rt, CY + Math.sin(a) * rt);
        });

        const nx1 = CX + Math.cos(curA) * (R_IN + 2);
        const ny1 = CY + Math.sin(curA) * (R_IN + 2);
        const nx2 = CX + Math.cos(curA) * (R_OUT + 4);
        const ny2 = CY + Math.sin(curA) * (R_OUT + 4);
        const ng = ctx.createRadialGradient((nx1 + nx2) / 2, (ny1 + ny2) / 2, 1, (nx1 + nx2) / 2, (ny1 + ny2) / 2, 24);
        ng.addColorStop(0, 'rgba(10,122,255,0.38)');
        ng.addColorStop(1, 'rgba(10,122,255,0)');
        ctx.fillStyle = ng;
        ctx.beginPath(); ctx.arc((nx1 + nx2) / 2, (ny1 + ny2) / 2, 24, 0, Math.PI * 2); ctx.fill();

        ctx.strokeStyle = accent;
        ctx.lineWidth = 3.2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(nx1, ny1);
        ctx.lineTo(nx2, ny2);
        ctx.stroke();
        ctx.restore();

        const tipR = R_OUT + 22;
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
        <canvas id="tr-cv" width="448" height="112"></canvas>
        <div class="tr-box" id="tr-box">
          <div class="tr-handle l" id="tr-hl"><i></i></div>
          <div class="tr-handle r" id="tr-hr"><i></i></div>
        </div>
        <div class="tr-head-line" id="tr-ph"></div>
      </div>
    `,
    css: `
      [data-theme="dark"] { background: #050608; }
      .tr-strip {
        position: relative;
        width: 448px;
        height: 112px;
        border-radius: 18px;
        background: linear-gradient(180deg, #111520 0%, #080a10 100%);
        border: 1px solid rgba(255,255,255,0.09);
        box-shadow: 0 28px 66px rgba(0,0,0,0.76), inset 0 1px 0 rgba(255,255,255,0.07);
        touch-action: none;
        user-select: none;
        cursor: ew-resize;
      }
      [data-theme="light"] .tr-strip {
        background: #0f172a;
        border-color: rgba(15,23,42,0.14);
        box-shadow: 0 18px 42px rgba(15,23,42,0.18);
      }
      #tr-cv {
        width: 448px;
        height: 112px;
        border-radius: 18px;
        display: block;
        pointer-events: none;
      }
      .tr-box {
        position: absolute;
        top: 0;
        bottom: 0;
        border-top: 2.5px solid var(--accent);
        border-bottom: 2.5px solid var(--accent);
        box-shadow:
          0 0 38px color-mix(in srgb, var(--accent) 42%, transparent),
          inset 0 0 26px color-mix(in srgb, var(--accent) 22%, transparent);
        border-radius: 10px;
        pointer-events: none;
      }
      .tr-handle {
        position: absolute;
        top: -2.5px;
        bottom: -2.5px;
        width: 14px;
        background: linear-gradient(180deg, #93c5fd 0%, var(--accent) 45%, #1d4ed8 100%);
        box-shadow: 0 0 20px color-mix(in srgb, var(--accent) 80%, transparent);
        pointer-events: auto;
        cursor: ew-resize;
        display: grid;
        place-items: center;
      }
      .tr-handle i {
        width: 2px;
        height: 24px;
        border-radius: 2px;
        background: rgba(255,255,255,0.92);
      }
      .tr-handle.l { left: -2px; border-radius: 8px 2px 2px 8px; }
      .tr-handle.r { right: -2px; border-radius: 2px 8px 8px 2px; }
      .tr-head-line {
        position: absolute;
        top: 2px;
        bottom: 2px;
        width: 2.2px;
        border-radius: 2px;
        background: #f0f9ff;
        box-shadow: 0 0 12px #38bdf8, 0 0 4px #ffffff;
        pointer-events: none;
        transform: translateX(-50%);
      }
    `,
    js: `
      const strip = document.getElementById('tr-strip');
      const cv = document.getElementById('tr-cv');
      const ctx = cv.getContext('2d');
      const box = document.getElementById('tr-box');
      const ph = document.getElementById('tr-ph');
      const idle = FORMA.createIdleController(strip, 2600);

      const W = 448, H = 112, N = 64;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.scale(dpr, dpr);

      const heights = Array.from({ length: N }, (_, i) => {
        const u = i / (N - 1);
        const env = 0.56 + 0.44 * Math.sin(u * Math.PI);
        const raw = 0.48 + Math.abs(Math.sin(i * 0.62) * 0.36 + Math.cos(i * 0.27) * 0.18) + (i % 3 === 0 ? 0.09 : 0);
        return FORMA.clamp(raw * env, 0.28, 0.94);
      });

      const spL = new FORMA.Spring(0.14, { stiffness: 230, damping: 23 });
      const spR = new FORMA.Spring(0.84, { stiffness: 230, damping: 23 });
      let drag = 0, playT = 0.22;

      strip.addEventListener('pointerdown', (e) => {
        idle.markInput();
        const r = strip.getBoundingClientRect();
        const p = FORMA.clamp((e.clientX - r.left) / r.width, 0.04, 0.96);
        const dL = Math.abs(p - spL.value), dR = Math.abs(p - spR.value);
        drag = dL <= dR ? 1 : 2;
        const minS = (Number(FORMA.params.minSpan) || 22) / 100;
        if (drag === 1) spL.set(Math.min(p, spR.target - minS));
        else spR.set(Math.max(p, spL.target + minS));
        strip.setPointerCapture(e.pointerId);
      });
      strip.addEventListener('pointermove', (e) => {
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
          const cycle = elapsed * 0.95;
          const leftT = 0.20 + Math.sin(cycle) * 0.14;
          const rightT = 0.78 - Math.cos(cycle * 0.85) * 0.16;
          spL.set(FORMA.clamp(leftT, 0.06, 0.40));
          spR.set(FORMA.clamp(rightT, 0.58, 0.94));
        }
        const l = spL.step(dt), r = spR.step(dt);
        const accent = String(FORMA.params.accent || '#3b9eff');

        box.style.left = (l * 100).toFixed(2) + '%';
        box.style.width = ((r - l) * 100).toFixed(2) + '%';

        playT = (playT + dt * 0.42) % 1;
        const phU = l + playT * (r - l);
        ph.style.left = (phU * 100).toFixed(2) + '%';

        ctx.clearRect(0, 0, W, H);
        const pad = 16, gap = (W - pad * 2) / N;
        for (let i = 0; i < N; i++) {
          const x = pad + i * gap + gap * 0.5;
          const u = x / W;
          const inside = u >= l + 0.015 && u <= r - 0.015;
          const bh = heights[i] * (H - 26);
          if (inside) {
            const g = ctx.createLinearGradient(0, H / 2 - bh / 2, 0, H / 2 + bh / 2);
            g.addColorStop(0, '#f0f9ff');
            g.addColorStop(0.5, '#cbdcf7');
            g.addColorStop(1, accent);
            ctx.fillStyle = g;
            ctx.globalAlpha = 0.94;
          } else {
            ctx.fillStyle = 'rgba(148,163,184,0.20)';
            ctx.globalAlpha = 1;
          }
          ctx.beginPath();
          ctx.roundRect(x - 1.35, H / 2 - bh / 2, 2.7, bh, 1.35);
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
    summaryZh: '25 根无边框液态蓝光声学胶囊柱与微弱地面倒影，平滑巡航的高斯波峰可随指针实时共振放大。',
    summaryEn: 'Borderless floating cobalt-blue acoustic capsule bars with soft floor reflections and a cursor-steered Gaussian wave packet.',
    tags: ['暗黑质感', '光学材质'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '声波光色', labelEn: 'Wave Color', type: 'color', defaultValue: '#3b9eff' },
      { key: 'amplitude', labelZh: '基础振幅', labelEn: 'Amplitude', type: 'range', defaultValue: 1, min: 0.4, max: 1.4, step: 0.05 },
      { key: 'resonance', labelZh: '波峰聚焦', labelEn: 'Peak Boost', type: 'range', defaultValue: 1.25, min: 0.4, max: 2, step: 0.1 },
    ],
    html: `
      <div class="pw-stage" id="pw-card">
        <canvas id="pw-cv" width="468" height="260"></canvas>
      </div>
    `,
    css: `
      [data-theme="dark"] { background: #050608; }
      .pw-stage {
        width: 468px;
        height: 260px;
        cursor: ew-resize;
        touch-action: none;
        display: grid;
        place-items: center;
        user-select: none;
      }
      #pw-cv {
        width: 468px;
        height: 260px;
        display: block;
      }
    `,
    js: `
      const card = document.getElementById('pw-card');
      const cv = document.getElementById('pw-cv');
      const ctx = cv.getContext('2d');
      const idle = FORMA.createIdleController(card, 2400);

      const W = 468, H = 260, N = 25;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.scale(dpr, dpr);

      const spPeak = new FORMA.Spring(0.32, { stiffness: 155, damping: 19 });
      const spBoost = new FORMA.Spring(1, { stiffness: 190, damping: 20 });
      const barSprings = Array.from({ length: N }, () => new FORMA.Spring(22, { stiffness: 215, damping: 17 }));

      function move(e) {
        const r = cv.getBoundingClientRect();
        spPeak.set(FORMA.clamp((e.clientX - r.left) / r.width, 0.08, 0.92));
        spBoost.set(1.26);
      }
      card.addEventListener('pointermove', (e) => { idle.markInput(); move(e); });
      card.addEventListener('pointerdown', (e) => { idle.markInput(); move(e); spBoost.snap(1.42); spBoost.set(1.26); });
      card.addEventListener('pointerleave', () => { spBoost.set(1); });

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          spPeak.set(0.5 + Math.sin(elapsed * 0.95 - 0.8) * 0.34);
          spBoost.set(1);
        }
        const pk = spPeak.step(dt);
        const boost = spBoost.step(dt);
        const amp = Number(FORMA.params.amplitude) || 1;
        const res = Number(FORMA.params.resonance) || 1.25;
        const accent = String(FORMA.params.accent || '#3b9eff');

        ctx.clearRect(0, 0, W, H);
        const padX = 24;
        const span = W - padX * 2;
        const step = span / (N - 1);
        const bw = 9.5;
        const midY = H * 0.48;

        // Luminous atmospheric glow behind active wave crest
        const peakX = padX + pk * span;
        const glow = ctx.createRadialGradient(peakX, midY, 8, peakX, midY, 136);
        glow.addColorStop(0, 'rgba(59,158,255,0.32)');
        glow.addColorStop(0.55, 'rgba(59,158,255,0.10)');
        glow.addColorStop(1, 'rgba(59,158,255,0)');
        ctx.fillStyle = glow;
        ctx.beginPath(); ctx.arc(peakX, midY, 136, 0, Math.PI * 2); ctx.fill();

        for (let i = 0; i < N; i++) {
          const u = i / (N - 1);
          const dist = u - pk;
          const gauss = Math.exp(-(dist * dist) / 0.045);
          const ripple = 0.86 + 0.14 * Math.sin(elapsed * 4.4 + i * 0.55);
          const targetH = 12 + (gauss * 124 * res * amp * boost * ripple) + (1 - gauss) * 9 * Math.abs(Math.sin(elapsed * 2.1 + i));
          barSprings[i].set(FORMA.clamp(targetH, 10, 174));
          const h = barSprings[i].step(dt);
          const x = padX + i * step - bw / 2;

          // Rich icy-white center to cobalt-blue capsule gradient
          const g = ctx.createLinearGradient(x, midY - h / 2, x, midY + h / 2);
          g.addColorStop(0, '#c8e9ff');
          g.addColorStop(0.24, '#7cc6ff');
          g.addColorStop(0.52, accent);
          g.addColorStop(0.84, '#1d4ed8');
          g.addColorStop(1, '#172554');

          ctx.save();
          ctx.globalAlpha = 0.24 + gauss * 0.76;
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.roundRect(x, midY - h / 2, bw, h, bw / 2);
          ctx.fill();

          if (h > 18) {
            ctx.fillStyle = 'rgba(255,255,255,' + (0.34 * gauss).toFixed(2) + ')';
            ctx.beginPath();
            ctx.roundRect(x + 1.8, midY - h / 2 + 2.5, bw - 3.6, Math.min(12, h * 0.24), 2.5);
            ctx.fill();
          }

          // Subtle glossy floor reflection underneath
          const refH = h * 0.25;
          const refY = midY + 76;
          const rg = ctx.createLinearGradient(0, refY, 0, refY + refH);
          rg.addColorStop(0, accent);
          rg.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.globalAlpha = 0.18 * gauss;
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
        <canvas id="apb-cv" width="520" height="230"></canvas>
        <div class="apb-pill">
          <div class="apb-txt">
            <div class="apb-word">Clarity</div>
            <div class="apb-ipa mono" id="apb-ipa">/ˈklær.ə.ti/</div>
          </div>
          <div class="apb-ring">
            <button class="apb-btn" id="apb-btn" aria-label="Pronounce Clarity">
              <svg width="31" height="31" viewBox="0 0 24 24" fill="none">
                <path d="M11.6 5.8L7.4 9.2H4.2C3.5 9.2 3 9.8 3 10.5V13.5C3 14.2 3.5 14.8 4.2 14.8H7.4L11.6 18.2C12.3 18.7 13.3 18.2 13.3 17.3V6.7C13.3 5.8 12.3 5.3 11.6 5.8Z" fill="#ffffff"/>
                <path id="apb-iw1" d="M15.8 9.2a4 4 0 0 1 0 5.6" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round"/>
                <path id="apb-iw2" d="M18.4 7.0a7 7 0 0 1 0 10.0" stroke="#ffffff" stroke-width="1.65" stroke-linecap="round" opacity="0.72"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    `,
    css: `
      [data-theme="light"] { background: #f8f9fb; }
      .apb-stage {
        position: relative;
        width: 520px;
        height: 230px;
        display: grid;
        place-items: center;
        cursor: pointer;
        user-select: none;
      }
      #apb-cv {
        position: absolute;
        inset: 0;
        width: 520px;
        height: 230px;
        pointer-events: none;
      }
      .apb-pill {
        position: relative;
        z-index: 2;
        width: 368px;
        height: 102px;
        padding: 0 14px 0 36px;
        border-radius: 99px;
        background: #ffffff;
        border: 1px solid rgba(15,23,42,0.07);
        box-shadow: 0 24px 56px rgba(15,23,42,0.095), 0 3px 10px rgba(15,23,42,0.04);
        display: flex;
        align-items: center;
        justify-content: space-between;
        transform: translateX(-22px);
      }
      [data-theme="dark"] .apb-pill {
        background: #171b24;
        border-color: rgba(255,255,255,0.1);
        box-shadow: 0 24px 56px rgba(0,0,0,0.62);
      }
      .apb-txt { display: flex; flex-direction: column; gap: 3px; }
      .apb-word {
        font-size: 26px;
        font-weight: 700;
        letter-spacing: -0.025em;
        color: #0f172a;
      }
      [data-theme="dark"] .apb-word { color: #f8fafc; }
      .apb-ipa {
        font-size: 15px;
        color: #64748b;
        transition: opacity 180ms ease;
      }
      .apb-ring {
        width: 76px;
        height: 76px;
        border-radius: 50%;
        padding: 4px;
        border: 1.5px solid color-mix(in srgb, var(--accent) 26%, transparent);
        background: rgba(255,255,255,0.75);
        display: grid;
        place-items: center;
        flex-shrink: 0;
      }
      [data-theme="dark"] .apb-ring { background: rgba(15,23,42,0.45); }
      .apb-btn {
        width: 66px;
        height: 66px;
        border-radius: 50%;
        border: none;
        background: radial-gradient(circle at 32% 28%, #60a5fa 0%, var(--accent) 52%, #1d4ed8 100%);
        color: #ffffff;
        display: grid;
        place-items: center;
        cursor: pointer;
        box-shadow:
          0 10px 28px color-mix(in srgb, var(--accent) 56%, transparent),
          inset 0 1.5px 2.5px rgba(255,255,255,0.5);
        will-change: transform;
      }
    `,
    js: `
      const card = document.getElementById('apb-card');
      const btn = document.getElementById('apb-btn');
      const ipa = document.getElementById('apb-ipa');
      const iw1 = document.getElementById('apb-iw1');
      const iw2 = document.getElementById('apb-iw2');
      const cv = document.getElementById('apb-cv');
      const ctx = cv.getContext('2d');
      const idle = FORMA.createIdleController(card, 2600);

      const W = 520, H = 230;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.scale(dpr, dpr);

      let speakingT = 0.25, speaking = true;
      const spScale = new FORMA.Spring(1, { stiffness: 320, damping: 18 });

      function speak() {
        speaking = true;
        speakingT = 0.08;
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

        if (idle.idle && elapsed - lastAuto > 1.55) {
          lastAuto = elapsed;
          speak();
        }
        if (speaking) {
          speakingT += dt * spd;
          if (speakingT > 1.45) speaking = false;
        }
        const sc = spScale.step(dt);
        btn.style.transform = 'scale(' + sc.toFixed(3) + ')';
        iw1.style.opacity = speaking ? (0.55 + 0.45 * Math.sin(speakingT * 11)).toFixed(2) : '0.85';
        iw2.style.opacity = speaking ? (0.35 + 0.65 * Math.sin(speakingT * 11 - 0.8)).toFixed(2) : '0.42';

        const ox = 370, oy = H / 2;
        ctx.clearRect(0, 0, W, H);

        if (speaking) {
          const prog = FORMA.clamp(speakingT / 1.45, 0, 1);
          const envAll = Math.sin(prog * Math.PI);
          const halo = ctx.createRadialGradient(ox, oy, 28, ox, oy, 126);
          halo.addColorStop(0, 'rgba(10,122,255,' + (0.42 * envAll).toFixed(2) + ')');
          halo.addColorStop(0.5, 'rgba(10,122,255,' + (0.16 * envAll).toFixed(2) + ')');
          halo.addColorStop(1, 'rgba(10,122,255,0)');
          ctx.fillStyle = halo;
          ctx.beginPath(); ctx.arc(ox, oy, 126, 0, Math.PI * 2); ctx.fill();

          // Crisp sweeping blue progress arc hugging the speaker bezel
          ctx.strokeStyle = accent;
          ctx.globalAlpha = 0.78 * envAll;
          ctx.lineWidth = 2.2;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.arc(ox, oy, 41, -Math.PI * 0.55, -Math.PI * 0.55 + prog * Math.PI * 1.4);
          ctx.stroke();

          // 3 outward sequential blue acoustic wave arcs
          for (let i = 0; i < 3; i++) {
            const p = speakingT * 1.15 - i * 0.16;
            const t = FORMA.clamp(p, 0, 1);
            if (p <= 0 || p >= 1.2) continue;
            const alpha = Math.sin(FORMA.clamp(p / 1.2, 0, 1) * Math.PI) * (0.86 - i * 0.17);
            const r = 47 + i * 16 + t * 30;
            ctx.strokeStyle = accent;
            ctx.globalAlpha = Math.max(0, alpha);
            ctx.lineWidth = 2.5 - i * 0.35;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.arc(ox, oy, r, -0.88, 0.88);
            ctx.stroke();
          }
          ctx.globalAlpha = 1;
        }
      });
    `,
  },
];
