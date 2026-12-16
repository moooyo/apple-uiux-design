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
        <canvas class="lo-canvas" id="loCanvas"></canvas>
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
      [data-theme="light"] body, html[data-theme="light"] body {
        background: #f8f9fb;
      }
      .lo-wrap {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 36px 32px;
        outline: none;
      }
      .lo-canvas {
        position: absolute;
        inset: -110px;
        width: calc(100% + 220px);
        height: calc(100% + 220px);
        pointer-events: none;
        z-index: 1;
      }
      .lo-row {
        position: relative;
        z-index: 2;
        display: flex;
        align-items: center;
        gap: 11px;
      }
      .lo-dash {
        width: 14px;
        text-align: center;
        font-size: 20px;
        font-weight: 500;
        color: color-mix(in srgb, var(--ink) 28%, transparent);
        user-select: none;
        pointer-events: none;
      }
      .lo-halo {
        position: absolute;
        top: -3px;
        left: 0;
        height: calc(100% + 6px);
        border-radius: 17px;
        border: 2px solid color-mix(in srgb, var(--accent) 88%, #2563eb);
        background: color-mix(in srgb, var(--accent) 8%, transparent);
        box-shadow:
          0 0 0 4px color-mix(in srgb, var(--accent) 16%, transparent),
          0 10px 26px color-mix(in srgb, var(--accent) 26%, transparent);
        pointer-events: none;
        z-index: 4;
        transition: opacity 240ms ease;
        will-change: transform, width, opacity;
      }
      .lo-box {
        position: relative;
        z-index: 2;
        width: 58px;
        height: 70px;
        border-radius: 15px;
        background: rgba(255, 255, 255, 0.96);
        border: 1px solid rgba(15, 23, 42, 0.085);
        box-shadow:
          0 10px 24px rgba(15, 23, 42, 0.06),
          0 2px 5px rgba(15, 23, 42, 0.04),
          inset 0 1px 0 rgba(255, 255, 255, 0.98);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 26px;
        font-weight: 700;
        letter-spacing: -0.02em;
        color: #0f172a;
        cursor: pointer;
        transition: border-color 200ms ease, box-shadow 200ms ease, background 200ms ease;
        will-change: transform;
      }
      .lo-box.hovered {
        border-color: color-mix(in srgb, var(--accent) 52%, rgba(15, 23, 42, 0.12));
        box-shadow:
          0 14px 28px color-mix(in srgb, var(--accent) 18%, rgba(15, 23, 42, 0.08)),
          inset 0 1px 0 #ffffff;
      }
      [data-theme="dark"] .lo-box {
        background: rgba(24, 29, 39, 0.94);
        border-color: rgba(255, 255, 255, 0.12);
        color: #f8fafc;
        box-shadow: 0 12px 28px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255, 255, 255, 0.09);
      }
      .lo-box.empty::after {
        content: '';
        width: 5px;
        height: 5px;
        border-radius: 50%;
        background: rgba(148, 163, 184, 0.48);
      }
      .lo-box.caret::after {
        content: '';
        width: 2.2px;
        height: 26px;
        border-radius: 2px;
        background: color-mix(in srgb, var(--accent) 85%, #2563eb);
        box-shadow: 0 0 8px color-mix(in srgb, var(--accent) 55%, transparent);
        animation: loBlink 900ms ease-in-out infinite;
      }
      @keyframes loBlink {
        0%, 45% { opacity: 1; }
        55%, 100% { opacity: 0.14; }
      }
      .lo-box.verified {
        border-color: color-mix(in srgb, var(--accent) 34%, rgba(15, 23, 42, 0.08));
        background: rgba(255, 255, 255, 0.98);
        box-shadow:
          0 10px 24px color-mix(in srgb, var(--accent) 16%, rgba(15, 23, 42, 0.05)),
          0 2px 5px rgba(15, 23, 42, 0.04),
          inset 0 1px 0 rgba(255, 255, 255, 0.98);
      }
      [data-theme="dark"] .lo-box.verified {
        background: rgba(24, 32, 46, 0.95);
        border-color: color-mix(in srgb, var(--accent) 36%, rgba(255, 255, 255, 0.12));
      }
    `,
    js: `
      const wrap = document.getElementById('loWrap');
      const canvas = document.getElementById('loCanvas');
      const ctx = canvas.getContext('2d');
      const row = document.getElementById('loRow');
      const halo = document.getElementById('loHalo');
      const boxes = Array.from(row.querySelectorAll('.lo-box'));

      const demoCode = ['4', '8', '2', '9', '1', '6'];
      const vals = ['4', '8', '2', '', '', ''];
      let cursor = 3;
      let hoverIdx = -1;
      let pointerActive = false;
      let verified = false;
      let verifiedAt = 0;
      let lastElapsed = 0;
      let ripples = [];

      const idle = FORMA.createIdleController(wrap, 2600);
      const haloX = new FORMA.Spring(0, { stiffness: 320, damping: 24 });
      const haloW = new FORMA.Spring(64, { stiffness: 340, damping: 24 });
      const bloomX = new FORMA.Spring(0.5, { stiffness: 180, damping: 22 });
      const popSprings = boxes.map(() => new FORMA.Spring(1, { stiffness: 420, damping: 18 }));

      function resizeCanvas() {
        const rect = canvas.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, Math.round(rect.width * dpr));
        const h = Math.max(1, Math.round(rect.height * dpr));
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
        }
        return { w: rect.width || 1, h: rect.height || 1, dpr };
      }

      function spawnRipple(idx) {
        const cRect = canvas.getBoundingClientRect();
        const bRect = boxes[idx].getBoundingClientRect();
        ripples.push({
          x: bRect.left - cRect.left + bRect.width * 0.5,
          y: bRect.top - cRect.top + bRect.height * 0.5,
          age: 0
        });
      }

      function getSlotRect(idx) {
        const b = boxes[FORMA.clamp(idx, 0, 5)];
        return { x: b.offsetLeft - 3, w: b.offsetWidth + 6 };
      }

      function renderBoxes() {
        const wasVerified = verified;
        verified = vals.every((v) => v !== '');
        if (verified && !wasVerified) {
          verifiedAt = lastElapsed;
          spawnRipple(2);
          spawnRipple(3);
        }
        boxes.forEach((b, i) => {
          const v = vals[i];
          b.textContent = v;
          b.classList.toggle('empty', v === '' && i !== cursor);
          b.classList.toggle('caret', v === '' && i === cursor && !verified);
          b.classList.toggle('verified', verified);
          b.classList.toggle('hovered', i === hoverIdx);
          if (!verified) {
            b.style.background = '';
            b.style.borderColor = '';
          }
        });
        const st = Number(FORMA.params.haloStiffness) || 320;
        haloX.stiffness = st;
        haloW.stiffness = st;
        const target = getSlotRect(hoverIdx >= 0 && !verified ? hoverIdx : cursor);
        haloX.set(target.x);
        haloW.set(target.w);
      }

      function clearAll() {
        for (let i = 0; i < 6; i++) vals[i] = '';
        cursor = 0;
        renderBoxes();
      }

      boxes.forEach((b, i) => {
        b.addEventListener('pointerenter', () => {
          hoverIdx = i;
          pointerActive = true;
          popSprings[i].impulse(1.8);
          renderBoxes();
        });
        b.addEventListener('pointerleave', () => {
          if (hoverIdx === i) hoverIdx = -1;
          renderBoxes();
        });
        b.addEventListener('click', (e) => {
          e.stopPropagation();
          idle.markInput();
          wrap.focus();
          if (verified) {
            clearAll();
            vals[0] = demoCode[0];
            cursor = 1;
            popSprings[0].impulse(3.6);
            spawnRipple(0);
            renderBoxes();
            return;
          }
          cursor = i;
          vals[i] = String((Number(vals[i] || demoCode[i]) + 1) % 10);
          popSprings[i].impulse(3.8);
          spawnRipple(i);
          cursor = Math.min(5, i + 1);
          renderBoxes();
        });
      });

      wrap.addEventListener('pointermove', (e) => {
        const r = wrap.getBoundingClientRect();
        bloomX.set(FORMA.clamp((e.clientX - r.left) / Math.max(1, r.width), 0.08, 0.92));
        pointerActive = true;
      });
      wrap.addEventListener('pointerleave', () => {
        hoverIdx = -1;
        pointerActive = false;
        renderBoxes();
      });
      wrap.addEventListener('click', () => {
        idle.markInput();
        wrap.focus();
        if (verified) {
          clearAll();
        } else {
          vals[cursor] = demoCode[cursor];
          popSprings[cursor].impulse(3.8);
          spawnRipple(cursor);
          if (cursor < 5) cursor++;
        }
        renderBoxes();
      });

      wrap.addEventListener('keydown', (e) => {
        if (e.key >= '0' && e.key <= '9') {
          idle.markInput();
          vals[cursor] = e.key;
          popSprings[cursor].impulse(3.8);
          spawnRipple(cursor);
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
        const r0 = getSlotRect(cursor);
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
          const tick = Math.floor(t * 1.9 * spd) % 10;
          if (tick !== demoStep) {
            demoStep = tick;
            if (tick >= 0 && tick <= 5) {
              for (let i = 0; i < 6; i++) vals[i] = i <= tick ? demoCode[i] : '';
              cursor = Math.min(5, tick + (tick < 5 ? 1 : 0));
              popSprings[tick].impulse(3.6);
              spawnRipple(tick);
              renderBoxes();
            } else if (tick === 9) {
              clearAll();
              cursor = 0;
              renderBoxes();
            }
          }
        }

        const hx = haloX.step(dt);
        const hw = haloW.step(dt);
        const stretch = FORMA.clamp(Math.abs(haloX.velocity) * 0.024, 0, 24);
        const drawW = hw + stretch;
        const drawX = hx - stretch * 0.5;
        halo.style.width = drawW.toFixed(2) + 'px';
        halo.style.transform = 'translate3d(' + drawX.toFixed(2) + 'px, 0, 0)';
        halo.style.opacity = verified && hoverIdx < 0 ? '0' : '1';

        const { w: cw, h: ch, dpr } = resizeCanvas();
        ctx.save();
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, cw, ch);

        const accent = String(FORMA.params.accent || '#38bdf8');
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        const rowW = Math.max(1, row.offsetWidth);
        if (!pointerActive) {
          const normFocus = verified
            ? 0.5 + Math.sin((t - verifiedAt) * 2.8) * 0.28
            : FORMA.clamp((hx + hw * 0.5) / rowW, 0.1, 0.9);
          bloomX.set(normFocus);
        }
        const bx = bloomX.step(dt) * cw;
        const by = ch * 0.5;
        const rad = Math.min(cw * 0.34, ch * 0.42, 160);

        const g1 = ctx.createRadialGradient(bx, by, 8, bx, by, rad);
        g1.addColorStop(0, isDark ? 'rgba(56, 189, 248, 0.28)' : 'rgba(56, 189, 248, 0.20)');
        g1.addColorStop(0.5, isDark ? 'rgba(37, 99, 235, 0.09)' : 'rgba(59, 130, 246, 0.07)');
        g1.addColorStop(1, 'rgba(56, 189, 248, 0)');
        ctx.fillStyle = g1;
        ctx.fillRect(0, 0, cw, ch);

        ripples = ripples.filter((rp) => {
          rp.age += dt * 1.9;
          if (rp.age >= 1) return false;
          const rad = 18 + rp.age * 54;
          ctx.beginPath();
          ctx.arc(rp.x, rp.y, rad, 0, Math.PI * 2);
          ctx.strokeStyle = accent;
          ctx.globalAlpha = (1 - rp.age) * (isDark ? 0.45 : 0.34);
          ctx.lineWidth = 1.8 * (1 - rp.age * 0.5);
          ctx.stroke();
          return true;
        });
        ctx.globalAlpha = 1;
        ctx.restore();

        const wavePos = ((t - verifiedAt) * 4.2) % 8.5 - 1.2;
        for (let i = 0; i < 6; i++) {
          const sc = popSprings[i].step(dt);
          const hovLift = i === hoverIdx ? -3.2 : 0;
          if (verified) {
            const dist = Math.abs(i - wavePos);
            const w = FORMA.clamp(1 - dist * 0.62, 0, 1);
            const lift = -w * 3.0 + hovLift;
            boxes[i].style.transform = 'translate3d(0, ' + lift.toFixed(2) + 'px, 0) scale(' + (sc + w * 0.028).toFixed(3) + ')';
            const tintPct = (w * (isDark ? 26 : 16)).toFixed(1);
            const bdPct = (w * 46).toFixed(1);
            boxes[i].style.background = isDark
              ? 'color-mix(in srgb, var(--accent) ' + tintPct + '%, rgba(24, 32, 46, 0.95))'
              : 'color-mix(in srgb, var(--accent) ' + tintPct + '%, #ffffff)';
            boxes[i].style.borderColor = w > 0.08
              ? 'color-mix(in srgb, var(--accent) ' + bdPct + '%, rgba(15, 23, 42, 0.08))'
              : '';
          } else {
            boxes[i].style.transform = 'translate3d(0, ' + hovLift.toFixed(2) + 'px, 0) scale(' + sc.toFixed(3) + ')';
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
        <canvas class="pm-canvas" id="pmCanvas"></canvas>
        <div class="pm-bar" id="pmBar">
          <div class="pm-lock" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">
              <rect x="4" y="11" width="16" height="10" rx="2.6"></rect>
              <path d="M8 11V7a4 4 0 0 1 8 0v4"></path>
            </svg>
          </div>
          <div class="pm-dots-wrap" id="pmDotsWrap">
            <div class="pm-dots" id="pmDots"></div>
            <span class="pm-caret" id="pmCaret"></span>
          </div>
          <input class="pm-hidden-input" id="pmInput" type="password" value="nova" spellcheck="false" autocomplete="off" aria-label="Password" />
          <div class="pm-badge mono" id="pmGrade">WEAK</div>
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
      [data-theme="dark"] body, html[data-theme="dark"] body {
        background: #050608;
      }
      .pm-wrap {
        position: relative;
        width: 452px;
        max-width: calc(100vw - 44px);
        display: flex;
        flex-direction: column;
        gap: 14px;
        cursor: text;
      }
      .pm-canvas {
        position: absolute;
        inset: -110px;
        width: calc(100% + 220px);
        height: calc(100% + 220px);
        pointer-events: none;
        z-index: 0;
      }
      .pm-bar {
        position: relative;
        z-index: 2;
        height: 64px;
        padding: 0 16px 0 20px;
        border-radius: 18px;
        background: linear-gradient(180deg, rgba(27, 36, 50, 0.94), rgba(12, 17, 26, 0.97));
        border: 1px solid rgba(148, 196, 240, 0.20);
        box-shadow:
          0 20px 44px rgba(0, 0, 0, 0.62),
          0 0 28px color-mix(in srgb, var(--accent) 14%, transparent),
          inset 0 1px 0 rgba(191, 224, 255, 0.17),
          inset 0 -1px 0 rgba(0, 0, 0, 0.42);
        display: flex;
        align-items: center;
        gap: 14px;
        overflow: hidden;
        transition: border-color 220ms ease, box-shadow 220ms ease;
      }
      .pm-wrap:hover .pm-bar {
        border-color: color-mix(in srgb, var(--accent) 44%, rgba(191, 224, 255, 0.24));
        box-shadow:
          0 22px 48px rgba(0, 0, 0, 0.66),
          0 0 36px color-mix(in srgb, var(--accent) 24%, transparent),
          inset 0 1px 0 rgba(219, 238, 255, 0.24);
      }
      [data-theme="light"] .pm-bar {
        background: linear-gradient(180deg, rgba(255, 255, 255, 0.96), rgba(241, 245, 249, 0.97));
        border-color: rgba(15, 23, 42, 0.11);
        box-shadow: 0 14px 30px rgba(15, 23, 42, 0.08), inset 0 1px 0 #ffffff;
      }
      .pm-lock {
        color: rgba(186, 206, 230, 0.66);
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
        gap: 8px;
      }
      .pm-dot {
        width: 7.5px;
        height: 7.5px;
        border-radius: 50%;
        background: #f0f9ff;
        box-shadow: 0 0 12px color-mix(in srgb, var(--accent) 82%, transparent);
        animation: pmPop 200ms cubic-bezier(0.22, 1.4, 0.36, 1);
      }
      [data-theme="light"] .pm-dot { background: #0f172a; box-shadow: none; }
      @keyframes pmPop {
        0% { transform: scale(0.2); opacity: 0; }
        100% { transform: scale(1); opacity: 1; }
      }
      .pm-caret {
        width: 2px;
        height: 22px;
        margin-left: 7px;
        border-radius: 2px;
        background: color-mix(in srgb, var(--accent) 92%, #ffffff);
        box-shadow: 0 0 10px color-mix(in srgb, var(--accent) 78%, transparent);
        animation: pmBlink 880ms ease-in-out infinite;
        flex-shrink: 0;
      }
      @keyframes pmBlink {
        0%, 45% { opacity: 0.96; }
        55%, 100% { opacity: 0.14; }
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
        padding: 6px 13px;
        border-radius: 999px;
        font-size: 10.5px;
        font-weight: 700;
        letter-spacing: 0.12em;
        background: rgba(56, 189, 248, 0.14);
        border: 1px solid rgba(125, 211, 252, 0.32);
        color: #93c5fd;
        flex-shrink: 0;
        transition: all 220ms ease;
      }
      .pm-segs {
        position: relative;
        z-index: 2;
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 10px;
        padding: 0 3px;
      }
      .pm-seg {
        height: 8px;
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
          0 0 14px color-mix(in srgb, var(--accent) 88%, transparent),
          0 3px 22px color-mix(in srgb, var(--accent) 56%, transparent);
      }
    `,
    js: `
      const wrap = document.getElementById('pmWrap');
      const canvas = document.getElementById('pmCanvas');
      const ctx = canvas.getContext('2d');
      const dotsEl = document.getElementById('pmDots');
      const input = document.getElementById('pmInput');
      const gradeEl = document.getElementById('pmGrade');
      const bars = [
        document.getElementById('pmB0'),
        document.getElementById('pmB1'),
        document.getElementById('pmB2'),
        document.getElementById('pmB3')
      ];

      const idle = FORMA.createIdleController(wrap, 2800);
      const springs = bars.map(() => new FORMA.Spring(0, { stiffness: 260, damping: 24 }));
      const hoverX = new FORMA.Spring(0.5, { stiffness: 200, damping: 22 });
      const hoverGlow = new FORMA.Spring(0, { stiffness: 220, damping: 24 });
      let renderedLen = -1;
      let currentFill = 1.0;
      let currentScore = 1;

      function resizeCanvas() {
        const rect = canvas.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, Math.round(rect.width * dpr));
        const h = Math.max(1, Math.round(rect.height * dpr));
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
        }
        return { w: rect.width || 1, h: rect.height || 1, dpr };
      }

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
        const hasNum = /[0-9]/.test(val);
        const hasSym = /[^A-Za-z0-9]/.test(val);
        const hasCase = /[A-Z]/.test(val) && /[a-z]/.test(val);

        let raw = Math.min(val.length / 3.0, 3.2);
        if (hasCase) raw += 0.3;
        if (hasNum) raw += 0.3;
        if (hasSym) raw += 0.4;
        currentFill = val.length === 0 ? 0 : FORMA.clamp(raw, 0.35, 4.0);

        let score = 0;
        if (val.length > 0) score = 1;
        if (currentFill >= 1.55) score = 2;
        if (currentFill >= 2.55) score = 3;
        if (currentFill >= 3.55) score = 4;
        currentScore = score;

        const st = Number(FORMA.params.barStiffness) || 260;
        const accent = String(FORMA.params.accent || '#38bdf8');
        const segGradients = [
          'linear-gradient(90deg, #2563eb, #60a5fa)',
          'linear-gradient(90deg, #1d4ed8, ' + accent + ')',
          'linear-gradient(90deg, ' + accent + ', #7dd3fc)',
          'linear-gradient(90deg, #67e8f9, #e0f2fe)'
        ];

        for (let i = 0; i < 4; i++) {
          springs[i].stiffness = st;
          const segTarget = FORMA.clamp(currentFill - i, 0, 1);
          springs[i].set(segTarget);
          bars[i].style.background = score <= 1
            ? 'linear-gradient(90deg, #64748b, #cbd5e1)'
            : segGradients[i];
        }

        const grades = [
          { t: 'EMPTY', col: '#64748b', bg: 'rgba(100,116,139,0.12)', bd: 'rgba(148,163,184,0.22)' },
          { t: 'WEAK', col: '#e2e8f0', bg: 'rgba(148,163,184,0.16)', bd: 'rgba(203,213,225,0.32)' },
          { t: 'FAIR', col: '#93c5fd', bg: 'rgba(59,130,246,0.16)', bd: 'rgba(96,165,250,0.36)' },
          { t: 'GOOD', col: '#7dd3fc', bg: 'rgba(56,189,248,0.18)', bd: 'rgba(125,211,252,0.42)' },
          { t: 'STRONG', col: '#e0f2fe', bg: 'rgba(56,189,248,0.22)', bd: 'rgba(125,211,252,0.52)' }
        ];
        const g = grades[score];
        gradeEl.textContent = g.t;
        gradeEl.style.color = g.col;
        gradeEl.style.background = g.bg;
        gradeEl.style.borderColor = g.bd;
      }

      wrap.addEventListener('pointermove', (e) => {
        const r = wrap.getBoundingClientRect();
        hoverX.set(FORMA.clamp((e.clientX - r.left) / Math.max(1, r.width), 0.08, 0.92));
        hoverGlow.set(1);
      });
      wrap.addEventListener('pointerleave', () => {
        hoverGlow.set(0);
      });
      wrap.addEventListener('click', () => {
        idle.markInput();
        if (currentScore >= 4) {
          input.value = 'nova';
        } else if (currentScore <= 1) {
          input.value = 'Nova2026';
        } else if (currentScore === 2) {
          input.value = 'Nova#2026';
        } else {
          input.value = 'Nova#2026!Qx';
        }
        evaluate(input.value);
        input.focus();
      });
      input.addEventListener('input', () => { idle.markInput(); evaluate(input.value); });
      FORMA.onUpdate(() => evaluate(input.value));

      const demoFull = 'Nova#2026!Qx';
      let lastCharCount = -1;
      evaluate('no');

      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        const spd = Number(FORMA.params.cycleSpeed) || 1.0;

        if (idle.idle && document.activeElement !== input) {
          // Smooth continuous typing from 2..12 chars, brief hold, then smooth backspace
          const phase = (t * spd * 0.42) % 1;
          let count;
          if (phase < 0.56) {
            count = Math.round(FORMA.lerp(2, demoFull.length, phase / 0.56));
          } else if (phase < 0.72) {
            count = demoFull.length;
          } else {
            count = Math.round(FORMA.lerp(demoFull.length, 2, (phase - 0.72) / 0.28));
          }
          if (count !== lastCharCount) {
            lastCharCount = count;
            const nextStr = demoFull.slice(0, count);
            input.value = nextStr;
            evaluate(nextStr);
          }
        }

        let filledSum = 0;
        for (let i = 0; i < 4; i++) {
          const v = FORMA.clamp(springs[i].step(dt), 0, 1);
          filledSum += v;
          bars[i].style.width = (v * 100).toFixed(2) + '%';
        }

        const hx = hoverX.step(dt);
        const hg = hoverGlow.step(dt);
        const { w: cw, h: ch, dpr } = resizeCanvas();
        ctx.save();
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, cw, ch);

        const strength = filledSum / 4;
        const pulse = 0.86 + Math.sin(t * 2.8) * 0.14;
        const cx = FORMA.lerp(cw * 0.32, cw * 0.68, strength * 0.65 + hx * 0.35);
        const cy = ch * 0.56;
        const bRad = Math.min(cw * 0.34, ch * 0.42, 165);

        // Deep liquid-blue under-bar spectral bloom
        const bloom = ctx.createRadialGradient(cx, cy, 10, cx, cy, bRad);
        const a0 = (0.14 + strength * 0.36 + hg * 0.14) * pulse;
        const a1 = (0.04 + strength * 0.16 + hg * 0.07) * pulse;
        bloom.addColorStop(0, currentScore <= 1 ? 'rgba(148, 163, 184, ' + (a0 * 0.55).toFixed(3) + ')' : 'rgba(56, 189, 248, ' + a0.toFixed(3) + ')');
        bloom.addColorStop(0.5, currentScore <= 1 ? 'rgba(100, 116, 139, ' + (a1 * 0.4).toFixed(3) + ')' : 'rgba(37, 99, 235, ' + a1.toFixed(3) + ')');
        bloom.addColorStop(1, 'rgba(37, 99, 235, 0)');
        ctx.fillStyle = bloom;
        ctx.fillRect(0, 0, cw, ch);

        // Hover specular spotlight across card
        if (hg > 0.01) {
          const sx = FORMA.lerp(cw * 0.2, cw * 0.8, hx);
          const sy = ch * 0.46;
          const sg = ctx.createRadialGradient(sx, sy, 4, sx, sy, 105);
          sg.addColorStop(0, 'rgba(186, 230, 253, ' + (0.24 * hg).toFixed(3) + ')');
          sg.addColorStop(0.6, 'rgba(56, 189, 248, ' + (0.09 * hg).toFixed(3) + ')');
          sg.addColorStop(1, 'rgba(56, 189, 248, 0)');
          ctx.fillStyle = sg;
          ctx.fillRect(0, 0, cw, ch);
        }
        ctx.restore();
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
        <canvas class="et-canvas" id="etCanvas"></canvas>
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
      [data-theme="light"] body, html[data-theme="light"] body {
        background: #f8f9fb;
      }
      .et-stage {
        position: relative;
        width: 456px;
        max-width: calc(100vw - 44px);
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 18px;
        padding: 18px 0;
      }
      .et-canvas {
        position: absolute;
        inset: -110px;
        width: calc(100% + 220px);
        height: calc(100% + 220px);
        pointer-events: none;
        z-index: 0;
      }
      .et-well {
        position: relative;
        z-index: 1;
        width: 100%;
        min-height: 92px;
        padding: 14px 16px;
        border-radius: 20px;
        background: rgba(255, 255, 255, 0.97);
        border: 1.8px solid color-mix(in srgb, var(--accent) 82%, #2563eb);
        box-shadow:
          0 0 0 4.5px color-mix(in srgb, var(--accent) 14%, transparent),
          0 16px 36px color-mix(in srgb, var(--accent) 12%, rgba(15, 23, 42, 0.06)),
          inset 0 1px 0 #ffffff;
        cursor: pointer;
        transition: min-height 240ms ease, box-shadow 220ms ease;
      }
      .et-stage:hover .et-well {
        box-shadow:
          0 0 0 5.5px color-mix(in srgb, var(--accent) 20%, transparent),
          0 18px 40px color-mix(in srgb, var(--accent) 18%, rgba(15, 23, 42, 0.08)),
          inset 0 1px 0 #ffffff;
      }
      [data-theme="dark"] .et-well {
        background: rgba(24, 28, 38, 0.94);
        box-shadow: 0 0 0 4px color-mix(in srgb, var(--accent) 18%, transparent), 0 18px 38px rgba(0, 0, 0, 0.5);
      }
      .et-pool {
        position: relative;
        z-index: 1;
        width: 100%;
        min-height: 40px;
        padding: 2px 8px;
      }
      .et-ghost-flow {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 9px;
        visibility: hidden;
        pointer-events: none;
      }
      .et-pool-flow {
        justify-content: center;
      }
      .et-ghost {
        padding: 6.5px 13.5px;
        border-radius: 999px;
        font-size: 13.5px;
        font-weight: 600;
        border: 1px solid transparent;
        white-space: nowrap;
      }
      .et-caret-ghost {
        width: 2.2px;
        height: 22px;
        margin-left: 3px;
      }
      .et-layer {
        position: absolute;
        inset: 0;
        z-index: 3;
        pointer-events: none;
      }
      .et-caret {
        position: absolute;
        top: 0;
        left: 0;
        width: 2.2px;
        height: 22px;
        border-radius: 2px;
        background: color-mix(in srgb, var(--accent) 88%, #2563eb);
        box-shadow: 0 0 8px color-mix(in srgb, var(--accent) 45%, transparent);
        animation: etBlink 920ms ease-in-out infinite;
        will-change: transform;
      }
      @keyframes etBlink {
        0%, 45% { opacity: 0.96; }
        55%, 100% { opacity: 0.14; }
      }
      .et-chip {
        position: absolute;
        top: 0;
        left: 0;
        pointer-events: auto;
        padding: 6.5px 13.5px;
        border-radius: 999px;
        font-size: 13.5px;
        font-weight: 600;
        line-height: 1.25;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 6.5px;
        white-space: nowrap;
        background: #ffffff;
        color: #475569;
        border: 1px solid rgba(15, 23, 42, 0.10);
        box-shadow: 0 4px 12px rgba(15, 23, 42, 0.055);
        transition: background 200ms ease, color 200ms ease, border-color 200ms ease, box-shadow 200ms ease;
        will-change: transform;
      }
      .et-chip:hover {
        border-color: color-mix(in srgb, var(--accent) 65%, rgba(15, 23, 42, 0.16));
        box-shadow: 0 8px 18px color-mix(in srgb, var(--accent) 22%, rgba(15, 23, 42, 0.07));
      }
      [data-theme="dark"] .et-chip {
        background: rgba(34, 40, 52, 0.95);
        color: #cbd5e1;
        border-color: rgba(255, 255, 255, 0.12);
      }
      .et-chip.sel {
        background: color-mix(in srgb, var(--accent) 11%, #ffffff);
        color: #0f172a;
        border-color: color-mix(in srgb, var(--accent) 68%, transparent);
        box-shadow:
          0 5px 14px color-mix(in srgb, var(--accent) 18%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.92);
      }
      [data-theme="dark"] .et-chip.sel {
        background: color-mix(in srgb, var(--accent) 22%, rgba(24, 30, 42, 0.96));
        color: #f8fafc;
      }
      .et-chip-ico {
        font-size: 12px;
        opacity: 0.62;
        font-weight: 700;
      }
      .et-chip.sel .et-chip-ico {
        color: color-mix(in srgb, var(--accent) 85%, #0284c7);
        opacity: 0.9;
      }
    `,
    js: `
      const root = document.getElementById('etStage');
      const canvas = document.getElementById('etCanvas');
      const ctx = canvas.getContext('2d');
      const wellEl = document.getElementById('etWell');
      const wellFlow = document.getElementById('etWellFlow');
      const poolFlow = document.getElementById('etPoolFlow');
      const layer = document.getElementById('etLayer');

      const allTags = ['WebGL2', 'Glass', '60fps', 'Optics', 'Minimal', 'Spring', 'Shaders'];
      let selectedList = ['WebGL2', 'Glass', '60fps', 'Optics'];
      let bursts = [];

      const idle = FORMA.createIdleController(root, 2400);
      const chipEls = new Map();
      const ghostEls = new Map();
      const posX = new Map();
      const posY = new Map();
      const scaleSp = new Map();
      const pointerX = new FORMA.Spring(0.5, { stiffness: 180, damping: 22 });

      const caretGhost = document.createElement('span');
      caretGhost.className = 'et-caret-ghost';
      const caretEl = document.createElement('span');
      caretEl.className = 'et-caret';
      layer.appendChild(caretEl);
      const caretX = new FORMA.Spring(0, { stiffness: 280, damping: 24 });
      const caretY = new FORMA.Spring(0, { stiffness: 280, damping: 24 });

      function resizeCanvas() {
        const rect = canvas.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, Math.round(rect.width * dpr));
        const h = Math.max(1, Math.round(rect.height * dpr));
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
        }
        return { w: rect.width || 1, h: rect.height || 1, dpr };
      }

      function spawnBurst(name) {
        const btn = chipEls.get(name);
        if (!btn) return;
        const cRect = canvas.getBoundingClientRect();
        const bRect = btn.getBoundingClientRect();
        bursts.push({
          x: bRect.left - cRect.left + bRect.width * 0.5,
          y: bRect.top - cRect.top + bRect.height * 0.5,
          age: 0
        });
      }

      allTags.forEach((name) => {
        const g = document.createElement('span');
        g.className = 'et-ghost';
        ghostEls.set(name, g);

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'et-chip';
        btn.addEventListener('pointerenter', () => {
          scaleSp.get(name).impulse(2.1);
        });
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          idle.markInput();
          toggleTag(name);
        });
        layer.appendChild(btn);
        chipEls.set(name, btn);

        posX.set(name, new FORMA.Spring(0, { stiffness: 260, damping: 21 }));
        posY.set(name, new FORMA.Spring(0, { stiffness: 260, damping: 21 }));
        scaleSp.set(name, new FORMA.Spring(1, { stiffness: 380, damping: 18 }));
      });

      wellEl.addEventListener('click', () => {
        idle.markInput();
        const max = Math.round(Number(FORMA.params.maxTags) || 5);
        const unselected = allTags.filter((n) => !selectedList.includes(n));
        if (selectedList.length < max && unselected.length > 0) {
          toggleTag(unselected[0]);
        } else if (selectedList.length > 1) {
          toggleTag(selectedList[selectedList.length - 1]);
        }
      });

      root.addEventListener('pointermove', (e) => {
        const r = root.getBoundingClientRect();
        pointerX.set(FORMA.clamp((e.clientX - r.left) / Math.max(1, r.width), 0.1, 0.9));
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
        } else {
          selectedList.shift();
          selectedList.push(name);
        }
        const sp = scaleSp.get(name);
        sp.snap(0.84);
        sp.set(1);
        sp.impulse(3.6);
        chipEls.get(name).style.zIndex = '10';
        spawnBurst(name);
        layoutTargets(false);
      }

      FORMA.onUpdate(() => layoutTargets(false));
      requestAnimationFrame(() => layoutTargets(true));

      const demoScript = ['Minimal', 'Glass', 'Spring', 'Optics', 'Shaders', '60fps', 'Glass', 'Optics'];
      let lastStep = -1;

      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        if (idle.idle) {
          const step = Math.floor(t / 0.72) % demoScript.length;
          if (step !== lastStep && t > 0.32) {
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

        const px = pointerX.step(dt);
        const { w: cw, h: ch, dpr } = resizeCanvas();
        ctx.save();
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, cw, ch);

        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        const accent = String(FORMA.params.accent || '#38bdf8');
        const gx = FORMA.lerp(cw * 0.25, cw * 0.75, px);
        const gy = ch * 0.42;
        const grad = ctx.createRadialGradient(gx, gy, 10, gx, gy, cw * 0.42);
        grad.addColorStop(0, isDark ? 'rgba(56, 189, 248, 0.28)' : 'rgba(56, 189, 248, 0.22)');
        grad.addColorStop(0.52, isDark ? 'rgba(37, 99, 235, 0.10)' : 'rgba(59, 130, 246, 0.08)');
        grad.addColorStop(1, 'transparent');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, cw, ch);

        bursts = bursts.filter((b) => {
          b.age += dt * 2.1;
          if (b.age >= 1) return false;
          ctx.beginPath();
          ctx.arc(b.x, b.y, 16 + b.age * 46, 0, Math.PI * 2);
          ctx.strokeStyle = accent;
          ctx.globalAlpha = (1 - b.age) * 0.36;
          ctx.lineWidth = 1.6 * (1 - b.age * 0.5);
          ctx.stroke();
          return true;
        });
        ctx.globalAlpha = 1;
        ctx.restore();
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
        <canvas class="br-canvas" id="brCanvas" width="276" height="276"></canvas>
      </div>
    `,
    css: `
      [data-theme="dark"] body, html[data-theme="dark"] body {
        background: #050608;
      }
      .br-wrap {
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        will-change: transform;
      }
      .br-canvas {
        width: 276px;
        height: 276px;
        display: block;
      }
    `,
    js: `
      const wrap = document.getElementById('brWrap');
      const canvas = document.getElementById('brCanvas');
      const ctx = canvas.getContext('2d');

      const SIZE = 276;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = SIZE * dpr;
      canvas.height = SIZE * dpr;
      ctx.scale(dpr, dpr);

      const idle = FORMA.createIdleController(wrap, 2800);
      const pop = new FORMA.Spring(1, { stiffness: 360, damping: 18 });
      const hoverSp = new FORMA.Spring(0, { stiffness: 220, damping: 22 });
      let ptrX = 0;
      let ptrY = 0;
      let phase = 0.14;

      wrap.addEventListener('pointermove', (e) => {
        const r = wrap.getBoundingClientRect();
        ptrX = ((e.clientX - r.left) / Math.max(1, r.width) - 0.5) * 2;
        ptrY = ((e.clientY - r.top) / Math.max(1, r.height) - 0.5) * 2;
        hoverSp.set(1);
      });
      wrap.addEventListener('pointerleave', () => {
        hoverSp.set(0);
      });
      wrap.addEventListener('click', () => {
        idle.markInput();
        phase = phase >= 0.72 ? 0.04 : 0.76;
        pop.impulse(-1.9);
      });

      const ridgeSpecs = [
        { rx: 6, ry: 9, segs: [[-2.1, 0.9], [1.5, 2.8]] },
        { rx: 11.5, ry: 16, segs: [[-2.7, -0.3], [0.25, 1.9], [2.4, 3.1]] },
        { rx: 17, ry: 23, segs: [[-2.9, -1.0], [-0.45, 1.25], [1.75, 2.9]] },
        { rx: 22.5, ry: 30, segs: [[-2.5, -0.1], [0.35, 2.1], [2.55, 3.15]] },
        { rx: 28, ry: 37, segs: [[-2.85, -1.2], [-0.65, 0.95], [1.4, 2.75]] },
        { rx: 33.5, ry: 44, segs: [[-2.4, -0.4], [0.2, 1.85], [2.35, 3.0]] },
        { rx: 39, ry: 50.5, segs: [[-2.15, -0.25], [0.45, 1.9]] },
        { rx: 44.5, ry: 57, segs: [[-1.9, -0.5], [0.6, 1.65]] }
      ];

      FORMA.createLoop(({ dt }) => {
        const spd = Number(FORMA.params.scanSpeed) || 1.0;
        const glow = Number(FORMA.params.beamGlow) || 1.0;
        const accent = String(FORMA.params.accent || '#38bdf8');
        const hv = hoverSp.step(dt);

        phase += dt * spd * (0.29 + hv * 0.14);
        if (phase > 1.32 && idle.idle) phase = 0;

        const done = phase >= 0.74;
        const scanP = FORMA.clamp(phase / 0.74, 0, 1);
        const checkP = FORMA.smoothstep(0.74, 0.96, phase);
        const fadeOutFP = 1 - FORMA.smoothstep(0.70, 0.80, phase);

        const sc = pop.step(dt) + hv * 0.024;
        wrap.style.transform = 'scale(' + sc.toFixed(3) + ')';

        ctx.clearRect(0, 0, SIZE, SIZE);
        const cx = SIZE * 0.5;
        const cy = SIZE * 0.5;

        // Atmospheric radial halo
        const aura = ctx.createRadialGradient(cx + ptrX * 12 * hv, cy + ptrY * 12 * hv, 40, cx, cy, 134);
        aura.addColorStop(0, done ? 'rgba(56, 189, 248, 0.34)' : 'rgba(56, 189, 248, ' + (0.20 + hv * 0.12).toFixed(3) + ')');
        aura.addColorStop(0.55, 'rgba(37, 99, 235, ' + (0.10 + hv * 0.07).toFixed(3) + ')');
        aura.addColorStop(1, 'transparent');
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(cx, cy, 134, 0, Math.PI * 2);
        ctx.fill();

        // Outer fine faint guide circle
        ctx.beginPath();
        ctx.arc(cx, cy, 108, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(148, 184, 224, ' + (0.12 + hv * 0.08).toFixed(3) + ')';
        ctx.lineWidth = 1;
        ctx.stroke();

        // 60 radial precision tick marks
        const tickCount = 60;
        const litTicks = Math.floor(scanP * tickCount);
        for (let i = 0; i < tickCount; i++) {
          const ang = -Math.PI / 2 + (i / tickCount) * Math.PI * 2;
          const isMajor = i % 5 === 0;
          const r1 = 87;
          const r2 = isMajor ? 99 : 94.5;
          const isLit = i <= litTicks;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
          ctx.lineTo(cx + Math.cos(ang) * r2, cy + Math.sin(ang) * r2);
          ctx.strokeStyle = isLit ? (done ? '#e0f2fe' : accent) : 'rgba(148, 184, 224, 0.22)';
          ctx.globalAlpha = isLit ? (isMajor ? 0.98 : 0.78) : 1;
          ctx.lineWidth = isMajor ? 1.8 : 1.25;
          ctx.lineCap = 'round';
          ctx.stroke();
        }
        ctx.globalAlpha = 1;

        // Inner obsidian glass disc with subtle specular shift
        const discGrad = ctx.createRadialGradient(cx - 14 + ptrX * 16 * hv, cy - 18 + ptrY * 16 * hv, 8, cx, cy, 76);
        if (checkP > 0.01) {
          discGrad.addColorStop(0, 'rgba(56, 189, 248, ' + (0.18 + 0.36 * checkP).toFixed(3) + ')');
          discGrad.addColorStop(0.55, 'rgba(20, 56, 98, ' + (0.68 + 0.22 * checkP).toFixed(3) + ')');
          discGrad.addColorStop(1, 'rgba(8, 15, 26, 0.99)');
        } else {
          discGrad.addColorStop(0, 'rgba(42, 56, 76, ' + (0.76 + hv * 0.12).toFixed(3) + ')');
          discGrad.addColorStop(0.66, 'rgba(14, 20, 30, 0.96)');
          discGrad.addColorStop(1, 'rgba(8, 12, 18, 0.99)');
        }
        ctx.beginPath();
        ctx.arc(cx, cy, 75, 0, Math.PI * 2);
        ctx.fillStyle = discGrad;
        ctx.fill();
        ctx.strokeStyle = done ? 'rgba(125, 211, 252, 0.44)' : 'rgba(255, 255, 255, ' + (0.14 + hv * 0.10).toFixed(3) + ')';
        ctx.lineWidth = 1.25;
        ctx.stroke();

        // Circular progress arc + bright radiant comet head orb
        const startA = -Math.PI / 2;
        const endA = startA + Math.PI * 2 * scanP;
        ctx.save();
        ctx.shadowColor = accent;
        ctx.shadowBlur = (18 + hv * 8) * glow;
        ctx.beginPath();
        ctx.arc(cx, cy, 75, startA, endA);
        ctx.strokeStyle = accent;
        ctx.lineWidth = 2.6;
        ctx.lineCap = 'round';
        ctx.stroke();
        if (!done && scanP > 0.015) {
          const hx = cx + Math.cos(endA) * 75;
          const hy = cy + Math.sin(endA) * 75;
          const orbG = ctx.createRadialGradient(hx, hy, 1, hx, hy, 13);
          orbG.addColorStop(0, '#ffffff');
          orbG.addColorStop(0.35, 'rgba(125, 211, 252, 0.92)');
          orbG.addColorStop(1, 'transparent');
          ctx.fillStyle = orbG;
          ctx.beginPath();
          ctx.arc(hx, hy, 13, 0, Math.PI * 2);
          ctx.fill();

          ctx.beginPath();
          ctx.arc(hx, hy, 3.6, 0, Math.PI * 2);
          ctx.fillStyle = '#ffffff';
          ctx.fill();
        }
        ctx.restore();

        // Fingerprint ridges + refined optical scan beam
        if (fadeOutFP > 0.01) {
          ctx.save();
          ctx.beginPath();
          ctx.arc(cx, cy, 64, 0, Math.PI * 2);
          ctx.clip();

          const sweepPhase = scanP * Math.PI * 2.2 - Math.PI * 0.45;
          const sweepOsc = Math.sin(sweepPhase);
          const sweepDir = Math.cos(sweepPhase) >= 0 ? 1 : -1;
          const beamX = cx + sweepOsc * 48;

          // Base crisp fingerprint ridges
          ctx.globalAlpha = fadeOutFP;
          for (const rd of ridgeSpecs) {
            for (const [a1, a2] of rd.segs) {
              ctx.beginPath();
              ctx.ellipse(cx, cy + 3, rd.rx, rd.ry, 0, a1, a2);
              ctx.strokeStyle = 'rgba(168, 198, 232, 0.36)';
              ctx.lineWidth = 1.75;
              ctx.lineCap = 'round';
              ctx.stroke();
            }
          }

          // Illuminated ridges along the laser slit
          ctx.save();
          ctx.beginPath();
          ctx.rect(beamX - 24, cy - 68, 48, 136);
          ctx.clip();
          for (const rd of ridgeSpecs) {
            for (const [a1, a2] of rd.segs) {
              ctx.beginPath();
              ctx.ellipse(cx, cy + 3, rd.rx, rd.ry, 0, a1, a2);
              ctx.strokeStyle = accent;
              ctx.lineWidth = 2.05;
              ctx.globalAlpha = fadeOutFP * 0.94;
              ctx.stroke();
            }
          }
          ctx.restore();

          // Subtle trailing phosphor curtain (clean, never muddy)
          const trailStart = beamX - sweepDir * 28;
          const trailEnd = beamX + sweepDir * 6;
          const bGrad = ctx.createLinearGradient(trailStart, 0, trailEnd, 0);
          bGrad.addColorStop(0, 'transparent');
          bGrad.addColorStop(0.76, 'rgba(56, 189, 248, 0.28)');
          bGrad.addColorStop(0.88, 'rgba(186, 230, 253, 0.40)');
          bGrad.addColorStop(1, 'transparent');
          ctx.globalAlpha = fadeOutFP * (0.48 + hv * 0.2) * glow;
          ctx.fillStyle = bGrad;
          ctx.fillRect(Math.min(trailStart, trailEnd), cy - 64, 34, 128);

          // Razor-crisp vertical laser core line
          ctx.globalAlpha = fadeOutFP * 0.92;
          ctx.shadowColor = accent;
          ctx.shadowBlur = 12 * glow;
          ctx.strokeStyle = '#e0f2fe';
          ctx.lineWidth = 1.35;
          ctx.beginPath();
          ctx.moveTo(beamX, cy - 60);
          ctx.lineTo(beamX, cy + 60);
          ctx.stroke();

          ctx.restore();
        }

        // Verified luminous checkmark
        if (checkP > 0.01) {
          ctx.save();
          const cGlow = ctx.createRadialGradient(cx, cy, 4, cx, cy, 64);
          cGlow.addColorStop(0, 'rgba(125, 211, 252, ' + (0.42 * checkP).toFixed(3) + ')');
          cGlow.addColorStop(0.6, 'rgba(56, 189, 248, ' + (0.16 * checkP).toFixed(3) + ')');
          cGlow.addColorStop(1, 'transparent');
          ctx.fillStyle = cGlow;
          ctx.beginPath();
          ctx.arc(cx, cy, 64, 0, Math.PI * 2);
          ctx.fill();

          const x1 = cx - 18, y1 = cy + 1;
          const x2 = cx - 4, y2 = cy + 15;
          const x3 = cx + 21, y3 = cy - 14;

          ctx.shadowColor = accent;
          ctx.shadowBlur = 18 * glow;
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
          ctx.strokeStyle = '#f0f9ff';
          ctx.lineWidth = 3.6;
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
      <div class="fw-wrap" id="fwWrap">
        <canvas class="fw-bg-canvas" id="fwBgCanvas"></canvas>
        <div class="fw-card" id="fwCard">
          <div class="fw-cols-head">
            <span>MONTH</span>
            <span>DAY</span>
            <span>YEAR</span>
          </div>
          <div class="fw-wheel-box" id="fwBox">
            <canvas class="fw-lens-canvas" id="fwLensCanvas"></canvas>
            <div class="fw-col" data-col="0" id="fwCol0"></div>
            <div class="fw-col" data-col="1" id="fwCol1"></div>
            <div class="fw-col" data-col="2" id="fwCol2"></div>
          </div>
        </div>
      </div>
    `,
    css: `
      [data-theme="light"] body, html[data-theme="light"] body {
        background: #f8f9fb;
      }
      .fw-wrap {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 20px;
      }
      .fw-bg-canvas {
        position: absolute;
        inset: -110px;
        width: calc(100% + 220px);
        height: calc(100% + 220px);
        pointer-events: none;
        z-index: 0;
      }
      .fw-card {
        position: relative;
        z-index: 1;
        width: 404px;
        max-width: calc(100vw - 44px);
        padding: 16px 20px 18px;
        border-radius: 26px;
        background: rgba(255, 255, 255, 0.97);
        border: 1px solid rgba(15, 23, 42, 0.075);
        box-shadow:
          0 24px 56px color-mix(in srgb, var(--accent) 13%, rgba(15, 23, 42, 0.075)),
          0 2px 8px rgba(15, 23, 42, 0.035),
          inset 0 1px 0 #ffffff;
        display: flex;
        flex-direction: column;
        gap: 6px;
        transition: box-shadow 220ms ease, border-color 220ms ease;
      }
      .fw-card:hover {
        border-color: color-mix(in srgb, var(--accent) 34%, rgba(15, 23, 42, 0.08));
        box-shadow:
          0 28px 62px color-mix(in srgb, var(--accent) 20%, rgba(15, 23, 42, 0.09)),
          0 2px 10px rgba(15, 23, 42, 0.04),
          inset 0 1px 0 #ffffff;
      }
      [data-theme="dark"] .fw-card {
        background: rgba(24, 28, 38, 0.95);
        border-color: rgba(255, 255, 255, 0.10);
        box-shadow: 0 24px 54px rgba(0, 0, 0, 0.54), inset 0 1px 0 rgba(255, 255, 255, 0.08);
      }
      .fw-cols-head {
        display: grid;
        grid-template-columns: 1fr 0.85fr 1fr;
        text-align: center;
        font-size: 9.5px;
        font-weight: 700;
        letter-spacing: 0.16em;
        color: rgba(148, 163, 184, 0.92);
        padding: 2px 8px 4px;
      }
      .fw-wheel-box {
        position: relative;
        height: 192px;
        display: grid;
        grid-template-columns: 1fr 0.85fr 1fr;
        border-radius: 16px;
        overflow: hidden;
        mask-image: linear-gradient(to bottom, transparent 0%, #000 18%, #000 82%, transparent 100%);
        -webkit-mask-image: linear-gradient(to bottom, transparent 0%, #000 18%, #000 82%, transparent 100%);
        perspective: 460px;
        touch-action: none;
      }
      .fw-lens-canvas {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 1;
      }
      .fw-col {
        position: relative;
        z-index: 2;
        height: 100%;
        cursor: ns-resize;
      }
      .fw-item {
        position: absolute;
        left: 0;
        right: 0;
        top: 50%;
        height: 38px;
        margin-top: -19px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 19px;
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
      const wrap = document.getElementById('fwWrap');
      const card = document.getElementById('fwCard');
      const bgCanvas = document.getElementById('fwBgCanvas');
      const bgCtx = bgCanvas.getContext('2d');
      const lensCanvas = document.getElementById('fwLensCanvas');
      const lensCtx = lensCanvas.getContext('2d');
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
      const hoverX = new FORMA.Spring(0.5, { stiffness: 180, damping: 22 });
      const hoverSp = new FORMA.Spring(0, { stiffness: 220, damping: 24 });

      const itemEls = lists.map((arr, ci) =>
        arr.map((txt) => {
          const el = document.createElement('div');
          el.className = 'fw-item';
          el.textContent = txt;
          colEls[ci].appendChild(el);
          return el;
        })
      );

      function syncCanvas(c) {
        const rect = c.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, Math.round(rect.width * dpr));
        const h = Math.max(1, Math.round(rect.height * dpr));
        if (c.width !== w || c.height !== h) {
          c.width = w;
          c.height = h;
        }
        return { w: rect.width || 1, h: rect.height || 1, dpr };
      }

      const idle = FORMA.createIdleController(card, 2400);
      let dragCol = -1;
      let startY = 0;
      let startVal = 0;

      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        hoverX.set(FORMA.clamp((e.clientX - r.left) / Math.max(1, r.width), 0.08, 0.92));
        hoverSp.set(1);
      });
      card.addEventListener('pointerleave', () => {
        hoverSp.set(0);
      });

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
          const dy = (startY - e.clientY) / 36;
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
          if (Math.abs(e.clientY - startY) < 6) {
            idle.markInput();
            const r = col.getBoundingClientRect();
            const dir = e.clientY < r.top + r.height * 0.5 ? -1 : 1;
            springs[ci].set(Math.round(springs[ci].target) + dir);
          }
        });
      });

      const demoTargets = [
        [11, 0, 4],
        [11, 3, 4],
        [11, 6, 4],
        [12, 6, 5],
        [10, 2, 4]
      ];
      let lastDemo = -1;

      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        const st = Number(FORMA.params.wheelStiffness) || 220;
        const depth = Number(FORMA.params.curveDepth) || 22;
        const hx = hoverX.step(dt);
        const hv = hoverSp.step(dt);

        if (idle.idle && dragCol < 0) {
          const idx = Math.floor((t + 0.35) / 0.92) % demoTargets.length;
          if (idx !== lastDemo) {
            lastDemo = idx;
            for (let c = 0; c < 3; c++) springs[c].set(demoTargets[idx][c]);
          }
        }

        let speedSum = 0;
        for (let c = 0; c < 3; c++) {
          springs[c].stiffness = st;
          const pos = springs[c].step(dt);
          speedSum += Math.abs(springs[c].velocity);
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
            const y = diff * 36.5;
            const rx = -diff * depth;
            const sc = 1.04 - Math.abs(diff) * 0.115;
            const absD = Math.abs(diff);
            const op = absD < 0.34 ? 1 : FORMA.clamp(0.46 - (absD - 0.34) * 0.16, 0.11, 0.46);
            el.style.opacity = op.toFixed(3);
            el.style.fontWeight = absD < 0.45 ? '700' : '500';
            el.style.transform = 'translate3d(0, ' + y.toFixed(2) + 'px, 0) rotateX(' + rx.toFixed(1) + 'deg) scale(' + sc.toFixed(3) + ')';
          }
        }

        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';

        // Canvas 1: Ambient soft sky-blue bloom behind frosted card
        const bg = syncCanvas(bgCanvas);
        bgCtx.save();
        bgCtx.setTransform(bg.dpr, 0, 0, bg.dpr, 0, 0);
        bgCtx.clearRect(0, 0, bg.w, bg.h);
        const gx = FORMA.lerp(bg.w * 0.3, bg.w * 0.7, hx);
        const ag = bgCtx.createRadialGradient(gx, bg.h * 0.52, 12, gx, bg.h * 0.52, bg.w * 0.44);
        ag.addColorStop(0, isDark ? 'rgba(56, 189, 248, ' + (0.18 + hv * 0.10).toFixed(3) + ')' : 'rgba(56, 189, 248, ' + (0.18 + hv * 0.10).toFixed(3) + ')');
        ag.addColorStop(0.55, 'rgba(59, 130, 246, 0.06)');
        ag.addColorStop(1, 'transparent');
        bgCtx.fillStyle = ag;
        bgCtx.fillRect(0, 0, bg.w, bg.h);
        bgCtx.restore();

        // Canvas 2: Frosted optical central magnifying lens band + sheen
        const ln = syncCanvas(lensCanvas);
        lensCtx.save();
        lensCtx.setTransform(ln.dpr, 0, 0, ln.dpr, 0, 0);
        lensCtx.clearRect(0, 0, ln.w, ln.h);
        const lx = 4;
        const lw = ln.w - 8;
        const lh = 42;
        const ly = (ln.h - lh) * 0.5;
        const r = 13;

        lensCtx.beginPath();
        lensCtx.roundRect(lx, ly, lw, lh, r);
        const fillG = lensCtx.createLinearGradient(0, ly, 0, ly + lh);
        if (isDark) {
          fillG.addColorStop(0, 'rgba(56, 189, 248, 0.20)');
          fillG.addColorStop(0.5, 'rgba(30, 42, 60, 0.62)');
          fillG.addColorStop(1, 'rgba(56, 189, 248, 0.10)');
        } else {
          fillG.addColorStop(0, 'rgba(240, 248, 255, 0.78)');
          fillG.addColorStop(0.5, 'rgba(248, 251, 255, 0.68)');
          fillG.addColorStop(1, 'rgba(224, 242, 254, 0.45)');
        }
        lensCtx.fillStyle = fillG;
        lensCtx.fill();

        // Moving optical sheen inside the lens
        const sheenX = lx + (hx * 0.65 + 0.175 + Math.sin(t * 1.4) * 0.08) * lw;
        const shG = lensCtx.createRadialGradient(sheenX, ly + lh * 0.3, 4, sheenX, ly + lh * 0.5, lw * (0.34 + Math.min(speedSum * 0.04, 0.16)));
        shG.addColorStop(0, isDark ? 'rgba(186, 230, 253, ' + (0.22 + hv * 0.16).toFixed(3) + ')' : 'rgba(255, 255, 255, ' + (0.78 + hv * 0.18).toFixed(3) + ')');
        shG.addColorStop(1, 'rgba(255, 255, 255, 0)');
        lensCtx.save();
        lensCtx.clip();
        lensCtx.fillStyle = shG;
        lensCtx.fillRect(lx, ly, lw, lh);
        lensCtx.restore();

        // Crisp specular rim
        lensCtx.beginPath();
        lensCtx.roundRect(lx + 0.5, ly + 0.5, lw - 1, lh - 1, r);
        lensCtx.strokeStyle = isDark ? 'rgba(125, 211, 252, ' + (0.38 + hv * 0.22).toFixed(3) + ')' : 'rgba(56, 189, 248, ' + (0.40 + hv * 0.24).toFixed(3) + ')';
        lensCtx.lineWidth = 1.15;
        lensCtx.stroke();
        lensCtx.restore();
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
        <canvas class="pc-canvas" id="pcCanvas"></canvas>
        <div class="pc-bar" id="pcBar">
          <button class="pc-selector" id="pcSelector" type="button" aria-label="Switch Country">
            <svg class="pc-globe" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="9.5"></circle>
              <path d="M2.8 12h18.4"></path>
              <path d="M12 2.5a14 14 0 0 1 0 19"></path>
              <path d="M12 2.5a14 14 0 0 0 0 19"></path>
            </svg>
            <div class="pc-code-reel" id="pcCodeReel"></div>
            <svg class="pc-chev" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <path d="m6 9 6 6 6-6"></path>
            </svg>
          </button>
          <div class="pc-num-reel" id="pcNumReel"></div>
          <div class="pc-check" id="pcCheck" aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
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
        padding: 28px;
      }
      .pc-canvas {
        position: absolute;
        inset: -110px;
        width: calc(100% + 220px);
        height: calc(100% + 220px);
        pointer-events: none;
        z-index: 0;
      }
      .pc-bar {
        position: relative;
        z-index: 1;
        width: 452px;
        max-width: calc(100vw - 44px);
        height: 66px;
        padding: 8px 14px 8px 9px;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.98);
        border: 1.5px solid color-mix(in srgb, var(--accent) 44%, rgba(148, 163, 184, 0.24));
        box-shadow:
          0 16px 40px color-mix(in srgb, var(--accent) 11%, rgba(15, 23, 42, 0.07)),
          0 0 0 4px color-mix(in srgb, var(--accent) 8%, transparent),
          inset 0 1px 0 #ffffff;
        display: flex;
        align-items: center;
        gap: 16px;
        transition: border-color 220ms ease, box-shadow 220ms ease, transform 220ms ease;
      }
      .pc-bar:hover {
        border-color: color-mix(in srgb, var(--accent) 74%, transparent);
        box-shadow:
          0 20px 46px color-mix(in srgb, var(--accent) 18%, rgba(15, 23, 42, 0.09)),
          0 0 0 5px color-mix(in srgb, var(--accent) 14%, transparent),
          inset 0 1px 0 #ffffff;
      }
      [data-theme="dark"] .pc-bar {
        background: rgba(24, 28, 38, 0.95);
        box-shadow: 0 20px 44px rgba(0, 0, 0, 0.52), inset 0 1px 0 rgba(255, 255, 255, 0.08);
      }
      .pc-selector {
        height: 48px;
        padding: 0 14px 0 15px;
        border-radius: 999px;
        border: 1.5px solid color-mix(in srgb, var(--accent) 68%, transparent);
        background: color-mix(in srgb, var(--accent) 8%, #ffffff);
        color: #0f172a;
        display: inline-flex;
        align-items: center;
        gap: 8px;
        cursor: pointer;
        flex-shrink: 0;
        box-shadow:
          0 4px 14px color-mix(in srgb, var(--accent) 18%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.95);
      }
      [data-theme="dark"] .pc-selector {
        background: color-mix(in srgb, var(--accent) 16%, rgba(28, 34, 46, 0.95));
        color: #f8fafc;
      }
      .pc-globe { color: color-mix(in srgb, var(--accent) 88%, #2563eb); flex-shrink: 0; }
      .pc-chev { color: rgba(100, 116, 139, 0.8); flex-shrink: 0; }
      .pc-code-reel {
        position: relative;
        width: 64px;
        height: 30px;
        overflow: hidden;
      }
      .pc-code-item {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 14px;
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
        height: 34px;
        overflow: hidden;
        cursor: pointer;
      }
      .pc-num-item {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        font-size: 18px;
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
        width: 1.8px;
        height: 20px;
        margin-left: 4px;
        border-radius: 2px;
        background: color-mix(in srgb, var(--accent) 75%, #2563eb);
        animation: pcBlink 1050ms ease-in-out infinite;
      }
      @keyframes pcBlink {
        0%, 60% { opacity: 0.94; }
        70%, 100% { opacity: 0.16; }
      }
      .pc-check {
        width: 30px;
        height: 30px;
        border-radius: 50%;
        background: color-mix(in srgb, var(--accent) 10%, #ffffff);
        border: 1.5px solid color-mix(in srgb, var(--accent) 68%, #2563eb);
        color: color-mix(in srgb, var(--accent) 86%, #2563eb);
        box-shadow: 0 3px 12px color-mix(in srgb, var(--accent) 20%, transparent);
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        will-change: transform;
      }
      [data-theme="dark"] .pc-check {
        background: color-mix(in srgb, var(--accent) 18%, rgba(24, 30, 42, 0.95));
        color: #e0f2fe;
      }
    `,
    js: `
      const wrap = document.getElementById('pcWrap');
      const canvas = document.getElementById('pcCanvas');
      const ctx = canvas.getContext('2d');
      const bar = document.getElementById('pcBar');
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

      const idle = FORMA.createIdleController(wrap, 2400);
      const roll = new FORMA.Spring(0, { stiffness: 260, damping: 24 });
      const checkPop = new FORMA.Spring(1, { stiffness: 420, damping: 18 });
      const hoverX = new FORMA.Spring(0.32, { stiffness: 180, damping: 22 });
      const hoverSp = new FORMA.Spring(0, { stiffness: 220, damping: 24 });
      let currentIdx = 0;
      let lastCycle = -1;

      function resizeCanvas() {
        const rect = canvas.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, Math.round(rect.width * dpr));
        const h = Math.max(1, Math.round(rect.height * dpr));
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
        }
        return { w: rect.width || 1, h: rect.height || 1, dpr };
      }

      function pick(i) {
        currentIdx = i;
        roll.stiffness = Number(FORMA.params.snapStiffness) || 260;
        roll.set(i);
        checkPop.snap(0.78);
        checkPop.set(1);
        checkPop.impulse(3.6);
      }

      const advance = () => {
        idle.markInput();
        pick((currentIdx + 1) % regions.length);
      };
      selector.addEventListener('click', (e) => { e.stopPropagation(); advance(); });
      bar.addEventListener('click', advance);
      bar.addEventListener('pointermove', (e) => {
        const r = bar.getBoundingClientRect();
        hoverX.set(FORMA.clamp((e.clientX - r.left) / Math.max(1, r.width), 0.1, 0.9));
        hoverSp.set(1);
      });
      bar.addEventListener('pointerleave', () => {
        hoverX.set(0.32);
        hoverSp.set(0);
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        const spd = Number(FORMA.params.cycleSpeed) || 1.0;

        if (idle.idle) {
          const cyc = Math.floor((t * spd) / 1.35) % regions.length;
          if (cyc !== lastCycle) {
            lastCycle = cyc;
            pick(cyc);
          }
        }

        const pos = roll.step(dt);
        const cp = checkPop.step(dt);
        const hx = hoverX.step(dt);
        const hv = hoverSp.step(dt);
        checkEl.style.transform = 'scale(' + cp.toFixed(3) + ')';

        for (let i = 0; i < regions.length; i++) {
          const diff = i - pos;
          const absD = Math.abs(diff);
          const op = FORMA.clamp(1 - absD * 1.15, 0, 1);
          const yCode = diff * 28;
          const yNum = diff * 32;
          codeEls[i].style.opacity = op.toFixed(3);
          codeEls[i].style.transform = 'translate3d(0, ' + yCode.toFixed(2) + 'px, 0)';
          numEls[i].style.opacity = op.toFixed(3);
          numEls[i].style.transform = 'translate3d(0, ' + yNum.toFixed(2) + 'px, 0)';
        }

        const { w: cw, h: ch, dpr } = resizeCanvas();
        ctx.save();
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, cw, ch);
        const gx = FORMA.lerp(cw * 0.25, cw * 0.75, hx);
        const gy = ch * 0.5;
        const grad = ctx.createRadialGradient(gx, gy, 10, gx, gy, Math.min(cw * 0.28, ch * 0.42, 160));
        grad.addColorStop(0, 'rgba(56, 189, 248, ' + (0.18 + hv * 0.14).toFixed(3) + ')');
        grad.addColorStop(0.5, 'rgba(59, 130, 246, ' + (0.06 + hv * 0.05).toFixed(3) + ')');
        grad.addColorStop(1, 'rgba(59, 130, 246, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, cw, ch);
        ctx.restore();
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
      { key: 'snapTolerance', labelZh: '吸附容差', labelEn: 'Snap Radius', type: 'range', defaultValue: 0.07, min: 0.03, max: 0.12, step: 0.01 },
      { key: 'accent', labelZh: '冰蓝高亮', labelEn: 'Optical Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="sc-card" id="scCard">
        <div class="sc-ambient" id="scAmbient"></div>
        <div class="sc-scene" id="scScene">
          <canvas class="sc-canvas" id="scCanvas"></canvas>
        </div>
        <div class="sc-rail" id="scRail">
          <div class="sc-fill" id="scFill"></div>
          <div class="sc-chevrons" id="scChevrons">› › ›</div>
          <div class="sc-knob" id="scKnob">
            <span class="sc-grip" id="scGrip"><i></i><i></i><i></i></span>
            <svg class="sc-knob-chk" id="scKnobChk" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>
      </div>
    `,
    css: `
      [data-theme="dark"] body, html[data-theme="dark"] body {
        background: #050608;
      }
      .sc-card {
        position: relative;
        width: 440px;
        max-width: calc(100vw - 44px);
        padding: 16px;
        border-radius: 24px;
        background: linear-gradient(180deg, rgba(21, 27, 38, 0.95), rgba(10, 14, 21, 0.98));
        border: 1px solid rgba(148, 184, 224, 0.16);
        box-shadow:
          0 28px 64px rgba(0, 0, 0, 0.68),
          inset 0 1px 0 rgba(255, 255, 255, 0.09);
        display: flex;
        flex-direction: column;
        gap: 14px;
        touch-action: none;
        cursor: ew-resize;
      }
      .sc-ambient {
        position: absolute;
        inset: -26px;
        border-radius: 42px;
        background: radial-gradient(circle at 68% 42%, color-mix(in srgb, var(--accent) 40%, transparent) 0%, rgba(37, 99, 235, 0.18) 40%, transparent 66%);
        filter: blur(28px);
        pointer-events: none;
        opacity: 0.22;
        will-change: opacity;
      }
      .sc-scene {
        position: relative;
        z-index: 1;
        height: 152px;
        border-radius: 17px;
        background: linear-gradient(180deg, rgba(11, 16, 25, 0.98), rgba(7, 10, 16, 0.99));
        border: 1px solid rgba(148, 184, 224, 0.13);
        overflow: hidden;
      }
      .sc-canvas {
        width: 100%;
        height: 100%;
        display: block;
      }
      .sc-rail {
        position: relative;
        z-index: 1;
        height: 46px;
        border-radius: 999px;
        background: rgba(7, 10, 16, 0.95);
        border: 1px solid rgba(148, 184, 224, 0.14);
        box-shadow: inset 0 2px 7px rgba(0, 0, 0, 0.58);
        overflow: hidden;
        cursor: ew-resize;
        touch-action: none;
      }
      .sc-fill {
        position: absolute;
        left: 0;
        top: 0;
        bottom: 0;
        width: 58px;
        border-radius: 999px;
        background: linear-gradient(90deg, rgba(30, 64, 175, 0.45), color-mix(in srgb, var(--accent) 84%, #2563eb));
        box-shadow: 0 0 20px color-mix(in srgb, var(--accent) 36%, transparent);
      }
      .sc-chevrons {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 14px;
        letter-spacing: 0.28em;
        color: rgba(148, 163, 184, 0.38);
        pointer-events: none;
        transition: opacity 200ms ease;
      }
      .sc-knob {
        position: absolute;
        top: 5px;
        left: 5px;
        width: 62px;
        height: 34px;
        border-radius: 999px;
        background: linear-gradient(180deg, rgba(48, 59, 78, 0.97), rgba(24, 31, 45, 0.99));
        border: 1px solid rgba(255, 255, 255, 0.18);
        box-shadow: 0 5px 14px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255, 255, 255, 0.2);
        display: flex;
        align-items: center;
        justify-content: center;
        color: #ffffff;
        transition: background 240ms ease, border-color 240ms ease, box-shadow 240ms ease;
        will-change: transform;
      }
      .sc-knob.ok {
        background: linear-gradient(180deg, #38bdf8, #2563eb);
        border-color: rgba(186, 230, 253, 0.78);
        box-shadow:
          0 0 20px color-mix(in srgb, var(--accent) 76%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.38);
      }
      .sc-grip {
        display: flex;
        gap: 3.5px;
        align-items: center;
      }
      .sc-grip i {
        width: 1.6px;
        height: 12px;
        border-radius: 2px;
        background: rgba(203, 213, 225, 0.72);
      }
      .sc-knob-chk { display: none; }
      .sc-knob.ok .sc-grip { display: none; }
      .sc-knob.ok .sc-knob-chk { display: block; }
    `,
    js: `
      const card = document.getElementById('scCard');
      const ambientEl = document.getElementById('scAmbient');
      const scene = document.getElementById('scScene');
      const canvas = document.getElementById('scCanvas');
      const ctx = canvas.getContext('2d');
      const rail = document.getElementById('scRail');
      const fillEl = document.getElementById('scFill');
      const chevronsEl = document.getElementById('scChevrons');
      const knobEl = document.getElementById('scKnob');

      const idle = FORMA.createIdleController(card, 2600);
      const posSpring = new FORMA.Spring(0.02, { stiffness: 220, damping: 24 });
      const hoverSp = new FORMA.Spring(0, { stiffness: 220, damping: 24 });
      let dragging = false;
      let verified = false;
      let lockFlash = 0;

      function getTarget() {
        return Number(FORMA.params.targetPos) || 0.72;
      }

      function resizeCanvas() {
        const rect = scene.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, Math.round(rect.width * dpr));
        const h = Math.max(1, Math.round(rect.height * dpr));
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
        }
        return { w: rect.width || 1, h: rect.height || 1, dpr };
      }

      function setFromClientX(clientX) {
        const r = rail.getBoundingClientRect();
        const p = FORMA.clamp((clientX - r.left - 34) / Math.max(1, r.width - 72), 0, 1);
        posSpring.set(p);
      }

      function onDown(e) {
        dragging = true;
        verified = false;
        card.setPointerCapture(e.pointerId);
        idle.markInput();
        setFromClientX(e.clientX);
      }
      function onMove(e) {
        hoverSp.set(1);
        if (!dragging) return;
        setFromClientX(e.clientX);
      }
      function onUp() {
        if (!dragging) return;
        dragging = false;
        const tol = Number(FORMA.params.snapTolerance) || 0.07;
        const tgt = getTarget();
        if (Math.abs(posSpring.target - tgt) <= tol) {
          posSpring.set(tgt);
          verified = true;
          lockFlash = 1;
        } else {
          posSpring.set(0.02);
          verified = false;
        }
      }
      card.addEventListener('pointerdown', onDown);
      card.addEventListener('pointermove', onMove);
      card.addEventListener('pointerup', onUp);
      card.addEventListener('pointercancel', onUp);
      card.addEventListener('pointerleave', () => { if (!dragging) hoverSp.set(0); });

      function traceHex(c, cx, cy, r) {
        c.beginPath();
        for (let i = 0; i < 6; i++) {
          const ang = -Math.PI / 2 + (i * Math.PI) / 3;
          const x = cx + Math.cos(ang) * r;
          const y = cy + Math.sin(ang) * r;
          if (i === 0) c.moveTo(x, y);
          else c.lineTo(x, y);
        }
        c.closePath();
      }

      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        const tgt = getTarget();
        const hv = hoverSp.step(dt);
        const wasVerified = verified;

        if (idle.idle && !dragging) {
          const cyc = t % 4.4;
          if (cyc < 0.45) {
            posSpring.set(0.02);
            verified = false;
          } else if (cyc < 2.25) {
            const u = FORMA.smoothstep(0.45, 2.18, cyc);
            posSpring.set(0.02 + u * (tgt - 0.02));
            verified = u > 0.96;
          } else if (cyc < 3.85) {
            posSpring.set(tgt);
            verified = true;
          } else {
            posSpring.set(0.02);
            verified = false;
          }
        }
        if (verified && !wasVerified) lockFlash = 1;
        lockFlash = Math.max(0, lockFlash - dt * 1.9);

        const p = FORMA.clamp(posSpring.step(dt), 0, 1);
        const railW = rail.clientWidth || 408;
        const maxKnobX = Math.max(1, railW - 72);

        knobEl.style.transform = 'translate3d(' + (p * maxKnobX).toFixed(2) + 'px, 0, 0)';
        fillEl.style.width = (34 + p * maxKnobX).toFixed(2) + 'px';
        fillEl.style.opacity = FORMA.clamp((p - 0.015) * 14, 0, 1).toFixed(3);

        knobEl.classList.toggle('ok', verified);
        chevronsEl.style.opacity = verified || p > 0.35 ? '0' : '1';
        ambientEl.style.opacity = verified ? '1' : (0.18 + p * 0.40 + hv * 0.16).toFixed(3);

        // Draw high-craft optical puzzle viewport
        const { w: sw, h: sh, dpr } = resizeCanvas();
        const accent = String(FORMA.params.accent || '#38bdf8');
        ctx.save();
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, sw, sh);

        // Fine precision grid
        ctx.strokeStyle = 'rgba(148, 184, 224, 0.065)';
        ctx.lineWidth = 1;
        for (let x = 16; x < sw; x += 18) {
          ctx.beginPath(); ctx.moveTo(x + 0.5, 0); ctx.lineTo(x + 0.5, sh); ctx.stroke();
        }
        for (let y = 16; y < sh; y += 18) {
          ctx.beginPath(); ctx.moveTo(0, y + 0.5); ctx.lineTo(sw, y + 0.5); ctx.stroke();
        }

        const cy = sh * 0.5;
        const padX = 46;
        const span = Math.max(1, sw - padX * 2);
        const tx = padX + tgt * span;
        const px = padX + p * span;
        const hexR = 30;

        // Horizontal alignment guide beam
        const beamG = ctx.createLinearGradient(0, cy, sw, cy);
        beamG.addColorStop(0, 'transparent');
        beamG.addColorStop(0.2, 'rgba(56, 189, 248, 0.18)');
        beamG.addColorStop(0.8, 'rgba(56, 189, 248, 0.24)');
        beamG.addColorStop(1, 'transparent');
        ctx.strokeStyle = beamG;
        ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(sw, cy); ctx.stroke();

        // Ambient glow behind piece
        const pGlow = ctx.createRadialGradient(px, cy, 4, px, cy, verified ? 84 : 68 + hv * 14);
        pGlow.addColorStop(0, verified ? 'rgba(56, 189, 248, 0.46)' : 'rgba(56, 189, 248, ' + (0.28 + hv * 0.12).toFixed(3) + ')');
        pGlow.addColorStop(0.55, 'rgba(37, 99, 235, 0.14)');
        pGlow.addColorStop(1, 'transparent');
        ctx.fillStyle = pGlow;
        ctx.fillRect(0, 0, sw, sh);

        // Dashed target hexagon cutout
        ctx.save();
        traceHex(ctx, tx, cy, hexR);
        ctx.fillStyle = 'rgba(4, 8, 16, 0.62)';
        ctx.fill();
        ctx.setLineDash([4.5, 4]);
        ctx.strokeStyle = verified ? 'rgba(125, 211, 252, 0.72)' : 'rgba(148, 184, 224, 0.36)';
        ctx.lineWidth = 1.6;
        ctx.stroke();
        ctx.restore();

        // Lock ripple ring
        if (lockFlash > 0.01) {
          ctx.save();
          traceHex(ctx, tx, cy, hexR + (1 - lockFlash) * 26);
          ctx.strokeStyle = accent;
          ctx.globalAlpha = lockFlash * 0.7;
          ctx.lineWidth = 2 * lockFlash;
          ctx.stroke();
          ctx.restore();
        }

        // Faceted glowing ice-blue crystal hexagon piece
        ctx.save();
        ctx.shadowColor = accent;
        ctx.shadowBlur = verified ? 24 : 16 + hv * 8;
        traceHex(ctx, px, cy, hexR);
        const hGrad = ctx.createRadialGradient(px - 8, cy - 10, 4, px, cy, hexR * 1.25);
        hGrad.addColorStop(0, 'rgba(186, 230, 253, 0.56)');
        hGrad.addColorStop(0.52, 'rgba(37, 99, 235, 0.42)');
        hGrad.addColorStop(1, 'rgba(12, 32, 68, 0.78)');
        ctx.fillStyle = hGrad;
        ctx.fill();
        ctx.strokeStyle = verified ? '#bae6fd' : accent;
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.restore();

        // Subtle inner crystal facet lines
        ctx.save();
        traceHex(ctx, px, cy, hexR - 6);
        ctx.strokeStyle = 'rgba(224, 242, 254, 0.22)';
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.restore();

        // Center orb or verified checkmark
        if (verified) {
          ctx.save();
          ctx.shadowColor = accent;
          ctx.shadowBlur = 12;
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 2.8;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.beginPath();
          ctx.moveTo(px - 9, cy + 1);
          ctx.lineTo(px - 2.5, cy + 7.5);
          ctx.lineTo(px + 10.5, cy - 6.5);
          ctx.stroke();
          ctx.restore();
        } else {
          ctx.save();
          ctx.shadowColor = '#e0f2fe';
          ctx.shadowBlur = 10;
          ctx.fillStyle = '#f0f9ff';
          ctx.beginPath();
          ctx.arc(px, cy, 3.6, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
        ctx.restore();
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
        <canvas class="ml-canvas" id="mlCanvas"></canvas>
        <div class="ml-bar" id="mlBar">
          <div class="ml-sweep" id="mlSweep"></div>
          <div class="ml-left" id="mlLeft">
            <svg class="ml-env" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="5" width="18" height="14" rx="2.5"></rect>
              <path d="m4 7 8 6 8-6"></path>
            </svg>
            <div class="ml-email" id="mlEmail">alex@studio.dev</div>
          </div>
          <div class="ml-sent-label" id="mlSentLabel">
            <span class="ml-chk-circle">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                <path d="M5 13l4 4L19 7"></path>
              </svg>
            </span>
            <span>Magic link sent</span>
          </div>
          <button class="ml-btn" id="mlBtn" type="button">
            <span>Send</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M22 2 11 13l-2.5 7L6 13.5 2 11 22 2Z" />
            </svg>
          </button>
        </div>
      </div>
    `,
    css: `
      [data-theme="light"] body, html[data-theme="light"] body {
        background: #f8f9fb;
      }
      .ml-wrap {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 52px 44px;
      }
      .ml-canvas {
        position: absolute;
        inset: -14px -20px;
        width: calc(100% + 40px);
        height: calc(100% + 28px);
        pointer-events: none;
        z-index: 5;
      }
      .ml-bar {
        position: relative;
        z-index: 2;
        width: 446px;
        max-width: calc(100vw - 44px);
        height: 64px;
        padding: 8px 8px 8px 22px;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.98);
        border: 1px solid rgba(15, 23, 42, 0.085);
        box-shadow:
          0 16px 38px rgba(15, 23, 42, 0.065),
          0 2px 5px rgba(15, 23, 42, 0.04),
          inset 0 1px 0 #ffffff;
        display: flex;
        align-items: center;
        justify-content: space-between;
        transition: border-color 300ms ease, box-shadow 300ms ease, background 300ms ease;
        cursor: pointer;
      }
      [data-theme="dark"] .ml-bar {
        background: rgba(24, 28, 38, 0.95);
        border-color: rgba(255, 255, 255, 0.12);
        box-shadow: 0 20px 44px rgba(0, 0, 0, 0.52);
      }
      .ml-bar.sent {
        background: color-mix(in srgb, #38bdf8 9%, #ffffff);
        border-color: color-mix(in srgb, #38bdf8 66%, var(--accent));
        box-shadow:
          0 0 0 4.5px color-mix(in srgb, #38bdf8 13%, transparent),
          0 16px 40px color-mix(in srgb, #38bdf8 20%, rgba(15, 23, 42, 0.05)),
          inset 0 1px 0 rgba(255, 255, 255, 0.94);
      }
      [data-theme="dark"] .ml-bar.sent {
        background: color-mix(in srgb, var(--accent) 20%, rgba(24, 28, 38, 0.96));
      }
      .ml-sweep {
        position: absolute;
        inset: 0;
        border-radius: 999px;
        background: radial-gradient(circle at 82% 50%, color-mix(in srgb, #38bdf8 26%, transparent), transparent 72%);
        pointer-events: none;
        opacity: 0;
        will-change: opacity;
      }
      .ml-left {
        position: relative;
        z-index: 2;
        display: flex;
        align-items: center;
        gap: 12px;
        min-width: 0;
        will-change: opacity, transform;
      }
      .ml-env { color: rgba(148, 163, 184, 0.92); flex-shrink: 0; }
      .ml-email {
        font-size: 16px;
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
        gap: 10px;
        font-size: 16px;
        font-weight: 600;
        color: #0f172a;
        pointer-events: none;
        opacity: 0;
        will-change: opacity, transform;
      }
      [data-theme="dark"] .ml-sent-label { color: #f8fafc; }
      .ml-chk-circle {
        width: 23px;
        height: 23px;
        border-radius: 50%;
        background: linear-gradient(180deg, #3b82f6, var(--accent));
        color: #ffffff;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 4px 12px color-mix(in srgb, var(--accent) 40%, transparent);
      }
      .ml-btn {
        position: relative;
        z-index: 2;
        height: 46px;
        padding: 0 22px;
        border-radius: 999px;
        border: 0;
        background: linear-gradient(180deg, #3b82f6, var(--accent));
        color: #ffffff;
        font-size: 14.5px;
        font-weight: 700;
        display: inline-flex;
        align-items: center;
        gap: 8px;
        cursor: pointer;
        box-shadow: 0 8px 20px color-mix(in srgb, var(--accent) 38%, transparent);
        will-change: opacity, transform;
      }
    `,
    js: `
      const wrap = document.getElementById('mlWrap');
      const canvas = document.getElementById('mlCanvas');
      const ctx = canvas.getContext('2d');
      const bar = document.getElementById('mlBar');
      const sweep = document.getElementById('mlSweep');
      const leftEl = document.getElementById('mlLeft');
      const emailEl = document.getElementById('mlEmail');
      const sentLabel = document.getElementById('mlSentLabel');
      const btn = document.getElementById('mlBtn');

      const idle = FORMA.createIdleController(wrap, 2800);
      let phase = 0;
      let launching = false;
      let hoverTriggered = false;

      function resizeCanvas() {
        const rect = canvas.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, Math.round(rect.width * dpr));
        const h = Math.max(1, Math.round(rect.height * dpr));
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
        }
        return { w: rect.width || 1, h: rect.height || 1, dpr };
      }

      function triggerSend() {
        launching = true;
        if (phase >= 0.78) phase = 0.30;
        else phase = Math.max(phase, 0.30);
      }

      bar.addEventListener('pointerenter', () => {
        if (!hoverTriggered && phase < 0.30) {
          hoverTriggered = true;
          triggerSend();
        }
      });
      bar.addEventListener('pointerleave', () => {
        hoverTriggered = false;
      });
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
          phase += dt * spd * 0.24;
          if (phase > 1.48) {
            if (idle.idle) phase = 0;
            else { launching = false; phase = 1.0; }
          }
        }

        let flightU = -1;
        let sentGlow = 0;

        if (phase < 0.30) {
          // Clean Send pill with subtle optical pulse before auto-launch
          bar.classList.remove('sent');
          leftEl.style.opacity = '1';
          leftEl.style.transform = 'translate3d(0, 0, 0)';
          btn.style.opacity = '1';
          btn.style.transform = 'scale(' + (1 + Math.sin(phase * 18) * 0.015).toFixed(4) + ')';
          sweep.style.opacity = (0.12 + Math.sin(phase * 18) * 0.10).toFixed(3);
          sentLabel.style.opacity = '0';
          sentGlow = 0.14 + Math.sin(phase * 18) * 0.06;
        } else if (phase < 0.80) {
          const u = FORMA.smoothstep(0.30, 0.80, phase);
          flightU = u;
          bar.classList.add('sent');
          leftEl.style.opacity = FORMA.clamp(1 - u * 3.2, 0, 1).toFixed(3);
          leftEl.style.transform = 'translate3d(' + (-u * 14).toFixed(1) + 'px, 0, 0)';
          btn.style.opacity = FORMA.clamp(1 - u * 4.0, 0, 1).toFixed(3);
          btn.style.transform = 'scale(' + (1 - Math.min(u * 0.25, 0.25)).toFixed(3) + ')';
          sweep.style.opacity = (Math.sin(u * Math.PI) * 0.92).toFixed(3);

          const lblOp = FORMA.smoothstep(0.16, 0.56, u);
          sentLabel.style.opacity = lblOp.toFixed(3);
          sentLabel.style.transform = 'translate3d(0, ' + ((1 - lblOp) * 7).toFixed(2) + 'px, 0)';
          sentGlow = 0.34 + u * 0.44;
        } else {
          bar.classList.add('sent');
          leftEl.style.opacity = '0';
          btn.style.opacity = '0';
          sweep.style.opacity = '0';
          sentLabel.style.opacity = '1';
          sentLabel.style.transform = 'translate3d(0, 0, 0)';
          sentGlow = 0.62;
        }

        // Render luminous blue paper-plane flight + contrail on canvas
        const { w: cw, h: ch, dpr } = resizeCanvas();
        const accent = String(FORMA.params.accent || '#2563eb');
        ctx.save();
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, cw, ch);

        if (flightU >= 0) {
          const originX = cw * 0.78;
          const originY = ch * 0.48;
          const fx = originX + flightU * 92;
          const fy = originY - flightU * 54 - Math.sin(flightU * Math.PI) * 14;
          const op = flightU < 0.12 ? flightU / 0.12 : FORMA.clamp(1 - Math.max(0, flightU - 0.64) / 0.36, 0, 1);

          // Curved luminous contrail
          ctx.save();
          ctx.globalAlpha = op * 0.68;
          const trailG = ctx.createLinearGradient(originX - 18, originY + 8, fx, fy);
          trailG.addColorStop(0, 'transparent');
          trailG.addColorStop(0.55, 'rgba(56, 189, 248, 0.48)');
          trailG.addColorStop(1, 'rgba(37, 99, 235, 0.85)');
          ctx.strokeStyle = trailG;
          ctx.lineWidth = 2.2;
          ctx.lineCap = 'round';
          ctx.setLineDash([5, 5]);
          ctx.beginPath();
          ctx.moveTo(originX - 10, originY + 6);
          ctx.quadraticCurveTo(originX + flightU * 38, originY - flightU * 36, fx - 12, fy + 8);
          ctx.stroke();
          ctx.restore();

          // Crisp flying paper plane dart
          ctx.save();
          ctx.translate(fx, fy);
          ctx.rotate((-24 - flightU * 8) * Math.PI / 180);
          const sc = 1.08 - flightU * 0.14;
          ctx.scale(sc, sc);
          ctx.globalAlpha = op;
          ctx.shadowColor = 'rgba(37, 99, 235, 0.42)';
          ctx.shadowBlur = 14;

          ctx.beginPath();
          ctx.moveTo(20, 0);
          ctx.lineTo(-14, -10);
          ctx.lineTo(-8, 0);
          ctx.lineTo(-14, 10);
          ctx.closePath();
          const pGrad = ctx.createLinearGradient(-14, -10, 20, 0);
          pGrad.addColorStop(0, '#38bdf8');
          pGrad.addColorStop(1, accent);
          ctx.fillStyle = pGrad;
          ctx.fill();

          ctx.beginPath();
          ctx.moveTo(20, 0);
          ctx.lineTo(-8, 0);
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.88)';
          ctx.lineWidth = 1.4;
          ctx.stroke();
          ctx.restore();
        }
        ctx.restore();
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
      <div class="px-wrap" id="pxWrap">
        <canvas class="px-canvas" id="pxCanvas"></canvas>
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
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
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
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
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
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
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
      </div>
    `,
    css: `
      [data-theme="dark"] body, html[data-theme="dark"] body {
        background: #040507;
      }
      .px-wrap {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 20px;
      }
      .px-canvas {
        position: absolute;
        inset: -110px;
        width: calc(100% + 220px);
        height: calc(100% + 220px);
        pointer-events: none;
        z-index: 0;
      }
      .px-card {
        position: relative;
        z-index: 1;
        width: 416px;
        max-width: calc(100vw - 44px);
        padding: 20px 22px 22px;
        border-radius: 26px;
        background: linear-gradient(180deg, rgba(22, 28, 39, 0.95), rgba(11, 14, 21, 0.98));
        border: 1px solid rgba(148, 184, 224, 0.16);
        box-shadow:
          0 28px 64px rgba(0, 0, 0, 0.66),
          0 0 46px color-mix(in srgb, var(--accent) 16%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.11);
        display: flex;
        flex-direction: column;
        gap: 20px;
      }
      .px-roles {
        position: relative;
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        padding: 5px;
        border-radius: 999px;
        background: rgba(8, 11, 17, 0.88);
        border: 1px solid rgba(148, 184, 224, 0.12);
      }
      .px-thumb {
        position: absolute;
        top: 5px;
        left: 5px;
        height: calc(100% - 10px);
        border-radius: 999px;
        background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 34%, rgba(30, 58, 138, 0.68)), color-mix(in srgb, var(--accent) 18%, rgba(15, 23, 42, 0.92)));
        border: 1px solid color-mix(in srgb, var(--accent) 55%, transparent);
        box-shadow: 0 0 20px color-mix(in srgb, var(--accent) 30%, transparent);
        pointer-events: none;
        will-change: transform;
      }
      .px-role {
        position: relative;
        z-index: 2;
        border: 0;
        background: transparent;
        padding: 10px 0;
        font-size: 13.5px;
        font-weight: 600;
        color: rgba(148, 163, 184, 0.74);
        cursor: pointer;
        transition: color 200ms ease;
      }
      .px-role.active { color: #f0f9ff; }
      .px-list {
        display: flex;
        flex-direction: column;
        gap: 15px;
        padding: 0 4px;
      }
      .px-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        cursor: pointer;
      }
      .px-meta {
        display: flex;
        align-items: center;
        gap: 13px;
      }
      .px-ico {
        width: 34px;
        height: 34px;
        border-radius: 50%;
        background: rgba(148, 163, 184, 0.08);
        border: 1px solid rgba(148, 163, 184, 0.13);
        color: rgba(148, 163, 184, 0.56);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        transition: all 240ms ease;
      }
      .px-row.active .px-ico {
        background: color-mix(in srgb, var(--accent) 18%, rgba(15, 23, 42, 0.85));
        border-color: color-mix(in srgb, var(--accent) 44%, transparent);
        color: #bae6fd;
        box-shadow: 0 0 14px color-mix(in srgb, var(--accent) 28%, transparent);
      }
      .px-name {
        font-size: 15.5px;
        font-weight: 600;
        color: rgba(148, 163, 184, 0.58);
        transition: color 220ms ease;
      }
      .px-row.active .px-name { color: #f8fafc; }
      .px-sw {
        position: relative;
        width: 54px;
        height: 30px;
        border-radius: 999px;
        border: 1px solid rgba(148, 163, 184, 0.17);
        background: rgba(14, 19, 29, 0.92);
        cursor: pointer;
        padding: 0;
        transition: background 240ms ease, border-color 240ms ease, box-shadow 240ms ease;
      }
      .px-sw.on {
        background: linear-gradient(90deg, #2563eb, var(--accent));
        border-color: color-mix(in srgb, var(--accent) 74%, #ffffff);
        box-shadow: 0 0 18px color-mix(in srgb, var(--accent) 56%, transparent);
      }
      .px-sw i {
        position: absolute;
        top: 2px;
        left: 2px;
        width: 24px;
        height: 24px;
        border-radius: 50%;
        background: #ffffff;
        box-shadow: 0 2px 7px rgba(0, 0, 0, 0.38);
        will-change: transform;
      }
    `,
    js: `
      const wrap = document.getElementById('pxWrap');
      const canvas = document.getElementById('pxCanvas');
      const ctx = canvas.getContext('2d');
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
      const hoverX = new FORMA.Spring(0.5, { stiffness: 180, damping: 22 });
      const hoverY = new FORMA.Spring(0.5, { stiffness: 180, damping: 22 });
      const hoverSp = new FORMA.Spring(0, { stiffness: 220, damping: 24 });
      const idle = FORMA.createIdleController(card, 2600);

      function resizeCanvas() {
        const rect = canvas.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, Math.round(rect.width * dpr));
        const h = Math.max(1, Math.round(rect.height * dpr));
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
        }
        return { w: rect.width || 1, h: rect.height || 1, dpr };
      }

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

      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        hoverX.set(FORMA.clamp((e.clientX - r.left) / Math.max(1, r.width), 0.1, 0.9));
        hoverY.set(FORMA.clamp((e.clientY - r.top) / Math.max(1, r.height), 0.1, 0.9));
        hoverSp.set(1);
      });
      card.addEventListener('pointerleave', () => hoverSp.set(0));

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
          const mod = (t * spd) % 4.4;
          const cyc = mod < 0.8 ? 0 : mod < 1.9 ? 1 : mod < 3.5 ? 2 : 0;
          if (cyc !== lastCycle) {
            lastCycle = cyc;
            applyRole(cyc);
          }
        }

        const rv = roleSpring.step(dt);
        const tw = ((rolesWrap.clientWidth || 362) - 10) / 3;
        thumbEl.style.width = tw.toFixed(2) + 'px';
        thumbEl.style.transform = 'translate3d(' + (rv * tw).toFixed(2) + 'px, 0, 0)';

        let activeSum = 0;
        for (let i = 0; i < 3; i++) {
          const v = FORMA.clamp(springs[i].step(dt), 0, 1);
          activeSum += v;
          knobs[i].style.transform = 'translate3d(' + (v * 24).toFixed(2) + 'px, 0, 0)';
        }

        const hx = hoverX.step(dt);
        const hy = hoverY.step(dt);
        const hv = hoverSp.step(dt);
        const { w: cw, h: ch, dpr } = resizeCanvas();
        ctx.save();
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, cw, ch);
        const gx = FORMA.lerp(cw * (0.28 + rv * 0.22), cw * hx, hv * 0.65);
        const gy = FORMA.lerp(ch * 0.52, ch * hy, hv * 0.65);
        const energy = activeSum / 3;
        const grad = ctx.createRadialGradient(gx, gy, 14, gx, gy, cw * (0.36 + energy * 0.16));
        grad.addColorStop(0, 'rgba(56, 189, 248, ' + (0.14 + energy * 0.20 + hv * 0.10).toFixed(3) + ')');
        grad.addColorStop(0.55, 'rgba(37, 99, 235, ' + (0.06 + energy * 0.10).toFixed(3) + ')');
        grad.addColorStop(1, 'transparent');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, cw, ch);
        ctx.restore();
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
      { key: 'inkWidth', labelZh: '基础笔宽', labelEn: 'Base Ink Width', type: 'range', defaultValue: 3.2, min: 1.8, max: 5.5, step: 0.2, unit: 'px' },
      { key: 'demoSpeed', labelZh: '书写速度', labelEn: 'Demo Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1, unit: 'x' },
      { key: 'accent', labelZh: '笔尖光点色', labelEn: 'Nib Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="sp-card" id="spCard">
        <canvas class="sp-canvas" id="spCanvas" width="452" height="212"></canvas>
        <div class="sp-baseline"></div>
        <span class="sp-x">×</span>
        <button class="sp-signed" id="spSigned" type="button" title="Click to clear & replay">Signed ✓</button>
      </div>
    `,
    css: `
      .sp-card {
        position: relative;
        width: 452px;
        max-width: calc(100vw - 44px);
        height: 212px;
        border-radius: 24px;
        background: #ffffff;
        border: 1px solid rgba(15, 23, 42, 0.085);
        box-shadow:
          0 18px 46px rgba(15, 23, 42, 0.065),
          0 2px 6px rgba(15, 23, 42, 0.03),
          inset 0 1px 0 #ffffff;
        overflow: hidden;
        cursor: crosshair;
        touch-action: none;
        transition: border-color 220ms ease, box-shadow 220ms ease;
      }
      .sp-card:hover {
        border-color: color-mix(in srgb, var(--accent) 42%, rgba(15, 23, 42, 0.09));
        box-shadow:
          0 22px 52px color-mix(in srgb, var(--accent) 12%, rgba(15, 23, 42, 0.08)),
          inset 0 1px 0 #ffffff;
      }
      [data-theme="dark"] .sp-card {
        background: rgba(24, 28, 38, 0.95);
        border-color: rgba(255, 255, 255, 0.11);
        box-shadow: 0 22px 48px rgba(0, 0, 0, 0.54);
      }
      .sp-canvas {
        width: 100%;
        height: 100%;
        display: block;
      }
      .sp-baseline {
        position: absolute;
        left: 30px;
        right: 30px;
        bottom: 46px;
        height: 1px;
        background: rgba(148, 163, 184, 0.25);
        pointer-events: none;
      }
      .sp-x {
        position: absolute;
        left: 30px;
        bottom: 48px;
        font-size: 13.5px;
        font-weight: 500;
        color: rgba(148, 163, 184, 0.65);
        pointer-events: none;
      }
      .sp-signed {
        position: absolute;
        right: 18px;
        bottom: 12px;
        padding: 4px 12px;
        border-radius: 999px;
        border: 1px solid color-mix(in srgb, var(--accent) 42%, transparent);
        background: color-mix(in srgb, var(--accent) 11%, #ffffff);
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

      const W = 452, H = 212;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.scale(dpr, dpr);

      const knots = [
        [72, 148], [80, 106], [100, 62], [124, 52], [130, 72], [116, 116],
        [94, 158], [118, 136], [144, 102], [160, 110], [148, 144], [168, 128],
        [190, 106], [202, 134], [218, 98], [242, 66], [236, 116], [224, 146],
        [250, 110], [270, 102], [262, 138], [288, 120], [316, 114], [332, 132],
        [360, 120], [386, 114]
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

      const idle = FORMA.createIdleController(card, 3000);
      let userStrokes = [];
      let currentStroke = null;
      let userMode = false;
      let demoPhase = 0.16;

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
          const w = FORMA.clamp(baseW * (1.36 - dist * 0.08) * taper, baseW * 0.38, baseW * 1.44);
          ctx.lineWidth = w;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
        if (showNib && limit >= 2) {
          const tip = pts[limit - 1];
          const g = ctx.createRadialGradient(tip.x, tip.y, 1, tip.x, tip.y, 16);
          g.addColorStop(0, nibCol);
          g.addColorStop(1, 'transparent');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(tip.x, tip.y, 16, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(tip.x, tip.y, 3.0, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      canvas.addEventListener('pointerdown', (e) => {
        idle.markInput();
        canvas.setPointerCapture(e.pointerId);
        const r = canvas.getBoundingClientRect();
        const pt = { x: (e.clientX - r.left) * (W / (r.width || W)), y: (e.clientY - r.top) * (H / (r.height || H)) };
        if (!userMode) {
          userMode = true;
          userStrokes = [];
        }
        currentStroke = [pt];
        userStrokes.push(currentStroke);
        signedBtn.classList.remove('show');
      });
      canvas.addEventListener('pointermove', (e) => {
        if (!currentStroke) return;
        const r = canvas.getBoundingClientRect();
        const pt = { x: (e.clientX - r.left) * (W / (r.width || W)), y: (e.clientY - r.top) * (H / (r.height || H)) };
        const prev = currentStroke[currentStroke.length - 1];
        if (!prev || Math.hypot(pt.x - prev.x, pt.y - prev.y) >= 1.5) {
          currentStroke.push(pt);
        }
      });
      const endStroke = () => {
        if (!currentStroke) return;
        const totalPts = userStrokes.reduce((acc, s) => acc + s.length, 0);
        currentStroke = null;
        if (totalPts < 4) {
          // Simple click replays the calligraphy demo cleanly
          userMode = false;
          userStrokes = [];
          demoPhase = 0.04;
          signedBtn.classList.remove('show');
        } else {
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
        const baseW = Number(FORMA.params.inkWidth) || 3.2;
        const spd = Number(FORMA.params.demoSpeed) || 1.0;
        const col = inkStrokeColor();
        const nibCol = String(FORMA.params.accent || '#38bdf8');

        ctx.clearRect(0, 0, W, H);
        if (userMode) {
          for (let s = 0; s < userStrokes.length; s++) {
            const isLive = userStrokes[s] === currentStroke;
            drawSegmentList(userStrokes[s], userStrokes[s].length, baseW, col, isLive, nibCol);
          }
        } else {
          demoPhase += dt * spd * 0.35;
          if (demoPhase > 1.52) demoPhase = 0;
          const drawP = FORMA.clamp(demoPhase / 0.88, 0, 1);
          const cnt = Math.floor(drawP * demoPts.length);
          const done = drawP >= 0.995;
          drawSegmentList(demoPts, cnt, baseW, col, !done && cnt > 2, nibCol);
          signedBtn.classList.toggle('show', done);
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
        <canvas class="pl-canvas" id="plCanvas"></canvas>
        <div class="pl-capsule" id="plCapsule">
          <div class="pl-lock-icon" id="plLockIcon" aria-hidden="true">
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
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
      [data-theme="dark"] body, html[data-theme="dark"] body {
        background: #050608;
      }
      .pl-wrap {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 36px;
        outline: none;
        cursor: pointer;
      }
      .pl-canvas {
        position: absolute;
        inset: -110px;
        width: calc(100% + 220px);
        height: calc(100% + 220px);
        pointer-events: none;
        z-index: 0;
      }
      .pl-capsule {
        position: relative;
        z-index: 1;
        width: 344px;
        max-width: calc(100vw - 48px);
        height: 98px;
        border-radius: 24px;
        background: linear-gradient(180deg, rgba(24, 30, 42, 0.95), rgba(10, 14, 21, 0.98));
        border: 1px solid rgba(148, 184, 224, 0.16);
        box-shadow:
          0 26px 60px rgba(0, 0, 0, 0.70),
          inset 0 1px 0 rgba(255, 255, 255, 0.12),
          inset 0 -1px 0 rgba(0, 0, 0, 0.42);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 14px;
        transition: border-color 280ms ease, box-shadow 280ms ease;
        will-change: transform;
      }
      .pl-capsule.unlocked {
        border-color: color-mix(in srgb, var(--accent) 44%, rgba(148, 184, 224, 0.2));
        box-shadow:
          0 26px 60px rgba(0, 0, 0, 0.70),
          0 0 26px color-mix(in srgb, var(--accent) 22%, transparent),
          inset 0 1px 0 rgba(224, 242, 254, 0.22);
      }
      .pl-lock-icon {
        color: rgba(148, 163, 184, 0.60);
        transition: color 260ms ease, filter 260ms ease;
      }
      .pl-capsule.unlocked .pl-lock-icon {
        color: #bae6fd;
        filter: drop-shadow(0 0 10px #38bdf8);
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
        gap: 26px;
        align-items: center;
      }
      .pl-dot {
        width: 14px;
        height: 14px;
        border-radius: 50%;
        border: 1.5px solid rgba(148, 184, 224, 0.24);
        background: rgba(15, 23, 42, 0.68);
        will-change: transform;
        transition: background 180ms ease, border-color 180ms ease, box-shadow 200ms ease;
      }
      .pl-dot.active {
        border-color: color-mix(in srgb, var(--accent) 62%, transparent);
        box-shadow: 0 0 8px color-mix(in srgb, var(--accent) 30%, transparent);
      }
      .pl-dot.filled {
        background: radial-gradient(circle at 38% 35%, #f0f9ff 0%, #7dd3fc 42%, #2563eb 100%);
        border-color: #bae6fd;
        box-shadow:
          0 0 10px #38bdf8,
          0 0 22px rgba(37, 99, 235, 0.78);
      }
      .pl-dot.err {
        background: radial-gradient(circle at 38% 35%, #fecaca 0%, #ff453a 100%);
        border-color: #fca5a5;
        box-shadow: 0 0 14px rgba(255, 69, 58, 0.62);
      }
    `,
    js: `
      const wrap = document.getElementById('plWrap');
      const canvas = document.getElementById('plCanvas');
      const ctx = canvas.getContext('2d');
      const capsule = document.getElementById('plCapsule');
      const dots = Array.from(document.getElementById('plDots').querySelectorAll('.pl-dot'));

      const idle = FORMA.createIdleController(wrap, 2800);
      const dotSprings = dots.map(() => new FORMA.Spring(1, { stiffness: 420, damping: 16 }));
      const shakeSpring = new FORMA.Spring(0, { stiffness: 620, damping: 14 });
      const hoverSp = new FORMA.Spring(0, { stiffness: 220, damping: 24 });

      let phase = 0.45;
      let lastFilled = 0;
      let manualCount = 0;
      let manualState = 'fill';
      let rippleAge = 1;

      function resizeCanvas() {
        const rect = canvas.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, Math.round(rect.width * dpr));
        const h = Math.max(1, Math.round(rect.height * dpr));
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
        }
        return { w: rect.width || 1, h: rect.height || 1, dpr };
      }

      function renderState(filled, unlocked, err) {
        capsule.classList.toggle('unlocked', unlocked);
        dots.forEach((d, i) => {
          d.classList.remove('filled', 'active', 'err');
          if (err) d.classList.add('err');
          else if (i < filled) d.classList.add('filled');
          else if (i === filled && !unlocked) d.classList.add('active');
        });
      }

      wrap.addEventListener('pointerenter', () => hoverSp.set(1));
      wrap.addEventListener('pointerleave', () => hoverSp.set(0));
      wrap.addEventListener('click', () => {
        idle.markInput();
        manualCount = (manualCount % 4) + 1;
        dotSprings[manualCount - 1].snap(0.65);
        dotSprings[manualCount - 1].set(1);
        dotSprings[manualCount - 1].impulse(5.0);
        if (manualCount === 4) {
          manualState = manualState === 'err' ? 'ok' : 'err';
          if (manualState === 'err') {
            const amp = Number(FORMA.params.shakeAmp) || 14;
            shakeSpring.impulse(amp * 18);
          } else {
            rippleAge = 0;
          }
        } else {
          manualState = 'fill';
        }
        renderState(manualCount, manualState === 'ok' && manualCount === 4, manualState === 'err' && manualCount === 4);
      });

      FORMA.createLoop(({ dt }) => {
        const spd = Number(FORMA.params.cycleSpeed) || 1.0;
        const hv = hoverSp.step(dt);
        let activeFilled = manualCount;
        let isUnlocked = manualState === 'ok' && manualCount === 4;

        if (idle.idle) {
          phase = (phase + dt * spd) % 5.0;
          let filled = 0;
          let unlocked = false;
          if (phase < 2.2) {
            filled = Math.min(4, Math.floor(phase / 0.55) + 1);
          } else if (phase < 3.6) {
            filled = 4;
            unlocked = true;
          } else if (phase < 4.2) {
            filled = 0;
          } else {
            filled = 1;
          }

          if (filled > lastFilled) {
            for (let i = lastFilled; i < filled; i++) {
              dotSprings[i].snap(0.65);
              dotSprings[i].set(1);
              dotSprings[i].impulse(4.4);
            }
            if (filled === 4) rippleAge = 0;
          }
          lastFilled = filled;
          activeFilled = filled;
          isUnlocked = unlocked;
          renderState(filled, unlocked, false);
        }

        rippleAge = Math.min(1, rippleAge + dt * 1.45);

        const sx = shakeSpring.step(dt);
        capsule.style.transform = 'translate3d(' + sx.toFixed(2) + 'px, 0, 0)';
        for (let i = 0; i < 4; i++) {
          dots[i].style.transform = 'scale(' + dotSprings[i].step(dt).toFixed(3) + ')';
        }

        const { w: cw, h: ch, dpr } = resizeCanvas();
        const accent = String(FORMA.params.accent || '#38bdf8');
        ctx.save();
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, cw, ch);

        const cx = cw * 0.5;
        const cy = ch * 0.54;
        const glowIntensity = (0.06 + (activeFilled / 4) * 0.16 + (isUnlocked ? 0.10 : 0) + hv * 0.08);
        const aura = ctx.createRadialGradient(cx, cy, 12, cx, cy, cw * 0.36);
        aura.addColorStop(0, 'rgba(56, 189, 248, ' + glowIntensity.toFixed(3) + ')');
        aura.addColorStop(0.55, 'rgba(37, 99, 235, ' + (glowIntensity * 0.45).toFixed(3) + ')');
        aura.addColorStop(1, 'transparent');
        ctx.fillStyle = aura;
        ctx.fillRect(0, 0, cw, ch);

        if (rippleAge < 1) {
          const pad = rippleAge * 26;
          const rw = 344 + pad * 2;
          const rh = 98 + pad * 2;
          ctx.beginPath();
          ctx.roundRect(cx - rw * 0.5, ch * 0.5 - rh * 0.5, rw, rh, 24 + pad * 0.4);
          ctx.strokeStyle = accent;
          ctx.globalAlpha = (1 - rippleAge) * 0.42;
          ctx.lineWidth = 1.6 * (1 - rippleAge * 0.4);
          ctx.stroke();
        }
        ctx.restore();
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
        <canvas class="fl-canvas" id="flCanvas"></canvas>
        <div class="fl-box" id="flBox">
          <label class="fl-label" id="flLabel" for="flInput">Workspace Email</label>
          <div class="fl-field-row">
            <span class="fl-mirror" id="flMirror"></span>
            <span class="fl-caret" id="flCaret"></span>
          </div>
          <input class="fl-input" id="flInput" type="text" value="" autocomplete="off" spellcheck="false" />
          <span class="fl-valid" id="flValid" aria-hidden="true">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="M5 13l4 4L19 7" />
            </svg>
          </span>
        </div>
      </div>
    `,
    css: `
      .fl-wrap {
        position: relative;
        width: 446px;
        max-width: calc(100vw - 44px);
        padding: 26px 0;
      }
      .fl-canvas {
        position: absolute;
        inset: -110px;
        width: calc(100% + 220px);
        height: calc(100% + 220px);
        pointer-events: none;
        z-index: 0;
      }
      .fl-box {
        position: relative;
        z-index: 1;
        height: 64px;
        border-radius: 16px;
        background: #ffffff;
        border: 1.5px solid rgba(15, 23, 42, 0.095);
        box-shadow: 0 12px 32px rgba(15, 23, 42, 0.055);
        display: flex;
        align-items: center;
        padding: 0 16px 0 20px;
        transition: border-color 220ms ease, box-shadow 220ms ease;
      }
      [data-theme="dark"] .fl-box {
        background: rgba(24, 28, 38, 0.95);
        border-color: rgba(255, 255, 255, 0.12);
      }
      .fl-box.focused {
        border-color: color-mix(in srgb, var(--accent) 88%, #60a5fa);
        box-shadow:
          0 0 0 4.5px color-mix(in srgb, var(--accent) 13%, transparent),
          0 14px 34px color-mix(in srgb, var(--accent) 14%, transparent);
      }
      .fl-label {
        position: absolute;
        left: 16px;
        top: 50%;
        padding: 0 7px;
        border-radius: 4px;
        background: #ffffff;
        font-size: 15.5px;
        font-weight: 500;
        color: rgba(100, 116, 139, 0.86);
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
        font-size: 16px;
        font-weight: 600;
        color: #0f172a;
        white-space: pre;
      }
      [data-theme="dark"] .fl-mirror { color: #f8fafc; }
      .fl-caret {
        width: 1.8px;
        height: 21px;
        margin-left: 1.5px;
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
        width: 26px;
        height: 26px;
        border-radius: 50%;
        background: color-mix(in srgb, var(--accent) 14%, #e0f2fe);
        border: 1.5px solid color-mix(in srgb, var(--accent) 48%, transparent);
        color: var(--accent);
        box-shadow: 0 2px 10px color-mix(in srgb, var(--accent) 20%, transparent);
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
      const canvas = document.getElementById('flCanvas');
      const ctx = canvas.getContext('2d');
      const box = document.getElementById('flBox');
      const label = document.getElementById('flLabel');
      const mirror = document.getElementById('flMirror');
      const input = document.getElementById('flInput');
      const validEl = document.getElementById('flValid');

      const idle = FORMA.createIdleController(wrap, 2600);
      const floatSpring = new FORMA.Spring(0, { stiffness: 300, damping: 24 });
      const validSpring = new FORMA.Spring(0, { stiffness: 380, damping: 20 });
      const hoverX = new FORMA.Spring(0.5, { stiffness: 180, damping: 22 });
      const hoverSp = new FORMA.Spring(0, { stiffness: 220, damping: 24 });
      let focused = false;
      let hovered = false;

      function resizeCanvas() {
        const rect = canvas.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, Math.round(rect.width * dpr));
        const h = Math.max(1, Math.round(rect.height * dpr));
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
        }
        return { w: rect.width || 1, h: rect.height || 1, dpr };
      }

      function isValidEmail(v) {
        return v.includes('@') && /\.[a-z]{4,}$/i.test(v);
      }

      function updateFloat() {
        const val = input.value;
        mirror.textContent = val;
        const active = focused || hovered;
        const up = active || val.length > 0;
        floatSpring.stiffness = Number(FORMA.params.floatStiffness) || 300;
        floatSpring.set(up ? 1 : 0);
        validSpring.set(isValidEmail(val) ? 1 : 0);
        box.classList.toggle('focused', active);
      }

      box.addEventListener('pointerenter', () => {
        hovered = true;
        hoverSp.set(1);
        updateFloat();
      });
      box.addEventListener('pointermove', (e) => {
        const r = box.getBoundingClientRect();
        hoverX.set(FORMA.clamp((e.clientX - r.left) / Math.max(1, r.width), 0.1, 0.9));
      });
      box.addEventListener('pointerleave', () => {
        hovered = false;
        hoverSp.set(0);
        updateFloat();
      });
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
          const mod = t % 4.8;
          if (mod < 1.0) {
            focused = false;
            input.value = '';
          } else if (mod < 4.1) {
            focused = true;
            const chars = Math.floor(FORMA.clamp((mod - 1.05) / 1.15, 0, 1) * demoEmail.length);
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
        const ty = -50 - f * 158;
        const sc = 1 - f * 0.24;
        label.style.transform = 'translate3d(0, ' + ty.toFixed(1) + '%, 0) scale(' + sc.toFixed(3) + ')';

        const vp = FORMA.clamp(validSpring.step(dt), 0, 1.2);
        validEl.style.opacity = FORMA.clamp(vp, 0, 1).toFixed(3);
        validEl.style.transform = 'scale(' + (0.55 + vp * 0.45).toFixed(3) + ')';

        const hx = hoverX.step(dt);
        const hv = hoverSp.step(dt);
        const { w: cw, h: ch, dpr } = resizeCanvas();
        ctx.save();
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, cw, ch);
        const activeStrength = Math.max(f * 0.65, hv);
        if (activeStrength > 0.01) {
          const gx = FORMA.lerp(cw * 0.25, cw * 0.75, hx);
          const gy = ch * 0.5;
          const grad = ctx.createRadialGradient(gx, gy, 10, gx, gy, Math.min(cw * 0.28, ch * 0.42, 155));
          grad.addColorStop(0, 'rgba(59, 130, 246, ' + (0.14 * activeStrength).toFixed(3) + ')');
          grad.addColorStop(0.5, 'rgba(56, 189, 248, ' + (0.05 * activeStrength).toFixed(3) + ')');
          grad.addColorStop(1, 'rgba(56, 189, 248, 0)');
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, cw, ch);
        }
        ctx.restore();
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
          <canvas class="pk-canvas" id="pkCanvas" width="168" height="168"></canvas>
        </div>
        <div class="pk-label" id="pkLabel">Passkey</div>
        <div class="pk-prog"><i id="pkProgFill"></i></div>
      </div>
    `,
    css: `
      [data-theme="dark"] body, html[data-theme="dark"] body {
        background: #050608;
      }
      .pk-card {
        position: relative;
        width: 288px;
        height: 274px;
        border-radius: 30px;
        background:
          radial-gradient(circle at 50% 42%, rgba(37, 99, 235, 0.16) 0%, transparent 64%),
          linear-gradient(180deg, rgba(22, 28, 42, 0.96), rgba(9, 13, 21, 0.99));
        border: 1px solid rgba(148, 184, 224, 0.17);
        box-shadow:
          0 30px 68px rgba(0, 0, 0, 0.68),
          0 0 42px rgba(56, 189, 248, 0.13),
          inset 0 1px 0 rgba(255, 255, 255, 0.11);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 12px;
        cursor: pointer;
        transition: border-color 220ms ease, box-shadow 220ms ease;
        will-change: transform;
      }
      .pk-card:hover {
        border-color: rgba(125, 211, 252, 0.34);
        box-shadow:
          0 32px 72px rgba(0, 0, 0, 0.72),
          0 0 54px rgba(56, 189, 248, 0.24),
          inset 0 1px 0 rgba(224, 242, 254, 0.2);
      }
      .pk-canvas-wrap {
        width: 168px;
        height: 168px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .pk-canvas {
        width: 168px;
        height: 168px;
        display: block;
      }
      .pk-label {
        font-size: 13.5px;
        font-weight: 600;
        letter-spacing: 0.015em;
        color: rgba(148, 163, 184, 0.84);
        transition: color 240ms ease;
      }
      .pk-label.active { color: #e2f1ff; }
      .pk-label.ok { color: #7dd3fc; }
      .pk-prog {
        width: 64px;
        height: 3.5px;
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
        box-shadow: 0 0 12px var(--accent);
        will-change: width;
      }
    `,
    js: `
      const card = document.getElementById('pkCard');
      const labelEl = document.getElementById('pkLabel');
      const progFill = document.getElementById('pkProgFill');
      const canvas = document.getElementById('pkCanvas');
      const ctx = canvas.getContext('2d');

      const SIZE = 168;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = SIZE * dpr;
      canvas.height = SIZE * dpr;
      ctx.scale(dpr, dpr);

      const idle = FORMA.createIdleController(card, 2800);
      const pop = new FORMA.Spring(1, { stiffness: 360, damping: 18 });
      const hoverSp = new FORMA.Spring(0, { stiffness: 220, damping: 24 });
      let phase = 0.08;

      card.addEventListener('pointerenter', () => {
        hoverSp.set(1);
        if (phase < 0.16) phase = 0.22;
      });
      card.addEventListener('pointerleave', () => hoverSp.set(0));
      card.addEventListener('click', () => {
        idle.markInput();
        phase = phase >= 0.78 ? 0.18 : 0.82;
        pop.impulse(-1.8);
      });

      const ridges = [
        { rx: 7, ry: 10, segs: [[-2.3, 0.85], [1.4, 2.8]] },
        { rx: 13, ry: 17.5, segs: [[-2.7, -0.3], [0.2, 1.9], [2.4, 3.1]] },
        { rx: 19, ry: 24.5, segs: [[-2.9, -1.0], [-0.5, 1.3], [1.8, 2.9]] },
        { rx: 25, ry: 31.5, segs: [[-2.4, -0.2], [0.4, 2.2], [2.7, 3.2]] },
        { rx: 31, ry: 38.5, segs: [[-2.7, -1.1], [-0.6, 0.9], [1.4, 2.7]] },
        { rx: 37, ry: 45, segs: [[-2.2, -0.35], [0.55, 1.85]] }
      ];

      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        const spd = Number(FORMA.params.pulseSpeed) || 1.0;
        const count = Math.max(2, Math.round(Number(FORMA.params.waveDensity) || 3));
        const accent = String(FORMA.params.accent || '#38bdf8');
        const hv = hoverSp.step(dt);

        if (idle.idle) {
          phase += dt * spd * (0.31 + hv * 0.14);
          if (phase > 1.08) phase = 0;
        } else {
          if (phase < 0.78) phase = Math.min(0.84, phase + dt * 0.42);
          else if (phase < 1.0) phase = Math.min(1.0, phase + dt * 0.4);
        }

        const isIdle = phase < 0.15;
        const isDone = phase >= 0.78;
        const scanP = FORMA.clamp((phase - 0.15) / 0.60, 0, 1);
        const fpAlpha = 1 - FORMA.smoothstep(0.73, 0.80, phase);
        const doneP = FORMA.smoothstep(0.79, 0.88, phase);

        labelEl.textContent = isDone ? 'Verified' : (isIdle ? 'Passkey' : 'Verifying Passkey');
        labelEl.className = 'pk-label' + (isDone ? ' ok' : (!isIdle ? ' active' : ''));
        progFill.style.width = ((isDone ? 1 : scanP) * 100).toFixed(1) + '%';

        card.style.transform = 'scale(' + (pop.step(dt) + hv * 0.018).toFixed(3) + ')';

        ctx.clearRect(0, 0, SIZE, SIZE);
        const cx = SIZE * 0.5;
        const cy = SIZE * 0.5;

        // Ambient sapphire glow
        const aura = ctx.createRadialGradient(cx, cy, 12, cx, cy, 82);
        const auraA = isDone ? 0.46 : (isIdle ? 0.16 + hv * 0.14 : 0.34 + hv * 0.14);
        aura.addColorStop(0, 'rgba(56, 189, 248, ' + auraA.toFixed(3) + ')');
        aura.addColorStop(0.55, 'rgba(37, 99, 235, ' + (0.14 + hv * 0.08).toFixed(3) + ')');
        aura.addColorStop(1, 'transparent');
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(cx, cy, 82, 0, Math.PI * 2);
        ctx.fill();

        // Concentric pulse waves
        if (!isIdle || hv > 0.05) {
          for (let i = 0; i < count; i++) {
            const p = (t * 0.52 * spd + i / count) % 1;
            const r = 44 + p * 38;
            ctx.beginPath();
            ctx.arc(cx, cy, r, 0, Math.PI * 2);
            ctx.strokeStyle = accent;
            ctx.globalAlpha = (1 - p) * (isDone ? 0.38 : 0.48) * (isIdle ? hv : 1);
            ctx.lineWidth = 1.3;
            ctx.stroke();
          }
          ctx.globalAlpha = 1;
        }

        // Recessed scanner bezel circle
        ctx.beginPath();
        ctx.arc(cx, cy, 50, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(10, 14, 22, 0.88)';
        ctx.fill();
        ctx.strokeStyle = isDone ? 'rgba(125, 211, 252, 0.62)' : 'rgba(148, 184, 224, ' + (0.18 + hv * 0.14).toFixed(3) + ')';
        ctx.lineWidth = 1.3;
        ctx.stroke();

        // Fingerprint with upward liquid scan fill
        if (fpAlpha > 0.01) {
          ctx.save();
          ctx.beginPath();
          ctx.arc(cx, cy, 46, 0, Math.PI * 2);
          ctx.clip();

          // Unlit dim ridges
          ctx.globalAlpha = fpAlpha;
          for (const rd of ridges) {
            for (const [a1, a2] of rd.segs) {
              ctx.beginPath();
              ctx.ellipse(cx, cy + 2, rd.rx, rd.ry, 0, a1, a2);
              ctx.strokeStyle = 'rgba(156, 186, 218, 0.30)';
              ctx.lineWidth = 2.0;
              ctx.lineCap = 'round';
              ctx.stroke();
            }
          }

          // Illuminated ridges rising from bottom to top
          const horizonY = FORMA.lerp(cy + 46, cy - 48, isIdle ? 0.08 + hv * 0.12 : scanP);
          ctx.save();
          ctx.beginPath();
          ctx.rect(cx - 48, horizonY, 96, 102);
          ctx.clip();
          for (const rd of ridges) {
            for (const [a1, a2] of rd.segs) {
              ctx.beginPath();
              ctx.ellipse(cx, cy + 2, rd.rx, rd.ry, 0, a1, a2);
              ctx.strokeStyle = '#bae6fd';
              ctx.shadowColor = accent;
              ctx.shadowBlur = 10;
              ctx.lineWidth = 2.2;
              ctx.globalAlpha = fpAlpha * (isIdle ? 0.48 : 0.96);
              ctx.stroke();
            }
          }
          ctx.restore();

          // Luminous cyan horizon scan bar
          if (!isIdle && scanP < 0.97) {
            const beamG = ctx.createLinearGradient(0, horizonY - 10, 0, horizonY + 16);
            beamG.addColorStop(0, 'transparent');
            beamG.addColorStop(0.45, accent);
            beamG.addColorStop(1, 'transparent');
            ctx.fillStyle = beamG;
            ctx.globalAlpha = fpAlpha * (0.55 + hv * 0.18);
            ctx.fillRect(cx - 46, horizonY - 10, 92, 26);

            ctx.globalAlpha = fpAlpha * 0.98;
            ctx.shadowColor = accent;
            ctx.shadowBlur = 12;
            ctx.strokeStyle = '#f0f9ff';
            ctx.lineWidth = 1.9;
            ctx.beginPath();
            ctx.moveTo(cx - 40, horizonY);
            ctx.lineTo(cx + 40, horizonY);
            ctx.stroke();
          }
          ctx.restore();
        }

        // Verified blue medallion + crisp white checkmark
        if (doneP > 0.01) {
          ctx.save();
          ctx.globalAlpha = doneP;
          const r = 32 * (0.76 + 0.24 * doneP);
          const mg = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
          mg.addColorStop(0, '#60a5fa');
          mg.addColorStop(1, '#1d4ed8');
          ctx.shadowColor = accent;
          ctx.shadowBlur = 22;
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.fillStyle = mg;
          ctx.fill();
          ctx.strokeStyle = '#bae6fd';
          ctx.lineWidth = 1.8;
          ctx.stroke();

          ctx.shadowBlur = 0;
          ctx.beginPath();
          ctx.moveTo(cx - 11.5, cy + 1);
          ctx.lineTo(cx - 3, cy + 9.5);
          ctx.lineTo(cx + 13, cy - 8.5);
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 3.2;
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
        <canvas class="ci-canvas" id="ciCanvas"></canvas>
        <div class="ci-bar" id="ciBar">
          <div class="ci-icon" aria-hidden="true">
            <svg width="28" height="20" viewBox="0 0 28 20" fill="none">
              <rect x="1.2" y="1.4" width="25.6" height="17.2" rx="3.6" stroke="var(--accent)" stroke-width="1.6" fill="color-mix(in srgb, var(--accent) 8%, #ffffff)" />
              <line x1="1.5" y1="6.8" x2="26.5" y2="6.8" stroke="var(--accent)" stroke-width="1.4" opacity="0.58" />
              <circle cx="21" cy="13.5" r="2.3" fill="var(--accent)" />
            </svg>
          </div>
          <div class="ci-track" id="ciTrack">
            <div class="ci-focus-pill" id="ciFocusPill"></div>
            <button class="ci-seg ci-num-seg" id="ciNumSeg" type="button">
              <span class="ci-full" id="ciFull"><span id="ciFullTxt">4242 8810 2048 9012</span><i class="ci-caret" id="ciC0"></i></span>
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
      [data-theme="light"] body, html[data-theme="light"] body {
        background: #f8f9fb;
      }
      .ci-wrap {
        position: relative;
        padding: 26px;
      }
      .ci-canvas {
        position: absolute;
        inset: -110px;
        width: calc(100% + 220px);
        height: calc(100% + 220px);
        pointer-events: none;
        z-index: 0;
      }
      .ci-bar {
        position: relative;
        z-index: 1;
        width: 472px;
        max-width: calc(100vw - 44px);
        height: 64px;
        padding: 0 16px 0 18px;
        border-radius: 17px;
        background: #ffffff;
        border: 1.6px solid color-mix(in srgb, var(--accent) 76%, #60a5fa);
        box-shadow:
          0 0 0 4.5px color-mix(in srgb, var(--accent) 11%, transparent),
          0 14px 34px rgba(15, 23, 42, 0.065);
        display: flex;
        align-items: center;
        gap: 14px;
        transition: box-shadow 220ms ease, border-color 220ms ease;
      }
      .ci-bar:hover {
        border-color: var(--accent);
        box-shadow:
          0 0 0 5.5px color-mix(in srgb, var(--accent) 16%, transparent),
          0 18px 40px color-mix(in srgb, var(--accent) 14%, rgba(15, 23, 42, 0.08));
      }
      [data-theme="dark"] .ci-bar {
        background: rgba(24, 28, 38, 0.95);
        box-shadow: 0 18px 40px rgba(0, 0, 0, 0.52);
      }
      .ci-icon {
        display: flex;
        align-items: center;
        flex-shrink: 0;
      }
      .ci-track {
        position: relative;
        flex: 1;
        height: 40px;
        display: flex;
        align-items: center;
        overflow: hidden;
      }
      .ci-focus-pill {
        position: absolute;
        top: 2px;
        bottom: 2px;
        left: 0;
        border-radius: 10px;
        border: 1.5px solid color-mix(in srgb, var(--accent) 78%, #60a5fa);
        background: color-mix(in srgb, var(--accent) 8%, transparent);
        box-shadow: 0 0 12px color-mix(in srgb, var(--accent) 16%, transparent);
        pointer-events: none;
        opacity: 0;
        will-change: transform, width, opacity;
      }
      .ci-seg {
        position: relative;
        z-index: 2;
        border: 0;
        background: transparent;
        padding: 0 13px;
        height: 36px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        font-size: 16px;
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
        left: 132px;
        width: 90px;
      }
      .ci-cvc-seg {
        position: absolute;
        left: 244px;
        width: 78px;
      }
      .ci-caret {
        display: inline-block;
        width: 1.8px;
        height: 18px;
        margin-left: 2px;
        border-radius: 2px;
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
      const canvas = document.getElementById('ciCanvas');
      const ctx = canvas.getContext('2d');
      const bar = document.getElementById('ciBar');
      const focusPill = document.getElementById('ciFocusPill');
      const numSeg = document.getElementById('ciNumSeg');
      const expSeg = document.getElementById('ciExpSeg');
      const cvcSeg = document.getElementById('ciCvcSeg');
      const fullEl = document.getElementById('ciFull');
      const fullTxt = document.getElementById('ciFullTxt');
      const shortEl = document.getElementById('ciShort');
      const carets = [
        document.getElementById('ciC0'),
        document.getElementById('ciC1'),
        document.getElementById('ciC2')
      ];

      const fullNumber = '4242 8810 2048 9012';
      const idle = FORMA.createIdleController(wrap, 2600);
      const collapseSp = new FORMA.Spring(0, { stiffness: 260, damping: 24 });
      const pillX = new FORMA.Spring(132, { stiffness: 280, damping: 24 });
      const pillW = new FORMA.Spring(90, { stiffness: 280, damping: 24 });
      const pillOp = new FORMA.Spring(0, { stiffness: 280, damping: 24 });
      const hoverX = new FORMA.Spring(0.5, { stiffness: 180, damping: 22 });
      const hoverSp = new FORMA.Spring(0, { stiffness: 220, damping: 24 });

      let activeStep = 0;
      let lastDemoKey = -1;

      function resizeCanvas() {
        const rect = canvas.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, Math.round(rect.width * dpr));
        const h = Math.max(1, Math.round(rect.height * dpr));
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
        }
        return { w: rect.width || 1, h: rect.height || 1, dpr };
      }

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

      bar.addEventListener('pointerenter', () => {
        hoverSp.set(1);
        if (activeStep === 0) {
          fullTxt.textContent = fullNumber;
          setStep(1);
        }
      });
      bar.addEventListener('pointermove', (e) => {
        const r = bar.getBoundingClientRect();
        const nx = FORMA.clamp((e.clientX - r.left) / Math.max(1, r.width), 0.08, 0.92);
        hoverX.set(nx);
        if (activeStep > 0) {
          setStep(nx > 0.62 ? 2 : 1);
        }
      });
      bar.addEventListener('pointerleave', () => hoverSp.set(0));

      bar.addEventListener('click', () => {
        idle.markInput();
        fullTxt.textContent = fullNumber;
        setStep((activeStep + 1) % 3);
      });
      numSeg.addEventListener('click', (e) => { e.stopPropagation(); idle.markInput(); fullTxt.textContent = fullNumber; setStep(activeStep === 0 ? 1 : 0); });
      expSeg.addEventListener('click', (e) => { e.stopPropagation(); idle.markInput(); setStep(1); });
      cvcSeg.addEventListener('click', (e) => { e.stopPropagation(); idle.markInput(); setStep(2); });

      setStep(0);

      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        const spd = Number(FORMA.params.cycleSpeed) || 1.0;

        if (idle.idle) {
          const mod = (t * spd) % 4.6;
          if (mod < 1.8) {
            const chars = Math.max(2, Math.floor(FORMA.clamp(mod / 1.45, 0, 1) * fullNumber.length));
            const key = chars;
            if (key !== lastDemoKey) {
              lastDemoKey = key;
              fullTxt.textContent = fullNumber.slice(0, chars);
              if (activeStep !== 0) setStep(0);
            }
          } else {
            const step = mod < 3.25 ? 1 : 2;
            const key = 100 + step;
            if (key !== lastDemoKey) {
              lastDemoKey = key;
              fullTxt.textContent = fullNumber;
              setStep(step);
            }
          }
        }

        const c = FORMA.clamp(collapseSp.step(dt), 0, 1);
        fullEl.style.opacity = FORMA.clamp(1 - c * 1.8, 0, 1).toFixed(3);
        fullEl.style.transform = 'translate3d(' + (-c * 24).toFixed(1) + 'px, 0, 0)';
        shortEl.style.opacity = FORMA.clamp((c - 0.3) * 1.6, 0, 1).toFixed(3);
        shortEl.style.transform = 'translate3d(' + ((1 - c) * 14).toFixed(1) + 'px, 0, 0)';

        const slideIn = (1 - c) * 48;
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

        const hx = hoverX.step(dt);
        const hv = hoverSp.step(dt);
        const { w: cw, h: ch, dpr } = resizeCanvas();
        ctx.save();
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, cw, ch);
        const gx = FORMA.lerp(cw * 0.25, cw * 0.75, hx);
        const gy = ch * 0.5;
        const grad = ctx.createRadialGradient(gx, gy, 10, gx, gy, Math.min(cw * 0.28, ch * 0.42, 160));
        grad.addColorStop(0, 'rgba(59, 130, 246, ' + (0.13 + hv * 0.13).toFixed(3) + ')');
        grad.addColorStop(0.5, 'rgba(56, 189, 248, ' + (0.05 + hv * 0.05).toFixed(3) + ')');
        grad.addColorStop(1, 'rgba(56, 189, 248, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, cw, ch);
        ctx.restore();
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
      { key: 'cycleSeconds', labelZh: '演示周期', labelEn: 'Demo Period', type: 'range', defaultValue: 3.4, min: 2.0, max: 12.0, step: 0.5, unit: 's' },
      { key: 'warnRatio', labelZh: '预警占比', labelEn: 'Warn Ratio', type: 'range', defaultValue: 0.2, min: 0.1, max: 0.45, step: 0.05 },
      { key: 'accent', labelZh: '令牌主色', labelEn: 'Ring Color', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="tf-wrap" id="tfWrap">
        <div class="tf-pill" id="tfPill">
          <canvas class="tf-canvas" id="tfCanvas"></canvas>
          <div class="tf-left">
            <div class="tf-kicker"><i class="tf-dot"></i>Authenticator</div>
            <div class="tf-digits mono" id="tfDigits"></div>
          </div>
          <div class="tf-ring-box">
            <span class="tf-sec mono" id="tfSec">26</span>
          </div>
        </div>
      </div>
    `,
    css: `
      [data-theme="dark"] body, html[data-theme="dark"] body {
        background: #040507;
      }
      .tf-wrap {
        position: relative;
        padding: 30px;
      }
      .tf-pill {
        position: relative;
        width: 432px;
        max-width: calc(100vw - 44px);
        height: 106px;
        padding: 0 26px 0 28px;
        border-radius: 26px;
        background:
          linear-gradient(180deg, rgba(24, 30, 44, 0.96), rgba(10, 14, 22, 0.99));
        border: 1px solid rgba(148, 184, 224, 0.17);
        box-shadow:
          0 28px 64px rgba(0, 0, 0, 0.70),
          0 0 34px color-mix(in srgb, var(--accent) 14%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.12);
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 18px;
        cursor: pointer;
        overflow: visible;
        transition: border-color 220ms ease, box-shadow 220ms ease, transform 220ms ease;
      }
      .tf-pill:hover {
        border-color: color-mix(in srgb, var(--accent) 44%, rgba(191, 224, 255, 0.24));
        box-shadow:
          0 30px 68px rgba(0, 0, 0, 0.74),
          0 0 46px color-mix(in srgb, var(--accent) 26%, transparent),
          inset 0 1px 0 rgba(224, 242, 254, 0.22);
      }
      .tf-canvas {
        position: absolute;
        inset: -26px -28px;
        width: calc(100% + 56px);
        height: calc(100% + 52px);
        pointer-events: none;
        z-index: 1;
      }
      .tf-left {
        position: relative;
        z-index: 2;
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .tf-kicker {
        display: flex;
        align-items: center;
        gap: 7px;
        font-size: 12px;
        font-weight: 600;
        color: rgba(148, 163, 184, 0.76);
      }
      .tf-dot {
        width: 6.5px;
        height: 6.5px;
        border-radius: 50%;
        background: var(--accent);
        box-shadow: 0 0 9px var(--accent);
      }
      .tf-digits {
        display: flex;
        align-items: center;
        height: 44px;
        overflow: hidden;
        mask-image: linear-gradient(to bottom, transparent 0%, #000 18%, #000 82%, transparent 100%);
        -webkit-mask-image: linear-gradient(to bottom, transparent 0%, #000 18%, #000 82%, transparent 100%);
      }
      .tf-col {
        position: relative;
        width: 22px;
        height: 44px;
      }
      .tf-col.gap { margin-right: 14px; }
      .tf-d {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 32px;
        font-weight: 700;
        letter-spacing: -0.02em;
        color: #f8fafc;
        will-change: transform, opacity;
      }
      .tf-ring-box {
        position: relative;
        z-index: 2;
        width: 60px;
        height: 60px;
        flex-shrink: 0;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .tf-sec {
        position: relative;
        font-size: 15px;
        font-weight: 700;
        font-variant-numeric: tabular-nums;
        color: #f0f9ff;
      }
    `,
    js: `
      const pill = document.getElementById('tfPill');
      const canvas = document.getElementById('tfCanvas');
      const ctx = canvas.getContext('2d');
      const digitsWrap = document.getElementById('tfDigits');
      const secEl = document.getElementById('tfSec');

      const codes = ['739204', '482910', '195846', '905284'];
      let codeIdx = 0;
      let prevCode = '739204';
      let curCode = '739204';
      let rollElapsed = 10;
      let pulseAge = 1;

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
      const hoverSp = new FORMA.Spring(0, { stiffness: 220, damping: 24 });
      const pop = new FORMA.Spring(1, { stiffness: 360, damping: 20 });
      let timer = 2.65;

      function resizeCanvas() {
        const rect = canvas.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, Math.round(rect.width * dpr));
        const h = Math.max(1, Math.round(rect.height * dpr));
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
        }
        return { w: rect.width || 1, h: rect.height || 1, dpr };
      }

      function rollToNext() {
        prevCode = curCode;
        codeIdx = (codeIdx + 1) % codes.length;
        curCode = codes[codeIdx];
        rollElapsed = 0;
        pulseAge = 0;
        for (let i = 0; i < 6; i++) {
          cols[i].oldEl.textContent = prevCode[i];
          cols[i].newEl.textContent = curCode[i];
        }
      }

      pill.addEventListener('pointerenter', () => hoverSp.set(1));
      pill.addEventListener('pointerleave', () => hoverSp.set(0));
      pill.addEventListener('click', () => {
        idle.markInput();
        timer = 0.22;
        pop.impulse(-1.4);
        rollToNext();
      });

      FORMA.createLoop(({ dt }) => {
        const period = Math.max(2.0, Number(FORMA.params.cycleSeconds) || 3.4);
        const warn = Number(FORMA.params.warnRatio) || 0.2;
        const accent = String(FORMA.params.accent || '#38bdf8');
        const hv = hoverSp.step(dt);

        timer += dt;
        if (timer >= period) {
          timer = timer % period;
          rollToNext();
        }
        rollElapsed += dt;
        pulseAge = Math.min(1, pulseAge + dt * 1.8);

        pill.style.transform = 'scale(' + (pop.step(dt) + hv * 0.014).toFixed(3) + ')';

        const remRatio = FORMA.clamp(1 - timer / period, 0, 1);
        const displaySec = Math.max(1, Math.ceil(remRatio * 30));
        secEl.textContent = String(displaySec).padStart(2, '0');

        for (let i = 0; i < 6; i++) {
          const local = FORMA.clamp((rollElapsed - i * 0.045) / 0.28, 0, 1);
          const e = 1 - Math.pow(1 - local, 3);
          cols[i].oldEl.style.transform = 'translate3d(0, ' + (-e * 44).toFixed(2) + 'px, 0)';
          cols[i].oldEl.style.opacity = (1 - e).toFixed(3);
          cols[i].newEl.style.transform = 'translate3d(0, ' + ((1 - e) * 44).toFixed(2) + 'px, 0)';
          cols[i].newEl.style.opacity = e.toFixed(3);
        }

        // Draw luminous radial countdown ring + ambient bloom + pulse shockwave
        const { w: cw, h: ch, dpr } = resizeCanvas();
        ctx.save();
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, cw, ch);

        const rx = cw - 28 - 26 - 30;
        const ry = ch * 0.5;
        const rad = 25;

        // Soft sapphire bloom behind ring
        const aura = ctx.createRadialGradient(rx, ry, 8, rx, ry, 82 + hv * 18);
        aura.addColorStop(0, 'rgba(56, 189, 248, ' + (0.28 + hv * 0.16).toFixed(3) + ')');
        aura.addColorStop(0.55, 'rgba(37, 99, 235, ' + (0.12 + hv * 0.08).toFixed(3) + ')');
        aura.addColorStop(1, 'transparent');
        ctx.fillStyle = aura;
        ctx.fillRect(0, 0, cw, ch);

        // Shockwave on code refresh
        if (pulseAge < 1) {
          ctx.beginPath();
          ctx.arc(rx, ry, rad + pulseAge * 24, 0, Math.PI * 2);
          ctx.strokeStyle = accent;
          ctx.globalAlpha = (1 - pulseAge) * 0.55;
          ctx.lineWidth = 1.8 * (1 - pulseAge * 0.4);
          ctx.stroke();
          ctx.globalAlpha = 1;
        }

        // Recessed ring disc & track
        ctx.beginPath();
        ctx.arc(rx, ry, rad, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(8, 12, 20, 0.78)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(148, 184, 224, 0.16)';
        ctx.lineWidth = 2.6;
        ctx.stroke();

        // Active glowing arc + bright leading comet orb
        const startA = -Math.PI / 2;
        const endA = startA + Math.PI * 2 * remRatio;
        ctx.save();
        ctx.shadowColor = remRatio < warn ? '#7dd3fc' : accent;
        ctx.shadowBlur = 16 + hv * 8;
        ctx.beginPath();
        ctx.arc(rx, ry, rad, startA, endA);
        ctx.strokeStyle = remRatio < warn ? '#bae6fd' : accent;
        ctx.lineWidth = 3.0;
        ctx.lineCap = 'round';
        ctx.stroke();

        if (remRatio > 0.02) {
          const sx = rx + Math.cos(endA) * rad;
          const sy = ry + Math.sin(endA) * rad;
          ctx.beginPath();
          ctx.arc(sx, sy, 3.2, 0, Math.PI * 2);
          ctx.fillStyle = '#ffffff';
          ctx.fill();
        }
        ctx.restore();
        ctx.restore();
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
        <canvas class="pp-canvas" id="ppCanvas"></canvas>
        <div class="pp-bar" id="ppBar">
          <div class="pp-lock" id="ppLock" aria-hidden="true">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
              <rect x="4" y="11" width="16" height="10" rx="2.5"></rect>
              <path d="M8 11V7a4 4 0 0 1 8 0v4"></path>
            </svg>
          </div>
          <div class="pp-window" id="ppWindow">
            <div class="pp-layer pp-mask" id="ppMask"></div>
            <div class="pp-layer pp-plain mono" id="ppPlain"></div>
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
      [data-theme="dark"] body, html[data-theme="dark"] body {
        background: #040507;
      }
      .pp-wrap {
        position: relative;
        padding: 44px 28px;
      }
      .pp-canvas {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 4;
      }
      .pp-bar {
        position: relative;
        z-index: 2;
        width: 454px;
        max-width: calc(100vw - 44px);
        height: 64px;
        padding: 0 10px 0 20px;
        border-radius: 18px;
        background: linear-gradient(180deg, rgba(24, 30, 42, 0.95), rgba(10, 14, 21, 0.98));
        border: 1px solid rgba(148, 184, 224, 0.17);
        box-shadow:
          0 26px 60px rgba(0, 0, 0, 0.72),
          inset 0 1px 0 rgba(255, 255, 255, 0.12);
        display: flex;
        align-items: center;
        gap: 15px;
        cursor: pointer;
      }
      .pp-lock {
        color: rgba(148, 184, 224, 0.62);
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
        width: 6.5px;
        height: 6.5px;
        border-radius: 50%;
        background: #dbeafe;
        opacity: 0.90;
      }
      .pp-char-cell {
        font-size: 17px;
        font-weight: 700;
        color: #f0f9ff;
        text-shadow: 0 0 12px color-mix(in srgb, var(--accent) 52%, transparent);
      }
      .pp-eye {
        width: 44px;
        height: 40px;
        border-radius: 12px;
        border: 1px solid rgba(148, 184, 224, 0.19);
        background: rgba(18, 24, 34, 0.92);
        color: rgba(148, 163, 184, 0.76);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        flex-shrink: 0;
        transition: all 220ms ease;
      }
      .pp-eye.open {
        color: #bae6fd;
        border-color: color-mix(in srgb, var(--accent) 58%, transparent);
        background: color-mix(in srgb, var(--accent) 18%, rgba(18, 24, 34, 0.96));
        box-shadow: 0 0 16px color-mix(in srgb, var(--accent) 34%, transparent);
      }
      .pp-eye .pp-eye-open { display: none; }
      .pp-eye .pp-eye-shut { display: block; }
      .pp-eye.open .pp-eye-open { display: block; }
      .pp-eye.open .pp-eye-shut { display: none; }
    `,
    js: `
      const wrap = document.getElementById('ppWrap');
      const canvas = document.getElementById('ppCanvas');
      const ctx = canvas.getContext('2d');
      const bar = document.getElementById('ppBar');
      const lockEl = document.getElementById('ppLock');
      const win = document.getElementById('ppWindow');
      const maskEl = document.getElementById('ppMask');
      const plainEl = document.getElementById('ppPlain');
      const eyeBtn = document.getElementById('ppEye');

      const idle = FORMA.createIdleController(wrap, 2600);
      const revealSpring = new FORMA.Spring(0, { stiffness: 110, damping: 20 });
      let open = false;
      let hovering = false;

      function resizeCanvas() {
        const rect = canvas.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, Math.round(rect.width * dpr));
        const h = Math.max(1, Math.round(rect.height * dpr));
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
        }
        return { w: rect.width || 1, h: rect.height || 1, dpr };
      }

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
        revealSpring.set(open ? 1 : 0);
      }

      bar.addEventListener('pointerenter', (e) => {
        hovering = true;
        const r = win.getBoundingClientRect();
        const nx = FORMA.clamp((e.clientX - r.left) / Math.max(1, r.width), 0.04, 0.96);
        revealSpring.set(nx);
        setOpen(nx > 0.35);
      });
      bar.addEventListener('pointermove', (e) => {
        hovering = true;
        const r = win.getBoundingClientRect();
        const nx = FORMA.clamp((e.clientX - r.left) / Math.max(1, r.width), 0.02, 0.98);
        revealSpring.set(nx);
        open = nx > 0.35;
        eyeBtn.classList.toggle('open', open);
        lockEl.classList.toggle('lit', open);
      });
      bar.addEventListener('pointerleave', () => {
        hovering = false;
      });
      bar.addEventListener('click', () => {
        idle.markInput();
        hovering = false;
        setOpen(!open);
      });
      eyeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        idle.markInput();
        hovering = false;
        setOpen(!open);
      });

      FORMA.onUpdate(syncSecret);
      syncSecret();

      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        const st = Number(FORMA.params.beamStiffness) || 90;
        const speedFactor = st / 90;
        revealSpring.stiffness = st;

        let r;
        if (idle.idle && !hovering) {
          const mod = (t * speedFactor) % 3.6;
          if (mod < 0.35) {
            open = false;
            r = 0;
          } else if (mod < 1.55) {
            open = true;
            r = FORMA.smoothstep(0.35, 1.55, mod);
          } else if (mod < 2.15) {
            open = true;
            r = 1;
          } else if (mod < 3.25) {
            open = false;
            r = 1 - FORMA.smoothstep(2.15, 3.25, mod);
          } else {
            open = false;
            r = 0;
          }
          revealSpring.snap(r);
          eyeBtn.classList.toggle('open', open);
          lockEl.classList.toggle('lit', open);
        } else {
          r = FORMA.clamp(revealSpring.step(dt), 0, 1);
        }

        const pct = (r * 100).toFixed(2);
        plainEl.style.clipPath = 'inset(0 ' + (100 - r * 100).toFixed(2) + '% 0 0)';
        maskEl.style.clipPath = 'inset(0 0 0 ' + pct + '%)';

        // Draw dramatic luminous vertical optical scanner slit beam on canvas
        const { w: cw, h: ch, dpr } = resizeCanvas();
        const wrapRect = wrap.getBoundingClientRect();
        const winRect = win.getBoundingClientRect();
        const barRect = bar.getBoundingClientRect();
        const winLeft = winRect.left - wrapRect.left;
        const barTop = barRect.top - wrapRect.top;
        const barH = barRect.height || 64;
        const beamX = winLeft + r * (winRect.width || 320);
        const sweepStrength = hovering ? Math.max(0.75, Math.sin(r * Math.PI)) : Math.sin(r * Math.PI);

        ctx.save();
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, cw, ch);

        if (sweepStrength > 0.02) {
          const op = FORMA.clamp(sweepStrength * 1.45, 0, 1);
          const cy = barTop + barH * 0.5;

          // Wide atmospheric cyan bloom radiating above & below the bar
          const halo = ctx.createRadialGradient(beamX, cy, 4, beamX, cy, 78);
          halo.addColorStop(0, 'rgba(125, 211, 252, ' + (0.58 * op).toFixed(3) + ')');
          halo.addColorStop(0.42, 'rgba(56, 189, 248, ' + (0.28 * op).toFixed(3) + ')');
          halo.addColorStop(0.75, 'rgba(37, 99, 235, ' + (0.10 * op).toFixed(3) + ')');
          halo.addColorStop(1, 'transparent');
          ctx.fillStyle = halo;
          ctx.fillRect(beamX - 80, cy - 80, 160, 160);

          // Soft vertical optical light curtain inside the bar
          const curt = ctx.createLinearGradient(beamX - 30, 0, beamX + 30, 0);
          curt.addColorStop(0, 'transparent');
          curt.addColorStop(0.35, 'rgba(56, 189, 248, ' + (0.36 * op).toFixed(3) + ')');
          curt.addColorStop(0.5, 'rgba(224, 242, 254, ' + (0.95 * op).toFixed(3) + ')');
          curt.addColorStop(0.65, 'rgba(56, 189, 248, ' + (0.36 * op).toFixed(3) + ')');
          curt.addColorStop(1, 'transparent');
          ctx.fillStyle = curt;
          ctx.fillRect(beamX - 30, barTop - 4, 60, barH + 8);

          // Razor-sharp glowing white-cyan optical laser slit extending gently past edges
          const slitG = ctx.createLinearGradient(0, barTop - 16, 0, barTop + barH + 16);
          slitG.addColorStop(0, 'transparent');
          slitG.addColorStop(0.18, 'rgba(186, 230, 253, ' + (0.85 * op).toFixed(3) + ')');
          slitG.addColorStop(0.5, 'rgba(255, 255, 255, ' + op.toFixed(3) + ')');
          slitG.addColorStop(0.82, 'rgba(186, 230, 253, ' + (0.85 * op).toFixed(3) + ')');
          slitG.addColorStop(1, 'transparent');
          ctx.fillStyle = slitG;
          ctx.fillRect(beamX - 1.5, barTop - 16, 3, barH + 32);

          // Crisp horizontal specular edge glints where beam intersects top & bottom glass rims
          for (const rimY of [barTop, barTop + barH]) {
            const rg = ctx.createLinearGradient(beamX - 36, rimY, beamX + 36, rimY);
            rg.addColorStop(0, 'transparent');
            rg.addColorStop(0.5, 'rgba(224, 242, 254, ' + (0.92 * op).toFixed(3) + ')');
            rg.addColorStop(1, 'transparent');
            ctx.fillStyle = rg;
            ctx.fillRect(beamX - 36, rimY - 1, 72, 2);
          }
        }
        ctx.restore();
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
      <div class="cb-stage" id="cbStage">
        <canvas class="cb-canvas" id="cbCanvas"></canvas>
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
      </div>
    `,
    css: `
      [data-theme="dark"] body, html[data-theme="dark"] body {
        background: #050608;
      }
      .cb-stage {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 20px;
      }
      .cb-canvas {
        position: absolute;
        inset: -110px;
        width: calc(100% + 220px);
        height: calc(100% + 220px);
        pointer-events: none;
        z-index: 0;
      }
      .cb-wrap {
        position: relative;
        z-index: 1;
        width: 348px;
        max-width: calc(100vw - 44px);
        display: flex;
        flex-direction: column;
        gap: 9px;
      }
      .cb-trigger {
        width: 100%;
        height: 50px;
        padding: 0 17px;
        border-radius: 15px;
        border: 1px solid rgba(148, 184, 224, 0.18);
        background: linear-gradient(180deg, rgba(26, 32, 44, 0.95), rgba(13, 17, 25, 0.98));
        color: #f8fafc;
        box-shadow:
          0 18px 42px rgba(0, 0, 0, 0.58),
          inset 0 1px 0 rgba(255, 255, 255, 0.11);
        display: flex;
        align-items: center;
        gap: 10px;
        cursor: pointer;
        transition: border-color 220ms ease, box-shadow 220ms ease;
      }
      .cb-trigger:hover, .cb-trigger.open {
        border-color: color-mix(in srgb, var(--accent) 54%, transparent);
        box-shadow:
          0 18px 42px rgba(0, 0, 0, 0.60),
          0 0 22px color-mix(in srgb, var(--accent) 22%, transparent),
          inset 0 1px 0 rgba(224, 242, 254, 0.18);
      }
      .cb-dot {
        width: 6.5px;
        height: 6.5px;
        border-radius: 50%;
        background: var(--accent);
        box-shadow: 0 0 9px var(--accent);
        flex-shrink: 0;
      }
      .cb-val { font-size: 14px; font-weight: 600; flex: 1; text-align: left; }
      .cb-tag { font-size: 11.5px; color: rgba(148, 163, 184, 0.72); }
      .cb-chev { color: rgba(148, 163, 184, 0.82); will-change: transform; flex-shrink: 0; }
      .cb-menu {
        height: 0;
        overflow: hidden;
        border-radius: 17px;
        background: linear-gradient(180deg, rgba(20, 26, 36, 0.96), rgba(10, 14, 21, 0.99));
        border: 1px solid rgba(148, 184, 224, 0.15);
        box-shadow:
          0 26px 58px rgba(0, 0, 0, 0.70),
          inset 0 1px 0 rgba(255, 255, 255, 0.09);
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
        height: 39px;
        border-radius: 11px;
        background: linear-gradient(90deg, rgba(37, 99, 235, 0.28), rgba(15, 28, 52, 0.50));
        border: 1px solid color-mix(in srgb, var(--accent) 42%, transparent);
        box-shadow:
          0 0 18px color-mix(in srgb, var(--accent) 20%, transparent),
          inset 0 1px 0 rgba(186, 230, 253, 0.16);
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
        box-shadow: 0 0 9px var(--accent);
      }
      .cb-opt {
        position: relative;
        z-index: 2;
        width: 100%;
        height: 39px;
        border: 0;
        background: transparent;
        color: rgba(148, 163, 184, 0.78);
        padding: 0 13px 0 15px;
        border-radius: 11px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 13.5px;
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
        background: rgba(148, 163, 184, 0.36);
        transition: background 180ms ease, box-shadow 180ms ease;
      }
      .cb-opt.active .cb-opt-dot {
        background: #7dd3fc;
        box-shadow: 0 0 8px var(--accent);
      }
      .cb-opt-right {
        font-size: 11.5px;
        color: rgba(148, 163, 184, 0.56);
      }
      .cb-opt.active .cb-opt-right {
        color: #7dd3fc;
        font-weight: 700;
      }
    `,
    js: `
      const cbStage = document.getElementById('cbStage');
      const canvas = document.getElementById('cbCanvas');
      const ctx = canvas.getContext('2d');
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
      let hoverIdx = -1;
      let isOpen = false;
      const openSpring = new FORMA.Spring(0, { stiffness: 260, damping: 24 });
      const hlSpring = new FORMA.Spring(0, { stiffness: 300, damping: 23 });
      const hoverSp = new FORMA.Spring(0, { stiffness: 220, damping: 24 });
      const idle = FORMA.createIdleController(wrap, 2600);

      function resizeCanvas() {
        const rect = canvas.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, Math.round(rect.width * dpr));
        const h = Math.max(1, Math.round(rect.height * dpr));
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
        }
        return { w: rect.width || 1, h: rect.height || 1, dpr };
      }

      const optEls = items.map((it, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'cb-opt';
        b.addEventListener('pointerenter', () => {
          hoverIdx = i;
          hoverSp.set(1);
          hlSpring.stiffness = Number(FORMA.params.openStiffness) || 260;
          hlSpring.set(i);
          optEls.forEach((el, bi) => el.classList.toggle('active', bi === i));
        });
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

      wrap.addEventListener('pointerenter', () => {
        hoverSp.set(1);
        if (!isOpen) setOpen(true);
      });
      wrap.addEventListener('pointerleave', () => {
        hoverIdx = -1;
        hoverSp.set(0);
        hlSpring.set(activeIdx);
        optEls.forEach((el, bi) => el.classList.toggle('active', bi === activeIdx));
      });
      trigger.addEventListener('click', () => { idle.markInput(); setOpen(!isOpen); });
      select(0, false);

      let lastPhase = -1;
      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        const spd = Number(FORMA.params.cycleSpeed) || 1.0;

        if (idle.idle && hoverIdx < 0) {
          const mod = (t * spd) % 4.8;
          const phase = mod < 1.0 ? 0 : mod < 2.0 ? 1 : mod < 2.85 ? 2 : mod < 4.2 ? 3 : 4;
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
        const hIdx = hlSpring.step(dt);
        const hv = hoverSp.step(dt);
        const hy = hIdx * 43;
        menu.style.height = (o * 182).toFixed(2) + 'px';
        menu.style.opacity = o.toFixed(3);
        menu.style.borderWidth = o > 0.04 ? '1px' : '0px';
        chev.style.transform = 'rotate(' + (o * 180).toFixed(1) + 'deg)';
        hlEl.style.transform = 'translate3d(0, ' + hy.toFixed(2) + 'px, 0)';

        const { w: cw, h: ch, dpr } = resizeCanvas();
        ctx.save();
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, cw, ch);
        const gy = FORMA.lerp(ch * 0.5, ch * 0.34 + hy * 0.72, o);
        const grad = ctx.createRadialGradient(cw * 0.42, gy, 10, cw * 0.42, gy, cw * (0.36 + o * 0.14));
        grad.addColorStop(0, 'rgba(56, 189, 248, ' + (0.10 + o * 0.18 + hv * 0.12).toFixed(3) + ')');
        grad.addColorStop(0.55, 'rgba(37, 99, 235, ' + (0.04 + o * 0.09 + hv * 0.06).toFixed(3) + ')');
        grad.addColorStop(1, 'transparent');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, cw, ch);
        ctx.restore();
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
      <div class="dp-wrap" id="dpWrap">
        <div class="dp-card" id="dpCard">
          <canvas class="dp-canvas" id="dpCanvas"></canvas>
          <div class="dp-head">
            <div class="dp-title-row">
              <span class="dp-month">December 2026</span>
              <span class="dp-dur mono" id="dpDur">6d</span>
            </div>
            <div class="dp-nav">
              <button class="dp-nav-btn" id="dpPrev" type="button" aria-label="Previous"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg></button>
              <button class="dp-nav-btn" id="dpNext" type="button" aria-label="Next"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg></button>
            </div>
          </div>
          <div class="dp-days">
            <span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span>
          </div>
          <div class="dp-grid" id="dpGrid"></div>
        </div>
      </div>
    `,
    css: `
      .dp-wrap {
        position: relative;
        padding: 16px;
      }
      .dp-card {
        position: relative;
        width: 412px;
        max-width: calc(100vw - 44px);
        padding: 22px 24px 24px;
        border-radius: 26px;
        background: #ffffff;
        border: 1px solid rgba(15, 23, 42, 0.075);
        box-shadow:
          0 22px 54px rgba(15, 23, 42, 0.075),
          0 2px 7px rgba(15, 23, 42, 0.035);
        display: flex;
        flex-direction: column;
        gap: 14px;
        overflow: hidden;
      }
      [data-theme="dark"] .dp-card {
        background: rgba(24, 28, 38, 0.95);
        border-color: rgba(255, 255, 255, 0.11);
        box-shadow: 0 22px 48px rgba(0, 0, 0, 0.52);
      }
      .dp-canvas {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 1;
      }
      .dp-head {
        position: relative;
        z-index: 2;
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      .dp-title-row {
        display: flex;
        align-items: center;
        gap: 9px;
      }
      .dp-month {
        font-size: 16px;
        font-weight: 700;
        color: #0f172a;
        letter-spacing: -0.015em;
      }
      [data-theme="dark"] .dp-month { color: #f8fafc; }
      .dp-dur {
        font-size: 11px;
        font-weight: 700;
        color: var(--accent);
        padding: 3px 8px;
        border-radius: 999px;
        background: color-mix(in srgb, var(--accent) 12%, transparent);
      }
      .dp-nav {
        display: flex;
        gap: 6px;
      }
      .dp-nav-btn {
        width: 28px;
        height: 28px;
        border-radius: 50%;
        border: 0;
        background: transparent;
        color: rgba(100, 116, 139, 0.85);
        font-size: 17px;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: background 180ms ease, color 180ms ease;
      }
      .dp-nav-btn:hover {
        background: color-mix(in srgb, var(--accent) 10%, transparent);
        color: var(--accent);
      }
      .dp-days {
        position: relative;
        z-index: 2;
        display: grid;
        grid-template-columns: repeat(7, 1fr);
        text-align: center;
        font-size: 10.5px;
        font-weight: 600;
        color: rgba(148, 163, 184, 0.92);
      }
      .dp-grid {
        position: relative;
        z-index: 2;
        display: grid;
        grid-template-columns: repeat(7, 1fr);
        row-gap: 8px;
      }
      .dp-cell {
        position: relative;
        height: 40px;
        border: 0;
        background: transparent;
        color: #1e293b;
        font-size: 13.5px;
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
        width: 36px;
        height: 36px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        will-change: transform;
        transition: background 180ms ease, color 180ms ease, box-shadow 200ms ease;
      }
      .dp-cell:not(.endpoint):hover span {
        background: color-mix(in srgb, var(--accent) 14%, transparent);
        color: var(--accent);
      }
      .dp-cell.endpoint span {
        background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 85%, #60a5fa), var(--accent));
        color: #ffffff;
        box-shadow: 0 6px 16px color-mix(in srgb, var(--accent) 44%, transparent);
      }
    `,
    js: `
      const card = document.getElementById('dpCard');
      const canvas = document.getElementById('dpCanvas');
      const ctx = canvas.getContext('2d');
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

      const idle = FORMA.createIdleController(card, 2600);
      const orbX = new FORMA.Spring(200, { stiffness: 220, damping: 22 });
      const orbY = new FORMA.Spring(160, { stiffness: 220, damping: 22 });
      const hoverSp = new FORMA.Spring(0, { stiffness: 220, damping: 24 });
      let sDay = 4, eDay = 6;
      let pickingEnd = false;

      function resizeCanvas() {
        const rect = card.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, Math.round(rect.width * dpr));
        const h = Math.max(1, Math.round(rect.height * dpr));
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
        }
        return { w: rect.width || 1, h: rect.height || 1, dpr };
      }

      function focusOrbOn(day, snap) {
        const c = cells[FORMA.clamp(day - 1, 0, 20)];
        if (!c) return;
        const cr = card.getBoundingClientRect();
        const br = c.btn.getBoundingClientRect();
        const tx = br.left - cr.left + br.width * 0.5;
        const ty = br.top - cr.top + br.height * 0.5;
        if (snap) { orbX.snap(tx); orbY.snap(ty); }
        else { orbX.set(tx); orbY.set(ty); }
      }

      function applyRange(a, b, snapOrb) {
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
            springs[i].impulse(4.2);
          }
        });
        durEl.textContent = (eDay - sDay + 1) + 'd';
        focusOrbOn(eDay, snapOrb);
      }

      cells.forEach((c) => {
        c.btn.addEventListener('pointerenter', () => {
          hoverSp.set(1);
          focusOrbOn(c.day, false);
        });
        c.btn.addEventListener('click', () => {
          idle.markInput();
          if (!pickingEnd) {
            sDay = c.day;
            eDay = c.day;
            pickingEnd = true;
            applyRange(sDay, eDay, false);
          } else {
            pickingEnd = false;
            applyRange(sDay, c.day, false);
          }
        });
      });
      card.addEventListener('pointerleave', () => {
        hoverSp.set(0);
        focusOrbOn(eDay, false);
      });

      const demoRanges = [[4, 6], [9, 14], [12, 19], [5, 6]];
      let rangePreset = 0;
      prevBtn.addEventListener('click', () => {
        idle.markInput();
        rangePreset = (rangePreset + demoRanges.length - 1) % demoRanges.length;
        applyRange(demoRanges[rangePreset][0], demoRanges[rangePreset][1], false);
      });
      nextBtn.addEventListener('click', () => {
        idle.markInput();
        rangePreset = (rangePreset + 1) % demoRanges.length;
        applyRange(demoRanges[rangePreset][0], demoRanges[rangePreset][1], false);
      });

      requestAnimationFrame(() => applyRange(4, 6, true));
      let lastDemo = 0;

      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        const spd = Number(FORMA.params.cycleSpeed) || 1.0;
        if (idle.idle) {
          const mod = (t * spd) % 4.0;
          const idx = mod < 0.75 ? 0 : mod < 2.15 ? 1 : mod < 3.25 ? 2 : 3;
          if (idx !== lastDemo) {
            lastDemo = idx;
            applyRange(demoRanges[idx][0], demoRanges[idx][1], false);
          }
        }
        for (let i = 0; i < cells.length; i++) {
          cells[i].sp.style.transform = 'scale(' + springs[i].step(dt).toFixed(3) + ')';
        }

        const ox = orbX.step(dt);
        const oy = orbY.step(dt);
        const hv = hoverSp.step(dt);
        const vel = Math.hypot(orbX.velocity, orbY.velocity);
        const { w: cw, h: ch, dpr } = resizeCanvas();
        ctx.save();
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, cw, ch);

        const glowR = 64 + Math.min(vel * 0.08, 28) + hv * 16;
        const g = ctx.createRadialGradient(ox, oy, 6, ox, oy, glowR);
        g.addColorStop(0, 'rgba(37, 99, 235, ' + (0.14 + Math.min(vel * 0.0005, 0.14) + hv * 0.08).toFixed(3) + ')');
        g.addColorStop(0.55, 'rgba(56, 189, 248, 0.05)');
        g.addColorStop(1, 'transparent');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, cw, ch);
        ctx.restore();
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
      <div class="mc-wrap" id="mcWrap">
        <canvas class="mc-canvas" id="mcCanvas"></canvas>
        <div class="mc-strip" id="mcStrip">
          <div class="mc-pill" id="mcPill"></div>
        </div>
      </div>
    `,
    css: `
      [data-theme="light"] body, html[data-theme="light"] body {
        background: #f8f9fb;
      }
      .mc-wrap {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 28px;
      }
      .mc-canvas {
        position: absolute;
        inset: -110px;
        width: calc(100% + 220px);
        height: calc(100% + 220px);
        pointer-events: none;
        z-index: 0;
      }
      .mc-strip {
        position: relative;
        z-index: 1;
        width: 472px;
        max-width: calc(100vw - 44px);
        padding: 10px 12px;
        border-radius: 24px;
        background: #ffffff;
        border: 1px solid rgba(15, 23, 42, 0.075);
        box-shadow:
          0 20px 48px rgba(15, 23, 42, 0.075),
          0 2px 7px rgba(15, 23, 42, 0.035);
        display: grid;
        grid-template-columns: repeat(7, 1fr);
      }
      [data-theme="dark"] .mc-strip {
        background: rgba(24, 28, 38, 0.95);
        border-color: rgba(255, 255, 255, 0.11);
        box-shadow: 0 22px 48px rgba(0, 0, 0, 0.52);
      }
      .mc-pill {
        position: absolute;
        top: 2px;
        left: 12px;
        height: calc(100% - 4px);
        border-radius: 18px;
        background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 82%, #60a5fa), var(--accent));
        box-shadow:
          0 12px 26px color-mix(in srgb, var(--accent) 44%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.35);
        pointer-events: none;
        will-change: transform;
      }
      .mc-day {
        position: relative;
        z-index: 2;
        border: 0;
        background: transparent;
        padding: 13px 0 12px;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 6px;
        color: #0f172a;
        cursor: pointer;
        transition: color 200ms ease;
      }
      [data-theme="dark"] .mc-day { color: #e2e8f0; }
      .mc-day.active { color: #ffffff; }
      .mc-wk {
        font-size: 10px;
        font-weight: 700;
        letter-spacing: 0.07em;
        color: rgba(148, 163, 184, 0.92);
        transition: color 200ms ease;
      }
      .mc-day.active .mc-wk { color: rgba(224, 242, 254, 0.95); }
      .mc-num {
        font-size: 19px;
        font-weight: 700;
        font-variant-numeric: tabular-nums;
      }
      .mc-dots {
        height: 4.5px;
        display: flex;
        align-items: center;
        gap: 3.5px;
      }
      .mc-dots i {
        width: 4px;
        height: 4px;
        border-radius: 50%;
        background: color-mix(in srgb, var(--accent) 48%, #93c5fd);
        transition: background 200ms ease;
      }
      .mc-day.active .mc-dots i { background: rgba(255, 255, 255, 0.94); }
    `,
    js: `
      const wrap = document.getElementById('mcWrap');
      const canvas = document.getElementById('mcCanvas');
      const ctx = canvas.getContext('2d');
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

      function resizeCanvas() {
        const rect = canvas.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, Math.round(rect.width * dpr));
        const h = Math.max(1, Math.round(rect.height * dpr));
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
        }
        return { w: rect.width || 1, h: rect.height || 1, dpr };
      }

      const btns = days.map((d, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'mc-day';
        let dotHtml = '';
        for (let k = 0; k < d.dots; k++) dotHtml += '<i></i>';
        b.innerHTML = '<span class="mc-wk">' + d.wk + '</span><span class="mc-num">' + d.n + '</span><span class="mc-dots">' + dotHtml + '</span>';
        b.addEventListener('pointerenter', () => {
          pick(i);
        });
        b.addEventListener('click', () => {
          idle.markInput();
          pick(i === activeDay ? (i + 1) % days.length : i);
        });
        strip.appendChild(b);
        return b;
      });

      const idle = FORMA.createIdleController(strip, 2400);
      const slide = new FORMA.Spring(1, { stiffness: 280, damping: 23 });
      let activeDay = 1;
      let lastDemo = 0;

      function pick(i) {
        activeDay = i;
        slide.stiffness = Number(FORMA.params.glideStiffness) || 280;
        slide.set(i);
        btns.forEach((b, bi) => b.classList.toggle('active', bi === i));
      }
      pick(1);

      const demoOrder = [1, 3, 4, 2, 5];
      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        const spd = Number(FORMA.params.cycleSpeed) || 1.0;
        if (idle.idle) {
          const idx = Math.floor((t * spd + 0.25) / 0.88) % demoOrder.length;
          if (idx !== lastDemo) {
            lastDemo = idx;
            pick(demoOrder[idx]);
          }
        }
        const sv = slide.step(dt);
        const colW = ((strip.clientWidth || 472) - 24) / 7;
        const pad = 4;
        pill.style.width = (colW - pad * 2).toFixed(2) + 'px';
        pill.style.transform = 'translate3d(' + (sv * colW + pad).toFixed(2) + 'px, 0, 0)';

        const { w: cw, h: ch, dpr } = resizeCanvas();
        ctx.save();
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, cw, ch);
        const norm = (sv + 0.5) / 7;
        const gx = FORMA.lerp(cw * 0.14, cw * 0.86, norm);
        const gy = ch * 0.52;
        const grad = ctx.createRadialGradient(gx, gy, 10, gx, gy, 118);
        grad.addColorStop(0, 'rgba(37, 99, 235, 0.22)');
        grad.addColorStop(0.55, 'rgba(56, 189, 248, 0.08)');
        grad.addColorStop(1, 'transparent');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, cw, ch);
        ctx.restore();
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
      <div class="fc-wrap" id="fcWrap">
        <canvas class="fc-canvas" id="fcCanvas"></canvas>
        <div class="fc-row" id="fcRow"></div>
      </div>
    `,
    css: `
      [data-theme="dark"] body, html[data-theme="dark"] body {
        background: #050608;
      }
      .fc-wrap {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 28px;
      }
      .fc-canvas {
        position: absolute;
        inset: -110px;
        width: calc(100% + 220px);
        height: calc(100% + 220px);
        pointer-events: none;
        z-index: 0;
      }
      .fc-row {
        position: relative;
        z-index: 1;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-wrap: wrap;
        gap: 12px;
      }
      .fc-chip {
        position: relative;
        height: 44px;
        padding: 0 18px;
        border-radius: 12px;
        border: 1px solid rgba(148, 184, 224, 0.14);
        background: linear-gradient(180deg, rgba(24, 30, 42, 0.92), rgba(13, 17, 25, 0.96));
        color: rgba(148, 163, 184, 0.78);
        font-size: 14px;
        font-weight: 600;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 0;
        will-change: transform;
        transition: background 220ms ease, color 200ms ease, border-color 220ms ease, box-shadow 240ms ease, padding 220ms ease;
      }
      .fc-chip:hover {
        border-color: color-mix(in srgb, var(--accent) 44%, rgba(191, 224, 255, 0.2));
        color: #e2f1ff;
      }
      .fc-chip.on {
        padding: 0 17px 0 13px;
        background: linear-gradient(180deg, rgba(30, 58, 134, 0.56), rgba(12, 22, 46, 0.92));
        border-color: color-mix(in srgb, var(--accent) 60%, rgba(147, 197, 253, 0.38));
        color: #f0f9ff;
        box-shadow:
          0 0 28px rgba(37, 99, 235, 0.38),
          0 0 14px color-mix(in srgb, var(--accent) 26%, transparent),
          inset 0 1px 0 rgba(186, 230, 253, 0.32);
      }
      .fc-chk {
        width: 0;
        height: 15px;
        margin-right: 0;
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
        width: 14px;
        margin-right: 7px;
        opacity: 1;
        transform: scale(1);
      }
    `,
    js: `
      const wrap = document.getElementById('fcWrap');
      const canvas = document.getElementById('fcCanvas');
      const ctx = canvas.getContext('2d');
      const row = document.getElementById('fcRow');

      const items = [
        { label: 'WebGL', on: true },
        { label: 'Spring', on: false },
        { label: 'Optics', on: false },
        { label: 'Cards', on: false }
      ];

      const idle = FORMA.createIdleController(row, 2600);
      const springs = items.map(() => new FORMA.Spring(1, { stiffness: 340, damping: 16 }));
      let ripples = [];

      function resizeCanvas() {
        const rect = canvas.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, Math.round(rect.width * dpr));
        const h = Math.max(1, Math.round(rect.height * dpr));
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
        }
        return { w: rect.width || 1, h: rect.height || 1, dpr };
      }

      const btns = items.map((it, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'fc-chip' + (it.on ? ' on' : '');
        b.innerHTML = '<span class="fc-chk"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l4 4L19 7"/></svg></span><span>' + it.label + '</span>';
        b.addEventListener('click', () => { idle.markInput(); setChip(i, !items[i].on); });
        row.appendChild(b);
        return b;
      });

      function spawnRipple(i) {
        const cRect = canvas.getBoundingClientRect();
        const bRect = btns[i].getBoundingClientRect();
        ripples.push({
          x: bRect.left - cRect.left + bRect.width * 0.5,
          y: bRect.top - cRect.top + bRect.height * 0.5,
          age: 0
        });
      }

      function setChip(i, next) {
        if (items[i].on === next) return;
        items[i].on = next;
        btns[i].classList.toggle('on', next);
        springs[i].stiffness = Number(FORMA.params.popStiffness) || 340;
        springs[i].snap(0.88);
        springs[i].set(1);
        springs[i].impulse(3.6);
        if (next) spawnRipple(i);
      }

      function applyMask(mask) {
        for (let i = 0; i < 4; i++) setChip(i, mask[i]);
      }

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
          const mod = (t * spd) % 5.2;
          const step = mod < 1.1 ? 0 : mod < 2.15 ? 1 : mod < 3.3 ? 2 : mod < 4.35 ? 3 : 4;
          if (step !== lastStep) {
            lastStep = step;
            applyMask(states[step]);
          }
        }
        for (let i = 0; i < btns.length; i++) {
          btns[i].style.transform = 'scale(' + springs[i].step(dt).toFixed(3) + ')';
        }

        const { w: cw, h: ch, dpr } = resizeCanvas();
        const cRect = canvas.getBoundingClientRect();
        const accent = String(FORMA.params.accent || '#38bdf8');
        ctx.save();
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, cw, ch);

        for (let i = 0; i < btns.length; i++) {
          if (!items[i].on) continue;
          const br = btns[i].getBoundingClientRect();
          const gx = br.left - cRect.left + br.width * 0.5;
          const gy = br.top - cRect.top + br.height * 0.5;
          const g = ctx.createRadialGradient(gx, gy, 8, gx, gy, 88);
          g.addColorStop(0, 'rgba(56, 189, 248, 0.22)');
          g.addColorStop(0.55, 'rgba(37, 99, 235, 0.09)');
          g.addColorStop(1, 'transparent');
          ctx.fillStyle = g;
          ctx.fillRect(gx - 90, gy - 90, 180, 180);
        }

        ripples = ripples.filter((rp) => {
          rp.age += dt * 2.2;
          if (rp.age >= 1) return false;
          ctx.beginPath();
          ctx.arc(rp.x, rp.y, 18 + rp.age * 42, 0, Math.PI * 2);
          ctx.strokeStyle = accent;
          ctx.globalAlpha = (1 - rp.age) * 0.42;
          ctx.lineWidth = 1.6 * (1 - rp.age * 0.4);
          ctx.stroke();
          return true;
        });
        ctx.globalAlpha = 1;
        ctx.restore();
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
      { key: 'arcLift', labelZh: '磁吸浮起', labelEn: 'Magnetic Lift', type: 'range', defaultValue: 7, min: 2, max: 14, step: 1, unit: 'px' },
      { key: 'arcCurve', labelZh: '星轨弧度', labelEn: 'Arc Curvature', type: 'range', defaultValue: 4, min: 0, max: 14, step: 1, unit: 'px' },
      { key: 'accent', labelZh: '冰蓝星辉', labelEn: 'Star Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="sa-wrap" id="saWrap">
        <canvas class="sa-canvas" id="saCanvas"></canvas>
        <div class="sa-bar" id="saBar">
          <div class="sa-stars" id="saArc"></div>
          <span class="sa-sep"></span>
          <div class="sa-score mono" id="saScore">2.0</div>
        </div>
      </div>
    `,
    css: `
      [data-theme="dark"] body, html[data-theme="dark"] body {
        background: #050608;
      }
      .sa-wrap {
        position: relative;
        padding: 36px 32px;
      }
      .sa-canvas {
        position: absolute;
        inset: -8px -12px;
        width: calc(100% + 24px);
        height: calc(100% + 16px);
        pointer-events: none;
        z-index: 3;
      }
      .sa-bar {
        position: relative;
        z-index: 2;
        height: 86px;
        padding: 0 20px 0 24px;
        border-radius: 999px;
        background: linear-gradient(180deg, rgba(24, 30, 42, 0.95), rgba(10, 14, 21, 0.98));
        border: 1px solid rgba(148, 184, 224, 0.17);
        box-shadow:
          0 28px 64px rgba(0, 0, 0, 0.72),
          inset 0 1px 0 rgba(255, 255, 255, 0.12);
        display: flex;
        align-items: center;
        gap: 18px;
        cursor: pointer;
      }
      .sa-stars {
        position: relative;
        width: 304px;
        height: 86px;
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .sa-star {
        position: relative;
        z-index: 2;
        width: 52px;
        height: 52px;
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
        width: 40px;
        height: 40px;
        transition: filter 220ms ease;
      }
      .sa-star .sa-base {
        fill: rgba(28, 35, 48, 0.92);
        stroke: rgba(148, 163, 184, 0.24);
        stroke-width: 1.25;
        transition: fill 200ms ease, stroke 200ms ease;
      }
      .sa-star .sa-facet {
        fill: rgba(255, 255, 255, 0.04);
        transition: fill 200ms ease;
      }
      .sa-star.lit .sa-base {
        fill: url(#saStarGrad);
        stroke: #bae6fd;
      }
      .sa-star.lit .sa-facet {
        fill: rgba(240, 249, 255, 0.42);
      }
      .sa-star.lit svg {
        filter: drop-shadow(0 0 14px color-mix(in srgb, var(--accent) 82%, transparent));
      }
      .sa-sep {
        width: 1px;
        height: 32px;
        background: rgba(148, 184, 224, 0.16);
      }
      .sa-score {
        min-width: 60px;
        height: 40px;
        padding: 0 14px;
        border-radius: 999px;
        background: rgba(8, 12, 20, 0.78);
        border: 1px solid rgba(148, 184, 224, 0.16);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 15.5px;
        font-weight: 700;
        font-variant-numeric: tabular-nums;
        color: #f0f9ff;
      }
    `,
    js: `
      const wrap = document.getElementById('saWrap');
      const bar = document.getElementById('saBar');
      const arc = document.getElementById('saArc');
      const scoreEl = document.getElementById('saScore');
      const canvas = document.getElementById('saCanvas');
      const ctx = canvas.getContext('2d');

      const defsSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      defsSvg.setAttribute('width', '0');
      defsSvg.setAttribute('height', '0');
      defsSvg.style.position = 'absolute';
      defsSvg.innerHTML = '<defs><linearGradient id="saStarGrad" x1="0.15" y1="0" x2="0.85" y2="1"><stop offset="0%" stop-color="#f8fdff"/><stop offset="40%" stop-color="#7dd3fc"/><stop offset="100%" stop-color="#1d4ed8"/></linearGradient></defs>';
      wrap.appendChild(defsSvg);

      const idle = FORMA.createIdleController(wrap, 2400);
      const liftSprings = [];
      const scaleSprings = [];
      const auraX = new FORMA.Spring(0.3, { stiffness: 200, damping: 22 });
      const stars = [];

      let rating = 2;
      let hoverIdx = -1;
      let ripples = [];

      function resizeCanvas() {
        const rect = canvas.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, Math.round(rect.width * dpr));
        const h = Math.max(1, Math.round(rect.height * dpr));
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
        }
        return { w: rect.width || 1, h: rect.height || 1, dpr };
      }

      function spawnBurst(idx) {
        const cRect = canvas.getBoundingClientRect();
        const sRect = stars[idx].getBoundingClientRect();
        ripples.push({
          x: sRect.left - cRect.left + sRect.width * 0.5,
          y: sRect.top - cRect.top + sRect.height * 0.5,
          age: 0
        });
      }

      for (let i = 0; i < 5; i++) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'sa-star';
        b.innerHTML = '<svg viewBox="0 0 24 24"><path class="sa-base" d="M12 2.2l3.0 6.1 6.7.95-4.85 4.7 1.15 6.7L12 17.45 6.0 20.65l1.15-6.7-4.85-4.7 6.7-.95L12 2.2z"/><path class="sa-facet" d="M12 2.2l-3.0 6.1-6.7.95 4.85 4.7L12 12.1V2.2z"/></svg>';
        b.addEventListener('pointerenter', () => {
          hoverIdx = i;
          updateLit(i + 1, false);
          spawnBurst(i);
        });
        b.addEventListener('click', (e) => {
          e.stopPropagation();
          idle.markInput();
          rating = i + 1;
          updateLit(rating, true);
          spawnBurst(i);
        });
        arc.appendChild(b);
        stars.push(b);
        liftSprings.push(new FORMA.Spring(0, { stiffness: 320, damping: 18 }));
        scaleSprings.push(new FORMA.Spring(1, { stiffness: 380, damping: 15 }));
      }

      bar.addEventListener('pointermove', (e) => {
        const r = arc.getBoundingClientRect();
        const idx = FORMA.clamp(Math.floor(((e.clientX - r.left) / Math.max(1, r.width)) * 5), 0, 4);
        if (idx !== hoverIdx) {
          hoverIdx = idx;
          updateLit(idx + 1, true);
          spawnBurst(idx);
        }
      });
      bar.addEventListener('pointerleave', () => {
        hoverIdx = -1;
        updateLit(rating, false);
      });
      bar.addEventListener('click', (e) => {
        idle.markInput();
        const r = arc.getBoundingClientRect();
        const idx = FORMA.clamp(Math.floor(((e.clientX - r.left) / Math.max(1, r.width)) * 5), 0, 4);
        rating = idx + 1;
        updateLit(rating, true);
        spawnBurst(idx);
      });

      function updateLit(count, pop) {
        stars.forEach((s, i) => {
          const lit = i < count;
          s.classList.toggle('lit', lit);
          if (pop && lit) scaleSprings[i].impulse(3.0 + i * 0.45);
        });
        scoreEl.textContent = count.toFixed(1);
      }

      updateLit(rating, false);
      const demoSeq = [2, 3, 5, 4, 3];
      let lastDemo = 0;

      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        const liftMax = Number(FORMA.params.arcLift) || 7;
        const curve = Number(FORMA.params.arcCurve) || 4;
        const accent = String(FORMA.params.accent || '#38bdf8');

        if (idle.idle && hoverIdx < 0) {
          const idx = Math.floor((t + 0.2) / 0.92) % demoSeq.length;
          if (idx !== lastDemo) {
            lastDemo = idx;
            rating = demoSeq[idx];
            updateLit(rating, true);
            spawnBurst(rating - 1);
          }
        }

        const focusIdx = hoverIdx >= 0 ? hoverIdx : (rating - 1);
        auraX.set(focusIdx);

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

        const { w: cw, h: ch, dpr } = resizeCanvas();
        const cRect = canvas.getBoundingClientRect();
        const aIdx = auraX.step(dt);
        const star0 = stars[0].getBoundingClientRect();
        const star4 = stars[4].getBoundingClientRect();
        const x0 = star0.left - cRect.left + star0.width * 0.5;
        const x4 = star4.left - cRect.left + star4.width * 0.5;
        const gx = FORMA.lerp(x0, x4, aIdx / 4);
        const gy = ch * 0.5;

        ctx.save();
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, cw, ch);

        // Soft magnetic blue glow tracking active star
        const aura = ctx.createRadialGradient(gx, gy, 10, gx, gy, 96);
        aura.addColorStop(0, 'rgba(56, 189, 248, 0.30)');
        aura.addColorStop(0.55, 'rgba(37, 99, 235, 0.12)');
        aura.addColorStop(1, 'transparent');
        ctx.fillStyle = aura;
        ctx.fillRect(0, 0, cw, ch);

        // Expanding concentric magnetic ripple rings + orbital sparkle particles
        ripples = ripples.filter((rp) => {
          rp.age += dt * 1.45;
          if (rp.age >= 1) return false;
          const ease = 1 - Math.pow(1 - rp.age, 3);
          const fade = 1 - rp.age;

          ctx.beginPath();
          ctx.arc(rp.x, rp.y, 14 + ease * 26, 0, Math.PI * 2);
          ctx.strokeStyle = accent;
          ctx.globalAlpha = fade * 0.55;
          ctx.lineWidth = 1.5;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(rp.x, rp.y, 8 + ease * 18, 0, Math.PI * 2);
          ctx.strokeStyle = '#bae6fd';
          ctx.globalAlpha = fade * 0.36;
          ctx.lineWidth = 1.0;
          ctx.stroke();

          for (let k = 0; k < 8; k++) {
            const a = (k / 8) * Math.PI * 2 + ease * 0.55;
            const rDot = 16 + ease * 28;
            ctx.beginPath();
            ctx.arc(rp.x + Math.cos(a) * rDot, rp.y + Math.sin(a) * rDot, 1.6 * fade + 0.5, 0, Math.PI * 2);
            ctx.fillStyle = '#e0f2fe';
            ctx.globalAlpha = fade * 0.85;
            ctx.fill();
          }
          return true;
        });
        ctx.globalAlpha = 1;
        ctx.restore();
      });
    `,
  },
];
