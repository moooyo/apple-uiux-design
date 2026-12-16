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
        <div class="ww-band" id="wwBand">
          <div class="ww-rail ww-rail-top"></div>
          <div class="ww-rail ww-rail-bot"></div>
          <div class="ww-lens" id="wwLens">
            <div class="ww-lens-top"></div>
            <div class="ww-lens-bot"></div>
          </div>
          <div class="ww-word" id="wwWord">PRECISION</div>
          <div class="ww-ticks" id="wwTicks"></div>
        </div>
      </div>
    `,
    css: `
      .ww-scene {
        position: relative;
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        background: radial-gradient(ellipse 68% 58% at 50% 50%, #ffffff 0%, #f5f7fb 100%);
        cursor: ew-resize;
        overflow: hidden;
      }
      [data-theme="dark"] .ww-scene {
        background: radial-gradient(ellipse 68% 58% at 50% 50%, #10131a 0%, #050608 100%);
      }
      .ww-band {
        position: relative;
        width: fit-content;
        min-width: min(410px, 84vw);
        padding: 0 38px;
        height: 136px;
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
      }
      .ww-rail {
        position: absolute;
        left: 0;
        right: 0;
        height: 1px;
        background: linear-gradient(90deg, transparent 0%, rgba(15, 23, 42, 0.09) 10%, rgba(15, 23, 42, 0.09) 90%, transparent 100%);
        pointer-events: none;
      }
      [data-theme="dark"] .ww-rail {
        background: linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.11) 10%, rgba(255, 255, 255, 0.11) 90%, transparent 100%);
      }
      .ww-rail-top { top: 0; }
      .ww-rail-bot { bottom: 0; }
      .ww-lens {
        position: absolute;
        top: 0;
        bottom: 0;
        left: 0;
        width: 108px;
        background: linear-gradient(90deg,
          transparent 0%,
          color-mix(in srgb, var(--accent) 6%, transparent) 18%,
          color-mix(in srgb, var(--accent) 16%, transparent) 50%,
          color-mix(in srgb, var(--accent) 6%, transparent) 82%,
          transparent 100%);
        pointer-events: none;
        will-change: transform;
      }
      .ww-lens::before {
        content: "";
        position: absolute;
        top: 4px;
        bottom: 4px;
        left: 50%;
        width: 1px;
        background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 32%, transparent), transparent 32%, transparent 68%, color-mix(in srgb, var(--accent) 32%, transparent));
      }
      .ww-lens-top, .ww-lens-bot {
        position: absolute;
        left: 4%;
        right: 4%;
        height: 2px;
        background: linear-gradient(90deg, transparent, var(--accent), transparent);
        box-shadow: 0 0 10px color-mix(in srgb, var(--accent) 70%, transparent);
      }
      .ww-lens-top::after, .ww-lens-bot::after {
        content: "";
        position: absolute;
        left: 50%;
        top: 50%;
        width: 4.5px;
        height: 4.5px;
        margin: -2.25px 0 0 -2.25px;
        border-radius: 50%;
        background: var(--accent);
        box-shadow: 0 0 7px var(--accent);
      }
      .ww-lens-top { top: 0; }
      .ww-lens-bot { bottom: 0; }
      .ww-word {
        position: relative;
        z-index: 2;
        display: inline-flex;
        align-items: baseline;
        justify-content: center;
        font-size: clamp(42px, 7.6vw, 60px);
        letter-spacing: 0.045em;
        line-height: 1;
        color: #0f172a;
      }
      [data-theme="dark"] .ww-word {
        color: #f8fafc;
      }
      .ww-glyph {
        display: inline-block;
        white-space: pre;
        transform-origin: center 65%;
        will-change: transform;
      }
      .ww-ticks {
        position: absolute;
        left: 12px;
        right: 12px;
        bottom: 1px;
        height: 14px;
        display: flex;
        align-items: flex-end;
        justify-content: space-between;
        pointer-events: none;
        z-index: 3;
      }
      .ww-tick {
        width: 1px;
        height: 4px;
        background: rgba(15, 23, 42, 0.14);
        transform-origin: bottom center;
        will-change: transform, opacity;
      }
      [data-theme="dark"] .ww-tick {
        background: rgba(255, 255, 255, 0.16);
      }
      .ww-tick.is-major {
        height: 8px;
      }
    `,
    js: `
      const sceneEl = document.getElementById('wwScene');
      const bandEl = document.getElementById('wwBand');
      const wordEl = document.getElementById('wwWord');
      const lensEl = document.getElementById('wwLens');
      const ticksWrap = document.getElementById('wwTicks');

      const TEXT = 'PRECISION';
      wordEl.textContent = '';
      const glyphs = [];
      for (let i = 0; i < TEXT.length; i++) {
        const sp = document.createElement('span');
        sp.className = 'ww-glyph';
        sp.textContent = TEXT[i];
        wordEl.appendChild(sp);
        glyphs.push(sp);
      }

      const TICK_COUNT = 29;
      const ticks = [];
      for (let i = 0; i < TICK_COUNT; i++) {
        const tk = document.createElement('span');
        tk.className = 'ww-tick' + (i % 4 === 0 ? ' is-major' : '');
        ticksWrap.appendChild(tk);
        ticks.push(tk);
      }

      const idle = FORMA.createIdleController(sceneEl, 1800);
      const lensX = new FORMA.Spring(58, { stiffness: 210, damping: 25 });
      const pulse = new FORMA.Spring(0, { stiffness: 260, damping: 18 });

      function applyAccent() {
        if (FORMA.params.accent) {
          sceneEl.style.setProperty('--accent', String(FORMA.params.accent));
        }
      }
      applyAccent();
      if (FORMA.onUpdate) FORMA.onUpdate(applyAccent);

      sceneEl.addEventListener('pointermove', (e) => {
        const r = bandEl.getBoundingClientRect();
        lensX.set(FORMA.clamp(e.clientX - r.left, 0, r.width));
      });
      sceneEl.addEventListener('click', () => {
        pulse.impulse(2.8);
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const br = bandEl.getBoundingClientRect();
        if (br.width < 10) return;
        const spd = Number(FORMA.params.waveSpeed) || 1.0;
        const rad = Number(FORMA.params.lensRadius) || 82;

        if (idle.idle) {
          // Smooth sinusoidal sweep directly across the word from P to N
          const u = 0.5 - 0.5 * Math.cos(elapsed * 0.92 * spd + 0.15);
          lensX.set(u * (br.width * 0.80) + br.width * 0.10);
        }

        const lx = lensX.step(dt);
        const pBoost = Math.max(0, pulse.step(dt));
        const lensW = Math.max(88, rad * 1.45);
        lensEl.style.width = lensW.toFixed(1) + 'px';
        lensEl.style.transform = 'translate3d(' + (lx - lensW / 2).toFixed(1) + 'px,0,0)';

        const sigma = rad * 0.58;
        const inv2s2 = 1 / (2 * sigma * sigma);
        const accent = String(FORMA.params.accent || '#0ea5e9');
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';

        for (let i = 0; i < glyphs.length; i++) {
          const g = glyphs[i];
          const gr = g.getBoundingClientRect();
          const gx = gr.left - br.left + gr.width * 0.5;
          const d = gx - lx;
          const inf = Math.exp(-d * d * inv2s2);
          const weight = Math.round(280 + inf * 620);
          const stroke = (inf * 1.45).toFixed(2);
          const sc = 1 + inf * (0.065 + pBoost * 0.03);
          g.style.fontWeight = String(weight);
          g.style.fontVariationSettings = '"wght" ' + weight;
          g.style.webkitTextStroke = stroke + 'px currentColor';
          g.style.transform = 'scale(' + sc.toFixed(3) + ')';
          g.style.opacity = (0.86 + inf * 0.14).toFixed(3);
        }

        const tr = ticksWrap.getBoundingClientRect();
        for (let i = 0; i < ticks.length; i++) {
          const tk = ticks[i];
          const tx = (i / (TICK_COUNT - 1)) * tr.width + (tr.left - br.left);
          const d = tx - lx;
          const inf = Math.exp(-d * d / (2 * (rad * 0.55) * (rad * 0.55)));
          tk.style.transform = 'scaleY(' + (1 + inf * 1.45).toFixed(2) + ')';
          tk.style.background = inf > 0.2 ? accent : (isDark ? 'rgba(255,255,255,0.14)' : 'rgba(15,23,42,0.12)');
          tk.style.opacity = (0.28 + inf * 0.72).toFixed(2);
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
      { key: 'holdSec', labelZh: '停留时长', labelEn: 'Hold Time', type: 'range', defaultValue: 1.8, min: 0.8, max: 3.5, step: 0.2, unit: 's' },
      { key: 'accent', labelZh: '环境冷光', labelEn: 'Ambient Glow', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="sf-scene" id="sfScene">
        <div class="sf-glow"></div>
        <div class="sf-housing" id="sfBoard">
          <div class="sf-tray" id="sfCells"></div>
        </div>
      </div>
    `,
    css: `
      .sf-scene {
        position: relative;
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        background: radial-gradient(ellipse 62% 52% at 50% 44%, #0b1018 0%, #040507 100%);
        overflow: hidden;
      }
      [data-theme="light"] .sf-scene {
        background: radial-gradient(ellipse 62% 52% at 50% 44%, #eef2f7 0%, #e2e8f0 100%);
      }
      .sf-glow {
        position: absolute;
        width: 460px;
        height: 210px;
        border-radius: 50%;
        background: radial-gradient(circle, color-mix(in srgb, var(--accent) 16%, transparent) 0%, transparent 72%);
        filter: blur(28px);
        pointer-events: none;
        transform: translateY(-18px);
      }
      .sf-housing {
        position: relative;
        z-index: 2;
        padding: 10px 11px;
        border-radius: 14px;
        background: linear-gradient(180deg, #171b24 0%, #0c0e14 55%, #07080c 100%);
        border: 1px solid rgba(255, 255, 255, 0.09);
        box-shadow:
          0 28px 60px rgba(0, 0, 0, 0.72),
          0 4px 14px rgba(0, 0, 0, 0.55),
          inset 0 1px 0 rgba(255, 255, 255, 0.14),
          inset 0 -1px 0 rgba(0, 0, 0, 0.8);
        cursor: pointer;
      }
      .sf-tray {
        display: grid;
        grid-template-columns: repeat(8, clamp(36px, 6.4vw, 50px));
        gap: 4px;
        padding: 4px;
        border-radius: 9px;
        background: #040507;
        box-shadow: inset 0 2px 6px rgba(0, 0, 0, 0.9);
      }
      .sf-cell {
        position: relative;
        height: clamp(48px, 8.4vw, 66px);
        border-radius: 6px;
        perspective: 320px;
        user-select: none;
      }
      .sf-half {
        position: absolute;
        left: 0;
        right: 0;
        height: 50%;
        overflow: hidden;
        display: flex;
        justify-content: center;
        backface-visibility: hidden;
        -webkit-backface-visibility: hidden;
      }
      .sf-half span {
        position: absolute;
        left: 0;
        right: 0;
        height: 200%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: clamp(22px, 3.8vw, 30px);
        font-weight: 700;
        letter-spacing: 0;
        color: #f8fafc;
        text-shadow: 0 1px 2px rgba(0, 0, 0, 0.65);
      }
      .sf-top-static, .sf-flap-top {
        top: 0;
        border-radius: 6px 6px 1px 1px;
        background: linear-gradient(180deg, #212633 0%, #151923 100%);
        border: 1px solid rgba(255, 255, 255, 0.08);
        border-bottom: none;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.1);
      }
      .sf-top-static span, .sf-flap-top span {
        top: 0;
      }
      .sf-bot-static, .sf-flap-bot {
        bottom: 0;
        border-radius: 1px 1px 6px 6px;
        background: linear-gradient(180deg, #12151d 0%, #191d28 100%);
        border: 1px solid rgba(255, 255, 255, 0.06);
        border-top: none;
        box-shadow: inset 0 4px 8px rgba(0, 0, 0, 0.45);
      }
      .sf-bot-static span, .sf-flap-bot span {
        bottom: 0;
      }
      .sf-flap-top {
        transform-origin: center bottom;
        z-index: 3;
        will-change: transform;
      }
      .sf-flap-bot {
        transform-origin: center top;
        z-index: 4;
        transform: rotateX(90deg);
        will-change: transform;
      }
      .sf-hinge {
        position: absolute;
        left: 0;
        right: 0;
        top: 50%;
        height: 2px;
        margin-top: -1px;
        background: #030406;
        z-index: 6;
        box-shadow: 0 1px 0 rgba(255, 255, 255, 0.08);
      }
      .sf-hinge::before, .sf-hinge::after {
        content: "";
        position: absolute;
        top: -2px;
        width: 2.5px;
        height: 6px;
        border-radius: 1px;
        background: #2b3140;
      }
      .sf-hinge::before { left: 1px; }
      .sf-hinge::after { right: 1px; }
    `,
    js: `
      const scene = document.getElementById('sfScene');
      const board = document.getElementById('sfBoard');
      const cellsWrap = document.getElementById('sfCells');

      const ALPHA = ' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
      const WORDS = ['SHIPPED ', 'CRAFTED ', 'OPTICAL ', 'LAUNCHED'];
      const COLS = 8;

      function applyAccent() {
        if (FORMA.params.accent) {
          scene.style.setProperty('--accent', String(FORMA.params.accent));
        }
      }
      applyAccent();
      if (FORMA.onUpdate) FORMA.onUpdate(applyAccent);

      const cells = [];
      for (let i = 0; i < COLS; i++) {
        const el = document.createElement('div');
        el.className = 'sf-cell mono';
        el.innerHTML =
          '<div class="sf-half sf-top-static"><span> </span></div>' +
          '<div class="sf-half sf-bot-static"><span> </span></div>' +
          '<div class="sf-half sf-flap-top"><span> </span></div>' +
          '<div class="sf-half sf-flap-bot"><span> </span></div>' +
          '<div class="sf-hinge"></div>';
        cellsWrap.appendChild(el);
        cells.push({
          topStatic: el.querySelector('.sf-top-static span'),
          botStatic: el.querySelector('.sf-bot-static span'),
          flapTopEl: el.querySelector('.sf-flap-top'),
          flapTop: el.querySelector('.sf-flap-top span'),
          flapBotEl: el.querySelector('.sf-flap-bot'),
          flapBot: el.querySelector('.sf-flap-bot span'),
          curChar: ' ',
          nextChar: ' ',
          targetChar: ' ',
          queue: [],
          delay: 0,
          flipT: 1,
        });
      }

      const idle = FORMA.createIdleController(board, 2400);
      let wordIdx = 0;
      let holdTimer = 0;

      function snapWord(w) {
        const padded = w.padEnd(COLS, ' ');
        for (let i = 0; i < COLS; i++) {
          const ch = padded[i];
          const c = cells[i];
          c.curChar = ch;
          c.nextChar = ch;
          c.targetChar = ch;
          c.queue = [];
          c.delay = 0;
          c.flipT = 1;
          c.topStatic.textContent = ch;
          c.botStatic.textContent = ch;
          c.flapTop.textContent = ch;
          c.flapBot.textContent = ch;
          c.flapTopEl.style.transform = 'rotateX(0deg)';
          c.flapBotEl.style.transform = 'rotateX(90deg)';
        }
      }

      function transitionTo(idx) {
        wordIdx = ((idx % WORDS.length) + WORDS.length) % WORDS.length;
        const padded = WORDS[wordIdx].padEnd(COLS, ' ');
        for (let i = 0; i < COLS; i++) {
          const c = cells[i];
          const target = padded[i];
          c.targetChar = target;
          c.queue = [];
          if (c.curChar === target && target === ' ') {
            c.delay = 0;
            c.flipT = 1;
            continue;
          }
          const steps = 4 + (i % 3) * 2;
          const startPos = Math.max(1, ALPHA.indexOf(c.curChar));
          for (let s = 1; s < steps; s++) {
            const pick = ALPHA[1 + ((startPos + s * 5 + i * 3) % (ALPHA.length - 1))];
            c.queue.push(pick);
          }
          c.queue.push(target);
          c.delay = i * 0.08;
          c.flipT = 1;
        }
      }

      // Start already displaying SHIPPED cleanly, then cascade to CRAFTED after ~1.0s
      snapWord(WORDS[0]);
      holdTimer = 0.8;

      board.addEventListener('click', () => {
        idle.markInput();
        holdTimer = 0;
        transitionTo(wordIdx + 1);
      });

      FORMA.createLoop(({ dt }) => {
        const rate = Number(FORMA.params.flipRate) || 16;
        const hold = Number(FORMA.params.holdSec) || 1.4;
        const flipSpeed = rate * 0.52;

        let allSettled = true;
        for (let i = 0; i < COLS; i++) {
          const c = cells[i];
          if (c.delay > 0) {
            c.delay -= dt;
            allSettled = false;
            continue;
          }
          if (c.flipT < 1) {
            allSettled = false;
            c.flipT = Math.min(1, c.flipT + dt * flipSpeed);
            if (c.flipT < 0.5) {
              const u = c.flipT * 2;
              const deg = -u * 90;
              c.flapTopEl.style.transform = 'rotateX(' + deg.toFixed(1) + 'deg)';
              c.flapTopEl.style.filter = 'brightness(' + (1 - u * 0.35).toFixed(2) + ')';
              c.flapBotEl.style.transform = 'rotateX(90deg)';
            } else {
              const u = (c.flipT - 0.5) * 2;
              const deg = 90 - u * 90;
              c.flapTopEl.style.transform = 'rotateX(-90deg)';
              c.flapBotEl.style.transform = 'rotateX(' + deg.toFixed(1) + 'deg)';
              c.flapBotEl.style.filter = 'brightness(' + (0.75 + u * 0.25).toFixed(2) + ')';
            }
            if (c.flipT >= 1) {
              c.curChar = c.nextChar;
              c.topStatic.textContent = c.curChar;
              c.botStatic.textContent = c.curChar;
              c.flapTop.textContent = c.curChar;
              c.flapBot.textContent = c.curChar;
              c.flapTopEl.style.transform = 'rotateX(0deg)';
              c.flapTopEl.style.filter = 'brightness(1)';
              c.flapBotEl.style.transform = 'rotateX(90deg)';
              c.flapBotEl.style.filter = 'brightness(1)';
            }
          }
          if (c.flipT >= 1 && c.queue.length > 0) {
            allSettled = false;
            c.nextChar = c.queue.shift();
            c.topStatic.textContent = c.nextChar;
            c.botStatic.textContent = c.curChar;
            c.flapTop.textContent = c.curChar;
            c.flapBot.textContent = c.nextChar;
            c.flapTopEl.style.transform = 'rotateX(0deg)';
            c.flapBotEl.style.transform = 'rotateX(90deg)';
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
    params: [
      { key: 'scrollSpeed', labelZh: '流动速度', labelEn: 'Scroll Speed', type: 'range', defaultValue: 54, min: 20, max: 130, step: 4, unit: 'px/s' },
      { key: 'magnify', labelZh: '折射倍率', labelEn: 'Lens Scale', type: 'range', defaultValue: 1.24, min: 1.06, max: 1.38, step: 0.02, unit: 'x' },
      { key: 'accent', labelZh: '玻璃折射色', labelEn: 'Refraction Tint', type: 'color', defaultValue: '#0284c7' },
    ],
    html: `
      <div class="rm-scene" id="rmFrame">
        <div class="rm-tracks">
          <div class="rm-row rm-row-1"><div class="rm-strip" id="rmBase1"></div></div>
          <div class="rm-row rm-row-2"><div class="rm-strip" id="rmBase2"></div></div>
        </div>
        <div class="rm-pill" id="rmLens">
          <div class="rm-pill-clip">
            <div class="rm-pill-tracks">
              <div class="rm-row rm-row-1 rm-mag-row"><div class="rm-strip" id="rmMag1"></div></div>
              <div class="rm-row rm-row-2 rm-mag-row"><div class="rm-strip" id="rmMag2"></div></div>
            </div>
          </div>
          <div class="rm-pill-spec"></div>
          <div class="rm-pill-rim"></div>
        </div>
      </div>
    `,
    css: `
      .rm-scene {
        position: relative;
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        background: radial-gradient(ellipse 75% 65% at 50% 50%, #ffffff 0%, #f3f6fa 100%);
        overflow: hidden;
        cursor: ew-resize;
      }
      [data-theme="dark"] .rm-scene {
        background: radial-gradient(ellipse 75% 65% at 50% 50%, #10141c 0%, #050608 100%);
      }
      .rm-tracks, .rm-pill-tracks {
        position: relative;
        width: 100%;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .rm-tracks::before, .rm-tracks::after {
        content: "";
        position: absolute;
        left: 0;
        right: 0;
        height: 1px;
        background: linear-gradient(90deg, transparent, rgba(15,23,42,0.06) 20%, rgba(15,23,42,0.06) 80%, transparent);
      }
      .rm-tracks::before { top: -16px; }
      .rm-tracks::after { bottom: -16px; }
      .rm-row {
        position: relative;
        height: 38px;
        overflow: visible;
        display: flex;
        align-items: center;
      }
      .rm-strip {
        position: absolute;
        left: 0;
        white-space: nowrap;
        will-change: transform;
      }
      .rm-row-1 .rm-strip {
        font-size: clamp(24px, 4.1vw, 32px);
        font-weight: 800;
        letter-spacing: 0.03em;
        color: #0f172a;
      }
      .rm-row-2 .rm-strip {
        font-size: clamp(20px, 3.5vw, 27px);
        font-weight: 400;
        letter-spacing: 0.03em;
        color: #1e293b;
      }
      [data-theme="dark"] .rm-row-1 .rm-strip { color: #f8fafc; }
      [data-theme="dark"] .rm-row-2 .rm-strip { color: #cbd5e1; }
      .rm-dot {
        color: var(--accent);
        opacity: 0.72;
        margin: 0 0.25em;
      }
      .rm-pill {
        position: absolute;
        top: 50%;
        left: 0;
        width: clamp(86px, 14.5vw, 112px);
        height: clamp(192px, 44vh, 258px);
        margin-top: calc(clamp(192px, 44vh, 258px) * -0.5);
        border-radius: 999px;
        background: linear-gradient(108deg,
          #ffffff 0%,
          #f2f9ff 38%,
          #e8f5ff 70%,
          #dff0ff 100%);
        box-shadow:
          0 22px 46px rgba(15, 23, 42, 0.16),
          0 6px 18px color-mix(in srgb, var(--accent) 22%, transparent),
          inset 0 2px 4px rgba(255, 255, 255, 0.98),
          inset 0 -6px 14px color-mix(in srgb, var(--accent) 24%, transparent),
          inset 8px 0 14px rgba(255, 255, 255, 0.72),
          inset -8px 0 14px color-mix(in srgb, var(--accent) 20%, transparent);
        will-change: transform;
        z-index: 4;
      }
      [data-theme="dark"] .rm-pill {
        background: linear-gradient(108deg,
          #161d29 0%,
          #101723 50%,
          #0c121c 100%);
        box-shadow:
          0 24px 50px rgba(0, 0, 0, 0.6),
          0 0 26px color-mix(in srgb, var(--accent) 24%, transparent),
          inset 0 1.5px 2px rgba(255, 255, 255, 0.32),
          inset 0 -4px 10px color-mix(in srgb, var(--accent) 28%, transparent);
      }
      .rm-pill-clip {
        position: absolute;
        inset: 3px;
        border-radius: 999px;
        overflow: hidden;
        display: flex;
        align-items: center;
      }
      .rm-mag-row .rm-strip {
        text-shadow:
          -1.6px 0 0 color-mix(in srgb, var(--accent) 46%, transparent),
          1.4px 0 0 rgba(99, 102, 241, 0.25);
        filter: contrast(1.08);
      }
      .rm-pill-spec {
        position: absolute;
        top: 14px;
        bottom: 14px;
        left: 11px;
        width: 24%;
        border-radius: 999px;
        background: linear-gradient(180deg, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.48) 45%, rgba(255,255,255,0.08) 100%);
        filter: blur(2.5px);
        pointer-events: none;
      }
      [data-theme="dark"] .rm-pill-spec {
        background: linear-gradient(180deg, rgba(255,255,255,0.34) 0%, rgba(255,255,255,0.12) 48%, transparent 100%);
      }
      .rm-pill-rim {
        position: absolute;
        inset: 0;
        border-radius: 999px;
        border: 1.5px solid rgba(255, 255, 255, 0.92);
        box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--accent) 24%, transparent);
        pointer-events: none;
      }
      [data-theme="dark"] .rm-pill-rim {
        border-color: rgba(255, 255, 255, 0.24);
      }
    `,
    js: `
      const frame = document.getElementById('rmFrame');
      const base1 = document.getElementById('rmBase1');
      const base2 = document.getElementById('rmBase2');
      const mag1 = document.getElementById('rmMag1');
      const mag2 = document.getElementById('rmMag2');
      const lens = document.getElementById('rmLens');

      function applyAccent() {
        if (FORMA.params.accent) {
          frame.style.setProperty('--accent', String(FORMA.params.accent));
        }
      }
      applyAccent();
      if (FORMA.onUpdate) FORMA.onUpdate(applyAccent);

      const seg1 = 'PURE MOTION <span class="rm-dot">·</span> OPTICAL CRAFT <span class="rm-dot">·</span> ';
      const seg2 = 'ZERO DEPENDENCY <span class="rm-dot">·</span> 60FPS <span class="rm-dot">·</span> ';
      const rep1 = seg1 + seg1 + seg1 + seg1;
      const rep2 = seg2 + seg2 + seg2 + seg2;
      base1.innerHTML = rep1;
      mag1.innerHTML = rep1;
      base2.innerHTML = rep2;
      mag2.innerHTML = rep2;

      const idle = FORMA.createIdleController(frame, 2000);
      const lensPos = new FORMA.Spring(0.5, { stiffness: 190, damping: 24 });
      let off1 = 180;
      let off2 = 90;

      frame.addEventListener('pointermove', (e) => {
        const r = frame.getBoundingClientRect();
        lensPos.set(FORMA.clamp((e.clientX - r.left) / r.width, 0.16, 0.84));
      });
      frame.addEventListener('click', () => {
        off1 += 85;
        off2 += 85;
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const r = frame.getBoundingClientRect();
        if (r.width < 10) return;
        const spd = Number(FORMA.params.scrollSpeed) || 54;
        const mag = Number(FORMA.params.magnify) || 1.24;

        const w1 = (base1.offsetWidth / 4) || 460;
        const w2 = (base2.offsetWidth / 4) || 380;
        // Row 1 scrolls left-to-right; Row 2 scrolls right-to-left
        off1 = (off1 + dt * spd) % w1;
        off2 = (off2 + dt * spd * 0.88) % w2;

        if (idle.idle) {
          lensPos.set(0.5 + Math.sin(elapsed * 0.72) * 0.11);
        }
        const frac = lensPos.step(dt);
        const pillW = lens.offsetWidth || 96;
        const lx = frac * r.width - pillW * 0.5;
        lens.style.transform = 'translate3d(' + lx.toFixed(1) + 'px,0,0)';

        const x1 = -w1 + off1;
        const x2 = -off2;
        base1.style.transform = 'translate3d(' + x1.toFixed(1) + 'px,0,0)';
        base2.style.transform = 'translate3d(' + x2.toFixed(1) + 'px,0,0)';

        // Cylindrical optical magnification centered cleanly inside the pill clip (3px inset)
        const clipInset = 3;
        const clipHalf = (pillW - clipInset * 2) * 0.5;
        const centerInScene = lx + clipInset + clipHalf;
        const scaleX = mag;
        const scaleY = mag * 1.04;
        const mx1 = (x1 - centerInScene) * scaleX + clipHalf;
        const mx2 = (x2 - centerInScene) * scaleX + clipHalf;
        mag1.style.transformOrigin = 'left center';
        mag2.style.transformOrigin = 'left center';
        mag1.style.transform = 'translate3d(' + mx1.toFixed(1) + 'px,0,0) scale(' + scaleX.toFixed(3) + ',' + scaleY.toFixed(3) + ')';
        mag2.style.transform = 'translate3d(' + mx2.toFixed(1) + 'px,0,0) scale(' + scaleX.toFixed(3) + ',' + scaleY.toFixed(3) + ')';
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
        <div class="ls-stage" id="lsStage">
          <div class="ls-line mono" id="lsLine"></div>
          <div class="ls-beam" id="lsBeam">
            <div class="ls-beam-halo"></div>
            <div class="ls-beam-core"></div>
            <div class="ls-beam-flare"></div>
          </div>
        </div>
      </div>
    `,
    css: `
      .ls-scene {
        position: relative;
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        background: #020305;
        cursor: ew-resize;
        overflow: hidden;
      }
      [data-theme="light"] .ls-scene {
        background: #07090e;
      }
      .ls-stage {
        position: relative;
        padding: 58px 26px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }
      .ls-line {
        position: relative;
        z-index: 2;
        font-size: clamp(18px, 3.4vw, 26px);
        font-weight: 600;
        letter-spacing: 0.16em;
        white-space: pre;
        line-height: 1;
      }
      .ls-ch {
        display: inline-block;
        transition: color 70ms linear;
      }
      .ls-ch-clear {
        color: #f8fafc;
        text-shadow: 0 0 10px rgba(255, 255, 255, 0.22);
      }
      .ls-ch-hot {
        color: #e0f2fe;
        text-shadow: 0 0 10px var(--accent), 0 0 22px var(--accent);
      }
      .ls-ch-enc {
        color: rgba(255, 255, 255, 0.16);
      }
      .ls-beam {
        position: absolute;
        top: 0;
        bottom: 0;
        left: 0;
        width: 24px;
        margin-left: -12px;
        pointer-events: none;
        z-index: 4;
        will-change: transform, opacity;
      }
      .ls-beam-halo {
        position: absolute;
        inset: 4% 0;
        background: linear-gradient(180deg,
          transparent 0%,
          color-mix(in srgb, var(--accent) 42%, transparent) 18%,
          color-mix(in srgb, var(--accent) 68%, transparent) 50%,
          color-mix(in srgb, var(--accent) 42%, transparent) 82%,
          transparent 100%);
        filter: blur(7px);
      }
      .ls-beam-core {
        position: absolute;
        top: 2%;
        bottom: 2%;
        left: 50%;
        width: 2px;
        margin-left: -1px;
        background: linear-gradient(180deg,
          transparent 0%,
          var(--accent) 12%,
          #ffffff 50%,
          var(--accent) 88%,
          transparent 100%);
        box-shadow: 0 0 8px var(--accent), 0 0 20px var(--accent);
      }
      .ls-beam-flare {
        position: absolute;
        top: 50%;
        left: 50%;
        width: 10px;
        height: 44px;
        margin: -22px 0 0 -5px;
        border-radius: 999px;
        background: radial-gradient(ellipse, #ffffff 0%, color-mix(in srgb, var(--accent) 80%, transparent) 46%, transparent 78%);
        filter: blur(1.8px);
      }
    `,
    js: `
      const box = document.getElementById('lsBox');
      const stageEl = document.getElementById('lsStage');
      const lineEl = document.getElementById('lsLine');
      const beamEl = document.getElementById('lsBeam');

      const TARGET = 'CRAFTED FOR CLARITY';
      const GLYPHS = 'Ω]\\}<*Λ[#;:{1Δ=:/+^';

      function applyAccent() {
        if (FORMA.params.accent) {
          box.style.setProperty('--accent', String(FORMA.params.accent));
        }
      }
      applyAccent();
      if (FORMA.onUpdate) FORMA.onUpdate(applyAccent);

      const spans = [];
      for (let i = 0; i < TARGET.length; i++) {
        const sp = document.createElement('span');
        sp.className = 'ls-ch ls-ch-enc';
        sp.textContent = TARGET[i] === ' ' ? ' ' : GLYPHS[i % GLYPHS.length];
        lineEl.appendChild(sp);
        spans.push(sp);
      }

      const idle = FORMA.createIdleController(box, 2000);
      const scanSp = new FORMA.Spring(-0.02, { stiffness: 180, damping: 26 });
      // Cycle: 0..0.18 idle cipher with poised beam, 0.18..1.05 cinematic laser sweep, 1.05..1.65 clean hold
      let cycleT = 0.04;
      let frameTick = 0;

      box.addEventListener('pointermove', (e) => {
        const r = lineEl.getBoundingClientRect();
        const p = FORMA.clamp((e.clientX - r.left) / Math.max(1, r.width), -0.04, 1.06);
        scanSp.set(p);
      });
      box.addEventListener('click', () => {
        idle.markInput();
        cycleT = 0.18;
        scanSp.snap(-0.02);
        scanSp.set(1.06);
      });

      FORMA.createLoop(({ dt }) => {
        const spd = Number(FORMA.params.scanSpeed) || 1.0;
        const glow = Number(FORMA.params.beamGlow) || 1.0;

        if (idle.idle) {
          cycleT = (cycleT + dt * 0.30 * spd) % 1.65;
          if (cycleT < 0.18) {
            scanSp.snap(-0.02);
          } else if (cycleT < 1.05) {
            const u = (cycleT - 0.18) / 0.87;
            // Smooth ease-in-out sweep
            const eased = u * u * (3 - 2 * u);
            scanSp.set(-0.02 + eased * 1.08);
          } else {
            scanSp.set(1.08);
          }
        }

        const p = scanSp.step(dt);
        frameTick++;
        const salt = Math.floor(frameTick / 4);
        const cutF = p * TARGET.length;

        for (let i = 0; i < TARGET.length; i++) {
          const sp = spans[i];
          const ch = TARGET[i];
          if (ch === ' ') {
            sp.textContent = ' ';
            sp.className = 'ls-ch ls-ch-clear';
            continue;
          }
          const delta = i - cutF;
          if (delta < -1.1) {
            sp.textContent = ch;
            sp.className = 'ls-ch ls-ch-clear';
          } else if (delta <= 0.75) {
            sp.textContent = delta < 0 ? ch : GLYPHS[(i * 7 + salt) % GLYPHS.length];
            sp.className = 'ls-ch ls-ch-hot';
          } else {
            sp.textContent = GLYPHS[(i * 11 + salt) % GLYPHS.length];
            sp.className = 'ls-ch ls-ch-enc';
          }
        }

        const sr = stageEl.getBoundingClientRect();
        const lr = lineEl.getBoundingClientRect();
        const leftOff = lr.left - sr.left;
        const bx = leftOff + FORMA.clamp(p, -0.02, 1.02) * lr.width;
        const active = p > -0.03 && p < 1.03 ? Math.sin(FORMA.clamp(p, 0, 1) * Math.PI) : 0;
        const beamOp = FORMA.clamp((0.25 + active * 0.95) * glow, 0, 1.25);
        beamEl.style.transform = 'translate3d(' + bx.toFixed(1) + 'px,0,0)';
        beamEl.style.opacity = (p > -0.02 && p < 1.02 ? Math.min(1, beamOp) : 0).toFixed(3);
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
        <div class="gt-stage">
          <div class="gt-word" id="gtWord"></div>
          <div class="gt-shadows" id="gtShadows"></div>
          <div class="gt-baseline"></div>
        </div>
      </div>
    `,
    css: `
      .gt-scene {
        position: relative;
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        background: radial-gradient(ellipse 70% 60% at 50% 52%, #ffffff 0%, #f4f6fa 100%);
        cursor: pointer;
        overflow: hidden;
      }
      [data-theme="dark"] .gt-scene {
        background: radial-gradient(ellipse 70% 60% at 50% 52%, #11131a 0%, #050608 100%);
      }
      .gt-stage {
        position: relative;
        width: min(520px, 88vw);
        height: 220px;
        display: flex;
        align-items: flex-end;
        justify-content: center;
        padding-bottom: 36px;
      }
      .gt-word {
        position: relative;
        z-index: 3;
        display: flex;
        gap: clamp(9px, 1.6vw, 15px);
        font-size: clamp(46px, 8.6vw, 68px);
        font-weight: 800;
        letter-spacing: 0.01em;
        line-height: 0.94;
        color: #111827;
      }
      [data-theme="dark"] .gt-word {
        color: #f8fafc;
      }
      .gt-letter-slot {
        position: relative;
        display: inline-flex;
        flex-direction: column;
        align-items: center;
      }
      .gt-letter {
        display: inline-block;
        transform-origin: center bottom;
        will-change: transform;
      }
      .gt-letter.is-accent {
        color: var(--accent);
      }
      .gt-shadow {
        position: absolute;
        bottom: -7px;
        width: 76%;
        height: 6px;
        border-radius: 50%;
        background: radial-gradient(ellipse, rgba(15, 23, 42, 0.24) 0%, transparent 72%);
        pointer-events: none;
        will-change: transform, opacity;
      }
      [data-theme="dark"] .gt-shadow {
        background: radial-gradient(ellipse, rgba(0, 0, 0, 0.72) 0%, transparent 72%);
      }
      .gt-baseline {
        position: absolute;
        left: 6%;
        right: 6%;
        bottom: 33px;
        height: 1.5px;
        background: linear-gradient(90deg, transparent 0%, color-mix(in srgb, var(--accent) 45%, rgba(15,23,42,0.16)) 20%, color-mix(in srgb, var(--accent) 62%, rgba(15,23,42,0.16)) 50%, color-mix(in srgb, var(--accent) 45%, rgba(15,23,42,0.16)) 80%, transparent 100%);
        z-index: 1;
      }
    `,
    js: `
      const scene = document.getElementById('gtCard');
      const wordEl = document.getElementById('gtWord');
      const WORD = 'GRAVITY';

      function applyAccent() {
        if (FORMA.params.accent) {
          scene.style.setProperty('--accent', String(FORMA.params.accent));
        }
      }
      applyAccent();
      if (FORMA.onUpdate) FORMA.onUpdate(applyAccent);

      const letters = [];
      for (let i = 0; i < WORD.length; i++) {
        const slot = document.createElement('span');
        slot.className = 'gt-letter-slot';
        const el = document.createElement('span');
        el.className = 'gt-letter' + (i === WORD.length - 1 ? ' is-accent' : '');
        el.textContent = WORD[i];
        const sh = document.createElement('span');
        sh.className = 'gt-shadow';
        slot.appendChild(el);
        slot.appendChild(sh);
        wordEl.appendChild(slot);

        const obj = {
          el,
          sh,
          y: -140 - i * 16,
          vy: 0,
          rot: (i % 2 === 0 ? -1 : 1) * (3.2 + (i % 3) * 0.8),
          delay: i * 0.068,
          squash: 0,
        };
        slot.addEventListener('pointerenter', () => {
          obj.vy = -410;
          obj.rot = (Math.random() - 0.5) * 9;
          obj.delay = 0;
        });
        letters.push(obj);
      }

      const idle = FORMA.createIdleController(scene, 2400);
      let restTimer = 0;

      function dropAll() {
        restTimer = 0;
        for (let i = 0; i < letters.length; i++) {
          const l = letters[i];
          l.y = -142 - i * 15;
          l.vy = 0;
          l.rot = (i % 2 === 0 ? -1 : 1) * (3.4 + (i % 3) * 0.8);
          l.delay = i * 0.065;
          l.squash = 0;
        }
      }

      scene.addEventListener('click', () => {
        idle.markInput();
        dropAll();
      });

      FORMA.createLoop(({ dt }) => {
        const g = Number(FORMA.params.gravity) || 1480;
        const e = Number(FORMA.params.bounce) || 0.62;
        let allAtRest = true;

        for (let i = 0; i < letters.length; i++) {
          const l = letters[i];
          if (l.delay > 0) {
            l.delay -= dt;
            allAtRest = false;
          } else {
            l.vy += g * dt;
            l.y += l.vy * dt;
            l.rot *= Math.exp(-dt * 4.5);
            if (l.y > 0) {
              l.y = 0;
              if (Math.abs(l.vy) > 48) {
                l.squash = Math.min(0.28, Math.abs(l.vy) / 1450);
                l.vy = -l.vy * e;
                l.rot *= -0.45;
                allAtRest = false;
              } else {
                l.vy = 0;
                l.rot = 0;
              }
            } else {
              allAtRest = false;
            }
          }
          l.squash = Math.max(0, l.squash - dt * 3.1);
          const sx = 1 + l.squash;
          const sy = 1 / sx;
          l.el.style.transform =
            'translate3d(0,' + l.y.toFixed(2) + 'px,0) rotate(' + l.rot.toFixed(2) + 'deg) scale(' + sx.toFixed(3) + ',' + sy.toFixed(3) + ')';

          const hFrac = FORMA.clamp(1 + l.y / 170, 0.12, 1);
          l.sh.style.transform = 'scaleX(' + (0.45 + hFrac * 0.65 + l.squash * 0.4).toFixed(3) + ')';
          l.sh.style.opacity = (hFrac * 0.85).toFixed(3);
        }

        if (allAtRest && idle.idle) {
          restTimer += dt;
          if (restTimer > 1.15) dropAll();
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
    summaryEn: 'Pure-black minimal SVG cursive calligraphy etched by a star-flared cold-blue laser tip.',
    tags: ['暗黑质感', '光学材质'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'drawSpeed', labelZh: '书写速度', labelEn: 'Draw Speed', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.2, step: 0.1, unit: 'x' },
      { key: 'strokeW', labelZh: '笔锋粗细', labelEn: 'Stroke Width', type: 'range', defaultValue: 1.9, min: 1.2, max: 4.0, step: 0.2, unit: 'px' },
      { key: 'accent', labelZh: '冷光色调', labelEn: 'Laser Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="sig-scene" id="sigCard">
        <div class="sig-ambient"></div>
        <svg class="sig-svg" viewBox="0 0 460 180" fill="none">
          <defs>
            <filter id="sigBloom" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="4.2" result="b1" />
              <feGaussianBlur stdDeviation="1.6" result="b2" />
              <feMerge>
                <feMergeNode in="b1" />
                <feMergeNode in="b2" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="sigTipGlow" x="-140%" y="-140%" width="380%" height="380%">
              <feGaussianBlur stdDeviation="5.5" result="g" />
              <feMerge>
                <feMergeNode in="g" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <!-- Faint unetched calligraphic guide ("forma.") -->
          <path id="sigGhost"
            d="M 86,104 C 102,84 118,52 121,36 C 123,26 112,26 107,44 C 100,70 92,116 86,136 C 82,149 74,148 79,134 C 86,115 103,97 124,89 C 134,85 144,81 154,83 C 164,86 165,101 154,107 C 143,112 132,105 135,94 C 138,84 150,80 160,86 C 168,91 176,88 184,79 C 188,74 193,76 190,85 C 187,95 184,106 192,107 C 201,108 212,92 220,82 C 225,76 231,79 227,91 C 224,100 221,107 226,107 C 232,107 244,84 253,80 C 260,77 265,82 261,94 C 258,102 256,107 261,107 C 268,107 280,83 290,80 C 297,78 302,84 297,96 C 293,106 300,109 312,100 C 324,91 337,79 351,81 C 361,83 363,95 354,104 C 345,112 332,109 332,98 C 332,88 343,79 355,81 C 363,82 365,91 360,101 C 356,109 367,109 378,99"
            stroke="rgba(148, 197, 255, 0.065)" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" />
          <!-- Cold-blue outer glow layer -->
          <path id="sigGlowPath"
            d="M 86,104 C 102,84 118,52 121,36 C 123,26 112,26 107,44 C 100,70 92,116 86,136 C 82,149 74,148 79,134 C 86,115 103,97 124,89 C 134,85 144,81 154,83 C 164,86 165,101 154,107 C 143,112 132,105 135,94 C 138,84 150,80 160,86 C 168,91 176,88 184,79 C 188,74 193,76 190,85 C 187,95 184,106 192,107 C 201,108 212,92 220,82 C 225,76 231,79 227,91 C 224,100 221,107 226,107 C 232,107 244,84 253,80 C 260,77 265,82 261,94 C 258,102 256,107 261,107 C 268,107 280,83 290,80 C 297,78 302,84 297,96 C 293,106 300,109 312,100 C 324,91 337,79 351,81 C 361,83 363,95 354,104 C 345,112 332,109 332,98 C 332,88 343,79 355,81 C 363,82 365,91 360,101 C 356,109 367,109 378,99"
            stroke="var(--accent)" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.58" filter="url(#sigBloom)" />
          <!-- Crisp icy-white core -->
          <path id="sigPath"
            d="M 86,104 C 102,84 118,52 121,36 C 123,26 112,26 107,44 C 100,70 92,116 86,136 C 82,149 74,148 79,134 C 86,115 103,97 124,89 C 134,85 144,81 154,83 C 164,86 165,101 154,107 C 143,112 132,105 135,94 C 138,84 150,80 160,86 C 168,91 176,88 184,79 C 188,74 193,76 190,85 C 187,95 184,106 192,107 C 201,108 212,92 220,82 C 225,76 231,79 227,91 C 224,100 221,107 226,107 C 232,107 244,84 253,80 C 260,77 265,82 261,94 C 258,102 256,107 261,107 C 268,107 280,83 290,80 C 297,78 302,84 297,96 C 293,106 300,109 312,100 C 324,91 337,79 351,81 C 361,83 363,95 354,104 C 345,112 332,109 332,98 C 332,88 343,79 355,81 C 363,82 365,91 360,101 C 356,109 367,109 378,99"
            stroke="#e0f2fe" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" />
          <!-- Trailing period -->
          <circle id="sigIDot" cx="0" cy="0" r="0" fill="none" opacity="0" />
          <circle id="sigPeriod" cx="390" cy="104" r="2.2" fill="#e0f2fe" opacity="0" filter="url(#sigBloom)" />
          <!-- Optical pinpoint plasma laser tip -->
          <g id="sigTipGroup" opacity="0">
            <circle cx="0" cy="0" r="13" fill="var(--accent)" opacity="0.32" filter="url(#sigTipGlow)" />
            <circle cx="0" cy="0" r="5.5" fill="var(--accent)" opacity="0.72" filter="url(#sigTipGlow)" />
            <circle cx="0" cy="0" r="2.4" fill="#ffffff" />
          </g>
        </svg>
      </div>
    `,
    css: `
      .sig-scene {
        position: relative;
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        background: #020305;
        overflow: hidden;
        cursor: pointer;
      }
      [data-theme="light"] .sig-scene {
        background: #070a10;
      }
      .sig-ambient {
        position: absolute;
        width: 520px;
        height: 240px;
        border-radius: 50%;
        background: radial-gradient(circle, color-mix(in srgb, var(--accent) 9%, transparent) 0%, transparent 72%);
        filter: blur(42px);
        pointer-events: none;
      }
      .sig-svg {
        position: relative;
        z-index: 2;
        width: min(460px, 88vw);
        height: auto;
        overflow: visible;
      }
    `,
    js: `
      const card = document.getElementById('sigCard');
      const path = document.getElementById('sigPath');
      const glowPath = document.getElementById('sigGlowPath');
      const tipGroup = document.getElementById('sigTipGroup');
      const iDot = document.getElementById('sigIDot');
      const periodDot = document.getElementById('sigPeriod');

      function applyAccent() {
        if (FORMA.params.accent) {
          card.style.setProperty('--accent', String(FORMA.params.accent));
        }
      }
      applyAccent();
      if (FORMA.onUpdate) FORMA.onUpdate(applyAccent);

      const totalLen = path.getTotalLength();
      path.setAttribute('stroke-dasharray', totalLen.toFixed(1));
      glowPath.setAttribute('stroke-dasharray', totalLen.toFixed(1));

      let progress = 0.04;
      let hold = 0;

      card.addEventListener('click', () => {
        progress = 0;
        hold = 0;
      });
      card.addEventListener('pointermove', (e) => {
        if (e.buttons > 0) {
          const r = card.getBoundingClientRect();
          progress = FORMA.clamp((e.clientX - r.left) / r.width, 0.01, 1);
          hold = 0;
        }
      });

      FORMA.createLoop(({ dt }) => {
        const spd = Number(FORMA.params.drawSpeed) || 1.0;
        const sw = Number(FORMA.params.strokeW) || 1.9;
        path.setAttribute('stroke-width', sw.toFixed(1));
        glowPath.setAttribute('stroke-width', (sw * 1.95).toFixed(1));

        if (progress < 1) {
          progress = Math.min(1, progress + dt * 0.36 * spd);
        } else {
          hold += dt;
          if (hold > 2.1) {
            progress = 0;
            hold = 0;
          }
        }

        const drawn = progress * totalLen;
        const offset = (totalLen - drawn).toFixed(2);
        path.setAttribute('stroke-dashoffset', offset);
        glowPath.setAttribute('stroke-dashoffset', offset);

        const pt = path.getPointAtLength(Math.min(totalLen, drawn));
        tipGroup.setAttribute('transform', 'translate(' + pt.x.toFixed(1) + ',' + pt.y.toFixed(1) + ')');

        const tipOp = progress < 0.992 ? 1 : Math.max(0, 1 - hold * 2.6);
        tipGroup.setAttribute('opacity', tipOp.toFixed(3));

        // Reveal i-dot after passing the 'i' stroke (~26%) and trailing period right at end (~98%)
        const iOp = FORMA.clamp((progress - 0.28) / 0.06, 0, 1);
        iDot.setAttribute('opacity', iOp.toFixed(3));
        const pOp = progress >= 0.985 ? FORMA.clamp((progress - 0.985) / 0.015 + hold * 4, 0, 1) : 0;
        periodDot.setAttribute('opacity', pOp.toFixed(3));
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
    summaryEn: 'Minimal editorial card with a cobalt silk bookmark ribbon latching downward on a damped spring with satin sheen.',
    tags: ['微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'pullDepth', labelZh: '下拉深度', labelEn: 'Latch Depth', type: 'range', defaultValue: 96, min: 64, max: 118, step: 4, unit: 'px' },
      { key: 'stiffness', labelZh: '锁止刚度', labelEn: 'Spring Stiffness', type: 'range', defaultValue: 260, min: 150, max: 420, step: 20 },
      { key: 'accent', labelZh: '丝带色彩', labelEn: 'Silk Color', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
      <div class="bm-scene" id="bmScene">
        <div class="bm-card" id="bmCard">
          <div class="bm-clasp"></div>
          <div class="bm-ribbon-slot" id="bmSlot">
            <div class="bm-target-ring" id="bmRing"></div>
            <div class="bm-ribbon" id="bmRibbon">
              <div class="bm-sheen" id="bmSheen"></div>
              <div class="bm-eyelet"></div>
            </div>
          </div>
          <div class="bm-skel">
            <div class="bm-kicker-row">
              <span class="bm-pin-dot" id="bmDot"></span>
              <span class="bm-bar bm-bar-xs"></span>
            </div>
            <div class="bm-bar bm-bar-title"></div>
            <div class="bm-bar bm-bar-l1"></div>
            <div class="bm-bar bm-bar-l2"></div>
            <div class="bm-bar bm-bar-l3"></div>
            <div class="bm-bar bm-bar-l4"></div>
            <div class="bm-bar bm-bar-foot"></div>
          </div>
        </div>
      </div>
    `,
    css: `
      .bm-scene {
        position: relative;
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        background: radial-gradient(ellipse 70% 60% at 50% 50%, #ffffff 0%, #f6f8fc 100%);
        overflow: hidden;
      }
      [data-theme="dark"] .bm-scene {
        background: radial-gradient(ellipse 70% 60% at 50% 50%, #10131c 0%, #050608 100%);
      }
      .bm-card {
        position: relative;
        width: min(316px, 82vw);
        height: 196px;
        padding: 26px 26px 22px;
        border-radius: 20px;
        background: #ffffff;
        border: 1px solid rgba(15, 23, 42, 0.06);
        box-shadow: 0 22px 48px rgba(15, 23, 42, 0.08), 0 4px 12px rgba(15, 23, 42, 0.04);
        cursor: pointer;
      }
      [data-theme="dark"] .bm-card {
        background: #13161f;
        border-color: rgba(255, 255, 255, 0.09);
        box-shadow: 0 24px 52px rgba(0, 0, 0, 0.55);
      }
      .bm-clasp {
        position: absolute;
        top: -3px;
        right: 32px;
        width: 38px;
        height: 6px;
        border-radius: 3px;
        background: color-mix(in srgb, var(--accent) 56%, #0b1636);
        box-shadow: 0 2px 5px rgba(15, 23, 42, 0.25);
        z-index: 6;
      }
      .bm-ribbon-slot {
        position: absolute;
        top: 0;
        right: 35px;
        width: 32px;
        height: 170px;
        overflow: hidden;
        cursor: grab;
        touch-action: none;
        z-index: 4;
      }
      .bm-ribbon-slot:active { cursor: grabbing; }
      .bm-target-ring {
        position: absolute;
        top: 94px;
        left: 50%;
        width: 14px;
        height: 14px;
        margin-left: -7px;
        border-radius: 50%;
        border: 1.5px solid rgba(15, 23, 42, 0.08);
        pointer-events: none;
        transition: opacity 220ms ease;
      }
      [data-theme="dark"] .bm-target-ring {
        border-color: rgba(255, 255, 255, 0.12);
      }
      .bm-ribbon {
        position: absolute;
        top: -102px;
        left: 0;
        width: 32px;
        height: 142px;
        background: linear-gradient(180deg,
          color-mix(in srgb, var(--accent) 82%, #0a1b4d) 0%,
          var(--accent) 44%,
          color-mix(in srgb, var(--accent) 92%, #3b82f6) 100%);
        clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 89%, 0 100%);
        filter: drop-shadow(0 8px 12px color-mix(in srgb, var(--accent) 34%, transparent));
        display: flex;
        align-items: flex-end;
        justify-content: center;
        padding-bottom: 20px;
        will-change: transform;
      }
      .bm-sheen {
        position: absolute;
        inset: 0;
        background: linear-gradient(155deg,
          transparent 18%,
          rgba(255, 255, 255, 0.42) 48%,
          rgba(255, 255, 255, 0.12) 60%,
          transparent 76%);
        pointer-events: none;
        will-change: transform, opacity;
      }
      .bm-eyelet {
        position: relative;
        z-index: 2;
        width: 9px;
        height: 9px;
        border-radius: 50%;
        border: 2px solid rgba(255, 255, 255, 0.92);
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
      }
      .bm-skel {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        padding-right: 60px;
      }
      .bm-kicker-row {
        display: flex;
        align-items: center;
        gap: 6px;
        margin-bottom: 14px;
      }
      .bm-pin-dot {
        width: 5px;
        height: 5px;
        border-radius: 50%;
        background: var(--accent);
        box-shadow: 0 0 8px color-mix(in srgb, var(--accent) 65%, transparent);
        opacity: 0;
        transform: scale(0.4);
        transition: opacity 240ms ease, transform 280ms cubic-bezier(0.22, 1, 0.36, 1);
      }
      .bm-pin-dot.is-on {
        opacity: 1;
        transform: scale(1);
      }
      .bm-bar {
        border-radius: 99px;
        background: #e9edf4;
      }
      [data-theme="dark"] .bm-bar {
        background: rgba(255, 255, 255, 0.08);
      }
      .bm-bar-xs {
        width: 34px;
        height: 6px;
        background: #e2e8f0;
        transition: background-color 240ms ease;
      }
      .bm-card.is-saved .bm-bar-xs {
        background: color-mix(in srgb, var(--accent) 22%, #e2e8f0);
      }
      .bm-bar-title {
        width: 82%;
        height: 9px;
        background: #cbd5e1;
        margin-bottom: 14px;
      }
      [data-theme="dark"] .bm-bar-title {
        background: rgba(255, 255, 255, 0.18);
      }
      .bm-bar-l1 { width: 92%; height: 6px; margin-bottom: 10px; }
      .bm-bar-l2 { width: 80%; height: 6px; margin-bottom: 10px; }
      .bm-bar-l3 { width: 88%; height: 6px; margin-bottom: 10px; }
      .bm-bar-l4 { width: 64%; height: 6px; margin-bottom: 22px; }
      .bm-bar-foot { width: 32%; height: 5px; opacity: 0.7; }
    `,
    js: `
      const scene = document.getElementById('bmScene');
      const card = document.getElementById('bmCard');
      const slot = document.getElementById('bmSlot');
      const ribbon = document.getElementById('bmRibbon');
      const sheen = document.getElementById('bmSheen');
      const dot = document.getElementById('bmDot');
      const ring = document.getElementById('bmRing');

      function applyAccent() {
        if (FORMA.params.accent) {
          scene.style.setProperty('--accent', String(FORMA.params.accent));
        }
      }
      applyAccent();

      const idle = FORMA.createIdleController(card, 2600);
      const ySp = new FORMA.Spring(0, { stiffness: 260, damping: 18 });
      let saved = false;
      let dragging = false;
      let startY = 0;
      let timer = 0;
      let sheenPhase = 0;
      let autoPhase = 0;

      function setSaved(val) {
        saved = val;
        const depth = Number(FORMA.params.pullDepth) || 96;
        ySp.set(saved ? depth : 0);
        dot.classList.toggle('is-on', saved);
        card.classList.toggle('is-saved', saved);
        ring.style.opacity = saved ? '0' : '1';
        if (saved) sheenPhase = 0.01;
      }

      slot.addEventListener('pointerdown', (e) => {
        e.stopPropagation();
        dragging = true;
        startY = e.clientY;
        slot.setPointerCapture(e.pointerId);
      });
      slot.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const depth = Number(FORMA.params.pullDepth) || 96;
        const dy = e.clientY - startY;
        ySp.snap(FORMA.clamp((saved ? depth : 0) + dy, 0, depth + 12));
      });
      slot.addEventListener('pointerup', (e) => {
        if (!dragging) return;
        e.stopPropagation();
        dragging = false;
        const depth = Number(FORMA.params.pullDepth) || 96;
        setSaved(ySp.value > depth * 0.42);
      });
      card.addEventListener('click', () => {
        idle.markInput();
        timer = 0;
        setSaved(!saved);
      });

      if (FORMA.onUpdate) {
        FORMA.onUpdate(({ params }) => {
          applyAccent();
          ySp.stiffness = Number(params.stiffness) || 260;
          if (saved) ySp.set(Number(params.pullDepth) || 96);
        });
      }

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle && !dragging) {
          timer += dt;
          if (autoPhase === 0 && timer > 1.25) {
            autoPhase = 1;
            timer = 0;
            setSaved(true);
          } else if (autoPhase === 1 && timer > 3.6) {
            autoPhase = 2;
            timer = 0;
            setSaved(false);
          } else if (autoPhase === 2 && timer > 1.35) {
            autoPhase = 1;
            timer = 0;
            setSaved(true);
          }
        }
        const y = ySp.step(dt);
        ribbon.style.transform = 'translate3d(0,' + y.toFixed(1) + 'px,0)';

        if (saved) {
          sheenPhase = (sheenPhase + dt * 0.55) % 1.4;
          const sy = -70 + Math.min(1, sheenPhase) * 150;
          const op = Math.sin(FORMA.clamp(sheenPhase, 0, 1) * Math.PI);
          sheen.style.transform = 'translate3d(0,' + sy.toFixed(1) + 'px,0)';
          sheen.style.opacity = (0.25 + op * 0.75).toFixed(2);
        } else {
          sheen.style.opacity = '0.2';
          sheen.style.transform = 'translate3d(0,-30px,0)';
        }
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
        <div class="wg-pill" id="wgCard">
          <div class="wg-ring-glow" id="wgGlow"></div>
          <div class="wg-left">
            <div class="wg-kicker mono"><span class="wg-dot"></span>DAILY GOAL</div>
            <div class="wg-count tabular"><span id="wgCur">1,080</span> <span class="wg-of">/ <span id="wgGoal">1,500</span> words</span></div>
            <div class="wg-bar-track"><div class="wg-bar-fill" id="wgBar"></div></div>
          </div>
          <div class="wg-ring-wrap" id="wgRingWrap">
            <svg viewBox="0 0 68 68" width="64" height="64">
              <defs>
                <filter id="wgBloom" x="-40%" y="-40%" width="180%" height="180%">
                  <feGaussianBlur stdDeviation="3" result="b" />
                  <feMerge>
                    <feMergeNode in="b" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              <circle cx="34" cy="34" r="27" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="4" />
              <circle id="wgArc" cx="34" cy="34" r="27" fill="none" stroke="var(--accent)" stroke-width="4.2" stroke-linecap="round" transform="rotate(-90 34 34)" stroke-dasharray="169.65" stroke-dashoffset="48" filter="url(#wgBloom)" />
            </svg>
            <div class="wg-pct mono" id="wgPct">72%</div>
          </div>
        </div>
      </div>
    `,
    css: `
      .wg-scene {
        position: relative;
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        background: #020305;
        overflow: hidden;
      }
      [data-theme="light"] .wg-scene {
        background: #080b11;
      }
      .wg-pill {
        position: relative;
        width: min(378px, 88vw);
        height: 92px;
        padding: 0 18px 0 28px;
        border-radius: 999px;
        background: linear-gradient(180deg, #131722 0%, #0b0e15 100%);
        border: 1px solid rgba(255, 255, 255, 0.09);
        box-shadow: 0 24px 54px rgba(0, 0, 0, 0.72), inset 0 1px 0 rgba(255, 255, 255, 0.08);
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        cursor: pointer;
      }
      .wg-ring-glow {
        position: absolute;
        right: 6px;
        top: 50%;
        width: 96px;
        height: 96px;
        margin-top: -48px;
        border-radius: 50%;
        background: radial-gradient(circle, color-mix(in srgb, var(--accent) 32%, transparent) 0%, transparent 72%);
        filter: blur(14px);
        pointer-events: none;
        will-change: opacity, transform;
      }
      .wg-left {
        position: relative;
        z-index: 2;
        flex: 1;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      .wg-kicker {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-size: 9.5px;
        letter-spacing: 0.14em;
        color: #64748b;
      }
      .wg-dot {
        width: 5px;
        height: 5px;
        border-radius: 50%;
        background: var(--accent);
        box-shadow: 0 0 8px var(--accent);
      }
      .wg-count {
        font-size: 25px;
        font-weight: 700;
        color: #f8fafc;
        letter-spacing: -0.025em;
        line-height: 1.1;
      }
      .wg-of {
        font-size: 12px;
        font-weight: 500;
        color: #64748b;
        letter-spacing: 0;
      }
      .wg-bar-track {
        margin-top: 5px;
        width: 100%;
        max-width: 190px;
        height: 3px;
        border-radius: 99px;
        background: rgba(255, 255, 255, 0.08);
        overflow: hidden;
      }
      .wg-bar-fill {
        height: 100%;
        width: 72%;
        border-radius: 99px;
        background: linear-gradient(90deg, color-mix(in srgb, var(--accent) 65%, #2563eb), var(--accent));
        box-shadow: 0 0 10px color-mix(in srgb, var(--accent) 70%, transparent);
        will-change: width;
      }
      .wg-ring-wrap {
        position: relative;
        z-index: 2;
        width: 64px;
        height: 64px;
        flex: 0 0 64px;
        display: flex;
        align-items: center;
        justify-content: center;
        will-change: transform;
      }
      .wg-pct {
        position: absolute;
        font-size: 12.5px;
        font-weight: 700;
        color: #f1f5f9;
      }
    `,
    js: `
      const scene = document.getElementById('wgScene');
      const card = document.getElementById('wgCard');
      const ringWrap = document.getElementById('wgRingWrap');
      const glow = document.getElementById('wgGlow');
      const arc = document.getElementById('wgArc');
      const bar = document.getElementById('wgBar');
      const pctEl = document.getElementById('wgPct');
      const curEl = document.getElementById('wgCur');
      const goalEl = document.getElementById('wgGoal');

      function applyAccent() {
        if (FORMA.params.accent) {
          scene.style.setProperty('--accent', String(FORMA.params.accent));
        }
      }
      applyAccent();
      if (FORMA.onUpdate) FORMA.onUpdate(applyAccent);

      const CIRC = 2 * Math.PI * 27;
      const pulseSp = new FORMA.Spring(1, { stiffness: 320, damping: 17 });
      const fmt = (n) => Math.round(n).toLocaleString('en-US');

      let words = 1040;
      let celebrated = false;
      let holdDone = 0;

      card.addEventListener('click', () => {
        const goal = Number(FORMA.params.goalWords) || 1500;
        if (words >= goal) {
          words = Math.round(goal * 0.62);
          celebrated = false;
          holdDone = 0;
        } else {
          words = Math.min(goal, words + Math.round(goal * 0.14));
          pulseSp.impulse(1.6);
        }
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const goal = Number(FORMA.params.goalWords) || 1500;
        const pace = Number(FORMA.params.typingPace) || 1.0;
        goalEl.textContent = fmt(goal);

        if (words < goal) {
          // Natural bursty writing cadence
          const burst = 0.55 + 0.75 * Math.max(0, Math.sin(elapsed * 2.9));
          words = Math.min(goal, words + dt * (goal * 0.13) * pace * burst);
        } else {
          if (!celebrated) {
            celebrated = true;
            pulseSp.impulse(2.8);
          }
          holdDone += dt;
          if (holdDone > 2.0) {
            words = Math.round(goal * 0.64);
            celebrated = false;
            holdDone = 0;
          }
        }

        const ratio = FORMA.clamp(words / goal, 0, 1);
        arc.setAttribute('stroke-dashoffset', (CIRC * (1 - ratio)).toFixed(2));
        bar.style.width = (ratio * 100).toFixed(1) + '%';
        pctEl.textContent = Math.round(ratio * 100) + '%';
        curEl.textContent = fmt(words);

        const sc = pulseSp.step(dt);
        ringWrap.style.transform = 'scale(' + sc.toFixed(3) + ')';
        const glowOp = ratio >= 1 ? (0.85 + Math.sin(elapsed * 5) * 0.15) : (0.35 + ratio * 0.4);
        glow.style.opacity = glowOp.toFixed(2);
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
        <div class="fs-card" id="fsCard">
          <div class="fs-seg" id="fsSeg">
            <div class="fs-thumb" id="fsThumb"><span class="fs-thumb-bar"></span></div>
            <button class="fs-btn" data-idx="0" type="button">Sans</button>
            <button class="fs-btn" data-idx="1" type="button">Serif</button>
            <button class="fs-btn" data-idx="2" type="button">Mono</button>
          </div>
          <div class="fs-specimen-wrap">
            <div class="fs-wash" id="fsWash"></div>
            <div class="fs-guide fs-guide-top"></div>
            <div class="fs-guide fs-guide-bot"></div>
            <div class="fs-word" id="fsWord">Clarity</div>
          </div>
          <div class="fs-foot">
            <span class="fs-label" id="fsLabel">Editorial Serif</span>
            <div class="fs-slider" id="fsSlider">
              <div class="fs-slider-fill" id="fsFill"></div>
              <div class="fs-slider-knob" id="fsKnob"></div>
            </div>
          </div>
        </div>
      </div>
    `,
    css: `
      .fs-scene {
        position: relative;
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        background: radial-gradient(ellipse 70% 60% at 50% 50%, #ffffff 0%, #f6f8fc 100%);
        overflow: hidden;
      }
      [data-theme="dark"] .fs-scene {
        background: radial-gradient(ellipse 70% 60% at 50% 50%, #10131c 0%, #050608 100%);
      }
      .fs-card {
        width: min(378px, 86vw);
        padding: 20px 26px 18px;
        border-radius: 22px;
        background: #ffffff;
        border: 1px solid rgba(15, 23, 42, 0.06);
        box-shadow: 0 22px 48px rgba(15, 23, 42, 0.08), 0 4px 12px rgba(15, 23, 42, 0.03);
        display: flex;
        flex-direction: column;
        align-items: center;
      }
      [data-theme="dark"] .fs-card {
        background: #13161f;
        border-color: rgba(255, 255, 255, 0.09);
        box-shadow: 0 24px 52px rgba(0, 0, 0, 0.55);
      }
      .fs-seg {
        position: relative;
        width: 222px;
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        padding: 4px;
        border-radius: 999px;
        background: #f1f4f9;
        border: 1px solid rgba(15, 23, 42, 0.05);
      }
      [data-theme="dark"] .fs-seg {
        background: rgba(255, 255, 255, 0.06);
        border-color: rgba(255, 255, 255, 0.07);
      }
      .fs-thumb {
        position: absolute;
        top: 4px;
        bottom: 4px;
        left: 4px;
        width: calc((100% - 8px) / 3);
        border-radius: 999px;
        background: #ffffff;
        box-shadow: 0 2px 8px rgba(15, 23, 42, 0.09);
        display: flex;
        align-items: flex-end;
        justify-content: center;
        padding-bottom: 3px;
        will-change: transform;
      }
      [data-theme="dark"] .fs-thumb {
        background: #232838;
      }
      .fs-thumb-bar {
        width: 16px;
        height: 2px;
        border-radius: 99px;
        background: var(--accent);
      }
      .fs-btn {
        position: relative;
        z-index: 2;
        height: 29px;
        border: none;
        background: transparent;
        color: #64748b;
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
        transition: color 180ms ease;
      }
      .fs-btn.is-active {
        color: #0f172a;
      }
      [data-theme="dark"] .fs-btn.is-active {
        color: #f8fafc;
      }
      .fs-specimen-wrap {
        position: relative;
        width: 100%;
        height: 112px;
        margin: 12px 0 8px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .fs-wash {
        position: absolute;
        width: 240px;
        height: 82px;
        border-radius: 999px;
        background: radial-gradient(ellipse, color-mix(in srgb, var(--accent) 28%, transparent) 0%, color-mix(in srgb, var(--accent) 10%, transparent) 46%, transparent 74%);
        filter: blur(14px);
        pointer-events: none;
        will-change: transform, opacity;
      }
      .fs-guide {
        position: absolute;
        left: 14px;
        right: 14px;
        height: 1px;
        background: linear-gradient(90deg, transparent, rgba(15, 23, 42, 0.06) 15%, rgba(15, 23, 42, 0.06) 85%, transparent);
        pointer-events: none;
      }
      [data-theme="dark"] .fs-guide {
        background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.08) 15%, rgba(255, 255, 255, 0.08) 85%, transparent);
      }
      .fs-guide-top { top: 24px; }
      .fs-guide-bot { bottom: 24px; }
      .fs-word {
        position: relative;
        z-index: 2;
        font-size: 46px;
        font-weight: 500;
        color: #0f172a;
        letter-spacing: -0.02em;
        line-height: 1;
        will-change: transform, opacity;
      }
      [data-theme="dark"] .fs-word {
        color: #f8fafc;
      }
      .fs-foot {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding-top: 8px;
        border-top: 1px solid rgba(15, 23, 42, 0.05);
      }
      [data-theme="dark"] .fs-foot {
        border-top-color: rgba(255, 255, 255, 0.07);
      }
      .fs-label {
        font-size: 11px;
        font-weight: 500;
        color: #64748b;
      }
      .fs-slider {
        position: relative;
        width: 66px;
        height: 4px;
        border-radius: 99px;
        background: #e2e8f0;
        cursor: pointer;
      }
      [data-theme="dark"] .fs-slider {
        background: rgba(255, 255, 255, 0.14);
      }
      .fs-slider-fill {
        position: absolute;
        left: 0;
        top: 0;
        bottom: 0;
        border-radius: 99px;
        background: var(--accent);
        will-change: width;
      }
      .fs-slider-knob {
        position: absolute;
        top: 50%;
        width: 10px;
        height: 10px;
        margin: -5px 0 0 -5px;
        border-radius: 50%;
        background: #ffffff;
        border: 2px solid var(--accent);
        box-shadow: 0 1px 4px rgba(15, 23, 42, 0.18);
        will-change: left;
      }
    `,
    js: `
      const scene = document.getElementById('fsScene');
      const card = document.getElementById('fsCard');
      const seg = document.getElementById('fsSeg');
      const thumb = document.getElementById('fsThumb');
      const btns = Array.from(document.querySelectorAll('.fs-btn'));
      const wordEl = document.getElementById('fsWord');
      const washEl = document.getElementById('fsWash');
      const labelEl = document.getElementById('fsLabel');
      const fillEl = document.getElementById('fsFill');
      const knobEl = document.getElementById('fsKnob');

      function applyAccent() {
        if (FORMA.params.accent) {
          scene.style.setProperty('--accent', String(FORMA.params.accent));
        }
      }
      applyAccent();

      const presets = [
        {
          family: '-apple-system, BlinkMacSystemFont, "SF Pro Display", Inter, sans-serif',
          label: 'Geometric Sans',
          size: '44px',
          tracking: '-0.03em',
          slider: 0.34,
        },
        {
          family: 'Georgia, "New York", "Times New Roman", serif',
          label: 'Editorial Serif',
          size: '48px',
          tracking: '-0.01em',
          slider: 0.62,
        },
        {
          family: '"SF Mono", "JetBrains Mono", ui-monospace, monospace',
          label: 'Monospace',
          size: '38px',
          tracking: '0.01em',
          slider: 0.88,
        },
      ];

      const idle = FORMA.createIdleController(card, 2400);
      const thumbSp = new FORMA.Spring(1, { stiffness: 320, damping: 24 });
      const popSp = new FORMA.Spring(1, { stiffness: 300, damping: 22 });
      const sliderSp = new FORMA.Spring(0.62, { stiffness: 260, damping: 24 });

      let active = 1;
      let timer = 0;

      function selectFont(idx) {
        active = ((idx % 3) + 3) % 3;
        const p = presets[active];
        thumbSp.set(active);
        sliderSp.set(p.slider);
        popSp.snap(0.92);
        popSp.set(1);
        wordEl.style.fontFamily = p.family;
        wordEl.style.fontSize = p.size;
        wordEl.style.letterSpacing = p.tracking;
        labelEl.textContent = p.label;
        btns.forEach((b, i) => b.classList.toggle('is-active', i === active));
      }

      btns.forEach((b, i) => b.addEventListener('click', () => { idle.markInput(); timer = 0; selectFont(i); }));
      card.addEventListener('click', (e) => {
        if (e.target.closest('.fs-btn')) return;
        idle.markInput();
        timer = 0;
        selectFont(active + 1);
      });

      if (FORMA.onUpdate) {
        FORMA.onUpdate(({ params }) => {
          applyAccent();
          thumbSp.stiffness = Number(params.stiffness) || 320;
        });
      }

      selectFont(1);

      FORMA.createLoop(({ dt }) => {
        const period = Number(FORMA.params.cycleSec) || 2.2;
        if (idle.idle) {
          timer += dt;
          if (timer >= period) {
            timer = 0;
            selectFont(active + 1);
          }
        }
        const t = thumbSp.step(dt);
        const pop = popSp.step(dt);
        const sl = FORMA.clamp(sliderSp.step(dt), 0.1, 0.95);
        const w = (seg.offsetWidth - 8) / 3;
        thumb.style.transform = 'translate3d(' + (t * w).toFixed(1) + 'px,0,0)';
        wordEl.style.transform = 'scale(' + pop.toFixed(4) + ')';
        washEl.style.transform = 'scale(' + (0.9 + pop * 0.14).toFixed(3) + ')';
        fillEl.style.width = (sl * 100).toFixed(1) + '%';
        knobEl.style.left = (sl * 100).toFixed(1) + '%';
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
      { key: 'stiffness', labelZh: '弹出刚度', labelEn: 'Pop Stiffness', type: 'range', defaultValue: 300, min: 160, max: 460, step: 20 },
      { key: 'cycleSec', labelZh: '演示节奏', labelEn: 'Demo Pace', type: 'range', defaultValue: 3.4, min: 1.6, max: 5.5, step: 0.2, unit: 's' },
      { key: 'accent', labelZh: '上标高亮色', labelEn: 'Badge Accent', type: 'color', defaultValue: '#3b82f6' },
    ],
    html: `
      <div class="fn-scene" id="fnWrap">
        <div class="fn-col">
          <div class="fn-popover" id="fnPop">
            <div class="fn-pop-head">
              <span class="fn-pop-badge mono">1</span>
              <span class="fn-pop-title mono">FOOTNOTE · REF 01</span>
              <span class="fn-pop-sec mono">§ 4.2</span>
            </div>
            <div class="fn-pop-body">Critically damped overlays anchor to the source glyph without shifting reading flow.</div>
            <div class="fn-pop-foot">
              <span class="fn-pop-src"><span class="fn-pop-dot"></span>Interactive Typography Spec · 2026</span>
              <span class="fn-pop-arrow">↗</span>
            </div>
            <div class="fn-caret"></div>
          </div>
          <p class="fn-p">
            Spring curves anchor
            <span class="fn-highlight" id="fnHl">transient reading layers</span><button class="fn-sup mono" id="fnSup" type="button">1</button>
            to preserve spatial continuity across every view without displacing the underlying text flow.
          </p>
        </div>
      </div>
    `,
    css: `
      .fn-scene {
        position: relative;
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        background: #020305;
        overflow: hidden;
      }
      [data-theme="light"] .fn-scene {
        background: #080b11;
      }
      .fn-col {
        position: relative;
        width: min(392px, 88vw);
        padding-top: 132px;
      }
      .fn-popover {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        padding: 14px 16px 12px;
        border-radius: 14px;
        background: linear-gradient(180deg, rgba(22, 31, 48, 0.94) 0%, rgba(12, 17, 27, 0.96) 100%);
        border: 1px solid color-mix(in srgb, var(--accent) 28%, rgba(255, 255, 255, 0.1));
        box-shadow:
          0 20px 44px rgba(0, 0, 0, 0.65),
          0 0 32px color-mix(in srgb, var(--accent) 18%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.1);
        backdrop-filter: blur(18px);
        transform-origin: 78% bottom;
        will-change: transform, opacity;
      }
      .fn-caret {
        position: absolute;
        bottom: -5px;
        right: 48px;
        width: 10px;
        height: 10px;
        background: #0e1420;
        border-right: 1px solid color-mix(in srgb, var(--accent) 28%, rgba(255, 255, 255, 0.1));
        border-bottom: 1px solid color-mix(in srgb, var(--accent) 28%, rgba(255, 255, 255, 0.1));
        transform: rotate(45deg);
      }
      .fn-pop-head {
        display: flex;
        align-items: center;
        gap: 7px;
        margin-bottom: 8px;
      }
      .fn-pop-badge {
        width: 15px;
        height: 15px;
        border-radius: 50%;
        background: var(--accent);
        color: #ffffff;
        font-size: 9px;
        font-weight: 700;
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }
      .fn-pop-title {
        font-size: 9.5px;
        font-weight: 700;
        letter-spacing: 0.1em;
        color: color-mix(in srgb, var(--accent) 72%, #93c5fd);
      }
      .fn-pop-sec {
        margin-left: auto;
        font-size: 9.5px;
        color: #64748b;
      }
      .fn-pop-body {
        font-size: 12.5px;
        line-height: 1.5;
        color: #e2e8f0;
        margin-bottom: 10px;
      }
      .fn-pop-foot {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding-top: 8px;
        border-top: 1px solid rgba(255, 255, 255, 0.06);
        font-size: 10.5px;
        color: #64748b;
      }
      .fn-pop-src {
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }
      .fn-pop-dot {
        width: 4px;
        height: 4px;
        border-radius: 50%;
        background: var(--accent);
      }
      .fn-pop-arrow {
        color: var(--accent);
        font-size: 12px;
        font-weight: 600;
      }
      .fn-p {
        margin: 0;
        font-size: 14.5px;
        line-height: 1.66;
        color: #8b95a7;
      }
      .fn-highlight {
        color: #f1f5f9;
        font-weight: 500;
        padding-bottom: 1px;
        border-bottom: 1px solid transparent;
        transition: border-color 220ms ease, color 220ms ease;
      }
      .fn-highlight.is-open {
        border-bottom-color: color-mix(in srgb, var(--accent) 65%, transparent);
      }
      .fn-sup {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        vertical-align: super;
        width: 17px;
        height: 17px;
        margin: 0 3px 0 3px;
        border-radius: 50%;
        border: none;
        background: color-mix(in srgb, var(--accent) 26%, #1e293b);
        color: #93c5fd;
        font-size: 10px;
        font-weight: 700;
        cursor: pointer;
        transition: background-color 200ms ease, color 200ms ease, box-shadow 200ms ease;
      }
      .fn-sup.is-open {
        background: var(--accent);
        color: #ffffff;
        box-shadow: 0 0 12px color-mix(in srgb, var(--accent) 75%, transparent);
      }
    `,
    js: `
      const wrap = document.getElementById('fnWrap');
      const pop = document.getElementById('fnPop');
      const sup = document.getElementById('fnSup');
      const hl = document.getElementById('fnHl');

      function applyAccent() {
        if (FORMA.params.accent) {
          wrap.style.setProperty('--accent', String(FORMA.params.accent));
        }
      }
      applyAccent();

      const idle = FORMA.createIdleController(wrap, 2400);
      const openSp = new FORMA.Spring(0, { stiffness: 300, damping: 22 });
      let open = false;
      let timer = 0;
      let phase = 0;

      function setOpen(v) {
        open = v;
        openSp.set(open ? 1 : 0);
        sup.classList.toggle('is-open', open);
        hl.classList.toggle('is-open', open);
      }

      sup.addEventListener('pointerenter', () => { idle.markInput(); setOpen(true); });
      sup.addEventListener('click', (e) => { e.stopPropagation(); idle.markInput(); setOpen(!open); });
      wrap.addEventListener('click', () => { idle.markInput(); setOpen(!open); });

      if (FORMA.onUpdate) {
        FORMA.onUpdate(({ params }) => {
          applyAccent();
          openSp.stiffness = Number(params.stiffness) || 300;
        });
      }

      setOpen(false);

      FORMA.createLoop(({ dt, elapsed }) => {
        const period = Number(FORMA.params.cycleSec) || 3.4;
        if (idle.idle) {
          timer += dt;
          if (phase === 0 && timer >= 1.25) {
            phase = 1;
            timer = 0;
            setOpen(true);
          } else if (phase === 1 && timer >= period) {
            phase = 2;
            timer = 0;
            setOpen(false);
          } else if (phase === 2 && timer >= 1.3) {
            phase = 1;
            timer = 0;
            setOpen(true);
          }
        }
        const t = FORMA.clamp(openSp.step(dt), 0, 1.12);
        const floatY = Math.sin(elapsed * 2.2) * 1.6 * t;
        const y = (1 - t) * 14 + floatY;
        const sc = 0.92 + t * 0.08;
        pop.style.transform = 'translate3d(0,' + y.toFixed(1) + 'px,0) scale(' + sc.toFixed(3) + ')';
        pop.style.opacity = FORMA.clamp(t, 0, 1).toFixed(3);
        pop.style.pointerEvents = t > 0.2 ? 'auto' : 'none';
        const supGlow = open ? (12 + Math.sin(elapsed * 4) * 4) : (4 + (Math.sin(elapsed * 3.4) * 0.5 + 0.5) * 6);
        sup.style.boxShadow = '0 0 ' + supGlow.toFixed(1) + 'px color-mix(in srgb, var(--accent) ' + (open ? '78%' : '48%') + ', transparent)';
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
      { key: 'cycleSec', labelZh: '演示周期', labelEn: 'Cycle Period', type: 'range', defaultValue: 3.6, min: 1.8, max: 5.5, step: 0.2, unit: 's' },
      { key: 'stiffness', labelZh: '变形刚度', labelEn: 'Morph Spring', type: 'range', defaultValue: 280, min: 150, max: 440, step: 20 },
      { key: 'accent', labelZh: '确认蓝', labelEn: 'Confirm Color', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
      <div class="nl-scene" id="nlWrap">
        <div class="nl-holder">
          <div class="nl-ripple" id="nlRipple"></div>
          <div class="nl-pill" id="nlPill">
            <div class="nl-form" id="nlForm">
              <div class="nl-mail-wrap">
                <svg class="nl-mail-ico" viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="2.5" y="4.5" width="15" height="11" rx="2.2" />
                  <path d="M3.5 5.8L10 10.6l6.5-4.8" />
                </svg>
                <span class="nl-mail">you@studio.com</span>
              </div>
              <button class="nl-submit" id="nlBtn" type="button">Join</button>
            </div>
            <div class="nl-done" id="nlDone">
              <span>Subscribed</span>
              <span class="nl-chk">
                <svg viewBox="0 0 16 16" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M3.5 8.5l3 3 6-6.5" />
                </svg>
              </span>
            </div>
          </div>
        </div>
      </div>
    `,
    css: `
      .nl-scene {
        position: relative;
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        background: #ffffff;
        overflow: hidden;
      }
      [data-theme="dark"] .nl-scene {
        background: #050608;
      }
      .nl-holder {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .nl-ripple {
        position: absolute;
        width: 228px;
        height: 50px;
        border-radius: 999px;
        border: 1.5px solid color-mix(in srgb, var(--accent) 42%, transparent);
        opacity: 0;
        pointer-events: none;
        will-change: transform, opacity;
      }
      .nl-pill {
        position: relative;
        height: 50px;
        width: 344px;
        border-radius: 999px;
        background: #ffffff;
        border: 1px solid rgba(15, 23, 42, 0.08);
        box-shadow: 0 14px 36px rgba(15, 23, 42, 0.08), 0 2px 6px rgba(15, 23, 42, 0.04);
        overflow: hidden;
        cursor: pointer;
        will-change: width, transform;
        transition: background 260ms ease, border-color 260ms ease, box-shadow 260ms ease;
      }
      [data-theme="dark"] .nl-pill {
        background: #141822;
        border-color: rgba(255, 255, 255, 0.1);
      }
      .nl-pill.is-sub {
        background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 76%, #60a5fa) 0%, var(--accent) 100%);
        border-color: transparent;
        box-shadow: 0 14px 32px color-mix(in srgb, var(--accent) 36%, transparent), inset 0 1px 0 rgba(255, 255, 255, 0.35);
      }
      .nl-form, .nl-done {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        transition: opacity 200ms ease, transform 240ms ease;
      }
      .nl-form {
        justify-content: space-between;
        padding: 0 6px 0 18px;
      }
      .nl-mail-wrap {
        display: flex;
        align-items: center;
        gap: 9px;
        color: #94a3b8;
      }
      .nl-mail {
        font-size: 13.5px;
        font-weight: 500;
        color: #475569;
        white-space: nowrap;
      }
      [data-theme="dark"] .nl-mail {
        color: #cbd5e1;
      }
      .nl-submit {
        height: 38px;
        padding: 0 24px;
        border-radius: 999px;
        border: none;
        background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 76%, #60a5fa) 0%, var(--accent) 100%);
        color: #ffffff;
        font-size: 13px;
        font-weight: 600;
        cursor: pointer;
        box-shadow: 0 6px 16px color-mix(in srgb, var(--accent) 34%, transparent), inset 0 1px 0 rgba(255, 255, 255, 0.3);
      }
      .nl-done {
        justify-content: center;
        gap: 9px;
        color: #ffffff;
        font-size: 14px;
        font-weight: 600;
        opacity: 0;
        transform: translateY(8px);
        pointer-events: none;
        white-space: nowrap;
      }
      .nl-pill.is-sub .nl-form { opacity: 0; transform: translateY(-8px); pointer-events: none; }
      .nl-pill.is-sub .nl-done { opacity: 1; transform: translateY(0); }
      .nl-chk {
        width: 19px;
        height: 19px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.22);
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }
    `,
    js: `
      const wrap = document.getElementById('nlWrap');
      const pill = document.getElementById('nlPill');
      const btn = document.getElementById('nlBtn');
      const ripple = document.getElementById('nlRipple');

      function applyAccent() {
        if (FORMA.params.accent) {
          wrap.style.setProperty('--accent', String(FORMA.params.accent));
        }
      }
      applyAccent();

      const idle = FORMA.createIdleController(wrap, 2400);
      const widthSp = new FORMA.Spring(344, { stiffness: 280, damping: 24 });
      const scaleSp = new FORMA.Spring(1, { stiffness: 360, damping: 20 });

      let sub = false;
      let timer = 0;
      let phase = 0;
      let rippleT = 1;

      function setSub(v) {
        sub = v;
        pill.classList.toggle('is-sub', sub);
        widthSp.set(sub ? 228 : 344);
        scaleSp.impulse(sub ? 1.3 : -0.6);
        if (sub) rippleT = 0;
      }

      btn.addEventListener('click', (e) => { e.stopPropagation(); idle.markInput(); timer = 0; setSub(true); });
      pill.addEventListener('click', () => { idle.markInput(); timer = 0; setSub(!sub); });

      if (FORMA.onUpdate) {
        FORMA.onUpdate(({ params }) => {
          applyAccent();
          widthSp.stiffness = Number(params.stiffness) || 280;
        });
      }

      FORMA.createLoop(({ dt }) => {
        const period = Number(FORMA.params.cycleSec) || 3.6;
        if (idle.idle) {
          timer += dt;
          if (phase === 0 && timer >= 0.78) {
            phase = 1;
            timer = 0;
            setSub(true);
          } else if (phase === 1 && timer >= period) {
            phase = 2;
            timer = 0;
            setSub(false);
          } else if (phase === 2 && timer >= 1.2) {
            phase = 1;
            timer = 0;
            setSub(true);
          }
        }
        const curW = widthSp.step(dt);
        pill.style.width = curW.toFixed(1) + 'px';
        pill.style.transform = 'scale(' + scaleSp.step(dt).toFixed(4) + ')';

        if (rippleT < 1) {
          rippleT = Math.min(1, rippleT + dt * 1.45);
          const scX = 1 + rippleT * 0.16;
          const scY = 1 + rippleT * 0.42;
          ripple.style.width = '228px';
          ripple.style.transform = 'scale(' + scX.toFixed(3) + ',' + scY.toFixed(3) + ')';
          ripple.style.opacity = ((1 - rippleT) * 0.7).toFixed(3);
        } else {
          ripple.style.opacity = '0';
        }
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
      { key: 'sparkCount', labelZh: '单次粒子', labelEn: 'Spark Count', type: 'range', defaultValue: 12, min: 4, max: 18, step: 2 },
      { key: 'burstR', labelZh: '扩散半径', labelEn: 'Burst Radius', type: 'range', defaultValue: 92, min: 56, max: 124, step: 4, unit: 'px' },
      { key: 'accent', labelZh: '粒子色', labelEn: 'Spark Color', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="cl-scene" id="clStage">
        <div class="cl-stage-box">
          <canvas id="clCanvas"></canvas>
          <div class="cl-bubble mono" id="clBubble"><span class="cl-b-dot"></span><span id="clBubText">+1</span></div>
          <svg class="cl-arc-svg" viewBox="0 0 176 176" width="176" height="176">
            <defs>
              <filter id="clGlow" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="3" result="b" />
                <feMerge>
                  <feMergeNode in="b" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <circle cx="88" cy="88" r="76" fill="none" stroke="rgba(148,163,184,0.10)" stroke-width="1.2" />
            <circle cx="88" cy="88" r="60" fill="none" stroke="rgba(148,163,184,0.16)" stroke-width="1.6" />
            <circle id="clArc" cx="88" cy="88" r="60" fill="none" stroke="var(--accent)" stroke-width="2.6" stroke-linecap="round" transform="rotate(-90 88 88)" stroke-dasharray="376.99" stroke-dashoffset="376.99" filter="url(#clGlow)" />
          </svg>
          <button class="cl-btn" id="clBtn" type="button" aria-label="Applause">
            <svg viewBox="0 0 28 28" width="32" height="32" fill="none">
              <path d="M10.4 5.2l-0.9-2.4M14 4.4V1.8M17.6 5.2l0.9-2.4" stroke="#93c5fd" stroke-width="1.6" stroke-linecap="round" opacity="0.95" />
              <path d="M11.6 11.4V8.8a1.1 1.1 0 0 1 2.2 0v2.4m0-1.6V7.6a1.1 1.1 0 0 1 2.2 0v4.1m0-2.5a1.1 1.1 0 0 1 2.2 0v4.8c0 3.7-2.6 6.4-6 6.4-2.5 0-4.6-1.5-5.6-3.7l-1.4-3.1a1.15 1.15 0 0 1 1.9-1.2l1.6 1.8V10.4a1.1 1.1 0 0 1 2.2 0v1" fill="#e0f2fe" stroke="#ffffff" stroke-width="0.95" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    `,
    css: `
      .cl-scene {
        position: relative;
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        background: #020305;
        overflow: hidden;
      }
      [data-theme="light"] .cl-scene {
        background: #070a10;
      }
      .cl-stage-box {
        position: relative;
        width: 300px;
        height: 300px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      #clCanvas {
        position: absolute;
        inset: 0;
        width: 300px;
        height: 300px;
        pointer-events: none;
        z-index: 2;
      }
      .cl-arc-svg {
        position: absolute;
        pointer-events: none;
        z-index: 3;
      }
      .cl-bubble {
        position: absolute;
        top: 52px;
        z-index: 5;
        height: 24px;
        padding: 0 10px;
        border-radius: 999px;
        background: rgba(15, 23, 38, 0.94);
        border: 1px solid color-mix(in srgb, var(--accent) 44%, rgba(255, 255, 255, 0.16));
        color: #e0f2fe;
        font-size: 11px;
        font-weight: 700;
        display: inline-flex;
        align-items: center;
        gap: 5px;
        box-shadow: 0 6px 18px rgba(0, 0, 0, 0.58), 0 0 16px color-mix(in srgb, var(--accent) 32%, transparent);
        pointer-events: none;
        will-change: transform, opacity;
      }
      .cl-b-dot {
        width: 4.5px;
        height: 4.5px;
        border-radius: 50%;
        background: var(--accent);
        box-shadow: 0 0 7px var(--accent);
      }
      .cl-btn {
        position: relative;
        z-index: 4;
        width: 78px;
        height: 78px;
        border-radius: 50%;
        border: 1px solid color-mix(in srgb, var(--accent) 42%, rgba(255, 255, 255, 0.18));
        background: radial-gradient(circle at 50% 42%, color-mix(in srgb, var(--accent) 34%, #1a2946) 0%, #0d1524 68%, #080c14 100%);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        box-shadow:
          0 0 36px color-mix(in srgb, var(--accent) 34%, transparent),
          0 14px 32px rgba(0, 0, 0, 0.74),
          inset 0 1.5px 2px rgba(255, 255, 255, 0.28);
        will-change: transform;
      }
    `,
    js: `
      const stageEl = document.getElementById('clStage');
      const canvas = document.getElementById('clCanvas');
      const ctx = canvas.getContext('2d');
      const btn = document.getElementById('clBtn');
      const arc = document.getElementById('clArc');
      const bubble = document.getElementById('clBubble');
      const bubText = document.getElementById('clBubText');

      function applyAccent() {
        if (FORMA.params.accent) {
          stageEl.style.setProperty('--accent', String(FORMA.params.accent));
        }
      }
      applyAccent();
      if (FORMA.onUpdate) FORMA.onUpdate(applyAccent);

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = 300, H = 300;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.scale(dpr, dpr);

      const CIRC = 2 * Math.PI * 60;
      const idle = FORMA.createIdleController(stageEl, 2200);
      const scaleSp = new FORMA.Spring(1, { stiffness: 400, damping: 16 });
      const bubY = new FORMA.Spring(0, { stiffness: 260, damping: 20 });
      const chargeSp = new FORMA.Spring(0.15, { stiffness: 180, damping: 22 });

      let combo = 7;
      let bubLife = 0;
      let autoT = 0.05;
      const sparks = [];
      const rings = [];

      function clap() {
        combo = combo >= 16 ? 1 : combo + 1;
        bubText.textContent = '+' + combo;
        bubLife = 1.0;
        bubY.snap(10);
        bubY.set(-8);
        scaleSp.impulse(-2.6);
        chargeSp.set(FORMA.clamp(combo / 14, 0.14, 1));

        rings.push({ r: 44, maxR: 132, life: 1.0 });

        const n = Math.round(Number(FORMA.params.sparkCount) || 12);
        const rad = Number(FORMA.params.burstR) || 92;
        for (let i = 0; i < n; i++) {
          const ang = (i / n) * Math.PI * 2 + (Math.random() - 0.5) * 0.28;
          const spd = rad * (1.15 + Math.random() * 0.85);
          sparks.push({
            x: W / 2 + Math.cos(ang) * 44,
            y: H / 2 + Math.sin(ang) * 44,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd,
            ang,
            shape: i % 3,
            life: 1,
            size: 4.8 + Math.random() * 3.4,
            tint: i % 3 === 0 ? '#ffffff' : (i % 3 === 1 ? '#60a5fa' : null),
          });
        }
      }

      btn.addEventListener('click', () => { idle.markInput(); clap(); });
      stageEl.addEventListener('click', (e) => { if (e.target === stageEl) { idle.markInput(); clap(); } });

      FORMA.createLoop(({ dt }) => {
        if (idle.idle) {
          autoT += dt;
          if (autoT >= 0.54) {
            autoT = 0;
            clap();
          }
        }

        const accent = String(FORMA.params.accent || '#38bdf8');
        ctx.clearRect(0, 0, W, H);

        for (let i = rings.length - 1; i >= 0; i--) {
          const rg = rings[i];
          rg.life -= dt * 1.25;
          if (rg.life <= 0) { rings.splice(i, 1); continue; }
          const r = 44 + (1 - rg.life) * (rg.maxR - 44);
          ctx.strokeStyle = accent;
          ctx.globalAlpha = rg.life * 0.58;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.arc(W / 2, H / 2, r, 0, Math.PI * 2);
          ctx.stroke();
        }

        for (let i = sparks.length - 1; i >= 0; i--) {
          const p = sparks[i];
          p.life -= dt * 1.25;
          if (p.life <= 0) { sparks.splice(i, 1); continue; }
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.vx *= 0.93;
          p.vy *= 0.93;

          ctx.globalAlpha = Math.max(0, Math.min(1, p.life * 1.15));
          ctx.fillStyle = p.tint || accent;
          const s = p.size * (0.45 + p.life * 0.72);
          if (p.shape === 0) {
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.ang);
            ctx.beginPath();
            ctx.moveTo(s * 1.15, 0);
            ctx.lineTo(-s * 0.75, -s * 0.62);
            ctx.lineTo(-s * 0.75, s * 0.62);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
          } else if (p.shape === 1) {
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.ang);
            ctx.beginPath();
            ctx.moveTo(s, 0);
            ctx.lineTo(0, -s * 0.45);
            ctx.lineTo(-s, 0);
            ctx.lineTo(0, s * 0.45);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
          } else {
            ctx.beginPath();
            ctx.arc(p.x, p.y, s * 0.42, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.globalAlpha = 1;

        const ch = FORMA.clamp(chargeSp.step(dt), 0, 1);
        arc.setAttribute('stroke-dashoffset', (CIRC * (1 - ch)).toFixed(2));

        if (bubLife > 0) bubLife = Math.max(0, bubLife - dt * 0.72);
        const by = bubY.step(dt);
        bubble.style.transform = 'translate3d(0,' + by.toFixed(1) + 'px,0) scale(' + (0.86 + bubLife * 0.16).toFixed(3) + ')';
        bubble.style.opacity = Math.min(1, bubLife * 1.9).toFixed(3);
        btn.style.transform = 'scale(' + scaleSp.step(dt).toFixed(4) + ')';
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
        <div class="qc-card" id="qcCard">
          <div class="qc-copy-glow" id="qcGlow"></div>
          <div class="qc-main">
            <div class="qc-bar" id="qcBar"></div>
            <div class="qc-text-col">
              <div class="qc-kicker mono">QUOTE · #1</div>
              <div class="qc-quote">Design is how<br />it moves.</div>
            </div>
          </div>
          <div class="qc-foot">
            <span class="qc-author">— Studio Maxim</span>
            <button class="qc-copy" id="qcCopy" type="button">
              <span class="qc-copy-idle">
                <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="5.2" y="5.2" width="7.8" height="7.8" rx="1.6" />
                  <path d="M3 10.2V4.4A1.4 1.4 0 0 1 4.4 3h5.8" />
                </svg>
                <span>Copy</span>
              </span>
              <span class="qc-copy-done">
                <span>Copied</span>
                <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M3.2 8.4l3 3 6.5-6.8" />
                </svg>
              </span>
            </button>
          </div>
        </div>
      </div>
    `,
    css: `
      .qc-scene {
        position: relative;
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        background: #020305;
        overflow: hidden;
      }
      [data-theme="light"] .qc-scene {
        background: #070a10;
      }
      .qc-card {
        position: relative;
        width: min(372px, 86vw);
        padding: 24px 24px 18px;
        border-radius: 18px;
        background: linear-gradient(160deg, #131823 0%, #0b0e16 100%);
        border: 1px solid rgba(255, 255, 255, 0.09);
        box-shadow: 0 24px 56px rgba(0, 0, 0, 0.72), inset 0 1px 0 rgba(255, 255, 255, 0.08);
        display: flex;
        flex-direction: column;
        gap: 22px;
        cursor: pointer;
        will-change: transform;
      }
      .qc-card.is-copied {
        border-color: color-mix(in srgb, var(--accent) 26%, rgba(255, 255, 255, 0.1));
        box-shadow:
          0 24px 56px rgba(0, 0, 0, 0.74),
          0 0 38px color-mix(in srgb, var(--accent) 16%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.12);
      }
      .qc-copy-glow {
        position: absolute;
        right: 12px;
        bottom: -8px;
        width: 170px;
        height: 92px;
        border-radius: 50%;
        background: radial-gradient(circle, color-mix(in srgb, var(--accent) 56%, transparent) 0%, transparent 72%);
        filter: blur(20px);
        opacity: 0;
        pointer-events: none;
        transition: opacity 280ms ease;
      }
      .qc-card.is-copied .qc-copy-glow {
        opacity: 1;
      }
      .qc-main {
        position: relative;
        z-index: 2;
        display: flex;
        align-items: stretch;
        gap: 16px;
      }
      .qc-bar {
        width: 3px;
        border-radius: 99px;
        background: linear-gradient(180deg, #93c5fd 0%, var(--accent) 62%, color-mix(in srgb, var(--accent) 25%, transparent) 100%);
        box-shadow: 0 0 14px color-mix(in srgb, var(--accent) 75%, transparent);
        transform-origin: top center;
        will-change: transform;
      }
      .qc-text-col { flex: 1; }
      .qc-kicker {
        font-size: 9px;
        letter-spacing: 0.14em;
        color: #64748b;
        margin-bottom: 8px;
      }
      .qc-quote {
        font-size: 21px;
        font-weight: 600;
        line-height: 1.28;
        letter-spacing: -0.02em;
        color: #f8fafc;
      }
      .qc-foot {
        position: relative;
        z-index: 2;
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .qc-author {
        font-size: 11px;
        color: #64748b;
        font-weight: 500;
      }
      .qc-copy {
        position: relative;
        height: 29px;
        min-width: 74px;
        padding: 0 13px;
        border-radius: 999px;
        border: 1px solid rgba(255, 255, 255, 0.12);
        background: rgba(255, 255, 255, 0.05);
        color: #cbd5e1;
        font-size: 11.5px;
        font-weight: 600;
        cursor: pointer;
        overflow: hidden;
        transition: background 240ms ease, border-color 240ms ease, box-shadow 240ms ease, min-width 240ms ease;
      }
      .qc-copy.is-copied {
        min-width: 88px;
        background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 72%, #93c5fd) 0%, var(--accent) 100%);
        border-color: transparent;
        color: #ffffff;
        box-shadow: 0 6px 20px color-mix(in srgb, var(--accent) 55%, transparent), inset 0 1px 0 rgba(255, 255, 255, 0.35);
      }
      .qc-copy-idle, .qc-copy-done {
        position: absolute;
        inset: 0;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 5px;
        transition: opacity 200ms ease, transform 220ms ease;
      }
      .qc-copy-done {
        opacity: 0;
        transform: translateY(8px);
      }
      .qc-copy.is-copied .qc-copy-idle {
        opacity: 0;
        transform: translateY(-8px);
      }
      .qc-copy.is-copied .qc-copy-done {
        opacity: 1;
        transform: translateY(0);
      }
    `,
    js: `
      const scene = document.getElementById('qcScene');
      const card = document.getElementById('qcCard');
      const bar = document.getElementById('qcBar');
      const copyBtn = document.getElementById('qcCopy');

      function applyAccent() {
        if (FORMA.params.accent) {
          scene.style.setProperty('--accent', String(FORMA.params.accent));
        }
        bar.style.width = (Number(FORMA.params.barW) || 3) + 'px';
      }
      applyAccent();

      const idle = FORMA.createIdleController(card, 2400);
      const liftSp = new FORMA.Spring(0, { stiffness: 280, damping: 22 });
      const barSp = new FORMA.Spring(0.86, { stiffness: 240, damping: 20 });

      let copied = false;
      let timer = 0;
      let phase = 0;

      function triggerCopy(state) {
        copied = state;
        copyBtn.classList.toggle('is-copied', copied);
        card.classList.toggle('is-copied', copied);
        barSp.set(copied ? 1.0 : 0.86);
        liftSp.impulse(copied ? -24 : 0);
      }

      card.addEventListener('pointerenter', () => { barSp.set(1); liftSp.set(-2); });
      card.addEventListener('pointerleave', () => { if (!copied) barSp.set(0.86); liftSp.set(0); });
      card.addEventListener('click', () => { idle.markInput(); timer = 0; triggerCopy(!copied); });

      if (FORMA.onUpdate) {
        FORMA.onUpdate(() => applyAccent());
      }

      FORMA.createLoop(({ dt }) => {
        const period = Number(FORMA.params.cycleSec) || 3.4;
        if (idle.idle) {
          timer += dt;
          if (phase === 0 && timer >= 1.35) {
            phase = 1;
            timer = 0;
            triggerCopy(true);
          } else if (phase === 1 && timer >= period) {
            phase = 2;
            timer = 0;
            triggerCopy(false);
          } else if (phase === 2 && timer >= 1.4) {
            phase = 1;
            timer = 0;
            triggerCopy(true);
          }
        }
        bar.style.width = (Number(FORMA.params.barW) || 3) + 'px';
        bar.style.transform = 'scaleY(' + FORMA.clamp(barSp.step(dt), 0.5, 1.05).toFixed(3) + ')';
        card.style.transform = 'translate3d(0,' + liftSp.step(dt).toFixed(2) + 'px,0)';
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
        <div class="rp-pill" id="rpPill">
          <div class="rp-pie" id="rpPie"></div>
          <div class="rp-copy">
            <span class="rp-mins" id="rpMins">8 min left</span>
            <span class="rp-dot">·</span>
            <span class="rp-pct tabular" id="rpPct">23%</span>
          </div>
          <span class="rp-grip"></span>
          <div class="rp-track">
            <div class="rp-fill" id="rpBar"><span class="rp-flare"></span></div>
          </div>
        </div>
      </div>
    `,
    css: `
      .rp-scene {
        position: relative;
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        background: #ffffff;
        cursor: ew-resize;
        overflow: hidden;
      }
      [data-theme="dark"] .rp-scene {
        background: #050608;
      }
      .rp-pill {
        position: relative;
        width: min(296px, 84vw);
        height: 50px;
        padding: 0 20px 0 16px;
        border-radius: 999px;
        background: #ffffff;
        border: 1px solid rgba(15, 23, 42, 0.065);
        box-shadow: 0 14px 36px rgba(15, 23, 42, 0.08), 0 3px 8px rgba(15, 23, 42, 0.03);
        display: flex;
        align-items: center;
        gap: 11px;
        overflow: hidden;
      }
      [data-theme="dark"] .rp-pill {
        background: #141822;
        border-color: rgba(255, 255, 255, 0.1);
        box-shadow: 0 20px 44px rgba(0, 0, 0, 0.55);
      }
      .rp-pie {
        width: 20px;
        height: 20px;
        flex: 0 0 20px;
        border-radius: 50%;
        background: conic-gradient(var(--accent) 0deg, var(--accent) 82deg, #e0f2fe 82deg);
        box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--accent) 18%, transparent);
      }
      [data-theme="dark"] .rp-pie {
        box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.12);
      }
      .rp-copy {
        display: inline-flex;
        align-items: baseline;
        gap: 8px;
      }
      .rp-mins {
        font-size: 13.5px;
        font-weight: 600;
        color: #0f172a;
        letter-spacing: -0.01em;
      }
      [data-theme="dark"] .rp-mins { color: #f8fafc; }
      .rp-dot {
        color: #cbd5e1;
        font-weight: 700;
      }
      .rp-pct {
        font-size: 13px;
        font-weight: 650;
        color: var(--accent);
      }
      .rp-grip {
        margin-left: auto;
        width: 1.5px;
        height: 12px;
        border-radius: 99px;
        background: rgba(15, 23, 42, 0.12);
      }
      [data-theme="dark"] .rp-grip {
        background: rgba(255, 255, 255, 0.16);
      }
      .rp-track {
        position: absolute;
        left: 18px;
        right: 18px;
        bottom: 0;
        height: 3px;
        border-radius: 99px;
        background: rgba(15, 23, 42, 0.04);
        overflow: visible;
      }
      [data-theme="dark"] .rp-track {
        background: rgba(255, 255, 255, 0.07);
      }
      .rp-fill {
        position: relative;
        height: 100%;
        width: 23%;
        border-radius: 99px;
        background: linear-gradient(90deg, var(--accent), color-mix(in srgb, var(--accent) 45%, #38bdf8));
        box-shadow: 0 -2px 12px color-mix(in srgb, var(--accent) 52%, transparent), 0 0 8px color-mix(in srgb, var(--accent) 55%, transparent);
        will-change: width;
      }
      .rp-flare {
        position: absolute;
        right: -4px;
        top: -2px;
        width: 22px;
        height: 6px;
        border-radius: 99px;
        background: radial-gradient(ellipse, #ffffff 0%, color-mix(in srgb, var(--accent) 70%, #38bdf8) 52%, transparent 80%);
        filter: blur(2px);
      }
    `,
    js: `
      const stageEl = document.getElementById('rpStage');
      const pill = document.getElementById('rpPill');
      const pie = document.getElementById('rpPie');
      const minsEl = document.getElementById('rpMins');
      const pctEl = document.getElementById('rpPct');
      const bar = document.getElementById('rpBar');

      function applyAccent() {
        if (FORMA.params.accent) {
          stageEl.style.setProperty('--accent', String(FORMA.params.accent));
        }
      }
      applyAccent();
      if (FORMA.onUpdate) FORMA.onUpdate(applyAccent);

      const idle = FORMA.createIdleController(stageEl, 2200);
      const progSp = new FORMA.Spring(0.14, { stiffness: 180, damping: 24 });
      let autoPhase = 0.05;

      stageEl.addEventListener('pointermove', (e) => {
        const r = pill.getBoundingClientRect();
        progSp.set(FORMA.clamp((e.clientX - r.left) / Math.max(1, r.width), 0.02, 1));
      });
      stageEl.addEventListener('click', () => {
        idle.markInput();
        progSp.set(0.52);
      });

      FORMA.createLoop(({ dt }) => {
        const total = Number(FORMA.params.totalMins) || 10;
        const pace = Number(FORMA.params.readPace) || 1.0;

        if (idle.idle) {
          // Smooth breathing progression 12% -> 92% -> gently reverses & climbs
          autoPhase = (autoPhase + dt * 0.34 * pace) % 2.0;
          const pTarget = autoPhase < 1.0
            ? 0.12 + autoPhase * 0.78
            : 0.90 - (autoPhase - 1.0) * 0.42;
          progSp.set(FORMA.clamp(pTarget, 0.08, 0.98));
        }

        const p = FORMA.clamp(progSp.step(dt), 0.02, 1);
        const deg = (p * 360).toFixed(1);
        const accent = String(FORMA.params.accent || '#2563eb');
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        const trackC = isDark ? 'rgba(255,255,255,0.1)' : '#e0f2fe';
        pie.style.background = 'conic-gradient(' + accent + ' 0deg, ' + accent + ' ' + deg + 'deg, ' + trackC + ' ' + deg + 'deg)';
        bar.style.width = (p * 100).toFixed(1) + '%';

        const pct = Math.round(p * 100);
        const left = Math.max(1, Math.ceil((1 - p) * total));
        minsEl.textContent = pct >= 99 ? 'Finished ✓' : left + ' min left';
        pctEl.textContent = pct + '%';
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
        <div class="th-holder">
          <div class="th-toolbar" id="thBar">
            <button class="th-btn is-active" data-tool="0" type="button" aria-label="Bold"><strong>B</strong></button>
            <button class="th-btn" data-tool="1" type="button" aria-label="Italic"><em>I</em></button>
            <button class="th-btn" data-tool="2" type="button" aria-label="Highlight">
              <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M10.8 2.8l2.4 2.4-6.4 6.4-3.1.7.7-3.1 6.4-6.4z" />
              </svg>
            </button>
            <button class="th-btn" data-tool="3" type="button" aria-label="Comment">
              <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M3 3.8h10a1 1 0 0 1 1 1v5.6a1 1 0 0 1-1 1H6.5L3.5 13.5v-2.1H3a1 1 0 0 1-1-1V4.8a1 1 0 0 1 1-1z" />
              </svg>
            </button>
            <span class="th-tip"></span>
          </div>
          <div class="th-card">
            <p class="th-p">
              Design with
              <span class="th-mark" id="thMark"><span class="th-handle th-h-l"></span><span class="th-mark-bg" id="thMarkBg"></span><span class="th-mark-txt" id="thMarkTxt">measured restraint</span><span class="th-handle th-h-r"></span></span>
              and earn lasting trust through crisp, deterministic motion curves.
            </p>
            <div class="th-foot mono">
              <span class="th-f-dot"></span>
              <span>EDITORIAL DRAFT</span>
              <span class="th-f-sep">// #4</span>
            </div>
          </div>
        </div>
      </div>
    `,
    css: `
      .th-scene {
        position: relative;
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        background: #020305;
        overflow: hidden;
      }
      [data-theme="light"] .th-scene {
        background: #070a10;
      }
      .th-holder {
        position: relative;
        width: min(378px, 86vw);
        padding-top: 22px;
      }
      .th-toolbar {
        position: absolute;
        top: 2px;
        left: 110px;
        z-index: 6;
        height: 36px;
        padding: 0 5px;
        border-radius: 10px;
        background: linear-gradient(180deg, #1b2436 0%, #111622 100%);
        border: 1px solid color-mix(in srgb, var(--accent) 34%, rgba(255, 255, 255, 0.14));
        box-shadow:
          0 12px 28px rgba(0, 0, 0, 0.72),
          0 0 24px color-mix(in srgb, var(--accent) 26%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.12);
        display: inline-flex;
        align-items: center;
        gap: 3px;
        transform-origin: center bottom;
        will-change: transform, opacity;
      }
      .th-tip {
        position: absolute;
        bottom: -5px;
        left: 50%;
        width: 9px;
        height: 9px;
        margin-left: -4.5px;
        background: #121723;
        border-right: 1px solid color-mix(in srgb, var(--accent) 30%, rgba(255, 255, 255, 0.12));
        border-bottom: 1px solid color-mix(in srgb, var(--accent) 30%, rgba(255, 255, 255, 0.12));
        transform: rotate(45deg);
      }
      .th-btn {
        position: relative;
        z-index: 2;
        width: 28px;
        height: 26px;
        border-radius: 7px;
        border: none;
        background: transparent;
        color: #94a3b8;
        font-size: 12px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: background-color 180ms ease, color 180ms ease, box-shadow 180ms ease;
      }
      .th-btn em { font-family: Georgia, serif; font-style: italic; font-weight: 600; }
      .th-btn.is-active {
        background: color-mix(in srgb, var(--accent) 28%, rgba(255, 255, 255, 0.08));
        color: #93c5fd;
        box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--accent) 44%, transparent), 0 0 10px color-mix(in srgb, var(--accent) 28%, transparent);
      }
      .th-card {
        width: 100%;
        padding: 26px 24px 16px;
        border-radius: 16px;
        background: linear-gradient(180deg, #111621 0%, #0a0d14 100%);
        border: 1px solid rgba(255, 255, 255, 0.08);
        box-shadow: 0 24px 52px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.06);
        cursor: pointer;
      }
      .th-p {
        margin: 0 0 18px;
        font-size: 14.5px;
        line-height: 1.66;
        color: #94a3b8;
      }
      .th-mark {
        position: relative;
        display: inline-block;
        padding: 0 4px;
        color: #f8fafc;
      }
      .th-mark-bg {
        position: absolute;
        inset: 1px 0;
        border-radius: 4px;
        background: color-mix(in srgb, var(--accent) 30%, transparent);
        transform-origin: left center;
        pointer-events: none;
        will-change: transform;
      }
      .th-mark-txt {
        position: relative;
        z-index: 2;
      }
      .th-handle {
        position: absolute;
        top: 1px;
        bottom: 1px;
        width: 1.5px;
        background: color-mix(in srgb, var(--accent) 85%, #93c5fd);
        z-index: 3;
        pointer-events: none;
        transition: opacity 200ms ease;
      }
      .th-handle::before {
        content: "";
        position: absolute;
        left: -2px;
        width: 5.5px;
        height: 5.5px;
        border-radius: 50%;
        background: #93c5fd;
        box-shadow: 0 0 6px var(--accent);
      }
      .th-h-l { left: 0; }
      .th-h-l::before { top: -3px; }
      .th-h-r { right: 0; }
      .th-h-r::before { bottom: -3px; }
      .th-foot {
        display: flex;
        align-items: center;
        gap: 6px;
        font-size: 9px;
        letter-spacing: 0.12em;
        color: #475569;
      }
      .th-f-dot {
        width: 4px;
        height: 4px;
        border-radius: 50%;
        background: var(--accent);
      }
      .th-f-sep { opacity: 0.6; margin-left: 4px; }
    `,
    js: `
      const wrap = document.getElementById('thWrap');
      const bar = document.getElementById('thBar');
      const mark = document.getElementById('thMark');
      const markBg = document.getElementById('thMarkBg');
      const markTxt = document.getElementById('thMarkTxt');
      const handles = Array.from(mark.querySelectorAll('.th-handle'));
      const btns = Array.from(document.querySelectorAll('.th-btn'));

      function applyAccent() {
        if (FORMA.params.accent) {
          wrap.style.setProperty('--accent', String(FORMA.params.accent));
        }
      }
      applyAccent();

      const idle = FORMA.createIdleController(wrap, 2400);
      const popSp = new FORMA.Spring(0, { stiffness: 320, damping: 22 });
      const wipeSp = new FORMA.Spring(0.7, { stiffness: 210, damping: 24 });

      let open = false;
      let toolIdx = 0;
      let timer = 0;
      let phase = 0;

      function setTool(idx) {
        toolIdx = ((idx % btns.length) + btns.length) % btns.length;
        btns.forEach((b, i) => b.classList.toggle('is-active', i === toolIdx));
        markTxt.style.fontWeight = toolIdx === 0 ? '650' : '500';
        markTxt.style.fontStyle = toolIdx === 1 ? 'italic' : 'normal';
        markBg.style.opacity = toolIdx === 2 ? '1' : '0.82';
      }

      function setOpen(v) {
        open = v;
        popSp.set(open ? 1 : 0);
        wipeSp.set(open ? 1 : 0);
        handles.forEach((h) => { h.style.opacity = open ? '1' : '0'; });
      }

      btns.forEach((b, i) => b.addEventListener('click', (e) => {
        e.stopPropagation();
        idle.markInput();
        timer = 0;
        setOpen(true);
        setTool(i);
      }));
      wrap.addEventListener('click', () => {
        idle.markInput();
        timer = 0;
        setOpen(!open);
      });

      if (FORMA.onUpdate) {
        FORMA.onUpdate(({ params }) => {
          applyAccent();
          popSp.stiffness = Number(params.stiffness) || 320;
        });
      }

      setTool(0);
      setOpen(false);
      wipeSp.snap(0.2);
      wipeSp.set(1);

      FORMA.createLoop(({ dt, elapsed }) => {
        const period = Number(FORMA.params.cycleSec) || 3.4;
        if (idle.idle) {
          timer += dt;
          if (phase === 0 && timer >= 1.15) {
            phase = 1;
            timer = 0;
            setOpen(true);
          } else if (phase === 1 && timer >= 1.35) {
            phase = 2;
            timer = 0;
            setTool(1);
          } else if (phase === 2 && timer >= period - 1.0) {
            phase = 3;
            timer = 0;
            setOpen(false);
            setTool(0);
          } else if (phase === 3 && timer >= 1.2) {
            phase = 1;
            timer = 0;
            setOpen(true);
          }
        }
        const p = FORMA.clamp(popSp.step(dt), 0, 1.12);
        const w = FORMA.clamp(wipeSp.step(dt), 0, 1);
        const bob = Math.sin(elapsed * 2.2) * 1.2 * p;
        bar.style.transform = 'translate3d(0,' + ((1 - p) * 10 + bob).toFixed(1) + 'px,0) scale(' + (0.88 + p * 0.12).toFixed(3) + ')';
        bar.style.opacity = FORMA.clamp(p, 0, 1).toFixed(3);
        markBg.style.transform = 'scaleX(' + w.toFixed(3) + ')';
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
      { key: 'blurPx', labelZh: '初始雾度', labelEn: 'Fog Radius', type: 'range', defaultValue: 9, min: 4, max: 14, step: 1, unit: 'px' },
      { key: 'cycleSec', labelZh: '显影周期', labelEn: 'Cycle Period', type: 'range', defaultValue: 4.4, min: 1.8, max: 5.5, step: 0.2, unit: 's' },
      { key: 'accent', labelZh: '强调蓝', labelEn: 'Hint Accent', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
      <div class="hr-scene" id="hrCard">
        <div class="hr-aura" id="hrAura"></div>
        <div class="hr-pill is-open" id="hrStrip">
          <span class="hr-badge mono" id="hrBadge">HINT</span>
          <div class="hr-window">
            <div class="hr-answer" id="hrAns">Use damped spring</div>
            <div class="hr-veil" id="hrVeil"></div>
            <div class="hr-wipe" id="hrWipe"></div>
          </div>
          <button class="hr-eye" id="hrEye" type="button" aria-label="Toggle Hint">
            <svg class="hr-eye-open" viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
              <path d="M2.2 10s2.9-4.8 7.8-4.8 7.8 4.8 7.8 4.8-2.9 4.8-7.8 4.8S2.2 10 2.2 10z" />
              <circle cx="10" cy="10" r="2.2" fill="currentColor" stroke="none" />
            </svg>
            <svg class="hr-eye-closed" viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
              <path d="M3.2 8.8c1.6 2.1 4 3.2 6.8 3.2s5.2-1.1 6.8-3.2" />
              <path d="M6.2 11.4l-1 2M10 12.2v2.2M13.8 11.4l1 2" />
            </svg>
          </button>
        </div>
      </div>
    `,
    css: `
      .hr-scene {
        position: relative;
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        background: #ffffff;
        overflow: hidden;
      }
      [data-theme="dark"] .hr-scene {
        background: #050608;
      }
      .hr-aura {
        position: absolute;
        width: 390px;
        height: 116px;
        border-radius: 999px;
        background: radial-gradient(ellipse, color-mix(in srgb, var(--accent) 14%, transparent) 0%, transparent 72%);
        filter: blur(22px);
        pointer-events: none;
        transition: opacity 280ms ease;
      }
      .hr-pill {
        position: relative;
        z-index: 2;
        width: min(378px, 86vw);
        height: 54px;
        padding: 0 9px 0 12px;
        border-radius: 999px;
        background: #ffffff;
        border: 1px solid rgba(15, 23, 42, 0.08);
        box-shadow: 0 14px 36px rgba(15, 23, 42, 0.08), 0 2px 6px rgba(15, 23, 42, 0.03);
        display: flex;
        align-items: center;
        gap: 10px;
        cursor: pointer;
        transition: border-color 260ms ease, box-shadow 260ms ease;
      }
      [data-theme="dark"] .hr-pill {
        background: #141822;
        border-color: rgba(255, 255, 255, 0.1);
      }
      .hr-pill.is-open {
        border-color: color-mix(in srgb, var(--accent) 26%, rgba(15, 23, 42, 0.06));
        box-shadow:
          0 16px 38px color-mix(in srgb, var(--accent) 14%, rgba(15, 23, 42, 0.06)),
          0 2px 6px rgba(15, 23, 42, 0.03);
      }
      .hr-badge {
        height: 24px;
        padding: 0 9px;
        border-radius: 999px;
        background: #f1f5f9;
        color: #64748b;
        font-size: 9.5px;
        font-weight: 700;
        letter-spacing: 0.08em;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex: 0 0 auto;
        transition: background-color 240ms ease, color 240ms ease;
      }
      .hr-pill.is-open .hr-badge {
        background: color-mix(in srgb, var(--accent) 11%, #ffffff);
        color: var(--accent);
      }
      .hr-window {
        position: relative;
        flex: 1;
        height: 36px;
        border-radius: 999px;
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
      }
      .hr-answer {
        position: relative;
        z-index: 2;
        font-size: 13.5px;
        font-weight: 550;
        color: #0f172a;
        letter-spacing: -0.01em;
        white-space: nowrap;
        will-change: filter, transform, opacity;
      }
      [data-theme="dark"] .hr-answer {
        color: #f8fafc;
      }
      .hr-veil {
        position: absolute;
        inset: 0;
        border-radius: 999px;
        background: linear-gradient(90deg, rgba(224, 242, 254, 0.58), rgba(241, 245, 249, 0.72), rgba(224, 242, 254, 0.58));
        pointer-events: none;
        z-index: 3;
        will-change: opacity;
      }
      [data-theme="dark"] .hr-veil {
        background: linear-gradient(90deg, rgba(30, 41, 59, 0.75), rgba(51, 65, 85, 0.72), rgba(30, 41, 59, 0.75));
      }
      .hr-wipe {
        position: absolute;
        top: 0;
        bottom: 0;
        right: 0;
        width: 32%;
        background: linear-gradient(90deg, transparent, color-mix(in srgb, var(--accent) 14%, rgba(224, 242, 254, 0.85)));
        pointer-events: none;
        z-index: 4;
        will-change: transform, opacity;
      }
      .hr-eye {
        position: relative;
        width: 36px;
        height: 36px;
        flex: 0 0 36px;
        border-radius: 50%;
        border: 1px solid rgba(15, 23, 42, 0.08);
        background: #f1f5f9;
        color: #64748b;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: background 240ms ease, color 240ms ease, border-color 240ms ease, box-shadow 240ms ease;
      }
      .hr-pill.is-open .hr-eye {
        background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 72%, #60a5fa) 0%, var(--accent) 100%);
        border-color: transparent;
        color: #ffffff;
        box-shadow: 0 6px 16px color-mix(in srgb, var(--accent) 42%, transparent), inset 0 1px 0 rgba(255, 255, 255, 0.32);
      }
      .hr-eye-open, .hr-eye-closed {
        position: absolute;
        transition: opacity 200ms ease, transform 220ms ease;
      }
      .hr-eye-open { opacity: 0; transform: scale(0.72); }
      .hr-eye-closed { opacity: 1; transform: scale(1); }
      .hr-pill.is-open .hr-eye-open { opacity: 1; transform: scale(1); }
      .hr-pill.is-open .hr-eye-closed { opacity: 0; transform: scale(0.72); }
    `,
    js: `
      const card = document.getElementById('hrCard');
      const strip = document.getElementById('hrStrip');
      const aura = document.getElementById('hrAura');
      const ans = document.getElementById('hrAns');
      const veil = document.getElementById('hrVeil');
      const wipe = document.getElementById('hrWipe');

      function applyAccent() {
        if (FORMA.params.accent) {
          card.style.setProperty('--accent', String(FORMA.params.accent));
        }
      }
      applyAccent();
      if (FORMA.onUpdate) FORMA.onUpdate(applyAccent);

      const idle = FORMA.createIdleController(card, 2400);
      const revealSp = new FORMA.Spring(0, { stiffness: 190, damping: 24 });

      let revealed = false;
      let timer = 0;
      let phase = 0;

      function setRev(v) {
        revealed = v;
        strip.classList.toggle('is-open', revealed);
        aura.style.opacity = revealed ? '1' : '0';
        revealSp.set(revealed ? 1 : 0);
      }

      card.addEventListener('click', () => {
        idle.markInput();
        timer = 0;
        setRev(!revealed);
      });

      // Start blurred at t=0..1.25s, then de-fog cleanly for t=1.30s..3.00s, interactive click re-blurs
      setRev(false);
      revealSp.snap(0);

      FORMA.createLoop(({ dt }) => {
        const period = Number(FORMA.params.cycleSec) || 4.4;
        const maxBlur = Number(FORMA.params.blurPx) || 9;

        if (idle.idle) {
          timer += dt;
          if (phase === 0 && timer >= 1.25) {
            phase = 1;
            timer = 0;
            setRev(true);
          } else if (phase === 1 && timer >= period) {
            phase = 2;
            timer = 0;
            setRev(false);
          } else if (phase === 2 && timer >= 1.55) {
            phase = 1;
            timer = 0;
            setRev(true);
          }
        }

        const t = FORMA.clamp(revealSp.step(dt), 0, 1);
        const curBlur = (1 - t) * maxBlur;
        ans.style.filter = 'blur(' + curBlur.toFixed(2) + 'px)';
        ans.style.opacity = (0.45 + t * 0.55).toFixed(3);
        ans.style.transform = 'scale(' + (0.98 + t * 0.02).toFixed(4) + ')';
        veil.style.opacity = ((1 - t) * 0.92).toFixed(3);
        const wipeOp = Math.sin(t * Math.PI);
        wipe.style.opacity = (wipeOp * 0.85).toFixed(3);
        wipe.style.transform = 'translate3d(' + ((t - 0.5) * 90).toFixed(1) + 'px,0,0)';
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
        <div class="wm-card" id="wmCard">
          <div class="wm-top">
            <div class="wm-left">
              <span class="wm-dot"></span>
              <div class="wm-bars" id="wmBars"></div>
              <span class="wm-acc mono">99% ACC</span>
            </div>
            <div class="wm-badge mono">
              <span class="wm-num" id="wmNum">86</span>
              <span class="wm-unit">WPM</span>
            </div>
          </div>
          <div class="wm-typebox mono">
            <span class="wm-done" id="wmDone"></span><span class="wm-cursor"></span><span class="wm-rest" id="wmRest"></span>
          </div>
          <div class="wm-prog-track">
            <div class="wm-prog-fill" id="wmProg"></div>
          </div>
        </div>
      </div>
    `,
    css: `
      .wm-scene {
        position: relative;
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        background: #ffffff;
        overflow: hidden;
      }
      [data-theme="dark"] .wm-scene {
        background: #050608;
      }
      .wm-card {
        width: min(378px, 86vw);
        padding: 15px 18px 16px;
        border-radius: 18px;
        background: #ffffff;
        border: 1px solid rgba(15, 23, 42, 0.06);
        box-shadow: 0 18px 42px rgba(15, 23, 42, 0.08), 0 3px 8px rgba(15, 23, 42, 0.03);
        cursor: pointer;
      }
      [data-theme="dark"] .wm-card {
        background: #131722;
        border-color: rgba(255, 255, 255, 0.09);
        box-shadow: 0 22px 48px rgba(0, 0, 0, 0.6);
      }
      .wm-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 11px;
      }
      .wm-left {
        display: inline-flex;
        align-items: center;
        gap: 7px;
      }
      .wm-dot {
        width: 5px;
        height: 5px;
        border-radius: 50%;
        background: var(--accent);
        box-shadow: 0 0 6px color-mix(in srgb, var(--accent) 65%, transparent);
      }
      .wm-bars {
        display: inline-flex;
        align-items: flex-end;
        gap: 2px;
        height: 11px;
        width: 16px;
      }
      .wm-bar {
        flex: 1;
        height: 45%;
        border-radius: 1px;
        background: #94a3b8;
        will-change: height;
      }
      .wm-acc {
        font-size: 9.5px;
        font-weight: 600;
        letter-spacing: 0.06em;
        color: #64748b;
      }
      .wm-badge {
        height: 24px;
        padding: 0 10px;
        border-radius: 999px;
        background: color-mix(in srgb, var(--accent) 10%, #ffffff);
        border: 1px solid color-mix(in srgb, var(--accent) 22%, transparent);
        display: inline-flex;
        align-items: baseline;
        gap: 4px;
      }
      [data-theme="dark"] .wm-badge {
        background: color-mix(in srgb, var(--accent) 18%, #1e293b);
      }
      .wm-num {
        font-size: 13px;
        font-weight: 750;
        color: #0f172a;
      }
      [data-theme="dark"] .wm-num { color: #f8fafc; }
      .wm-unit {
        font-size: 8.5px;
        font-weight: 700;
        color: var(--accent);
        letter-spacing: 0.06em;
      }
      .wm-typebox {
        height: 44px;
        padding: 0 15px;
        border-radius: 11px;
        background: #f8fafc;
        border: 1px solid rgba(15, 23, 42, 0.045);
        display: flex;
        align-items: center;
        font-size: 13px;
        white-space: pre;
        overflow: hidden;
      }
      [data-theme="dark"] .wm-typebox {
        background: rgba(255, 255, 255, 0.04);
        border-color: rgba(255, 255, 255, 0.06);
      }
      .wm-done { color: #0f172a; font-weight: 550; }
      [data-theme="dark"] .wm-done { color: #f8fafc; }
      .wm-rest { color: #cbd5e1; }
      [data-theme="dark"] .wm-rest { color: #475569; }
      .wm-cursor {
        display: inline-block;
        width: 2px;
        height: 16px;
        border-radius: 1px;
        background: var(--accent);
        box-shadow: 0 0 8px color-mix(in srgb, var(--accent) 75%, transparent);
        margin: 0 0.5px;
      }
      .wm-prog-track {
        margin-top: 12px;
        height: 2.5px;
        border-radius: 99px;
        background: #eef2f7;
        overflow: hidden;
      }
      [data-theme="dark"] .wm-prog-track {
        background: rgba(255, 255, 255, 0.08);
      }
      .wm-prog-fill {
        height: 100%;
        width: 8%;
        border-radius: 99px;
        background: linear-gradient(90deg, var(--accent), color-mix(in srgb, var(--accent) 55%, #38bdf8));
        will-change: width;
      }
    `,
    js: `
      const scene = document.getElementById('wmScene');
      const card = document.getElementById('wmCard');
      const numEl = document.getElementById('wmNum');
      const barsWrap = document.getElementById('wmBars');
      const doneEl = document.getElementById('wmDone');
      const restEl = document.getElementById('wmRest');
      const progEl = document.getElementById('wmProg');

      function applyAccent() {
        if (FORMA.params.accent) {
          scene.style.setProperty('--accent', String(FORMA.params.accent));
        }
      }
      applyAccent();
      if (FORMA.onUpdate) FORMA.onUpdate(applyAccent);

      const bars = [];
      for (let i = 0; i < 4; i++) {
        const b = document.createElement('div');
        b.className = 'wm-bar';
        barsWrap.appendChild(b);
        bars.push(b);
      }

      const sentence = 'precision in every keystroke';
      let charPos = 0;
      let burst = 0;

      card.addEventListener('click', () => {
        burst = 14;
        charPos = Math.min(sentence.length, charPos + 4);
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const baseWpm = Number(FORMA.params.targetWpm) || 96;
        const vari = Number(FORMA.params.cadenceVar) || 10;
        burst = Math.max(0, burst - dt * 18);

        const frac = FORMA.clamp(charPos / sentence.length, 0, 1);
        const curWpm = Math.max(30, baseWpm - 12 + frac * 14 + Math.sin(elapsed * 2.4) * (vari * 0.35) + burst);
        const charsPerSec = (curWpm * 5) / 60;
        charPos += dt * charsPerSec;
        if (charPos > sentence.length + 10) charPos = 0;

        const cut = Math.min(sentence.length, Math.floor(charPos));
        doneEl.textContent = sentence.slice(0, cut);
        restEl.textContent = sentence.slice(cut);
        numEl.textContent = String(Math.round(curWpm));
        progEl.style.width = ((cut / sentence.length) * 100).toFixed(1) + '%';

        for (let i = 0; i < bars.length; i++) {
          const h = 25 + (Math.sin(elapsed * 7.2 - i * 1.1) * 0.5 + 0.5) * 72;
          bars[i].style.height = h.toFixed(1) + '%';
        }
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
      { key: 'cycleSec', labelZh: '演示节奏', labelEn: 'Cycle Period', type: 'range', defaultValue: 3.6, min: 1.8, max: 5.5, step: 0.2, unit: 's' },
      { key: 'stiffness', labelZh: '切换刚度', labelEn: 'Spring Stiffness', type: 'range', defaultValue: 300, min: 160, max: 460, step: 20 },
      { key: 'accent', labelZh: '聚焦边框色', labelEn: 'Focus Ring', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
      <div class="ir-scene" id="irCard">
        <div class="ir-field is-edit" id="irField">
          <span class="ir-doc-ico">
            <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M4.2 2.4h5.1L12.6 5.7v7.9a1 1 0 0 1-1 1H4.2a1 1 0 0 1-1-1V3.4a1 1 0 0 1 1-1z" />
              <path d="M9 2.6v3.2h3.2M5.5 8.5h5M5.5 11h3.4" />
            </svg>
          </span>
          <div class="ir-text-wrap">
            <span class="ir-text" id="irText">Q4 Design System</span><span class="ir-caret" id="irCaret"></span>
          </div>
          <div class="ir-actions" id="irActs">
            <button class="ir-save" id="irSave" type="button" aria-label="Save">
              <svg viewBox="0 0 16 16" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M3.2 8.4l3 3 6.5-6.8" />
              </svg>
            </button>
            <button class="ir-cancel" id="irCancel" type="button" aria-label="Cancel">
              <svg viewBox="0 0 16 16" width="10" height="10" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round">
                <path d="M4.2 4.2l7.6 7.6M11.8 4.2l-7.6 7.6" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    `,
    css: `
      .ir-scene {
        position: relative;
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        background: #ffffff;
        overflow: hidden;
      }
      [data-theme="dark"] .ir-scene {
        background: #050608;
      }
      .ir-field {
        width: min(378px, 86vw);
        height: 50px;
        padding: 0 11px 0 12px;
        border-radius: 13px;
        background: #ffffff;
        border: 1.5px solid rgba(15, 23, 42, 0.09);
        box-shadow: 0 10px 28px rgba(15, 23, 42, 0.06);
        display: flex;
        align-items: center;
        gap: 10px;
        cursor: text;
        transition: border-color 240ms ease, box-shadow 240ms ease;
      }
      [data-theme="dark"] .ir-field {
        background: #141822;
        border-color: rgba(255, 255, 255, 0.12);
      }
      .ir-field.is-edit {
        border-color: color-mix(in srgb, var(--accent) 82%, #60a5fa);
        box-shadow:
          0 0 0 3.5px color-mix(in srgb, var(--accent) 14%, transparent),
          0 12px 30px color-mix(in srgb, var(--accent) 12%, rgba(15, 23, 42, 0.06));
      }
      .ir-doc-ico {
        width: 26px;
        height: 26px;
        flex: 0 0 26px;
        border-radius: 7px;
        background: #f1f5f9;
        color: #64748b;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        transition: background-color 220ms ease, color 220ms ease;
      }
      .ir-field.is-edit .ir-doc-ico {
        background: color-mix(in srgb, var(--accent) 11%, #ffffff);
        color: var(--accent);
      }
      .ir-text-wrap {
        flex: 1;
        min-width: 0;
        display: flex;
        align-items: center;
        overflow: hidden;
        white-space: nowrap;
      }
      .ir-text {
        font-size: 13.5px;
        font-weight: 550;
        color: #0f172a;
        letter-spacing: -0.01em;
      }
      [data-theme="dark"] .ir-text { color: #f8fafc; }
      .ir-caret {
        display: inline-block;
        width: 1.8px;
        height: 16px;
        margin-left: 1px;
        border-radius: 1px;
        background: var(--accent);
        opacity: 0;
      }
      .ir-actions {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        flex: 0 0 auto;
        will-change: opacity, transform;
      }
      .ir-save {
        width: 26px;
        height: 26px;
        border-radius: 50%;
        border: none;
        background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 72%, #60a5fa) 0%, var(--accent) 100%);
        color: #ffffff;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        box-shadow: 0 4px 12px color-mix(in srgb, var(--accent) 36%, transparent);
      }
      .ir-cancel {
        width: 24px;
        height: 24px;
        border-radius: 50%;
        border: none;
        background: transparent;
        color: #94a3b8;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
      }
    `,
    js: `
      const card = document.getElementById('irCard');
      const field = document.getElementById('irField');
      const textEl = document.getElementById('irText');
      const caret = document.getElementById('irCaret');
      const acts = document.getElementById('irActs');
      const saveBtn = document.getElementById('irSave');
      const cancelBtn = document.getElementById('irCancel');

      function applyAccent() {
        if (FORMA.params.accent) {
          card.style.setProperty('--accent', String(FORMA.params.accent));
        }
      }
      applyAccent();

      const OLD_TITLE = 'Q4 Design System';
      const NEW_TITLE = 'Forma v2.4';

      const idle = FORMA.createIdleController(card, 2600);
      const actSp = new FORMA.Spring(1, { stiffness: 300, damping: 24 });

      let editing = true;
      let cycleT = 0;

      function setEdit(v) {
        editing = v;
        field.classList.toggle('is-edit', editing);
        actSp.set(editing ? 1 : 0);
      }

      field.addEventListener('click', () => {
        idle.markInput();
        setEdit(true);
        textEl.textContent = NEW_TITLE;
      });
      saveBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        idle.markInput();
        textEl.textContent = NEW_TITLE;
        setEdit(false);
      });
      cancelBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        idle.markInput();
        textEl.textContent = OLD_TITLE;
        setEdit(false);
      });

      if (FORMA.onUpdate) {
        FORMA.onUpdate(({ params }) => {
          applyAccent();
          actSp.stiffness = Number(params.stiffness) || 300;
        });
      }

      FORMA.createLoop(({ dt, elapsed }) => {
        const period = Number(FORMA.params.cycleSec) || 3.6;
        if (idle.idle) {
          cycleT = (cycleT + dt) % (period + 1.4);
          // 0..1.65s: focused showing OLD_TITLE cleanly
          // 1.65..2.35s: typing NEW_TITLE char by char
          // 2.35..3.95s: full NEW_TITLE focused
          // 3.95..5.0s: committed (clean saved state)
          if (cycleT < 1.65) {
            setEdit(true);
            textEl.textContent = OLD_TITLE;
          } else if (cycleT < 2.35) {
            setEdit(true);
            const u = (cycleT - 1.65) / 0.7;
            const n = Math.max(1, Math.min(NEW_TITLE.length, Math.floor(u * (NEW_TITLE.length + 1))));
            textEl.textContent = NEW_TITLE.slice(0, n);
          } else if (cycleT < 3.95) {
            setEdit(true);
            textEl.textContent = NEW_TITLE;
          } else {
            setEdit(false);
            textEl.textContent = NEW_TITLE;
          }
        }
        const t = FORMA.clamp(actSp.step(dt), 0, 1);
        acts.style.opacity = t.toFixed(3);
        acts.style.transform = 'scale(' + (0.86 + t * 0.14).toFixed(3) + ')';
        acts.style.pointerEvents = t > 0.2 ? 'auto' : 'none';
        const blink = editing && (Math.sin(elapsed * 7.5) > -0.35);
        caret.style.opacity = blink ? '1' : '0';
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
        <div class="ck-card" id="ckCard">
          <div class="ck-list" id="ckList">
            <button class="ck-row" data-i="0" type="button">
              <span class="ck-box">
                <svg viewBox="0 0 14 14" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M2.6 7.4l3 3 5.8-6.2" /></svg>
              </span>
              <span class="ck-lbl">Audit motion curves<span class="ck-strike"></span></span>
            </button>
            <button class="ck-row" data-i="1" type="button">
              <span class="ck-box">
                <svg viewBox="0 0 14 14" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M2.6 7.4l3 3 5.8-6.2" /></svg>
              </span>
              <span class="ck-lbl">Bake Retina MP4s<span class="ck-strike"></span></span>
            </button>
            <button class="ck-row" data-i="2" type="button">
              <span class="ck-box">
                <svg viewBox="0 0 14 14" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M2.6 7.4l3 3 5.8-6.2" /></svg>
              </span>
              <span class="ck-lbl">Ship to production<span class="ck-strike"></span></span>
            </button>
          </div>
        </div>
      </div>
    `,
    css: `
      .ck-scene {
        position: relative;
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        background: #ffffff;
        overflow: hidden;
      }
      [data-theme="dark"] .ck-scene {
        background: #050608;
      }
      .ck-card {
        width: min(322px, 84vw);
        padding: 10px 18px;
        border-radius: 18px;
        background: #ffffff;
        border: 1px solid rgba(15, 23, 42, 0.06);
        box-shadow: 0 18px 44px rgba(15, 23, 42, 0.08), 0 3px 8px rgba(15, 23, 42, 0.03);
      }
      [data-theme="dark"] .ck-card {
        background: #141822;
        border-color: rgba(255, 255, 255, 0.09);
        box-shadow: 0 22px 48px rgba(0, 0, 0, 0.6);
      }
      .ck-list {
        display: flex;
        flex-direction: column;
      }
      .ck-row {
        width: 100%;
        padding: 14px 4px;
        border: none;
        border-bottom: 1px solid rgba(15, 23, 42, 0.05);
        background: transparent;
        display: flex;
        align-items: center;
        gap: 13px;
        cursor: pointer;
        text-align: left;
      }
      .ck-row:last-child { border-bottom: none; }
      [data-theme="dark"] .ck-row {
        border-bottom-color: rgba(255, 255, 255, 0.06);
      }
      .ck-box {
        width: 20px;
        height: 20px;
        border-radius: 6px;
        border: 1.5px solid #cbd5e1;
        background: #ffffff;
        color: transparent;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex: 0 0 20px;
        will-change: transform;
        transition: background 200ms ease, border-color 200ms ease, color 180ms ease, box-shadow 200ms ease;
      }
      [data-theme="dark"] .ck-box {
        background: rgba(255, 255, 255, 0.04);
        border-color: rgba(255, 255, 255, 0.18);
      }
      .ck-row.is-done .ck-box {
        background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 72%, #60a5fa) 0%, var(--accent) 100%);
        border-color: transparent;
        color: #ffffff;
        box-shadow: 0 4px 12px color-mix(in srgb, var(--accent) 36%, transparent);
      }
      .ck-lbl {
        position: relative;
        font-size: 13.5px;
        font-weight: 550;
        color: #1e293b;
        letter-spacing: -0.01em;
      }
      [data-theme="dark"] .ck-lbl { color: #f1f5f9; }
      .ck-strike {
        position: absolute;
        left: 0;
        right: 0;
        top: 52%;
        height: 1.5px;
        border-radius: 2px;
        background: #94a3b8;
        transform-origin: left center;
        transform: scaleX(0);
        will-change: transform;
      }
    `,
    js: `
      const scene = document.getElementById('ckScene');
      const card = document.getElementById('ckCard');

      function applyAccent() {
        if (FORMA.params.accent) {
          scene.style.setProperty('--accent', String(FORMA.params.accent));
        }
      }
      applyAccent();

      const rows = Array.from(document.querySelectorAll('.ck-row')).map((el, i) => ({
        el,
        box: el.querySelector('.ck-box'),
        lbl: el.querySelector('.ck-lbl'),
        strike: el.querySelector('.ck-strike'),
        done: i === 0,
        strikeSp: new FORMA.Spring(i === 0 ? 1 : 0, { stiffness: 300, damping: 24 }),
        popSp: new FORMA.Spring(1, { stiffness: 360, damping: 16 }),
      }));

      const idle = FORMA.createIdleController(card, 2400);
      let timer = 0;
      let step = 1; // 1 -> check row 1, 2 -> check row 2, 3 -> hold, 4 -> reset to row 0

      function syncRow(r, impulse) {
        r.el.classList.toggle('is-done', r.done);
        r.strikeSp.set(r.done ? 1 : 0);
        if (impulse) r.popSp.impulse(r.done ? 2.4 : -1.0);
      }

      rows.forEach((r) => {
        r.el.addEventListener('click', () => {
          idle.markInput();
          r.done = !r.done;
          syncRow(r, true);
        });
        syncRow(r, false);
      });

      if (FORMA.onUpdate) {
        FORMA.onUpdate(({ params }) => {
          applyAccent();
          const st = Number(params.stiffness) || 300;
          rows.forEach((r) => { r.strikeSp.stiffness = st; });
        });
      }

      FORMA.createLoop(({ dt }) => {
        if (idle.idle) {
          timer += dt;
          if (step === 1 && timer >= 0.85) {
            timer = 0;
            step = 2;
            rows[1].done = true;
            syncRow(rows[1], true);
          } else if (step === 2 && timer >= 0.95) {
            timer = 0;
            step = 3;
            rows[2].done = true;
            syncRow(rows[2], true);
          } else if (step === 3 && timer >= 1.65) {
            timer = 0;
            step = 1;
            rows[1].done = false;
            rows[2].done = false;
            syncRow(rows[1], false);
            syncRow(rows[2], false);
          }
        }
        const dim = Number(FORMA.params.dimOp) || 0.44;
        for (let i = 0; i < rows.length; i++) {
          const r = rows[i];
          const s = FORMA.clamp(r.strikeSp.step(dt), 0, 1);
          const p = r.popSp.step(dt);
          r.strike.style.transform = 'scaleX(' + s.toFixed(3) + ')';
          r.lbl.style.opacity = FORMA.lerp(1, dim, s).toFixed(3);
          r.box.style.transform = 'scale(' + p.toFixed(3) + ')';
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
        <div class="cd-ambient"></div>
        <div class="cd-pill" id="cdPill">
          <div class="cd-groups mono" id="cdDrums"></div>
          <div class="cd-track">
            <div class="cd-fill" id="cdFill"><span class="cd-flare"></span></div>
          </div>
        </div>
      </div>
    `,
    css: `
      .cd-scene {
        position: relative;
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        background: #020305;
        overflow: hidden;
      }
      [data-theme="light"] .cd-scene {
        background: #070a10;
      }
      .cd-ambient {
        position: absolute;
        width: 400px;
        height: 155px;
        border-radius: 50%;
        background: radial-gradient(circle, color-mix(in srgb, var(--accent) 22%, transparent) 0%, transparent 72%);
        filter: blur(28px);
        pointer-events: none;
      }
      .cd-pill {
        position: relative;
        z-index: 2;
        padding: 15px 20px 18px;
        border-radius: 20px;
        background: linear-gradient(180deg, #151b28 0%, #090c13 100%);
        border: 1px solid rgba(255, 255, 255, 0.1);
        box-shadow: 0 26px 60px rgba(0, 0, 0, 0.8), inset 0 1px 0 rgba(255, 255, 255, 0.12);
        cursor: pointer;
      }
      .cd-groups {
        display: inline-flex;
        align-items: center;
        gap: 11px;
      }
      .cd-pair {
        position: relative;
        height: 54px;
        padding: 0 14px;
        border-radius: 12px;
        background: linear-gradient(180deg, #1b2333 0%, #0d111b 100%);
        border: 1px solid rgba(255, 255, 255, 0.08);
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.09), inset 0 -3px 8px rgba(0, 0, 0, 0.6);
        display: inline-flex;
        align-items: center;
        gap: 2px;
      }
      .cd-pair::after {
        content: "";
        position: absolute;
        left: 3px;
        right: 3px;
        top: 50%;
        height: 1px;
        background: rgba(0, 0, 0, 0.42);
        box-shadow: 0 1px 0 rgba(255, 255, 255, 0.04);
        pointer-events: none;
      }
      .cd-col {
        position: relative;
        width: 21px;
        height: 44px;
        overflow: hidden;
        -webkit-mask-image: linear-gradient(180deg, transparent 0%, #000 15%, #000 85%, transparent 100%);
        mask-image: linear-gradient(180deg, transparent 0%, #000 15%, #000 85%, transparent 100%);
      }
      .cd-strip {
        display: flex;
        flex-direction: column;
        will-change: transform;
      }
      .cd-digit {
        height: 44px;
        line-height: 44px;
        text-align: center;
        font-size: 27px;
        font-weight: 700;
        color: #f8fafc;
        text-shadow: 0 1px 3px rgba(0, 0, 0, 0.6);
      }
      .cd-sep {
        display: inline-flex;
        flex-direction: column;
        gap: 7px;
        padding: 0 2px;
      }
      .cd-sep i {
        display: block;
        width: 4.5px;
        height: 4.5px;
        border-radius: 50%;
        background: var(--accent);
        box-shadow: 0 0 9px var(--accent);
      }
      .cd-track {
        position: absolute;
        left: 22px;
        right: 22px;
        bottom: 5px;
        height: 2.5px;
        border-radius: 99px;
        background: rgba(255, 255, 255, 0.07);
      }
      .cd-fill {
        position: relative;
        height: 100%;
        width: 92%;
        border-radius: 99px;
        background: linear-gradient(90deg, color-mix(in srgb, var(--accent) 45%, #2563eb), var(--accent));
        box-shadow: 0 0 12px color-mix(in srgb, var(--accent) 80%, transparent);
        will-change: width;
      }
      .cd-flare {
        position: absolute;
        right: -4px;
        top: -1.5px;
        width: 18px;
        height: 5.5px;
        border-radius: 99px;
        background: radial-gradient(ellipse, #ffffff 0%, var(--accent) 52%, transparent 80%);
        filter: blur(1.6px);
      }
    `,
    js: `
      const scene = document.getElementById('cdScene');
      const pill = document.getElementById('cdPill');
      const drumsWrap = document.getElementById('cdDrums');
      const fillEl = document.getElementById('cdFill');

      function applyAccent() {
        if (FORMA.params.accent) {
          scene.style.setProperty('--accent', String(FORMA.params.accent));
        }
      }
      applyAccent();

      const DIGIT_H = 44;
      const strips = [];

      function buildPair() {
        const pair = document.createElement('div');
        pair.className = 'cd-pair';
        for (let k = 0; k < 2; k++) {
          const col = document.createElement('div');
          col.className = 'cd-col';
          const strip = document.createElement('div');
          strip.className = 'cd-strip';
          for (let d = 0; d <= 9; d++) {
            const item = document.createElement('div');
            item.className = 'cd-digit';
            item.textContent = String(d);
            strip.appendChild(item);
          }
          col.appendChild(strip);
          pair.appendChild(col);
          strips.push({ strip, sp: new FORMA.Spring(0, { stiffness: 190, damping: 22 }) });
        }
        drumsWrap.appendChild(pair);
      }

      for (let g = 0; g < 3; g++) {
        buildPair();
        if (g < 2) {
          const sep = document.createElement('span');
          sep.className = 'cd-sep';
          sep.innerHTML = '<i></i><i></i>';
          drumsWrap.appendChild(sep);
        }
      }

      const START_SEC = 14 * 60 + 57;
      let remaining = START_SEC;
      let accum = 0;
      let linePhase = 0;

      function applyDigits(sec, snap) {
        const s = Math.max(0, Math.floor(sec));
        const h = Math.floor(s / 3600) % 24;
        const m = Math.floor((s % 3600) / 60);
        const sc = s % 60;
        const str = String(h).padStart(2, '0') + String(m).padStart(2, '0') + String(sc).padStart(2, '0');
        for (let i = 0; i < 6; i++) {
          const d = Number(str[i]);
          if (snap) strips[i].sp.snap(d);
          else strips[i].sp.set(d);
        }
      }

      pill.addEventListener('click', () => {
        remaining = remaining > 5 ? remaining - 1 : START_SEC;
        applyDigits(remaining, false);
      });

      if (FORMA.onUpdate) {
        FORMA.onUpdate(({ params }) => {
          applyAccent();
          const st = Number(params.stiffness) || 280;
          strips.forEach((s) => { s.sp.stiffness = st; });
        });
      }

      applyDigits(remaining, true);

      FORMA.createLoop(({ dt }) => {
        const rate = Number(FORMA.params.tickRate) || 1.15;
        accum += dt * rate;
        linePhase = (linePhase + dt * 0.24 * rate) % 1.0;

        if (accum >= 1) {
          const dec = Math.floor(accum);
          accum -= dec;
          remaining = remaining > 14 * 60 + 48 ? remaining - dec : START_SEC;
          applyDigits(remaining, false);
        }
        for (let i = 0; i < strips.length; i++) {
          const v = strips[i].sp.step(dt);
          strips[i].strip.style.transform = 'translate3d(0,' + (-v * DIGIT_H).toFixed(2) + 'px,0)';
        }
        const barPct = FORMA.clamp((1 - linePhase) * 96 + 4, 6, 100);
        fillEl.style.width = barPct.toFixed(1) + '%';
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
        <div class="sz-card">
          <div class="sz-spec">
            <div class="sz-glow"></div>
            <div class="sz-frame" id="szFrame">
              <div class="sz-rule sz-rule-top"></div>
              <div class="sz-rule sz-rule-bot"></div>
              <div class="sz-bracket"></div>
              <div class="sz-aa" id="szText">Aa</div>
            </div>
            <div class="sz-dots" id="szDots">
              <span class="sz-dot is-on"></span>
              <span class="sz-dot"></span>
              <span class="sz-dot"></span>
            </div>
          </div>
          <div class="sz-bar">
            <button class="sz-btn" id="szMinus" type="button" aria-label="Decrease">−</button>
            <span class="sz-val mono"><strong id="szVal">28</strong><span class="sz-px">px</span></span>
            <button class="sz-btn" id="szPlus" type="button" aria-label="Increase">+</button>
          </div>
        </div>
      </div>
    `,
    css: `
      .sz-scene {
        position: relative;
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        background: #020305;
        overflow: hidden;
      }
      [data-theme="light"] .sz-scene {
        background: #070a10;
      }
      .sz-card {
        width: min(326px, 84vw);
        padding: 15px 16px 14px;
        border-radius: 18px;
        background: linear-gradient(180deg, #131823 0%, #0a0d14 100%);
        border: 1px solid rgba(255, 255, 255, 0.09);
        box-shadow: 0 24px 56px rgba(0, 0, 0, 0.78), inset 0 1px 0 rgba(255, 255, 255, 0.08);
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      .sz-spec {
        position: relative;
        height: 124px;
        border-radius: 12px;
        background: radial-gradient(ellipse 80% 70% at 50% 42%, rgba(56, 189, 248, 0.08) 0%, #080b11 72%);
        border: 1px solid rgba(255, 255, 255, 0.06);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        overflow: hidden;
      }
      .sz-glow {
        position: absolute;
        width: 150px;
        height: 80px;
        border-radius: 50%;
        background: radial-gradient(circle, color-mix(in srgb, var(--accent) 18%, transparent) 0%, transparent 72%);
        filter: blur(18px);
        pointer-events: none;
      }
      .sz-frame {
        position: relative;
        width: 82%;
        height: 46px;
        display: flex;
        align-items: center;
        justify-content: center;
        will-change: height;
      }
      .sz-rule {
        position: absolute;
        left: 0;
        right: 0;
        height: 1px;
        background: linear-gradient(90deg, transparent, rgba(148, 163, 184, 0.2) 14%, rgba(148, 163, 184, 0.2) 86%, transparent);
      }
      .sz-rule-top { top: 0; }
      .sz-rule-bot { bottom: 0; }
      .sz-bracket {
        position: absolute;
        right: 8px;
        top: 0;
        bottom: 0;
        width: 6px;
        border-right: 1px solid color-mix(in srgb, var(--accent) 45%, rgba(255, 255, 255, 0.2));
        border-top: 1px solid color-mix(in srgb, var(--accent) 45%, rgba(255, 255, 255, 0.2));
        border-bottom: 1px solid color-mix(in srgb, var(--accent) 45%, rgba(255, 255, 255, 0.2));
      }
      .sz-aa {
        position: relative;
        z-index: 2;
        font-size: 28px;
        font-weight: 500;
        line-height: 1;
        letter-spacing: -0.02em;
        color: #f8fafc;
        text-shadow: 0 0 18px color-mix(in srgb, var(--accent) 28%, transparent);
      }
      .sz-dots {
        position: absolute;
        bottom: 8px;
        display: inline-flex;
        gap: 5px;
      }
      .sz-dot {
        width: 4px;
        height: 4px;
        border-radius: 50%;
        background: rgba(148, 163, 184, 0.26);
        transition: background-color 200ms ease, width 200ms ease;
      }
      .sz-dot.is-on {
        width: 10px;
        border-radius: 99px;
        background: var(--accent);
        box-shadow: 0 0 8px var(--accent);
      }
      .sz-bar {
        height: 36px;
        padding: 0 26px;
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .sz-btn {
        width: 28px;
        height: 28px;
        border-radius: 50%;
        border: 1px solid rgba(255, 255, 255, 0.1);
        background: #161c29;
        color: #cbd5e1;
        font-size: 14px;
        font-weight: 600;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: background 180ms ease, color 180ms ease, border-color 180ms ease, box-shadow 180ms ease, transform 120ms ease;
      }
      .sz-btn.is-hot, .sz-btn:hover {
        background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 75%, #93c5fd) 0%, color-mix(in srgb, var(--accent) 85%, #2563eb) 100%);
        border-color: transparent;
        color: #ffffff;
        box-shadow: 0 0 16px color-mix(in srgb, var(--accent) 60%, transparent);
      }
      .sz-btn:active { transform: scale(0.92); }
      .sz-val {
        font-size: 13px;
        color: #f8fafc;
        display: inline-flex;
        align-items: baseline;
        gap: 3px;
      }
      .sz-px {
        font-size: 10px;
        color: #64748b;
      }
    `,
    js: `
      const wrap = document.getElementById('szWrap');
      const frameEl = document.getElementById('szFrame');
      const minus = document.getElementById('szMinus');
      const plus = document.getElementById('szPlus');
      const valEl = document.getElementById('szVal');
      const textEl = document.getElementById('szText');
      const dots = Array.from(document.querySelectorAll('.sz-dot'));

      function applyAccent() {
        if (FORMA.params.accent) {
          wrap.style.setProperty('--accent', String(FORMA.params.accent));
        }
      }
      applyAccent();
      if (FORMA.onUpdate) FORMA.onUpdate(applyAccent);

      const idle = FORMA.createIdleController(wrap, 2400);
      const sizeSp = new FORMA.Spring(18, { stiffness: 220, damping: 22 });
      const STEPS = [18, 28, 40, 48];
      let stepIdx = 0;
      let timer = 0;
      let hotBtn = null;
      let hotT = 0;

      function goToSize(px, btnEl) {
        const mn = Number(FORMA.params.minSize) || 18;
        const mx = Number(FORMA.params.maxSize) || 48;
        const clamped = FORMA.clamp(px, mn, mx);
        sizeSp.set(clamped);
        if (btnEl) {
          hotBtn = btnEl;
          hotT = 0.55;
        }
      }

      minus.addEventListener('click', () => {
        idle.markInput();
        stepIdx = Math.max(0, stepIdx - 1);
        goToSize(STEPS[stepIdx], minus);
      });
      plus.addEventListener('click', () => {
        idle.markInput();
        stepIdx = Math.min(STEPS.length - 1, stepIdx + 1);
        goToSize(STEPS[stepIdx], plus);
      });
      wrap.addEventListener('click', (e) => {
        if (e.target.closest('.sz-btn')) return;
        idle.markInput();
        stepIdx = stepIdx >= STEPS.length - 1 ? 0 : stepIdx + 1;
        goToSize(STEPS[stepIdx], stepIdx === 0 ? minus : plus);
      });

      FORMA.createLoop(({ dt }) => {
        if (idle.idle) {
          timer += dt;
          if (stepIdx < STEPS.length - 1 && timer >= 0.85) {
            timer = 0;
            stepIdx++;
            goToSize(STEPS[stepIdx], plus);
          } else if (stepIdx === STEPS.length - 1 && timer >= 1.65) {
            timer = 0;
            stepIdx = 0;
            goToSize(STEPS[0], minus);
          }
        }

        if (hotT > 0) hotT = Math.max(0, hotT - dt);
        minus.classList.toggle('is-hot', hotBtn === minus && hotT > 0);
        plus.classList.toggle('is-hot', hotBtn === plus && hotT > 0);

        const s = sizeSp.step(dt);
        textEl.style.fontSize = s.toFixed(2) + 'px';
        frameEl.style.height = (s * 1.15 + 10).toFixed(1) + 'px';
        valEl.textContent = String(Math.round(s));

        const mn = Number(FORMA.params.minSize) || 18;
        const mx = Number(FORMA.params.maxSize) || 48;
        const frac = FORMA.clamp((s - mn) / Math.max(1, mx - mn), 0, 1);
        const activeDot = frac < 0.3 ? 0 : (frac < 0.72 ? 1 : 2);
        dots.forEach((d, i) => d.classList.toggle('is-on', i === activeDot));
      });
    `,
  },
];
