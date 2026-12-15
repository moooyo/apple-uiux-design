import type { ComponentItem } from '../../engine/types';

export const MOTION_GROUP_07: ComponentItem[] = [
  // 150. Infinity Lemniscate Orbit
  {
    slug: 'motion-infinity-orbit',
    section: 'motion',
    group: 'loading-drag',
    titleZh: '无限符号光轨环',
    titleEn: 'Infinity Lemniscate Orbit',
    summaryZh: '深空舞台上沿伯努利双纽线流畅巡航的蓝宝石光彗星加载环，支持悬停引力偏移与点击反向脉冲。',
    summaryEn: 'Luminous sapphire comet tracing a smooth figure-eight lemniscate orbit on a dark stage with pointer gravity.',
    tags: ['加载状态', '暗黑质感', '光学材质'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'orbitSpeed', labelZh: '巡航速度', labelEn: 'Orbit Speed', type: 'range', defaultValue: 1.35, min: 0.5, max: 2.8, step: 0.05, unit: 'x' },
      { key: 'trailLen', labelZh: '拖尾长度', labelEn: 'Trail Length', type: 'range', defaultValue: 54, min: 20, max: 90, step: 2 },
      { key: 'accent', labelZh: '彗星光色', labelEn: 'Comet Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="inf-wrap" id="infWrap">
        <canvas id="infCanvas"></canvas>
        <div class="inf-meta">
          <span class="inf-dot"></span>
          <span class="inf-label mono" id="infLabel">ORBIT SYNC · 60 FPS</span>
        </div>
      </div>
    `,
    css: `
      .inf-wrap {
        position: relative;
        width: 380px;
        height: 220px;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
      }
      #infCanvas {
        width: 380px;
        height: 220px;
        display: block;
      }
      .inf-meta {
        position: absolute;
        bottom: 6px;
        left: 50%;
        transform: translateX(-50%);
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 5px 12px;
        border-radius: 999px;
        background: var(--glass-bg);
        border: 1px solid var(--line);
        backdrop-filter: blur(12px);
        font-size: 11px;
        letter-spacing: 0.06em;
        color: var(--ink-2);
      }
      .inf-dot {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: var(--accent);
        box-shadow: 0 0 8px var(--accent);
      }
    `,
    js: `
      const wrap = document.getElementById('infWrap');
      const canvas = document.getElementById('infCanvas');
      const ctx = canvas.getContext('2d');
      const label = document.getElementById('infLabel');
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = 380, H = 220;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.scale(dpr, dpr);

      const idle = FORMA.createIdleController(wrap, 2400);
      const tiltX = new FORMA.Spring(0, { stiffness: 180, damping: 18 });
      const tiltY = new FORMA.Spring(0, { stiffness: 180, damping: 18 });
      const burst = new FORMA.Spring(0, { stiffness: 220, damping: 16 });
      let phase = 0.6;
      let dir = 1;

      function hexToRgb(hex) {
        const clean = (hex || '#38bdf8').replace('#', '');
        const n = parseInt(clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean, 16);
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      function lemniscate(t, a, ox, oy) {
        const s = Math.sin(t);
        const c = Math.cos(t);
        const denom = 1 + s * s;
        return {
          x: W / 2 + ox + (a * c) / denom,
          y: H / 2 - 12 + oy + (a * s * c) / denom
        };
      }

      wrap.addEventListener('pointermove', (e) => {
        const r = wrap.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        tiltX.set(nx * 26);
        tiltY.set(ny * 18);
      });
      wrap.addEventListener('pointerleave', () => {
        tiltX.set(0);
        tiltY.set(0);
      });
      wrap.addEventListener('click', () => {
        dir *= -1;
        burst.impulse(14);
        label.textContent = dir > 0 ? 'ORBIT SYNC · FORWARD' : 'ORBIT SYNC · REVERSE';
      });

      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          tiltX.set(Math.sin(elapsed * 0.7) * 6);
          tiltY.set(Math.cos(elapsed * 0.9) * 4);
        }
        const ox = tiltX.step(dt);
        const oy = tiltY.step(dt);
        const b = burst.step(dt);

        const spd = Number(FORMA.params.orbitSpeed) || 1.35;
        const trailN = Math.round(Number(FORMA.params.trailLen) || 54);
        const accent = String(FORMA.params.accent || '#38bdf8');
        const [r, g, bl] = hexToRgb(accent);
        const isDark = FORMA.theme === 'dark';

        phase += dt * spd * 1.9 * dir;

        ctx.clearRect(0, 0, W, H);
        const scaleA = 128 + b * 2.4;

        // Subtle guide rail
        ctx.beginPath();
        for (let i = 0; i <= 140; i++) {
          const t = (i / 140) * Math.PI * 2;
          const p = lemniscate(t, scaleA, ox * 0.35, oy * 0.35);
          if (i === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.closePath();
        ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.09)' : 'rgba(15,23,42,0.11)';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Secondary ghost comet on opposite phase
        const ghostN = Math.floor(trailN * 0.45);
        for (let i = ghostN; i >= 1; i--) {
          const u = 1 - i / ghostN;
          const t0 = phase + Math.PI - dir * (i * 0.035);
          const t1 = phase + Math.PI - dir * ((i - 1) * 0.035);
          const p0 = lemniscate(t0, scaleA, ox * 0.35, oy * 0.35);
          const p1 = lemniscate(t1, scaleA, ox * 0.35, oy * 0.35);
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.strokeStyle = 'rgba(' + r + ',' + g + ',' + bl + ',' + (u * u * 0.28).toFixed(3) + ')';
          ctx.lineWidth = 1.5 + u * 2.2;
          ctx.lineCap = 'round';
          ctx.stroke();
        }

        // Primary sapphire comet tail
        for (let i = trailN; i >= 1; i--) {
          const u = 1 - i / trailN;
          const t0 = phase - dir * (i * 0.032);
          const t1 = phase - dir * ((i - 1) * 0.032);
          const p0 = lemniscate(t0, scaleA, ox * 0.35, oy * 0.35);
          const p1 = lemniscate(t1, scaleA, ox * 0.35, oy * 0.35);
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.strokeStyle = 'rgba(' + r + ',' + g + ',' + bl + ',' + (Math.pow(u, 1.8) * 0.92).toFixed(3) + ')';
          ctx.lineWidth = 1.2 + Math.pow(u, 1.5) * 6.2;
          ctx.lineCap = 'round';
          ctx.stroke();
        }

        // Luminous head flare
        const head = lemniscate(phase, scaleA, ox * 0.35, oy * 0.35);
        const grad = ctx.createRadialGradient(head.x, head.y, 1, head.x, head.y, 24 + b * 2);
        grad.addColorStop(0, 'rgba(255,255,255,0.98)');
        grad.addColorStop(0.28, 'rgba(' + r + ',' + g + ',' + bl + ',0.78)');
        grad.addColorStop(1, 'rgba(' + r + ',' + g + ',' + bl + ',0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(head.x, head.y, 24 + b * 2, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(head.x, head.y, 3.6, 0, Math.PI * 2);
        ctx.fill();
      });
    `,
  },

  // 151. Quantum Dual-Ring Spinner
  {
    slug: 'motion-quantum-spinner',
    section: 'motion',
    group: 'loading-drag',
    titleZh: '量子双环加载器',
    titleEn: 'Quantum Dual-Ring Spinner',
    summaryZh: '反向旋转的精密光学双环，弧长随相位动态调制并呈现冷冽核心光晕。',
    summaryEn: 'Counter-rotating precision optical rings with phase-modulated arc highlights and live telemetry.',
    tags: ['加载状态', '暗黑质感'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'ringSpeed', labelZh: '转速倍率', labelEn: 'Ring Speed', type: 'range', defaultValue: 1.2, min: 0.4, max: 2.6, step: 0.1, unit: 'x' },
      { key: 'arcSpan', labelZh: '弧光覆盖', labelEn: 'Arc Span', type: 'range', defaultValue: 0.65, min: 0.25, max: 0.9, step: 0.05 },
      { key: 'accent', labelZh: '光学色调', labelEn: 'Optical Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="q-stage" id="qStage">
        <div class="q-ring-box" id="qBox">
          <svg viewBox="0 0 220 220" width="204" height="204">
            <defs>
              <filter id="qGlow" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="3.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <g id="qTicks" opacity="0.28"></g>
            <circle cx="110" cy="110" r="82" fill="none" stroke="var(--line)" stroke-width="1.5" />
            <circle cx="110" cy="110" r="56" fill="none" stroke="var(--line)" stroke-width="1.5" />
            <circle id="qOuter" cx="110" cy="110" r="82" fill="none" stroke="var(--accent)" stroke-width="3.5" stroke-linecap="round" filter="url(#qGlow)" />
            <circle id="qInner" cx="110" cy="110" r="56" fill="none" stroke="var(--ink)" stroke-width="2.8" stroke-linecap="round" opacity="0.88" />
            <circle id="qCoreGlow" cx="110" cy="110" r="18" fill="var(--accent)" opacity="0.16" />
            <circle cx="110" cy="110" r="6" fill="var(--accent)" filter="url(#qGlow)" />
          </svg>
          <div class="q-readout mono" id="qReadout">φ 000°</div>
        </div>
      </div>
    `,
    css: `
      .q-stage {
        width: 340px;
        height: 250px;
        display: flex;
        align-items: center;
        justify-content: center;
        perspective: 700px;
        cursor: pointer;
      }
      .q-ring-box {
        position: relative;
        width: 204px;
        height: 204px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 50%;
        background: radial-gradient(circle at 50% 35%, rgba(56,189,248,0.08), transparent 68%);
        transform-style: preserve-3d;
        will-change: transform;
      }
      .q-readout {
        position: absolute;
        bottom: -24px;
        font-size: 11px;
        letter-spacing: 0.08em;
        color: var(--ink-2);
        padding: 3px 10px;
        border-radius: 999px;
        border: 1px solid var(--line);
        background: var(--card-bg);
      }
    `,
    js: `
      const qStage = document.getElementById('qStage');
      const qBox = document.getElementById('qBox');
      const qTicks = document.getElementById('qTicks');
      const qOuter = document.getElementById('qOuter');
      const qInner = document.getElementById('qInner');
      const qCoreGlow = document.getElementById('qCoreGlow');
      const qReadout = document.getElementById('qReadout');

      // Generate precision tick marks
      const NS = 'http://www.w3.org/2000/svg';
      for (let i = 0; i < 36; i++) {
        const ang = (i / 36) * Math.PI * 2;
        const r1 = i % 3 === 0 ? 92 : 95;
        const r2 = 99;
        const line = document.createElementNS(NS, 'line');
        line.setAttribute('x1', (110 + Math.cos(ang) * r1).toFixed(2));
        line.setAttribute('y1', (110 + Math.sin(ang) * r1).toFixed(2));
        line.setAttribute('x2', (110 + Math.cos(ang) * r2).toFixed(2));
        line.setAttribute('y2', (110 + Math.sin(ang) * r2).toFixed(2));
        line.setAttribute('stroke', 'currentColor');
        line.setAttribute('stroke-width', i % 3 === 0 ? '1.4' : '0.8');
        qTicks.appendChild(line);
      }

      const C_OUT = 2 * Math.PI * 82;
      const C_IN = 2 * Math.PI * 56;
      const idle = FORMA.createIdleController(qStage, 2200);
      const rotX = new FORMA.Spring(0, { stiffness: 180, damping: 20 });
      const rotY = new FORMA.Spring(0, { stiffness: 180, damping: 20 });
      const pulse = new FORMA.Spring(1, { stiffness: 260, damping: 16 });

      let angleOuter = 0;
      let angleInner = 120;

      qStage.addEventListener('pointermove', (e) => {
        const r = qStage.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        rotY.set(nx * 24);
        rotX.set(-ny * 24);
      });
      qStage.addEventListener('pointerleave', () => {
        rotX.set(0);
        rotY.set(0);
      });
      qStage.addEventListener('click', () => {
        pulse.impulse(2.8);
        angleOuter += 60;
        angleInner -= 60;
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          rotX.set(Math.sin(elapsed * 0.9) * 8);
          rotY.set(Math.cos(elapsed * 0.7) * 10);
        }
        const rx = rotX.step(dt);
        const ry = rotY.step(dt);
        const sc = pulse.step(dt);

        const spd = Number(FORMA.params.ringSpeed) || 1.2;
        const span = Number(FORMA.params.arcSpan) || 0.65;

        angleOuter += dt * 135 * spd;
        angleInner -= dt * 188 * spd;

        const modOut = (0.28 + (Math.sin(elapsed * 2.2) * 0.5 + 0.5) * 0.36) * span;
        const modIn = (0.22 + (Math.cos(elapsed * 2.8) * 0.5 + 0.5) * 0.38) * span;

        qOuter.setAttribute('stroke-dasharray', (C_OUT * modOut).toFixed(1) + ' ' + C_OUT.toFixed(1));
        qOuter.setAttribute('transform', 'rotate(' + angleOuter.toFixed(1) + ' 110 110)');

        qInner.setAttribute('stroke-dasharray', (C_IN * modIn).toFixed(1) + ' ' + C_IN.toFixed(1));
        qInner.setAttribute('transform', 'rotate(' + angleInner.toFixed(1) + ' 110 110)');

        const coreR = 15 + Math.sin(elapsed * 3.4) * 5 + (sc - 1) * 12;
        qCoreGlow.setAttribute('r', Math.max(8, coreR).toFixed(1));
        qBox.style.transform = 'rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg) scale(' + sc.toFixed(3) + ')';

        const deg = Math.round(((angleOuter % 360) + 360) % 360);
        qReadout.textContent = 'φ ' + String(deg).padStart(3, '0') + '° · SYNC';
      });
    `,
  },

  // 152. State-Morph Check Capsule
  {
    slug: 'motion-check-capsule',
    section: 'motion',
    group: 'loading-drag',
    titleZh: '状态变形确认胶囊',
    titleEn: 'State-Morph Check Capsule',
    summaryZh: '圆润胶囊在「处理中旋转环」与「Apple 绿确认勾选徽章」之间以弹簧宽度无缝变形。',
    summaryEn: 'Smooth pill cycling between a processing spinner and a verified Apple-green checkmark badge.',
    tags: ['加载状态', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'cycleSec', labelZh: '切换周期', labelEn: 'Cycle Duration', type: 'range', defaultValue: 2.6, min: 1.4, max: 5, step: 0.2, unit: 's' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Spring Stiffness', type: 'range', defaultValue: 320, min: 160, max: 500, step: 20 },
      { key: 'accent', labelZh: '确认色', labelEn: 'Verified Color', type: 'color', defaultValue: '#34c759' },
    ],
    html: `
      <div class="cap-wrap" id="capWrap">
        <button class="cap-pill" id="capPill" type="button" aria-label="Toggle verification state">
          <span class="cap-ring-ripple" id="capRipple"></span>
          <span class="cap-icon">
            <svg class="cap-svg-spin" id="capSpin" viewBox="0 0 24 24" width="20" height="20">
              <circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2.2" opacity="0.22" />
              <path d="M12 3.5 A8.5 8.5 0 0 1 20.5 12" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" />
            </svg>
            <svg class="cap-svg-check" id="capCheck" viewBox="0 0 24 24" width="20" height="20">
              <path id="capCheckPath" d="M5.5 12.6 L10.1 17.1 L18.8 7.5" fill="none" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="24" stroke-dashoffset="24" />
            </svg>
          </span>
          <span class="cap-text-slot">
            <span class="cap-text" id="capText">Processing…</span>
          </span>
        </button>
        <div class="cap-hint mono" id="capHint">CLICK TO MORPH STATE</div>
      </div>
    `,
    css: `
      .cap-wrap {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 18px;
      }
      .cap-pill {
        position: relative;
        height: 52px;
        padding: 0 22px 0 16px;
        border-radius: 999px;
        border: 1px solid var(--line-strong);
        background: var(--card-bg);
        color: var(--ink);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 10px;
        font-size: 15px;
        font-weight: 600;
        letter-spacing: -0.01em;
        cursor: pointer;
        box-shadow: 0 10px 28px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.05);
        outline: none;
        will-change: transform, width;
        transition: background-color 280ms ease, border-color 280ms ease, color 280ms ease, box-shadow 280ms ease;
      }
      .cap-pill.is-done {
        background: var(--accent);
        border-color: transparent;
        color: #ffffff;
        box-shadow: 0 12px 30px rgba(52, 199, 89, 0.34);
      }
      .cap-ring-ripple {
        position: absolute;
        inset: -2px;
        border-radius: 999px;
        border: 2px solid var(--accent);
        opacity: 0;
        pointer-events: none;
      }
      .cap-icon {
        position: relative;
        width: 22px;
        height: 22px;
        flex: 0 0 22px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .cap-svg-spin, .cap-svg-check {
        position: absolute;
        inset: 1px;
        transition: opacity 200ms ease, transform 240ms cubic-bezier(0.22, 1, 0.36, 1);
      }
      .cap-svg-check { opacity: 0; transform: scale(0.6); }
      .cap-pill.is-done .cap-svg-spin { opacity: 0; transform: scale(0.5); }
      .cap-pill.is-done .cap-svg-check { opacity: 1; transform: scale(1); }
      .cap-text-slot {
        white-space: nowrap;
        overflow: hidden;
      }
      .cap-hint {
        font-size: 10.5px;
        letter-spacing: 0.08em;
        color: var(--ink-3);
      }
    `,
    js: `
      const wrap = document.getElementById('capWrap');
      const pill = document.getElementById('capPill');
      const spinSvg = document.getElementById('capSpin');
      const checkPath = document.getElementById('capCheckPath');
      const textEl = document.getElementById('capText');
      const ripple = document.getElementById('capRipple');
      const hint = document.getElementById('capHint');

      const idle = FORMA.createIdleController(wrap, 2800);
      const widthSp = new FORMA.Spring(174, { stiffness: 320, damping: 24 });
      const scaleSp = new FORMA.Spring(1, { stiffness: 380, damping: 20 });
      const checkSp = new FORMA.Spring(24, { stiffness: 260, damping: 24 });

      let verified = false;
      let spinDeg = 0;
      let timer = 0;
      let ripplePhase = 1;

      function setState(isVerified) {
        verified = isVerified;
        pill.classList.toggle('is-done', verified);
        textEl.textContent = verified ? 'Verified' : 'Processing…';
        widthSp.set(verified ? 142 : 174);
        checkSp.set(verified ? 0 : 24);
        scaleSp.impulse(verified ? 1.8 : -0.9);
        if (verified) ripplePhase = 0;
        hint.textContent = verified ? 'STATE · VERIFIED' : 'STATE · PROCESSING';
      }

      FORMA.onUpdate(({ params }) => {
        const st = Number(params.stiffness) || 320;
        widthSp.stiffness = st;
        scaleSp.stiffness = st + 40;
      });

      pill.addEventListener('pointerdown', () => scaleSp.set(0.95));
      window.addEventListener('pointerup', () => scaleSp.set(1));
      pill.addEventListener('click', () => {
        idle.markInput();
        timer = 0;
        setState(!verified);
      });

      FORMA.createLoop(({ dt }) => {
        spinDeg = (spinDeg + dt * 310) % 360;
        spinSvg.style.transform = verified ? 'scale(0.5) rotate(' + spinDeg.toFixed(1) + 'deg)' : 'rotate(' + spinDeg.toFixed(1) + 'deg)';

        const cycle = Number(FORMA.params.cycleSec) || 2.6;
        if (idle.idle) {
          timer += dt;
          if (timer >= cycle) {
            timer = 0;
            setState(!verified);
          }
        }

        const w = widthSp.step(dt);
        const s = scaleSp.step(dt);
        const dash = checkSp.step(dt);

        pill.style.width = w.toFixed(1) + 'px';
        pill.style.transform = 'scale(' + s.toFixed(4) + ')';
        checkPath.setAttribute('stroke-dashoffset', Math.max(0, dash).toFixed(2));

        if (ripplePhase < 1) {
          ripplePhase = Math.min(1, ripplePhase + dt * 1.9);
          const rs = 1 + ripplePhase * 0.24;
          const ro = (1 - ripplePhase) * 0.65;
          ripple.style.opacity = ro.toFixed(3);
          ripple.style.transform = 'scale(' + rs.toFixed(3) + ',' + (1 + ripplePhase * 0.55).toFixed(3) + ')';
        } else {
          ripple.style.opacity = '0';
        }
      });
    `,
  },

  // 153. Deep-Space Pulse Beacon
  {
    slug: 'motion-pulse-beacon',
    section: 'motion',
    group: 'loading-drag',
    titleZh: '深空脉冲信标环',
    titleEn: 'Deep-Space Pulse Beacon',
    summaryZh: '黑曜石画布中央由高能核心向外层层扩散的声呐脉冲同心圆，点击可发射强化探测波。',
    summaryEn: 'Expanding concentric sonar rings radiating from a glowing core on an obsidian canvas.',
    tags: ['加载状态', '暗黑质感'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'waveCount', labelZh: '波纹层数', labelEn: 'Wave Count', type: 'range', defaultValue: 4, min: 2, max: 6, step: 1 },
      { key: 'pulseRate', labelZh: '脉冲频率', labelEn: 'Pulse Rate', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.2, step: 0.1, unit: 'Hz' },
      { key: 'accent', labelZh: '信标光色', labelEn: 'Beacon Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="bcn-wrap" id="bcnWrap">
        <canvas id="bcnCanvas"></canvas>
        <div class="bcn-hud mono">
          <span>BEACON · ACTIVE</span>
          <span id="bcnPing">14 ms</span>
        </div>
      </div>
    `,
    css: `
      .bcn-wrap {
        position: relative;
        width: 340px;
        height: 256px;
        border-radius: 22px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 20px 50px rgba(0,0,0,0.34);
        overflow: hidden;
        cursor: pointer;
      }
      #bcnCanvas {
        width: 340px;
        height: 256px;
        display: block;
      }
      .bcn-hud {
        position: absolute;
        left: 16px;
        right: 16px;
        bottom: 12px;
        display: flex;
        justify-content: space-between;
        font-size: 10.5px;
        letter-spacing: 0.08em;
        color: var(--ink-2);
        pointer-events: none;
      }
    `,
    js: `
      const wrap = document.getElementById('bcnWrap');
      const canvas = document.getElementById('bcnCanvas');
      const ctx = canvas.getContext('2d');
      const pingEl = document.getElementById('bcnPing');
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = 340, H = 256;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.scale(dpr, dpr);

      const idle = FORMA.createIdleController(wrap, 2400);
      const ox = new FORMA.Spring(0, { stiffness: 160, damping: 18 });
      const oy = new FORMA.Spring(0, { stiffness: 160, damping: 18 });
      const manualWaves = [];
      let clock = 0;

      function hexToRgb(hex) {
        const clean = (hex || '#38bdf8').replace('#', '');
        const n = parseInt(clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean, 16);
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      wrap.addEventListener('pointermove', (e) => {
        const r = wrap.getBoundingClientRect();
        ox.set(((e.clientX - r.left) / r.width - 0.5) * 32);
        oy.set(((e.clientY - r.top) / r.height - 0.5) * 24);
      });
      wrap.addEventListener('pointerleave', () => { ox.set(0); oy.set(0); });
      wrap.addEventListener('click', () => {
        manualWaves.push({ p: 0 });
        pingEl.textContent = (9 + Math.floor(Math.random() * 9)) + ' ms';
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          ox.set(Math.sin(elapsed * 0.8) * 6);
          oy.set(Math.cos(elapsed * 0.65) * 4);
        }
        const cx = W / 2 + ox.step(dt);
        const cy = H / 2 - 8 + oy.step(dt);

        const count = Math.round(Number(FORMA.params.waveCount) || 4);
        const rate = Number(FORMA.params.pulseRate) || 1.0;
        const [r, g, b] = hexToRgb(String(FORMA.params.accent || '#38bdf8'));
        const isDark = FORMA.theme === 'dark';

        clock += dt * rate * 0.55;
        ctx.clearRect(0, 0, W, H);

        // Subtle coordinate crosshair
        ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(cx - 120, cy); ctx.lineTo(cx + 120, cy);
        ctx.moveTo(cx, cy - 95); ctx.lineTo(cx, cy + 95);
        ctx.stroke();

        // Ambient glow
        const amb = ctx.createRadialGradient(cx, cy, 2, cx, cy, 110);
        amb.addColorStop(0, 'rgba(' + r + ',' + g + ',' + b + ',0.24)');
        amb.addColorStop(1, 'rgba(' + r + ',' + g + ',' + b + ',0)');
        ctx.fillStyle = amb;
        ctx.beginPath();
        ctx.arc(cx, cy, 110, 0, Math.PI * 2);
        ctx.fill();

        // Auto waves
        for (let i = 0; i < count; i++) {
          const p = (clock + i / count) % 1;
          const rad = 12 + p * 102;
          const alpha = Math.pow(1 - p, 1.7) * 0.85;
          ctx.beginPath();
          ctx.arc(cx, cy, rad, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(' + r + ',' + g + ',' + b + ',' + alpha.toFixed(3) + ')';
          ctx.lineWidth = 2.2 - p * 1.4;
          ctx.stroke();
        }

        // Click-triggered amplified waves
        for (let i = manualWaves.length - 1; i >= 0; i--) {
          manualWaves[i].p += dt * 1.15;
          const p = manualWaves[i].p;
          if (p >= 1) { manualWaves.splice(i, 1); continue; }
          const rad = 12 + p * 124;
          const alpha = (1 - p) * 0.95;
          ctx.beginPath();
          ctx.arc(cx, cy, rad, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(255,255,255,' + (alpha * 0.7).toFixed(3) + ')';
          ctx.lineWidth = 3 - p * 2;
          ctx.stroke();
        }

        // Core orb
        const corePulse = 8.5 + Math.sin(elapsed * 4.5) * 1.4;
        const cg = ctx.createRadialGradient(cx - 2, cy - 2, 1, cx, cy, corePulse + 6);
        cg.addColorStop(0, '#ffffff');
        cg.addColorStop(0.55, 'rgba(' + r + ',' + g + ',' + b + ',1)');
        cg.addColorStop(1, 'rgba(' + r + ',' + g + ',' + b + ',0)');
        ctx.fillStyle = cg;
        ctx.beginPath();
        ctx.arc(cx, cy, corePulse + 6, 0, Math.PI * 2);
        ctx.fill();
      });
    `,
  },

  // 154. Ceramic Pendulum Beads
  {
    slug: 'motion-pendulum-beads',
    section: 'motion',
    group: 'loading-drag',
    titleZh: '阻尼陶瓷摆球组',
    titleEn: 'Ceramic Pendulum Beads',
    summaryZh: '5 颗陶瓷质感球体以相位差谐波优雅摆动，并随光标划过产生真实阻尼弹簧扰动。',
    summaryEn: 'Five ceramic spheres oscillating in a graceful phase-shifted harmonic wave with dynamic shadows.',
    tags: ['加载状态', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'amplitude', labelZh: '波幅高度', labelEn: 'Wave Amplitude', type: 'range', defaultValue: 30, min: 12, max: 48, step: 2, unit: 'px' },
      { key: 'phaseStep', labelZh: '相位差', labelEn: 'Phase Spread', type: 'range', defaultValue: 0.58, min: 0.2, max: 1.2, step: 0.04 },
      { key: 'accent', labelZh: '主球色调', labelEn: 'Accent Bead', type: 'color', defaultValue: '#0284c7' },
    ],
    html: `
      <div class="pb-card" id="pbCard">
        <div class="pb-rail"></div>
        <div class="pb-row" id="pbRow">
          <div class="pb-col" data-i="0"><div class="pb-stem"></div><div class="pb-bead"></div><div class="pb-shadow"></div></div>
          <div class="pb-col" data-i="1"><div class="pb-stem"></div><div class="pb-bead"></div><div class="pb-shadow"></div></div>
          <div class="pb-col" data-i="2"><div class="pb-stem"></div><div class="pb-bead is-accent"></div><div class="pb-shadow"></div></div>
          <div class="pb-col" data-i="3"><div class="pb-stem"></div><div class="pb-bead"></div><div class="pb-shadow"></div></div>
          <div class="pb-col" data-i="4"><div class="pb-stem"></div><div class="pb-bead"></div><div class="pb-shadow"></div></div>
        </div>
        <div class="pb-caption mono">HARMONIC CERAMIC WAVE</div>
      </div>
    `,
    css: `
      .pb-card {
        position: relative;
        width: 344px;
        height: 224px;
        border-radius: 24px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 14px 36px rgba(0,0,0,0.07);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        overflow: hidden;
      }
      .pb-rail {
        position: absolute;
        top: 34px;
        width: 244px;
        height: 2px;
        border-radius: 2px;
        background: var(--line-strong);
      }
      .pb-row {
        display: flex;
        align-items: flex-start;
        justify-content: center;
        gap: 20px;
        height: 146px;
        margin-top: 8px;
      }
      .pb-col {
        position: relative;
        width: 34px;
        height: 146px;
        display: flex;
        flex-direction: column;
        align-items: center;
      }
      .pb-stem {
        position: absolute;
        top: 0;
        width: 1.5px;
        height: 54px;
        background: var(--line-strong);
        transform-origin: top center;
      }
      .pb-bead {
        position: absolute;
        top: 52px;
        width: 32px;
        height: 32px;
        border-radius: 50%;
        background: radial-gradient(circle at 32% 28%, #ffffff 0%, #e4e4e7 55%, #b4b4bd 100%);
        box-shadow: inset 0 -3px 6px rgba(0,0,0,0.16), 0 6px 14px rgba(0,0,0,0.12);
        will-change: transform;
      }
      [data-theme="dark"] .pb-bead {
        background: radial-gradient(circle at 32% 28%, #f4f4f5 0%, #9ca3af 52%, #3f3f46 100%);
      }
      .pb-bead.is-accent {
        background: radial-gradient(circle at 32% 28%, #e0f2fe 0%, var(--accent) 52%, #0369a1 100%);
        box-shadow: inset 0 -3px 7px rgba(0,0,0,0.22), 0 8px 18px rgba(2,132,199,0.32);
      }
      .pb-shadow {
        position: absolute;
        bottom: 10px;
        width: 28px;
        height: 7px;
        border-radius: 50%;
        background: rgba(0,0,0,0.14);
        filter: blur(3px);
        will-change: transform, opacity;
      }
      [data-theme="dark"] .pb-shadow { background: rgba(0,0,0,0.45); }
      .pb-caption {
        position: absolute;
        bottom: 12px;
        font-size: 10px;
        letter-spacing: 0.1em;
        color: var(--ink-3);
      }
    `,
    js: `
      const card = document.getElementById('pbCard');
      const cols = Array.from(document.querySelectorAll('.pb-col'));
      const beads = cols.map(c => c.querySelector('.pb-bead'));
      const stems = cols.map(c => c.querySelector('.pb-stem'));
      const shadows = cols.map(c => c.querySelector('.pb-shadow'));

      const impulses = cols.map(() => new FORMA.Spring(0, { stiffness: 190, damping: 12 }));

      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const x = e.clientX - r.left;
        cols.forEach((col, i) => {
          const cr = col.getBoundingClientRect();
          const cx = cr.left - r.left + cr.width / 2;
          if (Math.abs(x - cx) < 22) {
            impulses[i].impulse(-120);
          }
        });
      });

      card.addEventListener('click', () => {
        impulses.forEach((sp, i) => {
          setTimeout(() => sp.impulse(-220), i * 55);
        });
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const amp = Number(FORMA.params.amplitude) || 30;
        const pStep = Number(FORMA.params.phaseStep) || 0.58;

        for (let i = 0; i < cols.length; i++) {
          const waveY = Math.sin(elapsed * 3.1 - i * pStep) * amp;
          const extraY = impulses[i].step(dt);
          const y = FORMA.clamp(waveY + extraY, -34, 42);
          beads[i].style.transform = 'translate3d(0,' + y.toFixed(2) + 'px,0)';
          stems[i].style.height = Math.max(18, 54 + y).toFixed(2) + 'px';

          const norm = FORMA.clamp((y + 34) / 76, 0, 1);
          const shScale = 0.62 + norm * 0.52;
          const shOp = 0.32 + norm * 0.58;
          shadows[i].style.transform = 'scale(' + shScale.toFixed(3) + ')';
          shadows[i].style.opacity = shOp.toFixed(3);
        }
      });
    `,
  },

  // 155. Refractive Glass Skeleton
  {
    slug: 'motion-refractive-skeleton',
    section: 'motion',
    group: 'loading-drag',
    titleZh: '玻璃折射扫光骨架屏',
    titleEn: 'Refractive Glass Skeleton',
    summaryZh: '编辑级内容卡片骨架屏，表面由一道带有微弱棱镜边缘的斜向光学折射带连续扫过。',
    summaryEn: 'Editorial card skeleton swept by a crisp diagonal optical refraction gleam.',
    tags: ['加载状态', '光学材质'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'sweepSpeed', labelZh: '扫光速度', labelEn: 'Sweep Speed', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.2, step: 0.1, unit: 'x' },
      { key: 'gleamWidth', labelZh: '光带宽度', labelEn: 'Gleam Width', type: 'range', defaultValue: 96, min: 48, max: 160, step: 8, unit: 'px' },
      { key: 'accent', labelZh: '折射色散', labelEn: 'Prism Tint', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="sk-card" id="skCard">
        <div class="sk-head">
          <div class="sk-avatar sk-bone"></div>
          <div class="sk-head-lines">
            <div class="sk-line w-60 sk-bone"></div>
            <div class="sk-line w-38 h-sm sk-bone"></div>
          </div>
          <div class="sk-pill sk-bone"></div>
        </div>
        <div class="sk-media sk-bone"></div>
        <div class="sk-body">
          <div class="sk-line w-92 sk-bone"></div>
          <div class="sk-line w-74 sk-bone"></div>
        </div>
        <div class="sk-gleam" id="skGleam"></div>
      </div>
    `,
    css: `
      .sk-card {
        position: relative;
        width: 348px;
        padding: 18px;
        border-radius: 22px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 16px 40px rgba(0,0,0,0.07);
        overflow: hidden;
        cursor: ew-resize;
      }
      .sk-bone {
        background: var(--card-surface);
        border-radius: 9px;
      }
      [data-theme="dark"] .sk-bone {
        background: #222226;
      }
      .sk-head {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-bottom: 14px;
      }
      .sk-avatar {
        width: 38px;
        height: 38px;
        border-radius: 50%;
        flex: 0 0 38px;
      }
      .sk-head-lines {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 7px;
      }
      .sk-pill {
        width: 54px;
        height: 22px;
        border-radius: 999px;
      }
      .sk-media {
        width: 100%;
        height: 112px;
        border-radius: 14px;
        margin-bottom: 14px;
      }
      .sk-body {
        display: flex;
        flex-direction: column;
        gap: 9px;
      }
      .sk-line { height: 11px; border-radius: 6px; }
      .sk-line.h-sm { height: 8px; }
      .w-92 { width: 92%; }
      .w-74 { width: 74%; }
      .w-60 { width: 62%; }
      .w-38 { width: 40%; }
      .sk-gleam {
        position: absolute;
        top: -40px;
        bottom: -40px;
        left: 0;
        width: 96px;
        pointer-events: none;
        transform: skewX(-22deg);
        background: linear-gradient(
          90deg,
          transparent 0%,
          rgba(255,255,255,0.08) 18%,
          rgba(255,255,255,0.72) 48%,
          var(--accent) 52%,
          rgba(255,255,255,0.58) 58%,
          transparent 100%
        );
        mix-blend-mode: screen;
        opacity: 0.78;
        will-change: transform;
      }
      [data-theme="light"] .sk-gleam {
        mix-blend-mode: normal;
        background: linear-gradient(
          90deg,
          rgba(255,255,255,0) 0%,
          rgba(255,255,255,0.78) 45%,
          color-mix(in srgb, var(--accent) 26%, rgba(255,255,255,0.92)) 52%,
          rgba(255,255,255,0.68) 60%,
          rgba(255,255,255,0) 100%
        );
      }
    `,
    js: `
      const card = document.getElementById('skCard');
      const gleam = document.getElementById('skGleam');
      const idle = FORMA.createIdleController(card, 1800);
      const posSp = new FORMA.Spring(-120, { stiffness: 190, damping: 24 });
      let autoPos = -120;

      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const x = e.clientX - r.left - (Number(FORMA.params.gleamWidth) || 96) / 2;
        posSp.set(x);
      });
      card.addEventListener('click', () => {
        autoPos = -130;
        posSp.snap(-130);
        posSp.set(420);
      });

      FORMA.onUpdate(({ params }) => {
        gleam.style.width = (Number(params.gleamWidth) || 96) + 'px';
      });

      FORMA.createLoop(({ dt }) => {
        const w = Number(FORMA.params.gleamWidth) || 96;
        gleam.style.width = w + 'px';
        if (idle.idle) {
          const spd = Number(FORMA.params.sweepSpeed) || 1.0;
          autoPos += dt * 260 * spd;
          if (autoPos > 440) autoPos = -w - 40;
          posSp.snap(autoPos);
        }
        const x = posSp.step(dt);
        gleam.style.transform = 'translate3d(' + x.toFixed(1) + 'px, 0, 0) skewX(-22deg)';
      });
    `,
  },

  // 156. Newton's Cradle Physics Loader
  {
    slug: 'motion-newton-loader',
    section: 'motion',
    group: 'loading-drag',
    titleZh: '牛顿摆精密物理加载器',
    titleEn: "Newton's Cradle Physics Loader",
    summaryZh: '五球镜面牛顿摆，精准呈现动量碰撞传递、高光金属球体与微弱撞击蓝光。',
    summaryEn: "Five-ball Newton's cradle with authentic collision momentum transfer and specular metallic spheres.",
    tags: ['加载状态', '暗黑质感'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'swingDeg', labelZh: '最大摆角', labelEn: 'Swing Angle', type: 'range', defaultValue: 36, min: 18, max: 52, step: 2, unit: '°' },
      { key: 'speedMul', labelZh: '摆动频率', labelEn: 'Cadence', type: 'range', defaultValue: 1.0, min: 0.5, max: 1.8, step: 0.1, unit: 'x' },
      { key: 'accent', labelZh: '撞击光效', labelEn: 'Impact Glow', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="nc-wrap" id="ncWrap">
        <canvas id="ncCanvas"></canvas>
      </div>
    `,
    css: `
      .nc-wrap {
        width: 360px;
        height: 236px;
        border-radius: 22px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 22px 50px rgba(0,0,0,0.32);
        overflow: hidden;
        cursor: grab;
      }
      .nc-wrap:active { cursor: grabbing; }
      #ncCanvas { width: 360px; height: 236px; display: block; }
    `,
    js: `
      const wrap = document.getElementById('ncWrap');
      const canvas = document.getElementById('ncCanvas');
      const ctx = canvas.getContext('2d');
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = 360, H = 236;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.scale(dpr, dpr);

      const N = 5;
      const R = 16;
      const L = 122;
      const topY = 42;
      const startX = W / 2 - ((N - 1) * R * 2) / 2;
      const idle = FORMA.createIdleController(wrap, 2400);

      let phase = 0;
      let dragging = false;
      let manualAngle = 0;
      let impactGlow = 0;
      let lastSign = 1;

      function hexToRgb(hex) {
        const clean = (hex || '#38bdf8').replace('#', '');
        const n = parseInt(clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean, 16);
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      wrap.addEventListener('pointerdown', (e) => {
        dragging = true;
        const r = wrap.getBoundingClientRect();
        manualAngle = FORMA.clamp(((e.clientX - r.left) / r.width - 0.5) * 1.4, -0.9, 0.9);
      });
      wrap.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const r = wrap.getBoundingClientRect();
        manualAngle = FORMA.clamp(((e.clientX - r.left) / r.width - 0.5) * 1.4, -0.9, 0.9);
      });
      window.addEventListener('pointerup', () => {
        if (!dragging) return;
        dragging = false;
        phase = manualAngle < 0 ? -Math.PI / 2 : Math.PI / 2;
        impactGlow = 0.8;
      });
      wrap.addEventListener('click', () => {
        impactGlow = 1;
      });

      FORMA.createLoop(({ dt }) => {
        const maxRad = ((Number(FORMA.params.swingDeg) || 36) * Math.PI) / 180;
        const spd = Number(FORMA.params.speedMul) || 1.0;
        const [ar, ag, ab] = hexToRgb(String(FORMA.params.accent || '#38bdf8'));
        const isDark = FORMA.theme === 'dark';

        if (!dragging) {
          phase += dt * 3.1 * spd;
        }
        const wave = dragging ? manualAngle / Math.max(0.2, maxRad) : Math.sin(phase);
        const curSign = wave >= 0 ? 1 : -1;
        if (!dragging && curSign !== lastSign) {
          impactGlow = 1.0;
          lastSign = curSign;
        }
        impactGlow = Math.max(0, impactGlow - dt * 3.8);

        ctx.clearRect(0, 0, W, H);

        // Top frame bar
        const barGrad = ctx.createLinearGradient(60, topY, 300, topY);
        barGrad.addColorStop(0, isDark ? '#27272a' : '#d4d4d8');
        barGrad.addColorStop(0.5, isDark ? '#52525b' : '#a1a1aa');
        barGrad.addColorStop(1, isDark ? '#27272a' : '#d4d4d8');
        ctx.fillStyle = barGrad;
        ctx.beginPath();
        ctx.roundRect(68, topY - 4, 224, 8, 4);
        ctx.fill();

        // Compute individual angles
        const angles = [0, 0, 0, 0, 0];
        if (wave < 0) {
          angles[0] = wave * maxRad;
          angles[1] = wave * maxRad * 0.03;
        } else {
          angles[4] = wave * maxRad;
          angles[3] = wave * maxRad * 0.03;
        }

        // Draw strings & spheres
        for (let i = 0; i < N; i++) {
          const ax = startX + i * R * 2;
          const ang = angles[i];
          const bx = ax + Math.sin(ang) * L;
          const by = topY + Math.cos(ang) * L;

          // String
          ctx.beginPath();
          ctx.moveTo(ax, topY + 3);
          ctx.lineTo(bx, by);
          ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.22)' : 'rgba(0,0,0,0.22)';
          ctx.lineWidth = 1.1;
          ctx.stroke();

          // Ground shadow
          const shX = bx;
          const lift = Math.max(0, (topY + L) - by);
          ctx.fillStyle = isDark ? 'rgba(0,0,0,0.45)' : 'rgba(0,0,0,0.12)';
          ctx.beginPath();
          ctx.ellipse(shX, 206, Math.max(6, 13 - lift * 0.14), 3.5, 0, 0, Math.PI * 2);
          ctx.fill();

          // Impact aura on center spheres
          if (impactGlow > 0.02 && (i === 1 || i === 3)) {
            const ig = ctx.createRadialGradient(bx, by, 4, bx, by, 28);
            ig.addColorStop(0, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (impactGlow * 0.45).toFixed(3) + ')');
            ig.addColorStop(1, 'rgba(' + ar + ',' + ag + ',' + ab + ',0)');
            ctx.fillStyle = ig;
            ctx.beginPath();
            ctx.arc(bx, by, 28, 0, Math.PI * 2);
            ctx.fill();
          }

          // Specular sphere
          const sg = ctx.createRadialGradient(bx - 5, by - 6, 1.5, bx, by, R);
          if (isDark) {
            sg.addColorStop(0, '#ffffff');
            sg.addColorStop(0.28, '#cbd5e1');
            sg.addColorStop(0.7, '#334155');
            sg.addColorStop(1, '#0f172a');
          } else {
            sg.addColorStop(0, '#ffffff');
            sg.addColorStop(0.35, '#e2e8f0');
            sg.addColorStop(0.8, '#64748b');
            sg.addColorStop(1, '#334155');
          }
          ctx.fillStyle = sg;
          ctx.beginPath();
          ctx.arc(bx, by, R - 0.4, 0, Math.PI * 2);
          ctx.fill();

          // Rim accent highlight
          ctx.strokeStyle = 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.2 + impactGlow * 0.55).toFixed(3) + ')';
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      });
    `,
  },

  // 157. Mobius Ribbon Spinner
  {
    slug: 'motion-mobius-spinner',
    section: 'motion',
    group: 'loading-drag',
    titleZh: '液滴莫比乌斯循环进度环',
    titleEn: 'Mobius Ribbon Spinner',
    summaryZh: '三维投影扭转莫比乌斯丝带，一颗发光液滴沿 4π 双面拓扑路径连续滑行。',
    summaryEn: 'Glowing droplet gliding continuously along a 3D projected twisted Mobius loop.',
    tags: ['加载状态', '3D 动效'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'flowSpeed', labelZh: '液滴流速', labelEn: 'Droplet Speed', type: 'range', defaultValue: 1.2, min: 0.4, max: 2.5, step: 0.1, unit: 'x' },
      { key: 'ribbonW', labelZh: '丝带宽度', labelEn: 'Ribbon Width', type: 'range', defaultValue: 22, min: 10, max: 32, step: 2 },
      { key: 'accent', labelZh: '液滴光色', labelEn: 'Droplet Glow', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="mob-wrap" id="mobWrap">
        <canvas id="mobCanvas"></canvas>
      </div>
    `,
    css: `
      .mob-wrap {
        width: 360px;
        height: 244px;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: grab;
      }
      .mob-wrap:active { cursor: grabbing; }
      #mobCanvas { width: 360px; height: 244px; display: block; }
    `,
    js: `
      const wrap = document.getElementById('mobWrap');
      const canvas = document.getElementById('mobCanvas');
      const ctx = canvas.getContext('2d');
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = 360, H = 244;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.scale(dpr, dpr);

      const idle = FORMA.createIdleController(wrap, 2400);
      const pitchSp = new FORMA.Spring(0.56, { stiffness: 160, damping: 18 });
      const yawSp = new FORMA.Spring(0, { stiffness: 160, damping: 18 });
      let uDrop = 0;

      function hexToRgb(hex) {
        const clean = (hex || '#38bdf8').replace('#', '');
        const n = parseInt(clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean, 16);
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      wrap.addEventListener('pointermove', (e) => {
        const r = wrap.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        yawSp.set(nx * 1.4);
        pitchSp.set(0.56 + ny * 0.9);
      });
      wrap.addEventListener('pointerleave', () => {
        pitchSp.set(0.56);
        yawSp.set(0);
      });
      wrap.addEventListener('click', () => { uDrop += 1.4; });

      function project(x, y, z, pitch, yaw) {
        const cy = Math.cos(yaw), sy = Math.sin(yaw);
        const x1 = x * cy - z * sy;
        const z1 = x * sy + z * cy;
        const cp = Math.cos(pitch), sp = Math.sin(pitch);
        const y2 = y * cp - z1 * sp;
        const z2 = y * sp + z1 * cp;
        const persp = 360 / (360 + z2);
        return { x: W / 2 + x1 * persp, y: H / 2 + y2 * persp, z: z2, s: persp };
      }

      function mobiusPt(u, v, R) {
        const half = u / 2;
        const rad = R + v * Math.cos(half);
        return {
          x: rad * Math.cos(u),
          y: rad * Math.sin(u),
          z: v * Math.sin(half)
        };
      }

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          yawSp.set(Math.sin(elapsed * 0.55) * 0.35);
          pitchSp.set(0.62 + Math.cos(elapsed * 0.7) * 0.14);
        }
        const pitch = pitchSp.step(dt);
        const yaw = yawSp.step(dt);
        const spd = Number(FORMA.params.flowSpeed) || 1.2;
        const halfW = (Number(FORMA.params.ribbonW) || 22) * 0.55;
        const [r, g, b] = hexToRgb(String(FORMA.params.accent || '#38bdf8'));
        const isDark = FORMA.theme === 'dark';

        uDrop = (uDrop + dt * 2.0 * spd) % (Math.PI * 4);
        ctx.clearRect(0, 0, W, H);

        const R = 76;
        const segs = 96;
        const quads = [];
        for (let i = 0; i < segs; i++) {
          const u0 = (i / segs) * Math.PI * 2;
          const u1 = ((i + 1) / segs) * Math.PI * 2;
          const a0 = mobiusPt(u0, -halfW, R);
          const b0 = mobiusPt(u0, halfW, R);
          const b1 = mobiusPt(u1, halfW, R);
          const a1 = mobiusPt(u1, -halfW, R);
          const p0 = project(a0.x, a0.y, a0.z, pitch, yaw);
          const p1 = project(b0.x, b0.y, b0.z, pitch, yaw);
          const p2 = project(b1.x, b1.y, b1.z, pitch, yaw);
          const p3 = project(a1.x, a1.y, a1.z, pitch, yaw);
          const zAvg = (p0.z + p1.z + p2.z + p3.z) / 4;
          const shade = 0.5 + 0.5 * Math.cos(u0 * 1.5 - elapsed * 0.8);
          quads.push({ p0, p1, p2, p3, zAvg, shade });
        }
        quads.sort((a, b2) => b2.zAvg - a.zAvg);

        for (let i = 0; i < quads.length; i++) {
          const q = quads[i];
          ctx.beginPath();
          ctx.moveTo(q.p0.x, q.p0.y);
          ctx.lineTo(q.p1.x, q.p1.y);
          ctx.lineTo(q.p2.x, q.p2.y);
          ctx.lineTo(q.p3.x, q.p3.y);
          ctx.closePath();
          const a = isDark ? (0.12 + q.shade * 0.24) : (0.1 + q.shade * 0.18);
          ctx.fillStyle = 'rgba(' + r + ',' + g + ',' + b + ',' + a.toFixed(3) + ')';
          ctx.fill();
          ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.14)' : 'rgba(15,23,42,0.14)';
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }

        // Droplet trail along 4-pi surface path
        const trailLen = 28;
        for (let i = trailLen; i >= 0; i--) {
          const u = uDrop - i * 0.055;
          const pt3 = mobiusPt(u, 0, R);
          const pr = project(pt3.x, pt3.y, pt3.z, pitch, yaw);
          const t = 1 - i / trailLen;
          const rad = (1.5 + t * 5.2) * pr.s;
          ctx.fillStyle = 'rgba(' + r + ',' + g + ',' + b + ',' + (t * t * 0.92).toFixed(3) + ')';
          ctx.beginPath();
          ctx.arc(pr.x, pr.y, rad, 0, Math.PI * 2);
          ctx.fill();
        }

        const head3 = mobiusPt(uDrop, 0, R);
        const head = project(head3.x, head3.y, head3.z, pitch, yaw);
        const hg = ctx.createRadialGradient(head.x, head.y, 1, head.x, head.y, 22 * head.s);
        hg.addColorStop(0, '#ffffff');
        hg.addColorStop(0.35, 'rgba(' + r + ',' + g + ',' + b + ',0.85)');
        hg.addColorStop(1, 'rgba(' + r + ',' + g + ',' + b + ',0)');
        ctx.fillStyle = hg;
        ctx.beginPath();
        ctx.arc(head.x, head.y, 22 * head.s, 0, Math.PI * 2);
        ctx.fill();
      });
    `,
  },

  // 158. Orbital Node Sync Pulser
  {
    slug: 'motion-orbital-sync',
    section: 'motion',
    group: 'loading-drag',
    titleZh: '轨道节点同步脉冲器',
    titleEn: 'Orbital Node Sync Pulser',
    summaryZh: '4 颗卫星节点环绕主枢纽平滑聚拢触发中心同步脉冲，随后以阻尼弹簧重新展开轨道。',
    summaryEn: 'Four orbiting satellite nodes converging into a central sync pulse and expanding smoothly.',
    tags: ['加载状态', '暗黑质感'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'orbitR', labelZh: '轨道半径', labelEn: 'Orbit Radius', type: 'range', defaultValue: 68, min: 44, max: 84, step: 2, unit: 'px' },
      { key: 'syncPace', labelZh: '同步节奏', labelEn: 'Sync Pace', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1, unit: 'x' },
      { key: 'accent', labelZh: '节点光色', labelEn: 'Node Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="os-wrap" id="osWrap">
        <svg viewBox="0 0 260 220" width="260" height="220">
          <circle id="osTrack" cx="130" cy="102" r="68" fill="none" stroke="var(--line)" stroke-width="1" stroke-dasharray="3 5" />
          <g id="osLines" stroke="var(--accent)" stroke-width="1.2" opacity="0.45"></g>
          <circle id="osPulse" cx="130" cy="102" r="18" fill="none" stroke="var(--accent)" stroke-width="2" opacity="0" />
          <circle cx="130" cy="102" r="16" fill="var(--card-bg)" stroke="var(--accent)" stroke-width="2" />
          <circle id="osHubCore" cx="130" cy="102" r="6" fill="var(--accent)" />
          <g id="osNodes"></g>
        </svg>
        <div class="os-status mono" id="osStatus">NODES · ORBITING</div>
      </div>
    `,
    css: `
      .os-wrap {
        position: relative;
        width: 310px;
        height: 236px;
        border-radius: 22px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        box-shadow: 0 18px 46px rgba(0,0,0,0.3);
      }
      .os-status {
        position: absolute;
        bottom: 14px;
        font-size: 10.5px;
        letter-spacing: 0.1em;
        color: var(--ink-2);
      }
    `,
    js: `
      const wrap = document.getElementById('osWrap');
      const track = document.getElementById('osTrack');
      const linesG = document.getElementById('osLines');
      const nodesG = document.getElementById('osNodes');
      const pulseEl = document.getElementById('osPulse');
      const hubCore = document.getElementById('osHubCore');
      const statusEl = document.getElementById('osStatus');

      const NS = 'http://www.w3.org/2000/svg';
      const nodes = [];
      const lines = [];
      for (let i = 0; i < 4; i++) {
        const line = document.createElementNS(NS, 'line');
        line.setAttribute('x1', '130');
        line.setAttribute('y1', '102');
        linesG.appendChild(line);
        lines.push(line);

        const c = document.createElementNS(NS, 'circle');
        c.setAttribute('r', '7.5');
        c.setAttribute('fill', 'var(--accent)');
        c.setAttribute('stroke', '#ffffff');
        c.setAttribute('stroke-width', '1.8');
        nodesG.appendChild(c);
        nodes.push(c);
      }

      const idle = FORMA.createIdleController(wrap, 2400);
      const radiusSp = new FORMA.Spring(68, { stiffness: 190, damping: 18 });
      let angle = 0;
      let cycleT = 0;
      let converged = false;
      let pulseP = 1;

      function triggerSync(forceConverge) {
        converged = forceConverge;
        const baseR = Number(FORMA.params.orbitR) || 68;
        radiusSp.set(converged ? 20 : baseR);
        if (converged) {
          pulseP = 0;
          statusEl.textContent = 'SYNC · CONVERGED';
        } else {
          statusEl.textContent = 'NODES · ORBITING';
        }
      }

      wrap.addEventListener('pointerenter', () => triggerSync(true));
      wrap.addEventListener('pointerleave', () => triggerSync(false));
      wrap.addEventListener('click', () => {
        idle.markInput();
        triggerSync(!converged);
      });

      FORMA.createLoop(({ dt }) => {
        const baseR = Number(FORMA.params.orbitR) || 68;
        const pace = Number(FORMA.params.syncPace) || 1.0;
        track.setAttribute('r', baseR.toFixed(1));

        if (idle.idle) {
          cycleT += dt * pace;
          const phase = cycleT % 3.2;
          const wantConverge = phase > 1.7 && phase < 2.45;
          if (wantConverge !== converged) triggerSync(wantConverge);
        }

        const r = radiusSp.step(dt);
        angle += dt * (converged ? 3.8 : 1.55) * pace;

        for (let i = 0; i < 4; i++) {
          const a = angle + (i * Math.PI) / 2;
          const nx = 130 + Math.cos(a) * r;
          const ny = 102 + Math.sin(a) * r;
          nodes[i].setAttribute('cx', nx.toFixed(2));
          nodes[i].setAttribute('cy', ny.toFixed(2));
          lines[i].setAttribute('x2', nx.toFixed(2));
          lines[i].setAttribute('y2', ny.toFixed(2));
        }

        hubCore.setAttribute('r', (converged ? 8.5 : 5.5).toFixed(1));

        if (pulseP < 1) {
          pulseP = Math.min(1, pulseP + dt * 1.6);
          pulseEl.setAttribute('r', (18 + pulseP * 68).toFixed(1));
          pulseEl.setAttribute('opacity', ((1 - pulseP) * 0.85).toFixed(3));
        } else {
          pulseEl.setAttribute('opacity', '0');
        }
      });
    `,
  },

  // 159. Breathing Geometric Empty State
  {
    slug: 'motion-breathing-empty',
    section: 'motion',
    group: 'loading-drag',
    titleZh: '极简呼吸几何空状态卡',
    titleEn: 'Breathing Geometric Empty State',
    summaryZh: '平静呼吸的建筑感线框棱柱空状态卡片，搭配克制排版与阻尼创建按钮。',
    summaryEn: 'Calm breathing architectural wireframe card with gentle status copy and spring CTA.',
    tags: ['加载状态', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'breathAmp', labelZh: '呼吸幅度', labelEn: 'Breath Depth', type: 'range', defaultValue: 7, min: 2, max: 14, step: 1, unit: 'px' },
      { key: 'wireOpacity', labelZh: '线框明度', labelEn: 'Wire Opacity', type: 'range', defaultValue: 0.82, min: 0.3, max: 1.0, step: 0.05 },
      { key: 'accent', labelZh: '按钮主色', labelEn: 'CTA Accent', type: 'color', defaultValue: '#007aff' },
    ],
    html: `
      <div class="em-card" id="emCard">
        <div class="em-visual">
          <svg id="emSvg" viewBox="0 0 120 96" width="108" height="86">
            <g id="emPrism" fill="none" stroke-linecap="round" stroke-linejoin="round">
              <polygon points="60,12 100,32 60,52 20,32" stroke="var(--accent)" stroke-width="1.6" fill="var(--accent)" fill-opacity="0.08" />
              <polygon points="20,32 60,52 60,82 20,62" stroke="var(--ink-2)" stroke-width="1.3" opacity="0.55" />
              <polygon points="100,32 60,52 60,82 100,62" stroke="var(--ink-2)" stroke-width="1.3" opacity="0.35" />
              <line x1="60" y1="12" x2="60" y2="52" stroke="var(--accent)" stroke-width="1" stroke-dasharray="2 3" opacity="0.6" />
            </g>
          </svg>
          <div class="em-shadow" id="emShadow"></div>
        </div>
        <div class="em-title" id="emTitle">Workspace is Quiet</div>
        <div class="em-sub">Drop assets or create a fresh canvas to begin.</div>
        <button class="em-cta" id="emCta" type="button">+ New Document</button>
      </div>
    `,
    css: `
      .em-card {
        width: 312px;
        padding: 24px 24px 22px;
        border-radius: 24px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 16px 40px rgba(0,0,0,0.06);
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        perspective: 600px;
      }
      .em-visual {
        position: relative;
        height: 98px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        margin-bottom: 6px;
      }
      #emSvg {
        will-change: transform;
      }
      .em-shadow {
        width: 58px;
        height: 8px;
        border-radius: 50%;
        background: rgba(0,0,0,0.12);
        filter: blur(4px);
        margin-top: -2px;
        will-change: transform, opacity;
      }
      [data-theme="dark"] .em-shadow { background: rgba(0,0,0,0.45); }
      .em-title {
        font-size: 16px;
        font-weight: 650;
        letter-spacing: -0.02em;
        color: var(--ink);
        margin-bottom: 5px;
      }
      .em-sub {
        font-size: 12.5px;
        line-height: 1.45;
        color: var(--ink-2);
        max-width: 220px;
        margin-bottom: 16px;
      }
      .em-cta {
        height: 36px;
        padding: 0 18px;
        border-radius: 999px;
        border: none;
        background: var(--accent);
        color: #ffffff;
        font-size: 13px;
        font-weight: 600;
        cursor: pointer;
        box-shadow: 0 6px 18px rgba(0,122,255,0.28);
        will-change: transform;
      }
    `,
    js: `
      const card = document.getElementById('emCard');
      const svg = document.getElementById('emSvg');
      const prism = document.getElementById('emPrism');
      const shadow = document.getElementById('emShadow');
      const cta = document.getElementById('emCta');
      const titleEl = document.getElementById('emTitle');

      const tiltX = new FORMA.Spring(0, { stiffness: 180, damping: 20 });
      const tiltY = new FORMA.Spring(0, { stiffness: 180, damping: 20 });
      const btnScale = new FORMA.Spring(1, { stiffness: 360, damping: 20 });
      let createdCount = 0;

      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        tiltY.set(((e.clientX - r.left) / r.width - 0.5) * 16);
        tiltX.set(-((e.clientY - r.top) / r.height - 0.5) * 14);
      });
      card.addEventListener('pointerleave', () => {
        tiltX.set(0);
        tiltY.set(0);
      });
      cta.addEventListener('pointerdown', () => btnScale.set(0.95));
      window.addEventListener('pointerup', () => btnScale.set(1));
      cta.addEventListener('click', () => {
        createdCount++;
        btnScale.impulse(2.2);
        titleEl.textContent = 'Draft #' + createdCount + ' Ready';
        cta.textContent = '✓ Created';
        setTimeout(() => {
          cta.textContent = '+ New Document';
          titleEl.textContent = 'Workspace is Quiet';
        }, 1600);
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const amp = Number(FORMA.params.breathAmp) || 7;
        const op = Number(FORMA.params.wireOpacity) || 0.82;
        prism.setAttribute('opacity', op.toFixed(2));

        const y = Math.sin(elapsed * 2.0) * amp;
        const s = 1 + Math.sin(elapsed * 2.0) * 0.035;
        const rx = tiltX.step(dt);
        const ry = tiltY.step(dt);
        const bs = btnScale.step(dt);

        svg.style.transform = 'translate3d(0,' + y.toFixed(2) + 'px,0) rotateX(' + rx.toFixed(1) + 'deg) rotateY(' + ry.toFixed(1) + 'deg) scale(' + s.toFixed(3) + ')';
        const shS = 1 - (y / Math.max(1, amp)) * 0.18;
        shadow.style.transform = 'scale(' + shS.toFixed(3) + ')';
        shadow.style.opacity = (0.45 + (1 - shS) * 0.8).toFixed(3);
        cta.style.transform = 'scale(' + bs.toFixed(4) + ')';
      });
    `,
  },

  // 160. Chip Matrix Boot Sequence
  {
    slug: 'motion-chip-boot',
    section: 'motion',
    group: 'loading-drag',
    titleZh: '芯片算力矩阵唤醒启动屏',
    titleEn: 'Chip Matrix Boot Sequence',
    summaryZh: '6×6 处理器核心矩阵由中心向外逐波点亮蓝宝石算力脉冲，悬停任意核心可触发局部涟漪。',
    summaryEn: '6x6 processor core grid illuminating outward in sequential sapphire boot waves.',
    tags: ['加载状态', '暗黑质感'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'waveSpeed', labelZh: '唤醒波速', labelEn: 'Wave Speed', type: 'range', defaultValue: 1.2, min: 0.5, max: 2.5, step: 0.1, unit: 'x' },
      { key: 'glowBoost', labelZh: '核心辉光', labelEn: 'Core Glow', type: 'range', defaultValue: 1.0, min: 0.4, max: 1.6, step: 0.1 },
      { key: 'accent', labelZh: '算力色', labelEn: 'Silicon Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="chip-pkg" id="chipPkg">
        <div class="chip-top mono">
          <span>M-CORE · 36N</span>
          <span id="chipHz">4.12 GHz</span>
        </div>
        <div class="chip-grid" id="chipGrid"></div>
        <div class="chip-bar-wrap">
          <div class="chip-bar-fill" id="chipFill"></div>
        </div>
      </div>
    `,
    css: `
      .chip-pkg {
        width: 256px;
        padding: 16px 18px 14px;
        border-radius: 22px;
        background: var(--card-bg);
        border: 1px solid var(--line-strong);
        box-shadow: 0 20px 48px rgba(0,0,0,0.34), inset 0 1px 0 rgba(255,255,255,0.08);
        cursor: pointer;
      }
      .chip-top {
        display: flex;
        justify-content: space-between;
        font-size: 10.5px;
        letter-spacing: 0.08em;
        color: var(--ink-2);
        margin-bottom: 12px;
      }
      .chip-grid {
        display: grid;
        grid-template-columns: repeat(6, 1fr);
        gap: 7px;
        margin-bottom: 12px;
      }
      .chip-core {
        aspect-ratio: 1;
        border-radius: 6px;
        background: var(--card-surface);
        border: 1px solid var(--line);
        will-change: transform, opacity;
      }
      .chip-bar-wrap {
        height: 4px;
        border-radius: 99px;
        background: var(--card-surface);
        overflow: hidden;
      }
      .chip-bar-fill {
        height: 100%;
        width: 30%;
        border-radius: 99px;
        background: var(--accent);
        box-shadow: 0 0 10px var(--accent);
      }
    `,
    js: `
      const pkg = document.getElementById('chipPkg');
      const grid = document.getElementById('chipGrid');
      const hzEl = document.getElementById('chipHz');
      const fillEl = document.getElementById('chipFill');

      const cores = [];
      for (let r = 0; r < 6; r++) {
        for (let c = 0; c < 6; c++) {
          const el = document.createElement('div');
          el.className = 'chip-core';
          el.dataset.r = String(r);
          el.dataset.c = String(c);
          grid.appendChild(el);
          cores.push({ el, r, c });
        }
      }

      let originR = 2.5, originC = 2.5;
      let wavePhase = 0;

      grid.addEventListener('pointermove', (e) => {
        const t = e.target.closest('.chip-core');
        if (!t) return;
        originR = Number(t.dataset.r);
        originC = Number(t.dataset.c);
      });
      pkg.addEventListener('pointerleave', () => {
        originR = 2.5;
        originC = 2.5;
      });
      pkg.addEventListener('click', () => {
        wavePhase = 0;
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const spd = Number(FORMA.params.waveSpeed) || 1.2;
        const glow = Number(FORMA.params.glowBoost) || 1.0;
        const accent = String(FORMA.params.accent || '#38bdf8');
        wavePhase = (wavePhase + dt * 3.6 * spd) % 7.5;

        let activeSum = 0;
        for (let i = 0; i < cores.length; i++) {
          const core = cores[i];
          const dist = Math.hypot(core.r - originR, core.c - originC);
          const diff = Math.abs(dist - wavePhase);
          const intensity = FORMA.clamp(1 - diff * 0.62, 0, 1);
          const baseIdle = 0.14 + 0.08 * Math.sin(elapsed * 2.2 + dist);
          const lum = FORMA.clamp(baseIdle + intensity * 0.86, 0, 1);
          activeSum += lum;

          core.el.style.background = intensity > 0.18 ? accent : 'var(--card-surface)';
          core.el.style.opacity = (0.35 + lum * 0.65).toFixed(3);
          core.el.style.transform = 'scale(' + (0.92 + intensity * 0.12).toFixed(3) + ')';
          core.el.style.boxShadow = intensity > 0.28
            ? '0 0 ' + (12 * intensity * glow).toFixed(1) + 'px ' + accent
            : 'none';
        }

        const pct = Math.round((activeSum / 36) * 100);
        fillEl.style.width = FORMA.clamp(pct * 1.4, 14, 100).toFixed(1) + '%';
        hzEl.textContent = (3.4 + (pct / 100) * 1.45).toFixed(2) + ' GHz';
      });
    `,
  },

  // 161. Liquid Absorb File Dropzone
  {
    slug: 'motion-liquid-dropzone',
    section: 'motion',
    group: 'loading-drag',
    titleZh: '液态吞噬文件拖放上传区',
    titleEn: 'Liquid Absorb File Dropzone',
    summaryZh: '文件靠近时上传区边缘产生磁性液态形变吸附，拖入后平滑吞噬并绽放绿色完成勾选。',
    summaryEn: 'Upload dropzone warping magnetically toward a dragged file badge then absorbing it into a green check.',
    tags: ['拖拽传输', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'magnetPull', labelZh: '磁力形变', labelEn: 'Magnet Warp', type: 'range', defaultValue: 22, min: 8, max: 36, step: 2, unit: 'px' },
      { key: 'cycleSec', labelZh: '演示周期', labelEn: 'Cycle Period', type: 'range', defaultValue: 3.4, min: 2.0, max: 6.0, step: 0.2, unit: 's' },
      { key: 'accent', labelZh: '高亮色', labelEn: 'Zone Accent', type: 'color', defaultValue: '#007aff' },
    ],
    html: `
      <div class="dz-stage" id="dzStage">
        <div class="dz-box" id="dzBox">
          <svg class="dz-svg" viewBox="0 0 280 148" width="280" height="148">
            <path id="dzPath" d="M24,10 L256,10 Q270,10 270,24 L270,124 Q270,138 256,138 L24,138 Q10,138 10,124 L10,24 Q10,10 24,10 Z" fill="var(--card-bg)" stroke="var(--line-strong)" stroke-width="1.8" stroke-dasharray="6 5" />
          </svg>
          <div class="dz-inner" id="dzInner">
            <div class="dz-icon" id="dzIcon">↑</div>
            <div class="dz-title" id="dzTitle">Drop file to upload</div>
            <div class="dz-sub mono" id="dzSub">SVG, FIG, PNG · MAX 50 MB</div>
          </div>
        </div>
        <div class="dz-file" id="dzFile">
          <span class="dz-file-dot"></span>
          <span>Design_Spec.fig</span>
        </div>
      </div>
    `,
    css: `
      .dz-stage {
        position: relative;
        width: 360px;
        height: 248px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .dz-box {
        position: relative;
        width: 280px;
        height: 148px;
        margin-top: 26px;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
      }
      .dz-svg {
        position: absolute;
        inset: 0;
        overflow: visible;
        filter: drop-shadow(0 12px 26px rgba(0,0,0,0.06));
      }
      .dz-inner {
        position: relative;
        z-index: 2;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 5px;
        pointer-events: none;
      }
      .dz-icon {
        width: 34px;
        height: 34px;
        border-radius: 50%;
        background: var(--card-surface);
        color: var(--accent);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 16px;
        font-weight: 700;
        transition: background-color 220ms ease, color 220ms ease, transform 240ms ease;
      }
      .dz-box.is-done .dz-icon {
        background: var(--apple-green);
        color: #ffffff;
        transform: scale(1.08);
      }
      .dz-title {
        font-size: 14px;
        font-weight: 600;
        color: var(--ink);
      }
      .dz-sub {
        font-size: 10.5px;
        color: var(--ink-3);
      }
      .dz-file {
        position: absolute;
        top: 16px;
        left: 50%;
        padding: 8px 14px;
        border-radius: 12px;
        background: var(--card-bg);
        border: 1px solid var(--line-strong);
        box-shadow: 0 10px 24px rgba(0,0,0,0.12);
        display: inline-flex;
        align-items: center;
        gap: 8px;
        font-size: 12.5px;
        font-weight: 600;
        color: var(--ink);
        cursor: grab;
        z-index: 5;
        will-change: transform, opacity;
      }
      .dz-file:active { cursor: grabbing; }
      .dz-file-dot {
        width: 8px;
        height: 8px;
        border-radius: 3px;
        background: var(--accent);
      }
    `,
    js: `
      const stageEl = document.getElementById('dzStage');
      const box = document.getElementById('dzBox');
      const pathEl = document.getElementById('dzPath');
      const iconEl = document.getElementById('dzIcon');
      const titleEl = document.getElementById('dzTitle');
      const subEl = document.getElementById('dzSub');
      const fileEl = document.getElementById('dzFile');

      const idle = FORMA.createIdleController(stageEl, 2400);
      const fx = new FORMA.Spring(0, { stiffness: 220, damping: 20 });
      const fy = new FORMA.Spring(0, { stiffness: 220, damping: 20 });
      const fScale = new FORMA.Spring(1, { stiffness: 260, damping: 22 });
      const warpSp = new FORMA.Spring(0, { stiffness: 200, damping: 16 });

      let dragging = false;
      let absorbed = false;
      let cycleT = 0;

      function setAbsorbed(done) {
        absorbed = done;
        box.classList.toggle('is-done', done);
        iconEl.textContent = done ? '✓' : '↑';
        titleEl.textContent = done ? 'Design_Spec.fig Uploaded' : 'Drop file to upload';
        subEl.textContent = done ? '14.2 MB · VERIFIED' : 'SVG, FIG, PNG · MAX 50 MB';
        pathEl.setAttribute('stroke', done ? 'var(--apple-green)' : 'var(--line-strong)');
        pathEl.setAttribute('stroke-dasharray', done ? 'none' : '6 5');
      }

      fileEl.addEventListener('pointerdown', (e) => {
        dragging = true;
        fileEl.setPointerCapture(e.pointerId);
        setAbsorbed(false);
        fScale.set(1.06);
      });
      fileEl.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const r = stageEl.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2;
        const y = e.clientY - r.top - 32;
        fx.set(FORMA.clamp(x, -120, 120));
        fy.set(FORMA.clamp(y, -10, 120));
      });
      fileEl.addEventListener('pointerup', () => {
        if (!dragging) return;
        dragging = false;
        if (fy.target > 48) {
          fx.set(0);
          fy.set(96);
          fScale.set(0.05);
          setAbsorbed(true);
        } else {
          fx.set(0);
          fy.set(0);
          fScale.set(1);
        }
      });
      box.addEventListener('click', () => {
        idle.markInput();
        if (absorbed) {
          setAbsorbed(false);
          fy.set(0);
          fScale.set(1);
        } else {
          fx.set(0);
          fy.set(96);
          fScale.set(0.05);
          setAbsorbed(true);
        }
      });

      FORMA.createLoop(({ dt }) => {
        const pullMax = Number(FORMA.params.magnetPull) || 22;
        const period = Number(FORMA.params.cycleSec) || 3.4;

        if (idle.idle && !dragging) {
          cycleT = (cycleT + dt) % period;
          const u = cycleT / period;
          if (u < 0.36) {
            if (absorbed) setAbsorbed(false);
            fx.set(Math.sin(u * 14) * 18);
            fy.set(u * 150);
            fScale.set(1);
          } else if (u < 0.52) {
            fx.set(0);
            fy.set(98);
            fScale.set(0.04);
            if (!absorbed) setAbsorbed(true);
          } else if (u < 0.85) {
            fScale.set(0.04);
          } else {
            if (absorbed) setAbsorbed(false);
            fx.set(0);
            fy.set(0);
            fScale.set(1);
          }
        }

        const x = fx.step(dt);
        const y = fy.step(dt);
        const sc = fScale.step(dt);
        const near = !absorbed ? FORMA.smoothstep(8, 86, y) : 0;
        warpSp.set(near * pullMax);
        const w = warpSp.step(dt);

        const cx = FORMA.clamp(140 + x * 0.65, 60, 220);
        const topCtrlY = 10 - w;
        const d = 'M24,10 Q' + cx.toFixed(1) + ',' + topCtrlY.toFixed(1) + ' 256,10 Q270,10 270,24 L270,124 Q270,138 256,138 L24,138 Q10,138 10,124 L10,24 Q10,10 24,10 Z';
        pathEl.setAttribute('d', d);
        if (!absorbed) {
          pathEl.setAttribute('stroke', near > 0.25 ? 'var(--accent)' : 'var(--line-strong)');
        }

        fileEl.style.transform = 'translate3d(calc(-50% + ' + x.toFixed(1) + 'px),' + y.toFixed(1) + 'px,0) scale(' + sc.toFixed(3) + ')';
        fileEl.style.opacity = FORMA.clamp((sc - 0.12) * 1.4, 0, 1).toFixed(3);
      });
    `,
  },

  // 162. Particle Conduit File Transfer
  {
    slug: 'motion-particle-conduit',
    section: 'motion',
    group: 'loading-drag',
    titleZh: '粒子流文件传输进度管道',
    titleEn: 'Particle Conduit File Transfer',
    summaryZh: '源设备与目标节点间由弯曲光导管道连接，高能数据粒子束高速穿梭并实时汇报吞吐速率。',
    summaryEn: 'Luminous data particles streaming along a curved conduit between Source and Target nodes.',
    tags: ['拖拽传输', '暗黑质感'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'flowSpeed', labelZh: '粒子流速', labelEn: 'Flow Speed', type: 'range', defaultValue: 1.2, min: 0.4, max: 2.5, step: 0.1, unit: 'x' },
      { key: 'density', labelZh: '粒子密度', labelEn: 'Particle Count', type: 'range', defaultValue: 26, min: 10, max: 44, step: 2 },
      { key: 'accent', labelZh: '光束颜色', labelEn: 'Stream Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="pc-card" id="pcCard">
        <canvas id="pcCanvas"></canvas>
        <div class="pc-node pc-left">
          <div class="pc-badge">SRC</div>
          <div class="pc-name">Mac Studio</div>
        </div>
        <div class="pc-node pc-right">
          <div class="pc-badge">DST</div>
          <div class="pc-name">Vault SSD</div>
        </div>
        <div class="pc-footer mono">
          <span id="pcRate">842 MB/s</span>
          <span id="pcPct">64%</span>
        </div>
      </div>
    `,
    css: `
      .pc-card {
        position: relative;
        width: 392px;
        height: 204px;
        border-radius: 22px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 20px 50px rgba(0,0,0,0.34);
        overflow: hidden;
        cursor: pointer;
      }
      #pcCanvas { width: 392px; height: 204px; display: block; }
      .pc-node {
        position: absolute;
        top: 50%;
        transform: translateY(-58%);
        width: 78px;
        padding: 10px 8px;
        border-radius: 14px;
        background: var(--card-surface);
        border: 1px solid var(--line-strong);
        text-align: center;
        pointer-events: none;
      }
      .pc-left { left: 18px; }
      .pc-right { right: 18px; }
      .pc-badge {
        font-size: 9.5px;
        font-weight: 700;
        letter-spacing: 0.1em;
        color: var(--accent);
        margin-bottom: 3px;
      }
      .pc-name {
        font-size: 11px;
        font-weight: 600;
        color: var(--ink);
      }
      .pc-footer {
        position: absolute;
        left: 20px;
        right: 20px;
        bottom: 14px;
        display: flex;
        justify-content: space-between;
        font-size: 11px;
        color: var(--ink-2);
        pointer-events: none;
      }
    `,
    js: `
      const card = document.getElementById('pcCard');
      const canvas = document.getElementById('pcCanvas');
      const ctx = canvas.getContext('2d');
      const rateEl = document.getElementById('pcRate');
      const pctEl = document.getElementById('pcPct');
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = 392, H = 204;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.scale(dpr, dpr);

      const idle = FORMA.createIdleController(card, 2200);
      const bendSp = new FORMA.Spring(-28, { stiffness: 160, damping: 16 });
      const turboSp = new FORMA.Spring(1, { stiffness: 200, damping: 18 });

      const particles = Array.from({ length: 48 }, (_, i) => ({
        t: (i / 48),
        off: (Math.sin(i * 12.7) * 9),
        size: 1.8 + (i % 3) * 0.9,
        spd: 0.75 + (i % 5) * 0.14
      }));
      let pct = 28;

      function hexToRgb(hex) {
        const clean = (hex || '#38bdf8').replace('#', '');
        const n = parseInt(clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean, 16);
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      function bezier(t, bend) {
        const x0 = 96, y0 = 92;
        const x1 = 196, y1 = 92 + bend;
        const x2 = 296, y2 = 92;
        const mt = 1 - t;
        return {
          x: mt * mt * x0 + 2 * mt * t * x1 + t * t * x2,
          y: mt * mt * y0 + 2 * mt * t * y1 + t * t * y2
        };
      }

      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const ny = (e.clientY - r.top) / r.height - 0.5;
        bendSp.set(ny * 110);
      });
      card.addEventListener('pointerleave', () => bendSp.set(-28));
      card.addEventListener('click', () => { turboSp.impulse(4.2); });

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          bendSp.set(Math.sin(elapsed * 1.1) * 34);
        }
        const bend = bendSp.step(dt);
        const turbo = Math.max(1, turboSp.step(dt));
        const flow = (Number(FORMA.params.flowSpeed) || 1.2) * turbo;
        const count = Math.round(Number(FORMA.params.density) || 26);
        const [r, g, b] = hexToRgb(String(FORMA.params.accent || '#38bdf8'));

        ctx.clearRect(0, 0, W, H);

        // Conduit tube glow
        ctx.beginPath();
        ctx.moveTo(96, 92);
        ctx.quadraticCurveTo(196, 92 + bend, 296, 92);
        ctx.strokeStyle = 'rgba(' + r + ',' + g + ',' + b + ',0.14)';
        ctx.lineWidth = 18;
        ctx.lineCap = 'round';
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(96, 92);
        ctx.quadraticCurveTo(196, 92 + bend, 296, 92);
        ctx.strokeStyle = 'rgba(' + r + ',' + g + ',' + b + ',0.42)';
        ctx.lineWidth = 1.6;
        ctx.stroke();

        // Streaming particles
        for (let i = 0; i < count; i++) {
          const p = particles[i];
          p.t = (p.t + dt * 0.45 * flow * p.spd) % 1;
          const pt = bezier(p.t, bend + p.off * 1.8);
          const prev = bezier(Math.max(0, p.t - 0.055), bend + p.off * 1.8);
          const fade = Math.sin(p.t * Math.PI);

          ctx.beginPath();
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(pt.x, pt.y);
          ctx.strokeStyle = 'rgba(' + r + ',' + g + ',' + b + ',' + (fade * 0.85).toFixed(3) + ')';
          ctx.lineWidth = p.size;
          ctx.lineCap = 'round';
          ctx.stroke();

          ctx.fillStyle = 'rgba(255,255,255,' + (fade * 0.95).toFixed(3) + ')';
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, p.size * 0.55, 0, Math.PI * 2);
          ctx.fill();
        }

        pct = (pct + dt * 7.2 * flow) % 100;
        const speedMb = Math.round(620 * flow + Math.sin(elapsed * 4) * 38);
        rateEl.textContent = speedMb + ' MB/s';
        pctEl.textContent = Math.floor(pct) + '%';
      });
    `,
  },

  // 163. Elastic Kanban Reorder
  {
    slug: 'motion-kanban-reorder',
    section: 'motion',
    group: 'loading-drag',
    titleZh: '弹性看板卡片跨列重排',
    titleEn: 'Elastic Kanban Reorder',
    summaryZh: '双列极简看板中任务卡片轻盈抬升、微倾投影并跨列弹性落位，邻近卡片同步流式重排。',
    summaryEn: 'Mini 2-column kanban board where cards lift with subtle tilt shadow and spring cleanly across columns.',
    tags: ['拖拽传输', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'stiffness', labelZh: '重排刚度', labelEn: 'Spring Stiffness', type: 'range', defaultValue: 260, min: 140, max: 440, step: 20 },
      { key: 'tiltDeg', labelZh: '抬升倾角', labelEn: 'Lift Tilt', type: 'range', defaultValue: 4.5, min: 0, max: 10, step: 0.5, unit: '°' },
      { key: 'accent', labelZh: '标签色', labelEn: 'Tag Accent', type: 'color', defaultValue: '#007aff' },
    ],
    html: `
      <div class="kb-board" id="kbBoard">
        <div class="kb-col-bg kb-col-0">
          <div class="kb-col-head"><span>In Progress</span><span class="mono" id="kbCnt0">2</span></div>
        </div>
        <div class="kb-col-bg kb-col-1">
          <div class="kb-col-head"><span>Review</span><span class="mono" id="kbCnt1">2</span></div>
        </div>
        <div class="kb-layer" id="kbLayer"></div>
      </div>
    `,
    css: `
      .kb-board {
        position: relative;
        width: 372px;
        height: 236px;
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 12px;
        padding: 12px;
        border-radius: 22px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 16px 38px rgba(0,0,0,0.07);
      }
      .kb-col-bg {
        border-radius: 14px;
        background: var(--card-surface);
        padding: 10px;
      }
      .kb-col-head {
        display: flex;
        justify-content: space-between;
        font-size: 11px;
        font-weight: 600;
        color: var(--ink-2);
        letter-spacing: 0.02em;
      }
      .kb-layer {
        position: absolute;
        inset: 0;
        pointer-events: none;
      }
      .kb-card {
        position: absolute;
        top: 0;
        left: 0;
        width: 152px;
        height: 52px;
        padding: 9px 11px;
        border-radius: 12px;
        background: var(--card-bg);
        border: 1px solid var(--line-strong);
        box-shadow: 0 4px 12px rgba(0,0,0,0.06);
        pointer-events: auto;
        cursor: pointer;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        will-change: transform;
      }
      .kb-card.is-moving {
        z-index: 10;
        box-shadow: 0 16px 30px rgba(0,0,0,0.16);
        border-color: var(--accent);
      }
      .kb-title {
        font-size: 12px;
        font-weight: 600;
        color: var(--ink);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .kb-meta {
        display: flex;
        align-items: center;
        gap: 6px;
        font-size: 10px;
        color: var(--ink-3);
      }
      .kb-pill {
        width: 18px;
        height: 4px;
        border-radius: 99px;
        background: var(--accent);
      }
    `,
    js: `
      const board = document.getElementById('kbBoard');
      const layer = document.getElementById('kbLayer');
      const cnt0 = document.getElementById('kbCnt0');
      const cnt1 = document.getElementById('kbCnt1');

      const items = [
        { id: 0, title: 'Liquid Glass Spec', code: 'UI-14', col: 0, row: 0 },
        { id: 1, title: 'Spring Physics Lab', code: 'UX-22', col: 0, row: 1 },
        { id: 2, title: 'Motion Audit Pass', code: 'QA-08', col: 1, row: 0 },
        { id: 3, title: 'Icon Optical Grid', code: 'DS-31', col: 1, row: 1 },
      ];

      const colX = [20, 200];
      const baseY = 48;
      const rowH = 60;

      const cards = items.map((it) => {
        const el = document.createElement('div');
        el.className = 'kb-card';
        el.innerHTML = '<div class="kb-title">' + it.title + '</div><div class="kb-meta"><span class="kb-pill"></span><span class="mono">' + it.code + '</span></div>';
        layer.appendChild(el);
        const x0 = colX[it.col];
        const y0 = baseY + it.row * rowH;
        const c = {
          it,
          el,
          x: new FORMA.Spring(x0, { stiffness: 260, damping: 24 }),
          y: new FORMA.Spring(y0, { stiffness: 260, damping: 24 }),
          tilt: new FORMA.Spring(0, { stiffness: 260, damping: 18 }),
          scale: new FORMA.Spring(1, { stiffness: 300, damping: 20 }),
          movingTimer: 0,
        };
        el.addEventListener('click', () => {
          idle.markInput();
          moveCard(c);
        });
        return c;
      });

      const idle = FORMA.createIdleController(board, 2400);
      let autoTimer = 0.8;
      let nextIdx = 0;

      function reflow() {
        const cols = [[], []];
        cards.forEach(c => cols[c.it.col].push(c));
        cols[0].forEach((c, idx) => { c.it.row = idx; c.x.set(colX[0]); c.y.set(baseY + idx * rowH); });
        cols[1].forEach((c, idx) => { c.it.row = idx; c.x.set(colX[1]); c.y.set(baseY + idx * rowH); });
        cnt0.textContent = String(cols[0].length);
        cnt1.textContent = String(cols[1].length);
      }

      function moveCard(c) {
        const targetCol = c.it.col === 0 ? 1 : 0;
        const countInTarget = cards.filter(k => k.it.col === targetCol).length;
        if (countInTarget >= 3) {
          const other = cards.find(k => k.it.col === targetCol);
          if (other) other.it.col = c.it.col;
        }
        const dir = targetCol > c.it.col ? 1 : -1;
        c.it.col = targetCol;
        c.movingTimer = 0.52;
        const maxTilt = Number(FORMA.params.tiltDeg) || 4.5;
        c.tilt.impulse(dir * maxTilt * 14);
        c.scale.impulse(1.8);
        reflow();
      }

      FORMA.onUpdate(({ params }) => {
        const st = Number(params.stiffness) || 260;
        cards.forEach(c => { c.x.stiffness = st; c.y.stiffness = st; });
      });

      reflow();

      FORMA.createLoop(({ dt }) => {
        if (idle.idle) {
          autoTimer += dt;
          if (autoTimer >= 1.55) {
            autoTimer = 0;
            moveCard(cards[nextIdx % cards.length]);
            nextIdx++;
          }
        }
        for (let i = 0; i < cards.length; i++) {
          const c = cards[i];
          const x = c.x.step(dt);
          const y = c.y.step(dt);
          const tilt = c.tilt.step(dt);
          const sc = c.scale.step(dt);
          if (c.movingTimer > 0) {
            c.movingTimer -= dt;
            c.el.classList.add('is-moving');
          } else {
            c.el.classList.remove('is-moving');
          }
          c.el.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) rotate(' + tilt.toFixed(2) + 'deg) scale(' + sc.toFixed(3) + ')';
        }
      });
    `,
  },

  // 164. Magnetic Folder Fan Preview
  {
    slug: 'motion-folder-fan',
    section: 'motion',
    group: 'loading-drag',
    titleZh: '磁力文件夹扇形展开预览',
    titleEn: 'Magnetic Folder Fan Preview',
    summaryZh: 'macOS 风格精工文件夹，悬停或循环演示时 3 张高清晰文档预览卡呈扇形弹射展开。',
    summaryEn: 'Sleek macOS-inspired folder fanning out 3 crisp document cards on hover or autonomous cycle.',
    tags: ['拖拽传输', '弹簧动画'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'fanSpread', labelZh: '扇形角度', labelEn: 'Fan Spread', type: 'range', defaultValue: 18, min: 8, max: 30, step: 1, unit: '°' },
      { key: 'liftY', labelZh: '弹出高度', labelEn: 'Lift Height', type: 'range', defaultValue: 48, min: 26, max: 68, step: 2, unit: 'px' },
      { key: 'accent', labelZh: '文件夹色调', labelEn: 'Folder Color', type: 'color', defaultValue: '#007aff' },
    ],
    html: `
      <div class="ff-stage" id="ffStage">
        <div class="ff-folder" id="ffFolder">
          <div class="ff-back">
            <div class="ff-tab"></div>
          </div>
          <div class="ff-doc" data-idx="0">
            <div class="ff-doc-bar"></div>
            <div class="ff-doc-line w80"></div>
            <div class="ff-doc-line w55"></div>
            <div class="ff-doc-tag mono">SPEC</div>
          </div>
          <div class="ff-doc" data-idx="1">
            <div class="ff-doc-chart"><span></span><span></span><span></span></div>
            <div class="ff-doc-line w70"></div>
            <div class="ff-doc-tag mono">UI.FIG</div>
          </div>
          <div class="ff-doc" data-idx="2">
            <div class="ff-doc-orb"></div>
            <div class="ff-doc-line w65"></div>
            <div class="ff-doc-tag mono">GLSL</div>
          </div>
          <div class="ff-front" id="ffFront">
            <div class="ff-front-shine"></div>
            <div class="ff-front-label">Design Assets</div>
            <div class="ff-front-count mono">3 ITEMS</div>
          </div>
        </div>
      </div>
    `,
    css: `
      .ff-stage {
        width: 340px;
        height: 256px;
        display: flex;
        align-items: flex-end;
        justify-content: center;
        padding-bottom: 34px;
        cursor: pointer;
      }
      .ff-folder {
        position: relative;
        width: 176px;
        height: 124px;
        perspective: 680px;
      }
      .ff-back {
        position: absolute;
        inset: 0;
        border-radius: 16px;
        background: color-mix(in srgb, var(--accent) 78%, #000000);
        box-shadow: 0 18px 34px rgba(0,0,0,0.16);
      }
      .ff-tab {
        position: absolute;
        top: -12px;
        left: 0;
        width: 66px;
        height: 20px;
        border-radius: 10px 12px 0 0;
        background: color-mix(in srgb, var(--accent) 78%, #000000);
      }
      .ff-doc {
        position: absolute;
        left: 50%;
        top: 10px;
        width: 104px;
        height: 112px;
        margin-left: -52px;
        padding: 10px;
        border-radius: 12px;
        background: var(--card-bg);
        border: 1px solid var(--line-strong);
        box-shadow: 0 10px 24px rgba(0,0,0,0.12);
        display: flex;
        flex-direction: column;
        gap: 6px;
        transform-origin: bottom center;
        will-change: transform;
      }
      .ff-doc-bar { height: 28px; border-radius: 6px; background: color-mix(in srgb, var(--accent) 18%, var(--card-surface)); }
      .ff-doc-chart { height: 34px; display: flex; align-items: flex-end; gap: 5px; padding: 4px; border-radius: 6px; background: var(--card-surface); }
      .ff-doc-chart span { flex: 1; border-radius: 3px; background: var(--accent); opacity: 0.7; }
      .ff-doc-chart span:nth-child(1) { height: 48%; }
      .ff-doc-chart span:nth-child(2) { height: 85%; opacity: 0.95; }
      .ff-doc-chart span:nth-child(3) { height: 64%; }
      .ff-doc-orb { width: 32px; height: 32px; border-radius: 50%; background: radial-gradient(circle at 30% 30%, #fff, var(--accent)); }
      .ff-doc-line { height: 6px; border-radius: 4px; background: var(--line-strong); }
      .w80 { width: 82%; } .w70 { width: 72%; } .w65 { width: 65%; } .w55 { width: 55%; }
      .ff-doc-tag { margin-top: auto; font-size: 9px; color: var(--ink-3); letter-spacing: 0.06em; }
      .ff-front {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        height: 106px;
        border-radius: 15px;
        background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 88%, #ffffff) 0%, var(--accent) 100%);
        border-top: 1px solid rgba(255,255,255,0.45);
        box-shadow: 0 12px 26px rgba(0,122,255,0.28);
        padding: 14px 16px;
        display: flex;
        flex-direction: column;
        justify-content: flex-end;
        transform-origin: bottom center;
        will-change: transform;
      }
      .ff-front-shine {
        position: absolute;
        inset: 0;
        border-radius: 15px;
        background: linear-gradient(135deg, rgba(255,255,255,0.28) 0%, transparent 52%);
        pointer-events: none;
      }
      .ff-front-label { font-size: 13px; font-weight: 650; color: #ffffff; letter-spacing: -0.01em; }
      .ff-front-count { font-size: 9.5px; color: rgba(255,255,255,0.78); margin-top: 2px; }
    `,
    js: `
      const stageEl = document.getElementById('ffStage');
      const front = document.getElementById('ffFront');
      const docs = Array.from(document.querySelectorAll('.ff-doc'));

      const idle = FORMA.createIdleController(stageEl, 2200);
      const openSp = new FORMA.Spring(0, { stiffness: 260, damping: 21 });
      const biasSp = new FORMA.Spring(0, { stiffness: 220, damping: 22 });
      let isOpen = false;
      let cycleT = 0.7;

      stageEl.addEventListener('pointerenter', () => { isOpen = true; openSp.set(1); });
      stageEl.addEventListener('pointermove', (e) => {
        const r = stageEl.getBoundingClientRect();
        biasSp.set(((e.clientX - r.left) / r.width - 0.5) * 2);
      });
      stageEl.addEventListener('pointerleave', () => { isOpen = false; openSp.set(0); biasSp.set(0); });
      stageEl.addEventListener('click', () => {
        idle.markInput();
        isOpen = !isOpen;
        openSp.set(isOpen ? 1 : 0);
      });

      FORMA.createLoop(({ dt }) => {
        if (idle.idle) {
          cycleT = (cycleT + dt) % 3.2;
          const want = cycleT > 0.6 && cycleT < 2.2;
          openSp.set(want ? 1 : 0);
          biasSp.set(want ? Math.sin(cycleT * 2.4) * 0.45 : 0);
        }

        const t = openSp.step(dt);
        const bias = biasSp.step(dt);
        const spread = Number(FORMA.params.fanSpread) || 18;
        const lift = Number(FORMA.params.liftY) || 48;

        front.style.transform = 'rotateX(' + (-t * 22).toFixed(2) + 'deg) scaleY(' + (1 - t * 0.04).toFixed(3) + ')';

        docs.forEach((doc, i) => {
          const offset = i - 1; // -1, 0, 1
          const x = offset * 48 * t + bias * 12 * t;
          const y = -lift * t - (1 - Math.abs(offset)) * 12 * t;
          const rot = offset * spread * t + bias * 5 * t;
          const sc = 0.92 + t * 0.1;
          doc.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) rotate(' + rot.toFixed(2) + 'deg) scale(' + sc.toFixed(3) + ')';
        });
      });
    `,
  },

  // 165. Archive Fold Collapse
  {
    slug: 'motion-archive-fold',
    section: 'motion',
    group: 'loading-drag',
    titleZh: '压缩归档折叠坍缩动效',
    titleEn: 'Archive Fold Collapse',
    summaryZh: '4 条独立文件行优雅折叠坍缩为单枚精工 .zip 归档徽章，实时展示压缩率与体积差值。',
    summaryEn: 'Four file rows neatly folding and compressing into a single crisp .zip badge with size delta.',
    tags: ['拖拽传输', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'cycleSec', labelZh: '演示周期', labelEn: 'Cycle Period', type: 'range', defaultValue: 3.4, min: 2.0, max: 6.0, step: 0.2, unit: 's' },
      { key: 'stiffness', labelZh: '折叠刚度', labelEn: 'Fold Stiffness', type: 'range', defaultValue: 260, min: 150, max: 420, step: 20 },
      { key: 'accent', labelZh: '归档主色', labelEn: 'Archive Color', type: 'color', defaultValue: '#007aff' },
    ],
    html: `
      <div class="af-wrap" id="afWrap">
        <div class="af-stack" id="afStack">
          <div class="af-row" data-i="0"><span class="af-ext">PNG</span><span class="af-name">hero-optics.png</span><span class="af-size mono">8.4 MB</span></div>
          <div class="af-row" data-i="1"><span class="af-ext">JSON</span><span class="af-name">design-tokens.json</span><span class="af-size mono">1.2 MB</span></div>
          <div class="af-row" data-i="2"><span class="af-ext">TS</span><span class="af-name">spring-runtime.ts</span><span class="af-size mono">3.6 MB</span></div>
          <div class="af-row" data-i="3"><span class="af-ext">GLSL</span><span class="af-name">refraction.frag</span><span class="af-size mono">5.2 MB</span></div>
          <div class="af-zip" id="afZip">
            <div class="af-zip-badge">ZIP</div>
            <div class="af-zip-info">
              <div class="af-zip-name">Forma_Release_v2.zip</div>
              <div class="af-zip-meta mono">18.4 MB → 4.2 MB</div>
            </div>
            <div class="af-zip-delta mono">-77%</div>
          </div>
        </div>
        <button class="af-btn" id="afBtn" type="button">Compress 4 Files</button>
      </div>
    `,
    css: `
      .af-wrap {
        width: 344px;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 14px;
      }
      .af-stack {
        position: relative;
        width: 320px;
        height: 184px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .af-row {
        position: absolute;
        left: 0;
        right: 0;
        top: 0;
        height: 40px;
        padding: 0 12px;
        border-radius: 12px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 4px 12px rgba(0,0,0,0.05);
        display: flex;
        align-items: center;
        gap: 10px;
        font-size: 12.5px;
        will-change: transform, opacity;
      }
      .af-ext {
        padding: 2px 6px;
        border-radius: 5px;
        background: var(--card-surface);
        font-size: 9.5px;
        font-weight: 700;
        color: var(--accent);
      }
      .af-name { flex: 1; font-weight: 550; color: var(--ink); }
      .af-size { font-size: 11px; color: var(--ink-3); }
      .af-zip {
        position: absolute;
        left: 0;
        right: 0;
        top: 62px;
        height: 60px;
        padding: 0 14px;
        border-radius: 16px;
        background: var(--card-bg);
        border: 1.5px solid var(--accent);
        box-shadow: 0 14px 32px rgba(0,122,255,0.16);
        display: flex;
        align-items: center;
        gap: 12px;
        will-change: transform, opacity;
        cursor: pointer;
      }
      .af-zip-badge {
        width: 36px;
        height: 36px;
        border-radius: 10px;
        background: var(--accent);
        color: #ffffff;
        font-size: 11px;
        font-weight: 800;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .af-zip-info { flex: 1; }
      .af-zip-name { font-size: 13px; font-weight: 650; color: var(--ink); }
      .af-zip-meta { font-size: 10.5px; color: var(--ink-2); margin-top: 2px; }
      .af-zip-delta {
        padding: 4px 9px;
        border-radius: 999px;
        background: rgba(52,199,89,0.14);
        color: var(--apple-green);
        font-size: 11px;
        font-weight: 700;
      }
      .af-btn {
        height: 32px;
        padding: 0 16px;
        border-radius: 999px;
        border: 1px solid var(--line-strong);
        background: var(--card-bg);
        color: var(--ink);
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
      }
    `,
    js: `
      const wrap = document.getElementById('afWrap');
      const rows = Array.from(document.querySelectorAll('.af-row'));
      const zipEl = document.getElementById('afZip');
      const btn = document.getElementById('afBtn');

      const idle = FORMA.createIdleController(wrap, 2400);
      const foldSp = new FORMA.Spring(0, { stiffness: 260, damping: 24 });
      let folded = false;
      let timer = 0.8;

      function setFold(state) {
        folded = state;
        foldSp.set(folded ? 1 : 0);
        btn.textContent = folded ? 'Expand Archive' : 'Compress 4 Files';
      }

      btn.addEventListener('click', () => { idle.markInput(); setFold(!folded); });
      zipEl.addEventListener('click', () => { idle.markInput(); setFold(false); });
      rows.forEach(r => r.addEventListener('click', () => { idle.markInput(); setFold(true); }));

      FORMA.onUpdate(({ params }) => {
        foldSp.stiffness = Number(params.stiffness) || 260;
      });

      FORMA.createLoop(({ dt }) => {
        const period = Number(FORMA.params.cycleSec) || 3.4;
        if (idle.idle) {
          timer = (timer + dt) % period;
          const want = timer > period * 0.45 && timer < period * 0.88;
          if (want !== folded) setFold(want);
        }

        const t = foldSp.step(dt);
        rows.forEach((row, i) => {
          const openY = i * 47;
          const y = FORMA.lerp(openY, 72, t);
          const sc = FORMA.lerp(1, 0.84 - Math.abs(i - 1.5) * 0.04, t);
          const op = FORMA.clamp(1 - t * 1.35, 0, 1);
          row.style.transform = 'translate3d(0,' + y.toFixed(1) + 'px,0) scale(' + sc.toFixed(3) + ')';
          row.style.opacity = op.toFixed(3);
          row.style.pointerEvents = op > 0.2 ? 'auto' : 'none';
        });

        const zt = FORMA.clamp((t - 0.35) / 0.65, 0, 1);
        zipEl.style.transform = 'scale(' + (0.82 + zt * 0.18).toFixed(3) + ')';
        zipEl.style.opacity = zt.toFixed(3);
        zipEl.style.pointerEvents = zt > 0.3 ? 'auto' : 'none';
      });
    `,
  },

  // 166. Rubber-Band Pull-to-Refresh
  {
    slug: 'motion-pull-to-refresh',
    section: 'motion',
    group: 'loading-drag',
    titleZh: '橡皮筋下拉刷新视窗',
    titleEn: 'Rubber-Band Pull-to-Refresh',
    summaryZh: '迷你信息流视窗向下拖拽呈现 iOS 风格对数橡皮筋阻尼，释放后回弹并触发环形刷新动画。',
    summaryEn: 'Mini feed viewport stretching elastically on downward drag and releasing into a spring refresh ring.',
    tags: ['拖拽传输', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'resistance', labelZh: '阻尼系数', labelEn: 'Rubber Constant', type: 'range', defaultValue: 0.55, min: 0.25, max: 0.85, step: 0.05 },
      { key: 'threshold', labelZh: '触发阈值', labelEn: 'Trigger Pull', type: 'range', defaultValue: 52, min: 34, max: 76, step: 2, unit: 'px' },
      { key: 'accent', labelZh: '刷新环色', labelEn: 'Ring Accent', type: 'color', defaultValue: '#007aff' },
    ],
    html: `
      <div class="ptr-phone" id="ptrPhone">
        <div class="ptr-header">
          <span class="ptr-title">Activity Feed</span>
          <span class="ptr-badge mono" id="ptrBadge">PULL TO SYNC</span>
        </div>
        <div class="ptr-viewport" id="ptrView">
          <div class="ptr-indicator" id="ptrInd">
            <svg viewBox="0 0 28 28" width="24" height="24">
              <circle cx="14" cy="14" r="10" fill="none" stroke="var(--line-strong)" stroke-width="2.2" />
              <circle id="ptrArc" cx="14" cy="14" r="10" fill="none" stroke="var(--accent)" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="62.8" stroke-dashoffset="62.8" />
            </svg>
          </div>
          <div class="ptr-list" id="ptrList">
            <div class="ptr-item"><span class="ptr-av"></span><div><div class="ptr-it-t">Liquid Glass v2.4</div><div class="ptr-it-s">Updated shader pipeline · 2m</div></div></div>
            <div class="ptr-item"><span class="ptr-av a2"></span><div><div class="ptr-it-t">Spring Curve Tokens</div><div class="ptr-it-s">Synced 18 easing presets · 9m</div></div></div>
            <div class="ptr-item"><span class="ptr-av a3"></span><div><div class="ptr-it-t">Motion Audit Passed</div><div class="ptr-it-s">All 60fps frames verified · 14m</div></div></div>
          </div>
        </div>
      </div>
    `,
    css: `
      .ptr-phone {
        width: 300px;
        height: 258px;
        border-radius: 24px;
        background: var(--card-bg);
        border: 1px solid var(--line-strong);
        box-shadow: 0 18px 42px rgba(0,0,0,0.09);
        overflow: hidden;
        display: flex;
        flex-direction: column;
      }
      .ptr-header {
        height: 44px;
        padding: 0 16px;
        border-bottom: 1px solid var(--line);
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex: 0 0 44px;
      }
      .ptr-title { font-size: 13.5px; font-weight: 650; color: var(--ink); }
      .ptr-badge { font-size: 9.5px; color: var(--accent); letter-spacing: 0.06em; }
      .ptr-viewport {
        position: relative;
        flex: 1;
        overflow: hidden;
        background: var(--card-surface);
        cursor: grab;
        touch-action: none;
      }
      .ptr-viewport:active { cursor: grabbing; }
      .ptr-indicator {
        position: absolute;
        top: 10px;
        left: 50%;
        margin-left: -12px;
        width: 24px;
        height: 24px;
        display: flex;
        align-items: center;
        justify-content: center;
        will-change: transform, opacity;
      }
      .ptr-list {
        position: relative;
        padding: 10px;
        display: flex;
        flex-direction: column;
        gap: 8px;
        will-change: transform;
      }
      .ptr-item {
        padding: 10px 12px;
        border-radius: 13px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .ptr-av {
        width: 28px;
        height: 28px;
        border-radius: 9px;
        background: var(--accent);
        opacity: 0.85;
        flex: 0 0 28px;
      }
      .ptr-av.a2 { background: var(--apple-green); }
      .ptr-av.a3 { background: var(--apple-amber); }
      .ptr-it-t { font-size: 12px; font-weight: 600; color: var(--ink); }
      .ptr-it-s { font-size: 10.5px; color: var(--ink-3); margin-top: 2px; }
    `,
    js: `
      const view = document.getElementById('ptrView');
      const list = document.getElementById('ptrList');
      const ind = document.getElementById('ptrInd');
      const arc = document.getElementById('ptrArc');
      const badge = document.getElementById('ptrBadge');

      const idle = FORMA.createIdleController(view, 2400);
      const pullSp = new FORMA.Spring(0, { stiffness: 280, damping: 24 });

      let dragging = false;
      let startY = 0;
      let refreshing = false;
      let refreshTimer = 0;
      let spin = 0;
      let demoT = 0;
      const CIRC = 62.8;

      function startRefresh() {
        refreshing = true;
        refreshTimer = 1.05;
        pullSp.set(44);
        badge.textContent = 'SYNCING…';
      }

      view.addEventListener('pointerdown', (e) => {
        dragging = true;
        refreshing = false;
        startY = e.clientY;
        view.setPointerCapture(e.pointerId);
      });
      view.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const dy = Math.max(0, e.clientY - startY);
        const k = Number(FORMA.params.resistance) || 0.55;
        const rb = FORMA.rubberBand(dy, 120, k);
        pullSp.snap(rb);
      });
      view.addEventListener('pointerup', () => {
        if (!dragging) return;
        dragging = false;
        const thresh = Number(FORMA.params.threshold) || 52;
        if (pullSp.value >= thresh * 0.72) {
          startRefresh();
        } else {
          pullSp.set(0);
        }
      });
      view.addEventListener('click', () => {
        if (!refreshing) startRefresh();
      });

      FORMA.createLoop(({ dt }) => {
        const thresh = Number(FORMA.params.threshold) || 52;
        if (idle.idle && !dragging) {
          demoT = (demoT + dt) % 3.6;
          if (demoT < 0.9) {
            refreshing = false;
            const p = FORMA.smoothstep(0, 0.9, demoT);
            pullSp.set(p * (thresh + 10));
            badge.textContent = 'PULL TO SYNC';
          } else if (demoT < 2.0) {
            if (!refreshing) startRefresh();
          } else {
            refreshing = false;
            pullSp.set(0);
            badge.textContent = 'JUST UPDATED ✓';
          }
        } else if (refreshing) {
          refreshTimer -= dt;
          if (refreshTimer <= 0) {
            refreshing = false;
            pullSp.set(0);
            badge.textContent = 'JUST UPDATED ✓';
          }
        }

        const y = pullSp.step(dt);
        list.style.transform = 'translate3d(0,' + y.toFixed(1) + 'px,0)';

        const ratio = FORMA.clamp(y / thresh, 0, 1);
        ind.style.opacity = FORMA.clamp(ratio * 1.4, 0, 1).toFixed(3);
        ind.style.transform = 'translate3d(0,' + (y * 0.25 - 6).toFixed(1) + 'px,0) scale(' + (0.65 + ratio * 0.35).toFixed(3) + ')';

        if (refreshing) {
          spin = (spin + dt * 360) % 360;
          arc.setAttribute('stroke-dashoffset', (CIRC * 0.32).toFixed(1));
          arc.setAttribute('transform', 'rotate(' + spin.toFixed(1) + ' 14 14)');
        } else {
          arc.setAttribute('stroke-dashoffset', (CIRC * (1 - ratio * 0.85)).toFixed(1));
          arc.setAttribute('transform', 'rotate(-90 14 14)');
        }
      });
    `,
  },

  // 167. Sync State Morph Pill
  {
    slug: 'motion-sync-badge-pill',
    section: 'motion',
    group: 'loading-drag',
    titleZh: '状态流转同步徽章',
    titleEn: 'Sync State Morph Pill',
    summaryZh: '精巧状态徽章在 Offline、Syncing、Saved 三态间平滑形变宽度、图标与指示色光。',
    summaryEn: 'Compact status pill morphing smoothly across Offline, Syncing, and Saved states.',
    tags: ['加载状态', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'cycleSec', labelZh: '状态停留', labelEn: 'State Hold', type: 'range', defaultValue: 1.8, min: 0.9, max: 3.6, step: 0.1, unit: 's' },
      { key: 'stiffness', labelZh: '形变刚度', labelEn: 'Morph Spring', type: 'range', defaultValue: 300, min: 160, max: 460, step: 20 },
      { key: 'accent', labelZh: '同步主色', labelEn: 'Sync Color', type: 'color', defaultValue: '#007aff' },
    ],
    html: `
      <div class="sb-wrap" id="sbWrap">
        <button class="sb-pill" id="sbPill" type="button">
          <span class="sb-dot" id="sbDot"></span>
          <span class="sb-ring" id="sbRing"></span>
          <span class="sb-check" id="sbCheck">✓</span>
          <span class="sb-label" id="sbLabel">Syncing Cloud…</span>
        </button>
        <div class="sb-steps">
          <span class="sb-step" data-s="0">Offline</span>
          <span class="sb-step" data-s="1">Syncing</span>
          <span class="sb-step" data-s="2">Saved</span>
        </div>
      </div>
    `,
    css: `
      .sb-wrap {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 18px;
      }
      .sb-pill {
        position: relative;
        height: 44px;
        padding: 0 18px;
        border-radius: 999px;
        border: 1px solid var(--line-strong);
        background: var(--card-bg);
        color: var(--ink);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 10px;
        font-size: 14px;
        font-weight: 600;
        cursor: pointer;
        box-shadow: 0 10px 26px rgba(0,0,0,0.07);
        will-change: width, transform;
        transition: border-color 240ms ease, background-color 240ms ease;
      }
      .sb-dot, .sb-ring, .sb-check {
        position: absolute;
        left: 16px;
        width: 14px;
        height: 14px;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: opacity 200ms ease, transform 240ms ease;
      }
      .sb-dot {
        width: 9px;
        height: 9px;
        left: 18px;
        border-radius: 50%;
        background: var(--apple-amber);
      }
      .sb-ring {
        border-radius: 50%;
        border: 2px solid var(--line-strong);
        border-top-color: var(--accent);
      }
      .sb-check {
        border-radius: 50%;
        background: var(--apple-green);
        color: #ffffff;
        font-size: 9.5px;
        font-weight: 800;
      }
      .sb-label {
        margin-left: 18px;
        white-space: nowrap;
      }
      .sb-steps {
        display: flex;
        gap: 8px;
      }
      .sb-step {
        font-size: 11px;
        padding: 4px 10px;
        border-radius: 999px;
        background: var(--card-surface);
        color: var(--ink-3);
        cursor: pointer;
        transition: background-color 200ms ease, color 200ms ease;
      }
      .sb-step.is-active {
        background: var(--ink);
        color: var(--card-bg);
      }
    `,
    js: `
      const wrap = document.getElementById('sbWrap');
      const pill = document.getElementById('sbPill');
      const dot = document.getElementById('sbDot');
      const ring = document.getElementById('sbRing');
      const check = document.getElementById('sbCheck');
      const label = document.getElementById('sbLabel');
      const steps = Array.from(document.querySelectorAll('.sb-step'));

      const states = [
        { name: 'Offline Mode', width: 146 },
        { name: 'Syncing Cloud…', width: 168 },
        { name: 'All Changes Saved', width: 182 },
      ];

      const idle = FORMA.createIdleController(wrap, 2400);
      const widthSp = new FORMA.Spring(168, { stiffness: 300, damping: 24 });
      const scaleSp = new FORMA.Spring(1, { stiffness: 360, damping: 20 });

      let cur = 1;
      let timer = 0;
      let spinDeg = 0;

      function applyState(idx) {
        cur = ((idx % 3) + 3) % 3;
        label.textContent = states[cur].name;
        widthSp.set(states[cur].width);
        scaleSp.impulse(1.1);

        dot.style.opacity = cur === 0 ? '1' : '0';
        dot.style.transform = cur === 0 ? 'scale(1)' : 'scale(0.4)';
        ring.style.opacity = cur === 1 ? '1' : '0';
        check.style.opacity = cur === 2 ? '1' : '0';
        check.style.transform = cur === 2 ? 'scale(1)' : 'scale(0.4)';

        steps.forEach((s, i) => s.classList.toggle('is-active', i === cur));
      }

      pill.addEventListener('click', () => { idle.markInput(); timer = 0; applyState(cur + 1); });
      steps.forEach((s, i) => s.addEventListener('click', () => { idle.markInput(); timer = 0; applyState(i); }));

      FORMA.onUpdate(({ params }) => {
        widthSp.stiffness = Number(params.stiffness) || 300;
      });

      applyState(1);

      FORMA.createLoop(({ dt }) => {
        const hold = Number(FORMA.params.cycleSec) || 1.8;
        if (idle.idle) {
          timer += dt;
          if (timer >= hold) {
            timer = 0;
            applyState(cur + 1);
          }
        }
        spinDeg = (spinDeg + dt * 330) % 360;
        ring.style.transform = (cur === 1 ? 'scale(1) ' : 'scale(0.4) ') + 'rotate(' + spinDeg.toFixed(1) + 'deg)';
        pill.style.width = widthSp.step(dt).toFixed(1) + 'px';
        pill.style.transform = 'scale(' + scaleSp.step(dt).toFixed(4) + ')';
      });
    `,
  },

  // 168. Elastic Step Wizard Rail
  {
    slug: 'motion-step-wizard-rail',
    section: 'motion',
    group: 'loading-drag',
    titleZh: '弹性步骤引导进度轨',
    titleEn: 'Elastic Step Wizard Rail',
    summaryZh: '四阶段引导进度条，细线连接轨平滑注满并伴随节点弹性弹出确认勾选徽章。',
    summaryEn: '4-step wizard bar filling connector lines smoothly and popping verified badges.',
    tags: ['微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'stepDelay', labelZh: '推进间隔', labelEn: 'Step Interval', type: 'range', defaultValue: 1.5, min: 0.7, max: 3.0, step: 0.1, unit: 's' },
      { key: 'stiffness', labelZh: '弹出刚度', labelEn: 'Pop Stiffness', type: 'range', defaultValue: 300, min: 160, max: 460, step: 20 },
      { key: 'accent', labelZh: '进度主色', labelEn: 'Rail Accent', type: 'color', defaultValue: '#007aff' },
    ],
    html: `
      <div class="wz-card" id="wzCard">
        <div class="wz-rail-wrap">
          <div class="wz-track"></div>
          <div class="wz-fill" id="wzFill"></div>
          <div class="wz-nodes" id="wzNodes">
            <button class="wz-node" data-i="0" type="button"><span class="wz-circle">1</span><span class="wz-lbl">Account</span></button>
            <button class="wz-node" data-i="1" type="button"><span class="wz-circle">2</span><span class="wz-lbl">Team</span></button>
            <button class="wz-node" data-i="2" type="button"><span class="wz-circle">3</span><span class="wz-lbl">Billing</span></button>
            <button class="wz-node" data-i="3" type="button"><span class="wz-circle">4</span><span class="wz-lbl">Launch</span></button>
          </div>
        </div>
        <div class="wz-foot">
          <span class="wz-step-info" id="wzInfo">Step 2 of 4 · Configure Workspace</span>
          <button class="wz-next" id="wzNext" type="button">Next →</button>
        </div>
      </div>
    `,
    css: `
      .wz-card {
        width: 384px;
        padding: 24px 22px 18px;
        border-radius: 22px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 16px 38px rgba(0,0,0,0.07);
      }
      .wz-rail-wrap {
        position: relative;
        margin-bottom: 24px;
      }
      .wz-track, .wz-fill {
        position: absolute;
        top: 15px;
        left: 24px;
        right: 24px;
        height: 2.5px;
        border-radius: 99px;
        background: var(--line-strong);
      }
      .wz-fill {
        right: auto;
        width: 0;
        background: var(--accent);
        transform-origin: left center;
      }
      .wz-nodes {
        position: relative;
        display: flex;
        justify-content: space-between;
      }
      .wz-node {
        background: none;
        border: none;
        padding: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 8px;
        cursor: pointer;
        width: 56px;
      }
      .wz-circle {
        width: 32px;
        height: 32px;
        border-radius: 50%;
        background: var(--card-bg);
        border: 2px solid var(--line-strong);
        color: var(--ink-2);
        font-size: 12px;
        font-weight: 700;
        display: flex;
        align-items: center;
        justify-content: center;
        will-change: transform;
        transition: background-color 220ms ease, border-color 220ms ease, color 220ms ease;
      }
      .wz-node.is-current .wz-circle {
        border-color: var(--accent);
        color: var(--accent);
        box-shadow: 0 0 0 5px color-mix(in srgb, var(--accent) 16%, transparent);
      }
      .wz-node.is-done .wz-circle {
        background: var(--accent);
        border-color: var(--accent);
        color: #ffffff;
      }
      .wz-lbl { font-size: 11px; font-weight: 550; color: var(--ink-2); }
      .wz-node.is-current .wz-lbl { color: var(--ink); font-weight: 650; }
      .wz-foot {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding-top: 14px;
        border-top: 1px solid var(--line);
      }
      .wz-step-info { font-size: 12px; color: var(--ink-2); }
      .wz-next {
        height: 30px;
        padding: 0 14px;
        border-radius: 999px;
        border: none;
        background: var(--ink);
        color: var(--card-bg);
        font-size: 11.5px;
        font-weight: 600;
        cursor: pointer;
      }
    `,
    js: `
      const card = document.getElementById('wzCard');
      const fill = document.getElementById('wzFill');
      const nodes = Array.from(document.querySelectorAll('.wz-node'));
      const circles = nodes.map(n => n.querySelector('.wz-circle'));
      const info = document.getElementById('wzInfo');
      const nextBtn = document.getElementById('wzNext');

      const captions = [
        'Step 1 of 4 · Verify Identity',
        'Step 2 of 4 · Invite Collaborators',
        'Step 3 of 4 · Select Pro Plan',
        'Step 4 of 4 · Ready to Deploy ✓',
      ];

      const idle = FORMA.createIdleController(card, 2600);
      const fillSp = new FORMA.Spring(0, { stiffness: 260, damping: 24 });
      const nodeSps = nodes.map(() => new FORMA.Spring(1, { stiffness: 320, damping: 16 }));

      let step = 0;
      let timer = 0.6;

      function setStep(idx) {
        step = ((idx % 4) + 4) % 4;
        fillSp.set(step / 3);
        nodeSps[step].impulse(2.4);
        nodes.forEach((n, i) => {
          n.classList.toggle('is-done', i < step);
          n.classList.toggle('is-current', i === step);
          circles[i].textContent = i < step ? '✓' : String(i + 1);
        });
        info.textContent = captions[step];
      }

      nodes.forEach((n, i) => n.addEventListener('click', () => { idle.markInput(); timer = 0; setStep(i); }));
      nextBtn.addEventListener('click', () => { idle.markInput(); timer = 0; setStep(step + 1); });

      FORMA.onUpdate(({ params }) => {
        const st = Number(params.stiffness) || 300;
        nodeSps.forEach(sp => sp.stiffness = st);
      });

      setStep(1);

      FORMA.createLoop(({ dt }) => {
        const interval = Number(FORMA.params.stepDelay) || 1.5;
        if (idle.idle) {
          timer += dt;
          if (timer >= interval) {
            timer = 0;
            setStep(step + 1);
          }
        }
        const f = FORMA.clamp(fillSp.step(dt), 0, 1);
        fill.style.width = 'calc((100% - 48px) * ' + f.toFixed(4) + ')';
        nodeSps.forEach((sp, i) => {
          circles[i].style.transform = 'scale(' + sp.step(dt).toFixed(3) + ')';
        });
      });
    `,
  },

  // 169. Precision Download Queue Bar
  {
    slug: 'motion-download-queue-bar',
    section: 'motion',
    group: 'loading-drag',
    titleZh: '精工文件下载进度条',
    titleEn: 'Precision Download Queue Bar',
    summaryZh: '精工传输队列卡片，呈现实时 MB/s 速率、剩余耗时与抵达 100% 后的绿色完成态变形。',
    summaryEn: 'File transfer progress card with live MB/s speed, ETA, and green completion morph.',
    tags: ['加载状态', '拖拽传输'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'bandwidth', labelZh: '传输带宽', labelEn: 'Bandwidth', type: 'range', defaultValue: 68, min: 20, max: 140, step: 4, unit: 'MB/s' },
      { key: 'glowEdge', labelZh: '前沿辉光', labelEn: 'Edge Glow', type: 'range', defaultValue: 1, min: 0.2, max: 1.6, step: 0.1 },
      { key: 'accent', labelZh: '进度色', labelEn: 'Bar Accent', type: 'color', defaultValue: '#007aff' },
    ],
    html: `
      <div class="dl-card" id="dlCard">
        <div class="dl-top">
          <div class="dl-ico" id="dlIco">↓</div>
          <div class="dl-info">
            <div class="dl-name">Forma_Studio_2.6.dmg</div>
            <div class="dl-sub mono" id="dlSub">124.2 MB / 248.0 MB · 4s left</div>
          </div>
          <button class="dl-act" id="dlAct" type="button">Pause</button>
        </div>
        <div class="dl-track" id="dlTrack">
          <div class="dl-bar" id="dlBar"><span class="dl-tip" id="dlTip"></span></div>
        </div>
        <div class="dl-foot mono">
          <span id="dlSpeed">68.4 MB/s</span>
          <span id="dlPct">50%</span>
        </div>
      </div>
    `,
    css: `
      .dl-card {
        width: 372px;
        padding: 18px 20px 16px;
        border-radius: 20px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 16px 38px rgba(0,0,0,0.07);
      }
      .dl-top {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-bottom: 16px;
      }
      .dl-ico {
        width: 38px;
        height: 38px;
        border-radius: 12px;
        background: color-mix(in srgb, var(--accent) 14%, transparent);
        color: var(--accent);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 17px;
        font-weight: 700;
        transition: background-color 240ms ease, color 240ms ease;
      }
      .dl-card.is-complete .dl-ico {
        background: var(--apple-green);
        color: #ffffff;
      }
      .dl-info { flex: 1; min-width: 0; }
      .dl-name { font-size: 13.5px; font-weight: 650; color: var(--ink); }
      .dl-sub { font-size: 10.5px; color: var(--ink-2); margin-top: 2px; }
      .dl-act {
        height: 28px;
        padding: 0 12px;
        border-radius: 999px;
        border: 1px solid var(--line-strong);
        background: var(--card-surface);
        color: var(--ink);
        font-size: 11.5px;
        font-weight: 600;
        cursor: pointer;
      }
      .dl-track {
        position: relative;
        height: 7px;
        border-radius: 99px;
        background: var(--card-surface);
        overflow: hidden;
        cursor: ew-resize;
        margin-bottom: 10px;
      }
      .dl-bar {
        position: relative;
        height: 100%;
        width: 0%;
        border-radius: 99px;
        background: var(--accent);
        transition: background-color 260ms ease;
      }
      .dl-card.is-complete .dl-bar { background: var(--apple-green); }
      .dl-tip {
        position: absolute;
        right: 0;
        top: 0;
        bottom: 0;
        width: 24px;
        background: linear-gradient(90deg, transparent, rgba(255,255,255,0.85));
      }
      .dl-foot {
        display: flex;
        justify-content: space-between;
        font-size: 11px;
        color: var(--ink-2);
      }
    `,
    js: `
      const card = document.getElementById('dlCard');
      const ico = document.getElementById('dlIco');
      const sub = document.getElementById('dlSub');
      const act = document.getElementById('dlAct');
      const track = document.getElementById('dlTrack');
      const bar = document.getElementById('dlBar');
      const tip = document.getElementById('dlTip');
      const speedEl = document.getElementById('dlSpeed');
      const pctEl = document.getElementById('dlPct');

      const TOTAL_MB = 248.0;
      let progress = 0.24;
      let paused = false;
      let holdDone = 0;

      act.addEventListener('click', () => {
        if (progress >= 1) {
          progress = 0;
          holdDone = 0;
          paused = false;
        } else {
          paused = !paused;
        }
      });

      function scrub(e) {
        const r = track.getBoundingClientRect();
        progress = FORMA.clamp((e.clientX - r.left) / r.width, 0, 1);
        holdDone = 0;
      }
      let scrubbing = false;
      track.addEventListener('pointerdown', (e) => { scrubbing = true; scrub(e); });
      window.addEventListener('pointermove', (e) => { if (scrubbing) scrub(e); });
      window.addEventListener('pointerup', () => { scrubbing = false; });

      FORMA.createLoop(({ dt, elapsed }) => {
        const bw = Number(FORMA.params.bandwidth) || 68;
        const glow = Number(FORMA.params.glowEdge) || 1;
        tip.style.opacity = (glow * 0.75).toFixed(2);

        if (!paused && !scrubbing) {
          if (progress < 1) {
            const jitter = 1 + Math.sin(elapsed * 5.2) * 0.12;
            progress = Math.min(1, progress + (dt * bw * jitter) / TOTAL_MB);
          } else {
            holdDone += dt;
            if (holdDone > 1.8) {
              progress = 0;
              holdDone = 0;
            }
          }
        }

        const done = progress >= 0.999;
        card.classList.toggle('is-complete', done);
        ico.textContent = done ? '✓' : '↓';
        act.textContent = done ? 'Replay' : (paused ? 'Resume' : 'Pause');

        const curMb = progress * TOTAL_MB;
        const liveBw = (done || paused) ? 0 : bw * (1 + Math.sin(elapsed * 5.2) * 0.08);
        const eta = liveBw > 0 ? Math.max(1, Math.ceil((TOTAL_MB - curMb) / liveBw)) : 0;

        bar.style.width = (progress * 100).toFixed(2) + '%';
        pctEl.textContent = Math.round(progress * 100) + '%';
        speedEl.textContent = done ? 'Verified SHA-256' : (paused ? 'Paused' : liveBw.toFixed(1) + ' MB/s');
        sub.textContent = done
          ? '248.0 MB · Ready to Install'
          : curMb.toFixed(1) + ' MB / 248.0 MB · ' + (paused ? 'Paused' : eta + 's left');
      });
    `,
  },

  // 170. App Update Restart Pill
  {
    slug: 'motion-app-update-banner',
    section: 'motion',
    group: 'loading-drag',
    titleZh: '版本更新重启提示胶囊',
    titleEn: 'App Update Restart Pill',
    summaryZh: '悬浮黑曜石玻璃更新提示条，带呼吸蓝光信号点及一键重启变形安装反馈。',
    summaryEn: 'Floating glass update banner with blue signal dot and one-click Restart morph.',
    tags: ['微交互', '暗黑质感'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'pulseSpeed', labelZh: '呼吸频率', labelEn: 'Signal Pulse', type: 'range', defaultValue: 1.2, min: 0.4, max: 2.5, step: 0.1, unit: 'x' },
      { key: 'borderGlow', labelZh: '顶光强度', labelEn: 'Edge Highlight', type: 'range', defaultValue: 0.75, min: 0.2, max: 1.0, step: 0.05 },
      { key: 'accent', labelZh: '信号主色', labelEn: 'Signal Color', type: 'color', defaultValue: '#0a84ff' },
    ],
    html: `
      <div class="up-pill" id="upPill">
        <div class="up-sheen" id="upSheen"></div>
        <div class="up-signal">
          <span class="up-dot"></span>
          <span class="up-halo" id="upHalo"></span>
        </div>
        <div class="up-copy">
          <div class="up-title" id="upTitle">Forma Studio 2.6 Ready</div>
          <div class="up-sub" id="upSub">WebGL2 optical refraction &amp; 60fps fixes</div>
        </div>
        <button class="up-btn" id="upBtn" type="button">
          <span class="up-spin" id="upSpin"></span>
          <span id="upBtnLbl">Restart</span>
        </button>
      </div>
    `,
    css: `
      .up-pill {
        position: relative;
        width: 396px;
        padding: 12px 14px 12px 16px;
        border-radius: 999px;
        background: var(--glass-bg);
        border: 1px solid var(--line-strong);
        box-shadow: 0 22px 48px rgba(0,0,0,0.34), inset 0 1px 0 rgba(255,255,255,0.14);
        backdrop-filter: blur(20px);
        display: flex;
        align-items: center;
        gap: 13px;
        overflow: hidden;
        will-change: transform;
      }
      .up-sheen {
        position: absolute;
        inset: 0;
        pointer-events: none;
        background: radial-gradient(220px circle at 50% 0%, rgba(255,255,255,0.14), transparent 70%);
      }
      .up-signal {
        position: relative;
        width: 14px;
        height: 14px;
        flex: 0 0 14px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .up-dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: var(--accent);
        box-shadow: 0 0 10px var(--accent);
      }
      .up-halo {
        position: absolute;
        inset: -2px;
        border-radius: 50%;
        border: 1.5px solid var(--accent);
        will-change: transform, opacity;
      }
      .up-copy { flex: 1; min-width: 0; }
      .up-title { font-size: 13px; font-weight: 650; color: var(--ink); letter-spacing: -0.01em; }
      .up-sub { font-size: 11px; color: var(--ink-2); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .up-btn {
        position: relative;
        height: 34px;
        padding: 0 16px;
        border-radius: 999px;
        border: none;
        background: var(--accent);
        color: #ffffff;
        font-size: 12.5px;
        font-weight: 650;
        display: inline-flex;
        align-items: center;
        gap: 7px;
        cursor: pointer;
        flex-shrink: 0;
        transition: background-color 240ms ease;
      }
      .up-btn.is-done { background: var(--apple-green); }
      .up-spin {
        width: 12px;
        height: 12px;
        border-radius: 50%;
        border: 2px solid rgba(255,255,255,0.35);
        border-top-color: #ffffff;
        display: none;
      }
      .up-btn.is-busy .up-spin { display: inline-block; }
    `,
    js: `
      const pill = document.getElementById('upPill');
      const sheen = document.getElementById('upSheen');
      const halo = document.getElementById('upHalo');
      const titleEl = document.getElementById('upTitle');
      const subEl = document.getElementById('upSub');
      const btn = document.getElementById('upBtn');
      const spin = document.getElementById('upSpin');
      const btnLbl = document.getElementById('upBtnLbl');

      const idle = FORMA.createIdleController(pill, 2800);
      const scaleSp = new FORMA.Spring(1, { stiffness: 320, damping: 22 });
      let phase = 'ready'; // ready | busy | done
      let phaseT = 0;
      let spinDeg = 0;

      function setPhase(next) {
        phase = next;
        phaseT = 0;
        btn.classList.toggle('is-busy', phase === 'busy');
        btn.classList.toggle('is-done', phase === 'done');
        scaleSp.impulse(1.0);
        if (phase === 'ready') {
          titleEl.textContent = 'Forma Studio 2.6 Ready';
          subEl.textContent = 'WebGL2 optical refraction & 60fps fixes';
          btnLbl.textContent = 'Restart';
        } else if (phase === 'busy') {
          titleEl.textContent = 'Applying Update…';
          subEl.textContent = 'Verifying delta bundle (12.4 MB)';
          btnLbl.textContent = 'Installing';
        } else {
          titleEl.textContent = 'Forma Studio 2.6 Active';
          subEl.textContent = 'All components are up to date';
          btnLbl.textContent = 'Updated ✓';
        }
      }

      pill.addEventListener('pointermove', (e) => {
        const r = pill.getBoundingClientRect();
        const px = ((e.clientX - r.left) / r.width) * 100;
        const glow = Number(FORMA.params.borderGlow) || 0.75;
        sheen.style.background = 'radial-gradient(220px circle at ' + px.toFixed(1) + '% 0%, rgba(255,255,255,' + (glow * 0.22).toFixed(2) + '), transparent 70%)';
      });
      btn.addEventListener('click', () => {
        idle.markInput();
        if (phase === 'ready') setPhase('busy');
        else if (phase === 'done') setPhase('ready');
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const pSpd = Number(FORMA.params.pulseSpeed) || 1.2;
        const p = (elapsed * 0.9 * pSpd) % 1;
        halo.style.transform = 'scale(' + (1 + p * 1.55).toFixed(3) + ')';
        halo.style.opacity = ((1 - p) * 0.75).toFixed(3);

        if (phase === 'busy') {
          spinDeg = (spinDeg + dt * 360) % 360;
          spin.style.transform = 'rotate(' + spinDeg.toFixed(1) + 'deg)';
          phaseT += dt;
          if (phaseT > 1.35) setPhase('done');
        } else if (idle.idle) {
          phaseT += dt;
          if (phase === 'ready' && phaseT > 1.9) setPhase('busy');
          else if (phase === 'done' && phaseT > 1.6) setPhase('ready');
        }

        pill.style.transform = 'scale(' + scaleSp.step(dt).toFixed(4) + ')';
      });
    `,
  },

  // 171. Path-Trace Tile Render Box
  {
    slug: 'motion-render-tile-progress',
    section: 'motion',
    group: 'loading-drag',
    titleZh: '分块路径追踪渲染进度盒',
    titleEn: 'Path-Trace Tile Render Box',
    summaryZh: '4×3 路径追踪渲染分块网格，逐块从噪点线框渐进收敛至细腻光学着色画面。',
    summaryEn: '4x3 grid of render buckets resolving progressively from wireframe noise to crisp shaded tiles.',
    tags: ['加载状态', '设计工具'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'renderSpeed', labelZh: '采样速度', labelEn: 'Sample Speed', type: 'range', defaultValue: 1.2, min: 0.4, max: 2.5, step: 0.1, unit: 'x' },
      { key: 'maxSamples', labelZh: '目标采样', labelEn: 'Target SPP', type: 'range', defaultValue: 128, min: 32, max: 256, step: 32, unit: 'spp' },
      { key: 'accent', labelZh: '选框色', labelEn: 'Bucket Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="rt-box" id="rtBox">
        <div class="rt-head mono">
          <span>PATH TRACER · 4×3</span>
          <span id="rtSpp">42 / 128 spp</span>
        </div>
        <div class="rt-grid" id="rtGrid"></div>
      </div>
    `,
    css: `
      .rt-box {
        width: 336px;
        padding: 14px;
        border-radius: 20px;
        background: var(--card-bg);
        border: 1px solid var(--line-strong);
        box-shadow: 0 22px 50px rgba(0,0,0,0.34);
      }
      .rt-head {
        display: flex;
        justify-content: space-between;
        font-size: 10.5px;
        color: var(--ink-2);
        letter-spacing: 0.06em;
        margin-bottom: 10px;
      }
      .rt-grid {
        position: relative;
        width: 308px;
        height: 192px;
        border-radius: 12px;
        overflow: hidden;
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        grid-template-rows: repeat(3, 1fr);
        background: #0b0d12;
        cursor: pointer;
      }
      .rt-tile {
        position: relative;
        border: 0.5px solid rgba(255,255,255,0.06);
        overflow: hidden;
      }
      .rt-tile-noise {
        position: absolute;
        inset: 0;
        background: repeating-linear-gradient(45deg, rgba(255,255,255,0.05) 0 2px, transparent 2px 6px);
      }
      .rt-tile-shade {
        position: absolute;
        inset: 0;
        opacity: 0;
        will-change: opacity;
      }
      .rt-tile.is-active {
        box-shadow: inset 0 0 0 1.5px var(--accent);
        z-index: 3;
      }
      .rt-tile.is-active::after {
        content: "";
        position: absolute;
        top: 3px;
        right: 3px;
        width: 5px;
        height: 5px;
        border-radius: 50%;
        background: var(--accent);
        box-shadow: 0 0 8px var(--accent);
      }
    `,
    js: `
      const grid = document.getElementById('rtGrid');
      const sppEl = document.getElementById('rtSpp');

      const tiles = [];
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 4; c++) {
          const el = document.createElement('div');
          el.className = 'rt-tile';
          const shade = document.createElement('div');
          shade.className = 'rt-tile-shade';
          // Create cohesive radial studio lighting across the 4x3 mosaic
          const cx = ((2.4 - c) * 77 + 38);
          const cy = ((1.2 - r) * 64 + 32);
          shade.style.background = 'radial-gradient(210px circle at ' + cx + 'px ' + cy + 'px, #7dd3fc 0%, #0284c7 34%, #1e1b4b 74%, #09090b 100%)';
          const noise = document.createElement('div');
          noise.className = 'rt-tile-noise';
          el.appendChild(noise);
          el.appendChild(shade);
          grid.appendChild(el);
          const tObj = { el, shade, noise, prog: 0, idx: r * 4 + c };
          el.addEventListener('click', () => {
            tObj.prog = 0;
            cursor = tObj.idx;
          });
          tiles.push(tObj);
        }
      }

      // Spiral-ish render order
      const order = [5, 6, 9, 10, 4, 1, 2, 7, 11, 8, 0, 3];
      let cursor = 0;
      let holdT = 0;

      FORMA.createLoop(({ dt }) => {
        const spd = Number(FORMA.params.renderSpeed) || 1.2;
        const maxSpp = Math.round(Number(FORMA.params.maxSamples) || 128);

        const activeIdx = order[cursor % order.length];
        const activeTile = tiles[activeIdx];

        if (cursor < order.length) {
          activeTile.prog = Math.min(1, activeTile.prog + dt * 2.1 * spd);
          if (activeTile.prog >= 1) {
            cursor++;
          }
        } else {
          holdT += dt;
          if (holdT > 1.4) {
            holdT = 0;
            cursor = 0;
            tiles.forEach(t => { t.prog = 0; });
          }
        }

        let total = 0;
        for (let i = 0; i < tiles.length; i++) {
          const t = tiles[i];
          total += t.prog;
          t.shade.style.opacity = t.prog.toFixed(3);
          t.noise.style.opacity = (1 - t.prog * 0.92).toFixed(3);
          t.el.classList.toggle('is-active', cursor < order.length && i === activeIdx);
        }

        const curSpp = Math.round((total / tiles.length) * maxSpp);
        sppEl.textContent = curSpp + ' / ' + maxSpp + ' spp';
      });
    `,
  },

  // 172. Elastic Directory Tree
  {
    slug: 'motion-tree-folder-list',
    section: 'motion',
    group: 'loading-drag',
    titleZh: '层级目录弹性折叠树',
    titleEn: 'Elastic Directory Tree',
    summaryZh: '极简代码与文件目录树，带 1px 层级导引线、旋转箭头与弹簧高度折叠展开动效。',
    summaryEn: 'Nested file tree expanding and collapsing folders smoothly with crisp hairline guides.',
    tags: ['微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'indentPx', labelZh: '缩进间距', labelEn: 'Indent Size', type: 'range', defaultValue: 18, min: 10, max: 28, step: 2, unit: 'px' },
      { key: 'stiffness', labelZh: '折叠刚度', labelEn: 'Spring Stiffness', type: 'range', defaultValue: 280, min: 160, max: 440, step: 20 },
      { key: 'accent', labelZh: '激活高亮', labelEn: 'Active Accent', type: 'color', defaultValue: '#007aff' },
    ],
    html: `
      <div class="tr-card" id="trCard">
        <div class="tr-head mono">EXPLORER · FORMA</div>
        <div class="tr-group" data-g="0">
          <button class="tr-folder" type="button"><span class="tr-chev">▸</span><span class="tr-fdot"></span><span>src / engine</span></button>
          <div class="tr-children">
            <div class="tr-child"><span class="tr-file-dot"></span>springRuntime.ts</div>
            <div class="tr-child"><span class="tr-file-dot"></span>sandboxBuilder.ts</div>
          </div>
        </div>
        <div class="tr-group" data-g="1">
          <button class="tr-folder" type="button"><span class="tr-chev">▸</span><span class="tr-fdot"></span><span>src / catalog</span></button>
          <div class="tr-children">
            <div class="tr-child"><span class="tr-file-dot"></span>group07-loading.ts</div>
            <div class="tr-child"><span class="tr-file-dot"></span>group08-type.ts</div>
          </div>
        </div>
      </div>
    `,
    css: `
      .tr-card {
        width: 304px;
        padding: 16px 16px 14px;
        border-radius: 20px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 16px 38px rgba(0,0,0,0.07);
      }
      .tr-head {
        font-size: 10px;
        letter-spacing: 0.1em;
        color: var(--ink-3);
        margin-bottom: 10px;
      }
      .tr-folder {
        width: 100%;
        height: 32px;
        padding: 0 8px;
        border: none;
        border-radius: 9px;
        background: transparent;
        color: var(--ink);
        font-size: 12.5px;
        font-weight: 600;
        display: flex;
        align-items: center;
        gap: 7px;
        cursor: pointer;
        text-align: left;
      }
      .tr-folder:hover { background: var(--card-surface); }
      .tr-chev {
        display: inline-block;
        font-size: 11px;
        color: var(--ink-3);
        will-change: transform;
      }
      .tr-fdot {
        width: 10px;
        height: 8px;
        border-radius: 2px;
        background: var(--accent);
        opacity: 0.85;
      }
      .tr-children {
        overflow: hidden;
        border-left: 1px solid var(--line-strong);
        margin-left: 14px;
        padding-left: 12px;
        will-change: height, opacity;
      }
      .tr-child {
        height: 28px;
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 12px;
        color: var(--ink-2);
        border-radius: 7px;
        padding: 0 8px;
      }
      .tr-child:hover { background: var(--card-surface); color: var(--ink); }
      .tr-file-dot {
        width: 5px;
        height: 5px;
        border-radius: 50%;
        background: var(--ink-3);
      }
    `,
    js: `
      const card = document.getElementById('trCard');
      const groups = Array.from(document.querySelectorAll('.tr-group')).map((g, idx) => {
        const btn = g.querySelector('.tr-folder');
        const chev = g.querySelector('.tr-chev');
        const children = g.querySelector('.tr-children');
        const open = idx === 0;
        return {
          btn,
          chev,
          children,
          open,
          sp: new FORMA.Spring(open ? 1 : 0, { stiffness: 280, damping: 24 }),
          maxH: 58,
        };
      });

      const idle = FORMA.createIdleController(card, 2400);
      let timer = 0.8;
      let flipIdx = 1;

      groups.forEach((g) => {
        g.btn.addEventListener('click', () => {
          idle.markInput();
          g.open = !g.open;
          g.sp.set(g.open ? 1 : 0);
        });
      });

      FORMA.onUpdate(({ params }) => {
        const st = Number(params.stiffness) || 280;
        const ind = Number(params.indentPx) || 18;
        groups.forEach(g => {
          g.sp.stiffness = st;
          g.children.style.paddingLeft = ind + 'px';
        });
      });

      FORMA.createLoop(({ dt }) => {
        if (idle.idle) {
          timer += dt;
          if (timer >= 1.75) {
            timer = 0;
            const g = groups[flipIdx % groups.length];
            g.open = !g.open;
            g.sp.set(g.open ? 1 : 0);
            flipIdx++;
          }
        }
        groups.forEach((g) => {
          const t = FORMA.clamp(g.sp.step(dt), 0, 1);
          g.children.style.height = (t * g.maxH).toFixed(1) + 'px';
          g.children.style.opacity = t.toFixed(3);
          g.chev.style.transform = 'rotate(' + (t * 90).toFixed(1) + 'deg)';
        });
      });
    `,
  },

  // 173. Dual-Pane Split Resizer
  {
    slug: 'motion-split-pane-resizer',
    section: 'motion',
    group: 'loading-drag',
    titleZh: '双栏视口拖拽分屏器',
    titleEn: 'Dual-Pane Split Resizer',
    summaryZh: '交互式双栏工作室预览分屏器，配备发光触感拖拽手柄、50% 磁吸刻度与实时比例徽章。',
    summaryEn: 'Interactive two-column preview with glowing tactile handle and live split ratio badge.',
    tags: ['设计工具', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'snapStrength', labelZh: '中心磁吸', labelEn: 'Center Snap', type: 'range', defaultValue: 0.75, min: 0, max: 1.0, step: 0.05 },
      { key: 'handleGlow', labelZh: '手柄辉光', labelEn: 'Handle Glow', type: 'range', defaultValue: 0.85, min: 0.2, max: 1.2, step: 0.05 },
      { key: 'accent', labelZh: '分屏亮色', labelEn: 'Divider Accent', type: 'color', defaultValue: '#007aff' },
    ],
    html: `
      <div class="sp-shell" id="spShell">
        <div class="sp-pane sp-left" id="spLeft">
          <div class="sp-pane-tag mono">CANVAS</div>
          <div class="sp-demo-card">
            <div class="sp-demo-dot"></div>
            <div class="sp-demo-line"></div>
          </div>
        </div>
        <div class="sp-divider" id="spDivider">
          <div class="sp-pill"></div>
        </div>
        <div class="sp-pane sp-right" id="spRight">
          <div class="sp-pane-tag mono">INSPECTOR</div>
          <div class="sp-prop-row"><span>Radius</span><span class="mono">22px</span></div>
          <div class="sp-prop-row"><span>Blur</span><span class="mono">18px</span></div>
          <div class="sp-prop-row"><span>Spring</span><span class="mono">280</span></div>
        </div>
        <div class="sp-ratio mono" id="spRatio">45% / 55%</div>
      </div>
    `,
    css: `
      .sp-shell {
        position: relative;
        width: 396px;
        height: 224px;
        border-radius: 20px;
        background: var(--card-bg);
        border: 1px solid var(--line-strong);
        box-shadow: 0 18px 40px rgba(0,0,0,0.08);
        display: flex;
        overflow: hidden;
        touch-action: none;
      }
      .sp-pane {
        height: 100%;
        padding: 16px;
        overflow: hidden;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .sp-left { background: var(--card-surface); }
      .sp-right { flex: 1; background: var(--card-bg); }
      .sp-pane-tag { font-size: 9.5px; letter-spacing: 0.1em; color: var(--ink-3); }
      .sp-demo-card {
        flex: 1;
        border-radius: 14px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 10px;
      }
      .sp-demo-dot {
        width: 34px;
        height: 34px;
        border-radius: 50%;
        background: radial-gradient(circle at 30% 30%, #ffffff, var(--accent));
      }
      .sp-demo-line { width: 56%; height: 7px; border-radius: 99px; background: var(--line-strong); }
      .sp-prop-row {
        display: flex;
        justify-content: space-between;
        font-size: 11.5px;
        color: var(--ink-2);
        padding: 6px 8px;
        border-radius: 8px;
        background: var(--card-surface);
        white-space: nowrap;
      }
      .sp-divider {
        position: relative;
        width: 14px;
        margin: 0 -7px;
        z-index: 4;
        cursor: col-resize;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .sp-divider::before {
        content: "";
        position: absolute;
        top: 0;
        bottom: 0;
        width: 1.5px;
        background: var(--line-strong);
        transition: background-color 180ms ease, box-shadow 180ms ease;
      }
      .sp-divider:hover::before, .sp-shell.is-drag .sp-divider::before {
        background: var(--accent);
        box-shadow: 0 0 12px var(--accent);
      }
      .sp-pill {
        position: relative;
        width: 6px;
        height: 34px;
        border-radius: 99px;
        background: var(--card-bg);
        border: 1.5px solid var(--accent);
        box-shadow: 0 2px 10px rgba(0,122,255,0.28);
      }
      .sp-ratio {
        position: absolute;
        bottom: 10px;
        left: 50%;
        transform: translateX(-50%);
        padding: 4px 10px;
        border-radius: 999px;
        background: var(--ink);
        color: var(--card-bg);
        font-size: 10.5px;
        font-weight: 600;
        pointer-events: none;
        z-index: 5;
      }
    `,
    js: `
      const shell = document.getElementById('spShell');
      const leftPane = document.getElementById('spLeft');
      const divider = document.getElementById('spDivider');
      const ratioEl = document.getElementById('spRatio');

      const idle = FORMA.createIdleController(shell, 2200);
      const splitSp = new FORMA.Spring(0.45, { stiffness: 260, damping: 25 });
      let dragging = false;

      function updateFromPointer(clientX) {
        const r = shell.getBoundingClientRect();
        let raw = FORMA.clamp((clientX - r.left) / r.width, 0.24, 0.76);
        const snap = Number(FORMA.params.snapStrength) || 0.75;
        raw = FORMA.magneticSnap(raw, [0.5], 0.045, snap);
        splitSp.set(raw);
      }

      divider.addEventListener('pointerdown', (e) => {
        dragging = true;
        shell.classList.add('is-drag');
        divider.setPointerCapture(e.pointerId);
        updateFromPointer(e.clientX);
      });
      shell.addEventListener('pointerdown', (e) => {
        dragging = true;
        shell.classList.add('is-drag');
        updateFromPointer(e.clientX);
      });
      window.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        updateFromPointer(e.clientX);
      });
      window.addEventListener('pointerup', () => {
        dragging = false;
        shell.classList.remove('is-drag');
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle && !dragging) {
          const target = 0.5 + Math.sin(elapsed * 1.15) * 0.18;
          splitSp.set(target);
        }
        const v = FORMA.clamp(splitSp.step(dt), 0.24, 0.76);
        leftPane.style.width = (v * 100).toFixed(2) + '%';
        const lPct = Math.round(v * 100);
        ratioEl.textContent = lPct + '% / ' + (100 - lPct) + '%';
      });
    `,
  },
];
