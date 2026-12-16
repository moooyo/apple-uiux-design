import type { ComponentItem } from '../../engine/types';

const DATE_ADDED = '2026-12-16';

export const MOTION_GROUP_09A: ComponentItem[] = [
  // =========================================================================
  // 195. motion-bezier-lab
  // =========================================================================
  {
    slug: 'motion-bezier-lab',
    section: 'motion',
    group: 'creative-media',
    titleZh: '贝塞尔曲线可视化缓动仪',
    titleEn: 'Bezier Easing Visualizer',
    summaryZh: '交互式三次贝塞尔曲线实验室，带双控柄拖拽、实时速度轨道与彗尾预演球。',
    summaryEn: 'Interactive cubic-bezier drafting lab with draggable P1/P2 handles, live curve fill, and velocity preview rail.',
    tags: ['设计工具', '微交互'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '主强调色', labelEn: 'Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'cycleSec', labelZh: '循环周期', labelEn: 'Cycle (s)', type: 'range', defaultValue: 1.9, min: 0.9, max: 3.5, step: 0.1, unit: 's' },
      { key: 'showGrid', labelZh: '参考网格', labelEn: 'Draft Grid', type: 'toggle', defaultValue: true },
    ],
    html: `
      <div class="bz-card" id="bz-card">
        <div class="bz-head">
          <div class="bz-head-l">
            <span class="bz-dot"></span>
            <span class="bz-title">BEZIER LAB</span>
            <span class="bz-preset-lbl" id="bz-plbl">EXPO OUT</span>
          </div>
          <button class="bz-pill mono" id="bz-val" title="Click to cycle preset">cubic-bezier(0.22, 1.00, 0.36, 1.00)</button>
        </div>
        <div class="bz-body">
          <div class="bz-graph-pane">
            <canvas id="bz-cv" width="268" height="196"></canvas>
            <div class="bz-foot mono" id="bz-foot">t = 0.00s &nbsp; y = 0.00</div>
          </div>
          <div class="bz-divider"></div>
          <div class="bz-rail-pane">
            <div class="bz-rail-title">PREVIEW RAIL</div>
            <div class="bz-rail-box">
              <canvas id="bz-rail-cv" width="120" height="156"></canvas>
            </div>
            <div class="bz-vel mono" id="bz-vel">v 1.00x</div>
          </div>
        </div>
      </div>
    `,
    css: `
      .bz-card {
        width: min(472px, 92vw);
        background: var(--card-bg);
        border: 1px solid rgba(15, 23, 42, 0.08);
        border-radius: 20px;
        box-shadow: 0 20px 50px rgba(15, 23, 42, 0.08), 0 2px 8px rgba(15, 23, 42, 0.04);
        overflow: hidden;
        user-select: none;
      }
      [data-theme="dark"] .bz-card {
        border-color: rgba(255, 255, 255, 0.1);
        box-shadow: 0 22px 54px rgba(0, 0, 0, 0.55);
      }
      .bz-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        padding: 13px 18px;
        border-bottom: 1px solid var(--line);
      }
      .bz-head-l {
        display: flex;
        align-items: center;
        gap: 7px;
      }
      .bz-dot {
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: var(--accent);
        box-shadow: 0 0 8px color-mix(in srgb, var(--accent) 55%, transparent);
      }
      .bz-title {
        font-size: 10px;
        font-weight: 800;
        letter-spacing: 0.09em;
        color: var(--ink);
      }
      .bz-preset-lbl {
        font-size: 9.5px;
        font-weight: 600;
        letter-spacing: 0.06em;
        color: var(--ink-3);
        margin-left: 2px;
      }
      .bz-pill {
        font-size: 10px;
        font-weight: 600;
        color: var(--ink-2);
        background: var(--card-surface);
        border: 1px solid var(--line);
        border-radius: 99px;
        padding: 4px 11px;
        cursor: pointer;
        transition: border-color 160ms ease, color 160ms ease, background-color 160ms ease;
        white-space: nowrap;
      }
      .bz-pill:hover {
        border-color: var(--accent);
        color: var(--accent);
      }
      .bz-body {
        display: flex;
        align-items: stretch;
        padding: 14px 16px 12px;
        gap: 0;
      }
      .bz-graph-pane {
        flex: 1.62;
        display: flex;
        flex-direction: column;
        align-items: flex-start;
      }
      #bz-cv {
        width: 100%;
        height: 204px;
        display: block;
        cursor: grab;
        touch-action: none;
      }
      #bz-cv:active { cursor: grabbing; }
      .bz-foot {
        font-size: 9.5px;
        color: var(--ink-3);
        padding-left: 28px;
        margin-top: 2px;
        font-variant-numeric: tabular-nums;
      }
      .bz-divider {
        width: 1px;
        background: color-mix(in srgb, var(--line) 70%, transparent);
        margin: 8px 10px;
      }
      .bz-rail-pane {
        flex: 0.92;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: space-between;
        padding: 4px 0 2px;
      }
      .bz-rail-title {
        font-size: 9px;
        font-weight: 700;
        letter-spacing: 0.1em;
        color: var(--ink-3);
      }
      .bz-rail-box {
        width: 100%;
        display: flex;
        justify-content: center;
      }
      #bz-rail-cv {
        width: 112px;
        height: 164px;
        display: block;
      }
      .bz-vel {
        font-size: 10px;
        font-weight: 700;
        color: var(--ink);
        font-variant-numeric: tabular-nums;
      }
    `,
    js: `
      const card = document.getElementById('bz-card');
      const cv = document.getElementById('bz-cv');
      const ctx = cv.getContext('2d');
      const rcv = document.getElementById('bz-rail-cv');
      const rctx = rcv.getContext('2d');
      const valEl = document.getElementById('bz-val');
      const plblEl = document.getElementById('bz-plbl');
      const footEl = document.getElementById('bz-foot');
      const velEl = document.getElementById('bz-vel');
      const idle = FORMA.createIdleController(card, 2800);

      const W = 276, H = 204;
      const PAD_L = 32, PAD_R = 16, PAD_T = 26, PAD_B = 22;
      const GW = W - PAD_L - PAD_R;
      const GH = H - PAD_T - PAD_B;
      const RW = 112, RH = 164;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = W * dpr; cv.height = H * dpr; ctx.scale(dpr, dpr);
      rcv.width = RW * dpr; rcv.height = RH * dpr; rctx.scale(dpr, dpr);

      const presets = [
        { name: 'EXPO OUT', p: [0.22, 1.00, 0.36, 1.00] },
        { name: 'SPRING OUT', p: [0.24, 1.14, 0.40, 1.00] },
        { name: 'EASE IN OUT', p: [0.58, 0.16, 0.34, 0.96] },
        { name: 'SWIFT IN', p: [0.68, 0.04, 0.32, 0.98] },
      ];
      let presetIdx = 0;

      const sp = {
        x1: new FORMA.Spring(0.22, { stiffness: 130, damping: 19 }),
        y1: new FORMA.Spring(1.00, { stiffness: 130, damping: 19 }),
        x2: new FORMA.Spring(0.36, { stiffness: 130, damping: 19 }),
        y2: new FORMA.Spring(1.00, { stiffness: 130, damping: 19 }),
      };

      function applyPreset(idx) {
        presetIdx = idx % presets.length;
        const p = presets[presetIdx].p;
        sp.x1.set(p[0]); sp.y1.set(p[1]); sp.x2.set(p[2]); sp.y2.set(p[3]);
        plblEl.textContent = presets[presetIdx].name;
      }

      valEl.addEventListener('click', () => {
        idle.markInput();
        applyPreset(presetIdx + 1);
      });

      function toCanvas(nx, ny) {
        return [PAD_L + nx * GW, PAD_T + (1 - ny) * GH];
      }
      function fromCanvas(px, py) {
        return [
          FORMA.clamp((px - PAD_L) / GW, 0, 1),
          FORMA.clamp(1 - (py - PAD_T) / GH, -0.22, 1.28),
        ];
      }
      function cubic(a, b, c, t) {
        const u = 1 - t;
        return 3 * u * u * t * a + 3 * u * t * t * b + t * t * t * c;
      }
      function sampleBezier(x1, y1, x2, y2, x) {
        let lo = 0, hi = 1;
        for (let i = 0; i < 14; i++) {
          const mid = (lo + hi) * 0.5;
          if (cubic(x1, x2, 1, mid) < x) lo = mid; else hi = mid;
        }
        return cubic(y1, y2, 1, (lo + hi) * 0.5);
      }

      let dragging = 0;
      let hoveredHandle = 0;
      function getCanvasPt(e) {
        const r = cv.getBoundingClientRect();
        return [(e.clientX - r.left) * (W / r.width), (e.clientY - r.top) * (H / r.height)];
      }
      cv.addEventListener('pointerdown', (e) => {
        idle.markInput();
        const [px, py] = getCanvasPt(e);
        const p1 = toCanvas(sp.x1.value, sp.y1.value);
        const p2 = toCanvas(sp.x2.value, sp.y2.value);
        dragging = Math.hypot(px - p1[0], py - p1[1]) <= Math.hypot(px - p2[0], py - p2[1]) ? 1 : 2;
        cv.setPointerCapture(e.pointerId);
        const norm = fromCanvas(px, py);
        if (dragging === 1) { sp.x1.set(norm[0]); sp.y1.set(norm[1]); }
        else { sp.x2.set(norm[0]); sp.y2.set(norm[1]); }
        plblEl.textContent = 'CUSTOM';
      });
      cv.addEventListener('pointermove', (e) => {
        const [px, py] = getCanvasPt(e);
        if (!dragging) {
          const p1 = toCanvas(sp.x1.value, sp.y1.value);
          const p2 = toCanvas(sp.x2.value, sp.y2.value);
          const d1 = Math.hypot(px - p1[0], py - p1[1]);
          const d2 = Math.hypot(px - p2[0], py - p2[1]);
          hoveredHandle = d1 < 22 ? 1 : d2 < 22 ? 2 : 0;
          return;
        }
        idle.markInput();
        const norm = fromCanvas(px, py);
        if (dragging === 1) { sp.x1.set(norm[0]); sp.y1.set(norm[1]); }
        else { sp.x2.set(norm[0]); sp.y2.set(norm[1]); }
      });
      cv.addEventListener('pointerleave', () => { hoveredHandle = 0; });
      window.addEventListener('pointerup', () => { dragging = 0; });

      FORMA.onUpdate(({ reason }) => {
        if (reason === 'reset') applyPreset(0);
      });

      const trail = [];
      let lastSwitch = 0;
      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle && elapsed - lastSwitch > 2.2) {
          lastSwitch = elapsed;
          applyPreset(presetIdx + 1);
        }

        const x1 = sp.x1.step(dt), y1 = sp.y1.step(dt);
        const x2 = sp.x2.step(dt), y2 = sp.y2.step(dt);
        const cycle = Number(FORMA.params.cycleSec) || 1.9;
        const rawT = (elapsed % cycle) / cycle;
        const eased = sampleBezier(x1, y1, x2, y2, rawT);
        const eps = 0.015;
        const easedNext = sampleBezier(x1, y1, x2, y2, Math.min(1, rawT + eps));
        const vel = Math.abs((easedNext - eased) / eps);

        const accent = String(FORMA.params.accent || '#007aff');
        const dark = FORMA.theme === 'dark';

        // --- Draw Bezier Graph ---
        ctx.clearRect(0, 0, W, H);

        if (FORMA.params.showGrid !== false) {
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.065)' : 'rgba(15,23,42,0.055)';
          ctx.lineWidth = 1;
          for (let i = 0; i <= 4; i++) {
            const gx = PAD_L + (GW * i) / 4;
            const gy = PAD_T + (GH * i) / 4;
            ctx.beginPath(); ctx.moveTo(gx, PAD_T); ctx.lineTo(gx, PAD_T + GH); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(PAD_L, gy); ctx.lineTo(PAD_L + GW, gy); ctx.stroke();
          }
        }

        // Axis labels
        ctx.fillStyle = dark ? 'rgba(255,255,255,0.38)' : 'rgba(15,23,42,0.32)';
        ctx.font = '600 8px ui-monospace, SFMono-Regular, monospace';
        ctx.textAlign = 'right';
        ctx.fillText('1.0', PAD_L - 7, PAD_T + 3);
        ctx.fillText('0.5', PAD_L - 7, PAD_T + GH / 2 + 3);
        ctx.fillText('0.0', PAD_L - 7, PAD_T + GH + 3);
        ctx.textAlign = 'center';
        ctx.fillText('0.0', PAD_L, PAD_T + GH + 14);
        ctx.fillText('0.5', PAD_L + GW / 2, PAD_T + GH + 14);
        ctx.fillText('1.0', PAD_L + GW, PAD_T + GH + 14);

        const p0 = toCanvas(0, 0), p1 = toCanvas(x1, y1), p2 = toCanvas(x2, y2), p3 = toCanvas(1, 1);

        // Clean luminous tinted area strictly under curve
        const areaGrad = ctx.createLinearGradient(0, PAD_T, 0, PAD_T + GH);
        areaGrad.addColorStop(0, dark ? 'rgba(56,189,248,0.22)' : 'rgba(0,122,255,0.14)');
        areaGrad.addColorStop(1, 'rgba(0,122,255,0.0)');
        ctx.fillStyle = areaGrad;
        ctx.beginPath();
        ctx.moveTo(p0[0], p0[1]);
        ctx.bezierCurveTo(p1[0], p1[1], p2[0], p2[1], p3[0], p3[1]);
        ctx.lineTo(p3[0], p0[1]);
        ctx.closePath();
        ctx.fill();

        // Diagonal linear reference
        ctx.setLineDash([3, 3]);
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.09)';
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p3[0], p3[1]); ctx.stroke();

        // Horizontal projection line from live dot to right edge
        const rp = toCanvas(rawT, eased);
        ctx.strokeStyle = dark ? 'rgba(56,189,248,0.26)' : 'rgba(0,122,255,0.22)';
        ctx.beginPath(); ctx.moveTo(rp[0], rp[1]); ctx.lineTo(W, rp[1]); ctx.stroke();
        ctx.setLineDash([]);

        // Tangent handle arms
        ctx.strokeStyle = dark ? 'rgba(147,197,253,0.44)' : 'rgba(0,122,255,0.34)';
        ctx.lineWidth = 1.25;
        ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(p3[0], p3[1]); ctx.lineTo(p2[0], p2[1]); ctx.stroke();

        // Main bezier curve
        ctx.strokeStyle = accent;
        ctx.lineWidth = 2.4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(p0[0], p0[1]);
        ctx.bezierCurveTo(p1[0], p1[1], p2[0], p2[1], p3[0], p3[1]);
        ctx.stroke();

        // Anchor points (0,0) and (1,1)
        ctx.fillStyle = dark ? '#f8fafc' : '#0f172a';
        [p0, p3].forEach((pt) => {
          ctx.beginPath(); ctx.arc(pt[0], pt[1], 3, 0, Math.PI * 2); ctx.fill();
        });

        // Control handles P1 and P2
        [[p1, 'P1', 1], [p2, 'P2', 2]].forEach(([pt, lbl, id]) => {
          const active = dragging === id || hoveredHandle === id;
          const rad = dragging === id ? 6.5 : active ? 5.8 : 4.8;
          const cyPt = FORMA.clamp(pt[1], 10, H - 10);
          if (active) {
            ctx.fillStyle = dark ? 'rgba(56,189,248,0.2)' : 'rgba(0,122,255,0.14)';
            ctx.beginPath(); ctx.arc(pt[0], cyPt, rad + 5, 0, Math.PI * 2); ctx.fill();
          }
          ctx.fillStyle = dark ? '#18181b' : '#ffffff';
          ctx.beginPath(); ctx.arc(pt[0], cyPt, rad, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = accent;
          ctx.lineWidth = 2;
          ctx.stroke();
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.62)' : 'rgba(15,23,42,0.5)';
          ctx.font = '700 8px ui-monospace, SFMono-Regular, monospace';
          ctx.textAlign = 'center';
          const lblOff = id === 1 ? (cyPt < 22 ? 15 : -10) : 14;
          ctx.fillText(lbl, pt[0], cyPt + lblOff);
        });

        // Live tracer dot on curve
        ctx.fillStyle = accent;
        ctx.beginPath(); ctx.arc(rp[0], rp[1], 4.2, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = dark ? '#111827' : '#ffffff';
        ctx.lineWidth = 1.6;
        ctx.stroke();

        // --- Draw Preview Rail ---
        rctx.clearRect(0, 0, RW, RH);
        const rx = RW / 2;
        const rTop = 18, rBot = RH - 18;
        const rSpan = rBot - rTop;
        const puckY = rBot - FORMA.clamp(eased, -0.06, 1.08) * rSpan;

        // Track groove
        rctx.strokeStyle = dark ? 'rgba(255,255,255,0.11)' : 'rgba(15,23,42,0.09)';
        rctx.lineWidth = 1.6;
        rctx.lineCap = 'round';
        rctx.beginPath(); rctx.moveTo(rx, rTop); rctx.lineTo(rx, rBot); rctx.stroke();

        // End ticks
        rctx.strokeStyle = dark ? 'rgba(255,255,255,0.22)' : 'rgba(15,23,42,0.16)';
        rctx.lineWidth = 1;
        rctx.beginPath();
        rctx.moveTo(rx - 6, rTop); rctx.lineTo(rx + 6, rTop);
        rctx.moveTo(rx - 6, rBot); rctx.lineTo(rx + 6, rBot);
        rctx.stroke();

        // Active vertical blue fill + velocity comet wake + ghost beads
        trail.push(puckY);
        if (trail.length > 10) trail.shift();
        if (rawT < 0.04) trail.length = 0;

        const wakeLen = Math.min(rSpan * 0.65, 14 + vel * 24);
        const wakeY2 = Math.min(rBot, puckY + wakeLen);
        const wakeGrad = rctx.createLinearGradient(rx, puckY, rx, wakeY2);
        wakeGrad.addColorStop(0, dark ? 'rgba(56,189,248,0.62)' : 'rgba(0,122,255,0.42)');
        wakeGrad.addColorStop(1, 'rgba(0,122,255,0)');
        rctx.fillStyle = wakeGrad;
        rctx.beginPath();
        rctx.moveTo(rx - 5, puckY);
        rctx.lineTo(rx + 5, puckY);
        rctx.lineTo(rx + 1, wakeY2);
        rctx.lineTo(rx - 1, wakeY2);
        rctx.closePath();
        rctx.fill();

        for (let i = 0; i < trail.length - 1; i++) {
          const frac = (i + 1) / trail.length;
          rctx.fillStyle = dark
            ? 'rgba(96,165,250,' + (frac * 0.24).toFixed(3) + ')'
            : 'rgba(0,122,255,' + (frac * 0.2).toFixed(3) + ')';
          rctx.beginPath();
          rctx.arc(rx, trail[i], 2.8 + frac * 3.4, 0, Math.PI * 2);
          rctx.fill();
        }

        rctx.strokeStyle = accent;
        rctx.lineWidth = 1.8;
        rctx.beginPath(); rctx.moveTo(rx, rBot); rctx.lineTo(rx, puckY); rctx.stroke();

        // Subtle aura under puck
        const aura = rctx.createRadialGradient(rx, puckY, 2, rx, puckY, 19);
        aura.addColorStop(0, dark ? 'rgba(56,189,248,0.44)' : 'rgba(0,122,255,0.28)');
        aura.addColorStop(1, 'rgba(0,122,255,0)');
        rctx.fillStyle = aura;
        rctx.beginPath(); rctx.arc(rx, puckY, 19, 0, Math.PI * 2); rctx.fill();

        // Glossy obsidian preview sphere
        const sg = rctx.createRadialGradient(rx - 2.6, puckY - 3, 1, rx, puckY, 9);
        sg.addColorStop(0, '#60a5fa');
        sg.addColorStop(0.32, '#1e293b');
        sg.addColorStop(1, '#020617');
        rctx.fillStyle = sg;
        rctx.beginPath(); rctx.arc(rx, puckY, 8.5, 0, Math.PI * 2); rctx.fill();
        rctx.strokeStyle = 'rgba(255,255,255,0.6)';
        rctx.lineWidth = 1;
        rctx.stroke();

        // Update readouts
        valEl.textContent = 'cubic-bezier(' + x1.toFixed(2) + ', ' + y1.toFixed(2) + ', ' + x2.toFixed(2) + ', ' + y2.toFixed(2) + ')';
        footEl.textContent = 't = ' + (rawT * cycle).toFixed(2) + 's   y = ' + eased.toFixed(2);
        velEl.textContent = 'v ' + vel.toFixed(2) + 'x';
      });
    `,
  },

  // =========================================================================
  // 196. motion-color-sphere
  // =========================================================================
  {
    slug: 'motion-color-sphere',
    section: 'motion',
    group: 'creative-media',
    titleZh: '球面光学色盘取色台',
    titleEn: 'Spherical Color Picker',
    summaryZh: '悬浮 3D 光学玻璃色相球盘，内置精密经纬光栅、游走玻璃双环准星与 OKLCH 胶囊读数。',
    summaryEn: 'Luminous 3D optical glass color sphere with precision compass ring, gliding dual-ring reticle, and OKLCH capsule.',
    tags: ['设计工具', '光学材质'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'dark',
    params: [
      { key: 'lightness', labelZh: '光学亮度', labelEn: 'Lightness', type: 'range', defaultValue: 64, min: 38, max: 82, step: 1, unit: '%' },
      { key: 'reticleSize', labelZh: '准星直径', labelEn: 'Reticle Size', type: 'range', defaultValue: 28, min: 16, max: 38, step: 1, unit: 'px' },
      { key: 'specular', labelZh: '镜面高光', labelEn: 'Optical Gloss', type: 'toggle', defaultValue: true },
    ],
    html: `
      <div class="cs-scene" id="cs-scene">
        <div class="cs-ambient" id="cs-ambient"></div>
        <div class="cs-orb-wrap" id="cs-box">
          <svg class="cs-compass" viewBox="0 0 288 288" fill="none" aria-hidden="true">
            <circle cx="144" cy="144" r="134" stroke="rgba(148,197,255,0.16)" stroke-width="1"/>
            <path d="M 24 100 A 126 126 0 0 0 24 188" stroke="rgba(125,211,252,0.44)" stroke-width="1.2" stroke-linecap="round"/>
            <path d="M 264 100 A 126 126 0 0 1 264 188" stroke="rgba(125,211,252,0.44)" stroke-width="1.2" stroke-linecap="round"/>
            <line x1="144" y1="4" x2="144" y2="12" stroke="rgba(148,197,255,0.42)" stroke-width="1"/>
            <line x1="144" y1="276" x2="144" y2="284" stroke="rgba(148,197,255,0.42)" stroke-width="1"/>
            <line x1="4" y1="144" x2="12" y2="144" stroke="rgba(148,197,255,0.42)" stroke-width="1"/>
            <line x1="276" y1="144" x2="284" y2="144" stroke="rgba(148,197,255,0.42)" stroke-width="1"/>
          </svg>
          <div class="cs-sphere-shell">
            <canvas id="cs-cv" width="256" height="256"></canvas>
            <div class="cs-reticle" id="cs-ret">
              <span class="cs-ret-inner"></span>
              <span class="cs-ret-dot"></span>
            </div>
          </div>
        </div>
        <div class="cs-pill">
          <span class="cs-swatch" id="cs-sw"></span>
          <span class="cs-hex mono" id="cs-hex">#0872AA</span>
          <span class="cs-oklch mono" id="cs-oklch">oklch(0.51 0.130 229°)</span>
          <span class="cs-status-dot"></span>
        </div>
      </div>
    `,
    css: `
      .cs-scene {
        position: relative;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 16px;
        padding: 6px 18px;
        user-select: none;
      }
      .cs-ambient {
        position: absolute;
        top: 50%;
        left: 50%;
        width: 340px;
        height: 340px;
        transform: translate(-50%, -56%);
        border-radius: 50%;
        filter: blur(58px);
        opacity: 0.42;
        pointer-events: none;
      }
      .cs-orb-wrap {
        position: relative;
        width: 280px;
        height: 280px;
        display: grid;
        place-items: center;
        cursor: crosshair;
        touch-action: none;
      }
      .cs-compass {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
      }
      .cs-sphere-shell {
        position: relative;
        width: 248px;
        height: 248px;
        border-radius: 50%;
        overflow: hidden;
        box-shadow:
          0 0 0 1.4px rgba(165, 243, 252, 0.56),
          0 0 42px rgba(34, 211, 238, 0.26),
          0 28px 66px rgba(0, 0, 0, 0.78),
          inset 0 2px 16px rgba(255, 255, 255, 0.48);
      }
      #cs-cv {
        width: 100%;
        height: 100%;
        display: block;
      }
      .cs-reticle {
        position: absolute;
        width: 28px;
        height: 28px;
        border-radius: 50%;
        border: 1.5px solid rgba(255, 255, 255, 0.94);
        box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.35), 0 4px 16px rgba(0, 0, 0, 0.42);
        transform: translate(-50%, -50%);
        pointer-events: none;
        display: grid;
        place-items: center;
        backdrop-filter: blur(2px);
      }
      .cs-ret-inner {
        width: 54%;
        height: 54%;
        border-radius: 50%;
        border: 1px solid rgba(255, 255, 255, 0.55);
      }
      .cs-ret-dot {
        position: absolute;
        width: 3px;
        height: 3px;
        border-radius: 50%;
        background: #ffffff;
      }
      .cs-pill {
        display: flex;
        align-items: center;
        gap: 11px;
        padding: 7px 16px 7px 11px;
        border-radius: 99px;
        background: rgba(14, 19, 29, 0.9);
        border: 1px solid rgba(255, 255, 255, 0.13);
        box-shadow: 0 14px 34px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.08);
        backdrop-filter: blur(16px);
      }
      [data-theme="light"] .cs-pill {
        background: rgba(255, 255, 255, 0.92);
        border-color: rgba(15, 23, 42, 0.12);
        box-shadow: 0 10px 26px rgba(15, 23, 42, 0.1);
      }
      .cs-swatch {
        width: 13px;
        height: 13px;
        border-radius: 50%;
        border: 1.5px solid rgba(255, 255, 255, 0.78);
        box-shadow: 0 0 12px currentColor;
        flex-shrink: 0;
      }
      .cs-hex {
        font-size: 11.5px;
        font-weight: 700;
        letter-spacing: 0.04em;
        color: #f8fafc;
        min-width: 64px;
        font-variant-numeric: tabular-nums;
      }
      [data-theme="light"] .cs-hex { color: #0f172a; }
      .cs-oklch {
        font-size: 10.5px;
        font-weight: 500;
        color: rgba(203, 213, 225, 0.74);
        font-variant-numeric: tabular-nums;
      }
      [data-theme="light"] .cs-oklch { color: rgba(15, 23, 42, 0.56); }
      .cs-status-dot {
        width: 4px;
        height: 4px;
        border-radius: 50%;
        background: rgba(148, 163, 184, 0.45);
        margin-left: 6px;
      }
    `,
    js: `
      const box = document.getElementById('cs-box');
      const cv = document.getElementById('cs-cv');
      const ctx = cv.getContext('2d', { willReadFrequently: true });
      const ret = document.getElementById('cs-ret');
      const sw = document.getElementById('cs-sw');
      const hexEl = document.getElementById('cs-hex');
      const oklchEl = document.getElementById('cs-oklch');
      const ambient = document.getElementById('cs-ambient');
      const idle = FORMA.createIdleController(box, 2200);

      const S = 248;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = S * dpr; cv.height = S * dpr;

      const spX = new FORMA.Spring(0.32, { stiffness: 180, damping: 21 });
      const spY = new FORMA.Spring(0.34, { stiffness: 180, damping: 21 });
      const spHue = new FORMA.Spring(0, { stiffness: 90, damping: 18 });

      function setFromPointer(e) {
        const rect = cv.getBoundingClientRect();
        let nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        let ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
        const dist = Math.hypot(nx, ny);
        if (dist > 0.84) { nx = (nx / dist) * 0.84; ny = (ny / dist) * 0.84; }
        spX.set(nx); spY.set(ny);
        spHue.set(nx * 28 + ny * 18);
      }

      box.addEventListener('pointerdown', (e) => { idle.markInput(); box.setPointerCapture(e.pointerId); setFromPointer(e); });
      box.addEventListener('pointermove', (e) => { idle.markInput(); setFromPointer(e); });

      function rgbToOklchApprox(r, g, b) {
        const rn = r / 255, gn = g / 255, bn = b / 255;
        const max = Math.max(rn, gn, bn), min = Math.min(rn, gn, bn);
        const l = 0.299 * rn + 0.587 * gn + 0.114 * bn;
        const d = max - min;
        let h = 0;
        if (d > 0.0001) {
          if (max === rn) h = ((gn - bn) / d) % 6;
          else if (max === gn) h = (bn - rn) / d + 2;
          else h = (rn - gn) / d + 4;
          h = Math.round(((h * 60) + 360) % 360);
        }
        const c = d * 0.22;
        return 'oklch(' + (0.28 + l * 0.68).toFixed(2) + ' ' + c.toFixed(3) + ' ' + h + '°)';
      }

      FORMA.createLoop(({ dt, elapsed }) => {
        const L = Number(FORMA.params.lightness) || 64;
        const rs = Number(FORMA.params.reticleSize) || 28;
        ret.style.width = rs + 'px';
        ret.style.height = rs + 'px';

        if (idle.idle) {
          const ang = elapsed * 0.95 + 0.55;
          const r = 0.40 + Math.sin(elapsed * 1.25) * 0.22;
          spX.set(Math.cos(ang) * r);
          spY.set(Math.sin(ang) * r * 0.88);
          spHue.set(Math.sin(elapsed * 0.72) * 34);
        }
        const nx = spX.step(dt), ny = spY.step(dt);
        const hueShift = spHue.step(dt);

        // Draw luminous 3D optical sphere with dynamic rotating chromatic lobes
        ctx.save();
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, S, S);
        const cx = S / 2, cy = S / 2, R = S / 2;

        // Deep cobalt-sapphire base with upper-left emerald-aqua radiance
        const baseG = ctx.createRadialGradient(
          cx * (0.64 + nx * 0.08),
          cy * (0.54 + ny * 0.08),
          8,
          cx, cy, R
        );
        baseG.addColorStop(0.0, 'hsl(' + (176 + hueShift * 0.55) + ', 100%, ' + Math.min(96, L + 30) + '%)');
        baseG.addColorStop(0.32, 'hsl(' + (186 + hueShift * 0.7) + ', 95%, ' + Math.min(76, L + 10) + '%)');
        baseG.addColorStop(0.64, 'hsl(' + (208 + hueShift * 0.85) + ', 92%, ' + Math.max(36, L - 16) + '%)');
        baseG.addColorStop(0.88, 'hsl(' + (224 + hueShift * 0.6) + ', 88%, 28%)');
        baseG.addColorStop(1.0, 'hsl(' + (236 + hueShift * 0.4) + ', 84%, 18%)');
        ctx.fillStyle = baseG;
        ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill();

        // Swirling iridescent chromatic lobes (mint-emerald, electric cyan, azure-violet)
        const rot = elapsed * 0.78 + nx * 0.8;
        const lobes = [
          [cx + Math.cos(rot) * 62, cy + Math.sin(rot) * 56, 162, 'rgba(45, 245, 198, 0.78)', 'rgba(20, 210, 190, 0.24)'],
          [cx + Math.cos(rot + 2.15) * 66, cy + Math.sin(rot + 2.15) * 58, 168, 'rgba(56, 189, 248, 0.72)', 'rgba(37, 99, 235, 0.26)'],
          [cx + Math.cos(rot + 4.25) * 64, cy + Math.sin(rot + 4.25) * 54, 152, 'rgba(129, 140, 248, 0.64)', 'rgba(79, 70, 229, 0.22)'],
        ];
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        lobes.forEach(([lx, ly, lr, col, colMid]) => {
          const lg = ctx.createRadialGradient(lx, ly, 4, lx, ly, lr);
          lg.addColorStop(0, col);
          lg.addColorStop(0.55, colMid);
          lg.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = lg;
          ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill();
        });
        ctx.restore();

        // Dynamic 3D latitude / longitude meridian arcs rotating with sphere
        ctx.save();
        ctx.beginPath(); ctx.arc(cx, cy, R - 1, 0, Math.PI * 2); ctx.clip();
        ctx.strokeStyle = 'rgba(255,255,255,0.16)';
        ctx.lineWidth = 0.9;
        const mPhase = elapsed * 0.48 + nx * 0.9;
        for (let i = 0; i < 3; i++) {
          const rxM = Math.abs(Math.cos(mPhase + i * 1.05)) * R * 0.96;
          if (rxM > 4) {
            ctx.beginPath();
            ctx.ellipse(cx, cy, rxM, R * 0.98, 0, 0, Math.PI * 2);
            ctx.stroke();
          }
        }
        ctx.beginPath(); ctx.ellipse(cx, cy, R * 0.98, R * (0.30 + ny * 0.08), 0, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(cx, cy - R * 0.42, R * 0.86, R * 0.2, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(cx, cy + R * 0.42, R * 0.86, R * 0.2, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.restore();

        // Deep lower-right spherical limb shadow + bright cyan-white Fresnel rim
        const shade = ctx.createRadialGradient(cx * 0.60, cy * 0.50, R * 0.24, cx, cy, R);
        shade.addColorStop(0, 'rgba(255,255,255,0)');
        shade.addColorStop(0.70, 'rgba(4,28,80,0.10)');
        shade.addColorStop(0.89, 'rgba(3,20,64,0.48)');
        shade.addColorStop(0.965, 'rgba(125,211,252,0.68)');
        shade.addColorStop(1, 'rgba(224,248,255,0.95)');
        ctx.fillStyle = shade;
        ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill();

        // Crisp luminous optical specular bloom
        if (FORMA.params.specular !== false) {
          const sxPos = cx * (0.62 + nx * 0.06);
          const syPos = cy * (0.48 + ny * 0.06);
          const spec = ctx.createRadialGradient(sxPos, syPos, 4, sxPos + 8, syPos + 10, R * 0.66);
          spec.addColorStop(0, 'rgba(255,255,255,0.98)');
          spec.addColorStop(0.24, 'rgba(228,254,255,0.80)');
          spec.addColorStop(0.54, 'rgba(103,232,249,0.28)');
          spec.addColorStop(1, 'rgba(255,255,255,0)');
          ctx.fillStyle = spec;
          ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();

        // Sample actual rendered sphere pixel at reticle coordinates
        const px = (nx * 0.5 + 0.5) * S;
        const py = (ny * 0.5 + 0.5) * S;
        ret.style.left = px + 'px';
        ret.style.top = py + 'px';

        const sx = FORMA.clamp(Math.round(px * dpr), 0, cv.width - 1);
        const sy = FORMA.clamp(Math.round(py * dpr), 0, cv.height - 1);
        const p = ctx.getImageData(sx, sy, 1, 1).data;
        const hex = '#' + [p[0], p[1], p[2]].map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase();

        sw.style.backgroundColor = hex;
        sw.style.color = hex;
        ambient.style.background = 'radial-gradient(circle, ' + hex + ', transparent 70%)';
        hexEl.textContent = hex;
        oklchEl.textContent = rgbToOklchApprox(p[0], p[1], p[2]);
      });
    `,
  },

  // =========================================================================
  // 197. motion-snap-guides
  // =========================================================================
  {
    slug: 'motion-snap-guides',
    section: 'motion',
    group: 'creative-media',
    titleZh: '智能参考线磁吸对齐画板',
    titleEn: 'Smart Alignment Guides Canvas',
    summaryZh: '拖拽设计图层时自动触发精密蓝色虚线参考线、黑色间距胶囊与中心对齐标识。',
    summaryEn: 'Draggable design layer triggering crisp blue alignment guides, pixel distance pills, and center-align indicator.',
    tags: ['设计工具', '微交互'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'light',
    params: [
      { key: 'snapStrength', labelZh: '磁吸力度', labelEn: 'Snap Strength', type: 'range', defaultValue: 0.85, min: 0.2, max: 1, step: 0.05 },
      { key: 'accent', labelZh: '选框主色', labelEn: 'Selection Color', type: 'color', defaultValue: '#007aff' },
      { key: 'showDistances', labelZh: '显示间距值', labelEn: 'Show Distances', type: 'toggle', defaultValue: true },
    ],
    html: `
      <div class="sg-board" id="sg-board">
        <div class="sg-ref sg-ref-a">
          <div class="sg-ref-meta"><i class="sg-mini-dot"></i>MODULE</div>
          <div class="sg-ref-title">HEADER MODULE</div>
          <div class="sg-skel w1"></div>
          <div class="sg-skel w2"></div>
        </div>
        <div class="sg-ref sg-ref-b" id="sg-ref-b">
          <div class="sg-ref-meta"><i class="sg-mini-dot"></i>INSPECTOR</div>
          <div class="sg-ref-title">SPEC PANEL</div>
          <div class="sg-skel w3"></div>
          <div class="sg-skel w4"></div>
        </div>

        <svg class="sg-guides" id="sg-svg" viewBox="0 0 472 274" fill="none" aria-hidden="true">
          <line id="sg-vl" x1="0" y1="0" x2="0" y2="274" stroke="var(--accent)" stroke-width="1.25" stroke-dasharray="3 3" opacity="0"/>
          <line id="sg-vr" x1="0" y1="0" x2="0" y2="274" stroke="var(--accent)" stroke-width="1" opacity="0"/>
          <line id="sg-hl" x1="0" y1="0" x2="472" y2="0" stroke="var(--accent)" stroke-width="1.25" stroke-dasharray="3 3" opacity="0"/>
          <line id="sg-hb" x1="0" y1="0" x2="472" y2="0" stroke="var(--accent)" stroke-width="1" opacity="0"/>
        </svg>

        <div class="sg-gap mono" id="sg-gap-h">24px</div>
        <div class="sg-gap mono" id="sg-gap-v">16px</div>
        <div class="sg-center-pill" id="sg-cpill">ALIGN CENTER</div>

        <div class="sg-drag" id="sg-drag">
          <div class="sg-drag-head">
            <span class="sg-drag-dot"></span>
            <span class="sg-drag-title">Selected Layer</span>
          </div>
          <div class="sg-drag-line l1"></div>
          <div class="sg-drag-line l2"></div>
          <div class="sg-drag-foot">SNAP ACTIVE</div>
          <div class="sg-dim mono" id="sg-dim">156 × 82</div>
          <i class="sg-h tl"></i><i class="sg-h tr"></i><i class="sg-h bl"></i><i class="sg-h br"></i>
        </div>
      </div>
    `,
    css: `
      .sg-board {
        position: relative;
        width: min(472px, 92vw);
        height: 274px;
        background: var(--card-bg);
        border: 1px solid rgba(15, 23, 42, 0.08);
        border-radius: 20px;
        overflow: hidden;
        touch-action: none;
        user-select: none;
        background-image: radial-gradient(rgba(15, 23, 42, 0.075) 1px, transparent 1px);
        background-size: 16px 16px;
        box-shadow: 0 20px 50px rgba(15, 23, 42, 0.08), 0 2px 8px rgba(15, 23, 42, 0.04);
      }
      [data-theme="dark"] .sg-board {
        border-color: rgba(255, 255, 255, 0.1);
        background-image: radial-gradient(rgba(255, 255, 255, 0.08) 1px, transparent 1px);
        box-shadow: 0 22px 54px rgba(0, 0, 0, 0.55);
      }
      .sg-ref {
        position: absolute;
        border-radius: 12px;
        background: color-mix(in srgb, var(--card-surface) 84%, var(--card-bg));
        border: 1px solid var(--line);
        padding: 12px 14px;
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .sg-ref-a { left: 28px; top: 28px; width: 164px; height: 86px; }
      .sg-ref-b { left: 244px; top: 146px; width: 196px; height: 96px; }
      .sg-ref-meta {
        display: flex;
        align-items: center;
        gap: 5px;
        font-size: 7.5px;
        font-weight: 700;
        letter-spacing: 0.09em;
        color: var(--ink-3);
      }
      .sg-mini-dot {
        width: 4px; height: 4px; border-radius: 50%;
        background: var(--ink-3); opacity: 0.55;
      }
      .sg-ref-title {
        font-size: 9.5px;
        font-weight: 800;
        letter-spacing: 0.05em;
        color: var(--ink-2);
      }
      .sg-skel {
        height: 5px;
        border-radius: 99px;
        background: var(--line);
        margin-top: 2px;
      }
      .sg-skel.w1 { width: 78%; }
      .sg-skel.w2 { width: 52%; }
      .sg-skel.w3 { width: 74%; margin-top: 6px; }
      .sg-skel.w4 { width: 48%; }
      .sg-center-pill {
        position: absolute;
        right: 10px;
        z-index: 5;
        font-size: 7.5px;
        font-weight: 800;
        letter-spacing: 0.07em;
        color: #fff;
        background: var(--accent);
        padding: 3px 7px;
        border-radius: 4px;
        pointer-events: none;
        opacity: 0;
        transform: translateY(-50%) scale(0.92);
        transition: opacity 140ms ease, transform 160ms ease;
        box-shadow: 0 4px 12px color-mix(in srgb, var(--accent) 32%, transparent);
      }
      .sg-center-pill.active {
        opacity: 1;
        transform: translateY(-50%) scale(1);
      }
      .sg-guides {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 3;
      }
      .sg-gap {
        position: absolute;
        z-index: 4;
        font-size: 8.5px;
        font-weight: 700;
        color: #f8fafc;
        background: #0f172a;
        padding: 2px 6px;
        border-radius: 5px;
        pointer-events: none;
        opacity: 0;
        transform: translate(-50%, -50%);
        transition: opacity 110ms ease;
        box-shadow: 0 4px 10px rgba(15, 23, 42, 0.22);
      }
      .sg-drag {
        position: absolute;
        left: 0;
        top: 0;
        width: 156px;
        height: 82px;
        border-radius: 6px;
        background: color-mix(in srgb, var(--accent) 6%, var(--card-bg));
        border: 1.5px solid var(--accent);
        padding: 10px 12px;
        cursor: grab;
        display: flex;
        flex-direction: column;
        gap: 5px;
        box-shadow: 0 12px 26px color-mix(in srgb, var(--accent) 14%, transparent);
        z-index: 2;
      }
      .sg-drag:active { cursor: grabbing; }
      .sg-drag-head {
        display: flex;
        align-items: center;
        gap: 6px;
      }
      .sg-drag-dot {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: var(--accent);
      }
      .sg-drag-title {
        font-size: 10.5px;
        font-weight: 700;
        color: var(--ink);
      }
      .sg-drag-line {
        height: 4px;
        border-radius: 99px;
        background: color-mix(in srgb, var(--accent) 16%, var(--line));
      }
      .sg-drag-line.l1 { width: 82%; margin-top: 2px; }
      .sg-drag-line.l2 { width: 56%; }
      .sg-drag-foot {
        margin-top: auto;
        font-size: 7.5px;
        font-weight: 800;
        letter-spacing: 0.08em;
        color: var(--accent);
      }
      .sg-dim {
        position: absolute;
        left: 50%;
        bottom: -20px;
        transform: translateX(-50%);
        background: var(--accent);
        color: #ffffff;
        font-size: 8.5px;
        font-weight: 700;
        padding: 2px 7px;
        border-radius: 4px;
        white-space: nowrap;
        pointer-events: none;
      }
      .sg-h {
        position: absolute;
        width: 6px;
        height: 6px;
        border-radius: 1.5px;
        background: #ffffff;
        border: 1.5px solid var(--accent);
      }
      .sg-h.tl { left: -4px; top: -4px; }
      .sg-h.tr { right: -4px; top: -4px; }
      .sg-h.bl { left: -4px; bottom: -4px; }
      .sg-h.br { right: -4px; bottom: -4px; }
    `,
    js: `
      const board = document.getElementById('sg-board');
      const drag = document.getElementById('sg-drag');
      const vl = document.getElementById('sg-vl');
      const vr = document.getElementById('sg-vr');
      const hl = document.getElementById('sg-hl');
      const hb = document.getElementById('sg-hb');
      const gapH = document.getElementById('sg-gap-h');
      const gapV = document.getElementById('sg-gap-v');
      const cpill = document.getElementById('sg-cpill');
      const idle = FORMA.createIdleController(board, 2500);

      const BW = 472, BH = 274, DW = 156, DH = 82;
      // Ref A: x=28..192 (cx=110), y=28..114 (cy=71)
      // Ref B: x=244..440 (cx=342), y=146..242 (cy=194)
      const snapX = [28, 32, 244, 264];
      const snapY = [28, 30, 146, 153];

      const sx = new FORMA.Spring(264, { stiffness: 260, damping: 25 });
      const sy = new FORMA.Spring(30, { stiffness: 260, damping: 25 });
      let dragging = false, ox = DW / 2, oy = DH / 2;

      function applyPointer(e, useOffset) {
        const r = board.getBoundingClientRect();
        const px = (e.clientX - r.left) * (BW / r.width);
        const py = (e.clientY - r.top) * (BH / r.height);
        const rawX = FORMA.clamp(px - (useOffset ? ox : DW / 2), 14, BW - DW - 14);
        const rawY = FORMA.clamp(py - (useOffset ? oy : DH / 2), 14, BH - DH - 22);
        const str = Number(FORMA.params.snapStrength) || 0.85;
        sx.set(FORMA.magneticSnap(rawX, snapX, 16, str));
        sy.set(FORMA.magneticSnap(rawY, snapY, 16, str));
      }

      board.addEventListener('pointerdown', (e) => {
        dragging = true; idle.markInput();
        const r = board.getBoundingClientRect();
        const px = (e.clientX - r.left) * (BW / r.width);
        const py = (e.clientY - r.top) * (BH / r.height);
        const onLayer = px >= sx.value && px <= sx.value + DW && py >= sy.value && py <= sy.value + DH;
        ox = onLayer ? px - sx.value : DW / 2;
        oy = onLayer ? py - sy.value : DH / 2;
        board.setPointerCapture(e.pointerId);
        applyPointer(e, onLayer);
      });
      board.addEventListener('pointermove', (e) => {
        idle.markInput();
        applyPointer(e, dragging);
      });
      window.addEventListener('pointerup', () => { dragging = false; });

      // Clean dwell-and-glide smart alignment choreography
      const waypoints = [
        [264, 30],
        [264, 30],
        [32, 153],
        [32, 153],
      ];

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          const seg = elapsed * 0.56;
          const idx = Math.floor(seg) % waypoints.length;
          const nxt = (idx + 1) % waypoints.length;
          const frac = FORMA.smoothstep(0.18, 0.86, seg - Math.floor(seg));
          const tx = FORMA.lerp(waypoints[idx][0], waypoints[nxt][0], frac);
          const ty = FORMA.lerp(waypoints[idx][1], waypoints[nxt][1], frac);
          const str = Number(FORMA.params.snapStrength) || 0.85;
          sx.set(FORMA.magneticSnap(tx, snapX, 12, str));
          sy.set(FORMA.magneticSnap(ty, snapY, 12, str));
        }

        const x = sx.step(dt), y = sy.step(dt);
        drag.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0)';

        const showDist = FORMA.params.showDistances !== false;
        const cx = x + DW / 2, cy = y + DH / 2;

        // Vertical alignments (Header center-X=110, Spec center-X=342)
        const alignHeaderCX = Math.abs(cx - 110) < 4.5;
        const alignSpecCX = Math.abs(cx - 342) < 4.5;
        if (alignHeaderCX) {
          vl.setAttribute('x1', '110'); vl.setAttribute('x2', '110'); vl.setAttribute('opacity', '0.9');
          vr.setAttribute('x1', '28'); vr.setAttribute('x2', '28'); vr.setAttribute('opacity', '0.45');
        } else if (alignSpecCX) {
          vl.setAttribute('x1', '342'); vl.setAttribute('x2', '342'); vl.setAttribute('opacity', '0.9');
          vr.setAttribute('opacity', '0');
        } else {
          vl.setAttribute('opacity', '0');
          vr.setAttribute('opacity', '0');
        }

        // Horizontal alignments (Header center-Y=71, Spec center-Y=194)
        const alignHeaderCY = Math.abs(cy - 71) < 4.5;
        const alignSpecCY = Math.abs(cy - 194) < 4.5;
        if (alignHeaderCY) {
          hl.setAttribute('y1', '71'); hl.setAttribute('y2', '71'); hl.setAttribute('opacity', '0.9');
          hb.setAttribute('y1', '28'); hb.setAttribute('y2', '28'); hb.setAttribute('opacity', '0.4');
          cpill.style.top = '71px';
          cpill.classList.add('active');
        } else if (alignSpecCY) {
          hl.setAttribute('y1', '194'); hl.setAttribute('y2', '194'); hl.setAttribute('opacity', '0.9');
          hb.setAttribute('opacity', '0');
          cpill.style.top = '194px';
          cpill.classList.add('active');
        } else {
          hl.setAttribute('opacity', '0');
          hb.setAttribute('opacity', '0');
          cpill.classList.remove('active');
        }

        // Horizontal gap badge
        if (showDist && alignHeaderCY && x > 198) {
          const d = Math.round(x - 192);
          gapH.textContent = d + 'px';
          gapH.style.left = (192 + d / 2) + 'px';
          gapH.style.top = '71px';
          gapH.style.opacity = '1';
        } else if (showDist && alignSpecCY && x + DW < 238) {
          const d = Math.round(244 - (x + DW));
          gapH.textContent = d + 'px';
          gapH.style.left = (x + DW + d / 2) + 'px';
          gapH.style.top = '194px';
          gapH.style.opacity = '1';
        } else {
          gapH.style.opacity = '0';
        }

        // Vertical gap badge
        if (showDist && alignHeaderCX && y > 118) {
          const d = Math.round(y - 114);
          gapV.textContent = d + 'px';
          gapV.style.left = '110px';
          gapV.style.top = (114 + d / 2) + 'px';
          gapV.style.opacity = '1';
        } else if (showDist && alignSpecCX && y + DH < 142) {
          const d = Math.round(146 - (y + DH));
          gapV.textContent = d + 'px';
          gapV.style.left = '342px';
          gapV.style.top = (y + DH + d / 2) + 'px';
          gapV.style.opacity = '1';
        } else {
          gapV.style.opacity = '0';
        }
      });
    `,
  },

  // =========================================================================
  // 198. motion-zoom-grid
  // =========================================================================
  {
    slug: 'motion-zoom-grid',
    section: 'motion',
    group: 'creative-media',
    titleZh: '精密像素标尺缩放网格',
    titleEn: 'Precision Pixel Zoom Grid',
    summaryZh: '深色精密制图视口，缩放时同步驱动双轴高亮投影标尺、亚像素网格与矢量选框。',
    summaryEn: 'Dark CAD-grade drafting viewport scaling vector glyph selection, dual projection rulers, and sub-pixel grids in lockstep.',
    tags: ['设计工具'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'dark',
    params: [
      { key: 'zoomTarget', labelZh: '默认倍率', labelEn: 'Zoom %', type: 'range', defaultValue: 193, min: 80, max: 360, step: 10, unit: '%' },
      { key: 'accent', labelZh: '强调光色', labelEn: 'Accent', type: 'color', defaultValue: '#38bdf8' },
      { key: 'subGrid', labelZh: '亚像素网格', labelEn: 'Sub-pixel Grid', type: 'toggle', defaultValue: true },
    ],
    html: `
      <div class="zg-frame" id="zg-frame">
        <canvas id="zg-cv"></canvas>
        <div class="zg-hud" id="zg-hud">
          <span class="zg-chip mono" id="zg-grid-lbl">GRID 8px</span>
          <span class="zg-sep"></span>
          <button class="zg-pct-btn mono" id="zg-pct" title="Click to cycle zoom">193%</button>
          <span class="zg-sep"></span>
          <span class="zg-chip mono" id="zg-mult">1.93x ZOOM</span>
        </div>
      </div>
    `,
    css: `
      .zg-frame {
        position: fixed;
        inset: 0;
        width: 100%;
        height: 100%;
        overflow: hidden;
        background: #050608;
        cursor: ns-resize;
        touch-action: none;
        user-select: none;
      }
      #zg-cv { width: 100%; height: 100%; display: block; }
      .zg-hud {
        position: absolute;
        left: 50%;
        bottom: 18px;
        transform: translateX(-50%);
        display: flex;
        align-items: center;
        gap: 11px;
        padding: 6px 15px;
        border-radius: 99px;
        background: rgba(11, 16, 25, 0.9);
        border: 1px solid rgba(125, 211, 252, 0.22);
        box-shadow: 0 12px 28px rgba(0, 0, 0, 0.58);
        backdrop-filter: blur(12px);
      }
      .zg-chip {
        font-size: 9px;
        font-weight: 600;
        letter-spacing: 0.06em;
        color: rgba(148, 163, 184, 0.86);
        white-space: nowrap;
      }
      .zg-sep {
        width: 1px;
        height: 11px;
        background: rgba(148, 197, 255, 0.18);
      }
      .zg-pct-btn {
        background: none;
        border: none;
        padding: 0 2px 2px;
        color: #f8fafc;
        font-size: 11px;
        font-weight: 700;
        min-width: 42px;
        text-align: center;
        border-bottom: 1.5px solid var(--accent);
        cursor: pointer;
        font-variant-numeric: tabular-nums;
      }
    `,
    js: `
      const frame = document.getElementById('zg-frame');
      const cv = document.getElementById('zg-cv');
      const ctx = cv.getContext('2d');
      const pctEl = document.getElementById('zg-pct');
      const gridLbl = document.getElementById('zg-grid-lbl');
      const multEl = document.getElementById('zg-mult');
      const idle = FORMA.createIdleController(frame, 2400);

      let W = 640, H = 400;
      const R = 22;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      function resize() {
        W = Math.max(320, frame.clientWidth || window.innerWidth || 640);
        H = Math.max(240, frame.clientHeight || window.innerHeight || 400);
        cv.width = Math.round(W * dpr);
        cv.height = Math.round(H * dpr);
      }
      resize();
      window.addEventListener('resize', resize);

      const spZoom = new FORMA.Spring(104, { stiffness: 120, damping: 20 });

      pctEl.addEventListener('click', (e) => {
        e.stopPropagation();
        idle.markInput();
        const next = spZoom.target < 170 ? 193 : spZoom.target < 270 ? 310 : 100;
        spZoom.set(next);
      });

      let dragY = null, startZ = 193;
      frame.addEventListener('pointerdown', (e) => {
        if (e.target.tagName === 'BUTTON') return;
        idle.markInput(); dragY = e.clientY; startZ = spZoom.target;
        frame.setPointerCapture(e.pointerId);
      });
      frame.addEventListener('pointermove', (e) => {
        idle.markInput();
        if (dragY !== null) {
          spZoom.set(FORMA.clamp(startZ + (dragY - e.clientY) * 2.2, 80, 380));
        } else {
          // Hover smoothly previews zoom level across horizontal axis
          const frac = FORMA.clamp(e.clientX / Math.max(1, W), 0, 1);
          spZoom.set(110 + frac * 170);
        }
      });
      window.addEventListener('pointerup', () => { dragY = null; });
      frame.addEventListener('wheel', (e) => {
        e.preventDefault();
        idle.markInput();
        spZoom.set(FORMA.clamp(spZoom.target - e.deltaY * 0.25, 80, 380));
      }, { passive: false });

      FORMA.onUpdate(({ reason, params }) => {
        if (reason === 'params' || reason === 'reset') {
          spZoom.set(Number(params.zoomTarget) || 193);
        }
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          // Smooth breathing zoom sweep: 100% -> 240% -> 100%
          const wave = 0.5 - 0.5 * Math.cos(elapsed * 0.96);
          spZoom.set(100 + wave * 150);
        }
        const zoom = spZoom.step(dt);
        const scale = zoom / 100;
        const accent = String(FORMA.params.accent || '#38bdf8');

        ctx.save();
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, W, H);
        ctx.fillStyle = '#050608';
        ctx.fillRect(0, 0, W, H);

        const cx = R + (W - R) / 2;
        const cy = R + (H - R - 24) / 2;

        // Sub-pixel grid
        const major = 48 * scale;
        const sub = major / 4;
        if (FORMA.params.subGrid !== false && scale > 1.15) {
          const alpha = FORMA.clamp((scale - 1.15) / 1.1, 0, 1) * 0.055;
          ctx.strokeStyle = 'rgba(148,197,255,' + alpha.toFixed(3) + ')';
          ctx.lineWidth = 1;
          for (let x = cx - Math.ceil(cx / sub) * sub; x < W; x += sub) {
            if (x < R) continue;
            ctx.beginPath(); ctx.moveTo(x, R); ctx.lineTo(x, H); ctx.stroke();
          }
          for (let y = cy - Math.ceil(cy / sub) * sub; y < H; y += sub) {
            if (y < R) continue;
            ctx.beginPath(); ctx.moveTo(R, y); ctx.lineTo(W, y); ctx.stroke();
          }
        }

        // Major grid
        ctx.strokeStyle = 'rgba(148,197,255,0.095)';
        ctx.lineWidth = 1;
        for (let x = cx - Math.ceil(cx / major) * major; x < W; x += major) {
          if (x < R) continue;
          ctx.beginPath(); ctx.moveTo(x, R); ctx.lineTo(x, H); ctx.stroke();
        }
        for (let y = cy - Math.ceil(cy / major) * major; y < H; y += major) {
          if (y < R) continue;
          ctx.beginPath(); ctx.moveTo(R, y); ctx.lineTo(W, y); ctx.stroke();
        }

        // Center crosshair axes
        ctx.strokeStyle = 'rgba(56,189,248,0.12)';
        ctx.beginPath();
        ctx.moveTo(cx, R); ctx.lineTo(cx, H);
        ctx.moveTo(R, cy); ctx.lineTo(W, cy);
        ctx.stroke();

        // Artwork bounding box (base 88x68 px at 100%)
        const bw = 72 * scale;
        const bh = 60 * scale;
        const bx = cx - bw / 2;
        const by = cy - bh / 2;

        // Selection box fill + outline
        ctx.fillStyle = 'rgba(56,189,248,0.035)';
        ctx.fillRect(bx, by, bw, bh);
        ctx.strokeStyle = accent;
        ctx.lineWidth = 1.1;
        ctx.strokeRect(bx, by, bw, bh);

        // Corner handles
        const hs = 5;
        [[bx, by], [bx + bw, by], [bx, by + bh], [bx + bw, by + bh]].forEach(([hx, hy]) => {
          ctx.fillStyle = '#050608';
          ctx.fillRect(hx - hs / 2, hy - hs / 2, hs, hs);
          ctx.strokeStyle = accent;
          ctx.lineWidth = 1.15;
          ctx.strokeRect(hx - hs / 2, hy - hs / 2, hs, hs);
        });

        // Bold geometric "F" + glowing accent orb "."
        ctx.save();
        ctx.translate(cx, cy);
        ctx.fillStyle = '#f8fafc';
        ctx.font = '800 ' + (46 * scale).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('F', -9 * scale, 1.5 * scale);

        const dotX = 20 * scale, dotY = 12 * scale, dotR = 4.8 * scale;
        const dg = ctx.createRadialGradient(dotX, dotY, 0.5, dotX, dotY, dotR * 2.2);
        dg.addColorStop(0, 'rgba(96,165,250,0.66)');
        dg.addColorStop(0.55, 'rgba(37,99,235,0.26)');
        dg.addColorStop(1, 'rgba(37,99,235,0)');
        ctx.fillStyle = dg;
        ctx.beginPath(); ctx.arc(dotX, dotY, dotR * 2.2, 0, Math.PI * 2); ctx.fill();

        const orbG = ctx.createRadialGradient(dotX - dotR * 0.3, dotY - dotR * 0.3, dotR * 0.12, dotX, dotY, dotR);
        orbG.addColorStop(0, '#bae6fd');
        orbG.addColorStop(0.42, accent);
        orbG.addColorStop(1, '#1d4ed8');
        ctx.fillStyle = orbG;
        ctx.beginPath(); ctx.arc(dotX, dotY, dotR, 0, Math.PI * 2); ctx.fill();
        ctx.restore();

        // Dimension callouts ("88 px", "68 px")
        ctx.strokeStyle = 'rgba(125,211,252,0.42)';
        ctx.lineWidth = 0.85;
        const dimTopY = by - 11;
        ctx.beginPath();
        ctx.moveTo(bx, dimTopY); ctx.lineTo(bx + bw, dimTopY);
        ctx.moveTo(bx, dimTopY - 3); ctx.lineTo(bx, dimTopY + 3);
        ctx.moveTo(bx + bw, dimTopY - 3); ctx.lineTo(bx + bw, dimTopY + 3);
        ctx.stroke();

        const dimRightX = bx + bw + 11;
        ctx.beginPath();
        ctx.moveTo(dimRightX, by); ctx.lineTo(dimRightX, by + bh);
        ctx.moveTo(dimRightX - 3, by); ctx.lineTo(dimRightX + 3, by);
        ctx.moveTo(dimRightX - 3, by + bh); ctx.lineTo(dimRightX + 3, by + bh);
        ctx.stroke();

        ctx.fillStyle = '#070b12';
        ctx.fillRect(cx - 18, dimTopY - 6, 36, 12);
        ctx.fillRect(dimRightX + 4, cy - 6, 32, 12);
        ctx.fillStyle = '#bae6fd';
        ctx.font = '600 8px ui-monospace, SFMono-Regular, monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('88 px', cx, dimTopY);
        ctx.fillText('68 px', dimRightX + 20, cy);

        // Top & Left Rulers
        ctx.fillStyle = '#070a10';
        ctx.fillRect(0, 0, W, R);
        ctx.fillRect(0, 0, R, H);

        // Highlighted projection spans on rulers
        ctx.fillStyle = 'rgba(56,189,248,0.16)';
        ctx.fillRect(Math.max(R, bx), 0, Math.min(W, bx + bw) - Math.max(R, bx), R);
        ctx.fillRect(0, Math.max(R, by), R, Math.min(H, by + bh) - Math.max(R, by));
        ctx.fillStyle = accent;
        ctx.fillRect(Math.max(R, bx), R - 1.5, Math.min(W, bx + bw) - Math.max(R, bx), 1.5);
        ctx.fillRect(R - 1.5, Math.max(R, by), 1.5, Math.min(H, by + bh) - Math.max(R, by));

        ctx.strokeStyle = 'rgba(148,197,255,0.18)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, R); ctx.lineTo(W, R);
        ctx.moveTo(R, 0); ctx.lineTo(R, H);
        ctx.stroke();

        // Ruler ticks & labels
        ctx.fillStyle = 'rgba(148,163,184,0.68)';
        ctx.font = '600 7.5px ui-monospace, SFMono-Regular, monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'alphabetic';
        const unit = 48;
        for (let k = -10; k <= 10; k++) {
          const rx = cx + k * unit * scale;
          if (rx > R + 3 && rx < W - 4) {
            ctx.beginPath(); ctx.moveTo(rx, R - 6); ctx.lineTo(rx, R); ctx.stroke();
            ctx.fillText(String(k * 40), rx + 2, 11);
          }
          const ry = cy + k * unit * scale;
          if (ry > R + 3 && ry < H - 4) {
            ctx.beginPath(); ctx.moveTo(R - 6, ry); ctx.lineTo(R, ry); ctx.stroke();
          }
        }
        ctx.restore();

        // HUD readouts
        pctEl.textContent = Math.round(zoom) + '%';
        multEl.textContent = scale.toFixed(2) + 'x ZOOM';
        gridLbl.textContent = zoom > 260 ? 'GRID 4px' : zoom > 160 ? 'GRID 8px' : 'GRID 16px';
      });
    `,
  },

  // =========================================================================
  // 199. motion-variable-font
  // =========================================================================
  {
    slug: 'motion-variable-font',
    section: 'motion',
    group: 'creative-media',
    titleZh: '可变字体无级字重轴滑块',
    titleEn: 'Variable Font Axis Sliders',
    summaryZh: '字重与字距双轴精密排版实验室，实时平滑驱动大字号标本、光学基线与轴值胶囊。',
    summaryEn: 'Precision typography axis lab with live weight and tracking sliders, optical metric guides, and spring interpolation.',
    tags: ['设计工具', '微交互'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'light',
    params: [
      { key: 'weight', labelZh: '字重 WGHT', labelEn: 'Weight', type: 'range', defaultValue: 260, min: 150, max: 850, step: 10 },
      { key: 'tracking', labelZh: '字距 TRCK', labelEn: 'Tracking', type: 'range', defaultValue: -20, min: -40, max: 40, step: 1 },
      { key: 'accent', labelZh: '强调色', labelEn: 'Accent', type: 'color', defaultValue: '#007aff' },
    ],
    html: `
      <div class="vf-card" id="vf-card">
        <div class="vf-head">
          <div class="vf-head-l">
            <span class="vf-dot"></span>
            <span class="vf-title">FORMA GROTESK VF</span>
          </div>
          <span class="vf-chip mono" id="vf-chip">EXTRALIGHT · 230</span>
        </div>
        <div class="vf-stage" id="vf-stage">
          <div class="vf-guide cap"><span class="vf-gl mono">CAP</span><span class="vf-gr mono">118</span></div>
          <div class="vf-guide xht"><span class="vf-gl mono">X-HT</span><span class="vf-gr mono">82</span></div>
          <div class="vf-guide base"><span class="vf-gl mono">BASE</span><span class="vf-gr mono">0</span></div>
          <div class="vf-word" id="vf-word">Aa</div>
        </div>
        <div class="vf-controls">
          <div class="vf-row">
            <span class="vf-lbl mono">WGHT</span>
            <div class="vf-track-wrap">
              <div class="vf-fill" id="vf-wf"></div>
              <input class="vf-range" id="vf-w" type="range" min="150" max="850" value="260" />
            </div>
            <span class="vf-num mono" id="vf-wv">260</span>
          </div>
          <div class="vf-row">
            <span class="vf-lbl mono">TRCK</span>
            <div class="vf-track-wrap">
              <div class="vf-fill" id="vf-tf"></div>
              <input class="vf-range" id="vf-t" type="range" min="-40" max="40" value="-20" />
            </div>
            <span class="vf-num mono" id="vf-tv">-20</span>
          </div>
        </div>
      </div>
    `,
    css: `
      .vf-card {
        width: min(468px, 92vw);
        background: var(--card-bg);
        border: 1px solid rgba(15, 23, 42, 0.08);
        border-radius: 20px;
        padding: 15px 20px 17px;
        box-shadow: 0 20px 50px rgba(15, 23, 42, 0.08), 0 2px 8px rgba(15, 23, 42, 0.04);
        user-select: none;
      }
      [data-theme="dark"] .vf-card {
        border-color: rgba(255, 255, 255, 0.1);
        box-shadow: 0 22px 54px rgba(0, 0, 0, 0.55);
      }
      .vf-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 10px;
      }
      .vf-head-l { display: flex; align-items: center; gap: 7px; }
      .vf-dot {
        width: 6px; height: 6px; border-radius: 50%;
        background: var(--accent);
      }
      .vf-title { font-size: 9.5px; font-weight: 700; letter-spacing: 0.1em; color: var(--ink-2); }
      .vf-chip {
        font-size: 9px; font-weight: 700; letter-spacing: 0.05em; color: var(--accent);
        background: color-mix(in srgb, var(--accent) 8%, var(--card-bg));
        border: 1px solid color-mix(in srgb, var(--accent) 20%, transparent);
        padding: 3px 9px; border-radius: 6px;
        font-variant-numeric: tabular-nums;
      }
      .vf-stage {
        position: relative;
        height: 162px;
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        cursor: ew-resize;
      }
      .vf-guide {
        position: absolute;
        left: 0;
        right: 0;
        height: 1px;
        border-top: 1px dashed rgba(15, 23, 42, 0.08);
        pointer-events: none;
      }
      [data-theme="dark"] .vf-guide { border-top-color: rgba(255, 255, 255, 0.09); }
      .vf-gl, .vf-gr {
        position: absolute;
        top: -10px;
        font-size: 7.5px;
        font-weight: 600;
        letter-spacing: 0.06em;
        color: var(--ink-3);
        opacity: 0.72;
      }
      .vf-gl { left: 0; }
      .vf-gr { right: 0; }
      .vf-guide.cap { top: 30px; }
      .vf-guide.xht { top: 58px; opacity: 0.65; }
      .vf-guide.base {
        top: 126px;
        border-top-style: solid;
        border-top-color: color-mix(in srgb, var(--accent) 32%, transparent);
      }
      .vf-guide.base .vf-gl { color: var(--accent); opacity: 0.9; }
      .vf-word {
        font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", system-ui, sans-serif;
        font-size: 130px;
        line-height: 1;
        color: var(--ink);
        font-variation-settings: "wght" 260;
        will-change: letter-spacing, font-weight;
        transform: translateY(-2px);
      }
      .vf-controls {
        margin-top: 8px;
        padding-top: 12px;
        border-top: 1px solid var(--line);
        display: flex;
        flex-direction: column;
        gap: 11px;
      }
      .vf-row { display: flex; align-items: center; gap: 12px; }
      .vf-lbl { width: 34px; font-size: 9px; font-weight: 700; letter-spacing: 0.08em; color: var(--ink-3); }
      .vf-num {
        width: 44px; text-align: right; font-size: 10px;
        color: var(--ink-2); font-weight: 600;
        font-variant-numeric: tabular-nums;
      }
      .vf-track-wrap {
        flex: 1;
        position: relative;
        height: 18px;
        display: flex;
        align-items: center;
      }
      .vf-fill {
        position: absolute;
        left: 0;
        height: 2.5px;
        border-radius: 99px;
        background: var(--accent);
        pointer-events: none;
      }
      .vf-range {
        width: 100%;
        -webkit-appearance: none;
        appearance: none;
        height: 2.5px;
        border-radius: 99px;
        background: rgba(15, 23, 42, 0.09);
        outline: none;
        cursor: pointer;
      }
      [data-theme="dark"] .vf-range { background: rgba(255, 255, 255, 0.14); }
      .vf-range::-webkit-slider-thumb {
        -webkit-appearance: none;
        width: 13px;
        height: 13px;
        border-radius: 50%;
        background: #ffffff;
        border: 2px solid var(--accent);
        box-shadow: 0 2px 6px rgba(15, 23, 42, 0.18);
      }
    `,
    js: `
      const card = document.getElementById('vf-card');
      const stageBox = document.getElementById('vf-stage');
      const word = document.getElementById('vf-word');
      const wIn = document.getElementById('vf-w'), tIn = document.getElementById('vf-t');
      const wv = document.getElementById('vf-wv'), tv = document.getElementById('vf-tv');
      const wf = document.getElementById('vf-wf'), tf = document.getElementById('vf-tf');
      const chip = document.getElementById('vf-chip');
      const idle = FORMA.createIdleController(card, 2400);

      const spW = new FORMA.Spring(225, { stiffness: 150, damping: 22 });
      const spT = new FORMA.Spring(-28, { stiffness: 150, damping: 22 });

      function weightName(w) {
        if (w < 260) return 'EXTRALIGHT';
        if (w < 360) return 'LIGHT';
        if (w < 460) return 'REGULAR';
        if (w < 560) return 'MEDIUM';
        if (w < 660) return 'SEMIBOLD';
        if (w < 760) return 'BOLD';
        return 'EXTRABOLD';
      }

      wIn.addEventListener('input', () => { idle.markInput(); spW.set(Number(wIn.value)); });
      tIn.addEventListener('input', () => { idle.markInput(); spT.set(Number(tIn.value)); });
      stageBox.addEventListener('pointermove', (e) => {
        idle.markInput();
        const r = stageBox.getBoundingClientRect();
        const fx = FORMA.clamp((e.clientX - r.left) / r.width, 0, 1);
        const fy = FORMA.clamp((e.clientY - r.top) / r.height, 0, 1);
        spW.set(170 + fx * 640);
        spT.set(-34 + (1 - fy) * 56);
      });
      stageBox.addEventListener('pointerdown', (e) => {
        idle.markInput();
        const r = stageBox.getBoundingClientRect();
        const fx = FORMA.clamp((e.clientX - r.left) / r.width, 0, 1);
        spW.set(170 + fx * 640);
      });

      FORMA.onUpdate(({ reason, params }) => {
        if (reason === 'params' || reason === 'reset') {
          spW.set(Number(params.weight) || 260);
          spT.set(Number(params.tracking) || -20);
        }
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          // Sweep gracefully from ExtraLight (~210) through Semibold/Bold (~740)
          const wave = 0.5 - 0.5 * Math.cos(elapsed * 0.85);
          spW.set(210 + wave * 520);
          spT.set(-32 + wave * 48);
        }
        const w = spW.step(dt), t = spT.step(dt);
        const wRound = Math.round(w);
        const tRound = Math.round(t);
        const em = t / 1000;
        word.style.fontWeight = String(wRound);
        word.style.fontVariationSettings = '"wght" ' + wRound;
        word.style.letterSpacing = em.toFixed(4) + 'em';
        if (idle.idle) { wIn.value = String(wRound); tIn.value = String(tRound); }
        wf.style.width = FORMA.clamp(((w - 150) / 700) * 100, 0, 100).toFixed(1) + '%';
        tf.style.width = FORMA.clamp(((t + 40) / 80) * 100, 0, 100).toFixed(1) + '%';
        wv.textContent = String(wRound);
        tv.textContent = (tRound > 0 ? '+' : '') + String(tRound);
        chip.textContent = weightName(wRound) + ' · ' + wRound;
      });
    `,
  },

  // =========================================================================
  // 200. motion-optical-loupe
  // =========================================================================
  {
    slug: 'motion-optical-loupe',
    section: 'motion',
    group: 'creative-media',
    titleZh: '7×7 像素光学取色放大镜',
    titleEn: '7×7 Pixel Optical Loupe',
    summaryZh: '悬浮圆形光学放大镜，滑过色彩重叠圆与色板矩阵时实时放大 7×7 像素网格与中心色值。',
    summaryEn: 'Circular optical loupe gliding over overlapping chromatic circles and swatch tiles with a crisp 7×7 magnified pixel grid.',
    tags: ['设计工具', '光学材质'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'light',
    params: [
      { key: 'loupeSize', labelZh: '镜面直径', labelEn: 'Loupe Diameter', type: 'range', defaultValue: 118, min: 88, max: 144, step: 2, unit: 'px' },
      { key: 'showGrid', labelZh: '像素网格线', labelEn: 'Pixel Grid', type: 'toggle', defaultValue: true },
      { key: 'accent', labelZh: '准星框色', labelEn: 'Reticle Color', type: 'color', defaultValue: '#ffffff' },
    ],
    html: `
      <div class="ol-wrap" id="ol-wrap">
        <canvas id="ol-art" width="520" height="320"></canvas>
        <div class="ol-loupe" id="ol-loupe">
          <canvas id="ol-mag" width="140" height="140"></canvas>
          <div class="ol-glass"></div>
          <div class="ol-chip mono" id="ol-chip">
            <span class="ol-dot" id="ol-dot"></span>
            <span id="ol-hex">#4364F5</span>
          </div>
        </div>
      </div>
    `,
    css: `
      .ol-wrap {
        position: relative;
        width: min(520px, 92vw);
        height: 320px;
        border-radius: 22px;
        overflow: visible;
        cursor: none;
        touch-action: none;
        user-select: none;
        box-shadow: 0 24px 56px rgba(15, 23, 42, 0.16), 0 4px 14px rgba(15, 23, 42, 0.08);
      }
      [data-theme="dark"] .ol-wrap {
        box-shadow: 0 26px 64px rgba(0, 0, 0, 0.6);
      }
      #ol-art {
        width: 100%;
        height: 100%;
        display: block;
        border-radius: 22px;
        border: 1px solid rgba(15, 23, 42, 0.08);
      }
      .ol-loupe {
        position: absolute;
        width: 118px;
        height: 118px;
        border-radius: 50%;
        pointer-events: none;
        transform: translate(-50%, -50%);
        border: 3px solid #ffffff;
        box-shadow:
          0 0 0 1px rgba(15, 23, 42, 0.24),
          0 18px 40px rgba(15, 23, 42, 0.36);
      }
      #ol-mag { width: 100%; height: 100%; border-radius: 50%; display: block; }
      .ol-glass {
        position: absolute;
        inset: 0;
        border-radius: 50%;
        background: radial-gradient(circle at 32% 24%, rgba(255,255,255,0.28), rgba(255,255,255,0) 54%);
        box-shadow: inset 0 2px 6px rgba(255,255,255,0.45), inset 0 -4px 10px rgba(15,23,42,0.18);
        pointer-events: none;
      }
      .ol-chip {
        position: absolute;
        left: 50%;
        bottom: -26px;
        transform: translateX(-50%);
        display: flex;
        align-items: center;
        gap: 6px;
        background: #0c1018;
        color: #f8fafc;
        border: 1px solid rgba(255, 255, 255, 0.2);
        font-size: 10px;
        font-weight: 700;
        padding: 3.5px 9px 3.5px 7px;
        border-radius: 99px;
        white-space: nowrap;
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.34);
        font-variant-numeric: tabular-nums;
      }
      .ol-dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        border: 1px solid rgba(255, 255, 255, 0.55);
        flex-shrink: 0;
      }
    `,
    js: `
      const wrap = document.getElementById('ol-wrap');
      const art = document.getElementById('ol-art');
      const actx = art.getContext('2d', { willReadFrequently: true });
      const loupe = document.getElementById('ol-loupe');
      const mag = document.getElementById('ol-mag');
      const mctx = mag.getContext('2d');
      const hexEl = document.getElementById('ol-hex');
      const dotEl = document.getElementById('ol-dot');
      const idle = FORMA.createIdleController(wrap, 2400);

      const W = 520, H = 320;

      // Paint studio chromatic swatch board matching visual composition
      const bg = actx.createLinearGradient(0, 0, W, H);
      bg.addColorStop(0.0, '#0f2162');
      bg.addColorStop(0.32, '#1d4ed8');
      bg.addColorStop(0.56, '#38bdf8');
      bg.addColorStop(0.78, '#f472b6');
      bg.addColorStop(1.0, '#fb923c');
      actx.fillStyle = bg;
      actx.fillRect(0, 0, W, H);

      // Soft warm bottom-right corner wash
      const wash = actx.createRadialGradient(W * 0.86, H * 0.88, 16, W * 0.82, H * 0.82, 260);
      wash.addColorStop(0, 'rgba(251, 146, 60, 0.78)');
      wash.addColorStop(0.5, 'rgba(244, 114, 182, 0.36)');
      wash.addColorStop(1, 'rgba(0,0,0,0)');
      actx.fillStyle = wash;
      actx.fillRect(0, 0, W, H);

      // 4 large overlapping translucent chromatic circles
      const circles = [
        [142, 112, 56, 'rgba(56, 189, 248, 0.80)'],
        [232, 112, 56, 'rgba(216, 134, 248, 0.82)'],
        [322, 112, 56, 'rgba(250, 204, 21, 0.82)'],
        [406, 112, 50, 'rgba(52, 211, 153, 0.80)'],
      ];
      circles.forEach(([cx, cy, r, col]) => {
        actx.fillStyle = col;
        actx.beginPath();
        actx.arc(cx, cy, r, 0, Math.PI * 2);
        actx.fill();
      });

      // Horizontal rainbow spectrum bar
      const specG = actx.createLinearGradient(28, 0, W - 28, 0);
      specG.addColorStop(0.0, '#ef4444');
      specG.addColorStop(0.2, '#f59e0b');
      specG.addColorStop(0.4, '#22c55e');
      specG.addColorStop(0.6, '#06b6d4');
      specG.addColorStop(0.8, '#6366f1');
      specG.addColorStop(1.0, '#ec4899');
      actx.fillStyle = specG;
      actx.beginPath();
      actx.roundRect(28, 202, W - 56, 12, 6);
      actx.fill();

      // 8 crisp rounded color swatch tiles
      const swatches = ['#0b101b', '#ef4444', '#f97316', '#facc15', '#22c55e', '#38bdf8', '#6366f1', '#ec4899'];
      const swGap = 10;
      const swW = (W - 56 - swGap * 7) / 8;
      swatches.forEach((col, i) => {
        actx.fillStyle = col;
        actx.beginPath();
        actx.roundRect(28 + i * (swW + swGap), 228, swW, 34, 8);
        actx.fill();
      });

      const imgData = actx.getImageData(0, 0, W, H).data;
      const sx = new FORMA.Spring(386, { stiffness: 220, damping: 24 });
      const sy = new FORMA.Spring(214, { stiffness: 220, damping: 24 });

      function updatePtr(e) {
        const r = wrap.getBoundingClientRect();
        const px = (e.clientX - r.left) * (W / r.width);
        const py = (e.clientY - r.top) * (H / r.height);
        sx.set(FORMA.clamp(px, 44, W - 44));
        sy.set(FORMA.clamp(py, 44, H - 44));
      }
      wrap.addEventListener('pointermove', (e) => { idle.markInput(); updatePtr(e); });
      wrap.addEventListener('pointerdown', (e) => { idle.markInput(); updatePtr(e); });

      const orbitPts = [
        [394, 212],
        [312, 168],
        [204, 114],
        [118, 146],
        [134, 236],
      ];

      FORMA.createLoop(({ dt, elapsed }) => {
        const sz = Number(FORMA.params.loupeSize) || 118;
        loupe.style.width = sz + 'px';
        loupe.style.height = sz + 'px';

        if (idle.idle) {
          const seg = elapsed * 0.65;
          const idx = Math.floor(seg) % orbitPts.length;
          const nxt = (idx + 1) % orbitPts.length;
          const t = FORMA.smoothstep(0.05, 0.95, seg - Math.floor(seg));
          sx.set(FORMA.lerp(orbitPts[idx][0], orbitPts[nxt][0], t));
          sy.set(FORMA.lerp(orbitPts[idx][1], orbitPts[nxt][1], t));
        }

        const x = sx.step(dt), y = sy.step(dt);
        loupe.style.left = (x / W * 100) + '%';
        loupe.style.top = (y / H * 100) + '%';

        const N = 7, cell = mag.width / N;
        const cx = Math.round(x), cy = Math.round(y);
        mctx.clearRect(0, 0, mag.width, mag.height);
        let centerHex = '#4364F5';
        for (let gy = -3; gy <= 3; gy++) {
          for (let gx = -3; gx <= 3; gx++) {
            const px = FORMA.clamp(cx + gx * 4, 0, W - 1);
            const py = FORMA.clamp(cy + gy * 4, 0, H - 1);
            const idx = (py * W + px) * 4;
            const r = imgData[idx], g = imgData[idx + 1], b = imgData[idx + 2];
            mctx.fillStyle = 'rgb(' + r + ',' + g + ',' + b + ')';
            mctx.fillRect((gx + 3) * cell, (gy + 3) * cell, cell + 0.6, cell + 0.6);
            if (gx === 0 && gy === 0) {
              centerHex = '#' + [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase();
            }
          }
        }
        if (FORMA.params.showGrid !== false) {
          mctx.strokeStyle = 'rgba(255,255,255,0.3)';
          mctx.lineWidth = 1;
          for (let i = 1; i < N; i++) {
            mctx.beginPath(); mctx.moveTo(i * cell, 0); mctx.lineTo(i * cell, mag.height); mctx.stroke();
            mctx.beginPath(); mctx.moveTo(0, i * cell); mctx.lineTo(mag.width, i * cell); mctx.stroke();
          }
        }
        // Center pixel reticle square
        mctx.strokeStyle = 'rgba(0,0,0,0.48)';
        mctx.lineWidth = 3;
        mctx.strokeRect(3 * cell + 1, 3 * cell + 1, cell - 2, cell - 2);
        mctx.strokeStyle = String(FORMA.params.accent || '#ffffff');
        mctx.lineWidth = 1.8;
        mctx.strokeRect(3 * cell + 1, 3 * cell + 1, cell - 2, cell - 2);

        hexEl.textContent = centerHex;
        dotEl.style.backgroundColor = centerHex;
      });
    `,
  },

  // =========================================================================
  // 201. motion-grid-snap-toggle
  // =========================================================================
  {
    slug: 'motion-grid-snap-toggle',
    section: 'motion',
    group: 'creative-media',
    titleZh: '网格吸附磁性开关卡',
    titleEn: 'Magnetic Grid Snap Toggle',
    summaryZh: '极简点阵画板与悬浮磁性开关，开启后矢量方块弹簧磁吸至网格交点并亮起蓝虚线准星。',
    summaryEn: 'Minimal dot-grid artboard paired with a floating snap toggle that pulls a vector square onto intersections with dashed guides.',
    tags: ['设计工具', '弹簧动画'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'light',
    params: [
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 300, min: 140, max: 480, step: 10 },
      { key: 'damping', labelZh: '阻尼系数', labelEn: 'Damping', type: 'range', defaultValue: 20, min: 10, max: 36, step: 1 },
      { key: 'accent', labelZh: '吸附主色', labelEn: 'Snap Accent', type: 'color', defaultValue: '#007aff' },
    ],
    html: `
      <div class="gs-wrap" id="gs-card">
        <div class="gs-board" id="gs-board">
          <canvas id="gs-cv" width="376" height="196"></canvas>
        </div>
        <button class="gs-pill" id="gs-btn" type="button" aria-label="Toggle Snap to Grid">
          <svg class="gs-ico" width="13" height="13" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
            <circle cx="3" cy="3" r="1.4"/><circle cx="7" cy="3" r="1.4"/><circle cx="11" cy="3" r="1.4"/>
            <circle cx="3" cy="7" r="1.4"/><circle cx="7" cy="7" r="1.4"/><circle cx="11" cy="7" r="1.4"/>
            <circle cx="3" cy="11" r="1.4"/><circle cx="7" cy="11" r="1.4"/><circle cx="11" cy="11" r="1.4"/>
          </svg>
          <span class="gs-lbl">Snap to Grid</span>
          <span class="gs-switch" id="gs-sw"><i class="gs-knob"></i></span>
        </button>
      </div>
    `,
    css: `
      .gs-wrap {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 14px;
        user-select: none;
      }
      .gs-board {
        width: min(384px, 90vw);
        height: 204px;
        background: var(--card-bg);
        border: 1px solid rgba(15, 23, 42, 0.08);
        border-radius: 20px;
        overflow: hidden;
        box-shadow: 0 20px 50px rgba(15, 23, 42, 0.08), 0 2px 6px rgba(15, 23, 42, 0.04);
        cursor: grab;
        touch-action: none;
      }
      .gs-board:active { cursor: grabbing; }
      [data-theme="dark"] .gs-board {
        border-color: rgba(255, 255, 255, 0.1);
        box-shadow: 0 22px 54px rgba(0, 0, 0, 0.52);
      }
      #gs-cv { width: 100%; height: 100%; display: block; }
      .gs-pill {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        padding: 7px 10px 7px 14px;
        border-radius: 99px;
        background: var(--card-bg);
        border: 1px solid rgba(15, 23, 42, 0.09);
        box-shadow: 0 10px 26px rgba(15, 23, 42, 0.08), 0 1px 3px rgba(15, 23, 42, 0.05);
        cursor: pointer;
        color: var(--ink);
        transition: border-color 180ms ease, transform 140ms ease, box-shadow 180ms ease;
      }
      .gs-pill:hover {
        border-color: color-mix(in srgb, var(--accent) 36%, rgba(15, 23, 42, 0.12));
        box-shadow: 0 12px 30px rgba(15, 23, 42, 0.11);
      }
      [data-theme="dark"] .gs-pill {
        border-color: rgba(255, 255, 255, 0.12);
        box-shadow: 0 12px 30px rgba(0, 0, 0, 0.45);
      }
      .gs-pill:active { transform: scale(0.98); }
      .gs-ico { color: var(--ink-3); transition: color 180ms ease; }
      .gs-pill.on .gs-ico { color: var(--accent); }
      .gs-lbl { font-size: 12px; font-weight: 600; letter-spacing: -0.01em; color: var(--ink); }
      .gs-switch {
        width: 38px;
        height: 22px;
        border-radius: 99px;
        padding: 2.5px;
        background: rgba(148, 163, 184, 0.34);
        display: flex;
        align-items: center;
        transition: background-color 220ms ease;
      }
      .gs-pill.on .gs-switch { background: var(--accent); }
      .gs-knob {
        width: 17px;
        height: 17px;
        border-radius: 50%;
        background: #ffffff;
        box-shadow: 0 2px 5px rgba(15, 23, 42, 0.22);
        transition: transform 260ms cubic-bezier(0.34, 1.45, 0.64, 1);
      }
      .gs-pill.on .gs-knob { transform: translateX(16px); }
    `,
    js: `
      const card = document.getElementById('gs-card');
      const board = document.getElementById('gs-board');
      const cv = document.getElementById('gs-cv');
      const ctx = cv.getContext('2d');
      const btn = document.getElementById('gs-btn');
      const idle = FORMA.createIdleController(card, 2800);

      const W = 376, H = 196, STEP = 26, OX = 24, OY = 20;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.scale(dpr, dpr);

      const sx = new FORMA.Spring(154, { stiffness: 300, damping: 20 });
      const sy = new FORMA.Spring(98, { stiffness: 300, damping: 20 });
      const spFlash = new FORMA.Spring(0, { stiffness: 160, damping: 20 });
      const spGuide = new FORMA.Spring(0, { stiffness: 200, damping: 24 });

      let snapped = false;
      function nearestGrid(v, offset) {
        return offset + Math.round((v - offset) / STEP) * STEP;
      }
      function setSnapped(next) {
        snapped = next;
        btn.classList.toggle('on', snapped);
        if (snapped) {
          sx.set(nearestGrid(sx.value, OX));
          sy.set(nearestGrid(sy.value, OY));
          spFlash.value = 1;
          spFlash.set(0);
          spGuide.set(1);
        } else {
          spGuide.set(0);
        }
      }
      btn.addEventListener('click', () => { idle.markInput(); setSnapped(!snapped); });

      let dragging = false;
      function moveFromPtr(e) {
        const r = board.getBoundingClientRect();
        let px = FORMA.clamp((e.clientX - r.left) * (W / r.width), 48, W - 48);
        let py = FORMA.clamp((e.clientY - r.top) * (H / r.height), 44, H - 44);
        if (snapped) {
          px = nearestGrid(px, OX);
          py = nearestGrid(py, OY);
        }
        sx.set(px); sy.set(py);
      }
      board.addEventListener('pointerdown', (e) => { dragging = true; idle.markInput(); board.setPointerCapture(e.pointerId); moveFromPtr(e); });
      board.addEventListener('pointermove', (e) => { if (dragging) { idle.markInput(); moveFromPtr(e); } });
      window.addEventListener('pointerup', () => { dragging = false; });

      FORMA.onUpdate(({ reason }) => {
        if (reason === 'reset') setSnapped(false);
      });

      const snapStops = [
        [OX + 6 * STEP, OY + 3 * STEP],
        [OX + 7 * STEP, OY + 3 * STEP],
        [OX + 9 * STEP, OY + 2 * STEP],
      ];

      FORMA.createLoop(({ dt, elapsed }) => {
        const k = Number(FORMA.params.stiffness) || 300;
        const d = Number(FORMA.params.damping) || 20;
        sx.stiffness = k; sx.damping = d;
        sy.stiffness = k; sy.damping = d;

        if (idle.idle) {
          const cycle = elapsed % 4.4;
          if (cycle < 1.65) {
            if (snapped) setSnapped(false);
            sx.set(158 + Math.sin(cycle * 2.1) * 34);
            sy.set(96 + Math.cos(cycle * 1.8) * 16);
          } else {
            if (!snapped) setSnapped(true);
            const idx = cycle < 2.6 ? 0 : cycle < 3.5 ? 1 : 2;
            const target = snapStops[idx];
            if (Math.abs(sx.target - target[0]) > 1 || Math.abs(sy.target - target[1]) > 1) {
              sx.set(target[0]); sy.set(target[1]);
              spFlash.value = 0.85; spFlash.set(0);
            }
          }
        }

        const x = sx.step(dt), y = sy.step(dt);
        const flash = spFlash.step(dt);
        const guideA = spGuide.step(dt);
        const accent = String(FORMA.params.accent || '#007aff');
        const dark = FORMA.theme === 'dark';

        ctx.clearRect(0, 0, W, H);

        // Fine dot grid
        for (let gy = OY; gy <= H - 14; gy += STEP) {
          for (let gx = OX; gx <= W - 14; gx += STEP) {
            const near = snapped && Math.hypot(gx - x, gy - y) < 34;
            ctx.fillStyle = near
              ? accent
              : (dark ? 'rgba(255,255,255,0.14)' : 'rgba(15,23,42,0.12)');
            ctx.beginPath();
            ctx.arc(gx, gy, near ? 1.5 : 1.05, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        // Dashed crosshair alignment guides when snapped
        if (guideA > 0.02) {
          ctx.save();
          ctx.globalAlpha = guideA * 0.5;
          ctx.strokeStyle = accent;
          ctx.lineWidth = 1;
          ctx.setLineDash([3, 3]);
          ctx.beginPath();
          ctx.moveTo(x, 12); ctx.lineTo(x, H - 12);
          ctx.moveTo(12, y); ctx.lineTo(W - 12, y);
          ctx.stroke();
          ctx.restore();
        }

        const sz = 50;
        const bx = x - sz / 2, by = y - sz / 2;

        // Magnetic lock bloom
        if (flash > 0.02 || guideA > 0.1) {
          ctx.save();
          ctx.globalAlpha = Math.min(1, flash * 0.42 + guideA * 0.14);
          ctx.fillStyle = accent;
          ctx.beginPath();
          ctx.roundRect(bx - 5, by - 5, sz + 10, sz + 10, 15);
          ctx.fill();
          ctx.restore();
        }

        // Vector square body
        ctx.fillStyle = snapped
          ? (dark ? 'rgba(56,189,248,0.14)' : 'rgba(0,122,255,0.08)')
          : (dark ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.88)');
        ctx.strokeStyle = accent;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.roundRect(bx, by, sz, sz, 11);
        ctx.fill();
        ctx.stroke();

        // Corner snap dots when locked
        if (guideA > 0.2) {
          ctx.save();
          ctx.globalAlpha = guideA;
          ctx.fillStyle = accent;
          [[bx, by], [bx + sz, by], [bx, by + sz], [bx + sz, by + sz]].forEach(([cx, cy]) => {
            ctx.beginPath(); ctx.arc(cx, cy, 2.2, 0, Math.PI * 2); ctx.fill();
          });
          ctx.restore();
        }

        // Center anchor dot
        ctx.fillStyle = accent;
        ctx.beginPath();
        ctx.arc(x, y, 2.4, 0, Math.PI * 2);
        ctx.fill();
      });
    `,
  },

  // =========================================================================
  // 202. motion-ruler-unit-pill
  // =========================================================================
  {
    slug: 'motion-ruler-unit-pill',
    section: 'motion',
    group: 'creative-media',
    titleZh: '像素毫米单位切换标尺',
    titleEn: 'Unit Rescaling Ruler',
    summaryZh: '暗黑精密刻度标尺胶囊，在 px、rem、pt 间丝滑切换并动态重算刻度密度与中心发光游标。',
    summaryEn: 'Dark precision caliper ruler smoothly switching between px, rem, and pt with glowing center needle and rescaling ticks.',
    tags: ['设计工具'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'dark',
    params: [
      {
        key: 'unit', labelZh: '测量单位', labelEn: 'Unit', type: 'select', defaultValue: 'px',
        options: [
          { value: 'px', labelZh: '像素 (px)', labelEn: 'Pixels (px)' },
          { value: 'rem', labelZh: '根字号 (rem)', labelEn: 'Root EM (rem)' },
          { value: 'pt', labelZh: '点 (pt)', labelEn: 'Points (pt)' },
        ],
      },
      { key: 'accent', labelZh: '游标光色', labelEn: 'Needle Accent', type: 'color', defaultValue: '#38bdf8' },
      { key: 'density', labelZh: '刻度倍率', labelEn: 'Tick Scale', type: 'range', defaultValue: 1, min: 0.75, max: 1.35, step: 0.05 },
    ],
    html: `
      <div class="ru-card" id="ru-card">
        <div class="ru-top">
          <div class="ru-seg" id="ru-seg">
            <div class="ru-thumb" id="ru-thumb"></div>
            <button class="ru-btn active" data-u="px" type="button">px</button>
            <button class="ru-btn" data-u="rem" type="button">rem</button>
            <button class="ru-btn" data-u="pt" type="button">pt</button>
          </div>
          <div class="ru-readout mono">
            <span class="ru-val" id="ru-val">24</span><span class="ru-unit" id="ru-unit">px</span>
          </div>
        </div>
        <div class="ru-well">
          <canvas id="ru-cv" width="380" height="72"></canvas>
        </div>
      </div>
    `,
    css: `
      .ru-card {
        width: min(412px, 92vw);
        background: linear-gradient(180deg, #111827 0%, #090e17 100%);
        border: 1px solid rgba(148, 197, 255, 0.16);
        border-radius: 18px;
        padding: 13px 16px 14px;
        box-shadow: 0 24px 56px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.07);
        user-select: none;
      }
      .ru-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 12px;
      }
      .ru-seg {
        position: relative;
        display: flex;
        align-items: center;
        padding: 3px;
        border-radius: 99px;
        background: rgba(4, 8, 15, 0.76);
        border: 1px solid rgba(148, 197, 255, 0.12);
      }
      .ru-thumb {
        position: absolute;
        left: 3px;
        top: 3px;
        height: 22px;
        border-radius: 99px;
        background: linear-gradient(180deg, #2b7fff 0%, #1d5ed8 100%);
        box-shadow: 0 2px 10px rgba(37, 99, 235, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.35);
        pointer-events: none;
      }
      .ru-btn {
        position: relative;
        z-index: 1;
        border: none;
        background: transparent;
        color: rgba(148, 163, 184, 0.76);
        font-size: 10.5px;
        font-weight: 700;
        width: 38px;
        height: 22px;
        border-radius: 99px;
        cursor: pointer;
        transition: color 180ms ease;
      }
      .ru-btn:hover { color: rgba(226, 232, 240, 0.94); }
      .ru-btn.active { color: #ffffff; }
      .ru-readout {
        display: flex;
        align-items: baseline;
        gap: 3px;
        font-variant-numeric: tabular-nums;
      }
      .ru-val { font-size: 16px; font-weight: 700; color: #f8fafc; letter-spacing: -0.01em; }
      .ru-unit { font-size: 11px; font-weight: 700; color: var(--accent); }
      .ru-well {
        position: relative;
        border-radius: 11px;
        background: #060a11;
        border: 1px solid rgba(148, 197, 255, 0.11);
        overflow: hidden;
        box-shadow: inset 0 4px 14px rgba(0, 0, 0, 0.68);
      }
      #ru-cv {
        width: 100%;
        height: 72px;
        display: block;
        cursor: ew-resize;
        touch-action: none;
      }
    `,
    js: `
      const card = document.getElementById('ru-card');
      const cv = document.getElementById('ru-cv');
      const ctx = cv.getContext('2d');
      const valEl = document.getElementById('ru-val');
      const unitEl = document.getElementById('ru-unit');
      const thumb = document.getElementById('ru-thumb');
      const btns = Array.from(stage.querySelectorAll('.ru-btn'));
      const idle = FORMA.createIdleController(card, 2600);

      const W = 380, H = 72;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.scale(dpr, dpr);

      const specs = {
        px:  { idx: 0, spacing: 10.5, major: 5, stepVal: 2,   basePx: 24, factor: 1,      decimals: 0 },
        rem: { idx: 1, spacing: 15.5, major: 5, stepVal: 0.1, basePx: 24, factor: 0.0625, decimals: 1 },
        pt:  { idx: 2, spacing: 13.0, major: 4, stepVal: 1,   basePx: 24, factor: 0.75,   decimals: 0 },
      };
      const order = ['px', 'rem', 'pt'];
      let curUnit = String(FORMA.params.unit || 'px');
      if (!specs[curUnit]) curUnit = 'px';

      const spThumb = new FORMA.Spring(specs[curUnit].idx * 38, { stiffness: 280, damping: 24 });
      const spSpacing = new FORMA.Spring(specs[curUnit].spacing, { stiffness: 180, damping: 22 });
      const spPxVal = new FORMA.Spring(24, { stiffness: 200, damping: 24 });
      const spHover = new FORMA.Spring(0, { stiffness: 200, damping: 22 });

      thumb.style.width = '38px';

      function selectUnit(u) {
        if (!specs[u]) return;
        curUnit = u;
        spThumb.set(specs[u].idx * 38);
        spSpacing.set(specs[u].spacing);
        unitEl.textContent = u;
        btns.forEach((b) => b.classList.toggle('active', b.dataset.u === u));
      }
      selectUnit(curUnit);

      btns.forEach((b) => b.addEventListener('click', () => { idle.markInput(); selectUnit(b.dataset.u); }));

      let down = false, startX = 0, startV = 24;
      cv.addEventListener('pointerenter', () => { spHover.set(1); });
      cv.addEventListener('pointerleave', () => { spHover.set(0); });
      cv.addEventListener('pointerdown', (e) => {
        down = true; idle.markInput(); startX = e.clientX; startV = spPxVal.target;
        cv.setPointerCapture(e.pointerId);
      });
      cv.addEventListener('pointermove', (e) => {
        if (down) {
          idle.markInput();
          spPxVal.set(FORMA.clamp(startV - (e.clientX - startX) * 0.25, 8, 64));
        } else {
          spHover.set(1);
        }
      });
      window.addEventListener('pointerup', () => { down = false; });

      FORMA.onUpdate(({ reason, params }) => {
        if (reason === 'params' || reason === 'reset') selectUnit(String(params.unit || 'px'));
      });

      let lastCycle = 0;
      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          if (elapsed - lastCycle > 1.05) {
            lastCycle = elapsed;
            const next = order[(order.indexOf(curUnit) + 1) % order.length];
            selectUnit(next);
            spPxVal.set(next === 'pt' ? 32 : 24);
          }
        }

        const tx = spThumb.step(dt);
        thumb.style.transform = 'translateX(' + tx.toFixed(1) + 'px)';

        const dens = Number(FORMA.params.density) || 1;
        const spacing = spSpacing.step(dt) * dens;
        const pxVal = spPxVal.step(dt);
        const hov = spHover.step(dt);
        const spec = specs[curUnit];
        const unitVal = pxVal * spec.factor;
        const accent = String(FORMA.params.accent || '#38bdf8');

        ctx.clearRect(0, 0, W, H);
        const cx = W / 2;

        // Luminous center radial glow behind needle
        const glow = ctx.createRadialGradient(cx, H - 10, 2, cx, H - 10, 64 + hov * 14);
        glow.addColorStop(0, 'rgba(56, 189, 248, ' + (0.42 + hov * 0.16).toFixed(2) + ')');
        glow.addColorStop(1, 'rgba(56, 189, 248, 0)');
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, W, H);

        // Draw scrolling ticks centered around current unitVal
        const tickCount = Math.ceil(W / spacing) + 6;
        const centerTick = unitVal / spec.stepVal;
        const startTick = Math.floor(centerTick - tickCount / 2);

        ctx.font = '600 9px ui-monospace, SFMono-Regular, monospace';
        ctx.textAlign = 'center';

        for (let i = startTick; i <= startTick + tickCount; i++) {
          const x = cx + (i - centerTick) * spacing;
          if (x < 6 || x > W - 6) continue;
          const edgeFade = FORMA.clamp(Math.min(x, W - x) / 48, 0, 1);
          const isMaj = ((i % spec.major) + spec.major) % spec.major === 0;
          const near = FORMA.clamp(1 - Math.abs(x - cx) / 30, 0, 1);
          const h = isMaj ? 20 : 10;

          ctx.strokeStyle = near > 0.45
            ? 'rgba(186, 230, 253,' + (0.85 * edgeFade).toFixed(2) + ')'
            : 'rgba(148, 163, 184,' + ((isMaj ? 0.46 : 0.2) * edgeFade).toFixed(2) + ')';
          ctx.lineWidth = isMaj ? 1.25 : 1;
          ctx.beginPath();
          ctx.moveTo(x, H - 6);
          ctx.lineTo(x, H - 6 - h);
          ctx.stroke();

          if (isMaj) {
            const v = i * spec.stepVal;
            const txt = spec.decimals > 0 ? v.toFixed(1) : String(Math.round(v));
            ctx.fillStyle = near > 0.55
              ? 'rgba(248, 250, 252,' + edgeFade.toFixed(2) + ')'
              : 'rgba(148, 163, 184,' + (0.64 * edgeFade).toFixed(2) + ')';
            ctx.fillText(txt, x, 26);
          }
        }

        // Center glowing Vernier needle
        ctx.strokeStyle = accent;
        ctx.lineWidth = 2.2;
        ctx.shadowColor = accent;
        ctx.shadowBlur = 12 + hov * 6;
        ctx.beginPath();
        ctx.moveTo(cx, 33);
        ctx.lineTo(cx, H - 4);
        ctx.stroke();
        ctx.shadowBlur = 0;

        ctx.fillStyle = '#e0f2fe';
        ctx.beginPath();
        ctx.arc(cx, 33, 2.4, 0, Math.PI * 2);
        ctx.fill();

        valEl.textContent = spec.decimals > 0 ? unitVal.toFixed(1) : String(Math.round(unitVal));
      });
    `,
  },

  // =========================================================================
  // 203. motion-eye-dropper-loupe
  // =========================================================================
  {
    slug: 'motion-eye-dropper-loupe',
    section: 'motion',
    group: 'creative-media',
    titleZh: '像素取色放大镜准星',
    titleEn: 'Eyedropper Crosshair Loupe',
    summaryZh: '极简悬空取色放大镜，沿蓝青渐变色条丝滑滑行并实时放大像素格与 HEX 胶囊读数。',
    summaryEn: 'Floating circular eyedropper loupe gliding along a crisp blue-cyan spectrum bar with live pixel grid and HEX pill.',
    tags: ['设计工具', '光学材质'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'light',
    params: [
      {
        key: 'palette', labelZh: '色条光谱', labelEn: 'Bar Spectrum', type: 'select', defaultValue: 'ocean',
        options: [
          { value: 'ocean', labelZh: '深海蓝', labelEn: 'Ocean Blue' },
          { value: 'aurora', labelZh: '极光紫', labelEn: 'Aurora' },
          { value: 'sunset', labelZh: '暖珊瑚', labelEn: 'Sunset' },
        ],
      },
      { key: 'ringRadius', labelZh: '放大镜半径', labelEn: 'Loupe Radius', type: 'range', defaultValue: 46, min: 32, max: 54, step: 2, unit: 'px' },
    ],
    html: `
      <div class="ed-stage" id="ed-card">
        <div class="ed-rig">
          <div class="ed-loupe-box" id="ed-lbox">
            <div class="ed-loupe" id="ed-loupe">
              <canvas id="ed-mag" width="100" height="100"></canvas>
            </div>
            <div class="ed-chip mono">
              <span class="ed-dot" id="ed-dot"></span>
              <span id="ed-hex">#1F46B9</span>
            </div>
          </div>
          <div class="ed-bar-shell" id="ed-wrap">
            <canvas id="ed-cv" width="384" height="34"></canvas>
            <div class="ed-sample-dot" id="ed-sdot"></div>
          </div>
        </div>
      </div>
    `,
    css: `
      .ed-stage {
        width: min(440px, 92vw);
        height: 232px;
        display: flex;
        align-items: flex-end;
        justify-content: center;
        padding-bottom: 28px;
        user-select: none;
        cursor: ew-resize;
        touch-action: none;
      }
      .ed-rig {
        position: relative;
        width: 394px;
        max-width: 100%;
      }
      .ed-loupe-box {
        position: absolute;
        bottom: 62px;
        left: 50%;
        transform: translateX(-50%);
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 10px;
        pointer-events: none;
        will-change: left, transform;
      }
      .ed-loupe {
        width: 92px;
        height: 92px;
        border-radius: 50%;
        border: 4px solid #ffffff;
        overflow: hidden;
        box-shadow:
          0 0 0 1px rgba(15, 23, 42, 0.1),
          0 20px 40px rgba(15, 23, 42, 0.2),
          0 4px 14px rgba(37, 99, 235, 0.18);
      }
      #ed-mag { width: 100%; height: 100%; display: block; }
      .ed-chip {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 3.5px 11px 3.5px 8px;
        border-radius: 99px;
        background: var(--card-bg);
        border: 1px solid rgba(15, 23, 42, 0.08);
        box-shadow: 0 8px 18px rgba(15, 23, 42, 0.1);
        font-size: 10.5px;
        font-weight: 700;
        color: var(--ink);
        white-space: nowrap;
        font-variant-numeric: tabular-nums;
      }
      [data-theme="dark"] .ed-chip {
        border-color: rgba(255, 255, 255, 0.12);
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.45);
      }
      .ed-dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        flex-shrink: 0;
      }
      .ed-bar-shell {
        position: relative;
        width: 100%;
        padding: 5px;
        border-radius: 14px;
        background: #ffffff;
        border: 1px solid rgba(15, 23, 42, 0.08);
        box-shadow: 0 16px 38px rgba(15, 23, 42, 0.12), 0 2px 6px rgba(15, 23, 42, 0.05);
        cursor: ew-resize;
        touch-action: none;
      }
      [data-theme="dark"] .ed-bar-shell {
        background: #1c2432;
        border-color: rgba(255, 255, 255, 0.12);
      }
      #ed-cv {
        width: 100%;
        height: 34px;
        border-radius: 10px;
        display: block;
      }
      .ed-sample-dot {
        position: absolute;
        top: 50%;
        width: 11px;
        height: 11px;
        border-radius: 50%;
        border: 2px solid #ffffff;
        box-shadow: 0 0 0 1px rgba(15, 23, 42, 0.25), 0 2px 6px rgba(0, 0, 0, 0.3);
        transform: translate(-50%, -50%);
        pointer-events: none;
      }
    `,
    js: `
      const card = document.getElementById('ed-card');
      const wrap = document.getElementById('ed-wrap');
      const cv = document.getElementById('ed-cv');
      const ctx = cv.getContext('2d', { willReadFrequently: true });
      const lbox = document.getElementById('ed-lbox');
      const loupe = document.getElementById('ed-loupe');
      const mag = document.getElementById('ed-mag');
      const mctx = mag.getContext('2d');
      const sdot = document.getElementById('ed-sdot');
      const dot = document.getElementById('ed-dot');
      const hexEl = document.getElementById('ed-hex');
      const idle = FORMA.createIdleController(card, 2400);

      const W = 384, H = 34;
      const palettes = {
        ocean:  ['#09142c', '#18378f', '#2563eb', '#38bdf8', '#93e5ff', '#e0f7ff'],
        aurora: ['#1e1b4b', '#4f46e5', '#a855f7', '#ec4899', '#f9a8d4', '#fdf2f8'],
        sunset: ['#2c1020', '#9f1239', '#ef4444', '#f97316', '#facc15', '#fef9c3'],
      };
      let pixels = null, activePal = '';

      function drawBar(name) {
        if (activePal === name && pixels) return;
        activePal = name;
        const stops = palettes[name] || palettes.ocean;
        const g = ctx.createLinearGradient(0, 0, W, 0);
        stops.forEach((c, i) => g.addColorStop(i / (stops.length - 1), c));
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, W, H);
        pixels = ctx.getImageData(0, 0, W, H).data;
      }

      const spT = new FORMA.Spring(0.28, { stiffness: 185, damping: 22 });
      function setFromPtr(e) {
        const r = wrap.getBoundingClientRect();
        spT.set(FORMA.clamp((e.clientX - r.left) / r.width, 0.05, 0.95));
      }
      card.addEventListener('pointerdown', (e) => { idle.markInput(); card.setPointerCapture(e.pointerId); setFromPtr(e); });
      card.addEventListener('pointermove', (e) => { idle.markInput(); setFromPtr(e); });

      FORMA.createLoop(({ dt, elapsed }) => {
        drawBar(String(FORMA.params.palette || 'ocean'));
        const rr = Number(FORMA.params.ringRadius) || 46;
        loupe.style.width = (rr * 2) + 'px';
        loupe.style.height = (rr * 2) + 'px';

        if (idle.idle) {
          spT.set(0.50 - Math.cos(elapsed * 0.95) * 0.34);
        }
        const prevT = spT.value;
        const t = spT.step(dt);
        const vel = (t - prevT) / Math.max(dt, 0.008);
        const tilt = FORMA.clamp(vel * 14, -7, 7);

        const pct = (t * 100).toFixed(2) + '%';
        lbox.style.left = pct;
        lbox.style.transform = 'translateX(-50%) rotate(' + tilt.toFixed(1) + 'deg)';
        sdot.style.left = pct;

        // Draw magnified 5x5 sampled pixel cells inside loupe
        const N = 5, cell = mag.width / N;
        const cx = Math.round(t * (W - 1));
        mctx.clearRect(0, 0, mag.width, mag.height);
        let centerHex = '#1F46B9';
        for (let gy = -2; gy <= 2; gy++) {
          for (let gx = -2; gx <= 2; gx++) {
            const px = FORMA.clamp(cx + gx * 9, 0, W - 1);
            const idx = (Math.floor(H / 2) * W + px) * 4;
            const r = pixels[idx], g = pixels[idx + 1], b = pixels[idx + 2];
            mctx.fillStyle = 'rgb(' + r + ',' + g + ',' + b + ')';
            mctx.fillRect((gx + 2) * cell, (gy + 2) * cell, cell + 0.6, cell + 0.6);
            if (gx === 0 && gy === 0) {
              centerHex = '#' + [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase();
            }
          }
        }
        // Subtle pixel grid
        mctx.strokeStyle = 'rgba(255,255,255,0.24)';
        mctx.lineWidth = 1;
        for (let i = 1; i < N; i++) {
          mctx.beginPath(); mctx.moveTo(i * cell, 0); mctx.lineTo(i * cell, mag.height); mctx.stroke();
          mctx.beginPath(); mctx.moveTo(0, i * cell); mctx.lineTo(mag.width, i * cell); mctx.stroke();
        }
        // Inner optical lens ring
        mctx.strokeStyle = 'rgba(255,255,255,0.34)';
        mctx.lineWidth = 1.2;
        mctx.beginPath();
        mctx.arc(mag.width / 2, mag.height / 2, mag.width * 0.44, 0, Math.PI * 2);
        mctx.stroke();

        // Center crisp target box
        mctx.strokeStyle = 'rgba(255,255,255,0.95)';
        mctx.lineWidth = 1.8;
        mctx.strokeRect(2 * cell + 2, 2 * cell + 2, cell - 4, cell - 4);

        // Subtle glass specular arc on top of loupe
        const sp = mctx.createRadialGradient(mag.width * 0.35, mag.height * 0.25, 2, mag.width * 0.4, mag.height * 0.35, mag.width * 0.6);
        sp.addColorStop(0, 'rgba(255,255,255,0.34)');
        sp.addColorStop(1, 'rgba(255,255,255,0)');
        mctx.fillStyle = sp;
        mctx.fillRect(0, 0, mag.width, mag.height);

        sdot.style.backgroundColor = centerHex;
        dot.style.backgroundColor = centerHex;
        hexEl.textContent = centerHex;
      });
    `,
  },

  // =========================================================================
  // 204. motion-gradient-stop-bar
  // =========================================================================
  {
    slug: 'motion-gradient-stop-bar',
    section: 'motion',
    group: 'creative-media',
    titleZh: '渐变色标拖动控制条',
    titleEn: 'Gradient Stop Scrubber',
    summaryZh: '暗黑渐变色标检查器，滑动中心发光色标实时重塑蓝白光晕渐变画布并显示百分比气泡。',
    summaryEn: 'Dark gradient inspector with three draggable stop handles, live percentage bubble, and dynamic luminous preview.',
    tags: ['设计工具', '微交互'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'dark',
    params: [
      { key: 'angle', labelZh: '渐变角度', labelEn: 'Angle', type: 'range', defaultValue: 90, min: 0, max: 360, step: 5, unit: '°' },
      {
        key: 'style', labelZh: '渐变类型', labelEn: 'Type', type: 'select', defaultValue: 'linear',
        options: [
          { value: 'linear', labelZh: '线性 Linear', labelEn: 'Linear' },
          { value: 'radial', labelZh: '径向 Radial', labelEn: 'Radial' },
        ],
      },
    ],
    html: `
      <div class="gsb-card" id="gsb-card">
        <div class="gsb-preview" id="gsb-prev"></div>
        <div class="gsb-track-wrap" id="gsb-tw">
          <div class="gsb-track" id="gsb-track"></div>
          <div class="gsb-tip mono" id="gsb-tip">48%</div>
          <button class="gsb-pin" data-i="0" type="button" style="--c:#172235"><i></i></button>
          <button class="gsb-pin active" data-i="1" type="button" style="--c:#38bdf8"><i></i></button>
          <button class="gsb-pin" data-i="2" type="button" style="--c:#f0f9ff"><i></i></button>
        </div>
      </div>
    `,
    css: `
      .gsb-card {
        width: min(392px, 92vw);
        background: linear-gradient(180deg, #101725 0%, #090e17 100%);
        border: 1px solid rgba(148, 197, 255, 0.16);
        border-radius: 19px;
        padding: 14px 16px 16px;
        box-shadow: 0 24px 60px rgba(0, 0, 0, 0.66), inset 0 1px 0 rgba(255, 255, 255, 0.08);
        user-select: none;
      }
      .gsb-preview {
        height: 94px;
        border-radius: 12px;
        border: 1px solid rgba(255, 255, 255, 0.16);
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.28), 0 10px 26px rgba(56, 189, 248, 0.16);
        cursor: ew-resize;
        touch-action: none;
      }
      .gsb-track-wrap {
        position: relative;
        height: 48px;
        margin-top: 12px;
        display: flex;
        align-items: flex-end;
        padding-bottom: 9px;
        touch-action: none;
        cursor: ew-resize;
      }
      .gsb-track {
        width: 100%;
        height: 7px;
        border-radius: 99px;
        border: 1px solid rgba(255, 255, 255, 0.16);
        box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.5);
      }
      .gsb-tip {
        position: absolute;
        top: 0;
        transform: translateX(-50%);
        font-size: 9.5px;
        font-weight: 700;
        color: #e2e8f0;
        background: #172133;
        border: 1px solid rgba(125, 211, 252, 0.26);
        padding: 2.5px 8px;
        border-radius: 6px;
        pointer-events: none;
        font-variant-numeric: tabular-nums;
      }
      .gsb-pin {
        position: absolute;
        bottom: 12.5px;
        width: 17px;
        height: 17px;
        padding: 2.5px;
        border-radius: 50%;
        border: 1.8px solid rgba(255, 255, 255, 0.88);
        background: #0b111d;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.55);
        cursor: grab;
        transform: translate(-50%, 50%);
        transition: transform 140ms ease, box-shadow 180ms ease;
      }
      .gsb-pin.active {
        width: 21px;
        height: 21px;
        border-color: #7dd3fc;
        box-shadow: 0 0 0 4px rgba(56, 189, 248, 0.26), 0 0 18px rgba(56, 189, 248, 0.72);
        z-index: 3;
      }
      .gsb-pin i {
        display: block;
        width: 100%;
        height: 100%;
        border-radius: 50%;
        background: var(--c);
      }
    `,
    js: `
      const card = document.getElementById('gsb-card');
      const prev = document.getElementById('gsb-prev');
      const tw = document.getElementById('gsb-tw');
      const track = document.getElementById('gsb-track');
      const tip = document.getElementById('gsb-tip');
      const pins = Array.from(stage.querySelectorAll('.gsb-pin'));
      const idle = FORMA.createIdleController(card, 2500);

      const colors = ['#0d1526', '#38bdf8', '#f0f9ff'];
      const stops = [
        new FORMA.Spring(0.04, { stiffness: 220, damping: 24 }),
        new FORMA.Spring(0.38, { stiffness: 170, damping: 22 }),
        new FORMA.Spring(0.96, { stiffness: 220, damping: 24 }),
      ];
      let active = 1, dragIdx = -1;

      function setActivePin(i) {
        active = i;
        pins.forEach((p, idx) => p.classList.toggle('active', idx === i));
      }

      function scrubAt(clientX) {
        const r = track.getBoundingClientRect();
        const norm = FORMA.clamp((clientX - r.left) / r.width, 0.03, 0.97);
        if (dragIdx < 0) {
          // Pick closest pin or middle pin
          let best = 1, minD = 99;
          stops.forEach((s, i) => {
            const d = Math.abs(s.value - norm);
            if (d < minD) { minD = d; best = i; }
          });
          dragIdx = minD < 0.16 ? best : 1;
          setActivePin(dragIdx);
        }
        stops[dragIdx].set(norm);
      }

      pins.forEach((pin, i) => {
        pin.addEventListener('pointerdown', (e) => {
          e.stopPropagation();
          idle.markInput(); dragIdx = i; setActivePin(i);
          card.setPointerCapture(e.pointerId);
        });
      });
      [tw, prev].forEach((el) => {
        el.addEventListener('pointerdown', (e) => {
          idle.markInput();
          dragIdx = -1;
          scrubAt(e.clientX);
          card.setPointerCapture(e.pointerId);
        });
      });
      card.addEventListener('pointermove', (e) => {
        if (dragIdx < 0) return;
        idle.markInput();
        scrubAt(e.clientX);
      });
      window.addEventListener('pointerup', () => { dragIdx = -1; });

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          stops[0].set(0.04);
          stops[1].set(0.50 - Math.cos(elapsed * 1.1) * 0.24);
          stops[2].set(0.96);
        }
        const vals = stops.map((s) => s.step(dt));
        pins.forEach((p, i) => { p.style.left = (vals[i] * 100).toFixed(2) + '%'; });

        const midPct = Math.round(vals[active] * 100);
        tip.style.left = (vals[active] * 100).toFixed(2) + '%';
        tip.textContent = midPct + '%';

        const sorted = vals.map((v, i) => ({ v, c: colors[i] })).sort((a, b) => a.v - b.v);
        const midSky = Math.min(96, Math.round((sorted[1].v * 0.45 + sorted[2].v * 0.55) * 100));
        const list =
          sorted[0].c + ' ' + Math.round(sorted[0].v * 100) + '%, ' +
          sorted[1].c + ' ' + Math.round(sorted[1].v * 100) + '%, ' +
          '#93e5ff ' + midSky + '%, ' +
          sorted[2].c + ' ' + Math.round(sorted[2].v * 100) + '%';

        const angle = Number(FORMA.params.angle) || 90;
        const isRad = FORMA.params.style === 'radial';
        prev.style.background = isRad
          ? ('radial-gradient(circle at ' + Math.round(vals[1] * 100) + '% 42%, #f0f9ff 0%, #7dd3fc 38%, #2563eb 72%, #0d1526 100%)')
          : ('linear-gradient(' + angle + 'deg, ' + list + ')');
        track.style.background = 'linear-gradient(90deg, ' + list + ')';
      });
    `,
  },

  // =========================================================================
  // 205. motion-layer-lock-row
  // =========================================================================
  {
    slug: 'motion-layer-lock-row',
    section: 'motion',
    group: 'creative-media',
    titleZh: '图层显隐锁定控制行',
    titleEn: 'Layer Visibility & Lock Rows',
    summaryZh: '洁白 Figma 风格三行图层检查器，内置柔和蓝选行高亮、睁闭眼斜线显隐与挂锁弹跳微交互。',
    summaryEn: 'Clean light inspector layer rows with soft blue selection rail, animated slashed-eye visibility, and locking padlock icons.',
    tags: ['设计工具', '微交互'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '选中高亮', labelEn: 'Selection Color', type: 'color', defaultValue: '#007aff' },
      { key: 'compact', labelZh: '紧凑行高', labelEn: 'Compact Rows', type: 'toggle', defaultValue: false },
    ],
    html: `
      <div class="ll-panel" id="ll-panel">
        <div class="ll-list" id="ll-list">
          <div class="ll-sel-bg" id="ll-sel-bg"></div>
        </div>
      </div>
    `,
    css: `
      .ll-panel {
        width: min(392px, 90vw);
        background: var(--card-bg);
        border: 1px solid rgba(15, 23, 42, 0.08);
        border-radius: 18px;
        padding: 9px;
        box-shadow: 0 20px 48px rgba(15, 23, 42, 0.08), 0 2px 6px rgba(15, 23, 42, 0.04);
        user-select: none;
      }
      [data-theme="dark"] .ll-panel {
        border-color: rgba(255, 255, 255, 0.1);
        box-shadow: 0 22px 54px rgba(0, 0, 0, 0.55);
      }
      .ll-list {
        position: relative;
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      .ll-sel-bg {
        position: absolute;
        left: 0;
        right: 0;
        top: 0;
        height: 48px;
        border-radius: 11px;
        background: color-mix(in srgb, var(--accent) 10%, var(--card-bg));
        pointer-events: none;
        z-index: 0;
      }
      .ll-sel-bg::before {
        content: "";
        position: absolute;
        left: 3px;
        top: 9px;
        bottom: 9px;
        width: 3px;
        border-radius: 99px;
        background: var(--accent);
      }
      .ll-row {
        position: relative;
        z-index: 1;
        display: flex;
        align-items: center;
        gap: 11px;
        height: 48px;
        padding: 0 13px 0 15px;
        border-radius: 11px;
        background: transparent;
        cursor: pointer;
        transition: height 180ms ease, background-color 140ms ease;
      }
      .ll-row:not(.selected):hover {
        background: rgba(15, 23, 42, 0.03);
      }
      [data-theme="dark"] .ll-row:not(.selected):hover {
        background: rgba(255, 255, 255, 0.04);
      }
      .ll-panel.compact .ll-row,
      .ll-panel.compact .ll-sel-bg { height: 38px; }
      .ll-ico {
        width: 18px;
        height: 18px;
        display: grid;
        place-items: center;
        color: var(--ink-3);
        flex-shrink: 0;
        transition: color 180ms ease, opacity 180ms ease;
      }
      .ll-row.selected .ll-ico { color: var(--accent); }
      .ll-name {
        flex: 1;
        font-size: 13.5px;
        font-weight: 500;
        color: var(--ink-2);
        transition: color 180ms ease, opacity 180ms ease;
      }
      .ll-row.selected .ll-name {
        font-weight: 700;
        color: var(--ink);
      }
      .ll-row.hidden-layer .ll-ico,
      .ll-row.hidden-layer .ll-name { opacity: 0.34; }
      .ll-act {
        width: 28px;
        height: 28px;
        border-radius: 7px;
        border: none;
        background: transparent;
        color: var(--ink-3);
        cursor: pointer;
        display: grid;
        place-items: center;
        transition: transform 140ms ease, color 160ms ease, background-color 160ms ease;
      }
      .ll-act:hover { background: var(--card-surface); }
      .ll-act:active { transform: scale(0.88); }
      .ll-row.selected .ll-act.eye-on { color: var(--accent); }
      .ll-act.on-lock { color: var(--accent); }
      .ll-act.off-eye { color: var(--ink-3); opacity: 0.65; }
      .ll-slash {
        stroke-dasharray: 24;
        stroke-dashoffset: 24;
        transition: stroke-dashoffset 220ms cubic-bezier(0.22, 1, 0.36, 1);
      }
      .ll-act.off-eye .ll-slash { stroke-dashoffset: 0; }
      .ll-shackle {
        transition: transform 240ms cubic-bezier(0.34, 1.5, 0.64, 1);
        transform-origin: 15px 10px;
      }
      .ll-act:not(.on-lock) .ll-shackle { transform: translateY(-2.4px) rotate(14deg); }
    `,
    js: `
      const panel = document.getElementById('ll-panel');
      const list = document.getElementById('ll-list');
      const selBg = document.getElementById('ll-sel-bg');
      const idle = FORMA.createIdleController(panel, 2800);

      const icons = [
        '<svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2.5" y="2.5" width="11" height="11" rx="2.5"/><path d="M5.5 6.5L10.5 6.5M5.5 9.5L8.5 9.5"/></svg>',
        '<svg width="15" height="15" viewBox="0 0 16 16" fill="currentColor"><path d="M8 1.5L9.5 6.5L14.5 8L9.5 9.5L8 14.5L6.5 9.5L1.5 8L6.5 6.5L8 1.5Z"/></svg>',
        '<svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2.5" y="2.5" width="4.5" height="4.5" rx="1"/><rect x="9" y="2.5" width="4.5" height="4.5" rx="1"/><rect x="2.5" y="9" width="4.5" height="4.5" rx="1"/><rect x="9" y="9" width="4.5" height="4.5" rx="1"/></svg>',
      ];

      const layers = [
        { name: 'Hero Glass', visible: true, locked: false },
        { name: 'Caustic Glow', visible: true, locked: false },
        { name: 'Base Grid', visible: true, locked: true },
      ];
      let selected = 0;
      const spSelY = new FORMA.Spring(0, { stiffness: 300, damping: 24 });

      const rows = layers.map((l, i) => {
        const row = document.createElement('div');
        row.className = 'll-row';
        row.innerHTML =
          '<span class="ll-ico">' + icons[i] + '</span>' +
          '<span class="ll-name">' + l.name + '</span>' +
          '<button class="ll-act" data-act="eye" type="button" title="Toggle Visibility">' +
            '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round">' +
              '<path d="M2 12s3.8-6 10-6 10 6 10 6-3.8 6-10 6-10-6-10-6Z"/>' +
              '<circle cx="12" cy="12" r="2.6"/>' +
              '<line class="ll-slash" x1="3.5" y1="3.5" x2="20.5" y2="20.5"/>' +
            '</svg>' +
          '</button>' +
          '<button class="ll-act" data-act="lock" type="button" title="Toggle Lock">' +
            '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">' +
              '<path class="ll-shackle" d="M8 10V7a4 4 0 0 1 8 0v3"/>' +
              '<rect class="ll-body" x="5" y="10" width="14" height="10" rx="2.5"/>' +
            '</svg>' +
          '</button>';
        row.addEventListener('click', (e) => {
          idle.markInput();
          const btn = e.target.closest('button');
          if (btn) {
            if (btn.dataset.act === 'lock') l.locked = !l.locked;
            if (btn.dataset.act === 'eye') l.visible = !l.visible;
          } else {
            if (selected === i) selected = (selected + 1) % layers.length;
            else selected = i;
          }
          syncUI();
        });
        list.appendChild(row);
        return row;
      });

      function rowStep() {
        return (FORMA.params.compact ? 38 : 48) + 4;
      }

      function syncUI() {
        panel.classList.toggle('compact', Boolean(FORMA.params.compact));
        spSelY.set(selected * rowStep());
        layers.forEach((l, i) => {
          const row = rows[i];
          row.classList.toggle('selected', i === selected);
          row.classList.toggle('hidden-layer', !l.visible);
          const eyeBtn = row.querySelector('[data-act="eye"]');
          eyeBtn.classList.toggle('eye-on', l.visible);
          eyeBtn.classList.toggle('off-eye', !l.visible);
          const lockBtn = row.querySelector('[data-act="lock"]');
          lockBtn.classList.toggle('on-lock', l.locked);
          lockBtn.querySelector('.ll-body').setAttribute('fill', l.locked ? 'currentColor' : 'none');
        });
      }
      syncUI();
      FORMA.onUpdate(syncUI);

      let stepIdx = 0, lastT = 0;
      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle && elapsed - lastT > 1.05) {
          lastT = elapsed;
          const act = stepIdx % 4;
          if (act === 0) { selected = 1; layers[1].locked = true; }
          else if (act === 1) { selected = 2; layers[0].visible = false; }
          else if (act === 2) { selected = 0; layers[0].visible = true; layers[1].locked = false; }
          else { selected = 1; layers[2].locked = true; }
          stepIdx++;
          syncUI();
        }
        const y = spSelY.step(dt);
        selBg.style.transform = 'translateY(' + y.toFixed(1) + 'px)';
      });
    `,
  },

  // =========================================================================
  // 206. motion-align-tools-bar
  // =========================================================================
  {
    slug: 'motion-align-tools-bar',
    section: 'motion',
    group: 'creative-media',
    titleZh: '图形对齐工具预览胶囊',
    titleEn: 'Alignment Tools Preview Pill',
    summaryZh: '一体化极简对齐预览卡片，点击底部三段式对齐工具条触发三条黑色图层块以弹簧精准靠边或居中。',
    summaryEn: 'Unified alignment preview card with three-mode segmented toolbar driving crisp spring block alignment along a blue guide axis.',
    tags: ['设计工具', '弹簧动画'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'light',
    params: [
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 270, min: 130, max: 460, step: 10 },
      { key: 'accent', labelZh: '对齐线色', labelEn: 'Guide Color', type: 'color', defaultValue: '#007aff' },
      { key: 'showGuides', labelZh: '对齐线提示', labelEn: 'Guide Line', type: 'toggle', defaultValue: true },
    ],
    html: `
      <div class="at-card" id="at-wrap">
        <div class="at-stage" id="at-stage">
          <div class="at-guide" id="at-guide"></div>
          <div class="at-blk" id="at-b0" style="width:154px"></div>
          <div class="at-blk" id="at-b1" style="width:94px"></div>
          <div class="at-blk" id="at-b2" style="width:198px"></div>
        </div>
        <div class="at-bar">
          <div class="at-thumb" id="at-thumb"></div>
          <button class="at-btn active" data-m="left" type="button" title="Align Left">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><rect x="2" y="2" width="1.5" height="12" rx=".75"/><rect x="5" y="4" width="9" height="2.6" rx="1"/><rect x="5" y="9.2" width="6" height="2.6" rx="1"/></svg>
          </button>
          <button class="at-btn" data-m="center" type="button" title="Align Center">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><rect x="7.25" y="2" width="1.5" height="12" rx=".75"/><rect x="3" y="4" width="10" height="2.6" rx="1"/><rect x="4.5" y="9.2" width="7" height="2.6" rx="1"/></svg>
          </button>
          <button class="at-btn" data-m="right" type="button" title="Align Right">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><rect x="12.5" y="2" width="1.5" height="12" rx=".75"/><rect x="2" y="4" width="9" height="2.6" rx="1"/><rect x="5" y="9.2" width="6" height="2.6" rx="1"/></svg>
          </button>
        </div>
      </div>
    `,
    css: `
      .at-card {
        width: min(404px, 92vw);
        background: var(--card-bg);
        border: 1px solid rgba(15, 23, 42, 0.08);
        border-radius: 22px;
        padding: 16px;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 14px;
        box-shadow: 0 20px 50px rgba(15, 23, 42, 0.08), 0 2px 8px rgba(15, 23, 42, 0.04);
        user-select: none;
      }
      [data-theme="dark"] .at-card {
        border-color: rgba(255, 255, 255, 0.1);
        box-shadow: 0 22px 54px rgba(0, 0, 0, 0.55);
      }
      .at-stage {
        position: relative;
        width: 100%;
        height: 152px;
        border-radius: 14px;
        background: var(--card-bg);
        background-image: radial-gradient(rgba(15, 23, 42, 0.07) 1px, transparent 1px);
        background-size: 16px 16px;
        border: 1px solid rgba(15, 23, 42, 0.07);
        overflow: hidden;
        cursor: pointer;
      }
      [data-theme="dark"] .at-stage {
        border-color: rgba(255, 255, 255, 0.08);
        background-image: radial-gradient(rgba(255, 255, 255, 0.08) 1px, transparent 1px);
      }
      .at-guide {
        position: absolute;
        top: 14px;
        bottom: 14px;
        width: 1px;
        border-left: 1.5px dashed var(--accent);
        opacity: 0.72;
        transition: left 240ms cubic-bezier(0.22, 1, 0.36, 1), opacity 180ms ease;
      }
      .at-blk {
        position: absolute;
        left: 0;
        top: 0;
        height: 18px;
        border-radius: 7px;
        background: #172030;
        box-shadow: 0 4px 12px rgba(15, 23, 42, 0.16);
      }
      [data-theme="dark"] .at-blk {
        background: #e2e8f0;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.35);
      }
      .at-bar {
        position: relative;
        display: flex;
        align-items: center;
        padding: 4px;
        border-radius: 13px;
        background: var(--card-surface);
        border: 1px solid var(--line);
      }
      .at-thumb {
        position: absolute;
        left: 4px;
        top: 4px;
        width: 50px;
        height: 32px;
        border-radius: 9px;
        background: var(--card-bg);
        box-shadow: 0 2px 8px rgba(15, 23, 42, 0.1), 0 0 0 1px rgba(15, 23, 42, 0.05);
        pointer-events: none;
      }
      .at-btn {
        position: relative;
        z-index: 1;
        width: 50px;
        height: 32px;
        border: none;
        background: transparent;
        color: var(--ink-3);
        cursor: pointer;
        display: grid;
        place-items: center;
        transition: color 180ms ease;
      }
      .at-btn:hover { color: var(--ink); }
      .at-btn.active { color: var(--accent); }
    `,
    js: `
      const wrap = document.getElementById('at-wrap');
      const stageBox = document.getElementById('at-stage');
      const btns = Array.from(stage.querySelectorAll('.at-btn'));
      const guide = document.getElementById('at-guide');
      const thumb = document.getElementById('at-thumb');
      const idle = FORMA.createIdleController(wrap, 2500);

      const PAD = 24;
      const widths = [154, 94, 198];
      const ys = [32, 67, 102];
      const blocks = widths.map((w, i) => ({
        el: document.getElementById('at-b' + i),
        w,
        y: ys[i],
        sx: new FORMA.Spring(PAD, { stiffness: 270 - i * 24, damping: 21 }),
      }));
      const spThumb = new FORMA.Spring(0, { stiffness: 320, damping: 26 });

      const modes = ['left', 'center', 'right'];
      const modeIdx = { left: 0, center: 1, right: 2 };
      let mode = 'left';

      function setMode(m) {
        mode = m;
        const sw = stageBox.clientWidth || 372;
        spThumb.set(modeIdx[m] * 50);
        btns.forEach((b) => b.classList.toggle('active', b.dataset.m === m));
        blocks.forEach((b) => {
          if (m === 'left') b.sx.set(PAD);
          else if (m === 'center') b.sx.set((sw - b.w) / 2);
          else b.sx.set(sw - PAD - b.w);
        });
        if (m === 'left') guide.style.left = PAD + 'px';
        else if (m === 'center') guide.style.left = (sw / 2) + 'px';
        else guide.style.left = (sw - PAD) + 'px';
      }
      setMode('left');

      btns.forEach((b) => b.addEventListener('click', () => { idle.markInput(); setMode(b.dataset.m); }));
      stageBox.addEventListener('click', () => {
        idle.markInput();
        setMode(modes[(modes.indexOf(mode) + 1) % modes.length]);
      });

      let lastFlip = 0;
      FORMA.createLoop(({ dt, elapsed }) => {
        const k = Number(FORMA.params.stiffness) || 270;
        guide.style.opacity = FORMA.params.showGuides === false ? '0' : '0.72';
        if (idle.idle && elapsed - lastFlip > 1.25) {
          lastFlip = elapsed;
          setMode(modes[(modes.indexOf(mode) + 1) % modes.length]);
        }
        const tx = spThumb.step(dt);
        thumb.style.transform = 'translateX(' + tx.toFixed(1) + 'px)';
        blocks.forEach((b, i) => {
          b.sx.stiffness = Math.max(110, k - i * 24);
          const x = b.sx.step(dt);
          b.el.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + b.y + 'px,0)';
        });
      });
    `,
  },

  // =========================================================================
  // 207. motion-stroke-weight-pill
  // =========================================================================
  {
    slug: 'motion-stroke-weight-pill',
    section: 'motion',
    group: 'creative-media',
    titleZh: '描边粗细实时调节胶囊',
    titleEn: 'Live Stroke Weight Pill',
    summaryZh: '暗黑矢量描边调节卡，点击 1px–6px 分段发光胶囊实时平滑增粗霓虹蓝贝塞尔曲线与辉光。',
    summaryEn: 'Dark vector stroke inspector with glowing segmented 1px–6px presets smoothly thickening a luminous S-curve path.',
    tags: ['设计工具'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'dark',
    params: [
      { key: 'weight', labelZh: '描边粗细', labelEn: 'Stroke Width', type: 'range', defaultValue: 2, min: 1, max: 6, step: 0.5, unit: 'px' },
      { key: 'accent', labelZh: '发光描边色', labelEn: 'Stroke Glow', type: 'color', defaultValue: '#38bdf8' },
      { key: 'roundCap', labelZh: '圆头端点', labelEn: 'Round Caps', type: 'toggle', defaultValue: true },
    ],
    html: `
      <div class="sw-card" id="sw-card">
        <div class="sw-preview" id="sw-prev">
          <svg class="sw-svg" viewBox="0 0 340 124" fill="none">
            <defs>
              <filter id="sw-glow" x="-30%" y="-60%" width="160%" height="220%">
                <feGaussianBlur stdDeviation="5.5" result="b1"/>
                <feGaussianBlur stdDeviation="13" result="b2"/>
                <feMerge>
                  <feMergeNode in="b2"/>
                  <feMergeNode in="b1"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>
            <path id="sw-aura" d="M 42 82 C 112 22, 226 102, 298 34" stroke="var(--accent)" stroke-width="6" stroke-opacity="0.52" stroke-linecap="round" filter="url(#sw-glow)"/>
            <path id="sw-path" d="M 42 82 C 112 22, 226 102, 298 34" stroke="#7dd3fc" stroke-width="2" stroke-linecap="round"/>
            <path id="sw-core" d="M 42 82 C 112 22, 226 102, 298 34" stroke="#f0f9ff" stroke-width="1" stroke-linecap="round"/>
            <circle cx="42" cy="82" r="4" fill="#070b13" stroke="#bae6fd" stroke-width="1.8"/>
            <circle cx="298" cy="34" r="4" fill="#070b13" stroke="#bae6fd" stroke-width="1.8"/>
          </svg>
        </div>
        <div class="sw-seg" id="sw-seg">
          <div class="sw-thumb" id="sw-thumb"></div>
          <button class="sw-btn active" data-w="1" type="button">1px</button>
          <button class="sw-btn" data-w="2" type="button">2px</button>
          <button class="sw-btn" data-w="4" type="button">4px</button>
          <button class="sw-btn" data-w="6" type="button">6px</button>
        </div>
      </div>
    `,
    css: `
      .sw-card {
        width: min(416px, 92vw);
        background: linear-gradient(180deg, #101725 0%, #090e17 100%);
        border: 1px solid rgba(148, 197, 255, 0.16);
        border-radius: 20px;
        padding: 15px;
        box-shadow: 0 26px 64px rgba(0, 0, 0, 0.68), inset 0 1px 0 rgba(255, 255, 255, 0.08);
        user-select: none;
      }
      .sw-preview {
        height: 124px;
        border-radius: 13px;
        background: radial-gradient(ellipse at 50% 54%, rgba(37, 99, 235, 0.14), #060a11 72%);
        border: 1px solid rgba(148, 197, 255, 0.11);
        display: grid;
        place-items: center;
        overflow: hidden;
        cursor: ew-resize;
      }
      .sw-svg { width: 100%; height: 124px; display: block; }
      .sw-seg {
        position: relative;
        margin-top: 12px;
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        padding: 4px;
        border-radius: 13px;
        background: rgba(5, 9, 16, 0.88);
        border: 1px solid rgba(148, 197, 255, 0.12);
      }
      .sw-thumb {
        position: absolute;
        left: 4px;
        top: 4px;
        width: calc(25% - 2px);
        height: 34px;
        border-radius: 9px;
        background: linear-gradient(180deg, #3290ff 0%, #1d64e8 100%);
        box-shadow: 0 3px 18px rgba(37, 99, 235, 0.68), inset 0 1px 0 rgba(255, 255, 255, 0.44);
        pointer-events: none;
      }
      .sw-btn {
        position: relative;
        z-index: 1;
        height: 34px;
        border: none;
        background: transparent;
        color: rgba(148, 163, 184, 0.72);
        font-size: 11.5px;
        font-weight: 700;
        cursor: pointer;
        transition: color 160ms ease;
      }
      .sw-btn:hover { color: rgba(241, 245, 249, 0.92); }
      .sw-btn.active { color: #ffffff; }
    `,
    js: `
      const card = document.getElementById('sw-card');
      const prev = document.getElementById('sw-prev');
      const seg = document.getElementById('sw-seg');
      const thumb = document.getElementById('sw-thumb');
      const btns = Array.from(stage.querySelectorAll('.sw-btn'));
      const path = document.getElementById('sw-path');
      const aura = document.getElementById('sw-aura');
      const core = document.getElementById('sw-core');
      const idle = FORMA.createIdleController(card, 2600);

      const presets = [1, 2, 4, 6];
      let activeIdx = 0;
      const spW = new FORMA.Spring(1, { stiffness: 210, damping: 22 });
      const spThumb = new FORMA.Spring(0, { stiffness: 300, damping: 25 });

      function selectIdx(idx) {
        activeIdx = ((idx % presets.length) + presets.length) % presets.length;
        spW.set(presets[activeIdx]);
        spThumb.set(activeIdx);
        btns.forEach((b, i) => b.classList.toggle('active', i === activeIdx));
      }

      btns.forEach((b, i) => {
        b.addEventListener('click', () => { idle.markInput(); selectIdx(i); });
        b.addEventListener('pointerenter', () => { idle.markInput(); selectIdx(i); });
      });
      prev.addEventListener('click', () => { idle.markInput(); selectIdx(activeIdx + 1); });
      prev.addEventListener('pointermove', (e) => {
        idle.markInput();
        const r = prev.getBoundingClientRect();
        const frac = FORMA.clamp((e.clientX - r.left) / r.width, 0, 1);
        const idx = Math.min(presets.length - 1, Math.floor(frac * presets.length));
        if (idx !== activeIdx) selectIdx(idx);
      });

      FORMA.onUpdate(({ reason, params }) => {
        if (reason === 'params' || reason === 'reset') {
          const w = Number(params.weight) || 2;
          spW.set(w);
          let best = 0, minD = 99;
          presets.forEach((p, i) => { if (Math.abs(p - w) < minD) { minD = Math.abs(p - w); best = i; } });
          activeIdx = best;
          spThumb.set(best);
          btns.forEach((b, i) => b.classList.toggle('active', i === best));
        }
      });

      let lastStep = 0;
      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle && elapsed - lastStep > 0.92) {
          lastStep = elapsed;
          selectIdx(activeIdx + 1);
        }
        const w = FORMA.clamp(spW.step(dt), 0.8, 7.5);
        const ti = spThumb.step(dt);
        const slotW = (seg.clientWidth - 8) / 4;
        thumb.style.width = slotW.toFixed(1) + 'px';
        thumb.style.transform = 'translateX(' + (ti * slotW).toFixed(1) + 'px)';

        const cap = FORMA.params.roundCap === false ? 'butt' : 'round';
        path.setAttribute('stroke-width', (w * 1.25).toFixed(2));
        path.setAttribute('stroke-linecap', cap);
        core.setAttribute('stroke-width', Math.max(0.75, w * 0.52).toFixed(2));
        core.setAttribute('stroke-linecap', cap);
        aura.setAttribute('stroke-width', (w * 2.3 + 2.0).toFixed(2));
        aura.setAttribute('stroke-opacity', FORMA.clamp(0.28 + w * 0.11, 0.28, 0.9).toFixed(2));
      });
    `,
  },

  // =========================================================================
  // 208. motion-shadow-angle-pad
  // =========================================================================
  {
    slug: 'motion-shadow-angle-pad',
    section: 'motion',
    group: 'creative-media',
    titleZh: '光源角度阴影调节盘',
    titleEn: 'Light Angle Shadow Pad',
    summaryZh: '同心圆形精密方向光源刻度盘，蓝色发光太阳节点环绕旋转并实时投射方向柔光阴影。',
    summaryEn: 'Concentric circular azimuth dial with an orbiting luminous blue light node casting live directional shadows from a center tile.',
    tags: ['设计工具', '光学材质'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'light',
    params: [
      { key: 'elevation', labelZh: '阴影偏移', labelEn: 'Elevation', type: 'range', defaultValue: 18, min: 8, max: 32, step: 1, unit: 'px' },
      { key: 'blur', labelZh: '模糊半径', labelEn: 'Blur', type: 'range', defaultValue: 28, min: 10, max: 44, step: 2, unit: 'px' },
      { key: 'accent', labelZh: '光源色', labelEn: 'Light Color', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
      <div class="sa-dial" id="sa-pad">
        <svg class="sa-ticks" viewBox="0 0 272 272" fill="none" aria-hidden="true">
          <circle cx="136" cy="136" r="127" stroke="rgba(15,23,42,0.08)" stroke-width="1"/>
          <circle cx="136" cy="136" r="100" stroke="rgba(15,23,42,0.06)" stroke-width="1"/>
          <g id="sa-tick-g" stroke="rgba(15,23,42,0.18)" stroke-linecap="round"></g>
        </svg>
        <div class="sa-wash" id="sa-wash"></div>
        <div class="sa-tile" id="sa-tile">
          <span class="sa-deg mono" id="sa-deg">45°</span>
        </div>
        <div class="sa-sun" id="sa-sun">
          <span class="sa-sun-ring" id="sa-sun-ring">
            <svg width="11" height="11" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
              <circle cx="8" cy="8" r="2.6"/>
              <path d="M8 1.8V3.4M8 12.6V14.2M1.8 8H3.4M12.6 8H14.2M3.6 3.6L4.7 4.7M11.3 11.3L12.4 12.4M12.4 3.6L11.3 4.7M4.7 11.3L3.6 12.4"/>
            </svg>
          </span>
        </div>
      </div>
    `,
    css: `
      .sa-dial {
        position: relative;
        width: 272px;
        height: 272px;
        border-radius: 50%;
        background: radial-gradient(circle at 50% 50%, #ffffff 0%, #f8fafc 74%, #f1f5f9 100%);
        box-shadow: 0 22px 54px rgba(15, 23, 42, 0.08), inset 0 1px 0 #ffffff;
        display: grid;
        place-items: center;
        cursor: grab;
        touch-action: none;
        user-select: none;
        overflow: visible;
      }
      .sa-dial:active { cursor: grabbing; }
      [data-theme="dark"] .sa-dial {
        background: radial-gradient(circle at 50% 50%, #161d2b 0%, #0e1420 74%, #090d16 100%);
        box-shadow: 0 24px 58px rgba(0, 0, 0, 0.58), inset 0 1px 0 rgba(255, 255, 255, 0.08);
      }
      .sa-ticks {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
      }
      .sa-wash {
        position: absolute;
        inset: 0;
        border-radius: 50%;
        pointer-events: none;
      }
      .sa-tile {
        position: relative;
        z-index: 2;
        width: 96px;
        height: 96px;
        border-radius: 22px;
        background: linear-gradient(145deg, #ffffff 0%, #f8fafc 100%);
        border: 1px solid rgba(15, 23, 42, 0.07);
        display: grid;
        place-items: center;
        pointer-events: none;
      }
      [data-theme="dark"] .sa-tile {
        background: linear-gradient(145deg, #1d2638 0%, #131a27 100%);
        border-color: rgba(255, 255, 255, 0.12);
      }
      .sa-deg {
        font-size: 14px;
        font-weight: 700;
        color: var(--ink);
        font-variant-numeric: tabular-nums;
      }
      .sa-sun {
        position: absolute;
        z-index: 3;
        width: 40px;
        height: 40px;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(56, 189, 248, 0.55), rgba(37, 99, 235, 0.18) 54%, transparent 72%);
        transform: translate(-50%, -50%);
        display: grid;
        place-items: center;
        pointer-events: none;
      }
      .sa-sun-ring {
        width: 22px;
        height: 22px;
        border-radius: 50%;
        background: #ffffff;
        border: 2px solid var(--accent);
        color: var(--accent);
        display: grid;
        place-items: center;
        box-shadow: 0 0 16px color-mix(in srgb, var(--accent) 70%, transparent);
      }
    `,
    js: `
      const pad = document.getElementById('sa-pad');
      const sun = document.getElementById('sa-sun');
      const sunRing = document.getElementById('sa-sun-ring');
      const wash = document.getElementById('sa-wash');
      const degEl = document.getElementById('sa-deg');
      const tile = document.getElementById('sa-tile');
      const tickG = document.getElementById('sa-tick-g');
      const idle = FORMA.createIdleController(pad, 2400);

      // Build 24 precision compass ticks
      let ticksHtml = '';
      for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        const major = i % 6 === 0;
        const r1 = major ? 110 : 117;
        const r2 = 124;
        const x1 = (136 + Math.cos(a) * r1).toFixed(1);
        const y1 = (136 + Math.sin(a) * r1).toFixed(1);
        const x2 = (136 + Math.cos(a) * r2).toFixed(1);
        const y2 = (136 + Math.sin(a) * r2).toFixed(1);
        ticksHtml += '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke-width="' + (major ? '1.35' : '0.9') + '"/>';
      }
      tickG.innerHTML = ticksHtml;

      const spAng = new FORMA.Spring(-Math.PI / 4, { stiffness: 180, damping: 22 });
      let down = false;

      function setAngle(e) {
        const r = pad.getBoundingClientRect();
        const a = Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2));
        let diff = a - spAng.target;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        spAng.set(spAng.target + diff);
      }
      pad.addEventListener('pointerdown', (e) => { down = true; idle.markInput(); pad.setPointerCapture(e.pointerId); setAngle(e); });
      pad.addEventListener('pointermove', (e) => { if (down) { idle.markInput(); setAngle(e); } });
      window.addEventListener('pointerup', () => { down = false; });

      FORMA.createLoop(({ dt }) => {
        if (idle.idle) {
          spAng.set(spAng.target - dt * 1.05);
        }
        const a = spAng.step(dt);
        const rad = 114;
        const lx = 136 + Math.cos(a) * rad;
        const ly = 136 + Math.sin(a) * rad;
        sun.style.left = lx.toFixed(1) + 'px';
        sun.style.top = ly.toFixed(1) + 'px';

        const accent = String(FORMA.params.accent || '#2563eb');
        const dark = FORMA.theme === 'dark';
        wash.style.background =
          'radial-gradient(circle 130px at ' + lx.toFixed(1) + 'px ' + ly.toFixed(1) + 'px, ' +
          (dark ? 'rgba(56,189,248,0.24)' : 'rgba(56,189,248,0.22)') + ', transparent 72%)';

        const elev = Number(FORMA.params.elevation) || 18;
        const blur = Number(FORMA.params.blur) || 28;
        const sx = -Math.cos(a) * elev;
        const sy = -Math.sin(a) * elev;
        const op1 = dark ? 0.64 : 0.16;
        const op2 = dark ? 0.38 : 0.08;
        tile.style.boxShadow =
          sx.toFixed(1) + 'px ' + sy.toFixed(1) + 'px ' + blur + 'px rgba(15,23,42,' + op1 + '), ' +
          (sx * 0.38).toFixed(1) + 'px ' + (sy * 0.38).toFixed(1) + 'px ' + (blur * 0.4).toFixed(0) + 'px rgba(15,23,42,' + op2 + '), ' +
          'inset ' + (Math.cos(a) * 3.5).toFixed(1) + 'px ' + (Math.sin(a) * 3.5).toFixed(1) + 'px 12px rgba(56,189,248,' + (dark ? '0.22' : '0.18') + ')';

        const deg = Math.round(((-a * 180 / Math.PI) % 360 + 360) % 360);
        degEl.textContent = deg + '°';
        sunRing.style.borderColor = accent;
        sunRing.style.color = accent;
      });
    `,
  },

  // =========================================================================
  // 209. motion-blend-mode-wheel
  // =========================================================================
  {
    slug: 'motion-blend-mode-wheel',
    section: 'motion',
    group: 'creative-media',
    titleZh: '混合模式双圆叠加卡',
    titleEn: 'Blend Mode Dual Discs',
    summaryZh: '悬浮深空双光学玻璃球盘叠加，在 Normal、Screen 与 Lighten 混合模式间呈现通透透镜交辉。',
    summaryEn: 'Floating overlapping cobalt and teal glass spheres previewing Normal, Screen, and Lighten optical blend intersections.',
    tags: ['设计工具', '光学材质'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'dark',
    params: [
      {
        key: 'mode', labelZh: '混合模式', labelEn: 'Blend Mode', type: 'select', defaultValue: 'normal',
        options: [
          { value: 'normal', labelZh: '正常 Normal', labelEn: 'Normal' },
          { value: 'screen', labelZh: '滤色 Screen', labelEn: 'Screen' },
          { value: 'lighten', labelZh: '变亮 Lighten', labelEn: 'Lighten' },
        ],
      },
      { key: 'overlap', labelZh: '重叠距离', labelEn: 'Overlap', type: 'range', defaultValue: 32, min: 14, max: 52, step: 2, unit: 'px' },
    ],
    html: `
      <div class="bm-scene" id="bm-card">
        <div class="bm-stage" id="bm-stage">
          <canvas id="bm-cv" width="340" height="198"></canvas>
        </div>
        <div class="bm-seg" id="bm-seg">
          <div class="bm-thumb" id="bm-thumb"></div>
          <button class="bm-btn active" data-m="normal" type="button">Normal</button>
          <button class="bm-btn" data-m="screen" type="button">Screen</button>
          <button class="bm-btn" data-m="lighten" type="button">Lighten</button>
        </div>
      </div>
    `,
    css: `
      .bm-scene {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 16px;
        user-select: none;
      }
      .bm-stage {
        width: 340px;
        height: 198px;
        display: grid;
        place-items: center;
        cursor: ew-resize;
        touch-action: none;
      }
      #bm-cv { width: 340px; height: 198px; display: block; }
      .bm-seg {
        position: relative;
        display: grid;
        grid-template-columns: repeat(3, 82px);
        padding: 4px;
        border-radius: 99px;
        background: rgba(11, 17, 29, 0.92);
        border: 1px solid rgba(148, 197, 255, 0.16);
        box-shadow: 0 16px 40px rgba(0, 0, 0, 0.62), inset 0 1px 0 rgba(255, 255, 255, 0.06);
      }
      .bm-thumb {
        position: absolute;
        left: 4px;
        top: 4px;
        width: 82px;
        height: 32px;
        border-radius: 99px;
        background: linear-gradient(180deg, #2d7ff9 0%, #1a54c9 100%);
        box-shadow: 0 2px 18px rgba(37, 99, 235, 0.68), inset 0 1px 0 rgba(255, 255, 255, 0.38);
        pointer-events: none;
      }
      .bm-btn {
        position: relative;
        z-index: 1;
        height: 32px;
        border: none;
        background: transparent;
        color: rgba(148, 163, 184, 0.72);
        font-size: 11.5px;
        font-weight: 600;
        cursor: pointer;
        transition: color 180ms ease;
      }
      .bm-btn:hover { color: rgba(241, 245, 249, 0.9); }
      .bm-btn.active { color: #ffffff; }
    `,
    js: `
      const card = document.getElementById('bm-card');
      const stg = document.getElementById('bm-stage');
      const cv = document.getElementById('bm-cv');
      const ctx = cv.getContext('2d');
      const thumb = document.getElementById('bm-thumb');
      const btns = Array.from(stage.querySelectorAll('.bm-btn'));
      const idle = FORMA.createIdleController(card, 2400);

      const W = 340, H = 198;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.scale(dpr, dpr);

      const modes = ['normal', 'screen', 'lighten'];
      let curIdx = Math.max(0, modes.indexOf(String(FORMA.params.mode || 'normal')));
      const spThumb = new FORMA.Spring(curIdx * 82, { stiffness: 280, damping: 24 });
      const spSep = new FORMA.Spring(Number(FORMA.params.overlap) || 36, { stiffness: 165, damping: 21 });
      const spGlow = new FORMA.Spring(curIdx === 0 ? 0 : 1, { stiffness: 140, damping: 20 });

      function setMode(m) {
        const idx = modes.indexOf(m);
        if (idx < 0) return;
        curIdx = idx;
        spThumb.set(idx * 82);
        spGlow.set(idx === 0 ? 0 : idx === 1 ? 0.85 : 1);
        btns.forEach((b, i) => b.classList.toggle('active', i === idx));
      }
      setMode(modes[curIdx]);

      btns.forEach((b) => b.addEventListener('click', () => { idle.markInput(); setMode(b.dataset.m); }));

      let down = false;
      function updateSepFromPtr(e) {
        const r = stg.getBoundingClientRect();
        const dx = Math.abs(e.clientX - (r.left + r.width / 2));
        spSep.set(FORMA.clamp(dx * 0.45, 6, 56));
      }
      stg.addEventListener('pointerdown', (e) => {
        down = true; idle.markInput();
        setMode(modes[(curIdx + 1) % modes.length]);
        stg.setPointerCapture(e.pointerId);
        updateSepFromPtr(e);
      });
      stg.addEventListener('pointermove', (e) => {
        idle.markInput();
        updateSepFromPtr(e);
      });
      window.addEventListener('pointerup', () => { down = false; });

      FORMA.onUpdate(({ reason, params }) => {
        if (reason === 'params' || reason === 'reset') {
          setMode(String(params.mode || 'normal'));
          spSep.set(Number(params.overlap) || 36);
        }
      });

      let lastM = 0;
      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          if (elapsed - lastM > 1.25) {
            lastM = elapsed;
            setMode(modes[(curIdx + 1) % modes.length]);
          }
          // Smooth optical breathing from separated to deeply converged luminous orb
          const wave = 0.5 + 0.5 * Math.cos(elapsed * 1.15);
          spSep.set(8 + wave * 34);
        }
        const tx = spThumb.step(dt);
        thumb.style.transform = 'translateX(' + tx.toFixed(1) + 'px)';
        const sep = spSep.step(dt);
        const glowAmt = spGlow.step(dt);

        ctx.clearRect(0, 0, W, H);
        const cy = H / 2;
        const R = 72;
        const ax = W / 2 - sep;
        const bx = W / 2 + sep;

        // Ambient glow behind lens when in Screen/Lighten
        if (glowAmt > 0.04) {
          const ag = ctx.createRadialGradient(W / 2, cy, 4, W / 2, cy, 112);
          ag.addColorStop(0, 'rgba(125,211,252,' + (glowAmt * 0.42).toFixed(3) + ')');
          ag.addColorStop(1, 'rgba(37,99,235,0)');
          ctx.fillStyle = ag;
          ctx.fillRect(0, 0, W, H);
        }

        // Left cobalt blue glass disc
        const ga = ctx.createRadialGradient(ax - 16, cy - 18, 6, ax, cy, R);
        ga.addColorStop(0, '#60a5fa');
        ga.addColorStop(0.55, '#2563eb');
        ga.addColorStop(1, '#123080');
        ctx.fillStyle = ga;
        ctx.beginPath(); ctx.arc(ax, cy, R, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = 'rgba(147, 197, 253, 0.38)';
        ctx.lineWidth = 1.1;
        ctx.stroke();

        // Right cool slate-teal glass disc with blend mode
        ctx.save();
        ctx.globalCompositeOperation = curIdx === 1 ? 'screen' : curIdx === 2 ? 'lighten' : 'source-over';
        const gb = ctx.createRadialGradient(bx + 12, cy - 16, 6, bx, cy, R);
        gb.addColorStop(0, curIdx === 0 ? 'rgba(94, 178, 206, 0.64)' : 'rgba(125, 211, 252, 0.88)');
        gb.addColorStop(0.6, curIdx === 0 ? 'rgba(32, 78, 102, 0.56)' : 'rgba(56, 136, 176, 0.74)');
        gb.addColorStop(1, curIdx === 0 ? 'rgba(14, 38, 56, 0.64)' : 'rgba(22, 60, 86, 0.70)');
        ctx.fillStyle = gb;
        ctx.beginPath(); ctx.arc(bx, cy, R, 0, Math.PI * 2); ctx.fill();
        ctx.restore();

        // Crisp clipped vesica-piscis intersection lens optical boost
        ctx.save();
        ctx.beginPath(); ctx.arc(ax, cy, R, 0, Math.PI * 2); ctx.clip();
        ctx.beginPath(); ctx.arc(bx, cy, R, 0, Math.PI * 2); ctx.clip();
        if (curIdx === 0) {
          const ln = ctx.createRadialGradient(W / 2, cy - 8, 4, W / 2, cy, 58);
          ln.addColorStop(0, 'rgba(147, 218, 255, 0.48)');
          ln.addColorStop(1, 'rgba(56, 132, 224, 0.18)');
          ctx.fillStyle = ln;
          ctx.fillRect(0, 0, W, H);
        } else if (curIdx === 1) {
          const ls = ctx.createRadialGradient(W / 2, cy, 6, W / 2, cy, 66);
          ls.addColorStop(0, '#ffffff');
          ls.addColorStop(0.35, '#bae6fd');
          ls.addColorStop(0.75, '#38bdf8');
          ls.addColorStop(1, '#2563eb');
          ctx.fillStyle = ls;
          ctx.fillRect(0, 0, W, H);
        } else {
          const ll = ctx.createRadialGradient(W / 2, cy - 6, 6, W / 2, cy, 68);
          ll.addColorStop(0, '#ffffff');
          ll.addColorStop(0.55, '#e0f2fe');
          ll.addColorStop(1, '#93c5fd');
          ctx.fillStyle = ll;
          ctx.fillRect(0, 0, W, H);
        }
        ctx.restore();

        // Subtle outer glass rim highlight on right disc
        ctx.strokeStyle = 'rgba(186, 230, 253, 0.36)';
        ctx.lineWidth = 1.1;
        ctx.beginPath(); ctx.arc(bx, cy, R, 0, Math.PI * 2); ctx.stroke();
      });
    `,
  },

  // =========================================================================
  // 210. motion-corner-radius-widget
  // =========================================================================
  {
    slug: 'motion-corner-radius-widget',
    section: 'motion',
    group: 'creative-media',
    titleZh: '圆角半径拖拽预览盒',
    titleEn: 'Corner Radius Drag Box',
    summaryZh: 'Figma 级矢量圆角交互盒，四枚角点手柄沿 45° 对角线同步内收并展现几何曲率辅助圆。',
    summaryEn: 'Figma-grade vector square with four synchronized corner radius handles, geometric curvature circles, and center px pill.',
    tags: ['设计工具', '微交互'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'light',
    params: [
      { key: 'maxRadius', labelZh: '最大圆角', labelEn: 'Max Radius', type: 'range', defaultValue: 72, min: 32, max: 88, step: 2, unit: 'px' },
      { key: 'accent', labelZh: '选框蓝', labelEn: 'Vector Color', type: 'color', defaultValue: '#2563eb' },
      { key: 'showArcs', labelZh: '曲率辅助圆', labelEn: 'Curvature Arcs', type: 'toggle', defaultValue: true },
    ],
    html: `
      <div class="cr-wrap" id="cr-stage">
        <div class="cr-bounds">
          <i class="cr-sq tl"></i><i class="cr-sq tr"></i><i class="cr-sq bl"></i><i class="cr-sq br"></i>
          <div class="cr-box" id="cr-box">
            <canvas id="cr-cv" width="216" height="216"></canvas>
            <div class="cr-badge mono" id="cr-badge">
              <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M2 10 V6 A4 4 0 0 1 6 2 H10"/></svg>
              <span id="cr-num">6px</span>
            </div>
            <button class="cr-knob" data-c="0" type="button" aria-label="Top-left radius"></button>
            <button class="cr-knob" data-c="1" type="button" aria-label="Top-right radius"></button>
            <button class="cr-knob" data-c="2" type="button" aria-label="Bottom-left radius"></button>
            <button class="cr-knob" data-c="3" type="button" aria-label="Bottom-right radius"></button>
          </div>
        </div>
      </div>
    `,
    css: `
      .cr-wrap {
        padding: 18px;
        display: grid;
        place-items: center;
        touch-action: none;
        user-select: none;
      }
      .cr-bounds {
        position: relative;
        width: 216px;
        height: 216px;
        border: 1px solid color-mix(in srgb, var(--accent) 36%, transparent);
      }
      .cr-sq {
        position: absolute;
        width: 6.5px;
        height: 6.5px;
        background: #ffffff;
        border: 1.5px solid var(--accent);
        z-index: 4;
        pointer-events: none;
      }
      .cr-sq.tl { left: -3.5px; top: -3.5px; }
      .cr-sq.tr { right: -3.5px; top: -3.5px; }
      .cr-sq.bl { left: -3.5px; bottom: -3.5px; }
      .cr-sq.br { right: -3.5px; bottom: -3.5px; }
      .cr-box {
        position: relative;
        width: 100%;
        height: 100%;
        background: var(--card-bg);
        border: 1px solid rgba(15, 23, 42, 0.08);
        box-shadow: 0 20px 46px rgba(15, 23, 42, 0.08), 0 2px 6px rgba(15, 23, 42, 0.04);
        display: grid;
        place-items: center;
        overflow: hidden;
      }
      [data-theme="dark"] .cr-box {
        border-color: rgba(255, 255, 255, 0.12);
        box-shadow: 0 20px 46px rgba(0, 0, 0, 0.52);
      }
      #cr-cv {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
      }
      .cr-badge {
        position: relative;
        z-index: 2;
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 4.5px 11px;
        border-radius: 99px;
        background: color-mix(in srgb, var(--accent) 7%, var(--card-surface));
        border: 1px solid color-mix(in srgb, var(--accent) 18%, transparent);
        color: var(--ink);
        font-size: 11.5px;
        font-weight: 700;
        pointer-events: none;
        font-variant-numeric: tabular-nums;
      }
      .cr-badge svg { color: var(--accent); }
      .cr-knob {
        position: absolute;
        z-index: 3;
        width: 14px;
        height: 14px;
        border-radius: 50%;
        background: #ffffff;
        border: 2px solid var(--accent);
        box-shadow: 0 0 0 4px color-mix(in srgb, var(--accent) 14%, transparent), 0 2px 6px rgba(15, 23, 42, 0.16);
        transform: translate(-50%, -50%);
        cursor: nwse-resize;
        padding: 0;
        transition: box-shadow 160ms ease;
      }
      .cr-knob:hover {
        box-shadow: 0 0 0 6px color-mix(in srgb, var(--accent) 24%, transparent), 0 2px 8px rgba(15, 23, 42, 0.2);
      }
      .cr-knob[data-c="1"], .cr-knob[data-c="2"] { cursor: nesw-resize; }
    `,
    js: `
      const stg = document.getElementById('cr-stage');
      const box = document.getElementById('cr-box');
      const cv = document.getElementById('cr-cv');
      const ctx = cv.getContext('2d');
      const knobs = Array.from(stage.querySelectorAll('.cr-knob'));
      const num = document.getElementById('cr-num');
      const idle = FORMA.createIdleController(stg, 2400);

      const S = 216;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = S * dpr; cv.height = S * dpr;
      ctx.scale(dpr, dpr);

      const spR = new FORMA.Spring(6, { stiffness: 185, damping: 22 });
      let down = false;

      function updateFromPtr(e) {
        const rect = box.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = Math.abs(e.clientX - cx);
        const dy = Math.abs(e.clientY - cy);
        const distFromEdge = (rect.width / 2) - Math.max(dx, dy);
        const maxR = Number(FORMA.params.maxRadius) || 72;
        spR.set(FORMA.clamp(distFromEdge * 1.25, 4, maxR));
      }

      stg.addEventListener('pointerdown', (e) => { down = true; idle.markInput(); updateFromPtr(e); });
      stage.addEventListener('pointermove', (e) => { if (down) { idle.markInput(); updateFromPtr(e); } });
      window.addEventListener('pointerup', () => { down = false; });

      FORMA.createLoop(({ dt, elapsed }) => {
        const maxR = Number(FORMA.params.maxRadius) || 72;
        if (idle.idle) {
          const wave = 0.5 - 0.5 * Math.cos(elapsed * 1.05);
          spR.set(6 + wave * (maxR - 6));
        }
        const r = FORMA.clamp(spR.step(dt), 0, maxR);
        box.style.borderRadius = r.toFixed(1) + 'px';

        // Position 4 corner handles along 45-degree corner bisectors
        const inset = Math.max(18, Math.min(S * 0.34, 16 + r * 0.50));
        const coords = [
          [inset, inset],
          [S - inset, inset],
          [inset, S - inset],
          [S - inset, S - inset],
        ];
        knobs.forEach((k, i) => {
          k.style.left = coords[i][0].toFixed(1) + 'px';
          k.style.top = coords[i][1].toFixed(1) + 'px';
        });

        // Draw 4 subtle curvature geometry circles inside box
        ctx.clearRect(0, 0, S, S);
        if (FORMA.params.showArcs !== false && r > 10) {
          const accent = String(FORMA.params.accent || '#2563eb');
          ctx.strokeStyle = accent;
          ctx.globalAlpha = 0.16;
          ctx.lineWidth = 1;
          [[r, r], [S - r, r], [r, S - r], [S - r, S - r]].forEach(([ax, ay]) => {
            ctx.beginPath();
            ctx.arc(ax, ay, r, 0, Math.PI * 2);
            ctx.stroke();
          });
          ctx.globalAlpha = 1;
        }

        num.textContent = Math.round(r) + 'px';
      });
    `,
  },

  // =========================================================================
  // 211. motion-layer-opacity-bar
  // =========================================================================
  {
    slug: 'motion-layer-opacity-bar',
    section: 'motion',
    group: 'creative-media',
    titleZh: '棋盘格透明度滑控条',
    titleEn: 'Checkerboard Opacity Slider',
    summaryZh: '暗黑透明通道棋盘格胶囊滑控条，纯白竖直滑柄沿蓝青透明渐变轨滑动并实时更新百分比。',
    summaryEn: 'Dark alpha checkerboard capsule slider with a crisp glowing vertical thumb and inset percentage readout.',
    tags: ['设计工具'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'dark',
    params: [
      { key: 'opacity', labelZh: '初始透明度', labelEn: 'Opacity %', type: 'range', defaultValue: 64, min: 0, max: 100, step: 1, unit: '%' },
      { key: 'accent', labelZh: '通道光色', labelEn: 'Channel Color', type: 'color', defaultValue: '#38bdf8' },
      {
        key: 'tilePattern', labelZh: '棋盘密度', labelEn: 'Checker Size', type: 'select', defaultValue: 'fine',
        options: [
          { value: 'fine', labelZh: '细腻', labelEn: 'Fine' },
          { value: 'coarse', labelZh: '粗格', labelEn: 'Coarse' },
        ],
      },
    ],
    html: `
      <div class="op-bar" id="op-card">
        <div class="op-slider checker" id="op-slider">
          <div class="op-grad" id="op-grad"></div>
          <div class="op-glow" id="op-glow"></div>
          <div class="op-thumb" id="op-thumb"><i></i></div>
        </div>
        <div class="op-pill mono" id="op-pct">64%</div>
      </div>
    `,
    css: `
      .op-bar {
        width: min(444px, 92vw);
        display: flex;
        align-items: center;
        gap: 16px;
        padding: 18px 20px;
        border-radius: 20px;
        background: linear-gradient(180deg, #101725 0%, #090e17 100%);
        border: 1px solid rgba(148, 197, 255, 0.16);
        box-shadow: 0 26px 64px rgba(0, 0, 0, 0.68), inset 0 1px 0 rgba(255, 255, 255, 0.08);
        user-select: none;
      }
      .checker {
        background-color: #0e1420;
        background-image:
          linear-gradient(45deg, rgba(148, 163, 184, 0.17) 25%, transparent 25%),
          linear-gradient(-45deg, rgba(148, 163, 184, 0.17) 25%, transparent 25%),
          linear-gradient(45deg, transparent 75%, rgba(148, 163, 184, 0.17) 75%),
          linear-gradient(-45deg, transparent 75%, rgba(148, 163, 184, 0.17) 75%);
        background-size: 11px 11px;
        background-position: 0 0, 0 5.5px, 5.5px -5.5px, -5.5px 0;
      }
      .checker.coarse {
        background-size: 18px 18px;
        background-position: 0 0, 0 9px, 9px -9px, -9px 0;
      }
      .op-slider {
        position: relative;
        flex: 1;
        height: 40px;
        border-radius: 12px;
        border: 1px solid rgba(148, 197, 255, 0.2);
        cursor: ew-resize;
        touch-action: none;
        box-shadow: inset 0 2px 8px rgba(0, 0, 0, 0.54);
      }
      .op-grad {
        position: absolute;
        inset: 0;
        border-radius: 11px;
        background: linear-gradient(90deg, rgba(37, 99, 235, 0) 0%, rgba(37, 99, 235, 0.58) 48%, var(--accent) 82%, #e0f2fe 100%);
        pointer-events: none;
      }
      .op-glow {
        position: absolute;
        top: 50%;
        width: 92px;
        height: 92px;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(56, 189, 248, 0.64), transparent 70%);
        transform: translate(-50%, -50%);
        pointer-events: none;
      }
      .op-thumb {
        position: absolute;
        top: 50%;
        width: 14px;
        height: 48px;
        border-radius: 99px;
        background: linear-gradient(180deg, #ffffff 0%, #dbeafe 100%);
        border: 1px solid rgba(255, 255, 255, 0.96);
        box-shadow: 0 0 0 3px rgba(56, 189, 248, 0.38), 0 8px 22px rgba(0, 0, 0, 0.68);
        transform: translate(-50%, -50%);
        display: grid;
        place-items: center;
        pointer-events: none;
      }
      .op-thumb i {
        width: 2.2px;
        height: 20px;
        border-radius: 99px;
        background: rgba(37, 99, 235, 0.48);
      }
      .op-pill {
        width: 64px;
        height: 40px;
        border-radius: 11px;
        background: #060a11;
        border: 1px solid rgba(148, 197, 255, 0.16);
        display: grid;
        place-items: center;
        font-size: 13px;
        font-weight: 700;
        color: #f1f5f9;
        font-variant-numeric: tabular-nums;
      }
    `,
    js: `
      const card = document.getElementById('op-card');
      const slider = document.getElementById('op-slider');
      const thumb = document.getElementById('op-thumb');
      const glow = document.getElementById('op-glow');
      const pctEl = document.getElementById('op-pct');
      const idle = FORMA.createIdleController(card, 2400);

      const spA = new FORMA.Spring(0.24, { stiffness: 210, damping: 23 });

      function setPtr(e) {
        const r = slider.getBoundingClientRect();
        spA.set(FORMA.clamp((e.clientX - r.left) / r.width, 0.04, 0.96));
      }
      slider.addEventListener('pointerdown', (e) => { idle.markInput(); slider.setPointerCapture(e.pointerId); setPtr(e); });
      slider.addEventListener('pointermove', (e) => { idle.markInput(); setPtr(e); });

      FORMA.onUpdate(({ reason, params }) => {
        if (reason === 'params' || reason === 'reset') {
          spA.set(FORMA.clamp((Number(params.opacity) || 64) / 100, 0.04, 0.96));
        }
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        slider.classList.toggle('coarse', FORMA.params.tilePattern === 'coarse');
        if (idle.idle) {
          spA.set(0.52 + Math.sin(elapsed * 1.45 - 1.0) * 0.38);
        }
        const a = FORMA.clamp(spA.step(dt), 0.04, 0.96);
        const pct = (a * 100).toFixed(2) + '%';
        thumb.style.left = pct;
        glow.style.left = pct;
        pctEl.textContent = Math.round(a * 100) + '%';
      });
    `,
  },

  // =========================================================================
  // 212. motion-crop-aspect-frame
  // =========================================================================
  {
    slug: 'motion-crop-aspect-frame',
    section: 'motion',
    group: 'creative-media',
    titleZh: '画幅比例弹性裁剪框',
    titleEn: 'Elastic Aspect Crop Frame',
    summaryZh: '日光建筑风裁剪预览台，底部三段蓝胶囊切换 1:1、16:9 与 4:5，驱动蓝角标三分框弹性形变。',
    summaryEn: 'Daylight architectural crop stage with sliding blue 1:1 / 16:9 / 4:5 pill elastically morphing a rule-of-thirds frame.',
    tags: ['设计工具', '弹簧动画'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'light',
    params: [
      {
        key: 'aspect', labelZh: '画幅比例', labelEn: 'Aspect Ratio', type: 'select', defaultValue: '1:1',
        options: [
          { value: '1:1', labelZh: '1:1 方形', labelEn: '1:1 Square' },
          { value: '16:9', labelZh: '16:9 宽屏', labelEn: '16:9 Wide' },
          { value: '4:5', labelZh: '4:5 竖幅', labelEn: '4:5 Portrait' },
        ],
      },
      { key: 'showThirds', labelZh: '三分辅助线', labelEn: 'Rule of Thirds', type: 'toggle', defaultValue: true },
      { key: 'accent', labelZh: '框线主色', labelEn: 'Frame Color', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
      <div class="ca-wrap" id="ca-card">
        <div class="ca-viewport" id="ca-vp">
          <svg class="ca-photo" viewBox="0 0 450 272" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <defs>
              <linearGradient id="ca-sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#e3f0ff"/>
                <stop offset="55%" stop-color="#c3defc"/>
                <stop offset="100%" stop-color="#96beee"/>
              </linearGradient>
              <radialGradient id="ca-sun" cx="68%" cy="30%" r="28%">
                <stop offset="0%" stop-color="#ffffff" stop-opacity="1"/>
                <stop offset="35%" stop-color="#ffffff" stop-opacity="0.72"/>
                <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
              </radialGradient>
            </defs>
            <rect width="450" height="272" fill="url(#ca-sky)"/>
            <rect width="450" height="272" fill="url(#ca-sun)"/>
            <circle cx="306" cy="80" r="21" fill="#ffffff" opacity="0.96"/>
            <path d="M 0 166 Q 90 130 184 156 T 340 128 T 450 160 L 450 272 L 0 272 Z" fill="#5b84b8" opacity="0.82"/>
            <path d="M 0 202 Q 118 176 238 194 T 450 184 L 450 272 L 0 272 Z" fill="#233758"/>
            <path d="M 0 232 L 450 232 L 450 272 L 0 272 Z" fill="#17243b"/>
            <rect x="152" y="158" width="34" height="74" rx="1.5" fill="#f1f5f9"/>
            <rect x="186" y="158" width="24" height="74" rx="1" fill="#1e2d48"/>
            <rect x="163" y="176" width="11" height="20" rx="1" fill="#6489b8"/>
          </svg>
          <div class="ca-frame" id="ca-frame">
            <div class="ca-thirds" id="ca-thirds"><i></i><i></i><b></b><b></b></div>
            <span class="ca-c tl"></span><span class="ca-c tr"></span>
            <span class="ca-c bl"></span><span class="ca-c br"></span>
          </div>
        </div>
        <div class="ca-bar" id="ca-bar">
          <div class="ca-thumb" id="ca-thumb"></div>
          <button class="ca-btn active" data-a="1:1" type="button">1:1</button>
          <button class="ca-btn" data-a="16:9" type="button">16:9</button>
          <button class="ca-btn" data-a="4:5" type="button">4:5</button>
        </div>
      </div>
    `,
    css: `
      .ca-wrap {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 14px;
        user-select: none;
      }
      .ca-viewport {
        position: relative;
        width: min(382px, 90vw);
        height: 230px;
        border-radius: 18px;
        overflow: hidden;
        display: grid;
        place-items: center;
        background: #dbeafe;
        border: 1px solid rgba(15, 23, 42, 0.08);
        box-shadow: 0 20px 50px rgba(15, 23, 42, 0.12), 0 3px 8px rgba(15, 23, 42, 0.05);
        cursor: pointer;
      }
      .ca-photo {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        display: block;
      }
      .ca-frame {
        position: relative;
        z-index: 2;
        border: 1.6px solid var(--accent);
        box-shadow: 0 0 0 999px rgba(235, 242, 250, 0.56);
      }
      [data-theme="dark"] .ca-frame {
        box-shadow: 0 0 0 999px rgba(9, 14, 23, 0.62);
      }
      .ca-thirds { position: absolute; inset: 0; pointer-events: none; transition: opacity 180ms ease; }
      .ca-thirds i, .ca-thirds b { position: absolute; background: rgba(255, 255, 255, 0.52); }
      .ca-thirds i { top: 0; bottom: 0; width: 1px; }
      .ca-thirds i:nth-child(1) { left: 33.33%; }
      .ca-thirds i:nth-child(2) { left: 66.66%; }
      .ca-thirds b { left: 0; right: 0; height: 1px; }
      .ca-thirds b:nth-child(3) { top: 33.33%; }
      .ca-thirds b:nth-child(4) { top: 66.66%; }
      .ca-c {
        position: absolute;
        width: 14px;
        height: 14px;
        border: 2.8px solid var(--accent);
      }
      .ca-c.tl { left: -2px; top: -2px; border-right: 0; border-bottom: 0; }
      .ca-c.tr { right: -2px; top: -2px; border-left: 0; border-bottom: 0; }
      .ca-c.bl { left: -2px; bottom: -2px; border-right: 0; border-top: 0; }
      .ca-c.br { right: -2px; bottom: -2px; border-left: 0; border-top: 0; }
      .ca-bar {
        position: relative;
        display: grid;
        grid-template-columns: repeat(3, 68px);
        padding: 4px;
        border-radius: 99px;
        background: var(--card-bg);
        border: 1px solid rgba(15, 23, 42, 0.08);
        box-shadow: 0 12px 28px rgba(15, 23, 42, 0.09);
      }
      [data-theme="dark"] .ca-bar {
        border-color: rgba(255, 255, 255, 0.12);
        box-shadow: 0 12px 30px rgba(0, 0, 0, 0.45);
      }
      .ca-thumb {
        position: absolute;
        left: 4px;
        top: 4px;
        width: 68px;
        height: 30px;
        border-radius: 99px;
        background: var(--accent);
        box-shadow: 0 2px 12px color-mix(in srgb, var(--accent) 44%, transparent);
        pointer-events: none;
      }
      .ca-btn {
        position: relative;
        z-index: 1;
        height: 30px;
        border: none;
        background: transparent;
        color: var(--ink-2);
        font-size: 11.5px;
        font-weight: 700;
        cursor: pointer;
        transition: color 180ms ease;
      }
      .ca-btn:hover { color: var(--ink); }
      .ca-btn.active { color: #ffffff; }
    `,
    js: `
      const card = document.getElementById('ca-card');
      const vp = document.getElementById('ca-vp');
      const frame = document.getElementById('ca-frame');
      const thirds = document.getElementById('ca-thirds');
      const thumb = document.getElementById('ca-thumb');
      const btns = Array.from(stage.querySelectorAll('.ca-btn'));
      const idle = FORMA.createIdleController(card, 2600);

      const specs = {
        '1:1':  [194, 194, 0],
        '16:9': [338, 190, 1],
        '4:5':  [160, 200, 2],
      };
      const keys = ['1:1', '16:9', '4:5'];
      let cur = String(FORMA.params.aspect || '1:1');
      if (!specs[cur]) cur = '1:1';

      const spW = new FORMA.Spring(specs[cur][0], { stiffness: 210, damping: 20 });
      const spH = new FORMA.Spring(specs[cur][1], { stiffness: 210, damping: 20 });
      const spT = new FORMA.Spring(specs[cur][2] * 68, { stiffness: 300, damping: 24 });

      function setAspect(a) {
        if (!specs[a]) return;
        cur = a;
        const maxW = (vp.clientWidth || 382) - 24;
        spW.set(Math.min(maxW, specs[a][0]));
        spH.set(specs[a][1]);
        spT.set(specs[a][2] * 68);
        btns.forEach((b) => b.classList.toggle('active', b.dataset.a === a));
      }
      setAspect(cur);

      btns.forEach((b) => b.addEventListener('click', () => { idle.markInput(); setAspect(b.dataset.a); }));
      vp.addEventListener('click', () => {
        idle.markInput();
        setAspect(keys[(keys.indexOf(cur) + 1) % keys.length]);
      });
      FORMA.onUpdate(({ reason, params }) => {
        if (reason === 'params' || reason === 'reset') setAspect(String(params.aspect || '1:1'));
      });

      let last = 0;
      FORMA.createLoop(({ dt, elapsed }) => {
        thirds.style.opacity = FORMA.params.showThirds === false ? '0' : '1';
        if (idle.idle && elapsed - last > 1.15) {
          last = elapsed;
          setAspect(keys[(keys.indexOf(cur) + 1) % keys.length]);
        }
        const w = spW.step(dt), h = spH.step(dt), tx = spT.step(dt);
        frame.style.width = w.toFixed(1) + 'px';
        frame.style.height = h.toFixed(1) + 'px';
        thumb.style.transform = 'translateX(' + tx.toFixed(1) + 'px)';
      });
    `,
  },

  // =========================================================================
  // 213. motion-grid-density-switcher
  // =========================================================================
  {
    slug: 'motion-grid-density-switcher',
    section: 'motion',
    group: 'creative-media',
    titleZh: '视图密度形变切换器',
    titleEn: 'Grid Density Morph Switcher',
    summaryZh: '暗黑三态视图密度切换卡，在列表、3×2 网格与便当盒图表布局间以弹簧物理丝滑重排六块玻璃卡片。',
    summaryEn: 'Dark three-mode density switcher smoothly spring-morphing six glass tiles across List, 3×2 Grid, and Bento sparkline layouts.',
    tags: ['设计工具', '微交互'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'dark',
    params: [
      {
        key: 'density', labelZh: '视图布局', labelEn: 'Layout Mode', type: 'select', defaultValue: 'grid',
        options: [
          { value: 'list', labelZh: '列表 List', labelEn: 'List' },
          { value: 'grid', labelZh: '网格 Grid', labelEn: 'Grid' },
          { value: 'bento', labelZh: '便当盒 Bento', labelEn: 'Bento' },
        ],
      },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 210, min: 110, max: 400, step: 10 },
      { key: 'accent', labelZh: '高亮光色', labelEn: 'Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="gd-wrap" id="gd-card">
        <div class="gd-stage" id="gd-stage"></div>
        <div class="gd-seg" id="gd-seg">
          <div class="gd-thumb" id="gd-thumb"></div>
          <button class="gd-btn" data-d="list" type="button" title="List View">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor"><rect x="1.5" y="2" width="11" height="1.8" rx=".9"/><rect x="1.5" y="6.1" width="11" height="1.8" rx=".9"/><rect x="1.5" y="10.2" width="11" height="1.8" rx=".9"/></svg>
          </button>
          <button class="gd-btn active" data-d="grid" type="button" title="Grid View">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor"><rect x="1.5" y="1.5" width="4.6" height="4.6" rx="1.2"/><rect x="7.9" y="1.5" width="4.6" height="4.6" rx="1.2"/><rect x="1.5" y="7.9" width="4.6" height="4.6" rx="1.2"/><rect x="7.9" y="7.9" width="4.6" height="4.6" rx="1.2"/></svg>
          </button>
          <button class="gd-btn" data-d="bento" type="button" title="Bento View">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor"><rect x="1.5" y="1.5" width="6.2" height="6.8" rx="1.2"/><rect x="9" y="1.5" width="3.5" height="2.9" rx=".9"/><rect x="9" y="5.4" width="3.5" height="2.9" rx=".9"/><rect x="1.5" y="9.5" width="11" height="3" rx=".9"/></svg>
          </button>
        </div>
      </div>
    `,
    css: `
      .gd-wrap {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 15px;
        user-select: none;
      }
      .gd-stage {
        position: relative;
        width: min(368px, 90vw);
        height: 184px;
        border-radius: 18px;
        background: linear-gradient(180deg, #0d1421 0%, #080d16 100%);
        border: 1px solid rgba(148, 197, 255, 0.14);
        box-shadow: 0 24px 60px rgba(0, 0, 0, 0.66), inset 0 1px 0 rgba(255, 255, 255, 0.06);
        overflow: hidden;
        cursor: pointer;
      }
      .gd-tile {
        position: absolute;
        left: 0;
        top: 0;
        border-radius: 11px;
        background: linear-gradient(180deg, #131c2e 0%, #0d1422 100%);
        border: 1px solid rgba(148, 197, 255, 0.12);
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.05);
        padding: 9px 11px;
        overflow: hidden;
        display: flex;
        flex-direction: column;
        justify-content: flex-start;
        gap: 5px;
      }
      .gd-tile.hero {
        border-color: rgba(56, 189, 248, 0.48);
        background: linear-gradient(180deg, rgba(29, 78, 216, 0.28) 0%, #0d1626 100%);
        box-shadow: 0 0 26px rgba(37, 99, 235, 0.26), inset 0 1px 0 rgba(186, 230, 253, 0.26);
      }
      .gd-t-bar {
        height: 4px;
        border-radius: 99px;
        background: rgba(148, 163, 184, 0.28);
        width: 52%;
        flex-shrink: 0;
      }
      .gd-tile.t0 .gd-t-bar { background: var(--accent); width: 44%; }
      .gd-t-sub {
        height: 3px;
        border-radius: 99px;
        background: rgba(148, 163, 184, 0.14);
        width: 34%;
        flex-shrink: 0;
      }
      .gd-spark {
        position: absolute;
        left: 8px;
        right: 8px;
        bottom: 8px;
        height: 54px;
        opacity: 0;
        transition: opacity 260ms ease;
        pointer-events: none;
      }
      .gd-tile.hero .gd-spark { opacity: 1; }
      .gd-seg {
        position: relative;
        display: grid;
        grid-template-columns: repeat(3, 46px);
        padding: 4px;
        border-radius: 99px;
        background: rgba(11, 17, 29, 0.92);
        border: 1px solid rgba(148, 197, 255, 0.16);
        box-shadow: 0 14px 34px rgba(0, 0, 0, 0.56);
      }
      .gd-thumb {
        position: absolute;
        left: 4px;
        top: 4px;
        width: 46px;
        height: 30px;
        border-radius: 99px;
        background: linear-gradient(180deg, #3290ff 0%, #1d5ed8 100%);
        box-shadow: 0 2px 16px rgba(37, 99, 235, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.38);
        pointer-events: none;
      }
      .gd-btn {
        position: relative;
        z-index: 1;
        height: 30px;
        border: none;
        background: transparent;
        color: rgba(148, 163, 184, 0.72);
        cursor: pointer;
        display: grid;
        place-items: center;
        transition: color 180ms ease;
      }
      .gd-btn:hover { color: rgba(241, 245, 249, 0.92); }
      .gd-btn.active { color: #ffffff; }
    `,
    js: `
      const card = document.getElementById('gd-card');
      const stg = document.getElementById('gd-stage');
      const thumb = document.getElementById('gd-thumb');
      const btns = Array.from(stage.querySelectorAll('.gd-btn'));
      const idle = FORMA.createIdleController(card, 2600);

      const tiles = Array.from({ length: 6 }, (_, i) => {
        const el = document.createElement('div');
        el.className = 'gd-tile t' + i;
        el.innerHTML =
          '<div class="gd-t-bar"></div>' +
          '<div class="gd-t-sub"></div>' +
          (i === 0
            ? '<svg class="gd-spark" viewBox="0 0 176 46" fill="none">' +
                '<defs><linearGradient id="gd-sg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#38bdf8" stop-opacity="0.34"/><stop offset="100%" stop-color="#38bdf8" stop-opacity="0"/></linearGradient></defs>' +
                '<path d="M 2 34 C 34 26, 52 30, 84 22 C 114 14, 142 18, 172 6 L 172 44 L 2 44 Z" fill="url(#gd-sg)"/>' +
                '<path d="M 2 34 C 34 26, 52 30, 84 22 C 114 14, 142 18, 172 6" stroke="#38bdf8" stroke-width="2" stroke-linecap="round"/>' +
                '<circle cx="172" cy="6" r="3" fill="#bae6fd"/>' +
              '</svg>'
            : '');
        stg.appendChild(el);
        return {
          el,
          x: new FORMA.Spring(12, { stiffness: 210, damping: 22 }),
          y: new FORMA.Spring(12, { stiffness: 210, damping: 22 }),
          w: new FORMA.Spring(118, { stiffness: 210, damping: 22 }),
          h: new FORMA.Spring(84, { stiffness: 210, damping: 22 }),
        };
      });

      const order = ['grid', 'bento', 'list'];
      const modeIdx = { list: 0, grid: 1, bento: 2 };
      let cur = String(FORMA.params.density || 'grid');
      if (modeIdx[cur] === undefined) cur = 'grid';

      const spThumb = new FORMA.Spring(modeIdx[cur] * 46, { stiffness: 300, damping: 24 });

      function applyLayout(mode, snap) {
        if (modeIdx[mode] === undefined) return;
        cur = mode;
        spThumb.set(modeIdx[mode] * 46);
        if (snap) spThumb.snap(modeIdx[mode] * 46);
        btns.forEach((b) => b.classList.toggle('active', b.dataset.d === mode));

        const W = stg.clientWidth || 368;
        const H = 184;
        const P = 10, G = 8;
        const rects = [];

        if (mode === 'grid') {
          const cw = (W - P * 2 - G * 2) / 3;
          const ch = (H - P * 2 - G) / 2;
          for (let i = 0; i < 6; i++) {
            rects.push([P + (i % 3) * (cw + G), P + Math.floor(i / 3) * (ch + G), cw, ch]);
          }
        } else if (mode === 'bento') {
          const lw = (W - P * 2 - G) * 0.6;
          const rw = (W - P * 2 - G) - lw;
          const topH = 104;
          const subH = (topH - G) / 2;
          const botY = P + topH + G;
          const botH = H - botY - P;
          const bw = (W - P * 2 - G * 2) / 3;
          rects.push(
            [P, P, lw, topH],
            [P + lw + G, P, rw, subH],
            [P + lw + G, P + subH + G, rw, subH],
            [P, botY, bw, botH],
            [P + bw + G, botY, bw, botH],
            [P + (bw + G) * 2, botY, bw, botH],
          );
        } else {
          const rh = (H - P * 2 - 5 * 5) / 6;
          for (let i = 0; i < 6; i++) {
            rects.push([P, P + i * (rh + 5), W - P * 2, rh]);
          }
        }

        tiles.forEach((t, i) => {
          const [rx, ry, rw, rh] = rects[i];
          t.el.classList.toggle('hero', mode === 'bento' && i === 0);
          if (snap) { t.x.snap(rx); t.y.snap(ry); t.w.snap(rw); t.h.snap(rh); }
          else { t.x.set(rx); t.y.set(ry); t.w.set(rw); t.h.set(rh); }
        });
      }

      applyLayout(cur, true);
      btns.forEach((b) => b.addEventListener('click', () => { idle.markInput(); applyLayout(b.dataset.d, false); }));
      stg.addEventListener('click', () => {
        idle.markInput();
        applyLayout(order[(order.indexOf(cur) + 1) % order.length], false);
      });
      FORMA.onUpdate(({ reason, params }) => {
        if (reason === 'params' || reason === 'reset') applyLayout(String(params.density || 'grid'), false);
      });

      let last = 0;
      FORMA.createLoop(({ dt, elapsed }) => {
        const k = Number(FORMA.params.stiffness) || 210;
        if (idle.idle && elapsed - last > 1.25) {
          last = elapsed;
          applyLayout(order[(order.indexOf(cur) + 1) % order.length], false);
        }
        thumb.style.transform = 'translateX(' + spThumb.step(dt).toFixed(1) + 'px)';
        tiles.forEach((t) => {
          t.x.stiffness = k; t.y.stiffness = k; t.w.stiffness = k; t.h.stiffness = k;
          const x = t.x.step(dt), y = t.y.step(dt), w = t.w.step(dt), h = t.h.step(dt);
          t.el.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0)';
          t.el.style.width = Math.max(8, w).toFixed(1) + 'px';
          t.el.style.height = Math.max(8, h).toFixed(1) + 'px';
        });
      });
    `,
  },

  // =========================================================================
  // 214. motion-color-swatch-deck
  // =========================================================================
  {
    slug: 'motion-color-swatch-deck',
    section: 'motion',
    group: 'creative-media',
    titleZh: '光学色板展开扇',
    titleEn: 'Optical Color Swatch Deck',
    summaryZh: '暗黑悬浮五色光学色板槽，选中色块弹性浮起并投射柔光泛光与右侧内嵌 HEX 胶囊读数。',
    summaryEn: 'Sleek dark 5-key optical color swatch dock whose active key springs upward with ambient colored bloom and HEX readout.',
    tags: ['设计工具', '光学材质'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'dark',
    params: [
      { key: 'spread', labelZh: '色块间距', labelEn: 'Key Gap', type: 'range', defaultValue: 11, min: 6, max: 16, step: 1, unit: 'px' },
      {
        key: 'themeSet', labelZh: '色系套装', labelEn: 'Swatch Set', type: 'select', defaultValue: 'studio',
        options: [
          { value: 'studio', labelZh: '冰蓝光阶 Studio', labelEn: 'Ice Blue' },
          { value: 'nordic', labelZh: '极光青 Nordic', labelEn: 'Aurora' },
          { value: 'warm', labelZh: '暖珊瑚 Warm', labelEn: 'Warm' },
        ],
      },
    ],
    html: `
      <div class="sd-dock" id="sd-wrap">
        <div class="sd-bloom" id="sd-bloom"></div>
        <div class="sd-keys" id="sd-deck"></div>
        <div class="sd-sep"></div>
        <div class="sd-pill mono">
          <span class="sd-dot" id="sd-chip"></span>
          <span id="sd-hex">#F8FAFC</span>
        </div>
      </div>
    `,
    css: `
      .sd-dock {
        position: relative;
        display: inline-flex;
        align-items: center;
        gap: 13px;
        padding: 12px 15px;
        border-radius: 18px;
        background: linear-gradient(180deg, rgba(16, 23, 37, 0.94) 0%, rgba(9, 14, 23, 0.96) 100%);
        border: 1px solid rgba(148, 197, 255, 0.16);
        box-shadow: 0 24px 60px rgba(0, 0, 0, 0.66), inset 0 1px 0 rgba(255, 255, 255, 0.09);
        user-select: none;
        overflow: visible;
      }
      .sd-bloom {
        position: absolute;
        top: 50%;
        left: 34px;
        width: 152px;
        height: 130px;
        border-radius: 50%;
        transform: translate(-50%, -50%);
        filter: blur(36px);
        opacity: 0.46;
        pointer-events: none;
        z-index: 0;
        transition: background-color 220ms ease;
      }
      .sd-keys {
        position: relative;
        z-index: 2;
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .sd-key {
        position: relative;
        width: 38px;
        height: 38px;
        border-radius: 10px;
        border: 1px solid rgba(255, 255, 255, 0.2);
        cursor: pointer;
        padding: 0;
        display: grid;
        place-items: center;
        box-shadow: 0 5px 12px rgba(0, 0, 0, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.36);
      }
      .sd-key-dot {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.94);
        box-shadow: 0 0 6px rgba(0, 0, 0, 0.35);
        opacity: 0;
        transform: scale(0.4);
        transition: opacity 90ms ease, transform 140ms cubic-bezier(0.34, 1.5, 0.64, 1);
      }
      .sd-key.active .sd-key-dot {
        opacity: 1;
        transform: scale(1);
      }
      .sd-sep {
        width: 1px;
        height: 30px;
        background: rgba(148, 197, 255, 0.16);
        position: relative;
        z-index: 2;
      }
      .sd-pill {
        position: relative;
        z-index: 2;
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 8px 13px;
        border-radius: 11px;
        background: #060a11;
        border: 1px solid rgba(148, 197, 255, 0.16);
        color: #f1f5f9;
        font-size: 12px;
        font-weight: 700;
        min-width: 98px;
        font-variant-numeric: tabular-nums;
        transition: border-color 180ms ease, background-color 180ms ease, box-shadow 200ms ease;
      }
      .sd-pill.flash {
        border-color: rgba(255, 255, 255, 0.52);
        background: #0f172a;
        box-shadow: 0 0 18px rgba(148, 197, 255, 0.32);
      }
      .sd-dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        border: 1px solid rgba(255, 255, 255, 0.4);
        flex-shrink: 0;
      }
    `,
    js: `
      const wrap = document.getElementById('sd-wrap');
      const deck = document.getElementById('sd-deck');
      const bloom = document.getElementById('sd-bloom');
      const chip = document.getElementById('sd-chip');
      const hexEl = document.getElementById('sd-hex');
      const pillEl = wrap.querySelector('.sd-pill');
      const idle = FORMA.createIdleController(wrap, 2400);

      const sets = {
        studio: ['#F8FAFC', '#BAE6FD', '#38BDF8', '#2563EB', '#1E293B'],
        nordic: ['#F0FDFA', '#99F6E4', '#2DD4BF', '#0D9488', '#134E4A'],
        warm:   ['#FFF7ED', '#FDBA74', '#FB7185', '#E11D48', '#3B1828'],
      };

      const keys = [];
      for (let i = 0; i < 5; i++) {
        const el = document.createElement('button');
        el.type = 'button';
        el.className = 'sd-key';
        el.innerHTML = '<span class="sd-key-dot"></span>';
        deck.appendChild(el);
        keys.push({
          el,
          scale: new FORMA.Spring(i === 0 ? 1.22 : 1, { stiffness: 360, damping: 24 }),
          lift: new FORMA.Spring(i === 0 ? -7 : 0, { stiffness: 360, damping: 24 }),
        });
      }

      let activeIdx = 0, curSet = '', flashTimer = 0;
      const spBloomX = new FORMA.Spring(40, { stiffness: 320, damping: 26 });

      function syncKeys() {
        const arr = sets[curSet] || sets.studio;
        const activeHex = arr[activeIdx];
        keys.forEach((k, idx) => {
          const on = idx === activeIdx;
          k.el.classList.toggle('active', on);
          k.scale.set(on ? 1.22 : 1);
          k.lift.set(on ? -7 : 0);
          k.el.style.zIndex = on ? '3' : '1';
          k.el.style.boxShadow = on
            ? '0 0 0 2px rgba(255,255,255,0.78), 0 14px 32px ' + activeHex + '99'
            : '0 6px 14px rgba(0,0,0,0.38), inset 0 1px 0 rgba(255,255,255,0.32)';
        });
      }

      function selectKey(i, flash) {
        activeIdx = ((i % 5) + 5) % 5;
        const arr = sets[curSet] || sets.studio;
        const hex = arr[activeIdx];
        chip.style.backgroundColor = hex;
        hexEl.textContent = hex;
        bloom.style.backgroundColor = hex;
        syncKeys();
        if (flash) {
          keys[activeIdx].scale.impulse(1.4);
          if (pillEl) {
            pillEl.classList.add('flash');
            clearTimeout(flashTimer);
            flashTimer = setTimeout(() => pillEl.classList.remove('flash'), 340);
          }
        }
      }

      function loadSet(name) {
        curSet = sets[name] ? name : 'studio';
        const arr = sets[curSet];
        keys.forEach((k, i) => {
          k.el.style.background = arr[i];
          k.el.querySelector('.sd-key-dot').style.background = i === 0 ? '#0f172a' : '#ffffff';
        });
        selectKey(activeIdx, false);
      }

      keys.forEach((k, i) => {
        k.el.addEventListener('pointerenter', () => { idle.markInput(); selectKey(i, false); });
        k.el.addEventListener('click', (e) => {
          e.stopPropagation();
          idle.markInput();
          selectKey(i === activeIdx ? i + 1 : i, true);
        });
      });
      wrap.addEventListener('pointermove', (e) => {
        const r = deck.getBoundingClientRect();
        if (e.clientX >= r.left && e.clientX <= r.right) {
          idle.markInput();
          const idx = Math.min(4, Math.max(0, Math.floor(((e.clientX - r.left) / r.width) * 5)));
          if (idx !== activeIdx) selectKey(idx, false);
        }
      });
      wrap.addEventListener('click', () => { idle.markInput(); selectKey(activeIdx + 1, true); });

      loadSet(String(FORMA.params.themeSet || 'studio'));
      FORMA.onUpdate(({ params }) => loadSet(String(params.themeSet || 'studio')));

      let lastT = 0;
      FORMA.createLoop(({ dt, elapsed }) => {
        const gap = Number(FORMA.params.spread) || 11;
        deck.style.gap = gap + 'px';
        if (idle.idle && elapsed - lastT > 1.02) {
          lastT = elapsed;
          selectKey((activeIdx + 1) % 5, false);
        }
        spBloomX.set(15 + 19 + activeIdx * (38 + gap));
        bloom.style.left = spBloomX.step(dt).toFixed(1) + 'px';
        keys.forEach((k) => {
          const s = k.scale.step(dt), y = k.lift.step(dt);
          k.el.style.transform = 'translateY(' + y.toFixed(1) + 'px) scale(' + s.toFixed(3) + ')';
        });
      });
    `,
  },

  // =========================================================================
  // 215. motion-diff-compare-slider
  // =========================================================================
  {
    slug: 'motion-diff-compare-slider',
    section: 'motion',
    group: 'creative-media',
    titleZh: '前后对比光学刮板',
    titleEn: 'Before/After Optical Wipe',
    summaryZh: '交互式前后对比刮板，在精密蓝色线框蓝图与全彩 Optic Engine 实景界面卡片之间丝滑刮擦切换。',
    summaryEn: 'Draggable optical split wipe smoothly revealing a live rendered Optic Engine UI card over its CAD wireframe blueprint.',
    tags: ['设计工具', '光学材质'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'light',
    params: [
      { key: 'split', labelZh: '初始分割', labelEn: 'Split %', type: 'range', defaultValue: 48, min: 14, max: 86, step: 1, unit: '%' },
      { key: 'accent', labelZh: '主强调色', labelEn: 'Accent', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
      <div class="dc-frame" id="dc-frame">
        <!-- RIGHT LAYER: Live Rendered UI -->
        <div class="dc-layer dc-live">
          <div class="dc-ui-card live">
            <div class="dc-ui-top">
              <div class="dc-orb"></div>
              <div class="dc-titles">
                <div class="dc-h1">Optic Engine</div>
                <div class="dc-h2">Glass Shader v2</div>
              </div>
              <span class="dc-live-pill"><i></i>Live</span>
            </div>
            <div class="dc-prog">
              <div class="dc-prog-fill"></div>
              <span class="dc-prog-dot"></span>
            </div>
            <div class="dc-ui-bot">
              <div class="dc-stat"><span class="k">CLARITY</span><span class="v mono">99.4%</span></div>
              <div class="dc-stat"><span class="k">LATENCY</span><span class="v mono">1.2ms</span></div>
              <div class="dc-cta">Deploy</div>
            </div>
          </div>
        </div>

        <!-- LEFT CLIPPED LAYER: CAD Wireframe Blueprint -->
        <div class="dc-layer dc-wire" id="dc-wire">
          <div class="dc-wire-box">
            <div class="dc-ui-card wire">
              <div class="dc-ui-top">
                <div class="dc-w-orb"></div>
                <div class="dc-titles">
                  <div class="dc-w-bar w1"></div>
                  <div class="dc-w-bar w2"></div>
                </div>
                <span class="dc-w-pill"></span>
              </div>
              <div class="dc-w-prog">
                <span class="dc-w-dot"></span>
              </div>
              <div class="dc-ui-bot">
                <div class="dc-w-stat"><i></i><b></b></div>
                <div class="dc-w-stat"><i></i><b></b></div>
                <div class="dc-w-cta"></div>
              </div>
            </div>
          </div>
        </div>

        <div class="dc-bar" id="dc-bar">
          <div class="dc-knob">
            <svg width="14" height="14" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 3.5L2 6l2.5 2.5M7.5 3.5L10 6L7.5 8.5"/></svg>
          </div>
        </div>
      </div>
    `,
    css: `
      .dc-frame {
        position: relative;
        width: min(478px, 92vw);
        height: 282px;
        border-radius: 22px;
        overflow: hidden;
        background: #f5f8ff;
        border: 1px solid rgba(37, 99, 235, 0.12);
        box-shadow: 0 22px 54px rgba(37, 99, 235, 0.1), 0 4px 14px rgba(15, 23, 42, 0.05);
        cursor: ew-resize;
        touch-action: none;
        user-select: none;
      }
      .dc-layer {
        position: absolute;
        inset: 0;
        display: grid;
        place-items: center;
      }
      .dc-live {
        background: radial-gradient(circle at 75% 24%, #ffffff 0%, #eff5ff 100%);
      }
      .dc-wire {
        background-color: #f2f7ff;
        background-image:
          linear-gradient(to right, rgba(37, 99, 235, 0.075) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(37, 99, 235, 0.075) 1px, transparent 1px);
        background-size: 16px 16px;
        clip-path: inset(0 52% 0 0);
      }
      .dc-wire-box {
        padding: 12px;
        border: 1px dashed rgba(37, 99, 235, 0.34);
        border-radius: 20px;
      }
      .dc-ui-card {
        width: 374px;
        border-radius: 17px;
        padding: 20px 22px;
        display: flex;
        flex-direction: column;
        gap: 18px;
      }
      .dc-ui-card.live {
        background: #ffffff;
        border: 1px solid rgba(15, 23, 42, 0.07);
        box-shadow: 0 16px 38px rgba(15, 23, 42, 0.08), 0 2px 6px rgba(15, 23, 42, 0.03);
      }
      .dc-ui-card.wire {
        background: rgba(255, 255, 255, 0.58);
        border: 1.25px solid rgba(37, 99, 235, 0.38);
      }
      .dc-ui-top { display: flex; align-items: center; gap: 13px; }
      .dc-orb {
        width: 38px;
        height: 38px;
        border-radius: 50%;
        background: radial-gradient(circle at 34% 30%, #93c5fd, #2563eb 65%, #1d4ed8);
        box-shadow: 0 5px 14px rgba(37, 99, 235, 0.38);
        flex-shrink: 0;
      }
      .dc-w-orb {
        width: 38px;
        height: 38px;
        border-radius: 50%;
        border: 1.3px solid rgba(37, 99, 235, 0.45);
        background:
          linear-gradient(45deg, transparent 48%, rgba(37, 99, 235, 0.3) 48%, rgba(37, 99, 235, 0.3) 52%, transparent 52%),
          linear-gradient(-45deg, transparent 48%, rgba(37, 99, 235, 0.3) 48%, rgba(37, 99, 235, 0.3) 52%, transparent 52%);
        flex-shrink: 0;
      }
      .dc-titles { flex: 1; display: flex; flex-direction: column; gap: 5px; }
      .dc-h1 { font-size: 14.5px; font-weight: 700; color: #0f172a; line-height: 1.1; }
      .dc-h2 { font-size: 11px; font-weight: 500; color: #64748b; line-height: 1.1; }
      .dc-w-bar { height: 8px; border-radius: 99px; border: 1px solid rgba(37, 99, 235, 0.38); background: rgba(37, 99, 235, 0.06); }
      .dc-w-bar.w1 { width: 114px; }
      .dc-w-bar.w2 { width: 78px; height: 6px; }
      .dc-live-pill {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 5px 11px;
        border-radius: 99px;
        background: #eff6ff;
        border: 1px solid #dbeafe;
        color: #2563eb;
        font-size: 11px;
        font-weight: 700;
      }
      .dc-live-pill i { width: 5.5px; height: 5.5px; border-radius: 50%; background: #2563eb; }
      .dc-w-pill {
        width: 54px; height: 24px; border-radius: 99px;
        border: 1px dashed rgba(37, 99, 235, 0.42);
      }
      .dc-prog {
        position: relative;
        height: 7px;
        border-radius: 99px;
        background: #e2e8f0;
      }
      .dc-prog-fill {
        width: 68%;
        height: 100%;
        border-radius: 99px;
        background: linear-gradient(90deg, #38bdf8, var(--accent));
      }
      .dc-prog-dot {
        position: absolute;
        left: 68%;
        top: 50%;
        width: 13px;
        height: 13px;
        border-radius: 50%;
        background: #ffffff;
        border: 2.4px solid var(--accent);
        transform: translate(-50%, -50%);
      }
      .dc-w-prog {
        position: relative;
        height: 7px;
        border-radius: 99px;
        border: 1px solid rgba(37, 99, 235, 0.36);
      }
      .dc-w-dot {
        position: absolute;
        left: 68%;
        top: 50%;
        width: 12px;
        height: 12px;
        border-radius: 50%;
        background: #f2f7ff;
        border: 1.4px solid rgba(37, 99, 235, 0.55);
        transform: translate(-50%, -50%);
      }
      .dc-ui-bot {
        display: grid;
        grid-template-columns: 1fr 1fr 98px;
        gap: 11px;
        align-items: stretch;
      }
      .dc-stat {
        padding: 9px 12px;
        border-radius: 12px;
        background: #f8fafc;
        border: 1px solid #eef2f7;
        display: flex;
        flex-direction: column;
        gap: 3px;
      }
      .dc-stat .k { font-size: 8px; font-weight: 700; letter-spacing: 0.06em; color: #94a3b8; }
      .dc-stat .v { font-size: 12.5px; font-weight: 700; color: #0f172a; }
      .dc-cta {
        border-radius: 12px;
        background: linear-gradient(180deg, #327fff 0%, var(--accent) 100%);
        color: #ffffff;
        font-size: 12px;
        font-weight: 700;
        display: grid;
        place-items: center;
        box-shadow: 0 7px 18px rgba(37, 99, 235, 0.3);
      }
      .dc-w-stat {
        padding: 9px 11px;
        border-radius: 12px;
        border: 1px solid rgba(37, 99, 235, 0.34);
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .dc-w-stat i { display: block; width: 42%; height: 4.5px; border-radius: 99px; background: rgba(37, 99, 235, 0.22); }
      .dc-w-stat b { display: block; width: 68%; height: 7px; border-radius: 99px; border: 1px solid rgba(37, 99, 235, 0.3); }
      .dc-w-cta {
        border-radius: 12px;
        border: 1.2px solid rgba(37, 99, 235, 0.45);
        background: rgba(37, 99, 235, 0.08);
      }
      .dc-bar {
        position: absolute;
        top: 0;
        bottom: 0;
        width: 1.5px;
        background: var(--accent);
        box-shadow: 0 0 14px rgba(37, 99, 235, 0.42);
        pointer-events: none;
        transform: translateX(-0.75px);
        z-index: 4;
      }
      .dc-knob {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 34px;
        height: 34px;
        border-radius: 50%;
        background: #ffffff;
        border: 1.6px solid rgba(37, 99, 235, 0.38);
        color: var(--accent);
        display: grid;
        place-items: center;
        box-shadow: 0 8px 22px rgba(15, 23, 42, 0.16);
      }
    `,
    js: `
      const frame = document.getElementById('dc-frame');
      const wire = document.getElementById('dc-wire');
      const bar = document.getElementById('dc-bar');
      const idle = FORMA.createIdleController(frame, 2400);

      const spSplit = new FORMA.Spring(0.28, { stiffness: 180, damping: 22 });

      function move(e) {
        const r = frame.getBoundingClientRect();
        spSplit.set(FORMA.clamp((e.clientX - r.left) / r.width, 0.08, 0.92));
      }
      frame.addEventListener('pointerdown', (e) => { idle.markInput(); frame.setPointerCapture(e.pointerId); move(e); });
      frame.addEventListener('pointermove', (e) => { idle.markInput(); move(e); });

      FORMA.onUpdate(({ reason, params }) => {
        if (reason === 'params' || reason === 'reset') {
          spSplit.set(FORMA.clamp((Number(params.split) || 48) / 100, 0.08, 0.92));
        }
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          spSplit.set(0.5 + Math.sin(elapsed * 0.92 - 1.1) * 0.33);
        }
        const s = FORMA.clamp(spSplit.step(dt), 0.06, 0.94);
        const pct = (s * 100).toFixed(2);
        const rightClip = ((1 - s) * 100).toFixed(2);
        wire.style.clipPath = 'inset(0 ' + rightClip + '% 0 0)';
        bar.style.left = pct + '%';
      });
    `,
  },

  // =========================================================================
  // 216. motion-axis-lock-pills
  // =========================================================================
  {
    slug: 'motion-axis-lock-pills',
    section: 'motion',
    group: 'creative-media',
    titleZh: 'XYZ 三轴约束开关胶囊',
    titleEn: 'XYZ Axis Constraint Pills',
    summaryZh: '极简洁白 3D 三轴约束组件，底部 X/Y/Z 锁轴胶囊联动上方等轴测坐标系高亮蓝轴与滑动约束环。',
    summaryEn: 'Clean light 3D triad gizmo paired with a floating X/Y/Z axis-lock pill bar highlighting the constrained axis and sliding collar.',
    tags: ['设计工具', '3D 动效'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'light',
    params: [
      { key: 'rotSpeed', labelZh: '约束环速率', labelEn: 'Collar Speed', type: 'range', defaultValue: 1, min: 0.2, max: 2, step: 0.1 },
      { key: 'showPlane', labelZh: '底座投影环', labelEn: 'Base Ring', type: 'toggle', defaultValue: true },
    ],
    html: `
      <div class="ax-scene" id="ax-card">
        <canvas id="ax-cv" width="260" height="176"></canvas>
        <div class="ax-bar">
          <span class="ax-lock-badge" aria-hidden="true">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M17 10V7a5 5 0 0 0-10 0v3H5.5A1.5 1.5 0 0 0 4 11.5v8A2.5 2.5 0 0 0 6.5 22h11a2.5 2.5 0 0 0 2.5-2.5v-8A1.5 1.5 0 0 0 18.5 10H17Zm-8-3a3 3 0 0 1 6 0v3H9V7Z"/></svg>
          </span>
          <button class="ax-pill on" data-a="x" type="button"><span>X</span><svg class="ax-mini-lk" width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><path d="M17 10V7a5 5 0 0 0-10 0v3H5v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V10h-2Zm-8-3a3 3 0 0 1 6 0v3H9V7Z"/></svg></button>
          <button class="ax-pill" data-a="y" type="button"><span>Y</span><svg class="ax-mini-lk" width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><path d="M17 10V7a5 5 0 0 0-10 0v3H5v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V10h-2Zm-8-3a3 3 0 0 1 6 0v3H9V7Z"/></svg></button>
          <button class="ax-pill" data-a="z" type="button"><span>Z</span><svg class="ax-mini-lk" width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><path d="M17 10V7a5 5 0 0 0-10 0v3H5v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V10h-2Zm-8-3a3 3 0 0 1 6 0v3H9V7Z"/></svg></button>
        </div>
      </div>
    `,
    css: `
      .ax-scene {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 16px;
        user-select: none;
      }
      #ax-cv {
        width: 260px;
        height: 176px;
        display: block;
        cursor: pointer;
      }
      .ax-bar {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 7px 10px;
        border-radius: 99px;
        background: var(--card-bg);
        border: 1px solid rgba(15, 23, 42, 0.08);
        box-shadow: 0 14px 34px rgba(15, 23, 42, 0.09), 0 2px 6px rgba(15, 23, 42, 0.04);
      }
      [data-theme="dark"] .ax-bar {
        border-color: rgba(255, 255, 255, 0.12);
        box-shadow: 0 16px 38px rgba(0, 0, 0, 0.5);
      }
      .ax-lock-badge {
        width: 32px;
        height: 32px;
        border-radius: 50%;
        background: rgba(37, 99, 235, 0.1);
        color: #2563eb;
        display: grid;
        place-items: center;
        margin-right: 2px;
      }
      .ax-pill {
        height: 34px;
        min-width: 60px;
        padding: 0 14px;
        border-radius: 99px;
        border: 1.25px solid rgba(15, 23, 42, 0.08);
        background: var(--card-surface);
        color: var(--ink-2);
        font-size: 12.5px;
        font-weight: 700;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 5px;
        cursor: pointer;
        transition: all 180ms ease;
      }
      .ax-pill:hover { border-color: rgba(37, 99, 235, 0.35); color: var(--ink); }
      .ax-mini-lk { display: none; }
      .ax-pill.on {
        color: #2563eb;
        border-color: #2563eb;
        background: rgba(37, 99, 235, 0.09);
        box-shadow: 0 3px 12px rgba(37, 99, 235, 0.18);
      }
      .ax-pill.on .ax-mini-lk { display: block; }
    `,
    js: `
      const card = document.getElementById('ax-card');
      const cv = document.getElementById('ax-cv');
      const ctx = cv.getContext('2d');
      const pills = Array.from(stage.querySelectorAll('.ax-pill'));
      const idle = FORMA.createIdleController(card, 2600);

      const W = 260, H = 176;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.scale(dpr, dpr);

      const order = ['x', 'y', 'z'];
      let locked = 'x';
      const spYaw = new FORMA.Spring(0, { stiffness: 120, damping: 18 });

      function setLocked(axis) {
        locked = axis;
        pills.forEach((p) => p.classList.toggle('on', p.dataset.a === axis));
      }
      pills.forEach((p) => p.addEventListener('click', () => { idle.markInput(); setLocked(p.dataset.a); }));
      cv.addEventListener('click', () => {
        idle.markInput();
        setLocked(order[(order.indexOf(locked) + 1) % order.length]);
      });
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
        spYaw.set(nx * 0.42);
      });
      card.addEventListener('pointerleave', () => { spYaw.set(0); });

      const ox = W / 2, oy = H * 0.65;
      const base3D = {
        x: [1, 0, 0],
        y: [0, 1, 0],
        z: [0, 0, 1],
      };

      function proj3D(vx, vy, vz, yaw) {
        const cy = Math.cos(yaw), sy = Math.sin(yaw);
        const rx = vx * cy + vz * sy;
        const rz = -vx * sy + vz * cy;
        // Isometric-style projection
        const px = (rx * 0.866 - rz * 0.866) * 76;
        const py = (-vy * 0.94 + rx * 0.36 + rz * 0.36) * 76;
        return [px, py];
      }

      let lastFlip = 0;
      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          if (elapsed - lastFlip > 1.05) {
            lastFlip = elapsed;
            setLocked(order[(order.indexOf(locked) + 1) % order.length]);
          }
          spYaw.set(Math.sin(elapsed * 0.9) * 0.24);
        }

        const yaw = spYaw.step(dt);
        const dark = FORMA.theme === 'dark';
        const spd = Number(FORMA.params.rotSpeed) || 1;
        ctx.clearRect(0, 0, W, H);

        // Soft floor ground ellipse
        if (FORMA.params.showPlane !== false) {
          const g = ctx.createRadialGradient(ox, oy + 8, 6, ox, oy + 8, 82);
          g.addColorStop(0, dark ? 'rgba(56,189,248,0.16)' : 'rgba(37,99,235,0.1)');
          g.addColorStop(1, 'rgba(37,99,235,0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.ellipse(ox, oy + 8, 82, 28, 0, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.11)' : 'rgba(15,23,42,0.08)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.ellipse(ox, oy + 5, 62, 22, 0, 0, Math.PI * 2);
          ctx.stroke();
        }

        const keys = ['x', 'y', 'z'].sort((a, b) => (a === locked ? 1 : b === locked ? -1 : 0));
        keys.forEach((k) => {
          const on = k === locked;
          const b3 = base3D[k];
          const [dx, dy] = proj3D(b3[0], b3[1], b3[2], yaw);
          const ex = ox + dx, ey = oy + dy;

          // Axis stem
          ctx.strokeStyle = on ? '#2563eb' : (dark ? 'rgba(148,163,184,0.36)' : 'rgba(148,163,184,0.55)');
          ctx.lineWidth = on ? 2.8 : 1.5;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(ox, oy);
          ctx.lineTo(ex, ey);
          ctx.stroke();

          // Sliding constraint collar ring on active axis
          if (on) {
            const frac = 0.5 + Math.sin(elapsed * 2.8 * spd) * 0.24;
            const cx = ox + dx * frac, cy = oy + dy * frac;
            const ang = Math.atan2(dy, dx);
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(ang);
            ctx.strokeStyle = '#38bdf8';
            ctx.fillStyle = 'rgba(56,189,248,0.22)';
            ctx.lineWidth = 1.9;
            ctx.beginPath();
            ctx.ellipse(0, 0, 4.4, 11.2, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            ctx.restore();
          }

          // Tip letter sphere
          const r = on ? 13.5 : 10;
          if (on) {
            const aura = ctx.createRadialGradient(ex, ey, 4, ex, ey, 26);
            aura.addColorStop(0, 'rgba(37,99,235,0.4)');
            aura.addColorStop(1, 'rgba(37,99,235,0)');
            ctx.fillStyle = aura;
            ctx.beginPath(); ctx.arc(ex, ey, 26, 0, Math.PI * 2); ctx.fill();
          }
          ctx.fillStyle = on ? '#2563eb' : (dark ? '#1e293b' : '#ffffff');
          ctx.beginPath();
          ctx.arc(ex, ey, r, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = on ? '#60a5fa' : (dark ? 'rgba(255,255,255,0.16)' : 'rgba(15,23,42,0.15)');
          ctx.lineWidth = 1.3;
          ctx.stroke();

          ctx.fillStyle = on ? '#ffffff' : (dark ? '#94a3b8' : '#64748b');
          ctx.font = '700 ' + (on ? '11.5px' : '9.5px') + ' ui-monospace, SFMono-Regular, monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(k.toUpperCase(), ex, ey + 0.5);
        });

        // Origin node
        ctx.fillStyle = dark ? '#0f172a' : '#ffffff';
        ctx.beginPath(); ctx.arc(ox, oy, 4.8, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#2563eb';
        ctx.lineWidth = 1.8;
        ctx.stroke();
      });
    `,
  },

  // =========================================================================
  // 217. motion-snap-angle-wheel
  // =========================================================================
  {
    slug: 'motion-snap-angle-wheel',
    section: 'motion',
    group: 'creative-media',
    titleZh: '15° 角度增量吸附环',
    titleEn: '15° Snap Protractor Wheel',
    summaryZh: '极简白底精密量角吸附圆盘，指针顺时针卡入 15° 刻度并展开冰蓝扇形夹角与居中角度胶囊。',
    summaryEn: 'Minimalist white precision protractor wheel magnetically snapping every 15° with a translucent blue angle wedge and center degree pill.',
    tags: ['设计工具', '微交互'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'light',
    params: [
      {
        key: 'snapStep', labelZh: '吸附增量', labelEn: 'Snap Step', type: 'select', defaultValue: '15',
        options: [
          { value: '15', labelZh: '15°', labelEn: '15°' },
          { value: '30', labelZh: '30°', labelEn: '30°' },
          { value: '45', labelZh: '45°', labelEn: '45°' },
        ],
      },
      { key: 'accent', labelZh: '扇区主色', labelEn: 'Accent', type: 'color', defaultValue: '#2563eb' },
      { key: 'magnetic', labelZh: '启用磁吸', labelEn: 'Magnetic Snap', type: 'toggle', defaultValue: true },
    ],
    html: `
      <div class="aw-wrap" id="aw-wrap">
        <canvas id="aw-cv" width="264" height="264"></canvas>
        <div class="aw-pill mono" id="aw-deg">15°</div>
      </div>
    `,
    css: `
      .aw-wrap {
        position: relative;
        width: 264px;
        height: 264px;
        border-radius: 50%;
        background: radial-gradient(circle at 50% 42%, #ffffff 0%, #f8fafc 78%, #f1f5f9 100%);
        border: 1px solid rgba(15, 23, 42, 0.08);
        box-shadow: 0 22px 54px rgba(15, 23, 42, 0.09), inset 0 1px 0 #ffffff;
        cursor: grab;
        touch-action: none;
        display: grid;
        place-items: center;
        user-select: none;
      }
      .aw-wrap:active { cursor: grabbing; }
      [data-theme="dark"] .aw-wrap {
        background: radial-gradient(circle at 50% 42%, #151d2c 0%, #0d131f 78%, #090d16 100%);
        border-color: rgba(255, 255, 255, 0.12);
        box-shadow: 0 24px 56px rgba(0, 0, 0, 0.58);
      }
      #aw-cv { position: absolute; inset: 0; width: 100%; height: 100%; }
      .aw-pill {
        position: relative;
        z-index: 2;
        min-width: 58px;
        height: 30px;
        padding: 0 12px;
        border-radius: 99px;
        background: var(--card-bg);
        border: 1.3px solid rgba(37, 99, 235, 0.25);
        box-shadow: 0 4px 14px rgba(15, 23, 42, 0.08);
        display: grid;
        place-items: center;
        font-size: 13px;
        font-weight: 700;
        color: var(--ink);
        pointer-events: none;
        font-variant-numeric: tabular-nums;
        transition: border-color 140ms ease, box-shadow 140ms ease;
      }
      .aw-pill.snapped {
        border-color: var(--accent);
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 14%, transparent), 0 4px 14px rgba(37, 99, 235, 0.16);
      }
    `,
    js: `
      const wrap = document.getElementById('aw-wrap');
      const cv = document.getElementById('aw-cv');
      const ctx = cv.getContext('2d');
      const degEl = document.getElementById('aw-deg');
      const idle = FORMA.createIdleController(wrap, 2400);

      const S = 264, C = S / 2;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = S * dpr; cv.height = S * dpr;
      ctx.scale(dpr, dpr);

      const spDeg = new FORMA.Spring(15, { stiffness: 220, damping: 20 });

      function setFromPtr(e) {
        const r = wrap.getBoundingClientRect();
        let d = Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180 / Math.PI + 90;
        d = ((d % 360) + 360) % 360;
        const step = Number(FORMA.params.snapStep) || 15;
        if (FORMA.params.magnetic !== false) d = Math.round(d / step) * step;
        let curMod = ((spDeg.target % 360) + 360) % 360;
        let diff = d - curMod;
        if (diff > 180) diff -= 360;
        if (diff < -180) diff += 360;
        spDeg.set(spDeg.target + diff);
      }
      wrap.addEventListener('pointerdown', (e) => { idle.markInput(); wrap.setPointerCapture(e.pointerId); setFromPtr(e); });
      wrap.addEventListener('pointermove', (e) => { idle.markInput(); setFromPtr(e); });

      let lastTick = 0;
      FORMA.createLoop(({ dt, elapsed }) => {
        const step = Number(FORMA.params.snapStep) || 15;
        if (idle.idle && elapsed - lastTick > 0.72) {
          lastTick = elapsed;
          spDeg.set(spDeg.target + step);
        }
        const deg = spDeg.step(dt);
        const norm = ((Math.round(deg) % 360) + 360) % 360;
        const rad = (deg - 90) * Math.PI / 180;
        const accent = String(FORMA.params.accent || '#2563eb');
        const dark = FORMA.theme === 'dark';

        ctx.clearRect(0, 0, S, S);

        // Inner subtle guide ring
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.07)';
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.arc(C, C, 96, 0, Math.PI * 2); ctx.stroke();

        // Protractor ticks (every 15 deg, stronger at cardinals)
        for (let a = 0; a < 360; a += 15) {
          const isCard = a % 90 === 0;
          const isStep = a % step === 0;
          const ar = (a - 90) * Math.PI / 180;
          const r0 = isCard ? 104 : 110;
          const r1 = 120;
          ctx.strokeStyle = isCard
            ? (dark ? 'rgba(255,255,255,0.52)' : 'rgba(15,23,42,0.46)')
            : (isStep ? (dark ? 'rgba(255,255,255,0.22)' : 'rgba(15,23,42,0.18)') : 'rgba(148,163,184,0.15)');
          ctx.lineWidth = isCard ? 2 : 1.15;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(C + Math.cos(ar) * r0, C + Math.sin(ar) * r0);
          ctx.lineTo(C + Math.cos(ar) * r1, C + Math.sin(ar) * r1);
          ctx.stroke();
        }

        // Translucent blue pie sector from 0 deg (12 o'clock) to current angle
        const sweepRad = (norm === 0 ? 0.001 : norm) * Math.PI / 180;
        const wedgeG = ctx.createRadialGradient(C, C, 10, C, C, 96);
        wedgeG.addColorStop(0, dark ? 'rgba(56,189,248,0.08)' : 'rgba(37,99,235,0.06)');
        wedgeG.addColorStop(1, dark ? 'rgba(56,189,248,0.28)' : 'rgba(37,99,235,0.2)');
        ctx.fillStyle = wedgeG;
        ctx.beginPath();
        ctx.moveTo(C, C);
        ctx.arc(C, C, 96, -Math.PI / 2, -Math.PI / 2 + sweepRad);
        ctx.closePath();
        ctx.fill();

        // 12 o'clock zero reference spoke
        ctx.strokeStyle = accent;
        ctx.globalAlpha = 0.45;
        ctx.lineWidth = 1.3;
        ctx.beginPath(); ctx.moveTo(C, C); ctx.lineTo(C, C - 96); ctx.stroke();
        ctx.globalAlpha = 1;

        // Active outer arc
        ctx.strokeStyle = accent;
        ctx.lineWidth = 2.4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(C, C, 96, -Math.PI / 2, -Math.PI / 2 + sweepRad);
        ctx.stroke();

        // Active radial arm
        const hx = C + Math.cos(rad) * 96;
        const hy = C + Math.sin(rad) * 96;
        ctx.strokeStyle = accent;
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(C, C); ctx.lineTo(hx, hy); ctx.stroke();

        // Crisp white-filled blue-ringed rim handle with inner blue dot
        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.arc(hx, hy, 6.5, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = accent;
        ctx.lineWidth = 2.2;
        ctx.stroke();
        ctx.fillStyle = accent;
        ctx.beginPath(); ctx.arc(hx, hy, 2.1, 0, Math.PI * 2); ctx.fill();

        const isDetent = norm % step === 0;
        degEl.classList.toggle('snapped', isDetent && FORMA.params.magnetic !== false);
        degEl.textContent = norm + '°';
      });
    `,
  },

  // =========================================================================
  // 218. motion-camera-bookmark-bar
  // =========================================================================
  {
    slug: 'motion-camera-bookmark-bar',
    section: 'motion',
    group: 'creative-media',
    titleZh: '机位预设平滑切换条',
    titleEn: 'Camera Preset Bar',
    summaryZh: '悬浮暗黑光学玻璃机位胶囊条（Cam 01 / Cam 02 / Cam 03 / Orbit），发光蓝玻璃选中囊弹性滑行切换。',
    summaryEn: 'Floating dark glass camera bookmark pill bar (Cam 01–03 & Orbit) with a luminous sliding blue glass active capsule.',
    tags: ['设计工具', '3D 动效'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'dark',
    params: [
      {
        key: 'preset', labelZh: '机位预设', labelEn: 'Camera Preset', type: 'select', defaultValue: 'cam1',
        options: [
          { value: 'cam1', labelZh: 'Cam 01', labelEn: 'Cam 01' },
          { value: 'cam2', labelZh: 'Cam 02', labelEn: 'Cam 02' },
          { value: 'cam3', labelZh: 'Cam 03', labelEn: 'Cam 03' },
          { value: 'orbit', labelZh: 'Orbit', labelEn: 'Orbit' },
        ],
      },
      { key: 'accent', labelZh: '光晕色', labelEn: 'Glow Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="cb-bar" id="cb-card">
        <div class="cb-glow" id="cb-glow"></div>
        <div class="cb-thumb" id="cb-thumb"></div>
        <button class="cb-btn active" data-p="cam1" type="button">
          <svg width="17" height="17" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="8" cy="8" r="5.5"/><circle cx="8" cy="8" r="2"/></svg>
          <span>Cam 01</span>
        </button>
        <button class="cb-btn" data-p="cam2" type="button">
          <svg width="17" height="17" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="8" cy="8" r="5.2"/><path d="M8 2.8V5M8 11v2.2M2.8 8H5M11 8h2.2"/><circle cx="8" cy="8" r="1.4" fill="currentColor"/></svg>
          <span>Cam 02</span>
        </button>
        <button class="cb-btn" data-p="cam3" type="button">
          <svg width="17" height="17" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><path d="M3 5.5V3h2.5M10.5 3H13v2.5M13 10.5V13h-2.5M5.5 13H3v-2.5"/><circle cx="8" cy="8" r="1.6"/></svg>
          <span>Cam 03</span>
        </button>
        <button class="cb-btn" data-p="orbit" type="button">
          <svg width="17" height="17" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="8" cy="8" r="2.2"/><ellipse cx="8" cy="8" rx="6.2" ry="2.6" transform="rotate(-24 8 8)"/></svg>
          <span>Orbit</span>
        </button>
      </div>
    `,
    css: `
      .cb-bar {
        position: relative;
        display: grid;
        grid-template-columns: repeat(4, 102px);
        padding: 6px;
        border-radius: 99px;
        background: linear-gradient(180deg, rgba(16, 24, 38, 0.94) 0%, rgba(9, 14, 23, 0.96) 100%);
        border: 1px solid rgba(148, 197, 255, 0.16);
        box-shadow: 0 26px 64px rgba(0, 0, 0, 0.74), inset 0 1px 0 rgba(255, 255, 255, 0.08);
        user-select: none;
        overflow: visible;
      }
      .cb-glow {
        position: absolute;
        top: 50%;
        left: 57px;
        width: 170px;
        height: 118px;
        border-radius: 50%;
        transform: translate(-50%, -50%);
        background: radial-gradient(circle, color-mix(in srgb, var(--accent) 56%, transparent), transparent 72%);
        filter: blur(22px);
        pointer-events: none;
      }
      .cb-thumb {
        position: absolute;
        left: 6px;
        top: 6px;
        width: 102px;
        height: 54px;
        border-radius: 99px;
        background: linear-gradient(180deg, rgba(56, 152, 248, 0.44) 0%, rgba(29, 78, 216, 0.5) 100%);
        border: 1px solid color-mix(in srgb, var(--accent) 76%, #ffffff);
        box-shadow:
          0 0 24px color-mix(in srgb, var(--accent) 52%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.5);
        pointer-events: none;
      }
      .cb-btn {
        position: relative;
        z-index: 2;
        height: 54px;
        border: none;
        border-radius: 99px;
        background: transparent;
        color: rgba(148, 163, 184, 0.64);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 4px;
        cursor: pointer;
        transition: color 180ms ease, background-color 160ms ease;
      }
      .cb-btn:not(.active):hover {
        color: rgba(226, 232, 240, 0.92);
        background: rgba(148, 197, 255, 0.08);
      }
      .cb-btn span {
        font-size: 10.5px;
        font-weight: 700;
        letter-spacing: 0.03em;
      }
      .cb-btn.active { color: #f8fafc; }
    `,
    js: `
      const card = document.getElementById('cb-card');
      const thumb = document.getElementById('cb-thumb');
      const glow = document.getElementById('cb-glow');
      const btns = Array.from(stage.querySelectorAll('.cb-btn'));
      const idle = FORMA.createIdleController(card, 2400);

      const order = ['cam1', 'cam2', 'cam3', 'orbit'];
      let curIdx = Math.max(0, order.indexOf(String(FORMA.params.preset || 'cam1')));
      const spX = new FORMA.Spring(curIdx * 102, { stiffness: 260, damping: 22 });

      function setIdx(idx) {
        curIdx = ((idx % order.length) + order.length) % order.length;
        spX.set(curIdx * 102);
        btns.forEach((b, i) => b.classList.toggle('active', i === curIdx));
      }
      setIdx(curIdx);

      btns.forEach((b, i) => {
        b.addEventListener('click', () => {
          idle.markInput();
          setIdx(i === curIdx ? i + 1 : i);
        });
      });
      FORMA.onUpdate(({ reason, params }) => {
        if (reason === 'params' || reason === 'reset') {
          const idx = order.indexOf(String(params.preset || 'cam1'));
          if (idx >= 0) setIdx(idx);
        }
      });

      let last = 0;
      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle && elapsed - last > 1.05) {
          last = elapsed;
          setIdx((curIdx + 1) % order.length);
        }
        const x = spX.step(dt);
        thumb.style.transform = 'translateX(' + x.toFixed(1) + 'px)';
        glow.style.left = (6 + 51 + x).toFixed(1) + 'px';
      });
    `,
  },

  // =========================================================================
  // 219. motion-camera-ortho-cube
  // =========================================================================
  {
    slug: 'motion-camera-ortho-cube',
    section: 'motion',
    group: 'creative-media',
    titleZh: '3D 视口正交视角方块',
    titleEn: '3D Ortho ViewCube',
    summaryZh: '悬浮极简白瓷 CAD 正交导航立方体，配外围精密指南环与三轴虚线标杆，支持拖拽与点击面弹性旋正。',
    summaryEn: 'Floating architectural white 3D Ortho ViewCube framed by a precision compass halo and axis stems with spring-snap faces.',
    tags: ['设计工具', '3D 动效'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'light',
    params: [
      { key: 'perspective', labelZh: '透视景深', labelEn: 'Perspective', type: 'range', defaultValue: 640, min: 320, max: 1100, step: 20, unit: 'px' },
      { key: 'accent', labelZh: '高亮线框色', labelEn: 'Active Edge', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
      <div class="vc-wrap" id="vc-wrap">
        <canvas id="vc-cv" width="284" height="284"></canvas>
      </div>
    `,
    css: `
      .vc-wrap {
        position: relative;
        width: 284px;
        height: 284px;
        display: grid;
        place-items: center;
        cursor: grab;
        touch-action: none;
        user-select: none;
      }
      .vc-wrap:active { cursor: grabbing; }
      #vc-cv { width: 284px; height: 284px; display: block; }
    `,
    js: `
      const wrap = document.getElementById('vc-wrap');
      const cv = document.getElementById('vc-cv');
      const ctx = cv.getContext('2d');
      const idle = FORMA.createIdleController(wrap, 2400);

      const S = 284, C = S / 2;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = S * dpr; cv.height = S * dpr;
      ctx.scale(dpr, dpr);

      const views = [
        [6, -16, 'FRONT'],
        [32, -38, 'FRONT'],
        [68, -28, 'TOP'],
        [88, -22, 'TOP'],
        [0, -90, 'RIGHT'],
      ];
      let vIdx = 0;

      const spPitch = new FORMA.Spring(views[0][0], { stiffness: 150, damping: 19 });
      const spYaw = new FORMA.Spring(views[0][1], { stiffness: 150, damping: 19 });
      const spHovYaw = new FORMA.Spring(0, { stiffness: 140, damping: 18 });
      const spHovPitch = new FORMA.Spring(0, { stiffness: 140, damping: 18 });

      function setViewIdx(i) {
        vIdx = i % views.length;
        spPitch.set(views[vIdx][0]);
        spYaw.set(views[vIdx][1]);
      }

      let drag = null, moved = false;
      wrap.addEventListener('pointerdown', (e) => {
        idle.markInput();
        moved = false;
        drag = [e.clientX, e.clientY, spYaw.target, spPitch.target];
        wrap.setPointerCapture(e.pointerId);
      });
      wrap.addEventListener('pointermove', (e) => {
        if (drag) {
          const dx = e.clientX - drag[0], dy = e.clientY - drag[1];
          if (Math.hypot(dx, dy) > 4) moved = true;
          idle.markInput();
          spYaw.set(drag[2] + dx * 0.65);
          spPitch.set(FORMA.clamp(drag[3] - dy * 0.65, -92, 92));
        } else {
          const r = wrap.getBoundingClientRect();
          const nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
          const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
          spHovYaw.set(nx * 14);
          spHovPitch.set(-ny * 12);
        }
      });
      wrap.addEventListener('pointerleave', () => {
        spHovYaw.set(0);
        spHovPitch.set(0);
      });
      window.addEventListener('pointerup', () => {
        if (drag && !moved) setViewIdx(vIdx + 1);
        drag = null;
      });

      const verts = [
        [-1,-1, 1],[ 1,-1, 1],[ 1, 1, 1],[-1, 1, 1],
        [-1,-1,-1],[ 1,-1,-1],[ 1, 1,-1],[-1, 1,-1],
      ];
      const faces = [
        { name: 'FRONT', idx: [0, 1, 2, 3], n: [ 0,  0,  1] },
        { name: 'BACK',  idx: [5, 4, 7, 6], n: [ 0,  0, -1] },
        { name: 'RIGHT', idx: [1, 5, 6, 2], n: [ 1,  0,  0] },
        { name: 'LEFT',  idx: [4, 0, 3, 7], n: [-1,  0,  0] },
        { name: 'TOP',   idx: [3, 2, 6, 7], n: [ 0,  1,  0] },
        { name: 'BTM',   idx: [4, 5, 1, 0], n: [ 0, -1,  0] },
      ];

      function rotPt(x, y, z, yawRad, pitchRad) {
        const cy = Math.cos(yawRad), sy = Math.sin(yawRad);
        const cp = Math.cos(pitchRad), sp = Math.sin(pitchRad);
        const x1 = x * cy + z * sy;
        const z1 = -x * sy + z * cy;
        const y2 = y * cp - z1 * sp;
        const z2 = y * sp + z1 * cp;
        return [x1, y2, z2];
      }

      let last = 0;
      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle && elapsed - last > 0.92) {
          last = elapsed;
          setViewIdx(vIdx + 1);
        }

        const pitch = (spPitch.step(dt) + spHovPitch.step(dt)) * Math.PI / 180;
        const yaw = (spYaw.step(dt) + spHovYaw.step(dt)) * Math.PI / 180;
        const persp = Number(FORMA.params.perspective) || 640;
        const accent = String(FORMA.params.accent || '#2563eb');
        const dark = FORMA.theme === 'dark';

        ctx.clearRect(0, 0, S, S);

        // Soft floor shadow
        const sh = ctx.createRadialGradient(C, C + 78, 5, C, C + 78, 72);
        sh.addColorStop(0, dark ? 'rgba(0,0,0,0.45)' : 'rgba(15,23,42,0.09)');
        sh.addColorStop(1, 'rgba(15,23,42,0)');
        ctx.fillStyle = sh;
        ctx.beginPath(); ctx.ellipse(C, C + 78, 72, 18, 0, 0, Math.PI * 2); ctx.fill();

        // Outer delicate CAD compass halo ring + active blue arc
        ctx.strokeStyle = dark ? 'rgba(148,197,255,0.14)' : 'rgba(15,23,42,0.08)';
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.arc(C, C, 108, 0, Math.PI * 2); ctx.stroke();

        ctx.strokeStyle = accent;
        ctx.globalAlpha = 0.58;
        ctx.lineWidth = 1.8;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(C, C, 108, -Math.PI * 0.44, -Math.PI * 0.14);
        ctx.stroke();
        ctx.globalAlpha = 1;

        const R = 56;
        function proj(x, y, z) {
          const [rx, ry, rz] = rotPt(x, y, z, yaw, pitch);
          const f = persp / (persp - rz);
          return [C + rx * f, C - ry * f, rz];
        }

        // 3 protruding dashed axis stems with hollow ring tips
        const axes = [
          [118, 0, 0, 'X', false],
          [0, 118, 0, 'Y', false],
          [0, 0, 118, 'Z', true],
        ];
        const orig = proj(0, 0, 0);
        axes.forEach(([ax, ay, az, lbl, primary]) => {
          const tip = proj(ax, ay, az);
          ctx.save();
          ctx.strokeStyle = primary ? accent : (dark ? 'rgba(148,163,184,0.38)' : 'rgba(148,163,184,0.58)');
          ctx.lineWidth = primary ? 1.45 : 1.1;
          ctx.setLineDash([3, 3]);
          ctx.beginPath(); ctx.moveTo(orig[0], orig[1]); ctx.lineTo(tip[0], tip[1]); ctx.stroke();
          ctx.setLineDash([]);
          ctx.fillStyle = dark ? '#0f172a' : '#ffffff';
          ctx.beginPath(); ctx.arc(tip[0], tip[1], 6.4, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = primary ? accent : (dark ? 'rgba(148,163,184,0.58)' : 'rgba(148,163,184,0.76)');
          ctx.lineWidth = 1.4;
          ctx.stroke();
          ctx.restore();
        });

        // Project all 8 cube vertices
        const pVerts = verts.map(([x, y, z]) => proj(x * R, y * R, z * R));

        // Sort visible faces back-to-front by normal z
        const vis = faces.map((f) => {
          const rn = rotPt(f.n[0], f.n[1], f.n[2], yaw, pitch);
          const pts = f.idx.map((i) => pVerts[i]);
          const avgZ = pts.reduce((s, p) => s + p[2], 0) / 4;
          return { ...f, rn, pts, avgZ };
        }).filter((f) => f.rn[2] > -0.02).sort((a, b) => a.avgZ - b.avgZ);

        let topFace = vis[vis.length - 1];

        vis.forEach((f) => {
          const isMain = f === topFace;
          const pts = f.pts;
          ctx.beginPath();
          ctx.moveTo(pts[0][0], pts[0][1]);
          for (let i = 1; i < 4; i++) ctx.lineTo(pts[i][0], pts[i][1]);
          ctx.closePath();

          const shade = Math.round(244 + f.rn[1] * 8 + f.rn[2] * 4);
          ctx.fillStyle = dark
            ? (isMain ? 'rgba(30, 41, 59, 0.94)' : 'rgba(15, 23, 42, 0.9)')
            : (isMain ? 'rgba(255, 255, 255, 0.96)' : 'rgba(' + shade + ',' + (shade + 2) + ',255,0.94)');
          ctx.fill();

          ctx.strokeStyle = isMain ? accent : (dark ? 'rgba(148,197,255,0.28)' : 'rgba(148,163,184,0.55)');
          ctx.lineWidth = isMain ? 1.8 : 1.15;
          ctx.lineJoin = 'round';
          ctx.stroke();

          const cx = (pts[0][0] + pts[1][0] + pts[2][0] + pts[3][0]) / 4;
          const cy = (pts[0][1] + pts[1][1] + pts[2][1] + pts[3][1]) / 4;
          const ux = ((pts[1][0] - pts[0][0]) + (pts[2][0] - pts[3][0])) * 0.5 / (R * 2);
          const uy = ((pts[1][1] - pts[0][1]) + (pts[2][1] - pts[3][1])) * 0.5 / (R * 2);
          const vx = ((pts[0][0] - pts[3][0]) + (pts[1][0] - pts[2][0])) * 0.5 / (R * 2);
          const vy = ((pts[0][1] - pts[3][1]) + (pts[1][1] - pts[2][1])) * 0.5 / (R * 2);

          ctx.save();
          ctx.transform(ux, uy, vx, vy, cx, cy);
          const m = R * 0.72, tk = 8;
          ctx.strokeStyle = isMain ? 'rgba(37,99,235,0.34)' : 'rgba(148,163,184,0.32)';
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.moveTo(-m, -m + tk); ctx.lineTo(-m, -m); ctx.lineTo(-m + tk, -m);
          ctx.moveTo(m - tk, -m); ctx.lineTo(m, -m); ctx.lineTo(m, -m + tk);
          ctx.moveTo(-m, m - tk); ctx.lineTo(-m, m); ctx.lineTo(-m + tk, m);
          ctx.moveTo(m - tk, m); ctx.lineTo(m, m); ctx.lineTo(m, m - tk);
          ctx.stroke();

          ctx.fillStyle = isMain ? (f.name === 'FRONT' ? accent : (dark ? '#f8fafc' : '#0f172a')) : (dark ? '#94a3b8' : '#475569');
          ctx.font = '800 15px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(f.name, 0, 0);
          ctx.restore();
        });
      });
    `,
  },

  // =========================================================================
  // 220. motion-transform-gizmo-bar
  // =========================================================================
];
