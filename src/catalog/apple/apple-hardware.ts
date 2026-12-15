import type { ComponentItem } from '../../engine/types';

export const APPLE_HARDWARE: ComponentItem[] = [
  // 13. Elastic Over-Pull Volume Capsule
  {
    slug: 'apple-glass-volume-capsule',
    section: 'apple',
    group: 'apple-hardware',
    titleZh: '苹果液态玻璃弹性过拉音量胶囊',
    titleEn: 'Elastic Over-Pull Volume Capsule',
    summaryZh: '纵向磨砂玻璃音量滑块，超出 0% 与 100% 边界时呈现 iOS 对数橡皮筋弹性拉伸，联动三阶扬声器声波弧。',
    summaryEn: 'Vertical frosted glass volume slider with iOS rubber-band stretch beyond 0% and 100% bounds (FORMA.rubberBand) and dynamic speaker wave arcs.',
    tags: ['液态玻璃', '苹果风', 'WebGL2'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '音量填充色', labelEn: 'Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'refract', labelZh: '透镜折射', labelEn: 'Refraction', type: 'range', defaultValue: 0.048, min: 0.02, max: 0.085, step: 0.002 },
      { key: 'elasticity', labelZh: '橡皮筋系数', labelEn: 'Elasticity', type: 'range', defaultValue: 0.55, min: 0.2, max: 0.9, step: 0.05 },
    ],
    designNotes: {
      intentZh: '精准还原 iOS 控制中心音量条拉至顶端或底端时胶囊微伸、横向收窄的物理过拉质感。',
      intentEn: 'Captures the unmistakable iOS Control Center volume capsule rubber-band elongation and volume-preserving pinch.',
      useCasesZh: ['音量与屏幕亮度纵向滑块', '专业音频推子与阻尼比例条'],
      useCasesEn: ['Volume and display brightness sliders', 'Tactile audio faders and damped level controls'],
      engineeringZh: ['FORMA.rubberBand 计算越界对数拉伸', '弹簧松手回弹并同步更新三段声波弧透明度'],
      engineeringEn: ['FORMA.rubberBand computes logarithmic boundary stretch', 'Spring rebound on release coupled to 3-tier speaker arcs'],
    },
    html: '<canvas id="lg-volume" class="lg-canvas"></canvas>',
    css: '.lg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: ns-resize; touch-action: none; }',
    js: `
      const canvas = document.getElementById('lg-volume');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2500);

      let volume = 0.68;
      let dragging = false;
      let startY = 0;
      let startVol = 0.68;
      const volSpring = new FORMA.Spring(0.68, { stiffness: 300, damping: 25 });
      const overSpring = new FORMA.Spring(0, { stiffness: 260, damping: 20 });

      canvas.addEventListener('pointerdown', (e) => {
        canvas.setPointerCapture(e.pointerId);
        idle.markInput();
        dragging = true;
        startY = e.clientY;
        startVol = volume;
      });
      canvas.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const dy = startY - e.clientY;
        const raw = startVol + dy / 170;
        const elast = Number(FORMA.params.elasticity ?? 0.55);
        if (raw > 1) {
          volume = 1;
          overSpring.set(FORMA.rubberBand((raw - 1) * 120, 72, elast));
        } else if (raw < 0) {
          volume = 0;
          overSpring.set(FORMA.rubberBand(raw * 120, 72, elast));
        } else {
          volume = raw;
          overSpring.set(0);
        }
        volSpring.set(volume);
      });
      canvas.addEventListener('pointerup', () => {
        dragging = false;
        overSpring.set(0);
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const { width: w, height: h } = surface.resize();
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#007aff');
        const refract = Number(FORMA.params.refract ?? 0.048);
        const elast = Number(FORMA.params.elasticity ?? 0.55);

        if (idle.idle) {
          const wave = Math.sin(elapsed * 1.35) * 0.68 + 0.52;
          if (wave > 1) {
            volume = 1;
            overSpring.set(FORMA.rubberBand((wave - 1) * 95, 72, elast));
          } else if (wave < 0) {
            volume = 0;
            overSpring.set(FORMA.rubberBand(wave * 95, 72, elast));
          } else {
            volume = wave;
            overSpring.set(0);
          }
          volSpring.set(volume);
        }

        const v = FORMA.clamp(volSpring.step(dt), 0, 1);
        const ov = overSpring.step(dt);

        const cx = w * 0.5;
        const cy = h * 0.5;
        const baseH = Math.min(218, h - 72);
        const baseW = 84;
        const stretchH = baseH + Math.abs(ov) * 0.95;
        const pinchW = baseW - Math.abs(ov) * 0.28;
        const capY = cy - ov * 0.45;
        const capR = Math.min(34, pinchW * 0.44);

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#f4f5f8';
          ctx.fillRect(0, 0, bw, bh);

          // Ambient soft glow
          const ag = ctx.createRadialGradient(cx, capY + stretchH * 0.2, 12, cx, cy, 185);
          ag.addColorStop(0, dark ? 'rgba(10,132,255,0.24)' : 'rgba(0,122,255,0.16)');
          ag.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = ag;
          ctx.fillRect(0, 0, bw, bh);

          // Side percentage readout
          ctx.fillStyle = dark ? 'rgba(245,245,247,0.78)' : '#1d1d1f';
          ctx.font = '700 22px "SF Mono", ui-monospace, monospace';
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.fillText(Math.round(v * 100) + '%', cx + baseW * 0.5 + 24, cy - 10);

          ctx.fillStyle = dark ? 'rgba(245,245,247,0.48)' : 'rgba(60,60,67,0.56)';
          ctx.font = '600 10.5px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          ctx.fillText(Math.abs(ov) > 2 ? 'OVER-PULL' : 'VOLUME', cx + baseW * 0.5 + 24, cy + 12);

          // Capsule track + liquid fill clipped inside
          const left = cx - pinchW * 0.5;
          const top = capY - stretchH * 0.5;

          ctx.save();
          ctx.beginPath();
          ctx.roundRect(left, top, pinchW, stretchH, capR);
          ctx.fillStyle = dark ? 'rgba(28,28,34,0.82)' : 'rgba(224,226,232,0.72)';
          ctx.fill();
          ctx.clip();

          // Liquid fill from bottom
          const fillH = stretchH * v;
          const fg = ctx.createLinearGradient(0, top + stretchH - fillH, 0, top + stretchH);
          fg.addColorStop(0, dark ? 'rgba(255,255,255,0.94)' : '#ffffff');
          fg.addColorStop(1, accent);
          ctx.fillStyle = fg;
          ctx.fillRect(left, top + stretchH - fillH, pinchW, fillH + 2);
          ctx.restore();

          // Hairline border
          ctx.beginPath();
          ctx.roundRect(left, top, pinchW, stretchH, capR);
          ctx.lineWidth = 1;
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.18)' : 'rgba(0,0,0,0.08)';
          ctx.stroke();

          // Speaker icon + dynamic 3-arc waves at lower third of capsule
          const spX = cx - 4;
          const spY = top + stretchH - 34;
          const iconCol = v > 0.24 ? '#ffffff' : (dark ? '#f5f5f7' : '#3a3a3c');
          ctx.save();
          ctx.fillStyle = iconCol;
          ctx.strokeStyle = iconCol;
          ctx.lineWidth = 2;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(spX - 9, spY - 4);
          ctx.lineTo(spX - 4, spY - 4);
          ctx.lineTo(spX + 2, spY - 9);
          ctx.lineTo(spX + 2, spY + 9);
          ctx.lineTo(spX - 4, spY + 4);
          ctx.lineTo(spX - 9, spY + 4);
          ctx.closePath();
          ctx.fill();

          for (let a = 0; a < 3; a++) {
            const thresh = (a + 1) * 0.28;
            const alpha = FORMA.clamp((v - thresh + 0.22) / 0.22, 0.14, 1);
            ctx.globalAlpha = alpha;
            ctx.beginPath();
            ctx.arc(spX + 4, spY, 5 + a * 4.2, -0.34 * Math.PI, 0.34 * Math.PI);
            ctx.stroke();
          }
          ctx.restore();
        });

        surface.render(
          [
            { x: cx, y: capY, w: pinchW, h: stretchH, r: capR },
          ],
          {
            time: elapsed,
            dark,
            refract,
            smoothK: 0.015,
            dispersion: 0.009,
            tintAlpha: dark ? 0.11 : 0.12,
            accent,
          }
        );
      });
    `,
  },

  // 14. Dynamic Flashlight Beam
  {
    slug: 'apple-glass-flashlight-beam',
    section: 'apple',
    group: 'apple-hardware',
    titleZh: '苹果液态玻璃动态手电筒光束',
    titleEn: 'Dynamic Flashlight Beam',
    summaryZh: '暗黑 OLED 舞台二维触控板，横向调节体积光锥张角、纵向调节照度强弱，下方悬浮磨砂手电筒光学透镜。',
    summaryEn: 'Dark stage 2D touch pad controlling volumetric cone beam width (horizontal) and luminance intensity (vertical) with a frosted torch glyph.',
    tags: ['液态玻璃', '苹果风', 'WebGL2', '光学透镜'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '光束色温', labelEn: 'Beam Tint', type: 'color', defaultValue: '#ffd60a' },
      { key: 'refract', labelZh: '透镜折射', labelEn: 'Refraction', type: 'range', defaultValue: 0.05, min: 0.02, max: 0.085, step: 0.002 },
      { key: 'warmth', labelZh: '暖光占比', labelEn: 'Warmth', type: 'range', defaultValue: 0.35, min: 0, max: 1, step: 0.05 },
    ],
    designNotes: {
      intentZh: '复刻 iOS 18/26 灵动岛二维手电筒操控：横向变焦聚光/泛光，纵向无级调光。',
      intentEn: 'Recreates the iOS 2D flashlight Dynamic Island control: horizontal beam focus and vertical luminance.',
      useCasesZh: ['硬件灯光二维光锥调谐器', '暗黑模式光学参数微调面板'],
      useCasesEn: ['2D hardware light beam controller', 'Dark-mode optical parameter pad'],
      engineeringZh: ['多层体积光锥与径向光斑烘焙', '发射器玻璃胶囊与触控准星晶球实时折射'],
      engineeringEn: ['Multi-layer volumetric light cone baked at full DPR', 'Emitter capsule and touch reticle rendered via SDF glass'],
    },
    html: '<canvas id="lg-torch" class="lg-canvas"></canvas>',
    css: '.lg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: crosshair; touch-action: none; }',
    js: `
      const canvas = document.getElementById('lg-torch');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2500);

      let dragging = false;
      const spreadSpring = new FORMA.Spring(0.55, { stiffness: 200, damping: 22 });
      const lumSpring = new FORMA.Spring(0.78, { stiffness: 200, damping: 22 });

      function applyPointer(e) {
        const r = canvas.getBoundingClientRect();
        const nx = FORMA.clamp((e.clientX - r.left) / Math.max(1, r.width), 0.12, 0.88);
        const ny = FORMA.clamp(1 - (e.clientY - r.top) / Math.max(1, r.height), 0.15, 0.95);
        spreadSpring.set(FORMA.clamp((nx - 0.12) / 0.76, 0.08, 1));
        lumSpring.set(FORMA.clamp((ny - 0.15) / 0.8, 0.15, 1));
      }

      canvas.addEventListener('pointerdown', (e) => {
        canvas.setPointerCapture(e.pointerId);
        idle.markInput();
        dragging = true;
        applyPointer(e);
      });
      canvas.addEventListener('pointermove', (e) => {
        if (!dragging && e.buttons === 0) return;
        idle.markInput();
        applyPointer(e);
      });
      canvas.addEventListener('pointerup', () => { dragging = false; });

      FORMA.createLoop(({ dt, elapsed }) => {
        const { width: w, height: h } = surface.resize();
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#ffd60a');
        const refract = Number(FORMA.params.refract ?? 0.05);
        const warmth = Number(FORMA.params.warmth ?? 0.35);

        if (idle.idle) {
          spreadSpring.set(0.52 + Math.sin(elapsed * 1.15) * 0.36);
          lumSpring.set(0.68 + Math.cos(elapsed * 0.85) * 0.24);
        }

        const spread = FORMA.clamp(spreadSpring.step(dt), 0.08, 1);
        const lum = FORMA.clamp(lumSpring.step(dt), 0.12, 1);

        const cx = w * 0.5;
        const emitterY = h * 0.76;
        const coneTopY = Math.max(18, emitterY - (h * 0.58 * (0.45 + lum * 0.55)));
        const halfTopW = 34 + spread * Math.min(185, w * 0.38);
        const halfBotW = 24;

        const retX = cx + (spread - 0.5) * Math.min(220, w * 0.48);
        const retY = FORMA.lerp(emitterY - 46, Math.max(46, h * 0.2), lum);

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#12131a';
          ctx.fillRect(0, 0, bw, bh);

          // Volumetric cone beam
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(cx - halfBotW, emitterY - 8);
          ctx.lineTo(cx - halfTopW, coneTopY);
          ctx.lineTo(cx + halfTopW, coneTopY);
          ctx.lineTo(cx + halfBotW, emitterY - 8);
          ctx.closePath();

          const rCol = 255;
          const gCol = Math.round(FORMA.lerp(250, 224, warmth));
          const bCol = Math.round(FORMA.lerp(240, 150, warmth));
          const cg = ctx.createLinearGradient(cx, emitterY - 8, cx, coneTopY);
          cg.addColorStop(0, 'rgba(' + rCol + ',' + gCol + ',' + bCol + ',' + (0.72 * lum) + ')');
          cg.addColorStop(0.55, 'rgba(' + rCol + ',' + gCol + ',' + bCol + ',' + (0.28 * lum) + ')');
          cg.addColorStop(1, 'rgba(' + rCol + ',' + gCol + ',' + bCol + ',0)');
          ctx.fillStyle = cg;
          ctx.fill();

          // Concentrated inner beam core
          ctx.beginPath();
          ctx.moveTo(cx - halfBotW * 0.55, emitterY - 8);
          ctx.lineTo(cx - halfTopW * 0.45, coneTopY + 12);
          ctx.lineTo(cx + halfTopW * 0.45, coneTopY + 12);
          ctx.lineTo(cx + halfBotW * 0.55, emitterY - 8);
          ctx.closePath();
          const ig = ctx.createLinearGradient(cx, emitterY - 8, cx, coneTopY + 12);
          ig.addColorStop(0, 'rgba(255,255,255,' + (0.85 * lum) + ')');
          ig.addColorStop(1, 'rgba(255,255,255,0)');
          ctx.fillStyle = ig;
          ctx.fill();
          ctx.restore();

          // Soft ambient ceiling bloom
          const bloom = ctx.createRadialGradient(cx, coneTopY + 24, 6, cx, coneTopY + 24, halfTopW * 1.15);
          bloom.addColorStop(0, 'rgba(' + rCol + ',' + gCol + ',' + bCol + ',' + (0.26 * lum) + ')');
          bloom.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = bloom;
          ctx.fillRect(0, 0, bw, bh);

          // Subtle arc guides
          ctx.strokeStyle = 'rgba(255,255,255,0.12)';
          ctx.lineWidth = 1;
          ctx.setLineDash([3, 5]);
          ctx.beginPath();
          ctx.arc(cx, emitterY, 105, Math.PI * 1.16, Math.PI * 1.84);
          ctx.stroke();
          ctx.setLineDash([]);

          // Torch emitter capsule base
          ctx.beginPath();
          ctx.roundRect(cx - 40, emitterY - 22, 80, 44, 22);
          ctx.fillStyle = 'rgba(28,28,34,0.88)';
          ctx.fill();
          ctx.lineWidth = 1;
          ctx.strokeStyle = 'rgba(255,255,255,0.22)';
          ctx.stroke();

          // Torch vector icon
          ctx.strokeStyle = '#ffffff';
          ctx.fillStyle = accent;
          ctx.lineWidth = 1.9;
          ctx.beginPath();
          ctx.roundRect(cx - 5, emitterY - 3, 10, 14, 3);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(cx - 9, emitterY - 10);
          ctx.lineTo(cx + 9, emitterY - 10);
          ctx.lineTo(cx + 5, emitterY - 3);
          ctx.lineTo(cx - 5, emitterY - 3);
          ctx.closePath();
          ctx.fill();

          // Readout caption at bottom
          const deg = Math.round(18 + spread * 64);
          const pct = Math.round(lum * 100);
          ctx.fillStyle = 'rgba(245,245,247,0.72)';
          ctx.font = '600 11px "SF Mono", ui-monospace, monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('BEAM ' + deg + '°  ·  LUM ' + pct + '%', cx, emitterY + 38);

          // Touch reticle dot
          ctx.beginPath();
          ctx.arc(retX, retY, 5, 0, Math.PI * 2);
          ctx.fillStyle = '#ffffff';
          ctx.fill();
        });

        surface.render(
          [
            { x: cx, y: emitterY, w: 82, h: 46, r: 23 },
            { x: retX, y: retY, r: 17, circle: true },
          ],
          {
            time: elapsed,
            dark: true,
            refract,
            smoothK: 0.016,
            dispersion: 0.01,
            tintAlpha: 0.12,
            accent,
          }
        );
      });
    `,
  },

  // 15. MagSafe Charging Ring
  {
    slug: 'apple-glass-battery-magsafe',
    section: 'apple',
    group: 'apple-hardware',
    titleZh: '苹果液态玻璃 MagSafe 磁吸充电环',
    titleEn: 'MagSafe Charging Ring',
    summaryZh: '磁吸贴合绽放的翡翠绿玻璃充电光环，内置闪电脉冲与等宽滚动电量读数，点击触发磁吸贴合回弹。',
    summaryEn: 'Snap-on glowing emerald glass charging ring with lightning bolt pulse and rolling tabular battery percentage.',
    tags: ['液态玻璃', '苹果风', 'WebGL2'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '翡翠电光色', labelEn: 'Charge Accent', type: 'color', defaultValue: '#30d158' },
      { key: 'refract', labelZh: '晶环折射', labelEn: 'Refraction', type: 'range', defaultValue: 0.052, min: 0.02, max: 0.085, step: 0.002 },
      { key: 'chargeLevel', labelZh: '电量百分比', labelEn: 'Battery %', type: 'range', defaultValue: 86, min: 15, max: 100, step: 1 },
    ],
    designNotes: {
      intentZh: '致敬 iPhone MagSafe 磁吸充电瞬间的回弹张力、翡翠光环与极简电量排版。',
      intentEn: 'Honors the signature iPhone MagSafe snap-on elastic bounce, emerald charging ring, and crisp tabular readout.',
      useCasesZh: ['无线充电与设备电量卡片', '能源与算力实时充能仪表'],
      useCasesEn: ['Wireless charging status HUD', 'Power and telemetry fill ring'],
      engineeringZh: ['双圆形 SDF 晶球呈现中央玻璃碟面折射', '点击触发磁吸冲击波与弹簧回弹'],
      engineeringEn: ['Circular SDF crystal lens refracts the inner charging ring', 'Click triggers magnetic recoil impulse and shockwave ring'],
    },
    html: '<canvas id="lg-magsafe" class="lg-canvas"></canvas>',
    css: '.lg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; }',
    js: `
      const canvas = document.getElementById('lg-magsafe');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2500);

      let shock = 0;
      let lastIdleSnap = 0;
      let bonusPct = 0;
      const snapSpring = new FORMA.Spring(1, { stiffness: 260, damping: 14 });
      const pctSpring = new FORMA.Spring(86, { stiffness: 120, damping: 18 });

      function triggerSnap() {
        snapSpring.snap(0.84);
        snapSpring.set(1);
        shock = 1.0;
        bonusPct = (bonusPct + 3) % 15;
      }

      canvas.addEventListener('pointerdown', () => {
        idle.markInput();
        triggerSnap();
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const { width: w, height: h } = surface.resize();
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#30d158');
        const refract = Number(FORMA.params.refract ?? 0.052);
        const baseCharge = Number(FORMA.params.chargeLevel ?? 86);

        if (idle.idle && elapsed - lastIdleSnap > 2.6) {
          lastIdleSnap = elapsed;
          triggerSnap();
        }

        const targetPct = Math.min(100, Math.max(10, baseCharge + (idle.idle ? Math.round(Math.sin(elapsed * 0.9) * 6) : bonusPct - 6)));
        pctSpring.set(targetPct);
        const curPct = pctSpring.step(dt);
        snapSpring.set(1);
        const sc = snapSpring.step(dt);
        shock = Math.max(0, Math.min(1, shock - Math.max(0, dt) * 1.35));

        const cx = w * 0.5;
        const cy = h * 0.5;
        const ringR = Math.max(24, Math.min(78, Math.min(w, h) * 0.28) * Math.max(0.4, sc));
        const pulse = 0.5 + 0.5 * Math.sin(elapsed * 4.4);

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#f4f5f8';
          ctx.fillRect(0, 0, bw, bh);

          // Radiant emerald aura
          const ag = ctx.createRadialGradient(cx, cy, ringR * 0.35, cx, cy, ringR * 2.1);
          ag.addColorStop(0, dark ? 'rgba(48,209,88,' + (0.28 + pulse * 0.1) + ')' : 'rgba(52,199,89,' + (0.2 + pulse * 0.08) + ')');
          ag.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = ag;
          ctx.fillRect(0, 0, bw, bh);

          // Snap shockwave ring
          if (shock > 0.01) {
            ctx.save();
            ctx.beginPath();
            ctx.arc(cx, cy, ringR + (1 - shock) * 62, 0, Math.PI * 2);
            ctx.strokeStyle = accent;
            ctx.globalAlpha = shock * 0.45;
            ctx.lineWidth = 2.5;
            ctx.stroke();
            ctx.restore();
          }

          // Outer track ring
          ctx.beginPath();
          ctx.arc(cx, cy, ringR, 0, Math.PI * 2);
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.08)';
          ctx.lineWidth = 11;
          ctx.stroke();

          // Glowing charge arc
          const startAng = -Math.PI * 0.5;
          const endAng = startAng + (Math.PI * 2 * curPct) / 100;
          ctx.save();
          ctx.beginPath();
          ctx.arc(cx, cy, ringR, startAng, endAng);
          ctx.strokeStyle = accent;
          ctx.lineWidth = 11;
          ctx.lineCap = 'round';
          ctx.shadowColor = accent;
          ctx.shadowBlur = 16;
          ctx.stroke();
          ctx.restore();

          // Inner glass disc fill
          ctx.beginPath();
          ctx.arc(cx, cy, ringR - 14, 0, Math.PI * 2);
          ctx.fillStyle = dark ? 'rgba(22,24,28,0.84)' : 'rgba(255,255,255,0.86)';
          ctx.fill();

          // Lightning bolt icon
          ctx.save();
          ctx.translate(cx, cy - 22);
          const bs = 0.94 + pulse * 0.14;
          ctx.scale(bs, bs);
          ctx.fillStyle = accent;
          ctx.beginPath();
          ctx.moveTo(2, -11);
          ctx.lineTo(-7, 2);
          ctx.lineTo(-0.5, 2);
          ctx.lineTo(-3, 12);
          ctx.lineTo(7, -1.5);
          ctx.lineTo(0.5, -1.5);
          ctx.closePath();
          ctx.fill();
          ctx.restore();

          // Rolling tabular percentage
          ctx.fillStyle = dark ? '#f5f5f7' : '#111111';
          ctx.font = '700 28px "SF Mono", ui-monospace, monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(Math.round(curPct) + '%', cx, cy + 12);

          ctx.fillStyle = dark ? 'rgba(245,245,247,0.5)' : 'rgba(60,60,67,0.56)';
          ctx.font = '600 10px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          ctx.fillText('MAGSAFE · 15W', cx, cy + 36);
        });

        surface.render(
          [
            { x: cx, y: cy, r: ringR + 9, circle: true },
          ],
          {
            time: elapsed,
            dark,
            refract,
            smoothK: 0.02,
            dispersion: 0.011,
            tintAlpha: dark ? 0.11 : 0.12,
            accent,
          }
        );
      });
    `,
  },

  // 16. AirPods Noise Control
  {
    slug: 'apple-glass-airpods-anc',
    section: 'apple',
    group: 'apple-hardware',
    titleZh: '苹果液态玻璃 AirPods 噪声控制',
    titleEn: 'AirPods Noise Control',
    summaryZh: '三态（关闭 / 通透模式 / 降噪）磨砂分段控制栏，搭配速度拉伸 WebGL2 凸面放大透镜与实时声波指示。',
    summaryEn: '3-state (Off / Transparency / ANC) frosted segmented bar with a sliding WebGL2 convex magnifier lens and live sound-wave indicator.',
    tags: ['液态玻璃', '苹果风', 'WebGL2', '光学透镜'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '降噪主题色', labelEn: 'Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'refract', labelZh: '透镜折射', labelEn: 'Refraction', type: 'range', defaultValue: 0.05, min: 0.02, max: 0.085, step: 0.002 },
      { key: 'smoothK', labelZh: '融合度', labelEn: 'Blend', type: 'range', defaultValue: 0.022, min: 0.004, max: 0.045, step: 0.002 },
    ],
    designNotes: {
      intentZh: '结合上方实时声波可视化与下方三段液态玻璃滑块，直观呈现通透与主动降噪的声学差异。',
      intentEn: 'Pairs an acoustic wave monitor with a 3-stop Liquid Glass segmented bar for AirPods Noise Control.',
      useCasesZh: ['耳机与音频空间降噪控制条', '三态模式精细分段选择器'],
      useCasesEn: ['Headphone ANC / Transparency control', 'Three-mode precision segmented picker'],
      engineeringZh: ['点击或横向拖拽实时切换三档模式', '声波曲线在关闭/通透/反相抵消三种波形间平滑插值'],
      engineeringEn: ['Supports both tap and horizontal drag across segments', 'Acoustic waveform morphs cleanly between Off, Open, and Anti-Phase ANC'],
    },
    html: '<canvas id="lg-anc" class="lg-canvas"></canvas>',
    css: '.lg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; }',
    js: `
      const canvas = document.getElementById('lg-anc');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2400);

      const MODES = [
        { id: 'off', label: 'Off', desc: 'Standard Isolation' },
        { id: 'trans', label: 'Transparency', desc: 'Ambient Pass-Through' },
        { id: 'anc', label: 'Noise Cancel', desc: 'Adaptive Anti-Noise' },
      ];

      let activeIdx = 2;
      let dragging = false;
      const lensX = new FORMA.Spring(0, { stiffness: 300, damping: 24 });
      let inited = false;

      function getLayout(w, h) {
        const barW = Math.min(368, w - 40);
        const barH = 74;
        const cx = w * 0.5;
        const cy = h * 0.59;
        const slotW = (barW - 14) / 3;
        const startX = cx - (barW - 14) * 0.5 + slotW * 0.5;
        return { barW, barH, cx, cy, slotW, startX };
      }

      function pickFromX(clientX) {
        const r = canvas.getBoundingClientRect();
        const px = clientX - r.left;
        const lay = getLayout(r.width, r.height);
        activeIdx = FORMA.clamp(Math.floor((px - (lay.cx - lay.barW * 0.5 + 7)) / lay.slotW), 0, 2);
      }

      canvas.addEventListener('pointerdown', (e) => {
        canvas.setPointerCapture(e.pointerId);
        idle.markInput();
        dragging = true;
        pickFromX(e.clientX);
      });
      canvas.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        pickFromX(e.clientX);
      });
      canvas.addEventListener('pointerup', () => { dragging = false; });

      FORMA.createLoop(({ dt, elapsed }) => {
        const { width: w, height: h } = surface.resize();
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#007aff');
        const refract = Number(FORMA.params.refract ?? 0.05);
        const smoothK = Number(FORMA.params.smoothK ?? 0.022);
        const lay = getLayout(w, h);

        if (idle.idle) {
          activeIdx = Math.floor(Math.max(0, elapsed) / 1.9) % 3;
        }

        const targetX = lay.startX + activeIdx * lay.slotW;
        if (!inited) {
          lensX.snap(targetX);
          inited = true;
        } else {
          lensX.set(targetX);
        }
        lensX.step(dt);

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#f4f5f8';
          ctx.fillRect(0, 0, bw, bh);

          const ag = ctx.createRadialGradient(lensX.value, lay.cy - 20, 12, lay.cx, lay.cy - 20, 200);
          ag.addColorStop(0, dark ? 'rgba(10,132,255,0.22)' : 'rgba(0,122,255,0.16)');
          ag.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = ag;
          ctx.fillRect(0, 0, bw, bh);

          // Acoustic wave preview header above bar
          const waveY = lay.cy - 76;
          ctx.fillStyle = dark ? '#f5f5f7' : '#111111';
          ctx.font = '600 13.5px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('AirPods Pro · ' + MODES[activeIdx].desc, lay.cx, waveY - 26);

          // Live acoustic wave visualizer
          ctx.save();
          const wSpan = 190;
          ctx.beginPath();
          for (let i = 0; i <= 48; i++) {
            const t = i / 48;
            const wx = lay.cx - wSpan * 0.5 + t * wSpan;
            const env = Math.sin(t * Math.PI);
            const amp = activeIdx === 0 ? 1.5 : (activeIdx === 1 ? 15 : 5);
            const wy = waveY + Math.sin(t * 16 + elapsed * 7) * amp * env;
            if (i === 0) ctx.moveTo(wx, wy);
            else ctx.lineTo(wx, wy);
          }
          ctx.strokeStyle = activeIdx === 0 ? (dark ? 'rgba(255,255,255,0.3)' : 'rgba(0,0,0,0.22)') : accent;
          ctx.lineWidth = 2.2;
          ctx.stroke();

          if (activeIdx === 2) {
            // Anti-phase canceling wave
            ctx.beginPath();
            for (let i = 0; i <= 48; i++) {
              const t = i / 48;
              const wx = lay.cx - wSpan * 0.5 + t * wSpan;
              const env = Math.sin(t * Math.PI);
              const wy = waveY - Math.sin(t * 16 + elapsed * 7) * 5 * env;
              if (i === 0) ctx.moveTo(wx, wy);
              else ctx.lineTo(wx, wy);
            }
            ctx.strokeStyle = '#38bdf8';
            ctx.globalAlpha = 0.65;
            ctx.lineWidth = 1.6;
            ctx.stroke();
          }
          ctx.restore();

          // Segmented frosted bar
          ctx.beginPath();
          ctx.roundRect(lay.cx - lay.barW * 0.5, lay.cy - lay.barH * 0.5, lay.barW, lay.barH, lay.barH * 0.5);
          ctx.fillStyle = dark ? 'rgba(26,26,32,0.84)' : 'rgba(255,255,255,0.84)';
          ctx.fill();
          ctx.lineWidth = 1;
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.08)';
          ctx.stroke();

          // 3 mode glyphs + labels
          for (let i = 0; i < 3; i++) {
            const mx = lay.startX + i * lay.slotW;
            const isAct = i === activeIdx;
            const col = isAct ? accent : (dark ? 'rgba(245,245,247,0.65)' : 'rgba(60,60,67,0.65)');

            // Minimal head/ear acoustic icon
            ctx.save();
            ctx.translate(mx, lay.cy - 9);
            ctx.strokeStyle = col;
            ctx.fillStyle = col;
            ctx.lineWidth = 1.9;
            ctx.beginPath();
            ctx.arc(0, -3, 5.5, 0, Math.PI * 2);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(0, 10, 8.5, Math.PI * 1.18, Math.PI * 1.82);
            ctx.stroke();
            if (i === 1) {
              ctx.beginPath();
              ctx.arc(-9, -2, 3.5, -0.5, 0.5);
              ctx.stroke();
              ctx.beginPath();
              ctx.arc(9, -2, 3.5, Math.PI - 0.5, Math.PI + 0.5);
              ctx.stroke();
            } else if (i === 2) {
              ctx.beginPath();
              ctx.arc(0, -2, 11.5, Math.PI * 1.1, Math.PI * 1.9);
              ctx.stroke();
            }
            ctx.restore();

            ctx.fillStyle = isAct ? (dark ? '#ffffff' : '#111111') : (dark ? 'rgba(245,245,247,0.56)' : 'rgba(60,60,67,0.62)');
            ctx.font = (isAct ? '600' : '500') + ' 11px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(MODES[i].label, mx, lay.cy + 18);
          }
        });

        const stretchX = 1 + Math.min(0.24, Math.abs(lensX.velocity) * 0.0005);
        surface.render(
          [
            { x: lensX.value, y: lay.cy, w: lay.slotW - 4, h: lay.barH - 12, r: (lay.barH - 12) * 0.5, stretchX },
          ],
          {
            time: elapsed,
            dark,
            refract,
            smoothK,
            dispersion: 0.0095,
            tintAlpha: dark ? 0.13 : 0.14,
            accent,
          }
        );
      });
    `,
  },

  // 17. Camera Shutter Burst Lock
  {
    slug: 'apple-glass-shutter-burst',
    section: 'apple',
    group: 'apple-hardware',
    titleZh: '苹果液态玻璃相机快门连拍锁',
    titleEn: 'Camera Shutter Burst Lock',
    summaryZh: '圆形磨砂玻璃相机快门具按压回弹与闪光反馈，向右拖拽拉出液态融合桥锁定连拍并实时递增等宽计数胶囊（01..24）。',
    summaryEn: 'Circular frosted glass shutter button with tactile recoil and horizontal drag-to-lock burst counter pill (01..24).',
    tags: ['液态玻璃', '苹果风', 'WebGL2'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '快门高亮色', labelEn: 'Burst Accent', type: 'color', defaultValue: '#ff9500' },
      { key: 'refract', labelZh: '透镜折射', labelEn: 'Refraction', type: 'range', defaultValue: 0.048, min: 0.02, max: 0.085, step: 0.002 },
      { key: 'burstRate', labelZh: '连拍帧率', labelEn: 'Burst FPS', type: 'range', defaultValue: 14, min: 6, max: 24, step: 1 },
    ],
    designNotes: {
      intentZh: '以 WebGL2 SDF 液态融合演绎 iPhone 快门右滑锁定连拍的阻尼张力与即时帧计数。',
      intentEn: 'Models the iPhone shutter slide-to-burst gesture using WebGL2 SDF metaball stretching and live burst counting.',
      useCasesZh: ['移动端相机核心快门控件', '按住/右滑二合一高阶触发器'],
      useCasesEn: ['Mobile camera primary shutter control', 'Dual-action tap-or-slide trigger'],
      engineeringZh: ['快门晶球与右侧锁槽由 smoothK 动态融合成哑铃形液桥', '连拍计数胶囊采用 tabular-nums 等宽字体零抖动'],
      engineeringEn: ['Shutter orb and lock socket fuse via smooth-min into a liquid bridge', 'Tabular-nums burst pill increments smoothly without layout jitter'],
    },
    html: '<canvas id="lg-shutter" class="lg-canvas"></canvas>',
    css: '.lg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: grab; touch-action: none; }',
    js: `
      const canvas = document.getElementById('lg-shutter');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2500);

      let dragging = false;
      let startX = 0;
      let burstLocked = false;
      let burstCount = 1;
      let burstAcc = 0;
      let flashAlpha = 0;
      let idleT = 0;

      const dragSpring = new FORMA.Spring(0, { stiffness: 280, damping: 22 });
      const recoilSpring = new FORMA.Spring(1, { stiffness: 380, damping: 18 });

      canvas.addEventListener('pointerdown', (e) => {
        canvas.setPointerCapture(e.pointerId);
        idle.markInput();
        dragging = true;
        startX = e.clientX;
        recoilSpring.snap(0.86);
        recoilSpring.set(1);
        flashAlpha = 0.45;
      });
      canvas.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const dx = FORMA.clamp(e.clientX - startX, 0, 108);
        dragSpring.set(dx);
        burstLocked = dx > 56;
      });
      canvas.addEventListener('pointerup', () => {
        dragging = false;
        burstLocked = false;
        dragSpring.set(0);
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const { width: w, height: h } = surface.resize();
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#ff9500');
        const refract = Number(FORMA.params.refract ?? 0.048);
        const burstRate = Number(FORMA.params.burstRate ?? 14);

        if (idle.idle) {
          idleT += dt;
          const phase = idleT % 5.2;
          if (phase < 1.2) {
            dragSpring.set(0);
            burstLocked = false;
            if (phase > 0.55 && phase < 0.62) {
              recoilSpring.snap(0.86);
              flashAlpha = 0.4;
            }
          } else if (phase < 3.6) {
            dragSpring.set(96);
            burstLocked = true;
          } else {
            dragSpring.set(0);
            burstLocked = false;
          }
        }

        const dx = dragSpring.step(dt);
        recoilSpring.set(1);
        const rec = recoilSpring.step(dt);
        flashAlpha = Math.max(0, Math.min(1, flashAlpha - Math.max(0, dt) * 2.4));

        if (burstLocked || dx > 52) {
          burstAcc += dt * burstRate;
          if (burstAcc >= 1) {
            const inc = Math.floor(burstAcc);
            burstAcc -= inc;
            burstCount = (burstCount % 24) + inc;
            if (burstCount > 24) burstCount = 1;
            flashAlpha = 0.24;
          }
        } else {
          burstAcc = 0;
        }

        const cx = w * 0.5;
        const cy = h * 0.56;
        const trackW = 248;
        const trackH = 76;
        const baseShutterX = cx - 48;
        const lockX = cx + 52;
        const shutterX = baseShutterX + dx;
        const shutterR = 30 * FORMA.clamp(rec, 0.82, 1.08);
        const isBursting = dx > 48;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#f4f5f8';
          ctx.fillRect(0, 0, bw, bh);

          // Subtle camera flash wash
          if (flashAlpha > 0.01) {
            ctx.fillStyle = dark ? 'rgba(255,255,255,' + (flashAlpha * 0.14) + ')' : 'rgba(255,255,255,' + (flashAlpha * 0.35) + ')';
            ctx.fillRect(0, 0, bw, bh);
          }

          // Burst counter pill above
          const pillW = 148;
          const pillH = 38;
          const pillY = cy - 86;
          ctx.beginPath();
          ctx.roundRect(cx - pillW * 0.5, pillY - pillH * 0.5, pillW, pillH, 19);
          ctx.fillStyle = isBursting ? accent : (dark ? 'rgba(28,28,34,0.85)' : 'rgba(255,255,255,0.88)');
          ctx.fill();
          ctx.lineWidth = 1;
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.16)' : 'rgba(0,0,0,0.08)';
          ctx.stroke();

          const countStr = (burstCount < 10 ? '0' : '') + burstCount;
          ctx.fillStyle = isBursting ? '#ffffff' : (dark ? '#f5f5f7' : '#111111');
          ctx.font = '700 13.5px "SF Mono", ui-monospace, monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText((isBursting ? 'BURST  ' : 'PHOTO  ') + countStr, cx, pillY + 0.5);

          // Track housing
          ctx.beginPath();
          ctx.roundRect(cx - trackW * 0.5, cy - trackH * 0.5, trackW, trackH, trackH * 0.5);
          ctx.fillStyle = dark ? 'rgba(26,26,32,0.84)' : 'rgba(255,255,255,0.84)';
          ctx.fill();
          ctx.lineWidth = 1;
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.16)' : 'rgba(0,0,0,0.08)';
          ctx.stroke();

          // Slide guide chevrons
          ctx.fillStyle = dark ? 'rgba(245,245,247,0.34)' : 'rgba(60,60,67,0.34)';
          ctx.font = '600 14px -apple-system, sans-serif';
          ctx.fillText('›  ›', cx + 4, cy + 1);

          // Lock socket on right
          ctx.beginPath();
          ctx.arc(lockX, cy, 20, 0, Math.PI * 2);
          ctx.fillStyle = isBursting ? accent : (dark ? 'rgba(255,255,255,0.09)' : 'rgba(0,0,0,0.05)');
          ctx.fill();

          // Lock glyph
          ctx.strokeStyle = isBursting ? '#ffffff' : (dark ? 'rgba(245,245,247,0.65)' : 'rgba(60,60,67,0.62)');
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.roundRect(lockX - 6, cy - 1, 12, 9, 2.2);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(lockX, cy - 1, 4, Math.PI, 0);
          ctx.stroke();

          // Shutter outer bezel & crisp center button
          ctx.beginPath();
          ctx.arc(shutterX, cy, shutterR, 0, Math.PI * 2);
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.9)' : '#1d1d1f';
          ctx.lineWidth = 3;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(shutterX, cy, shutterR - 6, 0, Math.PI * 2);
          ctx.fillStyle = isBursting ? accent : (dark ? '#ffffff' : '#1d1d1f');
          ctx.fill();
        });

        surface.render(
          [
            { x: cx, y: cy, w: trackW, h: trackH, r: trackH * 0.5 },
            { x: shutterX, y: cy, r: shutterR + 2, circle: true },
            { x: lockX, y: cy, r: 22, circle: true },
          ],
          {
            time: elapsed,
            dark,
            refract,
            smoothK: 0.036,
            dispersion: 0.0095,
            tintAlpha: dark ? 0.12 : 0.13,
            accent,
          }
        );
      });
    `,
  },

  // 18. Camera Exposure Wheel
  {
    slug: 'apple-glass-exposure-wheel',
    section: 'apple',
    group: 'apple-hardware',
    titleZh: '苹果液态玻璃曝光补偿拨轮',
    titleEn: 'Camera Exposure Wheel',
    summaryZh: '精密微刻度水平 EV 拨轮（-2.0 至 +2.0 EV），带磁吸零点刻度阻尼（FORMA.magneticSnap）与实时亮度预览条。',
    summaryEn: 'Fine-tick horizontal EV dial (-2.0 to +2.0 EV) with magnetic notch detent (FORMA.magneticSnap) and a live brightness preview bar.',
    tags: ['液态玻璃', '苹果风', 'WebGL2'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '刻度指针色', labelEn: 'Dial Accent', type: 'color', defaultValue: '#ff9f0a' },
      { key: 'refract', labelZh: '中心透镜折射', labelEn: 'Lens Refraction', type: 'range', defaultValue: 0.052, min: 0.02, max: 0.085, step: 0.002 },
      { key: 'snapStrength', labelZh: '磁吸阻尼', labelEn: 'Detent Snap', type: 'range', defaultValue: 0.72, min: 0.1, max: 0.95, step: 0.05 },
    ],
    designNotes: {
      intentZh: '让精密相机 EV 拨轮刻度穿过中央凸面玻璃透镜，产生真实的光学折射放大与零点磁吸手感。',
      intentEn: 'Passes fine EV exposure ticks beneath a central convex glass lens with magnetic detent resistance.',
      useCasesZh: ['专业影像曝光/色温精密拨轮', '数值微调尺与音频增益滚轮'],
      useCasesEn: ['Pro camera exposure / white-balance dial', 'Precision numeric scrubber & gain wheel'],
      engineeringZh: ['FORMA.magneticSnap 在整数与 0.5 EV 刻度提供磁吸阻尼', '上方预览条实时映射当前曝光增益'],
      engineeringEn: ['FORMA.magneticSnap attracts toward 0.0 and 0.5 EV stops', 'Top preview card dynamically adjusts optical luminance'],
    },
    html: '<canvas id="lg-exposure" class="lg-canvas"></canvas>',
    css: '.lg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: ew-resize; touch-action: none; }',
    js: `
      const canvas = document.getElementById('lg-exposure');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2500);

      const STOPS = [-2, -1.5, -1, -0.5, 0, 0.5, 1, 1.5, 2];
      let evRaw = 0.4;
      let dragging = false;
      let startX = 0;
      let startEv = 0;
      const evSpring = new FORMA.Spring(0.4, { stiffness: 260, damping: 24 });

      canvas.addEventListener('pointerdown', (e) => {
        canvas.setPointerCapture(e.pointerId);
        idle.markInput();
        dragging = true;
        startX = e.clientX;
        startEv = evRaw;
      });
      canvas.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const dx = e.clientX - startX;
        evRaw = FORMA.clamp(startEv - dx / 85, -2.0, 2.0);
        const snap = Number(FORMA.params.snapStrength ?? 0.72);
        evSpring.set(FORMA.magneticSnap(evRaw, STOPS, 0.12, snap));
      });
      canvas.addEventListener('pointerup', () => { dragging = false; });

      FORMA.createLoop(({ dt, elapsed }) => {
        const { width: w, height: h } = surface.resize();
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#ff9f0a');
        const refract = Number(FORMA.params.refract ?? 0.052);
        const snap = Number(FORMA.params.snapStrength ?? 0.72);

        if (idle.idle) {
          const raw = Math.sin(elapsed * 0.95) * 1.65;
          evRaw = raw;
          evSpring.set(FORMA.magneticSnap(raw, STOPS, 0.14, snap));
        }

        const ev = evSpring.step(dt);
        const cx = w * 0.5;
        const cy = h * 0.58;
        const dialW = Math.min(372, w - 36);
        const dialH = 78;
        const normBright = FORMA.clamp((ev + 2) / 4, 0, 1);

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#f4f5f8';
          ctx.fillRect(0, 0, bw, bh);

          // Live brightness preview bar above
          const prevW = Math.min(280, w - 70);
          const prevH = 54;
          const prevY = cy - 92;
          const lumVal = Math.round(FORMA.lerp(28, 245, normBright));
          const pg = ctx.createLinearGradient(cx - prevW * 0.5, prevY, cx + prevW * 0.5, prevY);
          pg.addColorStop(0, 'rgb(' + Math.max(12, lumVal - 36) + ',' + Math.max(12, lumVal - 30) + ',' + Math.max(16, lumVal - 18) + ')');
          pg.addColorStop(0.5, 'rgb(' + lumVal + ',' + lumVal + ',' + Math.min(255, lumVal + 8) + ')');
          pg.addColorStop(1, 'rgb(' + Math.max(18, lumVal - 22) + ',' + Math.max(18, lumVal - 22) + ',' + Math.max(24, lumVal - 10) + ')');

          ctx.beginPath();
          ctx.roundRect(cx - prevW * 0.5, prevY - prevH * 0.5, prevW, prevH, 16);
          ctx.fillStyle = pg;
          ctx.fill();
          ctx.lineWidth = 1;
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.18)' : 'rgba(0,0,0,0.1)';
          ctx.stroke();

          // EV readout inside preview bar
          const evSign = ev >= 0.04 ? '+' : '';
          const evText = 'EV  ' + evSign + ev.toFixed(1);
          ctx.fillStyle = normBright > 0.55 ? '#111111' : '#f5f5f7';
          ctx.font = '700 15px "SF Mono", ui-monospace, monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(evText, cx, prevY + 0.5);

          // Dial housing
          ctx.beginPath();
          ctx.roundRect(cx - dialW * 0.5, cy - dialH * 0.5, dialW, dialH, 22);
          ctx.fillStyle = dark ? 'rgba(24,24,30,0.86)' : 'rgba(255,255,255,0.86)';
          ctx.fill();
          ctx.lineWidth = 1;
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.08)';
          ctx.stroke();

          // Clip ticks inside dial
          ctx.save();
          ctx.beginPath();
          ctx.roundRect(cx - dialW * 0.5 + 8, cy - dialH * 0.5, dialW - 16, dialH, 18);
          ctx.clip();

          const pxPerEv = 92;
          for (let i = -20; i <= 20; i++) {
            const val = i * 0.1;
            const tx = cx + (val - ev) * pxPerEv;
            if (tx < cx - dialW * 0.5 || tx > cx + dialW * 0.5) continue;
            const isMajor = i % 5 === 0;
            const isZero = i === 0;
            const th = isMajor ? 22 : 12;
            const fade = FORMA.clamp(1 - Math.abs(tx - cx) / (dialW * 0.52), 0.15, 1);

            ctx.strokeStyle = isZero ? accent : (dark ? 'rgba(245,245,247,' + fade + ')' : 'rgba(28,28,30,' + fade + ')');
            ctx.lineWidth = isMajor ? 2 : 1.2;
            ctx.beginPath();
            ctx.moveTo(tx, cy - th * 0.5 - 6);
            ctx.lineTo(tx, cy + th * 0.5 - 6);
            ctx.stroke();

            if (isMajor) {
              ctx.fillStyle = isZero ? accent : (dark ? 'rgba(245,245,247,' + (fade * 0.72) + ')' : 'rgba(60,60,67,' + (fade * 0.76) + ')');
              ctx.font = '600 10px "SF Mono", ui-monospace, monospace';
              ctx.textAlign = 'center';
              ctx.fillText((val > 0 ? '+' : '') + val.toFixed(1), tx, cy + 20);
            }
          }
          ctx.restore();

          // Center fixed amber indicator needle
          ctx.fillStyle = accent;
          ctx.beginPath();
          ctx.roundRect(cx - 1.5, cy - dialH * 0.5 + 4, 3, 28, 1.5);
          ctx.fill();
        });

        surface.render(
          [
            { x: cx, y: cy, w: 66, h: dialH - 10, r: 22 },
          ],
          {
            time: elapsed,
            dark,
            refract,
            smoothK: 0.015,
            dispersion: 0.011,
            tintAlpha: dark ? 0.1 : 0.11,
            accent,
          }
        );
      });
    `,
  },

  // 19. iOS Camera Zoom Wheel
  {
    slug: 'apple-glass-camera-zoom',
    section: 'apple',
    group: 'apple-hardware',
    titleZh: 'iOS 液态玻璃相机变焦轮',
    titleEn: 'iOS Camera Zoom Wheel',
    summaryZh: '0.5× / 1× / 2× / 5× 四档焦段切换器配精密弧形毫米刻度盘与折射焦距透镜，点击或横向拖拽平滑无级变焦。',
    summaryEn: 'Focal switcher (0.5x / 1x / 2x / 5x) with a fluid precision arc dial and refractive focal lens readout.',
    tags: ['液态玻璃', '苹果风', 'WebGL2', '光学透镜'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '焦段高亮色', labelEn: 'Focal Accent', type: 'color', defaultValue: '#ff9500' },
      { key: 'refract', labelZh: '透镜折射', labelEn: 'Refraction', type: 'range', defaultValue: 0.054, min: 0.02, max: 0.088, step: 0.002 },
      { key: 'smoothK', labelZh: '液态融合', labelEn: 'Blend', type: 'range', defaultValue: 0.025, min: 0.006, max: 0.05, step: 0.002 },
    ],
    designNotes: {
      intentZh: '融合 iPhone Pro 四档光学焦段胶囊与半圆精密变焦刻度盘，赋予相机变焦真实光学镜组质感。',
      intentEn: 'Combines the iPhone Pro 4-stop focal pill with a curved precision millimeter arc dial.',
      useCasesZh: ['相机与地图多倍率缩放控件', '3D 画布与设计工具视口倍率轮'],
      useCasesEn: ['Camera and map multi-stop zoom dial', '3D viewport magnification wheel'],
      engineeringZh: ['支持点选预设焦段或左右拖拽连续变焦', '上方取景框同步按倍率缩放比例示意'],
      engineeringEn: ['Tap presets or drag horizontally for continuous zoom', 'Viewfinder framing bracket dynamically reflects active focal length'],
    },
    html: '<canvas id="lg-zoom" class="lg-canvas"></canvas>',
    css: '.lg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; }',
    js: `
      const canvas = document.getElementById('lg-zoom');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2500);

      const PRESETS = [
        { label: '0.5×', zoom: 0.5, mm: '13 mm', ap: 'ƒ/2.2' },
        { label: '1×', zoom: 1.0, mm: '24 mm', ap: 'ƒ/1.78' },
        { label: '2×', zoom: 2.0, mm: '48 mm', ap: 'ƒ/1.78' },
        { label: '5×', zoom: 5.0, mm: '120 mm', ap: 'ƒ/2.8' },
      ];

      let activeIdx = 1;
      let dragging = false;
      let startX = 0;
      let startPos = 1;
      const posSpring = new FORMA.Spring(1, { stiffness: 280, damping: 24 });

      function getLayout(w, h) {
        const pillW = 246;
        const pillH = 54;
        const cx = w * 0.5;
        const cy = h * 0.56;
        const slotW = (pillW - 14) / 4;
        const startSlotX = cx - (pillW - 14) * 0.5 + slotW * 0.5;
        return { pillW, pillH, cx, cy, slotW, startSlotX };
      }

      canvas.addEventListener('pointerdown', (e) => {
        canvas.setPointerCapture(e.pointerId);
        idle.markInput();
        const r = canvas.getBoundingClientRect();
        const px = e.clientX - r.left;
        const py = e.clientY - r.top;
        const lay = getLayout(r.width, r.height);
        dragging = true;
        startX = e.clientX;
        if (Math.abs(py - lay.cy) < 40 && Math.abs(px - lay.cx) < lay.pillW * 0.55) {
          activeIdx = FORMA.clamp(Math.floor((px - (lay.cx - lay.pillW * 0.5 + 7)) / lay.slotW), 0, 3);
          posSpring.set(activeIdx);
        }
        startPos = posSpring.target;
      });
      canvas.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const dx = e.clientX - startX;
        if (Math.abs(dx) > 8) {
          const next = FORMA.clamp(startPos + dx / 70, 0, 3);
          posSpring.set(next);
          activeIdx = Math.round(next);
        }
      });
      canvas.addEventListener('pointerup', () => {
        dragging = false;
        posSpring.set(activeIdx);
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const { width: w, height: h } = surface.resize();
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#ff9500');
        const refract = Number(FORMA.params.refract ?? 0.054);
        const smoothK = Number(FORMA.params.smoothK ?? 0.025);
        const lay = getLayout(w, h);

        if (idle.idle) {
          activeIdx = Math.floor(Math.max(0, elapsed) / 1.7) % 4;
          posSpring.set(activeIdx);
        }

        const p = posSpring.step(dt);
        const lensX = lay.startSlotX + p * lay.slotW;
        const curPreset = PRESETS[FORMA.clamp(Math.round(p), 0, 3)];

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#f4f5f8';
          ctx.fillRect(0, 0, bw, bh);

          // Viewfinder crop bracket preview above
          const vfY = lay.cy - 86;
          const cropScale = FORMA.lerp(1.0, 0.54, p / 3);
          const vfW = 148 * cropScale;
          const vfH = 74 * cropScale;
          ctx.strokeStyle = dark ? 'rgba(245,245,247,0.34)' : 'rgba(28,28,30,0.28)';
          ctx.lineWidth = 1.6;
          const bl = 12;
          // 4 corner brackets
          const lx = lay.cx - vfW * 0.5;
          const rx = lay.cx + vfW * 0.5;
          const ty = vfY - vfH * 0.5;
          const by = vfY + vfH * 0.5;
          ctx.beginPath();
          ctx.moveTo(lx, ty + bl); ctx.lineTo(lx, ty); ctx.lineTo(lx + bl, ty);
          ctx.moveTo(rx - bl, ty); ctx.lineTo(rx, ty); ctx.lineTo(rx, ty + bl);
          ctx.moveTo(lx, by - bl); ctx.lineTo(lx, by); ctx.lineTo(lx + bl, by);
          ctx.moveTo(rx - bl, by); ctx.lineTo(rx, by); ctx.lineTo(rx, by - bl);
          ctx.stroke();

          ctx.fillStyle = dark ? '#f5f5f7' : '#111111';
          ctx.font = '700 14px "SF Mono", ui-monospace, monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(curPreset.mm + '  ·  ' + curPreset.ap, lay.cx, vfY);

          // Curved precision arc dial below pill
          const arcCy = lay.cy + 168;
          const arcR = 132;
          for (let i = -18; i <= 18; i++) {
            const ang = -Math.PI * 0.5 + (i - (p - 1.5) * 6) * 0.042;
            if (ang < -Math.PI * 0.85 || ang > -Math.PI * 0.15) continue;
            const isMajor = i % 6 === 0;
            const r1 = arcR - (isMajor ? 11 : 6);
            const r2 = arcR;
            ctx.beginPath();
            ctx.moveTo(lay.cx + Math.cos(ang) * r1, arcCy + Math.sin(ang) * r1);
            ctx.lineTo(lay.cx + Math.cos(ang) * r2, arcCy + Math.sin(ang) * r2);
            ctx.strokeStyle = isMajor ? accent : (dark ? 'rgba(245,245,247,0.34)' : 'rgba(60,60,67,0.32)');
            ctx.lineWidth = isMajor ? 2 : 1.1;
            ctx.stroke();
          }

          // Focal pill tray
          ctx.beginPath();
          ctx.roundRect(lay.cx - lay.pillW * 0.5, lay.cy - lay.pillH * 0.5, lay.pillW, lay.pillH, lay.pillH * 0.5);
          ctx.fillStyle = dark ? 'rgba(26,26,32,0.86)' : 'rgba(255,255,255,0.88)';
          ctx.fill();
          ctx.lineWidth = 1;
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.16)' : 'rgba(0,0,0,0.08)';
          ctx.stroke();

          for (let i = 0; i < 4; i++) {
            const sx = lay.startSlotX + i * lay.slotW;
            const isAct = i === Math.round(p);
            ctx.fillStyle = isAct ? accent : (dark ? 'rgba(245,245,247,0.68)' : 'rgba(60,60,67,0.68)');
            ctx.font = (isAct ? '700 13.5px' : '600 12px') + ' "SF Mono", ui-monospace, monospace';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(PRESETS[i].label, sx, lay.cy + 0.5);
          }
        });

        surface.render(
          [
            { x: lay.cx, y: lay.cy, w: lay.pillW, h: lay.pillH, r: lay.pillH * 0.5 },
            { x: lensX, y: lay.cy, r: 23, circle: true },
          ],
          {
            time: elapsed,
            dark,
            refract,
            smoothK,
            dispersion: 0.011,
            tintAlpha: dark ? 0.12 : 0.13,
            accent,
          }
        );
      });
    `,
  },

  // 20. 6-Digit Passcode Magnetic Lens
  {
    slug: 'apple-glass-passcode-lens',
    section: 'apple',
    group: 'apple-hardware',
    titleZh: 'iOS 液态玻璃六位验证码磁吸透镜',
    titleEn: '6-Digit Passcode Magnetic Lens',
    summaryZh: '六格磨砂玻璃验证码槽位配活跃 WebGL2 折射磁吸透镜，透镜逐格跃迁放大数字并在填满后触发苹果绿验证光脉。',
    summaryEn: 'Six glass digit cells with an active WebGL2 refractive lens hopping fluidly across focused slots; auto-demo cycles entry and verified green pulse.',
    tags: ['液态玻璃', '苹果风', 'WebGL2', '光学放大镜'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '验证成功色', labelEn: 'Verify Accent', type: 'color', defaultValue: '#34c759' },
      { key: 'refract', labelZh: '放大镜折射', labelEn: 'Magnifier Refraction', type: 'range', defaultValue: 0.052, min: 0.02, max: 0.085, step: 0.002 },
      { key: 'smoothK', labelZh: '透镜融合', labelEn: 'Lens Blend', type: 'range', defaultValue: 0.026, min: 0.006, max: 0.05, step: 0.002 },
    ],
    designNotes: {
      intentZh: '用活跃折射放大镜替代传统静态边框光标，让六位 OTP/密码输入拥有物理光学聚焦体验。',
      intentEn: 'Replaces static OTP focus rings with a hopping convex optical magnifier lens.',
      useCasesZh: ['双因素验证码（2FA/OTP）输入', '安全支付 PIN 与解锁口令栏'],
      useCasesEn: ['Two-factor OTP code verification', 'Secure PIN and unlock entry'],
      engineeringZh: ['弹簧水平跳跃配合速度拉伸形变', '支持点击单格聚焦或键盘直接输入 0-9 数字'],
      engineeringEn: ['Velocity-stretched spring hops cleanly between digit slots', 'Supports both pointer slot clicks and keyboard 0-9 entry'],
    },
    html: '<canvas id="lg-passcode" class="lg-canvas" tabindex="0"></canvas>',
    css: '.lg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: pointer; outline: none; touch-action: none; }',
    js: `
      const canvas = document.getElementById('lg-passcode');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2400);

      const DEMO_CODE = ['4', '8', '2', '9', '1', '6'];
      let digits = ['4', '8', '2', '', '', ''];
      let focusIdx = 3;
      let verified = false;
      let verifyPulse = 0;
      let idleStepTimer = 0;

      const lensX = new FORMA.Spring(0, { stiffness: 320, damping: 23 });
      let inited = false;

      function getLayout(w, h) {
        const gap = 10;
        const cellW = Math.min(50, (w - 92) / 6);
        const cellH = 64;
        const totalW = cellW * 6 + gap * 5;
        const cx = w * 0.5;
        const cy = h * 0.54;
        const startX = cx - totalW * 0.5 + cellW * 0.5;
        return { gap, cellW, cellH, totalW, cx, cy, startX };
      }

      canvas.addEventListener('pointerdown', (e) => {
        const r = canvas.getBoundingClientRect();
        const px = e.clientX - r.left;
        const lay = getLayout(r.width, r.height);
        idle.markInput();
        const idx = FORMA.clamp(Math.floor((px - (lay.cx - lay.totalW * 0.5)) / (lay.cellW + lay.gap)), 0, 5);
        focusIdx = idx;
        digits[idx] = String((Number(digits[idx] || idx) + 1) % 10);
        verified = digits.every((d) => d !== '');
        if (verified) verifyPulse = 1.0;
      });

      window.addEventListener('keydown', (e) => {
        if (e.key >= '0' && e.key <= '9') {
          idle.markInput();
          digits[focusIdx] = e.key;
          focusIdx = Math.min(5, focusIdx + 1);
          verified = digits.every((d) => d !== '');
          if (verified) verifyPulse = 1.0;
        }
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const { width: w, height: h } = surface.resize();
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#34c759');
        const refract = Number(FORMA.params.refract ?? 0.052);
        const smoothK = Number(FORMA.params.smoothK ?? 0.026);
        const lay = getLayout(w, h);

        if (idle.idle) {
          idleStepTimer += dt;
          if (idleStepTimer > 0.58) {
            idleStepTimer = 0;
            const emptyIdx = digits.findIndex((d) => d === '');
            if (emptyIdx !== -1) {
              digits[emptyIdx] = DEMO_CODE[emptyIdx];
              focusIdx = emptyIdx;
              if (emptyIdx === 5) {
                verified = true;
                verifyPulse = 1.0;
              }
            } else {
              if (verifyPulse <= 0.05) {
                digits = ['', '', '', '', '', ''];
                focusIdx = 0;
                verified = false;
              }
            }
          }
        }

        verifyPulse = Math.max(0, Math.min(1, verifyPulse - Math.max(0, dt) * 0.65));

        const targetX = lay.startX + focusIdx * (lay.cellW + lay.gap);
        if (!inited) {
          lensX.snap(targetX);
          inited = true;
        } else {
          lensX.set(targetX);
        }
        lensX.step(dt);

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#f4f5f8';
          ctx.fillRect(0, 0, bw, bh);

          const ag = ctx.createRadialGradient(lensX.value, lay.cy, 10, lay.cx, lay.cy, 200);
          ag.addColorStop(0, verified ? 'rgba(52,199,89,0.24)' : (dark ? 'rgba(10,132,255,0.22)' : 'rgba(0,122,255,0.16)'));
          ag.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = ag;
          ctx.fillRect(0, 0, bw, bh);

          // Header label
          ctx.fillStyle = verified ? accent : (dark ? 'rgba(245,245,247,0.62)' : 'rgba(60,60,67,0.66)');
          ctx.font = '700 11.5px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(verified ? 'VERIFIED · ACCESS GRANTED' : 'ENTER 6-DIGIT PASSCODE', lay.cx, lay.cy - lay.cellH * 0.5 - 28);

          for (let i = 0; i < 6; i++) {
            const cxCell = lay.startX + i * (lay.cellW + lay.gap);
            const isFoc = i === focusIdx;
            const hasVal = digits[i] !== '';
            ctx.beginPath();
            ctx.roundRect(cxCell - lay.cellW * 0.5, lay.cy - lay.cellH * 0.5, lay.cellW, lay.cellH, 16);
            ctx.fillStyle = dark ? 'rgba(26,26,34,0.84)' : 'rgba(255,255,255,0.88)';
            ctx.fill();
            ctx.lineWidth = isFoc || verified ? 1.5 : 1;
            ctx.strokeStyle = verified ? accent : (isFoc ? '#007aff' : (dark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.09)'));
            ctx.stroke();

            if (hasVal) {
              ctx.fillStyle = verified ? accent : (dark ? '#f5f5f7' : '#111111');
              ctx.font = '700 24px "SF Mono", ui-monospace, monospace';
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              ctx.fillText(digits[i], cxCell, lay.cy + 1);
            } else {
              ctx.beginPath();
              ctx.arc(cxCell, lay.cy, 3.5, 0, Math.PI * 2);
              ctx.fillStyle = dark ? 'rgba(255,255,255,0.22)' : 'rgba(0,0,0,0.16)';
              ctx.fill();
            }
          }
        });

        const stretchX = 1 + Math.min(0.28, Math.abs(lensX.velocity) * 0.00055);
        surface.render(
          [
            { x: lensX.value, y: lay.cy, w: lay.cellW + 8, h: lay.cellH + 8, r: 19, stretchX },
          ],
          {
            time: elapsed,
            dark,
            refract,
            smoothK,
            dispersion: 0.011,
            tintAlpha: dark ? 0.11 : 0.12,
            accent: verified ? accent : '#007aff',
          }
        );
      });
    `,
  },

  // 21. Obsidian Flight Dynamic Island
  {
    slug: 'apple-glass-flight-island',
    section: 'apple',
    group: 'apple-hardware',
    titleZh: '黑曜石液态灵动岛航班卡片',
    titleEn: 'Obsidian Flight Dynamic Island',
    summaryZh: 'OLED 暗黑灵动岛胶囊借 WebGL2 平滑最小函数液态融合展开为实时航班进度弧（SFO -> TYO）、登机口 B14 与预计抵达时间。',
    summaryEn: 'Dark OLED pill expanding via WebGL2 smooth-min metaball fusion into a live flight progress arc (SFO -> TYO), gate B14, and ETA.',
    tags: ['液态玻璃', '苹果风', 'WebGL2', 'SDF 融合'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '航线高亮色', labelEn: 'Flight Accent', type: 'color', defaultValue: '#38bdf8' },
      { key: 'refract', labelZh: '玻璃折射', labelEn: 'Refraction', type: 'range', defaultValue: 0.046, min: 0.02, max: 0.08, step: 0.002 },
      { key: 'smoothK', labelZh: '灵动岛融合度', labelEn: 'Metaball Blend', type: 'range', defaultValue: 0.044, min: 0.012, max: 0.072, step: 0.002 },
    ],
    designNotes: {
      intentZh: '展示黑曜石 OLED 灵动岛从紧凑伴生圆球到展开航班实时活动卡片的液态融合演变。',
      intentEn: 'Showcases Dynamic Island metaball fusion from compact satellite orb to expanded Live Activity flight telemetry.',
      useCasesZh: ['实时航班/配送 Live Activity 卡片', '顶部通知中心可展开状态岛'],
      useCasesEn: ['Live Activity flight / delivery tracker', 'Expandable top status island'],
      engineeringZh: ['主胶囊与卫星圆球通过 smoothK 实现液态分离与融合', '贝塞尔航线弧与机头朝向实时切线对齐'],
      engineeringEn: ['Primary island and satellite orb split and merge via smoothK', 'Curved flight arc dynamically rotates plane vector along tangent'],
    },
    html: '<canvas id="lg-flight" class="lg-canvas"></canvas>',
    css: '.lg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; }',
    js: `
      const canvas = document.getElementById('lg-flight');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2600);

      let expanded = true;
      let lastIdle = 0;
      const expSpring = new FORMA.Spring(1, { stiffness: 230, damping: 21 });

      canvas.addEventListener('pointerdown', () => {
        idle.markInput();
        expanded = !expanded;
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const { width: w, height: h } = surface.resize();
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#38bdf8');
        const refract = Number(FORMA.params.refract ?? 0.046);
        const smoothK = Number(FORMA.params.smoothK ?? 0.044);

        if (idle.idle && elapsed - lastIdle > 2.8) {
          lastIdle = elapsed;
          expanded = !expanded;
        }

        expSpring.set(expanded ? 1 : 0);
        const ex = expSpring.step(dt);

        const cx = w * 0.5;
        const cy = h * 0.5;
        const pillW = FORMA.lerp(186, Math.min(392, w - 36), ex);
        const pillH = FORMA.lerp(46, 142, ex);
        const pillR = FORMA.lerp(23, 34, ex);
        const satX = FORMA.lerp(cx + 128, cx + pillW * 0.34, ex);
        const satR = FORMA.lerp(21, 12, ex);
        const flightProg = 0.62 + Math.sin(elapsed * 0.5) * 0.14;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#0b0c10';
          ctx.fillRect(0, 0, bw, bh);

          // Subtle OLED horizon glow
          const ag = ctx.createRadialGradient(cx, cy - 10, 20, cx, cy, 230);
          ag.addColorStop(0, 'rgba(56,189,248,0.22)');
          ag.addColorStop(0.6, 'rgba(99,102,241,0.10)');
          ag.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = ag;
          ctx.fillRect(0, 0, bw, bh);

          // Obsidian island shell
          const left = cx - pillW * 0.5;
          const top = cy - pillH * 0.5;
          ctx.beginPath();
          ctx.roundRect(left, top, pillW, pillH, pillR);
          ctx.fillStyle = 'rgba(14,15,20,0.94)';
          ctx.fill();
          ctx.lineWidth = 1;
          ctx.strokeStyle = 'rgba(255,255,255,0.18)';
          ctx.stroke();

          if (ex < 0.45) {
            ctx.save();
            ctx.globalAlpha = FORMA.clamp(1 - ex * 2.4, 0, 1);
            ctx.fillStyle = accent;
            ctx.font = '700 12px "SF Mono", ui-monospace, monospace';
            ctx.textAlign = 'left';
            ctx.textBaseline = 'middle';
            ctx.fillText('NH 7 · SFO', left + 18, cy + 0.5);

            ctx.fillStyle = '#30d158';
            ctx.textAlign = 'right';
            ctx.fillText('2h 18m', left + pillW - 16, cy + 0.5);

            // Satellite gate orb
            ctx.beginPath();
            ctx.arc(satX, cy, satR, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(14,15,20,0.94)';
            ctx.fill();
            ctx.strokeStyle = 'rgba(255,255,255,0.18)';
            ctx.stroke();
            ctx.fillStyle = '#ffffff';
            ctx.font = '700 10.5px "SF Mono", ui-monospace, monospace';
            ctx.textAlign = 'center';
            ctx.fillText('B14', satX, cy + 0.5);
            ctx.restore();
          }

          if (ex > 0.25) {
            ctx.save();
            ctx.globalAlpha = FORMA.smoothstep(0.25, 0.88, ex);

            // Top row: Flight badge + On Time pill
            ctx.textAlign = 'left';
            ctx.textBaseline = 'middle';
            ctx.fillStyle = 'rgba(245,245,247,0.58)';
            ctx.font = '600 11px "SF Mono", ui-monospace, monospace';
            ctx.fillText('ANA NH 7  ·  BOEING 787-9', left + 22, top + 24);

            ctx.fillStyle = '#30d158';
            ctx.textAlign = 'right';
            ctx.font = '700 11px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
            ctx.fillText('● ON TIME · GATE B14', left + pillW - 22, top + 24);

            // Airport codes
            ctx.textAlign = 'left';
            ctx.fillStyle = '#ffffff';
            ctx.font = '700 26px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
            ctx.fillText('SFO', left + 22, cy + 2);

            ctx.textAlign = 'right';
            ctx.fillText('TYO', left + pillW - 22, cy + 2);

            // Flight progress arc between SFO and TYO
            const ax0 = left + 92;
            const ax1 = left + pillW - 92;
            const ay = cy + 8;
            const ctrlY = cy - 26;

            ctx.strokeStyle = 'rgba(255,255,255,0.16)';
            ctx.lineWidth = 2.2;
            ctx.setLineDash([4, 4]);
            ctx.beginPath();
            ctx.moveTo(ax0, ay);
            ctx.quadraticCurveTo(cx, ctrlY, ax1, ay);
            ctx.stroke();
            ctx.setLineDash([]);

            // Completed arc segment
            ctx.strokeStyle = accent;
            ctx.lineWidth = 2.8;
            ctx.beginPath();
            for (let s = 0; s <= 24; s++) {
              const t = (s / 24) * flightProg;
              const px = (1 - t) * (1 - t) * ax0 + 2 * (1 - t) * t * cx + t * t * ax1;
              const py = (1 - t) * (1 - t) * ay + 2 * (1 - t) * t * ctrlY + t * t * ay;
              if (s === 0) ctx.moveTo(px, py);
              else ctx.lineTo(px, py);
            }
            ctx.stroke();

            // Airplane marker along curve
            const t = flightProg;
            const jx = (1 - t) * (1 - t) * ax0 + 2 * (1 - t) * t * cx + t * t * ax1;
            const jy = (1 - t) * (1 - t) * ay + 2 * (1 - t) * t * ctrlY + t * t * ay;
            const tx = 2 * (1 - t) * (cx - ax0) + 2 * t * (ax1 - cx);
            const ty = 2 * (1 - t) * (ctrlY - ay) + 2 * t * (ay - ctrlY);
            ctx.save();
            ctx.translate(jx, jy);
            ctx.rotate(Math.atan2(ty, tx));
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.moveTo(8, 0);
            ctx.lineTo(-5, -5.5);
            ctx.lineTo(-2.5, 0);
            ctx.lineTo(-5, 5.5);
            ctx.closePath();
            ctx.fill();
            ctx.restore();

            // Bottom telemetry row
            ctx.fillStyle = 'rgba(245,245,247,0.56)';
            ctx.font = '600 11px "SF Mono", ui-monospace, monospace';
            ctx.textAlign = 'left';
            ctx.fillText('SAN FRANCISCO', left + 22, top + pillH - 22);
            ctx.fillStyle = accent;
            ctx.textAlign = 'center';
            ctx.fillText('ETA  2h 18m  ·  38,000 ft', cx, top + pillH - 22);
            ctx.fillStyle = 'rgba(245,245,247,0.56)';
            ctx.textAlign = 'right';
            ctx.fillText('TOKYO HANEDA', left + pillW - 22, top + pillH - 22);
            ctx.restore();
          }
        });

        surface.render(
          [
            { x: cx, y: cy, w: pillW, h: pillH, r: pillR },
            { x: satX, y: cy, r: satR, circle: true },
          ],
          {
            time: elapsed,
            dark: true,
            refract,
            smoothK,
            dispersion: 0.009,
            tintAlpha: 0.12,
            accent,
          }
        );
      });
    `,
  },

  // 22. Liquid Glass Magnifying Dock
  {
    slug: 'apple-glass-dock',
    section: 'apple',
    group: 'apple-hardware',
    titleZh: '液态玻璃放大 Dock 栏',
    titleEn: 'Liquid Glass Magnifying Dock',
    summaryZh: '经典 macOS/iOS 磨砂玻璃 Dock 栏，内置 7 枚矢量应用图标、抛物线指针近邻放大波形与 WebGL2 跟随折射透镜。',
    summaryEn: 'Signature macOS/iOS frosted glass dock with parabolic cursor-proximity icon magnification and WebGL2 refractive glass lens shimmer.',
    tags: ['液态玻璃', '苹果风', 'WebGL2', '光学放大镜'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '透镜光晕色', labelEn: 'Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'refract', labelZh: '玻璃折射', labelEn: 'Refraction', type: 'range', defaultValue: 0.046, min: 0.02, max: 0.08, step: 0.002 },
      { key: 'magnify', labelZh: '最大放大倍率', labelEn: 'Magnification', type: 'range', defaultValue: 1.48, min: 1.15, max: 1.75, step: 0.02 },
    ],
    designNotes: {
      intentZh: '以弹簧插值的抛物线近邻放大函数叠加 WebGL2 折射光斑，打造标志性的 Apple 液态玻璃 Dock。',
      intentEn: 'Combines smooth parabolic cursor magnification with a tracking WebGL2 Liquid Glass lens.',
      useCasesZh: ['桌面级主导航应用 Dock', '富媒体创作工具底部快捷工具栏'],
      useCasesEn: ['Desktop-grade app navigation dock', 'Creative studio quick-tool launcher'],
      engineeringZh: ['7 枚全矢量 Canvas2D 应用图标零外部图片依赖', '点击图标触发经典 macOS 弹跳回弹反馈'],
      engineeringEn: ['7 handcrafted Canvas2D vector app icons with zero external assets', 'Clicking an icon triggers a spring-driven macOS dock bounce'],
    },
    html: '<canvas id="lg-dock" class="lg-canvas"></canvas>',
    css: '.lg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; }',
    js: `
      const canvas = document.getElementById('lg-dock');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2200);

      const APPS = [
        { id: 'finder', name: 'Finder', c1: '#38bdf8', c2: '#0284c7' },
        { id: 'safari', name: 'Safari', c1: '#60a5fa', c2: '#2563eb' },
        { id: 'msg', name: 'Messages', c1: '#4ade80', c2: '#16a34a' },
        { id: 'photos', name: 'Photos', c1: '#fb7185', c2: '#f59e0b' },
        { id: 'music', name: 'Music', c1: '#f43f5e', c2: '#e11d48' },
        { id: 'term', name: 'Terminal', c1: '#3f3f46', c2: '#18181b' },
        { id: 'gear', name: 'Settings', c1: '#a1a1aa', c2: '#52525b' },
      ];

      let cursorX = 0;
      let cursorActive = false;
      const bounceSprings = APPS.map(() => new FORMA.Spring(0, { stiffness: 320, damping: 14 }));
      const scaleSprings = APPS.map(() => new FORMA.Spring(1, { stiffness: 280, damping: 22 }));
      const lensX = new FORMA.Spring(0, { stiffness: 260, damping: 24 });
      let inited = false;

      function getLayout(w, h) {
        const dockW = Math.min(436, w - 32);
        const dockH = 74;
        const cx = w * 0.5;
        const cy = h * 0.56;
        const slot = (dockW - 28) / APPS.length;
        const startX = cx - (dockW - 28) * 0.5 + slot * 0.5;
        return { dockW, dockH, cx, cy, slot, startX };
      }

      canvas.addEventListener('pointermove', (e) => {
        const r = canvas.getBoundingClientRect();
        cursorX = e.clientX - r.left;
        cursorActive = true;
        idle.markInput();
      });
      canvas.addEventListener('pointerleave', () => { cursorActive = false; });
      canvas.addEventListener('pointerdown', (e) => {
        const r = canvas.getBoundingClientRect();
        const px = e.clientX - r.left;
        const lay = getLayout(r.width, r.height);
        idle.markInput();
        const idx = FORMA.clamp(Math.floor((px - (lay.cx - lay.dockW * 0.5 + 14)) / lay.slot), 0, APPS.length - 1);
        bounceSprings[idx].impulse(-190);
      });

      function drawAppGlyph(ctx, id, size) {
        ctx.strokeStyle = '#ffffff';
        ctx.fillStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        const r = size * 0.25;
        if (id === 'finder') {
          ctx.beginPath();
          ctx.arc(-r * 0.45, -r * 0.25, 1.8, 0, Math.PI * 2);
          ctx.arc(r * 0.45, -r * 0.25, 1.8, 0, Math.PI * 2);
          ctx.fill();
          ctx.beginPath();
          ctx.arc(0, r * 0.1, r * 0.65, 0.15 * Math.PI, 0.85 * Math.PI);
          ctx.stroke();
        } else if (id === 'safari') {
          ctx.beginPath();
          ctx.arc(0, 0, r * 0.95, 0, Math.PI * 2);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(-r * 0.45, r * 0.45);
          ctx.lineTo(r * 0.55, -r * 0.55);
          ctx.stroke();
        } else if (id === 'msg') {
          ctx.beginPath();
          ctx.ellipse(0, -1, r * 0.95, r * 0.72, 0, 0, Math.PI * 2);
          ctx.fill();
        } else if (id === 'photos') {
          for (let k = 0; k < 6; k++) {
            const a = (k * Math.PI) / 3;
            ctx.beginPath();
            ctx.arc(Math.cos(a) * r * 0.42, Math.sin(a) * r * 0.42, r * 0.34, 0, Math.PI * 2);
            ctx.globalAlpha = 0.82;
            ctx.fill();
          }
          ctx.globalAlpha = 1;
        } else if (id === 'music') {
          ctx.beginPath();
          ctx.moveTo(-r * 0.35, r * 0.55);
          ctx.lineTo(-r * 0.35, -r * 0.55);
          ctx.lineTo(r * 0.55, -r * 0.75);
          ctx.lineTo(r * 0.55, r * 0.35);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(-r * 0.55, r * 0.55, 3, 0, Math.PI * 2);
          ctx.arc(r * 0.35, r * 0.35, 3, 0, Math.PI * 2);
          ctx.fill();
        } else if (id === 'term') {
          ctx.beginPath();
          ctx.moveTo(-r * 0.65, -r * 0.35);
          ctx.lineTo(-r * 0.15, 0);
          ctx.lineTo(-r * 0.65, r * 0.35);
          ctx.moveTo(0, r * 0.38);
          ctx.lineTo(r * 0.6, r * 0.38);
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, r * 0.5, 0, Math.PI * 2);
          ctx.stroke();
          for (let k = 0; k < 8; k++) {
            const a = (k * Math.PI) / 4;
            ctx.beginPath();
            ctx.moveTo(Math.cos(a) * r * 0.68, Math.sin(a) * r * 0.68);
            ctx.lineTo(Math.cos(a) * r * 0.96, Math.sin(a) * r * 0.96);
            ctx.stroke();
          }
        }
      }

      FORMA.createLoop(({ dt, elapsed }) => {
        const { width: w, height: h } = surface.resize();
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#007aff');
        const refract = Number(FORMA.params.refract ?? 0.046);
        const maxMag = Number(FORMA.params.magnify ?? 1.48);
        const lay = getLayout(w, h);

        const virtualX = lay.cx + Math.sin(elapsed * 1.15) * (lay.dockW * 0.38);
        const px = idle.idle ? virtualX : (cursorActive ? cursorX : lay.cx);

        if (!inited) {
          lensX.snap(px);
          inited = true;
        } else {
          lensX.set(px);
        }
        lensX.step(dt);

        let focusedIdx = 0;
        let bestDist = Infinity;
        for (let i = 0; i < APPS.length; i++) {
          const ix = lay.startX + i * lay.slot;
          const dist = Math.abs(px - ix);
          if (dist < bestDist) {
            bestDist = dist;
            focusedIdx = i;
          }
          const influence = Math.max(0, 1 - dist / (lay.slot * 2.1));
          const mag = 1 + (maxMag - 1) * (influence * influence);
          scaleSprings[i].set(mag);
          scaleSprings[i].step(dt);
          bounceSprings[i].set(0);
          bounceSprings[i].step(dt);
        }

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#f4f5f8';
          ctx.fillRect(0, 0, bw, bh);

          // Wallpaper ambient horizon
          const g1 = ctx.createRadialGradient(bw * 0.3, bh * 0.32, 10, bw * 0.3, bh * 0.32, bw * 0.45);
          g1.addColorStop(0, dark ? 'rgba(56,189,248,0.24)' : 'rgba(56,189,248,0.2)');
          g1.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = g1;
          ctx.fillRect(0, 0, bw, bh);

          const g2 = ctx.createRadialGradient(bw * 0.72, bh * 0.42, 10, bw * 0.72, bh * 0.42, bw * 0.42);
          g2.addColorStop(0, dark ? 'rgba(244,63,94,0.22)' : 'rgba(251,113,133,0.16)');
          g2.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = g2;
          ctx.fillRect(0, 0, bw, bh);

          // Focused app floating tooltip
          const fx = lay.startX + focusedIdx * lay.slot;
          const tipY = lay.cy - 68;
          ctx.beginPath();
          ctx.roundRect(fx - 42, tipY - 13, 84, 26, 13);
          ctx.fillStyle = dark ? 'rgba(28,28,34,0.88)' : 'rgba(255,255,255,0.9)';
          ctx.fill();
          ctx.fillStyle = dark ? '#f5f5f7' : '#111111';
          ctx.font = '600 11px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(APPS[focusedIdx].name, fx, tipY + 0.5);

          // Dock frosted glass deck
          ctx.beginPath();
          ctx.roundRect(lay.cx - lay.dockW * 0.5, lay.cy - lay.dockH * 0.5, lay.dockW, lay.dockH, 24);
          ctx.fillStyle = dark ? 'rgba(26,26,34,0.78)' : 'rgba(255,255,255,0.74)';
          ctx.fill();
          ctx.lineWidth = 1;
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.18)' : 'rgba(255,255,255,0.9)';
          ctx.stroke();

          // 7 magnified app icons
          const baseIcon = Math.min(44, lay.slot - 8);
          for (let i = 0; i < APPS.length; i++) {
            const app = APPS[i];
            const sc = scaleSprings[i].value;
            const sz = baseIcon * sc;
            const ix = lay.startX + i * lay.slot;
            const lift = (sc - 1) * 28;
            const iy = lay.cy - lift + bounceSprings[i].value;

            ctx.save();
            ctx.translate(ix, iy);
            const ig = ctx.createLinearGradient(-sz * 0.5, -sz * 0.5, sz * 0.5, sz * 0.5);
            ig.addColorStop(0, app.c1);
            ig.addColorStop(1, app.c2);
            ctx.beginPath();
            ctx.roundRect(-sz * 0.5, -sz * 0.5, sz, sz, sz * 0.24);
            ctx.fillStyle = ig;
            ctx.fill();
            drawAppGlyph(ctx, app.id, sz);
            ctx.restore();

            // Active indicator dot for first 3 apps
            if (i < 3) {
              ctx.beginPath();
              ctx.arc(ix, lay.cy + lay.dockH * 0.5 - 6, 2.2, 0, Math.PI * 2);
              ctx.fillStyle = dark ? 'rgba(255,255,255,0.75)' : 'rgba(28,28,30,0.55)';
              ctx.fill();
            }
          }
        });

        surface.render(
          [
            { x: lay.cx, y: lay.cy, w: lay.dockW, h: lay.dockH, r: 24 },
            { x: FORMA.clamp(lensX.value, lay.startX, lay.startX + (APPS.length - 1) * lay.slot), y: lay.cy - 8, r: 30, circle: true },
          ],
          {
            time: elapsed,
            dark,
            refract,
            smoothK: 0.028,
            dispersion: 0.0095,
            tintAlpha: dark ? 0.11 : 0.12,
            accent,
          }
        );
      });
    `,
  },

  // 23. Magnetic Rotary Dial
  {
    slug: 'apple-glass-rotary-dial',
    section: 'apple',
    group: 'apple-hardware',
    titleZh: '液态玻璃磁吸旋钮',
    titleEn: 'Magnetic Rotary Dial',
    summaryZh: '圆形磨砂硬件旋钮支持真实角向拖拽追踪、惯性滑行、36 道放射刻度点亮与 12 档磁吸刻度吸附。',
    summaryEn: 'Circular frosted hardware knob with angular pointer tracking, inertia coasting, radial tick illumination, and tactile notch snap.',
    tags: ['液态玻璃', '苹果风', 'WebGL2', '光学晶球'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '刻度点亮色', labelEn: 'Dial Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'refract', labelZh: '晶球折射', labelEn: 'Refraction', type: 'range', defaultValue: 0.056, min: 0.02, max: 0.09, step: 0.002 },
      { key: 'detents', labelZh: '磁吸档位数', labelEn: 'Detent Stops', type: 'range', defaultValue: 12, min: 6, max: 24, step: 2 },
    ],
    designNotes: {
      intentZh: '以圆形物理光学晶球诠释高端音频与温控硬件旋钮的角向惯性与刻度磁吸。',
      intentEn: 'Translates tactile hardware rotary encoders into a refractive crystal knob with angular inertia and notch snap.',
      useCasesZh: ['恒温器与智能家居旋钮', '合成器滤波与音量硬件模拟盘'],
      useCasesEn: ['Smart thermostat rotary control', 'Audio synthesizer & hardware gain dial'],
      engineeringZh: ['atan2 连续角向追踪并计算释放瞬时角速度', 'FORMA.magneticSnap 实现均匀磁吸挡位'],
      engineeringEn: ['Continuous atan2 angular tracking with coasting inertia', 'FORMA.magneticSnap snaps smoothly to discrete radial detents'],
    },
    html: '<canvas id="lg-rotary" class="lg-canvas"></canvas>',
    css: '.lg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: grab; touch-action: none; }',
    js: `
      const canvas = document.getElementById('lg-rotary');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2500);

      let normVal = 0.62;
      let dragging = false;
      let prevAng = 0;
      let angVel = 0;
      const valSpring = new FORMA.Spring(0.62, { stiffness: 220, damping: 20 });

      function getPointerAngle(e) {
        const r = canvas.getBoundingClientRect();
        return Math.atan2(e.clientY - (r.top + r.height * 0.5), e.clientX - (r.left + r.width * 0.5));
      }

      canvas.addEventListener('pointerdown', (e) => {
        canvas.setPointerCapture(e.pointerId);
        idle.markInput();
        dragging = true;
        prevAng = getPointerAngle(e);
        angVel = 0;
      });
      canvas.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const a = getPointerAngle(e);
        let da = a - prevAng;
        if (da > Math.PI) da -= Math.PI * 2;
        if (da < -Math.PI) da += Math.PI * 2;
        prevAng = a;
        normVal = FORMA.clamp(normVal + da / (Math.PI * 1.5), 0, 1);
        angVel = da * 14;
        valSpring.set(normVal);
      });
      canvas.addEventListener('pointerup', () => {
        if (!dragging) return;
        dragging = false;
        normVal = FORMA.clamp(normVal + angVel * 0.04, 0, 1);
        const detents = Math.max(4, Number(FORMA.params.detents ?? 12));
        const stops = Array.from({ length: detents + 1 }, (_, i) => i / detents);
        normVal = FORMA.magneticSnap(normVal, stops, 0.5 / detents, 0.85);
        valSpring.set(normVal);
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const { width: w, height: h } = surface.resize();
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#007aff');
        const refract = Number(FORMA.params.refract ?? 0.056);
        const detents = Math.max(4, Number(FORMA.params.detents ?? 12));

        if (idle.idle) {
          const raw = 0.5 + Math.sin(elapsed * 0.9) * 0.38;
          const stops = Array.from({ length: detents + 1 }, (_, i) => i / detents);
          valSpring.set(FORMA.magneticSnap(raw, stops, 0.42 / detents, 0.72));
        }

        const v = FORMA.clamp(valSpring.step(dt), 0, 1);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const knobR = Math.min(68, Math.min(w, h) * 0.25);
        const startA = Math.PI * 0.75;
        const sweepA = Math.PI * 1.5;
        const curA = startA + v * sweepA;
        const pipX = cx + Math.cos(curA) * (knobR - 16);
        const pipY = cy + Math.sin(curA) * (knobR - 16);

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#f4f5f8';
          ctx.fillRect(0, 0, bw, bh);

          // Soft halo
          const ag = ctx.createRadialGradient(pipX, pipY, 8, cx, cy, knobR * 2.1);
          ag.addColorStop(0, dark ? 'rgba(10,132,255,0.24)' : 'rgba(0,122,255,0.16)');
          ag.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = ag;
          ctx.fillRect(0, 0, bw, bh);

          // 36 radial ticks
          const ticks = 36;
          for (let i = 0; i <= ticks; i++) {
            const t = i / ticks;
            const a = startA + t * sweepA;
            const lit = t <= v + 0.005;
            const isMajor = i % 6 === 0;
            const r1 = knobR + 12;
            const r2 = knobR + (isMajor ? 24 : 19);
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
            ctx.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2);
            ctx.strokeStyle = lit ? accent : (dark ? 'rgba(255,255,255,0.16)' : 'rgba(0,0,0,0.12)');
            ctx.lineWidth = isMajor ? 2.4 : 1.5;
            ctx.lineCap = 'round';
            ctx.stroke();
          }

          // Knob body
          ctx.beginPath();
          ctx.arc(cx, cy, knobR, 0, Math.PI * 2);
          ctx.fillStyle = dark ? 'rgba(26,26,34,0.88)' : 'rgba(255,255,255,0.9)';
          ctx.fill();
          ctx.lineWidth = 1;
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.18)' : 'rgba(0,0,0,0.08)';
          ctx.stroke();

          // Indicator pip on rim
          ctx.beginPath();
          ctx.arc(pipX, pipY, 5.5, 0, Math.PI * 2);
          ctx.fillStyle = accent;
          ctx.fill();

          // Center readout
          const temp = (18 + v * 10).toFixed(1);
          ctx.fillStyle = dark ? '#f5f5f7' : '#111111';
          ctx.font = '700 24px "SF Mono", ui-monospace, monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(temp + '°', cx, cy - 2);

          ctx.fillStyle = dark ? 'rgba(245,245,247,0.48)' : 'rgba(60,60,67,0.56)';
          ctx.font = '600 9.5px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          ctx.fillText(Math.round(v * 100) + '% OUTPUT', cx, cy + 20);
        });

        surface.render(
          [
            { x: cx, y: cy, r: knobR + 2, circle: true },
            { x: pipX, y: pipY, r: 12, circle: true },
          ],
          {
            time: elapsed,
            dark,
            refract,
            smoothK: 0.022,
            dispersion: 0.0115,
            tintAlpha: dark ? 0.12 : 0.13,
            accent,
          }
        );
      });
    `,
  },

  // 24. Spatial Titanium Floating Pass (usesWebGL: false)
  {
    slug: 'apple-glass-spatial-tilt',
    section: 'apple',
    group: 'apple-hardware',
    titleZh: '苹果液态玻璃空间钛金悬浮通行卡',
    titleEn: 'Spatial Titanium Floating Pass',
    summaryZh: '3D 指针倾斜磨砂钛金通行卡，具备随视角流动的定向高光镜面、深度分层序列号排版与拉丝金属芯片。',
    summaryEn: '3D pointer-tilting frosted titanium card with directional specular sheen, depth-layered serial typography, and metallic chip.',
    tags: ['液态玻璃', '苹果风', '苹果灰'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: false,
    params: [
      { key: 'accent', labelZh: '钛金折射高光', labelEn: 'Sheen Accent', type: 'color', defaultValue: '#38bdf8' },
      { key: 'tiltMax', labelZh: '最大倾角', labelEn: 'Max Tilt', type: 'range', defaultValue: 16, min: 6, max: 26, step: 1, unit: '°' },
      { key: 'cardLabel', labelZh: '卡面标题', labelEn: 'Pass Title', type: 'text', defaultValue: 'APPLE PARK PASS' },
    ],
    designNotes: {
      intentZh: '纯 CSS 3D 透视与多层视差结合动态方向镜面高光，呈现五级钛金与磨砂玻璃融合的实体质感。',
      intentEn: 'Pure CSS 3D perspective with multi-depth parallax and directional specular sheen inspired by Grade 5 Titanium.',
      useCasesZh: ['数字钱包通行证与会员实体卡', '硬件产品展示 3D 悬浮信息牌'],
      useCasesEn: ['Digital wallet pass and membership card', '3D floating hardware spec badge'],
      engineeringZh: ['双轴弹簧平滑阻尼驱动 rotateX/rotateY 与高光坐标', '静止时自动执行缓慢 8 字形空间浮游'],
      engineeringEn: ['Dual springs damp rotateX/rotateY and specular gradient coordinates', 'Idle executes a refined orbital figure-eight spatial float'],
    },
    html: `
      <div class="ti-scene" id="ti-scene">
        <div class="ti-card" id="ti-card">
          <div class="ti-sheen" id="ti-sheen"></div>
          <div class="ti-rim"></div>
          <div class="ti-top">
            <div class="ti-chip">
              <span></span><span></span><span></span><span></span>
            </div>
            <div class="ti-badge">GRADE 5 · TI</div>
          </div>
          <div class="ti-mid">
            <div class="ti-title" id="ti-title">APPLE PARK PASS</div>
            <div class="ti-sub">SPATIAL ACCESS · CUPERTINO</div>
          </div>
          <div class="ti-bot">
            <div class="ti-serial mono">AP-2026-0842</div>
            <div class="ti-nfc">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round">
                <path d="M8 15a5 5 0 0 1 0-6"/><path d="M12 18a9 9 0 0 1 0-12"/><path d="M16 21a13 13 0 0 1 0-18"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
    `,
    css: `
      .ti-scene {
        perspective: 980px;
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: grab;
        background: radial-gradient(circle at 30% 28%, rgba(56,189,248,0.14), transparent 52%),
                    radial-gradient(circle at 75% 74%, rgba(142,142,147,0.16), transparent 52%);
      }
      .ti-card {
        position: relative;
        width: min(336px, calc(100vw - 64px));
        height: 202px;
        border-radius: 24px;
        padding: 22px 24px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        transform-style: preserve-3d;
        background: linear-gradient(135deg, rgba(255,255,255,0.78) 0%, rgba(226,229,236,0.72) 48%, rgba(198,202,212,0.76) 100%);
        backdrop-filter: blur(22px) saturate(160%);
        -webkit-backdrop-filter: blur(22px) saturate(160%);
        border: 1px solid rgba(255,255,255,0.88);
        box-shadow: 0 22px 46px -14px rgba(15,23,42,0.22), inset 0 1px 0 rgba(255,255,255,0.95);
        color: #1d1d1f;
        overflow: hidden;
        will-change: transform;
      }
      [data-theme="dark"] .ti-card {
        background: linear-gradient(135deg, rgba(64,66,76,0.78) 0%, rgba(34,36,44,0.84) 52%, rgba(22,23,28,0.9) 100%);
        border: 1px solid rgba(255,255,255,0.22);
        box-shadow: 0 28px 54px -14px rgba(0,0,0,0.72), inset 0 1px 0 rgba(255,255,255,0.28);
        color: #f5f5f7;
      }
      .ti-sheen {
        position: absolute;
        inset: -40%;
        pointer-events: none;
        mix-blend-mode: overlay;
        opacity: 0.85;
      }
      .ti-rim {
        position: absolute;
        inset: 0;
        border-radius: 24px;
        pointer-events: none;
        background: repeating-linear-gradient(115deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 1px, transparent 1px, transparent 4px);
      }
      .ti-top, .ti-mid, .ti-bot {
        position: relative;
        z-index: 2;
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .ti-mid {
        flex-direction: column;
        align-items: flex-start;
        gap: 4px;
        transform: translateZ(26px);
      }
      .ti-chip {
        width: 42px;
        height: 30px;
        border-radius: 7px;
        background: linear-gradient(145deg, #e5e7eb, #a1a1aa 55%, #f4f4f5);
        border: 1px solid rgba(0,0,0,0.16);
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 2px;
        padding: 4px;
        box-shadow: inset 0 1px 1px rgba(255,255,255,0.7);
      }
      .ti-chip span {
        border-radius: 2px;
        border: 0.8px solid rgba(0,0,0,0.22);
      }
      .ti-badge {
        font-size: 10px;
        font-weight: 700;
        letter-spacing: 0.14em;
        padding: 5px 10px;
        border-radius: 999px;
        background: rgba(120,120,128,0.14);
        border: 1px solid rgba(120,120,128,0.22);
      }
      .ti-title {
        font-size: 17px;
        font-weight: 700;
        letter-spacing: 0.08em;
      }
      .ti-sub {
        font-size: 10.5px;
        font-weight: 600;
        letter-spacing: 0.12em;
        opacity: 0.56;
      }
      .ti-serial {
        font-size: 13px;
        font-weight: 600;
        letter-spacing: 0.1em;
        opacity: 0.82;
      }
      .ti-nfc {
        opacity: 0.72;
      }
    `,
    js: `
      const scene = document.getElementById('ti-scene');
      const card = document.getElementById('ti-card');
      const sheen = document.getElementById('ti-sheen');
      const titleEl = document.getElementById('ti-title');
      const idle = FORMA.createIdleController(scene, 2400);

      const rx = new FORMA.Spring(0, { stiffness: 200, damping: 20 });
      const ry = new FORMA.Spring(0, { stiffness: 200, damping: 20 });
      const press = new FORMA.Spring(1, { stiffness: 320, damping: 20 });

      function updateFromPointer(e) {
        const r = scene.getBoundingClientRect();
        const nx = FORMA.clamp(((e.clientX - r.left) / Math.max(1, r.width) - 0.5) * 2, -1, 1);
        const ny = FORMA.clamp(((e.clientY - r.top) / Math.max(1, r.height) - 0.5) * 2, -1, 1);
        const maxDeg = Number(FORMA.params.tiltMax ?? 16);
        ry.set(nx * maxDeg);
        rx.set(-ny * maxDeg);
      }

      scene.addEventListener('pointermove', (e) => {
        idle.markInput();
        updateFromPointer(e);
      });
      scene.addEventListener('pointerdown', (e) => {
        idle.markInput();
        press.set(0.965);
        updateFromPointer(e);
      });
      window.addEventListener('pointerup', () => { press.set(1); });
      scene.addEventListener('pointerleave', () => {
        rx.set(0);
        ry.set(0);
        press.set(1);
      });

      FORMA.onUpdate(() => {
        const txt = String(FORMA.params.cardLabel || 'APPLE PARK PASS');
        titleEl.textContent = txt.slice(0, 22).toUpperCase();
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const maxDeg = Number(FORMA.params.tiltMax ?? 16);
        const accent = String(FORMA.params.accent || '#38bdf8');
        const txt = String(FORMA.params.cardLabel || 'APPLE PARK PASS');
        if (titleEl.textContent !== txt.slice(0, 22).toUpperCase()) {
          titleEl.textContent = txt.slice(0, 22).toUpperCase();
        }

        if (idle.idle) {
          ry.set(Math.sin(elapsed * 1.15) * maxDeg * 0.72);
          rx.set(Math.cos(elapsed * 0.85) * maxDeg * 0.55);
        }

        const curRx = rx.step(dt);
        const curRy = ry.step(dt);
        const sc = press.step(dt);

        card.style.transform = 'rotateX(' + curRx.toFixed(2) + 'deg) rotateY(' + curRy.toFixed(2) + 'deg) scale(' + sc.toFixed(4) + ')';

        const gx = 50 + (curRy / Math.max(1, maxDeg)) * 34;
        const gy = 50 - (curRx / Math.max(1, maxDeg)) * 34;
        sheen.style.background =
          'radial-gradient(circle at ' + gx.toFixed(1) + '% ' + gy.toFixed(1) + '%, rgba(255,255,255,0.78) 0%, ' +
          accent + '44 26%, transparent 62%)';
      });
    `,
  },

  // 25. macOS Split Sidebar Resizer (usesWebGL: false)
  {
    slug: 'apple-glass-split-sidebar',
    section: 'apple',
    group: 'apple-hardware',
    titleZh: '苹果液态玻璃分栏边栏拖拽器',
    titleEn: 'macOS Split Sidebar Resizer',
    summaryZh: '半透明 macOS 玻璃窗口配响应式中轴拖拽柄，支持磁吸停靠折叠图标栏 / 标准 / 宽栏三档，并显示实时宽度徽章。',
    summaryEn: 'Translucent macOS window with a responsive glass drag handle snapping magnetically to collapsed, default, and wide detents.',
    tags: ['液态玻璃', '苹果风'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: false,
    params: [
      { key: 'accent', labelZh: '拖拽柄高亮', labelEn: 'Handle Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'snapStrength', labelZh: '磁吸强度', labelEn: 'Snap Strength', type: 'range', defaultValue: 0.78, min: 0.2, max: 0.95, step: 0.05 },
      { key: 'glassBlur', labelZh: '毛玻璃模糊', labelEn: 'Glass Blur', type: 'range', defaultValue: 20, min: 6, max: 32, step: 2, unit: 'px' },
    ],
    designNotes: {
      intentZh: '演绎 macOS 液态玻璃分栏窗口的边栏磁吸折叠与流畅宽度微调。',
      intentEn: 'Demonstrates macOS translucent split-view sidebar resizing with three magnetic width detents.',
      useCasesZh: ['桌面端多栏工作台与笔记应用', 'IDE/设计工具侧边检查器拖拽分隔线'],
      useCasesEn: ['Desktop split-view workspace and notes apps', 'IDE and design inspector resizable divider'],
      engineeringZh: ['setPointerCapture 保障高速拖拽不丢焦', '接近 54px 自动折叠为极简图标轨'],
      engineeringEn: ['setPointerCapture guarantees smooth high-velocity drags', 'Automatically transitions to icon-only rail near 54px detent'],
    },
    html: `
      <div class="mac-win" id="mac-win">
        <aside class="mac-side" id="mac-side">
          <div class="mac-lights">
            <span class="dot r"></span><span class="dot y"></span><span class="dot g"></span>
          </div>
          <nav class="mac-nav">
            <div class="nav-row active"><i class="ic ic-b"></i><span class="lbl">Notes</span><span class="cnt mono">14</span></div>
            <div class="nav-row"><i class="ic ic-p"></i><span class="lbl">Design</span><span class="cnt mono">8</span></div>
            <div class="nav-row"><i class="ic ic-g"></i><span class="lbl">Projects</span><span class="cnt mono">5</span></div>
            <div class="nav-row"><i class="ic ic-a"></i><span class="lbl">Archive</span><span class="cnt mono">21</span></div>
          </nav>
        </aside>
        <div class="mac-handle" id="mac-handle" title="Drag to resize">
          <div class="handle-pill"></div>
        </div>
        <main class="mac-main">
          <div class="main-head">
            <div class="main-title">Liquid Glass Spec</div>
            <div class="width-pill mono" id="width-pill">138 px</div>
          </div>
          <div class="main-grid">
            <div class="mini-card">
              <div class="mc-bar"></div>
              <div class="mc-line"></div>
              <div class="mc-line short"></div>
            </div>
            <div class="mini-card">
              <div class="mc-bar alt"></div>
              <div class="mc-line"></div>
              <div class="mc-line short"></div>
            </div>
          </div>
          <div class="detent-bar">
            <button type="button" class="det-btn" data-w="54">Rail</button>
            <button type="button" class="det-btn" data-w="138">Default</button>
            <button type="button" class="det-btn" data-w="194">Wide</button>
          </div>
        </main>
      </div>
    `,
    css: `
      .mac-win {
        width: min(442px, calc(100vw - 40px));
        height: 256px;
        border-radius: 22px;
        display: flex;
        overflow: hidden;
        background: var(--glass-bg);
        border: 1px solid var(--line-strong);
        box-shadow: 0 22px 48px -16px rgba(0,0,0,0.18), inset 0 1px 0 var(--glass-border);
        backdrop-filter: blur(20px) saturate(160%);
        -webkit-backdrop-filter: blur(20px) saturate(160%);
      }
      .mac-side {
        width: 138px;
        flex-shrink: 0;
        padding: 14px 10px;
        display: flex;
        flex-direction: column;
        gap: 14px;
        background: rgba(120,120,128,0.08);
        overflow: hidden;
      }
      .mac-lights {
        display: flex;
        gap: 6px;
        padding-left: 4px;
      }
      .dot { width: 10px; height: 10px; border-radius: 50%; display: inline-block; }
      .dot.r { background: #ff5f57; }
      .dot.y { background: #febc2e; }
      .dot.g { background: #28c840; }
      .mac-nav { display: flex; flex-direction: column; gap: 5px; }
      .nav-row {
        height: 32px;
        border-radius: 10px;
        padding: 0 9px;
        display: flex;
        align-items: center;
        gap: 9px;
        font-size: 12px;
        font-weight: 500;
        color: var(--ink-2);
        white-space: nowrap;
      }
      .nav-row.active {
        background: var(--card-bg);
        color: var(--ink);
        font-weight: 600;
        box-shadow: 0 2px 6px rgba(0,0,0,0.06);
      }
      .ic { width: 14px; height: 14px; border-radius: 4px; flex-shrink: 0; }
      .ic-b { background: #007aff; }
      .ic-p { background: #5856d6; }
      .ic-g { background: #34c759; }
      .ic-a { background: #ff9500; }
      .cnt { margin-left: auto; font-size: 10.5px; opacity: 0.6; }
      .mac-side.collapsed .lbl, .mac-side.collapsed .cnt { opacity: 0; pointer-events: none; }
      .mac-handle {
        width: 14px;
        flex-shrink: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: col-resize;
        touch-action: none;
        background: transparent;
        position: relative;
      }
      .mac-handle::before {
        content: "";
        position: absolute;
        top: 0; bottom: 0; left: 50%;
        width: 1px;
        background: var(--line);
      }
      .handle-pill {
        width: 4px;
        height: 44px;
        border-radius: 99px;
        background: var(--line-strong);
        transition: background-color 160ms, transform 160ms;
        position: relative;
        z-index: 2;
      }
      .mac-handle:hover .handle-pill, .mac-handle.dragging .handle-pill {
        background: var(--accent);
        transform: scaleX(1.35) scaleY(1.12);
      }
      .mac-main {
        flex: 1;
        min-width: 0;
        padding: 16px 16px 14px 10px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        background: var(--card-bg);
      }
      .main-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }
      .main-title {
        font-size: 13.5px;
        font-weight: 700;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .width-pill {
        font-size: 10.5px;
        font-weight: 700;
        padding: 3px 8px;
        border-radius: 99px;
        background: rgba(0,122,255,0.12);
        color: var(--accent);
        flex-shrink: 0;
      }
      .main-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 10px;
      }
      .mini-card {
        padding: 12px;
        border-radius: 14px;
        background: var(--card-surface);
        border: 1px solid var(--line);
        display: flex;
        flex-direction: column;
        gap: 7px;
      }
      .mc-bar { height: 22px; border-radius: 7px; background: linear-gradient(90deg, var(--accent), #38bdf8); opacity: 0.85; }
      .mc-bar.alt { background: linear-gradient(90deg, #5856d6, #a855f7); }
      .mc-line { height: 6px; border-radius: 3px; background: var(--line-strong); }
      .mc-line.short { width: 64%; }
      .detent-bar {
        display: flex;
        gap: 6px;
      }
      .det-btn {
        flex: 1;
        height: 26px;
        border-radius: 8px;
        border: 1px solid var(--line);
        background: var(--card-surface);
        color: var(--ink-2);
        font-size: 10.5px;
        font-weight: 600;
        cursor: pointer;
      }
      .det-btn.active {
        border-color: var(--accent);
        color: var(--accent);
      }
    `,
    js: `
      const winEl = document.getElementById('mac-win');
      const sideEl = document.getElementById('mac-side');
      const handleEl = document.getElementById('mac-handle');
      const widthPill = document.getElementById('width-pill');
      const detBtns = Array.from(winEl.querySelectorAll('.det-btn'));
      const idle = FORMA.createIdleController(winEl, 2500);

      const DETENTS = [54, 138, 194];
      let dragging = false;
      let startX = 0;
      let startW = 138;
      const wSpring = new FORMA.Spring(138, { stiffness: 280, damping: 24 });

      handleEl.addEventListener('pointerdown', (e) => {
        handleEl.setPointerCapture(e.pointerId);
        idle.markInput();
        dragging = true;
        handleEl.classList.add('dragging');
        startX = e.clientX;
        startW = wSpring.value;
      });
      handleEl.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const raw = FORMA.clamp(startW + (e.clientX - startX), 48, 212);
        const snap = Number(FORMA.params.snapStrength ?? 0.78);
        wSpring.set(FORMA.magneticSnap(raw, DETENTS, 16, snap));
      });
      handleEl.addEventListener('pointerup', () => {
        if (!dragging) return;
        dragging = false;
        handleEl.classList.remove('dragging');
        const cur = wSpring.target;
        let closest = DETENTS[1];
        let best = Infinity;
        for (const d of DETENTS) {
          if (Math.abs(cur - d) < best) { best = Math.abs(cur - d); closest = d; }
        }
        wSpring.set(closest);
      });

      detBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          idle.markInput();
          wSpring.set(Number(btn.dataset.w));
        });
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const blur = Number(FORMA.params.glassBlur ?? 20);
        winEl.style.backdropFilter = 'blur(' + blur + 'px) saturate(160%)';
        winEl.style.webkitBackdropFilter = 'blur(' + blur + 'px) saturate(160%)';

        if (idle.idle) {
          const idx = Math.floor(Math.max(0, elapsed) / 1.8) % DETENTS.length;
          wSpring.set(DETENTS[idx]);
        }

        const cw = wSpring.step(dt);
        sideEl.style.width = cw.toFixed(1) + 'px';
        sideEl.classList.toggle('collapsed', cw < 76);
        widthPill.textContent = Math.round(cw) + ' px';

        detBtns.forEach((btn) => {
          btn.classList.toggle('active', Math.abs(cw - Number(btn.dataset.w)) < 14);
        });
      });
    `,
  },

  // 26. History Undo Timeline Scrub Pill
  {
    slug: 'apple-glass-undo-scrub',
    section: 'apple',
    group: 'apple-hardware',
    titleZh: '苹果液态玻璃历史时间轴胶囊',
    titleEn: 'History Undo Timeline Scrub Pill',
    summaryZh: '可横向搓擦的磨砂历史时间轴胶囊，磁吸穿梭于五个版本快照并伴随刻度触觉光闪与实时版本摘要预览。',
    summaryEn: 'Scrubbable frosted timeline capsule stepping smoothly through version snapshots with tick haptic flash and version preview.',
    tags: ['液态玻璃', '苹果风', 'WebGL2'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '播放头主色', labelEn: 'Scrub Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'refract', labelZh: '透镜折射', labelEn: 'Refraction', type: 'range', defaultValue: 0.048, min: 0.02, max: 0.085, step: 0.002 },
      { key: 'smoothK', labelZh: '融合度', labelEn: 'Blend', type: 'range', defaultValue: 0.024, min: 0.005, max: 0.05, step: 0.002 },
    ],
    designNotes: {
      intentZh: '以类 Time Machine 的横向液态玻璃时间轴胶囊替代隐式的 Cmd+Z，让多步历史回溯可见可触。',
      intentEn: 'Makes multi-step undo tactile and visual via a Time Machine-inspired Liquid Glass scrub capsule.',
      useCasesZh: ['设计工具与文档版本回溯条', '视频剪辑与 AI 生成历史快照切换'],
      useCasesEn: ['Design & document version history scrubber', 'AI generation & media snapshot timeline'],
      engineeringZh: ['跨越每个快照刻度触发脉冲闪环反馈', 'WebGL2 凸面透镜实时折射放大下方时间刻度'],
      engineeringEn: ['Crossing each snapshot notch fires a haptic flash pulse', 'WebGL2 convex playhead lens magnifies underlying timeline ticks'],
    },
    html: '<canvas id="lg-undo" class="lg-canvas"></canvas>',
    css: '.lg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: ew-resize; touch-action: none; }',
    js: `
      const canvas = document.getElementById('lg-undo');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2500);

      const VERSIONS = [
        { ver: 'v1.0', title: 'Initial Wireframe', time: '09:12', diff: '+14 layers' },
        { ver: 'v1.1', title: 'Liquid Glass Shader', time: '10:45', diff: '+RGB disp' },
        { ver: 'v1.2', title: 'Spring Physics Pass', time: '13:20', diff: 'stiff 280' },
        { ver: 'v1.3', title: 'Dark Stage Contrast', time: '15:08', diff: 'OLED +4%' },
        { ver: 'v1.4', title: 'Release Candidate', time: '16:40', diff: 'Verified' },
      ];
      const STOPS = [0, 0.25, 0.5, 0.75, 1.0];

      let dragging = false;
      let lastSnapIdx = 3;
      let tickFlash = 0;
      const scrubSpring = new FORMA.Spring(0.75, { stiffness: 260, damping: 24 });

      function setFromClientX(clientX) {
        const r = canvas.getBoundingClientRect();
        const capW = Math.min(378, r.width - 36);
        const left = r.width * 0.5 - capW * 0.5 + 28;
        const span = Math.max(40, capW - 56);
        const raw = FORMA.clamp((clientX - r.left - left) / span, 0, 1);
        scrubSpring.set(FORMA.magneticSnap(raw, STOPS, 0.055, 0.75));
      }

      canvas.addEventListener('pointerdown', (e) => {
        canvas.setPointerCapture(e.pointerId);
        idle.markInput();
        dragging = true;
        setFromClientX(e.clientX);
      });
      canvas.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        setFromClientX(e.clientX);
      });
      canvas.addEventListener('pointerup', () => { dragging = false; });

      FORMA.createLoop(({ dt, elapsed }) => {
        const { width: w, height: h } = surface.resize();
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#007aff');
        const refract = Number(FORMA.params.refract ?? 0.048);
        const smoothK = Number(FORMA.params.smoothK ?? 0.024);

        if (idle.idle) {
          const raw = 0.5 + Math.sin(elapsed * 0.82) * 0.48;
          scrubSpring.set(FORMA.magneticSnap(raw, STOPS, 0.06, 0.72));
        }

        const p = FORMA.clamp(scrubSpring.step(dt), 0, 1);
        const snapIdx = FORMA.clamp(Math.round(p * 4), 0, 4);
        if (snapIdx !== lastSnapIdx) {
          lastSnapIdx = snapIdx;
          tickFlash = 1.0;
        }
        tickFlash = Math.max(0, Math.min(1, tickFlash - Math.max(0, dt) * 2.6));

        const cx = w * 0.5;
        const cy = h * 0.62;
        const capW = Math.min(378, w - 36);
        const capH = 66;
        const padX = 28;
        const trackLeft = cx - capW * 0.5 + padX;
        const trackSpan = capW - padX * 2;
        const playheadX = trackLeft + p * trackSpan;
        const curV = VERSIONS[snapIdx];

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#f4f5f8';
          ctx.fillRect(0, 0, bw, bh);

          const ag = ctx.createRadialGradient(playheadX, cy, 10, cx, cy - 20, 210);
          ag.addColorStop(0, dark ? 'rgba(10,132,255,0.22)' : 'rgba(0,122,255,0.16)');
          ag.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = ag;
          ctx.fillRect(0, 0, bw, bh);

          // Version preview card above capsule
          const cardW = Math.min(310, w - 56);
          const cardH = 68;
          const cardY = cy - 88;
          ctx.beginPath();
          ctx.roundRect(cx - cardW * 0.5, cardY - cardH * 0.5, cardW, cardH, 18);
          ctx.fillStyle = dark ? 'rgba(26,26,34,0.88)' : 'rgba(255,255,255,0.9)';
          ctx.fill();
          ctx.lineWidth = 1;
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.08)';
          ctx.stroke();

          // Version pill badge
          const cLeft = cx - cardW * 0.5 + 16;
          ctx.beginPath();
          ctx.roundRect(cLeft, cardY - 12, 46, 24, 12);
          ctx.fillStyle = accent;
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.font = '700 11px "SF Mono", ui-monospace, monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(curV.ver, cLeft + 23, cardY + 0.5);

          ctx.textAlign = 'left';
          ctx.fillStyle = dark ? '#f5f5f7' : '#111111';
          ctx.font = '600 13.5px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
          ctx.fillText(curV.title, cLeft + 58, cardY - 8);

          ctx.fillStyle = dark ? 'rgba(245,245,247,0.52)' : 'rgba(60,60,67,0.58)';
          ctx.font = '600 10.5px "SF Mono", ui-monospace, monospace';
          ctx.fillText(curV.time + '  ·  ' + curV.diff, cLeft + 58, cardY + 11);

          // Timeline capsule shell
          ctx.beginPath();
          ctx.roundRect(cx - capW * 0.5, cy - capH * 0.5, capW, capH, capH * 0.5);
          ctx.fillStyle = dark ? 'rgba(24,24,30,0.84)' : 'rgba(255,255,255,0.86)';
          ctx.fill();
          ctx.lineWidth = 1;
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.16)' : 'rgba(0,0,0,0.08)';
          ctx.stroke();

          // 25 timeline ticks with 5 major version stops
          const totalTicks = 24;
          for (let i = 0; i <= totalTicks; i++) {
            const t = i / totalTicks;
            const tx = trackLeft + t * trackSpan;
            const isMajor = i % 6 === 0;
            const passed = t <= p + 0.005;
            const th = isMajor ? 22 : 11;
            ctx.strokeStyle = passed ? accent : (dark ? 'rgba(255,255,255,0.22)' : 'rgba(0,0,0,0.16)');
            ctx.lineWidth = isMajor ? 2.4 : 1.3;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(tx, cy - th * 0.5);
            ctx.lineTo(tx, cy + th * 0.5);
            ctx.stroke();
          }

          // Haptic flash ring on snapshot crossing
          if (tickFlash > 0.02) {
            ctx.save();
            ctx.beginPath();
            ctx.arc(playheadX, cy, Math.max(4, 16 + (1 - tickFlash) * 20), 0, Math.PI * 2);
            ctx.strokeStyle = accent;
            ctx.globalAlpha = tickFlash * 0.55;
            ctx.lineWidth = 2;
            ctx.stroke();
            ctx.restore();
          }

          // Playhead vertical line
          ctx.fillStyle = accent;
          ctx.beginPath();
          ctx.roundRect(playheadX - 2, cy - 19, 4, 38, 2);
          ctx.fill();
        });

        const stretchX = 1 + Math.min(0.22, Math.abs(scrubSpring.velocity) * 0.14);
        surface.render(
          [
            { x: cx, y: cy, w: capW, h: capH, r: capH * 0.5 },
            { x: playheadX, y: cy, w: 46, h: capH - 10, r: 22, stretchX },
          ],
          {
            time: elapsed,
            dark,
            refract,
            smoothK,
            dispersion: 0.01,
            tintAlpha: dark ? 0.12 : 0.13,
            accent,
          }
        );
      });
    `,
  },
];
