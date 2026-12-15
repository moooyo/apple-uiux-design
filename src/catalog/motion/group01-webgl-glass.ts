import type { ComponentItem } from '../../engine/types';

export const MOTION_GROUP_01: ComponentItem[] = [
  // 1. motion-liquid-dock
  {
    slug: 'motion-liquid-dock',
    section: 'motion',
    group: 'webgl-glass',
    titleZh: '液态玻璃悬浮 Dock',
    titleEn: 'Liquid Glass Floating Dock',
    summaryZh: 'WebGL2 凸面 SDF 液态透镜随指针在 Dock 图标间丝滑游走，带速度拉伸与图标微弹。',
    summaryEn: 'WebGL2 convex SDF lens gliding fluidly across dock icons on pointer sweep.',
    tags: ['WebGL2', '液态玻璃', '光学材质'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'refract', labelZh: '折射强度', labelEn: 'Refraction', type: 'range', defaultValue: 0.052, min: 0.02, max: 0.09, step: 0.002 },
      { key: 'dispersion', labelZh: '色散边缘', labelEn: 'Dispersion', type: 'range', defaultValue: 0.01, min: 0.002, max: 0.02, step: 0.001 },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 260, min: 140, max: 440, step: 10 },
    ],
    html: `<canvas id="cv" class="dock-cv"></canvas>`,
    css: `.dock-cv { width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; }`,
    js: `
      const canvas = document.getElementById('cv');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2200);

      const icons = [
        { name: 'Finder', c1: '#007aff', c2: '#5ac8fa', glyph: '□' },
        { name: 'Photos', c1: '#ff9500', c2: '#ff3b30', glyph: '✦' },
        { name: 'Music', c1: '#ff2d55', c2: '#ff6482', glyph: '♪' },
        { name: 'Notes', c1: '#ffcc00', c2: '#ff9500', glyph: '≡' },
        { name: 'Mail', c1: '#0a84ff', c2: '#64d2ff', glyph: '✉' },
        { name: 'Settings', c1: '#636366', c2: '#aeaeb2', glyph: '◎' },
      ];
      const posSpring = new FORMA.Spring(2, { stiffness: 260, damping: 22 });

      function updateIdx(e) {
        const rect = canvas.getBoundingClientRect();
        const dockW = Math.min(410, rect.width * 0.84);
        const left = (rect.width - dockW) * 0.5 + 16;
        const inner = dockW - 32;
        const t = FORMA.clamp((e.clientX - rect.left - left) / inner, 0, 1);
        posSpring.set(t * (icons.length - 1));
        idle.markInput();
      }
      canvas.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' || e.buttons > 0) updateIdx(e); });
      canvas.addEventListener('pointerdown', updateIdx);
      window.addEventListener('resize', () => surface.resize());
      FORMA.onUpdate(({ params }) => { posSpring.stiffness = Number(params.stiffness) || 260; });

      FORMA.createLoop(({ dt, elapsed }) => {
        surface.resize();
        const w = surface.width, h = surface.height;
        const dark = FORMA.theme === 'dark';

        if (idle.idle) {
          posSpring.set((Math.sin(elapsed * 0.95) * 0.5 + 0.5) * (icons.length - 1));
        }
        const p = posSpring.step(dt);
        const cx = w * 0.5, cy = h * 0.5 + 10;
        const dockW = Math.min(412, w * 0.84);
        const dockH = 82;
        const left = cx - dockW * 0.5;
        const slotW = (dockW - 28) / icons.length;
        const activeIcon = icons[Math.round(FORMA.clamp(p, 0, icons.length - 1))];

        surface.bakeBackground((ctx, bw, bh) => {
          const g = ctx.createLinearGradient(0, 0, bw, bh);
          if (dark) { g.addColorStop(0, '#070910'); g.addColorStop(1, '#101624'); }
          else { g.addColorStop(0, '#edf2f9'); g.addColorStop(1, '#e2e9f5'); }
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, bw, bh);

          // Soft wallpaper color orbs
          const orb1 = ctx.createRadialGradient(cx - 110, cy - 60, 10, cx - 110, cy - 60, 160);
          orb1.addColorStop(0, dark ? 'rgba(10,132,255,0.28)' : 'rgba(0,122,255,0.16)');
          orb1.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = orb1;
          ctx.fillRect(0, 0, bw, bh);

          const orb2 = ctx.createRadialGradient(cx + 120, cy + 40, 10, cx + 120, cy + 40, 150);
          orb2.addColorStop(0, dark ? 'rgba(175,82,222,0.22)' : 'rgba(255,45,85,0.12)');
          orb2.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = orb2;
          ctx.fillRect(0, 0, bw, bh);

          // Active app label pill above dock
          ctx.fillStyle = dark ? '#f5f5f7' : '#111111';
          ctx.font = '600 13px -apple-system, sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(activeIcon.name, left + 14 + slotW * (p + 0.5), cy - dockH * 0.5 - 24);

          // Dock container
          ctx.save();
          ctx.shadowColor = dark ? 'rgba(0,0,0,0.52)' : 'rgba(15,23,42,0.12)';
          ctx.shadowBlur = 30;
          ctx.shadowOffsetY = 14;
          ctx.beginPath();
          ctx.roundRect(left, cy - dockH * 0.5, dockW, dockH, 26);
          ctx.fillStyle = dark ? 'rgba(26,28,36,0.82)' : 'rgba(255,255,255,0.78)';
          ctx.fill();
          ctx.restore();

          ctx.beginPath();
          ctx.roundRect(left, cy - dockH * 0.5, dockW, dockH, 26);
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.9)';
          ctx.lineWidth = 1.2;
          ctx.stroke();

          // Dock icons
          icons.forEach((ic, i) => {
            const ix = left + 14 + slotW * (i + 0.5);
            const prox = Math.max(0, 1 - Math.abs(i - p) * 0.85);
            const lift = prox * 6;
            const sz = 44 + prox * 6;
            const ig = ctx.createLinearGradient(ix - sz * 0.5, cy - lift - sz * 0.5, ix + sz * 0.5, cy - lift + sz * 0.5);
            ig.addColorStop(0, ic.c1);
            ig.addColorStop(1, ic.c2);

            ctx.beginPath();
            ctx.roundRect(ix - sz * 0.5, cy - lift - sz * 0.5, sz, sz, 13);
            ctx.fillStyle = ig;
            ctx.fill();

            ctx.fillStyle = '#ffffff';
            ctx.font = '700 20px -apple-system, sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(ic.glyph, ix, cy - lift + 1);

            if (prox > 0.5) {
              ctx.beginPath();
              ctx.arc(ix, cy + dockH * 0.5 - 8, 2.5, 0, Math.PI * 2);
              ctx.fillStyle = dark ? '#ffffff' : '#111111';
              ctx.fill();
            }
          });
        });

        const lensX = left + 14 + slotW * (p + 0.5);
        const stretch = 1 + Math.min(Math.abs(posSpring.velocity) * 0.032, 0.28);
        surface.render(
          [{ x: lensX, y: cy - 3, w: 66, h: 66, r: 22, stretchX: stretch, circle: false }],
          {
            time: elapsed,
            dark,
            refract: Number(FORMA.params.refract) || 0.052,
            dispersion: Number(FORMA.params.dispersion) || 0.01,
            tintAlpha: dark ? 0.12 : 0.11,
            accent: activeIcon.c1,
          }
        );
      });
    `,
  },

  // 2. motion-segmented-capsule
  {
    slug: 'motion-segmented-capsule',
    section: 'motion',
    group: 'webgl-glass',
    titleZh: '液态玻璃分段胶囊',
    titleEn: 'Liquid Glass Segmented Capsule',
    summaryZh: '带有 RGB 物理色散与速度果冻拉伸的 WebGL2 液态玻璃分段控制胶囊。',
    summaryEn: 'Segmented control with RGB-dispersed refractive WebGL2 slider thumb.',
    tags: ['WebGL2', '液态玻璃', '微交互'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'refract', labelZh: '折射强度', labelEn: 'Refraction', type: 'range', defaultValue: 0.05, min: 0.02, max: 0.085, step: 0.002 },
      { key: 'dispersion', labelZh: 'RGB 色散', labelEn: 'RGB Dispersion', type: 'range', defaultValue: 0.012, min: 0.002, max: 0.022, step: 0.001 },
      { key: 'accent', labelZh: '高光强调色', labelEn: 'Accent', type: 'color', defaultValue: '#0284c7' },
    ],
    html: `<canvas id="cv" class="seg-cv"></canvas>`,
    css: `.seg-cv { width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; }`,
    js: `
      const canvas = document.getElementById('cv');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2400);

      const labels = ['Design', 'Motion', 'Optics', 'Shader'];
      let active = 0;
      const spring = new FORMA.Spring(0, { stiffness: 280, damping: 21 });
      let lastAuto = 0;

      function pick(e) {
        const rect = canvas.getBoundingClientRect();
        const barW = Math.min(392, rect.width * 0.84);
        const left = (rect.width - barW) * 0.5;
        const idx = Math.floor(FORMA.clamp((e.clientX - rect.left - left) / barW, 0, 0.999) * labels.length);
        active = idx;
        spring.set(active);
        idle.markInput();
      }
      canvas.addEventListener('pointerdown', pick);
      canvas.addEventListener('pointermove', (e) => { if (e.buttons > 0) pick(e); });
      window.addEventListener('resize', () => surface.resize());
      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt, elapsed }) => {
        surface.resize();
        const w = surface.width, h = surface.height;
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#0284c7');

        if (idle.idle && elapsed - lastAuto > 1.45) {
          lastAuto = elapsed;
          active = (active + 1) % labels.length;
          spring.set(active);
        }
        const p = spring.step(dt);
        const cx = w * 0.5, cy = h * 0.5;
        const barW = Math.min(396, w * 0.84);
        const barH = 62;
        const left = cx - barW * 0.5;
        const segW = barW / labels.length;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#05060a' : '#f2f4f8';
          ctx.fillRect(0, 0, bw, bh);

          // Precision background dot grid for clear optical refraction visibility
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.07)';
          for (let gx = 18; gx < bw; gx += 22) {
            for (let gy = 18; gy < bh; gy += 22) {
              ctx.fillRect(gx, gy, 1.5, 1.5);
            }
          }

          // Capsule track
          ctx.save();
          ctx.shadowColor = dark ? 'rgba(0,0,0,0.5)' : 'rgba(15,23,42,0.08)';
          ctx.shadowBlur = 24;
          ctx.shadowOffsetY = 10;
          ctx.beginPath();
          ctx.roundRect(left, cy - barH * 0.5, barW, barH, barH * 0.5);
          ctx.fillStyle = dark ? 'rgba(26,28,36,0.92)' : 'rgba(255,255,255,0.88)';
          ctx.fill();
          ctx.restore();

          ctx.beginPath();
          ctx.roundRect(left, cy - barH * 0.5, barW, barH, barH * 0.5);
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.08)';
          ctx.stroke();

          // Colored micro accent strip beneath active segment
          const actX = left + segW * (p + 0.5);
          ctx.beginPath();
          ctx.roundRect(actX - 24, cy + 16, 48, 3, 1.5);
          ctx.fillStyle = accent;
          ctx.fill();

          labels.forEach((txt, i) => {
            const x = left + segW * (i + 0.5);
            const isSel = Math.abs(i - p) < 0.45;
            ctx.fillStyle = isSel ? (dark ? '#ffffff' : '#0f172a') : (dark ? 'rgba(245,245,247,0.48)' : 'rgba(15,23,42,0.45)');
            ctx.font = (isSel ? '700 15px' : '500 14px') + ' -apple-system, sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(txt, x, cy - 1);
          });
        });

        const lensX = left + segW * (p + 0.5);
        const stretch = 1 + Math.min(Math.abs(spring.velocity) * 0.032, 0.30);
        surface.render(
          [{ x: lensX, y: cy, w: segW - 10, h: barH - 10, r: (barH - 10) * 0.5, stretchX: stretch, circle: false }],
          {
            time: elapsed,
            dark,
            refract: Number(FORMA.params.refract) || 0.05,
            dispersion: Number(FORMA.params.dispersion) || 0.012,
            tintAlpha: dark ? 0.14 : 0.14,
            accent,
          }
        );
      });
    `,
  },

  // 3. motion-liquid-magnifier
  {
    slug: 'motion-liquid-magnifier',
    section: 'motion',
    group: 'webgl-glass',
    titleZh: '液态玻璃轨道放大镜',
    titleEn: 'Orbital Liquid Magnifier',
    summaryZh: '可拖拽球面 WebGL2 光学透镜，在精致编排的瑞士字体海报上平滑游走并实时放大折射。',
    summaryEn: 'Draggable spherical WebGL2 lens refracting crisp editorial typography underneath.',
    tags: ['WebGL2', '液态玻璃', '光学材质'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'radius', labelZh: '透镜半径', labelEn: 'Lens Radius', type: 'range', defaultValue: 64, min: 38, max: 96, step: 2, unit: 'px' },
      { key: 'refract', labelZh: '折射倍率', labelEn: 'Refraction', type: 'range', defaultValue: 0.064, min: 0.025, max: 0.10, step: 0.002 },
      { key: 'dispersion', labelZh: '色散边缘', labelEn: 'Dispersion', type: 'range', defaultValue: 0.013, min: 0.002, max: 0.024, step: 0.001 },
    ],
    html: `<canvas id="cv" class="mag-cv"></canvas>`,
    css: `.mag-cv { width: 100%; height: 100%; display: block; cursor: grab; touch-action: none; } .mag-cv:active { cursor: grabbing; }`,
    js: `
      const canvas = document.getElementById('cv');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2200);

      const xSpring = new FORMA.Spring(0.5, { stiffness: 180, damping: 20 });
      const ySpring = new FORMA.Spring(0.5, { stiffness: 180, damping: 20 });

      function move(e) {
        const rect = canvas.getBoundingClientRect();
        xSpring.set(FORMA.clamp((e.clientX - rect.left) / rect.width, 0.12, 0.88));
        ySpring.set(FORMA.clamp((e.clientY - rect.top) / rect.height, 0.18, 0.82));
        idle.markInput();
      }
      canvas.addEventListener('pointerdown', move);
      canvas.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' || e.buttons > 0) move(e); });
      window.addEventListener('resize', () => surface.resize());
      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt, elapsed }) => {
        surface.resize();
        const w = surface.width, h = surface.height;
        const dark = FORMA.theme === 'dark';

        if (idle.idle) {
          xSpring.set(0.5 + Math.cos(elapsed * 0.85) * 0.28);
          ySpring.set(0.5 + Math.sin(elapsed * 1.35) * 0.20);
        }
        const lx = xSpring.step(dt) * w;
        const ly = ySpring.step(dt) * h;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#08090d' : '#f7f7f5';
          ctx.fillRect(0, 0, bw, bh);

          // Swiss hairline grid
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.055)';
          ctx.lineWidth = 1;
          for (let x = 36; x < bw; x += 36) {
            ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, bh); ctx.stroke();
          }
          for (let y = 36; y < bh; y += 36) {
            ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(bw, y); ctx.stroke();
          }

          // Top editorial meta bar
          ctx.fillStyle = dark ? '#6e6e73' : '#86868b';
          ctx.font = '600 10px "SF Mono", ui-monospace, monospace';
          ctx.textAlign = 'left';
          ctx.fillText('FIG. 03  /  CONVEX SDF LENS', 28, 30);
          ctx.textAlign = 'right';
          ctx.fillText('IOR 1.52 · 60FPS', bw - 28, 30);

          // Bold Swiss editorial headline
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = dark ? '#f5f5f7' : '#0b0c10';
          ctx.font = '800 54px "SF Pro Display", -apple-system, sans-serif';
          ctx.fillText('OPTICAL', bw * 0.5, bh * 0.42);
          ctx.fillStyle = dark ? '#38bdf8' : '#0284c7';
          ctx.font = '800 54px "SF Pro Display", -apple-system, sans-serif';
          ctx.fillText('CLARITY', bw * 0.5, bh * 0.63);

          // Bottom color calibration swatch
          const swatches = ['#007aff', '#34c759', '#ff9500', '#ff3b30', '#af52de'];
          swatches.forEach((col, i) => {
            ctx.fillStyle = col;
            ctx.beginPath();
            ctx.roundRect(bw * 0.5 - 64 + i * 28, bh - 34, 18, 8, 4);
            ctx.fill();
          });
        });

        surface.render(
          [{ x: lx, y: ly, r: Number(FORMA.params.radius) || 64, circle: true }],
          {
            time: elapsed,
            dark,
            refract: Number(FORMA.params.refract) || 0.064,
            dispersion: Number(FORMA.params.dispersion) || 0.013,
            tintAlpha: dark ? 0.08 : 0.07,
            accent: '#0284c7',
          }
        );
      });
    `,
  },

  // 4. motion-dynamic-island
  {
    slug: 'motion-dynamic-island',
    section: 'motion',
    group: 'webgl-glass',
    titleZh: '灵动岛液态融合',
    titleEn: 'Dynamic Island Metaball Fusion',
    summaryZh: '暗黑 OLED 灵动岛与伴生音频环通过 WebGL2 SDF 融球算法完成丝滑分离与粘滞合体。',
    summaryEn: 'Dark OLED metaball island splitting/merging smoothly with a satellite audio ring via SDF smooth-min.',
    tags: ['WebGL2', '液态玻璃', '暗黑质感'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    usesWebGL: true,
    params: [
      { key: 'smoothK', labelZh: '融合黏度', labelEn: 'Fusion SmoothK', type: 'range', defaultValue: 0.062, min: 0.02, max: 0.095, step: 0.002 },
      { key: 'refract', labelZh: '折射强度', labelEn: 'Refraction', type: 'range', defaultValue: 0.05, min: 0.02, max: 0.085, step: 0.002 },
      { key: 'accent', labelZh: '波形光色', labelEn: 'Wave Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `<canvas id="cv" class="di-cv"></canvas>`,
    css: `.di-cv { width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; }`,
    js: `
      const canvas = document.getElementById('cv');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2400);

      let split = true;
      const splitSpring = new FORMA.Spring(1, { stiffness: 170, damping: 18 });
      let lastAuto = 0;

      canvas.addEventListener('click', () => {
        split = !split;
        splitSpring.set(split ? 1 : 0);
        idle.markInput();
      });
      window.addEventListener('resize', () => surface.resize());
      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt, elapsed }) => {
        surface.resize();
        const w = surface.width, h = surface.height;
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#38bdf8');

        if (idle.idle && elapsed - lastAuto > 1.8) {
          lastAuto = elapsed;
          split = !split;
          splitSpring.set(split ? 1 : 0);
        }
        const s = splitSpring.step(dt);
        const cx = w * 0.5, cy = h * 0.5;
        const mainX = cx - s * 34;
        const satX = cx + s * 104;
        const mainW = FORMA.lerp(184, 170, s);

        surface.bakeBackground((ctx, bw, bh) => {
          const g = ctx.createLinearGradient(0, 0, bw, bh);
          if (dark) { g.addColorStop(0, '#040508'); g.addColorStop(0.5, '#0b1020'); g.addColorStop(1, '#06070d'); }
          else { g.addColorStop(0, '#e8eef7'); g.addColorStop(1, '#dbe4f2'); }
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, bw, bh);

          // Wallpaper aurora behind island
          const au = ctx.createRadialGradient(cx, cy - 10, 12, cx, cy, 210);
          au.addColorStop(0, accent + (dark ? '44' : '2c'));
          au.addColorStop(0.55, dark ? 'rgba(99,102,241,0.18)' : 'rgba(99,102,241,0.10)');
          au.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = au;
          ctx.fillRect(0, 0, bw, bh);

          // Main OLED capsule fill
          ctx.beginPath();
          ctx.roundRect(mainX - mainW * 0.5, cy - 26, mainW, 52, 26);
          ctx.fillStyle = '#090a0e';
          ctx.fill();

          // Album art square inside main island
          const artG = ctx.createLinearGradient(mainX - mainW * 0.5 + 10, cy - 14, mainX - mainW * 0.5 + 38, cy + 14);
          artG.addColorStop(0, accent);
          artG.addColorStop(1, '#6366f1');
          ctx.beginPath();
          ctx.roundRect(mainX - mainW * 0.5 + 12, cy - 14, 28, 28, 8);
          ctx.fillStyle = artG;
          ctx.fill();

          // Track text
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = '#ffffff';
          ctx.font = '600 12px -apple-system, sans-serif';
          ctx.fillText('Midnight Optics', mainX - mainW * 0.5 + 48, cy - 6);
          ctx.fillStyle = 'rgba(255,255,255,0.55)';
          ctx.font = '500 10px -apple-system, sans-serif';
          ctx.fillText('Spatial Audio', mainX - mainW * 0.5 + 48, cy + 8);

          // Satellite circular audio visualizer
          ctx.beginPath();
          ctx.arc(satX, cy, 24, 0, Math.PI * 2);
          ctx.fillStyle = '#090a0e';
          ctx.fill();

          // Animated equalizer bars in satellite
          for (let i = -2; i <= 2; i++) {
            const bhBar = 6 + Math.abs(Math.sin(elapsed * 5.2 + i * 1.1)) * 14;
            ctx.fillStyle = accent;
            ctx.beginPath();
            ctx.roundRect(satX + i * 5 - 1.5, cy - bhBar * 0.5, 3, bhBar, 1.5);
            ctx.fill();
          }

          ctx.textAlign = 'center';
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.42)' : 'rgba(15,23,42,0.5)';
          ctx.font = '500 11px "SF Mono", ui-monospace, monospace';
          ctx.fillText(split ? 'STATE: SPLIT  ·  TAP TO MERGE' : 'STATE: MERGED  ·  TAP TO SPLIT', cx, cy + 68);
        });

        surface.render(
          [
            { x: mainX, y: cy, w: mainW + 6, h: 56, r: 28, circle: false },
            { x: satX, y: cy, r: 27, circle: true },
          ],
          {
            time: elapsed,
            dark,
            smoothK: Number(FORMA.params.smoothK) || 0.062,
            refract: Number(FORMA.params.refract) || 0.05,
            dispersion: 0.011,
            tintAlpha: dark ? 0.14 : 0.12,
            accent,
          }
        );
      });
    `,
  },

  // 5. motion-dual-droplet
  {
    slug: 'motion-dual-droplet',
    section: 'motion',
    group: 'webgl-glass',
    titleZh: '双液滴光学透镜',
    titleEn: 'Dual Droplet Optical Lens',
    summaryZh: '两颗澄澈 WebGL2 液滴在编辑排版之上绕轨旋转并周期性融合分裂，指针可拖拽主液滴。',
    summaryEn: 'Two clear WebGL2 droplets orbiting and fusing via smooth-min over editorial typography.',
    tags: ['WebGL2', '液态玻璃', '光学材质'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'smoothK', labelZh: '融球融合度', labelEn: 'Smooth-Min K', type: 'range', defaultValue: 0.068, min: 0.02, max: 0.11, step: 0.002 },
      { key: 'refract', labelZh: '折射强度', labelEn: 'Refraction', type: 'range', defaultValue: 0.058, min: 0.02, max: 0.095, step: 0.002 },
    ],
    html: `<canvas id="cv" class="dd-cv"></canvas>`,
    css: `.dd-cv { width: 100%; height: 100%; display: block; cursor: grab; touch-action: none; }`,
    js: `
      const canvas = document.getElementById('cv');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2200);

      const px = new FORMA.Spring(0.42, { stiffness: 170, damping: 18 });
      const py = new FORMA.Spring(0.5, { stiffness: 170, damping: 18 });

      function onMove(e) {
        const rect = canvas.getBoundingClientRect();
        px.set(FORMA.clamp((e.clientX - rect.left) / rect.width, 0.15, 0.85));
        py.set(FORMA.clamp((e.clientY - rect.top) / rect.height, 0.2, 0.8));
        idle.markInput();
      }
      canvas.addEventListener('pointerdown', onMove);
      canvas.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' || e.buttons > 0) onMove(e); });
      window.addEventListener('resize', () => surface.resize());
      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt, elapsed }) => {
        surface.resize();
        const w = surface.width, h = surface.height;
        const dark = FORMA.theme === 'dark';

        if (idle.idle) {
          const dist = 0.09 + (Math.sin(elapsed * 1.4) * 0.5 + 0.5) * 0.14;
          px.set(0.5 + Math.cos(elapsed * 0.9) * dist);
          py.set(0.5 + Math.sin(elapsed * 0.9) * dist * 0.8);
        }
        const x1 = px.step(dt) * w;
        const y1 = py.step(dt) * h;
        const x2 = w * 0.5 - (x1 - w * 0.5) * 0.85;
        const y2 = h * 0.5 - (y1 - h * 0.5) * 0.85;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#08090d' : '#f6f7fa';
          ctx.fillRect(0, 0, bw, bh);

          // Diagonal precision stripes
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.06)' : 'rgba(15,23,42,0.06)';
          ctx.lineWidth = 1;
          for (let i = -bh; i < bw + bh; i += 28) {
            ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i + bh, bh); ctx.stroke();
          }

          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = dark ? '#f5f5f7' : '#111111';
          ctx.font = '800 46px "SF Pro Display", -apple-system, sans-serif';
          ctx.fillText('METABALL', bw * 0.5, bh * 0.42);
          ctx.fillStyle = dark ? '#38bdf8' : '#0284c7';
          ctx.font = '700 18px "SF Mono", ui-monospace, monospace';
          ctx.fillText('SMOOTH-MIN  ·  SDF  OPTICS', bw * 0.5, bh * 0.62);
        });

        surface.render(
          [
            { x: x1, y: y1, r: 54, circle: true },
            { x: x2, y: y2, r: 44, circle: true },
          ],
          {
            time: elapsed,
            dark,
            smoothK: Number(FORMA.params.smoothK) || 0.068,
            refract: Number(FORMA.params.refract) || 0.058,
            dispersion: 0.012,
            tintAlpha: dark ? 0.09 : 0.08,
            accent: '#0284c7',
          }
        );
      });
    `,
  },

  // 6. motion-fluid-toggle
  {
    slug: 'motion-fluid-toggle',
    section: 'motion',
    group: 'webgl-glass',
    titleZh: '液态玻璃流体开关',
    titleEn: 'Fluid Glass Toggle',
    summaryZh: '按速度拉伸并具果冻回弹阻尼的 WebGL2 液态玻璃拨动开关。',
    summaryEn: 'Velocity-stretched jelly-rebound WebGL2 glass toggle switch.',
    tags: ['WebGL2', '液态玻璃', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'stiffness', labelZh: '果冻弹力', labelEn: 'Jelly Stiffness', type: 'range', defaultValue: 260, min: 140, max: 420, step: 10 },
      { key: 'refract', labelZh: '折射强度', labelEn: 'Refraction', type: 'range', defaultValue: 0.05, min: 0.02, max: 0.085, step: 0.002 },
      { key: 'accent', labelZh: '开启配色', labelEn: 'Active Color', type: 'color', defaultValue: '#34c759' },
    ],
    html: `<canvas id="cv" class="tg-cv"></canvas>`,
    css: `.tg-cv { width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; }`,
    js: `
      const canvas = document.getElementById('cv');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2200);

      let on = false;
      const spring = new FORMA.Spring(0, { stiffness: 260, damping: 16 });
      let autoClock = 1.05;

      canvas.addEventListener('click', () => {
        on = !on;
        spring.set(on ? 1 : 0);
        autoClock = 0;
        idle.markInput();
      });
      window.addEventListener('resize', () => surface.resize());
      FORMA.onUpdate(({ params }) => { spring.stiffness = Number(params.stiffness) || 260; });

      FORMA.createLoop(({ dt, elapsed }) => {
        surface.resize();
        const w = surface.width, h = surface.height;
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#34c759');

        if (idle.idle) {
          autoClock += Math.max(0, dt);
          if (autoClock >= 1.45) {
            autoClock = 0;
            on = !on;
            spring.set(on ? 1 : 0);
          }
        }
        const t = FORMA.clamp(spring.step(dt), -0.15, 1.15);
        const cx = w * 0.5, cy = h * 0.5;
        const trackW = 196, trackH = 92;
        const thumbX = cx - 50 + t * 100;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#06070a' : '#f1f3f8';
          ctx.fillRect(0, 0, bw, bh);

          // Subtle concentric background pattern to reveal glass refraction
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.06)' : 'rgba(15,23,42,0.06)';
          ctx.lineWidth = 1;
          for (let r = 40; r <= 200; r += 26) {
            ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
          }

          // Toggle track
          ctx.save();
          ctx.shadowColor = dark ? 'rgba(0,0,0,0.55)' : 'rgba(15,23,42,0.14)';
          ctx.shadowBlur = 24;
          ctx.shadowOffsetY = 10;
          ctx.beginPath();
          ctx.roundRect(cx - trackW * 0.5, cy - trackH * 0.5, trackW, trackH, trackH * 0.5);
          ctx.fillStyle = dark ? '#24262e' : '#d8dce5';
          ctx.fill();
          ctx.restore();

          // Active accent fill
          const fillAlpha = FORMA.clamp(t, 0, 1);
          ctx.save();
          ctx.globalAlpha = fillAlpha;
          ctx.beginPath();
          ctx.roundRect(cx - trackW * 0.5, cy - trackH * 0.5, trackW, trackH, trackH * 0.5);
          ctx.fillStyle = accent;
          ctx.fill();
          ctx.restore();

          // Inner ON / OFF glyphs inside track
          ctx.font = '700 15px "SF Mono", ui-monospace, monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = 'rgba(255,255,255,' + (0.9 * fillAlpha) + ')';
          ctx.fillText('ON', cx - 48, cy + 1);
          ctx.fillStyle = dark ? 'rgba(255,255,255,' + (0.45 * (1 - fillAlpha)) + ')' : 'rgba(17,17,17,' + (0.4 * (1 - fillAlpha)) + ')';
          ctx.fillText('OFF', cx + 48, cy + 1);

          // Inner white core disc beneath glass thumb
          ctx.beginPath();
          ctx.arc(thumbX, cy, 34, 0, Math.PI * 2);
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.88)' : '#ffffff';
          ctx.fill();
        });

        const stretch = 1 + Math.min(Math.abs(spring.velocity) * 0.08, 0.42);
        surface.render(
          [{ x: thumbX, y: cy, w: 78, h: 78, r: 39, stretchX: stretch, circle: false }],
          {
            time: elapsed,
            dark,
            refract: Number(FORMA.params.refract) || 0.05,
            dispersion: 0.011,
            tintAlpha: dark ? 0.14 : 0.16,
            accent,
          }
        );
      });
    `,
  },

  // 7. motion-liquid-pill
  {
    slug: 'motion-liquid-pill',
    section: 'motion',
    group: 'webgl-glass',
    titleZh: '液态玻璃形变操作胶囊',
    titleEn: 'Morphing Action Pill',
    summaryZh: '主操作胶囊经由 WebGL2 融球粘附效果优雅分裂出附属图标胶囊并可一键回融。',
    summaryEn: 'Action pill splitting & re-fusing seamlessly via WebGL2 metaball adhesion.',
    tags: ['WebGL2', '液态玻璃', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'smoothK', labelZh: '粘附融合度', labelEn: 'Adhesion K', type: 'range', defaultValue: 0.064, min: 0.02, max: 0.098, step: 0.002 },
      { key: 'refract', labelZh: '折射强度', labelEn: 'Refraction', type: 'range', defaultValue: 0.048, min: 0.02, max: 0.08, step: 0.002 },
      { key: 'accent', labelZh: '胶囊色调', labelEn: 'Accent', type: 'color', defaultValue: '#007aff' },
    ],
    html: `<canvas id="cv" class="lp-cv"></canvas>`,
    css: `.lp-cv { width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; }`,
    js: `
      const canvas = document.getElementById('cv');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2400);

      let expanded = false;
      const expSpring = new FORMA.Spring(0, { stiffness: 185, damping: 18 });
      let autoClock = 1.3;

      canvas.addEventListener('click', () => {
        expanded = !expanded;
        expSpring.set(expanded ? 1 : 0);
        autoClock = 0;
        idle.markInput();
      });
      window.addEventListener('resize', () => surface.resize());
      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt, elapsed }) => {
        surface.resize();
        const w = surface.width, h = surface.height;
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#007aff');

        if (idle.idle) {
          autoClock += Math.max(0, dt);
          if (autoClock >= 1.7) {
            autoClock = 0;
            expanded = !expanded;
            expSpring.set(expanded ? 1 : 0);
          }
        }
        const e = expSpring.step(dt);
        const cx = w * 0.5, cy = h * 0.5;
        const mainW = FORMA.lerp(158, 128, e);
        const satOff = e * 108;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#06070c' : '#eff2f7';
          ctx.fillRect(0, 0, bw, bh);

          // Soft dot pattern
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.07)' : 'rgba(15,23,42,0.065)';
          for (let gx = 20; gx < bw; gx += 24) {
            for (let gy = 20; gy < bh; gy += 24) ctx.fillRect(gx, gy, 1.6, 1.6);
          }

          // Center pill
          ctx.beginPath();
          ctx.roundRect(cx - mainW * 0.5, cy - 28, mainW, 56, 28);
          ctx.fillStyle = accent;
          ctx.fill();

          ctx.fillStyle = '#ffffff';
          ctx.font = '700 15px -apple-system, sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(e > 0.5 ? 'Share' : 'Quick Action', cx, cy + 1);

          // Left & Right satellite action discs
          if (e > 0.05) {
            const leftX = cx - satOff, rightX = cx + satOff;
            ctx.save();
            ctx.globalAlpha = FORMA.clamp(e * 1.4, 0, 1);

            ctx.beginPath();
            ctx.arc(leftX, cy, 24, 0, Math.PI * 2);
            ctx.fillStyle = dark ? '#1f2330' : '#ffffff';
            ctx.fill();
            ctx.fillStyle = dark ? '#f5f5f7' : '#111111';
            ctx.font = '700 15px -apple-system, sans-serif';
            ctx.fillText('⧉', leftX, cy + 1);

            ctx.beginPath();
            ctx.arc(rightX, cy, 24, 0, Math.PI * 2);
            ctx.fillStyle = dark ? '#1f2330' : '#ffffff';
            ctx.fill();
            ctx.fillStyle = accent;
            ctx.fillText('↗', rightX, cy + 1);
            ctx.restore();
          }

          ctx.fillStyle = dark ? '#8e8e93' : '#6e6e73';
          ctx.font = '500 11px "SF Mono", ui-monospace, monospace';
          ctx.fillText(expanded ? 'SPLIT · COPY / AIRDROP' : 'FUSED · TAP TO EXPAND', cx, cy + 64);
        });

        surface.render(
          [
            { x: cx, y: cy, w: mainW + 8, h: 60, r: 30, circle: false },
            { x: cx - satOff, y: cy, r: 26, circle: true },
            { x: cx + satOff, y: cy, r: 26, circle: true },
          ],
          {
            time: elapsed,
            dark,
            smoothK: Number(FORMA.params.smoothK) || 0.064,
            refract: Number(FORMA.params.refract) || 0.048,
            dispersion: 0.01,
            tintAlpha: dark ? 0.12 : 0.12,
            accent,
          }
        );
      });
    `,
  },

  // 8. motion-convex-drop
  {
    slug: 'motion-convex-drop',
    section: 'motion',
    group: 'webgl-glass',
    titleZh: '凸面水滴折射镜',
    titleEn: 'Convex Water Drop Refractor',
    summaryZh: '澄澈凸面水滴在精密坐标网格上滑行，实时产生物理弯曲折射与边缘菲涅尔高光。',
    summaryEn: 'Clear convex water droplet gliding over and optically bending precision coordinate grid lines.',
    tags: ['WebGL2', '光学材质', '液态玻璃'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'radius', labelZh: '水滴尺寸', labelEn: 'Drop Radius', type: 'range', defaultValue: 68, min: 36, max: 98, step: 2, unit: 'px' },
      { key: 'refract', labelZh: '弯曲折射率', labelEn: 'Refraction', type: 'range', defaultValue: 0.072, min: 0.025, max: 0.11, step: 0.002 },
    ],
    html: `<canvas id="cv" class="drop-cv"></canvas>`,
    css: `.drop-cv { width: 100%; height: 100%; display: block; cursor: crosshair; touch-action: none; }`,
    js: `
      const canvas = document.getElementById('cv');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2200);

      const sx = new FORMA.Spring(0.5, { stiffness: 150, damping: 16 });
      const sy = new FORMA.Spring(0.5, { stiffness: 150, damping: 16 });

      function track(e) {
        const rect = canvas.getBoundingClientRect();
        sx.set(FORMA.clamp((e.clientX - rect.left) / rect.width, 0.12, 0.88));
        sy.set(FORMA.clamp((e.clientY - rect.top) / rect.height, 0.16, 0.84));
        idle.markInput();
      }
      canvas.addEventListener('pointerdown', track);
      canvas.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' || e.buttons > 0) track(e); });
      window.addEventListener('resize', () => surface.resize());
      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt, elapsed }) => {
        surface.resize();
        const w = surface.width, h = surface.height;
        const dark = FORMA.theme === 'dark';

        if (idle.idle) {
          sx.set(0.5 + Math.sin(elapsed * 0.9) * 0.28);
          sy.set(0.5 + Math.sin(elapsed * 1.8) * 0.18);
        }
        const dx = sx.step(dt) * w;
        const dy = sy.step(dt) * h;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#07090e' : '#f8f9fc';
          ctx.fillRect(0, 0, bw, bh);

          // Fine coordinate grid
          const step = 24;
          for (let x = 0; x <= bw; x += step) {
            const major = x % (step * 4) === 0;
            ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, bh);
            ctx.strokeStyle = major
              ? (dark ? 'rgba(56,189,248,0.28)' : 'rgba(2,132,199,0.26)')
              : (dark ? 'rgba(255,255,255,0.09)' : 'rgba(15,23,42,0.09)');
            ctx.lineWidth = major ? 1.2 : 0.8;
            ctx.stroke();
          }
          for (let y = 0; y <= bh; y += step) {
            const major = y % (step * 4) === 0;
            ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(bw, y);
            ctx.strokeStyle = major
              ? (dark ? 'rgba(56,189,248,0.28)' : 'rgba(2,132,199,0.26)')
              : (dark ? 'rgba(255,255,255,0.09)' : 'rgba(15,23,42,0.09)');
            ctx.lineWidth = major ? 1.2 : 0.8;
            ctx.stroke();
          }

          // Center calibration target & coordinates
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.34)' : 'rgba(15,23,42,0.28)';
          ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.arc(bw * 0.5, bh * 0.5, 76, 0, Math.PI * 2); ctx.stroke();
          ctx.beginPath(); ctx.arc(bw * 0.5, bh * 0.5, 34, 0, Math.PI * 2); ctx.stroke();

          ctx.fillStyle = dark ? '#38bdf8' : '#0284c7';
          ctx.font = '600 11px "SF Mono", ui-monospace, monospace';
          ctx.textAlign = 'left';
          ctx.fillText('X: ' + (dx / 10).toFixed(1) + '  Y: ' + (dy / 10).toFixed(1) + '  ·  n = 1.333', 20, 24);
        });

        const speedStretch = 1 + Math.min(Math.abs(sx.velocity) * 0.22, 0.26);
        surface.render(
          [{ x: dx, y: dy, r: Number(FORMA.params.radius) || 68, stretchX: speedStretch, circle: true }],
          {
            time: elapsed,
            dark,
            refract: Number(FORMA.params.refract) || 0.072,
            dispersion: 0.013,
            tintAlpha: dark ? 0.06 : 0.05,
            accent: '#0284c7',
          }
        );
      });
    `,
  },

  // 9. motion-caustic-ribbon
  {
    slug: 'motion-caustic-ribbon',
    section: 'motion',
    group: 'webgl-glass',
    titleZh: '蓝宝石焦散光带',
    titleEn: 'Sapphire Caustic Ribbon',
    summaryZh: '暗黑光学舞台上由干涉波驱动的蓝宝石焦散光带，呈现层叠亮丝与流动折射光芒。',
    summaryEn: 'Dark stage undulating sapphire optical caustics ribbon driven by interference waves.',
    tags: ['WebGL2', '光学材质', '暗黑质感'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    usesWebGL: false,
    params: [
      { key: 'strands', labelZh: '焦散丝数', labelEn: 'Caustic Strands', type: 'range', defaultValue: 26, min: 12, max: 42, step: 2 },
      { key: 'amp', labelZh: '干涉振幅', labelEn: 'Wave Amplitude', type: 'range', defaultValue: 46, min: 18, max: 80, step: 2 },
      { key: 'accent', labelZh: '主焦散色', labelEn: 'Caustic Hue', type: 'color', defaultValue: '#0ea5e9' },
    ],
    html: `<canvas id="cv" class="cau-cv"></canvas>`,
    css: `.cau-cv { width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; }`,
    js: `
      const cv = document.getElementById('cv');
      const ctx = cv.getContext('2d');
      const idle = FORMA.createIdleController(cv, 2200);
      const tiltX = new FORMA.Spring(0, { stiffness: 120, damping: 18 });
      const tiltY = new FORMA.Spring(0, { stiffness: 120, damping: 18 });

      function onMove(e) {
        const rect = cv.getBoundingClientRect();
        tiltX.set(((e.clientX - rect.left) / rect.width - 0.5) * 2);
        tiltY.set(((e.clientY - rect.top) / rect.height - 0.5) * 2);
        idle.markInput();
      }
      cv.addEventListener('pointerdown', onMove);
      cv.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' || e.buttons > 0) onMove(e); });

      FORMA.createLoop(({ dt, elapsed }) => {
        const rect = cv.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, Math.round(rect.width));
        const h = Math.max(1, Math.round(rect.height));
        if (cv.width !== w * dpr || cv.height !== h * dpr) { cv.width = w * dpr; cv.height = h * dpr; }

        if (idle.idle) {
          tiltX.set(Math.sin(elapsed * 0.65) * 0.55);
          tiltY.set(Math.cos(elapsed * 0.5) * 0.45);
        }
        const tx = tiltX.step(dt);
        const ty = tiltY.step(dt);
        const dark = FORMA.theme === 'dark';
        const strands = Math.round(Number(FORMA.params.strands) || 26);
        const amp = Number(FORMA.params.amp) || 46;
        const accent = String(FORMA.params.accent || '#0ea5e9');

        ctx.save();
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const bg = ctx.createLinearGradient(0, 0, w, h);
        if (dark) { bg.addColorStop(0, '#03050a'); bg.addColorStop(0.5, '#071126'); bg.addColorStop(1, '#020409'); }
        else { bg.addColorStop(0, '#eaf1fb'); bg.addColorStop(1, '#dae7f9'); }
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, w, h);

        ctx.globalCompositeOperation = dark ? 'lighter' : 'source-over';
        const steps = 68;
        for (let s = 0; s < strands; s++) {
          const f = s / Math.max(1, strands - 1);
          const phase = f * Math.PI * 2.2 + tx * 1.4;
          ctx.beginPath();
          for (let i = 0; i <= steps; i++) {
            const u = i / steps;
            const x = u * w;
            const env = Math.sin(u * Math.PI);
            const y1 = Math.sin(u * 5.2 - elapsed * 1.4 + phase) * amp * env;
            const y2 = Math.cos(u * 8.6 + elapsed * 1.05 - phase * 0.7) * (amp * 0.42) * env;
            const spread = (f - 0.5) * (46 + ty * 26) * (0.4 + 0.6 * env);
            const y = h * 0.5 + y1 + y2 + spread;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          const core = 1 - Math.abs(f - 0.5) * 2;
          if (core > 0.72) {
            ctx.strokeStyle = dark ? 'rgba(214,242,255,0.42)' : 'rgba(2,132,199,0.52)';
            ctx.lineWidth = 1.8;
          } else {
            ctx.strokeStyle = accent + (dark ? '38' : '44');
            ctx.lineWidth = 1.15;
          }
          ctx.stroke();
        }
        ctx.restore();
      });
    `,
  },

  // 10. motion-glass-loupe-bars
  {
    slug: 'motion-glass-loupe-bars',
    section: 'motion',
    group: 'webgl-glass',
    titleZh: '柱面玻璃波纹栅',
    titleEn: 'Cylindrical Glass Loupe Bars',
    summaryZh: '六根平行垂直柱面 WebGL2 玻璃折射栅栏，对后方穿行的发光几何体产生柱面光学拉伸。',
    summaryEn: 'Parallel vertical cylindrical glass bars refracting passing luminous geometry.',
    tags: ['WebGL2', '光学材质'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'refract', labelZh: '柱面折射率', labelEn: 'Bar Refraction', type: 'range', defaultValue: 0.064, min: 0.02, max: 0.10, step: 0.002 },
      { key: 'dispersion', labelZh: '棱边色散', labelEn: 'Dispersion', type: 'range', defaultValue: 0.014, min: 0.002, max: 0.024, step: 0.001 },
    ],
    html: `<canvas id="cv" class="loupe-cv"></canvas>`,
    css: `.loupe-cv { width: 100%; height: 100%; display: block; cursor: ew-resize; touch-action: none; }`,
    js: `
      const canvas = document.getElementById('cv');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2200);
      const orbX = new FORMA.Spring(0.5, { stiffness: 120, damping: 18 });
      const orbY = new FORMA.Spring(0.5, { stiffness: 120, damping: 18 });

      function move(e) {
        const rect = canvas.getBoundingClientRect();
        orbX.set(FORMA.clamp((e.clientX - rect.left) / rect.width, 0.1, 0.9));
        orbY.set(FORMA.clamp((e.clientY - rect.top) / rect.height, 0.15, 0.85));
        idle.markInput();
      }
      canvas.addEventListener('pointerdown', move);
      canvas.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' || e.buttons > 0) move(e); });
      window.addEventListener('resize', () => surface.resize());
      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt, elapsed }) => {
        surface.resize();
        const w = surface.width, h = surface.height;
        const dark = FORMA.theme === 'dark';

        if (idle.idle) {
          orbX.set(0.5 + Math.sin(elapsed * 0.95) * 0.34);
          orbY.set(0.5 + Math.cos(elapsed * 0.72) * 0.22);
        }
        const ox = orbX.step(dt) * w;
        const oy = orbY.step(dt) * h;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#06070b' : '#f4f6fa';
          ctx.fillRect(0, 0, bw, bh);

          // Bold diagonal stripes behind bars
          ctx.save();
          ctx.translate(ox - bw * 0.5, 0);
          const cols = ['#007aff', '#38bdf8', '#ff3b30', '#ff9500'];
          for (let i = 0; i < 4; i++) {
            const x = bw * 0.2 + i * 92;
            ctx.beginPath();
            ctx.arc(x, oy + Math.sin(elapsed * 1.4 + i) * 32, 46, 0, Math.PI * 2);
            ctx.fillStyle = cols[i];
            ctx.fill();
          }
          ctx.restore();

          // Crisp horizontal typographic ribbon
          ctx.fillStyle = dark ? '#ffffff' : '#111111';
          ctx.font = '800 58px "SF Pro Display", -apple-system, sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('LOUPE', bw * 0.5, bh * 0.5);
        });

        const count = 6;
        const totalW = Math.min(372, w * 0.76);
        const startX = (w - totalW) * 0.5;
        const gap = totalW / count;
        const lenses = [];
        for (let i = 0; i < count; i++) {
          lenses.push({
            x: startX + gap * (i + 0.5),
            y: h * 0.5,
            w: gap - 8,
            h: Math.min(238, h * 0.78),
            r: (gap - 8) * 0.45,
            circle: false,
          });
        }

        surface.render(lenses, {
          time: elapsed,
          dark,
          smoothK: 0.001,
          refract: Number(FORMA.params.refract) || 0.064,
          dispersion: Number(FORMA.params.dispersion) || 0.014,
          tintAlpha: dark ? 0.10 : 0.11,
          accent: '#0284c7',
        });
      });
    `,
  },

  // 11. motion-prism-orbit
  {
    slug: 'motion-prism-orbit',
    section: 'motion',
    group: 'webgl-glass',
    titleZh: '折光棱镜轨道',
    titleEn: 'Refractive Prism Orbit',
    summaryZh: '暗黑舞台中绕轨旋转的 3D 透明玻璃三棱镜，将入射白光实时色散为清晰光谱光束。',
    summaryEn: 'Dark stage orbiting 3D glass prism dispersing ambient light into crisp spectral beams.',
    tags: ['WebGL2', '光学材质', '3D 动效'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    usesWebGL: false,
    params: [
      { key: 'spread', labelZh: '光谱张角', labelEn: 'Spectral Spread', type: 'range', defaultValue: 1.0, min: 0.4, max: 1.8, step: 0.1 },
      { key: 'orbitSpeed', labelZh: '公转速度', labelEn: 'Orbit Speed', type: 'range', defaultValue: 1.0, min: 0.3, max: 2.2, step: 0.1 },
    ],
    html: `<canvas id="cv" class="pr-cv"></canvas>`,
    css: `.pr-cv { width: 100%; height: 100%; display: block; cursor: grab; touch-action: none; }`,
    js: `
      const cv = document.getElementById('cv');
      const ctx = cv.getContext('2d');
      const idle = FORMA.createIdleController(cv, 2200);
      const rotY = new FORMA.Spring(0.5, { stiffness: 110, damping: 16 });
      const rotX = new FORMA.Spring(0.35, { stiffness: 110, damping: 16 });

      function move(e) {
        const rect = cv.getBoundingClientRect();
        rotY.set(((e.clientX - rect.left) / rect.width - 0.5) * 3.2);
        rotX.set(((e.clientY - rect.top) / rect.height - 0.5) * 1.6);
        idle.markInput();
      }
      cv.addEventListener('pointerdown', move);
      cv.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' || e.buttons > 0) move(e); });

      const spectrum = ['#ff3b30', '#ff9500', '#ffcc00', '#34c759', '#38bdf8', '#007aff', '#af52de'];

      FORMA.createLoop(({ dt, elapsed }) => {
        const rect = cv.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, Math.round(rect.width));
        const h = Math.max(1, Math.round(rect.height));
        if (cv.width !== w * dpr || cv.height !== h * dpr) { cv.width = w * dpr; cv.height = h * dpr; }

        const spd = Number(FORMA.params.orbitSpeed) || 1.0;
        const spread = Number(FORMA.params.spread) || 1.0;
        if (idle.idle) {
          rotY.set(elapsed * 0.75 * spd);
          rotX.set(0.32 + Math.sin(elapsed * 0.6) * 0.25);
        }
        const ry = rotY.step(dt);
        const rx = rotX.step(dt);
        const dark = FORMA.theme === 'dark';
        const cx = w * 0.5, cy = h * 0.5;

        ctx.save();
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.fillStyle = dark ? '#04050a' : '#eef2f8';
        ctx.fillRect(0, 0, w, h);

        // Orbital ring guide
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.09)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(cx, cy + 4, 155, 58, -0.18, 0, Math.PI * 2);
        ctx.stroke();

        // Incoming white collimated beam
        ctx.save();
        ctx.globalCompositeOperation = dark ? 'lighter' : 'source-over';
        const inGrad = ctx.createLinearGradient(0, cy - 30, cx, cy);
        inGrad.addColorStop(0, dark ? 'rgba(255,255,255,0.05)' : 'rgba(2,132,199,0.05)');
        inGrad.addColorStop(1, dark ? 'rgba(255,255,255,0.92)' : 'rgba(15,23,42,0.75)');
        ctx.strokeStyle = inGrad;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(0, cy - 36 + rx * 28);
        ctx.lineTo(cx - 12, cy);
        ctx.stroke();

        // Dispersed rainbow beams exiting right
        spectrum.forEach((col, i) => {
          const offset = (i - 3) * 0.085 * spread;
          const angle = 0.14 + offset + Math.sin(ry) * 0.06;
          const ex = w + 20;
          const ey = cy + Math.tan(angle) * (ex - cx);
          const g = ctx.createLinearGradient(cx + 12, cy, ex, ey);
          g.addColorStop(0, col);
          g.addColorStop(1, col + '00');
          ctx.strokeStyle = g;
          ctx.lineWidth = 7;
          ctx.beginPath();
          ctx.moveTo(cx + 10, cy + (i - 3) * 2.2);
          ctx.lineTo(ex, ey);
          ctx.stroke();
        });
        ctx.restore();

        // 3D triangular prism vertices
        const R = 64, H = 54;
        const verts = [];
        for (let tier = -1; tier <= 1; tier += 2) {
          for (let k = 0; k < 3; k++) {
            const a = (k / 3) * Math.PI * 2 + ry;
            let x = Math.cos(a) * R;
            let z = Math.sin(a) * R;
            let y = tier * H;
            // Rotate X
            const y2 = y * Math.cos(rx) - z * Math.sin(rx);
            const z2 = y * Math.sin(rx) + z * Math.cos(rx);
            const persp = 360 / (360 + z2);
            verts.push({ x: cx + x * persp, y: cy + y2 * persp, z: z2 });
          }
        }

        const faces = [
          [0, 1, 2], [3, 4, 5],
          [0, 1, 4, 3], [1, 2, 5, 4], [2, 0, 3, 5],
        ];
        faces.sort((fa, fb) => {
          const za = fa.reduce((s, idx) => s + verts[idx].z, 0) / fa.length;
          const zb = fb.reduce((s, idx) => s + verts[idx].z, 0) / fb.length;
          return zb - za;
        });

        faces.forEach((f, idx) => {
          ctx.beginPath();
          f.forEach((vi, j) => {
            if (j === 0) ctx.moveTo(verts[vi].x, verts[vi].y);
            else ctx.lineTo(verts[vi].x, verts[vi].y);
          });
          ctx.closePath();
          const fg = ctx.createLinearGradient(cx - 50, cy - 60, cx + 60, cy + 60);
          fg.addColorStop(0, dark ? 'rgba(200,235,255,0.22)' : 'rgba(255,255,255,0.58)');
          fg.addColorStop(1, dark ? 'rgba(56,189,248,0.06)' : 'rgba(2,132,199,0.14)');
          ctx.fillStyle = fg;
          ctx.fill();
          ctx.strokeStyle = dark ? 'rgba(220,242,255,' + (0.32 + idx * 0.1) + ')' : 'rgba(15,23,42,0.22)';
          ctx.lineWidth = 1.4;
          ctx.stroke();
        });

        ctx.restore();
      });
    `,
  },

  // 12. motion-ripple-basin
  {
    slug: 'motion-ripple-basin',
    section: 'motion',
    group: 'webgl-glass',
    titleZh: '静态水波干涉池',
    titleEn: 'Optical Ripple Interference Basin',
    summaryZh: '交互式双波源光学干涉水池，点击任意位置发射新波纹并实时叠加出冷蓝干涉波峰。',
    summaryEn: 'Interactive click-to-spawn dual-wave optical interference ripple pool.',
    tags: ['WebGL2', '光学材质', '背景材质'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    usesWebGL: false,
    params: [
      { key: 'freq', labelZh: '波纹频率', labelEn: 'Wave Frequency', type: 'range', defaultValue: 0.16, min: 0.08, max: 0.28, step: 0.01 },
      { key: 'accent', labelZh: '波峰光色', labelEn: 'Crest Tint', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `<canvas id="cv" class="rip-cv"></canvas>`,
    css: `.rip-cv { width: 100%; height: 100%; display: block; cursor: crosshair; touch-action: none; }`,
    js: `
      const cv = document.getElementById('cv');
      const ctx = cv.getContext('2d');
      const off = document.createElement('canvas');
      const octx = off.getContext('2d');
      const idle = FORMA.createIdleController(cv, 2600);

      const pulses = [];
      cv.addEventListener('pointerdown', (e) => {
        const rect = cv.getBoundingClientRect();
        pulses.push({
          x: (e.clientX - rect.left) / rect.width,
          y: (e.clientY - rect.top) / rect.height,
          born: performance.now() / 1000,
        });
        if (pulses.length > 4) pulses.shift();
        idle.markInput();
      });

      function hexRgb(hex) {
        const c = String(hex || '#38bdf8').replace('#', '');
        const n = parseInt(c.length === 3 ? c.split('').map(x => x + x).join('') : c, 16) || 0x38bdf8;
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      FORMA.createLoop(({ elapsed }) => {
        const rect = cv.getBoundingClientRect();
        const w = Math.max(1, Math.round(rect.width));
        const h = Math.max(1, Math.round(rect.height));
        const scale = 3;
        const gw = Math.max(60, Math.round(w / scale));
        const gh = Math.max(40, Math.round(h / scale));
        if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
        if (off.width !== gw || off.height !== gh) { off.width = gw; off.height = gh; }

        const dark = FORMA.theme === 'dark';
        const freq = Number(FORMA.params.freq) || 0.16;
        const [ar, ag, ab] = hexRgb(FORMA.params.accent);
        const nowSec = performance.now() / 1000;

        // Dual persistent orbiting sources
        const s1x = gw * (0.36 + Math.sin(elapsed * 0.55) * 0.08);
        const s1y = gh * (0.50 + Math.cos(elapsed * 0.45) * 0.12);
        const s2x = gw * (0.64 - Math.sin(elapsed * 0.55) * 0.08);
        const s2y = gh * (0.50 - Math.cos(elapsed * 0.45) * 0.12);

        const img = octx.createImageData(gw, gh);
        const data = img.data;
        const phase = elapsed * 4.4;
        const k = freq * scale * 2.2;

        for (let y = 0; y < gh; y++) {
          for (let x = 0; x < gw; x++) {
            const d1 = Math.hypot(x - s1x, y - s1y);
            const d2 = Math.hypot(x - s2x, y - s2y);
            let val = Math.sin(d1 * k - phase) / (1 + d1 * 0.015) + Math.sin(d2 * k - phase) / (1 + d2 * 0.015);

            for (let p = 0; p < pulses.length; p++) {
              const age = nowSec - pulses[p].born;
              if (age < 4.5) {
                const dp = Math.hypot(x - pulses[p].x * gw, y - pulses[p].y * gh);
                const waveFront = age * 44;
                const env = Math.exp(-Math.pow((dp - waveFront) * 0.12, 2)) * Math.max(0, 1 - age / 4.5);
                val += Math.sin(dp * k * 1.3 - age * 7.5) * env * 2.2;
              }
            }

            const crest = Math.max(0, val * 0.45 + 0.25);
            const spec = Math.pow(FORMA.clamp(val * 0.5 + 0.1, 0, 1), 3.2);
            const idx = (y * gw + x) * 4;
            if (dark) {
              data[idx] = Math.min(255, 5 + ar * crest * 0.52 + 235 * spec);
              data[idx + 1] = Math.min(255, 8 + ag * crest * 0.62 + 245 * spec);
              data[idx + 2] = Math.min(255, 16 + ab * crest * 0.85 + 255 * spec);
            } else {
              data[idx] = Math.min(255, 232 - (255 - ar) * crest * 0.28 + 20 * spec);
              data[idx + 1] = Math.min(255, 238 - (255 - ag) * crest * 0.24 + 18 * spec);
              data[idx + 2] = Math.min(255, 246 - (255 - ab) * crest * 0.16 + 10 * spec);
            }
            data[idx + 3] = 255;
          }
        }
        octx.putImageData(img, 0, 0);
        ctx.imageSmoothingEnabled = true;
        ctx.drawImage(off, 0, 0, w, h);

        // Subtle source rings
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.45)' : 'rgba(2,132,199,0.5)';
        ctx.lineWidth = 1.2;
        [ [s1x * scale, s1y * scale], [s2x * scale, s2y * scale] ].forEach(([sx, sy]) => {
          ctx.beginPath(); ctx.arc(sx, sy, 5, 0, Math.PI * 2); ctx.stroke();
        });
      });
    `,
  },

  // 13. motion-eclipse-corona
  {
    slug: 'motion-eclipse-corona',
    section: 'motion',
    group: 'webgl-glass',
    titleZh: '日冕冷蓝光环',
    titleEn: 'Eclipse Cold-Blue Corona',
    summaryZh: '暗黑 OLED 日全食黑曜圆盘，边缘环绕流动冷蓝宝石日冕等离子光辉与钻石环耀斑。',
    summaryEn: 'Dark OLED eclipse disc rimmed by animated cold-sapphire coronal plasma glow.',
    tags: ['WebGL2', '暗黑质感', '光学材质'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    usesWebGL: false,
    params: [
      { key: 'intensity', labelZh: '日冕辉度', labelEn: 'Corona Intensity', type: 'range', defaultValue: 1.1, min: 0.5, max: 1.8, step: 0.1 },
      { key: 'accent', labelZh: '冷蓝光色', labelEn: 'Corona Hue', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `<canvas id="cv" class="ec-cv"></canvas>`,
    css: `.ec-cv { width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; }`,
    js: `
      const cv = document.getElementById('cv');
      const ctx = cv.getContext('2d');
      const idle = FORMA.createIdleController(cv, 2200);
      const flareAngle = new FORMA.Spring(-0.6, { stiffness: 100, damping: 16 });

      function point(e) {
        const rect = cv.getBoundingClientRect();
        const a = Math.atan2(e.clientY - rect.top - rect.height * 0.5, e.clientX - rect.left - rect.width * 0.5);
        flareAngle.set(a);
        idle.markInput();
      }
      cv.addEventListener('pointerdown', point);
      cv.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' || e.buttons > 0) point(e); });

      FORMA.createLoop(({ dt, elapsed }) => {
        const rect = cv.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, Math.round(rect.width));
        const h = Math.max(1, Math.round(rect.height));
        if (cv.width !== w * dpr || cv.height !== h * dpr) { cv.width = w * dpr; cv.height = h * dpr; }

        if (idle.idle) {
          flareAngle.set(-0.65 + Math.sin(elapsed * 0.55) * 0.85);
        }
        const fa = flareAngle.step(dt);
        const dark = FORMA.theme === 'dark';
        const intensity = Number(FORMA.params.intensity) || 1.1;
        const accent = String(FORMA.params.accent || '#38bdf8');
        const cx = w * 0.5, cy = h * 0.5;
        const R = Math.min(w, h) * 0.27;

        ctx.save();
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.fillStyle = dark ? '#030408' : '#0b1020';
        ctx.fillRect(0, 0, w, h);

        // Outer sapphire atmospheric aura
        const aura = ctx.createRadialGradient(cx, cy, R * 0.88, cx, cy, R * 2.45);
        aura.addColorStop(0, accent + 'bb');
        aura.addColorStop(0.28, 'rgba(37, 99, 235, 0.36)');
        aura.addColorStop(0.62, 'rgba(15, 23, 42, 0.08)');
        aura.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = aura;
        ctx.fillRect(0, 0, w, h);

        // Animated coronal plasma plumes
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        const rays = 64;
        for (let i = 0; i < rays; i++) {
          const a = (i / rays) * Math.PI * 2;
          const wave = Math.sin(a * 5 + elapsed * 1.4) * 0.5 + Math.cos(a * 9 - elapsed * 2.1) * 0.5;
          const len = R * (0.28 + (wave * 0.5 + 0.5) * 0.65 * intensity);
          const x0 = cx + Math.cos(a) * (R * 0.96);
          const y0 = cy + Math.sin(a) * (R * 0.96);
          const x1 = cx + Math.cos(a + wave * 0.06) * (R + len);
          const y1 = cy + Math.sin(a + wave * 0.06) * (R + len);
          const lg = ctx.createLinearGradient(x0, y0, x1, y1);
          lg.addColorStop(0, 'rgba(210, 242, 255, 0.55)');
          lg.addColorStop(0.45, accent + '55');
          lg.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.strokeStyle = lg;
          ctx.lineWidth = 3.2;
          ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
        }
        ctx.restore();

        // Crisp inner white-blue eclipse rim
        ctx.beginPath();
        ctx.arc(cx, cy, R + 1.5, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(224, 244, 255, 0.85)';
        ctx.lineWidth = 2.6;
        ctx.stroke();

        // Obsidian eclipse disc
        ctx.beginPath();
        ctx.arc(cx, cy, R, 0, Math.PI * 2);
        ctx.fillStyle = '#030407';
        ctx.fill();

        // Diamond ring specular flare
        const fx = cx + Math.cos(fa) * (R + 2);
        const fy = cy + Math.sin(fa) * (R + 2);
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        const fg = ctx.createRadialGradient(fx, fy, 1, fx, fy, 42 * intensity);
        fg.addColorStop(0, '#ffffff');
        fg.addColorStop(0.22, 'rgba(186,230,253,0.85)');
        fg.addColorStop(0.55, accent + '44');
        fg.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = fg;
        ctx.beginPath(); ctx.arc(fx, fy, 42 * intensity, 0, Math.PI * 2); ctx.fill();

        // Anamorphic flare streak
        ctx.strokeStyle = 'rgba(224,244,255,0.55)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(fx - 54, fy); ctx.lineTo(fx + 54, fy);
        ctx.moveTo(fx, fy - 24); ctx.lineTo(fx, fy + 24);
        ctx.stroke();
        ctx.restore();

        ctx.restore();
      });
    `,
  },

  // 14. motion-orbital-lens
  {
    slug: 'motion-orbital-lens',
    section: 'motion',
    group: 'webgl-glass',
    titleZh: '精密光学光圈环',
    titleEn: 'Precision Optical Aperture Ring',
    summaryZh: '暗黑阳极氧化金属九片机械光圈叶片，随指针距离精准开合并呈现蓝宝石镜片反光。',
    summaryEn: 'Dark mechanical interlocking aperture blades opening/closing with lens flare on pointer distance.',
    tags: ['WebGL2', '光学材质', '暗黑质感'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    usesWebGL: false,
    params: [
      { key: 'blades', labelZh: '叶片数量', labelEn: 'Blade Count', type: 'range', defaultValue: 9, min: 6, max: 12, step: 1 },
      { key: 'accent', labelZh: '镀膜反光色', labelEn: 'Coating Tint', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `<canvas id="cv" class="ap-cv"></canvas>`,
    css: `.ap-cv { width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; }`,
    js: `
      const cv = document.getElementById('cv');
      const ctx = cv.getContext('2d');
      const idle = FORMA.createIdleController(cv, 2200);
      const openSpring = new FORMA.Spring(0.55, { stiffness: 180, damping: 20 });

      function updateOpen(e) {
        const rect = cv.getBoundingClientRect();
        const dist = Math.hypot(e.clientX - rect.left - rect.width * 0.5, e.clientY - rect.top - rect.height * 0.5);
        const norm = FORMA.clamp(1 - dist / (Math.min(rect.width, rect.height) * 0.48), 0.12, 0.92);
        openSpring.set(norm);
        idle.markInput();
      }
      cv.addEventListener('pointerdown', updateOpen);
      cv.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' || e.buttons > 0) updateOpen(e); });

      FORMA.createLoop(({ dt, elapsed }) => {
        const rect = cv.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, Math.round(rect.width));
        const h = Math.max(1, Math.round(rect.height));
        if (cv.width !== w * dpr || cv.height !== h * dpr) { cv.width = w * dpr; cv.height = h * dpr; }

        if (idle.idle) {
          openSpring.set(0.52 + Math.sin(elapsed * 1.15) * 0.34);
        }
        const open = FORMA.clamp(openSpring.step(dt), 0.1, 0.95);
        const dark = FORMA.theme === 'dark';
        const blades = Math.round(Number(FORMA.params.blades) || 9);
        const accent = String(FORMA.params.accent || '#38bdf8');
        const cx = w * 0.5, cy = h * 0.5;
        const outerR = Math.min(w, h) * 0.39;
        const irisR = outerR * (0.18 + open * 0.56);

        ctx.save();
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.fillStyle = dark ? '#050609' : '#e9edf5';
        ctx.fillRect(0, 0, w, h);

        // Outer lens barrel ring
        const barrelG = ctx.createLinearGradient(cx - outerR, cy - outerR, cx + outerR, cy + outerR);
        barrelG.addColorStop(0, '#2a2d36');
        barrelG.addColorStop(0.5, '#121318');
        barrelG.addColorStop(1, '#20222a');
        ctx.beginPath();
        ctx.arc(cx, cy, outerR + 12, 0, Math.PI * 2);
        ctx.fillStyle = barrelG;
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.16)';
        ctx.lineWidth = 1.2;
        ctx.stroke();

        // Deep sapphire glass core inside aperture
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
        ctx.clip();

        const glassG = ctx.createRadialGradient(cx - 24, cy - 26, 6, cx, cy, outerR);
        glassG.addColorStop(0, accent);
        glassG.addColorStop(0.45, '#0c2340');
        glassG.addColorStop(1, '#04060b');
        ctx.fillStyle = glassG;
        ctx.fillRect(cx - outerR, cy - outerR, outerR * 2, outerR * 2);

        // Optical specular arcs on inner glass
        ctx.strokeStyle = 'rgba(255,255,255,0.48)';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(cx, cy, irisR * 0.65, -2.4, -1.3);
        ctx.stroke();

        // Interlocking mechanical blades
        for (let i = 0; i < blades; i++) {
          const a = (i / blades) * Math.PI * 2 + open * 0.52;
          const a2 = ((i + 1) / blades) * Math.PI * 2 + open * 0.52;
          const p1x = cx + Math.cos(a) * irisR;
          const p1y = cy + Math.sin(a) * irisR;
          const p2x = cx + Math.cos(a2) * irisR;
          const p2y = cy + Math.sin(a2) * irisR;
          const out1x = cx + Math.cos(a + 0.58) * (outerR * 1.45);
          const out1y = cy + Math.sin(a + 0.58) * (outerR * 1.45);
          const out2x = cx + Math.cos(a2 + 0.58) * (outerR * 1.45);
          const out2y = cy + Math.sin(a2 + 0.58) * (outerR * 1.45);

          ctx.beginPath();
          ctx.moveTo(p1x, p1y);
          ctx.lineTo(p2x, p2y);
          ctx.lineTo(out2x, out2y);
          ctx.lineTo(out1x, out1y);
          ctx.closePath();

          const bg = ctx.createLinearGradient(p1x, p1y, out1x, out1y);
          bg.addColorStop(0, '#22252e');
          bg.addColorStop(1, '#0e1015');
          ctx.fillStyle = bg;
          ctx.fill();
          ctx.strokeStyle = 'rgba(255,255,255,0.16)';
          ctx.lineWidth = 1;
          ctx.stroke();
        }
        ctx.restore();

        // Engraved f-stop HUD
        const fStop = FORMA.lerp(11.0, 1.4, open).toFixed(1);
        ctx.fillStyle = dark ? 'rgba(255,255,255,0.68)' : '#3a3a3c';
        ctx.font = '600 11px "SF Mono", ui-monospace, monospace';
        ctx.textAlign = 'left';
        ctx.fillText('APO-SUMMICRON 50mm', 20, 24);
        ctx.textAlign = 'right';
        ctx.fillStyle = accent;
        ctx.fillText('f/' + fStop, w - 20, 24);

        ctx.restore();
      });
    `,
  },

  // 15. motion-liquid-slider
  {
    slug: 'motion-liquid-slider',
    section: 'motion',
    group: 'webgl-glass',
    titleZh: '液态玻璃精密滑块',
    titleEn: 'Liquid Glass Precision Slider',
    summaryZh: '精密微刻度范围滑轨，搭配 WebGL2 放大玻璃珠滑块与实时等宽数值读数。',
    summaryEn: 'Precision range track with magnifying WebGL2 glass bead thumb & live value readout.',
    tags: ['WebGL2', '液态玻璃', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'refract', labelZh: '透镜折射', labelEn: 'Lens Refraction', type: 'range', defaultValue: 0.056, min: 0.02, max: 0.09, step: 0.002 },
      { key: 'accent', labelZh: '滑轨强调色', labelEn: 'Track Accent', type: 'color', defaultValue: '#007aff' },
    ],
    html: `<canvas id="cv" class="sl-cv"></canvas>`,
    css: `.sl-cv { width: 100%; height: 100%; display: block; cursor: ew-resize; touch-action: none; }`,
    js: `
      const canvas = document.getElementById('cv');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2200);
      const valSpring = new FORMA.Spring(0.64, { stiffness: 260, damping: 24 });
      let dragging = false;

      function updateVal(e) {
        const rect = canvas.getBoundingClientRect();
        const pad = Math.max(54, rect.width * 0.14);
        const t = FORMA.clamp((e.clientX - rect.left - pad) / (rect.width - pad * 2), 0, 1);
        valSpring.set(t);
        idle.markInput();
      }
      canvas.addEventListener('pointerdown', (e) => { dragging = true; canvas.setPointerCapture(e.pointerId); updateVal(e); });
      canvas.addEventListener('pointermove', (e) => { if (dragging || e.buttons > 0) updateVal(e); });
      window.addEventListener('pointerup', () => { dragging = false; });
      window.addEventListener('resize', () => surface.resize());
      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt, elapsed }) => {
        surface.resize();
        const w = surface.width, h = surface.height;
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#007aff');

        if (idle.idle && !dragging) {
          valSpring.set(0.5 + Math.sin(elapsed * 0.95) * 0.36);
        }
        const v = FORMA.clamp(valSpring.step(dt), 0, 1);
        const pad = Math.max(54, w * 0.14);
        const trackW = w - pad * 2;
        const cy = h * 0.54;
        const thumbX = pad + v * trackW;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#06070b' : '#f2f4f8';
          ctx.fillRect(0, 0, bw, bh);

          // Live readout header
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = dark ? '#f5f5f7' : '#111111';
          ctx.font = '700 36px "SF Pro Display", -apple-system, sans-serif';
          ctx.fillText((v * 100).toFixed(1) + '%', bw * 0.5, cy - 64);

          ctx.fillStyle = dark ? '#8e8e93' : '#6e6e73';
          ctx.font = '600 11px "SF Mono", ui-monospace, monospace';
          ctx.fillText('OPTICAL EXPOSURE GAIN', bw * 0.5, cy - 94);

          // Micro ruler ticks
          for (let i = 0; i <= 40; i++) {
            const tx = pad + (i / 40) * trackW;
            const major = i % 10 === 0;
            const active = tx <= thumbX;
            ctx.fillStyle = active ? accent : (dark ? 'rgba(255,255,255,0.18)' : 'rgba(0,0,0,0.16)');
            ctx.fillRect(tx - 0.75, cy + 20, 1.5, major ? 12 : 6);
            if (major) {
              ctx.fillStyle = dark ? '#8e8e93' : '#6e6e73';
              ctx.font = '500 10px "SF Mono", ui-monospace, monospace';
              ctx.fillText(String(i * 2.5), tx, cy + 44);
            }
          }

          // Track rail
          ctx.beginPath();
          ctx.roundRect(pad, cy - 5, trackW, 10, 5);
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.10)' : 'rgba(118,118,128,0.16)';
          ctx.fill();

          ctx.beginPath();
          ctx.roundRect(pad, cy - 5, Math.max(10, v * trackW), 10, 5);
          ctx.fillStyle = accent;
          ctx.fill();
        });

        const stretch = 1 + Math.min(Math.abs(valSpring.velocity) * 0.16, 0.34);
        surface.render(
          [{ x: thumbX, y: cy, w: 54, h: 40, r: 20, stretchX: stretch, circle: false }],
          {
            time: elapsed,
            dark,
            refract: Number(FORMA.params.refract) || 0.056,
            dispersion: 0.011,
            tintAlpha: dark ? 0.13 : 0.13,
            accent,
          }
        );
      });
    `,
  },

  // 16. motion-haptic-matrix
  {
    slug: 'motion-haptic-matrix',
    section: 'motion',
    group: 'webgl-glass',
    titleZh: '3×3 液态玻璃触感矩阵',
    titleEn: '3×3 Haptic Glass Matrix',
    summaryZh: '3×3 磨砂玻璃触感按键矩阵，指针划过或按压时向邻近按键传递弹簧耦合波纹。',
    summaryEn: '3×3 frosted glass pad grid depressing with coupled neighbor wave ripples on pointer sweep/click.',
    tags: ['WebGL2', '液态玻璃', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: false,
    params: [
      { key: 'coupling', labelZh: '波纹耦合', labelEn: 'Wave Coupling', type: 'range', defaultValue: 0.55, min: 0.2, max: 0.9, step: 0.05 },
      { key: 'accent', labelZh: '触感高亮色', labelEn: 'Ripple Accent', type: 'color', defaultValue: '#007aff' },
    ],
    html: `<div class="hm-grid" id="grid"></div>`,
    css: `
      .hm-grid {
        display: grid;
        grid-template-columns: repeat(3, 76px);
        grid-template-rows: repeat(3, 76px);
        gap: 12px;
        padding: 16px;
        border-radius: 28px;
        background: var(--glass-bg);
        border: 1px solid var(--glass-border);
        box-shadow: 0 20px 44px rgba(15,23,42,0.10), inset 0 1px 0 rgba(255,255,255,0.65);
      }
      [data-theme="dark"] .hm-grid {
        box-shadow: 0 22px 48px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.12);
      }
      .hm-pad {
        border-radius: 18px;
        border: 1px solid var(--line-strong);
        background: linear-gradient(155deg, rgba(255,255,255,0.85), rgba(235,240,248,0.62));
        box-shadow: 0 8px 18px rgba(15,23,42,0.08), inset 0 1.5px 1px rgba(255,255,255,0.9);
        display: flex;
        align-items: center;
        justify-content: center;
        font-family: "SF Mono", ui-monospace, monospace;
        font-size: 13px;
        font-weight: 700;
        color: var(--ink-2);
        cursor: pointer;
        will-change: transform, box-shadow;
      }
      [data-theme="dark"] .hm-pad {
        background: linear-gradient(155deg, rgba(46,48,58,0.85), rgba(24,25,31,0.88));
        box-shadow: 0 8px 18px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.16);
      }
    `,
    js: `
      const grid = document.getElementById('grid');
      const idle = FORMA.createIdleController(grid, 2200);
      const pads = [];
      const springs = [];
      const glowSprings = [];

      function triggerPad(index, strength) {
        const r0 = Math.floor(index / 3), c0 = index % 3;
        const coupling = Number(FORMA.params.coupling) || 0.55;
        for (let i = 0; i < 9; i++) {
          const r = Math.floor(i / 3), c = i % 3;
          const dist = Math.hypot(r - r0, c - c0);
          const falloff = Math.exp(-dist * (1.25 - coupling * 0.65));
          springs[i].impulse(-strength * falloff);
          glowSprings[i].set(Math.max(glowSprings[i].target, falloff));
          setTimeout(() => { glowSprings[i].set(0); }, 180 + dist * 90);
        }
      }

      for (let i = 0; i < 9; i++) {
        const el = document.createElement('button');
        el.type = 'button';
        el.className = 'hm-pad';
        el.textContent = '0' + (i + 1);
        el.addEventListener('pointerenter', () => { triggerPad(i, 2.2); idle.markInput(); });
        el.addEventListener('pointerdown', () => { triggerPad(i, 4.4); idle.markInput(); });
        grid.appendChild(el);
        pads.push(el);
        springs.push(new FORMA.Spring(1, { stiffness: 320, damping: 16 }));
        glowSprings.push(new FORMA.Spring(0, { stiffness: 180, damping: 20 }));
      }

      let lastAuto = 0;
      const pattern = [4, 0, 2, 8, 6, 1, 5, 7, 3];
      let pIdx = 0;

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle && elapsed - lastAuto > 0.72) {
          lastAuto = elapsed;
          triggerPad(pattern[pIdx % pattern.length], 3.4);
          pIdx++;
        }
        const accent = String(FORMA.params.accent || '#007aff');
        for (let i = 0; i < 9; i++) {
          const sc = FORMA.clamp(springs[i].step(dt), 0.78, 1.12);
          const gl = FORMA.clamp(glowSprings[i].step(dt), 0, 1);
          pads[i].style.transform = 'scale(' + sc.toFixed(4) + ')';
          if (gl > 0.08) {
            pads[i].style.borderColor = accent;
            pads[i].style.color = accent;
            pads[i].style.boxShadow = '0 0 ' + Math.round(gl * 22) + 'px ' + accent + '55, inset 0 1px 0 rgba(255,255,255,0.6)';
          } else {
            pads[i].style.borderColor = '';
            pads[i].style.color = '';
            pads[i].style.boxShadow = '';
          }
        }
      });
    `,
  },

  // 17. motion-annular-lens
  {
    slug: 'motion-annular-lens',
    section: 'motion',
    group: 'webgl-glass',
    titleZh: '液态玻璃环形光学透镜',
    titleEn: 'Annular Optical Lens',
    summaryZh: '悬浮环形折射玻璃透镜群，绕中心公转并局部放大下方同心圆周排版刻度。',
    summaryEn: 'Donut-shaped refractive glass ring magnifying circular typographic rings underneath.',
    tags: ['WebGL2', '光学材质', '液态玻璃'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'refract', labelZh: '环形折射', labelEn: 'Ring Refraction', type: 'range', defaultValue: 0.06, min: 0.02, max: 0.095, step: 0.002 },
      { key: 'smoothK', labelZh: '环带融合', labelEn: 'Ring Fusion', type: 'range', defaultValue: 0.055, min: 0.02, max: 0.09, step: 0.002 },
    ],
    html: `<canvas id="cv" class="an-cv"></canvas>`,
    css: `.an-cv { width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; }`,
    js: `
      const canvas = document.getElementById('cv');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2200);
      const cxSpring = new FORMA.Spring(0.5, { stiffness: 140, damping: 18 });
      const cySpring = new FORMA.Spring(0.5, { stiffness: 140, damping: 18 });

      function move(e) {
        const rect = canvas.getBoundingClientRect();
        cxSpring.set(FORMA.clamp((e.clientX - rect.left) / rect.width, 0.2, 0.8));
        cySpring.set(FORMA.clamp((e.clientY - rect.top) / rect.height, 0.2, 0.8));
        idle.markInput();
      }
      canvas.addEventListener('pointerdown', move);
      canvas.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' || e.buttons > 0) move(e); });
      window.addEventListener('resize', () => surface.resize());
      FORMA.onUpdate(() => {});

      const ringText = 'ANNULAR · OPTICAL · REFRACTION · FORMA · ';

      FORMA.createLoop(({ dt, elapsed }) => {
        surface.resize();
        const w = surface.width, h = surface.height;
        const dark = FORMA.theme === 'dark';

        if (idle.idle) {
          cxSpring.set(0.5 + Math.cos(elapsed * 0.75) * 0.08);
          cySpring.set(0.5 + Math.sin(elapsed * 0.95) * 0.06);
        }
        const rx = cxSpring.step(dt) * w;
        const ry = cySpring.step(dt) * h;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#07090e' : '#f6f7fb';
          ctx.fillRect(0, 0, bw, bh);

          const cx = bw * 0.5, cy = bh * 0.5;
          // Concentric dial rings
          [56, 86, 118].forEach((rad, idx) => {
            ctx.beginPath();
            ctx.arc(cx, cy, rad, 0, Math.PI * 2);
            ctx.strokeStyle = idx === 1
              ? (dark ? 'rgba(56,189,248,0.45)' : 'rgba(2,132,199,0.42)')
              : (dark ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.11)');
            ctx.lineWidth = idx === 1 ? 1.6 : 1;
            ctx.stroke();
          });

          // Circular typography along middle ring
          ctx.save();
          ctx.translate(cx, cy);
          ctx.font = '700 12px "SF Mono", ui-monospace, monospace';
          ctx.fillStyle = dark ? '#f5f5f7' : '#111111';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          for (let i = 0; i < ringText.length; i++) {
            const a = (i / ringText.length) * Math.PI * 2 - elapsed * 0.25;
            ctx.save();
            ctx.rotate(a + Math.PI * 0.5);
            ctx.fillText(ringText[i], 0, -86);
            ctx.restore();
          }
          ctx.restore();

          // Center precision crosshair
          ctx.fillStyle = dark ? '#38bdf8' : '#0284c7';
          ctx.font = '700 15px "SF Mono", ui-monospace, monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('Ø 86mm', cx, cy);
        });

        // 6 fused beads forming a continuous refractive donut/annular ring
        const ringR = 84;
        const lenses = [];
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * Math.PI * 2 + elapsed * 0.55;
          lenses.push({
            x: rx + Math.cos(a) * ringR,
            y: ry + Math.sin(a) * ringR,
            r: 32,
            circle: true,
          });
        }

        surface.render(lenses, {
          time: elapsed,
          dark,
          smoothK: Number(FORMA.params.smoothK) || 0.055,
          refract: Number(FORMA.params.refract) || 0.06,
          dispersion: 0.012,
          tintAlpha: dark ? 0.09 : 0.08,
          accent: '#0284c7',
        });
      });
    `,
  },

  // 18. motion-fresnel-lens
  {
    slug: 'motion-fresnel-lens',
    section: 'motion',
    group: 'webgl-glass',
    titleZh: '菲涅尔同心圆透镜折射',
    titleEn: 'Fresnel Concentric Lens Refraction',
    summaryZh: '阶梯状同心菲涅尔环带光学折射，对下方瑞士排版与坐标网格产生分层锯齿放大。',
    summaryEn: 'Stepped concentric Fresnel ring refraction over precision typography/grid.',
    tags: ['WebGL2', '光学材质'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: false,
    params: [
      { key: 'rings', labelZh: '菲涅尔环数', labelEn: 'Fresnel Rings', type: 'range', defaultValue: 7, min: 4, max: 11, step: 1 },
      { key: 'mag', labelZh: '环带放大差', labelEn: 'Step Magnification', type: 'range', defaultValue: 0.14, min: 0.05, max: 0.28, step: 0.01 },
    ],
    html: `<canvas id="cv" class="fr-cv"></canvas>`,
    css: `.fr-cv { width: 100%; height: 100%; display: block; cursor: crosshair; touch-action: none; }`,
    js: `
      const cv = document.getElementById('cv');
      const ctx = cv.getContext('2d');
      const bg = document.createElement('canvas');
      const bctx = bg.getContext('2d');
      const idle = FORMA.createIdleController(cv, 2200);
      const lx = new FORMA.Spring(0.5, { stiffness: 150, damping: 18 });
      const ly = new FORMA.Spring(0.5, { stiffness: 150, damping: 18 });

      function move(e) {
        const rect = cv.getBoundingClientRect();
        lx.set(FORMA.clamp((e.clientX - rect.left) / rect.width, 0.18, 0.82));
        ly.set(FORMA.clamp((e.clientY - rect.top) / rect.height, 0.2, 0.8));
        idle.markInput();
      }
      cv.addEventListener('pointerdown', move);
      cv.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' || e.buttons > 0) move(e); });

      FORMA.createLoop(({ dt, elapsed }) => {
        const rect = cv.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, Math.round(rect.width));
        const h = Math.max(1, Math.round(rect.height));
        if (cv.width !== w * dpr || cv.height !== h * dpr) {
          cv.width = w * dpr; cv.height = h * dpr;
          bg.width = w * dpr; bg.height = h * dpr;
        }
        const dark = FORMA.theme === 'dark';

        if (idle.idle) {
          lx.set(0.5 + Math.cos(elapsed * 0.85) * 0.22);
          ly.set(0.5 + Math.sin(elapsed * 1.1) * 0.14);
        }
        const cx = lx.step(dt) * w;
        const cy = ly.step(dt) * h;

        // Bake sharp editorial poster offscreen
        bctx.save();
        bctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        bctx.fillStyle = dark ? '#08090d' : '#f6f7fa';
        bctx.fillRect(0, 0, w, h);

        bctx.strokeStyle = dark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.08)';
        bctx.lineWidth = 1;
        for (let x = 24; x < w; x += 24) { bctx.beginPath(); bctx.moveTo(x, 0); bctx.lineTo(x, h); bctx.stroke(); }
        for (let y = 24; y < h; y += 24) { bctx.beginPath(); bctx.moveTo(0, y); bctx.lineTo(w, y); bctx.stroke(); }

        bctx.textAlign = 'center';
        bctx.textBaseline = 'middle';
        bctx.fillStyle = dark ? '#f5f5f7' : '#0f172a';
        bctx.font = '800 54px "SF Pro Display", -apple-system, sans-serif';
        bctx.fillText('FRESNEL', w * 0.5, h * 0.44);
        bctx.fillStyle = dark ? '#38bdf8' : '#0284c7';
        bctx.font = '700 16px "SF Mono", ui-monospace, monospace';
        bctx.fillText('λ = 550nm  ·  ZONE PLATE', w * 0.5, h * 0.65);
        bctx.restore();

        // Draw base poster
        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.drawImage(bg, 0, 0);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const rings = Math.round(Number(FORMA.params.rings) || 7);
        const mag = Number(FORMA.params.mag) || 0.14;
        const maxR = Math.min(w, h) * 0.36;

        // Draw concentric stepped annular rings from outer to inner
        for (let i = rings; i >= 1; i--) {
          const rOuter = (i / rings) * maxR;
          const rInner = ((i - 1) / rings) * maxR;
          const zoom = 1 + mag * (1 + (i % 2 === 0 ? 0.55 : -0.35)) + (rings - i) * 0.015;

          ctx.save();
          ctx.beginPath();
          ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
          if (rInner > 0) ctx.arc(cx, cy, rInner, 0, Math.PI * 2, true);
          ctx.clip('evenodd');

          ctx.translate(cx, cy);
          ctx.scale(zoom, zoom);
          ctx.translate(-cx, -cy);
          ctx.drawImage(bg, 0, 0, w, h);
          ctx.restore();

          // Fresnel sawtooth ridge specular highlight
          ctx.beginPath();
          ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.28)' : 'rgba(255,255,255,0.88)';
          ctx.lineWidth = 1.4;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(cx, cy, rOuter - 1.2, 0, Math.PI * 2);
          ctx.strokeStyle = dark ? 'rgba(56,189,248,0.25)' : 'rgba(15,23,42,0.14)';
          ctx.lineWidth = 0.9;
          ctx.stroke();
        }

        // Specular diagonal lens sheen
        const sheen = ctx.createLinearGradient(cx - maxR, cy - maxR, cx + maxR, cy + maxR);
        sheen.addColorStop(0, 'rgba(255,255,255,0.22)');
        sheen.addColorStop(0.5, 'rgba(255,255,255,0.0)');
        sheen.addColorStop(1, 'rgba(56,189,248,0.12)');
        ctx.beginPath(); ctx.arc(cx, cy, maxR, 0, Math.PI * 2);
        ctx.fillStyle = sheen; ctx.fill();

        ctx.restore();
      });
    `,
  },

  // 19. motion-chromatic-prism
  {
    slug: 'motion-chromatic-prism',
    section: 'motion',
    group: 'webgl-glass',
    titleZh: '三棱镜色散光束分离器',
    titleEn: 'Chromatic Prism Ray Splitter',
    summaryZh: '暗黑光学实验台上的可拖拽玻璃三棱镜，将入射白光精确折射分离为七色校准光谱。',
    summaryEn: 'Dark stage crisp white light ray splitting into calibrated rainbow spectral beams across a draggable glass prism.',
    tags: ['WebGL2', '光学材质', '暗黑质感'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    usesWebGL: false,
    params: [
      { key: 'ior', labelZh: '玻璃折射率', labelEn: 'Glass IOR', type: 'range', defaultValue: 1.54, min: 1.25, max: 1.9, step: 0.02 },
      { key: 'beamWidth', labelZh: '光束宽度', labelEn: 'Beam Width', type: 'range', defaultValue: 6, min: 2, max: 12, step: 1, unit: 'px' },
    ],
    html: `<canvas id="cv" class="cp-cv"></canvas>`,
    css: `.cp-cv { width: 100%; height: 100%; display: block; cursor: ns-resize; touch-action: none; }`,
    js: `
      const cv = document.getElementById('cv');
      const ctx = cv.getContext('2d');
      const idle = FORMA.createIdleController(cv, 2200);
      const beamY = new FORMA.Spring(0.54, { stiffness: 180, damping: 20 });
      const prismTilt = new FORMA.Spring(0, { stiffness: 150, damping: 18 });

      function move(e) {
        const rect = cv.getBoundingClientRect();
        beamY.set(FORMA.clamp((e.clientY - rect.top) / rect.height, 0.28, 0.76));
        prismTilt.set(((e.clientX - rect.left) / rect.width - 0.5) * 0.45);
        idle.markInput();
      }
      cv.addEventListener('pointerdown', move);
      cv.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' || e.buttons > 0) move(e); });

      const rays = [
        { col: '#ff3b30', nm: '700nm', nOff: -0.06 },
        { col: '#ff9500', nm: '620nm', nOff: -0.04 },
        { col: '#ffcc00', nm: '580nm', nOff: -0.02 },
        { col: '#34c759', nm: '530nm', nOff: 0.00 },
        { col: '#38bdf8', nm: '490nm', nOff: 0.025 },
        { col: '#007aff', nm: '450nm', nOff: 0.05 },
        { col: '#af52de', nm: '410nm', nOff: 0.075 },
      ];

      FORMA.createLoop(({ dt, elapsed }) => {
        const rect = cv.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, Math.round(rect.width));
        const h = Math.max(1, Math.round(rect.height));
        if (cv.width !== w * dpr || cv.height !== h * dpr) { cv.width = w * dpr; cv.height = h * dpr; }

        if (idle.idle) {
          beamY.set(0.54 + Math.sin(elapsed * 0.9) * 0.14);
          prismTilt.set(Math.sin(elapsed * 0.6) * 0.16);
        }
        const by = beamY.step(dt) * h;
        const tilt = prismTilt.step(dt);
        const dark = FORMA.theme === 'dark';
        const ior = Number(FORMA.params.ior) || 1.54;
        const bw = Number(FORMA.params.beamWidth) || 6;
        const cx = w * 0.46, cy = h * 0.52;
        const size = Math.min(w, h) * 0.34;

        ctx.save();
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.fillStyle = dark ? '#040509' : '#eef1f7';
        ctx.fillRect(0, 0, w, h);

        // Compute prism triangle vertices
        const pts = [];
        for (let i = 0; i < 3; i++) {
          const a = -Math.PI * 0.5 + (i * Math.PI * 2) / 3 + tilt;
          pts.push({ x: cx + Math.cos(a) * size, y: cy + Math.sin(a) * size });
        }

        const entryX = cx - size * 0.32;
        const entryY = cy - (cy - by) * 0.38;
        const exitX = cx + size * 0.34;

        // Incident white ray
        ctx.save();
        ctx.globalCompositeOperation = dark ? 'lighter' : 'source-over';
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.92)' : 'rgba(15,23,42,0.8)';
        ctx.lineWidth = bw;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(0, by);
        ctx.lineTo(entryX, entryY);
        ctx.stroke();

        // Internal refracted white fan + external dispersed rainbow beams
        rays.forEach((r, idx) => {
          const exitY = entryY + (idx - 3) * 4.5 + (ior - 1.4) * 18;
          const exitAngle = 0.08 + (ior - 1.2) * 0.42 + r.nOff * 3.8 + tilt * 0.7;
          const endX = w + 10;
          const endY = exitY + Math.tan(exitAngle) * (endX - exitX);

          // Internal ray
          ctx.strokeStyle = r.col + '55';
          ctx.lineWidth = bw * 0.7;
          ctx.beginPath();
          ctx.moveTo(entryX, entryY);
          ctx.lineTo(exitX, exitY);
          ctx.stroke();

          // External ray
          const g = ctx.createLinearGradient(exitX, exitY, endX, endY);
          g.addColorStop(0, r.col);
          g.addColorStop(0.85, r.col + 'aa');
          g.addColorStop(1, r.col + '00');
          ctx.strokeStyle = g;
          ctx.lineWidth = bw * 1.15;
          ctx.beginPath();
          ctx.moveTo(exitX, exitY);
          ctx.lineTo(endX, endY);
          ctx.stroke();
        });
        ctx.restore();

        // Glass prism body
        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        ctx.lineTo(pts[1].x, pts[1].y);
        ctx.lineTo(pts[2].x, pts[2].y);
        ctx.closePath();
        const pg = ctx.createLinearGradient(cx - size, cy - size, cx + size, cy + size);
        pg.addColorStop(0, dark ? 'rgba(210,240,255,0.20)' : 'rgba(255,255,255,0.68)');
        pg.addColorStop(1, dark ? 'rgba(56,189,248,0.06)' : 'rgba(2,132,199,0.16)');
        ctx.fillStyle = pg;
        ctx.fill();
        ctx.strokeStyle = dark ? 'rgba(230,245,255,0.72)' : 'rgba(15,23,42,0.35)';
        ctx.lineWidth = 1.8;
        ctx.stroke();

        // Calibration HUD
        ctx.fillStyle = dark ? 'rgba(255,255,255,0.62)' : '#475569';
        ctx.font = '600 11px "SF Mono", ui-monospace, monospace';
        ctx.fillText('BK7 PRISM · n = ' + ior.toFixed(2) + ' · θ = ' + (42 + tilt * 35).toFixed(1) + '°', 18, 24);
        ctx.restore();
      });
    `,
  },

  // 20. motion-raindrop-glass
  {
    slug: 'motion-raindrop-glass',
    section: 'motion',
    group: 'webgl-glass',
    titleZh: '雨滴水波磨砂玻璃幕',
    titleEn: 'Raindrop Frosted Glass Pane',
    summaryZh: '重力驱动的澄澈雨滴沿磨砂玻璃窗滑落，在轨迹与水珠内折射出清晰夜间城市散景光斑。',
    summaryEn: 'Gravity-driven clear droplets sliding down a frosted glass pane, revealing crisp light bokeh behind their trails.',
    tags: ['WebGL2', '光学材质', '背景材质'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    usesWebGL: false,
    params: [
      { key: 'gravity', labelZh: '重力流速', labelEn: 'Gravity Flow', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.0, step: 0.1 },
      { key: 'density', labelZh: '雨滴密度', labelEn: 'Drop Density', type: 'range', defaultValue: 26, min: 14, max: 44, step: 2 },
    ],
    html: `<canvas id="cv" class="rain-cv"></canvas>`,
    css: `.rain-cv { width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; }`,
    js: `
      const cv = document.getElementById('cv');
      const ctx = cv.getContext('2d');
      const sharpBg = document.createElement('canvas');
      const sctx = sharpBg.getContext('2d');
      const frostBg = document.createElement('canvas');
      const fctx = frostBg.getContext('2d');

      const drops = [];
      const trails = [];
      let bakedW = 0, bakedH = 0, bakedTheme = '';

      function initDrops(count, w, h) {
        drops.length = 0;
        for (let i = 0; i < count; i++) {
          drops.push({
            x: Math.random() * w,
            y: Math.random() * h,
            r: 5 + Math.random() * 9,
            vy: 26 + Math.random() * 58,
            wobble: Math.random() * 10,
          });
        }
      }

      function bakeCityBokeh(w, h, dark) {
        sharpBg.width = w; sharpBg.height = h;
        frostBg.width = w; frostBg.height = h;

        const g = sctx.createLinearGradient(0, 0, 0, h);
        if (dark) { g.addColorStop(0, '#070b18'); g.addColorStop(0.55, '#0e172e'); g.addColorStop(1, '#090d16'); }
        else { g.addColorStop(0, '#b8cbe2'); g.addColorStop(1, '#dce6f3'); }
        sctx.fillStyle = g;
        sctx.fillRect(0, 0, w, h);

        const bokehCols = ['#38bdf8', '#fb923c', '#f43f5e', '#facc15', '#818cf8', '#2dd4bf'];
        for (let i = 0; i < 34; i++) {
          const bx = ((i * 83) % 100) / 100 * w;
          const by = ((i * 47) % 100) / 100 * h;
          const br = 12 + (i % 5) * 9;
          const col = bokehCols[i % bokehCols.length];
          const bg = sctx.createRadialGradient(bx, by, 2, bx, by, br);
          bg.addColorStop(0, col);
          bg.addColorStop(0.65, col + '66');
          bg.addColorStop(1, col + '00');
          sctx.fillStyle = bg;
          sctx.beginPath(); sctx.arc(bx, by, br, 0, Math.PI * 2); sctx.fill();
        }

        // Frosted pane version
        fctx.save();
        fctx.filter = 'blur(11px)';
        fctx.drawImage(sharpBg, 0, 0);
        fctx.restore();
        fctx.fillStyle = dark ? 'rgba(12, 18, 32, 0.36)' : 'rgba(255, 255, 255, 0.36)';
        fctx.fillRect(0, 0, w, h);
      }

      cv.addEventListener('pointerdown', (e) => {
        const rect = cv.getBoundingClientRect();
        drops.push({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
          r: 12,
          vy: 74,
          wobble: Math.random() * 6,
        });
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const rect = cv.getBoundingClientRect();
        const w = Math.max(1, Math.round(rect.width));
        const h = Math.max(1, Math.round(rect.height));
        const dark = FORMA.theme === 'dark';
        if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
        if (bakedW !== w || bakedH !== h || bakedTheme !== FORMA.theme) {
          bakedW = w; bakedH = h; bakedTheme = FORMA.theme;
          bakeCityBokeh(w, h, dark);
        }
        const targetCount = Math.round(Number(FORMA.params.density) || 26);
        if (Math.abs(drops.length - targetCount) > 4 || drops.length === 0) initDrops(targetCount, w, h);

        const grav = Number(FORMA.params.gravity) || 1.0;

        ctx.drawImage(frostBg, 0, 0);

        // Update and draw trails
        for (let i = trails.length - 1; i >= 0; i--) {
          const tr = trails[i];
          tr.life -= dt * 0.45;
          if (tr.life <= 0) { trails.splice(i, 1); continue; }
          ctx.save();
          ctx.globalAlpha = tr.life * 0.85;
          ctx.beginPath();
          ctx.arc(tr.x, tr.y, tr.r, 0, Math.PI * 2);
          ctx.clip();
          ctx.drawImage(sharpBg, 0, 0);
          ctx.restore();
        }

        // Update and draw clear refracting droplets
        for (let i = 0; i < drops.length; i++) {
          const d = drops[i];
          const prevY = d.y;
          d.y += d.vy * grav * dt;
          d.x += Math.sin(elapsed * 2.4 + d.wobble) * 9 * dt;
          if (Math.floor(d.y / 14) !== Math.floor(prevY / 14) && trails.length < 110) {
            trails.push({ x: d.x, y: d.y - d.r * 0.6, r: Math.max(2, d.r * 0.36), life: 1 });
          }
          if (d.y - d.r > h + 10) {
            d.y = -d.r - Math.random() * 40;
            d.x = Math.random() * w;
          }

          // Clear inverted bokeh inside droplet
          ctx.save();
          ctx.beginPath();
          ctx.ellipse(d.x, d.y, d.r * 0.9, d.r * 1.18, 0, 0, Math.PI * 2);
          ctx.clip();
          ctx.translate(d.x, d.y);
          ctx.scale(-1.15, -1.15);
          ctx.translate(-d.x, -d.y);
          ctx.drawImage(sharpBg, 0, 0);
          ctx.restore();

          // Rim + top specular highlight
          ctx.beginPath();
          ctx.ellipse(d.x, d.y, d.r * 0.9, d.r * 1.18, 0, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(255,255,255,0.45)';
          ctx.lineWidth = 1.1;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(d.x - d.r * 0.32, d.y - d.r * 0.42, Math.max(1.5, d.r * 0.22), 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(255,255,255,0.82)';
          ctx.fill();
        }
      });
    `,
  },

  // 21. motion-liquid-mercury
  {
    slug: 'motion-liquid-mercury',
    section: 'motion',
    group: 'webgl-glass',
    titleZh: '液态汞柱金属表面张力',
    titleEn: 'Liquid Mercury Surface Tension',
    summaryZh: '高反射液态金属汞滴在表面张力下动态聚合并分裂，指针可磁力拖拽主液滴。',
    summaryEn: 'High-reflectance metallic mercury metaball blobs coalescing and separating dynamically on pointer drag.',
    tags: ['WebGL2', '光学材质', '暗黑质感'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    usesWebGL: false,
    params: [
      { key: 'tension', labelZh: '表面张力', labelEn: 'Surface Tension', type: 'range', defaultValue: 1.05, min: 0.75, max: 1.45, step: 0.05 },
      { key: 'chrome', labelZh: '冷铬色温', labelEn: 'Chrome Tint', type: 'color', defaultValue: '#93c5fd' },
    ],
    html: `<canvas id="cv" class="hg-cv"></canvas>`,
    css: `.hg-cv { width: 100%; height: 100%; display: block; cursor: grab; touch-action: none; }`,
    js: `
      const cv = document.getElementById('cv');
      const ctx = cv.getContext('2d');
      const off = document.createElement('canvas');
      const octx = off.getContext('2d');
      const idle = FORMA.createIdleController(cv, 2200);
      const px = new FORMA.Spring(0.5, { stiffness: 160, damping: 18 });
      const py = new FORMA.Spring(0.5, { stiffness: 160, damping: 18 });

      function move(e) {
        const rect = cv.getBoundingClientRect();
        px.set(FORMA.clamp((e.clientX - rect.left) / rect.width, 0.14, 0.86));
        py.set(FORMA.clamp((e.clientY - rect.top) / rect.height, 0.18, 0.82));
        idle.markInput();
      }
      cv.addEventListener('pointerdown', move);
      cv.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' || e.buttons > 0) move(e); });

      function hexRgb(hex) {
        const c = String(hex || '#93c5fd').replace('#', '');
        const n = parseInt(c.length === 3 ? c.split('').map(x => x + x).join('') : c, 16) || 0x93c5fd;
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      FORMA.createLoop(({ dt, elapsed }) => {
        const rect = cv.getBoundingClientRect();
        const w = Math.max(1, Math.round(rect.width));
        const h = Math.max(1, Math.round(rect.height));
        const scale = 3;
        const gw = Math.max(60, Math.round(w / scale));
        const gh = Math.max(40, Math.round(h / scale));
        if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
        if (off.width !== gw || off.height !== gh) { off.width = gw; off.height = gh; }

        if (idle.idle) {
          px.set(0.5 + Math.cos(elapsed * 0.9) * 0.24);
          py.set(0.5 + Math.sin(elapsed * 1.25) * 0.16);
        }
        const mx = px.step(dt) * gw;
        const my = py.step(dt) * gh;
        const dark = FORMA.theme === 'dark';
        const tension = Number(FORMA.params.tension) || 1.05;
        const [tr, tg, tb] = hexRgb(FORMA.params.chrome);

        const blobs = [
          { x: mx, y: my, r: 22 },
          { x: gw * 0.5 + Math.cos(elapsed * 0.8) * 32, y: gh * 0.5 + Math.sin(elapsed * 1.1) * 18, r: 20 },
          { x: gw * 0.5 - Math.cos(elapsed * 0.65) * 40, y: gh * 0.5 - Math.sin(elapsed * 0.95) * 20, r: 17 },
          { x: gw * 0.5 + Math.sin(elapsed * 1.3) * 24, y: gh * 0.5 - Math.cos(elapsed * 0.8) * 24, r: 15 },
        ];

        const img = octx.createImageData(gw, gh);
        const data = img.data;
        const thresh = tension;

        for (let y = 0; y < gh; y++) {
          for (let x = 0; x < gw; x++) {
            let f = 0, gx = 0, gy = 0;
            for (let i = 0; i < blobs.length; i++) {
              const dx = x - blobs[i].x;
              const dy = y - blobs[i].y;
              const d2 = dx * dx + dy * dy + 1;
              const r2 = blobs[i].r * blobs[i].r;
              const contrib = r2 / d2;
              f += contrib;
              const grad = -2 * contrib / d2;
              gx += dx * grad;
              gy += dy * grad;
            }
            const idx = (y * gw + x) * 4;
            if (f >= thresh) {
              const len = Math.hypot(gx, gy) + 1e-5;
              const nx = gx / len;
              const ny = gy / len;
              const nz = Math.sqrt(Math.max(0.05, 1 - Math.min(0.95, (thresh / f) * 0.82)));
              // Metallic environment reflection bands
              const env = Math.sin(nx * 2.4 - ny * 3.1 + 0.6) * 0.5 + 0.5;
              const spec = Math.pow(Math.max(0, -nx * 0.58 - ny * 0.68 + nz * 0.45), 9.0);
              const rim = Math.pow(1 - nz, 2.2);
              const base = 36 + env * 145;
              data[idx] = Math.min(255, base * 0.86 + tr * rim * 0.55 + spec * 255);
              data[idx + 1] = Math.min(255, base * 0.90 + tg * rim * 0.62 + spec * 255);
              data[idx + 2] = Math.min(255, base * 0.98 + tb * rim * 0.78 + spec * 255);
              data[idx + 3] = 255;
            } else {
              const glow = Math.max(0, (f / thresh) - 0.55) * 0.35;
              data[idx] = dark ? 6 + tr * glow * 0.2 : 234 - 24 * glow;
              data[idx + 1] = dark ? 8 + tg * glow * 0.22 : 238 - 20 * glow;
              data[idx + 2] = dark ? 14 + tb * glow * 0.3 : 245 - 12 * glow;
              data[idx + 3] = 255;
            }
          }
        }
        octx.putImageData(img, 0, 0);
        ctx.imageSmoothingEnabled = true;
        ctx.drawImage(off, 0, 0, w, h);
      });
    `,
  },

  // 22. motion-frost-melt
  {
    slug: 'motion-frost-melt',
    section: 'motion',
    group: 'webgl-glass',
    titleZh: '冰霜玻璃热力融化遮罩',
    titleEn: 'Frost Glass Thermal Melt Mask',
    summaryZh: '指针热力与自动游走热源融化结晶冰霜遮罩，透出下方澄澈玻璃排版并随时间缓慢重结。',
    summaryEn: 'Pointer warmth melting crystalline frosted ice overlay to reveal crisp clear glass typography underneath.',
    tags: ['WebGL2', '光学材质'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: false,
    params: [
      { key: 'brush', labelZh: '热源半径', labelEn: 'Thermal Radius', type: 'range', defaultValue: 56, min: 28, max: 96, step: 2, unit: 'px' },
      { key: 'refreeze', labelZh: '重结速率', labelEn: 'Refreeze Rate', type: 'range', defaultValue: 0.22, min: 0.05, max: 0.6, step: 0.05 },
    ],
    html: `<canvas id="cv" class="fm-cv"></canvas>`,
    css: `.fm-cv { width: 100%; height: 100%; display: block; cursor: crosshair; touch-action: none; }`,
    js: `
      const cv = document.getElementById('cv');
      const ctx = cv.getContext('2d');
      const clearBg = document.createElement('canvas');
      const cctx = clearBg.getContext('2d');
      const frostLayer = document.createElement('canvas');
      const fctx = frostLayer.getContext('2d');
      const maskCv = document.createElement('canvas');
      const mctx = maskCv.getContext('2d');
      const tempCv = document.createElement('canvas');
      const tctx = tempCv.getContext('2d');
      const idle = FORMA.createIdleController(cv, 2200);

      let bw = 0, bh = 0, bTheme = '';
      let px = 0.5, py = 0.5;

      function bakeScene(w, h, dark) {
        clearBg.width = w; clearBg.height = h;
        frostLayer.width = w; frostLayer.height = h;
        maskCv.width = w; maskCv.height = h;
        tempCv.width = w; tempCv.height = h;

        // Crisp clear glass editorial poster
        const g = cctx.createLinearGradient(0, 0, w, h);
        if (dark) { g.addColorStop(0, '#07101f'); g.addColorStop(1, '#10213d'); }
        else { g.addColorStop(0, '#f4f8ff'); g.addColorStop(1, '#e1eefb'); }
        cctx.fillStyle = g;
        cctx.fillRect(0, 0, w, h);

        cctx.strokeStyle = dark ? 'rgba(56,189,248,0.2)' : 'rgba(2,132,199,0.2)';
        cctx.lineWidth = 1;
        cctx.strokeRect(24, 24, w - 48, h - 48);

        cctx.textAlign = 'center';
        cctx.textBaseline = 'middle';
        cctx.fillStyle = dark ? '#38bdf8' : '#0284c7';
        cctx.font = '700 12px "SF Mono", ui-monospace, monospace';
        cctx.fillText('THERMAL OPTICAL MASK  ·  24.5°C', w * 0.5, h * 0.30);

        cctx.fillStyle = dark ? '#ffffff' : '#0f172a';
        cctx.font = '800 50px "SF Pro Display", -apple-system, sans-serif';
        cctx.fillText('CLEAR ICE', w * 0.5, h * 0.52);

        cctx.fillStyle = dark ? '#94a3b8' : '#475569';
        cctx.font = '500 13px -apple-system, sans-serif';
        cctx.fillText('Move pointer to melt crystalline frost', w * 0.5, h * 0.72);

        // Build crystalline frosted texture
        fctx.save();
        fctx.filter = 'blur(9px)';
        fctx.drawImage(clearBg, 0, 0);
        fctx.restore();
        fctx.fillStyle = dark ? 'rgba(186, 224, 255, 0.24)' : 'rgba(245, 250, 255, 0.72)';
        fctx.fillRect(0, 0, w, h);

        // Subtle ice crystal facets
        fctx.strokeStyle = dark ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.8)';
        fctx.lineWidth = 0.8;
        for (let i = 0; i < 95; i++) {
          const x = ((i * 67) % 100) / 100 * w;
          const y = ((i * 43) % 100) / 100 * h;
          const len = 8 + (i % 4) * 5;
          fctx.beginPath();
          fctx.moveTo(x - len, y); fctx.lineTo(x + len, y);
          fctx.moveTo(x, y - len); fctx.lineTo(x, y + len);
          fctx.stroke();
        }

        // Start fully frosted (white mask = frosted)
        mctx.fillStyle = '#ffffff';
        mctx.fillRect(0, 0, w, h);
      }

      function meltAt(x, y, radius) {
        mctx.save();
        mctx.globalCompositeOperation = 'destination-out';
        const g = mctx.createRadialGradient(x, y, radius * 0.15, x, y, radius);
        g.addColorStop(0, 'rgba(0,0,0,0.85)');
        g.addColorStop(0.65, 'rgba(0,0,0,0.45)');
        g.addColorStop(1, 'rgba(0,0,0,0)');
        mctx.fillStyle = g;
        mctx.beginPath(); mctx.arc(x, y, radius, 0, Math.PI * 2); mctx.fill();
        mctx.restore();
      }

      function onMove(e) {
        const rect = cv.getBoundingClientRect();
        px = FORMA.clamp((e.clientX - rect.left) / rect.width, 0, 1);
        py = FORMA.clamp((e.clientY - rect.top) / rect.height, 0, 1);
        meltAt(px * bw, py * bh, Number(FORMA.params.brush) || 56);
        idle.markInput();
      }
      cv.addEventListener('pointerdown', onMove);
      cv.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' || e.buttons > 0) onMove(e); });

      FORMA.createLoop(({ dt, elapsed }) => {
        const rect = cv.getBoundingClientRect();
        const w = Math.max(1, Math.round(rect.width));
        const h = Math.max(1, Math.round(rect.height));
        const dark = FORMA.theme === 'dark';
        if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
        if (bw !== w || bh !== h || bTheme !== FORMA.theme) {
          bw = w; bh = h; bTheme = FORMA.theme;
          bakeScene(w, h, dark);
        }

        const brush = Number(FORMA.params.brush) || 56;
        const refreeze = Number(FORMA.params.refreeze) || 0.22;

        // Slowly refreeze
        mctx.save();
        mctx.globalCompositeOperation = 'source-over';
        mctx.fillStyle = 'rgba(255,255,255,' + (refreeze * dt * 1.4).toFixed(4) + ')';
        mctx.fillRect(0, 0, w, h);
        mctx.restore();

        if (idle.idle) {
          px = 0.5 + Math.cos(elapsed * 1.15) * 0.30;
          py = 0.5 + Math.sin(elapsed * 1.65) * 0.16;
          meltAt(px * w, py * h, brush);
        }

        // Composite: clear background + masked frost overlay
        ctx.drawImage(clearBg, 0, 0);

        // Apply frost only where mask is opaque
        tctx.save();
        tctx.globalCompositeOperation = 'source-over';
        tctx.clearRect(0, 0, w, h);
        tctx.drawImage(frostLayer, 0, 0);
        tctx.globalCompositeOperation = 'destination-in';
        tctx.drawImage(maskCv, 0, 0);
        tctx.restore();
        ctx.drawImage(tempCv, 0, 0);

        // Warm thermal probe ring
        const tx = px * w, ty = py * h;
        ctx.strokeStyle = dark ? 'rgba(251,146,60,0.65)' : 'rgba(2,132,199,0.45)';
        ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.arc(tx, ty, brush * 0.55, 0, Math.PI * 2); ctx.stroke();
      });
    `,
  },

  // 23. motion-polarized-reveal
  {
    slug: 'motion-polarized-reveal',
    section: 'motion',
    group: 'webgl-glass',
    titleZh: '偏光镜双视角隐藏文字',
    titleEn: 'Polarized Dual-View Text Reveal',
    summaryZh: '旋转圆形 WebGL2 偏光镜，依据马吕斯定律随偏振角动态交叉显现正交隐藏文案。',
    summaryEn: 'Rotating circular polarizing lens revealing hidden orthogonal copy as polarization angle shifts.',
    tags: ['WebGL2', '光学材质'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'refract', labelZh: '偏光镜折射', labelEn: 'Lens Refraction', type: 'range', defaultValue: 0.052, min: 0.02, max: 0.085, step: 0.002 },
      { key: 'dispersion', labelZh: '色散边缘', labelEn: 'Dispersion', type: 'range', defaultValue: 0.011, min: 0.002, max: 0.022, step: 0.001 },
    ],
    html: `<canvas id="cv" class="pol-cv"></canvas>`,
    css: `.pol-cv { width: 100%; height: 100%; display: block; cursor: grab; touch-action: none; }`,
    js: `
      const canvas = document.getElementById('cv');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2200);
      const angleSpring = new FORMA.Spring(0, { stiffness: 150, damping: 18 });

      function updateAngle(e) {
        const rect = canvas.getBoundingClientRect();
        const a = Math.atan2(e.clientY - rect.top - rect.height * 0.5, e.clientX - rect.left - rect.width * 0.5);
        angleSpring.set(a);
        idle.markInput();
      }
      canvas.addEventListener('pointerdown', updateAngle);
      canvas.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' || e.buttons > 0) updateAngle(e); });
      window.addEventListener('resize', () => surface.resize());
      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt, elapsed }) => {
        surface.resize();
        const w = surface.width, h = surface.height;
        const dark = FORMA.theme === 'dark';

        if (idle.idle) {
          angleSpring.set(elapsed * 0.85);
        }
        const theta = angleSpring.step(dt);
        const cx = w * 0.5, cy = h * 0.5;
        const R = Math.min(w, h) * 0.34;
        const malusA = Math.pow(Math.cos(theta), 2);
        const malusB = Math.pow(Math.sin(theta), 2);
        const deg = Math.round(((theta * 180 / Math.PI) % 180 + 180) % 180);

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#07080d' : '#f4f6fa';
          ctx.fillRect(0, 0, bw, bh);

          // Subtle polarized grating lines outside
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.05)' : 'rgba(15,23,42,0.05)';
          ctx.lineWidth = 1;
          for (let y = 12; y < bh; y += 10) {
            ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(bw, y); ctx.stroke();
          }

          // Orthogonal copy A (0 deg)
          ctx.save();
          ctx.globalAlpha = 0.08 + malusA * 0.92;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = dark ? '#38bdf8' : '#0284c7';
          ctx.font = '800 38px "SF Pro Display", -apple-system, sans-serif';
          ctx.fillText('0° SIGNAL', cx, cy - 8);
          ctx.font = '600 11px "SF Mono", ui-monospace, monospace';
          ctx.fillText('HORIZONTAL POLARIZATION', cx, cy + 24);
          ctx.restore();

          // Orthogonal copy B (90 deg)
          ctx.save();
          ctx.globalAlpha = 0.08 + malusB * 0.92;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = dark ? '#f472b6' : '#db2777';
          ctx.font = '800 38px "SF Pro Display", -apple-system, sans-serif';
          ctx.fillText('90° SECRET', cx, cy - 8);
          ctx.font = '600 11px "SF Mono", ui-monospace, monospace';
          ctx.fillText('VERTICAL POLARIZATION', cx, cy + 24);
          ctx.restore();

          // Rotating polarizer dial markings around lens
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(theta);
          for (let i = 0; i < 36; i++) {
            const a = (i / 36) * Math.PI * 2;
            const major = i % 9 === 0;
            ctx.strokeStyle = major ? (dark ? '#38bdf8' : '#0284c7') : (dark ? 'rgba(255,255,255,0.22)' : 'rgba(15,23,42,0.22)');
            ctx.lineWidth = major ? 2 : 1;
            ctx.beginPath();
            ctx.moveTo(Math.cos(a) * (R + 4), Math.sin(a) * (R + 4));
            ctx.lineTo(Math.cos(a) * (R + (major ? 14 : 9)), Math.sin(a) * (R + (major ? 14 : 9)));
            ctx.stroke();
          }
          ctx.restore();

          ctx.textAlign = 'left';
          ctx.fillStyle = dark ? '#8e8e93' : '#64748b';
          ctx.font = '600 11px "SF Mono", ui-monospace, monospace';
          ctx.fillText('POLARIZER θ = ' + String(deg).padStart(3, '0') + '°', 20, 24);
        });

        surface.render(
          [{ x: cx, y: cy, r: R, circle: true }],
          {
            time: elapsed,
            dark,
            refract: Number(FORMA.params.refract) || 0.052,
            dispersion: Number(FORMA.params.dispersion) || 0.011,
            tintAlpha: dark ? 0.10 : 0.09,
            accent: malusA >= malusB ? '#0284c7' : '#db2777',
          }
        );
      });
    `,
  },

  // 24. motion-fluted-glass
  {
    slug: 'motion-fluted-glass',
    section: 'motion',
    group: 'webgl-glass',
    titleZh: '长虹压纹玻璃折射幕',
    titleEn: 'Fluted Ribbed Glass Curtain',
    summaryZh: '建筑级垂直长虹压纹玻璃条柱，柔和折射后方游走的冷蓝与暖白竖向光柱。',
    summaryEn: 'Vertical architectural fluted glass ribs softly refracting drifting sapphire & white light columns.',
    tags: ['WebGL2', '光学材质', '背景材质'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    usesWebGL: false,
    params: [
      { key: 'ribs', labelZh: '压纹条数', labelEn: 'Flute Ribs', type: 'range', defaultValue: 28, min: 14, max: 48, step: 2 },
      { key: 'accent', labelZh: '光柱主色', labelEn: 'Light Column Hue', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `<canvas id="cv" class="fl-cv"></canvas>`,
    css: `.fl-cv { width: 100%; height: 100%; display: block; cursor: ew-resize; touch-action: none; }`,
    js: `
      const cv = document.getElementById('cv');
      const ctx = cv.getContext('2d');
      const src = document.createElement('canvas');
      const sctx = src.getContext('2d');
      const idle = FORMA.createIdleController(cv, 2200);
      const shiftSpring = new FORMA.Spring(0, { stiffness: 110, damping: 18 });

      function move(e) {
        const rect = cv.getBoundingClientRect();
        shiftSpring.set(((e.clientX - rect.left) / rect.width - 0.5) * 160);
        idle.markInput();
      }
      cv.addEventListener('pointerdown', move);
      cv.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' || e.buttons > 0) move(e); });

      FORMA.createLoop(({ dt, elapsed }) => {
        const rect = cv.getBoundingClientRect();
        const w = Math.max(1, Math.round(rect.width));
        const h = Math.max(1, Math.round(rect.height));
        if (cv.width !== w || cv.height !== h) {
          cv.width = w; cv.height = h;
          src.width = w; src.height = h;
        }
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#38bdf8');
        const ribs = Math.round(Number(FORMA.params.ribs) || 28);

        if (idle.idle) {
          shiftSpring.set(Math.sin(elapsed * 0.72) * 95);
        }
        const shift = shiftSpring.step(dt);

        // Render soft drifting light columns onto offscreen canvas
        sctx.fillStyle = dark ? '#04060c' : '#e6edf8';
        sctx.fillRect(0, 0, w, h);

        const cols = [
          { x: w * 0.28 + shift + Math.sin(elapsed * 0.8) * 40, r: 120, col: accent },
          { x: w * 0.56 - shift * 0.6 + Math.cos(elapsed * 0.65) * 45, r: 110, col: dark ? '#e0f2fe' : '#0284c7' },
          { x: w * 0.78 + shift * 0.4 + Math.sin(elapsed * 0.5) * 35, r: 100, col: '#6366f1' },
        ];
        cols.forEach((c) => {
          const g = sctx.createRadialGradient(c.x, h * 0.5, 10, c.x, h * 0.5, c.r * 1.45);
          g.addColorStop(0, c.col);
          g.addColorStop(0.55, c.col + '55');
          g.addColorStop(1, c.col + '00');
          sctx.fillStyle = g;
          sctx.fillRect(0, 0, w, h);
        });

        // Fluted glass cylindrical rib refraction
        const ribW = w / ribs;
        ctx.clearRect(0, 0, w, h);
        for (let i = 0; i < ribs; i++) {
          const dx = i * ribW;
          // Sample slightly wider & shifted horizontally to mimic cylindrical glass lens
          const sx = FORMA.clamp(dx - ribW * 0.45 + Math.sin(i * 0.35) * 4, 0, Math.max(0, w - ribW * 1.8));
          const sw = Math.min(w - sx, ribW * 1.8);
          ctx.drawImage(src, sx, 0, sw, h, dx, 0, ribW + 0.6, h);

          // Cylindrical shading & specular edge on each flute
          const fg = ctx.createLinearGradient(dx, 0, dx + ribW, 0);
          fg.addColorStop(0, dark ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.68)');
          fg.addColorStop(0.18, 'rgba(255,255,255,0.03)');
          fg.addColorStop(0.75, 'rgba(0,0,0,0.08)');
          fg.addColorStop(1, dark ? 'rgba(0,0,0,0.42)' : 'rgba(15,23,42,0.16)');
          ctx.fillStyle = fg;
          ctx.fillRect(dx, 0, ribW, h);
        }
      });
    `,
  },

  // 25. motion-liquid-counter
  {
    slug: 'motion-liquid-counter',
    section: 'motion',
    group: 'webgl-glass',
    titleZh: '液态玻璃弹簧数字翻牌器',
    titleEn: 'Liquid Glass Spring Counter',
    summaryZh: '弹簧驱动机械四位计数器，透过中央水平 WebGL2 折射玻璃光学放大条清晰读数。',
    summaryEn: 'Spring-driven numeric counter viewed through a refractive WebGL2 optical glass lens bar.',
    tags: ['WebGL2', '液态玻璃', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'refract', labelZh: '放大条折射', labelEn: 'Lens Refraction', type: 'range', defaultValue: 0.056, min: 0.02, max: 0.09, step: 0.002 },
      { key: 'stiffness', labelZh: '翻牌弹力', labelEn: 'Spring Stiffness', type: 'range', defaultValue: 180, min: 90, max: 340, step: 10 },
      { key: 'accent', labelZh: '高光强调色', labelEn: 'Accent', type: 'color', defaultValue: '#0284c7' },
    ],
    html: `<canvas id="cv" class="cnt-cv"></canvas>`,
    css: `.cnt-cv { width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; }`,
    js: `
      const canvas = document.getElementById('cv');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2200);

      let targetNum = 482;
      const spring = new FORMA.Spring(482, { stiffness: 180, damping: 19 });
      let lastAuto = 0;

      canvas.addEventListener('click', (e) => {
        const rect = canvas.getBoundingClientRect();
        const delta = e.clientX - rect.left < rect.width * 0.5 ? -13 : 27;
        targetNum = FORMA.clamp(targetNum + delta, 0, 9999);
        spring.set(targetNum);
        idle.markInput();
      });
      window.addEventListener('resize', () => surface.resize());
      FORMA.onUpdate(({ params }) => { spring.stiffness = Number(params.stiffness) || 180; });

      FORMA.createLoop(({ dt, elapsed }) => {
        surface.resize();
        const w = surface.width, h = surface.height;
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#0284c7');

        if (idle.idle && elapsed - lastAuto > 1.5) {
          lastAuto = elapsed;
          targetNum = (targetNum + 37) % 9900;
          spring.set(targetNum);
        }
        const val = Math.max(0, spring.step(dt));
        const cx = w * 0.5, cy = h * 0.5;
        const boxW = 304, boxH = 166;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#06070b' : '#f1f3f8';
          ctx.fillRect(0, 0, bw, bh);

          // Housing card
          ctx.save();
          ctx.shadowColor = dark ? 'rgba(0,0,0,0.52)' : 'rgba(15,23,42,0.10)';
          ctx.shadowBlur = 28;
          ctx.shadowOffsetY = 12;
          ctx.beginPath();
          ctx.roundRect(cx - boxW * 0.5, cy - boxH * 0.5, boxW, boxH, 28);
          ctx.fillStyle = dark ? '#14151c' : '#ffffff';
          ctx.fill();
          ctx.restore();

          ctx.beginPath();
          ctx.roundRect(cx - boxW * 0.5, cy - boxH * 0.5, boxW, boxH, 28);
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.08)';
          ctx.stroke();

          // Vertical rolling digit reels
          ctx.save();
          ctx.beginPath();
          ctx.roundRect(cx - boxW * 0.5 + 14, cy - boxH * 0.5 + 14, boxW - 28, boxH - 28, 18);
          ctx.clip();

          const div = [1000, 100, 10, 1];
          const reelW = 62;
          const startX = cx - reelW * 1.5;
          const rowH = 52;

          ctx.font = '700 44px "SF Mono", "SF Pro Display", monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';

          for (let col = 0; col < 4; col++) {
            const x = startX + col * reelW;
            const continuous = val / div[col];
            const baseDigit = Math.floor(continuous);
            const frac = continuous - baseDigit;

            // Subtle column separator
            if (col > 0) {
              ctx.beginPath();
              ctx.moveTo(x - reelW * 0.5, cy - boxH * 0.42);
              ctx.lineTo(x - reelW * 0.5, cy + boxH * 0.42);
              ctx.strokeStyle = dark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.05)';
              ctx.stroke();
            }

            for (let off = -2; off <= 2; off++) {
              const d = ((baseDigit + off) % 10 + 10) % 10;
              const y = cy + (off - frac) * rowH;
              const dist = Math.abs(y - cy) / rowH;
              const alpha = FORMA.clamp(1 - dist * 0.58, 0.14, 1);
              ctx.fillStyle = dist < 0.45
                ? (dark ? '#ffffff' : '#0f172a')
                : (dark ? 'rgba(245,245,247,' + alpha + ')' : 'rgba(15,23,42,' + alpha + ')');
              ctx.fillText(String(d), x, y + 2);
            }
          }
          ctx.restore();

          // Caption below
          ctx.fillStyle = dark ? '#8e8e93' : '#6e6e73';
          ctx.font = '500 11px "SF Mono", ui-monospace, monospace';
          ctx.textAlign = 'center';
          ctx.fillText('TAP LEFT (−)  /  RIGHT (+)  ·  SPRING COUNTER', cx, cy + boxH * 0.5 + 24);
        });

        const velStretch = 1 + Math.min(Math.abs(spring.velocity) * 0.0025, 0.14);
        surface.render(
          [{ x: cx, y: cy, w: boxW + 14, h: 62, r: 22, stretchX: velStretch, circle: false }],
          {
            time: elapsed,
            dark,
            refract: Number(FORMA.params.refract) || 0.056,
            dispersion: 0.011,
            tintAlpha: dark ? 0.11 : 0.10,
            accent,
          }
        );
      });
    `,
  },
];
