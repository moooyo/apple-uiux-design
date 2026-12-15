import type { ComponentItem } from '../../engine/types';

export const MOTION_GROUP_08: ComponentItem[] = [
  // 174. Optical Lens Weight Wave
  {
    slug: 'motion-weight-wave',
    section: 'motion',
    group: 'typography',
    titleZh: '光学透镜扫过字重波浪',
    titleEn: 'Optical Lens Weight Wave',
    summaryZh: '悬浮光学透镜掠过标题字形，逐字平滑调制字重、微缩放与垂直浮起，支持光标实时接管扫过。',
    summaryEn: 'Traveling optical lens wave smoothly modulating per-glyph font weight and subtle scale across a display title.',
    tags: ['微交互', '光学材质'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'waveSpeed', labelZh: '波浪速度', labelEn: 'Wave Speed', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.2, step: 0.1, unit: 'x' },
      { key: 'lensRadius', labelZh: '透镜半径', labelEn: 'Lens Radius', type: 'range', defaultValue: 74, min: 36, max: 130, step: 4, unit: 'px' },
      { key: 'accent', labelZh: '透镜高光', labelEn: 'Lens Accent', type: 'color', defaultValue: '#007aff' },
    ],
    html: `
      <div class="ww-stage" id="wwStage">
        <div class="ww-card">
          <div class="ww-kicker mono">OPTICAL VARIABLE WEIGHT</div>
          <div class="ww-line-wrap" id="wwWrap">
            <div class="ww-lens" id="wwLens"></div>
            <div class="ww-word" id="wwWord">OPTICAL FLOW</div>
          </div>
          <div class="ww-sub">Move pointer horizontally to sweep the focal lens</div>
        </div>
      </div>
    `,
    css: `
      .ww-stage {
        width: 440px;
        height: 210px;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: ew-resize;
      }
      .ww-card {
        width: 420px;
        padding: 28px 24px 24px;
        border-radius: 24px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 18px 42px rgba(0,0,0,0.07);
        text-align: center;
      }
      .ww-kicker {
        font-size: 10px;
        letter-spacing: 0.14em;
        color: var(--ink-3);
        margin-bottom: 14px;
      }
      .ww-line-wrap {
        position: relative;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 12px 16px;
        border-radius: 16px;
      }
      .ww-lens {
        position: absolute;
        top: 4px;
        bottom: 4px;
        left: 0;
        width: 86px;
        border-radius: 999px;
        background: color-mix(in srgb, var(--accent) 13%, transparent);
        border: 1px solid color-mix(in srgb, var(--accent) 34%, transparent);
        box-shadow: 0 6px 20px color-mix(in srgb, var(--accent) 16%, transparent), inset 0 1px 0 rgba(255,255,255,0.65);
        pointer-events: none;
        will-change: transform;
      }
      .ww-word {
        position: relative;
        z-index: 2;
        display: inline-flex;
        font-size: 34px;
        letter-spacing: -0.02em;
        color: var(--ink);
        line-height: 1;
      }
      .ww-glyph {
        display: inline-block;
        white-space: pre;
        will-change: transform;
      }
      .ww-sub {
        margin-top: 14px;
        font-size: 11.5px;
        color: var(--ink-2);
      }
    `,
    js: `
      const stageEl = document.getElementById('wwStage');
      const wrapEl = document.getElementById('wwWrap');
      const wordEl = document.getElementById('wwWord');
      const lensEl = document.getElementById('wwLens');

      const text = 'OPTICAL FLOW';
      wordEl.textContent = '';
      const glyphs = [];
      for (let i = 0; i < text.length; i++) {
        const sp = document.createElement('span');
        sp.className = 'ww-glyph';
        sp.textContent = text[i];
        wordEl.appendChild(sp);
        glyphs.push(sp);
      }

      const idle = FORMA.createIdleController(stageEl, 2000);
      const lensX = new FORMA.Spring(120, { stiffness: 220, damping: 24 });
      let clickBoost = new FORMA.Spring(0, { stiffness: 240, damping: 16 });

      stageEl.addEventListener('pointermove', (e) => {
        const r = wrapEl.getBoundingClientRect();
        lensX.set(FORMA.clamp(e.clientX - r.left, 0, r.width));
      });
      stageEl.addEventListener('click', () => {
        clickBoost.impulse(3.5);
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const wr = wrapEl.getBoundingClientRect();
        const spd = Number(FORMA.params.waveSpeed) || 1.0;
        const rad = Number(FORMA.params.lensRadius) || 74;

        if (idle.idle) {
          const u = (Math.sin(elapsed * 1.45 * spd) * 0.5 + 0.5);
          lensX.set(u * wr.width);
        }

        const lx = lensX.step(dt);
        const boost = Math.max(0, clickBoost.step(dt));
        const lensW = Math.max(52, rad * 1.25);
        lensEl.style.width = lensW.toFixed(1) + 'px';
        lensEl.style.transform = 'translate3d(' + (lx - lensW / 2).toFixed(1) + 'px,0,0)';

        for (let i = 0; i < glyphs.length; i++) {
          const g = glyphs[i];
          const gr = g.getBoundingClientRect();
          const gx = gr.left - wr.left + gr.width / 2;
          const dist = Math.abs(gx - lx);
          const influence = Math.exp(-(dist * dist) / (2 * (rad * 0.58) * (rad * 0.58)));
          const weight = Math.round(280 + influence * 620);
          const sc = 1 + influence * (0.22 + boost * 0.08);
          const ty = -influence * 4.5;
          g.style.fontWeight = String(weight);
          g.style.transform = 'translate3d(0,' + ty.toFixed(2) + 'px,0) scale(' + sc.toFixed(3) + ')';
          g.style.color = influence > 0.55 ? 'var(--accent)' : 'var(--ink)';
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
    summaryZh: '深空质感机械翻牌指示板，逐格翻动字符解码精选标题，点击即刻切换下一条航显信息。',
    summaryEn: 'Dark mechanical split-flap board cycling crisp characters to reveal curated headlines.',
    tags: ['暗黑质感', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'flipRate', labelZh: '翻牌速度', labelEn: 'Flip Rate', type: 'range', defaultValue: 18, min: 8, max: 32, step: 2, unit: 'Hz' },
      { key: 'holdSec', labelZh: '停留时长', labelEn: 'Hold Time', type: 'range', defaultValue: 2.2, min: 1.0, max: 4.5, step: 0.2, unit: 's' },
      { key: 'accent', labelZh: '指示灯色', labelEn: 'Status Lamp', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="sf-board" id="sfBoard">
        <div class="sf-top mono">
          <span class="sf-lamp"></span>
          <span>GATE 08 · FORMA DEPARTURES</span>
          <span id="sfIdx">01/04</span>
        </div>
        <div class="sf-cells" id="sfCells"></div>
      </div>
    `,
    css: `
      .sf-board {
        width: 432px;
        padding: 18px 18px 20px;
        border-radius: 20px;
        background: var(--card-bg);
        border: 1px solid var(--line-strong);
        box-shadow: 0 24px 52px rgba(0,0,0,0.38), inset 0 1px 0 rgba(255,255,255,0.08);
        cursor: pointer;
      }
      .sf-top {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 10px;
        letter-spacing: 0.1em;
        color: var(--ink-2);
        margin-bottom: 14px;
      }
      .sf-top span:last-child { margin-left: auto; }
      .sf-lamp {
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: var(--accent);
        box-shadow: 0 0 9px var(--accent);
      }
      .sf-cells {
        display: grid;
        grid-template-columns: repeat(12, 1fr);
        gap: 5px;
      }
      .sf-cell {
        position: relative;
        height: 48px;
        border-radius: 7px;
        background: linear-gradient(180deg, #1d1e22 0%, #151619 49%, #0e0f12 50%, #18191e 100%);
        border: 1px solid rgba(255,255,255,0.1);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 21px;
        font-weight: 700;
        color: #f8fafc;
        box-shadow: inset 0 1px 0 rgba(255,255,255,0.08), 0 4px 10px rgba(0,0,0,0.32);
        overflow: hidden;
        will-change: transform;
      }
      [data-theme="light"] .sf-cell {
        background: linear-gradient(180deg, #27272a 0%, #18181b 49%, #09090b 50%, #1f1f23 100%);
      }
      .sf-cell::after {
        content: "";
        position: absolute;
        left: 0;
        right: 0;
        top: 50%;
        height: 1.5px;
        background: rgba(0,0,0,0.65);
        box-shadow: 0 1px 0 rgba(255,255,255,0.08);
      }
    `,
    js: `
      const board = document.getElementById('sfBoard');
      const cellsWrap = document.getElementById('sfCells');
      const idxEl = document.getElementById('sfIdx');

      const ALPHA = ' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
      const WORDS = ['FORMA STUDIO', 'OPTICAL FLOW', '60FPS MOTION', 'LIQUID GLASS'];
      const COLS = 12;

      const cells = [];
      for (let i = 0; i < COLS; i++) {
        const el = document.createElement('div');
        el.className = 'sf-cell mono';
        el.textContent = ' ';
        cellsWrap.appendChild(el);
        cells.push({ el, curIdx: 0, targetIdx: 0, flipPulse: 0 });
      }

      const idle = FORMA.createIdleController(board, 2600);
      let wordIdx = 0;
      let holdTimer = 0;
      let stepAccum = 0;

      function setWord(idx) {
        wordIdx = ((idx % WORDS.length) + WORDS.length) % WORDS.length;
        const w = WORDS[wordIdx].padEnd(COLS, ' ');
        idxEl.textContent = '0' + (wordIdx + 1) + '/0' + WORDS.length;
        for (let i = 0; i < COLS; i++) {
          const pos = ALPHA.indexOf(w[i]);
          cells[i].targetIdx = pos >= 0 ? pos : 0;
          if (cells[i].curIdx === cells[i].targetIdx) {
            cells[i].curIdx = (cells[i].curIdx + 3 + (i % 5)) % ALPHA.length;
          }
        }
      }

      board.addEventListener('click', () => {
        idle.markInput();
        holdTimer = 0;
        setWord(wordIdx + 1);
      });

      setWord(0);

      FORMA.createLoop(({ dt }) => {
        const rate = Number(FORMA.params.flipRate) || 18;
        const hold = Number(FORMA.params.holdSec) || 2.2;
        stepAccum += dt * rate;

        let settled = true;
        if (stepAccum >= 1) {
          const ticks = Math.floor(stepAccum);
          stepAccum -= ticks;
          for (let i = 0; i < COLS; i++) {
            const c = cells[i];
            if (c.curIdx !== c.targetIdx) {
              settled = false;
              c.curIdx = (c.curIdx + 1) % ALPHA.length;
              c.el.textContent = ALPHA[c.curIdx];
              c.flipPulse = 1;
            }
          }
        } else {
          for (let i = 0; i < COLS; i++) {
            if (cells[i].curIdx !== cells[i].targetIdx) { settled = false; break; }
          }
        }

        for (let i = 0; i < COLS; i++) {
          const c = cells[i];
          if (c.flipPulse > 0) {
            c.flipPulse = Math.max(0, c.flipPulse - dt * 9);
            c.el.style.transform = 'scaleY(' + (1 - c.flipPulse * 0.14).toFixed(3) + ')';
          } else {
            c.el.style.transform = 'scaleY(1)';
          }
        }

        if (settled && idle.idle) {
          holdTimer += dt;
          if (holdTimer >= hold) {
            holdTimer = 0;
            setWord(wordIdx + 1);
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
    summaryZh: '无限流动的编辑体排版文字带，穿过中央悬浮液态玻璃透镜带时产生清晰放大与折射反差。',
    summaryEn: 'Infinite editorial marquee visibly magnified and refracted behind a central frosted glass lens strip.',
    tags: ['液态玻璃', '光学材质'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'scrollSpeed', labelZh: '流动速度', labelEn: 'Scroll Speed', type: 'range', defaultValue: 64, min: 20, max: 140, step: 4, unit: 'px/s' },
      { key: 'magnify', labelZh: '折射倍率', labelEn: 'Lens Scale', type: 'range', defaultValue: 1.18, min: 1.04, max: 1.32, step: 0.02, unit: 'x' },
      { key: 'accent', labelZh: '玻璃边缘色', labelEn: 'Glass Rim', type: 'color', defaultValue: '#0284c7' },
    ],
    html: `
      <div class="rm-frame" id="rmFrame">
        <div class="rm-track-base" id="rmBase"></div>
        <div class="rm-lens" id="rmLens">
          <div class="rm-lens-inner" id="rmInner">
            <div class="rm-track-mag" id="rmMag"></div>
          </div>
          <div class="rm-lens-sheen"></div>
        </div>
      </div>
    `,
    css: `
      .rm-frame {
        position: relative;
        width: 444px;
        height: 152px;
        border-radius: 22px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 18px 42px rgba(0,0,0,0.07);
        overflow: hidden;
        display: flex;
        align-items: center;
        cursor: ew-resize;
      }
      .rm-track-base, .rm-track-mag {
        position: absolute;
        left: 0;
        top: 50%;
        white-space: nowrap;
        font-size: 38px;
        font-weight: 700;
        letter-spacing: -0.03em;
        will-change: transform;
      }
      .rm-track-base {
        color: var(--ink-3);
        opacity: 0.45;
      }
      .rm-lens {
        position: absolute;
        top: 14px;
        bottom: 14px;
        left: 0;
        width: 162px;
        border-radius: 18px;
        background: var(--glass-bg);
        border: 1.5px solid color-mix(in srgb, var(--accent) 42%, var(--glass-border));
        box-shadow: 0 16px 34px rgba(0,0,0,0.12), inset 0 1px 0 rgba(255,255,255,0.85), inset 0 -1px 0 rgba(0,0,0,0.08);
        backdrop-filter: blur(8px) saturate(1.4);
        overflow: hidden;
        will-change: transform;
      }
      .rm-lens-inner {
        position: absolute;
        inset: 0;
        overflow: hidden;
      }
      .rm-track-mag {
        color: var(--ink);
        text-shadow: 0 1px 12px color-mix(in srgb, var(--accent) 26%, transparent);
      }
      .rm-lens-sheen {
        position: absolute;
        inset: 0;
        background: linear-gradient(125deg, rgba(255,255,255,0.42) 0%, transparent 46%, rgba(255,255,255,0.12) 100%);
        pointer-events: none;
      }
      [data-theme="dark"] .rm-lens-sheen {
        background: linear-gradient(125deg, rgba(255,255,255,0.18) 0%, transparent 46%, rgba(255,255,255,0.06) 100%);
      }
    `,
    js: `
      const frame = document.getElementById('rmFrame');
      const baseTrack = document.getElementById('rmBase');
      const magTrack = document.getElementById('rmMag');
      const lens = document.getElementById('rmLens');

      const phrase = 'LIQUID GLASS · OPTICAL MOTION · APPLE CRAFT · ';
      baseTrack.textContent = phrase + phrase + phrase;
      magTrack.textContent = phrase + phrase + phrase;

      const idle = FORMA.createIdleController(frame, 2000);
      const lensX = new FORMA.Spring(141, { stiffness: 210, damping: 24 });
      let offset = 0;

      frame.addEventListener('pointermove', (e) => {
        const r = frame.getBoundingClientRect();
        lensX.set(FORMA.clamp(e.clientX - r.left - 81, 16, r.width - 178));
      });
      frame.addEventListener('click', () => {
        offset += 90;
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const spd = Number(FORMA.params.scrollSpeed) || 64;
        const mag = Number(FORMA.params.magnify) || 1.18;
        const loopW = baseTrack.offsetWidth / 3 || 620;
        offset = (offset + dt * spd) % loopW;

        if (idle.idle) {
          lensX.set(141 + Math.sin(elapsed * 0.85) * 68);
        }
        const lx = lensX.step(dt);
        lens.style.transform = 'translate3d(' + lx.toFixed(1) + 'px,0,0)';
        baseTrack.style.transform = 'translate3d(' + (-offset).toFixed(1) + 'px,-50%,0)';
        // Keep magnified track optically aligned to lens center
        const magX = -offset - lx + 81 * (1 - mag);
        magTrack.style.transformOrigin = 'left center';
        magTrack.style.transform = 'translate3d(' + magX.toFixed(1) + 'px,-50%,0) scale(' + mag.toFixed(3) + ')';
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
    summaryZh: '冷蓝色垂直激光扫描线自左向右掠过密文矩阵，所经之处瞬间解密为清晰等宽标题。',
    summaryEn: 'Monospace cipher text decrypting left-to-right behind a glowing vertical cold-blue scanline.',
    tags: ['暗黑质感', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'scanSpeed', labelZh: '扫描速度', labelEn: 'Scan Speed', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.2, step: 0.1, unit: 'x' },
      { key: 'beamGlow', labelZh: '光束辉光', labelEn: 'Laser Bloom', type: 'range', defaultValue: 1.0, min: 0.3, max: 1.6, step: 0.1 },
      { key: 'accent', labelZh: '激光色调', labelEn: 'Laser Color', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="ls-box" id="lsBox">
        <div class="ls-head mono">
          <span>CIPHER DECODE · AES-256</span>
          <span id="lsPct">0%</span>
        </div>
        <div class="ls-stage" id="lsStage">
          <div class="ls-line mono" id="lsLine1"></div>
          <div class="ls-line ls-sub mono" id="lsLine2"></div>
          <div class="ls-beam" id="lsBeam"></div>
        </div>
      </div>
    `,
    css: `
      .ls-box {
        width: 420px;
        padding: 20px 22px;
        border-radius: 20px;
        background: var(--card-bg);
        border: 1px solid var(--line-strong);
        box-shadow: 0 22px 50px rgba(0,0,0,0.36);
        cursor: ew-resize;
      }
      .ls-head {
        display: flex;
        justify-content: space-between;
        font-size: 10px;
        letter-spacing: 0.1em;
        color: var(--ink-2);
        margin-bottom: 14px;
      }
      .ls-stage {
        position: relative;
        padding: 16px 12px;
        border-radius: 12px;
        background: var(--card-surface);
        border: 1px solid var(--line);
        overflow: hidden;
      }
      .ls-line {
        font-size: 20px;
        font-weight: 700;
        letter-spacing: 0.06em;
        color: var(--ink);
        white-space: pre;
        line-height: 1.4;
      }
      .ls-sub {
        font-size: 12.5px;
        font-weight: 500;
        color: var(--ink-2);
        margin-top: 4px;
      }
      .ls-ch-enc { color: var(--accent); opacity: 0.72; }
      .ls-beam {
        position: absolute;
        top: 0;
        bottom: 0;
        left: 0;
        width: 3px;
        background: #ffffff;
        box-shadow: 0 0 14px var(--accent), 0 0 32px var(--accent);
        pointer-events: none;
        will-change: transform;
      }
    `,
    js: `
      const box = document.getElementById('lsBox');
      const stageEl = document.getElementById('lsStage');
      const line1El = document.getElementById('lsLine1');
      const line2El = document.getElementById('lsLine2');
      const beamEl = document.getElementById('lsBeam');
      const pctEl = document.getElementById('lsPct');

      const TARGET1 = 'OPTICAL ENGINE READY';
      const TARGET2 = 'VERIFYING 60FPS PIPELINE...';
      const GLYPHS = '!@#$%^&*01<>[]/=+-_';

      const idle = FORMA.createIdleController(box, 2000);
      const scanSp = new FORMA.Spring(0, { stiffness: 180, damping: 24 });
      let autoPhase = 0;
      let frameTick = 0;

      box.addEventListener('pointermove', (e) => {
        const r = stageEl.getBoundingClientRect();
        scanSp.set(FORMA.clamp((e.clientX - r.left) / r.width, 0, 1));
      });
      box.addEventListener('click', () => {
        autoPhase = 0;
        scanSp.snap(0);
      });

      function renderCipher(el, target, prog, salt) {
        const cut = Math.floor(prog * target.length);
        let html = '';
        for (let i = 0; i < target.length; i++) {
          if (i < cut) {
            html += target[i];
          } else {
            const ch = target[i] === ' ' ? ' ' : GLYPHS[(i * 7 + salt) % GLYPHS.length];
            html += '<span class="ls-ch-enc">' + ch + '</span>';
          }
        }
        el.innerHTML = html;
      }

      FORMA.createLoop(({ dt }) => {
        const spd = Number(FORMA.params.scanSpeed) || 1.0;
        const glow = Number(FORMA.params.beamGlow) || 1.0;

        if (idle.idle) {
          autoPhase = (autoPhase + dt * 0.42 * spd) % 1.45;
          const p = FORMA.clamp(autoPhase, 0, 1);
          scanSp.set(p);
        }

        const p = FORMA.clamp(scanSp.step(dt), 0, 1);
        frameTick++;
        const salt = Math.floor(frameTick / 3);
        renderCipher(line1El, TARGET1, p, salt);
        renderCipher(line2El, TARGET2, FORMA.clamp((p - 0.08) / 0.92, 0, 1), salt + 5);

        const w = stageEl.offsetWidth || 370;
        beamEl.style.transform = 'translate3d(' + (p * w).toFixed(1) + 'px,0,0)';
        beamEl.style.opacity = (p > 0.01 && p < 0.99 ? glow : 0.25).toFixed(2);
        pctEl.textContent = Math.round(p * 100) + '%';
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
    summaryZh: '标题字母逐一受重力坠落，在极细基线上呈现弹性碰撞回弹与挤压形变后整齐落位。',
    summaryEn: 'Individual display letters dropping under gravity with elastic bounce into crisp baseline alignment.',
    tags: ['弹簧动画', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'gravity', labelZh: '重力加速度', labelEn: 'Gravity', type: 'range', defaultValue: 1350, min: 700, max: 2200, step: 50 },
      { key: 'bounce', labelZh: '弹跳系数', labelEn: 'Restitution', type: 'range', defaultValue: 0.62, min: 0.3, max: 0.84, step: 0.04 },
      { key: 'accent', labelZh: '基线色', labelEn: 'Baseline Accent', type: 'color', defaultValue: '#007aff' },
    ],
    html: `
      <div class="gt-card" id="gtCard">
        <div class="gt-stage" id="gtStage">
          <div class="gt-word" id="gtWord"></div>
          <div class="gt-baseline"></div>
        </div>
        <div class="gt-hint mono">CLICK TO DROP · HOVER LETTER TO BOUNCE</div>
      </div>
    `,
    css: `
      .gt-card {
        width: 404px;
        height: 226px;
        padding: 18px 24px;
        border-radius: 24px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 18px 42px rgba(0,0,0,0.07);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: space-between;
        cursor: pointer;
        overflow: hidden;
      }
      .gt-stage {
        position: relative;
        width: 100%;
        flex: 1;
        display: flex;
        align-items: flex-end;
        justify-content: center;
        padding-bottom: 18px;
      }
      .gt-word {
        display: flex;
        gap: 6px;
        font-size: 54px;
        font-weight: 800;
        letter-spacing: -0.04em;
        line-height: 1;
        color: var(--ink);
      }
      .gt-letter {
        display: inline-block;
        transform-origin: bottom center;
        will-change: transform;
      }
      .gt-letter.is-accent { color: var(--accent); }
      .gt-baseline {
        position: absolute;
        left: 14px;
        right: 14px;
        bottom: 16px;
        height: 2px;
        border-radius: 99px;
        background: linear-gradient(90deg, transparent, var(--accent), transparent);
        opacity: 0.48;
      }
      .gt-hint {
        font-size: 10px;
        letter-spacing: 0.08em;
        color: var(--ink-3);
      }
    `,
    js: `
      const card = document.getElementById('gtCard');
      const wordEl = document.getElementById('gtWord');
      const WORD = 'SPRING';

      const letters = [];
      for (let i = 0; i < WORD.length; i++) {
        const el = document.createElement('span');
        el.className = 'gt-letter' + (i === WORD.length - 1 ? ' is-accent' : '');
        el.textContent = WORD[i];
        wordEl.appendChild(el);
        const obj = { el, y: -110 - i * 16, vy: 0, delay: i * 0.07, squash: 0 };
        el.addEventListener('pointerenter', () => {
          obj.vy = -340;
          obj.delay = 0;
        });
        letters.push(obj);
      }

      const idle = FORMA.createIdleController(card, 2400);
      let restTimer = 0;

      function dropAll() {
        restTimer = 0;
        letters.forEach((l, i) => {
          l.y = -115 - i * 14;
          l.vy = 0;
          l.delay = i * 0.075;
          l.squash = 0;
        });
      }

      card.addEventListener('click', () => {
        idle.markInput();
        dropAll();
      });

      FORMA.createLoop(({ dt }) => {
        const g = Number(FORMA.params.gravity) || 1350;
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
            if (l.y > 0) {
              l.y = 0;
              if (Math.abs(l.vy) > 45) {
                l.squash = Math.min(0.28, Math.abs(l.vy) / 1400);
                l.vy = -l.vy * e;
                allAtRest = false;
              } else {
                l.vy = 0;
              }
            } else {
              allAtRest = false;
            }
          }
          l.squash = Math.max(0, l.squash - dt * 2.8);
          const sx = 1 + l.squash;
          const sy = 1 - l.squash * 0.8;
          l.el.style.transform = 'translate3d(0,' + l.y.toFixed(2) + 'px,0) scale(' + sx.toFixed(3) + ',' + sy.toFixed(3) + ')';
        }

        if (allAtRest && idle.idle) {
          restTimer += dt;
          if (restTimer > 1.35) dropAll();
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
    summaryZh: '冷蓝激光笔尖沿连绵 SVG 书法曲线逐段灼刻签名路径，伴随细腻辉光与重绘循环。',
    summaryEn: 'Continuous flowing SVG calligraphy stroke drawn by a glowing cold-blue laser tip.',
    tags: ['暗黑质感', '光学材质'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'drawSpeed', labelZh: '书写速度', labelEn: 'Draw Speed', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.2, step: 0.1, unit: 'x' },
      { key: 'strokeW', labelZh: '笔锋粗细', labelEn: 'Stroke Width', type: 'range', defaultValue: 2.6, min: 1.2, max: 4.5, step: 0.2, unit: 'px' },
      { key: 'accent', labelZh: '冷光色调', labelEn: 'Laser Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="sig-card" id="sigCard">
        <div class="sig-grid"></div>
        <svg viewBox="0 0 380 170" width="380" height="170">
          <defs>
            <filter id="sigGlow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="4" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <path id="sigGhost" d="M36,118 C48,68 78,28 96,34 C112,40 82,124 98,128 C114,132 138,76 154,78 C168,80 152,118 172,118 C192,118 206,72 224,78 C240,84 226,116 244,116 C264,116 276,66 296,74 C312,80 296,116 320,112 C338,108 348,94 358,88 M68,140 C138,130 236,126 336,134" fill="none" stroke="var(--line)" stroke-width="1.2" stroke-linecap="round" />
          <path id="sigPath" d="M36,118 C48,68 78,28 96,34 C112,40 82,124 98,128 C114,132 138,76 154,78 C168,80 152,118 172,118 C192,118 206,72 224,78 C240,84 226,116 244,116 C264,116 276,66 296,74 C312,80 296,116 320,112 C338,108 348,94 358,88 M68,140 C138,130 236,126 336,134" fill="none" stroke="var(--accent)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" filter="url(#sigGlow)" />
          <circle id="sigHalo" cx="36" cy="118" r="11" fill="var(--accent)" opacity="0.32" filter="url(#sigGlow)" />
          <circle id="sigTip" cx="36" cy="118" r="3.6" fill="#ffffff" />
        </svg>
        <div class="sig-foot mono">SIGNED · STUDIO VERIFIED</div>
      </div>
    `,
    css: `
      .sig-card {
        position: relative;
        width: 408px;
        height: 214px;
        border-radius: 22px;
        background: var(--card-bg);
        border: 1px solid var(--line-strong);
        box-shadow: 0 22px 50px rgba(0,0,0,0.34);
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        cursor: pointer;
      }
      .sig-grid {
        position: absolute;
        inset: 0;
        background-image: radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px);
        background-size: 18px 18px;
        pointer-events: none;
      }
      [data-theme="light"] .sig-grid {
        background-image: radial-gradient(rgba(0,0,0,0.08) 1px, transparent 1px);
      }
      .sig-foot {
        position: absolute;
        bottom: 12px;
        right: 18px;
        font-size: 10px;
        letter-spacing: 0.1em;
        color: var(--ink-3);
      }
    `,
    js: `
      const card = document.getElementById('sigCard');
      const path = document.getElementById('sigPath');
      const tip = document.getElementById('sigTip');
      const halo = document.getElementById('sigHalo');

      const totalLen = path.getTotalLength();
      path.setAttribute('stroke-dasharray', totalLen.toFixed(1));

      let progress = 0.08;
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
        const sw = Number(FORMA.params.strokeW) || 2.6;
        path.setAttribute('stroke-width', sw.toFixed(1));

        if (progress < 1) {
          progress = Math.min(1, progress + dt * 0.44 * spd);
        } else {
          hold += dt;
          if (hold > 1.3) {
            progress = 0;
            hold = 0;
          }
        }

        const drawn = progress * totalLen;
        path.setAttribute('stroke-dashoffset', (totalLen - drawn).toFixed(2));
        const pt = path.getPointAtLength(Math.min(totalLen, drawn));
        tip.setAttribute('cx', pt.x.toFixed(1));
        tip.setAttribute('cy', pt.y.toFixed(1));
        halo.setAttribute('cx', pt.x.toFixed(1));
        halo.setAttribute('cy', pt.y.toFixed(1));
        const tipOp = progress < 0.995 ? 1 : Math.max(0, 1 - hold * 2.2);
        tip.setAttribute('opacity', tipOp.toFixed(3));
        halo.setAttribute('opacity', (tipOp * 0.36).toFixed(3));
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
    summaryZh: '杂志文章卡片顶端的丝绸书签带，可下拉或点击触发弹簧锁止并切换已收藏阅读状态。',
    summaryEn: 'Top editorial silk ribbon pulling down smoothly with spring latch and saved state.',
    tags: ['微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'pullDepth', labelZh: '下拉深度', labelEn: 'Latch Depth', type: 'range', defaultValue: 56, min: 34, max: 76, step: 2, unit: 'px' },
      { key: 'stiffness', labelZh: '锁止刚度', labelEn: 'Spring Stiffness', type: 'range', defaultValue: 260, min: 150, max: 420, step: 20 },
      { key: 'accent', labelZh: '丝带色彩', labelEn: 'Silk Color', type: 'color', defaultValue: '#ff3b30' },
    ],
    html: `
      <div class="bm-card" id="bmCard">
        <div class="bm-ribbon-slot" id="bmSlot">
          <div class="bm-ribbon" id="bmRibbon">
            <span class="bm-ribbon-icon" id="bmIcon">★</span>
          </div>
        </div>
        <div class="bm-meta mono" id="bmMeta">ISSUE 14 · READING LIST</div>
        <div class="bm-title">Designing Calm Optical Interfaces</div>
        <p class="bm-body">Great typography breathes when motion respects human rhythm, weight, and physical stillness.</p>
        <div class="bm-status" id="bmStatus">Click or pull ribbon to bookmark</div>
      </div>
    `,
    css: `
      .bm-card {
        position: relative;
        width: 344px;
        padding: 26px 24px 20px;
        border-radius: 22px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 18px 40px rgba(0,0,0,0.08);
        overflow: hidden;
      }
      .bm-ribbon-slot {
        position: absolute;
        top: 0;
        right: 26px;
        width: 34px;
        height: 112px;
        cursor: grab;
        touch-action: none;
        z-index: 4;
      }
      .bm-ribbon-slot:active { cursor: grabbing; }
      .bm-ribbon {
        position: absolute;
        top: -42px;
        left: 0;
        width: 34px;
        height: 92px;
        background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 88%, #000) 0%, var(--accent) 100%);
        clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 82%, 0 100%);
        box-shadow: 0 8px 18px rgba(255,59,48,0.28);
        display: flex;
        align-items: flex-end;
        justify-content: center;
        padding-bottom: 22px;
        will-change: transform;
      }
      .bm-ribbon-icon {
        font-size: 13px;
        color: rgba(255,255,255,0.92);
        transition: transform 220ms ease;
      }
      .bm-meta {
        font-size: 10px;
        letter-spacing: 0.1em;
        color: var(--ink-3);
        margin-bottom: 8px;
      }
      .bm-title {
        font-size: 19px;
        font-weight: 700;
        letter-spacing: -0.02em;
        color: var(--ink);
        padding-right: 42px;
        line-height: 1.25;
        margin-bottom: 10px;
      }
      .bm-body {
        margin: 0 0 14px;
        font-size: 13px;
        line-height: 1.55;
        color: var(--ink-2);
      }
      .bm-status {
        font-size: 11.5px;
        font-weight: 600;
        color: var(--accent);
      }
    `,
    js: `
      const card = document.getElementById('bmCard');
      const slot = document.getElementById('bmSlot');
      const ribbon = document.getElementById('bmRibbon');
      const status = document.getElementById('bmStatus');

      const idle = FORMA.createIdleController(card, 2400);
      const ySp = new FORMA.Spring(0, { stiffness: 260, damping: 18 });
      let saved = false;
      let dragging = false;
      let startY = 0;
      let timer = 0.7;

      function setSaved(val) {
        saved = val;
        const depth = Number(FORMA.params.pullDepth) || 56;
        ySp.set(saved ? depth * 0.68 : 0);
        status.textContent = saved ? '✓ Saved to Reading List' : 'Click or pull ribbon to bookmark';
      }

      slot.addEventListener('pointerdown', (e) => {
        dragging = true;
        startY = e.clientY;
        slot.setPointerCapture(e.pointerId);
      });
      slot.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const dy = FORMA.clamp(e.clientY - startY, -10, 72);
        const depth = Number(FORMA.params.pullDepth) || 56;
        ySp.snap(FORMA.clamp((saved ? depth * 0.68 : 0) + dy, 0, depth));
      });
      slot.addEventListener('pointerup', () => {
        if (!dragging) return;
        dragging = false;
        const depth = Number(FORMA.params.pullDepth) || 56;
        setSaved(ySp.value > depth * 0.34);
      });
      card.addEventListener('click', () => {
        idle.markInput();
        setSaved(!saved);
      });

      FORMA.onUpdate(({ params }) => {
        ySp.stiffness = Number(params.stiffness) || 260;
      });

      FORMA.createLoop(({ dt }) => {
        if (idle.idle && !dragging) {
          timer += dt;
          if (timer > 1.8) {
            timer = 0;
            setSaved(!saved);
          }
        }
        const y = ySp.step(dt);
        ribbon.style.transform = 'translate3d(0,' + y.toFixed(1) + 'px,0)';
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
    summaryZh: '沉浸写作字数计数器与环形目标进度环联动，达成 100% 目标时迸发绿色庆祝脉冲。',
    summaryEn: 'Live typing counter paired with a filling circular goal ring and celebration pulse at 100%.',
    tags: ['微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'goalWords', labelZh: '目标字数', labelEn: 'Word Goal', type: 'range', defaultValue: 500, min: 200, max: 1000, step: 50 },
      { key: 'typingPace', labelZh: '输入速率', labelEn: 'Typing Pace', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.2, step: 0.1, unit: 'x' },
      { key: 'accent', labelZh: '进度环色', labelEn: 'Ring Color', type: 'color', defaultValue: '#007aff' },
    ],
    html: `
      <div class="wg-card" id="wgCard">
        <div class="wg-ring-wrap">
          <svg viewBox="0 0 88 88" width="84" height="84">
            <circle cx="44" cy="44" r="35" fill="none" stroke="var(--card-surface)" stroke-width="6" />
            <circle id="wgArc" cx="44" cy="44" r="35" fill="none" stroke="var(--accent)" stroke-width="6" stroke-linecap="round" transform="rotate(-90 44 44)" stroke-dasharray="219.9" stroke-dashoffset="219.9" />
          </svg>
          <div class="wg-pct mono" id="wgPct">0%</div>
        </div>
        <div class="wg-info">
          <div class="wg-kicker mono">DAILY DRAFT GOAL</div>
          <div class="wg-count tabular"><span id="wgCur">0</span> <span class="wg-of">/ <span id="wgGoal">500</span> words</span></div>
          <div class="wg-preview" id="wgPrev">Crafting tactile motion…<span class="wg-caret"></span></div>
        </div>
      </div>
    `,
    css: `
      .wg-card {
        width: 372px;
        padding: 20px 22px;
        border-radius: 22px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 18px 40px rgba(0,0,0,0.07);
        display: flex;
        align-items: center;
        gap: 18px;
        cursor: pointer;
      }
      .wg-ring-wrap {
        position: relative;
        width: 84px;
        height: 84px;
        flex: 0 0 84px;
        display: flex;
        align-items: center;
        justify-content: center;
        will-change: transform;
      }
      .wg-pct {
        position: absolute;
        font-size: 15px;
        font-weight: 700;
        color: var(--ink);
      }
      .wg-info { flex: 1; min-width: 0; }
      .wg-kicker { font-size: 10px; letter-spacing: 0.1em; color: var(--ink-3); margin-bottom: 4px; }
      .wg-count { font-size: 22px; font-weight: 750; color: var(--ink); letter-spacing: -0.02em; }
      .wg-of { font-size: 13px; font-weight: 500; color: var(--ink-2); }
      .wg-preview {
        margin-top: 8px;
        font-size: 12px;
        color: var(--ink-2);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .wg-caret {
        display: inline-block;
        width: 1.5px;
        height: 12px;
        background: var(--accent);
        vertical-align: -1px;
        margin-left: 2px;
      }
    `,
    js: `
      const card = document.getElementById('wgCard');
      const ringWrap = card.querySelector('.wg-ring-wrap');
      const arc = document.getElementById('wgArc');
      const pctEl = document.getElementById('wgPct');
      const curEl = document.getElementById('wgCur');
      const goalEl = document.getElementById('wgGoal');
      const prevEl = document.getElementById('wgPrev');

      const CIRC = 2 * Math.PI * 35;
      const sample = 'Every subtle curve shapes how typography feels in motion and calm stillness.';
      const pulseSp = new FORMA.Spring(1, { stiffness: 320, damping: 16 });

      let words = 260;
      let celebrated = false;
      let holdDone = 0;

      card.addEventListener('click', () => {
        const goal = Number(FORMA.params.goalWords) || 500;
        if (words >= goal) {
          words = 120;
          celebrated = false;
          holdDone = 0;
        } else {
          words = Math.min(goal, words + Math.round(goal * 0.22));
          pulseSp.impulse(1.4);
        }
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const goal = Number(FORMA.params.goalWords) || 500;
        const pace = Number(FORMA.params.typingPace) || 1.0;
        goalEl.textContent = String(goal);

        if (words < goal) {
          words = Math.min(goal, words + dt * 58 * pace);
        } else {
          if (!celebrated) {
            celebrated = true;
            pulseSp.impulse(3.0);
          }
          holdDone += dt;
          if (holdDone > 1.7) {
            words = Math.round(goal * 0.25);
            celebrated = false;
            holdDone = 0;
          }
        }

        const ratio = FORMA.clamp(words / goal, 0, 1);
        arc.setAttribute('stroke-dashoffset', (CIRC * (1 - ratio)).toFixed(2));
        arc.setAttribute('stroke', ratio >= 1 ? 'var(--apple-green)' : 'var(--accent)');
        pctEl.textContent = Math.round(ratio * 100) + '%';
        curEl.textContent = String(Math.round(words));

        const chars = Math.max(8, Math.floor(ratio * sample.length));
        const blink = Math.sin(elapsed * 7) > 0 ? 1 : 0;
        prevEl.innerHTML = sample.slice(0, chars) + '<span class="wg-caret" style="opacity:' + blink + '"></span>';
        ringWrap.style.transform = 'scale(' + pulseSp.step(dt).toFixed(3) + ')';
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
    summaryZh: '分段胶囊滑动切换按钮，令编辑阅读段落平滑过渡于 Sans、Serif 与 Mono 三种字体风格。',
    summaryEn: 'Segmented pill smoothly transitioning an editorial passage between Sans, Serif, and Mono.',
    tags: ['微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'cycleSec', labelZh: '切换周期', labelEn: 'Cycle Period', type: 'range', defaultValue: 2.0, min: 1.0, max: 4.0, step: 0.2, unit: 's' },
      { key: 'stiffness', labelZh: '滑块刚度', labelEn: 'Thumb Spring', type: 'range', defaultValue: 320, min: 160, max: 480, step: 20 },
      { key: 'accent', labelZh: '高亮色', labelEn: 'Active Tint', type: 'color', defaultValue: '#007aff' },
    ],
    html: `
      <div class="fs-card" id="fsCard">
        <div class="fs-seg" id="fsSeg">
          <div class="fs-thumb" id="fsThumb"></div>
          <button class="fs-btn" data-idx="0" type="button">Sans</button>
          <button class="fs-btn" data-idx="1" type="button">Serif</button>
          <button class="fs-btn" data-idx="2" type="button">Mono</button>
        </div>
        <div class="fs-passage" id="fsPassage">
          <div class="fs-h">On Typography &amp; Rhythm</div>
          <p class="fs-p">Good letters vanish into meaning, guiding the reader effortlessly across each measured line.</p>
        </div>
      </div>
    `,
    css: `
      .fs-card {
        width: 372px;
        padding: 20px 22px 22px;
        border-radius: 22px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 18px 40px rgba(0,0,0,0.07);
        display: flex;
        flex-direction: column;
        gap: 18px;
      }
      .fs-seg {
        position: relative;
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        padding: 4px;
        border-radius: 999px;
        background: var(--card-surface);
        border: 1px solid var(--line);
      }
      .fs-thumb {
        position: absolute;
        top: 4px;
        bottom: 4px;
        left: 4px;
        width: calc((100% - 8px) / 3);
        border-radius: 999px;
        background: var(--card-bg);
        box-shadow: 0 3px 10px rgba(0,0,0,0.1);
        will-change: transform;
      }
      .fs-btn {
        position: relative;
        z-index: 2;
        height: 30px;
        border: none;
        background: transparent;
        color: var(--ink-2);
        font-size: 12.5px;
        font-weight: 600;
        cursor: pointer;
        transition: color 180ms ease;
      }
      .fs-btn.is-active { color: var(--accent); }
      .fs-passage {
        will-change: transform, opacity;
      }
      .fs-h {
        font-size: 18px;
        font-weight: 700;
        color: var(--ink);
        margin-bottom: 6px;
        letter-spacing: -0.015em;
      }
      .fs-p {
        margin: 0;
        font-size: 13.5px;
        line-height: 1.55;
        color: var(--ink-2);
      }
    `,
    js: `
      const card = document.getElementById('fsCard');
      const seg = document.getElementById('fsSeg');
      const thumb = document.getElementById('fsThumb');
      const btns = Array.from(document.querySelectorAll('.fs-btn'));
      const passage = document.getElementById('fsPassage');

      const fonts = [
        '-apple-system, BlinkMacSystemFont, "SF Pro Display", Inter, sans-serif',
        'Georgia, "New York", "Times New Roman", serif',
        '"JetBrains Mono", "SF Mono", ui-monospace, monospace'
      ];

      const idle = FORMA.createIdleController(card, 2400);
      const thumbSp = new FORMA.Spring(0, { stiffness: 320, damping: 24 });
      const popSp = new FORMA.Spring(1, { stiffness: 300, damping: 22 });

      let active = 0;
      let timer = 0.6;

      function selectFont(idx) {
        active = ((idx % 3) + 3) % 3;
        thumbSp.set(active);
        popSp.snap(0.96);
        popSp.set(1);
        passage.style.fontFamily = fonts[active];
        btns.forEach((b, i) => b.classList.toggle('is-active', i === active));
      }

      btns.forEach((b, i) => b.addEventListener('click', () => { idle.markInput(); timer = 0; selectFont(i); }));

      FORMA.onUpdate(({ params }) => {
        thumbSp.stiffness = Number(params.stiffness) || 320;
      });

      selectFont(0);

      FORMA.createLoop(({ dt }) => {
        const period = Number(FORMA.params.cycleSec) || 2.0;
        if (idle.idle) {
          timer += dt;
          if (timer >= period) {
            timer = 0;
            selectFont(active + 1);
          }
        }
        const t = thumbSp.step(dt);
        const p = popSp.step(dt);
        const w = (seg.offsetWidth - 8) / 3;
        thumb.style.transform = 'translate3d(' + (t * w).toFixed(1) + 'px,0,0)';
        passage.style.transform = 'scale(' + p.toFixed(4) + ')';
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
    summaryZh: '编辑正文内嵌高亮 [1] 上标脚注徽章，悬浮或点击即优雅弹出磨砂玻璃文献解读浮卡。',
    summaryEn: 'Editorial sentence with highlighted [1] superscript revealing a frosted reference note card.',
    tags: ['微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'stiffness', labelZh: '弹出刚度', labelEn: 'Pop Stiffness', type: 'range', defaultValue: 300, min: 160, max: 460, step: 20 },
      { key: 'cycleSec', labelZh: '演示节奏', labelEn: 'Demo Pace', type: 'range', defaultValue: 2.6, min: 1.4, max: 5.0, step: 0.2, unit: 's' },
      { key: 'accent', labelZh: '上标色', labelEn: 'Badge Color', type: 'color', defaultValue: '#007aff' },
    ],
    html: `
      <div class="fn-wrap" id="fnWrap">
        <div class="fn-popover" id="fnPop">
          <div class="fn-pop-head mono">[1] OPTICAL MOTION SPEC · P.42</div>
          <div class="fn-pop-body">Damped springs preserve velocity continuity when pointer input interrupts an autonomous transition.</div>
        </div>
        <div class="fn-article">
          <p class="fn-p">
            Modern interfaces rely on physical spring continuity
            <button class="fn-sup" id="fnSup" type="button">[1]</button>
            so every micro-interaction feels grounded and effortlessly responsive.
          </p>
        </div>
      </div>
    `,
    css: `
      .fn-wrap {
        position: relative;
        width: 392px;
        height: 224px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: flex-end;
        padding-bottom: 16px;
      }
      .fn-popover {
        position: absolute;
        top: 10px;
        left: 24px;
        right: 24px;
        padding: 13px 15px;
        border-radius: 16px;
        background: var(--glass-bg);
        border: 1px solid var(--line-strong);
        box-shadow: 0 18px 36px rgba(0,0,0,0.12);
        backdrop-filter: blur(16px);
        transform-origin: bottom center;
        will-change: transform, opacity;
      }
      .fn-pop-head {
        font-size: 9.5px;
        font-weight: 700;
        letter-spacing: 0.08em;
        color: var(--accent);
        margin-bottom: 4px;
      }
      .fn-pop-body {
        font-size: 12px;
        line-height: 1.48;
        color: var(--ink);
      }
      .fn-article {
        width: 100%;
        padding: 18px 20px;
        border-radius: 20px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 12px 30px rgba(0,0,0,0.06);
      }
      .fn-p {
        margin: 0;
        font-size: 15px;
        line-height: 1.62;
        color: var(--ink);
      }
      .fn-sup {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        vertical-align: super;
        font-size: 10.5px;
        font-weight: 700;
        padding: 1px 6px;
        margin: 0 2px;
        border-radius: 6px;
        border: none;
        background: color-mix(in srgb, var(--accent) 16%, transparent);
        color: var(--accent);
        cursor: pointer;
        transition: background-color 180ms ease, color 180ms ease;
      }
      .fn-sup.is-open {
        background: var(--accent);
        color: #ffffff;
      }
    `,
    js: `
      const wrap = document.getElementById('fnWrap');
      const pop = document.getElementById('fnPop');
      const sup = document.getElementById('fnSup');

      const idle = FORMA.createIdleController(wrap, 2400);
      const openSp = new FORMA.Spring(0, { stiffness: 280, damping: 20 });
      let open = false;
      let timer = 2.1;

      function setOpen(v) {
        open = v;
        openSp.set(open ? 1 : 0);
        sup.classList.toggle('is-open', open);
      }

      sup.addEventListener('pointerenter', () => setOpen(true));
      sup.addEventListener('click', (e) => { e.stopPropagation(); idle.markInput(); setOpen(!open); });
      stage.addEventListener('click', () => { idle.markInput(); setOpen(!open); });

      FORMA.onUpdate(({ params }) => {
        openSp.stiffness = Number(params.stiffness) || 300;
      });

      setOpen(false);

      FORMA.createLoop(({ dt, elapsed }) => {
        const period = Number(FORMA.params.cycleSec) || 2.6;
        if (idle.idle) {
          timer += dt;
          if (timer >= period) {
            timer = 0;
            setOpen(!open);
          }
        }
        const t = FORMA.clamp(openSp.step(dt), 0, 1.15);
        const floatY = Math.sin(elapsed * 2.4) * 2.2 * t;
        const y = (1 - t) * 16 + floatY;
        const sc = 0.9 + t * 0.1;
        pop.style.transform = 'translate3d(0,' + y.toFixed(1) + 'px,0) scale(' + sc.toFixed(3) + ')';
        pop.style.opacity = FORMA.clamp(t, 0, 1).toFixed(3);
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
    summaryZh: '极简邮箱订阅胶囊，点击提交后丝滑收缩变形为 Apple 绿「Subscribed ✓」确认状态。',
    summaryEn: 'Email capsule smoothly morphing into an Apple-green Subscribed checkmark pill on submit.',
    tags: ['微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'cycleSec', labelZh: '演示周期', labelEn: 'Cycle Period', type: 'range', defaultValue: 3.0, min: 1.6, max: 5.5, step: 0.2, unit: 's' },
      { key: 'stiffness', labelZh: '变形刚度', labelEn: 'Morph Spring', type: 'range', defaultValue: 280, min: 150, max: 440, step: 20 },
      { key: 'accent', labelZh: '确认绿', labelEn: 'Confirm Color', type: 'color', defaultValue: '#34c759' },
    ],
    html: `
      <div class="nl-wrap" id="nlWrap">
        <div class="nl-pill" id="nlPill">
          <div class="nl-form" id="nlForm">
            <span class="nl-mail mono">alex@forma.design</span>
            <button class="nl-submit" id="nlBtn" type="button">Subscribe</button>
          </div>
          <div class="nl-done" id="nlDone">
            <span class="nl-chk">✓</span>
            <span>Subscribed to Digest</span>
          </div>
        </div>
        <div class="nl-cap mono">WEEKLY MOTION &amp; DESIGN NOTES</div>
      </div>
    `,
    css: `
      .nl-wrap {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 14px;
      }
      .nl-pill {
        position: relative;
        height: 52px;
        width: 332px;
        border-radius: 999px;
        background: var(--card-bg);
        border: 1px solid var(--line-strong);
        box-shadow: 0 14px 32px rgba(0,0,0,0.08);
        overflow: hidden;
        cursor: pointer;
        will-change: width, transform;
        transition: background-color 260ms ease, border-color 260ms ease, box-shadow 260ms ease;
      }
      .nl-pill.is-sub {
        background: var(--accent);
        border-color: transparent;
        box-shadow: 0 14px 32px rgba(52,199,89,0.32);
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
        padding: 0 6px 0 20px;
      }
      .nl-mail { font-size: 13px; color: var(--ink-2); }
      .nl-submit {
        height: 40px;
        padding: 0 18px;
        border-radius: 999px;
        border: none;
        background: var(--ink);
        color: var(--card-bg);
        font-size: 13px;
        font-weight: 600;
        cursor: pointer;
      }
      .nl-done {
        justify-content: center;
        gap: 9px;
        color: #ffffff;
        font-size: 14.5px;
        font-weight: 650;
        opacity: 0;
        transform: translateY(10px);
        pointer-events: none;
      }
      .nl-pill.is-sub .nl-form { opacity: 0; transform: translateY(-10px); pointer-events: none; }
      .nl-pill.is-sub .nl-done { opacity: 1; transform: translateY(0); }
      .nl-chk {
        width: 22px;
        height: 22px;
        border-radius: 50%;
        background: rgba(255,255,255,0.24);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        font-size: 12px;
      }
      .nl-cap { font-size: 10px; letter-spacing: 0.1em; color: var(--ink-3); }
    `,
    js: `
      const wrap = document.getElementById('nlWrap');
      const pill = document.getElementById('nlPill');
      const btn = document.getElementById('nlBtn');

      const idle = FORMA.createIdleController(wrap, 2400);
      const widthSp = new FORMA.Spring(332, { stiffness: 280, damping: 24 });
      const scaleSp = new FORMA.Spring(1, { stiffness: 360, damping: 20 });

      let sub = false;
      let timer = 0.8;

      function setSub(v) {
        sub = v;
        pill.classList.toggle('is-sub', sub);
        widthSp.set(sub ? 228 : 332);
        scaleSp.impulse(sub ? 1.5 : -0.8);
      }

      btn.addEventListener('click', (e) => { e.stopPropagation(); idle.markInput(); timer = 0; setSub(true); });
      pill.addEventListener('click', () => { idle.markInput(); timer = 0; setSub(!sub); });

      FORMA.onUpdate(({ params }) => {
        widthSp.stiffness = Number(params.stiffness) || 280;
      });

      FORMA.createLoop(({ dt }) => {
        const period = Number(FORMA.params.cycleSec) || 3.0;
        if (idle.idle) {
          timer += dt;
          if (timer >= period * 0.5) {
            timer = 0;
            setSub(!sub);
          }
        }
        pill.style.width = widthSp.step(dt).toFixed(1) + 'px';
        pill.style.transform = 'scale(' + scaleSp.step(dt).toFixed(4) + ')';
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
    summaryZh: '高触感鼓掌赞钮，连击迸发升腾微光粒子并向上弹出累加的「+N」浮标气泡。',
    summaryEn: 'Tactile clap pill emitting rising luminous micro-sparks and incrementing floating +N bubble.',
    tags: ['微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'sparkCount', labelZh: '单次粒子', labelEn: 'Spark Count', type: 'range', defaultValue: 10, min: 4, max: 18, step: 2 },
      { key: 'burstR', labelZh: '扩散半径', labelEn: 'Burst Radius', type: 'range', defaultValue: 64, min: 36, max: 96, step: 4, unit: 'px' },
      { key: 'accent', labelZh: '粒子色', labelEn: 'Spark Color', type: 'color', defaultValue: '#007aff' },
    ],
    html: `
      <div class="cl-stage" id="clStage">
        <canvas id="clCanvas"></canvas>
        <div class="cl-bubble mono" id="clBubble">+1</div>
        <button class="cl-btn" id="clBtn" type="button">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 3l1.8 4.4L18.5 9l-3.6 3 1.1 4.6L12 14.2 8 16.6l1.1-4.6L5.5 9l4.7-1.6L12 3z" />
          </svg>
          <span class="cl-num mono" id="clNum">128</span>
        </button>
      </div>
    `,
    css: `
      .cl-stage {
        position: relative;
        width: 300px;
        height: 230px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      #clCanvas {
        position: absolute;
        inset: 0;
        width: 300px;
        height: 230px;
        pointer-events: none;
      }
      .cl-bubble {
        position: absolute;
        top: 52px;
        padding: 4px 11px;
        border-radius: 999px;
        background: var(--accent);
        color: #ffffff;
        font-size: 12px;
        font-weight: 700;
        box-shadow: 0 8px 18px color-mix(in srgb, var(--accent) 34%, transparent);
        pointer-events: none;
        will-change: transform, opacity;
      }
      .cl-btn {
        position: relative;
        z-index: 3;
        height: 54px;
        padding: 0 22px;
        border-radius: 999px;
        border: 1px solid var(--line-strong);
        background: var(--card-bg);
        color: var(--ink);
        display: inline-flex;
        align-items: center;
        gap: 10px;
        font-size: 16px;
        font-weight: 700;
        cursor: pointer;
        box-shadow: 0 12px 28px rgba(0,0,0,0.09);
        will-change: transform;
      }
      .cl-btn svg { color: var(--accent); }
    `,
    js: `
      const stageEl = document.getElementById('clStage');
      const canvas = document.getElementById('clCanvas');
      const ctx = canvas.getContext('2d');
      const btn = document.getElementById('clBtn');
      const numEl = document.getElementById('clNum');
      const bubble = document.getElementById('clBubble');

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = 300, H = 230;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.scale(dpr, dpr);

      const idle = FORMA.createIdleController(stageEl, 2200);
      const scaleSp = new FORMA.Spring(1, { stiffness: 380, damping: 16 });
      const bubY = new FORMA.Spring(12, { stiffness: 260, damping: 20 });

      let total = 128;
      let combo = 0;
      let bubLife = 0;
      let autoT = 0.4;
      const sparks = [];

      function clap() {
        total++;
        combo++;
        numEl.textContent = String(total);
        bubble.textContent = '+' + combo;
        bubLife = 1.0;
        bubY.snap(14);
        bubY.set(-14);
        scaleSp.impulse(-2.8);

        const n = Math.round(Number(FORMA.params.sparkCount) || 10);
        const rad = Number(FORMA.params.burstR) || 64;
        for (let i = 0; i < n; i++) {
          const ang = (i / n) * Math.PI * 2 + (Math.random() - 0.5) * 0.4;
          const spd = rad * (1.5 + Math.random() * 1.1);
          sparks.push({
            x: W / 2 + Math.cos(ang) * 20,
            y: H / 2 + Math.sin(ang) * 14,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd - 45,
            life: 1,
            size: 2.2 + Math.random() * 2.2
          });
        }
      }

      btn.addEventListener('click', () => { idle.markInput(); clap(); });

      FORMA.createLoop(({ dt }) => {
        if (idle.idle) {
          autoT += dt;
          if (autoT >= 0.72) {
            autoT = 0;
            if (combo >= 12) combo = 0;
            clap();
          }
        }

        const accent = String(FORMA.params.accent || '#007aff');
        ctx.clearRect(0, 0, W, H);

        for (let i = sparks.length - 1; i >= 0; i--) {
          const p = sparks[i];
          p.life -= dt * 1.75;
          if (p.life <= 0) { sparks.splice(i, 1); continue; }
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.vx *= 0.94;
          p.vy = p.vy * 0.94 - 18 * dt;

          ctx.globalAlpha = Math.max(0, p.life);
          ctx.fillStyle = accent;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;

        if (bubLife > 0) bubLife = Math.max(0, bubLife - dt * 0.9);
        const by = bubY.step(dt);
        bubble.style.transform = 'translate3d(0,' + by.toFixed(1) + 'px,0) scale(' + (0.85 + bubLife * 0.18).toFixed(3) + ')';
        bubble.style.opacity = Math.min(1, bubLife * 1.8).toFixed(3);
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
    summaryZh: '极简杂志金句摘录卡片，带动态竖向高亮引线与即时「Copied quote ✓」确认反馈。',
    summaryEn: 'Minimalist editorial pull-quote card with hover highlight bar and instant Copied quote confirmation.',
    tags: ['卡片', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'barW', labelZh: '引线宽度', labelEn: 'Bar Width', type: 'range', defaultValue: 4, min: 2, max: 7, step: 1, unit: 'px' },
      { key: 'cycleSec', labelZh: '演示节奏', labelEn: 'Demo Cycle', type: 'range', defaultValue: 2.8, min: 1.6, max: 5.0, step: 0.2, unit: 's' },
      { key: 'accent', labelZh: '强调色', labelEn: 'Quote Accent', type: 'color', defaultValue: '#007aff' },
    ],
    html: `
      <div class="qc-card" id="qcCard">
        <div class="qc-bar" id="qcBar"></div>
        <div class="qc-body">
          <div class="qc-quote">“Details are not the details. They make the design.”</div>
          <div class="qc-foot">
            <span class="qc-author">— Charles Eames</span>
            <button class="qc-copy" id="qcCopy" type="button">Copy Quote</button>
          </div>
        </div>
      </div>
    `,
    css: `
      .qc-card {
        position: relative;
        width: 392px;
        padding: 22px 24px 20px 26px;
        border-radius: 22px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 18px 40px rgba(0,0,0,0.07);
        display: flex;
        gap: 16px;
        cursor: pointer;
        will-change: transform;
      }
      .qc-bar {
        width: 4px;
        border-radius: 99px;
        background: var(--accent);
        transform-origin: top center;
        will-change: transform;
      }
      .qc-body { flex: 1; }
      .qc-quote {
        font-family: Georgia, "New York", serif;
        font-size: 19px;
        line-height: 1.44;
        letter-spacing: -0.01em;
        color: var(--ink);
        margin-bottom: 16px;
      }
      .qc-foot {
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .qc-author { font-size: 12px; color: var(--ink-2); font-weight: 500; }
      .qc-copy {
        height: 30px;
        padding: 0 13px;
        border-radius: 999px;
        border: 1px solid var(--line-strong);
        background: var(--card-surface);
        color: var(--ink);
        font-size: 11.5px;
        font-weight: 600;
        cursor: pointer;
        transition: background-color 220ms ease, color 220ms ease, border-color 220ms ease;
      }
      .qc-copy.is-copied {
        background: var(--apple-green);
        border-color: transparent;
        color: #ffffff;
      }
    `,
    js: `
      const card = document.getElementById('qcCard');
      const bar = document.getElementById('qcBar');
      const copyBtn = document.getElementById('qcCopy');

      const idle = FORMA.createIdleController(card, 2400);
      const liftSp = new FORMA.Spring(0, { stiffness: 280, damping: 22 });
      const barSp = new FORMA.Spring(0.55, { stiffness: 240, damping: 20 });

      let copied = false;
      let timer = 0.8;

      function triggerCopy(state) {
        copied = state;
        copyBtn.classList.toggle('is-copied', copied);
        copyBtn.textContent = copied ? '✓ Copied Quote' : 'Copy Quote';
        barSp.set(copied ? 1 : 0.62);
        liftSp.impulse(copied ? -45 : 0);
      }

      card.addEventListener('pointerenter', () => { barSp.set(1); liftSp.set(-3); });
      card.addEventListener('pointerleave', () => { if (!copied) barSp.set(0.62); liftSp.set(0); });
      card.addEventListener('click', () => { idle.markInput(); timer = 0; triggerCopy(!copied); });

      FORMA.onUpdate(({ params }) => {
        bar.style.width = (Number(params.barW) || 4) + 'px';
      });

      FORMA.createLoop(({ dt }) => {
        const period = Number(FORMA.params.cycleSec) || 2.8;
        if (idle.idle) {
          timer += dt;
          if (timer >= period * 0.5) {
            timer = 0;
            triggerCopy(!copied);
          }
        }
        bar.style.width = (Number(FORMA.params.barW) || 4) + 'px';
        bar.style.transform = 'scaleY(' + FORMA.clamp(barSp.step(dt), 0.35, 1.05).toFixed(3) + ')';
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
    summaryZh: '悬浮阅读进度胶囊与文章预览联动，实时展示剩余阅读分钟数、圆形进度扇与极细进度轨。',
    summaryEn: 'Compact floating capsule showing remaining reading minutes and live hairline progress fill.',
    tags: ['微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'totalMins', labelZh: '总阅读时长', labelEn: 'Total Minutes', type: 'range', defaultValue: 6, min: 2, max: 15, step: 1, unit: 'min' },
      { key: 'readPace', labelZh: '滚动速率', labelEn: 'Scroll Speed', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.2, step: 0.1, unit: 'x' },
      { key: 'accent', labelZh: '进度色', labelEn: 'Progress Accent', type: 'color', defaultValue: '#007aff' },
    ],
    html: `
      <div class="rp-stage" id="rpStage">
        <div class="rp-doc">
          <div class="rp-lines" id="rpLines">
            <div class="rp-h">Spatial Optical Craft</div>
            <div class="rp-l"></div><div class="rp-l w85"></div><div class="rp-l w92"></div>
            <div class="rp-l w70"></div><div class="rp-l"></div><div class="rp-l w80"></div>
          </div>
        </div>
        <div class="rp-pill" id="rpPill">
          <svg viewBox="0 0 22 22" width="18" height="18">
            <circle cx="11" cy="11" r="8" fill="none" stroke="var(--line-strong)" stroke-width="2.2" />
            <circle id="rpRing" cx="11" cy="11" r="8" fill="none" stroke="var(--accent)" stroke-width="2.4" stroke-linecap="round" transform="rotate(-90 11 11)" stroke-dasharray="50.2" stroke-dashoffset="50.2" />
          </svg>
          <span class="rp-text mono" id="rpText">4 min left</span>
          <div class="rp-bar-bg"><div class="rp-bar-fill" id="rpBar"></div></div>
        </div>
      </div>
    `,
    css: `
      .rp-stage {
        width: 356px;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 14px;
        cursor: ew-resize;
      }
      .rp-doc {
        width: 100%;
        height: 144px;
        padding: 18px 20px;
        border-radius: 20px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 14px 34px rgba(0,0,0,0.06);
        overflow: hidden;
      }
      .rp-lines {
        display: flex;
        flex-direction: column;
        gap: 10px;
        will-change: transform;
      }
      .rp-h { font-size: 16px; font-weight: 700; color: var(--ink); margin-bottom: 2px; }
      .rp-l { height: 8px; border-radius: 5px; background: var(--card-surface); width: 100%; }
      .rp-l.w85 { width: 85%; } .rp-l.w92 { width: 92%; } .rp-l.w70 { width: 70%; } .rp-l.w80 { width: 80%; }
      .rp-pill {
        width: 288px;
        height: 44px;
        padding: 0 16px;
        border-radius: 999px;
        background: var(--card-bg);
        border: 1px solid var(--line-strong);
        box-shadow: 0 12px 28px rgba(0,0,0,0.09);
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .rp-text {
        font-size: 12px;
        font-weight: 600;
        color: var(--ink);
        white-space: nowrap;
        min-width: 78px;
      }
      .rp-bar-bg {
        flex: 1;
        height: 4px;
        border-radius: 99px;
        background: var(--card-surface);
        overflow: hidden;
      }
      .rp-bar-fill {
        height: 100%;
        width: 0%;
        border-radius: 99px;
        background: var(--accent);
      }
    `,
    js: `
      const stageEl = document.getElementById('rpStage');
      const lines = document.getElementById('rpLines');
      const ring = document.getElementById('rpRing');
      const textEl = document.getElementById('rpText');
      const bar = document.getElementById('rpBar');

      const CIRC = 2 * Math.PI * 8;
      const idle = FORMA.createIdleController(stageEl, 2200);
      const progSp = new FORMA.Spring(0.25, { stiffness: 200, damping: 24 });
      let autoP = 0.2;

      stageEl.addEventListener('pointermove', (e) => {
        const r = stageEl.getBoundingClientRect();
        progSp.set(FORMA.clamp((e.clientX - r.left) / r.width, 0, 1));
      });
      stageEl.addEventListener('click', () => {
        autoP = 0;
        progSp.set(1);
      });

      FORMA.createLoop(({ dt }) => {
        const total = Number(FORMA.params.totalMins) || 6;
        const pace = Number(FORMA.params.readPace) || 1.0;

        if (idle.idle) {
          autoP = (autoP + dt * 0.22 * pace) % 1.25;
          progSp.set(FORMA.clamp(autoP, 0, 1));
        }

        const p = FORMA.clamp(progSp.step(dt), 0, 1);
        ring.setAttribute('stroke-dashoffset', (CIRC * (1 - p)).toFixed(2));
        ring.setAttribute('stroke', p >= 0.99 ? 'var(--apple-green)' : 'var(--accent)');
        bar.style.width = (p * 100).toFixed(1) + '%';
        bar.style.background = p >= 0.99 ? 'var(--apple-green)' : 'var(--accent)';
        lines.style.transform = 'translate3d(0,' + (-p * 42).toFixed(1) + 'px,0)';

        if (p >= 0.99) {
          textEl.textContent = 'Finished ✓';
        } else {
          const left = Math.max(1, Math.ceil((1 - p) * total));
          textEl.textContent = left + ' min left';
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
    summaryZh: '划词选中文本后平滑铺展荧光底色，并在上方弹性浮出四色暗黑批注工具条实时换色。',
    summaryEn: 'Floating dark annotation toolbar popping above a highlighted passage with 4 swatch colors.',
    tags: ['微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'cycleSec', labelZh: '演示节奏', labelEn: 'Cycle Pace', type: 'range', defaultValue: 2.2, min: 1.0, max: 4.5, step: 0.2, unit: 's' },
      { key: 'stiffness', labelZh: '浮出刚度', labelEn: 'Pop Spring', type: 'range', defaultValue: 320, min: 160, max: 480, step: 20 },
      { key: 'accent', labelZh: '默认高亮', labelEn: 'Default Tint', type: 'color', defaultValue: '#ff9500' },
    ],
    html: `
      <div class="th-wrap" id="thWrap">
        <div class="th-toolbar" id="thBar">
          <button class="th-swatch" data-c="#ff9500" style="background:#ff9500" type="button" aria-label="Amber"></button>
          <button class="th-swatch" data-c="#38bdf8" style="background:#38bdf8" type="button" aria-label="Cyan"></button>
          <button class="th-swatch" data-c="#34c759" style="background:#34c759" type="button" aria-label="Green"></button>
          <button class="th-swatch" data-c="#ff3b30" style="background:#ff3b30" type="button" aria-label="Rose"></button>
          <span class="th-sep"></span>
          <span class="th-act">Note</span>
        </div>
        <div class="th-card">
          <p class="th-p">
            Precision motion transforms static typography into
            <span class="th-mark" id="thMark">living tactile architecture</span>
            that guides attention without noise.
          </p>
        </div>
      </div>
    `,
    css: `
      .th-wrap {
        position: relative;
        width: 396px;
        height: 204px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: flex-end;
        padding-bottom: 14px;
      }
      .th-toolbar {
        position: absolute;
        top: 16px;
        height: 40px;
        padding: 0 12px;
        border-radius: 999px;
        background: #141416;
        border: 1px solid rgba(255,255,255,0.16);
        box-shadow: 0 14px 30px rgba(0,0,0,0.24);
        display: flex;
        align-items: center;
        gap: 9px;
        will-change: transform, opacity;
      }
      .th-swatch {
        width: 18px;
        height: 18px;
        border-radius: 50%;
        border: 2px solid transparent;
        cursor: pointer;
        transition: transform 180ms ease, border-color 180ms ease;
      }
      .th-swatch.is-active {
        border-color: #ffffff;
        transform: scale(1.16);
      }
      .th-sep { width: 1px; height: 16px; background: rgba(255,255,255,0.18); }
      .th-act { font-size: 11.5px; font-weight: 600; color: #f5f5f7; padding-right: 4px; }
      .th-card {
        width: 100%;
        padding: 20px 22px;
        border-radius: 20px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 16px 36px rgba(0,0,0,0.07);
      }
      .th-p {
        margin: 0;
        font-size: 15.5px;
        line-height: 1.66;
        color: var(--ink);
      }
      .th-mark {
        padding: 2px 6px;
        border-radius: 6px;
        font-weight: 600;
        background-repeat: no-repeat;
        transition: color 200ms ease;
        cursor: pointer;
      }
    `,
    js: `
      const wrap = document.getElementById('thWrap');
      const bar = document.getElementById('thBar');
      const mark = document.getElementById('thMark');
      const swatches = Array.from(document.querySelectorAll('.th-swatch'));

      const idle = FORMA.createIdleController(wrap, 2400);
      const popSp = new FORMA.Spring(1, { stiffness: 320, damping: 20 });
      const wipeSp = new FORMA.Spring(0.15, { stiffness: 200, damping: 24 });

      let colorIdx = 0;
      let timer = 1.65;

      function applySwatch(idx) {
        colorIdx = ((idx % swatches.length) + swatches.length) % swatches.length;
        const c = swatches[colorIdx].dataset.c || '#ff9500';
        swatches.forEach((s, i) => s.classList.toggle('is-active', i === colorIdx));
        mark.style.backgroundImage = 'linear-gradient(90deg, ' + c + '38, ' + c + '38)';
        mark.style.boxShadow = 'inset 0 -2px 0 ' + c;
        wipeSp.snap(0.05);
        wipeSp.set(1);
        popSp.impulse(1.8);
      }

      swatches.forEach((s, i) => s.addEventListener('click', (e) => { e.stopPropagation(); idle.markInput(); timer = 0; applySwatch(i); }));
      stage.addEventListener('click', () => { idle.markInput(); timer = 0; applySwatch(colorIdx + 1); });

      FORMA.onUpdate(({ params }) => {
        popSp.stiffness = Number(params.stiffness) || 320;
      });

      applySwatch(0);

      FORMA.createLoop(({ dt, elapsed }) => {
        const period = Number(FORMA.params.cycleSec) || 2.2;
        if (idle.idle) {
          timer += dt;
          if (timer >= period) {
            timer = 0;
            applySwatch(colorIdx + 1);
          }
        }
        const p = popSp.step(dt);
        const w = FORMA.clamp(wipeSp.step(dt), 0, 1);
        const bob = Math.sin(elapsed * 2.5) * 2.2;
        bar.style.transform = 'translate3d(0,' + ((1 - p) * 12 + bob).toFixed(1) + 'px,0) scale(' + (0.9 + p * 0.1).toFixed(3) + ')';
        mark.style.backgroundSize = (w * 100).toFixed(1) + '% 100%';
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
    summaryZh: '磨砂去雾剧透与答案提示条，悬停或点击平滑消散高斯迷雾显影清晰文字。',
    summaryEn: 'Frosted blurred answer strip smoothly de-fogging to sharp text on click or hover.',
    tags: ['微交互', '光学材质'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'blurPx', labelZh: '初始雾度', labelEn: 'Fog Radius', type: 'range', defaultValue: 9, min: 4, max: 16, step: 1, unit: 'px' },
      { key: 'cycleSec', labelZh: '显影周期', labelEn: 'Cycle Period', type: 'range', defaultValue: 2.8, min: 1.5, max: 5.0, step: 0.2, unit: 's' },
      { key: 'accent', labelZh: '标签色', labelEn: 'Hint Accent', type: 'color', defaultValue: '#007aff' },
    ],
    html: `
      <div class="hr-card" id="hrCard">
        <div class="hr-q-tag mono">DESIGN RIDDLE · HINT</div>
        <div class="hr-q">Which CSS property guarantees 60fps compositor-only motion?</div>
        <div class="hr-strip" id="hrStrip">
          <div class="hr-answer" id="hrAns">transform &amp; opacity (GPU Composite)</div>
          <div class="hr-veil" id="hrVeil">
            <span class="hr-veil-lbl mono">TAP TO REVEAL ANSWER</span>
          </div>
        </div>
      </div>
    `,
    css: `
      .hr-card {
        width: 384px;
        padding: 20px 22px 22px;
        border-radius: 22px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 18px 40px rgba(0,0,0,0.07);
      }
      .hr-q-tag { font-size: 10px; letter-spacing: 0.1em; color: var(--accent); margin-bottom: 8px; }
      .hr-q { font-size: 15px; font-weight: 650; color: var(--ink); line-height: 1.42; margin-bottom: 14px; }
      .hr-strip {
        position: relative;
        height: 48px;
        border-radius: 14px;
        background: var(--card-surface);
        border: 1px solid var(--line-strong);
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        cursor: pointer;
      }
      .hr-answer {
        font-size: 14px;
        font-weight: 650;
        color: var(--ink);
        will-change: filter, transform;
      }
      .hr-veil {
        position: absolute;
        inset: 0;
        background: linear-gradient(110deg, transparent 20%, rgba(255,255,255,0.45) 50%, transparent 80%);
        display: flex;
        align-items: center;
        justify-content: center;
        pointer-events: none;
        will-change: opacity, background-position;
      }
      .hr-veil-lbl {
        padding: 4px 10px;
        border-radius: 999px;
        background: var(--glass-bg);
        border: 1px solid var(--line);
        font-size: 10px;
        letter-spacing: 0.08em;
        color: var(--ink-2);
      }
    `,
    js: `
      const card = document.getElementById('hrCard');
      const strip = document.getElementById('hrStrip');
      const ans = document.getElementById('hrAns');
      const veil = document.getElementById('hrVeil');

      const idle = FORMA.createIdleController(card, 2400);
      const revealSp = new FORMA.Spring(0, { stiffness: 180, damping: 22 });

      let revealed = false;
      let timer = 0.7;

      function setRev(v) {
        revealed = v;
        revealSp.set(revealed ? 1 : 0);
      }

      strip.addEventListener('pointerenter', () => setRev(true));
      strip.addEventListener('pointerleave', () => setRev(false));
      strip.addEventListener('click', () => { idle.markInput(); setRev(!revealed); });

      FORMA.createLoop(({ dt, elapsed }) => {
        const period = Number(FORMA.params.cycleSec) || 2.8;
        const maxBlur = Number(FORMA.params.blurPx) || 9;

        if (idle.idle) {
          timer += dt;
          if (timer >= period * 0.5) {
            timer = 0;
            setRev(!revealed);
          }
        }

        const t = FORMA.clamp(revealSp.step(dt), 0, 1);
        const curBlur = (1 - t) * maxBlur;
        ans.style.filter = 'blur(' + curBlur.toFixed(2) + 'px)';
        ans.style.transform = 'scale(' + (0.97 + t * 0.03).toFixed(4) + ')';
        veil.style.opacity = (1 - t).toFixed(3);
        const shimmerX = ((elapsed * 90) % 240) - 60;
        veil.style.backgroundPosition = shimmerX.toFixed(1) + 'px 0';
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
    summaryZh: '黑曜石打字遥测条，同步呈现实时键入文本光标、等宽 WPM 读数、节奏律动柱与准确率徽章。',
    summaryEn: 'Live typing cadence preview with rolling tabular WPM readout and accuracy pill.',
    tags: ['暗黑质感', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'targetWpm', labelZh: '目标语速', labelEn: 'Target WPM', type: 'range', defaultValue: 96, min: 45, max: 160, step: 5, unit: 'WPM' },
      { key: 'cadenceVar', labelZh: '节奏波动', labelEn: 'Cadence Variance', type: 'range', defaultValue: 12, min: 0, max: 28, step: 2 },
      { key: 'accent', labelZh: '仪盘主色', labelEn: 'Meter Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="wm-card" id="wmCard">
        <div class="wm-top">
          <div class="wm-metric">
            <span class="wm-num mono" id="wmNum">96</span>
            <span class="wm-unit mono">WPM</span>
          </div>
          <div class="wm-bars" id="wmBars"></div>
          <div class="wm-acc mono">99.2% ACC</div>
        </div>
        <div class="wm-typebox mono">
          <span class="wm-done" id="wmDone"></span><span class="wm-cursor"></span><span class="wm-rest" id="wmRest"></span>
        </div>
      </div>
    `,
    css: `
      .wm-card {
        width: 404px;
        padding: 18px 20px;
        border-radius: 22px;
        background: var(--card-bg);
        border: 1px solid var(--line-strong);
        box-shadow: 0 22px 48px rgba(0,0,0,0.36);
        cursor: pointer;
      }
      .wm-top {
        display: flex;
        align-items: center;
        gap: 14px;
        margin-bottom: 14px;
      }
      .wm-metric { display: flex; align-items: baseline; gap: 5px; }
      .wm-num { font-size: 32px; font-weight: 800; color: var(--ink); letter-spacing: -0.03em; line-height: 1; }
      .wm-unit { font-size: 11px; color: var(--accent); font-weight: 700; }
      .wm-bars {
        flex: 1;
        height: 28px;
        display: flex;
        align-items: flex-end;
        gap: 4px;
      }
      .wm-bar {
        flex: 1;
        height: 40%;
        border-radius: 3px;
        background: var(--accent);
        opacity: 0.72;
        will-change: height;
      }
      .wm-acc {
        padding: 4px 10px;
        border-radius: 999px;
        background: rgba(48,209,88,0.16);
        color: var(--apple-green);
        font-size: 10.5px;
        font-weight: 700;
      }
      .wm-typebox {
        padding: 12px 14px;
        border-radius: 12px;
        background: var(--card-surface);
        border: 1px solid var(--line);
        font-size: 13px;
        line-height: 1.5;
        min-height: 60px;
      }
      .wm-done { color: var(--ink); }
      .wm-rest { color: var(--ink-3); }
      .wm-cursor {
        display: inline-block;
        width: 2px;
        height: 14px;
        background: var(--accent);
        vertical-align: -2px;
        box-shadow: 0 0 8px var(--accent);
      }
    `,
    js: `
      const card = document.getElementById('wmCard');
      const numEl = document.getElementById('wmNum');
      const barsWrap = document.getElementById('wmBars');
      const doneEl = document.getElementById('wmDone');
      const restEl = document.getElementById('wmRest');

      const bars = [];
      for (let i = 0; i < 12; i++) {
        const b = document.createElement('div');
        b.className = 'wm-bar';
        barsWrap.appendChild(b);
        bars.push(b);
      }

      const sentence = 'fluid physics and optical clarity make every keystroke feel effortless at sixty frames per second.';
      let charPos = 18;
      let burst = 0;

      card.addEventListener('click', () => { burst = 34; });

      FORMA.createLoop(({ dt, elapsed }) => {
        const baseWpm = Number(FORMA.params.targetWpm) || 96;
        const vari = Number(FORMA.params.cadenceVar) || 12;
        burst = Math.max(0, burst - dt * 26);

        const curWpm = Math.max(30, baseWpm + Math.sin(elapsed * 2.3) * vari + burst);
        const charsPerSec = (curWpm * 5) / 60;
        charPos += dt * charsPerSec;
        if (charPos > sentence.length + 6) charPos = 0;

        const cut = Math.min(sentence.length, Math.floor(charPos));
        doneEl.textContent = sentence.slice(0, cut);
        restEl.textContent = sentence.slice(cut);
        numEl.textContent = String(Math.round(curWpm));

        for (let i = 0; i < bars.length; i++) {
          const h = 22 + (Math.sin(elapsed * 6.5 - i * 0.65) * 0.5 + 0.5) * 72;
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
    summaryZh: '点击文档标题无缝切换为高亮聚焦编辑框，并侧滑展开 Save 与 Cancel 确认胶囊。',
    summaryEn: 'Click-to-edit document title smoothly transitioning into a bordered focus input with Save and Cancel.',
    tags: ['微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'cycleSec', labelZh: '演示节奏', labelEn: 'Cycle Period', type: 'range', defaultValue: 3.0, min: 1.6, max: 5.5, step: 0.2, unit: 's' },
      { key: 'stiffness', labelZh: '切换刚度', labelEn: 'Spring Stiffness', type: 'range', defaultValue: 300, min: 160, max: 460, step: 20 },
      { key: 'accent', labelZh: '聚焦边框色', labelEn: 'Focus Ring', type: 'color', defaultValue: '#007aff' },
    ],
    html: `
      <div class="ir-card" id="irCard">
        <div class="ir-meta mono">DOCUMENT TITLE · CLICK TO RENAME</div>
        <div class="ir-row">
          <div class="ir-field" id="irField">
            <span class="ir-icon">◈</span>
            <input class="ir-input" id="irInput" type="text" value="Forma_Motion_System.fig" readonly />
            <span class="ir-caret" id="irCaret"></span>
          </div>
          <div class="ir-actions" id="irActs">
            <button class="ir-save" id="irSave" type="button">Save</button>
            <button class="ir-cancel" id="irCancel" type="button">✕</button>
          </div>
        </div>
      </div>
    `,
    css: `
      .ir-card {
        width: 404px;
        padding: 20px 20px 22px;
        border-radius: 22px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 18px 40px rgba(0,0,0,0.07);
      }
      .ir-meta { font-size: 10px; letter-spacing: 0.1em; color: var(--ink-3); margin-bottom: 12px; }
      .ir-row { display: flex; align-items: center; gap: 8px; }
      .ir-field {
        position: relative;
        flex: 1;
        height: 44px;
        padding: 0 12px;
        border-radius: 12px;
        border: 1.5px solid transparent;
        background: transparent;
        display: flex;
        align-items: center;
        gap: 9px;
        cursor: text;
        transition: border-color 220ms ease, background-color 220ms ease, box-shadow 220ms ease;
      }
      .ir-field:hover { background: var(--card-surface); }
      .ir-card.is-edit .ir-field {
        background: var(--card-bg);
        border-color: var(--accent);
        box-shadow: 0 0 0 4px color-mix(in srgb, var(--accent) 16%, transparent);
      }
      .ir-icon { color: var(--accent); font-size: 15px; }
      .ir-input {
        width: 100%;
        border: none;
        outline: none;
        background: transparent;
        font-size: 15px;
        font-weight: 650;
        color: var(--ink);
        font-family: inherit;
      }
      .ir-caret {
        position: absolute;
        right: 12px;
        width: 2px;
        height: 18px;
        background: var(--accent);
        opacity: 0;
      }
      .ir-actions {
        display: flex;
        align-items: center;
        gap: 6px;
        overflow: hidden;
        will-change: width, opacity;
      }
      .ir-save {
        height: 36px;
        padding: 0 14px;
        border-radius: 10px;
        border: none;
        background: var(--accent);
        color: #ffffff;
        font-size: 12.5px;
        font-weight: 600;
        cursor: pointer;
      }
      .ir-cancel {
        width: 36px;
        height: 36px;
        border-radius: 10px;
        border: 1px solid var(--line-strong);
        background: var(--card-surface);
        color: var(--ink-2);
        font-size: 12px;
        cursor: pointer;
      }
    `,
    js: `
      const card = document.getElementById('irCard');
      const field = document.getElementById('irField');
      const input = document.getElementById('irInput');
      const caret = document.getElementById('irCaret');
      const acts = document.getElementById('irActs');
      const saveBtn = document.getElementById('irSave');
      const cancelBtn = document.getElementById('irCancel');

      const titles = ['Forma_Motion_System.fig', 'Forma_Optical_v2.fig'];
      const idle = FORMA.createIdleController(card, 2400);
      const actSp = new FORMA.Spring(0, { stiffness: 300, damping: 24 });

      let editing = false;
      let tIdx = 0;
      let timer = 0.8;

      function setEdit(v, commit) {
        editing = v;
        card.classList.toggle('is-edit', editing);
        input.readOnly = !editing;
        actSp.set(editing ? 1 : 0);
        if (commit) {
          tIdx = (tIdx + 1) % titles.length;
          input.value = titles[tIdx];
        }
      }

      field.addEventListener('click', () => { idle.markInput(); setEdit(true, false); });
      saveBtn.addEventListener('click', () => { idle.markInput(); setEdit(false, true); });
      cancelBtn.addEventListener('click', () => { idle.markInput(); setEdit(false, false); });

      FORMA.onUpdate(({ params }) => {
        actSp.stiffness = Number(params.stiffness) || 300;
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const period = Number(FORMA.params.cycleSec) || 3.0;
        if (idle.idle) {
          timer += dt;
          if (timer >= period * 0.5) {
            timer = 0;
            setEdit(!editing, editing);
          }
        }
        const t = FORMA.clamp(actSp.step(dt), 0, 1);
        acts.style.width = (t * 102).toFixed(1) + 'px';
        acts.style.opacity = t.toFixed(3);
        caret.style.opacity = editing && Math.sin(elapsed * 7) > 0 ? '1' : '0';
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
    summaryZh: '3 条极简待办事项，勾选瞬间弹性弹出勾选徽章并横向拉出利落删除线与柔和降暗。',
    summaryEn: 'Three minimalist todo items animating crisp horizontal strike lines and subtle dim on check.',
    tags: ['微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'stiffness', labelZh: '划掉刚度', labelEn: 'Strike Spring', type: 'range', defaultValue: 300, min: 150, max: 460, step: 20 },
      { key: 'dimOp', labelZh: '完成淡化', labelEn: 'Done Opacity', type: 'range', defaultValue: 0.48, min: 0.25, max: 0.78, step: 0.05 },
      { key: 'accent', labelZh: '勾选色', labelEn: 'Check Color', type: 'color', defaultValue: '#34c759' },
    ],
    html: `
      <div class="ck-card" id="ckCard">
        <div class="ck-head">
          <span class="ck-title">Release Checklist</span>
          <span class="ck-count mono" id="ckCount">1 / 3</span>
        </div>
        <div class="ck-list" id="ckList">
          <button class="ck-row" data-i="0" type="button"><span class="ck-box">✓</span><span class="ck-lbl">Verify 60fps spring runtime<span class="ck-strike"></span></span></button>
          <button class="ck-row" data-i="1" type="button"><span class="ck-box">✓</span><span class="ck-lbl">Audit dark &amp; light stage tokens<span class="ck-strike"></span></span></button>
          <button class="ck-row" data-i="2" type="button"><span class="ck-box">✓</span><span class="ck-lbl">Publish standalone HTML export<span class="ck-strike"></span></span></button>
        </div>
      </div>
    `,
    css: `
      .ck-card {
        width: 352px;
        padding: 18px 20px;
        border-radius: 22px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 18px 40px rgba(0,0,0,0.07);
      }
      .ck-head {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 12px;
      }
      .ck-title { font-size: 14px; font-weight: 700; color: var(--ink); }
      .ck-count { font-size: 11px; color: var(--accent); font-weight: 700; }
      .ck-list { display: flex; flex-direction: column; gap: 6px; }
      .ck-row {
        width: 100%;
        padding: 10px 10px;
        border-radius: 12px;
        border: none;
        background: transparent;
        display: flex;
        align-items: center;
        gap: 11px;
        cursor: pointer;
        text-align: left;
        transition: background-color 180ms ease;
      }
      .ck-row:hover { background: var(--card-surface); }
      .ck-box {
        width: 22px;
        height: 22px;
        border-radius: 50%;
        border: 2px solid var(--line-strong);
        background: transparent;
        color: transparent;
        font-size: 12px;
        font-weight: 800;
        display: flex;
        align-items: center;
        justify-content: center;
        flex: 0 0 22px;
        will-change: transform;
        transition: background-color 200ms ease, border-color 200ms ease, color 200ms ease;
      }
      .ck-row.is-done .ck-box {
        background: var(--accent);
        border-color: var(--accent);
        color: #ffffff;
      }
      .ck-lbl {
        position: relative;
        font-size: 13.5px;
        font-weight: 550;
        color: var(--ink);
        transition: opacity 220ms ease;
      }
      .ck-strike {
        position: absolute;
        left: 0;
        right: 0;
        top: 52%;
        height: 1.8px;
        border-radius: 2px;
        background: var(--ink-2);
        transform-origin: left center;
        transform: scaleX(0);
        will-change: transform;
      }
    `,
    js: `
      const card = document.getElementById('ckCard');
      const countEl = document.getElementById('ckCount');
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
      let timer = 0.6;
      let cursor = 1;

      function syncRow(r) {
        r.el.classList.toggle('is-done', r.done);
        r.strikeSp.set(r.done ? 1 : 0);
        r.popSp.impulse(r.done ? 2.6 : -1.2);
        const doneN = rows.filter(x => x.done).length;
        countEl.textContent = doneN + ' / ' + rows.length;
      }

      rows.forEach((r) => {
        r.el.addEventListener('click', () => {
          idle.markInput();
          r.done = !r.done;
          syncRow(r);
        });
        syncRow(r);
      });

      FORMA.onUpdate(({ params }) => {
        const st = Number(params.stiffness) || 300;
        rows.forEach(r => r.strikeSp.stiffness = st);
      });

      FORMA.createLoop(({ dt }) => {
        if (idle.idle) {
          timer += dt;
          if (timer >= 1.15) {
            timer = 0;
            const r = rows[cursor % rows.length];
            r.done = !r.done;
            syncRow(r);
            cursor++;
          }
        }
        const dim = Number(FORMA.params.dimOp) || 0.48;
        rows.forEach((r) => {
          const s = FORMA.clamp(r.strikeSp.step(dt), 0, 1);
          const p = r.popSp.step(dt);
          r.strike.style.transform = 'scaleX(' + s.toFixed(3) + ')';
          r.lbl.style.opacity = FORMA.lerp(1, dim, s).toFixed(3);
          r.box.style.transform = 'scale(' + p.toFixed(3) + ')';
        });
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
    summaryZh: '精巧黑曜石 HH:MM:SS 滚轮倒计时胶囊，变动数字沿垂直弹簧机械鼓面丝滑滚动。',
    summaryEn: 'Compact HH:MM:SS rolling-drum countdown pill with crisp tabular typography.',
    tags: ['暗黑质感', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'tickRate', labelZh: '计时倍率', labelEn: 'Tick Speed', type: 'range', defaultValue: 1.5, min: 0.5, max: 4.0, step: 0.5, unit: 'x' },
      { key: 'stiffness', labelZh: '滚轮刚度', labelEn: 'Drum Spring', type: 'range', defaultValue: 280, min: 140, max: 460, step: 20 },
      { key: 'accent', labelZh: '指示灯色', labelEn: 'Dot Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="cd-pill" id="cdPill">
        <span class="cd-dot"></span>
        <div class="cd-drums mono" id="cdDrums"></div>
        <span class="cd-tag mono">LIVE</span>
      </div>
    `,
    css: `
      .cd-pill {
        height: 64px;
        padding: 0 22px;
        border-radius: 999px;
        background: var(--card-bg);
        border: 1px solid var(--line-strong);
        box-shadow: 0 22px 50px rgba(0,0,0,0.36), inset 0 1px 0 rgba(255,255,255,0.1);
        display: inline-flex;
        align-items: center;
        gap: 14px;
        cursor: pointer;
      }
      .cd-dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: var(--accent);
        box-shadow: 0 0 10px var(--accent);
      }
      .cd-drums {
        display: inline-flex;
        align-items: center;
        gap: 3px;
        font-size: 28px;
        font-weight: 700;
        color: var(--ink);
      }
      .cd-col {
        position: relative;
        width: 22px;
        height: 36px;
        overflow: hidden;
        border-radius: 7px;
        background: var(--card-surface);
        border: 1px solid var(--line);
      }
      .cd-strip {
        display: flex;
        flex-direction: column;
        will-change: transform;
      }
      .cd-digit {
        height: 36px;
        line-height: 36px;
        text-align: center;
      }
      .cd-sep {
        color: var(--ink-3);
        font-size: 22px;
        padding: 0 2px;
      }
      .cd-tag {
        font-size: 10px;
        letter-spacing: 0.12em;
        color: var(--accent);
        padding: 4px 9px;
        border-radius: 999px;
        background: color-mix(in srgb, var(--accent) 14%, transparent);
      }
    `,
    js: `
      const pill = document.getElementById('cdPill');
      const drumsWrap = document.getElementById('cdDrums');

      const DIGIT_H = 36;
      const strips = [];

      function buildCol() {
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
        drumsWrap.appendChild(col);
        const obj = { strip, sp: new FORMA.Spring(0, { stiffness: 280, damping: 24 }) };
        strips.push(obj);
      }

      for (let i = 0; i < 6; i++) {
        buildCol();
        if (i === 1 || i === 3) {
          const sep = document.createElement('span');
          sep.className = 'cd-sep';
          sep.textContent = ':';
          drumsWrap.appendChild(sep);
        }
      }

      let remaining = 2 * 3600 + 14 * 60 + 52;
      let accum = 0;

      function applyDigits(sec) {
        const s = Math.max(0, Math.floor(sec));
        const h = Math.floor(s / 3600) % 24;
        const m = Math.floor((s % 3600) / 60);
        const sc = s % 60;
        const str = String(h).padStart(2, '0') + String(m).padStart(2, '0') + String(sc).padStart(2, '0');
        for (let i = 0; i < 6; i++) {
          strips[i].sp.set(Number(str[i]));
        }
      }

      pill.addEventListener('click', () => {
        remaining = Math.max(10, remaining - 61);
        applyDigits(remaining);
      });

      FORMA.onUpdate(({ params }) => {
        const st = Number(params.stiffness) || 280;
        strips.forEach(s => s.sp.stiffness = st);
      });

      applyDigits(remaining);

      FORMA.createLoop(({ dt }) => {
        const rate = Number(FORMA.params.tickRate) || 1.5;
        accum += dt * rate;
        if (accum >= 1) {
          const dec = Math.floor(accum);
          accum -= dec;
          remaining = remaining > 0 ? remaining - dec : 2 * 3600 + 14 * 60 + 52;
          applyDigits(remaining);
        }
        for (let i = 0; i < strips.length; i++) {
          const v = strips[i].sp.step(dt);
          strips[i].strip.style.transform = 'translate3d(0,' + (-v * DIGIT_H).toFixed(2) + 'px,0)';
        }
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
    summaryZh: '精工 A- / A+ 字号步进胶囊，点击或循环演示时下方编辑段落字号与行高以阻尼弹簧实时缩放。',
    summaryEn: 'A- / A+ segmented pill smoothly live-scaling a sample editorial paragraph.',
    tags: ['微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'minSize', labelZh: '最小字号', labelEn: 'Min Size', type: 'range', defaultValue: 12, min: 10, max: 14, step: 1, unit: 'px' },
      { key: 'maxSize', labelZh: '最大字号', labelEn: 'Max Size', type: 'range', defaultValue: 22, min: 18, max: 26, step: 1, unit: 'px' },
      { key: 'accent', labelZh: '按钮高亮', labelEn: 'Stepper Accent', type: 'color', defaultValue: '#007aff' },
    ],
    html: `
      <div class="sz-wrap" id="szWrap">
        <div class="sz-bar">
          <button class="sz-btn" id="szMinus" type="button">A−</button>
          <span class="sz-val mono" id="szVal">16 px</span>
          <button class="sz-btn" id="szPlus" type="button">A+</button>
        </div>
        <div class="sz-preview">
          <p class="sz-text" id="szText">
            Optical typography adapts effortlessly across reading distances and display densities.
          </p>
        </div>
      </div>
    `,
    css: `
      .sz-wrap {
        width: 384px;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 14px;
      }
      .sz-bar {
        height: 42px;
        padding: 4px;
        border-radius: 999px;
        background: var(--card-bg);
        border: 1px solid var(--line-strong);
        box-shadow: 0 10px 26px rgba(0,0,0,0.07);
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }
      .sz-btn {
        height: 32px;
        padding: 0 16px;
        border-radius: 999px;
        border: none;
        background: var(--card-surface);
        color: var(--ink);
        font-size: 13.5px;
        font-weight: 700;
        cursor: pointer;
        transition: background-color 160ms ease, color 160ms ease, transform 120ms ease;
      }
      .sz-btn:hover { background: var(--accent); color: #ffffff; }
      .sz-btn:active { transform: scale(0.95); }
      .sz-val {
        min-width: 56px;
        text-align: center;
        font-size: 12px;
        font-weight: 650;
        color: var(--ink-2);
      }
      .sz-preview {
        width: 100%;
        height: 126px;
        padding: 18px 22px;
        border-radius: 20px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 16px 36px rgba(0,0,0,0.06);
        display: flex;
        align-items: center;
        overflow: hidden;
      }
      .sz-text {
        margin: 0;
        color: var(--ink);
        line-height: 1.48;
        letter-spacing: -0.015em;
      }
    `,
    js: `
      const wrap = document.getElementById('szWrap');
      const minus = document.getElementById('szMinus');
      const plus = document.getElementById('szPlus');
      const valEl = document.getElementById('szVal');
      const textEl = document.getElementById('szText');

      const idle = FORMA.createIdleController(wrap, 2400);
      const sizeSp = new FORMA.Spring(16, { stiffness: 260, damping: 24 });
      let target = 16;
      let autoDir = 1;
      let timer = 0.7;

      function setTarget(next) {
        const mn = Number(FORMA.params.minSize) || 12;
        const mx = Number(FORMA.params.maxSize) || 22;
        target = FORMA.clamp(next, mn, mx);
        sizeSp.set(target);
      }

      minus.addEventListener('click', () => { idle.markInput(); setTarget(target - 2); });
      plus.addEventListener('click', () => { idle.markInput(); setTarget(target + 2); });

      FORMA.createLoop(({ dt }) => {
        const mn = Number(FORMA.params.minSize) || 12;
        const mx = Number(FORMA.params.maxSize) || 22;
        if (idle.idle) {
          timer += dt;
          if (timer >= 1.15) {
            timer = 0;
            if (target >= mx) autoDir = -1;
            else if (target <= mn) autoDir = 1;
            setTarget(target + autoDir * 2);
          }
        }
        const s = sizeSp.step(dt);
        textEl.style.fontSize = s.toFixed(2) + 'px';
        valEl.textContent = Math.round(s) + ' px';
      });
    `,
  },
];
