import type { ComponentItem } from '../../engine/types';

export const APPLE_DESIGN: ComponentItem[] = [
  // 27. apple-glass-radius-corner
  {
    slug: 'apple-glass-radius-corner',
    section: 'apple',
    group: 'apple-design',
    titleZh: '苹果液态玻璃超椭圆圆角实时检视器',
    titleEn: 'Squircle Corner Radius Live Inspector',
    summaryZh: '极简画廊级圆角曲率实时检视器，拖拽左上角光学玻璃手柄平滑调节连续曲率半径并实时显示圆角几何辅助线。',
    summaryEn: 'Gallery-grade interactive corner radius inspector with a draggable WebGL2 Liquid Glass handle, tangent construction guides, and live smoothness readout.',
    tags: ['液态玻璃', '苹果风', 'WebGL2'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '光学强调色', labelEn: 'Optical Accent', type: 'color', defaultValue: '#0088ff' },
      { key: 'smoothness', labelZh: '曲率平滑度', labelEn: 'Smoothness', type: 'range', defaultValue: 60, min: 0, max: 100, step: 1, unit: '%' },
      { key: 'refract', labelZh: '折射强度', labelEn: 'Refraction', type: 'range', defaultValue: 0.026, min: 0.01, max: 0.06, step: 0.002 },
    ],
    designNotes: {
      intentZh: '以极简苹果设计规范画廊形式，呈现圆角半径与连续曲率平滑度的实时光学交互反馈。',
      intentEn: 'Presents iOS continuous-curvature corner radius geometry in a pure gallery stage with tactile optical refraction.',
      useCasesZh: ['设计系统圆角规范文档', '图标与卡片几何检视器', '图形工具交互控件'],
      useCasesEn: ['Design system corner token documentation', 'Icon and card geometry inspectors', 'Vector authoring tool controls'],
      engineeringZh: ['WebGL2 SDF 实时可变圆角液态玻璃主体与手柄双图元', '前景高分 Canvas 分离渲染锐利几何辅助线与读数', '弹簧阻尼与空闲平滑扫查'],
      engineeringEn: ['Dynamic-radius WebGL2 SDF glass card and handle primitives', 'Crisp DPR foreground overlay for tangent arcs and typography', 'Damped spring physics with autonomous sweep'],
    },
    html: `<div class="gl-wrap"><canvas class="gl-canvas" id="gl"></canvas><canvas class="fg-canvas" id="fg"></canvas></div>`,
    css: `
      .gl-wrap {
        position: relative;
        width: 100%;
        height: 100%;
        overflow: hidden;
      }
      .gl-canvas, .fg-canvas {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        display: block;
      }
      .gl-canvas {
        cursor: grab;
        touch-action: none;
      }
      .gl-canvas.dragging { cursor: grabbing; }
      .fg-canvas { pointer-events: none; }
    `,
    js: `
      const canvas = document.getElementById('gl');
      const fg = document.getElementById('fg');
      const fgCtx = fg.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(stage, 2600);

      const radiusNorm = new FORMA.Spring(0.583, { stiffness: 170, damping: 22 });
      const smoothSpring = new FORMA.Spring(Number(FORMA.params.smoothness ?? 60), { stiffness: 190, damping: 24 });
      const handleScale = new FORMA.Spring(1, { stiffness: 320, damping: 22 });

      let dragging = false;
      let dims = surface.resize();

      function syncFgSize() {
        const dpr = dims.dpr || 1;
        const fw = Math.max(1, Math.round(dims.width * dpr));
        const fh = Math.max(1, Math.round(dims.height * dpr));
        if (fg.width !== fw || fg.height !== fh) {
          fg.width = fw;
          fg.height = fh;
        }
      }
      syncFgSize();

      function getLayout(w, h) {
        const size = Math.min(w * 0.48, h * 0.61, 355);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const left = cx - size / 2;
        const top = cy - size / 2;
        const minR = Math.max(8, size * 0.042);
        const maxR = size * 0.36;
        return { size, cx, cy, left, top, minR, maxR };
      }

      function updateFromPointer(clientX, clientY) {
        const rect = canvas.getBoundingClientRect();
        const px = clientX - rect.left;
        const py = clientY - rect.top;
        const lay = getLayout(dims.width, dims.height);
        const dx = Math.max(0, px - lay.left);
        const dy = Math.max(0, py - lay.top);
        const proj = (dx + dy) * 0.5;
        const norm = FORMA.clamp((proj - lay.minR) / Math.max(1, lay.maxR - lay.minR), 0, 1);
        radiusNorm.set(norm);
      }

      canvas.addEventListener('pointerdown', (e) => {
        dragging = true;
        canvas.classList.add('dragging');
        canvas.setPointerCapture(e.pointerId);
        handleScale.set(1.16);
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

      const ro = new ResizeObserver(() => {
        dims = surface.resize();
        syncFgSize();
      });
      ro.observe(canvas);

      FORMA.createLoop(({ dt, elapsed }) => {
        const w = dims.width, h = dims.height, dpr = dims.dpr;
        const lay = getLayout(w, h);
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#0088ff');

        if (idle.idle) {
          // Starts at R 36px · 60% Smooth at t=0.45s, dips cleanly to ~8px around t=2.15s, glides back up
          const phase = Math.max(0, elapsed - 0.35);
          const wave = 0.583 - 0.55 * (0.5 - 0.5 * Math.cos(phase * 1.55));
          radiusNorm.set(FORMA.clamp(wave, 0.02, 0.98));
        }

        const rn = FORMA.clamp(radiusNorm.step(dt), 0, 1);
        const baseSm = smoothSpring.step(dt);
        const hs = handleScale.step(dt);

        const rPx = FORMA.lerp(lay.minR, lay.maxR, rn);
        const displayR = Math.round(FORMA.lerp(8, 56, rn));
        const displaySmooth = Math.round(FORMA.clamp(baseSm - 19 + rn * 32.5, 0, 100));

        const handleX = lay.left + rPx;
        const handleY = lay.top + rPx;
        const knobR = Math.max(14, Math.min(22, lay.size * 0.088)) * hs;

        // 1) Pure gallery background + subtle corner drafting guides (refracted through glass bevel)
        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050508' : '#f4f5f9';
          ctx.fillRect(0, 0, bw, bh);

          // Focused soft optical halo centered strictly behind card
          const aura = ctx.createRadialGradient(lay.cx, lay.cy, lay.size * 0.14, lay.cx, lay.cy, lay.size * 0.85);
          aura.addColorStop(0, dark ? (accent + '28') : 'rgba(147, 197, 253, 0.22)');
          aura.addColorStop(0.62, dark ? (accent + '08') : 'rgba(191, 219, 254, 0.07)');
          aura.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = aura;
          ctx.fillRect(0, 0, bw, bh);

          // Crisp soft physical elevation shadow underneath the square glass card
          ctx.save();
          ctx.shadowColor = dark ? 'rgba(0,0,0,0.75)' : 'rgba(15, 23, 42, 0.13)';
          ctx.shadowBlur = 32;
          ctx.shadowOffsetY = 12;
          ctx.fillStyle = dark ? '#0d1018' : '#ffffff';
          ctx.beginPath();
          ctx.roundRect(lay.left, lay.top, lay.size, lay.size, rPx);
          ctx.fill();
          ctx.restore();

          // Delicate corner bounding extension lines & registration crosshairs
          const ext = Math.max(24, lay.size * 0.15);
          const cross = 5.5;
          ctx.save();
          ctx.strokeStyle = dark ? 'rgba(148,163,184,0.24)' : 'rgba(148,163,184,0.40)';
          ctx.lineWidth = 1;
          ctx.setLineDash([3, 4]);
          ctx.beginPath();
          ctx.moveTo(lay.left - ext, lay.top); ctx.lineTo(lay.left + lay.size + ext, lay.top);
          ctx.moveTo(lay.left - ext, lay.top + lay.size); ctx.lineTo(lay.left + lay.size + ext, lay.top + lay.size);
          ctx.moveTo(lay.left, lay.top - ext); ctx.lineTo(lay.left, lay.top + lay.size + ext);
          ctx.moveTo(lay.left + lay.size, lay.top - ext); ctx.lineTo(lay.left + lay.size, lay.top + lay.size + ext);
          ctx.stroke();

          ctx.setLineDash([]);
          ctx.strokeStyle = dark ? 'rgba(148,163,184,0.42)' : 'rgba(100,116,139,0.52)';
          const corners = [
            [lay.left, lay.top],
            [lay.left + lay.size, lay.top],
            [lay.left, lay.top + lay.size],
            [lay.left + lay.size, lay.top + lay.size],
          ];
          for (let i = 0; i < corners.length; i++) {
            const cx0 = corners[i][0], cy0 = corners[i][1];
            ctx.beginPath();
            ctx.moveTo(cx0 - cross, cy0); ctx.lineTo(cx0 + cross, cy0);
            ctx.moveTo(cx0, cy0 - cross); ctx.lineTo(cx0, cy0 + cross);
            ctx.stroke();
          }
          ctx.restore();
        });

        // 2) WebGL2 SDF Physical Liquid Glass Card
        surface.render([
          { x: lay.cx, y: lay.cy, w: lay.size, h: lay.size, r: rPx },
        ], {
          time: elapsed,
          dark,
          smoothK: 0.0,
          bevelWidth: 0.052,
          refract: Number(FORMA.params.refract ?? 0.026),
          dispersion: 0.0036,
          blurRadius: 1.6,
          tintAlpha: dark ? 0.24 : 0.56,
          accent,
          glowColor: accent,
          glowStrength: dark ? 0.30 : 0.0,
        });

        // 3) Crisp DPR Foreground Overlay (sculpted bevel sheen, geometry guides, handle bead, typography)
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        // Sculpted 3D Liquid Glass bevel lip & subtle recessed specular contour
        fgCtx.save();
        const bevelGrad = fgCtx.createLinearGradient(lay.left, lay.top, lay.left + lay.size, lay.top + lay.size);
        if (dark) {
          bevelGrad.addColorStop(0, 'rgba(255,255,255,0.42)');
          bevelGrad.addColorStop(0.5, 'rgba(255,255,255,0.12)');
          bevelGrad.addColorStop(1, 'rgba(255,255,255,0.28)');
        } else {
          bevelGrad.addColorStop(0, 'rgba(255,255,255,0.98)');
          bevelGrad.addColorStop(0.5, 'rgba(226,232,240,0.45)');
          bevelGrad.addColorStop(1, 'rgba(255,255,255,0.92)');
        }
        fgCtx.strokeStyle = bevelGrad;
        fgCtx.lineWidth = 2.4;
        fgCtx.beginPath();
        fgCtx.roundRect(lay.left + 1.2, lay.top + 1.2, lay.size - 2.4, lay.size - 2.4, Math.max(2, rPx - 1));
        fgCtx.stroke();

        // Subtle inner optical bevel groove
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.08)' : 'rgba(148,163,184,0.18)';
        fgCtx.lineWidth = 1.2;
        fgCtx.beginPath();
        fgCtx.roundRect(lay.left + 7, lay.top + 7, lay.size - 14, lay.size - 14, Math.max(2, rPx - 6));
        fgCtx.stroke();
        fgCtx.restore();

        // Dashed construction circle for top-left corner radius
        fgCtx.save();
        fgCtx.strokeStyle = accent + (dark ? '99' : '78');
        fgCtx.lineWidth = 1.4;
        fgCtx.setLineDash([4, 4]);
        fgCtx.beginPath();
        fgCtx.arc(handleX, handleY, rPx, 0, Math.PI * 2);
        fgCtx.stroke();
        fgCtx.restore();

        // Radial tangent guide lines from handle center to top & left tangent points
        fgCtx.save();
        fgCtx.strokeStyle = accent + (dark ? '88' : '66');
        fgCtx.lineWidth = 1.3;
        fgCtx.beginPath();
        fgCtx.moveTo(handleX, handleY);
        fgCtx.lineTo(lay.left, handleY);
        fgCtx.moveTo(handleX, handleY);
        fgCtx.lineTo(handleX, lay.top);
        fgCtx.stroke();

        // Highlighted solid top-left corner arc
        fgCtx.strokeStyle = accent;
        fgCtx.lineWidth = 2.6;
        fgCtx.lineCap = 'round';
        fgCtx.beginPath();
        fgCtx.arc(handleX, handleY, rPx, Math.PI, Math.PI * 1.5);
        fgCtx.stroke();

        // Tangent anchor dots
        fgCtx.fillStyle = accent;
        fgCtx.beginPath();
        fgCtx.arc(lay.left, handleY, 3.3, 0, Math.PI * 2);
        fgCtx.arc(handleX, lay.top, 3.3, 0, Math.PI * 2);
        fgCtx.fill();
        fgCtx.restore();

        // Frosted 3D glass knob handle at (handleX, handleY)
        fgCtx.save();
        fgCtx.shadowColor = dark ? 'rgba(0,0,0,0.62)' : 'rgba(15,23,42,0.20)';
        fgCtx.shadowBlur = 16;
        fgCtx.shadowOffsetY = 5;
        const knobGrad = fgCtx.createRadialGradient(
          handleX - knobR * 0.3, handleY - knobR * 0.32, knobR * 0.08,
          handleX, handleY, knobR
        );
        if (dark) {
          knobGrad.addColorStop(0, 'rgba(255,255,255,0.94)');
          knobGrad.addColorStop(0.55, 'rgba(203,213,225,0.36)');
          knobGrad.addColorStop(1, 'rgba(15,23,42,0.58)');
        } else {
          knobGrad.addColorStop(0, '#ffffff');
          knobGrad.addColorStop(0.64, '#f3f7fc');
          knobGrad.addColorStop(1, '#dce7f5');
        }
        fgCtx.fillStyle = knobGrad;
        fgCtx.beginPath();
        fgCtx.arc(handleX, handleY, knobR, 0, Math.PI * 2);
        fgCtx.fill();
        fgCtx.restore();

        // Specular ring + accent core dot
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.80)' : 'rgba(255,255,255,0.98)';
        fgCtx.lineWidth = 1.8;
        fgCtx.beginPath();
        fgCtx.arc(handleX, handleY, knobR - 0.9, 0, Math.PI * 2);
        fgCtx.stroke();

        // Inner soft blue halo & solid center dot
        const coreGlow = fgCtx.createRadialGradient(handleX, handleY, 1, handleX, handleY, knobR * 0.65);
        coreGlow.addColorStop(0, accent + '55');
        coreGlow.addColorStop(1, accent + '00');
        fgCtx.fillStyle = coreGlow;
        fgCtx.beginPath();
        fgCtx.arc(handleX, handleY, knobR * 0.65, 0, Math.PI * 2);
        fgCtx.fill();

        fgCtx.fillStyle = accent;
        fgCtx.beginPath();
        fgCtx.arc(handleX, handleY, Math.max(4.4, knobR * 0.27), 0, Math.PI * 2);
        fgCtx.fill();

        // Centered razor-sharp single-line telemetry inside card: "R 36px · 60% Smooth"
        const fontSize = Math.max(15, Math.min(21, lay.size * 0.082));
        const leftStr = 'R ' + displayR + 'px';
        const rightStr = ' · ' + displaySmooth + '% Smooth';
        fgCtx.textBaseline = 'middle';
        fgCtx.textAlign = 'left';

        fgCtx.font = '700 ' + fontSize + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        const wLeft = fgCtx.measureText(leftStr).width;
        fgCtx.font = '500 ' + fontSize + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        const wRight = fgCtx.measureText(rightStr).width;
        const startX = lay.cx - (wLeft + wRight) * 0.5;
        const textY = lay.cy + lay.size * 0.05;

        fgCtx.font = '700 ' + fontSize + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        fgCtx.fillStyle = dark ? '#f8fafc' : '#111827';
        fgCtx.fillText(leftStr, startX, textY);

        fgCtx.font = '500 ' + fontSize + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        fgCtx.fillStyle = dark ? 'rgba(226,232,240,0.62)' : '#6b7280';
        fgCtx.fillText(rightStr, startX + wLeft, textY);

        fgCtx.restore();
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
    summaryZh: '悬浮液态玻璃画板与磁吸方块，靠近 5×3 网格交点时带物理倾角平滑弹入并点亮光学对齐十字线与坐标胶囊。',
    summaryEn: 'Floating Liquid Glass board with a velocity-tilted glass tile magnetically snapping onto a 5×3 grid with dynamic alignment beams and coordinate pill.',
    tags: ['液态玻璃', '苹果风', 'WebGL2'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '对齐光束色', labelEn: 'Guide Accent', type: 'color', defaultValue: '#0088ff' },
      { key: 'snapStrength', labelZh: '磁吸力度', labelEn: 'Snap Strength', type: 'range', defaultValue: 0.82, min: 0.2, max: 1.0, step: 0.02 },
      { key: 'refract', labelZh: '折射强度', labelEn: 'Refraction', type: 'range', defaultValue: 0.028, min: 0.01, max: 0.06, step: 0.002 },
    ],
    designNotes: {
      intentZh: '还原 Apple Freeform 风格的磁吸网格触感：悬浮玻璃画板内，小玻璃块在飞行中产生动态惯性倾角并清脆锁定坐标点。',
      intentEn: 'Captures Apple Freeform magnetic alignment feel with velocity-driven tilt and crisp crosshair beam lock inside a floating glass board.',
      useCasesZh: ['可视化画布编辑器', '桌面与仪表盘网格布局', '空间节点拖拽器'],
      useCasesEn: ['Visual canvas editors', 'Dashboard grid layout builders', 'Spatial node placement tools'],
      engineeringZh: ['双层 WebGL2 玻璃画板与悬浮磁吸玻璃块', '速度驱动动态旋转倾角与锁定脉冲环', '底部独立坐标胶囊 Xn·Yn 实时更新'],
      engineeringEn: ['Floating WebGL2 glass board paired with tilted magnetic glass tile', 'Velocity-driven tilt angle and lock-in ripple feedback', 'Floating Xn·Yn coordinate badge below the board'],
    },
    html: `<div class="gl-wrap"><canvas class="gl-canvas" id="gl"></canvas><canvas class="fg-canvas" id="fg"></canvas></div>`,
    css: `
      .gl-wrap { position: relative; width: 100%; height: 100%; overflow: hidden; }
      .gl-canvas, .fg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
      .gl-canvas { cursor: grab; touch-action: none; }
      .gl-canvas.dragging { cursor: grabbing; }
      .fg-canvas { pointer-events: none; }
    `,
    js: `
      const canvas = document.getElementById('gl');
      const fg = document.getElementById('fg');
      const fgCtx = fg.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(stage, 2400);

      const cols = 5;
      const rows = 3;
      const sx = new FORMA.Spring(0, { stiffness: 210, damping: 21 });
      const sy = new FORMA.Spring(0, { stiffness: 210, damping: 21 });
      const tiltSpring = new FORMA.Spring(0, { stiffness: 260, damping: 18 });
      const pulse = new FORMA.Spring(0, { stiffness: 170, damping: 16 });

      let dims = surface.resize();
      let dragging = false;
      let lastSnapKey = '0,0';
      let lastDemoIdx = 0;

      const demoStops = [
        [0, 0], [1, 1], [3, 1], [4, 2], [2, 2], [4, 0]
      ];
      const colStops = [0, 1, 2, 3, 4];
      const rowStops = [0, 1, 2];

      function syncFgSize() {
        const dpr = dims.dpr || 1;
        const fw = Math.max(1, Math.round(dims.width * dpr));
        const fh = Math.max(1, Math.round(dims.height * dpr));
        if (fg.width !== fw || fg.height !== fh) {
          fg.width = fw;
          fg.height = fh;
        }
      }
      syncFgSize();

      function getLayout(w, h) {
        const boardW = Math.min(w * 0.68, h * 1.0, 530);
        const boardH = boardW * 0.60;
        const cx = w * 0.5;
        const cy = h * 0.445;
        const left = cx - boardW / 2;
        const top = cy - boardH / 2;
        const padX = boardW * 0.12;
        const padY = boardH * 0.19;
        const cellW = (boardW - padX * 2) / (cols - 1);
        const cellH = (boardH - padY * 2) / (rows - 1);
        const tileSize = Math.min(cellW * 0.76, cellH * 0.80, 72);
        return { boardW, boardH, cx, cy, left, top, padX, padY, cellW, cellH, tileSize };
      }

      function pointerToGrid(clientX, clientY) {
        const rect = canvas.getBoundingClientRect();
        const px = clientX - rect.left;
        const py = clientY - rect.top;
        const g = getLayout(dims.width, dims.height);
        const rawX = FORMA.clamp((px - (g.left + g.padX)) / g.cellW, 0, cols - 1);
        const rawY = FORMA.clamp((py - (g.top + g.padY)) / g.cellH, 0, rows - 1);
        const strength = Number(FORMA.params.snapStrength ?? 0.82);
        sx.set(FORMA.magneticSnap(rawX, colStops, 0.34, strength));
        sy.set(FORMA.magneticSnap(rawY, rowStops, 0.34, strength));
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

      const ro = new ResizeObserver(() => {
        dims = surface.resize();
        syncFgSize();
      });
      ro.observe(canvas);

      FORMA.createLoop(({ dt, elapsed }) => {
        const w = dims.width, h = dims.height, dpr = dims.dpr;
        const g = getLayout(w, h);
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#0088ff');

        if (idle.idle) {
          const idx = Math.floor((Math.max(0, elapsed) + 0.35) / 1.05) % demoStops.length;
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

        // Dynamic physical tilt while flying between grid points
        const targetTilt = FORMA.clamp(sx.velocity * 0.065 + sy.velocity * 0.03, -0.34, 0.34);
        tiltSpring.set(targetTilt);
        const tilt = tiltSpring.step(dt);

        const nearX = Math.round(gx);
        const nearY = Math.round(gy);
        const lockedX = Math.abs(gx - nearX) < 0.08;
        const lockedY = Math.abs(gy - nearY) < 0.08;

        const key = nearX + ',' + nearY;
        if (lockedX && lockedY && key !== lastSnapKey) {
          lastSnapKey = key;
          pulse.snap(0.95);
          pulse.set(0);
        }

        const tileX = g.left + g.padX + gx * g.cellW;
        const tileY = g.top + g.padY + gy * g.cellH;
        const velStretch = 1 + FORMA.clamp(Math.abs(sx.velocity) * 0.014, 0, 0.12);

        // 1) Pure white gallery stage + board drop shadow + localized internal tile aura + grid
        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050508' : '#ffffff';
          ctx.fillRect(0, 0, bw, bh);

          // Crisp neutral elevation shadow strictly beneath the floating board (no muddy colored halo!)
          ctx.save();
          ctx.shadowColor = dark ? 'rgba(0,0,0,0.72)' : 'rgba(15, 23, 42, 0.11)';
          ctx.shadowBlur = 32;
          ctx.shadowOffsetY = 12;
          ctx.fillStyle = dark ? '#0f121a' : '#f8fafc';
          ctx.beginPath();
          ctx.roundRect(g.left, g.top, g.boardW, g.boardH, 24);
          ctx.fill();
          ctx.restore();

          // Clip localized tile halo and grid neatly inside the board
          ctx.save();
          ctx.beginPath();
          ctx.roundRect(g.left, g.top, g.boardW, g.boardH, 24);
          ctx.clip();

          // Tight luminous blue aura strictly behind the active tile inside the board
          const halo = ctx.createRadialGradient(tileX, tileY, 6, tileX, tileY, g.tileSize * 1.45);
          halo.addColorStop(0, dark ? (accent + '48') : (accent + '2c'));
          halo.addColorStop(0.55, dark ? (accent + '14') : (accent + '0c'));
          halo.addColorStop(1, accent + '00');
          ctx.fillStyle = halo;
          ctx.fillRect(g.left, g.top, g.boardW, g.boardH);

          // Subtle internal board grid lines & intersection dots
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.06)' : 'rgba(15,23,42,0.045)';
          ctx.lineWidth = 1;
          for (let c = 0; c < cols; c++) {
            const lx = g.left + g.padX + c * g.cellW;
            ctx.beginPath();
            ctx.moveTo(lx, g.top + 8);
            ctx.lineTo(lx, g.top + g.boardH - 8);
            ctx.stroke();
          }
          for (let r = 0; r < rows; r++) {
            const ly = g.top + g.padY + r * g.cellH;
            ctx.beginPath();
            ctx.moveTo(g.left + 8, ly);
            ctx.lineTo(g.left + g.boardW - 8, ly);
            ctx.stroke();
          }

          for (let c = 0; c < cols; c++) {
            for (let r = 0; r < rows; r++) {
              const dx = g.left + g.padX + c * g.cellW;
              const dy = g.top + g.padY + r * g.cellH;
              ctx.beginPath();
              ctx.arc(dx, dy, 2.6, 0, Math.PI * 2);
              ctx.fillStyle = dark ? 'rgba(255,255,255,0.26)' : 'rgba(148,163,184,0.55)';
              ctx.fill();
            }
          }
          ctx.restore();
        });

        // 2) WebGL2 Physical Liquid Glass Board
        surface.render([
          { x: g.cx, y: g.cy, w: g.boardW, h: g.boardH, r: 24 },
        ], {
          time: elapsed,
          dark,
          smoothK: 0.0,
          bevelWidth: 0.048,
          refract: Number(FORMA.params.refract ?? 0.028),
          dispersion: 0.0032,
          blurRadius: 1.4,
          tintAlpha: dark ? 0.22 : 0.54,
          accent,
          glowColor: accent,
          glowStrength: dark ? 0.30 : 0.0,
        });

        // 3) Crisp Foreground Overlay: sculpted board bevel, alignment beams, tilted glass tile, coordinate pill
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        // Sculpted glossy glass rim around the floating board
        fgCtx.save();
        const bRim = fgCtx.createLinearGradient(g.left, g.top, g.left, g.top + g.boardH);
        if (dark) {
          bRim.addColorStop(0, 'rgba(255,255,255,0.44)');
          bRim.addColorStop(0.5, 'rgba(255,255,255,0.12)');
          bRim.addColorStop(1, 'rgba(255,255,255,0.26)');
        } else {
          bRim.addColorStop(0, 'rgba(255,255,255,0.98)');
          bRim.addColorStop(0.5, 'rgba(226,232,240,0.48)');
          bRim.addColorStop(1, 'rgba(255,255,255,0.94)');
        }
        fgCtx.strokeStyle = bRim;
        fgCtx.lineWidth = 2.4;
        fgCtx.beginPath();
        fgCtx.roundRect(g.left + 1.2, g.top + 1.2, g.boardW - 2.4, g.boardH - 2.4, 23);
        fgCtx.stroke();

        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.08)' : 'rgba(148,163,184,0.18)';
        fgCtx.lineWidth = 1;
        fgCtx.beginPath();
        fgCtx.roundRect(g.left + 6, g.top + 6, g.boardW - 12, g.boardH - 12, 19);
        fgCtx.stroke();
        fgCtx.restore();

        // Clip alignment beams neatly inside the board
        fgCtx.save();
        fgCtx.beginPath();
        fgCtx.roundRect(g.left + 4, g.top + 4, g.boardW - 8, g.boardH - 8, 20);
        fgCtx.clip();

        // Crisp full-span horizontal & vertical alignment beams
        const beamX = lockedX ? (g.left + g.padX + nearX * g.cellW) : tileX;
        const beamY = lockedY ? (g.top + g.padY + nearY * g.cellH) : tileY;

        fgCtx.strokeStyle = accent + (lockedX ? 'aa' : '66');
        fgCtx.lineWidth = lockedX ? 1.5 : 1.1;
        fgCtx.beginPath();
        fgCtx.moveTo(beamX, g.top + 6);
        fgCtx.lineTo(beamX, g.top + g.boardH - 6);
        fgCtx.stroke();

        fgCtx.strokeStyle = accent + (lockedY ? 'aa' : '66');
        fgCtx.lineWidth = lockedY ? 1.5 : 1.1;
        fgCtx.beginPath();
        fgCtx.moveTo(g.left + 6, beamY);
        fgCtx.lineTo(g.left + g.boardW - 6, beamY);
        fgCtx.stroke();

        // Highlight dots along active crosshair row & column
        for (let c = 0; c < cols; c++) {
          const dx = g.left + g.padX + c * g.cellW;
          const dy = g.top + g.padY + nearY * g.cellH;
          if (lockedY) {
            fgCtx.fillStyle = accent + '99';
            fgCtx.beginPath();
            fgCtx.arc(dx, dy, 2.6, 0, Math.PI * 2);
            fgCtx.fill();
          }
        }
        for (let r = 0; r < rows; r++) {
          const dx = g.left + g.padX + nearX * g.cellW;
          const dy = g.top + g.padY + r * g.cellH;
          if (lockedX) {
            fgCtx.fillStyle = accent + '99';
            fgCtx.beginPath();
            fgCtx.arc(dx, dy, 2.6, 0, Math.PI * 2);
            fgCtx.fill();
          }
        }

        // Subtle lock-in ripple ring
        if (pVal > 0.02) {
          const lx = g.left + g.padX + nearX * g.cellW;
          const ly = g.top + g.padY + nearY * g.cellH;
          fgCtx.beginPath();
          fgCtx.arc(lx, ly, g.tileSize * 0.44 + (1 - pVal) * 20, 0, Math.PI * 2);
          fgCtx.strokeStyle = accent;
          fgCtx.globalAlpha = pVal * 0.28;
          fgCtx.lineWidth = 1.4;
          fgCtx.stroke();
          fgCtx.globalAlpha = 1;
        }
        fgCtx.restore();

        // Floating velocity-tilted Liquid Glass Tile
        const ts = g.tileSize;
        fgCtx.save();
        fgCtx.translate(tileX, tileY);
        fgCtx.rotate(tilt);
        fgCtx.scale(velStretch, 1 / Math.sqrt(velStretch));

        // Tile elevation shadow + crisp optical glass fill
        fgCtx.shadowColor = dark ? 'rgba(0,0,0,0.65)' : 'rgba(15,23,42,0.18)';
        fgCtx.shadowBlur = 18;
        fgCtx.shadowOffsetY = 7;
        const tileGrad = fgCtx.createLinearGradient(-ts / 2, -ts / 2, ts / 2, ts / 2);
        if (dark) {
          tileGrad.addColorStop(0, 'rgba(255,255,255,0.26)');
          tileGrad.addColorStop(0.5, 'rgba(30,41,59,0.74)');
          tileGrad.addColorStop(1, 'rgba(15,23,42,0.84)');
        } else {
          tileGrad.addColorStop(0, 'rgba(255,255,255,0.97)');
          tileGrad.addColorStop(0.55, 'rgba(241,247,255,0.86)');
          tileGrad.addColorStop(1, 'rgba(218,236,255,0.82)');
        }
        fgCtx.fillStyle = tileGrad;
        fgCtx.beginPath();
        fgCtx.roundRect(-ts / 2, -ts / 2, ts, ts, ts * 0.28);
        fgCtx.fill();
        fgCtx.restore();

        // Crisp specular glass rim & luminous center target dot on tilted tile
        fgCtx.save();
        fgCtx.translate(tileX, tileY);
        fgCtx.rotate(tilt);
        fgCtx.scale(velStretch, 1 / Math.sqrt(velStretch));

        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.58)' : 'rgba(255,255,255,0.98)';
        fgCtx.lineWidth = 2;
        fgCtx.beginPath();
        fgCtx.roundRect(-ts / 2 + 1, -ts / 2 + 1, ts - 2, ts - 2, ts * 0.27);
        fgCtx.stroke();

        fgCtx.strokeStyle = accent + (dark ? '66' : '44');
        fgCtx.lineWidth = 1;
        fgCtx.beginPath();
        fgCtx.roundRect(-ts / 2, -ts / 2, ts, ts, ts * 0.28);
        fgCtx.stroke();

        // Inner soft blue optical glow & clean solid center dot
        const innerGlow = fgCtx.createRadialGradient(0, 0, 1, 0, 0, ts * 0.42);
        innerGlow.addColorStop(0, accent + '48');
        innerGlow.addColorStop(1, accent + '00');
        fgCtx.fillStyle = innerGlow;
        fgCtx.beginPath();
        fgCtx.arc(0, 0, ts * 0.42, 0, Math.PI * 2);
        fgCtx.fill();

        fgCtx.fillStyle = accent;
        fgCtx.beginPath();
        fgCtx.arc(0, 0, 4.4, 0, Math.PI * 2);
        fgCtx.fill();
        fgCtx.restore();

        // Bottom floating coordinate pill: "● X1·Y1"
        const pillW = Math.max(96, Math.min(122, g.boardW * 0.27));
        const pillH = Math.max(30, Math.min(36, g.boardH * 0.145));
        const pillX = g.cx - pillW / 2;
        const pillY = g.top + g.boardH + Math.max(16, h * 0.04);

        fgCtx.save();
        fgCtx.shadowColor = dark ? 'rgba(0,0,0,0.52)' : 'rgba(15,23,42,0.11)';
        fgCtx.shadowBlur = 16;
        fgCtx.shadowOffsetY = 5;
        fgCtx.fillStyle = dark ? 'rgba(24,26,34,0.92)' : '#ffffff';
        fgCtx.beginPath();
        fgCtx.roundRect(pillX, pillY, pillW, pillH, pillH / 2);
        fgCtx.fill();
        fgCtx.restore();

        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.15)' : 'rgba(15,23,42,0.08)';
        fgCtx.lineWidth = 1;
        fgCtx.beginPath();
        fgCtx.roundRect(pillX, pillY, pillW, pillH, pillH / 2);
        fgCtx.stroke();

        const label = 'X' + (nearX + 1) + '·Y' + (nearY + 1);
        const pf = Math.max(12, Math.min(14.5, pillH * 0.43));
        fgCtx.font = '700 ' + pf + 'px "SF Mono", ui-monospace, monospace';
        const tw = fgCtx.measureText(label).width;
        const totalW = 13 + tw;
        const sx0 = g.cx - totalW / 2;

        fgCtx.fillStyle = accent;
        fgCtx.beginPath();
        fgCtx.arc(sx0 + 3.5, pillY + pillH / 2, 3.6, 0, Math.PI * 2);
        fgCtx.fill();

        fgCtx.fillStyle = dark ? '#f8fafc' : '#111827';
        fgCtx.textAlign = 'left';
        fgCtx.textBaseline = 'middle';
        fgCtx.fillText(label, sx0 + 13, pillY + pillH / 2 + 0.5);

        fgCtx.restore();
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
    summaryZh: '悬浮液态玻璃字重标本卡片搭配四档滑动光学分段胶囊（300 / 500 / 600 / 800），实时丝滑插值 Aa 字重与进度刻度。',
    summaryEn: 'Floating Liquid Glass typography specimen card paired with a 4-stop gliding glass weight selector (300 / 500 / 600 / 800) smoothly morphing Aa weight.',
    tags: ['液态玻璃', '苹果风', 'WebGL2', '光学透镜'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '字重轴强调色', labelEn: 'Axis Accent', type: 'color', defaultValue: '#0088ff' },
      { key: 'refract', labelZh: '折射强度', labelEn: 'Refraction', type: 'range', defaultValue: 0.026, min: 0.01, max: 0.06, step: 0.002 },
      { key: 'dispersion', labelZh: '色散强度', labelEn: 'Dispersion', type: 'range', defaultValue: 0.004, min: 0.001, max: 0.014, step: 0.001 },
    ],
    designNotes: {
      intentZh: '以苹果 SF Pro 可变字重为灵感，将双层通透液态玻璃标本卡与底部物理滑动分段胶囊合二为一。',
      intentEn: 'Pairs a pure Liquid Glass Aa specimen card with a velocity-stretching segmented glass pill selector.',
      useCasesZh: ['设计工具字体面板', '无障碍阅读字重调节', '品牌排版规范展示'],
      useCasesEn: ['Design tool typography inspectors', 'Accessibility reading weight controls', 'Brand type specimen showcases'],
      engineeringZh: ['WebGL2 标本大卡与底部滑动光学胶囊双图元渲染', '亚像素描边插值确保 300–800 字重连续渐变', '支持点选四档与连续拖拽滑动'],
      engineeringEn: ['Dual WebGL2 SDF primitives for hero specimen card and sliding pill thumb', 'Continuous sub-pixel stroke weight interpolation from 300 to 800', 'Supports both segmented click and continuous horizontal scrub'],
    },
    html: `<div class="gl-wrap"><canvas class="gl-canvas" id="gl"></canvas><canvas class="fg-canvas" id="fg"></canvas></div>`,
    css: `
      .gl-wrap { position: relative; width: 100%; height: 100%; overflow: hidden; }
      .gl-canvas, .fg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
      .gl-canvas { cursor: pointer; touch-action: none; }
      .fg-canvas { pointer-events: none; }
    `,
    js: `
      const canvas = document.getElementById('gl');
      const fg = document.getElementById('fg');
      const fgCtx = fg.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(stage, 2400);

      const STOPS = [
        { val: 300, name: 'Light' },
        { val: 500, name: 'Medium' },
        { val: 600, name: 'Semibold' },
        { val: 800, name: 'Heavy' },
      ];

      const idxSpring = new FORMA.Spring(2, { stiffness: 210, damping: 23 });
      const pressSpring = new FORMA.Spring(1, { stiffness: 320, damping: 22 });

      let dims = surface.resize();
      let dragging = false;
      let lastDemoStep = 0;
      const demoOrder = [2, 0, 1, 3, 2];

      function syncFgSize() {
        const dpr = dims.dpr || 1;
        const fw = Math.max(1, Math.round(dims.width * dpr));
        const fh = Math.max(1, Math.round(dims.height * dpr));
        if (fg.width !== fw || fg.height !== fh) {
          fg.width = fw;
          fg.height = fh;
        }
      }
      syncFgSize();

      function getLayout(w, h) {
        const cardW = Math.min(w * 0.76, h * 1.04, 580);
        const cardH = Math.min(cardW * 0.48, h * 0.48);
        const dockH = Math.max(54, Math.min(68, cardH * 0.30));
        const gap = Math.max(18, Math.min(28, h * 0.045));
        const totalH = cardH + gap + dockH;
        const topY = (h - totalH) * 0.5;
        const cx = w * 0.5;
        const cardCy = topY + cardH * 0.5;
        const dockCy = topY + cardH + gap + dockH * 0.5;
        const dockW = cardW;
        const dockLeft = cx - dockW * 0.5;
        const segW = dockW / 4;
        return { cardW, cardH, dockW, dockH, cx, cardCy, dockCy, dockLeft, segW, topY };
      }

      function setFromPointer(clientX, snapToStop) {
        const rect = canvas.getBoundingClientRect();
        const px = clientX - rect.left;
        const lay = getLayout(dims.width, dims.height);
        const raw = FORMA.clamp((px - lay.dockLeft) / lay.segW - 0.5, 0, 3);
        idxSpring.set(snapToStop ? Math.round(raw) : raw);
      }

      canvas.addEventListener('pointerdown', (e) => {
        dragging = true;
        canvas.setPointerCapture(e.pointerId);
        pressSpring.set(1.06);
        idle.markInput();
        setFromPointer(e.clientX, false);
      });
      canvas.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        idle.markInput();
        setFromPointer(e.clientX, false);
      });
      function endDrag() {
        if (!dragging) return;
        dragging = false;
        pressSpring.set(1);
        idxSpring.set(Math.round(idxSpring.target));
      }
      canvas.addEventListener('pointerup', endDrag);
      canvas.addEventListener('pointercancel', endDrag);

      const ro = new ResizeObserver(() => {
        dims = surface.resize();
        syncFgSize();
      });
      ro.observe(canvas);

      function interpWeight(fIdx) {
        const c = FORMA.clamp(fIdx, 0, 3);
        const i0 = Math.floor(c);
        const i1 = Math.min(3, i0 + 1);
        const t = c - i0;
        return FORMA.lerp(STOPS[i0].val, STOPS[i1].val, t);
      }

      FORMA.createLoop(({ dt, elapsed }) => {
        const w = dims.width, h = dims.height, dpr = dims.dpr;
        const lay = getLayout(w, h);
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#0088ff');

        if (idle.idle) {
          const step = Math.floor((Math.max(0, elapsed) + 0.35) / 1.05) % demoOrder.length;
          if (step !== lastDemoStep) {
            lastDemoStep = step;
            idxSpring.set(demoOrder[step]);
          }
        }

        const fIdx = FORMA.clamp(idxSpring.step(dt), 0, 3);
        const ps = pressSpring.step(dt);
        const weight = interpWeight(fIdx);
        const nearestIdx = Math.round(fIdx);
        const stopInfo = STOPS[nearestIdx];
        const norm = (weight - 300) / 500;

        const thumbX = lay.dockLeft + (fIdx + 0.5) * lay.segW;
        const thumbW = lay.segW * 0.88 * ps;
        const thumbH = lay.dockH * 0.82 * ps;
        const stretch = 1 + FORMA.clamp(Math.abs(idxSpring.velocity) * 0.032, 0, 0.16);

        // 1) Pure gallery stage + clean neutral elevation shadows + segmented dock rail
        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050508' : '#f4f6fa';
          ctx.fillRect(0, 0, bw, bh);

          const cardR = Math.min(30, lay.cardH * 0.18);
          // Crisp airy elevation shadow under hero specimen card
          ctx.save();
          ctx.shadowColor = dark ? 'rgba(0,0,0,0.72)' : 'rgba(15, 23, 42, 0.11)';
          ctx.shadowBlur = 32;
          ctx.shadowOffsetY = 12;
          ctx.fillStyle = dark ? '#10131b' : '#ffffff';
          ctx.beginPath();
          ctx.roundRect(lay.cx - lay.cardW / 2, lay.cardCy - lay.cardH / 2, lay.cardW, lay.cardH, cardR);
          ctx.fill();
          ctx.restore();

          // Subtle segmented dock tray with soft elevation shadow
          ctx.save();
          ctx.shadowColor = dark ? 'rgba(0,0,0,0.55)' : 'rgba(15, 23, 42, 0.08)';
          ctx.shadowBlur = 22;
          ctx.shadowOffsetY = 8;
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.78)';
          ctx.beginPath();
          ctx.roundRect(lay.dockLeft, lay.dockCy - lay.dockH / 2, lay.dockW, lay.dockH, lay.dockH / 2);
          ctx.fill();
          ctx.restore();

          ctx.save();
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.14)' : 'rgba(15,23,42,0.07)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.roundRect(lay.dockLeft, lay.dockCy - lay.dockH / 2, lay.dockW, lay.dockH, lay.dockH / 2);
          ctx.stroke();

          // Focused soft blue under-glow clipped strictly inside the dock tray behind active thumb
          ctx.beginPath();
          ctx.roundRect(lay.dockLeft, lay.dockCy - lay.dockH / 2, lay.dockW, lay.dockH, lay.dockH / 2);
          ctx.clip();
          const glow = ctx.createRadialGradient(thumbX, lay.dockCy, 4, thumbX, lay.dockCy, lay.segW * 0.72);
          glow.addColorStop(0, accent + (dark ? '44' : '2a'));
          glow.addColorStop(1, accent + '00');
          ctx.fillStyle = glow;
          ctx.fillRect(lay.dockLeft, lay.dockCy - lay.dockH / 2, lay.dockW, lay.dockH);

          // Subtle vertical dividers between segments
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.08)';
          for (let i = 1; i < 4; i++) {
            const dx = lay.dockLeft + i * lay.segW;
            const distFromThumb = Math.abs(dx - thumbX);
            if (distFromThumb > lay.segW * 0.56) {
              ctx.beginPath();
              ctx.moveTo(dx, lay.dockCy - lay.dockH * 0.16);
              ctx.lineTo(dx, lay.dockCy + lay.dockH * 0.16);
              ctx.stroke();
            }
          }
          ctx.restore();
        });

        // 2) WebGL2 SDF Physical Liquid Glass Specimen Card + Gliding Pill Thumb
        const cardR = Math.min(30, lay.cardH * 0.18);
        surface.render([
          { x: lay.cx, y: lay.cardCy, w: lay.cardW, h: lay.cardH, r: cardR },
          { x: thumbX, y: lay.dockCy, w: thumbW, h: thumbH, r: thumbH / 2, stretchX: stretch },
        ], {
          time: elapsed,
          dark,
          smoothK: 0.0,
          bevelWidth: 0.052,
          refract: Number(FORMA.params.refract ?? 0.026),
          dispersion: Number(FORMA.params.dispersion ?? 0.004),
          blurRadius: 1.5,
          tintAlpha: dark ? 0.24 : 0.56,
          accent,
          glowColor: accent,
          glowStrength: dark ? 0.28 : 0.0,
        });

        // 3) Crisp Foreground Overlay: sculpted bevels, Hero "Aa", progress bar, weight badge, dock numbers
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        // Sculpted 3D Liquid Glass bevel rim on Hero Specimen Card
        const cLeft = lay.cx - lay.cardW / 2;
        const cTop = lay.cardCy - lay.cardH / 2;
        const rimG = fgCtx.createLinearGradient(cLeft, cTop, cLeft, cTop + lay.cardH);
        if (dark) {
          rimG.addColorStop(0, 'rgba(255,255,255,0.44)');
          rimG.addColorStop(0.5, 'rgba(255,255,255,0.12)');
          rimG.addColorStop(1, 'rgba(255,255,255,0.26)');
        } else {
          rimG.addColorStop(0, 'rgba(255,255,255,0.98)');
          rimG.addColorStop(0.5, 'rgba(226,232,240,0.45)');
          rimG.addColorStop(1, 'rgba(255,255,255,0.94)');
        }
        fgCtx.strokeStyle = rimG;
        fgCtx.lineWidth = 2.4;
        fgCtx.beginPath();
        fgCtx.roundRect(cLeft + 1.2, cTop + 1.2, lay.cardW - 2.4, lay.cardH - 2.4, cardR - 1);
        fgCtx.stroke();

        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.08)' : 'rgba(148,163,184,0.16)';
        fgCtx.lineWidth = 1;
        fgCtx.beginPath();
        fgCtx.roundRect(cLeft + 6, cTop + 6, lay.cardW - 12, lay.cardH - 12, Math.max(4, cardR - 5));
        fgCtx.stroke();

        // Crisp specular rim on gliding dock pill thumb
        const twDraw = thumbW * stretch;
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.52)' : 'rgba(255,255,255,0.98)';
        fgCtx.lineWidth = 1.8;
        fgCtx.beginPath();
        fgCtx.roundRect(thumbX - twDraw / 2 + 1, lay.dockCy - thumbH / 2 + 1, twDraw - 2, thumbH - 2, thumbH / 2);
        fgCtx.stroke();

        // Hero "Aa" glyph with continuous optical weight
        const heroSize = Math.max(58, Math.min(118, lay.cardH * 0.56));
        const cssW = Math.round(weight / 100) * 100;
        const heroY = lay.cardCy - lay.cardH * 0.11;
        const ink = dark ? '#f8fafc' : '#111827';

        fgCtx.save();
        fgCtx.font = cssW + ' ' + heroSize + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
        fgCtx.textAlign = 'center';
        fgCtx.textBaseline = 'middle';
        fgCtx.fillStyle = ink;
        fgCtx.fillText('Aa', lay.cx, heroY);

        // Fine sub-pixel continuous weight interpolation for buttery morphs
        const extraStroke = Math.max(0, (weight - 400) / 400) * (heroSize * 0.032);
        if (extraStroke > 0.08) {
          fgCtx.lineJoin = 'round';
          fgCtx.lineWidth = extraStroke;
          fgCtx.strokeStyle = ink;
          fgCtx.strokeText('Aa', lay.cx, heroY);
        }
        fgCtx.restore();

        // Sleek weight progress bar below "Aa"
        const barW = Math.min(148, lay.cardW * 0.28);
        const barH = 4;
        const barX = lay.cx - barW / 2;
        const barY = lay.cardCy + lay.cardH * 0.21;
        fgCtx.fillStyle = dark ? 'rgba(255,255,255,0.14)' : 'rgba(15,23,42,0.10)';
        fgCtx.beginPath();
        fgCtx.roundRect(barX, barY, barW, barH, 2);
        fgCtx.fill();

        const fillW = Math.max(10, barW * (0.14 + norm * 0.86));
        fgCtx.fillStyle = accent;
        fgCtx.beginPath();
        fgCtx.roundRect(barX, barY, fillW, barH, 2);
        fgCtx.fill();

        // Status readout: "● 600 · Semibold"
        const subSize = Math.max(13.5, Math.min(17.5, lay.cardH * 0.088));
        const numStr = String(Math.round(weight / 10) * 10);
        const nameStr = ' · ' + stopInfo.name;
        fgCtx.textBaseline = 'middle';
        fgCtx.textAlign = 'left';

        fgCtx.font = '700 ' + subSize + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        const nw = fgCtx.measureText(numStr).width;
        fgCtx.font = '500 ' + subSize + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        const tw = fgCtx.measureText(nameStr).width;
        const lineY = lay.cardCy + lay.cardH * 0.355;
        const startX = lay.cx - (14 + nw + tw) * 0.5;

        fgCtx.fillStyle = accent;
        fgCtx.beginPath();
        fgCtx.arc(startX + 4, lineY, 4, 0, Math.PI * 2);
        fgCtx.fill();

        fgCtx.font = '700 ' + subSize + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        fgCtx.fillStyle = dark ? '#f8fafc' : '#111827';
        fgCtx.fillText(numStr, startX + 14, lineY);

        fgCtx.font = '500 ' + subSize + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        fgCtx.fillStyle = dark ? 'rgba(226,232,240,0.60)' : '#6b7280';
        fgCtx.fillText(nameStr, startX + 14 + nw, lineY);

        // Crisp numbers inside the 4 dock segments
        const dockFont = Math.max(14, Math.min(17.5, lay.dockH * 0.30));
        fgCtx.textAlign = 'center';
        fgCtx.textBaseline = 'middle';
        for (let i = 0; i < 4; i++) {
          const sx0 = lay.dockLeft + (i + 0.5) * lay.segW;
          const dist = Math.abs(fIdx - i);
          const activeAmt = FORMA.clamp(1 - dist * 1.4, 0, 1);
          fgCtx.font = (activeAmt > 0.5 ? '700 ' : '500 ') + dockFont + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          if (activeAmt > 0.4) {
            fgCtx.fillStyle = accent;
          } else {
            fgCtx.fillStyle = dark ? 'rgba(255,255,255,0.48)' : '#64748b';
          }
          fgCtx.fillText(String(STOPS[i].val), sx0, lay.dockCy + 0.5);
        }

        fgCtx.restore();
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
    summaryZh: '纯净画廊级轨道光源触控盘，拖拽温暖发光太阳玻璃球沿指南针轨道公转，实时投射柔和多层物理方向阴影与暖金边缘高光。',
    summaryEn: 'Pure gallery orbital light pad where a luminous sun orb casts realistic multi-layer directional shadows and warm rim highlights onto a floating glass card.',
    tags: ['液态玻璃', '苹果风', 'WebGL2'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '光源色温', labelEn: 'Light Color', type: 'color', defaultValue: '#f59e0b' },
      { key: 'shadowDepth', labelZh: '阴影深度', labelEn: 'Shadow Depth', type: 'range', defaultValue: 1.0, min: 0.4, max: 1.6, step: 0.05 },
      { key: 'refract', labelZh: '折射强度', labelEn: 'Refraction', type: 'range', defaultValue: 0.026, min: 0.01, max: 0.06, step: 0.002 },
    ],
    designNotes: {
      intentZh: '以极简纯净画廊表现真实点光源对悬浮液态玻璃卡的物理投影、边缘受光面与内嵌方位盘反馈。',
      intentEn: 'Demonstrates physical directional umbra, penumbra, warm rim sheen, and an embedded azimuth dial on a pure gallery stage.',
      useCasesZh: ['3D 阴影令牌生成器', '空间卡片材质调试器', '光线角度控制控件'],
      useCasesEn: ['3D elevation token builders', 'Spatial card material inspectors', 'Directional lighting controls'],
      engineeringZh: ['沿指南针轨道拖拽的暖金太阳光学球', '光源反方向双层物理本影与半影计算', '卡片内置迷你方位圆盘与实时光区文案'],
      engineeringEn: ['Orbital golden glass sun handle on calibrated compass ring', 'Dual-layer physical umbra & penumbra opposite light azimuth', 'Embedded specular dial with live Key/Top/Fill/Rim zone labels'],
    },
    html: `<div class="gl-wrap"><canvas class="gl-canvas" id="gl"></canvas><canvas class="fg-canvas" id="fg"></canvas></div>`,
    css: `
      .gl-wrap { position: relative; width: 100%; height: 100%; overflow: hidden; }
      .gl-canvas, .fg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
      .gl-canvas { cursor: grab; touch-action: none; }
      .gl-canvas.dragging { cursor: grabbing; }
      .fg-canvas { pointer-events: none; }
    `,
    js: `
      const canvas = document.getElementById('gl');
      const fg = document.getElementById('fg');
      const fgCtx = fg.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(stage, 2500);

      // Angle in radians: 0 = left (-x), PI/2 = top (-y), PI = right (+x), so display degrees: 45=top-left, 90=top, 135=top-right
      const angleSpring = new FORMA.Spring(Math.PI * 0.25, { stiffness: 150, damping: 20 });
      let dims = surface.resize();
      let dragging = false;

      function syncFgSize() {
        const dpr = dims.dpr || 1;
        const fw = Math.max(1, Math.round(dims.width * dpr));
        const fh = Math.max(1, Math.round(dims.height * dpr));
        if (fg.width !== fw || fg.height !== fh) {
          fg.width = fw;
          fg.height = fh;
        }
      }
      syncFgSize();

      function getLayout(w, h) {
        const cardSize = Math.min(w * 0.40, h * 0.52, 276);
        const orbitR = cardSize * 0.78;
        const cx = w * 0.5;
        const cy = h * 0.5;
        return { cardSize, orbitR, cx, cy };
      }

      function setAngleFromPointer(clientX, clientY) {
        const rect = canvas.getBoundingClientRect();
        const px = clientX - rect.left;
        const py = clientY - rect.top;
        const lay = getLayout(dims.width, dims.height);
        // Convert screen vector to compass angle where 0 = left, PI/2 = top, PI = right
        const raw = Math.atan2(-(py - lay.cy), -(px - lay.cx));
        // Unwrap nearest equivalent angle to avoid spring spin-around
        let cur = angleSpring.value;
        let diff = raw - (cur % (Math.PI * 2));
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        angleSpring.set(cur + diff);
      }

      canvas.addEventListener('pointerdown', (e) => {
        dragging = true;
        canvas.classList.add('dragging');
        canvas.setPointerCapture(e.pointerId);
        idle.markInput();
        setAngleFromPointer(e.clientX, e.clientY);
      });
      canvas.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        idle.markInput();
        setAngleFromPointer(e.clientX, e.clientY);
      });
      function stopDrag() {
        dragging = false;
        canvas.classList.remove('dragging');
      }
      canvas.addEventListener('pointerup', stopDrag);
      canvas.addEventListener('pointercancel', stopDrag);

      const ro = new ResizeObserver(() => {
        dims = surface.resize();
        syncFgSize();
      });
      ro.observe(canvas);

      function getLightZone(deg) {
        if (deg >= 20 && deg < 68) return 'Key Light';
        if (deg >= 68 && deg < 112) return 'Top Light';
        if (deg >= 112 && deg < 165) return 'Fill Light';
        if (deg >= 165 && deg < 220) return 'Side Light';
        if (deg >= 220 && deg < 320) return 'Rim Light';
        return 'Key Light';
      }

      FORMA.createLoop(({ dt, elapsed }) => {
        const w = dims.width, h = dims.height, dpr = dims.dpr;
        const lay = getLayout(w, h);
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#f59e0b');
        const depth = Number(FORMA.params.shadowDepth ?? 1.0);

        if (idle.idle) {
          // Starts at 45° Key Light (top-left) at t=0.45s, then glides smoothly clockwise around the compass
          const phase = Math.max(0, elapsed - 0.35);
          const a = Math.PI * 0.25 + phase * 0.85;
          angleSpring.set(a);
        }

        const ang = angleSpring.step(dt);
        // Unit vector pointing FROM center TO light orb
        const lx = -Math.cos(ang);
        const ly = -Math.sin(ang);
        const orbX = lay.cx + lx * lay.orbitR;
        const orbY = lay.cy + ly * lay.orbitR;

        const deg = Math.round(((ang * 180) / Math.PI % 360 + 360) % 360);
        const zone = getLightZone(deg);

        // Directional cast shadow vector (strictly opposite the light orb)
        const shX = -lx * 28 * depth;
        const shY = -ly * 28 * depth;

        // 1) Pure gallery stage + orbital compass + warm sun bloom + physical directional shadow
        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050508' : '#ffffff';
          ctx.fillRect(0, 0, bw, bh);

          // Warm sunlit golden ambient bloom radiating tightly from sun orb
          const bloom = ctx.createRadialGradient(orbX, orbY, 4, orbX, orbY, lay.orbitR * 0.92);
          bloom.addColorStop(0, dark ? 'rgba(250, 204, 21, 0.38)' : 'rgba(250, 204, 21, 0.34)');
          bloom.addColorStop(0.36, dark ? 'rgba(245, 158, 11, 0.14)' : 'rgba(251, 191, 36, 0.14)');
          bloom.addColorStop(1, 'rgba(251, 191, 36, 0)');
          ctx.fillStyle = bloom;
          ctx.fillRect(0, 0, bw, bh);

          // Crisp orbital compass ring & 8 cardinal/diagonal micro ticks
          ctx.save();
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.10)';
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.arc(lay.cx, lay.cy, lay.orbitR, 0, Math.PI * 2);
          ctx.stroke();

          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.22)' : 'rgba(15,23,42,0.20)';
          ctx.lineWidth = 1.2;
          for (let i = 0; i < 8; i++) {
            const ta = (i * Math.PI) / 4;
            const len = (i % 2 === 0) ? 5 : 3;
            const r0 = lay.orbitR - len;
            const r1 = lay.orbitR + len;
            ctx.beginPath();
            ctx.moveTo(lay.cx + Math.cos(ta) * r0, lay.cy + Math.sin(ta) * r0);
            ctx.lineTo(lay.cx + Math.cos(ta) * r1, lay.cy + Math.sin(ta) * r1);
            ctx.stroke();
          }
          ctx.restore();

          // Deep soft directional penumbra shadow cast opposite light orb
          ctx.save();
          ctx.shadowColor = dark ? 'rgba(0,0,0,0.92)' : 'rgba(15,23,42,0.27)';
          ctx.shadowBlur = 38 * depth;
          ctx.shadowOffsetX = shX;
          ctx.shadowOffsetY = shY;
          ctx.fillStyle = dark ? '#11131a' : '#ffffff';
          ctx.beginPath();
          ctx.roundRect(lay.cx - lay.cardSize / 2, lay.cy - lay.cardSize / 2, lay.cardSize, lay.cardSize, lay.cardSize * 0.22);
          ctx.fill();
          ctx.restore();

          // Tight contact umbra shadow
          ctx.save();
          ctx.shadowColor = dark ? 'rgba(0,0,0,0.94)' : 'rgba(15,23,42,0.18)';
          ctx.shadowBlur = 15 * depth;
          ctx.shadowOffsetX = shX * 0.48;
          ctx.shadowOffsetY = shY * 0.48;
          ctx.fillStyle = dark ? '#12151e' : '#ffffff';
          ctx.beginPath();
          ctx.roundRect(lay.cx - lay.cardSize / 2, lay.cy - lay.cardSize / 2, lay.cardSize, lay.cardSize, lay.cardSize * 0.22);
          ctx.fill();
          ctx.restore();
        });

        // 2) WebGL2 SDF Physical Liquid Glass Card + Orbiting Sun Glass Orb
        const orbR = Math.max(16, Math.min(24, lay.cardSize * 0.105));
        surface.render([
          { x: lay.cx, y: lay.cy, w: lay.cardSize, h: lay.cardSize, r: lay.cardSize * 0.22 },
          { x: orbX, y: orbY, r: orbR, circle: true },
        ], {
          time: elapsed,
          dark,
          smoothK: 0.0,
          bevelWidth: 0.052,
          refract: Number(FORMA.params.refract ?? 0.026),
          dispersion: 0.0034,
          blurRadius: 1.5,
          tintAlpha: dark ? 0.26 : 0.60,
          accent,
          glowColor: accent,
          glowStrength: dark ? 0.34 : 0.0,
        });

        // 3) Crisp Foreground Overlay: directional rim sheen, embedded 3D dial, degree readout, glowing sun core
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        // Directional specular rim highlight facing the light orb + sculpted glass bevel
        const cLeft = lay.cx - lay.cardSize / 2;
        const cTop = lay.cy - lay.cardSize / 2;
        const cRad = lay.cardSize * 0.22;
        const rimGrad = fgCtx.createLinearGradient(
          lay.cx + lx * lay.cardSize * 0.65,
          lay.cy + ly * lay.cardSize * 0.65,
          lay.cx - lx * lay.cardSize * 0.65,
          lay.cy - ly * lay.cardSize * 0.65
        );
        rimGrad.addColorStop(0, dark ? (accent + 'cc') : '#fef08a');
        rimGrad.addColorStop(0.28, dark ? 'rgba(255,255,255,0.34)' : 'rgba(255,255,255,0.98)');
        rimGrad.addColorStop(0.72, dark ? 'rgba(255,255,255,0.08)' : 'rgba(203,213,225,0.55)');
        rimGrad.addColorStop(1, dark ? 'rgba(255,255,255,0.04)' : 'rgba(148,163,184,0.32)');
        fgCtx.strokeStyle = rimGrad;
        fgCtx.lineWidth = 2.4;
        fgCtx.beginPath();
        fgCtx.roundRect(cLeft + 1.2, cTop + 1.2, lay.cardSize - 2.4, lay.cardSize - 2.4, cRad - 1);
        fgCtx.stroke();

        // Subtle inner glass bevel contour
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.07)' : 'rgba(148,163,184,0.16)';
        fgCtx.lineWidth = 1;
        fgCtx.beginPath();
        fgCtx.roundRect(cLeft + 6, cTop + 6, lay.cardSize - 12, lay.cardSize - 12, Math.max(4, cRad - 5));
        fgCtx.stroke();

        // Embedded 3D spherical dial inside card
        const dialR = lay.cardSize * 0.145;
        const dialY = lay.cy - lay.cardSize * 0.085;
        const ringR = dialR + 7;

        // Subtle outer compass groove around center sphere
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.12)' : 'rgba(148,163,184,0.28)';
        fgCtx.lineWidth = 1.2;
        fgCtx.beginPath();
        fgCtx.arc(lay.cx, dialY, ringR, 0, Math.PI * 2);
        fgCtx.stroke();

        fgCtx.save();
        fgCtx.shadowColor = dark ? 'rgba(0,0,0,0.60)' : 'rgba(15,23,42,0.18)';
        fgCtx.shadowBlur = 12;
        fgCtx.shadowOffsetX = -lx * 5;
        fgCtx.shadowOffsetY = -ly * 5;
        const dialGrad = fgCtx.createRadialGradient(
          lay.cx + lx * dialR * 0.48, dialY + ly * dialR * 0.48, dialR * 0.08,
          lay.cx, dialY, dialR
        );
        if (dark) {
          dialGrad.addColorStop(0, 'rgba(255,255,255,0.42)');
          dialGrad.addColorStop(0.55, 'rgba(51,65,85,0.82)');
          dialGrad.addColorStop(1, 'rgba(15,23,42,0.92)');
        } else {
          dialGrad.addColorStop(0, '#ffffff');
          dialGrad.addColorStop(0.65, '#f1f5f9');
          dialGrad.addColorStop(1, '#d8e2ee');
        }
        fgCtx.fillStyle = dialGrad;
        fgCtx.beginPath();
        fgCtx.arc(lay.cx, dialY, dialR, 0, Math.PI * 2);
        fgCtx.fill();
        fgCtx.restore();

        // Warm directional highlight arc + indicator dot on the dial groove pointing toward light
        const dirAngle = Math.atan2(ly, lx);
        fgCtx.strokeStyle = accent;
        fgCtx.lineWidth = 2.4;
        fgCtx.lineCap = 'round';
        fgCtx.beginPath();
        fgCtx.arc(lay.cx, dialY, ringR, dirAngle - 0.42, dirAngle + 0.42);
        fgCtx.stroke();

        fgCtx.fillStyle = accent;
        fgCtx.beginPath();
        fgCtx.arc(lay.cx + Math.cos(dirAngle) * ringR, dialY + Math.sin(dirAngle) * ringR, 3, 0, Math.PI * 2);
        fgCtx.fill();

        // Crisp degree + zone label inside lower half of card
        const fs = Math.max(13, Math.min(17.5, lay.cardSize * 0.082));
        const degStr = deg + '°';
        const zoneStr = ' · ' + zone;
        fgCtx.textBaseline = 'middle';
        fgCtx.textAlign = 'left';

        fgCtx.font = '700 ' + fs + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        const dw = fgCtx.measureText(degStr).width;
        fgCtx.font = '500 ' + fs + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        const zw = fgCtx.measureText(zoneStr).width;
        const tx = lay.cx - (dw + zw) * 0.5;
        const ty = lay.cy + lay.cardSize * 0.245;

        fgCtx.font = '700 ' + fs + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        fgCtx.fillStyle = dark ? '#f8fafc' : '#111827';
        fgCtx.fillText(degStr, tx, ty);

        fgCtx.font = '500 ' + fs + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        fgCtx.fillStyle = dark ? 'rgba(226,232,240,0.62)' : '#6b7280';
        fgCtx.fillText(zoneStr, tx + dw, ty);

        // Luminous warm sunlit glass orb foreground specular details
        fgCtx.save();
        fgCtx.shadowColor = 'rgba(245, 158, 11, 0.42)';
        fgCtx.shadowBlur = 16;
        const orbGrad = fgCtx.createRadialGradient(
          orbX - orbR * 0.25, orbY - orbR * 0.28, orbR * 0.08,
          orbX, orbY, orbR
        );
        orbGrad.addColorStop(0, '#ffffff');
        orbGrad.addColorStop(0.35, '#fef08a');
        orbGrad.addColorStop(0.75, '#facc15');
        orbGrad.addColorStop(1, accent);
        fgCtx.fillStyle = orbGrad;
        fgCtx.beginPath();
        fgCtx.arc(orbX, orbY, orbR * 0.84, 0, Math.PI * 2);
        fgCtx.fill();
        fgCtx.restore();

        fgCtx.strokeStyle = 'rgba(255,255,255,0.96)';
        fgCtx.lineWidth = 1.8;
        fgCtx.beginPath();
        fgCtx.arc(orbX, orbY, orbR * 0.94, 0, Math.PI * 2);
        fgCtx.stroke();

        fgCtx.restore();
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
    summaryZh: '锐利几何艺术底卡叠放可实时调节 0px–24px 光学高斯模糊的悬浮液态玻璃面板，配合底部折射圆珠滑杆精准控深。',
    summaryEn: 'Overlapping frosted Liquid Glass pane dynamically varying optical blur depth (0px–24px) over vivid geometric artwork with a refractive glass scrubber.',
    tags: ['液态玻璃', '苹果风', 'WebGL2'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '光学强调色', labelEn: 'Optical Accent', type: 'color', defaultValue: '#0088ff' },
      { key: 'refract', labelZh: '折射强度', labelEn: 'Refraction', type: 'range', defaultValue: 0.030, min: 0.01, max: 0.06, step: 0.002 },
      { key: 'dispersion', labelZh: '色散强度', labelEn: 'Dispersion', type: 'range', defaultValue: 0.005, min: 0.001, max: 0.014, step: 0.001 },
    ],
    designNotes: {
      intentZh: '以左右错位叠卡直觉对比原始几何图形与动态毛玻璃模糊（0px 到 24px）的视觉通透度。',
      intentEn: 'Uses an offset dual-card overlap to cleanly contrast crisp vector geometry against live 0px–24px frosted blur.',
      useCasesZh: ['毛玻璃材质参数面板', '相机景深模拟控件', '设计系统模糊规范'],
      useCasesEn: ['Frosted material parameter panels', 'Camera depth-of-field scrubbers', 'Design system blur token demos'],
      engineeringZh: ['离屏锐利几何底卡与动态高斯模糊叠加面板', 'WebGL2 折射面板边框与底部光学滑珠双图元', '悬浮 Blur · Npx 锐利标签独立前景层'],
      engineeringEn: ['Crisp geometric reference card overlapped by live Gaussian-blurred glass pane', 'Dual WebGL2 SDF glass pane and circular scrubber thumb', 'Razor-sharp foreground Blur · Npx pill badge'],
    },
    html: `<div class="gl-wrap"><canvas class="gl-canvas" id="gl"></canvas><canvas class="fg-canvas" id="fg"></canvas></div>`,
    css: `
      .gl-wrap { position: relative; width: 100%; height: 100%; overflow: hidden; }
      .gl-canvas, .fg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
      .gl-canvas { cursor: ew-resize; touch-action: none; }
      .fg-canvas { pointer-events: none; }
    `,
    js: `
      const canvas = document.getElementById('gl');
      const fg = document.getElementById('fg');
      const fgCtx = fg.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(stage, 2400);

      const blurSpring = new FORMA.Spring(14, { stiffness: 185, damping: 23 });
      const thumbScale = new FORMA.Spring(1, { stiffness: 320, damping: 22 });
      let dims = surface.resize();
      let dragging = false;

      function syncFgSize() {
        const dpr = dims.dpr || 1;
        const fw = Math.max(1, Math.round(dims.width * dpr));
        const fh = Math.max(1, Math.round(dims.height * dpr));
        if (fg.width !== fw || fg.height !== fh) {
          fg.width = fw;
          fg.height = fh;
        }
      }
      syncFgSize();

      function getLayout(w, h) {
        const totalW = Math.min(w * 0.78, h * 1.18, 610);
        const dockH = Math.max(50, Math.min(64, h * 0.115));
        const gap = Math.max(20, Math.min(34, h * 0.055));
        const glassH = Math.min(totalW * 0.49, h * 0.52, 286);
        const refH = glassH * 0.86;
        const refW = totalW * 0.56;
        const glassW = totalW * 0.62;
        const topY = (h - (glassH + gap + dockH)) * 0.5;
        const cx = w * 0.5;

        const refLeft = cx - totalW * 0.5;
        const refTop = topY + (glassH - refH) * 0.5;
        const glassLeft = cx + totalW * 0.5 - glassW;
        const glassTop = topY;

        const dockW = totalW;
        const dockLeft = cx - dockW * 0.5;
        const dockCy = topY + glassH + gap + dockH * 0.5;
        const trackPad = Math.max(58, dockW * 0.15);
        const trackLeft = dockLeft + trackPad;
        const trackW = dockW - trackPad * 2;
        return {
          totalW, cx, refLeft, refTop, refW, refH,
          glassLeft, glassTop, glassW, glassH,
          dockLeft, dockW, dockH, dockCy, trackLeft, trackW
        };
      }

      function drawGeometryScene(ctx, lay, dark, accent) {
        const sx = lay.refLeft;
        const sy = lay.glassTop;
        const sw = lay.totalW;
        const sh = lay.glassH;

        // Clean white/obsidian inner art canvas with subtle architectural grid
        ctx.fillStyle = dark ? '#11141f' : '#ffffff';
        ctx.fillRect(sx - 40, sy - 40, sw + 80, sh + 80);

        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.055)' : 'rgba(15,23,42,0.045)';
        ctx.lineWidth = 1;
        const step = Math.max(14, Math.round(sh * 0.11));
        ctx.beginPath();
        for (let gx = sx; gx <= sx + sw; gx += step) {
          ctx.moveTo(gx, sy); ctx.lineTo(gx, sy + sh);
        }
        for (let gy = sy; gy <= sy + sh; gy += step) {
          ctx.moveTo(sx, gy); ctx.lineTo(sx + sw, gy);
        }
        ctx.stroke();

        // 1) Vivid Cobalt Blue Circle positioned right across the glass seam
        const circleX = sx + sw * 0.34;
        const circleY = sy + sh * 0.52;
        const circleR = sh * 0.285;
        const blueGrad = ctx.createLinearGradient(circleX - circleR, circleY - circleR, circleX + circleR, circleY + circleR);
        blueGrad.addColorStop(0, '#1d9bf0');
        blueGrad.addColorStop(1, accent);
        ctx.fillStyle = blueGrad;
        ctx.beginPath();
        ctx.arc(circleX, circleY, circleR, 0, Math.PI * 2);
        ctx.fill();

        // 2) Tilted Vivid Emerald Green Capsule bar across upper-right
        ctx.save();
        ctx.translate(sx + sw * 0.57, sy + sh * 0.29);
        ctx.rotate(-0.22);
        const capW = sw * 0.38;
        const capH = sh * 0.18;
        const greenGrad = ctx.createLinearGradient(-capW / 2, 0, capW / 2, 0);
        greenGrad.addColorStop(0, '#4ade80');
        greenGrad.addColorStop(1, '#22c55e');
        ctx.fillStyle = greenGrad;
        ctx.beginPath();
        ctx.roundRect(-capW / 2, -capH / 2, capW, capH, capH / 2);
        ctx.fill();
        ctx.restore();

        // 3) Rounded Warm Amber Triangle in lower-right
        const tx = sx + sw * 0.72;
        const ty = sy + sh * 0.66;
        const tr = sh * 0.22;
        ctx.save();
        ctx.fillStyle = '#fb923c';
        const triGrad = ctx.createLinearGradient(tx, ty - tr, tx, ty + tr);
        triGrad.addColorStop(0, '#fbbf24');
        triGrad.addColorStop(1, '#f97316');
        ctx.fillStyle = triGrad;
        ctx.lineJoin = 'round';
        ctx.lineWidth = Math.max(8, tr * 0.34);
        ctx.strokeStyle = triGrad;
        ctx.beginPath();
        ctx.moveTo(tx, ty - tr * 0.85);
        ctx.lineTo(tx + tr * 0.92, ty + tr * 0.68);
        ctx.lineTo(tx - tr * 0.92, ty + tr * 0.68);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      function setFromClientX(clientX) {
        const rect = canvas.getBoundingClientRect();
        const px = clientX - rect.left;
        const lay = getLayout(dims.width, dims.height);
        const norm = FORMA.clamp((px - lay.trackLeft) / lay.trackW, 0, 1);
        blurSpring.set(norm * 24);
      }

      canvas.addEventListener('pointerdown', (e) => {
        dragging = true;
        canvas.setPointerCapture(e.pointerId);
        thumbScale.set(1.12);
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
        thumbScale.set(1);
      }
      canvas.addEventListener('pointerup', endDrag);
      canvas.addEventListener('pointercancel', endDrag);

      const ro = new ResizeObserver(() => {
        dims = surface.resize();
        syncFgSize();
      });
      ro.observe(canvas);

      FORMA.createLoop(({ dt, elapsed }) => {
        const w = dims.width, h = dims.height, dpr = dims.dpr;
        const lay = getLayout(w, h);
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#0088ff');

        if (idle.idle) {
          // Starts cleanly near 14px at t=0.45s, dips to 0px, rises to 23px
          const phase = Math.max(0, elapsed - 0.42);
          const wave = 0.58 - 0.56 * Math.sin(phase * 1.18);
          blurSpring.set(FORMA.clamp(wave, 0, 1) * 24);
        }

        const blurPx = FORMA.clamp(blurSpring.step(dt), 0, 24);
        const ts = thumbScale.step(dt);
        const norm = blurPx / 24;
        const thumbX = lay.trackLeft + norm * lay.trackW;
        const thumbR = Math.max(18, Math.min(25, lay.dockH * 0.44)) * ts;

        // 1) Bake pure gallery stage + sharp reference card + blurred right glass content + slider dock
        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050508' : '#f4f6fa';
          ctx.fillRect(0, 0, bw, bh);

          // Left Crisp Reference Card with soft elevation shadow
          ctx.save();
          ctx.shadowColor = dark ? 'rgba(0,0,0,0.62)' : 'rgba(15,23,42,0.10)';
          ctx.shadowBlur = 26;
          ctx.shadowOffsetY = 9;
          ctx.fillStyle = dark ? '#11141f' : '#ffffff';
          ctx.beginPath();
          ctx.roundRect(lay.refLeft, lay.refTop, lay.refW, lay.refH, 24);
          ctx.fill();
          ctx.restore();

          ctx.save();
          ctx.beginPath();
          ctx.roundRect(lay.refLeft, lay.refTop, lay.refW, lay.refH, 24);
          ctx.clip();
          drawGeometryScene(ctx, lay, dark, accent);
          ctx.restore();

          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.06)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.roundRect(lay.refLeft, lay.refTop, lay.refW, lay.refH, 24);
          ctx.stroke();

          // Elevation drop shadow under right overlapping glass pane
          ctx.save();
          ctx.shadowColor = dark ? 'rgba(0,0,0,0.70)' : 'rgba(15,23,42,0.14)';
          ctx.shadowBlur = 32;
          ctx.shadowOffsetY = 12;
          ctx.fillStyle = dark ? '#11141f' : '#ffffff';
          ctx.beginPath();
          ctx.roundRect(lay.glassLeft, lay.glassTop, lay.glassW, lay.glassH, 28);
          ctx.fill();
          ctx.restore();

          // Right Overlapping Frosted Pane (dynamically blurred artwork baked right under the WebGL2 glass lens!)
          ctx.save();
          ctx.beginPath();
          ctx.roundRect(lay.glassLeft, lay.glassTop, lay.glassW, lay.glassH, 28);
          ctx.clip();
          ctx.filter = blurPx > 0.2 ? ('blur(' + (blurPx * 1.32).toFixed(1) + 'px)') : 'none';
          drawGeometryScene(ctx, lay, dark, accent);
          ctx.filter = 'none';
          ctx.restore();

          // Bottom Slider Pill Dock
          ctx.save();
          ctx.shadowColor = dark ? 'rgba(0,0,0,0.52)' : 'rgba(15,23,42,0.08)';
          ctx.shadowBlur = 22;
          ctx.shadowOffsetY = 7;
          ctx.fillStyle = dark ? 'rgba(24,26,34,0.88)' : 'rgba(255,255,255,0.92)';
          ctx.beginPath();
          ctx.roundRect(lay.dockLeft, lay.dockCy - lay.dockH / 2, lay.dockW, lay.dockH, lay.dockH / 2);
          ctx.fill();
          ctx.restore();

          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.07)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.roundRect(lay.dockLeft, lay.dockCy - lay.dockH / 2, lay.dockW, lay.dockH, lay.dockH / 2);
          ctx.stroke();

          // Slider track & active fill (drawn in bg so the WebGL2 circular thumb optically refracts the seam!)
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.14)' : 'rgba(15,23,42,0.10)';
          ctx.beginPath();
          ctx.roundRect(lay.trackLeft, lay.dockCy - 4, lay.trackW, 8, 4);
          ctx.fill();

          const fillW = Math.max(6, thumbX - lay.trackLeft);
          ctx.fillStyle = accent;
          ctx.beginPath();
          ctx.roundRect(lay.trackLeft, lay.dockCy - 4, fillW, 8, 4);
          ctx.fill();

          // Subtle track calibration dots
          for (let i = 1; i <= 3; i++) {
            const dx = lay.trackLeft + (i / 4) * lay.trackW;
            ctx.fillStyle = dx < thumbX ? 'rgba(255,255,255,0.72)' : (dark ? 'rgba(255,255,255,0.22)' : 'rgba(15,23,42,0.18)');
            ctx.beginPath();
            ctx.arc(dx, lay.dockCy, 1.7, 0, Math.PI * 2);
            ctx.fill();
          }
        });

        // 2) WebGL2 SDF Physical Liquid Glass Pane + Circular Refracting Scrubber Thumb
        surface.render([
          { x: lay.glassLeft + lay.glassW / 2, y: lay.glassTop + lay.glassH / 2, w: lay.glassW, h: lay.glassH, r: 28 },
          { x: thumbX, y: lay.dockCy, r: thumbR, circle: true },
        ], {
          time: elapsed,
          dark,
          smoothK: 0.0,
          bevelWidth: 0.048,
          refract: Number(FORMA.params.refract ?? 0.030),
          dispersion: Number(FORMA.params.dispersion ?? 0.005),
          blurRadius: 1.0,
          tintAlpha: dark ? 0.14 : 0.22,
          accent,
          glowColor: accent,
          glowStrength: dark ? 0.24 : 0.0,
        });

        // 3) Crisp Foreground Overlay: sculpted double-rim glass bevel, "● Blur · 14px" pill badge, dock labels
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        // Sculpted 3D Liquid Glass outer rim + inner lip on the overlapping frosted pane
        const gRim = fgCtx.createLinearGradient(lay.glassLeft, lay.glassTop, lay.glassLeft + lay.glassW, lay.glassTop + lay.glassH);
        if (dark) {
          gRim.addColorStop(0, 'rgba(255,255,255,0.52)');
          gRim.addColorStop(0.5, 'rgba(255,255,255,0.16)');
          gRim.addColorStop(1, 'rgba(255,255,255,0.34)');
        } else {
          gRim.addColorStop(0, 'rgba(255,255,255,0.98)');
          gRim.addColorStop(0.5, 'rgba(255,255,255,0.62)');
          gRim.addColorStop(1, 'rgba(255,255,255,0.94)');
        }
        fgCtx.strokeStyle = gRim;
        fgCtx.lineWidth = 2.4;
        fgCtx.beginPath();
        fgCtx.roundRect(lay.glassLeft + 1.2, lay.glassTop + 1.2, lay.glassW - 2.4, lay.glassH - 2.4, 27);
        fgCtx.stroke();

        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.10)' : 'rgba(255,255,255,0.45)';
        fgCtx.lineWidth = 1.2;
        fgCtx.beginPath();
        fgCtx.roundRect(lay.glassLeft + 6, lay.glassTop + 6, lay.glassW - 12, lay.glassH - 12, 22);
        fgCtx.stroke();

        // Specular rim around circular refracting scrubber thumb
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.72)' : 'rgba(255,255,255,0.96)';
        fgCtx.lineWidth = 1.8;
        fgCtx.beginPath();
        fgCtx.arc(thumbX, lay.dockCy, thumbR - 1, 0, Math.PI * 2);
        fgCtx.stroke();

        // Floating pill badge inside bottom-center of glass pane
        const badgeW = Math.max(114, Math.min(148, lay.glassW * 0.46));
        const badgeH = Math.max(32, Math.min(40, lay.glassH * 0.165));
        const badgeX = lay.glassLeft + (lay.glassW - badgeW) * 0.5;
        const badgeY = lay.glassTop + lay.glassH - badgeH - Math.max(14, lay.glassH * 0.075);

        fgCtx.save();
        fgCtx.shadowColor = dark ? 'rgba(0,0,0,0.48)' : 'rgba(15,23,42,0.10)';
        fgCtx.shadowBlur = 14;
        fgCtx.shadowOffsetY = 4;
        fgCtx.fillStyle = dark ? 'rgba(24,26,34,0.88)' : 'rgba(255,255,255,0.94)';
        fgCtx.beginPath();
        fgCtx.roundRect(badgeX, badgeY, badgeW, badgeH, badgeH / 2);
        fgCtx.fill();
        fgCtx.restore();

        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.16)' : 'rgba(255,255,255,0.98)';
        fgCtx.lineWidth = 1.2;
        fgCtx.beginPath();
        fgCtx.roundRect(badgeX, badgeY, badgeW, badgeH, badgeH / 2);
        fgCtx.stroke();

        const bf = Math.max(12.5, Math.min(15.5, badgeH * 0.42));
        const bLeft = 'Blur · ';
        const bRight = Math.round(blurPx) + 'px';
        fgCtx.textBaseline = 'middle';
        fgCtx.textAlign = 'left';

        fgCtx.font = '500 ' + bf + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        const blw = fgCtx.measureText(bLeft).width;
        fgCtx.font = '700 ' + bf + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        const brw = fgCtx.measureText(bRight).width;
        const bsx = badgeX + (badgeW - (13 + blw + brw)) * 0.5;
        const bcy = badgeY + badgeH * 0.5;

        fgCtx.fillStyle = accent;
        fgCtx.beginPath();
        fgCtx.arc(bsx + 3.5, bcy, 3.6, 0, Math.PI * 2);
        fgCtx.fill();

        fgCtx.font = '500 ' + bf + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        fgCtx.fillStyle = dark ? 'rgba(226,232,240,0.68)' : '#64748b';
        fgCtx.fillText(bLeft, bsx + 13, bcy + 0.5);

        fgCtx.font = '700 ' + bf + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        fgCtx.fillStyle = dark ? '#f8fafc' : '#111827';
        fgCtx.fillText(bRight, bsx + 13 + blw, bcy + 0.5);

        // Crisp "0px" & "24px" dock labels
        const df = Math.max(12.5, Math.min(15, lay.dockH * 0.28));
        fgCtx.font = '600 ' + df + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        fgCtx.fillStyle = dark ? 'rgba(226,232,240,0.68)' : '#475569';
        fgCtx.textAlign = 'center';
        fgCtx.textBaseline = 'middle';
        fgCtx.fillText('0px', lay.dockLeft + (lay.trackLeft - lay.dockLeft) * 0.5, lay.dockCy + 0.5);
        fgCtx.fillText('24px', lay.trackLeft + lay.trackW + (lay.dockLeft + lay.dockW - (lay.trackLeft + lay.trackW)) * 0.5, lay.dockCy + 0.5);

        fgCtx.restore();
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
    summaryZh: '极简苹果白卡贝塞尔曲线编辑器，含 Spring / Snappy / Silky 预设胶囊、双立体光学玻璃控制柄与右侧发光蓝色纵轨缓动演示球。',
    summaryEn: 'Minimal Apple-grade cubic-bezier editor featuring Spring / Snappy / Silky preset pills, dual 3D frosted glass handles, and a luminous vertical easing orb rail.',
    tags: ['液态玻璃', '苹果风'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: false,
    params: [
      { key: 'accent', labelZh: '曲线主色', labelEn: 'Curve Accent', type: 'color', defaultValue: '#0088ff' },
      { key: 'duration', labelZh: '动效周期', labelEn: 'Cycle Duration', type: 'range', defaultValue: 1.25, min: 0.6, max: 2.4, step: 0.05, unit: 's' },
      { key: 'showGhost', labelZh: '尾迹拖影', labelEn: 'Motion Trail', type: 'toggle', defaultValue: true },
    ],
    designNotes: {
      intentZh: '以极低文字密度和纯粹光学质感将贝塞尔曲线控制柄斜率直接映射到右侧垂直光球的实时速度变化。',
      intentEn: 'Connects dual glass tangent handles directly to a luminous vertical motion rail with trailing ghost dots.',
      useCasesZh: ['动效系统调参工具', '浏览器 DevTools 曲线编辑器', '交互规范文档'],
      useCasesEn: ['Motion token authoring tools', 'DevTools easing editors', 'Interaction specification docs'],
      engineeringZh: ['精确二分求解 cubic-bezier(x) 实时缓动值', '蓝紫渐变曲线与双 3D 玻璃控制柄直接拖拽', '垂直竞速轨道附带动态速度拖影'],
      engineeringEn: ['Accurate cubic-bezier(x) solver driving vertical rail orb', 'Blue-to-purple gradient curve with draggable 3D glass handles', 'Dynamic multi-dot velocity trail on the vertical rail'],
    },
    html: `
      <div class="bez-card" id="bezCard">
        <div class="bez-top">
          <div class="presets">
            <button class="preset" data-p="0"><span class="p-dot d0"></span>Spring</button>
            <button class="preset active" data-p="1"><span class="p-dot d1"></span>Snappy</button>
            <button class="preset" data-p="2"><span class="p-dot d2"></span>Silky</button>
          </div>
        </div>
        <div class="bez-body">
          <div class="bez-plot" id="plotWrap">
            <svg class="bez-svg" viewBox="0 0 220 180" id="bezSvg">
              <defs>
                <linearGradient id="bezCurveGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stop-color="var(--accent)" />
                  <stop offset="100%" stop-color="#a855f7" />
                </linearGradient>
              </defs>
              <line class="diag" x1="22" y1="158" x2="198" y2="22" />
              <line id="arm1" class="arm a1" x1="22" y1="158" x2="155" y2="152" />
              <line id="arm2" class="arm a2" x1="198" y1="22" x2="58" y2="28" />
              <path id="curvePath" class="curve" d="M 22 158 C 155 152, 58 28, 198 22" />
              <circle cx="22" cy="158" r="4.2" class="anchor a1" />
              <circle cx="198" cy="22" r="4.2" class="anchor a2" />
            </svg>
            <button class="g-handle h1" id="h1" aria-label="Control Point 1"><span class="h-core"></span></button>
            <button class="g-handle h2" id="h2" aria-label="Control Point 2"><span class="h-core"></span></button>
          </div>
          <div class="bez-rail-col">
            <div class="bez-rail">
              <div class="rail-trail t3" id="tr3"></div>
              <div class="rail-trail t2" id="tr2"></div>
              <div class="rail-trail t1" id="tr1"></div>
              <div class="rail-orb" id="railOrb"></div>
            </div>
          </div>
        </div>
      </div>
    `,
    css: `
      #stage {
        background: #f4f5f9;
      }
      [data-theme="dark"] #stage {
        background: #050508;
      }
      .bez-card {
        width: min(620px, 86vw);
        padding: clamp(18px, 3.6vw, 28px);
        border-radius: 30px;
        background: #ffffff;
        border: 1px solid rgba(15, 23, 42, 0.06);
        box-shadow: 0 24px 56px rgba(15, 23, 42, 0.09), 0 4px 14px rgba(15, 23, 42, 0.04);
        display: flex;
        flex-direction: column;
        gap: clamp(14px, 2.6vw, 20px);
      }
      [data-theme="dark"] .bez-card {
        background: #12141c;
        border-color: rgba(255, 255, 255, 0.10);
        box-shadow: 0 26px 60px rgba(0, 0, 0, 0.6);
      }
      .bez-top {
        display: flex;
        align-items: center;
      }
      .presets {
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .preset {
        border: none;
        background: transparent;
        color: #8e95a5;
        font-family: inherit;
        font-size: clamp(13.5px, 2.4vw, 16px);
        font-weight: 600;
        padding: 7px 15px;
        border-radius: 999px;
        display: inline-flex;
        align-items: center;
        gap: 7px;
        cursor: pointer;
        transition: background 180ms ease, color 180ms ease;
      }
      .preset.active {
        background: #eef1f7;
        color: #111827;
      }
      [data-theme="dark"] .preset.active {
        background: rgba(255, 255, 255, 0.12);
        color: #f8fafc;
      }
      .p-dot {
        width: 8.5px;
        height: 8.5px;
        border-radius: 50%;
        opacity: 0.35;
        transition: opacity 180ms ease, transform 180ms ease;
      }
      .preset.active .p-dot {
        opacity: 1;
        transform: scale(1.1);
      }
      .p-dot.d0 { background: var(--accent); }
      .p-dot.d1 { background: #a855f7; }
      .p-dot.d2 { background: #34c759; }

      .bez-body {
        display: grid;
        grid-template-columns: 1fr clamp(84px, 19vw, 128px);
        gap: clamp(14px, 3vw, 24px);
        align-items: stretch;
      }
      .bez-plot {
        position: relative;
        aspect-ratio: 220 / 180;
        border-radius: 22px;
        background: linear-gradient(180deg, #eceef3 0%, #f4f5f8 100%);
        box-shadow: inset 0 1px 3px rgba(15, 23, 42, 0.05);
        touch-action: none;
      }
      [data-theme="dark"] .bez-plot {
        background: linear-gradient(180deg, #191c26 0%, #141720 100%);
        box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.45);
      }
      .bez-svg {
        width: 100%;
        height: 100%;
        display: block;
        overflow: visible;
      }
      .diag {
        stroke: rgba(148, 163, 184, 0.34);
        stroke-width: 1.25;
        stroke-dasharray: 4 5;
      }
      .arm {
        stroke-width: 1.65;
        stroke-opacity: 0.45;
      }
      .arm.a1 { stroke: var(--accent); }
      .arm.a2 { stroke: #a855f7; }
      .curve {
        fill: none;
        stroke: url(#bezCurveGrad);
        stroke-width: 4;
        stroke-linecap: round;
      }
      .anchor.a1 { fill: var(--accent); }
      .anchor.a2 { fill: #a855f7; }

      .g-handle {
        position: absolute;
        width: clamp(36px, 6.8vw, 44px);
        height: clamp(36px, 6.8vw, 44px);
        transform: translate(-50%, -50%);
        border-radius: 50%;
        border: 1.8px solid rgba(255, 255, 255, 0.98);
        background: radial-gradient(circle at 32% 26%, rgba(255,255,255,0.98), rgba(242,246,253,0.88) 60%, rgba(216,227,244,0.80));
        box-shadow:
          0 10px 24px rgba(15, 23, 42, 0.17),
          0 2px 6px rgba(15, 23, 42, 0.07),
          inset 0 2px 4px rgba(255,255,255,0.98);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: grab;
        padding: 0;
        transition: box-shadow 140ms ease;
      }
      [data-theme="dark"] .g-handle {
        border-color: rgba(255, 255, 255, 0.56);
        background: radial-gradient(circle at 32% 28%, rgba(255,255,255,0.48), rgba(30,41,59,0.84) 70%);
        box-shadow: 0 10px 24px rgba(0, 0, 0, 0.58);
      }
      .g-handle:active { cursor: grabbing; }
      .h-core {
        width: 10px;
        height: 10px;
        border-radius: 50%;
      }
      .h1 .h-core {
        background: var(--accent);
        box-shadow: 0 0 0 5px color-mix(in srgb, var(--accent) 20%, transparent);
      }
      .h2 .h-core {
        background: #a855f7;
        box-shadow: 0 0 0 5px rgba(168, 85, 247, 0.20);
      }

      .bez-rail-col {
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 16px 0;
      }
      .bez-rail {
        position: relative;
        width: 9.5px;
        height: 100%;
        border-radius: 999px;
        background: linear-gradient(180deg, #e2e6ef 0%, #edeff5 100%);
        box-shadow: inset 0 1px 2px rgba(15, 23, 42, 0.09);
      }
      [data-theme="dark"] .bez-rail {
        background: rgba(255, 255, 255, 0.11);
      }
      .rail-orb {
        position: absolute;
        left: 50%;
        width: clamp(32px, 6vw, 40px);
        height: clamp(32px, 6vw, 40px);
        transform: translate(-50%, -50%);
        border-radius: 50%;
        background: radial-gradient(circle at 34% 26%, #bfdbfe 0%, #3b9eff 36%, var(--accent) 68%, #0051d5 100%);
        border: 1.8px solid rgba(255, 255, 255, 0.80);
        box-shadow: 0 10px 24px color-mix(in srgb, var(--accent) 48%, transparent), 0 0 0 5px color-mix(in srgb, var(--accent) 14%, transparent);
        will-change: top;
      }
      .rail-trail {
        position: absolute;
        left: 50%;
        transform: translate(-50%, -50%);
        border-radius: 50%;
        background: var(--accent);
        pointer-events: none;
        will-change: top, opacity;
      }
      .rail-trail.t1 { width: 19px; height: 19px; }
      .rail-trail.t2 { width: 13px; height: 13px; }
      .rail-trail.t3 { width: 8px; height: 8px; }
    `,
    js: `
      const plotWrap = document.getElementById('plotWrap');
      const h1 = document.getElementById('h1');
      const h2 = document.getElementById('h2');
      const arm1 = document.getElementById('arm1');
      const arm2 = document.getElementById('arm2');
      const curvePath = document.getElementById('curvePath');
      const railOrb = document.getElementById('railOrb');
      const tr1 = document.getElementById('tr1');
      const tr2 = document.getElementById('tr2');
      const tr3 = document.getElementById('tr3');
      const presetsBtns = Array.from(stage.querySelectorAll('.preset'));

      const idle = FORMA.createIdleController(stage, 2600);

      const presets = [
        { name: 'Spring', p: [0.16, 0.88, 0.32, 1.00] },
        { name: 'Snappy', p: [0.76, 0.04, 0.22, 0.96] },
        { name: 'Silky',  p: [0.42, 0.00, 0.20, 1.00] },
      ];

      // Start on Snappy (classic S-curve like reference t=0.45s)
      const x1s = new FORMA.Spring(0.76, { stiffness: 190, damping: 22 });
      const y1s = new FORMA.Spring(0.04, { stiffness: 190, damping: 22 });
      const x2s = new FORMA.Spring(0.22, { stiffness: 190, damping: 22 });
      const y2s = new FORMA.Spring(0.96, { stiffness: 190, damping: 22 });

      let activeDrag = 0;
      let lastIdlePreset = 0;
      const idleSeq = [1, 0, 2];

      function sampleCubic(a, b, t) {
        const inv = 1 - t;
        return 3 * inv * inv * t * a + 3 * inv * t * t * b + t * t * t;
      }

      function solveBezierY(x, cx1, cy1, cx2, cy2) {
        let lo = 0, hi = 1, t = x;
        for (let i = 0; i < 12; i++) {
          const sx = sampleCubic(cx1, cx2, t);
          if (Math.abs(sx - x) < 0.0004) break;
          if (sx < x) lo = t; else hi = t;
          t = (lo + hi) * 0.5;
        }
        return sampleCubic(cy1, cy2, t);
      }

      function applyPreset(idx) {
        const pr = presets[idx];
        x1s.set(pr.p[0]); y1s.set(pr.p[1]);
        x2s.set(pr.p[2]); y2s.set(pr.p[3]);
        presetsBtns.forEach((b, i) => b.classList.toggle('active', i === idx));
      }

      presetsBtns.forEach((b) => {
        b.addEventListener('click', () => {
          idle.markInput();
          applyPreset(Number(b.dataset.p));
        });
      });

      function bindHandle(el, idx) {
        el.addEventListener('pointerdown', (e) => {
          e.stopPropagation();
          activeDrag = idx;
          el.setPointerCapture(e.pointerId);
          idle.markInput();
          presetsBtns.forEach((b) => b.classList.remove('active'));
        });
      }
      bindHandle(h1, 1);
      bindHandle(h2, 2);

      window.addEventListener('pointermove', (e) => {
        if (!activeDrag) return;
        idle.markInput();
        const rect = plotWrap.getBoundingClientRect();
        const padX = rect.width * (22 / 220);
        const padY = rect.height * (22 / 180);
        const innerW = rect.width - padX * 2;
        const innerH = rect.height - padY * 2;
        const nx = FORMA.clamp((e.clientX - rect.left - padX) / innerW, 0, 1);
        const ny = FORMA.clamp(1 - (e.clientY - rect.top - padY) / innerH, -0.15, 1.15);
        if (activeDrag === 1) { x1s.set(nx); y1s.set(ny); }
        else { x2s.set(nx); y2s.set(ny); }
      });

      window.addEventListener('pointerup', () => { activeDrag = 0; });

      FORMA.createLoop(({ dt, elapsed }) => {
        const safeT = Math.max(0, elapsed);
        if (idle.idle) {
          const seqIdx = Math.floor((safeT + 0.2) / 1.25) % idleSeq.length;
          if (seqIdx !== lastIdlePreset) {
            lastIdlePreset = seqIdx;
            applyPreset(idleSeq[seqIdx]);
          }
        }

        const cx1 = x1s.step(dt);
        const cy1 = y1s.step(dt);
        const cx2 = x2s.step(dt);
        const cy2 = y2s.step(dt);

        const sx1 = 22 + cx1 * 176;
        const sy1 = 158 - cy1 * 136;
        const sx2 = 22 + cx2 * 176;
        const sy2 = 158 - cy2 * 136;

        arm1.setAttribute('x2', sx1.toFixed(1));
        arm1.setAttribute('y2', sy1.toFixed(1));
        arm2.setAttribute('x2', sx2.toFixed(1));
        arm2.setAttribute('y2', sy2.toFixed(1));
        curvePath.setAttribute(
          'd',
          'M 22 158 C ' + sx1.toFixed(1) + ' ' + sy1.toFixed(1) + ', ' + sx2.toFixed(1) + ' ' + sy2.toFixed(1) + ', 198 22'
        );

        h1.style.left = (sx1 / 220 * 100).toFixed(2) + '%';
        h1.style.top = (sy1 / 180 * 100).toFixed(2) + '%';
        h2.style.left = (sx2 / 220 * 100).toFixed(2) + '%';
        h2.style.top = (sy2 / 180 * 100).toFixed(2) + '%';

        // Ping-pong vertical motion along easing curve
        const dur = Number(FORMA.params.duration ?? 1.25);
        const hold = 0.25;
        const half = dur + hold;
        const cycle = half * 2;
        const local = safeT % cycle;
        const goingUp = local < half;
        const rawP = goingUp ? (local / dur) : ((local - half) / dur);

        function evalRailPct(pVal, up) {
          const clamped = FORMA.clamp(pVal, 0, 1);
          const eased = solveBezierY(clamped, cx1, cy1, cx2, cy2);
          const yNorm = up ? (1 - eased) : eased;
          return FORMA.clamp(yNorm, -0.04, 1.04) * 100;
        }

        const orbPct = evalRailPct(rawP, goingUp);
        railOrb.style.top = orbPct.toFixed(2) + '%';

        const showTrail = FORMA.params.showGhost !== false;
        const moving = rawP > 0.02 && rawP < 0.98;
        const trails = [
          { el: tr1, lag: 0.075, op: 0.34 },
          { el: tr2, lag: 0.145, op: 0.22 },
          { el: tr3, lag: 0.215, op: 0.12 },
        ];
        for (let i = 0; i < trails.length; i++) {
          const t = trails[i];
          if (!showTrail || !moving) {
            t.el.style.opacity = '0';
          } else {
            const tp = evalRailPct(rawP - t.lag, goingUp);
            const sep = Math.abs(tp - orbPct);
            t.el.style.top = tp.toFixed(2) + '%';
            t.el.style.opacity = sep > 1.5 ? String(t.op) : '0';
          }
        }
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
    summaryZh: '纯净画廊悬浮风景画框，纵向 WebGL2 光学折射棱镜柱与中央双箭头握环在 Noir 银盐黑白与 Vivid 阿尔卑斯湖景彩色间丝滑分屏对比。',
    summaryEn: 'Floating alpine lake photo frame with a vertical refractive WebGL2 glass prism bar smoothly splitting Noir monochrome against Vivid HDR color.',
    tags: ['液态玻璃', '苹果风', 'WebGL2', '光学透镜'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '棱镜色散光', labelEn: 'Prism Accent', type: 'color', defaultValue: '#0088ff' },
      { key: 'refract', labelZh: '折射强度', labelEn: 'Refraction', type: 'range', defaultValue: 0.048, min: 0.015, max: 0.08, step: 0.004 },
      { key: 'dispersion', labelZh: '棱镜色散', labelEn: 'Dispersion', type: 'range', defaultValue: 0.012, min: 0.002, max: 0.022, step: 0.001 },
    ],
    designNotes: {
      intentZh: '用真实物理折射的竖直液态玻璃棱镜柱取代平淡分割线，对比黑白胶片 Noir 与鲜明 Vivid 湖光山色。',
      intentEn: 'Replaces flat divider lines with a physically refracting vertical Liquid Glass prism comparing Noir B&W against Vivid alpine HDR.',
      useCasesZh: ['影像调色前后对比', '黑白/彩色滤镜预览', 'AI 图像增强分屏对比'],
      useCasesEn: ['Photo grading before/after sliders', 'Noir vs Vivid filter previews', 'Image enhancement split views'],
      engineeringZh: ['纯程序化阿尔卑斯雪山湖泊与红木舟写实绘制（零外部图片依赖）', 'WebGL2 竖直棱镜柱 + 中央环形玻璃握柄平滑融合 SDF', '前景层锐利 Noir / Vivid 胶囊与双向指示箭头'],
      engineeringEn: ['Zero-dependency procedural alpine mountain lake & crimson canoe artwork', 'Fused WebGL2 vertical prism rod and circular grip SDF', 'Crisp foreground Noir / Vivid badges and directional chevron icon'],
    },
    html: `<div class="gl-wrap"><canvas class="gl-canvas" id="gl"></canvas><canvas class="fg-canvas" id="fg"></canvas></div>`,
    css: `
      .gl-wrap { position: relative; width: 100%; height: 100%; overflow: hidden; }
      .gl-canvas, .fg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
      .gl-canvas { cursor: ew-resize; touch-action: none; }
      .fg-canvas { pointer-events: none; }
    `,
    js: `
      const canvas = document.getElementById('gl');
      const fg = document.getElementById('fg');
      const fgCtx = fg.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(stage, 2400);

      const splitSpring = new FORMA.Spring(0.68, { stiffness: 155, damping: 22 });
      const gripScale = new FORMA.Spring(1, { stiffness: 300, damping: 22 });
      let dims = surface.resize();
      let dragging = false;

      // Offscreen cached alpine artwork (vivid & noir) so 60fps stays effortless
      const vividBuf = document.createElement('canvas');
      const noirBuf = document.createElement('canvas');
      let cachedKey = '';

      function syncFgSize() {
        const dpr = dims.dpr || 1;
        const fw = Math.max(1, Math.round(dims.width * dpr));
        const fh = Math.max(1, Math.round(dims.height * dpr));
        if (fg.width !== fw || fg.height !== fh) {
          fg.width = fw;
          fg.height = fh;
        }
      }
      syncFgSize();

      function getLayout(w, h) {
        const cardW = Math.min(w * 0.74, h * 1.12, 560);
        const cardH = cardW * 0.61;
        const cx = w * 0.5;
        const cy = h * 0.5;
        const left = cx - cardW * 0.5;
        const top = cy - cardH * 0.5;
        return { cardW, cardH, cx, cy, left, top };
      }

      function paintAlpineScene(ctx, w, h) {
        const waterY = h * 0.56;
        // Deterministic pseudo-noise helper for organic rock & ridge silhouettes
        const fbm = (x, seed) =>
          Math.sin(x * 7.3 + seed) * 0.52 +
          Math.sin(x * 16.9 + seed * 2.1) * 0.28 +
          Math.sin(x * 37.1 + seed * 3.7) * 0.14 +
          Math.sin(x * 79.0 + seed * 5.3) * 0.06;

        // 1) Crisp Dolomites Alpine Sky + Sunlit Cumulus Clouds
        const sky = ctx.createLinearGradient(0, 0, 0, waterY);
        sky.addColorStop(0, '#4f86c6');
        sky.addColorStop(0.45, '#9ec3e6');
        sky.addColorStop(0.82, '#dfd7cc');
        sky.addColorStop(1, '#f0dec4');
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, w, waterY + 2);

        // Soft layered alpine clouds
        const clouds = [
          [0.38, 0.11, 0.24, 0.08, 0.60],
          [0.54, 0.14, 0.26, 0.07, 0.52],
          [0.74, 0.10, 0.22, 0.06, 0.45],
          [0.24, 0.15, 0.18, 0.06, 0.40],
        ];
        for (let i = 0; i < clouds.length; i++) {
          const [cx0, cy0, rx, ry, a] = clouds[i];
          const cg = ctx.createRadialGradient(w * cx0, h * cy0, 2, w * cx0, h * cy0, w * rx);
          cg.addColorStop(0, 'rgba(255,252,246,' + a + ')');
          cg.addColorStop(0.55, 'rgba(255,250,242,' + (a * 0.45) + ')');
          cg.addColorStop(1, 'rgba(255,255,255,0)');
          ctx.save();
          ctx.scale(1, ry / rx);
          ctx.fillStyle = cg;
          ctx.beginPath();
          ctx.arc(w * cx0, h * cy0 * (rx / ry), w * rx, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // 2) Jagged Sunlit Dolomite Granite Massif (far + mid ridges with craggy strata)
        const ridgePts = [];
        const steps = 110;
        for (let i = 0; i <= steps; i++) {
          const u = i / steps;
          // Three dramatic limestone spires around u=0.39, 0.55, 0.72
          const p1 = Math.exp(-Math.pow((u - 0.39) / 0.09, 2)) * 0.28;
          const p2 = Math.exp(-Math.pow((u - 0.55) / 0.10, 2)) * 0.35;
          const p3 = Math.exp(-Math.pow((u - 0.71) / 0.08, 2)) * 0.30;
          const crag = Math.abs(fbm(u * 2.2, 1.3)) * 0.065 + fbm(u * 4.5, 4.1) * 0.022;
          const yNorm = 0.54 - (p1 + p2 + p3) - crag;
          ridgePts.push([u * w, Math.max(h * 0.10, Math.min(waterY, yNorm * h))]);
        }

        ctx.beginPath();
        ctx.moveTo(0, waterY);
        for (let i = 0; i < ridgePts.length; i++) ctx.lineTo(ridgePts[i][0], ridgePts[i][1]);
        ctx.lineTo(w, waterY);
        ctx.closePath();
        const peakGrad = ctx.createLinearGradient(0, h * 0.12, 0, waterY);
        peakGrad.addColorStop(0, '#f4e3cc');
        peakGrad.addColorStop(0.32, '#c7b09d');
        peakGrad.addColorStop(0.68, '#7a787b');
        peakGrad.addColorStop(1, '#3e4449');
        ctx.fillStyle = peakGrad;
        ctx.fill();

        // Sculpted rocky shadow gullies & sunlit limestone ribs along the massif
        ctx.save();
        ctx.clip();
        for (let i = 6; i < steps - 4; i += 2) {
          const [rx0, ry0] = ridgePts[i];
          const slope = ridgePts[i + 1][1] - ridgePts[i - 1][1];
          // Shadowed right-facing rock faces vs sunlit left-facing ribs
          if (slope > 0.3) {
            ctx.fillStyle = 'rgba(34, 44, 58, 0.34)';
            ctx.beginPath();
            ctx.moveTo(rx0, ry0);
            ctx.lineTo(rx0 + w * 0.065, waterY);
            ctx.lineTo(rx0 + w * 0.008, waterY);
            ctx.closePath();
            ctx.fill();
          } else {
            ctx.fillStyle = 'rgba(255, 241, 222, 0.26)';
            ctx.beginPath();
            ctx.moveTo(rx0, ry0);
            ctx.lineTo(rx0 - w * 0.032, ry0 + h * 0.22);
            ctx.lineTo(rx0 + w * 0.012, ry0 + h * 0.22);
            ctx.closePath();
            ctx.fill();
          }
        }
        // Bright snow couloirs nestled in upper gullies
        ctx.strokeStyle = 'rgba(255, 251, 245, 0.52)';
        ctx.lineWidth = 1.6;
        const couloirs = [[0.43, 0.28, 0.46, 0.44], [0.58, 0.22, 0.62, 0.40], [0.68, 0.26, 0.65, 0.42], [0.50, 0.26, 0.48, 0.43]];
        for (let i = 0; i < couloirs.length; i++) {
          const c0 = couloirs[i];
          ctx.beginPath();
          ctx.moveTo(w * c0[0], h * c0[1]);
          ctx.quadraticCurveTo(w * ((c0[0] + c0[2]) * 0.5 + 0.01), h * ((c0[1] + c0[3]) * 0.5), w * c0[2], h * c0[3]);
          ctx.stroke();
        }
        // Soft atmospheric mist near valley floor
        const mist = ctx.createLinearGradient(0, waterY - h * 0.14, 0, waterY);
        mist.addColorStop(0, 'rgba(218, 226, 232, 0)');
        mist.addColorStop(1, 'rgba(190, 204, 212, 0.28)');
        ctx.fillStyle = mist;
        ctx.fillRect(0, waterY - h * 0.14, w, h * 0.14);
        ctx.restore();

        // 3) Dramatic Dark Craggy Granite Cliff on Left Foreground
        ctx.beginPath();
        ctx.moveTo(0, 0);
        const cliffPts = [
          [0.14, 0.00], [0.19, 0.09], [0.22, 0.16], [0.27, 0.23],
          [0.30, 0.32], [0.35, 0.41], [0.39, 0.50], [0.42, 0.56],
        ];
        for (let i = 0; i < cliffPts.length; i++) {
          const jx = fbm(i * 1.7, 7.2) * 0.014;
          const jy = fbm(i * 2.3, 2.4) * 0.012;
          ctx.lineTo(w * (cliffPts[i][0] + jx), Math.min(waterY, h * (cliffPts[i][1] + jy)));
        }
        ctx.lineTo(0, waterY);
        ctx.closePath();
        const cliffGrad = ctx.createLinearGradient(0, 0, w * 0.40, waterY);
        cliffGrad.addColorStop(0, '#1c2024');
        cliffGrad.addColorStop(0.45, '#34393f');
        cliffGrad.addColorStop(0.78, '#23282c');
        cliffGrad.addColorStop(1, '#12171a');
        ctx.fillStyle = cliffGrad;
        ctx.fill();

        // Organic angular granite rock facets & sunlit scree ribs on left cliff
        ctx.save();
        ctx.clip();
        const rockFacets = [
          { pts: [[0.00, 0.02], [0.16, 0.08], [0.12, 0.24], [0.00, 0.19]], col: 'rgba(72, 78, 86, 0.42)' },
          { pts: [[0.06, 0.18], [0.23, 0.17], [0.27, 0.34], [0.10, 0.38]], col: 'rgba(18, 22, 26, 0.46)' },
          { pts: [[0.00, 0.28], [0.18, 0.30], [0.26, 0.48], [0.04, 0.49]], col: 'rgba(84, 88, 92, 0.32)' },
          { pts: [[0.18, 0.26], [0.32, 0.35], [0.38, 0.56], [0.22, 0.56]], col: 'rgba(14, 18, 21, 0.50)' },
          { pts: [[0.08, 0.05], [0.21, 0.14], [0.16, 0.20]], col: 'rgba(214, 204, 192, 0.22)' },
          { pts: [[0.14, 0.24], [0.28, 0.31], [0.22, 0.36]], col: 'rgba(206, 198, 188, 0.18)' },
          { pts: [[0.24, 0.38], [0.36, 0.45], [0.30, 0.50]], col: 'rgba(196, 190, 182, 0.16)' },
        ];
        for (let f = 0; f < rockFacets.length; f++) {
          const rf = rockFacets[f];
          ctx.fillStyle = rf.col;
          ctx.beginPath();
          ctx.moveTo(w * rf.pts[0][0], h * rf.pts[0][1]);
          for (let k = 1; k < rf.pts.length; k++) {
            ctx.lineTo(w * rf.pts[k][0], h * rf.pts[k][1]);
          }
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();

        // 4) Lush Alpine Spruce Forested Hillside on Right Shore
        ctx.beginPath();
        ctx.moveTo(w * 0.58, waterY);
        for (let i = 0; i <= 36; i++) {
          const t = i / 36;
          const fx = w * (0.58 + t * 0.42);
          const fy = waterY - h * (0.02 + Math.pow(t, 0.92) * 0.32) - Math.abs(fbm(t * 6.5, 9.1)) * h * 0.03;
          ctx.lineTo(fx, fy);
        }
        ctx.lineTo(w, waterY);
        ctx.closePath();
        const forestGrad = ctx.createLinearGradient(w * 0.58, h * 0.22, w, waterY);
        forestGrad.addColorStop(0, '#3e5e32');
        forestGrad.addColorStop(0.45, '#274223');
        forestGrad.addColorStop(1, '#142615');
        ctx.fillStyle = forestGrad;
        ctx.fill();

        // Multi-row layered spruce conifers with sunlit tips
        for (let row = 0; row < 3; row++) {
          const count = 26 + row * 8;
          for (let i = 0; i < count; i++) {
            const u = i / count;
            const tx = w * (0.58 + u * 0.42);
            const baseH = waterY - h * (0.01 + u * (0.28 - row * 0.07)) + row * 10;
            const th = (11 + (i % 4) * 3.5) * (1 - row * 0.12);
            const tw = th * 0.44;
            ctx.fillStyle = row === 0 ? '#2b4724' : (row === 1 ? '#1e361c' : '#122413');
            ctx.beginPath();
            ctx.moveTo(tx, baseH - th);
            ctx.lineTo(tx + tw, baseH + 4);
            ctx.lineTo(tx - tw, baseH + 4);
            ctx.closePath();
            ctx.fill();
            if (i % 3 === 0) {
              ctx.fillStyle = 'rgba(134, 174, 96, 0.24)';
              ctx.beginPath();
              ctx.moveTo(tx, baseH - th);
              ctx.lineTo(tx + tw * 0.45, baseH - th * 0.25);
              ctx.lineTo(tx - tw * 0.15, baseH - th * 0.2);
              ctx.closePath();
              ctx.fill();
            }
          }
        }

        // 5) Realistic Glacial Teal-Emerald Lake with True Mirrored Reflection of Upper Scene
        const reflBuf = document.createElement('canvas');
        reflBuf.width = Math.max(1, Math.round(w));
        reflBuf.height = Math.max(1, Math.round(waterY));
        const rctx = reflBuf.getContext('2d');
        rctx.drawImage(ctx.canvas, 0, 0, ctx.canvas.width, Math.round(ctx.canvas.height * (waterY / h)), 0, 0, reflBuf.width, reflBuf.height);

        // Draw flipped scene in horizontal ripple slices
        const lakeH = h - waterY;
        const sliceCount = 44;
        for (let s = 0; s < sliceCount; s++) {
          const t0 = s / sliceCount;
          const t1 = (s + 1) / sliceCount;
          const dy = waterY + t0 * lakeH;
          const dh = (t1 - t0) * lakeH + 0.8;
          const sy = Math.max(0, reflBuf.height * (1 - t1 * 0.92));
          const sh = Math.max(1, reflBuf.height * (t1 - t0) * 0.92);
          const waveShift = Math.sin(s * 1.45) * (1.2 + t0 * 3.8);
          ctx.drawImage(reflBuf, 0, sy, reflBuf.width, sh, waveShift, dy, w, dh);
        }

        // Glacial emerald-teal water color glaze & shoreline depth
        const waterGlaze = ctx.createLinearGradient(0, waterY, 0, h);
        waterGlaze.addColorStop(0, 'rgba(26, 56, 56, 0.42)');
        waterGlaze.addColorStop(0.35, 'rgba(54, 98, 92, 0.44)');
        waterGlaze.addColorStop(0.75, 'rgba(62, 102, 88, 0.50)');
        waterGlaze.addColorStop(1, 'rgba(28, 44, 42, 0.62)');
        ctx.fillStyle = waterGlaze;
        ctx.fillRect(0, waterY, w, lakeH);

        // Subtle glassy water ripple highlights
        for (let r = 0; r < 22; r++) {
          const t = r / 22;
          const ry = waterY + 3 + t * lakeH;
          const rx0 = w * (0.04 + ((r * 37) % 28) * 0.01);
          const rx1 = w * (0.94 - ((r * 23) % 24) * 0.01);
          ctx.strokeStyle = r % 2 === 0 ? 'rgba(255,255,255,0.14)' : 'rgba(18,34,34,0.16)';
          ctx.lineWidth = 0.8 + t * 0.6;
          ctx.beginPath();
          ctx.moveTo(rx0, ry);
          ctx.lineTo(rx1, ry);
          ctx.stroke();
        }

        // 6) Iconic Crimson-Cedar Wooden Rowboat on Right-Foreground Lake
        const bx = w * 0.64;
        const by = h * 0.77;
        const bw0 = w * 0.32;
        const bh0 = h * 0.115;

        // Rippled boat shadow reflection on teal water
        const bShad = ctx.createRadialGradient(bx, by + bh0 * 0.62, 4, bx, by + bh0 * 0.62, bw0 * 0.56);
        bShad.addColorStop(0, 'rgba(14, 24, 26, 0.58)');
        bShad.addColorStop(0.7, 'rgba(28, 36, 36, 0.25)');
        bShad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = bShad;
        ctx.beginPath();
        ctx.ellipse(bx, by + bh0 * 0.65, bw0 * 0.56, bh0 * 0.52, 0.05, 0, Math.PI * 2);
        ctx.fill();

        // Outer weathered crimson-cedar wooden hull
        ctx.save();
        ctx.translate(bx, by);
        ctx.rotate(0.07);
        const hullGrad = ctx.createLinearGradient(-bw0 * 0.5, -bh0 * 0.3, bw0 * 0.5, bh0 * 0.7);
        hullGrad.addColorStop(0, '#d13426');
        hullGrad.addColorStop(0.45, '#a8221b');
        hullGrad.addColorStop(0.85, '#6e1613');
        hullGrad.addColorStop(1, '#440e0c');
        ctx.fillStyle = hullGrad;
        ctx.beginPath();
        ctx.moveTo(-bw0 * 0.54, -bh0 * 0.14);
        ctx.quadraticCurveTo(-bw0 * 0.10, bh0 * 0.92, bw0 * 0.54, bh0 * 0.02);
        ctx.quadraticCurveTo(0, bh0 * 0.16, -bw0 * 0.54, -bh0 * 0.14);
        ctx.closePath();
        ctx.fill();

        // Recessed dark interior + warm honey-oak thwarts (seats)
        ctx.fillStyle = '#331512';
        ctx.beginPath();
        ctx.ellipse(0, -bh0 * 0.06, bw0 * 0.48, bh0 * 0.22, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#d9a774';
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.moveTo(-bw0 * 0.20, -bh0 * 0.22); ctx.lineTo(-bw0 * 0.16, bh0 * 0.11);
        ctx.moveTo(bw0 * 0.08, -bh0 * 0.21); ctx.lineTo(bw0 * 0.12, bh0 * 0.12);
        ctx.stroke();

        // Crisp sunlit gunwale rim highlight
        ctx.strokeStyle = 'rgba(255, 226, 206, 0.78)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(-bw0 * 0.52, -bh0 * 0.14);
        ctx.quadraticCurveTo(0, bh0 * 0.16, bw0 * 0.52, 0.01 * bh0);
        ctx.stroke();
        ctx.restore();
      }

      function ensureArtCache(cw, ch, dpr) {
        const pw = Math.max(1, Math.round(cw * dpr));
        const ph = Math.max(1, Math.round(ch * dpr));
        const key = pw + 'x' + ph;
        if (key === cachedKey) return;
        cachedKey = key;

        vividBuf.width = pw;
        vividBuf.height = ph;
        const vctx = vividBuf.getContext('2d');
        vctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        paintAlpineScene(vctx, cw, ch);

        noirBuf.width = pw;
        noirBuf.height = ph;
        const nctx = noirBuf.getContext('2d');
        nctx.filter = 'grayscale(1) contrast(1.22) brightness(0.95)';
        nctx.drawImage(vividBuf, 0, 0);
        nctx.filter = 'none';
      }

      function setFromClientX(clientX) {
        const rect = canvas.getBoundingClientRect();
        const lay = getLayout(dims.width, dims.height);
        const norm = FORMA.clamp((clientX - rect.left - lay.left) / lay.cardW, 0.12, 0.88);
        splitSpring.set(norm);
      }

      canvas.addEventListener('pointerdown', (e) => {
        dragging = true;
        canvas.setPointerCapture(e.pointerId);
        gripScale.set(1.14);
        idle.markInput();
        setFromClientX(e.clientX);
      });
      canvas.addEventListener('pointermove', (e) => {
        if (dragging || e.pointerType === 'mouse') {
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

      const ro = new ResizeObserver(() => {
        dims = surface.resize();
        syncFgSize();
      });
      ro.observe(canvas);

      FORMA.createLoop(({ dt, elapsed }) => {
        const w = dims.width, h = dims.height, dpr = dims.dpr;
        const lay = getLayout(w, h);
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#0088ff');

        ensureArtCache(lay.cardW, lay.cardH, dpr);

        if (idle.idle) {
          // Graceful sweeping reveal starting near the crimson canoe and sweeping across the peaks
          const wave = 0.50 + 0.28 * Math.cos(elapsed * 1.15);
          splitSpring.set(wave);
        }

        const split = FORMA.clamp(splitSpring.step(dt), 0.10, 0.90);
        const gs = gripScale.step(dt);
        const splitX = lay.left + split * lay.cardW;

        // 1) Pure white gallery stage + elevated rounded photo card split Noir / Vivid
        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050508' : '#ffffff';
          ctx.fillRect(0, 0, bw, bh);

          // Elevation drop shadow under photo frame
          ctx.save();
          ctx.shadowColor = dark ? 'rgba(0,0,0,0.72)' : 'rgba(15,23,42,0.16)';
          ctx.shadowBlur = 32;
          ctx.shadowOffsetY = 12;
          ctx.fillStyle = '#0f172a';
          ctx.beginPath();
          ctx.roundRect(lay.left, lay.top, lay.cardW, lay.cardH, 24);
          ctx.fill();
          ctx.restore();

          // Clip photo frame
          ctx.save();
          ctx.beginPath();
          ctx.roundRect(lay.left, lay.top, lay.cardW, lay.cardH, 24);
          ctx.clip();

          // Left side: Noir monochrome
          ctx.save();
          ctx.beginPath();
          ctx.rect(lay.left, lay.top, Math.max(0, splitX - lay.left), lay.cardH);
          ctx.clip();
          ctx.drawImage(noirBuf, lay.left, lay.top, lay.cardW, lay.cardH);
          ctx.restore();

          // Right side: Vivid HDR color
          ctx.save();
          ctx.beginPath();
          ctx.rect(splitX, lay.top, Math.max(0, lay.left + lay.cardW - splitX), lay.cardH);
          ctx.clip();
          ctx.drawImage(vividBuf, lay.left, lay.top, lay.cardW, lay.cardH);
          ctx.restore();

          ctx.restore();

          // Crisp hairline outer rim
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.16)' : 'rgba(15,23,42,0.08)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.roundRect(lay.left, lay.top, lay.cardW, lay.cardH, 24);
          ctx.stroke();
        });

        // 2) WebGL2 Fused Vertical Glass Prism Rod + Center Circular Grip Lens
        const prismW = Math.max(12, Math.min(18, lay.cardW * 0.032));
        const prismH = lay.cardH + 10;
        const gripR = Math.max(18, Math.min(26, lay.cardH * 0.095)) * gs;

        surface.render([
          { x: splitX, y: lay.cy, w: prismW, h: prismH, r: prismW / 2 },
          { x: splitX, y: lay.cy, r: gripR, circle: true },
        ], {
          time: elapsed,
          dark: false,
          smoothK: 0.018,
          bevelWidth: 0.028,
          refract: Number(FORMA.params.refract ?? 0.048),
          dispersion: Number(FORMA.params.dispersion ?? 0.012),
          blurRadius: 0.8,
          tintAlpha: 0.14,
          accent,
          glowColor: accent,
          glowStrength: 0.0,
        });

        // 3) Crisp Foreground Overlay: Noir & Vivid pill badges + center double chevron icon
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        const badgeH = Math.max(22, Math.min(28, lay.cardH * 0.085));
        const badgeW = Math.max(52, Math.min(68, lay.cardW * 0.125));
        const pad = Math.max(12, lay.cardW * 0.028);
        const bf = Math.max(10, Math.min(12.5, badgeH * 0.46));

        // Top-left "Noir" dark frosted badge (fade gently if prism covers it)
        const noirVis = FORMA.clamp((splitX - (lay.left + pad + badgeW * 0.5)) / 40, 0, 1);
        if (noirVis > 0.04) {
          fgCtx.save();
          fgCtx.globalAlpha = noirVis;
          fgCtx.fillStyle = 'rgba(18, 20, 26, 0.72)';
          fgCtx.beginPath();
          fgCtx.roundRect(lay.left + pad, lay.top + pad, badgeW, badgeH, badgeH / 2);
          fgCtx.fill();
          fgCtx.strokeStyle = 'rgba(255,255,255,0.22)';
          fgCtx.lineWidth = 1;
          fgCtx.stroke();
          fgCtx.fillStyle = '#ffffff';
          fgCtx.font = '600 ' + bf + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          fgCtx.textAlign = 'center';
          fgCtx.textBaseline = 'middle';
          fgCtx.fillText('Noir', lay.left + pad + badgeW / 2, lay.top + pad + badgeH / 2 + 0.5);
          fgCtx.restore();
        }

        // Top-right "Vivid" vibrant blue badge
        const vividVis = FORMA.clamp(((lay.left + lay.cardW - pad - badgeW * 0.5) - splitX) / 40, 0, 1);
        if (vividVis > 0.04) {
          fgCtx.save();
          fgCtx.globalAlpha = vividVis;
          fgCtx.fillStyle = accent;
          fgCtx.beginPath();
          fgCtx.roundRect(lay.left + lay.cardW - pad - badgeW, lay.top + pad, badgeW, badgeH, badgeH / 2);
          fgCtx.fill();
          fgCtx.fillStyle = '#ffffff';
          fgCtx.font = '600 ' + bf + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          fgCtx.textAlign = 'center';
          fgCtx.textBaseline = 'middle';
          fgCtx.fillText('Vivid', lay.left + lay.cardW - pad - badgeW / 2, lay.top + pad + badgeH / 2 + 0.5);
          fgCtx.restore();
        }

        // Center crisp glass grip specular ring & < > chevron arrows
        fgCtx.strokeStyle = 'rgba(255,255,255,0.88)';
        fgCtx.lineWidth = 1.4;
        fgCtx.beginPath();
        fgCtx.arc(splitX, lay.cy, gripR * 0.94, 0, Math.PI * 2);
        fgCtx.stroke();

        const chev = Math.max(4.5, gripR * 0.24);
        fgCtx.strokeStyle = '#ffffff';
        fgCtx.lineWidth = 1.9;
        fgCtx.lineCap = 'round';
        fgCtx.lineJoin = 'round';
        fgCtx.beginPath();
        fgCtx.moveTo(splitX - chev * 0.65, lay.cy - chev);
        fgCtx.lineTo(splitX - chev * 1.65, lay.cy);
        fgCtx.lineTo(splitX - chev * 0.65, lay.cy + chev);
        fgCtx.moveTo(splitX + chev * 0.65, lay.cy - chev);
        fgCtx.lineTo(splitX + chev * 1.65, lay.cy);
        fgCtx.lineTo(splitX + chev * 0.65, lay.cy + chev);
        fgCtx.stroke();

        fgCtx.restore();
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
    summaryZh: '悬浮苹果取色卡片内嵌全光谱连续渐变色域，拖拽球形 WebGL2 凸镜放大取色并实时同步顶部色点、HEX 与 RGB 读数。',
    summaryEn: 'Floating Apple color inspector card with a continuous full-spectrum field and a spherical WebGL2 magnifying loupe updating live swatch, HEX, and RGB telemetry.',
    tags: ['液态玻璃', '苹果风', 'WebGL2', '光学放大镜'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '光学光晕色', labelEn: 'Halo Accent', type: 'color', defaultValue: '#0088ff' },
      { key: 'refract', labelZh: '凸镜放大率', labelEn: 'Magnification', type: 'range', defaultValue: 0.044, min: 0.015, max: 0.08, step: 0.004 },
      { key: 'dispersion', labelZh: '边缘色散', labelEn: 'Dispersion', type: 'range', defaultValue: 0.007, min: 0.001, max: 0.018, step: 0.001 },
    ],
    designNotes: {
      intentZh: '构建极简 iOS 系统取色放大镜卡片：顶部一行清爽 HEX / RGB 信息栏，下方全光谱区域悬浮真实凸面球形折射镜。',
      intentEn: 'Emulates a refined iOS spectrum eyedropper card with top HEX/RGB telemetry bar and a true convex spherical WebGL2 glass loupe.',
      useCasesZh: ['设计工具取色面板', '主题配色选择器', '智能灯光色彩控制'],
      useCasesEn: ['Design tool eyedroppers', 'Theme palette pickers', 'Smart lighting color wheels'],
      engineeringZh: ['连续光谱色域像素级同步采样，HEX/RGB 100% 一致', 'WebGL2 球面凸镜径向放大与动态色晕反馈', '前景层高分锐利双环高光与准星中心点'],
      engineeringEn: ['Pixel-accurate spectrum sampling guaranteeing exact HEX & RGB sync', 'Spherical WebGL2 radial magnification with reactive color aura', 'Razor-sharp foreground specular double ring and center reticle'],
    },
    html: `<div class="gl-wrap"><canvas class="gl-canvas" id="gl"></canvas><canvas class="fg-canvas" id="fg"></canvas></div>`,
    css: `
      .gl-wrap { position: relative; width: 100%; height: 100%; overflow: hidden; }
      .gl-canvas, .fg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
      .gl-canvas { cursor: crosshair; touch-action: none; }
      .fg-canvas { pointer-events: none; }
    `,
    js: `
      const canvas = document.getElementById('gl');
      const fg = document.getElementById('fg');
      const fgCtx = fg.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(stage, 2400);

      const lx = new FORMA.Spring(0.46, { stiffness: 175, damping: 22 });
      const ly = new FORMA.Spring(0.48, { stiffness: 175, damping: 22 });
      const loupeScale = new FORMA.Spring(1, { stiffness: 300, damping: 22 });

      let dims = surface.resize();
      let dragging = false;

      function syncFgSize() {
        const dpr = dims.dpr || 1;
        const fw = Math.max(1, Math.round(dims.width * dpr));
        const fh = Math.max(1, Math.round(dims.height * dpr));
        if (fg.width !== fw || fg.height !== fh) {
          fg.width = fw;
          fg.height = fh;
        }
      }
      syncFgSize();

      function hslToRgb(h, s, l) {
        const hue = ((h % 360) + 360) % 360;
        const c = (1 - Math.abs(2 * l - 1)) * s;
        const hp = hue / 60;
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
          Math.round(FORMA.clamp(r + m, 0, 1) * 255),
          Math.round(FORMA.clamp(g + m, 0, 1) * 255),
          Math.round(FORMA.clamp(b + m, 0, 1) * 255),
        ];
      }

      function toHex(rgb) {
        return '#' + rgb.map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase();
      }

      // Spectrum mapping matching reference: Blue(210°) -> Violet(285°) -> Rose/Red(355°) -> Amber(42°) -> Green(120°)
      function sampleSpectrum(nx, ny) {
        const hue = (205 + nx * 275) % 360;
        const sat = FORMA.lerp(0.76, 0.96, ny);
        const light = FORMA.lerp(0.74, 0.48, ny);
        return hslToRgb(hue, sat, light);
      }

      function getLayout(w, h) {
        const cardW = Math.min(w * 0.68, h * 0.98, 490);
        const cardH = cardW * 0.66;
        const cx = w * 0.5;
        const cy = h * 0.5;
        const left = cx - cardW * 0.5;
        const top = cy - cardH * 0.5;
        const pad = Math.max(12, cardW * 0.042);
        const headerH = Math.max(32, cardH * 0.175);
        const fx = left + pad;
        const fy = top + headerH + pad * 0.5;
        const fw = cardW - pad * 2;
        const fh = cardH - headerH - pad * 1.5;
        return { cardW, cardH, cx, cy, left, top, pad, headerH, fx, fy, fw, fh };
      }

      function updateFromPointer(clientX, clientY) {
        const rect = canvas.getBoundingClientRect();
        const lay = getLayout(dims.width, dims.height);
        const nx = FORMA.clamp((clientX - rect.left - lay.fx) / lay.fw, 0.06, 0.94);
        const ny = FORMA.clamp((clientY - rect.top - lay.fy) / lay.fh, 0.08, 0.92);
        lx.set(nx);
        ly.set(ny);
      }

      canvas.addEventListener('pointerdown', (e) => {
        dragging = true;
        canvas.setPointerCapture(e.pointerId);
        loupeScale.set(1.1);
        idle.markInput();
        updateFromPointer(e.clientX, e.clientY);
      });
      canvas.addEventListener('pointermove', (e) => {
        if (dragging || e.pointerType === 'mouse') {
          idle.markInput();
          updateFromPointer(e.clientX, e.clientY);
        }
      });
      function endDrag() {
        dragging = false;
        loupeScale.set(1);
      }
      canvas.addEventListener('pointerup', endDrag);
      canvas.addEventListener('pointercancel', endDrag);

      const ro = new ResizeObserver(() => {
        dims = surface.resize();
        syncFgSize();
      });
      ro.observe(canvas);

      FORMA.createLoop(({ dt, elapsed }) => {
        const w = dims.width, h = dims.height, dpr = dims.dpr;
        const lay = getLayout(w, h);
        const dark = FORMA.theme === 'dark';

        if (idle.idle) {
          // Graceful curved sweep across magenta -> violet -> cobalt -> emerald
          const t = elapsed * 0.85;
          lx.set(0.46 - 0.30 * Math.sin(t * 0.9));
          ly.set(0.48 + 0.30 * Math.sin(t * 1.45 - 0.5));
        }

        const nx = FORMA.clamp(lx.step(dt), 0.04, 0.96);
        const ny = FORMA.clamp(ly.step(dt), 0.06, 0.94);
        const ls = loupeScale.step(dt);

        const rgb = sampleSpectrum(nx, ny);
        const hex = toHex(rgb);
        const px = lay.fx + nx * lay.fw;
        const py = lay.fy + ny * lay.fh;
        const loupeR = Math.max(26, Math.min(44, lay.fh * 0.24)) * ls;

        // 1) Pure gallery stage + white Apple inspector card + continuous spectrum field
        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050508' : '#f4f5f9';
          ctx.fillRect(0, 0, bw, bh);

          // Elevated white card
          ctx.save();
          ctx.shadowColor = dark ? 'rgba(0,0,0,0.62)' : 'rgba(15,23,42,0.09)';
          ctx.shadowBlur = 28;
          ctx.shadowOffsetY = 10;
          ctx.fillStyle = dark ? '#13151d' : '#ffffff';
          ctx.beginPath();
          ctx.roundRect(lay.left, lay.top, lay.cardW, lay.cardH, 24);
          ctx.fill();
          ctx.restore();

          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.06)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.roundRect(lay.left, lay.top, lay.cardW, lay.cardH, 24);
          ctx.stroke();

          // Continuous HSL spectrum field
          ctx.save();
          ctx.beginPath();
          ctx.roundRect(lay.fx, lay.fy, lay.fw, lay.fh, 16);
          ctx.clip();

          const hueGrad = ctx.createLinearGradient(lay.fx, 0, lay.fx + lay.fw, 0);
          for (let i = 0; i <= 12; i++) {
            const t0 = i / 12;
            const h0 = (205 + t0 * 275) % 360;
            hueGrad.addColorStop(t0, 'hsl(' + Math.round(h0) + ', 92%, 52%)');
          }
          ctx.fillStyle = hueGrad;
          ctx.fillRect(lay.fx, lay.fy, lay.fw, lay.fh);

          // Soft pastel-white fade along top edge matching iOS spectrum aesthetic
          const topFade = ctx.createLinearGradient(0, lay.fy, 0, lay.fy + lay.fh);
          topFade.addColorStop(0, 'rgba(255,255,255,0.52)');
          topFade.addColorStop(0.55, 'rgba(255,255,255,0.04)');
          topFade.addColorStop(1, 'rgba(0,0,0,0.06)');
          ctx.fillStyle = topFade;
          ctx.fillRect(lay.fx, lay.fy, lay.fw, lay.fh);

          // Ultra-fine optical calibration grid so convex glass magnification visibly bends lines
          ctx.strokeStyle = 'rgba(255,255,255,0.16)';
          ctx.lineWidth = 1;
          const step = Math.max(18, Math.round(lay.fw / 14));
          ctx.beginPath();
          for (let gx = lay.fx + step; gx < lay.fx + lay.fw; gx += step) {
            ctx.moveTo(gx, lay.fy); ctx.lineTo(gx, lay.fy + lay.fh);
          }
          for (let gy = lay.fy + step; gy < lay.fy + lay.fh; gy += step) {
            ctx.moveTo(lay.fx, gy); ctx.lineTo(lay.fx + lay.fw, gy);
          }
          ctx.stroke();

          // Tight reactive colored drop shadow strictly clipped inside the spectrum field
          const lShad = ctx.createRadialGradient(px, py + 8, loupeR * 0.3, px, py + 8, loupeR * 1.65);
          lShad.addColorStop(0, 'rgba(15, 23, 42, 0.28)');
          lShad.addColorStop(0.55, hex + '44');
          lShad.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = lShad;
          ctx.fillRect(lay.fx, lay.fy, lay.fw, lay.fh);

          ctx.restore();
        });

        // 2) WebGL2 Spherical Convex Optical Glass Loupe
        surface.render([
          { x: px, y: py, r: loupeR, circle: true },
        ], {
          time: elapsed,
          dark: false,
          smoothK: 0.0,
          bevelWidth: 0.044,
          refract: Number(FORMA.params.refract ?? 0.044),
          dispersion: Number(FORMA.params.dispersion ?? 0.007),
          blurRadius: 0.0,
          tintAlpha: 0.08,
          accent: hex,
          glowColor: hex,
          glowStrength: 0.0,
        });

        // 3) Crisp Foreground Overlay: Top Header Telemetry + Loupe Specular Rings & Center Pinpoint
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        // Top header bar: swatch dot + HEX on left, RGB on right
        const headCy = lay.top + lay.headerH * 0.56 + 2;
        const swR = Math.max(7.5, Math.min(10, lay.headerH * 0.22));
        fgCtx.fillStyle = hex;
        fgCtx.beginPath();
        fgCtx.arc(lay.fx + swR + 2, headCy, swR, 0, Math.PI * 2);
        fgCtx.fill();
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.28)' : 'rgba(15,23,42,0.12)';
        fgCtx.lineWidth = 1;
        fgCtx.stroke();

        const hf = Math.max(13, Math.min(16.5, lay.headerH * 0.38));
        fgCtx.textBaseline = 'middle';
        fgCtx.textAlign = 'left';
        fgCtx.fillStyle = dark ? '#f8fafc' : '#111827';
        fgCtx.font = '700 ' + hf + 'px "SF Mono", ui-monospace, monospace';
        fgCtx.fillText(hex, lay.fx + swR * 2 + 12, headCy + 0.5);

        const rf = Math.max(12, Math.min(14.5, lay.headerH * 0.33));
        fgCtx.textAlign = 'right';
        fgCtx.fillStyle = dark ? 'rgba(226,232,240,0.56)' : '#8e95a5';
        fgCtx.font = '500 ' + rf + 'px "SF Mono", ui-monospace, monospace';
        fgCtx.fillText('RGB ' + rgb[0] + ', ' + rgb[1] + ', ' + rgb[2], lay.fx + lay.fw - 2, headCy + 0.5);

        // Crisp double specular ring, top-left convex glass crescent & pinpoint dot on the spherical glass loupe
        fgCtx.strokeStyle = 'rgba(255,255,255,0.95)';
        fgCtx.lineWidth = 2;
        fgCtx.beginPath();
        fgCtx.arc(px, py, loupeR - 1, 0, Math.PI * 2);
        fgCtx.stroke();

        fgCtx.strokeStyle = 'rgba(255,255,255,0.48)';
        fgCtx.lineWidth = 1.3;
        fgCtx.beginPath();
        fgCtx.arc(px, py, loupeR * 0.72, 0, Math.PI * 2);
        fgCtx.stroke();

        // Top-left convex dome specular catchlight arc
        fgCtx.strokeStyle = 'rgba(255,255,255,0.68)';
        fgCtx.lineWidth = 2.2;
        fgCtx.lineCap = 'round';
        fgCtx.beginPath();
        fgCtx.arc(px, py, loupeR * 0.84, Math.PI * 1.12, Math.PI * 1.48);
        fgCtx.stroke();

        // Tiny center sampling pinpoint
        fgCtx.fillStyle = '#ffffff';
        fgCtx.shadowColor = 'rgba(0,0,0,0.35)';
        fgCtx.shadowBlur = 4;
        fgCtx.beginPath();
        fgCtx.arc(px, py, 3, 0, Math.PI * 2);
        fgCtx.fill();

        fgCtx.restore();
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
    summaryZh: '三联晶透苹果微件便当盒（天气 22°、电量圆环 94%、时间 12:40），点击底部极简图标胶囊或卡片通过独立四轴弹簧丝滑变形重排。',
    summaryEn: '3-widget crystal Liquid Glass Apple bento cluster (22° weather, 94% ring, 12:40 time) smoothly morphing layout geometry and internal widget density via 4-axis springs.',
    tags: ['液态玻璃', '苹果风'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: false,
    params: [
      { key: 'accent', labelZh: '图表强调色', labelEn: 'Chart Accent', type: 'color', defaultValue: '#0088ff' },
      { key: 'springTension', labelZh: '弹簧刚度', labelEn: 'Spring Stiffness', type: 'range', defaultValue: 220, min: 130, max: 350, step: 10 },
      { key: 'gap', labelZh: '网格间距', labelEn: 'Grid Gap', type: 'range', defaultValue: 12, min: 6, max: 18, step: 1, unit: 'px' },
    ],
    designNotes: {
      intentZh: '高度还原苹果桌面微件便当盒的清爽视觉与内容自适应变形：不同占位下各卡片智能切换大号图表/圆环与紧凑态。',
      intentEn: 'Showcases adaptive Apple widget choreography where weather bars, battery ring, and time fluidly transition between compact and hero formats.',
      useCasesZh: ['仪表盘自适应布局切换', '产品特性 Bento 展示墙', '多窗口工作区重排'],
      useCasesEn: ['Adaptive dashboard layout switchers', 'Product feature Bento showcases', 'Multi-pane workspace rearrangements'],
      engineeringZh: ['每张微件独立 (x, y, w, h) 四轴阻尼弹簧', '按实时尺寸平滑切换 Hero 态与 Compact 态内容布局', '底部极简三图标几何布局切换胶囊'],
      engineeringEn: ['Independent 4-axis (x, y, w, h) springs per widget tile', 'Smooth Hero vs Compact internal layout adaptation', 'Minimalist 3-icon geometric layout switcher pill'],
    },
    html: `
      <div class="bento-shell">
        <div class="bento-stage" id="bentoStage">
          <!-- Weather Widget -->
          <div class="b-tile t-weather" data-i="0">
            <div class="w-top">
              <span class="s-dot amber"></span>
              <strong class="w-temp tabular">22°</strong>
            </div>
            <div class="w-bars" aria-hidden="true">
              <span class="bar" style="--bh:38%"></span>
              <span class="bar" style="--bh:58%"></span>
              <span class="bar" style="--bh:92%"></span>
              <span class="bar" style="--bh:66%"></span>
            </div>
          </div>

          <!-- Battery Ring Widget -->
          <div class="b-tile t-battery" data-i="1">
            <div class="bat-main">
              <div class="ring-wrap">
                <svg class="ring-svg" viewBox="0 0 64 64">
                  <circle class="ring-bg" cx="32" cy="32" r="25" />
                  <circle class="ring-fg" cx="32" cy="32" r="25" />
                </svg>
                <span class="ring-inner tabular">94%</span>
              </div>
              <strong class="bat-side tabular">94%</strong>
            </div>
            <div class="bat-segs" aria-hidden="true">
              <span class="seg on"></span>
              <span class="seg on"></span>
              <span class="seg on"></span>
              <span class="seg"></span>
            </div>
          </div>

          <!-- Time / Schedule Widget -->
          <div class="b-tile t-time" data-i="2">
            <div class="tm-top">
              <span class="s-dot purple"></span>
              <strong class="tm-val tabular">12:40</strong>
            </div>
            <div class="tm-pills" aria-hidden="true">
              <span class="tp p1"></span>
              <span class="tp p2"></span>
            </div>
          </div>
        </div>

        <div class="bento-dock" role="tablist" aria-label="Bento Layouts">
          <button class="d-btn active" data-l="0" aria-label="Weather Hero">
            <svg viewBox="0 0 18 14"><rect x="1" y="1" width="7" height="12" rx="2"/><rect x="10" y="1" width="7" height="5" rx="1.6"/><rect x="10" y="8" width="7" height="5" rx="1.6"/></svg>
          </button>
          <button class="d-btn" data-l="1" aria-label="Battery Hero">
            <svg viewBox="0 0 18 14"><rect x="1" y="1" width="7" height="5" rx="1.6"/><rect x="1" y="8" width="7" height="5" rx="1.6"/><rect x="10" y="1" width="7" height="12" rx="2"/></svg>
          </button>
          <button class="d-btn" data-l="2" aria-label="Time Hero">
            <svg viewBox="0 0 18 14"><rect x="1" y="1" width="16" height="5.5" rx="1.8"/><rect x="1" y="8.2" width="7.2" height="4.8" rx="1.5"/><rect x="9.8" y="8.2" width="7.2" height="4.8" rx="1.5"/></svg>
          </button>
        </div>
      </div>
    `,
    css: `
      #stage { background: #ffffff; }
      [data-theme="dark"] #stage { background: #050508; }
      .bento-shell {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: clamp(14px, 2.8vw, 20px);
        width: min(410px, 80vw);
      }
      .bento-stage {
        position: relative;
        width: 100%;
        height: clamp(190px, 34vw, 240px);
      }
      .b-tile {
        position: absolute;
        left: 0;
        top: 0;
        border-radius: 26px;
        padding: clamp(14px, 2.6vw, 20px);
        background: linear-gradient(180deg, rgba(255,255,255,0.99) 0%, rgba(246,248,252,0.95) 100%);
        border: 1.5px solid rgba(255, 255, 255, 0.98);
        box-shadow:
          0 14px 32px rgba(15, 23, 42, 0.085),
          0 2px 8px rgba(15, 23, 42, 0.04),
          inset 0 1px 0 rgba(255, 255, 255, 1),
          0 0 0 1px rgba(15, 23, 42, 0.055);
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        overflow: hidden;
        cursor: pointer;
        will-change: transform, width, height;
      }
      [data-theme="dark"] .b-tile {
        background: linear-gradient(180deg, rgba(30,33,44,0.94) 0%, rgba(20,22,30,0.92) 100%);
        border-color: rgba(255, 255, 255, 0.14);
        box-shadow: 0 18px 40px rgba(0, 0, 0, 0.58), inset 0 1px 0 rgba(255,255,255,0.12);
      }

      .s-dot {
        width: 12px;
        height: 12px;
        border-radius: 50%;
        display: inline-block;
        flex-shrink: 0;
      }
      .s-dot.amber {
        background: radial-gradient(circle at 35% 30%, #fde047, #ff8d28);
        box-shadow: 0 2px 8px rgba(255, 141, 40, 0.44);
      }
      .s-dot.purple {
        background: radial-gradient(circle at 35% 30%, #d8b4fe, #a855f7);
        box-shadow: 0 2px 8px rgba(168, 85, 247, 0.38);
      }

      /* Weather widget */
      .w-top {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 7px;
      }
      .w-temp {
        font-size: clamp(24px, 4.6vw, 33px);
        font-weight: 700;
        letter-spacing: -0.03em;
        color: var(--ink);
        line-height: 1;
        transition: font-size 220ms ease;
      }
      .t-weather.compact .w-temp {
        font-size: clamp(17px, 3vw, 22px);
      }
      .w-bars {
        display: flex;
        align-items: flex-end;
        justify-content: space-between;
        gap: 10px;
        height: 44%;
        width: 100%;
        padding: 8px 4px 0;
        transition: opacity 200ms ease, height 220ms ease;
      }
      .t-weather.compact .w-bars {
        opacity: 0;
        height: 0;
        padding-top: 0;
        pointer-events: none;
      }
      .w-bars .bar {
        flex: 1;
        max-width: 17px;
        height: var(--bh);
        border-radius: 999px;
        background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 76%, #60a5fa), var(--accent));
      }

      /* Battery widget */
      .t-battery {
        align-items: center;
        justify-content: center;
        gap: 14px;
      }
      .t-battery.compact {
        align-items: flex-start;
        justify-content: center;
        gap: 0;
      }
      .bat-main {
        display: flex;
        align-items: center;
        gap: 11px;
      }
      .ring-wrap {
        position: relative;
        width: clamp(72px, 14vw, 96px);
        height: clamp(72px, 14vw, 96px);
        display: flex;
        align-items: center;
        justify-content: center;
        transition: width 220ms ease, height 220ms ease;
      }
      .t-battery.compact .ring-wrap {
        width: clamp(34px, 6.2vw, 44px);
        height: clamp(34px, 6.2vw, 44px);
      }
      .ring-svg {
        width: 100%;
        height: 100%;
        transform: rotate(-90deg);
      }
      .ring-bg {
        fill: none;
        stroke: rgba(52, 199, 89, 0.16);
        stroke-width: 7;
      }
      .ring-fg {
        fill: none;
        stroke: #34c759;
        stroke-width: 7;
        stroke-linecap: round;
        stroke-dasharray: 157;
        stroke-dashoffset: 10;
      }
      .ring-inner {
        position: absolute;
        font-size: clamp(15px, 3vw, 21px);
        font-weight: 700;
        color: var(--ink);
        transition: opacity 180ms ease;
      }
      .t-battery.compact .ring-inner {
        opacity: 0;
      }
      .bat-side {
        font-size: clamp(15px, 2.9vw, 20px);
        font-weight: 700;
        color: var(--ink);
        display: none;
      }
      .t-battery.compact .bat-side {
        display: inline-block;
      }
      .bat-segs {
        display: flex;
        gap: 8px;
        width: 82%;
        transition: opacity 180ms ease, height 200ms ease;
      }
      .t-battery.compact .bat-segs {
        opacity: 0;
        height: 0;
        overflow: hidden;
      }
      .bat-segs .seg {
        flex: 1;
        height: 8.5px;
        border-radius: 999px;
        background: rgba(52, 199, 89, 0.24);
      }
      .bat-segs .seg.on {
        background: #34c759;
      }

      /* Time widget */
      .tm-top {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 6px;
      }
      .t-time.wide .tm-top {
        flex-direction: row;
        align-items: center;
        gap: 10px;
      }
      .tm-val {
        font-size: clamp(16px, 3vw, 22px);
        font-weight: 700;
        letter-spacing: -0.02em;
        color: var(--ink);
        line-height: 1.05;
      }
      .t-time.wide .tm-val {
        font-size: clamp(20px, 4vw, 28px);
      }
      .tm-pills {
        display: flex;
        gap: 8px;
        width: 100%;
        opacity: 0;
        height: 0;
        overflow: hidden;
        transition: opacity 200ms ease;
      }
      .t-time.wide .tm-pills {
        opacity: 1;
        height: 8px;
      }
      .tp {
        height: 100%;
        border-radius: 999px;
      }
      .tp.p1 { flex: 1.4; background: rgba(168, 85, 247, 0.72); }
      .tp.p2 { flex: 1; background: rgba(168, 85, 247, 0.22); }

      /* Bottom mini layout switcher pill */
      .bento-dock {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 4px 6px;
        border-radius: 999px;
        background: #ffffff;
        border: 1px solid rgba(15, 23, 42, 0.07);
        box-shadow: 0 8px 20px rgba(15, 23, 42, 0.08);
      }
      [data-theme="dark"] .bento-dock {
        background: #181a24;
        border-color: rgba(255, 255, 255, 0.12);
      }
      .d-btn {
        border: none;
        background: transparent;
        width: 28px;
        height: 22px;
        border-radius: 999px;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        padding: 0;
        color: #cbd5e1;
        transition: background 180ms ease, color 180ms ease;
      }
      [data-theme="dark"] .d-btn { color: rgba(255,255,255,0.28); }
      .d-btn svg {
        width: 15px;
        height: 12px;
        fill: currentColor;
      }
      .d-btn.active {
        background: rgba(15, 23, 42, 0.06);
        color: #1f2937;
      }
      [data-theme="dark"] .d-btn.active {
        background: rgba(255, 255, 255, 0.14);
        color: #f8fafc;
      }
    `,
    js: `
      const bentoStage = document.getElementById('bentoStage');
      const tiles = Array.from(bentoStage.querySelectorAll('.b-tile'));
      const btns = Array.from(stage.querySelectorAll('.d-btn'));
      const idle = FORMA.createIdleController(stage, 2600);

      // 3 crisp non-overlapping 3-widget layouts on a 2x2 grid: [colStart, rowStart, colSpan, rowSpan]
      const layouts = [
        // 0: Weather Hero Left | Battery Top-Right | Time Bottom-Right
        [ [0, 0, 0.98, 2], [0.98, 0, 1.02, 1], [0.98, 1, 1.02, 1] ],
        // 1: Weather Top-Left | Battery Hero Right | Time Bottom-Left
        [ [0, 0, 0.86, 1], [0.86, 0, 1.14, 2], [0, 1, 0.86, 1] ],
        // 2: Weather Bottom-Left | Battery Bottom-Right | Time Hero Top
        [ [0, 1, 1, 1], [1, 1, 1, 1], [0, 0, 2, 1] ],
      ];

      let currentLayout = 0;
      let lastIdleLayout = 0;

      const springs = tiles.map(() => ({
        x: new FORMA.Spring(0, { stiffness: 220, damping: 23 }),
        y: new FORMA.Spring(0, { stiffness: 220, damping: 23 }),
        w: new FORMA.Spring(140, { stiffness: 220, damping: 23 }),
        h: new FORMA.Spring(100, { stiffness: 220, damping: 23 }),
      }));

      function computeTargets(layoutIdx, snapNow) {
        const rect = bentoStage.getBoundingClientRect();
        const W = rect.width || 380;
        const H = rect.height || 210;
        const gap = Number(FORMA.params.gap ?? 12);
        const tension = Number(FORMA.params.springTension ?? 220);
        const spec = layouts[layoutIdx];

        for (let i = 0; i < tiles.length; i++) {
          const [cs, rs, cw, rh] = spec[i];
          const tx = (cs / 2) * (W + gap);
          const ty = (rs / 2) * (H + gap);
          const tw = (cw / 2) * (W + gap) - gap;
          const th = (rh / 2) * (H + gap) - gap;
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

      bentoStage.addEventListener('click', () => {
        idle.markInput();
        setLayout(currentLayout + 1);
      });

      const ro = new ResizeObserver(() => computeTargets(currentLayout, false));
      ro.observe(bentoStage);

      FORMA.onUpdate(() => computeTargets(currentLayout, false));
      computeTargets(0, true);

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          const next = Math.floor((Math.max(0, elapsed) + 0.55) / 1.15) % layouts.length;
          if (next !== lastIdleLayout) {
            lastIdleLayout = next;
            setLayout(next);
          }
        }

        const stageH = bentoStage.getBoundingClientRect().height || 210;
        const stageW = bentoStage.getBoundingClientRect().width || 380;

        for (let i = 0; i < tiles.length; i++) {
          const sp = springs[i];
          const x = sp.x.step(dt);
          const y = sp.y.step(dt);
          const w = sp.w.step(dt);
          const h = sp.h.step(dt);
          const el = tiles[i];
          el.style.transform = 'translate3d(' + x.toFixed(2) + 'px,' + y.toFixed(2) + 'px,0)';
          el.style.width = Math.max(40, w).toFixed(2) + 'px';
          el.style.height = Math.max(40, h).toFixed(2) + 'px';

          const isCompact = h < stageH * 0.68;
          el.classList.toggle('compact', isCompact);
          if (i === 2) {
            el.classList.toggle('wide', w > stageW * 0.72);
          }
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
    summaryZh: '纯净画廊悬浮光感渐变液态玻璃壁纸卡片栈（Aurora / Sunset / Meadow / Lavender），支持物理滑出回流堆底与 3D 悬停视差倾角。',
    summaryEn: 'Pure gallery luminous gradient Liquid Glass wallpaper deck (Aurora, Sunset, Meadow, Lavender) with elastic slide-and-tuck recycling and 3D parallax tilt.',
    tags: ['液态玻璃', '苹果风'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: false,
    params: [
      { key: 'accent', labelZh: '主光感色', labelEn: 'Highlight Accent', type: 'color', defaultValue: '#0088ff' },
      { key: 'tiltAmount', labelZh: '3D 视差倾角', labelEn: '3D Tilt', type: 'range', defaultValue: 10, min: 3, max: 18, step: 1, unit: '°' },
      { key: 'stackSpread', labelZh: '堆叠露边', labelEn: 'Stack Peek', type: 'range', defaultValue: 4, min: 2, max: 10, step: 1, unit: 'px' },
    ],
    designNotes: {
      intentZh: '构建苹果壁纸与相册卡栈标志性的滑出旋角与丝滑回插栈底物理节奏，每张卡自带晶莹内发光玻璃边与毛玻璃标题胶囊。',
      intentEn: 'Recreates the signature Apple wallpaper deck slide-out, slight clockwise fan rotation, and smooth behind-stack tuck choreography.',
      useCasesZh: ['壁纸与主题画廊', '推荐卡片滑动浏览', '作品集焦点卡片栈'],
      useCasesEn: ['Wallpaper and theme galleries', 'Swipeable featured decks', 'Portfolio highlight stacks'],
      engineeringZh: ['纯 CSS 多层光泽渐变与内高光镜面边零外链', '两阶段抛物线滑出—插底物理回流引擎', '支持鼠标拖拽切卡、单击切卡与悬停 3D 视差'],
      engineeringEn: ['Zero-dependency multi-stop glossy gradient cards with specular inner rims', 'Two-phase slide-out and tuck-behind cyclic spring animation', 'Pointer drag-to-throw, click-to-cycle, and 3D hover parallax'],
    },
    html: `
      <div class="deck-wrap" id="deckWrap">
        <div class="deck-stage" id="deckStage"></div>
      </div>
    `,
    css: `
      #stage { background: #ffffff; }
      [data-theme="dark"] #stage { background: #050508; }
      .deck-wrap {
        display: flex;
        align-items: center;
        justify-content: center;
        perspective: 1000px;
        width: 100%;
        height: 100%;
      }
      .deck-stage {
        position: relative;
        width: clamp(210px, 44vw, 310px);
        height: clamp(132px, 28vw, 196px);
        transform-style: preserve-3d;
        touch-action: none;
      }
      .w-card {
        position: absolute;
        inset: 0;
        border-radius: 26px;
        overflow: hidden;
        border: 1.8px solid rgba(255, 255, 255, 0.80);
        box-shadow:
          0 16px 34px rgba(15, 23, 42, 0.10),
          0 3px 10px rgba(15, 23, 42, 0.04),
          inset 0 0 0 1.5px rgba(255, 255, 255, 0.45),
          inset 0 2px 14px rgba(255, 255, 255, 0.58),
          inset 0 -8px 20px rgba(255, 255, 255, 0.22);
        cursor: grab;
        will-change: transform, opacity;
        display: flex;
        align-items: flex-end;
        padding: clamp(12px, 2.4vw, 17px);
      }
      .w-card.depth-1 {
        box-shadow:
          0 8px 18px rgba(15, 23, 42, 0.055),
          inset 0 0 0 1.5px rgba(255, 255, 255, 0.42),
          inset 0 2px 12px rgba(255, 255, 255, 0.52);
      }
      .w-card.depth-deep {
        box-shadow:
          0 4px 10px rgba(15, 23, 42, 0.035),
          inset 0 0 0 1.5px rgba(255, 255, 255, 0.36);
      }
      [data-theme="dark"] .w-card {
        box-shadow:
          0 20px 44px rgba(0, 0, 0, 0.52),
          inset 0 2px 10px rgba(255, 255, 255, 0.48);
      }
      .w-card:active { cursor: grabbing; }
      .w-sheen {
        position: absolute;
        inset: 0;
        background:
          radial-gradient(ellipse 84% 58% at 24% 8%, rgba(255,255,255,0.48), rgba(255,255,255,0) 70%),
          linear-gradient(180deg, rgba(255,255,255,0.24) 0%, rgba(255,255,255,0) 44%, rgba(255,255,255,0.16) 100%);
        pointer-events: none;
      }
      .w-pill {
        position: relative;
        z-index: 2;
        padding: 5px 16px;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.28);
        backdrop-filter: blur(14px) saturate(140%);
        -webkit-backdrop-filter: blur(14px) saturate(140%);
        border: 1.2px solid rgba(255, 255, 255, 0.72);
        box-shadow: 0 3px 10px rgba(0, 0, 0, 0.06), inset 0 1px 1px rgba(255, 255, 255, 0.70);
        color: #ffffff;
        font-size: clamp(11.5px, 2vw, 14px);
        font-weight: 600;
        letter-spacing: -0.01em;
        text-shadow: 0 1px 2px rgba(0, 0, 0, 0.10);
      }
    `,
    js: `
      const deckStage = document.getElementById('deckStage');
      const idle = FORMA.createIdleController(stage, 2400);

      const wallpapers = [
        {
          title: 'Aurora',
          bg: 'linear-gradient(135deg, #349eff 0%, #73caff 52%, #b4ebff 100%)',
        },
        {
          title: 'Sunset',
          bg: 'linear-gradient(135deg, #ff3b6b 0%, #ff7d87 52%, #ffd28a 100%)',
        },
        {
          title: 'Meadow',
          bg: 'linear-gradient(135deg, #38d975 0%, #7ceba5 52%, #baf7d0 100%)',
        },
        {
          title: 'Lavender',
          bg: 'linear-gradient(135deg, #8470ff 0%, #b09eff 52%, #ded4ff 100%)',
        },
      ];

      let order = [0, 1, 2, 3];
      const cards = wallpapers.map((wp, i) => {
        const el = document.createElement('div');
        el.className = 'w-card';
        el.style.background = wp.bg;
        el.innerHTML = '<div class="w-sheen"></div><span class="w-pill">' + wp.title + '</span>';
        deckStage.appendChild(el);
        return {
          id: i,
          el,
          x: new FORMA.Spring(0, { stiffness: 195, damping: 22 }),
          y: new FORMA.Spring(0, { stiffness: 195, damping: 22 }),
          rot: new FORMA.Spring(0, { stiffness: 195, damping: 21 }),
          scale: new FORMA.Spring(1, { stiffness: 210, damping: 24 }),
        };
      });

      const tiltX = new FORMA.Spring(0, { stiffness: 180, damping: 20 });
      const tiltY = new FORMA.Spring(0, { stiffness: 180, damping: 20 });

      let dragging = false;
      let startX = 0, startY = 0, dragX = 0, dragY = 0;

      // Two-phase slide-out & tuck-behind state machine for authentic Apple deck choreography
      let animCardIdx = -1;
      let animDir = 1;
      let animTimer = 0;
      let animSwapped = false;
      let nextAutoTime = 0.08;

      function syncTargets() {
        const spread = Number(FORMA.params.stackSpread ?? 4);
        order.forEach((cardIdx, depth) => {
          const c = cards[cardIdx];
          c.el.classList.toggle('depth-1', depth === 1);
          c.el.classList.toggle('depth-deep', depth >= 2);
          if (cardIdx === animCardIdx && !animSwapped) return;
          c.x.set(0);
          c.y.set(depth * (spread + 0.5));
          c.rot.set(0);
          c.scale.set(1 - depth * 0.024);
          c.el.style.zIndex = String(20 - depth);
        });
      }

      function triggerThrow(dir) {
        if (animCardIdx !== -1) return;
        const topIdx = order[0];
        animCardIdx = topIdx;
        animDir = dir >= 0 ? 1 : -1;
        animTimer = 0;
        animSwapped = false;

        const w = deckStage.getBoundingClientRect().width || 280;
        const c = cards[topIdx];
        c.x.set(animDir * w * 0.72);
        c.y.set(-6);
        c.rot.set(animDir * 6.8);
        c.scale.set(0.98);
        c.el.style.zIndex = '30';
      }

      deckStage.addEventListener('pointerdown', (e) => {
        dragging = true;
        animCardIdx = -1;
        startX = e.clientX;
        startY = e.clientY;
        dragX = 0;
        dragY = 0;
        deckStage.setPointerCapture(e.pointerId);
        idle.markInput();
      });

      deckStage.addEventListener('pointermove', (e) => {
        const rect = deckStage.getBoundingClientRect();
        const maxTilt = Number(FORMA.params.tiltAmount ?? 10);
        const nx = FORMA.clamp((e.clientX - rect.left) / rect.width - 0.5, -0.5, 0.5);
        const ny = FORMA.clamp((e.clientY - rect.top) / rect.height - 0.5, -0.5, 0.5);
        tiltY.set(nx * maxTilt * 1.6);
        tiltX.set(-ny * maxTilt * 1.6);

        if (!dragging) return;
        idle.markInput();
        dragX = e.clientX - startX;
        dragY = (e.clientY - startY) * 0.25;
        const top = cards[order[0]];
        top.x.set(dragX);
        top.y.set(dragY);
        top.rot.set(dragX * 0.055);
      });

      function releaseCard() {
        if (!dragging) return;
        dragging = false;
        if (Math.abs(dragX) > 48) {
          triggerThrow(dragX >= 0 ? 1 : -1);
        } else if (Math.abs(dragX) < 6 && Math.abs(dragY) < 6) {
          triggerThrow(1);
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
        if (animCardIdx !== -1) {
          animTimer += dt;
          if (!animSwapped && animTimer >= 0.44) {
            // At apex of slide-out, tuck card to the back of the stack
            animSwapped = true;
            const idxInOrder = order.indexOf(animCardIdx);
            if (idxInOrder !== -1) {
              order.splice(idxInOrder, 1);
              order.push(animCardIdx);
            }
            syncTargets();
          }
          if (animTimer >= 0.95) {
            animCardIdx = -1;
          }
        }

        if (idle.idle) {
          const maxTilt = Number(FORMA.params.tiltAmount ?? 10) * 0.32;
          tiltY.set(Math.sin(elapsed * 0.85) * maxTilt);
          tiltX.set(Math.cos(elapsed * 0.65) * maxTilt * 0.45);
          if (elapsed >= nextAutoTime && animCardIdx === -1) {
            nextAutoTime = elapsed + 1.55;
            triggerThrow(1);
          }
        } else {
          nextAutoTime = elapsed + 1.4;
        }

        const rx = tiltX.step(dt);
        const ry = tiltY.step(dt);

        order.forEach((cardIdx, depth) => {
          const c = cards[cardIdx];
          const x = c.x.step(dt);
          const y = c.y.step(dt);
          const rot = c.rot.step(dt);
          const sc = c.scale.step(dt);
          const parallax = depth === 0 ? 1 : 0.35;
          c.el.style.transform =
            'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,' + (-depth * 14) + 'px) ' +
            'rotateX(' + (rx * parallax).toFixed(2) + 'deg) ' +
            'rotateY(' + (ry * parallax).toFixed(2) + 'deg) ' +
            'rotateZ(' + rot.toFixed(2) + 'deg) ' +
            'scale(' + sc.toFixed(3) + ')';
          c.el.style.opacity = String(1 - depth * 0.04);
        });
      });
    `,
  },
];
