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
      { key: 'accent', labelZh: '光晕高亮色', labelEn: 'Aura Accent', type: 'color', defaultValue: '#ff9500' },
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
      const idle = FORMA.createIdleController(stage, 2400);

      const uvSpring = new FORMA.Spring(6.0, { stiffness: 190, damping: 22 });
      let dims = surface.resize();
      let dragging = false;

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
        const s = Math.min(w / 620, h / 420);
        const cw = 438 * s;
        const ch = 184 * s;
        const cx = w * 0.5;
        const cy = h * 0.5;
        const left = cx - cw * 0.5;
        const top = cy - ch * 0.5;
        const padX = 28 * s;
        const barX = left + padX;
        const barW = cw - padX * 2;
        const barY = top + ch * 0.67;
        return { s, cw, ch, cx, cy, left, top, padX, barX, barW, barY, cr: 30 * s };
      }

      function hexRgb(hex) {
        const c = String(hex || '#ff9500').replace('#', '');
        const n = parseInt(c, 16) || 0xff9500;
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      const specStops = [
        [0.0, '#34c759'],
        [0.24, '#facc15'],
        [0.50, '#ff9500'],
        [0.75, '#ff3b30'],
        [1.0, '#af52de'],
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
        return '#af52de';
      }

      function setFromClientX(clientX) {
        const rect = glCanvas.getBoundingClientRect();
        const g = getGeom(dims.width, dims.height);
        const norm = FORMA.clamp((clientX - rect.left - g.barX) / g.barW, 0, 1);
        uvSpring.set(norm * 11);
      }

      glCanvas.addEventListener('pointerdown', (e) => {
        dragging = true;
        glCanvas.setPointerCapture(e.pointerId);
        idle.markInput();
        setFromClientX(e.clientX);
      });
      glCanvas.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        idle.markInput();
        setFromClientX(e.clientX);
      });
      glCanvas.addEventListener('pointerup', () => { dragging = false; });
      glCanvas.addEventListener('pointercancel', () => { dragging = false; });

      function drawSpectrumBar(ctx, g) {
        const bh = 14 * g.s;
        const grad = ctx.createLinearGradient(g.barX, 0, g.barX + g.barW, 0);
        grad.addColorStop(0.0, '#34c759');
        grad.addColorStop(0.24, '#facc15');
        grad.addColorStop(0.50, '#ff9500');
        grad.addColorStop(0.75, '#ff3b30');
        grad.addColorStop(1.0, '#af52de');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.roundRect(g.barX, g.barY - bh * 0.5, g.barW, bh, bh * 0.5);
        ctx.fill();
      }

      const idleStops = [6, 2, 9, 4, 11];

      FORMA.createLoop(({ dt, elapsed }) => {
        const w = dims.width, h = dims.height;
        const g = getGeom(w, h);
        const dark = FORMA.theme === 'dark';

        if (idle.idle) {
          const cyc = (Math.max(0, elapsed) / 1.85) % idleStops.length;
          const idx = Math.floor(cyc);
          const frac = cyc - idx;
          const holdTarget = frac < 0.78
            ? idleStops[idx]
            : FORMA.lerp(idleStops[idx], idleStops[(idx + 1) % idleStops.length], (frac - 0.78) / 0.22);
          uvSpring.set(holdTarget);
        }

        const uv = FORMA.clamp(uvSpring.step(dt), 0, 11);
        const uvInt = Math.round(uv);
        const norm = uv / 11;
        const meta = getUvMeta(uvInt);
        const beadColor = sampleSpectrum(norm);
        const beadX = g.barX + norm * g.barW;
        const beadR = 22 * g.s;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#090b10' : '#ffffff';
          ctx.fillRect(0, 0, bw, bh);
          drawSpectrumBar(ctx, g);
        });

        surface.render([
          { x: g.cx, y: g.cy, w: g.cw, h: g.ch, r: g.cr },
          { x: beadX, y: g.barY, r: beadR, circle: true },
        ], {
          time: elapsed,
          dark,
          glassDark: dark,
          smoothK: 0.004,
          bevelWidth: 0.025,
          refract: Number(FORMA.params.refract ?? 0.024),
          dispersion: Number(FORMA.params.dispersion ?? 0.004),
          blurRadius: 2.0,
          tintAlpha: dark ? 0.2 : 0.76,
          accent: beadColor,
          glowColor: beadColor,
          glowStrength: dark ? 0.34 : 0.16,
        });

        const ctx = fgCtx;
        ctx.save();
        ctx.setTransform(dims.dpr, 0, 0, dims.dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);

        // Localized soft warm glow beneath bead inside card
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(g.left, g.top, g.cw, g.ch, g.cr);
        ctx.clip();
        const localGlow = ctx.createRadialGradient(beadX, g.barY + 6 * g.s, 4 * g.s, beadX, g.barY + 6 * g.s, 96 * g.s);
        localGlow.addColorStop(0, beadColor + (dark ? '30' : '24'));
        localGlow.addColorStop(1, beadColor + '00');
        ctx.fillStyle = localGlow;
        ctx.fillRect(g.left, g.top, g.cw, g.ch);
        ctx.restore();

        // Crisp subtle card inner highlight
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.95)';
        ctx.lineWidth = 1.4 * g.s;
        ctx.beginPath();
        ctx.roundRect(g.left + 1, g.top + 1, g.cw - 2, g.ch - 2, g.cr);
        ctx.stroke();

        // Sun icon inside soft circular tint badge
        const sunX = g.barX + 20 * g.s;
        const sunY = g.top + 52 * g.s;
        ctx.fillStyle = meta.color + (dark ? '2c' : '1a');
        ctx.beginPath();
        ctx.arc(sunX, sunY, 19 * g.s, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = meta.color;
        ctx.strokeStyle = meta.color;
        ctx.lineWidth = 2.0 * g.s;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(sunX, sunY, 5.6 * g.s, 0, Math.PI * 2);
        ctx.fill();
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * Math.PI * 2 + elapsed * 0.22;
          ctx.beginPath();
          ctx.moveTo(sunX + Math.cos(a) * 8.6 * g.s, sunY + Math.sin(a) * 8.6 * g.s);
          ctx.lineTo(sunX + Math.cos(a) * 12.2 * g.s, sunY + Math.sin(a) * 12.2 * g.s);
          ctx.stroke();
        }

        // Title: "UV 6 · High" + subtitle
        const tx = sunX + 30 * g.s;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = dark ? '#f8fafc' : '#0f172a';
        ctx.font = '700 ' + (25.5 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
        const uvStr = 'UV ' + uvInt;
        ctx.fillText(uvStr, tx, g.top + 43 * g.s);
        const uvW = ctx.measureText(uvStr).width;

        ctx.fillStyle = dark ? 'rgba(255,255,255,0.3)' : 'rgba(15,23,42,0.22)';
        ctx.font = '500 ' + (18 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        ctx.fillText('·', tx + uvW + 7 * g.s, g.top + 43 * g.s);

        ctx.fillStyle = meta.color;
        ctx.font = '700 ' + (20.5 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
        ctx.fillText(meta.level, tx + uvW + 18 * g.s, g.top + 44 * g.s);

        ctx.fillStyle = dark ? 'rgba(226,232,240,0.68)' : '#64748b';
        ctx.font = '500 ' + (13 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        ctx.fillText(meta.tip, tx, g.top + 66 * g.s);

        // Top-right score pill "6 / 11"
        const pillText = uvInt + ' / 11';
        ctx.font = '700 ' + (12.5 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        const pillW = Math.max(58 * g.s, ctx.measureText(pillText).width + 22 * g.s);
        const pillH = 26 * g.s;
        const pillX = g.barX + g.barW - pillW;
        const pillY = g.top + 30 * g.s;
        ctx.fillStyle = meta.color + (dark ? '2b' : '1a');
        ctx.beginPath();
        ctx.roundRect(pillX, pillY, pillW, pillH, pillH * 0.5);
        ctx.fill();

        ctx.textAlign = 'center';
        ctx.fillStyle = dark ? meta.color : meta.badgeText;
        ctx.fillText(pillText, pillX + pillW * 0.5, pillY + pillH * 0.52);

        // Crisp spectrum bar on foreground
        drawSpectrumBar(ctx, g);

        // Glowing glass indicator bead matching exact spectrum color
        ctx.save();
        ctx.shadowColor = beadColor + '7a';
        ctx.shadowBlur = 16 * g.s;
        ctx.shadowOffsetY = 4 * g.s;
        const beadGrad = ctx.createRadialGradient(beadX - 5 * g.s, g.barY - 6 * g.s, 2 * g.s, beadX, g.barY, beadR);
        beadGrad.addColorStop(0, '#fffef2');
        beadGrad.addColorStop(0.32, beadColor + 'ee');
        beadGrad.addColorStop(0.82, beadColor);
        beadGrad.addColorStop(1, beadColor);
        ctx.fillStyle = beadGrad;
        ctx.beginPath();
        ctx.arc(beadX, g.barY, beadR - 2.2 * g.s, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Crisp white liquid-glass outer ring on bead
        ctx.strokeStyle = 'rgba(255,255,255,0.96)';
        ctx.lineWidth = 3.2 * g.s;
        ctx.beginPath();
        ctx.arc(beadX, g.barY, beadR - 2 * g.s, 0, Math.PI * 2);
        ctx.stroke();

        // Subtle inner crystal rim
        ctx.strokeStyle = 'rgba(255,255,255,0.45)';
        ctx.lineWidth = 1.2 * g.s;
        ctx.beginPath();
        ctx.arc(beadX, g.barY, beadR - 5.2 * g.s, 0, Math.PI * 2);
        ctx.stroke();

        // Top specular crescent on bead
        const spec = ctx.createLinearGradient(beadX, g.barY - beadR, beadX, g.barY + 2 * g.s);
        spec.addColorStop(0, 'rgba(255,255,255,0.78)');
        spec.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = spec;
        ctx.beginPath();
        ctx.ellipse(beadX, g.barY - beadR * 0.34, beadR * 0.56, beadR * 0.28, 0, 0, Math.PI * 2);
        ctx.fill();

        // Scale labels: 0, 3, 6, 9, 11
        const ticks = [0, 3, 6, 9, 11];
        const tickY = g.barY + 29 * g.s;
        ctx.textAlign = 'center';
        for (let i = 0; i < ticks.length; i++) {
          const tv = ticks[i];
          const txPos = g.barX + (tv / 11) * g.barW;
          const isNear = Math.abs(uv - tv) < 1.35;
          ctx.fillStyle = isNear ? (dark ? '#f8fafc' : '#0f172a') : (dark ? 'rgba(226,232,240,0.42)' : '#94a3b8');
          ctx.font = (isNear ? '700 ' : '500 ') + (11.5 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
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
      const idle = FORMA.createIdleController(stage, 2400);

      const scrubSpring = new FORMA.Spring(0.56, { stiffness: 165, damping: 22 });
      let dims = surface.resize();
      let dragging = false;

      function syncFg() {
        dims = surface.resize();
        fgCanvas.width = Math.max(1, Math.round(dims.width * dims.dpr));
        fgCanvas.height = Math.max(1, Math.round(dims.height * dims.dpr));
      }
      syncFg();

      const ro = new ResizeObserver(syncFg);
      ro.observe(glCanvas);

      // Alpine elevation profile (meters, 1580..2180)
      const ridge = [1690, 1742, 1726, 1796, 1852, 1938, 1978, 1842];
      const backRidge = [1845, 1945, 2060, 1955, 2085, 2145, 1990, 1920];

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
        const s = Math.min(w / 620, h / 440);
        const cw = 438 * s;
        const ch = 252 * s;
        const cx = w * 0.5;
        const cy = h * 0.5;
        const left = cx - cw * 0.5;
        const top = cy - ch * 0.5;
        const plotL = left + 4 * s;
        const plotR = left + cw - 62 * s;
        const plotT = top + 52 * s;
        const plotB = top + ch - 12 * s;
        return { s, cw, ch, cx, cy, left, top, cr: 30 * s, plotL, plotR, plotW: plotR - plotL, plotT, plotB };
      }

      function altToY(m, g) {
        const norm = (m - 1520) / 760;
        return FORMA.lerp(g.plotB, g.plotT, FORMA.clamp(norm, 0, 1));
      }

      function setFromClientX(clientX) {
        const rect = glCanvas.getBoundingClientRect();
        const g = getGeom(dims.width, dims.height);
        const norm = FORMA.clamp((clientX - rect.left - g.plotL) / g.plotW, 0.08, 0.94);
        scrubSpring.set(norm);
      }

      glCanvas.addEventListener('pointerdown', (e) => {
        dragging = true;
        glCanvas.setPointerCapture(e.pointerId);
        idle.markInput();
        setFromClientX(e.clientX);
      });
      glCanvas.addEventListener('pointermove', (e) => {
        if (dragging || e.pointerType === 'mouse') {
          if (dragging) idle.markInput();
          if (dragging) setFromClientX(e.clientX);
        }
      });
      glCanvas.addEventListener('pointerup', () => { dragging = false; });
      glCanvas.addEventListener('pointercancel', () => { dragging = false; });

      function drawTerrain(ctx, g, accent, dark) {
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(g.left + 3 * g.s, g.top + 3 * g.s, g.cw - 6 * g.s, g.ch - 6 * g.s, g.cr - 3 * g.s);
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
        bgRidgeGrad.addColorStop(0, dark ? 'rgba(148,163,184,0.22)' : 'rgba(154,173,204,0.34)');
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
        const areaGrad = ctx.createLinearGradient(0, g.plotT + 20 * g.s, 0, g.plotB + 8 * g.s);
        areaGrad.addColorStop(0, dark ? 'rgba(59,130,246,0.44)' : 'rgba(96,165,250,0.48)');
        areaGrad.addColorStop(0.55, dark ? 'rgba(59,130,246,0.18)' : 'rgba(147,197,253,0.30)');
        areaGrad.addColorStop(1, dark ? 'rgba(59,130,246,0.04)' : 'rgba(219,234,254,0.18)');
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
        ctx.shadowBlur = 8 * g.s;
        ctx.strokeStyle = accent;
        ctx.lineWidth = 2.8 * g.s;
        ctx.lineCap = 'round';
        ctx.stroke();
        ctx.restore();

        ctx.restore();
      }

      FORMA.createLoop(({ dt, elapsed }) => {
        const w = dims.width, h = dims.height;
        const g = getGeom(w, h);
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#3b82f6');

        if (idle.idle) {
          // Hold near iconic 1,842m peak slope initially, then cruise smoothly
          const phase = Math.max(0, elapsed - 0.35);
          const wave = 0.56 - 0.28 * Math.sin(phase * 0.78);
          scrubSpring.set(FORMA.clamp(wave, 0.22, 0.84));
        }

        const t = FORMA.clamp(scrubSpring.step(dt), 0.08, 0.94);
        const elev = catmull(ridge, t);
        const elevPrev = catmull(ridge, Math.max(0, t - 0.035));
        const elevNext = catmull(ridge, Math.min(1, t + 0.035));
        const slopeDeg = FORMA.clamp(((elevNext - elevPrev) / 36) * 10, -14, 18);
        const gain = Math.max(0, Math.round(elev - 1718));

        const ptX = g.plotL + t * g.plotW;
        const ptY = altToY(elev, g);

        const pillW = 204 * g.s;
        const pillH = 42 * g.s;
        const pillX = FORMA.clamp(ptX - 6 * g.s, g.left + pillW * 0.5 + 16 * g.s, g.plotR - pillW * 0.5 + 4 * g.s);
        const pillY = Math.max(g.top + 78 * g.s, ptY - 36 * g.s);

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#090b10' : '#f4f5f9';
          ctx.fillRect(0, 0, bw, bh);
          drawTerrain(ctx, g, accent, dark);
        });

        surface.render([
          { x: g.cx, y: g.cy, w: g.cw, h: g.ch, r: g.cr },
          { x: pillX, y: pillY, w: pillW, h: pillH, r: pillH * 0.5 },
        ], {
          time: elapsed,
          dark,
          glassDark: dark,
          smoothK: 0.004,
          bevelWidth: 0.025,
          refract: Number(FORMA.params.refract ?? 0.022),
          dispersion: Number(FORMA.params.dispersion ?? 0.003),
          blurRadius: 2.0,
          tintAlpha: dark ? 0.18 : 0.72,
          accent,
          glowColor: '#60a5fa',
          glowStrength: dark ? 0.30 : 0.16,
        });

        const ctx = fgCtx;
        ctx.save();
        ctx.setTransform(dims.dpr, 0, 0, dims.dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);

        // Crisp foreground terrain
        drawTerrain(ctx, g, accent, dark);

        // Right Y-axis spine + tick marks + labels (2,200m .. 1,600m)
        const levels = [2200, 2000, 1800, 1600];
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.12)';
        ctx.lineWidth = 1.1 * g.s;
        ctx.beginPath();
        ctx.moveTo(g.plotR, g.plotT - 4 * g.s);
        ctx.lineTo(g.plotR, g.plotB + 2 * g.s);
        ctx.stroke();

        ctx.font = '600 ' + (10.5 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        for (let i = 0; i < levels.length; i++) {
          const ly = altToY(levels[i], g);
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.06)' : 'rgba(15,23,42,0.05)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(g.plotL, ly);
          ctx.lineTo(g.plotR, ly);
          ctx.stroke();

          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.2)' : 'rgba(15,23,42,0.18)';
          ctx.lineWidth = 1.1 * g.s;
          ctx.beginPath();
          ctx.moveTo(g.plotR, ly);
          ctx.lineTo(g.plotR + 5 * g.s, ly);
          ctx.stroke();

          ctx.fillStyle = dark ? 'rgba(226,232,240,0.58)' : '#64748b';
          ctx.fillText(levels[i].toLocaleString('en-US') + 'm', g.plotR + 9 * g.s, ly);
        }

        // Subtle card rim
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.16)' : 'rgba(255,255,255,0.96)';
        ctx.lineWidth = 1.6 * g.s;
        ctx.beginPath();
        ctx.roundRect(g.left + 1, g.top + 1, g.cw - 2, g.ch - 2, g.cr);
        ctx.stroke();

        // Header: Indigo mountain icon + ELEVATION + +10.3° GRADE
        const hx = g.left + 24 * g.s;
        const hy = g.top + 30 * g.s;
        ctx.fillStyle = '#5856d6';
        ctx.beginPath();
        ctx.moveTo(hx, hy + 5 * g.s);
        ctx.lineTo(hx + 5.8 * g.s, hy - 4.6 * g.s);
        ctx.lineTo(hx + 10.2 * g.s, hy + 1.4 * g.s);
        ctx.lineTo(hx + 13.5 * g.s, hy - 2.8 * g.s);
        ctx.lineTo(hx + 18.2 * g.s, hy + 5 * g.s);
        ctx.closePath();
        ctx.fill();

        ctx.textAlign = 'left';
        ctx.fillStyle = dark ? 'rgba(226,232,240,0.74)' : '#475569';
        ctx.font = '700 ' + (11 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        ctx.fillText('ELEVATION', hx + 24 * g.s, hy + 0.5 * g.s);

        ctx.textAlign = 'right';
        ctx.fillStyle = '#f59e0b';
        ctx.font = '700 ' + (11.5 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        const sign = slopeDeg >= 0 ? '+' : '';
        ctx.fillText(sign + slopeDeg.toFixed(1) + '° GRADE', g.plotR - 4 * g.s, hy + 0.5 * g.s);

        // Horizontal dashed orange elevation guide line across plot
        ctx.save();
        ctx.setLineDash([4 * g.s, 4 * g.s]);
        ctx.strokeStyle = dark ? 'rgba(245,158,11,0.42)' : 'rgba(245,158,11,0.36)';
        ctx.lineWidth = 1.15 * g.s;
        ctx.beginPath();
        ctx.moveTo(g.plotL + 6 * g.s, ptY);
        ctx.lineTo(g.plotR, ptY);
        ctx.stroke();
        ctx.restore();

        // Active glowing amber marker on ridge curve
        const dotHalo = ctx.createRadialGradient(ptX, ptY, 2 * g.s, ptX, ptY, 16 * g.s);
        dotHalo.addColorStop(0, 'rgba(245,158,11,0.45)');
        dotHalo.addColorStop(1, 'rgba(245,158,11,0)');
        ctx.fillStyle = dotHalo;
        ctx.beginPath();
        ctx.arc(ptX, ptY, 16 * g.s, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#f59e0b';
        ctx.beginPath();
        ctx.arc(ptX, ptY, 6 * g.s, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2.6 * g.s;
        ctx.stroke();

        // Floating liquid glass callout pill foreground
        ctx.save();
        ctx.shadowColor = 'rgba(15,23,42,0.16)';
        ctx.shadowBlur = 18 * g.s;
        ctx.shadowOffsetY = 6 * g.s;
        const pillGrad = ctx.createLinearGradient(0, pillY - pillH * 0.5, 0, pillY + pillH * 0.5);
        if (dark) {
          pillGrad.addColorStop(0, 'rgba(34,42,58,0.88)');
          pillGrad.addColorStop(1, 'rgba(22,28,40,0.82)');
        } else {
          pillGrad.addColorStop(0, 'rgba(255,255,255,0.95)');
          pillGrad.addColorStop(1, 'rgba(246,249,255,0.86)');
        }
        ctx.fillStyle = pillGrad;
        ctx.beginPath();
        ctx.roundRect(pillX - pillW * 0.5, pillY - pillH * 0.5, pillW, pillH, pillH * 0.5);
        ctx.fill();
        ctx.restore();

        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.98)';
        ctx.lineWidth = 1.5 * g.s;
        ctx.beginPath();
        ctx.roundRect(pillX - pillW * 0.5, pillY - pillH * 0.5, pillW, pillH, pillH * 0.5);
        ctx.stroke();

        // Small orange up-triangle + "1,842 m" + "+124 m Gain"
        const px0 = pillX - pillW * 0.5 + 17 * g.s;
        ctx.fillStyle = '#f59e0b';
        ctx.beginPath();
        ctx.moveTo(px0 + 4.5 * g.s, pillY - 4 * g.s);
        ctx.lineTo(px0 + 9 * g.s, pillY + 4 * g.s);
        ctx.lineTo(px0, pillY + 4 * g.s);
        ctx.closePath();
        ctx.fill();

        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = dark ? '#f8fafc' : '#0f172a';
        ctx.font = '700 ' + (15 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
        const elevStr = Math.round(elev).toLocaleString('en-US') + ' m';
        ctx.fillText(elevStr, px0 + 15 * g.s, pillY + 0.5 * g.s);
        const ew = ctx.measureText(elevStr).width;

        ctx.fillStyle = '#f59e0b';
        ctx.font = '700 ' + (12.5 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        ctx.fillText('+' + gain + ' m Gain', px0 + 22 * g.s + ew, pillY + 0.5 * g.s);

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
      intentZh: '复刻极简画廊风苹果智能温控卡，将主卡体、左右双侧实体玻璃加减球与底部三段式模式切换融为一体。',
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
      const idle = FORMA.createIdleController(stage, 2600);

      let targetTemp = 21;
      let modeIdx = 0; // 0: Cool, 1: Heat, 2: Auto
      const tempSpring = new FORMA.Spring(21.0, { stiffness: 190, damping: 22 });
      const segSpring = new FORMA.Spring(0, { stiffness: 220, damping: 23 });
      const minusPulse = new FORMA.Spring(1, { stiffness: 320, damping: 18 });
      const plusPulse = new FORMA.Spring(1, { stiffness: 320, damping: 18 });
      let dims = surface.resize();
      let draggingCard = false;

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
        const s = Math.min(w / 620, h / 430);
        const cw = 328 * s;
        const ch = 200 * s;
        const cx = w * 0.5;
        const cy = h * 0.5;
        const left = cx - cw * 0.5;
        const top = cy - ch * 0.5;
        const orbR = 22 * s;
        const orbGap = 34 * s;
        const minusX = left - orbGap;
        const plusX = left + cw + orbGap;
        const segW = cw - 44 * s;
        const segH = 38 * s;
        const segX = cx - segW * 0.5;
        const segY = top + ch - segH - 18 * s;
        return { s, cw, ch, cx, cy, left, top, cr: 32 * s, orbR, minusX, plusX, segX, segY, segW, segH };
      }

      glCanvas.addEventListener('pointerdown', (e) => {
        const rect = glCanvas.getBoundingClientRect();
        const px = e.clientX - rect.left;
        const py = e.clientY - rect.top;
        const g = getGeom(dims.width, dims.height);
        idle.markInput();

        if (Math.hypot(px - g.minusX, py - g.cy) <= g.orbR * 1.3) {
          targetTemp = FORMA.clamp(targetTemp - 1, 16, 28);
          tempSpring.set(targetTemp);
          minusPulse.snap(0.86);
          minusPulse.set(1);
          return;
        }
        if (Math.hypot(px - g.plusX, py - g.cy) <= g.orbR * 1.3) {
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
        draggingCard = true;
        glCanvas.setPointerCapture(e.pointerId);
        modeIdx = (modeIdx + 1) % 3;
        segSpring.set(modeIdx);
        targetTemp = modeIdx === 0 ? 21 : (modeIdx === 1 ? 24 : 22);
        tempSpring.set(targetTemp);
      });
      glCanvas.addEventListener('pointermove', (e) => {
        if (!draggingCard) return;
        idle.markInput();
        const rect = glCanvas.getBoundingClientRect();
        const g = getGeom(dims.width, dims.height);
        const norm = FORMA.clamp((e.clientX - rect.left - g.left) / g.cw, 0, 1);
        targetTemp = Math.round(16 + norm * 12);
        modeIdx = targetTemp <= 21 ? 0 : (targetTemp >= 23 ? 1 : 2);
        tempSpring.set(targetTemp);
        segSpring.set(modeIdx);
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
        { mode: 0, temp: 21 },
        { mode: 0, temp: 22 },
        { mode: 1, temp: 24 },
        { mode: 2, temp: 22 },
      ];
      let lastIdleStep = -1;

      FORMA.createLoop(({ dt, elapsed }) => {
        const w = dims.width, h = dims.height;
        const g = getGeom(w, h);
        const dark = FORMA.theme === 'dark';
        const warmHex = String(FORMA.params.accent || '#ff8a00');
        modes[1].color = warmHex;

        if (idle.idle) {
          const step = Math.floor(Math.max(0, elapsed) / 1.15) % idleSeq.length;
          if (step !== lastIdleStep) {
            const prevTemp = targetTemp;
            modeIdx = idleSeq[step].mode;
            targetTemp = idleSeq[step].temp;
            if (targetTemp < prevTemp) { minusPulse.snap(0.88); minusPulse.set(1); }
            if (targetTemp > prevTemp) { plusPulse.snap(0.88); plusPulse.set(1); }
            lastIdleStep = step;
          }
          tempSpring.set(targetTemp + Math.sin(elapsed * 2.0) * 0.14);
          segSpring.set(modeIdx);
        } else {
          lastIdleStep = -1;
        }

        const temp = FORMA.clamp(tempSpring.step(dt), 16, 28);
        const segPos = FORMA.clamp(segSpring.step(dt), 0, 2);
        const mScale = minusPulse.step(dt);
        const pScale = plusPulse.step(dt);

        const activeCol = segPos <= 1
          ? lerpHex(modes[0].color, modes[1].color, segPos)
          : lerpHex(modes[1].color, modes[2].color, segPos - 1);
        const activeMode = modes[Math.round(segPos)];
        const tempInt = Math.round(temp);

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#090b10' : '#ffffff';
          ctx.fillRect(0, 0, bw, bh);
        });

        surface.render([
          { x: g.cx, y: g.cy, w: g.cw, h: g.ch, r: g.cr },
          { x: g.minusX, y: g.cy, r: g.orbR * mScale, circle: true },
          { x: g.plusX, y: g.cy, r: g.orbR * pScale, circle: true },
        ], {
          time: elapsed,
          dark,
          glassDark: dark,
          smoothK: 0.004,
          bevelWidth: 0.025,
          refract: Number(FORMA.params.refract ?? 0.022),
          dispersion: Number(FORMA.params.dispersion ?? 0.003),
          blurRadius: 2.0,
          tintAlpha: dark ? 0.18 : 0.78,
          accent: activeCol,
          glowColor: activeCol,
          glowStrength: dark ? 0.36 : 0.22,
        });

        const ctx = fgCtx;
        ctx.save();
        ctx.setTransform(dims.dpr, 0, 0, dims.dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);

        // Crisp card & orb white glass rim
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.92)';
        ctx.lineWidth = 1.2 * g.s;
        ctx.beginPath();
        ctx.roundRect(g.left + 1, g.top + 1, g.cw - 2, g.ch - 2, g.cr);
        ctx.stroke();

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

        // Top mode header ("* Cool · 22°" / "Flame Heat · 24°")
        const hdrY = g.top + 30 * g.s;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = '700 ' + (12 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        const modeTxt = activeMode.name + '  ·  ' + tempInt + '°';
        const tw = ctx.measureText(modeTxt).width;
        const icX = g.cx - tw * 0.5 - 10 * g.s;

        // Mode vector icon
        ctx.fillStyle = activeCol;
        ctx.strokeStyle = activeCol;
        if (Math.round(segPos) === 0) {
          // Snowflake
          ctx.lineWidth = 1.4 * g.s;
          for (let i = 0; i < 3; i++) {
            const a = (i / 3) * Math.PI;
            ctx.beginPath();
            ctx.moveTo(icX - Math.cos(a) * 5 * g.s, hdrY - Math.sin(a) * 5 * g.s);
            ctx.lineTo(icX + Math.cos(a) * 5 * g.s, hdrY + Math.sin(a) * 5 * g.s);
            ctx.stroke();
          }
        } else if (Math.round(segPos) === 1) {
          // Flame droplet
          ctx.beginPath();
          ctx.moveTo(icX, hdrY - 5.5 * g.s);
          ctx.bezierCurveTo(icX + 5 * g.s, hdrY - 0.5 * g.s, icX + 4.5 * g.s, hdrY + 5 * g.s, icX, hdrY + 5 * g.s);
          ctx.bezierCurveTo(icX - 4.5 * g.s, hdrY + 5 * g.s, icX - 5 * g.s, hdrY - 0.5 * g.s, icX, hdrY - 5.5 * g.s);
          ctx.fill();
        } else {
          // Auto leaf/dot
          ctx.beginPath();
          ctx.arc(icX, hdrY, 4.2 * g.s, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = activeCol;
        ctx.fillText(activeMode.name, g.cx - 14 * g.s, hdrY + 0.5 * g.s);
        ctx.fillStyle = dark ? 'rgba(226,232,240,0.52)' : '#94a3b8';
        ctx.font = '600 ' + (12 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        ctx.fillText('·  ' + tempInt + '°', g.cx + 18 * g.s, hdrY + 0.5 * g.s);

        // Hero temperature figure
        ctx.fillStyle = dark ? '#ffffff' : '#0f172a';
        ctx.font = '500 ' + (56 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
        const numStr = String(tempInt);
        ctx.fillText(numStr, g.cx - 4 * g.s, g.top + 78 * g.s);
        const numW = ctx.measureText(numStr).width;
        ctx.font = '400 ' + (28 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
        ctx.fillStyle = dark ? 'rgba(255,255,255,0.68)' : '#475569';
        ctx.fillText('°', g.cx + numW * 0.5 + 4 * g.s, g.top + 63 * g.s);

        // Horizontal thermal indicator bar
        const barW = 148 * g.s;
        const barH = 4.5 * g.s;
        const barX = g.cx - barW * 0.5;
        const barY = g.top + 116 * g.s;
        const tNorm = FORMA.clamp((temp - 16) / 12, 0.08, 0.92);

        ctx.fillStyle = dark ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.08)';
        ctx.beginPath();
        ctx.roundRect(barX, barY, barW, barH, barH * 0.5);
        ctx.fill();

        ctx.fillStyle = activeCol;
        ctx.beginPath();
        ctx.roundRect(barX, barY, barW * tNorm, barH, barH * 0.5);
        ctx.fill();

        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = activeCol;
        ctx.lineWidth = 2 * g.s;
        ctx.beginPath();
        ctx.arc(barX + barW * tNorm, barY + barH * 0.5, 4.5 * g.s, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Bottom 3-segment mode track
        ctx.fillStyle = dark ? 'rgba(255,255,255,0.07)' : 'rgba(15,23,42,0.048)';
        ctx.beginPath();
        ctx.roundRect(g.segX, g.segY, g.segW, g.segH, g.segH * 0.5);
        ctx.fill();

        // Sliding white glass active pill
        const pad = 4 * g.s;
        const cellW = (g.segW - pad * 2) / 3;
        const pillX = g.segX + pad + segPos * cellW;
        ctx.save();
        ctx.shadowColor = dark ? 'rgba(0,0,0,0.35)' : 'rgba(15,23,42,0.10)';
        ctx.shadowBlur = 10 * g.s;
        ctx.shadowOffsetY = 2.5 * g.s;
        ctx.fillStyle = dark ? 'rgba(30,36,48,0.94)' : 'rgba(255,255,255,0.98)';
        ctx.beginPath();
        ctx.roundRect(pillX, g.segY + pad, cellW, g.segH - pad * 2, (g.segH - pad * 2) * 0.5);
        ctx.fill();
        ctx.restore();

        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.95)';
        ctx.lineWidth = 1.0 * g.s;
        ctx.beginPath();
        ctx.roundRect(pillX, g.segY + pad, cellW, g.segH - pad * 2, (g.segH - pad * 2) * 0.5);
        ctx.stroke();

        // Mode labels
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

      // openNorm: 0.22 = mostly closed (78% covered), 0.65 = 65% open (35% covered)
      const openSpring = new FORMA.Spring(0.65, { stiffness: 160, damping: 22 });
      let dims = surface.resize();
      let dragging = false;

      function syncFg() {
        dims = surface.resize();
        fgCanvas.width = Math.max(1, Math.round(dims.width * dims.dpr));
        fgCanvas.height = Math.max(1, Math.round(dims.height * dims.dpr));
      }
      syncFg();

      const ro = new ResizeObserver(syncFg);
      ro.observe(glCanvas);

      function getGeom(w, h) {
        const s = Math.min(w / 540, h / 420);
        const size = 274 * s;
        const cx = w * 0.5;
        const cy = h * 0.5;
        const left = cx - size * 0.5;
        const top = cy - size * 0.5;
        const winPad = 14 * s;
        const winX = left + winPad;
        const winY = top + winPad;
        const winW = size - winPad * 2;
        const winH = size - winPad * 2 - 44 * s;
        return { s, size, cx, cy, left, top, cr: 36 * s, winX, winY, winW, winH, winR: 22 * s };
      }

      function setFromClientY(clientY) {
        const rect = glCanvas.getBoundingClientRect();
        const g = getGeom(dims.width, dims.height);
        const covered = FORMA.clamp((clientY - rect.top - g.winY) / g.winH, 0.12, 0.90);
        openSpring.set(1 - covered);
      }

      glCanvas.addEventListener('pointerdown', (e) => {
        dragging = true;
        glCanvas.setPointerCapture(e.pointerId);
        idle.markInput();
        setFromClientY(e.clientY);
      });
      glCanvas.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        idle.markInput();
        setFromClientY(e.clientY);
      });
      glCanvas.addEventListener('pointerup', () => { dragging = false; });
      glCanvas.addEventListener('pointercancel', () => { dragging = false; });

      function drawWindowAndBlinds(ctx, g, open, slatCount, dark) {
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(g.winX, g.winY, g.winW, g.winH, g.winR);
        ctx.clip();

        // Daylight sky-to-golden-sunlight gradient
        const sky = ctx.createLinearGradient(0, g.winY, 0, g.winY + g.winH);
        const warmth = FORMA.clamp((open - 0.18) / 0.58, 0, 1);
        if (dark) {
          sky.addColorStop(0, '#1e3a5f');
          sky.addColorStop(0.55, '#3b5c7e');
          sky.addColorStop(1, warmth > 0.3 ? '#b4783e' : '#334155');
        } else {
          sky.addColorStop(0, warmth > 0.25 ? '#6dbcf8' : '#c8d2de');
          sky.addColorStop(0.38, warmth > 0.25 ? '#cce8fb' : '#dde4ec');
          sky.addColorStop(0.72, warmth > 0.25 ? '#fae0b2' : '#e4dbd0');
          sky.addColorStop(1, warmth > 0.25 ? '#f2ba70' : '#d2c6b8');
        }
        ctx.fillStyle = sky;
        ctx.fillRect(g.winX, g.winY, g.winW, g.winH);

        // Soft warm sunlit bloom streaming behind slats when open
        if (warmth > 0.08) {
          const sunGlow = ctx.createRadialGradient(
            g.winX + g.winW * 0.56, g.winY + g.winH * 0.44, 6 * g.s,
            g.winX + g.winW * 0.56, g.winY + g.winH * 0.44, g.winW * 0.62
          );
          sunGlow.addColorStop(0, 'rgba(255, 252, 232, ' + (0.72 * warmth).toFixed(2) + ')');
          sunGlow.addColorStop(0.55, 'rgba(255, 238, 188, ' + (0.34 * warmth).toFixed(2) + ')');
          sunGlow.addColorStop(1, 'rgba(255, 224, 150, 0)');
          ctx.fillStyle = sunGlow;
          ctx.fillRect(g.winX, g.winY, g.winW, g.winH);
        }

        // Covered height for louver blinds (matches architectural 65% open proportion)
        const coveredH = FORMA.lerp(0.24, 0.88, 1 - open) * (g.winH - 8 * g.s);
        const railH = 19 * g.s;
        const slatAreaH = Math.max(24 * g.s, coveredH - railH - 4 * g.s);

        // Subtle vertical lift cords
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.22)' : 'rgba(100,116,139,0.28)';
        ctx.lineWidth = 1.2 * g.s;
        for (const cxRatio of [0.22, 0.78]) {
          const lx = g.winX + g.winW * cxRatio;
          ctx.beginPath();
          ctx.moveTo(lx, g.winY);
          ctx.lineTo(lx, g.winY + coveredH - railH * 0.5);
          ctx.stroke();
        }

        // Architectural horizontal louver slats with crisp shadow grooves
        const step = slatAreaH / slatCount;
        const bladeH = Math.max(4.6 * g.s, Math.min(10.5 * g.s, step * 0.60));
        for (let i = 0; i < slatCount; i++) {
          const sy = g.winY + 5 * g.s + i * step;
          // Crisp shadow groove beneath slat
          ctx.fillStyle = dark ? 'rgba(0,0,0,0.34)' : 'rgba(71,85,105,0.26)';
          ctx.beginPath();
          ctx.roundRect(g.winX + 5 * g.s, sy + 1.6 * g.s, g.winW - 10 * g.s, bladeH, 2.8 * g.s);
          ctx.fill();

          const sg = ctx.createLinearGradient(0, sy, 0, sy + bladeH);
          if (dark) {
            sg.addColorStop(0, 'rgba(241,245,249,0.58)');
            sg.addColorStop(1, 'rgba(148,163,184,0.34)');
          } else {
            sg.addColorStop(0, 'rgba(255,255,255,0.94)');
            sg.addColorStop(0.62, 'rgba(232,239,248,0.80)');
            sg.addColorStop(1, 'rgba(182,196,214,0.72)');
          }
          ctx.fillStyle = sg;
          ctx.beginPath();
          ctx.roundRect(g.winX + 5 * g.s, sy, g.winW - 10 * g.s, bladeH, 2.8 * g.s);
          ctx.fill();

          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.96)';
          ctx.lineWidth = 0.85 * g.s;
          ctx.stroke();
        }

        // Bottom frosted 3D liquid-glass weighted pull-bar rail
        const railY = g.winY + coveredH - railH;
        ctx.save();
        ctx.shadowColor = dark ? 'rgba(0,0,0,0.42)' : 'rgba(15,23,42,0.24)';
        ctx.shadowBlur = 12 * g.s;
        ctx.shadowOffsetY = 5 * g.s;
        const rg = ctx.createLinearGradient(0, railY, 0, railY + railH);
        if (dark) {
          rg.addColorStop(0, 'rgba(241,245,249,0.82)');
          rg.addColorStop(1, 'rgba(186,198,214,0.68)');
        } else {
          rg.addColorStop(0, 'rgba(255,255,255,0.94)');
          rg.addColorStop(0.55, warmth > 0.25 ? 'rgba(255,250,235,0.78)' : 'rgba(240,244,249,0.84)');
          rg.addColorStop(1, warmth > 0.25 ? 'rgba(254,240,205,0.86)' : 'rgba(222,229,238,0.88)');
        }
        ctx.fillStyle = rg;
        ctx.beginPath();
        ctx.roundRect(g.winX + 7 * g.s, railY, g.winW - 14 * g.s, railH, railH * 0.5);
        ctx.fill();
        ctx.restore();

        // Crisp liquid-glass bevel rim on pull-bar
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.38)' : 'rgba(255,255,255,0.98)';
        ctx.lineWidth = 1.6 * g.s;
        ctx.beginPath();
        ctx.roundRect(g.winX + 7 * g.s, railY, g.winW - 14 * g.s, railH, railH * 0.5);
        ctx.stroke();

        // Center pull-pill notch on bottom rail
        ctx.fillStyle = dark ? 'rgba(15,23,42,0.45)' : 'rgba(100,116,139,0.55)';
        ctx.beginPath();
        ctx.roundRect(g.cx - 20 * g.s, railY + railH * 0.5 - 1.6 * g.s, 40 * g.s, 3.2 * g.s, 2 * g.s);
        ctx.fill();

        ctx.restore();

        // Crisp inner window frame border
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.16)' : 'rgba(15,23,42,0.08)';
        ctx.lineWidth = 1.2 * g.s;
        ctx.beginPath();
        ctx.roundRect(g.winX, g.winY, g.winW, g.winH, g.winR);
        ctx.stroke();
      }

      const idleStops = [0.65, 0.22, 0.22, 0.65];

      FORMA.createLoop(({ dt, elapsed }) => {
        const w = dims.width, h = dims.height;
        const g = getGeom(w, h);
        const dark = FORMA.theme === 'dark';
        const slatCount = Math.round(Number(FORMA.params.slatCount ?? 9));

        if (idle.idle) {
          const cyc = (Math.max(0, elapsed) / 1.05) % idleStops.length;
          const idx = Math.floor(cyc);
          const frac = cyc - idx;
          const target = frac < 0.55
            ? idleStops[idx]
            : FORMA.lerp(idleStops[idx], idleStops[(idx + 1) % idleStops.length], (frac - 0.55) / 0.45);
          openSpring.set(target);
        }

        const open = FORMA.clamp(openSpring.step(dt), 0.1, 0.9);
        const openPct = Math.round(open * 100);
        const glowHex = open > 0.42 ? String(FORMA.params.accent || '#60a5fa') : '#94a3b8';
        const coveredH = FORMA.lerp(0.24, 0.88, 1 - open) * (g.winH - 8 * g.s);
        const railH = 19 * g.s;
        const railCy = g.winY + coveredH - railH * 0.5;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#090b10' : '#f4f5f9';
          ctx.fillRect(0, 0, bw, bh);
          drawWindowAndBlinds(ctx, g, open, slatCount, dark);
        });

        surface.render([
          { x: g.cx, y: g.cy, w: g.size, h: g.size, r: g.cr },
          { x: g.cx, y: railCy, w: g.winW - 14 * g.s, h: railH, r: railH * 0.5 },
        ], {
          time: elapsed,
          dark,
          glassDark: dark,
          smoothK: 0.004,
          bevelWidth: 0.026,
          refract: Number(FORMA.params.refract ?? 0.022),
          dispersion: 0.004,
          blurRadius: 2.0,
          tintAlpha: dark ? 0.2 : 0.78,
          accent: glowHex,
          glowColor: glowHex,
          glowStrength: dark ? 0.32 : 0.20,
        });

        const ctx = fgCtx;
        ctx.save();
        ctx.setTransform(dims.dpr, 0, 0, dims.dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);

        // Card outer specular rim
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.94)';
        ctx.lineWidth = 1.2 * g.s;
        ctx.beginPath();
        ctx.roundRect(g.left + 1, g.top + 1, g.size - 2, g.size - 2, g.cr);
        ctx.stroke();

        // Crisp window & blinds
        drawWindowAndBlinds(ctx, g, open, slatCount, dark);

        // Bottom footer row: Icon + "Blinds"   ...   "65% Open"
        const fy = g.winY + g.winH + 22 * g.s;
        const ix = g.winX + 4 * g.s;
        const iconCol = open > 0.42 ? '#f59e0b' : (dark ? '#94a3b8' : '#64748b');

        // Mini blinds icon
        ctx.fillStyle = iconCol;
        ctx.beginPath();
        ctx.roundRect(ix, fy - 5.5 * g.s, 11 * g.s, 2.2 * g.s, 1 * g.s);
        ctx.roundRect(ix, fy - 1.2 * g.s, 11 * g.s, 2.2 * g.s, 1 * g.s);
        ctx.roundRect(ix, fy + 3.1 * g.s, 11 * g.s, 2.2 * g.s, 1 * g.s);
        ctx.fill();

        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = dark ? '#f8fafc' : '#0f172a';
        ctx.font = '700 ' + (12.5 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        ctx.fillText('Blinds', ix + 16 * g.s, fy + 0.5 * g.s);

        ctx.textAlign = 'right';
        ctx.fillStyle = dark ? 'rgba(226,232,240,0.52)' : '#94a3b8';
        ctx.font = '500 ' + (11.5 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        const openLbl = ' Open';
        const olW = ctx.measureText(openLbl).width;
        ctx.fillText(openLbl, g.winX + g.winW - 2 * g.s, fy + 0.5 * g.s);

        ctx.fillStyle = dark ? '#f8fafc' : '#0f172a';
        ctx.font = '700 ' + (12.5 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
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
      let dims = surface.resize();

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
        currentMl = currentMl >= goal * 0.88 ? Math.round(goal * 0.48) : Math.min(goal, currentMl + 250);
        levelSpring.set(currentMl / goal);
        sloshSpring.impulse((Math.random() > 0.5 ? 1 : -1) * 1.45);
        btnPulse.snap(0.92);
        btnPulse.set(1);
      }

      glCanvas.addEventListener('pointerdown', () => {
        idle.markInput();
        pourWater();
      });

      let lastPointerX = 0;
      stage.addEventListener('pointermove', (e) => {
        if (lastPointerX) {
          const dx = e.clientX - lastPointerX;
          sloshSpring.impulse(FORMA.clamp(dx * 0.025, -1.2, 1.2));
        }
        lastPointerX = e.clientX;
      });

      function getGeom(w, h) {
        const s = Math.min(w / 520, h / 430);
        const cw = 224 * s;
        const ch = 276 * s;
        const cx = w * 0.5 - 6 * s;
        const cy = h * 0.5;
        const left = cx - cw * 0.5;
        const top = cy - ch * 0.5;
        const pillW = 94 * s;
        const pillH = 34 * s;
        const pillX = left + cw - 20 * s;
        const pillY = top + ch - 28 * s;
        return { s, cw, ch, cx, cy, left, top, cr: 34 * s, pillW, pillH, pillX, pillY };
      }

      function drawWater(ctx, g, fill, slosh, energy, accent, elapsed, dt, updateBubbles) {
        ctx.save();
        const inset = 3.2 * g.s;
        ctx.beginPath();
        ctx.roundRect(g.left + inset, g.top + inset, g.cw - inset * 2, g.ch - inset * 2, g.cr - 2.5 * g.s);
        ctx.clip();

        const innerH = g.ch - inset * 2;
        const waterY = g.top + inset + innerH * (1 - FORMA.clamp(fill * 0.74, 0.16, 0.78));
        const amp = 4.2 * g.s * energy;

        // Back translucent luminous cyan wave
        ctx.beginPath();
        ctx.moveTo(g.left, g.top + g.ch + 8);
        for (let x = g.left; x <= g.left + g.cw + 4; x += 4) {
          const nx = (x - g.cx) / (g.cw * 0.5);
          const wy = waterY - 3.5 * g.s
            + Math.sin((x - g.left) * 0.028 - elapsed * 2.4) * amp * 0.85
            + Math.cos((x - g.left) * 0.018 + elapsed * 1.5) * amp * 0.4
            + nx * slosh * 12 * g.s;
          ctx.lineTo(x, wy);
        }
        ctx.lineTo(g.left + g.cw + 4, g.top + g.ch + 8);
        ctx.closePath();
        ctx.fillStyle = 'rgba(125, 211, 252, 0.45)';
        ctx.fill();

        // Front main diagonal sky-cyan to deep Apple cobalt blue wave
        ctx.beginPath();
        ctx.moveTo(g.left, g.top + g.ch + 8);
        for (let x = g.left; x <= g.left + g.cw + 4; x += 4) {
          const nx = (x - g.cx) / (g.cw * 0.5);
          const wy = waterY
            + Math.sin((x - g.left) * 0.026 + elapsed * 2.8) * amp
            + Math.sin((x - g.left) * 0.052 - elapsed * 1.8) * amp * 0.28
            + nx * slosh * 15 * g.s;
          ctx.lineTo(x, wy);
        }
        ctx.lineTo(g.left + g.cw + 4, g.top + g.ch + 8);
        ctx.closePath();
        const wg = ctx.createLinearGradient(g.left, waterY - 14 * g.s, g.left + g.cw, g.top + g.ch);
        wg.addColorStop(0, '#67d4f6');
        wg.addColorStop(0.45, accent);
        wg.addColorStop(1, '#0066e6');
        ctx.fillStyle = wg;
        ctx.fill();

        // Subtle meniscus sheen
        ctx.strokeStyle = 'rgba(255,255,255,0.58)';
        ctx.lineWidth = 1.4 * g.s;
        ctx.beginPath();
        for (let x = g.left; x <= g.left + g.cw + 4; x += 4) {
          const nx = (x - g.cx) / (g.cw * 0.5);
          const wy = waterY
            + Math.sin((x - g.left) * 0.026 + elapsed * 2.8) * amp
            + Math.sin((x - g.left) * 0.052 - elapsed * 1.8) * amp * 0.28
            + nx * slosh * 15 * g.s;
          if (x === g.left) ctx.moveTo(x, wy); else ctx.lineTo(x, wy);
        }
        ctx.stroke();

        // Delicate rising effervescent micro-bubbles
        ctx.fillStyle = 'rgba(255,255,255,0.34)';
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

      let lastPourAt = -0.15;

      FORMA.createLoop(({ dt, elapsed }) => {
        const w = dims.width, h = dims.height;
        const g = getGeom(w, h);
        const goal = getGoal();
        const accent = String(FORMA.params.accent || '#0ea5e9');
        const energy = Number(FORMA.params.waveEnergy ?? 1.0);
        const dark = FORMA.theme === 'dark';

        if (idle.idle && elapsed - lastPourAt > 1.05) {
          lastPourAt = elapsed;
          pourWater();
        } else if (!idle.idle) {
          lastPourAt = elapsed;
        }

        const fill = FORMA.clamp(levelSpring.step(dt), 0.1, 1.0);
        const slosh = sloshSpring.step(dt);
        const ps = btnPulse.step(dt);

        const dispL = (fill * goal) / 1000;
        const pct = Math.round(fill * 100);

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#090b10' : '#ffffff';
          ctx.fillRect(0, 0, bw, bh);
          drawWater(ctx, g, fill, slosh, energy, accent, elapsed, dt, false);
        });

        surface.render([
          { x: g.cx, y: g.cy, w: g.cw, h: g.ch, r: g.cr },
          { x: g.pillX, y: g.pillY, w: g.pillW * ps, h: g.pillH * ps, r: g.pillH * 0.5 * ps },
        ], {
          time: elapsed,
          dark,
          glassDark: dark,
          smoothK: 0.004,
          bevelWidth: 0.026,
          refract: 0.026,
          dispersion: 0.004,
          blurRadius: 2.0,
          tintAlpha: dark ? 0.16 : 0.68,
          accent,
          glowColor: '#38bdf8',
          glowStrength: dark ? 0.34 : 0.20,
        });

        const ctx = fgCtx;
        ctx.save();
        ctx.setTransform(dims.dpr, 0, 0, dims.dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);

        // Water inside card
        drawWater(ctx, g, fill, slosh, energy, accent, elapsed, dt, true);

        // Crisp card specular edge
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.16)' : 'rgba(255,255,255,0.95)';
        ctx.lineWidth = 1.6 * g.s;
        ctx.beginPath();
        ctx.roundRect(g.left + 1, g.top + 1, g.cw - 2, g.ch - 2, g.cr);
        ctx.stroke();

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

        // Large Liter readout: "1.62 L"
        ctx.fillStyle = dark ? '#ffffff' : '#0f172a';
        ctx.font = '700 ' + (30 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
        ctx.fillText(dispL.toFixed(2) + ' L', hx, g.top + 58 * g.s);

        // Subtitle: "65% Goal"
        ctx.fillStyle = accent;
        ctx.font = '700 ' + (11.5 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        const pctStr = pct + '%';
        ctx.fillText(pctStr, hx, g.top + 82 * g.s);
        const pctW = ctx.measureText(pctStr).width;
        ctx.fillStyle = dark ? 'rgba(226,232,240,0.52)' : '#94a3b8';
        ctx.font = '500 ' + (11.5 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        ctx.fillText(' Goal', hx + pctW + 2 * g.s, g.top + 82 * g.s);

        // Overlapping bottom-right "+250ml" translucent liquid-glass pill
        const pw = g.pillW * ps;
        const ph = g.pillH * ps;
        const pl = g.pillX - pw * 0.5;
        const pt = g.pillY - ph * 0.5;

        ctx.save();
        ctx.shadowColor = 'rgba(0, 102, 230, 0.24)';
        ctx.shadowBlur = 14 * g.s;
        ctx.shadowOffsetY = 4 * g.s;
        const pg = ctx.createLinearGradient(pl, pt, pl + pw, pt + ph);
        pg.addColorStop(0, dark ? 'rgba(14,165,233,0.34)' : 'rgba(255,255,255,0.38)');
        pg.addColorStop(0.55, dark ? 'rgba(22,30,46,0.58)' : 'rgba(255,255,255,0.62)');
        pg.addColorStop(1, dark ? 'rgba(26,34,52,0.82)' : 'rgba(255,255,255,0.86)');
        ctx.fillStyle = pg;
        ctx.beginPath();
        ctx.roundRect(pl, pt, pw, ph, ph * 0.5);
        ctx.fill();
        ctx.restore();

        // Top specular glass highlight on pill
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.34)' : 'rgba(255,255,255,0.96)';
        ctx.lineWidth = 1.6 * g.s;
        ctx.beginPath();
        ctx.roundRect(pl, pt, pw, ph, ph * 0.5);
        ctx.stroke();

        // Droplet + "+250ml" inside pill
        const dx = pl + 14 * g.s * ps;
        ctx.fillStyle = '#0284c7';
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
      { key: 'accent', labelZh: '北向强调色', labelEn: 'North Accent', type: 'color', defaultValue: '#ff3b30' },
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
      const idle = FORMA.createIdleController(stage, 2500);

      const headingSpring = new FORMA.Spring(42, { stiffness: 105, damping: 17 });
      let dims = surface.resize();
      let dragging = false;
      let lastX = 0;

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
        if (!dragging) return;
        idle.markInput();
        const dx = e.clientX - lastX;
        lastX = e.clientX;
        headingSpring.set(headingSpring.target - dx * 0.72);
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
          face.addColorStop(0.68, '#f8fafc');
          face.addColorStop(0.88, '#eef2f6');
          face.addColorStop(1, '#e2e8f0');
        }
        ctx.fillStyle = face;
        ctx.beginPath();
        ctx.arc(cx, cy, R - 2.5 * s, 0, Math.PI * 2);
        ctx.fill();

        // Recessed inner dial dish ring
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.07)';
        ctx.lineWidth = 1.2 * s;
        ctx.beginPath();
        ctx.arc(cx, cy, R - 24 * s, 0, Math.PI * 2);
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
          const rOut = R - 7 * s;
          const tickLen = isCard ? 19 * s : (isMajor ? 14 * s : 7.5 * s);
          const rIn = rOut - tickLen;

          ctx.strokeStyle = isNorth
            ? accent
            : (isCard
              ? (dark ? 'rgba(255,255,255,0.92)' : '#0f172a')
              : (isMajor
                ? (dark ? 'rgba(255,255,255,0.62)' : '#334155')
                : (dark ? 'rgba(255,255,255,0.28)' : '#94a3b8')));
          ctx.lineWidth = (isNorth ? 3.0 : (isCard ? 2.2 : (isMajor ? 1.6 : 1.05))) * s;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(Math.cos(rad) * rIn, Math.sin(rad) * rIn);
          ctx.lineTo(Math.cos(rad) * rOut, Math.sin(rad) * rOut);
          ctx.stroke();

          if (isCard) {
            const lblR = R - 43 * s;
            const lx = Math.cos(rad) * lblR;
            const ly = Math.sin(rad) * lblR;
            ctx.save();
            ctx.translate(lx, ly);
            ctx.rotate((normDeg * Math.PI) / 180);
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            const lbl = d === 0 ? 'N' : (d === 90 ? 'E' : (d === 180 ? 'S' : 'W'));
            ctx.fillStyle = isNorth ? accent : (dark ? '#f1f5f9' : '#0f172a');
            ctx.font = '700 ' + (14.5 * s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
            ctx.fillText(lbl, 0, 0);
            ctx.restore();
          }
        }

        // Crisp crimson north pointer triangle at outer rim
        ctx.fillStyle = accent;
        ctx.beginPath();
        ctx.moveTo(0, -(R - 2 * s));
        ctx.lineTo(-4.8 * s, -(R - 10 * s));
        ctx.lineTo(4.8 * s, -(R - 10 * s));
        ctx.closePath();
        ctx.fill();

        ctx.restore();
      }

      const idleTargets = [42, 350, 128, 240];

      FORMA.createLoop(({ dt, elapsed }) => {
        const w = dims.width, h = dims.height;
        const s = Math.min(w / 520, h / 420);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const R = 132 * s;
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#ff3b30');

        if (idle.idle) {
          const cyc = (Math.max(0, elapsed) / 1.15) % idleTargets.length;
          const idx = Math.floor(cyc);
          const frac = cyc - idx;
          const target = frac < 0.52
            ? idleTargets[idx]
            : FORMA.lerp(idleTargets[idx], idleTargets[(idx + 1) % idleTargets.length], (frac - 0.52) / 0.48);
          headingSpring.set(target);
        }

        const rawDeg = headingSpring.step(dt);
        const normDeg = ((rawDeg % 360) + 360) % 360;
        const dispDeg = Math.round(normDeg) % 360;
        const card = cardinals[Math.round(normDeg / 45) % 8];

        const capW = 66 * s;
        const capH = 27 * s;
        const capY = cy - R + 13 * s;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#090b10' : '#f4f5f9';
          ctx.fillRect(0, 0, bw, bh);
          drawRose(ctx, cx, cy, R, s, normDeg, accent, dark);
        });

        surface.render([
          { x: cx, y: cy, r: R, circle: true },
          { x: cx, y: capY, w: capW, h: capH, r: capH * 0.5 },
        ], {
          time: elapsed,
          dark,
          glassDark: dark,
          smoothK: 0.004,
          bevelWidth: 0.028,
          refract: Number(FORMA.params.refract ?? 0.024),
          dispersion: Number(FORMA.params.dispersion ?? 0.004),
          blurRadius: 1.8,
          tintAlpha: dark ? 0.14 : 0.28,
          accent,
          glowColor: accent,
          glowStrength: dark ? 0.30 : 0.16,
        });

        const ctx = fgCtx;
        ctx.save();
        ctx.setTransform(dims.dpr, 0, 0, dims.dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);

        // Crisp compass face & rotating ticks
        drawRose(ctx, cx, cy, R, s, normDeg, accent, dark);

        // Outer metallic-glass bezel ring
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.20)' : 'rgba(255,255,255,0.98)';
        ctx.lineWidth = 2.8 * s;
        ctx.beginPath();
        ctx.arc(cx, cy, R - 1.5 * s, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = dark ? 'rgba(0,0,0,0.4)' : 'rgba(15,23,42,0.12)';
        ctx.lineWidth = 1.0 * s;
        ctx.beginPath();
        ctx.arc(cx, cy, R, 0, Math.PI * 2);
        ctx.stroke();

        // Subtle inner hair circle framing central heading
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.06)';
        ctx.lineWidth = 1 * s;
        ctx.beginPath();
        ctx.arc(cx, cy, R * 0.44, 0, Math.PI * 2);
        ctx.stroke();

        // Top 12-o-clock elevated 3D liquid-glass lubber capsule
        ctx.save();
        ctx.shadowColor = dark ? 'rgba(0,0,0,0.42)' : 'rgba(15,23,42,0.22)';
        ctx.shadowBlur = 14 * s;
        ctx.shadowOffsetY = 4 * s;
        const capGrad = ctx.createLinearGradient(0, capY - capH * 0.5, 0, capY + capH * 0.5);
        if (dark) {
          capGrad.addColorStop(0, 'rgba(42,48,66,0.88)');
          capGrad.addColorStop(1, 'rgba(22,26,38,0.80)');
        } else {
          capGrad.addColorStop(0, 'rgba(255,255,255,0.96)');
          capGrad.addColorStop(0.55, 'rgba(248,250,252,0.84)');
          capGrad.addColorStop(1, 'rgba(235,240,247,0.90)');
        }
        ctx.fillStyle = capGrad;
        ctx.beginPath();
        ctx.roundRect(cx - capW * 0.5, capY - capH * 0.5, capW, capH, capH * 0.5);
        ctx.fill();
        ctx.restore();

        // Crisp bevel highlight on lubber capsule
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.30)' : 'rgba(255,255,255,0.98)';
        ctx.lineWidth = 1.6 * s;
        ctx.beginPath();
        ctx.roundRect(cx - capW * 0.5, capY - capH * 0.5, capW, capH, capH * 0.5);
        ctx.stroke();

        // Subtle magnified tick marks flanking center inside lubber capsule
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.22)' : 'rgba(100,116,139,0.26)';
        ctx.lineWidth = 1.1 * s;
        for (const ox of [-14, -7, 7, 14]) {
          ctx.beginPath();
          ctx.moveTo(cx + ox * s, capY - 4.5 * s);
          ctx.lineTo(cx + ox * s, capY + 4.5 * s);
          ctx.stroke();
        }

        // Crisp fixed red upward arrow index inside top lubber pill
        ctx.strokeStyle = accent;
        ctx.fillStyle = accent;
        ctx.lineWidth = 2.2 * s;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx, capY - 6.5 * s);
        ctx.lineTo(cx, capY + 6.5 * s);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx, capY - 8.5 * s);
        ctx.lineTo(cx - 3.6 * s, capY - 3.5 * s);
        ctx.lineTo(cx + 3.6 * s, capY - 3.5 * s);
        ctx.closePath();
        ctx.fill();

        // Center readout: "42° NE" / "350° N"
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const degText = dispDeg + '°';
        ctx.font = '700 ' + (27 * s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
        const dw = ctx.measureText(degText).width;
        ctx.font = '700 ' + (14 * s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        const cwTxt = ctx.measureText(card).width;
        const totalW = dw + 6 * s + cwTxt;
        const startX = cx - totalW * 0.5;

        ctx.textAlign = 'left';
        ctx.fillStyle = dark ? '#ffffff' : '#0f172a';
        ctx.font = '700 ' + (27 * s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
        ctx.fillText(degText, startX, cy + 1 * s);

        ctx.fillStyle = card === 'N' ? accent : (dark ? 'rgba(226,232,240,0.58)' : '#94a3b8');
        ctx.font = '700 ' + (14 * s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        ctx.fillText(card, startX + dw + 5 * s, cy + 2 * s);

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
      { key: 'accent', labelZh: '路线导航色', labelEn: 'Route Accent', type: 'color', defaultValue: '#007aff' },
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
        { key: 'drive', label: 'Drive', min: 14, km: 6.4, badge: 'Fastest · I-280', color: '#007aff' },
        { key: 'walk', label: 'Walk', min: 46, km: 4.1, badge: 'Scenic · Tantau', color: '#22c55e' },
        { key: 'transit', label: 'Transit', min: 26, km: 6.8, badge: 'Line 53 · 2 stops', color: '#007aff' },
      ];

      let activeMode = 2;
      const modeSpring = new FORMA.Spring(2, { stiffness: 220, damping: 23 });
      const etaSpring = new FORMA.Spring(26, { stiffness: 180, damping: 22 });
      const kmSpring = new FORMA.Spring(6.8, { stiffness: 180, damping: 22 });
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
        const s = Math.min(w / 600, h / 430);
        const cw = 392 * s;
        const ch = 132 * s;
        const cx = w * 0.5;
        const cy = h * 0.5 - 32 * s;
        const left = cx - cw * 0.5;
        const top = cy - ch * 0.5;
        const dockW = 322 * s;
        const dockH = 48 * s;
        const dockX = cx - dockW * 0.5;
        const dockY = top + ch + 18 * s;
        return { s, cw, ch, cx, cy, left, top, cr: 28 * s, dockW, dockH, dockX, dockY };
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

      const idleModes = [2, 2, 1, 0];
      let lastIdleIdx = -1;

      FORMA.createLoop(({ dt, elapsed }) => {
        const w = dims.width, h = dims.height;
        const g = getGeom(w, h);
        const dark = FORMA.theme === 'dark';

        if (idle.idle) {
          const step = Math.floor(Math.max(0, elapsed) / 0.92) % idleModes.length;
          if (step !== lastIdleIdx) {
            selectMode(idleModes[step]);
            lastIdleIdx = step;
          }
        } else {
          lastIdleIdx = -1;
        }

        const mPos = FORMA.clamp(modeSpring.step(dt), 0, 2);
        const etaVal = Math.max(1, Math.round(etaSpring.step(dt)));
        const kmVal = Math.max(0.5, kmSpring.step(dt));
        const curMode = modes[Math.round(mPos)];
        const accent = curMode.key === 'walk' ? curMode.color : String(FORMA.params.accent || curMode.color);

        const cellW = g.dockW / 3;
        const activePillW = cellW - 4 * g.s;
        const activePillH = g.dockH - 6 * g.s;
        const activePillX = g.dockX + (mPos + 0.5) * cellW;
        const activePillY = g.dockY + g.dockH * 0.5;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#090b10' : '#ffffff';
          ctx.fillRect(0, 0, bw, bh);
        });

        surface.render([
          { x: g.cx, y: g.cy, w: g.cw, h: g.ch, r: g.cr },
          { x: activePillX, y: activePillY, w: activePillW, h: activePillH, r: activePillH * 0.5 },
        ], {
          time: elapsed,
          dark,
          glassDark: dark,
          smoothK: 0.004,
          bevelWidth: 0.025,
          refract: Number(FORMA.params.refract ?? 0.022),
          dispersion: Number(FORMA.params.dispersion ?? 0.003),
          blurRadius: 2.0,
          tintAlpha: dark ? 0.18 : 0.78,
          accent,
          glowColor: curMode.key === 'walk' ? '#22c55e' : '#38bdf8',
          glowStrength: dark ? 0.32 : 0.18,
        });

        const ctx = fgCtx;
        ctx.save();
        ctx.setTransform(dims.dpr, 0, 0, dims.dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);

        // Card crisp specular outline
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.92)';
        ctx.lineWidth = 1.2 * g.s;
        ctx.beginPath();
        ctx.roundRect(g.left + 1, g.top + 1, g.cw - 2, g.ch - 2, g.cr);
        ctx.stroke();

        // Top-left pin icon + "Apple Park"
        const padX = 24 * g.s;
        const lx = g.left + padX;
        const hy = g.top + 30 * g.s;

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
        ctx.font = '700 ' + (13.5 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        ctx.fillText('Apple Park', lx + 15 * g.s, hy + 0.5 * g.s);

        // Top-right badge pill ("Fastest · I-280" / "Line 53 · 2 stops")
        ctx.font = '600 ' + (10.5 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        const bw = ctx.measureText(curMode.badge).width + 18 * g.s;
        const bh = 22 * g.s;
        const bx = g.left + g.cw - padX - bw;
        const by = hy - bh * 0.5;
        ctx.fillStyle = accent + (dark ? '2c' : '18');
        ctx.beginPath();
        ctx.roundRect(bx, by, bw, bh, bh * 0.5);
        ctx.fill();

        ctx.textAlign = 'center';
        ctx.fillStyle = accent;
        ctx.fillText(curMode.badge, bx + bw * 0.5, hy + 0.5 * g.s);

        // Middle ETA row: "14 min" + "6.4 km"
        const my = g.top + 67 * g.s;
        ctx.textAlign = 'left';
        ctx.fillStyle = dark ? '#ffffff' : '#0f172a';
        ctx.font = '700 ' + (27 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
        const etaStr = etaVal + ' min';
        ctx.fillText(etaStr, lx, my);
        const ew = ctx.measureText(etaStr).width;

        ctx.fillStyle = dark ? 'rgba(226,232,240,0.52)' : '#94a3b8';
        ctx.font = '500 ' + (13 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        ctx.fillText(kmVal.toFixed(1) + ' km', lx + ew + 12 * g.s, my + 2 * g.s);

        // Bottom dotted route progress bar with moving pointer arrow
        const ry = g.top + 104 * g.s;
        const rStart = lx + 4 * g.s;
        const rEnd = g.left + g.cw - padX - 4 * g.s;
        const rLen = rEnd - rStart;
        const prog = 0.24 + ((Math.max(0, elapsed) * 0.16) % 0.62);
        const curX = rStart + prog * rLen;

        // Remaining dotted track
        ctx.save();
        ctx.setLineDash([4 * g.s, 4 * g.s]);
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.16)' : '#cbd5e1';
        ctx.lineWidth = 2.4 * g.s;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(curX + 10 * g.s, ry);
        ctx.lineTo(rEnd - 6 * g.s, ry);
        ctx.stroke();

        // Completed vibrant blue dotted/dashed route
        ctx.setLineDash([6 * g.s, 3.5 * g.s]);
        ctx.strokeStyle = accent;
        ctx.lineWidth = 2.8 * g.s;
        ctx.beginPath();
        ctx.moveTo(rStart + 5 * g.s, ry);
        ctx.lineTo(curX - 10 * g.s, ry);
        ctx.stroke();
        ctx.restore();

        // Start blue dot & End green dot
        ctx.fillStyle = accent;
        ctx.beginPath();
        ctx.arc(rStart, ry, 4.2 * g.s, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#22c55e';
        ctx.beginPath();
        ctx.arc(rEnd, ry, 4.2 * g.s, 0, Math.PI * 2);
        ctx.fill();

        // Moving circular navigation arrow marker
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

        // Bottom detached mode selector dock track (subtle recessed glass rail)
        ctx.fillStyle = dark ? 'rgba(255,255,255,0.06)' : 'rgba(15,23,42,0.042)';
        ctx.beginPath();
        ctx.roundRect(g.dockX, g.dockY, g.dockW, g.dockH, g.dockH * 0.5);
        ctx.fill();

        // Active white glass pill highlight
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.96)';
        ctx.lineWidth = 1.3 * g.s;
        ctx.beginPath();
        ctx.roundRect(activePillX - activePillW * 0.5, activePillY - activePillH * 0.5, activePillW, activePillH, activePillH * 0.5);
        ctx.stroke();

        // 3 Mode items: Drive / Walk / Transit
        for (let i = 0; i < 3; i++) {
          const itemCx = g.dockX + (i + 0.5) * cellW;
          const isAct = Math.abs(mPos - i) < 0.5;
          const col = isAct ? accent : (dark ? 'rgba(226,232,240,0.62)' : '#64748b');
          ctx.font = (isAct ? '700 ' : '600 ') + (12 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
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
      intentZh: '复刻极简画廊风苹果天气逐时卡，用物理 WebGL2 凸镜珠在暖橙到天蓝的温度趋势线上滑行并实时放大焦点节点。',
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
      const idle = FORMA.createIdleController(stage, 2400);

      const slots = [
        { short: '12P', full: '12 PM', temp: 19, cond: 'Sunny', icon: 'sun' },
        { short: '1P', full: '1 PM', temp: 21, cond: 'Sunny', icon: 'sun' },
        { short: '2P', full: '2 PM', temp: 22, cond: 'Partly Cloudy', icon: 'partly' },
        { short: '3P', full: '3 PM', temp: 23, cond: 'Partly Cloudy', icon: 'partly' },
        { short: '4P', full: '4 PM', temp: 21, cond: 'Partly Cloudy', icon: 'partly' },
        { short: '5P', full: '5 PM', temp: 19, cond: 'Cloudy', icon: 'cloud' },
        { short: '6P', full: '6 PM', temp: 17, cond: 'Cloudy', icon: 'cloud' },
      ];

      const idxSpring = new FORMA.Spring(3, { stiffness: 175, damping: 22 });
      let dims = surface.resize();
      let dragging = false;

      function syncFg() {
        dims = surface.resize();
        fgCanvas.width = Math.max(1, Math.round(dims.width * dims.dpr));
        fgCanvas.height = Math.max(1, Math.round(dims.height * dims.dpr));
      }
      syncFg();

      const ro = new ResizeObserver(syncFg);
      ro.observe(glCanvas);

      function getGeom(w, h) {
        const s = Math.min(w / 620, h / 430);
        const cw = 452 * s;
        const ch = 236 * s;
        const cx = w * 0.5;
        const cy = h * 0.5;
        const left = cx - cw * 0.5;
        const top = cy - ch * 0.5;
        const padX = 36 * s;
        const plotL = left + padX;
        const plotW = cw - padX * 2;
        const plotT = top + 72 * s;
        const plotB = top + 150 * s;
        return { s, cw, ch, cx, cy, left, top, cr: 30 * s, plotL, plotW, plotT, plotB };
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
        if (!dragging) return;
        idle.markInput();
        setFromClientX(e.clientX);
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
        areaGrad.addColorStop(0.0, warmHex + (dark ? '34' : '24'));
        areaGrad.addColorStop(0.55, warmHex + (dark ? '24' : '1a'));
        areaGrad.addColorStop(0.75, '#0ea5e922');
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
        ctx.lineWidth = 3.2 * g.s;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        for (let i = 0; i < pts.length; i++) {
          if (i === 0) ctx.moveTo(pts[i].x, pts[i].y); else ctx.lineTo(pts[i].x, pts[i].y);
        }
        ctx.stroke();

        // Hollow crisp dots at every hour node
        for (let i = 0; i < pts.length; i++) {
          const col = i <= 3 ? warmHex : (i === 4 ? '#0ea5e9' : '#2563eb');
          ctx.fillStyle = dark ? '#181c28' : '#ffffff';
          ctx.strokeStyle = col;
          ctx.lineWidth = 2.2 * g.s;
          ctx.beginPath();
          ctx.arc(pts[i].x, pts[i].y, 4.2 * g.s, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
      }

      const idleStops = [3, 0, 5, 2, 6];

      FORMA.createLoop(({ dt, elapsed }) => {
        const w = dims.width, h = dims.height;
        const g = getGeom(w, h);
        const dark = FORMA.theme === 'dark';
        const warmHex = String(FORMA.params.accent || '#f59e0b');

        if (idle.idle) {
          const cyc = (Math.max(0, elapsed) / 1.15) % idleStops.length;
          const idx = Math.floor(cyc);
          const frac = cyc - idx;
          const target = frac < 0.52
            ? idleStops[idx]
            : FORMA.lerp(idleStops[idx], idleStops[(idx + 1) % idleStops.length], (frac - 0.52) / 0.48);
          idxSpring.set(target);
        }

        const u = FORMA.clamp(idxSpring.step(dt), 0, slots.length - 1);
        const nearIdx = Math.round(u);
        const curSlot = slots[nearIdx];
        const curTemp = sampleTemp(u);
        const activeX = g.plotL + (u / (slots.length - 1)) * g.plotW;
        const activeY = tempToY(curTemp, g);
        const isWarm = u <= 3.6;
        const activeCol = isWarm ? warmHex : '#0ea5e9';
        const loupeR = 26 * g.s;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#090b10' : '#f4f5f9';
          ctx.fillRect(0, 0, bw, bh);
          drawCurve(ctx, g, warmHex, dark);
        });

        surface.render([
          { x: g.cx, y: g.cy, w: g.cw, h: g.ch, r: g.cr },
          { x: activeX, y: activeY, r: loupeR, circle: true },
        ], {
          time: elapsed,
          dark,
          glassDark: dark,
          smoothK: 0.004,
          bevelWidth: 0.030,
          refract: Number(FORMA.params.refract ?? 0.042),
          dispersion: Number(FORMA.params.dispersion ?? 0.008),
          blurRadius: 1.8,
          tintAlpha: dark ? 0.16 : 0.74,
          accent: activeCol,
          glowColor: isWarm ? '#f59e0b' : '#38bdf8',
          glowStrength: dark ? 0.34 : 0.22,
        });

        const ctx = fgCtx;
        ctx.save();
        ctx.setTransform(dims.dpr, 0, 0, dims.dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);

        // Card crisp glass specular rim
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.96)';
        ctx.lineWidth = 1.6 * g.s;
        ctx.beginPath();
        ctx.roundRect(g.left + 1, g.top + 1, g.cw - 2, g.ch - 2, g.cr);
        ctx.stroke();

        // Top header: "23°  Partly Cloudy · 3 PM" + right weather icon
        const hy = g.top + 36 * g.s;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = dark ? '#ffffff' : '#0f172a';
        ctx.font = '700 ' + (27 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
        const tempStr = Math.round(curTemp) + '°';
        ctx.fillText(tempStr, g.left + 28 * g.s, hy);
        const tw = ctx.measureText(tempStr).width;

        ctx.fillStyle = dark ? '#e2e8f0' : '#1e293b';
        ctx.font = '600 ' + (14.5 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        ctx.fillText(curSlot.cond, g.left + 28 * g.s + tw + 11 * g.s, hy + 1 * g.s);
        const cwTxt = ctx.measureText(curSlot.cond).width;

        ctx.fillStyle = dark ? 'rgba(226,232,240,0.52)' : '#64748b';
        ctx.font = '500 ' + (14 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        ctx.fillText(' · ' + curSlot.full, g.left + 28 * g.s + tw + 13 * g.s + cwTxt, hy + 1 * g.s);

        drawWeatherIcon(ctx, g.left + g.cw - 38 * g.s, hy, 15 * g.s, curSlot.icon, dark);

        // Subtle horizontal dashed chart guides
        ctx.save();
        ctx.setLineDash([3 * g.s, 4 * g.s]);
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.06)' : 'rgba(15,23,42,0.05)';
        ctx.lineWidth = 1;
        for (let r = 0; r < 3; r++) {
          const gy = FORMA.lerp(g.plotT, g.plotB, r / 2);
          ctx.beginPath();
          ctx.moveTo(g.plotL, gy);
          ctx.lineTo(g.plotL + g.plotW, gy);
          ctx.stroke();
        }
        // Subtle vertical dotted drop-line from loupe to active hour
        ctx.strokeStyle = activeCol + (dark ? '44' : '38');
        ctx.lineWidth = 1.2 * g.s;
        ctx.beginPath();
        ctx.moveTo(activeX, activeY + loupeR);
        ctx.lineTo(activeX, g.top + 164 * g.s);
        ctx.stroke();
        ctx.restore();

        // Crisp foreground curve
        drawCurve(ctx, g, warmHex, dark);

        // 3D Refractive Liquid-Glass Loupe Orb with magnified interior & chromatic rim
        ctx.save();
        ctx.shadowColor = dark ? 'rgba(0,0,0,0.45)' : 'rgba(15,23,42,0.22)';
        ctx.shadowBlur = 18 * g.s;
        ctx.shadowOffsetY = 6 * g.s;
        const lg = ctx.createRadialGradient(activeX - 7 * g.s, activeY - 8 * g.s, 2 * g.s, activeX, activeY, loupeR);
        lg.addColorStop(0, dark ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.92)');
        lg.addColorStop(0.58, dark ? 'rgba(30,36,52,0.62)' : 'rgba(255,252,246,0.72)');
        lg.addColorStop(0.88, dark ? activeCol + '36' : 'rgba(255,244,224,0.82)');
        lg.addColorStop(1, activeCol + '55');
        ctx.fillStyle = lg;
        ctx.beginPath();
        ctx.arc(activeX, activeY, loupeR, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Magnified curve & vivid luminous center node clipped inside loupe
        ctx.save();
        ctx.beginPath();
        ctx.arc(activeX, activeY, loupeR - 1.5 * g.s, 0, Math.PI * 2);
        ctx.clip();
        ctx.translate(activeX, activeY);
        ctx.scale(1.36, 1.36);
        ctx.translate(-activeX, -activeY);
        drawCurve(ctx, g, warmHex, dark);
        ctx.restore();

        // Chromatic dispersion edge arcs (warm amber-coral on right, bright white-cyan on top-left)
        ctx.save();
        const chromaR = ctx.createLinearGradient(activeX - loupeR, activeY - loupeR, activeX + loupeR, activeY + loupeR);
        chromaR.addColorStop(0, 'rgba(255,255,255,0.98)');
        chromaR.addColorStop(0.45, 'rgba(255,255,255,0.72)');
        chromaR.addColorStop(0.75, isWarm ? 'rgba(249,115,22,0.68)' : 'rgba(14,165,233,0.68)');
        chromaR.addColorStop(1, isWarm ? 'rgba(244,63,94,0.52)' : 'rgba(99,102,241,0.52)');
        ctx.strokeStyle = chromaR;
        ctx.lineWidth = 2.6 * g.s;
        ctx.beginPath();
        ctx.arc(activeX, activeY, loupeR - 1.2 * g.s, 0, Math.PI * 2);
        ctx.stroke();

        // Top specular glass crescent on loupe
        const specG = ctx.createLinearGradient(activeX, activeY - loupeR, activeX, activeY);
        specG.addColorStop(0, 'rgba(255,255,255,0.85)');
        specG.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = specG;
        ctx.beginPath();
        ctx.ellipse(activeX, activeY - loupeR * 0.44, loupeR * 0.56, loupeR * 0.25, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Glowing magnified active dot inside loupe
        const dotGlow = ctx.createRadialGradient(activeX, activeY, 2 * g.s, activeX, activeY, 13 * g.s);
        dotGlow.addColorStop(0, activeCol + '66');
        dotGlow.addColorStop(1, activeCol + '00');
        ctx.fillStyle = dotGlow;
        ctx.beginPath();
        ctx.arc(activeX, activeY, 13 * g.s, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = activeCol;
        ctx.beginPath();
        ctx.arc(activeX, activeY, 6.6 * g.s, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2.6 * g.s;
        ctx.stroke();

        // Bottom 7-column hourly icons + time pills
        const iconY = g.top + 184 * g.s;
        const lblY = g.top + 209 * g.s;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        for (let i = 0; i < slots.length; i++) {
          const sx = g.plotL + (i / (slots.length - 1)) * g.plotW;
          const isAct = i === nearIdx;
          drawWeatherIcon(ctx, sx, iconY, (isAct ? 9.5 : 8.2) * g.s, slots[i].icon, dark);

          if (isAct) {
            const pw = 36 * g.s;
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
      const spEx = new FORMA.Spring(0.86, { stiffness: 130, damping: 18 });
      const spStand = new FORMA.Spring(0.83, { stiffness: 130, damping: 18 });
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
        const s = Math.min(w / 560, h / 430);
        const cw = 326 * s;
        const ch = 266 * s;
        const cx = w * 0.5;
        const cy = h * 0.5;
        const left = cx - cw * 0.5;
        const top = cy - ch * 0.5;
        const ringCx = left + 96 * s;
        const ringCy = cy;
        const listX = left + 180 * s;
        const listW = 128 * s;
        const rowH = 62 * s;
        const listTop = cy - rowH * 1.5;
        return { s, cw, ch, cx, cy, left, top, cr: 34 * s, ringCx, ringCy, listX, listW, rowH, listTop };
      }

      function focusIdx(idx) {
        activeRow = ((idx % 3) + 3) % 3;
        focusSpring.set(activeRow);
        const mBase = Number(FORMA.params.moveGoal ?? 80) / 100;
        spMove.set(activeRow === 0 ? mBase : mBase);
        spEx.set(activeRow === 1 ? 1.07 : 0.87);
        spStand.set(activeRow === 2 ? 0.96 : 0.83);
      }

      glCanvas.addEventListener('pointerdown', (e) => {
        const rect = glCanvas.getBoundingClientRect();
        const px = e.clientX - rect.left;
        const py = e.clientY - rect.top;
        const g = getGeom(dims.width, dims.height);
        idle.markInput();
        if (px >= g.listX - 10 * g.s && px <= g.listX + g.listW + 10 * g.s) {
          const r = Math.min(2, Math.max(0, Math.floor((py - g.listTop) / g.rowH)));
          focusIdx(r);
        } else {
          focusIdx(activeRow + 1);
        }
      });

      const idleRowSeq = [0, 1, 2];
      let lastStep = -1;

      FORMA.createLoop(({ dt, elapsed }) => {
        const w = dims.width, h = dims.height;
        const g = getGeom(w, h);
        const dark = FORMA.theme === 'dark';
        const moveCol = String(FORMA.params.accent || '#ff2d55');
        const exCol = '#22c55e';
        const standCol = '#06b6d4';

        if (idle.idle) {
          const step = Math.floor(Math.max(0, elapsed) / 1.05) % idleRowSeq.length;
          if (step !== lastStep) {
            focusIdx(idleRowSeq[step]);
            lastStep = step;
          }
        } else {
          lastStep = -1;
        }

        const fPos = FORMA.clamp(focusSpring.step(dt), 0, 2);
        const pMove = FORMA.clamp(spMove.step(dt), 0.1, 1.25);
        const pEx = FORMA.clamp(spEx.step(dt), 0.1, 1.25);
        const pStand = FORMA.clamp(spStand.step(dt), 0.1, 1.25);

        const pillCx = g.listX + g.listW * 0.5;
        const pillCy = g.listTop + (fPos + 0.5) * g.rowH;
        const pillW = g.listW;
        const pillH = g.rowH - 8 * g.s;

        const ringCols = [moveCol, exCol, standCol];
        const curGlow = ringCols[Math.round(fPos)];

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#090b10' : '#ffffff';
          ctx.fillRect(0, 0, bw, bh);
        });

        surface.render([
          { x: g.cx, y: g.cy, w: g.cw, h: g.ch, r: g.cr },
          { x: pillCx, y: pillCy, w: pillW, h: pillH, r: 16 * g.s },
        ], {
          time: elapsed,
          dark,
          glassDark: dark,
          smoothK: 0.004,
          bevelWidth: 0.026,
          refract: 0.020,
          dispersion: 0.003,
          blurRadius: 2.0,
          tintAlpha: dark ? 0.18 : 0.78,
          accent: curGlow,
          glowColor: curGlow,
          glowStrength: Number(FORMA.params.glow ?? 0.16),
        });

        const ctx = fgCtx;
        ctx.save();
        ctx.setTransform(dims.dpr, 0, 0, dims.dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);

        // Card crisp glass specular rim
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.96)';
        ctx.lineWidth = 1.4 * g.s;
        ctx.beginPath();
        ctx.roundRect(g.left + 1, g.top + 1, g.cw - 2, g.ch - 2, g.cr);
        ctx.stroke();

        // Draw 3 concentric luminous rings with authentic Apple Watch end-cap depth
        const ringDefs = [
          { r: 64 * g.s, prog: pMove, c0: moveCol, c1: '#ff6482', w: 14.5 * g.s },
          { r: 46 * g.s, prog: pEx, c0: '#84cc16', c1: exCol, w: 14.5 * g.s },
          { r: 28 * g.s, prog: pStand, c0: '#22d3ee', c1: '#0284c7', w: 14.5 * g.s },
        ];
        for (let i = 0; i < 3; i++) {
          const rd = ringDefs[i];
          const isFoc = Math.abs(fPos - i) < 0.5;
          const sw = rd.w + (isFoc ? 1.0 * g.s : 0);

          // Track ring
          ctx.strokeStyle = rd.c0 + (dark ? '2c' : '24');
          ctx.lineWidth = sw;
          ctx.beginPath();
          ctx.arc(g.ringCx, g.ringCy, rd.r, 0, Math.PI * 2);
          ctx.stroke();

          // Active arc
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

          // Authentic Apple Watch subtle dark drop shadow behind rounded tip cap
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

          // Crisp end-cap specular highlight dot
          ctx.fillStyle = 'rgba(255,255,255,0.52)';
          ctx.beginPath();
          ctx.arc(ex, ey, sw * 0.16, 0, Math.PI * 2);
          ctx.fill();
        }

        // Elevated frosted liquid-glass highlight pill behind active metric row
        ctx.save();
        ctx.shadowColor = dark ? 'rgba(0,0,0,0.42)' : 'rgba(15,23,42,0.16)';
        ctx.shadowBlur = 18 * g.s;
        ctx.shadowOffsetY = 5 * g.s;
        const pGrad = ctx.createLinearGradient(pillCx, pillCy - pillH * 0.5, pillCx, pillCy + pillH * 0.5);
        if (dark) {
          pGrad.addColorStop(0, 'rgba(38,45,60,0.92)');
          pGrad.addColorStop(1, 'rgba(26,32,44,0.88)');
        } else {
          pGrad.addColorStop(0, 'rgba(255,255,255,0.99)');
          pGrad.addColorStop(1, 'rgba(246,248,252,0.94)');
        }
        ctx.fillStyle = pGrad;
        ctx.beginPath();
        ctx.roundRect(pillCx - pillW * 0.5, pillCy - pillH * 0.5, pillW, pillH, 16 * g.s);
        ctx.fill();
        ctx.restore();

        // Subtle inner crystal highlight rim on floating pill
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.98)';
        ctx.lineWidth = 1.5 * g.s;
        ctx.beginPath();
        ctx.roundRect(pillCx - pillW * 0.5, pillCy - pillH * 0.5, pillW, pillH, 16 * g.s);
        ctx.stroke();

        // 3 Metric rows: MOVE, EXERCISE, STAND
        const rows = [
          { lbl: 'MOVE', val: String(Math.round(pMove * 600)), unit: '/ 600 KCAL', col: moveCol },
          { lbl: 'EXERCISE', val: String(Math.round(pEx * 30)), unit: '/ 30 MIN', col: exCol },
          { lbl: 'STAND', val: String(Math.round(pStand * 12)), unit: '/ 12 HRS', col: standCol },
        ];
        for (let i = 0; i < 3; i++) {
          const r = rows[i];
          const ry = g.listTop + (i + 0.5) * g.rowH;
          const rx = g.listX + 14 * g.s;

          // Tiny color dot + uppercase label
          ctx.fillStyle = r.col;
          ctx.beginPath();
          ctx.arc(rx + 3 * g.s, ry - 10 * g.s, 2.8 * g.s, 0, Math.PI * 2);
          ctx.fill();

          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = r.col;
          ctx.font = '800 ' + (8.5 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          ctx.fillText(r.lbl, rx + 10 * g.s, ry - 9.5 * g.s);

          // Bold figure + muted denominator
          ctx.fillStyle = dark ? '#ffffff' : '#0f172a';
          ctx.font = '700 ' + (15.5 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
          ctx.fillText(r.val, rx, ry + 10 * g.s);
          const vw = ctx.measureText(r.val).width;

          ctx.fillStyle = dark ? 'rgba(226,232,240,0.48)' : '#94a3b8';
          ctx.font = '600 ' + (9.5 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
          ctx.fillText(' ' + r.unit, rx + vw + 2 * g.s, ry + 11 * g.s);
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
      { key: 'accent', labelZh: '莲花冰青色', labelEn: 'Lotus Accent', type: 'color', defaultValue: '#38bdf8' },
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

      const expandSpring = new FORMA.Spring(0.28, { stiffness: 65, damping: 14 });
      let holding = false;
      let dims = surface.resize();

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
      function releaseHold() { holding = false; }
      glCanvas.addEventListener('pointerup', releaseHold);
      glCanvas.addEventListener('pointercancel', releaseHold);

      function drawLotus(ctx, cx, cy, R, eVal, rotRad, count, accent, dark) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, R - 3, 0, Math.PI * 2);
        ctx.clip();

        // Airy ice-aqua luminous inner mist
        const mist = ctx.createRadialGradient(cx, cy, 4, cx, cy, R * 0.96);
        mist.addColorStop(0, dark ? 'rgba(103, 232, 249, 0.24)' : 'rgba(165, 243, 252, 0.34)');
        mist.addColorStop(0.65, dark ? 'rgba(56, 189, 248, 0.10)' : 'rgba(186, 230, 253, 0.14)');
        mist.addColorStop(1, 'rgba(186, 230, 253, 0)');
        ctx.fillStyle = mist;
        ctx.fillRect(cx - R, cy - R, R * 2, R * 2);

        const petalR = R * (0.24 + eVal * 0.25);
        const orbitR = R * (0.06 + eVal * 0.31);

        ctx.translate(cx, cy);
        ctx.rotate(rotRad);
        ctx.globalCompositeOperation = dark ? 'screen' : 'source-over';

        for (let i = 0; i < count; i++) {
          const a = (i / count) * Math.PI * 2;
          const px = Math.cos(a) * orbitR;
          const py = Math.sin(a) * orbitR;

          // Ethereal watchOS Mindfulness seafoam-aqua to pastel sky-blue gradient
          const pg = ctx.createRadialGradient(px - petalR * 0.18, py - petalR * 0.18, petalR * 0.08, px, py, petalR);
          if (i % 2 === 0) {
            pg.addColorStop(0, 'rgba(224, 253, 255, 0.74)');
            pg.addColorStop(0.52, 'rgba(103, 232, 249, 0.46)');
            pg.addColorStop(1, 'rgba(56, 189, 248, 0.30)');
          } else {
            pg.addColorStop(0, 'rgba(232, 255, 250, 0.72)');
            pg.addColorStop(0.52, 'rgba(94, 234, 212, 0.42)');
            pg.addColorStop(1, 'rgba(56, 189, 248, 0.28)');
          }

          ctx.fillStyle = pg;
          ctx.beginPath();
          ctx.arc(px, py, petalR, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = 'rgba(255,255,255,0.42)';
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }

        // Pearlescent glowing white-aqua center star
        const core = ctx.createRadialGradient(0, 0, 1, 0, 0, petalR * 0.82);
        core.addColorStop(0, 'rgba(255,255,255,0.92)');
        core.addColorStop(0.45, 'rgba(207, 250, 254, 0.48)');
        core.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = core;
        ctx.beginPath();
        ctx.arc(0, 0, petalR * 0.82, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      }

      FORMA.createLoop(({ dt, elapsed }) => {
        const w = dims.width, h = dims.height;
        const s = Math.min(w / 520, h / 420);
        const cx = w * 0.5;
        const cy = h * 0.46;
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#38bdf8');
        const cycle = Number(FORMA.params.cadenceSec ?? 5.4);
        const count = Math.round(Number(FORMA.params.petals ?? 6));

        const phase = ((Math.max(0, elapsed) + 0.55) % cycle) / cycle;
        let targetExpand, phaseLabel;
        if (holding) {
          targetExpand = 1.0;
          phaseLabel = 'Inhale';
        } else if (phase < 0.52) {
          const t = phase / 0.52;
          targetExpand = 0.5 - 0.5 * Math.cos(t * Math.PI);
          phaseLabel = 'Inhale';
        } else {
          const t = (phase - 0.52) / 0.48;
          targetExpand = 0.5 + 0.5 * Math.cos(t * Math.PI);
          phaseLabel = 'Exhale';
        }

        expandSpring.set(targetExpand);
        const eVal = FORMA.clamp(expandSpring.step(dt), 0.06, 1.04);
        // Crystal sphere breathes organically with the lotus
        const R = (94 + eVal * 26) * s;
        const rotRad = eVal * 1.35 + elapsed * 0.14;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#090b10' : '#f4f6fa';
          ctx.fillRect(0, 0, bw, bh);
          drawLotus(ctx, cx, cy, R, eVal, rotRad, count, accent, dark);
        });

        surface.render([
          { x: cx, y: cy, r: R, circle: true },
        ], {
          time: elapsed,
          dark,
          glassDark: dark,
          smoothK: 0.004,
          bevelWidth: 0.034,
          refract: 0.024,
          dispersion: 0.005,
          blurRadius: 1.6,
          tintAlpha: dark ? 0.14 : 0.30,
          accent: '#67e8f9',
          glowColor: '#67e8f9',
          glowStrength: 0.22 + eVal * 0.24,
        });

        const ctx = fgCtx;
        ctx.save();
        ctx.setTransform(dims.dpr, 0, 0, dims.dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);

        // Crisp airy lotus petals inside crystal sphere
        drawLotus(ctx, cx, cy, R, eVal, rotRad, count, accent, dark);

        // Luminous aqua chromatic inner glass rim when blooming
        const rimGrad = ctx.createLinearGradient(cx - R, cy - R, cx + R, cy + R);
        rimGrad.addColorStop(0, 'rgba(255,255,255,0.95)');
        rimGrad.addColorStop(0.5, 'rgba(103, 232, 249, ' + (0.28 + eVal * 0.36).toFixed(2) + ')');
        rimGrad.addColorStop(1, 'rgba(186, 230, 253, ' + (0.45 + eVal * 0.35).toFixed(2) + ')');
        ctx.strokeStyle = rimGrad;
        ctx.lineWidth = 3.2 * s;
        ctx.beginPath();
        ctx.arc(cx, cy, R - 2.2 * s, 0, Math.PI * 2);
        ctx.stroke();

        // Top curved crystal catchlight crescent
        const topSpec = ctx.createLinearGradient(cx, cy - R, cx, cy - R * 0.08);
        topSpec.addColorStop(0, 'rgba(255,255,255,0.72)');
        topSpec.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = topSpec;
        ctx.beginPath();
        ctx.ellipse(cx, cy - R * 0.48, R * 0.58, R * 0.27, 0, 0, Math.PI * 2);
        ctx.fill();

        // Outer crisp glass rim
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.98)';
        ctx.lineWidth = 1.8 * s;
        ctx.beginPath();
        ctx.arc(cx, cy, R - 1 * s, 0, Math.PI * 2);
        ctx.stroke();

        // Minimalist breath cadence caption below orb ("• Inhale" / "• Exhale")
        const capY = cy + 124 * s + 28 * s;
        ctx.font = '600 ' + (11.5 * s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        const tw = ctx.measureText(phaseLabel).width;
        const startX = cx - (tw + 12 * s) * 0.5;

        ctx.fillStyle = '#38bdf8';
        ctx.beginPath();
        ctx.arc(startX + 3 * s, capY, 2.6 * s, 0, Math.PI * 2);
        ctx.fill();

        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = dark ? 'rgba(226,232,240,0.72)' : '#64748b';
        ctx.fillText(phaseLabel, startX + 11 * s, capY + 0.5 * s);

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
      let remainSec = 19 * 60 + 24;
      let running = true;
      let dragging = false;
      let dragStartY = 0;
      let dragMoved = false;

      const fillSpring = new FORMA.Spring(remainSec / totalSec, { stiffness: 150, damping: 20 });
      const orbScale = new FORMA.Spring(1, { stiffness: 300, damping: 20 });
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
        const s = Math.min(w / 520, h / 430);
        const cx = w * 0.5;
        const cy = h * 0.43;
        const R = 102 * s;
        const pillW = 136 * s;
        const pillH = 38 * s;
        const pillY = cy + R + 42 * s;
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
        dragStartY = e.clientY;
        dragMoved = false;
        orbScale.set(0.96);
        glCanvas.setPointerCapture(e.pointerId);
      });
      glCanvas.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const dy = e.clientY - dragStartY;
        if (Math.abs(dy) > 5) dragMoved = true;
        if (dragMoved) {
          dragStartY = e.clientY;
          remainSec = FORMA.clamp(remainSec - dy * 7.5, 60, totalSec);
          fillSpring.set(remainSec / totalSec);
        }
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

      function drawOrbFluid(ctx, cx, cy, R, s, fill, accent, elapsed, isRun) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, R - 2.4 * s, 0, Math.PI * 2);
        ctx.clip();

        const fluidTop = cy + R - (0.16 + fill * 0.72) * (R * 2);
        const speed = isRun ? 2.6 : 0.8;
        const amp = (isRun ? 4.8 : 1.8) * s;

        // Back sunlit pastel gold wave
        ctx.beginPath();
        ctx.moveTo(cx - R - 4, cy + R + 4);
        for (let x = cx - R; x <= cx + R + 4; x += 4) {
          const wy = fluidTop - 3.2 * s + Math.sin(x * 0.026 - elapsed * speed * 0.75) * amp;
          ctx.lineTo(x, wy);
        }
        ctx.lineTo(cx + R + 4, cy + R + 4);
        ctx.closePath();
        ctx.fillStyle = 'rgba(254, 240, 138, 0.58)';
        ctx.fill();

        // Front luminous sunlit peach-gold to coral-rose gradient fluid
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
        fg.addColorStop(0.32, '#fdba74');
        fg.addColorStop(0.68, '#fb923c');
        fg.addColorStop(1.0, '#ff5e3a');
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
      }

      FORMA.createLoop(({ dt, elapsed }) => {
        const w = dims.width, h = dims.height;
        const g = getGeom(w, h);
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#f97316');

        if (running && !dragging) {
          remainSec -= dt * 16;
          if (remainSec < 120) remainSec = totalSec;
          fillSpring.set(remainSec / totalSec);
        }

        const fill = FORMA.clamp(fillSpring.step(dt), 0.06, 1);
        const sc = orbScale.step(dt);
        const R = g.R * sc;
        const mm = String(Math.floor(remainSec / 60)).padStart(2, '0');
        const ss = String(Math.floor(remainSec % 60)).padStart(2, '0');

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#090b10' : '#ffffff';
          ctx.fillRect(0, 0, bw, bh);
          drawOrbFluid(ctx, g.cx, g.cy, R, g.s, fill, accent, elapsed, running);
        });

        surface.render([
          { x: g.cx, y: g.cy, r: R, circle: true },
          { x: g.cx, y: g.pillY, w: g.pillW, h: g.pillH, r: g.pillH * 0.5 },
        ], {
          time: elapsed,
          dark,
          glassDark: dark,
          smoothK: 0.004,
          bevelWidth: 0.030,
          refract: Number(FORMA.params.refract ?? 0.026),
          dispersion: Number(FORMA.params.dispersion ?? 0.004),
          blurRadius: 1.6,
          tintAlpha: dark ? 0.14 : 0.34,
          accent,
          glowColor: '#fb923c',
          glowStrength: dark ? 0.34 : 0.22,
        });

        const ctx = fgCtx;
        ctx.save();
        ctx.setTransform(dims.dpr, 0, 0, dims.dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);

        // Outer slim countdown halo ring
        const haloR = R + 11 * g.s;
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.1)' : 'rgba(15,23,42,0.08)';
        ctx.lineWidth = 3.2 * g.s;
        ctx.beginPath();
        ctx.arc(g.cx, g.cy, haloR, 0, Math.PI * 2);
        ctx.stroke();

        const startA = -Math.PI * 0.5;
        const endA = startA + fill * Math.PI * 2;
        ctx.strokeStyle = accent;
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
        drawOrbFluid(ctx, g.cx, g.cy, R, g.s, fill, accent, elapsed, running);

        // Top glass catchlight
        const spec = ctx.createLinearGradient(g.cx, g.cy - R, g.cx, g.cy - R * 0.15);
        spec.addColorStop(0, 'rgba(255,255,255,0.68)');
        spec.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = spec;
        ctx.beginPath();
        ctx.ellipse(g.cx, g.cy - R * 0.5, R * 0.56, R * 0.26, 0, 0, Math.PI * 2);
        ctx.fill();

        // Crisp sphere glass rim
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.96)';
        ctx.lineWidth = 2.0 * g.s;
        ctx.beginPath();
        ctx.arc(g.cx, g.cy, R - 1 * g.s, 0, Math.PI * 2);
        ctx.stroke();

        // Countdown readout ("19:16" + "FOCUS")
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.save();
        ctx.shadowColor = 'rgba(180, 50, 10, 0.32)';
        ctx.shadowBlur = 10 * g.s;
        ctx.fillStyle = '#ffffff';
        ctx.font = '700 ' + (30 * g.s * sc).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
        ctx.fillText(mm + ':' + ss, g.cx, g.cy + 1 * g.s);
        ctx.restore();

        ctx.fillStyle = 'rgba(255,255,255,0.88)';
        ctx.font = '700 ' + (8.5 * g.s * sc).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        ctx.fillText(running ? 'F O C U S' : 'P A U S E D', g.cx, g.cy + 24 * g.s * sc);

        // Bottom detached Pause / Reset pill overlay
        const pl = g.cx - g.pillW * 0.5;
        const pt = g.pillY - g.pillH * 0.5;
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.16)' : 'rgba(255,255,255,0.96)';
        ctx.lineWidth = 1.2 * g.s;
        ctx.beginPath();
        ctx.roundRect(pl, pt, g.pillW, g.pillH, g.pillH * 0.5);
        ctx.stroke();

        // Center divider inside pill
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.08)';
        ctx.lineWidth = 1 * g.s;
        ctx.beginPath();
        ctx.moveTo(g.cx, pt + 9 * g.s);
        ctx.lineTo(g.cx, pt + g.pillH - 9 * g.s);
        ctx.stroke();

        // Left Pause/Play coral icon circle
        const leftCx = g.cx - g.pillW * 0.25;
        ctx.fillStyle = '#ff453a1e';
        ctx.beginPath();
        ctx.arc(leftCx, g.pillY, 12.5 * g.s, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#ff453a';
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

        // Right Reset circular arrow icon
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
      let dims = surface.resize();
      let dragWhich = null;

      function syncFg() {
        dims = surface.resize();
        fgCanvas.width = Math.max(1, Math.round(dims.width * dims.dpr));
        fgCanvas.height = Math.max(1, Math.round(dims.height * dims.dpr));
      }
      syncFg();

      const ro = new ResizeObserver(syncFg);
      ro.observe(glCanvas);

      function getGeom(w, h) {
        const s = Math.min(w / 520, h / 420);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const R = 136 * s;
        const trackR = 109 * s;
        const innerR = 90 * s;
        const handleR = 17.5 * s;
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
        if (Math.min(dBed, dWake) <= g.handleR * 2.4 || Math.abs(distCenter - g.trackR) <= 28 * g.s) {
          dragWhich = dBed <= dWake ? 'bed' : 'wake';
          glCanvas.classList.add('dragging');
          glCanvas.setPointerCapture(e.pointerId);
          idle.markInput();
        }
      });

      glCanvas.addEventListener('pointermove', (e) => {
        if (!dragWhich) return;
        idle.markInput();
        const rect = glCanvas.getBoundingClientRect();
        const g = getGeom(dims.width, dims.height);
        const dx = e.clientX - rect.left - g.cx;
        const dy = e.clientY - rect.top - g.cy;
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

      function endDrag() {
        dragWhich = null;
        glCanvas.classList.remove('dragging');
      }
      glCanvas.addEventListener('pointerup', endDrag);
      glCanvas.addEventListener('pointercancel', endDrag);

      const idleSched = [
        { bed: 23.25, wake: 6.75 }, // 7h 30m
        { bed: 22.75, wake: 7.00 }, // 8h 15m
        { bed: 22.25, wake: 7.75 }, // 9h 30m
        { bed: 23.00, wake: 6.50 }, // 7h 30m
      ];
      let lastIdleStep = -1;

      FORMA.createLoop(({ dt, elapsed }) => {
        const w = dims.width, h = dims.height;
        const g = getGeom(w, h);
        const dark = FORMA.theme === 'dark';
        const indigo = String(FORMA.params.accent || '#4f46e5');

        if (idle.idle) {
          const step = Math.floor(Math.max(0, elapsed) / 1.15) % idleSched.length;
          if (step !== lastIdleStep) {
            bedSp.set(idleSched[step].bed);
            wakeSp.set(idleSched[step].wake);
            lastIdleStep = step;
          }
        } else {
          lastIdleStep = -1;
        }

        const bh = bedSp.step(dt);
        const wh = wakeSp.step(dt);
        const bNorm = ((bh % 24) + 24) % 24;
        const wNorm = ((wh % 24) + 24) % 24;
        let durH = wNorm - bNorm;
        if (durH <= 0) durH += 24;

        const pBed = hrToPt(bNorm, g);
        const pWake = hrToPt(wNorm, g);

        surface.bakeBackground((ctx, bw, bhPx) => {
          ctx.fillStyle = dark ? '#090b10' : '#f5f6fa';
          ctx.fillRect(0, 0, bw, bhPx);
        });

        surface.render([
          { x: g.cx, y: g.cy, r: g.R, circle: true },
          { x: pBed.x, y: pBed.y, r: g.handleR, circle: true },
          { x: pWake.x, y: pWake.y, r: g.handleR, circle: true },
        ], {
          time: elapsed,
          dark,
          glassDark: dark,
          smoothK: 0.004,
          bevelWidth: 0.026,
          refract: Number(FORMA.params.refract ?? 0.022),
          dispersion: 0.003,
          blurRadius: 1.8,
          tintAlpha: dark ? 0.16 : 0.7,
          accent: indigo,
          glowColor: indigo,
          glowStrength: dark ? 0.36 : 0.24,
        });

        const ctx = fgCtx;
        ctx.save();
        ctx.setTransform(dims.dpr, 0, 0, dims.dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);

        // Outer soft gray bezel track ring
        ctx.fillStyle = dark ? '#161b26' : '#e2e8f0';
        ctx.beginPath();
        ctx.arc(g.cx, g.cy, g.R - 3 * g.s, 0, Math.PI * 2);
        ctx.fill();

        // Subtle recessed track groove
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.06)' : 'rgba(15,23,42,0.06)';
        ctx.lineWidth = 28 * g.s;
        ctx.beginPath();
        ctx.arc(g.cx, g.cy, g.trackR, 0, Math.PI * 2);
        ctx.stroke();

        // Multi-stop segmented gradient sleep arc (indigo -> azure -> dawn amber)
        const arcSteps = 44;
        const startA = hrToAng(bNorm);
        const sweepA = (durH / 24) * Math.PI * 2;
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
        ctx.lineWidth = 25 * g.s;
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
        ctx.font = '600 ' + (9 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        const lblOff = g.innerR - 20 * g.s;
        ctx.fillText('0', g.cx, g.cy - lblOff);
        ctx.fillText('6', g.cx + lblOff, g.cy);
        ctx.fillText('12', g.cx, g.cy + lblOff);
        ctx.fillText('18', g.cx - lblOff, g.cy);

        // Center kicker "SLEEP" + hero duration "8h 15m"
        ctx.fillStyle = dark ? 'rgba(226,232,240,0.46)' : '#94a3b8';
        ctx.font = '700 ' + (8.5 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        ctx.fillText('SLEEP', g.cx, g.cy - 24 * g.s);

        const durM = Math.round(durH * 60);
        const dh = Math.floor(durM / 60);
        const dm = durM % 60;
        const hStr = String(dh);
        const mStr = String(dm).padStart(2, '0');
        ctx.font = '700 ' + (23 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
        const wH = ctx.measureText(hStr).width;
        const wM = ctx.measureText(mStr).width;
        ctx.font = '600 ' + (13.5 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        const wUnitH = ctx.measureText('h ').width;
        const wUnitM = ctx.measureText('m').width;
        const totDurW = wH + wUnitH + wM + wUnitM;
        let dx = g.cx - totDurW * 0.5;
        ctx.textAlign = 'left';

        ctx.fillStyle = dark ? '#ffffff' : '#0f172a';
        ctx.font = '700 ' + (23 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
        ctx.fillText(hStr, dx, g.cy - 2 * g.s);
        dx += wH;

        ctx.fillStyle = dark ? 'rgba(226,232,240,0.6)' : '#64748b';
        ctx.font = '600 ' + (13.5 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        ctx.fillText('h ', dx, g.cy + 1 * g.s);
        dx += wUnitH;

        ctx.fillStyle = dark ? '#ffffff' : '#0f172a';
        ctx.font = '700 ' + (23 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
        ctx.fillText(mStr, dx, g.cy - 2 * g.s);
        dx += wM;

        ctx.fillStyle = dark ? 'rgba(226,232,240,0.6)' : '#64748b';
        ctx.font = '600 ' + (13.5 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        ctx.fillText('m', dx, g.cy + 1 * g.s);

        // Dual pastel time badges below duration: [22:45] · [07:00]
        const badgeY = g.cy + 24 * g.s;
        const bpW = 46 * g.s;
        const bpH = 19 * g.s;

        // Bedtime lavender badge
        ctx.fillStyle = dark ? 'rgba(99,102,241,0.24)' : '#eef2ff';
        ctx.beginPath();
        ctx.roundRect(g.cx - bpW - 5 * g.s, badgeY - bpH * 0.5, bpW, bpH, bpH * 0.5);
        ctx.fill();
        ctx.textAlign = 'center';
        ctx.fillStyle = dark ? '#a5b4fc' : '#4f46e5';
        ctx.font = '700 ' + (10 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        ctx.fillText(formatHr(bNorm), g.cx - bpW * 0.5 - 5 * g.s, badgeY + 0.5 * g.s);

        // Separator dot
        ctx.fillStyle = dark ? 'rgba(255,255,255,0.35)' : '#cbd5e1';
        ctx.beginPath();
        ctx.arc(g.cx, badgeY, 1.8 * g.s, 0, Math.PI * 2);
        ctx.fill();

        // Wake-up amber badge
        ctx.fillStyle = dark ? 'rgba(245,158,11,0.24)' : '#fef3c7';
        ctx.beginPath();
        ctx.roundRect(g.cx + 5 * g.s, badgeY - bpH * 0.5, bpW, bpH, bpH * 0.5);
        ctx.fill();
        ctx.fillStyle = dark ? '#fcd34d' : '#d97706';
        ctx.fillText(formatHr(wNorm), g.cx + bpW * 0.5 + 5 * g.s, badgeY + 0.5 * g.s);

        // Bedtime Moon Glass Orb Handle
        ctx.save();
        ctx.shadowColor = 'rgba(79, 70, 229, 0.38)';
        ctx.shadowBlur = 10 * g.s;
        const bgGrad = ctx.createRadialGradient(pBed.x - 4 * g.s, pBed.y - 4 * g.s, 2 * g.s, pBed.x, pBed.y, g.handleR);
        bgGrad.addColorStop(0, '#c7d2fe');
        bgGrad.addColorStop(0.55, '#6366f1');
        bgGrad.addColorStop(1, '#4338ca');
        ctx.fillStyle = bgGrad;
        ctx.beginPath();
        ctx.arc(pBed.x, pBed.y, g.handleR - 1.5 * g.s, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2.4 * g.s;
        ctx.beginPath();
        ctx.arc(pBed.x, pBed.y, g.handleR - 1.5 * g.s, 0, Math.PI * 2);
        ctx.stroke();

        // Crescent moon icon inside bedtime orb
        ctx.save();
        ctx.translate(pBed.x, pBed.y);
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(0, 0, 5.8 * g.s, 0.35, Math.PI * 1.65);
        ctx.arc(2.6 * g.s, -1.2 * g.s, 4.6 * g.s, Math.PI * 1.45, 0.55, true);
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        // Wake-Up Sun Glass Orb Handle
        ctx.save();
        ctx.shadowColor = 'rgba(245, 158, 11, 0.42)';
        ctx.shadowBlur = 10 * g.s;
        const wgGrad = ctx.createRadialGradient(pWake.x - 4 * g.s, pWake.y - 4 * g.s, 2 * g.s, pWake.x, pWake.y, g.handleR);
        wgGrad.addColorStop(0, '#fef08a');
        wgGrad.addColorStop(0.55, '#f59e0b');
        wgGrad.addColorStop(1, '#d97706');
        ctx.fillStyle = wgGrad;
        ctx.beginPath();
        ctx.arc(pWake.x, pWake.y, g.handleR - 1.5 * g.s, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2.4 * g.s;
        ctx.beginPath();
        ctx.arc(pWake.x, pWake.y, g.handleR - 1.5 * g.s, 0, Math.PI * 2);
        ctx.stroke();

        // Sun icon inside wake-up orb
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.4 * g.s;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(pWake.x, pWake.y, 3.3 * g.s, 0, Math.PI * 2);
        ctx.fill();
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * Math.PI * 2;
          ctx.beginPath();
          ctx.moveTo(pWake.x + Math.cos(a) * 5.2 * g.s, pWake.y + Math.sin(a) * 5.2 * g.s);
          ctx.lineTo(pWake.x + Math.cos(a) * 7.2 * g.s, pWake.y + Math.sin(a) * 7.2 * g.s);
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

      // Total hours in continuous [0, 24) space: 09:41 AM = 9 + 41/60
      const hrSpring = new FORMA.Spring(9, { stiffness: 150, damping: 21 });
      const minSpring = new FORMA.Spring(41, { stiffness: 150, damping: 21 });
      const pmSpring = new FORMA.Spring(0, { stiffness: 180, damping: 22 }); // 0 = AM, 1 = PM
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
        const s = Math.min(w / 560, h / 430);
        const cx = w * 0.5;
        const arcCy = h * 0.46;
        const arcR = 88 * s;
        const wheelCy = h * 0.59;
        const pillW = 308 * s;
        const pillH = 50 * s;
        const colH = cx - 76 * s;
        const colM = cx - 4 * s;
        const colP = cx + 84 * s;
        return { s, cx, arcCy, arcR, wheelCy, pillW, pillH, colH, colM, colP };
      }

      let dragCol = null;
      let lastY = 0;

      glCanvas.addEventListener('pointerdown', (e) => {
        const rect = glCanvas.getBoundingClientRect();
        const px = e.clientX - rect.left;
        const g = getGeom(dims.width, dims.height);
        idle.markInput();
        if (px < g.cx - 40 * g.s) dragCol = 'h';
        else if (px < g.cx + 42 * g.s) dragCol = 'm';
        else {
          dragCol = 'p';
          pmSpring.set(pmSpring.target > 0.5 ? 0 : 1);
        }
        lastY = e.clientY;
        glCanvas.setPointerCapture(e.pointerId);
      });
      glCanvas.addEventListener('pointermove', (e) => {
        if (!dragCol || dragCol === 'p') return;
        idle.markInput();
        const dy = e.clientY - lastY;
        lastY = e.clientY;
        if (dragCol === 'h') hrSpring.set(hrSpring.target - dy * 0.045);
        if (dragCol === 'm') minSpring.set(minSpring.target - dy * 0.12);
      });
      function endDrag() {
        if (dragCol === 'h') hrSpring.set(Math.round(hrSpring.target));
        if (dragCol === 'm') minSpring.set(Math.round(minSpring.target));
        dragCol = null;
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
        if (px < g.cx - 40 * g.s) hrSpring.set(Math.round(hrSpring.target + dir));
        else if (px < g.cx + 42 * g.s) minSpring.set(Math.round(minSpring.target + dir * 5));
        else pmSpring.set(pmSpring.target > 0.5 ? 0 : 1);
      }, { passive: false });

      const idleTimes = [
        { h: 9, m: 41, pm: 0 },  // 09:41 AM (morning sun)
        { h: 14, m: 30, pm: 1 }, // 02:30 PM (afternoon sun)
        { h: 21, m: 15, pm: 1 }, // 09:15 PM (evening moon)
        { h: 7, m: 10, pm: 0 },  // 07:10 AM (dawn sun)
      ];
      let lastIdleIdx = -1;

      FORMA.createLoop(({ dt, elapsed }) => {
        const w = dims.width, h = dims.height;
        const g = getGeom(w, h);
        const dark = FORMA.theme === 'dark';
        const sunHex = String(FORMA.params.accent || '#f59e0b');
        const moonHex = '#6366f1';

        if (idle.idle) {
          const step = Math.floor(Math.max(0, elapsed) / 1.15) % idleTimes.length;
          if (step !== lastIdleIdx) {
            const st = idleTimes[step];
            hrSpring.set(st.h % 12 === 0 ? 12 : st.h % 12);
            minSpring.set(st.m);
            pmSpring.set(st.pm);
            lastIdleIdx = step;
          }
        } else {
          lastIdleIdx = -1;
        }

        const hv = hrSpring.step(dt);
        const mv = minSpring.step(dt);
        const pv = FORMA.clamp(pmSpring.step(dt), 0, 1);

        const h12 = (((Math.round(hv) - 1) % 12) + 12) % 12 + 1;
        const h24 = (h12 % 12) + (pv > 0.5 ? 12 : 0) + ((((mv % 60) + 60) % 60) / 60);
        const isNight = h24 >= 18.5 || h24 < 5.5;
        const activeCol = isNight ? moonHex : sunHex;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#090b10' : '#ffffff';
          ctx.fillRect(0, 0, bw, bh);
        });

        surface.render([
          { x: g.cx, y: g.wheelCy, w: g.pillW, h: g.pillH, r: g.pillH * 0.5 },
        ], {
          time: elapsed,
          dark,
          glassDark: dark,
          smoothK: 0.004,
          bevelWidth: 0.025,
          refract: Number(FORMA.params.refract ?? 0.022),
          dispersion: Number(FORMA.params.dispersion ?? 0.003),
          blurRadius: 1.8,
          tintAlpha: dark ? 0.18 : 0.80,
          accent: activeCol,
          glowColor: isNight ? moonHex : '#cbd5e1',
          glowStrength: dark ? 0.32 : 0.14,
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
        ctx.setLineDash([2.5 * g.s, 4 * g.s]);
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.18)' : '#cbd5e1';
        ctx.lineWidth = 1.6 * g.s;
        ctx.beginPath();
        ctx.arc(g.cx, g.arcCy, g.arcR, arcLeftA, arcRightA);
        ctx.stroke();
        ctx.restore();

        // Completed golden arc
        const arcGrad = ctx.createLinearGradient(g.cx - g.arcR, g.arcCy, g.cx + g.arcR, g.arcCy);
        arcGrad.addColorStop(0, '#fbbf24');
        arcGrad.addColorStop(1, activeCol);
        ctx.strokeStyle = arcGrad;
        ctx.lineWidth = 2.6 * g.s;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(g.cx, g.arcCy, g.arcR, arcLeftA, orbA);
        ctx.stroke();

        // Glowing Celestial Orb (Sun or Indigo Crescent Moon)
        const halo = ctx.createRadialGradient(orbX, orbY, 2 * g.s, orbX, orbY, 20 * g.s);
        halo.addColorStop(0, activeCol + '66');
        halo.addColorStop(1, activeCol + '00');
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(orbX, orbY, 20 * g.s, 0, Math.PI * 2);
        ctx.fill();

        if (!isNight) {
          ctx.fillStyle = sunHex;
          ctx.beginPath();
          ctx.arc(orbX, orbY, 6.8 * g.s, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#fef3c7';
          ctx.beginPath();
          ctx.arc(orbX - 1.5 * g.s, orbY - 1.5 * g.s, 2.5 * g.s, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.save();
          ctx.translate(orbX, orbY);
          ctx.fillStyle = moonHex;
          ctx.beginPath();
          ctx.arc(0, 0, 7.2 * g.s, 0.35, Math.PI * 1.65);
          ctx.arc(3.2 * g.s, -1.4 * g.s, 5.6 * g.s, Math.PI * 1.45, 0.55, true);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }

        // 2) 3D Perspective Cylindrical Wheel Items
        function drawDrumColumn(xPos, val, mod, oneBased) {
          const base = Math.floor(val);
          const frac = val - base;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          for (let off = -2; off <= 2; off++) {
            const rel = off - frac;
            const absRel = Math.abs(rel);
            if (absRel > 2.2) continue;
            const yPos = g.wheelCy + rel * 27 * g.s;
            const scaleY = Math.max(0.55, Math.cos(rel * 0.55));
            const alpha = FORMA.clamp(1 - absRel * 0.42, 0.08, 1);
            const rawIdx = (((base + off) % mod) + mod) % mod;
            const disp = oneBased ? (rawIdx === 0 ? mod : rawIdx) : rawIdx;
            const txt = String(disp).padStart(2, '0');
            const isCenter = absRel < 0.45;

            ctx.save();
            ctx.translate(xPos, yPos);
            ctx.scale(1 - absRel * 0.05, scaleY);
            ctx.fillStyle = isCenter
              ? (dark ? '#ffffff' : '#0f172a')
              : (dark ? 'rgba(226,232,240,' + (alpha * 0.65).toFixed(2) + ')' : 'rgba(100,116,139,' + (alpha * 0.72).toFixed(2) + ')');
            ctx.font = (isCenter ? '700 ' : '500 ') + (isCenter ? (21 * g.s) : (16.5 * g.s)).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
            ctx.fillText(txt, 0, 0);
            ctx.restore();
          }
        }

        // Subtle floating glass lens shadow & crisp rim
        ctx.save();
        ctx.shadowColor = dark ? 'rgba(0,0,0,0.38)' : 'rgba(15,23,42,0.12)';
        ctx.shadowBlur = 16 * g.s;
        ctx.shadowOffsetY = 5 * g.s;
        ctx.fillStyle = dark ? 'rgba(28,34,48,0.82)' : 'rgba(255,255,255,0.88)';
        ctx.beginPath();
        ctx.roundRect(g.cx - g.pillW * 0.5, g.wheelCy - g.pillH * 0.5, g.pillW, g.pillH, g.pillH * 0.5);
        ctx.fill();
        ctx.restore();

        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.18)' : 'rgba(255,255,255,0.98)';
        ctx.lineWidth = 1.5 * g.s;
        ctx.beginPath();
        ctx.roundRect(g.cx - g.pillW * 0.5, g.wheelCy - g.pillH * 0.5, g.pillW, g.pillH, g.pillH * 0.5);
        ctx.stroke();

        drawDrumColumn(g.colH, hv, 12, true);
        drawDrumColumn(g.colM, mv, 60, false);

        // Center ":" colon
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = dark ? '#ffffff' : '#0f172a';
        ctx.font = '700 ' + (20 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        ctx.fillText(':', (g.colH + g.colM) * 0.5, g.wheelCy - 1 * g.s);

        // AM / PM drum column
        const mer = ['AM', 'PM'];
        for (let i = 0; i < 2; i++) {
          const rel = i - pv;
          const absRel = Math.abs(rel);
          const yPos = g.wheelCy + rel * 27 * g.s;
          const isCenter = absRel < 0.5;
          const merCol = i === 0 ? sunHex : moonHex;
          ctx.fillStyle = isCenter ? merCol : (dark ? 'rgba(226,232,240,0.28)' : '#cbd5e1');
          ctx.font = (isCenter ? '700 ' : '600 ') + (isCenter ? (14.5 * g.s) : (12 * g.s)).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          ctx.fillText(mer[i], g.colP, yPos + 0.5 * g.s);
        }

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
      const idle = FORMA.createIdleController(stage, 2600);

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
      const heightSpring = new FORMA.Spring(86, { stiffness: 200, damping: 23 });
      let dims = surface.resize();
      let dragging = false;

      function syncFg() {
        dims = surface.resize();
        fgCanvas.width = Math.max(1, Math.round(dims.width * dims.dpr));
        fgCanvas.height = Math.max(1, Math.round(dims.height * dims.dpr));
      }
      syncFg();

      const ro = new ResizeObserver(syncFg);
      ro.observe(glCanvas);

      function getGeom(w, h) {
        const s = Math.min(w / 580, h / 420);
        const stripW = 396 * s;
        const stripH = 62 * s;
        const cx = w * 0.5;
        const stripTop = h * 0.5 - 98 * s;
        const stripL = cx - stripW * 0.5;
        const cellW = stripW / 7;
        const cardTop = stripTop + stripH + 16 * s;
        return { s, stripW, stripH, cx, stripTop, stripL, cellW, cardTop };
      }

      function selectDay(idx) {
        activeIdx = FORMA.clamp(Math.round(idx), 0, 6);
        idxSpring.set(activeIdx);
        heightSpring.set(week[activeIdx].events.length > 1 ? 136 : 84);
      }

      function pickFromX(clientX) {
        const rect = glCanvas.getBoundingClientRect();
        const g = getGeom(dims.width, dims.height);
        const idx = Math.floor((clientX - rect.left - g.stripL) / g.cellW);
        selectDay(FORMA.clamp(idx, 0, 6));
      }

      glCanvas.addEventListener('pointerdown', (e) => {
        dragging = true;
        glCanvas.setPointerCapture(e.pointerId);
        idle.markInput();
        pickFromX(e.clientX);
      });
      glCanvas.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        idle.markInput();
        pickFromX(e.clientX);
      });
      glCanvas.addEventListener('pointerup', () => { dragging = false; });
      glCanvas.addEventListener('pointercancel', () => { dragging = false; });

      const idleDays = [2, 3, 4, 1];
      let lastIdleStep = -1;

      FORMA.createLoop(({ dt, elapsed }) => {
        const w = dims.width, h = dims.height;
        const g = getGeom(w, h);
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#3b82f6');

        if (idle.idle) {
          const step = Math.floor(Math.max(0, elapsed) / 1.15) % idleDays.length;
          if (step !== lastIdleStep) {
            selectDay(idleDays[step]);
            lastIdleStep = step;
          }
        } else {
          lastIdleStep = -1;
        }

        const pos = FORMA.clamp(idxSpring.step(dt), 0, 6);
        const cardHBase = FORMA.clamp(heightSpring.step(dt), 78, 142);
        const cardH = cardHBase * g.s;
        const cardCy = g.cardTop + cardH * 0.5;
        const lensX = g.stripL + (pos + 0.5) * g.cellW;
        const lensY = g.stripTop + g.stripH * 0.5;
        const lensH = g.stripH - 6 * g.s;
        const lensW = lensH + 2 * g.s;

        const curDay = week[Math.round(pos)];
        const leadCol = curDay.events[0].col || accent;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#090b10' : '#f5f6fa';
          ctx.fillRect(0, 0, bw, bh);

          // Recessed week rail in background so WebGL2 lens refracts it
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.07)' : 'rgba(15,23,42,0.06)';
          ctx.beginPath();
          ctx.roundRect(g.stripL, g.stripTop, g.stripW, g.stripH, g.stripH * 0.5);
          ctx.fill();
        });

        surface.render([
          { x: lensX, y: lensY, w: lensW, h: lensH, r: lensH * 0.5 },
          { x: g.cx, y: cardCy, w: g.stripW, h: cardH, r: 26 * g.s },
        ], {
          time: elapsed,
          dark,
          glassDark: dark,
          smoothK: 0.004,
          bevelWidth: 0.026,
          refract: Number(FORMA.params.refract ?? 0.026),
          dispersion: Number(FORMA.params.dispersion ?? 0.004),
          blurRadius: 1.8,
          tintAlpha: dark ? 0.18 : 0.82,
          accent: leadCol,
          glowColor: dark ? leadCol : '#cbd5e1',
          glowStrength: dark ? 0.28 : 0.10,
        });

        const ctx = fgCtx;
        ctx.save();
        ctx.setTransform(dims.dpr, 0, 0, dims.dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);

        // Week strip recessed track subtle rim
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.05)';
        ctx.lineWidth = 1 * g.s;
        ctx.beginPath();
        ctx.roundRect(g.stripL, g.stripTop, g.stripW, g.stripH, g.stripH * 0.5);
        ctx.stroke();

        // 7 Base weekday cells on recessed track (MON 10 .. SUN 16)
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        for (let i = 0; i < 7; i++) {
          const cxCell = g.stripL + (i + 0.5) * g.cellW;
          ctx.fillStyle = dark ? 'rgba(226,232,240,0.44)' : '#94a3b8';
          ctx.font = '700 ' + (8.5 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          ctx.fillText(week[i].dow, cxCell, lensY - 10 * g.s);

          ctx.fillStyle = dark ? 'rgba(226,232,240,0.68)' : '#475569';
          ctx.font = '600 ' + (14.5 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
          ctx.fillText(String(week[i].day), cxCell, lensY + 8 * g.s);
        }

        // Crisp sliding circular date magnifier lens above track
        ctx.save();
        ctx.shadowColor = dark ? 'rgba(0,0,0,0.42)' : 'rgba(15,23,42,0.16)';
        ctx.shadowBlur = 12 * g.s;
        ctx.shadowOffsetY = 3 * g.s;
        ctx.fillStyle = dark ? 'rgba(32,38,52,0.92)' : 'rgba(255,255,255,0.96)';
        ctx.beginPath();
        ctx.roundRect(lensX - lensW * 0.5, lensY - lensH * 0.5, lensW, lensH, lensH * 0.5);
        ctx.fill();
        ctx.restore();

        // Optically magnified active cells clipped cleanly inside sliding lens
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(lensX - lensW * 0.5 + 1.5 * g.s, lensY - lensH * 0.5 + 1.5 * g.s, lensW - 3 * g.s, lensH - 3 * g.s, (lensH - 3 * g.s) * 0.5);
        ctx.clip();
        for (let i = 0; i < 7; i++) {
          const dist = Math.abs(pos - i);
          if (dist > 1.05) continue;
          const cxCell = g.stripL + (i + 0.5) * g.cellW;
          const magX = lensX + (cxCell - lensX) * 1.12;
          ctx.fillStyle = week[i].events[0].col || accent;
          ctx.font = '700 ' + (9.2 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          ctx.fillText(week[i].dow, magX, lensY - 10.5 * g.s);

          ctx.fillStyle = dark ? '#ffffff' : '#0f172a';
          ctx.font = '700 ' + (16.5 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
          ctx.fillText(String(week[i].day), magX, lensY + 8.5 * g.s);
        }
        ctx.restore();

        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.26)' : 'rgba(255,255,255,0.99)';
        ctx.lineWidth = 1.6 * g.s;
        ctx.beginPath();
        ctx.roundRect(lensX - lensW * 0.5, lensY - lensH * 0.5, lensW, lensH, lensH * 0.5);
        ctx.stroke();

        // Bottom agenda card soft drop shadow & crisp white glass rim
        ctx.save();
        ctx.shadowColor = dark ? 'rgba(0,0,0,0.40)' : 'rgba(15,23,42,0.10)';
        ctx.shadowBlur = 18 * g.s;
        ctx.shadowOffsetY = 6 * g.s;
        ctx.fillStyle = dark ? 'rgba(24,30,42,0.88)' : 'rgba(255,255,255,0.92)';
        ctx.beginPath();
        ctx.roundRect(g.stripL, g.cardTop, g.stripW, cardH, 26 * g.s);
        ctx.fill();
        ctx.restore();

        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.16)' : 'rgba(255,255,255,0.98)';
        ctx.lineWidth = 1.4 * g.s;
        ctx.beginPath();
        ctx.roundRect(g.stripL + 1, g.cardTop + 1, g.stripW - 2, cardH - 2, 26 * g.s);
        ctx.stroke();

        // Clip agenda items smoothly during height spring morph
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(g.stripL, g.cardTop, g.stripW, cardH, 26 * g.s);
        ctx.clip();

        const evList = curDay.events;
        const rowH = 52 * g.s;
        const firstY = g.cardTop + (evList.length > 1 ? 18 * g.s : (cardH - rowH) * 0.5);

        for (let i = 0; i < evList.length; i++) {
          const ev = evList[i];
          const ry = firstY + i * (rowH + 2 * g.s);
          const bx = g.stripL + 24 * g.s;

          // Vertical colored accent bar
          ctx.fillStyle = ev.col;
          ctx.beginPath();
          ctx.roundRect(bx, ry + 8 * g.s, 4 * g.s, 34 * g.s, 2 * g.s);
          ctx.fill();

          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = dark ? '#ffffff' : '#0f172a';
          ctx.font = '700 ' + (14.5 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
          ctx.fillText(ev.title, bx + 15 * g.s, ry + 17 * g.s);

          ctx.fillStyle = dark ? 'rgba(226,232,240,0.52)' : '#94a3b8';
          ctx.font = '500 ' + (11.5 * g.s).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          ctx.fillText(ev.time, bx + 15 * g.s, ry + 35 * g.s);
        }

        ctx.restore();
        ctx.restore();
      });
    `,
  },
];
