import type { ComponentItem } from '../../engine/types';

export const MOTION_GROUP_08: ComponentItem[] = [
  // 174. Optical Lens Weight Wave
  {
    slug: 'motion-weight-wave',
    section: 'motion',
    group: 'typography',
    titleZh: '光学透镜扫过字重波浪',
    titleEn: 'Optical Lens Weight Wave',
    summaryZh: '悬浮光学透镜掠过标题字形，逐字平滑调制字重、微缩放与标尺高光，支持光标实时接管扫过。',
    summaryEn: 'Traveling optical lens wave smoothly modulating per-glyph font weight across a precision display title.',
    tags: ['微交互', '光学材质'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'waveSpeed', labelZh: '波浪速度', labelEn: 'Wave Speed', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.2, step: 0.1, unit: 'x' },
      { key: 'lensRadius', labelZh: '透镜半径', labelEn: 'Lens Radius', type: 'range', defaultValue: 82, min: 44, max: 140, step: 4, unit: 'px' },
      { key: 'accent', labelZh: '透镜高光', labelEn: 'Lens Accent', type: 'color', defaultValue: '#0ea5e9' },
    ],
    html: `
      <div class="ww-scene" id="wwScene">
        <canvas class="ww-canvas" id="wwCanvas"></canvas>
      </div>
    `,
    css: `
      .ww-scene {
        position: relative;
        width: 100%;
        height: 100%;
        background: #f8f9fb;
        cursor: ew-resize;
        overflow: hidden;
      }
      [data-theme="dark"] .ww-scene {
        background: #050608;
      }
      .ww-canvas {
        display: block;
        width: 100%;
        height: 100%;
      }
    `,
    js: `
      const sceneEl = document.getElementById('wwScene');
      const canvas = document.getElementById('wwCanvas');
      const ctx = canvas.getContext('2d');

      const TEXT = 'PRECISION';
      const idle = FORMA.createIdleController(sceneEl, 1800);
      const lensPos = new FORMA.Spring(0.28, { stiffness: 190, damping: 24 });
      const pulse = new FORMA.Spring(0, { stiffness: 240, damping: 16 });
      const hoverBoost = new FORMA.Spring(0, { stiffness: 160, damping: 20 });

      let cssW = 1, cssH = 1, dpr = 1;
      function resize() {
        const r = canvas.getBoundingClientRect();
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        cssW = Math.max(1, r.width);
        cssH = Math.max(1, r.height);
        canvas.width = Math.round(cssW * dpr);
        canvas.height = Math.round(cssH * dpr);
      }
      resize();
      window.addEventListener('resize', resize);

      function hexToRgb(hex) {
        const h = String(hex || '#0ea5e9').replace('#', '');
        const n = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16) || 0x0ea5e9;
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      sceneEl.addEventListener('pointerenter', () => {
        hoverBoost.set(1);
      });
      sceneEl.addEventListener('pointerleave', () => {
        hoverBoost.set(0);
      });
      sceneEl.addEventListener('pointermove', (e) => {
        const r = sceneEl.getBoundingClientRect();
        const u = FORMA.clamp((e.clientX - r.left) / Math.max(1, r.width), 0.06, 0.94);
        lensPos.set(u);
        hoverBoost.set(1);
      });
      sceneEl.addEventListener('click', () => {
        idle.markInput();
        pulse.impulse(3.6);
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        if (canvas.width !== Math.round(canvas.getBoundingClientRect().width * dpr)) resize();
        const w = cssW;
        const h = cssH;
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        const spd = Number(FORMA.params.waveSpeed) || 1.0;
        const radParam = Number(FORMA.params.lensRadius) || 82;
        const [ar, ag, ab] = hexToRgb(FORMA.params.accent || '#0ea5e9');

        if (idle.idle) {
          const u = 0.5 - 0.36 * Math.cos(elapsed * 1.05 * spd + 0.35);
          lensPos.set(u);
        }

        const uX = lensPos.step(dt);
        const pBoost = Math.max(0, pulse.step(dt));
        const hBoost = hoverBoost.step(dt);

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        // Clean gallery backdrop
        const bgGrad = ctx.createRadialGradient(w * 0.5, h * 0.5, 10, w * 0.5, h * 0.5, Math.max(w, h) * 0.72);
        if (isDark) {
          bgGrad.addColorStop(0, '#0c1018');
          bgGrad.addColorStop(1, '#050608');
        } else {
          bgGrad.addColorStop(0, '#fbfcfe');
          bgGrad.addColorStop(1, '#f4f6fa');
        }
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, w, h);

        const scale = Math.min(w / 560, h / 340);
        const bandW = Math.min(w * 0.88, 490 * Math.max(0.68, scale));
        const bandH = Math.min(h * 0.44, 146 * Math.max(0.72, scale));
        const bandL = (w - bandW) * 0.5;
        const bandT = (h - bandH) * 0.5;
        const bandB = bandT + bandH;
        const lx = bandL + FORMA.clamp((uX - 0.08) / 0.84, 0, 1) * bandW;
        const sigma = Math.max(36, radParam * 0.68 * Math.max(0.72, scale));

        // 1. Vertical optical focal wash
        const washW = sigma * 2.4;
        const washGrad = ctx.createLinearGradient(lx - washW, 0, lx + washW, 0);
        const washAlpha = (0.11 + hBoost * 0.04 + Math.min(0.10, pBoost * 0.04));
        washGrad.addColorStop(0, 'rgba(' + ar + ',' + ag + ',' + ab + ',0)');
        washGrad.addColorStop(0.28, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (washAlpha * 0.34).toFixed(3) + ')');
        washGrad.addColorStop(0.5, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + washAlpha.toFixed(3) + ')');
        washGrad.addColorStop(0.72, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (washAlpha * 0.34).toFixed(3) + ')');
        washGrad.addColorStop(1, 'rgba(' + ar + ',' + ag + ',' + ab + ',0)');
        ctx.fillStyle = washGrad;
        ctx.fillRect(lx - washW, bandT, washW * 2, bandH);

        // Soft radial cyan bloom at top and bottom rail intersections
        for (const ry of [bandT, bandB]) {
          const rg = ctx.createRadialGradient(lx, ry, 2, lx, ry, sigma * 0.95);
          rg.addColorStop(0, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.22 + hBoost * 0.06).toFixed(3) + ')');
          rg.addColorStop(0.5, 'rgba(' + ar + ',' + ag + ',' + ab + ',0.04)');
          rg.addColorStop(1, 'rgba(' + ar + ',' + ag + ',' + ab + ',0)');
          ctx.fillStyle = rg;
          ctx.fillRect(lx - sigma, ry - sigma * 0.5, sigma * 2, sigma);
        }

        // 2. Top & bottom precision caliper rails
        for (const ry of [bandT, bandB]) {
          const railGrad = ctx.createLinearGradient(bandL, 0, bandL + bandW, 0);
          const baseCol = isDark ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.09)';
          railGrad.addColorStop(0, 'rgba(0,0,0,0)');
          railGrad.addColorStop(0.12, baseCol);
          railGrad.addColorStop(0.88, baseCol);
          railGrad.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = railGrad;
          ctx.fillRect(bandL, ry - 0.5, bandW, 1);

          // Luminous active segment on rail
          const segW = sigma * 1.85;
          const segGrad = ctx.createLinearGradient(lx - segW, 0, lx + segW, 0);
          segGrad.addColorStop(0, 'rgba(' + ar + ',' + ag + ',' + ab + ',0)');
          segGrad.addColorStop(0.5, 'rgba(' + ar + ',' + ag + ',' + ab + ',0.92)');
          segGrad.addColorStop(1, 'rgba(' + ar + ',' + ag + ',' + ab + ',0)');
          ctx.fillStyle = segGrad;
          ctx.fillRect(Math.max(bandL, lx - segW), ry - 1, Math.min(bandL + bandW, lx + segW) - Math.max(bandL, lx - segW), 2);
        }

        // Center hairline reticle
        const retGrad = ctx.createLinearGradient(0, bandT, 0, bandB);
        retGrad.addColorStop(0, 'rgba(' + ar + ',' + ag + ',' + ab + ',0.55)');
        retGrad.addColorStop(0.26, 'rgba(' + ar + ',' + ag + ',' + ab + ',0)');
        retGrad.addColorStop(0.74, 'rgba(' + ar + ',' + ag + ',' + ab + ',0)');
        retGrad.addColorStop(1, 'rgba(' + ar + ',' + ag + ',' + ab + ',0.55)');
        ctx.fillStyle = retGrad;
        ctx.fillRect(lx - 0.5, bandT, 1, bandH);

        // 3. Millimeter ruler ticks along top and bottom rails
        const tickCount = 37;
        for (let i = 0; i < tickCount; i++) {
          const tx = bandL + 10 + (i / (tickCount - 1)) * (bandW - 20);
          const dist = tx - lx;
          const inf = Math.exp(-(dist * dist) / (2 * (sigma * 0.78) * (sigma * 0.78)));
          const isMajor = i % 4 === 0;
          const len = (isMajor ? 8 : 4) * (1 + inf * 1.15);
          const alpha = 0.14 + inf * 0.82;
          ctx.fillStyle = inf > 0.16
            ? 'rgba(' + ar + ',' + ag + ',' + ab + ',' + alpha.toFixed(3) + ')'
            : (isDark ? 'rgba(255,255,255,' + (alpha * 0.65).toFixed(3) + ')' : 'rgba(15,23,42,' + (alpha * 0.65).toFixed(3) + ')');
          ctx.fillRect(tx - 0.5, bandB - len, 1, len);
          ctx.fillRect(tx - 0.5, bandT, 1, len * 0.72);
        }

        // Focal dot markers on rails
        for (const ry of [bandT, bandB]) {
          ctx.beginPath();
          ctx.arc(lx, ry, 2.6 + pBoost * 0.6, 0, Math.PI * 2);
          ctx.fillStyle = 'rgb(' + ar + ',' + ag + ',' + ab + ')';
          ctx.fill();
        }

        // 4. Precision display glyphs with continuous optical weight & micro-scale wave
        const fontSize = Math.min(w * 0.122, h * 0.285, 74);
        const fontFamily = '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", system-ui, sans-serif';
        const tracking = fontSize * 0.068;

        // Pre-measure nominal advances at medium weight so spacing stays rock-steady
        ctx.font = '500 ' + fontSize.toFixed(1) + 'px ' + fontFamily;
        const widths = [];
        let totalW = 0;
        for (let i = 0; i < TEXT.length; i++) {
          const cw = ctx.measureText(TEXT[i]).width;
          widths.push(cw);
          totalW += cw + (i < TEXT.length - 1 ? tracking : 0);
        }

        let cursorX = (w - totalW) * 0.5;
        const baseY = h * 0.5;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        for (let i = 0; i < TEXT.length; i++) {
          const cw = widths[i];
          const gx = cursorX + cw * 0.5;
          const d = gx - lx;
          const inf = Math.exp(-(d * d) / (2 * sigma * sigma));
          const weight = Math.round((340 + inf * 560) / 10) * 10;
          const scX = 1 + inf * (0.042 + pBoost * 0.025);
          const scY = 1 + inf * (0.075 + pBoost * 0.036);

          ctx.save();
          ctx.translate(gx, baseY);
          ctx.scale(scX, scY);
          ctx.font = weight + ' ' + fontSize.toFixed(1) + 'px ' + fontFamily;

          // Subtle cyan halo behind peak glyph
          if (inf > 0.25) {
            ctx.shadowColor = 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (inf * 0.24).toFixed(3) + ')';
            ctx.shadowBlur = 14 * inf;
          }

          const inkAlpha = 0.78 + inf * 0.22;
          ctx.fillStyle = isDark
            ? 'rgba(248,250,252,' + inkAlpha.toFixed(3) + ')'
            : 'rgba(15,23,42,' + inkAlpha.toFixed(3) + ')';
          ctx.fillText(TEXT[i], 0, 1);

          // Continuous sub-weight thickening stroke so transition is silky across all OS font steps
          if (inf > 0.06) {
            ctx.lineJoin = 'round';
            ctx.lineWidth = inf * fontSize * 0.036;
            ctx.strokeStyle = isDark
              ? 'rgba(248,250,252,' + (inf * 0.72).toFixed(3) + ')'
              : 'rgba(15,23,42,' + (inf * 0.76).toFixed(3) + ')';
            ctx.strokeText(TEXT[i], 0, 1);
          }
          ctx.restore();

          cursorX += cw + tracking;
        }
      });
    `,
  },

  // 175. Split-Flap Departure Board
  {
    slug: 'motion-split-flap',
    section: 'motion',
    group: 'typography',
    titleZh: '机场机械翻牌解码标题',
    titleEn: 'Split-Flap Departure Board',
    summaryZh: '深空阳极铝质感机械翻牌指示板，逐格 3D 翻动字符解码精选标题，点击即刻切换下一条航显信息。',
    summaryEn: 'Precision dark mechanical split-flap board with 3D hinged tiles cascading smoothly between crisp headlines.',
    tags: ['暗黑质感', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'flipRate', labelZh: '翻牌速度', labelEn: 'Flip Rate', type: 'range', defaultValue: 16, min: 8, max: 30, step: 2, unit: 'Hz' },
      { key: 'holdSec', labelZh: '停留时长', labelEn: 'Hold Time', type: 'range', defaultValue: 1.5, min: 0.7, max: 3.2, step: 0.1, unit: 's' },
      { key: 'accent', labelZh: '环境冷光', labelEn: 'Ambient Glow', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="sf-scene" id="sfScene">
        <canvas class="sf-canvas" id="sfCanvas"></canvas>
      </div>
    `,
    css: `
      .sf-scene {
        position: relative;
        width: 100%;
        height: 100%;
        background: #050608;
        overflow: hidden;
        cursor: pointer;
      }
      [data-theme="light"] .sf-scene {
        background: #edf1f7;
      }
      .sf-canvas {
        display: block;
        width: 100%;
        height: 100%;
      }
    `,
    js: `
      const scene = document.getElementById('sfScene');
      const canvas = document.getElementById('sfCanvas');
      const ctx = canvas.getContext('2d');

      const ALPHA = ' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
      const WORDS = ['SHIPPED ', 'CRAFTED ', 'OPTICAL ', 'KINETIC ', 'LAUNCHED'];
      const COLS = 8;

      let cssW = 1, cssH = 1, dpr = 1;
      function resize() {
        const r = canvas.getBoundingClientRect();
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        cssW = Math.max(1, r.width);
        cssH = Math.max(1, r.height);
        canvas.width = Math.round(cssW * dpr);
        canvas.height = Math.round(cssH * dpr);
      }
      resize();
      window.addEventListener('resize', resize);

      function hexToRgb(hex) {
        const h = String(hex || '#38bdf8').replace('#', '');
        const n = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16) || 0x38bdf8;
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      const cells = [];
      for (let i = 0; i < COLS; i++) {
        cells.push({
          curChar: ' ',
          nextChar: ' ',
          queue: [],
          delay: 0,
          flipT: 1,
          rattle: 0,
        });
      }

      const idle = FORMA.createIdleController(scene, 2000);
      const glowEnergy = new FORMA.Spring(0.35, { stiffness: 120, damping: 18 });
      let wordIdx = 0;
      let holdTimer = 0;
      let lastHoverCol = -1;

      function snapWord(w) {
        const padded = w.padEnd(COLS, ' ');
        for (let i = 0; i < COLS; i++) {
          const c = cells[i];
          c.curChar = padded[i];
          c.nextChar = padded[i];
          c.queue = [];
          c.delay = 0;
          c.flipT = 1;
          c.rattle = 0;
        }
      }

      function triggerColumnRipple(col) {
        const c = cells[col];
        if (!c || c.queue.length > 2) return;
        const target = c.queue.length ? c.queue[c.queue.length - 1] : c.curChar;
        const startPos = Math.max(1, ALPHA.indexOf(c.curChar));
        c.queue = [
          ALPHA[1 + ((startPos + 5 + col * 3) % (ALPHA.length - 1))],
          ALPHA[1 + ((startPos + 11 + col * 5) % (ALPHA.length - 1))],
          target,
        ];
        c.delay = 0;
        glowEnergy.impulse(1.8);
      }

      function transitionTo(idx) {
        wordIdx = ((idx % WORDS.length) + WORDS.length) % WORDS.length;
        const padded = WORDS[wordIdx].padEnd(COLS, ' ');
        glowEnergy.impulse(3.0);
        for (let i = 0; i < COLS; i++) {
          const c = cells[i];
          const target = padded[i];
          c.queue = [];
          if (c.curChar === target && target === ' ') {
            c.delay = 0;
            c.flipT = 1;
            continue;
          }
          const steps = 4 + (i % 3) * 2;
          const startPos = Math.max(1, ALPHA.indexOf(c.curChar));
          for (let s = 1; s < steps; s++) {
            c.queue.push(ALPHA[1 + ((startPos + s * 5 + i * 3) % (ALPHA.length - 1))]);
          }
          c.queue.push(target);
          c.delay = i * 0.055;
        }
      }

      snapWord(WORDS[0]);
      holdTimer = 1.08;

      function getLayout(w, h) {
        const housingW = Math.min(w * 0.72, 434);
        const padX = housingW * 0.026;
        const padY = padX * 0.90;
        const gap = Math.max(3.5, housingW * 0.011);
        const trayPad = Math.max(3.5, housingW * 0.011);
        const cellW = (housingW - padX * 2 - trayPad * 2 - gap * (COLS - 1)) / COLS;
        const cellH = Math.min(h * 0.30, cellW * 1.38);
        const housingH = cellH + (padY + trayPad) * 2;
        const hx = (w - housingW) * 0.5;
        const hy = (h - housingH) * 0.5;
        return { hx, hy, housingW, housingH, padX, padY, trayPad, gap, cellW, cellH };
      }

      scene.addEventListener('pointermove', (e) => {
        const r = scene.getBoundingClientRect();
        const px = e.clientX - r.left;
        const py = e.clientY - r.top;
        const L = getLayout(cssW, cssH);
        const inY = py >= L.hy - 20 && py <= L.hy + L.housingH + 20;
        if (inY) {
          const startX = L.hx + L.padX + L.trayPad;
          const col = Math.floor((px - startX) / (L.cellW + L.gap));
          if (col >= 0 && col < COLS && col !== lastHoverCol) {
            lastHoverCol = col;
            triggerColumnRipple(col);
          }
        }
      });
      scene.addEventListener('pointerleave', () => {
        lastHoverCol = -1;
      });
      scene.addEventListener('click', () => {
        idle.markInput();
        holdTimer = 0;
        transitionTo(wordIdx + 1);
      });

      function drawGlyphHalf(x, y, cw, ch, half, glyph, brightness, fontSize) {
        ctx.save();
        ctx.beginPath();
        if (half === 'top') {
          ctx.rect(x, y, cw, ch * 0.5);
        } else {
          ctx.rect(x, y + ch * 0.5, cw, ch * 0.5);
        }
        ctx.clip();

        // Card half face
        const g = ctx.createLinearGradient(x, y, x, y + ch);
        if (half === 'top') {
          g.addColorStop(0, '#232938');
          g.addColorStop(0.5, '#151924');
        } else {
          g.addColorStop(0.5, '#11151f');
          g.addColorStop(1, '#1a1f2c');
        }
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.roundRect(x, y, cw, ch, 6);
        ctx.fill();

        // Subtle rim bevel
        ctx.strokeStyle = 'rgba(255,255,255,' + (half === 'top' ? 0.11 : 0.06) + ')';
        ctx.lineWidth = 1;
        ctx.stroke();

        // Character
        if (glyph && glyph !== ' ') {
          ctx.font = '700 ' + fontSize.toFixed(1) + 'px "SF Mono", ui-monospace, Menlo, monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          const shade = Math.round(248 * FORMA.clamp(brightness, 0.32, 1.05));
          ctx.fillStyle = 'rgb(' + shade + ',' + Math.min(255, shade + 2) + ',' + Math.min(255, shade + 6) + ')';
          ctx.fillText(glyph, x + cw * 0.5, y + ch * 0.515);
        }

        // Darkening overlay during fold
        if (brightness < 0.99) {
          ctx.fillStyle = 'rgba(0,0,0,' + FORMA.clamp(1 - brightness, 0, 0.65).toFixed(3) + ')';
          ctx.fillRect(x, y, cw, ch);
        }
        ctx.restore();
      }

      FORMA.createLoop(({ dt }) => {
        if (canvas.width !== Math.round(canvas.getBoundingClientRect().width * dpr)) resize();
        const w = cssW;
        const h = cssH;
        const isLight = document.documentElement.getAttribute('data-theme') === 'light';
        const rate = Number(FORMA.params.flipRate) || 16;
        const hold = Number(FORMA.params.holdSec) || 1.5;
        const [ar, ag, ab] = hexToRgb(FORMA.params.accent || '#38bdf8');
        const flipSpeed = rate * 0.58;

        let allSettled = true;
        let activeFlips = 0;
        for (let i = 0; i < COLS; i++) {
          const c = cells[i];
          c.rattle *= Math.exp(-dt * 18);
          if (c.delay > 0) {
            c.delay -= dt;
            allSettled = false;
            continue;
          }
          if (c.flipT < 1) {
            allSettled = false;
            activeFlips++;
            c.flipT = Math.min(1, c.flipT + dt * flipSpeed);
            if (c.flipT >= 1) {
              c.curChar = c.nextChar;
              c.rattle = 1.0;
            }
          }
          if (c.flipT >= 1 && c.queue.length > 0) {
            allSettled = false;
            activeFlips++;
            c.nextChar = c.queue.shift();
            c.flipT = 0;
          }
        }

        if (allSettled && idle.idle) {
          holdTimer += dt;
          if (holdTimer >= hold) {
            holdTimer = 0;
            transitionTo(wordIdx + 1);
          }
        }

        glowEnergy.set(activeFlips > 0 ? 0.72 : 0.34);
        const ge = glowEnergy.step(dt);

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        // Pure deep obsidian void backdrop
        ctx.fillStyle = isLight ? '#e8edf5' : '#050608';
        ctx.fillRect(0, 0, w, h);

        const L = getLayout(w, h);

        // Tight ambient cold-blue backlight behind board
        const halo = ctx.createRadialGradient(w * 0.5, h * 0.5, L.housingH * 0.12, w * 0.5, h * 0.5, L.housingW * 0.56);
        halo.addColorStop(0, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.12 * ge).toFixed(3) + ')');
        halo.addColorStop(0.55, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.03 * ge).toFixed(3) + ')');
        halo.addColorStop(1, 'rgba(' + ar + ',' + ag + ',' + ab + ',0)');
        ctx.fillStyle = halo;
        ctx.fillRect(0, 0, w, h);

        // Drop shadow under housing
        ctx.save();
        ctx.shadowColor = 'rgba(0,0,0,0.72)';
        ctx.shadowBlur = 36;
        ctx.shadowOffsetY = 18;
        const hGrad = ctx.createLinearGradient(L.hx, L.hy, L.hx, L.hy + L.housingH);
        hGrad.addColorStop(0, '#1a1f2b');
        hGrad.addColorStop(0.52, '#0e1118');
        hGrad.addColorStop(1, '#07090e');
        ctx.fillStyle = hGrad;
        ctx.beginPath();
        ctx.roundRect(L.hx, L.hy, L.housingW, L.housingH, 16);
        ctx.fill();
        ctx.restore();

        // Machined top specular rim & outer border
        ctx.strokeStyle = 'rgba(255,255,255,0.11)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(L.hx + 0.5, L.hy + 0.5, L.housingW - 1, L.housingH - 1, 16);
        ctx.stroke();

        // Inner recessed socket tray
        const tx = L.hx + L.padX;
        const ty = L.hy + L.padY;
        const tw = L.housingW - L.padX * 2;
        const th = L.housingH - L.padY * 2;
        ctx.fillStyle = '#030407';
        ctx.beginPath();
        ctx.roundRect(tx, ty, tw, th, 10);
        ctx.fill();

        const fontSize = Math.min(L.cellW * 0.72, L.cellH * 0.56);
        const startX = tx + L.trayPad;
        const startY = ty + L.trayPad;

        for (let i = 0; i < COLS; i++) {
          const c = cells[i];
          const cx = startX + i * (L.cellW + L.gap);
          const cy = startY + c.rattle * 0.6;
          const midY = cy + L.cellH * 0.5;

          const topBack = c.flipT < 1 ? c.nextChar : c.curChar;
          const botBack = c.curChar;

          // Static top (next glyph) & static bottom (current glyph)
          drawGlyphHalf(cx, cy, L.cellW, L.cellH, 'top', topBack, 1.0, fontSize);
          drawGlyphHalf(cx, cy, L.cellW, L.cellH, 'bot', botBack, c.flipT < 0.5 ? 1 - c.flipT * 0.45 : 0.78, fontSize);

          // Folding flap in 3D perspective
          if (c.flipT < 1) {
            if (c.flipT < 0.5) {
              const u = c.flipT * 2;
              const scaleY = Math.max(0.02, Math.cos(u * Math.PI * 0.5));
              ctx.save();
              ctx.translate(cx, midY);
              ctx.scale(1, scaleY);
              drawGlyphHalf(0, -L.cellH * 0.5, L.cellW, L.cellH, 'top', c.curChar, 1 - u * 0.42, fontSize);
              ctx.restore();
            } else {
              const u = (c.flipT - 0.5) * 2;
              const scaleY = Math.max(0.02, Math.sin(u * Math.PI * 0.5));
              ctx.save();
              ctx.translate(cx, midY);
              ctx.scale(1, scaleY);
              drawGlyphHalf(0, -L.cellH * 0.5, L.cellW, L.cellH, 'bot', c.nextChar, 0.72 + u * 0.28, fontSize);
              // Specular glint along unfolding bottom edge
              ctx.fillStyle = 'rgba(' + ar + ',' + ag + ',' + ab + ',' + ((1 - u) * 0.22).toFixed(3) + ')';
              ctx.fillRect(1, L.cellH * 0.5 - 2, L.cellW - 2, 2);
              ctx.restore();
            }
          }

          // Center mechanical hinge gap & metallic side pins
          ctx.fillStyle = '#020305';
          ctx.fillRect(cx, midY - 1, L.cellW, 2);
          ctx.fillStyle = 'rgba(255,255,255,0.08)';
          ctx.fillRect(cx + 1, midY + 1, L.cellW - 2, 0.8);
          ctx.fillStyle = '#2e3547';
          ctx.fillRect(cx + 1, midY - 3, 2.2, 6);
          ctx.fillRect(cx + L.cellW - 3.2, midY - 3, 2.2, 6);
        }
      });
    `,
  },

  // 176. Refracted Glass Marquee
  {
    slug: 'motion-refracted-marquee',
    section: 'motion',
    group: 'typography',
    titleZh: '液态玻璃遮罩流动文字带',
    titleEn: 'Refracted Glass Marquee',
    summaryZh: '双向对流编辑体排版文字带，穿过中央悬浮液态玻璃柱形胶囊透镜时呈现光学放大与边缘色散折射。',
    summaryEn: 'Dual counter-scrolling editorial marquees optically magnified and refracted through a vertical liquid glass capsule.',
    tags: ['液态玻璃', '光学材质'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'scrollSpeed', labelZh: '流动速度', labelEn: 'Scroll Speed', type: 'range', defaultValue: 64, min: 20, max: 140, step: 4, unit: 'px/s' },
      { key: 'magnify', labelZh: '折射倍率', labelEn: 'Lens Scale', type: 'range', defaultValue: 1.24, min: 1.06, max: 1.42, step: 0.02, unit: 'x' },
      { key: 'accent', labelZh: '玻璃折射色', labelEn: 'Refraction Tint', type: 'color', defaultValue: '#0284c7' },
    ],
    html: `
      <div class="rm-scene" id="rmFrame">
        <canvas class="rm-gl" id="rmGl"></canvas>
        <canvas class="rm-spec" id="rmSpec"></canvas>
      </div>
    `,
    css: `
      .rm-scene {
        position: relative;
        width: 100%;
        height: 100%;
        background: #f8f9fb;
        overflow: hidden;
        cursor: ew-resize;
      }
      [data-theme="dark"] .rm-scene {
        background: #050608;
      }
      .rm-gl, .rm-spec {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        display: block;
      }
      .rm-spec {
        pointer-events: none;
      }
    `,
    js: `
      const frame = document.getElementById('rmFrame');
      const glCanvas = document.getElementById('rmGl');
      const specCanvas = document.getElementById('rmSpec');
      const specCtx = specCanvas.getContext('2d');

      const glass = new FORMA.LiquidGlassSurface(glCanvas, { fullStageInteractive: true });
      const idle = FORMA.createIdleController(frame, 1800);
      const lensFrac = new FORMA.Spring(0.5, { stiffness: 180, damping: 22 });
      const speedSurge = new FORMA.Spring(0, { stiffness: 140, damping: 16 });
      const sheenPulse = new FORMA.Spring(0, { stiffness: 200, damping: 18 });

      let off1 = 140;
      let off2 = 60;
      let dpr = Math.min(window.devicePixelRatio || 1, 2);

      function syncSpecSize() {
        const r = specCanvas.getBoundingClientRect();
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, Math.round(r.width * dpr));
        const h = Math.max(1, Math.round(r.height * dpr));
        if (specCanvas.width !== w || specCanvas.height !== h) {
          specCanvas.width = w;
          specCanvas.height = h;
        }
      }
      syncSpecSize();
      window.addEventListener('resize', () => {
        glass.resize();
        syncSpecSize();
      });

      function hexToRgb(hex) {
        const h = String(hex || '#0284c7').replace('#', '');
        const n = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16) || 0x0284c7;
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      frame.addEventListener('pointermove', (e) => {
        const r = frame.getBoundingClientRect();
        lensFrac.set(FORMA.clamp((e.clientX - r.left) / Math.max(1, r.width), 0.14, 0.86));
        speedSurge.set(0.45);
      });
      frame.addEventListener('pointerleave', () => {
        speedSurge.set(0);
      });
      frame.addEventListener('click', () => {
        idle.markInput();
        speedSurge.impulse(4.2);
        sheenPulse.impulse(2.8);
      });

      const ROW1_PARTS = ['OPTICAL CRAFT', 'PURE MOTION'];
      const ROW2_PARTS = ['ZERO DEPENDENCY', '60FPS'];

      function drawMarqueeRow(ctx, y, offset, dir, parts, fontSpec, textCol, dotCol) {
        ctx.font = fontSpec;
        ctx.textBaseline = 'middle';
        ctx.textAlign = 'left';
        const dotStr = '  ·  ';
        const dotW = ctx.measureText(dotStr).width;
        let segW = 0;
        const pWidths = [];
        for (let i = 0; i < parts.length; i++) {
          const pw = ctx.measureText(parts[i]).width;
          pWidths.push(pw);
          segW += pw + dotW;
        }
        if (segW < 10) return;
        const modOff = ((offset % segW) + segW) % segW;
        let x = dir > 0 ? -segW + modOff : -modOff;
        while (x < ctx.canvas.width / dpr + segW) {
          for (let i = 0; i < parts.length; i++) {
            ctx.fillStyle = textCol;
            ctx.fillText(parts[i], x, y);
            x += pWidths[i];
            ctx.fillStyle = dotCol;
            ctx.fillText(dotStr, x, y);
            x += dotW;
          }
        }
      }

      FORMA.createLoop(({ dt, elapsed }) => {
        const size = glass.resize();
        syncSpecSize();
        const w = size.width;
        const h = size.height;
        if (w < 10 || h < 10) return;

        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        const baseSpd = Number(FORMA.params.scrollSpeed) || 64;
        const mag = Number(FORMA.params.magnify) || 1.24;
        const accentHex = String(FORMA.params.accent || '#0284c7');
        const [ar, ag, ab] = hexToRgb(accentHex);

        const surge = Math.max(0, speedSurge.step(dt));
        const sheen = Math.max(0, sheenPulse.step(dt));
        const effSpd = baseSpd * (1 + surge);

        off1 += dt * effSpd;
        off2 += dt * effSpd * 0.86;

        if (idle.idle) {
          lensFrac.set(0.5 + Math.sin(elapsed * 0.82) * 0.14);
        }
        const frac = lensFrac.step(dt);
        const lx = frac * w;
        const ly = h * 0.5;
        const pillW = Math.min(Math.max(w * 0.165, 68), 112);
        const pillH = Math.min(h * 0.78, 286);

        const fs1 = Math.min(Math.max(w * 0.094, 34), 60);
        const fs2 = Math.min(Math.max(w * 0.066, 24), 42);
        const rowGap = (fs1 + fs2) * 0.42;

        glass.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = isDark ? '#050608' : '#f8f9fb';
          ctx.fillRect(0, 0, bw, bh);

          // Delicate top & bottom editorial rule lines
          const ruleCol = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.06)';
          ctx.fillStyle = ruleCol;
          ctx.fillRect(0, bh * 0.5 - rowGap - fs1 * 0.78, bw, 1);
          ctx.fillRect(0, bh * 0.5 + rowGap + fs2 * 0.78, bw, 1);

          const fam = '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", system-ui, sans-serif';
          drawMarqueeRow(
            ctx,
            bh * 0.5 - rowGap * 0.62,
            off1,
            1,
            ROW1_PARTS,
            '800 ' + fs1.toFixed(1) + 'px ' + fam,
            isDark ? '#f8fafc' : '#0f172a',
            'rgba(' + ar + ',' + ag + ',' + ab + ',0.78)'
          );
          drawMarqueeRow(
            ctx,
            bh * 0.5 + rowGap * 0.72,
            off2,
            -1,
            ROW2_PARTS,
            '500 ' + fs2.toFixed(1) + 'px ' + fam,
            isDark ? '#cbd5e1' : '#334155',
            'rgba(' + ar + ',' + ag + ',' + ab + ',0.62)'
          );
        });

        const convex = FORMA.clamp((mag - 1.0) * 1.02, 0.12, 0.34);
        glass.renderLayers([
          {
            x: lx,
            y: ly,
            w: pillW,
            h: pillH,
            r: pillW * 0.5,
            refract: 22 * (mag / 1.24),
            dispersion: 0.08,
            frost: 0.10,
            bevel: pillW * 0.44,
            tintAlpha: isDark ? 0.11 : 0.07,
            rimOutline: isDark ? 0.42 : 0.62,
            shadowScale: 1.12,
            tintColor: isDark ? '#38bdf8' : '#e0f2fe',
            tintMix: 0.28,
            glowColor: accentHex,
            glowStrength: 0.24 + sheen * 0.16,
            sheenOffset: Math.sin(elapsed * 1.1) * 0.35 + sheen * 0.3,
            sheenAlpha: 0.30 + sheen * 0.20,
            glassDark: isDark,
            convexMag: convex,
          },
        ], {
          dark: isDark,
          shadowMul: 1.10,
          shadowY: 14,
        });

        // Second canvas: crisp optical rim specular & vertical cylindrical caustic highlight
        specCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        specCtx.clearRect(0, 0, w, h);
        const px = lx - pillW * 0.5;
        const py = ly - pillH * 0.5;
        const rad = pillW * 0.5;

        specCtx.save();
        specCtx.beginPath();
        specCtx.roundRect(px, py, pillW, pillH, rad);
        specCtx.clip();

        // Left curved specular ribbon
        const specG = specCtx.createLinearGradient(px + pillW * 0.08, py, px + pillW * 0.38, py);
        specG.addColorStop(0, isDark ? 'rgba(255,255,255,0.28)' : 'rgba(255,255,255,0.88)');
        specG.addColorStop(0.45, isDark ? 'rgba(255,255,255,0.10)' : 'rgba(255,255,255,0.34)');
        specG.addColorStop(1, 'rgba(255,255,255,0)');
        specCtx.fillStyle = specG;
        specCtx.beginPath();
        specCtx.roundRect(px + pillW * 0.09, py + 12, pillW * 0.28, pillH - 24, rad * 0.5);
        specCtx.fill();

        // Right chromatic cyan caustic bounce
        const rightG = specCtx.createLinearGradient(px + pillW * 0.72, py, px + pillW, py);
        rightG.addColorStop(0, 'rgba(' + ar + ',' + ag + ',' + ab + ',0)');
        rightG.addColorStop(1, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (isDark ? 0.28 : 0.22) + ')');
        specCtx.fillStyle = rightG;
        specCtx.fillRect(px + pillW * 0.72, py, pillW * 0.28, pillH);
        specCtx.restore();

        // Crisp glass outline
        specCtx.strokeStyle = isDark ? 'rgba(255,255,255,0.26)' : 'rgba(255,255,255,0.92)';
        specCtx.lineWidth = 1.5;
        specCtx.beginPath();
        specCtx.roundRect(px + 0.75, py + 0.75, pillW - 1.5, pillH - 1.5, rad);
        specCtx.stroke();
      });
    `,
  },

  // 177. Laser Scan Cipher Reveal
  {
    slug: 'motion-scramble-reveal',
    section: 'motion',
    group: 'typography',
    titleZh: '激光扫描字符解密矩阵',
    titleEn: 'Laser Scan Cipher Reveal',
    summaryZh: '极暗舞台上，冷蓝色垂直激光扫描线自左向右掠过暗淡密文，焦点处迸发辉光并瞬间解码为清晰等宽标题。',
    summaryEn: 'Pure-black minimal cipher reveal decrypting left-to-right behind a luminous cold-blue vertical laser slit.',
    tags: ['暗黑质感', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'scanSpeed', labelZh: '扫描速度', labelEn: 'Scan Speed', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.2, step: 0.1, unit: 'x' },
      { key: 'beamGlow', labelZh: '光束辉光', labelEn: 'Laser Bloom', type: 'range', defaultValue: 1.0, min: 0.3, max: 1.6, step: 0.1 },
      { key: 'accent', labelZh: '激光色调', labelEn: 'Laser Color', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="ls-scene" id="lsBox">
        <canvas class="ls-canvas" id="lsCanvas"></canvas>
      </div>
    `,
    css: `
      .ls-scene {
        position: relative;
        width: 100%;
        height: 100%;
        background: #050608;
        cursor: ew-resize;
        overflow: hidden;
      }
      [data-theme="light"] .ls-scene {
        background: #07090e;
      }
      .ls-canvas {
        display: block;
        width: 100%;
        height: 100%;
      }
    `,
    js: `
      const box = document.getElementById('lsBox');
      const canvas = document.getElementById('lsCanvas');
      const ctx = canvas.getContext('2d');

      const TARGET = 'CRAFTED FOR MOTION';
      const GLYPHS = 'Ω]\\}<*Λ[#;:{Δ=:/+^∑◊';

      let cssW = 1, cssH = 1, dpr = 1;
      function resize() {
        const r = canvas.getBoundingClientRect();
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        cssW = Math.max(1, r.width);
        cssH = Math.max(1, r.height);
        canvas.width = Math.round(cssW * dpr);
        canvas.height = Math.round(cssH * dpr);
      }
      resize();
      window.addEventListener('resize', resize);

      function hexToRgb(hex) {
        const h = String(hex || '#38bdf8').replace('#', '');
        const n = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16) || 0x38bdf8;
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      const idle = FORMA.createIdleController(box, 1900);
      const scanSp = new FORMA.Spring(0.32, { stiffness: 170, damping: 24 });
      const flarePulse = new FORMA.Spring(0, { stiffness: 200, damping: 16 });
      let cycleT = 0.28;
      let frameTick = 0;

      const sparks = [];
      for (let i = 0; i < 16; i++) {
        sparks.push({ x: 0, y: 0, vx: 0, vy: 0, life: 0 });
      }
      let sparkIdx = 0;

      function emitSparks(x, y, count) {
        for (let k = 0; k < count; k++) {
          const s = sparks[sparkIdx++ % sparks.length];
          s.x = x + (Math.random() - 0.5) * 4;
          s.y = y + (Math.random() - 0.5) * 24;
          s.vx = (Math.random() - 0.5) * 55;
          s.vy = (Math.random() - 0.5) * 70;
          s.life = 0.35 + Math.random() * 0.35;
        }
      }

      box.addEventListener('pointermove', (e) => {
        const r = box.getBoundingClientRect();
        const pad = cssW * 0.11;
        const p = FORMA.clamp((e.clientX - r.left - pad) / Math.max(1, cssW - pad * 2), -0.02, 1.04);
        scanSp.set(p);
      });
      box.addEventListener('click', () => {
        idle.markInput();
        scanSp.snap(-0.04);
        scanSp.set(1.06);
        flarePulse.impulse(3.2);
      });

      let prevP = 0.32;

      FORMA.createLoop(({ dt }) => {
        if (canvas.width !== Math.round(canvas.getBoundingClientRect().width * dpr)) resize();
        const w = cssW;
        const h = cssH;
        const spd = Number(FORMA.params.scanSpeed) || 1.0;
        const glow = Number(FORMA.params.beamGlow) || 1.0;
        const [ar, ag, ab] = hexToRgb(FORMA.params.accent || '#38bdf8');

        if (idle.idle) {
          cycleT = (cycleT + dt * 0.34 * spd) % 1.55;
          if (cycleT < 0.12) {
            scanSp.snap(-0.04);
          } else if (cycleT < 1.02) {
            const u = (cycleT - 0.12) / 0.90;
            const eased = u * u * (3 - 2 * u);
            scanSp.set(-0.04 + eased * 1.10);
          } else {
            scanSp.set(1.06);
          }
        }

        const p = scanSp.step(dt);
        const fBoost = Math.max(0, flarePulse.step(dt));
        const vel = Math.abs(p - prevP) / Math.max(0.001, dt);
        prevP = p;
        frameTick++;
        const salt = Math.floor(frameTick / 3);

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        // Pure deep void background
        ctx.fillStyle = '#050608';
        ctx.fillRect(0, 0, w, h);

        const textSpan = Math.min(w * 0.68, 412);
        const fontSize = Math.min(textSpan / (TARGET.length * 0.72), h * 0.135, 27);
        const cellStep = textSpan / TARGET.length;
        const startX = (w - textSpan) * 0.5;
        const midY = h * 0.5;
        const bx = startX + FORMA.clamp(p, -0.04, 1.04) * textSpan;

        if (vel > 0.25 && p > 0 && p < 1 && frameTick % 2 === 0) {
          emitSparks(bx, midY, 2);
        }

        // Tight vertical cyan beam bloom behind text
        const beamActive = p > -0.03 && p < 1.03 ? Math.sin(FORMA.clamp(p, 0, 1) * Math.PI) : 0;
        const beamAlpha = FORMA.clamp((0.35 + beamActive * 0.65 + fBoost * 0.22) * glow, 0, 1.25);
        const beamH = Math.min(h * 0.68, 218);
        const beamTop = midY - beamH * 0.5;

        if (beamAlpha > 0.02) {
          const outerG = ctx.createRadialGradient(bx, midY, 2, bx, midY, 44 * glow);
          outerG.addColorStop(0, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + Math.min(0.28, 0.22 * beamAlpha).toFixed(3) + ')');
          outerG.addColorStop(0.5, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + Math.min(0.08, 0.06 * beamAlpha).toFixed(3) + ')');
          outerG.addColorStop(1, 'rgba(' + ar + ',' + ag + ',' + ab + ',0)');
          ctx.fillStyle = outerG;
          ctx.fillRect(bx - 56 * glow, midY - beamH * 0.55, 112 * glow, beamH * 1.1);
        }

        // Characters
        ctx.font = '600 ' + fontSize.toFixed(1) + 'px "SF Mono", ui-monospace, Menlo, monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const cutF = p * TARGET.length;

        for (let i = 0; i < TARGET.length; i++) {
          const ch = TARGET[i];
          if (ch === ' ') continue;
          const gx = startX + (i + 0.5) * cellStep;
          const delta = i - cutF;

          ctx.save();
          if (delta < -0.9) {
            ctx.fillStyle = '#f8fafc';
            ctx.shadowColor = 'rgba(255,255,255,0.22)';
            ctx.shadowBlur = 8;
            ctx.fillText(ch, gx, midY);
          } else if (delta <= 1.05) {
            const hotCh = delta < 0 ? ch : GLYPHS[(i * 7 + salt) % GLYPHS.length];
            ctx.fillStyle = '#e0f2fe';
            ctx.shadowColor = 'rgba(' + ar + ',' + ag + ',' + ab + ',0.95)';
            ctx.shadowBlur = 18 * glow;
            ctx.fillText(hotCh, gx, midY);
            ctx.fillText(hotCh, gx, midY);
          } else {
            const encCh = GLYPHS[(i * 11 + salt) % GLYPHS.length];
            ctx.fillStyle = 'rgba(148,163,184,0.24)';
            ctx.fillText(encCh, gx, midY);
          }
          ctx.restore();
        }

        // Vertical laser slit (halo + razor core + central white-hot flare)
        if (beamAlpha > 0.02 && p > -0.035 && p < 1.035) {
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';

          // Soft vertical column glow
          const colW = 16 * glow;
          const colHGrad = ctx.createLinearGradient(0, beamTop, 0, beamTop + beamH);
          colHGrad.addColorStop(0, 'rgba(' + ar + ',' + ag + ',' + ab + ',0)');
          colHGrad.addColorStop(0.2, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.28 * beamAlpha).toFixed(3) + ')');
          colHGrad.addColorStop(0.5, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.58 * beamAlpha).toFixed(3) + ')');
          colHGrad.addColorStop(0.8, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.28 * beamAlpha).toFixed(3) + ')');
          colHGrad.addColorStop(1, 'rgba(' + ar + ',' + ag + ',' + ab + ',0)');
          ctx.fillStyle = colHGrad;
          ctx.fillRect(bx - colW * 0.5, beamTop, colW, beamH);

          // Razor white-cyan core line
          const coreGrad = ctx.createLinearGradient(0, beamTop, 0, beamTop + beamH);
          coreGrad.addColorStop(0, 'rgba(' + ar + ',' + ag + ',' + ab + ',0)');
          coreGrad.addColorStop(0.14, 'rgba(' + ar + ',' + ag + ',' + ab + ',0.9)');
          coreGrad.addColorStop(0.5, 'rgba(255,255,255,1)');
          coreGrad.addColorStop(0.86, 'rgba(' + ar + ',' + ag + ',' + ab + ',0.9)');
          coreGrad.addColorStop(1, 'rgba(' + ar + ',' + ag + ',' + ab + ',0)');
          ctx.fillStyle = coreGrad;
          ctx.fillRect(bx - 1.1, beamTop, 2.2, beamH);

          // Central elliptical intersection flare
          const fl = ctx.createRadialGradient(bx, midY, 1, bx, midY, 26 * glow);
          fl.addColorStop(0, 'rgba(255,255,255,0.95)');
          fl.addColorStop(0.35, 'rgba(' + ar + ',' + ag + ',' + ab + ',0.72)');
          fl.addColorStop(1, 'rgba(' + ar + ',' + ag + ',' + ab + ',0)');
          ctx.fillStyle = fl;
          ctx.beginPath();
          ctx.ellipse(bx, midY, 14 * glow, 30 * glow, 0, 0, Math.PI * 2);
          ctx.fill();

          // Micro sparks
          for (let i = 0; i < sparks.length; i++) {
            const s = sparks[i];
            if (s.life <= 0) continue;
            s.x += s.vx * dt;
            s.y += s.vy * dt;
            s.life -= dt;
            const a = FORMA.clamp(s.life * 2.2, 0, 1);
            ctx.fillStyle = 'rgba(224,242,254,' + a.toFixed(3) + ')';
            ctx.fillRect(s.x - 1, s.y - 1, 2, 2);
          }
          ctx.restore();
        }
      });
    `,
  },

  // 178. Gravity Bounce Typography
  {
    slug: 'motion-gravity-type',
    section: 'motion',
    group: 'typography',
    titleZh: '物理弹性落字碰撞排印',
    titleEn: 'Gravity Bounce Typography',
    summaryZh: '标题字母逐一受重力坠落，在极细基线上呈现弹性碰撞回弹、体积守恒挤压形变与动态投影后整齐落位。',
    summaryEn: 'Frameless display letters dropping under gravity with squash-and-stretch elastic bounce and contact shadows.',
    tags: ['弹簧动画', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'gravity', labelZh: '重力加速度', labelEn: 'Gravity', type: 'range', defaultValue: 1480, min: 750, max: 2400, step: 50 },
      { key: 'bounce', labelZh: '弹跳系数', labelEn: 'Restitution', type: 'range', defaultValue: 0.62, min: 0.3, max: 0.84, step: 0.04 },
      { key: 'accent', labelZh: '基线强调色', labelEn: 'Baseline Accent', type: 'color', defaultValue: '#007aff' },
    ],
    html: `
      <div class="gt-scene" id="gtCard">
        <canvas class="gt-canvas" id="gtCanvas"></canvas>
      </div>
    `,
    css: `
      .gt-scene {
        position: relative;
        width: 100%;
        height: 100%;
        background: #f8f9fb;
        cursor: pointer;
        overflow: hidden;
      }
      [data-theme="dark"] .gt-scene {
        background: #050608;
      }
      .gt-canvas {
        display: block;
        width: 100%;
        height: 100%;
      }
    `,
    js: `
      const scene = document.getElementById('gtCard');
      const canvas = document.getElementById('gtCanvas');
      const ctx = canvas.getContext('2d');

      const WORD = 'DESIGN';
      let cssW = 1, cssH = 1, dpr = 1;
      function resize() {
        const r = canvas.getBoundingClientRect();
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        cssW = Math.max(1, r.width);
        cssH = Math.max(1, r.height);
        canvas.width = Math.round(cssW * dpr);
        canvas.height = Math.round(cssH * dpr);
      }
      resize();
      window.addEventListener('resize', resize);

      const tiles = [];
      for (let i = 0; i < WORD.length; i++) {
        tiles.push({
          ch: WORD[i],
          dx: 0,
          vx: 0,
          y: 0,
          vy: 0,
          rot: 0,
          vrot: 0,
          squash: 0,
          delay: 0,
        });
      }

      const idle = FORMA.createIdleController(scene, 2000);
      let restTimer = 0.4;
      let lastHoverIdx = -1;
      let dragIdx = -1;

      function getLayout(w, h) {
        const tileSize = Math.min(w * 0.132, h * 0.27, 70);
        const gap = tileSize * 0.13;
        const totalW = WORD.length * tileSize + (WORD.length - 1) * gap;
        const startX = (w - totalW) * 0.5 + tileSize * 0.5;
        const floorY = h * 0.66;
        return { tileSize, gap, totalW, startX, floorY };
      }

      function launchArch(strength = 1.0) {
        restTimer = 0;
        const g = Number(FORMA.params.gravity) || 1480;
        const maxJumpH = Math.max(54, cssH * 0.36);
        const baseV = Math.sqrt(2 * g * maxJumpH);
        const mid = (WORD.length - 1) * 0.5;
        for (let i = 0; i < tiles.length; i++) {
          const t = tiles[i];
          const off = (i - mid) / Math.max(1, mid);
          const arch = 0.72 + 0.28 * (1 - off * off);
          t.vy = -baseV * arch * Math.min(1.06, strength);
          t.vx = off * (24 + Math.random() * 12) * strength;
          t.vrot = (off * 3.0 + (Math.random() - 0.5) * 1.4) * strength;
          t.delay = i * 0.038;
          t.squash = 0.14;
        }
      }

      // Start cleanly poised, then ripple-launch across D E S I G N
      restTimer = 0.92;

      scene.addEventListener('pointermove', (e) => {
        const r = scene.getBoundingClientRect();
        const px = e.clientX - r.left;
        const py = e.clientY - r.top;
        const L = getLayout(cssW, cssH);

        if (dragIdx >= 0) {
          const t = tiles[dragIdx];
          const homeX = L.startX + dragIdx * (L.tileSize + L.gap);
          t.dx = FORMA.clamp(px - homeX, -cssW * 0.35, cssW * 0.35);
          t.y = Math.min(0, py - (L.floorY - L.tileSize * 0.5));
          t.vx = 0;
          t.vy = 0;
          t.rot = FORMA.clamp(t.dx * 0.008, -0.5, 0.5);
          return;
        }

        let hit = -1;
        for (let i = 0; i < tiles.length; i++) {
          const t = tiles[i];
          const cx = L.startX + i * (L.tileSize + L.gap) + t.dx;
          const cy = L.floorY - L.tileSize * 0.5 + t.y;
          if (Math.abs(px - cx) < L.tileSize * 0.68 && Math.abs(py - cy) < L.tileSize * 0.85) {
            hit = i;
            break;
          }
        }
        if (hit >= 0 && hit !== lastHoverIdx) {
          lastHoverIdx = hit;
          const t = tiles[hit];
          t.vy = Math.min(t.vy, -460);
          t.vx += (Math.random() - 0.5) * 90;
          t.vrot += (Math.random() - 0.5) * 6.5;
          t.delay = 0;
        } else if (hit < 0) {
          lastHoverIdx = -1;
        }
      });

      scene.addEventListener('pointerdown', (e) => {
        const r = scene.getBoundingClientRect();
        const px = e.clientX - r.left;
        const py = e.clientY - r.top;
        const L = getLayout(cssW, cssH);
        for (let i = 0; i < tiles.length; i++) {
          const t = tiles[i];
          const cx = L.startX + i * (L.tileSize + L.gap) + t.dx;
          const cy = L.floorY - L.tileSize * 0.5 + t.y;
          if (Math.abs(px - cx) < L.tileSize * 0.62 && Math.abs(py - cy) < L.tileSize * 0.62) {
            dragIdx = i;
            scene.setPointerCapture(e.pointerId);
            idle.markInput();
            return;
          }
        }
        idle.markInput();
        launchArch(1.08);
      });

      scene.addEventListener('pointerup', () => {
        if (dragIdx >= 0) {
          tiles[dragIdx].vy = -240;
          tiles[dragIdx].vrot = (Math.random() - 0.5) * 5;
          dragIdx = -1;
        }
      });

      FORMA.createLoop(({ dt }) => {
        if (canvas.width !== Math.round(canvas.getBoundingClientRect().width * dpr)) resize();
        const w = cssW;
        const h = cssH;
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        const g = Number(FORMA.params.gravity) || 1480;
        const eRest = Number(FORMA.params.bounce) || 0.62;
        const L = getLayout(w, h);

        let allSettled = true;
        for (let i = 0; i < tiles.length; i++) {
          const t = tiles[i];
          if (i === dragIdx) {
            allSettled = false;
            continue;
          }
          if (t.delay > 0) {
            t.delay -= dt;
            allSettled = false;
            continue;
          }
          // Vertical gravity & floor bounce
          t.vy += g * dt;
          t.y += t.vy * dt;
          // Gentle horizontal spring back to home slot
          const kHome = t.y < -4 ? 14 : 42;
          t.vx += (-t.dx * kHome - t.vx * 6.5) * dt;
          t.dx += t.vx * dt;
          // Angular spring back to upright
          t.vrot += (-t.rot * (t.y < -4 ? 12 : 48) - t.vrot * 6.2) * dt;
          t.rot += t.vrot * dt;

          if (t.y > 0) {
            t.y = 0;
            if (Math.abs(t.vy) > 52) {
              t.squash = Math.min(0.24, Math.abs(t.vy) / 1700);
              t.vy = -t.vy * eRest;
              t.vrot *= -0.45;
              allSettled = false;
            } else {
              t.vy = 0;
            }
          } else {
            allSettled = false;
          }

          if (Math.abs(t.dx) > 1.2 || Math.abs(t.rot) > 0.025) {
            allSettled = false;
          }
          t.squash = Math.max(0, t.squash - dt * 2.8);
        }

        // Pairwise tile horizontal repulsion so blocks never overlap awkwardly
        const minDist = L.tileSize * 1.04;
        for (let i = 0; i < tiles.length - 1; i++) {
          const a = tiles[i];
          const b = tiles[i + 1];
          const ax = L.startX + i * (L.tileSize + L.gap) + a.dx;
          const bx = L.startX + (i + 1) * (L.tileSize + L.gap) + b.dx;
          const ay = a.y;
          const by = b.y;
          const distX = bx - ax;
          const distY = Math.abs(by - ay);
          if (distX < minDist && distY < L.tileSize * 0.85) {
            const push = (minDist - distX) * 0.5;
            if (i !== dragIdx) { a.dx -= push; a.vx -= 22; }
            if (i + 1 !== dragIdx) { b.dx += push; b.vx += 22; }
          }
        }

        if (allSettled && idle.idle) {
          restTimer += dt;
          if (restTimer > 1.25) {
            launchArch(1.0);
          }
        }

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        // Clean stage backdrop
        const bg = ctx.createRadialGradient(w * 0.5, h * 0.5, 10, w * 0.5, h * 0.5, Math.max(w, h) * 0.72);
        if (isDark) {
          bg.addColorStop(0, '#0d111a');
          bg.addColorStop(1, '#050608');
        } else {
          bg.addColorStop(0, '#fbfcfe');
          bg.addColorStop(1, '#f4f6fa');
        }
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, w, h);

        // Subtle baseline floor rule
        const baseGrad = ctx.createLinearGradient(w * 0.10, 0, w * 0.90, 0);
        const lineCol = isDark ? 'rgba(255,255,255,0.10)' : 'rgba(15,23,42,0.09)';
        baseGrad.addColorStop(0, 'rgba(0,0,0,0)');
        baseGrad.addColorStop(0.2, lineCol);
        baseGrad.addColorStop(0.8, lineCol);
        baseGrad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = baseGrad;
        ctx.fillRect(w * 0.10, L.floorY + 1, w * 0.80, 1.2);

        // Dynamic contact shadows on floor
        for (let i = 0; i < tiles.length; i++) {
          const t = tiles[i];
          const cx = L.startX + i * (L.tileSize + L.gap) + t.dx;
          const elev = FORMA.clamp(1 + t.y / (h * 0.55), 0.18, 1);
          const sw = L.tileSize * (0.44 + elev * 0.36 + t.squash * 0.25);
          const sh = Math.max(2.5, L.tileSize * 0.08 * elev);
          const sg = ctx.createRadialGradient(cx, L.floorY + 2, 1, cx, L.floorY + 2, sw * 0.65);
          sg.addColorStop(0, isDark ? 'rgba(0,0,0,' + (0.65 * elev).toFixed(3) + ')' : 'rgba(15,23,42,' + (0.24 * elev).toFixed(3) + ')');
          sg.addColorStop(1, 'rgba(15,23,42,0)');
          ctx.fillStyle = sg;
          ctx.beginPath();
          ctx.ellipse(cx, L.floorY + 2, sw * 0.65, sh, 0, 0, Math.PI * 2);
          ctx.fill();
        }

        // Tactile 3D dark rounded keycap tiles
        const rad = L.tileSize * 0.24;
        const fontSize = L.tileSize * 0.50;
        const fam = '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", system-ui, sans-serif';

        for (let i = 0; i < tiles.length; i++) {
          const t = tiles[i];
          const cx = L.startX + i * (L.tileSize + L.gap) + t.dx;
          const cy = L.floorY - L.tileSize * 0.5 + t.y;
          const sx = 1 + t.squash;
          const sy = 1 / sx;

          ctx.save();
          ctx.translate(cx, cy + L.tileSize * 0.5);
          ctx.rotate(t.rot);
          ctx.scale(sx, sy);
          ctx.translate(0, -L.tileSize * 0.5);

          const hw = L.tileSize * 0.5;
          // Ambient tile elevation shadow
          ctx.save();
          ctx.shadowColor = isDark ? 'rgba(0,0,0,0.65)' : 'rgba(15,23,42,0.22)';
          ctx.shadowBlur = 14;
          ctx.shadowOffsetY = 6;
          const tileG = ctx.createLinearGradient(0, -hw, 0, hw);
          tileG.addColorStop(0, '#273142');
          tileG.addColorStop(0.45, '#151c29');
          tileG.addColorStop(1, '#0a0f18');
          ctx.fillStyle = tileG;
          ctx.beginPath();
          ctx.roundRect(-hw, -hw, L.tileSize, L.tileSize, rad);
          ctx.fill();
          ctx.restore();

          // Glossy top bevel sheen
          const sheenG = ctx.createLinearGradient(0, -hw, 0, 0);
          sheenG.addColorStop(0, 'rgba(255,255,255,0.20)');
          sheenG.addColorStop(1, 'rgba(255,255,255,0)');
          ctx.fillStyle = sheenG;
          ctx.beginPath();
          ctx.roundRect(-hw + 1.5, -hw + 1.5, L.tileSize - 3, L.tileSize * 0.48, rad * 0.85);
          ctx.fill();

          // Crisp hairline rim
          ctx.strokeStyle = 'rgba(255,255,255,0.16)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.roundRect(-hw + 0.5, -hw + 0.5, L.tileSize - 1, L.tileSize - 1, rad);
          ctx.stroke();

          // Crisp white glyph
          ctx.font = '700 ' + fontSize.toFixed(1) + 'px ' + fam;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = '#f8fafc';
          ctx.fillText(t.ch, 0, 1);

          ctx.restore();
        }
      });
    `,
  },

  // 179. Laser Path Stroke Signature
  {
    slug: 'motion-laser-signature',
    section: 'motion',
    group: 'typography',
    titleZh: '极细冷光路径描边签名',
    titleEn: 'Laser Path Stroke Signature',
    summaryZh: '极暗深空舞台上，炽白冷蓝激光星芒沿连绵手写书法曲线逐段灼刻签名路径，落笔点睛并伴随霓虹辉光。',
    summaryEn: 'Pure-black minimal cursive calligraphy etched on canvas by a star-flared cold-blue laser tip.',
    tags: ['暗黑质感', '光学材质'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'drawSpeed', labelZh: '书写速度', labelEn: 'Draw Speed', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.2, step: 0.1, unit: 'x' },
      { key: 'strokeW', labelZh: '笔锋粗细', labelEn: 'Stroke Width', type: 'range', defaultValue: 2.2, min: 1.2, max: 4.0, step: 0.2, unit: 'px' },
      { key: 'accent', labelZh: '冷光色调', labelEn: 'Laser Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="sig-scene" id="sigCard">
        <canvas class="sig-canvas" id="sigCanvas"></canvas>
      </div>
    `,
    css: `
      .sig-scene {
        position: relative;
        width: 100%;
        height: 100%;
        background: #050608;
        overflow: hidden;
        cursor: pointer;
      }
      [data-theme="light"] .sig-scene {
        background: #070a10;
      }
      .sig-canvas {
        display: block;
        width: 100%;
        height: 100%;
      }
    `,
    js: `
      const card = document.getElementById('sigCard');
      const canvas = document.getElementById('sigCanvas');
      const ctx = canvas.getContext('2d');

      let cssW = 1, cssH = 1, dpr = 1;
      function resize() {
        const r = canvas.getBoundingClientRect();
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        cssW = Math.max(1, r.width);
        cssH = Math.max(1, r.height);
        canvas.width = Math.round(cssW * dpr);
        canvas.height = Math.round(cssH * dpr);
      }
      resize();
      window.addEventListener('resize', resize);

      function hexToRgb(hex) {
        const h = String(hex || '#38bdf8').replace('#', '');
        const n = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16) || 0x38bdf8;
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      // Smooth multi-segment cubic Bezier cursive signature ("forma.") in normalized 460x180 design space
      const SEGMENTS = [
        // Entry swash & tall loop 'f'
        [44, 108, 68, 92, 96, 52, 106, 30],
        [106, 30, 114, 14, 98, 12, 90, 36],
        [90, 36, 78, 72, 68, 128, 60, 152],
        [60, 152, 54, 168, 44, 162, 54, 140],
        [54, 140, 68, 112, 94, 96, 122, 88],
        // 'o'
        [122, 88, 138, 82, 158, 78, 166, 88],
        [166, 88, 174, 99, 164, 116, 148, 116],
        [148, 116, 132, 116, 126, 98, 136, 86],
        [136, 86, 146, 76, 166, 82, 178, 90],
        // 'r'
        [178, 90, 188, 96, 198, 86, 206, 76],
        [206, 76, 212, 68, 220, 74, 214, 90],
        [214, 90, 208, 106, 212, 116, 224, 114],
        // 'm' (3 flowing arches)
        [224, 114, 238, 110, 248, 84, 258, 78],
        [258, 78, 266, 73, 270, 86, 262, 104],
        [262, 104, 258, 113, 260, 116, 268, 106],
        [268, 106, 278, 92, 290, 76, 300, 78],
        [300, 78, 308, 80, 306, 96, 298, 108],
        [298, 108, 294, 115, 298, 117, 308, 104],
        [308, 104, 318, 90, 330, 76, 340, 80],
        [340, 80, 348, 83, 344, 102, 342, 112],
        [342, 112, 340, 119, 352, 116, 366, 100],
        // 'a' + graceful exit flourish
        [366, 100, 378, 86, 394, 76, 406, 82],
        [406, 82, 416, 88, 410, 108, 394, 114],
        [394, 114, 378, 118, 370, 104, 378, 90],
        [378, 90, 386, 78, 406, 76, 412, 88],
        [412, 88, 416, 96, 408, 114, 418, 114],
        [418, 114, 428, 114, 438, 104, 446, 94],
      ];

      const SAMPLES = [];
      const CUM_LEN = [0];
      let totalLen = 0;
      const STEPS_PER_SEG = 20;

      for (let s = 0; s < SEGMENTS.length; s++) {
        const [x0, y0, x1, y1, x2, y2, x3, y3] = SEGMENTS[s];
        for (let k = (s === 0 ? 0 : 1); k <= STEPS_PER_SEG; k++) {
          const t = k / STEPS_PER_SEG;
          const mt = 1 - t;
          const x = mt * mt * mt * x0 + 3 * mt * mt * t * x1 + 3 * mt * t * t * x2 + t * t * t * x3;
          const y = mt * mt * mt * y0 + 3 * mt * mt * t * y1 + 3 * mt * t * t * y2 + t * t * t * y3;
          if (SAMPLES.length > 0) {
            const prev = SAMPLES[SAMPLES.length - 1];
            totalLen += Math.hypot(x - prev.x, y - prev.y);
            CUM_LEN.push(totalLen);
          }
          SAMPLES.push({ x, y });
        }
      }

      const sparks = [];
      for (let i = 0; i < 20; i++) sparks.push({ x: 0, y: 0, vx: 0, vy: 0, life: 0 });
      let sparkPtr = 0;

      const idle = FORMA.createIdleController(card, 2000);
      const glowBoost = new FORMA.Spring(0, { stiffness: 180, damping: 18 });
      let progress = 0.22;
      let hold = 0;
      let scrubbing = false;

      card.addEventListener('pointerenter', () => glowBoost.set(0.45));
      card.addEventListener('pointerleave', () => {
        glowBoost.set(0);
        scrubbing = false;
      });
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const u = FORMA.clamp((e.clientX - r.left) / Math.max(1, r.width), 0.02, 1);
        if (e.buttons > 0 || scrubbing) {
          progress = u;
          hold = 0;
          glowBoost.set(0.9);
        } else {
          glowBoost.set(0.55);
        }
      });
      card.addEventListener('pointerdown', (e) => {
        idle.markInput();
        scrubbing = true;
        const r = card.getBoundingClientRect();
        progress = 0.02;
        hold = 0;
        glowBoost.impulse(2.8);
      });
      card.addEventListener('pointerup', () => {
        scrubbing = false;
      });

      function samplePoint(dist) {
        const d = FORMA.clamp(dist, 0, totalLen);
        let lo = 0, hi = CUM_LEN.length - 1;
        while (lo < hi - 1) {
          const mid = (lo + hi) >> 1;
          if (CUM_LEN[mid] <= d) lo = mid; else hi = mid;
        }
        const span = Math.max(1e-5, CUM_LEN[hi] - CUM_LEN[lo]);
        const frac = (d - CUM_LEN[lo]) / span;
        return {
          idx: lo,
          x: SAMPLES[lo].x + (SAMPLES[hi].x - SAMPLES[lo].x) * frac,
          y: SAMPLES[lo].y + (SAMPLES[hi].y - SAMPLES[lo].y) * frac,
        };
      }

      let frameTick = 0;

      FORMA.createLoop(({ dt }) => {
        if (canvas.width !== Math.round(canvas.getBoundingClientRect().width * dpr)) resize();
        const w = cssW;
        const h = cssH;
        const spd = Number(FORMA.params.drawSpeed) || 1.0;
        const sw = Number(FORMA.params.strokeW) || 2.2;
        const [ar, ag, ab] = hexToRgb(FORMA.params.accent || '#38bdf8');
        const gb = Math.max(0, glowBoost.step(dt));
        frameTick++;

        if (!scrubbing) {
          if (progress < 1) {
            progress = Math.min(1, progress + dt * 0.36 * spd);
          } else {
            hold += dt;
            if (hold > 1.8) {
              progress = 0;
              hold = 0;
            }
          }
        }

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.fillStyle = '#050608';
        ctx.fillRect(0, 0, w, h);

        const sc = Math.min((w * 0.68) / 460, (h * 0.48) / 180);
        const ox = (w - 460 * sc) * 0.5;
        const oy = (h - 180 * sc) * 0.5;

        // Subtle ambient center whisper
        const amb = ctx.createRadialGradient(w * 0.5, h * 0.5, 8, w * 0.5, h * 0.5, w * 0.36);
        amb.addColorStop(0, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.045 + gb * 0.035).toFixed(3) + ')');
        amb.addColorStop(1, 'rgba(' + ar + ',' + ag + ',' + ab + ',0)');
        ctx.fillStyle = amb;
        ctx.fillRect(0, 0, w, h);

        ctx.save();
        ctx.translate(ox, oy);
        ctx.scale(sc, sc);
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        // 1. Faint blueprint guide stroke
        ctx.beginPath();
        ctx.moveTo(SAMPLES[0].x, SAMPLES[0].y);
        for (let i = 1; i < SAMPLES.length; i++) ctx.lineTo(SAMPLES[i].x, SAMPLES[i].y);
        ctx.strokeStyle = 'rgba(' + ar + ',' + ag + ',' + ab + ',0.065)';
        ctx.lineWidth = 1.1;
        ctx.stroke();

        // 2. Drawn luminous laser path
        const drawnDist = progress * totalLen;
        const tip = samplePoint(drawnDist);

        if (drawnDist > 1) {
          ctx.beginPath();
          ctx.moveTo(SAMPLES[0].x, SAMPLES[0].y);
          for (let i = 1; i <= tip.idx; i++) ctx.lineTo(SAMPLES[i].x, SAMPLES[i].y);
          ctx.lineTo(tip.x, tip.y);

          // Delicate cold-blue outer aura + razor white-cyan core
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          ctx.strokeStyle = 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.20 + gb * 0.10).toFixed(3) + ')';
          ctx.lineWidth = sw * 2.8;
          ctx.shadowColor = 'rgba(' + ar + ',' + ag + ',' + ab + ',0.78)';
          ctx.shadowBlur = 12;
          ctx.stroke();

          ctx.strokeStyle = 'rgba(' + ar + ',' + ag + ',' + ab + ',0.68)';
          ctx.lineWidth = sw * 1.45;
          ctx.shadowBlur = 6;
          ctx.stroke();

          ctx.strokeStyle = '#f0f9ff';
          ctx.lineWidth = sw * 0.72;
          ctx.shadowBlur = 2;
          ctx.stroke();
          ctx.restore();
        }

        // Trailing signature period dot
        if (progress > 0.96) {
          const pAlpha = FORMA.clamp((progress - 0.96) / 0.04, 0, 1);
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          ctx.fillStyle = 'rgba(240,249,255,' + pAlpha.toFixed(3) + ')';
          ctx.shadowColor = 'rgba(' + ar + ',' + ag + ',' + ab + ',0.95)';
          ctx.shadowBlur = 12;
          ctx.beginPath();
          ctx.arc(452, 110, 2.8, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // 3. Blazing laser tip & micro sparks
        const tipOp = progress < 0.995 ? 1 : Math.max(0, 1 - hold * 2.4);
        if (tipOp > 0.02) {
          if (progress < 0.995 && frameTick % 2 === 0) {
            const sp = sparks[sparkPtr++ % sparks.length];
            sp.x = tip.x;
            sp.y = tip.y;
            sp.vx = (Math.random() - 0.5) * 65;
            sp.vy = (Math.random() - 0.5) * 65;
            sp.life = 0.28 + Math.random() * 0.28;
          }

          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          const haloR = (28 + gb * 10);
          const tg = ctx.createRadialGradient(tip.x, tip.y, 0.5, tip.x, tip.y, haloR);
          tg.addColorStop(0, 'rgba(255,255,255,' + tipOp.toFixed(3) + ')');
          tg.addColorStop(0.22, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.88 * tipOp).toFixed(3) + ')');
          tg.addColorStop(0.55, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.24 * tipOp).toFixed(3) + ')');
          tg.addColorStop(1, 'rgba(' + ar + ',' + ag + ',' + ab + ',0)');
          ctx.fillStyle = tg;
          ctx.beginPath();
          ctx.arc(tip.x, tip.y, haloR, 0, Math.PI * 2);
          ctx.fill();

          // 4-point optical star glint
          ctx.strokeStyle = 'rgba(255,255,255,' + (0.85 * tipOp).toFixed(3) + ')';
          ctx.lineWidth = 1.1;
          const starLen = 11 + gb * 4;
          ctx.beginPath();
          ctx.moveTo(tip.x - starLen, tip.y);
          ctx.lineTo(tip.x + starLen, tip.y);
          ctx.moveTo(tip.x, tip.y - starLen * 0.85);
          ctx.lineTo(tip.x, tip.y + starLen * 0.85);
          ctx.stroke();

          ctx.fillStyle = 'rgba(255,255,255,' + tipOp.toFixed(3) + ')';
          ctx.beginPath();
          ctx.arc(tip.x, tip.y, 2.8, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // Update & draw drifting sparks
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        for (let i = 0; i < sparks.length; i++) {
          const sp = sparks[i];
          if (sp.life <= 0) continue;
          sp.x += sp.vx * dt;
          sp.y += sp.vy * dt;
          sp.life -= dt;
          const a = FORMA.clamp(sp.life * 2.5, 0, 1);
          ctx.fillStyle = 'rgba(224,242,254,' + a.toFixed(3) + ')';
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, 1.3, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();

        ctx.restore();
      });
    `,
  },

  // 180. Silk Bookmark Ribbon Pin
  {
    slug: 'motion-bookmark-ribbon-pin',
    section: 'motion',
    group: 'typography',
    titleZh: '顶部丝带书签下拉针',
    titleEn: 'Silk Bookmark Ribbon Pin',
    summaryZh: '极简杂志卡片顶端的钴蓝丝绸书签带，可下拉或点击触发弹簧锁止并伴随丝绒高光掠过与收藏圆点点亮。',
    summaryEn: 'Minimal editorial portrait card with a cobalt silk bookmark ribbon latching downward on a damped spring with satin sheen.',
    tags: ['微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'pullDepth', labelZh: '下拉深度', labelEn: 'Latch Depth', type: 'range', defaultValue: 100, min: 64, max: 120, step: 4, unit: '%' },
      { key: 'stiffness', labelZh: '锁止刚度', labelEn: 'Spring Stiffness', type: 'range', defaultValue: 240, min: 140, max: 400, step: 20 },
      { key: 'accent', labelZh: '丝带色彩', labelEn: 'Silk Color', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
      <div class="bm-scene" id="bmScene">
        <canvas class="bm-canvas" id="bmCanvas"></canvas>
      </div>
    `,
    css: `
      .bm-scene {
        position: relative;
        width: 100%;
        height: 100%;
        background: #ffffff;
        overflow: hidden;
        cursor: pointer;
      }
      [data-theme="dark"] .bm-scene {
        background: #050608;
      }
      .bm-canvas {
        display: block;
        width: 100%;
        height: 100%;
      }
    `,
    js: `
      const scene = document.getElementById('bmScene');
      const canvas = document.getElementById('bmCanvas');
      const ctx = canvas.getContext('2d');

      let cssW = 1, cssH = 1, dpr = 1;
      function resize() {
        const r = canvas.getBoundingClientRect();
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        cssW = Math.max(1, r.width);
        cssH = Math.max(1, r.height);
        canvas.width = Math.round(cssW * dpr);
        canvas.height = Math.round(cssH * dpr);
      }
      resize();
      window.addEventListener('resize', resize);

      function hexToRgb(hex) {
        const h = String(hex || '#2563eb').replace('#', '');
        const n = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16) || 0x2563eb;
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      const idle = FORMA.createIdleController(scene, 2300);
      const dropSp = new FORMA.Spring(0, { stiffness: 240, damping: 16 });
      const swaySp = new FORMA.Spring(0, { stiffness: 190, damping: 11 });
      const hoverSp = new FORMA.Spring(0, { stiffness: 220, damping: 22 });

      let saved = false;
      let dragging = false;
      let dragStartY = 0;
      let dragStartVal = 0;
      let timer = 0.25;
      let rippleT = 0;
      let sheenPhase = 0.2;

      function setSaved(val) {
        saved = val;
        dropSp.set(saved ? 1 : 0);
        swaySp.impulse(saved ? 2.4 : -1.8);
        if (saved) {
          rippleT = 0.01;
          sheenPhase = 0;
        }
      }

      scene.addEventListener('pointerenter', () => {
        hoverSp.set(1);
        swaySp.impulse(1.6);
      });
      scene.addEventListener('pointerleave', () => {
        hoverSp.set(0);
        dragging = false;
      });
      scene.addEventListener('pointerdown', (e) => {
        idle.markInput();
        dragging = true;
        dragStartY = e.clientY;
        dragStartVal = dropSp.value;
        scene.setPointerCapture(e.pointerId);
      });
      scene.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const cardH = Math.min(cssH * 0.72, 236);
        const dy = (e.clientY - dragStartY) / (cardH * 0.58);
        dropSp.snap(FORMA.clamp(dragStartVal + dy, 0, 1.15));
        swaySp.set(FORMA.clamp((e.movementX || 0) * 0.012, -0.18, 0.18));
      });
      scene.addEventListener('pointerup', (e) => {
        if (!dragging) return;
        dragging = false;
        const moved = Math.abs(e.clientY - dragStartY);
        if (moved < 8) {
          timer = 0;
          setSaved(!saved);
        } else {
          timer = 0;
          setSaved(dropSp.value > 0.44);
        }
        swaySp.set(0);
      });

      if (FORMA.onUpdate) {
        FORMA.onUpdate(({ params }) => {
          dropSp.stiffness = Number(params.stiffness) || 240;
        });
      }

      FORMA.createLoop(({ dt }) => {
        if (canvas.width !== Math.round(canvas.getBoundingClientRect().width * dpr)) resize();
        const w = cssW;
        const h = cssH;
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        const depthMul = (Number(FORMA.params.pullDepth) || 100) / 100;
        const [ar, ag, ab] = hexToRgb(FORMA.params.accent || '#2563eb');

        if (idle.idle && !dragging) {
          timer += dt;
          if (saved && timer > 2.2) {
            timer = 0;
            setSaved(false);
          } else if (!saved && timer > 1.2) {
            timer = 0;
            setSaved(true);
          }
        }

        const hv = hoverSp.step(dt);
        if (!dragging) {
          dropSp.set(saved ? (1 - hv * 0.08) : (hv * 0.42));
        }
        const drop = dropSp.step(dt);
        const sway = swaySp.step(dt);
        if (rippleT > 0) {
          rippleT += dt * 1.35;
          if (rippleT > 1.3) rippleT = 0;
        }
        if (saved) sheenPhase = (sheenPhase + dt * 0.45) % 1.4;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.fillStyle = isDark ? '#050608' : '#ffffff';
        ctx.fillRect(0, 0, w, h);

        // Balanced editorial card
        const cardH = Math.min(h * 0.68, w * 0.56, 226);
        const cardW = cardH * 1.12;
        const cx = (w - cardW) * 0.5;
        const cy = (h - cardH) * 0.5 + 4;
        const rad = Math.min(20, cardW * 0.095);

        // Soft multi-tier elevation shadow
        ctx.save();
        ctx.shadowColor = isDark ? 'rgba(0,0,0,0.62)' : 'rgba(15,23,42,0.09)';
        ctx.shadowBlur = 32;
        ctx.shadowOffsetY = 14;
        ctx.fillStyle = isDark ? '#11151f' : '#ffffff';
        ctx.beginPath();
        ctx.roundRect(cx, cy, cardW, cardH, rad);
        ctx.fill();
        ctx.restore();

        ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.09)' : 'rgba(15,23,42,0.065)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(cx + 0.5, cy + 0.5, cardW - 1, cardH - 1, rad);
        ctx.stroke();

        // Card skeleton editorial lines
        const pad = cardW * 0.13;
        const textMaxW = cardW * 0.56;
        const dotAlpha = FORMA.clamp(drop, 0, 1);

        // Top kicker dot + short pill
        const kY = cy + pad + 4;
        ctx.beginPath();
        ctx.arc(cx + pad + 3.5, kY, 3.2, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.22 + dotAlpha * 0.78).toFixed(3) + ')';
        ctx.fill();

        ctx.fillStyle = isDark ? 'rgba(255,255,255,0.14)' : '#e2e8f0';
        ctx.beginPath();
        ctx.roundRect(cx + pad + 13, kY - 2.8, cardW * 0.19, 5.6, 3);
        ctx.fill();

        // Title bar
        const titleY = kY + cardH * 0.11;
        ctx.fillStyle = isDark ? 'rgba(255,255,255,0.24)' : '#cbd5e1';
        ctx.beginPath();
        ctx.roundRect(cx + pad, titleY, textMaxW * 0.96, 8.5, 4.5);
        ctx.fill();

        // Body skeleton lines
        const lineFracs = [1.0, 0.86, 0.94, 0.70];
        ctx.fillStyle = isDark ? 'rgba(255,255,255,0.09)' : '#edf1f7';
        for (let i = 0; i < lineFracs.length; i++) {
          const ly = titleY + cardH * 0.125 + i * (cardH * 0.095);
          ctx.beginPath();
          ctx.roundRect(cx + pad, ly, textMaxW * lineFracs[i], 5.6, 3);
          ctx.fill();
        }

        // Bottom metadata bar + faint circular mark
        const footY = cy + cardH - pad - 6;
        ctx.fillStyle = isDark ? 'rgba(255,255,255,0.07)' : '#f1f5f9';
        ctx.beginPath();
        ctx.roundRect(cx + pad, footY, cardW * 0.28, 5, 3);
        ctx.fill();

        // Target circular ring in lower right where ribbon emblem latches
        const ribW = cardW * 0.185;
        const ribX = cx + cardW - pad - ribW * 0.85;
        const ribCenterX = ribX + ribW * 0.5;
        const minLen = cardH * 0.20;
        const maxLen = cardH * 0.74 * FORMA.clamp(depthMul, 0.65, 1.08);
        const targetEyeY = cy + maxLen - ribW * 0.62;

        ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.10)' : 'rgba(15,23,42,0.08)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(ribCenterX, targetEyeY, ribW * 0.22, 0, Math.PI * 2);
        ctx.stroke();

        // Top folded clasp over card edge
        ctx.fillStyle = 'rgb(' + Math.round(ar * 0.55) + ',' + Math.round(ag * 0.55) + ',' + Math.round(ab * 0.65) + ')';
        ctx.beginPath();
        ctx.roundRect(ribX - 3, cy - 3.5, ribW + 6, 7, 3.5);
        ctx.fill();

        // Silk Bookmark Ribbon with swallowtail V-notch & subtle sway
        const curLen = minLen + (maxLen - minLen) * drop;
        const notchH = ribW * 0.34;
        const tipShift = sway * 16;

        // Confirmation ripple ring when latched
        if (rippleT > 0 && rippleT < 1.1) {
          const rr = ribW * (0.25 + rippleT * 1.1);
          const ra = (1 - rippleT / 1.1) * 0.48;
          ctx.strokeStyle = 'rgba(' + ar + ',' + ag + ',' + ab + ',' + ra.toFixed(3) + ')';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(ribCenterX + tipShift * 0.8, cy + curLen - ribW * 0.62, rr, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Ribbon path
        ctx.save();
        ctx.shadowColor = 'rgba(' + ar + ',' + ag + ',' + ab + ',0.32)';
        ctx.shadowBlur = 14;
        ctx.shadowOffsetY = 8;

        const rGrad = ctx.createLinearGradient(ribX, cy, ribX + ribW, cy + curLen);
        rGrad.addColorStop(0, 'rgb(' + Math.round(ar * 0.72) + ',' + Math.round(ag * 0.76) + ',' + Math.round(ab * 0.92) + ')');
        rGrad.addColorStop(0.45, 'rgb(' + ar + ',' + ag + ',' + ab + ')');
        rGrad.addColorStop(1, 'rgb(' + Math.min(255, ar + 26) + ',' + Math.min(255, ag + 34) + ',' + Math.min(255, ab + 20) + ')');

        ctx.beginPath();
        ctx.moveTo(ribX, cy);
        ctx.lineTo(ribX + ribW, cy);
        ctx.quadraticCurveTo(ribX + ribW + tipShift * 0.4, cy + curLen * 0.55, ribX + ribW + tipShift, cy + curLen);
        ctx.lineTo(ribCenterX + tipShift, cy + curLen - notchH);
        ctx.lineTo(ribX + tipShift, cy + curLen);
        ctx.quadraticCurveTo(ribX + tipShift * 0.4, cy + curLen * 0.55, ribX, cy);
        ctx.closePath();
        ctx.fillStyle = rGrad;
        ctx.fill();
        ctx.restore();

        // Clip inside ribbon for satin sheen & fine woven edge highlight
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(ribX, cy);
        ctx.lineTo(ribX + ribW, cy);
        ctx.quadraticCurveTo(ribX + ribW + tipShift * 0.4, cy + curLen * 0.55, ribX + ribW + tipShift, cy + curLen);
        ctx.lineTo(ribCenterX + tipShift, cy + curLen - notchH);
        ctx.lineTo(ribX + tipShift, cy + curLen);
        ctx.quadraticCurveTo(ribX + tipShift * 0.4, cy + curLen * 0.55, ribX, cy);
        ctx.closePath();
        ctx.clip();

        // Top under-clasp fold shadow
        const topSh = ctx.createLinearGradient(0, cy, 0, cy + 16);
        topSh.addColorStop(0, 'rgba(0,0,0,0.34)');
        topSh.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = topSh;
        ctx.fillRect(ribX - 10, cy, ribW + 20, 16);

        // Moving diagonal satin sheen
        const sy = cy - 30 + Math.min(1, sheenPhase) * (curLen + 60);
        const sOp = saved ? Math.sin(FORMA.clamp(sheenPhase, 0, 1) * Math.PI) * 0.42 : 0.16;
        const sheenG = ctx.createLinearGradient(ribX, sy - 24, ribX + ribW, sy + 24);
        sheenG.addColorStop(0, 'rgba(255,255,255,0)');
        sheenG.addColorStop(0.5, 'rgba(255,255,255,' + sOp.toFixed(3) + ')');
        sheenG.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = sheenG;
        ctx.fillRect(ribX - 12, cy, ribW + 24, curLen + 10);

        // Left vertical silk rim highlight
        ctx.fillStyle = 'rgba(255,255,255,0.22)';
        ctx.fillRect(ribX + 2, cy, 1.5, curLen);
        ctx.restore();

        // Crisp white circular eyelet emblem near bottom tip
        const eyeY = cy + curLen - ribW * 0.62;
        const eyeX = ribCenterX + tipShift * 0.85;
        ctx.strokeStyle = 'rgba(255,255,255,0.94)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(eyeX, eyeY, ribW * 0.16, 0, Math.PI * 2);
        ctx.stroke();
      });
    `,
  },

  // 181. Writing Word Goal Ring
  {
    slug: 'motion-word-count-goal',
    section: 'motion',
    group: 'typography',
    titleZh: '写作字数目标进度环',
    titleEn: 'Writing Word Goal Ring',
    summaryZh: '暗夜胶囊式沉浸写作字数计数器与冷蓝环形目标进度环联动，达成 100% 目标时迸发辉光脉冲。',
    summaryEn: 'Dark obsidian capsule pairing a live tabular word counter with a glowing cold-blue circular goal ring.',
    tags: ['暗黑质感', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'goalWords', labelZh: '目标字数', labelEn: 'Word Goal', type: 'range', defaultValue: 1500, min: 500, max: 3000, step: 100 },
      { key: 'typingPace', labelZh: '输入速率', labelEn: 'Typing Pace', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.2, step: 0.1, unit: 'x' },
      { key: 'accent', labelZh: '进度环色', labelEn: 'Ring Color', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="wg-scene" id="wgScene">
        <canvas class="wg-canvas" id="wgCanvas"></canvas>
      </div>
    `,
    css: `
      .wg-scene {
        position: relative;
        width: 100%;
        height: 100%;
        background: #050608;
        overflow: hidden;
        cursor: pointer;
      }
      [data-theme="light"] .wg-scene {
        background: #080b11;
      }
      .wg-canvas {
        display: block;
        width: 100%;
        height: 100%;
      }
    `,
    js: `
      const scene = document.getElementById('wgScene');
      const canvas = document.getElementById('wgCanvas');
      const ctx = canvas.getContext('2d');

      let cssW = 1, cssH = 1, dpr = 1;
      function resize() {
        const r = canvas.getBoundingClientRect();
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        cssW = Math.max(1, r.width);
        cssH = Math.max(1, r.height);
        canvas.width = Math.round(cssW * dpr);
        canvas.height = Math.round(cssH * dpr);
      }
      resize();
      window.addEventListener('resize', resize);

      function hexToRgb(hex) {
        const h = String(hex || '#38bdf8').replace('#', '');
        const n = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16) || 0x38bdf8;
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      const ringPop = new FORMA.Spring(1, { stiffness: 280, damping: 16 });
      const hoverSp = new FORMA.Spring(0, { stiffness: 180, damping: 20 });
      const fmt = (n) => Math.round(n).toLocaleString('en-US');

      let words = 960;
      let celebrated = false;
      let holdDone = 0;

      scene.addEventListener('pointerenter', () => hoverSp.set(1));
      scene.addEventListener('pointerleave', () => hoverSp.set(0));
      scene.addEventListener('click', () => {
        const goal = Number(FORMA.params.goalWords) || 1500;
        if (words >= goal) {
          words = Math.round(goal * 0.58);
          celebrated = false;
          holdDone = 0;
        } else {
          words = Math.min(goal, words + Math.round(goal * 0.16));
          ringPop.impulse(2.2);
        }
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        if (canvas.width !== Math.round(canvas.getBoundingClientRect().width * dpr)) resize();
        const w = cssW;
        const h = cssH;
        const goal = Number(FORMA.params.goalWords) || 1500;
        const pace = Number(FORMA.params.typingPace) || 1.0;
        const [ar, ag, ab] = hexToRgb(FORMA.params.accent || '#38bdf8');
        const hv = hoverSp.step(dt);

        if (words < goal) {
          const burst = 0.65 + 0.72 * Math.max(0, Math.sin(elapsed * 3.1));
          words = Math.min(goal, words + dt * (goal * 0.145) * pace * burst * (1 + hv * 0.45));
        } else {
          if (!celebrated) {
            celebrated = true;
            ringPop.impulse(3.2);
          }
          holdDone += dt;
          if (holdDone > 1.8) {
            words = Math.round(goal * 0.62);
            celebrated = false;
            holdDone = 0;
          }
        }

        const ratio = FORMA.clamp(words / goal, 0, 1);
        const rScale = ringPop.step(dt);

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        // Pure deep obsidian void
        ctx.fillStyle = '#050608';
        ctx.fillRect(0, 0, w, h);

        // Sleek capsule housing
        const pillW = Math.min(w * 0.74, 404);
        const pillH = Math.min(h * 0.36, pillW * 0.285, 112);
        const px = (w - pillW) * 0.5;
        const py = (h - pillH) * 0.5;
        const rad = pillH * 0.48;

        // Tight ambient cyan-blue glow behind the ring side
        const ringCx = px + pillW - pillH * 0.52;
        const ringCy = py + pillH * 0.5;
        const glowR = pillH * 0.92;
        const amb = ctx.createRadialGradient(ringCx, ringCy, pillH * 0.08, ringCx, ringCy, glowR);
        const gAlpha = (ratio >= 1 ? 0.28 + Math.sin(elapsed * 6) * 0.06 : 0.14 + ratio * 0.09) + hv * 0.07;
        amb.addColorStop(0, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + gAlpha.toFixed(3) + ')');
        amb.addColorStop(0.55, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (gAlpha * 0.25).toFixed(3) + ')');
        amb.addColorStop(1, 'rgba(' + ar + ',' + ag + ',' + ab + ',0)');
        ctx.fillStyle = amb;
        ctx.fillRect(0, 0, w, h);

        // Capsule body
        ctx.save();
        ctx.shadowColor = 'rgba(0,0,0,0.75)';
        ctx.shadowBlur = 34;
        ctx.shadowOffsetY = 14;
        const cardG = ctx.createLinearGradient(px, py, px, py + pillH);
        cardG.addColorStop(0, '#131825');
        cardG.addColorStop(1, '#090c13');
        ctx.fillStyle = cardG;
        ctx.beginPath();
        ctx.roundRect(px, py, pillW, pillH, rad);
        ctx.fill();
        ctx.restore();

        // Top specular edge & outer rim
        ctx.strokeStyle = 'rgba(255,255,255,' + (0.09 + hv * 0.06).toFixed(3) + ')';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(px + 0.5, py + 0.5, pillW - 1, pillH - 1, rad);
        ctx.stroke();

        // Left typography & progress bar
        const leftX = px + pillH * 0.36;
        const fam = '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", system-ui, sans-serif';
        const mono = '"SF Mono", ui-monospace, Menlo, monospace';

        // Status dot + DAILY GOAL
        const kY = py + pillH * 0.27;
        ctx.beginPath();
        ctx.arc(leftX + 3, kY, 3, 0, Math.PI * 2);
        ctx.fillStyle = 'rgb(' + ar + ',' + ag + ',' + ab + ')';
        ctx.shadowColor = 'rgba(' + ar + ',' + ag + ',' + ab + ',0.85)';
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowBlur = 0;

        ctx.font = '600 ' + Math.max(9, pillH * 0.095).toFixed(1) + 'px ' + mono;
        ctx.fillStyle = '#64748b';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('DAILY GOAL', leftX + 12, kY + 0.5);

        // Large word count + / goal words
        const countY = py + pillH * 0.53;
        const numSize = Math.max(20, pillH * 0.285);
        const curStr = fmt(words);
        ctx.font = '700 ' + numSize.toFixed(1) + 'px ' + fam;
        ctx.fillStyle = '#f8fafc';
        ctx.fillText(curStr, leftX, countY);
        const numW = ctx.measureText(curStr).width;

        ctx.font = '500 ' + Math.max(10.5, pillH * 0.125).toFixed(1) + 'px ' + fam;
        ctx.fillStyle = '#64748b';
        ctx.fillText(' / ' + fmt(goal) + ' words', leftX + numW + 2, countY + numSize * 0.10);

        // Slim horizontal bar
        const barY = py + pillH * 0.76;
        const barW = Math.max(80, ringCx - pillH * 0.48 - leftX);
        const barH = Math.max(3, pillH * 0.036);
        ctx.fillStyle = 'rgba(255,255,255,0.08)';
        ctx.beginPath();
        ctx.roundRect(leftX, barY, barW, barH, barH * 0.5);
        ctx.fill();

        const fillW = Math.max(barH, barW * ratio);
        const barG = ctx.createLinearGradient(leftX, 0, leftX + fillW, 0);
        barG.addColorStop(0, '#2563eb');
        barG.addColorStop(1, 'rgb(' + ar + ',' + ag + ',' + ab + ')');
        ctx.save();
        ctx.fillStyle = barG;
        ctx.shadowColor = 'rgba(' + ar + ',' + ag + ',' + ab + ',0.75)';
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.roundRect(leftX, barY, fillW, barH, barH * 0.5);
        ctx.fill();
        ctx.restore();

        // Right circular glowing progress ring
        const ringR = pillH * 0.34;
        const ringSW = Math.max(4, pillH * 0.052);
        ctx.save();
        ctx.translate(ringCx, ringCy);
        ctx.scale(rScale, rScale);

        // Track ring
        ctx.strokeStyle = 'rgba(255,255,255,0.09)';
        ctx.lineWidth = ringSW;
        ctx.beginPath();
        ctx.arc(0, 0, ringR, 0, Math.PI * 2);
        ctx.stroke();

        // Active glowing arc
        const startA = -Math.PI * 0.5;
        const endA = startA + Math.PI * 2 * ratio;
        ctx.save();
        ctx.lineCap = 'round';
        ctx.strokeStyle = 'rgb(' + ar + ',' + ag + ',' + ab + ')';
        ctx.lineWidth = ringSW;
        ctx.shadowColor = 'rgba(' + ar + ',' + ag + ',' + ab + ',0.9)';
        ctx.shadowBlur = 14;
        ctx.beginPath();
        ctx.arc(0, 0, ringR, startA, endA);
        ctx.stroke();

        // Luminous leading tip dot
        const tipX = Math.cos(endA) * ringR;
        const tipY = Math.sin(endA) * ringR;
        ctx.fillStyle = '#f0f9ff';
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(tipX, tipY, ringSW * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Centered percentage label
        ctx.font = '700 ' + Math.max(12, pillH * 0.145).toFixed(1) + 'px ' + mono;
        ctx.fillStyle = '#f1f5f9';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(Math.round(ratio * 100) + '%', 0, 0.5);

        ctx.restore();
      });
    `,
  },

  // 182. Reading Typeface Switcher
  {
    slug: 'motion-font-serif-switch',
    section: 'motion',
    group: 'typography',
    titleZh: '阅读字体风格切换钮',
    titleEn: 'Reading Typeface Switcher',
    summaryZh: '极简字体样张卡与分段胶囊滑块联动，令核心展示字「Clarity」平滑切换于 Sans、Serif 与 Mono 风格。',
    summaryEn: 'Refined editorial specimen card transitioning Clarity seamlessly across Sans, Serif, and Mono styles.',
    tags: ['微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'cycleSec', labelZh: '切换周期', labelEn: 'Cycle Period', type: 'range', defaultValue: 2.2, min: 1.0, max: 4.0, step: 0.2, unit: 's' },
      { key: 'stiffness', labelZh: '滑块刚度', labelEn: 'Thumb Spring', type: 'range', defaultValue: 320, min: 160, max: 480, step: 20 },
      { key: 'accent', labelZh: '高亮色', labelEn: 'Active Tint', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
      <div class="fs-scene" id="fsScene">
        <canvas class="fs-canvas" id="fsCanvas"></canvas>
      </div>
    `,
    css: `
      .fs-scene {
        position: relative;
        width: 100%;
        height: 100%;
        background: #f8f9fb;
        overflow: hidden;
        cursor: pointer;
      }
      [data-theme="dark"] .fs-scene {
        background: #050608;
      }
      .fs-canvas {
        display: block;
        width: 100%;
        height: 100%;
      }
    `,
    js: `
      const scene = document.getElementById('fsScene');
      const canvas = document.getElementById('fsCanvas');
      const ctx = canvas.getContext('2d');

      let cssW = 1, cssH = 1, dpr = 1;
      function resize() {
        const r = canvas.getBoundingClientRect();
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        cssW = Math.max(1, r.width);
        cssH = Math.max(1, r.height);
        canvas.width = Math.round(cssW * dpr);
        canvas.height = Math.round(cssH * dpr);
      }
      resize();
      window.addEventListener('resize', resize);

      function hexToRgb(hex) {
        const h = String(hex || '#2563eb').replace('#', '');
        const n = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16) || 0x2563eb;
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      const PRESETS = [
        {
          tab: 'Sans',
          label: 'Geometric Sans',
          family: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", system-ui, sans-serif',
          weight: '600',
          sizeMul: 1.00,
          slider: 0.34,
        },
        {
          tab: 'Serif',
          label: 'Editorial Serif',
          family: 'Georgia, "New York", "Times New Roman", serif',
          weight: '500',
          sizeMul: 1.08,
          slider: 0.62,
        },
        {
          tab: 'Mono',
          label: 'Monospace',
          family: '"SF Mono", ui-monospace, Menlo, monospace',
          weight: '500',
          sizeMul: 0.86,
          slider: 0.88,
        },
      ];

      const idle = FORMA.createIdleController(scene, 2400);
      const thumbSp = new FORMA.Spring(0, { stiffness: 320, damping: 24 });
      const morphSp = new FORMA.Spring(1, { stiffness: 280, damping: 20 });
      const sliderSp = new FORMA.Spring(0.34, { stiffness: 260, damping: 24 });
      const washSp = new FORMA.Spring(1, { stiffness: 220, damping: 22 });
      const hoverSp = new FORMA.Spring(0, { stiffness: 200, damping: 22 });

      let active = 0;
      let prevActive = 0;
      let hoverTab = -1;
      let timer = 0.75;

      function selectFont(idx) {
        const next = ((idx % 3) + 3) % 3;
        if (next === active) return;
        prevActive = active;
        active = next;
        thumbSp.set(active);
        sliderSp.set(PRESETS[active].slider);
        morphSp.snap(0);
        morphSp.set(1);
        washSp.impulse(2.0);
      }

      function getLayout(w, h) {
        const cardW = Math.min(w * 0.76, 404);
        const cardH = Math.min(h * 0.68, cardW * 0.56, 226);
        const cx = (w - cardW) * 0.5;
        const cy = (h - cardH) * 0.5;
        const segW = Math.min(cardW * 0.64, 236);
        const segH = Math.max(29, cardH * 0.165);
        const segX = (w - segW) * 0.5;
        const segY = cy + cardH * 0.10;
        return { cardW, cardH, cx, cy, segW, segH, segX, segY };
      }

      scene.addEventListener('pointerenter', () => {
        hoverSp.set(1);
        washSp.impulse(1.6);
      });
      scene.addEventListener('pointermove', (e) => {
        const r = scene.getBoundingClientRect();
        const px = e.clientX - r.left;
        const py = e.clientY - r.top;
        const L = getLayout(cssW, cssH);
        hoverSp.set(1);
        if (px >= L.segX && px <= L.segX + L.segW && py >= L.segY - 6 && py <= L.segY + L.segH + 6) {
          hoverTab = FORMA.clamp(Math.floor(((px - L.segX) / L.segW) * 3), 0, 2);
        } else {
          hoverTab = -1;
        }
      });
      scene.addEventListener('pointerleave', () => {
        hoverTab = -1;
        hoverSp.set(0);
      });
      scene.addEventListener('click', (e) => {
        idle.markInput();
        timer = 0;
        const r = scene.getBoundingClientRect();
        const px = e.clientX - r.left;
        const py = e.clientY - r.top;
        const L = getLayout(cssW, cssH);
        if (px >= L.segX && px <= L.segX + L.segW && py >= L.segY - 8 && py <= L.segY + L.segH + 8) {
          const idx = FORMA.clamp(Math.floor(((px - L.segX) / L.segW) * 3), 0, 2);
          selectFont(idx);
        } else {
          selectFont(active + 1);
        }
      });

      if (FORMA.onUpdate) {
        FORMA.onUpdate(({ params }) => {
          thumbSp.stiffness = Number(params.stiffness) || 320;
        });
      }

      FORMA.createLoop(({ dt }) => {
        if (canvas.width !== Math.round(canvas.getBoundingClientRect().width * dpr)) resize();
        const w = cssW;
        const h = cssH;
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        const period = Number(FORMA.params.cycleSec) || 2.2;
        const [ar, ag, ab] = hexToRgb(FORMA.params.accent || '#2563eb');

        if (idle.idle) {
          timer += dt;
          if (timer >= period) {
            timer = 0;
            selectFont(active + 1);
          }
        }

        const tPos = thumbSp.step(dt);
        const m = FORMA.clamp(morphSp.step(dt), 0, 1.15);
        const sl = FORMA.clamp(sliderSp.step(dt), 0.1, 0.95);
        const ws = washSp.step(dt);
        const hv = hoverSp.step(dt);

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        // Clean gallery stage
        ctx.fillStyle = isDark ? '#050608' : '#f8f9fb';
        ctx.fillRect(0, 0, w, h);

        const L = getLayout(w, h);
        const rad = Math.min(22, L.cardH * 0.105);

        // Specimen Card
        ctx.save();
        ctx.shadowColor = isDark ? 'rgba(0,0,0,0.62)' : 'rgba(15,23,42,' + (0.08 + hv * 0.03).toFixed(3) + ')';
        ctx.shadowBlur = 32 + hv * 6;
        ctx.shadowOffsetY = 14 - hv * 2;
        ctx.fillStyle = isDark ? '#121621' : '#ffffff';
        ctx.beginPath();
        ctx.roundRect(L.cx, L.cy - hv * 2, L.cardW, L.cardH, rad);
        ctx.fill();
        ctx.restore();

        ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.09)' : 'rgba(15,23,42,0.065)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(L.cx + 0.5, L.cy - hv * 2 + 0.5, L.cardW - 1, L.cardH - 1, rad);
        ctx.stroke();

        // Top Segmented Control
        const pad = 4;
        const tabW = (L.segW - pad * 2) / 3;
        ctx.fillStyle = isDark ? 'rgba(255,255,255,0.06)' : '#f1f5f9';
        ctx.beginPath();
        ctx.roundRect(L.segX, L.segY, L.segW, L.segH, L.segH * 0.5);
        ctx.fill();

        // Sliding white thumb
        const thumbX = L.segX + pad + tPos * tabW;
        ctx.save();
        ctx.shadowColor = isDark ? 'rgba(0,0,0,0.42)' : 'rgba(15,23,42,0.10)';
        ctx.shadowBlur = 8;
        ctx.shadowOffsetY = 2;
        ctx.fillStyle = isDark ? '#23293a' : '#ffffff';
        ctx.beginPath();
        ctx.roundRect(thumbX, L.segY + pad, tabW, L.segH - pad * 2, (L.segH - pad * 2) * 0.5);
        ctx.fill();
        ctx.restore();

        // Tiny royal-blue underline accent bar inside thumb
        const barW = Math.min(18, tabW * 0.28);
        ctx.fillStyle = 'rgb(' + ar + ',' + ag + ',' + ab + ')';
        ctx.beginPath();
        ctx.roundRect(thumbX + (tabW - barW) * 0.5, L.segY + L.segH - pad - 4, barW, 2, 1);
        ctx.fill();

        // Segment labels
        const uiFam = '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", system-ui, sans-serif';
        ctx.font = '600 ' + Math.max(11, L.segH * 0.36).toFixed(1) + 'px ' + uiFam;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        for (let i = 0; i < 3; i++) {
          const tx = L.segX + pad + (i + 0.5) * tabW;
          const isAct = i === active;
          const isHov = i === hoverTab;
          ctx.fillStyle = isAct
            ? (isDark ? '#f8fafc' : '#0f172a')
            : isHov
              ? (isDark ? '#cbd5e1' : '#334155')
              : '#64748b';
          ctx.fillText(PRESETS[i].tab, tx, L.segY + L.segH * 0.48);
        }

        // Center Specimen Area ("Clarity")
        const specCy = L.cy + L.cardH * 0.54;
        const specTop = specCy - L.cardH * 0.16;
        const specBot = specCy + L.cardH * 0.16;

        // Soft radial cyan-blue focus aura behind specimen
        const washR = L.cardW * 0.36 * FORMA.clamp(0.92 + ws * 0.08 + hv * 0.08, 0.85, 1.24);
        const washG = ctx.createRadialGradient(w * 0.5, specCy, 4, w * 0.5, specCy, washR);
        washG.addColorStop(0, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + ((isDark ? 0.22 : 0.18) + hv * 0.08).toFixed(3) + ')');
        washG.addColorStop(0.55, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (isDark ? 0.06 : 0.05) + ')');
        washG.addColorStop(1, 'rgba(' + ar + ',' + ag + ',' + ab + ',0)');
        ctx.fillStyle = washG;
        ctx.fillRect(L.cx + 12, specCy - L.cardH * 0.28, L.cardW - 24, L.cardH * 0.56);

        // Ascender & baseline horizontal typography metric guides
        for (const gy of [specTop, specBot]) {
          const gLine = ctx.createLinearGradient(L.cx + 22, 0, L.cx + L.cardW - 22, 0);
          const c = isDark ? 'rgba(255,255,255,0.09)' : 'rgba(15,23,42,0.065)';
          gLine.addColorStop(0, 'rgba(0,0,0,0)');
          gLine.addColorStop(0.15, c);
          gLine.addColorStop(0.85, c);
          gLine.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = gLine;
          ctx.fillRect(L.cx + 22, gy, L.cardW - 44, 1);
        }

        // Cross-fade + spring scale specimen word
        const baseFS = Math.min(L.cardH * 0.265, L.cardW * 0.145, 58);
        const drawSpecimen = (preset, alpha, scale, dy) => {
          if (alpha <= 0.01) return;
          ctx.save();
          ctx.translate(w * 0.5, specCy + dy);
          ctx.scale(scale, scale);
          ctx.globalAlpha = FORMA.clamp(alpha, 0, 1);
          ctx.font = preset.weight + ' ' + (baseFS * preset.sizeMul).toFixed(1) + 'px ' + preset.family;
          ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('Clarity', 0, 1);
          ctx.restore();
        };

        if (m < 0.99 && prevActive !== active) {
          drawSpecimen(PRESETS[prevActive], 1 - m, 1 + (1 - m) * 0.06, -m * 8);
        }
        drawSpecimen(PRESETS[active], Math.min(1, m * 1.15), 0.93 + m * 0.07, (1 - Math.min(1, m)) * 8);

        // Bottom Footer Divider & Label + Optical Slider
        const footLineY = L.cy + L.cardH * 0.80;
        const footCy = L.cy + L.cardH * 0.90;
        const padX = L.cardW * 0.08;
        ctx.fillStyle = isDark ? 'rgba(255,255,255,0.07)' : 'rgba(15,23,42,0.055)';
        ctx.fillRect(L.cx + padX, footLineY, L.cardW - padX * 2, 1);

        ctx.font = '500 ' + Math.max(10.5, L.cardH * 0.056).toFixed(1) + 'px ' + uiFam;
        ctx.fillStyle = '#64748b';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(PRESETS[active].label, L.cx + padX, footCy);

        // Mini optical slider on right
        const slW = Math.min(82, L.cardW * 0.22);
        const slH = 4;
        const slX = L.cx + L.cardW - padX - slW;
        ctx.fillStyle = isDark ? 'rgba(255,255,255,0.14)' : '#e2e8f0';
        ctx.beginPath();
        ctx.roundRect(slX, footCy - slH * 0.5, slW, slH, 2);
        ctx.fill();

        ctx.fillStyle = 'rgb(' + ar + ',' + ag + ',' + ab + ')';
        ctx.beginPath();
        ctx.roundRect(slX, footCy - slH * 0.5, slW * sl, slH, 2);
        ctx.fill();

        const knobX = slX + slW * sl;
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = 'rgb(' + ar + ',' + ag + ',' + ab + ')';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(knobX, footCy, 4.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });
    `,
  },

  // 183. Footnote Hover Peek Card
  {
    slug: 'motion-footnote-peek-card',
    section: 'motion',
    group: 'typography',
    titleZh: '脚注上标悬浮解读卡',
    titleEn: 'Footnote Hover Peek Card',
    summaryZh: '暗黑编辑正文内嵌高亮圆点上标脚注，悬浮或点击即从正文上方平滑弹出磨砂深空文献解读卡。',
    summaryEn: 'Dark editorial passage with a glowing superscript badge revealing a frosted deep-glass footnote card above.',
    tags: ['暗黑质感', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'stiffness', labelZh: '弹出刚度', labelEn: 'Pop Stiffness', type: 'range', defaultValue: 280, min: 150, max: 440, step: 20 },
      { key: 'cycleSec', labelZh: '演示节奏', labelEn: 'Demo Pace', type: 'range', defaultValue: 3.0, min: 1.5, max: 5.5, step: 0.2, unit: 's' },
      { key: 'accent', labelZh: '上标高亮色', labelEn: 'Badge Accent', type: 'color', defaultValue: '#3b82f6' },
    ],
    html: `
      <div class="fn-scene" id="fnWrap">
        <canvas class="fn-canvas" id="fnCanvas"></canvas>
      </div>
    `,
    css: `
      .fn-scene {
        position: relative;
        width: 100%;
        height: 100%;
        background: #040507;
        overflow: hidden;
        cursor: pointer;
      }
      [data-theme="light"] .fn-scene {
        background: #080b11;
      }
      .fn-canvas {
        display: block;
        width: 100%;
        height: 100%;
      }
    `,
    js: `
      const wrap = document.getElementById('fnWrap');
      const canvas = document.getElementById('fnCanvas');
      const ctx = canvas.getContext('2d');

      let cssW = 1, cssH = 1, dpr = 1;
      function resize() {
        const r = canvas.getBoundingClientRect();
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        cssW = Math.max(1, r.width);
        cssH = Math.max(1, r.height);
        canvas.width = Math.round(cssW * dpr);
        canvas.height = Math.round(cssH * dpr);
      }
      resize();
      window.addEventListener('resize', resize);

      function hexToRgb(hex) {
        const h = String(hex || '#3b82f6').replace('#', '');
        const n = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16) || 0x3b82f6;
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      const idle = FORMA.createIdleController(wrap, 2300);
      const openSp = new FORMA.Spring(0, { stiffness: 280, damping: 23 });
      let open = false;
      let timer = 0;
      let badgeHit = { x: 0, y: 0, r: 24 };

      function setOpen(v) {
        open = v;
        openSp.set(open ? 1 : 0);
      }

      wrap.addEventListener('pointermove', (e) => {
        const r = wrap.getBoundingClientRect();
        const px = e.clientX - r.left;
        const py = e.clientY - r.top;
        const d = Math.hypot(px - badgeHit.x, py - badgeHit.y);
        if (d < 46) {
          idle.markInput();
          setOpen(true);
        }
      });
      wrap.addEventListener('click', () => {
        idle.markInput();
        timer = 0;
        setOpen(!open);
      });

      if (FORMA.onUpdate) {
        FORMA.onUpdate(({ params }) => {
          openSp.stiffness = Number(params.stiffness) || 280;
        });
      }

      FORMA.createLoop(({ dt, elapsed }) => {
        if (canvas.width !== Math.round(canvas.getBoundingClientRect().width * dpr)) resize();
        const w = cssW;
        const h = cssH;
        const period = Number(FORMA.params.cycleSec) || 3.0;
        const [ar, ag, ab] = hexToRgb(FORMA.params.accent || '#3b82f6');

        if (idle.idle) {
          timer += dt;
          if (!open && timer >= 0.78) {
            timer = 0;
            setOpen(true);
          } else if (open && timer >= period) {
            timer = 0;
            setOpen(false);
          }
        }

        const t = FORMA.clamp(openSp.step(dt), 0, 1.1);

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.fillStyle = '#040507';
        ctx.fillRect(0, 0, w, h);

        const colW = Math.min(w * 0.74, 398);
        const colX = (w - colW) * 0.5;
        const fam = '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", system-ui, sans-serif';
        const mono = '"SF Mono", ui-monospace, Menlo, monospace';
        const bodyFS = Math.min(colW * 0.036, h * 0.048, 15.5);
        const lineH = bodyFS * 1.66;

        // Editorial paragraph anchored in lower-center of stage
        const paraY = h * 0.62;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'alphabetic';

        // Line 1: "Spring curves anchor " + highlight("transient reading layers") + [1]
        const s1a = 'Spring curves anchor ';
        const s1b = 'transient reading layers';
        ctx.font = '400 ' + bodyFS.toFixed(1) + 'px ' + fam;
        ctx.fillStyle = '#8b95a7';
        ctx.fillText(s1a, colX, paraY);
        const w1a = ctx.measureText(s1a).width;

        ctx.font = '500 ' + bodyFS.toFixed(1) + 'px ' + fam;
        ctx.fillStyle = '#f1f5f9';
        ctx.fillText(s1b, colX + w1a, paraY);
        const w1b = ctx.measureText(s1b).width;

        // Highlight underline under phrase
        if (t > 0.02) {
          ctx.fillStyle = 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.62 * Math.min(1, t)).toFixed(3) + ')';
          ctx.fillRect(colX + w1a, paraY + 3.5, w1b, 1.2);
        }

        // Superscript circular badge [1]
        const bR = Math.max(7.5, bodyFS * 0.56);
        const bx = colX + w1a + w1b + bR + 4;
        const by = paraY - bodyFS * 0.52;
        badgeHit = { x: bx, y: by, r: bR * 2.2 };

        const pulseG = 0.45 + 0.55 * (Math.sin(elapsed * 3.4) * 0.5 + 0.5);
        ctx.save();
        ctx.shadowColor = 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (open ? 0.92 : 0.55 * pulseG).toFixed(3) + ')';
        ctx.shadowBlur = open ? 16 : 8 * pulseG;
        ctx.fillStyle = open
          ? 'rgb(' + ar + ',' + ag + ',' + ab + ')'
          : 'rgba(' + ar + ',' + ag + ',' + ab + ',0.32)';
        ctx.beginPath();
        ctx.arc(bx, by, bR, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        ctx.font = '700 ' + (bR * 1.15).toFixed(1) + 'px ' + mono;
        ctx.fillStyle = open ? '#ffffff' : '#93c5fd';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('1', bx, by + 0.5);

        // Lines 2 & 3 of editorial paragraph
        ctx.textAlign = 'left';
        ctx.textBaseline = 'alphabetic';
        ctx.font = '400 ' + bodyFS.toFixed(1) + 'px ' + fam;
        ctx.fillStyle = '#8b95a7';
        ctx.fillText('to preserve spatial continuity across every view', colX, paraY + lineH);
        ctx.fillText('without displacing the underlying text flow.', colX, paraY + lineH * 2);

        // Floating Frosted Deep-Glass Footnote Popover Card above [1]
        if (t > 0.01) {
          const popW = colW;
          const popH = Math.min(h * 0.40, 126);
          const popX = colX;
          const floatY = Math.sin(elapsed * 2.2) * 1.5 * Math.min(1, t);
          const popY = by - bR - 14 - popH + (1 - Math.min(1, t)) * 14 + floatY;
          const sc = 0.92 + Math.min(1.04, t) * 0.08;
          const alpha = FORMA.clamp(t, 0, 1);

          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.translate(bx, popY + popH);
          ctx.scale(sc, sc);
          ctx.translate(-bx, -(popY + popH));

          // Soft cyan-blue outer glow behind card
          const pGlow = ctx.createRadialGradient(bx, popY + popH * 0.6, 8, bx, popY + popH * 0.5, popW * 0.65);
          pGlow.addColorStop(0, 'rgba(' + ar + ',' + ag + ',' + ab + ',0.22)');
          pGlow.addColorStop(1, 'rgba(' + ar + ',' + ag + ',' + ab + ',0)');
          ctx.fillStyle = pGlow;
          ctx.fillRect(popX - 40, popY - 30, popW + 80, popH + 60);

          // Card fill + downward pointer beak
          const rad = 14;
          const beakX = FORMA.clamp(bx, popX + 24, popX + popW - 24);
          ctx.save();
          ctx.shadowColor = 'rgba(0,0,0,0.70)';
          ctx.shadowBlur = 30;
          ctx.shadowOffsetY = 14;
          const pg = ctx.createLinearGradient(popX, popY, popX, popY + popH);
          pg.addColorStop(0, 'rgba(20, 29, 46, 0.96)');
          pg.addColorStop(1, 'rgba(10, 15, 25, 0.98)');
          ctx.fillStyle = pg;
          ctx.beginPath();
          ctx.roundRect(popX, popY, popW, popH, rad);
          ctx.fill();
          ctx.restore();

          // Pointer beak
          ctx.fillStyle = 'rgba(11, 16, 26, 0.98)';
          ctx.beginPath();
          ctx.moveTo(beakX - 7, popY + popH - 0.5);
          ctx.lineTo(beakX, popY + popH + 7);
          ctx.lineTo(beakX + 7, popY + popH - 0.5);
          ctx.closePath();
          ctx.fill();

          // Glowing card rim border
          ctx.strokeStyle = 'rgba(' + ar + ',' + ag + ',' + ab + ',0.32)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.roundRect(popX + 0.5, popY + 0.5, popW - 1, popH - 1, rad);
          ctx.stroke();

          // Header row
          const padX = 16;
          const headY = popY + popH * 0.20;
          ctx.fillStyle = 'rgb(' + ar + ',' + ag + ',' + ab + ')';
          ctx.beginPath();
          ctx.arc(popX + padX + 7, headY, 7, 0, Math.PI * 2);
          ctx.fill();

          ctx.font = '700 9px ' + mono;
          ctx.fillStyle = '#ffffff';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('1', popX + padX + 7, headY + 0.5);

          ctx.font = '700 9.5px ' + mono;
          ctx.fillStyle = '#93c5fd';
          ctx.textAlign = 'left';
          ctx.fillText('FOOTNOTE · REF 01', popX + padX + 21, headY + 0.5);

          ctx.fillStyle = '#64748b';
          ctx.textAlign = 'right';
          ctx.fillText('§ 4.2', popX + popW - padX, headY + 0.5);

          // Body copy inside popover
          const pFS = Math.min(12.8, popW * 0.031);
          ctx.font = '400 ' + pFS.toFixed(1) + 'px ' + fam;
          ctx.fillStyle = '#e2e8f0';
          ctx.textAlign = 'left';
          ctx.fillText('Critically damped overlays anchor to the source', popX + padX, popY + popH * 0.46);
          ctx.fillText('glyph without shifting reading flow.', popX + padX, popY + popH * 0.62);

          // Divider & metadata footer
          const divY = popY + popH * 0.76;
          ctx.fillStyle = 'rgba(255,255,255,0.07)';
          ctx.fillRect(popX + padX, divY, popW - padX * 2, 1);

          const footY = popY + popH * 0.88;
          ctx.fillStyle = 'rgb(' + ar + ',' + ag + ',' + ab + ')';
          ctx.beginPath();
          ctx.arc(popX + padX + 2.5, footY, 2.2, 0, Math.PI * 2);
          ctx.fill();

          ctx.font = '500 10px ' + fam;
          ctx.fillStyle = '#64748b';
          ctx.fillText('Interactive Typography Spec · 2026', popX + padX + 10, footY + 0.5);

          ctx.fillStyle = 'rgb(' + ar + ',' + ag + ',' + ab + ')';
          ctx.textAlign = 'right';
          ctx.fillText('↗', popX + popW - padX, footY + 0.5);

          ctx.restore();
        }
      });
    `,
  },

  // 184. Newsletter Subscribe Pill
  {
    slug: 'motion-newsletter-sub-bar',
    section: 'motion',
    group: 'typography',
    titleZh: '订阅通讯一键确认胶囊',
    titleEn: 'Newsletter Subscribe Pill',
    summaryZh: '极简悬浮邮箱订阅胶囊，点击 Join 后丝滑收缩并注入钴蓝光泽变形为「Subscribed ✓」确认状态。',
    summaryEn: 'Floating email capsule smoothly contracting into a glossy cobalt Subscribed checkmark pill with ripple.',
    tags: ['微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'cycleSec', labelZh: '演示周期', labelEn: 'Cycle Period', type: 'range', defaultValue: 3.0, min: 1.6, max: 5.5, step: 0.2, unit: 's' },
      { key: 'stiffness', labelZh: '变形刚度', labelEn: 'Morph Spring', type: 'range', defaultValue: 280, min: 150, max: 440, step: 20 },
      { key: 'accent', labelZh: '确认蓝', labelEn: 'Confirm Color', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
      <div class="nl-scene" id="nlWrap">
        <canvas class="nl-canvas" id="nlCanvas"></canvas>
      </div>
    `,
    css: `
      .nl-scene {
        position: relative;
        width: 100%;
        height: 100%;
        background: #ffffff;
        overflow: hidden;
        cursor: pointer;
      }
      [data-theme="dark"] .nl-scene {
        background: #050608;
      }
      .nl-canvas {
        display: block;
        width: 100%;
        height: 100%;
      }
    `,
    js: `
      const wrap = document.getElementById('nlWrap');
      const canvas = document.getElementById('nlCanvas');
      const ctx = canvas.getContext('2d');

      let cssW = 1, cssH = 1, dpr = 1;
      function resize() {
        const r = canvas.getBoundingClientRect();
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        cssW = Math.max(1, r.width);
        cssH = Math.max(1, r.height);
        canvas.width = Math.round(cssW * dpr);
        canvas.height = Math.round(cssH * dpr);
      }
      resize();
      window.addEventListener('resize', resize);

      function hexToRgb(hex) {
        const h = String(hex || '#2563eb').replace('#', '');
        const n = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16) || 0x2563eb;
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      const EMAIL = 'you@studio.com';
      const idle = FORMA.createIdleController(wrap, 2200);
      const morphSp = new FORMA.Spring(0, { stiffness: 280, damping: 23 });
      const scaleSp = new FORMA.Spring(1, { stiffness: 360, damping: 18 });
      const focusSp = new FORMA.Spring(0.55, { stiffness: 200, damping: 22 });

      let sub = false;
      let timer = 0;
      let typed = 4;
      let rippleT = 1;
      let sheenT = 1;

      function setSub(v) {
        sub = v;
        morphSp.set(sub ? 1 : 0);
        scaleSp.impulse(sub ? 1.5 : -0.9);
        if (sub) {
          rippleT = 0;
          sheenT = 0;
        } else {
          typed = 3;
        }
      }

      wrap.addEventListener('pointerenter', () => focusSp.set(1));
      wrap.addEventListener('pointerleave', () => focusSp.set(0.45));
      wrap.addEventListener('click', () => {
        idle.markInput();
        timer = 0;
        setSub(!sub);
      });

      if (FORMA.onUpdate) {
        FORMA.onUpdate(({ params }) => {
          morphSp.stiffness = Number(params.stiffness) || 280;
        });
      }

      FORMA.createLoop(({ dt, elapsed }) => {
        if (canvas.width !== Math.round(canvas.getBoundingClientRect().width * dpr)) resize();
        const w = cssW;
        const h = cssH;
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        const period = Number(FORMA.params.cycleSec) || 3.0;
        const [ar, ag, ab] = hexToRgb(FORMA.params.accent || '#2563eb');

        if (!sub && typed < EMAIL.length) {
          typed = Math.min(EMAIL.length, typed + dt * 16);
        }

        if (idle.idle) {
          timer += dt;
          if (!sub && timer >= 1.55) {
            timer = 0;
            setSub(true);
          } else if (sub && timer >= period * 0.72) {
            timer = 0;
            setSub(false);
          }
        }

        const m = FORMA.clamp(morphSp.step(dt), 0, 1.08);
        const mClamped = FORMA.clamp(m, 0, 1);
        const sc = scaleSp.step(dt);
        const foc = focusSp.step(dt);
        if (rippleT < 1) rippleT = Math.min(1, rippleT + dt * 1.45);
        if (sheenT < 1) sheenT = Math.min(1, sheenT + dt * 1.15);

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.fillStyle = isDark ? '#050608' : '#ffffff';
        ctx.fillRect(0, 0, w, h);

        const maxW = Math.min(w * 0.84, 426);
        const minW = maxW * 0.62;
        const pillW = maxW + (minW - maxW) * mClamped;
        const pillH = Math.min(h * 0.27, maxW * 0.175, 68);
        const rad = pillH * 0.5;
        const cx = w * 0.5;
        const cy = h * 0.5;

        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(sc, sc);

        // Soft focus/confirm outer halo
        const haloW = pillW + 12;
        const haloH = pillH + 12;
        ctx.fillStyle = 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.07 + foc * 0.05 + mClamped * 0.07).toFixed(3) + ')';
        ctx.beginPath();
        ctx.roundRect(-haloW * 0.5, -haloH * 0.5, haloW, haloH, haloH * 0.5);
        ctx.fill();

        // Confirmation ripple ring
        if (rippleT < 1) {
          const rw = minW + rippleT * 52;
          const rh = pillH + rippleT * 30;
          ctx.strokeStyle = 'rgba(' + ar + ',' + ag + ',' + ab + ',' + ((1 - rippleT) * 0.58).toFixed(3) + ')';
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.roundRect(-rw * 0.5, -rh * 0.5, rw, rh, rh * 0.5);
          ctx.stroke();
        }

        // Pill body (blends cleanly from crisp white to glossy cobalt)
        ctx.save();
        ctx.shadowColor = mClamped > 0.5
          ? 'rgba(' + ar + ',' + ag + ',' + ab + ',0.38)'
          : (isDark ? 'rgba(0,0,0,0.58)' : 'rgba(15,23,42,0.09)');
        ctx.shadowBlur = 28;
        ctx.shadowOffsetY = 10;

        // Base white/dark body
        ctx.fillStyle = isDark ? '#121622' : '#ffffff';
        ctx.beginPath();
        ctx.roundRect(-pillW * 0.5, -pillH * 0.5, pillW, pillH, rad);
        ctx.fill();
        ctx.restore();

        // Cobalt fill overlay fading in on morph
        if (mClamped > 0.01) {
          ctx.save();
          ctx.globalAlpha = mClamped;
          const cg = ctx.createLinearGradient(0, -pillH * 0.5, 0, pillH * 0.5);
          cg.addColorStop(0, 'rgb(' + Math.min(255, ar + 28) + ',' + Math.min(255, ag + 38) + ',' + Math.min(255, ab + 16) + ')');
          cg.addColorStop(1, 'rgb(' + ar + ',' + ag + ',' + ab + ')');
          ctx.fillStyle = cg;
          ctx.beginPath();
          ctx.roundRect(-pillW * 0.5, -pillH * 0.5, pillW, pillH, rad);
          ctx.fill();
          ctx.restore();
        }

        // Pill focus rim border
        ctx.strokeStyle = mClamped > 0.5
          ? 'rgba(255,255,255,0.28)'
          : 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.20 + foc * 0.24).toFixed(3) + ')';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.roundRect(-pillW * 0.5 + 0.6, -pillH * 0.5 + 0.6, pillW - 1.2, pillH - 1.2, rad);
        ctx.stroke();

        // Clip interior contents
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(-pillW * 0.5, -pillH * 0.5, pillW, pillH, rad);
        ctx.clip();

        const fam = '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", system-ui, sans-serif';

        // Form layer (envelope + email + blinking caret + Join button)
        const formAlpha = FORMA.clamp(1 - mClamped * 1.9, 0, 1);
        if (formAlpha > 0.01) {
          ctx.save();
          ctx.globalAlpha = formAlpha;
          const fy = -mClamped * 12;

          // Mail icon
          const icoX = -pillW * 0.5 + pillH * 0.42;
          const icoW = pillH * 0.30;
          const icoH = icoW * 0.72;
          ctx.strokeStyle = 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.55 + foc * 0.35).toFixed(3) + ')';
          ctx.lineWidth = 1.6;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.beginPath();
          ctx.roundRect(icoX - icoW * 0.5, fy - icoH * 0.5, icoW, icoH, 3);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(icoX - icoW * 0.42, fy - icoH * 0.32);
          ctx.lineTo(icoX, fy + icoH * 0.08);
          ctx.lineTo(icoX + icoW * 0.42, fy - icoH * 0.32);
          ctx.stroke();

          // Typed email + live blinking caret
          const textX = icoX + icoW * 0.5 + pillH * 0.20;
          const fs = Math.max(12.5, pillH * 0.265);
          ctx.font = '500 ' + fs.toFixed(1) + 'px ' + fam;
          ctx.fillStyle = isDark ? '#e2e8f0' : '#334155';
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          const visStr = EMAIL.slice(0, Math.round(typed));
          ctx.fillText(visStr, textX, fy + 0.5);

          const caretX = textX + ctx.measureText(visStr).width + 2.5;
          const blink = 0.5 + 0.5 * Math.sin(elapsed * 6.2);
          ctx.fillStyle = 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.25 + blink * 0.75).toFixed(3) + ')';
          ctx.fillRect(caretX, fy - fs * 0.58, 1.8, fs * 1.16);

          // Chunky Join pill button on right
          const btnPad = pillH * 0.12;
          const btnH = pillH - btnPad * 2;
          const btnW = Math.max(btnH * 1.65, pillW * 0.25);
          const btnX = pillW * 0.5 - btnPad - btnW;
          const btnG = ctx.createLinearGradient(0, fy - btnH * 0.5, 0, fy + btnH * 0.5);
          btnG.addColorStop(0, 'rgb(' + Math.min(255, ar + 26) + ',' + Math.min(255, ag + 34) + ',' + Math.min(255, ab + 16) + ')');
          btnG.addColorStop(1, 'rgb(' + ar + ',' + ag + ',' + ab + ')');
          ctx.fillStyle = btnG;
          ctx.beginPath();
          ctx.roundRect(btnX, fy - btnH * 0.5, btnW, btnH, btnH * 0.5);
          ctx.fill();

          ctx.font = '600 ' + Math.max(12, pillH * 0.255).toFixed(1) + 'px ' + fam;
          ctx.fillStyle = '#ffffff';
          ctx.textAlign = 'center';
          ctx.fillText('Join', btnX + btnW * 0.5, fy + 0.5);
          ctx.restore();
        }

        // Subscribed confirmation layer
        const doneAlpha = FORMA.clamp((mClamped - 0.35) / 0.65, 0, 1);
        if (doneAlpha > 0.01) {
          ctx.save();
          ctx.globalAlpha = doneAlpha;
          const dy = (1 - doneAlpha) * 12;
          const fs = Math.max(13.5, pillH * 0.275);
          ctx.font = '600 ' + fs.toFixed(1) + 'px ' + fam;
          ctx.fillStyle = '#ffffff';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          const lblW = ctx.measureText('Subscribed').width;
          const chkR = pillH * 0.19;
          const gap = 9;
          const groupW = lblW + gap + chkR * 2;
          const startX = -groupW * 0.5;
          ctx.textAlign = 'left';
          ctx.fillText('Subscribed', startX, dy + 0.5);

          // Checkmark circle
          const cCx = startX + lblW + gap + chkR;
          ctx.fillStyle = 'rgba(255,255,255,0.22)';
          ctx.beginPath();
          ctx.arc(cCx, dy, chkR, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 2.1;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.beginPath();
          ctx.moveTo(cCx - chkR * 0.42, dy + chkR * 0.04);
          ctx.lineTo(cCx - chkR * 0.10, dy + chkR * 0.36);
          ctx.lineTo(cCx + chkR * 0.44, dy - chkR * 0.32);
          ctx.stroke();

          // Diagonal glass sheen sweep
          if (sheenT < 1) {
            const sx = -pillW * 0.7 + sheenT * (pillW * 1.4);
            const sg = ctx.createLinearGradient(sx - 35, -pillH, sx + 35, pillH);
            sg.addColorStop(0, 'rgba(255,255,255,0)');
            sg.addColorStop(0.5, 'rgba(255,255,255,0.34)');
            sg.addColorStop(1, 'rgba(255,255,255,0)');
            ctx.fillStyle = sg;
            ctx.fillRect(-pillW * 0.5, -pillH * 0.5, pillW, pillH);
          }
          ctx.restore();
        }

        ctx.restore();
        ctx.restore();
      });
    `,
  },

  // 185. Applause Particle Button
  {
    slug: 'motion-clap-applause-btn',
    section: 'motion',
    group: 'typography',
    titleZh: '连续鼓掌蓄力粒子赞钮',
    titleEn: 'Applause Particle Button',
    summaryZh: '深空轨道式圆形蓄力鼓掌赞钮，连击迸发 360° 几何星芒粒子、同心波纹与顶部累加「+N」浮标气泡。',
    summaryEn: 'Dark orbital clap button emitting 360-degree geometric sparks, concentric rings, charge arc, and +N badge.',
    tags: ['暗黑质感', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'sparkCount', labelZh: '单次粒子', labelEn: 'Spark Count', type: 'range', defaultValue: 14, min: 6, max: 22, step: 2 },
      { key: 'burstR', labelZh: '扩散半径', labelEn: 'Burst Radius', type: 'range', defaultValue: 108, min: 60, max: 150, step: 4, unit: 'px' },
      { key: 'accent', labelZh: '粒子色', labelEn: 'Spark Color', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="cl-scene" id="clStage">
        <canvas class="cl-canvas" id="clCanvas"></canvas>
      </div>
    `,
    css: `
      .cl-scene {
        position: relative;
        width: 100%;
        height: 100%;
        background: #050608;
        overflow: hidden;
        cursor: pointer;
      }
      [data-theme="light"] .cl-scene {
        background: #070a10;
      }
      .cl-canvas {
        display: block;
        width: 100%;
        height: 100%;
      }
    `,
    js: `
      const stageEl = document.getElementById('clStage');
      const canvas = document.getElementById('clCanvas');
      const ctx = canvas.getContext('2d');

      let cssW = 1, cssH = 1, dpr = 1;
      function resize() {
        const r = canvas.getBoundingClientRect();
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        cssW = Math.max(1, r.width);
        cssH = Math.max(1, r.height);
        canvas.width = Math.round(cssW * dpr);
        canvas.height = Math.round(cssH * dpr);
      }
      resize();
      window.addEventListener('resize', resize);

      function hexToRgb(hex) {
        const h = String(hex || '#38bdf8').replace('#', '');
        const n = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16) || 0x38bdf8;
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      const idle = FORMA.createIdleController(stageEl, 2000);
      const scaleSp = new FORMA.Spring(1, { stiffness: 390, damping: 15 });
      const bubY = new FORMA.Spring(0, { stiffness: 250, damping: 18 });
      const chargeSp = new FORMA.Spring(0.55, { stiffness: 180, damping: 20 });
      const glowSp = new FORMA.Spring(0.4, { stiffness: 180, damping: 18 });

      let combo = 9;
      let bubLife = 0.85;
      let autoT = 0.1;
      const sparks = [];
      const rings = [];

      function clap() {
        combo = combo >= 20 ? 1 : combo + 1;
        bubLife = 1.0;
        bubY.snap(12);
        bubY.set(-8);
        scaleSp.impulse(-2.8);
        chargeSp.set(FORMA.clamp(combo / 16, 0.14, 1));
        glowSp.impulse(2.6);

        const arenaR = Math.min(cssW, cssH) * 0.43;
        const btnR = arenaR * 0.30;
        rings.push({ r: btnR * 1.1, maxR: arenaR * 1.12, life: 1.0 });

        const n = Math.round(Number(FORMA.params.sparkCount) || 14);
        const radScale = (Number(FORMA.params.burstR) || 108) / 108;
        for (let i = 0; i < n; i++) {
          const ang = (i / n) * Math.PI * 2 + (Math.random() - 0.5) * 0.24;
          const spd = arenaR * (1.25 + Math.random() * 0.95) * radScale;
          sparks.push({
            dx: Math.cos(ang) * (btnR * 1.15),
            dy: Math.sin(ang) * (btnR * 1.15),
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd,
            ang,
            shape: i % 3,
            life: 1.0,
            size: Math.max(4.5, arenaR * 0.052) * (0.75 + Math.random() * 0.55),
            tint: i % 3 === 0 ? '#ffffff' : (i % 3 === 1 ? '#60a5fa' : null),
          });
        }
      }

      // Seed initial burst so first frame looks alive and celebratory
      clap();

      stageEl.addEventListener('pointerenter', () => {
        glowSp.set(0.85);
        clap();
      });
      stageEl.addEventListener('pointerleave', () => glowSp.set(0.35));
      stageEl.addEventListener('click', () => {
        idle.markInput();
        clap();
      });

      FORMA.createLoop(({ dt }) => {
        if (canvas.width !== Math.round(canvas.getBoundingClientRect().width * dpr)) resize();
        const w = cssW;
        const h = cssH;
        const cx = w * 0.5;
        const cy = h * 0.52;
        const arenaR = Math.min(w, h) * 0.43;
        const btnR = arenaR * 0.30;
        const arcR = arenaR * 0.58;
        const outerR = arenaR * 0.84;
        const accentHex = String(FORMA.params.accent || '#38bdf8');
        const [ar, ag, ab] = hexToRgb(accentHex);

        if (idle.idle) {
          autoT += dt;
          if (autoT >= 0.62) {
            autoT = 0;
            clap();
          }
        }

        const ch = FORMA.clamp(chargeSp.step(dt), 0, 1);
        const btnSc = scaleSp.step(dt);
        const gv = Math.max(0.2, glowSp.step(dt));
        if (bubLife > 0) bubLife = Math.max(0, bubLife - dt * 0.55);
        const byOff = bubY.step(dt);

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        // Pure deep void stage
        ctx.fillStyle = '#050608';
        ctx.fillRect(0, 0, w, h);

        // Tight ambient radial cyan bloom
        const amb = ctx.createRadialGradient(cx, cy, btnR * 0.2, cx, cy, arenaR * 0.92);
        amb.addColorStop(0, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + Math.min(0.22, 0.11 * gv).toFixed(3) + ')');
        amb.addColorStop(0.5, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + Math.min(0.06, 0.03 * gv).toFixed(3) + ')');
        amb.addColorStop(1, 'rgba(' + ar + ',' + ag + ',' + ab + ',0)');
        ctx.fillStyle = amb;
        ctx.fillRect(0, 0, w, h);

        // Outer concentric orbital guide rings + radial tick dashes
        ctx.strokeStyle = 'rgba(148,163,184,0.11)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
        ctx.stroke();

        const ticks = 32;
        for (let i = 0; i < ticks; i++) {
          const ang = (i / ticks) * Math.PI * 2;
          const r1 = outerR - 3;
          const r2 = outerR + (i % 4 === 0 ? 6 : 3);
          ctx.strokeStyle = 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (i % 4 === 0 ? 0.28 : 0.12) + ')';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
          ctx.lineTo(cx + Math.cos(ang) * r2, cy + Math.sin(ang) * r2);
          ctx.stroke();
        }

        // Charge track ring + glowing cyan arc
        ctx.strokeStyle = 'rgba(148,163,184,0.16)';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(cx, cy, arcR, 0, Math.PI * 2);
        ctx.stroke();

        ctx.save();
        ctx.strokeStyle = accentHex;
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';
        ctx.shadowColor = accentHex;
        ctx.shadowBlur = 14;
        ctx.beginPath();
        ctx.arc(cx, cy, arcR, -Math.PI * 0.5, -Math.PI * 0.5 + Math.PI * 2 * ch);
        ctx.stroke();
        ctx.restore();

        // Expanding sonar shockwave rings
        for (let i = rings.length - 1; i >= 0; i--) {
          const rg = rings[i];
          rg.life -= dt * 1.15;
          if (rg.life <= 0) { rings.splice(i, 1); continue; }
          const r = rg.r + (1 - rg.life) * (rg.maxR - rg.r);
          ctx.strokeStyle = 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (rg.life * 0.62).toFixed(3) + ')';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.stroke();
        }

        // 360-degree geometric sparks & shards
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        for (let i = sparks.length - 1; i >= 0; i--) {
          const p = sparks[i];
          p.life -= dt * 1.18;
          if (p.life <= 0) { sparks.splice(i, 1); continue; }
          p.dx += p.vx * dt;
          p.dy += p.vy * dt;
          p.vx *= Math.exp(-dt * 3.8);
          p.vy *= Math.exp(-dt * 3.8);

          const x = cx + p.dx;
          const y = cy + p.dy;
          const s = p.size * (0.4 + p.life * 0.72);
          ctx.globalAlpha = FORMA.clamp(p.life * 1.2, 0, 1);
          ctx.fillStyle = p.tint || accentHex;

          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(p.ang);
          if (p.shape === 0) {
            ctx.beginPath();
            ctx.moveTo(s * 1.25, 0);
            ctx.lineTo(-s * 0.8, -s * 0.64);
            ctx.lineTo(-s * 0.8, s * 0.64);
            ctx.closePath();
            ctx.fill();
          } else if (p.shape === 1) {
            ctx.beginPath();
            ctx.moveTo(s * 1.1, 0);
            ctx.lineTo(0, -s * 0.48);
            ctx.lineTo(-s * 1.1, 0);
            ctx.lineTo(0, s * 0.48);
            ctx.closePath();
            ctx.fill();
          } else {
            ctx.beginPath();
            ctx.arc(0, 0, s * 0.42, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }
        ctx.restore();

        // Center Obsidian Glass Clap Disc
        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(btnSc, btnSc);

        ctx.save();
        ctx.shadowColor = 'rgba(' + ar + ',' + ag + ',' + ab + ',0.38)';
        ctx.shadowBlur = 28;
        const discG = ctx.createRadialGradient(0, -btnR * 0.2, 2, 0, 0, btnR);
        discG.addColorStop(0, 'rgba(' + ar + ',' + ag + ',' + ab + ',0.34)');
        discG.addColorStop(0.65, '#0e1728');
        discG.addColorStop(1, '#080c15');
        ctx.fillStyle = discG;
        ctx.beginPath();
        ctx.arc(0, 0, btnR, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        ctx.strokeStyle = 'rgba(' + ar + ',' + ag + ',' + ab + ',0.48)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(0, 0, btnR - 0.7, 0, Math.PI * 2);
        ctx.stroke();

        // Crisp Clapping Hands Vector Icon + 3 radiating motion lines
        const isc = btnR / 26;
        ctx.save();
        ctx.scale(isc, isc);
        // Radiating clap rays above
        ctx.strokeStyle = '#93c5fd';
        ctx.lineWidth = 1.7;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-5.5, -11.5); ctx.lineTo(-8, -16);
        ctx.moveTo(0, -13); ctx.lineTo(0, -18);
        ctx.moveTo(5.5, -11.5); ctx.lineTo(8, -16);
        ctx.stroke();

        // Back clapping hand outline
        ctx.strokeStyle = 'rgba(147,197,253,0.75)';
        ctx.lineWidth = 1.4;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(-4, -5);
        ctx.lineTo(1.5, -10.5);
        ctx.quadraticCurveTo(3.2, -11.8, 4.4, -10.2);
        ctx.lineTo(8.5, -4.2);
        ctx.quadraticCurveTo(10.5, -1, 8.2, 3.2);
        ctx.stroke();

        // Front hand palm & distinct fingers
        ctx.fillStyle = '#e0f2fe';
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(-7.8, 1.5);
        ctx.lineTo(-3.2, -8.2);
        ctx.quadraticCurveTo(-2, -10.2, -0.5, -8.8);
        ctx.lineTo(1.2, -6.5);
        ctx.lineTo(3.8, -8.6);
        ctx.quadraticCurveTo(5.4, -9.6, 6.2, -7.8);
        ctx.lineTo(7.4, -2.2);
        ctx.quadraticCurveTo(8.2, 3.2, 4.8, 7.6);
        ctx.quadraticCurveTo(0.8, 11.4, -4.6, 9.2);
        ctx.quadraticCurveTo(-9.2, 6.8, -7.8, 1.5);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Thumb & finger detail creases
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(-2.5, -3.5); ctx.lineTo(1.5, 2.5);
        ctx.moveTo(0.8, -5.2); ctx.lineTo(4.0, 0.2);
        ctx.stroke();
        ctx.restore();
        ctx.restore();

        // Floating +N Counter Pill Bubble above button
        if (bubLife > 0.02) {
          const bAlpha = Math.min(1, bubLife * 1.9);
          const bSc = 0.88 + bubLife * 0.14;
          const bW = Math.max(46, btnR * 1.35);
          const bH = Math.max(22, btnR * 0.62);
          const bx = cx;
          const by = cy - arcR - bH * 0.55 + byOff;
          const mono = '"SF Mono", ui-monospace, Menlo, monospace';

          ctx.save();
          ctx.globalAlpha = bAlpha;
          ctx.translate(bx, by);
          ctx.scale(bSc, bSc);

          ctx.shadowColor = 'rgba(' + ar + ',' + ag + ',' + ab + ',0.38)';
          ctx.shadowBlur = 16;
          ctx.fillStyle = 'rgba(13, 21, 36, 0.96)';
          ctx.beginPath();
          ctx.roundRect(-bW * 0.5, -bH * 0.5, bW, bH, bH * 0.5);
          ctx.fill();

          ctx.strokeStyle = 'rgba(' + ar + ',' + ag + ',' + ab + ',0.52)';
          ctx.lineWidth = 1.1;
          ctx.stroke();
          ctx.shadowBlur = 0;

          // Cyan dot + +N text
          ctx.fillStyle = accentHex;
          ctx.beginPath();
          ctx.arc(-bW * 0.25, 0, 2.5, 0, Math.PI * 2);
          ctx.fill();

          ctx.font = '700 ' + Math.max(11, bH * 0.50).toFixed(1) + 'px ' + mono;
          ctx.fillStyle = '#e0f2fe';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('+' + combo, bW * 0.08, 0.5);
          ctx.restore();
        }
      });
    `,
  },

  // 186. Pull-Quote Copy Card
  {
    slug: 'motion-quote-share-card',
    section: 'motion',
    group: 'typography',
    titleZh: '金句摘录一键复制卡',
    titleEn: 'Pull-Quote Copy Card',
    summaryZh: '暗夜极简金句摘录卡，左侧冷蓝发光引线配右上柔和背光，点击复制钮瞬间绽放钴蓝「Copied ✓」辉光确认。',
    summaryEn: 'Dark obsidian editorial pull-quote card with luminous vertical rail and glowing cobalt Copied confirmation.',
    tags: ['暗黑质感', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'barW', labelZh: '引线宽度', labelEn: 'Bar Width', type: 'range', defaultValue: 3, min: 2, max: 6, step: 1, unit: 'px' },
      { key: 'cycleSec', labelZh: '演示节奏', labelEn: 'Demo Cycle', type: 'range', defaultValue: 3.4, min: 1.6, max: 5.5, step: 0.2, unit: 's' },
      { key: 'accent', labelZh: '强调色', labelEn: 'Quote Accent', type: 'color', defaultValue: '#3b82f6' },
    ],
    html: `
      <div class="qc-scene" id="qcScene">
        <canvas class="qc-canvas" id="qcCanvas"></canvas>
      </div>
    `,
    css: `
      .qc-scene {
        position: relative;
        width: 100%;
        height: 100%;
        background: #040507;
        overflow: hidden;
        cursor: pointer;
      }
      [data-theme="light"] .qc-scene {
        background: #070a10;
      }
      .qc-canvas {
        display: block;
        width: 100%;
        height: 100%;
      }
    `,
    js: `
      const scene = document.getElementById('qcScene');
      const canvas = document.getElementById('qcCanvas');
      const ctx = canvas.getContext('2d');

      let cssW = 1, cssH = 1, dpr = 1;
      function resize() {
        const r = canvas.getBoundingClientRect();
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        cssW = Math.max(1, r.width);
        cssH = Math.max(1, r.height);
        canvas.width = Math.round(cssW * dpr);
        canvas.height = Math.round(cssH * dpr);
      }
      resize();
      window.addEventListener('resize', resize);

      function hexToRgb(hex) {
        const h = String(hex || '#3b82f6').replace('#', '');
        const n = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16) || 0x3b82f6;
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      const idle = FORMA.createIdleController(scene, 2300);
      const copySp = new FORMA.Spring(0, { stiffness: 280, damping: 22 });
      const liftSp = new FORMA.Spring(0, { stiffness: 260, damping: 22 });
      const barSp = new FORMA.Spring(0.88, { stiffness: 240, damping: 20 });
      const hoverSp = new FORMA.Spring(0, { stiffness: 200, damping: 22 });

      let copied = false;
      let timer = 0;
      let rippleT = 1;

      function setCopied(v) {
        copied = v;
        copySp.set(copied ? 1 : 0);
        barSp.set(copied ? 1 : 0.88);
        liftSp.impulse(copied ? -18 : 6);
        if (copied) rippleT = 0;
      }

      scene.addEventListener('pointerenter', () => {
        hoverSp.set(1);
        barSp.set(1);
        liftSp.set(-2.5);
      });
      scene.addEventListener('pointerleave', () => {
        hoverSp.set(0);
        if (!copied) barSp.set(0.88);
        liftSp.set(0);
      });
      scene.addEventListener('click', () => {
        idle.markInput();
        timer = 0;
        setCopied(!copied);
      });

      FORMA.createLoop(({ dt }) => {
        if (canvas.width !== Math.round(canvas.getBoundingClientRect().width * dpr)) resize();
        const w = cssW;
        const h = cssH;
        const period = Number(FORMA.params.cycleSec) || 3.4;
        const barW = Number(FORMA.params.barW) || 3;
        const [ar, ag, ab] = hexToRgb(FORMA.params.accent || '#3b82f6');

        if (idle.idle) {
          timer += dt;
          if (!copied && timer >= 1.5) {
            timer = 0;
            setCopied(true);
          } else if (copied && timer >= period * 0.72) {
            timer = 0;
            setCopied(false);
          }
        }

        const cT = FORMA.clamp(copySp.step(dt), 0, 1.05);
        const cClamped = FORMA.clamp(cT, 0, 1);
        const lift = liftSp.step(dt);
        const barScale = FORMA.clamp(barSp.step(dt), 0.5, 1.05);
        const hv = hoverSp.step(dt);
        if (rippleT < 1) rippleT = Math.min(1, rippleT + dt * 1.6);

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.fillStyle = '#040507';
        ctx.fillRect(0, 0, w, h);

        const cardW = Math.min(w * 0.74, 396);
        const cardH = Math.min(h * 0.64, cardW * 0.57, 218);
        const cx = (w - cardW) * 0.5;
        const cy = (h - cardH) * 0.5 + lift;
        const rad = Math.min(18, cardH * 0.095);

        // Ambient copy confirmation halo radiating from bottom-right
        if (cClamped > 0.02 || hv > 0.05) {
          const gx = cx + cardW * 0.80;
          const gy = cy + cardH * 0.86;
          const amb = ctx.createRadialGradient(gx, gy, 8, gx, gy, cardW * 0.44);
          const ga = cClamped * 0.28 + hv * 0.05;
          amb.addColorStop(0, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + ga.toFixed(3) + ')');
          amb.addColorStop(0.55, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (ga * 0.24).toFixed(3) + ')');
          amb.addColorStop(1, 'rgba(' + ar + ',' + ag + ',' + ab + ',0)');
          ctx.fillStyle = amb;
          ctx.fillRect(0, 0, w, h);
        }

        // Card body
        ctx.save();
        ctx.shadowColor = 'rgba(0,0,0,0.78)';
        ctx.shadowBlur = 38;
        ctx.shadowOffsetY = 18;
        const cardG = ctx.createLinearGradient(cx, cy, cx + cardW, cy + cardH);
        cardG.addColorStop(0, '#141a27');
        cardG.addColorStop(0.55, '#0d111a');
        cardG.addColorStop(1, '#090c13');
        ctx.fillStyle = cardG;
        ctx.beginPath();
        ctx.roundRect(cx, cy, cardW, cardH, rad);
        ctx.fill();
        ctx.restore();

        // Top-left subtle cool sheen inside card
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(cx, cy, cardW, cardH, rad);
        ctx.clip();
        const topWash = ctx.createRadialGradient(cx + cardW * 0.14, cy + cardH * 0.12, 4, cx + cardW * 0.18, cy + cardH * 0.18, cardW * 0.52);
        topWash.addColorStop(0, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.09 + hv * 0.05).toFixed(3) + ')');
        topWash.addColorStop(1, 'rgba(' + ar + ',' + ag + ',' + ab + ',0)');
        ctx.fillStyle = topWash;
        ctx.fillRect(cx, cy, cardW, cardH);

        // Bottom-right internal glow when copied
        if (cClamped > 0.02) {
          const brWash = ctx.createRadialGradient(cx + cardW * 0.84, cy + cardH * 0.86, 4, cx + cardW * 0.84, cy + cardH * 0.86, cardW * 0.45);
          brWash.addColorStop(0, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.32 * cClamped).toFixed(3) + ')');
          brWash.addColorStop(1, 'rgba(' + ar + ',' + ag + ',' + ab + ',0)');
          ctx.fillStyle = brWash;
          ctx.fillRect(cx, cy, cardW, cardH);
        }
        ctx.restore();

        // Card hairline border
        ctx.strokeStyle = cClamped > 0.05
          ? 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.14 + cClamped * 0.28).toFixed(3) + ')'
          : 'rgba(255,255,255,' + (0.09 + hv * 0.05).toFixed(3) + ')';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(cx + 0.5, cy + 0.5, cardW - 1, cardH - 1, rad);
        ctx.stroke();

        const padX = cardW * 0.08;
        const padY = cardH * 0.13;
        const fam = '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", system-ui, sans-serif';
        const mono = '"SF Mono", ui-monospace, Menlo, monospace';

        // Vertical glowing cyan-blue accent bar
        const railX = cx + padX;
        const railY = cy + padY;
        const railMaxH = cardH * 0.51;
        const railH = railMaxH * barScale;
        ctx.save();
        const rGrad = ctx.createLinearGradient(0, railY, 0, railY + railH);
        rGrad.addColorStop(0, '#93c5fd');
        rGrad.addColorStop(0.6, 'rgb(' + ar + ',' + ag + ',' + ab + ')');
        rGrad.addColorStop(1, 'rgba(' + ar + ',' + ag + ',' + ab + ',0.24)');
        ctx.fillStyle = rGrad;
        ctx.shadowColor = 'rgba(' + ar + ',' + ag + ',' + ab + ',0.85)';
        ctx.shadowBlur = 14;
        ctx.beginPath();
        ctx.roundRect(railX, railY, barW, railH, barW * 0.5);
        ctx.fill();
        ctx.restore();

        // Quote kicker + display text
        const textX = railX + barW + cardW * 0.048;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.font = '600 ' + Math.max(9.5, cardH * 0.048).toFixed(1) + 'px ' + mono;
        ctx.fillStyle = '#64748b';
        ctx.fillText('QUOTE · 01', textX, railY);

        const qFS = Math.min(cardH * 0.145, cardW * 0.072, 30);
        ctx.font = '650 ' + qFS.toFixed(1) + 'px ' + fam;
        ctx.fillStyle = '#f8fafc';
        ctx.fillText('Design is how', textX, railY + cardH * 0.12);
        ctx.fillText('it moves.', textX, railY + cardH * 0.12 + qFS * 1.24);

        // Footer divider
        const divY = cy + cardH * 0.72;
        ctx.fillStyle = 'rgba(255,255,255,0.065)';
        ctx.fillRect(cx + padX, divY, cardW - padX * 2, 1);

        // Author + Copy / Copied Pill Button
        const footCy = cy + cardH * 0.86;
        ctx.textBaseline = 'middle';
        ctx.font = '500 ' + Math.max(11, cardH * 0.056).toFixed(1) + 'px ' + fam;
        ctx.fillStyle = '#64748b';
        ctx.fillText('— Studio Maxim', cx + padX, footCy);

        const btnH = Math.max(30, cardH * 0.165);
        const btnWIdle = Math.max(76, cardW * 0.21);
        const btnWDone = Math.max(94, cardW * 0.26);
        const btnW = btnWIdle + (btnWDone - btnWIdle) * cClamped;
        const btnX = cx + cardW - padX - btnW;
        const btnY = footCy - btnH * 0.5;

        // Expanding confirmation ripple around button
        if (rippleT < 1) {
          const rw = btnW + rippleT * 26;
          const rh = btnH + rippleT * 18;
          ctx.strokeStyle = 'rgba(' + ar + ',' + ag + ',' + ab + ',' + ((1 - rippleT) * 0.6).toFixed(3) + ')';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.roundRect(btnX + btnW * 0.5 - rw * 0.5, footCy - rh * 0.5, rw, rh, rh * 0.5);
          ctx.stroke();
        }

        // Button surface
        ctx.save();
        if (cClamped > 0.05) {
          ctx.shadowColor = 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.62 * cClamped).toFixed(3) + ')';
          ctx.shadowBlur = 20;
        }
        ctx.fillStyle = 'rgba(255,255,255,' + (0.055 + hv * 0.03).toFixed(3) + ')';
        ctx.beginPath();
        ctx.roundRect(btnX, btnY, btnW, btnH, btnH * 0.5);
        ctx.fill();

        if (cClamped > 0.01) {
          ctx.globalAlpha = cClamped;
          const bgBtn = ctx.createLinearGradient(0, btnY, 0, btnY + btnH);
          bgBtn.addColorStop(0, 'rgb(' + Math.min(255, ar + 34) + ',' + Math.min(255, ag + 44) + ',' + Math.min(255, ab + 16) + ')');
          bgBtn.addColorStop(1, 'rgb(' + ar + ',' + ag + ',' + ab + ')');
          ctx.fillStyle = bgBtn;
          ctx.beginPath();
          ctx.roundRect(btnX, btnY, btnW, btnH, btnH * 0.5);
          ctx.fill();
        }
        ctx.restore();

        ctx.strokeStyle = cClamped > 0.5 ? 'rgba(255,255,255,0.32)' : 'rgba(255,255,255,0.13)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(btnX + 0.5, btnY + 0.5, btnW - 1, btnH - 1, btnH * 0.5);
        ctx.stroke();

        // Button label cross-fade
        const bFS = Math.max(11.5, btnH * 0.39);
        ctx.font = '600 ' + bFS.toFixed(1) + 'px ' + fam;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        const idleA = FORMA.clamp(1 - cClamped * 1.9, 0, 1);
        if (idleA > 0.01) {
          ctx.save();
          ctx.globalAlpha = idleA;
          const iy = footCy - cClamped * 8;
          const ix = btnX + btnW * 0.30;
          ctx.strokeStyle = '#cbd5e1';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.roundRect(ix - 3, iy - 3, 7, 7, 1.5);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(ix - 5, iy + 1.5);
          ctx.lineTo(ix - 5, iy - 5);
          ctx.lineTo(ix + 1.5, iy - 5);
          ctx.stroke();

          ctx.fillStyle = '#cbd5e1';
          ctx.fillText('Copy', btnX + btnW * 0.62, iy + 0.5);
          ctx.restore();
        }

        const doneA = FORMA.clamp((cClamped - 0.35) / 0.65, 0, 1);
        if (doneA > 0.01) {
          ctx.save();
          ctx.globalAlpha = doneA;
          const dy = footCy + (1 - doneA) * 8;
          ctx.fillStyle = '#ffffff';
          ctx.fillText('Copied', btnX + btnW * 0.42, dy + 0.5);

          const cxI = btnX + btnW * 0.78;
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 2;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.beginPath();
          ctx.moveTo(cxI - 4.2, dy + 0.5);
          ctx.lineTo(cxI - 1.2, dy + 3.5);
          ctx.lineTo(cxI + 4.5, dy - 3.2);
          ctx.stroke();
          ctx.restore();
        }
      });
    `,
  },

  // 187. Article Reading Progress Pill
  {
    slug: 'motion-reading-time-bar',
    section: 'motion',
    group: 'typography',
    titleZh: '文章阅读进度胶囊',
    titleEn: 'Article Reading Progress Pill',
    summaryZh: '悬浮极简纯白阅读进度胶囊，内嵌扇形时钟圆盘、剩余分钟数与百分比读数，底部贴合冷蓝发光进度轨。',
    summaryEn: 'Floating white capsule with pie-sector progress gauge, remaining minutes, and bottom glowing hairline track.',
    tags: ['微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'totalMins', labelZh: '总阅读时长', labelEn: 'Total Minutes', type: 'range', defaultValue: 10, min: 3, max: 20, step: 1, unit: 'min' },
      { key: 'readPace', labelZh: '滚动速率', labelEn: 'Scroll Speed', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.2, step: 0.1, unit: 'x' },
      { key: 'accent', labelZh: '进度色', labelEn: 'Progress Accent', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
      <div class="rp-scene" id="rpStage">
        <canvas class="rp-canvas" id="rpCanvas"></canvas>
      </div>
    `,
    css: `
      .rp-scene {
        position: relative;
        width: 100%;
        height: 100%;
        background: #ffffff;
        cursor: ew-resize;
        overflow: hidden;
      }
      [data-theme="dark"] .rp-scene {
        background: #050608;
      }
      .rp-canvas {
        display: block;
        width: 100%;
        height: 100%;
      }
    `,
    js: `
      const stageEl = document.getElementById('rpStage');
      const canvas = document.getElementById('rpCanvas');
      const ctx = canvas.getContext('2d');

      let cssW = 1, cssH = 1, dpr = 1;
      function resize() {
        const r = canvas.getBoundingClientRect();
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        cssW = Math.max(1, r.width);
        cssH = Math.max(1, r.height);
        canvas.width = Math.round(cssW * dpr);
        canvas.height = Math.round(cssH * dpr);
      }
      resize();
      window.addEventListener('resize', resize);

      function hexToRgb(hex) {
        const h = String(hex || '#2563eb').replace('#', '');
        const n = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16) || 0x2563eb;
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      const idle = FORMA.createIdleController(stageEl, 2000);
      const progSp = new FORMA.Spring(0.36, { stiffness: 170, damping: 23 });
      const hoverSp = new FORMA.Spring(0, { stiffness: 200, damping: 22 });
      let autoPhase = 0.25;

      stageEl.addEventListener('pointerenter', () => hoverSp.set(1));
      stageEl.addEventListener('pointerleave', () => hoverSp.set(0));
      stageEl.addEventListener('pointermove', (e) => {
        const r = stageEl.getBoundingClientRect();
        const pillW = Math.min(cssW * 0.78, 386);
        const pillL = (cssW - pillW) * 0.5;
        const p = FORMA.clamp((e.clientX - r.left - pillL) / Math.max(1, pillW), 0.02, 1);
        progSp.set(p);
      });
      stageEl.addEventListener('click', (e) => {
        idle.markInput();
        const r = stageEl.getBoundingClientRect();
        const pillW = Math.min(cssW * 0.78, 386);
        const pillL = (cssW - pillW) * 0.5;
        progSp.set(FORMA.clamp((e.clientX - r.left - pillL) / Math.max(1, pillW), 0.05, 1));
      });

      FORMA.createLoop(({ dt }) => {
        if (canvas.width !== Math.round(canvas.getBoundingClientRect().width * dpr)) resize();
        const w = cssW;
        const h = cssH;
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        const total = Number(FORMA.params.totalMins) || 10;
        const pace = Number(FORMA.params.readPace) || 1.0;
        const [ar, ag, ab] = hexToRgb(FORMA.params.accent || '#2563eb');

        if (idle.idle) {
          autoPhase = (autoPhase + dt * 0.34 * pace) % 2.0;
          const pTarget = autoPhase < 1.0
            ? 0.14 + autoPhase * 0.78
            : 0.92 - (autoPhase - 1.0) * 0.58;
          progSp.set(FORMA.clamp(pTarget, 0.10, 0.96));
        }

        const p = FORMA.clamp(progSp.step(dt), 0.02, 1);
        const hv = hoverSp.step(dt);

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.fillStyle = isDark ? '#050608' : '#ffffff';
        ctx.fillRect(0, 0, w, h);

        const pillW = Math.min(w * 0.78, 386);
        const pillH = Math.min(h * 0.27, pillW * 0.21, 68);
        const px = (w - pillW) * 0.5;
        const py = (h - pillH) * 0.5 - hv * 1.5;
        const rad = pillH * 0.5;

        // Soft blue glow below progress point
        const trackPad = pillH * 0.36;
        const trackW = pillW - trackPad * 2;
        const tipX = px + trackPad + trackW * p;
        const underG = ctx.createRadialGradient(tipX, py + pillH, 2, tipX, py + pillH + 6, pillH * 0.85);
        underG.addColorStop(0, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.16 + hv * 0.08).toFixed(3) + ')');
        underG.addColorStop(1, 'rgba(' + ar + ',' + ag + ',' + ab + ',0)');
        ctx.fillStyle = underG;
        ctx.fillRect(px - 20, py, pillW + 40, pillH + 45);

        // Pill body
        ctx.save();
        ctx.shadowColor = isDark ? 'rgba(0,0,0,0.62)' : 'rgba(15,23,42,0.09)';
        ctx.shadowBlur = 30;
        ctx.shadowOffsetY = 12;
        ctx.fillStyle = isDark ? '#121622' : '#ffffff';
        ctx.beginPath();
        ctx.roundRect(px, py, pillW, pillH, rad);
        ctx.fill();
        ctx.restore();

        ctx.strokeStyle = isDark
          ? 'rgba(255,255,255,' + (0.10 + hv * 0.06).toFixed(3) + ')'
          : 'rgba(15,23,42,' + (0.065 + hv * 0.03).toFixed(3) + ')';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(px + 0.5, py + 0.5, pillW - 1, pillH - 1, rad);
        ctx.stroke();

        // Clip pill interior for bottom glowing progress rail
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(px, py, pillW, pillH, rad);
        ctx.clip();

        // Bottom track & luminous fill
        const trH = Math.max(3, pillH * 0.055);
        const trY = py + pillH - trH;
        ctx.fillStyle = isDark ? 'rgba(255,255,255,0.07)' : 'rgba(15,23,42,0.045)';
        ctx.fillRect(px + trackPad, trY, trackW, trH);

        const fillG = ctx.createLinearGradient(px + trackPad, 0, tipX, 0);
        fillG.addColorStop(0, 'rgb(' + ar + ',' + ag + ',' + ab + ')');
        fillG.addColorStop(1, '#38bdf8');
        ctx.save();
        ctx.fillStyle = fillG;
        ctx.shadowColor = 'rgba(' + ar + ',' + ag + ',' + ab + ',0.75)';
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.roundRect(px + trackPad, trY, Math.max(trH, trackW * p), trH, trH * 0.5);
        ctx.fill();
        ctx.restore();

        // Leading spark flare on progress rail
        const fl = ctx.createRadialGradient(tipX, trY + trH * 0.5, 0.5, tipX, trY + trH * 0.5, 16);
        fl.addColorStop(0, 'rgba(255,255,255,0.95)');
        fl.addColorStop(0.45, 'rgba(56,189,248,0.65)');
        fl.addColorStop(1, 'rgba(56,189,248,0)');
        ctx.fillStyle = fl;
        ctx.fillRect(tipX - 18, trY - 10, 36, 20);
        ctx.restore();

        // Left circular pie-sector progress gauge
        const pieR = pillH * 0.23;
        const pieCx = px + pillH * 0.48;
        const pieCy = py + pillH * 0.48;
        ctx.fillStyle = isDark ? 'rgba(255,255,255,0.10)' : '#e0f2fe';
        ctx.beginPath();
        ctx.arc(pieCx, pieCy, pieR, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = 'rgb(' + ar + ',' + ag + ',' + ab + ')';
        ctx.beginPath();
        ctx.moveTo(pieCx, pieCy);
        ctx.arc(pieCx, pieCy, pieR, -Math.PI * 0.5, -Math.PI * 0.5 + Math.PI * 2 * p);
        ctx.closePath();
        ctx.fill();

        // Center reading text ("6 min left · 37%")
        const pct = Math.round(p * 100);
        const left = Math.max(1, Math.ceil((1 - p) * total));
        const minsTxt = pct >= 99 ? 'Finished ✓' : left + ' min left';
        const pctTxt = pct + '%';

        const fam = '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", system-ui, sans-serif';
        const fs = Math.max(13, pillH * 0.275);
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        let curX = pieCx + pieR + pillH * 0.24;
        ctx.font = '600 ' + fs.toFixed(1) + 'px ' + fam;
        ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
        ctx.fillText(minsTxt, curX, pieCy + 0.5);
        curX += ctx.measureText(minsTxt).width + 9;

        ctx.fillStyle = isDark ? '#475569' : '#cbd5e1';
        ctx.fillText('·', curX, pieCy + 0.5);
        curX += ctx.measureText('·').width + 9;

        ctx.font = '700 ' + fs.toFixed(1) + 'px ' + fam;
        ctx.fillStyle = 'rgb(' + ar + ',' + ag + ',' + ab + ')';
        ctx.fillText(pctTxt, curX, pieCy + 0.5);

        // Right 3-dot scrub grip
        const gripX = px + pillW - pillH * 0.42;
        ctx.fillStyle = isDark ? 'rgba(255,255,255,0.22)' : '#cbd5e1';
        for (let k = -1; k <= 1; k++) {
          ctx.beginPath();
          ctx.arc(gripX, pieCy + k * 4.5, 1.35, 0, Math.PI * 2);
          ctx.fill();
        }
      });
    `,
  },

  // 188. Text Highlight Annotation Bar
  {
    slug: 'motion-text-highlight-bar',
    section: 'motion',
    group: 'typography',
    titleZh: '划词高亮悬浮批注条',
    titleEn: 'Text Highlight Annotation Bar',
    summaryZh: '暗夜编辑稿件划词选中文本后铺展冷蓝选区与光标拉手，并在上方弹性浮出深空磨砂格式批注工具条。',
    summaryEn: 'Dark editorial draft with live blue text selection handles and a floating frosted formatting toolbar above.',
    tags: ['暗黑质感', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'cycleSec', labelZh: '演示节奏', labelEn: 'Cycle Pace', type: 'range', defaultValue: 3.4, min: 1.4, max: 5.5, step: 0.2, unit: 's' },
      { key: 'stiffness', labelZh: '浮出刚度', labelEn: 'Pop Spring', type: 'range', defaultValue: 320, min: 160, max: 480, step: 20 },
      { key: 'accent', labelZh: '选区高亮色', labelEn: 'Selection Tint', type: 'color', defaultValue: '#3b82f6' },
    ],
    html: `
      <div class="th-scene" id="thWrap">
        <canvas class="th-canvas" id="thCanvas"></canvas>
      </div>
    `,
    css: `
      .th-scene {
        position: relative;
        width: 100%;
        height: 100%;
        background: #050608;
        overflow: hidden;
        cursor: pointer;
      }
      [data-theme="light"] .th-scene {
        background: #070a10;
      }
      .th-canvas {
        display: block;
        width: 100%;
        height: 100%;
      }
    `,
    js: `
      const wrap = document.getElementById('thWrap');
      const canvas = document.getElementById('thCanvas');
      const ctx = canvas.getContext('2d');

      let cssW = 1, cssH = 1, dpr = 1;
      function resize() {
        const r = canvas.getBoundingClientRect();
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        cssW = Math.max(1, r.width);
        cssH = Math.max(1, r.height);
        canvas.width = Math.round(cssW * dpr);
        canvas.height = Math.round(cssH * dpr);
      }
      resize();
      window.addEventListener('resize', resize);

      function hexToRgb(hex) {
        const h = String(hex || '#3b82f6').replace('#', '');
        const n = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16) || 0x3b82f6;
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      const idle = FORMA.createIdleController(wrap, 2300);
      const popSp = new FORMA.Spring(0, { stiffness: 320, damping: 22 });
      const wipeSp = new FORMA.Spring(0, { stiffness: 200, damping: 23 });

      let open = false;
      let activeTool = 0;
      let hoverTool = -1;
      let timer = 0;
      let phase = 0;
      let toolBoxes = [];

      function setOpen(v) {
        open = v;
        popSp.set(open ? 1 : 0);
        wipeSp.set(open ? 1 : 0);
      }

      wrap.addEventListener('pointermove', (e) => {
        const r = wrap.getBoundingClientRect();
        const px = e.clientX - r.left;
        const py = e.clientY - r.top;
        hoverTool = -1;
        if (!open) {
          idle.markInput();
          setOpen(true);
        }
        for (let i = 0; i < toolBoxes.length; i++) {
          const b = toolBoxes[i];
          if (px >= b.x && px <= b.x + b.w && py >= b.y && py <= b.y + b.h) {
            hoverTool = i;
            break;
          }
        }
      });
      wrap.addEventListener('pointerleave', () => { hoverTool = -1; });
      wrap.addEventListener('click', (e) => {
        idle.markInput();
        timer = 0;
        const r = wrap.getBoundingClientRect();
        const px = e.clientX - r.left;
        const py = e.clientY - r.top;
        for (let i = 0; i < toolBoxes.length; i++) {
          const b = toolBoxes[i];
          if (px >= b.x && px <= b.x + b.w && py >= b.y && py <= b.y + b.h) {
            activeTool = i;
            setOpen(true);
            return;
          }
        }
        setOpen(!open);
      });

      if (FORMA.onUpdate) {
        FORMA.onUpdate(({ params }) => {
          popSp.stiffness = Number(params.stiffness) || 320;
        });
      }

      // Begin with selection & toolbar smoothly emerging
      wipeSp.snap(0.12);
      popSp.snap(0.05);
      setOpen(true);

      FORMA.createLoop(({ dt, elapsed }) => {
        if (canvas.width !== Math.round(canvas.getBoundingClientRect().width * dpr)) resize();
        const w = cssW;
        const h = cssH;
        const period = Number(FORMA.params.cycleSec) || 3.4;
        const [ar, ag, ab] = hexToRgb(FORMA.params.accent || '#3b82f6');

        if (idle.idle) {
          timer += dt;
          if (phase === 0 && timer >= 1.25) {
            phase = 1;
            timer = 0;
            activeTool = 1;
          } else if (phase === 1 && timer >= 1.25) {
            phase = 2;
            timer = 0;
            setOpen(false);
          } else if (phase === 2 && timer >= Math.max(0.9, period * 0.35)) {
            phase = 0;
            timer = 0;
            activeTool = 0;
            setOpen(true);
          }
        }

        const pop = FORMA.clamp(popSp.step(dt), 0, 1.12);
        const wipe = FORMA.clamp(wipeSp.step(dt), 0, 1);

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.fillStyle = '#050608';
        ctx.fillRect(0, 0, w, h);

        // Tall dark obsidian editorial card
        const cardW = Math.min(w * 0.74, 398);
        const cardH = Math.min(h * 0.58, cardW * 0.50, 204);
        const cx = (w - cardW) * 0.5;
        const cy = (h - cardH) * 0.5 + cardH * 0.08;
        const rad = 18;

        ctx.save();
        ctx.shadowColor = 'rgba(0,0,0,0.75)';
        ctx.shadowBlur = 36;
        ctx.shadowOffsetY = 16;
        const cardG = ctx.createLinearGradient(cx, cy, cx, cy + cardH);
        cardG.addColorStop(0, '#121723');
        cardG.addColorStop(1, '#090c13');
        ctx.fillStyle = cardG;
        ctx.beginPath();
        ctx.roundRect(cx, cy, cardW, cardH, rad);
        ctx.fill();
        ctx.restore();

        ctx.strokeStyle = 'rgba(255,255,255,0.085)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(cx + 0.5, cy + 0.5, cardW - 1, cardH - 1, rad);
        ctx.stroke();

        // Editorial copy layout
        const padX = cardW * 0.075;
        const textTop = cy + cardH * 0.24;
        const fam = '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", system-ui, sans-serif';
        const mono = '"SF Mono", ui-monospace, Menlo, monospace';
        const fs = Math.min(cardW * 0.036, cardH * 0.082, 16.5);
        const lineH = fs * 1.70;

        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';

        // Line 1: "Design with " + [measured restraint] + " and"
        const pre = 'Design with ';
        const sel = 'measured restraint';
        const post = ' and';
        ctx.font = '400 ' + fs.toFixed(1) + 'px ' + fam;
        const preW = ctx.measureText(pre).width;

        const isBold = activeTool === 0;
        const isItalic = activeTool === 1;
        const isStrongMark = activeTool === 2;
        const selFont = (isItalic ? 'italic ' : '') + (isBold ? '650 ' : '500 ') + fs.toFixed(1) + 'px ' + fam;
        ctx.font = selFont;
        const selW = ctx.measureText(sel).width;

        const hlPadX = 5;
        const hlX = cx + padX + preW - hlPadX * 0.5;
        const hlY = textTop - fs * 0.72;
        const hlW = selW + hlPadX;
        const hlH = fs * 1.44;

        // Selection highlight fill + precision vertical handles
        if (wipe > 0.01) {
          const curW = hlW * wipe;
          ctx.fillStyle = isStrongMark
            ? 'rgba(' + ar + ',' + ag + ',' + ab + ',0.40)'
            : 'rgba(' + ar + ',' + ag + ',' + ab + ',0.24)';
          ctx.beginPath();
          ctx.roundRect(hlX, hlY, curW, hlH, 4);
          ctx.fill();

          // Left vertical handle with top glowing dot
          ctx.fillStyle = 'rgb(' + Math.min(255, ar + 50) + ',' + Math.min(255, ag + 65) + ',' + Math.min(255, ab + 10) + ')';
          ctx.fillRect(hlX - 0.75, hlY, 1.5, hlH);
          ctx.beginPath();
          ctx.arc(hlX, hlY - 2, 3, 0, Math.PI * 2);
          ctx.fill();

          // Right vertical handle with bottom glowing dot
          const rx = hlX + curW;
          ctx.fillRect(rx - 0.75, hlY, 1.5, hlH);
          ctx.beginPath();
          ctx.arc(rx, hlY + hlH + 2, 3, 0, Math.PI * 2);
          ctx.fill();
        }

        // Draw line 1 text
        ctx.font = '400 ' + fs.toFixed(1) + 'px ' + fam;
        ctx.fillStyle = '#94a3b8';
        ctx.fillText(pre, cx + padX, textTop);

        ctx.font = selFont;
        ctx.fillStyle = '#f8fafc';
        ctx.fillText(sel, cx + padX + preW + hlPadX * 0.5, textTop);

        ctx.font = '400 ' + fs.toFixed(1) + 'px ' + fam;
        ctx.fillStyle = '#94a3b8';
        ctx.fillText(post, cx + padX + preW + selW + hlPadX, textTop);

        // Lines 2 & 3
        ctx.fillText('earn lasting trust through crisp,', cx + padX, textTop + lineH);
        ctx.fillText('deterministic motion curves.', cx + padX, textTop + lineH * 2);

        // Footer metadata
        const footY = cy + cardH - cardH * 0.14;
        ctx.fillStyle = 'rgb(' + ar + ',' + ag + ',' + ab + ')';
        ctx.beginPath();
        ctx.arc(cx + padX + 2.5, footY, 2.3, 0, Math.PI * 2);
        ctx.fill();

        ctx.font = '600 ' + Math.max(9, cardH * 0.046).toFixed(1) + 'px ' + mono;
        ctx.fillStyle = '#475569';
        ctx.fillText('EDITORIAL DRAFT // 04', cx + padX + 10, footY + 0.5);

        // Floating Frosted Formatting Toolbar anchored above selected phrase
        toolBoxes = [];
        if (pop > 0.01) {
          const tbH = Math.max(36, cardH * 0.195);
          const btnS = tbH - 10;
          const btnGap = 5;
          const tbW = btnS * 4 + btnGap * 3 + 12;
          const anchorX = hlX + hlW * 0.5;
          const tbX = FORMA.clamp(anchorX - tbW * 0.5, cx + 10, cx + cardW - tbW - 10);
          const bob = Math.sin(elapsed * 2.2) * 1.2 * Math.min(1, pop);
          const tbY = hlY - tbH - 12 + (1 - Math.min(1, pop)) * 12 + bob;
          const sc = 0.88 + Math.min(1.04, pop) * 0.12;

          ctx.save();
          ctx.globalAlpha = FORMA.clamp(pop, 0, 1);
          ctx.translate(anchorX, tbY + tbH);
          ctx.scale(sc, sc);
          ctx.translate(-anchorX, -(tbY + tbH));

          // Toolbar blue glow & body
          ctx.save();
          ctx.shadowColor = 'rgba(' + ar + ',' + ag + ',' + ab + ',0.32)';
          ctx.shadowBlur = 24;
          const tbG = ctx.createLinearGradient(tbX, tbY, tbX, tbY + tbH);
          tbG.addColorStop(0, '#1d273b');
          tbG.addColorStop(1, '#111724');
          ctx.fillStyle = tbG;
          ctx.beginPath();
          ctx.roundRect(tbX, tbY, tbW, tbH, 11);
          ctx.fill();
          ctx.restore();

          // Downward pointer beak
          ctx.fillStyle = '#121825';
          ctx.beginPath();
          ctx.moveTo(anchorX - 6, tbY + tbH - 0.5);
          ctx.lineTo(anchorX, tbY + tbH + 6);
          ctx.lineTo(anchorX + 6, tbY + tbH - 0.5);
          ctx.closePath();
          ctx.fill();

          ctx.strokeStyle = 'rgba(' + ar + ',' + ag + ',' + ab + ',0.38)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.roundRect(tbX + 0.5, tbY + 0.5, tbW - 1, tbH - 1, 11);
          ctx.stroke();

          // 4 Formatting tool buttons: B, I, Highlight, Comment
          for (let i = 0; i < 4; i++) {
            const bx = tbX + 6 + i * (btnS + btnGap);
            const by = tbY + 5;
            toolBoxes.push({ x: bx, y: by, w: btnS, h: btnS });
            const isAct = i === activeTool;
            const isHov = i === hoverTool;

            if (isAct) {
              const actG = ctx.createLinearGradient(0, by, 0, by + btnS);
              actG.addColorStop(0, 'rgb(' + Math.min(255, ar + 26) + ',' + Math.min(255, ag + 34) + ',' + Math.min(255, ab + 16) + ')');
              actG.addColorStop(1, 'rgb(' + ar + ',' + ag + ',' + ab + ')');
              ctx.fillStyle = actG;
              ctx.beginPath();
              ctx.roundRect(bx, by, btnS, btnS, 7);
              ctx.fill();
            } else if (isHov) {
              ctx.fillStyle = 'rgba(255,255,255,0.08)';
              ctx.beginPath();
              ctx.roundRect(bx, by, btnS, btnS, 7);
              ctx.fill();
            }

            const icx = bx + btnS * 0.5;
            const icy = by + btnS * 0.5;
            const col = isAct ? '#ffffff' : (isHov ? '#e2e8f0' : '#94a3b8');
            ctx.fillStyle = col;
            ctx.strokeStyle = col;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';

            if (i === 0) {
              ctx.font = '800 ' + (btnS * 0.52).toFixed(1) + 'px ' + fam;
              ctx.fillText('B', icx, icy + 0.5);
            } else if (i === 1) {
              ctx.font = 'italic 600 ' + (btnS * 0.54).toFixed(1) + 'px Georgia, serif';
              ctx.fillText('I', icx, icy + 0.5);
            } else if (i === 2) {
              // Highlighter nib icon
              ctx.lineWidth = 1.5;
              ctx.lineCap = 'round';
              ctx.lineJoin = 'round';
              ctx.beginPath();
              ctx.moveTo(icx - 4.5, icy + 4.5);
              ctx.lineTo(icx + 3.5, icy - 3.5);
              ctx.lineTo(icx + 5.5, icy - 1.5);
              ctx.lineTo(icx - 2.5, icy + 6.5);
              ctx.closePath();
              ctx.stroke();
            } else {
              // Comment bubble icon
              ctx.lineWidth = 1.5;
              ctx.lineJoin = 'round';
              ctx.beginPath();
              ctx.roundRect(icx - 5.5, icy - 4.5, 11, 8, 2);
              ctx.stroke();
              ctx.beginPath();
              ctx.moveTo(icx - 2.5, icy + 3.5);
              ctx.lineTo(icx - 4.5, icy + 6);
              ctx.lineTo(icx + 0.5, icy + 3.5);
              ctx.stroke();
            }
          }
          ctx.restore();
        }
      });
    `,
  },

  // 189. Spoiler Blur Reveal Bar
  {
    slug: 'motion-hint-reveal-blur',
    section: 'motion',
    group: 'typography',
    titleZh: '答案提示去雾显影条',
    titleEn: 'Spoiler Blur Reveal Bar',
    summaryZh: '纯白悬浮磨砂去雾提示胶囊，内嵌 HINT 标签、去雾显影文字窗与眼睛开关钮，点击流畅切换雾化与清晰显影。',
    summaryEn: 'Floating white hint capsule with HINT badge, de-fogging blurred answer window, and eye visibility toggle.',
    tags: ['微交互', '光学材质'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'blurPx', labelZh: '初始雾度', labelEn: 'Fog Radius', type: 'range', defaultValue: 8, min: 4, max: 14, step: 1, unit: 'px' },
      { key: 'cycleSec', labelZh: '显影周期', labelEn: 'Cycle Period', type: 'range', defaultValue: 3.6, min: 1.8, max: 5.5, step: 0.2, unit: 's' },
      { key: 'accent', labelZh: '强调蓝', labelEn: 'Hint Accent', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
      <div class="hr-scene" id="hrCard">
        <canvas class="hr-canvas" id="hrCanvas"></canvas>
      </div>
    `,
    css: `
      .hr-scene {
        position: relative;
        width: 100%;
        height: 100%;
        background: #ffffff;
        overflow: hidden;
        cursor: pointer;
      }
      [data-theme="dark"] .hr-scene {
        background: #050608;
      }
      .hr-canvas {
        display: block;
        width: 100%;
        height: 100%;
      }
    `,
    js: `
      const card = document.getElementById('hrCard');
      const canvas = document.getElementById('hrCanvas');
      const ctx = canvas.getContext('2d');

      let cssW = 1, cssH = 1, dpr = 1;
      function resize() {
        const r = canvas.getBoundingClientRect();
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        cssW = Math.max(1, r.width);
        cssH = Math.max(1, r.height);
        canvas.width = Math.round(cssW * dpr);
        canvas.height = Math.round(cssH * dpr);
      }
      resize();
      window.addEventListener('resize', resize);

      function hexToRgb(hex) {
        const h = String(hex || '#2563eb').replace('#', '');
        const n = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16) || 0x2563eb;
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      const idle = FORMA.createIdleController(card, 2300);
      const revealSp = new FORMA.Spring(0, { stiffness: 185, damping: 23 });
      const hoverSp = new FORMA.Spring(0, { stiffness: 200, damping: 22 });

      let revealed = false;
      let timer = 0;

      function setRev(v) {
        revealed = v;
        revealSp.set(revealed ? 1 : 0);
      }

      card.addEventListener('pointerenter', () => hoverSp.set(1));
      card.addEventListener('pointerleave', () => hoverSp.set(0));
      card.addEventListener('click', () => {
        idle.markInput();
        timer = 0;
        setRev(!revealed);
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        if (canvas.width !== Math.round(canvas.getBoundingClientRect().width * dpr)) resize();
        const w = cssW;
        const h = cssH;
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        const period = Number(FORMA.params.cycleSec) || 3.6;
        const maxBlur = Number(FORMA.params.blurPx) || 8;
        const [ar, ag, ab] = hexToRgb(FORMA.params.accent || '#2563eb');

        if (idle.idle) {
          timer += dt;
          if (!revealed && timer >= 1.15) {
            timer = 0;
            setRev(true);
          } else if (revealed && timer >= period * 0.72) {
            timer = 0;
            setRev(false);
          }
        }

        const t = FORMA.clamp(revealSp.step(dt), 0, 1);
        const hv = hoverSp.step(dt);

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.fillStyle = isDark ? '#050608' : '#ffffff';
        ctx.fillRect(0, 0, w, h);

        const pillW = Math.min(w * 0.84, 434);
        const pillH = Math.min(h * 0.27, pillW * 0.175, 68);
        const px = (w - pillW) * 0.5;
        const py = (h - pillH) * 0.5;
        const rad = pillH * 0.5;

        // Soft radiant cyan-blue outer halo when revealed or hovered
        const haloAlpha = t * 0.12 + hv * 0.04;
        if (haloAlpha > 0.005) {
          const agG = ctx.createRadialGradient(w * 0.5, h * 0.5, pillH * 0.18, w * 0.5, h * 0.5, pillW * 0.54);
          agG.addColorStop(0, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + haloAlpha.toFixed(3) + ')');
          agG.addColorStop(0.55, 'rgba(56,189,248,' + (haloAlpha * 0.42).toFixed(3) + ')');
          agG.addColorStop(1, 'rgba(56,189,248,0)');
          ctx.fillStyle = agG;
          ctx.fillRect(0, 0, w, h);
        }

        // Pill body
        ctx.save();
        ctx.shadowColor = t > 0.2
          ? 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.14 * t + 0.05).toFixed(3) + ')'
          : (isDark ? 'rgba(0,0,0,0.62)' : 'rgba(15,23,42,0.08)');
        ctx.shadowBlur = 30;
        ctx.shadowOffsetY = 12;
        ctx.fillStyle = isDark ? '#121622' : '#ffffff';
        ctx.beginPath();
        ctx.roundRect(px, py, pillW, pillH, rad);
        ctx.fill();
        ctx.restore();

        // Crisp focus border
        ctx.strokeStyle = t > 0.15
          ? 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.20 + t * 0.22).toFixed(3) + ')'
          : (isDark ? 'rgba(255,255,255,0.10)' : 'rgba(15,23,42,0.08)');
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.roundRect(px + 0.55, py + 0.55, pillW - 1.1, pillH - 1.1, rad);
        ctx.stroke();

        const fam = '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", system-ui, sans-serif';
        const mono = '"SF Mono", ui-monospace, Menlo, monospace';
        const cy = py + pillH * 0.5;

        // Left HINT badge pill
        const badgeH = pillH * 0.46;
        const badgeW = Math.max(46, pillH * 0.92);
        const badgeX = px + pillH * 0.24;
        ctx.fillStyle = t > 0.3
          ? 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.10 + t * 0.04).toFixed(3) + ')'
          : (isDark ? 'rgba(255,255,255,0.08)' : '#f1f5f9');
        ctx.beginPath();
        ctx.roundRect(badgeX, cy - badgeH * 0.5, badgeW, badgeH, badgeH * 0.5);
        ctx.fill();

        ctx.font = '700 ' + Math.max(9.5, badgeH * 0.38).toFixed(1) + 'px ' + mono;
        ctx.fillStyle = t > 0.3 ? 'rgb(' + ar + ',' + ag + ',' + ab + ')' : '#64748b';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HINT', badgeX + badgeW * 0.5, cy + 0.5);

        // Right circular Eye toggle button
        const eyeR = pillH * 0.34;
        const eyeCx = px + pillW - pillH * 0.20 - eyeR;
        ctx.save();
        if (t > 0.2) {
          ctx.shadowColor = 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.45 * t).toFixed(3) + ')';
          ctx.shadowBlur = 14;
        }
        ctx.fillStyle = isDark ? 'rgba(255,255,255,0.08)' : '#f1f5f9';
        ctx.beginPath();
        ctx.arc(eyeCx, cy, eyeR, 0, Math.PI * 2);
        ctx.fill();

        if (t > 0.01) {
          ctx.globalAlpha = t;
          const eg = ctx.createLinearGradient(0, cy - eyeR, 0, cy + eyeR);
          eg.addColorStop(0, 'rgb(' + Math.min(255, ar + 26) + ',' + Math.min(255, ag + 34) + ',' + Math.min(255, ab + 16) + ')');
          eg.addColorStop(1, 'rgb(' + ar + ',' + ag + ',' + ab + ')');
          ctx.fillStyle = eg;
          ctx.beginPath();
          ctx.arc(eyeCx, cy, eyeR, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();

        // Eye icon (cross-fading closed lashes -> open eye)
        const eSc = eyeR / 18;
        ctx.save();
        ctx.translate(eyeCx, cy);
        ctx.scale(eSc, eSc);
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        if (1 - t > 0.02) {
          ctx.save();
          ctx.globalAlpha = 1 - t;
          ctx.strokeStyle = isDark ? '#94a3b8' : '#64748b';
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(-7, -1);
          ctx.quadraticCurveTo(0, 5.2, 7, -1);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(-4, 2.2); ctx.lineTo(-5.2, 4.8);
          ctx.moveTo(0, 3.2); ctx.lineTo(0, 5.8);
          ctx.moveTo(4, 2.2); ctx.lineTo(5.2, 4.8);
          ctx.stroke();
          ctx.restore();
        }

        if (t > 0.02) {
          ctx.save();
          ctx.globalAlpha = t;
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(-7.8, 0);
          ctx.quadraticCurveTo(0, -6.2, 7.8, 0);
          ctx.quadraticCurveTo(0, 6.2, -7.8, 0);
          ctx.stroke();
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(0, 0, 2.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
        ctx.restore();

        // Center De-Fogging Answer Window
        const winL = badgeX + badgeW + 10;
        const winR = eyeCx - eyeR - 10;
        const winW = Math.max(40, winR - winL);
        const winH = pillH * 0.66;
        const winCx = (winL + winR) * 0.5;

        ctx.save();
        ctx.beginPath();
        ctx.roundRect(winL, cy - winH * 0.5, winW, winH, winH * 0.5);
        ctx.clip();

        // Real Gaussian blur via Canvas filter!
        const effBlur = Math.max(0, (1 - t) * maxBlur * (1 - hv * 0.18));
        ctx.save();
        if (effBlur > 0.15) {
          ctx.filter = 'blur(' + effBlur.toFixed(1) + 'px)';
        }
        const fs = Math.min(winW * 0.092, pillH * 0.27, 16.5);
        ctx.font = '600 ' + fs.toFixed(1) + 'px ' + fam;
        ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
        ctx.globalAlpha = 0.52 + t * 0.48;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('Use damped spring', winCx, cy + 0.5);
        ctx.restore();

        // Frosted veil while blurred + shimmering sweep
        if (1 - t > 0.02) {
          const vg = ctx.createLinearGradient(winL, 0, winR, 0);
          const shim = 0.5 + 0.5 * Math.sin(elapsed * 2.2);
          if (isDark) {
            vg.addColorStop(0, 'rgba(30,41,59,' + ((1 - t) * 0.55).toFixed(3) + ')');
            vg.addColorStop(0.5, 'rgba(51,65,85,' + ((1 - t) * (0.42 + shim * 0.15)).toFixed(3) + ')');
            vg.addColorStop(1, 'rgba(30,41,59,' + ((1 - t) * 0.55).toFixed(3) + ')');
          } else {
            vg.addColorStop(0, 'rgba(224,242,254,' + ((1 - t) * 0.42).toFixed(3) + ')');
            vg.addColorStop(0.5, 'rgba(241,245,249,' + ((1 - t) * (0.58 + shim * 0.14)).toFixed(3) + ')');
            vg.addColorStop(1, 'rgba(224,242,254,' + ((1 - t) * 0.42).toFixed(3) + ')');
          }
          ctx.fillStyle = vg;
          ctx.fillRect(winL, cy - winH * 0.5, winW, winH);
        }

        // Optical de-fog wipe glint during transition
        const wipeOp = Math.sin(t * Math.PI);
        if (wipeOp > 0.02) {
          const wx = winL + t * winW;
          const wg = ctx.createLinearGradient(wx - 28, 0, wx + 28, 0);
          wg.addColorStop(0, 'rgba(56,189,248,0)');
          wg.addColorStop(0.5, 'rgba(56,189,248,' + (wipeOp * 0.35).toFixed(3) + ')');
          wg.addColorStop(1, 'rgba(56,189,248,0)');
          ctx.fillStyle = wg;
          ctx.fillRect(winL, cy - winH * 0.5, winW, winH);
        }
        ctx.restore();
      });
    `,
  },

  // 190. Typing Speed WPM Meter
  {
    slug: 'motion-typing-wpm-meter',
    section: 'motion',
    group: 'typography',
    titleZh: '打字速度 WPM 测速条',
    titleEn: 'Typing Speed WPM Meter',
    summaryZh: '纯白极简打字遥测卡，同步呈现实时发光蓝光标键入、右上 WPM 胶囊读数、微律动柱与底部进度轨。',
    summaryEn: 'Clean white typing telemetry card pairing live caret keystrokes, WPM pill readout, and bottom progress bar.',
    tags: ['微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'targetWpm', labelZh: '目标语速', labelEn: 'Target WPM', type: 'range', defaultValue: 96, min: 45, max: 160, step: 5, unit: 'WPM' },
      { key: 'cadenceVar', labelZh: '节奏波动', labelEn: 'Cadence Variance', type: 'range', defaultValue: 10, min: 0, max: 24, step: 2 },
      { key: 'accent', labelZh: '仪盘主色', labelEn: 'Meter Accent', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
      <div class="wm-scene" id="wmScene">
        <canvas class="wm-canvas" id="wmCanvas"></canvas>
      </div>
    `,
    css: `
      .wm-scene {
        position: relative;
        width: 100%;
        height: 100%;
        background: #ffffff;
        overflow: hidden;
        cursor: pointer;
      }
      [data-theme="dark"] .wm-scene {
        background: #050608;
      }
      .wm-canvas {
        display: block;
        width: 100%;
        height: 100%;
      }
    `,
    js: `
      const scene = document.getElementById('wmScene');
      const canvas = document.getElementById('wmCanvas');
      const ctx = canvas.getContext('2d');

      let cssW = 1, cssH = 1, dpr = 1;
      function resize() {
        const r = canvas.getBoundingClientRect();
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        cssW = Math.max(1, r.width);
        cssH = Math.max(1, r.height);
        canvas.width = Math.round(cssW * dpr);
        canvas.height = Math.round(cssH * dpr);
      }
      resize();
      window.addEventListener('resize', resize);

      function hexToRgb(hex) {
        const h = String(hex || '#2563eb').replace('#', '');
        const n = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16) || 0x2563eb;
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      const SENTENCE = 'precision in every keystroke';
      const wpmSp = new FORMA.Spring(86, { stiffness: 120, damping: 18 });
      const badgePop = new FORMA.Spring(1, { stiffness: 320, damping: 18 });
      const hoverSp = new FORMA.Spring(0, { stiffness: 200, damping: 22 });

      let charPos = 5;
      let burst = 0;

      scene.addEventListener('pointerenter', () => hoverSp.set(1));
      scene.addEventListener('pointerleave', () => hoverSp.set(0));
      scene.addEventListener('click', () => {
        burst = 18;
        charPos = Math.min(SENTENCE.length, charPos + 5);
        badgePop.impulse(1.8);
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        if (canvas.width !== Math.round(canvas.getBoundingClientRect().width * dpr)) resize();
        const w = cssW;
        const h = cssH;
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        const baseWpm = Number(FORMA.params.targetWpm) || 96;
        const vari = Number(FORMA.params.cadenceVar) || 10;
        const [ar, ag, ab] = hexToRgb(FORMA.params.accent || '#2563eb');

        const hv = hoverSp.step(dt);
        burst = Math.max(0, burst - dt * 16);

        const frac = FORMA.clamp(charPos / SENTENCE.length, 0, 1);
        const targetW = Math.max(30, baseWpm - 10 + frac * 14 + Math.sin(elapsed * 2.5) * (vari * 0.42) + burst + hv * 6);
        wpmSp.set(targetW);
        const curWpm = wpmSp.step(dt);
        const bPop = badgePop.step(dt);

        const charsPerSec = (curWpm * 5.2) / 60;
        charPos += dt * charsPerSec;
        if (charPos > SENTENCE.length + 9) charPos = 0;

        const cut = Math.min(SENTENCE.length, Math.floor(charPos));
        const prog = cut / SENTENCE.length;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.fillStyle = isDark ? '#050608' : '#ffffff';
        ctx.fillRect(0, 0, w, h);

        const cardW = Math.min(w * 0.84, 444);
        const cardH = Math.min(h * 0.54, cardW * 0.40, 174);
        const cx = (w - cardW) * 0.5;
        const cy = (h - cardH) * 0.5;
        const rad = Math.min(18, cardH * 0.12);

        // Card container
        ctx.save();
        ctx.shadowColor = isDark ? 'rgba(0,0,0,0.62)' : 'rgba(15,23,42,0.08)';
        ctx.shadowBlur = 32;
        ctx.shadowOffsetY = 12;
        ctx.fillStyle = isDark ? '#121622' : '#ffffff';
        ctx.beginPath();
        ctx.roundRect(cx, cy, cardW, cardH, rad);
        ctx.fill();
        ctx.restore();

        ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.09)' : 'rgba(15,23,42,0.065)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(cx + 0.5, cy + 0.5, cardW - 1, cardH - 1, rad);
        ctx.stroke();

        const padX = cardW * 0.055;
        const topCy = cy + cardH * 0.21;
        const mono = '"SF Mono", ui-monospace, Menlo, monospace';
        const fam = '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", system-ui, sans-serif';

        // Top left: glowing blue dot + 5-bar micro equalizer + 99% ACC
        ctx.save();
        ctx.fillStyle = 'rgb(' + ar + ',' + ag + ',' + ab + ')';
        ctx.shadowColor = 'rgba(' + ar + ',' + ag + ',' + ab + ',0.75)';
        ctx.shadowBlur = 6;
        ctx.beginPath();
        ctx.arc(cx + padX + 3, topCy, 2.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        const eqX = cx + padX + 12;
        const eqH = 12;
        for (let i = 0; i < 5; i++) {
          const bh = eqH * (0.28 + (Math.sin(elapsed * 7.8 - i * 1.05) * 0.5 + 0.5) * 0.72);
          ctx.fillStyle = i < 3
            ? 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.65 + hv * 0.3).toFixed(2) + ')'
            : (isDark ? 'rgba(148,163,184,0.45)' : '#94a3b8');
          ctx.beginPath();
          ctx.roundRect(eqX + i * 3.8, topCy + eqH * 0.5 - bh, 2.2, bh, 1);
          ctx.fill();
        }

        ctx.font = '600 ' + Math.max(9.5, cardH * 0.062).toFixed(1) + 'px ' + mono;
        ctx.fillStyle = '#64748b';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('99% ACC', eqX + 25, topCy + 0.5);

        // Top right: WPM odometer pill
        const badgeH = Math.max(26, cardH * 0.19);
        const badgeW = Math.max(76, cardW * 0.205);
        const badgeCx = cx + cardW - padX - badgeW * 0.5;
        ctx.save();
        ctx.translate(badgeCx, topCy);
        ctx.scale(bPop, bPop);
        ctx.fillStyle = isDark
          ? 'rgba(' + ar + ',' + ag + ',' + ab + ',0.18)'
          : 'rgba(' + ar + ',' + ag + ',' + ab + ',0.09)';
        ctx.beginPath();
        ctx.roundRect(-badgeW * 0.5, -badgeH * 0.5, badgeW, badgeH, badgeH * 0.5);
        ctx.fill();

        ctx.strokeStyle = 'rgba(' + ar + ',' + ag + ',' + ab + ',0.22)';
        ctx.lineWidth = 1;
        ctx.stroke();

        // Smooth rolling WPM readout
        const wpmInt = Math.round(curWpm);
        ctx.font = '700 ' + Math.max(13, badgeH * 0.54).toFixed(1) + 'px ' + mono;
        ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
        ctx.textAlign = 'right';
        ctx.fillText(String(wpmInt), badgeW * 0.06, 0.5);

        ctx.font = '700 ' + Math.max(8.5, badgeH * 0.34).toFixed(1) + 'px ' + mono;
        ctx.fillStyle = 'rgb(' + ar + ',' + ag + ',' + ab + ')';
        ctx.textAlign = 'left';
        ctx.fillText('WPM', badgeW * 0.12, 1.5);
        ctx.restore();

        // Center inset typing track
        const boxX = cx + padX;
        const boxY = cy + cardH * 0.39;
        const boxW = cardW - padX * 2;
        const boxH = cardH * 0.34;
        ctx.fillStyle = isDark ? 'rgba(255,255,255,0.04)' : '#f8fafc';
        ctx.beginPath();
        ctx.roundRect(boxX, boxY, boxW, boxH, 11);
        ctx.fill();

        ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(15,23,42,0.045)';
        ctx.lineWidth = 1;
        ctx.stroke();

        const tFS = Math.min(boxW * 0.046, boxH * 0.35, 16);
        const doneStr = SENTENCE.slice(0, cut);
        const restStr = SENTENCE.slice(cut);
        ctx.font = '500 ' + tFS.toFixed(1) + 'px ' + fam;
        const fullW = ctx.measureText(SENTENCE).width;
        const textStartX = boxX + Math.max(14, (boxW - fullW) * 0.5);
        const textCy = boxY + boxH * 0.5;

        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
        ctx.fillText(doneStr, textStartX, textCy + 0.5);
        const doneW = ctx.measureText(doneStr).width;

        ctx.fillStyle = isDark ? '#475569' : '#cbd5e1';
        ctx.fillText(restStr, textStartX + doneW + 1.5, textCy + 0.5);

        // Glowing royal-blue live typing cursor bar
        const curX = textStartX + doneW + 0.5;
        ctx.save();
        ctx.fillStyle = 'rgb(' + ar + ',' + ag + ',' + ab + ')';
        ctx.shadowColor = 'rgba(' + ar + ',' + ag + ',' + ab + ',0.85)';
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.roundRect(curX - 1, textCy - tFS * 0.62, 2.2, tFS * 1.24, 1.1);
        ctx.fill();
        ctx.restore();

        // Bottom full-width slim progress bar
        const trY = cy + cardH * 0.84;
        const trH = Math.max(3, cardH * 0.024);
        ctx.fillStyle = isDark ? 'rgba(255,255,255,0.08)' : '#eef2f7';
        ctx.beginPath();
        ctx.roundRect(boxX, trY, boxW, trH, trH * 0.5);
        ctx.fill();

        const fillW = Math.max(trH * 2, boxW * prog);
        const pg = ctx.createLinearGradient(boxX, 0, boxX + fillW, 0);
        pg.addColorStop(0, 'rgb(' + ar + ',' + ag + ',' + ab + ')');
        pg.addColorStop(1, '#38bdf8');
        ctx.fillStyle = pg;
        ctx.beginPath();
        ctx.roundRect(boxX, trY, fillW, trH, trH * 0.5);
        ctx.fill();
      });
    `,
  },

  // 191. Inline Rename Field
  {
    slug: 'motion-inline-rename',
    section: 'motion',
    group: 'typography',
    titleZh: '内联编辑聚焦条',
    titleEn: 'Inline Rename Field',
    summaryZh: '悬浮极简内联重命名聚焦条，激活时展开蓝光外环、实时键入光标与右侧圆形勾选/取消确认钮。',
    summaryEn: 'Floating inline rename field with blue focus halo, live typing caret, and circular checkmark/cancel actions.',
    tags: ['微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'cycleSec', labelZh: '演示节奏', labelEn: 'Cycle Period', type: 'range', defaultValue: 3.8, min: 1.8, max: 5.5, step: 0.2, unit: 's' },
      { key: 'stiffness', labelZh: '切换刚度', labelEn: 'Spring Stiffness', type: 'range', defaultValue: 300, min: 160, max: 460, step: 20 },
      { key: 'accent', labelZh: '聚焦边框色', labelEn: 'Focus Ring', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
      <div class="ir-scene" id="irCard">
        <canvas class="ir-canvas" id="irCanvas"></canvas>
      </div>
    `,
    css: `
      .ir-scene {
        position: relative;
        width: 100%;
        height: 100%;
        background: #f8f9fb;
        overflow: hidden;
        cursor: pointer;
      }
      [data-theme="dark"] .ir-scene {
        background: #050608;
      }
      .ir-canvas {
        display: block;
        width: 100%;
        height: 100%;
      }
    `,
    js: `
      const card = document.getElementById('irCard');
      const canvas = document.getElementById('irCanvas');
      const ctx = canvas.getContext('2d');

      let cssW = 1, cssH = 1, dpr = 1;
      function resize() {
        const r = canvas.getBoundingClientRect();
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        cssW = Math.max(1, r.width);
        cssH = Math.max(1, r.height);
        canvas.width = Math.round(cssW * dpr);
        canvas.height = Math.round(cssH * dpr);
      }
      resize();
      window.addEventListener('resize', resize);

      function hexToRgb(hex) {
        const h = String(hex || '#2563eb').replace('#', '');
        const n = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16) || 0x2563eb;
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      const OLD_TITLE = 'Q4 Design System';
      const NEW_TITLE = 'Forma v2.4';

      const idle = FORMA.createIdleController(card, 2400);
      const editSp = new FORMA.Spring(0, { stiffness: 300, damping: 24 });
      const hoverSp = new FORMA.Spring(0, { stiffness: 200, damping: 22 });

      let editing = false;
      let displayStr = OLD_TITLE;
      let cycleT = 0;
      let saveHit = { x: 0, y: 0, r: 18 };
      let cancelHit = { x: 0, y: 0, r: 16 };

      function setEdit(v) {
        editing = v;
        editSp.set(editing ? 1 : 0);
      }

      card.addEventListener('pointerenter', () => hoverSp.set(1));
      card.addEventListener('pointerleave', () => hoverSp.set(0));
      card.addEventListener('click', (e) => {
        idle.markInput();
        const r = card.getBoundingClientRect();
        const px = e.clientX - r.left;
        const py = e.clientY - r.top;
        if (editing && Math.hypot(px - saveHit.x, py - saveHit.y) <= saveHit.r) {
          displayStr = NEW_TITLE;
          setEdit(false);
          return;
        }
        if (editing && Math.hypot(px - cancelHit.x, py - cancelHit.y) <= cancelHit.r) {
          displayStr = OLD_TITLE;
          setEdit(false);
          return;
        }
        setEdit(!editing);
        if (editing) displayStr = displayStr === OLD_TITLE ? NEW_TITLE : OLD_TITLE;
      });

      if (FORMA.onUpdate) {
        FORMA.onUpdate(({ params }) => {
          editSp.stiffness = Number(params.stiffness) || 300;
        });
      }

      FORMA.createLoop(({ dt, elapsed }) => {
        if (canvas.width !== Math.round(canvas.getBoundingClientRect().width * dpr)) resize();
        const w = cssW;
        const h = cssH;
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        const period = Number(FORMA.params.cycleSec) || 3.8;
        const [ar, ag, ab] = hexToRgb(FORMA.params.accent || '#2563eb');

        if (idle.idle) {
          cycleT = (cycleT + dt) % (period + 1.4);
          // 0..0.95s: compact view state "Q4 Design System"
          // 0.95..1.85s: expanded focus edit state showing "Q4 Design System|"
          // 1.85..2.75s: typing "Forma v2.4|"
          // 2.75..4.1s: full "Forma v2.4|" focused
          // 4.1..5.2s: saved compact view state "Forma v2.4"
          if (cycleT < 0.95) {
            setEdit(false);
            displayStr = OLD_TITLE;
          } else if (cycleT < 1.85) {
            setEdit(true);
            displayStr = OLD_TITLE;
          } else if (cycleT < 2.75) {
            setEdit(true);
            const u = (cycleT - 1.85) / 0.90;
            const n = Math.max(1, Math.min(NEW_TITLE.length, Math.floor(u * (NEW_TITLE.length + 1))));
            displayStr = NEW_TITLE.slice(0, n);
          } else if (cycleT < 4.10) {
            setEdit(true);
            displayStr = NEW_TITLE;
          } else {
            setEdit(false);
            displayStr = NEW_TITLE;
          }
        }

        const ed = FORMA.clamp(editSp.step(dt), 0, 1.04);
        const eClamped = FORMA.clamp(ed, 0, 1);
        const hv = hoverSp.step(dt);

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const bg = ctx.createRadialGradient(w * 0.5, h * 0.5, 10, w * 0.5, h * 0.5, Math.max(w, h) * 0.72);
        if (isDark) {
          bg.addColorStop(0, '#0d111a');
          bg.addColorStop(1, '#050608');
        } else {
          bg.addColorStop(0, '#fbfcfe');
          bg.addColorStop(1, '#f4f6fa');
        }
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, w, h);

        const viewW = Math.min(w * 0.68, 344);
        const editW = Math.min(w * 0.84, 434);
        const fieldW = viewW + (editW - viewW) * eClamped;
        const fieldH = Math.min(h * 0.25, 52 + eClamped * 10);
        const fx = (w - fieldW) * 0.5;
        const fy = (h - fieldH) * 0.5;
        const rad = 13 + eClamped * 2;
        const cy = fy + fieldH * 0.5;

        // Soft outer royal-blue focus ring halo in edit mode
        if (eClamped > 0.01) {
          ctx.fillStyle = 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.14 * eClamped).toFixed(3) + ')';
          ctx.beginPath();
          ctx.roundRect(fx - 4.5, fy - 4.5, fieldW + 9, fieldH + 9, rad + 4);
          ctx.fill();
        }

        // Field surface
        ctx.save();
        ctx.shadowColor = eClamped > 0.2
          ? 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.14 * eClamped + 0.04).toFixed(3) + ')'
          : (isDark ? 'rgba(0,0,0,0.55)' : 'rgba(15,23,42,0.07)');
        ctx.shadowBlur = 24;
        ctx.shadowOffsetY = 8;
        ctx.fillStyle = isDark ? '#121622' : '#ffffff';
        ctx.beginPath();
        ctx.roundRect(fx, fy, fieldW, fieldH, rad);
        ctx.fill();
        ctx.restore();

        // Border (transitions to crisp blue focus border)
        ctx.strokeStyle = eClamped > 0.1
          ? 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.20 + eClamped * 0.72).toFixed(3) + ')'
          : (isDark ? 'rgba(255,255,255,' + (0.10 + hv * 0.08).toFixed(3) + ')' : 'rgba(15,23,42,' + (0.08 + hv * 0.06).toFixed(3) + ')');
        ctx.lineWidth = 1.2 + eClamped * 0.6;
        ctx.beginPath();
        ctx.roundRect(fx + 0.75, fy + 0.75, fieldW - 1.5, fieldH - 1.5, rad);
        ctx.stroke();

        // Left document icon badge
        const icoS = fieldH * 0.54;
        const icoX = fx + fieldH * 0.22;
        const icoY = cy - icoS * 0.5;
        ctx.fillStyle = eClamped > 0.3
          ? 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.10 + eClamped * 0.04).toFixed(3) + ')'
          : (isDark ? 'rgba(255,255,255,0.07)' : '#f1f5f9');
        ctx.beginPath();
        ctx.roundRect(icoX, icoY, icoS, icoS, 7);
        ctx.fill();

        const icx = icoX + icoS * 0.5;
        ctx.strokeStyle = eClamped > 0.3 ? 'rgb(' + ar + ',' + ag + ',' + ab + ')' : '#64748b';
        ctx.lineWidth = 1.4;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.roundRect(icx - 4.5, cy - 5.5, 9, 11, 1.5);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(icx - 2.4, cy - 1.2); ctx.lineTo(icx + 2.4, cy - 1.2);
        ctx.moveTo(icx - 2.4, cy + 2.0); ctx.lineTo(icx + 1.2, cy + 2.0);
        ctx.stroke();

        // Title text + blinking blue caret
        const fam = '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", system-ui, sans-serif';
        const fs = Math.max(13, fieldH * 0.28);
        const textX = icoX + icoS + 12;
        ctx.font = '600 ' + fs.toFixed(1) + 'px ' + fam;
        ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(displayStr, textX, cy + 0.5);

        if (eClamped > 0.25) {
          const tw = ctx.measureText(displayStr).width;
          const blink = 0.5 + 0.5 * Math.sin(elapsed * 7.2);
          ctx.fillStyle = 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (eClamped * (0.25 + blink * 0.75)).toFixed(3) + ')';
          ctx.fillRect(textX + tw + 2, cy - fs * 0.56, 1.8, fs * 1.12);
        }

        // Right pencil icon (view state)
        const viewA = FORMA.clamp(1 - eClamped * 1.8, 0, 1);
        if (viewA > 0.02) {
          const px = fx + fieldW - fieldH * 0.44;
          ctx.save();
          ctx.globalAlpha = viewA * (0.55 + hv * 0.45);
          ctx.strokeStyle = hv > 0.5 ? 'rgb(' + ar + ',' + ag + ',' + ab + ')' : '#94a3b8';
          ctx.lineWidth = 1.5;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.beginPath();
          ctx.moveTo(px - 4.5, cy + 4.5);
          ctx.lineTo(px + 3.2, cy - 3.2);
          ctx.lineTo(px + 5.2, cy - 1.2);
          ctx.lineTo(px - 2.5, cy + 6.5);
          ctx.closePath();
          ctx.stroke();
          ctx.restore();
        }

        // Right action buttons (edit state: royal-blue check circle + muted cancel X)
        const actA = FORMA.clamp((eClamped - 0.2) / 0.8, 0, 1);
        if (actA > 0.02) {
          const btnR = fieldH * 0.26;
          const cancelCx = fx + fieldW - fieldH * 0.34;
          const saveCx = cancelCx - btnR * 2.15;
          saveHit = { x: saveCx, y: cy, r: btnR * 1.35 };
          cancelHit = { x: cancelCx, y: cy, r: btnR * 1.2 };

          ctx.save();
          ctx.globalAlpha = actA;
          // Royal-blue checkmark confirm circle
          ctx.save();
          ctx.shadowColor = 'rgba(' + ar + ',' + ag + ',' + ab + ',0.42)';
          ctx.shadowBlur = 12;
          const sg = ctx.createLinearGradient(0, cy - btnR, 0, cy + btnR);
          sg.addColorStop(0, 'rgb(' + Math.min(255, ar + 26) + ',' + Math.min(255, ag + 34) + ',' + Math.min(255, ab + 16) + ')');
          sg.addColorStop(1, 'rgb(' + ar + ',' + ag + ',' + ab + ')');
          ctx.fillStyle = sg;
          ctx.beginPath();
          ctx.arc(saveCx, cy, btnR, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();

          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 2;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.beginPath();
          ctx.moveTo(saveCx - btnR * 0.40, cy + btnR * 0.04);
          ctx.lineTo(saveCx - btnR * 0.10, cy + btnR * 0.36);
          ctx.lineTo(saveCx + btnR * 0.44, cy - btnR * 0.30);
          ctx.stroke();

          // Muted cancel X
          const xS = btnR * 0.34;
          ctx.strokeStyle = '#94a3b8';
          ctx.lineWidth = 1.7;
          ctx.beginPath();
          ctx.moveTo(cancelCx - xS, cy - xS); ctx.lineTo(cancelCx + xS, cy + xS);
          ctx.moveTo(cancelCx + xS, cy - xS); ctx.lineTo(cancelCx - xS, cy + xS);
          ctx.stroke();
          ctx.restore();
        }
      });
    `,
  },

  // 192. Elastic Strikethrough Checklist
  {
    slug: 'motion-checklist-strikethrough',
    section: 'motion',
    group: 'typography',
    titleZh: '弹性划掉待办清单卡',
    titleEn: 'Elastic Strikethrough Checklist',
    summaryZh: '3 条极简纯白待办清单卡，勾选瞬间弹出钴蓝圆角方框对勾并横向拉出利落删除线与柔和淡化。',
    summaryEn: 'Clean white minimalist checklist card with cobalt rounded-square checks and elastic horizontal strikethroughs.',
    tags: ['微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'stiffness', labelZh: '划掉刚度', labelEn: 'Strike Spring', type: 'range', defaultValue: 300, min: 150, max: 460, step: 20 },
      { key: 'dimOp', labelZh: '完成淡化', labelEn: 'Done Opacity', type: 'range', defaultValue: 0.44, min: 0.25, max: 0.78, step: 0.05 },
      { key: 'accent', labelZh: '勾选色', labelEn: 'Check Color', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
      <div class="ck-scene" id="ckScene">
        <canvas class="ck-canvas" id="ckCanvas"></canvas>
      </div>
    `,
    css: `
      .ck-scene {
        position: relative;
        width: 100%;
        height: 100%;
        background: #ffffff;
        overflow: hidden;
        cursor: pointer;
      }
      [data-theme="dark"] .ck-scene {
        background: #050608;
      }
      .ck-canvas {
        display: block;
        width: 100%;
        height: 100%;
      }
    `,
    js: `
      const scene = document.getElementById('ckScene');
      const canvas = document.getElementById('ckCanvas');
      const ctx = canvas.getContext('2d');

      let cssW = 1, cssH = 1, dpr = 1;
      function resize() {
        const r = canvas.getBoundingClientRect();
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        cssW = Math.max(1, r.width);
        cssH = Math.max(1, r.height);
        canvas.width = Math.round(cssW * dpr);
        canvas.height = Math.round(cssH * dpr);
      }
      resize();
      window.addEventListener('resize', resize);

      function hexToRgb(hex) {
        const h = String(hex || '#2563eb').replace('#', '');
        const n = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16) || 0x2563eb;
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      const LABELS = ['Audit motion curves', 'Bake Retina MP4s', 'Ship to production'];
      const rows = LABELS.map((label, i) => ({
        label,
        done: i === 0,
        strikeSp: new FORMA.Spring(i === 0 ? 1 : 0, { stiffness: 300, damping: 24 }),
        popSp: new FORMA.Spring(1, { stiffness: 360, damping: 16 }),
        ripple: i === 0 ? 0.35 : 1,
      }));

      const idle = FORMA.createIdleController(scene, 2300);
      const hlSp = new FORMA.Spring(0, { stiffness: 260, damping: 24 });
      const hlOpSp = new FORMA.Spring(0, { stiffness: 220, damping: 22 });

      let hoverRow = -1;
      let activeRow = 0;
      let timer = 0;
      let step = 1;

      function toggleRow(idx, val) {
        const r = rows[idx];
        r.done = typeof val === 'boolean' ? val : !r.done;
        r.strikeSp.set(r.done ? 1 : 0);
        r.popSp.impulse(r.done ? 2.6 : -1.0);
        if (r.done) r.ripple = 0;
        activeRow = idx;
      }

      function getLayout(w, h) {
        const cardW = Math.min(w * 0.72, 366);
        const cardH = Math.min(h * 0.76, cardW * 0.72, 248);
        const cx = (w - cardW) * 0.5;
        const cy = (h - cardH) * 0.5;
        const padY = cardH * 0.08;
        const rowH = (cardH - padY * 2) / 3;
        return { cardW, cardH, cx, cy, padY, rowH };
      }

      scene.addEventListener('pointermove', (e) => {
        const r = scene.getBoundingClientRect();
        const px = e.clientX - r.left;
        const py = e.clientY - r.top;
        const L = getLayout(cssW, cssH);
        if (px >= L.cx - 12 && px <= L.cx + L.cardW + 12 && py >= L.cy && py <= L.cy + L.cardH) {
          const idx = FORMA.clamp(Math.floor((py - (L.cy + L.padY)) / L.rowH), 0, 2);
          hoverRow = idx;
          hlSp.set(idx);
          hlOpSp.set(1);
        } else {
          hoverRow = -1;
          hlOpSp.set(0);
        }
      });
      scene.addEventListener('pointerleave', () => {
        hoverRow = -1;
        hlOpSp.set(0);
      });
      scene.addEventListener('click', (e) => {
        idle.markInput();
        timer = 0;
        const r = scene.getBoundingClientRect();
        const py = e.clientY - r.top;
        const L = getLayout(cssW, cssH);
        const idx = FORMA.clamp(Math.floor((py - (L.cy + L.padY)) / L.rowH), 0, 2);
        toggleRow(idx);
      });

      if (FORMA.onUpdate) {
        FORMA.onUpdate(({ params }) => {
          const st = Number(params.stiffness) || 300;
          rows.forEach((r) => { r.strikeSp.stiffness = st; });
        });
      }

      FORMA.createLoop(({ dt }) => {
        if (canvas.width !== Math.round(canvas.getBoundingClientRect().width * dpr)) resize();
        const w = cssW;
        const h = cssH;
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        const dim = Number(FORMA.params.dimOp) || 0.44;
        const [ar, ag, ab] = hexToRgb(FORMA.params.accent || '#2563eb');

        if (idle.idle) {
          timer += dt;
          if (step === 1 && timer >= 0.9) {
            timer = 0;
            step = 2;
            toggleRow(1, true);
          } else if (step === 2 && timer >= 0.95) {
            timer = 0;
            step = 3;
            toggleRow(2, true);
          } else if (step === 3 && timer >= 1.55) {
            timer = 0;
            step = 1;
            rows[1].done = false; rows[1].strikeSp.set(0);
            rows[2].done = false; rows[2].strikeSp.set(0);
            hlSp.set(0);
            hlOpSp.set(0.5);
          }
        }

        const hlIdx = hlSp.step(dt);
        const hlOp = FORMA.clamp(hlOpSp.step(dt), 0, 1);

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.fillStyle = isDark ? '#050608' : '#ffffff';
        ctx.fillRect(0, 0, w, h);

        const L = getLayout(w, h);
        const rad = Math.min(18, L.cardH * 0.085);

        // Card container
        ctx.save();
        ctx.shadowColor = isDark ? 'rgba(0,0,0,0.62)' : 'rgba(15,23,42,0.085)';
        ctx.shadowBlur = 34;
        ctx.shadowOffsetY = 14;
        ctx.fillStyle = isDark ? '#121622' : '#ffffff';
        ctx.beginPath();
        ctx.roundRect(L.cx, L.cy, L.cardW, L.cardH, rad);
        ctx.fill();
        ctx.restore();

        ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.09)' : 'rgba(15,23,42,0.065)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(L.cx + 0.5, L.cy + 0.5, L.cardW - 1, L.cardH - 1, rad);
        ctx.stroke();

        // Smooth gliding active/hovered row highlight pill
        const padX = L.cardW * 0.055;
        if (hlOp > 0.01) {
          const hy = L.cy + L.padY + hlIdx * L.rowH + 4;
          ctx.fillStyle = isDark
            ? 'rgba(255,255,255,' + (0.065 * hlOp).toFixed(3) + ')'
            : 'rgba(241,245,249,' + (0.95 * hlOp).toFixed(3) + ')';
          ctx.beginPath();
          ctx.roundRect(L.cx + padX * 0.55, hy, L.cardW - padX * 1.1, L.rowH - 8, 10);
          ctx.fill();
        }

        const fam = '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", system-ui, sans-serif';
        const fs = Math.min(L.rowH * 0.255, L.cardW * 0.048, 16);
        const boxS = Math.max(18, L.rowH * 0.34);

        for (let i = 0; i < rows.length; i++) {
          const r = rows[i];
          const s = FORMA.clamp(r.strikeSp.step(dt), 0, 1);
          const p = r.popSp.step(dt);
          if (r.ripple < 1) r.ripple = Math.min(1, r.ripple + dt * 1.7);

          const rowTop = L.cy + L.padY + i * L.rowH;
          const rCy = rowTop + L.rowH * 0.5;

          // Subtle row divider
          if (i < rows.length - 1) {
            ctx.fillStyle = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(15,23,42,0.045)';
            ctx.fillRect(L.cx + padX, rowTop + L.rowH, L.cardW - padX * 2, 1);
          }

          // Checkbox center
          const bx = L.cx + padX + boxS * 0.5 + 4;

          // Expanding confirmation ripple ring on check
          if (r.ripple < 1) {
            ctx.strokeStyle = 'rgba(' + ar + ',' + ag + ',' + ab + ',' + ((1 - r.ripple) * 0.55).toFixed(3) + ')';
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.arc(bx, rCy, boxS * (0.55 + r.ripple * 0.72), 0, Math.PI * 2);
            ctx.stroke();
          }

          // Checkbox square
          ctx.save();
          ctx.translate(bx, rCy);
          ctx.scale(p, p);
          const bRad = boxS * 0.28;

          // Unchecked base
          ctx.fillStyle = isDark ? 'rgba(255,255,255,0.04)' : '#ffffff';
          ctx.strokeStyle = hoverRow === i
            ? 'rgba(' + ar + ',' + ag + ',' + ab + ',0.6)'
            : (isDark ? 'rgba(255,255,255,0.20)' : '#cbd5e1');
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.roundRect(-boxS * 0.5, -boxS * 0.5, boxS, boxS, bRad);
          ctx.fill();
          ctx.stroke();

          // Checked cobalt gradient fill + animated checkmark draw
          if (s > 0.02) {
            ctx.save();
            ctx.globalAlpha = Math.min(1, s * 1.4);
            ctx.shadowColor = 'rgba(' + ar + ',' + ag + ',' + ab + ',0.38)';
            ctx.shadowBlur = 10;
            const bgC = ctx.createLinearGradient(0, -boxS * 0.5, 0, boxS * 0.5);
            bgC.addColorStop(0, 'rgb(' + Math.min(255, ar + 26) + ',' + Math.min(255, ag + 34) + ',' + Math.min(255, ab + 16) + ')');
            bgC.addColorStop(1, 'rgb(' + ar + ',' + ag + ',' + ab + ')');
            ctx.fillStyle = bgC;
            ctx.beginPath();
            ctx.roundRect(-boxS * 0.5, -boxS * 0.5, boxS, boxS, bRad);
            ctx.fill();
            ctx.shadowBlur = 0;

            // Crisp white checkmark
            const ck = FORMA.clamp(s * 1.3, 0, 1);
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 2.2;
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            const x1 = -boxS * 0.24, y1 = boxS * 0.02;
            const x2 = -boxS * 0.06, y2 = boxS * 0.22;
            const x3 = boxS * 0.27, y3 = -boxS * 0.19;
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            if (ck < 0.45) {
              const u = ck / 0.45;
              ctx.lineTo(x1 + (x2 - x1) * u, y1 + (y2 - y1) * u);
            } else {
              const u = (ck - 0.45) / 0.55;
              ctx.lineTo(x2, y2);
              ctx.lineTo(x2 + (x3 - x2) * u, y2 + (y3 - y2) * u);
            }
            ctx.stroke();
            ctx.restore();
          }
          ctx.restore();

          // Row label + elastic horizontal strikethrough
          const tx = bx + boxS * 0.5 + 14;
          const lblAlpha = FORMA.lerp(1, dim, s);
          ctx.font = '550 ' + fs.toFixed(1) + 'px ' + fam;
          ctx.fillStyle = isDark
            ? 'rgba(241,245,249,' + lblAlpha.toFixed(3) + ')'
            : 'rgba(15,23,42,' + lblAlpha.toFixed(3) + ')';
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.fillText(r.label, tx, rCy + 0.5);

          if (s > 0.01) {
            const tw = ctx.measureText(r.label).width;
            ctx.fillStyle = isDark ? 'rgba(148,163,184,0.72)' : '#94a3b8';
            ctx.beginPath();
            ctx.roundRect(tx, rCy - 0.4, tw * s, 1.6, 0.8);
            ctx.fill();
          }
        }
      });
    `,
  },

  // 193. Mechanical Drum Countdown Pill
  {
    slug: 'motion-countdown-flip-pill',
    section: 'motion',
    group: 'typography',
    titleZh: '机械滚轮倒计时胶囊',
    titleEn: 'Mechanical Drum Countdown Pill',
    summaryZh: '深空黑曜石 HH:MM:SS 机械滚轮倒计时胶囊，发光蓝冒号分隔三组数字鼓面，底部冷蓝激光进度线随秒收束。',
    summaryEn: 'Dark obsidian HH:MM:SS rolling-drum countdown capsule with glowing blue colons and shrinking bottom laser line.',
    tags: ['暗黑质感', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'tickRate', labelZh: '计时倍率', labelEn: 'Tick Speed', type: 'range', defaultValue: 1.15, min: 0.5, max: 3.0, step: 0.15, unit: 'x' },
      { key: 'stiffness', labelZh: '滚轮刚度', labelEn: 'Drum Spring', type: 'range', defaultValue: 280, min: 140, max: 460, step: 20 },
      { key: 'accent', labelZh: '冷光色调', labelEn: 'Laser Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="cd-scene" id="cdScene">
        <canvas class="cd-canvas" id="cdCanvas"></canvas>
      </div>
    `,
    css: `
      .cd-scene {
        position: relative;
        width: 100%;
        height: 100%;
        background: #040507;
        overflow: hidden;
        cursor: pointer;
      }
      [data-theme="light"] .cd-scene {
        background: #070a10;
      }
      .cd-canvas {
        display: block;
        width: 100%;
        height: 100%;
      }
    `,
    js: `
      const scene = document.getElementById('cdScene');
      const canvas = document.getElementById('cdCanvas');
      const ctx = canvas.getContext('2d');

      let cssW = 1, cssH = 1, dpr = 1;
      function resize() {
        const r = canvas.getBoundingClientRect();
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        cssW = Math.max(1, r.width);
        cssH = Math.max(1, r.height);
        canvas.width = Math.round(cssW * dpr);
        canvas.height = Math.round(cssH * dpr);
      }
      resize();
      window.addEventListener('resize', resize);

      function hexToRgb(hex) {
        const h = String(hex || '#38bdf8').replace('#', '');
        const n = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16) || 0x38bdf8;
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      const drums = [];
      for (let i = 0; i < 6; i++) {
        drums.push(new FORMA.Spring(0, { stiffness: 210, damping: 20 }));
      }
      const hoverSp = new FORMA.Spring(0, { stiffness: 180, damping: 20 });
      const pulseSp = new FORMA.Spring(0, { stiffness: 220, damping: 16 });

      const START_SEC = 14 * 60 + 58;
      let remaining = START_SEC;
      let accum = 0.45;
      let linePhase = 0.1;

      function applyDigits(sec, snap) {
        const s = Math.max(0, Math.floor(sec));
        const hr = Math.floor(s / 3600) % 24;
        const mn = Math.floor((s % 3600) / 60);
        const sc = s % 60;
        const str = String(hr).padStart(2, '0') + String(mn).padStart(2, '0') + String(sc).padStart(2, '0');
        for (let i = 0; i < 6; i++) {
          const d = Number(str[i]);
          if (snap) drums[i].snap(d);
          else drums[i].set(d);
        }
      }

      applyDigits(remaining, true);

      scene.addEventListener('pointerenter', () => {
        hoverSp.set(1);
        pulseSp.impulse(1.6);
      });
      scene.addEventListener('pointerleave', () => hoverSp.set(0));
      scene.addEventListener('click', () => {
        remaining = remaining > 14 * 60 + 44 ? remaining - 2 : START_SEC;
        applyDigits(remaining, false);
        pulseSp.impulse(3.2);
      });

      if (FORMA.onUpdate) {
        FORMA.onUpdate(({ params }) => {
          const st = Number(params.stiffness) || 280;
          drums.forEach((sp) => { sp.stiffness = st; });
        });
      }

      FORMA.createLoop(({ dt, elapsed }) => {
        if (canvas.width !== Math.round(canvas.getBoundingClientRect().width * dpr)) resize();
        const w = cssW;
        const h = cssH;
        const rate = Number(FORMA.params.tickRate) || 1.15;
        const [ar, ag, ab] = hexToRgb(FORMA.params.accent || '#38bdf8');
        const hv = hoverSp.step(dt);
        const pv = Math.max(0, pulseSp.step(dt));

        const effRate = rate * (1 + hv * 0.35);
        accum += dt * effRate;
        linePhase = (linePhase + dt * 0.28 * effRate) % 1.0;

        if (accum >= 1) {
          const dec = Math.floor(accum);
          accum -= dec;
          remaining = remaining > 14 * 60 + 44 ? remaining - dec : START_SEC;
          applyDigits(remaining, false);
        }

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.fillStyle = '#040507';
        ctx.fillRect(0, 0, w, h);

        const pillW = Math.min(w * 0.72, 392);
        const pillH = Math.min(h * 0.36, pillW * 0.295, 114);
        const px = (w - pillW) * 0.5;
        const py = (h - pillH) * 0.5;
        const rad = Math.min(26, pillH * 0.28);

        // Tight ambient cyan-blue floor halo behind capsule
        const amb = ctx.createRadialGradient(w * 0.5, py + pillH * 0.65, pillH * 0.1, w * 0.5, py + pillH * 0.6, pillW * 0.52);
        const gAlpha = 0.13 + hv * 0.08 + Math.min(0.10, pv * 0.04);
        amb.addColorStop(0, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + gAlpha.toFixed(3) + ')');
        amb.addColorStop(0.55, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (gAlpha * 0.22).toFixed(3) + ')');
        amb.addColorStop(1, 'rgba(' + ar + ',' + ag + ',' + ab + ',0)');
        ctx.fillStyle = amb;
        ctx.fillRect(0, 0, w, h);

        // Capsule housing
        ctx.save();
        ctx.shadowColor = 'rgba(0,0,0,0.82)';
        ctx.shadowBlur = 38;
        ctx.shadowOffsetY = 18;
        const pillG = ctx.createLinearGradient(px, py, px, py + pillH);
        pillG.addColorStop(0, '#161d2b');
        pillG.addColorStop(0.55, '#0c1018');
        pillG.addColorStop(1, '#07090f');
        ctx.fillStyle = pillG;
        ctx.beginPath();
        ctx.roundRect(px, py, pillW, pillH, rad);
        ctx.fill();
        ctx.restore();

        // Crisp metallic rim border
        ctx.strokeStyle = 'rgba(255,255,255,' + (0.11 + hv * 0.07).toFixed(3) + ')';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(px + 0.5, py + 0.5, pillW - 1, pillH - 1, rad);
        ctx.stroke();

        // 3 Recessed Mechanical Pair Wells + 2 Glowing Colons
        const padX = pillW * 0.055;
        const wellH = pillH * 0.62;
        const wellY = py + pillH * 0.14;
        const sepW = pillW * 0.065;
        const wellW = (pillW - padX * 2 - sepW * 2) / 3;
        const digitH = wellH * 0.84;
        const fontSize = Math.min(wellW * 0.44, wellH * 0.58, 38);
        const mono = '"SF Mono", ui-monospace, Menlo, monospace';

        for (let g = 0; g < 3; g++) {
          const wx = px + padX + g * (wellW + sepW);

          // Recessed matte display well
          const wg = ctx.createLinearGradient(wx, wellY, wx, wellY + wellH);
          wg.addColorStop(0, '#1c2436');
          wg.addColorStop(0.5, '#101522');
          wg.addColorStop(1, '#141a28');
          ctx.fillStyle = wg;
          ctx.beginPath();
          ctx.roundRect(wx, wellY, wellW, wellH, 13);
          ctx.fill();

          ctx.strokeStyle = 'rgba(255,255,255,0.08)';
          ctx.lineWidth = 1;
          ctx.stroke();

          // Clip inside well for vertical mechanical drum digits
          ctx.save();
          ctx.beginPath();
          ctx.roundRect(wx + 2, wellY + 2, wellW - 4, wellH - 4, 11);
          ctx.clip();

          ctx.font = '700 ' + fontSize.toFixed(1) + 'px ' + mono;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';

          for (let k = 0; k < 2; k++) {
            const dIdx = g * 2 + k;
            const val = drums[dIdx].step(dt);
            const baseInt = Math.floor(val);
            const frac = val - baseInt;
            const colCx = wx + wellW * (k === 0 ? 0.30 : 0.70);
            const midY = wellY + wellH * 0.51;

            for (let off = -1; off <= 1; off++) {
              const digit = ((baseInt + off) % 10 + 10) % 10;
              const dy = (off - frac) * digitH;
              if (Math.abs(dy) > wellH * 0.95) continue;
              const distNorm = FORMA.clamp(Math.abs(dy) / digitH, 0, 1);
              const alpha = Math.pow(1 - distNorm * 0.85, 1.5);
              ctx.fillStyle = 'rgba(248,250,252,' + alpha.toFixed(3) + ')';
              ctx.fillText(String(digit), colCx, midY + dy);
            }
          }

          // Top & bottom cylindrical shadow fades + faint mid-split seam
          const topFade = ctx.createLinearGradient(0, wellY, 0, wellY + wellH * 0.24);
          topFade.addColorStop(0, 'rgba(6,9,15,0.72)');
          topFade.addColorStop(1, 'rgba(6,9,15,0)');
          ctx.fillStyle = topFade;
          ctx.fillRect(wx, wellY, wellW, wellH * 0.24);

          const botFade = ctx.createLinearGradient(0, wellY + wellH * 0.76, 0, wellY + wellH);
          botFade.addColorStop(0, 'rgba(6,9,15,0)');
          botFade.addColorStop(1, 'rgba(6,9,15,0.72)');
          ctx.fillStyle = botFade;
          ctx.fillRect(wx, wellY + wellH * 0.76, wellW, wellH * 0.24);

          ctx.fillStyle = 'rgba(0,0,0,0.36)';
          ctx.fillRect(wx + 2, wellY + wellH * 0.5, wellW - 4, 1);
          ctx.restore();

          // Glowing cyan colon dots between pairs
          if (g < 2) {
            const sx = wx + wellW + sepW * 0.5;
            const pulseC = 0.65 + 0.35 * Math.sin(elapsed * 4.5 + g * 0.4);
            ctx.save();
            ctx.fillStyle = 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.75 + pulseC * 0.25).toFixed(3) + ')';
            ctx.shadowColor = 'rgba(' + ar + ',' + ag + ',' + ab + ',0.95)';
            ctx.shadowBlur = 12;
            const dotR = Math.max(2.6, pillH * 0.028);
            const dotOff = wellH * 0.16;
            ctx.beginPath();
            ctx.arc(sx, wellY + wellH * 0.5 - dotOff, dotR, 0, Math.PI * 2);
            ctx.arc(sx, wellY + wellH * 0.5 + dotOff, dotR, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
        }

        // Bottom laser countdown progress bar with white-cyan spark flare
        const trX = px + padX + 4;
        const trW = pillW - (padX + 4) * 2;
        const trH = Math.max(2.8, pillH * 0.026);
        const trY = py + pillH - pillH * 0.11;
        ctx.fillStyle = 'rgba(255,255,255,0.07)';
        ctx.beginPath();
        ctx.roundRect(trX, trY, trW, trH, trH * 0.5);
        ctx.fill();

        const barRatio = FORMA.clamp(1 - linePhase * 0.92, 0.08, 1);
        const fillW = trW * barRatio;
        const tipX = trX + fillW;
        const fg = ctx.createLinearGradient(trX, 0, tipX, 0);
        fg.addColorStop(0, '#2563eb');
        fg.addColorStop(1, 'rgb(' + ar + ',' + ag + ',' + ab + ')');
        ctx.save();
        ctx.fillStyle = fg;
        ctx.shadowColor = 'rgba(' + ar + ',' + ag + ',' + ab + ',0.9)';
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.roundRect(trX, trY, fillW, trH, trH * 0.5);
        ctx.fill();

        const fl = ctx.createRadialGradient(tipX, trY + trH * 0.5, 0.5, tipX, trY + trH * 0.5, 14);
        fl.addColorStop(0, 'rgba(255,255,255,0.98)');
        fl.addColorStop(0.42, 'rgba(' + ar + ',' + ag + ',' + ab + ',0.72)');
        fl.addColorStop(1, 'rgba(' + ar + ',' + ag + ',' + ab + ',0)');
        ctx.fillStyle = fl;
        ctx.fillRect(tipX - 15, trY - 8, 30, 18);
        ctx.restore();
      });
    `,
  },

  // 194. Live Font Size Stepper
  {
    slug: 'motion-font-size-stepper',
    section: 'motion',
    group: 'typography',
    titleZh: '字号缩放实时预览条',
    titleEn: 'Live Font Size Stepper',
    summaryZh: '暗夜字体字号标尺仪，中央「Aa」样张伴随基线/帽高标尺与右侧度规实时弹性缩放，底部 −/+ 按钮点亮反馈。',
    summaryEn: 'Dark obsidian Aa typography specimen instrument with live cap-height ruler bracket and glowing − / + stepper.',
    tags: ['暗黑质感', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'minSize', labelZh: '最小字号', labelEn: 'Min Size', type: 'range', defaultValue: 18, min: 14, max: 28, step: 2, unit: 'px' },
      { key: 'maxSize', labelZh: '最大字号', labelEn: 'Max Size', type: 'range', defaultValue: 48, min: 40, max: 58, step: 2, unit: 'px' },
      { key: 'accent', labelZh: '按钮高亮', labelEn: 'Stepper Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="sz-scene" id="szWrap">
        <canvas class="sz-canvas" id="szCanvas"></canvas>
      </div>
    `,
    css: `
      .sz-scene {
        position: relative;
        width: 100%;
        height: 100%;
        background: #050608;
        overflow: hidden;
        cursor: pointer;
      }
      [data-theme="light"] .sz-scene {
        background: #070a10;
      }
      .sz-canvas {
        display: block;
        width: 100%;
        height: 100%;
      }
    `,
    js: `
      const wrap = document.getElementById('szWrap');
      const canvas = document.getElementById('szCanvas');
      const ctx = canvas.getContext('2d');

      let cssW = 1, cssH = 1, dpr = 1;
      function resize() {
        const r = canvas.getBoundingClientRect();
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        cssW = Math.max(1, r.width);
        cssH = Math.max(1, r.height);
        canvas.width = Math.round(cssW * dpr);
        canvas.height = Math.round(cssH * dpr);
      }
      resize();
      window.addEventListener('resize', resize);

      function hexToRgb(hex) {
        const h = String(hex || '#38bdf8').replace('#', '');
        const n = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16) || 0x38bdf8;
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      const idle = FORMA.createIdleController(wrap, 2300);
      const sizeSp = new FORMA.Spring(18, { stiffness: 220, damping: 21 });
      const STEPS = [18, 28, 38, 48];
      let stepIdx = 0;
      let timer = 0;
      let hoverBtn = 0; // -1 = minus, 1 = plus, 0 = none
      let hotBtn = 0;
      let hotT = 0;
      let minusHit = { x: 0, y: 0, r: 22 };
      let plusHit = { x: 0, y: 0, r: 22 };

      function goToSize(px, dir) {
        const mn = Number(FORMA.params.minSize) || 18;
        const mx = Number(FORMA.params.maxSize) || 48;
        sizeSp.set(FORMA.clamp(px, mn, mx));
        hotBtn = dir;
        hotT = 0.55;
      }

      wrap.addEventListener('pointermove', (e) => {
        const r = wrap.getBoundingClientRect();
        const px = e.clientX - r.left;
        const py = e.clientY - r.top;
        if (Math.hypot(px - minusHit.x, py - minusHit.y) <= minusHit.r) hoverBtn = -1;
        else if (Math.hypot(px - plusHit.x, py - plusHit.y) <= plusHit.r) hoverBtn = 1;
        else hoverBtn = 0;
      });
      wrap.addEventListener('pointerleave', () => { hoverBtn = 0; });
      wrap.addEventListener('click', (e) => {
        idle.markInput();
        timer = 0;
        const r = wrap.getBoundingClientRect();
        const px = e.clientX - r.left;
        const py = e.clientY - r.top;
        if (Math.hypot(px - minusHit.x, py - minusHit.y) <= minusHit.r) {
          stepIdx = Math.max(0, stepIdx - 1);
          goToSize(STEPS[stepIdx], -1);
        } else if (Math.hypot(px - plusHit.x, py - plusHit.y) <= plusHit.r) {
          stepIdx = Math.min(STEPS.length - 1, stepIdx + 1);
          goToSize(STEPS[stepIdx], 1);
        } else {
          stepIdx = stepIdx >= STEPS.length - 1 ? 0 : stepIdx + 1;
          goToSize(STEPS[stepIdx], stepIdx === 0 ? -1 : 1);
        }
      });

      FORMA.createLoop(({ dt }) => {
        if (canvas.width !== Math.round(canvas.getBoundingClientRect().width * dpr)) resize();
        const w = cssW;
        const h = cssH;
        const mn = Number(FORMA.params.minSize) || 18;
        const mx = Number(FORMA.params.maxSize) || 48;
        const [ar, ag, ab] = hexToRgb(FORMA.params.accent || '#38bdf8');

        if (idle.idle) {
          timer += dt;
          if (stepIdx < STEPS.length - 1 && timer >= 0.88) {
            timer = 0;
            stepIdx++;
            goToSize(STEPS[stepIdx], 1);
          } else if (stepIdx === STEPS.length - 1 && timer >= 1.55) {
            timer = 0;
            stepIdx = 0;
            goToSize(STEPS[0], -1);
          }
        }

        if (hotT > 0) hotT = Math.max(0, hotT - dt);
        const curSize = sizeSp.step(dt);

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.fillStyle = '#050608';
        ctx.fillRect(0, 0, w, h);

        const cardW = Math.min(w * 0.64, 312);
        const cardH = Math.min(h * 0.70, cardW * 0.74, 224);
        const cx = (w - cardW) * 0.5;
        const cy = (h - cardH) * 0.5;
        const rad = Math.min(18, cardH * 0.09);

        // Card housing
        ctx.save();
        ctx.shadowColor = 'rgba(0,0,0,0.82)';
        ctx.shadowBlur = 34;
        ctx.shadowOffsetY = 14;
        const cardG = ctx.createLinearGradient(cx, cy, cx, cy + cardH);
        cardG.addColorStop(0, '#121722');
        cardG.addColorStop(1, '#080b11');
        ctx.fillStyle = cardG;
        ctx.beginPath();
        ctx.roundRect(cx, cy, cardW, cardH, rad);
        ctx.fill();
        ctx.restore();

        ctx.strokeStyle = 'rgba(255,255,255,0.09)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(cx + 0.5, cy + 0.5, cardW - 1, cardH - 1, rad);
        ctx.stroke();

        // Recessed inner specimen viewport with ultra-subtle dark obsidian sheen
        const pad = cardW * 0.048;
        const specX = cx + pad;
        const specY = cy + pad;
        const specW = cardW - pad * 2;
        const specH = cardH * 0.62;
        const specRad = 12;

        // Solid dark obsidian viewport fill first (avoids unpremultiplied sRGB midpoint tint)
        ctx.fillStyle = '#070a10';
        ctx.beginPath();
        ctx.roundRect(specX, specY, specW, specH, specRad);
        ctx.fill();

        // Ultra-subtle same-hue alpha-only cyan whisper at top center
        const specG = ctx.createRadialGradient(w * 0.5, specY + specH * 0.36, 4, w * 0.5, specY + specH * 0.44, specW * 0.58);
        specG.addColorStop(0, 'rgba(' + ar + ',' + ag + ',' + ab + ',0.06)');
        specG.addColorStop(1, 'rgba(' + ar + ',' + ag + ',' + ab + ',0)');
        ctx.fillStyle = specG;
        ctx.beginPath();
        ctx.roundRect(specX, specY, specW, specH, specRad);
        ctx.fill();

        ctx.strokeStyle = 'rgba(255,255,255,0.065)';
        ctx.lineWidth = 1;
        ctx.stroke();

        // Dynamic cap-height & baseline metric guides + right caliper bracket
        const specCy = specY + specH * 0.47;
        const scaleFactor = Math.min(specH / 128, specW / 276);
        const drawFS = curSize * Math.max(0.85, scaleFactor * 1.06);
        const capH = drawFS * 0.78;
        const topY = specCy - capH * 0.5;
        const botY = specCy + capH * 0.5;
        const guideL = specX + specW * 0.09;
        const guideR = specX + specW * 0.91;

        for (const gy of [topY, botY]) {
          const gl = ctx.createLinearGradient(guideL, 0, guideR, 0);
          gl.addColorStop(0, 'rgba(' + ar + ',' + ag + ',' + ab + ',0)');
          gl.addColorStop(0.16, 'rgba(' + ar + ',' + ag + ',' + ab + ',0.38)');
          gl.addColorStop(0.84, 'rgba(' + ar + ',' + ag + ',' + ab + ',0.38)');
          gl.addColorStop(1, 'rgba(' + ar + ',' + ag + ',' + ab + ',0.45)');
          ctx.fillStyle = gl;
          ctx.fillRect(guideL, gy - 0.5, guideR - guideL, 1);
        }

        // Right-side precision vertical height caliper bracket
        const brX = guideR - 2;
        ctx.strokeStyle = 'rgba(' + ar + ',' + ag + ',' + ab + ',0.58)';
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(brX - 5, topY);
        ctx.lineTo(brX, topY);
        ctx.lineTo(brX, botY);
        ctx.lineTo(brX - 5, botY);
        ctx.stroke();

        // Crisp glowing "Aa" typography specimen
        const fam = '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", system-ui, sans-serif';
        const mono = '"SF Mono", ui-monospace, Menlo, monospace';
        ctx.save();
        ctx.font = '500 ' + drawFS.toFixed(1) + 'px ' + fam;
        ctx.fillStyle = '#f8fafc';
        ctx.shadowColor = 'rgba(' + ar + ',' + ag + ',' + ab + ',0.34)';
        ctx.shadowBlur = 18;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('Aa', w * 0.5, specCy + 1);
        ctx.restore();

        // 4-dot preset pagination bar at bottom of viewport
        const frac = FORMA.clamp((curSize - mn) / Math.max(1, mx - mn), 0, 1);
        const activeDot = Math.round(frac * 3);
        const dotY = specY + specH - 11;
        const dotSpacing = 11;
        const totalDotsW = dotSpacing * 3 + 6;
        let dx = w * 0.5 - totalDotsW * 0.5;
        for (let i = 0; i < 4; i++) {
          const isAct = i === activeDot;
          const dw = isAct ? 12 : 4;
          ctx.save();
          if (isAct) {
            ctx.fillStyle = 'rgb(' + ar + ',' + ag + ',' + ab + ')';
            ctx.shadowColor = 'rgba(' + ar + ',' + ag + ',' + ab + ',0.9)';
            ctx.shadowBlur = 8;
          } else {
            ctx.fillStyle = 'rgba(148,163,184,0.28)';
          }
          ctx.beginPath();
          ctx.roundRect(dx, dotY - 2, dw, 4, 2);
          ctx.fill();
          ctx.restore();
          dx += dw + 6;
        }

        // Bottom Stepper Pill Track (− | 28px | +)
        const barH = cardH * 0.215;
        const barY = specY + specH + (cardH - pad - (specY - cy) - specH - barH) * 0.5;
        const barW = specW * 0.86;
        const barX = (w - barW) * 0.5;
        const barCy = barY + barH * 0.5;

        ctx.fillStyle = '#0f1522';
        ctx.beginPath();
        ctx.roundRect(barX, barY, barW, barH, barH * 0.5);
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.065)';
        ctx.lineWidth = 1;
        ctx.stroke();

        const btnR = barH * 0.36;
        const minusCx = barX + barH * 0.52;
        const plusCx = barX + barW - barH * 0.52;
        minusHit = { x: minusCx, y: barCy, r: btnR * 1.65 };
        plusHit = { x: plusCx, y: barCy, r: btnR * 1.65 };

        const drawStepBtn = (bx, symbol, isHot) => {
          ctx.save();
          if (isHot) {
            ctx.shadowColor = 'rgba(' + ar + ',' + ag + ',' + ab + ',0.72)';
            ctx.shadowBlur = 16;
            const bgB = ctx.createLinearGradient(0, barCy - btnR, 0, barCy + btnR);
            bgB.addColorStop(0, 'rgb(' + Math.min(255, ar + 40) + ',' + Math.min(255, ag + 30) + ',' + Math.min(255, ab + 12) + ')');
            bgB.addColorStop(1, '#2563eb');
            ctx.fillStyle = bgB;
          } else {
            ctx.fillStyle = '#181f2e';
          }
          ctx.beginPath();
          ctx.arc(bx, barCy, btnR, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;

          if (!isHot) {
            ctx.strokeStyle = 'rgba(255,255,255,0.11)';
            ctx.lineWidth = 1;
            ctx.stroke();
          }

          ctx.strokeStyle = isHot ? '#ffffff' : '#cbd5e1';
          ctx.lineWidth = 1.8;
          ctx.lineCap = 'round';
          const arm = btnR * 0.38;
          ctx.beginPath();
          ctx.moveTo(bx - arm, barCy);
          ctx.lineTo(bx + arm, barCy);
          if (symbol === '+') {
            ctx.moveTo(bx, barCy - arm);
            ctx.lineTo(bx, barCy + arm);
          }
          ctx.stroke();
          ctx.restore();
        };

        drawStepBtn(minusCx, '-', hoverBtn === -1 || (hotBtn === -1 && hotT > 0));
        drawStepBtn(plusCx, '+', hoverBtn === 1 || (hotBtn === 1 && hotT > 0));

        // Center tabular size readout (e.g. "28 px")
        const valStr = String(Math.round(curSize));
        const valFS = Math.max(13, barH * 0.38);
        ctx.font = '700 ' + valFS.toFixed(1) + 'px ' + mono;
        ctx.fillStyle = '#f8fafc';
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        ctx.fillText(valStr, w * 0.5 + 4, barCy + 0.5);

        ctx.font = '600 ' + Math.max(10, barH * 0.28).toFixed(1) + 'px ' + mono;
        ctx.fillStyle = 'rgb(' + ar + ',' + ag + ',' + ab + ')';
        ctx.textAlign = 'left';
        ctx.fillText('px', w * 0.5 + 6, barCy + 1.5);
      });
    `,
  },
];
