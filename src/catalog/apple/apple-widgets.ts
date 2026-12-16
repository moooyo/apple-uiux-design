import type { ComponentItem } from '../../engine/types';

export const APPLE_WIDGETS: ComponentItem[] = [
  // 37. apple-glass-uv-index
  {
    slug: 'apple-glass-uv-index',
    section: 'apple',
    group: 'apple-widgets',
    titleZh: '苹果天气液态玻璃紫外线全光谱仪',
    titleEn: 'Weather UV Full-Spectrum Gauge',
    summaryZh: '悬浮液态玻璃紫外线卡片，搭载绿-黄-橙-红-紫全光谱标尺与实时折射 WebGL2 玻璃指示珠。',
    summaryEn: 'Floating crystal glass UV gauge pairing a full-spectrum solar bar with a live WebGL2 refractive indicator bead.',
    tags: ['液态玻璃', '苹果风', 'WebGL2'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '光晕高亮色', labelEn: 'Aura Accent', type: 'color', defaultValue: '#ff8d28' },
      { key: 'refract', labelZh: '折射强度', labelEn: 'Refraction', type: 'range', defaultValue: 0.024, min: 0.01, max: 0.055, step: 0.002 },
      { key: 'dispersion', labelZh: '光谱色散', labelEn: 'Dispersion', type: 'range', defaultValue: 0.004, min: 0.001, max: 0.012, step: 0.001 },
    ],
    designNotes: {
      intentZh: '以画廊级纯白舞台衬托苹果天气液态玻璃紫外线卡，通过反应式日光光晕与凸镜指示珠强化风险感知。',
      intentEn: 'Presents the Apple Weather UV gauge on a pure gallery stage with reactive solar aura and a refractive crystal indicator bead.',
      useCasesZh: ['天气与环境监测组件', '健康防晒提醒卡片', '光谱区间数值滑块'],
      useCasesEn: ['Weather and environmental telemetry cards', 'Sun-safety advisory widgets', 'Spectrum range indicators'],
      engineeringZh: ['5 级紫外线风险动态色晕、文案与右上角分值胶囊联动', '双层 WebGL2 玻璃壳体与滑动指示珠实时折射底部光谱条', '独立 DPR2 前景图层保证太阳图标与排版零畸变'],
      engineeringEn: ['5-tier UV classification driving aura color, copy, and score badge', 'Dual WebGL2 SDF glass card and sliding bead refracting the spectrum bar', 'Crisp DPR2 foreground layer for razor-sharp sun icon and typography'],
    },
    html: `<div class="lg-wrap"><canvas class="gl-canvas" id="gl"></canvas><canvas class="fg-canvas" id="fg"></canvas></div>`,
    css: `
      .lg-wrap { position: relative; width: 100%; height: 100%; overflow: hidden; }
      .gl-canvas, .fg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
      .gl-canvas { cursor: ew-resize; touch-action: none; }
      .fg-canvas { pointer-events: none; }
    `,
    js: `
      const glCanvas = document.getElementById('gl');
      const fgCanvas = document.getElementById('fg');
      const fgCtx = fgCanvas.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(glCanvas);
      const idle = FORMA.createIdleController(stage, 2600);

      const uvSpring = new FORMA.Spring(2.0, { stiffness: 185, damping: 22 });
      const hoverSpring = new FORMA.Spring(0, { stiffness: 200, damping: 24 });
      const dragSpring = new FORMA.Spring(0, { stiffness: 280, damping: 22 });
      let dims = surface.resize();
      let dragging = false;
      let pointerX = 0, pointerY = 0;

      function syncFg() {
        dims = surface.resize();
        fgCanvas.width = Math.max(1, Math.round(dims.width * dims.dpr));
        fgCanvas.height = Math.max(1, Math.round(dims.height * dims.dpr));
      }
      syncFg();

      const ro = new ResizeObserver(syncFg);
      ro.observe(glCanvas);

      function getUvMeta(uv) {
        if (uv < 3) return { level: 'Low', color: '#34c759', badgeText: '#1e9e42', tip: 'No Protection Needed' };
        if (uv < 6) return { level: 'Moderate', color: '#eab308', badgeText: '#b47b00', tip: 'Seek Shade at Midday' };
        if (uv < 8) return { level: 'High', color: '#f59e0b', badgeText: '#d97706', tip: 'Use Sun Protection' };
        if (uv < 10.5) return { level: 'Very High', color: '#ef4444', badgeText: '#dc2626', tip: 'Extra Protection Required' };
        return { level: 'Extreme', color: '#a855f7', badgeText: '#9333ea', tip: 'Avoid Direct Sunlight' };
      }

      function getGeom(w, h) {
        const s = Math.min(w / 640, h / 400);
        const cw = 382 * s;
        const ch = 166 * s;
        const cx = w * 0.5;
        const cy = h * 0.5;
        const left = cx - cw * 0.5;
        const top = cy - ch * 0.5;
        const padX = 28 * s;
        const barX = left + padX;
        const barW = cw - padX * 2;
        const barY = top + 114 * s;
        return { s, cw, ch, cx, cy, left, top, padX, barX, barW, barY, cr: 30 * s };
      }

      function hexRgb(hex) {
        const c = String(hex || '#ff8d28').replace('#', '');
        const n = parseInt(c, 16) || 0xff8d28;
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      const specStops = [
        [0.0, '#34c759'],
        [0.24, '#e5d419'],
        [0.50, '#ff8d28'],
        [0.75, '#ff383c'],
        [1.0, '#cb30e0'],
      ];

      function sampleSpectrum(norm) {
        const t = FORMA.clamp(norm, 0, 1);
        for (let i = 0; i < specStops.length - 1; i++) {
          const [t0, c0] = specStops[i];
          const [t1, c1] = specStops[i + 1];
          if (t >= t0 && t <= t1) {
            const f = (t - t0) / Math.max(1e-5, t1 - t0);
            const a = hexRgb(c0), b = hexRgb(c1);
            return '#' + [0, 1, 2].map((k) => Math.round(FORMA.lerp(a[k], b[k], f)).toString(16).padStart(2, '0')).join('');
          }
        }
        return '#cb30e0';
      }

      function setFromClientX(clientX) {
        const rect = glCanvas.getBoundingClientRect();
        const g = getGeom(dims.width, dims.height);
        const norm = FORMA.clamp((clientX - rect.left - g.barX) / g.barW, 0, 1);
        uvSpring.set(norm * 11);
      }

      glCanvas.addEventListener('pointerdown', (e) => {
        dragging = true;
        dragSpring.set(1);
        glCanvas.setPointerCapture(e.pointerId);
        idle.markInput();
        setFromClientX(e.clientX);
      });
      glCanvas.addEventListener('pointermove', (e) => {
        const rect = glCanvas.getBoundingClientRect();
        pointerX = e.clientX - rect.left;
        pointerY = e.clientY - rect.top;
        hoverSpring.set(1);
        if (!dragging) return;
        idle.markInput();
        setFromClientX(e.clientX);
      });
      glCanvas.addEventListener('pointerleave', () => {
        if (!dragging) hoverSpring.set(0);
      });
      function endDrag() {
        dragging = false;
        dragSpring.set(0);
      }
      glCanvas.addEventListener('pointerup', endDrag);
      glCanvas.addEventListener('pointercancel', endDrag);

      function drawSpectrumBar(ctx, g) {
        const bh = 11 * g.s;
        const grad = ctx.createLinearGradient(g.barX, 0, g.barX + g.barW, 0);
        grad.addColorStop(0.0, '#34c759');
        grad.addColorStop(0.24, '#e5d419');
        grad.addColorStop(0.50, '#ff8d28');
        grad.addColorStop(0.75, '#ff383c');
        grad.addColorStop(1.0, '#cb30e0');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.roundRect(g.barX, g.barY - bh * 0.5, g.barW, bh, bh * 0.5);
        ctx.fill();
      }

      const idleStops = [2, 6, 9, 4];

      FORMA.createLoop(({ dt, elapsed }) => {
        const w = dims.width, h = dims.height;
        const g = getGeom(w, h);
        const dark = FORMA.theme === 'dark';
        const stageBg = dark ? '#090b10' : '#ffffff';
        if (document.body.style.backgroundColor !== stageBg) {
          document.body.style.backgroundColor = stageBg;
        }

        if (idle.idle) {
          if (elapsed < 1.45) {
            uvSpring.set(2.0);
          } else {
            const tIdle = elapsed - 1.45;
            const cyc = (tIdle / 2.2) % idleStops.length;
            const idx = (Math.floor(cyc) + 1) % idleStops.length;
            uvSpring.set(idleStops[idx]);
          }
        }

        const uv = FORMA.clamp(uvSpring.step(dt), 0, 11);
        const hAmt = hoverSpring.step(dt);
        const dAmt = dragSpring.step(dt);
        const uvInt = Math.round(uv);
        const norm = uv / 11;
        const meta = getUvMeta(uvInt);
        const beadColor = sampleSpectrum(norm);
        const beadX = g.barX + norm * g.barW;
        const beadR = (19.5 + dAmt * 2.2) * g.s;
        const refractBase = Number(FORMA.params.refract ?? 0.024) / 0.024;
        const dispBase = Number(FORMA.params.dispersion ?? 0.004) / 0.004;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = stageBg;
          ctx.fillRect(0, 0, bw, bh);

          // Tight localized luminous aura behind the bead
          const aura = ctx.createRadialGradient(beadX, g.barY, 10 * g.s, beadX, g.barY, g.cw * 0.42);
          aura.addColorStop(0, beadColor + (dark ? '26' : '16'));
          aura.addColorStop(0.55, beadColor + (dark ? '0c' : '06'));
          aura.addColorStop(1, beadColor + '00');
          ctx.fillStyle = aura;
          ctx.fillRect(0, 0, bw, bh);

          // Bake spectrum bar so both card bevel and crystal bead physically refract it
          drawSpectrumBar(ctx, g);
        });

        surface.renderLayers([
          {
            x: beadX, y: g.barY, r: beadR, circle: true,
            refract: 22 * g.s * refractBase,
            dispersion: 0.24 * dispBase,
            frost: 0.0,
            bevel: 13 * g.s,
            tintAlpha: 0.22,
            tintColor: beadColor,
            tintMix: 0.62,
            rimOutline: 0.30,
            shadowScale: 0.62,
            convexMag: 0.34,
            glowColor: beadColor,
            glowStrength: dark ? 0.46 : 0.34,
          },
          {
            x: g.cx, y: g.cy, w: g.cw, h: g.ch, r: g.cr,
            refract: 16 * g.s * refractBase,
            dispersion: 0.12 * dispBase,
            frost: 2.2,
            bevel: 20 * g.s,
            tintAlpha: dark ? 0.22 : 0.84,
            rimOutline: 0.28,
            shadowScale: 1.02,
            glowColor: beadColor,
            glowStrength: dark ? 0.36 : 0.20,
            lightX: pointerX || g.cx,
            lightY: pointerY || g.cy,
            lightR: 120 * g.s,
            lightAlpha: hAmt * 0.65,
          },
        ], { dark, shadowMul: 1.0, shadowY: 11 * g.s });

        const ctx = fgCtx;
        ctx.save();
        ctx.setTransform(dims.dpr, 0, 0, dims.dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);

        // Sun icon inside soft circular tint badge
        const sunX = g.barX + 18 * g.s;
        const sunY = g.top + 48 * g.s;
        ctx.fillStyle = meta.color + (dark ? '2c' : '1a');
        ctx.beginPath();
        ctx.arc(sunX, sunY, 17.5 * g.s, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = meta.color;
        ctx.strokeStyle = meta.color;
        ctx.lineWidth = 1.9 * g.s;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(sunX, sunY, 5.2 * g.s, 0, Math.PI * 2);
        ctx.fill();
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * Math.PI * 2 + elapsed * 0.22;
          ctx.beginPath();
          ctx.moveTo(sunX + Math.cos(a) * 8.0 * g.s, sunY + Math.sin(a) * 8.0 * g.s);
          ctx.lineTo(sunX + Math.cos(a) * 11.2 * g.s, sunY + Math.sin(a) * 11.2 * g.s);
          ctx.stroke();
        }

        // Title: "UV 2  Low" + subtitle (no middot, matching Apple Weather gallery style)
        const tx = sunX + 28 * g.s;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = dark ? '#f8fafc' : '#0f172a';
        ctx.font = '700 ' + (23.5 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
        const uvStr = 'UV ' + uvInt;
        ctx.fillText(uvStr, tx, g.top + 40 * g.s);
        const uvW = ctx.measureText(uvStr).width;

        ctx.fillStyle = meta.color;
        ctx.font = '700 ' + (18.5 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
        ctx.fillText(meta.level, tx + uvW + 9 * g.s, g.top + 41 * g.s);

        ctx.fillStyle = dark ? 'rgba(226,232,240,0.68)' : '#64748b';
        ctx.font = '500 ' + (11.8 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        ctx.fillText(meta.tip, tx, g.top + 61 * g.s);

        // Top-right score pill "2 / 11"
        const pillText = uvInt + ' / 11';
        ctx.font = '700 ' + (11.5 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        const pillW = Math.max(52 * g.s, ctx.measureText(pillText).width + 18 * g.s);
        const pillH = 23 * g.s;
        const pillX = g.barX + g.barW - pillW;
        const pillY = g.top + 30 * g.s;
        ctx.fillStyle = meta.color + (dark ? '2c' : '1a');
        ctx.beginPath();
        ctx.roundRect(pillX, pillY, pillW, pillH, pillH * 0.5);
        ctx.fill();

        ctx.textAlign = 'center';
        ctx.fillStyle = dark ? meta.color : meta.badgeText;
        ctx.fillText(pillText, pillX + pillW * 0.5, pillY + pillH * 0.53);

        // Draw crisp foreground spectrum bar ONLY outside the WebGL2 glass bead so the bead stays optically refractive
        ctx.save();
        ctx.beginPath();
        ctx.rect(g.left, g.top, g.cw, g.ch);
        ctx.arc(beadX, g.barY, beadR - 0.5 * g.s, 0, Math.PI * 2, true);
        ctx.clip('evenodd');
        drawSpectrumBar(ctx, g);
        ctx.restore();

        // Delicate specular crescent & optional drag chevrons on the crystal bead
        const spec = ctx.createLinearGradient(beadX, g.barY - beadR, beadX, g.barY);
        spec.addColorStop(0, 'rgba(255,255,255,0.72)');
        spec.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = spec;
        ctx.beginPath();
        ctx.ellipse(beadX, g.barY - beadR * 0.42, beadR * 0.52, beadR * 0.22, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = 'rgba(255,255,255,0.88)';
        ctx.lineWidth = 1.6 * g.s;
        ctx.beginPath();
        ctx.arc(beadX, g.barY, beadR - 0.9 * g.s, 0, Math.PI * 2);
        ctx.stroke();

        if (dAmt > 0.05) {
          ctx.save();
          ctx.globalAlpha = dAmt * 0.85;
          ctx.strokeStyle = dark ? '#ffffff' : '#1e293b';
          ctx.lineWidth = 1.8 * g.s;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          // Left chevron
          ctx.beginPath();
          ctx.moveTo(beadX - 4.5 * g.s, g.barY - 3.6 * g.s);
          ctx.lineTo(beadX - 8.2 * g.s, g.barY);
          ctx.lineTo(beadX - 4.5 * g.s, g.barY + 3.6 * g.s);
          // Right chevron
          ctx.moveTo(beadX + 4.5 * g.s, g.barY - 3.6 * g.s);
          ctx.lineTo(beadX + 8.2 * g.s, g.barY);
          ctx.lineTo(beadX + 4.5 * g.s, g.barY + 3.6 * g.s);
          ctx.stroke();
          ctx.restore();
        }

        // Scale labels: 0, 3, 6, 9, 11
        const ticks = [0, 3, 6, 9, 11];
        const tickY = g.barY + 26 * g.s;
        ctx.textAlign = 'center';
        for (let i = 0; i < ticks.length; i++) {
          const tv = ticks[i];
          const txPos = g.barX + (tv / 11) * g.barW;
          const isNear = Math.abs(uv - tv) < 1.25;
          ctx.fillStyle = isNear ? (dark ? '#f8fafc' : '#0f172a') : (dark ? 'rgba(226,232,240,0.42)' : '#94a3b8');
          ctx.font = (isNear ? '700 ' : '500 ') + (10.5 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
          ctx.fillText(String(tv), txPos, tickY);
        }

        ctx.restore();
      });
    `,
  },

  // 38. apple-glass-altitude-gauge
  {
    slug: 'apple-glass-altitude-gauge',
    section: 'apple',
    group: 'apple-widgets',
    titleZh: '苹果液态玻璃海拔高度计卡片',
    titleEn: 'Altitude Gauge Card',
    summaryZh: '悬浮液态玻璃地形海拔剖面卡，配备实时爬升坡度读数、双层冰蓝山脊曲线与沿山脊游走的玻璃气泡标签。',
    summaryEn: 'Floating crystal glass elevation profile card with live grade telemetry, layered alpine ridge curves, and a gliding glass readout pill.',
    tags: ['液态玻璃', '苹果风', 'WebGL2'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '山脊主色', labelEn: 'Ridge Accent', type: 'color', defaultValue: '#3b82f6' },
      { key: 'refract', labelZh: '折射强度', labelEn: 'Refraction', type: 'range', defaultValue: 0.022, min: 0.01, max: 0.055, step: 0.002 },
      { key: 'dispersion', labelZh: '色散强度', labelEn: 'Dispersion', type: 'range', defaultValue: 0.003, min: 0.001, max: 0.012, step: 0.001 },
    ],
    designNotes: {
      intentZh: '将户外徒步海拔剖面曲线融入纯白画廊液态玻璃卡，用浮动玻璃气泡实时呈现海拔、累计爬升与坡度。',
      intentEn: 'Integrates an alpine elevation spline into a gallery-grade crystal card with a floating glass callout pill tracking elevation, gain, and slope grade.',
      useCasesZh: ['户外登山与骑行仪表盘', '运动轨迹海拔详情卡', '交互式曲线数据探针'],
      useCasesEn: ['Outdoor hiking and cycling gauges', 'Workout elevation summary cards', 'Interactive profile scrubbers'],
      engineeringZh: ['连续样条山脊剖面与一阶导数实时换算坡度角', '双 WebGL2 玻璃原语：主卡片 + 随曲线悬浮的读数胶囊', '支持横向指针拖拽与平滑自动巡航演示'],
      engineeringEn: ['Continuous spline terrain profile with live derivative slope calculation', 'Dual WebGL2 SDF primitives for main card and tracking callout pill', 'Pointer scrubbing with autonomous alpine ridge cruise'],
    },
    html: `<div class="lg-wrap"><canvas class="gl-canvas" id="gl"></canvas><canvas class="fg-canvas" id="fg"></canvas></div>`,
    css: `
      .lg-wrap { position: relative; width: 100%; height: 100%; overflow: hidden; }
      .gl-canvas, .fg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
      .gl-canvas { cursor: ew-resize; touch-action: none; }
      .fg-canvas { pointer-events: none; }
    `,
    js: `
      const glCanvas = document.getElementById('gl');
      const fgCanvas = document.getElementById('fg');
      const fgCtx = fgCanvas.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(glCanvas);
      const idle = FORMA.createIdleController(stage, 2600);

      const scrubSpring = new FORMA.Spring(0.22, { stiffness: 165, damping: 22 });
      const hoverSpring = new FORMA.Spring(0, { stiffness: 200, damping: 24 });
      let dims = surface.resize();
      let dragging = false;
      let pointerX = 0, pointerY = 0;

      function syncFg() {
        dims = surface.resize();
        fgCanvas.width = Math.max(1, Math.round(dims.width * dims.dpr));
        fgCanvas.height = Math.max(1, Math.round(dims.height * dims.dpr));
      }
      syncFg();

      const ro = new ResizeObserver(syncFg);
      ro.observe(glCanvas);

      // Alpine elevation profile (meters, matching gallery alpine silhouette: 1,746m at t=0.22 with -3.1° grade)
      const ridge = [1776, 1764, 1744, 1784, 1858, 1986, 2024, 1868, 1712];
      const backRidge = [1845, 1925, 2015, 1975, 2065, 2120, 2025, 1915, 1825];

      function catmull(arr, t) {
        const s = FORMA.clamp(t, 0, 1) * (arr.length - 1);
        const i = Math.min(arr.length - 2, Math.floor(s));
        const f = s - i;
        const p0 = arr[Math.max(0, i - 1)];
        const p1 = arr[i];
        const p2 = arr[i + 1];
        const p3 = arr[Math.min(arr.length - 1, i + 2)];
        const f2 = f * f, f3 = f2 * f;
        return 0.5 * (2 * p1 + (-p0 + p2) * f + (2 * p0 - 5 * p1 + 4 * p2 - p3) * f2 + (-p0 + 3 * p1 - 3 * p2 + p3) * f3);
      }

      function getGeom(w, h) {
        const s = Math.min(w / 640, h / 400);
        const cw = 376 * s;
        const ch = 224 * s;
        const cx = w * 0.5;
        const cy = h * 0.5;
        const left = cx - cw * 0.5;
        const top = cy - ch * 0.5;
        const plotL = left + 2 * s;
        const plotR = left + cw - 54 * s;
        const plotT = top + 48 * s;
        const plotB = top + ch - 12 * s;
        return { s, cw, ch, cx, cy, left, top, cr: 28 * s, plotL, plotR, plotW: plotR - plotL, plotT, plotB };
      }

      function altToY(m, g) {
        const norm = (m - 1520) / 760;
        return FORMA.lerp(g.plotB, g.plotT, FORMA.clamp(norm, 0, 1));
      }

      function setFromClientX(clientX) {
        const rect = glCanvas.getBoundingClientRect();
        const g = getGeom(dims.width, dims.height);
        const norm = FORMA.clamp((clientX - rect.left - g.plotL) / g.plotW, 0.08, 0.92);
        scrubSpring.set(norm);
      }

      glCanvas.addEventListener('pointerdown', (e) => {
        dragging = true;
        glCanvas.setPointerCapture(e.pointerId);
        idle.markInput();
        setFromClientX(e.clientX);
      });
      glCanvas.addEventListener('pointermove', (e) => {
        const rect = glCanvas.getBoundingClientRect();
        pointerX = e.clientX - rect.left;
        pointerY = e.clientY - rect.top;
        hoverSpring.set(1);
        if (dragging) {
          idle.markInput();
          setFromClientX(e.clientX);
        }
      });
      glCanvas.addEventListener('pointerleave', () => {
        if (!dragging) hoverSpring.set(0);
      });
      glCanvas.addEventListener('pointerup', () => { dragging = false; });
      glCanvas.addEventListener('pointercancel', () => { dragging = false; });

      function drawTerrain(ctx, g, accent, dark) {
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(g.left + 2 * g.s, g.top + 2 * g.s, g.cw - 4 * g.s, g.ch - 4 * g.s, g.cr - 2 * g.s);
        ctx.clip();

        // Distant misty alpine mountain silhouette
        const steps = 72;
        ctx.beginPath();
        ctx.moveTo(g.plotL - 4 * g.s, g.plotB + 16 * g.s);
        for (let i = 0; i <= steps; i++) {
          const u = i / steps;
          ctx.lineTo(g.plotL + u * (g.plotW + 8 * g.s), altToY(catmull(backRidge, u), g));
        }
        ctx.lineTo(g.plotR + 8 * g.s, g.plotB + 16 * g.s);
        ctx.closePath();
        const bgRidgeGrad = ctx.createLinearGradient(0, g.plotT, 0, g.plotB);
        bgRidgeGrad.addColorStop(0, dark ? 'rgba(148,163,184,0.20)' : 'rgba(154,173,204,0.32)');
        bgRidgeGrad.addColorStop(0.7, dark ? 'rgba(148,163,184,0.08)' : 'rgba(186,204,228,0.16)');
        bgRidgeGrad.addColorStop(1, 'rgba(186,204,228,0.02)');
        ctx.fillStyle = bgRidgeGrad;
        ctx.fill();

        // Main alpine ridge fill (ice-blue valley wash)
        ctx.beginPath();
        ctx.moveTo(g.plotL - 4 * g.s, g.plotB + 16 * g.s);
        for (let i = 0; i <= steps; i++) {
          const u = i / steps;
          ctx.lineTo(g.plotL + u * g.plotW, altToY(catmull(ridge, u), g));
        }
        ctx.lineTo(g.plotR, g.plotB + 16 * g.s);
        ctx.closePath();
        const areaGrad = ctx.createLinearGradient(0, g.plotT + 18 * g.s, 0, g.plotB + 8 * g.s);
        areaGrad.addColorStop(0, dark ? 'rgba(59,130,246,0.44)' : 'rgba(96,165,250,0.46)');
        areaGrad.addColorStop(0.55, dark ? 'rgba(59,130,246,0.18)' : 'rgba(147,197,253,0.28)');
        areaGrad.addColorStop(1, dark ? 'rgba(59,130,246,0.04)' : 'rgba(219,234,254,0.14)');
        ctx.fillStyle = areaGrad;
        ctx.fill();

        // Soft glowing ridge stroke + crisp core line
        ctx.save();
        ctx.beginPath();
        for (let i = 0; i <= steps; i++) {
          const u = i / steps;
          const x = g.plotL + u * g.plotW;
          const y = altToY(catmull(ridge, u), g);
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.shadowColor = accent + '55';
        ctx.shadowBlur = 7 * g.s;
        ctx.strokeStyle = accent;
        ctx.lineWidth = 2.6 * g.s;
        ctx.lineCap = 'round';
        ctx.stroke();
        ctx.restore();

        ctx.restore();
      }

      const idleStops = [0.22, 0.56, 0.72, 0.34];

      FORMA.createLoop(({ dt, elapsed }) => {
        const w = dims.width, h = dims.height;
        const g = getGeom(w, h);
        const dark = FORMA.theme === 'dark';
        const stageBg = dark ? '#090b10' : '#efeff4';
        if (document.body.style.backgroundColor !== stageBg) {
          document.body.style.backgroundColor = stageBg;
        }
        const accent = String(FORMA.params.accent || '#3b82f6');

        if (idle.idle) {
          if (elapsed < 1.55) {
            scrubSpring.set(0.22);
          } else {
            const tIdle = elapsed - 1.55;
            const cyc = (tIdle / 2.2) % idleStops.length;
            const idx = (Math.floor(cyc) + 1) % idleStops.length;
            scrubSpring.set(idleStops[idx]);
          }
        }

        const t = FORMA.clamp(scrubSpring.step(dt), 0.08, 0.92);
        const hAmt = hoverSpring.step(dt);
        const elev = catmull(ridge, t);
        const elevPrev = catmull(ridge, Math.max(0, t - 0.035));
        const elevNext = catmull(ridge, Math.min(1, t + 0.035));
        const slopeDeg = FORMA.clamp(((elevNext - elevPrev) / 14) * 10, -14, 18);
        const gain = Math.max(0, Math.round(elev - 1718));

        const ptX = g.plotL + t * g.plotW;
        const ptY = altToY(elev, g);

        const pillW = 192 * g.s;
        const pillH = 38 * g.s;
        const pillX = FORMA.clamp(ptX + 8 * g.s, g.left + pillW * 0.5 + 14 * g.s, g.plotR - pillW * 0.5 + 4 * g.s);
        const pillY = Math.max(g.top + 74 * g.s, ptY - 34 * g.s);

        const refractBase = Number(FORMA.params.refract ?? 0.022) / 0.022;
        const dispBase = Number(FORMA.params.dispersion ?? 0.003) / 0.003;
        const auraCol = slopeDeg > 4.5 ? '#f59e0b' : '#60a5fa';

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = stageBg;
          ctx.fillRect(0, 0, bw, bh);
          drawTerrain(ctx, g, accent, dark);
        });

        surface.renderLayers([
          {
            x: pillX, y: pillY, w: pillW, h: pillH, r: pillH * 0.5,
            refract: 18 * g.s * refractBase,
            dispersion: 0.16 * dispBase,
            frost: 1.8,
            bevel: 13 * g.s,
            tintAlpha: dark ? 0.30 : 0.80,
            rimOutline: 0.34,
            shadowScale: 0.78,
            convexMag: 0.12,
          },
          {
            x: g.cx, y: g.cy, w: g.cw, h: g.ch, r: g.cr,
            refract: 16 * g.s * refractBase,
            dispersion: 0.12 * dispBase,
            frost: 2.0,
            bevel: 18 * g.s,
            tintAlpha: dark ? 0.20 : 0.76,
            rimOutline: 0.28,
            shadowScale: 1.0,
            glowColor: auraCol,
            glowStrength: dark ? 0.36 : 0.22,
            lightX: pointerX || g.cx,
            lightY: pointerY || g.cy,
            lightR: 130 * g.s,
            lightAlpha: hAmt * 0.65,
          },
        ], { dark, shadowMul: 1.0, shadowY: 11 * g.s });

        const ctx = fgCtx;
        ctx.save();
        ctx.setTransform(dims.dpr, 0, 0, dims.dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);

        // Crisp foreground terrain clipped outside the floating WebGL2 glass pill so the pill truly refracts the ridge
        ctx.save();
        ctx.beginPath();
        ctx.rect(g.left, g.top, g.cw, g.ch);
        ctx.roundRect(pillX - pillW * 0.5 + 1, pillY - pillH * 0.5 + 1, pillW - 2, pillH - 2, pillH * 0.5);
        ctx.clip('evenodd');
        drawTerrain(ctx, g, accent, dark);
        ctx.restore();

        // Right Y-axis subtle tick marks & labels (2,200m .. 1,600m)
        const levels = [2200, 2000, 1800, 1600];
        ctx.font = '600 ' + (9.5 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        for (let i = 0; i < levels.length; i++) {
          const ly = altToY(levels[i], g);
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.06)' : 'rgba(15,23,42,0.05)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(g.plotL + 10 * g.s, ly);
          ctx.lineTo(g.plotR, ly);
          ctx.stroke();

          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.18)' : 'rgba(15,23,42,0.16)';
          ctx.lineWidth = 1.0 * g.s;
          ctx.beginPath();
          ctx.moveTo(g.plotR, ly);
          ctx.lineTo(g.plotR + 4 * g.s, ly);
          ctx.stroke();

          ctx.fillStyle = dark ? 'rgba(226,232,240,0.58)' : '#64748b';
          ctx.fillText(levels[i].toLocaleString('en-US') + 'm', g.plotR + 7 * g.s, ly);
        }

        // Header: Indigo mountain icon + ELEVATION + ±X.X° GRADE
        const hx = g.left + 20 * g.s;
        const hy = g.top + 26 * g.s;
        ctx.fillStyle = '#6155f5';
        ctx.beginPath();
        ctx.moveTo(hx, hy + 4.5 * g.s);
        ctx.lineTo(hx + 5.2 * g.s, hy - 4.0 * g.s);
        ctx.lineTo(hx + 9.2 * g.s, hy + 1.2 * g.s);
        ctx.lineTo(hx + 12.2 * g.s, hy - 2.4 * g.s);
        ctx.lineTo(hx + 16.4 * g.s, hy + 4.5 * g.s);
        ctx.closePath();
        ctx.fill();

        ctx.textAlign = 'left';
        ctx.fillStyle = dark ? 'rgba(226,232,240,0.74)' : '#475569';
        ctx.font = '700 ' + (10 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        ctx.fillText('ELEVATION', hx + 21 * g.s, hy + 0.5 * g.s);

        ctx.textAlign = 'right';
        ctx.fillStyle = '#f59e0b';
        ctx.font = '700 ' + (10.5 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        const sign = slopeDeg >= 0 ? '+' : '';
        ctx.fillText(sign + slopeDeg.toFixed(1) + '° GRADE', g.left + g.cw - 18 * g.s, hy + 0.5 * g.s);

        // Horizontal dashed orange elevation guide line across plot
        ctx.save();
        ctx.setLineDash([3.5 * g.s, 3.5 * g.s]);
        ctx.strokeStyle = dark ? 'rgba(245,158,11,0.42)' : 'rgba(245,158,11,0.36)';
        ctx.lineWidth = 1.1 * g.s;
        ctx.beginPath();
        ctx.moveTo(g.plotL + 6 * g.s, ptY);
        ctx.lineTo(g.plotR, ptY);
        ctx.stroke();
        ctx.restore();

        // Active glowing amber marker on ridge curve
        const dotHalo = ctx.createRadialGradient(ptX, ptY, 2 * g.s, ptX, ptY, 15 * g.s);
        dotHalo.addColorStop(0, 'rgba(245,158,11,0.45)');
        dotHalo.addColorStop(1, 'rgba(245,158,11,0)');
        ctx.fillStyle = dotHalo;
        ctx.beginPath();
        ctx.arc(ptX, ptY, 15 * g.s, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#f59e0b';
        ctx.beginPath();
        ctx.arc(ptX, ptY, 5.5 * g.s, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2.4 * g.s;
        ctx.stroke();

        // Small orange up-triangle + "1,746 m" + "+28 m Gain" inside the WebGL2 glass callout pill
        const px0 = pillX - pillW * 0.5 + 15 * g.s;
        ctx.fillStyle = '#f59e0b';
        ctx.beginPath();
        ctx.moveTo(px0 + 4.0 * g.s, pillY - 3.6 * g.s);
        ctx.lineTo(px0 + 8.0 * g.s, pillY + 3.6 * g.s);
        ctx.lineTo(px0, pillY + 3.6 * g.s);
        ctx.closePath();
        ctx.fill();

        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = dark ? '#f8fafc' : '#0f172a';
        ctx.font = '700 ' + (13.5 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
        const elevStr = Math.round(elev).toLocaleString('en-US') + ' m';
        ctx.fillText(elevStr, px0 + 13 * g.s, pillY + 0.5 * g.s);
        const ew = ctx.measureText(elevStr).width;

        ctx.fillStyle = '#f59e0b';
        ctx.font = '700 ' + (11.2 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        ctx.fillText('+' + gain + ' m Gain', px0 + 19 * g.s + ew, pillY + 0.5 * g.s);

        ctx.restore();
      });
    `,
  },

  // 39. apple-glass-home-thermostat
  {
    slug: 'apple-glass-home-thermostat',
    section: 'apple',
    group: 'apple-widgets',
    titleZh: '苹果液态玻璃智能温控卡片',
    titleEn: 'Smart Home Thermostat Card',
    summaryZh: '悬浮 HomeKit 液态玻璃温控卡配双侧独立玻璃增减球，随制冷/制热/自动模式在冰蓝与暖琥珀光晕间丝滑流转。',
    summaryEn: 'Floating HomeKit crystal glass thermostat flanked by tactile +/- glass orbs, shifting smoothly between cool sapphire and warm amber aura.',
    tags: ['液态玻璃', '苹果风', 'WebGL2'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '暖色温峰值', labelEn: 'Warm Accent', type: 'color', defaultValue: '#ff8a00' },
      { key: 'refract', labelZh: '折射强度', labelEn: 'Refraction', type: 'range', defaultValue: 0.022, min: 0.01, max: 0.055, step: 0.002 },
      { key: 'dispersion', labelZh: '色散强度', labelEn: 'Dispersion', type: 'range', defaultValue: 0.003, min: 0.001, max: 0.012, step: 0.001 },
    ],
    designNotes: {
      intentZh: '构建极简画廊风苹果智能温控卡，将主卡体、左右双侧实体玻璃加减球与底部三段式模式切换融为一体。',
      intentEn: 'Crafted as a museum-grade HomeKit climate widget combining a central glass tile, flanking +/- glass spheres, and a sliding mode selector.',
      useCasesZh: ['智能家居温控面板', '空调与地暖 App 控件', '车载气候控制卡'],
      useCasesEn: ['Smart home climate dashboards', 'HVAC mobile widgets', 'Automotive climate controls'],
      engineeringZh: ['三原语 WebGL2 SDF 光学渲染（主卡 + 左减球 + 右加球）', 'Cool / Heat / Auto 三态色温光晕与滑块弹簧过渡', '支持点击加减球与底部模式分段按钮实时控温'],
      engineeringEn: ['3-primitive WebGL2 SDF glass stage (main card plus left/right orbs)', 'Spring-damped thermal aura and sliding Cool/Heat/Auto pill', 'Interactive +/- sphere buttons and segmented mode switcher'],
    },
    html: `<div class="lg-wrap"><canvas class="gl-canvas" id="gl"></canvas><canvas class="fg-canvas" id="fg"></canvas></div>`,
    css: `
      .lg-wrap { position: relative; width: 100%; height: 100%; overflow: hidden; }
      .gl-canvas, .fg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
      .gl-canvas { cursor: pointer; touch-action: none; }
      .fg-canvas { pointer-events: none; }
    `,
    js: `
      const glCanvas = document.getElementById('gl');
      const fgCanvas = document.getElementById('fg');
      const fgCtx = fgCanvas.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(glCanvas);
      const idle = FORMA.createIdleController(stage, 2800);

      let targetTemp = 22;
      let modeIdx = 0; // 0: Cool, 1: Heat, 2: Auto
      const tempSpring = new FORMA.Spring(22.0, { stiffness: 170, damping: 22 });
      const segSpring = new FORMA.Spring(0, { stiffness: 220, damping: 23 });
      const minusPulse = new FORMA.Spring(1, { stiffness: 320, damping: 18 });
      const plusPulse = new FORMA.Spring(1, { stiffness: 320, damping: 18 });
      const hoverSpring = new FORMA.Spring(0, { stiffness: 200, damping: 24 });
      let dims = surface.resize();
      let draggingCard = false;
      let pointerX = 0, pointerY = 0;

      function syncFg() {
        dims = surface.resize();
        fgCanvas.width = Math.max(1, Math.round(dims.width * dims.dpr));
        fgCanvas.height = Math.max(1, Math.round(dims.height * dims.dpr));
      }
      syncFg();

      const ro = new ResizeObserver(syncFg);
      ro.observe(glCanvas);

      const modes = [
        { name: 'Cool', color: '#0ea5e9' },
        { name: 'Heat', color: '#ff8a00' },
        { name: 'Auto', color: '#10b981' },
      ];

      function getGeom(w, h) {
        const s = Math.min(w / 640, h / 400);
        const cw = 312 * s;
        const ch = 204 * s;
        const cx = w * 0.5;
        const cy = h * 0.5;
        const left = cx - cw * 0.5;
        const top = cy - ch * 0.5;
        const orbR = 23 * s;
        const orbGap = 38 * s;
        const minusX = left - orbGap;
        const plusX = left + cw + orbGap;
        const segW = cw - 38 * s;
        const segH = 40 * s;
        const segX = cx - segW * 0.5;
        const segY = top + ch - segH - 16 * s;
        return { s, cw, ch, cx, cy, left, top, cr: 34 * s, orbR, minusX, plusX, segX, segY, segW, segH };
      }

      glCanvas.addEventListener('pointerdown', (e) => {
        const rect = glCanvas.getBoundingClientRect();
        const px = e.clientX - rect.left;
        const py = e.clientY - rect.top;
        const g = getGeom(dims.width, dims.height);
        idle.markInput();

        if (Math.hypot(px - g.minusX, py - g.cy) <= g.orbR * 1.35) {
          targetTemp = FORMA.clamp(targetTemp - 1, 16, 28);
          tempSpring.set(targetTemp);
          minusPulse.snap(0.86);
          minusPulse.set(1);
          return;
        }
        if (Math.hypot(px - g.plusX, py - g.cy) <= g.orbR * 1.35) {
          targetTemp = FORMA.clamp(targetTemp + 1, 16, 28);
          tempSpring.set(targetTemp);
          plusPulse.snap(0.86);
          plusPulse.set(1);
          return;
        }
        if (px >= g.segX && px <= g.segX + g.segW && py >= g.segY && py <= g.segY + g.segH) {
          const idx = Math.min(2, Math.max(0, Math.floor(((px - g.segX) / g.segW) * 3)));
          modeIdx = idx;
          segSpring.set(idx);
          if (idx === 0 && targetTemp > 22) targetTemp = 21;
          if (idx === 1 && targetTemp < 23) targetTemp = 24;
          tempSpring.set(targetTemp);
          return;
        }
        if (py >= g.top + 106 * g.s && py <= g.top + 144 * g.s && px >= g.left + 40 * g.s && px <= g.left + g.cw - 40 * g.s) {
          draggingCard = true;
          glCanvas.setPointerCapture(e.pointerId);
        }
      });
      glCanvas.addEventListener('pointermove', (e) => {
        const rect = glCanvas.getBoundingClientRect();
        pointerX = e.clientX - rect.left;
        pointerY = e.clientY - rect.top;
        hoverSpring.set(1);
        if (!draggingCard) return;
        idle.markInput();
        const g = getGeom(dims.width, dims.height);
        const norm = FORMA.clamp((pointerX - g.left) / g.cw, 0, 1);
        targetTemp = Math.round(16 + norm * 12);
        modeIdx = targetTemp <= 21 ? 0 : (targetTemp >= 23 ? 1 : 2);
        tempSpring.set(targetTemp);
        segSpring.set(modeIdx);
      });
      glCanvas.addEventListener('pointerleave', () => {
        if (!draggingCard) hoverSpring.set(0);
      });
      glCanvas.addEventListener('pointerup', () => { draggingCard = false; });
      glCanvas.addEventListener('pointercancel', () => { draggingCard = false; });

      function hexRgb(hex) {
        const c = String(hex || '#0ea5e9').replace('#', '');
        const n = parseInt(c.length === 3 ? c.split('').map((v) => v + v).join('') : c, 16) || 0x0ea5e9;
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }
      function lerpHex(a, b, t) {
        const ra = hexRgb(a), rb = hexRgb(b);
        return '#' + [0, 1, 2].map((i) => Math.round(FORMA.lerp(ra[i], rb[i], t)).toString(16).padStart(2, '0')).join('');
      }

      const idleSeq = [
        { mode: 0, temp: 21 },
        { mode: 1, temp: 24 },
        { mode: 2, temp: 22 },
      ];
      let lastIdleStep = -1;

      FORMA.createLoop(({ dt, elapsed }) => {
        const w = dims.width, h = dims.height;
        const g = getGeom(w, h);
        const dark = FORMA.theme === 'dark';
        const stageBg = dark ? '#090b10' : '#ffffff';
        if (document.body.style.backgroundColor !== stageBg) {
          document.body.style.backgroundColor = stageBg;
        }
        const warmHex = String(FORMA.params.accent || '#ff8a00');
        modes[1].color = warmHex;

        if (idle.idle) {
          if (elapsed < 1.55) {
            modeIdx = 0;
            targetTemp = 22;
            tempSpring.set(22);
            segSpring.set(0);
          } else if (elapsed < 3.6) {
            if (targetTemp === 22) {
              targetTemp = 21;
              minusPulse.snap(0.90);
              minusPulse.set(1);
            }
            modeIdx = 0;
            tempSpring.set(21);
            segSpring.set(0);
          } else {
            const step = Math.floor((elapsed - 3.6) / 2.2) % idleSeq.length;
            if (step !== lastIdleStep) {
              const prevTemp = targetTemp;
              modeIdx = idleSeq[step].mode;
              targetTemp = idleSeq[step].temp;
              if (targetTemp < prevTemp) { minusPulse.snap(0.88); minusPulse.set(1); }
              if (targetTemp > prevTemp) { plusPulse.snap(0.88); plusPulse.set(1); }
              lastIdleStep = step;
            }
            tempSpring.set(targetTemp);
            segSpring.set(modeIdx);
          }
        } else {
          lastIdleStep = -1;
        }

        const temp = FORMA.clamp(tempSpring.step(dt), 16, 28);
        const segPos = FORMA.clamp(segSpring.step(dt), 0, 2);
        const mScale = minusPulse.step(dt);
        const pScale = plusPulse.step(dt);
        const hAmt = hoverSpring.step(dt);

        const activeCol = segPos <= 1
          ? lerpHex(modes[0].color, modes[1].color, segPos)
          : lerpHex(modes[1].color, modes[2].color, segPos - 1);
        const activeMode = modes[Math.round(segPos)];
        const tempInt = Math.round(temp);

        const pad = 4 * g.s;
        const cellW = (g.segW - pad * 2) / 3;
        const pillCx = g.segX + pad + (segPos + 0.5) * cellW;
        const pillCy = g.segY + g.segH * 0.5;
        const pillH = g.segH - pad * 2;
        const refractBase = Number(FORMA.params.refract ?? 0.022) / 0.022;
        const dispBase = Number(FORMA.params.dispersion ?? 0.003) / 0.003;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = stageBg;
          ctx.fillRect(0, 0, bw, bh);

          // Soft thermal aura radiating from behind the thermostat card
          const aura = ctx.createRadialGradient(g.cx, g.cy, g.ch * 0.30, g.cx, g.cy, g.cw * 0.78);
          aura.addColorStop(0, activeCol + (dark ? '34' : '1d'));
          aura.addColorStop(0.55, activeCol + (dark ? '12' : '09'));
          aura.addColorStop(1, activeCol + '00');
          ctx.fillStyle = aura;
          ctx.fillRect(0, 0, bw, bh);

          // Recessed mode track in background so active glass pill refracts it
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.055)';
          ctx.beginPath();
          ctx.roundRect(g.segX, g.segY, g.segW, g.segH, g.segH * 0.5);
          ctx.fill();
        });

        surface.renderLayers([
          {
            x: pillCx, y: pillCy, w: cellW, h: pillH, r: pillH * 0.5,
            refract: 16 * g.s * refractBase,
            dispersion: 0.14 * dispBase,
            frost: 0.8,
            bevel: 12 * g.s,
            tintAlpha: dark ? 0.26 : 0.84,
            rimOutline: 0.30,
            shadowScale: 0.58,
            convexMag: 0.10,
          },
          {
            x: g.cx, y: g.cy, w: g.cw, h: g.ch, r: g.cr,
            refract: 18 * g.s * refractBase,
            dispersion: 0.14 * dispBase,
            frost: 2.2,
            bevel: 22 * g.s,
            tintAlpha: dark ? 0.20 : 0.82,
            rimOutline: 0.28,
            shadowScale: 1.04,
            glowColor: activeCol,
            glowStrength: dark ? 0.44 : 0.32,
            lightX: pointerX || g.cx,
            lightY: pointerY || g.cy,
            lightR: 130 * g.s,
            lightAlpha: hAmt * 0.65,
          },
          {
            x: g.minusX, y: g.cy, r: g.orbR * mScale, circle: true,
            refract: 20 * g.s * refractBase,
            dispersion: 0.18 * dispBase,
            frost: 0.8,
            bevel: 14 * g.s,
            tintAlpha: dark ? 0.20 : 0.78,
            rimOutline: 0.30,
            shadowScale: 0.75,
            glowColor: activeCol,
            glowStrength: 0.18,
          },
          {
            x: g.plusX, y: g.cy, r: g.orbR * pScale, circle: true,
            refract: 20 * g.s * refractBase,
            dispersion: 0.18 * dispBase,
            frost: 0.8,
            bevel: 14 * g.s,
            tintAlpha: dark ? 0.20 : 0.78,
            rimOutline: 0.30,
            shadowScale: 0.75,
            glowColor: activeCol,
            glowStrength: 0.18,
          },
        ], { dark, shadowMul: 1.0, shadowY: 11 * g.s });

        const ctx = fgCtx;
        ctx.save();
        ctx.setTransform(dims.dpr, 0, 0, dims.dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);

        // Left "-" & Right "+" glyphs
        ctx.strokeStyle = dark ? '#e2e8f0' : '#334155';
        ctx.lineWidth = 2.2 * g.s;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(g.minusX - 7 * g.s * mScale, g.cy);
        ctx.lineTo(g.minusX + 7 * g.s * mScale, g.cy);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(g.plusX - 7 * g.s * pScale, g.cy);
        ctx.lineTo(g.plusX + 7 * g.s * pScale, g.cy);
        ctx.moveTo(g.plusX, g.cy - 7 * g.s * pScale);
        ctx.lineTo(g.plusX, g.cy + 7 * g.s * pScale);
        ctx.stroke();

        // Top mode header ("* Cool · 21°" / "Flame Heat · 24°")
        const hdrY = g.top + 31 * g.s;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = '700 ' + (12.5 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        const modeTxt = activeMode.name + '  ·  ' + tempInt + '°';
        const tw = ctx.measureText(modeTxt).width;
        const icX = g.cx - tw * 0.5 - 10 * g.s;

        ctx.fillStyle = activeCol;
        ctx.strokeStyle = activeCol;
        if (Math.round(segPos) === 0) {
          ctx.lineWidth = 1.45 * g.s;
          for (let i = 0; i < 3; i++) {
            const a = (i / 3) * Math.PI;
            ctx.beginPath();
            ctx.moveTo(icX - Math.cos(a) * 5.2 * g.s, hdrY - Math.sin(a) * 5.2 * g.s);
            ctx.lineTo(icX + Math.cos(a) * 5.2 * g.s, hdrY + Math.sin(a) * 5.2 * g.s);
            ctx.stroke();
          }
        } else if (Math.round(segPos) === 1) {
          ctx.beginPath();
          ctx.moveTo(icX, hdrY - 5.5 * g.s);
          ctx.bezierCurveTo(icX + 5 * g.s, hdrY - 0.5 * g.s, icX + 4.5 * g.s, hdrY + 5 * g.s, icX, hdrY + 5 * g.s);
          ctx.bezierCurveTo(icX - 4.5 * g.s, hdrY + 5 * g.s, icX - 5 * g.s, hdrY - 0.5 * g.s, icX, hdrY - 5.5 * g.s);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(icX, hdrY, 4.2 * g.s, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = activeCol;
        ctx.fillText(activeMode.name, g.cx - 15 * g.s, hdrY + 0.5 * g.s);
        ctx.fillStyle = dark ? 'rgba(226,232,240,0.52)' : '#94a3b8';
        ctx.font = '600 ' + (12.5 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        ctx.fillText('·  ' + tempInt + '°', g.cx + 19 * g.s, hdrY + 0.5 * g.s);

        // Hero temperature figure
        ctx.fillStyle = dark ? '#ffffff' : '#0f172a';
        ctx.font = '500 ' + (64 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
        const numStr = String(tempInt);
        ctx.fillText(numStr, g.cx - 4 * g.s, g.top + 84 * g.s);
        const numW = ctx.measureText(numStr).width;
        ctx.font = '400 ' + (30 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
        ctx.fillStyle = dark ? 'rgba(255,255,255,0.68)' : '#475569';
        ctx.fillText('°', g.cx + numW * 0.5 + 5 * g.s, g.top + 66 * g.s);

        // Sleek horizontal thermal indicator bar
        const barW = 136 * g.s;
        const barH = 4.5 * g.s;
        const barX = g.cx - barW * 0.5;
        const barY = g.top + 126 * g.s;
        const tNorm = FORMA.clamp((temp - 16) / 12, 0.10, 0.92);

        ctx.fillStyle = dark ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.08)';
        ctx.beginPath();
        ctx.roundRect(barX, barY, barW, barH, barH * 0.5);
        ctx.fill();

        ctx.fillStyle = activeCol;
        ctx.beginPath();
        ctx.roundRect(barX, barY, barW * tNorm, barH, barH * 0.5);
        ctx.fill();

        // Subtle recessed track border (outside active glass pill)
        ctx.save();
        ctx.beginPath();
        ctx.rect(g.left, g.top, g.cw, g.ch);
        ctx.roundRect(pillCx - cellW * 0.5, pillCy - pillH * 0.5, cellW, pillH, pillH * 0.5);
        ctx.clip('evenodd');
        ctx.fillStyle = dark ? 'rgba(255,255,255,0.06)' : 'rgba(15,23,42,0.048)';
        ctx.beginPath();
        ctx.roundRect(g.segX, g.segY, g.segW, g.segH, g.segH * 0.5);
        ctx.fill();
        ctx.restore();

        // Mode labels over WebGL2 sliding glass pill
        for (let i = 0; i < 3; i++) {
          const lx = g.segX + pad + (i + 0.5) * cellW;
          const isAct = Math.abs(segPos - i) < 0.5;
          ctx.fillStyle = isAct ? activeCol : (dark ? 'rgba(226,232,240,0.58)' : '#64748b');
          ctx.font = (isAct ? '700 ' : '600 ') + (12 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
          ctx.fillText(modes[i].name, lx, g.segY + g.segH * 0.52);
        }

        ctx.restore();
      });
    `,
  },

  // 40. apple-glass-blinds-shutter
  {
    slug: 'apple-glass-blinds-shutter',
    section: 'apple',
    group: 'apple-widgets',
    titleZh: '苹果液态玻璃智能百叶窗帘控台',
    titleEn: 'Smart Blinds & Shutter Console',
    summaryZh: '正方形 HomeKit 液态玻璃百叶窗控台，日光蓝金天空随半透明叶片升降实时变化，并支持窗面直接拖拽开合。',
    summaryEn: 'Square HomeKit liquid-glass louver tile where frosted slats raise and tilt over a sunlit sky gradient with direct vertical drag control.',
    tags: ['液态玻璃', '苹果风', 'WebGL2'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '日光光晕色', labelEn: 'Daylight Accent', type: 'color', defaultValue: '#60a5fa' },
      { key: 'slatCount', labelZh: '叶片数量', labelEn: 'Slat Count', type: 'range', defaultValue: 9, min: 6, max: 12, step: 1 },
      { key: 'refract', labelZh: '折射强度', labelEn: 'Refraction', type: 'range', defaultValue: 0.022, min: 0.01, max: 0.055, step: 0.002 },
    ],
    designNotes: {
      intentZh: '以苹果家庭 App 建筑级百叶窗瓷砖为原型，用温暖的蓝金日光渐变与精细磨砂叶片光影传达真实采光感。',
      intentEn: 'Modeled after an architectural HomeKit shade tile where translucent frosted louver slats modulate a blue-to-amber daylight window.',
      useCasesZh: ['HomeKit 智能窗帘瓷砖', '智慧办公采光面板', '环境光交互控制器'],
      useCasesEn: ['HomeKit smart shade tiles', 'Smart office daylight controls', 'Ambient light slider widgets'],
      engineeringZh: ['WebGL2 悬浮液态玻璃圆角方形底座与日光反应光晕', '多片独立透光百叶帘叠加底轨拉手与升降绳索', '支持垂直窗面拖拽调节开合百分比并自带平滑开合巡航'],
      engineeringEn: ['WebGL2 floating square crystal glass tile with reactive daylight aura', 'Multi-slat frosted louver stack with bottom rail handle and lift cords', 'Vertical pointer scrubbing with smooth open/filter/privacy choreography'],
    },
    html: `<div class="lg-wrap"><canvas class="gl-canvas" id="gl"></canvas><canvas class="fg-canvas" id="fg"></canvas></div>`,
    css: `
      .lg-wrap { position: relative; width: 100%; height: 100%; overflow: hidden; }
      .gl-canvas, .fg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
      .gl-canvas { cursor: ns-resize; touch-action: none; }
      .fg-canvas { pointer-events: none; }
    `,
    js: `
      const glCanvas = document.getElementById('gl');
      const fgCanvas = document.getElementById('fg');
      const fgCtx = fgCanvas.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(glCanvas);
      const idle = FORMA.createIdleController(stage, 2600);

      // Start at 22% Open (mostly closed porcelain slats), then open smoothly during idle
      const openSpring = new FORMA.Spring(0.22, { stiffness: 155, damping: 22 });
      const hoverSpring = new FORMA.Spring(0, { stiffness: 200, damping: 24 });
      let dims = surface.resize();
      let dragging = false;
      let pointerX = 0, pointerY = 0;

      function syncFg() {
        dims = surface.resize();
        fgCanvas.width = Math.max(1, Math.round(dims.width * dims.dpr));
        fgCanvas.height = Math.max(1, Math.round(dims.height * dims.dpr));
      }
      syncFg();

      const ro = new ResizeObserver(syncFg);
      ro.observe(glCanvas);

      function getGeom(w, h) {
        const s = Math.min(w / 640, h / 400);
        const size = 248 * s;
        const cx = w * 0.5;
        const cy = h * 0.5;
        const left = cx - size * 0.5;
        const top = cy - size * 0.5;
        const winPad = 13 * s;
        const winX = left + winPad;
        const winY = top + winPad;
        const winW = size - winPad * 2;
        const winH = size - winPad * 2 - 40 * s;
        return { s, size, cx, cy, left, top, cr: 34 * s, winX, winY, winW, winH, winR: 20 * s };
      }

      function setFromClientY(clientY) {
        const rect = glCanvas.getBoundingClientRect();
        const g = getGeom(dims.width, dims.height);
        const covered = FORMA.clamp((clientY - rect.top - g.winY) / g.winH, 0.08, 1.0);
        openSpring.set(1 - covered);
      }

      glCanvas.addEventListener('pointerdown', (e) => {
        dragging = true;
        glCanvas.setPointerCapture(e.pointerId);
        idle.markInput();
        setFromClientY(e.clientY);
      });
      glCanvas.addEventListener('pointermove', (e) => {
        const rect = glCanvas.getBoundingClientRect();
        pointerX = e.clientX - rect.left;
        pointerY = e.clientY - rect.top;
        hoverSpring.set(1);
        if (!dragging) return;
        idle.markInput();
        setFromClientY(e.clientY);
      });
      glCanvas.addEventListener('pointerleave', () => {
        if (!dragging) hoverSpring.set(0);
      });
      glCanvas.addEventListener('pointerup', () => { dragging = false; });
      glCanvas.addEventListener('pointercancel', () => { dragging = false; });

      function drawWindowAndBlinds(ctx, g, open, slatCount, dark, skipRail) {
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(g.winX, g.winY, g.winW, g.winH, g.winR);
        ctx.clip();

        // Daylight sky-to-golden-sunlight gradient
        const sky = ctx.createLinearGradient(0, g.winY, 0, g.winY + g.winH);
        const warmth = FORMA.clamp((open - 0.14) / 0.52, 0, 1);
        if (dark) {
          sky.addColorStop(0, '#1e3a5f');
          sky.addColorStop(0.55, '#3b5c7e');
          sky.addColorStop(1, warmth > 0.25 ? '#b4783e' : '#334155');
        } else {
          const skyTop = warmth > 0.25 ? '#6bb8f7' : '#d8e0ea';
          const skyMid = warmth > 0.25 ? '#cce8fb' : '#e6ebf2';
          const skyWarm = warmth > 0.25 ? '#fae0b2' : '#ece7df';
          const skyBot = warmth > 0.25 ? '#f2ba70' : '#dfd7cc';
          sky.addColorStop(0, skyTop);
          sky.addColorStop(0.38, skyMid);
          sky.addColorStop(0.72, skyWarm);
          sky.addColorStop(1, skyBot);
        }
        ctx.fillStyle = sky;
        ctx.fillRect(g.winX, g.winY, g.winW, g.winH);

        // Soft warm sunlit bloom streaming behind slats when open
        if (warmth > 0.08) {
          const sunGlow = ctx.createRadialGradient(
            g.winX + g.winW * 0.56, g.winY + g.winH * 0.46, 6 * g.s,
            g.winX + g.winW * 0.56, g.winY + g.winH * 0.46, g.winW * 0.62
          );
          sunGlow.addColorStop(0, 'rgba(255, 252, 232, ' + (0.72 * warmth).toFixed(2) + ')');
          sunGlow.addColorStop(0.55, 'rgba(255, 238, 188, ' + (0.34 * warmth).toFixed(2) + ')');
          sunGlow.addColorStop(1, 'rgba(255, 224, 150, 0)');
          ctx.fillStyle = sunGlow;
          ctx.fillRect(g.winX, g.winY, g.winW, g.winH);
        }

        const coveredH = FORMA.lerp(0.22, 0.96, 1 - open) * (g.winH - 6 * g.s);
        const railH = 19 * g.s;
        const slatAreaH = Math.max(20 * g.s, coveredH - railH - 4 * g.s);

        // Subtle vertical lift cords
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.18)' : 'rgba(148,163,184,0.28)';
        ctx.lineWidth = 1.1 * g.s;
        for (const cxRatio of [0.22, 0.78]) {
          const lx = g.winX + g.winW * cxRatio;
          ctx.beginPath();
          ctx.moveTo(lx, g.winY);
          ctx.lineTo(lx, g.winY + coveredH - railH * 0.5);
          ctx.stroke();
        }

        // Luminous porcelain-white horizontal louver slats with crisp shadow grooves
        const step = slatAreaH / slatCount;
        const bladeH = Math.max(4.2 * g.s, Math.min(11.6 * g.s, step * 0.64));
        for (let i = 0; i < slatCount; i++) {
          const sy = g.winY + 4 * g.s + i * step;
          ctx.fillStyle = dark ? 'rgba(0,0,0,0.32)' : 'rgba(71,85,105,0.22)';
          ctx.beginPath();
          ctx.roundRect(g.winX + 5 * g.s, sy + 1.5 * g.s, g.winW - 10 * g.s, bladeH, 2.6 * g.s);
          ctx.fill();

          const sg = ctx.createLinearGradient(0, sy, 0, sy + bladeH);
          if (dark) {
            sg.addColorStop(0, 'rgba(241,245,249,0.62)');
            sg.addColorStop(1, 'rgba(148,163,184,0.34)');
          } else {
            sg.addColorStop(0, 'rgba(255,255,255,0.97)');
            sg.addColorStop(0.65, 'rgba(242,246,252,0.88)');
            sg.addColorStop(1, 'rgba(212,222,235,0.84)');
          }
          ctx.fillStyle = sg;
          ctx.beginPath();
          ctx.roundRect(g.winX + 5 * g.s, sy, g.winW - 10 * g.s, bladeH, 2.6 * g.s);
          ctx.fill();

          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.98)';
          ctx.lineWidth = 0.85 * g.s;
          ctx.stroke();
        }

        if (!skipRail) {
          const railY = g.winY + coveredH - railH;
          ctx.fillStyle = dark ? 'rgba(15,23,42,0.45)' : 'rgba(100,116,139,0.45)';
          ctx.beginPath();
          ctx.roundRect(g.cx - 19 * g.s, railY + railH * 0.5 - 1.5 * g.s, 38 * g.s, 3.0 * g.s, 1.5 * g.s);
          ctx.fill();
        }

        ctx.restore();

        // Crisp inner window frame border
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.14)' : 'rgba(15,23,42,0.08)';
        ctx.lineWidth = 1.1 * g.s;
        ctx.beginPath();
        ctx.roundRect(g.winX, g.winY, g.winW, g.winH, g.winR);
        ctx.stroke();
      }

      const idleStops = [0.22, 0.64, 0.0, 0.64];

      FORMA.createLoop(({ dt, elapsed }) => {
        const w = dims.width, h = dims.height;
        const g = getGeom(w, h);
        const dark = FORMA.theme === 'dark';
        const stageBg = dark ? '#090b10' : '#efeff4';
        if (document.body.style.backgroundColor !== stageBg) {
          document.body.style.backgroundColor = stageBg;
        }
        const slatCount = Math.round(Number(FORMA.params.slatCount ?? 9));

        if (idle.idle) {
          if (elapsed < 1.45) {
            openSpring.set(0.22);
          } else {
            const tIdle = elapsed - 1.45;
            const cyc = (tIdle / 2.2) % idleStops.length;
            const idx = (Math.floor(cyc) + 1) % idleStops.length;
            openSpring.set(idleStops[idx]);
          }
        }

        const open = FORMA.clamp(openSpring.step(dt), 0.0, 0.94);
        const hAmt = hoverSpring.step(dt);
        const openPct = Math.round(open * 100);
        const warmth = FORMA.clamp((open - 0.14) / 0.52, 0, 1);
        const glowHex = warmth > 0.25 ? String(FORMA.params.accent || '#60a5fa') : '#94a3b8';
        const coveredH = FORMA.lerp(0.22, 0.96, 1 - open) * (g.winH - 6 * g.s);
        const railH = 19 * g.s;
        const railY = g.winY + coveredH - railH;
        const railCy = railY + railH * 0.5;
        const railW = g.winW - 14 * g.s;
        const refractBase = Number(FORMA.params.refract ?? 0.022) / 0.022;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = stageBg;
          ctx.fillRect(0, 0, bw, bh);
          drawWindowAndBlinds(ctx, g, open, slatCount, dark, true);
        });

        surface.renderLayers([
          {
            x: g.cx, y: railCy, w: railW, h: railH, r: railH * 0.5,
            refract: 18 * g.s * refractBase,
            dispersion: 0.16,
            frost: 1.2,
            bevel: 10 * g.s,
            tintAlpha: dark ? 0.26 : 0.68,
            rimOutline: 0.34,
            shadowScale: 0.65,
            convexMag: 0.10,
          },
          {
            x: g.cx, y: g.cy, w: g.size, h: g.size, r: g.cr,
            refract: 16 * g.s * refractBase,
            dispersion: 0.12,
            frost: 2.2,
            bevel: 20 * g.s,
            tintAlpha: dark ? 0.22 : 0.80,
            rimOutline: 0.28,
            shadowScale: 1.0,
            glowColor: glowHex,
            glowStrength: dark ? (0.18 + warmth * 0.30) : (0.08 + warmth * 0.32),
            lightX: pointerX || g.cx,
            lightY: pointerY || g.cy,
            lightR: 120 * g.s,
            lightAlpha: hAmt * 0.65,
          },
        ], { dark, shadowMul: 1.0, shadowY: 11 * g.s });

        const ctx = fgCtx;
        ctx.save();
        ctx.setTransform(dims.dpr, 0, 0, dims.dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);

        // Crisp window & slats clipped outside the WebGL2 glass pull-bar so the bar genuinely refracts daylight
        ctx.save();
        ctx.beginPath();
        ctx.rect(g.left, g.top, g.size, g.size);
        ctx.roundRect(g.cx - railW * 0.5 + 1, railY + 1, railW - 2, railH - 2, railH * 0.5);
        ctx.clip('evenodd');
        drawWindowAndBlinds(ctx, g, open, slatCount, dark, true);
        ctx.restore();

        // Center pull-pill notch on the WebGL2 glass bottom rail
        ctx.fillStyle = dark ? 'rgba(255,255,255,0.45)' : 'rgba(100,116,139,0.52)';
        ctx.beginPath();
        ctx.roundRect(g.cx - 19 * g.s, railCy - 1.5 * g.s, 38 * g.s, 3.0 * g.s, 1.5 * g.s);
        ctx.fill();

        // Bottom footer row: Icon + "Blinds"   ...   "22% Open" / "0% Closed"
        const fy = g.winY + g.winH + 21 * g.s;
        const ix = g.winX + 4 * g.s;
        const iconCol = open > 0.38 ? '#f59e0b' : (dark ? '#94a3b8' : '#64748b');

        ctx.fillStyle = iconCol;
        ctx.beginPath();
        ctx.roundRect(ix, fy - 5.2 * g.s, 10.5 * g.s, 2.0 * g.s, 1 * g.s);
        ctx.roundRect(ix, fy - 1.0 * g.s, 10.5 * g.s, 2.0 * g.s, 1 * g.s);
        ctx.roundRect(ix, fy + 3.2 * g.s, 10.5 * g.s, 2.0 * g.s, 1 * g.s);
        ctx.fill();

        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = dark ? '#f8fafc' : '#0f172a';
        ctx.font = '700 ' + (12 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        ctx.fillText('Blinds', ix + 15 * g.s, fy + 0.5 * g.s);

        ctx.textAlign = 'right';
        ctx.fillStyle = dark ? 'rgba(226,232,240,0.52)' : '#94a3b8';
        ctx.font = '500 ' + (11 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        const stateLbl = openPct === 0 ? ' Closed' : ' Open';
        const olW = ctx.measureText(stateLbl).width;
        ctx.fillText(stateLbl, g.winX + g.winW - 2 * g.s, fy + 0.5 * g.s);

        ctx.fillStyle = dark ? '#f8fafc' : '#0f172a';
        ctx.font = '700 ' + (12 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        ctx.fillText(openPct + '%', g.winX + g.winW - 2 * g.s - olW, fy + 0.5 * g.s);

        ctx.restore();
      });
    `,
  },

  // 41. apple-glass-hydration-cup
  {
    slug: 'apple-glass-hydration-cup',
    section: 'apple',
    group: 'apple-widgets',
    titleZh: '苹果液态玻璃每日饮水波浪卡',
    titleEn: 'Daily Hydration Wave Card',
    summaryZh: '竖向液态玻璃饮水卡片，搭载双谐波天蓝流体波浪、上升微气泡与悬浮于右下角的 WebGL2 +250ml 补水胶囊。',
    summaryEn: 'Portrait crystal glass hydration card with dual-harmonic azure waves, rising micro-bubbles, and an overlapping WebGL2 +250ml pour pill.',
    tags: ['液态玻璃', '苹果风', 'WebGL2'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '水波主色', labelEn: 'Water Accent', type: 'color', defaultValue: '#0ea5e9' },
      { key: 'goalMl', labelZh: '每日目标', labelEn: 'Daily Goal', type: 'range', defaultValue: 2500, min: 1500, max: 3500, step: 250, unit: 'ml' },
      { key: 'waveEnergy', labelZh: '波浪活力', labelEn: 'Wave Energy', type: 'range', defaultValue: 1.0, min: 0.4, max: 1.8, step: 0.1 },
    ],
    designNotes: {
      intentZh: '以极简竖向液态玻璃水杯卡重构每日饮水进度，右下角跨边界悬浮的 +250ml 玻璃胶囊同时折射水波与画廊底色。',
      intentEn: 'Reimagines daily hydration tracking as a portrait crystal vessel whose overlapping +250ml glass pill refracts the rising fluid edge.',
      useCasesZh: ['Apple Health 饮水记录组件', '健身营养追踪卡片', '动态液体进度指示器'],
      useCasesEn: ['Apple Health hydration trackers', 'Fitness nutrition widgets', 'Fluid progress meters'],
      engineeringZh: ['双 WebGL2 玻璃原语（主水杯卡 + 右下角跨边悬浮补水胶囊）', '双相位正弦波浪叠加晃动弹簧与上升微气泡', '点击补水胶囊或卡片触发 +250ml 注水与波浪脉冲'],
      engineeringEn: ['Dual WebGL2 SDF primitives for the vessel card and overlapping +250ml pill', 'Dual-harmonic slosh wave physics with rising effervescent bubbles', 'Click-to-pour +250ml increments with automatic showcase refills'],
    },
    html: `<div class="lg-wrap"><canvas class="gl-canvas" id="gl"></canvas><canvas class="fg-canvas" id="fg"></canvas></div>`,
    css: `
      .lg-wrap { position: relative; width: 100%; height: 100%; overflow: hidden; }
      .gl-canvas, .fg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
      .gl-canvas { cursor: pointer; touch-action: none; }
      .fg-canvas { pointer-events: none; }
    `,
    js: `
      const glCanvas = document.getElementById('gl');
      const fgCanvas = document.getElementById('fg');
      const fgCtx = fgCanvas.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(glCanvas);
      const idle = FORMA.createIdleController(stage, 2800);

      let currentMl = 1250;
      const levelSpring = new FORMA.Spring(0.50, { stiffness: 135, damping: 16 });
      const sloshSpring = new FORMA.Spring(0, { stiffness: 120, damping: 9 });
      const btnPulse = new FORMA.Spring(1, { stiffness: 300, damping: 18 });
      const hoverSpring = new FORMA.Spring(0, { stiffness: 200, damping: 24 });
      let dims = surface.resize();
      let pointerX = 0, pointerY = 0;

      function syncFg() {
        dims = surface.resize();
        fgCanvas.width = Math.max(1, Math.round(dims.width * dims.dpr));
        fgCanvas.height = Math.max(1, Math.round(dims.height * dims.dpr));
      }
      syncFg();

      const ro = new ResizeObserver(syncFg);
      ro.observe(glCanvas);

      const bubbles = Array.from({ length: 14 }, (_, i) => ({
        u: 0.1 + ((i * 0.173) % 0.8),
        v: (i * 0.19) % 1,
        r: 1.5 + (i % 3) * 1.0,
        sp: 0.14 + (i % 4) * 0.05,
      }));

      function getGoal() {
        return Number(FORMA.params.goalMl ?? 2500);
      }

      function pourWater() {
        const goal = getGoal();
        currentMl = currentMl >= goal * 0.92 ? Math.round(goal * 0.50) : Math.min(goal, currentMl + 250);
        levelSpring.set(currentMl / goal);
        sloshSpring.impulse((Math.random() > 0.5 ? 1 : -1) * 1.35);
        btnPulse.snap(0.92);
        btnPulse.set(1);
      }

      glCanvas.addEventListener('pointerdown', () => {
        idle.markInput();
        pourWater();
      });

      let lastPointerX = 0;
      glCanvas.addEventListener('pointermove', (e) => {
        const rect = glCanvas.getBoundingClientRect();
        pointerX = e.clientX - rect.left;
        pointerY = e.clientY - rect.top;
        hoverSpring.set(1);
        if (lastPointerX) {
          const dx = e.clientX - lastPointerX;
          sloshSpring.impulse(FORMA.clamp(dx * 0.025, -1.2, 1.2));
        }
        lastPointerX = e.clientX;
      });
      glCanvas.addEventListener('pointerleave', () => {
        hoverSpring.set(0);
        lastPointerX = 0;
      });

      function getGeom(w, h) {
        const s = Math.min(w / 640, h / 400);
        const cw = 220 * s;
        const ch = 248 * s;
        const cx = w * 0.5;
        const cy = h * 0.5;
        const left = cx - cw * 0.5;
        const top = cy - ch * 0.5;
        const pillW = 88 * s;
        const pillH = 32 * s;
        const pillX = left + cw - 14 * s;
        const pillY = top + ch - 24 * s;
        return { s, cw, ch, cx, cy, left, top, cr: 32 * s, pillW, pillH, pillX, pillY };
      }

      function drawWater(ctx, g, fill, slosh, energy, accent, elapsed, dt, updateBubbles) {
        ctx.save();
        const inset = 3.0 * g.s;
        ctx.beginPath();
        ctx.roundRect(g.left + inset, g.top + inset, g.cw - inset * 2, g.ch - inset * 2, g.cr - 2.5 * g.s);
        ctx.clip();

        const innerH = g.ch - inset * 2;
        const waterY = g.top + inset + innerH * (1 - FORMA.clamp(fill * 0.72, 0.16, 0.78));
        const amp = 4.0 * g.s * energy;

        // Back translucent luminous cyan wave
        ctx.beginPath();
        ctx.moveTo(g.left, g.top + g.ch + 8);
        for (let x = g.left; x <= g.left + g.cw + 4; x += 4) {
          const nx = (x - g.cx) / (g.cw * 0.5);
          const wy = waterY - 3.5 * g.s
            + Math.sin((x - g.left) * 0.028 - elapsed * 2.3) * amp * 0.85
            + Math.cos((x - g.left) * 0.018 + elapsed * 1.4) * amp * 0.4
            + nx * slosh * 12 * g.s;
          ctx.lineTo(x, wy);
        }
        ctx.lineTo(g.left + g.cw + 4, g.top + g.ch + 8);
        ctx.closePath();
        ctx.fillStyle = 'rgba(165, 232, 255, 0.52)';
        ctx.fill();

        // Front airy Apple Health sky-azure wave
        ctx.beginPath();
        ctx.moveTo(g.left, g.top + g.ch + 8);
        for (let x = g.left; x <= g.left + g.cw + 4; x += 4) {
          const nx = (x - g.cx) / (g.cw * 0.5);
          const wy = waterY
            + Math.sin((x - g.left) * 0.026 + elapsed * 2.6) * amp
            + Math.sin((x - g.left) * 0.052 - elapsed * 1.7) * amp * 0.28
            + nx * slosh * 15 * g.s;
          ctx.lineTo(x, wy);
        }
        ctx.lineTo(g.left + g.cw + 4, g.top + g.ch + 8);
        ctx.closePath();
        const wg = ctx.createLinearGradient(g.left, waterY - 12 * g.s, g.left + g.cw * 0.5, g.top + g.ch);
        wg.addColorStop(0.0, '#9be6ff');
        wg.addColorStop(0.36, '#5ccbf9');
        wg.addColorStop(0.74, '#24a5f3');
        wg.addColorStop(1.0, '#0c86e8');
        ctx.fillStyle = wg;
        ctx.fill();

        // Delicate bright meniscus sheen
        ctx.strokeStyle = 'rgba(255,255,255,0.68)';
        ctx.lineWidth = 1.4 * g.s;
        ctx.beginPath();
        for (let x = g.left; x <= g.left + g.cw + 4; x += 4) {
          const nx = (x - g.cx) / (g.cw * 0.5);
          const wy = waterY
            + Math.sin((x - g.left) * 0.026 + elapsed * 2.6) * amp
            + Math.sin((x - g.left) * 0.052 - elapsed * 1.7) * amp * 0.28
            + nx * slosh * 15 * g.s;
          if (x === g.left) ctx.moveTo(x, wy); else ctx.lineTo(x, wy);
        }
        ctx.stroke();

        // Delicate rising effervescent micro-bubbles
        ctx.fillStyle = 'rgba(255,255,255,0.38)';
        for (let i = 0; i < bubbles.length; i++) {
          const b = bubbles[i];
          if (updateBubbles) {
            b.v += b.sp * dt;
            if (b.v > 1) b.v -= 1;
          }
          const by = g.top + g.ch - inset - b.v * (g.top + g.ch - inset - waterY - 10 * g.s);
          const bx = g.left + inset + b.u * (g.cw - inset * 2) + Math.sin(elapsed * 2 + i) * 2.5 * g.s;
          if (by > waterY + 8 * g.s) {
            ctx.beginPath();
            ctx.arc(bx, by, b.r * 0.85 * g.s, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        ctx.restore();
      }

      let lastPourAt = 0;

      FORMA.createLoop(({ dt, elapsed }) => {
        const w = dims.width, h = dims.height;
        const g = getGeom(w, h);
        const goal = getGoal();
        const accent = String(FORMA.params.accent || '#0ea5e9');
        const energy = Number(FORMA.params.waveEnergy ?? 1.0);
        const dark = FORMA.theme === 'dark';
        const stageBg = dark ? '#090b10' : '#ffffff';
        if (document.body.style.backgroundColor !== stageBg) {
          document.body.style.backgroundColor = stageBg;
        }

        if (idle.idle) {
          if (elapsed >= 1.55 && elapsed - lastPourAt > 1.55) {
            lastPourAt = elapsed;
            pourWater();
          }
        } else {
          lastPourAt = elapsed;
        }

        const fill = FORMA.clamp(levelSpring.step(dt), 0.1, 1.0);
        const slosh = sloshSpring.step(dt);
        const ps = btnPulse.step(dt);
        const hAmt = hoverSpring.step(dt);

        const dispL = (fill * goal) / 1000;
        const pct = Math.round(fill * 100);
        const pw = g.pillW * ps;
        const ph = g.pillH * ps;
        const pl = g.pillX - pw * 0.5;
        const pt = g.pillY - ph * 0.5;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = stageBg;
          ctx.fillRect(0, 0, bw, bh);

          // Soft sky-blue aura behind lower vessel
          const aura = ctx.createRadialGradient(g.cx, g.cy + g.ch * 0.2, 16 * g.s, g.cx, g.cy + g.ch * 0.12, g.ch * 0.78);
          aura.addColorStop(0, '#38bdf8' + (dark ? '34' : '2c'));
          aura.addColorStop(0.6, '#38bdf8' + (dark ? '10' : '0e'));
          aura.addColorStop(1, '#38bdf800');
          ctx.fillStyle = aura;
          ctx.fillRect(0, 0, bw, bh);

          drawWater(ctx, g, fill, slosh, energy, accent, elapsed, dt, false);
        });

        surface.renderLayers([
          {
            x: g.pillX, y: g.pillY, w: pw, h: ph, r: ph * 0.5,
            refract: 20 * g.s,
            dispersion: 0.20,
            frost: 0.4,
            bevel: 12 * g.s,
            tintAlpha: dark ? 0.22 : 0.44,
            rimOutline: 0.34,
            shadowScale: 0.72,
            convexMag: 0.24,
          },
          {
            x: g.cx, y: g.cy, w: g.cw, h: g.ch, r: g.cr,
            refract: 16 * g.s,
            dispersion: 0.14,
            frost: 1.8,
            bevel: 20 * g.s,
            tintAlpha: dark ? 0.18 : 0.72,
            rimOutline: 0.28,
            shadowScale: 1.02,
            glowColor: '#38bdf8',
            glowStrength: dark ? 0.42 : 0.32,
            lightX: pointerX || g.cx,
            lightY: pointerY || g.cy,
            lightR: 120 * g.s,
            lightAlpha: hAmt * 0.6,
          },
        ], { dark, shadowMul: 1.0, shadowY: 11 * g.s });

        const ctx = fgCtx;
        ctx.save();
        ctx.setTransform(dims.dpr, 0, 0, dims.dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);

        // Water inside card clipped outside the overlapping WebGL2 +250ml crystal pill so the pill genuinely refracts it
        ctx.save();
        ctx.beginPath();
        ctx.rect(g.left, g.top, g.cw, g.ch);
        ctx.roundRect(pl + 1, pt + 1, pw - 2, ph - 2, ph * 0.5);
        ctx.clip('evenodd');
        drawWater(ctx, g, fill, slosh, energy, accent, elapsed, dt, true);
        ctx.restore();

        // Top-left header: Droplet icon + "Hydration"
        const hx = g.left + 22 * g.s;
        const hy = g.top + 28 * g.s;
        ctx.fillStyle = accent;
        ctx.beginPath();
        ctx.moveTo(hx + 4 * g.s, hy - 5.5 * g.s);
        ctx.bezierCurveTo(hx + 8 * g.s, hy, hx + 8 * g.s, hy + 5 * g.s, hx + 4 * g.s, hy + 5 * g.s);
        ctx.bezierCurveTo(hx, hy + 5 * g.s, hx, hy, hx + 4 * g.s, hy - 5.5 * g.s);
        ctx.fill();

        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = dark ? 'rgba(226,232,240,0.68)' : '#64748b';
        ctx.font = '600 ' + (11 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        ctx.fillText('Hydration', hx + 12 * g.s, hy + 0.5 * g.s);

        // Large Liter readout: "1.25 L"
        ctx.fillStyle = dark ? '#ffffff' : '#0f172a';
        ctx.font = '700 ' + (30 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
        ctx.fillText(dispL.toFixed(2) + ' L', hx, g.top + 58 * g.s);

        // Subtitle: "50% Goal"
        ctx.fillStyle = accent;
        ctx.font = '700 ' + (11.5 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        const pctStr = pct + '%';
        ctx.fillText(pctStr, hx, g.top + 82 * g.s);
        const pctW = ctx.measureText(pctStr).width;
        ctx.fillStyle = dark ? 'rgba(226,232,240,0.52)' : '#94a3b8';
        ctx.font = '500 ' + (11.5 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        ctx.fillText(' Goal', hx + pctW + 2 * g.s, g.top + 82 * g.s);

        // Droplet + "+250ml" directly inside the WebGL2 overlapping crystal pill
        const dx = pl + 13 * g.s * ps;
        ctx.fillStyle = '#0088ff';
        ctx.beginPath();
        ctx.moveTo(dx + 3.5 * g.s, g.pillY - 4.8 * g.s);
        ctx.bezierCurveTo(dx + 7 * g.s, g.pillY, dx + 7 * g.s, g.pillY + 4.4 * g.s, dx + 3.5 * g.s, g.pillY + 4.4 * g.s);
        ctx.bezierCurveTo(dx, g.pillY + 4.4 * g.s, dx, g.pillY, dx + 3.5 * g.s, g.pillY - 4.8 * g.s);
        ctx.fill();

        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = dark ? '#f8fafc' : '#0f172a';
        ctx.font = '700 ' + (12 * g.s * ps).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        ctx.fillText('+250ml', dx + 11 * g.s * ps, g.pillY + 0.5 * g.s);

        ctx.restore();
      });
    `,
  },

  // 42. apple-glass-compass-rose
  {
    slug: 'apple-glass-compass-rose',
    section: 'apple',
    group: 'apple-widgets',
    titleZh: '苹果液态玻璃光学罗盘方位盘',
    titleEn: 'Optical Compass Rose',
    summaryZh: '纯白精密 360° 液态玻璃罗盘，配备 12 点钟方向 WebGL2 光学读数胶囊、红北标刻度环与惯性阻尼方位读数。',
    summaryEn: 'Pearlescent 360-degree crystal compass dial with a 12-o-clock WebGL2 optical lubber capsule, crimson north index, and damped heading readout.',
    tags: ['液态玻璃', '苹果风', 'WebGL2'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '北向强调色', labelEn: 'North Accent', type: 'color', defaultValue: '#ff383c' },
      { key: 'refract', labelZh: '折射强度', labelEn: 'Refraction', type: 'range', defaultValue: 0.024, min: 0.01, max: 0.055, step: 0.002 },
      { key: 'dispersion', labelZh: '色散强度', labelEn: 'Dispersion', type: 'range', defaultValue: 0.004, min: 0.001, max: 0.012, step: 0.001 },
    ],
    designNotes: {
      intentZh: '以极简纯白画廊风格重塑 iOS 指南针，顶部 12 点钟横向液态玻璃放大胶囊与中心极简度数读数形成精密光学层次。',
      intentEn: 'Reinterprets the iOS Compass on a pure gallery stage with a 12-o-clock liquid-glass lubber lens and minimalist central degree readout.',
      useCasesZh: ['导航与户外仪表盘', '空间方向传感可视化', '旋转角度精密拨盘'],
      useCasesEn: ['Navigation and outdoor telemetry', 'Spatial orientation visualizers', 'Rotary angle selectors'],
      engineeringZh: ['双 WebGL2 玻璃原语：圆形精密表盘 + 顶部 12 点放大胶囊', '72 格旋转刻度与保持直立的 N/E/S/W 方位字标', '支持横向或圆周拖拽驱动阻尼惯性旋转'],
      engineeringEn: ['Dual WebGL2 SDF primitives for circular dial and top lubber magnifier', '72-tick rotating compass rose with upright N/E/S/W cardinal labels', 'Inertial drag scrubbing with multi-heading idle sweep'],
    },
    html: `<div class="lg-wrap"><canvas class="gl-canvas" id="gl"></canvas><canvas class="fg-canvas" id="fg"></canvas></div>`,
    css: `
      .lg-wrap { position: relative; width: 100%; height: 100%; overflow: hidden; }
      .gl-canvas, .fg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
      .gl-canvas { cursor: grab; touch-action: none; }
      .gl-canvas.dragging { cursor: grabbing; }
      .fg-canvas { pointer-events: none; }
    `,
    js: `
      const glCanvas = document.getElementById('gl');
      const fgCanvas = document.getElementById('fg');
      const fgCtx = fgCanvas.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(glCanvas);
      const idle = FORMA.createIdleController(stage, 2600);

      // Start at 350° N so the crimson North pointer refracts vividly inside the 12-o'clock crystal lens
      const headingSpring = new FORMA.Spring(350, { stiffness: 105, damping: 17 });
      const hoverSpring = new FORMA.Spring(0, { stiffness: 200, damping: 24 });
      let dims = surface.resize();
      let dragging = false;
      let lastX = 0;
      let pointerX = 0, pointerY = 0;

      function syncFg() {
        dims = surface.resize();
        fgCanvas.width = Math.max(1, Math.round(dims.width * dims.dpr));
        fgCanvas.height = Math.max(1, Math.round(dims.height * dims.dpr));
      }
      syncFg();

      const ro = new ResizeObserver(syncFg);
      ro.observe(glCanvas);

      const cardinals = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];

      glCanvas.addEventListener('pointerdown', (e) => {
        dragging = true;
        lastX = e.clientX;
        glCanvas.classList.add('dragging');
        glCanvas.setPointerCapture(e.pointerId);
        idle.markInput();
      });
      glCanvas.addEventListener('pointermove', (e) => {
        const rect = glCanvas.getBoundingClientRect();
        pointerX = e.clientX - rect.left;
        pointerY = e.clientY - rect.top;
        hoverSpring.set(1);
        if (!dragging) return;
        idle.markInput();
        const dx = e.clientX - lastX;
        lastX = e.clientX;
        headingSpring.set(headingSpring.target - dx * 0.72);
      });
      glCanvas.addEventListener('pointerleave', () => {
        if (!dragging) hoverSpring.set(0);
      });
      function endDrag() {
        dragging = false;
        glCanvas.classList.remove('dragging');
      }
      glCanvas.addEventListener('pointerup', endDrag);
      glCanvas.addEventListener('pointercancel', endDrag);

      function drawRose(ctx, cx, cy, R, s, normDeg, accent, dark) {
        // Horological pearlescent dial face with subtle outer bevel recess
        const face = ctx.createRadialGradient(cx, cy - R * 0.22, R * 0.08, cx, cy, R);
        if (dark) {
          face.addColorStop(0, '#1c212e');
          face.addColorStop(0.74, '#141822');
          face.addColorStop(1, '#0d1018');
        } else {
          face.addColorStop(0, '#ffffff');
          face.addColorStop(0.70, '#f9fafc');
          face.addColorStop(0.90, '#eff2f7');
          face.addColorStop(1, '#e3e8f0');
        }
        ctx.fillStyle = face;
        ctx.beginPath();
        ctx.arc(cx, cy, R - 2.0 * s, 0, Math.PI * 2);
        ctx.fill();

        // Recessed inner dial dish ring
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.06)';
        ctx.lineWidth = 1.1 * s;
        ctx.beginPath();
        ctx.arc(cx, cy, R - 22 * s, 0, Math.PI * 2);
        ctx.stroke();

        // Rotating 360° high-contrast degree ticks & upright cardinal markers
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate((-normDeg * Math.PI) / 180);

        for (let d = 0; d < 360; d += 5) {
          const rad = ((d - 90) * Math.PI) / 180;
          const isNorth = d === 0;
          const isCard = d % 90 === 0;
          const isMajor = d % 30 === 0;
          const rOut = R - 6 * s;
          const tickLen = isCard ? 16 * s : (isMajor ? 11.5 * s : 6.2 * s);
          const rIn = rOut - tickLen;

          ctx.strokeStyle = isNorth
            ? accent
            : (isCard
              ? (dark ? 'rgba(255,255,255,0.92)' : '#0f172a')
              : (isMajor
                ? (dark ? 'rgba(255,255,255,0.62)' : '#334155')
                : (dark ? 'rgba(255,255,255,0.28)' : '#94a3b8')));
          ctx.lineWidth = (isNorth ? 3.2 : (isCard ? 2.0 : (isMajor ? 1.5 : 1.0))) * s;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(Math.cos(rad) * rIn, Math.sin(rad) * rIn);
          ctx.lineTo(Math.cos(rad) * rOut, Math.sin(rad) * rOut);
          ctx.stroke();

          if (isCard) {
            const lblR = R - 36 * s;
            const lx = Math.cos(rad) * lblR;
            const ly = Math.sin(rad) * lblR;
            ctx.save();
            ctx.translate(lx, ly);
            ctx.rotate((normDeg * Math.PI) / 180);
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            const lbl = d === 0 ? 'N' : (d === 90 ? 'E' : (d === 180 ? 'S' : 'W'));
            ctx.fillStyle = isNorth ? accent : (dark ? '#f1f5f9' : '#0f172a');
            ctx.font = '700 ' + (13.5 * s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
            ctx.fillText(lbl, 0, 0);
            ctx.restore();
          }
        }

        // Vivid crimson north pointer triangle at outer rim (refracts inside top lubber lens!)
        ctx.fillStyle = accent;
        ctx.beginPath();
        ctx.moveTo(0, -(R - 1 * s));
        ctx.lineTo(-7.2 * s, -(R - 15 * s));
        ctx.lineTo(7.2 * s, -(R - 15 * s));
        ctx.closePath();
        ctx.fill();

        ctx.restore();
      }

      const idleTargets = [350, 394, 475, 590];

      FORMA.createLoop(({ dt, elapsed }) => {
        const w = dims.width, h = dims.height;
        const s = Math.min(w / 640, h / 400);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const R = 116 * s;
        const dark = FORMA.theme === 'dark';
        const stageBg = dark ? '#090b10' : '#efeff4';
        if (document.body.style.backgroundColor !== stageBg) {
          document.body.style.backgroundColor = stageBg;
        }
        const accent = String(FORMA.params.accent || '#ff383c');

        if (idle.idle) {
          if (elapsed < 1.45) {
            headingSpring.set(350);
          } else {
            const tIdle = elapsed - 1.45;
            const cyc = (tIdle / 2.2) % idleTargets.length;
            const idx = (Math.floor(cyc) + 1) % idleTargets.length;
            headingSpring.set(idleTargets[idx]);
          }
        }

        const rawDeg = headingSpring.step(dt);
        const hAmt = hoverSpring.step(dt);
        const normDeg = ((rawDeg % 360) + 360) % 360;
        const dispDeg = Math.round(normDeg) % 360;
        const card = cardinals[Math.round(normDeg / 45) % 8];
        const northDist = Math.min(normDeg, 360 - normDeg);
        const nearNorth = FORMA.clamp(1 - northDist / 28, 0, 1);

        const capW = 54 * s;
        const capH = 26 * s;
        const capY = cy - R + 10 * s;
        const refractBase = Number(FORMA.params.refract ?? 0.024) / 0.024;
        const dispBase = Number(FORMA.params.dispersion ?? 0.004) / 0.004;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = stageBg;
          ctx.fillRect(0, 0, bw, bh);
          drawRose(ctx, cx, cy, R, s, normDeg, accent, dark);
        });

        surface.renderLayers([
          {
            x: cx, y: capY, w: capW, h: capH, r: capH * 0.5,
            refract: 22 * s * refractBase,
            dispersion: 0.24 * dispBase,
            frost: 0.0,
            bevel: 11 * s,
            tintAlpha: dark ? 0.14 : 0.22,
            rimOutline: 0.34,
            shadowScale: 0.65,
            convexMag: 0.36,
            glowColor: accent,
            glowStrength: nearNorth * 0.38,
          },
          {
            x: cx, y: cy, r: R, circle: true,
            refract: 14 * s * refractBase,
            dispersion: 0.12 * dispBase,
            frost: 0.6,
            bevel: 18 * s,
            tintAlpha: dark ? 0.12 : 0.22,
            rimOutline: 0.32,
            shadowScale: 1.0,
            glowColor: accent,
            glowStrength: nearNorth * 0.18,
            lightX: pointerX || cx,
            lightY: pointerY || cy,
            lightR: 110 * s,
            lightAlpha: hAmt * 0.55,
          },
        ], { dark, shadowMul: 1.0, shadowY: 10 * s });

        const ctx = fgCtx;
        ctx.save();
        ctx.setTransform(dims.dpr, 0, 0, dims.dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);

        // Crisp compass face clipped outside the top WebGL2 lubber lens so the lens optically magnifies & refracts the crimson North arrow
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, R + 2 * s, 0, Math.PI * 2);
        ctx.roundRect(cx - capW * 0.5 + 1, capY - capH * 0.5 + 1, capW - 2, capH - 2, capH * 0.5);
        ctx.clip('evenodd');
        drawRose(ctx, cx, cy, R, s, normDeg, accent, dark);
        ctx.restore();

        // Outer metallic-glass bezel ring
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.20)' : 'rgba(255,255,255,0.96)';
        ctx.lineWidth = 2.4 * s;
        ctx.beginPath();
        ctx.arc(cx, cy, R - 1.2 * s, 0, Math.PI * 2);
        ctx.stroke();

        // Subtle inner hair circle framing central heading
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.06)';
        ctx.lineWidth = 1 * s;
        ctx.beginPath();
        ctx.arc(cx, cy, R * 0.44, 0, Math.PI * 2);
        ctx.stroke();

        // Crisp fixed red lubber index needle inside top WebGL2 crystal pill
        ctx.strokeStyle = accent;
        ctx.lineWidth = 2.0 * s;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx, capY - 6.5 * s);
        ctx.lineTo(cx, capY + 6.5 * s);
        ctx.stroke();

        // Center readout: "350° N" / "35° NE"
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const degText = dispDeg + '°';
        ctx.font = '700 ' + (24 * s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
        const dw = ctx.measureText(degText).width;
        ctx.font = '700 ' + (13 * s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        const cwTxt = ctx.measureText(card).width;
        const totalW = dw + 5 * s + cwTxt;
        const startX = cx - totalW * 0.5;

        ctx.textAlign = 'left';
        ctx.fillStyle = dark ? '#ffffff' : '#0f172a';
        ctx.font = '700 ' + (24 * s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
        ctx.fillText(degText, startX, cy + 1 * s);

        ctx.fillStyle = card === 'N' ? accent : (dark ? 'rgba(226,232,240,0.58)' : '#94a3b8');
        ctx.font = '700 ' + (13 * s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        ctx.fillText(card, startX + dw + 5 * s, cy + 1.5 * s);

        ctx.restore();
      });
    `,
  },

  // 43. apple-glass-eta-pill
  {
    slug: 'apple-glass-eta-pill',
    section: 'apple',
    group: 'apple-widgets',
    titleZh: '苹果地图液态玻璃实时路线胶囊',
    titleEn: 'Apple Maps Live ETA Pill',
    summaryZh: '悬浮液态玻璃实时到达卡片与独立交通方式玻璃坞，集成点状路线进度指针与 Drive / Walk / Transit 弹簧切换。',
    summaryEn: 'Floating crystal ETA card paired with a separate Drive/Walk/Transit glass mode dock and animated dotted route progress tracker.',
    tags: ['液态玻璃', '苹果风', 'WebGL2'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '路线导航色', labelEn: 'Route Accent', type: 'color', defaultValue: '#0088ff' },
      { key: 'refract', labelZh: '折射强度', labelEn: 'Refraction', type: 'range', defaultValue: 0.022, min: 0.01, max: 0.055, step: 0.002 },
      { key: 'dispersion', labelZh: '色散强度', labelEn: 'Dispersion', type: 'range', defaultValue: 0.003, min: 0.001, max: 0.012, step: 0.001 },
    ],
    designNotes: {
      intentZh: '以纯白画廊苹果地图悬浮胶囊为基准，将主 ETA 路线卡与底部三模式交通切换坞分离呈现轻盈层次感。',
      intentEn: 'Models a clean Apple Maps ETA card above a detached 3-mode transit dock with spring-animated sliding active glass capsule.',
      useCasesZh: ['地图实时导航悬浮卡', '锁屏行程 Live Activity', '多模式出行时间对比组件'],
      useCasesEn: ['Live navigation floating cards', 'Lock-screen Live Activity transit pills', 'Multi-modal travel ETA selectors'],
      engineeringZh: ['双 WebGL2 玻璃原语：顶部 ETA 卡片 + 底部滑动交通模式胶囊', '实时点状路径进度与行进方向箭头平滑推进', '支持点击 Drive / Walk / Transit 切换时间、距离与路线标签'],
      engineeringEn: ['Dual WebGL2 SDF glass surfaces for main ETA card and sliding active mode pill', 'Live dotted route progress track with advancing directional arrow', 'Interactive Drive / Walk / Transit mode switching with spring ETA interpolation'],
    },
    html: `<div class="lg-wrap"><canvas class="gl-canvas" id="gl"></canvas><canvas class="fg-canvas" id="fg"></canvas></div>`,
    css: `
      .lg-wrap { position: relative; width: 100%; height: 100%; overflow: hidden; }
      .gl-canvas, .fg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
      .gl-canvas { cursor: pointer; touch-action: none; }
      .fg-canvas { pointer-events: none; }
    `,
    js: `
      const glCanvas = document.getElementById('gl');
      const fgCanvas = document.getElementById('fg');
      const fgCtx = fgCanvas.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(glCanvas);
      const idle = FORMA.createIdleController(stage, 2800);

      const modes = [
        { key: 'drive', label: 'Drive', min: 14, km: 6.4, badge: 'Fastest · I-280', color: '#0088ff' },
        { key: 'walk', label: 'Walk', min: 46, km: 4.1, badge: 'Scenic · Tantau', color: '#22c55e' },
        { key: 'transit', label: 'Transit', min: 26, km: 6.8, badge: 'Line 53 · 2 stops', color: '#0088ff' },
      ];

      let activeMode = 2;
      const modeSpring = new FORMA.Spring(2, { stiffness: 220, damping: 23 });
      const etaSpring = new FORMA.Spring(26, { stiffness: 180, damping: 22 });
      const kmSpring = new FORMA.Spring(6.8, { stiffness: 180, damping: 22 });
      const hoverSpring = new FORMA.Spring(0, { stiffness: 200, damping: 24 });
      let dims = surface.resize();
      let pointerX = 0, pointerY = 0;

      function syncFg() {
        dims = surface.resize();
        fgCanvas.width = Math.max(1, Math.round(dims.width * dims.dpr));
        fgCanvas.height = Math.max(1, Math.round(dims.height * dims.dpr));
      }
      syncFg();

      const ro = new ResizeObserver(syncFg);
      ro.observe(glCanvas);

      function getGeom(w, h) {
        const s = Math.min(w / 640, h / 400);
        const cw = 368 * s;
        const ch = 128 * s;
        const cx = w * 0.5;
        const cy = h * 0.5 - 26 * s;
        const left = cx - cw * 0.5;
        const top = cy - ch * 0.5;
        const dockW = 312 * s;
        const dockH = 46 * s;
        const dockX = cx - dockW * 0.5;
        const dockY = top + ch + 16 * s;
        return { s, cw, ch, cx, cy, left, top, cr: 26 * s, dockW, dockH, dockX, dockY };
      }

      function selectMode(idx) {
        activeMode = ((idx % 3) + 3) % 3;
        modeSpring.set(activeMode);
        etaSpring.set(modes[activeMode].min);
        kmSpring.set(modes[activeMode].km);
      }

      glCanvas.addEventListener('pointerdown', (e) => {
        const rect = glCanvas.getBoundingClientRect();
        const px = e.clientX - rect.left;
        const py = e.clientY - rect.top;
        const g = getGeom(dims.width, dims.height);
        idle.markInput();

        if (py >= g.dockY - 8 * g.s && py <= g.dockY + g.dockH + 8 * g.s && px >= g.dockX && px <= g.dockX + g.dockW) {
          const idx = Math.min(2, Math.max(0, Math.floor(((px - g.dockX) / g.dockW) * 3)));
          selectMode(idx);
        } else {
          selectMode(activeMode + 1);
        }
      });
      glCanvas.addEventListener('pointermove', (e) => {
        const rect = glCanvas.getBoundingClientRect();
        pointerX = e.clientX - rect.left;
        pointerY = e.clientY - rect.top;
        hoverSpring.set(1);
      });
      glCanvas.addEventListener('pointerleave', () => { hoverSpring.set(0); });

      function drawModeIcon(ctx, x, y, s, type, col) {
        ctx.save();
        ctx.translate(x, y);
        ctx.fillStyle = col;
        ctx.strokeStyle = col;
        ctx.lineWidth = 1.5 * s;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        if (type === 'drive') {
          ctx.beginPath();
          ctx.roundRect(-6.5 * s, -1.5 * s, 13 * s, 5.2 * s, 2 * s);
          ctx.fill();
          ctx.beginPath();
          ctx.moveTo(-4.8 * s, -1.5 * s);
          ctx.lineTo(-3.1 * s, -5 * s);
          ctx.lineTo(3.1 * s, -5 * s);
          ctx.lineTo(4.8 * s, -1.5 * s);
          ctx.closePath();
          ctx.fill();
          ctx.beginPath();
          ctx.arc(-4 * s, 4.4 * s, 1.6 * s, 0, Math.PI * 2);
          ctx.arc(4 * s, 4.4 * s, 1.6 * s, 0, Math.PI * 2);
          ctx.fill();
        } else if (type === 'walk') {
          ctx.beginPath();
          ctx.arc(0.5 * s, -5.2 * s, 1.8 * s, 0, Math.PI * 2);
          ctx.fill();
          ctx.beginPath();
          ctx.moveTo(0.2 * s, -2.5 * s);
          ctx.lineTo(-0.8 * s, 1.4 * s);
          ctx.lineTo(-3.4 * s, 5.4 * s);
          ctx.moveTo(-0.4 * s, 1.0 * s);
          ctx.lineTo(2.4 * s, 5.4 * s);
          ctx.moveTo(-3.2 * s, 0.2 * s);
          ctx.lineTo(0.1 * s, -1.6 * s);
          ctx.lineTo(3.1 * s, 0.6 * s);
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.roundRect(-5.2 * s, -5.6 * s, 10.4 * s, 9.6 * s, 2.2 * s);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(-4.5 * s, -0.5 * s);
          ctx.lineTo(4.5 * s, -0.5 * s);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(-2.5 * s, 1.8 * s, 1.1 * s, 0, Math.PI * 2);
          ctx.arc(2.5 * s, 1.8 * s, 1.1 * s, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      const idleModes = [2, 0, 1];
      let lastIdleIdx = -1;

      FORMA.createLoop(({ dt, elapsed }) => {
        const w = dims.width, h = dims.height;
        const g = getGeom(w, h);
        const dark = FORMA.theme === 'dark';
        const stageBg = dark ? '#090b10' : '#ffffff';
        if (document.body.style.backgroundColor !== stageBg) {
          document.body.style.backgroundColor = stageBg;
        }

        if (idle.idle) {
          if (elapsed < 1.45) {
            if (activeMode !== 2) selectMode(2);
            lastIdleIdx = -1;
          } else {
            const step = Math.floor((elapsed - 1.45) / 2.2) % idleModes.length;
            const targetIdx = (step + 1) % idleModes.length;
            if (targetIdx !== lastIdleIdx) {
              selectMode(idleModes[targetIdx]);
              lastIdleIdx = targetIdx;
            }
          }
        } else {
          lastIdleIdx = -1;
        }

        const mPos = FORMA.clamp(modeSpring.step(dt), 0, 2);
        const etaVal = Math.max(1, Math.round(etaSpring.step(dt)));
        const kmVal = Math.max(0.5, kmSpring.step(dt));
        const hAmt = hoverSpring.step(dt);
        const curMode = modes[Math.round(mPos)];
        const accent = curMode.key === 'walk' ? curMode.color : String(FORMA.params.accent || curMode.color);

        const cellW = g.dockW / 3;
        const activePillW = cellW - 6 * g.s;
        const activePillH = g.dockH - 8 * g.s;
        const activePillX = g.dockX + (mPos + 0.5) * cellW;
        const activePillY = g.dockY + g.dockH * 0.5;
        const refractBase = Number(FORMA.params.refract ?? 0.022) / 0.022;
        const dispBase = Number(FORMA.params.dispersion ?? 0.003) / 0.003;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = stageBg;
          ctx.fillRect(0, 0, bw, bh);

          const aura = ctx.createRadialGradient(g.cx, g.cy, 20 * g.s, g.cx, g.cy, g.cw * 0.58);
          aura.addColorStop(0, accent + (dark ? '26' : '0e'));
          aura.addColorStop(0.55, accent + (dark ? '0c' : '04'));
          aura.addColorStop(1, accent + '00');
          ctx.fillStyle = aura;
          ctx.fillRect(0, 0, bw, bh);

          ctx.fillStyle = dark ? 'rgba(255,255,255,0.07)' : 'rgba(15,23,42,0.05)';
          ctx.beginPath();
          ctx.roundRect(g.dockX, g.dockY, g.dockW, g.dockH, g.dockH * 0.5);
          ctx.fill();
        });

        surface.renderLayers([
          {
            x: activePillX, y: activePillY, w: activePillW, h: activePillH, r: activePillH * 0.5,
            refract: 16 * g.s * refractBase,
            dispersion: 0.14 * dispBase,
            frost: 0.6,
            bevel: 12 * g.s,
            tintAlpha: dark ? 0.26 : 0.86,
            rimOutline: 0.30,
            shadowScale: 0.62,
            convexMag: 0.10,
            glowColor: accent,
            glowStrength: 0.14,
          },
          {
            x: g.cx, y: g.cy, w: g.cw, h: g.ch, r: g.cr,
            refract: 18 * g.s * refractBase,
            dispersion: 0.14 * dispBase,
            frost: 2.2,
            bevel: 20 * g.s,
            tintAlpha: dark ? 0.20 : 0.84,
            rimOutline: 0.28,
            shadowScale: 1.02,
            glowColor: accent,
            glowStrength: dark ? 0.32 : 0.14,
            lightX: pointerX || g.cx,
            lightY: pointerY || g.cy,
            lightR: 130 * g.s,
            lightAlpha: hAmt * 0.65,
          },
        ], { dark, shadowMul: 1.0, shadowY: 10 * g.s });

        const ctx = fgCtx;
        ctx.save();
        ctx.setTransform(dims.dpr, 0, 0, dims.dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);

        // Top-left pin icon + "Apple Park"
        const padX = 24 * g.s;
        const lx = g.left + padX;
        const hy = g.top + 31 * g.s;

        ctx.fillStyle = accent;
        ctx.beginPath();
        ctx.arc(lx + 5 * g.s, hy - 1.5 * g.s, 4.2 * g.s, Math.PI, 0);
        ctx.lineTo(lx + 5 * g.s, hy + 5.6 * g.s);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(lx + 5 * g.s, hy - 1.5 * g.s, 1.6 * g.s, 0, Math.PI * 2);
        ctx.fill();

        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = dark ? '#f8fafc' : '#0f172a';
        ctx.font = '700 ' + (14.5 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        ctx.fillText('Apple Park', lx + 16 * g.s, hy + 0.5 * g.s);

        // Top-right badge pill
        ctx.font = '600 ' + (11 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        const bw = ctx.measureText(curMode.badge).width + 20 * g.s;
        const bh = 23 * g.s;
        const bx = g.left + g.cw - padX - bw;
        const by = hy - bh * 0.5;
        ctx.fillStyle = accent + (dark ? '2c' : '18');
        ctx.beginPath();
        ctx.roundRect(bx, by, bw, bh, bh * 0.5);
        ctx.fill();

        ctx.textAlign = 'center';
        ctx.fillStyle = accent;
        ctx.fillText(curMode.badge, bx + bw * 0.5, hy + 0.5 * g.s);

        // Middle ETA row: "26 min" + "6.8 km"
        const my = g.top + 70 * g.s;
        ctx.textAlign = 'left';
        ctx.fillStyle = dark ? '#ffffff' : '#0f172a';
        ctx.font = '700 ' + (29 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
        const etaStr = etaVal + ' min';
        ctx.fillText(etaStr, lx, my);
        const ew = ctx.measureText(etaStr).width;

        ctx.fillStyle = dark ? 'rgba(226,232,240,0.52)' : '#94a3b8';
        ctx.font = '500 ' + (13.5 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        ctx.fillText(kmVal.toFixed(1) + ' km', lx + ew + 12 * g.s, my + 2 * g.s);

        // Bottom dotted route progress bar with moving pointer arrow
        const ry = g.top + 101 * g.s;
        const rStart = lx + 4 * g.s;
        const rEnd = g.left + g.cw - padX - 4 * g.s;
        const rLen = rEnd - rStart;
        const prog = 0.24 + ((Math.max(0, elapsed) * 0.14) % 0.62);
        const curX = rStart + prog * rLen;

        ctx.save();
        ctx.setLineDash([4 * g.s, 4 * g.s]);
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.16)' : '#cbd5e1';
        ctx.lineWidth = 2.4 * g.s;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(curX + 10 * g.s, ry);
        ctx.lineTo(rEnd - 6 * g.s, ry);
        ctx.stroke();

        ctx.setLineDash([6 * g.s, 3.5 * g.s]);
        ctx.strokeStyle = accent;
        ctx.lineWidth = 2.8 * g.s;
        ctx.beginPath();
        ctx.moveTo(rStart + 5 * g.s, ry);
        ctx.lineTo(curX - 10 * g.s, ry);
        ctx.stroke();
        ctx.restore();

        ctx.fillStyle = accent;
        ctx.beginPath();
        ctx.arc(rStart, ry, 4.2 * g.s, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#22c55e';
        ctx.beginPath();
        ctx.arc(rEnd, ry, 4.2 * g.s, 0, Math.PI * 2);
        ctx.fill();

        ctx.save();
        ctx.shadowColor = accent + '44';
        ctx.shadowBlur = 8 * g.s;
        ctx.fillStyle = dark ? '#1e293b' : '#ffffff';
        ctx.beginPath();
        ctx.arc(curX, ry, 8.5 * g.s, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        ctx.strokeStyle = accent + '55';
        ctx.lineWidth = 1.2 * g.s;
        ctx.stroke();

        ctx.fillStyle = accent;
        ctx.beginPath();
        ctx.moveTo(curX + 4 * g.s, ry);
        ctx.lineTo(curX - 2.6 * g.s, ry - 3.6 * g.s);
        ctx.lineTo(curX - 1.2 * g.s, ry);
        ctx.lineTo(curX - 2.6 * g.s, ry + 3.6 * g.s);
        ctx.closePath();
        ctx.fill();

        // Subtle recessed dock border outside the WebGL2 active pill
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 0, w, h);
        ctx.roundRect(activePillX - activePillW * 0.5, activePillY - activePillH * 0.5, activePillW, activePillH, activePillH * 0.5);
        ctx.clip('evenodd');
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.05)';
        ctx.lineWidth = 1 * g.s;
        ctx.beginPath();
        ctx.roundRect(g.dockX, g.dockY, g.dockW, g.dockH, g.dockH * 0.5);
        ctx.stroke();
        ctx.restore();

        // 3 Mode items: Drive / Walk / Transit
        for (let i = 0; i < 3; i++) {
          const itemCx = g.dockX + (i + 0.5) * cellW;
          const isAct = Math.abs(mPos - i) < 0.5;
          const col = isAct ? accent : (dark ? 'rgba(226,232,240,0.62)' : '#64748b');
          ctx.font = (isAct ? '700 ' : '600 ') + (12.5 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          const lw = ctx.measureText(modes[i].label).width;
          const totalItemW = 16 * g.s + lw;
          const ix = itemCx - totalItemW * 0.5 + 6 * g.s;

          drawModeIcon(ctx, ix, activePillY, g.s, modes[i].key, col);
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = col;
          ctx.fillText(modes[i].label, ix + 11 * g.s, activePillY + 0.5 * g.s);
        }

        ctx.restore();
      });
    `,
  },

  // 44. apple-glass-weather-hourly
  {
    slug: 'apple-glass-weather-hourly',
    section: 'apple',
    group: 'apple-widgets',
    titleZh: '苹果天气液态玻璃逐时温度曲线放大镜',
    titleEn: 'Weather Hourly Temp Curve Loupe',
    summaryZh: '悬浮液态玻璃逐时天气卡片，搭载暖橙至冰蓝温度折线、7 时刻天气图标栏与沿曲线滑行的 WebGL2 凸镜放大珠。',
    summaryEn: 'Floating crystal hourly weather card with a warm-to-cool temperature curve, 7-hour icon strip, and a sliding WebGL2 convex magnifier bead.',
    tags: ['液态玻璃', '苹果风', 'WebGL2', '光学放大镜'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '曲线暖光色', labelEn: 'Warm Curve Accent', type: 'color', defaultValue: '#f59e0b' },
      { key: 'refract', labelZh: '放大镜折射', labelEn: 'Magnification', type: 'range', defaultValue: 0.032, min: 0.012, max: 0.06, step: 0.002 },
      { key: 'dispersion', labelZh: '色散强度', labelEn: 'Dispersion', type: 'range', defaultValue: 0.006, min: 0.001, max: 0.014, step: 0.001 },
    ],
    designNotes: {
      intentZh: '构建极简画廊风苹果天气逐时卡，用物理 WebGL2 凸镜珠在暖橙到天蓝的温度趋势线上滑行并实时放大焦点节点。',
      intentEn: 'Pairs a gallery-grade Apple Weather hourly curve with a sliding WebGL2 convex loupe bead magnifying each hour datum along the spline.',
      useCasesZh: ['天气逐时预报组件', '金融与健康折线图放大探针', '交互式时间轴图表'],
      useCasesEn: ['Hourly weather forecast widgets', 'Interactive line-chart magnifier probes', 'Timeline telemetry cards'],
      engineeringZh: ['7 时刻连续温度曲线（12P–6P）与暖橙到冰蓝双段渐变', '双 WebGL2 玻璃原语：悬浮主卡片 + 贴合曲线的圆形光学放大珠', '独立 DPR2 前景绘制太阳/多云/阴天矢量图标与胶囊高亮'],
      engineeringEn: ['7-hour temperature curve (12P-6P) with warm-amber to sky-blue gradient', 'Dual WebGL2 SDF primitives for main card and curve-locked circular loupe', 'Crisp DPR2 foreground SF-style weather icons and active hour pill'],
    },
    html: `<div class="lg-wrap"><canvas class="gl-canvas" id="gl"></canvas><canvas class="fg-canvas" id="fg"></canvas></div>`,
    css: `
      .lg-wrap { position: relative; width: 100%; height: 100%; overflow: hidden; }
      .gl-canvas, .fg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
      .gl-canvas { cursor: ew-resize; touch-action: none; }
      .fg-canvas { pointer-events: none; }
    `,
    js: `
      const glCanvas = document.getElementById('gl');
      const fgCanvas = document.getElementById('fg');
      const fgCtx = fgCanvas.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(glCanvas);
      const idle = FORMA.createIdleController(stage, 2600);

      const slots = [
        { short: '12P', full: '12 PM', temp: 19, cond: 'Sunny', icon: 'sun' },
        { short: '1P', full: '1 PM', temp: 21, cond: 'Sunny', icon: 'sun' },
        { short: '2P', full: '2 PM', temp: 22, cond: 'Mostly Sunny', icon: 'partly' },
        { short: '3P', full: '3 PM', temp: 23, cond: 'Partly Cloudy', icon: 'partly' },
        { short: '4P', full: '4 PM', temp: 21, cond: 'Partly Cloudy', icon: 'partly' },
        { short: '5P', full: '5 PM', temp: 19, cond: 'Cloudy', icon: 'cloud' },
        { short: '6P', full: '6 PM', temp: 17, cond: 'Cloudy', icon: 'cloud' },
      ];

      // Start at 12P (19° Sunny · 12 PM), track pointer hover & drag smoothly along the spline
      const idxSpring = new FORMA.Spring(0, { stiffness: 175, damping: 22 });
      const hoverSpring = new FORMA.Spring(0, { stiffness: 200, damping: 24 });
      let dims = surface.resize();
      let dragging = false;
      let pointerX = 0, pointerY = 0;

      function syncFg() {
        dims = surface.resize();
        fgCanvas.width = Math.max(1, Math.round(dims.width * dims.dpr));
        fgCanvas.height = Math.max(1, Math.round(dims.height * dims.dpr));
      }
      syncFg();

      const ro = new ResizeObserver(syncFg);
      ro.observe(glCanvas);

      function getGeom(w, h) {
        const s = Math.min(w / 640, h / 400);
        const cw = 396 * s;
        const ch = 208 * s;
        const cx = w * 0.5;
        const cy = h * 0.5;
        const left = cx - cw * 0.5;
        const top = cy - ch * 0.5;
        const padX = 32 * s;
        const plotL = left + padX;
        const plotW = cw - padX * 2;
        const plotT = top + 64 * s;
        const plotB = top + 132 * s;
        return { s, cw, ch, cx, cy, left, top, cr: 28 * s, plotL, plotW, plotT, plotB };
      }

      function sampleTemp(u) {
        const cl = FORMA.clamp(u, 0, slots.length - 1);
        const i = Math.min(slots.length - 2, Math.floor(cl));
        const f = cl - i;
        return FORMA.lerp(slots[i].temp, slots[i + 1].temp, f);
      }

      function tempToY(t, g) {
        const norm = (t - 15.5) / 9.2;
        return FORMA.lerp(g.plotB, g.plotT, FORMA.clamp(norm, 0, 1));
      }

      function setFromClientX(clientX) {
        const rect = glCanvas.getBoundingClientRect();
        const g = getGeom(dims.width, dims.height);
        const norm = FORMA.clamp((clientX - rect.left - g.plotL) / g.plotW, 0, 1);
        idxSpring.set(norm * (slots.length - 1));
      }

      glCanvas.addEventListener('pointerdown', (e) => {
        dragging = true;
        glCanvas.setPointerCapture(e.pointerId);
        idle.markInput();
        setFromClientX(e.clientX);
      });
      glCanvas.addEventListener('pointermove', (e) => {
        const rect = glCanvas.getBoundingClientRect();
        pointerX = e.clientX - rect.left;
        pointerY = e.clientY - rect.top;
        const g = getGeom(dims.width, dims.height);
        const inside = pointerX >= g.left && pointerX <= g.left + g.cw && pointerY >= g.top && pointerY <= g.top + g.ch;
        hoverSpring.set(inside ? 1 : 0);
        if (dragging || inside) {
          idle.markInput();
          setFromClientX(e.clientX);
        }
      });
      glCanvas.addEventListener('pointerleave', () => {
        if (!dragging) hoverSpring.set(0);
      });
      glCanvas.addEventListener('pointerup', () => { dragging = false; });
      glCanvas.addEventListener('pointercancel', () => { dragging = false; });

      function drawWeatherIcon(ctx, x, y, r, type, dark) {
        ctx.save();
        ctx.translate(x, y);
        if (type === 'sun' || type === 'partly') {
          const sx = type === 'partly' ? -r * 0.25 : 0;
          const sy = type === 'partly' ? -r * 0.22 : 0;
          const sr = type === 'partly' ? r * 0.42 : r * 0.48;
          ctx.fillStyle = '#f59e0b';
          ctx.strokeStyle = '#f59e0b';
          ctx.lineWidth = Math.max(1.1, r * 0.16);
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.arc(sx, sy, sr, 0, Math.PI * 2);
          ctx.fill();
          for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(sx + Math.cos(a) * (sr * 1.45), sy + Math.sin(a) * (sr * 1.45));
            ctx.lineTo(sx + Math.cos(a) * (sr * 2.0), sy + Math.sin(a) * (sr * 2.0));
            ctx.stroke();
          }
        }
        if (type === 'partly' || type === 'cloud') {
          const cy = type === 'partly' ? r * 0.28 : r * 0.12;
          const cx = type === 'partly' ? r * 0.18 : 0;
          const cr = type === 'partly' ? r * 0.56 : r * 0.66;
          ctx.fillStyle = dark ? '#94a3b8' : '#94a3b8';
          ctx.beginPath();
          ctx.arc(cx - cr * 0.48, cy + cr * 0.1, cr * 0.48, 0, Math.PI * 2);
          ctx.arc(cx + cr * 0.06, cy - cr * 0.12, cr * 0.62, 0, Math.PI * 2);
          ctx.arc(cx + cr * 0.62, cy + cr * 0.14, cr * 0.44, 0, Math.PI * 2);
          ctx.roundRect(cx - cr * 0.94, cy + cr * 0.05, cr * 1.98, cr * 0.52, cr * 0.26);
          ctx.fill();
        }
        ctx.restore();
      }

      function drawCurve(ctx, g, warmHex, dark) {
        const pts = slots.map((sl, i) => ({
          x: g.plotL + (i / (slots.length - 1)) * g.plotW,
          y: tempToY(sl.temp, g),
        }));

        // Soft warm-to-cool area fill
        ctx.beginPath();
        ctx.moveTo(pts[0].x, g.plotB + 12 * g.s);
        for (let i = 0; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
        ctx.lineTo(pts[pts.length - 1].x, g.plotB + 12 * g.s);
        ctx.closePath();
        const areaGrad = ctx.createLinearGradient(g.plotL, g.plotT, g.plotL + g.plotW, g.plotB + 10 * g.s);
        areaGrad.addColorStop(0.0, warmHex + (dark ? '34' : '26'));
        areaGrad.addColorStop(0.55, warmHex + (dark ? '22' : '1c'));
        areaGrad.addColorStop(0.75, '#0ea5e920');
        areaGrad.addColorStop(1.0, '#0ea5e905');
        ctx.fillStyle = areaGrad;
        ctx.fill();

        // Warm-to-cool line stroke
        const lineGrad = ctx.createLinearGradient(g.plotL, 0, g.plotL + g.plotW, 0);
        lineGrad.addColorStop(0.0, warmHex);
        lineGrad.addColorStop(0.52, warmHex);
        lineGrad.addColorStop(0.68, '#0ea5e9');
        lineGrad.addColorStop(1.0, '#2563eb');
        ctx.strokeStyle = lineGrad;
        ctx.lineWidth = 3.0 * g.s;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        for (let i = 0; i < pts.length; i++) {
          if (i === 0) ctx.moveTo(pts[i].x, pts[i].y); else ctx.lineTo(pts[i].x, pts[i].y);
        }
        ctx.stroke();

        // Crisp hollow nodes at each hour
        for (let i = 0; i < pts.length; i++) {
          const col = i <= 3 ? warmHex : (i === 4 ? '#0ea5e9' : '#2563eb');
          ctx.fillStyle = dark ? '#181c28' : '#ffffff';
          ctx.strokeStyle = col;
          ctx.lineWidth = 2.0 * g.s;
          ctx.beginPath();
          ctx.arc(pts[i].x, pts[i].y, 3.8 * g.s, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
      }

      const idleStops = [0, 1, 3, 5];

      FORMA.createLoop(({ dt, elapsed }) => {
        const w = dims.width, h = dims.height;
        const g = getGeom(w, h);
        const dark = FORMA.theme === 'dark';
        const stageBg = dark ? '#090b10' : '#efeff4';
        if (document.body.style.backgroundColor !== stageBg) {
          document.body.style.backgroundColor = stageBg;
        }
        const warmHex = String(FORMA.params.accent || '#f59e0b');

        if (idle.idle) {
          if (elapsed < 1.45) {
            idxSpring.set(0);
          } else {
            const tIdle = elapsed - 1.45;
            const cyc = (tIdle / 2.0) % idleStops.length;
            const idx = (Math.floor(cyc) + 1) % idleStops.length;
            idxSpring.set(idleStops[idx]);
          }
        }

        const u = FORMA.clamp(idxSpring.step(dt), 0, slots.length - 1);
        const hAmt = hoverSpring.step(dt);
        const nearIdx = Math.round(u);
        const curSlot = slots[nearIdx];
        const curTemp = sampleTemp(u);
        const activeX = g.plotL + (u / (slots.length - 1)) * g.plotW;
        const activeY = tempToY(curTemp, g);
        const isWarm = u <= 3.5;
        const activeCol = isWarm ? warmHex : '#0ea5e9';
        const loupeR = 20 * g.s;
        const refractBase = Number(FORMA.params.refract ?? 0.032) / 0.032;
        const dispBase = Number(FORMA.params.dispersion ?? 0.006) / 0.006;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = stageBg;
          ctx.fillRect(0, 0, bw, bh);
          drawCurve(ctx, g, warmHex, dark);
        });

        surface.renderLayers([
          {
            x: activeX, y: activeY, r: loupeR, circle: true,
            refract: 22 * g.s * refractBase,
            dispersion: 0.24 * dispBase,
            frost: 0.0,
            bevel: 12 * g.s,
            tintAlpha: dark ? 0.14 : 0.22,
            rimOutline: 0.34,
            shadowScale: 0.70,
            convexMag: 0.36,
            glowColor: activeCol,
            glowStrength: 0.28,
          },
          {
            x: g.cx, y: g.cy, w: g.cw, h: g.ch, r: g.cr,
            refract: 16 * g.s,
            dispersion: 0.12,
            frost: 2.0,
            bevel: 18 * g.s,
            tintAlpha: dark ? 0.20 : 0.80,
            rimOutline: 0.28,
            shadowScale: 1.02,
            glowColor: isWarm ? warmHex : '#38bdf8',
            glowStrength: dark ? 0.34 : 0.22,
            lightX: pointerX || g.cx,
            lightY: pointerY || g.cy,
            lightR: 120 * g.s,
            lightAlpha: hAmt * 0.55,
          },
        ], { dark, shadowMul: 1.0, shadowY: 10 * g.s });

        const ctx = fgCtx;
        ctx.save();
        ctx.setTransform(dims.dpr, 0, 0, dims.dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);

        // Top header: "19°  Sunny · 12 PM" + right weather icon
        const hy = g.top + 31 * g.s;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = dark ? '#ffffff' : '#0f172a';
        ctx.font = '700 ' + (23 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
        const tempStr = Math.round(curTemp) + '°';
        ctx.fillText(tempStr, g.left + 24 * g.s, hy);
        const tw = ctx.measureText(tempStr).width;

        ctx.fillStyle = dark ? '#e2e8f0' : '#1e293b';
        ctx.font = '600 ' + (12.5 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        ctx.fillText(curSlot.cond, g.left + 24 * g.s + tw + 9 * g.s, hy + 1 * g.s);
        const cwTxt = ctx.measureText(curSlot.cond).width;

        ctx.fillStyle = dark ? 'rgba(226,232,240,0.52)' : '#64748b';
        ctx.font = '500 ' + (12 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        ctx.fillText(' · ' + curSlot.full, g.left + 24 * g.s + tw + 11 * g.s + cwTxt, hy + 1 * g.s);

        drawWeatherIcon(ctx, g.left + g.cw - 32 * g.s, hy, 12.5 * g.s, curSlot.icon, dark);

        // Subtle vertical dotted drop-line from loupe to active hour
        ctx.save();
        ctx.setLineDash([3 * g.s, 4 * g.s]);
        ctx.strokeStyle = activeCol + (dark ? '44' : '38');
        ctx.lineWidth = 1.1 * g.s;
        ctx.beginPath();
        ctx.moveTo(activeX, activeY + loupeR);
        ctx.lineTo(activeX, g.top + 146 * g.s);
        ctx.stroke();
        ctx.restore();

        // Crisp foreground curve clipped outside the WebGL2 convex loupe so the loupe physically magnifies & disperses it
        ctx.save();
        ctx.beginPath();
        ctx.rect(g.left, g.top, g.cw, g.ch);
        ctx.arc(activeX, activeY, loupeR - 0.5 * g.s, 0, Math.PI * 2, true);
        ctx.clip('evenodd');
        drawCurve(ctx, g, warmHex, dark);
        ctx.restore();

        // Glowing active core node inside the WebGL2 crystal loupe
        const dotGlow = ctx.createRadialGradient(activeX, activeY, 2 * g.s, activeX, activeY, 11 * g.s);
        dotGlow.addColorStop(0, activeCol + '60');
        dotGlow.addColorStop(1, activeCol + '00');
        ctx.fillStyle = dotGlow;
        ctx.beginPath();
        ctx.arc(activeX, activeY, 11 * g.s, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = activeCol;
        ctx.beginPath();
        ctx.arc(activeX, activeY, 5.2 * g.s, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2.2 * g.s;
        ctx.stroke();

        // Bottom 7-column hourly icons + time pills
        const iconY = g.top + 162 * g.s;
        const lblY = g.top + 184 * g.s;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        for (let i = 0; i < slots.length; i++) {
          const sx = g.plotL + (i / (slots.length - 1)) * g.plotW;
          const isAct = i === nearIdx;
          drawWeatherIcon(ctx, sx, iconY, (isAct ? 9.5 : 8.2) * g.s, slots[i].icon, dark);

          if (isAct) {
            const pw = 34 * g.s;
            const ph = 18 * g.s;
            ctx.fillStyle = activeCol + (dark ? '34' : '22');
            ctx.beginPath();
            ctx.roundRect(sx - pw * 0.5, lblY - ph * 0.5, pw, ph, ph * 0.5);
            ctx.fill();
          }

          ctx.fillStyle = isAct ? (dark ? '#ffffff' : '#0f172a') : (dark ? 'rgba(226,232,240,0.48)' : '#94a3b8');
          ctx.font = (isAct ? '700 ' : '500 ') + (10 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
          ctx.fillText(slots[i].short, sx, lblY + 0.5 * g.s);
        }

        ctx.restore();
      });
    `,
  },

  // 45. apple-glass-activity-rings
  {
    slug: 'apple-glass-activity-rings',
    section: 'apple',
    group: 'apple-widgets',
    titleZh: '苹果液态玻璃三环健身卡片',
    titleEn: 'Activity Three-Ring Fitness Card',
    summaryZh: '画廊级纯白液态玻璃三环健身卡，左侧绯红/青柠/天青发光圆环与右侧滑动聚焦玻璃数据胶囊实时联动。',
    summaryEn: 'Gallery-grade crystal Activity card pairing luminous crimson, lime, and cyan rings with a sliding elevated glass focus pill on the right.',
    tags: ['液态玻璃', '苹果风', 'WebGL2'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '活动环色', labelEn: 'Move Ring Color', type: 'color', defaultValue: '#ff2d55' },
      { key: 'moveGoal', labelZh: '活动达成率', labelEn: 'Move Progress', type: 'range', defaultValue: 80, min: 30, max: 110, step: 2, unit: '%' },
      { key: 'glow', labelZh: '环境光晕', labelEn: 'Ambient Aura', type: 'range', defaultValue: 0.16, min: 0.05, max: 0.6, step: 0.05 },
    ],
    designNotes: {
      intentZh: '在纯白画廊液态玻璃卡中融合苹果三色健身圆环与可滑动的指标聚焦玻璃胶囊，让每项运动数据获得独立的层次焦点。',
      intentEn: 'Combines iconic Apple Fitness three-color rings with a spring-gliding crystal focus capsule behind the active telemetry row.',
      useCasesZh: ['健康与健身仪表盘', 'KPI 多目标达成率卡片', 'Apple Watch 联动状态组件'],
      useCasesEn: ['Health and fitness dashboards', 'Multi-goal KPI progress cards', 'Wearable companion widgets'],
      engineeringZh: ['双 WebGL2 玻璃原语：主健身卡片 + 垂直滑动的指标聚焦胶囊', '高饱和渐变三环与圆头端帽微阴影层次', '支持悬停/点击切换聚焦环并触发弹簧增长动画'],
      engineeringEn: ['Dual WebGL2 SDF primitives for main tile and gliding metric highlight pill', 'Gradient concentric rings with crisp rounded caps and end-cap shading', 'Hover/click ring focus with spring progress sweep'],
    },
    html: `<div class="lg-wrap"><canvas class="gl-canvas" id="gl"></canvas><canvas class="fg-canvas" id="fg"></canvas></div>`,
    css: `
      .lg-wrap { position: relative; width: 100%; height: 100%; overflow: hidden; }
      .gl-canvas, .fg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
      .gl-canvas { cursor: pointer; touch-action: none; }
      .fg-canvas { pointer-events: none; }
    `,
    js: `
      const glCanvas = document.getElementById('gl');
      const fgCanvas = document.getElementById('fg');
      const fgCtx = fgCanvas.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(glCanvas);
      const idle = FORMA.createIdleController(stage, 2600);

      let activeRow = 0;
      const focusSpring = new FORMA.Spring(0, { stiffness: 210, damping: 23 });
      const spMove = new FORMA.Spring(0.80, { stiffness: 130, damping: 18 });
      const spEx = new FORMA.Spring(0.867, { stiffness: 130, damping: 18 });
      const spStand = new FORMA.Spring(0.833, { stiffness: 130, damping: 18 });
      const hoverSpring = new FORMA.Spring(0, { stiffness: 200, damping: 24 });
      let dims = surface.resize();
      let pointerX = 0, pointerY = 0;

      function syncFg() {
        dims = surface.resize();
        fgCanvas.width = Math.max(1, Math.round(dims.width * dims.dpr));
        fgCanvas.height = Math.max(1, Math.round(dims.height * dims.dpr));
      }
      syncFg();

      const ro = new ResizeObserver(syncFg);
      ro.observe(glCanvas);

      function getGeom(w, h) {
        const s = Math.min(w / 640, h / 400);
        const cw = 268 * s;
        const ch = 226 * s;
        const cx = w * 0.5;
        const cy = h * 0.5;
        const left = cx - cw * 0.5;
        const top = cy - ch * 0.5;
        const ringCx = left + 78 * s;
        const ringCy = cy;
        const listX = left + 142 * s;
        const listW = 114 * s;
        const rowH = 54 * s;
        const listTop = cy - rowH * 1.5;
        return { s, cw, ch, cx, cy, left, top, cr: 32 * s, ringCx, ringCy, listX, listW, rowH, listTop };
      }

      function focusIdx(idx, boost) {
        activeRow = ((idx % 3) + 3) % 3;
        focusSpring.set(activeRow);
        const mBase = Number(FORMA.params.moveGoal ?? 80) / 100;
        spMove.set(activeRow === 0 && boost ? Math.min(1.12, mBase + 0.12) : mBase);
        spEx.set(activeRow === 1 ? (boost ? 1.07 : 0.90) : 0.867);
        spStand.set(activeRow === 2 ? (boost ? 1.00 : 0.92) : 0.833);
      }

      glCanvas.addEventListener('pointerdown', (e) => {
        const rect = glCanvas.getBoundingClientRect();
        const px = e.clientX - rect.left;
        const py = e.clientY - rect.top;
        const g = getGeom(dims.width, dims.height);
        idle.markInput();
        if (px >= g.listX - 10 * g.s && px <= g.listX + g.listW + 10 * g.s) {
          const r = Math.min(2, Math.max(0, Math.floor((py - g.listTop) / g.rowH)));
          focusIdx(r, true);
        } else {
          focusIdx(activeRow + 1, true);
        }
      });
      glCanvas.addEventListener('pointermove', (e) => {
        const rect = glCanvas.getBoundingClientRect();
        pointerX = e.clientX - rect.left;
        pointerY = e.clientY - rect.top;
        const g = getGeom(dims.width, dims.height);
        const inCard = pointerX >= g.left && pointerX <= g.left + g.cw && pointerY >= g.top && pointerY <= g.top + g.ch;
        hoverSpring.set(inCard ? 1 : 0);
        if (pointerX >= g.listX - 8 * g.s && pointerX <= g.listX + g.listW + 8 * g.s && pointerY >= g.listTop && pointerY <= g.listTop + g.rowH * 3) {
          const r = Math.min(2, Math.max(0, Math.floor((pointerY - g.listTop) / g.rowH)));
          if (r !== activeRow) {
            idle.markInput();
            focusIdx(r, false);
          }
        }
      });
      glCanvas.addEventListener('pointerleave', () => { hoverSpring.set(0); });

      const idleRowSeq = [0, 1, 2];
      let lastStep = -1;

      FORMA.createLoop(({ dt, elapsed }) => {
        const w = dims.width, h = dims.height;
        const g = getGeom(w, h);
        const dark = FORMA.theme === 'dark';
        const stageBg = dark ? '#090b10' : '#ffffff';
        if (document.body.style.backgroundColor !== stageBg) {
          document.body.style.backgroundColor = stageBg;
        }
        const moveCol = String(FORMA.params.accent || '#ff2d55');
        const exCol = '#22c55e';
        const standCol = '#06b6d4';

        if (idle.idle) {
          if (elapsed < 1.80) {
            if (activeRow !== 0) focusIdx(0, false);
            lastStep = -1;
          } else {
            const step = Math.floor((elapsed - 1.80) / 2.2) % idleRowSeq.length;
            const targetIdx = (step + 1) % idleRowSeq.length;
            if (targetIdx !== lastStep) {
              focusIdx(idleRowSeq[targetIdx], true);
              lastStep = targetIdx;
            }
          }
        } else {
          lastStep = -1;
        }

        const fPos = FORMA.clamp(focusSpring.step(dt), 0, 2);
        const pMove = FORMA.clamp(spMove.step(dt), 0.1, 1.25);
        const pEx = FORMA.clamp(spEx.step(dt), 0.1, 1.25);
        const pStand = FORMA.clamp(spStand.step(dt), 0.1, 1.25);
        const hAmt = hoverSpring.step(dt);

        const pillCx = g.listX + g.listW * 0.5;
        const pillCy = g.listTop + (fPos + 0.5) * g.rowH;
        const pillW = g.listW;
        const pillH = g.rowH - 8 * g.s;

        const ringCols = [moveCol, exCol, standCol];
        const curGlow = ringCols[Math.round(fPos)];

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = stageBg;
          ctx.fillRect(0, 0, bw, bh);

          // Subtle recessed metric list backdrop so the floating WebGL2 glass pill pops crisply
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.03)' : 'rgba(15,23,42,0.03)';
          ctx.beginPath();
          ctx.roundRect(g.listX - 2 * g.s, g.listTop, g.listW + 4 * g.s, g.rowH * 3, 18 * g.s);
          ctx.fill();
        });

        surface.renderLayers([
          {
            x: pillCx, y: pillCy, w: pillW, h: pillH, r: 16 * g.s,
            refract: 16 * g.s,
            dispersion: 0.14,
            frost: 0.8,
            bevel: 12 * g.s,
            tintAlpha: dark ? 0.28 : 0.88,
            rimOutline: 0.34,
            shadowScale: 0.92,
            convexMag: 0.08,
            glowColor: curGlow,
            glowStrength: 0.18,
          },
          {
            x: g.cx, y: g.cy, w: g.cw, h: g.ch, r: g.cr,
            refract: 16 * g.s,
            dispersion: 0.12,
            frost: 2.2,
            bevel: 20 * g.s,
            tintAlpha: dark ? 0.20 : 0.82,
            rimOutline: 0.28,
            shadowScale: 1.06,
            glowColor: curGlow,
            glowStrength: Number(FORMA.params.glow ?? 0.22),
            lightX: pointerX || g.cx,
            lightY: pointerY || g.cy,
            lightR: 120 * g.s,
            lightAlpha: hAmt * 0.6,
          },
        ], { dark, shadowMul: 1.0, shadowY: 11 * g.s });

        const ctx = fgCtx;
        ctx.save();
        ctx.setTransform(dims.dpr, 0, 0, dims.dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);

        // Draw 3 concentric luminous rings with authentic Apple Watch end-cap depth
        const ringDefs = [
          { r: 51 * g.s, prog: pMove, c0: moveCol, c1: '#ff6482', w: 11.6 * g.s },
          { r: 36.5 * g.s, prog: pEx, c0: '#84cc16', c1: exCol, w: 11.6 * g.s },
          { r: 22 * g.s, prog: pStand, c0: '#22d3ee', c1: '#0088ff', w: 11.6 * g.s },
        ];
        for (let i = 0; i < 3; i++) {
          const rd = ringDefs[i];
          const isFoc = Math.abs(fPos - i) < 0.5;
          const sw = rd.w + (isFoc ? 0.9 * g.s : 0);

          ctx.strokeStyle = rd.c0 + (dark ? '2c' : '22');
          ctx.lineWidth = sw;
          ctx.beginPath();
          ctx.arc(g.ringCx, g.ringCy, rd.r, 0, Math.PI * 2);
          ctx.stroke();

          const startA = -Math.PI * 0.5;
          const endA = startA + Math.min(rd.prog, 0.995) * Math.PI * 2;
          const grad = ctx.createLinearGradient(g.ringCx - rd.r, g.ringCy - rd.r, g.ringCx + rd.r, g.ringCy + rd.r);
          grad.addColorStop(0, rd.c0);
          grad.addColorStop(1, rd.c1);

          ctx.save();
          if (isFoc) {
            ctx.shadowColor = rd.c0 + '48';
            ctx.shadowBlur = 10 * g.s;
          }
          ctx.strokeStyle = grad;
          ctx.lineWidth = sw;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.arc(g.ringCx, g.ringCy, rd.r, startA, endA);
          ctx.stroke();
          ctx.restore();

          const ex = g.ringCx + Math.cos(endA) * rd.r;
          const ey = g.ringCy + Math.sin(endA) * rd.r;
          ctx.save();
          ctx.shadowColor = 'rgba(0,0,0,0.24)';
          ctx.shadowBlur = 5 * g.s;
          ctx.shadowOffsetX = Math.cos(endA + Math.PI * 0.5) * 2.5 * g.s;
          ctx.shadowOffsetY = Math.sin(endA + Math.PI * 0.5) * 2.5 * g.s;
          ctx.fillStyle = rd.c1;
          ctx.beginPath();
          ctx.arc(ex, ey, sw * 0.48, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();

          ctx.fillStyle = 'rgba(255,255,255,0.52)';
          ctx.beginPath();
          ctx.arc(ex, ey, sw * 0.16, 0, Math.PI * 2);
          ctx.fill();
        }

        // 3 Metric rows: MOVE, EXERCISE, STAND (rendered cleanly atop WebGL2 floating glass focus pill)
        const rows = [
          { lbl: 'MOVE', val: String(Math.round(pMove * 600)), unit: '/ 600 KCAL', col: moveCol },
          { lbl: 'EXERCISE', val: String(Math.round(pEx * 30)), unit: '/ 30 MIN', col: exCol },
          { lbl: 'STAND', val: String(Math.round(pStand * 12)), unit: '/ 12 HRS', col: standCol },
        ];
        for (let i = 0; i < 3; i++) {
          const r = rows[i];
          const ry = g.listTop + (i + 0.5) * g.rowH;
          const rx = g.listX + 12 * g.s;

          ctx.fillStyle = r.col;
          ctx.beginPath();
          ctx.arc(rx + 2.6 * g.s, ry - 9 * g.s, 2.4 * g.s, 0, Math.PI * 2);
          ctx.fill();

          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = r.col;
          ctx.font = '800 ' + (7.6 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          ctx.fillText(r.lbl, rx + 8.5 * g.s, ry - 8.5 * g.s);

          ctx.fillStyle = dark ? '#ffffff' : '#0f172a';
          ctx.font = '700 ' + (13.8 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
          ctx.fillText(r.val, rx, ry + 8.5 * g.s);
          const vw = ctx.measureText(r.val).width;

          ctx.fillStyle = dark ? 'rgba(226,232,240,0.48)' : '#94a3b8';
          ctx.font = '600 ' + (8.4 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
          ctx.fillText(' ' + r.unit, rx + vw + 1.5 * g.s, ry + 9.5 * g.s);
        }

        ctx.restore();
      });
    `,
  },

  // 46. apple-glass-breathe-lotus
  {
    slug: 'apple-glass-breathe-lotus',
    section: 'apple',
    group: 'apple-widgets',
    titleZh: '苹果液态玻璃正念呼吸莲花',
    titleEn: 'Mindfulness Breathe Lotus',
    summaryZh: '悬浮球形 WebGL2 液态玻璃正念晶球，内部六瓣半透明冰青莲花随吸气舒展旋转、随呼气轻柔收拢。',
    summaryEn: 'Floating spherical WebGL2 crystal orb enclosing a 6-petal translucent cyan lotus expanding on inhale and contracting on exhale.',
    tags: ['液态玻璃', '苹果风', 'WebGL2'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '莲花冰青色', labelEn: 'Lotus Accent', type: 'color', defaultValue: '#0091ff' },
      { key: 'cadenceSec', labelZh: '呼吸周期', labelEn: 'Cycle Length', type: 'range', defaultValue: 5.4, min: 4.0, max: 9.0, step: 0.2, unit: 's' },
      { key: 'petals', labelZh: '花瓣数量', labelEn: 'Petal Count', type: 'range', defaultValue: 6, min: 6, max: 8, step: 1 },
    ],
    designNotes: {
      intentZh: '以纯白画廊风格呈现 watchOS 正念呼吸莲花，将多层半透明冰青花瓣封装于单枚悬浮球形液态玻璃镜片之中。',
      intentEn: 'Encapsulates the tranquil watchOS Mindfulness lotus inside a single floating crystal sphere above a minimal breath cadence cue.',
      useCasesZh: ['冥想与正念呼吸引导', '减压健康组件', '舒缓等待态与加载呼吸动效'],
      useCasesEn: ['Meditation and breathwork guides', 'Stress-relief wellness widgets', 'Calm ambient loading states'],
      engineeringZh: ['单原语 WebGL2 圆形晶球配合呼吸联动青蓝环境光晕', '6–8 瓣多层叠加冰青圆花瓣沿余弦节律绽放与缓转', '支持按住舞台手动深吸气，松手平滑呼气'],
      engineeringEn: ['Single WebGL2 crystal orb with breath-modulated cyan ambient aura', '6-8 overlapping translucent petals blooming along a sinusoidal curve', 'Press-and-hold deep inhale with spring-damped exhale'],
    },
    html: `<div class="lg-wrap"><canvas class="gl-canvas" id="gl"></canvas><canvas class="fg-canvas" id="fg"></canvas></div>`,
    css: `
      .lg-wrap { position: relative; width: 100%; height: 100%; overflow: hidden; }
      .gl-canvas, .fg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
      .gl-canvas { cursor: pointer; touch-action: none; }
      .fg-canvas { pointer-events: none; }
    `,
    js: `
      const glCanvas = document.getElementById('gl');
      const fgCanvas = document.getElementById('fg');
      const fgCtx = fgCanvas.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(glCanvas);

      const expandSpring = new FORMA.Spring(0.08, { stiffness: 58, damping: 14 });
      const hoverSpring = new FORMA.Spring(0, { stiffness: 160, damping: 22 });
      let holding = false;
      let dims = surface.resize();
      let pointerX = 0, pointerY = 0;

      function syncFg() {
        dims = surface.resize();
        fgCanvas.width = Math.max(1, Math.round(dims.width * dims.dpr));
        fgCanvas.height = Math.max(1, Math.round(dims.height * dims.dpr));
      }
      syncFg();

      const ro = new ResizeObserver(syncFg);
      ro.observe(glCanvas);

      glCanvas.addEventListener('pointerdown', (e) => {
        holding = true;
        glCanvas.setPointerCapture(e.pointerId);
      });
      glCanvas.addEventListener('pointermove', (e) => {
        const rect = glCanvas.getBoundingClientRect();
        pointerX = e.clientX - rect.left;
        pointerY = e.clientY - rect.top;
        hoverSpring.set(1);
      });
      glCanvas.addEventListener('pointerleave', () => {
        if (!holding) hoverSpring.set(0);
      });
      function releaseHold() { holding = false; }
      glCanvas.addEventListener('pointerup', releaseHold);
      glCanvas.addEventListener('pointercancel', releaseHold);

      function drawLotus(ctx, cx, cy, R, eVal, rotRad, count, dark) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, R - 2.5, 0, Math.PI * 2);
        ctx.clip();

        // Airy pearlescent white-aqua inner glow
        const mist = ctx.createRadialGradient(cx, cy, 4, cx, cy, R * 0.98);
        mist.addColorStop(0, dark ? 'rgba(103, 232, 249, 0.24)' : 'rgba(224, 247, 255, 0.56)');
        mist.addColorStop(0.6, dark ? 'rgba(0, 145, 255, 0.10)' : 'rgba(240, 249, 255, 0.34)');
        mist.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = mist;
        ctx.fillRect(cx - R, cy - R, R * 2, R * 2);

        const petalR = R * (0.18 + eVal * 0.22);
        const orbitR = R * (0.04 + eVal * 0.27);

        ctx.translate(cx, cy);
        ctx.rotate(rotRad);
        ctx.globalCompositeOperation = dark ? 'screen' : 'source-over';

        for (let i = 0; i < count; i++) {
          const a = (i / count) * Math.PI * 2;
          const px = Math.cos(a) * orbitR;
          const py = Math.sin(a) * orbitR;

          // Luminous airy watchOS seafoam-cyan to pastel ice-white petals
          const pg = ctx.createRadialGradient(px - petalR * 0.15, py - petalR * 0.15, petalR * 0.06, px, py, petalR);
          if (i % 2 === 0) {
            pg.addColorStop(0, 'rgba(240, 253, 255, 0.78)');
            pg.addColorStop(0.50, 'rgba(125, 211, 252, 0.44)');
            pg.addColorStop(1, 'rgba(56, 189, 248, 0.26)');
          } else {
            pg.addColorStop(0, 'rgba(242, 255, 252, 0.76)');
            pg.addColorStop(0.50, 'rgba(103, 232, 249, 0.40)');
            pg.addColorStop(1, 'rgba(45, 212, 191, 0.24)');
          }

          ctx.fillStyle = pg;
          ctx.beginPath();
          ctx.arc(px, py, petalR, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = 'rgba(255,255,255,0.58)';
          ctx.lineWidth = 0.9;
          ctx.stroke();
        }

        // Pearlescent glowing white-aqua center star
        const core = ctx.createRadialGradient(0, 0, 1, 0, 0, petalR * 0.85);
        core.addColorStop(0, 'rgba(255,255,255,0.94)');
        core.addColorStop(0.45, 'rgba(224, 247, 255, 0.54)');
        core.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = core;
        ctx.beginPath();
        ctx.arc(0, 0, petalR * 0.85, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      }

      FORMA.createLoop(({ dt, elapsed }) => {
        const w = dims.width, h = dims.height;
        const s = Math.min(w / 640, h / 400);
        const cx = w * 0.5;
        const cy = h * 0.46;
        const dark = FORMA.theme === 'dark';
        const stageBg = dark ? '#090b10' : '#efeff4';
        if (document.body.style.backgroundColor !== stageBg) {
          document.body.style.backgroundColor = stageBg;
        }
        const cycle = Number(FORMA.params.cadenceSec ?? 5.4);
        const count = Math.round(Number(FORMA.params.petals ?? 6));

        let targetExpand, phaseLabel, captionAlpha;
        if (holding) {
          targetExpand = 1.0;
          phaseLabel = 'Inhale';
          captionAlpha = 1.0;
        } else if (elapsed < 1.75) {
          // Hold calm contracted bud on initial load before blooming serenely
          targetExpand = 0.08 + Math.max(0, elapsed - 1.1) * 0.06;
          phaseLabel = 'Inhale';
          captionAlpha = FORMA.clamp((elapsed - 0.55) / 0.85, 0.0, 0.72);
        } else {
          const tBreath = elapsed - 1.75;
          const phase = (tBreath % cycle) / cycle;
          if (phase < 0.52) {
            const t = phase / 0.52;
            targetExpand = 0.08 + 0.92 * (0.5 - 0.5 * Math.cos(t * Math.PI));
            phaseLabel = 'Inhale';
          } else {
            const t = (phase - 0.52) / 0.48;
            targetExpand = 0.08 + 0.92 * (0.5 + 0.5 * Math.cos(t * Math.PI));
            phaseLabel = 'Exhale';
          }
          captionAlpha = 1.0;
        }

        const hAmt = hoverSpring.step(dt);
        expandSpring.set(FORMA.clamp(targetExpand + (holding ? 0 : hAmt * 0.16), 0.08, 1.0));
        const eVal = FORMA.clamp(expandSpring.step(dt), 0.06, 1.02);
        const R = (84 + eVal * 32) * s;
        const rotRad = eVal * 1.45 + elapsed * 0.12;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = stageBg;
          ctx.fillRect(0, 0, bw, bh);

          if (eVal > 0.18) {
            const aStr = FORMA.clamp((eVal - 0.18) / 0.82, 0, 1);
            const aura = ctx.createRadialGradient(cx, cy, R * 0.45, cx, cy, R * 1.65);
            aura.addColorStop(0, 'rgba(125, 211, 252, ' + (0.34 * aStr).toFixed(2) + ')');
            aura.addColorStop(0.55, 'rgba(186, 230, 253, ' + (0.16 * aStr).toFixed(2) + ')');
            aura.addColorStop(1, 'rgba(186, 230, 253, 0)');
            ctx.fillStyle = aura;
            ctx.fillRect(0, 0, bw, bh);
          }

          drawLotus(ctx, cx, cy, R, eVal, rotRad, count, dark);
        });

        surface.renderLayers([
          {
            x: cx, y: cy, r: R, circle: true,
            refract: 18 * s,
            dispersion: 0.18,
            frost: 0.4,
            bevel: 18 * s,
            tintAlpha: dark ? 0.14 : 0.34,
            rimOutline: 0.30,
            shadowScale: 1.0,
            convexMag: 0.20,
            glowColor: '#38bdf8',
            glowStrength: 0.08 + eVal * 0.42,
            lightX: pointerX || cx,
            lightY: pointerY || cy,
            lightR: 110 * s,
            lightAlpha: hAmt * 0.6,
          },
        ], { dark, shadowMul: 1.0, shadowY: 10 * s });

        const ctx = fgCtx;
        ctx.save();
        ctx.setTransform(dims.dpr, 0, 0, dims.dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);

        // Crisp luminous lotus petals inside crystal sphere
        drawLotus(ctx, cx, cy, R, eVal, rotRad, count, dark);

        // Top curved crystal catchlight crescent
        const topSpec = ctx.createLinearGradient(cx, cy - R, cx, cy - R * 0.10);
        topSpec.addColorStop(0, 'rgba(255,255,255,0.68)');
        topSpec.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = topSpec;
        ctx.beginPath();
        ctx.ellipse(cx, cy - R * 0.50, R * 0.56, R * 0.24, 0, 0, Math.PI * 2);
        ctx.fill();

        // Minimalist breath cadence caption below orb ("• Inhale" / "• Exhale")
        if (captionAlpha > 0.02) {
          ctx.save();
          ctx.globalAlpha = captionAlpha;
          const capY = cy + 118 * s + 28 * s;
          ctx.font = '600 ' + (11 * s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          const tw = ctx.measureText(phaseLabel).width;
          const startX = cx - (tw + 12 * s) * 0.5;

          ctx.fillStyle = '#0091ff';
          ctx.beginPath();
          ctx.arc(startX + 3 * s, capY, 2.5 * s, 0, Math.PI * 2);
          ctx.fill();

          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = dark ? 'rgba(226,232,240,0.72)' : '#64748b';
          ctx.fillText(phaseLabel, startX + 10 * s, capY + 0.5 * s);
          ctx.restore();
        }

        ctx.restore();
      });
    `,
  },

  // 47. apple-glass-pomodoro-orb
  {
    slug: 'apple-glass-pomodoro-orb',
    section: 'apple',
    group: 'apple-widgets',
    titleZh: '苹果液态玻璃番茄钟液球',
    titleEn: 'Pomodoro Liquid Orb',
    summaryZh: '纯白画廊悬浮球形 WebGL2 番茄钟液球，外圈配珊瑚橙进度细环，下方悬浮独立暂停/重置控制胶囊。',
    summaryEn: 'Floating crystal Pomodoro sphere with warm tangerine fluid waves, thin outer countdown ring, and a detached Pause/Reset glass pill.',
    tags: ['液态玻璃', '苹果风', 'WebGL2', '光学晶球'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '晶球液色', labelEn: 'Fluid Accent', type: 'color', defaultValue: '#f97316' },
      { key: 'refract', labelZh: '晶球折射', labelEn: 'Orb Refraction', type: 'range', defaultValue: 0.026, min: 0.012, max: 0.055, step: 0.002 },
      { key: 'dispersion', labelZh: '光学色散', labelEn: 'Dispersion', type: 'range', defaultValue: 0.004, min: 0.001, max: 0.012, step: 0.001 },
    ],
    designNotes: {
      intentZh: '以极简纯白画廊质感重塑番茄专注液球，将金橘至珊瑚红流光液体封装在悬浮晶球与外围进度环内，搭配独立底部的暂停/重置控制胶囊。',
      intentEn: 'Refines the Pomodoro timer into a gallery crystal sphere filled with sunlit tangerine-coral fluid, framed by a slim progress halo and detached control pill.',
      useCasesZh: ['深度专注番茄钟应用', '冥想与运动倒计时器', '桌面悬浮计时小组件'],
      useCasesEn: ['Deep-work Pomodoro timers', 'Interval and meditation countdowns', 'Floating desktop focus widgets'],
      engineeringZh: ['双 WebGL2 玻璃原语：主液球晶球 + 底部暂停/重置胶囊', '金黄至珊瑚红双波浪液体模拟与微光星点', '点击左半胶囊启停、右半重置，纵向拖拽晶球调时长'],
      engineeringEn: ['Dual WebGL2 SDF primitives for crystal sphere and detached Pause/Reset pill', 'Golden-to-coral dual fluid waves with rising luminous sparkles', 'Interactive pause/reset buttons plus vertical drag minute scrubbing'],
    },
    html: `<div class="lg-wrap"><canvas class="gl-canvas" id="gl"></canvas><canvas class="fg-canvas" id="fg"></canvas></div>`,
    css: `
      .lg-wrap { position: relative; width: 100%; height: 100%; overflow: hidden; }
      .gl-canvas, .fg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
      .gl-canvas { cursor: pointer; touch-action: none; }
      .fg-canvas { pointer-events: none; }
    `,
    js: `
      const glCanvas = document.getElementById('gl');
      const fgCanvas = document.getElementById('fg');
      const fgCtx = fgCanvas.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(glCanvas);

      const totalSec = 25 * 60;
      let remainSec = 19 * 60 + 34;
      let running = true;
      let dragging = false;
      let dragStartX = 0;
      let dragStartY = 0;
      let dragMoved = false;
      let pointerX = 0, pointerY = 0;

      const fillSpring = new FORMA.Spring(remainSec / totalSec, { stiffness: 150, damping: 20 });
      const orbScale = new FORMA.Spring(1, { stiffness: 300, damping: 20 });
      const hoverSpring = new FORMA.Spring(0, { stiffness: 200, damping: 24 });
      let dims = surface.resize();

      function syncFg() {
        dims = surface.resize();
        fgCanvas.width = Math.max(1, Math.round(dims.width * dims.dpr));
        fgCanvas.height = Math.max(1, Math.round(dims.height * dims.dpr));
      }
      syncFg();

      const ro = new ResizeObserver(syncFg);
      ro.observe(glCanvas);

      function getGeom(w, h) {
        const s = Math.min(w / 640, h / 400);
        const cx = w * 0.5;
        const cy = h * 0.43;
        const R = 94 * s;
        const pillW = 122 * s;
        const pillH = 36 * s;
        const pillY = cy + R + 34 * s;
        return { s, cx, cy, R, pillW, pillH, pillY };
      }

      glCanvas.addEventListener('pointerdown', (e) => {
        const rect = glCanvas.getBoundingClientRect();
        const px = e.clientX - rect.left;
        const py = e.clientY - rect.top;
        const g = getGeom(dims.width, dims.height);

        // Check bottom control pill buttons
        if (Math.abs(py - g.pillY) <= g.pillH * 0.7 && Math.abs(px - g.cx) <= g.pillW * 0.55) {
          if (px < g.cx) {
            running = !running;
          } else {
            remainSec = totalSec;
            fillSpring.set(1);
            running = true;
          }
          orbScale.snap(0.96);
          orbScale.set(1);
          return;
        }

        dragging = true;
        dragStartX = e.clientX;
        dragStartY = e.clientY;
        dragMoved = false;
        orbScale.set(0.96);
        glCanvas.setPointerCapture(e.pointerId);
      });
      glCanvas.addEventListener('pointermove', (e) => {
        const rect = glCanvas.getBoundingClientRect();
        pointerX = e.clientX - rect.left;
        pointerY = e.clientY - rect.top;
        hoverSpring.set(1);
        if (!dragging) return;
        const dx = e.clientX - dragStartX;
        const dy = e.clientY - dragStartY;
        if (Math.hypot(dx, dy) > 5) dragMoved = true;
        if (dragMoved) {
          dragStartX = e.clientX;
          dragStartY = e.clientY;
          const delta = Math.abs(dy) >= Math.abs(dx) ? -dy : dx;
          remainSec = FORMA.clamp(remainSec + delta * 1.4, 60, totalSec);
          fillSpring.set(remainSec / totalSec);
        }
      });
      glCanvas.addEventListener('pointerleave', () => {
        if (!dragging) hoverSpring.set(0);
      });
      glCanvas.addEventListener('pointerup', () => {
        if (dragging && !dragMoved) {
          running = !running;
        }
        dragging = false;
        orbScale.set(1);
      });
      glCanvas.addEventListener('pointercancel', () => {
        dragging = false;
        orbScale.set(1);
      });

      function drawOrbFluid(ctx, cx, cy, R, s, fill, elapsed, isRun) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, R - 2.2 * s, 0, Math.PI * 2);
        ctx.clip();

        const fluidTop = cy + R - (0.06 + fill * 0.72) * (R * 2);
        const speed = isRun ? 2.5 : 0.75;
        const amp = (isRun ? 4.8 : 1.8) * s;

        // Back sunlit pastel gold wave
        ctx.beginPath();
        ctx.moveTo(cx - R - 4, cy + R + 4);
        for (let x = cx - R; x <= cx + R + 4; x += 4) {
          const wy = fluidTop - 3.4 * s + Math.sin(x * 0.026 - elapsed * speed * 0.75) * amp;
          ctx.lineTo(x, wy);
        }
        ctx.lineTo(cx + R + 4, cy + R + 4);
        ctx.closePath();
        ctx.fillStyle = 'rgba(254, 240, 138, 0.56)';
        ctx.fill();

        // Front luminous sunlit gold to tangerine-coral fluid
        ctx.beginPath();
        ctx.moveTo(cx - R - 4, cy + R + 4);
        for (let x = cx - R; x <= cx + R + 4; x += 4) {
          const wy = fluidTop
            + Math.sin(x * 0.028 + elapsed * speed) * amp
            + Math.cos(x * 0.056 - elapsed * 1.6) * (amp * 0.28);
          ctx.lineTo(x, wy);
        }
        ctx.lineTo(cx + R + 4, cy + R + 4);
        ctx.closePath();
        const fg = ctx.createLinearGradient(cx - R * 0.35, fluidTop - 10 * s, cx + R * 0.35, cy + R);
        fg.addColorStop(0.0, '#fef08a');
        fg.addColorStop(0.28, '#fdba74');
        fg.addColorStop(0.65, '#fb923c');
        fg.addColorStop(1.0, '#ea580c');
        ctx.fillStyle = fg;
        ctx.fill();

        // Subtle luminous floating sparkles
        ctx.fillStyle = 'rgba(255,255,255,0.45)';
        for (let i = 0; i < 8; i++) {
          const bx = cx + Math.sin(elapsed * 0.75 + i * 1.85) * (R * 0.52);
          const by = cy + R - (((elapsed * 14 + i * 27) % (R * 1.45)));
          if (by > fluidTop + 8 * s) {
            ctx.beginPath();
            ctx.arc(bx, by, (1.2 + (i % 2) * 0.7) * s, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        ctx.restore();
        return fluidTop;
      }

      FORMA.createLoop(({ dt, elapsed }) => {
        const w = dims.width, h = dims.height;
        const g = getGeom(w, h);
        const dark = FORMA.theme === 'dark';
        const stageBg = dark ? '#090b10' : '#ffffff';
        if (document.body.style.backgroundColor !== stageBg) {
          document.body.style.backgroundColor = stageBg;
        }
        const accent = String(FORMA.params.accent || '#f97316');

        if (running && !dragging) {
          remainSec -= dt * 10.5;
          if (remainSec < 120) remainSec = totalSec;
          fillSpring.set(remainSec / totalSec);
        }

        const fill = FORMA.clamp(fillSpring.step(dt), 0.06, 1);
        const sc = orbScale.step(dt);
        const hAmt = hoverSpring.step(dt);
        const R = g.R * sc;
        const mm = String(Math.floor(remainSec / 60)).padStart(2, '0');
        const ss = String(Math.floor(remainSec % 60)).padStart(2, '0');
        const refractBase = Number(FORMA.params.refract ?? 0.026) / 0.026;
        const dispBase = Number(FORMA.params.dispersion ?? 0.004) / 0.004;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = stageBg;
          ctx.fillRect(0, 0, bw, bh);

          // Lush warm tangerine aura around the Pomodoro orb
          const aura = ctx.createRadialGradient(g.cx, g.cy + 14 * g.s, R * 0.4, g.cx, g.cy + 10 * g.s, R * 1.65);
          aura.addColorStop(0, '#fb923c' + (dark ? '38' : '2c'));
          aura.addColorStop(0.55, '#fb923c' + (dark ? '12' : '0e'));
          aura.addColorStop(1, '#fb923c00');
          ctx.fillStyle = aura;
          ctx.fillRect(0, 0, bw, bh);

          drawOrbFluid(ctx, g.cx, g.cy, R, g.s, fill, elapsed, running);
        });

        surface.renderLayers([
          {
            x: g.cx, y: g.cy, r: R, circle: true,
            refract: 22 * g.s * refractBase,
            dispersion: 0.18 * dispBase,
            frost: 0.3,
            bevel: 18 * g.s,
            tintAlpha: dark ? 0.14 : 0.24,
            rimOutline: 0.32,
            shadowScale: 1.04,
            convexMag: 0.18,
            glowColor: '#fb923c',
            glowStrength: dark ? 0.44 : 0.36,
            lightX: pointerX || g.cx,
            lightY: pointerY || g.cy,
            lightR: 110 * g.s,
            lightAlpha: hAmt * 0.6,
          },
          {
            x: g.cx, y: g.pillY, w: g.pillW, h: g.pillH, r: g.pillH * 0.5,
            refract: 16 * g.s,
            dispersion: 0.14,
            frost: 1.2,
            bevel: 12 * g.s,
            tintAlpha: dark ? 0.22 : 0.84,
            rimOutline: 0.30,
            shadowScale: 0.72,
          },
        ], { dark, shadowMul: 1.0, shadowY: 11 * g.s });

        const ctx = fgCtx;
        ctx.save();
        ctx.setTransform(dims.dpr, 0, 0, dims.dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);

        // Outer slim countdown halo ring hugging the crystal sphere
        const haloR = R + 6.5 * g.s;
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.1)' : 'rgba(15,23,42,0.07)';
        ctx.lineWidth = 3.2 * g.s;
        ctx.beginPath();
        ctx.arc(g.cx, g.cy, haloR, 0, Math.PI * 2);
        ctx.stroke();

        const startA = -Math.PI * 0.5;
        const endA = startA + fill * Math.PI * 2;
        const ringGrad = ctx.createLinearGradient(g.cx - haloR, g.cy - haloR, g.cx + haloR, g.cy + haloR);
        ringGrad.addColorStop(0, '#fb923c');
        ringGrad.addColorStop(1, accent);
        ctx.strokeStyle = ringGrad;
        ctx.lineWidth = 3.4 * g.s;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(g.cx, g.cy, haloR, startA, endA);
        ctx.stroke();

        // Leading dot on outer countdown ring
        const dotX = g.cx + Math.cos(endA) * haloR;
        const dotY = g.cy + Math.sin(endA) * haloR;
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = accent;
        ctx.lineWidth = 2.0 * g.s;
        ctx.beginPath();
        ctx.arc(dotX, dotY, 4 * g.s, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Crisp internal liquid waves
        const fluidTop = drawOrbFluid(ctx, g.cx, g.cy, R, g.s, fill, elapsed, running);

        // Top glass catchlight
        const spec = ctx.createLinearGradient(g.cx, g.cy - R, g.cx, g.cy - R * 0.15);
        spec.addColorStop(0, 'rgba(255,255,255,0.68)');
        spec.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = spec;
        ctx.beginPath();
        ctx.ellipse(g.cx, g.cy - R * 0.5, R * 0.56, R * 0.25, 0, 0, Math.PI * 2);
        ctx.fill();

        // Adaptive-contrast countdown readout (white on warm fluid, charcoal on light empty glass)
        const textOverFluid = fluidTop < g.cy - 4 * g.s;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.save();
        if (textOverFluid || dark) {
          ctx.shadowColor = 'rgba(160, 48, 8, 0.34)';
          ctx.shadowBlur = 10 * g.s;
          ctx.fillStyle = '#ffffff';
        } else {
          ctx.fillStyle = '#0f172a';
        }
        ctx.font = '700 ' + (30 * g.s * sc).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
        ctx.fillText(mm + ':' + ss, g.cx, g.cy + 1 * g.s);
        ctx.restore();

        ctx.fillStyle = (textOverFluid || dark) ? 'rgba(255,255,255,0.90)' : '#64748b';
        ctx.font = '700 ' + (8.5 * g.s * sc).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        ctx.fillText(running ? 'F O C U S' : 'P A U S E D', g.cx, g.cy + 24 * g.s * sc);

        // Bottom detached Pause / Reset pill icons & divider
        const pt = g.pillY - g.pillH * 0.5;
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.08)';
        ctx.lineWidth = 1 * g.s;
        ctx.beginPath();
        ctx.moveTo(g.cx, pt + 9 * g.s);
        ctx.lineTo(g.cx, pt + g.pillH - 9 * g.s);
        ctx.stroke();

        const leftCx = g.cx - g.pillW * 0.25;
        ctx.fillStyle = '#ff42451e';
        ctx.beginPath();
        ctx.arc(leftCx, g.pillY, 12.5 * g.s, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#ff4245';
        if (running) {
          ctx.beginPath();
          ctx.roundRect(leftCx - 4 * g.s, g.pillY - 4.8 * g.s, 2.8 * g.s, 9.6 * g.s, 1.2 * g.s);
          ctx.roundRect(leftCx + 1.2 * g.s, g.pillY - 4.8 * g.s, 2.8 * g.s, 9.6 * g.s, 1.2 * g.s);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.moveTo(leftCx - 3 * g.s, g.pillY - 5 * g.s);
          ctx.lineTo(leftCx + 5 * g.s, g.pillY);
          ctx.lineTo(leftCx - 3 * g.s, g.pillY + 5 * g.s);
          ctx.closePath();
          ctx.fill();
        }

        const rightCx = g.cx + g.pillW * 0.25;
        ctx.strokeStyle = dark ? '#e2e8f0' : '#475569';
        ctx.lineWidth = 1.8 * g.s;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(rightCx, g.pillY, 5.2 * g.s, -Math.PI * 0.65, Math.PI * 1.15);
        ctx.stroke();

        ctx.fillStyle = dark ? '#e2e8f0' : '#475569';
        ctx.beginPath();
        ctx.moveTo(rightCx - 2.2 * g.s, g.pillY - 7.5 * g.s);
        ctx.lineTo(rightCx + 1.8 * g.s, g.pillY - 5.2 * g.s);
        ctx.lineTo(rightCx - 2.6 * g.s, g.pillY - 2.6 * g.s);
        ctx.closePath();
        ctx.fill();

        ctx.restore();
      });
    `,
  },

  // 48. apple-glass-sleep-ring
  {
    slug: 'apple-glass-sleep-ring',
    section: 'apple',
    group: 'apple-widgets',
    titleZh: '苹果液态玻璃睡眠环双柄表盘',
    titleEn: 'Sleep Schedule Dual-Handle Ring',
    summaryZh: '纯白精密 24 小时环形睡眠表盘，配备独立可拖拽的蓝紫月亮就寝球与金橙太阳唤醒球及居中双色时刻胶囊。',
    summaryEn: 'Pearlescent 24-hour circular sleep dial with draggable indigo moon and golden sun WebGL2 glass handles and live bedtime/wake badges.',
    tags: ['液态玻璃', '苹果风', 'WebGL2', '双柄滑块'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '睡眠弧主色', labelEn: 'Sleep Arc Accent', type: 'color', defaultValue: '#4f46e5' },
      { key: 'snapMinutes', labelZh: '步进刻度', labelEn: 'Snap Step', type: 'range', defaultValue: 15, min: 5, max: 30, step: 5, unit: 'm' },
      { key: 'refract', labelZh: '折射强度', labelEn: 'Refraction', type: 'range', defaultValue: 0.022, min: 0.01, max: 0.055, step: 0.002 },
    ],
    designNotes: {
      intentZh: '以极简纯白画廊风格重构 iOS 健康 24 小时睡眠双柄圆环，将就寝月亮球、唤醒太阳球与中央双色时刻胶囊自然融为一体。',
      intentEn: 'Rebuilds the iOS Health 24-hour sleep ring on a pure gallery stage with tactile crystal moon/sun handles and crisp inner schedule pills.',
      useCasesZh: ['健康睡眠计划设置', '循环日程时间区间选择器', '勿扰模式定时控件'],
      useCasesEn: ['Health sleep schedule pickers', '24-hour recurring range sliders', 'Focus / Do Not Disturb timers'],
      engineeringZh: ['三原语 WebGL2 渲染（主圆盘 + 月亮就寝球 + 太阳唤醒球）', '跨午夜 24 小时极坐标渐变弧线（靛蓝 -> 天青 -> 金橙）', '支持独立拖拽就寝与唤醒手柄并按步进刻度磁吸'],
      engineeringEn: ['3-primitive WebGL2 SDF glass stage (main dial + moon & sun handles)', 'Cross-midnight polar arc gradient from indigo through azure to dawn amber', 'Independent handle dragging with configurable minute snapping'],
    },
    html: `<div class="lg-wrap"><canvas class="gl-canvas" id="gl"></canvas><canvas class="fg-canvas" id="fg"></canvas></div>`,
    css: `
      .lg-wrap { position: relative; width: 100%; height: 100%; overflow: hidden; }
      .gl-canvas, .fg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
      .gl-canvas { cursor: grab; touch-action: none; }
      .gl-canvas.dragging { cursor: grabbing; }
      .fg-canvas { pointer-events: none; }
    `,
    js: `
      const glCanvas = document.getElementById('gl');
      const fgCanvas = document.getElementById('fg');
      const fgCtx = fgCanvas.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(glCanvas);
      const idle = FORMA.createIdleController(stage, 2800);

      const bedSp = new FORMA.Spring(23.25, { stiffness: 170, damping: 22 });
      const wakeSp = new FORMA.Spring(6.75, { stiffness: 170, damping: 22 });
      const hoverSpring = new FORMA.Spring(0, { stiffness: 200, damping: 24 });
      let dims = surface.resize();
      let dragWhich = null;
      let pointerX = 0, pointerY = 0;

      function syncFg() {
        dims = surface.resize();
        fgCanvas.width = Math.max(1, Math.round(dims.width * dims.dpr));
        fgCanvas.height = Math.max(1, Math.round(dims.height * dims.dpr));
      }
      syncFg();

      const ro = new ResizeObserver(syncFg);
      ro.observe(glCanvas);

      function getGeom(w, h) {
        const s = Math.min(w / 640, h / 400);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const R = 132 * s;
        const trackR = 110 * s;
        const innerR = 92 * s;
        const handleR = 19.5 * s;
        return { s, cx, cy, R, trackR, innerR, handleR };
      }

      function hrToAng(hr) {
        return (hr / 24) * Math.PI * 2 - Math.PI * 0.5;
      }

      function hrToPt(hr, g) {
        const a = hrToAng(hr);
        return { x: g.cx + Math.cos(a) * g.trackR, y: g.cy + Math.sin(a) * g.trackR };
      }

      function formatHr(hr) {
        const norm = ((hr % 24) + 24) % 24;
        const totalM = Math.round(norm * 60) % (24 * 60);
        const hh = Math.floor(totalM / 60);
        const mm = totalM % 60;
        return String(hh).padStart(2, '0') + ':' + String(mm).padStart(2, '0');
      }

      glCanvas.addEventListener('pointerdown', (e) => {
        const rect = glCanvas.getBoundingClientRect();
        const px = e.clientX - rect.left;
        const py = e.clientY - rect.top;
        const g = getGeom(dims.width, dims.height);
        const pBed = hrToPt(((bedSp.value % 24) + 24) % 24, g);
        const pWake = hrToPt(((wakeSp.value % 24) + 24) % 24, g);
        const dBed = Math.hypot(px - pBed.x, py - pBed.y);
        const dWake = Math.hypot(px - pWake.x, py - pWake.y);
        const distCenter = Math.hypot(px - g.cx, py - g.cy);
        if (Math.min(dBed, dWake) <= g.handleR * 2.4 || Math.abs(distCenter - g.trackR) <= 30 * g.s) {
          dragWhich = dBed <= dWake ? 'bed' : 'wake';
          glCanvas.classList.add('dragging');
          glCanvas.setPointerCapture(e.pointerId);
          idle.markInput();
        }
      });

      glCanvas.addEventListener('pointermove', (e) => {
        const rect = glCanvas.getBoundingClientRect();
        pointerX = e.clientX - rect.left;
        pointerY = e.clientY - rect.top;
        hoverSpring.set(1);
        if (!dragWhich) return;
        idle.markInput();
        const g = getGeom(dims.width, dims.height);
        const dx = pointerX - g.cx;
        const dy = pointerY - g.cy;
        let a = Math.atan2(dy, dx) + Math.PI * 0.5;
        if (a < 0) a += Math.PI * 2;
        const stepH = Number(FORMA.params.snapMinutes ?? 15) / 60;
        const snapped = Math.round(((a / (Math.PI * 2)) * 24) / stepH) * stepH;
        const sp = dragWhich === 'bed' ? bedSp : wakeSp;
        const other = dragWhich === 'bed' ? wakeSp : bedSp;
        const otherNorm = ((other.target % 24) + 24) % 24;
        const testDur = dragWhich === 'bed'
          ? (((otherNorm - snapped) % 24) + 24) % 24
          : (((snapped - otherNorm) % 24) + 24) % 24;
        if (testDur < 3 || testDur > 16) return;
        let delta = snapped - (((sp.target % 24) + 24) % 24);
        if (delta > 12) delta -= 24;
        if (delta < -12) delta += 24;
        sp.set(sp.target + delta);
      });
      glCanvas.addEventListener('pointerleave', () => {
        if (!dragWhich) hoverSpring.set(0);
      });

      function endDrag() {
        dragWhich = null;
        glCanvas.classList.remove('dragging');
      }
      glCanvas.addEventListener('pointerup', endDrag);
      glCanvas.addEventListener('pointercancel', endDrag);

      const stopCols = [
        [79, 70, 229],  // indigo
        [37, 99, 235],  // royal blue
        [56, 189, 248], // sky blue
        [245, 158, 11], // dawn amber
      ];
      function sampleArcCol(t) {
        const sc = FORMA.clamp(t, 0, 1) * (stopCols.length - 1);
        const idx = Math.min(stopCols.length - 2, Math.floor(sc));
        const f = sc - idx;
        const a = stopCols[idx], b = stopCols[idx + 1];
        return 'rgb(' + Math.round(FORMA.lerp(a[0], b[0], f)) + ',' + Math.round(FORMA.lerp(a[1], b[1], f)) + ',' + Math.round(FORMA.lerp(a[2], b[2], f)) + ')';
      }

      function drawSleepTrackAndArc(ctx, g, bNorm, durH, dark) {
        ctx.fillStyle = dark ? '#161b26' : '#d2d8e3';
        ctx.beginPath();
        ctx.arc(g.cx, g.cy, g.R - 3 * g.s, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.06)' : 'rgba(15,23,42,0.08)';
        ctx.lineWidth = 28 * g.s;
        ctx.beginPath();
        ctx.arc(g.cx, g.cy, g.trackR, 0, Math.PI * 2);
        ctx.stroke();

        const arcSteps = 44;
        const startA = hrToAng(bNorm);
        const sweepA = (durH / 24) * Math.PI * 2;
        ctx.lineWidth = 26 * g.s;
        ctx.lineCap = 'round';
        for (let i = 0; i < arcSteps; i++) {
          const t0 = i / arcSteps;
          const t1 = (i + 1.15) / arcSteps;
          ctx.strokeStyle = sampleArcCol((t0 + t1) * 0.5);
          ctx.beginPath();
          ctx.arc(g.cx, g.cy, g.trackR, startA + t0 * sweepA, startA + Math.min(1, t1) * sweepA);
          ctx.stroke();
        }

        // Subtle white hash marks inside active sleep arc
        ctx.strokeStyle = 'rgba(255,255,255,0.28)';
        ctx.lineWidth = 1.2 * g.s;
        const hashCount = Math.max(8, Math.round(durH * 2));
        for (let i = 1; i < hashCount; i++) {
          const ha = startA + (i / hashCount) * sweepA;
          ctx.beginPath();
          ctx.moveTo(g.cx + Math.cos(ha) * (g.trackR - 6 * g.s), g.cy + Math.sin(ha) * (g.trackR - 6 * g.s));
          ctx.lineTo(g.cx + Math.cos(ha) * (g.trackR + 6 * g.s), g.cy + Math.sin(ha) * (g.trackR + 6 * g.s));
          ctx.stroke();
        }
      }

      const idleSched = [
        { bed: 23.25, wake: 6.75 }, // 7h 30m
        { bed: 22.75, wake: 7.00 }, // 8h 15m
        { bed: 22.25, wake: 7.75 }, // 9h 30m
      ];
      let lastIdleStep = -1;

      FORMA.createLoop(({ dt, elapsed }) => {
        const w = dims.width, h = dims.height;
        const g = getGeom(w, h);
        const dark = FORMA.theme === 'dark';
        const stageBg = dark ? '#090b10' : '#efeff4';
        if (document.body.style.backgroundColor !== stageBg) {
          document.body.style.backgroundColor = stageBg;
        }
        const indigo = String(FORMA.params.accent || '#4f46e5');

        if (idle.idle) {
          if (elapsed < 1.45) {
            bedSp.set(23.25);
            wakeSp.set(6.75);
            lastIdleStep = -1;
          } else {
            const step = Math.floor((elapsed - 1.45) / 2.2) % idleSched.length;
            const targetIdx = (step + 1) % idleSched.length;
            if (targetIdx !== lastIdleStep) {
              bedSp.set(idleSched[targetIdx].bed);
              wakeSp.set(idleSched[targetIdx].wake);
              lastIdleStep = targetIdx;
            }
          }
        } else {
          lastIdleStep = -1;
        }

        const bh = bedSp.step(dt);
        const wh = wakeSp.step(dt);
        const hAmt = hoverSpring.step(dt);
        const bNorm = ((bh % 24) + 24) % 24;
        const wNorm = ((wh % 24) + 24) % 24;
        let durH = wNorm - bNorm;
        if (durH <= 0) durH += 24;

        const pBed = hrToPt(bNorm, g);
        const pWake = hrToPt(wNorm, g);
        const refractBase = Number(FORMA.params.refract ?? 0.022) / 0.022;

        surface.bakeBackground((ctx, bw, bhPx) => {
          ctx.fillStyle = stageBg;
          ctx.fillRect(0, 0, bw, bhPx);
          drawSleepTrackAndArc(ctx, g, bNorm, durH, dark);
        });

        surface.renderLayers([
          {
            x: pBed.x, y: pBed.y, r: g.handleR, circle: true,
            refract: 18 * g.s * refractBase,
            dispersion: 0.18,
            frost: 0.0,
            bevel: 10 * g.s,
            tintAlpha: 0.62,
            tintColor: '#6366f1',
            tintMix: 0.90,
            rimOutline: 0.28,
            shadowScale: 0.70,
            convexMag: 0.24,
            glowColor: '#6366f1',
            glowStrength: 0.50,
          },
          {
            x: pWake.x, y: pWake.y, r: g.handleR, circle: true,
            refract: 18 * g.s * refractBase,
            dispersion: 0.18,
            frost: 0.0,
            bevel: 10 * g.s,
            tintAlpha: 0.64,
            tintColor: '#f59e0b',
            tintMix: 0.90,
            rimOutline: 0.28,
            shadowScale: 0.70,
            convexMag: 0.24,
            glowColor: '#f59e0b',
            glowStrength: 0.52,
          },
          {
            x: g.cx, y: g.cy, r: g.R, circle: true,
            refract: 14 * g.s * refractBase,
            dispersion: 0.12,
            frost: 1.6,
            bevel: 18 * g.s,
            tintAlpha: dark ? 0.18 : 0.42,
            rimOutline: 0.30,
            shadowScale: 1.05,
            glowColor: indigo,
            glowStrength: dark ? 0.34 : 0.18,
            lightX: pointerX || g.cx,
            lightY: pointerY || g.cy,
            lightR: 120 * g.s,
            lightAlpha: hAmt * 0.55,
          },
        ], { dark, shadowMul: 1.0, shadowY: 11 * g.s });

        const ctx = fgCtx;
        ctx.save();
        ctx.setTransform(dims.dpr, 0, 0, dims.dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);

        // Crisp sleep track & gradient arc clipped outside the two WebGL2 crystal handle orbs
        ctx.save();
        ctx.beginPath();
        ctx.arc(g.cx, g.cy, g.R + 2 * g.s, 0, Math.PI * 2);
        ctx.arc(pBed.x, pBed.y, g.handleR - 0.8 * g.s, 0, Math.PI * 2, true);
        ctx.arc(pWake.x, pWake.y, g.handleR - 0.8 * g.s, 0, Math.PI * 2, true);
        ctx.clip('evenodd');
        drawSleepTrackAndArc(ctx, g, bNorm, durH, dark);
        ctx.restore();

        // Raised inner pearlescent white clock face
        ctx.save();
        ctx.shadowColor = 'rgba(15,23,42,0.12)';
        ctx.shadowBlur = 16 * g.s;
        ctx.shadowOffsetY = 3 * g.s;
        const face = ctx.createRadialGradient(g.cx, g.cy - g.innerR * 0.3, 6 * g.s, g.cx, g.cy, g.innerR);
        if (dark) {
          face.addColorStop(0, '#1e2432');
          face.addColorStop(1, '#121620');
        } else {
          face.addColorStop(0, '#ffffff');
          face.addColorStop(1, '#f8fafc');
        }
        ctx.fillStyle = face;
        ctx.beginPath();
        ctx.arc(g.cx, g.cy, g.innerR, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // 24-hour perimeter mini ticks + 0, 6, 12, 18 labels
        for (let i = 0; i < 24; i++) {
          const a = (i / 24) * Math.PI * 2 - Math.PI * 0.5;
          const isMaj = i % 6 === 0;
          const rOut = g.innerR - 6 * g.s;
          const rIn = rOut - (isMaj ? 6.5 * g.s : 3.2 * g.s);
          ctx.strokeStyle = isMaj
            ? (dark ? 'rgba(255,255,255,0.45)' : '#94a3b8')
            : (dark ? 'rgba(255,255,255,0.16)' : '#cbd5e1');
          ctx.lineWidth = (isMaj ? 1.5 : 1.0) * g.s;
          ctx.beginPath();
          ctx.moveTo(g.cx + Math.cos(a) * rIn, g.cy + Math.sin(a) * rIn);
          ctx.lineTo(g.cx + Math.cos(a) * rOut, g.cy + Math.sin(a) * rOut);
          ctx.stroke();
        }

        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = dark ? 'rgba(226,232,240,0.48)' : '#94a3b8';
        ctx.font = '600 ' + (9.5 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        const lblOff = g.innerR - 19 * g.s;
        ctx.fillText('0', g.cx, g.cy - lblOff);
        ctx.fillText('6', g.cx + lblOff, g.cy);
        ctx.fillText('12', g.cx, g.cy + lblOff);
        ctx.fillText('18', g.cx - lblOff, g.cy);

        // Center kicker "SLEEP" + hero duration "7h 30m"
        ctx.fillStyle = dark ? 'rgba(226,232,240,0.46)' : '#94a3b8';
        ctx.font = '700 ' + (8.5 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        ctx.fillText('SLEEP', g.cx, g.cy - 24 * g.s);

        const durM = Math.round(durH * 60);
        const dh = Math.floor(durM / 60);
        const dm = durM % 60;
        const hStr = String(dh);
        const mStr = String(dm).padStart(2, '0');
        ctx.font = '700 ' + (25 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
        const wH = ctx.measureText(hStr).width;
        const wM = ctx.measureText(mStr).width;
        ctx.font = '600 ' + (14 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        const wUnitH = ctx.measureText('h ').width;
        const wUnitM = ctx.measureText('m').width;
        const totDurW = wH + wUnitH + wM + wUnitM;
        let dx = g.cx - totDurW * 0.5;
        ctx.textAlign = 'left';

        ctx.fillStyle = dark ? '#ffffff' : '#0f172a';
        ctx.font = '700 ' + (25 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
        ctx.fillText(hStr, dx, g.cy - 2 * g.s);
        dx += wH;

        ctx.fillStyle = dark ? 'rgba(226,232,240,0.6)' : '#64748b';
        ctx.font = '600 ' + (14 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        ctx.fillText('h ', dx, g.cy + 1 * g.s);
        dx += wUnitH;

        ctx.fillStyle = dark ? '#ffffff' : '#0f172a';
        ctx.font = '700 ' + (25 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
        ctx.fillText(mStr, dx, g.cy - 2 * g.s);
        dx += wM;

        ctx.fillStyle = dark ? 'rgba(226,232,240,0.6)' : '#64748b';
        ctx.font = '600 ' + (14 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        ctx.fillText('m', dx, g.cy + 1 * g.s);

        // Dual pastel time badges below duration: [23:15] · [06:45]
        const badgeY = g.cy + 25 * g.s;
        const bpW = 46 * g.s;
        const bpH = 19 * g.s;

        ctx.fillStyle = dark ? 'rgba(99,102,241,0.24)' : '#eef2ff';
        ctx.beginPath();
        ctx.roundRect(g.cx - bpW - 5 * g.s, badgeY - bpH * 0.5, bpW, bpH, bpH * 0.5);
        ctx.fill();
        ctx.textAlign = 'center';
        ctx.fillStyle = dark ? '#a5b4fc' : '#4f46e5';
        ctx.font = '700 ' + (10 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        ctx.fillText(formatHr(bNorm), g.cx - bpW * 0.5 - 5 * g.s, badgeY + 0.5 * g.s);

        ctx.fillStyle = dark ? 'rgba(255,255,255,0.35)' : '#cbd5e1';
        ctx.beginPath();
        ctx.arc(g.cx, badgeY, 1.8 * g.s, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = dark ? 'rgba(245,158,11,0.24)' : '#fef3c7';
        ctx.beginPath();
        ctx.roundRect(g.cx + 5 * g.s, badgeY - bpH * 0.5, bpW, bpH, bpH * 0.5);
        ctx.fill();
        ctx.fillStyle = dark ? '#fcd34d' : '#d97706';
        ctx.fillText(formatHr(wNorm), g.cx + bpW * 0.5 + 5 * g.s, badgeY + 0.5 * g.s);

        // White rim + crescent moon icon inside WebGL2 bedtime crystal orb
        ctx.strokeStyle = 'rgba(255,255,255,0.92)';
        ctx.lineWidth = 2.0 * g.s;
        ctx.beginPath();
        ctx.arc(pBed.x, pBed.y, g.handleR - 1.2 * g.s, 0, Math.PI * 2);
        ctx.stroke();

        ctx.save();
        ctx.translate(pBed.x, pBed.y);
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(0, 0, 5.8 * g.s, 0.35, Math.PI * 1.65);
        ctx.arc(2.6 * g.s, -1.2 * g.s, 4.6 * g.s, Math.PI * 1.45, 0.55, true);
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        // White rim + sun icon inside WebGL2 wake-up crystal orb
        ctx.strokeStyle = 'rgba(255,255,255,0.92)';
        ctx.lineWidth = 2.0 * g.s;
        ctx.beginPath();
        ctx.arc(pWake.x, pWake.y, g.handleR - 1.2 * g.s, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.45 * g.s;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(pWake.x, pWake.y, 3.4 * g.s, 0, Math.PI * 2);
        ctx.fill();
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * Math.PI * 2;
          ctx.beginPath();
          ctx.moveTo(pWake.x + Math.cos(a) * 5.4 * g.s, pWake.y + Math.sin(a) * 5.4 * g.s);
          ctx.lineTo(pWake.x + Math.cos(a) * 7.4 * g.s, pWake.y + Math.sin(a) * 7.4 * g.s);
          ctx.stroke();
        }

        ctx.restore();
      });
    `,
  },

  // 49. apple-glass-time-wheel
  {
    slug: 'apple-glass-time-wheel',
    section: 'apple',
    group: 'apple-widgets',
    titleZh: 'iOS 液态玻璃 3D 时间滚轮与昼夜天弧',
    titleEn: '3D Time Wheel & Day-Night Sky Arc',
    summaryZh: '悬浮于纯白画廊之上的极简日月地平弧与 3D 圆柱时间滚轮，中央横贯 WebGL2 液态玻璃聚焦胶囊。',
    summaryEn: 'Minimalist celestial sun/moon horizon arc paired with a 3D cylindrical HH:MM AM/PM drum framed by a floating WebGL2 glass selection lens.',
    tags: ['液态玻璃', '苹果风', 'WebGL2'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '日光高亮色', labelEn: 'Daylight Accent', type: 'color', defaultValue: '#f59e0b' },
      { key: 'refract', labelZh: '透镜折射', labelEn: 'Lens Refraction', type: 'range', defaultValue: 0.022, min: 0.01, max: 0.055, step: 0.002 },
      { key: 'dispersion', labelZh: '光谱色散', labelEn: 'Dispersion', type: 'range', defaultValue: 0.003, min: 0.001, max: 0.012, step: 0.001 },
    ],
    designNotes: {
      intentZh: '去除多余卡片边框，让点状日月天弧与 3D 渐隐时间滚轮直接呼吸在纯白画廊舞台上，仅用中央悬浮液态玻璃胶囊锁定当前时刻。',
      intentEn: 'Strips away heavy framing so the dotted celestial sun/moon arc and perspective-faded time drums float directly on the gallery stage behind a single crystal selection pill.',
      useCasesZh: ['闹钟与日程时间选择器', '跨时区会议时间预览', '智能照明昼夜节律设定'],
      useCasesEn: ['Alarm and calendar time pickers', 'World-clock meeting planners', 'Circadian smart-lighting schedulers'],
      engineeringZh: ['单原语 WebGL2 横向聚焦玻璃胶囊配合昼夜光晕切换', '昼间金黄太阳光球与夜间蓝紫新月沿半圆点弧实时流转', '三列 3D 透视衰减滚轮支持纵向拖拽与滚轮调节'],
      engineeringEn: ['Floating WebGL2 crystal lens bar with day-amber / night-indigo reactive aura', 'Sun-to-crescent-moon celestial arc synchronized continuously to selected time', '3-column perspective cylindrical drums supporting drag and wheel scrubbing'],
    },
    html: `<div class="lg-wrap"><canvas class="gl-canvas" id="gl"></canvas><canvas class="fg-canvas" id="fg"></canvas></div>`,
    css: `
      .lg-wrap { position: relative; width: 100%; height: 100%; overflow: hidden; }
      .gl-canvas, .fg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
      .gl-canvas { cursor: ns-resize; touch-action: none; }
      .fg-canvas { pointer-events: none; }
    `,
    js: `
      const glCanvas = document.getElementById('gl');
      const fgCanvas = document.getElementById('fg');
      const fgCtx = fgCanvas.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(glCanvas);
      const idle = FORMA.createIdleController(stage, 2800);

      // Total hours in continuous [0, 24) space: 09:41 AM
      const hrSpring = new FORMA.Spring(9, { stiffness: 150, damping: 21 });
      const minSpring = new FORMA.Spring(41, { stiffness: 150, damping: 21 });
      const pmSpring = new FORMA.Spring(0, { stiffness: 180, damping: 22 }); // 0 = AM, 1 = PM
      const hoverSpring = new FORMA.Spring(0, { stiffness: 200, damping: 24 });
      let dims = surface.resize();
      let pointerX = 0, pointerY = 0;

      function syncFg() {
        dims = surface.resize();
        fgCanvas.width = Math.max(1, Math.round(dims.width * dims.dpr));
        fgCanvas.height = Math.max(1, Math.round(dims.height * dims.dpr));
      }
      syncFg();

      const ro = new ResizeObserver(syncFg);
      ro.observe(glCanvas);

      function getGeom(w, h) {
        const s = Math.min(w / 640, h / 400);
        const cx = w * 0.5;
        const arcCy = h * 0.44;
        const arcR = 104 * s;
        const wheelCy = h * 0.60;
        const pillW = 304 * s;
        const pillH = 52 * s;
        const colH = cx - 76 * s;
        const colM = cx - 6 * s;
        const colP = cx + 84 * s;
        return { s, cx, arcCy, arcR, wheelCy, pillW, pillH, colH, colM, colP };
      }

      let dragCol = null;
      let dragMoved = false;
      let lastX = 0, lastY = 0;

      glCanvas.addEventListener('pointerdown', (e) => {
        const rect = glCanvas.getBoundingClientRect();
        const px = e.clientX - rect.left;
        const g = getGeom(dims.width, dims.height);
        idle.markInput();
        dragMoved = false;
        if (px < g.cx - 42 * g.s) dragCol = 'h';
        else if (px < g.cx + 48 * g.s) dragCol = 'm';
        else dragCol = 'p';
        lastX = e.clientX;
        lastY = e.clientY;
        glCanvas.setPointerCapture(e.pointerId);
      });
      glCanvas.addEventListener('pointermove', (e) => {
        const rect = glCanvas.getBoundingClientRect();
        pointerX = e.clientX - rect.left;
        pointerY = e.clientY - rect.top;
        hoverSpring.set(1);
        if (!dragCol) return;
        idle.markInput();
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        if (Math.hypot(dx, dy) > 4) dragMoved = true;
        lastX = e.clientX;
        lastY = e.clientY;
        const delta = Math.abs(dy) >= Math.abs(dx) ? -dy : dx;
        if (dragCol === 'h') hrSpring.set(hrSpring.target + delta * 0.045);
        else if (dragCol === 'm') minSpring.set(minSpring.target + delta * 0.12);
        else if (dragCol === 'p' && dragMoved) hrSpring.set(hrSpring.target + delta * 0.045);
      });
      glCanvas.addEventListener('pointerleave', () => {
        if (!dragCol) hoverSpring.set(0);
      });
      function endDrag() {
        if (dragCol === 'h') hrSpring.set(Math.round(hrSpring.target));
        else if (dragCol === 'm') minSpring.set(Math.round(minSpring.target));
        else if (dragCol === 'p') {
          if (!dragMoved) pmSpring.set(pmSpring.target > 0.5 ? 0 : 1);
          else hrSpring.set(Math.round(hrSpring.target));
        }
        dragCol = null;
        dragMoved = false;
      }
      glCanvas.addEventListener('pointerup', endDrag);
      glCanvas.addEventListener('pointercancel', endDrag);

      glCanvas.addEventListener('wheel', (e) => {
        e.preventDefault();
        idle.markInput();
        const rect = glCanvas.getBoundingClientRect();
        const px = e.clientX - rect.left;
        const g = getGeom(dims.width, dims.height);
        const dir = e.deltaY > 0 ? 1 : -1;
        if (px < g.cx - 42 * g.s) hrSpring.set(Math.round(hrSpring.target + dir));
        else if (px < g.cx + 48 * g.s) minSpring.set(Math.round(minSpring.target + dir * 5));
        else pmSpring.set(pmSpring.target > 0.5 ? 0 : 1);
      }, { passive: false });

      function drawDrumNumbers(ctx, g, hv, mv, pv, sunHex, moonHex, dark, onlyCenter) {
        function drawCol(xPos, val, mod, oneBased) {
          const base = Math.floor(val);
          const frac = val - base;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          for (let off = -2; off <= 2; off++) {
            const rel = off - frac;
            const absRel = Math.abs(rel);
            if (absRel > 2.25) continue;
            const isCenter = absRel < 0.45;
            if (onlyCenter && !isCenter) continue;
            if (!onlyCenter && isCenter) continue;
            const yPos = g.wheelCy + rel * 32 * g.s;
            const scaleY = Math.max(0.64, Math.cos(rel * 0.46));
            const alpha = FORMA.clamp(0.84 - absRel * 0.30, 0.16, 0.84);
            const rawIdx = (((base + off) % mod) + mod) % mod;
            const disp = oneBased ? (rawIdx === 0 ? mod : rawIdx) : rawIdx;
            const txt = String(disp).padStart(2, '0');

            ctx.save();
            ctx.translate(xPos, yPos);
            ctx.scale(1 - absRel * 0.04, scaleY);
            ctx.fillStyle = isCenter
              ? (dark ? '#ffffff' : '#0f172a')
              : (dark ? 'rgba(226,232,240,' + (alpha * 0.78).toFixed(2) + ')' : 'rgba(71,85,105,' + alpha.toFixed(2) + ')');
            ctx.font = (isCenter ? '700 ' : '600 ') + (isCenter ? (24 * g.s) : (19.5 * g.s)).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
            ctx.fillText(txt, 0, 0);
            ctx.restore();
          }
        }

        drawCol(g.colH, hv, 12, true);
        drawCol(g.colM, mv, 60, false);

        if (onlyCenter) {
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = dark ? '#ffffff' : '#0f172a';
          ctx.font = '700 ' + (23 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
          ctx.fillText(':', (g.colH + g.colM) * 0.5, g.wheelCy - 1.5 * g.s);
        }

        const mer = ['AM', 'PM'];
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        for (let i = 0; i < 2; i++) {
          const rel = i - pv;
          const absRel = Math.abs(rel);
          const isCenter = absRel < 0.5;
          if (onlyCenter && !isCenter) continue;
          if (!onlyCenter && isCenter) continue;
          const yPos = g.wheelCy + rel * 32 * g.s;
          const merCol = i === 0 ? sunHex : moonHex;
          ctx.fillStyle = isCenter ? merCol : (dark ? 'rgba(226,232,240,0.48)' : '#64748b');
          ctx.font = (isCenter ? '700 ' : '600 ') + (isCenter ? (16.5 * g.s) : (14 * g.s)).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          ctx.fillText(mer[i], g.colP, yPos + 0.5 * g.s);
        }
      }

      const idleTimes = [
        { h: 9, m: 41, pm: 0 },  // 09:41 AM
        { h: 14, m: 30, pm: 1 }, // 02:30 PM
        { h: 21, m: 15, pm: 1 }, // 09:15 PM (moon)
      ];
      let lastIdleIdx = -1;

      FORMA.createLoop(({ dt, elapsed }) => {
        const w = dims.width, h = dims.height;
        const g = getGeom(w, h);
        const dark = FORMA.theme === 'dark';
        const stageBg = dark ? '#090b10' : '#ffffff';
        if (document.body.style.backgroundColor !== stageBg) {
          document.body.style.backgroundColor = stageBg;
        }
        const sunHex = String(FORMA.params.accent || '#f59e0b');
        const moonHex = '#6366f1';

        if (idle.idle) {
          if (elapsed < 1.45) {
            hrSpring.set(9);
            minSpring.set(41);
            pmSpring.set(0);
            lastIdleIdx = -1;
          } else {
            const step = Math.floor((elapsed - 1.45) / 2.2) % idleTimes.length;
            const targetIdx = (step + 1) % idleTimes.length;
            if (targetIdx !== lastIdleIdx) {
              const st = idleTimes[targetIdx];
              hrSpring.set(st.h % 12 === 0 ? 12 : st.h % 12);
              minSpring.set(st.m);
              pmSpring.set(st.pm);
              lastIdleIdx = targetIdx;
            }
          }
        } else {
          lastIdleIdx = -1;
        }

        const hv = hrSpring.step(dt);
        const mv = minSpring.step(dt);
        const pv = FORMA.clamp(pmSpring.step(dt), 0, 1);
        const hAmt = hoverSpring.step(dt);

        const h12 = (((Math.round(hv) - 1) % 12) + 12) % 12 + 1;
        const h24 = (h12 % 12) + (pv > 0.5 ? 12 : 0) + ((((mv % 60) + 60) % 60) / 60);
        const isNight = h24 >= 18.5 || h24 < 5.5;
        const activeCol = isNight ? moonHex : sunHex;
        const refractBase = Number(FORMA.params.refract ?? 0.022) / 0.022;
        const dispBase = Number(FORMA.params.dispersion ?? 0.003) / 0.003;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = stageBg;
          ctx.fillRect(0, 0, bw, bh);
          drawDrumNumbers(ctx, g, hv, mv, pv, sunHex, moonHex, dark, false);
        });

        surface.renderLayers([
          {
            x: g.cx, y: g.wheelCy, w: g.pillW, h: g.pillH, r: g.pillH * 0.5,
            refract: 20 * g.s * refractBase,
            dispersion: 0.16 * dispBase,
            frost: 0.3,
            bevel: 16 * g.s,
            tintAlpha: dark ? 0.20 : 0.62,
            rimOutline: 0.32,
            shadowScale: 0.92,
            convexMag: 0.16,
            glowColor: isNight ? moonHex : '#94a3b8',
            glowStrength: isNight ? 0.30 : 0.14,
            lightX: pointerX || g.cx,
            lightY: pointerY || g.wheelCy,
            lightR: 120 * g.s,
            lightAlpha: hAmt * 0.65,
          },
        ], {
          dark,
          shadowMul: 1.0,
          shadowY: 11 * g.s,
          hitBoxes: [{ x: g.cx - g.pillW * 0.5, y: g.wheelCy - 72 * g.s, w: g.pillW, h: 144 * g.s }],
        });

        const ctx = fgCtx;
        ctx.save();
        ctx.setTransform(dims.dpr, 0, 0, dims.dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);

        // 1) Top Celestial Horizon Semicircular Arc
        const arcLeftA = Math.PI * 1.15;
        const arcRightA = Math.PI * 1.85;
        const arcSweep = arcRightA - arcLeftA;
        const dayNorm = FORMA.clamp((h24 - 6) / 16, 0.08, 0.94);
        const orbA = arcLeftA + dayNorm * arcSweep;
        const orbX = g.cx + Math.cos(orbA) * g.arcR;
        const orbY = g.arcCy + Math.sin(orbA) * g.arcR;

        // Remaining dotted arc
        ctx.save();
        ctx.setLineDash([2.5 * g.s, 4.5 * g.s]);
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.20)' : '#cbd5e1';
        ctx.lineWidth = 1.8 * g.s;
        ctx.beginPath();
        ctx.arc(g.cx, g.arcCy, g.arcR, arcLeftA, arcRightA);
        ctx.stroke();
        ctx.restore();

        // Completed golden arc
        const arcGrad = ctx.createLinearGradient(g.cx - g.arcR, g.arcCy, g.cx + g.arcR, g.arcCy);
        arcGrad.addColorStop(0, '#fbbf24');
        arcGrad.addColorStop(1, activeCol);
        ctx.strokeStyle = arcGrad;
        ctx.lineWidth = 2.8 * g.s;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(g.cx, g.arcCy, g.arcR, arcLeftA, orbA);
        ctx.stroke();

        // Glowing Celestial Orb (Sun or Indigo Crescent Moon)
        const halo = ctx.createRadialGradient(orbX, orbY, 2 * g.s, orbX, orbY, 26 * g.s);
        halo.addColorStop(0, activeCol + '77');
        halo.addColorStop(0.55, activeCol + '22');
        halo.addColorStop(1, activeCol + '00');
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(orbX, orbY, 26 * g.s, 0, Math.PI * 2);
        ctx.fill();

        if (!isNight) {
          ctx.fillStyle = sunHex;
          ctx.beginPath();
          ctx.arc(orbX, orbY, 8.8 * g.s, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#fef3c7';
          ctx.beginPath();
          ctx.arc(orbX - 2.0 * g.s, orbY - 2.0 * g.s, 3.0 * g.s, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.save();
          ctx.translate(orbX, orbY);
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(0, 0, 9.2 * g.s, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = moonHex;
          ctx.beginPath();
          ctx.arc(0, 0, 7.6 * g.s, 0.35, Math.PI * 1.65);
          ctx.arc(3.4 * g.s, -1.5 * g.s, 6.0 * g.s, Math.PI * 1.45, 0.55, true);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }

        // 2) Crisp center-row digits directly atop the WebGL2 floating crystal lens pill
        drawDrumNumbers(ctx, g, hv, mv, pv, sunHex, moonHex, dark, true);

        ctx.restore();
      });
    `,
  },

  // 50. apple-glass-calendar-lens
  {
    slug: 'apple-glass-calendar-lens',
    section: 'apple',
    group: 'apple-widgets',
    titleZh: '苹果液态玻璃日历放大镜日程卡',
    titleEn: 'Calendar Magnifier Event Card',
    summaryZh: '横向 7 日周历轨道搭载滑动 WebGL2 光学日期放大透镜，下方液态玻璃日程卡随所选日期弹性展开当日会议列表。',
    summaryEn: 'Horizontal 7-day week strip scrubbed by a gliding WebGL2 crystal date lens paired with an elastic liquid-glass agenda card below.',
    tags: ['液态玻璃', '苹果风', 'WebGL2', '光学放大镜'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '日程强调色', labelEn: 'Calendar Accent', type: 'color', defaultValue: '#3b82f6' },
      { key: 'refract', labelZh: '透镜放大率', labelEn: 'Lens Refraction', type: 'range', defaultValue: 0.026, min: 0.01, max: 0.055, step: 0.002 },
      { key: 'dispersion', labelZh: '色散强度', labelEn: 'Dispersion', type: 'range', defaultValue: 0.004, min: 0.001, max: 0.012, step: 0.001 },
    ],
    designNotes: {
      intentZh: '以极简周历放大镜 + 弹性高度日程卡重塑桌面日历组件，滑动日期透镜时下方玻璃日程卡随事件条数丝滑伸缩。',
      intentEn: 'Pairs a gliding crystal week-strip date magnifier with an elastic liquid-glass event card whose height adapts smoothly to each day’s agenda.',
      useCasesZh: ['桌面周历与日程小组件', '会议日程快速预览卡', '时间轴事件切换器'],
      useCasesEn: ['Desktop week calendar widgets', 'Quick agenda preview cards', 'Timeline event switchers'],
      engineeringZh: ['双 WebGL2 玻璃原语：顶部滑动日期光学透镜 + 底部弹性高度日程卡', '7 日日程映射与单/双事件卡片高度弹簧插值', '支持悬停、点击与水平拖拽切换焦点日期'],
      engineeringEn: ['Dual WebGL2 SDF primitives for sliding date lens and elastic agenda card', 'Spring-interpolated card height expanding seamlessly for multi-event days', 'Click and drag week-strip selection with smooth idle tour'],
    },
    html: `<div class="lg-wrap"><canvas class="gl-canvas" id="gl"></canvas><canvas class="fg-canvas" id="fg"></canvas></div>`,
    css: `
      .lg-wrap { position: relative; width: 100%; height: 100%; overflow: hidden; }
      .gl-canvas, .fg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
      .gl-canvas { cursor: pointer; touch-action: none; }
      .fg-canvas { pointer-events: none; }
    `,
    js: `
      const glCanvas = document.getElementById('gl');
      const fgCanvas = document.getElementById('fg');
      const fgCtx = fgCanvas.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(glCanvas);
      const idle = FORMA.createIdleController(stage, 2800);

      const week = [
        { dow: 'MON', day: 10, events: [{ title: 'Design Review', time: '09:30 – 10:30', col: '#3b82f6' }] },
        { dow: 'TUE', day: 11, events: [{ title: 'Glass Shader Lab', time: '13:00 – 14:30', col: '#8b5cf6' }] },
        { dow: 'WED', day: 12, events: [{ title: 'Motion Critique', time: '11:00 – 12:00', col: '#3b82f6' }] },
        {
          dow: 'THU', day: 13, events: [
            { title: 'Prototype Review', time: '14:00 – 15:30', col: '#3b82f6' },
            { title: 'Ship Motion v6', time: '17:00 – 18:00', col: '#22c55e' },
          ],
        },
        { dow: 'FRI', day: 14, events: [{ title: 'Keynote Rehearsal', time: '11:00 – 12:30', col: '#f59e0b' }] },
        { dow: 'SAT', day: 15, events: [{ title: 'Studio Open House', time: '10:00 – 12:00', col: '#10b981' }] },
        { dow: 'SUN', day: 16, events: [{ title: 'Weekly Reflection', time: '16:00 – 17:00', col: '#ec4899' }] },
      ];

      let activeIdx = 2; // WED 12
      const idxSpring = new FORMA.Spring(2, { stiffness: 210, damping: 23 });
      const heightSpring = new FORMA.Spring(92, { stiffness: 200, damping: 23 });
      const hoverSpring = new FORMA.Spring(0, { stiffness: 200, damping: 24 });
      let dims = surface.resize();
      let dragging = false;
      let pointerX = 0, pointerY = 0;

      function syncFg() {
        dims = surface.resize();
        fgCanvas.width = Math.max(1, Math.round(dims.width * dims.dpr));
        fgCanvas.height = Math.max(1, Math.round(dims.height * dims.dpr));
      }
      syncFg();

      const ro = new ResizeObserver(syncFg);
      ro.observe(glCanvas);

      function getGeom(w, h) {
        const s = Math.min(w / 640, h / 400);
        const stripW = 404 * s;
        const stripH = 62 * s;
        const cx = w * 0.5;
        const stripTop = h * 0.5 - 122 * s;
        const stripL = cx - stripW * 0.5;
        const cellW = stripW / 7;
        const cardTop = stripTop + stripH + 16 * s;
        return { s, stripW, stripH, cx, stripTop, stripL, cellW, cardTop };
      }

      function selectDay(idx) {
        activeIdx = FORMA.clamp(Math.round(idx), 0, 6);
        idxSpring.set(activeIdx);
        heightSpring.set(week[activeIdx].events.length > 1 ? 142 : 92);
      }

      function pickFromX(clientX) {
        const rect = glCanvas.getBoundingClientRect();
        const g = getGeom(dims.width, dims.height);
        const idx = Math.floor((clientX - rect.left - g.stripL) / g.cellW);
        selectDay(FORMA.clamp(idx, 0, 6));
      }

      glCanvas.addEventListener('pointerdown', (e) => {
        const rect = glCanvas.getBoundingClientRect();
        const py = e.clientY - rect.top;
        const g = getGeom(dims.width, dims.height);
        idle.markInput();
        if (py <= g.stripTop + g.stripH + 12 * g.s) {
          dragging = true;
          glCanvas.setPointerCapture(e.pointerId);
          pickFromX(e.clientX);
        }
      });
      glCanvas.addEventListener('pointermove', (e) => {
        const rect = glCanvas.getBoundingClientRect();
        pointerX = e.clientX - rect.left;
        pointerY = e.clientY - rect.top;
        hoverSpring.set(1);
        if (!dragging) return;
        idle.markInput();
        pickFromX(e.clientX);
      });
      glCanvas.addEventListener('pointerleave', () => {
        if (!dragging) hoverSpring.set(0);
      });
      glCanvas.addEventListener('pointerup', () => { dragging = false; });
      glCanvas.addEventListener('pointercancel', () => { dragging = false; });

      const idleDays = [2, 3, 4, 1];
      let lastIdleStep = -1;

      FORMA.createLoop(({ dt, elapsed }) => {
        const w = dims.width, h = dims.height;
        const g = getGeom(w, h);
        const dark = FORMA.theme === 'dark';
        const stageBg = dark ? '#090b10' : '#efeff4';
        if (document.body.style.backgroundColor !== stageBg) {
          document.body.style.backgroundColor = stageBg;
        }
        const accent = String(FORMA.params.accent || '#3b82f6');

        if (idle.idle) {
          if (elapsed < 2.25) {
            if (activeIdx !== 2) selectDay(2);
            lastIdleStep = -1;
          } else {
            const step = Math.floor((elapsed - 2.25) / 2.2) % idleDays.length;
            const targetIdx = (step + 1) % idleDays.length;
            if (targetIdx !== lastIdleStep) {
              selectDay(idleDays[targetIdx]);
              lastIdleStep = targetIdx;
            }
          }
        } else {
          lastIdleStep = -1;
        }

        const pos = FORMA.clamp(idxSpring.step(dt), 0, 6);
        const cardHBase = FORMA.clamp(heightSpring.step(dt), 86, 150);
        const hAmt = hoverSpring.step(dt);
        const cardH = cardHBase * g.s;
        const cardCy = g.cardTop + cardH * 0.5;
        const lensX = g.stripL + (pos + 0.5) * g.cellW;
        const lensY = g.stripTop + g.stripH * 0.5;
        const lensR = 30 * g.s;

        const curDay = week[Math.round(pos)];
        const leadCol = curDay.events[0].col || accent;
        const refractBase = Number(FORMA.params.refract ?? 0.026) / 0.026;
        const dispBase = Number(FORMA.params.dispersion ?? 0.004) / 0.004;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = stageBg;
          ctx.fillRect(0, 0, bw, bh);

          // Recessed week rail + weekday labels baked in background so the sliding WebGL2 lens optically magnifies & refracts them
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.065)';
          ctx.beginPath();
          ctx.roundRect(g.stripL, g.stripTop, g.stripW, g.stripH, g.stripH * 0.5);
          ctx.fill();

          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          for (let i = 0; i < 7; i++) {
            const cxCell = g.stripL + (i + 0.5) * g.cellW;
            const isSel = Math.abs(pos - i) < 0.5;
            ctx.fillStyle = isSel ? (week[i].events[0].col || accent) : (dark ? 'rgba(226,232,240,0.44)' : '#94a3b8');
            ctx.font = '700 ' + (8.5 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
            ctx.fillText(week[i].dow, cxCell, lensY - 10 * g.s);

            ctx.fillStyle = isSel ? (dark ? '#ffffff' : '#0f172a') : (dark ? 'rgba(226,232,240,0.72)' : '#475569');
            ctx.font = (isSel ? '700 ' : '600 ') + (15 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
            ctx.fillText(String(week[i].day), cxCell, lensY + 8 * g.s);
          }
        });

        surface.renderLayers([
          {
            x: lensX, y: lensY, r: lensR, circle: true,
            refract: 18 * g.s * refractBase,
            dispersion: 0.14 * dispBase,
            frost: 0.3,
            bevel: 12 * g.s,
            tintAlpha: dark ? 0.22 : 0.72,
            rimOutline: 0.32,
            shadowScale: 0.75,
            convexMag: 0.18,
            glowColor: leadCol,
            glowStrength: 0.06,
          },
          {
            x: g.cx, y: cardCy, w: g.stripW, h: cardH, r: 24 * g.s,
            refract: 16 * g.s,
            dispersion: 0.12,
            frost: 2.2,
            bevel: 18 * g.s,
            tintAlpha: dark ? 0.22 : 0.86,
            rimOutline: 0.28,
            shadowScale: 1.02,
            glowColor: dark ? leadCol : '#94a3b8',
            glowStrength: dark ? 0.28 : 0.08,
            lightX: pointerX || g.cx,
            lightY: pointerY || cardCy,
            lightR: 130 * g.s,
            lightAlpha: hAmt * 0.65,
          },
        ], { dark, shadowMul: 1.0, shadowY: 10 * g.s });

        const ctx = fgCtx;
        ctx.save();
        ctx.setTransform(dims.dpr, 0, 0, dims.dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);

        // Week strip recessed track subtle rim outside sliding WebGL2 lens
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 0, w, h);
        ctx.arc(lensX, lensY, lensR, 0, Math.PI * 2, true);
        ctx.clip('evenodd');
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.05)';
        ctx.lineWidth = 1 * g.s;
        ctx.beginPath();
        ctx.roundRect(g.stripL, g.stripTop, g.stripW, g.stripH, g.stripH * 0.5);
        ctx.stroke();
        ctx.restore();

        // Crisp optically magnified active date inside sliding WebGL2 lens
        ctx.save();
        ctx.beginPath();
        ctx.arc(lensX, lensY, lensR - 1.5 * g.s, 0, Math.PI * 2);
        ctx.clip();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        for (let i = 0; i < 7; i++) {
          const dist = Math.abs(pos - i);
          if (dist > 1.05) continue;
          const cxCell = g.stripL + (i + 0.5) * g.cellW;
          const magX = lensX + (cxCell - lensX) * 1.10;
          ctx.fillStyle = week[i].events[0].col || accent;
          ctx.font = '700 ' + (9.2 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          ctx.fillText(week[i].dow, magX, lensY - 10 * g.s);

          ctx.fillStyle = dark ? '#ffffff' : '#0f172a';
          ctx.font = '700 ' + (16.5 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
          ctx.fillText(String(week[i].day), magX, lensY + 8 * g.s);
        }
        ctx.restore();

        // Crisp agenda items directly inside the WebGL2 elastic liquid-glass card
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(g.stripL, g.cardTop, g.stripW, cardH, 24 * g.s);
        ctx.clip();

        const evList = curDay.events;
        const rowH = 50 * g.s;
        const firstY = g.cardTop + (evList.length > 1 ? 18 * g.s : (cardH - rowH) * 0.5);

        for (let i = 0; i < evList.length; i++) {
          const ev = evList[i];
          const ry = firstY + i * (rowH + 4 * g.s);
          const bx = g.stripL + 24 * g.s;

          ctx.fillStyle = ev.col;
          ctx.beginPath();
          ctx.roundRect(bx, ry + 8 * g.s, 3.8 * g.s, 34 * g.s, 1.9 * g.s);
          ctx.fill();

          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = dark ? '#ffffff' : '#0f172a';
          ctx.font = '700 ' + (14.5 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
          ctx.fillText(ev.title, bx + 14 * g.s, ry + 16 * g.s);

          ctx.fillStyle = dark ? 'rgba(226,232,240,0.52)' : '#94a3b8';
          ctx.font = '500 ' + (11.5 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          ctx.fillText(ev.time, bx + 14 * g.s, ry + 34 * g.s);
        }

        ctx.restore();
        ctx.restore();
      });
    `,
  },
];
