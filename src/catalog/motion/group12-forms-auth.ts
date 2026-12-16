import type { ComponentItem } from '../../engine/types';

export const MOTION_GROUP_12: ComponentItem[] = [
  // 296. Liquid Focus 6-Digit OTP
  {
    slug: 'motion-liquid-otp',
    section: 'motion',
    group: 'forms-auth',
    titleZh: '液态聚焦六位验证码框',
    titleEn: 'Liquid Focus 6-Digit OTP',
    summaryZh: '六位悬浮白玻璃安全验证码槽位，配备弹簧滑行液态蓝光聚焦环与居中分隔短横，支持键盘录入与验证通过光晕。',
    summaryEn: 'Floating 6-digit white-glass OTP slots with a spring-gliding liquid blue focus halo, center dash divider, and verified glow.',
    tags: ['微交互', '弹簧动画', '交互'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'typeSpeed', labelZh: '键入节奏', labelEn: 'Typing Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.2, step: 0.1, unit: 'x' },
      { key: 'haloStiffness', labelZh: '光环刚度', labelEn: 'Halo Stiffness', type: 'range', defaultValue: 320, min: 160, max: 500, step: 20 },
      { key: 'accent', labelZh: '聚焦光环色', labelEn: 'Focus Color', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="lo-wrap" id="loWrap" tabindex="0">
        <div class="lo-ambient" id="loAmbient"></div>
        <div class="lo-row" id="loRow">
          <div class="lo-halo" id="loHalo"></div>
          <div class="lo-box tabular" data-i="0"></div>
          <div class="lo-box tabular" data-i="1"></div>
          <div class="lo-box tabular" data-i="2"></div>
          <div class="lo-dash" aria-hidden="true">–</div>
          <div class="lo-box tabular" data-i="3"></div>
          <div class="lo-box tabular" data-i="4"></div>
          <div class="lo-box tabular" data-i="5"></div>
        </div>
      </div>
    `,
    css: `
      .lo-wrap {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 28px 24px;
        outline: none;
      }
      .lo-ambient {
        position: absolute;
        width: 380px;
        height: 145px;
        border-radius: 999px;
        background: radial-gradient(ellipse at center, color-mix(in srgb, var(--accent) 28%, transparent) 0%, color-mix(in srgb, var(--accent) 10%, transparent) 44%, transparent 74%);
        filter: blur(26px);
        pointer-events: none;
        will-change: transform, opacity;
      }
      .lo-row {
        position: relative;
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .lo-dash {
        width: 14px;
        text-align: center;
        font-size: 18px;
        font-weight: 500;
        color: color-mix(in srgb, var(--ink) 26%, transparent);
        user-select: none;
        pointer-events: none;
      }
      .lo-halo {
        position: absolute;
        top: -2px;
        left: 0;
        height: calc(100% + 4px);
        border-radius: 16px;
        border: 2px solid var(--accent);
        background: color-mix(in srgb, var(--accent) 11%, transparent);
        box-shadow:
          0 0 0 4px color-mix(in srgb, var(--accent) 15%, transparent),
          0 8px 24px color-mix(in srgb, var(--accent) 26%, transparent);
        pointer-events: none;
        z-index: 3;
        transition: opacity 260ms ease;
        will-change: transform, width, opacity;
      }
      .lo-box {
        position: relative;
        z-index: 2;
        width: 54px;
        height: 60px;
        border-radius: 14px;
        background: #ffffff;
        border: 1px solid rgba(15, 23, 42, 0.08);
        box-shadow:
          0 6px 18px rgba(15, 23, 42, 0.055),
          0 1px 3px rgba(15, 23, 42, 0.04),
          inset 0 1px 0 rgba(255, 255, 255, 0.94);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 23px;
        font-weight: 700;
        color: #0f172a;
        cursor: pointer;
        transition: border-color 220ms ease, box-shadow 220ms ease, background 220ms ease;
        will-change: transform;
      }
      [data-theme="dark"] .lo-box {
        background: rgba(28, 32, 42, 0.92);
        border-color: rgba(255, 255, 255, 0.12);
        color: #f8fafc;
        box-shadow: 0 10px 24px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.08);
      }
      .lo-box.empty::after {
        content: '';
        width: 4.5px;
        height: 4.5px;
        border-radius: 50%;
        background: rgba(148, 163, 184, 0.45);
      }
      .lo-box.caret::after {
        content: '';
        width: 2px;
        height: 22px;
        border-radius: 2px;
        background: var(--accent);
        animation: loBlink 900ms ease-in-out infinite;
      }
      @keyframes loBlink {
        0%, 45% { opacity: 1; }
        55%, 100% { opacity: 0.15; }
      }
      .lo-box.verified {
        border-color: rgba(15, 23, 42, 0.08);
        background: #ffffff;
        box-shadow:
          0 6px 18px color-mix(in srgb, var(--accent) 12%, rgba(15, 23, 42, 0.05)),
          0 1px 3px rgba(15, 23, 42, 0.04),
          inset 0 1px 0 rgba(255, 255, 255, 0.95);
      }
      [data-theme="dark"] .lo-box.verified {
        background: rgba(28, 34, 46, 0.95);
        border-color: rgba(255, 255, 255, 0.12);
      }
    `,
    js: `
      const wrap = document.getElementById('loWrap');
      const row = document.getElementById('loRow');
      const halo = document.getElementById('loHalo');
      const ambient = document.getElementById('loAmbient');
      const boxes = Array.from(row.querySelectorAll('.lo-box'));

      const demoCode = ['4', '8', '2', '9', '1', '6'];
      const vals = ['4', '', '', '', '', ''];
      let cursor = 0;
      let verified = false;
      let verifiedAt = 0;
      let lastElapsed = 0;

      const idle = FORMA.createIdleController(wrap, 2800);
      const haloX = new FORMA.Spring(0, { stiffness: 320, damping: 24 });
      const haloW = new FORMA.Spring(58, { stiffness: 340, damping: 24 });
      const popSprings = boxes.map(() => new FORMA.Spring(1, { stiffness: 420, damping: 18 }));

      function getSlotRect(idx) {
        const b = boxes[FORMA.clamp(idx, 0, 5)];
        return { x: b.offsetLeft - 2, w: b.offsetWidth + 4 };
      }

      function renderBoxes() {
        const wasVerified = verified;
        verified = vals.every((v) => v !== '');
        if (verified && !wasVerified) verifiedAt = lastElapsed;
        boxes.forEach((b, i) => {
          const v = vals[i];
          b.textContent = v;
          b.classList.toggle('empty', v === '' && i !== cursor);
          b.classList.toggle('caret', v === '' && i === cursor && !verified);
          b.classList.toggle('verified', verified);
          if (!verified) {
            b.style.background = '';
            b.style.borderColor = '';
          }
        });
        const st = Number(FORMA.params.haloStiffness) || 320;
        haloX.stiffness = st;
        haloW.stiffness = st;
        const target = getSlotRect(cursor);
        haloX.set(target.x);
        haloW.set(target.w);
      }

      function clearAll() {
        for (let i = 0; i < 6; i++) vals[i] = '';
        cursor = 0;
        renderBoxes();
      }

      boxes.forEach((b, i) => {
        b.addEventListener('click', () => {
          idle.markInput();
          wrap.focus();
          if (verified) {
            clearAll();
            vals[0] = demoCode[0];
            cursor = 1;
            popSprings[0].impulse(3.2);
            renderBoxes();
            return;
          }
          cursor = i;
          vals[i] = String((Number(vals[i] || demoCode[i]) + 1) % 10);
          popSprings[i].impulse(3.6);
          cursor = Math.min(5, i + 1);
          renderBoxes();
        });
      });

      wrap.addEventListener('keydown', (e) => {
        if (e.key >= '0' && e.key <= '9') {
          idle.markInput();
          vals[cursor] = e.key;
          popSprings[cursor].impulse(3.6);
          if (cursor < 5) cursor++;
          renderBoxes();
        } else if (e.key === 'Backspace') {
          idle.markInput();
          if (vals[cursor] === '' && cursor > 0) cursor--;
          vals[cursor] = '';
          renderBoxes();
        }
      });

      FORMA.onUpdate(() => renderBoxes());
      requestAnimationFrame(() => {
        const r0 = getSlotRect(0);
        haloX.snap(r0.x);
        haloW.snap(r0.w);
        renderBoxes();
      });

      let demoStep = -1;
      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        lastElapsed = t;
        const spd = Number(FORMA.params.typeSpeed) || 1.0;

        if (idle.idle) {
          // 11-step loop: 0..4 fill digits 0..4 (~0.56s each), 5 show active caret in slot 5, 6..9 verified wave shimmer, 10 reset
          const tick = Math.floor(t * 1.78 * spd) % 11;
          if (tick !== demoStep) {
            demoStep = tick;
            if (tick >= 0 && tick <= 4) {
              for (let i = 0; i < 6; i++) vals[i] = i <= tick ? demoCode[i] : '';
              cursor = tick;
              popSprings[tick].impulse(3.4);
              renderBoxes();
            } else if (tick === 5) {
              for (let i = 0; i < 6; i++) vals[i] = i < 5 ? demoCode[i] : '';
              cursor = 5;
              renderBoxes();
            } else if (tick === 6) {
              for (let i = 0; i < 6; i++) vals[i] = demoCode[i];
              cursor = 5;
              popSprings[5].impulse(3.6);
              renderBoxes();
            } else if (tick === 10) {
              clearAll();
            }
          }
        }

        const hx = haloX.step(dt);
        const hw = haloW.step(dt);
        const stretch = FORMA.clamp(Math.abs(haloX.velocity) * 0.022, 0, 22);
        const drawW = hw + stretch;
        const drawX = hx - stretch * 0.5;
        halo.style.width = drawW.toFixed(2) + 'px';
        halo.style.transform = 'translate3d(' + drawX.toFixed(2) + 'px, 0, 0)';
        halo.style.opacity = verified ? '0' : '1';

        const ambShift = verified ? Math.sin((t - verifiedAt) * 2.6) * 45 : (hx - 155) * 0.36;
        ambient.style.transform = 'translate3d(' + ambShift.toFixed(1) + 'px, 0, 0) scale(' + (verified ? 1.12 : 1) + ')';
        ambient.style.opacity = verified ? '0.92' : '0.78';

        const wavePos = ((t - verifiedAt) * 3.8) % 8.5 - 1.2;
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        for (let i = 0; i < 6; i++) {
          const sc = popSprings[i].step(dt);
          if (verified) {
            const dist = Math.abs(i - wavePos);
            const w = FORMA.clamp(1 - dist * 0.62, 0, 1);
            const lift = -w * 2.5;
            boxes[i].style.transform = 'translate3d(0, ' + lift.toFixed(2) + 'px, 0) scale(' + (sc + w * 0.025).toFixed(3) + ')';
            const tintPct = (w * (isDark ? 26 : 16)).toFixed(1);
            const bdPct = (w * 42).toFixed(1);
            boxes[i].style.background = isDark
              ? 'color-mix(in srgb, var(--accent) ' + tintPct + '%, rgba(28, 34, 46, 0.95))'
              : 'color-mix(in srgb, var(--accent) ' + tintPct + '%, #ffffff)';
            boxes[i].style.borderColor = w > 0.08
              ? 'color-mix(in srgb, var(--accent) ' + bdPct + '%, rgba(15, 23, 42, 0.08))'
              : '';
          } else {
            boxes[i].style.transform = 'scale(' + sc.toFixed(3) + ')';
          }
        }
      });
    `,
  },

  // 297. Cool-Spectrum Password Strength
  {
    slug: 'motion-strength-meter',
    section: 'motion',
    group: 'forms-auth',
    titleZh: '冷光谱密码强度检测条',
    titleEn: 'Cool-Spectrum Password Strength',
    summaryZh: '深邃曜石玻璃密码胶囊与四段冷光谱冰蓝强度光条，随密钥长度与复杂度流畅点亮弱/良/强等级徽章与底部辉光。',
    summaryEn: 'Obsidian glass password capsule paired with four luminous cool-spectrum ice-blue strength segments and live grade pill.',
    tags: ['微交互', '暗黑质感', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'cycleSpeed', labelZh: '演示节奏', labelEn: 'Cycle Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1, unit: 'x' },
      { key: 'barStiffness', labelZh: '光谱刚度', labelEn: 'Bar Stiffness', type: 'range', defaultValue: 260, min: 140, max: 420, step: 20 },
      { key: 'accent', labelZh: '强密码蓝', labelEn: 'Spectrum Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="pm-wrap" id="pmWrap">
        <div class="pm-glow" id="pmGlow"></div>
        <div class="pm-bar" id="pmBar">
          <div class="pm-lock" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
              <rect x="4" y="11" width="16" height="10" rx="2.5"></rect>
              <path d="M8 11V7a4 4 0 0 1 8 0v4"></path>
            </svg>
          </div>
          <div class="pm-dots-wrap" id="pmDotsWrap">
            <div class="pm-dots" id="pmDots"></div>
            <span class="pm-caret" id="pmCaret"></span>
          </div>
          <input class="pm-hidden-input" id="pmInput" type="password" value="Nova#2026!Qx" spellcheck="false" autocomplete="off" aria-label="Password" />
          <div class="pm-badge mono" id="pmGrade">STRONG</div>
        </div>
        <div class="pm-segs">
          <div class="pm-seg"><i id="pmB0"></i></div>
          <div class="pm-seg"><i id="pmB1"></i></div>
          <div class="pm-seg"><i id="pmB2"></i></div>
          <div class="pm-seg"><i id="pmB3"></i></div>
        </div>
      </div>
    `,
    css: `
      .pm-wrap {
        position: relative;
        width: 400px;
        max-width: calc(100vw - 48px);
        display: flex;
        flex-direction: column;
        gap: 12px;
        cursor: text;
      }
      .pm-glow {
        position: absolute;
        left: 2%;
        right: 2%;
        top: 12px;
        bottom: -44px;
        border-radius: 999px;
        background: radial-gradient(ellipse at 50% 68%, color-mix(in srgb, var(--accent) 44%, transparent) 0%, rgba(37, 99, 235, 0.20) 42%, transparent 74%);
        filter: blur(30px);
        pointer-events: none;
        will-change: opacity, transform;
      }
      .pm-bar {
        position: relative;
        height: 52px;
        padding: 0 12px 0 16px;
        border-radius: 15px;
        background: linear-gradient(180deg, rgba(28, 38, 52, 0.92), rgba(14, 19, 28, 0.96));
        border: 1px solid rgba(148, 196, 240, 0.20);
        box-shadow:
          0 16px 38px rgba(0, 0, 0, 0.58),
          0 0 24px color-mix(in srgb, var(--accent) 12%, transparent),
          inset 0 1px 0 rgba(191, 224, 255, 0.16),
          inset 0 -1px 0 rgba(0, 0, 0, 0.35);
        display: flex;
        align-items: center;
        gap: 12px;
        overflow: hidden;
      }
      [data-theme="light"] .pm-bar {
        background: linear-gradient(180deg, rgba(255, 255, 255, 0.95), rgba(241, 245, 249, 0.96));
        border-color: rgba(15, 23, 42, 0.11);
        box-shadow: 0 14px 30px rgba(15, 23, 42, 0.08), inset 0 1px 0 #ffffff;
      }
      .pm-lock {
        color: rgba(186, 206, 230, 0.62);
        display: flex;
        align-items: center;
        flex-shrink: 0;
      }
      [data-theme="light"] .pm-lock { color: rgba(71, 85, 105, 0.72); }
      .pm-dots-wrap {
        flex: 1;
        display: flex;
        align-items: center;
        min-width: 0;
        overflow: hidden;
      }
      .pm-dots {
        display: flex;
        align-items: center;
        gap: 6px;
      }
      .pm-dot {
        width: 5.5px;
        height: 5.5px;
        border-radius: 50%;
        background: #eaf6ff;
        box-shadow: 0 0 10px color-mix(in srgb, var(--accent) 75%, transparent);
        animation: pmPop 220ms cubic-bezier(0.22, 1.4, 0.36, 1);
      }
      [data-theme="light"] .pm-dot { background: #0f172a; box-shadow: none; }
      @keyframes pmPop {
        0% { transform: scale(0.2); opacity: 0; }
        100% { transform: scale(1); opacity: 1; }
      }
      .pm-caret {
        width: 1.5px;
        height: 18px;
        margin-left: 5px;
        border-radius: 2px;
        background: color-mix(in srgb, var(--accent) 88%, #ffffff);
        box-shadow: 0 0 8px color-mix(in srgb, var(--accent) 65%, transparent);
        animation: pmBlink 900ms ease-in-out infinite;
        flex-shrink: 0;
      }
      @keyframes pmBlink {
        0%, 45% { opacity: 0.95; }
        55%, 100% { opacity: 0.12; }
      }
      .pm-hidden-input {
        position: absolute;
        inset: 0;
        opacity: 0;
        cursor: text;
      }
      .pm-badge {
        position: relative;
        z-index: 2;
        padding: 5px 11px;
        border-radius: 999px;
        font-size: 9.5px;
        font-weight: 700;
        letter-spacing: 0.11em;
        background: rgba(56, 189, 248, 0.14);
        border: 1px solid rgba(125, 211, 252, 0.30);
        color: #93c5fd;
        flex-shrink: 0;
        transition: all 240ms ease;
      }
      .pm-segs {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 9px;
        padding: 0 2px;
      }
      .pm-seg {
        height: 6.5px;
        border-radius: 999px;
        background: rgba(148, 163, 184, 0.16);
        overflow: visible;
        position: relative;
      }
      .pm-seg i {
        display: block;
        height: 100%;
        width: 0%;
        border-radius: 999px;
        will-change: width;
        box-shadow:
          0 0 12px color-mix(in srgb, var(--accent) 82%, transparent),
          0 2px 20px color-mix(in srgb, var(--accent) 52%, transparent);
      }
    `,
    js: `
      const wrap = document.getElementById('pmWrap');
      const glowEl = document.getElementById('pmGlow');
      const dotsEl = document.getElementById('pmDots');
      const input = document.getElementById('pmInput');
      const gradeEl = document.getElementById('pmGrade');
      const bars = [
        document.getElementById('pmB0'),
        document.getElementById('pmB1'),
        document.getElementById('pmB2'),
        document.getElementById('pmB3')
      ];

      const idle = FORMA.createIdleController(wrap, 3000);
      const springs = bars.map(() => new FORMA.Spring(0, { stiffness: 260, damping: 24 }));
      let renderedLen = -1;
      let currentScore = 4;

      function syncDots(len) {
        const clamped = Math.min(len, 16);
        if (clamped === renderedLen) return;
        renderedLen = clamped;
        dotsEl.textContent = '';
        for (let i = 0; i < clamped; i++) {
          const d = document.createElement('span');
          d.className = 'pm-dot';
          dotsEl.appendChild(d);
        }
      }

      function evaluate(val) {
        syncDots(val.length);
        const hasLen = val.length >= 8;
        const hasNum = /[0-9]/.test(val);
        const hasSym = /[^A-Za-z0-9]/.test(val);
        const hasCase = /[A-Z]/.test(val) && /[a-z]/.test(val);

        let score = 0;
        if (val.length > 0) score = 1;
        if (val.length >= 6 || (hasLen && hasCase)) score = 2;
        if (hasLen && (hasNum || hasCase)) score = 3;
        if (val.length >= 10 && hasNum && hasSym) score = 4;
        currentScore = score;

        const st = Number(FORMA.params.barStiffness) || 260;
        const accent = String(FORMA.params.accent || '#38bdf8');
        const segGradients = [
          'linear-gradient(90deg, #3b82f6, #60a5fa)',
          'linear-gradient(90deg, #2563eb, ' + accent + ')',
          'linear-gradient(90deg, ' + accent + ', #7dd3fc)',
          'linear-gradient(90deg, #67e8f9, #bae6fd)'
        ];

        for (let i = 0; i < 4; i++) {
          springs[i].stiffness = st;
          springs[i].set(i < score ? 1 : 0);
          if (score <= 1) {
            bars[i].style.background = 'linear-gradient(90deg, #94a3b8, #cbd5e1)';
          } else {
            bars[i].style.background = segGradients[i];
          }
        }

        const grades = [
          { t: 'EMPTY', col: '#64748b', bg: 'rgba(100,116,139,0.12)', bd: 'rgba(148,163,184,0.2)' },
          { t: 'WEAK', col: '#cbd5e1', bg: 'rgba(148,163,184,0.14)', bd: 'rgba(203,213,225,0.28)' },
          { t: 'FAIR', col: '#93c5fd', bg: 'rgba(59,130,246,0.14)', bd: 'rgba(96,165,250,0.32)' },
          { t: 'GOOD', col: '#7dd3fc', bg: 'rgba(56,189,248,0.15)', bd: 'rgba(125,211,252,0.36)' },
          { t: 'STRONG', col: '#bae6fd', bg: 'rgba(56,189,248,0.18)', bd: 'rgba(125,211,252,0.44)' }
        ];
        const g = grades[score];
        gradeEl.textContent = g.t;
        gradeEl.style.color = g.col;
        gradeEl.style.background = g.bg;
        gradeEl.style.borderColor = g.bd;
      }

      wrap.addEventListener('click', () => {
        idle.markInput();
        if (currentScore >= 4) {
          input.value = 'nova';
        } else if (currentScore <= 1) {
          input.value = 'Nova2026';
        } else {
          input.value = 'Nova#2026!Qx';
        }
        evaluate(input.value);
        input.focus();
      });
      input.addEventListener('input', () => { idle.markInput(); evaluate(input.value); });
      FORMA.onUpdate(() => evaluate(input.value));

      const demoSequence = [
        'Nova#2026!Q',
        'Nova#2026!Qx',
        'Nova#2026!Qx7',
        'Nova#2026!Q',
        'nova',
        'Nova2026',
        'Nova#2026!Qx'
      ];
      let lastIdx = -1;
      evaluate('Nova#2026!Qx');

      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        const spd = Number(FORMA.params.cycleSpeed) || 1.0;

        if (idle.idle && document.activeElement !== input) {
          const cycle = (t * spd) % 4.6;
          let targetStr = 'Nova#2026!Qx';
          if (cycle < 0.7) targetStr = 'Nova#2026!Q';
          else if (cycle < 2.4) targetStr = 'Nova#2026!Qx';
          else if (cycle < 3.1) targetStr = 'Nova2026';
          else if (cycle < 3.8) targetStr = 'nova';
          else targetStr = 'Nova#2026!Qx';

          const idxKey = Math.floor(cycle * 4);
          if (idxKey !== lastIdx) {
            lastIdx = idxKey;
            input.value = targetStr;
            evaluate(targetStr);
          }
        }

        const pulse = 0.78 + Math.sin(t * 2.4) * 0.14;
        glowEl.style.opacity = (currentScore <= 1 ? 0.25 : pulse * (0.45 + currentScore * 0.14)).toFixed(3);

        for (let i = 0; i < 4; i++) {
          const v = FORMA.clamp(springs[i].step(dt), 0, 1);
          bars[i].style.width = (v * 100).toFixed(2) + '%';
        }
      });
    `,
  },

  // 298. Elastic Multi-Select Tags
  {
    slug: 'motion-elastic-tags',
    section: 'motion',
    group: 'forms-auth',
    titleZh: '磁吸胶囊多选标签框',
    titleEn: 'Elastic Multi-Select Tags',
    summaryZh: '悬浮白玻璃标签输入框与下方候选胶囊池，点击或演示切换时胶囊沿二维弹簧轨迹弹性飞跃重排。',
    summaryEn: 'Floating white-glass multi-select tag input where chips fly along smooth 2D spring trajectories between the well and pool.',
    tags: ['微交互', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'popStiffness', labelZh: '弹跳刚度', labelEn: 'Spring Stiffness', type: 'range', defaultValue: 260, min: 140, max: 460, step: 20 },
      { key: 'maxTags', labelZh: '上限数量', labelEn: 'Max Selected', type: 'range', defaultValue: 5, min: 2, max: 7, step: 1 },
      { key: 'accent', labelZh: '聚焦边框色', labelEn: 'Focus Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="et-stage" id="etStage">
        <div class="et-ambient"></div>
        <div class="et-well" id="etWell">
          <div class="et-ghost-flow" id="etWellFlow"></div>
        </div>
        <div class="et-pool" id="etPool">
          <div class="et-ghost-flow et-pool-flow" id="etPoolFlow"></div>
        </div>
        <div class="et-layer" id="etLayer"></div>
      </div>
    `,
    css: `
      .et-stage {
        position: relative;
        width: 420px;
        max-width: calc(100vw - 44px);
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 16px;
        padding: 14px 0;
      }
      .et-ambient {
        position: absolute;
        top: 0px;
        width: 410px;
        height: 165px;
        border-radius: 999px;
        background: radial-gradient(ellipse at center, color-mix(in srgb, var(--accent) 26%, transparent) 0%, color-mix(in srgb, var(--accent) 10%, transparent) 48%, transparent 76%);
        filter: blur(28px);
        pointer-events: none;
      }
      .et-well {
        position: relative;
        width: 100%;
        min-height: 78px;
        padding: 11px 13px;
        border-radius: 17px;
        background: rgba(255, 255, 255, 0.97);
        border: 1.5px solid color-mix(in srgb, var(--accent) 74%, transparent);
        box-shadow:
          0 0 0 4px color-mix(in srgb, var(--accent) 13%, transparent),
          0 14px 32px color-mix(in srgb, var(--accent) 10%, rgba(15, 23, 42, 0.06)),
          inset 0 1px 0 #ffffff;
        transition: min-height 240ms ease;
      }
      [data-theme="dark"] .et-well {
        background: rgba(24, 28, 38, 0.92);
        box-shadow: 0 0 0 4px color-mix(in srgb, var(--accent) 16%, transparent), 0 18px 38px rgba(0, 0, 0, 0.48);
      }
      .et-pool {
        position: relative;
        width: 100%;
        min-height: 36px;
        padding: 2px 8px;
      }
      .et-ghost-flow {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
        visibility: hidden;
        pointer-events: none;
      }
      .et-pool-flow {
        justify-content: center;
      }
      .et-ghost {
        padding: 5px 11.5px;
        border-radius: 999px;
        font-size: 12.5px;
        font-weight: 600;
        border: 1px solid transparent;
        white-space: nowrap;
      }
      .et-caret-ghost {
        width: 2px;
        height: 20px;
        margin-left: 2px;
      }
      .et-layer {
        position: absolute;
        inset: 0;
        pointer-events: none;
      }
      .et-caret {
        position: absolute;
        top: 0;
        left: 0;
        width: 2px;
        height: 20px;
        border-radius: 2px;
        background: var(--accent);
        animation: etBlink 950ms ease-in-out infinite;
        will-change: transform;
      }
      @keyframes etBlink {
        0%, 45% { opacity: 0.95; }
        55%, 100% { opacity: 0.15; }
      }
      .et-chip {
        position: absolute;
        top: 0;
        left: 0;
        pointer-events: auto;
        padding: 5px 11.5px;
        border-radius: 999px;
        font-size: 12.5px;
        font-weight: 600;
        line-height: 1.25;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 5.5px;
        white-space: nowrap;
        background: #ffffff;
        color: #475569;
        border: 1px solid rgba(15, 23, 42, 0.10);
        box-shadow: 0 3px 10px rgba(15, 23, 42, 0.05);
        transition: background 220ms ease, color 220ms ease, border-color 220ms ease, box-shadow 220ms ease;
        will-change: transform;
      }
      [data-theme="dark"] .et-chip {
        background: rgba(34, 40, 52, 0.94);
        color: #cbd5e1;
        border-color: rgba(255, 255, 255, 0.12);
      }
      .et-chip.sel {
        background: color-mix(in srgb, var(--accent) 12%, #ffffff);
        color: #0f172a;
        border-color: color-mix(in srgb, var(--accent) 64%, transparent);
        box-shadow:
          0 4px 12px color-mix(in srgb, var(--accent) 18%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.88);
      }
      [data-theme="dark"] .et-chip.sel {
        background: color-mix(in srgb, var(--accent) 22%, rgba(24, 30, 42, 0.96));
        color: #f8fafc;
      }
      .et-chip-ico {
        font-size: 11px;
        opacity: 0.6;
        font-weight: 700;
      }
      .et-chip.sel .et-chip-ico {
        color: color-mix(in srgb, var(--accent) 85%, #0284c7);
        opacity: 0.85;
      }
    `,
    js: `
      const root = document.getElementById('etStage');
      const wellFlow = document.getElementById('etWellFlow');
      const poolFlow = document.getElementById('etPoolFlow');
      const layer = document.getElementById('etLayer');

      const allTags = ['WebGL2', 'Glass', '60fps', 'Optics', 'Minimal', 'Spring', 'Shaders'];
      let selectedList = ['WebGL2', 'Glass', '60fps', 'Optics'];

      const idle = FORMA.createIdleController(root, 2600);
      const chipEls = new Map();
      const ghostEls = new Map();
      const posX = new Map();
      const posY = new Map();
      const scaleSp = new Map();

      const caretGhost = document.createElement('span');
      caretGhost.className = 'et-caret-ghost';
      const caretEl = document.createElement('span');
      caretEl.className = 'et-caret';
      layer.appendChild(caretEl);
      const caretX = new FORMA.Spring(0, { stiffness: 280, damping: 24 });
      const caretY = new FORMA.Spring(0, { stiffness: 280, damping: 24 });

      allTags.forEach((name) => {
        const g = document.createElement('span');
        g.className = 'et-ghost';
        ghostEls.set(name, g);

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'et-chip';
        btn.addEventListener('click', () => {
          idle.markInput();
          toggleTag(name);
        });
        layer.appendChild(btn);
        chipEls.set(name, btn);

        posX.set(name, new FORMA.Spring(0, { stiffness: 260, damping: 22 }));
        posY.set(name, new FORMA.Spring(0, { stiffness: 260, damping: 22 }));
        scaleSp.set(name, new FORMA.Spring(1, { stiffness: 380, damping: 18 }));
      });

      function layoutTargets(snap) {
        const st = Number(FORMA.params.popStiffness) || 260;
        const selSet = new Set(selectedList);

        wellFlow.textContent = '';
        poolFlow.textContent = '';

        selectedList.forEach((name) => {
          const g = ghostEls.get(name);
          g.textContent = name + ' ×';
          wellFlow.appendChild(g);
        });
        wellFlow.appendChild(caretGhost);

        allTags.forEach((name) => {
          if (!selSet.has(name)) {
            const g = ghostEls.get(name);
            g.textContent = name + ' +';
            poolFlow.appendChild(g);
          }
        });

        const rootRect = root.getBoundingClientRect();
        allTags.forEach((name) => {
          const isSel = selSet.has(name);
          const btn = chipEls.get(name);
          btn.className = 'et-chip' + (isSel ? ' sel' : '');
          btn.innerHTML = '<span>' + name + '</span><span class="et-chip-ico">' + (isSel ? '×' : '+') + '</span>';

          const gr = ghostEls.get(name).getBoundingClientRect();
          const tx = gr.left - rootRect.left;
          const ty = gr.top - rootRect.top;
          const sx = posX.get(name);
          const sy = posY.get(name);
          sx.stiffness = st;
          sy.stiffness = st;
          if (snap) {
            sx.snap(tx);
            sy.snap(ty);
          } else {
            sx.set(tx);
            sy.set(ty);
          }
        });

        const cr = caretGhost.getBoundingClientRect();
        const cx = cr.left - rootRect.left;
        const cy = cr.top - rootRect.top;
        caretX.stiffness = st;
        caretY.stiffness = st;
        if (snap) {
          caretX.snap(cx);
          caretY.snap(cy);
        } else {
          caretX.set(cx);
          caretY.set(cy);
        }
      }

      function toggleTag(name) {
        const max = Math.round(Number(FORMA.params.maxTags) || 5);
        const idx = selectedList.indexOf(name);
        if (idx >= 0) {
          if (selectedList.length > 1) selectedList.splice(idx, 1);
        } else if (selectedList.length < max) {
          selectedList.push(name);
        }
        const sp = scaleSp.get(name);
        sp.snap(0.86);
        sp.set(1);
        sp.impulse(3.2);
        chipEls.get(name).style.zIndex = '10';
        layoutTargets(false);
      }

      FORMA.onUpdate(() => layoutTargets(false));
      requestAnimationFrame(() => layoutTargets(true));

      const demoScript = ['Minimal', 'Glass', 'Spring', 'Optics', 'Glass', 'Shaders'];
      let lastStep = -1;

      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        if (idle.idle) {
          const step = Math.floor(t / 1.0) % demoScript.length;
          if (step !== lastStep && t > 0.7) {
            lastStep = step;
            toggleTag(demoScript[step]);
          }
        }
        allTags.forEach((name) => {
          const x = posX.get(name).step(dt);
          const y = posY.get(name).step(dt);
          const sc = scaleSp.get(name).step(dt);
          const btn = chipEls.get(name);
          btn.style.transform = 'translate3d(' + x.toFixed(2) + 'px, ' + y.toFixed(2) + 'px, 0) scale(' + sc.toFixed(3) + ')';
          if (Math.abs(posX.get(name).velocity) < 5 && Math.abs(posY.get(name).velocity) < 5) {
            btn.style.zIndex = '2';
          }
        });
        const cx = caretX.step(dt);
        const cy = caretY.step(dt);
        caretEl.style.transform = 'translate3d(' + cx.toFixed(2) + 'px, ' + cy.toFixed(2) + 'px, 0)';
      });
    `,
  },

  // 299. Biometric Laser Scan Ring
  {
    slug: 'motion-biometric-ring',
    section: 'motion',
    group: 'forms-auth',
    titleZh: '扫描线生物识别校验环',
    titleEn: 'Biometric Laser Scan Ring',
    summaryZh: '暗黑曜石表盘级生物识别扫描环，60 道外圈刻度逐格点亮，竖向冷蓝激光束掠过指纹纹路后收敛为冰蓝校验对勾。',
    summaryEn: 'Dark precision biometric dial with 60 radial ticks, sweeping vertical cold-blue laser line across fingerprint ridges, locking into a luminous checkmark.',
    tags: ['微交互', '暗黑质感', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'scanSpeed', labelZh: '扫描速度', labelEn: 'Scan Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1, unit: 'x' },
      { key: 'beamGlow', labelZh: '激光强度', labelEn: 'Laser Glow', type: 'range', defaultValue: 1.0, min: 0.4, max: 1.8, step: 0.1 },
      { key: 'accent', labelZh: '激光主色', labelEn: 'Laser Color', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="br-wrap" id="brWrap">
        <canvas class="br-canvas" id="brCanvas" width="248" height="248"></canvas>
      </div>
    `,
    css: `
      .br-wrap {
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        will-change: transform;
      }
      .br-canvas {
        width: 248px;
        height: 248px;
        display: block;
      }
    `,
    js: `
      const wrap = document.getElementById('brWrap');
      const canvas = document.getElementById('brCanvas');
      const ctx = canvas.getContext('2d');

      const SIZE = 248;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = SIZE * dpr;
      canvas.height = SIZE * dpr;
      ctx.scale(dpr, dpr);

      const idle = FORMA.createIdleController(wrap, 2800);
      const pop = new FORMA.Spring(1, { stiffness: 360, damping: 18 });
      let phase = 0.08;

      wrap.addEventListener('click', () => {
        idle.markInput();
        phase = phase >= 0.72 ? 0.02 : 0.78;
        pop.impulse(-1.4);
      });

      const ridgeSpecs = [
        { rx: 8, ry: 12, segs: [[-2.2, 0.8], [1.4, 2.7]] },
        { rx: 14, ry: 19, segs: [[-2.6, -0.3], [0.2, 1.9], [2.4, 3.1]] },
        { rx: 20, ry: 26, segs: [[-2.9, -1.0], [-0.5, 1.3], [1.8, 2.9]] },
        { rx: 26, ry: 33, segs: [[-2.5, -0.1], [0.3, 2.1], [2.6, 3.2]] },
        { rx: 32, ry: 40, segs: [[-2.8, -1.2], [-0.7, 0.9], [1.3, 2.7]] },
        { rx: 38, ry: 47, segs: [[-2.4, -0.4], [0.2, 1.9], [2.4, 3.0]] },
        { rx: 45, ry: 54, segs: [[-2.1, -0.3], [0.5, 1.8]] }
      ];

      FORMA.createLoop(({ dt }) => {
        const spd = Number(FORMA.params.scanSpeed) || 1.0;
        const glow = Number(FORMA.params.beamGlow) || 1.0;
        const accent = String(FORMA.params.accent || '#38bdf8');

        phase += dt * spd * 0.27;
        if (phase > 1.35 && idle.idle) phase = 0;

        const done = phase >= 0.74;
        const scanP = FORMA.clamp(phase / 0.74, 0, 1);
        const checkP = FORMA.smoothstep(0.74, 0.98, phase);
        const fadeOutFP = 1 - FORMA.smoothstep(0.70, 0.80, phase);

        const sc = pop.step(dt);
        wrap.style.transform = 'scale(' + sc.toFixed(3) + ')';

        ctx.clearRect(0, 0, SIZE, SIZE);
        const cx = SIZE * 0.5;
        const cy = SIZE * 0.5;

        // Atmospheric radial halo
        const aura = ctx.createRadialGradient(cx, cy, 42, cx, cy, 122);
        aura.addColorStop(0, done ? 'rgba(56, 189, 248, 0.30)' : 'rgba(56, 189, 248, 0.22)');
        aura.addColorStop(0.55, 'rgba(37, 99, 235, 0.11)');
        aura.addColorStop(1, 'transparent');
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(cx, cy, 122, 0, Math.PI * 2);
        ctx.fill();

        // Outer fine faint guide circle
        ctx.beginPath();
        ctx.arc(cx, cy, 95, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(148, 184, 224, 0.11)';
        ctx.lineWidth = 1;
        ctx.stroke();

        // 60 radial precision tick marks
        const tickCount = 60;
        const litTicks = Math.floor(scanP * tickCount);
        for (let i = 0; i < tickCount; i++) {
          const ang = -Math.PI / 2 + (i / tickCount) * Math.PI * 2;
          const isMajor = i % 5 === 0;
          const r1 = 76;
          const r2 = isMajor ? 87 : 83;
          const isLit = i <= litTicks;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
          ctx.lineTo(cx + Math.cos(ang) * r2, cy + Math.sin(ang) * r2);
          ctx.strokeStyle = isLit ? (done ? '#bae6fd' : accent) : 'rgba(148, 184, 224, 0.18)';
          ctx.globalAlpha = isLit ? (isMajor ? 0.96 : 0.72) : 1;
          ctx.lineWidth = isMajor ? 1.6 : 1.15;
          ctx.lineCap = 'round';
          ctx.stroke();
        }
        ctx.globalAlpha = 1;

        // Inner obsidian glass disc with luminous verified core
        const discGrad = ctx.createRadialGradient(cx - 12, cy - 16, 6, cx, cy, 68);
        if (checkP > 0.01) {
          discGrad.addColorStop(0, 'rgba(56, 189, 248, ' + (0.14 + 0.34 * checkP).toFixed(3) + ')');
          discGrad.addColorStop(0.55, 'rgba(22, 58, 98, ' + (0.65 + 0.2 * checkP).toFixed(3) + ')');
          discGrad.addColorStop(1, 'rgba(10, 18, 30, 0.98)');
        } else {
          discGrad.addColorStop(0, 'rgba(44, 56, 74, 0.78)');
          discGrad.addColorStop(0.68, 'rgba(16, 22, 32, 0.95)');
          discGrad.addColorStop(1, 'rgba(9, 13, 20, 0.99)');
        }
        ctx.beginPath();
        ctx.arc(cx, cy, 67, 0, Math.PI * 2);
        ctx.fillStyle = discGrad;
        ctx.fill();
        ctx.strokeStyle = done ? 'rgba(125, 211, 252, 0.35)' : 'rgba(255, 255, 255, 0.12)';
        ctx.lineWidth = 1.2;
        ctx.stroke();

        // Circular progress arc + comet head
        const startA = -Math.PI / 2;
        const endA = startA + Math.PI * 2 * scanP;
        ctx.save();
        ctx.shadowColor = accent;
        ctx.shadowBlur = 16 * glow;
        ctx.beginPath();
        ctx.arc(cx, cy, 67, startA, endA);
        ctx.strokeStyle = accent;
        ctx.lineWidth = 2.4;
        ctx.lineCap = 'round';
        ctx.stroke();
        if (!done && scanP > 0.02) {
          const hx = cx + Math.cos(endA) * 67;
          const hy = cy + Math.sin(endA) * 67;
          ctx.beginPath();
          ctx.arc(hx, hy, 3.4, 0, Math.PI * 2);
          ctx.fillStyle = '#f0f9ff';
          ctx.fill();
        }
        ctx.restore();

        // Fingerprint ridges + sweeping vertical laser beam
        if (fadeOutFP > 0.01) {
          ctx.save();
          ctx.beginPath();
          ctx.arc(cx, cy, 58, 0, Math.PI * 2);
          ctx.clip();

          // Horizontal sweeping vertical laser X + travel direction
          const sweepPhase = scanP * Math.PI * 2.4 - Math.PI * 0.45;
          const sweepOsc = Math.sin(sweepPhase);
          const sweepDir = Math.cos(sweepPhase) >= 0 ? 1 : -1;
          const beamX = cx + sweepOsc * 46;

          // Base fingerprint ridges
          ctx.globalAlpha = fadeOutFP;
          for (const rd of ridgeSpecs) {
            for (const [a1, a2] of rd.segs) {
              ctx.beginPath();
              ctx.ellipse(cx, cy + 4, rd.rx, rd.ry, 0, a1, a2);
              ctx.strokeStyle = 'rgba(148, 178, 210, 0.30)';
              ctx.lineWidth = 1.9;
              ctx.lineCap = 'round';
              ctx.stroke();
            }
          }

          // Illuminated ridges near the sweeping vertical laser
          ctx.save();
          ctx.beginPath();
          ctx.rect(beamX - 28, cy - 64, 56, 128);
          ctx.clip();
          for (const rd of ridgeSpecs) {
            for (const [a1, a2] of rd.segs) {
              ctx.beginPath();
              ctx.ellipse(cx, cy + 4, rd.rx, rd.ry, 0, a1, a2);
              ctx.strokeStyle = accent;
              ctx.lineWidth = 2.0;
              ctx.globalAlpha = fadeOutFP * 0.88;
              ctx.stroke();
            }
          }
          ctx.restore();

          // Trailing phosphor light-curtain gradient
          const trailStart = beamX - sweepDir * 38;
          const trailEnd = beamX + sweepDir * 10;
          const bGrad = ctx.createLinearGradient(trailStart, 0, trailEnd, 0);
          bGrad.addColorStop(0, 'transparent');
          bGrad.addColorStop(0.74, 'rgba(56, 189, 248, 0.45)');
          bGrad.addColorStop(0.84, 'rgba(186, 230, 253, 0.62)');
          bGrad.addColorStop(1, 'transparent');
          ctx.globalAlpha = fadeOutFP * 0.55 * glow;
          ctx.fillStyle = bGrad;
          ctx.fillRect(Math.min(trailStart, trailEnd), cy - 62, 48, 124);

          // Crisp vertical laser core line
          ctx.globalAlpha = fadeOutFP * 0.96;
          ctx.shadowColor = accent;
          ctx.shadowBlur = 14 * glow;
          ctx.strokeStyle = '#e0f2fe';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(beamX, cy - 58);
          ctx.lineTo(beamX, cy + 58);
          ctx.stroke();

          // Bright pinpoint node on laser
          const nodeY = cy + Math.cos(scanP * Math.PI * 5) * 18;
          ctx.beginPath();
          ctx.arc(beamX, nodeY, 2.8, 0, Math.PI * 2);
          ctx.fillStyle = '#ffffff';
          ctx.fill();
          ctx.restore();
        }

        // Verified luminous checkmark
        if (checkP > 0.01) {
          ctx.save();
          const cGlow = ctx.createRadialGradient(cx, cy, 4, cx, cy, 56);
          cGlow.addColorStop(0, 'rgba(125, 211, 252, ' + (0.38 * checkP).toFixed(3) + ')');
          cGlow.addColorStop(0.6, 'rgba(56, 189, 248, ' + (0.14 * checkP).toFixed(3) + ')');
          cGlow.addColorStop(1, 'transparent');
          ctx.fillStyle = cGlow;
          ctx.beginPath();
          ctx.arc(cx, cy, 56, 0, Math.PI * 2);
          ctx.fill();

          const x1 = cx - 16, y1 = cy + 1;
          const x2 = cx - 4, y2 = cy + 13;
          const x3 = cx + 19, y3 = cy - 12;

          ctx.shadowColor = accent;
          ctx.shadowBlur = 16 * glow;
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          if (checkP < 0.42) {
            const u = checkP / 0.42;
            ctx.lineTo(FORMA.lerp(x1, x2, u), FORMA.lerp(y1, y2, u));
          } else {
            const u = (checkP - 0.42) / 0.58;
            ctx.lineTo(x2, y2);
            ctx.lineTo(FORMA.lerp(x2, x3, u), FORMA.lerp(y2, y3, u));
          }
          ctx.strokeStyle = '#e0f2fe';
          ctx.lineWidth = 3.4;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.stroke();
          ctx.restore();
        }
      });
    `,
  },

  // 300. 3D Frosted Date Wheel
  {
    slug: 'motion-frosted-wheel',
    section: 'motion',
    group: 'forms-auth',
    titleZh: '磨砂玻璃滚轮日期选择器',
    titleEn: '3D Frosted Date Wheel',
    summaryZh: '纯粹三列 3D 圆柱透视磨砂日期滚轮，顶部微排月/日/年标尺与中央冰蓝放大镜视窗，支持拖拽与点击惯性卡位。',
    summaryEn: 'Pure 3-column cylindrical 3D frosted date wheel with micro MONTH/DAY/YEAR labels and an ice-blue central lens.',
    tags: ['微交互', '弹簧动画', '卡片', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'wheelStiffness', labelZh: '吸附刚度', labelEn: 'Detent Stiffness', type: 'range', defaultValue: 220, min: 120, max: 360, step: 20 },
      { key: 'curveDepth', labelZh: '3D 曲率', labelEn: '3D Curvature', type: 'range', defaultValue: 22, min: 10, max: 38, step: 2, unit: '°' },
      { key: 'accent', labelZh: '视窗高光', labelEn: 'Lens Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="fw-card" id="fwCard">
        <div class="fw-cols-head">
          <span>MONTH</span>
          <span>DAY</span>
          <span>YEAR</span>
        </div>
        <div class="fw-wheel-box" id="fwBox">
          <div class="fw-lens"></div>
          <div class="fw-col" data-col="0" id="fwCol0"></div>
          <div class="fw-col" data-col="1" id="fwCol1"></div>
          <div class="fw-col" data-col="2" id="fwCol2"></div>
        </div>
      </div>
    `,
    css: `
      .fw-card {
        position: relative;
        width: 376px;
        max-width: calc(100vw - 44px);
        padding: 14px 16px 16px;
        border-radius: 24px;
        background: rgba(255, 255, 255, 0.97);
        border: 1px solid rgba(15, 23, 42, 0.07);
        box-shadow:
          0 22px 54px color-mix(in srgb, var(--accent) 13%, rgba(15, 23, 42, 0.07)),
          0 2px 8px rgba(15, 23, 42, 0.03),
          inset 0 1px 0 #ffffff;
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      [data-theme="dark"] .fw-card {
        background: rgba(24, 28, 38, 0.94);
        border-color: rgba(255, 255, 255, 0.10);
        box-shadow: 0 24px 54px rgba(0, 0, 0, 0.52), inset 0 1px 0 rgba(255, 255, 255, 0.08);
      }
      .fw-cols-head {
        display: grid;
        grid-template-columns: 1fr 0.85fr 1fr;
        text-align: center;
        font-size: 9px;
        font-weight: 700;
        letter-spacing: 0.15em;
        color: rgba(148, 163, 184, 0.88);
        padding: 2px 8px 3px;
      }
      .fw-wheel-box {
        position: relative;
        height: 158px;
        display: grid;
        grid-template-columns: 1fr 0.85fr 1fr;
        border-radius: 15px;
        overflow: hidden;
        mask-image: linear-gradient(to bottom, transparent 0%, #000 20%, #000 80%, transparent 100%);
        -webkit-mask-image: linear-gradient(to bottom, transparent 0%, #000 20%, #000 80%, transparent 100%);
        perspective: 440px;
        touch-action: none;
      }
      .fw-lens {
        position: absolute;
        left: 6px;
        right: 6px;
        top: 50%;
        height: 36px;
        margin-top: -18px;
        border-radius: 11px;
        background: color-mix(in srgb, var(--accent) 11%, rgba(241, 245, 249, 0.62));
        border: 1px solid color-mix(in srgb, var(--accent) 44%, transparent);
        box-shadow:
          0 4px 16px color-mix(in srgb, var(--accent) 14%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.92);
        pointer-events: none;
      }
      [data-theme="dark"] .fw-lens {
        background: color-mix(in srgb, var(--accent) 16%, rgba(30, 38, 52, 0.7));
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.12);
      }
      .fw-col {
        position: relative;
        height: 100%;
        cursor: ns-resize;
      }
      .fw-item {
        position: absolute;
        left: 0;
        right: 0;
        top: 50%;
        height: 32px;
        margin-top: -16px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 16.5px;
        font-weight: 700;
        letter-spacing: 0.02em;
        font-variant-numeric: tabular-nums;
        color: #0f172a;
        pointer-events: none;
        will-change: transform, opacity;
      }
      [data-theme="dark"] .fw-item { color: #f8fafc; }
    `,
    js: `
      const card = document.getElementById('fwCard');
      const colEls = [
        document.getElementById('fwCol0'),
        document.getElementById('fwCol1'),
        document.getElementById('fwCol2')
      ];

      const lists = [
        ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'],
        Array.from({ length: 31 }, (_, i) => String(i + 1).padStart(2, '0')),
        ['2022', '2023', '2024', '2025', '2026', '2027', '2028', '2029', '2030']
      ];
      const springs = [
        new FORMA.Spring(11, { stiffness: 220, damping: 24 }),
        new FORMA.Spring(0, { stiffness: 220, damping: 24 }),
        new FORMA.Spring(4, { stiffness: 220, damping: 24 })
      ];

      const itemEls = lists.map((arr, ci) =>
        arr.map((txt) => {
          const el = document.createElement('div');
          el.className = 'fw-item';
          el.textContent = txt;
          colEls[ci].appendChild(el);
          return el;
        })
      );

      const idle = FORMA.createIdleController(card, 2400);
      let dragCol = -1;
      let startY = 0;
      let startVal = 0;

      colEls.forEach((col, ci) => {
        col.addEventListener('pointerdown', (e) => {
          dragCol = ci;
          startY = e.clientY;
          startVal = springs[ci].target;
          col.setPointerCapture(e.pointerId);
          idle.markInput();
        });
        col.addEventListener('pointermove', (e) => {
          if (dragCol !== ci) return;
          const dy = (startY - e.clientY) / 31;
          springs[ci].set(startVal + dy);
        });
        const end = () => {
          if (dragCol !== ci) return;
          dragCol = -1;
          springs[ci].set(Math.round(springs[ci].target));
        };
        col.addEventListener('pointerup', end);
        col.addEventListener('pointercancel', end);
        col.addEventListener('click', (e) => {
          if (Math.abs(e.clientY - startY) < 5) {
            idle.markInput();
            const r = col.getBoundingClientRect();
            const dir = e.clientY < r.top + r.height * 0.5 ? -1 : 1;
            springs[ci].set(Math.round(springs[ci].target) + dir);
          }
        });
      });

      const demoTargets = [
        [11, 0, 4],
        [11, 2, 4],
        [11, 3, 4],
        [11, 4, 4],
        [12, 4, 5]
      ];
      let lastDemo = -1;

      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        const st = Number(FORMA.params.wheelStiffness) || 220;
        const depth = Number(FORMA.params.curveDepth) || 22;

        if (idle.idle && dragCol < 0) {
          const idx = Math.floor(t / 1.15) % demoTargets.length;
          if (idx !== lastDemo) {
            lastDemo = idx;
            for (let c = 0; c < 3; c++) springs[c].set(demoTargets[idx][c]);
          }
        }

        for (let c = 0; c < 3; c++) {
          springs[c].stiffness = st;
          const pos = springs[c].step(dt);
          const len = lists[c].length;
          const wrappedPos = ((pos % len) + len) % len;
          for (let i = 0; i < len; i++) {
            let diff = i - wrappedPos;
            if (diff > len * 0.5) diff -= len;
            if (diff < -len * 0.5) diff += len;
            const el = itemEls[c][i];
            if (Math.abs(diff) > 2.8) {
              el.style.opacity = '0';
              continue;
            }
            const y = diff * 31;
            const rx = -diff * depth;
            const sc = 1 - Math.abs(diff) * 0.10;
            const absD = Math.abs(diff);
            const op = absD < 0.35 ? 1 : FORMA.clamp(0.46 - (absD - 0.35) * 0.18, 0.10, 0.46);
            el.style.opacity = op.toFixed(3);
            el.style.fontWeight = absD < 0.45 ? '700' : '500';
            el.style.transform = 'translate3d(0, ' + y.toFixed(2) + 'px, 0) rotateX(' + rx.toFixed(1) + 'deg) scale(' + sc.toFixed(3) + ')';
          }
        }
      });
    `,
  },

  // 301. Country Dial-Code Input
  {
    slug: 'motion-phone-country-input',
    section: 'motion',
    group: 'forms-auth',
    titleZh: '区号国别联动输入框',
    titleEn: 'Country Dial-Code Input',
    summaryZh: '悬浮白玻璃胶囊手机号输入条，切换国别区号（UK +44 / JP +81 / US +1 / CN +86）时区号与号码分组同步滚轮翻转并点亮右侧校验对勾。',
    summaryEn: 'Floating white-glass phone pill bar whose country code and formatted number cross-roll vertically across UK, JP, US, and CN formats.',
    tags: ['微交互', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'cycleSpeed', labelZh: '演示节奏', labelEn: 'Cycle Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1, unit: 'x' },
      { key: 'snapStiffness', labelZh: '切换刚度', labelEn: 'Roll Stiffness', type: 'range', defaultValue: 260, min: 140, max: 440, step: 20 },
      { key: 'accent', labelZh: '聚焦边框色', labelEn: 'Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="pc-wrap" id="pcWrap">
        <div class="pc-ambient"></div>
        <div class="pc-bar" id="pcBar">
          <button class="pc-selector" id="pcSelector" type="button" aria-label="Switch Country">
            <svg class="pc-globe" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="9.5"></circle>
              <path d="M2.8 12h18.4"></path>
              <path d="M12 2.5a14 14 0 0 1 0 19"></path>
              <path d="M12 2.5a14 14 0 0 0 0 19"></path>
            </svg>
            <div class="pc-code-reel" id="pcCodeReel"></div>
            <svg class="pc-chev" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <path d="m6 9 6 6 6-6"></path>
            </svg>
          </button>
          <div class="pc-num-reel" id="pcNumReel"></div>
          <div class="pc-check" id="pcCheck" aria-hidden="true">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
              <path d="M5 13l4 4L19 7"></path>
            </svg>
          </div>
        </div>
      </div>
    `,
    css: `
      .pc-wrap {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 20px;
      }
      .pc-ambient {
        position: absolute;
        width: 420px;
        height: 112px;
        border-radius: 999px;
        background: radial-gradient(ellipse at 32% 50%, color-mix(in srgb, var(--accent) 28%, transparent) 0%, color-mix(in srgb, var(--accent) 10%, transparent) 48%, transparent 74%);
        filter: blur(26px);
        pointer-events: none;
      }
      .pc-bar {
        position: relative;
        width: 420px;
        max-width: calc(100vw - 44px);
        height: 60px;
        padding: 7px 11px 7px 8px;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.97);
        border: 1.5px solid color-mix(in srgb, var(--accent) 46%, rgba(148, 163, 184, 0.24));
        box-shadow:
          0 14px 36px color-mix(in srgb, var(--accent) 10%, rgba(15, 23, 42, 0.07)),
          0 0 0 4px color-mix(in srgb, var(--accent) 9%, transparent),
          inset 0 1px 0 #ffffff;
        display: flex;
        align-items: center;
        gap: 14px;
      }
      [data-theme="dark"] .pc-bar {
        background: rgba(24, 28, 38, 0.94);
        box-shadow: 0 20px 44px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.08);
      }
      .pc-selector {
        height: 44px;
        padding: 0 12px 0 13px;
        border-radius: 999px;
        border: 1.5px solid color-mix(in srgb, var(--accent) 68%, transparent);
        background: color-mix(in srgb, var(--accent) 10%, #ffffff);
        color: #0f172a;
        display: inline-flex;
        align-items: center;
        gap: 8px;
        cursor: pointer;
        flex-shrink: 0;
        box-shadow:
          0 4px 14px color-mix(in srgb, var(--accent) 20%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.92);
      }
      [data-theme="dark"] .pc-selector {
        background: color-mix(in srgb, var(--accent) 16%, rgba(28, 34, 46, 0.95));
        color: #f8fafc;
      }
      .pc-globe { color: color-mix(in srgb, var(--accent) 92%, #0284c7); flex-shrink: 0; }
      .pc-chev { color: rgba(100, 116, 139, 0.8); flex-shrink: 0; }
      .pc-code-reel {
        position: relative;
        width: 58px;
        height: 28px;
        overflow: hidden;
      }
      .pc-code-item {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 13px;
        font-weight: 700;
        letter-spacing: 0.01em;
        white-space: nowrap;
        will-change: transform, opacity;
      }
      .pc-code-item span {
        color: color-mix(in srgb, var(--accent) 88%, #0284c7);
        margin-left: 4px;
        font-variant-numeric: tabular-nums;
      }
      .pc-num-reel {
        position: relative;
        flex: 1;
        height: 30px;
        overflow: hidden;
        cursor: pointer;
      }
      .pc-num-item {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        font-size: 16.5px;
        font-weight: 600;
        letter-spacing: 0.02em;
        font-variant-numeric: tabular-nums;
        color: #0f172a;
        white-space: nowrap;
        will-change: transform, opacity;
      }
      [data-theme="dark"] .pc-num-item { color: #f8fafc; }
      .pc-caret {
        display: inline-block;
        width: 1.5px;
        height: 18px;
        margin-left: 3px;
        background: color-mix(in srgb, var(--accent) 65%, #64748b);
        animation: pcBlink 1100ms ease-in-out infinite;
      }
      @keyframes pcBlink {
        0%, 60% { opacity: 0.92; }
        70%, 100% { opacity: 0.18; }
      }
      .pc-check {
        width: 28px;
        height: 28px;
        border-radius: 50%;
        background: color-mix(in srgb, var(--accent) 84%, #0284c7);
        border: 1px solid color-mix(in srgb, var(--accent) 92%, #ffffff);
        color: #ffffff;
        box-shadow: 0 3px 12px color-mix(in srgb, var(--accent) 34%, transparent);
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        will-change: transform;
      }
    `,
    js: `
      const wrap = document.getElementById('pcWrap');
      const selector = document.getElementById('pcSelector');
      const codeReel = document.getElementById('pcCodeReel');
      const numReel = document.getElementById('pcNumReel');
      const checkEl = document.getElementById('pcCheck');

      const regions = [
        { code: 'US', dial: '+1', num: '(415) 890-2410' },
        { code: 'UK', dial: '+44', num: '7911 123456' },
        { code: 'JP', dial: '+81', num: '90-4120-8835' },
        { code: 'CN', dial: '+86', num: '138 0013 8000' }
      ];

      const codeEls = regions.map((r) => {
        const el = document.createElement('div');
        el.className = 'pc-code-item';
        el.innerHTML = r.code + '<span>' + r.dial + '</span>';
        codeReel.appendChild(el);
        return el;
      });
      const numEls = regions.map((r) => {
        const el = document.createElement('div');
        el.className = 'pc-num-item';
        el.innerHTML = r.num + '<i class="pc-caret"></i>';
        numReel.appendChild(el);
        return el;
      });

      const idle = FORMA.createIdleController(wrap, 2600);
      const roll = new FORMA.Spring(0, { stiffness: 260, damping: 24 });
      const checkPop = new FORMA.Spring(1, { stiffness: 420, damping: 18 });
      let currentIdx = 0;
      let lastCycle = -1;

      function pick(i) {
        currentIdx = i;
        roll.stiffness = Number(FORMA.params.snapStiffness) || 260;
        roll.set(i);
        checkPop.snap(0.8);
        checkPop.set(1);
        checkPop.impulse(3.2);
      }

      const advance = () => {
        idle.markInput();
        pick((currentIdx + 1) % regions.length);
      };
      selector.addEventListener('click', advance);
      numReel.addEventListener('click', advance);

      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        const spd = Number(FORMA.params.cycleSpeed) || 1.0;

        if (idle.idle) {
          // Hold ~2.0s then smoothly roll to next country
          const cyc = Math.floor((t * spd) / 2.0) % regions.length;
          if (cyc !== lastCycle) {
            lastCycle = cyc;
            pick(cyc);
          }
        }

        const pos = roll.step(dt);
        const cp = checkPop.step(dt);
        checkEl.style.transform = 'scale(' + cp.toFixed(3) + ')';

        for (let i = 0; i < regions.length; i++) {
          const diff = i - pos;
          const absD = Math.abs(diff);
          const op = FORMA.clamp(1 - absD * 1.15, 0, 1);
          const yCode = diff * 26;
          const yNum = diff * 28;
          codeEls[i].style.opacity = op.toFixed(3);
          codeEls[i].style.transform = 'translate3d(0, ' + yCode.toFixed(2) + 'px, 0)';
          numEls[i].style.opacity = op.toFixed(3);
          numEls[i].style.transform = 'translate3d(0, ' + yNum.toFixed(2) + 'px, 0)';
        }
      });
    `,
  },

  // 302. Optical Puzzle Slider Captcha
  {
    slug: 'motion-slider-captcha-bar',
    section: 'motion',
    group: 'forms-auth',
    titleZh: '光学拼图滑动校验条',
    titleEn: 'Optical Puzzle Slider Captcha',
    summaryZh: '暗黑曜石精密网格光学拼图校验条，拖拽滑块引导冰蓝六边形晶体精准嵌入虚线槽位，对准瞬间触发冰蓝辉光与对勾锁定。',
    summaryEn: 'Dark obsidian precision-grid puzzle captcha gliding a luminous ice-blue glass hexagon into its dashed cutout with checkmark lock.',
    tags: ['微交互', '暗黑质感', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'targetPos', labelZh: '目标位置', labelEn: 'Target Slot', type: 'range', defaultValue: 0.72, min: 0.42, max: 0.85, step: 0.03 },
      { key: 'snapTolerance', labelZh: '吸附容差', labelEn: 'Snap Radius', type: 'range', defaultValue: 0.06, min: 0.03, max: 0.12, step: 0.01 },
      { key: 'accent', labelZh: '冰蓝高亮', labelEn: 'Optical Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="sc-card" id="scCard">
        <div class="sc-ambient" id="scAmbient"></div>
        <div class="sc-scene" id="scScene">
          <div class="sc-grid"></div>
          <div class="sc-guide"></div>
          <div class="sc-target" id="scTarget">
            <svg viewBox="0 0 56 56" width="56" height="56" fill="none">
              <polygon points="28,4 49,16 49,40 28,52 7,40 7,16" stroke="rgba(148,184,224,0.34)" stroke-width="1.5" stroke-dasharray="3.5 3.5" fill="rgba(4,8,16,0.45)" />
            </svg>
          </div>
          <div class="sc-piece" id="scPiece">
            <svg viewBox="0 0 56 56" width="56" height="56" fill="none">
              <defs>
                <radialGradient id="scHexGrad" cx="40%" cy="30%" r="72%">
                  <stop offset="0%" stop-color="rgba(125,211,252,0.52)" />
                  <stop offset="65%" stop-color="rgba(37,99,235,0.38)" />
                  <stop offset="100%" stop-color="rgba(15,38,76,0.68)" />
                </radialGradient>
              </defs>
              <polygon class="sc-hex-poly" points="28,4 49,16 49,40 28,52 7,40 7,16" fill="url(#scHexGrad)" stroke="var(--accent)" stroke-width="1.8" />
              <circle class="sc-hex-dot" id="scHexDot" cx="28" cy="28" r="3" fill="#e0f2fe" />
              <path class="sc-hex-chk" id="scHexChk" d="M20 28.5 L25.5 34 L36.5 22.5" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </div>
        </div>
        <div class="sc-rail" id="scRail">
          <div class="sc-fill" id="scFill"></div>
          <div class="sc-chevrons" id="scChevrons">› › ›</div>
          <div class="sc-knob" id="scKnob">
            <span class="sc-grip" id="scGrip"><i></i><i></i><i></i></span>
            <svg class="sc-knob-chk" id="scKnobChk" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>
      </div>
    `,
    css: `
      .sc-card {
        position: relative;
        width: 396px;
        max-width: calc(100vw - 44px);
        padding: 14px;
        border-radius: 22px;
        background: linear-gradient(180deg, rgba(20, 26, 36, 0.94), rgba(11, 14, 20, 0.98));
        border: 1px solid rgba(148, 184, 224, 0.14);
        box-shadow:
          0 24px 56px rgba(0, 0, 0, 0.65),
          inset 0 1px 0 rgba(255, 255, 255, 0.08);
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      .sc-ambient {
        position: absolute;
        inset: -22px;
        border-radius: 40px;
        background: radial-gradient(circle at 68% 42%, color-mix(in srgb, var(--accent) 38%, transparent) 0%, rgba(37, 99, 235, 0.16) 40%, transparent 66%);
        filter: blur(26px);
        pointer-events: none;
        opacity: 0.2;
        will-change: opacity;
      }
      .sc-scene {
        position: relative;
        height: 128px;
        border-radius: 15px;
        background: linear-gradient(180deg, rgba(12, 16, 24, 0.96), rgba(8, 11, 17, 0.98));
        border: 1px solid rgba(148, 184, 224, 0.11);
        overflow: hidden;
      }
      .sc-grid {
        position: absolute;
        inset: 0;
        background-image:
          linear-gradient(to right, rgba(148, 184, 224, 0.055) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(148, 184, 224, 0.055) 1px, transparent 1px);
        background-size: 16px 16px;
        pointer-events: none;
      }
      .sc-guide {
        position: absolute;
        left: 0;
        right: 0;
        top: 50%;
        height: 1px;
        background: linear-gradient(90deg, transparent, rgba(56, 189, 248, 0.16) 20%, rgba(56, 189, 248, 0.22) 80%, transparent);
        pointer-events: none;
      }
      .sc-target, .sc-piece {
        position: absolute;
        top: 50%;
        width: 56px;
        height: 56px;
        margin-top: -28px;
        pointer-events: none;
      }
      .sc-piece {
        left: 0;
        filter: drop-shadow(0 0 14px color-mix(in srgb, var(--accent) 52%, transparent));
        will-change: transform, filter;
      }
      .sc-piece.ok {
        filter: drop-shadow(0 0 22px color-mix(in srgb, var(--accent) 85%, transparent));
      }
      .sc-hex-chk { opacity: 0; transition: opacity 220ms ease; }
      .sc-hex-dot { transition: opacity 200ms ease; }
      .sc-piece.ok .sc-hex-chk { opacity: 1; }
      .sc-piece.ok .sc-hex-dot { opacity: 0; }
      .sc-rail {
        position: relative;
        height: 40px;
        border-radius: 999px;
        background: rgba(8, 11, 17, 0.94);
        border: 1px solid rgba(148, 184, 224, 0.12);
        box-shadow: inset 0 2px 6px rgba(0, 0, 0, 0.55);
        overflow: hidden;
        cursor: ew-resize;
        touch-action: none;
      }
      .sc-fill {
        position: absolute;
        left: 0;
        top: 0;
        bottom: 0;
        width: 54px;
        border-radius: 999px;
        background: linear-gradient(90deg, rgba(30, 64, 175, 0.42), color-mix(in srgb, var(--accent) 78%, #2563eb));
        box-shadow: 0 0 18px color-mix(in srgb, var(--accent) 32%, transparent);
      }
      .sc-chevrons {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 13px;
        letter-spacing: 0.25em;
        color: rgba(148, 163, 184, 0.36);
        pointer-events: none;
        transition: opacity 200ms ease;
      }
      .sc-knob {
        position: absolute;
        top: 4px;
        left: 4px;
        width: 56px;
        height: 30px;
        border-radius: 999px;
        background: linear-gradient(180deg, rgba(46, 56, 74, 0.96), rgba(26, 33, 46, 0.98));
        border: 1px solid rgba(255, 255, 255, 0.16);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.18);
        display: flex;
        align-items: center;
        justify-content: center;
        color: #ffffff;
        transition: background 240ms ease, border-color 240ms ease, box-shadow 240ms ease;
        will-change: transform;
      }
      .sc-knob.ok {
        background: linear-gradient(180deg, #38bdf8, #2563eb);
        border-color: rgba(186, 230, 253, 0.72);
        box-shadow:
          0 0 18px color-mix(in srgb, var(--accent) 72%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.35);
      }
      .sc-grip {
        display: flex;
        gap: 3px;
        align-items: center;
      }
      .sc-grip i {
        width: 1.5px;
        height: 11px;
        border-radius: 2px;
        background: rgba(203, 213, 225, 0.65);
      }
      .sc-knob-chk { display: none; }
      .sc-knob.ok .sc-grip { display: none; }
      .sc-knob.ok .sc-knob-chk { display: block; }
    `,
    js: `
      const card = document.getElementById('scCard');
      const ambientEl = document.getElementById('scAmbient');
      const scene = document.getElementById('scScene');
      const targetEl = document.getElementById('scTarget');
      const pieceEl = document.getElementById('scPiece');
      const rail = document.getElementById('scRail');
      const fillEl = document.getElementById('scFill');
      const chevronsEl = document.getElementById('scChevrons');
      const knobEl = document.getElementById('scKnob');

      const idle = FORMA.createIdleController(card, 2800);
      const posSpring = new FORMA.Spring(0.01, { stiffness: 220, damping: 24 });
      let dragging = false;
      let verified = false;

      function getTarget() {
        return Number(FORMA.params.targetPos) || 0.72;
      }

      rail.addEventListener('pointerdown', (e) => {
        dragging = true;
        verified = false;
        rail.setPointerCapture(e.pointerId);
        idle.markInput();
        const r = rail.getBoundingClientRect();
        posSpring.set(FORMA.clamp((e.clientX - r.left - 28) / Math.max(1, r.width - 64), 0, 1));
      });
      rail.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const r = rail.getBoundingClientRect();
        posSpring.set(FORMA.clamp((e.clientX - r.left - 28) / Math.max(1, r.width - 64), 0, 1));
      });
      const finish = () => {
        if (!dragging) return;
        dragging = false;
        const tol = Number(FORMA.params.snapTolerance) || 0.06;
        const tgt = getTarget();
        if (Math.abs(posSpring.target - tgt) <= tol) {
          posSpring.set(tgt);
          verified = true;
        } else {
          posSpring.set(0.01);
          verified = false;
        }
      };
      rail.addEventListener('pointerup', finish);
      rail.addEventListener('pointercancel', finish);

      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        const tgt = getTarget();

        if (idle.idle && !dragging) {
          // 4.6s loop: 0..0.55s rest at start, 0.55..2.5s glide smoothly to target, 2.5..4.15s hold verified, 4.15..4.6s reset
          const cyc = t % 4.6;
          if (cyc < 0.55) {
            posSpring.set(0.01);
            verified = false;
          } else if (cyc < 2.5) {
            const u = FORMA.smoothstep(0.55, 2.42, cyc);
            posSpring.set(0.01 + u * (tgt - 0.01));
            verified = u > 0.96;
          } else if (cyc < 4.15) {
            posSpring.set(tgt);
            verified = true;
          } else {
            posSpring.set(0.01);
            verified = false;
          }
        }

        const p = FORMA.clamp(posSpring.step(dt), 0, 1);
        const sceneW = scene.clientWidth || 366;
        const railW = rail.clientWidth || 366;
        const maxPieceX = Math.max(1, sceneW - 76);
        const maxKnobX = Math.max(1, railW - 64);

        targetEl.style.left = (10 + tgt * maxPieceX).toFixed(2) + 'px';
        pieceEl.style.transform = 'translate3d(' + (10 + p * maxPieceX).toFixed(2) + 'px, 0, 0)';
        knobEl.style.transform = 'translate3d(' + (p * maxKnobX).toFixed(2) + 'px, 0, 0)';
        fillEl.style.width = (26 + p * maxKnobX).toFixed(2) + 'px';
        fillEl.style.opacity = FORMA.clamp((p - 0.015) * 14, 0, 1).toFixed(3);

        pieceEl.classList.toggle('ok', verified);
        knobEl.classList.toggle('ok', verified);
        chevronsEl.style.opacity = verified || p > 0.35 ? '0' : '1';
        ambientEl.style.opacity = verified ? '1' : (0.16 + p * 0.38).toFixed(3);
      });
    `,
  },

  // 303. Magic Link Send Pill
  {
    slug: 'motion-email-magic-link',
    section: 'motion',
    group: 'forms-auth',
    titleZh: '魔法登录邮件发送钮',
    titleEn: 'Magic Link Send Pill',
    summaryZh: '悬浮白玻璃邮箱魔法登录条，点击发送后蓝色纸飞机沿斜向轨迹破框起飞，蓝光平滑铺展并将整条胶囊蜕变为“Magic link sent”确认态。',
    summaryEn: 'Floating white-glass magic link pill launching a crisp paper plane diagonally out of the bar while morphing into Magic link sent.',
    tags: ['微交互', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'flightSpeed', labelZh: '起飞速度', labelEn: 'Flight Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1, unit: 'x' },
      { key: 'emailText', labelZh: '邮箱地址', labelEn: 'Email Address', type: 'text', defaultValue: 'alex@studio.dev' },
      { key: 'accent', labelZh: '发送按钮色', labelEn: 'Send Accent', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
      <div class="ml-wrap" id="mlWrap">
        <div class="ml-ambient" id="mlAmbient"></div>
        <div class="ml-bar" id="mlBar">
          <div class="ml-sweep" id="mlSweep"></div>
          <div class="ml-left" id="mlLeft">
            <svg class="ml-env" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="5" width="18" height="14" rx="2.5"></rect>
              <path d="m4 7 8 6 8-6"></path>
            </svg>
            <div class="ml-email" id="mlEmail">alex@studio.dev</div>
          </div>
          <div class="ml-sent-label" id="mlSentLabel">
            <span class="ml-chk-circle">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                <path d="M5 13l4 4L19 7"></path>
              </svg>
            </span>
            <span>Magic link sent</span>
          </div>
          <button class="ml-btn" id="mlBtn" type="button">
            <span>Send</span>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
              <path d="M22 2 11 13l-2.5 7L6 13.5 2 11 22 2Z" />
            </svg>
          </button>
          <div class="ml-flyer" id="mlFlyer" aria-hidden="true">
            <svg width="42" height="36" viewBox="0 0 42 36" fill="none">
              <path d="M2 31 L14 23" stroke="color-mix(in srgb, var(--accent) 45%, #7dd3fc)" stroke-width="1.5" stroke-linecap="round" />
              <path d="M8 33 L18 26.5" stroke="color-mix(in srgb, var(--accent) 30%, #bae6fd)" stroke-width="1.2" stroke-linecap="round" />
              <path d="M38 4 L15 16.5 L21.5 20 L25 27.5 L38 4Z" fill="color-mix(in srgb, var(--accent) 85%, #38bdf8)" />
              <path d="M38 4 L21.5 20" stroke="#ffffff" stroke-width="1.3" stroke-linecap="round" opacity="0.85" />
            </svg>
          </div>
        </div>
      </div>
    `,
    css: `
      .ml-wrap {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 40px 36px;
      }
      .ml-ambient {
        position: absolute;
        width: 400px;
        height: 112px;
        border-radius: 999px;
        background: radial-gradient(ellipse at center, color-mix(in srgb, var(--accent) 26%, #38bdf8) 0%, transparent 72%);
        filter: blur(28px);
        pointer-events: none;
        opacity: 0;
        will-change: opacity;
      }
      .ml-bar {
        position: relative;
        width: 410px;
        max-width: calc(100vw - 44px);
        height: 58px;
        padding: 7px 7px 7px 19px;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.97);
        border: 1px solid rgba(15, 23, 42, 0.08);
        box-shadow:
          0 12px 32px rgba(15, 23, 42, 0.06),
          0 1px 3px rgba(15, 23, 42, 0.04),
          inset 0 1px 0 #ffffff;
        display: flex;
        align-items: center;
        justify-content: space-between;
        transition: border-color 320ms ease, box-shadow 320ms ease, background 320ms ease;
        cursor: pointer;
      }
      [data-theme="dark"] .ml-bar {
        background: rgba(24, 28, 38, 0.94);
        border-color: rgba(255, 255, 255, 0.12);
        box-shadow: 0 20px 44px rgba(0, 0, 0, 0.5);
      }
      .ml-bar.sent {
        background: color-mix(in srgb, #38bdf8 8%, #ffffff);
        border-color: color-mix(in srgb, #38bdf8 62%, var(--accent));
        box-shadow:
          0 0 0 4px color-mix(in srgb, #38bdf8 12%, transparent),
          0 14px 36px color-mix(in srgb, #38bdf8 18%, rgba(15, 23, 42, 0.05)),
          inset 0 1px 0 rgba(255, 255, 255, 0.92);
      }
      [data-theme="dark"] .ml-bar.sent {
        background: color-mix(in srgb, var(--accent) 18%, rgba(24, 28, 38, 0.96));
      }
      .ml-sweep {
        position: absolute;
        inset: 0;
        border-radius: 999px;
        background: radial-gradient(circle at 85% 50%, color-mix(in srgb, #38bdf8 22%, transparent), transparent 70%);
        pointer-events: none;
        opacity: 0;
        will-change: opacity;
      }
      .ml-left {
        position: relative;
        z-index: 2;
        display: flex;
        align-items: center;
        gap: 11px;
        min-width: 0;
        will-change: opacity, transform;
      }
      .ml-env { color: rgba(148, 163, 184, 0.9); flex-shrink: 0; }
      .ml-email {
        font-size: 14.5px;
        font-weight: 500;
        color: #1e293b;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      [data-theme="dark"] .ml-email { color: #f1f5f9; }
      .ml-sent-label {
        position: absolute;
        inset: 0;
        z-index: 3;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 9px;
        font-size: 14.5px;
        font-weight: 600;
        color: #0f172a;
        pointer-events: none;
        opacity: 0;
        will-change: opacity, transform;
      }
      [data-theme="dark"] .ml-sent-label { color: #f8fafc; }
      .ml-chk-circle {
        width: 21px;
        height: 21px;
        border-radius: 50%;
        background: linear-gradient(180deg, #3b82f6, var(--accent));
        color: #ffffff;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 3px 10px color-mix(in srgb, var(--accent) 36%, transparent);
      }
      .ml-btn {
        position: relative;
        z-index: 2;
        height: 42px;
        padding: 0 18px;
        border-radius: 999px;
        border: 0;
        background: linear-gradient(180deg, #3b82f6, var(--accent));
        color: #ffffff;
        font-size: 13.5px;
        font-weight: 700;
        display: inline-flex;
        align-items: center;
        gap: 7px;
        cursor: pointer;
        box-shadow: 0 6px 18px color-mix(in srgb, var(--accent) 34%, transparent);
        will-change: opacity, transform;
      }
      .ml-flyer {
        position: absolute;
        right: 12px;
        top: 6px;
        z-index: 6;
        pointer-events: none;
        opacity: 0;
        filter: drop-shadow(0 4px 12px color-mix(in srgb, var(--accent) 38%, transparent));
        will-change: transform, opacity;
      }
    `,
    js: `
      const wrap = document.getElementById('mlWrap');
      const ambientEl = document.getElementById('mlAmbient');
      const bar = document.getElementById('mlBar');
      const sweep = document.getElementById('mlSweep');
      const leftEl = document.getElementById('mlLeft');
      const emailEl = document.getElementById('mlEmail');
      const sentLabel = document.getElementById('mlSentLabel');
      const btn = document.getElementById('mlBtn');
      const flyer = document.getElementById('mlFlyer');

      const idle = FORMA.createIdleController(wrap, 2800);
      let phase = 0;
      let launching = false;

      function triggerSend() {
        launching = true;
        if (phase >= 0.65) phase = 0.25;
        else phase = Math.max(phase, 0.25);
      }

      bar.addEventListener('click', () => {
        idle.markInput();
        triggerSend();
      });

      FORMA.onUpdate(() => {
        emailEl.textContent = String(FORMA.params.emailText || 'alex@studio.dev');
      });

      FORMA.createLoop(({ dt }) => {
        const spd = Number(FORMA.params.flightSpeed) || 1.0;
        if (idle.idle && !launching) launching = true;

        if (launching) {
          phase += dt * spd * 0.25;
          if (phase > 1.38) {
            if (idle.idle) phase = 0;
            else { launching = false; phase = 1.0; }
          }
        }

        if (phase < 0.24) {
          // Idle email + crisp Send pill (~0.95s so t=0.45s captures clean input state)
          bar.classList.remove('sent');
          leftEl.style.opacity = '1';
          leftEl.style.transform = 'translate3d(0, 0, 0)';
          btn.style.opacity = '1';
          btn.style.transform = 'scale(1)';
          sweep.style.opacity = '0';
          sentLabel.style.opacity = '0';
          flyer.style.opacity = '0';
          ambientEl.style.opacity = '0';
        } else if (phase < 0.72) {
          // Paper plane launching diagonally up-right + pill morphs into ice-blue sent glass
          const u = FORMA.smoothstep(0.24, 0.72, phase);
          bar.classList.add('sent');
          leftEl.style.opacity = FORMA.clamp(1 - u * 3.2, 0, 1).toFixed(3);
          leftEl.style.transform = 'translate3d(' + (-u * 12).toFixed(1) + 'px, 0, 0)';
          btn.style.opacity = FORMA.clamp(1 - u * 4.2, 0, 1).toFixed(3);
          btn.style.transform = 'scale(' + (1 - Math.min(u * 0.25, 0.25)).toFixed(3) + ')';

          sweep.style.opacity = (Math.sin(u * Math.PI) * 0.85).toFixed(3);

          const lblOp = FORMA.smoothstep(0.18, 0.56, u);
          sentLabel.style.opacity = lblOp.toFixed(3);
          sentLabel.style.transform = 'translate3d(0, ' + ((1 - lblOp) * 6).toFixed(2) + 'px, 0)';

          const fx = 6 + u * 64;
          const fy = -8 - u * 48 - Math.sin(u * Math.PI) * 10;
          const fOp = u < 0.12 ? u / 0.12 : FORMA.clamp(1 - Math.max(0, u - 0.58) / 0.42, 0, 1);
          flyer.style.opacity = fOp.toFixed(3);
          flyer.style.transform = 'translate3d(' + fx.toFixed(1) + 'px, ' + fy.toFixed(1) + 'px, 0) rotate(' + (-4 - u * 8).toFixed(1) + 'deg) scale(' + (0.96 - u * 0.14).toFixed(2) + ')';
          ambientEl.style.opacity = (0.28 + u * 0.42).toFixed(3);
        } else {
          // Confirmed Magic link sent state
          bar.classList.add('sent');
          leftEl.style.opacity = '0';
          btn.style.opacity = '0';
          sweep.style.opacity = '0';
          sentLabel.style.opacity = '1';
          sentLabel.style.transform = 'translate3d(0, 0, 0)';
          flyer.style.opacity = '0';
          ambientEl.style.opacity = '0.62';
        }
      });
    `,
  },

  // 304. Role Permission Toggle Matrix
  {
    slug: 'motion-permission-matrix',
    section: 'motion',
    group: 'forms-auth',
    titleZh: '角色权限矩阵开关卡',
    titleEn: 'Role Permission Toggle Matrix',
    summaryZh: '暗黑曜石角色权限开关矩阵，顶部滑动冰蓝玻璃胶囊切换 Viewer / Editor / Admin，级联驱动 Read / Write / Deploy 发光开关联动。',
    summaryEn: 'Dark obsidian role permission matrix gliding an ice-blue glass thumb across Viewer, Editor, and Admin to cascade Read, Write, and Deploy switches.',
    tags: ['微交互', '暗黑质感', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'switchStiffness', labelZh: '开关刚度', labelEn: 'Switch Stiffness', type: 'range', defaultValue: 340, min: 180, max: 520, step: 20 },
      { key: 'cycleSpeed', labelZh: '轮换节奏', labelEn: 'Cycle Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1, unit: 'x' },
      { key: 'accent', labelZh: '开启态蓝', labelEn: 'Active Color', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="px-card" id="pxCard">
        <div class="px-roles" id="pxRoles">
          <div class="px-thumb" id="pxThumb"></div>
          <button class="px-role active" data-r="0" type="button">Viewer</button>
          <button class="px-role" data-r="1" type="button">Editor</button>
          <button class="px-role" data-r="2" type="button">Admin</button>
        </div>
        <div class="px-list">
          <div class="px-row active" data-p="0">
            <div class="px-meta">
              <span class="px-ico">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z" />
                  <circle cx="12" cy="12" r="2.8" />
                </svg>
              </span>
              <span class="px-name">Read</span>
            </div>
            <button class="px-sw on" type="button" aria-label="Toggle Read"><i></i></button>
          </div>
          <div class="px-row" data-p="1">
            <div class="px-meta">
              <span class="px-ico">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12 20h9" />
                  <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5Z" />
                </svg>
              </span>
              <span class="px-name">Write</span>
            </div>
            <button class="px-sw" type="button" aria-label="Toggle Write"><i></i></button>
          </div>
          <div class="px-row" data-p="2">
            <div class="px-meta">
              <span class="px-ico">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12 19V5" />
                  <path d="m6 11 6-6 6 6" />
                </svg>
              </span>
              <span class="px-name">Deploy</span>
            </div>
            <button class="px-sw" type="button" aria-label="Toggle Deploy"><i></i></button>
          </div>
        </div>
      </div>
    `,
    css: `
      .px-card {
        position: relative;
        width: 368px;
        max-width: calc(100vw - 44px);
        padding: 16px 18px 18px;
        border-radius: 24px;
        background: linear-gradient(180deg, rgba(22, 27, 38, 0.94), rgba(12, 15, 22, 0.98));
        border: 1px solid rgba(148, 184, 224, 0.16);
        box-shadow:
          0 24px 56px rgba(0, 0, 0, 0.62),
          0 0 42px color-mix(in srgb, var(--accent) 16%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.10);
        display: flex;
        flex-direction: column;
        gap: 16px;
      }
      .px-roles {
        position: relative;
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        padding: 4px;
        border-radius: 999px;
        background: rgba(8, 11, 17, 0.85);
        border: 1px solid rgba(148, 184, 224, 0.11);
      }
      .px-thumb {
        position: absolute;
        top: 4px;
        left: 4px;
        height: calc(100% - 8px);
        border-radius: 999px;
        background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 32%, rgba(30, 58, 138, 0.65)), color-mix(in srgb, var(--accent) 18%, rgba(15, 23, 42, 0.9)));
        border: 1px solid color-mix(in srgb, var(--accent) 52%, transparent);
        box-shadow: 0 0 18px color-mix(in srgb, var(--accent) 28%, transparent);
        pointer-events: none;
        will-change: transform;
      }
      .px-role {
        position: relative;
        z-index: 2;
        border: 0;
        background: transparent;
        padding: 8px 0;
        font-size: 12.5px;
        font-weight: 600;
        color: rgba(148, 163, 184, 0.72);
        cursor: pointer;
        transition: color 200ms ease;
      }
      .px-role.active { color: #f0f9ff; }
      .px-list {
        display: flex;
        flex-direction: column;
        gap: 12px;
        padding: 0 4px;
      }
      .px-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .px-meta {
        display: flex;
        align-items: center;
        gap: 11px;
      }
      .px-ico {
        width: 28px;
        height: 28px;
        border-radius: 50%;
        background: rgba(148, 163, 184, 0.08);
        border: 1px solid rgba(148, 163, 184, 0.12);
        color: rgba(148, 163, 184, 0.55);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        transition: all 240ms ease;
      }
      .px-row.active .px-ico {
        background: color-mix(in srgb, var(--accent) 18%, rgba(15, 23, 42, 0.8));
        border-color: color-mix(in srgb, var(--accent) 42%, transparent);
        color: #bae6fd;
        box-shadow: 0 0 12px color-mix(in srgb, var(--accent) 26%, transparent);
      }
      .px-name {
        font-size: 14px;
        font-weight: 600;
        color: rgba(148, 163, 184, 0.58);
        transition: color 220ms ease;
      }
      .px-row.active .px-name { color: #f8fafc; }
      .px-sw {
        position: relative;
        width: 48px;
        height: 26px;
        border-radius: 999px;
        border: 1px solid rgba(148, 163, 184, 0.16);
        background: rgba(15, 20, 30, 0.9);
        cursor: pointer;
        padding: 0;
        transition: background 240ms ease, border-color 240ms ease, box-shadow 240ms ease;
      }
      .px-sw.on {
        background: linear-gradient(90deg, #2563eb, var(--accent));
        border-color: color-mix(in srgb, var(--accent) 70%, #ffffff);
        box-shadow: 0 0 16px color-mix(in srgb, var(--accent) 52%, transparent);
      }
      .px-sw i {
        position: absolute;
        top: 2px;
        left: 2px;
        width: 20px;
        height: 20px;
        border-radius: 50%;
        background: #ffffff;
        box-shadow: 0 2px 6px rgba(0, 0, 0, 0.35);
        will-change: transform;
      }
    `,
    js: `
      const card = document.getElementById('pxCard');
      const rolesWrap = document.getElementById('pxRoles');
      const thumbEl = document.getElementById('pxThumb');
      const roleBtns = Array.from(card.querySelectorAll('.px-role'));
      const rows = Array.from(card.querySelectorAll('.px-row'));
      const swBtns = Array.from(card.querySelectorAll('.px-sw'));
      const knobs = swBtns.map((b) => b.querySelector('i'));

      const presets = [
        [true, false, false],
        [true, true, false],
        [true, true, true]
      ];
      const states = [true, false, false];
      const roleSpring = new FORMA.Spring(0, { stiffness: 300, damping: 24 });
      const springs = states.map((s) => new FORMA.Spring(s ? 1 : 0, { stiffness: 340, damping: 24 }));
      const idle = FORMA.createIdleController(card, 2600);

      function syncSw(i) {
        springs[i].stiffness = Number(FORMA.params.switchStiffness) || 340;
        springs[i].set(states[i] ? 1 : 0);
        swBtns[i].classList.toggle('on', states[i]);
        rows[i].classList.toggle('active', states[i]);
      }

      function applyRole(rIdx) {
        roleSpring.stiffness = Number(FORMA.params.switchStiffness) || 340;
        roleSpring.set(rIdx);
        roleBtns.forEach((b, i) => b.classList.toggle('active', i === rIdx));
        presets[rIdx].forEach((val, i) => {
          states[i] = val;
          syncSw(i);
        });
      }

      roleBtns.forEach((b, i) => b.addEventListener('click', () => { idle.markInput(); applyRole(i); }));
      swBtns.forEach((b, i) => b.addEventListener('click', (e) => {
        e.stopPropagation();
        idle.markInput();
        states[i] = !states[i];
        syncSw(i);
      }));
      rows.forEach((r, i) => r.addEventListener('click', () => {
        idle.markInput();
        states[i] = !states[i];
        syncSw(i);
      }));

      applyRole(0);
      roleSpring.snap(0);
      springs.forEach((s, i) => s.snap(presets[0][i] ? 1 : 0));

      let lastCycle = 0;
      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        const spd = Number(FORMA.params.cycleSpeed) || 1.0;

        if (idle.idle) {
          // 4.6s cycle: 0..0.82s Viewer, 0.82..1.95s Editor, 1.95..3.65s Admin, 3.65..4.6s Viewer
          const mod = (t * spd) % 4.6;
          const cyc = mod < 0.82 ? 0 : mod < 1.95 ? 1 : mod < 3.65 ? 2 : 0;
          if (cyc !== lastCycle) {
            lastCycle = cyc;
            applyRole(cyc);
          }
        }

        const rv = roleSpring.step(dt);
        const tw = ((rolesWrap.clientWidth || 332) - 8) / 3;
        thumbEl.style.width = tw.toFixed(2) + 'px';
        thumbEl.style.transform = 'translate3d(' + (rv * tw).toFixed(2) + 'px, 0, 0)';

        for (let i = 0; i < 3; i++) {
          const v = FORMA.clamp(springs[i].step(dt), 0, 1);
          knobs[i].style.transform = 'translate3d(' + (v * 22).toFixed(2) + 'px, 0, 0)';
        }
      });
    `,
  },

  // 305. Velocity Ink Signature Pad
  {
    slug: 'motion-signature-pad-box',
    section: 'motion',
    group: 'forms-auth',
    titleZh: '压感电子签名书写板',
    titleEn: 'Velocity Ink Signature Pad',
    summaryZh: '极简白瓷压感电子签名画板，运笔速度实时调制笔锋粗细，落笔前沿闪烁冰蓝笔尖光点，签署完毕右下角浮现 Signed ✓ 胶囊。',
    summaryEn: 'Minimalist white-ceramic velocity ink signature pad with a glowing sky-blue stylus nib and Signed ✓ completion badge.',
    tags: ['微交互', '卡片', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'inkWidth', labelZh: '基础笔宽', labelEn: 'Base Ink Width', type: 'range', defaultValue: 3.1, min: 1.8, max: 5.5, step: 0.2, unit: 'px' },
      { key: 'demoSpeed', labelZh: '书写速度', labelEn: 'Demo Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1, unit: 'x' },
      { key: 'accent', labelZh: '笔尖光点色', labelEn: 'Nib Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="sp-card" id="spCard">
        <canvas class="sp-canvas" id="spCanvas" width="420" height="196"></canvas>
        <div class="sp-baseline"></div>
        <span class="sp-x">×</span>
        <button class="sp-signed" id="spSigned" type="button" title="Click to clear & replay">Signed ✓</button>
      </div>
    `,
    css: `
      .sp-card {
        position: relative;
        width: 420px;
        max-width: calc(100vw - 44px);
        height: 196px;
        border-radius: 22px;
        background: #ffffff;
        border: 1px solid rgba(15, 23, 42, 0.08);
        box-shadow:
          0 16px 42px rgba(15, 23, 42, 0.06),
          0 2px 6px rgba(15, 23, 42, 0.03),
          inset 0 1px 0 #ffffff;
        overflow: hidden;
        cursor: crosshair;
        touch-action: none;
      }
      [data-theme="dark"] .sp-card {
        background: rgba(24, 28, 38, 0.94);
        border-color: rgba(255, 255, 255, 0.11);
        box-shadow: 0 22px 48px rgba(0, 0, 0, 0.52);
      }
      .sp-canvas {
        width: 100%;
        height: 100%;
        display: block;
      }
      .sp-baseline {
        position: absolute;
        left: 28px;
        right: 28px;
        bottom: 44px;
        height: 1px;
        background: rgba(148, 163, 184, 0.25);
        pointer-events: none;
      }
      .sp-x {
        position: absolute;
        left: 28px;
        bottom: 45px;
        font-size: 13px;
        font-weight: 500;
        color: rgba(148, 163, 184, 0.62);
        pointer-events: none;
      }
      .sp-signed {
        position: absolute;
        right: 18px;
        bottom: 12px;
        padding: 4px 11px;
        border-radius: 999px;
        border: 1px solid color-mix(in srgb, var(--accent) 40%, transparent);
        background: color-mix(in srgb, var(--accent) 12%, #ffffff);
        color: color-mix(in srgb, var(--accent) 88%, #0284c7);
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.01em;
        cursor: pointer;
        opacity: 0;
        transform: translate3d(0, 5px, 0) scale(0.92);
        transition: opacity 260ms ease, transform 260ms cubic-bezier(0.22, 1.3, 0.36, 1);
      }
      .sp-signed.show {
        opacity: 1;
        transform: translate3d(0, 0, 0) scale(1);
      }
    `,
    js: `
      const card = document.getElementById('spCard');
      const canvas = document.getElementById('spCanvas');
      const ctx = canvas.getContext('2d');
      const signedBtn = document.getElementById('spSigned');

      const W = 420, H = 196;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.scale(dpr, dpr);

      // Elegant calligraphic signature control points sampled via Catmull-Rom
      const knots = [
        [68, 136], [76, 98], [94, 58], [116, 48], [122, 66], [108, 108],
        [88, 146], [110, 126], [134, 96], [148, 102], [138, 134], [156, 118],
        [176, 98], [186, 124], [202, 92], [224, 62], [218, 108], [208, 134],
        [232, 102], [250, 96], [244, 128], [268, 112], [292, 106], [308, 122],
        [334, 112], [358, 106]
      ];
      const demoPts = [];
      for (let i = 0; i < knots.length - 1; i++) {
        const p0 = knots[Math.max(0, i - 1)];
        const p1 = knots[i];
        const p2 = knots[i + 1];
        const p3 = knots[Math.min(knots.length - 1, i + 2)];
        const steps = 10;
        for (let s = 0; s < steps; s++) {
          const t = s / steps;
          const t2 = t * t;
          const t3 = t2 * t;
          const x = 0.5 * ((2 * p1[0]) + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3);
          const y = 0.5 * ((2 * p1[1]) + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3);
          demoPts.push({ x, y });
        }
      }

      const idle = FORMA.createIdleController(card, 3200);
      let userStrokes = [];
      let currentStroke = null;
      let userMode = false;
      let demoPhase = 0.14;

      function inkStrokeColor() {
        return FORMA.theme === 'dark' ? '#f1f5f9' : '#0f172a';
      }

      function drawSegmentList(pts, count, baseW, color, showNib, nibCol) {
        if (pts.length < 2 || count < 2) return;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.strokeStyle = color;
        const limit = Math.min(count, pts.length);
        for (let i = 1; i < limit; i++) {
          const a = pts[i - 1];
          const b = pts[i];
          const dist = Math.hypot(b.x - a.x, b.y - a.y);
          const taper = i > pts.length - 18 ? FORMA.clamp((pts.length - i) / 18, 0.35, 1) : 1;
          const w = FORMA.clamp(baseW * (1.35 - dist * 0.085) * taper, baseW * 0.36, baseW * 1.42);
          ctx.lineWidth = w;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
        if (showNib && limit >= 2) {
          const tip = pts[limit - 1];
          const g = ctx.createRadialGradient(tip.x, tip.y, 1, tip.x, tip.y, 14);
          g.addColorStop(0, nibCol);
          g.addColorStop(1, 'transparent');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(tip.x, tip.y, 14, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(tip.x, tip.y, 2.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      canvas.addEventListener('pointerdown', (e) => {
        idle.markInput();
        canvas.setPointerCapture(e.pointerId);
        const r = canvas.getBoundingClientRect();
        currentStroke = [{ x: (e.clientX - r.left) * (W / (r.width || W)), y: (e.clientY - r.top) * (H / (r.height || H)) }];
      });
      canvas.addEventListener('pointermove', (e) => {
        if (!currentStroke) return;
        const r = canvas.getBoundingClientRect();
        const pt = { x: (e.clientX - r.left) * (W / (r.width || W)), y: (e.clientY - r.top) * (H / (r.height || H)) };
        currentStroke.push(pt);
        if (!userMode && currentStroke.length >= 4) {
          let minY = Infinity, maxY = -Infinity;
          for (let i = 0; i < currentStroke.length; i++) {
            if (currentStroke[i].y < minY) minY = currentStroke[i].y;
            if (currentStroke[i].y > maxY) maxY = currentStroke[i].y;
          }
          if (maxY - minY > 10) {
            userMode = true;
            userStrokes.push(currentStroke);
            signedBtn.classList.remove('show');
          }
        }
      });
      const endStroke = () => {
        if (!currentStroke) return;
        const finished = currentStroke;
        currentStroke = null;
        if (userMode) {
          if (!userStrokes.includes(finished)) userStrokes.push(finished);
          signedBtn.classList.add('show');
        }
      };
      canvas.addEventListener('pointerup', endStroke);
      canvas.addEventListener('pointercancel', endStroke);

      signedBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        idle.markInput();
        userMode = false;
        userStrokes = [];
        demoPhase = 0;
        signedBtn.classList.remove('show');
      });

      FORMA.createLoop(({ dt }) => {
        const baseW = Number(FORMA.params.inkWidth) || 3.1;
        const spd = Number(FORMA.params.demoSpeed) || 1.0;
        const col = inkStrokeColor();
        const nibCol = String(FORMA.params.accent || '#38bdf8');

        ctx.clearRect(0, 0, W, H);
        if (idle.idle && !currentStroke) {
          userMode = false;
          demoPhase += dt * spd * 0.34;
          if (demoPhase > 1.55) demoPhase = 0;
          const drawP = FORMA.clamp(demoPhase / 0.88, 0, 1);
          const cnt = Math.floor(drawP * demoPts.length);
          const done = drawP >= 0.995;
          drawSegmentList(demoPts, cnt, baseW, col, !done && cnt > 2, nibCol);
          signedBtn.classList.toggle('show', done);
        } else if (userMode) {
          for (let s = 0; s < userStrokes.length; s++) {
            const isLive = userStrokes[s] === currentStroke;
            drawSegmentList(userStrokes[s], userStrokes[s].length, baseW, col, isLive, nibCol);
          }
        } else {
          drawSegmentList(demoPts, demoPts.length, baseW, col, false, nibCol);
          signedBtn.classList.add('show');
        }
      });
    `,
  },

  // 306. 4-Dot PIN Unlock Bar
  {
    slug: 'motion-pin-lock-dots',
    section: 'motion',
    group: 'forms-auth',
    titleZh: '四位密码圆点解锁条',
    titleEn: '4-Dot PIN Unlock Bar',
    summaryZh: '暗黑曜石四位安全密码胶囊，键入时四颗冰蓝发光圆点依次弹跳点亮，满位瞬间顶部锁扣弹开并荡出冰蓝解锁光波。',
    summaryEn: 'Dark obsidian 4-dot PIN capsule popping luminous ice-blue dots in sequence before lifting the padlock shackle with a radial glow wave.',
    tags: ['微交互', '暗黑质感', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'cycleSpeed', labelZh: '演示节奏', labelEn: 'Cycle Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1, unit: 'x' },
      { key: 'shakeAmp', labelZh: '报错振幅', labelEn: 'Error Shake', type: 'range', defaultValue: 14, min: 6, max: 24, step: 2, unit: 'px' },
      { key: 'accent', labelZh: '冰蓝光晕', labelEn: 'Glow Color', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="pl-wrap" id="plWrap" tabindex="0">
        <div class="pl-aura" id="plAura"></div>
        <div class="pl-ripple" id="plRipple"></div>
        <div class="pl-capsule" id="plCapsule">
          <div class="pl-lock-icon" id="plLockIcon" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path class="pl-shackle" id="plShackle" d="M8 11V7.5a4 4 0 0 1 8 0V11" />
              <rect x="5" y="11" width="14" height="9.5" rx="2.5" />
            </svg>
          </div>
          <div class="pl-dots" id="plDots">
            <span class="pl-dot"></span>
            <span class="pl-dot"></span>
            <span class="pl-dot"></span>
            <span class="pl-dot"></span>
          </div>
        </div>
      </div>
    `,
    css: `
      .pl-wrap {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 34px;
        outline: none;
        cursor: pointer;
      }
      .pl-aura {
        position: absolute;
        width: 340px;
        height: 165px;
        border-radius: 999px;
        background: radial-gradient(ellipse at center, rgba(37, 99, 235, 0.44) 0%, color-mix(in srgb, var(--accent) 26%, transparent) 38%, transparent 72%);
        filter: blur(28px);
        pointer-events: none;
        opacity: 0.55;
        will-change: opacity, transform;
      }
      .pl-ripple {
        position: absolute;
        width: 320px;
        height: 92px;
        border-radius: 24px;
        border: 1.5px solid color-mix(in srgb, var(--accent) 55%, #3b82f6);
        pointer-events: none;
        opacity: 0;
        will-change: transform, opacity;
      }
      .pl-capsule {
        position: relative;
        width: 320px;
        max-width: calc(100vw - 48px);
        height: 92px;
        border-radius: 22px;
        background: linear-gradient(180deg, rgba(28, 36, 50, 0.95), rgba(11, 15, 23, 0.98));
        border: 1px solid rgba(148, 184, 224, 0.18);
        box-shadow:
          0 24px 56px rgba(0, 0, 0, 0.68),
          inset 0 1px 0 rgba(255, 255, 255, 0.14),
          inset 0 -1px 0 rgba(0, 0, 0, 0.4);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 13px;
        transition: border-color 260ms ease, box-shadow 260ms ease, background 260ms ease;
        will-change: transform;
      }
      .pl-capsule.unlocked {
        background:
          radial-gradient(ellipse at 50% 62%, rgba(37, 99, 235, 0.34) 0%, rgba(56, 189, 248, 0.10) 48%, transparent 78%),
          linear-gradient(180deg, rgba(28, 40, 62, 0.96), rgba(11, 17, 28, 0.98));
        border-color: color-mix(in srgb, var(--accent) 68%, #3b82f6);
        box-shadow:
          0 24px 56px rgba(0, 0, 0, 0.68),
          0 0 34px rgba(37, 99, 235, 0.42),
          0 0 16px color-mix(in srgb, var(--accent) 32%, transparent),
          inset 0 1px 0 rgba(224, 242, 254, 0.32);
      }
      .pl-lock-icon {
        color: rgba(148, 163, 184, 0.62);
        transition: color 260ms ease, filter 260ms ease;
      }
      .pl-capsule.unlocked .pl-lock-icon {
        color: #bae6fd;
        filter: drop-shadow(0 0 12px #38bdf8);
      }
      .pl-shackle {
        transform-origin: 16px 11px;
        transition: transform 320ms cubic-bezier(0.22, 1.4, 0.36, 1);
      }
      .pl-capsule.unlocked .pl-shackle {
        transform: translateY(-2.5px) rotate(24deg);
      }
      .pl-dots {
        display: flex;
        gap: 24px;
        align-items: center;
      }
      .pl-dot {
        width: 13px;
        height: 13px;
        border-radius: 50%;
        border: 1.5px solid rgba(148, 184, 224, 0.22);
        background: rgba(15, 23, 42, 0.6);
        will-change: transform;
        transition: background 180ms ease, border-color 180ms ease, box-shadow 200ms ease;
      }
      .pl-dot.active {
        border-color: color-mix(in srgb, var(--accent) 68%, transparent);
        box-shadow: 0 0 10px color-mix(in srgb, var(--accent) 35%, transparent);
      }
      .pl-dot.filled {
        background: radial-gradient(circle at 38% 35%, #f0f9ff 0%, #7dd3fc 42%, #2563eb 100%);
        border-color: #bae6fd;
        box-shadow:
          0 0 10px #38bdf8,
          0 0 24px rgba(37, 99, 235, 0.85),
          0 0 42px rgba(56, 189, 248, 0.45);
      }
      .pl-dot.err {
        background: radial-gradient(circle at 38% 35%, #fecaca 0%, #ff453a 100%);
        border-color: #fca5a5;
        box-shadow: 0 0 16px rgba(255, 69, 58, 0.65);
      }
    `,
    js: `
      const wrap = document.getElementById('plWrap');
      const auraEl = document.getElementById('plAura');
      const rippleEl = document.getElementById('plRipple');
      const capsule = document.getElementById('plCapsule');
      const dots = Array.from(document.getElementById('plDots').querySelectorAll('.pl-dot'));

      const idle = FORMA.createIdleController(wrap, 2800);
      const dotSprings = dots.map(() => new FORMA.Spring(1, { stiffness: 420, damping: 16 }));
      const shakeSpring = new FORMA.Spring(0, { stiffness: 620, damping: 14 });

      let phase = 0.25; // Start at 2->3 dots, unlock near 1.3s, reset near 2.2s, refill near 3.0s
      let lastFilled = 0;
      let manualCount = 0;
      let manualState = 'fill'; // 'fill' | 'ok' | 'err'

      function renderState(filled, unlocked, err) {
        capsule.classList.toggle('unlocked', unlocked);
        dots.forEach((d, i) => {
          d.classList.remove('filled', 'active', 'err');
          if (err) {
            d.classList.add('err');
          } else if (i < filled) {
            d.classList.add('filled');
          } else if (i === filled && !unlocked) {
            d.classList.add('active');
          }
        });
      }

      wrap.addEventListener('click', () => {
        idle.markInput();
        manualCount = (manualCount % 4) + 1;
        dotSprings[manualCount - 1].snap(0.65);
        dotSprings[manualCount - 1].set(1);
        dotSprings[manualCount - 1].impulse(5.2);
        if (manualCount === 4) {
          manualState = manualState === 'err' ? 'ok' : 'err';
          if (manualState === 'err') {
            const amp = Number(FORMA.params.shakeAmp) || 14;
            shakeSpring.impulse(amp * 20);
          }
        } else {
          manualState = 'fill';
        }
        renderState(manualCount, manualState === 'ok' && manualCount === 4, manualState === 'err' && manualCount === 4);
      });

      FORMA.createLoop(({ dt }) => {
        const spd = Number(FORMA.params.cycleSpeed) || 1.0;

        if (idle.idle) {
          // 3.8s cycle: 0..1.05 fill 4 dots, 1.05..2.15 unlock glow + ripple, 2.15..2.65 clear, 2.65..3.8 refill
          phase = (phase + dt * spd) % 3.8;
          let filled = 0;
          let unlocked = false;
          let rippleP = 0;

          if (phase < 1.05) {
            filled = Math.min(4, Math.floor(phase / 0.25) + 1);
          } else if (phase < 2.15) {
            filled = 4;
            unlocked = true;
            rippleP = FORMA.clamp((phase - 1.05) / 0.85, 0, 1);
          } else if (phase < 2.65) {
            filled = 0;
          } else {
            filled = Math.min(4, Math.floor((phase - 2.65) / 0.28) + 1);
          }

          if (filled > lastFilled) {
            for (let i = lastFilled; i < filled; i++) {
              dotSprings[i].snap(0.62);
              dotSprings[i].set(1);
              dotSprings[i].impulse(4.8);
            }
          }
          lastFilled = filled;
          renderState(filled, unlocked, false);

          auraEl.style.opacity = unlocked ? '0.95' : (0.18 + filled * 0.14).toFixed(3);
          if (unlocked && rippleP < 1) {
            const rsc = 1 + rippleP * 0.18;
            rippleEl.style.opacity = ((1 - rippleP) * 0.65).toFixed(3);
            rippleEl.style.transform = 'scale(' + rsc.toFixed(3) + ')';
          } else {
            rippleEl.style.opacity = '0';
          }
        } else {
          auraEl.style.opacity = manualState === 'ok' && manualCount === 4 ? '0.92' : '0.45';
          rippleEl.style.opacity = '0';
        }

        const sx = shakeSpring.step(dt);
        capsule.style.transform = 'translate3d(' + sx.toFixed(2) + 'px, 0, 0)';
        for (let i = 0; i < 4; i++) {
          dots[i].style.transform = 'scale(' + dotSprings[i].step(dt).toFixed(3) + ')';
        }
      });
    `,
  },

  // 307. Elastic Floating Label Input
  {
    slug: 'motion-floating-label-input',
    section: 'motion',
    group: 'forms-auth',
    titleZh: '浮动标签弹性输入框',
    titleEn: 'Elastic Floating Label Input',
    summaryZh: '极简白瓷浮动标签输入框，聚焦瞬间标签沿阻尼弹簧顺滑缩小上浮切入顶部蓝色描边，校验合法后右侧弹入冰蓝对勾徽章。',
    summaryEn: 'Minimalist white floating-label input gliding its label onto the top blue focus border and popping an ice-blue valid checkmark.',
    tags: ['微交互', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'floatStiffness', labelZh: '上浮刚度', labelEn: 'Float Stiffness', type: 'range', defaultValue: 300, min: 160, max: 480, step: 20 },
      { key: 'labelText', labelZh: '标签文案', labelEn: 'Label Text', type: 'text', defaultValue: 'Workspace Email' },
      { key: 'accent', labelZh: '聚焦高亮', labelEn: 'Focus Accent', type: 'color', defaultValue: '#3b82f6' },
    ],
    html: `
      <div class="fl-wrap" id="flWrap">
        <div class="fl-ambient" id="flAmbient"></div>
        <div class="fl-box" id="flBox">
          <label class="fl-label" id="flLabel" for="flInput">Workspace Email</label>
          <div class="fl-field-row">
            <span class="fl-mirror" id="flMirror"></span>
            <span class="fl-caret" id="flCaret"></span>
          </div>
          <input class="fl-input" id="flInput" type="text" value="" autocomplete="off" spellcheck="false" />
          <span class="fl-valid" id="flValid" aria-hidden="true">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
              <path d="M5 13l4 4L19 7" />
            </svg>
          </span>
        </div>
      </div>
    `,
    css: `
      .fl-wrap {
        position: relative;
        width: 410px;
        max-width: calc(100vw - 44px);
        padding: 20px 0;
      }
      .fl-ambient {
        position: absolute;
        left: 20px;
        right: 20px;
        top: 14px;
        bottom: 14px;
        border-radius: 999px;
        background: radial-gradient(ellipse at center, color-mix(in srgb, var(--accent) 18%, transparent) 0%, transparent 72%);
        filter: blur(20px);
        pointer-events: none;
        opacity: 0;
        transition: opacity 280ms ease;
      }
      .fl-ambient.on { opacity: 0.9; }
      .fl-box {
        position: relative;
        height: 58px;
        border-radius: 16px;
        background: #ffffff;
        border: 1.5px solid rgba(15, 23, 42, 0.09);
        box-shadow: 0 10px 28px rgba(15, 23, 42, 0.05);
        display: flex;
        align-items: center;
        padding: 0 14px 0 18px;
        transition: border-color 220ms ease, box-shadow 220ms ease;
      }
      [data-theme="dark"] .fl-box {
        background: rgba(24, 28, 38, 0.95);
        border-color: rgba(255, 255, 255, 0.12);
      }
      .fl-box.focused {
        border-color: color-mix(in srgb, var(--accent) 82%, #60a5fa);
        box-shadow:
          0 0 0 4px color-mix(in srgb, var(--accent) 12%, transparent),
          0 12px 30px color-mix(in srgb, var(--accent) 12%, transparent);
      }
      .fl-label {
        position: absolute;
        left: 15px;
        top: 50%;
        padding: 0 6px;
        border-radius: 4px;
        background: #ffffff;
        font-size: 14.5px;
        font-weight: 500;
        color: rgba(100, 116, 139, 0.85);
        pointer-events: none;
        transform-origin: left center;
        transition: color 200ms ease;
        will-change: transform;
      }
      [data-theme="dark"] .fl-label { background: rgba(24, 28, 38, 0.98); color: rgba(148, 163, 184, 0.85); }
      .fl-box.focused .fl-label { color: var(--accent); font-weight: 600; }
      .fl-field-row {
        flex: 1;
        display: flex;
        align-items: center;
        min-width: 0;
        overflow: hidden;
        pointer-events: none;
      }
      .fl-mirror {
        font-size: 15px;
        font-weight: 600;
        color: #0f172a;
        white-space: pre;
      }
      [data-theme="dark"] .fl-mirror { color: #f8fafc; }
      .fl-caret {
        width: 1.5px;
        height: 19px;
        margin-left: 1px;
        border-radius: 2px;
        background: var(--accent);
        opacity: 0;
      }
      .fl-box.focused .fl-caret {
        opacity: 1;
        animation: flBlink 900ms ease-in-out infinite;
      }
      @keyframes flBlink {
        0%, 45% { opacity: 1; }
        55%, 100% { opacity: 0.12; }
      }
      .fl-input {
        position: absolute;
        inset: 0;
        opacity: 0;
        cursor: text;
        user-select: text;
        -webkit-user-select: text;
      }
      .fl-valid {
        position: relative;
        z-index: 2;
        width: 24px;
        height: 24px;
        border-radius: 50%;
        background: color-mix(in srgb, var(--accent) 16%, #e0f2fe);
        border: 1px solid color-mix(in srgb, var(--accent) 44%, transparent);
        color: var(--accent);
        box-shadow: 0 2px 8px color-mix(in srgb, var(--accent) 18%, transparent);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        opacity: 0;
        transform: scale(0.5);
        pointer-events: none;
        will-change: transform, opacity;
      }
    `,
    js: `
      const wrap = document.getElementById('flWrap');
      const ambientEl = document.getElementById('flAmbient');
      const box = document.getElementById('flBox');
      const label = document.getElementById('flLabel');
      const mirror = document.getElementById('flMirror');
      const input = document.getElementById('flInput');
      const validEl = document.getElementById('flValid');

      const idle = FORMA.createIdleController(wrap, 2800);
      const floatSpring = new FORMA.Spring(0, { stiffness: 300, damping: 24 });
      const validSpring = new FORMA.Spring(0, { stiffness: 380, damping: 20 });
      let focused = false;

      function isValidEmail(v) {
        return v.includes('@') && /\.[a-z]{4,}$/i.test(v);
      }

      function updateFloat() {
        const val = input.value;
        mirror.textContent = val;
        const up = focused || val.length > 0;
        floatSpring.stiffness = Number(FORMA.params.floatStiffness) || 300;
        floatSpring.set(up ? 1 : 0);
        validSpring.set(isValidEmail(val) ? 1 : 0);
        box.classList.toggle('focused', focused);
        ambientEl.classList.toggle('on', focused);
      }

      input.addEventListener('focus', () => { idle.markInput(); focused = true; updateFloat(); });
      input.addEventListener('blur', () => { focused = false; updateFloat(); });
      input.addEventListener('input', () => { idle.markInput(); updateFloat(); });

      FORMA.onUpdate(() => {
        label.textContent = String(FORMA.params.labelText || 'Workspace Email');
      });

      const demoEmail = 'vane@forma.design';
      let lastKey = -1;
      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        if (idle.idle && document.activeElement !== input) {
          // 5.2s loop: 0..1.15s unfocused idle, 1.15..2.45s focus & type email, 2.45..4.55s hold valid, 4.55..5.2s reset
          const mod = t % 5.2;
          if (mod < 1.15) {
            focused = false;
            input.value = '';
          } else if (mod < 4.55) {
            focused = true;
            const chars = Math.floor(FORMA.clamp((mod - 1.25) / 1.2, 0, 1) * demoEmail.length);
            input.value = demoEmail.slice(0, chars);
          } else {
            focused = false;
            input.value = '';
          }
          const k = Math.floor(mod * 20);
          if (k !== lastKey) {
            lastKey = k;
            updateFloat();
          }
        }
        const f = FORMA.clamp(floatSpring.step(dt), 0, 1.15);
        const ty = -50 - f * 155;
        const sc = 1 - f * 0.24;
        label.style.transform = 'translate3d(0, ' + ty.toFixed(1) + '%, 0) scale(' + sc.toFixed(3) + ')';

        const vp = FORMA.clamp(validSpring.step(dt), 0, 1.2);
        validEl.style.opacity = FORMA.clamp(vp, 0, 1).toFixed(3);
        validEl.style.transform = 'scale(' + (0.55 + vp * 0.45).toFixed(3) + ')';
      });
    `,
  },

  // 308. Passkey Biometric Pulse Card
  {
    slug: 'motion-passkey-pulse-card',
    section: 'motion',
    group: 'forms-auth',
    titleZh: '通行密钥生物验证卡',
    titleEn: 'Passkey Biometric Pulse Card',
    summaryZh: '暗黑方圆硬件级 Passkey 安全验证卡，冰蓝扫描光束由底向上逐层点亮指纹纹路并辐射脉冲波，最终蜕变为蓝色已验证徽章。',
    summaryEn: 'Dark rounded-square hardware Passkey card sweeping an upward ice-blue verification wave across fingerprint ridges into a Verified badge.',
    tags: ['微交互', '暗黑质感', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'pulseSpeed', labelZh: '验证节奏', labelEn: 'Scan Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1, unit: 'x' },
      { key: 'waveDensity', labelZh: '脉冲波数', labelEn: 'Wave Rings', type: 'range', defaultValue: 3, min: 2, max: 5, step: 1 },
      { key: 'accent', labelZh: '蓝宝石脉冲', labelEn: 'Pulse Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="pk-card" id="pkCard">
        <div class="pk-canvas-wrap">
          <canvas class="pk-canvas" id="pkCanvas" width="150" height="150"></canvas>
        </div>
        <div class="pk-label" id="pkLabel">Passkey</div>
        <div class="pk-prog"><i id="pkProgFill"></i></div>
      </div>
    `,
    css: `
      .pk-card {
        position: relative;
        width: 276px;
        height: 236px;
        border-radius: 26px;
        background:
          radial-gradient(circle at 50% 42%, rgba(37, 99, 235, 0.16) 0%, transparent 62%),
          linear-gradient(180deg, rgba(22, 28, 42, 0.95), rgba(10, 14, 22, 0.99));
        border: 1px solid rgba(148, 184, 224, 0.16);
        box-shadow:
          0 26px 60px rgba(0, 0, 0, 0.65),
          0 0 38px rgba(56, 189, 248, 0.12),
          inset 0 1px 0 rgba(255, 255, 255, 0.10);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 10px;
        cursor: pointer;
        will-change: transform;
      }
      .pk-canvas-wrap {
        width: 146px;
        height: 146px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .pk-canvas {
        width: 146px;
        height: 146px;
        display: block;
      }
      .pk-label {
        font-size: 13px;
        font-weight: 600;
        letter-spacing: 0.01em;
        color: rgba(148, 163, 184, 0.82);
        transition: color 240ms ease;
      }
      .pk-label.active { color: #e2f1ff; }
      .pk-label.ok { color: #7dd3fc; }
      .pk-prog {
        width: 56px;
        height: 3px;
        border-radius: 999px;
        background: rgba(148, 163, 184, 0.16);
        overflow: hidden;
      }
      .pk-prog i {
        display: block;
        height: 100%;
        width: 0%;
        border-radius: 999px;
        background: linear-gradient(90deg, #2563eb, var(--accent));
        box-shadow: 0 0 10px var(--accent);
        will-change: width;
      }
    `,
    js: `
      const card = document.getElementById('pkCard');
      const labelEl = document.getElementById('pkLabel');
      const progFill = document.getElementById('pkProgFill');
      const canvas = document.getElementById('pkCanvas');
      const ctx = canvas.getContext('2d');

      const SIZE = 146;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = SIZE * dpr;
      canvas.height = SIZE * dpr;
      ctx.scale(dpr, dpr);

      const idle = FORMA.createIdleController(card, 2800);
      const pop = new FORMA.Spring(1, { stiffness: 360, damping: 18 });
      let phase = 0.05;

      card.addEventListener('click', () => {
        idle.markInput();
        phase = phase >= 0.96 ? 0.04 : 0.86;
        pop.impulse(-1.4);
      });

      const ridges = [
        { rx: 8, ry: 11, segs: [[-2.4, 0.8], [1.4, 2.8]] },
        { rx: 14, ry: 18, segs: [[-2.7, -0.3], [0.2, 1.9], [2.4, 3.1]] },
        { rx: 20, ry: 25, segs: [[-2.9, -1.0], [-0.5, 1.3], [1.8, 2.9]] },
        { rx: 26, ry: 31, segs: [[-2.4, -0.2], [0.4, 2.2], [2.7, 3.2]] },
        { rx: 32, ry: 37, segs: [[-2.7, -1.1], [-0.6, 0.9], [1.4, 2.7]] }
      ];

      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        const spd = Number(FORMA.params.pulseSpeed) || 1.0;
        const count = Math.max(2, Math.round(Number(FORMA.params.waveDensity) || 3));
        const accent = String(FORMA.params.accent || '#38bdf8');

        if (idle.idle) {
          // 4.6s cycle: 0..0.18 idle Passkey, 0.18..0.78 Verifying upward sweep, 0.78..1.05 Verified
          phase += dt * spd * 0.23;
          if (phase > 1.08) phase = 0;
        } else {
          if (phase >= 0.78 && phase < 1.0) phase = Math.min(1.0, phase + dt * 0.4);
        }

        const isIdle = phase < 0.18;
        const isDone = phase >= 0.78;
        const scanP = FORMA.clamp((phase - 0.18) / 0.56, 0, 1);
        const fpAlpha = 1 - FORMA.smoothstep(0.73, 0.79, phase);
        const doneP = FORMA.smoothstep(0.79, 0.87, phase);

        labelEl.textContent = isDone ? 'Verified' : (isIdle ? 'Passkey' : 'Verifying Passkey');
        labelEl.className = 'pk-label' + (isDone ? ' ok' : (!isIdle ? ' active' : ''));
        progFill.style.width = ((isDone ? 1 : scanP) * 100).toFixed(1) + '%';

        card.style.transform = 'scale(' + pop.step(dt).toFixed(3) + ')';

        ctx.clearRect(0, 0, SIZE, SIZE);
        const cx = SIZE * 0.5;
        const cy = SIZE * 0.5;

        // Ambient sapphire glow
        const aura = ctx.createRadialGradient(cx, cy, 10, cx, cy, 72);
        aura.addColorStop(0, isDone ? 'rgba(56, 189, 248, 0.42)' : (isIdle ? 'rgba(56, 189, 248, 0.15)' : 'rgba(56, 189, 248, 0.30)'));
        aura.addColorStop(0.55, 'rgba(37, 99, 235, 0.14)');
        aura.addColorStop(1, 'transparent');
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(cx, cy, 72, 0, Math.PI * 2);
        ctx.fill();

        // Concentric pulse waves
        if (!isIdle) {
          for (let i = 0; i < count; i++) {
            const p = (t * 0.45 * spd + i / count) % 1;
            const r = 38 + p * 32;
            ctx.beginPath();
            ctx.arc(cx, cy, r, 0, Math.PI * 2);
            ctx.strokeStyle = accent;
            ctx.globalAlpha = (1 - p) * (isDone ? 0.36 : 0.45);
            ctx.lineWidth = 1.2;
            ctx.stroke();
          }
          ctx.globalAlpha = 1;
        }

        // Recessed scanner circle
        ctx.beginPath();
        ctx.arc(cx, cy, 44, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(10, 14, 22, 0.86)';
        ctx.fill();
        ctx.strokeStyle = isDone ? 'rgba(125, 211, 252, 0.58)' : 'rgba(148, 184, 224, 0.16)';
        ctx.lineWidth = 1.2;
        ctx.stroke();

        // Fingerprint with upward liquid scan fill (fades cleanly BEFORE checkmark appears)
        if (fpAlpha > 0.01) {
          ctx.save();
          ctx.beginPath();
          ctx.arc(cx, cy, 40, 0, Math.PI * 2);
          ctx.clip();

          // Unlit dim ridges
          ctx.globalAlpha = fpAlpha;
          for (const rd of ridges) {
            for (const [a1, a2] of rd.segs) {
              ctx.beginPath();
              ctx.ellipse(cx, cy + 2, rd.rx, rd.ry, 0, a1, a2);
              ctx.strokeStyle = 'rgba(148, 176, 206, 0.26)';
              ctx.lineWidth = 2;
              ctx.lineCap = 'round';
              ctx.stroke();
            }
          }

          // Illuminated ridges rising from bottom to top
          const horizonY = FORMA.lerp(cy + 40, cy - 42, isIdle ? 0.08 : scanP);
          ctx.save();
          ctx.beginPath();
          ctx.rect(cx - 42, horizonY, 84, 90);
          ctx.clip();
          for (const rd of ridges) {
            for (const [a1, a2] of rd.segs) {
              ctx.beginPath();
              ctx.ellipse(cx, cy + 2, rd.rx, rd.ry, 0, a1, a2);
              ctx.strokeStyle = '#bae6fd';
              ctx.shadowColor = accent;
              ctx.shadowBlur = 8;
              ctx.lineWidth = 2.1;
              ctx.globalAlpha = fpAlpha * (isIdle ? 0.45 : 0.95);
              ctx.stroke();
            }
          }
          ctx.restore();

          // Crisp horizontal cyan horizon laser line
          if (!isIdle && scanP < 0.96) {
            const beamG = ctx.createLinearGradient(0, horizonY - 8, 0, horizonY + 12);
            beamG.addColorStop(0, 'transparent');
            beamG.addColorStop(0.5, accent);
            beamG.addColorStop(1, 'transparent');
            ctx.fillStyle = beamG;
            ctx.globalAlpha = fpAlpha * 0.45;
            ctx.fillRect(cx - 40, horizonY - 8, 80, 20);

            ctx.globalAlpha = fpAlpha * 0.95;
            ctx.strokeStyle = '#e0f2fe';
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(cx - 34, horizonY);
            ctx.lineTo(cx + 34, horizonY);
            ctx.stroke();
          } else if (isIdle) {
            ctx.globalAlpha = fpAlpha * 0.7;
            ctx.strokeStyle = accent;
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(cx - 18, cy + 34);
            ctx.lineTo(cx + 18, cy + 34);
            ctx.stroke();
          }
          ctx.restore();
        }

        // Verified blue medallion + crisp white checkmark
        if (doneP > 0.01) {
          ctx.save();
          ctx.globalAlpha = doneP;
          const r = 28 * (0.75 + 0.25 * doneP);
          const mg = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
          mg.addColorStop(0, '#60a5fa');
          mg.addColorStop(1, '#1d4ed8');
          ctx.shadowColor = accent;
          ctx.shadowBlur = 18;
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.fillStyle = mg;
          ctx.fill();
          ctx.strokeStyle = '#bae6fd';
          ctx.lineWidth = 1.6;
          ctx.stroke();

          ctx.shadowBlur = 0;
          ctx.beginPath();
          ctx.moveTo(cx - 10, cy + 1);
          ctx.lineTo(cx - 2.5, cy + 8.5);
          ctx.lineTo(cx + 11.5, cy - 7.5);
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 3;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.stroke();
          ctx.restore();
        }
      });
    `,
  },

  // 309. Smart Grouped Card Input
  {
    slug: 'motion-credit-input-bar',
    section: 'motion',
    group: 'forms-auth',
    titleZh: '银行卡号智能分组输入',
    titleEn: 'Smart Grouped Card Input',
    summaryZh: '悬浮白玻璃单条银行卡输入框，录满 16 位卡号后自动优雅折叠为 •••• 9012，平滑滑入有效期与安全码并以弹簧蓝框顺滑焦点接力。',
    summaryEn: 'Single floating payment bar collapsing the 16-digit card number into •••• 9012 while sliding in expiry and CVC with a spring-gliding focus frame.',
    tags: ['微交互', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'cycleSpeed', labelZh: '演示节奏', labelEn: 'Cycle Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1, unit: 'x' },
      { key: 'popStiffness', labelZh: '聚焦刚度', labelEn: 'Focus Stiffness', type: 'range', defaultValue: 280, min: 140, max: 460, step: 20 },
      { key: 'accent', labelZh: '聚焦边框色', labelEn: 'Focus Accent', type: 'color', defaultValue: '#3b82f6' },
    ],
    html: `
      <div class="ci-wrap" id="ciWrap">
        <div class="ci-ambient"></div>
        <div class="ci-bar" id="ciBar">
          <div class="ci-icon" aria-hidden="true">
            <svg width="24" height="18" viewBox="0 0 26 20" fill="none">
              <rect x="1.2" y="1.5" width="23.6" height="17" rx="3.4" stroke="var(--accent)" stroke-width="1.5" fill="color-mix(in srgb, var(--accent) 7%, #ffffff)" />
              <line x1="1.5" y1="6.8" x2="24.5" y2="6.8" stroke="var(--accent)" stroke-width="1.4" opacity="0.55" />
              <circle cx="19.5" cy="13.5" r="2.2" fill="var(--accent)" />
            </svg>
          </div>
          <div class="ci-track" id="ciTrack">
            <div class="ci-focus-pill" id="ciFocusPill"></div>
            <button class="ci-seg ci-num-seg" id="ciNumSeg" type="button">
              <span class="ci-full" id="ciFull">4242 8810 2048 9012<i class="ci-caret" id="ciC0"></i></span>
              <span class="ci-short" id="ciShort">•••• 9012</span>
            </button>
            <button class="ci-seg ci-exp-seg" id="ciExpSeg" type="button">
              <span>12/28</span><i class="ci-caret" id="ciC1"></i>
            </button>
            <button class="ci-seg ci-cvc-seg" id="ciCvcSeg" type="button">
              <span>842</span><i class="ci-caret" id="ciC2"></i>
            </button>
          </div>
        </div>
      </div>
    `,
    css: `
      .ci-wrap {
        position: relative;
        padding: 20px;
      }
      .ci-ambient {
        position: absolute;
        left: 28px;
        right: 28px;
        top: 18px;
        bottom: 18px;
        border-radius: 999px;
        background: radial-gradient(ellipse at center, color-mix(in srgb, var(--accent) 18%, transparent) 0%, transparent 72%);
        filter: blur(20px);
        pointer-events: none;
      }
      .ci-bar {
        position: relative;
        width: 444px;
        max-width: calc(100vw - 44px);
        height: 58px;
        padding: 0 14px 0 16px;
        border-radius: 17px;
        background: #ffffff;
        border: 1.5px solid color-mix(in srgb, var(--accent) 62%, #93c5fd);
        box-shadow:
          0 0 0 4px color-mix(in srgb, var(--accent) 9%, transparent),
          0 12px 30px rgba(15, 23, 42, 0.06);
        display: flex;
        align-items: center;
        gap: 12px;
      }
      [data-theme="dark"] .ci-bar {
        background: rgba(24, 28, 38, 0.95);
        box-shadow: 0 18px 40px rgba(0, 0, 0, 0.5);
      }
      .ci-icon {
        display: flex;
        align-items: center;
        flex-shrink: 0;
      }
      .ci-track {
        position: relative;
        flex: 1;
        height: 36px;
        display: flex;
        align-items: center;
        overflow: hidden;
      }
      .ci-focus-pill {
        position: absolute;
        top: 2px;
        bottom: 2px;
        left: 0;
        border-radius: 9px;
        border: 1.4px solid color-mix(in srgb, var(--accent) 72%, #60a5fa);
        background: color-mix(in srgb, var(--accent) 7%, transparent);
        box-shadow: 0 0 10px color-mix(in srgb, var(--accent) 14%, transparent);
        pointer-events: none;
        opacity: 0;
        will-change: transform, width, opacity;
      }
      .ci-seg {
        position: relative;
        z-index: 2;
        border: 0;
        background: transparent;
        padding: 0 12px;
        height: 32px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        font-size: 14.5px;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        color: #0f172a;
        cursor: pointer;
        white-space: nowrap;
        will-change: transform, opacity;
      }
      [data-theme="dark"] .ci-seg { color: #f8fafc; }
      .ci-num-seg {
        padding-left: 2px;
        justify-content: flex-start;
      }
      .ci-short {
        position: absolute;
        left: 2px;
        color: #475569;
        opacity: 0;
        pointer-events: none;
      }
      [data-theme="dark"] .ci-short { color: #94a3b8; }
      .ci-exp-seg {
        position: absolute;
        left: 122px;
        width: 82px;
      }
      .ci-cvc-seg {
        position: absolute;
        left: 226px;
        width: 72px;
      }
      .ci-caret {
        display: inline-block;
        width: 1.5px;
        height: 16px;
        margin-left: 2px;
        background: var(--accent);
        vertical-align: middle;
        opacity: 0;
      }
      .ci-caret.on {
        opacity: 1;
        animation: ciBlink 900ms ease-in-out infinite;
      }
      @keyframes ciBlink {
        0%, 45% { opacity: 1; }
        55%, 100% { opacity: 0.12; }
      }
    `,
    js: `
      const wrap = document.getElementById('ciWrap');
      const focusPill = document.getElementById('ciFocusPill');
      const numSeg = document.getElementById('ciNumSeg');
      const expSeg = document.getElementById('ciExpSeg');
      const cvcSeg = document.getElementById('ciCvcSeg');
      const fullEl = document.getElementById('ciFull');
      const shortEl = document.getElementById('ciShort');
      const carets = [
        document.getElementById('ciC0'),
        document.getElementById('ciC1'),
        document.getElementById('ciC2')
      ];

      const idle = FORMA.createIdleController(wrap, 2800);
      const collapseSp = new FORMA.Spring(0, { stiffness: 260, damping: 24 });
      const pillX = new FORMA.Spring(122, { stiffness: 280, damping: 24 });
      const pillW = new FORMA.Spring(82, { stiffness: 280, damping: 24 });
      const pillOp = new FORMA.Spring(0, { stiffness: 280, damping: 24 });

      let activeStep = 0; // 0 = full card num, 1 = expiry, 2 = cvc
      let lastDemoStep = -1;

      function setStep(step) {
        activeStep = step;
        const st = Number(FORMA.params.popStiffness) || 280;
        collapseSp.stiffness = st;
        pillX.stiffness = st;
        pillW.stiffness = st;
        pillOp.stiffness = st;

        collapseSp.set(step === 0 ? 0 : 1);
        carets.forEach((c, i) => c.classList.toggle('on', i === step));

        if (step === 0) {
          pillOp.set(0);
        } else if (step === 1) {
          pillX.set(expSeg.offsetLeft);
          pillW.set(expSeg.offsetWidth);
          pillOp.set(1);
        } else {
          pillX.set(cvcSeg.offsetLeft);
          pillW.set(cvcSeg.offsetWidth);
          pillOp.set(1);
        }
      }

      numSeg.addEventListener('click', () => { idle.markInput(); setStep(activeStep === 0 ? 1 : 0); });
      expSeg.addEventListener('click', () => { idle.markInput(); setStep(1); });
      cvcSeg.addEventListener('click', () => { idle.markInput(); setStep(2); });

      setStep(0);

      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        const spd = Number(FORMA.params.cycleSpeed) || 1.0;

        if (idle.idle) {
          // 0..0.95s full card number, 0.95..2.55s expiry focus, 2.55..4.1s CVC focus
          const mod = (t * spd) % 4.3;
          const step = mod < 0.95 ? 0 : mod < 2.55 ? 1 : 2;
          if (step !== lastDemoStep) {
            lastDemoStep = step;
            setStep(step);
          }
        }

        const c = FORMA.clamp(collapseSp.step(dt), 0, 1);
        fullEl.style.opacity = FORMA.clamp(1 - c * 1.8, 0, 1).toFixed(3);
        fullEl.style.transform = 'translate3d(' + (-c * 24).toFixed(1) + 'px, 0, 0)';
        shortEl.style.opacity = FORMA.clamp((c - 0.3) * 1.6, 0, 1).toFixed(3);
        shortEl.style.transform = 'translate3d(' + ((1 - c) * 14).toFixed(1) + 'px, 0, 0)';

        const slideIn = (1 - c) * 44;
        const secOp = FORMA.clamp((c - 0.2) * 1.4, 0, 1);
        expSeg.style.opacity = (secOp * (activeStep === 1 ? 1 : 0.65)).toFixed(3);
        expSeg.style.transform = 'translate3d(' + slideIn.toFixed(1) + 'px, 0, 0)';
        cvcSeg.style.opacity = (secOp * (activeStep === 2 ? 1 : 0.65)).toFixed(3);
        cvcSeg.style.transform = 'translate3d(' + (slideIn * 1.25).toFixed(1) + 'px, 0, 0)';

        const px = pillX.step(dt);
        const pw = pillW.step(dt);
        const po = FORMA.clamp(pillOp.step(dt), 0, 1);
        focusPill.style.width = pw.toFixed(2) + 'px';
        focusPill.style.transform = 'translate3d(' + px.toFixed(2) + 'px, 0, 0)';
        focusPill.style.opacity = po.toFixed(3);
      });
    `,
  },

  // 310. TOTP 30s Countdown Pill
  {
    slug: 'motion-twofa-timer-pill',
    section: 'motion',
    group: 'forms-auth',
    titleZh: '动态令牌倒计时验证码',
    titleEn: 'TOTP 30s Countdown Pill',
    summaryZh: '暗黑曜石动态令牌胶囊，右侧冰蓝环形倒计时归零瞬间触发 6 位验证码逐位错峰滚轮翻牌切换。',
    summaryEn: 'Dark obsidian TOTP authenticator pill whose right-hand ice-blue radial countdown triggers staggered per-digit vertical code rolling.',
    tags: ['微交互', '暗黑质感', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'cycleSeconds', labelZh: '演示周期', labelEn: 'Demo Period', type: 'range', defaultValue: 3.1, min: 2.0, max: 12.0, step: 0.5, unit: 's' },
      { key: 'warnRatio', labelZh: '预警占比', labelEn: 'Warn Ratio', type: 'range', defaultValue: 0.2, min: 0.1, max: 0.45, step: 0.05 },
      { key: 'accent', labelZh: '令牌主色', labelEn: 'Ring Color', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="tf-wrap" id="tfWrap">
        <div class="tf-aura"></div>
        <div class="tf-pill" id="tfPill">
          <div class="tf-left">
            <div class="tf-kicker"><i class="tf-dot"></i>Authenticator</div>
            <div class="tf-digits mono" id="tfDigits"></div>
          </div>
          <div class="tf-ring-box">
            <svg viewBox="0 0 54 54" width="54" height="54">
              <circle cx="27" cy="27" r="21" fill="rgba(8,12,20,0.65)" stroke="rgba(148,184,224,0.14)" stroke-width="2.4"/>
              <circle id="tfArc" cx="27" cy="27" r="21" fill="none" stroke="var(--accent)" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="131.95" stroke-dashoffset="0" transform="rotate(-90 27 27)"/>
            </svg>
            <span class="tf-sec mono" id="tfSec">23</span>
          </div>
        </div>
      </div>
    `,
    css: `
      .tf-wrap {
        position: relative;
        padding: 28px;
      }
      .tf-aura {
        position: absolute;
        right: 12px;
        top: 10px;
        width: 185px;
        height: 132px;
        border-radius: 999px;
        background: radial-gradient(circle at center, color-mix(in srgb, var(--accent) 44%, transparent) 0%, rgba(37, 99, 235, 0.22) 44%, transparent 72%);
        filter: blur(26px);
        pointer-events: none;
      }
      .tf-pill {
        position: relative;
        width: 392px;
        max-width: calc(100vw - 48px);
        height: 92px;
        padding: 0 22px 0 24px;
        border-radius: 22px;
        background:
          radial-gradient(circle at 86% 50%, color-mix(in srgb, var(--accent) 16%, transparent) 0%, transparent 56%),
          linear-gradient(180deg, rgba(24, 30, 44, 0.95), rgba(11, 14, 22, 0.98));
        border: 1px solid rgba(148, 184, 224, 0.16);
        box-shadow:
          0 24px 56px rgba(0, 0, 0, 0.66),
          0 0 28px color-mix(in srgb, var(--accent) 14%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.11);
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        cursor: pointer;
      }
      .tf-left {
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      .tf-kicker {
        display: flex;
        align-items: center;
        gap: 7px;
        font-size: 11px;
        font-weight: 600;
        color: rgba(148, 163, 184, 0.72);
      }
      .tf-dot {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: var(--accent);
        box-shadow: 0 0 8px var(--accent);
      }
      .tf-digits {
        display: flex;
        align-items: center;
        height: 38px;
        overflow: hidden;
        mask-image: linear-gradient(to bottom, transparent 0%, #000 22%, #000 78%, transparent 100%);
        -webkit-mask-image: linear-gradient(to bottom, transparent 0%, #000 22%, #000 78%, transparent 100%);
      }
      .tf-col {
        position: relative;
        width: 19px;
        height: 38px;
      }
      .tf-col.gap { margin-right: 12px; }
      .tf-d {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 27px;
        font-weight: 700;
        color: #f8fafc;
        will-change: transform, opacity;
      }
      .tf-ring-box {
        position: relative;
        width: 54px;
        height: 54px;
        flex-shrink: 0;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .tf-ring-box svg {
        filter: drop-shadow(0 0 12px color-mix(in srgb, var(--accent) 72%, transparent));
      }
      .tf-sec {
        position: absolute;
        font-size: 13px;
        font-weight: 700;
        font-variant-numeric: tabular-nums;
        color: #e2f1ff;
      }
    `,
    js: `
      const pill = document.getElementById('tfPill');
      const digitsWrap = document.getElementById('tfDigits');
      const arc = document.getElementById('tfArc');
      const secEl = document.getElementById('tfSec');

      const codes = ['739204', '482910', '905284', '164827'];
      let codeIdx = 0;
      let prevCode = '739204';
      let curCode = '739204';
      let rollElapsed = 10;

      // Build 6 dual-digit rolling columns (old + new)
      const cols = [];
      for (let i = 0; i < 6; i++) {
        const col = document.createElement('div');
        col.className = 'tf-col' + (i === 2 ? ' gap' : '');
        const oldEl = document.createElement('span');
        oldEl.className = 'tf-d';
        oldEl.textContent = curCode[i];
        const newEl = document.createElement('span');
        newEl.className = 'tf-d';
        newEl.textContent = curCode[i];
        col.appendChild(oldEl);
        col.appendChild(newEl);
        digitsWrap.appendChild(col);
        cols.push({ oldEl, newEl });
      }

      const idle = FORMA.createIdleController(pill, 2800);
      // Start near the end of a period so t=0.45s captures the signature staggered digit roll!
      let timer = 2.72;

      function rollToNext() {
        prevCode = curCode;
        codeIdx = (codeIdx + 1) % codes.length;
        curCode = codes[codeIdx];
        rollElapsed = 0;
        for (let i = 0; i < 6; i++) {
          cols[i].oldEl.textContent = prevCode[i];
          cols[i].newEl.textContent = curCode[i];
        }
      }

      pill.addEventListener('click', () => {
        idle.markInput();
        timer = 0.25;
        rollToNext();
      });

      const CIRC = 131.95;
      FORMA.createLoop(({ dt }) => {
        const period = Math.max(2.0, Number(FORMA.params.cycleSeconds) || 3.1);
        const warn = Number(FORMA.params.warnRatio) || 0.2;
        const accent = String(FORMA.params.accent || '#38bdf8');

        timer += dt;
        if (timer >= period) {
          timer = timer % period;
          rollToNext();
        }
        rollElapsed += dt;

        const remRatio = FORMA.clamp(1 - timer / period, 0, 1);
        const displaySec = Math.max(1, Math.ceil(remRatio * 30));
        secEl.textContent = String(displaySec).padStart(2, '0');
        arc.style.strokeDashoffset = (CIRC * (1 - remRatio)).toFixed(2);
        arc.setAttribute('stroke', remRatio < warn ? '#7dd3fc' : accent);

        for (let i = 0; i < 6; i++) {
          const local = FORMA.clamp((rollElapsed - i * 0.05) / 0.32, 0, 1);
          const e = 1 - Math.pow(1 - local, 3);
          cols[i].oldEl.style.transform = 'translate3d(0, ' + (-e * 38).toFixed(2) + 'px, 0)';
          cols[i].oldEl.style.opacity = (1 - e).toFixed(3);
          cols[i].newEl.style.transform = 'translate3d(0, ' + ((1 - e) * 38).toFixed(2) + 'px, 0)';
          cols[i].newEl.style.opacity = e.toFixed(3);
        }
      });
    `,
  },

  // 311. Optical Iris Password Peeker
  {
    slug: 'motion-password-peeker',
    section: 'motion',
    group: 'forms-auth',
    titleZh: '光学虹膜密码视窗',
    titleEn: 'Optical Iris Password Peeker',
    summaryZh: '暗黑曜石单条密码胶囊，右侧虹膜眼键触发一道冰蓝光幕从左至右逐字扫开掩码圆点并显露密钥，回扫即可瞬间加密隐藏。',
    summaryEn: 'Sleek dark obsidian password bar whose right eye toggle sweeps a luminous cyan optical light curtain across masked bullets to reveal or hide characters.',
    tags: ['微交互', '暗黑质感', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'beamStiffness', labelZh: '光束刚度', labelEn: 'Beam Stiffness', type: 'range', defaultValue: 90, min: 45, max: 220, step: 15 },
      { key: 'secretText', labelZh: '演示密码', labelEn: 'Secret Text', type: 'text', defaultValue: 'DG-9482-X7' },
      { key: 'accent', labelZh: '光学扫描色', labelEn: 'Beam Color', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="pp-wrap" id="ppWrap">
        <div class="pp-ambient" id="ppAmbient"></div>
        <div class="pp-bar" id="ppBar">
          <div class="pp-lock" id="ppLock" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
              <rect x="4" y="11" width="16" height="10" rx="2.5"></rect>
              <path d="M8 11V7a4 4 0 0 1 8 0v4"></path>
            </svg>
          </div>
          <div class="pp-window" id="ppWindow">
            <div class="pp-layer pp-mask" id="ppMask"></div>
            <div class="pp-layer pp-plain mono" id="ppPlain"></div>
            <div class="pp-beam" id="ppBeam"></div>
          </div>
          <button class="pp-eye" id="ppEye" type="button" aria-label="Toggle visibility">
            <svg class="pp-eye-open" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z"/>
              <circle cx="12" cy="12" r="2.8"/>
            </svg>
            <svg class="pp-eye-shut" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c6.5 0 10 8 10 8a18.5 18.5 0 0 1-2.16 3.19"/>
              <path d="M6.61 6.61A13.5 13.5 0 0 0 2 12s3.5 8 10 8a9.74 9.74 0 0 0 5.39-1.61"/>
              <line x1="2" y1="2" x2="22" y2="22"/>
            </svg>
          </button>
        </div>
      </div>
    `,
    css: `
      .pp-wrap {
        position: relative;
        padding: 30px 20px;
      }
      .pp-ambient {
        position: absolute;
        top: 12px;
        bottom: 12px;
        left: 20px;
        width: 110px;
        border-radius: 999px;
        background: radial-gradient(circle at center, color-mix(in srgb, var(--accent) 34%, transparent) 0%, transparent 72%);
        filter: blur(22px);
        pointer-events: none;
        will-change: transform, opacity;
      }
      .pp-bar {
        position: relative;
        width: 424px;
        max-width: calc(100vw - 44px);
        height: 58px;
        padding: 0 9px 0 18px;
        border-radius: 17px;
        background: linear-gradient(180deg, rgba(24, 30, 42, 0.94), rgba(11, 14, 21, 0.98));
        border: 1px solid rgba(148, 184, 224, 0.16);
        box-shadow:
          0 24px 56px rgba(0, 0, 0, 0.68),
          inset 0 1px 0 rgba(255, 255, 255, 0.11);
        display: flex;
        align-items: center;
        gap: 14px;
      }
      .pp-lock {
        color: rgba(148, 184, 224, 0.6);
        display: flex;
        align-items: center;
        flex-shrink: 0;
        transition: color 240ms ease;
      }
      .pp-lock.lit { color: #bae6fd; }
      .pp-window {
        position: relative;
        flex: 1;
        height: 100%;
        overflow: hidden;
      }
      .pp-layer {
        position: absolute;
        inset: 0;
        display: grid;
        grid-auto-flow: column;
        grid-auto-columns: 1fr;
        align-items: center;
        text-align: center;
      }
      .pp-dot-cell {
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .pp-dot-cell i {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: #dbeafe;
        opacity: 0.88;
      }
      .pp-char-cell {
        font-size: 16px;
        font-weight: 700;
        color: #f0f9ff;
        text-shadow: 0 0 10px color-mix(in srgb, var(--accent) 45%, transparent);
      }
      .pp-beam {
        position: absolute;
        top: 0;
        bottom: 0;
        left: -26px;
        width: 52px;
        background: linear-gradient(90deg, transparent 0%, color-mix(in srgb, var(--accent) 42%, transparent) 44%, #e0f2fe 50%, color-mix(in srgb, var(--accent) 42%, transparent) 56%, transparent 100%);
        pointer-events: none;
        will-change: transform, opacity;
      }
      .pp-eye {
        width: 40px;
        height: 36px;
        border-radius: 11px;
        border: 1px solid rgba(148, 184, 224, 0.18);
        background: rgba(18, 24, 34, 0.9);
        color: rgba(148, 163, 184, 0.72);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        flex-shrink: 0;
        transition: all 220ms ease;
      }
      .pp-eye.open {
        color: #bae6fd;
        border-color: color-mix(in srgb, var(--accent) 55%, transparent);
        background: color-mix(in srgb, var(--accent) 16%, rgba(18, 24, 34, 0.95));
        box-shadow: 0 0 14px color-mix(in srgb, var(--accent) 30%, transparent);
      }
      .pp-eye .pp-eye-open { display: none; }
      .pp-eye .pp-eye-shut { display: block; }
      .pp-eye.open .pp-eye-open { display: block; }
      .pp-eye.open .pp-eye-shut { display: none; }
    `,
    js: `
      const wrap = document.getElementById('ppWrap');
      const ambientEl = document.getElementById('ppAmbient');
      const lockEl = document.getElementById('ppLock');
      const win = document.getElementById('ppWindow');
      const maskEl = document.getElementById('ppMask');
      const plainEl = document.getElementById('ppPlain');
      const beamEl = document.getElementById('ppBeam');
      const eyeBtn = document.getElementById('ppEye');

      const idle = FORMA.createIdleController(wrap, 2800);
      let open = false;
      let revealPos = 0;

      function syncSecret() {
        const s = String(FORMA.params.secretText || 'DG-9482-X7').slice(0, 14);
        maskEl.textContent = '';
        plainEl.textContent = '';
        for (let i = 0; i < s.length; i++) {
          const d = document.createElement('span');
          d.className = 'pp-dot-cell';
          d.innerHTML = '<i></i>';
          maskEl.appendChild(d);

          const c = document.createElement('span');
          c.className = 'pp-char-cell';
          c.textContent = s[i];
          plainEl.appendChild(c);
        }
      }

      function setOpen(next) {
        open = next;
        eyeBtn.classList.toggle('open', open);
        lockEl.classList.toggle('lit', open);
      }

      eyeBtn.addEventListener('click', () => { idle.markInput(); setOpen(!open); });
      FORMA.onUpdate(syncSecret);
      syncSecret();

      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        const speedFactor = (Number(FORMA.params.beamStiffness) || 90) / 90;

        if (idle.idle) {
          // 4.2s loop: 0..0.55s masked, 0.55..1.65s sweep open (mid-sweep at 1.30s), 1.65..2.55s hold open (at 2.15s), 2.55..3.55s sweep closed (mid-sweep at 3.00s)
          const mod = (t * speedFactor) % 4.2;
          if (mod < 0.55) {
            setOpen(false);
            revealPos = 0;
          } else if (mod < 1.65) {
            setOpen(true);
            revealPos = FORMA.smoothstep(0.55, 1.65, mod);
          } else if (mod < 2.55) {
            setOpen(true);
            revealPos = 1;
          } else if (mod < 3.55) {
            setOpen(false);
            revealPos = 1 - FORMA.smoothstep(2.55, 3.55, mod);
          } else {
            setOpen(false);
            revealPos = 0;
          }
        } else {
          const target = open ? 1 : 0;
          const step = dt * 1.1 * speedFactor;
          if (revealPos < target) revealPos = Math.min(target, revealPos + step);
          else if (revealPos > target) revealPos = Math.max(target, revealPos - step);
        }

        const r = FORMA.clamp(revealPos, 0, 1);
        const pct = (r * 100).toFixed(2);
        plainEl.style.clipPath = 'inset(0 ' + (100 - r * 100).toFixed(2) + '% 0 0)';
        maskEl.style.clipPath = 'inset(0 0 0 ' + pct + '%)';

        const w = win.clientWidth || 310;
        const bx = r * w;
        beamEl.style.transform = 'translate3d(' + bx.toFixed(2) + 'px, 0, 0)';
        const activeSweep = Math.sin(r * Math.PI);
        beamEl.style.opacity = Math.min(1, activeSweep * 2.2).toFixed(3);

        ambientEl.style.transform = 'translate3d(' + (bx * 0.92).toFixed(1) + 'px, 0, 0)';
        ambientEl.style.opacity = (0.28 + activeSweep * 0.72).toFixed(3);
      });
    `,
  },

  // 312. Elastic Pill Combobox
  {
    slug: 'motion-pill-combobox',
    section: 'motion',
    group: 'forms-auth',
    titleZh: '弹性胶囊下拉选择器',
    titleEn: 'Elastic Pill Combobox',
    summaryZh: '暗黑曜石下拉胶囊选择器，展开后内置冰蓝左竖条指示器与玻璃高亮底板沿弹簧轨迹顺滑切换选项并点亮右侧对勾。',
    summaryEn: 'Dark obsidian pill combobox expanding smoothly with a spring-gliding ice-blue selection bar and crisp checkmark confirmation.',
    tags: ['微交互', '暗黑质感', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'openStiffness', labelZh: '展开刚度', labelEn: 'Expand Stiffness', type: 'range', defaultValue: 260, min: 140, max: 420, step: 20 },
      { key: 'cycleSpeed', labelZh: '演示节奏', labelEn: 'Cycle Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1, unit: 'x' },
      { key: 'accent', labelZh: '选中高亮', labelEn: 'Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="cb-wrap" id="cbWrap">
        <button class="cb-trigger" id="cbTrigger" type="button">
          <span class="cb-dot"></span>
          <span class="cb-val" id="cbVal">Starter</span>
          <span class="cb-tag" id="cbTag">Core</span>
          <svg class="cb-chev" id="cbChev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>
        <div class="cb-menu" id="cbMenu">
          <div class="cb-list" id="cbList">
            <div class="cb-hl" id="cbHl"></div>
          </div>
        </div>
      </div>
    `,
    css: `
      .cb-wrap {
        width: 348px;
        max-width: calc(100vw - 44px);
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .cb-trigger {
        width: 100%;
        height: 48px;
        padding: 0 16px;
        border-radius: 14px;
        border: 1px solid rgba(148, 184, 224, 0.18);
        background: linear-gradient(180deg, rgba(26, 32, 44, 0.94), rgba(14, 18, 26, 0.98));
        color: #f8fafc;
        box-shadow:
          0 16px 38px rgba(0, 0, 0, 0.55),
          inset 0 1px 0 rgba(255, 255, 255, 0.10);
        display: flex;
        align-items: center;
        gap: 10px;
        cursor: pointer;
        transition: border-color 220ms ease, box-shadow 220ms ease;
      }
      .cb-trigger.open {
        border-color: color-mix(in srgb, var(--accent) 48%, transparent);
        box-shadow:
          0 16px 38px rgba(0, 0, 0, 0.55),
          0 0 18px color-mix(in srgb, var(--accent) 18%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.12);
      }
      .cb-dot {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: var(--accent);
        box-shadow: 0 0 8px var(--accent);
        flex-shrink: 0;
      }
      .cb-val { font-size: 13.5px; font-weight: 600; flex: 1; text-align: left; }
      .cb-tag { font-size: 11px; color: rgba(148, 163, 184, 0.7); }
      .cb-chev { color: rgba(148, 163, 184, 0.8); will-change: transform; flex-shrink: 0; }
      .cb-menu {
        height: 0;
        overflow: hidden;
        border-radius: 16px;
        background: linear-gradient(180deg, rgba(20, 26, 36, 0.96), rgba(11, 15, 22, 0.99));
        border: 1px solid rgba(148, 184, 224, 0.14);
        box-shadow:
          0 24px 54px rgba(0, 0, 0, 0.68),
          inset 0 1px 0 rgba(255, 255, 255, 0.08);
        will-change: height, opacity;
      }
      .cb-list {
        position: relative;
        padding: 7px;
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      .cb-hl {
        position: absolute;
        left: 7px;
        right: 7px;
        top: 7px;
        height: 38px;
        border-radius: 10px;
        background: linear-gradient(90deg, rgba(37, 99, 235, 0.24), rgba(15, 28, 52, 0.46));
        border: 1px solid color-mix(in srgb, var(--accent) 32%, transparent);
        box-shadow:
          0 0 14px color-mix(in srgb, var(--accent) 14%, transparent),
          inset 0 1px 0 rgba(186, 230, 253, 0.12);
        pointer-events: none;
        will-change: transform;
      }
      .cb-hl::before {
        content: '';
        position: absolute;
        left: 4px;
        top: 8px;
        bottom: 8px;
        width: 2.5px;
        border-radius: 99px;
        background: #7dd3fc;
        box-shadow: 0 0 8px var(--accent);
      }
      .cb-opt {
        position: relative;
        z-index: 2;
        width: 100%;
        height: 38px;
        border: 0;
        background: transparent;
        color: rgba(148, 163, 184, 0.78);
        padding: 0 12px 0 14px;
        border-radius: 10px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 13px;
        font-weight: 500;
        cursor: pointer;
        transition: color 180ms ease;
      }
      .cb-opt.active { color: #f8fafc; font-weight: 600; }
      .cb-opt-left {
        display: flex;
        align-items: center;
        gap: 9px;
      }
      .cb-opt-dot {
        width: 4.5px;
        height: 4.5px;
        border-radius: 50%;
        background: rgba(148, 163, 184, 0.35);
        transition: background 180ms ease, box-shadow 180ms ease;
      }
      .cb-opt.active .cb-opt-dot {
        background: #7dd3fc;
        box-shadow: 0 0 8px var(--accent);
      }
      .cb-opt-right {
        font-size: 11px;
        color: rgba(148, 163, 184, 0.56);
      }
      .cb-opt.active .cb-opt-right {
        color: #7dd3fc;
        font-weight: 700;
      }
    `,
    js: `
      const wrap = document.getElementById('cbWrap');
      const trigger = document.getElementById('cbTrigger');
      const valEl = document.getElementById('cbVal');
      const tagEl = document.getElementById('cbTag');
      const chev = document.getElementById('cbChev');
      const menu = document.getElementById('cbMenu');
      const listEl = document.getElementById('cbList');
      const hlEl = document.getElementById('cbHl');

      const items = [
        { name: 'Starter', tag: 'Core' },
        { name: 'Pro Studio', tag: 'Active' },
        { name: 'Enterprise', tag: 'Scale' },
        { name: 'Custom', tag: 'API' }
      ];

      let activeIdx = 0;
      let isOpen = false;
      const openSpring = new FORMA.Spring(0, { stiffness: 260, damping: 24 });
      const hlSpring = new FORMA.Spring(0, { stiffness: 300, damping: 24 });
      const idle = FORMA.createIdleController(wrap, 2800);

      const optEls = items.map((it, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'cb-opt';
        b.addEventListener('click', () => {
          idle.markInput();
          select(i, true);
        });
        listEl.appendChild(b);
        return b;
      });

      function select(i, showCheck) {
        activeIdx = i;
        hlSpring.stiffness = Number(FORMA.params.openStiffness) || 260;
        hlSpring.set(i);
        valEl.textContent = items[i].name;
        tagEl.textContent = items[i].tag;
        optEls.forEach((b, bi) => {
          const isAct = bi === i;
          b.classList.toggle('active', isAct);
          const rightTxt = isAct && showCheck ? '✓' : items[bi].tag;
          b.innerHTML = '<span class="cb-opt-left"><i class="cb-opt-dot"></i><span>' + items[bi].name + '</span></span><span class="cb-opt-right">' + rightTxt + '</span>';
        });
      }

      function setOpen(next) {
        isOpen = next;
        trigger.classList.toggle('open', isOpen);
        openSpring.stiffness = Number(FORMA.params.openStiffness) || 260;
        openSpring.set(isOpen ? 1 : 0);
      }

      trigger.addEventListener('click', () => { idle.markInput(); setOpen(!isOpen); });
      select(0, false);

      let lastPhase = -1;
      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        const spd = Number(FORMA.params.cycleSpeed) || 1.0;

        if (idle.idle) {
          // 5.0s loop: 0..1.15 closed, 1.15..2.25 open on Starter, 2.25..3.05 glide to Pro Studio, 3.05..4.5 confirmed Pro Studio ✓
          const mod = (t * spd) % 5.0;
          const phase = mod < 1.15 ? 0 : mod < 2.25 ? 1 : mod < 3.05 ? 2 : mod < 4.5 ? 3 : 4;
          if (phase !== lastPhase) {
            lastPhase = phase;
            if (phase === 0) { setOpen(false); select(0, false); }
            else if (phase === 1) { setOpen(true); select(0, false); }
            else if (phase === 2) { setOpen(true); select(1, false); }
            else if (phase === 3) { setOpen(true); select(1, true); }
            else { setOpen(false); select(1, true); }
          }
        }

        const o = FORMA.clamp(openSpring.step(dt), 0, 1);
        const hy = hlSpring.step(dt) * 42;
        menu.style.height = (o * 178).toFixed(2) + 'px';
        menu.style.opacity = o.toFixed(3);
        menu.style.borderWidth = o > 0.04 ? '1px' : '0px';
        chev.style.transform = 'rotate(' + (o * 180).toFixed(1) + 'deg)';
        hlEl.style.transform = 'translate3d(0, ' + hy.toFixed(2) + 'px, 0)';
      });
    `,
  },

  // 313. Mini Date Range Picker
  {
    slug: 'motion-date-pill-picker',
    section: 'motion',
    group: 'forms-auth',
    titleZh: '微型日历区间选择器',
    titleEn: 'Mini Date Range Picker',
    summaryZh: '极简白瓷三周日历区间选择器，支持跨周连续天蓝高亮胶囊带铺展、起止端点蓝色圆钮弹跳与天数徽章实时更新。',
    summaryEn: 'Clean white 3-week date range picker with multi-row sapphire selection bands, spring-popping endpoints, and live day-count pill.',
    tags: ['微交互', '弹簧动画', '卡片', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'cycleSpeed', labelZh: '演示节奏', labelEn: 'Cycle Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1, unit: 'x' },
      { key: 'popStiffness', labelZh: '端点弹性', labelEn: 'Pop Stiffness', type: 'range', defaultValue: 340, min: 180, max: 520, step: 20 },
      { key: 'accent', labelZh: '区间高亮色', labelEn: 'Range Color', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
      <div class="dp-card" id="dpCard">
        <div class="dp-head">
          <div class="dp-title-row">
            <span class="dp-month">December 2026</span>
            <span class="dp-dur mono" id="dpDur">6d</span>
          </div>
          <div class="dp-nav">
            <button class="dp-nav-btn" id="dpPrev" type="button" aria-label="Previous">‹</button>
            <button class="dp-nav-btn" id="dpNext" type="button" aria-label="Next">›</button>
          </div>
        </div>
        <div class="dp-days">
          <span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span>
        </div>
        <div class="dp-grid" id="dpGrid"></div>
      </div>
    `,
    css: `
      .dp-card {
        width: 364px;
        max-width: calc(100vw - 44px);
        padding: 18px 20px 20px;
        border-radius: 22px;
        background: #ffffff;
        border: 1px solid rgba(15, 23, 42, 0.07);
        box-shadow:
          0 18px 46px rgba(15, 23, 42, 0.07),
          0 2px 6px rgba(15, 23, 42, 0.03);
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      [data-theme="dark"] .dp-card {
        background: rgba(24, 28, 38, 0.95);
        border-color: rgba(255, 255, 255, 0.11);
        box-shadow: 0 22px 48px rgba(0, 0, 0, 0.5);
      }
      .dp-head {
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      .dp-title-row {
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .dp-month {
        font-size: 14.5px;
        font-weight: 700;
        color: #0f172a;
        letter-spacing: -0.01em;
      }
      [data-theme="dark"] .dp-month { color: #f8fafc; }
      .dp-dur {
        font-size: 10.5px;
        font-weight: 700;
        color: var(--accent);
        padding: 2px 7px;
        border-radius: 999px;
        background: color-mix(in srgb, var(--accent) 11%, transparent);
      }
      .dp-nav {
        display: flex;
        gap: 6px;
      }
      .dp-nav-btn {
        width: 24px;
        height: 24px;
        border-radius: 50%;
        border: 0;
        background: transparent;
        color: rgba(100, 116, 139, 0.8);
        font-size: 16px;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .dp-days {
        display: grid;
        grid-template-columns: repeat(7, 1fr);
        text-align: center;
        font-size: 10px;
        font-weight: 600;
        color: rgba(148, 163, 184, 0.9);
      }
      .dp-grid {
        display: grid;
        grid-template-columns: repeat(7, 1fr);
        row-gap: 6px;
      }
      .dp-cell {
        position: relative;
        height: 36px;
        border: 0;
        background: transparent;
        color: #1e293b;
        font-size: 12.5px;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: background 180ms ease;
      }
      [data-theme="dark"] .dp-cell { color: #e2e8f0; }
      .dp-cell.in-range {
        background: color-mix(in srgb, var(--accent) 12%, transparent);
        color: var(--accent);
      }
      .dp-cell.round-l { border-top-left-radius: 999px; border-bottom-left-radius: 999px; }
      .dp-cell.round-r { border-top-right-radius: 999px; border-bottom-right-radius: 999px; }
      .dp-cell span {
        width: 32px;
        height: 32px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        will-change: transform;
        transition: background 180ms ease, color 180ms ease, box-shadow 200ms ease;
      }
      .dp-cell.endpoint span {
        background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 85%, #60a5fa), var(--accent));
        color: #ffffff;
        box-shadow: 0 5px 14px color-mix(in srgb, var(--accent) 40%, transparent);
      }
    `,
    js: `
      const card = document.getElementById('dpCard');
      const grid = document.getElementById('dpGrid');
      const durEl = document.getElementById('dpDur');
      const prevBtn = document.getElementById('dpPrev');
      const nextBtn = document.getElementById('dpNext');

      const cells = [];
      const springs = [];
      for (let i = 0; i < 21; i++) {
        const day = i + 1;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'dp-cell';
        const sp = document.createElement('span');
        sp.textContent = String(day);
        btn.appendChild(sp);
        grid.appendChild(btn);
        cells.push({ btn, sp, day, col: i % 7 });
        springs.push(new FORMA.Spring(1, { stiffness: 340, damping: 16 }));
      }

      const idle = FORMA.createIdleController(card, 2800);
      let sDay = 8, eDay = 13;
      let pickingEnd = false;

      function applyRange(a, b) {
        sDay = Math.min(a, b);
        eDay = Math.max(a, b);
        const st = Number(FORMA.params.popStiffness) || 340;
        cells.forEach((c, i) => {
          const inR = c.day >= sDay && c.day <= eDay;
          const isS = c.day === sDay;
          const isE = c.day === eDay;
          const roundL = isS || (inR && c.col === 0);
          const roundR = isE || (inR && c.col === 6);
          c.btn.className = 'dp-cell'
            + (inR ? ' in-range' : '')
            + (roundL ? ' round-l' : '')
            + (roundR ? ' round-r' : '')
            + (isS || isE ? ' endpoint' : '');
          if (isS || isE) {
            springs[i].stiffness = st;
            springs[i].snap(0.76);
            springs[i].set(1);
            springs[i].impulse(4.0);
          }
        });
        durEl.textContent = (eDay - sDay + 1) + 'd';
      }

      cells.forEach((c) => {
        c.btn.addEventListener('click', () => {
          idle.markInput();
          if (!pickingEnd) {
            sDay = c.day;
            eDay = c.day;
            pickingEnd = true;
            applyRange(sDay, eDay);
          } else {
            pickingEnd = false;
            applyRange(sDay, c.day);
          }
        });
      });

      const demoRanges = [[8, 13], [9, 14], [12, 19]];
      let rangePreset = 0;
      prevBtn.addEventListener('click', () => {
        idle.markInput();
        rangePreset = (rangePreset + demoRanges.length - 1) % demoRanges.length;
        applyRange(demoRanges[rangePreset][0], demoRanges[rangePreset][1]);
      });
      nextBtn.addEventListener('click', () => {
        idle.markInput();
        rangePreset = (rangePreset + 1) % demoRanges.length;
        applyRange(demoRanges[rangePreset][0], demoRanges[rangePreset][1]);
      });

      applyRange(8, 13);
      let lastDemo = 0;

      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        const spd = Number(FORMA.params.cycleSpeed) || 1.0;
        if (idle.idle) {
          // 0..0.95s [8,13], 0.95..2.55s [9,14], 2.55..4.15s [12,19]
          const mod = (t * spd) % 4.3;
          const idx = mod < 0.95 ? 0 : mod < 2.55 ? 1 : 2;
          if (idx !== lastDemo) {
            lastDemo = idx;
            applyRange(demoRanges[idx][0], demoRanges[idx][1]);
          }
        }
        for (let i = 0; i < cells.length; i++) {
          cells[i].sp.style.transform = 'scale(' + springs[i].step(dt).toFixed(3) + ')';
        }
      });
    `,
  },

  // 314. Weekly Magnetic Calendar Strip
  {
    slug: 'motion-mini-calendar-strip',
    section: 'motion',
    group: 'forms-auth',
    titleZh: '周历磁吸切换条',
    titleEn: 'Weekly Magnetic Calendar Strip',
    summaryZh: '悬浮白瓷七日横向周历胶囊条，高亮钴蓝日期块沿阻尼弹簧磁吸滑行并联动底部日程微点反白。',
    summaryEn: 'Floating white 7-day calendar strip with a spring-gliding cobalt active day pill and subtle daily event indicator dots.',
    tags: ['微交互', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'glideStiffness', labelZh: '滑行刚度', labelEn: 'Glide Stiffness', type: 'range', defaultValue: 280, min: 140, max: 480, step: 20 },
      { key: 'cycleSpeed', labelZh: '演示节奏', labelEn: 'Cycle Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1, unit: 'x' },
      { key: 'accent', labelZh: '选中日期色', labelEn: 'Active Color', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
      <div class="mc-strip" id="mcStrip">
        <div class="mc-pill" id="mcPill"></div>
      </div>
    `,
    css: `
      .mc-strip {
        position: relative;
        width: 432px;
        max-width: calc(100vw - 44px);
        padding: 7px 8px;
        border-radius: 22px;
        background: #ffffff;
        border: 1px solid rgba(15, 23, 42, 0.07);
        box-shadow:
          0 16px 40px rgba(15, 23, 42, 0.07),
          0 2px 6px rgba(15, 23, 42, 0.03);
        display: grid;
        grid-template-columns: repeat(7, 1fr);
      }
      [data-theme="dark"] .mc-strip {
        background: rgba(24, 28, 38, 0.94);
        border-color: rgba(255, 255, 255, 0.11);
        box-shadow: 0 22px 48px rgba(0, 0, 0, 0.5);
      }
      .mc-pill {
        position: absolute;
        top: 6px;
        left: 8px;
        height: calc(100% - 12px);
        border-radius: 15px;
        background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 85%, #60a5fa), var(--accent));
        box-shadow: 0 8px 20px color-mix(in srgb, var(--accent) 38%, transparent);
        pointer-events: none;
        will-change: transform;
      }
      .mc-day {
        position: relative;
        z-index: 2;
        border: 0;
        background: transparent;
        padding: 9px 0 8px;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 4px;
        color: #0f172a;
        cursor: pointer;
        transition: color 200ms ease;
      }
      [data-theme="dark"] .mc-day { color: #e2e8f0; }
      .mc-day.active { color: #ffffff; }
      .mc-wk {
        font-size: 9px;
        font-weight: 700;
        letter-spacing: 0.06em;
        color: rgba(148, 163, 184, 0.9);
        transition: color 200ms ease;
      }
      .mc-day.active .mc-wk { color: rgba(224, 242, 254, 0.92); }
      .mc-num {
        font-size: 16px;
        font-weight: 700;
        font-variant-numeric: tabular-nums;
      }
      .mc-dots {
        height: 4px;
        display: flex;
        align-items: center;
        gap: 3px;
      }
      .mc-dots i {
        width: 3.5px;
        height: 3.5px;
        border-radius: 50%;
        background: color-mix(in srgb, var(--accent) 45%, #93c5fd);
        transition: background 200ms ease;
      }
      .mc-day.active .mc-dots i { background: rgba(255, 255, 255, 0.9); }
    `,
    js: `
      const strip = document.getElementById('mcStrip');
      const pill = document.getElementById('mcPill');

      const days = [
        { wk: 'MON', n: '08', dots: 1 },
        { wk: 'TUE', n: '09', dots: 0 },
        { wk: 'WED', n: '10', dots: 2 },
        { wk: 'THU', n: '11', dots: 1 },
        { wk: 'FRI', n: '12', dots: 2 },
        { wk: 'SAT', n: '13', dots: 0 },
        { wk: 'SUN', n: '14', dots: 1 }
      ];

      const btns = days.map((d, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'mc-day';
        let dotHtml = '';
        for (let k = 0; k < d.dots; k++) dotHtml += '<i></i>';
        b.innerHTML = '<span class="mc-wk">' + d.wk + '</span><span class="mc-num">' + d.n + '</span><span class="mc-dots">' + dotHtml + '</span>';
        b.addEventListener('click', () => {
          idle.markInput();
          pick(i === activeDay ? (i + 1) % days.length : i);
        });
        strip.appendChild(b);
        return b;
      });

      const idle = FORMA.createIdleController(strip, 2600);
      const slide = new FORMA.Spring(2, { stiffness: 280, damping: 23 });
      let activeDay = 2;
      let lastDemo = 0;

      function pick(i) {
        activeDay = i;
        slide.stiffness = Number(FORMA.params.glideStiffness) || 280;
        slide.set(i);
        btns.forEach((b, bi) => b.classList.toggle('active', bi === i));
      }
      pick(2);

      const demoOrder = [2, 3, 5, 4, 1];
      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        const spd = Number(FORMA.params.cycleSpeed) || 1.0;
        if (idle.idle) {
          // 0..0.7s WED 10, 0.7..2.3s THU 11, 2.3..3.15s SAT 13, 3.15..3.9s FRI 12, 3.9..4.6s TUE 09
          const mod = (t * spd) % 4.6;
          const idx = mod < 0.7 ? 0 : mod < 2.3 ? 1 : mod < 3.15 ? 2 : mod < 3.9 ? 3 : 4;
          if (idx !== lastDemo) {
            lastDemo = idx;
            pick(demoOrder[idx]);
          }
        }
        const sv = slide.step(dt);
        const colW = ((strip.clientWidth || 432) - 16) / 7;
        const pad = 4;
        pill.style.width = (colW - pad * 2).toFixed(2) + 'px';
        pill.style.transform = 'translate3d(' + (sv * colW + pad).toFixed(2) + 'px, 0, 0)';
      });
    `,
  },

  // 315. Spring Filter Chip Strip
  {
    slug: 'motion-filter-chip-scroll',
    section: 'motion',
    group: 'forms-auth',
    titleZh: '多选筛选标签弹簧条',
    titleEn: 'Spring Filter Chip Strip',
    summaryZh: '暗黑曜石多选筛选胶囊条，点击或演示切换时冰蓝圆形对勾平滑展开并绽放发光蓝玻璃质感，未选中态低调隐入暗影。',
    summaryEn: 'Dark obsidian multi-select filter chips expanding a crisp circular ice-blue checkmark and luminous sapphire glass aura on activation.',
    tags: ['微交互', '暗黑质感', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'popStiffness', labelZh: '胶囊弹性', labelEn: 'Chip Bounce', type: 'range', defaultValue: 340, min: 180, max: 520, step: 20 },
      { key: 'cycleSpeed', labelZh: '演示节奏', labelEn: 'Cycle Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1, unit: 'x' },
      { key: 'accent', labelZh: '激活高亮色', labelEn: 'Active Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="fc-row" id="fcRow"></div>
    `,
    css: `
      .fc-row {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-wrap: wrap;
        gap: 12px;
        padding: 20px;
      }
      .fc-chip {
        position: relative;
        height: 44px;
        padding: 0 18px;
        border-radius: 999px;
        border: 1px solid rgba(148, 184, 224, 0.14);
        background: linear-gradient(180deg, rgba(24, 30, 42, 0.9), rgba(14, 18, 26, 0.95));
        color: rgba(148, 163, 184, 0.78);
        font-size: 13.5px;
        font-weight: 600;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 0;
        will-change: transform;
        transition: background 240ms ease, color 220ms ease, border-color 240ms ease, box-shadow 260ms ease, padding 220ms ease;
      }
      .fc-chip.on {
        padding: 0 18px 0 13px;
        background: linear-gradient(180deg, rgba(30, 58, 128, 0.50), rgba(13, 23, 46, 0.90));
        border-color: color-mix(in srgb, var(--accent) 56%, rgba(147, 197, 253, 0.36));
        color: #f0f9ff;
        box-shadow:
          0 0 26px rgba(37, 99, 235, 0.38),
          0 0 14px color-mix(in srgb, var(--accent) 26%, transparent),
          inset 0 1px 0 rgba(186, 230, 253, 0.30);
      }
      .fc-chk {
        width: 0;
        height: 15px;
        margin-right: 0;
        border-radius: 50%;
        background: color-mix(in srgb, var(--accent) 16%, rgba(15, 23, 42, 0.55));
        border: 1px solid color-mix(in srgb, var(--accent) 58%, #bae6fd);
        color: #7dd3fc;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        opacity: 0;
        transform: scale(0.4);
        transition: width 220ms cubic-bezier(0.22, 1.3, 0.36, 1), margin-right 220ms ease, opacity 180ms ease, transform 220ms cubic-bezier(0.22, 1.3, 0.36, 1);
      }
      .fc-chip.on .fc-chk {
        width: 15px;
        margin-right: 7px;
        opacity: 1;
        transform: scale(1);
      }
    `,
    js: `
      const row = document.getElementById('fcRow');

      const items = [
        { label: 'WebGL', on: true },
        { label: 'Spring', on: false },
        { label: 'Optics', on: false },
        { label: 'Cards', on: false }
      ];

      const idle = FORMA.createIdleController(row, 2600);
      const springs = items.map(() => new FORMA.Spring(1, { stiffness: 340, damping: 16 }));

      const btns = items.map((it, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'fc-chip' + (it.on ? ' on' : '');
        b.innerHTML = '<span class="fc-chk"><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l4 4L19 7"/></svg></span><span>' + it.label + '</span>';
        b.addEventListener('click', () => { idle.markInput(); setChip(i, !items[i].on); });
        row.appendChild(b);
        return b;
      });

      function setChip(i, next) {
        if (items[i].on === next) return;
        items[i].on = next;
        btns[i].classList.toggle('on', next);
        springs[i].stiffness = Number(FORMA.params.popStiffness) || 340;
        springs[i].snap(0.88);
        springs[i].set(1);
        springs[i].impulse(3.6);
      }

      function applyMask(mask) {
        for (let i = 0; i < 4; i++) setChip(i, mask[i]);
      }

      // Demo progression matching ref: [T,F,F,F] -> [T,F,T,F] -> [T,T,T,F] -> [F,T,T,T] -> [F,F,F,T]
      const states = [
        [true, false, false, false],
        [true, false, true, false],
        [true, true, true, false],
        [false, true, true, true],
        [false, false, false, true]
      ];
      let lastStep = 0;

      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        const spd = Number(FORMA.params.cycleSpeed) || 1.0;
        if (idle.idle) {
          const mod = (t * spd) % 5.4;
          const step = mod < 1.15 ? 0 : mod < 2.25 ? 1 : mod < 3.45 ? 2 : mod < 4.55 ? 3 : 4;
          if (step !== lastStep) {
            lastStep = step;
            applyMask(states[step]);
          }
        }
        for (let i = 0; i < btns.length; i++) {
          btns[i].style.transform = 'scale(' + springs[i].step(dt).toFixed(3) + ')';
        }
      });
    `,
  },

  // 316. Magnetic Star Rating Arc
  {
    slug: 'motion-star-rating-arc',
    section: 'motion',
    group: 'forms-auth',
    titleZh: '引力磁吸评分星轨',
    titleEn: 'Magnetic Star Rating Arc',
    summaryZh: '暗黑曜石横向玻璃评分胶囊，五颗冰蓝星辉在光标掠过或点击时受引力磁吸轻盈浮起并绽放蓝光波纹，右侧实时刷新分值。',
    summaryEn: 'Dark obsidian star-rating capsule lifting luminous ice-blue stars magnetically with radial sparkle rings and a live score pill.',
    tags: ['微交互', '暗黑质感', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'arcLift', labelZh: '磁吸浮起', labelEn: 'Magnetic Lift', type: 'range', defaultValue: 6, min: 2, max: 14, step: 1, unit: 'px' },
      { key: 'arcCurve', labelZh: '星轨弧度', labelEn: 'Arc Curvature', type: 'range', defaultValue: 4, min: 0, max: 14, step: 1, unit: 'px' },
      { key: 'accent', labelZh: '冰蓝星辉', labelEn: 'Star Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="sa-wrap" id="saWrap">
        <div class="sa-aura" id="saAura"></div>
        <div class="sa-bar" id="saBar">
          <div class="sa-stars" id="saArc">
            <canvas class="sa-spark" id="saSpark" width="270" height="76"></canvas>
          </div>
          <span class="sa-sep"></span>
          <div class="sa-score mono" id="saScore">5.0</div>
        </div>
      </div>
    `,
    css: `
      .sa-wrap {
        position: relative;
        padding: 28px 20px;
      }
      .sa-aura {
        position: absolute;
        top: 14px;
        bottom: 14px;
        left: 24px;
        width: 140px;
        border-radius: 999px;
        background: radial-gradient(circle at center, color-mix(in srgb, var(--accent) 30%, transparent) 0%, transparent 72%);
        filter: blur(22px);
        pointer-events: none;
        will-change: transform;
      }
      .sa-bar {
        position: relative;
        height: 68px;
        padding: 0 14px 0 18px;
        border-radius: 999px;
        background: linear-gradient(180deg, rgba(24, 30, 42, 0.94), rgba(11, 14, 21, 0.98));
        border: 1px solid rgba(148, 184, 224, 0.16);
        box-shadow:
          0 24px 54px rgba(0, 0, 0, 0.68),
          inset 0 1px 0 rgba(255, 255, 255, 0.11);
        display: flex;
        align-items: center;
        gap: 14px;
      }
      .sa-stars {
        position: relative;
        width: 248px;
        height: 68px;
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .sa-spark {
        position: absolute;
        left: -11px;
        top: -4px;
        width: 270px;
        height: 76px;
        pointer-events: none;
      }
      .sa-star {
        position: relative;
        z-index: 2;
        width: 42px;
        height: 42px;
        border: 0;
        background: transparent;
        padding: 0;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        will-change: transform;
      }
      .sa-star svg {
        width: 31px;
        height: 31px;
        transition: filter 220ms ease;
      }
      .sa-star path {
        fill: rgba(30, 38, 52, 0.9);
        stroke: rgba(148, 163, 184, 0.25);
        stroke-width: 1.4;
        transition: fill 200ms ease, stroke 200ms ease;
      }
      .sa-star.lit path {
        fill: url(#saStarGrad);
        stroke: #bae6fd;
      }
      .sa-star.lit svg {
        filter: drop-shadow(0 0 10px color-mix(in srgb, var(--accent) 72%, transparent));
      }
      .sa-sep {
        width: 1px;
        height: 26px;
        background: rgba(148, 184, 224, 0.14);
      }
      .sa-score {
        min-width: 52px;
        height: 34px;
        padding: 0 12px;
        border-radius: 999px;
        background: rgba(8, 12, 20, 0.72);
        border: 1px solid rgba(148, 184, 224, 0.14);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 13.5px;
        font-weight: 700;
        font-variant-numeric: tabular-nums;
        color: #f0f9ff;
      }
    `,
    js: `
      const wrap = document.getElementById('saWrap');
      const auraEl = document.getElementById('saAura');
      const arc = document.getElementById('saArc');
      const scoreEl = document.getElementById('saScore');
      const canvas = document.getElementById('saSpark');
      const ctx = canvas.getContext('2d');

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = 270 * dpr;
      canvas.height = 76 * dpr;
      ctx.scale(dpr, dpr);

      // Hidden shared SVG gradient definition for ice-blue metallic stars
      const defsSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      defsSvg.setAttribute('width', '0');
      defsSvg.setAttribute('height', '0');
      defsSvg.style.position = 'absolute';
      defsSvg.innerHTML = '<defs><linearGradient id="saStarGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f0f9ff"/><stop offset="48%" stop-color="#7dd3fc"/><stop offset="100%" stop-color="#2563eb"/></linearGradient></defs>';
      wrap.appendChild(defsSvg);

      const idle = FORMA.createIdleController(wrap, 2600);
      const liftSprings = [];
      const scaleSprings = [];
      const stars = [];

      let rating = 5;
      let hoverIdx = -1;
      let sparkAge = 0.08;
      let sparkX = 236;

      for (let i = 0; i < 5; i++) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'sa-star lit';
        b.innerHTML = '<svg viewBox="0 0 24 24"><path d="M12 2.4l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.3l-5.9 3.1 1.2-6.5-4.8-4.6 6.6-.9L12 2.4z"/></svg>';
        b.addEventListener('pointerenter', () => {
          idle.markInput();
          hoverIdx = i;
          updateLit(i + 1, false);
        });
        b.addEventListener('click', () => {
          idle.markInput();
          rating = i + 1;
          updateLit(rating, true);
          sparkX = 32 + i * 51;
          sparkAge = 0;
        });
        arc.appendChild(b);
        stars.push(b);
        liftSprings.push(new FORMA.Spring(0, { stiffness: 320, damping: 18 }));
        scaleSprings.push(new FORMA.Spring(1, { stiffness: 380, damping: 15 }));
      }

      arc.addEventListener('pointerleave', () => {
        hoverIdx = -1;
        updateLit(rating, false);
      });

      function updateLit(count, pop) {
        stars.forEach((s, i) => {
          const lit = i < count;
          s.classList.toggle('lit', lit);
          if (pop && lit) scaleSprings[i].impulse(2.6 + i * 0.4);
        });
        scoreEl.textContent = count.toFixed(1);
      }

      const demoSeq = [5, 4, 3, 1];
      let lastDemo = 0;
      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        const liftMax = Number(FORMA.params.arcLift) || 6;
        const curve = Number(FORMA.params.arcCurve) || 4;
        const accent = String(FORMA.params.accent || '#38bdf8');

        if (idle.idle) {
          // 0..0.95s 5.0, 0.95..2.55s 4.0, 2.55..3.5s 3.0, 3.5..4.4s 1.0
          const mod = t % 4.5;
          const step = mod < 0.95 ? 0 : mod < 2.55 ? 1 : mod < 3.5 ? 2 : 3;
          if (step !== lastDemo) {
            lastDemo = step;
            rating = demoSeq[step];
            updateLit(rating, true);
            sparkX = 32 + (rating - 1) * 51;
            sparkAge = 0;
          }
        }

        const focusIdx = hoverIdx >= 0 ? hoverIdx : (rating - 1);
        auraEl.style.transform = 'translate3d(' + (focusIdx * 42).toFixed(1) + 'px, 0, 0)';

        for (let i = 0; i < 5; i++) {
          const norm = (i - 2) / 2;
          const baseArcY = norm * norm * curve;
          const dist = Math.abs(i - focusIdx);
          const mag = Math.max(0, 1 - dist * 0.5) * liftMax;
          liftSprings[i].set(baseArcY - mag);
          const y = liftSprings[i].step(dt);
          const sc = scaleSprings[i].step(dt);
          stars[i].style.transform = 'translate3d(0, ' + y.toFixed(2) + 'px, 0) scale(' + sc.toFixed(3) + ')';
        }

        ctx.clearRect(0, 0, 270, 76);
        if (sparkAge < 0.85) {
          sparkAge += dt;
          const p = FORMA.clamp(sparkAge / 0.85, 0, 1);
          const ease = 1 - Math.pow(1 - p, 3);

          // Expanding soft ice-blue magnetic halo ring
          ctx.beginPath();
          ctx.arc(sparkX, 38, 12 + ease * 18, 0, Math.PI * 2);
          ctx.strokeStyle = accent;
          ctx.globalAlpha = (1 - p) * 0.52;
          ctx.lineWidth = 1.4;
          ctx.stroke();

          // Fine starlight sparkles
          for (let k = 0; k < 6; k++) {
            const a = (k / 6) * Math.PI * 2 + 0.3;
            const r1 = 11 + ease * 14;
            const r2 = 14 + ease * 22;
            ctx.beginPath();
            ctx.moveTo(sparkX + Math.cos(a) * r1, 38 + Math.sin(a) * r1);
            ctx.lineTo(sparkX + Math.cos(a) * r2, 38 + Math.sin(a) * r2);
            ctx.strokeStyle = '#bae6fd';
            ctx.globalAlpha = (1 - p) * 0.72;
            ctx.lineWidth = 1.4;
            ctx.lineCap = 'round';
            ctx.stroke();
          }
          ctx.globalAlpha = 1;
        }
      });
    `,
  },
];
