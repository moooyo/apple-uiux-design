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
      #stage { background: #efeff4; }
      [data-theme="dark"] #stage { background: #050508; }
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
      const surface = new FORMA.LiquidGlassSurface(canvas, { fullStageInteractive: true });
      const idle = FORMA.createIdleController(stage, 3600);

      // Resting state: R 8px (norm = 0), expands smoothly to R 36px on hover, cycles/drags up to R 72px+
      const radiusNorm = new FORMA.Spring(0.0, { stiffness: 135, damping: 19 });
      const smoothParam = new FORMA.Spring(Number(FORMA.params.smoothness ?? 60), { stiffness: 180, damping: 24 });
      const handleScale = new FORMA.Spring(1, { stiffness: 310, damping: 22 });

      const PRESET_RADII = [8, 36, 72];
      const MIN_R_VAL = 8;
      const MAX_R_VAL = 72;

      let dragging = false;
      let dragHandleMode = false;
      let pointerDownPos = null;
      let pointerMoved = false;
      let hovered = false;
      let pointerX = 0;
      let pointerY = 0;
      let pointerActive = 0;
      let presetIdx = 0;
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
        const size = Math.min(w * 0.31, h * 0.48, 224);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const left = cx - size * 0.5;
        const top = cy - size * 0.5;
        const minR = Math.max(8, size * 0.045);
        const maxR = size * 0.415;
        return { size, cx, cy, left, top, minR, maxR };
      }

      function rValToNorm(rVal) {
        return FORMA.clamp((rVal - MIN_R_VAL) / (MAX_R_VAL - MIN_R_VAL), 0, 1);
      }

      function updateFromHandlePointer(clientX, clientY) {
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
        const rect = canvas.getBoundingClientRect();
        const px = e.clientX - rect.left;
        const py = e.clientY - rect.top;
        const lay = getLayout(dims.width, dims.height);
        const curR = FORMA.lerp(lay.minR, lay.maxR, FORMA.clamp(radiusNorm.value, 0, 1));
        const hx = lay.left + curR;
        const hy = lay.top + curR;
        const distHandle = Math.hypot(px - hx, py - hy);

        dragging = true;
        dragHandleMode = distHandle <= 34;
        pointerDownPos = { x: px, y: py };
        pointerMoved = false;
        pointerX = px;
        pointerY = py;
        pointerActive = 1;
        canvas.classList.add('dragging');
        canvas.setPointerCapture(e.pointerId);
        handleScale.set(1.14);
        idle.markInput();

        if (dragHandleMode) {
          updateFromHandlePointer(e.clientX, e.clientY);
        }
      });

      canvas.addEventListener('pointermove', (e) => {
        const rect = canvas.getBoundingClientRect();
        const px = e.clientX - rect.left;
        const py = e.clientY - rect.top;
        pointerX = px;
        pointerY = py;
        pointerActive = 1;

        if (!hovered) {
          hovered = true;
          idle.markInput();
          if (radiusNorm.target < 0.08) {
            presetIdx = 1;
            radiusNorm.set(rValToNorm(36));
          }
        }
        if (!dragging) return;
        idle.markInput();
        if (pointerDownPos && Math.hypot(px - pointerDownPos.x, py - pointerDownPos.y) > 6) {
          pointerMoved = true;
        }
        if (dragHandleMode) {
          updateFromHandlePointer(e.clientX, e.clientY);
        }
      });

      function endDrag() {
        if (!dragging) return;
        const wasClick = !dragHandleMode && !pointerMoved && pointerDownPos;
        dragging = false;
        dragHandleMode = false;
        canvas.classList.remove('dragging');
        handleScale.set(1);

        if (wasClick) {
          const lay = getLayout(dims.width, dims.height);
          const inCard = pointerDownPos.x >= lay.left - 24 && pointerDownPos.x <= lay.left + lay.size + 24 &&
                         pointerDownPos.y >= lay.top - 24 && pointerDownPos.y <= lay.top + lay.size + 24;
          if (inCard) {
            const curVal = FORMA.lerp(MIN_R_VAL, MAX_R_VAL, FORMA.clamp(radiusNorm.target, 0, 1));
            if (curVal < 22) presetIdx = 1;
            else if (curVal < 54) presetIdx = 2;
            else presetIdx = 0;
            radiusNorm.set(rValToNorm(PRESET_RADII[presetIdx]));
          }
        }
      }
      canvas.addEventListener('pointerup', endDrag);
      canvas.addEventListener('pointercancel', endDrag);
      canvas.addEventListener('pointerleave', () => {
        pointerActive = 0;
        hovered = false;
      });

      FORMA.onUpdate(({ params }) => {
        if (typeof params.smoothness === 'number') {
          smoothParam.set(params.smoothness);
        }
      });

      const ro = new ResizeObserver(() => {
        dims = surface.resize();
        syncFgSize();
      });
      ro.observe(canvas);

      FORMA.createLoop(({ dt }) => {
        const w = dims.width, h = dims.height, dpr = dims.dpr;
        const lay = getLayout(w, h);
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#0088ff');
        const refractParam = Number(FORMA.params.refract ?? 0.026);

        const rn = FORMA.clamp(radiusNorm.step(dt), 0, 1);
        const baseSm = smoothParam.step(dt);
        const hs = handleScale.step(dt);

        const rPx = FORMA.lerp(lay.minR, lay.maxR, rn);
        const displayR = Math.round(FORMA.lerp(MIN_R_VAL, MAX_R_VAL, rn));
        // Exact iOS continuous curvature readout: 8px -> 41%, 36px -> 60%, 72px -> 84%
        const smoothShift = baseSm - 60;
        const displaySmooth = Math.round(FORMA.clamp(41 + ((displayR - 8) / 64) * 43 + smoothShift, 0, 100));

        const handleX = lay.left + rPx;
        const handleY = lay.top + rPx;
        const knobR = Math.max(10.5, Math.min(15.5, lay.size * 0.072)) * hs;

        // 1) Pure Apple gallery stage + fine architectural corner drafting guides
        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050508' : '#efeff4';
          ctx.fillRect(0, 0, bw, bh);

          // Delicate corner bounding extension lines & registration crosshairs
          const ext = Math.max(16, lay.size * 0.13);
          const cross = 4.5;
          ctx.save();
          ctx.strokeStyle = dark ? 'rgba(148,163,184,0.22)' : 'rgba(148,163,184,0.34)';
          ctx.lineWidth = 1;
          ctx.setLineDash([2.5, 3.5]);
          ctx.beginPath();
          ctx.moveTo(lay.left - ext, lay.top); ctx.lineTo(lay.left + lay.size + ext, lay.top);
          ctx.moveTo(lay.left - ext, lay.top + lay.size); ctx.lineTo(lay.left + lay.size + ext, lay.top + lay.size);
          ctx.moveTo(lay.left, lay.top - ext); ctx.lineTo(lay.left, lay.top + lay.size + ext);
          ctx.moveTo(lay.left + lay.size, lay.top - ext); ctx.lineTo(lay.left + lay.size, lay.top + lay.size + ext);
          ctx.stroke();

          ctx.setLineDash([]);
          ctx.strokeStyle = dark ? 'rgba(148,163,184,0.38)' : 'rgba(100,116,139,0.44)';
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

        // 2) Multi-slot WebGL2 SDF Liquid Glass (Slot 0 = crystal handle knob on top, Slot 1 = main squircle glass card)
        const glowAmt = 0.04 + rn * 0.78;
        const refractPx = FORMA.clamp(refractParam * 620, 8, 32);
        surface.renderLayers([
          {
            x: handleX,
            y: handleY,
            r: knobR,
            circle: true,
            refract: refractPx * 1.15,
            dispersion: 0.24,
            frost: 0.0,
            bevel: Math.max(7, knobR * 0.62),
            tintAlpha: dark ? 0.20 : 0.28,
            rimOutline: 0.26,
            shadowScale: 0.72,
            glowColor: accent,
            glowStrength: 0.42 + rn * 0.35,
            convexMag: 0.16,
          },
          {
            x: lay.cx,
            y: lay.cy,
            w: lay.size,
            h: lay.size,
            r: rPx,
            refract: refractPx,
            dispersion: 0.18,
            frost: 1.6,
            bevel: 18.0,
            tintAlpha: dark ? 0.34 : 0.74,
            rimOutline: 0.24,
            shadowScale: 1.15,
            glowColor: accent,
            glowStrength: glowAmt,
            lightX: pointerX,
            lightY: pointerY,
            lightR: lay.size * 0.55,
            lightAlpha: pointerActive * 0.45,
          },
        ], {
          dark,
          shadowMul: 1.18,
          shadowX: 0,
          shadowY: 12,
        });

        // 3) Crisp DPR Foreground Overlay (tangent construction circle, corner arc, handle dot, telemetry)
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        // Dashed construction circle & radial tangent lines for top-left corner radius
        if (rPx > 10) {
          fgCtx.save();
          fgCtx.strokeStyle = accent + (dark ? '88' : '66');
          fgCtx.lineWidth = 1.15;
          fgCtx.setLineDash([3, 3.5]);
          fgCtx.beginPath();
          fgCtx.arc(handleX, handleY, rPx, 0, Math.PI * 2);
          fgCtx.stroke();

          fgCtx.setLineDash([]);
          fgCtx.strokeStyle = accent + (dark ? '78' : '58');
          fgCtx.lineWidth = 1.1;
          fgCtx.beginPath();
          fgCtx.moveTo(handleX, handleY);
          fgCtx.lineTo(lay.left, handleY);
          fgCtx.moveTo(handleX, handleY);
          fgCtx.lineTo(handleX, lay.top);
          fgCtx.stroke();

          // Highlighted solid top-left corner arc
          fgCtx.strokeStyle = accent;
          fgCtx.lineWidth = 2.1;
          fgCtx.lineCap = 'round';
          fgCtx.beginPath();
          fgCtx.arc(handleX, handleY, rPx, Math.PI, Math.PI * 1.5);
          fgCtx.stroke();

          // Tangent anchor dots
          fgCtx.fillStyle = accent;
          fgCtx.beginPath();
          fgCtx.arc(lay.left, handleY, 2.5, 0, Math.PI * 2);
          fgCtx.arc(handleX, lay.top, 2.5, 0, Math.PI * 2);
          fgCtx.fill();
          fgCtx.restore();
        }

        // Crisp accent core & specular ring on the WebGL2 glass handle knob
        fgCtx.save();
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.72)' : 'rgba(255,255,255,0.96)';
        fgCtx.lineWidth = 1.3;
        fgCtx.beginPath();
        fgCtx.arc(handleX, handleY, knobR - 0.8, 0, Math.PI * 2);
        fgCtx.stroke();

        const coreGlow = fgCtx.createRadialGradient(handleX, handleY, 1, handleX, handleY, knobR * 0.62);
        coreGlow.addColorStop(0, accent + '55');
        coreGlow.addColorStop(1, accent + '00');
        fgCtx.fillStyle = coreGlow;
        fgCtx.beginPath();
        fgCtx.arc(handleX, handleY, knobR * 0.62, 0, Math.PI * 2);
        fgCtx.fill();

        fgCtx.fillStyle = accent;
        fgCtx.beginPath();
        fgCtx.arc(handleX, handleY, Math.max(3.2, knobR * 0.27), 0, Math.PI * 2);
        fgCtx.fill();
        fgCtx.restore();

        // Centered single-line telemetry inside card: "R 8px · 41% Smooth"
        const fontSize = Math.max(11.5, Math.min(14.5, lay.size * 0.068));
        const leftStr = 'R ' + displayR + 'px';
        const rightStr = ' · ' + displaySmooth + '% Smooth';
        fgCtx.textBaseline = 'middle';
        fgCtx.textAlign = 'left';

        fgCtx.font = '700 ' + fontSize + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        const wLeft = fgCtx.measureText(leftStr).width;
        fgCtx.font = '500 ' + fontSize + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        const wRight = fgCtx.measureText(rightStr).width;
        const startX = lay.cx - (wLeft + wRight) * 0.5;
        const textY = lay.cy;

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
      #stage { background: #ffffff; }
      [data-theme="dark"] #stage { background: #050508; }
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
      const surface = new FORMA.LiquidGlassSurface(canvas, { fullStageInteractive: true });
      const idle = FORMA.createIdleController(stage, 3600);

      const cols = 5;
      const rows = 3;
      const sx = new FORMA.Spring(0, { stiffness: 175, damping: 20 });
      const sy = new FORMA.Spring(0, { stiffness: 175, damping: 20 });
      const tiltSpring = new FORMA.Spring(0, { stiffness: 250, damping: 16 });
      const pulse = new FORMA.Spring(0, { stiffness: 170, damping: 16 });

      let dims = surface.resize();
      let dragging = false;
      let hovered = false;
      let pointerX = 0;
      let pointerY = 0;
      let pointerActive = 0;
      let lastSnapKey = '0,0';
      let clickStopIdx = 0;

      const clickStops = [
        [2, 1], [0, 2], [4, 2], [3, 0], [0, 0],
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
        const boardW = Math.min(w * 0.56, h * 0.88, 380);
        const boardH = boardW * 0.635;
        const cx = w * 0.5;
        const cy = h * 0.445;
        const left = cx - boardW * 0.5;
        const top = cy - boardH * 0.5;
        const padX = boardW * 0.115;
        const padY = boardH * 0.185;
        const cellW = (boardW - padX * 2) / (cols - 1);
        const cellH = (boardH - padY * 2) / (rows - 1);
        const tileSize = Math.min(cellW * 0.78, cellH * 0.82, 58);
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

      let downX = 0, downY = 0, movedDuringDrag = false;

      canvas.addEventListener('pointerdown', (e) => {
        const rect = canvas.getBoundingClientRect();
        downX = e.clientX - rect.left;
        downY = e.clientY - rect.top;
        movedDuringDrag = false;
        dragging = true;
        canvas.classList.add('dragging');
        canvas.setPointerCapture(e.pointerId);
        idle.markInput();
        pointerToGrid(e.clientX, e.clientY);
      });

      canvas.addEventListener('pointermove', (e) => {
        const rect = canvas.getBoundingClientRect();
        pointerX = e.clientX - rect.left;
        pointerY = e.clientY - rect.top;
        pointerActive = 1;

        if (!hovered) {
          hovered = true;
          idle.markInput();
          // Smooth showcase glide from resting X1·Y1 to center X3·Y2 on first hover
          if (Math.round(sx.target) === 0 && Math.round(sy.target) === 0) {
            sx.set(2);
            sy.set(1);
            pulse.snap(1);
            pulse.set(0);
          }
        }
        if (!dragging) return;
        idle.markInput();
        if (Math.hypot(pointerX - downX, pointerY - downY) > 6) {
          movedDuringDrag = true;
        }
        pointerToGrid(e.clientX, e.clientY);
      });

      function release() {
        if (!dragging) return;
        dragging = false;
        canvas.classList.remove('dragging');
        if (!movedDuringDrag) {
          const rx = Math.round(sx.target);
          const ry = Math.round(sy.target);
          sx.set(rx);
          sy.set(ry);
        } else {
          sx.set(Math.round(sx.target));
          sy.set(Math.round(sy.target));
        }
        pulse.snap(1);
        pulse.set(0);
      }
      canvas.addEventListener('pointerup', release);
      canvas.addEventListener('pointercancel', release);
      canvas.addEventListener('pointerleave', () => {
        pointerActive = 0;
        hovered = false;
      });

      const ro = new ResizeObserver(() => {
        dims = surface.resize();
        syncFgSize();
      });
      ro.observe(canvas);

      FORMA.createLoop(({ dt }) => {
        const w = dims.width, h = dims.height, dpr = dims.dpr;
        const g = getLayout(w, h);
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#0088ff');
        const refractParam = Number(FORMA.params.refract ?? 0.028);

        const gx = sx.step(dt);
        const gy = sy.step(dt);
        const pVal = pulse.step(dt);

        // Velocity-driven physical inertia tilt while flying between grid points
        const targetTilt = FORMA.clamp(sx.velocity * 0.095 + sy.velocity * 0.045, -0.42, 0.42);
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
        const velStretch = 1 + FORMA.clamp(Math.abs(sx.velocity) * 0.015, 0, 0.10);

        const pillW = Math.max(82, Math.min(104, g.boardW * 0.27));
        const pillH = Math.max(26, Math.min(31, g.boardH * 0.135));
        const pillCy = g.top + g.boardH + Math.max(22, h * 0.068);

        // 1) Pure gallery stage + crisp internal grid lines & dots (baked so WebGL2 tile truly refracts them!)
        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050508' : '#ffffff';
          ctx.fillRect(0, 0, bw, bh);

          // Clipped internal board grid & active crosshair beams so the tilted WebGL2 glass tile visibly refracts them
          ctx.save();
          ctx.beginPath();
          ctx.roundRect(g.left, g.top, g.boardW, g.boardH, 22);
          ctx.clip();

          // Subtle internal board grid lines
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.065)' : 'rgba(15,23,42,0.048)';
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

          // Active alignment beams drawn in bg so WebGL2 glass tile bends & disperses them
          const beamX = lockedX ? (g.left + g.padX + nearX * g.cellW) : tileX;
          const beamY = lockedY ? (g.top + g.padY + nearY * g.cellH) : tileY;

          ctx.strokeStyle = accent + (lockedX ? 'b8' : '70');
          ctx.lineWidth = lockedX ? 1.5 : 1.1;
          ctx.beginPath();
          ctx.moveTo(beamX, g.top + 8);
          ctx.lineTo(beamX, g.top + g.boardH - 8);
          ctx.stroke();

          ctx.strokeStyle = accent + (lockedY ? 'b8' : '70');
          ctx.lineWidth = lockedY ? 1.5 : 1.1;
          ctx.beginPath();
          ctx.moveTo(g.left + 8, beamY);
          ctx.lineTo(g.left + g.boardW - 8, beamY);
          ctx.stroke();

          // Grid intersection dots
          for (let c = 0; c < cols; c++) {
            for (let r = 0; r < rows; r++) {
              const dx = g.left + g.padX + c * g.cellW;
              const dy = g.top + g.padY + r * g.cellH;
              const onCross = (lockedX && c === nearX) || (lockedY && r === nearY);
              ctx.beginPath();
              ctx.arc(dx, dy, onCross ? 2.6 : 2.1, 0, Math.PI * 2);
              ctx.fillStyle = onCross
                ? (accent + 'cc')
                : (dark ? 'rgba(255,255,255,0.24)' : 'rgba(148,163,184,0.52)');
              ctx.fill();
            }
          }
          ctx.restore();
        });

        // 2) Multi-slot WebGL2 SDF Liquid Glass (Slot 0: tilted crystal tile on top, Slot 1: floating board, Slot 2: coordinate pill)
        const refractPx = FORMA.clamp(refractParam * 640, 10, 34);
        surface.renderLayers([
          {
            x: tileX,
            y: tileY,
            w: g.tileSize,
            h: g.tileSize,
            r: g.tileSize * 0.28,
            rot: tilt,
            sx: velStretch,
            sy: 1 / Math.sqrt(velStretch),
            refract: refractPx * 1.25,
            dispersion: 0.28,
            frost: 0.0,
            bevel: 13.0,
            tintAlpha: dark ? 0.16 : 0.22,
            rimOutline: 0.26,
            shadowScale: 0.85,
            glowColor: accent,
            glowStrength: 0.56,
            convexMag: 0.18,
          },
          {
            x: g.cx,
            y: g.cy,
            w: g.boardW,
            h: g.boardH,
            r: 22,
            refract: refractPx * 0.65,
            dispersion: 0.12,
            frost: 0.0,
            bevel: 18.0,
            tintAlpha: dark ? 0.18 : 0.24,
            rimOutline: 0.24,
            shadowScale: 1.18,
            lightX: pointerX,
            lightY: pointerY,
            lightR: g.boardW * 0.45,
            lightAlpha: pointerActive * 0.35,
          },
          {
            x: g.cx,
            y: pillCy,
            w: pillW,
            h: pillH,
            r: pillH * 0.5,
            refract: 10.0,
            dispersion: 0.10,
            frost: 1.2,
            bevel: 9.0,
            tintAlpha: dark ? 0.36 : 0.78,
            rimOutline: 0.22,
            shadowScale: 0.82,
          },
        ], {
          dark,
          shadowMul: 1.15,
          shadowX: 0,
          shadowY: 11,
        });

        // 3) Crisp Foreground Overlay: lock ripple, tile center dot, coordinate pill typography
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        // Subtle lock-in ripple ring clipped inside board
        if (pVal > 0.02) {
          fgCtx.save();
          fgCtx.beginPath();
          fgCtx.roundRect(g.left + 4, g.top + 4, g.boardW - 8, g.boardH - 8, 19);
          fgCtx.clip();
          const lx = g.left + g.padX + nearX * g.cellW;
          const ly = g.top + g.padY + nearY * g.cellH;
          fgCtx.beginPath();
          fgCtx.arc(lx, ly, g.tileSize * 0.42 + (1 - pVal) * 18, 0, Math.PI * 2);
          fgCtx.strokeStyle = accent;
          fgCtx.globalAlpha = pVal * 0.28;
          fgCtx.lineWidth = 1.3;
          fgCtx.stroke();
          fgCtx.restore();
        }

        // Crisp luminous center target dot + soft inner blue halo on the WebGL2 tilted glass tile
        const ts = g.tileSize;
        fgCtx.save();
        fgCtx.translate(tileX, tileY);
        fgCtx.rotate(tilt);
        fgCtx.scale(velStretch, 1 / Math.sqrt(velStretch));

        const innerGlow = fgCtx.createRadialGradient(0, 0, 1, 0, 0, ts * 0.40);
        innerGlow.addColorStop(0, accent + '48');
        innerGlow.addColorStop(1, accent + '00');
        fgCtx.fillStyle = innerGlow;
        fgCtx.beginPath();
        fgCtx.arc(0, 0, ts * 0.40, 0, Math.PI * 2);
        fgCtx.fill();

        fgCtx.fillStyle = accent;
        fgCtx.beginPath();
        fgCtx.arc(0, 0, 3.6, 0, Math.PI * 2);
        fgCtx.fill();
        fgCtx.restore();

        // Bottom floating coordinate pill typography: "● X1·Y1"
        const label = 'X' + (nearX + 1) + ' · Y' + (nearY + 1);
        const pf = Math.max(10.5, Math.min(12.5, pillH * 0.41));
        fgCtx.font = '700 ' + pf + 'px "SF Mono", ui-monospace, monospace';
        const tw = fgCtx.measureText(label).width;
        const totalW = 11 + tw;
        const sx0 = g.cx - totalW * 0.5;

        fgCtx.fillStyle = accent;
        fgCtx.beginPath();
        fgCtx.arc(sx0 + 3, pillCy, 3.0, 0, Math.PI * 2);
        fgCtx.fill();

        fgCtx.fillStyle = dark ? '#f8fafc' : '#111827';
        fgCtx.textAlign = 'left';
        fgCtx.textBaseline = 'middle';
        fgCtx.fillText(label, sx0 + 11, pillCy + 0.5);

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
      #stage { background: #efeff4; }
      [data-theme="dark"] #stage { background: #050508; }
      .gl-wrap { position: relative; width: 100%; height: 100%; overflow: hidden; }
      .gl-canvas, .fg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
      .gl-canvas { cursor: pointer; touch-action: none; }
      .fg-canvas { pointer-events: none; }
    `,
    js: `
      const canvas = document.getElementById('gl');
      const fg = document.getElementById('fg');
      const fgCtx = fg.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(canvas, { fullStageInteractive: true });
      const idle = FORMA.createIdleController(stage, 3600);

      const STOPS = [
        { val: 300, name: 'Light' },
        { val: 500, name: 'Medium' },
        { val: 600, name: 'Semibold' },
        { val: 800, name: 'Heavy' },
      ];

      // Resting state: 300 Light (index 0); glides smoothly to 600 Semibold (index 2) on hover
      const idxSpring = new FORMA.Spring(0, { stiffness: 125, damping: 18 });
      const pressSpring = new FORMA.Spring(1, { stiffness: 300, damping: 22 });

      let dims = surface.resize();
      let dragging = false;
      let dragInDock = false;
      let hovered = false;
      let pointerX = 0;
      let pointerY = 0;
      let pointerActive = 0;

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
        const cardW = Math.min(w * 0.56, h * 0.88, 368);
        const cardH = Math.min(cardW * 0.415, h * 0.38);
        const dockH = Math.max(42, Math.min(50, cardH * 0.32));
        const gap = Math.max(16, Math.min(22, h * 0.048));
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
        const rect = canvas.getBoundingClientRect();
        const py = e.clientY - rect.top;
        const lay = getLayout(dims.width, dims.height);
        dragging = true;
        dragInDock = Math.abs(py - lay.dockCy) <= lay.dockH * 0.82;
        canvas.setPointerCapture(e.pointerId);
        pressSpring.set(1.06);
        idle.markInput();
        if (dragInDock) {
          setFromPointer(e.clientX, false);
        }
      });

      canvas.addEventListener('pointermove', (e) => {
        const rect = canvas.getBoundingClientRect();
        pointerX = e.clientX - rect.left;
        pointerY = e.clientY - rect.top;
        pointerActive = 1;

        if (!hovered) {
          hovered = true;
          idle.markInput();
          if (Math.round(idxSpring.target) === 0) {
            idxSpring.set(2);
          }
        }
        if (!dragging || !dragInDock) return;
        idle.markInput();
        setFromPointer(e.clientX, false);
      });

      function endDrag() {
        if (!dragging) return;
        dragging = false;
        pressSpring.set(1);
        if (dragInDock) {
          idxSpring.set(Math.round(idxSpring.target));
        }
        dragInDock = false;
      }
      canvas.addEventListener('pointerup', endDrag);
      canvas.addEventListener('pointercancel', endDrag);
      canvas.addEventListener('pointerleave', () => {
        pointerActive = 0;
        hovered = false;
      });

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

      function labelForWeight(wVal) {
        if (wVal < 360) return 'Light';
        if (wVal < 470) return 'Regular';
        if (wVal < 560) return 'Medium';
        if (wVal < 700) return 'Semibold';
        return 'Heavy';
      }

      FORMA.createLoop(({ dt }) => {
        const w = dims.width, h = dims.height, dpr = dims.dpr;
        const lay = getLayout(w, h);
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#0088ff');
        const refractParam = Number(FORMA.params.refract ?? 0.026);
        const dispParam = Number(FORMA.params.dispersion ?? 0.004);

        const fIdx = FORMA.clamp(idxSpring.step(dt), 0, 3);
        const ps = pressSpring.step(dt);
        const weight = interpWeight(fIdx);
        const weightLabel = labelForWeight(weight);
        const norm = (weight - 300) / 500;

        const thumbX = lay.dockLeft + (fIdx + 0.5) * lay.segW;
        const thumbW = lay.segW * 0.86 * ps;
        const thumbH = lay.dockH * 0.80 * ps;
        const stretch = 1 + FORMA.clamp(Math.abs(idxSpring.velocity) * 0.036, 0, 0.20);
        const cardR = Math.min(26, lay.cardH * 0.18);

        // 1) Pure Apple gallery stage + dock numbers baked into bg so the gliding WebGL2 glass pill visibly refracts them!
        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050508' : '#efeff4';
          ctx.fillRect(0, 0, bw, bh);

          // Subtle recessed dock track pill
          ctx.save();
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.68)';
          ctx.beginPath();
          ctx.roundRect(lay.dockLeft, lay.dockCy - lay.dockH * 0.5, lay.dockW, lay.dockH, lay.dockH * 0.5);
          ctx.fill();
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.06)';
          ctx.lineWidth = 1;
          ctx.stroke();
          ctx.restore();

          // Bake dock numbers onto background so the crystal thumb physically magnifies & refracts them with chromatic edges!
          const dockFont = Math.max(11, Math.min(13.5, lay.dockH * 0.285));
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          for (let i = 0; i < 4; i++) {
            const sx0 = lay.dockLeft + (i + 0.5) * lay.segW;
            const dist = Math.abs(fIdx - i);
            const activeAmt = FORMA.clamp(1 - dist * 1.35, 0, 1);
            ctx.font = (activeAmt > 0.45 ? '700 ' : '500 ') + dockFont + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
            ctx.fillStyle = activeAmt > 0.4
              ? accent
              : (dark ? 'rgba(255,255,255,0.46)' : '#64748b');
            ctx.fillText(String(STOPS[i].val), sx0, lay.dockCy + 0.5);
          }
        });

        // 2) Multi-slot WebGL2 SDF Liquid Glass (Slot 0 = gliding crystal pill thumb, Slot 1 = hero specimen card, Slot 2 = dock tray)
        const refractPx = FORMA.clamp(refractParam * 640, 10, 34);
        const dispFrac = FORMA.clamp(dispParam * 48, 0.08, 0.45);
        surface.renderLayers([
          {
            x: thumbX,
            y: lay.dockCy,
            w: thumbW,
            h: thumbH,
            r: thumbH * 0.5,
            sx: stretch,
            sy: 1 / Math.sqrt(stretch),
            refract: refractPx * 1.15,
            dispersion: dispFrac * 1.35,
            frost: 0.0,
            bevel: 11.0,
            tintAlpha: dark ? 0.16 : 0.22,
            rimOutline: 0.26,
            shadowScale: 0.78,
            glowColor: accent,
            glowStrength: 0.72,
            convexMag: 0.22,
          },
          {
            x: lay.cx,
            y: lay.cardCy,
            w: lay.cardW,
            h: lay.cardH,
            r: cardR,
            refract: refractPx * 0.85,
            dispersion: dispFrac,
            frost: 1.5,
            bevel: 17.0,
            tintAlpha: dark ? 0.34 : 0.76,
            rimOutline: 0.24,
            shadowScale: 1.15,
            glowColor: accent,
            glowStrength: 0.06 + norm * 0.20,
            lightX: pointerX,
            lightY: pointerY,
            lightR: lay.cardW * 0.42,
            lightAlpha: pointerActive * 0.42,
          },
          {
            x: lay.cx,
            y: lay.dockCy,
            w: lay.dockW,
            h: lay.dockH,
            r: lay.dockH * 0.5,
            refract: 8.0,
            dispersion: 0.08,
            frost: 0.0,
            bevel: 9.0,
            tintAlpha: dark ? 0.12 : 0.14,
            rimOutline: 0.16,
            shadowScale: 0.75,
          },
        ], {
          dark,
          shadowMul: 1.12,
          shadowX: 0,
          shadowY: 10,
        });

        // 3) Crisp Foreground Overlay: Hero "Aa", sleek progress bar, live weight readout
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        // Hero "Aa" glyph with smooth continuous weight interpolation
        const heroSize = Math.max(44, Math.min(72, lay.cardH * 0.46));
        const cssW = Math.round(weight / 100) * 100;
        const heroY = lay.cardCy - lay.cardH * 0.12;
        const ink = dark ? '#f8fafc' : '#111827';

        fgCtx.save();
        fgCtx.font = cssW + ' ' + heroSize + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
        fgCtx.textAlign = 'center';
        fgCtx.textBaseline = 'middle';
        fgCtx.fillStyle = ink;
        fgCtx.fillText('Aa', lay.cx, heroY);

        const extraStroke = Math.max(0, (weight - 420) / 420) * (heroSize * 0.015);
        if (extraStroke > 0.08) {
          fgCtx.lineJoin = 'round';
          fgCtx.lineWidth = extraStroke;
          fgCtx.strokeStyle = ink;
          fgCtx.strokeText('Aa', lay.cx, heroY);
        }
        fgCtx.restore();

        // Sleek weight progress bar below "Aa"
        const barW = Math.min(108, lay.cardW * 0.28);
        const barH = 3.2;
        const barX = lay.cx - barW * 0.5;
        const barY = lay.cardCy + lay.cardH * 0.18;
        fgCtx.fillStyle = dark ? 'rgba(255,255,255,0.14)' : 'rgba(15,23,42,0.10)';
        fgCtx.beginPath();
        fgCtx.roundRect(barX, barY, barW, barH, barH * 0.5);
        fgCtx.fill();

        const fillW = Math.max(8, barW * (0.12 + norm * 0.88));
        fgCtx.fillStyle = accent;
        fgCtx.beginPath();
        fgCtx.roundRect(barX, barY, fillW, barH, barH * 0.5);
        fgCtx.fill();

        // Status readout: "● 300 · Light"
        const subSize = Math.max(10.5, Math.min(13, lay.cardH * 0.085));
        const numStr = String(Math.round(weight));
        const nameStr = ' · ' + weightLabel;
        fgCtx.textBaseline = 'middle';
        fgCtx.textAlign = 'left';

        fgCtx.font = '700 ' + subSize + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        const nw = fgCtx.measureText(numStr).width;
        fgCtx.font = '500 ' + subSize + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        const tw = fgCtx.measureText(nameStr).width;
        const lineY = lay.cardCy + lay.cardH * 0.34;
        const startX = lay.cx - (11 + nw + tw) * 0.5;

        fgCtx.fillStyle = accent;
        fgCtx.beginPath();
        fgCtx.arc(startX + 3, lineY, 3.0, 0, Math.PI * 2);
        fgCtx.fill();

        fgCtx.font = '700 ' + subSize + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        fgCtx.fillStyle = dark ? '#f8fafc' : '#111827';
        fgCtx.fillText(numStr, startX + 11, lineY);

        fgCtx.font = '500 ' + subSize + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        fgCtx.fillStyle = dark ? 'rgba(226,232,240,0.60)' : '#6b7280';
        fgCtx.fillText(nameStr, startX + 11 + nw, lineY);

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
      #stage { background: #ffffff; }
      [data-theme="dark"] #stage { background: #050508; }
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
      const surface = new FORMA.LiquidGlassSurface(canvas, { fullStageInteractive: true });
      const idle = FORMA.createIdleController(stage, 2500);

      // Compass angle in radians: 0 = left (-x), PI/2 = top (-y), PI = right (+x)
      // Starts around 150deg (top-right) and orbits smoothly counter-clockwise: 135deg Fill -> 92deg Top -> 44deg Key -> 13deg Side Key
      const angleSpring = new FORMA.Spring(2.62, { stiffness: 150, damping: 20 });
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
        const cardSize = Math.min(w * 0.275, h * 0.435, 198);
        const orbitR = cardSize * 0.80;
        const cx = w * 0.5;
        const cy = h * 0.5;
        return { cardSize, orbitR, cx, cy };
      }

      function setAngleFromPointer(clientX, clientY) {
        const rect = canvas.getBoundingClientRect();
        const px = clientX - rect.left;
        const py = clientY - rect.top;
        const lay = getLayout(dims.width, dims.height);
        const raw = Math.atan2(-(py - lay.cy), -(px - lay.cx));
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
        if (deg < 24 || deg >= 336) return 'Side Key';
        if (deg >= 24 && deg < 68) return 'Key Light';
        if (deg >= 68 && deg < 112) return 'Top Light';
        if (deg >= 112 && deg < 156) return 'Fill Light';
        if (deg >= 156 && deg < 204) return 'Side Fill';
        return 'Rim Light';
      }

      FORMA.createLoop(({ dt, elapsed }) => {
        const w = dims.width, h = dims.height, dpr = dims.dpr;
        const lay = getLayout(w, h);
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#f59e0b');
        const depth = Number(FORMA.params.shadowDepth ?? 1.0);
        const refractParam = Number(FORMA.params.refract ?? 0.026);

        if (idle.idle) {
          const a = 2.62 - Math.max(0, elapsed) * 0.60;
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
        const shX = -lx * 22 * depth;
        const shY = -ly * 22 * depth;
        const orbR = Math.max(13, Math.min(18, lay.cardSize * 0.095));

        // 1) Pure white gallery stage + subtle orbital compass + warm sunlit golden bloom + secondary soft penumbra
        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050508' : '#ffffff';
          ctx.fillRect(0, 0, bw, bh);

          // Soft sunlit champagne-gold ambient bloom radiating from the crystal sun orb
          const bloom = ctx.createRadialGradient(orbX, orbY, 3, orbX, orbY, lay.orbitR * 1.0);
          bloom.addColorStop(0, dark ? 'rgba(250, 204, 21, 0.28)' : 'rgba(250, 204, 21, 0.22)');
          bloom.addColorStop(0.38, dark ? 'rgba(245, 158, 11, 0.10)' : 'rgba(251, 191, 36, 0.09)');
          bloom.addColorStop(1, 'rgba(251, 191, 36, 0)');
          ctx.fillStyle = bloom;
          ctx.fillRect(0, 0, bw, bh);

          // Crisp orbital compass ring & 8 cardinal/diagonal micro ticks
          ctx.save();
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.085)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(lay.cx, lay.cy, lay.orbitR, 0, Math.PI * 2);
          ctx.stroke();

          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.20)' : 'rgba(15,23,42,0.16)';
          ctx.lineWidth = 1;
          for (let i = 0; i < 8; i++) {
            const ta = (i * Math.PI) / 4;
            const len = (i % 2 === 0) ? 4.5 : 2.8;
            const r0 = lay.orbitR - len;
            const r1 = lay.orbitR + len;
            ctx.beginPath();
            ctx.moveTo(lay.cx + Math.cos(ta) * r0, lay.cy + Math.sin(ta) * r0);
            ctx.lineTo(lay.cx + Math.cos(ta) * r1, lay.cy + Math.sin(ta) * r1);
            ctx.stroke();
          }
          ctx.restore();

          // Deep soft directional far-penumbra shadow cast strictly opposite light orb
          ctx.save();
          ctx.shadowColor = dark ? 'rgba(0,0,0,0.88)' : 'rgba(15,23,42,0.22)';
          ctx.shadowBlur = 32 * depth;
          ctx.shadowOffsetX = shX * 1.05;
          ctx.shadowOffsetY = shY * 1.05;
          ctx.fillStyle = dark ? '#11131a' : '#ffffff';
          ctx.beginPath();
          ctx.roundRect(lay.cx - lay.cardSize * 0.5, lay.cy - lay.cardSize * 0.5, lay.cardSize, lay.cardSize, lay.cardSize * 0.22);
          ctx.fill();
          ctx.restore();
        });

        // 2) Multi-slot WebGL2 SDF Liquid Glass (Slot 0 = translucent golden crystal sun orb, Slot 1 = floating glass card)
        const refractPx = FORMA.clamp(refractParam * 620, 10, 32);
        surface.renderLayers([
          {
            x: orbX,
            y: orbY,
            r: orbR,
            circle: true,
            refract: refractPx * 1.25,
            dispersion: 0.22,
            frost: 0.0,
            bevel: orbR * 0.65,
            tintColor: '#facc15',
            tintMix: 0.55,
            tintAlpha: 0.42,
            rimOutline: 0.22,
            shadowScale: 0.55,
            glowColor: accent,
            glowStrength: 0.68,
            convexMag: 0.24,
          },
          {
            x: lay.cx,
            y: lay.cy,
            w: lay.cardSize,
            h: lay.cardSize,
            r: lay.cardSize * 0.22,
            refract: refractPx * 0.9,
            dispersion: 0.16,
            frost: 1.4,
            bevel: 16.0,
            tintAlpha: dark ? 0.34 : 0.78,
            rimOutline: 0.22,
            shadowScale: 1.05 * depth,
            lightX: orbX,
            lightY: orbY,
            lightR: lay.orbitR * 1.15,
            lightAlpha: 0.65,
          },
        ], {
          dark,
          shadowMul: 1.15 * depth,
          shadowX: shX * 0.7,
          shadowY: shY * 0.7,
        });

        // 3) Crisp Foreground Overlay: warm directional rim catchlight, embedded 3D dial, degree readout, luminous sun core
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        // Warm directional specular rim highlight facing the light orb
        const cLeft = lay.cx - lay.cardSize * 0.5;
        const cTop = lay.cy - lay.cardSize * 0.5;
        const cRad = lay.cardSize * 0.22;
        const rimGrad = fgCtx.createLinearGradient(
          lay.cx + lx * lay.cardSize * 0.62,
          lay.cy + ly * lay.cardSize * 0.62,
          lay.cx - lx * lay.cardSize * 0.62,
          lay.cy - ly * lay.cardSize * 0.62
        );
        rimGrad.addColorStop(0, dark ? (accent + 'cc') : 'rgba(254, 240, 138, 0.95)');
        rimGrad.addColorStop(0.28, dark ? 'rgba(255,255,255,0.34)' : 'rgba(255,255,255,0.86)');
        rimGrad.addColorStop(0.72, 'rgba(255,255,255,0)');
        rimGrad.addColorStop(1, 'rgba(255,255,255,0)');
        fgCtx.strokeStyle = rimGrad;
        fgCtx.lineWidth = 2.0;
        fgCtx.beginPath();
        fgCtx.roundRect(cLeft + 1, cTop + 1, lay.cardSize - 2, lay.cardSize - 2, cRad - 1);
        fgCtx.stroke();

        // Embedded 3D spherical dial inside card
        const dialR = lay.cardSize * 0.14;
        const dialY = lay.cy - lay.cardSize * 0.08;
        const ringR = dialR + 6;

        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.12)' : 'rgba(148,163,184,0.26)';
        fgCtx.lineWidth = 1.1;
        fgCtx.beginPath();
        fgCtx.arc(lay.cx, dialY, ringR, 0, Math.PI * 2);
        fgCtx.stroke();

        fgCtx.save();
        fgCtx.shadowColor = dark ? 'rgba(0,0,0,0.58)' : 'rgba(15,23,42,0.16)';
        fgCtx.shadowBlur = 10;
        fgCtx.shadowOffsetX = -lx * 4.5;
        fgCtx.shadowOffsetY = -ly * 4.5;
        const dialGrad = fgCtx.createRadialGradient(
          lay.cx + lx * dialR * 0.45, dialY + ly * dialR * 0.45, dialR * 0.08,
          lay.cx, dialY, dialR
        );
        if (dark) {
          dialGrad.addColorStop(0, 'rgba(255,255,255,0.40)');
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
        fgCtx.lineWidth = 2.0;
        fgCtx.lineCap = 'round';
        fgCtx.beginPath();
        fgCtx.arc(lay.cx, dialY, ringR, dirAngle - 0.42, dirAngle + 0.42);
        fgCtx.stroke();

        fgCtx.fillStyle = accent;
        fgCtx.beginPath();
        fgCtx.arc(lay.cx + Math.cos(dirAngle) * ringR, dialY + Math.sin(dirAngle) * ringR, 2.4, 0, Math.PI * 2);
        fgCtx.fill();

        // Crisp degree + zone label inside lower half of card
        const fs = Math.max(10.5, Math.min(13.5, lay.cardSize * 0.070));
        const degStr = deg + '°';
        const zoneStr = ' · ' + zone;
        fgCtx.textBaseline = 'middle';
        fgCtx.textAlign = 'left';

        fgCtx.font = '700 ' + fs + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        const dw = fgCtx.measureText(degStr).width;
        fgCtx.font = '500 ' + fs + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        const zw = fgCtx.measureText(zoneStr).width;
        const tx = lay.cx - (dw + zw) * 0.5;
        const ty = lay.cy + lay.cardSize * 0.24;

        fgCtx.font = '700 ' + fs + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        fgCtx.fillStyle = dark ? '#f8fafc' : '#111827';
        fgCtx.fillText(degStr, tx, ty);

        fgCtx.font = '500 ' + fs + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        fgCtx.fillStyle = dark ? 'rgba(226,232,240,0.62)' : '#6b7280';
        fgCtx.fillText(zoneStr, tx + dw, ty);

        // Translucent sunlit specular core inside the WebGL2 glass sun orb
        const coreG = fgCtx.createRadialGradient(
          orbX - orbR * 0.22, orbY - orbR * 0.25, 1,
          orbX, orbY, orbR * 0.78
        );
        coreG.addColorStop(0, 'rgba(255,255,255,0.96)');
        coreG.addColorStop(0.45, 'rgba(254, 240, 138, 0.72)');
        coreG.addColorStop(1, 'rgba(245, 158, 11, 0.0)');
        fgCtx.fillStyle = coreG;
        fgCtx.beginPath();
        fgCtx.arc(orbX, orbY, orbR * 0.78, 0, Math.PI * 2);
        fgCtx.fill();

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
      #stage { background: #efeff4; }
      [data-theme="dark"] #stage { background: #050508; }
      .gl-wrap { position: relative; width: 100%; height: 100%; overflow: hidden; }
      .gl-canvas, .fg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
      .gl-canvas { cursor: ew-resize; touch-action: none; }
      .fg-canvas { pointer-events: none; }
    `,
    js: `
      const canvas = document.getElementById('gl');
      const fg = document.getElementById('fg');
      const fgCtx = fg.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(canvas, { fullStageInteractive: true });
      const idle = FORMA.createIdleController(stage, 3600);

      // Resting state: 0px crystal clear; hover glides smoothly to 14px; click cycles [0, 14, 24] or dock scrubs 0..24px
      const blurSpring = new FORMA.Spring(0, { stiffness: 130, damping: 19 });
      const thumbScale = new FORMA.Spring(1, { stiffness: 300, damping: 22 });
      let dims = surface.resize();
      let dragging = false;
      let dragInDock = false;
      let hovered = false;
      let pointerX = 0;
      let pointerY = 0;
      let pointerActive = 0;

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
        const totalW = Math.min(w * 0.59, h * 0.94, 400);
        const dockH = Math.max(40, Math.min(48, h * 0.115));
        const gap = Math.max(18, Math.min(28, h * 0.058));
        const glassH = Math.min(totalW * 0.495, h * 0.46, 198);
        const refH = glassH * 0.86;
        const refW = totalW * 0.58;
        const glassW = totalW * 0.59;
        const topY = (h - (glassH + gap + dockH)) * 0.5;
        const cx = w * 0.5;

        const refLeft = cx - totalW * 0.5;
        const refTop = topY + (glassH - refH) * 0.5;
        const glassLeft = cx + totalW * 0.5 - glassW;
        const glassTop = topY;

        const dockW = totalW * 0.96;
        const dockLeft = cx - dockW * 0.5;
        const dockCy = topY + glassH + gap + dockH * 0.5;
        const trackPad = Math.max(44, dockW * 0.135);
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

        ctx.fillStyle = dark ? '#11141f' : '#ffffff';
        ctx.fillRect(sx - 40, sy - 40, sw + 80, sh + 80);

        // Clean architectural calibration grid
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.06)' : 'rgba(15,23,42,0.048)';
        ctx.lineWidth = 1;
        const step = Math.max(12, Math.round(sh * 0.105));
        ctx.beginPath();
        for (let gx = sx; gx <= sx + sw; gx += step) {
          ctx.moveTo(gx, sy); ctx.lineTo(gx, sy + sh);
        }
        for (let gy = sy; gy <= sy + sh; gy += step) {
          ctx.moveTo(sx, gy); ctx.lineTo(sx + sw, gy);
        }
        ctx.stroke();

        // 1) Vivid Cobalt Blue Circle straddling the glass seam
        const circleX = sx + sw * 0.315;
        const circleY = sy + sh * 0.52;
        const circleR = sh * 0.28;
        const blueGrad = ctx.createLinearGradient(circleX - circleR, circleY - circleR, circleX + circleR, circleY + circleR);
        blueGrad.addColorStop(0, '#1d9bf0');
        blueGrad.addColorStop(1, accent);
        ctx.fillStyle = blueGrad;
        ctx.beginPath();
        ctx.arc(circleX, circleY, circleR, 0, Math.PI * 2);
        ctx.fill();

        // 2) Tilted Vivid Emerald Green Capsule bar across upper-right
        ctx.save();
        ctx.translate(sx + sw * 0.58, sy + sh * 0.28);
        ctx.rotate(-0.22);
        const capW = sw * 0.38;
        const capH = sh * 0.175;
        const greenGrad = ctx.createLinearGradient(-capW * 0.5, 0, capW * 0.5, 0);
        greenGrad.addColorStop(0, '#4ade80');
        greenGrad.addColorStop(1, '#22c55e');
        ctx.fillStyle = greenGrad;
        ctx.beginPath();
        ctx.roundRect(-capW * 0.5, -capH * 0.5, capW, capH, capH * 0.5);
        ctx.fill();
        ctx.restore();

        // 3) Rounded Warm Amber Triangle in lower-right
        const tx = sx + sw * 0.72;
        const ty = sy + sh * 0.65;
        const tr = sh * 0.195;
        ctx.save();
        const triGrad = ctx.createLinearGradient(tx, ty - tr, tx, ty + tr);
        triGrad.addColorStop(0, '#fbbf24');
        triGrad.addColorStop(1, '#f97316');
        ctx.fillStyle = triGrad;
        ctx.lineJoin = 'round';
        ctx.lineWidth = Math.max(7, tr * 0.34);
        ctx.strokeStyle = triGrad;
        ctx.beginPath();
        ctx.moveTo(tx, ty - tr * 0.85);
        ctx.lineTo(tx + tr * 0.90, ty + tr * 0.66);
        ctx.lineTo(tx - tr * 0.90, ty + tr * 0.66);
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

      let blurDownX = 0, blurDownY = 0, blurMoved = false;

      canvas.addEventListener('pointerdown', (e) => {
        const rect = canvas.getBoundingClientRect();
        blurDownX = e.clientX - rect.left;
        blurDownY = e.clientY - rect.top;
        blurMoved = false;
        const lay = getLayout(dims.width, dims.height);
        dragging = true;
        dragInDock = Math.abs(blurDownY - lay.dockCy) <= lay.dockH * 0.85;
        canvas.setPointerCapture(e.pointerId);
        thumbScale.set(1.12);
        idle.markInput();
        if (dragInDock) {
          setFromClientX(e.clientX);
        }
      });

      canvas.addEventListener('pointermove', (e) => {
        const rect = canvas.getBoundingClientRect();
        pointerX = e.clientX - rect.left;
        pointerY = e.clientY - rect.top;
        pointerActive = 1;

        if (!hovered) {
          hovered = true;
          idle.markInput();
          if (blurSpring.target < 2) {
            blurSpring.set(14);
          }
        }
        if (!dragging) return;
        idle.markInput();
        if (Math.hypot(pointerX - blurDownX, pointerY - blurDownY) > 6) {
          blurMoved = true;
        }
        if (dragInDock) {
          setFromClientX(e.clientX);
        }
      });

      function endDrag() {
        if (!dragging) return;
        const wasCardClick = !dragInDock && !blurMoved;
        dragging = false;
        dragInDock = false;
        thumbScale.set(1);
        if (wasCardClick) {
          // Clicking glass card cycles crisp optical stops: 0px -> 14px -> 24px -> 0px
          const cur = blurSpring.target;
          if (cur < 6) blurSpring.set(14);
          else if (cur < 20) blurSpring.set(24);
          else blurSpring.set(0);
        }
      }
      canvas.addEventListener('pointerup', endDrag);
      canvas.addEventListener('pointercancel', endDrag);
      canvas.addEventListener('pointerleave', () => {
        pointerActive = 0;
        hovered = false;
      });

      const ro = new ResizeObserver(() => {
        dims = surface.resize();
        syncFgSize();
      });
      ro.observe(canvas);

      FORMA.createLoop(({ dt }) => {
        const w = dims.width, h = dims.height, dpr = dims.dpr;
        const lay = getLayout(w, h);
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#0088ff');
        const refractParam = Number(FORMA.params.refract ?? 0.030);
        const dispParam = Number(FORMA.params.dispersion ?? 0.005);

        const blurPx = FORMA.clamp(blurSpring.step(dt), 0, 24);
        const ts = thumbScale.step(dt);
        const norm = blurPx / 24;
        const thumbX = lay.trackLeft + norm * lay.trackW;
        const thumbR = Math.max(14, Math.min(18, lay.dockH * 0.41)) * ts;

        // 1) Pure Apple gallery stage + crisp reference card + full unblurred scene under right pane (GPU shader blurs it!) + slider track
        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050508' : '#efeff4';
          ctx.fillRect(0, 0, bw, bh);

          // Left Crisp Reference Card with soft elevation shadow
          ctx.save();
          ctx.shadowColor = dark ? 'rgba(0,0,0,0.62)' : 'rgba(15,23,42,0.08)';
          ctx.shadowBlur = 22;
          ctx.shadowOffsetY = 8;
          ctx.fillStyle = dark ? '#11141f' : '#ffffff';
          ctx.beginPath();
          ctx.roundRect(lay.refLeft, lay.refTop, lay.refW, lay.refH, 22);
          ctx.fill();
          ctx.restore();

          ctx.save();
          ctx.beginPath();
          ctx.roundRect(lay.refLeft, lay.refTop, lay.refW, lay.refH, 22);
          ctx.clip();
          drawGeometryScene(ctx, lay, dark, accent);
          ctx.restore();

          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.10)' : 'rgba(15,23,42,0.05)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.roundRect(lay.refLeft, lay.refTop, lay.refW, lay.refH, 22);
          ctx.stroke();

          // Deep creamy Gaussian frost under the right overlapping WebGL2 glass pane (combined with GPU Vogel frost + bevel refraction)
          ctx.save();
          ctx.beginPath();
          ctx.roundRect(lay.glassLeft, lay.glassTop, lay.glassW, lay.glassH, 24);
          ctx.clip();
          ctx.filter = blurPx > 0.25 ? ('blur(' + (blurPx * 0.78).toFixed(1) + 'px)') : 'none';
          drawGeometryScene(ctx, lay, dark, accent);
          ctx.filter = 'none';
          ctx.restore();

          // Bottom Slider Pill Dock background + track (drawn in bg so the WebGL2 circular thumb optically refracts the blue-to-gray seam!)
          ctx.save();
          ctx.fillStyle = dark ? 'rgba(24,26,34,0.86)' : 'rgba(255,255,255,0.82)';
          ctx.beginPath();
          ctx.roundRect(lay.dockLeft, lay.dockCy - lay.dockH * 0.5, lay.dockW, lay.dockH, lay.dockH * 0.5);
          ctx.fill();
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.06)';
          ctx.lineWidth = 1;
          ctx.stroke();
          ctx.restore();

          // Slider track & active fill
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.14)' : 'rgba(15,23,42,0.11)';
          ctx.beginPath();
          ctx.roundRect(lay.trackLeft, lay.dockCy - 3.2, lay.trackW, 6.4, 3.2);
          ctx.fill();

          const fillW = Math.max(4, thumbX - lay.trackLeft);
          ctx.fillStyle = accent;
          ctx.beginPath();
          ctx.roundRect(lay.trackLeft, lay.dockCy - 3.2, fillW, 6.4, 3.2);
          ctx.fill();

          // Crisp "0px" & "24px" dock labels baked into bg so thumb refracts near edges
          const df = Math.max(10, Math.min(12, lay.dockH * 0.255));
          ctx.font = '600 ' + df + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          ctx.fillStyle = dark ? 'rgba(226,232,240,0.62)' : '#64748b';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('0px', lay.dockLeft + (lay.trackLeft - lay.dockLeft) * 0.52, lay.dockCy + 0.5);
          ctx.fillText('24px', lay.trackLeft + lay.trackW + (lay.dockLeft + lay.dockW - (lay.trackLeft + lay.trackW)) * 0.48, lay.dockCy + 0.5);
        });

        // 2) Multi-slot WebGL2 SDF Liquid Glass (Slot 0: crystal convex scrubber thumb, Slot 1: dynamically frosted overlapping pane, Slot 2: dock tray)
        const refractPx = FORMA.clamp(refractParam * 640, 10, 34);
        const dispFrac = FORMA.clamp(dispParam * 44, 0.10, 0.45);
        surface.renderLayers([
          {
            x: thumbX,
            y: lay.dockCy,
            r: thumbR,
            circle: true,
            refract: refractPx * 1.15,
            dispersion: dispFrac * 1.35,
            frost: 0.0,
            bevel: thumbR * 0.65,
            tintAlpha: dark ? 0.14 : 0.18,
            rimOutline: 0.26,
            shadowScale: 0.80,
            glowColor: accent,
            glowStrength: 0.18 + norm * 0.58,
            convexMag: 0.34,
          },
          {
            x: lay.glassLeft + lay.glassW * 0.5,
            y: lay.glassTop + lay.glassH * 0.5,
            w: lay.glassW,
            h: lay.glassH,
            r: 24,
            refract: refractPx * 0.88,
            dispersion: dispFrac,
            frost: blurPx * 0.36,
            bevel: 17.0,
            tintAlpha: dark ? (0.12 + norm * 0.16) : (0.10 + norm * 0.32),
            rimOutline: 0.24,
            shadowScale: 1.15,
            lightX: pointerX,
            lightY: pointerY,
            lightR: lay.glassW * 0.55,
            lightAlpha: pointerActive * 0.35,
          },
          {
            x: lay.cx,
            y: lay.dockCy,
            w: lay.dockW,
            h: lay.dockH,
            r: lay.dockH * 0.5,
            refract: 8.0,
            dispersion: 0.08,
            frost: 0.0,
            bevel: 9.0,
            tintAlpha: dark ? 0.10 : 0.12,
            rimOutline: 0.16,
            shadowScale: 0.72,
          },
        ], {
          dark,
          shadowMul: 1.12,
          shadowX: 0,
          shadowY: 10,
        });

        // 3) Crisp Foreground Overlay: floating "● Blur · Npx" pill badge inside bottom-center of frosted pane
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        const badgeW = Math.max(92, Math.min(116, lay.glassW * 0.46));
        const badgeH = Math.max(26, Math.min(31, lay.glassH * 0.155));
        const badgeX = lay.glassLeft + (lay.glassW - badgeW) * 0.5;
        const badgeY = lay.glassTop + lay.glassH - badgeH - Math.max(11, lay.glassH * 0.068);

        fgCtx.save();
        fgCtx.shadowColor = dark ? 'rgba(0,0,0,0.45)' : 'rgba(15,23,42,0.09)';
        fgCtx.shadowBlur = 12;
        fgCtx.shadowOffsetY = 3;
        fgCtx.fillStyle = dark ? 'rgba(24,26,34,0.88)' : 'rgba(255,255,255,0.92)';
        fgCtx.beginPath();
        fgCtx.roundRect(badgeX, badgeY, badgeW, badgeH, badgeH * 0.5);
        fgCtx.fill();
        fgCtx.restore();

        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.16)' : 'rgba(255,255,255,0.98)';
        fgCtx.lineWidth = 1.1;
        fgCtx.beginPath();
        fgCtx.roundRect(badgeX, badgeY, badgeW, badgeH, badgeH * 0.5);
        fgCtx.stroke();

        const bf = Math.max(10.5, Math.min(12.5, badgeH * 0.41));
        const bLeft = 'Blur · ';
        const bRight = Math.round(blurPx) + 'px';
        fgCtx.textBaseline = 'middle';
        fgCtx.textAlign = 'left';

        fgCtx.font = '500 ' + bf + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        const blw = fgCtx.measureText(bLeft).width;
        fgCtx.font = '700 ' + bf + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        const brw = fgCtx.measureText(bRight).width;
        const bsx = badgeX + (badgeW - (11 + blw + brw)) * 0.5;
        const bcy = badgeY + badgeH * 0.5;

        fgCtx.save();
        fgCtx.globalAlpha = 0.28 + norm * 0.72;
        fgCtx.fillStyle = accent;
        fgCtx.beginPath();
        fgCtx.arc(bsx + 3, bcy, 3.0, 0, Math.PI * 2);
        fgCtx.fill();
        fgCtx.restore();

        fgCtx.font = '500 ' + bf + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        fgCtx.fillStyle = dark ? 'rgba(226,232,240,0.68)' : '#64748b';
        fgCtx.fillText(bLeft, bsx + 11, bcy + 0.5);

        fgCtx.font = '700 ' + bf + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        fgCtx.fillStyle = dark ? '#f8fafc' : '#111827';
        fgCtx.fillText(bRight, bsx + 11 + blw, bcy + 0.5);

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
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '曲线主色', labelEn: 'Curve Accent', type: 'color', defaultValue: '#0088ff' },
      { key: 'duration', labelZh: '动效周期', labelEn: 'Cycle Duration', type: 'range', defaultValue: 1.25, min: 0.6, max: 2.4, step: 0.05, unit: 's' },
      { key: 'showGhost', labelZh: '尾迹拖影', labelEn: 'Motion Trail', type: 'toggle', defaultValue: true },
    ],
    designNotes: {
      intentZh: '以极低文字密度和纯粹光学质感将贝塞尔曲线控制柄斜率直接映射到右侧垂直光球的实时速度变化。',
      intentEn: 'Connects dual WebGL2 glass tangent handles directly to a luminous vertical motion rail with trailing ghost dots.',
      useCasesZh: ['动效系统调参工具', '浏览器 DevTools 曲线编辑器', '交互规范文档'],
      useCasesEn: ['Motion token authoring tools', 'DevTools easing editors', 'Interaction specification docs'],
      engineeringZh: ['精确二分求解 cubic-bezier(x) 实时缓动值', 'WebGL2 四层 SDF 液态玻璃主卡、双控制柄与发光缓动球', '垂直竞速轨道附带动态速度拖影'],
      engineeringEn: ['Accurate cubic-bezier(x) solver driving vertical rail orb', '4-slot WebGL2 SDF Liquid Glass card, dual tangent handles, and glowing rail orb', 'Dynamic multi-dot velocity trail on the vertical rail'],
    },
    html: `<div class="gl-wrap"><canvas class="gl-canvas" id="gl"></canvas><canvas class="fg-canvas" id="fg"></canvas></div>`,
    css: `
      #stage { background: #efeff4; }
      [data-theme="dark"] #stage { background: #050508; }
      .gl-wrap { position: relative; width: 100%; height: 100%; overflow: hidden; }
      .gl-canvas, .fg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
      .gl-canvas { cursor: pointer; touch-action: none; }
      .gl-canvas.dragging { cursor: grabbing; }
      .fg-canvas { pointer-events: none; }
    `,
    js: `
      const canvas = document.getElementById('gl');
      const fg = document.getElementById('fg');
      const fgCtx = fg.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(canvas, { fullStageInteractive: true });
      const idle = FORMA.createIdleController(stage, 3600);

      const presets = [
        { name: 'Spring', dot: '#0088ff', p: [0.16, 0.88, 0.34, 1.00] },
        { name: 'Snappy', dot: '#a855f7', p: [0.76, 0.04, 0.22, 0.96] },
        { name: 'Silky',  dot: '#34c759', p: [0.42, 0.00, 0.20, 1.00] },
      ];

      // Resting state: Spring preset active with continuous smooth vertical orb easing
      const x1s = new FORMA.Spring(presets[0].p[0], { stiffness: 185, damping: 21 });
      const y1s = new FORMA.Spring(presets[0].p[1], { stiffness: 185, damping: 21 });
      const x2s = new FORMA.Spring(presets[0].p[2], { stiffness: 185, damping: 21 });
      const y2s = new FORMA.Spring(presets[0].p[3], { stiffness: 185, damping: 21 });

      let dims = surface.resize();
      let activePreset = 0;
      let activeDrag = 0;
      let pointerX = 0;
      let pointerY = 0;
      let pointerActive = 0;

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
        const cardW = Math.min(w * 0.56, h * 0.88, 364);
        const cardH = cardW * 0.655;
        const cx = w * 0.5;
        const cy = h * 0.5;
        const left = cx - cardW * 0.5;
        const top = cy - cardH * 0.5;
        const pad = Math.max(13, cardW * 0.045);
        const headerH = Math.max(24, cardH * 0.135);
        const plotX = left + pad;
        const plotY = top + pad + headerH + 6;
        const plotW = cardW * 0.715;
        const plotH = cardH - pad * 2 - headerH - 6;
        const innerPadX = plotW * 0.11;
        const innerPadY = plotH * 0.14;
        const railX = plotX + plotW + (left + cardW - pad - (plotX + plotW)) * 0.55;
        const railTop = plotY + 14;
        const railBot = plotY + plotH - 14;
        return {
          cardW, cardH, cx, cy, left, top, pad, headerH,
          plotX, plotY, plotW, plotH, innerPadX, innerPadY,
          railX, railTop, railBot
        };
      }

      function getPresetRects(lay) {
        const pillH = Math.max(20, lay.headerH * 0.86);
        const pillY = lay.top + lay.pad + (lay.headerH - pillH) * 0.5;
        const widths = [62, 66, 54];
        const rects = [];
        let curX = lay.plotX;
        for (let i = 0; i < 3; i++) {
          const pw = widths[i] * (lay.cardW / 360);
          rects.push({ x: curX, y: pillY, w: pw, h: pillH });
          curX += pw + 4;
        }
        return rects;
      }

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
        activePreset = idx % presets.length;
        const pr = presets[activePreset];
        x1s.set(pr.p[0]); y1s.set(pr.p[1]);
        x2s.set(pr.p[2]); y2s.set(pr.p[3]);
      }

      function bezierToScreen(lay, nx, ny) {
        const iw = lay.plotW - lay.innerPadX * 2;
        const ih = lay.plotH - lay.innerPadY * 2;
        return {
          x: lay.plotX + lay.innerPadX + nx * iw,
          y: lay.plotY + lay.plotH - lay.innerPadY - ny * ih,
        };
      }

      let bezDownPos = null;
      let bezMoved = false;

      canvas.addEventListener('pointerdown', (e) => {
        const rect = canvas.getBoundingClientRect();
        const px = e.clientX - rect.left;
        const py = e.clientY - rect.top;
        const lay = getLayout(dims.width, dims.height);
        bezDownPos = { x: px, y: py };
        bezMoved = false;
        idle.markInput();

        // 1) Check preset buttons
        const preRects = getPresetRects(lay);
        for (let i = 0; i < preRects.length; i++) {
          const r = preRects[i];
          if (px >= r.x && px <= r.x + r.w && py >= r.y - 4 && py <= r.y + r.h + 4) {
            applyPreset(i);
            bezDownPos = null;
            return;
          }
        }

        // 2) Check glass handles h1 & h2
        const p1 = bezierToScreen(lay, x1s.value, y1s.value);
        const p2 = bezierToScreen(lay, x2s.value, y2s.value);
        const d1 = Math.hypot(px - p1.x, py - p1.y);
        const d2 = Math.hypot(px - p2.x, py - p2.y);
        if (d1 <= 24 || d2 <= 24) {
          activeDrag = d1 <= d2 ? 1 : 2;
          activePreset = -1;
          canvas.classList.add('dragging');
          canvas.setPointerCapture(e.pointerId);
          return;
        }
      });

      canvas.addEventListener('pointermove', (e) => {
        const rect = canvas.getBoundingClientRect();
        const px = e.clientX - rect.left;
        const py = e.clientY - rect.top;
        pointerX = px;
        pointerY = py;
        pointerActive = 1;

        if (bezDownPos && Math.hypot(px - bezDownPos.x, py - bezDownPos.y) > 6) {
          bezMoved = true;
        }
        if (!activeDrag) return;
        idle.markInput();
        const lay = getLayout(dims.width, dims.height);
        const iw = lay.plotW - lay.innerPadX * 2;
        const ih = lay.plotH - lay.innerPadY * 2;
        const nx = FORMA.clamp((px - (lay.plotX + lay.innerPadX)) / iw, 0, 1);
        const ny = FORMA.clamp((lay.plotY + lay.plotH - lay.innerPadY - py) / ih, -0.15, 1.15);
        if (activeDrag === 1) { x1s.set(nx); y1s.set(ny); }
        else { x2s.set(nx); y2s.set(ny); }
      });

      function endDrag() {
        const wasCardClick = !activeDrag && !bezMoved && bezDownPos;
        activeDrag = 0;
        bezDownPos = null;
        canvas.classList.remove('dragging');
        if (wasCardClick) {
          const lay = getLayout(dims.width, dims.height);
          if (wasCardClick.x >= lay.left && wasCardClick.x <= lay.left + lay.cardW &&
              wasCardClick.y >= lay.top && wasCardClick.y <= lay.top + lay.cardH) {
            applyPreset((activePreset < 0 ? 0 : activePreset + 1) % presets.length);
          }
        }
      }
      canvas.addEventListener('pointerup', endDrag);
      canvas.addEventListener('pointercancel', endDrag);
      canvas.addEventListener('pointerleave', () => { pointerActive = 0; });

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
        const purple = '#a855f7';

        const cx1 = x1s.step(dt);
        const cy1 = y1s.step(dt);
        const cx2 = x2s.step(dt);
        const cy2 = y2s.step(dt);

        const p0 = bezierToScreen(lay, 0, 0);
        const p1 = bezierToScreen(lay, cx1, cy1);
        const p2 = bezierToScreen(lay, cx2, cy2);
        const p3 = bezierToScreen(lay, 1, 1);

        // Ping-pong vertical motion along solved cubic-bezier curve
        const safeT = Math.max(0, elapsed);
        const dur = Number(FORMA.params.duration ?? 1.25);
        const hold = 0.25;
        const half = dur + hold;
        const cycle = half * 2;
        const local = safeT % cycle;
        const goingUp = local < half;
        const rawP = goingUp ? (local / dur) : ((local - half) / dur);

        function evalRailY(pVal, up) {
          const clamped = FORMA.clamp(pVal, 0, 1);
          const eased = solveBezierY(clamped, cx1, cy1, cx2, cy2);
          const yNorm = FORMA.clamp(up ? (1 - eased) : eased, -0.04, 1.04);
          return FORMA.lerp(lay.railTop, lay.railBot, yNorm);
        }

        const orbY = evalRailY(rawP, goingUp);
        const handleR = Math.max(11.5, Math.min(15.5, lay.cardW * 0.040));
        const orbR = Math.max(10.5, Math.min(14.5, lay.cardW * 0.036));
        const showTrail = FORMA.params.showGhost !== false;
        const moving = rawP > 0.02 && rawP < 0.98;

        // 1) Pure Apple gallery stage + crisp white card interior + plot curve + rail groove baked into bg
        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050508' : '#efeff4';
          ctx.fillRect(0, 0, bw, bh);

          // Bright white Apple card surface (outer glass bevel & elevation shadow handled by WebGL2 slot 3)
          ctx.fillStyle = dark ? '#141720' : '#ffffff';
          ctx.beginPath();
          ctx.roundRect(lay.left, lay.top, lay.cardW, lay.cardH, 24);
          ctx.fill();

          // Recessed plot canvas inside card
          const pGrad = ctx.createLinearGradient(lay.plotX, lay.plotY, lay.plotX, lay.plotY + lay.plotH);
          if (dark) {
            pGrad.addColorStop(0, '#1c202c');
            pGrad.addColorStop(1, '#161924');
          } else {
            pGrad.addColorStop(0, '#f1f3f8');
            pGrad.addColorStop(1, '#f7f8fb');
          }
          ctx.fillStyle = pGrad;
          ctx.beginPath();
          ctx.roundRect(lay.plotX, lay.plotY, lay.plotW, lay.plotH, 16);
          ctx.fill();

          // Dashed diagonal guide
          ctx.save();
          ctx.strokeStyle = dark ? 'rgba(148,163,184,0.22)' : 'rgba(148,163,184,0.34)';
          ctx.lineWidth = 1;
          ctx.setLineDash([3.5, 4]);
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p3.x, p3.y);
          ctx.stroke();
          ctx.restore();

          // Tangent arms
          ctx.save();
          ctx.lineWidth = 1.4;
          ctx.strokeStyle = accent + '78';
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y);
          ctx.stroke();

          ctx.strokeStyle = purple + '78';
          ctx.beginPath();
          ctx.moveTo(p3.x, p3.y); ctx.lineTo(p2.x, p2.y);
          ctx.stroke();

          // Blue-to-purple cubic bezier curve
          const cGrad = ctx.createLinearGradient(p0.x, p0.y, p3.x, p3.y);
          cGrad.addColorStop(0, accent);
          cGrad.addColorStop(1, purple);
          ctx.strokeStyle = cGrad;
          ctx.lineWidth = 3.0;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.bezierCurveTo(p1.x, p1.y, p2.x, p2.y, p3.x, p3.y);
          ctx.stroke();

          // Anchor dots
          ctx.fillStyle = accent;
          ctx.beginPath(); ctx.arc(p0.x, p0.y, 3.0, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = purple;
          ctx.beginPath(); ctx.arc(p3.x, p3.y, 3.0, 0, Math.PI * 2); ctx.fill();
          ctx.restore();

          // Vertical motion rail groove on right
          const railW = 6.4;
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.10)' : '#e4e7f0';
          ctx.beginPath();
          ctx.roundRect(lay.railX - railW * 0.5, lay.railTop - 4, railW, (lay.railBot - lay.railTop) + 8, railW * 0.5);
          ctx.fill();

          // Trailing motion ghost dots along the rail
          if (showTrail && moving) {
            const trails = [
              { lag: 0.075, r: orbR * 0.56, a: 0.34 },
              { lag: 0.145, r: orbR * 0.38, a: 0.22 },
              { lag: 0.215, r: orbR * 0.24, a: 0.12 },
            ];
            for (let i = 0; i < trails.length; i++) {
              const tr = trails[i];
              const ty = evalRailY(rawP - tr.lag, goingUp);
              if (Math.abs(ty - orbY) > 3) {
                ctx.save();
                ctx.globalAlpha = tr.a;
                ctx.fillStyle = accent;
                ctx.beginPath();
                ctx.arc(lay.railX, ty, tr.r, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
              }
            }
          }
        });

        // 2) Multi-slot WebGL2 SDF Liquid Glass (0: h1, 1: h2, 2: glowing blue rail orb, 3: outer floating editor card)
        surface.renderLayers([
          {
            x: p1.x,
            y: p1.y,
            r: handleR,
            circle: true,
            refract: 16.0,
            dispersion: 0.24,
            frost: 0.0,
            bevel: handleR * 0.65,
            tintAlpha: dark ? 0.22 : 0.32,
            rimOutline: 0.28,
            shadowScale: 0.72,
            glowColor: accent,
            glowStrength: 0.35,
            convexMag: 0.22,
          },
          {
            x: p2.x,
            y: p2.y,
            r: handleR,
            circle: true,
            refract: 16.0,
            dispersion: 0.24,
            frost: 0.0,
            bevel: handleR * 0.65,
            tintAlpha: dark ? 0.22 : 0.32,
            rimOutline: 0.28,
            shadowScale: 0.72,
            glowColor: purple,
            glowStrength: 0.35,
            convexMag: 0.22,
          },
          {
            x: lay.railX,
            y: orbY,
            r: orbR,
            circle: true,
            refract: 18.0,
            dispersion: 0.22,
            frost: 0.0,
            bevel: orbR * 0.72,
            tintColor: accent,
            tintMix: 0.92,
            tintAlpha: 0.84,
            rimOutline: 0.22,
            shadowScale: 0.75,
            glowColor: accent,
            glowStrength: 0.44,
            convexMag: 0.24,
          },
          {
            x: lay.cx,
            y: lay.cy,
            w: lay.cardW,
            h: lay.cardH,
            r: 24,
            refract: 10.0,
            dispersion: 0.10,
            frost: 0.0,
            bevel: 15.0,
            tintAlpha: dark ? 0.08 : 0.08,
            rimOutline: 0.22,
            shadowScale: 1.15,
            lightX: pointerX,
            lightY: pointerY,
            lightR: lay.cardW * 0.45,
            lightAlpha: pointerActive * 0.35,
          },
        ], {
          dark,
          shadowMul: 1.15,
          shadowX: 0,
          shadowY: 11,
        });

        // 3) Crisp Foreground Overlay: top preset pills + sharp handle cores & specular rings
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        // Top Preset Pills ("● Spring", "● Snappy", "● Silky")
        const preRects = getPresetRects(lay);
        const pf = Math.max(9.5, Math.min(11.5, lay.cardW * 0.031));
        for (let i = 0; i < presets.length; i++) {
          const r = preRects[i];
          const isAct = i === activePreset;
          if (isAct) {
            fgCtx.fillStyle = dark ? 'rgba(255,255,255,0.12)' : '#eef1f7';
            fgCtx.beginPath();
            fgCtx.roundRect(r.x, r.y, r.w, r.h, r.h * 0.5);
            fgCtx.fill();
          }
          const dotColor = i === 0 ? accent : presets[i].dot;
          fgCtx.save();
          fgCtx.globalAlpha = isAct ? 1 : 0.36;
          fgCtx.fillStyle = dotColor;
          fgCtx.beginPath();
          fgCtx.arc(r.x + 10, r.y + r.h * 0.5, 2.7, 0, Math.PI * 2);
          fgCtx.fill();
          fgCtx.restore();

          fgCtx.font = (isAct ? '700 ' : '600 ') + pf + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          fgCtx.fillStyle = isAct
            ? (dark ? '#f8fafc' : '#111827')
            : (dark ? 'rgba(226,232,240,0.48)' : '#8e95a5');
          fgCtx.textAlign = 'left';
          fgCtx.textBaseline = 'middle';
          fgCtx.fillText(presets[i].name, r.x + 17, r.y + r.h * 0.5 + 0.5);
        }

        // Crisp colored core dots inside the two WebGL2 glass handles
        const drawHandleCore = (pt, col) => {
          fgCtx.save();
          const halo = fgCtx.createRadialGradient(pt.x, pt.y, 1, pt.x, pt.y, handleR * 0.62);
          halo.addColorStop(0, col + '55');
          halo.addColorStop(1, col + '00');
          fgCtx.fillStyle = halo;
          fgCtx.beginPath();
          fgCtx.arc(pt.x, pt.y, handleR * 0.62, 0, Math.PI * 2);
          fgCtx.fill();

          fgCtx.fillStyle = col;
          fgCtx.beginPath();
          fgCtx.arc(pt.x, pt.y, 3.2, 0, Math.PI * 2);
          fgCtx.fill();
          fgCtx.restore();
        };
        drawHandleCore(p1, accent);
        drawHandleCore(p2, purple);

        // Specular catchlight crescent on glowing blue rail orb
        fgCtx.save();
        const orbSpot = fgCtx.createRadialGradient(
          lay.railX - orbR * 0.28, orbY - orbR * 0.30, 1,
          lay.railX, orbY, orbR * 0.72
        );
        orbSpot.addColorStop(0, 'rgba(255,255,255,0.88)');
        orbSpot.addColorStop(0.42, 'rgba(191,219,254,0.34)');
        orbSpot.addColorStop(1, 'rgba(255,255,255,0)');
        fgCtx.fillStyle = orbSpot;
        fgCtx.beginPath();
        fgCtx.arc(lay.railX, orbY, orbR * 0.72, 0, Math.PI * 2);
        fgCtx.fill();
        fgCtx.restore();

        fgCtx.restore();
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
      #stage { background: #ffffff; }
      [data-theme="dark"] #stage { background: #050508; }
      .gl-wrap { position: relative; width: 100%; height: 100%; overflow: hidden; }
      .gl-canvas, .fg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
      .gl-canvas { cursor: ew-resize; touch-action: none; }
      .fg-canvas { pointer-events: none; }
    `,
    js: `
      const canvas = document.getElementById('gl');
      const fg = document.getElementById('fg');
      const fgCtx = fg.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(canvas, { fullStageInteractive: true });
      const idle = FORMA.createIdleController(stage, 3600);

      // Resting state: Noir on left ~29%, Vivid alpine lake on right ~71%
      const splitSpring = new FORMA.Spring(0.285, { stiffness: 165, damping: 22 });
      const gripScale = new FORMA.Spring(1, { stiffness: 300, damping: 22 });
      let dims = surface.resize();
      let dragging = false;

      // Offscreen cached alpine artwork (vivid & noir)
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
        const cardW = Math.min(w * 0.56, h * 0.88, 360);
        const cardH = cardW * 0.635;
        const cx = w * 0.5;
        const cy = h * 0.5;
        const left = cx - cardW * 0.5;
        const top = cy - cardH * 0.5;
        return { cardW, cardH, cx, cy, left, top };
      }

      function paintAlpineScene(ctx, w, h) {
        const waterY = h * 0.57;
        const fbm = (x, seed) =>
          Math.sin(x * 7.3 + seed) * 0.50 +
          Math.sin(x * 17.1 + seed * 2.3) * 0.28 +
          Math.sin(x * 39.7 + seed * 3.9) * 0.14 +
          Math.sin(x * 83.2 + seed * 5.7) * 0.08;

        // 1) Bright Crisp Alpine Sky & Sunlit Clouds
        const sky = ctx.createLinearGradient(0, 0, 0, waterY);
        sky.addColorStop(0, '#5a94d6');
        sky.addColorStop(0.42, '#9cc4e8');
        sky.addColorStop(0.78, '#dfdad2');
        sky.addColorStop(1, '#f3e2c8');
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, w, waterY + 2);

        // Layered cumulus clouds
        const clouds = [
          [0.36, 0.10, 0.26, 0.09, 0.72],
          [0.54, 0.13, 0.28, 0.08, 0.65],
          [0.74, 0.09, 0.22, 0.07, 0.55],
          [0.24, 0.14, 0.18, 0.06, 0.48],
        ];
        for (let i = 0; i < clouds.length; i++) {
          const [cx0, cy0, rx, ry, a] = clouds[i];
          const cg = ctx.createRadialGradient(w * cx0, h * cy0, 2, w * cx0, h * cy0, w * rx);
          cg.addColorStop(0, 'rgba(255,253,248,' + a + ')');
          cg.addColorStop(0.55, 'rgba(255,251,244,' + (a * 0.48) + ')');
          cg.addColorStop(1, 'rgba(255,255,255,0)');
          ctx.save();
          ctx.scale(1, ry / rx);
          ctx.fillStyle = cg;
          ctx.beginPath();
          ctx.arc(w * cx0, h * cy0 * (rx / ry), w * rx, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // 2) Sunlit Golden-Limestone Dolomites Massif (center-right dramatic jagged ridge)
        const ridgePts = [];
        const steps = 120;
        for (let i = 0; i <= steps; i++) {
          const u = i / steps;
          const p1 = Math.exp(-Math.pow((u - 0.36) / 0.085, 2)) * 0.27;
          const p2 = Math.exp(-Math.pow((u - 0.52) / 0.095, 2)) * 0.36;
          const p3 = Math.exp(-Math.pow((u - 0.68) / 0.085, 2)) * 0.33;
          const p4 = Math.exp(-Math.pow((u - 0.80) / 0.075, 2)) * 0.19;
          const crag = Math.abs(fbm(u * 2.6, 1.3)) * 0.068 + fbm(u * 5.8, 4.1) * 0.024;
          const yNorm = 0.55 - (p1 + p2 + p3 + p4) - crag;
          ridgePts.push([u * w, Math.max(h * 0.08, Math.min(waterY, yNorm * h))]);
        }

        ctx.beginPath();
        ctx.moveTo(0, waterY);
        for (let i = 0; i < ridgePts.length; i++) ctx.lineTo(ridgePts[i][0], ridgePts[i][1]);
        ctx.lineTo(w, waterY);
        ctx.closePath();
        const peakGrad = ctx.createLinearGradient(0, h * 0.10, 0, waterY);
        peakGrad.addColorStop(0, '#f7e5cb');
        peakGrad.addColorStop(0.28, '#d5b99e');
        peakGrad.addColorStop(0.60, '#8d8582');
        peakGrad.addColorStop(1, '#4b5054');
        ctx.fillStyle = peakGrad;
        ctx.fill();

        // Rich craggy sunlit limestone ribs & cool blue-slate shadowed gullies
        ctx.save();
        ctx.clip();
        for (let i = 4; i < steps - 3; i++) {
          const [rx0, ry0] = ridgePts[i];
          const slope = ridgePts[i + 1][1] - ridgePts[i - 1][1];
          if (slope > 0.25) {
            ctx.fillStyle = 'rgba(42, 54, 72, 0.36)';
            ctx.beginPath();
            ctx.moveTo(rx0, ry0);
            ctx.lineTo(rx0 + w * 0.055, waterY);
            ctx.lineTo(rx0 + w * 0.006, waterY);
            ctx.closePath();
            ctx.fill();
          } else {
            ctx.fillStyle = 'rgba(255, 240, 214, 0.32)';
            ctx.beginPath();
            ctx.moveTo(rx0, ry0);
            ctx.lineTo(rx0 - w * 0.028, ry0 + h * 0.24);
            ctx.lineTo(rx0 + w * 0.014, ry0 + h * 0.24);
            ctx.closePath();
            ctx.fill();
          }
        }
        // Horizontal limestone sedimentary strata + bright snow couloirs
        ctx.strokeStyle = 'rgba(255, 250, 242, 0.56)';
        ctx.lineWidth = 1.5;
        const couloirs = [
          [0.40, 0.26, 0.44, 0.45],
          [0.53, 0.18, 0.58, 0.42],
          [0.64, 0.22, 0.61, 0.44],
          [0.71, 0.25, 0.74, 0.43],
          [0.48, 0.24, 0.46, 0.44],
        ];
        for (let i = 0; i < couloirs.length; i++) {
          const c0 = couloirs[i];
          ctx.beginPath();
          ctx.moveTo(w * c0[0], h * c0[1]);
          ctx.quadraticCurveTo(w * ((c0[0] + c0[2]) * 0.5 + 0.01), h * ((c0[1] + c0[3]) * 0.5), w * c0[2], h * c0[3]);
          ctx.stroke();
        }
        ctx.restore();

        // 3) Rugged Craggy Dolomite Cliff on Left Shore (organic multi-ridge rock & scree, NOT flat black polygons)
        const leftCliffPts = [];
        for (let i = 0; i <= 42; i++) {
          const t = i / 42;
          const xNorm = 0.09 + t * 0.31 + fbm(t * 5.2, 6.1) * 0.022;
          const yNorm = t * 0.57 + Math.sin(t * 11.0) * 0.018;
          leftCliffPts.push([w * xNorm, Math.min(waterY, h * yNorm)]);
        }
        ctx.beginPath();
        ctx.moveTo(0, 0);
        for (let i = 0; i < leftCliffPts.length; i++) ctx.lineTo(leftCliffPts[i][0], leftCliffPts[i][1]);
        ctx.lineTo(0, waterY);
        ctx.closePath();
        const cliffGrad = ctx.createLinearGradient(0, 0, w * 0.38, waterY);
        cliffGrad.addColorStop(0, '#363b40');
        cliffGrad.addColorStop(0.45, '#4c5156');
        cliffGrad.addColorStop(0.78, '#2f3539');
        cliffGrad.addColorStop(1, '#1c2325');
        ctx.fillStyle = cliffGrad;
        ctx.fill();

        // Organic layered granite striations, snow ledges, and dark crevices on left cliff (irregular non-grid distribution)
        ctx.save();
        ctx.clip();
        // Steep diagonal craggy geological strata ribs
        for (let i = 0; i < 18; i++) {
          const u = i / 18;
          const xTop = w * (0.01 + u * 0.28 + Math.sin(i * 4.3) * 0.02);
          const yTop = h * (0.02 + Math.abs(Math.cos(i * 2.7)) * 0.26);
          const ribW = w * (0.018 + (i % 4) * 0.012);
          const ribH = h * (0.14 + (i % 3) * 0.08);
          ctx.fillStyle = i % 3 === 0
            ? 'rgba(20, 24, 29, 0.44)'
            : (i % 3 === 1 ? 'rgba(130, 128, 124, 0.26)' : 'rgba(222, 214, 204, 0.22)');
          ctx.beginPath();
          ctx.moveTo(xTop, yTop);
          ctx.lineTo(xTop + ribW * 1.4, yTop + ribH * 0.55);
          ctx.lineTo(xTop + ribW * 2.1, yTop + ribH);
          ctx.lineTo(xTop + ribW * 0.4, yTop + ribH * 0.92);
          ctx.closePath();
          ctx.fill();
        }
        // Fine alpine snow streaks nestled in steep rock fissures
        ctx.strokeStyle = 'rgba(244, 240, 234, 0.34)';
        ctx.lineWidth = 1.2;
        for (let s = 0; s < 10; s++) {
          const sx0 = w * (0.03 + s * 0.031 + Math.sin(s * 3.1) * 0.012);
          const sy0 = h * (0.08 + ((s * 17) % 10) * 0.036);
          ctx.beginPath();
          ctx.moveTo(sx0, sy0);
          ctx.lineTo(sx0 + w * 0.032, sy0 + h * 0.068);
          ctx.stroke();
        }
        // Subtle pine clusters clinging to lower-left rocky shore
        for (let i = 0; i < 18; i++) {
          const tx = w * (0.015 + (i / 18) * 0.36);
          const ty = waterY - 2 - (i % 3) * 4;
          const th = 9 + (i % 4) * 3;
          ctx.fillStyle = i % 2 === 0 ? '#1b2b1e' : '#243824';
          ctx.beginPath();
          ctx.moveTo(tx, ty - th);
          ctx.lineTo(tx + 4.2, ty + 3);
          ctx.lineTo(tx - 4.2, ty + 3);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();

        // 4) Lush Alpine Spruce Forested Hillside on Right Shore
        ctx.beginPath();
        ctx.moveTo(w * 0.62, waterY);
        for (let i = 0; i <= 36; i++) {
          const t = i / 36;
          const fx = w * (0.62 + t * 0.38);
          const fy = waterY - h * (0.015 + Math.pow(t, 0.90) * 0.31) - Math.abs(fbm(t * 6.5, 9.1)) * h * 0.028;
          ctx.lineTo(fx, fy);
        }
        ctx.lineTo(w, waterY);
        ctx.closePath();
        const forestGrad = ctx.createLinearGradient(w * 0.62, h * 0.22, w, waterY);
        forestGrad.addColorStop(0, '#4a6b38');
        forestGrad.addColorStop(0.45, '#2b4a26');
        forestGrad.addColorStop(1, '#162b17');
        ctx.fillStyle = forestGrad;
        ctx.fill();

        for (let row = 0; row < 3; row++) {
          const count = 24 + row * 7;
          for (let i = 0; i < count; i++) {
            const u = i / count;
            const tx = w * (0.62 + u * 0.38);
            const baseH = waterY - h * (0.01 + u * (0.27 - row * 0.065)) + row * 9;
            const th = (10 + (i % 4) * 3.2) * (1 - row * 0.10);
            const tw = th * 0.44;
            ctx.fillStyle = row === 0 ? '#315229' : (row === 1 ? '#213c1f' : '#142716');
            ctx.beginPath();
            ctx.moveTo(tx, baseH - th);
            ctx.lineTo(tx + tw, baseH + 4);
            ctx.lineTo(tx - tw, baseH + 4);
            ctx.closePath();
            ctx.fill();
            if (i % 3 === 0) {
              ctx.fillStyle = 'rgba(154, 192, 108, 0.25)';
              ctx.beginPath();
              ctx.moveTo(tx, baseH - th);
              ctx.lineTo(tx + tw * 0.42, baseH - th * 0.25);
              ctx.lineTo(tx - tw * 0.14, baseH - th * 0.20);
              ctx.closePath();
              ctx.fill();
            }
          }
        }

        // 5) Crystal-Clear Mirror Emerald Lake Reflection
        const reflBuf = document.createElement('canvas');
        reflBuf.width = Math.max(1, Math.round(w));
        reflBuf.height = Math.max(1, Math.round(waterY));
        const rctx = reflBuf.getContext('2d');
        rctx.drawImage(ctx.canvas, 0, 0, ctx.canvas.width, Math.round(ctx.canvas.height * (waterY / h)), 0, 0, reflBuf.width, reflBuf.height);

        const lakeH = h - waterY;
        const sliceCount = 46;
        for (let s = 0; s < sliceCount; s++) {
          const t0 = s / sliceCount;
          const t1 = (s + 1) / sliceCount;
          const dy = waterY + t0 * lakeH;
          const dh = (t1 - t0) * lakeH + 0.8;
          const sy = Math.max(0, reflBuf.height * (1 - t1 * 0.90));
          const sh = Math.max(1, reflBuf.height * (t1 - t0) * 0.90);
          const waveShift = Math.sin(s * 1.45) * (0.9 + t0 * 3.0);
          ctx.drawImage(reflBuf, 0, sy, reflBuf.width, sh, waveShift, dy, w, dh);
        }

        // Glacial emerald-teal tint glaze
        const waterGlaze = ctx.createLinearGradient(0, waterY, 0, h);
        waterGlaze.addColorStop(0, 'rgba(22, 58, 56, 0.34)');
        waterGlaze.addColorStop(0.38, 'rgba(42, 92, 86, 0.40)');
        waterGlaze.addColorStop(0.75, 'rgba(46, 88, 78, 0.46)');
        waterGlaze.addColorStop(1, 'rgba(22, 42, 42, 0.56)');
        ctx.fillStyle = waterGlaze;
        ctx.fillRect(0, waterY, w, lakeH);

        for (let r = 0; r < 20; r++) {
          const t = r / 20;
          const ry = waterY + 3 + t * lakeH;
          const rx0 = w * (0.04 + ((r * 37) % 28) * 0.01);
          const rx1 = w * (0.94 - ((r * 23) % 24) * 0.01);
          ctx.strokeStyle = r % 2 === 0 ? 'rgba(255,255,255,0.14)' : 'rgba(14,32,32,0.15)';
          ctx.lineWidth = 0.7 + t * 0.55;
          ctx.beginPath();
          ctx.moveTo(rx0, ry);
          ctx.lineTo(rx1, ry);
          ctx.stroke();
        }

        // 6) Signature Crimson-Mahogany Wooden Rowboat on Right-Center Lake
        const bx = w * 0.62;
        const by = h * 0.74;
        const bw0 = w * 0.36;
        const bh0 = h * 0.135;

        const bShad = ctx.createRadialGradient(bx, by + bh0 * 0.58, 3, bx, by + bh0 * 0.58, bw0 * 0.54);
        bShad.addColorStop(0, 'rgba(14, 24, 26, 0.58)');
        bShad.addColorStop(0.68, 'rgba(28, 36, 36, 0.24)');
        bShad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = bShad;
        ctx.beginPath();
        ctx.ellipse(bx, by + bh0 * 0.60, bw0 * 0.54, bh0 * 0.48, 0.05, 0, Math.PI * 2);
        ctx.fill();

        ctx.save();
        ctx.translate(bx, by);
        ctx.rotate(0.08);
        const hullGrad = ctx.createLinearGradient(-bw0 * 0.5, -bh0 * 0.3, bw0 * 0.5, bh0 * 0.7);
        hullGrad.addColorStop(0, '#dc3c2c');
        hullGrad.addColorStop(0.42, '#b2251d');
        hullGrad.addColorStop(0.84, '#721814');
        hullGrad.addColorStop(1, '#440e0c');
        ctx.fillStyle = hullGrad;
        ctx.beginPath();
        ctx.moveTo(-bw0 * 0.54, -bh0 * 0.14);
        ctx.quadraticCurveTo(-bw0 * 0.08, bh0 * 0.94, bw0 * 0.54, bh0 * 0.02);
        ctx.quadraticCurveTo(0, bh0 * 0.18, -bw0 * 0.54, -bh0 * 0.14);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#381713';
        ctx.beginPath();
        ctx.ellipse(0, -bh0 * 0.06, bw0 * 0.48, bh0 * 0.22, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#dfb07c';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(-bw0 * 0.20, -bh0 * 0.21); ctx.lineTo(-bw0 * 0.16, bh0 * 0.11);
        ctx.moveTo(bw0 * 0.08, -bh0 * 0.20); ctx.lineTo(bw0 * 0.12, bh0 * 0.12);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(255, 228, 208, 0.82)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(-bw0 * 0.52, -bh0 * 0.14);
        ctx.quadraticCurveTo(0, bh0 * 0.18, bw0 * 0.52, 0.01 * bh0);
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
        nctx.filter = 'grayscale(1) contrast(1.20) brightness(0.96)';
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
        gripScale.set(1.12);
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
        const refractParam = Number(FORMA.params.refract ?? 0.048);
        const dispParam = Number(FORMA.params.dispersion ?? 0.012);

        ensureArtCache(lay.cardW, lay.cardH, dpr);

        if (idle.idle) {
          // Graceful sinusoidal reveal starting on left third (~0.28) and gliding smoothly to right (~0.76)
          const wave = 0.52 - 0.255 * Math.cos(Math.max(0, elapsed - 0.25) * 1.65);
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
          ctx.shadowBlur = 28;
          ctx.shadowOffsetY = 10;
          ctx.fillStyle = '#0f172a';
          ctx.beginPath();
          ctx.roundRect(lay.left, lay.top, lay.cardW, lay.cardH, 22);
          ctx.fill();
          ctx.restore();

          ctx.save();
          ctx.beginPath();
          ctx.roundRect(lay.left, lay.top, lay.cardW, lay.cardH, 22);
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
          ctx.roundRect(lay.left, lay.top, lay.cardW, lay.cardH, 22);
          ctx.stroke();
        });

        // 2) Multi-slot WebGL2 Optical Glass Prism (Slot 0: convex circular grip lens, Slot 1: vertical chromatic-dispersing prism rod)
        const prismW = Math.max(10, Math.min(13, lay.cardW * 0.032));
        const prismH = lay.cardH + 10;
        const gripR = Math.max(16, Math.min(20, lay.cardH * 0.088)) * gs;
        const refractPx = FORMA.clamp(refractParam * 560, 14, 40);
        const dispFrac = FORMA.clamp(dispParam * 36, 0.18, 0.62);

        surface.renderLayers([
          {
            x: splitX,
            y: lay.cy,
            r: gripR,
            circle: true,
            refract: refractPx * 1.12,
            dispersion: dispFrac * 1.25,
            frost: 0.0,
            bevel: gripR * 0.58,
            tintAlpha: 0.12,
            rimOutline: 0.34,
            shadowScale: 0.72,
            convexMag: 0.28,
          },
          {
            x: splitX,
            y: lay.cy,
            w: prismW,
            h: prismH,
            r: prismW * 0.5,
            refract: refractPx,
            dispersion: dispFrac,
            frost: 0.0,
            bevel: prismW * 0.55,
            tintAlpha: 0.12,
            rimOutline: 0.32,
            shadowScale: 0.68,
          },
        ], {
          dark: false,
          shadowMul: 1.0,
          shadowX: 0,
          shadowY: 6,
        });

        // 3) Crisp Foreground Overlay: Noir & Vivid pill badges + center double chevron icon
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        const badgeH = Math.max(19, Math.min(23, lay.cardH * 0.092));
        const badgeW = Math.max(44, Math.min(54, lay.cardW * 0.14));
        const pad = Math.max(10, lay.cardW * 0.032);
        const bf = Math.max(9.5, Math.min(11, badgeH * 0.47));

        // Top-left "Noir" dark frosted badge
        const noirVis = FORMA.clamp((splitX - (lay.left + pad + badgeW * 0.45)) / 36, 0, 1);
        if (noirVis > 0.04) {
          fgCtx.save();
          fgCtx.globalAlpha = noirVis;
          fgCtx.fillStyle = 'rgba(18, 20, 26, 0.72)';
          fgCtx.beginPath();
          fgCtx.roundRect(lay.left + pad, lay.top + pad, badgeW, badgeH, badgeH * 0.5);
          fgCtx.fill();
          fgCtx.strokeStyle = 'rgba(255,255,255,0.22)';
          fgCtx.lineWidth = 0.9;
          fgCtx.stroke();
          fgCtx.fillStyle = '#ffffff';
          fgCtx.font = '600 ' + bf + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          fgCtx.textAlign = 'center';
          fgCtx.textBaseline = 'middle';
          fgCtx.fillText('Noir', lay.left + pad + badgeW * 0.5, lay.top + pad + badgeH * 0.5 + 0.5);
          fgCtx.restore();
        }

        // Top-right "Vivid" vibrant blue badge
        const vividVis = FORMA.clamp(((lay.left + lay.cardW - pad - badgeW * 0.45) - splitX) / 36, 0, 1);
        if (vividVis > 0.04) {
          fgCtx.save();
          fgCtx.globalAlpha = vividVis;
          fgCtx.fillStyle = accent;
          fgCtx.beginPath();
          fgCtx.roundRect(lay.left + lay.cardW - pad - badgeW, lay.top + pad, badgeW, badgeH, badgeH * 0.5);
          fgCtx.fill();
          fgCtx.fillStyle = '#ffffff';
          fgCtx.font = '600 ' + bf + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          fgCtx.textAlign = 'center';
          fgCtx.textBaseline = 'middle';
          fgCtx.fillText('Vivid', lay.left + lay.cardW - pad - badgeW * 0.5, lay.top + pad + badgeH * 0.5 + 0.5);
          fgCtx.restore();
        }

        // Center crisp glass grip specular ring & < > chevron arrows
        fgCtx.strokeStyle = 'rgba(255,255,255,0.88)';
        fgCtx.lineWidth = 1.3;
        fgCtx.beginPath();
        fgCtx.arc(splitX, lay.cy, gripR * 0.94, 0, Math.PI * 2);
        fgCtx.stroke();

        const chev = Math.max(3.8, gripR * 0.22);
        fgCtx.strokeStyle = '#ffffff';
        fgCtx.lineWidth = 1.7;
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
      #stage { background: #efeff4; }
      [data-theme="dark"] #stage { background: #050508; }
      .gl-wrap { position: relative; width: 100%; height: 100%; overflow: hidden; }
      .gl-canvas, .fg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
      .gl-canvas { cursor: crosshair; touch-action: none; }
      .fg-canvas { pointer-events: none; }
    `,
    js: `
      const canvas = document.getElementById('gl');
      const fg = document.getElementById('fg');
      const fgCtx = fg.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(canvas, { fullStageInteractive: true });
      const idle = FORMA.createIdleController(stage, 2400);

      const lx = new FORMA.Spring(0.54, { stiffness: 165, damping: 21 });
      const ly = new FORMA.Spring(0.46, { stiffness: 165, damping: 21 });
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
        const m = l - c * 0.5;
        return [
          Math.round(FORMA.clamp(r + m, 0, 1) * 255),
          Math.round(FORMA.clamp(g + m, 0, 1) * 255),
          Math.round(FORMA.clamp(b + m, 0, 1) * 255),
        ];
      }

      function toHex(rgb) {
        return '#' + rgb.map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase();
      }

      // Exact spectrum formula matching rendered field (Blue 218deg -> Violet -> Rose -> Red -> Orange -> Yellow -> Green 128deg)
      function sampleSpectrum(nx, ny) {
        const hue = (218 + nx * 270) % 360;
        const base = hslToRgb(hue, 0.94, 0.51);
        const whiteMix = Math.pow(FORMA.clamp(1 - ny / 0.72, 0, 1), 1.45) * 0.50;
        const darkMix = FORMA.clamp((ny - 0.75) / 0.25, 0, 1) * 0.08;
        return [
          Math.round(FORMA.clamp((base[0] * (1 - whiteMix) + 255 * whiteMix) * (1 - darkMix), 0, 255)),
          Math.round(FORMA.clamp((base[1] * (1 - whiteMix) + 255 * whiteMix) * (1 - darkMix), 0, 255)),
          Math.round(FORMA.clamp((base[2] * (1 - whiteMix) + 255 * whiteMix) * (1 - darkMix), 0, 255)),
        ];
      }

      function getLayout(w, h) {
        const cardW = Math.min(w * 0.54, h * 0.86, 354);
        const cardH = cardW * 0.655;
        const cx = w * 0.5;
        const cy = h * 0.5;
        const left = cx - cardW * 0.5;
        const top = cy - cardH * 0.5;
        const pad = Math.max(10, cardW * 0.040);
        const headerH = Math.max(28, cardH * 0.175);
        const fx = left + pad;
        const fy = top + headerH + pad * 0.45;
        const fw = cardW - pad * 2;
        const fh = cardH - headerH - pad * 1.45;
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
        loupeScale.set(1.09);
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
        const refractParam = Number(FORMA.params.refract ?? 0.044);
        const dispParam = Number(FORMA.params.dispersion ?? 0.007);

        if (idle.idle) {
          // Graceful sweeping figure-path starting in vivid coral-rose -> violet-lavender -> warm amber -> cobalt
          const t = Math.max(0, elapsed) * 1.10;
          lx.set(0.50 - 0.27 * Math.sin(t * 0.95 - 0.25));
          ly.set(0.50 + 0.24 * Math.cos(t * 1.35 + 0.20));
        }

        const nx = FORMA.clamp(lx.step(dt), 0.05, 0.95);
        const ny = FORMA.clamp(ly.step(dt), 0.07, 0.93);
        const ls = loupeScale.step(dt);

        const rgb = sampleSpectrum(nx, ny);
        const hex = toHex(rgb);
        const px = lay.fx + nx * lay.fw;
        const py = lay.fy + ny * lay.fh;
        const loupeR = Math.max(24, Math.min(34, lay.fh * 0.21)) * ls;

        // 1) Pure Apple gallery stage + crisp pure white card body + spectrum field with visible calibration grid
        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050508' : '#efeff4';
          ctx.fillRect(0, 0, bw, bh);

          // Pure white inspector card body (outer Liquid Glass bevel & elevation shadow handled by WebGL2 slot 1)
          ctx.fillStyle = dark ? '#141720' : '#ffffff';
          ctx.beginPath();
          ctx.roundRect(lay.left, lay.top, lay.cardW, lay.cardH, 22);
          ctx.fill();

          // Continuous full-spectrum color field
          ctx.save();
          ctx.beginPath();
          ctx.roundRect(lay.fx, lay.fy, lay.fw, lay.fh, 14);
          ctx.clip();

          const hueGrad = ctx.createLinearGradient(lay.fx, 0, lay.fx + lay.fw, 0);
          for (let i = 0; i <= 14; i++) {
            const t0 = i / 14;
            const h0 = (218 + t0 * 270) % 360;
            hueGrad.addColorStop(t0, 'hsl(' + Math.round(h0) + ', 94%, 51%)');
          }
          ctx.fillStyle = hueGrad;
          ctx.fillRect(lay.fx, lay.fy, lay.fw, lay.fh);

          // Refined pastel-white top glaze matching Apple iOS spectrum aesthetic
          const topFade = ctx.createLinearGradient(0, lay.fy, 0, lay.fy + lay.fh);
          topFade.addColorStop(0.00, 'rgba(255,255,255,0.50)');
          topFade.addColorStop(0.32, 'rgba(255,255,255,0.20)');
          topFade.addColorStop(0.72, 'rgba(255,255,255,0.00)');
          topFade.addColorStop(1.00, 'rgba(0,0,0,0.08)');
          ctx.fillStyle = topFade;
          ctx.fillRect(lay.fx, lay.fy, lay.fw, lay.fh);

          // Crisp calibration grid clearly magnified & bent by the WebGL2 spherical convex loupe
          ctx.strokeStyle = 'rgba(255,255,255,0.28)';
          ctx.lineWidth = 1;
          const colsG = 15;
          const rowsG = 8;
          ctx.beginPath();
          for (let c = 1; c < colsG; c++) {
            const gx = lay.fx + (c / colsG) * lay.fw;
            ctx.moveTo(gx, lay.fy); ctx.lineTo(gx, lay.fy + lay.fh);
          }
          for (let r = 1; r < rowsG; r++) {
            const gy = lay.fy + (r / rowsG) * lay.fh;
            ctx.moveTo(lay.fx, gy); ctx.lineTo(lay.fx + lay.fw, gy);
          }
          ctx.stroke();

          ctx.restore();
        });

        // 2) Multi-slot WebGL2 SDF Liquid Glass (Slot 0: spherical convex magnifying loupe, Slot 1: floating inspector card)
        const refractPx = FORMA.clamp(refractParam * 560, 12, 36);
        const dispFrac = FORMA.clamp(dispParam * 34, 0.10, 0.45);
        surface.renderLayers([
          {
            x: px,
            y: py,
            r: loupeR,
            circle: true,
            refract: refractPx,
            dispersion: dispFrac,
            frost: 0.0,
            bevel: loupeR * 0.56,
            tintAlpha: 0.08,
            rimOutline: 0.30,
            shadowScale: 0.85,
            glowColor: hex,
            glowStrength: 0.72,
            convexMag: 0.36,
          },
          {
            x: lay.cx,
            y: lay.cy,
            w: lay.cardW,
            h: lay.cardH,
            r: 22,
            refract: 9.0,
            dispersion: 0.08,
            frost: 0.0,
            bevel: 14.0,
            tintAlpha: dark ? 0.06 : 0.06,
            rimOutline: 0.22,
            shadowScale: 1.15,
          },
        ], {
          dark,
          shadowMul: 1.12,
          shadowX: 0,
          shadowY: 10,
        });

        // 3) Crisp Foreground Overlay: Top Header Telemetry + Loupe Specular Double Ring & Pinpoint
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        // Top header bar: swatch dot + HEX on left, RGB on right
        const headCy = lay.top + lay.headerH * 0.56 + 2;
        const swR = Math.max(6, Math.min(7.5, lay.headerH * 0.20));
        fgCtx.fillStyle = hex;
        fgCtx.beginPath();
        fgCtx.arc(lay.fx + swR + 2, headCy, swR, 0, Math.PI * 2);
        fgCtx.fill();
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.28)' : 'rgba(15,23,42,0.12)';
        fgCtx.lineWidth = 1;
        fgCtx.stroke();

        const hf = Math.max(10.5, Math.min(13, lay.headerH * 0.34));
        fgCtx.textBaseline = 'middle';
        fgCtx.textAlign = 'left';
        fgCtx.fillStyle = dark ? '#f8fafc' : '#111827';
        fgCtx.font = '700 ' + hf + 'px "SF Mono", ui-monospace, monospace';
        fgCtx.fillText(hex, lay.fx + swR * 2 + 10, headCy + 0.5);

        const rf = Math.max(9.5, Math.min(11.5, lay.headerH * 0.30));
        fgCtx.textAlign = 'right';
        fgCtx.fillStyle = dark ? 'rgba(226,232,240,0.56)' : '#8e95a5';
        fgCtx.font = '500 ' + rf + 'px "SF Mono", ui-monospace, monospace';
        fgCtx.fillText('RGB ' + rgb[0] + ', ' + rgb[1] + ', ' + rgb[2], lay.fx + lay.fw - 2, headCy + 0.5);

        // Crisp double specular ring, top-left convex dome highlight & center pinpoint dot on the spherical WebGL2 loupe
        fgCtx.strokeStyle = 'rgba(255,255,255,0.96)';
        fgCtx.lineWidth = 1.9;
        fgCtx.beginPath();
        fgCtx.arc(px, py, loupeR - 1, 0, Math.PI * 2);
        fgCtx.stroke();

        fgCtx.strokeStyle = 'rgba(255,255,255,0.46)';
        fgCtx.lineWidth = 1.1;
        fgCtx.beginPath();
        fgCtx.arc(px, py, loupeR * 0.72, 0, Math.PI * 2);
        fgCtx.stroke();

        fgCtx.strokeStyle = 'rgba(255,255,255,0.72)';
        fgCtx.lineWidth = 1.9;
        fgCtx.lineCap = 'round';
        fgCtx.beginPath();
        fgCtx.arc(px, py, loupeR * 0.84, Math.PI * 1.12, Math.PI * 1.48);
        fgCtx.stroke();

        fgCtx.fillStyle = '#ffffff';
        fgCtx.shadowColor = 'rgba(0,0,0,0.35)';
        fgCtx.shadowBlur = 4;
        fgCtx.beginPath();
        fgCtx.arc(px, py, 2.6, 0, Math.PI * 2);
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
    usesWebGL: true,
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
      engineeringZh: ['WebGL2 四槽 SDF 液态玻璃便当盒微件与底部切换胶囊', '每张微件独立 (x, y, w, h) 四轴阻尼弹簧与按尺寸自适应排版', '悬停实时指针高光与微件点击切换布局'],
      engineeringEn: ['4-slot WebGL2 SDF Liquid Glass widget cluster and bottom switcher pill', 'Independent 4-axis (x, y, w, h) springs with size-adaptive widget typography', 'Reactive pointer specular spotlight and direct click-to-morph layouts'],
    },
    html: `<div class="gl-wrap"><canvas class="gl-canvas" id="gl"></canvas><canvas class="fg-canvas" id="fg"></canvas></div>`,
    css: `
      #stage { background: #ffffff; }
      [data-theme="dark"] #stage { background: #050508; }
      .gl-wrap { position: relative; width: 100%; height: 100%; overflow: hidden; }
      .gl-canvas, .fg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
      .gl-canvas { cursor: pointer; touch-action: none; }
      .fg-canvas { pointer-events: none; }
    `,
    js: `
      const canvas = document.getElementById('gl');
      const fg = document.getElementById('fg');
      const fgCtx = fg.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(canvas, { fullStageInteractive: true });
      const idle = FORMA.createIdleController(stage, 3600);

      // 3 crisp non-overlapping 3-widget layouts on a 2x2 grid: [colStart, rowStart, colSpan, rowSpan]
      const layouts = [
        // 0: Weather Hero Left | Battery Top-Right | Time Bottom-Right (default resting layout)
        [ [0, 0, 1.0, 2], [1.0, 0, 1.0, 1], [1.0, 1, 1.0, 1] ],
        // 1: Weather Top-Left | Battery Tall Hero Right | Time Bottom-Left (hover showcase layout)
        [ [0, 0, 0.88, 1], [0.88, 0, 1.12, 2], [0, 1, 0.88, 1] ],
        // 2: Weather Top-Left | Battery Top-Right | Time Wide Hero Bottom
        [ [0, 0, 1.0, 1], [1.0, 0, 1.0, 1], [0, 1, 2.0, 1] ],
      ];

      let dims = surface.resize();
      let currentLayout = 0;
      let hovered = false;
      let pointerX = 0;
      let pointerY = 0;
      let pointerActive = 0;
      let downPos = null;
      let moved = false;

      const springs = [0, 1, 2].map(() => ({
        x: new FORMA.Spring(0, { stiffness: 220, damping: 23 }),
        y: new FORMA.Spring(0, { stiffness: 220, damping: 23 }),
        w: new FORMA.Spring(140, { stiffness: 220, damping: 23 }),
        h: new FORMA.Spring(100, { stiffness: 220, damping: 23 }),
      }));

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

      function getStageBox(w, h) {
        const totalW = Math.min(w * 0.49, h * 0.78, 326);
        const totalH = totalW * 0.635;
        const cx = w * 0.5;
        const cy = h * 0.455;
        const left = cx - totalW * 0.5;
        const top = cy - totalH * 0.5;
        const dockW = Math.max(82, Math.min(100, totalW * 0.30));
        const dockH = Math.max(24, Math.min(28, totalH * 0.13));
        const dockCy = top + totalH + Math.max(20, h * 0.062);
        return { totalW, totalH, cx, cy, left, top, dockW, dockH, dockCy };
      }

      function computeTargets(layoutIdx, snapNow) {
        const box = getStageBox(dims.width, dims.height);
        const gap = Number(FORMA.params.gap ?? 12);
        const tension = Number(FORMA.params.springTension ?? 220);
        const spec = layouts[layoutIdx];

        for (let i = 0; i < 3; i++) {
          const [cs, rs, cw, rh] = spec[i];
          const tx = box.left + (cs / 2) * (box.totalW + gap);
          const ty = box.top + (rs / 2) * (box.totalH + gap);
          const tw = (cw / 2) * (box.totalW + gap) - gap;
          const th = (rh / 2) * (box.totalH + gap) - gap;
          const sp = springs[i];
          sp.x.stiffness = sp.y.stiffness = sp.w.stiffness = sp.h.stiffness = tension;
          if (snapNow) {
            sp.x.snap(tx); sp.y.snap(ty); sp.w.snap(tw); sp.h.snap(th);
          } else {
            sp.x.set(tx); sp.y.set(ty); sp.w.set(tw); sp.h.set(th);
          }
        }
      }

      function setLayout(idx) {
        currentLayout = ((idx % layouts.length) + layouts.length) % layouts.length;
        computeTargets(currentLayout, false);
      }

      canvas.addEventListener('pointerdown', (e) => {
        const rect = canvas.getBoundingClientRect();
        const px = e.clientX - rect.left;
        const py = e.clientY - rect.top;
        downPos = { x: px, y: py };
        moved = false;
        idle.markInput();
      });

      canvas.addEventListener('pointermove', (e) => {
        const rect = canvas.getBoundingClientRect();
        pointerX = e.clientX - rect.left;
        pointerY = e.clientY - rect.top;
        pointerActive = 1;

        if (downPos && Math.hypot(pointerX - downPos.x, pointerY - downPos.y) > 6) {
          moved = true;
        }
        if (!hovered) {
          hovered = true;
          idle.markInput();
          // Smoothly morph to Battery Hero layout on first hover over stage
          if (currentLayout === 0) {
            setLayout(1);
          }
        }
      });

      canvas.addEventListener('pointerup', () => {
        if (!downPos || moved) { downPos = null; return; }
        const px = downPos.x, py = downPos.y;
        downPos = null;
        const box = getStageBox(dims.width, dims.height);

        // Check bottom 3-icon switcher pill
        const dockLeft = box.cx - box.dockW * 0.5;
        if (px >= dockLeft - 6 && px <= dockLeft + box.dockW + 6 && Math.abs(py - box.dockCy) <= box.dockH * 0.85) {
          const seg = FORMA.clamp(Math.floor(((px - dockLeft) / box.dockW) * 3), 0, 2);
          setLayout(seg);
          return;
        }

        // Clicking bento cluster cycles layout cleanly
        setLayout(currentLayout + 1);
      });
      canvas.addEventListener('pointerleave', () => {
        pointerActive = 0;
        hovered = false;
        downPos = null;
      });

      const ro = new ResizeObserver(() => {
        dims = surface.resize();
        syncFgSize();
        computeTargets(currentLayout, false);
      });
      ro.observe(canvas);

      FORMA.onUpdate(() => computeTargets(currentLayout, false));
      computeTargets(0, true);

      FORMA.createLoop(({ dt }) => {
        const w = dims.width, h = dims.height, dpr = dims.dpr;
        const box = getStageBox(w, h);
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#0088ff');

        const rects = springs.map((sp) => ({
          x: sp.x.step(dt),
          y: sp.y.step(dt),
          w: Math.max(44, sp.w.step(dt)),
          h: Math.max(44, sp.h.step(dt)),
        }));

        // 1) Pure gallery stage with subtle localized warm/purple ambient wash behind hero tile
        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050508' : '#ffffff';
          ctx.fillRect(0, 0, bw, bh);
        });

        // 2) Multi-slot WebGL2 SDF Liquid Glass (3 adaptive widget cards + bottom switcher pill)
        const tileColors = [accent, '#34c759', '#d946ef'];
        const slots = [];
        for (let i = 0; i < 3; i++) {
          const r = rects[i];
          const isHero = (i === 0 && currentLayout === 0) || (i === 1 && currentLayout === 1) || (i === 2 && currentLayout === 2);
          slots.push({
            x: r.x + r.w * 0.5,
            y: r.y + r.h * 0.5,
            w: r.w,
            h: r.h,
            r: 22,
            refract: 14.0,
            dispersion: 0.14,
            frost: 1.4,
            bevel: 15.0,
            tintAlpha: dark ? 0.34 : 0.78,
            rimOutline: 0.24,
            shadowScale: 1.05,
            glowColor: tileColors[i],
            glowStrength: isHero ? 0.16 : 0.0,
            lightX: pointerX,
            lightY: pointerY,
            lightR: Math.max(r.w, r.h) * 0.65,
            lightAlpha: pointerActive * 0.48,
          });
        }
        slots.push({
          x: box.cx,
          y: box.dockCy,
          w: box.dockW,
          h: box.dockH,
          r: box.dockH * 0.5,
          refract: 10.0,
          dispersion: 0.10,
          frost: 1.2,
          bevel: 8.0,
          tintAlpha: dark ? 0.36 : 0.80,
          rimOutline: 0.22,
          shadowScale: 0.78,
        });

        surface.renderLayers(slots, {
          dark,
          shadowMul: 1.15,
          shadowX: 0,
          shadowY: 10,
        });

        // 3) Crisp Foreground Overlay: Adaptive Weather / Battery / Time widget contents + bottom 3-icon switcher
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        const ink = dark ? '#f8fafc' : '#111827';

        // --- Tile 0: Weather (orange sun dot + 22° + 4 chunky blue bars in tall hero mode) ---
        {
          const r = rects[0];
          const tallAmt = FORMA.clamp((r.h - box.totalH * 0.58) / (box.totalH * 0.32), 0, 1);
          const pad = Math.max(12, Math.min(18, r.w * 0.11));

          fgCtx.save();
          fgCtx.beginPath();
          fgCtx.roundRect(r.x + 2, r.y + 2, r.w - 4, r.h - 4, 20);
          fgCtx.clip();

          // Warm sunlit amber dot
          const dotR = FORMA.lerp(4.6, 5.5, tallAmt);
          const dotX = r.x + pad + dotR;
          const dotY = r.y + pad + dotR + 2;
          const sunG = fgCtx.createRadialGradient(dotX - 1.5, dotY - 1.5, 0.6, dotX, dotY, dotR);
          sunG.addColorStop(0, '#fde047');
          sunG.addColorStop(1, '#ff8d28');
          fgCtx.fillStyle = sunG;
          fgCtx.beginPath();
          fgCtx.arc(dotX, dotY, dotR, 0, Math.PI * 2);
          fgCtx.fill();

          // Temperature "22°"
          const tempFs = FORMA.lerp(17, 25.5, tallAmt);
          fgCtx.font = '700 ' + tempFs + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
          fgCtx.fillStyle = ink;
          fgCtx.textAlign = 'left';
          fgCtx.textBaseline = 'top';
          fgCtx.fillText('22°', r.x + pad, dotY + dotR + FORMA.lerp(8, 15, tallAmt));

          // 4 chunky rounded blue forecast bars in tall hero state
          if (tallAmt > 0.05) {
            fgCtx.save();
            fgCtx.globalAlpha = tallAmt;
            const heights = [0.46, 0.68, 0.94, 0.64];
            const barAreaH = r.h * 0.28;
            const barBaseY = r.y + r.h - pad - 2;
            const innerW = r.w - pad * 2;
            const barW = Math.min(14.5, innerW * 0.165);
            const step = (innerW - barW) / 3;
            for (let b = 0; b < 4; b++) {
              const bx = r.x + pad + b * step;
              const bh = Math.max(barW, barAreaH * heights[b] * (0.5 + 0.5 * tallAmt));
              const bGrad = fgCtx.createLinearGradient(0, barBaseY - bh, 0, barBaseY);
              bGrad.addColorStop(0, '#38a3ff');
              bGrad.addColorStop(1, accent);
              fgCtx.fillStyle = bGrad;
              fgCtx.beginPath();
              fgCtx.roundRect(bx, barBaseY - bh, barW, bh, barW * 0.5);
              fgCtx.fill();
            }
            fgCtx.restore();
          }
          fgCtx.restore();
        }

        // --- Tile 1: Battery Ring (compact ring+94% vs tall hero large ring + 4 green segment bars) ---
        {
          const r = rects[1];
          const tallAmt = FORMA.clamp((r.h - box.totalH * 0.58) / (box.totalH * 0.32), 0, 1);
          const pad = Math.max(12, Math.min(18, r.w * 0.11));

          fgCtx.save();
          fgCtx.beginPath();
          fgCtx.roundRect(r.x + 2, r.y + 2, r.w - 4, r.h - 4, 20);
          fgCtx.clip();

          const ringR = FORMA.lerp(Math.min(17, r.h * 0.22), Math.min(38, r.w * 0.25), tallAmt);
          const ringCx = FORMA.lerp(r.x + pad + ringR + 2, r.x + r.w * 0.5, tallAmt);
          const ringCy = FORMA.lerp(r.y + r.h * 0.5, r.y + r.h * 0.42, tallAmt);
          const lw = FORMA.lerp(4.4, 6.8, tallAmt);

          // Ring track
          fgCtx.strokeStyle = 'rgba(52, 199, 89, 0.18)';
          fgCtx.lineWidth = lw;
          fgCtx.beginPath();
          fgCtx.arc(ringCx, ringCy, ringR, 0, Math.PI * 2);
          fgCtx.stroke();

          // 94% green arc
          fgCtx.strokeStyle = '#34c759';
          fgCtx.lineWidth = lw;
          fgCtx.lineCap = 'round';
          fgCtx.beginPath();
          fgCtx.arc(ringCx, ringCy, ringR, -Math.PI * 0.5, -Math.PI * 0.5 + Math.PI * 2 * 0.94);
          fgCtx.stroke();

          // Compact side text "94%"
          if (tallAmt < 0.75) {
            fgCtx.save();
            fgCtx.globalAlpha = FORMA.clamp(1 - tallAmt * 1.6, 0, 1);
            fgCtx.font = '700 ' + Math.max(14, Math.min(17, r.h * 0.20)) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
            fgCtx.fillStyle = ink;
            fgCtx.textAlign = 'left';
            fgCtx.textBaseline = 'middle';
            fgCtx.fillText('94%', ringCx + ringR + 10, ringCy + 0.5);
            fgCtx.restore();
          }

          // Hero centered "94%" inside ring + 4 horizontal green segments below
          if (tallAmt > 0.25) {
            fgCtx.save();
            fgCtx.globalAlpha = FORMA.clamp((tallAmt - 0.25) / 0.75, 0, 1);
            fgCtx.font = '700 ' + Math.max(15, ringR * 0.50) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
            fgCtx.fillStyle = ink;
            fgCtx.textAlign = 'center';
            fgCtx.textBaseline = 'middle';
            fgCtx.fillText('94%', ringCx, ringCy + 0.5);

            const segW = (r.w - pad * 2 - 18) / 4;
            const segH = 7.2;
            const segY = r.y + r.h - pad - segH - 4;
            for (let s = 0; s < 4; s++) {
              fgCtx.fillStyle = s < 3 ? '#34c759' : 'rgba(52, 199, 89, 0.24)';
              fgCtx.beginPath();
              fgCtx.roundRect(r.x + pad + s * (segW + 6), segY, segW, segH, segH * 0.5);
              fgCtx.fill();
            }
            fgCtx.restore();
          }
          fgCtx.restore();
        }

        // --- Tile 2: Time / Schedule (compact purple dot + 12:40 vs wide hero bottom with magenta progress bar) ---
        {
          const r = rects[2];
          const wideAmt = FORMA.clamp((r.w - box.totalW * 0.62) / (box.totalW * 0.30), 0, 1);
          const pad = Math.max(13, Math.min(18, r.h * 0.17));

          fgCtx.save();
          fgCtx.beginPath();
          fgCtx.roundRect(r.x + 2, r.y + 2, r.w - 4, r.h - 4, 20);
          fgCtx.clip();

          const dotR = FORMA.lerp(4.0, 4.4, wideAmt);
          const dotX = r.x + pad + dotR;
          const dotY = FORMA.lerp(r.y + pad + dotR + 2, r.y + pad + 11, wideAmt);

          const pG = fgCtx.createRadialGradient(dotX - 1, dotY - 1, 0.5, dotX, dotY, dotR);
          pG.addColorStop(0, '#e879f9');
          pG.addColorStop(1, '#a855f7');
          fgCtx.fillStyle = pG;
          fgCtx.beginPath();
          fgCtx.arc(dotX, dotY, dotR, 0, Math.PI * 2);
          fgCtx.fill();

          const tmFs = FORMA.lerp(15.5, 20, wideAmt);
          fgCtx.font = '700 ' + tmFs + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
          fgCtx.fillStyle = ink;
          fgCtx.textAlign = 'left';
          fgCtx.textBaseline = 'middle';
          const textX = FORMA.lerp(r.x + pad, dotX + dotR + 8, wideAmt);
          const textY = FORMA.lerp(dotY + dotR + 14, dotY + 0.5, wideAmt);
          fgCtx.fillText('12:40', textX, textY);

          // Wide hero magenta-to-lavender progress bar underneath
          if (wideAmt > 0.08) {
            fgCtx.save();
            fgCtx.globalAlpha = wideAmt;
            const barW = r.w - pad * 2;
            const barH = 6.2;
            const barX = r.x + pad;
            const barY = r.y + r.h - pad - barH - 2;
            fgCtx.fillStyle = dark ? 'rgba(217, 70, 239, 0.22)' : 'rgba(217, 70, 239, 0.16)';
            fgCtx.beginPath();
            fgCtx.roundRect(barX, barY, barW, barH, barH * 0.5);
            fgCtx.fill();

            const barGrad = fgCtx.createLinearGradient(barX, 0, barX + barW * 0.56, 0);
            barGrad.addColorStop(0, '#ec4899');
            barGrad.addColorStop(1, '#a855f7');
            fgCtx.fillStyle = barGrad;
            fgCtx.beginPath();
            fgCtx.roundRect(barX, barY, barW * 0.54, barH, barH * 0.5);
            fgCtx.fill();
            fgCtx.restore();
          }
          fgCtx.restore();
        }

        // --- Bottom 3-icon Layout Switcher Pill ---
        const dockLeft = box.cx - box.dockW * 0.5;
        const segW = box.dockW / 3;
        for (let i = 0; i < 3; i++) {
          const icx = dockLeft + (i + 0.5) * segW;
          const icy = box.dockCy;
          const isAct = i === currentLayout;
          if (isAct) {
            fgCtx.fillStyle = dark ? 'rgba(255,255,255,0.14)' : 'rgba(15,23,42,0.07)';
            fgCtx.beginPath();
            fgCtx.roundRect(icx - segW * 0.42, icy - box.dockH * 0.36, segW * 0.84, box.dockH * 0.72, box.dockH * 0.36);
            fgCtx.fill();
          }
          fgCtx.fillStyle = isAct
            ? (dark ? '#f8fafc' : '#1f2937')
            : (dark ? 'rgba(255,255,255,0.28)' : '#cbd5e1');

          const iw = 12, ih = 9;
          const ix = icx - iw * 0.5;
          const iy = icy - ih * 0.5;
          if (i === 0) {
            fgCtx.beginPath();
            fgCtx.roundRect(ix, iy, 5.2, ih, 1.3);
            fgCtx.roundRect(ix + 6.8, iy, 5.2, 3.8, 1.1);
            fgCtx.roundRect(ix + 6.8, iy + 5.2, 5.2, 3.8, 1.1);
            fgCtx.fill();
          } else if (i === 1) {
            fgCtx.beginPath();
            fgCtx.roundRect(ix, iy, 5.2, 3.8, 1.1);
            fgCtx.roundRect(ix, iy + 5.2, 5.2, 3.8, 1.1);
            fgCtx.roundRect(ix + 6.8, iy, 5.2, ih, 1.3);
            fgCtx.fill();
          } else {
            fgCtx.beginPath();
            fgCtx.roundRect(ix, iy, 5.2, 3.8, 1.1);
            fgCtx.roundRect(ix + 6.8, iy, 5.2, 3.8, 1.1);
            fgCtx.roundRect(ix, iy + 5.2, iw, 3.8, 1.2);
            fgCtx.fill();
          }
        }

        fgCtx.restore();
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
    usesWebGL: true,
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
      engineeringZh: ['WebGL2 四槽 SDF 旋转彩色宝石液态玻璃卡栈渲染', '两阶段抛物线滑出—插底物理回流引擎', '支持鼠标拖拽切卡、单击切卡与悬停指针高光'],
      engineeringEn: ['4-slot WebGL2 rotated SDF gemstone Liquid Glass card stack', 'Two-phase slide-out and tuck-behind cyclic spring animation', 'Pointer drag-to-throw, click-to-cycle, and reactive specular sheen'],
    },
    html: `<div class="gl-wrap"><canvas class="gl-canvas" id="gl"></canvas><canvas class="fg-canvas" id="fg"></canvas></div>`,
    css: `
      #stage { background: #ffffff; }
      [data-theme="dark"] #stage { background: #050508; }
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
      const surface = new FORMA.LiquidGlassSurface(canvas, { fullStageInteractive: true });
      const idle = FORMA.createIdleController(stage, 2400);

      const wallpapers = [
        { title: 'Aurora',   tint: '#349eff', c0: '#1c84ff', c1: '#64c6ff', c2: '#b8eeff' },
        { title: 'Meadow',   tint: '#38d975', c0: '#27cf68', c1: '#6ce69c', c2: '#baf7d0' },
        { title: 'Sunset',   tint: '#ff6d7a', c0: '#ff3864', c1: '#ff8a7e', c2: '#ffe5a3' },
        { title: 'Lavender', tint: '#8470ff', c0: '#7660ff', c1: '#ad9aff', c2: '#e1d7ff' },
      ];

      // Start with Meadow fanning gracefully over Aurora, then tucking behind Aurora for crisp Apple stack choreography
      let order = [1, 0, 2, 3];
      const cards = wallpapers.map((wp, i) => ({
        id: i,
        wp,
        x: new FORMA.Spring(0, { stiffness: 175, damping: 21 }),
        y: new FORMA.Spring(0, { stiffness: 175, damping: 21 }),
        rot: new FORMA.Spring(0, { stiffness: 175, damping: 20 }),
        scale: new FORMA.Spring(1, { stiffness: 200, damping: 23 }),
      }));

      let dims = surface.resize();
      let dragging = false;
      let startX = 0, startY = 0, dragX = 0, dragY = 0;
      let pointerX = 0, pointerY = 0, pointerActive = 0;

      // Two-phase slide-out & tuck-behind deck state machine
      let animCardIdx = 1;
      let animDir = 1;
      let animTimer = 0.0;
      let animSwapped = false;
      let nextAutoTime = 2.05;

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
        const cardW = Math.min(w * 0.355, h * 0.56, 232);
        const cardH = cardW * 0.65;
        const cx = w * 0.5;
        const cy = h * 0.49;
        return { cardW, cardH, cx, cy, r: 22 };
      }

      function syncTargets(snapNow) {
        const spread = Number(FORMA.params.stackSpread ?? 4);
        order.forEach((cardIdx, depth) => {
          const c = cards[cardIdx];
          if (cardIdx === animCardIdx && !animSwapped) return;
          const ty = depth * (spread * 1.25);
          const sc = 1 - depth * 0.020;
          if (snapNow) {
            c.x.snap(0); c.y.snap(ty); c.rot.snap(0); c.scale.snap(sc);
          } else {
            c.x.set(0); c.y.set(ty); c.rot.set(0); c.scale.set(sc);
          }
        });
      }

      function triggerThrow(dir) {
        if (animCardIdx !== -1) return;
        const lay = getLayout(dims.width, dims.height);
        const topIdx = order[0];
        animCardIdx = topIdx;
        animDir = dir >= 0 ? 1 : -1;
        animTimer = 0;
        animSwapped = false;

        const c = cards[topIdx];
        c.x.set(animDir * lay.cardW * 0.68);
        c.y.set(-6);
        c.rot.set(animDir * 0.12);
        c.scale.set(0.97);
      }

      // Opening fan: Meadow glides out right over Aurora, then tucks behind to reveal Aurora front-and-center
      syncTargets(true);
      cards[1].x.snap(48);
      cards[1].y.snap(-4);
      cards[1].rot.snap(0.06);
      cards[1].x.set(148);
      cards[1].y.set(-8);
      cards[1].rot.set(0.125);

      canvas.addEventListener('pointerdown', (e) => {
        dragging = true;
        animCardIdx = -1;
        startX = e.clientX;
        startY = e.clientY;
        dragX = 0;
        dragY = 0;
        canvas.classList.add('dragging');
        canvas.setPointerCapture(e.pointerId);
        idle.markInput();
      });

      canvas.addEventListener('pointermove', (e) => {
        const rect = canvas.getBoundingClientRect();
        pointerX = e.clientX - rect.left;
        pointerY = e.clientY - rect.top;
        pointerActive = 1;

        if (!dragging) return;
        idle.markInput();
        dragX = e.clientX - startX;
        dragY = (e.clientY - startY) * 0.24;
        const top = cards[order[0]];
        top.x.set(dragX);
        top.y.set(dragY);
        top.rot.set(FORMA.clamp(dragX * 0.0012, -0.22, 0.22));
      });

      function releaseCard() {
        if (!dragging) return;
        dragging = false;
        canvas.classList.remove('dragging');
        if (Math.abs(dragX) > 42) {
          triggerThrow(dragX >= 0 ? 1 : -1);
        } else if (Math.abs(dragX) < 6 && Math.abs(dragY) < 6) {
          triggerThrow(1);
        } else {
          syncTargets(false);
        }
      }
      canvas.addEventListener('pointerup', releaseCard);
      canvas.addEventListener('pointercancel', releaseCard);
      canvas.addEventListener('pointerleave', () => { pointerActive = 0; });

      const ro = new ResizeObserver(() => {
        dims = surface.resize();
        syncFgSize();
      });
      ro.observe(canvas);

      FORMA.onUpdate(() => syncTargets(false));

      FORMA.createLoop(({ dt, elapsed }) => {
        const w = dims.width, h = dims.height, dpr = dims.dpr;
        const lay = getLayout(w, h);
        const dark = FORMA.theme === 'dark';

        if (animCardIdx !== -1) {
          animTimer += dt;
          if (!animSwapped && animTimer >= 0.52) {
            animSwapped = true;
            const idxInOrder = order.indexOf(animCardIdx);
            if (idxInOrder !== -1) {
              order.splice(idxInOrder, 1);
              order.push(animCardIdx);
            }
            syncTargets(false);
          }
          if (animTimer >= 1.10) {
            animCardIdx = -1;
          }
        }

        if (idle.idle) {
          if (elapsed >= nextAutoTime && animCardIdx === -1) {
            nextAutoTime = elapsed + 2.05;
            triggerThrow(1);
          }
        } else {
          nextAutoTime = elapsed + 1.8;
        }

        // Step springs & compute sorted render order (front-to-back for WebGL2 renderLayers: slot 0 = topmost!)
        const states = cards.map((c) => ({
          c,
          x: c.x.step(dt),
          y: c.y.step(dt),
          rot: c.rot.step(dt),
          sc: c.scale.step(dt),
        }));

        const renderOrder = order.slice();
        if (animCardIdx !== -1 && !animSwapped) {
          const i = renderOrder.indexOf(animCardIdx);
          if (i > 0) {
            renderOrder.splice(i, 1);
            renderOrder.unshift(animCardIdx);
          }
        }

        // 1) Pure white gallery stage
        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050508' : '#ffffff';
          ctx.fillRect(0, 0, bw, bh);
        });

        // 2) Multi-slot WebGL2 Rotated SDF Gemstone Liquid Glass Stack (slot 0 = frontmost card)
        const tiltAmt = Number(FORMA.params.tiltAmount ?? 10) / 10;
        const sheenWave = Math.sin(elapsed * 1.1) * lay.cardW * 0.42;
        const slots = renderOrder.map((cardIdx, depth) => {
          const st = states[cardIdx];
          const wp = st.c.wp;
          return {
            x: lay.cx + st.x,
            y: lay.cy + st.y,
            w: lay.cardW * st.sc,
            h: lay.cardH * st.sc,
            r: lay.r * st.sc,
            rot: st.rot * tiltAmt,
            refract: 16.0,
            dispersion: 0.16,
            frost: 0.8,
            bevel: 18.0,
            tintColor: wp.tint,
            tintMix: 0.94,
            tintAlpha: 0.78,
            rimOutline: 0.24,
            shadowScale: depth === 0 ? 1.05 : (0.62 - depth * 0.10),
            glowColor: wp.tint,
            glowStrength: depth === 0 ? 0.24 : 0.08,
            sheenOffset: sheenWave,
            sheenAlpha: depth === 0 ? 0.55 : 0.22,
            lightX: pointerX,
            lightY: pointerY,
            lightR: lay.cardW * 0.55,
            lightAlpha: depth === 0 ? pointerActive * 0.45 : 0,
          };
        });

        surface.renderLayers(slots, {
          dark,
          shadowMul: 1.08,
          shadowX: 0,
          shadowY: 11,
        });

        // 3) Crisp Foreground Overlay (drawn back-to-front): rich multi-stop wallpaper gloss + specular rim + frosted pill label
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        for (let d = renderOrder.length - 1; d >= 0; d--) {
          const cardIdx = renderOrder[d];
          const st = states[cardIdx];
          const wp = st.c.wp;
          const cw = lay.cardW * st.sc;
          const ch = lay.cardH * st.sc;
          const cr = lay.r * st.sc;

          fgCtx.save();
          fgCtx.translate(lay.cx + st.x, lay.cy + st.y);
          fgCtx.rotate(st.rot * tiltAmt);

          // Clip strictly inside the card body leaving a crisp 2.5px outer WebGL2 glass specular bevel
          fgCtx.beginPath();
          fgCtx.roundRect(-cw * 0.5 + 2.2, -ch * 0.5 + 2.2, cw - 4.4, ch - 4.4, Math.max(4, cr - 2.2));
          fgCtx.clip();

          // Luminous diagonal Apple wallpaper gradient (crisp opaque core so overlapping cards never ghost through!)
          const g = fgCtx.createLinearGradient(-cw * 0.5, -ch * 0.5, cw * 0.5, ch * 0.5);
          g.addColorStop(0.00, wp.c0);
          g.addColorStop(0.52, wp.c1);
          g.addColorStop(1.00, wp.c2);
          fgCtx.globalAlpha = 0.96;
          fgCtx.fillStyle = g;
          fgCtx.fillRect(-cw * 0.5, -ch * 0.5, cw, ch);

          // Sculpted upper-right bright specular dome sheen
          fgCtx.globalAlpha = 1;
          const dome = fgCtx.createRadialGradient(cw * 0.16, -ch * 0.12, 4, cw * 0.16, -ch * 0.12, cw * 0.65);
          dome.addColorStop(0, 'rgba(255,255,255,0.44)');
          dome.addColorStop(0.55, 'rgba(255,255,255,0.10)');
          dome.addColorStop(1, 'rgba(255,255,255,0)');
          fgCtx.fillStyle = dome;
          fgCtx.fillRect(-cw * 0.5, -ch * 0.5, cw, ch);

          // Crisp frosted glass label pill in bottom-left ("Aurora", "Meadow", "Sunset", "Lavender")
          const pad = Math.max(10, cw * 0.056);
          const pf = Math.max(9.5, Math.min(11.5, cw * 0.049));
          fgCtx.font = '600 ' + pf + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          const tw = fgCtx.measureText(wp.title).width;
          const pillW = tw + 20;
          const pillH = Math.max(20, ch * 0.155);
          const px = -cw * 0.5 + pad;
          const py = ch * 0.5 - pad - pillH;

          fgCtx.fillStyle = 'rgba(255,255,255,0.28)';
          fgCtx.beginPath();
          fgCtx.roundRect(px, py, pillW, pillH, pillH * 0.5);
          fgCtx.fill();

          fgCtx.strokeStyle = 'rgba(255,255,255,0.72)';
          fgCtx.lineWidth = 1.0;
          fgCtx.stroke();

          fgCtx.fillStyle = '#ffffff';
          fgCtx.textAlign = 'center';
          fgCtx.textBaseline = 'middle';
          fgCtx.fillText(wp.title, px + pillW * 0.5, py + pillH * 0.5 + 0.5);

          // Inner glass specular rim highlight
          fgCtx.strokeStyle = 'rgba(255,255,255,0.86)';
          fgCtx.lineWidth = 1.6;
          fgCtx.beginPath();
          fgCtx.roundRect(-cw * 0.5 + 2.2, -ch * 0.5 + 2.2, cw - 4.4, ch - 4.4, Math.max(4, cr - 2));
          fgCtx.stroke();

          fgCtx.restore();
        }

        fgCtx.restore();
      });
    `,
  },
];
