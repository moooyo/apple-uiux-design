import type { ComponentItem } from '../../engine/types';

export const APPLE_WIDGETS: ComponentItem[] = [
  // 37. apple-glass-uv-index
  {
    slug: 'apple-glass-uv-index',
    section: 'apple',
    group: 'apple-widgets',
    titleZh: '苹果天气液态玻璃紫外线全光谱仪',
    titleEn: 'Weather UV Full-Spectrum Gauge',
    summaryZh: '磨砂天气卡片搭载绿-黄-橙-紫全光谱紫外线标尺与可滑动 WebGL2 折射玻璃指示珠。',
    summaryEn: 'Frosted weather card with a green-yellow-orange-violet UV spectrum bar and sliding WebGL2 refractive glass indicator bead.',
    tags: ['液态玻璃', '苹果风', 'WebGL2'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '光学光晕色', labelEn: 'Optical Accent', type: 'color', defaultValue: '#ff9500' },
      { key: 'refract', labelZh: '折射强度', labelEn: 'Refraction', type: 'range', defaultValue: 0.052, min: 0.015, max: 0.08, step: 0.005 },
      { key: 'dispersion', labelZh: '光谱色散', labelEn: 'Dispersion', type: 'range', defaultValue: 0.01, min: 0.002, max: 0.02, step: 0.001 },
    ],
    designNotes: {
      intentZh: '复刻 iOS 天气 UV 指数卡片，将全光谱渐变条与 WebGL2 物理凸镜指示珠融为一体。',
      intentEn: 'Reimagines the iOS Weather UV Index card by pairing a continuous UV spectrum bar with a physical WebGL2 refractive bead.',
      useCasesZh: ['天气与环境监测组件', '健康防晒提醒卡片', '光谱区间数值滑块'],
      useCasesEn: ['Weather and environmental telemetry cards', 'Sun-safety advisory widgets', 'Spectrum range indicators'],
      engineeringZh: ['绿黄橙红紫 5 级紫外线风险动态文案映射', 'WebGL2 凸镜指示珠折射底部光谱条与刻度', '支持拖拽与日间 UV 曲线自动演示'],
      engineeringEn: ['5-tier UV risk classification and dynamic advisory text', 'WebGL2 convex indicator bead refracting the spectrum bar', 'Pointer scrubbing with autonomous daytime UV sweep'],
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

      const uvSpring = new FORMA.Spring(7.2, { stiffness: 200, damping: 23 });
      let dims = surface.resize();
      let dragging = false;

      function getUvMeta(uv) {
        if (uv < 3) return { level: 'Low', color: '#34c759', tip: 'No protection needed until 11:00.' };
        if (uv < 6) return { level: 'Moderate', color: '#ffd60a', tip: 'Wear sunglasses & SPF 30+ outdoors.' };
        if (uv < 8) return { level: 'High', color: '#ff9500', tip: 'Use sun protection until 16:00.' };
        if (uv < 11) return { level: 'Very High', color: '#ff3b30', tip: 'Seek shade & apply SPF 50+.' };
        return { level: 'Extreme', color: '#af52de', tip: 'Avoid direct midday exposure.' };
      }

      function getCard(w, h) {
        const cw = Math.min(390, w * 0.86);
        const ch = Math.min(238, h * 0.8);
        const cx = (w - cw) / 2;
        const cy = (h - ch) / 2;
        const barX = cx + 22;
        const barW = cw - 44;
        const barY = cy + ch * 0.64;
        return { cw, ch, cx, cy, barX, barW, barY };
      }

      function setFromClientX(clientX) {
        const rect = canvas.getBoundingClientRect();
        const c = getCard(dims.width, dims.height);
        const norm = FORMA.clamp((clientX - rect.left - c.barX) / c.barW, 0, 1);
        uvSpring.set(norm * 11.5);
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
      canvas.addEventListener('pointerup', () => { dragging = false; });
      canvas.addEventListener('pointercancel', () => { dragging = false; });

      const ro = new ResizeObserver(() => { dims = surface.resize(); });
      ro.observe(canvas);

      FORMA.createLoop(({ dt, elapsed }) => {
        const w = dims.width, h = dims.height;
        const c = getCard(w, h);
        const dark = FORMA.theme === 'dark';

        if (idle.idle) {
          const wave = 0.5 + 0.5 * Math.sin(elapsed * 0.72 - 0.5);
          uvSpring.set(1.2 + wave * 9.8);
        }

        const uv = FORMA.clamp(uvSpring.step(dt), 0, 11.5);
        const norm = uv / 11.5;
        const meta = getUvMeta(uv);
        const beadX = c.barX + norm * c.barW;

        surface.bakeBackground((ctx, bw, bh) => {
          // Ambient sky backdrop
          const bg = ctx.createLinearGradient(0, 0, bw, bh);
          if (dark) {
            bg.addColorStop(0, '#070a14');
            bg.addColorStop(1, '#12182b');
          } else {
            bg.addColorStop(0, '#eef4fb');
            bg.addColorStop(1, '#dde8f8');
          }
          ctx.fillStyle = bg;
          ctx.fillRect(0, 0, bw, bh);

          // Dynamic UV aura behind card
          const aura = ctx.createRadialGradient(beadX, c.barY, 10, c.cx + c.cw * 0.5, c.cy + c.ch * 0.4, c.cw * 0.75);
          aura.addColorStop(0, meta.color + (dark ? '40' : '30'));
          aura.addColorStop(1, meta.color + '00');
          ctx.fillStyle = aura;
          ctx.fillRect(0, 0, bw, bh);

          // Weather card surface
          ctx.fillStyle = dark ? 'rgba(22, 26, 38, 0.78)' : 'rgba(255, 255, 255, 0.82)';
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.14)' : 'rgba(15,23,42,0.08)';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.roundRect(c.cx, c.cy, c.cw, c.ch, 26);
          ctx.fill();
          ctx.stroke();

          // Vector sun icon + UV INDEX header
          const sx = c.cx + 28, sy = c.cy + 27;
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.58)' : 'rgba(17,17,17,0.55)';
          ctx.fillStyle = meta.color;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.arc(sx, sy, 4.2, 0, Math.PI * 2);
          ctx.fill();
          for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(sx + Math.cos(a) * 6.5, sy + Math.sin(a) * 6.5);
            ctx.lineTo(sx + Math.cos(a) * 8.8, sy + Math.sin(a) * 8.8);
            ctx.stroke();
          }

          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.56)' : 'rgba(17,17,17,0.52)';
          ctx.font = '700 11px -apple-system, BlinkMacSystemFont, sans-serif';
          ctx.fillText('UV INDEX', c.cx + 44, sy + 0.5);

          // Main UV number + Risk Level
          ctx.fillStyle = dark ? '#f5f5f7' : '#111111';
          ctx.font = '700 44px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
          ctx.fillText(String(Math.round(uv)), c.cx + 22, c.cy + 74);

          ctx.fillStyle = meta.color;
          ctx.font = '600 21px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
          ctx.fillText(meta.level, c.cx + 76, c.cy + 76);

          // Right side mini hourly UV bars
          const hist = [1.5, 3.2, 5.8, 8.2, 9.4, 7.6, 4.4, 1.8];
          const hx0 = c.cx + c.cw - 108;
          const hy0 = c.cy + 94;
          for (let i = 0; i < hist.length; i++) {
            const bhBar = (hist[i] / 11) * 44;
            const activeBar = Math.abs(i / (hist.length - 1) - norm) < 0.14;
            ctx.fillStyle = activeBar ? meta.color : (dark ? 'rgba(255,255,255,0.16)' : 'rgba(15,23,42,0.12)');
            ctx.beginPath();
            ctx.roundRect(hx0 + i * 11, hy0 - bhBar, 6, bhBar, 3);
            ctx.fill();
          }

          // Full-spectrum UV bar
          const spec = ctx.createLinearGradient(c.barX, 0, c.barX + c.barW, 0);
          spec.addColorStop(0.0, '#34c759');
          spec.addColorStop(0.28, '#ffd60a');
          spec.addColorStop(0.55, '#ff9500');
          spec.addColorStop(0.78, '#ff3b30');
          spec.addColorStop(1.0, '#af52de');
          ctx.fillStyle = spec;
          ctx.beginPath();
          ctx.roundRect(c.barX, c.barY - 6, c.barW, 12, 6);
          ctx.fill();

          // Subtle scale ticks beneath bar
          const tickLabels = ['0', '3', '6', '9', '11+'];
          for (let i = 0; i < tickLabels.length; i++) {
            const tx = c.barX + (i / (tickLabels.length - 1)) * c.barW;
            ctx.fillStyle = dark ? 'rgba(255,255,255,0.42)' : 'rgba(17,17,17,0.42)';
            ctx.font = '600 9.5px "SF Mono", ui-monospace, monospace';
            ctx.textAlign = 'center';
            ctx.fillText(tickLabels[i], tx, c.barY + 22);
          }

          // Active center dot inside bead
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(beadX, c.barY, 5, 0, Math.PI * 2);
          ctx.fill();

          // Advisory footer
          ctx.textAlign = 'left';
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.72)' : 'rgba(17,17,17,0.68)';
          ctx.font = '500 11.5px -apple-system, BlinkMacSystemFont, sans-serif';
          ctx.fillText(meta.tip, c.cx + 22, c.cy + c.ch - 22);
        });

        surface.render([
          { x: beadX, y: c.barY, r: 22, circle: true },
        ], {
          time: elapsed,
          dark,
          smoothK: 0.02,
          refract: Number(FORMA.params.refract ?? 0.052),
          dispersion: Number(FORMA.params.dispersion ?? 0.01),
          tintAlpha: 0.12,
          accent: meta.color,
        });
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
    summaryZh: '高精度气压海拔高度计卡片，配备水平滑动玻璃地平标尺、实时气压换算与弹簧数字插值。',
    summaryEn: 'Barometric elevation card featuring a sliding glass horizon scale, live pressure telemetry, and spring-damped numeric interpolation.',
    tags: ['液态玻璃', '苹果风', 'WebGL2'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '准星强调色', labelEn: 'Reticle Accent', type: 'color', defaultValue: '#30d158' },
      { key: 'refract', labelZh: '折射强度', labelEn: 'Refraction', type: 'range', defaultValue: 0.05, min: 0.015, max: 0.08, step: 0.005 },
      { key: 'dispersion', labelZh: '色散强度', labelEn: 'Dispersion', type: 'range', defaultValue: 0.008, min: 0.002, max: 0.02, step: 0.001 },
    ],
    designNotes: {
      intentZh: '借鉴 Apple Watch Ultra 指南针与气压高度计美学，通过中央光学窗口放大高速滚过的海拔刻度。',
      intentEn: 'Draws on Apple Watch Ultra altimeter typography with a central optical glass window magnifying scrolling elevation ticks.',
      useCasesZh: ['户外登山与飞行仪表盘', '运动轨迹海拔详情卡', '精密标尺滑动选择器'],
      useCasesEn: ['Outdoor hiking and aviation gauges', 'Workout elevation summary cards', 'Precision ruler scrubbers'],
      engineeringZh: ['国际标准大气压公式实时反推 hPa', '可水平拖拽带惯性阻尼的海拔标尺', 'WebGL2 竖向光学放大窗透镜'],
      engineeringEn: ['Real-time ISA barometric pressure conversion in hPa', 'Horizontal drag scrubbing with spring damping', 'Vertical WebGL2 optical magnifier window'],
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

      const altSpring = new FORMA.Spring(2840, { stiffness: 170, damping: 22 });
      let dims = surface.resize();
      let dragging = false;
      let lastX = 0;

      canvas.addEventListener('pointerdown', (e) => {
        dragging = true;
        lastX = e.clientX;
        canvas.classList.add('dragging');
        canvas.setPointerCapture(e.pointerId);
        idle.markInput();
      });
      canvas.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        idle.markInput();
        const dx = e.clientX - lastX;
        lastX = e.clientX;
        altSpring.set(FORMA.clamp(altSpring.target - dx * 6.5, 200, 4800));
      });
      function endDrag() {
        dragging = false;
        canvas.classList.remove('dragging');
      }
      canvas.addEventListener('pointerup', endDrag);
      canvas.addEventListener('pointercancel', endDrag);

      const ro = new ResizeObserver(() => { dims = surface.resize(); });
      ro.observe(canvas);

      FORMA.createLoop(({ dt, elapsed }) => {
        const w = dims.width, h = dims.height;
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#30d158');

        if (idle.idle) {
          altSpring.set(2520 + Math.sin(elapsed * 0.55) * 680 + Math.cos(elapsed * 0.28) * 180);
        }

        const alt = FORMA.clamp(altSpring.step(dt), 200, 4800);
        const hpa = 1013.25 * Math.pow(1 - 0.0000225577 * alt, 5.25588);
        const ascent = Math.round((alt - 1960) * 0.65);

        const cw = Math.min(404, w * 0.88);
        const ch = Math.min(242, h * 0.82);
        const cx = (w - cw) / 2;
        const cy = (h - ch) / 2;
        const scaleY = cy + ch * 0.72;
        const centerX = cx + cw * 0.5;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#05070a' : '#eff3f8';
          ctx.fillRect(0, 0, bw, bh);

          // Card container
          ctx.save();
          ctx.beginPath();
          ctx.roundRect(cx, cy, cw, ch, 26);
          ctx.fillStyle = dark ? '#11141c' : '#ffffff';
          ctx.fill();
          ctx.clip();

          // Subtle alpine topographic ridge silhouette in background
          ctx.beginPath();
          ctx.moveTo(cx, cy + ch);
          const ridgePoints = 24;
          for (let i = 0; i <= ridgePoints; i++) {
            const t = i / ridgePoints;
            const px = cx + t * cw;
            const sample = t * 5 + alt * 0.0012;
            const py = cy + ch * 0.56 - Math.sin(sample) * 20 - Math.cos(sample * 2.1) * 12;
            ctx.lineTo(px, py);
          }
          ctx.lineTo(cx + cw, cy + ch);
          ctx.closePath();
          const ridgeGrad = ctx.createLinearGradient(0, cy + ch * 0.35, 0, cy + ch);
          ridgeGrad.addColorStop(0, accent + (dark ? '26' : '1c'));
          ridgeGrad.addColorStop(1, accent + '00');
          ctx.fillStyle = ridgeGrad;
          ctx.fill();

          // Header telemetry
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = accent;
          ctx.font = '700 10.5px "SF Mono", ui-monospace, monospace';
          ctx.fillText('BAROMETRIC ALTIMETER', cx + 22, cy + 26);

          ctx.textAlign = 'right';
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.52)' : 'rgba(17,17,17,0.5)';
          ctx.fillText(hpa.toFixed(0) + ' hPa', cx + cw - 22, cy + 26);

          // Hero numeric readout
          ctx.textAlign = 'left';
          ctx.fillStyle = dark ? '#f5f5f7' : '#111111';
          ctx.font = '700 40px "SF Mono", ui-monospace, monospace';
          ctx.fillText(Math.round(alt).toLocaleString('en-US'), cx + 22, cy + 72);

          const mWidth = ctx.measureText(Math.round(alt).toLocaleString('en-US')).width;
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.5)' : 'rgba(17,17,17,0.48)';
          ctx.font = '600 18px -apple-system, BlinkMacSystemFont, sans-serif';
          ctx.fillText('m', cx + 28 + mWidth, cy + 78);

          // Secondary badge
          ctx.textAlign = 'right';
          ctx.fillStyle = accent;
          ctx.font = '600 11.5px "SF Mono", ui-monospace, monospace';
          ctx.fillText((ascent >= 0 ? '+' : '') + ascent + ' m GAIN', cx + cw - 22, cy + 74);

          // Sliding horizontal precision horizon ruler
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.04)' : 'rgba(15,23,42,0.04)';
          ctx.fillRect(cx, scaleY - 26, cw, 54);

          const pxPerMeter = 0.24;
          const startM = Math.floor((alt - cw / (2 * pxPerMeter)) / 50) * 50;
          const endM = Math.ceil((alt + cw / (2 * pxPerMeter)) / 50) * 50;

          for (let m = startM; m <= endM; m += 50) {
            if (m < 0) continue;
            const tx = centerX + (m - alt) * pxPerMeter;
            if (tx < cx - 10 || tx > cx + cw + 10) continue;
            const isMajor = m % 200 === 0;
            const distFade = 1 - FORMA.clamp(Math.abs(tx - centerX) / (cw * 0.5), 0, 1);
            ctx.strokeStyle = isMajor
              ? (dark ? 'rgba(255,255,255,' + (0.25 + distFade * 0.65) + ')' : 'rgba(17,17,17,' + (0.2 + distFade * 0.65) + ')')
              : (dark ? 'rgba(255,255,255,' + (0.1 + distFade * 0.28) + ')' : 'rgba(17,17,17,' + (0.08 + distFade * 0.24) + ')');
            ctx.lineWidth = isMajor ? 1.8 : 1;
            ctx.beginPath();
            ctx.moveTo(tx, scaleY - (isMajor ? 14 : 7));
            ctx.lineTo(tx, scaleY + 4);
            ctx.stroke();

            if (isMajor) {
              ctx.fillStyle = dark ? 'rgba(255,255,255,' + (0.3 + distFade * 0.65) + ')' : 'rgba(17,17,17,' + (0.28 + distFade * 0.65) + ')';
              ctx.font = '600 10px "SF Mono", ui-monospace, monospace';
              ctx.textAlign = 'center';
              ctx.fillText(String(m), tx, scaleY + 18);
            }
          }

          // Center hairline reticle
          ctx.strokeStyle = accent;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(centerX, scaleY - 24);
          ctx.lineTo(centerX, scaleY + 24);
          ctx.stroke();

          ctx.restore();

          // Outer card border
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.14)' : 'rgba(15,23,42,0.09)';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.roundRect(cx, cy, cw, ch, 26);
          ctx.stroke();
        });

        surface.render([
          { x: centerX, y: scaleY, w: 72, h: 64, r: 20 },
        ], {
          time: elapsed,
          dark,
          smoothK: 0.02,
          refract: Number(FORMA.params.refract ?? 0.05),
          dispersion: Number(FORMA.params.dispersion ?? 0.008),
          tintAlpha: dark ? 0.12 : 0.15,
          accent,
        });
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
    summaryZh: '圆形 HomeKit 液态玻璃温度旋钮，拖拽时在冰蓝（18°C）与暖琥珀（26°C）色温之间丝滑过渡。',
    summaryEn: 'Circular frosted HomeKit temperature dial transitioning smoothly between cool sapphire (18°C) and warm amber (26°C) on drag.',
    tags: ['液态玻璃', '苹果风', 'WebGL2'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '暖色温峰值', labelEn: 'Warm Accent', type: 'color', defaultValue: '#ff8a00' },
      { key: 'refract', labelZh: '折射强度', labelEn: 'Refraction', type: 'range', defaultValue: 0.052, min: 0.015, max: 0.08, step: 0.005 },
      { key: 'dispersion', labelZh: '色散强度', labelEn: 'Dispersion', type: 'range', defaultValue: 0.009, min: 0.002, max: 0.02, step: 0.001 },
    ],
    designNotes: {
      intentZh: '还原 Apple Home 应用温控器圆盘，以连续环境光晕和 WebGL2 光学旋转拨珠强化温度冷暖直觉。',
      intentEn: 'Reinterprets the Apple Home thermostat dial with continuous thermal ambiance and an orbiting WebGL2 refractive glass knob.',
      useCasesZh: ['智能家居温控面板', '空调与地暖 App 控件', '车载气候控制旋钮'],
      useCasesEn: ['Smart home climate dashboards', 'HVAC mobile widgets', 'Automotive climate dials'],
      engineeringZh: ['270° 极坐标角度映射与 0.5°C 精细步进', '蓝宝石-珍珠-琥珀三段式色温插值', 'WebGL2 轨道旋转玻璃拨珠 + 中央微凸穹顶'],
      engineeringEn: ['270-degree polar dial mapping with 0.5°C detent precision', 'Sapphire-to-amber thermal color interpolation', 'Orbiting WebGL2 glass thumb paired with central optical dome'],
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

      const tempSpring = new FORMA.Spring(22.0, { stiffness: 190, damping: 23 });
      let dims = surface.resize();
      let dragging = false;

      const minT = 16, maxT = 28;
      const startAng = Math.PI * 0.75;
      const sweepAng = Math.PI * 1.5;

      function hexToRgb(hex) {
        const c = String(hex || '#ff8a00').replace('#', '');
        const n = parseInt(c.length === 3 ? c.split('').map((v) => v + v).join('') : c, 16) || 0xff8a00;
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      function lerpColorHex(aHex, bHex, t) {
        const a = hexToRgb(aHex), b = hexToRgb(bHex);
        const r = Math.round(FORMA.lerp(a[0], b[0], t));
        const g = Math.round(FORMA.lerp(a[1], b[1], t));
        const bl = Math.round(FORMA.lerp(a[2], b[2], t));
        return '#' + [r, g, bl].map((v) => v.toString(16).padStart(2, '0')).join('');
      }

      function setFromPointer(clientX, clientY) {
        const rect = canvas.getBoundingClientRect();
        const cx = dims.width * 0.5;
        const cy = dims.height * 0.52;
        const dx = clientX - rect.left - cx;
        const dy = clientY - rect.top - cy;
        let ang = Math.atan2(dy, dx);
        let rel = ang - startAng;
        while (rel < 0) rel += Math.PI * 2;
        if (rel > Math.PI * 1.75) rel = 0;
        const norm = FORMA.clamp(rel / sweepAng, 0, 1);
        const snapped = Math.round((minT + norm * (maxT - minT)) * 2) / 2;
        tempSpring.set(snapped);
      }

      canvas.addEventListener('pointerdown', (e) => {
        dragging = true;
        canvas.classList.add('dragging');
        canvas.setPointerCapture(e.pointerId);
        idle.markInput();
        setFromPointer(e.clientX, e.clientY);
      });
      canvas.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        idle.markInput();
        setFromPointer(e.clientX, e.clientY);
      });
      function endDrag() {
        dragging = false;
        canvas.classList.remove('dragging');
      }
      canvas.addEventListener('pointerup', endDrag);
      canvas.addEventListener('pointercancel', endDrag);

      const ro = new ResizeObserver(() => { dims = surface.resize(); });
      ro.observe(canvas);

      FORMA.createLoop(({ dt, elapsed }) => {
        const w = dims.width, h = dims.height;
        const dark = FORMA.theme === 'dark';
        const warmHex = String(FORMA.params.accent || '#ff8a00');

        if (idle.idle) {
          const wave = 0.5 + 0.5 * Math.sin(elapsed * 0.65 - 0.8);
          tempSpring.set(18.0 + wave * 8.0);
        }

        const temp = FORMA.clamp(tempSpring.step(dt), minT, maxT);
        const norm = (temp - minT) / (maxT - minT);
        const thermalHex = norm < 0.5
          ? lerpColorHex('#0ea5e9', '#38bdf8', norm * 2)
          : lerpColorHex('#38bdf8', warmHex, (norm - 0.5) * 2);
        const modeText = temp < 20.5 ? 'COOLING TO' : (temp > 23.0 ? 'HEATING TO' : 'ECO MAINTAIN');

        const cx = w * 0.5;
        const cy = h * 0.52;
        const dialR = Math.min(w, h) * 0.36;
        const knobAng = startAng + norm * sweepAng;
        const knobX = cx + Math.cos(knobAng) * dialR;
        const knobY = cy + Math.sin(knobAng) * dialR;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#05060a' : '#eff3f8';
          ctx.fillRect(0, 0, bw, bh);

          // Thermal atmospheric glow
          const glow = ctx.createRadialGradient(cx, cy, dialR * 0.2, cx, cy, dialR * 1.9);
          glow.addColorStop(0, thermalHex + (dark ? '48' : '32'));
          glow.addColorStop(0.65, thermalHex + (dark ? '12' : '0e'));
          glow.addColorStop(1, thermalHex + '00');
          ctx.fillStyle = glow;
          ctx.fillRect(0, 0, bw, bh);

          // Outer thermostat housing disc
          ctx.fillStyle = dark ? 'rgba(20, 22, 30, 0.86)' : 'rgba(255, 255, 255, 0.88)';
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.08)';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(cx, cy, dialR + 24, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          // Precision radial ticks
          const tickCount = 48;
          for (let i = 0; i <= tickCount; i++) {
            const t = i / tickCount;
            const a = startAng + t * sweepAng;
            const active = t <= norm + 0.005;
            const r0 = dialR - 11;
            const r1 = dialR + (i % 4 === 0 ? 7 : 3);
            ctx.strokeStyle = active
              ? thermalHex
              : (dark ? 'rgba(255,255,255,0.16)' : 'rgba(15,23,42,0.14)');
            ctx.lineWidth = i % 4 === 0 ? 2 : 1.2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
            ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
            ctx.stroke();
          }

          // Active glowing arc track
          ctx.strokeStyle = thermalHex;
          ctx.lineWidth = 5;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.arc(cx, cy, dialR, startAng, knobAng);
          ctx.stroke();

          // Center readout
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = thermalHex;
          ctx.font = '700 9.5px "SF Mono", ui-monospace, monospace';
          ctx.fillText(modeText, cx, cy - 30);

          ctx.fillStyle = dark ? '#ffffff' : '#111111';
          ctx.font = '700 42px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
          ctx.fillText(temp.toFixed(1) + '°', cx + 4, cy + 4);

          ctx.fillStyle = dark ? 'rgba(255,255,255,0.48)' : 'rgba(17,17,17,0.48)';
          ctx.font = '600 10.5px -apple-system, sans-serif';
          ctx.fillText('LIVING ROOM · 48% RH', cx, cy + 38);

          // Min/Max bottom markers
          ctx.fillStyle = '#38bdf8';
          ctx.font = '700 10px "SF Mono", ui-monospace, monospace';
          ctx.fillText('16°', cx - dialR * 0.62, cy + dialR * 0.85);
          ctx.fillStyle = warmHex;
          ctx.fillText('28°', cx + dialR * 0.62, cy + dialR * 0.85);

          // Knob core dot
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(knobX, knobY, 6, 0, Math.PI * 2);
          ctx.fill();
        });

        surface.render([
          { x: knobX, y: knobY, r: 22, circle: true },
          { x: cx, y: cy, r: dialR * 0.54, circle: true },
        ], {
          time: elapsed,
          dark,
          smoothK: 0.014,
          refract: Number(FORMA.params.refract ?? 0.052),
          dispersion: Number(FORMA.params.dispersion ?? 0.009),
          tintAlpha: dark ? 0.1 : 0.12,
          accent: thermalHex,
        });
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
    summaryZh: '建筑级智能百叶窗控台，通过磨砂玻璃拖拽滑杆同步控制窗帘开合高度与叶片 3D 采光倾角。',
    summaryEn: 'Interactive architectural louver slats opening, closing, and tilting smoothly via a frosted glass drag handle.',
    tags: ['液态玻璃', '苹果风'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: false,
    params: [
      { key: 'accent', labelZh: '控台强调色', labelEn: 'Console Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'slatCount', labelZh: '叶片数量', labelEn: 'Slat Count', type: 'range', defaultValue: 9, min: 6, max: 12, step: 1 },
      { key: 'sunWarmth', labelZh: '日光色温', labelEn: 'Sun Warmth', type: 'range', defaultValue: 65, min: 0, max: 100, step: 1, unit: '%' },
    ],
    designNotes: {
      intentZh: '以建筑采光百叶为原型，让 HomeKit 窗帘的开合百分比与叶片倾斜角度产生直观的光影联动。',
      intentEn: 'Models architectural HomeKit window blinds where slat height and 3D louver tilt directly modulate interior daylight.',
      useCasesZh: ['HomeKit 智能窗帘控台', '智慧办公采光面板', '3D 视角交互滑块'],
      useCasesEn: ['HomeKit smart shade controls', 'Smart office daylighting consoles', '3D perspective slider widgets'],
      engineeringZh: ['独立开合高度与 3D rotateX 叶片倾角弹簧', '根据透光率动态渲染日光光晕亮度', '窗面拖拽与快捷预设一键联动'],
      engineeringEn: ['Separate height and 3D rotateX tilt springs', 'Dynamic sunlight bloom tied to louver openness', 'Direct window drag plus quick preset chips'],
    },
    html: `
      <div class="shutter-card">
        <div class="window-box" id="winBox">
          <div class="sky-bg" id="skyBg">
            <div class="sun-orb" id="sunOrb"></div>
            <div class="horizon"></div>
          </div>
          <div class="slats-wrap" id="slatsWrap"></div>
          <div class="pull-bar" id="pullBar">
            <span class="pull-pill"></span>
          </div>
        </div>
        <div class="shutter-panel">
          <div class="sp-head">
            <span class="sp-kicker">STUDIO WINDOW</span>
            <strong class="sp-readout mono" id="openVal">64% Open</strong>
          </div>
          <div class="tilt-row">
            <span class="tilt-lbl">Louver Tilt</span>
            <span class="tilt-deg mono" id="tiltVal">28°</span>
          </div>
          <div class="tilt-track" id="tiltTrack">
            <div class="tilt-fill" id="tiltFill"></div>
            <div class="tilt-knob" id="tiltKnob"></div>
          </div>
          <div class="sp-presets">
            <button class="sp-btn" data-open="0.92" data-tilt="0">Open</button>
            <button class="sp-btn active" data-open="0.45" data-tilt="38">Filter</button>
            <button class="sp-btn" data-open="0.06" data-tilt="82">Privacy</button>
          </div>
        </div>
      </div>
    `,
    css: `
      .shutter-card {
        width: min(444px, 92vw);
        padding: 15px;
        border-radius: 26px;
        background: var(--glass-bg);
        backdrop-filter: blur(24px) saturate(175%);
        -webkit-backdrop-filter: blur(24px) saturate(175%);
        border: 1px solid var(--glass-border);
        box-shadow: 0 20px 44px rgba(0,0,0,0.09), inset 0 1px 0 rgba(255,255,255,0.68);
        display: grid;
        grid-template-columns: 186px 1fr;
        gap: 16px;
        align-items: center;
      }
      [data-theme="dark"] .shutter-card {
        box-shadow: 0 24px 50px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.14);
      }
      .window-box {
        position: relative;
        height: 204px;
        border-radius: 18px;
        overflow: hidden;
        border: 1px solid var(--line-strong);
        cursor: ns-resize;
        touch-action: none;
        perspective: 520px;
      }
      .sky-bg {
        position: absolute;
        inset: 0;
        background: linear-gradient(180deg, #38bdf8 0%, #bae6fd 58%, #fde68a 100%);
      }
      .sun-orb {
        position: absolute;
        right: 26px;
        top: 26px;
        width: 44px;
        height: 44px;
        border-radius: 50%;
        background: radial-gradient(circle, #fffbeb 18%, rgba(253,224,71,0.8) 55%, rgba(253,224,71,0) 75%);
      }
      .horizon {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        height: 36%;
        background: linear-gradient(180deg, rgba(14,116,144,0.34), rgba(15,23,42,0.58));
      }
      .slats-wrap {
        position: absolute;
        left: 0;
        right: 0;
        top: 0;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        padding: 4px 5px;
        transform-style: preserve-3d;
        pointer-events: none;
      }
      .slat {
        width: 100%;
        height: 15px;
        border-radius: 4px;
        background: linear-gradient(180deg, rgba(255,255,255,0.94), rgba(226,232,240,0.86));
        border: 1px solid rgba(255,255,255,0.75);
        box-shadow: 0 3px 6px rgba(15,23,42,0.18);
        transform-origin: center;
      }
      [data-theme="dark"] .slat {
        background: linear-gradient(180deg, rgba(64,68,80,0.95), rgba(34,37,46,0.94));
        border-color: rgba(255,255,255,0.18);
      }
      .pull-bar {
        position: absolute;
        left: 0;
        right: 0;
        height: 18px;
        display: flex;
        align-items: center;
        justify-content: center;
        pointer-events: none;
      }
      .pull-pill {
        width: 46px;
        height: 5px;
        border-radius: 99px;
        background: rgba(255,255,255,0.92);
        box-shadow: 0 2px 8px rgba(0,0,0,0.28);
      }
      .shutter-panel {
        display: flex;
        flex-direction: column;
        gap: 13px;
      }
      .sp-head {
        display: flex;
        flex-direction: column;
        gap: 3px;
      }
      .sp-kicker {
        font-size: 9.5px;
        font-weight: 700;
        letter-spacing: 0.08em;
        color: var(--ink-3);
      }
      .sp-readout {
        font-size: 22px;
        font-weight: 700;
        color: var(--ink);
      }
      .tilt-row {
        display: flex;
        justify-content: space-between;
        font-size: 11px;
        font-weight: 600;
        color: var(--ink-2);
      }
      .tilt-deg { color: var(--accent); }
      .tilt-track {
        position: relative;
        height: 28px;
        border-radius: 14px;
        background: var(--card-surface);
        border: 1px solid var(--line);
        cursor: ew-resize;
        touch-action: none;
      }
      .tilt-fill {
        position: absolute;
        left: 0;
        top: 0;
        bottom: 0;
        border-radius: 14px;
        background: color-mix(in srgb, var(--accent) 26%, transparent);
      }
      .tilt-knob {
        position: absolute;
        top: 3px;
        width: 22px;
        height: 20px;
        margin-left: -11px;
        border-radius: 10px;
        background: #ffffff;
        border: 1px solid rgba(0,0,0,0.08);
        box-shadow: 0 3px 10px rgba(0,0,0,0.18);
      }
      .sp-presets {
        display: flex;
        gap: 6px;
      }
      .sp-btn {
        flex: 1;
        border: 1px solid var(--line);
        background: var(--card-surface);
        color: var(--ink-2);
        border-radius: 10px;
        padding: 7px 6px;
        font-size: 11px;
        font-weight: 600;
        cursor: pointer;
        transition: all 160ms ease;
      }
      .sp-btn.active {
        background: var(--accent);
        color: #ffffff;
        border-color: transparent;
      }
    `,
    js: `
      const winBox = document.getElementById('winBox');
      const slatsWrap = document.getElementById('slatsWrap');
      const pullBar = document.getElementById('pullBar');
      const skyBg = document.getElementById('skyBg');
      const sunOrb = document.getElementById('sunOrb');
      const openVal = document.getElementById('openVal');
      const tiltVal = document.getElementById('tiltVal');
      const tiltTrack = document.getElementById('tiltTrack');
      const tiltFill = document.getElementById('tiltFill');
      const tiltKnob = document.getElementById('tiltKnob');
      const presetBtns = Array.from(stage.querySelectorAll('.sp-btn'));
      const idle = FORMA.createIdleController(stage, 2600);

      // openNorm: 1 = fully raised (open), 0 = fully lowered (closed)
      const openSpring = new FORMA.Spring(0.45, { stiffness: 190, damping: 24 });
      const tiltSpring = new FORMA.Spring(36, { stiffness: 200, damping: 24 });

      let slatEls = [];
      let dragWin = false;
      let dragTilt = false;

      function rebuildSlats() {
        const count = Math.round(Number(FORMA.params.slatCount ?? 9));
        slatsWrap.innerHTML = '';
        slatEls = [];
        for (let i = 0; i < count; i++) {
          const s = document.createElement('div');
          s.className = 'slat';
          slatsWrap.appendChild(s);
          slatEls.push(s);
        }
      }
      rebuildSlats();

      function updateSky() {
        const warm = Number(FORMA.params.sunWarmth ?? 65) / 100;
        const topCol = warm > 0.5 ? '#38bdf8' : '#60a5fa';
        const botCol = warm > 0.5 ? '#fdba74' : '#e0f2fe';
        skyBg.style.background = 'linear-gradient(180deg, ' + topCol + ' 0%, #bae6fd 52%, ' + botCol + ' 100%)';
        sunOrb.style.opacity = String(0.4 + warm * 0.6);
      }
      updateSky();

      FORMA.onUpdate(() => {
        if (slatEls.length !== Math.round(Number(FORMA.params.slatCount ?? 9))) {
          rebuildSlats();
        }
        updateSky();
      });

      presetBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          idle.markInput();
          openSpring.set(Number(btn.dataset.open));
          tiltSpring.set(Number(btn.dataset.tilt));
          presetBtns.forEach((b) => b.classList.toggle('active', b === btn));
        });
      });

      winBox.addEventListener('pointerdown', (e) => {
        dragWin = true;
        winBox.setPointerCapture(e.pointerId);
        idle.markInput();
        const r = winBox.getBoundingClientRect();
        const covered = FORMA.clamp((e.clientY - r.top) / r.height, 0.08, 0.96);
        openSpring.set(1 - covered);
      });
      winBox.addEventListener('pointermove', (e) => {
        if (!dragWin) return;
        idle.markInput();
        const r = winBox.getBoundingClientRect();
        const covered = FORMA.clamp((e.clientY - r.top) / r.height, 0.08, 0.96);
        openSpring.set(1 - covered);
      });
      winBox.addEventListener('pointerup', () => { dragWin = false; });

      function setTiltFromClientX(clientX) {
        const r = tiltTrack.getBoundingClientRect();
        const n = FORMA.clamp((clientX - r.left) / r.width, 0, 1);
        tiltSpring.set(n * 85);
      }
      tiltTrack.addEventListener('pointerdown', (e) => {
        dragTilt = true;
        tiltTrack.setPointerCapture(e.pointerId);
        idle.markInput();
        setTiltFromClientX(e.clientX);
      });
      tiltTrack.addEventListener('pointermove', (e) => {
        if (!dragTilt) return;
        idle.markInput();
        setTiltFromClientX(e.clientX);
      });
      tiltTrack.addEventListener('pointerup', () => { dragTilt = false; });

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          const cyc = (elapsed % 8.4) / 8.4;
          if (cyc < 0.35) {
            openSpring.set(0.86);
            tiltSpring.set(10);
          } else if (cyc < 0.7) {
            openSpring.set(0.32);
            tiltSpring.set(42);
          } else {
            openSpring.set(0.08);
            tiltSpring.set(78);
          }
        }

        const open = FORMA.clamp(openSpring.step(dt), 0.04, 0.94);
        const tilt = FORMA.clamp(tiltSpring.step(dt), 0, 85);
        const coverPct = (1 - open) * 100;

        slatsWrap.style.height = coverPct.toFixed(1) + '%';
        pullBar.style.top = 'calc(' + coverPct.toFixed(1) + '% - 4px)';

        // 0deg = closed flat vertical slats (0deg rotateX), 85deg = nearly horizontal?
        // Actually: 0deg tilt = horizontal open blades (rotateX 76deg), 85deg privacy = flat vertical blocking light (rotateX 0deg)
        const rotX = (1 - tilt / 85) * 74;
        for (let i = 0; i < slatEls.length; i++) {
          slatEls[i].style.transform = 'rotateX(' + rotX.toFixed(1) + 'deg)';
        }

        const lightFactor = FORMA.clamp(open + (1 - open) * (1 - tilt / 85) * 0.55, 0.15, 1);
        skyBg.style.filter = 'brightness(' + (0.65 + lightFactor * 0.42).toFixed(2) + ')';

        openVal.textContent = Math.round(open * 100) + '% Open';
        tiltVal.textContent = Math.round(tilt) + '°';
        const tiltPct = (tilt / 85) * 100;
        tiltFill.style.width = tiltPct.toFixed(1) + '%';
        tiltKnob.style.left = FORMA.clamp(tiltPct, 8, 92).toFixed(1) + '%';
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
    summaryZh: '半透明玻璃水杯搭载多谐波液面晃动物理模拟与 +250ml 补水飞溅动画。',
    summaryEn: 'Translucent glass vessel with simulated multi-harmonic sloshing liquid waves and +250ml add-water splash physics.',
    tags: ['液态玻璃', '苹果风'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: false,
    params: [
      { key: 'accent', labelZh: '水波主色', labelEn: 'Water Accent', type: 'color', defaultValue: '#0ea5e9' },
      { key: 'goalMl', labelZh: '每日目标', labelEn: 'Daily Goal', type: 'range', defaultValue: 2000, min: 1500, max: 3000, step: 250, unit: 'ml' },
      { key: 'waveEnergy', labelZh: '波浪活力', labelEn: 'Wave Energy', type: 'range', defaultValue: 1.0, min: 0.4, max: 1.8, step: 0.1 },
    ],
    designNotes: {
      intentZh: '以极具触感的液体波动与注水飞溅粒子强化健康饮水记录的正向反馈。',
      intentEn: 'Elevates daily hydration logging with responsive fluid sloshing and crisp splash droplet particles.',
      useCasesZh: ['Apple Health 饮水记录组件', '健身营养追踪卡片', '动态液体进度指示器'],
      useCasesEn: ['Apple Health hydration trackers', 'Fitness nutrition widgets', 'Fluid progress meters'],
      engineeringZh: ['双相位正弦多谐波液面叠加倾斜弹簧', '指针横向移动驱动物理水体晃动', '点击 +250ml 激发水花粒子与液位上升'],
      engineeringEn: ['Dual-harmonic wave simulation coupled to a slosh tilt spring', 'Horizontal pointer velocity excites realistic surface slosh', 'Splash droplet emitter triggered on +250ml pour'],
    },
    html: `
      <div class="hydro-card" id="hydroCard">
        <div class="cup-wrap" id="cupWrap">
          <canvas id="cupCanvas"></canvas>
        </div>
        <div class="hydro-info">
          <span class="h-kicker">DAILY HYDRATION</span>
          <div class="h-val mono" id="mlVal">1,250 <span class="h-unit">ml</span></div>
          <div class="h-sub mono" id="pctVal">63% of 2,000 ml</div>
          <div class="h-actions">
            <button class="h-btn primary" id="addBtn">+250 ml</button>
            <button class="h-btn" id="resetBtn">Reset</button>
          </div>
        </div>
      </div>
    `,
    css: `
      .hydro-card {
        width: min(420px, 92vw);
        padding: 16px 18px;
        border-radius: 26px;
        background: var(--glass-bg);
        backdrop-filter: blur(24px) saturate(180%);
        -webkit-backdrop-filter: blur(24px) saturate(180%);
        border: 1px solid var(--glass-border);
        box-shadow: 0 20px 44px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.7);
        display: grid;
        grid-template-columns: 144px 1fr;
        gap: 18px;
        align-items: center;
      }
      [data-theme="dark"] .hydro-card {
        box-shadow: 0 24px 50px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.14);
      }
      .cup-wrap {
        width: 144px;
        height: 184px;
        cursor: pointer;
      }
      #cupCanvas {
        width: 100%;
        height: 100%;
        display: block;
      }
      .hydro-info {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .h-kicker {
        font-size: 9.5px;
        font-weight: 700;
        letter-spacing: 0.08em;
        color: var(--ink-3);
      }
      .h-val {
        font-size: 30px;
        font-weight: 700;
        color: var(--ink);
        line-height: 1.05;
      }
      .h-unit {
        font-size: 14px;
        font-weight: 600;
        color: var(--ink-2);
      }
      .h-sub {
        font-size: 11.5px;
        color: var(--ink-2);
        margin-bottom: 6px;
      }
      .h-actions {
        display: flex;
        gap: 8px;
      }
      .h-btn {
        border: 1px solid var(--line);
        background: var(--card-surface);
        color: var(--ink-2);
        border-radius: 12px;
        padding: 8px 12px;
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
        transition: transform 120ms ease, filter 150ms ease;
      }
      .h-btn:active { transform: scale(0.96); }
      .h-btn.primary {
        flex: 1;
        background: var(--accent);
        color: #ffffff;
        border-color: transparent;
        box-shadow: 0 6px 16px color-mix(in srgb, var(--accent) 36%, transparent);
      }
    `,
    js: `
      const cupWrap = document.getElementById('cupWrap');
      const canvas = document.getElementById('cupCanvas');
      const ctx = canvas.getContext('2d');
      const mlVal = document.getElementById('mlVal');
      const pctVal = document.getElementById('pctVal');
      const addBtn = document.getElementById('addBtn');
      const resetBtn = document.getElementById('resetBtn');
      const idle = FORMA.createIdleController(stage, 3000);

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = 144 * dpr;
      canvas.height = 184 * dpr;

      let currentMl = 1250;
      const levelSpring = new FORMA.Spring(0.625, { stiffness: 150, damping: 16 });
      const sloshSpring = new FORMA.Spring(0, { stiffness: 130, damping: 9 });
      const splashAmp = new FORMA.Spring(0, { stiffness: 180, damping: 12 });

      const bubbles = Array.from({ length: 12 }, (_, i) => ({
        x: 34 + (i * 7.3) % 76,
        y: 165 - (i * 11) % 90,
        r: 1.5 + (i % 3) * 1.1,
        vy: 14 + (i % 4) * 7,
      }));
      const droplets = [];

      function getGoal() {
        return Number(FORMA.params.goalMl ?? 2000);
      }

      function addWater() {
        const goal = getGoal();
        currentMl = currentMl >= goal ? 500 : Math.min(goal, currentMl + 250);
        levelSpring.set(currentMl / goal);
        sloshSpring.impulse((Math.random() > 0.5 ? 1 : -1) * 1.9);
        splashAmp.snap(1.0);
        splashAmp.set(0);

        const waterY = 166 - (currentMl / goal) * 130;
        for (let i = 0; i < 9; i++) {
          droplets.push({
            x: 72 + (Math.random() - 0.5) * 44,
            y: waterY,
            vx: (Math.random() - 0.5) * 60,
            vy: -55 - Math.random() * 65,
            r: 2 + Math.random() * 2.2,
            life: 1,
          });
        }
      }

      addBtn.addEventListener('click', () => { idle.markInput(); addWater(); });
      cupWrap.addEventListener('click', () => { idle.markInput(); addWater(); });
      resetBtn.addEventListener('click', () => {
        idle.markInput();
        currentMl = 250;
        levelSpring.set(currentMl / getGoal());
        sloshSpring.impulse(-1.4);
      });

      let lastPointerX = 0;
      stage.addEventListener('pointermove', (e) => {
        if (lastPointerX) {
          const dx = e.clientX - lastPointerX;
          sloshSpring.impulse(FORMA.clamp(dx * 0.04, -1.6, 1.6));
        }
        lastPointerX = e.clientX;
      });

      FORMA.onUpdate(() => {
        levelSpring.set(FORMA.clamp(currentMl / getGoal(), 0, 1));
      });

      let lastIdlePour = 0;

      FORMA.createLoop(({ dt, elapsed }) => {
        const goal = getGoal();
        const accent = String(FORMA.params.accent || '#0ea5e9');
        const energy = Number(FORMA.params.waveEnergy ?? 1.0);
        const dark = FORMA.theme === 'dark';

        if (idle.idle && elapsed - lastIdlePour > 3.2) {
          lastIdlePour = elapsed;
          addWater();
        } else if (!idle.idle) {
          lastIdlePour = elapsed;
        }

        const fill = FORMA.clamp(levelSpring.step(dt), 0.06, 1.0);
        const slosh = sloshSpring.step(dt);
        const sp = splashAmp.step(dt);

        const dispMl = Math.round(fill * goal);
        mlVal.innerHTML = dispMl.toLocaleString('en-US') + ' <span class="h-unit">ml</span>';
        pctVal.textContent = Math.round(fill * 100) + '% of ' + goal.toLocaleString('en-US') + ' ml';

        ctx.save();
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, 144, 184);

        // Tapered glass cup silhouette path
        function cupPath() {
          ctx.beginPath();
          ctx.moveTo(22, 16);
          ctx.lineTo(122, 16);
          ctx.lineTo(111, 164);
          ctx.quadraticCurveTo(109, 174, 96, 174);
          ctx.lineTo(48, 174);
          ctx.quadraticCurveTo(35, 174, 33, 164);
          ctx.closePath();
        }

        // Glass interior backdrop
        cupPath();
        ctx.fillStyle = dark ? 'rgba(255,255,255,0.05)' : 'rgba(15,23,42,0.04)';
        ctx.fill();

        // Clip liquid inside vessel
        ctx.save();
        cupPath();
        ctx.clip();

        const baseWaterY = 170 - fill * 136;
        const amp = (4.5 + sp * 7.5) * energy;

        // Back wave layer
        ctx.beginPath();
        ctx.moveTo(16, 184);
        for (let x = 16; x <= 128; x += 4) {
          const nx = (x - 72) / 56;
          const y = baseWaterY - 3
            + Math.sin(x * 0.065 - elapsed * 3.1) * (amp * 0.85)
            + Math.cos(x * 0.04 + elapsed * 1.9) * (amp * 0.4)
            + nx * slosh * 14;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(128, 184);
        ctx.closePath();
        ctx.fillStyle = accent + '70';
        ctx.fill();

        // Front wave layer
        ctx.beginPath();
        ctx.moveTo(16, 184);
        for (let x = 16; x <= 128; x += 4) {
          const nx = (x - 72) / 56;
          const y = baseWaterY
            + Math.sin(x * 0.058 + elapsed * 3.8) * amp
            + Math.sin(x * 0.11 - elapsed * 2.4) * (amp * 0.35)
            + nx * slosh * 18;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(128, 184);
        ctx.closePath();
        const liqGrad = ctx.createLinearGradient(0, baseWaterY - 12, 0, 176);
        liqGrad.addColorStop(0, accent + 'dd');
        liqGrad.addColorStop(1, accent);
        ctx.fillStyle = liqGrad;
        ctx.fill();

        // Rising bubbles inside liquid
        ctx.fillStyle = 'rgba(255,255,255,0.45)';
        for (let i = 0; i < bubbles.length; i++) {
          const b = bubbles[i];
          b.y -= b.vy * dt;
          if (b.y < baseWaterY + 8) {
            b.y = 172;
            b.x = 38 + ((i * 19 + elapsed * 11) % 68);
          }
          if (b.y > baseWaterY + 4) {
            ctx.beginPath();
            ctx.arc(b.x + Math.sin(elapsed * 2 + i) * 2.5, b.y, b.r, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        // Splash droplets
        for (let i = droplets.length - 1; i >= 0; i--) {
          const d = droplets[i];
          d.vy += 240 * dt;
          d.x += d.vx * dt;
          d.y += d.vy * dt;
          d.life -= dt * 1.45;
          if (d.life <= 0) {
            droplets.splice(i, 1);
            continue;
          }
          ctx.fillStyle = accent;
          ctx.globalAlpha = d.life;
          ctx.beginPath();
          ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 1;
        }

        ctx.restore();

        // Vertical glass specular reflections
        const spec = ctx.createLinearGradient(26, 0, 48, 0);
        spec.addColorStop(0, 'rgba(255,255,255,0.52)');
        spec.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = spec;
        ctx.beginPath();
        ctx.roundRect(30, 24, 14, 138, 7);
        ctx.fill();

        // Glass rim outline
        cupPath();
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.28)' : 'rgba(15,23,42,0.16)';
        ctx.lineWidth = 1.6;
        ctx.stroke();

        // Subtle graduation marks on right wall
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.24)' : 'rgba(15,23,42,0.18)';
        ctx.lineWidth = 1;
        for (let m = 1; m <= 3; m++) {
          const gy = 170 - (m / 4) * 136;
          ctx.beginPath();
          ctx.moveTo(100, gy);
          ctx.lineTo(108, gy);
          ctx.stroke();
        }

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
    summaryZh: '精密 360° 刻度旋转罗盘，在 WebGL2 光学玻璃十字准星下呈现带惯性阻尼的方位读数（N 024°）。',
    summaryEn: 'Rotating precision degree ring beneath a WebGL2 glass hairline crosshair displaying cardinal heading with inertial damping.',
    tags: ['液态玻璃', '苹果风', 'WebGL2'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '北向强调色', labelEn: 'North Accent', type: 'color', defaultValue: '#ff3b30' },
      { key: 'refract', labelZh: '折射强度', labelEn: 'Refraction', type: 'range', defaultValue: 0.048, min: 0.015, max: 0.08, step: 0.005 },
      { key: 'dispersion', labelZh: '色散强度', labelEn: 'Dispersion', type: 'range', defaultValue: 0.008, min: 0.002, max: 0.02, step: 0.001 },
    ],
    designNotes: {
      intentZh: '以 iOS 系统指南针为基准，用物理凸面光学准星与 12 点钟刻度放大镜增强方向读数层次。',
      intentEn: 'Modeled after the iOS Compass with a central convex optical reticle and a 12-o-clock lubber-line magnifier.',
      useCasesZh: ['导航与户外仪表盘', '空间方向传感可视化', '旋转角度精密拨盘'],
      useCasesEn: ['Navigation and outdoor telemetry', 'Spatial orientation visualizers', 'Rotary angle selectors'],
      engineeringZh: ['支持横向或圆周拖拽驱动惯性旋转', '360° 环形刻度与 8 方位动态换算', '双 WebGL2 透镜：中心十字晶球 + 顶部刻度放大胶囊'],
      engineeringEn: ['Horizontal or circular drag with damped rotational inertia', '360-degree tick ring and 8-point cardinal readout', 'Dual WebGL2 lenses: central reticle orb + lubber magnifier'],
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

      const headingSpring = new FORMA.Spring(24, { stiffness: 120, damping: 18 });
      let dims = surface.resize();
      let dragging = false;
      let lastX = 0;

      const cardinals = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];

      canvas.addEventListener('pointerdown', (e) => {
        dragging = true;
        lastX = e.clientX;
        canvas.classList.add('dragging');
        canvas.setPointerCapture(e.pointerId);
        idle.markInput();
      });
      canvas.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        idle.markInput();
        const dx = e.clientX - lastX;
        lastX = e.clientX;
        headingSpring.set(headingSpring.target - dx * 0.72);
      });
      function endDrag() {
        dragging = false;
        canvas.classList.remove('dragging');
      }
      canvas.addEventListener('pointerup', endDrag);
      canvas.addEventListener('pointercancel', endDrag);

      const ro = new ResizeObserver(() => { dims = surface.resize(); });
      ro.observe(canvas);

      FORMA.createLoop(({ dt, elapsed }) => {
        const w = dims.width, h = dims.height;
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#ff3b30');

        if (idle.idle) {
          headingSpring.set(24 + Math.sin(elapsed * 0.48) * 68 + Math.cos(elapsed * 0.22) * 32);
        }

        const rawDeg = headingSpring.step(dt);
        const normDeg = ((rawDeg % 360) + 360) % 360;
        const dispDeg = Math.round(normDeg) % 360;
        const card = cardinals[Math.round(normDeg / 45) % 8];

        const cx = w * 0.5;
        const cy = h * 0.53;
        const ringR = Math.min(w, h) * 0.37;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050609' : '#f1f4f9';
          ctx.fillRect(0, 0, bw, bh);

          // Outer bezel disc
          ctx.fillStyle = dark ? '#10121a' : '#ffffff';
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.09)';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(cx, cy, ringR + 22, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          // Rotating 360 degree compass rose
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate((-normDeg * Math.PI) / 180);

          for (let d = 0; d < 360; d += 5) {
            const rad = ((d - 90) * Math.PI) / 180;
            const isMajor = d % 30 === 0;
            const isNorth = d === 0;
            const rOut = ringR + 8;
            const rIn = ringR - (isMajor ? 9 : 3);

            ctx.strokeStyle = isNorth
              ? accent
              : (isMajor
                ? (dark ? 'rgba(255,255,255,0.78)' : 'rgba(17,17,17,0.78)')
                : (dark ? 'rgba(255,255,255,0.22)' : 'rgba(17,17,17,0.22)'));
            ctx.lineWidth = isNorth ? 2.6 : (isMajor ? 1.6 : 1);
            ctx.beginPath();
            ctx.moveTo(Math.cos(rad) * rIn, Math.sin(rad) * rIn);
            ctx.lineTo(Math.cos(rad) * rOut, Math.sin(rad) * rOut);
            ctx.stroke();

            if (isMajor) {
              const txtR = ringR - 22;
              const tx = Math.cos(rad) * txtR;
              const ty = Math.sin(rad) * txtR;
              ctx.save();
              ctx.translate(tx, ty);
              ctx.rotate((normDeg * Math.PI) / 180);
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              const isCard = d % 90 === 0;
              const label = d === 0 ? 'N' : (d === 90 ? 'E' : (d === 180 ? 'S' : (d === 270 ? 'W' : String(d))));
              ctx.fillStyle = isNorth
                ? accent
                : (isCard ? (dark ? '#ffffff' : '#111111') : (dark ? 'rgba(255,255,255,0.48)' : 'rgba(17,17,17,0.48)'));
              ctx.font = (isCard ? '700 13px' : '600 9.5px') + ' "SF Mono", ui-monospace, monospace';
              ctx.fillText(label, 0, 0);
              ctx.restore();
            }
          }

          // North crimson pointer triangle on dial
          ctx.fillStyle = accent;
          ctx.beginPath();
          ctx.moveTo(0, -(ringR + 15));
          ctx.lineTo(-5, -(ringR + 8));
          ctx.lineTo(5, -(ringR + 8));
          ctx.closePath();
          ctx.fill();
          ctx.restore();

          // Fixed top lubber line
          ctx.strokeStyle = accent;
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(cx, cy - ringR - 24);
          ctx.lineTo(cx, cy - ringR - 4);
          ctx.stroke();

          // Center optical crosshair
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.22)' : 'rgba(15,23,42,0.16)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(cx - 22, cy); ctx.lineTo(cx + 22, cy);
          ctx.moveTo(cx, cy - 22); ctx.lineTo(cx, cy + 22);
          ctx.stroke();

          // Crisp center readout
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = dark ? '#ffffff' : '#111111';
          ctx.font = '700 22px "SF Mono", ui-monospace, monospace';
          ctx.fillText(card + ' ' + String(dispDeg).padStart(3, '0') + '°', cx, cy - 4);

          ctx.fillStyle = dark ? 'rgba(255,255,255,0.46)' : 'rgba(17,17,17,0.48)';
          ctx.font = '600 9px "SF Mono", ui-monospace, monospace';
          ctx.fillText("37°20'N · 122°00'W", cx, cy + 17);
        });

        surface.render([
          { x: cx, y: cy, r: ringR * 0.44, circle: true },
          { x: cx, y: cy - ringR + 2, w: 46, h: 28, r: 14 },
        ], {
          time: elapsed,
          dark,
          smoothK: 0.015,
          refract: Number(FORMA.params.refract ?? 0.048),
          dispersion: Number(FORMA.params.dispersion ?? 0.008),
          tintAlpha: dark ? 0.1 : 0.12,
          accent,
        });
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
    summaryZh: '悬浮于矢量街区地图之上的紧凑导航液态玻璃胶囊，集成转向矢量、实时距离/预计到达与进度流光。',
    summaryEn: 'Compact floating navigation glass pill with crisp turn arrow, live distance and ETA ticker, and route progress shimmer.',
    tags: ['液态玻璃', '苹果风', 'WebGL2'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '路线导航色', labelEn: 'Route Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'refract', labelZh: '折射强度', labelEn: 'Refraction', type: 'range', defaultValue: 0.052, min: 0.015, max: 0.08, step: 0.005 },
      { key: 'dispersion', labelZh: '色散强度', labelEn: 'Dispersion', type: 'range', defaultValue: 0.01, min: 0.002, max: 0.02, step: 0.001 },
    ],
    designNotes: {
      intentZh: '以 Apple Maps 实时导航悬浮胶囊为原型，让流动的城市道路与蓝色导航轨迹在玻璃边缘发生真实折射。',
      intentEn: 'Models the floating Apple Maps navigation pill, refracting live scrolling vector roads and route geometry through its beveled edges.',
      useCasesZh: ['地图实时导航悬浮栏', '灵动岛与锁屏行程 Live Activity', '车载 CarPlay 路线条'],
      useCasesEn: ['Live navigation floating headers', 'Live Activity transit pills', 'CarPlay turn-by-turn banners'],
      engineeringZh: ['程序化滚动矢量地图街区、公园与发光导航路线', '点击胶囊切换下一转向指令并伴随按压弹性反馈', 'WebGL2 悬浮药丸胶囊折射底部动态地图'],
      engineeringEn: ['Procedural scrolling vector map grid, parks, and glowing route', 'Click-to-cycle maneuver steps with spring press response', 'WebGL2 floating pill refracting the live map beneath'],
    },
    html: `<canvas class="gl-canvas" id="gl"></canvas>`,
    css: `
      .gl-canvas {
        width: 100%;
        height: 100%;
        display: block;
        cursor: pointer;
        touch-action: none;
      }
    `,
    js: `
      const canvas = document.getElementById('gl');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(stage, 2600);

      const offsetX = new FORMA.Spring(0, { stiffness: 180, damping: 20 });
      const offsetY = new FORMA.Spring(0, { stiffness: 180, damping: 20 });
      const pillScale = new FORMA.Spring(1, { stiffness: 320, damping: 22 });

      let dims = surface.resize();
      let stepIdx = 0;

      const maneuvers = [
        { dir: 'right', street: 'Apple Park Way', eta: '12 min', arrive: '14:28', baseDist: 380 },
        { dir: 'left', street: 'N Tantau Ave', eta: '9 min', arrive: '14:25', baseDist: 240 },
        { dir: 'straight', street: 'Homestead Rd', eta: '4 min', arrive: '14:20', baseDist: 620 },
      ];

      canvas.addEventListener('pointermove', (e) => {
        const rect = canvas.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / dims.width - 0.5;
        const ny = (e.clientY - rect.top) / dims.height - 0.5;
        offsetX.set(nx * 26);
        offsetY.set(ny * 18);
      });
      canvas.addEventListener('pointerleave', () => {
        offsetX.set(0);
        offsetY.set(0);
      });
      canvas.addEventListener('pointerdown', () => {
        idle.markInput();
        pillScale.set(0.96);
        stepIdx = (stepIdx + 1) % maneuvers.length;
      });
      canvas.addEventListener('pointerup', () => {
        pillScale.set(1);
      });

      const ro = new ResizeObserver(() => { dims = surface.resize(); });
      ro.observe(canvas);

      function drawTurnArrow(ctx, x, y, dir, color) {
        ctx.save();
        ctx.translate(x, y);
        ctx.strokeStyle = color;
        ctx.fillStyle = color;
        ctx.lineWidth = 3.2;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        if (dir === 'right') {
          ctx.moveTo(-5, 11);
          ctx.lineTo(-5, -2);
          ctx.quadraticCurveTo(-5, -7, 0, -7);
          ctx.lineTo(8, -7);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(12, -7);
          ctx.lineTo(5, -12);
          ctx.lineTo(5, -2);
          ctx.closePath();
          ctx.fill();
        } else if (dir === 'left') {
          ctx.moveTo(5, 11);
          ctx.lineTo(5, -2);
          ctx.quadraticCurveTo(5, -7, 0, -7);
          ctx.lineTo(-8, -7);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(-12, -7);
          ctx.lineTo(-5, -12);
          ctx.lineTo(-5, -2);
          ctx.closePath();
          ctx.fill();
        } else {
          ctx.moveTo(0, 11);
          ctx.lineTo(0, -8);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(0, -13);
          ctx.lineTo(-5.5, -5);
          ctx.lineTo(5.5, -5);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      }

      FORMA.createLoop(({ dt, elapsed }) => {
        const w = dims.width, h = dims.height;
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#007aff');

        const safeElapsed = Math.max(0, elapsed);
        if (idle.idle) {
          offsetX.set(Math.sin(safeElapsed * 0.65) * 14);
          offsetY.set(Math.cos(safeElapsed * 0.9) * 8);
          stepIdx = Math.floor(safeElapsed / 4.2) % maneuvers.length;
        }

        const ox = offsetX.step(dt);
        const oy = offsetY.step(dt);
        const ps = pillScale.step(dt);

        const m = maneuvers[stepIdx];
        const prog = (safeElapsed * 0.16) % 1;
        const liveDist = Math.max(40, Math.round(m.baseDist * (1 - prog * 0.72)));

        const pillW = Math.min(358, w * 0.84) * ps;
        const pillH = 88 * ps;
        const pillX = w * 0.5 + ox;
        const pillY = h * 0.5 + oy;
        const scrollY = (safeElapsed * 32) % 64;

        surface.bakeBackground((ctx, bw, bh) => {
          // Stylized Apple Maps vector base
          ctx.fillStyle = dark ? '#0b0f17' : '#edf2f7';
          ctx.fillRect(0, 0, bw, bh);

          // Parkland blocks
          ctx.fillStyle = dark ? '#11261e' : '#d6f0de';
          for (let py = -64 + scrollY; py < bh + 64; py += 128) {
            ctx.beginPath();
            ctx.roundRect(bw * 0.08, py, bw * 0.24, 54, 12);
            ctx.roundRect(bw * 0.68, py + 48, bw * 0.25, 58, 12);
            ctx.fill();
          }

          // Street grid
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.08)' : '#ffffff';
          ctx.lineWidth = 7;
          for (let sy = -64 + scrollY; sy < bh + 64; sy += 64) {
            ctx.beginPath();
            ctx.moveTo(0, sy);
            ctx.lineTo(bw, sy - 14);
            ctx.stroke();
          }
          for (let sx = 44; sx < bw; sx += 92) {
            ctx.beginPath();
            ctx.moveTo(sx, 0);
            ctx.lineTo(sx + 18, bh);
            ctx.stroke();
          }

          // Luminous primary navigation route polyline
          ctx.save();
          ctx.strokeStyle = accent + '44';
          ctx.lineWidth = 22;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.beginPath();
          ctx.moveTo(bw * 0.34, bh + 20);
          ctx.lineTo(bw * 0.44, bh * 0.56);
          ctx.lineTo(bw * 0.58, bh * 0.36);
          ctx.lineTo(bw * 0.72, -20);
          ctx.stroke();

          ctx.strokeStyle = accent;
          ctx.lineWidth = 9;
          ctx.stroke();
          ctx.restore();

          // Live navigation telemetry inside glass pill bounds
          const left = pillX - pillW / 2;
          const top = pillY - pillH / 2;

          // Turn badge circle
          ctx.fillStyle = accent;
          ctx.beginPath();
          ctx.arc(left + 40, pillY, 22, 0, Math.PI * 2);
          ctx.fill();
          drawTurnArrow(ctx, left + 40, pillY, m.dir, '#ffffff');

          // Distance + Street name
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = dark ? '#ffffff' : '#111111';
          ctx.font = '700 22px "SF Mono", ui-monospace, monospace';
          ctx.fillText(liveDist + ' m', left + 74, pillY - 12);

          ctx.fillStyle = dark ? 'rgba(255,255,255,0.68)' : 'rgba(17,17,17,0.66)';
          ctx.font = '600 12.5px -apple-system, BlinkMacSystemFont, sans-serif';
          ctx.fillText(m.street, left + 74, pillY + 12);

          // Right ETA column
          ctx.textAlign = 'right';
          ctx.fillStyle = '#34c759';
          ctx.font = '700 16px -apple-system, BlinkMacSystemFont, sans-serif';
          ctx.fillText(m.eta, left + pillW - 22, pillY - 10);

          ctx.fillStyle = dark ? 'rgba(255,255,255,0.52)' : 'rgba(17,17,17,0.5)';
          ctx.font = '600 11px "SF Mono", ui-monospace, monospace';
          ctx.fillText('ETA ' + m.arrive, left + pillW - 22, pillY + 11);

          // Bottom route progress shimmer inside pill
          const barX = left + 74;
          const barW = pillW - 96;
          const barY = top + pillH - 13;
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.14)' : 'rgba(15,23,42,0.12)';
          ctx.beginPath();
          ctx.roundRect(barX, barY, barW, 4, 2);
          ctx.fill();

          const shGrad = ctx.createLinearGradient(barX, 0, barX + barW, 0);
          shGrad.addColorStop(0, accent);
          shGrad.addColorStop(FORMA.clamp(prog, 0.05, 0.95), '#5ac8fa');
          shGrad.addColorStop(1, accent);
          ctx.fillStyle = shGrad;
          ctx.beginPath();
          ctx.roundRect(barX, barY, Math.max(16, barW * (0.25 + prog * 0.72)), 4, 2);
          ctx.fill();
        });

        surface.render([
          { x: pillX, y: pillY, w: pillW, h: pillH, r: pillH * 0.5 },
        ], {
          time: elapsed,
          dark,
          smoothK: 0.02,
          refract: Number(FORMA.params.refract ?? 0.052),
          dispersion: Number(FORMA.params.dispersion ?? 0.01),
          tintAlpha: dark ? 0.2 : 0.24,
          accent,
        });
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
    summaryZh: '平滑样条逐时温度曲线图表，由可滑动的 WebGL2 凸面玻璃放大珠实时追踪并放大时刻与温度读数。',
    summaryEn: 'Smooth spline hourly temperature graph scrubbed by a sliding WebGL2 convex glass magnifier bead showing hour and temperature.',
    tags: ['液态玻璃', '苹果风', 'WebGL2', '光学放大镜'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '曲线高光色', labelEn: 'Curve Accent', type: 'color', defaultValue: '#ff9500' },
      { key: 'refract', labelZh: '放大镜折射', labelEn: 'Magnification', type: 'range', defaultValue: 0.058, min: 0.02, max: 0.085, step: 0.005 },
      { key: 'dispersion', labelZh: '色散强度', labelEn: 'Dispersion', type: 'range', defaultValue: 0.011, min: 0.002, max: 0.02, step: 0.001 },
    ],
    designNotes: {
      intentZh: '结合 Apple Weather 逐时温度趋势线与凸面光学放大珠，让数据探针既精准又具物理镜头质感。',
      intentEn: 'Pairs an Apple Weather hourly temperature spline with a sliding convex glass loupe that physically magnifies the active datum.',
      useCasesZh: ['天气逐时预报组件', '金融与健康折线图放大探针', '交互式时间轴图表'],
      useCasesEn: ['Hourly weather forecast widgets', 'Interactive line-chart magnifier probes', 'Timeline telemetry cards'],
      engineeringZh: ['Catmull-Rom 连续样条插值求任意横坐标温度', 'WebGL2 球形玻璃珠自动贴合曲线轨迹滑动', '支持悬停、拖拽与昼夜自动巡航'],
      engineeringEn: ['Continuous Catmull-Rom spline sampling at any cursor X', 'WebGL2 circular loupe locked onto the spline path', 'Seamless hover/drag scrubbing with idle cruise'],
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

      const scrubSpring = new FORMA.Spring(0.42, { stiffness: 200, damping: 24 });
      let dims = surface.resize();
      let dragging = false;

      // Hourly temperatures 09:00 -> 21:00
      const temps = [17.2, 19.0, 21.5, 23.8, 25.1, 24.6, 22.8, 20.1, 18.2];
      const hours = ['09:00', '10:30', '12:00', '13:30', '15:00', '16:30', '18:00', '19:30', '21:00'];

      function sampleSpline(t) {
        const scaled = FORMA.clamp(t, 0, 1) * (temps.length - 1);
        const i = Math.min(temps.length - 2, Math.floor(scaled));
        const f = scaled - i;
        const p0 = temps[Math.max(0, i - 1)];
        const p1 = temps[i];
        const p2 = temps[i + 1];
        const p3 = temps[Math.min(temps.length - 1, i + 2)];
        const f2 = f * f, f3 = f2 * f;
        return 0.5 * (
          2 * p1 +
          (-p0 + p2) * f +
          (2 * p0 - 5 * p1 + 4 * p2 - p3) * f2 +
          (-p0 + 3 * p1 - 3 * p2 + p3) * f3
        );
      }

      function getChart(w, h) {
        const cw = Math.min(430, w * 0.9);
        const ch = Math.min(246, h * 0.84);
        const cx = (w - cw) / 2;
        const cy = (h - ch) / 2;
        const px = cx + 24;
        const pw = cw - 48;
        const pyTop = cy + 78;
        const pyBot = cy + ch - 42;
        return { cw, ch, cx, cy, px, pw, pyTop, pyBot };
      }

      function tempToY(temp, ch) {
        const norm = (temp - 15) / 12;
        return FORMA.lerp(ch.pyBot, ch.pyTop, FORMA.clamp(norm, 0, 1));
      }

      function setFromClientX(clientX) {
        const rect = canvas.getBoundingClientRect();
        const c = getChart(dims.width, dims.height);
        const norm = FORMA.clamp((clientX - rect.left - c.px) / c.pw, 0.02, 0.98);
        scrubSpring.set(norm);
      }

      canvas.addEventListener('pointerdown', (e) => {
        dragging = true;
        canvas.setPointerCapture(e.pointerId);
        idle.markInput();
        setFromClientX(e.clientX);
      });
      canvas.addEventListener('pointermove', (e) => {
        if (dragging || e.pointerType === 'mouse') {
          idle.markInput();
          setFromClientX(e.clientX);
        }
      });
      canvas.addEventListener('pointerup', () => { dragging = false; });

      const ro = new ResizeObserver(() => { dims = surface.resize(); });
      ro.observe(canvas);

      FORMA.createLoop(({ dt, elapsed }) => {
        const w = dims.width, h = dims.height;
        const c = getChart(w, h);
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#ff9500');

        if (idle.idle) {
          scrubSpring.set(0.5 + Math.sin(elapsed * 0.62) * 0.41);
        }

        const t = FORMA.clamp(scrubSpring.step(dt), 0.02, 0.98);
        const activeTemp = sampleSpline(t);
        const activeX = c.px + t * c.pw;
        const activeY = tempToY(activeTemp, c);

        const totalMin = Math.round((9 + t * 12) * 60);
        const hh = String(Math.floor(totalMin / 60)).padStart(2, '0');
        const mm = String(Math.floor((totalMin % 60) / 15) * 15).padStart(2, '0');
        const cond = t < 0.25 ? 'Clear Morning' : (t < 0.68 ? 'Sunny Peak' : 'Evening Breeze');

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#05070e' : '#edf2fa';
          ctx.fillRect(0, 0, bw, bh);

          // Card shell
          ctx.fillStyle = dark ? 'rgba(18, 22, 34, 0.88)' : 'rgba(255, 255, 255, 0.9)';
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.08)';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.roundRect(c.cx, c.cy, c.cw, c.ch, 26);
          ctx.fill();
          ctx.stroke();

          // Top telemetry header
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.52)' : 'rgba(17,17,17,0.48)';
          ctx.font = '700 10px -apple-system, BlinkMacSystemFont, sans-serif';
          ctx.fillText('HOURLY FORECAST  ·  ' + cond.toUpperCase(), c.px, c.cy + 24);

          ctx.fillStyle = dark ? '#ffffff' : '#111111';
          ctx.font = '700 28px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
          ctx.fillText(activeTemp.toFixed(1) + '°C', c.px, c.cy + 52);

          ctx.textAlign = 'right';
          ctx.fillStyle = accent;
          ctx.font = '700 13px "SF Mono", ui-monospace, monospace';
          ctx.fillText(hh + ':' + mm, c.px + c.pw, c.cy + 52);

          // Vertical dashed hour guides
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.07)' : 'rgba(15,23,42,0.07)';
          ctx.lineWidth = 1;
          for (let i = 0; i < 5; i++) {
            const gx = c.px + (i / 4) * c.pw;
            ctx.beginPath();
            ctx.moveTo(gx, c.pyTop - 4);
            ctx.lineTo(gx, c.pyBot);
            ctx.stroke();

            ctx.fillStyle = dark ? 'rgba(255,255,255,0.42)' : 'rgba(17,17,17,0.42)';
            ctx.font = '600 9.5px "SF Mono", ui-monospace, monospace';
            ctx.textAlign = 'center';
            ctx.fillText(hours[i * 2], gx, c.pyBot + 18);
          }

          // Spline fill area
          const steps = 64;
          ctx.beginPath();
          ctx.moveTo(c.px, c.pyBot);
          for (let s = 0; s <= steps; s++) {
            const u = s / steps;
            ctx.lineTo(c.px + u * c.pw, tempToY(sampleSpline(u), c));
          }
          ctx.lineTo(c.px + c.pw, c.pyBot);
          ctx.closePath();
          const areaGrad = ctx.createLinearGradient(0, c.pyTop, 0, c.pyBot);
          areaGrad.addColorStop(0, accent + (dark ? '48' : '38'));
          areaGrad.addColorStop(1, accent + '00');
          ctx.fillStyle = areaGrad;
          ctx.fill();

          // Spline stroke
          const lineGrad = ctx.createLinearGradient(c.px, 0, c.px + c.pw, 0);
          lineGrad.addColorStop(0, '#38bdf8');
          lineGrad.addColorStop(0.5, accent);
          lineGrad.addColorStop(1, '#818cf8');
          ctx.strokeStyle = lineGrad;
          ctx.lineWidth = 3.2;
          ctx.lineCap = 'round';
          ctx.beginPath();
          for (let s = 0; s <= steps; s++) {
            const u = s / steps;
            const sx = c.px + u * c.pw;
            const sy = tempToY(sampleSpline(u), c);
            if (s === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
          }
          ctx.stroke();

          // Active vertical hairline
          ctx.save();
          ctx.setLineDash([3, 3]);
          ctx.strokeStyle = accent + '99';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(activeX, c.pyTop - 6);
          ctx.lineTo(activeX, c.pyBot);
          ctx.stroke();
          ctx.restore();

          // Crisp data dot & temp label under loupe
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(activeX, activeY, 5.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = accent;
          ctx.lineWidth = 2.5;
          ctx.stroke();
        });

        surface.render([
          { x: activeX, y: activeY, r: 34, circle: true },
        ], {
          time: elapsed,
          dark,
          smoothK: 0.02,
          refract: Number(FORMA.params.refract ?? 0.058),
          dispersion: Number(FORMA.params.dispersion ?? 0.011),
          tintAlpha: 0.09,
          accent,
        });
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
    summaryZh: '活动（绯红）、锻炼（青柠）与站立（天青）三层发光同心圆环，支持弹簧扫掠动画与悬停聚焦单环。',
    summaryEn: 'Nested Move (crimson), Exercise (lime), and Stand (cyan) luminous rings animating with spring sweep and hover ring focus.',
    tags: ['液态玻璃', '苹果风'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    usesWebGL: false,
    params: [
      { key: 'accent', labelZh: '活动环色', labelEn: 'Move Ring Color', type: 'color', defaultValue: '#ff2d55' },
      { key: 'moveGoal', labelZh: '活动达成率', labelEn: 'Move Progress', type: 'range', defaultValue: 92, min: 30, max: 120, step: 2, unit: '%' },
      { key: 'glow', labelZh: '霓虹辉光', labelEn: 'Ring Glow', type: 'range', defaultValue: 0.75, min: 0.1, max: 1.0, step: 0.05 },
    ],
    designNotes: {
      intentZh: '以苹果健身标志性三色圆环为核心，引入玻璃卡片景深与交互式单环聚焦高亮。',
      intentEn: 'Celebrates Apple Fitness Activity rings with frosted glass elevation and interactive per-ring focus highlights.',
      useCasesZh: ['健康与健身仪表盘', 'KPI 多目标达成率卡片', 'Apple Watch 联动状态组件'],
      useCasesEn: ['Health and fitness dashboards', 'Multi-goal KPI progress cards', 'Wearable companion widgets'],
      engineeringZh: ['SVG 三层同心渐变圆环与动态端点投影', '悬停任意指标行或圆环触发阻尼缩放聚焦', '点击触发弹簧重扫与训练加成脉冲'],
      engineeringEn: ['Layered SVG gradient rings with crisp round caps', 'Hovering any ring or metric smoothly focuses it via springs', 'Click-to-boost spring sweep interaction'],
    },
    html: `
      <div class="act-card" id="actCard">
        <div class="rings-box">
          <svg class="rings-svg" viewBox="0 0 190 190" id="ringsSvg">
            <defs>
              <linearGradient id="gMove" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="var(--accent)" />
                <stop offset="100%" stop-color="#ff5e8a" />
              </linearGradient>
              <linearGradient id="gEx" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#a8ff00" />
                <stop offset="100%" stop-color="#30d158" />
              </linearGradient>
              <linearGradient id="gStand" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#00e5ff" />
                <stop offset="100%" stop-color="#0a84ff" />
              </linearGradient>
            </defs>
            <g transform="rotate(-90 95 95)">
              <circle class="r-bg" cx="95" cy="95" r="76" stroke="var(--accent)" />
              <circle class="r-bg" cx="95" cy="95" r="56" stroke="#30d158" />
              <circle class="r-bg" cx="95" cy="95" r="36" stroke="#00d4ff" />

              <circle class="r-fg" id="rMove" data-r="0" cx="95" cy="95" r="76" stroke="url(#gMove)" />
              <circle class="r-fg" id="rEx" data-r="1" cx="95" cy="95" r="56" stroke="url(#gEx)" />
              <circle class="r-fg" id="rStand" data-r="2" cx="95" cy="95" r="36" stroke="url(#gStand)" />
            </g>
          </svg>
        </div>

        <div class="act-metrics">
          <div class="m-row" data-r="0">
            <span class="m-lbl" style="color: var(--accent)">MOVE</span>
            <strong class="m-val mono" id="vMove">552<small>/600 KCAL</small></strong>
          </div>
          <div class="m-row" data-r="1">
            <span class="m-lbl" style="color: #9ef01a">EXERCISE</span>
            <strong class="m-val mono" id="vEx">34<small>/30 MIN</small></strong>
          </div>
          <div class="m-row" data-r="2">
            <span class="m-lbl" style="color: #38bdf8">STAND</span>
            <strong class="m-val mono" id="vStand">11<small>/12 HRS</small></strong>
          </div>
          <button class="boost-btn" id="boostBtn">Replay Sweep</button>
        </div>
      </div>
    `,
    css: `
      .act-card {
        width: min(432px, 92vw);
        padding: 16px 18px;
        border-radius: 28px;
        background: var(--glass-bg);
        backdrop-filter: blur(26px) saturate(180%);
        -webkit-backdrop-filter: blur(26px) saturate(180%);
        border: 1px solid var(--glass-border);
        box-shadow: 0 22px 48px rgba(0,0,0,0.14), inset 0 1px 0 rgba(255,255,255,0.65);
        display: grid;
        grid-template-columns: 184px 1fr;
        gap: 16px;
        align-items: center;
      }
      [data-theme="dark"] .act-card {
        box-shadow: 0 26px 56px rgba(0,0,0,0.58), inset 0 1px 0 rgba(255,255,255,0.15);
      }
      .rings-box {
        width: 184px;
        height: 184px;
      }
      .rings-svg {
        width: 100%;
        height: 100%;
        overflow: visible;
      }
      .r-bg {
        fill: none;
        stroke-width: 15;
        opacity: 0.16;
      }
      .r-fg {
        fill: none;
        stroke-width: 15;
        stroke-linecap: round;
        cursor: pointer;
        transition: opacity 200ms ease, stroke-width 200ms ease;
      }
      .act-metrics {
        display: flex;
        flex-direction: column;
        gap: 9px;
      }
      .m-row {
        padding: 7px 10px;
        border-radius: 13px;
        background: var(--card-surface);
        border: 1px solid var(--line);
        display: flex;
        flex-direction: column;
        gap: 1px;
        cursor: pointer;
        transition: transform 180ms ease, border-color 180ms ease, opacity 200ms ease;
      }
      .m-row.focused {
        transform: translateX(4px);
        border-color: var(--line-strong);
      }
      .m-row.dim { opacity: 0.48; }
      .m-lbl {
        font-size: 9.5px;
        font-weight: 800;
        letter-spacing: 0.08em;
      }
      .m-val {
        font-size: 16px;
        font-weight: 700;
        color: var(--ink);
      }
      .m-val small {
        font-size: 10px;
        font-weight: 600;
        color: var(--ink-3);
        margin-left: 2px;
      }
      .boost-btn {
        border: 1px solid var(--line);
        background: var(--card-surface);
        color: var(--ink);
        border-radius: 11px;
        padding: 7px 10px;
        font-size: 11px;
        font-weight: 600;
        cursor: pointer;
        transition: transform 120ms ease;
      }
      .boost-btn:active { transform: scale(0.96); }
    `,
    js: `
      const rMove = document.getElementById('rMove');
      const rEx = document.getElementById('rEx');
      const rStand = document.getElementById('rStand');
      const vMove = document.getElementById('vMove');
      const vEx = document.getElementById('vEx');
      const vStand = document.getElementById('vStand');
      const boostBtn = document.getElementById('boostBtn');
      const rows = Array.from(stage.querySelectorAll('.m-row'));
      const ringEls = [rMove, rEx, rStand];
      const idle = FORMA.createIdleController(stage, 2800);

      const radii = [76, 56, 36];
      const circs = radii.map((r) => 2 * Math.PI * r);
      ringEls.forEach((el, i) => {
        el.style.strokeDasharray = circs[i].toFixed(2);
      });

      const spMove = new FORMA.Spring(0, { stiffness: 120, damping: 16 });
      const spEx = new FORMA.Spring(0, { stiffness: 110, damping: 16 });
      const spStand = new FORMA.Spring(0, { stiffness: 100, damping: 16 });

      let focused = -1;

      function setTargets() {
        const moveP = Number(FORMA.params.moveGoal ?? 92) / 100;
        spMove.set(moveP);
        spEx.set(1.08);
        spStand.set(0.92);
      }

      function replaySweep() {
        spMove.snap(0.04);
        spEx.snap(0.04);
        spStand.snap(0.04);
        setTargets();
      }

      function applyFocus(idx) {
        focused = idx;
        rows.forEach((r, i) => {
          r.classList.toggle('focused', idx === i);
          r.classList.toggle('dim', idx !== -1 && idx !== i);
        });
        ringEls.forEach((el, i) => {
          el.style.opacity = (idx === -1 || idx === i) ? '1' : '0.28';
          el.style.strokeWidth = (idx === i) ? '17.5' : '15';
        });
      }

      rows.forEach((r, i) => {
        r.addEventListener('pointerenter', () => { idle.markInput(); applyFocus(i); });
        r.addEventListener('pointerleave', () => { applyFocus(-1); });
        r.addEventListener('click', () => { idle.markInput(); replaySweep(); });
      });
      ringEls.forEach((el, i) => {
        el.addEventListener('pointerenter', () => { idle.markInput(); applyFocus(i); });
        el.addEventListener('pointerleave', () => { applyFocus(-1); });
      });
      boostBtn.addEventListener('click', () => { idle.markInput(); replaySweep(); });

      FORMA.onUpdate(setTargets);
      replaySweep();

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          const slot = Math.floor(Math.max(0, elapsed) / 2.2) % 4;
          applyFocus(slot === 3 ? -1 : slot);
          const breathe = Math.sin(elapsed * 1.4) * 0.03;
          spMove.set(Number(FORMA.params.moveGoal ?? 92) / 100 + breathe);
        }

        const p0 = FORMA.clamp(spMove.step(dt), 0.01, 1.35);
        const p1 = FORMA.clamp(spEx.step(dt), 0.01, 1.35);
        const p2 = FORMA.clamp(spStand.step(dt), 0.01, 1.35);

        const glowVal = Number(FORMA.params.glow ?? 0.75);
        const vals = [p0, p1, p2];
        const glowCols = [String(FORMA.params.accent || '#ff2d55'), '#30d158', '#00d4ff'];
        for (let i = 0; i < 3; i++) {
          const clamped = Math.min(vals[i], 0.995);
          ringEls[i].style.strokeDashoffset = (circs[i] * (1 - clamped)).toFixed(2);
          ringEls[i].style.filter = 'drop-shadow(0 0 ' + (glowVal * 10).toFixed(1) + 'px ' + glowCols[i] + ')';
        }

        vMove.innerHTML = Math.round(p0 * 600) + '<small>/600 KCAL</small>';
        vEx.innerHTML = Math.round(p1 * 30) + '<small>/30 MIN</small>';
        vStand.innerHTML = Math.round(p2 * 12) + '<small>/12 HRS</small>';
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
    summaryZh: '旋转半透明青蓝莲花曼陀罗，随吸气优雅盛开、随呼气轻柔收拢，附带呼吸节律引导与按住互动。',
    summaryEn: 'Rotating translucent teal-sapphire petal mandala expanding on inhale and contracting on exhale with breathing cadence cue.',
    tags: ['液态玻璃', '苹果风'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    usesWebGL: false,
    params: [
      { key: 'accent', labelZh: '莲花青蓝色', labelEn: 'Lotus Accent', type: 'color', defaultValue: '#2dd4bf' },
      { key: 'cadenceSec', labelZh: '呼吸周期', labelEn: 'Cycle Length', type: 'range', defaultValue: 7.0, min: 4.0, max: 10.0, step: 0.5, unit: 's' },
      { key: 'petals', labelZh: '花瓣数量', labelEn: 'Petal Count', type: 'range', defaultValue: 8, min: 6, max: 10, step: 1 },
    ],
    designNotes: {
      intentZh: '重现 watchOS 正念呼吸的静谧莲花绽放节奏，使用多层叠加透明花瓣与余弦缓动引导专注。',
      intentEn: 'Recreates the tranquil watchOS Mindfulness lotus bloom using overlapping translucent petals and sinusoidal breath pacing.',
      useCasesZh: ['冥想与正念呼吸引导', '减压健康组件', '舒缓等待态与加载呼吸动效'],
      useCasesEn: ['Meditation and breathwork guides', 'Stress-relief wellness widgets', 'Calm ambient loading states'],
      engineeringZh: ['可配置 6–10 瓣对称花瓣动态径向平移与 90° 缓转', '支持按住舞台手动深吸气，松手平滑呼气', '实时吸气/屏息/呼气状态胶囊'],
      engineeringEn: ['Configurable 6–10 symmetric petals with radial bloom and rotation', 'Press-and-hold interactive deep inhale with spring exhale', 'Live Inhale / Hold / Exhale cadence indicator'],
    },
    html: `
      <div class="lotus-card" id="lotusCard">
        <div class="lotus-stage" id="lotusStage">
          <div class="lotus-aura"></div>
          <div class="lotus-rotor" id="lotusRotor"></div>
        </div>
        <div class="lotus-cue">
          <span class="cue-phase" id="cuePhase">Inhale Slowly</span>
          <span class="cue-sub mono" id="cueSub">Hold anywhere to guide breath</span>
        </div>
      </div>
    `,
    css: `
      .lotus-card {
        width: min(350px, 88vw);
        height: min(276px, 86vh);
        border-radius: 30px;
        background: var(--glass-bg);
        backdrop-filter: blur(24px) saturate(170%);
        -webkit-backdrop-filter: blur(24px) saturate(170%);
        border: 1px solid var(--glass-border);
        box-shadow: 0 22px 48px rgba(0,0,0,0.14), inset 0 1px 0 rgba(255,255,255,0.62);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 14px;
        cursor: pointer;
        touch-action: none;
      }
      [data-theme="dark"] .lotus-card {
        box-shadow: 0 26px 56px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.14);
      }
      .lotus-stage {
        position: relative;
        width: 174px;
        height: 174px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .lotus-aura {
        position: absolute;
        inset: 14px;
        border-radius: 50%;
        background: radial-gradient(circle, color-mix(in srgb, var(--accent) 36%, transparent) 0%, transparent 72%);
        filter: blur(12px);
      }
      .lotus-rotor {
        position: relative;
        width: 100%;
        height: 100%;
        will-change: transform;
      }
      .petal {
        position: absolute;
        left: 50%;
        top: 50%;
        width: 72px;
        height: 72px;
        margin: -36px 0 0 -36px;
        border-radius: 50%;
        background: radial-gradient(circle at 35% 30%, color-mix(in srgb, var(--accent) 82%, #ffffff), color-mix(in srgb, var(--accent) 55%, #0284c7));
        opacity: 0.44;
        border: 1px solid rgba(255,255,255,0.28);
        will-change: transform;
      }
      [data-theme="dark"] .petal {
        mix-blend-mode: screen;
        opacity: 0.56;
      }
      .lotus-cue {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 3px;
      }
      .cue-phase {
        font-size: 14px;
        font-weight: 600;
        color: var(--ink);
        letter-spacing: 0.01em;
      }
      .cue-sub {
        font-size: 10px;
        color: var(--ink-3);
      }
    `,
    js: `
      const lotusCard = document.getElementById('lotusCard');
      const lotusRotor = document.getElementById('lotusRotor');
      const cuePhase = document.getElementById('cuePhase');
      const cueSub = document.getElementById('cueSub');

      const expandSpring = new FORMA.Spring(0.5, { stiffness: 70, damping: 14 });
      let holding = false;
      let petalEls = [];

      function buildPetals() {
        const count = Math.round(Number(FORMA.params.petals ?? 8));
        lotusRotor.innerHTML = '';
        petalEls = [];
        for (let i = 0; i < count; i++) {
          const p = document.createElement('div');
          p.className = 'petal';
          lotusRotor.appendChild(p);
          petalEls.push(p);
        }
      }
      buildPetals();

      FORMA.onUpdate(() => {
        if (petalEls.length !== Math.round(Number(FORMA.params.petals ?? 8))) {
          buildPetals();
        }
      });

      lotusCard.addEventListener('pointerdown', (e) => {
        holding = true;
        lotusCard.setPointerCapture(e.pointerId);
      });
      function releaseHold() { holding = false; }
      lotusCard.addEventListener('pointerup', releaseHold);
      lotusCard.addEventListener('pointercancel', releaseHold);

      FORMA.createLoop(({ dt, elapsed }) => {
        const cycle = Number(FORMA.params.cadenceSec ?? 7.0);
        const phase = (elapsed % cycle) / cycle;

        let targetExpand;
        if (holding) {
          targetExpand = 1.0;
          cuePhase.textContent = 'Deep Inhale';
          cueSub.textContent = 'Release to exhale gently';
        } else {
          // Smooth inhale (0..0.44), gentle hold (0.44..0.56), exhale (0.56..1.0)
          if (phase < 0.44) {
            const t = phase / 0.44;
            targetExpand = 0.5 - 0.5 * Math.cos(t * Math.PI);
            cuePhase.textContent = 'Inhale Slowly';
          } else if (phase < 0.56) {
            targetExpand = 1.0;
            cuePhase.textContent = 'Hold Gently';
          } else {
            const t = (phase - 0.56) / 0.44;
            targetExpand = 0.5 + 0.5 * Math.cos(t * Math.PI);
            cuePhase.textContent = 'Exhale Softly';
          }
          cueSub.textContent = cycle.toFixed(1) + 's cadence · Hold to guide';
        }

        expandSpring.set(targetExpand);
        const eVal = FORMA.clamp(expandSpring.step(dt), 0, 1.05);

        const rotDeg = eVal * 90 + elapsed * 7;
        lotusRotor.style.transform = 'rotate(' + rotDeg.toFixed(2) + 'deg)';

        const count = petalEls.length;
        const radius = 8 + eVal * 34;
        const scale = 0.46 + eVal * 0.56;
        for (let i = 0; i < count; i++) {
          const ang = (i / count) * 360;
          petalEls[i].style.transform =
            'rotate(' + ang.toFixed(1) + 'deg) translateY(' + (-radius).toFixed(2) + 'px) scale(' + scale.toFixed(3) + ')';
        }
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
    summaryZh: '球形 WebGL2 光学聚焦晶球计时器，内部流光液体随专注倒计时平滑下降，点击切换启停或拖拽调节时长。',
    summaryEn: 'Spherical WebGL2 optical glass focus timer whose internal shimmering fluid drains smoothly with click start/pause toggle.',
    tags: ['液态玻璃', '苹果风', 'WebGL2', '光学晶球'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '晶球液色', labelEn: 'Fluid Accent', type: 'color', defaultValue: '#ff453a' },
      { key: 'refract', labelZh: '晶球折射', labelEn: 'Orb Refraction', type: 'range', defaultValue: 0.058, min: 0.02, max: 0.085, step: 0.005 },
      { key: 'dispersion', labelZh: '光学色散', labelEn: 'Dispersion', type: 'range', defaultValue: 0.011, min: 0.002, max: 0.02, step: 0.001 },
    ],
    designNotes: {
      intentZh: '将传统番茄钟转化为一枚可触控的球形物理玻璃液球，让时间流逝具象化为平静的流体液位。',
      intentEn: 'Transforms a Pomodoro timer into a tactile spherical crystal orb where focus time flows as luminous fluid.',
      useCasesZh: ['深度专注番茄钟应用', '冥想与运动倒计时器', '桌面悬浮计时小组件'],
      useCasesEn: ['Deep-work Pomodoro timers', 'Interval and meditation countdowns', 'Floating desktop focus widgets'],
      engineeringZh: ['球形裁剪双层液面波浪与上升微气泡', '点击切换 Running/Paused 弹性脉冲，纵向拖拽直调分钟数', '大口径 WebGL2 圆形 SDF 光学晶球包裹实时折射'],
      engineeringEn: ['Circular-clipped dual fluid waves with rising micro-bubbles', 'Click toggles running state; vertical drag scrubs minutes', 'Large spherical WebGL2 SDF crystal lens refracting the fluid'],
    },
    html: `<canvas class="gl-canvas" id="gl"></canvas>`,
    css: `
      .gl-canvas {
        width: 100%;
        height: 100%;
        display: block;
        cursor: pointer;
        touch-action: none;
      }
    `,
    js: `
      const canvas = document.getElementById('gl');
      const surface = new FORMA.LiquidGlassSurface(canvas);

      const totalSec = 25 * 60;
      let remainSec = 19 * 60 + 42;
      let running = true;
      let dragging = false;
      let dragStartY = 0;
      let dragMoved = false;

      const fillSpring = new FORMA.Spring(remainSec / totalSec, { stiffness: 160, damping: 20 });
      const orbScale = new FORMA.Spring(1, { stiffness: 300, damping: 20 });
      let dims = surface.resize();

      canvas.addEventListener('pointerdown', (e) => {
        dragging = true;
        dragStartY = e.clientY;
        dragMoved = false;
        orbScale.set(0.95);
        canvas.setPointerCapture(e.pointerId);
      });
      canvas.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const dy = e.clientY - dragStartY;
        if (Math.abs(dy) > 6) dragMoved = true;
        if (dragMoved) {
          dragStartY = e.clientY;
          remainSec = FORMA.clamp(remainSec - dy * 8, 60, totalSec);
          fillSpring.set(remainSec / totalSec);
        }
      });
      canvas.addEventListener('pointerup', () => {
        if (dragging && !dragMoved) {
          running = !running;
          orbScale.impulse(1.1);
        }
        dragging = false;
        orbScale.set(1);
      });
      canvas.addEventListener('pointercancel', () => {
        dragging = false;
        orbScale.set(1);
      });

      const ro = new ResizeObserver(() => { dims = surface.resize(); });
      ro.observe(canvas);

      FORMA.createLoop(({ dt, elapsed }) => {
        const w = dims.width, h = dims.height;
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#ff453a');

        if (running && !dragging) {
          // Accelerated gentle visual drain in showcase while counting real seconds
          remainSec -= dt * 12;
          if (remainSec < 120) remainSec = totalSec;
          fillSpring.set(remainSec / totalSec);
        }

        const fill = FORMA.clamp(fillSpring.step(dt), 0.05, 1);
        const sc = orbScale.step(dt);

        const cx = w * 0.5;
        const cy = h * 0.47;
        const orbR = Math.min(w * 0.25, h * 0.34, 92) * sc;

        const mm = String(Math.floor(remainSec / 60)).padStart(2, '0');
        const ss = String(Math.floor(remainSec % 60)).padStart(2, '0');

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#05060a' : '#f1f3f8';
          ctx.fillRect(0, 0, bw, bh);

          // Warm focus aura behind orb
          const aura = ctx.createRadialGradient(cx, cy, orbR * 0.2, cx, cy, orbR * 1.9);
          aura.addColorStop(0, accent + (dark ? '48' : '30'));
          aura.addColorStop(1, accent + '00');
          ctx.fillStyle = aura;
          ctx.fillRect(0, 0, bw, bh);

          // Exterior precision minute ticks
          const tickR = orbR + 14;
          for (let i = 0; i < 60; i++) {
            const a = ((i / 60) * Math.PI * 2) - Math.PI / 2;
            const active = (i / 60) <= fill;
            const isMajor = i % 5 === 0;
            ctx.strokeStyle = active
              ? accent
              : (dark ? 'rgba(255,255,255,0.14)' : 'rgba(15,23,42,0.12)');
            ctx.lineWidth = isMajor ? 2 : 1;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * tickR, cy + Math.sin(a) * tickR);
            ctx.lineTo(cx + Math.cos(a) * (tickR + (isMajor ? 7 : 3.5)), cy + Math.sin(a) * (tickR + (isMajor ? 7 : 3.5)));
            ctx.stroke();
          }

          // Interior orb fluid clipped to sphere
          ctx.save();
          ctx.beginPath();
          ctx.arc(cx, cy, orbR, 0, Math.PI * 2);
          ctx.fillStyle = dark ? 'rgba(20,22,30,0.9)' : 'rgba(255,255,255,0.85)';
          ctx.fill();
          ctx.clip();

          const fluidTop = cy + orbR - fill * (orbR * 2);
          const waveSpeed = running ? 3.2 : 0.9;
          const waveAmp = running ? 6.5 : 2.4;

          // Back shimmering fluid wave
          ctx.beginPath();
          ctx.moveTo(cx - orbR - 4, cy + orbR + 4);
          for (let x = cx - orbR; x <= cx + orbR; x += 4) {
            const wy = fluidTop - 4 + Math.sin(x * 0.045 - elapsed * waveSpeed * 0.8) * waveAmp;
            ctx.lineTo(x, wy);
          }
          ctx.lineTo(cx + orbR + 4, cy + orbR + 4);
          ctx.closePath();
          ctx.fillStyle = accent + '78';
          ctx.fill();

          // Front fluid wave
          ctx.beginPath();
          ctx.moveTo(cx - orbR - 4, cy + orbR + 4);
          for (let x = cx - orbR; x <= cx + orbR; x += 4) {
            const wy = fluidTop + Math.sin(x * 0.052 + elapsed * waveSpeed) * waveAmp + Math.cos(x * 0.09 - elapsed * 2) * 2.2;
            ctx.lineTo(x, wy);
          }
          ctx.lineTo(cx + orbR + 4, cy + orbR + 4);
          ctx.closePath();
          const fg = ctx.createLinearGradient(cx, fluidTop - 10, cx, cy + orbR);
          fg.addColorStop(0, accent + 'ee');
          fg.addColorStop(1, accent);
          ctx.fillStyle = fg;
          ctx.fill();

          // Subtle floating caustic sparkles inside fluid
          ctx.fillStyle = 'rgba(255,255,255,0.45)';
          for (let i = 0; i < 8; i++) {
            const bx = cx + Math.sin(elapsed * 0.8 + i * 1.9) * (orbR * 0.56);
            const by = cy + orbR - (((elapsed * 16 + i * 28) % (orbR * 1.7)));
            if (by > fluidTop + 8) {
              ctx.beginPath();
              ctx.arc(bx, by, 1.8 + (i % 2), 0, Math.PI * 2);
              ctx.fill();
            }
          }
          ctx.restore();

          // Crisp countdown typography
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = '#ffffff';
          ctx.shadowColor = 'rgba(0,0,0,0.45)';
          ctx.shadowBlur = 10;
          ctx.font = '700 34px "SF Mono", ui-monospace, monospace';
          ctx.fillText(mm + ':' + ss, cx, cy - 2);
          ctx.shadowBlur = 0;

          ctx.fillStyle = 'rgba(255,255,255,0.82)';
          ctx.font = '700 9.5px -apple-system, BlinkMacSystemFont, sans-serif';
          ctx.fillText(running ? 'DEEP FOCUS' : 'PAUSED', cx, cy + 24);

          // Bottom status pill
          const pillW = 176;
          const pillY = bh - 26;
          ctx.fillStyle = dark ? 'rgba(24,26,34,0.84)' : 'rgba(255,255,255,0.88)';
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.08)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.roundRect(cx - pillW / 2, pillY - 12, pillW, 24, 12);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = running ? '#30d158' : '#ff9f0a';
          ctx.beginPath();
          ctx.arc(cx - pillW / 2 + 16, pillY, 3.5, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = dark ? 'rgba(255,255,255,0.72)' : 'rgba(17,17,17,0.7)';
          ctx.font = '600 10px -apple-system, sans-serif';
          ctx.fillText(running ? 'Tap to Pause · Drag to Set' : 'Tap to Resume Focus', cx + 6, pillY + 0.5);
        });

        surface.render([
          { x: cx, y: cy, r: orbR, circle: true },
        ], {
          time: elapsed,
          dark,
          smoothK: 0.02,
          refract: Number(FORMA.params.refract ?? 0.058),
          dispersion: Number(FORMA.params.dispersion ?? 0.011),
          tintAlpha: 0.08,
          accent,
        });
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
    summaryZh: '24 小时环形睡眠计划表盘，配备独立可拖拽的就寝（月亮）与唤醒（太阳）双玻璃手柄及实时睡眠时长。',
    summaryEn: '24-hour circular sleep track with independent draggable bedtime (moon) and wake-up (sun) glass handles and live duration readout.',
    tags: ['液态玻璃', '苹果风', '双柄滑块'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    usesWebGL: false,
    params: [
      { key: 'accent', labelZh: '睡眠弧强调色', labelEn: 'Sleep Arc Accent', type: 'color', defaultValue: '#5e5ce6' },
      { key: 'goalHours', labelZh: '目标时长', labelEn: 'Sleep Goal', type: 'range', defaultValue: 8, min: 6, max: 9.5, step: 0.5, unit: 'h' },
      { key: 'snapMinutes', labelZh: '步进刻度', labelEn: 'Snap Step', type: 'range', defaultValue: 15, min: 5, max: 30, step: 5, unit: 'm' },
    ],
    designNotes: {
      intentZh: '复刻 iOS 健康 App 标志性 24 小时睡眠双柄圆环，解决跨午夜时间区间的优雅可视化与触控调节。',
      intentEn: 'Rebuilds the iconic iOS Health 24-hour dual-handle sleep ring for intuitive cross-midnight scheduling.',
      useCasesZh: ['健康睡眠计划设置', '循环日程时间区间选择器', '勿扰模式定时控件'],
      useCasesEn: ['Health sleep schedule pickers', '24-hour recurring range sliders', 'Focus / Do Not Disturb timers'],
      engineeringZh: ['支持跨 0 点环绕计算的 24 小时极坐标弧线', '独立就寝/唤醒双玻璃手柄与分钟磁吸步进', '自动判断睡眠目标达成状态并切换语义提示'],
      engineeringEn: ['Wrap-around 24-hour polar arc math across midnight', 'Independent bedtime and wake-up handles with minute snapping', 'Live goal compliance badge comparing actual vs target hours'],
    },
    html: `
      <div class="sleep-card">
        <div class="dial-wrap" id="dialWrap">
          <svg class="dial-svg" viewBox="0 0 220 220">
            <defs>
              <linearGradient id="sleepGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="var(--accent)" />
                <stop offset="100%" stop-color="#ff9f0a" />
              </linearGradient>
            </defs>
            <circle cx="110" cy="110" r="84" class="s-track" />
            <g id="tickGroup"></g>
            <path id="sleepArc" class="s-arc" d="" />
            <text x="110" y="45" class="clk-lbl">12AM</text>
            <text x="174" y="113" class="clk-lbl">6AM</text>
            <text x="110" y="180" class="clk-lbl">12PM</text>
            <text x="46" y="113" class="clk-lbl">6PM</text>
          </svg>
          <div class="dial-center">
            <strong class="dur-val mono" id="durVal">7h 45m</strong>
            <span class="dur-sub" id="durSub">Goal Met</span>
          </div>
          <button class="s-handle bed" id="bedHandle" aria-label="Bedtime">
            <svg viewBox="0 0 20 20"><path d="M13.8 12.6A5.6 5.6 0 0 1 7.4 6.2a5.8 5.8 0 1 0 6.4 6.4Z" fill="currentColor"/></svg>
          </button>
          <button class="s-handle wake" id="wakeHandle" aria-label="Wake up">
            <svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="3.4" fill="currentColor"/><path d="M10 3v2M10 15v2M3 10h2M15 10h2M5.1 5.1l1.4 1.4M13.5 13.5l1.4 1.4M14.9 5.1l-1.4 1.4M6.5 13.5l-1.4 1.4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
          </button>
        </div>

        <div class="sleep-side">
          <div class="time-pill">
            <span class="tp-lbl">BEDTIME</span>
            <strong class="tp-val mono" id="bedRead">23:15</strong>
          </div>
          <div class="time-pill">
            <span class="tp-lbl">WAKE UP</span>
            <strong class="tp-val mono" id="wakeRead">07:00</strong>
          </div>
          <div class="goal-pill" id="goalPill">Target 8h 00m</div>
        </div>
      </div>
    `,
    css: `
      .sleep-card {
        width: min(444px, 92vw);
        padding: 14px 18px;
        border-radius: 28px;
        background: var(--glass-bg);
        backdrop-filter: blur(26px) saturate(180%);
        -webkit-backdrop-filter: blur(26px) saturate(180%);
        border: 1px solid var(--glass-border);
        box-shadow: 0 22px 48px rgba(0,0,0,0.14), inset 0 1px 0 rgba(255,255,255,0.62);
        display: grid;
        grid-template-columns: 214px 1fr;
        gap: 14px;
        align-items: center;
      }
      [data-theme="dark"] .sleep-card {
        box-shadow: 0 26px 56px rgba(0,0,0,0.58), inset 0 1px 0 rgba(255,255,255,0.15);
      }
      .dial-wrap {
        position: relative;
        width: 214px;
        height: 214px;
        touch-action: none;
      }
      .dial-svg {
        width: 100%;
        height: 100%;
        display: block;
      }
      .s-track {
        fill: none;
        stroke: var(--line);
        stroke-width: 22;
      }
      .s-arc {
        fill: none;
        stroke: url(#sleepGrad);
        stroke-width: 22;
        stroke-linecap: round;
        filter: drop-shadow(0 0 10px color-mix(in srgb, var(--accent) 45%, transparent));
      }
      .clk-lbl {
        font-size: 8.5px;
        font-weight: 700;
        fill: var(--ink-3);
        text-anchor: middle;
        font-family: "SF Mono", ui-monospace, monospace;
      }
      .dial-center {
        position: absolute;
        inset: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        pointer-events: none;
      }
      .dur-val {
        font-size: 20px;
        font-weight: 700;
        color: var(--ink);
      }
      .dur-sub {
        font-size: 10px;
        font-weight: 600;
        color: var(--apple-green);
        margin-top: 2px;
      }
      .dur-sub.warn { color: var(--apple-amber); }
      .s-handle {
        position: absolute;
        width: 28px;
        height: 28px;
        margin: -14px 0 0 -14px;
        border-radius: 50%;
        border: 1.5px solid rgba(255,255,255,0.88);
        background: rgba(255,255,255,0.86);
        backdrop-filter: blur(10px);
        color: #111111;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 4px;
        box-shadow: 0 4px 14px rgba(0,0,0,0.28);
        cursor: grab;
      }
      .s-handle:active { cursor: grabbing; transform: scale(1.12); }
      .s-handle.bed { color: var(--accent); }
      .s-handle.wake { color: #f59e0b; }
      .s-handle svg { width: 16px; height: 16px; }
      .sleep-side {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .time-pill {
        padding: 10px 13px;
        border-radius: 16px;
        background: var(--card-surface);
        border: 1px solid var(--line);
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      .tp-lbl {
        font-size: 9px;
        font-weight: 700;
        letter-spacing: 0.08em;
        color: var(--ink-3);
      }
      .tp-val {
        font-size: 21px;
        font-weight: 700;
        color: var(--ink);
      }
      .goal-pill {
        text-align: center;
        font-size: 10.5px;
        font-weight: 600;
        color: var(--ink-2);
        padding: 6px 10px;
        border-radius: 99px;
        background: var(--card-surface);
        border: 1px solid var(--line);
      }
    `,
    js: `
      const dialWrap = document.getElementById('dialWrap');
      const tickGroup = document.getElementById('tickGroup');
      const sleepArc = document.getElementById('sleepArc');
      const bedHandle = document.getElementById('bedHandle');
      const wakeHandle = document.getElementById('wakeHandle');
      const durVal = document.getElementById('durVal');
      const durSub = document.getElementById('durSub');
      const bedRead = document.getElementById('bedRead');
      const wakeRead = document.getElementById('wakeRead');
      const goalPill = document.getElementById('goalPill');
      const idle = FORMA.createIdleController(stage, 2800);

      // Build 48 half-hour ticks
      for (let i = 0; i < 48; i++) {
        const a = (i / 48) * Math.PI * 2 - Math.PI / 2;
        const r1 = i % 2 === 0 ? 64 : 67;
        const r2 = 71;
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('x1', (110 + Math.cos(a) * r1).toFixed(1));
        line.setAttribute('y1', (110 + Math.sin(a) * r1).toFixed(1));
        line.setAttribute('x2', (110 + Math.cos(a) * r2).toFixed(1));
        line.setAttribute('y2', (110 + Math.sin(a) * r2).toFixed(1));
        line.setAttribute('stroke', 'currentColor');
        line.setAttribute('stroke-opacity', i % 2 === 0 ? '0.26' : '0.12');
        line.setAttribute('stroke-width', i % 2 === 0 ? '1.4' : '1');
        tickGroup.appendChild(line);
      }

      // Hours in [0, 24)
      let bedHr = 23.25; // 23:15
      let wakeHr = 7.0;  // 07:00
      const bedSp = new FORMA.Spring(bedHr, { stiffness: 200, damping: 24 });
      const wakeSp = new FORMA.Spring(wakeHr, { stiffness: 200, damping: 24 });
      let dragWhich = null;

      function formatHr(hr) {
        const norm = ((hr % 24) + 24) % 24;
        const totalM = Math.round(norm * 60) % (24 * 60);
        const h = Math.floor(totalM / 60);
        const m = totalM % 60;
        return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
      }

      function hrToPoint(hr, r) {
        const a = (hr / 24) * Math.PI * 2 - Math.PI / 2;
        return { x: 110 + Math.cos(a) * r, y: 110 + Math.sin(a) * r };
      }

      function bindDrag(el, which) {
        el.addEventListener('pointerdown', (e) => {
          e.stopPropagation();
          dragWhich = which;
          el.setPointerCapture(e.pointerId);
          idle.markInput();
        });
      }
      bindDrag(bedHandle, 'bed');
      bindDrag(wakeHandle, 'wake');

      window.addEventListener('pointermove', (e) => {
        if (!dragWhich) return;
        idle.markInput();
        const rect = dialWrap.getBoundingClientRect();
        const dx = e.clientX - (rect.left + rect.width / 2);
        const dy = e.clientY - (rect.top + rect.height / 2);
        let a = Math.atan2(dy, dx) + Math.PI / 2;
        if (a < 0) a += Math.PI * 2;
        const stepH = Number(FORMA.params.snapMinutes ?? 15) / 60;
        const rawH = (a / (Math.PI * 2)) * 24;
        const snapped = Math.round(rawH / stepH) * stepH;

        if (dragWhich === 'bed') {
          // Shortest angular delta to avoid jump across 0/24
          let delta = snapped - (((bedSp.target % 24) + 24) % 24);
          if (delta > 12) delta -= 24;
          if (delta < -12) delta += 24;
          bedSp.set(bedSp.target + delta);
        } else {
          let delta = snapped - (((wakeSp.target % 24) + 24) % 24);
          if (delta > 12) delta -= 24;
          if (delta < -12) delta += 24;
          wakeSp.set(wakeSp.target + delta);
        }
      });
      window.addEventListener('pointerup', () => { dragWhich = null; });

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          bedSp.set(23.0 + Math.sin(elapsed * 0.52) * 0.9);
          wakeSp.set(7.1 + Math.cos(elapsed * 0.44) * 0.85);
        }

        const bh = bedSp.step(dt);
        const wh = wakeSp.step(dt);
        const bNorm = ((bh % 24) + 24) % 24;
        const wNorm = ((wh % 24) + 24) % 24;

        let durH = wNorm - bNorm;
        if (durH <= 0) durH += 24;

        const pStart = hrToPoint(bNorm, 84);
        const pEnd = hrToPoint(wNorm, 84);
        const largeArc = durH > 12 ? 1 : 0;
        sleepArc.setAttribute(
          'd',
          'M ' + pStart.x.toFixed(1) + ' ' + pStart.y.toFixed(1) +
          ' A 84 84 0 ' + largeArc + ' 1 ' + pEnd.x.toFixed(1) + ' ' + pEnd.y.toFixed(1)
        );

        bedHandle.style.left = (pStart.x / 2.2) + '%';
        bedHandle.style.top = (pStart.y / 2.2) + '%';
        wakeHandle.style.left = (pEnd.x / 2.2) + '%';
        wakeHandle.style.top = (pEnd.y / 2.2) + '%';

        const durM = Math.round(durH * 60);
        const dh = Math.floor(durM / 60);
        const dm = durM % 60;
        durVal.textContent = dh + 'h ' + String(dm).padStart(2, '0') + 'm';

        const goal = Number(FORMA.params.goalHours ?? 8);
        const gh = Math.floor(goal);
        const gm = Math.round((goal - gh) * 60);
        goalPill.textContent = 'Target ' + gh + 'h ' + String(gm).padStart(2, '0') + 'm';

        const met = durH >= goal - 0.05;
        durSub.textContent = met ? 'Sleep Goal Met' : 'Under Goal';
        durSub.classList.toggle('warn', !met);

        bedRead.textContent = formatHr(bNorm);
        wakeRead.textContent = formatHr(wNorm);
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
    summaryZh: '透视圆柱体 3D 时间滚轮选择器，与随所选时刻无缝流转的昼夜日月天弧实时联动。',
    summaryEn: 'Perspective cylindrical time picker synchronized with an animated sun and moon celestial horizon arc.',
    tags: ['液态玻璃', '苹果风'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    usesWebGL: false,
    params: [
      { key: 'accent', labelZh: '选择窗高亮', labelEn: 'Lens Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'use24h', labelZh: '24 小时制', labelEn: '24-Hour Clock', type: 'toggle', defaultValue: true },
      { key: 'perspective', labelZh: '圆柱透视度', labelEn: '3D Perspective', type: 'range', defaultValue: 340, min: 200, max: 520, step: 20, unit: 'px' },
    ],
    designNotes: {
      intentZh: '将 iOS 标志性的 3D 圆柱滚轮时间选择器与动态天体地平弧合二为一，赋予时间设定真实的昼夜沉浸感。',
      intentEn: 'Pairs the iconic iOS 3D cylindrical picker drum with a live celestial horizon arc so every hour feels grounded in daylight or night.',
      useCasesZh: ['闹钟与日程时间选择器', '跨时区会议时间预览', '智能照明昼夜节律设定'],
      useCasesEn: ['Alarm and calendar time pickers', 'World-clock meeting planners', 'Circadian smart-lighting schedulers'],
      engineeringZh: ['基于 rotateX + translateZ 的 3D 圆柱滚轮光学投影', '支持拖拽与滚轮惯性滑动并自动磁吸整点', '黎明/正午/黄昏/深夜四段平滑天空色温插值'],
      engineeringEn: ['3D cylindrical drum projection via rotateX and translateZ', 'Pointer drag and wheel scrolling with spring row detents', '4-stage Dawn / Noon / Sunset / Midnight sky gradient sync'],
    },
    html: `
      <div class="tw-card">
        <div class="sky-arc-box" id="skyBox">
          <svg class="sky-svg" viewBox="0 0 210 156">
            <path d="M 18 122 A 87 87 0 0 1 192 122" class="arc-track" />
            <line x1="12" y1="122" x2="198" y2="122" class="arc-horizon" />
            <g id="celestialOrb">
              <circle cx="105" cy="40" r="14" class="orb-glow" id="orbGlow" />
              <circle cx="105" cy="40" r="8.5" class="orb-core" id="orbCore" />
            </g>
          </svg>
          <div class="sky-meta">
            <span class="sky-phase" id="skyPhase">Golden Dusk</span>
            <strong class="sky-time mono" id="skyTime">18:30</strong>
          </div>
        </div>

        <div class="wheel-box" id="wheelBox">
          <div class="wheel-lens"></div>
          <div class="drum" id="hourDrum"></div>
          <span class="wheel-colon mono">:</span>
          <div class="drum" id="minDrum"></div>
        </div>
      </div>
    `,
    css: `
      .tw-card {
        width: min(454px, 92vw);
        padding: 15px;
        border-radius: 28px;
        background: var(--glass-bg);
        backdrop-filter: blur(26px) saturate(180%);
        -webkit-backdrop-filter: blur(26px) saturate(180%);
        border: 1px solid var(--glass-border);
        box-shadow: 0 22px 48px rgba(0,0,0,0.14), inset 0 1px 0 rgba(255,255,255,0.62);
        display: grid;
        grid-template-columns: 1.1fr 0.9fr;
        gap: 14px;
        align-items: stretch;
      }
      [data-theme="dark"] .tw-card {
        box-shadow: 0 26px 56px rgba(0,0,0,0.58), inset 0 1px 0 rgba(255,255,255,0.14);
      }
      .sky-arc-box {
        position: relative;
        height: 196px;
        border-radius: 20px;
        overflow: hidden;
        border: 1px solid rgba(255,255,255,0.2);
        display: flex;
        flex-direction: column;
        justify-content: flex-end;
      }
      .sky-svg {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
      }
      .arc-track {
        fill: none;
        stroke: rgba(255,255,255,0.34);
        stroke-width: 1.6;
        stroke-dasharray: 4 4;
      }
      .arc-horizon {
        stroke: rgba(255,255,255,0.28);
        stroke-width: 1.2;
      }
      .orb-glow {
        fill: #fde68a;
        opacity: 0.35;
      }
      .orb-core {
        fill: #fffbeb;
      }
      .sky-meta {
        position: relative;
        z-index: 2;
        padding: 12px 14px;
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        color: #ffffff;
        background: linear-gradient(180deg, transparent, rgba(0,0,0,0.38));
      }
      .sky-phase {
        font-size: 11px;
        font-weight: 600;
        opacity: 0.9;
      }
      .sky-time {
        font-size: 18px;
        font-weight: 700;
      }
      .wheel-box {
        position: relative;
        height: 196px;
        border-radius: 20px;
        background: var(--card-surface);
        border: 1px solid var(--line);
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        overflow: hidden;
        touch-action: none;
      }
      .wheel-lens {
        position: absolute;
        left: 10px;
        right: 10px;
        top: 50%;
        height: 38px;
        margin-top: -19px;
        border-radius: 12px;
        background: color-mix(in srgb, var(--accent) 16%, var(--glass-bg));
        border: 1px solid color-mix(in srgb, var(--accent) 44%, var(--glass-border));
        box-shadow: inset 0 1px 0 rgba(255,255,255,0.45);
        pointer-events: none;
      }
      .drum {
        position: relative;
        width: 64px;
        height: 100%;
        transform-style: preserve-3d;
        cursor: ns-resize;
      }
      .drum-item {
        position: absolute;
        left: 0;
        right: 0;
        top: 50%;
        height: 32px;
        margin-top: -16px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-family: "SF Mono", ui-monospace, monospace;
        font-size: 20px;
        font-weight: 700;
        color: var(--ink);
        backface-visibility: hidden;
        pointer-events: none;
      }
      .wheel-colon {
        font-size: 20px;
        font-weight: 700;
        color: var(--ink-2);
        z-index: 2;
      }
    `,
    js: `
      const skyBox = document.getElementById('skyBox');
      const skyPhase = document.getElementById('skyPhase');
      const skyTime = document.getElementById('skyTime');
      const orbGlow = document.getElementById('orbGlow');
      const orbCore = document.getElementById('orbCore');
      const wheelBox = document.getElementById('wheelBox');
      const hourDrum = document.getElementById('hourDrum');
      const minDrum = document.getElementById('minDrum');
      const idle = FORMA.createIdleController(stage, 2800);

      const hSpring = new FORMA.Spring(17, { stiffness: 170, damping: 22 });
      const mSpring = new FORMA.Spring(6, { stiffness: 170, damping: 22 }); // 0..11 => *5 min

      // Build visible 7-slot cylindrical items per drum
      function createSlots(container) {
        const slots = [];
        for (let i = -3; i <= 3; i++) {
          const el = document.createElement('div');
          el.className = 'drum-item';
          container.appendChild(el);
          slots.push({ offset: i, el });
        }
        return slots;
      }
      const hSlots = createSlots(hourDrum);
      const mSlots = createSlots(minDrum);

      function bindDrum(el, spring, mod) {
        let down = false, lastY = 0;
        el.addEventListener('pointerdown', (e) => {
          down = true;
          lastY = e.clientY;
          el.setPointerCapture(e.pointerId);
          idle.markInput();
        });
        el.addEventListener('pointermove', (e) => {
          if (!down) return;
          idle.markInput();
          const dy = e.clientY - lastY;
          lastY = e.clientY;
          spring.set(spring.target - dy * 0.045);
        });
        function end() {
          if (!down) return;
          down = false;
          spring.set(Math.round(spring.target));
        }
        el.addEventListener('pointerup', end);
        el.addEventListener('pointercancel', end);
        el.addEventListener('wheel', (e) => {
          e.preventDefault();
          idle.markInput();
          spring.set(Math.round(spring.target + (e.deltaY > 0 ? 1 : -1)));
        }, { passive: false });
      }
      bindDrum(hourDrum, hSpring, 24);
      bindDrum(minDrum, mSpring, 12);

      function renderDrum(slots, val, mod, isHour) {
        const base = Math.floor(val);
        const frac = val - base;
        const use24 = FORMA.params.use24h !== false;
        const radius = 78;

        for (let i = 0; i < slots.length; i++) {
          const s = slots[i];
          const rel = s.offset - frac;
          const idx = (((base + s.offset) % mod) + mod) % mod;
          const angle = -rel * 28;
          const absRel = Math.abs(rel);
          const opacity = FORMA.clamp(1 - absRel * 0.34, 0.08, 1);

          let txt;
          if (isHour) {
            const hDisp = use24 ? idx : (idx % 12 === 0 ? 12 : idx % 12);
            txt = String(hDisp).padStart(2, '0');
          } else {
            txt = String(idx * 5).padStart(2, '0');
          }
          s.el.textContent = txt;
          s.el.style.opacity = opacity.toFixed(2);
          s.el.style.transform =
            'rotateX(' + angle.toFixed(1) + 'deg) translateZ(' + radius + 'px) scale(' + (1 - absRel * 0.06).toFixed(3) + ')';
        }
      }

      function updateSky(hourFloat) {
        const h = ((hourFloat % 24) + 24) % 24;
        let bg, phase, orbCol, glowCol;
        if (h >= 5 && h < 8.5) {
          bg = 'linear-gradient(180deg, #312e81 0%, #db2777 52%, #fdba74 100%)';
          phase = 'Dawn Horizon';
          orbCol = '#fef08a'; glowCol = '#fb923c';
        } else if (h >= 8.5 && h < 16.5) {
          bg = 'linear-gradient(180deg, #0284c7 0%, #38bdf8 55%, #bae6fd 100%)';
          phase = 'Daylight Peak';
          orbCol = '#fffbeb'; glowCol = '#fde047';
        } else if (h >= 16.5 && h < 20) {
          bg = 'linear-gradient(180deg, #1e1b4b 0%, #c2410c 56%, #fbbf24 100%)';
          phase = 'Golden Dusk';
          orbCol = '#fef08a'; glowCol = '#f97316';
        } else {
          bg = 'linear-gradient(180deg, #020617 0%, #0f172a 55%, #1e293b 100%)';
          phase = 'Midnight Sky';
          orbCol = '#e2e8f0'; glowCol = '#93c5fd';
        }
        skyBox.style.background = bg;
        skyPhase.textContent = phase;
        orbCore.style.fill = orbCol;
        orbGlow.style.fill = glowCol;

        // Map day (6..18) or night (18..6) across the semicircular horizon arc
        const isDay = h >= 6 && h < 18;
        const arcNorm = isDay ? (h - 6) / 12 : (((h - 18 + 24) % 24) / 12);
        const theta = Math.PI - arcNorm * Math.PI;
        const ox = 105 + Math.cos(theta) * 87;
        const oy = 122 - Math.sin(theta) * 87;
        orbCore.setAttribute('cx', ox.toFixed(1));
        orbCore.setAttribute('cy', oy.toFixed(1));
        orbGlow.setAttribute('cx', ox.toFixed(1));
        orbGlow.setAttribute('cy', oy.toFixed(1));
      }

      FORMA.createLoop(({ dt, elapsed }) => {
        wheelBox.style.perspective = Number(FORMA.params.perspective ?? 340) + 'px';

        if (idle.idle) {
          const demoH = (6.5 + elapsed * 0.95) % 24;
          hSpring.set(demoH);
          mSpring.set((elapsed * 1.4) % 12);
        }

        const hv = hSpring.step(dt);
        const mv = mSpring.step(dt);
        renderDrum(hSlots, hv, 24, true);
        renderDrum(mSlots, mv, 12, false);

        const hClean = (((Math.round(hv) % 24) + 24) % 24);
        const mClean = (((Math.round(mv) % 12) + 12) % 12) * 5;
        const use24 = FORMA.params.use24h !== false;
        const hDisp = use24 ? String(hClean).padStart(2, '0') : String(hClean % 12 === 0 ? 12 : hClean % 12);
        const suffix = use24 ? '' : (hClean >= 12 ? ' PM' : ' AM');
        skyTime.textContent = hDisp + ':' + String(mClean).padStart(2, '0') + suffix;
        updateSky(hv + (mClean / 60));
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
    summaryZh: '紧凑月历网格上滑动的 WebGL2 光学玻璃放大镜，实时凸镜放大焦点日期并联动预览当日日程胶囊。',
    summaryEn: 'Compact monthly date grid where a sliding WebGL2 glass lens enlarges the focused date and previews that day’s schedule pill.',
    tags: ['液态玻璃', '苹果风', 'WebGL2', '光学放大镜'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '今日强调色', labelEn: 'Calendar Accent', type: 'color', defaultValue: '#ff3b30' },
      { key: 'refract', labelZh: '透镜放大率', labelEn: 'Lens Refraction', type: 'range', defaultValue: 0.058, min: 0.02, max: 0.085, step: 0.005 },
      { key: 'dispersion', labelZh: '色散强度', labelEn: 'Dispersion', type: 'range', defaultValue: 0.009, min: 0.002, max: 0.02, step: 0.001 },
    ],
    designNotes: {
      intentZh: '用真实物理凸镜替代生硬的日期高亮方块，在微距网格上带来优雅的日期浏览与日程预览体验。',
      intentEn: 'Replaces flat date highlight boxes with a physical convex glass lens gliding across the calendar to preview each day’s agenda.',
      useCasesZh: ['桌面日历小组件', '会议日程快速预览卡', '事件时间表选择器'],
      useCasesEn: ['Desktop calendar widgets', 'Quick agenda preview cards', 'Event schedule pickers'],
      engineeringZh: ['7×5 紧凑月历坐标与事件圆点标注', 'WebGL2 圆形凸镜弹簧吸附至当前悬停/点击日期格', '底部日程胶囊实时切换当日会议与色标'],
      engineeringEn: ['7×5 compact monthly grid with color-coded event dots', 'WebGL2 circular lens spring-locked to the hovered/selected date', 'Dynamic schedule pill updating live with the focused date'],
    },
    html: `<canvas class="gl-canvas" id="gl"></canvas>`,
    css: `
      .gl-canvas {
        width: 100%;
        height: 100%;
        display: block;
        cursor: pointer;
        touch-action: none;
      }
    `,
    js: `
      const canvas = document.getElementById('gl');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(stage, 2500);

      const events = {
        3: { title: 'Optics Spec Review', time: '10:00 AM', col: '#007aff' },
        7: { title: 'Design Systems Sync', time: '02:00 PM', col: '#5856d6' },
        11: { title: 'Liquid Glass Demo', time: '11:30 AM', col: '#34c759' },
        16: { title: 'Flagship Keynote', time: '10:30 AM', col: '#ff3b30' },
        19: { title: 'Motion Physics Audit', time: '03:15 PM', col: '#ff9500' },
        24: { title: 'Winter Studio Release', time: '09:00 AM', col: '#0ea5e9' },
        28: { title: 'Q1 Roadmap Planning', time: '04:00 PM', col: '#af52de' },
      };
      const featuredDays = [16, 11, 19, 7, 24, 3];

      let activeDay = 16;
      const lensX = new FORMA.Spring(0, { stiffness: 220, damping: 24 });
      const lensY = new FORMA.Spring(0, { stiffness: 220, damping: 24 });
      let dims = surface.resize();
      let initSnapped = false;

      // Dec 2026 starts on Tuesday (offset = 2)
      const startOffset = 2;
      const totalDays = 31;

      function getLayout(w, h) {
        const cw = Math.min(416, w * 0.88);
        const ch = Math.min(278, h * 0.88);
        const cx = (w - cw) / 2;
        const cy = (h - ch) / 2;
        const gx = cx + 20;
        const gw = cw - 40;
        const gy = cy + 56;
        const gh = ch - 114;
        const cellW = gw / 7;
        const cellH = gh / 5;
        return { cw, ch, cx, cy, gx, gw, gy, gh, cellW, cellH };
      }

      function dayToCell(day, lay) {
        const idx = startOffset + (day - 1);
        const col = idx % 7;
        const row = Math.floor(idx / 7);
        return {
          x: lay.gx + (col + 0.5) * lay.cellW,
          y: lay.gy + (row + 0.5) * lay.cellH,
        };
      }

      function pickDayFromPointer(clientX, clientY) {
        const rect = canvas.getBoundingClientRect();
        const px = clientX - rect.left;
        const py = clientY - rect.top;
        const lay = getLayout(dims.width, dims.height);
        const col = Math.floor((px - lay.gx) / lay.cellW);
        const row = Math.floor((py - lay.gy) / lay.cellH);
        if (col >= 0 && col < 7 && row >= 0 && row < 5) {
          const d = row * 7 + col - startOffset + 1;
          if (d >= 1 && d <= totalDays) {
            activeDay = d;
          }
        }
      }

      canvas.addEventListener('pointerdown', (e) => {
        idle.markInput();
        pickDayFromPointer(e.clientX, e.clientY);
      });
      canvas.addEventListener('pointermove', (e) => {
        if (e.buttons > 0 || e.pointerType === 'mouse') {
          idle.markInput();
          pickDayFromPointer(e.clientX, e.clientY);
        }
      });

      const ro = new ResizeObserver(() => { dims = surface.resize(); });
      ro.observe(canvas);

      FORMA.createLoop(({ dt, elapsed }) => {
        const w = dims.width, h = dims.height;
        const lay = getLayout(w, h);
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#ff3b30');

        if (idle.idle) {
          activeDay = featuredDays[Math.floor(Math.max(0, elapsed) / 2.2) % featuredDays.length];
        }

        const pos = dayToCell(activeDay, lay);
        if (!initSnapped) {
          lensX.snap(pos.x);
          lensY.snap(pos.y);
          initSnapped = true;
        } else {
          lensX.set(pos.x);
          lensY.set(pos.y);
        }

        const lx = lensX.step(dt);
        const ly = lensY.step(dt);
        const ev = events[activeDay] || { title: 'Open Focus Day', time: 'All Day', col: accent };

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#05060a' : '#eff3f8';
          ctx.fillRect(0, 0, bw, bh);

          // Main card
          ctx.fillStyle = dark ? 'rgba(20, 22, 30, 0.9)' : 'rgba(255, 255, 255, 0.92)';
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.08)';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.roundRect(lay.cx, lay.cy, lay.cw, lay.ch, 26);
          ctx.fill();
          ctx.stroke();

          // Month Header
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = accent;
          ctx.font = '700 13px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
          ctx.fillText('DECEMBER 2026', lay.gx, lay.cy + 22);

          ctx.textAlign = 'right';
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.46)' : 'rgba(17,17,17,0.45)';
          ctx.font = '600 10.5px "SF Mono", ui-monospace, monospace';
          ctx.fillText('DEC ' + String(activeDay).padStart(2, '0'), lay.gx + lay.gw, lay.cy + 22);

          // Weekday header
          const daysHdr = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
          ctx.textAlign = 'center';
          ctx.font = '700 9.5px -apple-system, sans-serif';
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.4)' : 'rgba(17,17,17,0.4)';
          for (let c = 0; c < 7; c++) {
            ctx.fillText(daysHdr[c], lay.gx + (c + 0.5) * lay.cellW, lay.cy + 43);
          }

          // Date cells
          for (let d = 1; d <= totalDays; d++) {
            const p = dayToCell(d, lay);
            const isSel = d === activeDay;
            const isToday = d === 16;

            if (isToday && !isSel) {
              ctx.fillStyle = accent + '26';
              ctx.beginPath();
              ctx.arc(p.x, p.y, 13, 0, Math.PI * 2);
              ctx.fill();
            }
            if (isSel) {
              ctx.fillStyle = ev.col + (dark ? '38' : '24');
              ctx.beginPath();
              ctx.arc(p.x, p.y, 15, 0, Math.PI * 2);
              ctx.fill();
            }

            ctx.fillStyle = isSel
              ? (dark ? '#ffffff' : '#111111')
              : (isToday ? accent : (dark ? 'rgba(255,255,255,0.76)' : 'rgba(17,17,17,0.78)'));
            ctx.font = (isSel ? '800 14.5px' : '600 12px') + ' "SF Mono", ui-monospace, monospace';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(String(d), p.x, p.y - 1);

            if (events[d]) {
              ctx.fillStyle = events[d].col;
              ctx.beginPath();
              ctx.arc(p.x, p.y + 11, 2.3, 0, Math.PI * 2);
              ctx.fill();
            }
          }

          // Bottom schedule preview pill
          const pillY = lay.cy + lay.ch - 46;
          const pillH = 34;
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.06)' : 'rgba(15,23,42,0.045)';
          ctx.beginPath();
          ctx.roundRect(lay.gx, pillY, lay.gw, pillH, 13);
          ctx.fill();

          // Left accent bar
          ctx.fillStyle = ev.col;
          ctx.beginPath();
          ctx.roundRect(lay.gx + 9, pillY + 7, 3.5, pillH - 14, 2);
          ctx.fill();

          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = dark ? '#ffffff' : '#111111';
          ctx.font = '600 12px -apple-system, BlinkMacSystemFont, sans-serif';
          ctx.fillText(ev.title, lay.gx + 20, pillY + pillH / 2 + 0.5);

          ctx.textAlign = 'right';
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.52)' : 'rgba(17,17,17,0.52)';
          ctx.font = '600 10.5px "SF Mono", ui-monospace, monospace';
          ctx.fillText(ev.time, lay.gx + lay.gw - 12, pillY + pillH / 2 + 0.5);
        });

        surface.render([
          { x: lx, y: ly, r: 23, circle: true },
        ], {
          time: elapsed,
          dark,
          smoothK: 0.02,
          refract: Number(FORMA.params.refract ?? 0.058),
          dispersion: Number(FORMA.params.dispersion ?? 0.009),
          tintAlpha: dark ? 0.1 : 0.12,
          accent: ev.col,
        });
      });
    `,
  },
];
