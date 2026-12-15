import type { ComponentItem } from '../../engine/types';

const DATE_ADDED = '2026-12-16';

export const MOTION_GROUP_09: ComponentItem[] = [
  // =========================================================================
  // 195. motion-bezier-lab
  // =========================================================================
  {
    slug: 'motion-bezier-lab',
    section: 'motion',
    group: 'creative-media',
    titleZh: '贝塞尔曲线可视化缓动仪',
    titleEn: 'Bezier Easing Visualizer',
    summaryZh: '交互式三次贝塞尔曲线画板，支持双控制柄拖拽、实时速度点赛跑与数值读数。',
    summaryEn: 'Interactive cubic-bezier drafting graph with two draggable handles and a live racing easing dot.',
    tags: ['设计工具', '微交互'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '主强调色', labelEn: 'Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'cycleSec', labelZh: '循环周期', labelEn: 'Cycle (s)', type: 'range', defaultValue: 1.8, min: 0.8, max: 3.5, step: 0.1, unit: 's' },
      { key: 'showGrid', labelZh: '参考网格', labelEn: 'Draft Grid', type: 'toggle', defaultValue: true },
    ],
    html: `
      <div class="bz-card">
        <div class="bz-head">
          <span class="bz-title">BEZIER EASING</span>
          <span class="bz-readout mono" id="bz-val">0.22, 0.90, 0.36, 1.00</span>
        </div>
        <div class="bz-body">
          <canvas id="bz-cv" width="240" height="170"></canvas>
          <div class="bz-rail-wrap">
            <div class="bz-rail-label mono">OUT</div>
            <div class="bz-rail">
              <div class="bz-rail-dot" id="bz-rdot"></div>
            </div>
          </div>
        </div>
        <div class="bz-track">
          <div class="bz-track-bar">
            <div class="bz-track-fill" id="bz-fill"></div>
            <div class="bz-racer" id="bz-racer"></div>
          </div>
          <div class="bz-presets">
            <button class="bz-btn active" data-p="0.22,1,0.36,1">Expo</button>
            <button class="bz-btn" data-p="0.34,1.36,0.64,1">Back</button>
            <button class="bz-btn" data-p="0.65,0,0.35,1">InOut</button>
          </div>
        </div>
      </div>
    `,
    css: `
      .bz-card {
        width: 356px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        border-radius: 16px;
        padding: 12px 14px 13px;
        box-shadow: 0 12px 32px rgba(0,0,0,0.08);
      }
      [data-theme="dark"] .bz-card { box-shadow: 0 16px 40px rgba(0,0,0,0.45); }
      .bz-head {
        display: flex; align-items: center; justify-content: space-between;
        margin-bottom: 8px;
      }
      .bz-title { font-size: 10px; font-weight: 700; letter-spacing: 0.08em; color: var(--ink-3); }
      .bz-readout {
        font-size: 11px; color: var(--accent); background: var(--card-surface);
        padding: 3px 8px; border-radius: 6px; border: 1px solid var(--line);
      }
      .bz-body { display: flex; gap: 10px; align-items: stretch; }
      #bz-cv {
        width: 288px; height: 170px; border-radius: 10px;
        background: var(--card-surface); border: 1px solid var(--line);
        cursor: grab; touch-action: none; display: block;
      }
      #bz-cv:active { cursor: grabbing; }
      .bz-rail-wrap { display: flex; flex-direction: column; align-items: center; gap: 5px; width: 26px; }
      .bz-rail-label { font-size: 9px; color: var(--ink-3); }
      .bz-rail {
        flex: 1; width: 8px; border-radius: 99px; background: var(--card-surface);
        border: 1px solid var(--line); position: relative;
      }
      .bz-rail-dot {
        position: absolute; left: 50%; width: 14px; height: 14px; border-radius: 50%;
        background: var(--accent); border: 2px solid var(--card-bg);
        transform: translate(-50%, 50%); box-shadow: 0 2px 8px rgba(0,0,0,0.22);
      }
      .bz-track { margin-top: 10px; display: flex; align-items: center; gap: 10px; }
      .bz-track-bar {
        flex: 1; height: 8px; border-radius: 99px; background: var(--card-surface);
        border: 1px solid var(--line); position: relative;
      }
      .bz-track-fill {
        position: absolute; inset: 0 auto 0 0; border-radius: 99px;
        background: var(--accent); opacity: 0.25;
      }
      .bz-racer {
        position: absolute; top: 50%; width: 14px; height: 14px; border-radius: 50%;
        background: var(--accent); border: 2px solid var(--card-bg);
        transform: translate(-50%, -50%); box-shadow: 0 2px 8px rgba(0,0,0,0.25);
      }
      .bz-presets { display: flex; gap: 4px; }
      .bz-btn {
        border: 1px solid var(--line); background: var(--card-surface); color: var(--ink-2);
        font-size: 10px; font-weight: 600; padding: 4px 7px; border-radius: 7px; cursor: pointer;
        transition: all 160ms ease;
      }
      .bz-btn.active { background: var(--accent); color: #fff; border-color: transparent; }
    `,
    js: `
      const cv = document.getElementById('bz-cv');
      const ctx = cv.getContext('2d');
      const valEl = document.getElementById('bz-val');
      const rdot = document.getElementById('bz-rdot');
      const racer = document.getElementById('bz-racer');
      const fill = document.getElementById('bz-fill');
      const btns = Array.from(stage.querySelectorAll('.bz-btn'));
      const idle = FORMA.createIdleController(stage, 2800);

      const W = 288, H = 170;
      const PAD_X = 24, PAD_Y = 26;
      const GW = W - PAD_X * 2, GH = H - PAD_Y * 2;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.scale(dpr, dpr);

      const sp = {
        x1: new FORMA.Spring(0.22, { stiffness: 220, damping: 22 }),
        y1: new FORMA.Spring(0.95, { stiffness: 220, damping: 22 }),
        x2: new FORMA.Spring(0.36, { stiffness: 220, damping: 22 }),
        y2: new FORMA.Spring(1.0, { stiffness: 220, damping: 22 }),
      };

      const presets = [
        [0.22, 1.0, 0.36, 1.0],
        [0.34, 1.32, 0.64, 1.0],
        [0.65, 0.0, 0.35, 1.0],
      ];
      let presetIdx = 0;
      let dragging = 0;

      function toCanvas(nx, ny) { return [PAD_X + nx * GW, PAD_Y + (1 - ny) * GH]; }
      function fromCanvas(px, py) {
        return [
          FORMA.clamp((px - PAD_X) / GW, 0, 1),
          FORMA.clamp(1 - (py - PAD_Y) / GH, -0.35, 1.35)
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
          const xm = cubic(x1, x2, 1, mid);
          if (xm < x) lo = mid; else hi = mid;
        }
        return cubic(y1, y2, 1, (lo + hi) * 0.5);
      }

      function applyPreset(idx) {
        presetIdx = idx;
        const p = presets[idx];
        sp.x1.set(p[0]); sp.y1.set(p[1]); sp.x2.set(p[2]); sp.y2.set(p[3]);
        btns.forEach((b, i) => b.classList.toggle('active', i === idx));
      }

      btns.forEach((b, i) => b.addEventListener('click', () => {
        idle.markInput();
        applyPreset(i);
      }));

      cv.addEventListener('pointerdown', (e) => {
        idle.markInput();
        const r = cv.getBoundingClientRect();
        const px = e.clientX - r.left, py = e.clientY - r.top;
        const p1 = toCanvas(sp.x1.value, sp.y1.value);
        const p2 = toCanvas(sp.x2.value, sp.y2.value);
        const d1 = Math.hypot(px - p1[0], py - p1[1]);
        const d2 = Math.hypot(px - p2[0], py - p2[1]);
        dragging = d1 <= d2 ? 1 : 2;
        cv.setPointerCapture(e.pointerId);
        const norm = fromCanvas(px, py);
        if (dragging === 1) { sp.x1.set(norm[0]); sp.y1.set(norm[1]); }
        else { sp.x2.set(norm[0]); sp.y2.set(norm[1]); }
      });
      cv.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        idle.markInput();
        const r = cv.getBoundingClientRect();
        const norm = fromCanvas(e.clientX - r.left, e.clientY - r.top);
        if (dragging === 1) { sp.x1.set(norm[0]); sp.y1.set(norm[1]); }
        else { sp.x2.set(norm[0]); sp.y2.set(norm[1]); }
      });
      window.addEventListener('pointerup', () => { dragging = 0; });

      let lastCycle = 0;
      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle && elapsed - lastCycle > 3.2) {
          lastCycle = elapsed;
          applyPreset((presetIdx + 1) % presets.length);
        }
        const x1 = sp.x1.step(dt), y1 = sp.y1.step(dt);
        const x2 = sp.x2.step(dt), y2 = sp.y2.step(dt);

        const cycle = Number(FORMA.params.cycleSec) || 1.8;
        const t = (elapsed % cycle) / cycle;
        const eased = sampleBezier(x1, y1, x2, y2, t);
        const accent = String(FORMA.params.accent || '#007aff');
        const dark = FORMA.theme === 'dark';

        ctx.clearRect(0, 0, W, H);
        if (FORMA.params.showGrid !== false) {
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)';
          ctx.lineWidth = 1;
          for (let i = 0; i <= 4; i++) {
            const gx = PAD_X + (GW * i) / 4;
            const gy = PAD_Y + (GH * i) / 4;
            ctx.beginPath(); ctx.moveTo(gx, PAD_Y); ctx.lineTo(gx, PAD_Y + GH); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(PAD_X, gy); ctx.lineTo(PAD_X + GW, gy); ctx.stroke();
          }
        }

        const p0 = toCanvas(0, 0), p1 = toCanvas(x1, y1), p2 = toCanvas(x2, y2), p3 = toCanvas(1, 1);

        // Diagonal reference
        ctx.setLineDash([3, 3]);
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.14)' : 'rgba(0,0,0,0.12)';
        ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p3[0], p3[1]); ctx.stroke();
        ctx.setLineDash([]);

        // Tangent arms
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.34)' : 'rgba(0,0,0,0.28)';
        ctx.lineWidth = 1.25;
        ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(p3[0], p3[1]); ctx.lineTo(p2[0], p2[1]); ctx.stroke();

        // Bezier curve
        ctx.strokeStyle = accent;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(p0[0], p0[1]);
        ctx.bezierCurveTo(p1[0], p1[1], p2[0], p2[1], p3[0], p3[1]);
        ctx.stroke();

        // Racing dot on curve
        const rp = toCanvas(t, eased);
        ctx.fillStyle = accent;
        ctx.beginPath(); ctx.arc(rp[0], rp[1], 5.5, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = dark ? '#141416' : '#ffffff';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Control handles
        [p1, p2].forEach((pt, idx) => {
          ctx.fillStyle = idx === 0 ? '#ff2d55' : '#ff9500';
          ctx.beginPath(); ctx.arc(pt[0], pt[1], dragging === idx + 1 ? 7 : 5.5, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 1.8;
          ctx.stroke();
        });

        valEl.textContent = x1.toFixed(2) + ', ' + y1.toFixed(2) + ', ' + x2.toFixed(2) + ', ' + y2.toFixed(2);
        const clampedOut = FORMA.clamp(eased, -0.1, 1.1);
        rdot.style.bottom = (FORMA.clamp(clampedOut, 0, 1) * 100) + '%';
        racer.style.left = (FORMA.clamp(clampedOut, 0, 1) * 100) + '%';
        fill.style.width = (FORMA.clamp(clampedOut, 0, 1) * 100) + '%';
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
    summaryZh: '高质感径向光学色相色度球盘，带玻璃准星平滑滑行与实时 HEX/HSL 数值读数。',
    summaryEn: 'Smooth radial hue/chroma optical sphere with gliding glass reticle and live HEX/HSL telemetry.',
    tags: ['设计工具', '光学材质'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'dark',
    params: [
      { key: 'lightness', labelZh: '亮度', labelEn: 'Lightness', type: 'range', defaultValue: 58, min: 30, max: 80, step: 1, unit: '%' },
      { key: 'reticleSize', labelZh: '准星尺寸', labelEn: 'Reticle Size', type: 'range', defaultValue: 22, min: 14, max: 30, step: 1, unit: 'px' },
      { key: 'specular', labelZh: '镜面高光', labelEn: 'Optical Gloss', type: 'toggle', defaultValue: true },
    ],
    html: `
      <div class="cs-wrap">
        <div class="cs-sphere-box" id="cs-box">
          <canvas id="cs-cv" width="196" height="196"></canvas>
          <div class="cs-gloss" id="cs-gloss"></div>
          <div class="cs-reticle" id="cs-ret"></div>
        </div>
        <div class="cs-panel">
          <div class="cs-swatch" id="cs-sw"></div>
          <div class="cs-hex mono" id="cs-hex">#38BDF8</div>
          <div class="cs-sub mono" id="cs-hsl">H 199° · S 93%</div>
          <div class="cs-bars">
            <div class="cs-bar-row"><span class="mono">R</span><div class="cs-bar"><i id="cs-r"></i></div></div>
            <div class="cs-bar-row"><span class="mono">G</span><div class="cs-bar"><i id="cs-g"></i></div></div>
            <div class="cs-bar-row"><span class="mono">B</span><div class="cs-bar"><i id="cs-b"></i></div></div>
          </div>
        </div>
      </div>
    `,
    css: `
      .cs-wrap {
        display: flex; align-items: center; gap: 18px; padding: 16px 20px;
        background: var(--card-bg); border: 1px solid var(--line);
        border-radius: 20px; box-shadow: 0 18px 46px rgba(0,0,0,0.35);
      }
      [data-theme="light"] .cs-wrap { box-shadow: 0 12px 30px rgba(0,0,0,0.08); }
      .cs-sphere-box {
        position: relative; width: 186px; height: 186px; border-radius: 50%;
        cursor: crosshair; touch-action: none;
        box-shadow: inset 0 0 0 1px rgba(255,255,255,0.22), 0 10px 28px rgba(0,0,0,0.4);
      }
      #cs-cv { width: 100%; height: 100%; border-radius: 50%; display: block; }
      .cs-gloss {
        position: absolute; inset: 0; border-radius: 50%; pointer-events: none;
        background: radial-gradient(circle at 32% 24%, rgba(255,255,255,0.42), rgba(255,255,255,0.04) 44%, rgba(0,0,0,0.38) 100%);
      }
      .cs-reticle {
        position: absolute; width: 22px; height: 22px; border-radius: 50%;
        border: 2.5px solid #fff; pointer-events: none;
        box-shadow: 0 0 0 1px rgba(0,0,0,0.45), 0 4px 12px rgba(0,0,0,0.45);
        transform: translate(-50%, -50%);
      }
      .cs-panel { width: 130px; display: flex; flex-direction: column; gap: 8px; }
      .cs-swatch {
        height: 46px; border-radius: 12px; border: 1px solid rgba(255,255,255,0.2);
        box-shadow: inset 0 1px 1px rgba(255,255,255,0.35);
      }
      .cs-hex { font-size: 16px; font-weight: 700; letter-spacing: 0.03em; color: var(--ink); }
      .cs-sub { font-size: 10px; color: var(--ink-2); }
      .cs-bars { display: flex; flex-direction: column; gap: 5px; margin-top: 4px; }
      .cs-bar-row { display: flex; align-items: center; gap: 6px; font-size: 10px; color: var(--ink-3); }
      .cs-bar { flex: 1; height: 5px; border-radius: 99px; background: var(--card-surface); overflow: hidden; }
      .cs-bar i { display: block; height: 100%; border-radius: 99px; transition: width 80ms linear; }
      #cs-r { background: #ff453a; } #cs-g { background: #30d158; } #cs-b { background: #0a84ff; }
    `,
    js: `
      const box = document.getElementById('cs-box');
      const cv = document.getElementById('cs-cv');
      const ctx = cv.getContext('2d');
      const ret = document.getElementById('cs-ret');
      const gloss = document.getElementById('cs-gloss');
      const sw = document.getElementById('cs-sw');
      const hexEl = document.getElementById('cs-hex');
      const hslEl = document.getElementById('cs-hsl');
      const rEl = document.getElementById('cs-r'), gEl = document.getElementById('cs-g'), bEl = document.getElementById('cs-b');
      const idle = FORMA.createIdleController(box, 2400);

      const S = 186;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = S * dpr; cv.height = S * dpr;

      function hslToRgb(h, s, l) {
        h = ((h % 360) + 360) % 360;
        s /= 100; l /= 100;
        const c = (1 - Math.abs(2 * l - 1)) * s;
        const x = c * (1 - Math.abs((h / 60) % 2 - 1));
        const m = l - c / 2;
        let r = 0, g = 0, b = 0;
        if (h < 60) { r = c; g = x; }
        else if (h < 120) { r = x; g = c; }
        else if (h < 180) { g = c; b = x; }
        else if (h < 240) { g = x; b = c; }
        else if (h < 300) { r = x; b = c; }
        else { r = c; b = x; }
        return [Math.round((r + m) * 255), Math.round((g + m) * 255), Math.round((b + m) * 255)];
      }

      let renderedL = -1;
      function renderWheel(L) {
        if (renderedL === L) return;
        renderedL = L;
        const w = cv.width, h = cv.height, cx = w / 2, cy = h / 2, rad = w / 2;
        const img = ctx.createImageData(w, h);
        const d = img.data;
        for (let y = 0; y < h; y++) {
          for (let x = 0; x < w; x++) {
            const dx = (x - cx) / rad, dy = (y - cy) / rad;
            const dist = Math.hypot(dx, dy);
            const idx = (y * w + x) * 4;
            if (dist <= 1.0) {
              const deg = (Math.atan2(dy, dx) * 180 / Math.PI + 360) % 360;
              const sat = Math.min(1, dist) * 100;
              const rgb = hslToRgb(deg, sat, L);
              d[idx] = rgb[0]; d[idx + 1] = rgb[1]; d[idx + 2] = rgb[2]; d[idx + 3] = 255;
            }
          }
        }
        ctx.putImageData(img, 0, 0);
      }

      const spX = new FORMA.Spring(0.55, { stiffness: 260, damping: 24 });
      const spY = new FORMA.Spring(-0.25, { stiffness: 260, damping: 24 });

      function setFromPointer(e) {
        const rect = box.getBoundingClientRect();
        let nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        let ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
        const dist = Math.hypot(nx, ny);
        if (dist > 0.92) { nx = (nx / dist) * 0.92; ny = (ny / dist) * 0.92; }
        spX.set(nx); spY.set(ny);
      }

      let down = false;
      box.addEventListener('pointerdown', (e) => { down = true; idle.markInput(); box.setPointerCapture(e.pointerId); setFromPointer(e); });
      box.addEventListener('pointermove', (e) => { if (down) { idle.markInput(); setFromPointer(e); } });
      window.addEventListener('pointerup', () => { down = false; });

      FORMA.createLoop(({ dt, elapsed }) => {
        const L = Number(FORMA.params.lightness) || 58;
        renderWheel(L);
        gloss.style.opacity = FORMA.params.specular === false ? '0' : '1';
        const rs = Number(FORMA.params.reticleSize) || 22;
        ret.style.width = rs + 'px'; ret.style.height = rs + 'px';

        if (idle.idle) {
          const ang = elapsed * 0.85;
          const r = 0.56 + Math.sin(elapsed * 1.4) * 0.24;
          spX.set(Math.cos(ang) * r);
          spY.set(Math.sin(ang) * r);
        }
        const nx = spX.step(dt), ny = spY.step(dt);
        const px = (nx * 0.5 + 0.5) * S;
        const py = (ny * 0.5 + 0.5) * S;
        ret.style.left = px + 'px'; ret.style.top = py + 'px';

        const hue = Math.round((Math.atan2(ny, nx) * 180 / Math.PI + 360) % 360);
        const sat = Math.round(FORMA.clamp(Math.hypot(nx, ny), 0, 1) * 100);
        const rgb = hslToRgb(hue, sat, L);
        const hex = '#' + rgb.map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase();
        ret.style.backgroundColor = hex;
        sw.style.backgroundColor = hex;
        hexEl.textContent = hex;
        hslEl.textContent = 'H ' + hue + '° · S ' + sat + '%';
        rEl.style.width = (rgb[0] / 255 * 100) + '%';
        gEl.style.width = (rgb[1] / 255 * 100) + '%';
        bEl.style.width = (rgb[2] / 255 * 100) + '%';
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
    summaryZh: '拖拽画板图形时自动触发红蓝智能对齐参考线、间距标注胶囊与磁吸手感。',
    summaryEn: 'Draggable canvas shape triggering crisp crimson/sapphire alignment guides, distance badges, and magnetic snap.',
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
        <div class="sg-ref sg-ref-a"></div>
        <div class="sg-ref sg-ref-b"></div>
        <div class="sg-guide-v" id="sg-gv"></div>
        <div class="sg-guide-h" id="sg-gh"></div>
        <div class="sg-dist mono" id="sg-dist">24px</div>
        <div class="sg-drag" id="sg-drag">
          <span class="sg-tag mono" id="sg-coord">X 160 · Y 94</span>
          <i class="sg-h tl"></i><i class="sg-h tr"></i><i class="sg-h bl"></i><i class="sg-h br"></i>
        </div>
      </div>
    `,
    css: `
      .sg-board {
        position: relative; width: 392px; height: 232px;
        background: var(--card-bg); border: 1px solid var(--line);
        border-radius: 16px; overflow: hidden; touch-action: none;
        background-image: radial-gradient(var(--line-strong) 1px, transparent 1px);
        background-size: 16px 16px;
        box-shadow: 0 12px 32px rgba(0,0,0,0.08);
      }
      [data-theme="dark"] .sg-board { box-shadow: 0 16px 40px rgba(0,0,0,0.45); }
      .sg-ref {
        position: absolute; border-radius: 10px;
        background: var(--card-surface); border: 1px solid var(--line-strong);
      }
      .sg-ref-a { left: 28px; top: 30px; width: 84px; height: 58px; }
      .sg-ref-b { right: 28px; bottom: 28px; width: 92px; height: 64px; }
      .sg-guide-v, .sg-guide-h {
        position: absolute; pointer-events: none; opacity: 0;
        transition: opacity 100ms ease;
      }
      .sg-guide-v { top: 0; bottom: 0; width: 1px; background: #ff2d55; }
      .sg-guide-h { left: 0; right: 0; height: 1px; background: #ff2d55; }
      .sg-dist {
        position: absolute; font-size: 9px; font-weight: 700; color: #fff;
        background: #ff2d55; padding: 2px 5px; border-radius: 4px;
        pointer-events: none; opacity: 0; transform: translate(-50%, -50%);
        transition: opacity 100ms ease;
      }
      .sg-drag {
        position: absolute; width: 96px; height: 64px; border-radius: 10px;
        background: color-mix(in srgb, var(--accent) 16%, var(--card-bg));
        border: 1.5px solid var(--accent); cursor: grab;
        display: flex; align-items: center; justify-content: center;
        box-shadow: 0 8px 20px rgba(0,122,255,0.16);
      }
      .sg-drag:active { cursor: grabbing; }
      .sg-tag { font-size: 9px; font-weight: 600; color: var(--accent); pointer-events: none; }
      .sg-h {
        position: absolute; width: 6px; height: 6px; border-radius: 1.5px;
        background: var(--card-bg); border: 1.5px solid var(--accent);
      }
      .sg-h.tl { left: -4px; top: -4px; } .sg-h.tr { right: -4px; top: -4px; }
      .sg-h.bl { left: -4px; bottom: -4px; } .sg-h.br { right: -4px; bottom: -4px; }
    `,
    js: `
      const board = document.getElementById('sg-board');
      const drag = document.getElementById('sg-drag');
      const gv = document.getElementById('sg-gv');
      const gh = document.getElementById('sg-gh');
      const distEl = document.getElementById('sg-dist');
      const coord = document.getElementById('sg-coord');
      const idle = FORMA.createIdleController(board, 2500);

      const BW = 392, BH = 232, DW = 96, DH = 64;
      const snapXStops = [28, 148, 268]; // left align A, center board, right align B
      const snapYStops = [30, 84, 140];  // top align A, center board, bottom align B

      const sx = new FORMA.Spring(148, { stiffness: 320, damping: 28 });
      const sy = new FORMA.Spring(84, { stiffness: 320, damping: 28 });
      let dragging = false, ox = 0, oy = 0;

      drag.addEventListener('pointerdown', (e) => {
        dragging = true; idle.markInput();
        const r = board.getBoundingClientRect();
        ox = e.clientX - r.left - sx.value;
        oy = e.clientY - r.top - sy.value;
        drag.setPointerCapture(e.pointerId);
      });
      board.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        idle.markInput();
        const r = board.getBoundingClientRect();
        const rawX = FORMA.clamp(e.clientX - r.left - ox, 12, BW - DW - 12);
        const rawY = FORMA.clamp(e.clientY - r.top - oy, 12, BH - DH - 12);
        const str = Number(FORMA.params.snapStrength) || 0.85;
        sx.set(FORMA.magneticSnap(rawX, snapXStops, 16, str));
        sy.set(FORMA.magneticSnap(rawY, snapYStops, 16, str));
      });
      window.addEventListener('pointerup', () => { dragging = false; });

      const waypoints = [
        [148, 84], [28, 140], [268, 30], [148, 30], [268, 140]
      ];
      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          const seg = elapsed * 0.6;
          const idx = Math.floor(seg) % waypoints.length;
          const nxt = (idx + 1) % waypoints.length;
          const frac = FORMA.smoothstep(0.15, 0.72, seg - Math.floor(seg));
          const tx = FORMA.lerp(waypoints[idx][0], waypoints[nxt][0], frac);
          const ty = FORMA.lerp(waypoints[idx][1], waypoints[nxt][1], frac);
          const str = Number(FORMA.params.snapStrength) || 0.85;
          sx.set(FORMA.magneticSnap(tx, snapXStops, 12, str));
          sy.set(FORMA.magneticSnap(ty, snapYStops, 12, str));
        }
        const x = sx.step(dt), y = sy.step(dt);
        drag.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0)';
        coord.textContent = 'X ' + Math.round(x) + ' · Y ' + Math.round(y);

        let hitV = -1, hitH = -1;
        for (let i = 0; i < snapXStops.length; i++) {
          if (Math.abs(x - snapXStops[i]) < 2.2) hitV = snapXStops[i];
        }
        for (let i = 0; i < snapYStops.length; i++) {
          if (Math.abs(y - snapYStops[i]) < 2.2) hitH = snapYStops[i];
        }
        if (hitV >= 0) {
          gv.style.left = (hitV === 148 ? BW / 2 : hitV === 268 ? hitV + DW : hitV) + 'px';
          gv.style.opacity = '1';
        } else { gv.style.opacity = '0'; }

        if (hitH >= 0) {
          gh.style.top = (hitH === 84 ? BH / 2 : hitH === 140 ? hitH + DH : hitH) + 'px';
          gh.style.opacity = '1';
        } else { gh.style.opacity = '0'; }

        if ((hitV >= 0 || hitH >= 0) && FORMA.params.showDistances !== false) {
          const gap = Math.round(Math.abs(x - 112));
          distEl.textContent = (hitV === 148 ? 'CENTER' : gap + 'px');
          distEl.style.left = (x + DW / 2) + 'px';
          distEl.style.top = Math.max(16, y - 12) + 'px';
          distEl.style.opacity = '1';
        } else { distEl.style.opacity = '0'; }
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
    summaryZh: '可无级缩放的制图画布，随放大倍率平滑显现亚像素参考网格、双轴标尺与百分比徽章。',
    summaryEn: 'Zoomable drafting canvas smoothly revealing sub-pixel grid lines, dual rulers, and live percentage readout.',
    tags: ['设计工具'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'light',
    params: [
      { key: 'zoomTarget', labelZh: '默认倍率', labelEn: 'Zoom %', type: 'range', defaultValue: 200, min: 50, max: 400, step: 10, unit: '%' },
      { key: 'accent', labelZh: '图形主色', labelEn: 'Accent', type: 'color', defaultValue: '#0284c7' },
      { key: 'subGrid', labelZh: '亚像素网格', labelEn: 'Sub-pixel Grid', type: 'toggle', defaultValue: true },
    ],
    html: `
      <div class="zg-frame" id="zg-frame">
        <canvas id="zg-cv" width="380" height="230"></canvas>
        <div class="zg-hud">
          <button class="zg-btn" id="zg-minus">−</button>
          <span class="zg-pct mono" id="zg-pct">200%</span>
          <button class="zg-btn" id="zg-plus">+</button>
        </div>
      </div>
    `,
    css: `
      .zg-frame {
        position: relative; width: 380px; height: 230px;
        border-radius: 16px; overflow: hidden;
        background: var(--card-bg); border: 1px solid var(--line);
        box-shadow: 0 12px 30px rgba(0,0,0,0.08);
        cursor: ns-resize; touch-action: none;
      }
      [data-theme="dark"] .zg-frame { box-shadow: 0 16px 40px rgba(0,0,0,0.45); }
      #zg-cv { width: 100%; height: 100%; display: block; }
      .zg-hud {
        position: absolute; right: 12px; bottom: 12px;
        display: flex; align-items: center; gap: 4px;
        padding: 4px 6px; border-radius: 10px;
        background: var(--glass-bg); border: 1px solid var(--line-strong);
        backdrop-filter: blur(12px);
      }
      .zg-btn {
        width: 22px; height: 22px; border-radius: 6px; border: 1px solid var(--line);
        background: var(--card-bg); color: var(--ink); font-size: 13px; line-height: 1;
        cursor: pointer; display: grid; place-items: center;
      }
      .zg-pct { font-size: 11px; font-weight: 700; min-width: 42px; text-align: center; color: var(--ink); }
    `,
    js: `
      const frame = document.getElementById('zg-frame');
      const cv = document.getElementById('zg-cv');
      const ctx = cv.getContext('2d');
      const pctEl = document.getElementById('zg-pct');
      const idle = FORMA.createIdleController(frame, 2600);

      const W = 380, H = 230, R = 20;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.scale(dpr, dpr);

      const spZoom = new FORMA.Spring(Number(FORMA.params.zoomTarget) || 200, { stiffness: 160, damping: 22 });

      document.getElementById('zg-plus').addEventListener('click', (e) => {
        e.stopPropagation(); idle.markInput();
        spZoom.set(FORMA.clamp(spZoom.target + 50, 50, 400));
      });
      document.getElementById('zg-minus').addEventListener('click', (e) => {
        e.stopPropagation(); idle.markInput();
        spZoom.set(FORMA.clamp(spZoom.target - 50, 50, 400));
      });
      let dragY = null, startZ = 200;
      frame.addEventListener('pointerdown', (e) => {
        if (e.target.tagName === 'BUTTON') return;
        idle.markInput(); dragY = e.clientY; startZ = spZoom.target;
        frame.setPointerCapture(e.pointerId);
      });
      frame.addEventListener('pointermove', (e) => {
        if (dragY === null) return;
        idle.markInput();
        spZoom.set(FORMA.clamp(startZ + (dragY - e.clientY) * 1.8, 50, 400));
      });
      window.addEventListener('pointerup', () => { dragY = null; });

      FORMA.onUpdate(({ reason, params }) => {
        if (reason === 'params' || reason === 'reset') {
          spZoom.set(Number(params.zoomTarget) || 200);
        }
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          spZoom.set(220 + Math.sin(elapsed * 0.9) * 145);
        }
        const zoom = spZoom.step(dt);
        const scale = zoom / 100;
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#0284c7');

        ctx.clearRect(0, 0, W, H);
        const cx = R + (W - R) / 2;
        const cy = R + (H - R) / 2;

        // Sub-pixel grid
        const majorStep = 40 * scale;
        const subStep = 8 * scale;
        if (FORMA.params.subGrid !== false && scale > 1.05) {
          const alpha = FORMA.clamp((scale - 1.05) / 1.4, 0, 1) * (dark ? 0.08 : 0.07);
          ctx.strokeStyle = dark ? 'rgba(255,255,255,' + alpha.toFixed(3) + ')' : 'rgba(0,0,0,' + alpha.toFixed(3) + ')';
          ctx.lineWidth = 1;
          for (let x = cx % subStep; x < W; x += subStep) {
            if (x < R) continue;
            ctx.beginPath(); ctx.moveTo(x, R); ctx.lineTo(x, H); ctx.stroke();
          }
          for (let y = cy % subStep; y < H; y += subStep) {
            if (y < R) continue;
            ctx.beginPath(); ctx.moveTo(R, y); ctx.lineTo(W, y); ctx.stroke();
          }
        }

        // Major grid
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.1)';
        ctx.lineWidth = 1;
        for (let x = cx % majorStep; x < W; x += majorStep) {
          if (x < R) continue;
          ctx.beginPath(); ctx.moveTo(x, R); ctx.lineTo(x, H); ctx.stroke();
        }
        for (let y = cy % majorStep; y < H; y += majorStep) {
          if (y < R) continue;
          ctx.beginPath(); ctx.moveTo(R, y); ctx.lineTo(W, y); ctx.stroke();
        }

        // Center vector badge
        const sz = 42 * scale;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.fillStyle = dark ? 'rgba(56,189,248,0.14)' : 'rgba(2,132,199,0.12)';
        ctx.strokeStyle = accent;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.roundRect(-sz / 2, -sz / 2, sz, sz, 10 * scale);
        ctx.fill(); ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, 0, sz * 0.24, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        // Top & left rulers
        ctx.fillStyle = dark ? '#18181c' : '#f2f2f7';
        ctx.fillRect(0, 0, W, R);
        ctx.fillRect(0, 0, R, H);
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.14)' : 'rgba(0,0,0,0.12)';
        ctx.beginPath(); ctx.moveTo(0, R); ctx.lineTo(W, R); ctx.moveTo(R, 0); ctx.lineTo(R, H); ctx.stroke();

        ctx.fillStyle = dark ? 'rgba(255,255,255,0.55)' : 'rgba(0,0,0,0.52)';
        ctx.font = '600 8px ui-monospace, monospace';
        const pxUnit = 40;
        for (let k = -8; k <= 8; k++) {
          const rx = cx + k * pxUnit * scale;
          if (rx > R + 4 && rx < W - 4) {
            ctx.beginPath(); ctx.moveTo(rx, R - 7); ctx.lineTo(rx, R); ctx.stroke();
            ctx.fillText(String(k * pxUnit), rx + 2, 11);
          }
          const ry = cy + k * pxUnit * scale;
          if (ry > R + 4 && ry < H - 4) {
            ctx.beginPath(); ctx.moveTo(R - 7, ry); ctx.lineTo(R, ry); ctx.stroke();
          }
        }
        pctEl.textContent = Math.round(zoom) + '%';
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
    summaryZh: '字重与字距双轴无级滑块，实时平滑驱动大字号排版标本与基线辅助参考线。',
    summaryEn: 'Weight and tracking axis sliders smoothly updating display typography and optical baseline guides in real time.',
    tags: ['设计工具', '微交互'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'light',
    params: [
      { key: 'weight', labelZh: '字重 WGHT', labelEn: 'Weight', type: 'range', defaultValue: 620, min: 200, max: 900, step: 10 },
      { key: 'tracking', labelZh: '字距 TRCK', labelEn: 'Tracking', type: 'range', defaultValue: 2, min: -6, max: 18, step: 1, unit: '%' },
      { key: 'accent', labelZh: '强调色', labelEn: 'Accent', type: 'color', defaultValue: '#007aff' },
    ],
    html: `
      <div class="vf-card">
        <div class="vf-stage">
          <div class="vf-guide top"></div>
          <div class="vf-guide base"></div>
          <div class="vf-word" id="vf-word">Forma</div>
          <span class="vf-badge mono">SF PRO · AXIS LIVE</span>
        </div>
        <div class="vf-controls">
          <div class="vf-row">
            <span class="vf-lbl mono">WGHT</span>
            <input class="vf-range" id="vf-w" type="range" min="200" max="900" value="620" />
            <span class="vf-num mono" id="vf-wv">620</span>
          </div>
          <div class="vf-row">
            <span class="vf-lbl mono">TRCK</span>
            <input class="vf-range" id="vf-t" type="range" min="-6" max="18" value="2" />
            <span class="vf-num mono" id="vf-tv">+0.02em</span>
          </div>
        </div>
      </div>
    `,
    css: `
      .vf-card {
        width: 376px; background: var(--card-bg); border: 1px solid var(--line);
        border-radius: 18px; padding: 14px 16px;
        box-shadow: 0 12px 32px rgba(0,0,0,0.08);
      }
      [data-theme="dark"] .vf-card { box-shadow: 0 16px 40px rgba(0,0,0,0.45); }
      .vf-stage {
        position: relative; height: 112px; border-radius: 12px;
        background: var(--card-surface); border: 1px solid var(--line);
        display: flex; align-items: center; justify-content: center; overflow: hidden;
      }
      .vf-guide {
        position: absolute; left: 16px; right: 16px; height: 1px;
        border-top: 1px dashed var(--line-strong); pointer-events: none;
      }
      .vf-guide.top { top: 28px; }
      .vf-guide.base { bottom: 26px; border-top-color: color-mix(in srgb, var(--accent) 45%, transparent); }
      .vf-word {
        font-size: 52px; line-height: 1; color: var(--ink);
        font-variation-settings: "wght" 620; will-change: letter-spacing, font-weight;
      }
      .vf-badge {
        position: absolute; right: 10px; top: 8px; font-size: 9px;
        color: var(--ink-3); letter-spacing: 0.06em;
      }
      .vf-controls { margin-top: 12px; display: flex; flex-direction: column; gap: 9px; }
      .vf-row { display: flex; align-items: center; gap: 10px; }
      .vf-lbl { width: 38px; font-size: 10px; font-weight: 700; color: var(--ink-3); }
      .vf-num { width: 54px; text-align: right; font-size: 11px; color: var(--accent); font-weight: 600; }
      .vf-range {
        flex: 1; -webkit-appearance: none; appearance: none; height: 5px;
        border-radius: 99px; background: var(--card-surface); border: 1px solid var(--line);
        outline: none; cursor: pointer;
      }
      .vf-range::-webkit-slider-thumb {
        -webkit-appearance: none; width: 16px; height: 16px; border-radius: 50%;
        background: var(--accent); border: 2px solid var(--card-bg);
        box-shadow: 0 2px 6px rgba(0,0,0,0.22);
      }
    `,
    js: `
      const word = document.getElementById('vf-word');
      const wIn = document.getElementById('vf-w'), tIn = document.getElementById('vf-t');
      const wv = document.getElementById('vf-wv'), tv = document.getElementById('vf-tv');
      const idle = FORMA.createIdleController(stage, 2600);

      const spW = new FORMA.Spring(Number(FORMA.params.weight) || 620, { stiffness: 180, damping: 24 });
      const spT = new FORMA.Spring(Number(FORMA.params.tracking) || 2, { stiffness: 180, damping: 24 });

      wIn.addEventListener('input', () => { idle.markInput(); spW.set(Number(wIn.value)); });
      tIn.addEventListener('input', () => { idle.markInput(); spT.set(Number(tIn.value)); });

      FORMA.onUpdate(({ reason, params }) => {
        if (reason === 'params' || reason === 'reset') {
          spW.set(Number(params.weight) || 620);
          spT.set(Number(params.tracking) || 2);
        }
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          spW.set(550 + Math.sin(elapsed * 1.15) * 320);
          spT.set(4 + Math.cos(elapsed * 0.9) * 9);
        }
        const w = spW.step(dt), t = spT.step(dt);
        const wRound = Math.round(w);
        const em = t / 100;
        word.style.fontWeight = String(wRound);
        word.style.fontVariationSettings = '"wght" ' + wRound;
        word.style.letterSpacing = em.toFixed(3) + 'em';
        if (idle.idle) { wIn.value = String(wRound); tIn.value = String(Math.round(t)); }
        wv.textContent = String(wRound);
        tv.textContent = (em >= 0 ? '+' : '') + em.toFixed(2) + 'em';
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
    summaryZh: '悬浮圆形光学放大镜，精准放大底层画作的 7×7 像素矩阵并高亮中心 RGB/HEX 色值。',
    summaryEn: 'Magnifying circular optical loupe revealing a crisp 7×7 sampled pixel grid with center RGB/HEX readout.',
    tags: ['设计工具', '光学材质'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'dark',
    params: [
      { key: 'loupeSize', labelZh: '镜面直径', labelEn: 'Loupe Diameter', type: 'range', defaultValue: 96, min: 76, max: 118, step: 2, unit: 'px' },
      { key: 'showGrid', labelZh: '像素网格线', labelEn: 'Pixel Grid', type: 'toggle', defaultValue: true },
      { key: 'accent', labelZh: '准星高亮', labelEn: 'Reticle Color', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="ol-wrap" id="ol-wrap">
        <canvas id="ol-art" width="380" height="224"></canvas>
        <div class="ol-loupe" id="ol-loupe">
          <canvas id="ol-mag" width="112" height="112"></canvas>
          <div class="ol-chip mono" id="ol-chip">#38BDF8</div>
        </div>
      </div>
    `,
    css: `
      .ol-wrap {
        position: relative; width: 380px; height: 224px;
        border-radius: 18px; overflow: hidden; cursor: none; touch-action: none;
        border: 1px solid var(--line-strong);
        box-shadow: 0 18px 46px rgba(0,0,0,0.45);
      }
      [data-theme="light"] .ol-wrap { box-shadow: 0 12px 30px rgba(0,0,0,0.12); }
      #ol-art { width: 100%; height: 100%; display: block; }
      .ol-loupe {
        position: absolute; width: 96px; height: 96px; border-radius: 50%;
        pointer-events: none; transform: translate(-50%, -50%);
        border: 2.5px solid rgba(255,255,255,0.92);
        box-shadow: 0 0 0 1px rgba(0,0,0,0.5), 0 14px 30px rgba(0,0,0,0.55);
      }
      #ol-mag { width: 100%; height: 100%; border-radius: 50%; display: block; }
      .ol-chip {
        position: absolute; left: 50%; bottom: -22px; transform: translateX(-50%);
        background: rgba(14,14,18,0.88); color: #f5f5f7;
        border: 1px solid rgba(255,255,255,0.2); font-size: 10px; font-weight: 700;
        padding: 2px 7px; border-radius: 99px; white-space: nowrap;
      }
    `,
    js: `
      const wrap = document.getElementById('ol-wrap');
      const art = document.getElementById('ol-art');
      const actx = art.getContext('2d', { willReadFrequently: true });
      const loupe = document.getElementById('ol-loupe');
      const mag = document.getElementById('ol-mag');
      const mctx = mag.getContext('2d');
      const chip = document.getElementById('ol-chip');
      const idle = FORMA.createIdleController(wrap, 2400);

      const W = 380, H = 224;
      // Paint procedural luminous artwork
      const g1 = actx.createLinearGradient(0, 0, W, H);
      g1.addColorStop(0, '#0f172a');
      g1.addColorStop(0.32, '#1d4ed8');
      g1.addColorStop(0.58, '#ec4899');
      g1.addColorStop(0.84, '#f59e0b');
      g1.addColorStop(1, '#10b981');
      actx.fillStyle = g1;
      actx.fillRect(0, 0, W, H);

      const blobs = [
        [95, 76, 86, 'rgba(56,189,248,0.85)'],
        [204, 134, 96, 'rgba(244,63,94,0.82)'],
        [295, 68, 82, 'rgba(250,204,21,0.82)'],
        [152, 182, 72, 'rgba(52,211,153,0.75)'],
      ];
      blobs.forEach(([bx, by, br, col]) => {
        const rg = actx.createRadialGradient(bx, by, 4, bx, by, br);
        rg.addColorStop(0, col); rg.addColorStop(1, 'rgba(0,0,0,0)');
        actx.fillStyle = rg;
        actx.beginPath(); actx.arc(bx, by, br, 0, Math.PI * 2); actx.fill();
      });

      // Crisp geometric accents so pixel edges look awesome under 7x7 loupe
      actx.strokeStyle = 'rgba(255,255,255,0.85)';
      actx.lineWidth = 3;
      actx.beginPath(); actx.arc(190, 112, 48, 0, Math.PI * 2); actx.stroke();
      actx.fillStyle = '#fef08a';
      actx.fillRect(110, 98, 28, 28);
      actx.fillStyle = '#38bdf8';
      actx.beginPath(); actx.moveTo(256, 82); actx.lineTo(286, 136); actx.lineTo(226, 136); actx.closePath(); actx.fill();

      const imgData = actx.getImageData(0, 0, W, H).data;
      const sx = new FORMA.Spring(190, { stiffness: 260, damping: 26 });
      const sy = new FORMA.Spring(112, { stiffness: 260, damping: 26 });

      function updatePtr(e) {
        const r = wrap.getBoundingClientRect();
        sx.set(FORMA.clamp(e.clientX - r.left, 24, W - 24));
        sy.set(FORMA.clamp(e.clientY - r.top, 24, H - 24));
      }
      wrap.addEventListener('pointermove', (e) => { idle.markInput(); updatePtr(e); });
      wrap.addEventListener('pointerdown', (e) => { idle.markInput(); updatePtr(e); });

      FORMA.createLoop(({ dt, elapsed }) => {
        const sz = Number(FORMA.params.loupeSize) || 96;
        loupe.style.width = sz + 'px'; loupe.style.height = sz + 'px';
        if (idle.idle) {
          sx.set(190 + Math.cos(elapsed * 0.85) * 110);
          sy.set(112 + Math.sin(elapsed * 1.35) * 58);
        }
        const x = sx.step(dt), y = sy.step(dt);
        loupe.style.left = x + 'px'; loupe.style.top = y + 'px';

        const N = 7, cell = mag.width / N;
        const cx = Math.round(x), cy = Math.round(y);
        mctx.clearRect(0, 0, mag.width, mag.height);
        let centerHex = '#38BDF8';
        for (let gy = -3; gy <= 3; gy++) {
          for (let gx = -3; gx <= 3; gx++) {
            const px = FORMA.clamp(cx + gx * 2, 0, W - 1);
            const py = FORMA.clamp(cy + gy * 2, 0, H - 1);
            const idx = (py * W + px) * 4;
            const r = imgData[idx], g = imgData[idx + 1], b = imgData[idx + 2];
            mctx.fillStyle = 'rgb(' + r + ',' + g + ',' + b + ')';
            mctx.fillRect((gx + 3) * cell, (gy + 3) * cell, cell + 0.5, cell + 0.5);
            if (gx === 0 && gy === 0) {
              centerHex = '#' + [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase();
            }
          }
        }
        if (FORMA.params.showGrid !== false) {
          mctx.strokeStyle = 'rgba(255,255,255,0.22)';
          mctx.lineWidth = 1;
          for (let i = 1; i < N; i++) {
            mctx.beginPath(); mctx.moveTo(i * cell, 0); mctx.lineTo(i * cell, mag.height); mctx.stroke();
            mctx.beginPath(); mctx.moveTo(0, i * cell); mctx.lineTo(mag.width, i * cell); mctx.stroke();
          }
        }
        mctx.strokeStyle = String(FORMA.params.accent || '#38bdf8');
        mctx.lineWidth = 2.2;
        mctx.strokeRect(3 * cell + 1, 3 * cell + 1, cell - 2, cell - 2);
        chip.textContent = centerHex;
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
    summaryZh: '开启磁性开关后，散落漂浮的节点以错峰弹簧回弹精准吸附到参考网格交点上。',
    summaryEn: 'Magnetic toggle pulling scattered floating nodes cleanly onto grid intersections with staggered spring bounce.',
    tags: ['设计工具', '弹簧动画'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'light',
    params: [
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 290, min: 120, max: 480, step: 10 },
      { key: 'damping', labelZh: '阻尼系数', labelEn: 'Damping', type: 'range', defaultValue: 18, min: 10, max: 36, step: 1 },
      { key: 'accent', labelZh: '节点主色', labelEn: 'Node Accent', type: 'color', defaultValue: '#007aff' },
    ],
    html: `
      <div class="gs-card" id="gs-card">
        <div class="gs-canvas-wrap">
          <canvas id="gs-cv" width="340" height="162"></canvas>
        </div>
        <div class="gs-bar">
          <div>
            <div class="gs-title">Snap to Grid</div>
            <div class="gs-sub mono" id="gs-status">LOCKED · 12 NODES</div>
          </div>
          <button class="gs-toggle on" id="gs-btn" aria-label="Toggle grid snap">
            <span class="gs-knob"></span>
          </button>
        </div>
      </div>
    `,
    css: `
      .gs-card {
        width: 364px; background: var(--card-bg); border: 1px solid var(--line);
        border-radius: 18px; padding: 12px;
        box-shadow: 0 12px 32px rgba(0,0,0,0.08);
      }
      [data-theme="dark"] .gs-card { box-shadow: 0 16px 40px rgba(0,0,0,0.45); }
      .gs-canvas-wrap {
        border-radius: 12px; overflow: hidden; background: var(--card-surface);
        border: 1px solid var(--line);
      }
      #gs-cv { width: 340px; height: 162px; display: block; cursor: pointer; }
      .gs-bar {
        display: flex; align-items: center; justify-content: space-between;
        padding: 10px 4px 2px;
      }
      .gs-title { font-size: 13px; font-weight: 600; color: var(--ink); }
      .gs-sub { font-size: 10px; color: var(--ink-3); margin-top: 2px; }
      .gs-toggle {
        width: 46px; height: 26px; border-radius: 99px; border: none; padding: 3px;
        background: var(--line-strong); cursor: pointer; position: relative;
        transition: background-color 200ms ease;
      }
      .gs-toggle.on { background: var(--accent); }
      .gs-knob {
        display: block; width: 20px; height: 20px; border-radius: 50%;
        background: #fff; box-shadow: 0 2px 6px rgba(0,0,0,0.22);
        transition: transform 260ms cubic-bezier(0.34, 1.4, 0.64, 1);
      }
      .gs-toggle.on .gs-knob { transform: translateX(20px); }
    `,
    js: `
      const card = document.getElementById('gs-card');
      const cv = document.getElementById('gs-cv');
      const ctx = cv.getContext('2d');
      const btn = document.getElementById('gs-btn');
      const status = document.getElementById('gs-status');
      const idle = FORMA.createIdleController(card, 2800);

      const W = 340, H = 162, cols = 4, rows = 3;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.scale(dpr, dpr);

      const nodes = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const gx = 52 + c * 78;
          const gy = 35 + r * 46;
          const ang = (r * cols + c) * 1.9 + 0.4;
          nodes.push({
            gx, gy,
            fx: gx + Math.cos(ang) * 24,
            fy: gy + Math.sin(ang) * 17,
            phase: (r * cols + c) * 0.65,
            sx: new FORMA.Spring(gx, { stiffness: 290, damping: 18 }),
            sy: new FORMA.Spring(gy, { stiffness: 290, damping: 18 }),
          });
        }
      }

      let snapped = true;
      function setSnapped(next) {
        snapped = next;
        btn.classList.toggle('on', snapped);
        status.textContent = snapped ? 'LOCKED · 12 INTERSECTIONS' : 'FREE FLOAT · UNCONSTRAINED';
      }
      btn.addEventListener('click', () => { idle.markInput(); setSnapped(!snapped); });
      cv.addEventListener('click', () => { idle.markInput(); setSnapped(!snapped); });

      let lastFlip = 0;
      FORMA.createLoop(({ dt, elapsed }) => {
        const k = Number(FORMA.params.stiffness) || 290;
        const d = Number(FORMA.params.damping) || 18;
        if (idle.idle && elapsed - lastFlip > 2.2) {
          lastFlip = elapsed;
          setSnapped(!snapped);
        }

        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#007aff');
        ctx.clearRect(0, 0, W, H);

        // Draw grid lines
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.07)';
        ctx.lineWidth = 1;
        for (let c = 0; c < cols; c++) {
          const x = 52 + c * 78;
          ctx.beginPath(); ctx.moveTo(x, 8); ctx.lineTo(x, H - 8); ctx.stroke();
        }
        for (let r = 0; r < rows; r++) {
          const y = 35 + r * 46;
          ctx.beginPath(); ctx.moveTo(14, y); ctx.lineTo(W - 14, y); ctx.stroke();
        }

        nodes.forEach((n) => {
          n.sx.stiffness = k; n.sx.damping = d;
          n.sy.stiffness = k; n.sy.damping = d;
          const tx = snapped ? n.gx : n.fx + Math.sin(elapsed * 1.6 + n.phase) * 9;
          const ty = snapped ? n.gy : n.fy + Math.cos(elapsed * 1.3 + n.phase) * 7;
          n.sx.set(tx); n.sy.set(ty);
          const x = n.sx.step(dt), y = n.sy.step(dt);

          // Subtle target crosshair
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.22)' : 'rgba(0,0,0,0.18)';
          ctx.beginPath();
          ctx.moveTo(n.gx - 4, n.gy); ctx.lineTo(n.gx + 4, n.gy);
          ctx.moveTo(n.gx, n.gy - 4); ctx.lineTo(n.gx, n.gy + 4);
          ctx.stroke();

          // Tether line when unsnapped
          const dist = Math.hypot(x - n.gx, y - n.gy);
          if (dist > 1.5) {
            ctx.strokeStyle = accent;
            ctx.globalAlpha = 0.25;
            ctx.beginPath(); ctx.moveTo(n.gx, n.gy); ctx.lineTo(x, y); ctx.stroke();
            ctx.globalAlpha = 1;
          }

          // Node dot
          ctx.fillStyle = dist < 2 ? accent : (dark ? '#e5e5ea' : '#3a3a3c');
          ctx.beginPath(); ctx.arc(x, y, dist < 2 ? 6.2 : 5.2, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = dark ? '#1c1c1e' : '#ffffff';
          ctx.lineWidth = 2;
          ctx.stroke();
        });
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
    summaryZh: '精密校准标尺，在 px、mm 与 rem 三种单位间平滑插值刻度密度与游标读数。',
    summaryEn: 'Precision calibration ruler smoothly interpolating tick density and Vernier readout across px, mm, and rem.',
    tags: ['设计工具'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'light',
    params: [
      {
        key: 'unit', labelZh: '测量单位', labelEn: 'Unit', type: 'select', defaultValue: 'px',
        options: [
          { value: 'px', labelZh: '像素 (px)', labelEn: 'Pixels (px)' },
          { value: 'mm', labelZh: '毫米 (mm)', labelEn: 'Millimeters (mm)' },
          { value: 'rem', labelZh: '根字号 (rem)', labelEn: 'Root EM (rem)' },
        ],
      },
      { key: 'accent', labelZh: '游标主色', labelEn: 'Cursor Color', type: 'color', defaultValue: '#007aff' },
      { key: 'density', labelZh: '刻度倍率', labelEn: 'Tick Scale', type: 'range', defaultValue: 1, min: 0.7, max: 1.4, step: 0.05 },
    ],
    html: `
      <div class="ru-card" id="ru-card">
        <div class="ru-top">
          <div class="ru-readout">
            <span class="ru-val mono" id="ru-val">160.0</span>
            <span class="ru-unit mono" id="ru-unit">px</span>
          </div>
          <div class="ru-pills" id="ru-pills">
            <button class="ru-pill active" data-u="px">px</button>
            <button class="ru-pill" data-u="mm">mm</button>
            <button class="ru-pill" data-u="rem">rem</button>
          </div>
        </div>
        <canvas id="ru-cv" width="368" height="92"></canvas>
      </div>
    `,
    css: `
      .ru-card {
        width: 396px; background: var(--card-bg); border: 1px solid var(--line);
        border-radius: 18px; padding: 14px;
        box-shadow: 0 12px 32px rgba(0,0,0,0.08);
      }
      [data-theme="dark"] .ru-card { box-shadow: 0 16px 40px rgba(0,0,0,0.45); }
      .ru-top {
        display: flex; align-items: center; justify-content: space-between;
        margin-bottom: 12px;
      }
      .ru-readout { display: flex; align-items: baseline; gap: 5px; }
      .ru-val { font-size: 26px; font-weight: 700; color: var(--ink); letter-spacing: -0.02em; }
      .ru-unit { font-size: 13px; font-weight: 600; color: var(--accent); }
      .ru-pills {
        display: flex; gap: 3px; padding: 3px; border-radius: 10px;
        background: var(--card-surface); border: 1px solid var(--line);
      }
      .ru-pill {
        border: none; background: transparent; color: var(--ink-2);
        font-size: 11px; font-weight: 600; padding: 5px 10px; border-radius: 7px;
        cursor: pointer; transition: all 180ms ease;
      }
      .ru-pill.active { background: var(--accent); color: #fff; }
      #ru-cv {
        width: 368px; height: 92px; border-radius: 12px;
        background: var(--card-surface); border: 1px solid var(--line);
        cursor: ew-resize; touch-action: none; display: block;
      }
    `,
    js: `
      const card = document.getElementById('ru-card');
      const cv = document.getElementById('ru-cv');
      const ctx = cv.getContext('2d');
      const valEl = document.getElementById('ru-val');
      const unitEl = document.getElementById('ru-unit');
      const pills = Array.from(stage.querySelectorAll('.ru-pill'));
      const idle = FORMA.createIdleController(card, 2600);

      const W = 368, H = 92;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.scale(dpr, dpr);

      const units = {
        px: { spacing: 10, major: 5, factor: 1, decimals: 0 },
        mm: { spacing: 14.5, major: 5, factor: 0.2646, decimals: 1 },
        rem: { spacing: 22, major: 4, factor: 0.0625, decimals: 2 },
      };
      const order = ['px', 'mm', 'rem'];
      let curUnit = String(FORMA.params.unit || 'px');
      const spSpacing = new FORMA.Spring(units[curUnit].spacing, { stiffness: 180, damping: 22 });
      const spPos = new FORMA.Spring(0.52, { stiffness: 240, damping: 25 });

      function selectUnit(u) {
        if (!units[u]) return;
        curUnit = u;
        spSpacing.set(units[u].spacing);
        unitEl.textContent = u;
        pills.forEach((p) => p.classList.toggle('active', p.dataset.u === u));
      }
      pills.forEach((p) => p.addEventListener('click', () => { idle.markInput(); selectUnit(p.dataset.u); }));

      let down = false;
      function setX(e) {
        const r = cv.getBoundingClientRect();
        spPos.set(FORMA.clamp((e.clientX - r.left) / r.width, 0.06, 0.94));
      }
      cv.addEventListener('pointerdown', (e) => { down = true; idle.markInput(); cv.setPointerCapture(e.pointerId); setX(e); });
      cv.addEventListener('pointermove', (e) => { if (down) { idle.markInput(); setX(e); } });
      window.addEventListener('pointerup', () => { down = false; });

      FORMA.onUpdate(({ reason, params }) => {
        if (reason === 'params' || reason === 'reset') selectUnit(String(params.unit || 'px'));
      });

      let lastCycle = 0;
      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          spPos.set(0.5 + Math.sin(elapsed * 1.1) * 0.34);
          if (elapsed - lastCycle > 2.8) {
            lastCycle = elapsed;
            selectUnit(order[(order.indexOf(curUnit) + 1) % order.length]);
          }
        }
        const dens = Number(FORMA.params.density) || 1;
        const step = spSpacing.step(dt) * dens;
        const pos = spPos.step(dt);
        const cx = pos * W;
        const accent = String(FORMA.params.accent || '#007aff');
        const dark = FORMA.theme === 'dark';

        ctx.clearRect(0, 0, W, H);
        const spec = units[curUnit];
        const count = Math.ceil(W / step) + 2;
        ctx.font = '600 9px ui-monospace, monospace';
        ctx.textAlign = 'center';

        for (let i = 0; i <= count; i++) {
          const x = 14 + i * step;
          if (x > W - 10) break;
          const isMaj = i % spec.major === 0;
          const dist = Math.abs(x - cx);
          const near = FORMA.clamp(1 - dist / 46, 0, 1);
          const h = (isMaj ? 34 : 18) + near * 8;
          ctx.strokeStyle = near > 0.3
            ? accent
            : (dark ? 'rgba(255,255,255,' + (isMaj ? '0.45' : '0.2') + ')' : 'rgba(0,0,0,' + (isMaj ? '0.42' : '0.18') + ')');
          ctx.lineWidth = isMaj ? 1.5 : 1;
          ctx.beginPath(); ctx.moveTo(x, H); ctx.lineTo(x, H - h); ctx.stroke();
          if (isMaj) {
            const labelVal = (x - 14) * spec.factor;
            ctx.fillStyle = dark ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.48)';
            ctx.fillText(labelVal.toFixed(spec.decimals === 2 ? 1 : 0), x, 24);
          }
        }

        // Vernier needle
        ctx.strokeStyle = accent;
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(cx, 6); ctx.lineTo(cx, H); ctx.stroke();
        ctx.fillStyle = accent;
        ctx.beginPath();
        ctx.moveTo(cx - 5, 6); ctx.lineTo(cx + 5, 6); ctx.lineTo(cx, 13); ctx.closePath();
        ctx.fill();

        const rawPx = Math.max(0, cx - 14);
        valEl.textContent = (rawPx * spec.factor).toFixed(spec.decimals);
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
    summaryZh: '程序化渐变画板上的精密十字准星，悬停实时取样并点击记录至底部四格色板历史。',
    summaryEn: 'Precision crosshair sampling live color swatches over procedural gradient artwork with clickable swatch history.',
    tags: ['设计工具', '光学材质'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'light',
    params: [
      {
        key: 'palette', labelZh: '渐变底图', labelEn: 'Artwork Palette', type: 'select', defaultValue: 'aurora',
        options: [
          { value: 'aurora', labelZh: '极光', labelEn: 'Aurora' },
          { value: 'sunset', labelZh: '晚霞', labelEn: 'Sunset' },
          { value: 'ocean', labelZh: '深海', labelEn: 'Ocean' },
        ],
      },
      { key: 'ringRadius', labelZh: '取色环半径', labelEn: 'Ring Size', type: 'range', defaultValue: 26, min: 18, max: 36, step: 2, unit: 'px' },
    ],
    html: `
      <div class="ed-card" id="ed-card">
        <div class="ed-art-wrap" id="ed-wrap">
          <canvas id="ed-cv" width="356" height="164"></canvas>
          <div class="ed-ring" id="ed-ring"><span class="ed-cross"></span></div>
        </div>
        <div class="ed-tray">
          <div class="ed-active">
            <span class="ed-dot" id="ed-dot"></span>
            <span class="ed-hex mono" id="ed-hex">#6366F1</span>
          </div>
          <div class="ed-hist" id="ed-hist">
            <i style="background:#38bdf8"></i>
            <i style="background:#a855f7"></i>
            <i style="background:#fb7185"></i>
            <i style="background:#34d399"></i>
          </div>
        </div>
      </div>
    `,
    css: `
      .ed-card {
        width: 380px; background: var(--card-bg); border: 1px solid var(--line);
        border-radius: 18px; padding: 12px;
        box-shadow: 0 12px 32px rgba(0,0,0,0.08);
      }
      [data-theme="dark"] .ed-card { box-shadow: 0 16px 40px rgba(0,0,0,0.45); }
      .ed-art-wrap {
        position: relative; width: 356px; height: 164px; border-radius: 12px;
        overflow: hidden; cursor: crosshair; touch-action: none;
      }
      #ed-cv { width: 100%; height: 100%; display: block; }
      .ed-ring {
        position: absolute; width: 52px; height: 52px; border-radius: 50%;
        border: 5px solid #6366f1; pointer-events: none;
        box-shadow: 0 0 0 1.5px rgba(255,255,255,0.9), 0 8px 20px rgba(0,0,0,0.3);
        transform: translate(-50%, -50%);
        display: grid; place-items: center;
      }
      .ed-cross {
        width: 12px; height: 12px; position: relative;
      }
      .ed-cross::before, .ed-cross::after {
        content: ""; position: absolute; background: rgba(255,255,255,0.92);
        box-shadow: 0 0 2px rgba(0,0,0,0.6);
      }
      .ed-cross::before { left: 5px; top: 0; width: 2px; height: 12px; }
      .ed-cross::after { top: 5px; left: 0; height: 2px; width: 12px; }
      .ed-tray {
        display: flex; align-items: center; justify-content: space-between;
        padding: 10px 4px 2px;
      }
      .ed-active { display: flex; align-items: center; gap: 8px; }
      .ed-dot {
        width: 22px; height: 22px; border-radius: 7px; border: 1px solid var(--line-strong);
      }
      .ed-hex { font-size: 13px; font-weight: 700; color: var(--ink); }
      .ed-hist { display: flex; gap: 6px; }
      .ed-hist i {
        display: block; width: 22px; height: 22px; border-radius: 7px;
        border: 1px solid rgba(0,0,0,0.12); transition: transform 160ms ease;
      }
    `,
    js: `
      const wrap = document.getElementById('ed-wrap');
      const cv = document.getElementById('ed-cv');
      const ctx = cv.getContext('2d', { willReadFrequently: true });
      const ring = document.getElementById('ed-ring');
      const dot = document.getElementById('ed-dot');
      const hexEl = document.getElementById('ed-hex');
      const hist = Array.from(document.getElementById('ed-hist').children);
      const idle = FORMA.createIdleController(wrap, 2400);

      const W = 356, H = 164;
      const palettes = {
        aurora: ['#0ea5e9', '#6366f1', '#ec4899', '#10b981'],
        sunset: ['#f97316', '#e11d48', '#8b5cf6', '#facc15'],
        ocean: ['#0284c7', '#0f766e', '#38bdf8', '#1e3a8a'],
      };
      let pixels = null, activePal = '';

      function drawArt(name) {
        if (activePal === name && pixels) return;
        activePal = name;
        const p = palettes[name] || palettes.aurora;
        const g = ctx.createLinearGradient(0, 0, W, H);
        g.addColorStop(0, p[0]); g.addColorStop(0.45, p[1]); g.addColorStop(1, p[2]);
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
        const rg1 = ctx.createRadialGradient(90, 42, 6, 90, 42, 130);
        rg1.addColorStop(0, p[3]); rg1.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = rg1; ctx.fillRect(0, 0, W, H);
        const rg2 = ctx.createRadialGradient(270, 128, 6, 270, 128, 120);
        rg2.addColorStop(0, '#ffffff'); rg2.addColorStop(0.35, p[0]); rg2.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = rg2; ctx.fillRect(0, 0, W, H);
        pixels = ctx.getImageData(0, 0, W, H).data;
      }

      const sx = new FORMA.Spring(178, { stiffness: 280, damping: 26 });
      const sy = new FORMA.Spring(82, { stiffness: 280, damping: 26 });
      let lastHex = '#6366F1';
      let slot = 0;

      function move(e) {
        const r = wrap.getBoundingClientRect();
        sx.set(FORMA.clamp(e.clientX - r.left, 12, W - 12));
        sy.set(FORMA.clamp(e.clientY - r.top, 12, H - 12));
      }
      wrap.addEventListener('pointermove', (e) => { idle.markInput(); move(e); });
      wrap.addEventListener('pointerdown', (e) => {
        idle.markInput(); move(e);
        hist[slot % hist.length].style.background = lastHex;
        slot++;
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        drawArt(String(FORMA.params.palette || 'aurora'));
        const rr = Number(FORMA.params.ringRadius) || 26;
        ring.style.width = (rr * 2) + 'px'; ring.style.height = (rr * 2) + 'px';

        if (idle.idle) {
          sx.set(178 + Math.sin(elapsed * 0.95) * 124);
          sy.set(82 + Math.cos(elapsed * 1.4) * 50);
        }
        const x = sx.step(dt), y = sy.step(dt);
        ring.style.left = x + 'px'; ring.style.top = y + 'px';

        const px = FORMA.clamp(Math.round(x), 0, W - 1);
        const py = FORMA.clamp(Math.round(y), 0, H - 1);
        const idx = (py * W + px) * 4;
        lastHex = '#' + [pixels[idx], pixels[idx + 1], pixels[idx + 2]]
          .map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase();
        ring.style.borderColor = lastHex;
        dot.style.background = lastHex;
        hexEl.textContent = lastHex;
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
    summaryZh: '交互式渐变预览画板与三枚可拖拽色标控制条，实时显示色标百分比与角度。',
    summaryEn: 'Interactive gradient preview canvas with three draggable color stop handles and live angle/position readout.',
    tags: ['设计工具', '微交互'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'light',
    params: [
      { key: 'angle', labelZh: '渐变角度', labelEn: 'Angle', type: 'range', defaultValue: 118, min: 0, max: 360, step: 5, unit: '°' },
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
        <div class="gsb-preview" id="gsb-prev">
          <span class="gsb-badge mono" id="gsb-badge">LINEAR · 118°</span>
        </div>
        <div class="gsb-track-wrap">
          <div class="gsb-track" id="gsb-track"></div>
          <button class="gsb-pin" data-i="0" style="--c:#0ea5e9"><i></i></button>
          <button class="gsb-pin active" data-i="1" style="--c:#8b5cf6"><i></i></button>
          <button class="gsb-pin" data-i="2" style="--c:#f43f5e"><i></i></button>
        </div>
        <div class="gsb-foot mono" id="gsb-foot">STOP 2 · 48% · #8B5CF6</div>
      </div>
    `,
    css: `
      .gsb-card {
        width: 372px; background: var(--card-bg); border: 1px solid var(--line);
        border-radius: 18px; padding: 14px;
        box-shadow: 0 12px 32px rgba(0,0,0,0.08);
      }
      [data-theme="dark"] .gsb-card { box-shadow: 0 16px 40px rgba(0,0,0,0.45); }
      .gsb-preview {
        position: relative; height: 118px; border-radius: 12px;
        border: 1px solid rgba(255,255,255,0.25); overflow: hidden;
      }
      .gsb-badge {
        position: absolute; right: 10px; top: 10px; font-size: 10px; font-weight: 700;
        color: #fff; background: rgba(0,0,0,0.34); backdrop-filter: blur(8px);
        padding: 3px 8px; border-radius: 99px;
      }
      .gsb-track-wrap {
        position: relative; height: 34px; margin-top: 14px;
        display: flex; align-items: center; touch-action: none;
      }
      .gsb-track {
        width: 100%; height: 14px; border-radius: 99px;
        border: 1px solid var(--line-strong);
      }
      .gsb-pin {
        position: absolute; top: 50%; width: 22px; height: 22px; padding: 3px;
        border-radius: 50%; border: 2px solid #fff; background: var(--card-bg);
        box-shadow: 0 2px 8px rgba(0,0,0,0.28); cursor: grab;
        transform: translate(-50%, -50%); transition: transform 140ms ease;
      }
      .gsb-pin.active { transform: translate(-50%, -50%) scale(1.18); z-index: 3; }
      .gsb-pin i { display: block; width: 100%; height: 100%; border-radius: 50%; background: var(--c); }
      .gsb-foot { margin-top: 6px; font-size: 11px; color: var(--ink-2); text-align: center; }
    `,
    js: `
      const card = document.getElementById('gsb-card');
      const prev = document.getElementById('gsb-prev');
      const track = document.getElementById('gsb-track');
      const badge = document.getElementById('gsb-badge');
      const foot = document.getElementById('gsb-foot');
      const pins = Array.from(stage.querySelectorAll('.gsb-pin'));
      const idle = FORMA.createIdleController(card, 2500);

      const colors = ['#0EA5E9', '#8B5CF6', '#F43F5E'];
      const stops = [
        new FORMA.Spring(0.12, { stiffness: 260, damping: 24 }),
        new FORMA.Spring(0.48, { stiffness: 260, damping: 24 }),
        new FORMA.Spring(0.88, { stiffness: 260, damping: 24 }),
      ];
      let active = 1, dragIdx = -1;

      pins.forEach((pin, i) => {
        pin.addEventListener('pointerdown', (e) => {
          idle.markInput(); active = i; dragIdx = i;
          pins.forEach((p, idx) => p.classList.toggle('active', idx === i));
          pin.setPointerCapture(e.pointerId);
        });
      });
      stage.addEventListener('pointermove', (e) => {
        if (dragIdx < 0) return;
        idle.markInput();
        const r = track.getBoundingClientRect();
        stops[dragIdx].set(FORMA.clamp((e.clientX - r.left) / r.width, 0.02, 0.98));
      });
      window.addEventListener('pointerup', () => { dragIdx = -1; });

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          stops[0].set(0.14 + Math.sin(elapsed * 0.9) * 0.09);
          stops[1].set(0.5 + Math.sin(elapsed * 1.35) * 0.24);
          stops[2].set(0.86 + Math.cos(elapsed * 0.8) * 0.09);
        }
        const vals = stops.map((s) => s.step(dt));
        pins.forEach((p, i) => { p.style.left = (vals[i] * 100).toFixed(2) + '%'; });

        const sorted = vals.map((v, i) => ({ v, c: colors[i] })).sort((a, b) => a.v - b.v);
        const list = sorted.map((s) => s.c + ' ' + Math.round(s.v * 100) + '%').join(', ');
        const angle = Number(FORMA.params.angle) || 118;
        const isRad = FORMA.params.style === 'radial';
        prev.style.background = isRad ? ('radial-gradient(circle at 38% 36%, ' + list + ')') : ('linear-gradient(' + angle + 'deg, ' + list + ')');
        track.style.background = 'linear-gradient(90deg, ' + list + ')';
        badge.textContent = (isRad ? 'RADIAL' : 'LINEAR · ' + angle + '°');
        foot.textContent = 'STOP ' + (active + 1) + ' · ' + Math.round(vals[active] * 100) + '% · ' + colors[active];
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
    summaryZh: '三行专业图层检查器，内置平滑睁闭眼显隐图标与弹跳挂锁微交互状态。',
    summaryEn: 'Three inspector layer rows featuring crisp animated eye visibility and padlock lock micro-states.',
    tags: ['设计工具', '暗黑质感'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '选中高亮', labelEn: 'Selection Color', type: 'color', defaultValue: '#38bdf8' },
      { key: 'compact', labelZh: '紧凑行高', labelEn: 'Compact Rows', type: 'toggle', defaultValue: false },
    ],
    html: `
      <div class="ll-panel" id="ll-panel">
        <div class="ll-head">
          <span class="mono">LAYERS · 3</span>
          <span class="mono" id="ll-meta">3 VISIBLE · 1 LOCKED</span>
        </div>
        <div class="ll-list" id="ll-list"></div>
      </div>
    `,
    css: `
      .ll-panel {
        width: 358px; background: var(--card-bg); border: 1px solid var(--line);
        border-radius: 16px; padding: 12px;
        box-shadow: 0 18px 44px rgba(0,0,0,0.42);
      }
      [data-theme="light"] .ll-panel { box-shadow: 0 12px 28px rgba(0,0,0,0.08); }
      .ll-head {
        display: flex; justify-content: space-between; font-size: 10px;
        color: var(--ink-3); padding: 2px 6px 10px; border-bottom: 1px solid var(--line);
        margin-bottom: 8px;
      }
      .ll-list { display: flex; flex-direction: column; gap: 6px; }
      .ll-row {
        display: flex; align-items: center; gap: 10px; padding: 10px 10px;
        border-radius: 11px; background: var(--card-surface);
        border: 1px solid transparent; cursor: pointer;
        transition: background-color 180ms ease, border-color 180ms ease, opacity 200ms ease, padding 200ms ease;
      }
      .ll-panel.compact .ll-row { padding: 7px 10px; }
      .ll-row.selected {
        border-color: color-mix(in srgb, var(--accent) 55%, transparent);
        background: color-mix(in srgb, var(--accent) 12%, var(--card-surface));
      }
      .ll-row.hidden-layer .ll-info { opacity: 0.42; }
      .ll-thumb {
        width: 24px; height: 24px; border-radius: 7px; flex-shrink: 0;
        border: 1px solid rgba(255,255,255,0.2);
      }
      .ll-info { flex: 1; min-width: 0; transition: opacity 180ms ease; }
      .ll-name { font-size: 12.5px; font-weight: 600; color: var(--ink); }
      .ll-type { font-size: 10px; color: var(--ink-3); }
      .ll-act {
        width: 28px; height: 28px; border-radius: 8px; border: 1px solid var(--line);
        background: var(--card-bg); color: var(--ink-2); cursor: pointer;
        display: grid; place-items: center; transition: transform 140ms ease, color 160ms ease, border-color 160ms ease;
      }
      .ll-act:active { transform: scale(0.9); }
      .ll-act.on-lock { color: #ff9f0a; border-color: rgba(255,159,10,0.45); }
      .ll-act.off-eye { color: var(--ink-3); opacity: 0.65; }
      .ll-slash { stroke-dasharray: 22; stroke-dashoffset: 22; transition: stroke-dashoffset 220ms cubic-bezier(0.22,1,0.36,1); }
      .ll-act.off-eye .ll-slash { stroke-dashoffset: 0; }
      .ll-shackle { transition: transform 240ms cubic-bezier(0.34,1.5,0.64,1); transform-origin: 12px 9px; }
      .ll-act:not(.on-lock) .ll-shackle { transform: translateY(-2.4px) rotate(-14deg); }
    `,
    js: `
      const panel = document.getElementById('ll-panel');
      const list = document.getElementById('ll-list');
      const meta = document.getElementById('ll-meta');
      const idle = FORMA.createIdleController(panel, 2800);

      const layers = [
        { name: 'Hero Glass Card', type: 'FRAME · 320×200', bg: 'linear-gradient(135deg,#38bdf8,#6366f1)', visible: true, locked: false },
        { name: 'Ambient Rim Light', type: 'EFFECT · BLUR 48', bg: 'linear-gradient(135deg,#f472b6,#fb923c)', visible: true, locked: true },
        { name: 'Vector Mask Path', type: 'BOOLEAN · EVENODD', bg: 'linear-gradient(135deg,#34d399,#0d9488)', visible: true, locked: false },
      ];
      let selected = 0;

      function render() {
        panel.classList.toggle('compact', Boolean(FORMA.params.compact));
        list.innerHTML = '';
        layers.forEach((l, i) => {
          const row = document.createElement('div');
          row.className = 'll-row' + (i === selected ? ' selected' : '') + (l.visible ? '' : ' hidden-layer');
          row.innerHTML =
            '<div class="ll-thumb" style="background:' + l.bg + '"></div>' +
            '<div class="ll-info"><div class="ll-name">' + l.name + '</div><div class="ll-type mono">' + l.type + '</div></div>' +
            '<button class="ll-act' + (l.locked ? ' on-lock' : '') + '" data-act="lock" title="Lock">' +
              '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">' +
                '<path class="ll-shackle" d="M8 10V7a4 4 0 0 1 8 0v3"/>' +
                '<rect x="5" y="10" width="14" height="10" rx="2.5"/>' +
              '</svg>' +
            '</button>' +
            '<button class="ll-act' + (l.visible ? '' : ' off-eye') + '" data-act="eye" title="Visibility">' +
              '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">' +
                '<path d="M2 12s3.8-6 10-6 10 6 10 6-3.8 6-10 6-10-6-10-6Z"/>' +
                '<circle cx="12" cy="12" r="2.6"/>' +
                '<line class="ll-slash" x1="4" y1="4" x2="20" y2="20"/>' +
              '</svg>' +
            '</button>';
          row.addEventListener('click', (e) => {
            idle.markInput();
            const btn = e.target.closest('button');
            if (btn) {
              if (btn.dataset.act === 'lock') l.locked = !l.locked;
              if (btn.dataset.act === 'eye') l.visible = !l.visible;
            } else {
              selected = i;
            }
            render();
          });
          list.appendChild(row);
        });
        const vCount = layers.filter((x) => x.visible).length;
        const lCount = layers.filter((x) => x.locked).length;
        meta.textContent = vCount + ' VISIBLE · ' + lCount + ' LOCKED';
      }
      render();
      FORMA.onUpdate(render);

      let stepIdx = 0, lastT = 0;
      FORMA.createLoop(({ elapsed }) => {
        if (idle.idle && elapsed - lastT > 1.35) {
          lastT = elapsed;
          const act = stepIdx % 4;
          if (act === 0) { selected = (selected + 1) % 3; }
          else if (act === 1) { layers[selected].locked = !layers[selected].locked; }
          else if (act === 2) { layers[selected].visible = !layers[selected].visible; }
          else { layers[selected].visible = true; }
          stepIdx++;
          render();
        }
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
    summaryZh: '左对齐、居中、右对齐与均分工具胶囊，驱动下方画板滑块以真实弹簧物理切换排布。',
    summaryEn: 'Left/Center/Right/Distribute toolbar pill driving live spring layout transitions on mini artboard blocks.',
    tags: ['设计工具', '弹簧动画'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'light',
    params: [
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 260, min: 120, max: 460, step: 10 },
      { key: 'accent', labelZh: '强调色', labelEn: 'Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'showGuides', labelZh: '对齐线提示', labelEn: 'Guide Line', type: 'toggle', defaultValue: true },
    ],
    html: `
      <div class="at-wrap" id="at-wrap">
        <div class="at-pill">
          <button class="at-btn active" data-m="left" title="Align Left">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><rect x="2" y="2" width="1.5" height="12" rx=".7"/><rect x="5" y="4" width="9" height="3" rx="1"/><rect x="5" y="9" width="6" height="3" rx="1"/></svg>
          </button>
          <button class="at-btn" data-m="center" title="Align Center">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><rect x="7.25" y="2" width="1.5" height="12" rx=".7"/><rect x="3" y="4" width="10" height="3" rx="1"/><rect x="4.5" y="9" width="7" height="3" rx="1"/></svg>
          </button>
          <button class="at-btn" data-m="right" title="Align Right">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><rect x="12.5" y="2" width="1.5" height="12" rx=".7"/><rect x="2" y="4" width="9" height="3" rx="1"/><rect x="5" y="9" width="6" height="3" rx="1"/></svg>
          </button>
          <button class="at-btn" data-m="dist" title="Distribute">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><rect x="2" y="3" width="2.5" height="10" rx="1"/><rect x="6.75" y="4.5" width="2.5" height="7" rx="1"/><rect x="11.5" y="3" width="2.5" height="10" rx="1"/></svg>
          </button>
        </div>
        <div class="at-stage">
          <div class="at-guide" id="at-guide"></div>
          <div class="at-blk" id="at-b0" style="width:120px;background:var(--accent)"></div>
          <div class="at-blk" id="at-b1" style="width:78px;background:#6366f1"></div>
          <div class="at-blk" id="at-b2" style="width:154px;background:#10b981"></div>
          <div class="at-blk" id="at-b3" style="width:92px;background:#f59e0b"></div>
        </div>
      </div>
    `,
    css: `
      .at-wrap {
        width: 364px; display: flex; flex-direction: column; align-items: center; gap: 12px;
      }
      .at-pill {
        display: flex; gap: 4px; padding: 5px; border-radius: 14px;
        background: var(--card-bg); border: 1px solid var(--line);
        box-shadow: 0 8px 22px rgba(0,0,0,0.08);
      }
      [data-theme="dark"] .at-pill { box-shadow: 0 10px 28px rgba(0,0,0,0.4); }
      .at-btn {
        width: 38px; height: 32px; border-radius: 9px; border: none;
        background: transparent; color: var(--ink-2); cursor: pointer;
        display: grid; place-items: center; transition: all 160ms ease;
      }
      .at-btn.active { background: var(--accent); color: #fff; }
      .at-stage {
        position: relative; width: 356px; height: 158px; border-radius: 16px;
        background: var(--card-bg); border: 1px solid var(--line);
        box-shadow: 0 12px 30px rgba(0,0,0,0.07); overflow: hidden;
      }
      .at-guide {
        position: absolute; top: 12px; bottom: 12px; width: 1.5px;
        background: #ff2d55; opacity: 0.7; transition: left 240ms cubic-bezier(0.22,1,0.36,1), opacity 180ms ease;
      }
      .at-blk {
        position: absolute; height: 22px; border-radius: 7px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.12);
      }
    `,
    js: `
      const wrap = document.getElementById('at-wrap');
      const btns = Array.from(stage.querySelectorAll('.at-btn'));
      const guide = document.getElementById('at-guide');
      const idle = FORMA.createIdleController(wrap, 2500);

      const SW = 356, PAD = 22;
      const widths = [120, 78, 154, 92];
      const blocks = widths.map((w, i) => ({
        el: document.getElementById('at-b' + i),
        w,
        sx: new FORMA.Spring(PAD, { stiffness: 260, damping: 22 }),
        sy: new FORMA.Spring(22 + i * 32, { stiffness: 260, damping: 22 }),
      }));

      const modes = ['left', 'center', 'right', 'dist'];
      let mode = 'left';

      function setMode(m) {
        mode = m;
        btns.forEach((b) => b.classList.toggle('active', b.dataset.m === m));
        blocks.forEach((b, i) => {
          const y = 22 + i * 32;
          b.sy.set(y);
          if (m === 'left') b.sx.set(PAD);
          else if (m === 'center') b.sx.set((SW - b.w) / 2);
          else if (m === 'right') b.sx.set(SW - PAD - b.w);
          else {
            // Staggered horizontal distribution across stage
            const t = i / (blocks.length - 1);
            b.sx.set(PAD + t * (SW - PAD * 2 - b.w));
          }
        });
        if (m === 'left') { guide.style.left = PAD + 'px'; guide.style.opacity = '0.75'; }
        else if (m === 'center') { guide.style.left = (SW / 2) + 'px'; guide.style.opacity = '0.75'; }
        else if (m === 'right') { guide.style.left = (SW - PAD) + 'px'; guide.style.opacity = '0.75'; }
        else { guide.style.opacity = '0'; }
      }
      setMode('left');
      btns.forEach((b) => b.addEventListener('click', () => { idle.markInput(); setMode(b.dataset.m); }));
      wrap.querySelector('.at-stage').addEventListener('click', () => {
        idle.markInput();
        setMode(modes[(modes.indexOf(mode) + 1) % modes.length]);
      });

      let lastFlip = -1.15;
      FORMA.createLoop(({ dt, elapsed }) => {
        const k = Number(FORMA.params.stiffness) || 260;
        if (FORMA.params.showGuides === false) guide.style.opacity = '0';
        if (idle.idle && elapsed - lastFlip > 1.75) {
          lastFlip = elapsed;
          setMode(modes[(modes.indexOf(mode) + 1) % modes.length]);
        }
        blocks.forEach((b) => {
          b.sx.stiffness = k; b.sy.stiffness = k;
          const x = b.sx.step(dt), y = b.sy.step(dt);
          b.el.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0)';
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
    summaryZh: '精密描边滑控胶囊，实时无级调节 SVG 矢量路径粗细（0.5px–6.0px）与端点样式。',
    summaryEn: 'Precision scrubber pill dynamically adjusting SVG vector stroke weight (0.5px–6.0px) and cap geometry.',
    tags: ['设计工具'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'light',
    params: [
      { key: 'weight', labelZh: '描边粗细', labelEn: 'Stroke Width', type: 'range', defaultValue: 2.5, min: 0.5, max: 6, step: 0.1, unit: 'px' },
      { key: 'accent', labelZh: '描边颜色', labelEn: 'Stroke Color', type: 'color', defaultValue: '#007aff' },
      { key: 'roundCap', labelZh: '圆头端点', labelEn: 'Round Caps', type: 'toggle', defaultValue: true },
    ],
    html: `
      <div class="sw-card" id="sw-card">
        <div class="sw-preview">
          <svg width="240" height="110" viewBox="0 0 240 110" fill="none">
            <path id="sw-path" d="M22 76 C 58 14, 108 14, 120 55 C 132 96, 182 96, 218 34" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round" />
            <circle id="sw-c1" cx="120" cy="55" r="24" stroke="var(--ink)" stroke-opacity="0.7" stroke-width="2.5" />
            <circle cx="22" cy="76" r="3.5" fill="var(--accent)" />
            <circle cx="218" cy="34" r="3.5" fill="var(--accent)" />
          </svg>
        </div>
        <div class="sw-pill" id="sw-pill">
          <span class="sw-lbl mono">STROKE</span>
          <div class="sw-track" id="sw-track">
            <div class="sw-fill" id="sw-fill"></div>
            <div class="sw-thumb" id="sw-thumb"></div>
          </div>
          <span class="sw-val mono" id="sw-val">2.5px</span>
        </div>
      </div>
    `,
    css: `
      .sw-card {
        width: 360px; background: var(--card-bg); border: 1px solid var(--line);
        border-radius: 18px; padding: 14px;
        box-shadow: 0 12px 32px rgba(0,0,0,0.08);
      }
      [data-theme="dark"] .sw-card { box-shadow: 0 16px 40px rgba(0,0,0,0.45); }
      .sw-preview {
        height: 124px; border-radius: 12px; background: var(--card-surface);
        border: 1px solid var(--line); display: grid; place-items: center;
      }
      .sw-pill {
        margin-top: 12px; display: flex; align-items: center; gap: 10px;
        padding: 8px 12px; border-radius: 99px; background: var(--card-surface);
        border: 1px solid var(--line); touch-action: none; cursor: ew-resize;
      }
      .sw-lbl { font-size: 10px; font-weight: 700; color: var(--ink-3); }
      .sw-track {
        flex: 1; height: 6px; border-radius: 99px; background: var(--line); position: relative;
      }
      .sw-fill { position: absolute; inset: 0 auto 0 0; border-radius: 99px; background: var(--accent); }
      .sw-thumb {
        position: absolute; top: 50%; width: 16px; height: 16px; border-radius: 50%;
        background: #fff; border: 2px solid var(--accent);
        transform: translate(-50%, -50%); box-shadow: 0 2px 6px rgba(0,0,0,0.2);
      }
      .sw-val { width: 42px; text-align: right; font-size: 12px; font-weight: 700; color: var(--ink); }
    `,
    js: `
      const card = document.getElementById('sw-card');
      const pill = document.getElementById('sw-pill');
      const track = document.getElementById('sw-track');
      const fill = document.getElementById('sw-fill');
      const thumb = document.getElementById('sw-thumb');
      const valEl = document.getElementById('sw-val');
      const path = document.getElementById('sw-path');
      const c1 = document.getElementById('sw-c1');
      const idle = FORMA.createIdleController(card, 2400);

      const spW = new FORMA.Spring(Number(FORMA.params.weight) || 2.5, { stiffness: 240, damping: 24 });
      let down = false;
      function scrub(e) {
        const r = track.getBoundingClientRect();
        const t = FORMA.clamp((e.clientX - r.left) / r.width, 0, 1);
        spW.set(0.5 + t * 5.5);
      }
      pill.addEventListener('pointerdown', (e) => { down = true; idle.markInput(); pill.setPointerCapture(e.pointerId); scrub(e); });
      pill.addEventListener('pointermove', (e) => { if (down) { idle.markInput(); scrub(e); } });
      window.addEventListener('pointerup', () => { down = false; });

      FORMA.onUpdate(({ reason, params }) => {
        if (reason === 'params' || reason === 'reset') spW.set(Number(params.weight) || 2.5);
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          spW.set(3.25 + Math.sin(elapsed * 1.35) * 2.65);
        }
        const w = spW.step(dt);
        const pct = ((w - 0.5) / 5.5) * 100;
        const cap = FORMA.params.roundCap === false ? 'butt' : 'round';
        path.setAttribute('stroke-width', w.toFixed(2));
        path.setAttribute('stroke-linecap', cap);
        c1.setAttribute('stroke-width', (w * 0.72).toFixed(2));
        fill.style.width = pct + '%';
        thumb.style.left = pct + '%';
        valEl.textContent = w.toFixed(1) + 'px';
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
    summaryZh: '圆形方向光源调节盘，拖拽旋转高仿真多层柔光投影与卡片高光边缘。',
    summaryEn: 'Circular directional azimuth pad rotating realistic multi-layer soft drop shadows around an elevated card.',
    tags: ['设计工具', '光学材质'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'light',
    params: [
      { key: 'elevation', labelZh: '阴影偏移', labelEn: 'Elevation', type: 'range', defaultValue: 20, min: 8, max: 34, step: 1, unit: 'px' },
      { key: 'blur', labelZh: '模糊半径', labelEn: 'Blur', type: 'range', defaultValue: 28, min: 10, max: 48, step: 2, unit: 'px' },
      { key: 'accent', labelZh: '光源色', labelEn: 'Sun Color', type: 'color', defaultValue: '#ff9500' },
    ],
    html: `
      <div class="sa-wrap" id="sa-wrap">
        <div class="sa-stage">
          <div class="sa-tile" id="sa-tile">
            <span class="sa-tile-lbl mono" id="sa-offset">X 14 · Y 14</span>
          </div>
        </div>
        <div class="sa-pad-box">
          <div class="sa-pad" id="sa-pad">
            <div class="sa-ray" id="sa-ray"></div>
            <div class="sa-sun" id="sa-sun"></div>
            <div class="sa-deg mono" id="sa-deg">135°</div>
          </div>
          <div class="sa-cap mono">LIGHT AZIMUTH</div>
        </div>
      </div>
    `,
    css: `
      .sa-wrap {
        display: flex; align-items: center; gap: 22px; padding: 18px 22px;
        background: var(--card-bg); border: 1px solid var(--line);
        border-radius: 20px; box-shadow: 0 12px 32px rgba(0,0,0,0.08);
      }
      [data-theme="dark"] .sa-wrap { box-shadow: 0 16px 40px rgba(0,0,0,0.45); }
      .sa-stage {
        width: 176px; height: 176px; border-radius: 16px;
        background: var(--card-surface); border: 1px solid var(--line);
        display: grid; place-items: center;
      }
      .sa-tile {
        width: 96px; height: 96px; border-radius: 18px;
        background: var(--card-bg); border: 1px solid var(--line-strong);
        display: flex; align-items: flex-end; justify-content: center; padding-bottom: 10px;
      }
      .sa-tile-lbl { font-size: 9px; color: var(--ink-3); font-weight: 600; }
      .sa-pad-box { display: flex; flex-direction: column; align-items: center; gap: 8px; }
      .sa-pad {
        position: relative; width: 126px; height: 126px; border-radius: 50%;
        background: var(--card-surface); border: 1px solid var(--line-strong);
        cursor: grab; touch-action: none; display: grid; place-items: center;
      }
      .sa-pad:active { cursor: grabbing; }
      .sa-ray {
        position: absolute; left: 50%; top: 50%; width: 46px; height: 2px;
        background: linear-gradient(90deg, transparent, var(--accent));
        transform-origin: 0 50%; pointer-events: none;
      }
      .sa-sun {
        position: absolute; width: 18px; height: 18px; border-radius: 50%;
        background: var(--accent); border: 2.5px solid #fff;
        box-shadow: 0 2px 10px rgba(255,149,0,0.45);
        transform: translate(-50%, -50%); pointer-events: none;
      }
      .sa-deg { font-size: 13px; font-weight: 700; color: var(--ink); pointer-events: none; }
      .sa-cap { font-size: 9px; color: var(--ink-3); letter-spacing: 0.08em; }
    `,
    js: `
      const pad = document.getElementById('sa-pad');
      const sun = document.getElementById('sa-sun');
      const ray = document.getElementById('sa-ray');
      const degEl = document.getElementById('sa-deg');
      const tile = document.getElementById('sa-tile');
      const offEl = document.getElementById('sa-offset');
      const idle = FORMA.createIdleController(pad, 2400);

      let angle = -0.75; // radians (light source position)
      const spAng = new FORMA.Spring(angle, { stiffness: 220, damping: 24 });
      let down = false;

      function setAngle(e) {
        const r = pad.getBoundingClientRect();
        const a = Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2));
        // Shortest angular delta
        let diff = a - spAng.target;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        spAng.set(spAng.target + diff);
      }
      pad.addEventListener('pointerdown', (e) => { down = true; idle.markInput(); pad.setPointerCapture(e.pointerId); setAngle(e); });
      pad.addEventListener('pointermove', (e) => { if (down) { idle.markInput(); setAngle(e); } });
      window.addEventListener('pointerup', () => { down = false; });

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          spAng.set(spAng.target + dt * 0.95);
        }
        const a = spAng.step(dt);
        const rad = 46;
        sun.style.left = (63 + Math.cos(a) * rad) + 'px';
        sun.style.top = (63 + Math.sin(a) * rad) + 'px';
        ray.style.transform = 'rotate(' + a + 'rad)';

        const elev = Number(FORMA.params.elevation) || 20;
        const blur = Number(FORMA.params.blur) || 28;
        const sx = -Math.cos(a) * elev;
        const sy = -Math.sin(a) * elev;
        const dark = FORMA.theme === 'dark';
        const op1 = dark ? 0.65 : 0.22;
        const op2 = dark ? 0.45 : 0.12;
        tile.style.boxShadow =
          sx.toFixed(1) + 'px ' + sy.toFixed(1) + 'px ' + blur + 'px rgba(0,0,0,' + op1 + '), ' +
          (sx * 0.35).toFixed(1) + 'px ' + (sy * 0.35).toFixed(1) + 'px ' + (blur * 0.35).toFixed(0) + 'px rgba(0,0,0,' + op2 + '), ' +
          'inset ' + (Math.cos(a) * 2).toFixed(1) + 'px ' + (Math.sin(a) * 2).toFixed(1) + 'px 0 rgba(255,255,255,' + (dark ? 0.16 : 0.85) + ')';

        const deg = Math.round(((a * 180 / Math.PI) % 360 + 360) % 360);
        degEl.textContent = deg + '°';
        offEl.textContent = 'X ' + Math.round(sx) + ' · Y ' + Math.round(sy);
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
    summaryZh: '双光学发光圆盘实时叠加，支持 Normal / Multiply / Screen / Difference 四种混合模式。',
    summaryEn: 'Overlapping luminous discs previewing Normal, Multiply, Screen, and Difference optical blend modes.',
    tags: ['设计工具', '光学材质'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'dark',
    params: [
      {
        key: 'mode', labelZh: '混合模式', labelEn: 'Blend Mode', type: 'select', defaultValue: 'screen',
        options: [
          { value: 'normal', labelZh: '正常 Normal', labelEn: 'Normal' },
          { value: 'multiply', labelZh: '正片叠底 Multiply', labelEn: 'Multiply' },
          { value: 'screen', labelZh: '滤色 Screen', labelEn: 'Screen' },
          { value: 'difference', labelZh: '差值 Difference', labelEn: 'Difference' },
        ],
      },
      { key: 'overlap', labelZh: '重叠距离', labelEn: 'Overlap', type: 'range', defaultValue: 36, min: 8, max: 66, step: 2, unit: 'px' },
    ],
    html: `
      <div class="bm-card" id="bm-card">
        <div class="bm-stage" id="bm-stage">
          <div class="bm-disc bm-a" id="bm-a"></div>
          <div class="bm-disc bm-b" id="bm-b"></div>
          <span class="bm-tag mono" id="bm-tag">MIX-BLEND: SCREEN</span>
        </div>
        <div class="bm-modes">
          <button class="bm-btn" data-m="normal">Normal</button>
          <button class="bm-btn" data-m="multiply">Multiply</button>
          <button class="bm-btn active" data-m="screen">Screen</button>
          <button class="bm-btn" data-m="difference">Diff</button>
        </div>
      </div>
    `,
    css: `
      .bm-card {
        width: 364px; background: var(--card-bg); border: 1px solid var(--line);
        border-radius: 18px; padding: 12px;
        box-shadow: 0 18px 46px rgba(0,0,0,0.45);
      }
      [data-theme="light"] .bm-card { box-shadow: 0 12px 30px rgba(0,0,0,0.08); }
      .bm-stage {
        position: relative; height: 162px; border-radius: 13px;
        background: radial-gradient(circle at 50% 50%, #1d2230, #0c0d12);
        border: 1px solid var(--line); overflow: hidden; cursor: ew-resize;
        isolation: isolate; touch-action: none;
      }
      [data-theme="light"] .bm-stage { background: radial-gradient(circle at 50% 50%, #eef2f7, #dde3ec); }
      .bm-disc {
        position: absolute; top: 50%; left: 50%; width: 108px; height: 108px;
        border-radius: 50%; pointer-events: none;
      }
      .bm-a { background: radial-gradient(circle at 35% 35%, #38bdf8, #2563eb); }
      .bm-b { background: radial-gradient(circle at 65% 35%, #fb7185, #f59e0b); }
      .bm-tag {
        position: absolute; left: 10px; top: 10px; font-size: 9px; font-weight: 700;
        color: rgba(255,255,255,0.75); background: rgba(0,0,0,0.38);
        padding: 3px 7px; border-radius: 6px;
      }
      .bm-modes {
        display: grid; grid-template-columns: repeat(4, 1fr); gap: 5px; margin-top: 10px;
      }
      .bm-btn {
        border: 1px solid var(--line); background: var(--card-surface); color: var(--ink-2);
        font-size: 11px; font-weight: 600; padding: 6px 0; border-radius: 9px; cursor: pointer;
        transition: all 160ms ease;
      }
      .bm-btn.active { background: var(--accent); color: #fff; border-color: transparent; }
    `,
    js: `
      const card = document.getElementById('bm-card');
      const stg = document.getElementById('bm-stage');
      const da = document.getElementById('bm-a'), db = document.getElementById('bm-b');
      const tag = document.getElementById('bm-tag');
      const btns = Array.from(stage.querySelectorAll('.bm-btn'));
      const idle = FORMA.createIdleController(card, 2600);

      const modes = ['normal', 'multiply', 'screen', 'difference'];
      let cur = String(FORMA.params.mode || 'screen');
      const spSep = new FORMA.Spring(Number(FORMA.params.overlap) || 36, { stiffness: 200, damping: 22 });

      function setMode(m) {
        cur = m;
        db.style.mixBlendMode = m;
        tag.textContent = 'MIX-BLEND: ' + m.toUpperCase();
        btns.forEach((b) => b.classList.toggle('active', b.dataset.m === m));
      }
      setMode(cur);
      btns.forEach((b) => b.addEventListener('click', () => { idle.markInput(); setMode(b.dataset.m); }));

      let down = false;
      stg.addEventListener('pointerdown', (e) => { down = true; idle.markInput(); stg.setPointerCapture(e.pointerId); });
      stg.addEventListener('pointermove', (e) => {
        if (!down) return;
        idle.markInput();
        const r = stg.getBoundingClientRect();
        const dx = Math.abs(e.clientX - (r.left + r.width / 2));
        spSep.set(FORMA.clamp(dx * 0.65, 6, 72));
      });
      window.addEventListener('pointerup', () => { down = false; });

      FORMA.onUpdate(({ reason, params }) => {
        if (reason === 'params' || reason === 'reset') {
          setMode(String(params.mode || 'screen'));
          spSep.set(Number(params.overlap) || 36);
        }
      });

      let lastM = 0;
      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          spSep.set(34 + Math.sin(elapsed * 1.4) * 22);
          if (elapsed - lastM > 2.4) {
            lastM = elapsed;
            setMode(modes[(modes.indexOf(cur) + 1) % modes.length]);
          }
        }
        const sep = spSep.step(dt);
        const bob = Math.sin(elapsed * 1.9) * 5;
        da.style.transform = 'translate(calc(-50% - ' + sep.toFixed(1) + 'px), calc(-50% + ' + bob.toFixed(1) + 'px))';
        db.style.transform = 'translate(calc(-50% + ' + sep.toFixed(1) + 'px), calc(-50% - ' + bob.toFixed(1) + 'px))';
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
    summaryZh: '交互式画板方盒，向内或向外拖拽角点圆柄即可顺滑弯曲圆角半径并实时标注 px 值。',
    summaryEn: 'Interactive drafting square whose corner drag handle smoothly bends border-radius with tangent arcs and live px badge.',
    tags: ['设计工具', '微交互'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'light',
    params: [
      { key: 'maxRadius', labelZh: '最大圆角', labelEn: 'Max Radius', type: 'range', defaultValue: 64, min: 32, max: 74, step: 2, unit: 'px' },
      { key: 'accent', labelZh: '手柄颜色', labelEn: 'Handle Color', type: 'color', defaultValue: '#007aff' },
      { key: 'showArcs', labelZh: '曲率辅助圆', labelEn: 'Curvature Arcs', type: 'toggle', defaultValue: true },
    ],
    html: `
      <div class="cr-stage" id="cr-stage">
        <div class="cr-box" id="cr-box">
          <div class="cr-arc" id="cr-arc"></div>
          <div class="cr-center">
            <span class="cr-num mono" id="cr-num">24px</span>
            <span class="cr-sub mono">RADIUS</span>
          </div>
          <button class="cr-knob" id="cr-knob" aria-label="Drag corner radius"></button>
        </div>
      </div>
    `,
    css: `
      .cr-stage {
        width: 340px; height: 224px; border-radius: 18px;
        background: var(--card-bg); border: 1px solid var(--line);
        background-image: radial-gradient(var(--line-strong) 1px, transparent 1px);
        background-size: 16px 16px;
        display: grid; place-items: center; touch-action: none;
        box-shadow: 0 12px 32px rgba(0,0,0,0.08);
      }
      [data-theme="dark"] .cr-stage { box-shadow: 0 16px 40px rgba(0,0,0,0.45); }
      .cr-box {
        position: relative; width: 152px; height: 152px;
        background: color-mix(in srgb, var(--accent) 13%, var(--card-bg));
        border: 2px solid var(--accent);
        display: grid; place-items: center;
      }
      .cr-arc {
        position: absolute; left: 0; top: 0; border-radius: 50%;
        border: 1.5px dashed color-mix(in srgb, var(--accent) 60%, transparent);
        pointer-events: none;
      }
      .cr-center { text-align: center; pointer-events: none; }
      .cr-num { display: block; font-size: 22px; font-weight: 700; color: var(--ink); }
      .cr-sub { font-size: 9px; color: var(--ink-3); letter-spacing: 0.1em; }
      .cr-knob {
        position: absolute; width: 16px; height: 16px; border-radius: 50%;
        background: #fff; border: 2.5px solid var(--accent);
        box-shadow: 0 2px 8px rgba(0,0,0,0.22); cursor: nwse-resize;
        transform: translate(-50%, -50%); padding: 0;
      }
    `,
    js: `
      const stg = document.getElementById('cr-stage');
      const box = document.getElementById('cr-box');
      const arc = document.getElementById('cr-arc');
      const knob = document.getElementById('cr-knob');
      const num = document.getElementById('cr-num');
      const idle = FORMA.createIdleController(stg, 2400);

      const spR = new FORMA.Spring(26, { stiffness: 250, damping: 24 });
      let down = false;

      function updateFromPtr(e) {
        const rect = box.getBoundingClientRect();
        const dx = e.clientX - rect.left;
        const dy = e.clientY - rect.top;
        const d = (dx + dy) * 0.5;
        const maxR = Number(FORMA.params.maxRadius) || 64;
        spR.set(FORMA.clamp(d, 0, maxR));
      }
      knob.addEventListener('pointerdown', (e) => { down = true; idle.markInput(); knob.setPointerCapture(e.pointerId); });
      stg.addEventListener('pointerdown', (e) => { down = true; idle.markInput(); updateFromPtr(e); });
      stage.addEventListener('pointermove', (e) => { if (down) { idle.markInput(); updateFromPtr(e); } });
      window.addEventListener('pointerup', () => { down = false; });

      FORMA.createLoop(({ dt, elapsed }) => {
        const maxR = Number(FORMA.params.maxRadius) || 64;
        if (idle.idle) {
          spR.set((0.5 + 0.5 * Math.sin(elapsed * 1.25)) * maxR);
        }
        const r = FORMA.clamp(spR.step(dt), 0, maxR);
        box.style.borderRadius = r.toFixed(1) + 'px';
        const kp = Math.max(12, r);
        knob.style.left = kp + 'px'; knob.style.top = kp + 'px';
        if (FORMA.params.showArcs !== false && r > 4) {
          arc.style.opacity = '1';
          arc.style.width = (r * 2) + 'px'; arc.style.height = (r * 2) + 'px';
        } else {
          arc.style.opacity = '0';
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
    summaryZh: '透明通道棋盘格渐变滑控条，流畅调节上方图块透明度并实时显示百分比读数。',
    summaryEn: 'Alpha checkerboard gradient slider smoothly adjusting a layered tile opacity with tabular percentage readout.',
    tags: ['设计工具'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'light',
    params: [
      { key: 'opacity', labelZh: '初始透明度', labelEn: 'Opacity %', type: 'range', defaultValue: 74, min: 0, max: 100, step: 1, unit: '%' },
      { key: 'accent', labelZh: '图层主色', labelEn: 'Layer Color', type: 'color', defaultValue: '#6366f1' },
      {
        key: 'tilePattern', labelZh: '棋盘密度', labelEn: 'Checker Size', type: 'select', defaultValue: 'fine',
        options: [
          { value: 'fine', labelZh: '细腻', labelEn: 'Fine' },
          { value: 'coarse', labelZh: '粗格', labelEn: 'Coarse' },
        ],
      },
    ],
    html: `
      <div class="op-card" id="op-card">
        <div class="op-stage checker" id="op-stage">
          <div class="op-tile" id="op-tile">
            <span class="op-icon">◆</span>
            <span class="op-name">Glass Layer</span>
          </div>
        </div>
        <div class="op-row">
          <span class="op-lbl mono">ALPHA</span>
          <div class="op-slider checker" id="op-slider">
            <div class="op-grad" id="op-grad"></div>
            <div class="op-thumb" id="op-thumb"></div>
          </div>
          <span class="op-pct mono" id="op-pct">74%</span>
        </div>
      </div>
    `,
    css: `
      .op-card {
        width: 364px; background: var(--card-bg); border: 1px solid var(--line);
        border-radius: 18px; padding: 14px;
        box-shadow: 0 12px 32px rgba(0,0,0,0.08);
      }
      [data-theme="dark"] .op-card { box-shadow: 0 16px 40px rgba(0,0,0,0.45); }
      .checker {
        background-image:
          linear-gradient(45deg, rgba(128,128,128,0.18) 25%, transparent 25%),
          linear-gradient(-45deg, rgba(128,128,128,0.18) 25%, transparent 25%),
          linear-gradient(45deg, transparent 75%, rgba(128,128,128,0.18) 75%),
          linear-gradient(-45deg, transparent 75%, rgba(128,128,128,0.18) 75%);
        background-size: 14px 14px;
        background-position: 0 0, 0 7px, 7px -7px, -7px 0;
      }
      .checker.coarse {
        background-size: 22px 22px;
        background-position: 0 0, 0 11px, 11px -11px, -11px 0;
      }
      .op-stage {
        height: 120px; border-radius: 12px; border: 1px solid var(--line);
        display: grid; place-items: center;
      }
      .op-tile {
        width: 148px; height: 76px; border-radius: 14px;
        background: var(--accent); color: #fff;
        display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px;
        box-shadow: 0 10px 24px rgba(0,0,0,0.16);
      }
      .op-icon { font-size: 18px; line-height: 1; }
      .op-name { font-size: 11px; font-weight: 600; }
      .op-row { display: flex; align-items: center; gap: 10px; margin-top: 13px; }
      .op-lbl { font-size: 10px; font-weight: 700; color: var(--ink-3); }
      .op-slider {
        flex: 1; height: 18px; border-radius: 99px; border: 1px solid var(--line-strong);
        position: relative; cursor: ew-resize; touch-action: none;
      }
      .op-grad {
        position: absolute; inset: 0; border-radius: 99px;
        background: linear-gradient(90deg, transparent, var(--accent));
      }
      .op-thumb {
        position: absolute; top: 50%; width: 22px; height: 22px; border-radius: 50%;
        background: #fff; border: 2.5px solid var(--accent);
        transform: translate(-50%, -50%); box-shadow: 0 2px 8px rgba(0,0,0,0.24);
      }
      .op-pct { width: 38px; text-align: right; font-size: 12px; font-weight: 700; color: var(--ink); }
    `,
    js: `
      const card = document.getElementById('op-card');
      const stg = document.getElementById('op-stage');
      const slider = document.getElementById('op-slider');
      const tile = document.getElementById('op-tile');
      const thumb = document.getElementById('op-thumb');
      const pctEl = document.getElementById('op-pct');
      const idle = FORMA.createIdleController(card, 2400);

      const spA = new FORMA.Spring((Number(FORMA.params.opacity) || 74) / 100, { stiffness: 250, damping: 24 });
      let down = false;
      function setPtr(e) {
        const r = slider.getBoundingClientRect();
        spA.set(FORMA.clamp((e.clientX - r.left) / r.width, 0, 1));
      }
      slider.addEventListener('pointerdown', (e) => { down = true; idle.markInput(); slider.setPointerCapture(e.pointerId); setPtr(e); });
      slider.addEventListener('pointermove', (e) => { if (down) { idle.markInput(); setPtr(e); } });
      window.addEventListener('pointerup', () => { down = false; });

      FORMA.onUpdate(({ reason, params }) => {
        if (reason === 'params' || reason === 'reset') {
          spA.set(FORMA.clamp((Number(params.opacity) || 74) / 100, 0, 1));
        }
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const coarse = FORMA.params.tilePattern === 'coarse';
        stg.classList.toggle('coarse', coarse);
        slider.classList.toggle('coarse', coarse);
        if (idle.idle) {
          spA.set(0.5 + Math.sin(elapsed * 1.2) * 0.44);
        }
        const a = FORMA.clamp(spA.step(dt), 0, 1);
        tile.style.opacity = a.toFixed(3);
        thumb.style.left = (a * 100).toFixed(2) + '%';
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
    summaryZh: '带三分参考线的专业裁剪框，在 16:9、4:3、1:1、9:16 四种画幅间以弹簧物理平滑形变。',
    summaryEn: 'Rule-of-thirds crop frame with L-brackets morphing elastically across 16:9, 4:3, 1:1, and 9:16 aspect ratios.',
    tags: ['设计工具', '弹簧动画'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'dark',
    params: [
      {
        key: 'aspect', labelZh: '画幅比例', labelEn: 'Aspect Ratio', type: 'select', defaultValue: '16:9',
        options: [
          { value: '16:9', labelZh: '16:9 宽屏', labelEn: '16:9 Wide' },
          { value: '4:3', labelZh: '4:3 经典', labelEn: '4:3 Classic' },
          { value: '1:1', labelZh: '1:1 方形', labelEn: '1:1 Square' },
          { value: '9:16', labelZh: '9:16 竖屏', labelEn: '9:16 Portrait' },
        ],
      },
      { key: 'showThirds', labelZh: '三分辅助线', labelEn: 'Rule of Thirds', type: 'toggle', defaultValue: true },
      { key: 'accent', labelZh: '框线高亮', labelEn: 'Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="ca-card" id="ca-card">
        <div class="ca-viewport">
          <div class="ca-photo"></div>
          <div class="ca-frame" id="ca-frame">
            <div class="ca-thirds" id="ca-thirds"><i></i><i></i><b></b><b></b></div>
            <span class="ca-c tl"></span><span class="ca-c tr"></span>
            <span class="ca-c bl"></span><span class="ca-c br"></span>
            <span class="ca-dim mono" id="ca-dim">16:9</span>
          </div>
        </div>
        <div class="ca-bar">
          <button class="ca-btn active" data-a="16:9">16:9</button>
          <button class="ca-btn" data-a="4:3">4:3</button>
          <button class="ca-btn" data-a="1:1">1:1</button>
          <button class="ca-btn" data-a="9:16">9:16</button>
        </div>
      </div>
    `,
    css: `
      .ca-card {
        width: 364px; background: var(--card-bg); border: 1px solid var(--line);
        border-radius: 18px; padding: 12px;
        box-shadow: 0 18px 46px rgba(0,0,0,0.45);
      }
      [data-theme="light"] .ca-card { box-shadow: 0 12px 30px rgba(0,0,0,0.08); }
      .ca-viewport {
        position: relative; width: 340px; height: 174px; border-radius: 12px;
        overflow: hidden; display: grid; place-items: center; background: #090a0f;
      }
      .ca-photo {
        position: absolute; inset: 0;
        background:
          radial-gradient(circle at 28% 36%, rgba(56,189,248,0.8), transparent 46%),
          radial-gradient(circle at 74% 64%, rgba(244,63,94,0.72), transparent 50%),
          linear-gradient(135deg, #111827, #1e1b4b 55%, #0f172a);
      }
      .ca-frame {
        position: relative; border: 1.5px solid rgba(255,255,255,0.92);
        box-shadow: 0 0 0 999px rgba(0,0,0,0.56);
        display: grid; place-items: center;
      }
      .ca-thirds { position: absolute; inset: 0; pointer-events: none; }
      .ca-thirds i, .ca-thirds b { position: absolute; background: rgba(255,255,255,0.28); }
      .ca-thirds i { top: 0; bottom: 0; width: 1px; }
      .ca-thirds i:nth-child(1) { left: 33.33%; } .ca-thirds i:nth-child(2) { left: 66.66%; }
      .ca-thirds b { left: 0; right: 0; height: 1px; }
      .ca-thirds b:nth-child(3) { top: 33.33%; } .ca-thirds b:nth-child(4) { top: 66.66%; }
      .ca-c { position: absolute; width: 12px; height: 12px; border: 2.5px solid var(--accent); }
      .ca-c.tl { left: -2px; top: -2px; border-right: 0; border-bottom: 0; }
      .ca-c.tr { right: -2px; top: -2px; border-left: 0; border-bottom: 0; }
      .ca-c.bl { left: -2px; bottom: -2px; border-right: 0; border-top: 0; }
      .ca-c.br { right: -2px; bottom: -2px; border-left: 0; border-top: 0; }
      .ca-dim {
        font-size: 11px; font-weight: 700; color: #fff;
        background: rgba(0,0,0,0.45); padding: 3px 8px; border-radius: 99px;
        backdrop-filter: blur(6px);
      }
      .ca-bar { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin-top: 10px; }
      .ca-btn {
        border: 1px solid var(--line); background: var(--card-surface); color: var(--ink-2);
        font-size: 11px; font-weight: 600; padding: 6px 0; border-radius: 9px; cursor: pointer;
        transition: all 160ms ease;
      }
      .ca-btn.active { background: var(--accent); color: #fff; border-color: transparent; }
    `,
    js: `
      const card = document.getElementById('ca-card');
      const frame = document.getElementById('ca-frame');
      const thirds = document.getElementById('ca-thirds');
      const dim = document.getElementById('ca-dim');
      const btns = Array.from(stage.querySelectorAll('.ca-btn'));
      const idle = FORMA.createIdleController(card, 2600);

      const specs = {
        '16:9': [248, 139],
        '4:3':  [196, 147],
        '1:1':  [146, 146],
        '9:16': [86, 152],
      };
      const keys = ['16:9', '4:3', '1:1', '9:16'];
      let cur = String(FORMA.params.aspect || '16:9');
      const spW = new FORMA.Spring(specs[cur][0], { stiffness: 220, damping: 20 });
      const spH = new FORMA.Spring(specs[cur][1], { stiffness: 220, damping: 20 });

      function setAspect(a) {
        if (!specs[a]) return;
        cur = a;
        spW.set(specs[a][0]); spH.set(specs[a][1]);
        dim.textContent = a;
        btns.forEach((b) => b.classList.toggle('active', b.dataset.a === a));
      }
      btns.forEach((b) => b.addEventListener('click', () => { idle.markInput(); setAspect(b.dataset.a); }));
      card.querySelector('.ca-viewport').addEventListener('click', () => {
        idle.markInput();
        setAspect(keys[(keys.indexOf(cur) + 1) % keys.length]);
      });
      FORMA.onUpdate(({ reason, params }) => {
        if (reason === 'params' || reason === 'reset') setAspect(String(params.aspect || '16:9'));
      });

      let last = -1.3;
      FORMA.createLoop(({ dt, elapsed }) => {
        thirds.style.opacity = FORMA.params.showThirds === false ? '0' : '1';
        if (idle.idle && elapsed - last > 1.85) {
          last = elapsed;
          setAspect(keys[(keys.indexOf(cur) + 1) % keys.length]);
        }
        const w = spW.step(dt), h = spH.step(dt);
        frame.style.width = w.toFixed(1) + 'px';
        frame.style.height = h.toFixed(1) + 'px';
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
    summaryZh: '三档视图密度切换器，以真实弹簧坐标过渡平滑重排紧凑、均衡与宽松网格图块。',
    summaryEn: 'Segmented density switcher smoothly spring-morphing preview tiles across Compact, Balanced, and Spacious grids.',
    tags: ['设计工具', '微交互'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'light',
    params: [
      {
        key: 'density', labelZh: '视图密度', labelEn: 'Density', type: 'select', defaultValue: 'balanced',
        options: [
          { value: 'compact', labelZh: '紧凑 Compact', labelEn: 'Compact' },
          { value: 'balanced', labelZh: '均衡 Balanced', labelEn: 'Balanced' },
          { value: 'spacious', labelZh: '宽松 Spacious', labelEn: 'Spacious' },
        ],
      },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 230, min: 110, max: 420, step: 10 },
      { key: 'accent', labelZh: '选中主色', labelEn: 'Accent', type: 'color', defaultValue: '#007aff' },
    ],
    html: `
      <div class="gd-card" id="gd-card">
        <div class="gd-seg">
          <button class="gd-btn" data-d="compact">Compact</button>
          <button class="gd-btn active" data-d="balanced">Balanced</button>
          <button class="gd-btn" data-d="spacious">Spacious</button>
        </div>
        <div class="gd-stage" id="gd-stage"></div>
      </div>
    `,
    css: `
      .gd-card {
        width: 364px; background: var(--card-bg); border: 1px solid var(--line);
        border-radius: 18px; padding: 12px;
        box-shadow: 0 12px 32px rgba(0,0,0,0.08);
      }
      [data-theme="dark"] .gd-card { box-shadow: 0 16px 40px rgba(0,0,0,0.45); }
      .gd-seg {
        display: grid; grid-template-columns: repeat(3, 1fr); gap: 4px; padding: 3px;
        border-radius: 11px; background: var(--card-surface); border: 1px solid var(--line);
        margin-bottom: 10px;
      }
      .gd-btn {
        border: none; background: transparent; color: var(--ink-2);
        font-size: 11px; font-weight: 600; padding: 6px 0; border-radius: 8px;
        cursor: pointer; transition: all 160ms ease;
      }
      .gd-btn.active { background: var(--accent); color: #fff; }
      .gd-stage {
        position: relative; width: 340px; height: 158px; border-radius: 12px;
        background: var(--card-surface); border: 1px solid var(--line); overflow: hidden;
      }
      .gd-tile {
        position: absolute; left: 0; top: 0; border-radius: 10px;
        border: 1px solid rgba(255,255,255,0.22);
        display: flex; align-items: flex-end; padding: 6px 8px;
        color: #fff; font-size: 9px; font-weight: 700;
        box-shadow: 0 6px 14px rgba(0,0,0,0.12);
      }
    `,
    js: `
      const card = document.getElementById('gd-card');
      const stg = document.getElementById('gd-stage');
      const btns = Array.from(stage.querySelectorAll('.gd-btn'));
      const idle = FORMA.createIdleController(card, 2600);

      const palette = [
        'linear-gradient(135deg,#0ea5e9,#2563eb)',
        'linear-gradient(135deg,#8b5cf6,#6366f1)',
        'linear-gradient(135deg,#ec4899,#f43f5e)',
        'linear-gradient(135deg,#f59e0b,#ea580c)',
        'linear-gradient(135deg,#10b981,#0d9488)',
        'linear-gradient(135deg,#64748b,#334155)',
      ];
      const tiles = palette.map((bg, i) => {
        const el = document.createElement('div');
        el.className = 'gd-tile mono';
        el.style.background = bg;
        el.textContent = '0' + (i + 1);
        stg.appendChild(el);
        return {
          el,
          x: new FORMA.Spring(0, { stiffness: 230, damping: 22 }),
          y: new FORMA.Spring(0, { stiffness: 230, damping: 22 }),
          w: new FORMA.Spring(90, { stiffness: 230, damping: 22 }),
          h: new FORMA.Spring(60, { stiffness: 230, damping: 22 }),
          op: new FORMA.Spring(1, { stiffness: 230, damping: 22 }),
        };
      });

      const order = ['compact', 'balanced', 'spacious'];
      let cur = String(FORMA.params.density || 'balanced');

      function applyLayout(mode, snap) {
        cur = mode;
        btns.forEach((b) => b.classList.toggle('active', b.dataset.d === mode));
        const W = 340, H = 158;
        const cfg = mode === 'compact'
          ? { cols: 6, rows: 1, pad: 8, gap: 6, count: 6 }
          : mode === 'balanced'
            ? { cols: 3, rows: 2, pad: 10, gap: 8, count: 6 }
            : { cols: 2, rows: 1, pad: 14, gap: 12, count: 2 };
        const tw = (W - cfg.pad * 2 - cfg.gap * (cfg.cols - 1)) / cfg.cols;
        const th = (H - cfg.pad * 2 - cfg.gap * (cfg.rows - 1)) / cfg.rows;

        tiles.forEach((t, i) => {
          const visible = i < cfg.count;
          const col = i % cfg.cols;
          const row = Math.floor(i / cfg.cols);
          const tx = visible ? cfg.pad + col * (tw + cfg.gap) : W / 2 - 20;
          const ty = visible ? cfg.pad + row * (th + cfg.gap) : H + 10;
          const wVal = visible ? tw : 40;
          const hVal = visible ? th : 40;
          if (snap) {
            t.x.snap(tx); t.y.snap(ty); t.w.snap(wVal); t.h.snap(hVal); t.op.snap(visible ? 1 : 0);
          } else {
            t.x.set(tx); t.y.set(ty); t.w.set(wVal); t.h.set(hVal); t.op.set(visible ? 1 : 0);
          }
        });
      }
      applyLayout(cur, true);
      btns.forEach((b) => b.addEventListener('click', () => { idle.markInput(); applyLayout(b.dataset.d, false); }));
      stg.addEventListener('click', () => {
        idle.markInput();
        applyLayout(order[(order.indexOf(cur) + 1) % order.length], false);
      });
      FORMA.onUpdate(({ reason, params }) => {
        if (reason === 'params' || reason === 'reset') applyLayout(String(params.density || 'balanced'), false);
      });

      let last = -1.35;
      FORMA.createLoop(({ dt, elapsed }) => {
        const k = Number(FORMA.params.stiffness) || 230;
        if (idle.idle && elapsed - last > 1.9) {
          last = elapsed;
          applyLayout(order[(order.indexOf(cur) + 1) % order.length], false);
        }
        tiles.forEach((t) => {
          t.x.stiffness = k; t.y.stiffness = k; t.w.stiffness = k; t.h.stiffness = k;
          const x = t.x.step(dt), y = t.y.step(dt), w = t.w.step(dt), h = t.h.step(dt), op = t.op.step(dt);
          t.el.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0)';
          t.el.style.width = Math.max(4, w).toFixed(1) + 'px';
          t.el.style.height = Math.max(4, h).toFixed(1) + 'px';
          t.el.style.opacity = FORMA.clamp(op, 0, 1).toFixed(2);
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
    titleEn: 'Optical Color Swatch Fan',
    summaryZh: '灵感源自潘通色卡的六叶片光学色扇，悬停或点击平滑展开并高亮色值与复制反馈。',
    summaryEn: 'Pantone-inspired 6-blade optical color deck fanning open smoothly on hover/click with live HEX readout.',
    tags: ['设计工具', '卡片'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'light',
    params: [
      { key: 'spread', labelZh: '展开角度', labelEn: 'Fan Spread', type: 'range', defaultValue: 18, min: 10, max: 24, step: 1, unit: '°' },
      {
        key: 'themeSet', labelZh: '色系套装', labelEn: 'Swatch Set', type: 'select', defaultValue: 'studio',
        options: [
          { value: 'studio', labelZh: '苹果光谱 Studio', labelEn: 'Studio' },
          { value: 'nordic', labelZh: '北欧冷调 Nordic', labelEn: 'Nordic' },
          { value: 'warm', labelZh: '胶片暖调 Warm', labelEn: 'Warm' },
        ],
      },
    ],
    html: `
      <div class="sd-wrap" id="sd-wrap">
        <div class="sd-deck" id="sd-deck"></div>
        <div class="sd-info">
          <div class="sd-chip" id="sd-chip"></div>
          <div>
            <div class="sd-name" id="sd-name">Cobalt 04</div>
            <div class="sd-hex mono" id="sd-hex">#007AFF</div>
          </div>
          <span class="sd-toast mono" id="sd-toast">TAP TO FAN</span>
        </div>
      </div>
    `,
    css: `
      .sd-wrap {
        width: 396px; height: 242px; position: relative;
        display: flex; flex-direction: column; align-items: center; justify-content: flex-end;
      }
      .sd-deck {
        position: relative; width: 320px; height: 176px;
        cursor: pointer;
      }
      .sd-blade {
        position: absolute; left: 118px; bottom: 10px;
        width: 82px; height: 146px; border-radius: 13px;
        background: var(--card-bg); border: 1px solid var(--line-strong);
        padding: 6px; transform-origin: 41px 132px;
        box-shadow: 0 10px 24px rgba(0,0,0,0.14);
        display: flex; flex-direction: column; justify-content: space-between;
        transition: box-shadow 180ms ease;
      }
      .sd-blade.active { box-shadow: 0 16px 34px rgba(0,0,0,0.24); }
      .sd-color {
        width: 100%; height: 96px; border-radius: 8px;
      }
      .sd-code { font-size: 9px; font-weight: 700; color: var(--ink); text-align: center; }
      .sd-rivet {
        width: 8px; height: 8px; border-radius: 50%; margin: 0 auto 2px;
        background: var(--line-strong); border: 1px solid var(--card-bg);
      }
      .sd-info {
        margin-top: 4px; display: flex; align-items: center; gap: 10px;
        padding: 7px 12px; border-radius: 99px; background: var(--card-bg);
        border: 1px solid var(--line); box-shadow: 0 6px 18px rgba(0,0,0,0.06);
      }
      .sd-chip { width: 18px; height: 18px; border-radius: 6px; border: 1px solid var(--line); }
      .sd-name { font-size: 11px; font-weight: 700; color: var(--ink); line-height: 1.1; }
      .sd-hex { font-size: 10px; color: var(--ink-2); }
      .sd-toast {
        margin-left: 8px; font-size: 9px; font-weight: 700; color: var(--accent);
        background: var(--card-surface); padding: 3px 7px; border-radius: 99px;
      }
    `,
    js: `
      const wrap = document.getElementById('sd-wrap');
      const deck = document.getElementById('sd-deck');
      const chip = document.getElementById('sd-chip');
      const nameEl = document.getElementById('sd-name');
      const hexEl = document.getElementById('sd-hex');
      const toast = document.getElementById('sd-toast');
      const idle = FORMA.createIdleController(wrap, 2600);

      const sets = {
        studio: [
          ['Crimson', '#FF3B30'], ['Amber', '#FF9500'], ['Emerald', '#34C759'],
          ['Cobalt', '#007AFF'], ['Indigo', '#5856D6'], ['Orchid', '#AF52DE']
        ],
        nordic: [
          ['Fjord', '#0F4C81'], ['Glacier', '#38BDF8'], ['Pine', '#0D9488'],
          ['Birch', '#94A3B8'], ['Slate', '#475569'], ['Frost', '#6366F1']
        ],
        warm: [
          ['Terracotta', '#EA580C'], ['Saffron', '#F59E0B'], ['Coral', '#FB7185'],
          ['Rosewood', '#BE123C'], ['Ochre', '#D97706'], ['Plum', '#7E22CE']
        ]
      };

      const blades = [];
      for (let i = 0; i < 6; i++) {
        const el = document.createElement('div');
        el.className = 'sd-blade';
        el.innerHTML = '<div class="sd-color"></div><div class="sd-code mono"></div><div class="sd-rivet"></div>';
        deck.appendChild(el);
        blades.push({
          el,
          colEl: el.children[0],
          codeEl: el.children[1],
          ang: new FORMA.Spring(0, { stiffness: 190, damping: 18 }),
          lift: new FORMA.Spring(0, { stiffness: 260, damping: 20 }),
        });
      }

      let open = true, activeIdx = 3, curSet = '';
      function loadSet(key) {
        if (curSet === key) return;
        curSet = key;
        const arr = sets[key] || sets.studio;
        blades.forEach((b, i) => {
          b.colEl.style.background = arr[i][1];
          b.codeEl.textContent = arr[i][1];
        });
        selectBlade(activeIdx, false);
      }

      function selectBlade(i, copied) {
        activeIdx = i;
        const arr = sets[curSet] || sets.studio;
        chip.style.background = arr[i][1];
        nameEl.textContent = arr[i][0] + ' 0' + (i + 1);
        hexEl.textContent = arr[i][1];
        toast.textContent = copied ? 'COPIED ' + arr[i][1] : (open ? 'FANNED · 6' : 'FOLDED');
        blades.forEach((b, idx) => b.el.classList.toggle('active', idx === i));
      }

      blades.forEach((b, i) => {
        b.el.addEventListener('pointerenter', () => { idle.markInput(); open = true; selectBlade(i, false); });
        b.el.addEventListener('click', (e) => {
          e.stopPropagation(); idle.markInput();
          if (!open) { open = true; selectBlade(i, false); }
          else { selectBlade(i, true); }
        });
      });
      deck.addEventListener('click', () => { idle.markInput(); open = !open; selectBlade(activeIdx, false); });

      loadSet(String(FORMA.params.themeSet || 'studio'));
      FORMA.onUpdate(({ params }) => loadSet(String(params.themeSet || 'studio')));

      let lastT = 0;
      FORMA.createLoop(({ dt, elapsed }) => {
        const spread = Number(FORMA.params.spread) || 18;
        if (idle.idle && elapsed - lastT > 1.4) {
          lastT = elapsed;
          if (!open) { open = true; }
          else {
            activeIdx = (activeIdx + 1) % 6;
            if (activeIdx === 0) open = !open;
          }
          selectBlade(activeIdx, false);
        }
        blades.forEach((b, i) => {
          const centered = i - 2.5;
          const targetAng = open ? centered * spread : centered * 2.2;
          const targetLift = open && i === activeIdx ? -14 : 0;
          b.ang.set(targetAng); b.lift.set(targetLift);
          const a = b.ang.step(dt), l = b.lift.step(dt);
          b.el.style.transform = 'rotate(' + a.toFixed(2) + 'deg) translateY(' + l.toFixed(1) + 'px)';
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
    summaryZh: '可拖拽中轴光学对比刮板，在单色 CAD 蓝图线框与全彩光学渲染图之间平滑刮擦切换。',
    summaryEn: 'Draggable optical split wipe smoothly comparing Monochrome CAD Blueprint against Full-Color Optical Render.',
    tags: ['设计工具', '光学材质'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'dark',
    params: [
      { key: 'split', labelZh: '初始位置', labelEn: 'Split %', type: 'range', defaultValue: 50, min: 10, max: 90, step: 1, unit: '%' },
      { key: 'accent', labelZh: '刮板主色', labelEn: 'Handle Color', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="dc-frame" id="dc-frame">
        <canvas id="dc-cv" width="384" height="224"></canvas>
        <span class="dc-lbl left mono">BLUEPRINT</span>
        <span class="dc-lbl right mono">OPTICAL RENDER</span>
        <div class="dc-bar" id="dc-bar">
          <div class="dc-knob">◀ ▶</div>
        </div>
      </div>
    `,
    css: `
      .dc-frame {
        position: relative; width: 384px; height: 224px; border-radius: 18px;
        overflow: hidden; border: 1px solid var(--line-strong);
        box-shadow: 0 18px 46px rgba(0,0,0,0.48); cursor: ew-resize; touch-action: none;
      }
      [data-theme="light"] .dc-frame { box-shadow: 0 12px 30px rgba(0,0,0,0.12); }
      #dc-cv { width: 100%; height: 100%; display: block; }
      .dc-lbl {
        position: absolute; top: 10px; font-size: 9px; font-weight: 700;
        color: rgba(255,255,255,0.88); background: rgba(0,0,0,0.45);
        backdrop-filter: blur(8px); padding: 3px 8px; border-radius: 99px; pointer-events: none;
      }
      .dc-lbl.left { left: 10px; } .dc-lbl.right { right: 10px; }
      .dc-bar {
        position: absolute; top: 0; bottom: 0; width: 2px; background: #fff;
        box-shadow: 0 0 14px rgba(255,255,255,0.6); pointer-events: none;
        transform: translateX(-1px);
      }
      .dc-knob {
        position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);
        width: 34px; height: 34px; border-radius: 50%;
        background: rgba(20,20,26,0.78); backdrop-filter: blur(10px);
        border: 2px solid #fff; color: #fff; font-size: 9px;
        display: grid; place-items: center; letter-spacing: 1px;
        box-shadow: 0 6px 18px rgba(0,0,0,0.45);
      }
    `,
    js: `
      const frame = document.getElementById('dc-frame');
      const cv = document.getElementById('dc-cv');
      const ctx = cv.getContext('2d');
      const bar = document.getElementById('dc-bar');
      const idle = FORMA.createIdleController(frame, 2500);

      const W = 384, H = 224;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.scale(dpr, dpr);

      const spSplit = new FORMA.Spring((Number(FORMA.params.split) || 50) / 100, { stiffness: 250, damping: 24 });
      let down = false;
      function move(e) {
        const r = frame.getBoundingClientRect();
        spSplit.set(FORMA.clamp((e.clientX - r.left) / r.width, 0.08, 0.92));
      }
      frame.addEventListener('pointerdown', (e) => { down = true; idle.markInput(); frame.setPointerCapture(e.pointerId); move(e); });
      frame.addEventListener('pointermove', (e) => { if (down) { idle.markInput(); move(e); } });
      window.addEventListener('pointerup', () => { down = false; });

      FORMA.onUpdate(({ reason, params }) => {
        if (reason === 'params' || reason === 'reset') spSplit.set(FORMA.clamp((Number(params.split) || 50) / 100, 0.08, 0.92));
      });

      function drawScene(isColor, t) {
        const cx = W * 0.5, cy = H * 0.52;
        if (isColor) {
          const bg = ctx.createLinearGradient(0, 0, W, H);
          bg.addColorStop(0, '#0f172a'); bg.addColorStop(0.5, '#1e1b4b'); bg.addColorStop(1, '#09090b');
          ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

          const aura = ctx.createRadialGradient(cx, cy, 10, cx, cy, 130);
          aura.addColorStop(0, 'rgba(56,189,248,0.45)');
          aura.addColorStop(0.55, 'rgba(168,85,247,0.22)');
          aura.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = aura; ctx.fillRect(0, 0, W, H);

          // Shaded optical sphere + orbit ring
          const sg = ctx.createRadialGradient(cx - 24, cy - 26, 8, cx, cy, 66);
          sg.addColorStop(0, '#ffffff'); sg.addColorStop(0.28, '#38bdf8');
          sg.addColorStop(0.7, '#4f46e5'); sg.addColorStop(1, '#0f172a');
          ctx.fillStyle = sg;
          ctx.beginPath(); ctx.arc(cx, cy, 64, 0, Math.PI * 2); ctx.fill();

          ctx.strokeStyle = 'rgba(251,113,133,0.9)';
          ctx.lineWidth = 4;
          ctx.save(); ctx.translate(cx, cy); ctx.rotate(-0.32 + Math.sin(t) * 0.08);
          ctx.scale(1, 0.34);
          ctx.beginPath(); ctx.arc(0, 0, 96, 0, Math.PI * 2); ctx.stroke();
          ctx.restore();
        } else {
          ctx.fillStyle = '#091a2e';
          ctx.fillRect(0, 0, W, H);
          ctx.strokeStyle = 'rgba(56,189,248,0.16)';
          ctx.lineWidth = 1;
          for (let x = 0; x < W; x += 20) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
          for (let y = 0; y < H; y += 20) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }

          // Wireframe sphere lat/long lines
          ctx.strokeStyle = 'rgba(125,211,252,0.85)';
          ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.arc(cx, cy, 64, 0, Math.PI * 2); ctx.stroke();
          for (let i = -2; i <= 2; i++) {
            ctx.beginPath(); ctx.ellipse(cx, cy, 64, Math.abs(i) * 18 + 8, 0, 0, Math.PI * 2); ctx.stroke();
            ctx.beginPath(); ctx.ellipse(cx, cy, Math.abs(i) * 18 + 8, 64, 0, 0, Math.PI * 2); ctx.stroke();
          }
          ctx.setLineDash([4, 4]);
          ctx.save(); ctx.translate(cx, cy); ctx.rotate(-0.32 + Math.sin(t) * 0.08);
          ctx.scale(1, 0.34);
          ctx.beginPath(); ctx.arc(0, 0, 96, 0, Math.PI * 2); ctx.stroke();
          ctx.restore();
          ctx.setLineDash([]);
        }
      }

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          spSplit.set(0.5 + Math.sin(elapsed * 1.1) * 0.34);
        }
        const split = spSplit.step(dt);
        const sx = split * W;
        ctx.clearRect(0, 0, W, H);

        // Right: full color
        drawScene(true, elapsed);
        // Left: clipped blueprint
        ctx.save();
        ctx.beginPath(); ctx.rect(0, 0, sx, H); ctx.clip();
        drawScene(false, elapsed);
        ctx.restore();

        bar.style.left = sx.toFixed(1) + 'px';
        bar.style.background = String(FORMA.params.accent || '#38bdf8');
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
    summaryZh: '红绿蓝三色 X/Y/Z 轴约束胶囊开关，点击实时高亮 3D 视口坐标系并锁定对应位移轴。',
    summaryEn: 'Color-coded X/Y/Z axis toggles highlighting live 3D triad axes and constraining 3D object motion on canvas.',
    tags: ['设计工具', '3D 动效'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'dark',
    params: [
      { key: 'rotSpeed', labelZh: '视角自转', labelEn: 'Orbit Speed', type: 'range', defaultValue: 0.7, min: 0, max: 2, step: 0.1 },
      { key: 'showPlane', labelZh: '地面网格', labelEn: 'Floor Grid', type: 'toggle', defaultValue: true },
    ],
    html: `
      <div class="ax-card" id="ax-card">
        <canvas id="ax-cv" width="356" height="172"></canvas>
        <div class="ax-bar">
          <button class="ax-pill on x" data-a="x"><i></i>X AXIS</button>
          <button class="ax-pill on y" data-a="y"><i></i>Y AXIS</button>
          <button class="ax-pill z" data-a="z"><i></i>Z AXIS</button>
        </div>
      </div>
    `,
    css: `
      .ax-card {
        width: 380px; background: var(--card-bg); border: 1px solid var(--line);
        border-radius: 18px; padding: 12px;
        box-shadow: 0 18px 46px rgba(0,0,0,0.45);
      }
      [data-theme="light"] .ax-card { box-shadow: 0 12px 30px rgba(0,0,0,0.08); }
      #ax-cv {
        width: 356px; height: 172px; border-radius: 12px; display: block;
        background: radial-gradient(circle at 50% 45%, #161822, #090a0f);
        border: 1px solid var(--line);
      }
      [data-theme="light"] #ax-cv { background: radial-gradient(circle at 50% 45%, #f8fafc, #e2e8f0); }
      .ax-bar { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-top: 10px; }
      .ax-pill {
        display: flex; align-items: center; justify-content: center; gap: 6px;
        padding: 7px 0; border-radius: 10px; border: 1px solid var(--line);
        background: var(--card-surface); color: var(--ink-3);
        font-size: 11px; font-weight: 700; cursor: pointer; transition: all 180ms ease;
      }
      .ax-pill i { width: 8px; height: 8px; border-radius: 50%; background: currentColor; }
      .ax-pill.x.on { color: #ff453a; border-color: rgba(255,69,58,0.55); background: rgba(255,69,58,0.14); }
      .ax-pill.y.on { color: #30d158; border-color: rgba(48,209,88,0.55); background: rgba(48,209,88,0.14); }
      .ax-pill.z.on { color: #0a84ff; border-color: rgba(10,132,255,0.55); background: rgba(10,132,255,0.14); }
    `,
    js: `
      const card = document.getElementById('ax-card');
      const cv = document.getElementById('ax-cv');
      const ctx = cv.getContext('2d');
      const pills = Array.from(stage.querySelectorAll('.ax-pill'));
      const idle = FORMA.createIdleController(card, 2600);

      const W = 356, H = 172;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.scale(dpr, dpr);

      const active = { x: true, y: true, z: false };
      function sync() {
        pills.forEach((p) => p.classList.toggle('on', active[p.dataset.a]));
      }
      pills.forEach((p) => p.addEventListener('click', () => {
        idle.markInput();
        const k = p.dataset.a;
        active[k] = !active[k];
        if (!active.x && !active.y && !active.z) active[k] = true;
        sync();
      }));

      function proj(x, y, z, yaw, pitch) {
        const cy = Math.cos(yaw), sy = Math.sin(yaw);
        const cp = Math.cos(pitch), sp = Math.sin(pitch);
        const rx = x * cy - z * sy;
        const rz = x * sy + z * cy;
        const ry = y * cp - rz * sp;
        const rz2 = y * sp + rz * cp;
        const s = 260 / (260 + rz2);
        return [W / 2 + rx * s, H / 2 - ry * s];
      }

      const combos = [
        { x: true, y: false, z: false },
        { x: false, y: true, z: false },
        { x: false, y: false, z: true },
        { x: true, y: true, z: false },
        { x: true, y: true, z: true },
      ];
      let cIdx = 3, lastC = 0;

      FORMA.createLoop(({ elapsed }) => {
        if (idle.idle && elapsed - lastC > 1.8) {
          lastC = elapsed;
          cIdx = (cIdx + 1) % combos.length;
          Object.assign(active, combos[cIdx]);
          sync();
        }
        const dark = FORMA.theme === 'dark';
        const yaw = 0.65 + elapsed * (Number(FORMA.params.rotSpeed) ?? 0.7);
        const pitch = 0.42;
        ctx.clearRect(0, 0, W, H);

        if (FORMA.params.showPlane !== false) {
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)';
          ctx.lineWidth = 1;
          for (let g = -60; g <= 60; g += 20) {
            const a1 = proj(g, -28, -60, yaw, pitch), a2 = proj(g, -28, 60, yaw, pitch);
            const b1 = proj(-60, -28, g, yaw, pitch), b2 = proj(60, -28, g, yaw, pitch);
            ctx.beginPath(); ctx.moveTo(a1[0], a1[1]); ctx.lineTo(a2[0], a2[1]); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(b1[0], b1[1]); ctx.lineTo(b2[0], b2[1]); ctx.stroke();
          }
        }

        const ox = active.x ? Math.sin(elapsed * 2.4) * 24 : 0;
        const oy = active.y ? Math.cos(elapsed * 2.1) * 18 : 0;
        const oz = active.z ? Math.sin(elapsed * 1.9 + 1) * 24 : 0;
        const origin = proj(0, 0, 0, yaw, pitch);

        const axes = [
          ['x', 72, 0, 0, '#ff453a', 'X'],
          ['y', 0, 64, 0, '#30d158', 'Y'],
          ['z', 0, 0, 72, '#0a84ff', 'Z'],
        ];
        axes.forEach(([k, ax, ay, az, col, lbl]) => {
          const end = proj(ax, ay, az, yaw, pitch);
          const on = active[k];
          ctx.strokeStyle = col;
          ctx.globalAlpha = on ? 1 : 0.24;
          ctx.lineWidth = on ? 2.6 : 1.2;
          ctx.beginPath(); ctx.moveTo(origin[0], origin[1]); ctx.lineTo(end[0], end[1]); ctx.stroke();
          ctx.fillStyle = col;
          ctx.beginPath(); ctx.arc(end[0], end[1], on ? 4.2 : 2.5, 0, Math.PI * 2); ctx.fill();
          ctx.font = '700 10px ui-monospace, monospace';
          ctx.fillText(lbl, end[0] + 6, end[1] + 3);
        });
        ctx.globalAlpha = 1;

        // Floating constrained gizmo node
        const pt = proj(ox, oy, oz, yaw, pitch);
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.28)' : 'rgba(0,0,0,0.22)';
        ctx.setLineDash([3, 3]);
        ctx.beginPath(); ctx.moveTo(origin[0], origin[1]); ctx.lineTo(pt[0], pt[1]); ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = dark ? '#ffffff' : '#111111';
        ctx.beginPath(); ctx.arc(pt[0], pt[1], 7, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2; ctx.stroke();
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
    summaryZh: '精密圆形量角吸附转盘，旋转时以磁性阻尼精准卡入 15° 增量刻度并实时显示角度。',
    summaryEn: 'Circular precision protractor wheel magnetically snapping to 15° detents with glowing sweep arc and degree readout.',
    tags: ['设计工具', '暗黑质感'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'dark',
    params: [
      {
        key: 'snapStep', labelZh: '吸附增量', labelEn: 'Snap Step', type: 'select', defaultValue: '15',
        options: [
          { value: '15', labelZh: '15°', labelEn: '15°' },
          { value: '30', labelZh: '30°', labelEn: '30°' },
          { value: '45', labelZh: '45°', labelEn: '45°' },
        ],
      },
      { key: 'accent', labelZh: '指示色', labelEn: 'Accent', type: 'color', defaultValue: '#38bdf8' },
      { key: 'magnetic', labelZh: '启用磁吸', labelEn: 'Magnetic Snap', type: 'toggle', defaultValue: true },
    ],
    html: `
      <div class="aw-wrap" id="aw-wrap">
        <canvas id="aw-cv" width="230" height="230"></canvas>
        <div class="aw-center">
          <div class="aw-deg mono" id="aw-deg">045°</div>
          <div class="aw-sub mono" id="aw-sub">SNAP 15°</div>
        </div>
      </div>
    `,
    css: `
      .aw-wrap {
        position: relative; width: 230px; height: 230px; border-radius: 50%;
        background: var(--card-bg); border: 1px solid var(--line-strong);
        box-shadow: 0 18px 46px rgba(0,0,0,0.48);
        cursor: grab; touch-action: none; display: grid; place-items: center;
      }
      [data-theme="light"] .aw-wrap { box-shadow: 0 12px 30px rgba(0,0,0,0.1); }
      .aw-wrap:active { cursor: grabbing; }
      #aw-cv { position: absolute; inset: 0; width: 100%; height: 100%; }
      .aw-center { position: relative; text-align: center; pointer-events: none; }
      .aw-deg { font-size: 28px; font-weight: 700; color: var(--ink); letter-spacing: -0.02em; }
      .aw-sub { font-size: 10px; font-weight: 600; color: var(--accent); margin-top: 2px; }
    `,
    js: `
      const wrap = document.getElementById('aw-wrap');
      const cv = document.getElementById('aw-cv');
      const ctx = cv.getContext('2d');
      const degEl = document.getElementById('aw-deg');
      const subEl = document.getElementById('aw-sub');
      const idle = FORMA.createIdleController(wrap, 2400);

      const S = 230, C = S / 2;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = S * dpr; cv.height = S * dpr;
      ctx.scale(dpr, dpr);

      const spDeg = new FORMA.Spring(45, { stiffness: 260, damping: 22 });
      let down = false;

      function setFromPtr(e) {
        const r = wrap.getBoundingClientRect();
        let d = Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180 / Math.PI + 90;
        d = ((d % 360) + 360) % 360;
        const step = Number(FORMA.params.snapStep) || 15;
        if (FORMA.params.magnetic !== false) d = Math.round(d / step) * step;
        // shortest path
        let curMod = ((spDeg.target % 360) + 360) % 360;
        let diff = d - curMod;
        if (diff > 180) diff -= 360;
        if (diff < -180) diff += 360;
        spDeg.set(spDeg.target + diff);
      }
      wrap.addEventListener('pointerdown', (e) => { down = true; idle.markInput(); wrap.setPointerCapture(e.pointerId); setFromPtr(e); });
      wrap.addEventListener('pointermove', (e) => { if (down) { idle.markInput(); setFromPtr(e); } });
      window.addEventListener('pointerup', () => { down = false; });

      let lastTick = 0;
      FORMA.createLoop(({ dt, elapsed }) => {
        const step = Number(FORMA.params.snapStep) || 15;
        subEl.textContent = FORMA.params.magnetic === false ? 'FREE ANGLE' : ('SNAP ' + step + '°');
        if (idle.idle && elapsed - lastTick > 0.75) {
          lastTick = elapsed;
          spDeg.set(spDeg.target + step);
        }
        const deg = spDeg.step(dt);
        const norm = ((Math.round(deg) % 360) + 360) % 360;
        const rad = (deg - 90) * Math.PI / 180;
        const accent = String(FORMA.params.accent || '#38bdf8');
        const dark = FORMA.theme === 'dark';

        ctx.clearRect(0, 0, S, S);
        // Protractor ticks
        for (let a = 0; a < 360; a += 5) {
          const isStep = a % step === 0;
          const ar = (a - 90) * Math.PI / 180;
          const r0 = isStep ? 84 : 92;
          const r1 = 102;
          ctx.strokeStyle = isStep
            ? (dark ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.45)')
            : (dark ? 'rgba(255,255,255,0.16)' : 'rgba(0,0,0,0.15)');
          ctx.lineWidth = isStep ? 1.8 : 1;
          ctx.beginPath();
          ctx.moveTo(C + Math.cos(ar) * r0, C + Math.sin(ar) * r0);
          ctx.lineTo(C + Math.cos(ar) * r1, C + Math.sin(ar) * r1);
          ctx.stroke();
        }

        // Sweep arc
        ctx.strokeStyle = accent;
        ctx.lineWidth = 4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(C, C, 74, -Math.PI / 2, rad);
        ctx.stroke();

        // Pointer handle
        const hx = C + Math.cos(rad) * 74, hy = C + Math.sin(rad) * 74;
        ctx.fillStyle = accent;
        ctx.beginPath(); ctx.arc(hx, hy, 8, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2; ctx.stroke();

        degEl.textContent = String(norm).padStart(3, '0') + '°';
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
    summaryZh: '3D 视口机位预设胶囊条（Front / Hero / Top / Iso），点击平滑插值切换三维线框立方体视角。',
    summaryEn: 'Preset camera pills (Front / Hero / Top / Iso) smoothly interpolating a 3D wireframe viewport cube.',
    tags: ['设计工具', '3D 动效'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'dark',
    params: [
      {
        key: 'preset', labelZh: '机位预设', labelEn: 'Camera Preset', type: 'select', defaultValue: 'hero',
        options: [
          { value: 'front', labelZh: '正面 Front', labelEn: 'Front' },
          { value: 'hero', labelZh: '英雄角 Hero', labelEn: 'Hero' },
          { value: 'top', labelZh: '俯视 Top', labelEn: 'Top' },
          { value: 'iso', labelZh: '等轴测 Iso', labelEn: 'Iso' },
        ],
      },
      { key: 'accent', labelZh: '线框高亮', labelEn: 'Wireframe Color', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="cb-card" id="cb-card">
        <div class="cb-vp">
          <canvas id="cb-cv" width="356" height="170"></canvas>
          <span class="cb-hud mono" id="cb-hud">YAW 32° · PITCH 22°</span>
        </div>
        <div class="cb-bar">
          <button class="cb-btn" data-p="front">Front</button>
          <button class="cb-btn active" data-p="hero">Hero</button>
          <button class="cb-btn" data-p="top">Top</button>
          <button class="cb-btn" data-p="iso">Iso</button>
        </div>
      </div>
    `,
    css: `
      .cb-card {
        width: 380px; background: var(--card-bg); border: 1px solid var(--line);
        border-radius: 18px; padding: 12px;
        box-shadow: 0 18px 46px rgba(0,0,0,0.45);
      }
      [data-theme="light"] .cb-card { box-shadow: 0 12px 30px rgba(0,0,0,0.08); }
      .cb-vp {
        position: relative; border-radius: 12px; overflow: hidden;
        background: radial-gradient(circle at 50% 45%, #161925, #090a0f);
        border: 1px solid var(--line); cursor: grab; touch-action: none;
      }
      [data-theme="light"] .cb-vp { background: radial-gradient(circle at 50% 45%, #f8fafc, #e2e8f0); }
      #cb-cv { width: 356px; height: 170px; display: block; }
      .cb-hud {
        position: absolute; left: 10px; top: 9px; font-size: 9px; font-weight: 700;
        color: var(--ink-2); background: var(--glass-bg); padding: 3px 7px; border-radius: 6px;
      }
      .cb-bar { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin-top: 10px; }
      .cb-btn {
        border: 1px solid var(--line); background: var(--card-surface); color: var(--ink-2);
        font-size: 11px; font-weight: 600; padding: 6px 0; border-radius: 9px; cursor: pointer;
        transition: all 160ms ease;
      }
      .cb-btn.active { background: var(--accent); color: #fff; border-color: transparent; }
    `,
    js: `
      const card = document.getElementById('cb-card');
      const cv = document.getElementById('cb-cv');
      const ctx = cv.getContext('2d');
      const hud = document.getElementById('cb-hud');
      const btns = Array.from(stage.querySelectorAll('.cb-btn'));
      const idle = FORMA.createIdleController(card, 2600);

      const W = 356, H = 170;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.scale(dpr, dpr);

      const presets = {
        front: [0, 0],
        hero: [0.58, 0.36],
        top: [0.02, 1.38],
        iso: [0.785, 0.615],
      };
      const order = ['front', 'hero', 'top', 'iso'];
      let cur = String(FORMA.params.preset || 'hero');
      const spYaw = new FORMA.Spring(presets[cur][0], { stiffness: 150, damping: 18 });
      const spPitch = new FORMA.Spring(presets[cur][1], { stiffness: 150, damping: 18 });

      function setPreset(p) {
        if (!presets[p]) return;
        cur = p;
        spYaw.set(presets[p][0]); spPitch.set(presets[p][1]);
        btns.forEach((b) => b.classList.toggle('active', b.dataset.p === p));
      }
      btns.forEach((b) => b.addEventListener('click', () => { idle.markInput(); setPreset(b.dataset.p); }));
      FORMA.onUpdate(({ reason, params }) => {
        if (reason === 'params' || reason === 'reset') setPreset(String(params.preset || 'hero'));
      });

      let drag = null;
      cv.addEventListener('pointerdown', (e) => { idle.markInput(); drag = [e.clientX, e.clientY, spYaw.target, spPitch.target]; cv.setPointerCapture(e.pointerId); });
      cv.addEventListener('pointermove', (e) => {
        if (!drag) return;
        idle.markInput();
        spYaw.set(drag[2] + (e.clientX - drag[0]) * 0.012);
        spPitch.set(FORMA.clamp(drag[3] + (e.clientY - drag[1]) * 0.012, -1.4, 1.4));
      });
      window.addEventListener('pointerup', () => { drag = null; });

      const verts = [
        [-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],
        [-1,-1, 1],[1,-1, 1],[1,1, 1],[-1,1, 1]
      ];
      const edges = [
        [0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],
        [0,4],[1,5],[2,6],[3,7]
      ];
      const faces = [[4,5,6,7],[0,1,2,3],[0,1,5,4],[2,3,7,6]];

      let last = 0;
      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle && elapsed - last > 1.85) {
          last = elapsed;
          setPreset(order[(order.indexOf(cur) + 1) % order.length]);
        }
        const yaw = spYaw.step(dt) + (idle.idle ? Math.sin(elapsed * 1.4) * 0.05 : 0);
        const pitch = spPitch.step(dt);
        const accent = String(FORMA.params.accent || '#38bdf8');
        const dark = FORMA.theme === 'dark';

        ctx.clearRect(0, 0, W, H);
        const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
        const pts = verts.map(([x, y, z]) => {
          const S = 44;
          const rx = (x * S) * cy - (z * S) * sy;
          const rz = (x * S) * sy + (z * S) * cy;
          const ry = (y * S) * cp - rz * sp;
          const rz2 = (y * S) * sp + rz * cp;
          const f = 260 / (260 + rz2);
          return [W / 2 + rx * f, H / 2 - ry * f, rz2];
        });

        // Subtle translucent faces
        ctx.fillStyle = dark ? 'rgba(56,189,248,0.08)' : 'rgba(2,132,199,0.08)';
        faces.forEach((f) => {
          ctx.beginPath();
          ctx.moveTo(pts[f[0]][0], pts[f[0]][1]);
          for (let i = 1; i < 4; i++) ctx.lineTo(pts[f[i]][0], pts[f[i]][1]);
          ctx.closePath(); ctx.fill();
        });

        // Crisp edges
        ctx.strokeStyle = accent;
        ctx.lineWidth = 1.9;
        edges.forEach(([a, b]) => {
          ctx.beginPath();
          ctx.moveTo(pts[a][0], pts[a][1]);
          ctx.lineTo(pts[b][0], pts[b][1]);
          ctx.stroke();
        });
        pts.forEach((p) => {
          ctx.fillStyle = '#ffffff';
          ctx.beginPath(); ctx.arc(p[0], p[1], 2.6, 0, Math.PI * 2); ctx.fill();
        });

        hud.textContent = 'YAW ' + Math.round(yaw * 180 / Math.PI) + '° · PITCH ' + Math.round(pitch * 180 / Math.PI) + '°';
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
    summaryZh: '交互式真三维 CSS ViewCube 导航方块，点击任意面或下方视角胶囊即可弹性旋正。',
    summaryEn: 'Interactive 3D Ortho ViewCube rotating smoothly with spring physics to clicked faces (FRONT / TOP / RIGHT / ISO).',
    tags: ['设计工具', '3D 动效'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'dark',
    params: [
      { key: 'perspective', labelZh: '透视景深', labelEn: 'Perspective', type: 'range', defaultValue: 520, min: 260, max: 900, step: 20, unit: 'px' },
      { key: 'accent', labelZh: '高亮描边', labelEn: 'Highlight', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="vc-wrap" id="vc-wrap">
        <div class="vc-scene" id="vc-scene">
          <div class="vc-cube" id="vc-cube">
            <div class="vc-face front mono" data-v="front">FRONT</div>
            <div class="vc-face back mono" data-v="back">BACK</div>
            <div class="vc-face right mono" data-v="right">RIGHT</div>
            <div class="vc-face left mono" data-v="left">LEFT</div>
            <div class="vc-face top mono" data-v="top">TOP</div>
            <div class="vc-face bottom mono" data-v="bottom">BTM</div>
          </div>
        </div>
        <div class="vc-pills">
          <button class="vc-btn" data-v="front">FRONT</button>
          <button class="vc-btn" data-v="top">TOP</button>
          <button class="vc-btn" data-v="right">RIGHT</button>
          <button class="vc-btn active" data-v="iso">ISO</button>
        </div>
      </div>
    `,
    css: `
      .vc-wrap {
        width: 340px; padding: 14px 16px; border-radius: 20px;
        background: var(--card-bg); border: 1px solid var(--line);
        box-shadow: 0 18px 46px rgba(0,0,0,0.45);
        display: flex; flex-direction: column; align-items: center; gap: 14px;
      }
      [data-theme="light"] .vc-wrap { box-shadow: 0 12px 30px rgba(0,0,0,0.08); }
      .vc-scene {
        width: 156px; height: 156px; perspective: 520px;
        display: grid; place-items: center; cursor: grab; touch-action: none;
      }
      .vc-scene:active { cursor: grabbing; }
      .vc-cube {
        position: relative; width: 88px; height: 88px;
        transform-style: preserve-3d;
      }
      .vc-face {
        position: absolute; inset: 0; border-radius: 10px;
        background: linear-gradient(145deg, rgba(255,255,255,0.14), rgba(255,255,255,0.04));
        border: 1.5px solid color-mix(in srgb, var(--accent) 62%, rgba(255,255,255,0.25));
        color: var(--ink); font-size: 11px; font-weight: 700; letter-spacing: 0.08em;
        display: grid; place-items: center;
        backdrop-filter: blur(6px);
        box-shadow: inset 0 0 16px rgba(56,189,248,0.12);
        cursor: pointer;
      }
      [data-theme="light"] .vc-face { background: linear-gradient(145deg, rgba(255,255,255,0.92), rgba(226,232,240,0.85)); }
      .vc-face.front  { transform: translateZ(44px); }
      .vc-face.back   { transform: rotateY(180deg) translateZ(44px); }
      .vc-face.right  { transform: rotateY(90deg) translateZ(44px); }
      .vc-face.left   { transform: rotateY(-90deg) translateZ(44px); }
      .vc-face.top    { transform: rotateX(90deg) translateZ(44px); }
      .vc-face.bottom { transform: rotateX(-90deg) translateZ(44px); }
      .vc-pills { display: flex; gap: 6px; }
      .vc-btn {
        border: 1px solid var(--line); background: var(--card-surface); color: var(--ink-2);
        font-size: 10px; font-weight: 700; padding: 5px 11px; border-radius: 8px;
        cursor: pointer; transition: all 160ms ease;
      }
      .vc-btn.active { background: var(--accent); color: #fff; border-color: transparent; }
    `,
    js: `
      const wrap = document.getElementById('vc-wrap');
      const scene = document.getElementById('vc-scene');
      const cube = document.getElementById('vc-cube');
      const btns = Array.from(stage.querySelectorAll('.vc-btn'));
      const faces = Array.from(stage.querySelectorAll('.vc-face'));
      const idle = FORMA.createIdleController(wrap, 2600);

      const views = {
        front: [0, 0],
        top: [-90, 0],
        right: [0, -90],
        left: [0, 90],
        back: [0, 180],
        bottom: [90, 0],
        iso: [-30, -45],
      };
      const cycleOrder = ['iso', 'front', 'top', 'right'];
      let cur = 'iso';

      const spX = new FORMA.Spring(-30, { stiffness: 170, damping: 18 });
      const spY = new FORMA.Spring(-45, { stiffness: 170, damping: 18 });

      function setView(v) {
        if (!views[v]) return;
        cur = v;
        spX.set(views[v][0]); spY.set(views[v][1]);
        btns.forEach((b) => b.classList.toggle('active', b.dataset.v === v));
      }

      btns.forEach((b) => b.addEventListener('click', () => { idle.markInput(); setView(b.dataset.v); }));
      faces.forEach((f) => f.addEventListener('click', () => { idle.markInput(); setView(f.dataset.v); }));

      let drag = null;
      scene.addEventListener('pointerdown', (e) => {
        idle.markInput();
        drag = [e.clientX, e.clientY, spX.target, spY.target];
        scene.setPointerCapture(e.pointerId);
      });
      scene.addEventListener('pointermove', (e) => {
        if (!drag) return;
        idle.markInput();
        spY.set(drag[3] + (e.clientX - drag[0]) * 0.7);
        spX.set(FORMA.clamp(drag[2] - (e.clientY - drag[1]) * 0.7, -95, 95));
      });
      window.addEventListener('pointerup', () => { drag = null; });

      let last = 0;
      FORMA.createLoop(({ dt, elapsed }) => {
        scene.style.perspective = (Number(FORMA.params.perspective) || 520) + 'px';
        if (idle.idle && elapsed - last > 1.8) {
          last = elapsed;
          setView(cycleOrder[(cycleOrder.indexOf(cur) + 1) % cycleOrder.length]);
        }
        const rx = spX.step(dt) + (idle.idle ? Math.sin(elapsed * 1.6) * 3 : 0);
        const ry = spY.step(dt) + (idle.idle ? Math.cos(elapsed * 1.3) * 4 : 0);
        cube.style.transform = 'rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg)';
      });
    `,
  },

  // =========================================================================
  // 220. motion-transform-gizmo-bar
  // =========================================================================
  {
    slug: 'motion-transform-gizmo-bar',
    section: 'motion',
    group: 'creative-media',
    titleZh: '位移旋转缩放三态工具条',
    titleEn: 'Move/Rotate/Scale Gizmo Bar',
    summaryZh: '三维变换工具条（Move / Rotate / Scale），实时切换并驱动视口内 RGB 空间操作手柄。',
    summaryEn: '3D transform mode switcher (Move / Rotate / Scale) updating a live interactive RGB spatial gizmo indicator.',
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
      { key: 'gizmoScale', labelZh: '手柄比例', labelEn: 'Gizmo Scale', type: 'range', defaultValue: 1, min: 0.75, max: 1.25, step: 0.05 },
      { key: 'accent', labelZh: '选中主色', labelEn: 'Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="tg-card" id="tg-card">
        <canvas id="tg-cv" width="356" height="172"></canvas>
        <div class="tg-bar">
          <button class="tg-btn active" data-m="move"><span>W</span> Move</button>
          <button class="tg-btn" data-m="rotate"><span>E</span> Rotate</button>
          <button class="tg-btn" data-m="scale"><span>R</span> Scale</button>
        </div>
      </div>
    `,
    css: `
      .tg-card {
        width: 380px; background: var(--card-bg); border: 1px solid var(--line);
        border-radius: 18px; padding: 12px;
        box-shadow: 0 18px 46px rgba(0,0,0,0.45);
      }
      [data-theme="light"] .tg-card { box-shadow: 0 12px 30px rgba(0,0,0,0.08); }
      #tg-cv {
        width: 356px; height: 172px; border-radius: 12px; display: block;
        background: radial-gradient(circle at 50% 48%, #181a24, #090a0f);
        border: 1px solid var(--line);
      }
      [data-theme="light"] #tg-cv { background: radial-gradient(circle at 50% 48%, #f8fafc, #e2e8f0); }
      .tg-bar { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; margin-top: 10px; }
      .tg-btn {
        border: 1px solid var(--line); background: var(--card-surface); color: var(--ink-2);
        font-size: 11px; font-weight: 600; padding: 7px 0; border-radius: 10px; cursor: pointer;
        display: flex; align-items: center; justify-content: center; gap: 6px;
        transition: all 160ms ease;
      }
      .tg-btn span {
        font-size: 9px; font-weight: 700; padding: 1px 5px; border-radius: 4px;
        background: rgba(128,128,128,0.2);
      }
      .tg-btn.active { background: var(--accent); color: #fff; border-color: transparent; }
      .tg-btn.active span { background: rgba(255,255,255,0.25); }
    `,
    js: `
      const card = document.getElementById('tg-card');
      const cv = document.getElementById('tg-cv');
      const ctx = cv.getContext('2d');
      const btns = Array.from(stage.querySelectorAll('.tg-btn'));
      const idle = FORMA.createIdleController(card, 2600);

      const W = 356, H = 172;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.scale(dpr, dpr);

      const order = ['move', 'rotate', 'scale'];
      let mode = String(FORMA.params.mode || 'move');
      const spPop = new FORMA.Spring(1, { stiffness: 280, damping: 18 });

      function setMode(m) {
        if (!order.includes(m)) return;
        mode = m;
        spPop.snap(0.74); spPop.set(1);
        btns.forEach((b) => b.classList.toggle('active', b.dataset.m === m));
      }
      btns.forEach((b) => b.addEventListener('click', () => { idle.markInput(); setMode(b.dataset.m); }));
      FORMA.onUpdate(({ reason, params }) => {
        if (reason === 'params' || reason === 'reset') setMode(String(params.mode || 'move'));
      });

      let last = 0;
      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle && elapsed - last > 1.8) {
          last = elapsed;
          setMode(order[(order.indexOf(mode) + 1) % order.length]);
        }
        const pop = spPop.step(dt) * (Number(FORMA.params.gizmoScale) || 1);
        const dark = FORMA.theme === 'dark';
        const cx = W / 2, cy = H / 2 + 6;
        ctx.clearRect(0, 0, W, H);

        // Center chamfered object animating according to mode
        const tx = mode === 'move' ? Math.sin(elapsed * 2.5) * 14 : 0;
        const rot = mode === 'rotate' ? Math.sin(elapsed * 2.2) * 0.45 : 0;
        const sc = mode === 'scale' ? 1 + Math.sin(elapsed * 2.6) * 0.2 : 1;

        ctx.save();
        ctx.translate(cx + tx, cy);
        ctx.rotate(rot);
        ctx.scale(sc, sc);
        ctx.fillStyle = dark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.08)';
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.45)' : 'rgba(15,23,42,0.45)';
        ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.roundRect(-22, -22, 44, 44, 9); ctx.fill(); ctx.stroke();
        ctx.restore();

        // Gizmo overlay
        ctx.save();
        ctx.translate(cx + tx, cy);
        ctx.scale(pop, pop);

        if (mode === 'move' || mode === 'scale') {
          const L = 58;
          const dirs = [
            [L, 14, '#ff453a'],     // X right-down
            [0, -L, '#30d158'],     // Y up
            [-L * 0.72, 26, '#0a84ff'] // Z left-down
          ];
          dirs.forEach(([dx, dy, col]) => {
            ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 2.6;
            ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(dx, dy); ctx.stroke();
            if (mode === 'move') {
              const ang = Math.atan2(dy, dx);
              ctx.save(); ctx.translate(dx, dy); ctx.rotate(ang);
              ctx.beginPath(); ctx.moveTo(8, 0); ctx.lineTo(-4, -5); ctx.lineTo(-4, 5); ctx.closePath(); ctx.fill();
              ctx.restore();
            } else {
              ctx.fillRect(dx - 5, dy - 5, 10, 10);
            }
          });
        } else {
          // Rotate gimbal rings
          const rings = [
            [56, 20, 0.25, '#ff453a'],
            [56, 20, -0.78, '#30d158'],
            [56, 56, 0, '#0a84ff'],
          ];
          rings.forEach(([rx, ry, a, col]) => {
            ctx.save(); ctx.rotate(a + rot * 0.6);
            ctx.strokeStyle = col; ctx.lineWidth = 2.4;
            ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); ctx.stroke();
            ctx.restore();
          });
        }
        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.arc(0, 0, 4.5, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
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
    summaryZh: '三维视口渲染模式胶囊，平滑切换球体的线框网格、工作室泥塑与 PBR 金属着色视图。',
    summaryEn: 'Viewport shader pill smoothly transitioning a 3D sphere across Wireframe, Clay, and Shaded PBR renders.',
    tags: ['设计工具', '3D 动效'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'dark',
    params: [
      {
        key: 'mode', labelZh: '着色模式', labelEn: 'Shading Mode', type: 'select', defaultValue: 'shaded',
        options: [
          { value: 'wireframe', labelZh: '线框 Wire', labelEn: 'Wireframe' },
          { value: 'clay', labelZh: '白模 Clay', labelEn: 'Clay' },
          { value: 'shaded', labelZh: '金属 PBR', labelEn: 'Shaded' },
        ],
      },
      { key: 'accent', labelZh: '主高光色', labelEn: 'Rim Color', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="ws-card" id="ws-card">
        <canvas id="ws-cv" width="356" height="174"></canvas>
        <div class="ws-pill">
          <button class="ws-btn" data-m="wireframe">Wireframe</button>
          <button class="ws-btn" data-m="clay">Clay</button>
          <button class="ws-btn active" data-m="shaded">Shaded PBR</button>
        </div>
      </div>
    `,
    css: `
      .ws-card {
        width: 380px; background: var(--card-bg); border: 1px solid var(--line);
        border-radius: 18px; padding: 12px;
        box-shadow: 0 18px 46px rgba(0,0,0,0.45);
      }
      [data-theme="light"] .ws-card { box-shadow: 0 12px 30px rgba(0,0,0,0.08); }
      #ws-cv {
        width: 356px; height: 174px; border-radius: 12px; display: block;
        background: radial-gradient(circle at 50% 42%, #191d2b, #08090e);
        border: 1px solid var(--line);
      }
      .ws-pill { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; margin-top: 10px; }
      .ws-btn {
        border: 1px solid var(--line); background: var(--card-surface); color: var(--ink-2);
        font-size: 11px; font-weight: 600; padding: 6px 0; border-radius: 9px; cursor: pointer;
        transition: all 160ms ease;
      }
      .ws-btn.active { background: var(--accent); color: #fff; border-color: transparent; }
    `,
    js: `
      const card = document.getElementById('ws-card');
      const cv = document.getElementById('ws-cv');
      const ctx = cv.getContext('2d');
      const btns = Array.from(stage.querySelectorAll('.ws-btn'));
      const idle = FORMA.createIdleController(card, 2600);

      const W = 356, H = 174, CX = W / 2, CY = H / 2, R = 62;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.scale(dpr, dpr);

      const order = ['wireframe', 'clay', 'shaded'];
      let mode = String(FORMA.params.mode || 'shaded');
      const spW = new FORMA.Spring(0, { stiffness: 180, damping: 22 });
      const spC = new FORMA.Spring(0, { stiffness: 180, damping: 22 });
      const spS = new FORMA.Spring(1, { stiffness: 180, damping: 22 });

      function setMode(m) {
        if (!order.includes(m)) return;
        mode = m;
        spW.set(m === 'wireframe' ? 1 : 0);
        spC.set(m === 'clay' ? 1 : 0);
        spS.set(m === 'shaded' ? 1 : 0);
        btns.forEach((b) => b.classList.toggle('active', b.dataset.m === m));
      }
      setMode(mode);
      btns.forEach((b) => b.addEventListener('click', () => { idle.markInput(); setMode(b.dataset.m); }));
      FORMA.onUpdate(({ reason, params }) => {
        if (reason === 'params' || reason === 'reset') setMode(String(params.mode || 'shaded'));
      });

      let last = 0;
      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle && elapsed - last > 1.85) {
          last = elapsed;
          setMode(order[(order.indexOf(mode) + 1) % order.length]);
        }
        const wA = FORMA.clamp(spW.step(dt), 0, 1);
        const cA = FORMA.clamp(spC.step(dt), 0, 1);
        const sA = FORMA.clamp(spS.step(dt), 0, 1);
        const accent = String(FORMA.params.accent || '#38bdf8');
        const rot = elapsed * 0.7;

        ctx.clearRect(0, 0, W, H);
        // Floor soft shadow
        const sh = ctx.createRadialGradient(CX, CY + R + 8, 2, CX, CY + R + 8, 56);
        sh.addColorStop(0, 'rgba(0,0,0,0.65)'); sh.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = sh; ctx.fillRect(CX - 60, CY + R - 10, 120, 36);

        // Clay pass
        if (cA > 0.01) {
          ctx.save(); ctx.globalAlpha = cA;
          const cg = ctx.createRadialGradient(CX - 22, CY - 24, 6, CX, CY, R);
          cg.addColorStop(0, '#f3ede4'); cg.addColorStop(0.62, '#c8bfb3'); cg.addColorStop(1, '#58524c');
          ctx.fillStyle = cg;
          ctx.beginPath(); ctx.arc(CX, CY, R, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
        }

        // Shaded PBR pass
        if (sA > 0.01) {
          ctx.save(); ctx.globalAlpha = sA;
          const lx = CX - 24 + Math.cos(rot) * 14, ly = CY - 24 + Math.sin(rot * 0.7) * 8;
          const pg = ctx.createRadialGradient(lx, ly, 4, CX, CY, R);
          pg.addColorStop(0, '#ffffff');
          pg.addColorStop(0.22, accent);
          pg.addColorStop(0.62, '#1e293b');
          pg.addColorStop(0.88, '#0f172a');
          pg.addColorStop(1, '#312e81');
          ctx.fillStyle = pg;
          ctx.beginPath(); ctx.arc(CX, CY, R, 0, Math.PI * 2); ctx.fill();
          // Rim specular crescent
          ctx.strokeStyle = 'rgba(255,255,255,0.42)';
          ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(CX, CY, R - 1, -Math.PI * 0.85, -Math.PI * 0.25); ctx.stroke();
          ctx.restore();
        }

        // Wireframe pass
        if (wA > 0.01) {
          ctx.save(); ctx.globalAlpha = wA;
          ctx.strokeStyle = accent;
          ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.arc(CX, CY, R, 0, Math.PI * 2); ctx.stroke();
          // Latitude rings
          for (let i = -3; i <= 3; i++) {
            const y = CY + (i / 4) * R;
            const r = Math.sqrt(Math.max(0, R * R - (y - CY) * (y - CY)));
            ctx.beginPath(); ctx.ellipse(CX, y, r, r * 0.22, 0, 0, Math.PI * 2); ctx.stroke();
          }
          // Rotating longitude meridians
          for (let j = 0; j < 6; j++) {
            const ang = rot + (j * Math.PI) / 6;
            const rx = Math.abs(Math.cos(ang)) * R;
            ctx.beginPath(); ctx.ellipse(CX, CY, Math.max(1.5, rx), R, 0, 0, Math.PI * 2); ctx.stroke();
          }
          ctx.restore();
        }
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
    summaryZh: '交互式光学焦距滑控条（24mm–85mm），实时呈现三维建筑走廊从超广角到中长焦的透视压缩变化。',
    summaryEn: 'Optical focal length scrubber (24–85mm) visibly modulating perspective distortion on a 3D architectural tunnel.',
    tags: ['设计工具', '3D 动效'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'dark',
    params: [
      { key: 'focal', labelZh: '焦距 mm', labelEn: 'Focal (mm)', type: 'range', defaultValue: 35, min: 24, max: 85, step: 1, unit: 'mm' },
      { key: 'accent', labelZh: '隧道光色', labelEn: 'Tunnel Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="fv-card" id="fv-card">
        <div class="fv-vp">
          <canvas id="fv-cv" width="356" height="164"></canvas>
          <span class="fv-tag mono" id="fv-tag">35mm · FOV 63°</span>
        </div>
        <div class="fv-bar" id="fv-bar">
          <span class="mono">24mm</span>
          <div class="fv-track" id="fv-track">
            <div class="fv-fill" id="fv-fill"></div>
            <div class="fv-thumb" id="fv-thumb"></div>
          </div>
          <span class="mono">85mm</span>
        </div>
      </div>
    `,
    css: `
      .fv-card {
        width: 380px; background: var(--card-bg); border: 1px solid var(--line);
        border-radius: 18px; padding: 12px;
        box-shadow: 0 18px 46px rgba(0,0,0,0.45);
      }
      [data-theme="light"] .fv-card { box-shadow: 0 12px 30px rgba(0,0,0,0.08); }
      .fv-vp {
        position: relative; border-radius: 12px; overflow: hidden;
        background: #07080d; border: 1px solid var(--line);
      }
      #fv-cv { width: 356px; height: 164px; display: block; }
      .fv-tag {
        position: absolute; right: 10px; top: 9px; font-size: 10px; font-weight: 700;
        color: #f5f5f7; background: rgba(0,0,0,0.52); backdrop-filter: blur(8px);
        padding: 3px 8px; border-radius: 99px;
      }
      .fv-bar {
        display: flex; align-items: center; gap: 10px; margin-top: 12px;
        font-size: 10px; font-weight: 700; color: var(--ink-3);
        cursor: ew-resize; touch-action: none;
      }
      .fv-track { flex: 1; height: 7px; border-radius: 99px; background: var(--card-surface); border: 1px solid var(--line); position: relative; }
      .fv-fill { position: absolute; inset: 0 auto 0 0; border-radius: 99px; background: var(--accent); }
      .fv-thumb {
        position: absolute; top: 50%; width: 17px; height: 17px; border-radius: 50%;
        background: #fff; border: 2.5px solid var(--accent);
        transform: translate(-50%, -50%); box-shadow: 0 2px 8px rgba(0,0,0,0.3);
      }
    `,
    js: `
      const card = document.getElementById('fv-card');
      const cv = document.getElementById('fv-cv');
      const ctx = cv.getContext('2d');
      const bar = document.getElementById('fv-bar');
      const track = document.getElementById('fv-track');
      const fill = document.getElementById('fv-fill');
      const thumb = document.getElementById('fv-thumb');
      const tag = document.getElementById('fv-tag');
      const idle = FORMA.createIdleController(card, 2500);

      const W = 356, H = 164;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.scale(dpr, dpr);

      const spF = new FORMA.Spring(Number(FORMA.params.focal) || 35, { stiffness: 180, damping: 22 });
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
        if (reason === 'params' || reason === 'reset') spF.set(Number(params.focal) || 35);
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          spF.set(54.5 + Math.sin(elapsed * 1.1) * 30.5);
        }
        const focal = FORMA.clamp(spF.step(dt), 24, 85);
        const fovDeg = Math.round(2 * Math.atan(18 / focal) * 180 / Math.PI);
        const accent = String(FORMA.params.accent || '#38bdf8');
        const cx = W / 2, cy = H / 2;

        ctx.clearRect(0, 0, W, H);
        // Perspective camera distance increases with focal length while keeping center subject size balanced
        const fScale = focal * 6.5;
        const camDist = focal * 2.3;
        const frames = 10;
        const drift = (elapsed * 0.65) % 1;

        const corners = [];
        for (let i = 0; i < frames; i++) {
          const z = camDist + (i + (1 - drift)) * 34;
          const halfW = (112 * fScale) / z;
          const halfH = (64 * fScale) / z;
          const alpha = FORMA.clamp(1 - i / frames, 0.08, 0.95);
          corners.push([halfW, halfH]);
          ctx.strokeStyle = i === 0 ? '#ffffff' : accent;
          ctx.globalAlpha = alpha;
          ctx.lineWidth = i < 2 ? 2 : 1.2;
          ctx.strokeRect(cx - halfW, cy - halfH, halfW * 2, halfH * 2);
        }
        // Vanishing corner rails
        if (corners.length >= 2) {
          const f0 = corners[0], fn = corners[corners.length - 1];
          ctx.strokeStyle = accent; ctx.globalAlpha = 0.28; ctx.lineWidth = 1;
          [[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([sx, sy]) => {
            ctx.beginPath();
            ctx.moveTo(cx + sx * f0[0], cy + sy * f0[1]);
            ctx.lineTo(cx + sx * fn[0], cy + sy * fn[1]);
            ctx.stroke();
          });
        }
        ctx.globalAlpha = 1;

        const pct = ((focal - 24) / 61) * 100;
        fill.style.width = pct + '%';
        thumb.style.left = pct + '%';
        tag.textContent = Math.round(focal) + 'mm · FOV ' + fovDeg + '°';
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
    summaryZh: '专业动效时间轴轨道，含可拖拽菱形关键帧、缓动连线、红线播放头与实时帧码。',
    summaryEn: 'Animation timeline with draggable diamond keyframes, easing span highlight, scrubbing playhead, and frame timecode.',
    tags: ['设计工具', '暗黑质感'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '关键帧高亮', labelEn: 'Keyframe Color', type: 'color', defaultValue: '#ff9f0a' },
      { key: 'playheadSpeed', labelZh: '播放倍速', labelEn: 'Playhead Speed', type: 'range', defaultValue: 0.32, min: 0.1, max: 0.8, step: 0.04 },
    ],
    html: `
      <div class="kf-card" id="kf-card">
        <div class="kf-head">
          <span class="kf-title mono">TIMELINE · 60 FPS</span>
          <span class="kf-tc mono" id="kf-tc">00:00:18</span>
        </div>
        <div class="kf-body" id="kf-body">
          <div class="kf-labels">
            <div class="kf-lbl">Position X</div>
            <div class="kf-lbl">Opacity</div>
            <div class="kf-lbl">Scale</div>
          </div>
          <div class="kf-tracks" id="kf-tracks">
            <div class="kf-ruler"></div>
            <div class="kf-row" data-r="0"><div class="kf-span" id="kf-s0"></div></div>
            <div class="kf-row" data-r="1"><div class="kf-span" id="kf-s1"></div></div>
            <div class="kf-row" data-r="2"><div class="kf-span" id="kf-s2"></div></div>
            <div class="kf-playhead" id="kf-ph"><i></i></div>
          </div>
        </div>
      </div>
    `,
    css: `
      .kf-card {
        width: 392px; background: var(--card-bg); border: 1px solid var(--line);
        border-radius: 16px; padding: 12px 14px;
        box-shadow: 0 18px 46px rgba(0,0,0,0.45);
      }
      [data-theme="light"] .kf-card { box-shadow: 0 12px 30px rgba(0,0,0,0.08); }
      .kf-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }
      .kf-title { font-size: 10px; font-weight: 700; color: var(--ink-3); letter-spacing: 0.06em; }
      .kf-tc {
        font-size: 11px; font-weight: 700; color: #ff453a;
        background: rgba(255,69,58,0.14); padding: 2px 8px; border-radius: 6px;
      }
      .kf-body { display: flex; gap: 10px; }
      .kf-labels { width: 72px; padding-top: 20px; display: flex; flex-direction: column; gap: 10px; }
      .kf-lbl { height: 28px; display: flex; align-items: center; font-size: 11px; font-weight: 600; color: var(--ink-2); }
      .kf-tracks {
        flex: 1; position: relative; background: var(--card-surface);
        border: 1px solid var(--line); border-radius: 10px; padding: 20px 0 8px;
        display: flex; flex-direction: column; gap: 10px; touch-action: none;
      }
      .kf-ruler {
        position: absolute; left: 0; right: 0; top: 0; height: 18px;
        border-bottom: 1px solid var(--line);
        background-image: repeating-linear-gradient(90deg, var(--line-strong) 0 1px, transparent 1px 22px);
      }
      .kf-row { position: relative; height: 28px; border-bottom: 1px solid var(--line); }
      .kf-row:last-of-type { border-bottom: none; }
      .kf-span {
        position: absolute; top: 50%; height: 3px; border-radius: 99px;
        background: color-mix(in srgb, var(--accent) 45%, transparent);
        transform: translateY(-50%); pointer-events: none;
      }
      .kf-dia {
        position: absolute; top: 50%; width: 11px; height: 11px;
        background: var(--accent); border: 1.5px solid #fff; border-radius: 2px;
        transform: translate(-50%, -50%) rotate(45deg);
        cursor: ew-resize; box-shadow: 0 2px 6px rgba(0,0,0,0.35); z-index: 2;
      }
      .kf-dia.hit { transform: translate(-50%, -50%) rotate(45deg) scale(1.28); background: #fff; border-color: var(--accent); }
      .kf-playhead {
        position: absolute; top: 0; bottom: 0; width: 1.5px; background: #ff453a;
        pointer-events: none; z-index: 4;
      }
      .kf-playhead i {
        position: absolute; top: 0; left: 50%; transform: translateX(-50%);
        width: 10px; height: 10px; background: #ff453a;
        clip-path: polygon(0 0, 100% 0, 50% 100%);
      }
    `,
    js: `
      const tracks = document.getElementById('kf-tracks');
      const rows = Array.from(tracks.querySelectorAll('.kf-row'));
      const ph = document.getElementById('kf-ph');
      const tc = document.getElementById('kf-tc');
      const idle = FORMA.createIdleController(tracks, 2400);

      const kfs = [
        { row: 0, pos: 0.14 }, { row: 0, pos: 0.72 },
        { row: 1, pos: 0.24 }, { row: 1, pos: 0.86 },
        { row: 2, pos: 0.18 }, { row: 2, pos: 0.56 }, { row: 2, pos: 0.88 },
      ];
      let dragKf = null, scrubPh = false, phPos = 0.2;

      kfs.forEach((k) => {
        const el = document.createElement('div');
        el.className = 'kf-dia';
        k.el = el;
        el.addEventListener('pointerdown', (e) => {
          e.stopPropagation(); idle.markInput(); dragKf = k;
          el.setPointerCapture(e.pointerId);
        });
        rows[k.row].appendChild(el);
      });

      tracks.addEventListener('pointerdown', (e) => {
        if (dragKf) return;
        idle.markInput(); scrubPh = true;
        const r = tracks.getBoundingClientRect();
        phPos = FORMA.clamp((e.clientX - r.left) / r.width, 0.02, 0.98);
        tracks.setPointerCapture(e.pointerId);
      });
      tracks.addEventListener('pointermove', (e) => {
        const r = tracks.getBoundingClientRect();
        const p = FORMA.clamp((e.clientX - r.left) / r.width, 0.05, 0.95);
        if (dragKf) { idle.markInput(); dragKf.pos = p; }
        else if (scrubPh) { idle.markInput(); phPos = p; }
      });
      window.addEventListener('pointerup', () => { dragKf = null; scrubPh = false; });

      FORMA.createLoop(({ dt }) => {
        if (!scrubPh) {
          phPos = (phPos + dt * (Number(FORMA.params.playheadSpeed) || 0.32)) % 1;
        }
        ph.style.left = (phPos * 100).toFixed(2) + '%';
        const frame = Math.round(phPos * 60);
        tc.textContent = '00:00:' + String(frame).padStart(2, '0');

        for (let r = 0; r < 3; r++) {
          const list = kfs.filter((k) => k.row === r).map((k) => k.pos);
          const minP = Math.min.apply(null, list), maxP = Math.max.apply(null, list);
          const sp = document.getElementById('kf-s' + r);
          sp.style.left = (minP * 100) + '%';
          sp.style.width = ((maxP - minP) * 100) + '%';
        }
        kfs.forEach((k) => {
          k.el.style.left = (k.pos * 100).toFixed(2) + '%';
          k.el.classList.toggle('hit', Math.abs(k.pos - phPos) < 0.032);
        });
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
    summaryZh: '交互式 PBR 粗糙度调节器，连续平滑地将高反光球体从镜面铬（0.05）过渡至哑光陶土（0.95）。',
    summaryEn: 'Continuous roughness scrubber shifting a shaded studio sphere from mirror chrome (0.05) to matte clay (0.95).',
    tags: ['设计工具', '光学材质'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'dark',
    params: [
      { key: 'roughness', labelZh: '粗糙度', labelEn: 'Roughness', type: 'range', defaultValue: 0.25, min: 0.05, max: 0.95, step: 0.01 },
      { key: 'tint', labelZh: '材质基底色', labelEn: 'Base Tint', type: 'color', defaultValue: '#94a3b8' },
    ],
    html: `
      <div class="mr-card" id="mr-card">
        <canvas id="mr-cv" width="356" height="168"></canvas>
        <div class="mr-row" id="mr-row">
          <span class="mr-lbl mono">ROUGH</span>
          <div class="mr-track" id="mr-track">
            <div class="mr-fill" id="mr-fill"></div>
            <div class="mr-thumb" id="mr-thumb"></div>
          </div>
          <span class="mr-val mono" id="mr-val">0.25</span>
        </div>
      </div>
    `,
    css: `
      .mr-card {
        width: 380px; background: var(--card-bg); border: 1px solid var(--line);
        border-radius: 18px; padding: 12px;
        box-shadow: 0 18px 46px rgba(0,0,0,0.45);
      }
      [data-theme="light"] .mr-card { box-shadow: 0 12px 30px rgba(0,0,0,0.08); }
      #mr-cv {
        width: 356px; height: 168px; border-radius: 12px; display: block;
        background: radial-gradient(circle at 50% 42%, #1a1d27, #090a0e);
        border: 1px solid var(--line);
      }
      .mr-row {
        display: flex; align-items: center; gap: 10px; margin-top: 12px;
        cursor: ew-resize; touch-action: none;
      }
      .mr-lbl { font-size: 10px; font-weight: 700; color: var(--ink-3); }
      .mr-track { flex: 1; height: 7px; border-radius: 99px; background: var(--card-surface); border: 1px solid var(--line); position: relative; }
      .mr-fill { position: absolute; inset: 0 auto 0 0; border-radius: 99px; background: linear-gradient(90deg, #e2e8f0, #64748b); }
      .mr-thumb {
        position: absolute; top: 50%; width: 17px; height: 17px; border-radius: 50%;
        background: #fff; border: 2px solid #94a3b8;
        transform: translate(-50%, -50%); box-shadow: 0 2px 8px rgba(0,0,0,0.35);
      }
      .mr-val { width: 34px; text-align: right; font-size: 12px; font-weight: 700; color: var(--ink); }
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
      const idle = FORMA.createIdleController(card, 2400);

      const W = 356, H = 168, CX = W / 2, CY = H / 2, R = 60;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.scale(dpr, dpr);

      const spR = new FORMA.Spring(Number(FORMA.params.roughness) || 0.25, { stiffness: 200, damping: 22 });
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
          spR.set(0.5 + Math.sin(elapsed * 1.15) * 0.44);
        }
        const rough = FORMA.clamp(spR.step(dt), 0.05, 0.95);
        const gloss = 1 - rough;
        const tint = String(FORMA.params.tint || '#94a3b8');

        ctx.clearRect(0, 0, W, H);
        // Base diffuse + chrome horizon inside clipped sphere
        ctx.save();
        ctx.beginPath(); ctx.arc(CX, CY, R, 0, Math.PI * 2); ctx.clip();

        // Matte clay base
        const base = ctx.createRadialGradient(CX - 22, CY - 24, 6, CX, CY, R * 1.1);
        base.addColorStop(0, '#f1f5f9');
        base.addColorStop(0.55, tint);
        base.addColorStop(1, '#1e293b');
        ctx.fillStyle = base;
        ctx.fillRect(CX - R, CY - R, R * 2, R * 2);

        // Studio environment horizon reflection (sharp at low roughness, blurred out at high)
        const envAlpha = gloss * 0.85;
        if (envAlpha > 0.02) {
          const hy = CY + Math.sin(elapsed * 0.9) * 8;
          const eg = ctx.createLinearGradient(CX, CY - R, CX, CY + R);
          eg.addColorStop(0, 'rgba(224,242,254,' + (envAlpha * 0.9).toFixed(2) + ')');
          eg.addColorStop(0.46, 'rgba(56,189,248,' + (envAlpha * 0.35).toFixed(2) + ')');
          eg.addColorStop(0.51, 'rgba(15,23,42,' + (envAlpha * 0.95).toFixed(2) + ')');
          eg.addColorStop(0.78, 'rgba(71,85,105,' + (envAlpha * 0.6).toFixed(2) + ')');
          eg.addColorStop(1, 'rgba(148,163,184,' + (envAlpha * 0.5).toFixed(2) + ')');
          ctx.fillStyle = eg;
          ctx.fillRect(CX - R, hy - R, R * 2, R * 2);
        }

        // Specular highlight lobe shrinks and intensifies as roughness drops
        const sx = CX - 22 + Math.cos(elapsed * 0.8) * 10;
        const sy = CY - 24 + Math.sin(elapsed * 0.6) * 6;
        const specRad = 12 + rough * 44;
        const sg = ctx.createRadialGradient(sx, sy, 1, sx, sy, specRad);
        sg.addColorStop(0, 'rgba(255,255,255,' + (0.28 + gloss * 0.72).toFixed(2) + ')');
        sg.addColorStop(0.4, 'rgba(255,255,255,' + (0.1 + gloss * 0.32).toFixed(2) + ')');
        sg.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = sg;
        ctx.fillRect(CX - R, CY - R, R * 2, R * 2);

        // Fresnel rim
        ctx.strokeStyle = 'rgba(255,255,255,' + (0.12 + gloss * 0.45).toFixed(2) + ')';
        ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(CX, CY, R - 1, 0, Math.PI * 2); ctx.stroke();
        ctx.restore();

        // Mode label
        ctx.fillStyle = 'rgba(255,255,255,0.65)';
        ctx.font = '700 9px ui-monospace, monospace';
        ctx.fillText(rough < 0.25 ? 'CHROME MIRROR' : rough < 0.6 ? 'SATIN METAL' : 'MATTE CLAY', 12, 18);

        const pct = ((rough - 0.05) / 0.9) * 100;
        fill.style.width = pct + '%';
        thumb.style.left = pct + '%';
        valEl.textContent = rough.toFixed(2);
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
    summaryZh: '横向视频胶片轨道，悬停或刮擦时平滑浮起光学放大预览镜并同步更新专业时码。',
    summaryEn: 'Horizontal cinema filmstrip with a gliding spring-magnified preview loupe and live SMPTE timecode.',
    tags: ['暗黑质感', '微交互'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'dark',
    params: [
      { key: 'loupeZoom', labelZh: '预览镜尺寸', labelEn: 'Loupe Scale', type: 'range', defaultValue: 1, min: 0.85, max: 1.2, step: 0.05 },
      { key: 'accent', labelZh: '指针高亮', labelEn: 'Playhead Color', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="fs-wrap" id="fs-wrap">
        <div class="fs-loupe" id="fs-loupe">
          <div class="fs-loupe-img" id="fs-limg"></div>
          <span class="fs-tc mono" id="fs-tc">00:01:12:08</span>
        </div>
        <div class="fs-strip" id="fs-strip">
          <div class="fs-frames" id="fs-frames"></div>
          <div class="fs-head" id="fs-head"></div>
        </div>
      </div>
    `,
    css: `
      .fs-wrap {
        position: relative; width: 404px; height: 196px;
        display: flex; flex-direction: column; justify-content: flex-end;
        touch-action: none; cursor: ew-resize;
      }
      .fs-loupe {
        position: absolute; top: 8px; width: 124px; height: 82px; border-radius: 12px;
        overflow: hidden; border: 2px solid rgba(255,255,255,0.88);
        box-shadow: 0 14px 32px rgba(0,0,0,0.55);
        transform: translateX(-50%); pointer-events: none;
      }
      .fs-loupe-img { position: absolute; inset: 0; }
      .fs-tc {
        position: absolute; left: 50%; bottom: 6px; transform: translateX(-50%);
        font-size: 9px; font-weight: 700; color: #fff;
        background: rgba(0,0,0,0.62); backdrop-filter: blur(6px);
        padding: 2px 6px; border-radius: 5px;
      }
      .fs-strip {
        position: relative; height: 68px; border-radius: 12px;
        background: #0c0d12; border: 1px solid var(--line-strong);
        padding: 8px 6px; overflow: hidden;
        box-shadow: 0 12px 30px rgba(0,0,0,0.4);
      }
      .fs-frames { display: grid; grid-template-columns: repeat(8, 1fr); gap: 3px; height: 100%; }
      .fs-frame { border-radius: 4px; position: relative; overflow: hidden; }
      .fs-head {
        position: absolute; top: 0; bottom: 0; width: 2.5px; background: var(--accent);
        box-shadow: 0 0 12px var(--accent); pointer-events: none;
      }
    `,
    js: `
      const wrap = document.getElementById('fs-wrap');
      const strip = document.getElementById('fs-strip');
      const framesEl = document.getElementById('fs-frames');
      const loupe = document.getElementById('fs-loupe');
      const limg = document.getElementById('fs-limg');
      const tc = document.getElementById('fs-tc');
      const head = document.getElementById('fs-head');
      const idle = FORMA.createIdleController(wrap, 2400);

      const scenes = [
        'linear-gradient(135deg,#0f172a,#1d4ed8 60%,#38bdf8)',
        'linear-gradient(135deg,#1e1b4b,#6d28d9 60%,#c084fc)',
        'linear-gradient(135deg,#4c0519,#be123c 55%,#fb7185)',
        'linear-gradient(135deg,#431407,#ea580c 55%,#facc15)',
        'linear-gradient(135deg,#064e3b,#059669 55%,#34d399)',
        'linear-gradient(135deg,#0c4a6e,#0284c7 55%,#7dd3fc)',
        'linear-gradient(135deg,#312e81,#4f46e5 55%,#ec4899)',
        'linear-gradient(135deg,#18181b,#52525b 55%,#e4e4e7)',
      ];
      scenes.forEach((bg) => {
        const f = document.createElement('div');
        f.className = 'fs-frame';
        f.style.background = bg;
        framesEl.appendChild(f);
      });

      const spT = new FORMA.Spring(0.38, { stiffness: 260, damping: 24 });
      function setPtr(e) {
        const r = strip.getBoundingClientRect();
        spT.set(FORMA.clamp((e.clientX - r.left) / r.width, 0.04, 0.96));
      }
      wrap.addEventListener('pointermove', (e) => { idle.markInput(); setPtr(e); });
      wrap.addEventListener('pointerdown', (e) => { idle.markInput(); setPtr(e); });

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          spT.set(0.5 + Math.sin(elapsed * 0.95) * 0.42);
        }
        const t = FORMA.clamp(spT.step(dt), 0.02, 0.98);
        const idx = Math.min(scenes.length - 1, Math.floor(t * scenes.length));
        const x = t * 404;
        const lx = FORMA.clamp(x, 66, 404 - 66);
        const zoom = Number(FORMA.params.loupeZoom) || 1;
        loupe.style.left = lx.toFixed(1) + 'px';
        loupe.style.transform = 'translateX(-50%) scale(' + zoom + ')';
        limg.style.background = scenes[idx];
        head.style.left = x.toFixed(1) + 'px';

        const totalFrames = Math.round(t * 1440);
        const ff = totalFrames % 24;
        const ss = Math.floor(totalFrames / 24) % 60;
        const mm = Math.floor(totalFrames / 1440);
        tc.textContent = '00:0' + mm + ':' + String(ss).padStart(2, '0') + ':' + String(ff).padStart(2, '0');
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
    summaryZh: '拟真微纹黑胶唱盘，含金属唱臂抬落摆动、33/45 RPM 转速切换与交互式 Pitch 变调推子。',
    summaryEn: 'Spinning grooved vinyl deck with articulated tonearm swing, 33/45 RPM toggle, and interactive pitch control.',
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
      { key: 'accent', labelZh: '唱片标色', labelEn: 'Label Color', type: 'color', defaultValue: '#f43f5e' },
    ],
    html: `
      <div class="vn-deck" id="vn-deck">
        <div class="vn-platter" id="vn-platter">
          <canvas id="vn-cv" width="184" height="184"></canvas>
        </div>
        <div class="vn-arm-pivot">
          <div class="vn-arm" id="vn-arm"><i></i></div>
        </div>
        <div class="vn-side">
          <div class="vn-rpm-row">
            <button class="vn-rpm active" data-r="33">33</button>
            <button class="vn-rpm" data-r="45">45</button>
          </div>
          <div class="vn-pitch" id="vn-pitch">
            <div class="vn-pknob" id="vn-pknob"></div>
          </div>
          <div class="vn-read mono" id="vn-read">33.3 RPM</div>
          <button class="vn-play on" id="vn-play">PLAY</button>
        </div>
      </div>
    `,
    css: `
      .vn-deck {
        position: relative; width: 326px; height: 214px; border-radius: 20px;
        background: linear-gradient(155deg, #1b1c22, #0d0e12);
        border: 1px solid var(--line-strong); padding: 14px 16px;
        display: flex; align-items: center; justify-content: space-between;
        box-shadow: 0 20px 48px rgba(0,0,0,0.52);
      }
      [data-theme="light"] .vn-deck { background: linear-gradient(155deg, #f3f4f6, #e5e7eb); box-shadow: 0 12px 32px rgba(0,0,0,0.12); }
      .vn-platter {
        width: 184px; height: 184px; border-radius: 50%;
        box-shadow: 0 8px 24px rgba(0,0,0,0.55), 0 0 0 2px rgba(255,255,255,0.08);
        cursor: pointer;
      }
      #vn-cv { width: 100%; height: 100%; border-radius: 50%; display: block; }
      .vn-arm-pivot {
        position: absolute; right: 94px; top: 24px; width: 22px; height: 22px;
        border-radius: 50%; background: #3a3a42; border: 2px solid #71717a;
        z-index: 3; pointer-events: none;
      }
      .vn-arm {
        position: absolute; left: 9px; top: 9px; width: 4px; height: 118px;
        background: linear-gradient(90deg, #a1a1aa, #f4f4f5, #71717a);
        border-radius: 4px; transform-origin: 2px 0;
        box-shadow: 0 6px 12px rgba(0,0,0,0.45);
      }
      .vn-arm i {
        position: absolute; left: -4px; bottom: -6px; width: 12px; height: 18px;
        border-radius: 3px; background: #27272a; border: 1px solid #a1a1aa;
      }
      .vn-side { width: 78px; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: space-between; }
      .vn-rpm-row { display: flex; gap: 4px; width: 100%; }
      .vn-rpm {
        flex: 1; border: 1px solid var(--line); background: rgba(255,255,255,0.06);
        color: var(--ink-2); font-size: 10px; font-weight: 700; padding: 5px 0;
        border-radius: 7px; cursor: pointer;
      }
      .vn-rpm.active { background: var(--accent); color: #fff; border-color: transparent; }
      .vn-pitch {
        position: relative; width: 18px; height: 82px; border-radius: 99px;
        background: rgba(0,0,0,0.35); border: 1px solid var(--line);
        cursor: ns-resize; touch-action: none;
      }
      .vn-pknob {
        position: absolute; left: 50%; width: 26px; height: 12px; border-radius: 4px;
        background: #e4e4e7; border: 1px solid #71717a; transform: translate(-50%, -50%);
        box-shadow: 0 2px 6px rgba(0,0,0,0.4);
      }
      .vn-read { font-size: 9px; color: var(--ink-2); font-weight: 700; }
      .vn-play {
        width: 100%; padding: 6px 0; border-radius: 8px; border: 1px solid var(--line);
        background: rgba(255,255,255,0.08); color: var(--ink); font-size: 10px; font-weight: 700;
        cursor: pointer;
      }
      .vn-play.on { background: #30d158; color: #052e16; border-color: transparent; }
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

      const S = 184, C = S / 2;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = S * dpr; cv.height = S * dpr;
      ctx.scale(dpr, dpr);

      let playing = true;
      let baseRpm = Number(FORMA.params.rpm) || 33;
      const spPitch = new FORMA.Spring(Number(FORMA.params.pitch) || 0, { stiffness: 220, damping: 24 });
      const spSpeed = new FORMA.Spring(1, { stiffness: 70, damping: 16 });
      const spArm = new FORMA.Spring(22, { stiffness: 130, damping: 18 });
      let angle = 0;

      function syncBtns() {
        rpmBtns.forEach((b) => b.classList.toggle('active', Number(b.dataset.r) === baseRpm));
        playBtn.classList.toggle('on', playing);
        playBtn.textContent = playing ? 'SPINNING' : 'STOPPED';
        spArm.set(playing ? 23 : 4);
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
          spPitch.set(Math.sin(elapsed * 0.7) * 6);
        }
        const pitch = spPitch.step(dt);
        const effRpm = (baseRpm === 45 ? 45 : 33.3) * (1 + pitch / 100);
        spSpeed.set(playing ? effRpm / 33.3 : 0);
        const spd = spSpeed.step(dt);
        angle += dt * spd * 2.6;
        const armDeg = spArm.step(dt);
        arm.style.transform = 'rotate(' + armDeg.toFixed(2) + 'deg)';
        pknob.style.top = ((0.5 - pitch / 24) * 100).toFixed(1) + '%';
        read.textContent = (playing ? effRpm.toFixed(1) : '0.0') + ' RPM';

        // Render grooved vinyl
        ctx.clearRect(0, 0, S, S);
        ctx.save(); ctx.translate(C, C); ctx.rotate(angle);
        ctx.fillStyle = '#0e0f13';
        ctx.beginPath(); ctx.arc(0, 0, 88, 0, Math.PI * 2); ctx.fill();
        for (let r = 34; r <= 84; r += 3.5) {
          ctx.strokeStyle = r % 7 === 0 ? 'rgba(255,255,255,0.09)' : 'rgba(255,255,255,0.04)';
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke();
        }
        // Center label
        ctx.fillStyle = String(FORMA.params.accent || '#f43f5e');
        ctx.beginPath(); ctx.arc(0, 0, 29, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.85)';
        ctx.fillRect(-14, -10, 28, 3);
        ctx.fillStyle = '#18181b';
        ctx.beginPath(); ctx.arc(0, 0, 5, 0, Math.PI * 2); ctx.fill();
        ctx.restore();

        // Stationary optical sheen across grooves
        const sheen = ctx.createLinearGradient(0, 0, S, S);
        sheen.addColorStop(0.25, 'rgba(255,255,255,0)');
        sheen.addColorStop(0.48, 'rgba(255,255,255,0.12)');
        sheen.addColorStop(0.55, 'rgba(255,255,255,0)');
        ctx.fillStyle = sheen;
        ctx.beginPath(); ctx.arc(C, C, 88, 0, Math.PI * 2); ctx.fill();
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
    summaryZh: '视频 V1 与音频 A1 双轨非线性剪辑时间线，拖拽片段靠近剪切点时触发磁吸与金线吸附反馈。',
    summaryEn: 'Video + Audio dual-track NLE timeline where dragged clips magnetically snap to playhead and cut boundaries.',
    tags: ['设计工具', '暗黑质感'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'dark',
    params: [
      { key: 'snapRadius', labelZh: '吸附半径', labelEn: 'Snap Radius', type: 'range', defaultValue: 18, min: 6, max: 32, step: 2, unit: 'px' },
      { key: 'accent', labelZh: '磁吸线色', labelEn: 'Snap Line', type: 'color', defaultValue: '#facc15' },
    ],
    html: `
      <div class="dt-card" id="dt-card">
        <div class="dt-head">
          <span class="mono">MAGNETIC NLE · V1 / A1</span>
          <span class="dt-badge mono" id="dt-badge">SNAPPED</span>
        </div>
        <div class="dt-board" id="dt-board">
          <div class="dt-track">
            <span class="dt-tag mono">V1</span>
            <div class="dt-lane" id="dt-v1">
              <div class="dt-clip fixed" style="left:6px;width:108px;background:linear-gradient(90deg,#2563eb,#38bdf8)">A-Roll 01</div>
              <div class="dt-clip drag" id="dt-dclip" style="width:124px;background:linear-gradient(90deg,#7c3aed,#ec4899)">B-Roll Cut</div>
            </div>
          </div>
          <div class="dt-track">
            <span class="dt-tag mono">A1</span>
            <div class="dt-lane">
              <div class="dt-clip audio" style="left:6px;width:196px;">
                <span class="dt-wave"></span>
              </div>
              <div class="dt-clip audio" style="left:210px;width:118px;">
                <span class="dt-wave"></span>
              </div>
            </div>
          </div>
          <div class="dt-snapline" id="dt-snap"></div>
          <div class="dt-playhead" id="dt-ph"></div>
        </div>
      </div>
    `,
    css: `
      .dt-card {
        width: 404px; background: var(--card-bg); border: 1px solid var(--line);
        border-radius: 16px; padding: 12px 14px;
        box-shadow: 0 18px 46px rgba(0,0,0,0.45);
      }
      [data-theme="light"] .dt-card { box-shadow: 0 12px 30px rgba(0,0,0,0.08); }
      .dt-head { display: flex; justify-content: space-between; align-items: center; font-size: 10px; color: var(--ink-3); margin-bottom: 10px; }
      .dt-badge {
        font-size: 9px; font-weight: 700; padding: 2px 7px; border-radius: 5px;
        background: rgba(250,204,21,0.18); color: #facc15; opacity: 0.35; transition: opacity 140ms ease;
      }
      .dt-badge.on { opacity: 1; }
      .dt-board {
        position: relative; display: flex; flex-direction: column; gap: 8px;
        padding: 10px; border-radius: 12px; background: var(--card-surface);
        border: 1px solid var(--line); touch-action: none;
      }
      .dt-track { display: flex; align-items: center; gap: 8px; }
      .dt-tag { width: 22px; font-size: 10px; font-weight: 700; color: var(--ink-3); }
      .dt-lane { position: relative; flex: 1; height: 42px; border-radius: 8px; background: rgba(128,128,128,0.08); overflow: hidden; }
      .dt-clip {
        position: absolute; top: 4px; height: 34px; border-radius: 7px;
        display: flex; align-items: center; padding: 0 10px;
        font-size: 10px; font-weight: 700; color: #fff;
        border: 1px solid rgba(255,255,255,0.22);
      }
      .dt-clip.drag { cursor: grab; box-shadow: 0 6px 16px rgba(0,0,0,0.35); }
      .dt-clip.drag:active { cursor: grabbing; }
      .dt-clip.audio { background: linear-gradient(90deg, #065f46, #0d9488); padding: 0 6px; }
      .dt-wave {
        width: 100%; height: 18px;
        background: repeating-linear-gradient(90deg, rgba(255,255,255,0.65) 0 2px, transparent 2px 5px);
        mask-image: linear-gradient(180deg, transparent 10%, #000 50%, transparent 90%);
      }
      .dt-snapline {
        position: absolute; top: 4px; bottom: 4px; width: 2px; background: var(--accent);
        box-shadow: 0 0 12px var(--accent); opacity: 0; pointer-events: none; transition: opacity 100ms ease;
      }
      .dt-playhead {
        position: absolute; top: 0; bottom: 0; width: 1.5px; background: #ff453a; pointer-events: none;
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

      // Cut boundaries inside lane: 116 (end of A-Roll), 204 (audio cut 1), 210 (audio cut 2)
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
        const raw = FORMA.clamp(e.clientX - r.left - offX, 114, r.width - 128);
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
          if (Math.abs(x - stops[i]) < 2.4) hit = stops[i];
        }
        const laneOffset = 40; // padding + tag + gap
        if (hit >= 0) {
          snapLine.style.left = (laneOffset + hit) + 'px';
          snapLine.style.opacity = '1';
          badge.classList.add('on');
        } else {
          snapLine.style.opacity = '0';
          badge.classList.remove('on');
        }

        const phX = laneOffset + ((elapsed * 42) % 316);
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
    summaryZh: '6 段专业棚级均衡器推子台，实时拖动频段推子平滑重塑上方发光样条频响曲线。',
    summaryEn: 'Six studio EQ faders dynamically shaping a glowing spline frequency response curve in real time.',
    tags: ['暗黑质感', '微交互'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '曲线光色', labelEn: 'Curve Color', type: 'color', defaultValue: '#38bdf8' },
      { key: 'glowIntensity', labelZh: '泛光强度', labelEn: 'Glow', type: 'range', defaultValue: 0.7, min: 0.1, max: 1, step: 0.05 },
    ],
    html: `
      <div class="eq-card" id="eq-card">
        <canvas id="eq-cv" width="368" height="106"></canvas>
        <div class="eq-faders" id="eq-faders"></div>
      </div>
    `,
    css: `
      .eq-card {
        width: 392px; background: var(--card-bg); border: 1px solid var(--line);
        border-radius: 18px; padding: 12px;
        box-shadow: 0 18px 46px rgba(0,0,0,0.45);
      }
      [data-theme="light"] .eq-card { box-shadow: 0 12px 30px rgba(0,0,0,0.08); }
      #eq-cv {
        width: 368px; height: 106px; border-radius: 11px; display: block;
        background: #0a0b10; border: 1px solid var(--line);
      }
      [data-theme="light"] #eq-cv { background: #f1f5f9; }
      .eq-faders {
        display: grid; grid-template-columns: repeat(6, 1fr); gap: 8px; margin-top: 10px;
      }
      .eq-col { display: flex; flex-direction: column; align-items: center; gap: 5px; }
      .eq-slot {
        position: relative; width: 28px; height: 74px; border-radius: 9px;
        background: var(--card-surface); border: 1px solid var(--line);
        cursor: ns-resize; touch-action: none;
      }
      .eq-slot::before {
        content: ""; position: absolute; left: 50%; top: 8px; bottom: 8px; width: 2px;
        background: var(--line-strong); transform: translateX(-50%); border-radius: 2px;
      }
      .eq-cap {
        position: absolute; left: 50%; width: 22px; height: 12px; border-radius: 4px;
        background: var(--accent); border: 1.5px solid #fff;
        transform: translate(-50%, -50%); box-shadow: 0 2px 8px rgba(0,0,0,0.35);
        pointer-events: none;
      }
      .eq-hz { font-size: 9px; font-weight: 700; color: var(--ink-3); }
    `,
    js: `
      const card = document.getElementById('eq-card');
      const cv = document.getElementById('eq-cv');
      const ctx = cv.getContext('2d');
      const fadersEl = document.getElementById('eq-faders');
      const idle = FORMA.createIdleController(card, 2500);

      const W = 368, H = 106;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.scale(dpr, dpr);

      const labels = ['60', '200', '600', '2k', '6k', '14k'];
      const init = [0.68, 0.56, 0.36, 0.52, 0.74, 0.62];
      const bands = labels.map((hz, i) => {
        const col = document.createElement('div');
        col.className = 'eq-col';
        col.innerHTML = '<div class="eq-slot"><div class="eq-cap"></div></div><span class="eq-hz mono">' + hz + '</span>';
        fadersEl.appendChild(col);
        const slot = col.children[0], cap = slot.children[0];
        const sp = new FORMA.Spring(init[i], { stiffness: 240, damping: 22 });
        let down = false;
        function setPtr(e) {
          const r = slot.getBoundingClientRect();
          sp.set(1 - FORMA.clamp((e.clientY - r.top) / r.height, 0.08, 0.92));
        }
        slot.addEventListener('pointerdown', (e) => { down = true; idle.markInput(); slot.setPointerCapture(e.pointerId); setPtr(e); });
        slot.addEventListener('pointermove', (e) => { if (down) { idle.markInput(); setPtr(e); } });
        window.addEventListener('pointerup', () => { down = false; });
        return { sp, cap };
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          bands.forEach((b, i) => {
            b.sp.set(0.5 + Math.sin(elapsed * 1.45 + i * 0.95) * 0.32);
          });
        }
        const vals = bands.map((b) => {
          const v = FORMA.clamp(b.sp.step(dt), 0.08, 0.92);
          b.cap.style.top = ((1 - v) * 100).toFixed(1) + '%';
          return v;
        });

        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#38bdf8');
        const glow = Number(FORMA.params.glowIntensity) || 0.7;
        ctx.clearRect(0, 0, W, H);

        // 0 dB center hairline
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)';
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(0, H / 2); ctx.lineTo(W, H / 2); ctx.stroke();

        const pts = vals.map((v, i) => [28 + (i * (W - 56)) / 5, (1 - v) * (H - 18) + 9]);

        // Smooth spline path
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
        ctx.globalAlpha = 0.25 * glow;
        ctx.fillStyle = grad; ctx.fill();
        ctx.restore();

        ctx.strokeStyle = accent;
        ctx.lineWidth = 2.6;
        ctx.shadowColor = accent;
        ctx.shadowBlur = 12 * glow;
        ctx.stroke();
        ctx.shadowBlur = 0;

        pts.forEach(([x, y]) => {
          ctx.fillStyle = '#ffffff';
          ctx.beginPath(); ctx.arc(x, y, 3.2, 0, Math.PI * 2); ctx.fill();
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
    summaryZh: '可拖拽投掷的悬浮画中画视频窗，松手后依据惯性速度以弹性物理吸附至视口四角。',
    summaryEn: 'Draggable Picture-in-Picture window flinging and snapping with spring physics to all four viewport corners.',
    tags: ['弹簧动画', '微交互'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'dark',
    params: [
      { key: 'stiffness', labelZh: '吸附刚度', labelEn: 'Snap Stiffness', type: 'range', defaultValue: 260, min: 120, max: 440, step: 10 },
      { key: 'damping', labelZh: '弹簧阻尼', labelEn: 'Damping', type: 'range', defaultValue: 21, min: 12, max: 36, step: 1 },
      { key: 'accent', labelZh: '落点光框', labelEn: 'Dock Highlight', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="pip-stage" id="pip-stage">
        <div class="pip-slot tl"></div><div class="pip-slot tr"></div>
        <div class="pip-slot bl"></div><div class="pip-slot br"></div>
        <div class="pip-win" id="pip-win">
          <div class="pip-live"><i class="pip-dot"></i>LIVE</div>
          <div class="pip-wave"></div>
        </div>
      </div>
    `,
    css: `
      .pip-stage {
        position: relative; width: 392px; height: 228px; border-radius: 18px;
        background: radial-gradient(circle at 50% 45%, #161822, #090a0e);
        border: 1px solid var(--line-strong); overflow: hidden; touch-action: none;
        box-shadow: 0 18px 46px rgba(0,0,0,0.48);
      }
      [data-theme="light"] .pip-stage { background: radial-gradient(circle at 50% 45%, #f8fafc, #e2e8f0); box-shadow: 0 12px 30px rgba(0,0,0,0.1); }
      .pip-slot {
        position: absolute; width: 116px; height: 70px; border-radius: 12px;
        border: 1px dashed var(--line-strong); opacity: 0.45; pointer-events: none;
        transition: border-color 160ms ease, opacity 160ms ease;
      }
      .pip-slot.active { border-color: var(--accent); opacity: 0.95; }
      .pip-slot.tl { left: 14px; top: 14px; } .pip-slot.tr { right: 14px; top: 14px; }
      .pip-slot.bl { left: 14px; bottom: 14px; } .pip-slot.br { right: 14px; bottom: 14px; }
      .pip-win {
        position: absolute; left: 0; top: 0; width: 116px; height: 70px; border-radius: 12px;
        background: linear-gradient(135deg, #2563eb, #7c3aed 58%, #ec4899);
        border: 1.5px solid rgba(255,255,255,0.6);
        box-shadow: 0 12px 28px rgba(0,0,0,0.48);
        padding: 7px 9px; cursor: grab; display: flex; flex-direction: column; justify-content: space-between;
      }
      .pip-win:active { cursor: grabbing; }
      .pip-live {
        display: inline-flex; align-items: center; gap: 4px; width: fit-content;
        font-size: 8px; font-weight: 800; color: #fff; background: rgba(0,0,0,0.42);
        padding: 2px 6px; border-radius: 99px; letter-spacing: 0.06em;
      }
      .pip-dot { width: 5px; height: 5px; border-radius: 50%; background: #ff453a; display: inline-block; }
      .pip-wave {
        height: 4px; border-radius: 99px; background: rgba(255,255,255,0.72); width: 64%;
      }
    `,
    js: `
      const stg = document.getElementById('pip-stage');
      const win = document.getElementById('pip-win');
      const slots = Array.from(stg.querySelectorAll('.pip-slot'));
      const idle = FORMA.createIdleController(stg, 2600);

      const corners = [
        [14, 14], [262, 14], [14, 144], [262, 144]
      ];
      let cIdx = 3;
      const sx = new FORMA.Spring(corners[3][0], { stiffness: 260, damping: 21 });
      const sy = new FORMA.Spring(corners[3][1], { stiffness: 260, damping: 21 });

      function snapCorner(idx) {
        cIdx = idx;
        sx.set(corners[idx][0]); sy.set(corners[idx][1]);
        slots.forEach((s, i) => s.classList.toggle('active', i === idx));
      }
      snapCorner(3);

      let dragging = false, ox = 0, oy = 0, vx = 0, vy = 0, lastX = 0, lastY = 0;
      win.addEventListener('pointerdown', (e) => {
        dragging = true; idle.markInput();
        const r = stg.getBoundingClientRect();
        ox = e.clientX - r.left - sx.value;
        oy = e.clientY - r.top - sy.value;
        lastX = e.clientX; lastY = e.clientY; vx = 0; vy = 0;
        win.setPointerCapture(e.pointerId);
      });
      stg.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        idle.markInput();
        vx = (e.clientX - lastX) * 14;
        vy = (e.clientY - lastY) * 14;
        lastX = e.clientX; lastY = e.clientY;
        const r = stg.getBoundingClientRect();
        const nx = FORMA.clamp(e.clientX - r.left - ox, 6, 392 - 122);
        const ny = FORMA.clamp(e.clientY - r.top - oy, 6, 228 - 76);
        sx.snap(nx); sy.snap(ny);
      });
      window.addEventListener('pointerup', () => {
        if (!dragging) return;
        dragging = false;
        const projX = sx.value + vx * 0.14;
        const projY = sy.value + vy * 0.14;
        const right = projX > 138 ? 1 : 0;
        const bottom = projY > 79 ? 2 : 0;
        sx.impulse(vx); sy.impulse(vy);
        snapCorner(bottom + right);
      });

      stg.addEventListener('click', (e) => {
        if (e.target.closest('#pip-win')) return;
        idle.markInput();
        const r = stg.getBoundingClientRect();
        const right = (e.clientX - r.left) > r.width / 2 ? 1 : 0;
        const bottom = (e.clientY - r.top) > r.height / 2 ? 2 : 0;
        snapCorner(bottom + right);
      });

      const cycle = [3, 1, 0, 2];
      let step = 0, lastT = -1.2;
      FORMA.createLoop(({ dt, elapsed }) => {
        const k = Number(FORMA.params.stiffness) || 260;
        const d = Number(FORMA.params.damping) || 21;
        sx.stiffness = k; sx.damping = d; sy.stiffness = k; sy.damping = d;

        if (idle.idle && elapsed - lastT > 1.75) {
          lastT = elapsed;
          step = (step + 1) % cycle.length;
          snapCorner(cycle[step]);
        }
        const x = sx.step(dt), y = sy.step(dt);
        const tilt = FORMA.clamp(sx.velocity * 0.012, -8, 8);
        win.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) rotate(' + tilt.toFixed(2) + 'deg)';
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
    summaryZh: '专业相机取景框，具备实时自动追焦锁定框、曝光 HUD 与点击触发机械光圈叶片脉动。',
    summaryEn: 'Camera viewfinder with animated autofocus reticle lock, exposure HUD, and mechanical shutter blade pulse.',
    tags: ['暗黑质感', '光学材质'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'dark',
    params: [
      { key: 'blades', labelZh: '光圈叶片数', labelEn: 'Blades', type: 'range', defaultValue: 7, min: 5, max: 9, step: 1 },
      { key: 'accent', labelZh: '对焦锁定色', labelEn: 'AF Color', type: 'color', defaultValue: '#30d158' },
      { key: 'showHud', labelZh: '曝光信息栏', labelEn: 'Exposure HUD', type: 'toggle', defaultValue: true },
    ],
    html: `
      <div class="af-box" id="af-box">
        <canvas id="af-cv" width="380" height="224"></canvas>
        <div class="af-hud mono" id="af-hud">
          <span>f/1.8</span><span>1/250</span><span>ISO 100</span><span id="af-state">AF-S LOCK</span>
        </div>
      </div>
    `,
    css: `
      .af-box {
        position: relative; width: 380px; height: 224px; border-radius: 18px;
        overflow: hidden; background: #07080c; border: 1px solid var(--line-strong);
        cursor: crosshair; box-shadow: 0 18px 46px rgba(0,0,0,0.48);
      }
      [data-theme="light"] .af-box { box-shadow: 0 12px 30px rgba(0,0,0,0.12); }
      #af-cv { width: 100%; height: 100%; display: block; }
      .af-hud {
        position: absolute; left: 12px; right: 12px; bottom: 10px;
        display: flex; justify-content: space-between; font-size: 10px; font-weight: 700;
        color: rgba(255,255,255,0.82); background: rgba(0,0,0,0.48);
        backdrop-filter: blur(8px); padding: 5px 10px; border-radius: 8px;
        pointer-events: none;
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

      const W = 380, H = 224;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.scale(dpr, dpr);

      const spX = new FORMA.Spring(190, { stiffness: 210, damping: 20 });
      const spY = new FORMA.Spring(104, { stiffness: 210, damping: 20 });
      const spLock = new FORMA.Spring(1, { stiffness: 320, damping: 20 });
      const spShut = new FORMA.Spring(0, { stiffness: 260, damping: 22 });

      function triggerFocus(x, y) {
        spX.set(FORMA.clamp(x, 58, W - 58));
        spY.set(FORMA.clamp(y, 44, H - 54));
        spLock.snap(1.48); spLock.set(1);
        spShut.snap(1); spShut.set(0);
      }

      box.addEventListener('pointerdown', (e) => {
        idle.markInput();
        const r = box.getBoundingClientRect();
        triggerFocus(e.clientX - r.left, e.clientY - r.top);
      });

      const targets = [[190, 104], [116, 86], [268, 122], [190, 96]];
      let tIdx = 0, lastT = 0;

      FORMA.createLoop(({ dt, elapsed }) => {
        hud.style.opacity = FORMA.params.showHud === false ? '0' : '1';
        if (idle.idle && elapsed - lastT > 1.8) {
          lastT = elapsed;
          tIdx = (tIdx + 1) % targets.length;
          triggerFocus(targets[tIdx][0], targets[tIdx][1]);
        }
        const fx = spX.step(dt), fy = spY.step(dt);
        const lk = spLock.step(dt);
        const sh = FORMA.clamp(spShut.step(dt), 0, 1);
        const blades = Math.round(Number(FORMA.params.blades) || 7);
        const accent = String(FORMA.params.accent || '#30d158');

        // Ambient bokeh backdrop
        const bg = ctx.createLinearGradient(0, 0, W, H);
        bg.addColorStop(0, '#0f172a'); bg.addColorStop(0.55, '#1e1b4b'); bg.addColorStop(1, '#09090b');
        ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
        [[112, 84, 38, 'rgba(56,189,248,0.28)'], [270, 120, 44, 'rgba(244,63,94,0.25)'], [190, 102, 54, 'rgba(250,204,21,0.18)']].forEach(([bx, by, br, c]) => {
          const rg = ctx.createRadialGradient(bx, by, 2, bx, by, br);
          rg.addColorStop(0, c); rg.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(bx, by, br, 0, Math.PI * 2); ctx.fill();
        });

        // Viewfinder thirds
        ctx.strokeStyle = 'rgba(255,255,255,0.12)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(W / 3, 0); ctx.lineTo(W / 3, H);
        ctx.moveTo((W * 2) / 3, 0); ctx.lineTo((W * 2) / 3, H);
        ctx.moveTo(0, H / 3); ctx.lineTo(W, H / 3);
        ctx.moveTo(0, (H * 2) / 3); ctx.lineTo(W, (H * 2) / 3);
        ctx.stroke();

        // Autofocus reticle
        const locked = Math.abs(lk - 1) < 0.08;
        stateEl.textContent = locked ? 'AF-S LOCK' : 'FOCUSING...';
        const rs = 26 * lk;
        ctx.strokeStyle = locked ? accent : '#ff9f0a';
        ctx.lineWidth = 2;
        const cl = 9;
        [[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([sx, sy]) => {
          const x = fx + sx * rs, y = fy + sy * rs;
          ctx.beginPath();
          ctx.moveTo(x - sx * cl, y); ctx.lineTo(x, y); ctx.lineTo(x, y - sy * cl);
          ctx.stroke();
        });
        ctx.fillStyle = locked ? accent : '#ff9f0a';
        ctx.beginPath(); ctx.arc(fx, fy, 2.2, 0, Math.PI * 2); ctx.fill();

        // Mechanical aperture blades pulse
        const openR = FORMA.lerp(136, 42, sh);
        ctx.save();
        ctx.translate(W / 2, H / 2 - 4);
        ctx.rotate(sh * 0.45 + elapsed * 0.08);
        ctx.strokeStyle = 'rgba(255,255,255,' + (0.12 + sh * 0.5).toFixed(2) + ')';
        ctx.fillStyle = 'rgba(8,9,14,' + (sh * 0.72).toFixed(2) + ')';
        ctx.lineWidth = 1.4;
        for (let i = 0; i < blades; i++) {
          const a = (i * Math.PI * 2) / blades;
          ctx.save(); ctx.rotate(a);
          ctx.beginPath();
          ctx.moveTo(openR, -160);
          ctx.lineTo(openR, 160);
          ctx.lineTo(260, 160);
          ctx.lineTo(260, -160);
          ctx.closePath();
          if (sh > 0.02) ctx.fill();
          ctx.beginPath(); ctx.moveTo(openR, -90); ctx.lineTo(openR, 90); ctx.stroke();
          ctx.restore();
        }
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
    summaryZh: '视频画幅适应胶囊（Fit / Fill / Cinema），点击弹簧缩放实时动态画面并切换遮幅边界。',
    summaryEn: 'Aspect zoom pill smoothly spring-resizing an animated video viewport across Fit, Fill, and Cinema 2.39:1.',
    tags: ['微交互', '暗黑质感'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'dark',
    params: [
      {
        key: 'mode', labelZh: '缩放模式', labelEn: 'Zoom Mode', type: 'select', defaultValue: 'fit',
        options: [
          { value: 'fit', labelZh: '适应 Fit', labelEn: 'Fit' },
          { value: 'fill', labelZh: '填充 Fill', labelEn: 'Fill' },
          { value: 'cinema', labelZh: '宽银幕 2.39:1', labelEn: 'Cinema' },
        ],
      },
      { key: 'accent', labelZh: '胶囊主色', labelEn: 'Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="pz-card" id="pz-card">
        <div class="pz-bezel">
          <div class="pz-screen" id="pz-screen">
            <div class="pz-orb"></div>
            <span class="pz-tag mono" id="pz-tag">FIT · 100%</span>
          </div>
          <div class="pz-bar-top" id="pz-bt"></div>
          <div class="pz-bar-btm" id="pz-bb"></div>
        </div>
        <div class="pz-pill">
          <button class="pz-btn active" data-m="fit">Fit</button>
          <button class="pz-btn" data-m="fill">Fill</button>
          <button class="pz-btn" data-m="cinema">Cinema 2.39</button>
        </div>
      </div>
    `,
    css: `
      .pz-card {
        width: 380px; background: var(--card-bg); border: 1px solid var(--line);
        border-radius: 18px; padding: 12px;
        box-shadow: 0 18px 46px rgba(0,0,0,0.45);
      }
      [data-theme="light"] .pz-card { box-shadow: 0 12px 30px rgba(0,0,0,0.08); }
      .pz-bezel {
        position: relative; width: 356px; height: 168px; border-radius: 12px;
        background: #050507; overflow: hidden; display: grid; place-items: center;
        border: 1px solid var(--line);
      }
      .pz-screen {
        position: relative; width: 280px; height: 146px; border-radius: 8px;
        background: linear-gradient(135deg, #0ea5e9, #4f46e5 52%, #ec4899);
        overflow: hidden; display: grid; place-items: center;
      }
      .pz-orb {
        position: absolute; width: 120px; height: 120px; border-radius: 50%;
        background: radial-gradient(circle, rgba(255,255,255,0.65), transparent 68%);
        animation: pzFloat 4s ease-in-out infinite alternate;
      }
      @keyframes pzFloat { from { transform: translate(-44px, -16px); } to { transform: translate(44px, 16px); } }
      .pz-tag {
        position: relative; font-size: 11px; font-weight: 700; color: #fff;
        background: rgba(0,0,0,0.45); backdrop-filter: blur(8px);
        padding: 4px 10px; border-radius: 99px;
      }
      .pz-bar-top, .pz-bar-btm {
        position: absolute; left: 0; right: 0; background: #000; pointer-events: none;
      }
      .pz-bar-top { top: 0; } .pz-bar-btm { bottom: 0; }
      .pz-pill { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; margin-top: 10px; }
      .pz-btn {
        border: 1px solid var(--line); background: var(--card-surface); color: var(--ink-2);
        font-size: 11px; font-weight: 600; padding: 6px 0; border-radius: 9px; cursor: pointer;
        transition: all 160ms ease;
      }
      .pz-btn.active { background: var(--accent); color: #fff; border-color: transparent; }
    `,
    js: `
      const card = document.getElementById('pz-card');
      const scr = document.getElementById('pz-screen');
      const tag = document.getElementById('pz-tag');
      const bt = document.getElementById('pz-bt'), bb = document.getElementById('pz-bb');
      const btns = Array.from(stage.querySelectorAll('.pz-btn'));
      const idle = FORMA.createIdleController(card, 2600);

      const cfg = {
        fit:    { scale: 1.0,  bar: 0,  label: 'FIT · 16:9' },
        fill:   { scale: 1.32, bar: 0,  label: 'FILL · 132%' },
        cinema: { scale: 1.28, bar: 24, label: 'CINEMA · 2.39:1' },
      };
      const order = ['fit', 'fill', 'cinema'];
      let cur = String(FORMA.params.mode || 'fit');
      const spS = new FORMA.Spring(cfg[cur].scale, { stiffness: 210, damping: 20 });
      const spB = new FORMA.Spring(cfg[cur].bar, { stiffness: 210, damping: 22 });

      function setMode(m) {
        if (!cfg[m]) return;
        cur = m;
        spS.set(cfg[m].scale); spB.set(cfg[m].bar);
        tag.textContent = cfg[m].label;
        btns.forEach((b) => b.classList.toggle('active', b.dataset.m === m));
      }
      btns.forEach((b) => b.addEventListener('click', () => { idle.markInput(); setMode(b.dataset.m); }));
      FORMA.onUpdate(({ reason, params }) => {
        if (reason === 'params' || reason === 'reset') setMode(String(params.mode || 'fit'));
      });

      let last = 0;
      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle && elapsed - last > 1.85) {
          last = elapsed;
          setMode(order[(order.indexOf(cur) + 1) % order.length]);
        }
        const sc = spS.step(dt), bh = Math.max(0, spB.step(dt));
        scr.style.transform = 'scale(' + sc.toFixed(3) + ')';
        bt.style.height = bh.toFixed(1) + 'px';
        bb.style.height = bh.toFixed(1) + 'px';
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
    summaryZh: '播客 ±15 秒快进快退与播放控制座，点击触发方向性弹簧旋转回弹与实时时间码跃迁。',
    summaryEn: 'Podcast -15s / Play / +15s transport with directional spring rotational recoil and live timecode update.',
    tags: ['微交互', '弹簧动画'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'light',
    params: [
      {
        key: 'skipSec', labelZh: '跳转秒数', labelEn: 'Skip Seconds', type: 'select', defaultValue: '15',
        options: [
          { value: '10', labelZh: '10 秒', labelEn: '10s' },
          { value: '15', labelZh: '15 秒', labelEn: '15s' },
          { value: '30', labelZh: '30 秒', labelEn: '30s' },
        ],
      },
      { key: 'accent', labelZh: '主按钮色', labelEn: 'Accent', type: 'color', defaultValue: '#007aff' },
    ],
    html: `
      <div class="ps-card" id="ps-card">
        <div class="ps-time mono" id="ps-time">14:28</div>
        <div class="ps-delta mono" id="ps-delta">+15s</div>
        <div class="ps-row">
          <button class="ps-skip" id="ps-back" aria-label="Skip back">
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
              <path d="M12.5 9.5A10.5 10.5 0 1 0 28.5 18.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
              <path d="M13 5.5L9.5 9.6L14 12.6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <span class="ps-num mono" id="ps-nb">15</span>
          </button>
          <button class="ps-play" id="ps-play" aria-label="Play pause">
            <svg id="ps-ico" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
              <rect x="6" y="4" width="4.5" height="16" rx="1.5"/><rect x="13.5" y="4" width="4.5" height="16" rx="1.5"/>
            </svg>
          </button>
          <button class="ps-skip" id="ps-fwd" aria-label="Skip forward">
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
              <path d="M23.5 9.5A10.5 10.5 0 1 1 7.5 18.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
              <path d="M23 5.5L26.5 9.6L22 12.6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <span class="ps-num mono" id="ps-nf">15</span>
          </button>
        </div>
      </div>
    `,
    css: `
      .ps-card {
        position: relative; width: 324px; padding: 20px 22px 22px; border-radius: 24px;
        background: var(--card-bg); border: 1px solid var(--line);
        box-shadow: 0 14px 36px rgba(0,0,0,0.09);
        display: flex; flex-direction: column; align-items: center; gap: 12px;
      }
      [data-theme="dark"] .ps-card { box-shadow: 0 18px 46px rgba(0,0,0,0.48); }
      .ps-time { font-size: 24px; font-weight: 700; color: var(--ink); letter-spacing: -0.02em; }
      .ps-delta {
        position: absolute; top: 18px; right: 20px; font-size: 11px; font-weight: 700;
        color: var(--accent); background: var(--card-surface); padding: 3px 8px;
        border-radius: 99px; opacity: 0; pointer-events: none;
      }
      .ps-row { display: flex; align-items: center; gap: 22px; }
      .ps-skip {
        position: relative; width: 56px; height: 56px; border-radius: 50%;
        border: 1px solid var(--line); background: var(--card-surface); color: var(--ink);
        display: grid; place-items: center; cursor: pointer;
      }
      .ps-num { position: absolute; font-size: 10px; font-weight: 800; top: 53%; transform: translateY(-50%); }
      .ps-play {
        width: 64px; height: 64px; border-radius: 50%; border: none;
        background: var(--accent); color: #fff; cursor: pointer;
        display: grid; place-items: center;
        box-shadow: 0 10px 24px color-mix(in srgb, var(--accent) 40%, transparent);
        transition: transform 140ms ease;
      }
      .ps-play:active { transform: scale(0.92); }
    `,
    js: `
      const card = document.getElementById('ps-card');
      const backBtn = document.getElementById('ps-back'), fwdBtn = document.getElementById('ps-fwd');
      const playBtn = document.getElementById('ps-play'), ico = document.getElementById('ps-ico');
      const timeEl = document.getElementById('ps-time'), deltaEl = document.getElementById('ps-delta');
      const nb = document.getElementById('ps-nb'), nf = document.getElementById('ps-nf');
      const idle = FORMA.createIdleController(card, 2600);

      let sec = 868, playing = true;
      const spBack = new FORMA.Spring(0, { stiffness: 300, damping: 14 });
      const spFwd = new FORMA.Spring(0, { stiffness: 300, damping: 14 });
      const spDelta = new FORMA.Spring(0, { stiffness: 180, damping: 20 });

      function fmt(s) {
        const clamped = Math.max(0, Math.floor(s));
        const m = Math.floor(clamped / 60), r = clamped % 60;
        return String(m).padStart(2, '0') + ':' + String(r).padStart(2, '0');
      }

      function doSkip(dir) {
        const step = Number(FORMA.params.skipSec) || 15;
        sec = Math.max(0, sec + dir * step);
        if (dir < 0) spBack.impulse(-520);
        else spFwd.impulse(520);
        deltaEl.textContent = (dir > 0 ? '+' : '-') + step + 's';
        spDelta.snap(1); spDelta.set(0);
      }

      backBtn.addEventListener('click', () => { idle.markInput(); doSkip(-1); });
      fwdBtn.addEventListener('click', () => { idle.markInput(); doSkip(1); });
      playBtn.addEventListener('click', () => {
        idle.markInput(); playing = !playing;
        ico.innerHTML = playing
          ? '<rect x="6" y="4" width="4.5" height="16" rx="1.5"/><rect x="13.5" y="4" width="4.5" height="16" rx="1.5"/>'
          : '<path d="M7 4.8L20 12L7 19.2Z"/>';
      });

      let last = 0, dir = 1;
      FORMA.createLoop(({ dt, elapsed }) => {
        const step = String(FORMA.params.skipSec || '15');
        nb.textContent = step; nf.textContent = step;
        if (playing) sec += dt;
        if (idle.idle && elapsed - last > 1.75) {
          last = elapsed;
          doSkip(dir);
          dir = -dir;
        }
        const rb = spBack.step(dt), rf = spFwd.step(dt), da = FORMA.clamp(spDelta.step(dt), 0, 1);
        backBtn.querySelector('svg').style.transform = 'rotate(' + rb.toFixed(1) + 'deg)';
        fwdBtn.querySelector('svg').style.transform = 'rotate(' + rf.toFixed(1) + 'deg)';
        deltaEl.style.opacity = da.toFixed(2);
        deltaEl.style.transform = 'translateY(' + ((1 - da) * -8).toFixed(1) + 'px)';
        timeEl.textContent = fmt(sec);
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
    summaryZh: '多章节分段视频进度条，悬停或刮擦时平滑抬高当前章节轨道并浮现毛玻璃章节标题与时间码。',
    summaryEn: 'Multi-chapter scrub bar expanding the active segment on hover/scrub with a floating frosted chapter tooltip.',
    tags: ['暗黑质感', '微交互'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '进度高亮色', labelEn: 'Progress Color', type: 'color', defaultValue: '#ff453a' },
      { key: 'expandedHeight', labelZh: '激活轨道高度', labelEn: 'Expanded Height', type: 'range', defaultValue: 12, min: 8, max: 16, step: 1, unit: 'px' },
    ],
    html: `
      <div class="ch-card" id="ch-card">
        <div class="ch-tip" id="ch-tip">
          <span class="ch-title" id="ch-title">02 · Optical Physics</span>
          <span class="ch-ts mono" id="ch-ts">03:18</span>
        </div>
        <div class="ch-bar" id="ch-bar"></div>
        <div class="ch-foot mono">
          <span id="ch-cur">03:18</span>
          <span>12:00</span>
        </div>
      </div>
    `,
    css: `
      .ch-card {
        position: relative; width: 404px; padding: 66px 16px 16px; border-radius: 18px;
        background: var(--card-bg); border: 1px solid var(--line);
        box-shadow: 0 18px 46px rgba(0,0,0,0.45); touch-action: none;
      }
      [data-theme="light"] .ch-card { box-shadow: 0 12px 30px rgba(0,0,0,0.08); }
      .ch-tip {
        position: absolute; top: 14px; transform: translateX(-50%);
        background: var(--glass-bg); border: 1px solid var(--line-strong);
        backdrop-filter: blur(12px); border-radius: 10px;
        padding: 6px 10px; display: flex; align-items: center; gap: 8px;
        white-space: nowrap; pointer-events: none;
        box-shadow: 0 8px 20px rgba(0,0,0,0.28);
      }
      .ch-title { font-size: 11px; font-weight: 600; color: var(--ink); }
      .ch-ts { font-size: 10px; font-weight: 700; color: var(--accent); }
      .ch-bar {
        display: flex; align-items: center; gap: 4px; height: 22px; cursor: ew-resize;
      }
      .ch-seg {
        position: relative; height: 5px; border-radius: 99px;
        background: var(--line-strong); overflow: hidden;
        transition: height 200ms cubic-bezier(0.34,1.4,0.64,1);
      }
      .ch-fill { position: absolute; inset: 0 auto 0 0; background: var(--accent); border-radius: 99px; }
      .ch-foot {
        display: flex; justify-content: space-between; margin-top: 8px;
        font-size: 10px; color: var(--ink-3);
      }
    `,
    js: `
      const card = document.getElementById('ch-card');
      const bar = document.getElementById('ch-bar');
      const tip = document.getElementById('ch-tip');
      const titleEl = document.getElementById('ch-title');
      const tsEl = document.getElementById('ch-ts');
      const curEl = document.getElementById('ch-cur');
      const idle = FORMA.createIdleController(card, 2500);

      const chapters = [
        { name: '01 · Intro', w: 16 },
        { name: '02 · Optical Physics', w: 24 },
        { name: '03 · Spring Engine', w: 22 },
        { name: '04 · Shader Pass', w: 22 },
        { name: '05 · Outro', w: 16 },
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

      const spP = new FORMA.Spring(0.32, { stiffness: 250, damping: 24 });
      function setPtr(e) {
        const r = bar.getBoundingClientRect();
        spP.set(FORMA.clamp((e.clientX - r.left) / r.width, 0.01, 0.99));
      }
      card.addEventListener('pointermove', (e) => { idle.markInput(); setPtr(e); });
      card.addEventListener('pointerdown', (e) => { idle.markInput(); setPtr(e); });

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          spP.set(0.5 + Math.sin(elapsed * 0.72) * 0.44);
        }
        const p = FORMA.clamp(spP.step(dt), 0.005, 0.995);
        const expH = Number(FORMA.params.expandedHeight) || 12;
        let activeSeg = segs[0];
        segs.forEach((s) => {
          const local = FORMA.clamp((p - s.start) / (s.end - s.start), 0, 1);
          const isCur = p >= s.start && p <= s.end;
          if (isCur) activeSeg = s;
          s.el.style.height = (isCur ? expH : 5) + 'px';
          s.fill.style.width = (local * 100).toFixed(1) + '%';
        });

        const totalSec = Math.round(p * 720);
        const mm = String(Math.floor(totalSec / 60)).padStart(2, '0');
        const ss = String(totalSec % 60).padStart(2, '0');
        const ts = mm + ':' + ss;
        titleEl.textContent = activeSeg.name;
        tsEl.textContent = ts;
        curEl.textContent = ts;

        const barW = 372;
        const tx = FORMA.clamp(16 + p * barW, 92, 404 - 92);
        tip.style.left = tx.toFixed(1) + 'px';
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
    summaryZh: '录音棚麦克风静音胶囊开关，切换静音时绘制斜线、触发警示水平弹性回弹并熄灭电平指示灯。',
    summaryEn: 'Mic mute pill animating a diagonal stroke slash with subtle alert recoil spring and live input-level LED dots.',
    tags: ['微交互', '暗黑质感'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '收音高亮色', labelEn: 'Live Color', type: 'color', defaultValue: '#30d158' },
      { key: 'recoil', labelZh: '静音震感', labelEn: 'Mute Recoil', type: 'range', defaultValue: 1, min: 0.3, max: 1.8, step: 0.1 },
    ],
    html: `
      <button class="mm-pill" id="mm-pill" aria-label="Toggle microphone">
        <div class="mm-ico">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="9" y="3" width="6" height="11" rx="3"/>
            <path d="M5 11a7 7 0 0 0 14 0"/>
            <line x1="12" y1="18" x2="12" y2="21"/>
            <line class="mm-slash" x1="4" y1="4" x2="20" y2="20" stroke="#ff453a" stroke-width="2.4"/>
          </svg>
        </div>
        <div class="mm-txt">
          <div class="mm-title" id="mm-title">Mic Live</div>
          <div class="mm-sub mono" id="mm-sub">-14.2 dBFS</div>
        </div>
        <div class="mm-leds" id="mm-leds"><i></i><i></i><i></i><i></i><i></i></div>
      </button>
    `,
    css: `
      .mm-pill {
        display: flex; align-items: center; gap: 14px;
        padding: 14px 20px; border-radius: 99px;
        background: var(--card-bg); border: 1px solid var(--line-strong);
        color: var(--ink); cursor: pointer;
        box-shadow: 0 16px 40px rgba(0,0,0,0.42);
        transition: border-color 200ms ease, background-color 200ms ease;
      }
      [data-theme="light"] .mm-pill { box-shadow: 0 12px 28px rgba(0,0,0,0.09); }
      .mm-pill.muted { border-color: rgba(255,69,58,0.55); background: color-mix(in srgb, #ff453a 10%, var(--card-bg)); }
      .mm-ico {
        width: 44px; height: 44px; border-radius: 50%;
        background: color-mix(in srgb, var(--accent) 18%, var(--card-surface));
        color: var(--accent); display: grid; place-items: center;
        transition: background-color 200ms ease, color 200ms ease;
      }
      .mm-pill.muted .mm-ico { background: rgba(255,69,58,0.18); color: #ff453a; }
      .mm-slash { stroke-dasharray: 24; stroke-dashoffset: 24; transition: stroke-dashoffset 240ms cubic-bezier(0.22,1,0.36,1); }
      .mm-pill.muted .mm-slash { stroke-dashoffset: 0; }
      .mm-txt { text-align: left; min-width: 82px; }
      .mm-title { font-size: 14px; font-weight: 700; }
      .mm-sub { font-size: 10px; color: var(--ink-3); margin-top: 2px; }
      .mm-leds { display: flex; gap: 5px; align-items: center; }
      .mm-leds i {
        display: block; width: 7px; height: 7px; border-radius: 50%;
        background: var(--line-strong); transition: background-color 80ms ease, transform 80ms ease;
      }
    `,
    js: `
      const pill = document.getElementById('mm-pill');
      const title = document.getElementById('mm-title');
      const sub = document.getElementById('mm-sub');
      const leds = Array.from(document.getElementById('mm-leds').children);
      const idle = FORMA.createIdleController(pill, 2600);

      let muted = false;
      const spShake = new FORMA.Spring(0, { stiffness: 520, damping: 14 });

      function setMuted(m) {
        muted = m;
        pill.classList.toggle('muted', muted);
        title.textContent = muted ? 'Mic Muted' : 'Mic Live';
        if (muted) {
          spShake.impulse(240 * (Number(FORMA.params.recoil) || 1));
          sub.textContent = 'SILENCED';
        }
      }
      pill.addEventListener('click', () => { idle.markInput(); setMuted(!muted); });

      let last = 0;
      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle && elapsed - last > 2.1) {
          last = elapsed;
          setMuted(!muted);
        }
        const sx = spShake.step(dt);
        pill.style.transform = 'translateX(' + sx.toFixed(1) + 'px)';
        const accent = String(FORMA.params.accent || '#30d158');
        if (!muted) {
          const lvl = 0.45 + Math.sin(elapsed * 5.2) * 0.28 + Math.cos(elapsed * 9.3) * 0.18;
          const db = (-28 + lvl * 22).toFixed(1);
          sub.textContent = db + ' dBFS';
          leds.forEach((dot, i) => {
            const on = lvl > i / 5;
            dot.style.background = on ? (i === 4 ? '#ff9f0a' : accent) : 'var(--line-strong)';
            dot.style.transform = on ? 'scale(1.2)' : 'scale(0.9)';
          });
        } else {
          leds.forEach((dot) => {
            dot.style.background = 'var(--line)';
            dot.style.transform = 'scale(0.85)';
          });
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
    summaryZh: 'Flat / Bass / Vocal / Studio 四档声学预设胶囊，弹簧平滑形变实时谐波频响曲线。',
    summaryEn: 'Flat, Bass, Vocal, and Studio EQ preset pills smoothly spring-morphing a live acoustic curve.',
    tags: ['暗黑质感', '微交互'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'dark',
    params: [
      {
        key: 'preset', labelZh: '声学预设', labelEn: 'EQ Preset', type: 'select', defaultValue: 'studio',
        options: [
          { value: 'flat', labelZh: '平直 Flat', labelEn: 'Flat' },
          { value: 'bass', labelZh: '低音 Bass', labelEn: 'Bass' },
          { value: 'vocal', labelZh: '人声 Vocal', labelEn: 'Vocal' },
          { value: 'studio', labelZh: '监听 Studio', labelEn: 'Studio' },
        ],
      },
      { key: 'accent', labelZh: '曲线主色', labelEn: 'Curve Color', type: 'color', defaultValue: '#a855f7' },
      { key: 'energy', labelZh: '律动幅度', labelEn: 'Motion Energy', type: 'range', defaultValue: 0.6, min: 0, max: 1.4, step: 0.1 },
    ],
    html: `
      <div class="ep-card" id="ep-card">
        <canvas id="ep-cv" width="356" height="148"></canvas>
        <div class="ep-pills">
          <button class="ep-btn" data-p="flat">Flat</button>
          <button class="ep-btn" data-p="bass">Bass</button>
          <button class="ep-btn" data-p="vocal">Vocal</button>
          <button class="ep-btn active" data-p="studio">Studio</button>
        </div>
      </div>
    `,
    css: `
      .ep-card {
        width: 380px; background: var(--card-bg); border: 1px solid var(--line);
        border-radius: 18px; padding: 12px;
        box-shadow: 0 18px 46px rgba(0,0,0,0.45);
      }
      [data-theme="light"] .ep-card { box-shadow: 0 12px 30px rgba(0,0,0,0.08); }
      #ep-cv {
        width: 356px; height: 148px; border-radius: 12px; display: block;
        background: #0a0b10; border: 1px solid var(--line);
      }
      [data-theme="light"] #ep-cv { background: #f1f5f9; }
      .ep-pills { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin-top: 10px; }
      .ep-btn {
        border: 1px solid var(--line); background: var(--card-surface); color: var(--ink-2);
        font-size: 11px; font-weight: 600; padding: 6px 0; border-radius: 9px; cursor: pointer;
        transition: all 160ms ease;
      }
      .ep-btn.active { background: var(--accent); color: #fff; border-color: transparent; }
    `,
    js: `
      const card = document.getElementById('ep-card');
      const cv = document.getElementById('ep-cv');
      const ctx = cv.getContext('2d');
      const btns = Array.from(stage.querySelectorAll('.ep-btn'));
      const idle = FORMA.createIdleController(card, 2600);

      const W = 356, H = 148;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.scale(dpr, dpr);

      const shapes = {
        flat:   [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
        bass:   [0.86, 0.82, 0.66, 0.44, 0.42, 0.46, 0.52, 0.54],
        vocal:  [0.34, 0.4, 0.62, 0.82, 0.84, 0.68, 0.48, 0.42],
        studio: [0.68, 0.6, 0.44, 0.52, 0.64, 0.76, 0.72, 0.62],
      };
      const order = ['flat', 'bass', 'vocal', 'studio'];
      let cur = String(FORMA.params.preset || 'studio');
      const springs = shapes[cur].map((v) => new FORMA.Spring(v, { stiffness: 170, damping: 18 }));

      function setPreset(p) {
        if (!shapes[p]) return;
        cur = p;
        shapes[p].forEach((v, i) => springs[i].set(v));
        btns.forEach((b) => b.classList.toggle('active', b.dataset.p === p));
      }
      btns.forEach((b) => b.addEventListener('click', () => { idle.markInput(); setPreset(b.dataset.p); }));
      FORMA.onUpdate(({ reason, params }) => {
        if (reason === 'params' || reason === 'reset') setPreset(String(params.preset || 'studio'));
      });

      let last = 0;
      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle && elapsed - last > 1.8) {
          last = elapsed;
          setPreset(order[(order.indexOf(cur) + 1) % order.length]);
        }
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#a855f7');
        const energy = Number(FORMA.params.energy) ?? 0.6;
        ctx.clearRect(0, 0, W, H);

        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)';
        ctx.lineWidth = 1;
        for (let r = 1; r <= 3; r++) {
          const gy = (H * r) / 4;
          ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke();
        }

        const pts = springs.map((sp, i) => {
          const base = sp.step(dt);
          const osc = Math.sin(elapsed * 3.6 + i * 0.9) * 0.055 * energy;
          return [(i * W) / (springs.length - 1), (1 - FORMA.clamp(base + osc, 0.08, 0.92)) * (H - 22) + 11];
        });

        ctx.beginPath();
        ctx.moveTo(pts[0][0], pts[0][1]);
        for (let i = 0; i < pts.length - 1; i++) {
          const mx = (pts[i][0] + pts[i + 1][0]) * 0.5;
          const my = (pts[i][1] + pts[i + 1][1]) * 0.5;
          ctx.quadraticCurveTo(pts[i][0], pts[i][1], mx, my);
        }
        ctx.lineTo(pts[pts.length - 1][0], pts[pts.length - 1][1]);

        ctx.save();
        ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath();
        const g = ctx.createLinearGradient(0, 0, 0, H);
        g.addColorStop(0, accent); g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.globalAlpha = 0.28; ctx.fillStyle = g; ctx.fill();
        ctx.restore();

        ctx.strokeStyle = accent; ctx.lineWidth = 2.8;
        ctx.shadowColor = accent; ctx.shadowBlur = 12;
        ctx.stroke(); ctx.shadowBlur = 0;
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
    summaryZh: '苹果级媒体播控条，激活循环与随机模式时呈现精准矢量描边路径高亮与底部状态指示点。',
    summaryEn: 'Crisp media transport bar with active SVG stroke-trace highlight and state indicator dots for Loop and Shuffle.',
    tags: ['微交互'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '激活高亮色', labelEn: 'Active Color', type: 'color', defaultValue: '#007aff' },
      { key: 'showLabels', labelZh: '显示状态文字', labelEn: 'Status Labels', type: 'toggle', defaultValue: true },
    ],
    html: `
      <div class="ls-wrap" id="ls-wrap">
        <div class="ls-bar">
          <button class="ls-btn on" id="ls-shuf" title="Shuffle">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path class="ls-tr" d="M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>
            </svg>
            <i class="ls-dot"></i>
          </button>
          <button class="ls-btn" id="ls-prev" title="Previous">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M6 6h2v12H6zm3.5 6 8.5 6V6z"/></svg>
          </button>
          <button class="ls-play" id="ls-play" title="Play">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4.5" height="16" rx="1.5"/><rect x="13.5" y="4" width="4.5" height="16" rx="1.5"/></svg>
          </button>
          <button class="ls-btn" id="ls-next" title="Next">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M16 6h2v12h-2zM6 18l8.5-6L6 6z"/></svg>
          </button>
          <button class="ls-btn on" id="ls-loop" title="Loop">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path class="ls-tr" d="M17 2l4 4-4 4"/>
              <path class="ls-tr" d="M3 11V9a4 4 0 0 1 4-4h14"/>
              <path class="ls-tr" d="M7 22l-4-4 4-4"/>
              <path class="ls-tr" d="M21 13v2a4 4 0 0 1-4 4H3"/>
            </svg>
            <span class="ls-one mono" id="ls-one">1</span>
            <i class="ls-dot"></i>
          </button>
        </div>
        <div class="ls-status mono" id="ls-status">SHUFFLE ON · REPEAT ALL</div>
      </div>
    `,
    css: `
      .ls-wrap { display: flex; flex-direction: column; align-items: center; gap: 12px; }
      .ls-bar {
        display: flex; align-items: center; gap: 10px;
        padding: 10px 16px; border-radius: 99px;
        background: var(--card-bg); border: 1px solid var(--line);
        box-shadow: 0 14px 36px rgba(0,0,0,0.09);
      }
      [data-theme="dark"] .ls-bar { box-shadow: 0 18px 46px rgba(0,0,0,0.48); }
      .ls-btn {
        position: relative; width: 42px; height: 42px; border-radius: 50%;
        border: 1px solid transparent; background: transparent; color: var(--ink-2);
        display: grid; place-items: center; cursor: pointer;
        transition: all 180ms cubic-bezier(0.34,1.4,0.64,1);
      }
      .ls-btn:active { transform: scale(0.9); }
      .ls-btn.on { color: var(--accent); background: color-mix(in srgb, var(--accent) 12%, transparent); }
      .ls-dot {
        position: absolute; bottom: 4px; width: 4px; height: 4px; border-radius: 50%;
        background: var(--accent); transform: scale(0); transition: transform 220ms cubic-bezier(0.34,1.6,0.64,1);
      }
      .ls-btn.on .ls-dot { transform: scale(1); }
      .ls-one {
        position: absolute; top: 5px; right: 5px; font-size: 8px; font-weight: 800;
        background: var(--accent); color: #fff; width: 12px; height: 12px; border-radius: 50%;
        display: grid; place-items: center; transform: scale(0); transition: transform 200ms cubic-bezier(0.34,1.5,0.64,1);
      }
      .ls-btn.one .ls-one { transform: scale(1); }
      .ls-play {
        width: 50px; height: 50px; border-radius: 50%; border: none;
        background: var(--ink); color: var(--card-bg); cursor: pointer;
        display: grid; place-items: center; transition: transform 140ms ease;
      }
      .ls-play:active { transform: scale(0.92); }
      .ls-status { font-size: 10px; font-weight: 700; color: var(--ink-3); letter-spacing: 0.06em; }
    `,
    js: `
      const wrap = document.getElementById('ls-wrap');
      const shufBtn = document.getElementById('ls-shuf');
      const loopBtn = document.getElementById('ls-loop');
      const playBtn = document.getElementById('ls-play');
      const status = document.getElementById('ls-status');
      const idle = FORMA.createIdleController(wrap, 2600);

      let shuffle = true, loopMode = 1, playing = true; // loopMode: 0 off, 1 all, 2 one

      function sync() {
        shufBtn.classList.toggle('on', shuffle);
        loopBtn.classList.toggle('on', loopMode > 0);
        loopBtn.classList.toggle('one', loopMode === 2);
        playBtn.innerHTML = playing
          ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4.5" height="16" rx="1.5"/><rect x="13.5" y="4" width="4.5" height="16" rx="1.5"/></svg>'
          : '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.8L20 12L7 19.2Z"/></svg>';
        const ltxt = loopMode === 0 ? 'REPEAT OFF' : loopMode === 1 ? 'REPEAT ALL' : 'REPEAT ONE';
        status.textContent = (shuffle ? 'SHUFFLE ON' : 'SHUFFLE OFF') + ' · ' + ltxt;
        status.style.opacity = FORMA.params.showLabels === false ? '0' : '1';
      }
      sync();

      shufBtn.addEventListener('click', () => { idle.markInput(); shuffle = !shuffle; sync(); });
      loopBtn.addEventListener('click', () => { idle.markInput(); loopMode = (loopMode + 1) % 3; sync(); });
      playBtn.addEventListener('click', () => { idle.markInput(); playing = !playing; sync(); });
      FORMA.onUpdate(sync);

      let last = 0, step = 0;
      FORMA.createLoop(({ elapsed }) => {
        if (idle.idle && elapsed - last > 1.45) {
          last = elapsed;
          if (step % 2 === 0) shuffle = !shuffle;
          else loopMode = (loopMode + 1) % 3;
          step++;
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
    summaryZh: '影院级 CC 字幕按钮，点击优雅展开毛玻璃语言轨道菜单（Off / 中文 / EN / JP）并实时切换字幕。',
    summaryEn: 'Frosted CC pill unfolding a compact glass language track menu (Off / 中文 / EN / JP) with live subtitle preview.',
    tags: ['微交互', '暗黑质感'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'dark',
    params: [
      {
        key: 'lang', labelZh: '字幕语言', labelEn: 'Subtitle Track', type: 'select', defaultValue: 'zh',
        options: [
          { value: 'off', labelZh: '关闭 Off', labelEn: 'Off' },
          { value: 'zh', labelZh: '简体中文', labelEn: 'Chinese' },
          { value: 'en', labelZh: 'English', labelEn: 'English' },
          { value: 'jp', labelZh: '日本語', labelEn: 'Japanese' },
        ],
      },
      { key: 'accent', labelZh: '选中高亮', labelEn: 'Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="cc-stage" id="cc-stage">
        <div class="cc-sub" id="cc-sub">每一帧运动，都遵循真实的物理阻尼。</div>
        <div class="cc-menu open" id="cc-menu">
          <button class="cc-opt" data-l="off">Off</button>
          <button class="cc-opt active" data-l="zh">中文</button>
          <button class="cc-opt" data-l="en">EN</button>
          <button class="cc-opt" data-l="jp">JP</button>
        </div>
        <button class="cc-btn on mono" id="cc-btn">CC</button>
      </div>
    `,
    css: `
      .cc-stage {
        position: relative; width: 392px; height: 222px; border-radius: 18px;
        background: radial-gradient(circle at 30% 30%, #1e293b, #090a0f);
        border: 1px solid var(--line-strong); overflow: hidden;
        box-shadow: 0 18px 46px rgba(0,0,0,0.48);
      }
      .cc-sub {
        position: absolute; left: 20px; right: 74px; bottom: 18px;
        font-size: 13px; font-weight: 600; color: #fff; line-height: 1.4;
        background: rgba(0,0,0,0.58); backdrop-filter: blur(8px);
        padding: 7px 12px; border-radius: 9px; border: 1px solid rgba(255,255,255,0.12);
        transition: opacity 200ms ease, transform 220ms cubic-bezier(0.22,1,0.36,1);
      }
      .cc-sub.off { opacity: 0; transform: translateY(8px); }
      .cc-btn {
        position: absolute; right: 16px; bottom: 18px;
        height: 34px; padding: 0 12px; border-radius: 10px;
        border: 1px solid rgba(255,255,255,0.25); background: rgba(255,255,255,0.12);
        backdrop-filter: blur(12px); color: #fff; font-size: 12px; font-weight: 800;
        cursor: pointer; transition: all 160ms ease;
      }
      .cc-btn.on { background: var(--accent); border-color: transparent; }
      .cc-menu {
        position: absolute; right: 16px; bottom: 60px; width: 108px;
        padding: 5px; border-radius: 13px;
        background: rgba(22,22,28,0.86); backdrop-filter: blur(18px);
        border: 1px solid rgba(255,255,255,0.18);
        display: flex; flex-direction: column; gap: 3px;
        transform-origin: bottom right;
        transition: transform 240ms cubic-bezier(0.34,1.4,0.64,1), opacity 180ms ease;
        transform: scale(0.84) translateY(8px); opacity: 0; pointer-events: none;
      }
      .cc-menu.open { transform: scale(1) translateY(0); opacity: 1; pointer-events: auto; }
      .cc-opt {
        border: none; background: transparent; color: rgba(255,255,255,0.78);
        font-size: 11px; font-weight: 600; padding: 6px 10px; border-radius: 8px;
        text-align: left; cursor: pointer; transition: background-color 140ms ease;
      }
      .cc-opt.active { background: var(--accent); color: #fff; }
    `,
    js: `
      const stg = document.getElementById('cc-stage');
      const sub = document.getElementById('cc-sub');
      const menu = document.getElementById('cc-menu');
      const btn = document.getElementById('cc-btn');
      const opts = Array.from(stage.querySelectorAll('.cc-opt'));
      const idle = FORMA.createIdleController(stg, 2600);

      const lines = {
        off: '',
        zh: '每一帧运动，都遵循真实的物理阻尼。',
        en: 'Every frame of motion follows true spring physics.',
        jp: 'すべてのフレームが物理スプリングに従います。',
      };
      const order = ['zh', 'en', 'jp', 'off'];
      let lang = String(FORMA.params.lang || 'zh');
      let open = true;

      function sync() {
        btn.classList.toggle('on', lang !== 'off');
        menu.classList.toggle('open', open);
        opts.forEach((o) => o.classList.toggle('active', o.dataset.l === lang));
        if (lang === 'off') { sub.classList.add('off'); }
        else { sub.classList.remove('off'); sub.textContent = lines[lang]; }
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
        if (reason === 'params' || reason === 'reset') { lang = String(params.lang || 'zh'); sync(); }
      });

      let last = -1.2;
      FORMA.createLoop(({ elapsed }) => {
        if (idle.idle && elapsed - last > 1.75) {
          last = elapsed;
          open = true;
          lang = order[(order.indexOf(lang) + 1) % order.length];
          sync();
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
    summaryZh: '无线投屏控制卡，点击向外扩散同心声波弧线搜索设备，随后锁定 Studio Display 并呈现已连接状态。',
    summaryEn: 'AirPlay cast button radiating concentric connecting arcs before locking onto Studio Display with connected state.',
    tags: ['微交互'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '声波主色', labelEn: 'Wave Color', type: 'color', defaultValue: '#007aff' },
      { key: 'pulseSpeed', labelZh: '扩散速率', labelEn: 'Pulse Speed', type: 'range', defaultValue: 1, min: 0.5, max: 2, step: 0.1 },
    ],
    html: `
      <div class="ap-card" id="ap-card">
        <div class="ap-ring-box">
          <canvas id="ap-cv" width="126" height="126"></canvas>
          <button class="ap-btn" id="ap-btn" aria-label="AirPlay Cast">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M5 17H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-1"/>
              <polygon points="12 15 17 21 7 21 12 15" fill="currentColor" stroke="none"/>
            </svg>
          </button>
        </div>
        <div class="ap-info">
          <div class="ap-dev">Studio Display</div>
          <div class="ap-st mono" id="ap-st">SEARCHING...</div>
        </div>
      </div>
    `,
    css: `
      .ap-card {
        display: flex; align-items: center; gap: 16px; padding: 14px 22px 14px 14px;
        border-radius: 24px; background: var(--card-bg); border: 1px solid var(--line);
        box-shadow: 0 14px 36px rgba(0,0,0,0.09); cursor: pointer;
      }
      [data-theme="dark"] .ap-card { box-shadow: 0 18px 46px rgba(0,0,0,0.48); }
      .ap-ring-box { position: relative; width: 112px; height: 112px; display: grid; place-items: center; }
      #ap-cv { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
      .ap-btn {
        position: relative; width: 54px; height: 54px; border-radius: 50%; border: none;
        background: var(--accent); color: #fff; display: grid; place-items: center;
        cursor: pointer; box-shadow: 0 8px 20px color-mix(in srgb, var(--accent) 42%, transparent);
        transition: transform 160ms ease, background-color 220ms ease;
      }
      .ap-btn.locked { background: #30d158; box-shadow: 0 8px 20px rgba(48,209,88,0.4); }
      .ap-dev { font-size: 15px; font-weight: 700; color: var(--ink); }
      .ap-st { font-size: 10px; font-weight: 700; color: var(--accent); margin-top: 3px; }
      .ap-st.locked { color: #30d158; }
    `,
    js: `
      const card = document.getElementById('ap-card');
      const btn = document.getElementById('ap-btn');
      const st = document.getElementById('ap-st');
      const cv = document.getElementById('ap-cv');
      const ctx = cv.getContext('2d');
      const idle = FORMA.createIdleController(card, 3200);

      const S = 112, C = S / 2;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = S * dpr; cv.height = S * dpr;
      ctx.scale(dpr, dpr);

      let phase = 'searching'; // searching | locked
      let phaseT = 0;

      function restart() { phase = 'searching'; phaseT = 0; }
      card.addEventListener('click', () => {
        idle.markInput();
        phase = phase === 'locked' ? 'searching' : 'locked';
        phaseT = 0;
      });

      FORMA.createLoop(({ dt }) => {
        const spd = Number(FORMA.params.pulseSpeed) || 1;
        phaseT += dt * spd;
        if (idle.idle) {
          if (phase === 'searching' && phaseT > 2.2) { phase = 'locked'; phaseT = 0; }
          else if (phase === 'locked' && phaseT > 2.0) { restart(); }
        }
        const locked = phase === 'locked';
        btn.classList.toggle('locked', locked);
        st.classList.toggle('locked', locked);
        st.textContent = locked ? 'CONNECTED · 60Hz' : 'CASTING WAVE...';

        const col = locked ? '#30d158' : String(FORMA.params.accent || '#007aff');
        ctx.clearRect(0, 0, S, S);
        if (!locked) {
          for (let i = 0; i < 3; i++) {
            const p = (phaseT * 0.85 + i / 3) % 1;
            const r = 27 + p * 27;
            ctx.strokeStyle = col;
            ctx.globalAlpha = (1 - p) * 0.78;
            ctx.lineWidth = 2.2;
            ctx.beginPath(); ctx.arc(C, C, r, 0, Math.PI * 2); ctx.stroke();
          }
        } else {
          const breathe = Math.sin(phaseT * 3) * 2;
          ctx.strokeStyle = col;
          ctx.globalAlpha = 0.35;
          ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.arc(C, C, 34 + breathe, 0, Math.PI * 2); ctx.stroke();
          ctx.globalAlpha = 0.16;
          ctx.beginPath(); ctx.arc(C, C, 42 + breathe * 1.3, 0, Math.PI * 2); ctx.stroke();
        }
        ctx.globalAlpha = 1;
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
    summaryZh: '高精度 SVG 双多边形逐顶点插值形变，在播放三角与双竖暂停条间顺滑无缝过渡并伴随外环弹簧脉冲。',
    summaryEn: 'Crisp SVG dual-polygon vertex morph cleanly interpolating between play triangle and parallel pause bars with spring ring.',
    tags: ['微交互', '弹簧动画'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '主按钮色', labelEn: 'Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'stiffness', labelZh: '形变刚度', labelEn: 'Morph Stiffness', type: 'range', defaultValue: 260, min: 110, max: 460, step: 10 },
    ],
    html: `
      <div class="pm-wrap" id="pm-wrap">
        <button class="pm-btn" id="pm-btn" aria-label="Play Pause Morph">
          <svg class="pm-ring" width="128" height="128" viewBox="0 0 128 128">
            <circle cx="64" cy="64" r="56" fill="none" stroke="var(--line)" stroke-width="4"/>
            <circle id="pm-prog" cx="64" cy="64" r="56" fill="none" stroke="var(--accent)" stroke-width="4" stroke-linecap="round" stroke-dasharray="351.8" stroke-dashoffset="120" transform="rotate(-90 64 64)"/>
          </svg>
          <svg class="pm-glyph" width="44" height="44" viewBox="0 0 40 40">
            <polygon id="pm-p1" fill="#ffffff"/>
            <polygon id="pm-p2" fill="#ffffff"/>
          </svg>
        </button>
        <div class="pm-lbl mono" id="pm-lbl">PLAYING · MORPH 1.00</div>
      </div>
    `,
    css: `
      .pm-wrap { display: flex; flex-direction: column; align-items: center; gap: 14px; }
      .pm-btn {
        position: relative; width: 128px; height: 128px; border-radius: 50%;
        border: none; background: transparent; cursor: pointer;
        display: grid; place-items: center; padding: 0;
      }
      .pm-btn::before {
        content: ""; position: absolute; width: 92px; height: 92px; border-radius: 50%;
        background: var(--accent);
        box-shadow: 0 14px 32px color-mix(in srgb, var(--accent) 44%, transparent);
        transition: transform 140ms ease;
      }
      .pm-btn:active::before { transform: scale(0.93); }
      .pm-ring { position: absolute; inset: 0; }
      .pm-glyph { position: relative; z-index: 2; }
      .pm-lbl { font-size: 10px; font-weight: 700; color: var(--ink-3); letter-spacing: 0.08em; }
    `,
    js: `
      const btn = document.getElementById('pm-btn');
      const p1 = document.getElementById('pm-p1'), p2 = document.getElementById('pm-p2');
      const prog = document.getElementById('pm-prog');
      const lbl = document.getElementById('pm-lbl');
      const idle = FORMA.createIdleController(btn, 2500);

      // Two 4-vertex polygons that form a crisp Play triangle at t=0 and Pause bars at t=1
      const playA  = [[11, 7],  [22, 13.5], [22, 26.5], [11, 33]];
      const playB  = [[22, 13.5],[33, 20],  [33, 20],   [22, 26.5]];
      const pauseA = [[10, 8],  [17, 8],    [17, 32],   [10, 32]];
      const pauseB = [[23, 8],  [30, 8],    [30, 32],   [23, 32]];

      let playing = true;
      const spM = new FORMA.Spring(1, { stiffness: 260, damping: 20 });
      let ringProg = 0.25;

      function ptsStr(a, b, t) {
        return a.map((pt, i) =>
          FORMA.lerp(pt[0], b[i][0], t).toFixed(2) + ',' + FORMA.lerp(pt[1], b[i][1], t).toFixed(2)
        ).join(' ');
      }

      btn.addEventListener('click', () => {
        idle.markInput();
        playing = !playing;
        spM.set(playing ? 1 : 0);
      });

      let last = 0;
      FORMA.createLoop(({ dt, elapsed }) => {
        const k = Number(FORMA.params.stiffness) || 260;
        spM.stiffness = k;
        if (idle.idle && elapsed - last > 1.7) {
          last = elapsed;
          playing = !playing;
          spM.set(playing ? 1 : 0);
        }
        const m = FORMA.clamp(spM.step(dt), 0, 1);
        p1.setAttribute('points', ptsStr(playA, pauseA, m));
        p2.setAttribute('points', ptsStr(playB, pauseB, m));
        if (playing) ringProg = (ringProg + dt * 0.16) % 1;
        prog.setAttribute('stroke-dashoffset', (351.8 * (1 - ringProg)).toFixed(1));
        lbl.textContent = (playing ? 'PLAYING' : 'PAUSED') + ' · MORPH ' + m.toFixed(2);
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
    summaryZh: '悬浮毛玻璃迷你音乐条，含专辑封面光晕呼吸、四柱动态微均衡器与可拖拽底部进度条。',
    summaryEn: 'Compact frosted audio player bar with breathing cover glow, dancing micro-equalizer bars, and progress scrubber.',
    tags: ['暗黑质感', '微交互'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '进度高亮', labelEn: 'Accent', type: 'color', defaultValue: '#f43f5e' },
      { key: 'barEnergy', labelZh: '频谱活力', labelEn: 'EQ Energy', type: 'range', defaultValue: 1, min: 0.3, max: 1.6, step: 0.1 },
    ],
    html: `
      <div class="mp-bar" id="mp-bar">
        <div class="mp-row">
          <div class="mp-cover" id="mp-cover">
            <div class="mp-eq" id="mp-eq"><i></i><i></i><i></i><i></i></div>
          </div>
          <div class="mp-meta">
            <div class="mp-title">Midnight Glass</div>
            <div class="mp-artist">Forma Acoustics · Lossless</div>
          </div>
          <button class="mp-btn" id="mp-play" aria-label="Play pause">
            <svg id="mp-ico" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <rect x="6" y="4" width="4.5" height="16" rx="1.5"/><rect x="13.5" y="4" width="4.5" height="16" rx="1.5"/>
            </svg>
          </button>
        </div>
        <div class="mp-scrub" id="mp-scrub">
          <div class="mp-track"><div class="mp-fill" id="mp-fill"></div></div>
          <span class="mp-time mono" id="mp-time">01:42</span>
        </div>
      </div>
    `,
    css: `
      .mp-bar {
        width: 376px; padding: 12px 14px; border-radius: 20px;
        background: var(--glass-bg); border: 1px solid var(--line-strong);
        backdrop-filter: blur(20px);
        box-shadow: 0 20px 48px rgba(0,0,0,0.46);
      }
      [data-theme="light"] .mp-bar { box-shadow: 0 14px 32px rgba(0,0,0,0.1); }
      .mp-row { display: flex; align-items: center; gap: 12px; }
      .mp-cover {
        position: relative; width: 48px; height: 48px; border-radius: 12px; flex-shrink: 0;
        background: linear-gradient(135deg, #f43f5e, #8b5cf6 58%, #38bdf8);
        display: flex; align-items: flex-end; justify-content: center; padding-bottom: 8px;
        box-shadow: 0 6px 22px rgba(244,63,94,0.45);
      }
      .mp-eq { display: flex; align-items: flex-end; gap: 2.5px; height: 18px; }
      .mp-eq i { display: block; width: 3px; border-radius: 2px; background: #fff; height: 6px; }
      .mp-meta { flex: 1; min-width: 0; }
      .mp-title { font-size: 14px; font-weight: 700; color: var(--ink); }
      .mp-artist { font-size: 11px; color: var(--ink-2); margin-top: 2px; }
      .mp-btn {
        width: 38px; height: 38px; border-radius: 50%; border: none;
        background: var(--ink); color: var(--card-bg); cursor: pointer;
        display: grid; place-items: center; transition: transform 140ms ease;
      }
      .mp-btn:active { transform: scale(0.9); }
      .mp-scrub {
        display: flex; align-items: center; gap: 10px; margin-top: 12px;
        cursor: ew-resize; touch-action: none;
      }
      .mp-track { flex: 1; height: 5px; border-radius: 99px; background: var(--line-strong); overflow: hidden; }
      .mp-fill { height: 100%; background: var(--accent); border-radius: 99px; }
      .mp-time { font-size: 10px; font-weight: 700; color: var(--ink-3); width: 34px; text-align: right; }
    `,
    js: `
      const bar = document.getElementById('mp-bar');
      const cover = document.getElementById('mp-cover');
      const eqBars = Array.from(document.getElementById('mp-eq').children);
      const playBtn = document.getElementById('mp-play');
      const ico = document.getElementById('mp-ico');
      const scrub = document.getElementById('mp-scrub');
      const fill = document.getElementById('mp-fill');
      const timeEl = document.getElementById('mp-time');
      const idle = FORMA.createIdleController(bar, 2400);

      let playing = true, prog = 0.42, down = false;

      playBtn.addEventListener('click', () => {
        idle.markInput(); playing = !playing;
        ico.innerHTML = playing
          ? '<rect x="6" y="4" width="4.5" height="16" rx="1.5"/><rect x="13.5" y="4" width="4.5" height="16" rx="1.5"/>'
          : '<path d="M7 4.8L20 12L7 19.2Z"/>';
      });
      function setScrub(e) {
        const r = scrub.querySelector('.mp-track').getBoundingClientRect();
        prog = FORMA.clamp((e.clientX - r.left) / r.width, 0, 1);
      }
      scrub.addEventListener('pointerdown', (e) => { down = true; idle.markInput(); scrub.setPointerCapture(e.pointerId); setScrub(e); });
      scrub.addEventListener('pointermove', (e) => { if (down) { idle.markInput(); setScrub(e); } });
      window.addEventListener('pointerup', () => { down = false; });

      FORMA.createLoop(({ dt, elapsed }) => {
        if (playing && !down) prog = (prog + dt * 0.045) % 1;
        const energy = Number(FORMA.params.barEnergy) || 1;
        eqBars.forEach((b, i) => {
          const h = playing ? (4 + (0.5 + 0.5 * Math.sin(elapsed * (5.2 + i * 1.4) + i)) * 14 * energy) : 3;
          b.style.height = FORMA.clamp(h, 3, 18).toFixed(1) + 'px';
        });
        const glow = playing ? (18 + Math.sin(elapsed * 3) * 6) : 8;
        cover.style.boxShadow = '0 6px ' + glow.toFixed(0) + 'px color-mix(in srgb, var(--accent) 55%, transparent)';
        fill.style.width = (prog * 100).toFixed(2) + '%';
        const s = Math.floor(prog * 240);
        timeEl.textContent = String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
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
    summaryZh: 'iPhone Pro 风格光学变焦步进胶囊（0.5× / 1× / 2× / 3×），点击伴随取景器物理弹性缩放。',
    summaryEn: 'Compact optical focal dial cycling 0.5× / 1× / 2× / 3× with spring-scaled viewfinder preview.',
    tags: ['暗黑质感', '微交互'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'dark',
    params: [
      {
        key: 'zoom', labelZh: '光学倍率', labelEn: 'Optical Zoom', type: 'select', defaultValue: '1',
        options: [
          { value: '0.5', labelZh: '0.5× 超广角', labelEn: '0.5× Ultra' },
          { value: '1', labelZh: '1× 主摄', labelEn: '1× Wide' },
          { value: '2', labelZh: '2× 裁切', labelEn: '2× Mid' },
          { value: '3', labelZh: '3× 长焦', labelEn: '3× Tele' },
        ],
      },
      { key: 'accent', labelZh: '激活高亮', labelEn: 'Dial Accent', type: 'color', defaultValue: '#facc15' },
    ],
    html: `
      <div class="zl-frame" id="zl-frame">
        <div class="zl-scene" id="zl-scene">
          <div class="zl-sun"></div>
          <div class="zl-mtn m1"></div>
          <div class="zl-mtn m2"></div>
        </div>
        <span class="zl-mm mono" id="zl-mm">24mm</span>
        <div class="zl-dial">
          <button class="zl-btn mono" data-z="0.5">.5</button>
          <button class="zl-btn mono active" data-z="1">1×</button>
          <button class="zl-btn mono" data-z="2">2</button>
          <button class="zl-btn mono" data-z="3">3</button>
        </div>
      </div>
    `,
    css: `
      .zl-frame {
        position: relative; width: 380px; height: 224px; border-radius: 20px;
        overflow: hidden; background: #07080c; border: 1px solid var(--line-strong);
        box-shadow: 0 18px 46px rgba(0,0,0,0.48);
      }
      .zl-scene {
        position: absolute; inset: 0;
        background: linear-gradient(180deg, #0f172a 0%, #312e81 55%, #be185d 100%);
        transform-origin: center center;
      }
      .zl-sun {
        position: absolute; left: 50%; top: 44%; width: 54px; height: 54px; border-radius: 50%;
        transform: translate(-50%, -50%);
        background: radial-gradient(circle, #fef08a, #fb923c 70%, transparent);
        box-shadow: 0 0 36px rgba(251,146,60,0.65);
      }
      .zl-mtn { position: absolute; bottom: -10px; width: 260px; height: 110px; }
      .zl-mtn.m1 { left: -20px; background: #0f172a; clip-path: polygon(0 100%, 44% 18%, 100% 100%); }
      .zl-mtn.m2 { right: -20px; background: #1e1b4b; clip-path: polygon(0 100%, 58% 8%, 100% 100%); }
      .zl-mm {
        position: absolute; top: 12px; left: 12px; font-size: 10px; font-weight: 700;
        color: #fff; background: rgba(0,0,0,0.45); backdrop-filter: blur(8px);
        padding: 3px 8px; border-radius: 99px;
      }
      .zl-dial {
        position: absolute; left: 50%; bottom: 14px; transform: translateX(-50%);
        display: flex; align-items: center; gap: 6px; padding: 5px 8px; border-radius: 99px;
        background: rgba(14,14,18,0.68); backdrop-filter: blur(14px);
        border: 1px solid rgba(255,255,255,0.16);
      }
      .zl-btn {
        width: 32px; height: 32px; border-radius: 50%; border: none;
        background: rgba(255,255,255,0.1); color: rgba(255,255,255,0.85);
        font-size: 11px; font-weight: 700; cursor: pointer;
        transition: all 200ms cubic-bezier(0.34,1.5,0.64,1);
      }
      .zl-btn.active {
        width: 38px; height: 38px; background: rgba(0,0,0,0.65);
        color: var(--accent); border: 1.5px solid var(--accent); font-size: 12px;
      }
    `,
    js: `
      const frame = document.getElementById('zl-frame');
      const scene = document.getElementById('zl-scene');
      const mmEl = document.getElementById('zl-mm');
      const btns = Array.from(stage.querySelectorAll('.zl-btn'));
      const idle = FORMA.createIdleController(frame, 2500);

      const map = {
        '0.5': { sc: 0.92, mm: '13mm ULTRA', lbl: '.5×' },
        '1':   { sc: 1.25, mm: '24mm MAIN',  lbl: '1×' },
        '2':   { sc: 1.75, mm: '48mm TELE',  lbl: '2×' },
        '3':   { sc: 2.35, mm: '77mm TELE',  lbl: '3×' },
      };
      const order = ['0.5', '1', '2', '3'];
      let cur = String(FORMA.params.zoom || '1');
      const spZ = new FORMA.Spring(map[cur].sc, { stiffness: 210, damping: 20 });

      function setZoom(z) {
        if (!map[z]) return;
        cur = z;
        spZ.set(map[z].sc);
        mmEl.textContent = map[z].mm;
        btns.forEach((b) => {
          const on = b.dataset.z === z;
          b.classList.toggle('active', on);
          b.textContent = on ? map[b.dataset.z].lbl : (b.dataset.z === '0.5' ? '.5' : b.dataset.z);
        });
      }
      setZoom(cur);
      btns.forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); idle.markInput(); setZoom(b.dataset.z); }));
      frame.addEventListener('click', () => {
        idle.markInput();
        setZoom(order[(order.indexOf(cur) + 1) % order.length]);
      });
      FORMA.onUpdate(({ reason, params }) => {
        if (reason === 'params' || reason === 'reset') setZoom(String(params.zoom || '1'));
      });

      let last = -1.15;
      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle && elapsed - last > 1.7) {
          last = elapsed;
          setZoom(order[(order.indexOf(cur) + 1) % order.length]);
        }
        const sc = spZ.step(dt);
        scene.style.transform = 'scale(' + sc.toFixed(3) + ')';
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
    summaryZh: '48 柱波形音频裁剪条，支持左右双侧选区手柄拖拽、实时循环播放头与精准选区时长徽章。',
    summaryEn: 'Audio waveform strip with draggable left/right trim handles, active playhead, and tabular duration badge.',
    tags: ['微交互'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '选区主色', labelEn: 'Selection Color', type: 'color', defaultValue: '#ff9500' },
      { key: 'minSpan', labelZh: '最小选区', labelEn: 'Min Span %', type: 'range', defaultValue: 18, min: 10, max: 40, step: 2, unit: '%' },
    ],
    html: `
      <div class="tr-card" id="tr-card">
        <div class="tr-head">
          <span class="tr-title">Voice Memo · Trim</span>
          <span class="tr-dur mono" id="tr-dur">00:14.4</span>
        </div>
        <div class="tr-strip" id="tr-strip">
          <div class="tr-bars" id="tr-bars"></div>
          <div class="tr-mask left" id="tr-ml"></div>
          <div class="tr-mask right" id="tr-mr"></div>
          <div class="tr-box" id="tr-box">
            <div class="tr-handle l" id="tr-hl"></div>
            <div class="tr-handle r" id="tr-hr"></div>
          </div>
          <div class="tr-head-line" id="tr-ph"></div>
        </div>
      </div>
    `,
    css: `
      .tr-card {
        width: 396px; background: var(--card-bg); border: 1px solid var(--line);
        border-radius: 18px; padding: 14px;
        box-shadow: 0 12px 32px rgba(0,0,0,0.08);
      }
      [data-theme="dark"] .tr-card { box-shadow: 0 18px 46px rgba(0,0,0,0.45); }
      .tr-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
      .tr-title { font-size: 13px; font-weight: 700; color: var(--ink); }
      .tr-dur {
        font-size: 11px; font-weight: 700; color: var(--accent);
        background: color-mix(in srgb, var(--accent) 14%, transparent);
        padding: 3px 8px; border-radius: 7px;
      }
      .tr-strip {
        position: relative; height: 78px; border-radius: 12px;
        background: var(--card-surface); border: 1px solid var(--line);
        overflow: hidden; touch-action: none;
      }
      .tr-bars {
        position: absolute; inset: 10px 10px; display: flex; align-items: center;
        justify-content: space-between; gap: 2px; pointer-events: none;
      }
      .tr-bars i { flex: 1; border-radius: 2px; background: var(--ink); opacity: 0.72; }
      .tr-mask {
        position: absolute; top: 0; bottom: 0; background: rgba(0,0,0,0.28); pointer-events: none;
      }
      [data-theme="dark"] .tr-mask { background: rgba(0,0,0,0.58); }
      .tr-mask.left { left: 0; } .tr-mask.right { right: 0; }
      .tr-box {
        position: absolute; top: 0; bottom: 0;
        border-top: 2.5px solid var(--accent); border-bottom: 2.5px solid var(--accent);
        pointer-events: none;
      }
      .tr-handle {
        position: absolute; top: -2.5px; bottom: -2.5px; width: 14px;
        background: var(--accent); pointer-events: auto; cursor: ew-resize;
        display: grid; place-items: center;
      }
      .tr-handle::after { content: ""; width: 2px; height: 20px; border-radius: 2px; background: #fff; }
      .tr-handle.l { left: -1px; border-radius: 8px 0 0 8px; }
      .tr-handle.r { right: -1px; border-radius: 0 8px 8px 0; }
      .tr-head-line {
        position: absolute; top: 4px; bottom: 4px; width: 2px; border-radius: 2px;
        background: #ff3b30; pointer-events: none;
      }
    `,
    js: `
      const card = document.getElementById('tr-card');
      const strip = document.getElementById('tr-strip');
      const barsEl = document.getElementById('tr-bars');
      const ml = document.getElementById('tr-ml'), mr = document.getElementById('tr-mr');
      const box = document.getElementById('tr-box');
      const hl = document.getElementById('tr-hl'), hr = document.getElementById('tr-hr');
      const ph = document.getElementById('tr-ph');
      const dur = document.getElementById('tr-dur');
      const idle = FORMA.createIdleController(card, 2600);

      for (let i = 0; i < 46; i++) {
        const b = document.createElement('i');
        const h = 18 + Math.abs(Math.sin(i * 0.42) * Math.cos(i * 0.17)) * 78 + (i % 3) * 4;
        b.style.height = Math.min(96, h) + '%';
        barsEl.appendChild(b);
      }

      const spL = new FORMA.Spring(0.18, { stiffness: 280, damping: 26 });
      const spR = new FORMA.Spring(0.76, { stiffness: 280, damping: 26 });
      let drag = 0, playT = 0;

      hl.addEventListener('pointerdown', (e) => { drag = 1; idle.markInput(); hl.setPointerCapture(e.pointerId); });
      hr.addEventListener('pointerdown', (e) => { drag = 2; idle.markInput(); hr.setPointerCapture(e.pointerId); });
      stage.addEventListener('pointermove', (e) => {
        if (!drag) return;
        idle.markInput();
        const r = strip.getBoundingClientRect();
        const p = FORMA.clamp((e.clientX - r.left) / r.width, 0.02, 0.98);
        const minS = (Number(FORMA.params.minSpan) || 18) / 100;
        if (drag === 1) spL.set(Math.min(p, spR.target - minS));
        else spR.set(Math.max(p, spL.target + minS));
      });
      window.addEventListener('pointerup', () => { drag = 0; });

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          spL.set(0.2 + Math.sin(elapsed * 0.9) * 0.12);
          spR.set(0.78 + Math.cos(elapsed * 0.85) * 0.12);
        }
        const l = spL.step(dt), r = spR.step(dt);
        ml.style.width = (l * 100).toFixed(2) + '%';
        mr.style.width = ((1 - r) * 100).toFixed(2) + '%';
        box.style.left = (l * 100).toFixed(2) + '%';
        box.style.width = ((r - l) * 100).toFixed(2) + '%';

        playT = (playT + dt * 0.45) % 1;
        ph.style.left = ((l + playT * (r - l)) * 100).toFixed(2) + '%';
        const secs = (r - l) * 25;
        dur.textContent = '00:' + secs.toFixed(1).padStart(4, '0');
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
    summaryZh: '24 根光滑液态声学共振柱，以多谐波有机律动起舞并在指针掠过时放大高斯共振波峰。',
    summaryEn: '24 smooth acoustic capsule bars dancing organically with cursor-amplified Gaussian resonance peaks.',
    tags: ['暗黑质感', '光学材质'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '声波光色', labelEn: 'Wave Color', type: 'color', defaultValue: '#38bdf8' },
      { key: 'amplitude', labelZh: '基础振幅', labelEn: 'Amplitude', type: 'range', defaultValue: 1, min: 0.4, max: 1.5, step: 0.05 },
      { key: 'resonance', labelZh: '指针共振', labelEn: 'Cursor Boost', type: 'range', defaultValue: 1.3, min: 0.4, max: 2, step: 0.1 },
    ],
    html: `
      <div class="pw-card" id="pw-card">
        <canvas id="pw-cv" width="380" height="196"></canvas>
      </div>
    `,
    css: `
      .pw-card {
        width: 396px; padding: 8px; border-radius: 20px;
        background: var(--card-bg); border: 1px solid var(--line);
        box-shadow: 0 18px 46px rgba(0,0,0,0.48); cursor: ew-resize; touch-action: none;
      }
      [data-theme="light"] .pw-card { box-shadow: 0 12px 30px rgba(0,0,0,0.09); }
      #pw-cv {
        width: 380px; height: 196px; border-radius: 14px; display: block;
        background: radial-gradient(circle at 50% 50%, #141826, #07080d);
      }
      [data-theme="light"] #pw-cv { background: radial-gradient(circle at 50% 50%, #f8fafc, #e2e8f0); }
    `,
    js: `
      const card = document.getElementById('pw-card');
      const cv = document.getElementById('pw-cv');
      const ctx = cv.getContext('2d');
      const idle = FORMA.createIdleController(card, 2400);

      const W = 380, H = 196, N = 24;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.scale(dpr, dpr);

      const spPeak = new FORMA.Spring(0.5, { stiffness: 200, damping: 20 });
      const barSprings = Array.from({ length: N }, () => new FORMA.Spring(20, { stiffness: 240, damping: 18 }));

      function move(e) {
        const r = cv.getBoundingClientRect();
        spPeak.set(FORMA.clamp((e.clientX - r.left) / r.width, 0.05, 0.95));
      }
      card.addEventListener('pointermove', (e) => { idle.markInput(); move(e); });
      card.addEventListener('pointerdown', (e) => { idle.markInput(); move(e); });

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          spPeak.set(0.5 + Math.sin(elapsed * 1.15) * 0.36);
        }
        const pk = spPeak.step(dt);
        const amp = Number(FORMA.params.amplitude) || 1;
        const res = Number(FORMA.params.resonance) || 1.3;
        const accent = String(FORMA.params.accent || '#38bdf8');
        const dark = FORMA.theme === 'dark';

        ctx.clearRect(0, 0, W, H);
        const padX = 22, gap = (W - padX * 2) / N;
        const bw = Math.max(5, gap * 0.56);
        const midY = H * 0.5;

        for (let i = 0; i < N; i++) {
          const u = i / (N - 1);
          const dist = Math.abs(u - pk);
          const gauss = Math.exp(-(dist * dist) / 0.022);
          const wave = (0.45 + 0.35 * Math.sin(elapsed * 3.8 + i * 0.45) + 0.2 * Math.cos(elapsed * 6.4 - i * 0.3));
          const targetH = (16 + wave * 54 * amp) * (1 + gauss * 0.95 * res);
          barSprings[i].set(Math.min(H - 26, targetH));
          const h = barSprings[i].step(dt);
          const x = padX + i * gap + (gap - bw) / 2;

          const grad = ctx.createLinearGradient(0, midY - h / 2, 0, midY + h / 2);
          grad.addColorStop(0, '#a855f7');
          grad.addColorStop(0.5, accent);
          grad.addColorStop(1, '#34d399');

          ctx.fillStyle = grad;
          ctx.globalAlpha = dark ? (0.55 + gauss * 0.45) : (0.68 + gauss * 0.32);
          ctx.beginPath();
          ctx.roundRect(x, midY - h / 2, bw, h, bw / 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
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
    summaryZh: '编辑级词汇卡片（serendipity），轻点朗读胶囊触发三层顺序声波弧线扩散与音标高亮。',
    summaryEn: 'Editorial vocabulary pill (serendipity) animating three crisp sequential acoustic wave arcs on tap.',
    tags: ['微交互'],
    dateAdded: DATE_ADDED,
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '声波高亮色', labelEn: 'Wave Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'waveSpeed', labelZh: '声波速率', labelEn: 'Wave Speed', type: 'range', defaultValue: 1, min: 0.5, max: 2, step: 0.1 },
      { key: 'showPhonetic', labelZh: '显示音标', labelEn: 'Show Phonetic', type: 'toggle', defaultValue: true },
    ],
    html: `
      <div class="apb-card" id="apb-card">
        <div class="apb-top">
          <div>
            <div class="apb-word">serendipity</div>
            <div class="apb-ipa mono" id="apb-ipa">/ˌser.ənˈdɪp.ə.ti/</div>
          </div>
          <button class="apb-btn" id="apb-btn" aria-label="Pronounce word">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor" stroke="none"/>
              <path id="apb-w1" d="M14.5 9.2a4.2 4.2 0 0 1 0 5.6"/>
              <path id="apb-w2" d="M17.5 6.8a7.6 7.6 0 0 1 0 10.4"/>
              <path id="apb-w3" d="M20.4 4.5a11 11 0 0 1 0 15"/>
            </svg>
          </button>
        </div>
        <div class="apb-def">n. The occurrence of finding valuable or agreeable things not sought for.</div>
      </div>
    `,
    css: `
      .apb-card {
        width: 360px; padding: 18px 20px; border-radius: 20px;
        background: var(--card-bg); border: 1px solid var(--line);
        box-shadow: 0 14px 36px rgba(0,0,0,0.08);
      }
      [data-theme="dark"] .apb-card { box-shadow: 0 18px 46px rgba(0,0,0,0.46); }
      .apb-top { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
      .apb-word { font-size: 26px; font-weight: 700; letter-spacing: -0.02em; color: var(--ink); }
      .apb-ipa { font-size: 12px; color: var(--accent); margin-top: 2px; transition: opacity 180ms ease; }
      .apb-btn {
        width: 50px; height: 50px; border-radius: 50%; border: 1px solid var(--line);
        background: color-mix(in srgb, var(--accent) 12%, var(--card-surface));
        color: var(--accent); display: grid; place-items: center; cursor: pointer;
        flex-shrink: 0;
      }
      .apb-def {
        margin-top: 12px; padding-top: 10px; border-top: 1px solid var(--line);
        font-size: 12px; line-height: 1.5; color: var(--ink-2);
      }
    `,
    js: `
      const card = document.getElementById('apb-card');
      const btn = document.getElementById('apb-btn');
      const ipa = document.getElementById('apb-ipa');
      const waves = [
        document.getElementById('apb-w1'),
        document.getElementById('apb-w2'),
        document.getElementById('apb-w3'),
      ];
      const idle = FORMA.createIdleController(card, 2600);

      let speakingT = 0, speaking = true;
      const spScale = new FORMA.Spring(1, { stiffness: 320, damping: 18 });

      function speak() {
        speaking = true; speakingT = 0;
        spScale.snap(0.88); spScale.set(1);
      }
      btn.addEventListener('click', () => { idle.markInput(); speak(); });
      card.addEventListener('click', (e) => { if (e.target !== btn) { idle.markInput(); speak(); } });

      let lastAuto = 0;
      FORMA.createLoop(({ dt, elapsed }) => {
        ipa.style.opacity = FORMA.params.showPhonetic === false ? '0' : '1';
        const spd = Number(FORMA.params.waveSpeed) || 1;
        if (idle.idle && elapsed - lastAuto > 2.2) {
          lastAuto = elapsed;
          speak();
        }
        if (speaking) {
          speakingT += dt * spd;
          if (speakingT > 1.35) speaking = false;
        }
        const sc = spScale.step(dt);
        btn.style.transform = 'scale(' + sc.toFixed(3) + ')';

        waves.forEach((w, i) => {
          if (!speaking) {
            w.style.opacity = i === 0 ? '0.65' : '0.25';
            w.style.transform = 'translateX(0)';
          } else {
            const p = (speakingT * 2.2 - i * 0.24);
            const env = p > 0 && p < 1.3 ? Math.sin(FORMA.clamp(p / 1.3, 0, 1) * Math.PI) : 0;
            w.style.opacity = (0.2 + env * 0.8).toFixed(2);
            w.style.transform = 'translateX(' + (env * 1.4).toFixed(2) + 'px)';
          }
        });
      });
    `,
  },
];
