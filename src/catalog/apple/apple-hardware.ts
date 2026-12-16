import type { ComponentItem } from '../../engine/types';

export const APPLE_HARDWARE: ComponentItem[] = [
  // 13. Elastic Over-Pull Volume Capsule
  {
    slug: 'apple-glass-volume-capsule',
    section: 'apple',
    group: 'apple-hardware',
    titleZh: '苹果液态玻璃弹性过拉音量胶囊',
    titleEn: 'Elastic Over-Pull Volume Capsule',
    summaryZh: '水平晶透液态玻璃音量条，亮蓝液面配斜向高光扫影与左侧同心声波弧，过拉 100% 时通过 WebGL2 SDF 融合分裂出独立白色 MAX 气泡。',
    summaryEn: 'Horizontal crystal Liquid Glass volume capsule with vivid blue liquid fill, oblique sheen sweep, left concentric wave arcs, and WebGL2 metaball split into a floating MAX bubble on over-pull.',
    tags: ['液态玻璃', '苹果风', 'WebGL2'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '音量填充色', labelEn: 'Accent', type: 'color', defaultValue: '#0088ff' },
      { key: 'refract', labelZh: '透镜折射', labelEn: 'Refraction', type: 'range', defaultValue: 0.03, min: 0.012, max: 0.07, step: 0.002 },
      { key: 'elasticity', labelZh: '橡皮筋系数', labelEn: 'Elasticity', type: 'range', defaultValue: 0.58, min: 0.2, max: 0.9, step: 0.05 },
    ],
    designNotes: {
      intentZh: '精准呈现水平液态玻璃音量胶囊的亮蓝液面斜向扫光、左侧声波涟漪与过拉极限时分裂 MAX 气泡的物理弹性。',
      intentEn: 'Captures the horizontal crystal volume capsule with blue-cyan liquid sheen, exterior speaker wave arcs, and over-pull metaball MAX bubble separation.',
      useCasesZh: ['水平音量与媒体推子胶囊', '带极限过拉反馈的精密比例滑块'],
      useCasesEn: ['Horizontal volume and media level capsule', 'Precision level bar with elastic over-pull feedback'],
      engineeringZh: ['WebGL2 SDF smoothK 实现过拉时主胶囊与右侧 MAX 气泡的液态分离', '前景 DPR2 2D 图层独立绘制扬声器矢量与等宽百分比读数'],
      engineeringEn: ['WebGL2 SDF smoothK splits an independent MAX glass bubble during over-pull', 'Dedicated DPR2 foreground canvas keeps speaker glyph and percentage razor-sharp'],
    },
    html: '<canvas id="lg-volume" class="lg-canvas"></canvas><canvas id="lg-volume-fg" class="lg-fg"></canvas>',
    css: '.lg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: ew-resize; touch-action: none; } .lg-fg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; pointer-events: none; }',
    js: `
      const canvas = document.getElementById('lg-volume');
      const fgCanvas = document.getElementById('lg-volume-fg');
      const fgCtx = fgCanvas.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2400);

      let volume = 0.42;
      let dragging = false;
      let hoverActive = false;
      let ptrX = 0;
      let ptrY = 0;
      let startX = 0;
      let startVol = 0.42;
      const volSpring = new FORMA.Spring(0.42, { stiffness: 250, damping: 24 });
      const overSpring = new FORMA.Spring(0, { stiffness: 240, damping: 20 });
      const hoverSpring = new FORMA.Spring(0, { stiffness: 220, damping: 24 });

      FORMA.onUpdate(({ reason }) => {
        if (reason === 'reset') {
          volume = 0.42;
          volSpring.snap(0.42);
          overSpring.snap(0);
          hoverSpring.snap(0);
        }
      });

      function updateFromClientX(clientX, isStart) {
        const rect = canvas.getBoundingClientRect();
        const S = Math.min(rect.width / 580, rect.height / 380);
        const capW = 296 * S;
        const left = rect.width * 0.5 - capW * 0.5;
        if (isStart) {
          startX = clientX;
          const direct = FORMA.clamp((clientX - rect.left - left) / capW, 0, 1);
          volume = direct;
          startVol = direct;
          volSpring.set(volume);
          overSpring.set(0);
          return;
        }
        const dx = clientX - startX;
        const raw = startVol + dx / Math.max(110, capW);
        const elast = Number(FORMA.params.elasticity ?? 0.58);
        if (raw > 1) {
          volume = 1;
          overSpring.set(FORMA.rubberBand((raw - 1) * 140, 82, elast));
        } else if (raw < 0) {
          volume = 0;
          overSpring.set(FORMA.rubberBand(raw * 110, 62, elast));
        } else {
          volume = raw;
          overSpring.set(0);
        }
        volSpring.set(volume);
      }

      canvas.addEventListener('pointerdown', (e) => {
        canvas.setPointerCapture(e.pointerId);
        idle.markInput();
        dragging = true;
        updateFromClientX(e.clientX, true);
      });
      canvas.addEventListener('pointermove', (e) => {
        const r = canvas.getBoundingClientRect();
        ptrX = e.clientX - r.left;
        ptrY = e.clientY - r.top;
        hoverActive = true;
        if (dragging) {
          updateFromClientX(e.clientX, false);
        } else {
          const S = Math.min(r.width / 580, r.height / 380);
          const capW = 286 * S;
          const left = r.width * 0.5 - capW * 0.5;
          if (Math.abs(ptrY - r.height * 0.5) < 62 * S && ptrX >= left - 24 * S && ptrX <= left + capW + 24 * S) {
            idle.markInput();
            volume = FORMA.clamp((ptrX - left) / capW, 0.05, 1);
            volSpring.set(volume);
            overSpring.set(0);
          }
        }
      });
      canvas.addEventListener('pointerleave', () => {
        hoverActive = false;
      });
      canvas.addEventListener('pointerup', () => {
        dragging = false;
        overSpring.set(0);
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const { width: w, height: h, dpr } = surface.resize();
        const fw = Math.max(1, Math.round(w * dpr));
        const fh = Math.max(1, Math.round(h * dpr));
        if (fgCanvas.width !== fw || fgCanvas.height !== fh) {
          fgCanvas.width = fw;
          fgCanvas.height = fh;
        }

        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#0088ff');
        const refract = Number(FORMA.params.refract ?? 0.03);
        const elast = Number(FORMA.params.elasticity ?? 0.58);
        const S = Math.min(w / 580, h / 380);

        if (idle.idle) {
          const cycle = elapsed % 6.4;
          if (cycle < 1.85) {
            volume = 0.42;
            overSpring.set(0);
          } else if (cycle < 3.05) {
            volume = 0.77;
            overSpring.set(0);
          } else if (cycle < 4.75) {
            volume = 1.0;
            const p = Math.sin(((cycle - 3.05) / 1.7) * Math.PI);
            overSpring.set(FORMA.rubberBand(p * 140, 90, elast));
          } else {
            volume = 0.42;
            overSpring.set(0);
          }
          volSpring.set(volume);
        }

        hoverSpring.set(hoverActive ? 1 : 0);
        const hov = hoverSpring.step(dt);
        const v = FORMA.clamp(volSpring.step(dt), 0, 1);
        const ov = overSpring.step(dt);
        const overPos = Math.max(0, ov);
        const overNorm = FORMA.clamp(overPos / 34, 0, 1);

        const baseW = 296 * S;
        const baseH = 58 * S;
        const stretchW = baseW + Math.abs(ov) * 0.52 * S;
        const pinchH = baseH - Math.abs(ov) * 0.11 * S;
        const capR = pinchH * 0.5;
        const cx = w * 0.5 - overNorm * 18 * S + (ov < 0 ? ov * 0.22 * S : 0);
        const cy = h * 0.5;

        const bubbleR = (15 + overNorm * 12) * S;
        const bubbleX = cx + stretchW * 0.5 + (overNorm > 0.02 ? (8 + overNorm * 34) * S : -20 * S);
        const refrPx = 15 + (refract - 0.03) * 320;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#efeff4';
          ctx.fillRect(0, 0, bw, bh);

          const left = cx - stretchW * 0.5;
          const top = cy - pinchH * 0.5;
          const fillW = Math.max(pinchH * 0.72, stretchW * v);

          ctx.save();
          ctx.beginPath();
          ctx.roundRect(left + 2 * S, top + 2 * S, stretchW - 4 * S, pinchH - 4 * S, capR - 2 * S);
          ctx.clip();

          // Soft sculpted silver-white empty track gradient matching Apple crystal housing
          const trackG = ctx.createLinearGradient(left, top, left + stretchW, top + pinchH);
          if (dark) {
            trackG.addColorStop(0, 'rgba(30,34,46,0.92)');
            trackG.addColorStop(1, 'rgba(20,23,32,0.95)');
          } else {
            trackG.addColorStop(0, '#fcfdfe');
            trackG.addColorStop(0.55, '#f2f4f9');
            trackG.addColorStop(1, '#dfe4ee');
          }
          ctx.fillStyle = trackG;
          ctx.fillRect(left, top, stretchW, pinchH);

          // Rich vivid Apple Blue cylindrical liquid fill with gentle wavy meniscus
          const lg = ctx.createLinearGradient(left, top, left + fillW, top + pinchH);
          lg.addColorStop(0, '#007aff');
          lg.addColorStop(0.42, accent);
          lg.addColorStop(0.82, '#34b6ff');
          lg.addColorStop(1, '#64d2ff');
          ctx.fillStyle = lg;
          ctx.beginPath();
          ctx.moveTo(left, top);
          ctx.lineTo(left + fillW, top);
          const steps = 16;
          for (let i = 0; i <= steps; i++) {
            const ty = i / steps;
            const wave = Math.sin(ty * Math.PI * 2.4 + elapsed * 3.8) * (2.2 * S) * (1 - overNorm * 0.55);
            ctx.lineTo(left + fillW + wave, top + ty * pinchH);
          }
          ctx.lineTo(left, top + pinchH);
          ctx.closePath();
          ctx.fill();

          // Top bright specular liquid band + deeper cylindrical bottom shade
          const cylG = ctx.createLinearGradient(cx, top, cx, top + pinchH);
          cylG.addColorStop(0, 'rgba(255,255,255,0.34)');
          cylG.addColorStop(0.32, 'rgba(255,255,255,0.04)');
          cylG.addColorStop(0.75, 'rgba(0,40,120,0.08)');
          cylG.addColorStop(1, 'rgba(0,30,100,0.18)');
          ctx.fillStyle = cylG;
          ctx.fill();

          // Subtle luminous sheen band across liquid
          const sheenPos = left + (0.58 + Math.sin(elapsed * 1.15) * 0.16) * fillW;
          const sg = ctx.createLinearGradient(sheenPos - 58 * S, top, sheenPos + 54 * S, top + pinchH);
          sg.addColorStop(0, 'rgba(255,255,255,0)');
          sg.addColorStop(0.45, 'rgba(255,255,255,0.22)');
          sg.addColorStop(0.55, 'rgba(255,255,255,0.34)');
          sg.addColorStop(1, 'rgba(255,255,255,0)');
          ctx.fillStyle = sg;
          ctx.fillRect(left, top, fillW + 4 * S, pinchH);

          ctx.restore();
        });

        const slots = [];
        if (overNorm > 0.06) {
          slots.push({
            x: bubbleX,
            y: cy,
            r: bubbleR,
            circle: true,
            refract: refrPx * 0.9,
            dispersion: 0.22,
            frost: 0.4,
            bevel: 14 * S,
            tintAlpha: dark ? 0.24 : 0.42,
            rimOutline: 0.34,
            opacity: FORMA.smoothstep(0.06, 0.35, overNorm),
            shadowScale: 0.85,
            glowColor: accent,
            glowStrength: 0.28 * overNorm,
          });
        }
        slots.push({
          x: cx,
          y: cy,
          w: stretchW,
          h: pinchH,
          r: capR,
          refract: refrPx,
          dispersion: 0.20,
          frost: 0.35,
          bevel: 20 * S,
          tintAlpha: dark ? 0.10 : 0.14,
          rimOutline: 0.36,
          shadowScale: 1.05,
          glowColor: accent,
          glowStrength: 0.10 + v * 0.18,
          sheenOffset: Math.sin(elapsed * 0.9) * 48 * S,
          sheenAlpha: 0.32,
          lightX: ptrX,
          lightY: ptrY,
          lightR: 64 * S,
          lightAlpha: hov * 0.65,
        });

        surface.renderLayers(slots, {
          dark,
          shadowMul: 1.12,
          shadowY: 11 * S,
          hitBoxes: [{ x: cx - baseW * 0.5 - 24 * S, y: cy - baseH * 0.5 - 24 * S, w: baseW + 48 * S, h: baseH + 48 * S }],
        });

        // Foreground DPR2 crisp speaker glyph, wave arcs & percentage
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        const left = cx - stretchW * 0.5;
        const right = cx + stretchW * 0.5;

        // 2 delicate concentric wave arcs radiating left of the capsule
        const waveAmp = FORMA.clamp(v * 1.15, 0.22, 1);
        for (let k = 0; k < 2; k++) {
          const pulse = Math.sin(elapsed * 3.0 - k * 0.9) * 1.8 * S;
          const arcR = (40 + k * 15) * S + pulse;
          fgCtx.save();
          fgCtx.beginPath();
          fgCtx.arc(left + capR * 0.94, cy, arcR, Math.PI * 0.68, Math.PI * 1.32);
          fgCtx.strokeStyle = dark
            ? 'rgba(0,145,255,' + ((0.30 - k * 0.12) * waveAmp).toFixed(3) + ')'
            : 'rgba(100,116,139,' + ((0.26 - k * 0.10) * waveAmp).toFixed(3) + ')';
          fgCtx.lineWidth = (1.35 - k * 0.25) * S;
          fgCtx.lineCap = 'round';
          fgCtx.stroke();
          fgCtx.restore();
        }

        // Crisp white speaker glyph inside left end
        const spX = left + 27 * S;
        const spCol = v > 0.12 ? '#ffffff' : (dark ? '#e2e8f0' : '#334155');
        fgCtx.save();
        fgCtx.translate(spX, cy);
        fgCtx.scale(S * 0.88, S * 0.88);
        fgCtx.fillStyle = spCol;
        fgCtx.strokeStyle = spCol;
        fgCtx.lineWidth = 1.9;
        fgCtx.lineCap = 'round';
        fgCtx.beginPath();
        fgCtx.moveTo(-9.5, -3.8);
        fgCtx.lineTo(-4.5, -3.8);
        fgCtx.lineTo(1.4, -8.5);
        fgCtx.lineTo(1.4, 8.5);
        fgCtx.lineTo(-4.5, 3.8);
        fgCtx.lineTo(-9.5, 3.8);
        fgCtx.closePath();
        fgCtx.fill();

        const tiers = v < 0.04 ? 0 : (v < 0.36 ? 1 : (v < 0.68 ? 2 : 3));
        for (let a = 0; a < 3; a++) {
          fgCtx.globalAlpha = a < tiers ? 0.96 : 0.24;
          fgCtx.beginPath();
          fgCtx.arc(3.0, 0, 4.2 + a * 3.5, -0.35 * Math.PI, 0.35 * Math.PI);
          fgCtx.stroke();
        }
        fgCtx.restore();

        // Crisp percentage readout on right
        const pct = Math.round(v * 100);
        const textInsideBlue = v > 0.86;
        fgCtx.fillStyle = textInsideBlue ? '#ffffff' : (dark ? '#f8fafc' : '#2c2c2e');
        fgCtx.font = '600 ' + (13.5 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        fgCtx.textAlign = 'right';
        fgCtx.textBaseline = 'middle';
        fgCtx.fillText(pct + '%', right - 18 * S, cy + 0.5 * S);

        // MAX bubble label on over-pull
        if (overNorm > 0.2) {
          const ba = FORMA.smoothstep(0.2, 0.65, overNorm);
          fgCtx.save();
          fgCtx.globalAlpha = ba;
          fgCtx.fillStyle = dark ? '#ffffff' : accent;
          fgCtx.font = '700 ' + (9.5 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          fgCtx.textAlign = 'center';
          fgCtx.textBaseline = 'middle';
          fgCtx.fillText('MAX', bubbleX, cy + 0.5 * S);
          fgCtx.restore();
        }

        fgCtx.restore();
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
    summaryZh: '纯净画廊舞台悬浮黑曜石方圆二维光束触控面板，横向调节光锥张角、纵向调节照度强弱，底部 LED 胶囊实时发散暖白体积光锥。',
    summaryEn: 'Floating obsidian Liquid Glass 2D beam pad on a pure gallery stage; drag horizontally for beam width and vertically for luminance with a glowing LED emitter bar.',
    tags: ['液态玻璃', '苹果风', 'WebGL2', '光学透镜'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '光束色温', labelEn: 'Beam Tint', type: 'color', defaultValue: '#fff3cc' },
      { key: 'refract', labelZh: '透镜折射', labelEn: 'Refraction', type: 'range', defaultValue: 0.028, min: 0.012, max: 0.068, step: 0.002 },
      { key: 'warmth', labelZh: '暖光占比', labelEn: 'Warmth', type: 'range', defaultValue: 0.42, min: 0, max: 1, step: 0.05 },
    ],
    designNotes: {
      intentZh: '以纯净白画廊背景衬托黑曜石磨砂方圆手电筒控制板，直观操控聚光/泛光张角与照度百分比。',
      intentEn: 'Pairs a pure gallery backdrop with a floating obsidian Liquid Glass 2D torch pad controlling volumetric cone spread and brightness.',
      useCasesZh: ['硬件灯光二维光锥调谐器', 'iOS 控制中心手电筒微调浮层'],
      useCasesEn: ['2D hardware light beam controller', 'iOS Control Center flashlight popover'],
      engineeringZh: ['WebGL2 uGlassDark 黑曜石材质呈现镜面冷白高光边缘', '双侧精密刻度轨与顶部张角标尺联动发光触控晶球'],
      engineeringEn: ['WebGL2 uGlassDark obsidian substrate with top ice-white specular bevel', 'Side luminance ticks and top spread bracket synced with a luminous orb reticle'],
    },
    html: '<canvas id="lg-torch" class="lg-canvas"></canvas><canvas id="lg-torch-fg" class="lg-fg"></canvas>',
    css: '.lg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: crosshair; touch-action: none; } .lg-fg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; pointer-events: none; }',
    js: `
      const canvas = document.getElementById('lg-torch');
      const fgCanvas = document.getElementById('lg-torch-fg');
      const fgCtx = fgCanvas.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2500);

      let dragging = false;
      let hoverActive = false;
      let ptrX = 0;
      let ptrY = 0;
      const spreadSpring = new FORMA.Spring(0.28, { stiffness: 210, damping: 23 });
      const lumSpring = new FORMA.Spring(0.34, { stiffness: 210, damping: 23 });
      const hoverSpring = new FORMA.Spring(0, { stiffness: 220, damping: 24 });

      FORMA.onUpdate(({ reason }) => {
        if (reason === 'reset') {
          spreadSpring.snap(0.28);
          lumSpring.snap(0.34);
          hoverSpring.snap(0);
        }
      });

      function applyPointer(e) {
        const r = canvas.getBoundingClientRect();
        const S = Math.min(r.width / 580, r.height / 380);
        const padSize = 244 * S;
        const left = r.width * 0.5 - padSize * 0.5;
        const top = r.height * 0.5 - padSize * 0.5;
        const nx = FORMA.clamp((e.clientX - r.left - left) / padSize, 0.14, 0.86);
        const ny = FORMA.clamp(1 - (e.clientY - r.top - top) / padSize, 0.16, 0.88);
        spreadSpring.set(FORMA.clamp((nx - 0.14) / 0.72, 0.12, 1));
        lumSpring.set(FORMA.clamp((ny - 0.16) / 0.72, 0.04, 1));
      }

      canvas.addEventListener('pointerdown', (e) => {
        canvas.setPointerCapture(e.pointerId);
        idle.markInput();
        dragging = true;
        applyPointer(e);
      });
      canvas.addEventListener('pointermove', (e) => {
        const r = canvas.getBoundingClientRect();
        ptrX = e.clientX - r.left;
        ptrY = e.clientY - r.top;
        hoverActive = true;
        if (dragging || e.buttons !== 0) {
          idle.markInput();
          applyPointer(e);
        }
      });
      canvas.addEventListener('pointerleave', () => { hoverActive = false; });
      canvas.addEventListener('pointerup', () => { dragging = false; });

      FORMA.createLoop(({ dt, elapsed }) => {
        const { width: w, height: h, dpr } = surface.resize();
        const fw = Math.max(1, Math.round(w * dpr));
        const fh = Math.max(1, Math.round(h * dpr));
        if (fgCanvas.width !== fw || fgCanvas.height !== fh) {
          fgCanvas.width = fw;
          fgCanvas.height = fh;
        }

        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#fff3cc');
        const refract = Number(FORMA.params.refract ?? 0.028);
        const warmth = Number(FORMA.params.warmth ?? 0.42);
        const S = Math.min(w / 580, h / 380);

        if (idle.idle) {
          const cycle = elapsed % 5.6;
          if (cycle < 1.9) {
            spreadSpring.set(0.28);
            lumSpring.set(0.34);
          } else if (cycle < 3.6) {
            spreadSpring.set(0.76);
            lumSpring.set(0.82);
          } else if (cycle < 4.7) {
            spreadSpring.set(0.50);
            lumSpring.set(0.56);
          } else {
            spreadSpring.set(0.28);
            lumSpring.set(0.34);
          }
        }

        hoverSpring.set(hoverActive ? 1 : 0);
        const hov = hoverSpring.step(dt);
        const spread = FORMA.clamp(spreadSpring.step(dt), 0.12, 1);
        const lum = FORMA.clamp(lumSpring.step(dt), 0.02, 1);
        const isOff = lum < 0.10;
        const effLum = isOff ? 0.0 : lum;

        const cx = w * 0.5;
        const cy = h * 0.5;
        const padSize = 244 * S;
        const padR = 40 * S;
        const left = cx - padSize * 0.5;
        const top = cy - padSize * 0.5;
        const emitterY = top + padSize * 0.80;
        const coneTopY = top + 3 * S;
        const halfBotW = 16 * S;
        const halfTopW = (28 + spread * 84) * S;

        const orbX = cx + (spread - 0.5) * 98 * S;
        const orbY = FORMA.lerp(emitterY - 36 * S, top + 50 * S, lum);
        const orbR = 17.5 * S;

        const rC = 255;
        const gC = Math.round(FORMA.lerp(248, 234, warmth));
        const bC = Math.round(FORMA.lerp(236, 198, warmth));

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#ffffff';
          ctx.fillRect(0, 0, bw, bh);
        });

        const refrPx = 14 + (refract - 0.028) * 300;
        surface.renderLayers(
          [
            {
              x: cx,
              y: cy,
              w: padSize,
              h: padSize,
              r: padR,
              glassDark: true,
              refract: refrPx,
              dispersion: 0.14,
              frost: 0.35,
              bevel: 24 * S,
              tintAlpha: 0.12,
              rimOutline: 0.34,
              shadowScale: 1.25,
              glowColor: '#1e2430',
              glowStrength: 0.18 + effLum * 0.10,
              lightX: ptrX,
              lightY: ptrY,
              lightR: 78 * S,
              lightAlpha: hov * 0.55,
            },
          ],
          {
            dark,
            shadowMul: 1.32,
            shadowY: 14 * S,
            hitBoxes: [{ x: left - 18 * S, y: top - 18 * S, w: padSize + 36 * S, h: padSize + 36 * S }],
          }
        );

        // Foreground DPR2 crisp volumetric optical beam + scales + emitter + pearlescent glass orb
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        fgCtx.save();
        fgCtx.beginPath();
        fgCtx.roundRect(left + 3 * S, top + 3 * S, padSize - 6 * S, padSize - 6 * S, padR - 3 * S);
        fgCtx.clip();

        // Rich satin obsidian interior tone
        const padBg = fgCtx.createLinearGradient(cx, top, cx, top + padSize);
        padBg.addColorStop(0, 'rgba(34,37,46,0.52)');
        padBg.addColorStop(0.5, 'rgba(20,22,28,0.44)');
        padBg.addColorStop(1, 'rgba(14,16,22,0.55)');
        fgCtx.fillStyle = padBg;
        fgCtx.fillRect(left, top, padSize, padSize);

        if (effLum > 0.01) {
          // Soft interior ambient bounce glow
          const amb = fgCtx.createRadialGradient(cx, emitterY - 28 * S, 4 * S, cx, top + padSize * 0.44, padSize * 0.68);
          amb.addColorStop(0, 'rgba(' + rC + ',' + gC + ',' + bC + ',' + (0.34 * effLum).toFixed(3) + ')');
          amb.addColorStop(0.52, 'rgba(' + rC + ',' + gC + ',' + bC + ',' + (0.12 * effLum).toFixed(3) + ')');
          amb.addColorStop(1, 'rgba(0,0,0,0)');
          fgCtx.fillStyle = amb;
          fgCtx.fillRect(left, top, padSize, padSize);

          // Multi-layer feathered volumetric beam cone (clearly luminous even at 34% Narrow!)
          const coneBoost = 0.28 + effLum * 0.72;
          for (let layer = 0; layer < 3; layer++) {
            const mult = layer === 0 ? 1.52 : (layer === 1 ? 1.0 : 0.48);
            const a0 = (layer === 0 ? 0.34 : (layer === 1 ? 0.68 : 0.92)) * coneBoost;
            const a1 = (layer === 0 ? 0.03 : (layer === 1 ? 0.12 : 0.22)) * coneBoost;
            fgCtx.beginPath();
            fgCtx.moveTo(cx - halfBotW * (0.62 + (2 - layer) * 0.24), emitterY);
            fgCtx.lineTo(cx - halfTopW * mult, coneTopY);
            fgCtx.lineTo(cx + halfTopW * mult, coneTopY);
            fgCtx.lineTo(cx + halfBotW * (0.62 + (2 - layer) * 0.24), emitterY);
            fgCtx.closePath();
            const cg = fgCtx.createLinearGradient(cx, emitterY, cx, coneTopY);
            cg.addColorStop(0, 'rgba(' + rC + ',' + gC + ',' + bC + ',' + a0.toFixed(3) + ')');
            cg.addColorStop(0.48, 'rgba(' + rC + ',' + gC + ',' + bC + ',' + (a0 * 0.48).toFixed(3) + ')');
            cg.addColorStop(1, 'rgba(' + rC + ',' + gC + ',' + bC + ',' + a1.toFixed(3) + ')');
            fgCtx.fillStyle = cg;
            fgCtx.fill();
          }
        }

        // Delicate internal crosshair hairlines intersecting the control orb
        fgCtx.strokeStyle = 'rgba(255,255,255,0.09)';
        fgCtx.lineWidth = 0.85 * S;
        fgCtx.beginPath();
        fgCtx.moveTo(left + 16 * S, orbY);
        fgCtx.lineTo(left + padSize - 16 * S, orbY);
        fgCtx.moveTo(orbX, top + 24 * S);
        fgCtx.lineTo(orbX, emitterY - 12 * S);
        fgCtx.stroke();

        // Delicate top spread width gauge bracket
        const bracketY = top + 18 * S;
        const brHalf = Math.min(padSize * 0.35, halfTopW * 0.74);
        fgCtx.strokeStyle = 'rgba(255,255,255,0.38)';
        fgCtx.lineWidth = 1.05 * S;
        fgCtx.beginPath();
        fgCtx.moveTo(cx - brHalf, bracketY - 3 * S);
        fgCtx.lineTo(cx - brHalf, bracketY + 3 * S);
        fgCtx.moveTo(cx - brHalf, bracketY);
        fgCtx.lineTo(cx + brHalf, bracketY);
        fgCtx.moveTo(cx + brHalf, bracketY - 3 * S);
        fgCtx.lineTo(cx + brHalf, bracketY + 3 * S);
        fgCtx.stroke();

        // Left & right fine luminance ticks
        for (let t = 0; t < 7; t++) {
          const ty = top + 46 * S + t * 20.5 * S;
          const isMid = t === 3;
          const len = (isMid ? 11 : 6) * S;
          const lit = !isOff && (1 - t / 6) <= lum + 0.08;
          fgCtx.strokeStyle = lit ? 'rgba(255,248,228,0.56)' : 'rgba(255,255,255,0.20)';
          fgCtx.lineWidth = 1.15 * S;
          fgCtx.beginPath();
          fgCtx.moveTo(left + 13 * S, ty);
          fgCtx.lineTo(left + 13 * S + len, ty);
          fgCtx.moveTo(left + padSize - 13 * S - len, ty);
          fgCtx.lineTo(left + padSize - 13 * S, ty);
          fgCtx.stroke();
        }

        // Recessed dark LED emitter housing + glowing white capsule
        fgCtx.fillStyle = 'rgba(8,9,13,0.86)';
        fgCtx.beginPath();
        fgCtx.roundRect(cx - 24 * S, emitterY - 4.5 * S, 48 * S, 11 * S, 5.5 * S);
        fgCtx.fill();
        fgCtx.strokeStyle = 'rgba(255,255,255,0.18)';
        fgCtx.lineWidth = 0.9 * S;
        fgCtx.stroke();

        fgCtx.save();
        if (!isOff) {
          fgCtx.shadowColor = 'rgba(255,244,210,' + (0.95 * effLum).toFixed(2) + ')';
          fgCtx.shadowBlur = (10 + effLum * 14) * S;
        }
        fgCtx.fillStyle = isOff ? 'rgba(255,255,255,0.22)' : 'rgba(255,253,245,' + (0.65 + effLum * 0.35).toFixed(2) + ')';
        fgCtx.beginPath();
        fgCtx.roundRect(cx - 15 * S, emitterY - 1.3 * S, 30 * S, 4.6 * S, 2.3 * S);
        fgCtx.fill();
        fgCtx.restore();

        // Luminous pearlescent 2D glass orb with halo
        if (!isOff) {
          const orbGlow = fgCtx.createRadialGradient(orbX, orbY, 2 * S, orbX, orbY, orbR * 2.4);
          orbGlow.addColorStop(0, 'rgba(255,248,224,' + (0.45 * (0.4 + effLum * 0.6)).toFixed(3) + ')');
          orbGlow.addColorStop(1, 'rgba(255,248,224,0)');
          fgCtx.fillStyle = orbGlow;
          fgCtx.beginPath();
          fgCtx.arc(orbX, orbY, orbR * 2.4, 0, Math.PI * 2);
          fgCtx.fill();
        }

        const orbFill = fgCtx.createRadialGradient(orbX - 4 * S, orbY - 5 * S, 2 * S, orbX, orbY, orbR);
        if (isOff) {
          orbFill.addColorStop(0, 'rgba(130,136,150,0.65)');
          orbFill.addColorStop(1, 'rgba(54,58,70,0.55)');
        } else {
          orbFill.addColorStop(0, '#ffffff');
          orbFill.addColorStop(0.55, 'rgba(255,249,232,0.92)');
          orbFill.addColorStop(1, 'rgba(220,210,188,0.62)');
        }
        fgCtx.fillStyle = orbFill;
        fgCtx.beginPath();
        fgCtx.arc(orbX, orbY, orbR, 0, Math.PI * 2);
        fgCtx.fill();
        fgCtx.strokeStyle = isOff ? 'rgba(255,255,255,0.42)' : 'rgba(255,255,255,0.95)';
        fgCtx.lineWidth = 1.5 * S;
        fgCtx.stroke();

        // Crisp bottom telemetry readout
        const pct = Math.round(lum * 100);
        const modeTxt = spread < 0.38 ? 'Narrow' : (spread > 0.64 ? 'Wide' : 'Medium');
        fgCtx.fillStyle = isOff ? 'rgba(248,250,252,0.52)' : 'rgba(248,250,252,0.88)';
        fgCtx.font = '600 ' + (11.5 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        fgCtx.textAlign = 'center';
        fgCtx.textBaseline = 'middle';
        fgCtx.fillText(isOff ? 'Flashlight Off' : (pct + '%   ' + modeTxt), cx, top + padSize - 19 * S);

        fgCtx.restore();
        fgCtx.restore();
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
    summaryZh: '纯净画廊悬浮晶透 MagSafe 翡翠充电环，带动态翡翠光晕、环形端点光珠、电光脉冲与滚动里程表电量读数，点击触发磁吸回弹。',
    summaryEn: 'Floating crystal Liquid Glass MagSafe charging ring with emerald ambient aura, glowing arc endpoint, lightning bolt pulse, and rolling odometer battery percentage.',
    tags: ['液态玻璃', '苹果风', 'WebGL2'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '翡翠电光色', labelEn: 'Charge Accent', type: 'color', defaultValue: '#34c759' },
      { key: 'refract', labelZh: '晶环折射', labelEn: 'Refraction', type: 'range', defaultValue: 0.032, min: 0.012, max: 0.07, step: 0.002 },
      { key: 'chargeLevel', labelZh: '电量百分比', labelEn: 'Battery %', type: 'range', defaultValue: 86, min: 15, max: 100, step: 1 },
    ],
    designNotes: {
      intentZh: '高保真重现 iPhone MagSafe 磁吸充电晶环的通透白玻环壳、翡翠渐变光带与垂直滚动里程表数字。',
      intentEn: 'Faithfully captures the crystal MagSafe snap-on glass ring, luminous emerald arc gradient, and vertical rolling odometer digits.',
      useCasesZh: ['无线充电与设备电量卡片', '能源与算力实时充能仪表'],
      useCasesEn: ['Wireless charging status HUD', 'Power and telemetry fill ring'],
      engineeringZh: ['WebGL2 圆形晶球配合翡翠 reactive ambient aura', '垂直裁剪滚轮逐位渲染十位与个位数字跳动'],
      engineeringEn: ['Circular WebGL2 glass lens paired with reactive emerald aura', 'Clipped vertical digit drums smoothly roll tens and ones columns'],
    },
    html: '<canvas id="lg-magsafe" class="lg-canvas"></canvas><canvas id="lg-magsafe-fg" class="lg-fg"></canvas>',
    css: '.lg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; } .lg-fg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; pointer-events: none; }',
    js: `
      const canvas = document.getElementById('lg-magsafe');
      const fgCanvas = document.getElementById('lg-magsafe-fg');
      const fgCtx = fgCanvas.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2500);

      let shock = 0;
      let attached = false;
      let hoverActive = false;
      let ptrX = 0;
      let ptrY = 0;
      let prevIdlePhase = -1;
      let userPct = 72;
      const snapSpring = new FORMA.Spring(1, { stiffness: 280, damping: 15 });
      const pctSpring = new FORMA.Spring(72, { stiffness: 95, damping: 18 });
      const attachSpring = new FORMA.Spring(0, { stiffness: 210, damping: 20 });
      const hoverSpring = new FORMA.Spring(0, { stiffness: 220, damping: 24 });

      function triggerSnap(nextPct, isAttached) {
        snapSpring.snap(0.91);
        snapSpring.set(1);
        shock = isAttached ? 1.0 : 0;
        attached = isAttached;
        attachSpring.set(isAttached ? 1 : 0);
        if (typeof nextPct === 'number') {
          pctSpring.set(nextPct);
        }
      }

      FORMA.onUpdate(({ reason }) => {
        if (reason === 'reset') {
          userPct = 72;
          attached = false;
          prevIdlePhase = -1;
          pctSpring.snap(72);
          snapSpring.snap(1);
          attachSpring.snap(0);
          hoverSpring.snap(0);
          shock = 0;
        }
      });

      canvas.addEventListener('pointermove', (e) => {
        const r = canvas.getBoundingClientRect();
        ptrX = e.clientX - r.left;
        ptrY = e.clientY - r.top;
        hoverActive = true;
      });
      canvas.addEventListener('pointerleave', () => { hoverActive = false; });
      canvas.addEventListener('pointerdown', () => {
        idle.markInput();
        if (!attached) {
          userPct = 78;
          triggerSnap(userPct, true);
        } else {
          userPct = userPct >= 98 ? 72 : Math.min(100, userPct + 4);
          triggerSnap(userPct, true);
        }
      });

      function drawRollingNumber(ctx, val, x, y, fontPx, color) {
        const clamped = FORMA.clamp(val, 0, 100);
        const rounded = Math.round(clamped);
        const showHundred = rounded >= 100;
        const digitW = fontPx * 0.64;
        const lineH = fontPx * 1.18;

        ctx.save();
        ctx.font = '700 ' + fontPx.toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
        ctx.fillStyle = color;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        if (showHundred) {
          ctx.fillText('100', x - fontPx * 0.14, y);
        } else {
          const tensVal = clamped / 10;
          const onesVal = clamped;
          const tensFloor = Math.floor(tensVal);
          const tensFrac = tensVal - tensFloor;
          // Smooth tens roll only in the last 0.15 of the ones transition
          const smoothTensFrac = FORMA.smoothstep(0.85, 1.0, onesVal - Math.floor(onesVal));
          const effTensFrac = Math.floor(clamped) % 10 === 9 ? smoothTensFrac : 0;

          const onesFloor = Math.floor(onesVal);
          const onesFrac = onesVal - onesFloor;

          const cols = [
            { cx: x - digitW * 0.66, d0: Math.floor(onesFloor / 10) % 10, d1: (Math.floor(onesFloor / 10) + 1) % 10, f: effTensFrac },
            { cx: x + digitW * 0.34, d0: onesFloor % 10, d1: (onesFloor + 1) % 10, f: onesFrac },
          ];

          ctx.beginPath();
          ctx.rect(x - digitW * 1.5, y - lineH * 0.56, digitW * 2.7, lineH * 1.12);
          ctx.clip();

          for (const c of cols) {
            ctx.globalAlpha = 1 - c.f * 0.82;
            ctx.fillText(String(c.d0), c.cx, y - c.f * lineH);
            if (c.f > 0.01) {
              ctx.globalAlpha = c.f;
              ctx.fillText(String(c.d1), c.cx, y + (1 - c.f) * lineH);
            }
          }
          ctx.globalAlpha = 1;
        }
        ctx.restore();

        // Crisp smaller '%' sign aligned to right
        ctx.save();
        ctx.font = '600 ' + (fontPx * 0.48).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
        ctx.fillStyle = color;
        ctx.globalAlpha = 0.72;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('%', x + (showHundred ? fontPx * 0.88 : digitW * 0.78), y + fontPx * 0.08);
        ctx.restore();
      }

      FORMA.createLoop(({ dt, elapsed }) => {
        const { width: w, height: h, dpr } = surface.resize();
        const fw = Math.max(1, Math.round(w * dpr));
        const fh = Math.max(1, Math.round(h * dpr));
        if (fgCanvas.width !== fw || fgCanvas.height !== fh) {
          fgCanvas.width = fw;
          fgCanvas.height = fh;
        }

        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#34c759');
        const refract = Number(FORMA.params.refract ?? 0.032);
        const baseCharge = Number(FORMA.params.chargeLevel ?? 86);
        const S = Math.min(w / 580, h / 380);

        if (idle.idle) {
          const ph = elapsed % 6.2;
          const baseOffset = baseCharge - 86;
          if (ph < 1.35) {
            if (prevIdlePhase !== 0) {
              prevIdlePhase = 0;
              attached = false;
              attachSpring.set(0);
              pctSpring.set(FORMA.clamp(72 + baseOffset, 15, 100));
            }
          } else if (ph < 2.25) {
            if (prevIdlePhase !== 1) {
              prevIdlePhase = 1;
              triggerSnap(FORMA.clamp(72 + baseOffset, 15, 100), true);
            }
          } else if (ph < 4.7) {
            prevIdlePhase = 2;
            attached = true;
            attachSpring.set(1);
            const prog = FORMA.clamp((ph - 2.25) / 2.45, 0, 1);
            pctSpring.set(FORMA.clamp(72 + prog * 14 + baseOffset, 15, 100));
          } else {
            prevIdlePhase = 3;
            attached = true;
            attachSpring.set(1);
            pctSpring.set(FORMA.clamp(86 + baseOffset, 15, 100));
          }
        }

        hoverSpring.set(hoverActive ? 1 : 0);
        const hov = hoverSpring.step(dt);
        const curPct = pctSpring.step(dt);
        snapSpring.set(1);
        const sc = FORMA.clamp(snapSpring.step(dt), 0.78, 1.10);
        const attachT = FORMA.clamp(attachSpring.step(dt), 0, 1);
        shock = Math.max(0, Math.min(1, shock - Math.max(0, dt) * 1.4));

        const cx = w * 0.5;
        const cy = h * 0.5;
        const outerR = 84 * S * sc;
        const ringR = 67 * S * sc;
        const innerDiscR = 54 * S * sc;
        const pulse = 0.5 + 0.5 * Math.sin(elapsed * 4.2);

        const accRgb = FORMA.hexToRgbNorm(accent);
        const mixCol = (r0, g0, b0, t) =>
          'rgb(' +
          Math.round(FORMA.lerp(r0, accRgb[0] * 255, t)) + ',' +
          Math.round(FORMA.lerp(g0, accRgb[1] * 255, t)) + ',' +
          Math.round(FORMA.lerp(b0, accRgb[2] * 255, t)) + ')';
        const ringCol = mixCol(174, 180, 192, attachT);
        const boltCol = mixCol(142, 146, 154, attachT);

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#efeff4';
          ctx.fillRect(0, 0, bw, bh);

          // Bake luminous emerald/silver charging arc + recessed channel into background so WebGL2 outer ring refracts it
          ctx.save();
          ctx.beginPath();
          ctx.arc(cx, cy, ringR, 0, Math.PI * 2);
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.12)' : 'rgba(186,192,205,0.55)';
          ctx.lineWidth = 15 * S * sc;
          ctx.stroke();

          const startAng = -Math.PI * 0.5;
          const endAng = startAng + (Math.PI * 2 * curPct) / 100;
          ctx.beginPath();
          ctx.arc(cx, cy, ringR, startAng, endAng);
          ctx.strokeStyle = ringCol;
          ctx.lineWidth = 15 * S * sc;
          ctx.lineCap = 'round';
          ctx.stroke();
          ctx.restore();
        });

        const refrPx = 18 + (refract - 0.032) * 320;
        surface.renderLayers(
          [
            {
              x: cx,
              y: cy,
              r: innerDiscR,
              circle: true,
              refract: 10,
              dispersion: 0.14,
              frost: 1.4,
              bevel: 14 * S,
              tintAlpha: dark ? 0.24 : 0.72,
              rimOutline: 0.24,
              shadowScale: 0.65,
              lightX: ptrX,
              lightY: ptrY,
              lightR: 60 * S,
              lightAlpha: hov * 0.55,
            },
            {
              x: cx,
              y: cy,
              r: outerR,
              circle: true,
              refract: refrPx * 0.72,
              dispersion: 0.08,
              frost: 0.95,
              bevel: 20 * S,
              tintAlpha: dark ? 0.14 : (0.24 + attachT * 0.14),
              tintColor: attachT > 0.05 ? accent : '#ffffff',
              tintMix: attachT * 0.36,
              rimOutline: 0.32,
              shadowScale: 1.15,
              glowColor: accent,
              glowStrength: attachT * (0.64 + pulse * 0.14),
              lightX: ptrX,
              lightY: ptrY,
              lightR: 72 * S,
              lightAlpha: hov * 0.6,
            },
          ],
          {
            dark,
            shadowMul: 1.18,
            shadowY: 11 * S,
            hitBoxes: [{ x: cx - outerR - 18 * S, y: cy - outerR - 18 * S, w: (outerR + 18 * S) * 2, h: (outerR + 18 * S) * 2 }],
          }
        );

        // Foreground DPR2 crisp arc accent, shockwave & rolling odometer
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        if (shock > 0.02 && attachT > 0.1) {
          fgCtx.save();
          fgCtx.beginPath();
          fgCtx.arc(cx, cy, outerR + (1 - shock) * 34 * S, 0, Math.PI * 2);
          fgCtx.strokeStyle = accent;
          fgCtx.globalAlpha = shock * 0.34 * attachT;
          fgCtx.lineWidth = 1.8 * S;
          fgCtx.stroke();
          fgCtx.restore();
        }

        // Crisp translucent charging arc overlay inside outer crystal bevel
        const startAng = -Math.PI * 0.5;
        const endAng = startAng + (Math.PI * 2 * curPct) / 100;
        fgCtx.save();
        fgCtx.beginPath();
        fgCtx.arc(cx, cy, ringR, startAng, endAng);
        fgCtx.strokeStyle = ringCol;
        fgCtx.globalAlpha = 0.68 + attachT * 0.22;
        fgCtx.lineWidth = 8.5 * S * sc;
        fgCtx.lineCap = 'round';
        fgCtx.stroke();

        if (attachT > 0.08) {
          const tipX = cx + Math.cos(endAng) * ringR;
          const tipY = cy + Math.sin(endAng) * ringR;
          fgCtx.globalAlpha = attachT;
          fgCtx.beginPath();
          fgCtx.arc(tipX, tipY, 2.8 * S * sc, 0, Math.PI * 2);
          fgCtx.fillStyle = '#ffffff';
          fgCtx.fill();
        }
        fgCtx.restore();

        // Crisp lightning bolt
        fgCtx.save();
        fgCtx.translate(cx, cy - 21 * S * sc);
        const bSc = (0.86 + pulse * 0.08 * attachT) * S * sc;
        fgCtx.scale(bSc, bSc);
        fgCtx.fillStyle = boltCol;
        fgCtx.beginPath();
        fgCtx.moveTo(2.0, -10.0);
        fgCtx.lineTo(-6.2, 1.3);
        fgCtx.lineTo(-0.3, 1.3);
        fgCtx.lineTo(-2.2, 10.0);
        fgCtx.lineTo(6.2, -1.3);
        fgCtx.lineTo(0.4, -1.3);
        fgCtx.closePath();
        fgCtx.fill();
        fgCtx.restore();

        // Rolling odometer battery readout
        drawRollingNumber(fgCtx, curPct, cx - 2 * S * sc, cy + 3 * S * sc, 24.5 * S * sc, dark ? '#f8fafc' : '#111111');

        // Crisp status caption ('Detached' -> 'MagSafe')
        fgCtx.save();
        fgCtx.font = '600 ' + (10 * S * sc).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        fgCtx.textAlign = 'center';
        fgCtx.textBaseline = 'middle';
        if (attachT < 0.98) {
          fgCtx.globalAlpha = 1 - attachT;
          fgCtx.fillStyle = dark ? 'rgba(255,255,255,0.5)' : '#8e8e93';
          fgCtx.fillText('Detached', cx, cy + 24 * S * sc);
        }
        if (attachT > 0.02) {
          fgCtx.globalAlpha = attachT;
          fgCtx.fillStyle = accent;
          fgCtx.fillText('MagSafe', cx, cy + 24 * S * sc);
        }
        fgCtx.restore();

        fgCtx.restore();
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
    summaryZh: '上下双层晶透液态玻璃声学面板：上方实时多轨声波监视器配模式徽章（Noise Cancellation / Adaptive Audio / Transparency），下方三态速度拉伸玻璃滑块。',
    summaryEn: 'Dual floating Liquid Glass acoustic panels: live multi-wave monitor card with mode badge above a 3-state velocity-stretched glass segmented pill.',
    tags: ['液态玻璃', '苹果风', 'WebGL2', '光学透镜'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '降噪主题色', labelEn: 'Accent', type: 'color', defaultValue: '#0088ff' },
      { key: 'refract', labelZh: '透镜折射', labelEn: 'Refraction', type: 'range', defaultValue: 0.03, min: 0.012, max: 0.07, step: 0.002 },
      { key: 'smoothK', labelZh: '融合度', labelEn: 'Blend', type: 'range', defaultValue: 0.022, min: 0.004, max: 0.045, step: 0.002 },
    ],
    designNotes: {
      intentZh: '以双层晶透液态玻璃呈现 AirPods 噪声控制：上方声学波形随模式实时平抑或跃动，下方三图标透镜顺滑跟随。',
      intentEn: 'Pairs a floating crystal acoustic waveform card with a 3-icon Liquid Glass segmented selector for AirPods Pro noise modes.',
      useCasesZh: ['耳机与音频空间降噪控制条', '三态模式精细分段选择器'],
      useCasesEn: ['Headphone ANC / Adaptive / Transparency control', 'Three-mode precision segmented picker'],
      engineeringZh: ['点击或横向拖拽三段滑块切换降噪/自适应/通透', '双频谐波曲线通过弹簧幅度平滑过渡'],
      engineeringEn: ['Supports tap and drag across all 3 acoustic modes', 'Harmonic wave amplitudes interpolate smoothly via spring damping'],
    },
    html: '<canvas id="lg-anc" class="lg-canvas"></canvas><canvas id="lg-anc-fg" class="lg-fg"></canvas>',
    css: '.lg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; } .lg-fg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; pointer-events: none; }',
    js: `
      const canvas = document.getElementById('lg-anc');
      const fgCanvas = document.getElementById('lg-anc-fg');
      const fgCtx = fgCanvas.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2400);

      const MODES = [
        { id: 'anc', title: 'Noise Cancellation', badge: 'ANC', color: '#0088ff', amp: 2.8 },
        { id: 'adaptive', title: 'Adaptive Audio', badge: 'Adaptive', color: '#0ea5e9', amp: 15.0 },
        { id: 'trans', title: 'Transparency', badge: 'Aware', color: '#f59e0b', amp: 21.0 },
      ];

      let activeIdx = 0;
      let dragging = false;
      let hoverActive = false;
      let ptrX = 0;
      let ptrY = 0;
      const lensX = new FORMA.Spring(0, { stiffness: 300, damping: 24 });
      const ampSpring = new FORMA.Spring(2.8, { stiffness: 150, damping: 18 });
      const hoverSpring = new FORMA.Spring(0, { stiffness: 220, damping: 24 });
      let inited = false;

      FORMA.onUpdate(({ reason }) => {
        if (reason === 'reset') {
          activeIdx = 0;
          inited = false;
          ampSpring.snap(2.8);
          hoverSpring.snap(0);
        }
      });

      function getLayout(w, h) {
        const S = Math.min(w / 580, h / 380);
        const cardW = 304 * S;
        const cardH = 108 * S;
        const barW = 304 * S;
        const barH = 48 * S;
        const cx = w * 0.5;
        const cardY = h * 0.38;
        const barY = cardY + cardH * 0.5 + 42 * S;
        const pad = 5 * S;
        const slotW = (barW - pad * 2) / 3;
        const startX = cx - barW * 0.5 + pad + slotW * 0.5;
        return { S, cardW, cardH, barW, barH, cx, cardY, barY, pad, slotW, startX };
      }

      function pickFromX(clientX) {
        const r = canvas.getBoundingClientRect();
        const px = clientX - r.left;
        const lay = getLayout(r.width, r.height);
        activeIdx = FORMA.clamp(Math.floor((px - (lay.cx - lay.barW * 0.5 + lay.pad)) / lay.slotW), 0, 2);
      }

      canvas.addEventListener('pointerdown', (e) => {
        canvas.setPointerCapture(e.pointerId);
        idle.markInput();
        dragging = true;
        pickFromX(e.clientX);
      });
      canvas.addEventListener('pointermove', (e) => {
        const r = canvas.getBoundingClientRect();
        ptrX = e.clientX - r.left;
        ptrY = e.clientY - r.top;
        hoverActive = true;
        if (!dragging) return;
        pickFromX(e.clientX);
      });
      canvas.addEventListener('pointerleave', () => { hoverActive = false; });
      canvas.addEventListener('pointerup', () => { dragging = false; });

      function drawModeGlyph(ctx, id, x, y, S, col) {
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(S, S);
        ctx.strokeStyle = col;
        ctx.fillStyle = col;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.lineWidth = 1.9;

        if (id === 'anc') {
          // Crisp headphones glyph
          ctx.beginPath();
          ctx.arc(0, 1, 8.2, Math.PI, 0);
          ctx.stroke();
          ctx.beginPath();
          ctx.roundRect(-10, 0, 4.2, 8.5, 2.1);
          ctx.roundRect(5.8, 0, 4.2, 8.5, 2.1);
          ctx.fill();
        } else if (id === 'adaptive') {
          // Adaptive 5-bar diamond waveform glyph
          const hs = [4.5, 9.5, 14.5, 9.5, 4.5];
          for (let k = 0; k < 5; k++) {
            const bx = (k - 2) * 4.4;
            ctx.beginPath();
            ctx.moveTo(bx, -hs[k] * 0.5);
            ctx.lineTo(bx, hs[k] * 0.5);
            ctx.stroke();
          }
        } else {
          // Transparency ear + ambient sound waves glyph
          ctx.lineWidth = 1.85;
          ctx.beginPath();
          ctx.arc(-2.2, -1.2, 6.4, Math.PI * 0.85, Math.PI * 2.12);
          ctx.bezierCurveTo(4.2, 3.2, 1.8, 7.6, -1.2, 7.8);
          ctx.bezierCurveTo(-3.4, 8.0, -4.6, 6.2, -4.4, 4.4);
          ctx.stroke();
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(-2.0, -0.8, 3.0, Math.PI * 0.9, Math.PI * 2.0);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(4.8, -0.5, 4.4, -0.38 * Math.PI, 0.38 * Math.PI);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(4.8, -0.5, 7.6, -0.34 * Math.PI, 0.34 * Math.PI);
          ctx.stroke();
        }
        ctx.restore();
      }

      FORMA.createLoop(({ dt, elapsed }) => {
        const { width: w, height: h, dpr } = surface.resize();
        const fw = Math.max(1, Math.round(w * dpr));
        const fh = Math.max(1, Math.round(h * dpr));
        if (fgCanvas.width !== fw || fgCanvas.height !== fh) {
          fgCanvas.width = fw;
          fgCanvas.height = fh;
        }

        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#0088ff');
        const refract = Number(FORMA.params.refract ?? 0.03);
        const smoothK = Number(FORMA.params.smoothK ?? 0.022);
        const lay = getLayout(w, h);
        const S = lay.S;

        if (idle.idle) {
          const ph = elapsed % 6.0;
          activeIdx = ph < 2.1 ? 0 : (ph < 4.0 ? 1 : 2);
        }

        hoverSpring.set(hoverActive ? 1 : 0);
        const hov = hoverSpring.step(dt);
        const curMode = MODES[activeIdx];
        const modeCol = activeIdx === 0 ? accent : curMode.color;
        ampSpring.set(curMode.amp);
        const waveAmp = ampSpring.step(dt);

        const targetX = lay.startX + activeIdx * lay.slotW;
        if (!inited) {
          lensX.snap(targetX);
          inited = true;
        } else {
          lensX.set(targetX);
        }
        lensX.step(dt);

        const stretchX = 1 + Math.min(0.28, Math.abs(lensX.velocity) * 0.0005 / Math.max(S, 0.5));
        const lw = lay.slotW - 2 * S;
        const lh = lay.barH - 8 * S;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#ffffff';
          ctx.fillRect(0, 0, bw, bh);

          // Recessed neutral frosted gray segmented track baked below so WebGL2 lens refracts the rim & subtle depth cleanly
          ctx.save();
          ctx.beginPath();
          ctx.roundRect(lay.cx - lay.barW * 0.5, lay.barY - lay.barH * 0.5, lay.barW, lay.barH, lay.barH * 0.5);
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.08)' : 'rgba(130,136,150,0.14)';
          ctx.fill();
          ctx.restore();
        });

        const refrPx = 14 + (refract - 0.03) * 260;
        surface.renderLayers(
          [
            {
              x: lensX.value,
              y: lay.barY,
              w: lw,
              h: lh,
              r: lh * 0.5,
              sx: stretchX,
              sy: 1 / Math.sqrt(stretchX),
              refract: refrPx,
              dispersion: 0.22,
              frost: 0.45,
              bevel: 13 * S,
              tintAlpha: dark ? 0.22 : 0.64,
              rimOutline: 0.34,
              shadowScale: 0.85,
              glowColor: modeCol,
              glowStrength: 0.24,
              convexMag: 0.08,
              lightX: ptrX,
              lightY: ptrY,
              lightR: 56 * S,
              lightAlpha: hov * 0.7,
            },
            {
              x: lay.cx,
              y: lay.cardY,
              w: lay.cardW,
              h: lay.cardH,
              r: 22 * S,
              refract: refrPx * 0.9,
              dispersion: 0.16,
              frost: 1.4,
              bevel: 20 * S,
              tintAlpha: dark ? 0.18 : 0.62,
              rimOutline: 0.30,
              shadowScale: 1.15,
              glowColor: modeCol,
              glowStrength: activeIdx === 2 ? 0.46 : 0.22,
              lightX: ptrX,
              lightY: ptrY,
              lightR: 74 * S,
              lightAlpha: hov * 0.55,
            },
          ],
          {
            dark,
            shadowMul: 1.15,
            shadowY: 11 * S,
            hitBoxes: [
              { x: lay.cx - lay.cardW * 0.5 - 12 * S, y: lay.cardY - lay.cardH * 0.5 - 12 * S, w: lay.cardW + 24 * S, h: lay.cardH + 24 * S },
              { x: lay.cx - lay.barW * 0.5 - 12 * S, y: lay.barY - lay.barH * 0.5 - 16 * S, w: lay.barW + 24 * S, h: lay.barH + 32 * S },
            ],
          }
        );

        // Foreground DPR2 crisp typography & multi-layer waves inside top card
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        const cLeft = lay.cx - lay.cardW * 0.5;
        const cTop = lay.cardY - lay.cardH * 0.5;

        // Title top-left
        fgCtx.fillStyle = dark ? '#f8fafc' : '#1d1d1f';
        fgCtx.font = '600 ' + (12.5 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        fgCtx.textAlign = 'left';
        fgCtx.textBaseline = 'middle';
        fgCtx.fillText(curMode.title, cLeft + 18 * S, cTop + 24 * S);

        // Mode pill badge top-right
        fgCtx.font = '600 ' + (9.8 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        const bwText = fgCtx.measureText(curMode.badge).width;
        const badgeW = bwText + 16 * S;
        const badgeH = 20 * S;
        const badgeX = cLeft + lay.cardW - 18 * S - badgeW;
        const badgeY = cTop + 24 * S - badgeH * 0.5;
        fgCtx.beginPath();
        fgCtx.roundRect(badgeX, badgeY, badgeW, badgeH, badgeH * 0.5);
        fgCtx.fillStyle = modeCol + (dark ? '33' : '1d');
        fgCtx.fill();
        fgCtx.fillStyle = modeCol;
        fgCtx.textAlign = 'center';
        fgCtx.fillText(curMode.badge, badgeX + badgeW * 0.5, badgeY + badgeH * 0.5 + 0.5 * S);

        // Multi-layer silky braided acoustic wave visualizer inside card
        const waveY = lay.cardY + 16 * S;
        const wLeft = cLeft + 16 * S;
        const wSpan = lay.cardW - 32 * S;

        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.06)';
        fgCtx.lineWidth = 0.9 * S;
        fgCtx.beginPath();
        fgCtx.moveTo(wLeft, waveY);
        fgCtx.lineTo(wLeft + wSpan, waveY);
        fgCtx.stroke();

        const waves = [
          { freq: 2.9, speed: 3.1, phase: 0, alpha: 0.92, lw: 2.0, scale: 1.0 },
          { freq: 4.1, speed: -2.5, phase: 1.3, alpha: 0.54, lw: 1.5, scale: 0.78 },
          { freq: 2.1, speed: 2.2, phase: 2.6, alpha: 0.32, lw: 1.25, scale: 0.60 },
          { freq: 5.2, speed: 1.8, phase: 3.9, alpha: 0.20, lw: 1.0, scale: 0.44 },
        ];
        for (const wv of waves) {
          fgCtx.save();
          fgCtx.beginPath();
          for (let i = 0; i <= 72; i++) {
            const t = i / 72;
            const wx = wLeft + t * wSpan;
            const env = Math.pow(Math.sin(t * Math.PI), 1.15);
            const wy = waveY + Math.sin(t * Math.PI * 2 * wv.freq + elapsed * wv.speed + wv.phase) * waveAmp * wv.scale * S * env;
            if (i === 0) fgCtx.moveTo(wx, wy);
            else fgCtx.lineTo(wx, wy);
          }
          fgCtx.strokeStyle = modeCol;
          fgCtx.globalAlpha = wv.alpha;
          fgCtx.lineWidth = wv.lw * S;
          fgCtx.lineCap = 'round';
          fgCtx.stroke();
          fgCtx.restore();
        }

        // Razor-sharp undistorted mode glyphs on top of sliding crystal glass pill
        for (let i = 0; i < 3; i++) {
          const mx = lay.startX + i * lay.slotW;
          const isAct = i === activeIdx;
          const col = isAct ? modeCol : (dark ? 'rgba(245,245,247,0.48)' : '#787880');
          drawModeGlyph(fgCtx, MODES[i].id, mx, lay.barY, S * (isAct ? 1.02 : 0.92), col);
        }

        fgCtx.restore();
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
    summaryZh: '圆形晶透玻璃相机快门支持按压录像与右滑锁定：右拖时通过 WebGL2 SDF 平滑融合拉出液态桥连接右侧锁槽，锁定后中央化为红色方形停止键并弹出顶部的录制计时胶囊。',
    summaryEn: 'Circular crystal glass camera shutter supporting hold-to-record and slide-to-lock via a WebGL2 SDF liquid bridge into the right lock socket, popping a floating timer pill above.',
    tags: ['液态玻璃', '苹果风', 'WebGL2'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '快门高亮色', labelEn: 'Burst Accent', type: 'color', defaultValue: '#ff383c' },
      { key: 'refract', labelZh: '透镜折射', labelEn: 'Refraction', type: 'range', defaultValue: 0.03, min: 0.012, max: 0.07, step: 0.002 },
      { key: 'burstRate', labelZh: '连拍帧率', labelEn: 'Burst FPS', type: 'range', defaultValue: 14, min: 6, max: 24, step: 1 },
    ],
    designNotes: {
      intentZh: '高保真演绎 iPhone 相机快门「待机 -> 红色录像 -> 右滑液态桥融合锁槽 -> 锁定方形停止键 + 独立锁球」四阶段物理交互。',
      intentEn: 'Models the full 4-stage iPhone shutter slide-to-lock gesture: ready, red capture, SDF liquid-bridge lock drag, and locked square stop state.',
      useCasesZh: ['移动端相机核心快门控件', '按住/右滑二合一高阶触发器'],
      useCasesEn: ['Mobile camera primary shutter control', 'Dual-action tap-or-slide trigger'],
      engineeringZh: ['快门晶球与右侧锁槽在右滑时通过 smoothK 融合成哑铃液桥', '顶部浮出带红点脉动的等宽录制计时胶囊'],
      engineeringEn: ['Shutter orb and lock socket fuse via smooth-min into a sleek dumbbell bridge', 'Floating tabular-nums recording timer pill pops above with spring physics'],
    },
    html: '<canvas id="lg-shutter" class="lg-canvas"></canvas><canvas id="lg-shutter-fg" class="lg-fg"></canvas>',
    css: '.lg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: grab; touch-action: none; } .lg-fg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; pointer-events: none; }',
    js: `
      const canvas = document.getElementById('lg-shutter');
      const fgCanvas = document.getElementById('lg-shutter-fg');
      const fgCtx = fgCanvas.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2500);

      let dragging = false;
      let hoverActive = false;
      let ptrX = 0;
      let ptrY = 0;
      let startX = 0;
      let recording = false;
      let locked = false;
      let bursting = false;
      let recSeconds = 0;
      let burstCount = 0;
      let burstAccum = 0;

      const dragSpring = new FORMA.Spring(0, { stiffness: 250, damping: 22 });
      const recSpring = new FORMA.Spring(0, { stiffness: 260, damping: 22 });
      const lockSpring = new FORMA.Spring(0, { stiffness: 280, damping: 22 });
      const burstSpring = new FORMA.Spring(0, { stiffness: 260, damping: 22 });
      const pillSpring = new FORMA.Spring(0, { stiffness: 280, damping: 20 });
      const hoverSpring = new FORMA.Spring(0, { stiffness: 240, damping: 22 });

      FORMA.onUpdate(({ reason }) => {
        if (reason === 'reset') {
          dragging = false;
          recording = false;
          locked = false;
          bursting = false;
          recSeconds = 0;
          burstCount = 0;
          burstAccum = 0;
          dragSpring.snap(0);
          recSpring.snap(0);
          lockSpring.snap(0);
          burstSpring.snap(0);
          pillSpring.snap(0);
          hoverSpring.snap(0);
        }
      });

      canvas.addEventListener('pointerdown', (e) => {
        canvas.setPointerCapture(e.pointerId);
        idle.markInput();
        if (locked) {
          locked = false;
          recording = false;
          bursting = false;
          recSeconds = 0;
          dragSpring.set(0);
          return;
        }
        dragging = true;
        recording = true;
        bursting = false;
        burstCount = 0;
        startX = e.clientX;
      });
      canvas.addEventListener('pointermove', (e) => {
        const r = canvas.getBoundingClientRect();
        ptrX = e.clientX - r.left;
        ptrY = e.clientY - r.top;
        hoverActive = true;
        if (!dragging) return;
        const S = Math.min(r.width / 580, r.height / 380);
        const dx = FORMA.clamp((e.clientX - startX) / Math.max(S, 0.5), -84, 86);
        dragSpring.set(dx);
        if (dx < -16) {
          bursting = true;
          recording = false;
        } else {
          bursting = false;
          recording = true;
        }
        if (dx > 56) {
          locked = true;
          dragging = false;
          dragSpring.set(0);
        }
      });
      canvas.addEventListener('pointerleave', () => { hoverActive = false; });
      canvas.addEventListener('pointerup', () => {
        if (!dragging) return;
        dragging = false;
        if (!locked) {
          bursting = false;
          recording = false;
          recSeconds = 0;
        }
        dragSpring.set(0);
      });

      function drawPadlock(ctx, x, y, S, col, isClosed) {
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(S, S);
        ctx.strokeStyle = col;
        ctx.fillStyle = col;
        ctx.lineWidth = 1.9;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        // Shackle
        ctx.beginPath();
        if (isClosed) {
          ctx.arc(0, -3.5, 4.2, Math.PI, 0);
          ctx.lineTo(4.2, 0.5);
          ctx.moveTo(-4.2, -3.5);
          ctx.lineTo(-4.2, 0.5);
        } else {
          ctx.arc(0, -4.5, 4.2, Math.PI, -0.15 * Math.PI);
          ctx.moveTo(-4.2, -4.5);
          ctx.lineTo(-4.2, 0.5);
        }
        ctx.stroke();
        // Body
        ctx.beginPath();
        ctx.roundRect(-6, 0, 12, 9.5, 2.6);
        ctx.fill();
        // Tiny keyhole dot
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(0, 4.6, 1.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      FORMA.createLoop(({ dt, elapsed }) => {
        const { width: w, height: h, dpr } = surface.resize();
        const fw = Math.max(1, Math.round(w * dpr));
        const fh = Math.max(1, Math.round(h * dpr));
        if (fgCanvas.width !== fw || fgCanvas.height !== fh) {
          fgCanvas.width = fw;
          fgCanvas.height = fh;
        }

        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#ff383c');
        const refract = Number(FORMA.params.refract ?? 0.03);
        const burstRate = Number(FORMA.params.burstRate ?? 14);
        const S = Math.min(w / 580, h / 380);

        // Idle choreographed bidirectional demo: Calm Ready -> Red Press -> Right Lock -> Locked -> Burst -> Ready
        if (idle.idle) {
          const ph = elapsed % 6.8;
          if (ph < 1.85) {
            recording = false;
            locked = false;
            bursting = false;
            dragSpring.set(0);
            recSeconds = 0;
            burstCount = 0;
          } else if (ph < 2.65) {
            recording = true;
            locked = false;
            bursting = false;
            dragSpring.set(0);
            recSeconds = ph - 1.85;
          } else if (ph < 3.65) {
            recording = true;
            locked = false;
            bursting = false;
            dragSpring.set(FORMA.smoothstep(2.65, 3.45, ph) * 62);
            recSeconds = 0.8 + (ph - 2.65);
          } else if (ph < 4.95) {
            recording = true;
            locked = true;
            bursting = false;
            dragSpring.set(0);
            recSeconds = ph - 3.65;
          } else if (ph < 6.05) {
            recording = false;
            locked = false;
            bursting = true;
            dragSpring.set(-54);
            burstCount = Math.max(1, Math.min(24, Math.floor((ph - 4.95) * 10) + 1));
          } else {
            recording = false;
            locked = false;
            bursting = false;
            dragSpring.set(0);
            recSeconds = 0;
            burstCount = 0;
          }
        } else {
          if (recording) {
            recSeconds += dt;
          } else {
            recSeconds = 0;
          }
          if (bursting) {
            burstAccum += dt * burstRate;
            if (burstAccum >= 1) {
              const inc = Math.floor(burstAccum);
              burstAccum -= inc;
              burstCount = Math.min(99, Math.max(1, burstCount + inc));
            }
            if (burstCount === 0) burstCount = 1;
          } else {
            burstAccum = 0;
          }
        }

        hoverSpring.set(hoverActive ? 1 : 0);
        const hov = hoverSpring.step(dt);
        recSpring.set(recording ? 1 : 0);
        lockSpring.set(locked ? 1 : 0);
        burstSpring.set(bursting ? 1 : 0);
        const showPill = (recording && (dragSpring.value > 14 || locked)) || bursting;
        pillSpring.set(showPill ? 1 : 0);

        const dx = dragSpring.step(dt);
        const recT = FORMA.clamp(recSpring.step(dt), 0, 1);
        const lockT = FORMA.clamp(lockSpring.step(dt), 0, 1);
        const burstT = FORMA.clamp(burstSpring.step(dt), 0, 1);
        const pillT = FORMA.clamp(pillSpring.step(dt), 0, 1);
        const redGlowT = Math.max(recT, hov * 0.78 * (1 - burstT));

        const cx = w * 0.5;
        const cy = h * 0.52;
        const trackW = 282 * S;
        const trackH = 64 * S;
        const leftIconX = cx - 92 * S;
        const lockX = cx + 92 * S;
        const shutterX = cx + dx * S * 0.24;
        const shutterR = 27.5 * S;

        const rightPull = FORMA.clamp(dx / 62, 0, 1);
        const rightOrbX = FORMA.lerp(shutterX, lockX, rightPull);
        const leftPull = FORMA.clamp(-dx / 60, 0, 1);
        const burstOrbX = leftPull > 0.25 ? FORMA.lerp(shutterX, leftIconX, leftPull) : leftIconX;

        const pillY = cy - 56 * S;
        const pillW = 78 * S;
        const pillH = 26 * S;
        const burstBlue = '#0088ff';

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#ffffff';
          ctx.fillRect(0, 0, bw, bh);

          // Recessed neutral frosted gray track pill
          ctx.save();
          ctx.beginPath();
          ctx.roundRect(cx - trackW * 0.5, cy - trackH * 0.5, trackW, trackH, trackH * 0.5);
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.08)' : 'rgba(130,136,150,0.14)';
          ctx.fill();
          ctx.restore();
        });

        const refrPx = 16 + (refract - 0.03) * 320;
        const activeGlowCol = burstT > redGlowT ? burstBlue : accent;
        const slots = [];
        slots.push({
          x: shutterX,
          y: cy,
          r: shutterR,
          circle: true,
          refract: refrPx,
          dispersion: 0.22,
          frost: 0.4,
          bevel: 16 * S,
          tintAlpha: dark ? 0.22 : 0.62,
          rimOutline: 0.34,
          shadowScale: 1.0,
          glowColor: activeGlowCol,
          glowStrength: redGlowT * 0.46 + burstT * 0.42,
          lightX: ptrX,
          lightY: ptrY,
          lightR: 54 * S,
          lightAlpha: hov * 0.65,
        });
        if (lockT > 0.04) {
          slots.push({
            x: lockX,
            y: cy,
            r: 22 * S * lockT,
            circle: true,
            refract: 14,
            dispersion: 0.18,
            frost: 0.5,
            bevel: 12 * S,
            tintAlpha: dark ? 0.24 : 0.68,
            rimOutline: 0.32,
            opacity: lockT,
            shadowScale: 0.85,
            glowColor: accent,
            glowStrength: 0.38 * lockT,
          });
        }
        if (burstT > 0.04) {
          slots.push({
            x: burstOrbX,
            y: cy,
            r: 22 * S * burstT,
            circle: true,
            refract: 14,
            dispersion: 0.18,
            frost: 0.5,
            bevel: 12 * S,
            tintAlpha: dark ? 0.24 : 0.68,
            rimOutline: 0.32,
            opacity: burstT,
            shadowScale: 0.85,
            glowColor: burstBlue,
            glowStrength: 0.38 * burstT,
          });
        }
        if (rightPull > 0.08) {
          const bLeft = shutterX - shutterR;
          const bRight = Math.max(shutterX + shutterR, rightOrbX + 21 * S);
          slots.push({
            x: (bLeft + bRight) * 0.5,
            y: cy,
            w: bRight - bLeft,
            h: shutterR * 1.82,
            r: shutterR * 0.91,
            refract: 14,
            dispersion: 0.18,
            frost: 0.6,
            bevel: 14 * S,
            tintAlpha: dark ? 0.22 : 0.64,
            rimOutline: 0.30,
            shadowScale: 0.9,
            glowColor: accent,
            glowStrength: 0.32 * rightPull,
          });
        }
        if (pillT > 0.04) {
          slots.push({
            x: cx,
            y: pillY,
            w: pillW * (0.85 + 0.15 * pillT),
            h: pillH * (0.85 + 0.15 * pillT),
            r: pillH * 0.5,
            refract: 12,
            dispersion: 0.16,
            frost: 0.8,
            bevel: 10 * S,
            tintAlpha: dark ? 0.24 : 0.72,
            rimOutline: 0.28,
            opacity: pillT,
            shadowScale: 0.8,
          });
        }

        surface.renderLayers(slots, {
          dark,
          shadowMul: 1.15,
          shadowY: 10 * S,
          hitBoxes: [{ x: cx - trackW * 0.5 - 24 * S, y: cy - trackH * 0.5 - 28 * S, w: trackW + 48 * S, h: trackH + 56 * S }],
        });

        // Foreground DPR2 crisp shutter UI
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        if (burstT < 0.45) {
          fgCtx.save();
          fgCtx.globalAlpha = 1 - burstT * 2.2;
          fgCtx.translate(leftIconX, cy);
          fgCtx.scale(S * 0.92, S * 0.92);
          fgCtx.fillStyle = dark ? 'rgba(255,255,255,0.42)' : '#8e8e93';
          fgCtx.beginPath();
          fgCtx.roundRect(-8, -5, 11, 9, 2.2);
          fgCtx.fill();
          fgCtx.globalAlpha *= 0.45;
          fgCtx.beginPath();
          fgCtx.roundRect(-4.5, -8.5, 11, 9, 2.2);
          fgCtx.fill();
          fgCtx.restore();
        }

        fgCtx.fillStyle = dark ? 'rgba(255,255,255,0.22)' : 'rgba(142,142,147,0.34)';
        fgCtx.font = '600 ' + (11 * S).toFixed(1) + 'px -apple-system, sans-serif';
        fgCtx.textAlign = 'center';
        fgCtx.textBaseline = 'middle';
        if (leftPull < 0.25 && burstT < 0.35) {
          fgCtx.fillText('‹ ‹ ‹', cx - 48 * S, cy);
        }
        if (rightPull < 0.25 && lockT < 0.35) {
          fgCtx.fillText('› › ›', cx + 48 * S, cy);
        }

        if (burstT > 0.05) {
          fgCtx.save();
          fgCtx.globalAlpha = burstT;
          const bx = burstOrbX;
          const progR = 15.5 * S;
          fgCtx.beginPath();
          fgCtx.arc(bx, cy, progR, 0, Math.PI * 2);
          fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.14)' : 'rgba(0,136,255,0.16)';
          fgCtx.lineWidth = 2.4 * S;
          fgCtx.stroke();

          const bFrac = FORMA.clamp((burstCount % 24) / 24, 0.08, 1);
          fgCtx.beginPath();
          fgCtx.arc(bx, cy, progR, -Math.PI * 0.5, -Math.PI * 0.5 + bFrac * Math.PI * 2);
          fgCtx.strokeStyle = burstBlue;
          fgCtx.lineWidth = 2.6 * S;
          fgCtx.lineCap = 'round';
          fgCtx.stroke();

          const bStr = (burstCount < 10 ? '0' : '') + String(burstCount);
          fgCtx.fillStyle = dark ? '#ffffff' : '#1d1d1f';
          fgCtx.font = '700 ' + (10.5 * S).toFixed(1) + 'px "SF Mono", ui-monospace, monospace';
          fgCtx.textAlign = 'center';
          fgCtx.textBaseline = 'middle';
          fgCtx.fillText(bStr, bx, cy + 0.5 * S);
          fgCtx.restore();
        }

        const padX = rightPull > 0.08 ? FORMA.lerp(lockX, rightOrbX, rightPull * 0.35) : lockX;
        const padCol = lockT > 0.45
          ? accent
          : (rightPull > 0.45 ? (dark ? '#ffffff' : '#1d1d1f') : (dark ? 'rgba(255,255,255,0.52)' : '#6e6e73'));
        drawPadlock(fgCtx, padX, cy, S * 0.96, padCol, lockT > 0.45 || rightPull > 0.65);

        // Inner shutter core: crisp white circle -> red hover/record circle -> frosted white square stop when locked
        const coreSize = FORMA.lerp(18.5 * S, 10.2 * S, lockT) * 2;
        const coreR = FORMA.lerp(coreSize * 0.5, 5.2 * S, lockT);
        fgCtx.save();
        fgCtx.beginPath();
        fgCtx.roundRect(shutterX - coreSize * 0.5, cy - coreSize * 0.5, coreSize, coreSize, coreR);
        if (lockT > 0.45) {
          fgCtx.fillStyle = dark ? '#f8fafc' : '#ffffff';
          fgCtx.shadowColor = 'rgba(15,23,42,0.14)';
          fgCtx.shadowBlur = 8 * S;
          fgCtx.fill();
          fgCtx.shadowColor = 'transparent';
          fgCtx.strokeStyle = 'rgba(15,23,42,0.10)';
          fgCtx.lineWidth = 1.0 * S;
          fgCtx.stroke();
        } else if (redGlowT > 0.05) {
          const rCol = FORMA.hexToRgbNorm(accent);
          const rr = Math.round(FORMA.lerp(248, rCol[0] * 255, redGlowT));
          const rg = Math.round(FORMA.lerp(249, rCol[1] * 255, redGlowT));
          const rb = Math.round(FORMA.lerp(252, rCol[2] * 255, redGlowT));
          fgCtx.fillStyle = 'rgba(' + rr + ',' + rg + ',' + rb + ',' + (0.85 + 0.15 * redGlowT).toFixed(2) + ')';
          fgCtx.fill();
        } else {
          fgCtx.fillStyle = dark ? '#e2e8f0' : '#ffffff';
          fgCtx.fill();
          fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.28)' : 'rgba(15,23,42,0.08)';
          fgCtx.lineWidth = 1.0 * S;
          fgCtx.stroke();
        }
        fgCtx.restore();

        // Floating status pill above
        if (pillT > 0.04) {
          const isBurstPill = burstT > recT;
          const secs = Math.floor(recSeconds);
          const pillLabel = isBurstPill ? 'BURST' : ('00:' + (secs < 10 ? '0' : '') + (secs % 60));
          const dotCol = isBurstPill ? burstBlue : accent;
          fgCtx.save();
          fgCtx.globalAlpha = pillT;
          const scP = 0.85 + 0.15 * pillT;
          fgCtx.translate(cx, pillY);
          fgCtx.scale(scP, scP);

          const dotAlpha = 0.55 + 0.45 * Math.sin(elapsed * 6.5);
          fgCtx.fillStyle = dotCol;
          fgCtx.globalAlpha = pillT * dotAlpha;
          fgCtx.beginPath();
          fgCtx.arc(-pillW * 0.27, 0, 2.8 * S, 0, Math.PI * 2);
          fgCtx.fill();

          fgCtx.globalAlpha = pillT;
          fgCtx.fillStyle = isBurstPill ? burstBlue : (dark ? '#f8fafc' : '#1d1d1f');
          fgCtx.font = '700 ' + (10.5 * S).toFixed(1) + (isBurstPill ? 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif' : 'px "SF Mono", ui-monospace, monospace');
          fgCtx.textAlign = 'left';
          fgCtx.textBaseline = 'middle';
          fgCtx.fillText(pillLabel, -pillW * 0.14, 0.5 * S);
          fgCtx.restore();
        }

        fgCtx.restore();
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
    summaryZh: '双层晶透液态玻璃曝光控制器：上方胶囊内置太阳图标、实时明暗渐变天际线预览条与 EV 读数，下方精密水平微刻度拨轮配中央琥珀指针凸面玻璃透镜。',
    summaryEn: 'Dual crystal Liquid Glass exposure control: live sky-horizon brightness preview pill above a fine-tick horizontal EV dial with a central convex magnifier lens and amber needle.',
    tags: ['液态玻璃', '苹果风', 'WebGL2'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '刻度指针色', labelEn: 'Dial Accent', type: 'color', defaultValue: '#ff8d28' },
      { key: 'refract', labelZh: '中心透镜折射', labelEn: 'Lens Refraction', type: 'range', defaultValue: 0.032, min: 0.012, max: 0.072, step: 0.002 },
      { key: 'snapStrength', labelZh: '磁吸阻尼', labelEn: 'Detent Snap', type: 'range', defaultValue: 0.72, min: 0.1, max: 0.95, step: 0.05 },
    ],
    designNotes: {
      intentZh: '让精密 EV 曝光刻度滑过中央晶透方形透镜并实时驱动上方天际线预览条从蓝调暮色渐变至暖金高光。',
      intentEn: 'Scrolls precision EV ticks beneath a floating central glass magnifier while driving a live sky-horizon exposure bar above.',
      useCasesZh: ['专业影像曝光/色温精密拨轮', '数值微调尺与音频增益滚轮'],
      useCasesEn: ['Pro camera exposure / white-balance dial', 'Precision numeric scrubber & gain wheel'],
      engineeringZh: ['FORMA.magneticSnap 在整数与 0.5 EV 刻度提供磁吸阻尼', '上方胶囊微型风景渐变随 EV 实时变化色温与亮度'],
      engineeringEn: ['FORMA.magneticSnap attracts toward 0.0 and 0.5 EV stops', 'Mini horizon gradient shifts smoothly between twilight blue and warm daylight'],
    },
    html: '<canvas id="lg-exposure" class="lg-canvas"></canvas><canvas id="lg-exposure-fg" class="lg-fg"></canvas>',
    css: '.lg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: ew-resize; touch-action: none; } .lg-fg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; pointer-events: none; }',
    js: `
      const canvas = document.getElementById('lg-exposure');
      const fgCanvas = document.getElementById('lg-exposure-fg');
      const fgCtx = fgCanvas.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2500);

      const STOPS = [-2, -1.5, -1, -0.5, 0, 0.5, 1, 1.5, 2];
      let evRaw = 0.0;
      let dragging = false;
      let hoverActive = false;
      let ptrX = 0;
      let ptrY = 0;
      let startX = 0;
      let startEv = 0.0;
      const evSpring = new FORMA.Spring(0.0, { stiffness: 250, damping: 24 });
      const hoverSpring = new FORMA.Spring(0, { stiffness: 220, damping: 24 });

      FORMA.onUpdate(({ reason }) => {
        if (reason === 'reset') {
          evRaw = 0.0;
          evSpring.snap(0.0);
          hoverSpring.snap(0);
        }
      });

      canvas.addEventListener('pointerdown', (e) => {
        canvas.setPointerCapture(e.pointerId);
        idle.markInput();
        dragging = true;
        startX = e.clientX;
        startEv = evRaw;
      });
      canvas.addEventListener('pointermove', (e) => {
        const r = canvas.getBoundingClientRect();
        ptrX = e.clientX - r.left;
        ptrY = e.clientY - r.top;
        hoverActive = true;
        if (!dragging) return;
        const S = Math.min(r.width / 580, r.height / 380);
        const dx = (e.clientX - startX) / Math.max(S, 0.5);
        evRaw = FORMA.clamp(startEv + dx / 68, -2.0, 2.0);
        const snap = Number(FORMA.params.snapStrength ?? 0.72);
        evSpring.set(FORMA.magneticSnap(evRaw, STOPS, 0.1, snap));
      });
      canvas.addEventListener('pointerleave', () => { hoverActive = false; });
      canvas.addEventListener('pointerup', () => { dragging = false; });

      function drawSunIcon(ctx, x, y, S, col) {
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(S, S);
        ctx.fillStyle = col;
        ctx.strokeStyle = col;
        ctx.lineWidth = 1.65;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(0, 0, 3.6, 0, Math.PI * 2);
        ctx.fill();
        for (let k = 0; k < 8; k++) {
          const a = (k * Math.PI) / 4;
          ctx.beginPath();
          ctx.moveTo(Math.cos(a) * 5.8, Math.sin(a) * 5.8);
          ctx.lineTo(Math.cos(a) * 8.2, Math.sin(a) * 8.2);
          ctx.stroke();
        }
        ctx.restore();
      }

      FORMA.createLoop(({ dt, elapsed }) => {
        const { width: w, height: h, dpr } = surface.resize();
        const fw = Math.max(1, Math.round(w * dpr));
        const fh = Math.max(1, Math.round(h * dpr));
        if (fgCanvas.width !== fw || fgCanvas.height !== fh) {
          fgCanvas.width = fw;
          fgCanvas.height = fh;
        }

        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#ff8d28');
        const refract = Number(FORMA.params.refract ?? 0.032);
        const snap = Number(FORMA.params.snapStrength ?? 0.72);
        const S = Math.min(w / 580, h / 380);

        if (idle.idle) {
          const ph = elapsed % 6.0;
          let target = 0.0;
          if (ph < 1.95) target = 0.0;
          else if (ph < 3.45) target = 0.6;
          else if (ph < 4.95) target = -1.0;
          else target = 0.0;
          evRaw = target;
          evSpring.set(FORMA.magneticSnap(target, STOPS, 0.08, snap));
        }

        hoverSpring.set(hoverActive ? 1 : 0);
        const hov = hoverSpring.step(dt);
        const ev = evSpring.step(dt);
        const cx = w * 0.5;
        const prevY = h * 0.37;
        const dialY = h * 0.59;
        const prevW = 306 * S;
        const prevH = 48 * S;
        const dialW = 342 * S;
        const dialH = 56 * S;
        const lensW = 70 * S;
        const lensH = 66 * S;
        const normBright = FORMA.clamp((ev + 2) / 4, 0, 1);

        const auraCol = ev > 0.15 ? '#f59e0b' : '#94a3b8';

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#efeff4';
          ctx.fillRect(0, 0, bw, bh);

          // Bake EV dial track & precision ticks into background so central WebGL2 lens physically magnifies & refracts them with RGB chromatic dispersion!
          const dLeft = cx - dialW * 0.5;
          ctx.save();
          ctx.beginPath();
          ctx.roundRect(dLeft, dialY - dialH * 0.5, dialW, dialH, dialH * 0.5);
          ctx.fillStyle = dark ? 'rgba(28,31,40,0.86)' : 'rgba(248,249,252,0.92)';
          ctx.fill();
          ctx.clip();

          const pxPerEv = 96 * S;
          for (let i = -24; i <= 24; i++) {
            const val = i * 0.2;
            const tx = cx + (val - ev) * pxPerEv;
            if (tx < dLeft + 10 * S || tx > dLeft + dialW - 10 * S) continue;
            const isInt = i % 5 === 0;
            const fade = FORMA.clamp(1 - Math.abs(tx - cx) / (dialW * 0.48), 0.12, 1);
            const th = (isInt ? 17 : 9.5) * S;

            ctx.strokeStyle = dark
              ? 'rgba(248,250,252,' + (fade * (isInt ? 0.80 : 0.42)).toFixed(3) + ')'
              : 'rgba(29,29,31,' + (fade * (isInt ? 0.82 : 0.36)).toFixed(3) + ')';
            ctx.lineWidth = (isInt ? 1.7 : 1.15) * S;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(tx, dialY - th * 0.5 - 5 * S);
            ctx.lineTo(tx, dialY + th * 0.5 - 5 * S);
            ctx.stroke();

            if (isInt) {
              const lbl = i === 0 ? '0' : (val > 0 ? '+' + Math.round(val) : String(Math.round(val)));
              ctx.fillStyle = dark
                ? 'rgba(248,250,252,' + (fade * 0.72).toFixed(3) + ')'
                : 'rgba(29,29,31,' + (fade * 0.84).toFixed(3) + ')';
              ctx.font = '600 ' + (9.5 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              ctx.fillText(lbl, tx, dialY + 14.5 * S);
            }
          }
          ctx.restore();
        });

        const refrPx = 14 + (refract - 0.032) * 260;
        surface.renderLayers(
          [
            {
              x: cx,
              y: dialY,
              w: lensW,
              h: lensH,
              r: 18 * S,
              refract: refrPx,
              dispersion: 0.20,
              frost: 0.3,
              bevel: 14 * S,
              tintAlpha: dark ? 0.16 : 0.34,
              rimOutline: 0.34,
              shadowScale: 0.95,
              glowColor: auraCol,
              glowStrength: ev > 0.15 ? (0.12 + ev * 0.12) : 0.04,
              convexMag: 0.12,
              lightX: ptrX,
              lightY: ptrY,
              lightR: 56 * S,
              lightAlpha: hov * 0.72,
            },
            {
              x: cx,
              y: dialY,
              w: dialW,
              h: dialH,
              r: dialH * 0.5,
              refract: 10,
              dispersion: 0.10,
              frost: 0.45,
              bevel: 16 * S,
              tintAlpha: dark ? 0.14 : 0.16,
              rimOutline: 0.28,
              shadowScale: 0.95,
              glowColor: auraCol,
              glowStrength: ev > 0.15 ? ev * 0.08 : 0.0,
            },
            {
              x: cx,
              y: prevY,
              w: prevW,
              h: prevH,
              r: prevH * 0.5,
              refract: 13,
              dispersion: 0.14,
              frost: 1.2,
              bevel: 14 * S,
              tintAlpha: dark ? 0.20 : 0.62,
              rimOutline: 0.30,
              shadowScale: 0.98,
              glowColor: auraCol,
              glowStrength: ev > 0.15 ? ev * 0.12 : 0.0,
              lightX: ptrX,
              lightY: ptrY,
              lightR: 60 * S,
              lightAlpha: hov * 0.5,
            },
          ],
          {
            dark,
            shadowMul: 1.12,
            shadowY: 10 * S,
            hitBoxes: [
              { x: cx - prevW * 0.5 - 12 * S, y: prevY - prevH * 0.5 - 12 * S, w: prevW + 24 * S, h: prevH + 24 * S },
              { x: cx - dialW * 0.5 - 16 * S, y: dialY - lensH * 0.5 - 14 * S, w: dialW + 32 * S, h: lensH + 28 * S },
            ],
          }
        );

        // Foreground DPR2 crisp preview bar, sun glyph, EV readout & amber needle
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        const pLeft = cx - prevW * 0.5;
        const sunCol = ev > 0.12 ? accent : (ev < -0.12 ? '#1e3a8a' : (dark ? '#e2e8f0' : '#1d1d1f'));
        drawSunIcon(fgCtx, pLeft + 24 * S, prevY, S * 0.96, sunCol);

        // Vivid sky-horizon preview bar inside top pill
        const barX = pLeft + 46 * S;
        const barW = prevW - 118 * S;
        const barH = 24 * S;
        fgCtx.save();
        fgCtx.beginPath();
        fgCtx.roundRect(barX, prevY - barH * 0.5, barW, barH, barH * 0.5);
        fgCtx.clip();

        const skyG = fgCtx.createLinearGradient(barX, prevY - barH * 0.5, barX, prevY + barH * 0.5);
        if (normBright < 0.42) {
          // Deep twilight indigo -> clear blue
          const t = normBright / 0.42;
          skyG.addColorStop(0, 'rgb(' + Math.round(FORMA.lerp(12, 68, t)) + ',' + Math.round(FORMA.lerp(20, 146, t)) + ',' + Math.round(FORMA.lerp(46, 232, t)) + ')');
          skyG.addColorStop(0.58, 'rgb(' + Math.round(FORMA.lerp(22, 138, t)) + ',' + Math.round(FORMA.lerp(34, 196, t)) + ',' + Math.round(FORMA.lerp(72, 246, t)) + ')');
          skyG.addColorStop(1, 'rgb(' + Math.round(FORMA.lerp(16, 178, t)) + ',' + Math.round(FORMA.lerp(24, 170, t)) + ',' + Math.round(FORMA.lerp(48, 152, t)) + ')');
        } else {
          // Bright Apple blue sky -> golden bright exposure
          const t = (normBright - 0.42) / 0.58;
          skyG.addColorStop(0, 'rgb(' + Math.round(FORMA.lerp(72, 224, t)) + ',' + Math.round(FORMA.lerp(154, 236, t)) + ',' + Math.round(FORMA.lerp(238, 250, t)) + ')');
          skyG.addColorStop(0.58, 'rgb(' + Math.round(FORMA.lerp(150, 252, t)) + ',' + Math.round(FORMA.lerp(206, 246, t)) + ',' + Math.round(FORMA.lerp(248, 232, t)) + ')');
          skyG.addColorStop(1, 'rgb(' + Math.round(FORMA.lerp(194, 244, t)) + ',' + Math.round(FORMA.lerp(186, 228, t)) + ',' + Math.round(FORMA.lerp(164, 198, t)) + ')');
        }
        fgCtx.fillStyle = skyG;
        fgCtx.fillRect(barX, prevY - barH * 0.5, barW, barH);

        const sunX = barX + barW * 0.54;
        const sunY = prevY + 1 * S;
        const sunBloom = fgCtx.createRadialGradient(sunX, sunY, 1 * S, sunX, sunY, barW * 0.44);
        sunBloom.addColorStop(0, 'rgba(255,254,242,' + (0.25 + normBright * 0.72).toFixed(2) + ')');
        sunBloom.addColorStop(0.32, 'rgba(255,238,188,' + (0.14 + normBright * 0.46).toFixed(2) + ')');
        sunBloom.addColorStop(1, 'rgba(255,244,210,0)');
        fgCtx.fillStyle = sunBloom;
        fgCtx.fillRect(barX, prevY - barH * 0.5, barW, barH);
        fgCtx.restore();

        fgCtx.beginPath();
        fgCtx.roundRect(barX, prevY - barH * 0.5, barW, barH, barH * 0.5);
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.20)' : 'rgba(15,23,42,0.10)';
        fgCtx.lineWidth = 0.9 * S;
        fgCtx.stroke();

        // Crisp EV readout right side
        const sign = ev > 0.04 ? '+' : '';
        const valText = sign + (Math.abs(ev) < 0.04 ? '0.0' : ev.toFixed(1));
        fgCtx.textAlign = 'right';
        fgCtx.textBaseline = 'middle';
        fgCtx.fillStyle = dark ? '#f8fafc' : '#1d1d1f';
        fgCtx.font = '700 ' + (12.2 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", monospace';
        fgCtx.fillText(valText, pLeft + prevW - 31 * S, prevY + 0.5 * S);
        fgCtx.fillStyle = ev > 0.12 ? accent : (dark ? 'rgba(248,250,252,0.48)' : '#8e8e93');
        fgCtx.font = '700 ' + (9.2 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        fgCtx.fillText('EV', pLeft + prevW - 13 * S, prevY + 0.8 * S);

        // Crisp center amber indicator needle + top dot inside central magnifier
        fgCtx.fillStyle = accent;
        fgCtx.beginPath();
        fgCtx.arc(cx, dialY - lensH * 0.5 + 9 * S, 2.1 * S, 0, Math.PI * 2);
        fgCtx.fill();
        fgCtx.beginPath();
        fgCtx.roundRect(cx - 1.3 * S, dialY - 12 * S, 2.6 * S, 22 * S, 1.3 * S);
        fgCtx.fill();

        fgCtx.restore();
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
    summaryZh: '上方圆角实时取景卡片呈现海角灯塔光学变焦画面与黄色自动对焦框，下方 0.5× / 1× / 2× / 5× 晶透液态玻璃刻度变焦胶囊配速度拉伸放大透镜。',
    summaryEn: 'Rounded coastal lighthouse viewfinder card with live optical zoom and AF reticle above a 0.5x / 1x / 2x / 5x Liquid Glass zoom pill with fine top ticks and velocity-stretched glass lens.',
    tags: ['液态玻璃', '苹果风', 'WebGL2', '光学透镜'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '焦段高亮色', labelEn: 'Focal Accent', type: 'color', defaultValue: '#0088ff' },
      { key: 'refract', labelZh: '透镜折射', labelEn: 'Refraction', type: 'range', defaultValue: 0.03, min: 0.012, max: 0.072, step: 0.002 },
      { key: 'smoothK', labelZh: '液态融合', labelEn: 'Blend', type: 'range', defaultValue: 0.022, min: 0.006, max: 0.05, step: 0.002 },
    ],
    designNotes: {
      intentZh: '用全矢量程序化绘制的海岸红白灯塔风景实时响应 0.5× 至 5× 光学变焦，与下方晶透四档液态玻璃滑动胶囊精准同步。',
      intentEn: 'Pairs a procedurally painted coastal lighthouse viewfinder scaling smoothly across 0.5x-5x with a 4-stop Liquid Glass focal capsule.',
      useCasesZh: ['相机与地图多倍率缩放控件', '3D 画布与设计工具视口倍率轮'],
      useCasesEn: ['Camera and map multi-stop zoom dial', '3D viewport magnification wheel'],
      engineeringZh: ['零外部图片依赖的程序化海岸灯塔场景支持任意高分屏缩放', '弹簧连续插值倍率并联动黄色自动对焦框呼吸反馈'],
      engineeringEn: ['Zero-asset procedural coastal lighthouse canvas stays crisp at any zoom factor', 'Spring-damped optical zoom synced with an autofocus reticle lock'],
    },
    html: '<canvas id="lg-zoom" class="lg-canvas"></canvas><canvas id="lg-zoom-fg" class="lg-fg"></canvas>',
    css: '.lg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; } .lg-fg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; pointer-events: none; }',
    js: `
      const canvas = document.getElementById('lg-zoom');
      const fgCanvas = document.getElementById('lg-zoom-fg');
      const fgCtx = fgCanvas.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2500);

      const PRESETS = [
        { label: '0.5x', scale: 1.0 },
        { label: '1x', scale: 1.52 },
        { label: '2x', scale: 2.22 },
        { label: '5x', scale: 3.18 },
      ];

      let activeIdx = 0;
      let dragging = false;
      let hoverActive = false;
      let ptrX = 0;
      let ptrY = 0;
      let startX = 0;
      let startPos = 0;
      const posSpring = new FORMA.Spring(0, { stiffness: 250, damping: 24 });
      const zoomSpring = new FORMA.Spring(1.0, { stiffness: 190, damping: 23 });
      const hoverSpring = new FORMA.Spring(0, { stiffness: 220, damping: 24 });

      FORMA.onUpdate(({ reason }) => {
        if (reason === 'reset') {
          activeIdx = 0;
          posSpring.snap(0);
          zoomSpring.snap(1.0);
          hoverSpring.snap(0);
        }
      });

      function getLayout(w, h) {
        const S = Math.min(w / 580, h / 380);
        const vfW = 316 * S;
        const vfH = 166 * S;
        const pillW = 248 * S;
        const pillH = 42 * S;
        const cx = w * 0.5;
        const vfY = h * 0.39;
        const pillY = vfY + vfH * 0.5 + 34 * S;
        const pad = 5 * S;
        const slotW = (pillW - pad * 2) / 4;
        const startSlotX = cx - pillW * 0.5 + pad + slotW * 0.5;
        return { S, vfW, vfH, pillW, pillH, cx, vfY, pillY, pad, slotW, startSlotX };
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
        if (py > lay.vfY + lay.vfH * 0.5 - 8 * lay.S) {
          activeIdx = FORMA.clamp(Math.floor((px - (lay.cx - lay.pillW * 0.5 + lay.pad)) / lay.slotW), 0, 3);
        } else {
          activeIdx = (activeIdx + 1) % 4;
        }
        posSpring.set(activeIdx);
        zoomSpring.set(PRESETS[activeIdx].scale);
        startPos = activeIdx;
      });
      canvas.addEventListener('pointermove', (e) => {
        const r = canvas.getBoundingClientRect();
        ptrX = e.clientX - r.left;
        ptrY = e.clientY - r.top;
        hoverActive = true;
        const lay = getLayout(r.width, r.height);
        if (!dragging) return;
        const dx = e.clientX - startX;
        if (Math.abs(dx) > 5) {
          const next = FORMA.clamp(startPos + dx / Math.max(40, lay.slotW), 0, 3);
          posSpring.set(next);
          activeIdx = Math.round(next);
          const i0 = Math.floor(next);
          const i1 = Math.min(3, i0 + 1);
          zoomSpring.set(FORMA.lerp(PRESETS[i0].scale, PRESETS[i1].scale, next - i0));
        }
      });
      canvas.addEventListener('pointerleave', () => { hoverActive = false; });
      canvas.addEventListener('pointerup', () => {
        dragging = false;
        posSpring.set(activeIdx);
        zoomSpring.set(PRESETS[activeIdx].scale);
      });

      function drawLighthouseScene(ctx, cx, cy, vw, vh, zoom, S) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(zoom, zoom);

        const hw = vw * 0.54;
        const hh = vh * 0.54;

        // Atmospheric golden-hour Atlantic sky matching warm coastal sunset light
        const sky = ctx.createLinearGradient(0, -hh, 0, hh * 0.22);
        sky.addColorStop(0, '#6288ac');
        sky.addColorStop(0.32, '#99b4ca');
        sky.addColorStop(0.68, '#ebd0ae');
        sky.addColorStop(1, '#f8d8a8');
        ctx.fillStyle = sky;
        ctx.fillRect(-hw, -hh, hw * 2, hh * 1.28);

        // Warm sunset cloud glow sweeping across upper-right & left sky
        const sunG = ctx.createRadialGradient(42 * S, -18 * S, 4 * S, 42 * S, -18 * S, 128 * S);
        sunG.addColorStop(0, 'rgba(255,244,214,0.88)');
        sunG.addColorStop(0.45, 'rgba(255,214,158,0.42)');
        sunG.addColorStop(1, 'rgba(255,214,158,0)');
        ctx.fillStyle = sunG;
        ctx.fillRect(-hw, -hh, hw * 2, hh * 1.28);

        // Layered painterly coastal cumulus clouds with golden sunlit crests
        const cloudClusters = [
          [-102, -52, 62, 16, 'rgba(255,248,236,0.82)'],
          [-48, -38, 48, 13, 'rgba(250,236,216,0.72)'],
          [42, -46, 66, 17, 'rgba(255,248,234,0.86)'],
          [98, -32, 54, 14, 'rgba(250,226,194,0.76)'],
          [6, -24, 42, 11, 'rgba(255,243,222,0.68)'],
          [-18, -56, 54, 13, 'rgba(218,230,242,0.56)'],
          [68, -22, 40, 10, 'rgba(255,232,198,0.64)'],
        ];
        for (const c of cloudClusters) {
          const cg = ctx.createRadialGradient(c[0] * S, (c[1] - 3) * S, 2 * S, c[0] * S, c[1] * S, c[2] * S);
          cg.addColorStop(0, c[4]);
          cg.addColorStop(1, 'rgba(255,244,225,0)');
          ctx.fillStyle = cg;
          ctx.beginPath();
          ctx.ellipse(c[0] * S, c[1] * S, c[2] * S, c[3] * S, 0, 0, Math.PI * 2);
          ctx.fill();
        }

        const seaY = hh * 0.08;
        ctx.fillStyle = '#7c8b96';
        ctx.beginPath();
        ctx.moveTo(-hw, seaY + 2 * S);
        ctx.quadraticCurveTo(-92 * S, seaY - 12 * S, -42 * S, seaY + 2 * S);
        ctx.closePath();
        ctx.fill();

        // Deep textured Atlantic ocean with dynamic sunlit swells
        const sea = ctx.createLinearGradient(0, seaY, 0, hh);
        sea.addColorStop(0, '#5a7e97');
        sea.addColorStop(0.32, '#3a627f');
        sea.addColorStop(0.72, '#244a66');
        sea.addColorStop(1, '#1a354d');
        ctx.fillStyle = sea;
        ctx.fillRect(-hw, seaY, hw * 2, hh - seaY + 2);

        // Rich foaming Atlantic wave bands & sunlit surf
        for (let k = 0; k < 22; k++) {
          const wy = seaY + (3 + k * 3.4) * S;
          const x0 = (6 + (k * 23) % 88) * S;
          const len = (18 + (k * 17) % 44) * S;
          ctx.strokeStyle = k % 3 === 0 ? 'rgba(255,250,242,0.68)' : 'rgba(196,224,242,0.38)';
          ctx.lineWidth = (k % 4 === 0 ? 1.8 : 1.0) * S;
          ctx.beginPath();
          ctx.moveTo(x0, wy);
          ctx.quadraticCurveTo(x0 + len * 0.45, wy - 1.4 * S, x0 + len, wy + 0.8 * S);
          ctx.stroke();
        }

        // Multi-tier breaking sea foam crashing against rocky cliff base
        ctx.strokeStyle = 'rgba(250,253,255,0.82)';
        ctx.lineWidth = 2.6 * S;
        ctx.beginPath();
        ctx.moveTo(20 * S, seaY + 22 * S);
        ctx.quadraticCurveTo(44 * S, seaY + 27 * S, 64 * S, seaY + 46 * S);
        ctx.stroke();
        ctx.strokeStyle = 'rgba(240,248,255,0.52)';
        ctx.lineWidth = 4.2 * S;
        ctx.beginPath();
        ctx.moveTo(30 * S, seaY + 34 * S);
        ctx.quadraticCurveTo(60 * S, seaY + 40 * S, 86 * S, seaY + 58 * S);
        ctx.stroke();

        // Rugged craggy coastal cliff (weathered ochre rock, sunlit moss & dark crevices)
        ctx.fillStyle = '#383d2e';
        ctx.beginPath();
        ctx.moveTo(-hw, hh);
        ctx.lineTo(-hw, seaY - 8 * S);
        ctx.lineTo(-116 * S, seaY - 12 * S);
        ctx.lineTo(-84 * S, seaY - 7 * S);
        ctx.lineTo(-54 * S, seaY - 1 * S);
        ctx.lineTo(-18 * S, seaY + 6 * S);
        ctx.lineTo(18 * S, seaY + 12 * S);
        ctx.lineTo(38 * S, seaY + 30 * S);
        ctx.lineTo(54 * S, seaY + 52 * S);
        ctx.lineTo(68 * S, hh);
        ctx.closePath();
        ctx.fill();

        // Sunlit warm ochre & sage cliffside facets
        const facets = [
          { pts: [[-155, -5], [-104, -10], [-74, 8], [-118, 22], [-155, 16]], col: '#7c7b4c' },
          { pts: [[-102, -7], [-56, 1], [-40, 18], [-82, 16]], col: '#8d8754' },
          { pts: [[-56, 2], [-18, 9], [-26, 28], [-62, 22]], col: '#696645' },
          { pts: [[-130, 18], [-74, 16], [-52, 42], [-112, 48]], col: '#5a5243' },
          { pts: [[-72, 20], [-28, 24], [-14, 52], [-56, 56]], col: '#48433b' },
          { pts: [[-22, 14], [14, 13], [32, 38], [-8, 44]], col: '#6c6356' },
          { pts: [[-10, 36], [28, 34], [52, 68], [-18, 72]], col: '#3a3936' },
          { pts: [[-140, 44], [-82, 40], [-60, 76], [-148, 78]], col: '#36332e' },
        ];
        for (const f of facets) {
          ctx.fillStyle = f.col;
          ctx.beginPath();
          for (let i = 0; i < f.pts.length; i++) {
            const px = f.pts[i][0] * S;
            const py = seaY + f.pts[i][1] * S;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.fill();
        }

        // Small white keeper cottage at lighthouse base
        ctx.fillStyle = '#e7e2d9';
        ctx.fillRect(-20 * S, seaY + 6 * S, 12 * S, 8 * S);
        ctx.fillStyle = '#475569';
        ctx.beginPath();
        ctx.moveTo(-21.5 * S, seaY + 6 * S);
        ctx.lineTo(-14 * S, seaY + 1.5 * S);
        ctx.lineTo(-6.5 * S, seaY + 6 * S);
        ctx.closePath();
        ctx.fill();

        // Iconic Red & White Striped Lighthouse centered at x = 0
        const baseY = seaY + 18 * S;
        const topY = -28 * S;
        const bwHalf = 11.2 * S;
        const twHalf = 7.0 * S;

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(-bwHalf, baseY);
        ctx.lineTo(-twHalf, topY);
        ctx.lineTo(twHalf, topY);
        ctx.lineTo(bwHalf, baseY);
        ctx.closePath();
        ctx.clip();

        ctx.fillStyle = '#f4f2ec';
        ctx.fillRect(-bwHalf - 2, topY, (bwHalf + 2) * 2, baseY - topY);

        // Two rich lighthouse crimson masonry bands
        ctx.fillStyle = '#b92c28';
        const hTower = baseY - topY;
        ctx.fillRect(-bwHalf - 2, topY + hTower * 0.21, (bwHalf + 2) * 2, hTower * 0.21);
        ctx.fillRect(-bwHalf - 2, topY + hTower * 0.61, (bwHalf + 2) * 2, hTower * 0.21);

        // Tiny recessed dark tower windows
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(-1.3 * S, topY + hTower * 0.09, 2.6 * S, 3.8 * S);
        ctx.fillRect(-1.3 * S, topY + hTower * 0.48, 2.6 * S, 3.8 * S);

        // Realistic cylindrical sunlit shading
        const cyl = ctx.createLinearGradient(-bwHalf, 0, bwHalf, 0);
        cyl.addColorStop(0, 'rgba(255,248,230,0.34)');
        cyl.addColorStop(0.45, 'rgba(255,255,255,0)');
        cyl.addColorStop(0.75, 'rgba(15,23,42,0.18)');
        cyl.addColorStop(1, 'rgba(15,23,42,0.44)');
        ctx.fillStyle = cyl;
        ctx.fillRect(-bwHalf - 2, topY, (bwHalf + 2) * 2, hTower);
        ctx.restore();

        // Gallery railing + glowing warm lantern room + dome cap
        ctx.fillStyle = '#334155';
        ctx.fillRect(-9.2 * S, topY - 2.2 * S, 18.4 * S, 2.6 * S);
        ctx.fillStyle = '#fef0c7';
        ctx.fillRect(-5.6 * S, topY - 9.2 * S, 11.2 * S, 7.2 * S);
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 0.85 * S;
        ctx.strokeRect(-5.6 * S, topY - 9.2 * S, 11.2 * S, 7.2 * S);
        ctx.beginPath();
        ctx.moveTo(-1.8 * S, topY - 9.2 * S); ctx.lineTo(-1.8 * S, topY - 2 * S);
        ctx.moveTo(1.8 * S, topY - 9.2 * S); ctx.lineTo(1.8 * S, topY - 2 * S);
        ctx.stroke();

        ctx.fillStyle = '#475569';
        ctx.beginPath();
        ctx.arc(0, topY - 9.2 * S, 5.8 * S, Math.PI, 0);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(0, topY - 15 * S);
        ctx.lineTo(0, topY - 18.5 * S);
        ctx.stroke();

        ctx.restore();
      }

      FORMA.createLoop(({ dt, elapsed }) => {
        const { width: w, height: h, dpr } = surface.resize();
        const fw = Math.max(1, Math.round(w * dpr));
        const fh = Math.max(1, Math.round(h * dpr));
        if (fgCanvas.width !== fw || fgCanvas.height !== fh) {
          fgCanvas.width = fw;
          fgCanvas.height = fh;
        }

        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#0088ff');
        const refract = Number(FORMA.params.refract ?? 0.03);
        const smoothK = Number(FORMA.params.smoothK ?? 0.022);
        const lay = getLayout(w, h);
        const S = lay.S;

        if (idle.idle) {
          const ph = elapsed % 5.6;
          const step = ph < 1.15 ? 0 : (ph < 2.65 ? 1 : (ph < 4.15 ? 2 : 3));
          if (step !== activeIdx) {
            activeIdx = step;
          }
          posSpring.set(activeIdx);
          zoomSpring.set(PRESETS[activeIdx].scale);
        }

        hoverSpring.set(hoverActive ? 1 : 0);
        const hov = hoverSpring.step(dt);
        const p = posSpring.step(dt);
        const zoom = FORMA.clamp(zoomSpring.step(dt), 0.9, 3.6);
        const lensX = lay.startSlotX + p * lay.slotW;
        const stretchX = 1 + Math.min(0.26, Math.abs(posSpring.velocity) * 0.16);
        const lw = lay.slotW - 2 * S;
        const lh = lay.pillH - 8 * S;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#ffffff';
          ctx.fillRect(0, 0, bw, bh);

          // Recessed neutral frosted gray pill track + fine precision ticks baked below
          const px0 = lay.cx - lay.pillW * 0.5;
          const py0 = lay.pillY - lay.pillH * 0.5;
          ctx.save();
          ctx.beginPath();
          ctx.roundRect(px0, py0, lay.pillW, lay.pillH, lay.pillH * 0.5);
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.08)' : 'rgba(130,136,150,0.14)';
          ctx.fill();

          const tickCount = 24;
          for (let i = 0; i <= tickCount; i++) {
            const tx = px0 + 18 * S + (i / tickCount) * (lay.pillW - 36 * S);
            const isMaj = i % 8 === 0;
            ctx.strokeStyle = dark ? 'rgba(255,255,255,0.22)' : 'rgba(100,116,139,0.26)';
            ctx.lineWidth = (isMaj ? 1.1 : 0.85) * S;
            ctx.beginPath();
            ctx.moveTo(tx, py0 + 2.5 * S);
            ctx.lineTo(tx, py0 + (isMaj ? 7 : 5) * S);
            ctx.stroke();
          }
          ctx.restore();
        });

        const refrPx = 13 + (refract - 0.03) * 260;
        surface.renderLayers(
          [
            {
              x: lensX,
              y: lay.pillY,
              w: lw,
              h: lh,
              r: lh * 0.5,
              sx: stretchX,
              sy: 1 / Math.sqrt(stretchX),
              refract: refrPx,
              dispersion: 0.20,
              frost: 0.4,
              bevel: 12 * S,
              tintAlpha: dark ? 0.20 : 0.68,
              rimOutline: 0.34,
              shadowScale: 0.85,
              glowColor: accent,
              glowStrength: 0.10,
              convexMag: 0.06,
              lightX: ptrX,
              lightY: ptrY,
              lightR: 52 * S,
              lightAlpha: hov * 0.65,
            },
          ],
          {
            dark,
            shadowMul: 1.12,
            shadowY: 9 * S,
            hitBoxes: [
              { x: lay.cx - lay.vfW * 0.5 - 12 * S, y: lay.vfY - lay.vfH * 0.5 - 12 * S, w: lay.vfW + 24 * S, h: lay.vfH + 24 * S },
              { x: lay.cx - lay.pillW * 0.5 - 14 * S, y: lay.pillY - lay.pillH * 0.5 - 14 * S, w: lay.pillW + 28 * S, h: lay.pillH + 28 * S },
            ],
          }
        );

        // Foreground DPR2 crisp lighthouse viewfinder + AF brackets
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        const vx = lay.cx - lay.vfW * 0.5;
        const vy = lay.vfY - lay.vfH * 0.5;
        fgCtx.save();
        fgCtx.beginPath();
        fgCtx.roundRect(vx, vy, lay.vfW, lay.vfH, 20 * S);
        fgCtx.shadowColor = dark ? 'rgba(0,0,0,0.62)' : 'rgba(15,23,42,0.18)';
        fgCtx.shadowBlur = 22 * S;
        fgCtx.shadowOffsetY = 8 * S;
        fgCtx.fillStyle = '#0f172a';
        fgCtx.fill();
        fgCtx.shadowColor = 'transparent';
        fgCtx.clip();

        drawLighthouseScene(fgCtx, lay.cx, lay.vfY + 8 * S, lay.vfW, lay.vfH, zoom, S);

        // Crisp yellow iOS AF reticle square around lighthouse lantern
        const afPulse = 0.65 + 0.35 * FORMA.clamp(Math.abs(posSpring.velocity) * 0.9 + 0.35, 0, 1);
        const afSize = (28 + Math.sin(elapsed * 3.0) * 1.0) * S;
        const afY = lay.vfY - 6 * S;
        const ax = lay.cx - afSize * 0.5;
        const ay = afY - afSize * 0.5;
        fgCtx.strokeStyle = 'rgba(255,214,10,' + (0.78 * afPulse).toFixed(3) + ')';
        fgCtx.lineWidth = 1.2 * S;
        fgCtx.strokeRect(ax, ay, afSize, afSize);
        // Tiny inward midpoint ticks on AF box
        const tickL = 3.5 * S;
        fgCtx.beginPath();
        fgCtx.moveTo(lay.cx, ay); fgCtx.lineTo(lay.cx, ay + tickL);
        fgCtx.moveTo(lay.cx, ay + afSize); fgCtx.lineTo(lay.cx, ay + afSize - tickL);
        fgCtx.moveTo(ax, afY); fgCtx.lineTo(ax + tickL, afY);
        fgCtx.moveTo(ax + afSize, afY); fgCtx.lineTo(ax + afSize - tickL, afY);
        fgCtx.stroke();
        fgCtx.restore();

        // Subtle glass bezel on viewfinder card
        fgCtx.beginPath();
        fgCtx.roundRect(vx + 0.5 * S, vy + 0.5 * S, lay.vfW - 1 * S, lay.vfH - 1 * S, 20 * S);
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.78)';
        fgCtx.lineWidth = 1.2 * S;
        fgCtx.stroke();

        // Razor-sharp undistorted 4 focal stop labels over crystal sliding lens
        for (let i = 0; i < 4; i++) {
          const sx = lay.startSlotX + i * lay.slotW;
          const isAct = i === Math.round(p);
          fgCtx.fillStyle = isAct ? (dark ? '#ffffff' : '#111111') : (dark ? 'rgba(245,245,247,0.52)' : '#6e6e73');
          fgCtx.font = (isAct ? '700 ' : '500 ') + (11 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          fgCtx.textAlign = 'center';
          fgCtx.textBaseline = 'middle';
          fgCtx.fillText(PRESETS[i].label, sx, lay.pillY + 1 * S);
        }

        fgCtx.restore();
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
    summaryZh: '六格极简晶透玻璃验证码槽位配跃动蓝边 WebGL2 凸面磁吸透镜，逐格流畅聚焦并放大当前数字，填满六位后触发苹果绿级联验证光晕。',
    summaryEn: 'Six minimalist crystal glass digit cells with an active blue-rimmed WebGL2 magnetic magnifier lens hopping smoothly across slots and triggering a cascading green verify shimmer.',
    tags: ['液态玻璃', '苹果风', 'WebGL2', '光学放大镜'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '验证成功色', labelEn: 'Verify Accent', type: 'color', defaultValue: '#34c759' },
      { key: 'refract', labelZh: '放大镜折射', labelEn: 'Magnifier Refraction', type: 'range', defaultValue: 0.032, min: 0.012, max: 0.072, step: 0.002 },
      { key: 'smoothK', labelZh: '透镜融合', labelEn: 'Lens Blend', type: 'range', defaultValue: 0.022, min: 0.006, max: 0.05, step: 0.002 },
    ],
    designNotes: {
      intentZh: '纯白画廊舞台上仅呈现六格晶透验证码槽与一枚悬浮放大蓝边玻璃透镜，还原极简高阶光学聚焦质感。',
      intentEn: 'Pure gallery stage with six crisp frosted digit cells and a single floating blue-beveled Liquid Glass magnifier lens.',
      useCasesZh: ['双因素验证码（2FA/OTP）输入', '安全支付 PIN 与解锁口令栏'],
      useCasesEn: ['Two-factor OTP code verification', 'Secure PIN and unlock entry'],
      engineeringZh: ['弹簧水平跳跃配合速度拉伸形变与柔和投影', '支持点击单格聚焦或键盘直接输入 0-9 数字'],
      engineeringEn: ['Velocity-stretched spring hops cleanly between digit slots', 'Supports both pointer slot clicks and keyboard 0-9 entry'],
    },
    html: '<canvas id="lg-passcode" class="lg-canvas" tabindex="0"></canvas><canvas id="lg-passcode-fg" class="lg-fg"></canvas>',
    css: '.lg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: pointer; outline: none; touch-action: none; } .lg-fg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; pointer-events: none; }',
    js: `
      const canvas = document.getElementById('lg-passcode');
      const fgCanvas = document.getElementById('lg-passcode-fg');
      const fgCtx = fgCanvas.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2400);

      const DEMO_CODE = ['4', '8', '2', '9', '1', '6'];
      let digits = ['', '', '', '', '', ''];
      let focusIdx = 0;
      let verified = false;
      let verifyTime = 0;
      let idleTimer = 0;
      let idlePhase = -1; // -1 initial calm pause, 0..5 fill, 6 verify hold
      let hoverActive = false;
      let ptrX = 0;
      let ptrY = 0;

      const lensX = new FORMA.Spring(0, { stiffness: 310, damping: 23 });
      const hoverSpring = new FORMA.Spring(0, { stiffness: 220, damping: 24 });
      let inited = false;

      FORMA.onUpdate(({ reason }) => {
        if (reason === 'reset') {
          digits = ['', '', '', '', '', ''];
          focusIdx = 0;
          verified = false;
          verifyTime = 0;
          idleTimer = 0;
          idlePhase = -1;
          hoverSpring.snap(0);
          inited = false;
        }
      });

      function getLayout(w, h) {
        const S = Math.min(w / 580, h / 380);
        const gap = 9 * S;
        const cellW = 42 * S;
        const cellH = 52 * S;
        const totalW = cellW * 6 + gap * 5;
        const cx = w * 0.5;
        const cy = h * 0.5;
        const startX = cx - totalW * 0.5 + cellW * 0.5;
        return { S, gap, cellW, cellH, totalW, cx, cy, startX };
      }

      canvas.addEventListener('pointermove', (e) => {
        const r = canvas.getBoundingClientRect();
        ptrX = e.clientX - r.left;
        ptrY = e.clientY - r.top;
        hoverActive = true;
      });
      canvas.addEventListener('pointerleave', () => { hoverActive = false; });

      canvas.addEventListener('pointerdown', (e) => {
        const r = canvas.getBoundingClientRect();
        const px = e.clientX - r.left;
        const lay = getLayout(r.width, r.height);
        idle.markInput();
        if (verified) {
          digits = ['', '', '', '', '', ''];
          verified = false;
        }
        const idx = FORMA.clamp(Math.floor((px - (lay.cx - lay.totalW * 0.5)) / (lay.cellW + lay.gap)), 0, 5);
        focusIdx = idx;
        digits[idx] = DEMO_CODE[idx];
        verified = digits.every((d) => d !== '');
        if (verified) verifyTime = 0;
      });

      window.addEventListener('keydown', (e) => {
        if (e.key >= '0' && e.key <= '9') {
          idle.markInput();
          if (verified) {
            digits = ['', '', '', '', '', ''];
            focusIdx = 0;
            verified = false;
          }
          digits[focusIdx] = e.key;
          focusIdx = Math.min(5, focusIdx + 1);
          verified = digits.every((d) => d !== '');
          if (verified) verifyTime = 0;
        }
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const { width: w, height: h, dpr } = surface.resize();
        const fw = Math.max(1, Math.round(w * dpr));
        const fh = Math.max(1, Math.round(h * dpr));
        if (fgCanvas.width !== fw || fgCanvas.height !== fh) {
          fgCanvas.width = fw;
          fgCanvas.height = fh;
        }

        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#34c759');
        const refract = Number(FORMA.params.refract ?? 0.032);
        const lay = getLayout(w, h);
        const S = lay.S;

        if (idle.idle) {
          idleTimer += dt;
          const stepDur = idlePhase === -1 ? 1.05 : (idlePhase === 6 ? 1.15 : 0.42);
          if (idleTimer > stepDur) {
            idleTimer = 0;
            if (idlePhase === -1) {
              idlePhase = 0;
              digits[0] = DEMO_CODE[0];
              focusIdx = 1;
            } else if (idlePhase < 5) {
              idlePhase += 1;
              digits[idlePhase] = DEMO_CODE[idlePhase];
              focusIdx = Math.min(5, idlePhase + (idlePhase === 5 ? 0 : 1));
              if (idlePhase === 5) {
                verified = true;
                verifyTime = 0;
                idlePhase = 6;
              }
            } else {
              digits = ['', '', '', '', '', ''];
              focusIdx = 0;
              verified = false;
              idlePhase = -1;
            }
          }
        }

        if (verified) verifyTime += dt;
        hoverSpring.set(hoverActive ? 1 : 0);
        const hov = hoverSpring.step(dt);

        const targetX = lay.startX + focusIdx * (lay.cellW + lay.gap);
        if (!inited) {
          lensX.snap(targetX);
          inited = true;
        } else {
          lensX.set(targetX);
        }
        lensX.step(dt);

        const stretchX = 1 + Math.min(0.24, Math.abs(lensX.velocity) * 0.00045 / Math.max(S, 0.5));
        const lensW = lay.cellW + 8 * S;
        const lensH = lay.cellH + 8 * S;
        const activeCol = verified ? accent : '#3b82f6';

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#ffffff';
          ctx.fillRect(0, 0, bw, bh);

          // Bake 6 frosted cells + digits underneath so WebGL2 lens physically magnifies & refracts them!
          for (let i = 0; i < 6; i++) {
            const cxCell = lay.startX + i * (lay.cellW + lay.gap);
            const hasVal = digits[i] !== '';
            ctx.save();
            ctx.beginPath();
            ctx.roundRect(cxCell - lay.cellW * 0.5, lay.cy - lay.cellH * 0.5, lay.cellW, lay.cellH, 13 * S);
            ctx.fillStyle = dark ? 'rgba(28,31,40,0.88)' : '#f2f3f7';
            ctx.fill();
            if (verified) {
              ctx.strokeStyle = accent;
              ctx.lineWidth = 1.4 * S;
              ctx.stroke();
            }
            if (hasVal) {
              ctx.fillStyle = dark ? '#f8fafc' : '#111111';
              ctx.font = '700 ' + (19 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              ctx.fillText(digits[i], cxCell, lay.cy + 1 * S);
            }
            ctx.restore();
          }
        });

        const refrPx = 16 + (refract - 0.032) * 320;
        surface.renderLayers(
          [
            {
              x: lensX.value,
              y: lay.cy,
              w: lensW,
              h: lensH,
              r: 16 * S,
              sx: stretchX,
              sy: 1 / Math.sqrt(stretchX),
              refract: refrPx,
              dispersion: 0.24,
              frost: 0.25,
              bevel: 15 * S,
              tintAlpha: dark ? 0.14 : 0.18,
              rimOutline: 0.36,
              shadowScale: 1.0,
              glowColor: activeCol,
              glowStrength: verified ? 0.42 : 0.28,
              convexMag: 0.20,
              lightX: ptrX,
              lightY: ptrY,
              lightR: 52 * S,
              lightAlpha: hov * 0.7,
            },
          ],
          {
            dark,
            shadowMul: 1.15,
            shadowY: 10 * S,
            hitBoxes: [{ x: lay.cx - lay.totalW * 0.5 - 24 * S, y: lay.cy - lay.cellH * 0.5 - 24 * S, w: lay.totalW + 48 * S, h: lay.cellH + 48 * S }],
          }
        );

        // Foreground DPR2 crisp active blue/green lens rim + razor-sharp magnified digit
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        const drawW = lensW * stretchX;
        const drawH = lensH / Math.sqrt(stretchX);
        fgCtx.beginPath();
        fgCtx.roundRect(lensX.value - drawW * 0.5 + 0.8 * S, lay.cy - drawH * 0.5 + 0.8 * S, drawW - 1.6 * S, drawH - 1.6 * S, 15.5 * S);
        fgCtx.lineWidth = 1.6 * S;
        fgCtx.strokeStyle = activeCol;
        fgCtx.globalAlpha = 0.82;
        fgCtx.stroke();

        const actDigit = digits[focusIdx];
        if (actDigit !== '') {
          fgCtx.globalAlpha = 1;
          fgCtx.fillStyle = dark ? '#ffffff' : '#111111';
          fgCtx.font = '700 ' + (21.5 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
          fgCtx.textAlign = 'center';
          fgCtx.textBaseline = 'middle';
          fgCtx.fillText(actDigit, lensX.value, lay.cy + 1 * S);
        }

        fgCtx.restore();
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
    summaryZh: '纯净浅色画廊舞台悬浮深邃黑曜石液态灵动岛，支持紧凑胶囊（● SFO → TYO）与伴生蓝色飞机卫星球通过 WebGL2 SDF 液态融合展开为极简航班进度卡片。',
    summaryEn: 'Deep obsidian Liquid Glass Dynamic Island floating on a pure light gallery stage; morphs via WebGL2 SDF metaball fusion between compact island + blue-plane satellite orb and an expanded SFO -> TYO flight arc card.',
    tags: ['液态玻璃', '苹果风', 'WebGL2', 'SDF 融合'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '航线高亮色', labelEn: 'Flight Accent', type: 'color', defaultValue: '#0091ff' },
      { key: 'refract', labelZh: '玻璃折射', labelEn: 'Refraction', type: 'range', defaultValue: 0.028, min: 0.012, max: 0.068, step: 0.002 },
      { key: 'smoothK', labelZh: '灵动岛融合度', labelEn: 'Metaball Blend', type: 'range', defaultValue: 0.036, min: 0.012, max: 0.065, step: 0.002 },
    ],
    designNotes: {
      intentZh: '在纯净浅灰白画廊舞台上衬托镜面黑曜石液态玻璃灵动岛，精准还原紧凑态、伴生飞机卫星球与展开航班进度弧三阶段丝滑融合。',
      intentEn: 'Contrasts deep mirror-black obsidian glass against a pure light gallery stage across compact, satellite-split, and expanded flight arc states.',
      useCasesZh: ['实时航班/配送 Live Activity 卡片', '顶部通知中心可展开状态岛'],
      useCasesEn: ['Live Activity flight / delivery tracker', 'Expandable top status island'],
      engineeringZh: ['uGlassDark 黑曜石材质解耦浅色舞台与深色镜面玻璃本体', '主岛与蓝色飞机卫星球通过 smoothK 实现液态撕裂与融合'],
      engineeringEn: ['Decoupled uGlassDark obsidian material on a light gallery backdrop', 'Primary island and blue-plane orb split and merge via WebGL2 smoothK'],
    },
    html: '<canvas id="lg-flight" class="lg-canvas"></canvas><canvas id="lg-flight-fg" class="lg-fg"></canvas>',
    css: '.lg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; } .lg-fg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; pointer-events: none; }',
    js: `
      const canvas = document.getElementById('lg-flight');
      const fgCanvas = document.getElementById('lg-flight-fg');
      const fgCtx = fgCanvas.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2600);

      // mode: 0 = compact fused, 1 = compact + satellite orb, 2 = expanded card
      let mode = 0;
      let hoverActive = false;
      let ptrX = 0;
      let ptrY = 0;
      const splitSpring = new FORMA.Spring(0, { stiffness: 230, damping: 20 });
      const expSpring = new FORMA.Spring(0, { stiffness: 220, damping: 21 });
      const hoverSpring = new FORMA.Spring(0, { stiffness: 220, damping: 24 });

      FORMA.onUpdate(({ reason }) => {
        if (reason === 'reset') {
          mode = 0;
          splitSpring.snap(0);
          expSpring.snap(0);
          hoverSpring.snap(0);
        }
      });

      canvas.addEventListener('pointermove', (e) => {
        const r = canvas.getBoundingClientRect();
        ptrX = e.clientX - r.left;
        ptrY = e.clientY - r.top;
        hoverActive = true;
      });
      canvas.addEventListener('pointerleave', () => { hoverActive = false; });
      canvas.addEventListener('pointerdown', () => {
        idle.markInput();
        mode = (mode + 1) % 3;
      });

      function drawPlaneGlyph(ctx, x, y, angle, scale, color) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(angle);
        ctx.scale(scale, scale);
        ctx.fillStyle = color;
        ctx.beginPath();
        // Sleek Apple-style silhouette plane pointing right (+X)
        ctx.moveTo(9, 0);
        ctx.lineTo(3, -1.6);
        ctx.lineTo(-2.5, -7.8);
        ctx.lineTo(-4.8, -7.8);
        ctx.lineTo(-1.8, -1.6);
        ctx.lineTo(-6.2, -1.3);
        ctx.lineTo(-8.4, -4.0);
        ctx.lineTo(-9.8, -4.0);
        ctx.lineTo(-8.2, 0);
        ctx.lineTo(-9.8, 4.0);
        ctx.lineTo(-8.4, 4.0);
        ctx.lineTo(-6.2, 1.3);
        ctx.lineTo(-1.8, 1.6);
        ctx.lineTo(-4.8, 7.8);
        ctx.lineTo(-2.5, 7.8);
        ctx.lineTo(3, 1.6);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      FORMA.createLoop(({ dt, elapsed }) => {
        const { width: w, height: h, dpr } = surface.resize();
        const fw = Math.max(1, Math.round(w * dpr));
        const fh = Math.max(1, Math.round(h * dpr));
        if (fgCanvas.width !== fw || fgCanvas.height !== fh) {
          fgCanvas.width = fw;
          fgCanvas.height = fh;
        }

        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#0091ff');
        const refract = Number(FORMA.params.refract ?? 0.028);
        const smoothK = Number(FORMA.params.smoothK ?? 0.036);
        const S = Math.min(w / 580, h / 380);

        if (idle.idle) {
          const ph = elapsed % 6.0;
          if (ph < 1.9) mode = 0;
          else if (ph < 3.1) mode = 1;
          else if (ph < 5.2) mode = 2;
          else mode = 0;
        }

        hoverSpring.set(hoverActive ? 1 : 0);
        const hov = hoverSpring.step(dt);
        const effectiveSplit = (mode === 1 || (mode === 0 && hoverActive)) ? 1 : 0;
        splitSpring.set(effectiveSplit);
        expSpring.set(mode === 2 ? 1 : 0);

        const sp = FORMA.clamp(splitSpring.step(dt), 0, 1.06);
        const ex = FORMA.clamp(expSpring.step(dt), 0, 1.06);

        const cx = w * 0.5;
        const cy = h * 0.5;

        const islandCx = cx - sp * (1 - ex) * 18 * S;
        const pillW = FORMA.lerp(148, 286, ex) * S;
        const pillH = FORMA.lerp(36, 98, ex) * S;
        const pillR = FORMA.lerp(18, 26, ex) * S;

        const satOffset = FORMA.lerp(48, 108, sp) * S;
        const satX = FORMA.lerp(islandCx + satOffset, cx + pillW * 0.28, ex);
        const satR = FORMA.lerp(12, 18, sp) * (1 - ex * 0.25) * S;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#efeff4';
          ctx.fillRect(0, 0, bw, bh);
        });

        const refrPx = 14 + (refract - 0.028) * 300;
        const slots = [];
        if (sp > 0.04 && ex < 0.65) {
          slots.push({
            x: satX,
            y: cy,
            r: satR,
            circle: true,
            glassDark: true,
            refract: 12,
            dispersion: 0.14,
            frost: 0.35,
            bevel: 12 * S,
            tintAlpha: 0.14,
            rimOutline: 0.32,
            opacity: FORMA.smoothstep(0.04, 0.35, sp) * FORMA.clamp(1 - ex * 2.0, 0, 1),
            shadowScale: 1.05,
            glowColor: '#0f172a',
            glowStrength: 0.18,
          });
        }
        slots.push({
          x: islandCx,
          y: cy,
          w: pillW,
          h: pillH,
          r: pillR,
          glassDark: true,
          refract: refrPx,
          dispersion: 0.14,
          frost: 0.4,
          bevel: 18 * S,
          tintAlpha: 0.16,
          rimOutline: 0.32,
          shadowScale: 1.25,
          glowColor: '#0f172a',
          glowStrength: 0.22,
          lightX: ptrX,
          lightY: ptrY,
          lightR: 62 * S,
          lightAlpha: hov * 0.6,
        });

        surface.renderLayers(slots, {
          dark,
          shadowMul: 1.4,
          shadowY: 12 * S,
          hitBoxes: [{ x: cx - 160 * S, y: cy - 60 * S, w: 320 * S, h: 120 * S }],
        });

        // Foreground DPR2 crisp obsidian typography & flight arc
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        const left = islandCx - pillW * 0.5;
        const top = cy - pillH * 0.5;

        // Compact state content: ● SFO → TYO + satellite blue plane orb
        if (ex < 0.45) {
          const ca = FORMA.clamp(1 - ex * 2.5, 0, 1);
          fgCtx.save();
          fgCtx.globalAlpha = ca;

          fgCtx.fillStyle = '#30d158';
          fgCtx.beginPath();
          fgCtx.arc(left + 22 * S, cy, 3.2 * S, 0, Math.PI * 2);
          fgCtx.fill();

          fgCtx.fillStyle = '#f8fafc';
          fgCtx.font = '600 ' + (11.8 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          fgCtx.textAlign = 'left';
          fgCtx.textBaseline = 'middle';
          fgCtx.fillText('SFO  →  TYO', left + 33 * S, cy + 0.5 * S);

          if (sp > 0.25) {
            fgCtx.globalAlpha = ca * FORMA.smoothstep(0.25, 0.85, sp);
            drawPlaneGlyph(fgCtx, satX, cy, 0, 0.82 * S, accent);
          }
          fgCtx.restore();
        }

        // Expanded flight Live Activity card content
        if (ex > 0.25) {
          const ea = FORMA.smoothstep(0.25, 0.85, ex);
          fgCtx.save();
          fgCtx.globalAlpha = ea;

          const row1Y = top + 34 * S;
          fgCtx.fillStyle = '#ffffff';
          fgCtx.font = '700 ' + (17 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
          fgCtx.textAlign = 'left';
          fgCtx.textBaseline = 'middle';
          fgCtx.fillText('SFO', left + 24 * S, row1Y);

          fgCtx.textAlign = 'right';
          fgCtx.fillText('TYO', left + pillW - 24 * S, row1Y);

          const ax0 = left + 78 * S;
          const ax1 = left + pillW - 78 * S;
          const ay = row1Y + 4 * S;
          const ctrlY = row1Y - 17 * S;
          const prog = 0.64 + Math.sin(elapsed * 0.7) * 0.1;

          fgCtx.strokeStyle = 'rgba(255,255,255,0.16)';
          fgCtx.lineWidth = 1.9 * S;
          fgCtx.beginPath();
          fgCtx.moveTo(ax0, ay);
          fgCtx.quadraticCurveTo(islandCx, ctrlY, ax1, ay);
          fgCtx.stroke();

          const arcG = fgCtx.createLinearGradient(ax0, ay, ax1, ay);
          arcG.addColorStop(0, '#0088ff');
          arcG.addColorStop(1, accent);
          fgCtx.strokeStyle = arcG;
          fgCtx.lineWidth = 2.2 * S;
          fgCtx.lineCap = 'round';
          fgCtx.beginPath();
          for (let i = 0; i <= 24; i++) {
            const t = (i / 24) * prog;
            const px = (1 - t) * (1 - t) * ax0 + 2 * (1 - t) * t * islandCx + t * t * ax1;
            const py = (1 - t) * (1 - t) * ay + 2 * (1 - t) * t * ctrlY + t * t * ay;
            if (i === 0) fgCtx.moveTo(px, py);
            else fgCtx.lineTo(px, py);
          }
          fgCtx.stroke();

          const t = prog;
          const jx = (1 - t) * (1 - t) * ax0 + 2 * (1 - t) * t * islandCx + t * t * ax1;
          const jy = (1 - t) * (1 - t) * ay + 2 * (1 - t) * t * ctrlY + t * t * ay;
          const tx = 2 * (1 - t) * (islandCx - ax0) + 2 * t * (ax1 - islandCx);
          const ty = 2 * (1 - t) * (ctrlY - ay) + 2 * t * (ay - ctrlY);
          drawPlaneGlyph(fgCtx, jx, jy, Math.atan2(ty, tx), 0.74 * S, '#ffffff');

          const row2Y = top + pillH - 26 * S;
          fgCtx.fillStyle = '#30d158';
          fgCtx.beginPath();
          fgCtx.arc(left + 28 * S, row2Y, 3.0 * S, 0, Math.PI * 2);
          fgCtx.fill();

          fgCtx.font = '600 ' + (11 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          fgCtx.textAlign = 'left';
          fgCtx.fillText('On Time', left + 38 * S, row2Y + 0.5 * S);

          fgCtx.fillStyle = 'rgba(248,250,252,0.78)';
          fgCtx.font = '600 ' + (11.5 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", monospace';
          fgCtx.textAlign = 'right';
          fgCtx.fillText('1h 24m', left + pillW - 24 * S, row2Y + 0.5 * S);

          fgCtx.restore();
        }

        fgCtx.restore();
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
    summaryZh: '纯白画廊悬浮紧凑晶透液态玻璃 Dock，内置 5 枚高饱和 iOS 圆方应用图标（Messages / Safari / Music / Notes / Settings），聚焦图标大幅跃出顶缘并点亮对应底部色彩光晕。',
    summaryEn: 'Compact crystal Liquid Glass dock on a pure gallery stage with 5 saturated iOS squircle icons leaping boldly above the rim and tinting the reactive bottom ambient aura.',
    tags: ['液态玻璃', '苹果风', 'WebGL2', '光学放大镜'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '透镜光晕色', labelEn: 'Accent', type: 'color', defaultValue: '#0088ff' },
      { key: 'refract', labelZh: '玻璃折射', labelEn: 'Refraction', type: 'range', defaultValue: 0.03, min: 0.012, max: 0.068, step: 0.002 },
      { key: 'magnify', labelZh: '最大放大倍率', labelEn: 'Magnification', type: 'range', defaultValue: 1.5, min: 1.18, max: 1.72, step: 0.02 },
    ],
    designNotes: {
      intentZh: '以 5 枚标志性高饱和 iOS 圆方图标、跃出玻璃顶缘的阻尼放大波形与底部应用联动色彩光晕重现 iOS/macOS 26 液态玻璃 Dock。',
      intentEn: 'Highlights 5 saturated iOS squircle icons leaping boldly above a compact crystal glass dock with per-app reactive bottom aura.',
      useCasesZh: ['桌面级主导航应用 Dock', '富媒体创作工具底部快捷工具栏'],
      useCasesEn: ['Desktop-grade app navigation dock', 'Creative studio quick-tool launcher'],
      engineeringZh: ['5 枚全矢量 Canvas2D iOS 图标零外部图片依赖', '聚焦图标实时切换底部 WebGL2 色彩光晕并支持点击弹跳'],
      engineeringEn: ['5 handcrafted Canvas2D iOS squircle icons with zero external assets', 'Focused icon smoothly tints the bottom reactive aura and bounces on tap'],
    },
    html: '<canvas id="lg-dock" class="lg-canvas"></canvas><canvas id="lg-dock-fg" class="lg-fg"></canvas>',
    css: '.lg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; } .lg-fg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; pointer-events: none; }',
    js: `
      const canvas = document.getElementById('lg-dock');
      const fgCanvas = document.getElementById('lg-dock-fg');
      const fgCtx = fgCanvas.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2200);

      const APPS = [
        { id: 'msg', c1: '#4ade80', c2: '#22c55e', aura: '#22c55e' },
        { id: 'safari', c1: '#60a5fa', c2: '#0088ff', aura: '#0ea5e9' },
        { id: 'music', c1: '#fb7185', c2: '#ff2d55', aura: '#f43f5e' },
        { id: 'notes', c1: '#fde047', c2: '#f59e0b', aura: '#f59e0b' },
        { id: 'gear', c1: '#c084fc', c2: '#7c3aed', aura: '#9333ea' },
      ];

      let cursorX = 0;
      let cursorActive = false;
      const bounceSprings = APPS.map(() => new FORMA.Spring(0, { stiffness: 320, damping: 14 }));
      const scaleSprings = APPS.map(() => new FORMA.Spring(1, { stiffness: 270, damping: 21 }));
      const auraX = new FORMA.Spring(0, { stiffness: 220, damping: 24 });
      let inited = false;

      FORMA.onUpdate(({ reason }) => {
        if (reason === 'reset') {
          cursorActive = false;
          inited = false;
        }
      });

      function getLayout(w, h) {
        const S = Math.min(w / 580, h / 380);
        const dockW = 334 * S;
        const dockH = 62 * S;
        const cx = w * 0.5;
        const cy = h * 0.53;
        const pad = 15 * S;
        const slot = (dockW - pad * 2) / APPS.length;
        const startX = cx - dockW * 0.5 + pad + slot * 0.5;
        return { S, dockW, dockH, cx, cy, pad, slot, startX };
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
        const idx = FORMA.clamp(Math.floor((px - (lay.cx - lay.dockW * 0.5 + lay.pad)) / lay.slot), 0, APPS.length - 1);
        bounceSprings[idx].impulse(-170);
      });

      function drawAppGlyph(ctx, id, size) {
        ctx.save();
        ctx.strokeStyle = '#ffffff';
        ctx.fillStyle = '#ffffff';
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        const r = size * 0.28;

        if (id === 'msg') {
          ctx.beginPath();
          ctx.ellipse(0, -r * 0.08, r * 0.96, r * 0.76, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.beginPath();
          ctx.moveTo(-r * 0.35, r * 0.52);
          ctx.quadraticCurveTo(-r * 0.75, r * 0.88, -r * 0.95, r * 0.92);
          ctx.quadraticCurveTo(-r * 0.62, r * 0.52, -r * 0.62, r * 0.28);
          ctx.closePath();
          ctx.fill();
        } else if (id === 'safari') {
          ctx.lineWidth = Math.max(1.8, size * 0.055);
          ctx.beginPath();
          ctx.arc(0, 0, r * 0.95, 0, Math.PI * 2);
          ctx.stroke();
          // Crisp diamond compass needle
          ctx.beginPath();
          ctx.moveTo(r * 0.52, -r * 0.52);
          ctx.lineTo(r * 0.14, r * 0.14);
          ctx.lineTo(-r * 0.52, r * 0.52);
          ctx.lineTo(-r * 0.14, -r * 0.14);
          ctx.closePath();
          ctx.fill();
        } else if (id === 'music') {
          ctx.lineWidth = Math.max(2, size * 0.07);
          ctx.beginPath();
          ctx.moveTo(-r * 0.36, r * 0.56);
          ctx.lineTo(-r * 0.36, -r * 0.54);
          ctx.lineTo(r * 0.58, -r * 0.78);
          ctx.lineTo(r * 0.58, r * 0.36);
          ctx.stroke();
          // Top beam thicker
          ctx.lineWidth = Math.max(2.8, size * 0.1);
          ctx.beginPath();
          ctx.moveTo(-r * 0.36, -r * 0.5);
          ctx.lineTo(r * 0.58, -r * 0.74);
          ctx.stroke();
          ctx.beginPath();
          ctx.ellipse(-r * 0.54, r * 0.56, r * 0.28, r * 0.22, -0.3, 0, Math.PI * 2);
          ctx.ellipse(r * 0.4, r * 0.38, r * 0.28, r * 0.22, -0.3, 0, Math.PI * 2);
          ctx.fill();
        } else if (id === 'notes') {
          // Crisp rounded note card with horizontal lines
          ctx.beginPath();
          ctx.roundRect(-r * 0.72, -r * 0.82, r * 1.44, r * 1.64, r * 0.28);
          ctx.fill();
          ctx.strokeStyle = '#f59e0b';
          ctx.lineWidth = Math.max(1.5, size * 0.048);
          for (let k = -1; k <= 1; k++) {
            ctx.beginPath();
            ctx.moveTo(-r * 0.42, k * r * 0.36);
            ctx.lineTo(r * (k === 1 ? 0.18 : 0.42), k * r * 0.36);
            ctx.stroke();
          }
        } else {
          // Bold crisp 6-tooth Settings gear / star
          ctx.lineWidth = Math.max(2.6, size * 0.11);
          for (let k = 0; k < 3; k++) {
            const a = (k * Math.PI) / 3;
            ctx.beginPath();
            ctx.moveTo(Math.cos(a) * -r * 0.82, Math.sin(a) * -r * 0.82);
            ctx.lineTo(Math.cos(a) * r * 0.82, Math.sin(a) * r * 0.82);
            ctx.stroke();
          }
          ctx.fillStyle = '#8b5cf6';
          ctx.beginPath();
          ctx.arc(0, 0, r * 0.32, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      FORMA.createLoop(({ dt, elapsed }) => {
        const { width: w, height: h, dpr } = surface.resize();
        const fw = Math.max(1, Math.round(w * dpr));
        const fh = Math.max(1, Math.round(h * dpr));
        if (fgCanvas.width !== fw || fgCanvas.height !== fh) {
          fgCanvas.width = fw;
          fgCanvas.height = fh;
        }

        const dark = FORMA.theme === 'dark';
        const refract = Number(FORMA.params.refract ?? 0.03);
        const maxMag = Number(FORMA.params.magnify ?? 1.5) * 0.96;
        const lay = getLayout(w, h);
        const S = lay.S;

        // Smooth choreographed sweep across all 5 apps in idle starting near Music/Notes
        const sweepIdx = 2.2 + Math.sin(elapsed * 1.45) * 1.85;
        const virtualX = lay.startX + sweepIdx * lay.slot;
        const px = idle.idle ? virtualX : (cursorActive ? cursorX : lay.cx);

        if (!inited) {
          auraX.snap(px);
          inited = true;
        } else {
          auraX.set(px);
        }
        auraX.step(dt);

        let focusedIdx = 0;
        let bestDist = Infinity;
        for (let i = 0; i < APPS.length; i++) {
          const ix = lay.startX + i * lay.slot;
          const dist = Math.abs(px - ix);
          if (dist < bestDist) {
            bestDist = dist;
            focusedIdx = i;
          }
          const influence = Math.max(0, 1 - dist / (lay.slot * 1.55));
          const mag = 1 + (maxMag - 1) * (influence * influence * (3 - 2 * influence));
          scaleSprings[i].set(mag);
          scaleSprings[i].step(dt);
          bounceSprings[i].set(0);
          bounceSprings[i].step(dt);
        }

        const focusedApp = APPS[focusedIdx];
        const baseIcon = 44 * S;
        const iconSizes = APPS.map((_, i) => baseIcon * scaleSprings[i].value);
        const gap = 11 * S;
        const totalSpan = iconSizes.reduce((acc, s) => acc + s, 0) + gap * (APPS.length - 1);
        const dynDockW = Math.max(lay.dockW, totalSpan + 24 * S);
        const iconXs = [];
        let curX = lay.cx - totalSpan * 0.5;
        for (let i = 0; i < APPS.length; i++) {
          iconXs.push(curX + iconSizes[i] * 0.5);
          curX += iconSizes[i] + gap;
        }

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#ffffff';
          ctx.fillRect(0, 0, bw, bh);

          // Soft pastel focused-app ambient aura directly beneath magnified icon
          const fx = FORMA.clamp(auraX.value, lay.startX - 12 * S, lay.startX + (APPS.length - 1) * lay.slot + 12 * S);
          const rgb = FORMA.hexToRgbNorm(focusedApp.aura);
          const rr = Math.round(rgb[0] * 255);
          const rg = Math.round(rgb[1] * 255);
          const rb = Math.round(rgb[2] * 255);
          const ag = ctx.createRadialGradient(fx, lay.cy + 4 * S, 6 * S, fx, lay.cy + 6 * S, 76 * S);
          ag.addColorStop(0, 'rgba(' + rr + ',' + rg + ',' + rb + ',' + (dark ? 0.42 : 0.22) + ')');
          ag.addColorStop(0.5, 'rgba(' + rr + ',' + rg + ',' + rb + ',' + (dark ? 0.14 : 0.08) + ')');
          ag.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = ag;
          ctx.fillRect(0, 0, bw, bh);
        });

        const refrPx = 16 + (refract - 0.03) * 300;
        surface.renderLayers(
          [
            {
              x: lay.cx,
              y: lay.cy,
              w: dynDockW,
              h: lay.dockH,
              r: 22 * S,
              refract: refrPx,
              dispersion: 0.20,
              frost: 1.5,
              bevel: 18 * S,
              tintAlpha: dark ? 0.18 : 0.56,
              rimOutline: 0.32,
              shadowScale: 1.05,
              glowColor: focusedApp.aura,
              glowStrength: 0.26,
              lightX: auraX.value,
              lightY: lay.cy,
              lightR: 68 * S,
              lightAlpha: 0.55,
            },
          ],
          {
            dark,
            shadowMul: 1.08,
            shadowY: 11 * S,
            hitBoxes: [{ x: lay.cx - dynDockW * 0.5 - 16 * S, y: lay.cy - lay.dockH * 0.5 - 48 * S, w: dynDockW + 32 * S, h: lay.dockH + 64 * S }],
          }
        );

        // Foreground DPR2 crisp 5 saturated iOS squircle icons leaping above rim
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        const order = [0, 1, 2, 3, 4].sort((a, b) => scaleSprings[a].value - scaleSprings[b].value);

        for (const i of order) {
          const app = APPS[i];
          const sc = scaleSprings[i].value;
          const sz = iconSizes[i];
          const ix = iconXs[i];
          const lift = (sc - 1) * 26 * S;
          const iy = lay.cy - lift + bounceSprings[i].value * S * 0.4;
          const rad = sz * 0.24;

          fgCtx.save();
          fgCtx.translate(ix, iy);

          fgCtx.shadowColor = dark ? 'rgba(0,0,0,0.58)' : 'rgba(15,23,42,' + (0.14 + (sc - 1) * 0.22).toFixed(2) + ')';
          fgCtx.shadowBlur = (10 + (sc - 1) * 24) * S;
          fgCtx.shadowOffsetY = (5 + (sc - 1) * 12) * S;

          const ig = fgCtx.createLinearGradient(0, -sz * 0.5, 0, sz * 0.5);
          ig.addColorStop(0, app.c1);
          ig.addColorStop(1, app.c2);
          fgCtx.beginPath();
          fgCtx.roundRect(-sz * 0.5, -sz * 0.5, sz, sz, rad);
          fgCtx.fillStyle = ig;
          fgCtx.fill();

          // Glossy top crystal sheen inside squircle
          fgCtx.shadowColor = 'transparent';
          const gloss = fgCtx.createLinearGradient(0, -sz * 0.5, 0, sz * 0.1);
          gloss.addColorStop(0, 'rgba(255,255,255,0.42)');
          gloss.addColorStop(1, 'rgba(255,255,255,0)');
          fgCtx.fillStyle = gloss;
          fgCtx.fill();

          fgCtx.strokeStyle = 'rgba(255,255,255,0.52)';
          fgCtx.lineWidth = (1.1 + (sc - 1) * 0.8) * S;
          fgCtx.stroke();

          drawAppGlyph(fgCtx, app.id, sz);
          fgCtx.restore();
        }

        fgCtx.restore();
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
    summaryZh: '极简晶透圆形温控旋钮，支持角向拖拽与磁吸挡位，外缘彩色光弧与顶缘刻度徽章随温度在冰蓝、紫罗兰、珊瑚红与暖橙之间实时渐变。',
    summaryEn: 'Minimalist crystal circular thermostat dial with angular pointer tracking, magnetic detents, and a temperature-reactive outer progress arc shifting smoothly across blue, violet, coral, and amber.',
    tags: ['液态玻璃', '苹果风', 'WebGL2', '光学晶球'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '刻度点亮色', labelEn: 'Dial Accent', type: 'color', defaultValue: '#a855f7' },
      { key: 'refract', labelZh: '晶球折射', labelEn: 'Refraction', type: 'range', defaultValue: 0.032, min: 0.012, max: 0.072, step: 0.002 },
      { key: 'detents', labelZh: '磁吸档位数', labelEn: 'Detent Stops', type: 'range', defaultValue: 12, min: 6, max: 24, step: 2 },
    ],
    designNotes: {
      intentZh: '去除冗余外圈刻度杂讯，以纯白晶透圆形玻璃本体、紧贴外缘的温敏渐变光弧与居中大号温度数字呈现极简苹果硬件美学。',
      intentEn: 'Distills the rotary hardware encoder into a pure crystal white glass dial, tightly wrapped thermal-gradient arc, floating tip bead, and crisp centered temperature readout.',
      useCasesZh: ['恒温器与智能家居旋钮', '合成器滤波与音量硬件模拟盘'],
      useCasesEn: ['Smart thermostat rotary control', 'Audio synthesizer & hardware gain dial'],
      engineeringZh: ['atan2 连续角向追踪并计算释放瞬时角速度', '温度值平滑映射至冰蓝 -> 紫罗兰 -> 珊瑚红 -> 暖橙四段热力色阶'],
      engineeringEn: ['Continuous atan2 angular tracking with coasting inertia', 'Smooth thermal color interpolation across blue, violet, coral, and orange'],
    },
    html: '<canvas id="lg-rotary" class="lg-canvas"></canvas><canvas id="lg-rotary-fg" class="lg-fg"></canvas>',
    css: '.lg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: grab; touch-action: none; } .lg-fg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; pointer-events: none; }',
    js: `
      const canvas = document.getElementById('lg-rotary');
      const fgCanvas = document.getElementById('lg-rotary-fg');
      const fgCtx = fgCanvas.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2500);

      let normVal = 0.25;
      let dragging = false;
      let hoverActive = false;
      let ptrX = 0;
      let ptrY = 0;
      let prevAng = 0;
      let startDragX = 0;
      let startDragVal = 0.25;
      let angVel = 0;
      const valSpring = new FORMA.Spring(0.25, { stiffness: 200, damping: 20 });
      const hoverSpring = new FORMA.Spring(0, { stiffness: 220, damping: 24 });

      FORMA.onUpdate(({ reason }) => {
        if (reason === 'reset') {
          normVal = 0.25;
          valSpring.snap(0.25);
          hoverSpring.snap(0);
        }
      });

      function thermalHex(v) {
        const stops = [
          [0.0, [0, 122, 255]],
          [0.32, [10, 132, 255]],
          [0.52, [168, 85, 247]],
          [0.72, [234, 108, 62]],
          [1.0, [245, 148, 12]],
        ];
        const t = FORMA.clamp(v, 0, 1);
        for (let i = 0; i < stops.length - 1; i++) {
          const [t0, c0] = stops[i];
          const [t1, c1] = stops[i + 1];
          if (t >= t0 && t <= t1) {
            const f = (t - t0) / Math.max(0.0001, t1 - t0);
            const r = Math.round(FORMA.lerp(c0[0], c1[0], f));
            const g = Math.round(FORMA.lerp(c0[1], c1[1], f));
            const b = Math.round(FORMA.lerp(c0[2], c1[2], f));
            return '#' + [r, g, b].map((x) => x.toString(16).padStart(2, '0')).join('');
          }
        }
        return '#f5940c';
      }

      function getPointerAngle(e) {
        const r = canvas.getBoundingClientRect();
        return Math.atan2(e.clientY - (r.top + r.height * 0.5), e.clientX - (r.left + r.width * 0.5));
      }

      canvas.addEventListener('pointerdown', (e) => {
        canvas.setPointerCapture(e.pointerId);
        idle.markInput();
        dragging = true;
        prevAng = getPointerAngle(e);
        startDragX = e.clientX;
        startDragVal = normVal;
        angVel = 0;
      });
      canvas.addEventListener('pointermove', (e) => {
        const r = canvas.getBoundingClientRect();
        ptrX = e.clientX - r.left;
        ptrY = e.clientY - r.top;
        hoverActive = true;
        if (!dragging) return;
        const a = getPointerAngle(e);
        let da = a - prevAng;
        if (da > Math.PI) da -= Math.PI * 2;
        if (da < -Math.PI) da += Math.PI * 2;
        prevAng = a;
        const distFromCenter = Math.hypot(ptrX - r.width * 0.5, ptrY - r.height * 0.5);
        if (distFromCenter > 26) {
          normVal = FORMA.clamp(normVal + da / (Math.PI * 1.5), 0, 1);
          angVel = da * 14;
        } else {
          normVal = FORMA.clamp(startDragVal + (e.clientX - startDragX) / 180, 0, 1);
        }
        valSpring.set(normVal);
      });
      canvas.addEventListener('pointerleave', () => { hoverActive = false; });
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
        const { width: w, height: h, dpr } = surface.resize();
        const fw = Math.max(1, Math.round(w * dpr));
        const fh = Math.max(1, Math.round(h * dpr));
        if (fgCanvas.width !== fw || fgCanvas.height !== fh) {
          fgCanvas.width = fw;
          fgCanvas.height = fh;
        }

        const dark = FORMA.theme === 'dark';
        const refract = Number(FORMA.params.refract ?? 0.032);
        const S = Math.min(w / 580, h / 380);

        if (idle.idle) {
          // Choreographed thermal stops: 20° (vivid blue) -> 24° (warm orange) -> 22° (violet) -> 20°
          const ph = elapsed % 5.2;
          let target = 0.25;
          if (ph < 1.15) target = 0.25;
          else if (ph < 2.65) target = 0.92;
          else if (ph < 3.85) target = 0.56;
          else target = 0.25;
          normVal = target;
          valSpring.set(target);
        }

        hoverSpring.set(hoverActive ? 1 : 0);
        const hov = hoverSpring.step(dt);
        const v = FORMA.clamp(valSpring.step(dt), 0.04, 0.98);
        const thermalCol = thermalHex(v);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const outerR = 104 * S;
        const trackR = 96 * S;
        const knobR = 84 * S;
        const startA = Math.PI * 0.75;
        const sweepA = Math.PI * 1.5;
        const curA = startA + v * sweepA;
        const tipX = cx + Math.cos(curA) * trackR;
        const tipY = cy + Math.sin(curA) * trackR;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#efeff4';
          ctx.fillRect(0, 0, bw, bh);

          // Bake outer thermal track + active arc so WebGL2 outer crystal rim physically refracts the color!
          ctx.save();
          ctx.beginPath();
          ctx.arc(cx, cy, trackR, startA, startA + sweepA);
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.14)' : 'rgba(148,163,184,0.34)';
          ctx.lineWidth = 8.5 * S;
          ctx.lineCap = 'round';
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(cx, cy, trackR, startA, curA);
          ctx.strokeStyle = thermalCol;
          ctx.lineWidth = 9.0 * S;
          ctx.lineCap = 'round';
          ctx.stroke();
          ctx.restore();
        });

        const refrPx = 18 + (refract - 0.032) * 320;
        surface.renderLayers(
          [
            {
              x: cx,
              y: cy,
              r: knobR,
              circle: true,
              refract: 14,
              dispersion: 0.16,
              frost: 1.5,
              bevel: 18 * S,
              tintAlpha: dark ? 0.24 : 0.76,
              rimOutline: 0.28,
              shadowScale: 0.9,
              lightX: ptrX,
              lightY: ptrY,
              lightR: 72 * S,
              lightAlpha: hov * 0.65,
            },
            {
              x: cx,
              y: cy,
              r: outerR,
              circle: true,
              refract: refrPx,
              dispersion: 0.24,
              frost: 0.75,
              bevel: 22 * S,
              tintAlpha: dark ? 0.14 : 0.20,
              rimOutline: 0.34,
              shadowScale: 1.2,
              glowColor: thermalCol,
              glowStrength: 0.36,
              lightX: ptrX,
              lightY: ptrY,
              lightR: 84 * S,
              lightAlpha: hov * 0.55,
            },
          ],
          {
            dark,
            shadowMul: 1.22,
            shadowY: 13 * S,
            hitBoxes: [{ x: cx - outerR - 18 * S, y: cy - outerR - 18 * S, w: (outerR + 18 * S) * 2, h: (outerR + 18 * S) * 2 }],
          }
        );

        // Foreground DPR2 crisp thermal arc accent, top notch & centered temperature
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        // Crisp luminous outer thermal arc overlay
        fgCtx.save();
        fgCtx.beginPath();
        fgCtx.arc(cx, cy, trackR, startA, curA);
        fgCtx.strokeStyle = thermalCol;
        fgCtx.lineWidth = 5.5 * S;
        fgCtx.lineCap = 'round';
        fgCtx.shadowColor = thermalCol;
        fgCtx.shadowBlur = 10 * S;
        fgCtx.stroke();
        fgCtx.restore();

        // Top 12-o'clock indicator capsule with thermal hairline
        const notchY = cy - knobR + 16 * S;
        fgCtx.save();
        fgCtx.beginPath();
        fgCtx.roundRect(cx - 11 * S, notchY - 6 * S, 22 * S, 12 * S, 6 * S);
        fgCtx.fillStyle = dark ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.92)';
        fgCtx.shadowColor = dark ? 'rgba(0,0,0,0.35)' : 'rgba(15,23,42,0.10)';
        fgCtx.shadowBlur = 6 * S;
        fgCtx.shadowOffsetY = 2 * S;
        fgCtx.fill();
        fgCtx.shadowColor = 'transparent';
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.22)' : 'rgba(15,23,42,0.06)';
        fgCtx.lineWidth = 1 * S;
        fgCtx.stroke();

        fgCtx.fillStyle = thermalCol;
        fgCtx.beginPath();
        fgCtx.roundRect(cx - 1.3 * S, notchY - 3.6 * S, 2.6 * S, 7.2 * S, 1.3 * S);
        fgCtx.fill();
        fgCtx.restore();

        // Small glowing bead riding at the tip of the thermal arc
        fgCtx.save();
        fgCtx.beginPath();
        fgCtx.arc(tipX, tipY, 5.5 * S, 0, Math.PI * 2);
        fgCtx.fillStyle = '#ffffff';
        fgCtx.shadowColor = thermalCol;
        fgCtx.shadowBlur = 8 * S;
        fgCtx.fill();
        fgCtx.shadowColor = 'transparent';
        fgCtx.strokeStyle = thermalCol;
        fgCtx.lineWidth = 2.0 * S;
        fgCtx.stroke();
        fgCtx.restore();

        // Smooth vertical rolling odometer temperature readout (18°..25°)
        const tempFloat = 18.5 + v * 6.0;
        const tFloor = Math.floor(tempFloat);
        const tFrac = FORMA.smoothstep(0.18, 0.88, tempFloat - tFloor);
        const fontPx = 34 * S;
        const lineH = fontPx * 1.18;
        fgCtx.save();
        fgCtx.beginPath();
        fgCtx.rect(cx - 42 * S, cy - lineH * 0.52, 84 * S, lineH * 1.04);
        fgCtx.clip();
        fgCtx.fillStyle = dark ? '#f8fafc' : '#111111';
        fgCtx.font = '700 ' + fontPx.toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
        fgCtx.textAlign = 'center';
        fgCtx.textBaseline = 'middle';
        fgCtx.globalAlpha = 1 - tFrac * 0.85;
        fgCtx.fillText(tFloor + '°', cx + 3 * S, cy + 2 * S - tFrac * lineH);
        if (tFrac > 0.01) {
          fgCtx.globalAlpha = tFrac;
          fgCtx.fillText((tFloor + 1) + '°', cx + 3 * S, cy + 2 * S + (1 - tFrac) * lineH);
        }
        fgCtx.restore();

        fgCtx.restore();
      });
    `,
  },

  // 24. Spatial Titanium Floating Pass (WebGL2 Liquid Glass)
  {
    slug: 'apple-glass-spatial-tilt',
    section: 'apple',
    group: 'apple-hardware',
    titleZh: '苹果液态玻璃空间钛金悬浮通行卡',
    titleEn: 'Spatial Titanium Floating Pass',
    summaryZh: '纯白画廊悬浮 3D 指针倾斜虹彩磨砂玻璃通行卡，内置流动的青绿与冰蓝全息光泽、脉动 NFC 非接图标、金属芯片与 3D 悬浮 Apple Pay Ready 胶囊。',
    summaryEn: '3D pointer-tilting frosted iridescent WebGL2 Liquid Glass Spatial Pass card on a pure gallery stage with drifting holographic sheen, pulsing NFC glyph, metallic chip, and floating Apple Pay Ready crystal pill.',
    tags: ['液态玻璃', '苹果风', 'WebGL2'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '钛金折射高光', labelEn: 'Sheen Accent', type: 'color', defaultValue: '#0091ff' },
      { key: 'tiltMax', labelZh: '最大倾角', labelEn: 'Max Tilt', type: 'range', defaultValue: 16, min: 6, max: 26, step: 1, unit: '°' },
      { key: 'cardLabel', labelZh: '卡面标题', labelEn: 'Pass Title', type: 'text', defaultValue: 'Spatial Pass' },
    ],
    designNotes: {
      intentZh: '以纯净白画廊背景、WebGL2 实景折射全息冰蓝与薄荷光泽及 3D 分层悬浮的 Apple Pay 晶透胶囊重现 visionOS 空间通行证质感。',
      intentEn: 'Pairs a pure gallery stage with WebGL2-refracted cyan-mint holographic glass sheen and a floating Apple Pay Ready crystal pill.',
      useCasesZh: ['数字钱包通行证与会员实体卡', '硬件产品展示 3D 悬浮信息牌'],
      useCasesEn: ['Digital wallet pass and membership card', '3D floating hardware spec badge'],
      engineeringZh: ['双层 WebGL2 renderLayers 渲染虹彩主卡与前景悬浮 Apple Pay 玻璃胶囊', '双轴弹簧阻尼驱动指针视差、动态阴影偏移与全息色带流转'],
      engineeringEn: ['Two-slot WebGL2 renderLayers renders the iridescent pass and floating Apple Pay crystal pill', 'Dual springs drive pointer parallax, dynamic elevation shadows, and drifting holo caustics'],
    },
    html: '<canvas id="lg-spatial" class="lg-canvas"></canvas><canvas id="lg-spatial-fg" class="lg-fg"></canvas>',
    css: '.lg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: grab; touch-action: none; } .lg-fg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; pointer-events: none; }',
    js: `
      const canvas = document.getElementById('lg-spatial');
      const fgCanvas = document.getElementById('lg-spatial-fg');
      const fgCtx = fgCanvas.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2400);

      let hoverActive = false;
      let ptrX = 0;
      let ptrY = 0;
      const tiltX = new FORMA.Spring(0, { stiffness: 185, damping: 20 });
      const tiltY = new FORMA.Spring(0, { stiffness: 185, damping: 20 });
      const pressSpring = new FORMA.Spring(1, { stiffness: 300, damping: 20 });
      const nfcPulse = new FORMA.Spring(0, { stiffness: 210, damping: 20 });

      function applyPointer(e) {
        const r = canvas.getBoundingClientRect();
        ptrX = e.clientX - r.left;
        ptrY = e.clientY - r.top;
        const nx = FORMA.clamp((ptrX / Math.max(1, r.width) - 0.5) * 2, -1, 1);
        const ny = FORMA.clamp((ptrY / Math.max(1, r.height) - 0.5) * 2, -1, 1);
        tiltX.set(nx);
        tiltY.set(ny);
      }

      canvas.addEventListener('pointermove', (e) => {
        hoverActive = true;
        idle.markInput();
        applyPointer(e);
      });
      canvas.addEventListener('pointerdown', (e) => {
        canvas.setPointerCapture(e.pointerId);
        hoverActive = true;
        idle.markInput();
        pressSpring.set(0.96);
        nfcPulse.set(1);
        applyPointer(e);
      });
      canvas.addEventListener('pointerup', () => {
        pressSpring.set(1);
        nfcPulse.set(0.35);
      });
      canvas.addEventListener('pointerleave', () => {
        hoverActive = false;
        tiltX.set(0);
        tiltY.set(0);
        pressSpring.set(1);
        nfcPulse.set(0);
      });

      FORMA.onUpdate(({ reason }) => {
        if (reason === 'reset') {
          tiltX.snap(0);
          tiltY.snap(0);
          pressSpring.snap(1);
          nfcPulse.snap(0);
        }
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const { width: w, height: h, dpr } = surface.resize();
        const fw = Math.max(1, Math.round(w * dpr));
        const fh = Math.max(1, Math.round(h * dpr));
        if (fgCanvas.width !== fw || fgCanvas.height !== fh) {
          fgCanvas.width = fw;
          fgCanvas.height = fh;
        }

        const dark = FORMA.theme === 'dark';
        const maxDeg = Number(FORMA.params.tiltMax ?? 16);
        const accent = String(FORMA.params.accent || '#0091ff');
        const label = String(FORMA.params.cardLabel || 'Spatial Pass').slice(0, 22);
        const S = Math.min(w / 580, h / 380);

        if (idle.idle) {
          tiltX.set(Math.sin(elapsed * 0.95) * 0.58);
          tiltY.set(Math.cos(elapsed * 0.72) * 0.42);
          nfcPulse.set((elapsed % 4.0) > 2.3 ? 0.85 : 0.0);
        }

        const nx = tiltX.step(dt);
        const ny = tiltY.step(dt);
        const sc = pressSpring.step(dt);
        const nfcT = FORMA.clamp(nfcPulse.step(dt), 0, 1);

        const tiltScale = maxDeg / 16;
        const cx = w * 0.5 + nx * 10 * S * tiltScale;
        const cy = h * 0.5 + ny * 7 * S * tiltScale;
        const cardW = 322 * S * sc;
        const cardH = 200 * S * sc;
        const cardR = 26 * S * sc;
        const rot = nx * 0.025 * tiltScale;
        const sxCard = 1 - Math.abs(nx) * 0.045 * tiltScale;
        const syCard = 1 - Math.abs(ny) * 0.035 * tiltScale;

        // Floating Apple Pay Ready pill tucked over bottom-right corner
        const payW = 132 * S * sc;
        const payH = 34 * S * sc;
        const payX = cx + cardW * 0.5 - payW * 0.50 + nx * 6 * S;
        const payY = cy + cardH * 0.5 - 6 * S + ny * 5 * S;

        const left = cx - cardW * 0.5;
        const top = cy - cardH * 0.5;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#ffffff';
          ctx.fillRect(0, 0, bw, bh);

          // Bake swirling cyan-blue + mint-emerald iridescent holographic ribbons inside card bounds so WebGL2 glass physically refracts them!
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(rot);
          ctx.scale(sxCard, syCard);
          ctx.beginPath();
          ctx.roundRect(-cardW * 0.5, -cardH * 0.5, cardW, cardH, cardR);
          ctx.clip();

          // Soft pearlescent titanium base
          const baseG = ctx.createLinearGradient(-cardW * 0.5, -cardH * 0.5, cardW * 0.5, cardH * 0.5);
          if (dark) {
            baseG.addColorStop(0, '#1f2432');
            baseG.addColorStop(0.5, '#171b26');
            baseG.addColorStop(1, '#12151e');
          } else {
            baseG.addColorStop(0, '#f8fbff');
            baseG.addColorStop(0.52, '#f2f7fd');
            baseG.addColorStop(1, '#edf4fb');
          }
          ctx.fillStyle = baseG;
          ctx.fillRect(-cardW * 0.5, -cardH * 0.5, cardW, cardH);

          // Vivid flowing sky-blue caustic blob (drifts with tilt)
          const b1x = (0.28 + nx * 0.24) * cardW;
          const b1y = (0.04 + ny * 0.22) * cardH;
          const g1 = ctx.createRadialGradient(b1x, b1y, 8 * S, b1x, b1y, cardW * 0.44);
          g1.addColorStop(0, dark ? 'rgba(56,189,248,0.48)' : 'rgba(56,189,248,0.52)');
          g1.addColorStop(0.45, dark ? 'rgba(96,165,250,0.22)' : 'rgba(125,211,252,0.28)');
          g1.addColorStop(1, 'rgba(56,189,248,0)');
          ctx.fillStyle = g1;
          ctx.fillRect(-cardW * 0.5, -cardH * 0.5, cardW, cardH);

          // Vivid flowing mint-emerald caustic blob near lower-center/right
          const b2x = (0.08 - nx * 0.22) * cardW;
          const b2y = (0.34 - ny * 0.18) * cardH;
          const g2 = ctx.createRadialGradient(b2x, b2y, 6 * S, b2x, b2y, cardW * 0.42);
          g2.addColorStop(0, dark ? 'rgba(52,211,153,0.42)' : 'rgba(74,222,128,0.42)');
          g2.addColorStop(0.48, dark ? 'rgba(45,212,191,0.18)' : 'rgba(110,231,183,0.22)');
          g2.addColorStop(1, 'rgba(52,211,153,0)');
          ctx.fillStyle = g2;
          ctx.fillRect(-cardW * 0.5, -cardH * 0.5, cardW, cardH);

          // Soft periwinkle-violet left-edge shimmer
          const b3x = (-0.34 + nx * 0.14) * cardW;
          const b3y = (-0.08 - ny * 0.16) * cardH;
          const g3 = ctx.createRadialGradient(b3x, b3y, 4 * S, b3x, b3y, cardW * 0.36);
          g3.addColorStop(0, dark ? 'rgba(129,140,248,0.30)' : 'rgba(147,197,253,0.36)');
          g3.addColorStop(1, 'rgba(129,140,248,0)');
          ctx.fillStyle = g3;
          ctx.fillRect(-cardW * 0.5, -cardH * 0.5, cardW, cardH);

          ctx.restore();
        });

        surface.renderLayers(
          [
            {
              x: payX,
              y: payY,
              w: payW,
              h: payH,
              r: payH * 0.5,
              rot: rot * 0.7,
              refract: 14,
              dispersion: 0.22,
              frost: 1.0,
              bevel: 12 * S,
              tintAlpha: dark ? 0.28 : 0.76,
              rimOutline: 0.30,
              shadowScale: 0.95,
              glowColor: '#30d158',
              glowStrength: 0.14 + nfcT * 0.22,
              lightX: ptrX,
              lightY: ptrY,
              lightR: 54 * S,
              lightAlpha: hoverActive ? 0.65 : 0.15,
            },
            {
              x: cx,
              y: cy,
              w: cardW,
              h: cardH,
              r: cardR,
              rot,
              sx: sxCard,
              sy: syCard,
              refract: 22,
              dispersion: 0.28,
              frost: 1.35,
              bevel: 24 * S,
              tintAlpha: dark ? 0.14 : 0.26,
              rimOutline: 0.34,
              shadowScale: 1.35,
              glowColor: accent,
              glowStrength: 0.18,
              sheenOffset: nx * 92 * S,
              sheenAlpha: 0.68,
              lightX: hoverActive ? ptrX : cx + nx * 64 * S,
              lightY: hoverActive ? ptrY : cy + ny * 40 * S,
              lightR: 96 * S,
              lightAlpha: hoverActive ? 0.85 : 0.42,
            },
          ],
          {
            dark,
            shadowMul: 1.32,
            shadowX: -nx * 10 * S,
            shadowY: (16 - ny * 6) * S,
            hitBoxes: [{ x: left - 24 * S, y: top - 24 * S, w: cardW + 48 * S, h: cardH + 48 * S }],
          }
        );

        // Foreground DPR2 crisp typography, logo, EMV chip, NFC & Apple Pay Ready label
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        fgCtx.save();
        fgCtx.translate(cx, cy);
        fgCtx.rotate(rot);
        fgCtx.scale(sxCard, syCard);

        const cL = -cardW * 0.5;
        const cT = -cardH * 0.5;

        // Top-left minimal dark triangle emblem + Spatial Pass title
        const logoX = cL + 30 * S;
        const logoY = cT + 33 * S;
        fgCtx.save();
        fgCtx.translate(logoX, logoY);
        fgCtx.scale(S * 0.92, S * 0.92);
        fgCtx.fillStyle = dark ? '#e2e8f0' : '#1d1d1f';
        fgCtx.beginPath();
        fgCtx.moveTo(0, -6.5);
        fgCtx.lineTo(-6.2, 5.2);
        fgCtx.lineTo(6.2, 5.2);
        fgCtx.closePath();
        fgCtx.fill();
        fgCtx.fillStyle = dark ? '#1f2432' : '#f4f8fd';
        fgCtx.beginPath();
        fgCtx.moveTo(0, -1.6);
        fgCtx.lineTo(-2.4, 3.0);
        fgCtx.lineTo(2.4, 3.0);
        fgCtx.closePath();
        fgCtx.fill();
        fgCtx.restore();

        // Title & member subtitle
        fgCtx.fillStyle = dark ? '#f8fafc' : '#1d1d1f';
        fgCtx.font = '700 ' + (15 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
        fgCtx.textAlign = 'left';
        fgCtx.textBaseline = 'middle';
        fgCtx.fillText(label, cL + 46 * S, cT + 29 * S);

        fgCtx.fillStyle = dark ? 'rgba(248,250,252,0.55)' : 'rgba(29,29,31,0.50)';
        fgCtx.font = '500 ' + (10.2 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        fgCtx.fillText('Member · 042', cL + 46 * S, cT + 44 * S);

        // Top-right contactless NFC waves glyph (with emerald readiness ring on pulse)
        const nfcX = cL + cardW - 28 * S;
        const nfcY = cT + 30 * S;
        if (nfcT > 0.04) {
          fgCtx.save();
          fgCtx.beginPath();
          fgCtx.arc(nfcX, nfcY, (13 + nfcT * 4) * S, 0, Math.PI * 2);
          fgCtx.fillStyle = 'rgba(48,209,88,' + (0.16 * nfcT).toFixed(3) + ')';
          fgCtx.fill();
          fgCtx.restore();
        }
        fgCtx.save();
        fgCtx.translate(nfcX, nfcY);
        fgCtx.scale(S * 0.9, S * 0.9);
        fgCtx.strokeStyle = nfcT > 0.3 ? '#22c55e' : (dark ? 'rgba(248,250,252,0.62)' : '#64748b');
        fgCtx.lineWidth = 1.65;
        fgCtx.lineCap = 'round';
        for (let k = 0; k < 3; k++) {
          fgCtx.beginPath();
          fgCtx.arc(-4.5, 0, 4.0 + k * 3.4, -0.34 * Math.PI, 0.34 * Math.PI);
          fgCtx.stroke();
        }
        fgCtx.restore();

        // Middle-left metallic etched EMV chip
        const chipX = cL + 20 * S;
        const chipY = -12 * S;
        const chipW = 32 * S;
        const chipH = 23 * S;
        fgCtx.save();
        fgCtx.beginPath();
        fgCtx.roundRect(chipX, chipY, chipW, chipH, 5.5 * S);
        const cg = fgCtx.createLinearGradient(chipX, chipY, chipX + chipW, chipY + chipH);
        cg.addColorStop(0, dark ? 'rgba(148,163,184,0.34)' : 'rgba(255,255,255,0.86)');
        cg.addColorStop(0.5, dark ? 'rgba(71,85,105,0.38)' : 'rgba(212,220,232,0.65)');
        cg.addColorStop(1, dark ? 'rgba(148,163,184,0.28)' : 'rgba(244,248,252,0.88)');
        fgCtx.fillStyle = cg;
        fgCtx.fill();
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.22)' : 'rgba(148,163,184,0.42)';
        fgCtx.lineWidth = 0.9 * S;
        fgCtx.stroke();

        // Internal chip contact hairlines
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.16)' : 'rgba(148,163,184,0.34)';
        fgCtx.lineWidth = 0.75 * S;
        fgCtx.beginPath();
        fgCtx.moveTo(chipX + chipW * 0.5, chipY + 3 * S);
        fgCtx.lineTo(chipX + chipW * 0.5, chipY + chipH - 3 * S);
        fgCtx.moveTo(chipX + 3 * S, chipY + chipH * 0.5);
        fgCtx.lineTo(chipX + chipW - 3 * S, chipY + chipH * 0.5);
        fgCtx.stroke();
        fgCtx.restore();

        // Bottom-left serial caption
        fgCtx.fillStyle = dark ? 'rgba(248,250,252,0.44)' : 'rgba(29,29,31,0.42)';
        fgCtx.font = '700 ' + (8.8 * S).toFixed(1) + 'px "SF Mono", ui-monospace, monospace';
        fgCtx.textAlign = 'left';
        fgCtx.textBaseline = 'middle';
        fgCtx.fillText('VISION  ·  TI', cL + 20 * S, cT + cardH - 22 * S);

        fgCtx.restore();

        // Floating Apple Pay Ready pill content (slot 0)
        fgCtx.save();
        fgCtx.translate(payX, payY);
        fgCtx.rotate(rot * 0.7);
        fgCtx.fillStyle = '#30d158';
        fgCtx.beginPath();
        fgCtx.arc(-payW * 0.36, 0, 3.2 * S, 0, Math.PI * 2);
        fgCtx.fill();

        fgCtx.fillStyle = dark ? '#f8fafc' : '#1d1d1f';
        fgCtx.font = '600 ' + (10.2 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        fgCtx.textAlign = 'left';
        fgCtx.textBaseline = 'middle';
        fgCtx.fillText('Apple Pay · Ready', -payW * 0.27, 0.5 * S);
        fgCtx.restore();

        fgCtx.restore();
      });
    `,
  },

  // 25. macOS Split Sidebar Resizer (WebGL2 Liquid Glass)
  {
    slug: 'apple-glass-split-sidebar',
    section: 'apple',
    group: 'apple-hardware',
    titleZh: '苹果液态玻璃分栏边栏拖拽器',
    titleEn: 'macOS Split Sidebar Resizer',
    summaryZh: '双独立悬浮晶透 macOS 液态玻璃分栏面板，中间悬浮垂直玻璃拖拽胶囊，折叠为图标轨时右侧 Design Library 自动重排为三列卡片网格。',
    summaryEn: 'Dual independent floating crystal macOS WebGL2 Liquid Glass split panes with a vertical glass pill drag handle; collapsing into an icon rail reflows Design Library cards from 2 to 3 columns.',
    tags: ['液态玻璃', '苹果风', 'WebGL2'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '拖拽柄高亮', labelEn: 'Handle Accent', type: 'color', defaultValue: '#0088ff' },
      { key: 'snapStrength', labelZh: '磁吸强度', labelEn: 'Snap Strength', type: 'range', defaultValue: 0.78, min: 0.2, max: 0.95, step: 0.05 },
      { key: 'glassBlur', labelZh: '毛玻璃模糊', labelEn: 'Glass Blur', type: 'range', defaultValue: 20, min: 6, max: 32, step: 2, unit: 'px' },
    ],
    designNotes: {
      intentZh: '构建 macOS 26 液态玻璃双独立浮岛分栏窗口：悬浮左侧侧边栏、右侧主画布、居中竖直玻璃拖拽柄及响应折叠的 2/3 列卡片网格。',
      intentEn: 'Captures the macOS 26 floating dual-pane Liquid Glass split workspace with an independent vertical pill handle and adaptive 2/3-column grid reflow.',
      useCasesZh: ['桌面端多栏工作台与设计资源库', 'IDE/设计工具侧边检查器拖拽分隔线'],
      useCasesEn: ['Desktop split-view workspace and design library', 'IDE and design inspector resizable divider'],
      engineeringZh: ['三槽 WebGL2 renderLayers 独立渲染拖拽胶囊、侧边栏与主内容面板', '磁吸停靠宽度自动切换图标轨与带计数的完整导航列表'],
      engineeringEn: ['Three-slot WebGL2 renderLayers renders handle pill, sidebar pane, and main pane independently', 'Magnetic width detents smoothly transition between icon rail and full counted nav list'],
    },
    html: '<canvas id="lg-split" class="lg-canvas"></canvas><canvas id="lg-split-fg" class="lg-fg"></canvas>',
    css: '.lg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: col-resize; touch-action: none; } .lg-fg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; pointer-events: none; }',
    js: `
      const canvas = document.getElementById('lg-split');
      const fgCanvas = document.getElementById('lg-split-fg');
      const fgCtx = fgCanvas.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2500);

      const NAV_ITEMS = [
        { id: 'recents', label: 'Recents', count: '4' },
        { id: 'library', label: 'Library', count: '12' },
        { id: 'shared', label: 'Shared', count: '3' },
        { id: 'archive', label: 'Archive', count: '0' },
      ];
      const DETENTS = [56, 134, 156];

      let activeNav = 1;
      let dragging = false;
      let hoverActive = false;
      let ptrX = 0;
      let ptrY = 0;
      let startX = 0;
      let startW = 56;
      const wSpring = new FORMA.Spring(56, { stiffness: 250, damping: 24 });
      const hoverSpring = new FORMA.Spring(0, { stiffness: 220, damping: 24 });

      FORMA.onUpdate(({ reason }) => {
        if (reason === 'reset') {
          activeNav = 1;
          wSpring.snap(56);
          hoverSpring.snap(0);
        }
      });

      function getLayout(w, h) {
        const S = Math.min(w / 580, h / 380);
        const totalW = 380 * S;
        const winH = 212 * S;
        const cx = w * 0.5;
        const cy = h * 0.5;
        const left = cx - totalW * 0.5;
        const top = cy - winH * 0.5;
        const gap = 8 * S;
        return { S, totalW, winH, cx, cy, left, top, gap };
      }

      canvas.addEventListener('pointerdown', (e) => {
        canvas.setPointerCapture(e.pointerId);
        idle.markInput();
        const r = canvas.getBoundingClientRect();
        const px = e.clientX - r.left;
        const py = e.clientY - r.top;
        const lay = getLayout(r.width, r.height);
        const sideW = wSpring.value * lay.S;
        // Check nav row click inside sidebar
        if (px >= lay.left && px <= lay.left + sideW - 4 * lay.S && py >= lay.top + 38 * lay.S && py <= lay.top + lay.winH - 12 * lay.S) {
          const rowH = 34 * lay.S;
          const idx = FORMA.clamp(Math.floor((py - (lay.top + 42 * lay.S)) / rowH), 0, 3);
          activeNav = idx;
        }
        dragging = true;
        startX = e.clientX;
        startW = wSpring.value;
      });
      canvas.addEventListener('pointermove', (e) => {
        const r = canvas.getBoundingClientRect();
        ptrX = e.clientX - r.left;
        ptrY = e.clientY - r.top;
        hoverActive = true;
        if (!dragging) {
          const lay = getLayout(r.width, r.height);
          if (Math.abs(ptrX - lay.cx) < lay.totalW * 0.55 && Math.abs(ptrY - lay.cy) < lay.winH * 0.58) {
            idle.markInput();
            wSpring.set(134);
          }
          return;
        }
        const lay = getLayout(r.width, r.height);
        const raw = FORMA.clamp(startW + (e.clientX - startX) / Math.max(lay.S, 0.5), 52, 162);
        const snap = Number(FORMA.params.snapStrength ?? 0.78);
        wSpring.set(FORMA.magneticSnap(raw, DETENTS, 14, snap));
      });
      canvas.addEventListener('pointerleave', () => { hoverActive = false; });
      canvas.addEventListener('pointerup', (e) => {
        if (!dragging) return;
        dragging = false;
        if (Math.abs(e.clientX - startX) < 5) {
          wSpring.set(wSpring.target < 95 ? 134 : 56);
          return;
        }
        const cur = wSpring.target;
        let closest = DETENTS[1];
        let best = Infinity;
        for (const d of DETENTS) {
          if (Math.abs(cur - d) < best) { best = Math.abs(cur - d); closest = d; }
        }
        wSpring.set(closest);
      });

      function drawNavIcon(ctx, id, x, y, S, col) {
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(S * 0.78, S * 0.78);
        ctx.strokeStyle = col;
        ctx.fillStyle = col;
        ctx.lineWidth = 1.8;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        if (id === 'recents') {
          ctx.beginPath();
          ctx.arc(0, 0, 6.5, 0, Math.PI * 2);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(0, -3.5);
          ctx.lineTo(0, 0.4);
          ctx.lineTo(2.8, 2.0);
          ctx.stroke();
        } else if (id === 'library') {
          ctx.beginPath();
          ctx.roundRect(-5.8, -5.8, 4.8, 4.8, 1.2);
          ctx.roundRect(1.0, -5.8, 4.8, 4.8, 1.2);
          ctx.roundRect(-5.8, 1.0, 4.8, 4.8, 1.2);
          ctx.roundRect(1.0, 1.0, 4.8, 4.8, 1.2);
          ctx.fill();
        } else if (id === 'shared') {
          ctx.beginPath();
          ctx.moveTo(-6.5, -3.2);
          ctx.lineTo(-2.0, -3.2);
          ctx.lineTo(-0.2, -1.4);
          ctx.lineTo(6.5, -1.4);
          ctx.lineTo(6.5, 5.2);
          ctx.lineTo(-6.5, 5.2);
          ctx.closePath();
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.roundRect(-6.5, -5.6, 13, 3.4, 1);
          ctx.stroke();
          ctx.beginPath();
          ctx.roundRect(-5.2, -2.2, 10.4, 7.6, 1.5);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(-2.2, 1.6);
          ctx.lineTo(2.2, 1.6);
          ctx.stroke();
        }
        ctx.restore();
      }

      FORMA.createLoop(({ dt, elapsed }) => {
        const { width: w, height: h, dpr } = surface.resize();
        const fw = Math.max(1, Math.round(w * dpr));
        const fh = Math.max(1, Math.round(h * dpr));
        if (fgCanvas.width !== fw || fgCanvas.height !== fh) {
          fgCanvas.width = fw;
          fgCanvas.height = fh;
        }

        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#0088ff');
        const blur = Number(FORMA.params.glassBlur ?? 20);
        const lay = getLayout(w, h);
        const S = lay.S;

        if (idle.idle) {
          // Starts collapsed icon-rail -> smoothly expands to full counted sidebar -> collapses
          const ph = elapsed % 5.8;
          if (ph < 1.95) wSpring.set(56);
          else if (ph < 4.35) wSpring.set(134);
          else wSpring.set(56);
        }

        hoverSpring.set(hoverActive ? 1 : 0);
        const hov = hoverSpring.step(dt);
        const cwUnits = wSpring.step(dt);
        const sideW = cwUnits * S;
        const expandT = FORMA.clamp((cwUnits - 64) / 56, 0, 1);
        const mainW = lay.totalW - sideW - lay.gap;
        const sideCx = lay.left + sideW * 0.5;
        const mainCx = lay.left + sideW + lay.gap + mainW * 0.5;
        const handleCx = lay.left + sideW + lay.gap * 0.5;
        const frostVal = FORMA.clamp(blur / 14, 0.5, 2.2);

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#efeff4';
          ctx.fillRect(0, 0, bw, bh);
        });

        surface.renderLayers(
          [
            {
              x: handleCx,
              y: lay.cy,
              w: 10 * S,
              h: 36 * S,
              r: 5 * S,
              refract: 12,
              dispersion: 0.18,
              frost: 0.5,
              bevel: 6 * S,
              tintAlpha: dark ? 0.28 : 0.78,
              rimOutline: 0.32,
              shadowScale: 0.75,
              glowColor: accent,
              glowStrength: (dragging || hov > 0.2) ? 0.28 : 0.04,
            },
            {
              x: sideCx,
              y: lay.cy,
              w: sideW,
              h: lay.winH,
              r: 20 * S,
              refract: 14,
              dispersion: 0.16,
              frost: frostVal,
              bevel: 18 * S,
              tintAlpha: dark ? 0.20 : 0.72,
              tintColor: '#eef5ff',
              tintMix: 0.16,
              rimOutline: 0.34,
              shadowScale: 0.92,
              glowColor: accent,
              glowStrength: 0.08,
              lightX: ptrX,
              lightY: ptrY,
              lightR: 70 * S,
              lightAlpha: hov * 0.5,
            },
            {
              x: mainCx,
              y: lay.cy,
              w: mainW,
              h: lay.winH,
              r: 20 * S,
              refract: 14,
              dispersion: 0.16,
              frost: frostVal,
              bevel: 18 * S,
              tintAlpha: dark ? 0.20 : 0.74,
              tintColor: '#eef5ff',
              tintMix: 0.16,
              rimOutline: 0.34,
              shadowScale: 0.92,
              glowColor: accent,
              glowStrength: 0.08,
              lightX: ptrX,
              lightY: ptrY,
              lightR: 80 * S,
              lightAlpha: hov * 0.5,
            },
          ],
          {
            dark,
            shadowMul: 0.95,
            shadowY: 9 * S,
            hitBoxes: [{ x: lay.left - 16 * S, y: lay.top - 16 * S, w: lay.totalW + 32 * S, h: lay.winH + 32 * S }],
          }
        );

        // Foreground DPR2 crisp sidebar nav + Design Library bento cards
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        // --- Left Sidebar Pane ---
        fgCtx.save();
        fgCtx.beginPath();
        fgCtx.roundRect(lay.left + 2 * S, lay.top + 2 * S, sideW - 4 * S, lay.winH - 4 * S, 18 * S);
        fgCtx.clip();

        // Traffic lights (red, yellow, green)
        const lightCols = ['#ff5f57', '#febc2e', '#28c840'];
        const lightsStart = FORMA.lerp(sideCx - 10 * S, lay.left + 16 * S, expandT);
        for (let i = 0; i < 3; i++) {
          fgCtx.fillStyle = lightCols[i];
          fgCtx.beginPath();
          fgCtx.arc(lightsStart + i * 10 * S, lay.top + 18 * S, 3.2 * S, 0, Math.PI * 2);
          fgCtx.fill();
        }

        // 4 Nav rows
        const rowH = 34 * S;
        for (let i = 0; i < NAV_ITEMS.length; i++) {
          const item = NAV_ITEMS[i];
          const isAct = i === activeNav;
          const ry = lay.top + 42 * S + i * rowH;
          const padX = 8 * S;
          const pillW = sideW - padX * 2;
          const pillH = 29 * S;

          if (isAct) {
            fgCtx.save();
            fgCtx.beginPath();
            fgCtx.roundRect(lay.left + padX, ry, pillW, pillH, 9 * S);
            fgCtx.fillStyle = accent;
            fgCtx.shadowColor = 'rgba(0,136,255,0.34)';
            fgCtx.shadowBlur = 10 * S;
            fgCtx.shadowOffsetY = 3 * S;
            fgCtx.fill();
            fgCtx.restore();
          }

          const icX = FORMA.lerp(sideCx, lay.left + padX + 14 * S, expandT);
          const icY = ry + pillH * 0.5;
          const col = isAct ? '#ffffff' : (dark ? 'rgba(248,250,252,0.70)' : '#475569');
          drawNavIcon(fgCtx, item.id, icX, icY, S, col);

          if (expandT > 0.15) {
            const ta = FORMA.smoothstep(0.15, 0.75, expandT);
            fgCtx.save();
            fgCtx.globalAlpha = ta;
            fgCtx.fillStyle = col;
            fgCtx.font = (isAct ? '600 ' : '500 ') + (10.5 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
            fgCtx.textAlign = 'left';
            fgCtx.textBaseline = 'middle';
            fgCtx.fillText(item.label, lay.left + padX + 25 * S, icY + 0.5 * S);

            fgCtx.fillStyle = isAct ? 'rgba(255,255,255,0.82)' : (dark ? 'rgba(248,250,252,0.42)' : '#94a3b8');
            fgCtx.font = '600 ' + (9.2 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
            fgCtx.textAlign = 'right';
            fgCtx.fillText(item.count, lay.left + sideW - padX - 8 * S, icY + 0.5 * S);
            fgCtx.restore();
          }
        }
        fgCtx.restore();

        // Handle inner grip line
        fgCtx.fillStyle = (dragging || hov > 0.2) ? accent : (dark ? 'rgba(255,255,255,0.36)' : '#94a3b8');
        fgCtx.beginPath();
        fgCtx.roundRect(handleCx - 1.2 * S, lay.cy - 9 * S, 2.4 * S, 18 * S, 1.2 * S);
        fgCtx.fill();

        // --- Right Main Pane: Design Library ---
        const mL = lay.left + sideW + lay.gap;
        fgCtx.save();
        fgCtx.beginPath();
        fgCtx.roundRect(mL + 2 * S, lay.top + 2 * S, mainW - 4 * S, lay.winH - 4 * S, 18 * S);
        fgCtx.clip();

        const padM = 14 * S;
        // Header: Design Library + Synced / Live badge
        fgCtx.fillStyle = dark ? '#f8fafc' : '#111827';
        fgCtx.font = '700 ' + (12 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
        fgCtx.textAlign = 'left';
        fgCtx.textBaseline = 'middle';
        fgCtx.fillText('Design Library', mL + padM, lay.top + 20 * S);

        const badgeTxt = 'Synced';
        fgCtx.font = '600 ' + (8.6 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        const bW = fgCtx.measureText(badgeTxt).width + 13 * S;
        const bH = 17 * S;
        const bX = mL + mainW - padM - bW;
        const bY = lay.top + 20 * S - bH * 0.5;
        fgCtx.beginPath();
        fgCtx.roundRect(bX, bY, bW, bH, bH * 0.5);
        fgCtx.fillStyle = dark ? 'rgba(0,136,255,0.22)' : 'rgba(59,130,246,0.12)';
        fgCtx.fill();
        fgCtx.fillStyle = accent;
        fgCtx.textAlign = 'center';
        fgCtx.fillText(badgeTxt, bX + bW * 0.5, bY + bH * 0.5 + 0.5 * S);

        // Hero feature banner card
        const heroY = lay.top + 38 * S;
        const heroW = mainW - padM * 2;
        const heroH = 62 * S;
        fgCtx.beginPath();
        fgCtx.roundRect(mL + padM, heroY, heroW, heroH, 12 * S);
        fgCtx.fillStyle = dark ? 'rgba(255,255,255,0.06)' : 'rgba(241,246,255,0.85)';
        fgCtx.fill();
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.10)' : 'rgba(191,219,254,0.48)';
        fgCtx.lineWidth = 0.9 * S;
        fgCtx.stroke();

        // Blue diamond icon box inside hero
        const icBox = 34 * S;
        const icBx = mL + padM + 10 * S;
        const icBy = heroY + (heroH - icBox) * 0.5;
        const hg = fgCtx.createLinearGradient(icBx, icBy, icBx + icBox, icBy + icBox);
        hg.addColorStop(0, '#38bdf8');
        hg.addColorStop(1, accent);
        fgCtx.beginPath();
        fgCtx.roundRect(icBx, icBy, icBox, icBox, 9 * S);
        fgCtx.fillStyle = hg;
        fgCtx.fill();

        // White diamond glyph
        const dCx = icBx + icBox * 0.5;
        const dCy = icBy + icBox * 0.5;
        fgCtx.fillStyle = '#ffffff';
        fgCtx.beginPath();
        fgCtx.moveTo(dCx, dCy - 6.2 * S);
        fgCtx.lineTo(dCx + 6.2 * S, dCy);
        fgCtx.lineTo(dCx, dCy + 6.2 * S);
        fgCtx.lineTo(dCx - 6.2 * S, dCy);
        fgCtx.closePath();
        fgCtx.fill();

        // Hero placeholder lines
        const lnX = icBx + icBox + 11 * S;
        const lnMax = Math.max(20 * S, mL + mainW - padM - 12 * S - lnX);
        fgCtx.fillStyle = dark ? 'rgba(248,250,252,0.72)' : '#334155';
        fgCtx.beginPath();
        fgCtx.roundRect(lnX, heroY + 15 * S, lnMax * 0.62, 5 * S, 2.5 * S);
        fgCtx.fill();
        fgCtx.fillStyle = dark ? 'rgba(255,255,255,0.22)' : '#cbd5e1';
        fgCtx.beginPath();
        fgCtx.roundRect(lnX, heroY + 27 * S, lnMax * 0.88, 4.5 * S, 2.2 * S);
        fgCtx.fill();
        fgCtx.fillStyle = '#93c5fd';
        fgCtx.beginPath();
        fgCtx.roundRect(lnX, heroY + 38 * S, lnMax * 0.54, 4.5 * S, 2.2 * S);
        fgCtx.fill();

        // Bottom adaptive 3-col (collapsed) / 2-col (expanded) mini cards
        const cols = expandT < 0.45 ? 3 : 2;
        const gridY = heroY + heroH + 10 * S;
        const gridH = lay.top + lay.winH - 14 * S - gridY;
        const cardGap = 8 * S;
        const cW = (heroW - cardGap * (cols - 1)) / cols;
        for (let c = 0; c < cols; c++) {
          const cxCard = mL + padM + c * (cW + cardGap);
          fgCtx.beginPath();
          fgCtx.roundRect(cxCard, gridY, cW, gridH, 10 * S);
          fgCtx.fillStyle = dark ? 'rgba(255,255,255,0.05)' : '#ffffff';
          fgCtx.fill();
          fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.10)' : 'rgba(226,232,240,0.85)';
          fgCtx.lineWidth = 0.85 * S;
          fgCtx.stroke();

          // Mini blue-tinted header box + dot
          const th = gridH * 0.44;
          fgCtx.beginPath();
          fgCtx.roundRect(cxCard + 6 * S, gridY + 6 * S, cW - 12 * S, th, 6 * S);
          fgCtx.fillStyle = dark ? 'rgba(0,136,255,0.16)' : 'rgba(219,234,254,0.72)';
          fgCtx.fill();

          fgCtx.fillStyle = accent;
          fgCtx.beginPath();
          fgCtx.arc(cxCard + 12 * S, gridY + 12 * S, 2.2 * S, 0, Math.PI * 2);
          fgCtx.fill();

          // 2 mini text bars
          fgCtx.fillStyle = dark ? 'rgba(248,250,252,0.52)' : '#64748b';
          fgCtx.beginPath();
          fgCtx.roundRect(cxCard + 6 * S, gridY + th + 13 * S, (cW - 12 * S) * 0.72, 4 * S, 2 * S);
          fgCtx.fill();
          fgCtx.fillStyle = dark ? 'rgba(255,255,255,0.20)' : '#cbd5e1';
          fgCtx.beginPath();
          fgCtx.roundRect(cxCard + 6 * S, gridY + th + 21 * S, (cW - 12 * S) * 0.48, 3.6 * S, 1.8 * S);
          fgCtx.fill();
        }

        fgCtx.restore();
        fgCtx.restore();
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
    summaryZh: '上方晶透画板卡片实时演进 5 个设计快照（Wire / Type / Color / Glass / Final），下方液态玻璃时间轴胶囊配备彩色节点进度轨与速度拉伸版本播放头透镜。',
    summaryEn: 'Floating crystal artboard preview card evolving visibly across 5 design snapshots (Wire / Type / Color / Glass / Final) paired with a scrubbable Liquid Glass timeline pill.',
    tags: ['液态玻璃', '苹果风', 'WebGL2'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '播放头主色', labelEn: 'Scrub Accent', type: 'color', defaultValue: '#0088ff' },
      { key: 'refract', labelZh: '透镜折射', labelEn: 'Refraction', type: 'range', defaultValue: 0.03, min: 0.012, max: 0.072, step: 0.002 },
      { key: 'smoothK', labelZh: '融合度', labelEn: 'Blend', type: 'range', defaultValue: 0.022, min: 0.005, max: 0.05, step: 0.002 },
    ],
    designNotes: {
      intentZh: '让设计历史回溯从枯燥文字升级为可见可触的微型画板演进：每次拖过刻度，画板从线框、排版、色彩、玻璃演进至绿色 Ready 终稿，底部光晕同步变色。',
      intentEn: 'Turns version history scrubbing into a live evolving mini-artboard progressing from Wireframe through Type, Color, and Glass to the green Ready final state.',
      useCasesZh: ['设计工具与文档版本回溯条', '视频剪辑与 AI 生成历史快照切换'],
      useCasesEn: ['Design & document version history scrubber', 'AI generation & media snapshot timeline'],
      engineeringZh: ['5 档快照对应独立微型画板渲染器与底部响应式色彩光晕', 'WebGL2 凸面播放头胶囊随拖拽速度实时水平拉伸'],
      engineeringEn: ['5 dedicated mini-artboard renderers synced to reactive bottom aura color', 'Velocity-stretched WebGL2 playhead pill snaps magnetically to v1..v5'],
    },
    html: '<canvas id="lg-undo" class="lg-canvas"></canvas><canvas id="lg-undo-fg" class="lg-fg"></canvas>',
    css: '.lg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: ew-resize; touch-action: none; } .lg-fg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; pointer-events: none; }',
    js: `
      const canvas = document.getElementById('lg-undo');
      const fgCanvas = document.getElementById('lg-undo-fg');
      const fgCtx = fgCanvas.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2500);

      const VERSIONS = [
        { id: 'v1', label: 'v1 · Wireframe', time: '42m ago', col: '#64748b' },
        { id: 'v2', label: 'v2 · Type', time: '26m ago', col: '#475569' },
        { id: 'v3', label: 'v3 · Color', time: '11m ago', col: '#f59e0b' },
        { id: 'v4', label: 'v4 · Glass', time: '2m ago', col: '#0088ff' },
        { id: 'v5', label: 'v5 · Final', time: 'Just now', col: '#22c55e' },
      ];
      const STOPS = [0, 0.25, 0.5, 0.75, 1.0];

      let dragging = false;
      let hoverActive = false;
      let ptrX = 0;
      let ptrY = 0;
      const scrubSpring = new FORMA.Spring(0.0, { stiffness: 250, damping: 24 });
      const hoverSpring = new FORMA.Spring(0, { stiffness: 220, damping: 24 });

      FORMA.onUpdate(({ reason }) => {
        if (reason === 'reset') {
          scrubSpring.snap(0.0);
          hoverSpring.snap(0);
        }
      });

      function setFromClientX(clientX) {
        const r = canvas.getBoundingClientRect();
        const S = Math.min(r.width / 580, r.height / 380);
        const capW = 312 * S;
        const pad = 28 * S;
        const left = r.width * 0.5 - capW * 0.5 + pad;
        const span = Math.max(40, capW - pad * 2);
        const raw = FORMA.clamp((clientX - r.left - left) / span, 0, 1);
        scrubSpring.set(FORMA.magneticSnap(raw, STOPS, 0.06, 0.78));
      }

      canvas.addEventListener('pointerdown', (e) => {
        canvas.setPointerCapture(e.pointerId);
        idle.markInput();
        dragging = true;
        setFromClientX(e.clientX);
      });
      canvas.addEventListener('pointermove', (e) => {
        const r = canvas.getBoundingClientRect();
        ptrX = e.clientX - r.left;
        ptrY = e.clientY - r.top;
        hoverActive = true;
        if (dragging) {
          setFromClientX(e.clientX);
        } else {
          const S = Math.min(r.width / 580, r.height / 380);
          if (Math.abs(ptrX - r.width * 0.5) < 170 * S && Math.abs(ptrY - r.height * 0.5) < 120 * S) {
            idle.markInput();
            setFromClientX(e.clientX);
          }
        }
      });
      canvas.addEventListener('pointerleave', () => { hoverActive = false; });
      canvas.addEventListener('pointerup', () => {
        dragging = false;
        const nearest = Math.round(scrubSpring.target * 4) / 4;
        scrubSpring.set(nearest);
      });

      function drawSnapshotArtboard(ctx, idx, left, top, w, h, S, dark) {
        const padX = 14 * S;
        const bx = left + padX;
        const by = top + 34 * S;
        const bw = w - padX * 2;
        const bh = h - 46 * S;
        const leftW = bw * 0.43;
        const gap = 10 * S;
        const rx = bx + leftW + gap;
        const rightW = bw - leftW - gap;

        // Left hero box
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(bx, by, leftW, bh, 12 * S);
        if (idx === 0) {
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.06)' : '#e9edf3';
          ctx.fill();
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.22)' : '#b6c0cf';
          ctx.setLineDash([3 * S, 3 * S]);
          ctx.lineWidth = 1.15 * S;
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.beginPath();
          ctx.moveTo(bx + 7 * S, by + 7 * S);
          ctx.lineTo(bx + leftW - 7 * S, by + bh - 7 * S);
          ctx.moveTo(bx + leftW - 7 * S, by + 7 * S);
          ctx.lineTo(bx + 7 * S, by + bh - 7 * S);
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.12)' : 'rgba(148,163,184,0.34)';
          ctx.lineWidth = 0.9 * S;
          ctx.stroke();
        } else if (idx === 1) {
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.08)' : '#eef0f4';
          ctx.fill();
          ctx.fillStyle = dark ? '#f8fafc' : '#111827';
          ctx.font = '700 ' + (23 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('Aa', bx + leftW * 0.5, by + bh * 0.44);
          ctx.fillStyle = dark ? 'rgba(248,250,252,0.5)' : '#6b7280';
          ctx.font = '500 ' + (7.8 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          ctx.fillText('SF Pro · 600', bx + leftW * 0.5, by + bh * 0.78);
        } else if (idx === 2) {
          const cg = ctx.createLinearGradient(bx, by, bx + leftW, by + bh);
          cg.addColorStop(0, '#3b82f6');
          cg.addColorStop(0.55, '#ec4899');
          cg.addColorStop(1, '#f59e0b');
          ctx.fillStyle = cg;
          ctx.fill();
          const dots = ['#fde047', '#ffffff', '#60a5fa'];
          for (let k = 0; k < 3; k++) {
            ctx.beginPath();
            ctx.arc(bx + leftW * (0.30 + k * 0.20), by + bh * 0.5, 7.5 * S, 0, Math.PI * 2);
            ctx.fillStyle = dots[k];
            ctx.fill();
          }
        } else {
          const gg = ctx.createLinearGradient(bx, by, bx + leftW, by + bh);
          if (idx === 3) {
            gg.addColorStop(0, '#60a5fa');
            gg.addColorStop(1, '#1d4ed8');
          } else {
            gg.addColorStop(0, '#0091ff');
            gg.addColorStop(0.55, '#0ea5e9');
            gg.addColorStop(1, '#22c55e');
          }
          ctx.fillStyle = gg;
          ctx.fill();
          // Inner frosted glass mini card inside blue/emerald hero
          ctx.fillStyle = 'rgba(255,255,255,0.22)';
          ctx.beginPath();
          ctx.roundRect(bx + 8 * S, by + 9 * S, leftW - 16 * S, bh - 18 * S, 7 * S);
          ctx.fill();
          ctx.strokeStyle = 'rgba(255,255,255,0.45)';
          ctx.lineWidth = 0.9 * S;
          ctx.stroke();
          // Mini white dot + 2 white lines
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(bx + 18 * S, by + 20 * S, 3.8 * S, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = 'rgba(255,255,255,0.92)';
          ctx.beginPath();
          ctx.roundRect(bx + 26 * S, by + 17.5 * S, leftW * 0.42, 4 * S, 2 * S);
          ctx.fill();
          ctx.fillStyle = 'rgba(255,255,255,0.58)';
          ctx.beginPath();
          ctx.roundRect(bx + 15 * S, by + 30 * S, leftW * 0.56, 3.2 * S, 1.6 * S);
          ctx.fill();
        }
        ctx.restore();

        // Right column: top text hierarchy card + bottom 2 mini cards
        const topH = bh * 0.46;
        const botY = by + topH + 6 * S;
        const botH = bh - topH - 6 * S;

        // Top right card
        ctx.fillStyle = dark ? 'rgba(255,255,255,0.06)' : '#f8fafc';
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.1)' : '#e2e8f0';
        ctx.lineWidth = 0.9 * S;
        ctx.beginPath();
        ctx.roundRect(rx, by, rightW, topH, 8 * S);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = idx === 0 ? '#94a3b8' : (dark ? '#f8fafc' : '#1e293b');
        ctx.beginPath();
        ctx.roundRect(rx + 8 * S, by + 7 * S, rightW * 0.56, 4.5 * S, 2.2 * S);
        ctx.fill();
        ctx.fillStyle = idx >= 3 ? '#93c5fd' : '#cbd5e1';
        ctx.beginPath();
        ctx.roundRect(rx + 8 * S, by + 15.5 * S, rightW * 0.78, 3.5 * S, 1.8 * S);
        ctx.fill();

        // Bottom-left mini chart card
        const subW = (rightW - 6 * S) * 0.5;
        ctx.fillStyle = dark ? 'rgba(255,255,255,0.06)' : '#f8fafc';
        ctx.beginPath();
        ctx.roundRect(rx, botY, subW, botH, 8 * S);
        ctx.fill();
        ctx.stroke();

        if (idx <= 1) {
          for (let b = 0; b < 5; b++) {
            ctx.fillStyle = dark ? 'rgba(255,255,255,0.34)' : '#94a3b8';
            ctx.beginPath();
            ctx.arc(rx + 8.5 * S + b * 7.2 * S, botY + botH * 0.5, 2.0 * S, 0, Math.PI * 2);
            ctx.fill();
          }
        } else {
          const barCol = idx === 2 ? '#f59e0b' : '#3b82f6';
          const barHs = [0.38, 0.72, 0.52, 0.88, 0.62];
          for (let b = 0; b < 5; b++) {
            const bhPx = (botH - 10 * S) * barHs[b];
            ctx.fillStyle = barCol;
            ctx.beginPath();
            ctx.roundRect(rx + 7 * S + b * 7.5 * S, botY + botH - 5 * S - bhPx, 4 * S, bhPx, 2 * S);
            ctx.fill();
          }
        }

        // Bottom-right mini status/swatch card
        const rx2 = rx + subW + 6 * S;
        ctx.fillStyle = idx === 4 ? (dark ? 'rgba(34,197,94,0.18)' : '#ecfdf5') : (dark ? 'rgba(255,255,255,0.06)' : '#f8fafc');
        ctx.strokeStyle = idx === 4 ? 'rgba(34,197,94,0.38)' : (dark ? 'rgba(255,255,255,0.1)' : '#e2e8f0');
        ctx.beginPath();
        ctx.roundRect(rx2, botY, subW, botH, 8 * S);
        ctx.fill();
        ctx.stroke();

        if (idx === 4) {
          ctx.fillStyle = '#16a34a';
          ctx.font = '700 ' + (8.5 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('✓ Ready', rx2 + subW * 0.5, botY + botH * 0.5 + 0.5 * S);
        } else {
          const swCols = idx <= 1
            ? ['#475569', '#94a3b8', '#cbd5e1']
            : (idx === 2 ? ['#f59e0b', '#fb7185', '#3b82f6'] : ['#3b82f6', '#60a5fa', '#93c5fd']);
          for (let d = 0; d < 3; d++) {
            ctx.fillStyle = swCols[d];
            ctx.beginPath();
            ctx.arc(rx2 + subW * (0.28 + d * 0.22), botY + botH * 0.5, 3.2 * S, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      FORMA.createLoop(({ dt, elapsed }) => {
        const { width: w, height: h, dpr } = surface.resize();
        const fw = Math.max(1, Math.round(w * dpr));
        const fh = Math.max(1, Math.round(h * dpr));
        if (fgCanvas.width !== fw || fgCanvas.height !== fh) {
          fgCanvas.width = fw;
          fgCanvas.height = fh;
        }

        const dark = FORMA.theme === 'dark';
        const refract = Number(FORMA.params.refract ?? 0.03);
        const smoothK = Number(FORMA.params.smoothK ?? 0.022);
        const S = Math.min(w / 580, h / 380);

        if (idle.idle) {
          // Choreographed evolution: v1 -> v2 -> v3 -> v4 -> v5
          const ph = elapsed % 5.4;
          if (ph < 0.85) scrubSpring.set(0.0);
          else if (ph < 1.95) scrubSpring.set(0.25);
          else if (ph < 3.05) scrubSpring.set(0.5);
          else if (ph < 4.25) scrubSpring.set(0.75);
          else scrubSpring.set(1.0);
        }

        hoverSpring.set(hoverActive ? 1 : 0);
        const hov = hoverSpring.step(dt);
        const p = FORMA.clamp(scrubSpring.step(dt), 0, 1);
        const snapIdx = FORMA.clamp(Math.round(p * 4), 0, 4);
        const curV = VERSIONS[snapIdx];

        const cx = w * 0.5;
        const cardW = 312 * S;
        const cardH = 128 * S;
        const cardY = h * 0.39;
        const capW = 312 * S;
        const capH = 30 * S;
        const capY = cardY + cardH * 0.5 + 40 * S;

        const padX = 28 * S;
        const trackLeft = cx - capW * 0.5 + padX;
        const trackSpan = capW - padX * 2;
        const playheadX = trackLeft + p * trackSpan;
        const stretchX = 1 + Math.min(0.28, Math.abs(scrubSpring.velocity) * 0.16);
        const knobW = 54 * S;
        const knobH = 36 * S;
        const railY = capY - 2 * S;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#ffffff';
          ctx.fillRect(0, 0, bw, bh);

          // Bake recessed timeline rail, colored fill & version dots underneath so crystal playhead lens refracts them with RGB dispersion!
          ctx.save();
          ctx.beginPath();
          ctx.roundRect(cx - capW * 0.5, capY - capH * 0.5, capW, capH, capH * 0.5);
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.08)' : 'rgba(130,136,150,0.13)';
          ctx.fill();

          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.14)' : 'rgba(148,163,184,0.32)';
          ctx.lineWidth = 2.2 * S;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(trackLeft, railY);
          ctx.lineTo(trackLeft + trackSpan, railY);
          ctx.stroke();

          ctx.strokeStyle = curV.col;
          ctx.beginPath();
          ctx.moveTo(trackLeft, railY);
          ctx.lineTo(playheadX, railY);
          ctx.stroke();

          for (let i = 0; i < 5; i++) {
            const sx = trackLeft + STOPS[i] * trackSpan;
            const passed = STOPS[i] <= p + 0.01;
            ctx.fillStyle = passed ? curV.col : (dark ? 'rgba(255,255,255,0.28)' : '#cbd5e1');
            ctx.beginPath();
            ctx.arc(sx, railY, 2.8 * S, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = dark ? 'rgba(248,250,252,0.45)' : '#8e8e93';
            ctx.font = '500 ' + (8.5 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(VERSIONS[i].id, sx, capY + 9.5 * S);
          }
          ctx.restore();
        });

        const refrPx = 14 + (refract - 0.03) * 260;
        const glowAmt = snapIdx <= 1 ? 0.08 : (snapIdx === 3 ? 0.56 : 0.44);
        surface.renderLayers(
          [
            {
              x: playheadX,
              y: capY,
              w: knobW,
              h: knobH,
              r: knobH * 0.5,
              sx: stretchX,
              sy: 1 / Math.sqrt(stretchX),
              refract: refrPx * 0.85,
              dispersion: 0.22,
              frost: 0.55,
              bevel: 12 * S,
              tintAlpha: dark ? 0.22 : 0.54,
              rimOutline: 0.34,
              shadowScale: 0.85,
              glowColor: curV.col,
              glowStrength: snapIdx <= 1 ? 0.08 : 0.38,
              convexMag: 0.08,
              lightX: ptrX,
              lightY: ptrY,
              lightR: 50 * S,
              lightAlpha: hov * 0.7,
            },
            {
              x: cx,
              y: cardY,
              w: cardW,
              h: cardH,
              r: 22 * S,
              refract: refrPx * 0.85,
              dispersion: 0.18,
              frost: 1.4,
              bevel: 18 * S,
              tintAlpha: dark ? 0.20 : 0.66,
              rimOutline: 0.32,
              shadowScale: 1.2,
              glowColor: curV.col,
              glowStrength: glowAmt,
              lightX: ptrX,
              lightY: ptrY,
              lightR: 78 * S,
              lightAlpha: hov * 0.55,
            },
          ],
          {
            dark,
            shadowMul: 1.2,
            shadowY: 12 * S,
            hitBoxes: [
              { x: cx - cardW * 0.5 - 16 * S, y: cardY - cardH * 0.5 - 14 * S, w: cardW + 32 * S, h: cardH + 28 * S },
              { x: cx - capW * 0.5 - 16 * S, y: capY - knobH * 0.5 - 16 * S, w: capW + 32 * S, h: knobH + 32 * S },
            ],
          }
        );

        // Foreground DPR2 crisp snapshot artboard + playhead badge
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        const cLeft = cx - cardW * 0.5;
        const cTop = cardY - cardH * 0.5;

        fgCtx.fillStyle = curV.col;
        fgCtx.beginPath();
        fgCtx.arc(cLeft + 20 * S, cTop + 19 * S, 3.2 * S, 0, Math.PI * 2);
        fgCtx.fill();

        fgCtx.fillStyle = dark ? '#f8fafc' : '#1d1d1f';
        fgCtx.font = '700 ' + (11 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        fgCtx.textAlign = 'left';
        fgCtx.textBaseline = 'middle';
        fgCtx.fillText(curV.label, cLeft + 29 * S, cTop + 19.5 * S);

        fgCtx.fillStyle = dark ? 'rgba(248,250,252,0.48)' : '#8e8e93';
        fgCtx.font = '500 ' + (10 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        fgCtx.textAlign = 'right';
        fgCtx.fillText(curV.time, cLeft + cardW - 18 * S, cTop + 19.5 * S);

        drawSnapshotArtboard(fgCtx, snapIdx, cLeft, cTop, cardW, cardH, S, dark);

        // Crisp colored dot + version id inside translucent WebGL2 playhead pill
        fgCtx.fillStyle = curV.col;
        fgCtx.beginPath();
        fgCtx.arc(playheadX, capY - 5 * S, 3.2 * S, 0, Math.PI * 2);
        fgCtx.fill();

        fgCtx.fillStyle = dark ? '#ffffff' : curV.col;
        fgCtx.font = '700 ' + (9.5 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        fgCtx.textAlign = 'center';
        fgCtx.textBaseline = 'middle';
        fgCtx.fillText(curV.id, playheadX, capY + 6.5 * S);

        fgCtx.restore();
      });
    `,
  },

  // 27. iOS 26 SwiftUI Liquid Glass Tab Bar (Pure Standalone Control with Detachable Search Orb)
  {
    slug: 'apple-glass-tab-bar',
    section: 'apple',
    group: 'apple-hardware',
    titleZh: '液态玻璃底部导航栏',
    titleEn: 'iOS 26 Liquid Glass Tab Bar',
    summaryZh: '纯粹独立的 iOS 26 SwiftUI Liquid Glass 底部导航栏控件：支持自定义 2–5 个主标签数量与三态搜索栏模式（右侧独立单列圆钮 / 内嵌胶囊 / 关闭纯标签栏）、按住左右拖拽悬浮放大透镜连续选切，以及点击搜索平滑展开全宽搜索输入栏。',
    summaryEn: 'Pure standalone iOS 26 SwiftUI Liquid Glass Tab Bar control: customizable 2-5 core tab count, 3-state Search layout (Detached trailing orb / Inline tab / Hidden pure tabs) with spring & Smooth-Min morphing, continuous drag-to-scrub magnifying lens, and expandable keyboard-ready search field.',
    tags: ['液态玻璃', '苹果风', '导航栏', 'SwiftUI', 'WebGL2'],
    isNew: true,
    dateAdded: '2026-12-17',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      {
        key: 'searchMode',
        labelZh: '搜索栏模式',
        labelEn: 'Search Layout',
        type: 'select',
        defaultValue: 'detached',
        options: [
          { value: 'detached', labelZh: '独立单列', labelEn: 'Detached Orb' },
          { value: 'inline', labelZh: '内嵌胶囊', labelEn: 'Inline Tab' },
          { value: 'hidden', labelZh: '关闭（纯标签栏）', labelEn: 'Hidden (Pure Tabs)' },
        ],
      },
      { key: 'tabCount', labelZh: '主标签数量', labelEn: 'Tab Count', type: 'range', defaultValue: 4, min: 2, max: 5, step: 1 },
      { key: 'accent', labelZh: '选中强调色', labelEn: 'Selection Tint', type: 'color', defaultValue: '#0088ff' },
      { key: 'refract', labelZh: '玻璃折射', labelEn: 'Refraction', type: 'range', defaultValue: 0.032, min: 0.012, max: 0.068, step: 0.002 },
    ],
    designNotes: {
      intentZh: '严格遵循 Apple iOS 26 HIG Tab Bars 与 SwiftUI Tab(role: .search) 规范，聚焦还原悬浮无色液态玻璃底部导航栏本体：支持搜索独立单列/合并切换、按住拖拽放大透镜选切与点击展开搜索栏。',
      intentEn: 'Focused clean-room implementation of the Apple iOS 26 HIG Liquid Glass Tab Bar and SwiftUI Tab(role: .search), featuring toggleable detached/inline search layout, continuous drag-to-scrub lens magnification, and fluid search bar expansion.',
      useCasesZh: [
        'iOS 26 移动端 App 顶层主导航 TabView',
        '支持 SwiftUI Tab(role: .search) 右侧独立搜索入口的底部导航栏',
      ],
      useCasesEn: [
        'Top-level iOS 26 mobile TabView navigation',
        'Floating bottom navigation with optional detached trailing Search orb',
      ],
      engineeringZh: [
        '单 Pass WebGL2 SDF 光学渲染 + 方向性 1px 镜面高光细线，严格遵守 Uncolored by Default 与四态无障碍规范',
        'detachSearch 开关通过阻尼弹簧与 SDF Smooth-Min 将搜索按钮在右侧独立圆钮与主胶囊内嵌第 5 栏之间丝滑分裂/融合',
        '完整分离 Hover 微预览与 Click/Drag 选中态；支持按住拖拽放大透镜选切与搜索栏展开及键盘键入',
      ],
      engineeringEn: [
        'Single-pass WebGL2 SDF optics with directional 1px specular hairlines following Uncolored by Default and 4-state accessibility',
        'detachSearch animates smoothly between a detached trailing Search orb and an inline 5-tab capsule via spring physics and SDF Smooth-Min',
        'Strictly separates hover preview from click/drag selection, with continuous scrub lens magnification and expandable keyboard-ready search field',
      ],
    },
    html: '<div id="lg-tabbar-wrap" class="lg-tb-wrap"><canvas id="lg-tabbar" class="lg-canvas"></canvas><canvas id="lg-tabbar-fg" class="lg-fg"></canvas></div>',
    css: `
      .lg-tb-wrap { position: absolute; inset: 0; width: 100%; height: 100%; overflow: hidden; }
      .lg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; }
      .lg-fg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; pointer-events: none; }
    `,
    js: `
      const canvas = document.getElementById('lg-tabbar');
      const fgCanvas = document.getElementById('lg-tabbar-fg');
      const fgCtx = fgCanvas.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(canvas, { hitPad: 6 });
      const idle = FORMA.createIdleController(canvas, 3400);

      const ALL_CORE_TABS = [
        { id: 'home', label: '主页' },
        { id: 'discover', label: '新发现' },
        { id: 'radio', label: '广播' },
        { id: 'library', label: '资料库' },
        { id: 'profile', label: '我的' },
      ];
      const SEARCH_TAB = { id: 'search', label: '搜索' };

      let activeTab = 0;
      let hoverTarget = null;
      let searchOpen = false;
      let searchText = '';
      let draggingBar = false;
      let dragTabFloat = 0;

      const indicatorSpring = new FORMA.Spring(0, { stiffness: 310, damping: 24 });
      const detachSpring = new FORMA.Spring(1, { stiffness: 250, damping: 24 });
      const inlineSlotSpring = new FORMA.Spring(0, { stiffness: 250, damping: 24 });
      const searchSpring = new FORMA.Spring(0, { stiffness: 280, damping: 25 });
      const scrubSpring = new FORMA.Spring(0, { stiffness: 360, damping: 24 });
      const countSpring = new FORMA.Spring(4, { stiffness: 250, damping: 24 });
      const tabBounces = [0, 1, 2, 3, 4, 5].map(() => new FORMA.Spring(1, { stiffness: 360, damping: 16 }));

      function getSearchMode() {
        const mode = String(FORMA.params.searchMode || 'detached');
        if (mode === 'inline' || mode === 'hidden') return mode;
        return 'detached';
      }

      function getCoreTabCount() {
        return FORMA.clamp(Math.round(Number(FORMA.params.tabCount ?? 4)), 2, 5);
      }

      function getCoreTabs() {
        return ALL_CORE_TABS.slice(0, getCoreTabCount());
      }

      function getVisibleTabCount(mode) {
        const coreCount = getCoreTabCount();
        return mode === 'inline' ? coreCount + 1 : coreCount;
      }

      function clampActiveTab() {
        const mode = getSearchMode();
        const coreCount = getCoreTabCount();
        if (mode === 'hidden' && searchOpen) {
          searchOpen = false;
          searchText = '';
          searchSpring.set(0);
        }
        const maxIdx = mode === 'inline' ? coreCount : coreCount - 1;
        if (activeTab > maxIdx) {
          activeTab = maxIdx;
          indicatorSpring.set(activeTab);
        }
      }

      FORMA.onUpdate(({ reason }) => {
        if (reason === 'reset') {
          activeTab = 0;
          searchOpen = false;
          searchText = '';
          indicatorSpring.set(0);
          searchSpring.set(0);
        }
        clampActiveTab();
      });

      function getLayout(w, h) {
        const S = Math.min(w / 490, h / 280);
        const cx = w * 0.5;
        const barY = h * 0.5;
        const barH = 62 * S;
        const det = detachSpring.value;
        const inlineExtra = inlineSlotSpring.value;
        const sOpen = searchSpring.value;
        const cVal = FORMA.clamp(countSpring.value, 2, 5);

        const gap = 12 * S * det;
        const orbD = barH;

        // Smooth spring-driven capsule width across Detached (orb), Inline (+1 slot), and Hidden (pure tabs)
        const slotIdeal = FORMA.lerp(82, 72, (cVal - 2) / 3) * S;
        const mainSlots = cVal + inlineExtra;
        const mainIdeal = mainSlots * slotIdeal + 16 * S;
        const maxStageW = w - 28 * S;

        const normalTotalW = Math.min(maxStageW, mainIdeal + (orbD + gap) * det);

        // When search expands, guarantee a comfortable minimum search width even for 2-tab bars
        const openTotalW = Math.min(maxStageW, Math.max(normalTotalW, 344 * S));
        const totalW = FORMA.lerp(normalTotalW, openTotalW, sOpen);

        const normalMainW = Math.max(barH * 1.6, normalTotalW - (orbD + gap) * det);
        const normalMainLeft = cx - normalTotalW * 0.5;
        const normalMainCx = normalMainLeft + normalMainW * 0.5;
        const normalOrbCx = normalMainLeft + normalMainW + gap + orbD * 0.5;

        // Expanded search geometry (leading collapsed back-to-tab orb + trailing expanded search bar)
        const openBackD = barH;
        const openGap = 12 * S;
        const openBackCx = cx - openTotalW * 0.5 + openBackD * 0.5;
        const openSearchW = openTotalW - openBackD - openGap;
        const openSearchCx = cx + openTotalW * 0.5 - openSearchW * 0.5;

        const mainW = FORMA.lerp(normalMainW, openBackD, sOpen);
        const mainCx = FORMA.lerp(normalMainCx, openBackCx, sOpen);
        const mainH = barH;

        const searchW = FORMA.lerp(orbD, openSearchW, sOpen);
        const searchCx = FORMA.lerp(normalOrbCx, openSearchCx, sOpen);
        const searchH = barH;

        return {
          S, cx, totalW, barH, barY, det, sOpen,
          mainW, mainCx, mainH,
          searchW, searchCx, searchH,
        };
      }

      function getTabSlotCenter(lay, idx, count) {
        const pad = 7 * lay.S;
        const innerW = lay.mainW - pad * 2;
        const slotW = innerW / count;
        return lay.mainCx - lay.mainW * 0.5 + pad + slotW * (idx + 0.5);
      }

      function hitInspect(px, py, lay) {
        const mode = getSearchMode();
        if (searchOpen || lay.sOpen > 0.55) {
          if (Math.hypot(px - lay.mainCx, py - lay.barY) <= lay.mainH * 0.56) {
            return { kind: 'back' };
          }
          const sLeft = lay.searchCx - lay.searchW * 0.5;
          const sRight = lay.searchCx + lay.searchW * 0.5;
          if (px >= sLeft && px <= sRight && Math.abs(py - lay.barY) <= lay.searchH * 0.56) {
            const closeCx = sRight - 24 * lay.S;
            if (Math.hypot(px - closeCx, py - lay.barY) <= 18 * lay.S) {
              return { kind: 'close' };
            }
            return { kind: 'searchbar' };
          }
          return null;
        }

        if (mode === 'detached' && Math.hypot(px - lay.searchCx, py - lay.barY) <= lay.searchH * 0.56) {
          return { kind: 'search' };
        }

        const mLeft = lay.mainCx - lay.mainW * 0.5;
        const mRight = lay.mainCx + lay.mainW * 0.5;
        if (px >= mLeft && px <= mRight && Math.abs(py - lay.barY) <= lay.mainH * 0.56) {
          const count = getVisibleTabCount(mode);
          const pad = 7 * lay.S;
          const rel = (px - (mLeft + pad)) / Math.max(1, lay.mainW - pad * 2);
          const idx = FORMA.clamp(Math.floor(rel * count), 0, count - 1);
          return { kind: 'tab', idx };
        }
        return null;
      }

      function computeTabFloatFromX(px, lay) {
        const count = getVisibleTabCount(getSearchMode());
        const pad = 7 * lay.S;
        const mLeft = lay.mainCx - lay.mainW * 0.5 + pad;
        const innerW = Math.max(1, lay.mainW - pad * 2);
        const slotW = innerW / count;
        return FORMA.clamp((px - mLeft) / slotW - 0.5, 0, count - 1);
      }

      canvas.addEventListener('pointermove', (e) => {
        const r = canvas.getBoundingClientRect();
        const px = e.clientX - r.left;
        const py = e.clientY - r.top;
        const lay = getLayout(r.width, r.height);

        if (draggingBar) {
          idle.markInput();
          dragTabFloat = computeTabFloatFromX(px, lay);
          indicatorSpring.set(dragTabFloat);
          return;
        }
        hoverTarget = hitInspect(px, py, lay);
      });

      canvas.addEventListener('pointerleave', () => {
        if (!draggingBar) hoverTarget = null;
      });

      canvas.addEventListener('pointerdown', (e) => {
        const r = canvas.getBoundingClientRect();
        const px = e.clientX - r.left;
        const py = e.clientY - r.top;
        const lay = getLayout(r.width, r.height);
        const hit = hitInspect(px, py, lay);
        if (!hit) return;
        idle.markInput();

        if (hit.kind === 'search') {
          searchOpen = true;
          return;
        }
        if (hit.kind === 'back' || hit.kind === 'close') {
          if (hit.kind === 'close' && searchText.length > 0) {
            searchText = '';
            return;
          }
          searchOpen = false;
          searchText = '';
          const inlineSearchIdx = getCoreTabCount();
          if (getSearchMode() === 'inline' && activeTab >= inlineSearchIdx) {
            activeTab = 0;
            indicatorSpring.set(0);
          }
          return;
        }
        if (hit.kind === 'tab') {
          draggingBar = true;
          dragTabFloat = hit.idx;
          scrubSpring.set(1);
          canvas.setPointerCapture(e.pointerId);
        }
      });

      function finishDrag() {
        if (!draggingBar) return;
        const mode = getSearchMode();
        const coreCount = getCoreTabCount();
        const count = getVisibleTabCount(mode);
        const snapped = FORMA.clamp(Math.round(dragTabFloat), 0, count - 1);
        draggingBar = false;
        scrubSpring.set(0);

        if (mode === 'inline' && snapped === coreCount) {
          activeTab = coreCount;
          indicatorSpring.set(coreCount);
          if (tabBounces[coreCount]) tabBounces[coreCount].impulse(-5.2);
          searchOpen = true;
        } else {
          activeTab = snapped;
          indicatorSpring.set(snapped);
          if (tabBounces[snapped]) tabBounces[snapped].impulse(-5.2);
        }
      }

      canvas.addEventListener('pointerup', finishDrag);
      canvas.addEventListener('pointercancel', finishDrag);

      window.addEventListener('keydown', (e) => {
        if (!searchOpen) return;
        idle.markInput();
        if (e.key === 'Escape') {
          searchOpen = false;
          searchText = '';
          const inlineSearchIdx = getCoreTabCount();
          if (getSearchMode() === 'inline' && activeTab >= inlineSearchIdx) {
            activeTab = 0;
            indicatorSpring.set(0);
          }
        } else if (e.key === 'Backspace') {
          searchText = searchText.slice(0, -1);
        } else if (e.key.length === 1 && !e.metaKey && !e.ctrlKey && !e.altKey && searchText.length < 22) {
          searchText += e.key;
        }
      });

      // Handcrafted filled SF Symbol style vector glyphs (Apple HIG Tab Bar recommendation)
      function drawTabGlyph(ctx, id, x, y, size, color, filled) {
        ctx.save();
        ctx.translate(x, y);
        ctx.fillStyle = color;
        ctx.strokeStyle = color;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        const r = size * 0.5;

        if (id === 'home') {
          ctx.beginPath();
          ctx.moveTo(0, -r * 0.94);
          ctx.lineTo(r * 0.96, -r * 0.1);
          ctx.lineTo(r * 0.74, -r * 0.1);
          ctx.lineTo(r * 0.74, r * 0.88);
          ctx.quadraticCurveTo(r * 0.74, r * 0.96, r * 0.64, r * 0.96);
          ctx.lineTo(r * 0.24, r * 0.96);
          ctx.lineTo(r * 0.24, r * 0.36);
          ctx.quadraticCurveTo(r * 0.24, r * 0.22, 0, r * 0.22);
          ctx.quadraticCurveTo(-r * 0.24, r * 0.22, -r * 0.24, r * 0.36);
          ctx.lineTo(-r * 0.24, r * 0.96);
          ctx.lineTo(-r * 0.64, r * 0.96);
          ctx.quadraticCurveTo(-r * 0.74, r * 0.96, -r * 0.74, r * 0.88);
          ctx.lineTo(-r * 0.74, -r * 0.1);
          ctx.lineTo(-r * 0.96, -r * 0.1);
          ctx.closePath();
          ctx.fill();
        } else if (id === 'discover') {
          const g = r * 0.14;
          const b = r * 0.74;
          const cr = r * 0.22;
          const coords = [
            [-g - b, -g - b],
            [g, -g - b],
            [-g - b, g],
            [g, g],
          ];
          for (let i = 0; i < 4; i++) {
            ctx.beginPath();
            ctx.roundRect(coords[i][0], coords[i][1], b, b, cr);
            ctx.fill();
          }
        } else if (id === 'radio') {
          ctx.beginPath();
          ctx.arc(0, 0, r * 0.24, 0, Math.PI * 2);
          ctx.fill();
          ctx.lineWidth = Math.max(1.4, size * 0.1);
          const radii = [r * 0.56, r * 0.92];
          for (let i = 0; i < radii.length; i++) {
            ctx.beginPath();
            ctx.arc(0, 0, radii[i], -0.78, 0.78);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(0, 0, radii[i], Math.PI - 0.78, Math.PI + 0.78);
            ctx.stroke();
          }
        } else if (id === 'library') {
          ctx.beginPath();
          ctx.roundRect(-r * 0.62, -r * 0.92, r * 1.24, r * 0.2, r * 0.1);
          ctx.fill();
          ctx.beginPath();
          ctx.roundRect(-r * 0.82, -r * 0.56, r * 1.64, r * 1.5, r * 0.28);
          if (filled) {
            ctx.fill();
            ctx.globalCompositeOperation = 'destination-out';
            ctx.beginPath();
            ctx.arc(-r * 0.16, r * 0.52, r * 0.22, 0, Math.PI * 2);
            ctx.fill();
            ctx.lineWidth = Math.max(1.5, size * 0.11);
            ctx.beginPath();
            ctx.moveTo(r * 0.04, r * 0.5);
            ctx.lineTo(r * 0.04, -r * 0.18);
            ctx.lineTo(r * 0.42, -r * 0.28);
            ctx.stroke();
            ctx.globalCompositeOperation = 'source-over';
          } else {
            ctx.lineWidth = Math.max(1.5, size * 0.1);
            ctx.stroke();
          }
        } else if (id === 'profile') {
          // Filled person.fill SF Symbol silhouette
          ctx.beginPath();
          ctx.arc(0, -r * 0.42, r * 0.42, 0, Math.PI * 2);
          ctx.fill();
          ctx.beginPath();
          ctx.moveTo(-r * 0.86, r * 0.88);
          ctx.quadraticCurveTo(-r * 0.84, r * 0.14, 0, r * 0.14);
          ctx.quadraticCurveTo(r * 0.84, r * 0.14, r * 0.86, r * 0.88);
          ctx.quadraticCurveTo(r * 0.86, r * 0.96, r * 0.74, r * 0.96);
          ctx.lineTo(-r * 0.74, r * 0.96);
          ctx.quadraticCurveTo(-r * 0.86, r * 0.96, -r * 0.86, r * 0.88);
          ctx.closePath();
          ctx.fill();
        } else if (id === 'search') {
          ctx.lineWidth = Math.max(1.8, size * 0.115);
          ctx.beginPath();
          ctx.arc(-r * 0.14, -r * 0.14, r * 0.58, 0, Math.PI * 2);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(r * 0.28, r * 0.28);
          ctx.lineTo(r * 0.84, r * 0.84);
          ctx.stroke();
        }
        ctx.restore();
      }

      function drawCleanGalleryBackdrop(ctx, w, h, S, dark, pillCx, barY, accentHex, sOpen, searchCx) {
        // Pure gallery stage matching apple-glass-dock & apple-glass-share-sheet (zero dot grid clutter)
        ctx.fillStyle = dark ? '#050507' : '#ffffff';
        ctx.fillRect(0, 0, w, h);

        // Tight, restrained localized ambient glow strictly beneath the active selection pill / search bar
        const rgbA = FORMA.hexToRgbNorm(accentHex);
        const r8 = Math.round(rgbA[0] * 255);
        const g8 = Math.round(rgbA[1] * 255);
        const b8 = Math.round(rgbA[2] * 255);

        const glowX = FORMA.lerp(pillCx, searchCx, sOpen);
        const glowR = FORMA.lerp(76, 118, sOpen) * S;
        const glow = ctx.createRadialGradient(glowX, barY + 8 * S, 4 * S, glowX, barY + 8 * S, glowR);
        glow.addColorStop(0, 'rgba(' + r8 + ',' + g8 + ',' + b8 + ',' + (dark ? 0.22 : 0.12) + ')');
        glow.addColorStop(0.6, 'rgba(' + r8 + ',' + g8 + ',' + b8 + ',' + (dark ? 0.06 : 0.03) + ')');
        glow.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, w, h);
      }

      FORMA.createLoop(({ dt, elapsed }) => {
        const { width: w, height: h, dpr } = surface.resize();
        if (fgCanvas.width !== Math.round(w * dpr) || fgCanvas.height !== Math.round(h * dpr)) {
          fgCanvas.width = Math.round(w * dpr);
          fgCanvas.height = Math.round(h * dpr);
        }

        const safeElapsed = Math.max(0, elapsed || 0);
        const dark = FORMA.theme === 'dark';
        const mode = getSearchMode();
        const sysHC = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-contrast: more)').matches;
        const sysRT = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-transparency: reduce)').matches;
        const defaultBlue = sysHC ? (dark ? '#5cb8ff' : '#1e6ef4') : (dark ? '#0091ff' : '#0088ff');
        const rawAccent = String(FORMA.params.accent || defaultBlue).toLowerCase();
        const accent = (dark && rawAccent === '#0088ff') ? (sysHC ? '#5cb8ff' : '#0091ff') : rawAccent;
        const refract = Number(FORMA.params.refract ?? 0.032);

        const coreCount = getCoreTabCount();
        const coreTabs = getCoreTabs();
        clampActiveTab();

        // Gentle autonomous tab selection demo while idle (adapts to current custom tabCount)
        if (idle.idle && !searchOpen && !draggingBar) {
          const cycleIdx = FORMA.clamp(Math.floor((safeElapsed * 0.42) % coreCount), 0, coreCount - 1);
          if (cycleIdx !== activeTab) {
            activeTab = cycleIdx;
            indicatorSpring.set(activeTab);
            if (tabBounces[activeTab]) tabBounces[activeTab].impulse(-3.6);
          }
        }

        detachSpring.set(mode === 'detached' ? 1 : 0);
        inlineSlotSpring.set(mode === 'inline' ? 1 : 0);
        searchSpring.set(searchOpen && mode !== 'hidden' ? 1 : 0);
        countSpring.set(coreCount);

        const indVal = indicatorSpring.step(dt);
        detachSpring.step(dt);
        inlineSlotSpring.step(dt);
        searchSpring.step(dt);
        countSpring.step(dt);
        const scrubVal = scrubSpring.step(dt);
        for (let i = 0; i < tabBounces.length; i++) tabBounces[i].step(dt);

        const lay = getLayout(w, h);
        const S = lay.S;
        const visCountForGlow = getVisibleTabCount(mode);
        const glowSlotW = (lay.mainW - 14 * S) / Math.max(1, visCountForGlow);
        const activePillCx = lay.mainCx - lay.mainW * 0.5 + 7 * S + glowSlotW * (FORMA.clamp(indVal, 0, visCountForGlow - 1) + 0.5);

        // 1) Bake minimal pure gallery stage behind the Liquid Glass Tab Bar
        surface.bakeBackground((ctx, bw, bh) => {
          drawCleanGalleryBackdrop(ctx, bw, bh, S, dark, activePillCx, lay.barY, accent, lay.sOpen, lay.searchCx);
        });

        // 2) Assemble SDF primitives (Main Tab Bar + Detached Trailing Search Orb)
        const lenses = [];
        const hitBoxes = [];

        lenses.push({
          x: lay.mainCx,
          y: lay.barY,
          w: lay.mainW,
          h: lay.mainH,
          r: lay.mainH * 0.5,
          circle: lay.sOpen > 0.92,
        });
        hitBoxes.push({
          x: lay.mainCx - lay.mainW * 0.5,
          y: lay.barY - lay.mainH * 0.5,
          w: lay.mainW,
          h: lay.mainH,
        });

        if (lay.det > 0.02 || lay.sOpen > 0.02) {
          const orbScale = Math.max(lay.det, lay.sOpen);
          const sw = Math.max(lay.searchH * 0.6, lay.searchW * (0.4 + 0.6 * orbScale));
          const sh = lay.searchH * (0.6 + 0.4 * orbScale);
          lenses.push({
            x: lay.searchCx,
            y: lay.barY,
            w: sw,
            h: sh,
            r: sh * 0.5,
            circle: lay.sOpen < 0.04,
          });
          hitBoxes.push({
            x: lay.searchCx - sw * 0.5,
            y: lay.barY - sh * 0.5,
            w: sw,
            h: sh,
          });
        }

        // Smooth-Min creates authentic liquid bridge when detaching/fusing the Search Orb
        const transitionK = Math.sin(Math.min(1, lay.det) * Math.PI) * 0.032 + Math.sin(Math.min(1, lay.sOpen) * Math.PI) * 0.022;
        surface.render(lenses, {
          time: safeElapsed,
          dark,
          variant: 'regular',
          refract: refract + scrubVal * 0.014,
          dispersion: 0.0044,
          smoothK: 0.006 + transitionK,
          bevelWidth: 0.012,
          blurRadius: 2.8,
          tintAlpha: dark ? 0.14 : 0.22,
          rimStrength: 0.05,
          accent,
          glowColor: accent,
          glowStrength: 0.0,
          hitBoxes,
        });

        // 3) Render Smoked Dark / Pure Light Glass Coat + Directional 0.9px Specular Hairline + 2x DPR Icons
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        function drawGlassCoat(ctx, x, y, gw, gh, gr) {
          ctx.save();
          ctx.beginPath();
          ctx.roundRect(x, y, gw, gh, gr);

          ctx.shadowColor = dark ? 'rgba(0, 0, 0, 0.52)' : 'rgba(15, 23, 42, 0.10)';
          ctx.shadowBlur = (dark ? 22 : 20) * S;
          ctx.shadowOffsetY = (dark ? 8 : 6) * S;

          if (sysRT) {
            ctx.fillStyle = dark ? '#1c1c1e' : '#ffffff';
          } else if (dark) {
            const bg = ctx.createLinearGradient(x, y, x, y + gh);
            bg.addColorStop(0, 'rgba(34, 34, 40, 0.72)');
            bg.addColorStop(1, 'rgba(18, 18, 22, 0.80)');
            ctx.fillStyle = bg;
          } else {
            const bg = ctx.createLinearGradient(x, y, x, y + gh);
            bg.addColorStop(0, 'rgba(255, 255, 255, 0.84)');
            bg.addColorStop(1, 'rgba(248, 248, 252, 0.74)');
            ctx.fillStyle = bg;
          }
          ctx.fill();
          ctx.shadowColor = 'transparent';

          if (!dark && !sysHC) {
            ctx.strokeStyle = 'rgba(0, 0, 0, 0.075)';
            ctx.lineWidth = 0.9 * S;
            ctx.stroke();
          }

          // Diagonal directional specular hairline
          ctx.beginPath();
          ctx.roundRect(x + 0.45 * S, y + 0.45 * S, gw - 0.9 * S, gh - 0.9 * S, Math.max(2, gr - 0.45 * S));
          const rim = ctx.createLinearGradient(x, y, x + gw, y + gh);
          if (sysHC) {
            rim.addColorStop(0, dark ? 'rgba(255,255,255,0.68)' : 'rgba(0,0,0,0.48)');
            rim.addColorStop(1, dark ? 'rgba(255,255,255,0.48)' : 'rgba(0,0,0,0.36)');
          } else if (dark) {
            rim.addColorStop(0.0, 'rgba(255,255,255,0.38)');
            rim.addColorStop(0.28, 'rgba(255,255,255,0.12)');
            rim.addColorStop(0.72, 'rgba(255,255,255,0.09)');
            rim.addColorStop(1.0, 'rgba(255,255,255,0.28)');
          } else {
            rim.addColorStop(0.0, 'rgba(255,255,255,0.96)');
            rim.addColorStop(0.35, 'rgba(255,255,255,0.40)');
            rim.addColorStop(0.7, 'rgba(255,255,255,0.32)');
            rim.addColorStop(1.0, 'rgba(255,255,255,0.86)');
          }
          ctx.strokeStyle = rim;
          ctx.lineWidth = (sysHC ? 1.4 : 0.9) * S;
          ctx.stroke();
          ctx.restore();
        }

        // --- Main Tab Bar Glass Coat ---
        const mLeft = lay.mainCx - lay.mainW * 0.5;
        const mTop = lay.barY - lay.mainH * 0.5;
        drawGlassCoat(fgCtx, mLeft + 0.5 * S, mTop + 0.5 * S, lay.mainW - 1 * S, lay.mainH - 1 * S, lay.mainH * 0.5);

        // --- Selection Liquid Glass Lens Pill inside Main Tab Bar ---
        const tabUiAlpha = FORMA.clamp(1 - lay.sOpen * 2.1, 0, 1);
        if (tabUiAlpha > 0.02) {
          const visibleTabs = mode === 'inline' ? [...coreTabs, SEARCH_TAB] : coreTabs;
          const count = visibleTabs.length;
          const pad = 7 * S;
          const innerW = lay.mainW - pad * 2;
          const slotW = innerW / count;
          const clampedInd = FORMA.clamp(indVal, 0, count - 1);
          const pillCx = mLeft + pad + slotW * (clampedInd + 0.5);
          const stretchX = 1 + Math.min(0.20, Math.abs(indicatorSpring.velocity) * 0.016) + scrubVal * 0.10;
          const basePillH = lay.mainH - 10 * S;
          const basePillW = Math.min(slotW + 2 * S, Math.max(basePillH * 1.38, Math.min(slotW, 78 * S)));
          const pillW = Math.min(lay.mainW - 10 * S, basePillW * stretchX);
          const pillH = basePillH + scrubVal * 12 * S;

          fgCtx.save();
          fgCtx.globalAlpha = tabUiAlpha;

          fgCtx.beginPath();
          fgCtx.roundRect(pillCx - pillW * 0.5, lay.barY - pillH * 0.5, pillW, pillH, pillH * 0.5);
          const pg = fgCtx.createLinearGradient(pillCx, lay.barY - pillH * 0.5, pillCx, lay.barY + pillH * 0.5);
          if (dark) {
            pg.addColorStop(0, scrubVal > 0.1 ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.14)');
            pg.addColorStop(1, scrubVal > 0.1 ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.06)');
          } else {
            pg.addColorStop(0, scrubVal > 0.1 ? 'rgba(255,255,255,0.92)' : 'rgba(0,0,0,0.06)');
            pg.addColorStop(1, scrubVal > 0.1 ? 'rgba(255,255,255,0.72)' : 'rgba(0,0,0,0.04)');
          }
          if (scrubVal > 0.08) {
            fgCtx.shadowColor = dark ? 'rgba(0,0,0,0.48)' : 'rgba(0,0,0,0.14)';
            fgCtx.shadowBlur = 14 * S * scrubVal;
            fgCtx.shadowOffsetY = 4 * S * scrubVal;
          }
          fgCtx.fillStyle = pg;
          fgCtx.fill();
          fgCtx.shadowColor = 'transparent';

          const pRim = fgCtx.createLinearGradient(pillCx - pillW * 0.5, lay.barY - pillH * 0.5, pillCx + pillW * 0.5, lay.barY + pillH * 0.5);
          if (dark) {
            pRim.addColorStop(0, 'rgba(255,255,255,' + (0.20 + scrubVal * 0.34).toFixed(2) + ')');
            pRim.addColorStop(0.5, 'rgba(255,255,255,0.04)');
            pRim.addColorStop(1, 'rgba(255,255,255,' + (0.12 + scrubVal * 0.22).toFixed(2) + ')');
          } else {
            pRim.addColorStop(0, 'rgba(255,255,255,' + (0.55 + scrubVal * 0.40).toFixed(2) + ')');
            pRim.addColorStop(1, 'rgba(0,0,0,' + (0.05 + scrubVal * 0.03).toFixed(2) + ')');
          }
          fgCtx.strokeStyle = pRim;
          fgCtx.lineWidth = (0.75 + scrubVal * 0.35) * S;
          fgCtx.stroke();

          // Tab Icons + Labels (Uncolored by Default: monochrome inactive, official iOS 26 Blue active)
          for (let i = 0; i < count; i++) {
            const tab = visibleTabs[i];
            const tx = getTabSlotCenter(lay, i, count);
            const distToPill = Math.abs(clampedInd - i);
            const isSelected = distToPill < 0.45;
            const isHovered = !draggingBar && hoverTarget && hoverTarget.kind === 'tab' && hoverTarget.idx === i;

            const col = isSelected
              ? accent
              : (dark
                ? (isHovered ? '#ffffff' : 'rgba(245,245,247,0.88)')
                : (isHovered ? '#000000' : 'rgba(29,29,31,0.78)'));

            const iconScale = tabBounces[i].value * (1 + (isSelected && scrubVal > 0.05 ? scrubVal * 0.14 : 0));
            const iconSz = (count >= 6 ? 19.5 : 21) * S;
            const fontSz = (count >= 6 ? 9.4 : 10) * S;
            fgCtx.save();
            fgCtx.translate(tx, lay.barY - 7 * S);
            fgCtx.scale(iconScale, iconScale);
            drawTabGlyph(fgCtx, tab.id, 0, 0, iconSz, col, true);
            fgCtx.restore();

            fgCtx.fillStyle = col;
            fgCtx.font = (isSelected ? '600 ' : '500 ') + fontSz.toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", "PingFang SC", sans-serif';
            fgCtx.textAlign = 'center';
            fgCtx.textBaseline = 'middle';
            fgCtx.fillText(tab.label, tx, lay.barY + 14.5 * S);
          }

          fgCtx.restore();
        }

        // --- Collapsed Leading Back-to-Tab Orb (when Search is Expanded) ---
        if (lay.sOpen > 0.25) {
          const backAlpha = FORMA.clamp((lay.sOpen - 0.25) / 0.75, 0, 1);
          const curCore = coreTabs[FORMA.clamp(activeTab, 0, coreTabs.length - 1)];
          const backHov = hoverTarget && hoverTarget.kind === 'back';
          fgCtx.save();
          fgCtx.globalAlpha = backAlpha;
          if (backHov) {
            fgCtx.beginPath();
            fgCtx.arc(lay.mainCx, lay.barY, lay.mainH * 0.42, 0, Math.PI * 2);
            fgCtx.fillStyle = dark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.06)';
            fgCtx.fill();
          }
          drawTabGlyph(fgCtx, curCore.id, lay.mainCx, lay.barY, 22 * S, dark ? '#ffffff' : '#1d1d1f', true);
          fgCtx.restore();
        }

        // --- Detached Trailing Search Orb / Expanded Search Input Capsule ---
        if (lay.det > 0.08 || lay.sOpen > 0.08) {
          const sAlpha = FORMA.clamp(Math.max(lay.det, lay.sOpen), 0, 1);
          const sLeft = lay.searchCx - lay.searchW * 0.5;
          const sTop = lay.barY - lay.searchH * 0.5;
          const orbHover = hoverTarget && hoverTarget.kind === 'search';

          fgCtx.save();
          fgCtx.globalAlpha = sAlpha;

          drawGlassCoat(fgCtx, sLeft + 0.5 * S, sTop + 0.5 * S, lay.searchW - 1 * S, lay.searchH - 1 * S, lay.searchH * 0.5);

          if (orbHover && lay.sOpen < 0.1) {
            fgCtx.beginPath();
            fgCtx.arc(lay.searchCx, lay.barY, lay.searchH * 0.42, 0, Math.PI * 2);
            fgCtx.fillStyle = dark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.05)';
            fgCtx.fill();
          }

          const iconX = FORMA.lerp(lay.searchCx, sLeft + 24 * S, lay.sOpen);
          const iconCol = lay.sOpen > 0.35
            ? (dark ? 'rgba(255,255,255,0.72)' : 'rgba(17,17,17,0.60)')
            : (dark ? '#ffffff' : '#1d1d1f');
          drawTabGlyph(fgCtx, 'search', iconX, lay.barY, 22 * S, iconCol, false);

          if (lay.sOpen > 0.32) {
            const fieldAlpha = FORMA.clamp((lay.sOpen - 0.32) / 0.68, 0, 1);
            fgCtx.save();
            fgCtx.globalAlpha = fieldAlpha;

            fgCtx.font = '500 ' + (13.5 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", "PingFang SC", sans-serif';
            fgCtx.textAlign = 'left';
            fgCtx.textBaseline = 'middle';

            const textStartX = sLeft + 46 * S;
            let caretX = textStartX;
            if (searchText.length > 0) {
              fgCtx.fillStyle = dark ? '#ffffff' : '#111111';
              fgCtx.fillText(searchText, textStartX, lay.barY + 0.5 * S);
              caretX = textStartX + fgCtx.measureText(searchText).width + 2 * S;
            } else {
              fgCtx.fillStyle = dark ? 'rgba(255,255,255,0.52)' : 'rgba(17,17,17,0.44)';
              fgCtx.fillText('搜索', textStartX + 6 * S, lay.barY + 0.5 * S);
            }

            // Luminous iOS 26 Blue focus caret
            const blink = 0.72 + 0.28 * (0.5 + 0.5 * Math.sin(safeElapsed * 4.6));
            fgCtx.fillStyle = dark ? '#0a9dff' : accent;
            fgCtx.globalAlpha = fieldAlpha * blink;
            fgCtx.beginPath();
            fgCtx.roundRect(caretX, lay.barY - 10 * S, 2.4 * S, 20 * S, 1.2 * S);
            fgCtx.fill();

            // Trailing Close / Clear (×) circular button
            fgCtx.globalAlpha = fieldAlpha;
            const closeCx = sLeft + lay.searchW - 24 * S;
            const closeHov = hoverTarget && hoverTarget.kind === 'close';
            fgCtx.beginPath();
            fgCtx.arc(closeCx, lay.barY, 13 * S, 0, Math.PI * 2);
            fgCtx.fillStyle = dark
              ? (closeHov ? 'rgba(255,255,255,0.34)' : 'rgba(255,255,255,0.20)')
              : (closeHov ? 'rgba(0,0,0,0.20)' : 'rgba(0,0,0,0.10)');
            fgCtx.fill();

            fgCtx.strokeStyle = dark ? '#ffffff' : '#1d1d1f';
            fgCtx.lineWidth = 1.7 * S;
            fgCtx.lineCap = 'round';
            const xr = 4.5 * S;
            fgCtx.beginPath();
            fgCtx.moveTo(closeCx - xr, lay.barY - xr);
            fgCtx.lineTo(closeCx + xr, lay.barY + xr);
            fgCtx.moveTo(closeCx + xr, lay.barY - xr);
            fgCtx.lineTo(closeCx - xr, lay.barY + xr);
            fgCtx.stroke();

            fgCtx.restore();
          }

          fgCtx.restore();
        }

        fgCtx.restore();
      });
    `,
  },

  // 28. iOS 26 SwiftUI Liquid Glass Navigation Bar (Floating Back Orb + Grouped Toolbar + Prominent CTA)
  {
    slug: 'apple-glass-nav-bar',
    section: 'apple',
    group: 'apple-hardware',
    titleZh: '液态玻璃顶部导航栏',
    titleEn: 'iOS 26 Liquid Glass Navigation Bar',
    summaryZh: '遵循 iOS 26 SwiftUI NavigationStack 与 ToolbarSpacer 规范的悬浮液态玻璃顶部导航栏：左侧独立圆形返回按钮、支持居中/副标题/大标题三种排版、右侧无色分组工具胶囊（1–3 项自定义）与唯一 .glassProminent 主操作着色按钮，支持层级返回动效与悬浮菜单展开。',
    summaryEn: 'Pure standalone iOS 26 SwiftUI Liquid Glass Navigation Bar: floating leading Back orb, switchable Inline / Subtitle / Large title styles, trailing grouped uncolored Liquid Glass toolbar (1-3 customizable actions) separated via ToolbarSpacer from a single .glassProminent primary action orb, with stack transitions and floating menu.',
    tags: ['液态玻璃', '苹果风', '导航栏', 'SwiftUI', 'WebGL2'],
    isNew: true,
    dateAdded: '2026-12-17',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      {
        key: 'titleStyle',
        labelZh: '标题排版',
        labelEn: 'Title Style',
        type: 'select',
        defaultValue: 'subtitle',
        options: [
          { value: 'inline', labelZh: '居中单行', labelEn: 'Inline Title' },
          { value: 'subtitle', labelZh: '标题 + 副标题', labelEn: 'Title + Subtitle' },
          { value: 'large', labelZh: '大标题展开', labelEn: 'Large Title' },
        ],
      },
      { key: 'actionCount', labelZh: '右侧工具数量', labelEn: 'Toolbar Actions', type: 'range', defaultValue: 2, min: 1, max: 3, step: 1 },
      { key: 'showProminent', labelZh: '主操作着色按钮', labelEn: 'Prominent Action', type: 'toggle', defaultValue: true },
      { key: 'accent', labelZh: '主操作强调色', labelEn: 'Prominent Tint', type: 'color', defaultValue: '#0088ff' },
      { key: 'refract', labelZh: '玻璃折射', labelEn: 'Refraction', type: 'range', defaultValue: 0.032, min: 0.012, max: 0.068, step: 0.002 },
    ],
    designNotes: {
      intentZh: '严格参照 Apple iOS 26 Liquid Glass Navigation Bar 与 SwiftUI ToolbarItemGroup / ToolbarSpacer 规范：取消整条底栏遮挡，将返回钮与辅助操作悬浮于无色液态玻璃胶囊内，并仅对唯一主操作按钮应用 .glassProminent 强调着色。',
      intentEn: 'Follows Apple iOS 26 Liquid Glass Navigation Bar and SwiftUI ToolbarItemGroup / ToolbarSpacer guidelines: floating uncolored glass controls over a clean gallery stage with monochrome secondary icons and a single .glassProminent tinted primary action.',
      useCasesZh: [
        'iOS 26 NavigationStack 详情页与多级设置页顶部导航',
        '需要分组辅助工具（分享/收藏/更多）与唯一确认操作（✓）的编辑器顶栏',
      ],
      useCasesEn: [
        'iOS 26 NavigationStack detail and multi-level navigation headers',
        'Document or media editors pairing grouped secondary tools with a single prominent Confirm action',
      ],
      engineeringZh: [
        '单 Pass WebGL2 SDF 光学引擎配合 Smooth-Min 实现工具数量伸缩与 .glassProminent 按钮液态浮现/收起',
        '点击左侧返回钮触发多级导航栈弹簧交叉切换；点击更多（•••）在下方展开独立 Liquid Glass 悬浮菜单',
        '严格遵守 Uncolored by Default、Hover/Click 分离与精准 SDF 命中检测，完整支持浅/暗与四态无障碍',
      ],
      engineeringEn: [
        'Single-pass WebGL2 SDF with Smooth-Min smoothly animates toolbar group sizing and .glassProminent orb appearance',
        'Tapping Back transitions across a 3-level navigation stack with spring typography crossfade; tapping More expands a floating Liquid Glass popover menu',
        'Enforces Uncolored by Default, strict hover/click separation, precision SDF hit-testing, and 4-state accessibility',
      ],
    },
    html: '<div id="lg-navbar-wrap" class="lg-nb-wrap"><canvas id="lg-navbar" class="lg-canvas"></canvas><canvas id="lg-navbar-fg" class="lg-fg"></canvas></div>',
    css: `
      .lg-nb-wrap { position: absolute; inset: 0; width: 100%; height: 100%; overflow: hidden; }
      .lg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; }
      .lg-fg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; pointer-events: none; }
    `,
    js: `
      const canvas = document.getElementById('lg-navbar');
      const fgCanvas = document.getElementById('lg-navbar-fg');
      const fgCtx = fgCanvas.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(canvas, { hitPad: 6 });
      const idle = FORMA.createIdleController(canvas, 3600);

      const STACK = [
        { title: '顶部导航栏', sub: 'Liquid Glass · iOS 26', back: '组件库' },
        { title: 'Liquid Glass', sub: '光学材质与交互规范', back: '设计指南' },
        { title: '设计系统', sub: 'Apple HIG · 2026', back: '主页' },
      ];

      const ALL_ACTIONS = [
        { id: 'share', label: '分享' },
        { id: 'bookmark', label: '收藏' },
        { id: 'more', label: '更多' },
      ];

      const MENU_ITEMS = [
        { id: 'grid', label: '画廊网格视图' },
        { id: 'spec', label: '显示间距标尺' },
        { id: 'export', label: '导出 SwiftUI 模板' },
      ];

      let stackIdx = 0;
      let bookmarked = false;
      let menuOpen = false;
      let selectedMenuIdx = 0;
      let doneFlash = 0;
      let shareFlash = 0;
      let hoverTarget = null;
      let pressedTarget = null;

      const titleSlide = new FORMA.Spring(0, { stiffness: 290, damping: 24 });
      const largeSpring = new FORMA.Spring(0, { stiffness: 260, damping: 25 });
      const subSpring = new FORMA.Spring(1, { stiffness: 260, damping: 25 });
      const actionCountSpring = new FORMA.Spring(2, { stiffness: 260, damping: 24 });
      const promSpring = new FORMA.Spring(1, { stiffness: 260, damping: 24 });
      const menuSpring = new FORMA.Spring(0, { stiffness: 300, damping: 24 });
      const backScale = new FORMA.Spring(1, { stiffness: 380, damping: 18 });
      const promScale = new FORMA.Spring(1, { stiffness: 380, damping: 18 });
      const actScales = [0, 1, 2].map(() => new FORMA.Spring(1, { stiffness: 380, damping: 18 }));

      function getTitleStyle() {
        const s = String(FORMA.params.titleStyle || 'subtitle');
        if (s === 'inline' || s === 'large') return s;
        return 'subtitle';
      }
      function getActionCount() {
        return FORMA.clamp(Math.round(Number(FORMA.params.actionCount ?? 2)), 1, 3);
      }
      function getShowProminent() {
        return FORMA.params.showProminent !== false;
      }

      // Always keep 'more' available as the trailing item in the secondary group
      function getVisibleActions() {
        const c = getActionCount();
        if (c === 1) return [ALL_ACTIONS[2]]; // [more]
        if (c === 2) return [ALL_ACTIONS[0], ALL_ACTIONS[2]]; // [share, more]
        return ALL_ACTIONS; // [share, bookmark, more]
      }

      FORMA.onUpdate(({ reason }) => {
        // Close popover menu cleanly on parameter/theme/reset updates
        menuOpen = false;
        if (reason === 'reset') {
          stackIdx = 0;
          bookmarked = false;
          selectedMenuIdx = 0;
          doneFlash = 0;
          shareFlash = 0;
          titleSlide.snap(0);
          menuSpring.set(0);
        }
      });

      function getLayout(w, h) {
        const S = Math.min(w / 460, h / 280);
        const cx = w * 0.5;
        const barW = Math.min(w - 36 * S, 404 * S);
        const left = cx - barW * 0.5;
        const right = cx + barW * 0.5;
        const largeV = largeSpring.value;
        const menuV = menuSpring.value;

        // Keep entire composition visually centered whether inline, large-title, or menu-expanded
        const barY = h * 0.5 - largeV * 22 * S - menuV * 24 * S;
        const btnH = 44 * S;

        // Leading floating Back orb
        const backR = btnH * 0.5;
        const backCx = left + backR;

        // Trailing Prominent CTA orb (.glassProminent) separated by ToolbarSpacer
        const promV = promSpring.value;
        const promD = btnH;
        const spacerGap = 10 * S * promV;
        const promCx = right - promD * 0.5;

        // Trailing grouped secondary Liquid Glass toolbar capsule (1-3 icons)
        const actVal = FORMA.clamp(actionCountSpring.value, 1, 3);
        const slotW = 36 * S;
        const groupW = actVal <= 1.02 ? btnH : Math.max(btnH, actVal * slotW + 14 * S);
        const groupRight = right - (promD + spacerGap) * promV;
        const groupCx = groupRight - groupW * 0.5;

        // Floating Liquid Glass popover menu anchored below the trailing toolbar group
        const menuW = 166 * S;
        const menuH = 114 * S;
        const menuX = Math.min(right - menuW, Math.max(left, groupRight - menuW));
        const menuY = barY + btnH * 0.5 + 12 * S;

        return {
          S, cx, barW, left, right, barY, btnH,
          backCx, backR,
          promV, promD, promCx,
          groupW, groupCx, groupRight,
          largeV, menuV, menuW, menuH, menuX, menuY,
        };
      }

      function hitInspect(px, py, lay) {
        // 1) Expanded Popover Menu
        if (menuOpen && lay.menuV > 0.4) {
          if (px >= lay.menuX && px <= lay.menuX + lay.menuW && py >= lay.menuY && py <= lay.menuY + lay.menuH) {
            const relY = (py - (lay.menuY + 6 * lay.S)) / (lay.menuH - 12 * lay.S);
            const idx = FORMA.clamp(Math.floor(relY * MENU_ITEMS.length), 0, MENU_ITEMS.length - 1);
            return { kind: 'menu-item', idx };
          }
        }

        // 2) Leading Back Orb
        if (Math.hypot(px - lay.backCx, py - lay.barY) <= lay.backR + 4 * lay.S) {
          return { kind: 'back' };
        }

        // 3) Trailing Prominent Primary Action Orb
        if (getShowProminent() && lay.promV > 0.4 && Math.hypot(px - lay.promCx, py - lay.barY) <= lay.promD * 0.5 + 4 * lay.S) {
          return { kind: 'prominent' };
        }

        // 4) Trailing Grouped Secondary Toolbar Capsule
        const gLeft = lay.groupCx - lay.groupW * 0.5;
        const gRight = lay.groupCx + lay.groupW * 0.5;
        if (px >= gLeft && px <= gRight && Math.abs(py - lay.barY) <= lay.btnH * 0.5 + 4 * lay.S) {
          const actions = getVisibleActions();
          const pad = actions.length === 1 ? 0 : 7 * lay.S;
          const rel = (px - (gLeft + pad)) / Math.max(1, lay.groupW - pad * 2);
          const idx = FORMA.clamp(Math.floor(rel * actions.length), 0, actions.length - 1);
          return { kind: 'action', idx, id: actions[idx].id };
        }

        // 5) Center Title (tappable to drill forward in stack)
        const titleLeft = lay.backCx + lay.backR + 12 * lay.S;
        const titleRight = gLeft - 12 * lay.S;
        if (titleRight > titleLeft + 40 * lay.S && px >= titleLeft && px <= titleRight && Math.abs(py - lay.barY) <= 22 * lay.S) {
          return { kind: 'title' };
        }

        return null;
      }

      canvas.addEventListener('pointermove', (e) => {
        const r = canvas.getBoundingClientRect();
        const lay = getLayout(r.width, r.height);
        hoverTarget = hitInspect(e.clientX - r.left, e.clientY - r.top, lay);
      });

      canvas.addEventListener('pointerleave', () => {
        hoverTarget = null;
        pressedTarget = null;
      });

      canvas.addEventListener('pointerdown', (e) => {
        const r = canvas.getBoundingClientRect();
        const lay = getLayout(r.width, r.height);
        const hit = hitInspect(e.clientX - r.left, e.clientY - r.top, lay);
        idle.markInput();

        if (!hit) {
          if (menuOpen) menuOpen = false;
          return;
        }
        pressedTarget = hit;

        if (hit.kind === 'back') {
          backScale.set(0.92);
          menuOpen = false;
          stackIdx = (stackIdx + 1) % STACK.length;
          titleSlide.snap(-26);
          titleSlide.set(0);
          return;
        }
        if (hit.kind === 'title') {
          menuOpen = false;
          stackIdx = (stackIdx + STACK.length - 1) % STACK.length;
          titleSlide.snap(26);
          titleSlide.set(0);
          return;
        }
        if (hit.kind === 'prominent') {
          promScale.set(0.92);
          doneFlash = 1.0;
          menuOpen = false;
          return;
        }
        if (hit.kind === 'action') {
          if (actScales[hit.idx]) actScales[hit.idx].set(0.88);
          if (hit.id === 'more') {
            menuOpen = !menuOpen;
          } else if (hit.id === 'bookmark') {
            bookmarked = !bookmarked;
            menuOpen = false;
          } else if (hit.id === 'share') {
            shareFlash = 1.0;
            menuOpen = false;
          }
          return;
        }
        if (hit.kind === 'menu-item') {
          selectedMenuIdx = hit.idx;
          menuOpen = false;
        }
      });

      window.addEventListener('pointerdown', (e) => {
        if (!menuOpen) return;
        const r = canvas.getBoundingClientRect();
        const lay = getLayout(r.width, r.height);
        const hit = hitInspect(e.clientX - r.left, e.clientY - r.top, lay);
        if (!hit || (hit.kind !== 'menu-item' && !(hit.kind === 'action' && hit.id === 'more'))) {
          menuOpen = false;
        }
      }, true);

      function releasePress() {
        pressedTarget = null;
        backScale.set(1);
        promScale.set(1);
        for (let i = 0; i < actScales.length; i++) actScales[i].set(1);
      }
      canvas.addEventListener('pointerup', releasePress);
      canvas.addEventListener('pointercancel', releasePress);

      // Crisp SF Symbol style vector icons
      function drawNavIcon(ctx, id, x, y, size, color, activeFlag) {
        ctx.save();
        ctx.translate(x, y);
        ctx.strokeStyle = color;
        ctx.fillStyle = color;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        const r = size * 0.5;

        if (id === 'back') {
          ctx.lineWidth = Math.max(1.9, size * 0.125);
          ctx.beginPath();
          ctx.moveTo(r * 0.24, -r * 0.66);
          ctx.lineTo(-r * 0.40, 0);
          ctx.lineTo(r * 0.24, r * 0.66);
          ctx.stroke();
        } else if (id === 'share') {
          ctx.lineWidth = Math.max(1.6, size * 0.105);
          // Box open at top
          ctx.beginPath();
          ctx.moveTo(-r * 0.36, -r * 0.14);
          ctx.lineTo(-r * 0.62, -r * 0.14);
          ctx.quadraticCurveTo(-r * 0.72, -r * 0.14, -r * 0.72, -r * 0.02);
          ctx.lineTo(-r * 0.72, r * 0.72);
          ctx.quadraticCurveTo(-r * 0.72, r * 0.84, -r * 0.60, r * 0.84);
          ctx.lineTo(r * 0.60, r * 0.84);
          ctx.quadraticCurveTo(r * 0.72, r * 0.84, r * 0.72, r * 0.72);
          ctx.lineTo(r * 0.72, -r * 0.02);
          ctx.quadraticCurveTo(r * 0.72, -r * 0.14, r * 0.62, -r * 0.14);
          ctx.lineTo(r * 0.36, -r * 0.14);
          ctx.stroke();
          // Upward arrow
          ctx.beginPath();
          ctx.moveTo(0, r * 0.36);
          ctx.lineTo(0, -r * 0.78);
          ctx.moveTo(-r * 0.32, -r * 0.46);
          ctx.lineTo(0, -r * 0.80);
          ctx.lineTo(r * 0.32, -r * 0.46);
          ctx.stroke();
        } else if (id === 'bookmark') {
          ctx.lineWidth = Math.max(1.6, size * 0.105);
          ctx.beginPath();
          ctx.moveTo(-r * 0.48, -r * 0.68);
          ctx.quadraticCurveTo(-r * 0.48, -r * 0.82, -r * 0.34, -r * 0.82);
          ctx.lineTo(r * 0.34, -r * 0.82);
          ctx.quadraticCurveTo(r * 0.48, -r * 0.82, r * 0.48, -r * 0.68);
          ctx.lineTo(r * 0.48, r * 0.80);
          ctx.lineTo(0, r * 0.42);
          ctx.lineTo(-r * 0.48, r * 0.80);
          ctx.closePath();
          if (activeFlag) ctx.fill();
          else ctx.stroke();
        } else if (id === 'more') {
          const dr = Math.max(1.7, size * 0.11);
          for (let k = -1; k <= 1; k++) {
            ctx.beginPath();
            ctx.arc(k * r * 0.56, 0, dr, 0, Math.PI * 2);
            ctx.fill();
          }
        } else if (id === 'check') {
          ctx.lineWidth = Math.max(2.1, size * 0.135);
          ctx.beginPath();
          ctx.moveTo(-r * 0.56, r * 0.04);
          ctx.lineTo(-r * 0.14, r * 0.46);
          ctx.lineTo(r * 0.60, -r * 0.42);
          ctx.stroke();
        }
        ctx.restore();
      }

      FORMA.createLoop(({ dt, elapsed }) => {
        const { width: w, height: h, dpr } = surface.resize();
        if (fgCanvas.width !== Math.round(w * dpr) || fgCanvas.height !== Math.round(h * dpr)) {
          fgCanvas.width = Math.round(w * dpr);
          fgCanvas.height = Math.round(h * dpr);
        }

        const safeElapsed = Math.max(0, elapsed || 0);
        const dark = FORMA.theme === 'dark';
        const style = getTitleStyle();
        const actCount = getActionCount();
        const showProm = getShowProminent();
        const sysHC = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-contrast: more)').matches;
        const sysRT = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-transparency: reduce)').matches;
        const defaultBlue = sysHC ? (dark ? '#5cb8ff' : '#1e6ef4') : (dark ? '#0091ff' : '#0088ff');
        const rawAccent = String(FORMA.params.accent || defaultBlue).toLowerCase();
        const accent = (dark && rawAccent === '#0088ff') ? (sysHC ? '#5cb8ff' : '#0091ff') : rawAccent;
        const refract = Number(FORMA.params.refract ?? 0.032);

        // Subtle autonomous demo pulse while idle (cycles navigation stack gently)
        if (idle.idle && !menuOpen) {
          const autoIdx = FORMA.clamp(Math.floor((safeElapsed * 0.28) % STACK.length), 0, STACK.length - 1);
          if (autoIdx !== stackIdx) {
            stackIdx = autoIdx;
            titleSlide.snap(-18);
            titleSlide.set(0);
          }
        }

        largeSpring.set(style === 'large' ? 1 : 0);
        subSpring.set(style === 'subtitle' ? 1 : 0);
        actionCountSpring.set(actCount);
        promSpring.set(showProm ? 1 : 0);
        menuSpring.set(menuOpen ? 1 : 0);

        const slideX = titleSlide.step(dt);
        largeSpring.step(dt);
        const subAlpha = subSpring.step(dt);
        actionCountSpring.step(dt);
        promSpring.step(dt);
        menuSpring.step(dt);
        const bSc = backScale.step(dt);
        const pSc = promScale.step(dt);
        for (let i = 0; i < actScales.length; i++) actScales[i].step(dt);

        doneFlash = Math.max(0, doneFlash - dt * 2.2);
        shareFlash = Math.max(0, shareFlash - dt * 2.2);

        const lay = getLayout(w, h);
        const S = lay.S;
        const curPage = STACK[FORMA.clamp(stackIdx, 0, STACK.length - 1)];

        // 1) Pure Apple Gallery Backdrop (matching apple-glass-dock & apple-glass-tab-bar)
        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#ffffff';
          ctx.fillRect(0, 0, bw, bh);

          // Restrained localized accent glow strictly behind the Prominent CTA orb (when enabled)
          if (lay.promV > 0.05) {
            const rgbA = FORMA.hexToRgbNorm(accent);
            const r8 = Math.round(rgbA[0] * 255);
            const g8 = Math.round(rgbA[1] * 255);
            const b8 = Math.round(rgbA[2] * 255);
            const gr = (58 + doneFlash * 28) * S;
            const g = ctx.createRadialGradient(lay.promCx, lay.barY + 6 * S, 4 * S, lay.promCx, lay.barY + 6 * S, gr);
            g.addColorStop(0, 'rgba(' + r8 + ',' + g8 + ',' + b8 + ',' + ((dark ? 0.24 : 0.14) * lay.promV) + ')');
            g.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.fillStyle = g;
            ctx.fillRect(0, 0, bw, bh);
          }
        });

        // 2) Assemble WebGL2 SDF Primitives (Leading Back Orb + Grouped Secondary Toolbar + Optional Prominent Orb + Optional Menu)
        const lenses = [];
        const hitBoxes = [];

        // Leading Back Orb
        lenses.push({
          x: lay.backCx,
          y: lay.barY,
          w: lay.btnH * bSc,
          h: lay.btnH * bSc,
          r: lay.btnH * 0.5 * bSc,
          circle: true,
        });
        hitBoxes.push({
          x: lay.backCx - lay.backR,
          y: lay.barY - lay.backR,
          w: lay.btnH,
          h: lay.btnH,
        });

        // Trailing Grouped Secondary Toolbar Capsule
        lenses.push({
          x: lay.groupCx,
          y: lay.barY,
          w: lay.groupW,
          h: lay.btnH,
          r: lay.btnH * 0.5,
          circle: lay.groupW <= lay.btnH + 2 * S,
        });
        hitBoxes.push({
          x: lay.groupCx - lay.groupW * 0.5,
          y: lay.barY - lay.btnH * 0.5,
          w: lay.groupW,
          h: lay.btnH,
        });

        // Optional Trailing Prominent Action Orb
        if (lay.promV > 0.04) {
          const pd = lay.promD * (0.45 + 0.55 * lay.promV) * pSc;
          lenses.push({
            x: lay.promCx,
            y: lay.barY,
            w: pd,
            h: pd,
            r: pd * 0.5,
            circle: true,
          });
          hitBoxes.push({
            x: lay.promCx - lay.promD * 0.5,
            y: lay.barY - lay.promD * 0.5,
            w: lay.promD,
            h: lay.promD,
          });
        }

        // Optional Floating Popover Menu
        if (lay.menuV > 0.04) {
          const mw = lay.menuW * (0.86 + 0.14 * lay.menuV);
          const mh = lay.menuH * (0.65 + 0.35 * lay.menuV);
          const mcx = lay.menuX + lay.menuW - mw * 0.5;
          const mcy = lay.menuY + mh * 0.5;
          lenses.push({
            x: mcx,
            y: mcy,
            w: mw,
            h: mh,
            r: 18 * S,
            circle: false,
          });
          hitBoxes.push({
            x: lay.menuX,
            y: lay.menuY,
            w: lay.menuW,
            h: lay.menuH,
          });
        }

        // Title hitbox for drilling forward
        const titleHitL = lay.backCx + lay.backR + 12 * S;
        const titleHitR = lay.groupCx - lay.groupW * 0.5 - 12 * S;
        if (titleHitR > titleHitL + 40 * S) {
          hitBoxes.push({
            x: titleHitL,
            y: lay.barY - 20 * S,
            w: titleHitR - titleHitL,
            h: 40 * S,
          });
        }

        const transitionK = Math.sin(Math.min(1, lay.promV) * Math.PI) * 0.028;
        surface.render(lenses, {
          time: safeElapsed,
          dark,
          variant: 'regular',
          refract,
          dispersion: 0.0042,
          smoothK: 0.005 + transitionK,
          bevelWidth: 0.012,
          blurRadius: 2.6,
          tintAlpha: dark ? 0.14 : 0.22,
          rimStrength: 0.05,
          accent,
          glowColor: accent,
          glowStrength: 0.0,
          hitBoxes,
        });

        // 3) Render 2x DPR Uncolored Glass Coats, Prominent Tinted Orb, Typography & Floating Menu
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        function drawUncoloredGlass(ctx, x, y, gw, gh, gr) {
          ctx.save();
          ctx.beginPath();
          ctx.roundRect(x, y, gw, gh, gr);

          ctx.shadowColor = dark ? 'rgba(0, 0, 0, 0.50)' : 'rgba(15, 23, 42, 0.095)';
          ctx.shadowBlur = (dark ? 20 : 18) * S;
          ctx.shadowOffsetY = (dark ? 7 : 5) * S;

          if (sysRT) {
            ctx.fillStyle = dark ? '#1c1c1e' : '#ffffff';
          } else if (dark) {
            const bg = ctx.createLinearGradient(x, y, x, y + gh);
            bg.addColorStop(0, 'rgba(34, 34, 42, 0.74)');
            bg.addColorStop(1, 'rgba(18, 18, 22, 0.82)');
            ctx.fillStyle = bg;
          } else {
            const bg = ctx.createLinearGradient(x, y, x, y + gh);
            bg.addColorStop(0, 'rgba(255, 255, 255, 0.86)');
            bg.addColorStop(1, 'rgba(248, 248, 252, 0.76)');
            ctx.fillStyle = bg;
          }
          ctx.fill();
          ctx.shadowColor = 'transparent';

          if (!dark && !sysHC) {
            ctx.strokeStyle = 'rgba(0, 0, 0, 0.075)';
            ctx.lineWidth = 0.9 * S;
            ctx.stroke();
          }

          // Directional ~1px specular hairline
          ctx.beginPath();
          ctx.roundRect(x + 0.45 * S, y + 0.45 * S, gw - 0.9 * S, gh - 0.9 * S, Math.max(2, gr - 0.45 * S));
          const rim = ctx.createLinearGradient(x, y, x + gw, y + gh);
          if (sysHC) {
            rim.addColorStop(0, dark ? 'rgba(255,255,255,0.68)' : 'rgba(0,0,0,0.48)');
            rim.addColorStop(1, dark ? 'rgba(255,255,255,0.48)' : 'rgba(0,0,0,0.36)');
          } else if (dark) {
            rim.addColorStop(0.0, 'rgba(255,255,255,0.38)');
            rim.addColorStop(0.30, 'rgba(255,255,255,0.12)');
            rim.addColorStop(0.70, 'rgba(255,255,255,0.09)');
            rim.addColorStop(1.0, 'rgba(255,255,255,0.28)');
          } else {
            rim.addColorStop(0.0, 'rgba(255,255,255,0.96)');
            rim.addColorStop(0.35, 'rgba(255,255,255,0.38)');
            rim.addColorStop(0.70, 'rgba(255,255,255,0.30)');
            rim.addColorStop(1.0, 'rgba(255,255,255,0.84)');
          }
          ctx.strokeStyle = rim;
          ctx.lineWidth = (sysHC ? 1.4 : 0.9) * S;
          ctx.stroke();
          ctx.restore();
        }

        // --- A) Leading Floating Back Orb ---
        const backHov = hoverTarget && hoverTarget.kind === 'back';
        const bd = lay.btnH * bSc;
        drawUncoloredGlass(fgCtx, lay.backCx - bd * 0.5, lay.barY - bd * 0.5, bd, bd, bd * 0.5);
        if (backHov) {
          fgCtx.beginPath();
          fgCtx.arc(lay.backCx, lay.barY, bd * 0.42, 0, Math.PI * 2);
          fgCtx.fillStyle = dark ? 'rgba(255,255,255,0.10)' : 'rgba(0,0,0,0.05)';
          fgCtx.fill();
        }
        drawNavIcon(fgCtx, 'back', lay.backCx - 1 * S, lay.barY, 19 * S * bSc, dark ? '#f5f5f7' : '#1d1d1f', false);

        // --- B) Center Inline / Subtitle Title (anchored to true 50% bar center with collision retreat) ---
        const inlineAlpha = FORMA.clamp(1 - lay.largeV * 1.4, 0, 1);
        if (inlineAlpha > 0.02) {
          const titleBoxL = lay.backCx + lay.backR + 10 * S;
          const titleBoxR = lay.groupCx - lay.groupW * 0.5 - 10 * S;
          const availW = Math.max(10, titleBoxR - titleBoxL);
          const titleHov = hoverTarget && hoverTarget.kind === 'title';

          fgCtx.save();
          fgCtx.globalAlpha = inlineAlpha * (1 - Math.min(0.65, Math.abs(slideX) / 36));
          fgCtx.beginPath();
          fgCtx.rect(titleBoxL, lay.barY - 24 * S, availW, 48 * S);
          fgCtx.clip();

          fgCtx.font = '600 ' + (14.5 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", "PingFang SC", sans-serif';
          const mainW = fgCtx.measureText(curPage.title).width;
          fgCtx.font = '500 ' + (10.5 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", "PingFang SC", sans-serif';
          const subW = subAlpha > 0.04 ? fgCtx.measureText(curPage.sub).width : 0;
          const neededHalf = Math.min(availW * 0.5, Math.max(mainW, subW) * 0.5 + 4 * S);

          // True iOS SwiftUI .inline behavior: stay at exact 50% bar center (lay.cx) unless colliding with trailing controls
          const titleCx = FORMA.clamp(lay.cx, titleBoxL + neededHalf, titleBoxR - neededHalf);

          const titleY = lay.barY - subAlpha * 6.5 * S;
          fgCtx.fillStyle = dark ? '#ffffff' : '#111111';
          fgCtx.font = '600 ' + (14.5 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", "PingFang SC", sans-serif';
          fgCtx.textAlign = 'center';
          fgCtx.textBaseline = 'middle';
          fgCtx.fillText(curPage.title, titleCx + slideX * S, titleY);

          if (subAlpha > 0.04) {
            fgCtx.globalAlpha = inlineAlpha * subAlpha * (titleHov ? 0.92 : 0.72);
            fgCtx.fillStyle = dark ? '#a1a1a6' : '#6e6e73';
            fgCtx.font = '500 ' + (10.5 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", "PingFang SC", sans-serif';
            fgCtx.fillText(curPage.sub, titleCx + slideX * S, lay.barY + 8.5 * S);
          }
          fgCtx.restore();
        }

        // --- B2) Expanded SwiftUI Large Title Row beneath the floating glass controls ---
        if (lay.largeV > 0.04) {
          fgCtx.save();
          fgCtx.globalAlpha = lay.largeV * (1 - Math.min(0.65, Math.abs(slideX) / 36));
          const largeY = lay.barY + lay.btnH * 0.5 + 32 * S;
          fgCtx.fillStyle = dark ? '#ffffff' : '#111111';
          fgCtx.font = '700 ' + (28 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", "PingFang SC", sans-serif';
          fgCtx.textAlign = 'left';
          fgCtx.textBaseline = 'middle';
          fgCtx.fillText(curPage.title, lay.left + 4 * S + slideX * S, largeY);

          fgCtx.fillStyle = dark ? '#a1a1a6' : '#6e6e73';
          fgCtx.font = '500 ' + (12 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", "PingFang SC", sans-serif';
          fgCtx.fillText(curPage.sub, lay.left + 4 * S + slideX * S, largeY + 24 * S);
          fgCtx.restore();
        }

        // --- C) Trailing Grouped Secondary Liquid Glass Toolbar Capsule (Monochrome Uncolored by Default) ---
        const gLeft = lay.groupCx - lay.groupW * 0.5;
        const gTop = lay.barY - lay.btnH * 0.5;
        drawUncoloredGlass(fgCtx, gLeft, gTop, lay.groupW, lay.btnH, lay.btnH * 0.5);

        const actions = getVisibleActions();
        const aPad = actions.length === 1 ? 0 : 7 * S;
        const aSlotW = (lay.groupW - aPad * 2) / actions.length;
        for (let i = 0; i < actions.length; i++) {
          const act = actions[i];
          const ax = gLeft + aPad + aSlotW * (i + 0.5);
          const isHov = hoverTarget && hoverTarget.kind === 'action' && hoverTarget.idx === i;
          const isMoreActive = act.id === 'more' && menuOpen;
          const sc = actScales[i] ? actScales[i].value : 1;

          if (isHov || isMoreActive || (act.id === 'share' && shareFlash > 0.05)) {
            fgCtx.beginPath();
            fgCtx.arc(ax, lay.barY, 15.5 * S, 0, Math.PI * 2);
            fgCtx.fillStyle = isMoreActive
              ? (dark ? 'rgba(255,255,255,0.16)' : 'rgba(0,0,0,0.08)')
              : (dark ? 'rgba(255,255,255,0.10)' : 'rgba(0,0,0,0.05)');
            fgCtx.fill();
          }

          const iconColor = act.id === 'bookmark' && bookmarked
            ? accent
            : (dark ? '#f5f5f7' : '#1d1d1f');
          drawNavIcon(fgCtx, act.id, ax, lay.barY, 18.5 * S * sc, iconColor, act.id === 'bookmark' && bookmarked);
        }

        // --- D) Single .glassProminent Tinted Primary Action Orb (ToolbarSpacer separated) ---
        if (lay.promV > 0.06) {
          const pd = lay.promD * (0.5 + 0.5 * lay.promV) * pSc;
          const px0 = lay.promCx - pd * 0.5;
          const py0 = lay.barY - pd * 0.5;
          const promHov = hoverTarget && hoverTarget.kind === 'prominent';

          fgCtx.save();
          fgCtx.globalAlpha = FORMA.clamp(lay.promV, 0, 1);
          fgCtx.beginPath();
          fgCtx.arc(lay.promCx, lay.barY, pd * 0.5, 0, Math.PI * 2);

          // Colored elevation shadow matching .glass-prominent token
          const rgbA = FORMA.hexToRgbNorm(accent);
          const r8 = Math.round(rgbA[0] * 255);
          const g8 = Math.round(rgbA[1] * 255);
          const b8 = Math.round(rgbA[2] * 255);
          fgCtx.shadowColor = 'rgba(' + r8 + ',' + g8 + ',' + b8 + ',' + (dark ? 0.42 : 0.30) + ')';
          fgCtx.shadowBlur = (18 + doneFlash * 10) * S;
          fgCtx.shadowOffsetY = 5 * S;

          fgCtx.fillStyle = accent;
          fgCtx.fill();
          fgCtx.shadowColor = 'transparent';

          // Subtle luminous specular sheen on top of prominent glass orb
          const sheen = fgCtx.createLinearGradient(px0, py0, px0 + pd, py0 + pd);
          sheen.addColorStop(0, promHov ? 'rgba(255,255,255,0.28)' : 'rgba(255,255,255,0.20)');
          sheen.addColorStop(0.5, 'rgba(255,255,255,0.0)');
          sheen.addColorStop(1, 'rgba(0,0,0,0.08)');
          fgCtx.fillStyle = sheen;
          fgCtx.fill();

          // Crisp 0.9px specular rim
          fgCtx.strokeStyle = 'rgba(255,255,255,0.34)';
          fgCtx.lineWidth = 0.9 * S;
          fgCtx.stroke();

          // High-contrast ink (black on bright HC dark blue, crisp white otherwise)
          const checkInk = sysHC && dark ? '#04060a' : '#ffffff';
          const checkScale = 1 + doneFlash * 0.16;
          drawNavIcon(fgCtx, 'check', lay.promCx, lay.barY, 18.5 * S * pSc * checkScale, checkInk, false);
          fgCtx.restore();
        }

        // --- E) Floating Liquid Glass Context Menu Popover (from More ••• button) ---
        if (lay.menuV > 0.06) {
          const mw = lay.menuW * (0.86 + 0.14 * lay.menuV);
          const mh = lay.menuH * (0.68 + 0.32 * lay.menuV);
          const mx = lay.menuX + lay.menuW - mw;
          const my = lay.menuY;

          fgCtx.save();
          fgCtx.globalAlpha = FORMA.clamp(lay.menuV, 0, 1);
          drawUncoloredGlass(fgCtx, mx, my, mw, mh, 18 * S);

          const rowH = (mh - 12 * S) / MENU_ITEMS.length;
          for (let i = 0; i < MENU_ITEMS.length; i++) {
            const item = MENU_ITEMS[i];
            const ry = my + 6 * S + i * rowH;
            const isSel = selectedMenuIdx === i;
            const isHov = hoverTarget && hoverTarget.kind === 'menu-item' && hoverTarget.idx === i;

            if (isHov) {
              fgCtx.beginPath();
              fgCtx.roundRect(mx + 6 * S, ry + 1 * S, mw - 12 * S, rowH - 2 * S, 11 * S);
              fgCtx.fillStyle = dark ? 'rgba(255,255,255,0.10)' : 'rgba(0,0,0,0.05)';
              fgCtx.fill();
            }

            const menuAccent = dark && (accent === '#0091ff' || accent === '#0088ff') ? '#2997ff' : accent;
            if (isSel) {
              drawNavIcon(fgCtx, 'check', mx + 18 * S, ry + rowH * 0.5, 12 * S, menuAccent, false);
            }

            fgCtx.fillStyle = isSel ? menuAccent : (dark ? '#f5f5f7' : '#1d1d1f');
            fgCtx.font = (isSel ? '600 ' : '500 ') + (11.5 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", "PingFang SC", sans-serif';
            fgCtx.textAlign = 'left';
            fgCtx.textBaseline = 'middle';
            fgCtx.fillText(item.label, mx + 30 * S, ry + rowH * 0.5 + 0.5 * S);
          }

          fgCtx.restore();
        }

        fgCtx.restore();
      });
    `,
  },
];
