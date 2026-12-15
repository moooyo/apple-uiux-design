import type { ComponentItem } from '../../engine/types';

export const APPLE_DESIGN: ComponentItem[] = [
  // 27. apple-glass-radius-corner
  {
    slug: 'apple-glass-radius-corner',
    section: 'apple',
    group: 'apple-design',
    titleZh: '苹果液态玻璃超椭圆圆角实时检视器',
    titleEn: 'Squircle Corner Radius Live Inspector',
    summaryZh: '交互式连续曲率圆角对比检视器，通过可拖拽的 WebGL2 液态玻璃手柄实时对比标准圆弧与 iOS 超椭圆几何。',
    summaryEn: 'Interactive continuous-curvature corner overlay comparing circular arcs against iOS squircle geometry with a draggable WebGL2 glass handle.',
    tags: ['液态玻璃', '苹果风', 'WebGL2'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '光学强调色', labelEn: 'Optical Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'smoothness', labelZh: '曲率平滑度', labelEn: 'Smoothness', type: 'range', defaultValue: 60, min: 0, max: 100, step: 1, unit: '%' },
      { key: 'refract', labelZh: '折射强度', labelEn: 'Refraction', type: 'range', defaultValue: 0.048, min: 0.015, max: 0.08, step: 0.005 },
    ],
    designNotes: {
      intentZh: '展示 iOS G2 连续曲率超椭圆（Squircle）与传统 G1 圆角在切线衔接处的几何差异。',
      intentEn: 'Illustrates the geometric transition between iOS G2 continuous-curvature squircles and standard G1 circular fillets.',
      useCasesZh: ['设计系统圆角规范文档', '图标与卡片几何检视器', '图形工具交互控件'],
      useCasesEn: ['Design system corner token documentation', 'Icon and card geometry inspectors', 'Vector authoring tool controls'],
      engineeringZh: ['Canvas 2D 参数化超椭圆采样', 'WebGL2 SDF 光学手柄与曲率放大镜', '阻尼弹簧与空闲自动扫查'],
      engineeringEn: ['Parametric Canvas 2D superellipse sampling', 'WebGL2 SDF optical handle and curvature loupe', 'Damped spring physics with autonomous sweep'],
    },
    html: `<canvas class="gl-canvas" id="gl"></canvas>`,
    css: `
      .gl-canvas {
        width: 100%;
        height: 100%;
        display: block;
        cursor: grab;
        touch-action: none;
      }
      .gl-canvas.dragging { cursor: grabbing; }
    `,
    js: `
      const canvas = document.getElementById('gl');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(stage, 2400);

      const radiusSpring = new FORMA.Spring(52, { stiffness: 220, damping: 24 });
      const smoothSpring = new FORMA.Spring(Number(FORMA.params.smoothness ?? 60), { stiffness: 200, damping: 22 });
      const handleScale = new FORMA.Spring(1, { stiffness: 320, damping: 22 });

      let dragging = false;
      let dims = surface.resize();

      function getLayout(w, h) {
        const cardSize = Math.min(w * 0.44, h * 0.68, 210);
        const cx = w * 0.44;
        const cy = h * 0.52;
        const left = cx - cardSize / 2;
        const top = cy - cardSize / 2;
        const maxR = cardSize * 0.46;
        const minR = 14;
        return { cardSize, cx, cy, left, top, maxR, minR };
      }

      function traceSquircle(ctx, x, y, w, h, r, smoothNorm) {
        const n = 2.0 + smoothNorm * 2.8;
        const rx = Math.min(r, w / 2);
        const ry = Math.min(r, h / 2);
        const steps = 28;
        ctx.beginPath();
        // Top-right corner
        for (let i = 0; i <= steps; i++) {
          const a = -Math.PI / 2 + (i / steps) * (Math.PI / 2);
          const ca = Math.cos(a), sa = Math.sin(a);
          const px = x + w - rx + Math.sign(ca) * Math.pow(Math.abs(ca), 2 / n) * rx;
          const py = y + ry + Math.sign(sa) * Math.pow(Math.abs(sa), 2 / n) * ry;
          if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        // Bottom-right corner
        for (let i = 0; i <= steps; i++) {
          const a = (i / steps) * (Math.PI / 2);
          const ca = Math.cos(a), sa = Math.sin(a);
          const px = x + w - rx + Math.sign(ca) * Math.pow(Math.abs(ca), 2 / n) * rx;
          const py = y + h - ry + Math.sign(sa) * Math.pow(Math.abs(sa), 2 / n) * ry;
          ctx.lineTo(px, py);
        }
        // Bottom-left corner
        for (let i = 0; i <= steps; i++) {
          const a = Math.PI / 2 + (i / steps) * (Math.PI / 2);
          const ca = Math.cos(a), sa = Math.sin(a);
          const px = x + rx + Math.sign(ca) * Math.pow(Math.abs(ca), 2 / n) * rx;
          const py = y + h - ry + Math.sign(sa) * Math.pow(Math.abs(sa), 2 / n) * ry;
          ctx.lineTo(px, py);
        }
        // Top-left corner
        for (let i = 0; i <= steps; i++) {
          const a = Math.PI + (i / steps) * (Math.PI / 2);
          const ca = Math.cos(a), sa = Math.sin(a);
          const px = x + rx + Math.sign(ca) * Math.pow(Math.abs(ca), 2 / n) * rx;
          const py = y + ry + Math.sign(sa) * Math.pow(Math.abs(sa), 2 / n) * ry;
          ctx.lineTo(px, py);
        }
        ctx.closePath();
      }

      function updateFromPointer(clientX, clientY) {
        const rect = canvas.getBoundingClientRect();
        const px = clientX - rect.left;
        const py = clientY - rect.top;
        const lay = getLayout(dims.width, dims.height);
        const dx = Math.max(0, px - lay.left);
        const dy = Math.max(0, py - lay.top);
        const proj = (dx + dy) * 0.5;
        const nextR = FORMA.clamp(proj * 1.15, lay.minR, lay.maxR);
        radiusSpring.set(nextR);
      }

      canvas.addEventListener('pointerdown', (e) => {
        dragging = true;
        canvas.classList.add('dragging');
        canvas.setPointerCapture(e.pointerId);
        handleScale.set(1.14);
        idle.markInput();
        updateFromPointer(e.clientX, e.clientY);
      });

      canvas.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        idle.markInput();
        updateFromPointer(e.clientX, e.clientY);
      });

      function endDrag() {
        dragging = false;
        canvas.classList.remove('dragging');
        handleScale.set(1);
      }
      canvas.addEventListener('pointerup', endDrag);
      canvas.addEventListener('pointercancel', endDrag);

      FORMA.onUpdate(({ params }) => {
        if (typeof params.smoothness === 'number') {
          smoothSpring.set(params.smoothness);
        }
      });

      const ro = new ResizeObserver(() => { dims = surface.resize(); });
      ro.observe(canvas);

      FORMA.createLoop(({ dt, elapsed }) => {
        const w = dims.width, h = dims.height;
        const lay = getLayout(w, h);
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#007aff');

        if (idle.idle) {
          const wave = 0.5 + 0.5 * Math.sin(elapsed * 0.95 - 0.6);
          radiusSpring.set(FORMA.lerp(lay.minR + 8, lay.maxR - 6, wave));
        }

        const rVal = radiusSpring.step(dt);
        const smVal = smoothSpring.step(dt);
        const hs = handleScale.step(dt);
        const smNorm = FORMA.clamp(smVal / 100, 0, 1);

        // Handle positioned on top-left corner diagonal
        const handleX = lay.left + rVal * 0.85;
        const handleY = lay.top + rVal * 0.85;

        // Loupe magnifying bottom-right curvature transition
        const loupeX = lay.left + lay.cardSize - rVal * 0.36;
        const loupeY = lay.top + lay.cardSize - rVal * 0.36;

        surface.bakeBackground((ctx, bw, bh) => {
          // Stage backdrop
          const bg = ctx.createLinearGradient(0, 0, bw, bh);
          if (dark) {
            bg.addColorStop(0, '#07080d');
            bg.addColorStop(1, '#10131d');
          } else {
            bg.addColorStop(0, '#f6f7fb');
            bg.addColorStop(1, '#e9eef6');
          }
          ctx.fillStyle = bg;
          ctx.fillRect(0, 0, bw, bh);

          // Ambient soft glow
          const rad = ctx.createRadialGradient(lay.cx, lay.cy, 10, lay.cx, lay.cy, lay.cardSize * 1.15);
          rad.addColorStop(0, accent + (dark ? '38' : '24'));
          rad.addColorStop(1, accent + '00');
          ctx.fillStyle = rad;
          ctx.fillRect(0, 0, bw, bh);

          // Fine blueprint drafting grid
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.045)' : 'rgba(15,23,42,0.05)';
          ctx.lineWidth = 1;
          const step = 22;
          ctx.beginPath();
          for (let gx = step; gx < bw; gx += step) {
            ctx.moveTo(gx, 0); ctx.lineTo(gx, bh);
          }
          for (let gy = step; gy < bh; gy += step) {
            ctx.moveTo(0, gy); ctx.lineTo(bw, gy);
          }
          ctx.stroke();

          // Bounding square guide lines
          ctx.save();
          ctx.setLineDash([3, 4]);
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.16)' : 'rgba(15,23,42,0.14)';
          ctx.strokeRect(lay.left, lay.top, lay.cardSize, lay.cardSize);
          ctx.restore();

          // Standard G1 Circular corner shape (dashed comparison)
          ctx.save();
          ctx.beginPath();
          ctx.roundRect(lay.left, lay.top, lay.cardSize, lay.cardSize, rVal);
          ctx.setLineDash([5, 4]);
          ctx.lineWidth = 1.6;
          ctx.strokeStyle = dark ? 'rgba(255,159,10,0.8)' : 'rgba(234,88,12,0.78)';
          ctx.stroke();
          ctx.restore();

          // iOS G2 Squircle filled & stroked
          ctx.save();
          traceSquircle(ctx, lay.left, lay.top, lay.cardSize, lay.cardSize, rVal, smNorm);
          const fillGrad = ctx.createLinearGradient(lay.left, lay.top, lay.left + lay.cardSize, lay.top + lay.cardSize);
          if (dark) {
            fillGrad.addColorStop(0, 'rgba(255,255,255,0.11)');
            fillGrad.addColorStop(1, accent + '26');
          } else {
            fillGrad.addColorStop(0, 'rgba(255,255,255,0.92)');
            fillGrad.addColorStop(1, accent + '1c');
          }
          ctx.fillStyle = fillGrad;
          ctx.fill();
          ctx.lineWidth = 2.4;
          ctx.strokeStyle = accent;
          ctx.stroke();
          ctx.restore();

          // Curvature comb vectors along top-left squircle arc
          ctx.save();
          ctx.strokeStyle = accent + (dark ? '99' : '88');
          ctx.lineWidth = 1;
          for (let i = 1; i <= 7; i++) {
            const a = Math.PI + (i / 8) * (Math.PI / 2);
            const ca = Math.cos(a), sa = Math.sin(a);
            const n = 2.0 + smNorm * 2.8;
            const px = lay.left + rVal + Math.sign(ca) * Math.pow(Math.abs(ca), 2 / n) * rVal;
            const py = lay.top + rVal + Math.sign(sa) * Math.pow(Math.abs(sa), 2 / n) * rVal;
            const len = 8 + Math.sin((i / 8) * Math.PI) * 10;
            ctx.beginPath();
            ctx.moveTo(px, py);
            ctx.lineTo(px + ca * len, py + sa * len);
            ctx.stroke();
          }
          ctx.restore();

          // Diagonal guide to handle
          ctx.save();
          ctx.strokeStyle = accent;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(lay.left, lay.top);
          ctx.lineTo(handleX, handleY);
          ctx.stroke();
          ctx.fillStyle = accent;
          ctx.beginPath();
          ctx.arc(handleX, handleY, 4.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();

          // Center watermark icon inside squircle
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.88)' : 'rgba(17,17,17,0.85)';
          ctx.font = '600 22px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('G2', lay.cx, lay.cy - 8);
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.48)' : 'rgba(17,17,17,0.48)';
          ctx.font = '500 10.5px "SF Mono", ui-monospace, monospace';
          ctx.fillText('CONTINUOUS', lay.cx, lay.cy + 14);

          // Right-side telemetry column
          const panelX = Math.min(bw - 134, lay.left + lay.cardSize + 24);
          const panelY = lay.top + 10;
          const panelW = Math.max(114, bw - panelX - 18);

          ctx.fillStyle = dark ? 'rgba(24,26,34,0.84)' : 'rgba(255,255,255,0.84)';
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.08)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.roundRect(panelX, panelY, panelW, 136, 16);
          ctx.fill();
          ctx.stroke();

          ctx.textAlign = 'left';
          ctx.textBaseline = 'top';
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.5)' : 'rgba(17,17,17,0.48)';
          ctx.font = '600 9.5px -apple-system, sans-serif';
          ctx.fillText('RADIUS', panelX + 14, panelY + 14);
          ctx.fillStyle = dark ? '#f5f5f7' : '#111111';
          ctx.font = '700 22px "SF Mono", ui-monospace, monospace';
          ctx.fillText(Math.round(rVal) + 'px', panelX + 14, panelY + 28);

          ctx.fillStyle = dark ? 'rgba(255,255,255,0.5)' : 'rgba(17,17,17,0.48)';
          ctx.font = '600 9.5px -apple-system, sans-serif';
          ctx.fillText('SMOOTHING', panelX + 14, panelY + 62);
          ctx.fillStyle = accent;
          ctx.font = '700 17px "SF Mono", ui-monospace, monospace';
          ctx.fillText(Math.round(smVal) + '%', panelX + 14, panelY + 76);

          // Legend lines
          ctx.fillStyle = accent;
          ctx.fillRect(panelX + 14, panelY + 108, 12, 2.5);
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.72)' : 'rgba(17,17,17,0.7)';
          ctx.font = '500 10px -apple-system, sans-serif';
          ctx.fillText('iOS Squircle', panelX + 32, panelY + 103);

          ctx.fillStyle = dark ? '#ff9f0a' : '#ea580c';
          ctx.fillRect(panelX + 14, panelY + 122, 12, 2);
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.55)' : 'rgba(17,17,17,0.55)';
          ctx.fillText('Circle Arc', panelX + 32, panelY + 117);

          // Bottom hint
          ctx.textAlign = 'center';
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.38)' : 'rgba(17,17,17,0.4)';
          ctx.font = '500 10.5px -apple-system, sans-serif';
          ctx.fillText('Drag optical handle to inspect G1 vs G2 curvature', bw * 0.5, bh - 18);
        });

        surface.render([
          { x: handleX, y: handleY, r: 22 * hs, circle: true },
          { x: loupeX, y: loupeY, r: 26, circle: true },
        ], {
          time: elapsed,
          dark,
          smoothK: 0.014,
          refract: Number(FORMA.params.refract ?? 0.048),
          dispersion: 0.009,
          tintAlpha: dark ? 0.14 : 0.16,
          accent,
        });
      });
    `,
  },

  // 28. apple-glass-grid-snap
  {
    slug: 'apple-glass-grid-snap',
    section: 'apple',
    group: 'apple-design',
    titleZh: '苹果液态玻璃空间磁吸网格画板',
    titleEn: 'Spatial Magnetic Snap Grid Canvas',
    summaryZh: '可自由拖拽的液态玻璃卡片，靠近坐标交点时自动磁吸锁定并点亮动态对齐光束与 (x, y) 坐标读数。',
    summaryEn: 'Draggable frosted glass tile snapping cleanly onto coordinate intersections with dynamic alignment guide beams and live (x, y) telemetry.',
    tags: ['液态玻璃', '苹果风', 'WebGL2'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '对齐光束色', labelEn: 'Guide Accent', type: 'color', defaultValue: '#0284c7' },
      { key: 'snapStrength', labelZh: '磁吸力度', labelEn: 'Snap Strength', type: 'range', defaultValue: 0.78, min: 0.2, max: 1.0, step: 0.02 },
      { key: 'refract', labelZh: '折射强度', labelEn: 'Refraction', type: 'range', defaultValue: 0.044, min: 0.015, max: 0.08, step: 0.005 },
    ],
    designNotes: {
      intentZh: '还原 Apple Freeform 与 Keynote 风格的磁吸辅助线，结合 WebGL2 光学透镜展现空间排版的阻尼触感。',
      intentEn: 'Emulates Apple Freeform and Keynote magnetic alignment guides paired with WebGL2 optical refraction.',
      useCasesZh: ['可视化画布编辑器', '桌面与仪表盘网格布局', '空间节点拖拽器'],
      useCasesEn: ['Visual canvas editors', 'Dashboard grid layout builders', 'Spatial node placement tools'],
      engineeringZh: ['基于 FORMA.magneticSnap 的坐标交点吸附', '速度驱动弹性拉伸 stretchX', '锁定瞬间的涟漪光环反馈'],
      engineeringEn: ['Intersection attraction via FORMA.magneticSnap', 'Velocity-driven optical stretchX', 'Snap-lock ripple pulse feedback'],
    },
    html: `<canvas class="gl-canvas" id="gl"></canvas>`,
    css: `
      .gl-canvas {
        width: 100%;
        height: 100%;
        display: block;
        cursor: grab;
        touch-action: none;
      }
      .gl-canvas.dragging { cursor: grabbing; }
    `,
    js: `
      const canvas = document.getElementById('gl');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(stage, 2400);

      const cols = 7;
      const rows = 4;
      const sx = new FORMA.Spring(3, { stiffness: 250, damping: 24 });
      const sy = new FORMA.Spring(2, { stiffness: 250, damping: 24 });
      const pulse = new FORMA.Spring(0, { stiffness: 180, damping: 16 });

      let dims = surface.resize();
      let dragging = false;
      let lastSnapKey = '3,2';
      let lastDemoIdx = 0;

      const demoStops = [
        [2, 1], [5, 1], [4, 3], [1, 2], [3, 2], [5, 2], [2, 3]
      ];
      const colStops = Array.from({ length: cols }, (_, i) => i);
      const rowStops = Array.from({ length: rows }, (_, i) => i);

      function getGrid(w, h) {
        const padX = Math.max(46, w * 0.11);
        const padTop = Math.max(54, h * 0.19);
        const padBot = Math.max(38, h * 0.15);
        const gw = w - padX * 2;
        const gh = h - padTop - padBot;
        const cellW = gw / (cols - 1);
        const cellH = gh / (rows - 1);
        return { padX, padTop, gw, gh, cellW, cellH };
      }

      function pointerToGrid(clientX, clientY) {
        const rect = canvas.getBoundingClientRect();
        const px = clientX - rect.left;
        const py = clientY - rect.top;
        const g = getGrid(dims.width, dims.height);
        const rawX = FORMA.clamp((px - g.padX) / g.cellW, 0, cols - 1);
        const rawY = FORMA.clamp((py - g.padTop) / g.cellH, 0, rows - 1);
        const strength = Number(FORMA.params.snapStrength ?? 0.78);
        const mx = FORMA.magneticSnap(rawX, colStops, 0.34, strength);
        const my = FORMA.magneticSnap(rawY, rowStops, 0.34, strength);
        sx.set(mx);
        sy.set(my);
      }

      canvas.addEventListener('pointerdown', (e) => {
        dragging = true;
        canvas.classList.add('dragging');
        canvas.setPointerCapture(e.pointerId);
        idle.markInput();
        pointerToGrid(e.clientX, e.clientY);
      });

      canvas.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        idle.markInput();
        pointerToGrid(e.clientX, e.clientY);
      });

      function release() {
        if (!dragging) return;
        dragging = false;
        canvas.classList.remove('dragging');
        sx.set(Math.round(sx.target));
        sy.set(Math.round(sy.target));
        pulse.snap(1);
        pulse.set(0);
      }
      canvas.addEventListener('pointerup', release);
      canvas.addEventListener('pointercancel', release);

      const ro = new ResizeObserver(() => { dims = surface.resize(); });
      ro.observe(canvas);

      FORMA.createLoop(({ dt, elapsed }) => {
        const w = dims.width, h = dims.height;
        const g = getGrid(w, h);
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#0284c7');

        if (idle.idle) {
          const idx = Math.floor(Math.max(0, elapsed) / 2.2) % demoStops.length;
          if (idx !== lastDemoIdx) {
            lastDemoIdx = idx;
            sx.set(demoStops[idx][0]);
            sy.set(demoStops[idx][1]);
            pulse.snap(1);
            pulse.set(0);
          }
        }

        const gx = sx.step(dt);
        const gy = sy.step(dt);
        const pVal = pulse.step(dt);

        const nearX = Math.round(gx);
        const nearY = Math.round(gy);
        const distX = Math.abs(gx - nearX);
        const distY = Math.abs(gy - nearY);
        const lockedX = distX < 0.08;
        const lockedY = distY < 0.08;

        const key = nearX + ',' + nearY;
        if (lockedX && lockedY && key !== lastSnapKey) {
          lastSnapKey = key;
          pulse.snap(0.95);
          pulse.set(0);
        }

        const tileX = g.padX + gx * g.cellW;
        const tileY = g.padTop + gy * g.cellH;
        const velStretch = 1 + FORMA.clamp(Math.abs(sx.velocity) * 0.015, 0, 0.14);

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#06070c' : '#f4f6fa';
          ctx.fillRect(0, 0, bw, bh);

          // Soft ambient halo beneath tile
          const halo = ctx.createRadialGradient(tileX, tileY, 6, tileX, tileY, 130);
          halo.addColorStop(0, accent + (dark ? '44' : '2c'));
          halo.addColorStop(1, accent + '00');
          ctx.fillStyle = halo;
          ctx.fillRect(0, 0, bw, bh);

          // Grid hairlines
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.055)' : 'rgba(15,23,42,0.06)';
          ctx.lineWidth = 1;
          for (let c = 0; c < cols; c++) {
            const lx = g.padX + c * g.cellW;
            ctx.beginPath();
            ctx.moveTo(lx, g.padTop - 10);
            ctx.lineTo(lx, g.padTop + g.gh + 10);
            ctx.stroke();
          }
          for (let r = 0; r < rows; r++) {
            const ly = g.padTop + r * g.cellH;
            ctx.beginPath();
            ctx.moveTo(g.padX - 10, ly);
            ctx.lineTo(g.padX + g.gw + 10, ly);
            ctx.stroke();
          }

          // Dynamic alignment guide beams when snapped
          if (lockedX) {
            const bx = g.padX + nearX * g.cellW;
            const beam = ctx.createLinearGradient(bx, 0, bx, bh);
            beam.addColorStop(0, accent + '00');
            beam.addColorStop(0.5, accent + 'cc');
            beam.addColorStop(1, accent + '00');
            ctx.strokeStyle = beam;
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(bx, g.padTop - 18);
            ctx.lineTo(bx, g.padTop + g.gh + 18);
            ctx.stroke();
          }
          if (lockedY) {
            const by = g.padTop + nearY * g.cellH;
            const beam = ctx.createLinearGradient(0, by, bw, by);
            beam.addColorStop(0, accent + '00');
            beam.addColorStop(0.5, accent + 'cc');
            beam.addColorStop(1, accent + '00');
            ctx.strokeStyle = beam;
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(g.padX - 18, by);
            ctx.lineTo(g.padX + g.gw + 18, by);
            ctx.stroke();
          }

          // Coordinate intersection dots
          for (let c = 0; c < cols; c++) {
            for (let r = 0; r < rows; r++) {
              const dx = g.padX + c * g.cellW;
              const dy = g.padTop + r * g.cellH;
              const isActive = lockedX && lockedY && c === nearX && r === nearY;
              ctx.beginPath();
              ctx.arc(dx, dy, isActive ? 4.2 : 2.3, 0, Math.PI * 2);
              ctx.fillStyle = isActive
                ? accent
                : (dark ? 'rgba(255,255,255,0.22)' : 'rgba(15,23,42,0.2)');
              ctx.fill();
            }
          }

          // Snap lock pulse ring
          if (pVal > 0.02) {
            const lockX = g.padX + nearX * g.cellW;
            const lockY = g.padTop + nearY * g.cellH;
            ctx.beginPath();
            ctx.arc(lockX, lockY, 16 + (1 - pVal) * 44, 0, Math.PI * 2);
            ctx.strokeStyle = accent;
            ctx.globalAlpha = pVal * 0.55;
            ctx.lineWidth = 1.8;
            ctx.stroke();
            ctx.globalAlpha = 1;
          }

          // Tile inner crisp vector graphic (refracted by glass lens)
          ctx.save();
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.9)' : 'rgba(15,23,42,0.88)';
          ctx.font = '700 13px "SF Mono", ui-monospace, monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('(' + nearX + ', ' + nearY + ')', tileX, tileY - 5);
          ctx.fillStyle = accent;
          ctx.font = '600 9.5px -apple-system, sans-serif';
          ctx.fillText(lockedX && lockedY ? 'LOCKED' : 'FREE', tileX, tileY + 12);
          ctx.restore();

          // Top HUD pill
          const pillW = 224;
          const pillH = 26;
          const pillX = (bw - pillW) / 2;
          const pillY = 12;
          ctx.fillStyle = dark ? 'rgba(24,26,34,0.84)' : 'rgba(255,255,255,0.86)';
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.08)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.roundRect(pillX, pillY, pillW, pillH, 13);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = lockedX && lockedY ? accent : (dark ? '#a1a1a6' : '#6e6e73');
          ctx.beginPath();
          ctx.arc(pillX + 14, pillY + pillH / 2, 3.5, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = dark ? '#f5f5f7' : '#111111';
          ctx.font = '600 11px "SF Mono", ui-monospace, monospace';
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.fillText(
            'X:' + gx.toFixed(2) + '  Y:' + gy.toFixed(2) + '  SNAP',
            pillX + 26,
            pillY + pillH / 2 + 0.5
          );
        });

        surface.render([
          { x: tileX, y: tileY, w: 98, h: 68, r: 20, stretchX: velStretch },
        ], {
          time: elapsed,
          dark,
          smoothK: 0.02,
          refract: Number(FORMA.params.refract ?? 0.044),
          dispersion: 0.0085,
          tintAlpha: dark ? 0.14 : 0.18,
          accent,
        });
      });
    `,
  },

  // 29. apple-glass-font-weight
  {
    slug: 'apple-glass-font-weight',
    section: 'apple',
    group: 'apple-design',
    titleZh: '苹果液态玻璃可变字重滑杆',
    titleEn: 'Variable Font Weight Slider',
    summaryZh: '高精度光学字重轴滑杆，通过 WebGL2 折射液态玻璃滑块丝滑插值 200–900 展示字重与字距。',
    summaryEn: 'Frosted typography axis slider smoothly interpolating display weight (200–900) beneath a WebGL2 refracting glass thumb.',
    tags: ['液态玻璃', '苹果风', 'WebGL2', '光学透镜'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '字重轴强调色', labelEn: 'Axis Accent', type: 'color', defaultValue: '#5856d6' },
      { key: 'refract', labelZh: '折射强度', labelEn: 'Refraction', type: 'range', defaultValue: 0.048, min: 0.015, max: 0.08, step: 0.005 },
      { key: 'dispersion', labelZh: '色散强度', labelEn: 'Dispersion', type: 'range', defaultValue: 0.009, min: 0.002, max: 0.02, step: 0.001 },
    ],
    designNotes: {
      intentZh: '以 Apple SF Pro 可变字体轴为灵感，将实时排版字重反馈与液态玻璃光学滑块合二为一。',
      intentEn: 'Inspired by Apple SF Pro variable font axes, pairing live typographic weight transitions with an optical Liquid Glass scrubber.',
      useCasesZh: ['设计工具字体面板', '无障碍阅读字重调节', '品牌排版规范展示'],
      useCasesEn: ['Design tool typography inspectors', 'Accessibility reading weight controls', 'Brand type specimen showcases'],
      engineeringZh: ['100 档磁吸阻尼标尺刻度', '亚像素描边插值确保任意平台字重变化鲜明', 'WebGL2 胶囊滑块与光学透镜双图元'],
      engineeringEn: ['Magnetic 100-unit detent ruler ticks', 'Sub-pixel stroke interpolation ensuring vivid weight progression across OSes', 'Dual WebGL2 capsule thumb and specimen lens'],
    },
    html: `<canvas class="gl-canvas" id="gl"></canvas>`,
    css: `
      .gl-canvas {
        width: 100%;
        height: 100%;
        display: block;
        cursor: ew-resize;
        touch-action: none;
      }
    `,
    js: `
      const canvas = document.getElementById('gl');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(stage, 2400);

      const weightSpring = new FORMA.Spring(500, { stiffness: 210, damping: 24 });
      const pressSpring = new FORMA.Spring(1, { stiffness: 320, damping: 22 });
      let dims = surface.resize();
      let dragging = false;

      const weightNames = {
        200: 'Ultralight',
        300: 'Light',
        400: 'Regular',
        500: 'Medium',
        600: 'Semibold',
        700: 'Bold',
        800: 'Heavy',
        900: 'Black',
      };
      const stops = [0, 1/7, 2/7, 3/7, 4/7, 5/7, 6/7, 1];

      function getTrack(w, h) {
        const margin = Math.max(48, w * 0.12);
        const tw = w - margin * 2;
        const ty = h * 0.74;
        return { x: margin, y: ty, w: tw };
      }

      function setFromClientX(clientX) {
        const rect = canvas.getBoundingClientRect();
        const px = clientX - rect.left;
        const tr = getTrack(dims.width, dims.height);
        const rawNorm = FORMA.clamp((px - tr.x) / tr.w, 0, 1);
        const snapped = FORMA.magneticSnap(rawNorm, stops, 0.045, 0.65);
        weightSpring.set(200 + snapped * 700);
      }

      canvas.addEventListener('pointerdown', (e) => {
        dragging = true;
        canvas.setPointerCapture(e.pointerId);
        pressSpring.set(1.1);
        idle.markInput();
        setFromClientX(e.clientX);
      });

      canvas.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        idle.markInput();
        setFromClientX(e.clientX);
      });

      function endDrag() {
        dragging = false;
        pressSpring.set(1);
      }
      canvas.addEventListener('pointerup', endDrag);
      canvas.addEventListener('pointercancel', endDrag);

      const ro = new ResizeObserver(() => { dims = surface.resize(); });
      ro.observe(canvas);

      FORMA.createLoop(({ dt, elapsed }) => {
        const w = dims.width, h = dims.height;
        const tr = getTrack(w, h);
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#5856d6');

        if (idle.idle) {
          const wave = 0.5 + 0.5 * Math.sin(elapsed * 0.85 - 0.5);
          weightSpring.set(220 + wave * 660);
        }

        const weight = FORMA.clamp(weightSpring.step(dt), 200, 900);
        const ps = pressSpring.step(dt);
        const norm = (weight - 200) / 700;
        const roundedStep = Math.round(weight / 100) * 100;
        const label = weightNames[roundedStep] || 'Medium';
        const thumbX = tr.x + norm * tr.w;
        const stretch = 1 + FORMA.clamp(Math.abs(weightSpring.velocity) * 0.00025, 0, 0.14);

        surface.bakeBackground((ctx, bw, bh) => {
          const bg = ctx.createLinearGradient(0, 0, bw, bh);
          if (dark) {
            bg.addColorStop(0, '#07070c');
            bg.addColorStop(1, '#121220');
          } else {
            bg.addColorStop(0, '#f8f8fc');
            bg.addColorStop(1, '#eceef6');
          }
          ctx.fillStyle = bg;
          ctx.fillRect(0, 0, bw, bh);

          // Subtle typographic ambient aura
          const glow = ctx.createRadialGradient(bw * 0.5, bh * 0.36, 10, bw * 0.5, bh * 0.36, bw * 0.42);
          glow.addColorStop(0, accent + (dark ? '34' : '1f'));
          glow.addColorStop(1, accent + '00');
          ctx.fillStyle = glow;
          ctx.fillRect(0, 0, bw, bh);

          // Header chip
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.46)' : 'rgba(17,17,17,0.46)';
          ctx.font = '600 10px "SF Mono", ui-monospace, monospace';
          ctx.fillText('SF PRO DISPLAY  ·  WGHT ' + Math.round(weight) + '  ·  ' + label.toUpperCase(), bw * 0.5, bh * 0.16);

          // Hero Specimen Typography with continuous weight + optical sub-pixel stroke
          const fontSize = Math.min(bw * 0.145, bh * 0.27, 74);
          const cssW = Math.round(weight / 100) * 100;
          ctx.save();
          ctx.font = cssW + ' ' + fontSize + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          const textY = bh * 0.42;
          const ink = dark ? '#f5f5f7' : '#111111';
          ctx.fillStyle = ink;
          ctx.fillText('Liquid', bw * 0.5, textY);

          // Continuous micro-stroke interpolation so intermediate weights feel truly fluid
          const extraStroke = Math.max(0, (weight - 350) / 550) * (fontSize * 0.045);
          if (extraStroke > 0.1) {
            ctx.lineJoin = 'round';
            ctx.lineWidth = extraStroke;
            ctx.strokeStyle = ink;
            ctx.strokeText('Liquid', bw * 0.5, textY);
          }

          // Subtle baseline & cap-height drafting guides
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.08)' : 'rgba(17,17,17,0.07)';
          ctx.lineWidth = 1;
          ctx.setLineDash([3, 4]);
          ctx.beginPath();
          ctx.moveTo(tr.x, textY - fontSize * 0.36);
          ctx.lineTo(tr.x + tr.w, textY - fontSize * 0.36);
          ctx.moveTo(tr.x, textY + fontSize * 0.34);
          ctx.lineTo(tr.x + tr.w, textY + fontSize * 0.34);
          ctx.stroke();
          ctx.restore();

          // Precision slider track
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.1)' : 'rgba(15,23,42,0.09)';
          ctx.beginPath();
          ctx.roundRect(tr.x, tr.y - 4, tr.w, 8, 4);
          ctx.fill();

          // Active accent fill
          const fillGrad = ctx.createLinearGradient(tr.x, tr.y, thumbX, tr.y);
          fillGrad.addColorStop(0, accent + '66');
          fillGrad.addColorStop(1, accent);
          ctx.fillStyle = fillGrad;
          ctx.beginPath();
          ctx.roundRect(tr.x, tr.y - 4, Math.max(8, thumbX - tr.x), 8, 4);
          ctx.fill();

          // Weight ticks 200..900
          for (let i = 0; i < 8; i++) {
            const tx = tr.x + (i / 7) * tr.w;
            const wStep = 200 + i * 100;
            const isNear = Math.abs(weight - wStep) < 55;
            ctx.strokeStyle = isNear ? accent : (dark ? 'rgba(255,255,255,0.22)' : 'rgba(15,23,42,0.2)');
            ctx.lineWidth = isNear ? 2 : 1;
            ctx.beginPath();
            ctx.moveTo(tx, tr.y + 12);
            ctx.lineTo(tx, tr.y + (isNear ? 21 : 18));
            ctx.stroke();

            ctx.fillStyle = isNear ? (dark ? '#ffffff' : '#111111') : (dark ? 'rgba(255,255,255,0.38)' : 'rgba(17,17,17,0.4)');
            ctx.font = (isNear ? '700 ' : '500 ') + '10px "SF Mono", ui-monospace, monospace';
            ctx.textAlign = 'center';
            ctx.fillText(String(wStep), tx, tr.y + 32);
          }

          // Numeric pill marker inside thumb area
          ctx.fillStyle = dark ? '#ffffff' : '#111111';
          ctx.font = '700 11px "SF Mono", ui-monospace, monospace';
          ctx.textAlign = 'center';
          ctx.fillText(String(Math.round(weight)), thumbX, tr.y);
        });

        surface.render([
          { x: thumbX, y: tr.y, w: 62 * ps, h: 34 * ps, r: 17 * ps, stretchX: stretch },
        ], {
          time: elapsed,
          dark,
          smoothK: 0.02,
          refract: Number(FORMA.params.refract ?? 0.048),
          dispersion: Number(FORMA.params.dispersion ?? 0.009),
          tintAlpha: dark ? 0.14 : 0.18,
          accent,
        });
      });
    `,
  },

  // 30. apple-glass-shadow-light
  {
    slug: 'apple-glass-shadow-light',
    section: 'apple',
    group: 'apple-design',
    titleZh: '苹果液态玻璃 3D 光源投影触控盘',
    titleEn: '3D Directional Light & Shadow Pad',
    summaryZh: '2D 轨道光场触控盘，拖拽发光液态玻璃球动态投射柔和多层方向阴影与边缘高光。',
    summaryEn: '2D orbital touch pad moving a luminous glass orb to dynamically cast soft directional shadows and rim highlights onto a floating Apple card.',
    tags: ['液态玻璃', '苹果风', 'WebGL2'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '光源色温', labelEn: 'Light Color', type: 'color', defaultValue: '#ff9f0a' },
      { key: 'shadowDepth', labelZh: '阴影深度', labelEn: 'Shadow Depth', type: 'range', defaultValue: 1.0, min: 0.4, max: 1.6, step: 0.05 },
      { key: 'refract', labelZh: '折射强度', labelEn: 'Refraction', type: 'range', defaultValue: 0.044, min: 0.015, max: 0.08, step: 0.005 },
    ],
    designNotes: {
      intentZh: '模拟 Apple 硬件卡片在真实点光源照射下的方向性本影/半影与物理边缘高光。',
      intentEn: 'Simulates directional umbra, penumbra, and edge rim highlights on a floating Apple hardware card under a movable point light.',
      useCasesZh: ['3D 阴影令牌生成器', '空间卡片材质调试器', '暗黑模式高光演示'],
      useCasesEn: ['3D elevation token builders', 'Spatial card material inspectors', 'Dark-mode specular highlight demos'],
      engineeringZh: ['基于光源方位角的双层偏移模糊阴影', '卡片边缘渐变法线高光', 'WebGL2 卡片与发光光源球双透镜'],
      engineeringEn: ['Dual-layer directional offset shadows from light azimuth', 'Dynamic perimeter specular rim gradient', 'Dual WebGL2 lenses for card and luminous orb'],
    },
    html: `<canvas class="gl-canvas" id="gl"></canvas>`,
    css: `
      .gl-canvas {
        width: 100%;
        height: 100%;
        display: block;
        cursor: crosshair;
        touch-action: none;
      }
    `,
    js: `
      const canvas = document.getElementById('gl');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(stage, 2400);

      const lxSpring = new FORMA.Spring(-0.55, { stiffness: 190, damping: 22 });
      const lySpring = new FORMA.Spring(-0.58, { stiffness: 190, damping: 22 });
      let dims = surface.resize();
      let dragging = false;

      function setLightFromPointer(clientX, clientY) {
        const rect = canvas.getBoundingClientRect();
        const px = clientX - rect.left;
        const py = clientY - rect.top;
        const nx = FORMA.clamp((px / dims.width - 0.5) * 2.1, -0.92, 0.92);
        const ny = FORMA.clamp((py / dims.height - 0.5) * 2.1, -0.84, 0.84);
        lxSpring.set(nx);
        lySpring.set(ny);
      }

      canvas.addEventListener('pointerdown', (e) => {
        dragging = true;
        canvas.setPointerCapture(e.pointerId);
        idle.markInput();
        setLightFromPointer(e.clientX, e.clientY);
      });
      canvas.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        idle.markInput();
        setLightFromPointer(e.clientX, e.clientY);
      });
      function stopDrag() { dragging = false; }
      canvas.addEventListener('pointerup', stopDrag);
      canvas.addEventListener('pointercancel', stopDrag);

      const ro = new ResizeObserver(() => { dims = surface.resize(); });
      ro.observe(canvas);

      FORMA.createLoop(({ dt, elapsed }) => {
        const w = dims.width, h = dims.height;
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#ff9f0a');
        const depth = Number(FORMA.params.shadowDepth ?? 1.0);

        if (idle.idle) {
          const angle = elapsed * 0.72;
          lxSpring.set(Math.cos(angle) * 0.68);
          lySpring.set(Math.sin(angle) * 0.62);
        }

        const nx = lxSpring.step(dt);
        const ny = lySpring.step(dt);

        const cx = w * 0.5;
        const cy = h * 0.52;
        const orbX = cx + nx * (w * 0.37);
        const orbY = cy + ny * (h * 0.37);

        const cardW = Math.min(184, w * 0.36);
        const cardH = Math.min(114, h * 0.36);

        const azDeg = Math.round(((Math.atan2(ny, nx) * 180) / Math.PI + 360) % 360);
        const distNorm = Math.min(1, Math.hypot(nx, ny));
        const elDeg = Math.round(74 - distNorm * 42);

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#060609' : '#eff2f7';
          ctx.fillRect(0, 0, bw, bh);

          // Orbital touch pad concentric rings
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.065)' : 'rgba(15,23,42,0.075)';
          ctx.lineWidth = 1;
          const maxOrbit = Math.min(bw, bh) * 0.42;
          for (let i = 1; i <= 3; i++) {
            ctx.beginPath();
            ctx.arc(cx, cy, (maxOrbit * i) / 3, 0, Math.PI * 2);
            ctx.stroke();
          }

          // Light ray line
          ctx.save();
          ctx.setLineDash([3, 4]);
          ctx.strokeStyle = accent + (dark ? '66' : '77');
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(orbX, orbY);
          ctx.lineTo(cx, cy);
          ctx.stroke();
          ctx.restore();

          // Luminous radial glow around orb
          const orbGlow = ctx.createRadialGradient(orbX, orbY, 2, orbX, orbY, 125);
          orbGlow.addColorStop(0, accent + (dark ? '99' : '77'));
          orbGlow.addColorStop(0.35, accent + (dark ? '2c' : '22'));
          orbGlow.addColorStop(1, accent + '00');
          ctx.fillStyle = orbGlow;
          ctx.fillRect(0, 0, bw, bh);

          // Multi-layered directional drop shadow cast opposite the light orb
          const shX = -nx * 28 * depth;
          const shY = -ny * 22 * depth;

          ctx.save();
          ctx.shadowColor = dark ? 'rgba(0,0,0,0.85)' : 'rgba(15,23,42,0.28)';
          ctx.shadowBlur = 32 * depth;
          ctx.shadowOffsetX = shX;
          ctx.shadowOffsetY = shY;
          ctx.fillStyle = dark ? '#161820' : '#ffffff';
          ctx.beginPath();
          ctx.roundRect(cx - cardW / 2, cy - cardH / 2, cardW, cardH, 22);
          ctx.fill();
          ctx.restore();

          // Secondary tight contact umbra
          ctx.save();
          ctx.shadowColor = dark ? 'rgba(0,0,0,0.9)' : 'rgba(15,23,42,0.22)';
          ctx.shadowBlur = 12 * depth;
          ctx.shadowOffsetX = shX * 0.42;
          ctx.shadowOffsetY = shY * 0.42;
          ctx.fillStyle = dark ? '#181a24' : '#fdfdfe';
          ctx.beginPath();
          ctx.roundRect(cx - cardW / 2, cy - cardH / 2, cardW, cardH, 22);
          ctx.fill();
          ctx.restore();

          // Directional specular surface sheen & rim highlight facing light orb
          ctx.save();
          const sheen = ctx.createLinearGradient(
            cx + nx * cardW * 0.65,
            cy + ny * cardH * 0.65,
            cx - nx * cardW * 0.65,
            cy - ny * cardH * 0.65
          );
          sheen.addColorStop(0, accent + (dark ? '44' : '2c'));
          sheen.addColorStop(0.45, dark ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.95)');
          sheen.addColorStop(1, dark ? 'rgba(0,0,0,0.28)' : 'rgba(15,23,42,0.04)');
          ctx.fillStyle = sheen;
          ctx.beginPath();
          ctx.roundRect(cx - cardW / 2, cy - cardH / 2, cardW, cardH, 22);
          ctx.fill();

          const rim = ctx.createLinearGradient(
            cx + nx * cardW * 0.6,
            cy + ny * cardH * 0.6,
            cx - nx * cardW * 0.6,
            cy - ny * cardH * 0.6
          );
          rim.addColorStop(0, dark ? 'rgba(255,255,255,0.75)' : '#ffffff');
          rim.addColorStop(0.35, accent + 'bb');
          rim.addColorStop(1, dark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.12)');
          ctx.strokeStyle = rim;
          ctx.lineWidth = 1.8;
          ctx.stroke();
          ctx.restore();

          // Card crisp graphics
          ctx.textAlign = 'left';
          ctx.textBaseline = 'top';
          ctx.fillStyle = accent;
          ctx.font = '700 9.5px "SF Mono", ui-monospace, monospace';
          ctx.fillText('OPTICAL RIG', cx - cardW / 2 + 18, cy - cardH / 2 + 18);

          ctx.fillStyle = dark ? '#f5f5f7' : '#111111';
          ctx.font = '600 17px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
          ctx.fillText('Titanium Card', cx - cardW / 2 + 18, cy - cardH / 2 + 34);

          ctx.fillStyle = dark ? 'rgba(255,255,255,0.48)' : 'rgba(17,17,17,0.5)';
          ctx.font = '500 10.5px "SF Mono", ui-monospace, monospace';
          ctx.fillText('dx ' + Math.round(shX) + 'px  dy ' + Math.round(shY) + 'px', cx - cardW / 2 + 18, cy + cardH / 2 - 28);

          // Glowing core of light orb
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(orbX, orbY, 7, 0, Math.PI * 2);
          ctx.fill();

          // Top telemetry readout
          ctx.textAlign = 'center';
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.58)' : 'rgba(17,17,17,0.56)';
          ctx.font = '600 10.5px "SF Mono", ui-monospace, monospace';
          ctx.fillText('AZIMUTH ' + String(azDeg).padStart(3, '0') + '°   ·   ELEVATION ' + elDeg + '°', bw * 0.5, 18);
        });

        surface.render([
          { x: cx, y: cy, w: cardW, h: cardH, r: 22 },
          { x: orbX, y: orbY, r: 22, circle: true },
        ], {
          time: elapsed,
          dark,
          smoothK: 0.012,
          refract: Number(FORMA.params.refract ?? 0.044),
          dispersion: 0.009,
          tintAlpha: dark ? 0.12 : 0.14,
          accent,
        });
      });
    `,
  },

  // 31. apple-glass-blur-meter
  {
    slug: 'apple-glass-blur-meter',
    section: 'apple',
    group: 'apple-design',
    titleZh: '苹果液态玻璃动态模糊深度滑杆',
    titleEn: 'Dynamic Blur Depth Slider',
    summaryZh: '在锐利几何艺术背景上实时调节 0px–32px 光学高斯模糊深度，并配合 WebGL2 折射滑块实时读数。',
    summaryEn: 'Refractive scrubber varying optical blur depth (0px–32px) across a crisp geometric artwork in real time with numeric readout.',
    tags: ['液态玻璃', '苹果风', 'WebGL2'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '光学强调色', labelEn: 'Optical Accent', type: 'color', defaultValue: '#0ea5e9' },
      { key: 'refract', labelZh: '折射强度', labelEn: 'Refraction', type: 'range', defaultValue: 0.046, min: 0.015, max: 0.08, step: 0.005 },
      { key: 'dispersion', labelZh: '色散强度', labelEn: 'Dispersion', type: 'range', defaultValue: 0.01, min: 0.002, max: 0.02, step: 0.001 },
    ],
    designNotes: {
      intentZh: '直观量化毛玻璃 backdrop-blur 半径（0px 到 32px）对底层几何细节与色彩扩散的真实影响。',
      intentEn: 'Quantifies how backdrop-blur radii (0px–32px) diffuse underlying geometric contrast and chromatic energy.',
      useCasesZh: ['毛玻璃材质参数面板', '相机景深模拟控件', '设计系统模糊规范'],
      useCasesEn: ['Frosted material parameter panels', 'Camera depth-of-field scrubbers', 'Design system blur token demos'],
      engineeringZh: ['离屏 Canvas 高斯模糊与锐利分屏对比', 'WebGL2 折射胶囊滑块与边界透镜', '支持拖拽与自动呼吸演示'],
      engineeringEn: ['Offscreen Canvas blur vs sharp split comparison', 'WebGL2 refractive scrubber thumb and seam loupe', 'Pointer drag handoff with autonomous breathing'],
    },
    html: `<canvas class="gl-canvas" id="gl"></canvas>`,
    css: `
      .gl-canvas {
        width: 100%;
        height: 100%;
        display: block;
        cursor: ew-resize;
        touch-action: none;
      }
    `,
    js: `
      const canvas = document.getElementById('gl');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(stage, 2400);

      const blurSpring = new FORMA.Spring(14, { stiffness: 200, damping: 24 });
      let dims = surface.resize();
      let dragging = false;

      function getLayout(w, h) {
        const padX = Math.max(32, w * 0.08);
        const cardW = w - padX * 2;
        const cardH = Math.min(h * 0.56, 186);
        const cardY = Math.max(20, h * 0.09);
        const trackY = cardY + cardH + Math.min(48, h * 0.16);
        return { padX, cardW, cardH, cardY, trackY };
      }

      function drawArtwork(ctx, x, y, w, h, dark, accent) {
        const bg = ctx.createLinearGradient(x, y, x + w, y + h);
        if (dark) {
          bg.addColorStop(0, '#0f172a');
          bg.addColorStop(0.5, '#1e1b4b');
          bg.addColorStop(1, '#0c4a6e');
        } else {
          bg.addColorStop(0, '#e0f2fe');
          bg.addColorStop(0.5, '#ede9fe');
          bg.addColorStop(1, '#fce7f3');
        }
        ctx.fillStyle = bg;
        ctx.fillRect(x, y, w, h);

        // Bold crisp geometric circles & diagonal ribbons
        ctx.fillStyle = '#ff3b30';
        ctx.beginPath();
        ctx.arc(x + w * 0.24, y + h * 0.52, h * 0.34, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = accent;
        ctx.beginPath();
        ctx.arc(x + w * 0.54, y + h * 0.44, h * 0.38, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#ff9500';
        ctx.beginPath();
        ctx.arc(x + w * 0.78, y + h * 0.62, h * 0.28, 0, Math.PI * 2);
        ctx.fill();

        // Sharp geometric stripes for blur legibility
        ctx.fillStyle = dark ? 'rgba(255,255,255,0.9)' : 'rgba(17,17,17,0.88)';
        for (let i = 0; i < 6; i++) {
          ctx.fillRect(x + w * 0.12 + i * 16, y + h * 0.16, 6, h * 0.22);
        }

        ctx.fillStyle = '#ffffff';
        ctx.font = '800 26px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('OPTICAL BLUR', x + w * 0.52, y + h * 0.54);
      }

      function setFromClientX(clientX) {
        const rect = canvas.getBoundingClientRect();
        const px = clientX - rect.left;
        const lay = getLayout(dims.width, dims.height);
        const norm = FORMA.clamp((px - lay.padX) / lay.cardW, 0, 1);
        blurSpring.set(norm * 32);
      }

      canvas.addEventListener('pointerdown', (e) => {
        dragging = true;
        canvas.setPointerCapture(e.pointerId);
        idle.markInput();
        setFromClientX(e.clientX);
      });
      canvas.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        idle.markInput();
        setFromClientX(e.clientX);
      });
      function endDrag() { dragging = false; }
      canvas.addEventListener('pointerup', endDrag);
      canvas.addEventListener('pointercancel', endDrag);

      const ro = new ResizeObserver(() => { dims = surface.resize(); });
      ro.observe(canvas);

      FORMA.createLoop(({ dt, elapsed }) => {
        const w = dims.width, h = dims.height;
        const lay = getLayout(w, h);
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#0ea5e9');

        if (idle.idle) {
          const wave = 0.5 + 0.5 * Math.sin(elapsed * 0.9 - 0.3);
          blurSpring.set(2 + wave * 26);
        }

        const blurPx = FORMA.clamp(blurSpring.step(dt), 0, 32);
        const norm = blurPx / 32;
        const thumbX = lay.padX + norm * lay.cardW;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#06070c' : '#f4f6fa';
          ctx.fillRect(0, 0, bw, bh);

          // Rounded preview frame
          ctx.save();
          ctx.beginPath();
          ctx.roundRect(lay.padX, lay.cardY, lay.cardW, lay.cardH, 22);
          ctx.clip();

          // Left half crisp sharp reference
          const splitX = lay.padX + lay.cardW * 0.34;
          drawArtwork(ctx, lay.padX, lay.cardY, lay.cardW, lay.cardH, dark, accent);

          // Right 66% dynamically blurred frosted pane
          ctx.save();
          ctx.beginPath();
          ctx.rect(splitX, lay.cardY, lay.padX + lay.cardW - splitX, lay.cardH);
          ctx.clip();
          ctx.filter = 'blur(' + blurPx.toFixed(1) + 'px)';
          drawArtwork(ctx, lay.padX, lay.cardY, lay.cardW, lay.cardH, dark, accent);
          ctx.filter = 'none';
          ctx.fillStyle = dark ? 'rgba(15,18,28,0.22)' : 'rgba(255,255,255,0.24)';
          ctx.fillRect(splitX, lay.cardY, lay.padX + lay.cardW - splitX, lay.cardH);
          ctx.restore();

          // Crisp divider line
          ctx.strokeStyle = 'rgba(255,255,255,0.85)';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(splitX, lay.cardY);
          ctx.lineTo(splitX, lay.cardY + lay.cardH);
          ctx.stroke();

          // Corner labels
          ctx.fillStyle = 'rgba(0,0,0,0.46)';
          ctx.beginPath();
          ctx.roundRect(lay.padX + 12, lay.cardY + 12, 62, 22, 11);
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.font = '600 10px "SF Mono", ui-monospace, monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('0px RAW', lay.padX + 43, lay.cardY + 23);

          ctx.fillStyle = 'rgba(0,0,0,0.52)';
          ctx.beginPath();
          ctx.roundRect(lay.padX + lay.cardW - 92, lay.cardY + 12, 80, 22, 11);
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.fillText(blurPx.toFixed(1) + 'px BLUR', lay.padX + lay.cardW - 52, lay.cardY + 23);
          ctx.restore();

          // Frame outline
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.16)' : 'rgba(15,23,42,0.1)';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.roundRect(lay.padX, lay.cardY, lay.cardW, lay.cardH, 22);
          ctx.stroke();

          // Scrubber track
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.11)' : 'rgba(15,23,42,0.09)';
          ctx.beginPath();
          ctx.roundRect(lay.padX, lay.trackY - 4, lay.cardW, 8, 4);
          ctx.fill();

          const grad = ctx.createLinearGradient(lay.padX, lay.trackY, thumbX, lay.trackY);
          grad.addColorStop(0, accent + '55');
          grad.addColorStop(1, accent);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.roundRect(lay.padX, lay.trackY - 4, Math.max(8, thumbX - lay.padX), 8, 4);
          ctx.fill();

          // Ruler ticks
          const stopsPx = [0, 8, 16, 24, 32];
          for (let i = 0; i < stopsPx.length; i++) {
            const tx = lay.padX + (stopsPx[i] / 32) * lay.cardW;
            ctx.fillStyle = dark ? 'rgba(255,255,255,0.45)' : 'rgba(17,17,17,0.45)';
            ctx.font = '600 10px "SF Mono", ui-monospace, monospace';
            ctx.textAlign = 'center';
            ctx.fillText(stopsPx[i] + 'px', tx, lay.trackY + 26);
          }

          ctx.fillStyle = dark ? '#ffffff' : '#111111';
          ctx.font = '700 11px "SF Mono", ui-monospace, monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(Math.round(blurPx) + 'px', thumbX, lay.trackY);
        });

        const splitX = lay.padX + lay.cardW * 0.34;
        surface.render([
          { x: thumbX, y: lay.trackY, w: 62, h: 32, r: 16 },
          { x: splitX, y: lay.cardY + lay.cardH * 0.5, w: 26, h: 64, r: 13 },
        ], {
          time: elapsed,
          dark,
          smoothK: 0.015,
          refract: Number(FORMA.params.refract ?? 0.046),
          dispersion: Number(FORMA.params.dispersion ?? 0.01),
          tintAlpha: dark ? 0.14 : 0.18,
          accent,
        });
      });
    `,
  },

  // 32. apple-glass-bezier-editor
  {
    slug: 'apple-glass-bezier-editor',
    section: 'apple',
    group: 'apple-design',
    titleZh: 'iOS 液态玻璃贝塞尔曲线编辑器',
    titleEn: 'Bezier Curve Editor',
    summaryZh: '双柄可拖拽玻璃控制点贝塞尔曲线编辑器，附带实时竞速动效轨迹点与 cubic-bezier(...) 代码读数。',
    summaryEn: 'Two draggable glass control handles shaping a cubic-bezier easing curve with a live racing motion dot and live cubic-bezier(...) readout.',
    tags: ['液态玻璃', '苹果风'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: false,
    params: [
      { key: 'accent', labelZh: '曲线强调色', labelEn: 'Curve Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'duration', labelZh: '竞速周期', labelEn: 'Cycle Duration', type: 'range', defaultValue: 1.35, min: 0.6, max: 2.4, step: 0.05, unit: 's' },
      { key: 'showGhost', labelZh: '线性参考点', labelEn: 'Linear Ghost', type: 'toggle', defaultValue: true },
    ],
    designNotes: {
      intentZh: '以极简 Apple 质感可视化 CSS cubic-bezier 缓动函数，让设计师直接感知控制柄斜率与速度变化。',
      intentEn: 'Visualizes CSS cubic-bezier easing curves with Apple-grade clarity, connecting tangent slopes directly to real-time motion.',
      useCasesZh: ['动效系统调参工具', '浏览器 DevTools 曲线编辑器', '交互规范文档'],
      useCasesEn: ['Motion token authoring tools', 'DevTools easing editors', 'Interaction specification docs'],
      engineeringZh: ['牛顿迭代法求解精确 cubic-bezier(x) 对应 y 值', '支持超出 [0,1] 过冲弹性区间', '预设快捷键与平滑插值过渡'],
      engineeringEn: ['Newton-Raphson solver for exact cubic-bezier(x) evaluation', 'Supports overshoot curves beyond [0,1]', 'Preset chips with spring-interpolated handle transitions'],
    },
    html: `
      <div class="bez-card" id="bezCard">
        <div class="bez-plot-wrap" id="plotWrap">
          <svg class="bez-svg" viewBox="0 0 200 200" id="bezSvg">
            <defs>
              <linearGradient id="curveGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.7" />
                <stop offset="100%" stop-color="var(--accent)" />
              </linearGradient>
            </defs>
            <g class="grid-lines">
              <line x1="25" y1="25" x2="175" y2="25" />
              <line x1="25" y1="62.5" x2="175" y2="62.5" />
              <line x1="25" y1="100" x2="175" y2="100" />
              <line x1="25" y1="137.5" x2="175" y2="137.5" />
              <line x1="25" y1="175" x2="175" y2="175" />
              <line x1="25" y1="25" x2="25" y2="175" />
              <line x1="62.5" y1="25" x2="62.5" y2="175" />
              <line x1="100" y1="25" x2="100" y2="175" />
              <line x1="137.5" y1="25" x2="137.5" y2="175" />
              <line x1="175" y1="25" x2="175" y2="175" />
              <line class="diag" x1="25" y1="175" x2="175" y2="25" />
            </g>
            <line id="arm1" class="arm" x1="25" y1="175" x2="60" y2="40" />
            <line id="arm2" class="arm" x1="175" y1="25" x2="110" y2="25" />
            <path id="curvePath" class="curve" d="M 25 175 C 60 40, 110 25, 175 25" />
            <circle cx="25" cy="175" r="4" class="anchor" />
            <circle cx="175" cy="25" r="4" class="anchor" />
            <circle id="curveDot" cx="25" cy="175" r="4.5" class="curve-dot" />
          </svg>
          <button class="handle" id="h1" aria-label="Control Point 1"></button>
          <button class="handle" id="h2" aria-label="Control Point 2"></button>
        </div>

        <div class="bez-side">
          <div class="bez-head">
            <span class="bez-tag">EASING CURVE</span>
            <span class="bez-pill mono" id="presetLabel">iOS Spring</span>
          </div>

          <div class="race-box">
            <div class="race-row">
              <span class="race-lbl">Curve</span>
              <div class="race-track">
                <div class="race-fill" id="raceFill"></div>
                <div class="race-dot primary" id="raceDot"></div>
              </div>
            </div>
            <div class="race-row" id="ghostRow">
              <span class="race-lbl">Linear</span>
              <div class="race-track">
                <div class="race-dot ghost" id="ghostDot"></div>
              </div>
            </div>
          </div>

          <div class="presets">
            <button class="chip active" data-p="0">iOS</button>
            <button class="chip" data-p="1">Snappy</button>
            <button class="chip" data-p="2">Overshoot</button>
          </div>

          <div class="code-readout mono" id="readout">cubic-bezier(0.22, 1.00, 0.36, 1.00)</div>
        </div>
      </div>
    `,
    css: `
      .bez-card {
        width: min(470px, 92vw);
        padding: 16px;
        border-radius: 26px;
        background: var(--glass-bg);
        backdrop-filter: blur(24px) saturate(180%);
        -webkit-backdrop-filter: blur(24px) saturate(180%);
        border: 1px solid var(--glass-border);
        box-shadow: 0 20px 44px rgba(0, 0, 0, 0.08), inset 0 1px 0 rgba(255,255,255,0.65);
        display: grid;
        grid-template-columns: 186px 1fr;
        gap: 16px;
        align-items: center;
      }
      [data-theme="dark"] .bez-card {
        box-shadow: 0 24px 52px rgba(0, 0, 0, 0.52), inset 0 1px 0 rgba(255,255,255,0.14);
      }
      .bez-plot-wrap {
        position: relative;
        width: 186px;
        height: 186px;
        border-radius: 18px;
        background: var(--card-surface);
        border: 1px solid var(--line);
        touch-action: none;
      }
      .bez-svg {
        width: 100%;
        height: 100%;
        display: block;
      }
      .grid-lines line {
        stroke: var(--line);
        stroke-width: 1;
      }
      .grid-lines .diag {
        stroke-dasharray: 3 4;
        stroke: var(--line-strong);
      }
      .arm {
        stroke: var(--accent);
        stroke-width: 1.5;
        stroke-opacity: 0.45;
      }
      .curve {
        fill: none;
        stroke: url(#curveGrad);
        stroke-width: 3;
        stroke-linecap: round;
      }
      .anchor {
        fill: var(--card-bg);
        stroke: var(--ink-2);
        stroke-width: 2;
      }
      .curve-dot {
        fill: var(--accent);
        filter: drop-shadow(0 0 6px var(--accent));
      }
      .handle {
        position: absolute;
        width: 22px;
        height: 22px;
        margin: -11px 0 0 -11px;
        border-radius: 50%;
        border: 1.5px solid rgba(255,255,255,0.92);
        background: radial-gradient(circle at 32% 30%, rgba(255,255,255,0.95), rgba(255,255,255,0.28) 65%, rgba(0,0,0,0.08));
        box-shadow: 0 4px 12px rgba(0,0,0,0.18), 0 0 0 2px var(--accent);
        cursor: grab;
        padding: 0;
        transition: transform 140ms ease;
      }
      .handle:active { cursor: grabbing; transform: scale(1.16); }
      .bez-side {
        display: flex;
        flex-direction: column;
        gap: 11px;
        min-width: 0;
      }
      .bez-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .bez-tag {
        font-size: 10px;
        font-weight: 700;
        letter-spacing: 0.08em;
        color: var(--ink-3);
      }
      .bez-pill {
        font-size: 10.5px;
        font-weight: 600;
        padding: 3px 8px;
        border-radius: 99px;
        background: var(--card-surface);
        color: var(--accent);
        border: 1px solid var(--line);
      }
      .race-box {
        display: flex;
        flex-direction: column;
        gap: 8px;
        padding: 10px 12px;
        border-radius: 14px;
        background: var(--card-surface);
        border: 1px solid var(--line);
      }
      .race-row {
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .race-lbl {
        font-size: 10px;
        font-weight: 600;
        color: var(--ink-3);
        width: 36px;
        flex-shrink: 0;
      }
      .race-track {
        position: relative;
        flex: 1;
        height: 8px;
        border-radius: 99px;
        background: var(--line);
      }
      .race-fill {
        position: absolute;
        left: 0;
        top: 0;
        bottom: 0;
        border-radius: 99px;
        background: var(--accent);
        opacity: 0.28;
      }
      .race-dot {
        position: absolute;
        top: 50%;
        width: 14px;
        height: 14px;
        margin: -7px 0 0 -7px;
        border-radius: 50%;
      }
      .race-dot.primary {
        background: var(--accent);
        box-shadow: 0 2px 10px var(--accent);
      }
      .race-dot.ghost {
        width: 10px;
        height: 10px;
        margin: -5px 0 0 -5px;
        background: var(--ink-3);
        opacity: 0.7;
      }
      .presets {
        display: flex;
        gap: 6px;
      }
      .chip {
        flex: 1;
        border: 1px solid var(--line);
        background: var(--card-surface);
        color: var(--ink-2);
        border-radius: 10px;
        padding: 5px 6px;
        font-size: 11px;
        font-weight: 600;
        cursor: pointer;
        transition: all 160ms ease;
      }
      .chip.active {
        background: var(--accent);
        color: #ffffff;
        border-color: transparent;
      }
      .code-readout {
        font-size: 10.5px;
        font-weight: 600;
        color: var(--ink);
        background: var(--card-surface);
        border: 1px solid var(--line);
        border-radius: 10px;
        padding: 7px 9px;
        text-align: center;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
    `,
    js: `
      const plotWrap = document.getElementById('plotWrap');
      const h1 = document.getElementById('h1');
      const h2 = document.getElementById('h2');
      const arm1 = document.getElementById('arm1');
      const arm2 = document.getElementById('arm2');
      const curvePath = document.getElementById('curvePath');
      const curveDot = document.getElementById('curveDot');
      const raceDot = document.getElementById('raceDot');
      const raceFill = document.getElementById('raceFill');
      const ghostDot = document.getElementById('ghostDot');
      const ghostRow = document.getElementById('ghostRow');
      const readout = document.getElementById('readout');
      const presetLabel = document.getElementById('presetLabel');
      const chips = Array.from(stage.querySelectorAll('.chip'));

      const idle = FORMA.createIdleController(stage, 2600);

      const presets = [
        { name: 'iOS Spring', p: [0.22, 1.0, 0.36, 1.0] },
        { name: 'Snappy', p: [0.16, 0.84, 0.44, 1.0] },
        { name: 'Overshoot', p: [0.34, 1.38, 0.64, 1.0] },
      ];

      const x1s = new FORMA.Spring(0.22, { stiffness: 210, damping: 22 });
      const y1s = new FORMA.Spring(1.0, { stiffness: 210, damping: 22 });
      const x2s = new FORMA.Spring(0.36, { stiffness: 210, damping: 22 });
      const y2s = new FORMA.Spring(1.0, { stiffness: 210, damping: 22 });

      let activeDrag = 0;
      let lastIdlePreset = 0;

      function sampleCubic(a, b, t) {
        const inv = 1 - t;
        return 3 * inv * inv * t * a + 3 * inv * t * t * b + t * t * t;
      }

      function solveBezierY(x, cx1, cy1, cx2, cy2) {
        let lo = 0, hi = 1, t = x;
        for (let i = 0; i < 12; i++) {
          const sx = sampleCubic(cx1, cx2, t);
          if (Math.abs(sx - x) < 0.0005) break;
          if (sx < x) lo = t; else hi = t;
          t = (lo + hi) * 0.5;
        }
        return sampleCubic(cy1, cy2, t);
      }

      function applyPreset(idx) {
        const pr = presets[idx];
        x1s.set(pr.p[0]); y1s.set(pr.p[1]);
        x2s.set(pr.p[2]); y2s.set(pr.p[3]);
        presetLabel.textContent = pr.name;
        chips.forEach((c, i) => c.classList.toggle('active', i === idx));
      }

      chips.forEach((c) => {
        c.addEventListener('click', () => {
          idle.markInput();
          applyPreset(Number(c.dataset.p));
        });
      });

      function bindHandle(el, idx) {
        el.addEventListener('pointerdown', (e) => {
          e.stopPropagation();
          activeDrag = idx;
          el.setPointerCapture(e.pointerId);
          idle.markInput();
          presetLabel.textContent = 'Custom';
          chips.forEach((c) => c.classList.remove('active'));
        });
      }
      bindHandle(h1, 1);
      bindHandle(h2, 2);

      window.addEventListener('pointermove', (e) => {
        if (!activeDrag) return;
        idle.markInput();
        const rect = plotWrap.getBoundingClientRect();
        const pad = rect.width * 0.125;
        const inner = rect.width * 0.75;
        const nx = FORMA.clamp((e.clientX - rect.left - pad) / inner, 0, 1);
        const ny = FORMA.clamp(1 - (e.clientY - rect.top - pad) / inner, -0.35, 1.45);
        if (activeDrag === 1) {
          x1s.set(nx); y1s.set(ny);
        } else {
          x2s.set(nx); y2s.set(ny);
        }
      });

      window.addEventListener('pointerup', () => { activeDrag = 0; });

      function syncVisibility() {
        ghostRow.style.display = FORMA.params.showGhost === false ? 'none' : 'flex';
      }
      syncVisibility();
      FORMA.onUpdate(syncVisibility);

      FORMA.createLoop(({ dt, elapsed }) => {
        const safeElapsed = Math.max(0, elapsed);
        if (idle.idle) {
          const idx = Math.floor(safeElapsed / 3.4) % presets.length;
          if (idx !== lastIdlePreset) {
            lastIdlePreset = idx;
            applyPreset(idx);
          }
        }

        const cx1 = x1s.step(dt);
        const cy1 = y1s.step(dt);
        const cx2 = x2s.step(dt);
        const cy2 = y2s.step(dt);

        const sx1 = 25 + cx1 * 150;
        const sy1 = 175 - cy1 * 150;
        const sx2 = 25 + cx2 * 150;
        const sy2 = 175 - cy2 * 150;

        arm1.setAttribute('x2', sx1.toFixed(1));
        arm1.setAttribute('y2', sy1.toFixed(1));
        arm2.setAttribute('x2', sx2.toFixed(1));
        arm2.setAttribute('y2', sy2.toFixed(1));
        curvePath.setAttribute('d', 'M 25 175 C ' + sx1.toFixed(1) + ' ' + sy1.toFixed(1) + ', ' + sx2.toFixed(1) + ' ' + sy2.toFixed(1) + ', 175 25');

        h1.style.left = (sx1 / 2) + '%';
        h1.style.top = (sy1 / 2) + '%';
        h2.style.left = (sx2 / 2) + '%';
        h2.style.top = (sy2 / 2) + '%';

        const dur = Number(FORMA.params.duration ?? 1.35);
        const pause = 0.35;
        const cycle = dur + pause;
        const phase = (safeElapsed % cycle) / dur;
        const lin = FORMA.clamp(phase, 0, 1);
        const eased = solveBezierY(lin, cx1, cy1, cx2, cy2);

        const dotX = 25 + lin * 150;
        const dotY = 175 - eased * 150;
        curveDot.setAttribute('cx', dotX.toFixed(1));
        curveDot.setAttribute('cy', dotY.toFixed(1));

        const pct = FORMA.clamp(eased * 100, -10, 110);
        raceDot.style.left = FORMA.clamp(eased, 0, 1) * 100 + '%';
        raceFill.style.width = FORMA.clamp(pct, 0, 100) + '%';
        ghostDot.style.left = (lin * 100) + '%';

        readout.textContent = 'cubic-bezier(' + cx1.toFixed(2) + ', ' + cy1.toFixed(2) + ', ' + cx2.toFixed(2) + ', ' + cy2.toFixed(2) + ')';
      });
    `,
  },

  // 33. apple-glass-photo-split-prism
  {
    slug: 'apple-glass-photo-split-prism',
    section: 'apple',
    group: 'apple-design',
    titleZh: '液态玻璃实景分屏棱镜',
    titleEn: 'Photo Split Prism Compare',
    summaryZh: '纵向 WebGL2 物理折射玻璃棱镜，在日间建筑光影与暗夜 HDR 双实景间顺滑滑动，伴随精致边缘色散。',
    summaryEn: 'Vertical refractive WebGL2 glass prism divider sliding across two procedural architectural scenes with chromatic edge dispersion.',
    tags: ['液态玻璃', '苹果风', 'WebGL2', '光学透镜'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '棱镜色散光', labelEn: 'Prism Accent', type: 'color', defaultValue: '#38bdf8' },
      { key: 'refract', labelZh: '折射强度', labelEn: 'Refraction', type: 'range', defaultValue: 0.058, min: 0.02, max: 0.085, step: 0.005 },
      { key: 'dispersion', labelZh: '棱镜色散', labelEn: 'Dispersion', type: 'range', defaultValue: 0.015, min: 0.003, max: 0.024, step: 0.001 },
    ],
    designNotes: {
      intentZh: '用物理折射棱镜取代生硬的 1px 分割线，让 Before/After 图像对比拥有 Apple 光学镜头般的纵深感。',
      intentEn: 'Replaces flat 1px split lines with a physically refracting prism bar, giving Before/After comparisons authentic optical depth.',
      useCasesZh: ['影像调色前后对比', '白天/暗夜模式建筑预览', 'AI 图像增强分屏对比'],
      useCasesEn: ['Photo grading before/after sliders', 'Day vs night architectural renders', 'Image enhancement split views'],
      engineeringZh: ['双程序化建筑实景离屏精确对齐渲染', 'WebGL2 竖直棱镜胶囊与中央握柄融合 SDF', '强边缘 RGB 色散凸显光学折射'],
      engineeringEn: ['Pixel-aligned dual procedural architectural scenes', 'Fused vertical prism bar and center grip SDF', 'Heightened RGB edge dispersion along the prism bevel'],
    },
    html: `<canvas class="gl-canvas" id="gl"></canvas>`,
    css: `
      .gl-canvas {
        width: 100%;
        height: 100%;
        display: block;
        cursor: ew-resize;
        touch-action: none;
      }
    `,
    js: `
      const canvas = document.getElementById('gl');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(stage, 2400);

      const splitSpring = new FORMA.Spring(0.5, { stiffness: 190, damping: 24 });
      const gripScale = new FORMA.Spring(1, { stiffness: 300, damping: 22 });
      let dims = surface.resize();
      let dragging = false;

      function drawArchitectureScene(ctx, w, h, night) {
        // Sky gradient
        const sky = ctx.createLinearGradient(0, 0, 0, h * 0.72);
        if (night) {
          sky.addColorStop(0, '#070b1e');
          sky.addColorStop(0.55, '#131f42');
          sky.addColorStop(1, '#1e3a5f');
        } else {
          sky.addColorStop(0, '#38bdf8');
          sky.addColorStop(0.52, '#bae6fd');
          sky.addColorStop(1, '#fde68a');
        }
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, w, h);

        // Sun or Moon + stars
        if (night) {
          ctx.fillStyle = 'rgba(255,255,255,0.75)';
          const stars = [[0.14,0.16],[0.26,0.11],[0.38,0.22],[0.62,0.14],[0.77,0.19],[0.86,0.12],[0.91,0.28],[0.52,0.1]];
          for (let i = 0; i < stars.length; i++) {
            ctx.beginPath();
            ctx.arc(w * stars[i][0], h * stars[i][1], (i % 2 === 0 ? 1.5 : 1.0), 0, Math.PI * 2);
            ctx.fill();
          }
          // Crescent moon
          ctx.fillStyle = '#e0f2fe';
          ctx.beginPath();
          ctx.arc(w * 0.74, h * 0.22, 18, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#101a38';
          ctx.beginPath();
          ctx.arc(w * 0.74 + 7, h * 0.22 - 4, 16, 0, Math.PI * 2);
          ctx.fill();
        } else {
          const sun = ctx.createRadialGradient(w * 0.74, h * 0.24, 4, w * 0.74, h * 0.24, 72);
          sun.addColorStop(0, '#fffbeb');
          sun.addColorStop(0.3, 'rgba(253,224,71,0.75)');
          sun.addColorStop(1, 'rgba(253,224,71,0)');
          ctx.fillStyle = sun;
          ctx.beginPath();
          ctx.arc(w * 0.74, h * 0.24, 72, 0, Math.PI * 2);
          ctx.fill();
        }

        // Distant mountain ridge
        ctx.fillStyle = night ? '#0e172a' : '#7dd3fc';
        ctx.beginPath();
        ctx.moveTo(0, h * 0.68);
        ctx.lineTo(w * 0.22, h * 0.48);
        ctx.lineTo(w * 0.45, h * 0.6);
        ctx.lineTo(w * 0.72, h * 0.44);
        ctx.lineTo(w, h * 0.58);
        ctx.lineTo(w, h);
        ctx.lineTo(0, h);
        ctx.closePath();
        ctx.fill();

        // Modernist Apple-style glass pavilion
        const pLeft = w * 0.16;
        const pW = w * 0.68;
        const pTop = h * 0.42;
        const pH = h * 0.34;

        // Cantilevered roof slab
        ctx.fillStyle = night ? '#1e293b' : '#ffffff';
        ctx.fillRect(pLeft - 14, pTop, pW + 28, 12);

        // Glass facade interior
        const facade = ctx.createLinearGradient(pLeft, pTop + 12, pLeft, pTop + pH);
        if (night) {
          facade.addColorStop(0, '#f59e0b');
          facade.addColorStop(0.45, '#b45309');
          facade.addColorStop(1, '#1e293b');
        } else {
          facade.addColorStop(0, 'rgba(255,255,255,0.68)');
          facade.addColorStop(1, 'rgba(186,230,253,0.48)');
        }
        ctx.fillStyle = facade;
        ctx.fillRect(pLeft, pTop + 12, pW, pH - 12);

        // Architectural mullions & columns
        ctx.fillStyle = night ? '#0f172a' : '#cbd5e1';
        const bays = 6;
        for (let i = 0; i <= bays; i++) {
          const mx = pLeft + (pW * i) / bays;
          ctx.fillRect(mx - 2.5, pTop + 12, 5, pH - 12);
        }

        // Reflective water pool foreground
        const waterY = pTop + pH;
        const water = ctx.createLinearGradient(0, waterY, 0, h);
        if (night) {
          water.addColorStop(0, '#0f172a');
          water.addColorStop(1, '#020617');
        } else {
          water.addColorStop(0, '#38bdf8');
          water.addColorStop(1, '#0369a1');
        }
        ctx.fillStyle = water;
        ctx.fillRect(0, waterY, w, h - waterY);

        // Water reflection stripes
        ctx.fillStyle = night ? 'rgba(245,158,11,0.28)' : 'rgba(255,255,255,0.34)';
        for (let r = 0; r < 5; r++) {
          const ry = waterY + 8 + r * 12;
          ctx.fillRect(pLeft + r * 10, ry, pW - r * 20, 3);
        }
      }

      function setFromClientX(clientX) {
        const rect = canvas.getBoundingClientRect();
        const norm = FORMA.clamp((clientX - rect.left) / dims.width, 0.12, 0.88);
        splitSpring.set(norm);
      }

      canvas.addEventListener('pointerdown', (e) => {
        dragging = true;
        canvas.setPointerCapture(e.pointerId);
        gripScale.set(1.16);
        idle.markInput();
        setFromClientX(e.clientX);
      });
      canvas.addEventListener('pointermove', (e) => {
        if (dragging) {
          idle.markInput();
          setFromClientX(e.clientX);
        } else if (e.pointerType === 'mouse') {
          idle.markInput();
          setFromClientX(e.clientX);
        }
      });
      function endDrag() {
        dragging = false;
        gripScale.set(1);
      }
      canvas.addEventListener('pointerup', endDrag);
      canvas.addEventListener('pointercancel', endDrag);

      const ro = new ResizeObserver(() => { dims = surface.resize(); });
      ro.observe(canvas);

      FORMA.createLoop(({ dt, elapsed }) => {
        const w = dims.width, h = dims.height;
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#38bdf8');

        if (idle.idle) {
          splitSpring.set(0.5 + Math.sin(elapsed * 0.78) * 0.31);
        }

        const split = splitSpring.step(dt);
        const gs = gripScale.step(dt);
        const splitX = split * w;

        surface.bakeBackground((ctx, bw, bh) => {
          // Left: Daylight architectural scene
          ctx.save();
          ctx.beginPath();
          ctx.rect(0, 0, splitX, bh);
          ctx.clip();
          drawArchitectureScene(ctx, bw, bh, false);
          ctx.restore();

          // Right: Night HDR architectural scene
          ctx.save();
          ctx.beginPath();
          ctx.rect(splitX, 0, bw - splitX, bh);
          ctx.clip();
          drawArchitectureScene(ctx, bw, bh, true);
          ctx.restore();

          // Crisp badges on top corners
          ctx.fillStyle = 'rgba(255,255,255,0.78)';
          ctx.beginPath();
          ctx.roundRect(14, 14, 108, 24, 12);
          ctx.fill();
          ctx.fillStyle = '#0f172a';
          ctx.font = '700 10px "SF Mono", ui-monospace, monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('DAYLIGHT · RAW', 68, 26);

          ctx.fillStyle = 'rgba(15,23,42,0.78)';
          ctx.beginPath();
          ctx.roundRect(bw - 122, 14, 108, 24, 12);
          ctx.fill();
          ctx.fillStyle = '#f8fafc';
          ctx.fillText('NIGHT · HDR', bw - 68, 26);

          // Fine center chevron glyph over prism
          ctx.strokeStyle = 'rgba(255,255,255,0.92)';
          ctx.lineWidth = 1.8;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.beginPath();
          ctx.moveTo(splitX - 6, bh * 0.5 - 4);
          ctx.lineTo(splitX - 10, bh * 0.5);
          ctx.lineTo(splitX - 6, bh * 0.5 + 4);
          ctx.moveTo(splitX + 6, bh * 0.5 - 4);
          ctx.lineTo(splitX + 10, bh * 0.5);
          ctx.lineTo(splitX + 6, bh * 0.5 + 4);
          ctx.stroke();
        });

        surface.render([
          { x: splitX, y: h * 0.5, w: 24, h: h * 0.88, r: 12 },
          { x: splitX, y: h * 0.5, r: 22 * gs, circle: true },
        ], {
          time: elapsed,
          dark,
          smoothK: 0.028,
          refract: Number(FORMA.params.refract ?? 0.058),
          dispersion: Number(FORMA.params.dispersion ?? 0.015),
          tintAlpha: 0.11,
          accent,
        });
      });
    `,
  },

  // 34. apple-glass-spectrum-loupe
  {
    slug: 'apple-glass-spectrum-loupe',
    section: 'apple',
    group: 'apple-design',
    titleZh: '苹果液态玻璃光谱放大取色镜',
    titleEn: 'Spectrum Magnifier Eyedropper',
    summaryZh: '可拖拽球形 WebGL2 光学取色放大镜，在连续全光谱场中实时放大十字准星并输出精确 HEX 色值。',
    summaryEn: 'Draggable spherical WebGL2 glass loupe sampling colors across a continuous spectrum field with a magnified crosshair reticle and live HEX badge.',
    tags: ['液态玻璃', '苹果风', 'WebGL2', '光学放大镜'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '光学光晕色', labelEn: 'Halo Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'refract', labelZh: '凸镜放大率', labelEn: 'Magnification', type: 'range', defaultValue: 0.064, min: 0.025, max: 0.09, step: 0.005 },
      { key: 'dispersion', labelZh: '边缘色散', labelEn: 'Dispersion', type: 'range', defaultValue: 0.011, min: 0.002, max: 0.02, step: 0.001 },
    ],
    designNotes: {
      intentZh: '复刻 iOS 系统取色器（UIColorPicker）放大镜体验，通过真实球面 SDF 折射强化像素级取色反馈。',
      intentEn: 'Reimagines the iOS system eyedropper loupe with spherical WebGL2 SDF magnification for tactile color sampling.',
      useCasesZh: ['设计工具取色面板', '主题配色选择器', '智能灯光色彩控制'],
      useCasesEn: ['Design tool eyedroppers', 'Theme palette pickers', 'Smart lighting color wheels'],
      engineeringZh: ['解析 HSL-to-RGB 精确同步采样与渲染光谱', '微距网格点阵列突出凸镜光学弯曲效果', '实时 HEX / RGB 遥测胶囊'],
      engineeringEn: ['Analytical HSL-to-RGB sync between painted field and sampled HEX', 'Micro-dot lattice highlighting convex glass curvature', 'Live HEX and RGB telemetry pill'],
    },
    html: `<canvas class="gl-canvas" id="gl"></canvas>`,
    css: `
      .gl-canvas {
        width: 100%;
        height: 100%;
        display: block;
        cursor: none;
        touch-action: none;
      }
    `,
    js: `
      const canvas = document.getElementById('gl');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(stage, 2400);

      const lx = new FORMA.Spring(0.55, { stiffness: 190, damping: 22 });
      const ly = new FORMA.Spring(0.42, { stiffness: 190, damping: 22 });
      let dims = surface.resize();
      let dragging = false;

      function hslToRgb(h, s, l) {
        const c = (1 - Math.abs(2 * l - 1)) * s;
        const hp = h / 60;
        const x = c * (1 - Math.abs((hp % 2) - 1));
        let r = 0, g = 0, b = 0;
        if (hp < 1) { r = c; g = x; }
        else if (hp < 2) { r = x; g = c; }
        else if (hp < 3) { g = c; b = x; }
        else if (hp < 4) { g = x; b = c; }
        else if (hp < 5) { r = x; b = c; }
        else { r = c; b = x; }
        const m = l - c / 2;
        return [
          Math.round((r + m) * 255),
          Math.round((g + m) * 255),
          Math.round((b + m) * 255)
        ];
      }

      function toHex(rgb) {
        return '#' + rgb.map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase();
      }

      function getField(w, h) {
        const padX = Math.max(24, w * 0.06);
        const top = 18;
        const fw = w - padX * 2;
        const fh = h - 76;
        return { x: padX, y: top, w: fw, h: fh };
      }

      function updateFromPointer(clientX, clientY) {
        const rect = canvas.getBoundingClientRect();
        const f = getField(dims.width, dims.height);
        const nx = FORMA.clamp((clientX - rect.left - f.x) / f.w, 0.04, 0.96);
        const ny = FORMA.clamp((clientY - rect.top - f.y) / f.h, 0.06, 0.94);
        lx.set(nx);
        ly.set(ny);
      }

      canvas.addEventListener('pointerdown', (e) => {
        dragging = true;
        canvas.setPointerCapture(e.pointerId);
        idle.markInput();
        updateFromPointer(e.clientX, e.clientY);
      });
      canvas.addEventListener('pointermove', (e) => {
        if (dragging || e.pointerType === 'mouse') {
          idle.markInput();
          updateFromPointer(e.clientX, e.clientY);
        }
      });
      canvas.addEventListener('pointerup', () => { dragging = false; });

      const ro = new ResizeObserver(() => { dims = surface.resize(); });
      ro.observe(canvas);

      FORMA.createLoop(({ dt, elapsed }) => {
        const w = dims.width, h = dims.height;
        const f = getField(w, h);
        const dark = FORMA.theme === 'dark';

        if (idle.idle) {
          lx.set(0.5 + Math.sin(elapsed * 0.72) * 0.36);
          ly.set(0.48 + Math.sin(elapsed * 1.15 + 0.8) * 0.28);
        }

        const nx = lx.step(dt);
        const ny = ly.step(dt);
        const hue = nx * 360;
        const light = FORMA.lerp(0.84, 0.26, ny);
        const rgb = hslToRgb(hue, 0.92, light);
        const hex = toHex(rgb);

        const px = f.x + nx * f.w;
        const py = f.y + ny * f.h;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#06070c' : '#f4f6fa';
          ctx.fillRect(0, 0, bw, bh);

          // Continuous HSL spectrum field
          ctx.save();
          ctx.beginPath();
          ctx.roundRect(f.x, f.y, f.w, f.h, 22);
          ctx.clip();

          const hueGrad = ctx.createLinearGradient(f.x, 0, f.x + f.w, 0);
          for (let i = 0; i <= 12; i++) {
            hueGrad.addColorStop(i / 12, 'hsl(' + Math.round((i / 12) * 360) + ', 92%, 55%)');
          }
          ctx.fillStyle = hueGrad;
          ctx.fillRect(f.x, f.y, f.w, f.h);

          // Vertical lightness modulation (white highlight top, deep shade bottom)
          const lGrad = ctx.createLinearGradient(0, f.y, 0, f.y + f.h);
          lGrad.addColorStop(0, 'rgba(255,255,255,0.68)');
          lGrad.addColorStop(0.5, 'rgba(255,255,255,0)');
          lGrad.addColorStop(1, 'rgba(0,0,0,0.58)');
          ctx.fillStyle = lGrad;
          ctx.fillRect(f.x, f.y, f.w, f.h);

          // Crisp micro calibration lattice so spherical refraction is unmistakable
          ctx.fillStyle = 'rgba(255,255,255,0.34)';
          const step = 18;
          for (let gx = f.x + step; gx < f.x + f.w; gx += step) {
            for (let gy = f.y + step; gy < f.y + f.h; gy += step) {
              ctx.fillRect(gx - 0.75, gy - 0.75, 1.5, 1.5);
            }
          }

          // Crosshair reticle centered at sampled pixel
          ctx.strokeStyle = 'rgba(255,255,255,0.95)';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(px - 10, py); ctx.lineTo(px - 3, py);
          ctx.moveTo(px + 3, py); ctx.lineTo(px + 10, py);
          ctx.moveTo(px, py - 10); ctx.lineTo(px, py - 3);
          ctx.moveTo(px, py + 3); ctx.lineTo(px, py + 10);
          ctx.stroke();
          ctx.restore();

          // Field border
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.16)' : 'rgba(15,23,42,0.1)';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.roundRect(f.x, f.y, f.w, f.h, 22);
          ctx.stroke();

          // Bottom telemetry pill
          const barW = Math.min(316, f.w);
          const barH = 38;
          const barX = (bw - barW) / 2;
          const barY = f.y + f.h + 10;

          ctx.fillStyle = dark ? 'rgba(24,26,34,0.88)' : 'rgba(255,255,255,0.92)';
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.14)' : 'rgba(15,23,42,0.08)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.roundRect(barX, barY, barW, barH, 19);
          ctx.fill();
          ctx.stroke();

          // Live sampled swatch
          ctx.fillStyle = hex;
          ctx.beginPath();
          ctx.arc(barX + 20, barY + barH / 2, 11, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.15)';
          ctx.lineWidth = 1;
          ctx.stroke();

          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = dark ? '#ffffff' : '#111111';
          ctx.font = '700 13px "SF Mono", ui-monospace, monospace';
          ctx.fillText(hex, barX + 40, barY + barH / 2 + 0.5);

          ctx.fillStyle = dark ? 'rgba(255,255,255,0.52)' : 'rgba(17,17,17,0.52)';
          ctx.font = '500 11px "SF Mono", ui-monospace, monospace';
          ctx.textAlign = 'right';
          ctx.fillText('RGB ' + rgb[0] + ',' + rgb[1] + ',' + rgb[2], barX + barW - 16, barY + barH / 2 + 0.5);
        });

        surface.render([
          { x: px, y: py, r: 42, circle: true },
        ], {
          time: elapsed,
          dark,
          smoothK: 0.02,
          refract: Number(FORMA.params.refract ?? 0.064),
          dispersion: Number(FORMA.params.dispersion ?? 0.011),
          tintAlpha: 0.08,
          accent: hex,
        });
      });
    `,
  },

  // 35. apple-glass-bento-morph
  {
    slug: 'apple-glass-bento-morph',
    section: 'apple',
    group: 'apple-design',
    titleZh: '液态玻璃流体便当盒重排',
    titleEn: 'Bento Fluid Layout Morph',
    summaryZh: '多卡片液态玻璃 Bento 网格，点击或循环切换版式时通过独立弹簧物理平滑重排位置与尺寸。',
    summaryEn: 'Multi-tile frosted glass bento grid smoothly rearranging cell positions and dimensions via damped spring physics.',
    tags: ['液态玻璃', '苹果风'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: false,
    params: [
      { key: 'accent', labelZh: '主强调色', labelEn: 'Accent Color', type: 'color', defaultValue: '#007aff' },
      { key: 'springTension', labelZh: '弹簧刚度', labelEn: 'Spring Stiffness', type: 'range', defaultValue: 230, min: 140, max: 360, step: 10 },
      { key: 'gap', labelZh: '网格间距', labelEn: 'Grid Gap', type: 'range', defaultValue: 10, min: 6, max: 16, step: 1, unit: 'px' },
    ],
    designNotes: {
      intentZh: '以苹果发布会标志性的 Bento 网格为载体，实现无跳变、零布局抖动的 FLIP 弹簧流体形态变换。',
      intentEn: 'Brings Apple keynote-style Bento grids to life with spring-interpolated spatial morphing and zero layout jitter.',
      useCasesZh: ['仪表盘自适应布局切换', '产品特性 Bento 展示墙', '多窗口工作区重排'],
      useCasesEn: ['Adaptive dashboard layout switchers', 'Product feature Bento showcases', 'Multi-pane workspace rearrangements'],
      engineeringZh: ['每个卡片独立 4 维 (x, y, w, h) 弹簧驱动', '纯 GPU translate3d 位移与平滑尺寸插值', '点击卡片或胶囊立即切换 3 套版式'],
      engineeringEn: ['Independent 4-axis (x, y, w, h) springs per tile', 'GPU-composited translate3d positioning', 'Instant 3-layout cycling via pill or tile click'],
    },
    html: `
      <div class="bento-shell">
        <div class="bento-stage" id="bentoStage">
          <div class="tile t0" data-i="0">
            <span class="t-kicker">NEURAL ENGINE</span>
            <strong class="t-val mono">38 TOPS</strong>
            <svg class="spark" viewBox="0 0 120 28"><path d="M2 24 Q24 10 46 16 T90 8 T118 4" fill="none" stroke="var(--accent)" stroke-width="2.4" stroke-linecap="round"/></svg>
          </div>
          <div class="tile t1" data-i="1">
            <span class="t-kicker">THERMAL</span>
            <strong class="t-val mono">34°C</strong>
            <span class="t-sub">Silent Fan</span>
          </div>
          <div class="tile t2" data-i="2">
            <span class="t-kicker">DISPLAY</span>
            <strong class="t-val mono">120 Hz</strong>
            <span class="t-sub">ProMotion</span>
          </div>
          <div class="tile t3" data-i="3">
            <span class="t-kicker">BATTERY</span>
            <strong class="t-val mono">96%</strong>
            <div class="mini-bar"><div class="mini-fill"></div></div>
          </div>
          <div class="tile t4" data-i="4">
            <span class="t-kicker">OPTICS</span>
            <strong class="t-val">Liquid</strong>
            <span class="t-sub">G2 Glass</span>
          </div>
        </div>
        <div class="bento-bar">
          <button class="b-btn active" data-l="0">Editorial</button>
          <button class="b-btn" data-l="1">Hero Top</button>
          <button class="b-btn" data-l="2">Studio Split</button>
        </div>
      </div>
    `,
    css: `
      .bento-shell {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 10px;
        width: min(454px, 92vw);
      }
      .bento-stage {
        position: relative;
        width: 100%;
        height: 238px;
        border-radius: 24px;
      }
      .tile {
        position: absolute;
        left: 0;
        top: 0;
        border-radius: 20px;
        padding: 13px 14px;
        background: var(--glass-bg);
        backdrop-filter: blur(20px) saturate(170%);
        -webkit-backdrop-filter: blur(20px) saturate(170%);
        border: 1px solid var(--glass-border);
        box-shadow: 0 10px 26px rgba(0, 0, 0, 0.06), inset 0 1px 0 rgba(255,255,255,0.7);
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        overflow: hidden;
        cursor: pointer;
        will-change: transform, width, height;
      }
      [data-theme="dark"] .tile {
        box-shadow: 0 14px 30px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255,255,255,0.14);
      }
      .tile.t0 {
        background: linear-gradient(135deg, color-mix(in srgb, var(--accent) 18%, var(--card-bg)), var(--glass-bg));
      }
      .tile:active { filter: brightness(0.97); }
      .t-kicker {
        font-size: 9px;
        font-weight: 700;
        letter-spacing: 0.08em;
        color: var(--ink-3);
      }
      .t-val {
        font-size: 20px;
        font-weight: 700;
        color: var(--ink);
        line-height: 1.1;
      }
      .t-sub {
        font-size: 10.5px;
        font-weight: 500;
        color: var(--ink-2);
      }
      .spark {
        width: 100%;
        height: 26px;
      }
      .mini-bar {
        width: 100%;
        height: 6px;
        border-radius: 99px;
        background: var(--line);
        overflow: hidden;
      }
      .mini-fill {
        width: 92%;
        height: 100%;
        border-radius: 99px;
        background: var(--apple-green);
      }
      .bento-bar {
        display: flex;
        gap: 6px;
        padding: 4px;
        border-radius: 99px;
        background: var(--glass-bg);
        border: 1px solid var(--glass-border);
        box-shadow: 0 6px 18px rgba(0,0,0,0.06);
      }
      .b-btn {
        border: none;
        background: transparent;
        color: var(--ink-2);
        font-size: 11px;
        font-weight: 600;
        padding: 5px 12px;
        border-radius: 99px;
        cursor: pointer;
        transition: all 180ms ease;
      }
      .b-btn.active {
        background: var(--accent);
        color: #ffffff;
      }
    `,
    js: `
      const bentoStage = document.getElementById('bentoStage');
      const tiles = Array.from(bentoStage.querySelectorAll('.tile'));
      const btns = Array.from(stage.querySelectorAll('.b-btn'));
      const idle = FORMA.createIdleController(stage, 2800);

      // 3 normalized Bento layouts [colStart, rowStart, colSpan, rowSpan] on a 6x4 grid
      const layouts = [
        [
          [0, 0, 3, 2], [3, 0, 3, 2],
          [0, 2, 2, 2], [2, 2, 2, 2], [4, 2, 2, 2]
        ],
        [
          [0, 0, 4, 2], [4, 0, 2, 2],
          [0, 2, 2, 2], [2, 2, 4, 2], [4, 0, 2, 2]
        ],
        [
          [0, 0, 2, 4], [2, 0, 2, 2],
          [4, 0, 2, 2], [2, 2, 4, 2], [4, 0, 2, 2]
        ],
      ];
      // Clean non-overlapping 5-tile definitions on 6x4 grid
      layouts[1] = [
        [0, 0, 6, 2],
        [0, 2, 2, 2],
        [2, 2, 2, 2],
        [4, 2, 2, 1],
        [4, 3, 2, 1],
      ];
      layouts[2] = [
        [0, 0, 3, 4],
        [3, 0, 3, 1.5],
        [3, 1.5, 1.5, 2.5],
        [4.5, 1.5, 1.5, 1.25],
        [4.5, 2.75, 1.5, 1.25],
      ];

      let currentLayout = 0;
      let lastIdleLayout = 0;

      const springs = tiles.map(() => ({
        x: new FORMA.Spring(0, { stiffness: 230, damping: 24 }),
        y: new FORMA.Spring(0, { stiffness: 230, damping: 24 }),
        w: new FORMA.Spring(100, { stiffness: 230, damping: 24 }),
        h: new FORMA.Spring(100, { stiffness: 230, damping: 24 }),
      }));

      function computeTargets(layoutIdx, snapNow) {
        const rect = bentoStage.getBoundingClientRect();
        const W = rect.width || 440;
        const H = rect.height || 238;
        const gap = Number(FORMA.params.gap ?? 10);
        const tension = Number(FORMA.params.springTension ?? 230);
        const cols = 6, rows = 4;
        const spec = layouts[layoutIdx];

        for (let i = 0; i < tiles.length; i++) {
          const [cs, rs, cw, rh] = spec[i];
          const tx = (cs / cols) * (W + gap);
          const ty = (rs / rows) * (H + gap);
          const tw = (cw / cols) * (W + gap) - gap;
          const th = (rh / rows) * (H + gap) - gap;
          const sp = springs[i];
          sp.x.stiffness = sp.y.stiffness = sp.w.stiffness = sp.h.stiffness = tension;
          if (snapNow) {
            sp.x.snap(tx); sp.y.snap(ty); sp.w.snap(tw); sp.h.snap(th);
          } else {
            sp.x.set(tx); sp.y.set(ty); sp.w.set(tw); sp.h.set(th);
          }
        }
        btns.forEach((b, idx) => b.classList.toggle('active', idx === layoutIdx));
      }

      function setLayout(idx) {
        currentLayout = idx % layouts.length;
        computeTargets(currentLayout, false);
      }

      btns.forEach((b) => {
        b.addEventListener('click', () => {
          idle.markInput();
          setLayout(Number(b.dataset.l));
        });
      });

      tiles.forEach((t) => {
        t.addEventListener('click', () => {
          idle.markInput();
          setLayout(currentLayout + 1);
        });
      });

      const ro = new ResizeObserver(() => computeTargets(currentLayout, false));
      ro.observe(bentoStage);

      FORMA.onUpdate(() => computeTargets(currentLayout, false));
      computeTargets(0, true);

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          const next = Math.floor(Math.max(0, elapsed) / 3.1) % layouts.length;
          if (next !== lastIdleLayout) {
            lastIdleLayout = next;
            setLayout(next);
          }
        }

        for (let i = 0; i < tiles.length; i++) {
          const sp = springs[i];
          const x = sp.x.step(dt);
          const y = sp.y.step(dt);
          const w = sp.w.step(dt);
          const h = sp.h.step(dt);
          const el = tiles[i];
          el.style.transform = 'translate3d(' + x.toFixed(2) + 'px,' + y.toFixed(2) + 'px,0)';
          el.style.width = Math.max(20, w).toFixed(2) + 'px';
          el.style.height = Math.max(20, h).toFixed(2) + 'px';
          el.classList.toggle('compact', h < 74);
        }
      });
    `,
  },

  // 36. apple-glass-photo-deck
  {
    slug: 'apple-glass-photo-deck',
    section: 'apple',
    group: 'apple-design',
    titleZh: '3D 液态玻璃壁纸卡片堆叠',
    titleEn: '3D Wallpaper Card Stack',
    summaryZh: '支持 3D 视差倾角与弹性滑切回流堆底的液态玻璃程序化壁纸卡片栈。',
    summaryEn: 'Swipeable depth-stacked frosted procedural wallpaper cards with 3D parallax tilt and elastic throw-to-back recycling.',
    tags: ['液态玻璃', '苹果风'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    usesWebGL: false,
    params: [
      { key: 'accent', labelZh: '指示器强调色', labelEn: 'Accent Color', type: 'color', defaultValue: '#0a84ff' },
      { key: 'tiltAmount', labelZh: '3D 视差倾角', labelEn: '3D Tilt', type: 'range', defaultValue: 12, min: 4, max: 20, step: 1, unit: '°' },
      { key: 'stackSpread', labelZh: '堆叠纵深', labelEn: 'Stack Depth', type: 'range', defaultValue: 15, min: 8, max: 24, step: 1, unit: 'px' },
    ],
    designNotes: {
      intentZh: '复刻 iOS 照片与壁纸选择器的 3D 景深堆叠与物理回流抛掷手感。',
      intentEn: 'Captures the 3D depth-stacking and elastic throw-to-back feel of iOS wallpaper and photo decks.',
      useCasesZh: ['壁纸与主题画廊', '推荐卡片滑动浏览', '作品集焦点卡片栈'],
      useCasesEn: ['Wallpaper and theme galleries', 'Swipeable featured decks', 'Portfolio highlight stacks'],
      engineeringZh: ['纯 CSS/SVG 程序化 Apple 风格抽象壁纸零外链', '指针速度阈值判定自动抛出并循环插回栈底', '多卡弹簧队列平滑前移补位'],
      engineeringEn: ['Zero-dependency procedural SVG and gradient Apple wallpapers', 'Pointer drag throw threshold with cyclic stack recycling', 'Spring-driven card promotion across depth slots'],
    },
    html: `
      <div class="deck-wrap" id="deckWrap">
        <div class="deck-stage" id="deckStage"></div>
        <div class="deck-dots" id="deckDots"></div>
      </div>
    `,
    css: `
      .deck-wrap {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 14px;
        perspective: 900px;
      }
      .deck-stage {
        position: relative;
        width: 248px;
        height: 224px;
        transform-style: preserve-3d;
        touch-action: none;
      }
      .w-card {
        position: absolute;
        inset: 0;
        border-radius: 26px;
        overflow: hidden;
        border: 1px solid rgba(255,255,255,0.34);
        box-shadow: 0 22px 42px rgba(0, 0, 0, 0.28), inset 0 1px 0 rgba(255,255,255,0.5);
        cursor: grab;
        will-change: transform, opacity;
        display: flex;
        flex-direction: column;
        justify-content: flex-end;
      }
      .w-card:active { cursor: grabbing; }
      .w-art {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
      }
      .w-glass {
        position: relative;
        z-index: 2;
        margin: 10px;
        padding: 10px 13px;
        border-radius: 17px;
        background: rgba(16, 18, 26, 0.42);
        backdrop-filter: blur(18px) saturate(160%);
        -webkit-backdrop-filter: blur(18px) saturate(160%);
        border: 1px solid rgba(255,255,255,0.24);
        color: #ffffff;
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .w-title {
        font-size: 13.5px;
        font-weight: 700;
        letter-spacing: -0.01em;
      }
      .w-sub {
        font-size: 10px;
        opacity: 0.78;
        margin-top: 2px;
      }
      .w-badge {
        font-size: 10px;
        font-weight: 700;
        padding: 4px 8px;
        border-radius: 99px;
        background: rgba(255,255,255,0.2);
      }
      .deck-dots {
        display: flex;
        gap: 6px;
        align-items: center;
      }
      .d-dot {
        width: 6px;
        height: 6px;
        border-radius: 99px;
        background: var(--line-strong);
        transition: all 220ms ease;
        cursor: pointer;
        border: none;
        padding: 0;
      }
      .d-dot.active {
        width: 22px;
        background: var(--accent);
      }
    `,
    js: `
      const deckStage = document.getElementById('deckStage');
      const deckDots = document.getElementById('deckDots');
      const idle = FORMA.createIdleController(stage, 2800);

      const wallpapers = [
        {
          title: 'Tahoe Dawn', sub: 'Dynamic 6K · HDR', badge: '01',
          bg: 'radial-gradient(circle at 22% 24%, #fde68a 0%, #fb7185 40%, #4338ca 82%, #0f172a 100%)',
          waveA: 'rgba(255,255,255,0.26)', waveB: 'rgba(56,189,248,0.34)'
        },
        {
          title: 'Sequoia Prism', sub: 'Liquid Glass · P3', badge: '02',
          bg: 'radial-gradient(circle at 78% 20%, #5eead4 0%, #0284c7 46%, #1e1b4b 92%)',
          waveA: 'rgba(167,243,208,0.3)', waveB: 'rgba(129,140,248,0.32)'
        },
        {
          title: 'Sonoma Amber', sub: 'Warm Studio · 6K', badge: '03',
          bg: 'radial-gradient(circle at 30% 18%, #fed7aa 0%, #f97316 44%, #9f1239 86%, #1c1917 100%)',
          waveA: 'rgba(254,240,138,0.28)', waveB: 'rgba(251,113,133,0.3)'
        },
        {
          title: 'Obsidian Aurora', sub: 'OLED Dark · 120Hz', badge: '04',
          bg: 'radial-gradient(circle at 72% 28%, #a855f7 0%, #2563eb 45%, #09090b 92%)',
          waveA: 'rgba(192,132,252,0.3)', waveB: 'rgba(56,189,248,0.28)'
        },
      ];

      let order = [0, 1, 2, 3];
      const cards = wallpapers.map((wp, i) => {
        const el = document.createElement('div');
        el.className = 'w-card';
        el.style.background = wp.bg;
        el.innerHTML =
          '<svg class="w-art" viewBox="0 0 248 224" preserveAspectRatio="none">' +
            '<path d="M-20 130 C 40 70, 130 165, 268 95 L 268 240 L -20 240 Z" fill="' + wp.waveA + '"/>' +
            '<path d="M-20 165 C 75 110, 175 190, 268 128 L 268 240 L -20 240 Z" fill="' + wp.waveB + '"/>' +
          '</svg>' +
          '<div class="w-glass"><div><div class="w-title">' + wp.title + '</div><div class="w-sub">' + wp.sub + '</div></div><span class="w-badge mono">' + wp.badge + '</span></div>';
        deckStage.appendChild(el);
        return {
          id: i,
          el,
          x: new FORMA.Spring(0, { stiffness: 230, damping: 23 }),
          y: new FORMA.Spring(0, { stiffness: 230, damping: 23 }),
          rot: new FORMA.Spring(0, { stiffness: 230, damping: 23 }),
          scale: new FORMA.Spring(1, { stiffness: 230, damping: 24 }),
        };
      });

      const dotEls = wallpapers.map((_, i) => {
        const d = document.createElement('button');
        d.className = 'd-dot' + (i === 0 ? ' active' : '');
        d.addEventListener('click', () => {
          idle.markInput();
          while (order[0] !== i) {
            order.push(order.shift());
          }
          syncTargets();
        });
        deckDots.appendChild(d);
        return d;
      });

      const tiltX = new FORMA.Spring(0, { stiffness: 180, damping: 20 });
      const tiltY = new FORMA.Spring(0, { stiffness: 180, damping: 20 });

      let dragging = false;
      let startX = 0, startY = 0, dragX = 0, dragY = 0;
      let lastCycleTime = 0;

      function syncTargets() {
        const spread = Number(FORMA.params.stackSpread ?? 15);
        order.forEach((cardIdx, depth) => {
          const c = cards[cardIdx];
          c.x.set(depth * (spread * 0.55));
          c.y.set(-depth * (spread * 0.45));
          c.rot.set(depth * 2.4);
          c.scale.set(1 - depth * 0.055);
          c.el.style.zIndex = String(10 - depth);
        });
        dotEls.forEach((d, idx) => d.classList.toggle('active', idx === order[0]));
      }

      function cycleTop(dir) {
        const topIdx = order.shift();
        order.push(topIdx);
        const thrown = cards[topIdx];
        thrown.x.impulse(dir * 620);
        thrown.rot.impulse(dir * 95);
        syncTargets();
      }

      deckStage.addEventListener('pointerdown', (e) => {
        dragging = true;
        startX = e.clientX;
        startY = e.clientY;
        dragX = 0;
        dragY = 0;
        deckStage.setPointerCapture(e.pointerId);
        idle.markInput();
      });

      deckStage.addEventListener('pointermove', (e) => {
        const rect = deckStage.getBoundingClientRect();
        const maxTilt = Number(FORMA.params.tiltAmount ?? 12);
        const nx = FORMA.clamp((e.clientX - rect.left) / rect.width - 0.5, -0.5, 0.5);
        const ny = FORMA.clamp((e.clientY - rect.top) / rect.height - 0.5, -0.5, 0.5);
        tiltY.set(nx * maxTilt * 2);
        tiltX.set(-ny * maxTilt * 2);

        if (!dragging) return;
        idle.markInput();
        dragX = e.clientX - startX;
        dragY = (e.clientY - startY) * 0.35;
        const top = cards[order[0]];
        top.x.set(dragX);
        top.y.set(dragY);
        top.rot.set(dragX * 0.08);
      });

      function releaseCard() {
        if (!dragging) return;
        dragging = false;
        if (Math.abs(dragX) > 62) {
          cycleTop(dragX >= 0 ? 1 : -1);
        } else if (Math.abs(dragX) < 6 && Math.abs(dragY) < 6) {
          cycleTop(1);
        } else {
          syncTargets();
        }
      }
      deckStage.addEventListener('pointerup', releaseCard);
      deckStage.addEventListener('pointercancel', releaseCard);
      deckStage.addEventListener('pointerleave', () => {
        if (!dragging) { tiltX.set(0); tiltY.set(0); }
      });

      FORMA.onUpdate(syncTargets);
      syncTargets();

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          const maxTilt = Number(FORMA.params.tiltAmount ?? 12) * 0.55;
          tiltY.set(Math.sin(elapsed * 0.9) * maxTilt);
          tiltX.set(Math.cos(elapsed * 0.7) * maxTilt * 0.5);
          if (elapsed - lastCycleTime > 3.5) {
            lastCycleTime = elapsed;
            cycleTop(1);
          }
        } else {
          lastCycleTime = elapsed;
        }

        const rx = tiltX.step(dt);
        const ry = tiltY.step(dt);

        order.forEach((cardIdx, depth) => {
          const c = cards[cardIdx];
          const x = c.x.step(dt);
          const y = c.y.step(dt);
          const rot = c.rot.step(dt);
          const sc = c.scale.step(dt);
          const parallax = depth === 0 ? 1 : 0.45;
          c.el.style.transform =
            'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,' + (-depth * 22) + 'px) ' +
            'rotateX(' + (rx * parallax).toFixed(2) + 'deg) ' +
            'rotateY(' + (ry * parallax).toFixed(2) + 'deg) ' +
            'rotateZ(' + rot.toFixed(2) + 'deg) ' +
            'scale(' + sc.toFixed(3) + ')';
          c.el.style.opacity = String(1 - depth * 0.14);
        });
      });
    `,
  },
];
