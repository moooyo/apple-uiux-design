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

      let volume = 0.76;
      let dragging = false;
      let startX = 0;
      let startVol = 0.76;
      const volSpring = new FORMA.Spring(0.76, { stiffness: 260, damping: 24 });
      const overSpring = new FORMA.Spring(0, { stiffness: 240, damping: 20 });

      FORMA.onUpdate(({ reason }) => {
        if (reason === 'reset') {
          volume = 0.76;
          volSpring.snap(0.76);
          overSpring.snap(0);
        }
      });

      function updateFromClientX(clientX, isStart) {
        const rect = canvas.getBoundingClientRect();
        const S = Math.min(rect.width / 580, rect.height / 380);
        const capW = 356 * S;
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
        const raw = startVol + dx / Math.max(120, capW);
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
        if (!dragging) return;
        updateFromClientX(e.clientX, false);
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
          const cycle = elapsed % 6.2;
          if (cycle < 0.85) {
            volume = 0.76;
            overSpring.set(0);
          } else if (cycle < 1.75) {
            volume = 0.42;
            overSpring.set(0);
          } else if (cycle < 2.55) {
            volume = 0.59;
            overSpring.set(0);
          } else if (cycle < 3.55) {
            volume = 0.76;
            overSpring.set(0);
          } else if (cycle < 5.15) {
            volume = 1.0;
            const p = Math.sin(((cycle - 3.55) / 1.6) * Math.PI);
            overSpring.set(FORMA.rubberBand(p * 145, 92, elast));
          } else {
            volume = 0.76;
            overSpring.set(0);
          }
          volSpring.set(volume);
        }

        const v = FORMA.clamp(volSpring.step(dt), 0, 1);
        const ov = overSpring.step(dt);
        const overPos = Math.max(0, ov);
        const overNorm = FORMA.clamp(overPos / 34, 0, 1);

        const baseW = 356 * S;
        const baseH = 66 * S;
        const stretchW = baseW + Math.abs(ov) * 0.56 * S;
        const pinchH = baseH - Math.abs(ov) * 0.12 * S;
        const capR = pinchH * 0.5;
        const cx = w * 0.5 - overNorm * 22 * S + (ov < 0 ? ov * 0.25 * S : 0);
        const cy = h * 0.5;

        // Independent MAX metaball orb cleanly pinching off the right end during over-pull
        const bubbleR = (16 + overNorm * 14) * S;
        const bubbleX = cx + stretchW * 0.5 + (overNorm > 0.02 ? (6 + overNorm * 40) * S : -24 * S);
        const dynamicSmoothK = FORMA.lerp(0.036, 0.012, FORMA.smoothstep(0.55, 0.9, overNorm));

        const lenses = [
          { x: cx, y: cy, w: stretchW, h: pinchH, r: capR },
        ];
        if (overNorm > 0.04) {
          lenses.push({ x: bubbleX, y: cy, r: bubbleR, circle: true });
        }

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#f4f5f8';
          ctx.fillRect(0, 0, bw, bh);

          // Bake vivid liquid fill into background so WebGL2 bevel physically refracts its blue-cyan rim
          const left = cx - stretchW * 0.5;
          const top = cy - pinchH * 0.5;
          const fillW = Math.max(pinchH * 0.78, stretchW * v);
          ctx.save();
          ctx.beginPath();
          ctx.roundRect(left + 3 * S, top + 3 * S, stretchW - 6 * S, pinchH - 6 * S, capR - 3 * S);
          ctx.clip();

          const bgTrack = dark ? 'rgba(28,32,42,0.85)' : '#ffffff';
          ctx.fillStyle = bgTrack;
          ctx.fillRect(left, top, stretchW, pinchH);

          // Blue-to-cyan liquid fill with gentle wavy meniscus edge
          const lg = ctx.createLinearGradient(left, cy, left + fillW, cy);
          lg.addColorStop(0, accent);
          lg.addColorStop(0.45, '#1c96ff');
          lg.addColorStop(0.78, '#54d4f8');
          lg.addColorStop(1, '#7de3fb');
          ctx.fillStyle = lg;
          ctx.beginPath();
          ctx.moveTo(left, top);
          ctx.lineTo(left + fillW, top);
          const steps = 16;
          for (let i = 0; i <= steps; i++) {
            const ty = i / steps;
            const wave = Math.sin(ty * Math.PI * 2.5 + elapsed * 4.0) * (2.2 * S) * (1 - overNorm * 0.55);
            ctx.lineTo(left + fillW + wave, top + ty * pinchH);
          }
          ctx.lineTo(left, top + pinchH);
          ctx.closePath();
          ctx.fill();

          // Softened oblique luminous glass sheen sweeping across the blue liquid
          const sheenPos = left + (0.64 + Math.sin(elapsed * 1.1) * 0.14) * fillW;
          const sg = ctx.createLinearGradient(sheenPos - 78 * S, top, sheenPos + 72 * S, top + pinchH);
          sg.addColorStop(0, 'rgba(255,255,255,0)');
          sg.addColorStop(0.38, 'rgba(255,255,255,0.22)');
          sg.addColorStop(0.52, 'rgba(255,255,255,0.38)');
          sg.addColorStop(0.68, 'rgba(255,255,255,0.16)');
          sg.addColorStop(1, 'rgba(255,255,255,0)');
          ctx.fillStyle = sg;
          ctx.fillRect(left, top, fillW + 4 * S, pinchH);

          ctx.restore();
        });

        surface.render(lenses, {
          time: elapsed,
          dark,
          refract,
          smoothK: dynamicSmoothK,
          bevelWidth: 0.032,
          dispersion: 0.0045,
          blurRadius: 1.5,
          tintAlpha: dark ? 0.13 : 0.18,
          accent,
          glowColor: accent,
          glowStrength: 0.025 + v * 0.035,
        });

        // Foreground DPR2 crisp vector & typography pass
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        const left = cx - stretchW * 0.5;
        const right = cx + stretchW * 0.5;

        // 2 crisp concentric wave arcs radiating outside the left end of the capsule
        const waveAmp = FORMA.clamp(v * 1.15, 0.18, 1);
        for (let k = 0; k < 2; k++) {
          const pulse = Math.sin(elapsed * 3.0 - k * 0.9) * 2.0 * S;
          const arcR = (48 + k * 19) * S + pulse;
          fgCtx.save();
          fgCtx.beginPath();
          fgCtx.arc(left + capR * 0.92, cy, arcR, Math.PI * 0.65, Math.PI * 1.35);
          fgCtx.strokeStyle = dark
            ? 'rgba(0,145,255,' + ((0.34 - k * 0.13) * waveAmp).toFixed(3) + ')'
            : 'rgba(37,99,235,' + ((0.30 - k * 0.12) * waveAmp).toFixed(3) + ')';
          fgCtx.lineWidth = (1.55 - k * 0.25) * S;
          fgCtx.lineCap = 'round';
          fgCtx.stroke();
          fgCtx.restore();
        }

        // Crisp specular inner top rim over capsule
        fgCtx.save();
        fgCtx.beginPath();
        fgCtx.roundRect(left + 1.5 * S, cy - pinchH * 0.5 + 1.5 * S, stretchW - 3 * S, pinchH - 3 * S, capR - 1.5 * S);
        const rimGrad = fgCtx.createLinearGradient(cx, cy - pinchH * 0.5, cx, cy + pinchH * 0.5);
        rimGrad.addColorStop(0, dark ? 'rgba(255,255,255,0.45)' : 'rgba(255,255,255,0.95)');
        rimGrad.addColorStop(0.5, 'rgba(255,255,255,0.12)');
        rimGrad.addColorStop(1, dark ? 'rgba(255,255,255,0.18)' : 'rgba(255,255,255,0.75)');
        fgCtx.strokeStyle = rimGrad;
        fgCtx.lineWidth = 1.6 * S;
        fgCtx.stroke();
        fgCtx.restore();

        // Crisp white speaker icon on left inside fill
        const spX = left + 33 * S;
        const spCol = v > 0.12 ? '#ffffff' : (dark ? '#e2e8f0' : '#334155');
        fgCtx.save();
        fgCtx.translate(spX, cy);
        fgCtx.scale(S, S);
        fgCtx.fillStyle = spCol;
        fgCtx.strokeStyle = spCol;
        fgCtx.lineWidth = 1.9;
        fgCtx.lineCap = 'round';
        fgCtx.beginPath();
        fgCtx.moveTo(-10, -4.2);
        fgCtx.lineTo(-4.8, -4.2);
        fgCtx.lineTo(1.5, -9.2);
        fgCtx.lineTo(1.5, 9.2);
        fgCtx.lineTo(-4.8, 4.2);
        fgCtx.lineTo(-10, 4.2);
        fgCtx.closePath();
        fgCtx.fill();

        const tiers = v < 0.04 ? 0 : (v < 0.38 ? 1 : (v < 0.7 ? 2 : 3));
        for (let a = 0; a < 3; a++) {
          fgCtx.globalAlpha = a < tiers ? 0.96 : 0.22;
          fgCtx.beginPath();
          fgCtx.arc(3.2, 0, 4.4 + a * 3.8, -0.36 * Math.PI, 0.36 * Math.PI);
          fgCtx.stroke();
        }
        fgCtx.restore();

        // Crisp percentage readout at right end
        const pct = Math.round(v * 100);
        const textInsideBlue = v > 0.87;
        fgCtx.fillStyle = textInsideBlue ? '#ffffff' : (dark ? '#f8fafc' : '#1d1d1f');
        fgCtx.font = '600 ' + (15 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Mono", sans-serif';
        fgCtx.textAlign = 'right';
        fgCtx.textBaseline = 'middle';
        fgCtx.fillText(pct + '%', right - 22 * S, cy + 0.5 * S);

        // Independent white MAX glass bubble label when over-pulled
        if (overNorm > 0.18) {
          const ba = FORMA.smoothstep(0.18, 0.65, overNorm);
          fgCtx.save();
          fgCtx.globalAlpha = ba;
          fgCtx.beginPath();
          fgCtx.arc(bubbleX, cy, bubbleR - 1.5 * S, 0, Math.PI * 2);
          fgCtx.fillStyle = dark ? 'rgba(32,36,46,0.88)' : 'rgba(255,255,255,0.95)';
          fgCtx.shadowColor = dark ? 'rgba(0,0,0,0.45)' : 'rgba(15,23,42,0.12)';
          fgCtx.shadowBlur = 12 * S;
          fgCtx.shadowOffsetY = 3 * S;
          fgCtx.fill();
          fgCtx.shadowColor = 'transparent';
          fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.42)' : 'rgba(255,255,255,1)';
          fgCtx.lineWidth = 1.4 * S;
          fgCtx.stroke();

          fgCtx.fillStyle = dark ? '#ffffff' : accent;
          fgCtx.font = '700 ' + (10.5 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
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
      const spreadSpring = new FORMA.Spring(0.76, { stiffness: 210, damping: 23 });
      const lumSpring = new FORMA.Spring(0.78, { stiffness: 210, damping: 23 });

      FORMA.onUpdate(({ reason }) => {
        if (reason === 'reset') {
          spreadSpring.snap(0.76);
          lumSpring.snap(0.78);
        }
      });

      function applyPointer(e) {
        const r = canvas.getBoundingClientRect();
        const S = Math.min(r.width / 580, r.height / 380);
        const padSize = 256 * S;
        const left = r.width * 0.5 - padSize * 0.5;
        const top = r.height * 0.5 - padSize * 0.5;
        const nx = FORMA.clamp((e.clientX - r.left - left) / padSize, 0.14, 0.86);
        const ny = FORMA.clamp(1 - (e.clientY - r.top - top) / padSize, 0.18, 0.88);
        spreadSpring.set(FORMA.clamp((nx - 0.14) / 0.72, 0.12, 1));
        lumSpring.set(FORMA.clamp((ny - 0.18) / 0.7, 0.16, 1));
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
          const cycle = elapsed % 4.8;
          if (cycle < 1.1) {
            spreadSpring.set(0.78);
            lumSpring.set(0.78);
          } else if (cycle < 2.2) {
            spreadSpring.set(0.26);
            lumSpring.set(0.34);
          } else if (cycle < 3.4) {
            spreadSpring.set(0.52);
            lumSpring.set(0.59);
          } else {
            spreadSpring.set(0.78);
            lumSpring.set(0.78);
          }
        }

        const spread = FORMA.clamp(spreadSpring.step(dt), 0.12, 1);
        const lum = FORMA.clamp(lumSpring.step(dt), 0.16, 1);

        const cx = w * 0.5;
        const cy = h * 0.5;
        const padSize = 256 * S;
        const padR = 44 * S;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#ffffff';
          ctx.fillRect(0, 0, bw, bh);
        });

        surface.render(
          [
            { x: cx, y: cy, w: padSize, h: padSize, r: padR },
          ],
          {
            time: elapsed,
            dark,
            glassDark: true,
            refract,
            smoothK: 0.015,
            bevelWidth: 0.038,
            dispersion: 0.004,
            blurRadius: 2.0,
            tintAlpha: 0.22,
            accent,
            glowColor: '#d6cbb0',
            glowStrength: 0.16 + lum * 0.18,
          }
        );

        // Foreground DPR2 crisp optical cone + scales + emitter + orb
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        const left = cx - padSize * 0.5;
        const top = cy - padSize * 0.5;
        const emitterY = top + padSize * 0.79;
        const coneTopY = top + 4 * S;
        const halfBotW = 19 * S;
        const halfTopW = (34 + spread * 88) * S;

        fgCtx.save();
        fgCtx.beginPath();
        fgCtx.roundRect(left + 3 * S, top + 3 * S, padSize - 6 * S, padSize - 6 * S, padR - 3 * S);
        fgCtx.clip();

        // Luminous brushed titanium-charcoal interior gradient matching Apple frosted dark glass
        const padBg = fgCtx.createLinearGradient(cx, top, cx, top + padSize);
        padBg.addColorStop(0, 'rgba(66,68,74,0.88)');
        padBg.addColorStop(0.45, 'rgba(42,43,48,0.84)');
        padBg.addColorStop(0.85, 'rgba(34,35,40,0.88)');
        padBg.addColorStop(1, 'rgba(54,56,62,0.90)');
        fgCtx.fillStyle = padBg;
        fgCtx.fillRect(left, top, padSize, padSize);

        // Warm volumetric cone beam inside charcoal glass pad
        const rC = 255;
        const gC = Math.round(FORMA.lerp(248, 234, warmth));
        const bC = Math.round(FORMA.lerp(236, 198, warmth));

        // Soft interior ambient bounce glow from beam
        const ambGlow = fgCtx.createRadialGradient(cx, emitterY - 40 * S, 10 * S, cx, top + padSize * 0.45, padSize * 0.68);
        ambGlow.addColorStop(0, 'rgba(' + rC + ',' + gC + ',' + bC + ',' + (0.20 * lum).toFixed(3) + ')');
        ambGlow.addColorStop(1, 'rgba(' + rC + ',' + gC + ',' + bC + ',0)');
        fgCtx.fillStyle = ambGlow;
        fgCtx.fillRect(left, top, padSize, padSize);

        // Wide atmospheric outer scatter cone
        fgCtx.beginPath();
        fgCtx.moveTo(cx - halfBotW * 1.15, emitterY);
        fgCtx.lineTo(cx - halfTopW * 1.42, coneTopY);
        fgCtx.lineTo(cx + halfTopW * 1.42, coneTopY);
        fgCtx.lineTo(cx + halfBotW * 1.15, emitterY);
        fgCtx.closePath();
        const og = fgCtx.createLinearGradient(cx, emitterY, cx, coneTopY);
        og.addColorStop(0, 'rgba(' + rC + ',' + gC + ',' + bC + ',' + (0.56 * lum).toFixed(3) + ')');
        og.addColorStop(0.5, 'rgba(' + rC + ',' + gC + ',' + bC + ',' + (0.24 * lum).toFixed(3) + ')');
        og.addColorStop(1, 'rgba(' + rC + ',' + gC + ',' + bC + ',' + (0.06 * lum).toFixed(3) + ')');
        fgCtx.fillStyle = og;
        fgCtx.fill();

        // Main luminous volumetric light cone
        fgCtx.beginPath();
        fgCtx.moveTo(cx - halfBotW * 0.88, emitterY);
        fgCtx.lineTo(cx - halfTopW, coneTopY);
        fgCtx.lineTo(cx + halfTopW, coneTopY);
        fgCtx.lineTo(cx + halfBotW * 0.88, emitterY);
        fgCtx.closePath();
        const cg = fgCtx.createLinearGradient(cx, emitterY, cx, coneTopY);
        cg.addColorStop(0, 'rgba(255,253,244,' + (0.94 * lum).toFixed(3) + ')');
        cg.addColorStop(0.45, 'rgba(' + rC + ',' + gC + ',' + bC + ',' + (0.54 * lum).toFixed(3) + ')');
        cg.addColorStop(1, 'rgba(' + rC + ',' + gC + ',' + bC + ',' + (0.14 * lum).toFixed(3) + ')');
        fgCtx.fillStyle = cg;
        fgCtx.fill();

        // Concentrated inner ray core
        fgCtx.beginPath();
        fgCtx.moveTo(cx - halfBotW * 0.48, emitterY);
        fgCtx.lineTo(cx - halfTopW * 0.46, coneTopY);
        fgCtx.lineTo(cx + halfTopW * 0.46, coneTopY);
        fgCtx.lineTo(cx + halfBotW * 0.48, emitterY);
        fgCtx.closePath();
        const ig = fgCtx.createLinearGradient(cx, emitterY, cx, coneTopY);
        ig.addColorStop(0, 'rgba(255,255,255,' + (0.98 * lum).toFixed(3) + ')');
        ig.addColorStop(0.62, 'rgba(255,251,238,' + (0.36 * lum).toFixed(3) + ')');
        ig.addColorStop(1, 'rgba(255,255,255,0.04)');
        fgCtx.fillStyle = ig;
        fgCtx.fill();

        // Top spread width gauge bracket
        const bracketY = top + 20 * S;
        const brHalf = Math.min(padSize * 0.36, halfTopW * 0.76);
        fgCtx.strokeStyle = 'rgba(255,255,255,0.42)';
        fgCtx.lineWidth = 1.25 * S;
        fgCtx.beginPath();
        fgCtx.moveTo(cx - brHalf, bracketY - 3.5 * S);
        fgCtx.lineTo(cx - brHalf, bracketY + 3.5 * S);
        fgCtx.moveTo(cx - brHalf, bracketY);
        fgCtx.lineTo(cx + brHalf, bracketY);
        fgCtx.moveTo(cx + brHalf, bracketY - 3.5 * S);
        fgCtx.lineTo(cx + brHalf, bracketY + 3.5 * S);
        fgCtx.stroke();

        // Left & right crisp luminance ticks
        for (let t = 0; t < 7; t++) {
          const ty = top + 50 * S + t * 20 * S;
          const isMid = t === 3;
          const len = (isMid ? 12 : 7) * S;
          const lit = (1 - t / 6) <= lum + 0.08;
          fgCtx.strokeStyle = lit ? 'rgba(255,248,228,0.58)' : 'rgba(255,255,255,0.22)';
          fgCtx.lineWidth = 1.3 * S;
          fgCtx.beginPath();
          fgCtx.moveTo(left + 14 * S, ty);
          fgCtx.lineTo(left + 14 * S + len, ty);
          fgCtx.moveTo(left + padSize - 14 * S - len, ty);
          fgCtx.lineTo(left + padSize - 14 * S, ty);
          fgCtx.stroke();
        }

        // Recessed dark LED emitter housing + glowing white capsule
        fgCtx.fillStyle = 'rgba(12,13,16,0.72)';
        fgCtx.beginPath();
        fgCtx.roundRect(cx - 30 * S, emitterY - 5 * S, 60 * S, 13 * S, 6.5 * S);
        fgCtx.fill();
        fgCtx.strokeStyle = 'rgba(255,255,255,0.18)';
        fgCtx.lineWidth = 1 * S;
        fgCtx.stroke();

        fgCtx.save();
        fgCtx.shadowColor = 'rgba(255,246,214,' + (0.95 * lum).toFixed(2) + ')';
        fgCtx.shadowBlur = 18 * S;
        fgCtx.fillStyle = '#ffffff';
        fgCtx.beginPath();
        fgCtx.roundRect(cx - 20 * S, emitterY - 1.5 * S, 40 * S, 6 * S, 3 * S);
        fgCtx.fill();
        fgCtx.restore();

        // Luminous draggable 2D pearlescent glass orb inside the cone
        const orbX = cx + (spread - 0.5) * 108 * S;
        const orbY = FORMA.lerp(emitterY - 38 * S, top + 56 * S, lum);
        const orbR = 20 * S;

        const orbGlow = fgCtx.createRadialGradient(orbX, orbY, 3 * S, orbX, orbY, orbR * 2.4);
        orbGlow.addColorStop(0, 'rgba(255,250,232,' + (0.64 * lum).toFixed(3) + ')');
        orbGlow.addColorStop(1, 'rgba(255,250,232,0)');
        fgCtx.fillStyle = orbGlow;
        fgCtx.beginPath();
        fgCtx.arc(orbX, orbY, orbR * 2.4, 0, Math.PI * 2);
        fgCtx.fill();

        const orbFill = fgCtx.createRadialGradient(orbX - 5 * S, orbY - 6 * S, 2 * S, orbX, orbY, orbR);
        orbFill.addColorStop(0, '#ffffff');
        orbFill.addColorStop(0.58, 'rgba(255,249,228,0.96)');
        orbFill.addColorStop(1, 'rgba(226,214,186,0.78)');
        fgCtx.fillStyle = orbFill;
        fgCtx.beginPath();
        fgCtx.arc(orbX, orbY, orbR, 0, Math.PI * 2);
        fgCtx.fill();
        fgCtx.strokeStyle = 'rgba(255,255,255,0.96)';
        fgCtx.lineWidth = 1.7 * S;
        fgCtx.stroke();

        // Bottom telemetry label inside charcoal glass card
        const pct = Math.round(lum * 100);
        const modeTxt = spread < 0.36 ? 'Narrow' : (spread > 0.64 ? 'Wide' : 'Medium');
        fgCtx.fillStyle = 'rgba(248,250,252,0.9)';
        fgCtx.font = '600 ' + (13.5 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        fgCtx.textAlign = 'center';
        fgCtx.textBaseline = 'middle';
        fgCtx.fillText(pct + '%  ·  ' + modeTxt, cx, top + padSize - 23 * S);

        fgCtx.restore();

        // Crisp double glass bezel specular rim highlight
        fgCtx.beginPath();
        fgCtx.roundRect(left + 1.5 * S, top + 1.5 * S, padSize - 3 * S, padSize - 3 * S, padR - 1.5 * S);
        const outerSpec = fgCtx.createLinearGradient(cx, top, cx, top + padSize);
        outerSpec.addColorStop(0, 'rgba(255,255,255,0.52)');
        outerSpec.addColorStop(0.3, 'rgba(255,255,255,0.12)');
        outerSpec.addColorStop(1, 'rgba(255,255,255,0.24)');
        fgCtx.strokeStyle = outerSpec;
        fgCtx.lineWidth = 1.6 * S;
        fgCtx.stroke();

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
      let prevIdlePhase = -1;
      let userPct = 72;
      const snapSpring = new FORMA.Spring(1, { stiffness: 280, damping: 15 });
      const pctSpring = new FORMA.Spring(72, { stiffness: 95, damping: 18 });
      const attachSpring = new FORMA.Spring(0, { stiffness: 210, damping: 20 });

      function triggerSnap(nextPct, isAttached) {
        snapSpring.snap(0.90);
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
          shock = 0;
        }
      });

      canvas.addEventListener('pointerdown', () => {
        idle.markInput();
        if (!attached) {
          userPct = 85;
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
          if (ph < 1.65) {
            if (prevIdlePhase !== 0) {
              prevIdlePhase = 0;
              attached = false;
              attachSpring.set(0);
              pctSpring.set(FORMA.clamp(72 + baseOffset, 15, 100));
            }
          } else if (ph < 2.45) {
            if (prevIdlePhase !== 1) {
              prevIdlePhase = 1;
              triggerSnap(FORMA.clamp(72 + baseOffset, 15, 100), true);
            }
          } else if (ph < 4.8) {
            prevIdlePhase = 2;
            attached = true;
            attachSpring.set(1);
            const prog = FORMA.clamp((ph - 2.45) / 2.35, 0, 1);
            pctSpring.set(FORMA.clamp(72 + prog * 14 + baseOffset, 15, 100));
          } else {
            prevIdlePhase = 3;
            attached = true;
            attachSpring.set(1);
            pctSpring.set(FORMA.clamp(86 + baseOffset, 15, 100));
          }
        }

        const curPct = pctSpring.step(dt);
        snapSpring.set(1);
        const sc = FORMA.clamp(snapSpring.step(dt), 0.78, 1.10);
        const attachT = FORMA.clamp(attachSpring.step(dt), 0, 1);
        shock = Math.max(0, Math.min(1, shock - Math.max(0, dt) * 1.4));

        const cx = w * 0.5;
        const cy = h * 0.5;
        const outerR = 92 * S * sc;
        const ringR = 74 * S * sc;
        const innerDiscR = 60 * S * sc;
        const pulse = 0.5 + 0.5 * Math.sin(elapsed * 4.2);

        const accRgb = FORMA.hexToRgbNorm(accent);
        const mixCol = (r0, g0, b0, t) =>
          'rgb(' +
          Math.round(FORMA.lerp(r0, accRgb[0] * 255, t)) + ',' +
          Math.round(FORMA.lerp(g0, accRgb[1] * 255, t)) + ',' +
          Math.round(FORMA.lerp(b0, accRgb[2] * 255, t)) + ')';
        const ringCol = mixCol(186, 192, 202, attachT);
        const boltCol = mixCol(142, 146, 154, attachT);

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#f4f5f8';
          ctx.fillRect(0, 0, bw, bh);

          // Bake luminous emerald/silver ring into background so outer WebGL2 glass lens refracts caustics
          const startAng = -Math.PI * 0.5;
          const endAng = startAng + (Math.PI * 2 * curPct) / 100;
          ctx.save();
          ctx.beginPath();
          ctx.arc(cx, cy, ringR, startAng, endAng);
          ctx.strokeStyle = ringCol;
          ctx.lineWidth = 14 * S * sc;
          ctx.lineCap = 'round';
          ctx.stroke();
          ctx.restore();
        });

        surface.render(
          [
            { x: cx, y: cy, r: outerR, circle: true },
          ],
          {
            time: elapsed,
            dark,
            refract,
            smoothK: 0.02,
            bevelWidth: 0.036,
            dispersion: 0.0045,
            blurRadius: 2.0,
            tintAlpha: dark ? 0.16 : 0.28,
            accent,
            glowColor: accent,
            glowStrength: attachT * (0.28 + pulse * 0.08),
          }
        );

        // Foreground DPR2 crisp ring + white glass core + rolling odometer
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        // Expanding magnetic shockwave ring
        if (shock > 0.02 && attachT > 0.1) {
          fgCtx.save();
          fgCtx.beginPath();
          fgCtx.arc(cx, cy, outerR + (1 - shock) * 40 * S, 0, Math.PI * 2);
          fgCtx.strokeStyle = accent;
          fgCtx.globalAlpha = shock * 0.34 * attachT;
          fgCtx.lineWidth = 2.0 * S;
          fgCtx.stroke();
          fgCtx.restore();
        }

        // Outer glass track ring
        fgCtx.beginPath();
        fgCtx.arc(cx, cy, ringR, 0, Math.PI * 2);
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.1)' : 'rgba(220,226,235,0.75)';
        fgCtx.lineWidth = 12.5 * S * sc;
        fgCtx.stroke();

        // Charging arc (neutral silver when Detached -> vivid emerald when MagSafe attached)
        const startAng = -Math.PI * 0.5;
        const endAng = startAng + (Math.PI * 2 * curPct) / 100;
        const arcGrad = fgCtx.createLinearGradient(cx - ringR, cy - ringR, cx + ringR, cy + ringR);
        arcGrad.addColorStop(0, mixCol(202, 208, 218, attachT));
        arcGrad.addColorStop(0.55, ringCol);
        arcGrad.addColorStop(1, mixCol(168, 174, 184, attachT));

        fgCtx.save();
        fgCtx.beginPath();
        fgCtx.arc(cx, cy, ringR, startAng, endAng);
        fgCtx.strokeStyle = arcGrad;
        fgCtx.lineWidth = 12.5 * S * sc;
        fgCtx.lineCap = 'round';
        if (attachT > 0.05) {
          fgCtx.shadowColor = 'rgba(52,199,89,' + (0.42 * attachT).toFixed(3) + ')';
          fgCtx.shadowBlur = 12 * S;
        }
        fgCtx.stroke();

        // Crisp specular highlight line riding inside the arc
        fgCtx.shadowColor = 'transparent';
        fgCtx.beginPath();
        fgCtx.arc(cx, cy, ringR + 2 * S * sc, startAng, endAng);
        fgCtx.strokeStyle = 'rgba(255,255,255,' + (0.28 + attachT * 0.16).toFixed(3) + ')';
        fgCtx.lineWidth = 2.4 * S * sc;
        fgCtx.lineCap = 'round';
        fgCtx.stroke();

        // Bright white endpoint bead at arc tip when attached
        if (attachT > 0.08) {
          const tipX = cx + Math.cos(endAng) * ringR;
          const tipY = cy + Math.sin(endAng) * ringR;
          fgCtx.globalAlpha = attachT;
          fgCtx.beginPath();
          fgCtx.arc(tipX, tipY, 3.2 * S * sc, 0, Math.PI * 2);
          fgCtx.fillStyle = '#ffffff';
          fgCtx.fill();
        }
        fgCtx.restore();

        // Elevated crisp center white glass disc
        fgCtx.save();
        fgCtx.beginPath();
        fgCtx.arc(cx, cy, innerDiscR, 0, Math.PI * 2);
        const coreG = fgCtx.createLinearGradient(cx, cy - innerDiscR, cx, cy + innerDiscR);
        if (dark) {
          coreG.addColorStop(0, 'rgba(32,35,44,0.94)');
          coreG.addColorStop(1, 'rgba(18,20,26,0.96)');
        } else {
          coreG.addColorStop(0, '#ffffff');
          coreG.addColorStop(1, '#f8fafc');
        }
        fgCtx.fillStyle = coreG;
        fgCtx.shadowColor = dark ? 'rgba(0,0,0,0.5)' : 'rgba(15,23,42,0.08)';
        fgCtx.shadowBlur = 12 * S;
        fgCtx.shadowOffsetY = 3 * S;
        fgCtx.fill();
        fgCtx.shadowColor = 'transparent';
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.16)' : 'rgba(255,255,255,0.98)';
        fgCtx.lineWidth = 1.4 * S;
        fgCtx.stroke();
        fgCtx.restore();

        // Outer glass lens top white specular rim
        fgCtx.beginPath();
        fgCtx.arc(cx, cy, outerR - 1.5 * S, 0, Math.PI * 2);
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.28)' : 'rgba(255,255,255,0.94)';
        fgCtx.lineWidth = 1.6 * S;
        fgCtx.stroke();

        // Crisp lightning bolt (silver when Detached -> pulsing emerald when MagSafe)
        fgCtx.save();
        fgCtx.translate(cx, cy - 25 * S * sc);
        const bSc = (0.94 + pulse * 0.08 * attachT) * S * sc;
        fgCtx.scale(bSc, bSc);
        fgCtx.fillStyle = boltCol;
        fgCtx.beginPath();
        fgCtx.moveTo(2.0, -10.5);
        fgCtx.lineTo(-6.6, 1.4);
        fgCtx.lineTo(-0.4, 1.4);
        fgCtx.lineTo(-2.4, 10.5);
        fgCtx.lineTo(6.6, -1.4);
        fgCtx.lineTo(0.5, -1.4);
        fgCtx.closePath();
        fgCtx.fill();
        fgCtx.restore();

        // Rolling odometer battery readout
        drawRollingNumber(fgCtx, curPct, cx - 2 * S * sc, cy + 4 * S * sc, 29 * S * sc, dark ? '#f8fafc' : '#111111');

        // Crisp status caption ('Detached' -> 'MagSafe')
        fgCtx.save();
        fgCtx.font = '600 ' + (11.5 * S * sc).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        fgCtx.textAlign = 'center';
        fgCtx.textBaseline = 'middle';
        if (attachT < 0.98) {
          fgCtx.globalAlpha = 1 - attachT;
          fgCtx.fillStyle = dark ? 'rgba(255,255,255,0.5)' : '#8e8e93';
          fgCtx.fillText('Detached', cx, cy + 29 * S * sc);
        }
        if (attachT > 0.02) {
          fgCtx.globalAlpha = attachT;
          fgCtx.fillStyle = accent;
          fgCtx.fillText('MagSafe', cx, cy + 29 * S * sc);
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

      let activeIdx = 1;
      let dragging = false;
      const lensX = new FORMA.Spring(0, { stiffness: 300, damping: 24 });
      const ampSpring = new FORMA.Spring(15.0, { stiffness: 150, damping: 18 });
      let inited = false;

      FORMA.onUpdate(({ reason }) => {
        if (reason === 'reset') {
          activeIdx = 1;
          inited = false;
        }
      });

      function getLayout(w, h) {
        const S = Math.min(w / 580, h / 380);
        const cardW = 342 * S;
        const cardH = 122 * S;
        const barW = 342 * S;
        const barH = 56 * S;
        const cx = w * 0.5;
        const cardY = h * 0.37;
        const barY = cardY + cardH * 0.5 + 52 * S;
        const pad = 6 * S;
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
        if (!dragging) return;
        pickFromX(e.clientX);
      });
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
          const ph = elapsed % 5.6;
          activeIdx = ph < 1.8 ? 1 : (ph < 3.7 ? 0 : 2);
        }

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

        const stretchX = 1 + Math.min(0.24, Math.abs(lensX.velocity) * 0.00045 / Math.max(S, 0.5));
        const lw = lay.slotW - 4 * S;
        const lh = lay.barH - 10 * S;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#ffffff';
          ctx.fillRect(0, 0, bw, bh);

          // Recessed neutral frosted gray segmented track on stage background (not a white glowing card)
          ctx.save();
          ctx.beginPath();
          ctx.roundRect(lay.cx - lay.barW * 0.5, lay.barY - lay.barH * 0.5, lay.barW, lay.barH, lay.barH * 0.5);
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.08)' : 'rgba(120,124,136,0.13)';
          ctx.fill();
          ctx.restore();
        });

        surface.render(
          [
            { x: lay.cx, y: lay.cardY, w: lay.cardW, h: lay.cardH, r: 26 * S },
            { x: lensX.value, y: lay.barY, w: lw, h: lh, r: lh * 0.5, stretchX },
          ],
          {
            time: elapsed,
            dark,
            refract,
            smoothK: 0.01,
            bevelWidth: 0.028,
            dispersion: 0.0038,
            blurRadius: 2.0,
            tintAlpha: dark ? 0.16 : 0.28,
            accent: modeCol,
            glowColor: modeCol,
            glowStrength: 0.055,
          }
        );

        // Foreground DPR2 crisp typography, multi-layer waves & segmented icons
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        const cLeft = lay.cx - lay.cardW * 0.5;
        const cTop = lay.cardY - lay.cardH * 0.5;

        // Top card subtle white inner highlight
        fgCtx.beginPath();
        fgCtx.roundRect(cLeft + 1 * S, cTop + 1 * S, lay.cardW - 2 * S, lay.cardH - 2 * S, 25 * S);
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.98)';
        fgCtx.lineWidth = 1.5 * S;
        fgCtx.stroke();

        // Title top-left
        fgCtx.fillStyle = dark ? '#f8fafc' : '#1d1d1f';
        fgCtx.font = '600 ' + (14.5 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
        fgCtx.textAlign = 'left';
        fgCtx.textBaseline = 'middle';
        fgCtx.fillText(curMode.title, cLeft + 22 * S, cTop + 28 * S);

        // Mode pill badge top-right
        fgCtx.font = '600 ' + (11 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        const bwText = fgCtx.measureText(curMode.badge).width;
        const badgeW = bwText + 20 * S;
        const badgeH = 24 * S;
        const badgeX = cLeft + lay.cardW - 20 * S - badgeW;
        const badgeY = cTop + 28 * S - badgeH * 0.5;
        fgCtx.beginPath();
        fgCtx.roundRect(badgeX, badgeY, badgeW, badgeH, badgeH * 0.5);
        fgCtx.fillStyle = modeCol + (dark ? '33' : '1d');
        fgCtx.fill();
        fgCtx.fillStyle = modeCol;
        fgCtx.textAlign = 'center';
        fgCtx.fillText(curMode.badge, badgeX + badgeW * 0.5, badgeY + badgeH * 0.5 + 0.5 * S);

        // Multi-layer silky braided acoustic wave visualizer inside card
        const waveY = lay.cardY + 18 * S;
        const wLeft = cLeft + 18 * S;
        const wSpan = lay.cardW - 36 * S;

        // Baseline hairline
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.06)';
        fgCtx.lineWidth = 1 * S;
        fgCtx.beginPath();
        fgCtx.moveTo(wLeft, waveY);
        fgCtx.lineTo(wLeft + wSpan, waveY);
        fgCtx.stroke();

        // 4 interlaced harmonic ribbons with soft translucent shimmer
        const waves = [
          { freq: 2.9, speed: 3.1, phase: 0, alpha: 0.92, lw: 2.2, scale: 1.0 },
          { freq: 4.1, speed: -2.5, phase: 1.3, alpha: 0.55, lw: 1.65, scale: 0.78 },
          { freq: 2.1, speed: 2.2, phase: 2.6, alpha: 0.34, lw: 1.35, scale: 0.62 },
          { freq: 5.2, speed: 1.8, phase: 3.9, alpha: 0.22, lw: 1.1, scale: 0.45 },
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

        // Elevated sliding white crystal glass pill thumb over recessed gray track
        const drawW = lw * stretchX;
        const drawH = lh / Math.sqrt(stretchX);
        fgCtx.save();
        fgCtx.beginPath();
        fgCtx.roundRect(lensX.value - drawW * 0.5, lay.barY - drawH * 0.5, drawW, drawH, drawH * 0.5);
        const tg = fgCtx.createLinearGradient(lensX.value, lay.barY - drawH * 0.5, lensX.value, lay.barY + drawH * 0.5);
        if (dark) {
          tg.addColorStop(0, 'rgba(255,255,255,0.22)');
          tg.addColorStop(1, 'rgba(255,255,255,0.08)');
        } else {
          tg.addColorStop(0, '#ffffff');
          tg.addColorStop(1, 'rgba(248,250,252,0.92)');
        }
        fgCtx.fillStyle = tg;
        fgCtx.shadowColor = dark ? 'rgba(0,0,0,0.42)' : 'rgba(15,23,42,0.12)';
        fgCtx.shadowBlur = 14 * S;
        fgCtx.shadowOffsetY = 4 * S;
        fgCtx.fill();
        fgCtx.shadowColor = 'transparent';
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.34)' : 'rgba(255,255,255,1)';
        fgCtx.lineWidth = 1.4 * S;
        fgCtx.stroke();
        fgCtx.restore();

        // 3 crisp icons
        for (let i = 0; i < 3; i++) {
          const mx = lay.startX + i * lay.slotW;
          const isAct = i === activeIdx;
          const col = isAct ? modeCol : (dark ? 'rgba(245,245,247,0.52)' : '#6e6e73');
          drawModeGlyph(fgCtx, MODES[i].id, mx, lay.barY, S * (isAct ? 1.08 : 0.98), col);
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
      let startX = 0;
      let recording = true;
      let locked = false;
      let bursting = false;
      let recSeconds = 1.4;
      let burstCount = 0;
      let burstAccum = 0;

      const dragSpring = new FORMA.Spring(62, { stiffness: 250, damping: 22 });
      const recSpring = new FORMA.Spring(1, { stiffness: 260, damping: 22 });
      const lockSpring = new FORMA.Spring(0, { stiffness: 280, damping: 22 });
      const burstSpring = new FORMA.Spring(0, { stiffness: 260, damping: 22 });
      const pillSpring = new FORMA.Spring(1, { stiffness: 280, damping: 20 });

      FORMA.onUpdate(({ reason }) => {
        if (reason === 'reset') {
          dragging = false;
          recording = true;
          locked = false;
          bursting = false;
          recSeconds = 1.4;
          burstCount = 0;
          burstAccum = 0;
          dragSpring.snap(62);
          recSpring.snap(1);
          lockSpring.snap(0);
          burstSpring.snap(0);
          pillSpring.snap(1);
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
        if (!dragging) return;
        const r = canvas.getBoundingClientRect();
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
        if (dx > 64) {
          locked = true;
          dragging = false;
          dragSpring.set(0);
        }
      });
      canvas.addEventListener('pointerup', () => {
        if (!dragging) return;
        dragging = false;
        bursting = false;
        if (!locked) {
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

        // Idle choreographed bidirectional demo: Video Lock Bridge -> Locked -> Left-Slide Burst -> Ready
        if (idle.idle) {
          const ph = elapsed % 6.0;
          if (ph < 0.78) {
            recording = true;
            locked = false;
            bursting = false;
            dragSpring.set(62);
            recSeconds = 1.4 + ph;
          } else if (ph < 1.72) {
            recording = true;
            locked = true;
            bursting = false;
            dragSpring.set(0);
            recSeconds = 2.1 + (ph - 0.78);
          } else if (ph < 2.55) {
            recording = false;
            locked = false;
            bursting = true;
            dragSpring.set(-60);
            burstCount = Math.max(1, Math.min(24, Math.floor((ph - 1.72) * 8) + 1));
          } else if (ph < 4.15) {
            recording = false;
            locked = false;
            bursting = true;
            dragSpring.set(-14);
            burstCount = Math.max(6, Math.min(24, Math.floor((ph - 2.55) * 9) + 6));
          } else if (ph < 5.15) {
            recording = false;
            locked = false;
            bursting = false;
            dragSpring.set(0);
            recSeconds = 0;
            burstCount = 0;
          } else {
            recording = true;
            locked = false;
            bursting = false;
            dragSpring.set(FORMA.smoothstep(5.15, 5.95, ph) * 62);
            recSeconds = 1.0 + (ph - 5.15);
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

        const cx = w * 0.5;
        const cy = h * 0.53;
        const trackW = 296 * S;
        const trackH = 68 * S;
        const leftIconX = cx - 96 * S;
        const lockX = cx + 96 * S;
        const shutterX = cx + dx * S * 0.24;
        const shutterR = 28 * S;

        // Right-slide liquid dumbbell bridge toward lock socket
        const rightPull = FORMA.clamp(dx / 62, 0, 1);
        const rightOrbX = FORMA.lerp(shutterX, lockX, rightPull);

        // Left-slide liquid dumbbell bridge toward burst counter orb
        const leftPull = FORMA.clamp(-dx / 60, 0, 1);
        const burstOrbX = leftPull > 0.25 ? FORMA.lerp(shutterX, leftIconX, leftPull) : leftIconX;

        const pillY = cy - 64 * S;
        const pillW = 86 * S;
        const pillH = 29 * S;
        const burstBlue = '#0088ff';

        const lenses = [
          { x: shutterX, y: cy, r: shutterR + 2 * S, circle: true },
        ];
        if (rightPull > 0.08) {
          lenses.push({ x: rightOrbX, y: cy, r: (22 + rightPull * 3) * S, circle: true });
        }
        if (lockT > 0.05) {
          lenses.push({ x: lockX, y: cy, r: 24 * S * lockT, circle: true });
        }
        if (burstT > 0.05) {
          lenses.push({ x: burstOrbX, y: cy, r: 24 * S * burstT, circle: true });
        }
        if (pillT > 0.05) {
          lenses.push({ x: cx, y: pillY, w: pillW * (0.85 + 0.15 * pillT), h: pillH * (0.85 + 0.15 * pillT), r: pillH * 0.5 });
        }

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#ffffff';
          ctx.fillRect(0, 0, bw, bh);

          // Recessed neutral frosted gray track pill on stage
          ctx.save();
          ctx.beginPath();
          ctx.roundRect(cx - trackW * 0.5, cy - trackH * 0.5, trackW, trackH, trackH * 0.5);
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.08)' : 'rgba(120,124,136,0.13)';
          ctx.fill();
          ctx.restore();
        });

        const activeGlowCol = burstT > recT ? burstBlue : accent;
        surface.render(lenses, {
          time: elapsed,
          dark,
          refract,
          smoothK: 0.036,
          bevelWidth: 0.03,
          dispersion: 0.004,
          blurRadius: 1.9,
          tintAlpha: dark ? 0.16 : 0.28,
          accent: activeGlowCol,
          glowColor: activeGlowCol,
          glowStrength: recT * 0.13 + burstT * 0.13,
        });

        // Foreground DPR2 crisp shutter UI
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        // Left burst gallery glyph (hidden when burst counter orb is active)
        if (burstT < 0.45) {
          fgCtx.save();
          fgCtx.globalAlpha = 1 - burstT * 2.2;
          fgCtx.translate(leftIconX, cy);
          fgCtx.scale(S, S);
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

        // Subtle chevrons left & right
        fgCtx.fillStyle = dark ? 'rgba(255,255,255,0.22)' : 'rgba(142,142,147,0.34)';
        fgCtx.font = '600 ' + (12 * S).toFixed(1) + 'px -apple-system, sans-serif';
        fgCtx.textAlign = 'center';
        fgCtx.textBaseline = 'middle';
        if (leftPull < 0.25 && burstT < 0.35) {
          fgCtx.fillText('‹ ‹ ‹', cx - 54 * S, cy);
        }
        if (rightPull < 0.25 && lockT < 0.35) {
          fgCtx.fillText('› › ›', cx + 54 * S, cy);
        }

        // White liquid dumbbell bridge when sliding RIGHT toward lock
        if (rightPull > 0.08) {
          fgCtx.save();
          const bLeft = shutterX - shutterR;
          const bRight = Math.max(shutterX + shutterR, rightOrbX + 24 * S);
          const bH = shutterR * 1.88;
          fgCtx.beginPath();
          fgCtx.roundRect(bLeft, cy - bH * 0.5, bRight - bLeft, bH, bH * 0.5);
          fgCtx.fillStyle = dark ? 'rgba(38,40,48,0.92)' : 'rgba(255,255,255,0.95)';
          fgCtx.shadowColor = dark ? 'rgba(0,0,0,0.45)' : 'rgba(15,23,42,0.12)';
          fgCtx.shadowBlur = 14 * S;
          fgCtx.shadowOffsetY = 4 * S;
          fgCtx.fill();
          fgCtx.shadowColor = 'transparent';
          fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.3)' : '#ffffff';
          fgCtx.lineWidth = 1.4 * S;
          fgCtx.stroke();
          fgCtx.restore();
        }

        // White liquid dumbbell bridge when sliding LEFT toward burst counter
        if (leftPull > 0.22) {
          fgCtx.save();
          const bLeft = Math.min(shutterX - shutterR, burstOrbX - 24 * S);
          const bRight = shutterX + shutterR;
          const bH = shutterR * 1.88;
          fgCtx.beginPath();
          fgCtx.roundRect(bLeft, cy - bH * 0.5, bRight - bLeft, bH, bH * 0.5);
          fgCtx.fillStyle = dark ? 'rgba(38,40,48,0.92)' : 'rgba(255,255,255,0.95)';
          fgCtx.shadowColor = dark ? 'rgba(0,0,0,0.45)' : 'rgba(15,23,42,0.12)';
          fgCtx.shadowBlur = 14 * S;
          fgCtx.shadowOffsetY = 4 * S;
          fgCtx.fill();
          fgCtx.shadowColor = 'transparent';
          fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.3)' : '#ffffff';
          fgCtx.lineWidth = 1.4 * S;
          fgCtx.stroke();
          fgCtx.restore();
        }

        // Independent elevated circular lock orb when locked
        if (lockT > 0.05) {
          fgCtx.save();
          fgCtx.globalAlpha = lockT;
          fgCtx.beginPath();
          fgCtx.arc(lockX, cy, 24 * S, 0, Math.PI * 2);
          fgCtx.fillStyle = dark ? 'rgba(38,40,48,0.94)' : '#ffffff';
          fgCtx.shadowColor = dark ? 'rgba(0,0,0,0.5)' : 'rgba(15,23,42,0.14)';
          fgCtx.shadowBlur = 14 * S;
          fgCtx.shadowOffsetY = 4 * S;
          fgCtx.fill();
          fgCtx.shadowColor = 'transparent';
          fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.28)' : '#ffffff';
          fgCtx.lineWidth = 1.4 * S;
          fgCtx.stroke();
          fgCtx.restore();
        }

        // Burst circular counter orb with blue progress arc when bursting
        if (burstT > 0.05) {
          fgCtx.save();
          fgCtx.globalAlpha = burstT;
          const bx = burstOrbX;
          const bRad = 24 * S;
          if (leftPull <= 0.22) {
            fgCtx.beginPath();
            fgCtx.arc(bx, cy, bRad, 0, Math.PI * 2);
            fgCtx.fillStyle = dark ? 'rgba(38,40,48,0.94)' : '#ffffff';
            fgCtx.shadowColor = dark ? 'rgba(0,0,0,0.5)' : 'rgba(15,23,42,0.14)';
            fgCtx.shadowBlur = 14 * S;
            fgCtx.shadowOffsetY = 4 * S;
            fgCtx.fill();
            fgCtx.shadowColor = 'transparent';
            fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.28)' : '#ffffff';
            fgCtx.lineWidth = 1.4 * S;
            fgCtx.stroke();
          }

          // Track ring + vivid blue burst progress arc
          const progR = 17.5 * S;
          fgCtx.beginPath();
          fgCtx.arc(bx, cy, progR, 0, Math.PI * 2);
          fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.14)' : 'rgba(0,136,255,0.16)';
          fgCtx.lineWidth = 2.6 * S;
          fgCtx.stroke();

          const bFrac = FORMA.clamp((burstCount % 24) / 24, 0.08, 1);
          fgCtx.beginPath();
          fgCtx.arc(bx, cy, progR, -Math.PI * 0.5, -Math.PI * 0.5 + bFrac * Math.PI * 2);
          fgCtx.strokeStyle = burstBlue;
          fgCtx.lineWidth = 2.8 * S;
          fgCtx.lineCap = 'round';
          fgCtx.stroke();

          // Tabular burst shot count ('01', '07', '12')
          const bStr = (burstCount < 10 ? '0' : '') + String(burstCount);
          fgCtx.fillStyle = dark ? '#ffffff' : '#1d1d1f';
          fgCtx.font = '700 ' + (11.5 * S).toFixed(1) + 'px "SF Mono", ui-monospace, monospace';
          fgCtx.textAlign = 'center';
          fgCtx.textBaseline = 'middle';
          fgCtx.fillText(bStr, bx, cy + 0.5 * S);
          fgCtx.restore();
        }

        // Padlock icon (turns dark inside white bridge, red when locked)
        const padX = rightPull > 0.08 ? FORMA.lerp(lockX, rightOrbX, rightPull * 0.35) : lockX;
        const padCol = lockT > 0.45
          ? accent
          : (rightPull > 0.45 ? (dark ? '#ffffff' : '#1d1d1f') : (dark ? 'rgba(255,255,255,0.52)' : '#6e6e73'));
        drawPadlock(fgCtx, padX, cy, S * 1.05, padCol, lockT > 0.45 || rightPull > 0.65);

        // Elevated circular white shutter bezel
        fgCtx.save();
        fgCtx.beginPath();
        fgCtx.arc(shutterX, cy, shutterR, 0, Math.PI * 2);
        const bzG = fgCtx.createLinearGradient(shutterX, cy - shutterR, shutterX, cy + shutterR);
        if (dark) {
          bzG.addColorStop(0, 'rgba(255,255,255,0.24)');
          bzG.addColorStop(1, 'rgba(255,255,255,0.08)');
        } else {
          bzG.addColorStop(0, '#ffffff');
          bzG.addColorStop(1, '#f1f5f9');
        }
        fgCtx.fillStyle = bzG;
        fgCtx.shadowColor = dark ? 'rgba(0,0,0,0.55)' : 'rgba(15,23,42,0.16)';
        fgCtx.shadowBlur = 15 * S;
        fgCtx.shadowOffsetY = 4 * S;
        fgCtx.fill();
        fgCtx.shadowColor = 'transparent';
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.4)' : '#ffffff';
        fgCtx.lineWidth = 1.6 * S;
        fgCtx.stroke();
        fgCtx.restore();

        // Inner shutter core: white circle -> red circle -> red rounded square (stop) when locked
        const coreSize = FORMA.lerp(21 * S, 11 * S, lockT) * 2;
        const coreR = FORMA.lerp(coreSize * 0.5, 5.5 * S, lockT);
        fgCtx.save();
        fgCtx.beginPath();
        fgCtx.roundRect(shutterX - coreSize * 0.5, cy - coreSize * 0.5, coreSize, coreSize, coreR);
        if (recT > 0.05) {
          const rCol = FORMA.hexToRgbNorm(accent);
          const rr = Math.round(FORMA.lerp(245, rCol[0] * 255, recT));
          const rg = Math.round(FORMA.lerp(246, rCol[1] * 255, recT));
          const rb = Math.round(FORMA.lerp(250, rCol[2] * 255, recT));
          fgCtx.fillStyle = 'rgb(' + rr + ',' + rg + ',' + rb + ')';
        } else {
          fgCtx.fillStyle = dark ? '#e2e8f0' : '#ffffff';
        }
        fgCtx.fill();
        if (recT < 0.25) {
          fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.3)' : 'rgba(15,23,42,0.08)';
          fgCtx.lineWidth = 1.2 * S;
          fgCtx.stroke();
        }
        fgCtx.restore();

        // Floating status pill above ('• 00:02' for video lock OR '• BURST' with blue dot for burst)
        if (pillT > 0.04) {
          const isBurstPill = burstT > recT;
          const secs = Math.max(1, Math.floor(recSeconds) + 1);
          const pillLabel = isBurstPill ? 'BURST' : ('00:' + (secs < 10 ? '0' : '') + (secs % 60));
          const dotCol = isBurstPill ? burstBlue : accent;
          fgCtx.save();
          fgCtx.globalAlpha = pillT;
          const scP = 0.85 + 0.15 * pillT;
          fgCtx.translate(cx, pillY);
          fgCtx.scale(scP, scP);

          fgCtx.beginPath();
          fgCtx.roundRect(-pillW * 0.5, -pillH * 0.5, pillW, pillH, pillH * 0.5);
          fgCtx.fillStyle = dark ? 'rgba(28,30,38,0.92)' : 'rgba(255,255,255,0.96)';
          fgCtx.shadowColor = dark ? 'rgba(0,0,0,0.45)' : 'rgba(15,23,42,0.11)';
          fgCtx.shadowBlur = 12 * S;
          fgCtx.shadowOffsetY = 3 * S;
          fgCtx.fill();
          fgCtx.shadowColor = 'transparent';
          fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.22)' : '#ffffff';
          fgCtx.lineWidth = 1.1 * S;
          fgCtx.stroke();

          // Pulsing status dot
          const dotAlpha = 0.55 + 0.45 * Math.sin(elapsed * 6.5);
          fgCtx.fillStyle = dotCol;
          fgCtx.globalAlpha = pillT * dotAlpha;
          fgCtx.beginPath();
          fgCtx.arc(-pillW * 0.27, 0, 3.2 * S, 0, Math.PI * 2);
          fgCtx.fill();

          fgCtx.globalAlpha = pillT;
          fgCtx.fillStyle = isBurstPill ? burstBlue : (dark ? '#f8fafc' : '#1d1d1f');
          fgCtx.font = '700 ' + (11.5 * S).toFixed(1) + (isBurstPill ? 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif' : 'px "SF Mono", ui-monospace, monospace');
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
      let evRaw = 0.7;
      let dragging = false;
      let startX = 0;
      let startEv = 0.7;
      const evSpring = new FORMA.Spring(0.7, { stiffness: 250, damping: 24 });

      FORMA.onUpdate(({ reason }) => {
        if (reason === 'reset') {
          evRaw = 0.7;
          evSpring.snap(0.7);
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
        if (!dragging) return;
        const r = canvas.getBoundingClientRect();
        const S = Math.min(r.width / 580, r.height / 380);
        const dx = (e.clientX - startX) / Math.max(S, 0.5);
        evRaw = FORMA.clamp(startEv - dx / 88, -2.0, 2.0);
        const snap = Number(FORMA.params.snapStrength ?? 0.72);
        evSpring.set(FORMA.magneticSnap(evRaw, STOPS, 0.1, snap));
      });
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
          const ph = elapsed % 5.6;
          let target = 0.7;
          if (ph < 0.75) target = 0.7;
          else if (ph < 2.35) target = 0.0;
          else if (ph < 4.25) target = 0.7;
          else target = -0.8;
          evRaw = target;
          evSpring.set(FORMA.magneticSnap(target, STOPS, 0.08, snap));
        }

        const ev = evSpring.step(dt);
        const cx = w * 0.5;
        const prevY = h * 0.36;
        const dialY = h * 0.60;
        const prevW = 342 * S;
        const prevH = 52 * S;
        const dialW = 378 * S;
        const dialH = 66 * S;
        const lensW = 86 * S;
        const lensH = 74 * S;
        const normBright = FORMA.clamp((ev + 2) / 4, 0, 1);

        const auraCol = ev > 0.15 ? '#f59e0b' : (ev < -0.15 ? '#0091ff' : '#94a3b8');

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#f4f5f8';
          ctx.fillRect(0, 0, bw, bh);
        });

        surface.render(
          [
            { x: cx, y: prevY, w: prevW, h: prevH, r: prevH * 0.5 },
            { x: cx, y: dialY, w: dialW, h: dialH, r: dialH * 0.5 },
            { x: cx, y: dialY, w: lensW, h: lensH, r: 22 * S },
          ],
          {
            time: elapsed,
            dark,
            refract,
            smoothK: 0.012,
            bevelWidth: 0.032,
            dispersion: 0.0045,
            blurRadius: 2.0,
            tintAlpha: dark ? 0.16 : 0.32,
            accent,
            glowColor: auraCol,
            glowStrength: 0.025 + Math.abs(ev) * 0.025,
          }
        );

        // Foreground DPR2 crisp preview pill + EV ruler + central lens needle
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        // --- Top EV Preview Pill ---
        const pLeft = cx - prevW * 0.5;
        fgCtx.beginPath();
        fgCtx.roundRect(pLeft + 1 * S, prevY - prevH * 0.5 + 1 * S, prevW - 2 * S, prevH - 2 * S, prevH * 0.5 - 1 * S);
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.98)';
        fgCtx.lineWidth = 1.5 * S;
        fgCtx.stroke();

        // Sun glyph on left
        const sunCol = ev > 0.12 ? accent : (ev < -0.12 ? '#64748b' : (dark ? '#e2e8f0' : '#1d1d1f'));
        drawSunIcon(fgCtx, pLeft + 28 * S, prevY, S * 1.12, sunCol);

        // Live sky-horizon preview bar inside center of top pill
        const barX = pLeft + 52 * S;
        const barW = prevW - 134 * S;
        const barH = 26 * S;
        fgCtx.save();
        fgCtx.beginPath();
        fgCtx.roundRect(barX, prevY - barH * 0.5, barW, barH, barH * 0.5);
        fgCtx.clip();

        // Sky & sandy-earth horizon gradient responds to EV exposure
        const skyG = fgCtx.createLinearGradient(barX, prevY - barH * 0.5, barX, prevY + barH * 0.5);
        const skyR = Math.round(FORMA.lerp(42, 232, normBright));
        const skyGCol = Math.round(FORMA.lerp(72, 224, normBright));
        const skyB = Math.round(FORMA.lerp(132, 212, normBright));
        skyG.addColorStop(0, 'rgb(' + Math.max(20, skyR - 52) + ',' + Math.max(36, skyGCol - 26) + ',' + Math.min(255, skyB + 22) + ')');
        skyG.addColorStop(0.58, 'rgb(' + skyR + ',' + skyGCol + ',' + Math.max(120, skyB - 18) + ')');
        skyG.addColorStop(0.64, 'rgb(' + Math.round(FORMA.lerp(36, 198, normBright)) + ',' + Math.round(FORMA.lerp(56, 178, normBright)) + ',' + Math.round(FORMA.lerp(88, 146, normBright)) + ')');
        skyG.addColorStop(1, 'rgb(' + Math.round(FORMA.lerp(24, 152, normBright)) + ',' + Math.round(FORMA.lerp(42, 138, normBright)) + ',' + Math.round(FORMA.lerp(68, 114, normBright)) + ')');
        fgCtx.fillStyle = skyG;
        fgCtx.fillRect(barX, prevY - barH * 0.5, barW, barH);

        // Luminous horizon sun orb + warm golden sun bloom
        const sunX = barX + barW * 0.56;
        const sunY = prevY + 1.5 * S;
        const sunBloom = fgCtx.createRadialGradient(sunX, sunY, 1.5 * S, sunX, sunY, barW * 0.42);
        sunBloom.addColorStop(0, 'rgba(255,254,242,' + (0.45 + normBright * 0.55).toFixed(2) + ')');
        sunBloom.addColorStop(0.26, 'rgba(255,240,196,' + (0.28 + normBright * 0.45).toFixed(2) + ')');
        sunBloom.addColorStop(1, 'rgba(255,244,210,0)');
        fgCtx.fillStyle = sunBloom;
        fgCtx.fillRect(barX, prevY - barH * 0.5, barW, barH);

        fgCtx.fillStyle = 'rgba(255,255,248,' + (0.55 + normBright * 0.45).toFixed(2) + ')';
        fgCtx.beginPath();
        fgCtx.arc(sunX, sunY, (3.2 + normBright * 2.2) * S, 0, Math.PI * 2);
        fgCtx.fill();
        fgCtx.restore();

        // Inner bevel stroke on preview bar
        fgCtx.beginPath();
        fgCtx.roundRect(barX, prevY - barH * 0.5, barW, barH, barH * 0.5);
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.22)' : 'rgba(15,23,42,0.12)';
        fgCtx.lineWidth = 1.1 * S;
        fgCtx.stroke();

        // Crisp EV readout right side
        const sign = ev > 0.04 ? '+' : '';
        const valText = sign + (Math.abs(ev) < 0.04 ? '0.0' : ev.toFixed(1));
        fgCtx.textAlign = 'right';
        fgCtx.textBaseline = 'middle';
        fgCtx.fillStyle = dark ? '#f8fafc' : '#1d1d1f';
        fgCtx.font = '700 ' + (14.5 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", monospace';
        fgCtx.fillText(valText, pLeft + prevW - 36 * S, prevY + 0.5 * S);
        fgCtx.fillStyle = ev > 0.12 ? accent : (dark ? 'rgba(248,250,252,0.48)' : '#8e8e93');
        fgCtx.font = '700 ' + (10.5 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        fgCtx.fillText('EV', pLeft + prevW - 15 * S, prevY + 0.8 * S);

        // --- Bottom Precision EV Dial ---
        const dLeft = cx - dialW * 0.5;
        fgCtx.save();
        fgCtx.beginPath();
        fgCtx.roundRect(dLeft + 8 * S, dialY - dialH * 0.5, dialW - 16 * S, dialH, dialH * 0.45);
        fgCtx.clip();

        const pxPerEv = 104 * S;
        for (let i = -24; i <= 24; i++) {
          const val = i * 0.2;
          const tx = cx + (val - ev) * pxPerEv;
          if (tx < dLeft + 12 * S || tx > dLeft + dialW - 12 * S) continue;
          const isInt = i % 5 === 0;
          const fade = FORMA.clamp(1 - Math.abs(tx - cx) / (dialW * 0.49), 0.12, 1);
          const th = (isInt ? 20 : 11) * S;

          fgCtx.strokeStyle = dark
            ? 'rgba(248,250,252,' + (fade * (isInt ? 0.78 : 0.40)).toFixed(3) + ')'
            : 'rgba(29,29,31,' + (fade * (isInt ? 0.78 : 0.36)).toFixed(3) + ')';
          fgCtx.lineWidth = (isInt ? 1.8 : 1.2) * S;
          fgCtx.lineCap = 'round';
          fgCtx.beginPath();
          fgCtx.moveTo(tx, dialY - th * 0.5 - 6 * S);
          fgCtx.lineTo(tx, dialY + th * 0.5 - 6 * S);
          fgCtx.stroke();

          if (isInt) {
            const lbl = i === 0 ? '0' : (val > 0 ? '+' + Math.round(val) : String(Math.round(val)));
            fgCtx.fillStyle = dark
              ? 'rgba(248,250,252,' + (fade * 0.72).toFixed(3) + ')'
              : 'rgba(29,29,31,' + (fade * 0.88).toFixed(3) + ')';
            fgCtx.font = '600 ' + (11 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
            fgCtx.textAlign = 'center';
            fgCtx.fillText(lbl, tx, dialY + 18 * S);
          }
        }
        fgCtx.restore();

        // Elevated prominent central convex crystal glass magnifier lens (protrudes above & below dial)
        fgCtx.save();
        fgCtx.beginPath();
        fgCtx.roundRect(cx - lensW * 0.5, dialY - lensH * 0.5, lensW, lensH, 22 * S);
        const lg = fgCtx.createLinearGradient(cx, dialY - lensH * 0.5, cx, dialY + lensH * 0.5);
        if (dark) {
          lg.addColorStop(0, 'rgba(255,255,255,0.20)');
          lg.addColorStop(1, 'rgba(255,255,255,0.08)');
        } else {
          lg.addColorStop(0, 'rgba(255,255,255,0.88)');
          lg.addColorStop(0.65, 'rgba(255,255,255,0.68)');
          lg.addColorStop(1, ev > 0.12 ? 'rgba(255,232,190,0.62)' : (ev < -0.12 ? 'rgba(214,234,255,0.58)' : 'rgba(244,246,250,0.68)'));
        }
        fgCtx.fillStyle = lg;
        fgCtx.shadowColor = dark ? 'rgba(0,0,0,0.52)' : 'rgba(15,23,42,0.16)';
        fgCtx.shadowBlur = 18 * S;
        fgCtx.shadowOffsetY = 6 * S;
        fgCtx.fill();
        fgCtx.shadowColor = 'transparent';
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.38)' : '#ffffff';
        fgCtx.lineWidth = 1.8 * S;
        fgCtx.stroke();
        fgCtx.restore();

        // Crisp center amber indicator needle + top dot inside magnifier
        fgCtx.fillStyle = accent;
        fgCtx.beginPath();
        fgCtx.arc(cx, dialY - lensH * 0.5 + 11 * S, 2.5 * S, 0, Math.PI * 2);
        fgCtx.fill();
        fgCtx.beginPath();
        fgCtx.roundRect(cx - 1.5 * S, dialY - 14 * S, 3.0 * S, 26 * S, 1.5 * S);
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
        { label: '0.5×', scale: 1.0 },
        { label: '1×', scale: 1.48 },
        { label: '2×', scale: 2.15 },
        { label: '5×', scale: 3.15 },
      ];

      let activeIdx = 0;
      let dragging = false;
      let startX = 0;
      let startPos = 0;
      const posSpring = new FORMA.Spring(0, { stiffness: 250, damping: 24 });
      const zoomSpring = new FORMA.Spring(1.0, { stiffness: 190, damping: 23 });

      FORMA.onUpdate(({ reason }) => {
        if (reason === 'reset') {
          activeIdx = 0;
          posSpring.snap(0);
          zoomSpring.snap(1.0);
        }
      });

      function getLayout(w, h) {
        const S = Math.min(w / 580, h / 380);
        const vfW = 312 * S;
        const vfH = 144 * S;
        const pillW = 286 * S;
        const pillH = 50 * S;
        const cx = w * 0.5;
        const vfY = h * 0.37;
        const pillY = vfY + vfH * 0.5 + 42 * S;
        const pad = 6 * S;
        const slotW = (pillW - pad * 2) / 4;
        const startSlotX = cx - pillW * 0.5 + pad + slotW * 0.5;
        return { S, vfW, vfH, pillW, pillH, cx, vfY, pillY, pad, slotW, startSlotX };
      }

      canvas.addEventListener('pointerdown', (e) => {
        canvas.setPointerCapture(e.pointerId);
        idle.markInput();
        const r = canvas.getBoundingClientRect();
        const px = e.clientX - r.left;
        const lay = getLayout(r.width, r.height);
        dragging = true;
        startX = e.clientX;
        activeIdx = FORMA.clamp(Math.floor((px - (lay.cx - lay.pillW * 0.5 + lay.pad)) / lay.slotW), 0, 3);
        posSpring.set(activeIdx);
        zoomSpring.set(PRESETS[activeIdx].scale);
        startPos = activeIdx;
      });
      canvas.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const r = canvas.getBoundingClientRect();
        const lay = getLayout(r.width, r.height);
        const dx = e.clientX - startX;
        if (Math.abs(dx) > 6) {
          const next = FORMA.clamp(startPos + dx / Math.max(40, lay.slotW), 0, 3);
          posSpring.set(next);
          activeIdx = Math.round(next);
          const i0 = Math.floor(next);
          const i1 = Math.min(3, i0 + 1);
          zoomSpring.set(FORMA.lerp(PRESETS[i0].scale, PRESETS[i1].scale, next - i0));
        }
      });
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

        // Atmospheric golden-hour Atlantic sky
        const sky = ctx.createLinearGradient(0, -hh, 0, hh * 0.22);
        sky.addColorStop(0, '#4f7ea8');
        sky.addColorStop(0.38, '#8ab0d0');
        sky.addColorStop(0.74, '#e3ceb2');
        sky.addColorStop(1, '#f7d6aa');
        ctx.fillStyle = sky;
        ctx.fillRect(-hw, -hh, hw * 2, hh * 1.28);

        // Warm low-sun horizon bloom behind lighthouse
        const sunG = ctx.createRadialGradient(26 * S, -10 * S, 4 * S, 26 * S, -10 * S, 96 * S);
        sunG.addColorStop(0, 'rgba(255,244,214,0.75)');
        sunG.addColorStop(0.5, 'rgba(255,220,170,0.28)');
        sunG.addColorStop(1, 'rgba(255,220,170,0)');
        ctx.fillStyle = sunG;
        ctx.fillRect(-hw, -hh, hw * 2, hh * 1.28);

        // Layered painterly coastal cumulus clouds with warm undersides
        const cloudClusters = [
          [-92, -46, 54, 14, 'rgba(255,247,232,0.72)'],
          [-44, -36, 42, 11, 'rgba(246,232,214,0.62)'],
          [42, -44, 58, 15, 'rgba(255,246,230,0.78)'],
          [94, -32, 46, 12, 'rgba(248,224,195,0.68)'],
          [6, -24, 34, 9, 'rgba(255,242,220,0.58)'],
          [-18, -50, 48, 12, 'rgba(210,224,238,0.48)'],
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

        // Distant misty headland silhouette on far left horizon
        const seaY = hh * 0.08;
        ctx.fillStyle = '#7c8b96';
        ctx.beginPath();
        ctx.moveTo(-hw, seaY + 2 * S);
        ctx.quadraticCurveTo(-92 * S, seaY - 14 * S, -42 * S, seaY + 2 * S);
        ctx.closePath();
        ctx.fill();

        // Deep textured Atlantic ocean with sunlit sheen
        const sea = ctx.createLinearGradient(0, seaY, 0, hh);
        sea.addColorStop(0, '#4f738c');
        sea.addColorStop(0.35, '#315773');
        sea.addColorStop(0.75, '#1f415a');
        sea.addColorStop(1, '#162f44');
        ctx.fillStyle = sea;
        ctx.fillRect(-hw, seaY, hw * 2, hh - seaY + 2);

        // Sparkling sea waves & foaming coastal surf
        for (let k = 0; k < 14; k++) {
          const wy = seaY + (4 + k * 4.5) * S;
          const x0 = (10 + (k * 17) % 52) * S;
          const len = (18 + (k * 13) % 34) * S;
          ctx.strokeStyle = k % 3 === 0 ? 'rgba(255,248,236,0.52)' : 'rgba(186,218,238,0.34)';
          ctx.lineWidth = (k % 4 === 0 ? 1.5 : 0.9) * S;
          ctx.beginPath();
          ctx.moveTo(x0, wy);
          ctx.quadraticCurveTo(x0 + len * 0.5, wy - 1.2 * S, x0 + len, wy + 0.6 * S);
          ctx.stroke();
        }

        // White sea-foam crest breaking against cliff base
        ctx.strokeStyle = 'rgba(248,252,255,0.72)';
        ctx.lineWidth = 2.2 * S;
        ctx.beginPath();
        ctx.moveTo(22 * S, seaY + 24 * S);
        ctx.quadraticCurveTo(38 * S, seaY + 28 * S, 56 * S, seaY + 42 * S);
        ctx.stroke();

        // Rugged coastal headland cliff (multi-tone moss, ochre & dark basalt)
        ctx.fillStyle = '#3c4732';
        ctx.beginPath();
        ctx.moveTo(-hw, hh);
        ctx.lineTo(-hw, seaY - 5 * S);
        ctx.quadraticCurveTo(-86 * S, seaY - 12 * S, -52 * S, seaY - 2 * S);
        ctx.quadraticCurveTo(-24 * S, seaY + 4 * S, 16 * S, seaY + 12 * S);
        ctx.lineTo(42 * S, seaY + 34 * S);
        ctx.lineTo(66 * S, hh);
        ctx.closePath();
        ctx.fill();

        // Warm sunlit coastal meadow grass
        const grassG = ctx.createLinearGradient(-hw, seaY - 8 * S, 6 * S, seaY + 36 * S);
        grassG.addColorStop(0, '#8d9652');
        grassG.addColorStop(0.5, '#6d7a42');
        grassG.addColorStop(1, '#4b5531');
        ctx.fillStyle = grassG;
        ctx.beginPath();
        ctx.moveTo(-hw, seaY + 2 * S);
        ctx.quadraticCurveTo(-68 * S, seaY - 11 * S, -10 * S, seaY + 7 * S);
        ctx.lineTo(-26 * S, seaY + 26 * S);
        ctx.lineTo(-hw, seaY + 36 * S);
        ctx.closePath();
        ctx.fill();

        // Layered basalt rock facets under the lighthouse
        ctx.fillStyle = '#3a3b3c';
        ctx.beginPath();
        ctx.moveTo(-24 * S, seaY + 14 * S);
        ctx.lineTo(18 * S, seaY + 11 * S);
        ctx.lineTo(48 * S, hh);
        ctx.lineTo(-34 * S, hh);
        ctx.closePath();
        ctx.fill();

        // Warm sunlit rock highlights
        ctx.fillStyle = '#6c655c';
        ctx.beginPath();
        ctx.moveTo(-16 * S, seaY + 16 * S);
        ctx.lineTo(4 * S, seaY + 14 * S);
        ctx.lineTo(-4 * S, seaY + 36 * S);
        ctx.lineTo(-24 * S, seaY + 34 * S);
        ctx.closePath();
        ctx.fill();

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
          const ph = elapsed % 5.0;
          const step = ph < 0.72 ? 0 : (ph < 2.25 ? 1 : (ph < 3.75 ? 2 : 3));
          if (step !== activeIdx) {
            activeIdx = step;
          }
          posSpring.set(activeIdx);
          zoomSpring.set(PRESETS[activeIdx].scale);
        }

        const p = posSpring.step(dt);
        const zoom = FORMA.clamp(zoomSpring.step(dt), 0.9, 3.6);
        const lensX = lay.startSlotX + p * lay.slotW;
        const stretchX = 1 + Math.min(0.24, Math.abs(posSpring.velocity) * 0.16);
        const lw = lay.slotW - 2 * S;
        const lh = lay.pillH - 10 * S;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#ffffff';
          ctx.fillRect(0, 0, bw, bh);

          // Recessed neutral frosted gray pill track directly on stage
          const px0 = lay.cx - lay.pillW * 0.5;
          const py0 = lay.pillY - lay.pillH * 0.5;
          ctx.save();
          ctx.beginPath();
          ctx.roundRect(px0, py0, lay.pillW, lay.pillH, lay.pillH * 0.5);
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.08)' : 'rgba(120,124,136,0.13)';
          ctx.fill();
          ctx.restore();
        });

        surface.render(
          [
            { x: lensX, y: lay.pillY, w: lw, h: lh, r: lh * 0.5, stretchX },
          ],
          {
            time: elapsed,
            dark,
            refract,
            smoothK: 0.012,
            bevelWidth: 0.028,
            dispersion: 0.0038,
            blurRadius: 1.8,
            tintAlpha: dark ? 0.16 : 0.28,
            accent,
            glowColor: '#60a5fa',
            glowStrength: 0.04,
          }
        );

        // Foreground DPR2 crisp lighthouse viewfinder + zoom pill
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        // --- Top Viewfinder Card with physical shadow ---
        const vx = lay.cx - lay.vfW * 0.5;
        const vy = lay.vfY - lay.vfH * 0.5;
        fgCtx.save();
        fgCtx.beginPath();
        fgCtx.roundRect(vx, vy, lay.vfW, lay.vfH, 22 * S);
        fgCtx.shadowColor = dark ? 'rgba(0,0,0,0.62)' : 'rgba(15,23,42,0.16)';
        fgCtx.shadowBlur = 20 * S;
        fgCtx.shadowOffsetY = 7 * S;
        fgCtx.fillStyle = '#0f172a';
        fgCtx.fill();
        fgCtx.shadowColor = 'transparent';
        fgCtx.clip();

        drawLighthouseScene(fgCtx, lay.cx, lay.vfY + 6 * S, lay.vfW, lay.vfH, zoom, S);

        // Subtle yellow iOS AF focus square appears briefly during active focal zoom shifts
        const afAlpha = FORMA.clamp(Math.abs(posSpring.velocity) * 0.9, 0, 0.85);
        if (afAlpha > 0.05) {
          const afSize = (24 + Math.sin(elapsed * 3.5) * 1.0) * S;
          const afY = lay.vfY - 8 * S;
          fgCtx.strokeStyle = 'rgba(255,214,10,' + afAlpha.toFixed(3) + ')';
          fgCtx.lineWidth = 1.25 * S;
          fgCtx.strokeRect(lay.cx - afSize * 0.5, afY - afSize * 0.5, afSize, afSize);
        }
        fgCtx.restore();

        // Crisp subtle bezel on viewfinder card
        fgCtx.beginPath();
        fgCtx.roundRect(vx + 0.5 * S, vy + 0.5 * S, lay.vfW - 1 * S, lay.vfH - 1 * S, 22 * S);
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.75)';
        fgCtx.lineWidth = 1.2 * S;
        fgCtx.stroke();

        // --- Bottom Zoom Pill Ticks on Recessed Gray Track ---
        const px0 = lay.cx - lay.pillW * 0.5;
        const py0 = lay.pillY - lay.pillH * 0.5;
        fgCtx.save();
        // Fine precision hairline ticks along top edge of pill
        const tickCount = 24;
        for (let i = 0; i <= tickCount; i++) {
          const tx = px0 + 22 * S + (i / tickCount) * (lay.pillW - 44 * S);
          const isMaj = i % 8 === 0;
          fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.24)' : 'rgba(100,116,139,0.28)';
          fgCtx.lineWidth = (isMaj ? 1.2 : 0.9) * S;
          fgCtx.beginPath();
          fgCtx.moveTo(tx, py0 + 3 * S);
          fgCtx.lineTo(tx, py0 + (isMaj ? 8 : 6) * S);
          fgCtx.stroke();
        }
        fgCtx.restore();

        // Elevated white crystal sliding zoom lens
        const drawW = lw * stretchX;
        const drawH = lh / Math.sqrt(stretchX);
        fgCtx.save();
        fgCtx.beginPath();
        fgCtx.roundRect(lensX - drawW * 0.5, lay.pillY - drawH * 0.5, drawW, drawH, drawH * 0.5);
        const lg = fgCtx.createLinearGradient(lensX, lay.pillY - drawH * 0.5, lensX, lay.pillY + drawH * 0.5);
        if (dark) {
          lg.addColorStop(0, 'rgba(255,255,255,0.22)');
          lg.addColorStop(1, 'rgba(255,255,255,0.09)');
        } else {
          lg.addColorStop(0, '#ffffff');
          lg.addColorStop(1, 'rgba(248,250,252,0.92)');
        }
        fgCtx.fillStyle = lg;
        fgCtx.shadowColor = dark ? 'rgba(0,0,0,0.45)' : 'rgba(15,23,42,0.12)';
        fgCtx.shadowBlur = 12 * S;
        fgCtx.shadowOffsetY = 3 * S;
        fgCtx.fill();
        fgCtx.shadowColor = 'transparent';
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.34)' : '#ffffff';
        fgCtx.lineWidth = 1.3 * S;
        fgCtx.stroke();
        fgCtx.restore();

        // 4 focal stop labels
        for (let i = 0; i < 4; i++) {
          const sx = lay.startSlotX + i * lay.slotW;
          const isAct = i === Math.round(p);
          fgCtx.fillStyle = isAct ? (dark ? '#ffffff' : '#111111') : (dark ? 'rgba(245,245,247,0.54)' : '#6e6e73');
          fgCtx.font = (isAct ? '700 ' : '500 ') + (12.5 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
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
      let digits = ['4', '8', '2', '9', '1', ''];
      let focusIdx = 5;
      let verified = false;
      let verifyTime = 0;
      let idleTimer = 0;
      let idlePhase = 5; // 0..6 fill, 7 verify hold, 8 clear

      const lensX = new FORMA.Spring(0, { stiffness: 310, damping: 23 });
      let inited = false;

      FORMA.onUpdate(({ reason }) => {
        if (reason === 'reset') {
          digits = ['4', '8', '2', '9', '1', ''];
          focusIdx = 5;
          verified = false;
          verifyTime = 0;
          idleTimer = 0;
          idlePhase = 5;
          inited = false;
        }
      });

      function getLayout(w, h) {
        const S = Math.min(w / 580, h / 380);
        const gap = 11 * S;
        const cellW = 56 * S;
        const cellH = 66 * S;
        const totalW = cellW * 6 + gap * 5;
        const cx = w * 0.5;
        const cy = h * 0.5;
        const startX = cx - totalW * 0.5 + cellW * 0.5;
        return { S, gap, cellW, cellH, totalW, cx, cy, startX };
      }

      canvas.addEventListener('pointerdown', (e) => {
        const r = canvas.getBoundingClientRect();
        const px = e.clientX - r.left;
        const lay = getLayout(r.width, r.height);
        idle.markInput();
        const idx = FORMA.clamp(Math.floor((px - (lay.cx - lay.totalW * 0.5)) / (lay.cellW + lay.gap)), 0, 5);
        focusIdx = idx;
        digits[idx] = DEMO_CODE[idx];
        verified = digits.every((d) => d !== '');
        if (verified) verifyTime = 0;
      });

      window.addEventListener('keydown', (e) => {
        if (e.key >= '0' && e.key <= '9') {
          idle.markInput();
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
        const smoothK = Number(FORMA.params.smoothK ?? 0.022);
        const lay = getLayout(w, h);
        const S = lay.S;

        if (idle.idle) {
          idleTimer += dt;
          const stepDur = idlePhase === 6 ? 0.34 : 0.44;
          if (idleTimer > stepDur) {
            idleTimer = 0;
            if (idlePhase === 5) {
              digits[5] = DEMO_CODE[5];
              focusIdx = 5;
              verified = true;
              verifyTime = 0;
              idlePhase = 6;
            } else if (idlePhase === 6) {
              digits = ['', '', '', '', '', ''];
              focusIdx = 0;
              verified = false;
              idlePhase = 0;
            } else if (idlePhase < 5) {
              digits[idlePhase] = DEMO_CODE[idlePhase];
              idlePhase += 1;
              focusIdx = idlePhase;
            }
          }
        }

        if (verified) verifyTime += dt;

        const targetX = lay.startX + focusIdx * (lay.cellW + lay.gap);
        if (!inited) {
          lensX.snap(targetX);
          inited = true;
        } else {
          lensX.set(targetX);
        }
        lensX.step(dt);

        const stretchX = 1 + Math.min(0.24, Math.abs(lensX.velocity) * 0.00045 / Math.max(S, 0.5));
        const lensW = lay.cellW + 10 * S;
        const lensH = lay.cellH + 10 * S;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#ffffff';
          ctx.fillRect(0, 0, bw, bh);
        });

        surface.render(
          [
            { x: lensX.value, y: lay.cy, w: lensW, h: lensH, r: 19 * S, stretchX },
          ],
          {
            time: elapsed,
            dark,
            refract,
            smoothK,
            bevelWidth: 0.03,
            dispersion: 0.004,
            blurRadius: 1.8,
            tintAlpha: dark ? 0.16 : 0.24,
            accent: verified ? accent : '#3b82f6',
            glowColor: verified ? accent : '#60a5fa',
            glowStrength: verified ? 0.08 : 0.045,
          }
        );

        // Foreground DPR2 crisp cells + floating magnetic lens
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        // Draw non-focused cells first
        for (let i = 0; i < 6; i++) {
          const cxCell = lay.startX + i * (lay.cellW + lay.gap);
          const hasVal = digits[i] !== '';
          const waveGreen = verified;
          const borderCol = waveGreen
            ? accent
            : (hasVal
                ? (dark ? 'rgba(96,165,250,0.45)' : 'rgba(59,130,246,0.24)')
                : (dark ? 'rgba(255,255,255,0.12)' : 'rgba(148,163,184,0.20)'));

          fgCtx.save();
          fgCtx.beginPath();
          fgCtx.roundRect(cxCell - lay.cellW * 0.5, lay.cy - lay.cellH * 0.5, lay.cellW, lay.cellH, 16 * S);
          fgCtx.fillStyle = dark ? 'rgba(28,30,38,0.84)' : (hasVal ? 'rgba(248,250,255,0.92)' : 'rgba(244,246,250,0.88)');
          fgCtx.fill();
          fgCtx.lineWidth = (waveGreen ? 1.5 : 1.1) * S;
          fgCtx.strokeStyle = borderCol;
          fgCtx.stroke();
          fgCtx.restore();

          if (hasVal && Math.abs(cxCell - lensX.value) > lay.cellW * 0.4) {
            fgCtx.fillStyle = dark ? '#f8fafc' : '#111111';
            fgCtx.font = '700 ' + (23 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
            fgCtx.textAlign = 'center';
            fgCtx.textBaseline = 'middle';
            fgCtx.fillText(digits[i], cxCell, lay.cy + 1 * S);
          }
        }

        // Floating elevated blue-rimmed crystal glass lens over active slot
        const drawW = lensW * stretchX;
        const drawH = lensH / Math.sqrt(stretchX);
        fgCtx.save();
        fgCtx.beginPath();
        fgCtx.roundRect(lensX.value - drawW * 0.5, lay.cy - drawH * 0.5, drawW, drawH, 19 * S);
        const lg = fgCtx.createLinearGradient(lensX.value, lay.cy - drawH * 0.5, lensX.value, lay.cy + drawH * 0.5);
        if (dark) {
          lg.addColorStop(0, 'rgba(38,44,58,0.92)');
          lg.addColorStop(1, 'rgba(24,28,38,0.86)');
        } else {
          lg.addColorStop(0, '#ffffff');
          lg.addColorStop(1, 'rgba(248,250,255,0.94)');
        }
        fgCtx.fillStyle = lg;
        fgCtx.shadowColor = dark ? 'rgba(0,0,0,0.55)' : 'rgba(15,23,42,0.14)';
        fgCtx.shadowBlur = 18 * S;
        fgCtx.shadowOffsetY = 6 * S;
        fgCtx.fill();
        fgCtx.shadowColor = 'transparent';
        fgCtx.lineWidth = 1.8 * S;
        fgCtx.strokeStyle = verified ? accent : '#3b82f6';
        fgCtx.stroke();

        // Crisp magnified digit inside the active lens if present
        const activeDigit = digits[focusIdx];
        if (activeDigit !== '') {
          fgCtx.fillStyle = dark ? '#ffffff' : '#111111';
          fgCtx.font = '700 ' + (26 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
          fgCtx.textAlign = 'center';
          fgCtx.textBaseline = 'middle';
          fgCtx.fillText(activeDigit, lensX.value, lay.cy + 1 * S);
        }
        fgCtx.restore();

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
      const splitSpring = new FORMA.Spring(0, { stiffness: 230, damping: 20 });
      const expSpring = new FORMA.Spring(0, { stiffness: 220, damping: 21 });

      FORMA.onUpdate(({ reason }) => {
        if (reason === 'reset') {
          mode = 0;
          splitSpring.snap(0);
          expSpring.snap(0);
        }
      });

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
          const ph = elapsed % 5.0;
          if (ph < 0.55) mode = 0;
          else if (ph < 1.55) mode = 1;
          else if (ph < 4.25) mode = 2;
          else mode = 0;
        }

        splitSpring.set(mode === 1 ? 1 : 0);
        expSpring.set(mode === 2 ? 1 : 0);

        const sp = FORMA.clamp(splitSpring.step(dt), 0, 1.06);
        const ex = FORMA.clamp(expSpring.step(dt), 0, 1.06);

        const cx = w * 0.5;
        const cy = h * 0.5;

        // Compact pill shifts slightly left when satellite orb separates out
        const islandCx = cx - sp * (1 - ex) * 24 * S;
        const pillW = FORMA.lerp(174, 304, ex) * S;
        const pillH = FORMA.lerp(40, 102, ex) * S;
        const pillR = FORMA.lerp(20, 28, ex) * S;

        // Satellite blue-plane circular orb cleanly emerges only during split (no bulge at rest!)
        const satOffset = FORMA.lerp(56, 120, sp) * S;
        const satX = FORMA.lerp(islandCx + satOffset, cx + pillW * 0.30, ex);
        const satR = FORMA.lerp(14, 20, sp) * (1 - ex * 0.25) * S;

        const lenses = [
          { x: islandCx, y: cy, w: pillW, h: pillH, r: pillR },
        ];
        if (sp > 0.04 && ex < 0.65) {
          lenses.push({ x: satX, y: cy, r: satR, circle: true });
        }

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#f4f6f9';
          ctx.fillRect(0, 0, bw, bh);
        });

        surface.render(lenses, {
          time: elapsed,
          dark,
          glassDark: true,
          refract,
          smoothK: FORMA.lerp(smoothK, 0.015, sp * (1 - ex)),
          bevelWidth: 0.032,
          dispersion: 0.0032,
          blurRadius: 1.6,
          tintAlpha: 0.2,
          accent,
          glowColor: '#1e293b',
          glowStrength: 0.055,
        });

        // Foreground DPR2 crisp obsidian typography & flight arc
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        const left = islandCx - pillW * 0.5;
        const top = cy - pillH * 0.5;

        // Softer satin charcoal-obsidian sheen inside main island & crisp catchlight rim
        fgCtx.save();
        fgCtx.beginPath();
        fgCtx.roundRect(left + 1.2 * S, top + 1.2 * S, pillW - 2.4 * S, pillH - 2.4 * S, pillR - 1.2 * S);
        const bodyG = fgCtx.createLinearGradient(islandCx, top, islandCx, top + pillH);
        bodyG.addColorStop(0, 'rgba(62,64,72,0.52)');
        bodyG.addColorStop(0.35, 'rgba(36,38,44,0.44)');
        bodyG.addColorStop(1, 'rgba(48,50,58,0.48)');
        fgCtx.fillStyle = bodyG;
        fgCtx.fill();

        const specG = fgCtx.createLinearGradient(islandCx, top, islandCx, top + pillH);
        specG.addColorStop(0, 'rgba(255,255,255,0.34)');
        specG.addColorStop(0.28, 'rgba(255,255,255,0.05)');
        specG.addColorStop(0.75, 'rgba(255,255,255,0.02)');
        specG.addColorStop(1, 'rgba(200,218,240,0.16)');
        fgCtx.strokeStyle = specG;
        fgCtx.lineWidth = 1.2 * S;
        fgCtx.stroke();
        fgCtx.restore();

        // Satin charcoal-obsidian sheen on separated satellite orb
        if (sp > 0.22 && ex < 0.55) {
          fgCtx.save();
          fgCtx.globalAlpha = FORMA.smoothstep(0.22, 0.78, sp) * FORMA.clamp(1 - ex * 2.2, 0, 1);
          fgCtx.beginPath();
          fgCtx.arc(satX, cy, satR - 1.2 * S, 0, Math.PI * 2);
          const orbG = fgCtx.createLinearGradient(satX, cy - satR, satX, cy + satR);
          orbG.addColorStop(0, 'rgba(62,64,72,0.52)');
          orbG.addColorStop(1, 'rgba(34,36,42,0.46)');
          fgCtx.fillStyle = orbG;
          fgCtx.fill();
          fgCtx.strokeStyle = 'rgba(255,255,255,0.26)';
          fgCtx.lineWidth = 1.1 * S;
          fgCtx.stroke();
          fgCtx.restore();
        }

        // Compact state content: ● SFO → TYO + satellite blue plane orb
        if (ex < 0.45) {
          const ca = FORMA.clamp(1 - ex * 2.5, 0, 1);
          fgCtx.save();
          fgCtx.globalAlpha = ca;

          // Green status dot
          fgCtx.fillStyle = '#30d158';
          fgCtx.beginPath();
          fgCtx.arc(left + 26 * S, cy, 3.6 * S, 0, Math.PI * 2);
          fgCtx.fill();

          // 'SFO → TYO' crisp white label
          fgCtx.fillStyle = '#f8fafc';
          fgCtx.font = '600 ' + (13 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          fgCtx.textAlign = 'left';
          fgCtx.textBaseline = 'middle';
          fgCtx.fillText('SFO  →  TYO', left + 39 * S, cy + 0.5 * S);

          // Blue plane inside satellite orb when separated
          if (sp > 0.25) {
            fgCtx.globalAlpha = ca * FORMA.smoothstep(0.25, 0.85, sp);
            drawPlaneGlyph(fgCtx, satX, cy, 0, 0.9 * S, accent);
          }
          fgCtx.restore();
        }

        // Expanded flight Live Activity card content
        if (ex > 0.25) {
          const ea = FORMA.smoothstep(0.25, 0.85, ex);
          fgCtx.save();
          fgCtx.globalAlpha = ea;

          // Top row: SFO ... curved arc + plane ... TYO
          const row1Y = top + 36 * S;
          fgCtx.fillStyle = '#ffffff';
          fgCtx.font = '700 ' + (18 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
          fgCtx.textAlign = 'left';
          fgCtx.textBaseline = 'middle';
          fgCtx.fillText('SFO', left + 26 * S, row1Y);

          fgCtx.textAlign = 'right';
          fgCtx.fillText('TYO', left + pillW - 26 * S, row1Y);

          // Curved flight arc
          const ax0 = left + 84 * S;
          const ax1 = left + pillW - 84 * S;
          const ay = row1Y + 4 * S;
          const ctrlY = row1Y - 18 * S;
          const prog = 0.64 + Math.sin(elapsed * 0.7) * 0.1;

          // Remaining faint dashed/subtle arc
          fgCtx.strokeStyle = 'rgba(255,255,255,0.16)';
          fgCtx.lineWidth = 2 * S;
          fgCtx.beginPath();
          fgCtx.moveTo(ax0, ay);
          fgCtx.quadraticCurveTo(islandCx, ctrlY, ax1, ay);
          fgCtx.stroke();

          // Luminous sky-blue completed arc
          const arcG = fgCtx.createLinearGradient(ax0, ay, ax1, ay);
          arcG.addColorStop(0, '#0088ff');
          arcG.addColorStop(1, accent);
          fgCtx.strokeStyle = arcG;
          fgCtx.lineWidth = 2.4 * S;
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

          // White airplane gliding tangent along curve
          const t = prog;
          const jx = (1 - t) * (1 - t) * ax0 + 2 * (1 - t) * t * islandCx + t * t * ax1;
          const jy = (1 - t) * (1 - t) * ay + 2 * (1 - t) * t * ctrlY + t * t * ay;
          const tx = 2 * (1 - t) * (islandCx - ax0) + 2 * t * (ax1 - islandCx);
          const ty = 2 * (1 - t) * (ctrlY - ay) + 2 * t * (ay - ctrlY);
          drawPlaneGlyph(fgCtx, jx, jy, Math.atan2(ty, tx), 0.78 * S, '#ffffff');

          // Bottom row: ● On Time (left) & 1h 24m (right)
          const row2Y = top + pillH - 28 * S;
          fgCtx.fillStyle = '#30d158';
          fgCtx.beginPath();
          fgCtx.arc(left + 30 * S, row2Y, 3.2 * S, 0, Math.PI * 2);
          fgCtx.fill();

          fgCtx.font = '600 ' + (11.5 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          fgCtx.textAlign = 'left';
          fgCtx.fillText('On Time', left + 40 * S, row2Y + 0.5 * S);

          fgCtx.fillStyle = 'rgba(248,250,252,0.78)';
          fgCtx.font = '600 ' + (12 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", monospace';
          fgCtx.textAlign = 'right';
          fgCtx.fillText('1h 24m', left + pillW - 26 * S, row2Y + 0.5 * S);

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
        const dockW = 340 * S;
        const dockH = 62 * S;
        const cx = w * 0.5;
        const cy = h * 0.52;
        const pad = 16 * S;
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
        const maxMag = Number(FORMA.params.magnify ?? 1.5);
        const lay = getLayout(w, h);
        const S = lay.S;

        // Smooth choreographed sweep across all 5 apps in idle
        const sweepIdx = (0.5 - 0.5 * Math.cos(elapsed * 1.65 + 0.35)) * (APPS.length - 1);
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
          const influence = Math.max(0, 1 - dist / (lay.slot * 1.75));
          const mag = 1 + (maxMag - 1) * (influence * influence);
          scaleSprings[i].set(mag);
          scaleSprings[i].step(dt);
          bounceSprings[i].set(0);
          bounceSprings[i].step(dt);
        }

        const focusedApp = APPS[focusedIdx];

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#ffffff';
          ctx.fillRect(0, 0, bw, bh);

          // Tight local focused-app ambient glow directly beneath the magnified icon
          const fx = FORMA.clamp(auraX.value, lay.startX, lay.startX + (APPS.length - 1) * lay.slot);
          const rgb = FORMA.hexToRgbNorm(focusedApp.aura);
          const rr = Math.round(rgb[0] * 255);
          const rg = Math.round(rgb[1] * 255);
          const rb = Math.round(rgb[2] * 255);
          const ag = ctx.createRadialGradient(fx, lay.cy + 10 * S, 4 * S, fx, lay.cy + 10 * S, 56 * S);
          ag.addColorStop(0, 'rgba(' + rr + ',' + rg + ',' + rb + ',' + (dark ? 0.34 : 0.24) + ')');
          ag.addColorStop(0.55, 'rgba(' + rr + ',' + rg + ',' + rb + ',' + (dark ? 0.10 : 0.07) + ')');
          ag.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = ag;
          ctx.fillRect(0, 0, bw, bh);
        });

        surface.render(
          [
            { x: lay.cx, y: lay.cy, w: lay.dockW, h: lay.dockH, r: 22 * S },
          ],
          {
            time: elapsed,
            dark,
            hitBoxes: [{ x: lay.cx - lay.dockW * 0.5, y: lay.cy - lay.dockH * 0.5 - 38 * S, w: lay.dockW, h: lay.dockH + 40 * S }],
            refract,
            smoothK: 0.022,
            bevelWidth: 0.032,
            dispersion: 0.004,
            blurRadius: 2.0,
            tintAlpha: dark ? 0.18 : 0.32,
            accent: focusedApp.aura,
            glowColor: focusedApp.aura,
            glowStrength: 0.035,
          }
        );

        // Foreground DPR2 crisp glass rim + 5 saturated iOS squircle icons leaping above rim
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        // Crisp specular dock rim
        fgCtx.beginPath();
        fgCtx.roundRect(lay.cx - lay.dockW * 0.5 + 1 * S, lay.cy - lay.dockH * 0.5 + 1 * S, lay.dockW - 2 * S, lay.dockH - 2 * S, 23 * S);
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.24)' : 'rgba(255,255,255,0.96)';
        fgCtx.lineWidth = 1.5 * S;
        fgCtx.stroke();

        // Draw non-focused icons first, then focused icon on top so it cleanly overlaps neighbors
        const order = [0, 1, 2, 3, 4].sort((a, b) => scaleSprings[a].value - scaleSprings[b].value);
        const baseIcon = 45 * S;

        for (const i of order) {
          const app = APPS[i];
          const sc = scaleSprings[i].value;
          const sz = baseIcon * sc;
          const ix = lay.startX + i * lay.slot;
          const lift = (sc - 1) * 32 * S;
          const iy = lay.cy - lift + bounceSprings[i].value * S * 0.4;
          const rad = sz * 0.25;

          fgCtx.save();
          fgCtx.translate(ix, iy);

          // Crisp physical elevation shadow for leaping icon
          fgCtx.shadowColor = dark ? 'rgba(0,0,0,0.55)' : 'rgba(15,23,42,' + (0.14 + (sc - 1) * 0.18).toFixed(2) + ')';
          fgCtx.shadowBlur = (8 + (sc - 1) * 20) * S;
          fgCtx.shadowOffsetY = (4 + (sc - 1) * 10) * S;

          const ig = fgCtx.createLinearGradient(0, -sz * 0.5, 0, sz * 0.5);
          ig.addColorStop(0, app.c1);
          ig.addColorStop(1, app.c2);
          fgCtx.beginPath();
          fgCtx.roundRect(-sz * 0.5, -sz * 0.5, sz, sz, rad);
          fgCtx.fillStyle = ig;
          fgCtx.fill();

          // Subtle glossy top highlight inside squircle
          fgCtx.shadowColor = 'transparent';
          const gloss = fgCtx.createLinearGradient(0, -sz * 0.5, 0, 0);
          gloss.addColorStop(0, 'rgba(255,255,255,0.34)');
          gloss.addColorStop(1, 'rgba(255,255,255,0)');
          fgCtx.fillStyle = gloss;
          fgCtx.fill();

          fgCtx.strokeStyle = 'rgba(255,255,255,0.38)';
          fgCtx.lineWidth = 1.1 * S;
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

      let normVal = 0.48;
      let dragging = false;
      let prevAng = 0;
      let angVel = 0;
      const valSpring = new FORMA.Spring(0.48, { stiffness: 200, damping: 20 });

      FORMA.onUpdate(({ reason }) => {
        if (reason === 'reset') {
          normVal = 0.48;
          valSpring.snap(0.48);
        }
      });

      function thermalHex(v) {
        // 0.0 (18°) -> #0088ff (blue), 0.45 (22°) -> #a855f7 (violet), 0.72 (23°) -> #e15b64 (coral), 1.0 (25°) -> #f59e0b (orange)
        const stops = [
          [0.0, [0, 122, 255]],
          [0.28, [37, 130, 246]],
          [0.50, [168, 85, 247]],
          [0.72, [226, 108, 78]],
          [1.0, [245, 152, 18]],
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
        return '#f59e0b';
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
          // Choreographed thermal stops matching REF cadence: 22° (violet) -> 23° (coral) -> 24° (amber) -> 20° (blue)
          const ph = elapsed % 4.4;
          let target = 0.54;
          if (ph < 0.62) target = 0.54;
          else if (ph < 1.42) target = 0.74;
          else if (ph < 2.28) target = 0.94;
          else if (ph < 3.72) target = 0.24;
          else target = 0.54;
          valSpring.set(target);
        }

        const v = FORMA.clamp(valSpring.step(dt), 0.04, 0.98);
        const thermalCol = thermalHex(v);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const knobR = 76 * S;
        const trackR = 88 * S;
        const startA = Math.PI * 0.75;
        const sweepA = Math.PI * 1.5;
        const curA = startA + v * sweepA;
        const tipX = cx + Math.cos(curA) * trackR;
        const tipY = cy + Math.sin(curA) * trackR;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#f4f5f8';
          ctx.fillRect(0, 0, bw, bh);
        });

        surface.render(
          [
            { x: cx, y: cy, r: knobR + 14 * S, circle: true },
          ],
          {
            time: elapsed,
            dark,
            refract,
            smoothK: 0.02,
            bevelWidth: 0.036,
            dispersion: 0.0044,
            blurRadius: 2.0,
            tintAlpha: dark ? 0.16 : 0.30,
            accent: thermalCol,
            glowColor: thermalCol,
            glowStrength: 0.13,
          }
        );

        // Foreground DPR2 crisp minimal thermal dial
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        // Inactive subtle outer track arc
        fgCtx.beginPath();
        fgCtx.arc(cx, cy, trackR, startA, startA + sweepA);
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.12)' : 'rgba(148,163,184,0.22)';
        fgCtx.lineWidth = 6 * S;
        fgCtx.lineCap = 'round';
        fgCtx.stroke();

        // Active glowing thermal progress arc
        fgCtx.save();
        fgCtx.beginPath();
        fgCtx.arc(cx, cy, trackR, startA, curA);
        fgCtx.strokeStyle = thermalCol;
        fgCtx.lineWidth = 6.5 * S;
        fgCtx.lineCap = 'round';
        fgCtx.shadowColor = thermalCol;
        fgCtx.shadowBlur = 10 * S;
        fgCtx.stroke();
        fgCtx.restore();

        // Elevated crisp white circular crystal knob body
        fgCtx.save();
        fgCtx.beginPath();
        fgCtx.arc(cx, cy, knobR, 0, Math.PI * 2);
        const kg = fgCtx.createLinearGradient(cx, cy - knobR, cx, cy + knobR);
        if (dark) {
          kg.addColorStop(0, 'rgba(38,40,48,0.95)');
          kg.addColorStop(1, 'rgba(22,24,30,0.98)');
        } else {
          kg.addColorStop(0, '#ffffff');
          kg.addColorStop(1, '#f4f6fa');
        }
        fgCtx.fillStyle = kg;
        fgCtx.shadowColor = dark ? 'rgba(0,0,0,0.55)' : 'rgba(15,23,42,0.12)';
        fgCtx.shadowBlur = 18 * S;
        fgCtx.shadowOffsetY = 6 * S;
        fgCtx.fill();
        fgCtx.shadowColor = 'transparent';
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.22)' : '#ffffff';
        fgCtx.lineWidth = 1.6 * S;
        fgCtx.stroke();
        fgCtx.restore();

        // Tiny top 12-o'clock indicator capsule with thermal hairline notch
        const notchY = cy - knobR + 15 * S;
        fgCtx.save();
        fgCtx.beginPath();
        fgCtx.roundRect(cx - 12 * S, notchY - 6 * S, 24 * S, 12 * S, 6 * S);
        fgCtx.fillStyle = dark ? 'rgba(255,255,255,0.12)' : '#ffffff';
        fgCtx.shadowColor = dark ? 'rgba(0,0,0,0.35)' : 'rgba(15,23,42,0.10)';
        fgCtx.shadowBlur = 6 * S;
        fgCtx.shadowOffsetY = 2 * S;
        fgCtx.fill();
        fgCtx.shadowColor = 'transparent';
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.2)' : 'rgba(15,23,42,0.06)';
        fgCtx.lineWidth = 1 * S;
        fgCtx.stroke();

        fgCtx.fillStyle = thermalCol;
        fgCtx.beginPath();
        fgCtx.roundRect(cx - 1.3 * S, notchY - 3.6 * S, 2.6 * S, 7.2 * S, 1.3 * S);
        fgCtx.fill();
        fgCtx.restore();

        // Small circular bead riding on tip of outer colored arc
        fgCtx.save();
        fgCtx.beginPath();
        fgCtx.arc(tipX, tipY, 6 * S, 0, Math.PI * 2);
        fgCtx.fillStyle = '#ffffff';
        fgCtx.shadowColor = dark ? 'rgba(0,0,0,0.45)' : 'rgba(15,23,42,0.18)';
        fgCtx.shadowBlur = 6 * S;
        fgCtx.fill();
        fgCtx.shadowColor = 'transparent';
        fgCtx.strokeStyle = thermalCol;
        fgCtx.lineWidth = 2 * S;
        fgCtx.stroke();
        fgCtx.restore();

        // Crisp centered integer temperature readout (18°..25°)
        const tempDeg = Math.round(18.5 + v * 6.0);
        fgCtx.fillStyle = dark ? '#f8fafc' : '#111111';
        fgCtx.font = '700 ' + (30 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
        fgCtx.textAlign = 'center';
        fgCtx.textBaseline = 'middle';
        fgCtx.fillText(tempDeg + '°', cx + 2 * S, cy + 2 * S);

        fgCtx.restore();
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
    summaryZh: '纯白画廊悬浮 3D 指针倾斜虹彩磨砂玻璃通行卡，内置流动的青绿与冰蓝全息光泽、脉动 NFC 非接图标、金属芯片与 3D 悬浮 Apple Pay Ready 胶囊。',
    summaryEn: '3D pointer-tilting frosted iridescent glass Spatial Pass card on a pure gallery stage with drifting holographic sheen, pulsing NFC glyph, metallic chip, and floating Apple Pay Ready pill.',
    tags: ['液态玻璃', '苹果风', '苹果灰'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: false,
    params: [
      { key: 'accent', labelZh: '钛金折射高光', labelEn: 'Sheen Accent', type: 'color', defaultValue: '#0091ff' },
      { key: 'tiltMax', labelZh: '最大倾角', labelEn: 'Max Tilt', type: 'range', defaultValue: 16, min: 6, max: 26, step: 1, unit: '°' },
      { key: 'cardLabel', labelZh: '卡面标题', labelEn: 'Pass Title', type: 'text', defaultValue: 'Spatial Pass' },
    ],
    designNotes: {
      intentZh: '以纯净白画廊背景、流动的冰蓝与薄荷全息镜面反光及 3D 分层悬浮的 Apple Pay 胶囊重现 visionOS 空间通行证质感。',
      intentEn: 'Pairs a pure gallery stage with drifting cyan-mint holographic glass sheen and a Z-elevated Apple Pay Ready pill.',
      useCasesZh: ['数字钱包通行证与会员实体卡', '硬件产品展示 3D 悬浮信息牌'],
      useCasesEn: ['Digital wallet pass and membership card', '3D floating hardware spec badge'],
      engineeringZh: ['双轴弹簧平滑阻尼驱动 rotateX/rotateY 与虹彩镜面坐标', '右上角 NFC 波纹周期性触发绿色感应光脉'],
      engineeringEn: ['Dual springs damp rotateX/rotateY and holographic gradient coordinates', 'Top-right NFC icon periodically pulses green for contactless readiness'],
    },
    html: `
      <div class="ti-scene" id="ti-scene">
        <div class="ti-wrap" id="ti-wrap">
          <div class="ti-aura" id="ti-aura"></div>
          <div class="ti-card" id="ti-card">
            <div class="ti-holo" id="ti-holo"></div>
            <div class="ti-sheen" id="ti-sheen"></div>
            <div class="ti-top">
              <div class="ti-brand">
                <div class="ti-logo">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M12 4L3.5 18.5h17L12 4z"/><path d="M8.5 14.5l3.5-5.5 3.5 5.5"/>
                  </svg>
                </div>
                <div class="ti-brand-txt">
                  <div class="ti-title" id="ti-title">Spatial Pass</div>
                  <div class="ti-sub">Member · 042</div>
                </div>
              </div>
              <div class="ti-nfc" id="ti-nfc">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                  <path d="M9 9a4.5 4.5 0 0 1 0 6"/><path d="M12.5 6.5a8 8 0 0 1 0 11"/><path d="M16 4a11.5 11.5 0 0 1 0 16"/>
                </svg>
              </div>
            </div>
            <div class="ti-mid">
              <div class="ti-chip">
                <span></span><span></span><span></span><span></span>
              </div>
            </div>
            <div class="ti-bot">
              <div class="ti-serial mono">VISION · TI</div>
            </div>
          </div>
          <div class="ti-pay" id="ti-pay">
            <span class="ti-pay-dot"></span>
            <span>Apple Pay · Ready</span>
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
        background: #ffffff;
      }
      [data-theme="dark"] .ti-scene {
        background: #050507;
      }
      .ti-wrap {
        position: relative;
        width: min(444px, calc(100vw - 48px));
        height: 266px;
        transform-style: preserve-3d;
        will-change: transform;
      }
      .ti-aura {
        position: absolute;
        inset: -16px -12px -24px -12px;
        border-radius: 42px;
        pointer-events: none;
        filter: blur(28px);
        opacity: 0.62;
        transform: translateZ(-24px);
      }
      .ti-card {
        position: relative;
        width: 100%;
        height: 100%;
        border-radius: 32px;
        padding: 26px 28px 24px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        background: linear-gradient(135deg, rgba(255,255,255,0.97) 0%, rgba(248,251,255,0.94) 50%, rgba(244,250,255,0.95) 100%);
        border: 1.8px solid rgba(255,255,255,0.98);
        box-shadow: 0 32px 64px -16px rgba(15,23,42,0.22), 0 12px 26px -8px rgba(15,23,42,0.10), inset 0 1.5px 0 #ffffff, inset 0 -1px 0 rgba(148,163,184,0.24);
        color: #1d1d1f;
        overflow: hidden;
      }
      [data-theme="dark"] .ti-card {
        background: linear-gradient(135deg, rgba(44,48,60,0.86) 0%, rgba(26,30,40,0.92) 52%, rgba(18,20,28,0.95) 100%);
        border: 1.5px solid rgba(255,255,255,0.22);
        box-shadow: 0 28px 54px -14px rgba(0,0,0,0.75), inset 0 1px 0 rgba(255,255,255,0.26);
        color: #f8fafc;
      }
      .ti-holo {
        position: absolute;
        inset: -25%;
        pointer-events: none;
        opacity: 0.72;
        filter: blur(18px);
      }
      .ti-sheen {
        position: absolute;
        inset: -35%;
        pointer-events: none;
        mix-blend-mode: overlay;
        opacity: 0.9;
      }
      .ti-top, .ti-mid, .ti-bot {
        position: relative;
        z-index: 2;
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .ti-brand {
        display: flex;
        align-items: center;
        gap: 14px;
      }
      .ti-logo {
        width: 44px;
        height: 44px;
        border-radius: 50%;
        background: rgba(59,130,246,0.12);
        border: 1.2px solid rgba(255,255,255,0.9);
        color: #1d4ed8;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 4px 10px rgba(37,99,235,0.12);
      }
      .ti-logo svg { width: 21px; height: 21px; }
      [data-theme="dark"] .ti-logo {
        background: rgba(0,145,255,0.18);
        border-color: rgba(255,255,255,0.2);
        color: #0091ff;
      }
      .ti-brand-txt {
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      .ti-title {
        font-size: 21px;
        font-weight: 700;
        letter-spacing: -0.02em;
        line-height: 1.15;
      }
      .ti-sub {
        font-size: 14px;
        font-weight: 500;
        opacity: 0.54;
      }
      .ti-nfc {
        color: #475569;
        transition: color 360ms ease, transform 360ms ease;
      }
      .ti-nfc svg { width: 26px; height: 26px; }
      [data-theme="dark"] .ti-nfc {
        color: rgba(248,250,252,0.72);
      }
      .ti-nfc.pulse {
        color: #22c55e;
        transform: scale(1.08);
      }
      .ti-chip {
        width: 46px;
        height: 32px;
        border-radius: 8px;
        background: linear-gradient(145deg, rgba(255,255,255,0.88), rgba(203,213,225,0.58) 55%, rgba(248,250,252,0.9));
        border: 1px solid rgba(148,163,184,0.44);
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 2.5px;
        padding: 4.5px;
      }
      [data-theme="dark"] .ti-chip {
        background: linear-gradient(145deg, rgba(148,163,184,0.35), rgba(71,85,105,0.35));
        border-color: rgba(255,255,255,0.2);
      }
      .ti-chip span {
        border-radius: 2.5px;
        border: 0.9px solid rgba(148,163,184,0.34);
      }
      .ti-serial {
        font-size: 12.5px;
        font-weight: 700;
        letter-spacing: 0.14em;
        opacity: 0.44;
      }
      .ti-pay {
        position: absolute;
        right: -12px;
        bottom: -10px;
        z-index: 6;
        transform: translateZ(32px);
        display: inline-flex;
        align-items: center;
        gap: 9px;
        padding: 11px 19px;
        border-radius: 999px;
        background: rgba(255,255,255,0.97);
        border: 1.2px solid rgba(255,255,255,1);
        box-shadow: 0 14px 30px -6px rgba(15,23,42,0.18), 0 4px 10px rgba(15,23,42,0.06);
        color: #1d1d1f;
        font-size: 14px;
        font-weight: 600;
        letter-spacing: -0.01em;
      }
      [data-theme="dark"] .ti-pay {
        background: rgba(30,34,44,0.96);
        border-color: rgba(255,255,255,0.2);
        color: #f8fafc;
        box-shadow: 0 14px 28px -6px rgba(0,0,0,0.65);
      }
      .ti-pay-dot {
        width: 9px;
        height: 9px;
        border-radius: 50%;
        background: #30d158;
        box-shadow: 0 0 9px rgba(48,209,88,0.65);
      }
    `,
    js: `
      const scene = document.getElementById('ti-scene');
      const wrap = document.getElementById('ti-wrap');
      const holo = document.getElementById('ti-holo');
      const sheen = document.getElementById('ti-sheen');
      const aura = document.getElementById('ti-aura');
      const nfc = document.getElementById('ti-nfc');
      const titleEl = document.getElementById('ti-title');
      const idle = FORMA.createIdleController(scene, 2400);

      const rx = new FORMA.Spring(0, { stiffness: 190, damping: 20 });
      const ry = new FORMA.Spring(0, { stiffness: 190, damping: 20 });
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

      FORMA.onUpdate(({ reason }) => {
        const txt = String(FORMA.params.cardLabel || 'Spatial Pass');
        titleEl.textContent = txt.slice(0, 22);
        if (reason === 'reset') {
          rx.snap(0);
          ry.snap(0);
          press.snap(1);
        }
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const maxDeg = Number(FORMA.params.tiltMax ?? 16);
        const accent = String(FORMA.params.accent || '#0091ff');
        const txt = String(FORMA.params.cardLabel || 'Spatial Pass');
        if (titleEl.textContent !== txt.slice(0, 22)) {
          titleEl.textContent = txt.slice(0, 22);
        }

        if (idle.idle) {
          ry.set(Math.sin(elapsed * 1.1) * maxDeg * 0.68);
          rx.set(Math.cos(elapsed * 0.82) * maxDeg * 0.5);
        }

        const curRx = rx.step(dt);
        const curRy = ry.step(dt);
        const sc = press.step(dt);

        wrap.style.transform = 'rotateX(' + curRx.toFixed(2) + 'deg) rotateY(' + curRy.toFixed(2) + 'deg) scale(' + sc.toFixed(4) + ')';

        const nx = curRy / Math.max(1, maxDeg);
        const ny = -curRx / Math.max(1, maxDeg);
        const gx1 = 18 + nx * 18;
        const gy1 = 50 + ny * 18;
        const gx2 = 76 - nx * 18;
        const gy2 = 34 - ny * 16;

        holo.style.background =
          'radial-gradient(circle at ' + gx1.toFixed(1) + '% ' + gy1.toFixed(1) + '%, rgba(0,145,255,0.44) 0%, transparent 44%),' +
          'radial-gradient(circle at ' + gx2.toFixed(1) + '% ' + gy2.toFixed(1) + '%, rgba(110,231,183,0.34) 0%, transparent 42%),' +
          'linear-gradient(' + (118 + nx * 16).toFixed(1) + 'deg, transparent 26%, rgba(255,255,255,0.68) 46%, rgba(186,230,253,0.30) 54%, transparent 72%)';

        sheen.style.background =
          'linear-gradient(' + (122 + nx * 20).toFixed(1) + 'deg, transparent 32%, rgba(255,255,255,0.78) 49%, rgba(255,255,255,0.16) 57%, transparent 70%),' +
          'radial-gradient(circle at ' + (50 + nx * 36).toFixed(1) + '% ' + (50 + ny * 36).toFixed(1) + '%, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.22) 28%, transparent 62%)';

        aura.style.background =
          'radial-gradient(circle at ' + gx1.toFixed(1) + '% 52%, rgba(96,165,250,0.38), transparent 58%),' +
          'radial-gradient(circle at ' + gx2.toFixed(1) + '% 42%, rgba(0,145,255,0.24), transparent 56%)';

        // Periodic green contactless NFC readiness pulse (active early like REF t=0.45-1.3s)
        const nfcBeat = (elapsed % 3.6) < 1.55;
        nfc.classList.toggle('pulse', nfcBeat);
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
    summaryZh: '双层浮雕晶透 macOS 液态玻璃分栏窗口，独立左右白玻面板间悬浮垂直玻璃拖拽胶囊，折叠为图标轨时右侧 Design Library 自动重排为三列卡片网格。',
    summaryEn: 'Double-bezel crystal macOS Liquid Glass split window with a floating vertical pill drag handle; collapsing the sidebar smoothly reflows Design Library cards from 2 to 3 columns.',
    tags: ['液态玻璃', '苹果风'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: false,
    params: [
      { key: 'accent', labelZh: '拖拽柄高亮', labelEn: 'Handle Accent', type: 'color', defaultValue: '#0088ff' },
      { key: 'snapStrength', labelZh: '磁吸强度', labelEn: 'Snap Strength', type: 'range', defaultValue: 0.78, min: 0.2, max: 0.95, step: 0.05 },
      { key: 'glassBlur', labelZh: '毛玻璃模糊', labelEn: 'Glass Blur', type: 'range', defaultValue: 20, min: 6, max: 32, step: 2, unit: 'px' },
    ],
    designNotes: {
      intentZh: '构建 macOS 26 液态玻璃双层浮岛分栏窗口：独立悬浮的侧边栏与主画布、居中竖直玻璃拖拽柄及响应折叠的三列重排网格。',
      intentEn: 'Captures the macOS 26 floating double-pane Liquid Glass split window with an independent vertical pill handle and adaptive 2/3-column grid reflow.',
      useCasesZh: ['桌面端多栏工作台与设计资源库', 'IDE/设计工具侧边检查器拖拽分隔线'],
      useCasesEn: ['Desktop split-view workspace and design library', 'IDE and design inspector resizable divider'],
      engineeringZh: ['setPointerCapture 保障高速拖拽不丢焦并磁吸停靠', '侧边栏收窄至图标轨时自动隐藏文字并将卡片网格重排为三列'],
      engineeringEn: ['setPointerCapture with magnetic width detents', 'Collapsing into rail mode fades labels and reveals a 3-column bento layout'],
    },
    html: `
      <div class="mac-stage" id="mac-stage">
        <div class="mac-shell" id="mac-win">
          <aside class="mac-side" id="mac-side">
            <div class="mac-lights">
              <span class="dot r"></span><span class="dot y"></span><span class="dot g"></span>
            </div>
            <nav class="mac-nav">
              <div class="nav-row" data-idx="0">
                <svg class="nv-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5v4.5l3 1.8"/></svg>
                <span class="lbl">Recents</span>
              </div>
              <div class="nav-row active" data-idx="1">
                <svg class="nv-ic" viewBox="0 0 24 24" fill="currentColor"><rect x="4" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.6"/></svg>
                <span class="lbl">Library</span>
              </div>
              <div class="nav-row" data-idx="2">
                <svg class="nv-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 7.5a2 2 0 0 1 2-2h4.2l2 2.2h6.8a2 2 0 0 1 2 2v7.8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/></svg>
                <span class="lbl">Shared</span>
              </div>
              <div class="nav-row" data-idx="3">
                <svg class="nv-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="4.5" width="17" height="4" rx="1.2"/><path d="M5.5 8.5v9.5a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V8.5"/><path d="M9.5 13h5"/></svg>
                <span class="lbl">Archive</span>
              </div>
            </nav>
          </aside>

          <div class="mac-handle" id="mac-handle" title="Drag to resize">
            <div class="handle-capsule">
              <div class="handle-line"></div>
            </div>
          </div>

          <main class="mac-main" id="mac-main">
            <div class="main-head">
              <div class="main-title">Design Library</div>
              <div class="sync-pill">Synced</div>
            </div>
            <div class="hero-card">
              <div class="hero-ic">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="#ffffff"><path d="M12 3.5L20.5 12 12 20.5 3.5 12 12 3.5z"/></svg>
              </div>
              <div class="hero-lines">
                <div class="hl dark"></div>
                <div class="hl mid"></div>
                <div class="hl blue"></div>
              </div>
            </div>
            <div class="main-grid" id="main-grid">
              <div class="mini-card">
                <div class="mc-top"><span class="mc-dot"></span></div>
                <div class="mc-line"></div>
                <div class="mc-line short"></div>
              </div>
              <div class="mini-card">
                <div class="mc-top"><span class="mc-dot"></span></div>
                <div class="mc-line"></div>
                <div class="mc-line short"></div>
              </div>
              <div class="mini-card extra-card">
                <div class="mc-top"><span class="mc-dot"></span></div>
                <div class="mc-line"></div>
                <div class="mc-line short"></div>
              </div>
            </div>
          </main>
        </div>
      </div>
    `,
    css: `
      .mac-stage {
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        background: #f4f5f8;
      }
      [data-theme="dark"] .mac-stage {
        background: #050507;
      }
      .mac-shell {
        width: min(532px, calc(100vw - 32px));
        height: 304px;
        padding: 13px;
        border-radius: 32px;
        display: flex;
        align-items: stretch;
        background: linear-gradient(180deg, rgba(238,244,254,0.92), rgba(224,234,248,0.88));
        border: 2px solid rgba(255,255,255,0.98);
        box-shadow: 0 26px 56px -18px rgba(37,99,235,0.16), 0 12px 26px -10px rgba(15,23,42,0.14), inset 0 1.5px 2px #ffffff, inset 0 -2px 6px rgba(148,163,184,0.18);
        backdrop-filter: blur(20px) saturate(160%);
        -webkit-backdrop-filter: blur(20px) saturate(160%);
      }
      [data-theme="dark"] .mac-shell {
        background: linear-gradient(180deg, rgba(30,34,46,0.9), rgba(20,22,30,0.92));
        border-color: rgba(255,255,255,0.16);
        box-shadow: 0 28px 56px -16px rgba(0,0,0,0.75);
      }
      .mac-side {
        width: 162px;
        flex-shrink: 0;
        padding: 16px 11px 14px;
        border-radius: 22px;
        display: flex;
        flex-direction: column;
        gap: 16px;
        background: linear-gradient(180deg, rgba(255,255,255,0.97), rgba(248,250,254,0.94));
        border: 1px solid rgba(255,255,255,0.98);
        box-shadow: 0 8px 22px -8px rgba(15,23,42,0.10);
        overflow: hidden;
      }
      [data-theme="dark"] .mac-side {
        background: rgba(28,31,40,0.94);
        border-color: rgba(255,255,255,0.12);
      }
      .mac-lights {
        display: flex;
        gap: 6px;
        padding-left: 5px;
      }
      .dot { width: 9px; height: 9px; border-radius: 50%; display: inline-block; flex-shrink: 0; }
      .dot.r { background: #ff5f57; }
      .dot.y { background: #febc2e; }
      .dot.g { background: #28c840; }
      .mac-nav {
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .nav-row {
        height: 41px;
        border-radius: 13px;
        padding: 0 12px;
        display: flex;
        align-items: center;
        gap: 10px;
        font-size: 13.5px;
        font-weight: 500;
        color: #334155;
        white-space: nowrap;
        cursor: pointer;
        transition: background-color 180ms ease, color 180ms ease, padding 180ms ease;
      }
      [data-theme="dark"] .nav-row { color: rgba(248,250,252,0.72); }
      .nav-row.active {
        background: var(--accent, #0088ff);
        color: #ffffff;
        font-weight: 600;
        box-shadow: 0 6px 14px -4px rgba(0,136,255,0.45);
      }
      .nv-ic {
        width: 15px;
        height: 15px;
        flex-shrink: 0;
        opacity: 0.85;
      }
      .nav-row.active .nv-ic { opacity: 1; }
      .lbl { transition: opacity 150ms ease; }
      .mac-side.collapsed .lbl { opacity: 0; width: 0; overflow: hidden; }
      .mac-side.collapsed .nav-row { padding: 0; justify-content: center; gap: 0; }
      .mac-side.collapsed .mac-lights { padding-left: 0; justify-content: center; gap: 5px; }
      .mac-handle {
        width: 18px;
        flex-shrink: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: col-resize;
        touch-action: none;
      }
      .handle-capsule {
        width: 11px;
        height: 46px;
        border-radius: 99px;
        background: rgba(255,255,255,0.96);
        border: 1px solid rgba(255,255,255,1);
        box-shadow: 0 6px 14px -4px rgba(15,23,42,0.16);
        display: flex;
        align-items: center;
        justify-content: center;
        transition: transform 160ms ease, box-shadow 160ms ease;
      }
      [data-theme="dark"] .handle-capsule {
        background: rgba(48,52,64,0.95);
        border-color: rgba(255,255,255,0.2);
      }
      .handle-line {
        width: 2.5px;
        height: 22px;
        border-radius: 99px;
        background: #94a3b8;
        transition: background-color 160ms ease;
      }
      .mac-handle:hover .handle-capsule, .mac-handle.dragging .handle-capsule {
        transform: scale(1.08);
        box-shadow: 0 8px 18px -4px rgba(0,136,255,0.32);
      }
      .mac-handle:hover .handle-line, .mac-handle.dragging .handle-line {
        background: var(--accent, #0088ff);
      }
      .mac-main {
        flex: 1;
        min-width: 0;
        padding: 15px 16px 14px;
        border-radius: 20px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 10px;
        background: linear-gradient(180deg, rgba(255,255,255,0.97), rgba(248,250,254,0.93));
        border: 1px solid rgba(255,255,255,0.98);
        box-shadow: 0 8px 20px -8px rgba(15,23,42,0.09);
      }
      [data-theme="dark"] .mac-main {
        background: rgba(24,27,36,0.94);
        border-color: rgba(255,255,255,0.12);
      }
      .main-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }
      .main-title {
        font-size: 16px;
        font-weight: 700;
        color: #111827;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      [data-theme="dark"] .main-title { color: #f8fafc; }
      .sync-pill {
        font-size: 10.5px;
        font-weight: 600;
        padding: 4px 10px;
        border-radius: 99px;
        background: rgba(59,130,246,0.12);
        color: var(--accent, #0088ff);
        flex-shrink: 0;
      }
      .hero-card {
        padding: 12px 14px;
        border-radius: 15px;
        background: rgba(241,246,255,0.72);
        border: 1px solid rgba(191,219,254,0.45);
        display: flex;
        align-items: center;
        gap: 13px;
      }
      [data-theme="dark"] .hero-card {
        background: rgba(255,255,255,0.05);
        border-color: rgba(255,255,255,0.1);
      }
      .hero-ic {
        width: 42px;
        height: 42px;
        border-radius: 12px;
        flex-shrink: 0;
        background: linear-gradient(145deg, #0091ff, var(--accent, #0088ff));
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 6px 14px -4px rgba(0,136,255,0.4);
      }
      .hero-lines {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .hl { height: 6px; border-radius: 99px; }
      .hl.dark { width: 62%; background: #334155; }
      [data-theme="dark"] .hl.dark { background: rgba(248,250,252,0.72); }
      .hl.mid { width: 88%; background: #cbd5e1; }
      [data-theme="dark"] .hl.mid { background: rgba(255,255,255,0.18); }
      .hl.blue { width: 52%; background: #93c5fd; }
      .main-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 10px;
      }
      .main-grid.three-col {
        grid-template-columns: repeat(3, 1fr);
      }
      .mini-card {
        padding: 8px;
        border-radius: 13px;
        background: #ffffff;
        border: 1px solid rgba(226,232,240,0.85);
        display: flex;
        flex-direction: column;
        gap: 6px;
        box-shadow: 0 2px 6px rgba(15,23,42,0.03);
      }
      [data-theme="dark"] .mini-card {
        background: rgba(255,255,255,0.04);
        border-color: rgba(255,255,255,0.1);
      }
      .extra-card { display: none; }
      .main-grid.three-col .extra-card { display: flex; }
      .mc-top {
        height: 24px;
        border-radius: 7px;
        background: rgba(219,234,254,0.68);
        padding: 5px 6px;
        display: flex;
        align-items: flex-start;
      }
      [data-theme="dark"] .mc-top { background: rgba(0,145,255,0.16); }
      .mc-dot {
        width: 5px;
        height: 5px;
        border-radius: 50%;
        background: var(--accent, #0088ff);
      }
      .mc-line { height: 5px; border-radius: 99px; background: #64748b; width: 74%; }
      [data-theme="dark"] .mc-line { background: rgba(248,250,252,0.45); }
      .mc-line.short { width: 48%; background: #cbd5e1; }
      [data-theme="dark"] .mc-line.short { background: rgba(255,255,255,0.18); }
    `,
    js: `
      const winEl = document.getElementById('mac-win');
      const sideEl = document.getElementById('mac-side');
      const handleEl = document.getElementById('mac-handle');
      const gridEl = document.getElementById('main-grid');
      const navRows = Array.from(winEl.querySelectorAll('.nav-row'));
      const idle = FORMA.createIdleController(winEl, 2500);

      const DETENTS = [68, 162, 198];
      let dragging = false;
      let startX = 0;
      let startW = 162;
      let detentIdx = 1;
      const wSpring = new FORMA.Spring(162, { stiffness: 260, damping: 24 });

      FORMA.onUpdate(({ reason }) => {
        if (reason === 'reset') {
          detentIdx = 1;
          wSpring.snap(162);
        }
      });

      navRows.forEach((row) => {
        row.addEventListener('click', (e) => {
          e.stopPropagation();
          idle.markInput();
          navRows.forEach((r) => r.classList.remove('active'));
          row.classList.add('active');
        });
      });

      winEl.addEventListener('pointerdown', (e) => {
        if (e.target.closest('.nav-row')) return;
        idle.markInput();
        dragging = true;
        handleEl.classList.add('dragging');
        startX = e.clientX;
        startW = wSpring.value;
      });
      window.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const raw = FORMA.clamp(startW + (e.clientX - startX), 54, 198);
        const snap = Number(FORMA.params.snapStrength ?? 0.78);
        wSpring.set(FORMA.magneticSnap(raw, DETENTS, 16, snap));
      });
      window.addEventListener('pointerup', (e) => {
        if (!dragging) return;
        dragging = false;
        handleEl.classList.remove('dragging');
        if (Math.abs(e.clientX - startX) < 6) {
          detentIdx = (detentIdx + 1) % DETENTS.length;
          wSpring.set(DETENTS[detentIdx]);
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

      FORMA.createLoop(({ dt, elapsed }) => {
        const blur = Number(FORMA.params.glassBlur ?? 20);
        const accent = String(FORMA.params.accent || '#0088ff');
        winEl.style.setProperty('--accent', accent);
        winEl.style.backdropFilter = 'blur(' + blur + 'px) saturate(160%)';
        winEl.style.webkitBackdropFilter = 'blur(' + blur + 'px) saturate(160%)';

        if (idle.idle) {
          // Choreographed expand -> collapse to icon rail (3-col reflow) -> expand
          const ph = elapsed % 5.4;
          if (ph < 1.15) wSpring.set(162);
          else if (ph < 3.45) wSpring.set(68);
          else wSpring.set(162);
        }

        const cw = wSpring.step(dt);
        sideEl.style.width = cw.toFixed(1) + 'px';
        const isCollapsed = cw < 118;
        sideEl.classList.toggle('collapsed', isCollapsed);
        gridEl.classList.toggle('three-col', isCollapsed);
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
      const scrubSpring = new FORMA.Spring(0.0, { stiffness: 250, damping: 24 });

      FORMA.onUpdate(({ reason }) => {
        if (reason === 'reset') {
          scrubSpring.snap(0.0);
        }
      });

      function setFromClientX(clientX) {
        const r = canvas.getBoundingClientRect();
        const S = Math.min(r.width / 580, r.height / 380);
        const capW = 308 * S;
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
        if (!dragging) return;
        setFromClientX(e.clientX);
      });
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
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.06)' : '#f1f5f9';
          ctx.fill();
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.18)' : '#cbd5e1';
          ctx.setLineDash([3 * S, 3 * S]);
          ctx.lineWidth = 1.1 * S;
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.beginPath();
          ctx.moveTo(bx + 8 * S, by + 8 * S);
          ctx.lineTo(bx + leftW - 8 * S, by + bh - 8 * S);
          ctx.moveTo(bx + leftW - 8 * S, by + 8 * S);
          ctx.lineTo(bx + 8 * S, by + bh - 8 * S);
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.10)' : 'rgba(148,163,184,0.28)';
          ctx.lineWidth = 0.9 * S;
          ctx.stroke();
        } else if (idx === 1) {
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.08)' : '#f3f4f6';
          ctx.fill();
          ctx.fillStyle = dark ? '#f8fafc' : '#111827';
          ctx.font = '700 ' + (23 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('Aa', bx + leftW * 0.5, by + bh * 0.42);
          ctx.fillStyle = dark ? 'rgba(248,250,252,0.5)' : '#6b7280';
          ctx.font = '500 ' + (8 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          ctx.fillText('SF Pro · 600', bx + leftW * 0.5, by + bh * 0.78);
        } else if (idx === 2) {
          const cg = ctx.createLinearGradient(bx, by, bx + leftW, by + bh);
          cg.addColorStop(0, '#334155');
          cg.addColorStop(1, '#2563eb');
          ctx.fillStyle = cg;
          ctx.fill();
          const dots = ['#fbbf24', '#fb7185', '#0091ff'];
          for (let k = 0; k < 3; k++) {
            ctx.beginPath();
            ctx.arc(bx + leftW * (0.28 + k * 0.22), by + bh * 0.5, 8 * S, 0, Math.PI * 2);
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

        const barCol = idx <= 1 ? '#94a3b8' : (idx === 2 ? '#f59e0b' : '#3b82f6');
        const barHs = [0.38, 0.72, 0.52, 0.88, 0.62];
        for (let b = 0; b < 5; b++) {
          const bhPx = (botH - 10 * S) * barHs[b];
          ctx.fillStyle = barCol;
          ctx.beginPath();
          ctx.roundRect(rx + 7 * S + b * 7.5 * S, botY + botH - 5 * S - bhPx, 4 * S, bhPx, 2 * S);
          ctx.fill();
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
          // Choreographed evolution matching REF cadence: v1 -> v2 -> v3 -> v4 -> v5
          const ph = elapsed % 4.6;
          if (ph < 0.65) scrubSpring.set(0.0);
          else if (ph < 1.65) scrubSpring.set(0.25);
          else if (ph < 2.75) scrubSpring.set(0.5);
          else if (ph < 3.75) scrubSpring.set(0.75);
          else scrubSpring.set(1.0);
        }

        const p = FORMA.clamp(scrubSpring.step(dt), 0, 1);
        const snapIdx = FORMA.clamp(Math.round(p * 4), 0, 4);
        const curV = VERSIONS[snapIdx];

        const cx = w * 0.5;
        const cardW = 316 * S;
        const cardH = 124 * S;
        const cardY = h * 0.39;
        const capW = 316 * S;
        const capH = 30 * S;
        const capY = cardY + cardH * 0.5 + 42 * S;

        const padX = 28 * S;
        const trackLeft = cx - capW * 0.5 + padX;
        const trackSpan = capW - padX * 2;
        const playheadX = trackLeft + p * trackSpan;
        const stretchX = 1 + Math.min(0.24, Math.abs(scrubSpring.velocity) * 0.14);
        const knobW = 54 * S;
        const knobH = 36 * S;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#ffffff';
          ctx.fillRect(0, 0, bw, bh);

          // Recessed neutral frosted gray timeline track pill
          ctx.save();
          ctx.beginPath();
          ctx.roundRect(cx - capW * 0.5, capY - capH * 0.5, capW, capH, capH * 0.5);
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.08)' : 'rgba(120,124,136,0.12)';
          ctx.fill();
          ctx.restore();
        });

        surface.render(
          [
            { x: cx, y: cardY, w: cardW, h: cardH, r: 22 * S },
            { x: playheadX, y: capY, w: knobW, h: knobH, r: knobH * 0.5, stretchX },
          ],
          {
            time: elapsed,
            dark,
            hitBoxes: [{ x: cx - capW * 0.5, y: capY - capH * 0.5, w: capW, h: capH }],
            refract,
            smoothK: 0.012,
            bevelWidth: 0.028,
            dispersion: 0.0038,
            blurRadius: 1.9,
            tintAlpha: dark ? 0.16 : 0.30,
            accent: curV.col,
            glowColor: curV.col,
            glowStrength: snapIdx <= 1 ? 0.025 : 0.055,
          }
        );

        // Foreground DPR2 crisp snapshot artboard + timeline scrub capsule
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        // --- Top Snapshot Preview Card ---
        const cLeft = cx - cardW * 0.5;
        const cTop = cardY - cardH * 0.5;
        fgCtx.beginPath();
        fgCtx.roundRect(cLeft + 1 * S, cTop + 1 * S, cardW - 2 * S, cardH - 2 * S, 21 * S);
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.98)';
        fgCtx.lineWidth = 1.4 * S;
        fgCtx.stroke();

        // Header dot + version title + timestamp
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

        // Live evolving mini artboard inside top card
        drawSnapshotArtboard(fgCtx, snapIdx, cLeft, cTop, cardW, cardH, S, dark);

        // --- Bottom Recessed Timeline Rail ---
        const railY = capY - 2 * S;
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.14)' : 'rgba(148,163,184,0.28)';
        fgCtx.lineWidth = 2.2 * S;
        fgCtx.lineCap = 'round';
        fgCtx.beginPath();
        fgCtx.moveTo(trackLeft, railY);
        fgCtx.lineTo(trackLeft + trackSpan, railY);
        fgCtx.stroke();

        fgCtx.strokeStyle = curV.col;
        fgCtx.beginPath();
        fgCtx.moveTo(trackLeft, railY);
        fgCtx.lineTo(playheadX, railY);
        fgCtx.stroke();

        // 5 stop dots + v1..v5 micro labels
        for (let i = 0; i < 5; i++) {
          const sx = trackLeft + STOPS[i] * trackSpan;
          const passed = STOPS[i] <= p + 0.01;
          fgCtx.fillStyle = passed ? curV.col : (dark ? 'rgba(255,255,255,0.28)' : '#cbd5e1');
          fgCtx.beginPath();
          fgCtx.arc(sx, railY, 2.6 * S, 0, Math.PI * 2);
          fgCtx.fill();

          if (Math.abs(sx - playheadX) > 22 * S) {
            fgCtx.fillStyle = dark ? 'rgba(248,250,252,0.45)' : '#8e8e93';
            fgCtx.font = '500 ' + (8.5 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
            fgCtx.textAlign = 'center';
            fgCtx.textBaseline = 'middle';
            fgCtx.fillText(VERSIONS[i].id, sx, capY + 9.5 * S);
          }
        }

        // Elevated crystal playhead pill lens with colored dot + version id
        const drawW = knobW * stretchX;
        const drawH = knobH / Math.sqrt(stretchX);
        fgCtx.save();
        fgCtx.beginPath();
        fgCtx.roundRect(playheadX - drawW * 0.5, capY - drawH * 0.5, drawW, drawH, drawH * 0.5);
        const kg = fgCtx.createLinearGradient(playheadX, capY - drawH * 0.5, playheadX, capY + drawH * 0.5);
        if (dark) {
          kg.addColorStop(0, 'rgba(42,46,58,0.95)');
          kg.addColorStop(1, 'rgba(26,28,36,0.92)');
        } else {
          kg.addColorStop(0, '#ffffff');
          kg.addColorStop(1, 'rgba(248,250,252,0.92)');
        }
        fgCtx.fillStyle = kg;
        fgCtx.shadowColor = dark ? 'rgba(0,0,0,0.48)' : 'rgba(15,23,42,0.14)';
        fgCtx.shadowBlur = 12 * S;
        fgCtx.shadowOffsetY = 3 * S;
        fgCtx.fill();
        fgCtx.shadowColor = 'transparent';
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.34)' : '#ffffff';
        fgCtx.lineWidth = 1.4 * S;
        fgCtx.stroke();

        // Colored dot + crisp version label inside playhead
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
