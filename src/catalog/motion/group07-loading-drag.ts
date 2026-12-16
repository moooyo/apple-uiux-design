import type { ComponentItem } from '../../engine/types';

export const MOTION_GROUP_07: ComponentItem[] = [
  // 150. Infinity Lemniscate Orbit
  {
    slug: 'motion-infinity-orbit',
    section: 'motion',
    group: 'loading-drag',
    titleZh: '无限符号光轨环',
    titleEn: 'Infinity Lemniscate Orbit',
    summaryZh: '纯白舞台上沿伯努利双纽线雕塑轨道对向巡航的双生蓝宝石光彗星，支持悬停引力偏移与点击反向交汇。',
    summaryEn: 'Twin sapphire light comets gliding in counter-phase along a sculpted frosted lemniscate track on a pure light stage.',
    tags: ['加载状态', '光学材质'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'orbitSpeed', labelZh: '巡航速度', labelEn: 'Orbit Speed', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.4, step: 0.05, unit: 'x' },
      { key: 'trailLen', labelZh: '拖尾长度', labelEn: 'Trail Length', type: 'range', defaultValue: 48, min: 20, max: 84, step: 2 },
      { key: 'accent', labelZh: '彗星光色', labelEn: 'Comet Accent', type: 'color', defaultValue: '#0ea5e9' },
    ],
    html: `
      <div class="inf-wrap" id="infWrap">
        <canvas id="infCanvas"></canvas>
      </div>
    `,
    css: `
      .inf-wrap {
        position: relative;
        width: min(440px, 92vw);
        height: min(240px, 78vh);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
      }
      #infCanvas {
        width: 100%;
        height: 100%;
        display: block;
      }
    `,
    js: `
      const wrap = document.getElementById('infWrap');
      const canvas = document.getElementById('infCanvas');
      const ctx = canvas.getContext('2d');
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = 440, H = 240;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.scale(dpr, dpr);

      const idle = FORMA.createIdleController(wrap, 2400);
      const tiltX = new FORMA.Spring(0, { stiffness: 180, damping: 20 });
      const tiltY = new FORMA.Spring(0, { stiffness: 180, damping: 20 });
      const burst = new FORMA.Spring(0, { stiffness: 220, damping: 16 });
      let phase = 0.72;
      let dir = 1;

      function hexToRgb(hex) {
        const clean = (hex || '#0ea5e9').replace('#', '');
        const n = parseInt(clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean, 16);
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      function lemniscate(t, a, ox, oy) {
        const s = Math.sin(t);
        const c = Math.cos(t);
        const denom = 1 + s * s;
        return {
          x: W / 2 + ox + (a * c) / denom,
          y: H / 2 + oy + (a * s * c * 1.18) / denom
        };
      }

      wrap.addEventListener('pointermove', (e) => {
        const r = wrap.getBoundingClientRect();
        tiltX.set(((e.clientX - r.left) / r.width - 0.5) * 18);
        tiltY.set(((e.clientY - r.top) / r.height - 0.5) * 12);
      });
      wrap.addEventListener('pointerleave', () => {
        tiltX.set(0);
        tiltY.set(0);
      });
      wrap.addEventListener('click', () => {
        dir *= -1;
        burst.impulse(10);
        phase = Math.PI * 0.5;
      });

      FORMA.onUpdate(() => {});

      function drawComet(headPhase, trailN, scaleA, ox, oy, r, g, b, isDark) {
        // Soft outer luminous bloom along comet body
        for (let i = trailN; i >= 1; i -= 2) {
          const u = 1 - i / trailN;
          const t0 = headPhase - dir * (i * 0.025);
          const t1 = headPhase - dir * (Math.max(0, i - 2) * 0.025);
          const p0 = lemniscate(t0, scaleA, ox, oy);
          const p1 = lemniscate(t1, scaleA, ox, oy);
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.strokeStyle = 'rgba(' + r + ',' + g + ',' + b + ',' + (Math.pow(u, 1.8) * (isDark ? 0.28 : 0.18)).toFixed(3) + ')';
          ctx.lineWidth = 6 + Math.pow(u, 1.2) * 8;
          ctx.lineCap = 'round';
          ctx.stroke();
        }

        // Tapered azure-to-cobalt tail
        for (let i = trailN; i >= 1; i--) {
          const u = 1 - i / trailN;
          const t0 = headPhase - dir * (i * 0.025);
          const t1 = headPhase - dir * ((i - 1) * 0.025);
          const p0 = lemniscate(t0, scaleA, ox, oy);
          const p1 = lemniscate(t1, scaleA, ox, oy);
          const rr = Math.round(r * (0.45 + 0.55 * u));
          const gg = Math.round(g * (0.58 + 0.42 * u));
          const bb = Math.min(255, Math.round(b * 1.06));
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.strokeStyle = 'rgba(' + rr + ',' + gg + ',' + bb + ',' + (Math.pow(u, 1.45) * 0.96).toFixed(3) + ')';
          ctx.lineWidth = 1.6 + Math.pow(u, 1.25) * 4.8;
          ctx.lineCap = 'round';
          ctx.stroke();
        }

        // Luminous head node: soft blue bloom + crisp blue ring + pure white center
        const head = lemniscate(headPhase, scaleA, ox, oy);
        const halo = ctx.createRadialGradient(head.x, head.y, 1, head.x, head.y, 19);
        halo.addColorStop(0, 'rgba(' + r + ',' + g + ',' + b + ',' + (isDark ? '0.68' : '0.42') + ')');
        halo.addColorStop(0.5, 'rgba(' + r + ',' + g + ',' + b + ',0.14)');
        halo.addColorStop(1, 'rgba(' + r + ',' + g + ',' + b + ',0)');
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(head.x, head.y, 19, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.arc(head.x, head.y, 5.0, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.fill();
        ctx.lineWidth = 2.4;
        ctx.strokeStyle = 'rgb(' + Math.max(0, r - 18) + ',' + Math.max(0, g - 35) + ',' + Math.min(255, b + 12) + ')';
        ctx.stroke();
      }

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          tiltX.set(Math.sin(elapsed * 0.7) * 3);
          tiltY.set(Math.cos(elapsed * 0.85) * 2);
        }
        const ox = tiltX.step(dt) * 0.35;
        const oy = tiltY.step(dt) * 0.35;
        const bPulse = burst.step(dt);

        const spd = Number(FORMA.params.orbitSpeed) || 1.0;
        const trailN = Math.round(Number(FORMA.params.trailLen) || 48);
        const [r, g, b] = hexToRgb(String(FORMA.params.accent || '#0ea5e9'));
        const isDark = FORMA.theme === 'dark';

        phase += dt * spd * 1.45 * dir;
        ctx.clearRect(0, 0, W, H);
        const scaleA = 148 + bPulse * 1.6;

        // Build closed lemniscate path
        ctx.save();
        ctx.beginPath();
        for (let i = 0; i <= 160; i++) {
          const t = (i / 160) * Math.PI * 2;
          const p = lemniscate(t, scaleA, ox, oy);
          if (i === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.closePath();

        // Sculpted frosted ceramic/glass pillow channel with soft diffused shadow
        ctx.shadowColor = isDark ? 'rgba(0,0,0,0.6)' : 'rgba(148,163,184,0.34)';
        ctx.shadowBlur = 20;
        ctx.shadowOffsetY = 6;
        ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.09)' : 'rgba(222,230,242,0.78)';
        ctx.lineWidth = 17;
        ctx.lineJoin = 'round';
        ctx.stroke();
        ctx.restore();

        // Soft diffused outer rim bevel
        ctx.save();
        ctx.beginPath();
        for (let i = 0; i <= 160; i++) {
          const t = (i / 160) * Math.PI * 2;
          const p = lemniscate(t, scaleA, ox, oy - 0.5);
          if (i === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.closePath();
        ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.07)' : 'rgba(244,247,252,0.92)';
        ctx.lineWidth = 13;
        ctx.stroke();

        // Inner pure frosted highlight ridge
        ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.96)';
        ctx.lineWidth = 8.5;
        ctx.stroke();
        ctx.restore();

        // Twin symmetric counter-phase sapphire comets (phase & phase + PI)
        drawComet(phase, trailN, scaleA, ox, oy, r, g, b, isDark);
        drawComet(phase + Math.PI, trailN, scaleA, ox, oy, r, g, b, isDark);
      });
    `,
  },

  // 151. Quantum Dual-Ring Spinner
  {
    slug: 'motion-quantum-spinner',
    section: 'motion',
    group: 'loading-drag',
    titleZh: '量子多环轨道加载器',
    titleEn: 'Quantum Multi-Orbit Spinner',
    summaryZh: '深空黑曜石舞台上环绕发光能量核心的三层精密同心轨道，每层携带一颗微光拖尾光子星点以不同角速度旋转。',
    summaryEn: 'Three precision concentric dark-space orbits carrying luminous starlight comets around a radiant blue core.',
    tags: ['加载状态', '暗黑质感'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'ringSpeed', labelZh: '轨道转速', labelEn: 'Orbit Speed', type: 'range', defaultValue: 1.15, min: 0.4, max: 2.6, step: 0.05, unit: 'x' },
      { key: 'arcSpan', labelZh: '拖尾弧长', labelEn: 'Tail Span', type: 'range', defaultValue: 0.72, min: 0.3, max: 1.1, step: 0.05 },
      { key: 'accent', labelZh: '核心光色', labelEn: 'Core Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="q-stage" id="qStage">
        <canvas id="qCanvas"></canvas>
      </div>
    `,
    css: `
      .q-stage {
        width: min(340px, 90vw);
        height: min(300px, 84vh);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
      }
      #qCanvas {
        width: 100%;
        height: 100%;
        display: block;
      }
    `,
    js: `
      const qStage = document.getElementById('qStage');
      const canvas = document.getElementById('qCanvas');
      const ctx = canvas.getContext('2d');
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = 340, H = 300;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.scale(dpr, dpr);

      const idle = FORMA.createIdleController(qStage, 2200);
      const oxSp = new FORMA.Spring(0, { stiffness: 160, damping: 20 });
      const oySp = new FORMA.Spring(0, { stiffness: 160, damping: 20 });
      const pulse = new FORMA.Spring(0, { stiffness: 240, damping: 16 });

      const orbits = [
        { r: 92, angle: -2.25, speed: 1.25, dir: 1, tail: 2.15, tint: 0.9, width: 1.8 },
        { r: 64, angle: 2.35, speed: 1.72, dir: -1, tail: 2.25, tint: 0.45, width: 1.65 },
        { r: 36, angle: 1.05, speed: 2.35, dir: 1, tail: 1.85, tint: 0.25, width: 1.5 },
      ];

      function hexToRgb(hex) {
        const clean = (hex || '#38bdf8').replace('#', '');
        const n = parseInt(clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean, 16);
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      qStage.addEventListener('pointermove', (e) => {
        const r = qStage.getBoundingClientRect();
        oxSp.set(((e.clientX - r.left) / r.width - 0.5) * 16);
        oySp.set(((e.clientY - r.top) / r.height - 0.5) * 16);
      });
      qStage.addEventListener('pointerleave', () => { oxSp.set(0); oySp.set(0); });
      qStage.addEventListener('click', () => {
        pulse.impulse(12);
        orbits.forEach((o, i) => { o.angle += (i % 2 === 0 ? 0.9 : -0.9); });
      });

      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          oxSp.set(Math.sin(elapsed * 0.7) * 3);
          oySp.set(Math.cos(elapsed * 0.6) * 3);
        }
        const cx = W / 2 + oxSp.step(dt);
        const cy = H / 2 + oySp.step(dt);
        const p = pulse.step(dt);

        const spd = Number(FORMA.params.ringSpeed) || 1.15;
        const span = Number(FORMA.params.arcSpan) || 0.72;
        const [r, g, b] = hexToRgb(String(FORMA.params.accent || '#38bdf8'));
        const isDark = FORMA.theme === 'dark';

        ctx.clearRect(0, 0, W, H);

        // Whisper-soft deep-space ambient radial halo (no foggy disc)
        const amb = ctx.createRadialGradient(cx, cy, 2, cx, cy, 98 + p);
        amb.addColorStop(0, 'rgba(' + r + ',' + g + ',' + b + ',' + (isDark ? '0.12' : '0.10') + ')');
        amb.addColorStop(0.45, 'rgba(' + r + ',' + g + ',' + b + ',' + (isDark ? '0.035' : '0.03') + ')');
        amb.addColorStop(1, 'rgba(' + r + ',' + g + ',' + b + ',0)');
        ctx.fillStyle = amb;
        ctx.beginPath();
        ctx.arc(cx, cy, 98 + p, 0, Math.PI * 2);
        ctx.fill();

        // Draw 3 crisp concentric hairline tracks + starlight comets
        for (let k = 0; k < orbits.length; k++) {
          const o = orbits[k];
          o.angle += dt * o.speed * spd * o.dir;
          const rad = o.r + p * (0.25 + k * 0.08);

          // Crisp hairline circular orbit track
          ctx.beginPath();
          ctx.arc(cx, cy, rad, 0, Math.PI * 2);
          ctx.strokeStyle = isDark ? 'rgba(120,175,245,0.14)' : 'rgba(15,23,42,0.11)';
          ctx.lineWidth = 0.9;
          ctx.stroke();

          // Tapered starlight arc tail
          const segs = 44;
          const totalArc = o.tail * span;
          for (let i = segs; i >= 1; i--) {
            const u = 1 - i / segs;
            const a0 = o.angle - o.dir * (i / segs) * totalArc;
            const a1 = o.angle - o.dir * ((i - 1) / segs) * totalArc;
            const cr = Math.round(r + (255 - r) * (0.45 + 0.55 * u));
            const cg = Math.round(g + (255 - g) * (0.4 + 0.6 * u));
            const cb = Math.round(b + (255 - b) * (0.2 + 0.8 * u));
            ctx.beginPath();
            ctx.arc(cx, cy, rad, a0, a1, o.dir < 0);
            ctx.strokeStyle = 'rgba(' + cr + ',' + cg + ',' + cb + ',' + (Math.pow(u, 1.85) * 0.95).toFixed(3) + ')';
            ctx.lineWidth = 0.55 + Math.pow(u, 1.6) * o.width;
            ctx.lineCap = 'round';
            ctx.stroke();
          }

          // Bright pinpoint comet head with tight blue-white glow
          const hx = cx + Math.cos(o.angle) * rad;
          const hy = cy + Math.sin(o.angle) * rad;
          const hg = ctx.createRadialGradient(hx, hy, 0.3, hx, hy, 8.5);
          hg.addColorStop(0, 'rgba(255,255,255,1)');
          hg.addColorStop(0.32, 'rgba(' + r + ',' + g + ',' + b + ',0.78)');
          hg.addColorStop(1, 'rgba(' + r + ',' + g + ',' + b + ',0)');
          ctx.fillStyle = hg;
          ctx.beginPath();
          ctx.arc(hx, hy, 8.5, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(hx, hy, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }

        // Crisp pinpoint nucleus orb with delicate electric-blue halo
        const coreR = 11.5 + Math.sin(elapsed * 3.2) * 1.2 + p * 0.3;
        const cg = ctx.createRadialGradient(cx, cy, 0.5, cx, cy, coreR * 1.9);
        cg.addColorStop(0, '#ffffff');
        cg.addColorStop(0.20, 'rgba(191,232,255,0.92)');
        cg.addColorStop(0.45, 'rgba(' + r + ',' + g + ',' + b + ',0.36)');
        cg.addColorStop(0.75, 'rgba(' + r + ',' + g + ',' + b + ',0.08)');
        cg.addColorStop(1, 'rgba(' + r + ',' + g + ',' + b + ',0)');
        ctx.fillStyle = cg;
        ctx.beginPath();
        ctx.arc(cx, cy, coreR * 1.9, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(cx, cy, 3.1, 0, Math.PI * 2);
        ctx.fill();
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
    summaryZh: '极简暗黑旋转圆环以弹性弹簧展开为高光钴蓝确认胶囊，并流畅绘制纯白对勾徽标。',
    summaryEn: 'Dark circular spinner morphing smoothly into a luminous cobalt-blue glass capsule with a drawn white checkmark.',
    tags: ['加载状态', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'cycleSec', labelZh: '切换周期', labelEn: 'Cycle Duration', type: 'range', defaultValue: 4.4, min: 2.2, max: 7.0, step: 0.2, unit: 's' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Spring Stiffness', type: 'range', defaultValue: 260, min: 140, max: 460, step: 20 },
      { key: 'accent', labelZh: '确认蓝调', labelEn: 'Verified Color', type: 'color', defaultValue: '#3b82f6' },
    ],
    html: `
      <div class="cap-wrap" id="capWrap">
        <div class="cap-halo" id="capHalo"></div>
        <button class="cap-pill" id="capPill" type="button" aria-label="Toggle verification morph">
          <span class="cap-sheen"></span>
          <span class="cap-icon">
            <svg class="cap-svg-spin" id="capSpin" viewBox="0 0 36 36" width="32" height="32">
              <circle cx="18" cy="18" r="11" fill="none" stroke="rgba(148,163,184,0.22)" stroke-width="2.2" />
              <path d="M18 7 A11 11 0 1 1 8.4 23.2" fill="none" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round" />
            </svg>
            <svg class="cap-svg-check" id="capCheck" viewBox="0 0 36 36" width="40" height="40">
              <path id="capCheckPath" d="M8.5 18.8 L15.2 25.4 L28.4 11.4" fill="none" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="38" stroke-dashoffset="38" />
            </svg>
          </span>
        </button>
      </div>
    `,
    css: `
      .cap-wrap {
        position: relative;
        width: 320px;
        height: 200px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .cap-halo {
        position: absolute;
        width: 178px;
        height: 66px;
        border-radius: 999px;
        border: 1.5px solid rgba(59,130,246,0.34);
        pointer-events: none;
        opacity: 0;
        will-change: transform, opacity;
      }
      .cap-pill {
        position: relative;
        width: 66px;
        height: 66px;
        padding: 0;
        border-radius: 999px;
        border: none;
        background: linear-gradient(150deg, #161b24 0%, #090c12 100%);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        overflow: hidden;
        outline: none;
        box-shadow: 0 14px 32px rgba(15, 23, 42, 0.24), inset 0 1.5px 2px rgba(255,255,255,0.16);
        will-change: transform, width, height, background, box-shadow;
      }
      .cap-sheen {
        position: absolute;
        inset: 0;
        border-radius: inherit;
        background: radial-gradient(ellipse 85% 65% at 32% 16%, rgba(255,255,255,0.38) 0%, rgba(255,255,255,0.08) 46%, transparent 72%);
        pointer-events: none;
        opacity: 0.9;
      }
      .cap-icon {
        position: relative;
        width: 40px;
        height: 40px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .cap-svg-spin, .cap-svg-check {
        position: absolute;
        inset: 0;
        margin: auto;
        will-change: transform, opacity;
      }
    `,
    js: `
      const wrap = document.getElementById('capWrap');
      const pill = document.getElementById('capPill');
      const halo = document.getElementById('capHalo');
      const spinSvg = document.getElementById('capSpin');
      const checkSvg = document.getElementById('capCheck');
      const checkPath = document.getElementById('capCheckPath');

      const idle = FORMA.createIdleController(wrap, 3000);
      const morphSp = new FORMA.Spring(0, { stiffness: 260, damping: 24 });
      const scaleSp = new FORMA.Spring(1, { stiffness: 360, damping: 20 });

      let verified = false;
      let spinDeg = -35;
      let cycleClock = 0;
      let haloClock = 1;

      function hexToRgb(hex) {
        const clean = (hex || '#3b82f6').replace('#', '');
        const n = parseInt(clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean, 16);
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      function mix(a, b, t) { return a + (b - a) * t; }

      function setVerified(val) {
        verified = val;
        morphSp.set(verified ? 1 : 0);
        scaleSp.impulse(verified ? 1.5 : -0.8);
        if (verified) haloClock = 0;
      }

      FORMA.onUpdate(({ params }) => {
        const st = Number(params.stiffness) || 260;
        morphSp.stiffness = st;
      });

      pill.addEventListener('pointerdown', () => scaleSp.set(0.94));
      window.addEventListener('pointerup', () => scaleSp.set(1));
      pill.addEventListener('click', () => {
        idle.markInput();
        cycleClock = 0;
        if (verified) {
          haloClock = 0;
          scaleSp.impulse(1.8);
        } else {
          setVerified(true);
        }
      });

      FORMA.createLoop(({ dt }) => {
        const cycle = Number(FORMA.params.cycleSec) || 4.4;
        if (idle.idle) {
          cycleClock = (cycleClock + dt) % cycle;
          // 0..1.45s circular dark spinner, 1.45s..cycle glowing cobalt-blue verified capsule
          const shouldBeVerified = cycleClock >= 1.45;
          if (shouldBeVerified !== verified) {
            setVerified(shouldBeVerified);
          }
        }

        spinDeg = (spinDeg + dt * 320) % 360;
        const m = FORMA.clamp(morphSp.step(dt), 0, 1);
        const s = scaleSp.step(dt);

        const w = mix(66, 178, m);
        const h = mix(66, 64, m);

        const [ar, ag, ab] = hexToRgb(String(FORMA.params.accent || '#3b82f6'));
        const topR = Math.round(mix(22, Math.min(255, ar + 42), m));
        const topG = Math.round(mix(27, Math.min(255, ag + 44), m));
        const topB = Math.round(mix(36, Math.min(255, ab + 10), m));

        const botR = Math.round(mix(9, Math.max(0, ar - 22), m));
        const botG = Math.round(mix(12, Math.max(0, ag - 30), m));
        const botB = Math.round(mix(18, Math.max(0, ab - 10), m));

        pill.style.width = w.toFixed(1) + 'px';
        pill.style.height = h.toFixed(1) + 'px';
        pill.style.transform = 'scale(' + s.toFixed(4) + ')';
        pill.style.background = 'linear-gradient(150deg, rgb(' + topR + ',' + topG + ',' + topB + ') 0%, rgb(' + botR + ',' + botG + ',' + botB + ') 100%)';

        const shR = Math.round(mix(24, ar, m));
        const shG = Math.round(mix(52, ag, m));
        const shB = Math.round(mix(110, ab, m));
        const shA = mix(0.32, 0.46, m);
        pill.style.boxShadow =
          '0 ' + mix(12, 18, m).toFixed(1) + 'px ' + mix(28, 42, m).toFixed(1) + 'px rgba(' + shR + ',' + shG + ',' + shB + ',' + shA.toFixed(3) + '), ' +
          '0 4px 12px rgba(' + shR + ',' + shG + ',' + shB + ',' + (shA * 0.52).toFixed(3) + '), ' +
          'inset 0 1.5px 2.5px rgba(255,255,255,' + mix(0.20, 0.48, m).toFixed(3) + ')';

        // Subtle expanding completion ring halo
        if (haloClock < 1) {
          haloClock = Math.min(1, haloClock + dt * 1.15);
          const hp = haloClock;
          halo.style.opacity = (Math.pow(1 - hp, 1.5) * 0.55).toFixed(3);
          halo.style.transform = 'scale(' + (1 + hp * 0.16).toFixed(4) + ',' + (1 + hp * 0.34).toFixed(4) + ')';
        } else {
          halo.style.opacity = '0';
        }

        // Crossfade spinner -> checkmark draw
        const spinOp = FORMA.clamp(1 - m * 2.2, 0, 1);
        spinSvg.style.opacity = spinOp.toFixed(3);
        spinSvg.style.transform = 'scale(' + mix(1, 0.45, m).toFixed(3) + ') rotate(' + spinDeg.toFixed(1) + 'deg)';

        const checkProgress = FORMA.clamp((m - 0.32) / 0.64, 0, 1);
        checkSvg.style.opacity = FORMA.clamp((m - 0.22) / 0.38, 0, 1).toFixed(3);
        checkSvg.style.transform = 'scale(' + mix(0.75, 1, checkProgress).toFixed(3) + ')';
        checkPath.setAttribute('stroke-dashoffset', (38 * (1 - checkProgress)).toFixed(2));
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
    summaryZh: '纯黑曜石舞台中央由高能蓝白核心向外平滑扩散的多层光学声呐同心波纹，点击可发射额外脉冲。',
    summaryEn: 'Crisp concentric optical sonar rings radiating smoothly from a bright cyan-white core on pure obsidian.',
    tags: ['加载状态', '暗黑质感'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'waveCount', labelZh: '波纹层数', labelEn: 'Wave Count', type: 'range', defaultValue: 4, min: 2, max: 6, step: 1 },
      { key: 'pulseRate', labelZh: '脉冲频率', labelEn: 'Pulse Rate', type: 'range', defaultValue: 0.85, min: 0.4, max: 2.0, step: 0.05, unit: 'Hz' },
      { key: 'accent', labelZh: '信标光色', labelEn: 'Beacon Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="bcn-wrap" id="bcnWrap">
        <canvas id="bcnCanvas"></canvas>
      </div>
    `,
    css: `
      .bcn-wrap {
        position: relative;
        width: min(360px, 90vw);
        height: min(300px, 84vh);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
      }
      #bcnCanvas {
        width: 100%;
        height: 100%;
        display: block;
      }
    `,
    js: `
      const wrap = document.getElementById('bcnWrap');
      const canvas = document.getElementById('bcnCanvas');
      const ctx = canvas.getContext('2d');
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = 360, H = 300;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.scale(dpr, dpr);

      const idle = FORMA.createIdleController(wrap, 2400);
      const ox = new FORMA.Spring(0, { stiffness: 160, damping: 20 });
      const oy = new FORMA.Spring(0, { stiffness: 160, damping: 20 });
      const manualWaves = [];
      let clock = 0.12;

      function hexToRgb(hex) {
        const clean = (hex || '#38bdf8').replace('#', '');
        const n = parseInt(clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean, 16);
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      wrap.addEventListener('pointermove', (e) => {
        const r = wrap.getBoundingClientRect();
        ox.set(((e.clientX - r.left) / r.width - 0.5) * 18);
        oy.set(((e.clientY - r.top) / r.height - 0.5) * 18);
      });
      wrap.addEventListener('pointerleave', () => { ox.set(0); oy.set(0); });
      wrap.addEventListener('click', () => {
        manualWaves.push({ p: 0 });
      });

      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          ox.set(Math.sin(elapsed * 0.7) * 2.5);
          oy.set(Math.cos(elapsed * 0.6) * 2.5);
        }
        const cx = W / 2 + ox.step(dt);
        const cy = H / 2 + oy.step(dt);

        const count = Math.round(Number(FORMA.params.waveCount) || 4);
        const rate = Number(FORMA.params.pulseRate) || 0.85;
        const [r, g, b] = hexToRgb(String(FORMA.params.accent || '#38bdf8'));

        clock += dt * rate * 0.42;
        ctx.clearRect(0, 0, W, H);

        // Subtle deep-blue core ambient bloom (clean black backdrop)
        const amb = ctx.createRadialGradient(cx, cy, 2, cx, cy, 118);
        amb.addColorStop(0, 'rgba(' + r + ',' + g + ',' + b + ',0.16)');
        amb.addColorStop(0.38, 'rgba(' + r + ',' + g + ',' + b + ',0.045)');
        amb.addColorStop(1, 'rgba(' + r + ',' + g + ',' + b + ',0)');
        ctx.fillStyle = amb;
        ctx.beginPath();
        ctx.arc(cx, cy, 118, 0, Math.PI * 2);
        ctx.fill();

        // Crisp concentric hairline optical sonar rings
        for (let i = 0; i < count; i++) {
          const p = (clock + i / count) % 1;
          const rad = 18 + p * 116;
          const fade = Math.pow(1 - p, 1.25) * Math.min(1, p * 6);

          // Whisper-subtle inner gradient band
          const bandGrad = ctx.createRadialGradient(cx, cy, Math.max(2, rad - 12), cx, cy, rad);
          bandGrad.addColorStop(0, 'rgba(' + r + ',' + g + ',' + b + ',0)');
          bandGrad.addColorStop(1, 'rgba(' + r + ',' + g + ',' + b + ',' + (fade * 0.085).toFixed(3) + ')');
          ctx.fillStyle = bandGrad;
          ctx.beginPath();
          ctx.arc(cx, cy, rad, 0, Math.PI * 2);
          ctx.fill();

          // Razor-crisp steel-blue ring stroke
          ctx.beginPath();
          ctx.arc(cx, cy, rad, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(' + Math.min(255, r + 95) + ',' + Math.min(255, g + 35) + ',255,' + (fade * 0.78).toFixed(3) + ')';
          ctx.lineWidth = 1.2 - p * 0.3;
          ctx.stroke();
        }

        // Click-triggered sonar ping
        for (let i = manualWaves.length - 1; i >= 0; i--) {
          manualWaves[i].p += dt * 0.85;
          const p = manualWaves[i].p;
          if (p >= 1) { manualWaves.splice(i, 1); continue; }
          const rad = 18 + p * 124;
          const fade = Math.pow(1 - p, 1.3);
          ctx.beginPath();
          ctx.arc(cx, cy, rad, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(186,230,253,' + (fade * 0.62).toFixed(3) + ')';
          ctx.lineWidth = 1.35 - p * 0.6;
          ctx.stroke();
        }

        // Crisp pinpoint white core with tight electric-blue halo
        const coreR = 7.2 + Math.sin(elapsed * 3.6) * 0.7;
        const cg = ctx.createRadialGradient(cx, cy, 0.5, cx, cy, coreR * 2.8);
        cg.addColorStop(0, '#ffffff');
        cg.addColorStop(0.22, 'rgba(219,234,254,0.92)');
        cg.addColorStop(0.48, 'rgba(' + r + ',' + g + ',' + b + ',0.48)');
        cg.addColorStop(0.76, 'rgba(' + r + ',' + g + ',' + b + ',0.10)');
        cg.addColorStop(1, 'rgba(' + r + ',' + g + ',' + b + ',0)');
        ctx.fillStyle = cg;
        ctx.beginPath();
        ctx.arc(cx, cy, coreR * 2.8, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(cx, cy, 3.6, 0, Math.PI * 2);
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
    summaryZh: '五颗悬垂陶瓷球组成的精巧牛顿摆：外侧双球泛起发光蔚蓝釉光，内侧三球如温润白瓷，真实传递摆动动量与底部投影。',
    summaryEn: 'Five suspended ceramic spheres in a crisp Newton cradle — luminous azure outer beads and pearl-white center spheres on a pure light stage.',
    tags: ['加载状态', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'amplitude', labelZh: '最大摆角', labelEn: 'Swing Angle', type: 'range', defaultValue: 44, min: 18, max: 56, step: 2, unit: '°' },
      { key: 'cadence', labelZh: '摆动频率', labelEn: 'Cadence', type: 'range', defaultValue: 1.0, min: 0.5, max: 1.8, step: 0.05, unit: 'x' },
      { key: 'accent', labelZh: '外球釉色', labelEn: 'Outer Bead Accent', type: 'color', defaultValue: '#0ea5e9' },
    ],
    html: `
      <div class="pb-stage" id="pbStage">
        <canvas id="pbCanvas"></canvas>
      </div>
    `,
    css: `
      .pb-stage {
        width: min(420px, 94vw);
        height: min(260px, 80vh);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
      }
      #pbCanvas {
        width: 100%;
        height: 100%;
        display: block;
      }
    `,
    js: `
      const stageEl = document.getElementById('pbStage');
      const canvas = document.getElementById('pbCanvas');
      const ctx = canvas.getContext('2d');
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = 420, H = 260;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.scale(dpr, dpr);

      const N = 5;
      const R = 17;
      const L = 128;
      const topY = 44;
      const groundY = topY + L + R + 24;
      const spacing = R * 2 + 1;
      const startX = W / 2 - ((N - 1) * spacing) / 2;

      let phase = 0.72;
      let boost = 0;

      function hexToRgb(hex) {
        const clean = (hex || '#0ea5e9').replace('#', '');
        const n = parseInt(clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean, 16);
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      stageEl.addEventListener('click', () => {
        boost = 0.28;
        phase += Math.PI * 0.5;
      });

      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt }) => {
        const maxDeg = Number(FORMA.params.amplitude) || 36;
        const maxRad = (maxDeg * Math.PI) / 180 + boost;
        const spd = Number(FORMA.params.cadence) || 1.0;
        const [ar, ag, ab] = hexToRgb(String(FORMA.params.accent || '#0ea5e9'));
        const isDark = FORMA.theme === 'dark';

        phase += dt * 3.45 * spd;
        boost = Math.max(0, boost - dt * 0.65);

        const s = Math.sin(phase);
        ctx.clearRect(0, 0, W, H);

        // Top sleek suspension rail
        const railLeft = startX - 26;
        const railRight = startX + (N - 1) * spacing + 26;
        const railGrad = ctx.createLinearGradient(railLeft, topY, railRight, topY);
        railGrad.addColorStop(0, isDark ? 'rgba(255,255,255,0)' : 'rgba(203,213,225,0)');
        railGrad.addColorStop(0.14, isDark ? 'rgba(255,255,255,0.28)' : 'rgba(203,213,225,0.9)');
        railGrad.addColorStop(0.86, isDark ? 'rgba(255,255,255,0.28)' : 'rgba(203,213,225,0.9)');
        railGrad.addColorStop(1, isDark ? 'rgba(255,255,255,0)' : 'rgba(203,213,225,0)');
        ctx.strokeStyle = railGrad;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(railLeft, topY);
        ctx.lineTo(railRight, topY);
        ctx.stroke();

        for (let i = 0; i < N; i++) {
          const ax = startX + i * spacing;
          let ang = 0;
          if (i === 0 && s < 0) ang = s * maxRad;
          else if (i === N - 1 && s > 0) ang = s * maxRad;
          else {
            // Subtle elastic micro-recoil on inner beads at collision
            ang = s * 0.012;
          }

          const bx = ax + Math.sin(ang) * L;
          const by = topY + Math.cos(ang) * L;
          const isOuter = (i === 0 || i === N - 1);

          // Tiny anchor knot
          ctx.fillStyle = isDark ? 'rgba(255,255,255,0.45)' : 'rgba(148,163,184,0.85)';
          ctx.beginPath();
          ctx.arc(ax, topY, 2.0, 0, Math.PI * 2);
          ctx.fill();

          // Suspension thread
          ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.18)' : 'rgba(203,213,225,0.82)';
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.moveTo(ax, topY);
          ctx.lineTo(bx, by - R + 2);
          ctx.stroke();

          // Ground shadow directly beneath each bead
          const lift = Math.max(0, (topY + L) - by);
          const shScale = FORMA.clamp(1 - lift / 58, 0.35, 1);
          const shAlpha = FORMA.clamp(0.14 - lift / 300, 0.03, 0.14);
          ctx.save();
          ctx.translate(bx, groundY);
          ctx.scale(shScale, shScale * 0.24);
          ctx.beginPath();
          ctx.arc(0, 0, R * 0.9, 0, Math.PI * 2);
          ctx.fillStyle = isOuter
            ? 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (shAlpha * 1.05).toFixed(3) + ')'
            : (isDark ? 'rgba(0,0,0,' + (shAlpha * 2.2).toFixed(3) + ')' : 'rgba(148,163,184,' + (shAlpha * 0.95).toFixed(3) + ')');
          ctx.fill();
          ctx.restore();

          // Subtle blue glow halo for the two outer luminous glass beads
          if (isOuter) {
            const halo = ctx.createRadialGradient(bx, by, R * 0.55, bx, by, R * 1.78);
            halo.addColorStop(0, 'rgba(' + ar + ',' + ag + ',' + ab + ',0.25)');
            halo.addColorStop(0.55, 'rgba(' + ar + ',' + ag + ',' + ab + ',0.08)');
            halo.addColorStop(1, 'rgba(' + ar + ',' + ag + ',' + ab + ',0)');
            ctx.fillStyle = halo;
            ctx.beginPath();
            ctx.arc(bx, by, R * 1.78, 0, Math.PI * 2);
            ctx.fill();
          }

          // Glossy spherical bead body
          ctx.beginPath();
          ctx.arc(bx, by, R, 0, Math.PI * 2);
          if (isOuter) {
            const bg = ctx.createRadialGradient(bx - 4, by - 5, 1.5, bx, by, R);
            bg.addColorStop(0, '#ffffff');
            bg.addColorStop(0.30, 'rgba(' + Math.min(255, ar + 95) + ',' + Math.min(255, ag + 78) + ',255,0.96)');
            bg.addColorStop(0.72, 'rgb(' + Math.max(0, ar - 6) + ',' + Math.max(0, ag - 14) + ',' + Math.min(255, ab + 8) + ')');
            bg.addColorStop(1, 'rgb(' + Math.max(0, ar - 18) + ',' + Math.max(0, ag - 52) + ',' + Math.min(255, ab + 16) + ')');
            ctx.fillStyle = bg;
            ctx.fill();
          } else {
            const wg = ctx.createRadialGradient(bx - 4, by - 5, 2, bx, by, R);
            if (isDark) {
              wg.addColorStop(0, '#ffffff');
              wg.addColorStop(0.55, '#cbd5e1');
              wg.addColorStop(1, '#64748b');
            } else {
              wg.addColorStop(0, '#ffffff');
              wg.addColorStop(0.62, '#f6f8fc');
              wg.addColorStop(1, '#dae3ef');
            }
            ctx.fillStyle = wg;
            ctx.fill();
            ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.16)' : 'rgba(203,213,225,0.55)';
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }

          // Crisp specular highlight dot
          ctx.fillStyle = 'rgba(255,255,255,0.86)';
          ctx.beginPath();
          ctx.ellipse(bx - 5.2, by - 5.8, 3.8, 2.3, -0.6, 0, Math.PI * 2);
          ctx.fill();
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
    summaryZh: '编辑级内容卡片骨架屏，表面由一道带有高对比银蓝棱镜边缘的斜向光学折射带连续扫过，点击可平滑解析为真实内容。',
    summaryEn: 'Editorial card skeleton swept by a high-contrast diagonal optical refraction prism band; click to resolve into real content.',
    tags: ['加载状态', '光学材质'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'sweepSpeed', labelZh: '扫光速度', labelEn: 'Sweep Speed', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.2, step: 0.1, unit: 'x' },
      { key: 'gleamWidth', labelZh: '光带宽度', labelEn: 'Gleam Width', type: 'range', defaultValue: 136, min: 60, max: 180, step: 8, unit: 'px' },
      { key: 'accent', labelZh: '棱镜色散', labelEn: 'Prism Tint', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="sk-card" id="skCard">
        <div class="sk-media">
          <div class="sk-media-shimmer"></div>
          <div class="sk-media-real"></div>
          <div class="sk-media-icon">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 8v8M8 12h8" stroke-linecap="round" />
            </svg>
          </div>
          <div class="sk-media-dots"><span></span><span></span></div>
        </div>
        <div class="sk-meta-row">
          <div class="sk-avatar">
            <span class="sk-real-av">A</span>
          </div>
          <div class="sk-author">
            <div class="sk-bone sk-w54 sk-h9"></div>
            <div class="sk-bone sk-w36 sk-h7"></div>
            <div class="sk-real-author">
              <span class="sk-author-name">Aurelia Lab</span>
              <span class="sk-author-sub">Optical Systems · 2m ago</span>
            </div>
          </div>
          <div class="sk-tag">
            <span class="sk-real-tag">OPTICS</span>
          </div>
        </div>
        <div class="sk-lines">
          <div class="sk-bone sk-w78 sk-h11"></div>
          <div class="sk-bone sk-w96 sk-h8"></div>
          <div class="sk-bone sk-w84 sk-h8"></div>
          <div class="sk-real-copy">
            <div class="sk-real-title">Refractive Optical Skeletons</div>
            <div class="sk-real-desc">Physical glass dispersion bands communicate loading state with calm precision.</div>
          </div>
        </div>
        <div class="sk-foot">
          <div class="sk-bone sk-w28 sk-h8"></div>
          <div class="sk-real-foot">4.2 KB · READY</div>
          <div class="sk-cta">
            <span class="sk-real-cta">Inspect</span>
          </div>
        </div>
        <div class="sk-gleam" id="skGleam"></div>
      </div>
    `,
    css: `
      .sk-card {
        position: relative;
        width: min(336px, 90vw);
        padding: 14px;
        border-radius: 18px;
        background: var(--card-bg);
        border: 1px solid rgba(203,213,225,0.48);
        box-shadow: 0 8px 24px rgba(15,23,42,0.045), 0 1px 2px rgba(15,23,42,0.03);
        overflow: hidden;
        cursor: pointer;
        user-select: none;
      }
      [data-theme="dark"] .sk-card {
        border-color: rgba(255,255,255,0.1);
        box-shadow: 0 18px 42px rgba(0,0,0,0.45);
      }
      .sk-media {
        position: relative;
        width: 100%;
        height: 112px;
        border-radius: 13px;
        background: #eaf0f7;
        margin-bottom: 13px;
        overflow: hidden;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: background 380ms ease;
      }
      [data-theme="dark"] .sk-media { background: #1e2430; }
      .sk-media-real {
        position: absolute;
        inset: 0;
        background:
          radial-gradient(circle at 72% 40%, rgba(186,230,253,0.95) 0%, rgba(56,189,248,0.52) 18%, rgba(30,64,135,0.42) 42%, transparent 66%),
          linear-gradient(155deg, #162338 0%, #0a1220 55%, #070d18 100%);
        opacity: 0;
        transition: opacity 420ms ease;
      }
      .sk-card.is-loaded .sk-media-real { opacity: 1; }
      .sk-media-icon {
        position: relative;
        z-index: 1;
        color: rgba(148,163,184,0.42);
        transition: color 360ms ease;
      }
      .sk-card.is-loaded .sk-media-icon { color: rgba(255,255,255,0.55); }
      .sk-media-dots {
        position: absolute;
        right: 10px;
        bottom: 8px;
        z-index: 1;
        display: flex;
        gap: 4px;
      }
      .sk-media-dots span {
        width: 4px;
        height: 4px;
        border-radius: 50%;
        background: rgba(148,163,184,0.5);
      }
      .sk-meta-row {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-bottom: 12px;
      }
      .sk-avatar {
        position: relative;
        width: 28px;
        height: 28px;
        border-radius: 50%;
        background: #e5ecf5;
        flex: 0 0 28px;
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        transition: background 380ms ease;
      }
      [data-theme="dark"] .sk-avatar { background: #262c38; }
      .sk-card.is-loaded .sk-avatar {
        background: linear-gradient(135deg, #38bdf8, #2563eb);
      }
      .sk-real-av {
        font-size: 12px;
        font-weight: 700;
        color: #ffffff;
        opacity: 0;
        transition: opacity 340ms ease;
      }
      .sk-card.is-loaded .sk-real-av { opacity: 1; }
      .sk-author {
        position: relative;
        flex: 1;
        min-height: 24px;
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 5px;
      }
      .sk-real-author {
        position: absolute;
        inset: 0;
        display: flex;
        flex-direction: column;
        justify-content: center;
        opacity: 0;
        transition: opacity 360ms ease;
      }
      .sk-card.is-loaded .sk-real-author { opacity: 1; }
      .sk-author-name {
        font-size: 11.5px;
        font-weight: 600;
        color: var(--ink);
        line-height: 1.15;
      }
      .sk-author-sub {
        font-size: 9.5px;
        color: var(--ink-3);
        line-height: 1.2;
      }
      .sk-tag {
        height: 18px;
        min-width: 48px;
        padding: 0 8px;
        border-radius: 999px;
        background: #edf2f8;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: background 380ms ease;
      }
      [data-theme="dark"] .sk-tag { background: #242a36; }
      .sk-card.is-loaded .sk-tag { background: rgba(56,189,248,0.14); }
      .sk-real-tag {
        font-size: 8.5px;
        font-weight: 700;
        letter-spacing: 0.06em;
        color: #0284c7;
        opacity: 0;
        transition: opacity 340ms ease;
      }
      .sk-card.is-loaded .sk-real-tag { opacity: 1; }
      .sk-lines {
        position: relative;
        min-height: 46px;
        display: flex;
        flex-direction: column;
        gap: 7px;
        margin-bottom: 12px;
      }
      .sk-real-copy {
        position: absolute;
        inset: 0;
        display: flex;
        flex-direction: column;
        gap: 4px;
        opacity: 0;
        transition: opacity 380ms ease;
      }
      .sk-card.is-loaded .sk-real-copy { opacity: 1; }
      .sk-real-title {
        font-size: 12.5px;
        font-weight: 650;
        color: var(--ink);
        letter-spacing: -0.01em;
      }
      .sk-real-desc {
        font-size: 10.5px;
        line-height: 1.35;
        color: var(--ink-2);
      }
      .sk-bone {
        background: #e9eff6;
        border-radius: 999px;
        transition: opacity 300ms ease;
      }
      [data-theme="dark"] .sk-bone { background: #262c38; }
      .sk-card.is-loaded .sk-bone { opacity: 0; }
      .sk-h11 { height: 10px; }
      .sk-h9 { height: 8.5px; }
      .sk-h8 { height: 7.5px; }
      .sk-h7 { height: 6.5px; }
      .sk-w96 { width: 96%; }
      .sk-w84 { width: 84%; }
      .sk-w78 { width: 78%; }
      .sk-w54 { width: 54%; }
      .sk-w36 { width: 36%; }
      .sk-w28 { width: 28%; }
      .sk-foot {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .sk-real-foot {
        position: absolute;
        left: 0;
        font-size: 9.5px;
        font-weight: 600;
        letter-spacing: 0.06em;
        color: var(--ink-3);
        opacity: 0;
        transition: opacity 340ms ease;
      }
      .sk-card.is-loaded .sk-real-foot { opacity: 1; }
      .sk-cta {
        width: 78px;
        height: 24px;
        border-radius: 999px;
        background: #e1e9f5;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: background 380ms ease;
      }
      [data-theme="dark"] .sk-cta { background: #2a3140; }
      .sk-card.is-loaded .sk-cta { background: #0f172a; }
      .sk-real-cta {
        font-size: 10px;
        font-weight: 600;
        color: #ffffff;
        opacity: 0;
        transition: opacity 340ms ease;
      }
      .sk-card.is-loaded .sk-real-cta { opacity: 1; }
      .sk-gleam {
        position: absolute;
        top: -50px;
        bottom: -50px;
        left: 0;
        width: 136px;
        pointer-events: none;
        transform: skewX(-32deg);
        background: linear-gradient(
          90deg,
          rgba(255,255,255,0) 0%,
          rgba(148,163,184,0.14) 24%,
          rgba(255,255,255,0.82) 45%,
          rgba(255,255,255,0.92) 52%,
          color-mix(in srgb, var(--accent) 12%, rgba(255,255,255,0.68)) 62%,
          rgba(148,163,184,0.10) 78%,
          rgba(255,255,255,0) 100%
        );
        filter: blur(5px);
        opacity: 0.78;
        will-change: transform, opacity;
        transition: opacity 320ms ease;
      }
      [data-theme="dark"] .sk-gleam {
        background: linear-gradient(
          90deg,
          rgba(255,255,255,0) 0%,
          rgba(255,255,255,0.06) 24%,
          rgba(255,255,255,0.42) 48%,
          color-mix(in srgb, var(--accent) 55%, #ffffff) 56%,
          rgba(255,255,255,0.08) 76%,
          rgba(255,255,255,0) 100%
        );
        mix-blend-mode: screen;
      }
      .sk-card.is-loaded .sk-gleam {
        opacity: 0;
      }
    `,
    js: `
      const card = document.getElementById('skCard');
      const gleam = document.getElementById('skGleam');
      let autoPos = -20;
      let loaded = false;

      card.addEventListener('click', () => {
        loaded = !loaded;
        card.classList.toggle('is-loaded', loaded);
        if (!loaded) autoPos = -130;
      });

      FORMA.onUpdate(({ params }) => {
        gleam.style.width = (Number(params.gleamWidth) || 112) + 'px';
      });

      FORMA.createLoop(({ dt }) => {
        const w = Number(FORMA.params.gleamWidth) || 112;
        gleam.style.width = w + 'px';
        if (!loaded) {
          const spd = Number(FORMA.params.sweepSpeed) || 1.0;
          autoPos += dt * 330 * spd;
          if (autoPos > 480) autoPos = -w - 80;
          gleam.style.transform = 'translate3d(' + autoPos.toFixed(1) + 'px, 0, 0) skewX(-32deg)';
        }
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
    summaryZh: '悬浮于深空舞台的五球钛金属镜面牛顿摆，精准呈现动量碰撞传递、高光球体与微弱撞击蓝光。',
    summaryEn: "Five-ball titanium Newton's cradle floating on a dark stage with authentic collision momentum transfer and cyan impact sparks.",
    tags: ['加载状态', '暗黑质感'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'swingDeg', labelZh: '最大摆角', labelEn: 'Swing Angle', type: 'range', defaultValue: 40, min: 18, max: 54, step: 2, unit: '°' },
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
        width: min(400px, 92vw);
        height: min(260px, 80vh);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: grab;
      }
      .nc-wrap:active { cursor: grabbing; }
      #ncCanvas { width: 100%; height: 100%; display: block; }
    `,
    js: `
      const wrap = document.getElementById('ncWrap');
      const canvas = document.getElementById('ncCanvas');
      const ctx = canvas.getContext('2d');
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = 400, H = 260;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.scale(dpr, dpr);

      const N = 5;
      const R = 17;
      const L = 132;
      const topY = 44;
      const startX = W / 2 - ((N - 1) * R * 2) / 2;

      let phase = 0.7;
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
        manualAngle = FORMA.clamp(((e.clientX - r.left) / r.width - 0.5) * 1.5, -0.95, 0.95);
      });
      wrap.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const r = wrap.getBoundingClientRect();
        manualAngle = FORMA.clamp(((e.clientX - r.left) / r.width - 0.5) * 1.5, -0.95, 0.95);
      });
      window.addEventListener('pointerup', () => {
        if (!dragging) return;
        dragging = false;
        phase = manualAngle < 0 ? -Math.PI / 2 : Math.PI / 2;
        impactGlow = 0.9;
      });
      wrap.addEventListener('click', () => { impactGlow = 1; });

      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt }) => {
        const maxRad = ((Number(FORMA.params.swingDeg) || 40) * Math.PI) / 180;
        const spd = Number(FORMA.params.speedMul) || 1.0;
        const [ar, ag, ab] = hexToRgb(String(FORMA.params.accent || '#38bdf8'));
        const isDark = FORMA.theme === 'dark';

        if (!dragging) phase += dt * 3.25 * spd;
        const wave = dragging ? manualAngle / Math.max(0.2, maxRad) : Math.sin(phase);
        const curSign = wave >= 0 ? 1 : -1;
        if (!dragging && curSign !== lastSign) {
          impactGlow = 1.0;
          lastSign = curSign;
        }
        impactGlow = Math.max(0, impactGlow - dt * 3.4);

        ctx.clearRect(0, 0, W, H);

        // Precision machined top beam
        const railL = startX - 38;
        const railR = startX + (N - 1) * R * 2 + 38;
        const barGrad = ctx.createLinearGradient(railL, topY, railR, topY);
        barGrad.addColorStop(0, isDark ? 'rgba(255,255,255,0)' : 'rgba(15,23,42,0)');
        barGrad.addColorStop(0.15, isDark ? 'rgba(148,163,184,0.35)' : 'rgba(100,116,139,0.4)');
        barGrad.addColorStop(0.5, isDark ? 'rgba(226,232,240,0.68)' : 'rgba(51,65,85,0.6)');
        barGrad.addColorStop(0.85, isDark ? 'rgba(148,163,184,0.35)' : 'rgba(100,116,139,0.4)');
        barGrad.addColorStop(1, isDark ? 'rgba(255,255,255,0)' : 'rgba(15,23,42,0)');
        ctx.strokeStyle = barGrad;
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(railL, topY);
        ctx.lineTo(railR, topY);
        ctx.stroke();

        const angles = [0, 0, 0, 0, 0];
        if (wave < 0) {
          angles[0] = wave * maxRad;
          angles[1] = wave * maxRad * 0.025;
        } else {
          angles[4] = wave * maxRad;
          angles[3] = wave * maxRad * 0.025;
        }

        for (let i = 0; i < N; i++) {
          const ax = startX + i * R * 2;
          const ang = angles[i];
          const bx = ax + Math.sin(ang) * L;
          const by = topY + Math.cos(ang) * L;

          // Wire
          ctx.beginPath();
          ctx.moveTo(ax, topY + 2);
          ctx.lineTo(bx, by - R + 2);
          ctx.strokeStyle = isDark ? 'rgba(148,163,184,0.28)' : 'rgba(100,116,139,0.35)';
          ctx.lineWidth = 1.1;
          ctx.stroke();

          // Soft ambient floor reflection
          const lift = Math.max(0, (topY + L) - by);
          const refOp = FORMA.clamp(0.18 - lift / 260, 0.02, 0.18);
          ctx.fillStyle = 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (refOp * (0.5 + impactGlow * 0.8)).toFixed(3) + ')';
          ctx.beginPath();
          ctx.ellipse(bx, 224, Math.max(5, 14 - lift * 0.14), 3, 0, 0, Math.PI * 2);
          ctx.fill();

          // Impact plasma bloom
          if (impactGlow > 0.02 && (i === 1 || i === 3 || i === 2)) {
            const ig = ctx.createRadialGradient(bx, by, 4, bx, by, 34);
            ig.addColorStop(0, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (impactGlow * 0.42).toFixed(3) + ')');
            ig.addColorStop(1, 'rgba(' + ar + ',' + ag + ',' + ab + ',0)');
            ctx.fillStyle = ig;
            ctx.beginPath();
            ctx.arc(bx, by, 34, 0, Math.PI * 2);
            ctx.fill();
          }

          // Specular obsidian-titanium sphere
          const sg = ctx.createRadialGradient(bx - 5.5, by - 6.5, 1.5, bx, by, R);
          if (isDark) {
            sg.addColorStop(0, '#ffffff');
            sg.addColorStop(0.22, '#cbd5e1');
            sg.addColorStop(0.62, '#334155');
            sg.addColorStop(1, '#090d16');
          } else {
            sg.addColorStop(0, '#ffffff');
            sg.addColorStop(0.32, '#e2e8f0');
            sg.addColorStop(0.75, '#64748b');
            sg.addColorStop(1, '#1e293b');
          }
          ctx.fillStyle = sg;
          ctx.beginPath();
          ctx.arc(bx, by, R - 0.3, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.24 + impactGlow * 0.62).toFixed(3) + ')';
          ctx.lineWidth = 1.1;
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
    titleEn: 'Mobius Liquid Loop Spinner',
    summaryZh: '纯白舞台上晶莹剔透的双壁玻璃莫比乌斯管道，一束发光液态蔚蓝流体沿无限拓扑回路持续流动。',
    summaryEn: 'A luminous azure liquid ribbon gliding seamlessly through a hollow translucent glass infinity tube on a pure light stage.',
    tags: ['加载状态', '光学材质'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'flowSpeed', labelZh: '液滴流速', labelEn: 'Liquid Speed', type: 'range', defaultValue: 1.05, min: 0.4, max: 2.4, step: 0.05, unit: 'x' },
      { key: 'streamLen', labelZh: '液带长度', labelEn: 'Stream Arc', type: 'range', defaultValue: 0.42, min: 0.18, max: 0.68, step: 0.02 },
      { key: 'accent', labelZh: '流体色调', labelEn: 'Liquid Accent', type: 'color', defaultValue: '#0ea5e9' },
    ],
    html: `
      <div class="mob-wrap" id="mobWrap">
        <canvas id="mobCanvas"></canvas>
      </div>
    `,
    css: `
      .mob-wrap {
        width: min(440px, 92vw);
        height: min(240px, 78vh);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
      }
      #mobCanvas { width: 100%; height: 100%; display: block; }
    `,
    js: `
      const wrap = document.getElementById('mobWrap');
      const canvas = document.getElementById('mobCanvas');
      const ctx = canvas.getContext('2d');
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = 440, H = 240;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.scale(dpr, dpr);

      const idle = FORMA.createIdleController(wrap, 2400);
      const oxSp = new FORMA.Spring(0, { stiffness: 170, damping: 20 });
      const oySp = new FORMA.Spring(0, { stiffness: 170, damping: 20 });
      let phase = 1.45;
      let dir = 1;

      function hexToRgb(hex) {
        const clean = (hex || '#0ea5e9').replace('#', '');
        const n = parseInt(clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean, 16);
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      // Smooth figure-8 parametric curve with generous circular lobes
      function fig8(t, rx, ry, ox, oy) {
        const s = Math.sin(t);
        const c = Math.cos(t);
        const d = 1 + 0.72 * s * s;
        return {
          x: W / 2 + ox + (rx * c) / d,
          y: H / 2 + oy + (ry * s * c) / d
        };
      }

      wrap.addEventListener('pointermove', (e) => {
        const r = wrap.getBoundingClientRect();
        oxSp.set(((e.clientX - r.left) / r.width - 0.5) * 14);
        oySp.set(((e.clientY - r.top) / r.height - 0.5) * 10);
      });
      wrap.addEventListener('pointerleave', () => { oxSp.set(0); oySp.set(0); });
      wrap.addEventListener('click', () => {
        dir *= -1;
        phase += 0.9;
      });

      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          oxSp.set(Math.sin(elapsed * 0.65) * 2.5);
          oySp.set(Math.cos(elapsed * 0.8) * 2);
        }
        const ox = oxSp.step(dt) * 0.4;
        const oy = oySp.step(dt) * 0.4;
        const spd = Number(FORMA.params.flowSpeed) || 1.05;
        const streamFrac = Number(FORMA.params.streamLen) || 0.42;
        const [r, g, b] = hexToRgb(String(FORMA.params.accent || '#0ea5e9'));
        const isDark = FORMA.theme === 'dark';

        phase += dt * 1.42 * spd * dir;
        ctx.clearRect(0, 0, W, H);

        const rx = 144, ry = 136;

        // Build base glass tube path
        const buildPath = (dy) => {
          ctx.beginPath();
          for (let i = 0; i <= 180; i++) {
            const t = (i / 180) * Math.PI * 2;
            const p = fig8(t, rx, ry, ox, oy + dy);
            if (i === 0) ctx.moveTo(p.x, p.y);
            else ctx.lineTo(p.x, p.y);
          }
          ctx.closePath();
        };

        // 1. Soft outer drop shadow & glass wall stroke
        ctx.save();
        buildPath(0);
        ctx.shadowColor = isDark ? 'rgba(0,0,0,0.65)' : 'rgba(148,163,184,0.28)';
        ctx.shadowBlur = 18;
        ctx.shadowOffsetY = 6;
        ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.16)' : 'rgba(203,213,225,0.88)';
        ctx.lineWidth = 22;
        ctx.lineJoin = 'round';
        ctx.stroke();
        ctx.restore();

        // 2. Translucent hollow glass interior
        buildPath(0);
        ctx.strokeStyle = isDark ? 'rgba(18,22,30,0.92)' : 'rgba(248,250,252,0.96)';
        ctx.lineWidth = 19;
        ctx.stroke();

        // 3. Subtle inner double-wall specular rim
        buildPath(-0.5);
        ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.10)' : 'rgba(226,232,240,0.72)';
        ctx.lineWidth = 11.5;
        ctx.stroke();

        buildPath(-0.5);
        ctx.strokeStyle = isDark ? 'rgba(14,18,26,0.92)' : 'rgba(255,255,255,0.96)';
        ctx.lineWidth = 9.5;
        ctx.stroke();

        // 4. Single continuous flowing azure liquid ribbon inside the glass channel
        const segs = 72;
        const arcRad = Math.PI * 2 * streamFrac;
        for (let i = segs; i >= 1; i--) {
          const u = 1 - i / segs; // 0 = tail, 1 = leading droplet
          const t0 = phase - dir * (i / segs) * arcRad;
          const t1 = phase - dir * ((i - 1) / segs) * arcRad;
          const p0 = fig8(t0, rx, ry, ox, oy);
          const p1 = fig8(t1, rx, ry, ox, oy);

          // Color shifts from deep cobalt in body to bright ice-cyan at leading droplet
          const cr = Math.round(r * (0.28 + 0.72 * u) + (u > 0.75 ? (u - 0.75) * 320 : 0));
          const cg = Math.round(g * (0.52 + 0.48 * u) + (u > 0.75 ? (u - 0.75) * 200 : 0));
          const cb = Math.min(255, Math.round(b * 1.06));
          const alpha = Math.pow(u, 0.75) * 0.94;
          const lw = 3.2 + Math.sin(Math.pow(u, 0.7) * Math.PI * 0.85) * 8.2;

          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.strokeStyle = 'rgba(' + Math.min(255, cr) + ',' + Math.min(255, cg) + ',' + cb + ',' + alpha.toFixed(3) + ')';
          ctx.lineWidth = lw;
          ctx.lineCap = 'round';
          ctx.stroke();
        }

        // Specular liquid core highlight along leading half of droplet
        for (let i = Math.floor(segs * 0.55); i >= 1; i--) {
          const u = 1 - i / (segs * 0.55);
          const t0 = phase - dir * (i / segs) * arcRad;
          const t1 = phase - dir * ((i - 1) / segs) * arcRad;
          const p0 = fig8(t0, rx, ry, ox, oy - 1.4);
          const p1 = fig8(t1, rx, ry, ox, oy - 1.4);
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.strokeStyle = 'rgba(255,255,255,' + (u * 0.58).toFixed(3) + ')';
          ctx.lineWidth = 1.6 + u * 2.4;
          ctx.lineCap = 'round';
          ctx.stroke();
        }

        // Glowing leading liquid droplet head
        const head = fig8(phase, rx, ry, ox, oy);
        const glow = ctx.createRadialGradient(head.x, head.y, 1, head.x, head.y, 20);
        glow.addColorStop(0, 'rgba(255,255,255,0.96)');
        glow.addColorStop(0.32, 'rgba(' + Math.min(255, r + 60) + ',' + Math.min(255, g + 50) + ',255,0.78)');
        glow.addColorStop(1, 'rgba(' + r + ',' + g + ',' + b + ',0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(head.x, head.y, 20, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(head.x, head.y, 4.2, 0, Math.PI * 2);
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
    summaryZh: '三层 60° 交错倾角原子椭圆轨道携带发光卫星电子高速巡航，周期性同步收缩并绽放冰蓝谐振脉冲环。',
    summaryEn: 'Three tilted 60-degree atomic elliptical orbits carrying luminous electron nodes that periodically converge into a resonant sync pulse.',
    tags: ['加载状态', '暗黑质感'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'orbitR', labelZh: '轨道半径', labelEn: 'Orbit Radius', type: 'range', defaultValue: 96, min: 64, max: 118, step: 2, unit: 'px' },
      { key: 'syncPace', labelZh: '同步节奏', labelEn: 'Sync Pace', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.05, unit: 'x' },
      { key: 'accent', labelZh: '节点光色', labelEn: 'Node Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="os-wrap" id="osWrap">
        <canvas id="osCanvas"></canvas>
      </div>
    `,
    css: `
      .os-wrap {
        width: min(360px, 90vw);
        height: min(300px, 84vh);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
      }
      #osCanvas { width: 100%; height: 100%; display: block; }
    `,
    js: `
      const wrap = document.getElementById('osWrap');
      const canvas = document.getElementById('osCanvas');
      const ctx = canvas.getContext('2d');
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = 360, H = 300;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.scale(dpr, dpr);

      const idle = FORMA.createIdleController(wrap, 2400);
      const syncSp = new FORMA.Spring(0, { stiffness: 150, damping: 18 });
      let cycleT = 0;
      let forceSync = false;

      const electrons = [
        { tilt: 0, phase: 0.3, speed: 1.75 },
        { tilt: Math.PI / 3, phase: 2.4, speed: 2.05 },
        { tilt: (Math.PI * 2) / 3, phase: 4.5, speed: 1.55 },
      ];

      function hexToRgb(hex) {
        const clean = (hex || '#38bdf8').replace('#', '');
        const n = parseInt(clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean, 16);
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      wrap.addEventListener('pointerenter', () => { forceSync = true; syncSp.set(1); });
      wrap.addEventListener('pointerleave', () => { forceSync = false; syncSp.set(0); });
      wrap.addEventListener('click', () => {
        idle.markInput();
        forceSync = !forceSync;
        syncSp.set(forceSync ? 1 : 0);
      });

      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt, elapsed }) => {
        const baseR = Number(FORMA.params.orbitR) || 96;
        const pace = Number(FORMA.params.syncPace) || 1.0;
        const [r, g, b] = hexToRgb(String(FORMA.params.accent || '#38bdf8'));
        const isDark = FORMA.theme === 'dark';

        if (idle.idle && !forceSync) {
          cycleT = (cycleT + dt * pace) % 3.6;
          // Sync resonance window peaks cleanly around t=1.15..1.65s
          const wantSync = cycleT >= 1.05 && cycleT <= 1.72;
          syncSp.set(wantSync ? 1 : 0);
        }

        const sy = FORMA.clamp(syncSp.step(dt), 0, 1);
        const cx = W / 2;
        const cy = H / 2;
        ctx.clearRect(0, 0, W, H);

        // Whisper-soft deep-space ambient glow (keeps obsidian pure black)
        const amb = ctx.createRadialGradient(cx, cy, 2, cx, cy, baseR * 1.2);
        amb.addColorStop(0, 'rgba(' + r + ',' + g + ',' + b + ',' + (0.10 + sy * 0.10).toFixed(3) + ')');
        amb.addColorStop(0.5, 'rgba(' + r + ',' + g + ',' + b + ',' + (0.03 + sy * 0.04).toFixed(3) + ')');
        amb.addColorStop(1, 'rgba(' + r + ',' + g + ',' + b + ',0)');
        ctx.fillStyle = amb;
        ctx.beginPath();
        ctx.arc(cx, cy, baseR * 1.2, 0, Math.PI * 2);
        ctx.fill();

        // Delicate outer dotted calibration ring
        ctx.save();
        ctx.setLineDash([1.5, 7.5]);
        ctx.beginPath();
        ctx.arc(cx, cy, baseR * 1.06, 0, Math.PI * 2);
        ctx.strokeStyle = isDark ? 'rgba(147,197,253,0.16)' : 'rgba(15,23,42,0.12)';
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.restore();

        // Outer resonant sync ring (brightens cleanly during convergence!)
        const ringR = baseR * (0.94 - sy * 0.06);
        ctx.beginPath();
        ctx.arc(cx, cy, ringR, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(' + Math.min(255, r + 85) + ',' + Math.min(255, g + 45) + ',255,' + (0.08 + sy * 0.44).toFixed(3) + ')';
        ctx.lineWidth = 0.9 + sy * 0.8;
        ctx.stroke();

        // Inner resonant ring
        ctx.beginPath();
        ctx.arc(cx, cy, baseR * (0.60 - sy * 0.04), 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(' + Math.min(255, r + 75) + ',' + Math.min(255, g + 40) + ',255,' + (0.06 + sy * 0.28).toFixed(3) + ')';
        ctx.lineWidth = 0.9;
        ctx.stroke();

        // 3 tilted atomic elliptical orbits + crisp electron stars
        const rx = baseR * (0.94 - sy * 0.12);
        const ry = baseR * (0.34 + sy * 0.38);

        for (let i = 0; i < electrons.length; i++) {
          const el = electrons[i];
          el.phase += dt * el.speed * pace * (1 + sy * 0.55);
          const tilt = el.tilt + elapsed * 0.12 * pace;

          // Crisp hairline tilted elliptical path
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(tilt);
          ctx.beginPath();
          ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
          ctx.strokeStyle = isDark
            ? 'rgba(' + Math.min(255, r + 85) + ',' + Math.min(255, g + 45) + ',255,' + (0.24 + sy * 0.26).toFixed(3) + ')'
            : 'rgba(15,23,42,0.18)';
          ctx.lineWidth = 0.95;
          ctx.stroke();

          // Fine luminous electron tail along ellipse
          const tailSegs = 18;
          for (let s = tailSegs; s >= 1; s--) {
            const u = 1 - s / tailSegs;
            const a0 = el.phase - s * 0.05;
            const a1 = el.phase - (s - 1) * 0.05;
            ctx.beginPath();
            ctx.moveTo(Math.cos(a0) * rx, Math.sin(a0) * ry);
            ctx.lineTo(Math.cos(a1) * rx, Math.sin(a1) * ry);
            ctx.strokeStyle = 'rgba(' + Math.min(255, r + 95) + ',' + Math.min(255, g + 65) + ',255,' + (u * u * 0.72).toFixed(3) + ')';
            ctx.lineWidth = 0.6 + u * 1.4;
            ctx.lineCap = 'round';
            ctx.stroke();
          }

          // Pinpoint electron head + tight blue halo
          const ex = Math.cos(el.phase) * rx;
          const ey = Math.sin(el.phase) * ry;
          const eg = ctx.createRadialGradient(ex, ey, 0.4, ex, ey, 8.5 + sy * 2.5);
          eg.addColorStop(0, '#ffffff');
          eg.addColorStop(0.32, 'rgba(' + r + ',' + g + ',' + b + ',0.78)');
          eg.addColorStop(1, 'rgba(' + r + ',' + g + ',' + b + ',0)');
          ctx.fillStyle = eg;
          ctx.beginPath();
          ctx.arc(ex, ey, 8.5 + sy * 2.5, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(ex, ey, 2.2 + sy * 0.4, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // Crisp ringed center nucleus (pinpoint white dot + tight blue halo + thin ring)
        const nucHalo = 18 + Math.sin(elapsed * 3.2) * 1.4 + sy * 3;
        const ng = ctx.createRadialGradient(cx, cy, 0.5, cx, cy, nucHalo);
        ng.addColorStop(0, '#ffffff');
        ng.addColorStop(0.24, 'rgba(191,232,255,0.88)');
        ng.addColorStop(0.52, 'rgba(' + r + ',' + g + ',' + b + ',0.32)');
        ng.addColorStop(1, 'rgba(' + r + ',' + g + ',' + b + ',0)');
        ctx.fillStyle = ng;
        ctx.beginPath();
        ctx.arc(cx, cy, nucHalo, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.arc(cx, cy, 12 + sy * 1.5, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(' + Math.min(255, r + 90) + ',' + Math.min(255, g + 55) + ',255,' + (0.38 + sy * 0.28).toFixed(3) + ')';
        ctx.lineWidth = 1.05;
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(cx, cy, 3.1 + sy * 0.4, 0, Math.PI * 2);
        ctx.fill();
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
    summaryZh: '纯白编辑级空状态卡片，上方三层轻盈叠卡围绕呼吸发光的天蓝星芒玻璃徽标舒缓浮动，底部配深邃黑曜石胶囊按钮。',
    summaryEn: 'Serene editorial empty-state card featuring softly fanning translucent cards behind a breathing sky-blue sparkle glass badge and obsidian pill CTA.',
    tags: ['加载状态', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'breathAmp', labelZh: '呼吸幅度', labelEn: 'Breath Depth', type: 'range', defaultValue: 1.0, min: 0.4, max: 1.8, step: 0.1, unit: 'x' },
      { key: 'haloGlow', labelZh: '光晕强度', labelEn: 'Halo Glow', type: 'range', defaultValue: 0.9, min: 0.3, max: 1.5, step: 0.1 },
      { key: 'accent', labelZh: '徽标蓝调', labelEn: 'Badge Accent', type: 'color', defaultValue: '#0ea5e9' },
    ],
    html: `
      <div class="em-card" id="emCard">
        <div class="em-visual">
          <div class="em-aura" id="emAura"></div>
          <div class="em-ghost em-ghost-l" id="emGhostL"></div>
          <div class="em-ghost em-ghost-r" id="emGhostR"></div>
          <div class="em-badge" id="emBadge">
            <svg viewBox="0 0 28 28" width="24" height="24" fill="none">
              <path d="M14 4.5 C14.6 10.2 17.8 13.4 23.5 14 C17.8 14.6 14.6 17.8 14 23.5 C13.4 17.8 10.2 14.6 4.5 14 C10.2 13.4 13.4 10.2 14 4.5 Z" stroke="var(--accent)" stroke-width="1.9" fill="color-mix(in srgb, var(--accent) 18%, white)" stroke-linejoin="round" />
            </svg>
          </div>
        </div>
        <div class="em-title" id="emTitle">No Collections Yet</div>
        <div class="em-sub" id="emSub">Create your first curated motion board.</div>
        <button class="em-cta" id="emCta" type="button">+ New Board</button>
      </div>
    `,
    css: `
      .em-card {
        width: min(312px, 88vw);
        padding: 34px 28px 28px;
        border-radius: 24px;
        background: var(--card-bg);
        border: 1px solid rgba(148,163,184,0.18);
        box-shadow: 0 18px 44px rgba(15,23,42,0.06), 0 1px 3px rgba(15,23,42,0.04);
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
      }
      [data-theme="dark"] .em-card {
        border-color: rgba(255,255,255,0.1);
        box-shadow: 0 22px 50px rgba(0,0,0,0.45);
      }
      .em-visual {
        position: relative;
        width: 140px;
        height: 92px;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-bottom: 14px;
      }
      .em-aura {
        position: absolute;
        width: 96px;
        height: 96px;
        border-radius: 50%;
        background: radial-gradient(circle, color-mix(in srgb, var(--accent) 36%, transparent) 0%, color-mix(in srgb, var(--accent) 10%, transparent) 48%, transparent 72%);
        pointer-events: none;
        will-change: transform, opacity;
      }
      .em-ghost {
        position: absolute;
        width: 44px;
        height: 44px;
        border-radius: 12px;
        background: rgba(248, 250, 252, 0.85);
        border: 1px solid rgba(148, 163, 184, 0.24);
        box-shadow: 0 6px 16px rgba(15, 23, 42, 0.04);
        will-change: transform;
      }
      [data-theme="dark"] .em-ghost {
        background: rgba(30, 41, 59, 0.6);
        border-color: rgba(255, 255, 255, 0.12);
      }
      .em-ghost::after {
        content: '';
        position: absolute;
        left: 8px;
        right: 12px;
        top: 12px;
        height: 3px;
        border-radius: 99px;
        background: rgba(148, 163, 184, 0.25);
        box-shadow: 0 7px 0 rgba(148, 163, 184, 0.16), 0 14px 0 rgba(148, 163, 184, 0.12);
      }
      .em-badge {
        position: relative;
        z-index: 2;
        width: 52px;
        height: 52px;
        border-radius: 15px;
        background: linear-gradient(155deg, rgba(255,255,255,0.96) 0%, color-mix(in srgb, var(--accent) 16%, #f0f9ff) 100%);
        border: 1px solid color-mix(in srgb, var(--accent) 32%, rgba(255,255,255,0.85));
        box-shadow: 0 10px 24px color-mix(in srgb, var(--accent) 26%, transparent), inset 0 1px 1px rgba(255,255,255,0.95);
        display: flex;
        align-items: center;
        justify-content: center;
        will-change: transform;
      }
      [data-theme="dark"] .em-badge {
        background: linear-gradient(155deg, rgba(30,41,59,0.92) 0%, color-mix(in srgb, var(--accent) 24%, #0f172a) 100%);
      }
      .em-title {
        font-size: 15px;
        font-weight: 680;
        letter-spacing: -0.02em;
        color: var(--ink);
        margin-bottom: 5px;
      }
      .em-sub {
        font-size: 11.5px;
        line-height: 1.45;
        color: var(--ink-3);
        margin-bottom: 18px;
      }
      .em-cta {
        height: 32px;
        padding: 0 18px;
        border-radius: 999px;
        border: none;
        background: #0f172a;
        color: #ffffff;
        font-size: 11.5px;
        font-weight: 600;
        letter-spacing: -0.01em;
        cursor: pointer;
        box-shadow: 0 8px 18px rgba(15, 23, 42, 0.18);
        will-change: transform;
        transition: background-color 220ms ease, box-shadow 220ms ease;
      }
      .em-cta:hover {
        background: #1e293b;
        box-shadow: 0 10px 22px rgba(15, 23, 42, 0.26);
      }
      [data-theme="dark"] .em-cta {
        background: #f8fafc;
        color: #0f172a;
      }
      [data-theme="dark"] .em-cta:hover {
        background: #ffffff;
        box-shadow: 0 10px 24px rgba(248, 250, 252, 0.22);
      }
    `,
    js: `
      const card = document.getElementById('emCard');
      const aura = document.getElementById('emAura');
      const ghostL = document.getElementById('emGhostL');
      const ghostR = document.getElementById('emGhostR');
      const badge = document.getElementById('emBadge');
      const cta = document.getElementById('emCta');
      const titleEl = document.getElementById('emTitle');

      const btnScale = new FORMA.Spring(1, { stiffness: 360, damping: 20 });
      const btnHover = new FORMA.Spring(0, { stiffness: 280, damping: 22 });
      const hoverSp = new FORMA.Spring(0, { stiffness: 190, damping: 20 });
      let count = 0;
      let resetTimer = 0;

      card.addEventListener('pointerenter', () => hoverSp.set(1));
      card.addEventListener('pointerleave', () => hoverSp.set(0));
      cta.addEventListener('pointerenter', () => btnHover.set(1));
      cta.addEventListener('pointerleave', () => { btnHover.set(0); btnScale.set(1); });
      cta.addEventListener('pointerdown', () => btnScale.set(0.94));
      window.addEventListener('pointerup', () => btnScale.set(1));
      cta.addEventListener('click', () => {
        count++;
        btnScale.impulse(2.0);
        titleEl.textContent = 'Board #' + count + ' Created';
        cta.textContent = '✓ Opened';
        clearTimeout(resetTimer);
        resetTimer = setTimeout(() => {
          titleEl.textContent = 'No Collections Yet';
          cta.textContent = '+ New Board';
        }, 1700);
      });

      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt, elapsed }) => {
        const amp = Number(FORMA.params.breathAmp) || 1.0;
        const glow = Number(FORMA.params.haloGlow) || 0.9;
        const h = hoverSp.step(dt);
        const bs = btnScale.step(dt);
        const bh = btnHover.step(dt);

        const breath = Math.sin(elapsed * 2.1);
        const floatY = breath * 4.5 * amp;
        const fan = (1 + breath * 0.12 * amp) + h * 0.28;

        aura.style.transform = 'scale(' + (0.94 + (breath * 0.5 + 0.5) * 0.24 * amp).toFixed(3) + ')';
        aura.style.opacity = FORMA.clamp((0.55 + (breath * 0.5 + 0.5) * 0.45) * glow, 0.15, 1).toFixed(3);

        ghostL.style.transform = 'translate3d(' + (-26 * fan).toFixed(1) + 'px,' + (4 + floatY * 0.5).toFixed(1) + 'px,0) rotate(' + (-11 - h * 5).toFixed(1) + 'deg)';
        ghostR.style.transform = 'translate3d(' + (26 * fan).toFixed(1) + 'px,' + (4 + floatY * 0.5).toFixed(1) + 'px,0) rotate(' + (11 + h * 5).toFixed(1) + 'deg)';
        badge.style.transform = 'translate3d(0,' + floatY.toFixed(2) + 'px,0) scale(' + (1 + breath * 0.025 * amp + h * 0.04).toFixed(3) + ')';
        cta.style.transform = 'translate3d(0,' + (-bh * 1.5).toFixed(2) + 'px,0) scale(' + (bs + bh * 0.025).toFixed(4) + ')';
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
    summaryZh: '深空舞台中央的 Apple Silicon 处理器封装芯片，四向对称延伸的 45° 折线 PCB 算力总线由内向外逐级点亮终端焊点。',
    summaryEn: 'Dark-stage processor die launching luminous cyan boot signals outward along symmetrical 45-degree PCB traces to illuminate outer terminal nodes.',
    tags: ['加载状态', '暗黑质感'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'waveSpeed', labelZh: '唤醒波速', labelEn: 'Boot Speed', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.2, step: 0.05, unit: 'x' },
      { key: 'glowBoost', labelZh: '核心辉光', labelEn: 'Trace Glow', type: 'range', defaultValue: 1.0, min: 0.4, max: 1.6, step: 0.1 },
      { key: 'accent', labelZh: '算力光色', labelEn: 'Silicon Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="chip-stage" id="chipStage">
        <canvas id="chipCanvas"></canvas>
      </div>
    `,
    css: `
      .chip-stage {
        width: min(480px, 94vw);
        height: min(310px, 84vh);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
      }
      #chipCanvas { width: 100%; height: 100%; display: block; }
    `,
    js: `
      const chipStage = document.getElementById('chipStage');
      const canvas = document.getElementById('chipCanvas');
      const ctx = canvas.getContext('2d');
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = 480, H = 310;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.scale(dpr, dpr);

      const cx = W / 2, cy = H / 2;
      const die = 42; // half-size of 84x84 chip die

      // Build symmetrical 4-sided 45-degree PCB traces with exact segment lengths
      const traces = [];
      function addTrace(pts) {
        let total = 0;
        const segs = [];
        for (let i = 0; i < pts.length - 1; i++) {
          const len = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
          segs.push({ x0: pts[i][0], y0: pts[i][1], x1: pts[i + 1][0], y1: pts[i + 1][1], len, acc: total });
          total += len;
        }
        traces.push({ pts, segs, total, end: pts[pts.length - 1] });
      }

      // Left & Right fanning traces (7 each side)
      const sideOffsets = [-30, -20, -10, 0, 10, 20, 30];
      const sideReach = [118, 134, 148, 156, 148, 134, 118];
      const sideSpread = [-62, -40, -19, 0, 19, 40, 62];
      for (let side of [-1, 1]) {
        for (let i = 0; i < sideOffsets.length; i++) {
          const y0 = cy + sideOffsets[i];
          const y1 = cy + sideSpread[i];
          const xStart = cx + side * die;
          const xBend1 = cx + side * (die + 24 + Math.abs(3 - i) * 6);
          const dy = Math.abs(y1 - y0);
          const xBend2 = xBend1 + side * dy;
          const xEnd = cx + side * sideReach[i];
          if (dy < 1) {
            addTrace([[xStart, y0], [xEnd, y0]]);
          } else {
            addTrace([[xStart, y0], [xBend1, y0], [xBend2, y1], [xEnd, y1]]);
          }
        }
      }

      // Top & Bottom fanning traces (5 each side)
      const tbOffsets = [-24, -12, 0, 12, 24];
      const tbSpread = [-58, -28, 0, 28, 58];
      const tbReach = [94, 106, 112, 106, 94];
      for (let side of [-1, 1]) {
        for (let i = 0; i < tbOffsets.length; i++) {
          const x0 = cx + tbOffsets[i];
          const x1 = cx + tbSpread[i];
          const yStart = cy + side * die;
          const yBend1 = cy + side * (die + 16 + Math.abs(2 - i) * 4);
          const dx = Math.abs(x1 - x0);
          const yBend2 = yBend1 + side * dx;
          const yEnd = cy + side * tbReach[i];
          if (dx < 1) {
            addTrace([[x0, yStart], [x0, yEnd]]);
          } else {
            addTrace([[x0, yStart], [x0, yBend1], [x1, yBend2], [x1, yEnd]]);
          }
        }
      }

      let bootClock = 0.25;

      function hexToRgb(hex) {
        const clean = (hex || '#38bdf8').replace('#', '');
        const n = parseInt(clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean, 16);
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      function sampleTrace(tr, frac) {
        const dist = FORMA.clamp(frac, 0, 1) * tr.total;
        for (let i = 0; i < tr.segs.length; i++) {
          const s = tr.segs[i];
          if (dist <= s.acc + s.len || i === tr.segs.length - 1) {
            const u = s.len > 0 ? (dist - s.acc) / s.len : 0;
            return [s.x0 + (s.x1 - s.x0) * u, s.y0 + (s.y1 - s.y0) * u];
          }
        }
        return tr.end;
      }

      chipStage.addEventListener('click', () => { bootClock = 2.65; });
      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt }) => {
        const spd = Number(FORMA.params.waveSpeed) || 1.0;
        const glow = Number(FORMA.params.glowBoost) || 1.0;
        const [r, g, b] = hexToRgb(String(FORMA.params.accent || '#38bdf8'));
        const isDark = FORMA.theme === 'dark';

        // 5.2s cycle: 0..2.2s progressive die wake & rim energize, 2.2..3.9s crisp outward PCB surge wave, 3.9..5.2s settle & loop
        bootClock = (bootClock + dt * spd) % 5.2;
        const wake = FORMA.smoothstep(0.15, 2.1, bootClock);
        const wave = FORMA.smoothstep(2.25, 3.85, bootClock);
        const fadeOut = bootClock > 4.45 ? 1 - FORMA.smoothstep(4.45, 5.15, bootClock) : 1;
        const dieGlow = wake * fadeOut;
        const online = FORMA.smoothstep(3.4, 3.95, bootClock) * fadeOut;

        ctx.clearRect(0, 0, W, H);

        // Subtle ambient chip bloom
        const amb = ctx.createRadialGradient(cx, cy, 16, cx, cy, 165);
        amb.addColorStop(0, 'rgba(' + r + ',' + g + ',' + b + ',' + (0.14 * dieGlow * glow).toFixed(3) + ')');
        amb.addColorStop(0.55, 'rgba(' + r + ',' + g + ',' + b + ',' + (0.04 * wave * fadeOut).toFixed(3) + ')');
        amb.addColorStop(1, 'rgba(' + r + ',' + g + ',' + b + ',0)');
        ctx.fillStyle = amb;
        ctx.beginPath();
        ctx.arc(cx, cy, 165, 0, Math.PI * 2);
        ctx.fill();

        // Draw crisp hairline PCB traces + traveling luminous surge wave + refined small solder pads
        for (let i = 0; i < traces.length; i++) {
          const tr = traces[i];

          // Base dormant PCB trace
          ctx.beginPath();
          ctx.moveTo(tr.pts[0][0], tr.pts[0][1]);
          for (let k = 1; k < tr.pts.length; k++) ctx.lineTo(tr.pts[k][0], tr.pts[k][1]);
          ctx.strokeStyle = isDark ? 'rgba(120,175,245,0.12)' : 'rgba(15,23,42,0.12)';
          ctx.lineWidth = 0.95;
          ctx.lineJoin = 'round';
          ctx.stroke();

          // Energized trace beam sweeping outward from chip die
          if (wave > 0.01 && fadeOut > 0.02) {
            const tailStart = Math.max(0, wave - 0.58);
            const steps = 18;
            for (let s = 0; s < steps; s++) {
              const f0 = tailStart + (s / steps) * (wave - tailStart);
              const f1 = tailStart + ((s + 1) / steps) * (wave - tailStart);
              const u = (s + 1) / steps;
              const [x0, y0] = sampleTrace(tr, f0);
              const [x1, y1] = sampleTrace(tr, f1);
              ctx.beginPath();
              ctx.moveTo(x0, y0);
              ctx.lineTo(x1, y1);
              const cr = Math.round(r + (255 - r) * Math.pow(u, 1.4));
              const cg = Math.round(g + (255 - g) * Math.pow(u, 1.4));
              const cb = 255;
              ctx.strokeStyle = 'rgba(' + cr + ',' + cg + ',' + cb + ',' + (Math.pow(u, 1.15) * 0.92 * fadeOut).toFixed(3) + ')';
              ctx.lineWidth = 1.0 + u * 1.45;
              ctx.lineCap = 'round';
              ctx.stroke();
            }

            // Crisp pinpoint leading photon spark along trace
            if (wave < 0.99) {
              const [hx, hy] = sampleTrace(tr, wave);
              const sg = ctx.createRadialGradient(hx, hy, 0.3, hx, hy, 5.5);
              sg.addColorStop(0, 'rgba(255,255,255,' + (0.95 * fadeOut).toFixed(3) + ')');
              sg.addColorStop(0.45, 'rgba(' + r + ',' + g + ',' + b + ',' + (0.55 * fadeOut).toFixed(3) + ')');
              sg.addColorStop(1, 'rgba(' + r + ',' + g + ',' + b + ',0)');
              ctx.fillStyle = sg;
              ctx.beginPath();
              ctx.arc(hx, hy, 5.5, 0, Math.PI * 2);
              ctx.fill();
            }
          }

          // Delicate small solder terminal pad (no giant lollipop glow!)
          const [ex, ey] = tr.end;
          const padLit = FORMA.smoothstep(0.86, 1.0, wave) * fadeOut;
          if (padLit > 0.05) {
            const pg = ctx.createRadialGradient(ex, ey, 0.3, ex, ey, 5.2 * glow);
            pg.addColorStop(0, 'rgba(255,255,255,' + (0.85 * padLit).toFixed(3) + ')');
            pg.addColorStop(0.45, 'rgba(' + r + ',' + g + ',' + b + ',' + (0.42 * padLit).toFixed(3) + ')');
            pg.addColorStop(1, 'rgba(' + r + ',' + g + ',' + b + ',0)');
            ctx.fillStyle = pg;
            ctx.beginPath();
            ctx.arc(ex, ey, 5.2 * glow, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.beginPath();
          ctx.arc(ex, ey, 1.9, 0, Math.PI * 2);
          ctx.fillStyle = padLit > 0.15
            ? 'rgba(224,242,254,' + (0.35 + padLit * 0.65).toFixed(3) + ')'
            : (isDark ? 'rgba(120,175,245,0.18)' : 'rgba(15,23,42,0.18)');
          ctx.fill();
        }

        // Center processor die package
        ctx.save();
        ctx.shadowColor = 'rgba(' + r + ',' + g + ',' + b + ',' + (0.62 * dieGlow * glow).toFixed(3) + ')';
        ctx.shadowBlur = (10 + 18 * dieGlow) * glow;
        ctx.beginPath();
        ctx.roundRect(cx - die, cy - die, die * 2, die * 2, 14);
        const dieGrad = ctx.createLinearGradient(cx - die, cy - die, cx + die, cy + die);
        dieGrad.addColorStop(0, '#162033');
        dieGrad.addColorStop(0.5, '#0b101b');
        dieGrad.addColorStop(1, '#101829');
        ctx.fillStyle = dieGrad;
        ctx.fill();
        ctx.restore();

        // Die perimeter glow border (ramps from dim slate to luminous sapphire-ice)
        ctx.beginPath();
        ctx.roundRect(cx - die, cy - die, die * 2, die * 2, 14);
        ctx.strokeStyle = 'rgba(' + Math.min(255, r + 55) + ',' + Math.min(255, g + 45) + ',255,' + (0.20 + dieGlow * 0.72).toFixed(3) + ')';
        ctx.lineWidth = 1.45;
        ctx.stroke();

        // Inner die frame bevel
        ctx.beginPath();
        ctx.roundRect(cx - die + 7, cy - die + 7, (die - 7) * 2, (die - 7) * 2, 9);
        ctx.strokeStyle = 'rgba(' + r + ',' + g + ',' + b + ',' + (0.12 + dieGlow * 0.22).toFixed(3) + ')';
        ctx.lineWidth = 0.9;
        ctx.stroke();

        // Crisp die typography
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = 'rgba(241,245,249,' + (0.48 + dieGlow * 0.52).toFixed(3) + ')';
        ctx.font = '700 10.5px ui-monospace, SFMono-Regular, Menlo, monospace';
        ctx.fillText('CORE · M4', cx, cy - 5);

        ctx.fillStyle = 'rgba(' + Math.min(255, r + 55) + ',' + Math.min(255, g + 45) + ',255,' + (0.32 + dieGlow * 0.60).toFixed(3) + ')';
        ctx.font = '600 6.8px ui-monospace, SFMono-Regular, Menlo, monospace';
        ctx.fillText(online > 0.4 ? 'MATRIX ONLINE' : 'BOOTING MATRIX', cx, cy + 9);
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
    summaryZh: '文件卡片移入时虚线上传区四边产生磁性凹陷液态吸附形变，松手吞噬后平滑过渡为实时进度条与蓝调完成徽标。',
    summaryEn: 'Technical blueprint dropzone warping concavely with magnetic suction as a file card enters, then absorbing it into a live upload bar and verified state.',
    tags: ['拖拽传输', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'magnetPull', labelZh: '磁力凹陷', labelEn: 'Magnet Warp', type: 'range', defaultValue: 18, min: 8, max: 30, step: 2, unit: 'px' },
      { key: 'cycleSec', labelZh: '演示周期', labelEn: 'Cycle Period', type: 'range', defaultValue: 4.8, min: 3.0, max: 7.0, step: 0.2, unit: 's' },
      { key: 'accent', labelZh: '吸附光色', labelEn: 'Zone Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="dz-stage" id="dzStage">
        <div class="dz-grid-bg"></div>
        <div class="dz-box" id="dzBox">
          <svg class="dz-svg" viewBox="0 0 310 176" width="310" height="176">
            <defs>
              <radialGradient id="dzWash" cx="50%" cy="46%" r="54%">
                <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.34" />
                <stop offset="55%" stop-color="var(--accent)" stop-opacity="0.11" />
                <stop offset="100%" stop-color="var(--accent)" stop-opacity="0.02" />
              </radialGradient>
            </defs>
            <path id="dzPath" d="M26,12 L284,12 Q298,12 298,26 L298,150 Q298,164 284,164 L26,164 Q12,164 12,150 L12,26 Q12,12 26,12 Z" fill="var(--card-bg)" stroke="rgba(148,163,184,0.45)" stroke-width="1.5" stroke-dasharray="5 4" />
          </svg>
          <div class="dz-ripple" id="dzRipple"></div>
          <div class="dz-ripple-ring" id="dzRippleRing"></div>
          <div class="dz-inner" id="dzInner">
            <div class="dz-icon" id="dzIcon">
              <svg id="dzIcoUp" viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                <path d="M10 14V5M6.5 8.5L10 5l3.5 3.5M4.5 15.5h11" />
              </svg>
              <svg id="dzIcoOk" viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" style="display:none">
                <path d="M5.5 10.4L8.6 13.5L14.8 7" />
              </svg>
            </div>
            <div class="dz-title" id="dzTitle">Drop preview.html here</div>
            <div class="dz-bar-wrap" id="dzBarWrap">
              <div class="dz-bar-fill" id="dzBarFill"></div>
            </div>
            <div class="dz-sub mono" id="dzSub">HTML · GLSL · SVG · UP TO 25 MB</div>
          </div>
        </div>
        <div class="dz-file" id="dzFile">
          <div class="dz-file-ico">
            <svg viewBox="0 0 18 18" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.7">
              <rect x="3" y="2.5" width="12" height="13" rx="2" />
              <path d="M6 6.5h6M6 9.5h6M6 12.5h4" stroke-linecap="round" />
            </svg>
          </div>
          <div class="dz-file-meta">
            <div class="dz-file-name">motion.html</div>
            <div class="dz-file-size mono">18.4 KB · UTF-8</div>
          </div>
        </div>
      </div>
    `,
    css: `
      .dz-stage {
        position: relative;
        width: min(390px, 94vw);
        height: min(250px, 82vh);
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        border-radius: 22px;
      }
      .dz-grid-bg {
        position: absolute;
        inset: 0;
        background-image:
          linear-gradient(to right, rgba(148,163,184,0.09) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(148,163,184,0.09) 1px, transparent 1px);
        background-size: 18px 18px;
        mask-image: radial-gradient(ellipse 75% 75% at 50% 50%, black 45%, transparent 100%);
        pointer-events: none;
      }
      .dz-box {
        position: relative;
        width: 310px;
        height: 176px;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
      }
      .dz-svg {
        position: absolute;
        inset: 0;
        overflow: visible;
        filter: drop-shadow(0 12px 28px rgba(15,23,42,0.05));
      }
      .dz-ripple {
        position: absolute;
        width: 150px;
        height: 150px;
        border-radius: 50%;
        background: radial-gradient(circle, color-mix(in srgb, var(--accent) 44%, transparent) 0%, color-mix(in srgb, var(--accent) 14%, transparent) 48%, transparent 72%);
        opacity: 0;
        pointer-events: none;
        will-change: transform, opacity;
      }
      .dz-ripple-ring {
        position: absolute;
        width: 118px;
        height: 118px;
        border-radius: 50%;
        border: 1.4px solid color-mix(in srgb, var(--accent) 55%, #93c5fd);
        opacity: 0;
        pointer-events: none;
        will-change: transform, opacity;
      }
      .dz-inner {
        position: relative;
        z-index: 2;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 5px;
        pointer-events: none;
        transition: transform 280ms cubic-bezier(0.22, 1, 0.36, 1);
      }
      .dz-inner.is-lock {
        transform: translateY(24px);
      }
      .dz-icon {
        width: 32px;
        height: 32px;
        border-radius: 50%;
        background: color-mix(in srgb, var(--accent) 12%, var(--card-bg));
        border: 1px solid color-mix(in srgb, var(--accent) 26%, transparent);
        color: #0284c7;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: transform 240ms ease, background-color 240ms ease;
      }
      .dz-title {
        font-size: 13.5px;
        font-weight: 650;
        letter-spacing: -0.015em;
        color: var(--ink);
      }
      .dz-bar-wrap {
        width: 156px;
        height: 4px;
        border-radius: 99px;
        background: rgba(148,163,184,0.22);
        overflow: hidden;
        display: none;
      }
      .dz-bar-fill {
        height: 100%;
        width: 0%;
        border-radius: 99px;
        background: linear-gradient(90deg, #0284c7, var(--accent));
      }
      .dz-sub {
        font-size: 9.5px;
        letter-spacing: 0.06em;
        color: var(--ink-3);
      }
      .dz-sub.is-pill {
        padding: 3px 10px;
        border-radius: 999px;
        background: color-mix(in srgb, var(--accent) 10%, var(--card-bg));
        border: 1px solid color-mix(in srgb, var(--accent) 24%, transparent);
        color: #0284c7;
      }
      .dz-file {
        position: absolute;
        top: 50%;
        left: 50%;
        padding: 8px 12px;
        border-radius: 13px;
        background: rgba(255,255,255,0.96);
        border: 1px solid rgba(148,163,184,0.26);
        box-shadow: 0 12px 28px rgba(15,23,42,0.12), 0 0 0 1px rgba(255,255,255,0.8) inset;
        display: inline-flex;
        align-items: center;
        gap: 9px;
        cursor: grab;
        z-index: 5;
        will-change: transform, opacity;
      }
      [data-theme="dark"] .dz-file {
        background: rgba(24,30,42,0.95);
        border-color: rgba(255,255,255,0.14);
      }
      .dz-file:active { cursor: grabbing; }
      .dz-file-ico {
        width: 26px;
        height: 26px;
        border-radius: 8px;
        background: color-mix(in srgb, var(--accent) 15%, transparent);
        color: #0284c7;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .dz-file-name {
        font-size: 11.5px;
        font-weight: 650;
        color: var(--ink);
        line-height: 1.2;
      }
      .dz-file-size {
        font-size: 9px;
        color: var(--ink-3);
      }
    `,
    js: `
      const stageEl = document.getElementById('dzStage');
      const box = document.getElementById('dzBox');
      const pathEl = document.getElementById('dzPath');
      const rippleEl = document.getElementById('dzRipple');
      const rippleRing = document.getElementById('dzRippleRing');
      const innerEl = document.getElementById('dzInner');
      const icoUp = document.getElementById('dzIcoUp');
      const icoOk = document.getElementById('dzIcoOk');
      const titleEl = document.getElementById('dzTitle');
      const barWrap = document.getElementById('dzBarWrap');
      const barFill = document.getElementById('dzBarFill');
      const subEl = document.getElementById('dzSub');
      const fileEl = document.getElementById('dzFile');

      const idle = FORMA.createIdleController(stageEl, 2600);
      const fx = new FORMA.Spring(-96, { stiffness: 180, damping: 20 });
      const fy = new FORMA.Spring(-68, { stiffness: 180, damping: 20 });
      const fRot = new FORMA.Spring(-7, { stiffness: 180, damping: 20 });
      const fScale = new FORMA.Spring(1, { stiffness: 220, damping: 20 });
      const warpSp = new FORMA.Spring(0, { stiffness: 180, damping: 16 });

      let dragging = false;
      let cycleT = 0.2;
      let phaseName = 'idle'; // 'idle' | 'lock' | 'upload' | 'done'
      let uploadPct = 0;
      let manualPulse = 1;

      function applyPhase(name, pct) {
        phaseName = name;
        innerEl.classList.toggle('is-lock', name === 'lock');
        if (name === 'idle') {
          icoUp.style.display = '';
          icoOk.style.display = 'none';
          titleEl.textContent = 'Drop preview.html here';
          barWrap.style.display = 'none';
          subEl.className = 'dz-sub mono';
          subEl.textContent = 'HTML · GLSL · SVG · UP TO 25 MB';
          pathEl.setAttribute('stroke', 'rgba(148,163,184,0.45)');
          pathEl.setAttribute('stroke-dasharray', '5 4');
          pathEl.setAttribute('fill', 'var(--card-bg)');
        } else if (name === 'lock') {
          icoUp.style.display = 'none';
          icoOk.style.display = 'none';
          titleEl.textContent = 'Release to absorb file';
          barWrap.style.display = 'none';
          subEl.className = 'dz-sub mono';
          subEl.textContent = 'MAGNETIC LOCK · READY';
          pathEl.setAttribute('stroke', 'var(--accent)');
          pathEl.setAttribute('stroke-dasharray', 'none');
          pathEl.setAttribute('fill', 'url(#dzWash)');
        } else if (name === 'upload') {
          icoUp.style.display = '';
          icoOk.style.display = 'none';
          titleEl.textContent = 'Uploading motion.html…';
          barWrap.style.display = 'block';
          const p = Math.round(FORMA.clamp(pct, 0, 100));
          barFill.style.width = p + '%';
          subEl.className = 'dz-sub mono';
          subEl.textContent = ((18.4 * p) / 100).toFixed(1) + ' / 18.4 KB · ' + p + '%';
          pathEl.setAttribute('stroke', 'var(--accent)');
          pathEl.setAttribute('stroke-dasharray', 'none');
          pathEl.setAttribute('fill', 'url(#dzWash)');
        } else if (name === 'done') {
          icoUp.style.display = 'none';
          icoOk.style.display = '';
          titleEl.textContent = 'Uploaded ✓';
          barWrap.style.display = 'none';
          subEl.className = 'dz-sub mono is-pill';
          subEl.textContent = 'motion.html · 18.4 KB';
          pathEl.setAttribute('stroke', 'color-mix(in srgb, var(--accent) 65%, #93c5fd)');
          pathEl.setAttribute('stroke-dasharray', 'none');
          pathEl.setAttribute('fill', 'url(#dzWash)');
        }
      }

      fileEl.addEventListener('pointerdown', (e) => {
        dragging = true;
        idle.markInput();
        fileEl.setPointerCapture(e.pointerId);
        applyPhase('idle', 0);
        fScale.set(1.05);
      });
      fileEl.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const r = stageEl.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2;
        const y = e.clientY - r.top - r.height / 2;
        fx.set(FORMA.clamp(x, -135, 135));
        fy.set(FORMA.clamp(y, -85, 85));
        fRot.set(FORMA.clamp(x * 0.08, -10, 10));
        if (Math.hypot(x, y) < 88) {
          applyPhase('lock', 0);
          warpSp.set(Number(FORMA.params.magnetPull) || 18);
        } else {
          applyPhase('idle', 0);
          warpSp.set(0);
        }
      });
      fileEl.addEventListener('pointerup', () => {
        if (!dragging) return;
        dragging = false;
        if (Math.hypot(fx.target, fy.target) < 88) {
          fx.set(0); fy.set(0); fRot.set(0); fScale.set(0.01);
          warpSp.set(0);
          applyPhase('done', 100);
        } else {
          fx.set(-76); fy.set(-58); fRot.set(-6); fScale.set(1);
          warpSp.set(0);
          applyPhase('idle', 0);
        }
      });

      box.addEventListener('click', () => {
        idle.markInput();
        manualPulse = 0;
        if (phaseName === 'done') {
          fx.set(-96); fy.set(-68); fRot.set(-7); fScale.set(1);
          warpSp.set(0);
          applyPhase('idle', 0);
        } else {
          fx.set(0); fy.set(-28); fRot.set(-2); fScale.set(0.95);
          warpSp.set(Number(FORMA.params.magnetPull) || 18);
          applyPhase('lock', 0);
        }
      });

      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt }) => {
        const pullMax = Number(FORMA.params.magnetPull) || 18;
        const period = Number(FORMA.params.cycleSec) || 4.8;

        if (idle.idle && !dragging) {
          cycleT = (cycleT + dt) % period;
          // 0..1.55s: drifting top-left; 1.55..3.35s: magnetic concave lock above text;
          // 3.35..4.15s: liquid ripple & upload progress; 4.15..4.8s: Uploaded ✓
          if (cycleT < 1.55) {
            const u = cycleT / 1.55;
            fx.set(-98 + u * 26);
            fy.set(-70 + u * 16);
            fRot.set(-7 + u * 2);
            fScale.set(1);
            warpSp.set(0);
            if (phaseName !== 'idle') applyPhase('idle', 0);
          } else if (cycleT < 3.35) {
            fx.set(0);
            fy.set(-28);
            fRot.set(-1.5);
            fScale.set(0.95);
            warpSp.set(pullMax);
            if (phaseName !== 'lock') applyPhase('lock', 0);
          } else if (cycleT < 4.15) {
            fx.set(0);
            fy.set(0);
            fRot.set(0);
            fScale.set(0.01);
            warpSp.set(0);
            uploadPct = ((cycleT - 3.35) / 0.78) * 100;
            applyPhase('upload', uploadPct);
          } else {
            fx.set(0);
            fy.set(0);
            fRot.set(0);
            fScale.set(0.01);
            warpSp.set(0);
            if (phaseName !== 'done') applyPhase('done', 100);
          }
        }

        const x = fx.step(dt);
        const y = fy.step(dt);
        const rot = fRot.step(dt);
        const sc = fScale.step(dt);
        const w = warpSp.step(dt);

        // Concave 4-edge magnetic pillow suction path
        const topY = 12 + w * 0.72;
        const botY = 164 - w * 0.72;
        const leftX = 12 + w * 0.65;
        const rightX = 298 - w * 0.65;
        const d =
          'M26,12 Q155,' + topY.toFixed(1) + ' 284,12 ' +
          'Q298,12 298,26 Q' + rightX.toFixed(1) + ',88 298,150 ' +
          'Q298,164 284,164 Q155,' + botY.toFixed(1) + ' 26,164 ' +
          'Q12,164 12,150 Q' + leftX.toFixed(1) + ',88 12,26 Q12,12 26,12 Z';
        pathEl.setAttribute('d', d);

        // Luminous magnetic aura / concentric liquid ripple
        if (manualPulse < 1) {
          manualPulse = Math.min(1, manualPulse + dt * 1.1);
          const rp = manualPulse;
          rippleEl.style.opacity = ((1 - rp) * 0.85).toFixed(3);
          rippleEl.style.transform = 'scale(' + (0.6 + rp * 1.2).toFixed(3) + ')';
          rippleRing.style.opacity = ((1 - rp) * 0.65).toFixed(3);
          rippleRing.style.transform = 'scale(' + (0.55 + rp * 1.45).toFixed(3) + ')';
        } else if (phaseName === 'lock') {
          rippleEl.style.opacity = '0.68';
          rippleEl.style.transform = 'scale(1.04)';
          rippleRing.style.opacity = '0.28';
          rippleRing.style.transform = 'scale(1.12)';
        } else if (phaseName === 'upload' && uploadPct < 55) {
          const rp = uploadPct / 55;
          rippleEl.style.opacity = ((1 - rp) * 0.85).toFixed(3);
          rippleEl.style.transform = 'scale(' + (0.6 + rp * 1.15).toFixed(3) + ')';
          rippleRing.style.opacity = ((1 - rp) * 0.6).toFixed(3);
          rippleRing.style.transform = 'scale(' + (0.55 + rp * 1.4).toFixed(3) + ')';
        } else {
          rippleEl.style.opacity = '0';
          rippleRing.style.opacity = '0';
        }

        fileEl.style.transform =
          'translate3d(calc(-50% + ' + x.toFixed(1) + 'px), calc(-50% + ' + y.toFixed(1) + 'px), 0) ' +
          'rotate(' + rot.toFixed(1) + 'deg) scale(' + Math.max(0.01, sc).toFixed(3) + ')';
        fileEl.style.opacity = FORMA.clamp((sc - 0.08) * 1.35, 0, 1).toFixed(3);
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
    summaryZh: '深空微网格舞台上由 LOCAL 源节点流向 EDGE CDN 目标环的 S 形高能粒子光束管道，实时同步吞吐速率与接收环进度。',
    summaryEn: 'S-curved luminous data-particle stream flowing from LOCAL NVMe source to an EDGE CDN circular ring gauge on a dark blueprint stage.',
    tags: ['拖拽传输', '暗黑质感'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'flowSpeed', labelZh: '粒子流速', labelEn: 'Flow Speed', type: 'range', defaultValue: 1.15, min: 0.4, max: 2.4, step: 0.05, unit: 'x' },
      { key: 'density', labelZh: '粒子密度', labelEn: 'Particle Count', type: 'range', defaultValue: 64, min: 24, max: 110, step: 4 },
      { key: 'accent', labelZh: '光束颜色', labelEn: 'Stream Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="pc-stage" id="pcStage">
        <div class="pc-grid"></div>
        <canvas id="pcCanvas"></canvas>
        <div class="pc-pill mono" id="pcPill">
          <span class="pc-dot"></span>
          <span id="pcPillTxt">39.4 MB/s · 81%</span>
        </div>
        <div class="pc-node pc-left">
          <div class="pc-kicker mono"><span class="pc-dot"></span>TX · SOURCE</div>
          <div class="pc-ico-box">
            <svg viewBox="0 0 18 18" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6">
              <path d="M3 5h12M3 9h12M3 13h7" stroke-linecap="round" />
            </svg>
          </div>
          <div class="pc-title mono">LOCAL</div>
          <div class="pc-sub mono">STUDIO · NVME</div>
        </div>
        <div class="pc-node pc-right">
          <div class="pc-ring-wrap">
            <svg viewBox="0 0 64 64" width="60" height="60">
              <circle cx="32" cy="32" r="24" fill="none" stroke="rgba(148,163,184,0.18)" stroke-width="3" />
              <circle id="pcRing" cx="32" cy="32" r="24" fill="none" stroke="var(--accent)" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="150.8" stroke-dashoffset="30" transform="rotate(-90 32 32)" />
            </svg>
            <div class="pc-ring-center">
              <div class="pc-pct mono" id="pcPct">81%</div>
              <div class="pc-sync mono">SYNCING</div>
            </div>
          </div>
          <div class="pc-title mono">EDGE CDN</div>
          <div class="pc-sub mono" id="pcRate">39.4 MB/s · 81%</div>
        </div>
      </div>
    `,
    css: `
      .pc-stage {
        position: relative;
        width: min(460px, 94vw);
        height: min(250px, 80vh);
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        cursor: pointer;
      }
      .pc-grid {
        position: absolute;
        inset: 0;
        background-image:
          linear-gradient(to right, rgba(56,189,248,0.06) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(56,189,248,0.06) 1px, transparent 1px);
        background-size: 20px 20px;
        mask-image: radial-gradient(ellipse 75% 75% at 50% 50%, black 35%, transparent 100%);
        pointer-events: none;
      }
      #pcCanvas {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        display: block;
      }
      .pc-pill {
        position: absolute;
        top: 52px;
        left: 48%;
        transform: translateX(-50%);
        padding: 4px 10px;
        border-radius: 999px;
        background: rgba(13, 20, 32, 0.85);
        border: 1px solid rgba(56, 189, 248, 0.22);
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-size: 9px;
        letter-spacing: 0.06em;
        color: #cbd5e1;
        z-index: 3;
      }
      .pc-dot {
        width: 5px;
        height: 5px;
        border-radius: 50%;
        background: var(--accent);
        box-shadow: 0 0 8px var(--accent);
        display: inline-block;
      }
      .pc-node {
        position: absolute;
        top: 50%;
        transform: translateY(-50%);
        border-radius: 16px;
        background: linear-gradient(155deg, rgba(22, 30, 44, 0.94) 0%, rgba(10, 14, 22, 0.96) 100%);
        border: 1px solid rgba(148, 163, 184, 0.22);
        box-shadow: 0 18px 40px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.08);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        z-index: 2;
        pointer-events: none;
      }
      .pc-left {
        left: 22px;
        width: 96px;
        height: 98px;
        padding: 10px 8px;
        gap: 4px;
      }
      .pc-right {
        right: 22px;
        width: 118px;
        height: 118px;
        padding: 10px 8px;
        gap: 3px;
        border-color: rgba(56, 189, 248, 0.28);
      }
      .pc-kicker {
        font-size: 7.5px;
        letter-spacing: 0.08em;
        color: rgba(148, 163, 184, 0.8);
        display: flex;
        align-items: center;
        gap: 4px;
      }
      .pc-ico-box {
        width: 28px;
        height: 28px;
        border-radius: 8px;
        background: rgba(56, 189, 248, 0.1);
        border: 1px solid rgba(56, 189, 248, 0.22);
        color: #e2e8f0;
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 2px 0;
      }
      .pc-title {
        font-size: 10px;
        font-weight: 700;
        letter-spacing: 0.08em;
        color: #f1f5f9;
      }
      .pc-sub {
        font-size: 7.5px;
        letter-spacing: 0.05em;
        color: #64748b;
      }
      .pc-ring-wrap {
        position: relative;
        width: 60px;
        height: 60px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .pc-ring-center {
        position: absolute;
        inset: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
      }
      .pc-pct {
        font-size: 12px;
        font-weight: 700;
        color: #f8fafc;
        line-height: 1.1;
      }
      .pc-sync {
        font-size: 6.5px;
        letter-spacing: 0.08em;
        color: var(--accent);
      }
    `,
    js: `
      const stageEl = document.getElementById('pcStage');
      const canvas = document.getElementById('pcCanvas');
      const ctx = canvas.getContext('2d');
      const ringEl = document.getElementById('pcRing');
      const pctEl = document.getElementById('pcPct');
      const rateEl = document.getElementById('pcRate');
      const pillTxt = document.getElementById('pcPillTxt');

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = 460, H = 250;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.scale(dpr, dpr);

      const CIRC = 2 * Math.PI * 24;
      const turboSp = new FORMA.Spring(1, { stiffness: 190, damping: 18 });
      const particles = Array.from({ length: 120 }, (_, i) => ({
        t: i / 120,
        off: Math.sin(i * 19.3) * 5.2,
        size: 0.9 + (i % 4) * 0.52,
        spd: 0.72 + (i % 7) * 0.1
      }));
      let pct = 74;

      function hexToRgb(hex) {
        const clean = (hex || '#38bdf8').replace('#', '');
        const n = parseInt(clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean, 16);
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      // Smooth S-curve conduit from right edge of LOCAL to left edge of EDGE CDN
      function streamPt(t, phase, yOff) {
        const x0 = 118, x1 = 320;
        const x = x0 + (x1 - x0) * t;
        const env = Math.sin(t * Math.PI);
        const sWave = Math.sin(t * Math.PI * 2 - phase * 0.6) * 8.5 * env;
        const y = H / 2 + sWave + yOff * (0.3 + 0.7 * env);
        return { x, y };
      }

      stageEl.addEventListener('click', () => { turboSp.impulse(3.8); });
      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt, elapsed }) => {
        const turbo = Math.max(1, turboSp.step(dt));
        const flow = (Number(FORMA.params.flowSpeed) || 1.15) * turbo;
        const count = Math.round(Number(FORMA.params.density) || 64);
        const [r, g, b] = hexToRgb(String(FORMA.params.accent || '#38bdf8'));

        ctx.clearRect(0, 0, W, H);

        // Ambient blue glow along center conduit
        const amb = ctx.createRadialGradient(220, H / 2, 10, 220, H / 2, 120);
        amb.addColorStop(0, 'rgba(' + r + ',' + g + ',' + b + ',0.22)');
        amb.addColorStop(1, 'rgba(' + r + ',' + g + ',' + b + ',0)');
        ctx.fillStyle = amb;
        ctx.beginPath();
        ctx.arc(220, H / 2, 120, 0, Math.PI * 2);
        ctx.fill();

        // Luminous S-curve conduit core ribbon
        ctx.beginPath();
        for (let i = 0; i <= 60; i++) {
          const p = streamPt(i / 60, elapsed, 0);
          if (i === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.strokeStyle = 'rgba(' + r + ',' + g + ',' + b + ',0.24)';
        ctx.lineWidth = 10;
        ctx.lineCap = 'round';
        ctx.stroke();

        ctx.strokeStyle = 'rgba(' + Math.min(255, r + 65) + ',' + Math.min(255, g + 55) + ',255,0.68)';
        ctx.lineWidth = 2;
        ctx.stroke();

        // High-density sparkling data particles
        for (let i = 0; i < count; i++) {
          const p = particles[i];
          p.t = (p.t + dt * 0.52 * flow * p.spd) % 1;
          const pt = streamPt(p.t, elapsed, p.off);
          const prev = streamPt(Math.max(0, p.t - 0.055), elapsed, p.off);
          const fade = Math.sin(p.t * Math.PI);

          ctx.beginPath();
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(pt.x, pt.y);
          ctx.strokeStyle = 'rgba(' + r + ',' + g + ',' + b + ',' + (fade * 0.85).toFixed(3) + ')';
          ctx.lineWidth = p.size;
          ctx.lineCap = 'round';
          ctx.stroke();

          ctx.fillStyle = 'rgba(255,255,255,' + (fade * 0.96).toFixed(3) + ')';
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, p.size * 0.55, 0, Math.PI * 2);
          ctx.fill();
        }

        // Smooth oscillating transfer percentage (72% -> 94%)
        pct = 72 + ((Math.sin(elapsed * 0.85) * 0.5 + 0.5) * 22);
        const ipct = Math.round(pct);
        const mb = (36.2 + (ipct - 72) * 0.34 * flow).toFixed(1);
        ringEl.setAttribute('stroke-dashoffset', (CIRC * (1 - ipct / 100)).toFixed(1));
        pctEl.textContent = ipct + '%';
        rateEl.textContent = mb + ' MB/s · ' + ipct + '%';
        pillTxt.textContent = mb + ' MB/s · ' + ipct + '%';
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
    summaryZh: '双列极简白瓷看板，高亮蓝框任务卡以微倾浮空态跨列滑行，目标列同步撑开虚线落位槽并实时更新计数徽章。',
    summaryEn: 'Clean 2-column kanban board where a sky-highlighted card lifts with subtle tilt across columns into an elastic dashed drop slot.',
    tags: ['拖拽传输', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'stiffness', labelZh: '重排刚度', labelEn: 'Spring Stiffness', type: 'range', defaultValue: 230, min: 130, max: 420, step: 20 },
      { key: 'tiltDeg', labelZh: '抬升倾角', labelEn: 'Lift Tilt', type: 'range', defaultValue: 3.5, min: 0, max: 8, step: 0.5, unit: '°' },
      { key: 'accent', labelZh: '高亮蓝调', labelEn: 'Highlight Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="kb-board" id="kbBoard">
        <div class="kb-col">
          <div class="kb-col-head">
            <span class="kb-col-title"><span class="kb-dot is-blue"></span>IN PROGRESS</span>
            <span class="kb-count mono" id="kbCnt0">03</span>
          </div>
        </div>
        <div class="kb-col">
          <div class="kb-col-head">
            <span class="kb-col-title"><span class="kb-dot is-slate"></span>SHIPPED</span>
            <span class="kb-count mono" id="kbCnt1">02</span>
          </div>
        </div>
        <div class="kb-slot" id="kbSlot"><span class="mono">DROP HERE</span></div>
        <div class="kb-layer" id="kbLayer"></div>
      </div>
    `,
    css: `
      .kb-board {
        position: relative;
        width: min(416px, 94vw);
        height: 266px;
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 16px;
        padding: 6px;
      }
      .kb-col {
        border-radius: 16px;
        background: rgba(241, 245, 249, 0.72);
        border: 1px solid rgba(148, 163, 184, 0.16);
        padding: 12px 12px;
      }
      [data-theme="dark"] .kb-col {
        background: rgba(24, 30, 42, 0.72);
        border-color: rgba(255, 255, 255, 0.08);
      }
      .kb-col-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .kb-col-title {
        font-size: 9px;
        font-weight: 700;
        letter-spacing: 0.08em;
        color: var(--ink-2);
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }
      .kb-dot {
        width: 5px;
        height: 5px;
        border-radius: 50%;
      }
      .kb-dot.is-blue { background: var(--accent); }
      .kb-dot.is-slate { background: #64748b; }
      .kb-count {
        font-size: 9px;
        font-weight: 700;
        padding: 2px 6px;
        border-radius: 999px;
        background: color-mix(in srgb, var(--accent) 14%, transparent);
        color: #0284c7;
      }
      .kb-slot {
        position: absolute;
        top: 0;
        left: 0;
        width: 170px;
        height: 58px;
        border-radius: 12px;
        border: 1.5px dashed var(--accent);
        background: color-mix(in srgb, var(--accent) 9%, transparent);
        display: flex;
        align-items: center;
        justify-content: flex-end;
        padding-right: 12px;
        font-size: 8px;
        font-weight: 700;
        letter-spacing: 0.08em;
        color: #0284c7;
        pointer-events: none;
        opacity: 0;
        will-change: transform, opacity;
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
        width: 170px;
        height: 58px;
        padding: 8px 11px;
        border-radius: 12px;
        background: var(--card-bg);
        border: 1px solid rgba(148, 163, 184, 0.22);
        box-shadow: 0 4px 12px rgba(15, 23, 42, 0.04);
        pointer-events: auto;
        cursor: pointer;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        will-change: transform;
        transition: border-color 220ms ease, box-shadow 220ms ease;
      }
      .kb-card.is-hero {
        border: 1.5px solid var(--accent);
        box-shadow: 0 12px 26px color-mix(in srgb, var(--accent) 26%, rgba(15,23,42,0.1));
        z-index: 12;
      }
      .kb-card-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .kb-code {
        font-size: 8px;
        font-weight: 600;
        color: var(--ink-3);
      }
      .kb-tag {
        font-size: 7.5px;
        font-weight: 700;
        letter-spacing: 0.06em;
        padding: 1.5px 6px;
        border-radius: 999px;
        background: rgba(148, 163, 184, 0.14);
        color: var(--ink-2);
      }
      .kb-card.is-hero .kb-tag {
        background: color-mix(in srgb, var(--accent) 16%, transparent);
        color: #0284c7;
      }
      .kb-title {
        font-size: 11px;
        font-weight: 650;
        color: var(--ink);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .kb-foot {
        font-size: 8px;
        color: var(--ink-3);
      }
    `,
    js: `
      const board = document.getElementById('kbBoard');
      const layer = document.getElementById('kbLayer');
      const slotEl = document.getElementById('kbSlot');
      const cnt0 = document.getElementById('kbCnt0');
      const cnt1 = document.getElementById('kbCnt1');

      const items = [
        { id: 0, code: 'DG-104', tag: 'MOTION', title: 'Magnetic Dock Spring', meta: '0.9ms', col: 0, row: 0 },
        { id: 1, code: 'FG-108', tag: 'WEBGL', title: 'Optical Caustic Shader', meta: '60fps', col: 0, row: 1, hero: true },
        { id: 2, code: 'RA-112', tag: 'EXPORT', title: 'Retina Cover Baker', meta: '1240px', col: 0, row: 2 },
        { id: 3, code: 'DG-099', tag: 'PRG', title: 'Liquid Dropzone UI', meta: '14KB', col: 1, row: 0 },
        { id: 4, code: 'RA-102', tag: 'PRG', title: 'Particle Conduit', meta: '41MB/s', col: 1, row: 1 },
      ];

      const colX = [17, 225];
      const baseY = 44;
      const rowH = 68;

      const cards = items.map((it) => {
        const el = document.createElement('div');
        el.className = 'kb-card' + (it.hero ? ' is-hero' : '');
        el.innerHTML =
          '<div class="kb-card-top"><span class="kb-code mono">' + it.code + '</span><span class="kb-tag mono">' + it.tag + '</span></div>' +
          '<div class="kb-title">' + it.title + '</div>' +
          '<div class="kb-foot mono">' + it.meta + '</div>';
        layer.appendChild(el);
        const x0 = colX[it.col];
        const y0 = baseY + it.row * rowH;
        return {
          it, el,
          x: new FORMA.Spring(x0, { stiffness: 230, damping: 24 }),
          y: new FORMA.Spring(y0, { stiffness: 230, damping: 24 }),
          tilt: new FORMA.Spring(0, { stiffness: 220, damping: 20 }),
          scale: new FORMA.Spring(1, { stiffness: 260, damping: 22 }),
        };
      });

      const heroCard = cards[1];
      const idle = FORMA.createIdleController(board, 2600);
      let cycleT = 0.2;
      let heroInRight = false;

      function applyLayout(targetRight, draggingMid) {
        // Left column static items: 0 (row 0), 2 (row 2 if hero on left else row 1)
        cards[0].x.set(colX[0]); cards[0].y.set(baseY);
        cards[2].x.set(colX[0]); cards[2].y.set(baseY + (targetRight || draggingMid ? 1 : 2) * rowH);

        // Right column static items: 3 (row 0), 4 (row 2 if hero on right or hovering else row 1)
        cards[3].x.set(colX[1]); cards[3].y.set(baseY);
        cards[4].x.set(colX[1]); cards[4].y.set(baseY + (targetRight || draggingMid ? 2 : 1) * rowH);

        const maxTilt = Number(FORMA.params.tiltDeg) || 3.5;
        if (draggingMid) {
          heroCard.x.set((colX[0] + colX[1]) * 0.5 - 10);
          heroCard.y.set(baseY + rowH - 6);
          heroCard.tilt.set(maxTilt);
          heroCard.scale.set(1.04);
          slotEl.style.transform = 'translate3d(' + colX[1] + 'px,' + (baseY + rowH) + 'px,0)';
          slotEl.style.opacity = '1';
        } else {
          heroCard.x.set(targetRight ? colX[1] : colX[0]);
          heroCard.y.set(baseY + rowH);
          heroCard.tilt.set(0);
          heroCard.scale.set(1);
          slotEl.style.opacity = '0';
        }

        cnt0.textContent = targetRight ? '02' : '03';
        cnt1.textContent = targetRight ? '03' : '02';
      }

      board.addEventListener('click', () => {
        idle.markInput();
        heroInRight = !heroInRight;
        applyLayout(heroInRight, false);
        heroCard.tilt.impulse(heroInRight ? 18 : -18);
        heroCard.scale.impulse(1.2);
      });

      FORMA.onUpdate(({ params }) => {
        const st = Number(params.stiffness) || 230;
        cards.forEach(c => { c.x.stiffness = st; c.y.stiffness = st; });
      });

      applyLayout(false, false);

      FORMA.createLoop(({ dt }) => {
        if (idle.idle) {
          cycleT = (cycleT + dt) % 4.4;
          // 0..0.95s: lifted in left col; 0.95..1.85s: mid-air glide + DROP HERE slot in right col;
          // 1.85..3.55s: settled in right col; 3.55..4.4s: gliding back
          if (cycleT < 0.95) {
            heroInRight = false;
            applyLayout(false, false);
            heroCard.tilt.set((Number(FORMA.params.tiltDeg) || 3.5) * 0.65);
            heroCard.scale.set(1.03);
          } else if (cycleT < 1.85) {
            heroInRight = false;
            applyLayout(false, true);
          } else if (cycleT < 3.65) {
            heroInRight = true;
            applyLayout(true, false);
          } else {
            heroInRight = false;
            applyLayout(false, true);
            slotEl.style.transform = 'translate3d(' + colX[0] + 'px,' + (baseY + rowH) + 'px,0)';
          }
        }

        for (let i = 0; i < cards.length; i++) {
          const c = cards[i];
          const x = c.x.step(dt);
          const y = c.y.step(dt);
          const tilt = c.tilt.step(dt);
          const sc = c.scale.step(dt);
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
    summaryZh: '深空微网格舞台上的黑曜石光学文件夹，悬停或循环演示时三张暗调玻璃着色器预览卡呈扇形弹射展开并亮起蓝调背光。',
    summaryEn: 'Dark obsidian-glass folder fanning out 3 luminous shader preview cards (Prism GLSL, Caustics 4K, Deck JS) on a dark grid stage.',
    tags: ['拖拽传输', '暗黑质感', '弹簧动画'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'fanSpread', labelZh: '扇形角度', labelEn: 'Fan Spread', type: 'range', defaultValue: 16, min: 8, max: 28, step: 1, unit: '°' },
      { key: 'liftY', labelZh: '弹出高度', labelEn: 'Lift Height', type: 'range', defaultValue: 64, min: 36, max: 82, step: 2, unit: 'px' },
      { key: 'accent', labelZh: '光学蓝调', labelEn: 'Optical Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="ff-stage" id="ffStage">
        <div class="ff-grid"></div>
        <div class="ff-aura" id="ffAura"></div>
        <div class="ff-folder" id="ffFolder">
          <div class="ff-back">
            <div class="ff-tab mono"><span class="ff-dot"></span>OPTICS · 08</div>
          </div>
          <div class="ff-doc" data-idx="0">
            <div class="ff-doc-head mono">PRISM.GLSL</div>
            <svg viewBox="0 0 80 54" width="80" height="54">
              <line x1="6" y1="34" x2="34" y2="28" stroke="rgba(255,255,255,0.6)" stroke-width="1.3" />
              <polygon points="40,10 56,42 24,42" fill="rgba(56,189,248,0.08)" stroke="rgba(224,242,254,0.75)" stroke-width="1.2" />
              <line x1="48" y1="26" x2="74" y2="20" stroke="#38bdf8" stroke-width="1.4" />
              <line x1="49" y1="28" x2="74" y2="28" stroke="#60a5fa" stroke-width="1.1" opacity="0.8" />
            </svg>
            <div class="ff-doc-foot mono">1.8 KB · FRAG</div>
          </div>
          <div class="ff-doc is-center" data-idx="1">
            <div class="ff-doc-head mono">CAUSTICS · 4K</div>
            <svg viewBox="0 0 80 54" width="80" height="54">
              <circle cx="40" cy="27" r="20" fill="rgba(56,189,248,0.12)" stroke="rgba(56,189,248,0.35)" stroke-width="1" />
              <circle cx="40" cy="27" r="13" fill="rgba(56,189,248,0.18)" stroke="rgba(56,189,248,0.58)" stroke-width="1.2" />
              <circle cx="40" cy="27" r="5" fill="#7dd3fc" />
            </svg>
            <div class="ff-doc-foot mono">52.4 MB · EXR</div>
          </div>
          <div class="ff-doc" data-idx="2">
            <div class="ff-doc-head mono">DECK.JS</div>
            <div class="ff-doc-bars">
              <div class="ff-bar"><span></span></div>
              <div class="ff-bar"><span></span></div>
            </div>
            <div class="ff-doc-foot mono">4.1 KB · ESM</div>
          </div>
          <div class="ff-front" id="ffFront">
            <div class="ff-front-rim"></div>
            <div class="ff-front-bottom">
              <div>
                <div class="ff-front-label">Optical Shaders</div>
                <div class="ff-front-count mono">16 ASSETS · 6.4 MB</div>
              </div>
              <div class="ff-status mono" id="ffStatus">CLOSED</div>
            </div>
          </div>
        </div>
      </div>
    `,
    css: `
      .ff-stage {
        position: relative;
        width: min(400px, 92vw);
        height: min(290px, 84vh);
        display: flex;
        align-items: flex-end;
        justify-content: center;
        padding-bottom: 42px;
        cursor: pointer;
        overflow: hidden;
      }
      .ff-grid {
        position: absolute;
        inset: 0;
        background-image:
          linear-gradient(to right, rgba(56,189,248,0.055) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(56,189,248,0.055) 1px, transparent 1px);
        background-size: 20px 20px;
        mask-image: radial-gradient(ellipse 75% 75% at 50% 55%, black 35%, transparent 100%);
        pointer-events: none;
      }
      .ff-aura {
        position: absolute;
        width: 260px;
        height: 180px;
        bottom: 48px;
        border-radius: 50%;
        background: radial-gradient(circle, color-mix(in srgb, var(--accent) 28%, transparent) 0%, transparent 70%);
        pointer-events: none;
        will-change: opacity, transform;
      }
      .ff-folder {
        position: relative;
        width: 204px;
        height: 122px;
        perspective: 720px;
      }
      .ff-back {
        position: absolute;
        inset: 0;
        border-radius: 16px;
        background: linear-gradient(180deg, #131c2b 0%, #090e17 100%);
        border: 1px solid rgba(148, 163, 184, 0.22);
        box-shadow: 0 22px 46px rgba(0, 0, 0, 0.65);
      }
      .ff-tab {
        position: absolute;
        top: -16px;
        left: 0;
        height: 22px;
        padding: 0 12px 2px;
        border-radius: 10px 12px 0 0;
        background: #131c2b;
        border: 1px solid rgba(148, 163, 184, 0.22);
        border-bottom: none;
        display: inline-flex;
        align-items: center;
        gap: 5px;
        font-size: 7.5px;
        letter-spacing: 0.08em;
        color: #94a3b8;
      }
      .ff-dot {
        width: 4.5px;
        height: 4.5px;
        border-radius: 50%;
        background: var(--accent);
      }
      .ff-doc {
        position: absolute;
        left: 50%;
        top: 12px;
        width: 98px;
        height: 104px;
        margin-left: -49px;
        padding: 8px 9px;
        border-radius: 13px;
        background: linear-gradient(160deg, rgba(22, 32, 48, 0.96) 0%, rgba(10, 15, 24, 0.98) 100%);
        border: 1px solid rgba(148, 163, 184, 0.26);
        box-shadow: 0 14px 28px rgba(0, 0, 0, 0.55);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: space-between;
        transform-origin: bottom center;
        will-change: transform, opacity;
      }
      .ff-doc.is-center {
        border-color: color-mix(in srgb, var(--accent) 45%, rgba(255,255,255,0.2));
        z-index: 2;
      }
      .ff-doc-head {
        width: 100%;
        font-size: 7.5px;
        letter-spacing: 0.06em;
        color: #cbd5e1;
      }
      .ff-doc-foot {
        width: 100%;
        font-size: 7px;
        color: #64748b;
      }
      .ff-doc-bars {
        width: 100%;
        display: flex;
        flex-direction: column;
        gap: 7px;
        padding: 6px 0;
      }
      .ff-bar {
        height: 14px;
        border-radius: 5px;
        background: rgba(56, 189, 248, 0.09);
        border: 1px solid rgba(56, 189, 248, 0.22);
      }
      .ff-front {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        height: 102px;
        border-radius: 15px;
        background: linear-gradient(175deg, rgba(24, 38, 56, 0.92) 0%, rgba(11, 17, 27, 0.98) 100%);
        border: 1px solid rgba(148, 163, 184, 0.28);
        box-shadow: 0 16px 34px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.16);
        padding: 14px 15px;
        display: flex;
        flex-direction: column;
        justify-content: flex-end;
        transform-origin: bottom center;
        z-index: 4;
        backdrop-filter: blur(10px);
        will-change: transform;
      }
      .ff-front-rim {
        position: absolute;
        left: 18px;
        right: 18px;
        top: 0;
        height: 1.5px;
        background: linear-gradient(90deg, transparent, color-mix(in srgb, var(--accent) 75%, white), transparent);
        opacity: 0.85;
      }
      .ff-front-bottom {
        display: flex;
        align-items: flex-end;
        justify-content: space-between;
        gap: 8px;
      }
      .ff-front-label { font-size: 11.5px; font-weight: 650; color: #f1f5f9; letter-spacing: -0.01em; }
      .ff-front-count { font-size: 7.5px; color: #64748b; margin-top: 2px; letter-spacing: 0.06em; }
      .ff-status {
        font-size: 7.2px;
        font-weight: 700;
        letter-spacing: 0.08em;
        padding: 3px 8px;
        border-radius: 999px;
        background: rgba(56, 189, 248, 0.12);
        border: 1px solid rgba(56, 189, 248, 0.34);
        color: #7dd3fc;
      }
    `,
    js: `
      const stageEl = document.getElementById('ffStage');
      const front = document.getElementById('ffFront');
      const aura = document.getElementById('ffAura');
      const statusEl = document.getElementById('ffStatus');
      const docs = Array.from(document.querySelectorAll('.ff-doc'));

      const idle = FORMA.createIdleController(stageEl, 2400);
      const openSp = new FORMA.Spring(0, { stiffness: 230, damping: 22 });
      const biasSp = new FORMA.Spring(0, { stiffness: 200, damping: 22 });
      let isOpen = false;
      let cycleT = 0.0;

      function setOpen(val) {
        isOpen = val;
        openSp.set(isOpen ? 1 : 0);
        statusEl.textContent = isOpen ? 'PREVIEWING' : 'CLOSED';
      }

      stageEl.addEventListener('pointerenter', () => setOpen(true));
      stageEl.addEventListener('pointermove', (e) => {
        const r = stageEl.getBoundingClientRect();
        biasSp.set(((e.clientX - r.left) / r.width - 0.5) * 1.6);
      });
      stageEl.addEventListener('pointerleave', () => { setOpen(false); biasSp.set(0); });
      stageEl.addEventListener('click', () => {
        idle.markInput();
        setOpen(!isOpen);
      });

      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt }) => {
        if (idle.idle) {
          cycleT = (cycleT + dt) % 4.4;
          // 0..0.75s closed, 0.75..3.55s fanned open preview, 3.55..4.4s closed
          const want = cycleT >= 0.75 && cycleT <= 3.55;
          if (want !== isOpen) setOpen(want);
          biasSp.set(want ? Math.sin(cycleT * 1.8) * 0.25 : 0);
        }

        const t = FORMA.clamp(openSp.step(dt), 0, 1.15);
        const bias = biasSp.step(dt);
        const spread = Number(FORMA.params.fanSpread) || 16;
        const lift = Number(FORMA.params.liftY) || 64;

        front.style.transform = 'rotateX(' + (-t * 18).toFixed(2) + 'deg) scaleY(' + (1 - t * 0.035).toFixed(3) + ')';
        aura.style.opacity = (0.25 + t * 0.75).toFixed(3);
        aura.style.transform = 'scale(' + (0.85 + t * 0.3).toFixed(3) + ')';

        docs.forEach((doc, i) => {
          const offset = i - 1; // -1, 0, 1
          const x = offset * 62 * t + bias * 10 * t;
          const y = -lift * t - (1 - Math.abs(offset)) * 10 * t;
          const rot = offset * spread * t + bias * 4 * t;
          const sc = 0.88 + t * 0.14;
          doc.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) rotate(' + rot.toFixed(2) + 'deg) scale(' + sc.toFixed(3) + ')';
          doc.style.opacity = FORMA.clamp(0.18 + t * 0.85, 0, 1).toFixed(3);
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
    summaryZh: '五张暗调玻璃文件卡在深空舞台上优雅聚拢折叠为带发光钴蓝封带的 3D 等轴测 .ZIP 压缩立方体，并实时汇报压缩率。',
    summaryEn: 'Five dark glass file cards folding into a glowing 3D isometric obsidian-and-cobalt sealed .ZIP archive cube with live compression delta.',
    tags: ['拖拽传输', '暗黑质感', '3D 动效'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'cycleSec', labelZh: '演示周期', labelEn: 'Cycle Period', type: 'range', defaultValue: 4.8, min: 2.8, max: 7.0, step: 0.2, unit: 's' },
      { key: 'stiffness', labelZh: '折叠刚度', labelEn: 'Fold Stiffness', type: 'range', defaultValue: 220, min: 130, max: 380, step: 20 },
      { key: 'accent', labelZh: '封带光色', labelEn: 'Ribbon Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="af-stage" id="afStage">
        <div class="af-grid"></div>
        <canvas id="afCanvas"></canvas>
        <div class="af-pill mono" id="afPill">
          <span class="af-dot"></span>
          <span id="afMeta">14.2 MB → 1.8 MB · .ZIP</span>
          <span class="af-delta" id="afDelta">-87%</span>
        </div>
      </div>
    `,
    css: `
      .af-stage {
        position: relative;
        width: min(420px, 94vw);
        height: min(290px, 84vh);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        overflow: hidden;
      }
      .af-grid {
        position: absolute;
        inset: 0;
        background-image:
          linear-gradient(to right, rgba(56,189,248,0.055) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(56,189,248,0.055) 1px, transparent 1px);
        background-size: 20px 20px;
        mask-image: radial-gradient(ellipse 75% 75% at 50% 50%, black 35%, transparent 100%);
        pointer-events: none;
      }
      #afCanvas {
        width: 100%;
        height: 100%;
        display: block;
      }
      .af-pill {
        position: absolute;
        bottom: 24px;
        left: 50%;
        transform: translateX(-50%);
        padding: 5px 10px 5px 12px;
        border-radius: 999px;
        background: rgba(12, 18, 30, 0.9);
        border: 1px solid rgba(56, 189, 248, 0.24);
        display: inline-flex;
        align-items: center;
        gap: 8px;
        font-size: 9px;
        letter-spacing: 0.05em;
        color: #cbd5e1;
        white-space: nowrap;
        pointer-events: none;
      }
      .af-dot {
        width: 5px;
        height: 5px;
        border-radius: 50%;
        background: var(--accent);
        box-shadow: 0 0 8px var(--accent);
      }
      .af-delta {
        padding: 2px 7px;
        border-radius: 999px;
        background: rgba(56, 189, 248, 0.16);
        color: #7dd3fc;
        font-weight: 700;
        font-size: 8.5px;
      }
    `,
    js: `
      const stageEl = document.getElementById('afStage');
      const canvas = document.getElementById('afCanvas');
      const ctx = canvas.getContext('2d');
      const metaEl = document.getElementById('afMeta');
      const deltaEl = document.getElementById('afDelta');

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = 420, H = 290;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.scale(dpr, dpr);

      const files = [
        { tag: 'HTML', size: '2.4 MB', cx: -86, cy: -16 },
        { tag: 'GLSL', size: '3.1 MB', cx: -46, cy: -48 },
        { tag: 'META', size: '0.2 MB', cx: 0, cy: -60 },
        { tag: 'NOTES', size: '4.3 MB', cx: 46, cy: -48 },
        { tag: 'MP4', size: '4.2 MB', cx: 86, cy: -16 },
      ];

      const idle = FORMA.createIdleController(stageEl, 2600);
      const foldSp = new FORMA.Spring(0, { stiffness: 220, damping: 22 });
      let folded = false;
      let cycleT = 0.0;

      function hexToRgb(hex) {
        const clean = (hex || '#38bdf8').replace('#', '');
        const n = parseInt(clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean, 16);
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      stageEl.addEventListener('click', () => {
        idle.markInput();
        folded = !folded;
        foldSp.set(folded ? 1 : 0);
      });

      FORMA.onUpdate(({ params }) => {
        foldSp.stiffness = Number(params.stiffness) || 220;
      });

      function drawIsoCube(cx, cy, s, solidAlpha, r, g, b) {
        const dx = s * 0.866;
        const dy = s * 0.5;
        const top = [cx, cy - s];
        const right = [cx + dx, cy - dy];
        const center = [cx, cy];
        const left = [cx - dx, cy - dy];
        const botR = [cx + dx, cy + dy];
        const bot = [cx, cy + s];
        const botL = [cx - dx, cy + dy];

        // Refined ambient glow behind cube (crisp obsidian backdrop)
        if (solidAlpha > 0.05) {
          const ag = ctx.createRadialGradient(cx, cy, 8, cx, cy, s * 2.15);
          ag.addColorStop(0, 'rgba(' + r + ',' + g + ',' + b + ',' + (0.19 * solidAlpha).toFixed(3) + ')');
          ag.addColorStop(0.55, 'rgba(37,99,235,' + (0.08 * solidAlpha).toFixed(3) + ')');
          ag.addColorStop(1, 'rgba(' + r + ',' + g + ',' + b + ',0)');
          ctx.fillStyle = ag;
          ctx.beginPath();
          ctx.arc(cx, cy, s * 2.15, 0, Math.PI * 2);
          ctx.fill();
        }

        // Solid obsidian isometric glass faces
        if (solidAlpha > 0.05) {
          ctx.save();
          ctx.globalAlpha = solidAlpha;

          // Top face
          const topG = ctx.createLinearGradient(top[0], top[1], center[0], center[1]);
          topG.addColorStop(0, '#1e2c44');
          topG.addColorStop(1, '#111a2b');
          ctx.beginPath();
          ctx.moveTo(top[0], top[1]); ctx.lineTo(right[0], right[1]); ctx.lineTo(center[0], center[1]); ctx.lineTo(left[0], left[1]);
          ctx.closePath();
          ctx.fillStyle = topG;
          ctx.fill();

          // Left face
          const leftG = ctx.createLinearGradient(left[0], left[1], bot[0], bot[1]);
          leftG.addColorStop(0, '#121d30');
          leftG.addColorStop(1, '#09101c');
          ctx.beginPath();
          ctx.moveTo(left[0], left[1]); ctx.lineTo(center[0], center[1]); ctx.lineTo(bot[0], bot[1]); ctx.lineTo(botL[0], botL[1]);
          ctx.closePath();
          ctx.fillStyle = leftG;
          ctx.fill();

          // Right face
          const rightG = ctx.createLinearGradient(right[0], right[1], bot[0], bot[1]);
          rightG.addColorStop(0, '#0d1524');
          rightG.addColorStop(1, '#060a13');
          ctx.beginPath();
          ctx.moveTo(center[0], center[1]); ctx.lineTo(right[0], right[1]); ctx.lineTo(botR[0], botR[1]); ctx.lineTo(bot[0], bot[1]);
          ctx.closePath();
          ctx.fillStyle = rightG;
          ctx.fill();

          // Sleek thin glowing cobalt-sky cross-ribbon straps
          const bw = 0.075;
          const lerp2 = (a, b2, t) => [a[0] + (b2[0] - a[0]) * t, a[1] + (b2[1] - a[1]) * t];

          // Strap 1 across top + down right face
          const t1a = lerp2(top, left, 0.5 - bw), t1b = lerp2(top, left, 0.5 + bw);
          const t1c = lerp2(right, center, 0.5 + bw), t1d = lerp2(right, center, 0.5 - bw);
          const tg1 = ctx.createLinearGradient(t1a[0], t1a[1], t1c[0], t1c[1]);
          tg1.addColorStop(0, 'rgba(147,197,253,0.92)');
          tg1.addColorStop(0.5, 'rgba(' + r + ',' + g + ',' + b + ',0.95)');
          tg1.addColorStop(1, 'rgba(59,130,246,0.9)');
          ctx.beginPath();
          ctx.moveTo(t1a[0], t1a[1]); ctx.lineTo(t1b[0], t1b[1]); ctx.lineTo(t1c[0], t1c[1]); ctx.lineTo(t1d[0], t1d[1]);
          ctx.closePath();
          ctx.fillStyle = tg1;
          ctx.fill();

          // Down right face
          const r1c = lerp2(botR, bot, 0.5 + bw), r1d = lerp2(botR, bot, 0.5 - bw);
          const rg = ctx.createLinearGradient(t1c[0], t1c[1], r1c[0], r1c[1]);
          rg.addColorStop(0, 'rgba(' + r + ',' + g + ',' + b + ',0.92)');
          rg.addColorStop(0.55, 'rgba(37,99,235,0.82)');
          rg.addColorStop(1, 'rgba(30,64,175,0.58)');
          ctx.beginPath();
          ctx.moveTo(t1c[0], t1c[1]); ctx.lineTo(t1d[0], t1d[1]); ctx.lineTo(r1d[0], r1d[1]); ctx.lineTo(r1c[0], r1c[1]);
          ctx.closePath();
          ctx.fillStyle = rg;
          ctx.fill();

          // Strap 2 across top + down left face
          const t2a = lerp2(top, right, 0.5 - bw), t2b = lerp2(top, right, 0.5 + bw);
          const t2c = lerp2(left, center, 0.5 + bw), t2d = lerp2(left, center, 0.5 - bw);
          ctx.beginPath();
          ctx.moveTo(t2a[0], t2a[1]); ctx.lineTo(t2b[0], t2b[1]); ctx.lineTo(t2c[0], t2c[1]); ctx.lineTo(t2d[0], t2d[1]);
          ctx.closePath();
          ctx.fillStyle = tg1;
          ctx.fill();

          // Down left face
          const l1c = lerp2(botL, bot, 0.5 + bw), l1d = lerp2(botL, bot, 0.5 - bw);
          ctx.beginPath();
          ctx.moveTo(t2c[0], t2c[1]); ctx.lineTo(t2d[0], t2d[1]); ctx.lineTo(l1d[0], l1d[1]); ctx.lineTo(l1c[0], l1c[1]);
          ctx.closePath();
          ctx.fillStyle = rg;
          ctx.fill();

          ctx.restore();
        }

        // Crisp wireframe glass edge highlights
        ctx.strokeStyle = 'rgba(' + Math.min(255, r + 65) + ',' + Math.min(255, g + 45) + ',255,' + (0.28 + solidAlpha * 0.24).toFixed(3) + ')';
        ctx.lineWidth = 1.0;
        ctx.beginPath();
        ctx.moveTo(top[0], top[1]); ctx.lineTo(right[0], right[1]); ctx.lineTo(botR[0], botR[1]); ctx.lineTo(bot[0], bot[1]); ctx.lineTo(botL[0], botL[1]); ctx.lineTo(left[0], left[1]); ctx.closePath();
        ctx.moveTo(left[0], left[1]); ctx.lineTo(center[0], center[1]); ctx.lineTo(right[0], right[1]);
        ctx.moveTo(center[0], center[1]); ctx.lineTo(bot[0], bot[1]);
        ctx.stroke();
      }

      FORMA.createLoop(({ dt, elapsed }) => {
        const period = Number(FORMA.params.cycleSec) || 4.8;
        const [r, g, b] = hexToRgb(String(FORMA.params.accent || '#38bdf8'));

        if (idle.idle) {
          cycleT = (cycleT + dt) % period;
          // 0..1.55s: 5 fanned dark glass file cards; 1.55..4.8s: sealed solid glowing glass-ribbon .ZIP cube
          if (cycleT < 1.55) {
            folded = false;
            foldSp.set(0.0);
          } else {
            folded = true;
            foldSp.set(1.0);
          }
        }

        const f = FORMA.clamp(foldSp.step(dt), 0, 1);
        const cx = W / 2, cy = H / 2 - 14;
        ctx.clearRect(0, 0, W, H);

        // Draw 5 fanned dark glass file cards when f < 0.5
        const fanAlpha = FORMA.clamp(1 - f * 2.2, 0, 1);
        if (fanAlpha > 0.02) {
          for (let i = 0; i < files.length; i++) {
            const fl = files[i];
            const idxOff = i - 2; // -2, -1, 0, 1, 2
            const spread = 1 - f * 1.5;
            const hoverY = Math.sin(elapsed * 2.6 + i * 0.6) * 4.5 * spread;
            const x = cx + idxOff * 52 * spread;
            const y = cy + Math.abs(idxOff) * 10 * spread - 6 + hoverY;
            const rot = idxOff * 0.16 * spread + Math.cos(elapsed * 1.9 + i) * 0.02;

            ctx.save();
            ctx.globalAlpha = fanAlpha;
            ctx.translate(x, y);
            ctx.rotate(rot);

            ctx.beginPath();
            ctx.roundRect(-24, -32, 48, 64, 9);
            ctx.fillStyle = '#0f1726';
            ctx.fill();
            ctx.strokeStyle = 'rgba(148,163,184,0.28)';
            ctx.lineWidth = 1;
            ctx.stroke();

            // Tag pill
            ctx.fillStyle = 'rgba(' + r + ',' + g + ',' + b + ',0.16)';
            ctx.beginPath();
            ctx.roundRect(-16, -24, 32, 12, 4);
            ctx.fill();
            ctx.fillStyle = '#7dd3fc';
            ctx.font = '700 7px ui-monospace, Menlo, monospace';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(fl.tag, 0, -18);

            // Micro skeleton lines
            ctx.fillStyle = 'rgba(148,163,184,0.28)';
            ctx.fillRect(-14, -4, 28, 2.5);
            ctx.fillRect(-14, 2, 20, 2.5);

            ctx.fillStyle = '#64748b';
            ctx.font = '600 6.8px ui-monospace, Menlo, monospace';
            ctx.fillText(fl.size, 0, 21);
            ctx.restore();
          }
        }

        // Draw isometric cube (wireframe around f=0.5, solid glowing cube as f->1)
        if (f > 0.28) {
          const cubeScale = 36 + FORMA.smoothstep(0.3, 1.0, f) * 18;
          const solidAlpha = FORMA.smoothstep(0.62, 0.96, f);
          const floatY = Math.sin(elapsed * 2.2) * 3 * solidAlpha;
          drawIsoCube(cx, cy + floatY, cubeScale, solidAlpha, r, g, b);

          // Tiny orbiting file-tag callouts when solid sealed
          if (solidAlpha > 0.35) {
            ctx.save();
            ctx.globalAlpha = solidAlpha * 0.82;
            ctx.font = '700 6.8px ui-monospace, Menlo, monospace';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            for (let i = 0; i < files.length; i++) {
              const fl = files[i];
              const tx = cx + fl.cx;
              const ty = cy + fl.cy + floatY * 0.6;
              ctx.strokeStyle = 'rgba(' + r + ',' + g + ',' + b + ',0.22)';
              ctx.lineWidth = 0.8;
              ctx.beginPath();
              ctx.moveTo(tx, ty + 8);
              ctx.lineTo(cx + fl.cx * 0.45, cy + fl.cy * 0.45 + floatY);
              ctx.stroke();

              ctx.fillStyle = 'rgba(12,18,30,0.88)';
              ctx.beginPath();
              ctx.roundRect(tx - 16, ty - 7, 32, 14, 7);
              ctx.fill();
              ctx.strokeStyle = 'rgba(' + r + ',' + g + ',' + b + ',0.35)';
              ctx.stroke();

              ctx.fillStyle = '#bae6fd';
              ctx.fillText(fl.tag, tx, ty);
            }
            ctx.restore();
          }
        }

        const isSealed = f > 0.5;
        const sizeMb = FORMA.lerp(13.8, 1.8, FORMA.smoothstep(0.2, 0.9, f)).toFixed(1);
        const pctDrop = Math.round(FORMA.lerp(3, 87, FORMA.smoothstep(0.2, 0.9, f)));
        metaEl.textContent = '14.2 MB → ' + sizeMb + ' MB · .ZIP';
        deltaEl.textContent = '-' + pctDrop + '%';
        deltaEl.style.opacity = isSealed ? '1' : '0.65';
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
    summaryZh: '极简白瓷信息流视窗向下拖拽时，顶部拉出一道高张力蔚蓝液态水滴颈部，越过阈值断裂为旋转刷新球并拂过完成光晕。',
    summaryEn: 'Minimalist Activity card stretching a vivid blue liquid teardrop neck on downward pull, snapping cleanly into a floating refresh orb.',
    tags: ['拖拽传输', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'resistance', labelZh: '液态阻尼', labelEn: 'Rubber Constant', type: 'range', defaultValue: 0.55, min: 0.25, max: 0.85, step: 0.05 },
      { key: 'threshold', labelZh: '断裂阈值', labelEn: 'Snap Pull', type: 'range', defaultValue: 56, min: 38, max: 76, step: 2, unit: 'px' },
      { key: 'accent', labelZh: '液滴蓝调', labelEn: 'Drop Accent', type: 'color', defaultValue: '#0ea5e9' },
    ],
    html: `
      <div class="ptr-phone" id="ptrPhone">
        <div class="ptr-header">
          <span class="ptr-title">Activity</span>
          <span class="ptr-dots"><i class="is-on"></i><i></i><i></i></span>
        </div>
        <div class="ptr-viewport" id="ptrView">
          <svg class="ptr-goo" viewBox="0 0 240 90" width="240" height="90">
            <defs>
              <linearGradient id="ptrDropGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#2563eb" />
                <stop offset="100%" stop-color="var(--accent)" />
              </linearGradient>
            </defs>
            <path id="ptrNeck" d="" fill="url(#ptrDropGrad)" />
            <g id="ptrOrb" transform="translate(120,24)" opacity="0">
              <circle r="12" fill="url(#ptrDropGrad)" />
              <circle id="ptrArc" r="5.6" fill="none" stroke="#ffffff" stroke-width="1.9" stroke-linecap="round" stroke-dasharray="28 36" />
              <path id="ptrChk" d="M-4.2 0.4 L-1.2 3.4 L4.6 -2.8" fill="none" stroke="#ffffff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" opacity="0" />
            </g>
          </svg>
          <div class="ptr-sheen" id="ptrSheen"></div>
          <div class="ptr-list" id="ptrList">
            <div class="ptr-item" id="ptrFirst">
              <span class="ptr-av is-blue"><i></i></span>
              <div class="ptr-bars"><span class="b1 is-dark"></span><span class="b2"></span></div>
              <span class="ptr-rpill" id="ptrFirstPill"></span>
            </div>
            <div class="ptr-item">
              <span class="ptr-av"><i></i></span>
              <div class="ptr-bars"><span class="b1"></span><span class="b2"></span></div>
              <span class="ptr-rpill"></span>
            </div>
            <div class="ptr-item">
              <span class="ptr-av"><i></i></span>
              <div class="ptr-bars"><span class="b1"></span><span class="b2"></span></div>
              <span class="ptr-rpill"></span>
            </div>
          </div>
        </div>
      </div>
    `,
    css: `
      .ptr-phone {
        width: min(244px, 86vw);
        height: 274px;
        border-radius: 26px;
        background: var(--card-bg);
        border: 1px solid rgba(148, 163, 184, 0.22);
        box-shadow: 0 20px 44px rgba(15, 23, 42, 0.08), 0 1px 3px rgba(15, 23, 42, 0.04);
        overflow: hidden;
        display: flex;
        flex-direction: column;
      }
      .ptr-header {
        height: 36px;
        padding: 0 16px;
        border-bottom: 1px solid rgba(148, 163, 184, 0.14);
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex: 0 0 36px;
        background: var(--card-bg);
        z-index: 3;
      }
      .ptr-title { font-size: 11px; font-weight: 700; color: var(--ink); letter-spacing: -0.01em; }
      .ptr-dots { display: flex; align-items: center; gap: 4px; }
      .ptr-dots i { width: 4px; height: 4px; border-radius: 50%; background: rgba(148,163,184,0.45); display: block; }
      .ptr-dots i.is-on { background: #2563eb; }
      .ptr-viewport {
        position: relative;
        flex: 1;
        overflow: hidden;
        background: #fafcff;
        cursor: grab;
        touch-action: none;
      }
      [data-theme="dark"] .ptr-viewport { background: #0f141e; }
      .ptr-viewport:active { cursor: grabbing; }
      .ptr-goo {
        position: absolute;
        top: 0;
        left: 50%;
        transform: translateX(-50%);
        pointer-events: none;
        z-index: 2;
      }
      .ptr-sheen {
        position: absolute;
        inset: 0;
        background: linear-gradient(120deg, transparent 22%, rgba(56,189,248,0.12) 48%, rgba(255,255,255,0.55) 56%, transparent 78%);
        pointer-events: none;
        opacity: 0;
        z-index: 3;
        will-change: transform, opacity;
      }
      .ptr-list {
        position: relative;
        padding: 12px;
        display: flex;
        flex-direction: column;
        gap: 10px;
        will-change: transform;
      }
      .ptr-item {
        height: 54px;
        padding: 0 12px;
        border-radius: 14px;
        background: var(--card-bg);
        border: 1px solid rgba(148, 163, 184, 0.16);
        box-shadow: 0 3px 10px rgba(15, 23, 42, 0.03);
        display: flex;
        align-items: center;
        gap: 11px;
        transition: border-color 280ms ease, box-shadow 280ms ease;
      }
      .ptr-item.is-fresh {
        border-color: rgba(148, 163, 184, 0.22);
        box-shadow: 0 5px 14px rgba(56, 189, 248, 0.08);
      }
      .ptr-av {
        width: 26px;
        height: 26px;
        border-radius: 9px;
        background: rgba(148, 163, 184, 0.14);
        display: flex;
        align-items: center;
        justify-content: center;
        flex: 0 0 26px;
      }
      .ptr-av i { width: 7px; height: 7px; border-radius: 50%; background: rgba(148,163,184,0.55); display: block; }
      .ptr-av.is-blue { background: color-mix(in srgb, var(--accent) 16%, transparent); }
      .ptr-av.is-blue i { background: #2563eb; }
      .ptr-bars { flex: 1; display: flex; flex-direction: column; gap: 6px; }
      .ptr-bars span { display: block; height: 6px; border-radius: 99px; background: rgba(148, 163, 184, 0.24); }
      .ptr-bars .b1 { width: 76%; }
      .ptr-bars .b1.is-dark { background: #1e293b; width: 68%; }
      [data-theme="dark"] .ptr-bars .b1.is-dark { background: #cbd5e1; }
      .ptr-bars .b2 { width: 52%; height: 4.5px; opacity: 0.7; }
      .ptr-rpill {
        width: 20px;
        height: 5px;
        border-radius: 99px;
        background: rgba(148, 163, 184, 0.24);
        transition: background-color 280ms ease;
      }
      .ptr-item.is-fresh .ptr-rpill { background: var(--accent); }
    `,
    js: `
      const view = document.getElementById('ptrView');
      const list = document.getElementById('ptrList');
      const neck = document.getElementById('ptrNeck');
      const orb = document.getElementById('ptrOrb');
      const arc = document.getElementById('ptrArc');
      const chk = document.getElementById('ptrChk');
      const sheen = document.getElementById('ptrSheen');
      const firstRow = document.getElementById('ptrFirst');

      const idle = FORMA.createIdleController(view, 2600);
      const pullSp = new FORMA.Spring(0, { stiffness: 250, damping: 23 });

      let dragging = false;
      let startY = 0;
      let snapped = false;
      let fresh = false;
      let spin = 0;
      let demoT = 0.0;
      let sheenT = 1;

      view.addEventListener('pointerdown', (e) => {
        dragging = true;
        snapped = false;
        fresh = false;
        firstRow.classList.remove('is-fresh');
        startY = e.clientY;
        view.setPointerCapture(e.pointerId);
      });
      view.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const dy = Math.max(0, e.clientY - startY);
        const k = Number(FORMA.params.resistance) || 0.55;
        pullSp.snap(FORMA.rubberBand(dy, 130, k));
      });
      view.addEventListener('pointerup', () => {
        if (!dragging) return;
        dragging = false;
        const thresh = Number(FORMA.params.threshold) || 56;
        if (pullSp.value >= thresh * 0.7) {
          snapped = true;
          pullSp.set(46);
          setTimeout(() => {
            snapped = false;
            fresh = true;
            sheenT = 0;
            firstRow.classList.add('is-fresh');
            pullSp.set(42);
          }, 950);
        } else {
          pullSp.set(0);
        }
      });
      view.addEventListener('click', () => {
        idle.markInput();
        snapped = false;
        fresh = true;
        sheenT = 0;
        firstRow.classList.add('is-fresh');
        pullSp.set(42);
      });

      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt }) => {
        const thresh = Number(FORMA.params.threshold) || 56;
        if (idle.idle && !dragging) {
          demoT = (demoT + dt) % 4.8;
          // 0..1.65s: liquid teardrop stretches down; 1.65..3.25s: snapped floating spinner orb; 3.25..4.8s: blue checkmark badge + subtle wash
          if (demoT < 1.65) {
            snapped = false;
            fresh = false;
            firstRow.classList.remove('is-fresh');
            const p = FORMA.smoothstep(0.05, 1.52, demoT);
            pullSp.set(p * (thresh + 10));
          } else if (demoT < 3.25) {
            snapped = true;
            fresh = false;
            firstRow.classList.remove('is-fresh');
            pullSp.set(48);
          } else {
            if (!fresh) sheenT = 0;
            snapped = false;
            fresh = true;
            firstRow.classList.add('is-fresh');
            pullSp.set(42);
          }
        }

        const y = Math.max(0, pullSp.step(dt));
        list.style.transform = 'translate3d(0,' + y.toFixed(1) + 'px,0)';

        if (sheenT < 1) {
          sheenT = Math.min(1, sheenT + dt * 1.15);
          sheen.style.opacity = (Math.sin(sheenT * Math.PI) * 0.9).toFixed(3);
          sheen.style.transform = 'translate3d(' + (-120 + sheenT * 260).toFixed(1) + 'px,0,0)';
        } else {
          sheen.style.opacity = '0';
        }

        const ratio = FORMA.clamp(y / thresh, 0, 1.15);
        if (y < 4) {
          neck.setAttribute('d', '');
          orb.setAttribute('opacity', '0');
        } else if (fresh) {
          // Refreshed: clean floating blue checkmark badge
          neck.setAttribute('d', '');
          orb.setAttribute('opacity', '1');
          orb.setAttribute('transform', 'translate(120,' + (y * 0.56).toFixed(1) + ')');
          arc.setAttribute('opacity', '0');
          chk.setAttribute('opacity', '1');
        } else if (!snapped) {
          // Elastic liquid teardrop neck connected to top header
          const bulbY = Math.min(54, y * 0.68);
          const neckW = Math.max(3.2, 18 - ratio * 13);
          const topW = 24 + (1 - Math.min(1, ratio)) * 12;
          const d =
            'M ' + (120 - topW).toFixed(1) + ' 0 ' +
            'Q ' + (120 - neckW).toFixed(1) + ' ' + (bulbY * 0.45).toFixed(1) + ' ' + (120 - 11.5).toFixed(1) + ' ' + bulbY.toFixed(1) + ' ' +
            'A 11.5 11.5 0 1 0 ' + (120 + 11.5).toFixed(1) + ' ' + bulbY.toFixed(1) + ' ' +
            'Q ' + (120 + neckW).toFixed(1) + ' ' + (bulbY * 0.45).toFixed(1) + ' ' + (120 + topW).toFixed(1) + ' 0 Z';
          neck.setAttribute('d', d);
          orb.setAttribute('opacity', '1');
          orb.setAttribute('transform', 'translate(120,' + bulbY.toFixed(1) + ')');
          arc.setAttribute('opacity', '1');
          chk.setAttribute('opacity', '0');
          arc.setAttribute('transform', 'rotate(' + (ratio * 240).toFixed(1) + ')');
        } else {
          // Snapped free: floating circular spinner orb
          neck.setAttribute('d', '');
          orb.setAttribute('opacity', '1');
          orb.setAttribute('transform', 'translate(120,' + (y * 0.56).toFixed(1) + ')');
          arc.setAttribute('opacity', '1');
          chk.setAttribute('opacity', '0');
          spin = (spin + dt * 380) % 360;
          arc.setAttribute('transform', 'rotate(' + spin.toFixed(1) + ')');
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
    summaryZh: '深空暗黑玻璃同步胶囊，由带实时激光底边进度与百分比的 Syncing 态弹性收缩变形为精巧蓝勾 Synced 徽章。',
    summaryEn: 'Dark glass Syncing pill with live percentage and glowing cyan laser progress underline that springs cleanly into a compact Synced capsule.',
    tags: ['加载状态', '暗黑质感', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'cycleSec', labelZh: '同步周期', labelEn: 'Sync Duration', type: 'range', defaultValue: 4.4, min: 2.2, max: 7.0, step: 0.2, unit: 's' },
      { key: 'stiffness', labelZh: '形变刚度', labelEn: 'Morph Spring', type: 'range', defaultValue: 280, min: 150, max: 440, step: 20 },
      { key: 'accent', labelZh: '同步蓝调', labelEn: 'Sync Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="sb-wrap" id="sbWrap">
        <button class="sb-pill" id="sbPill" type="button" aria-label="Toggle sync state">
          <span class="sb-fill" id="sbFill"></span>
          <span class="sb-laser" id="sbLaser"></span>
          <span class="sb-ico">
            <svg class="sb-spin" id="sbSpin" viewBox="0 0 24 24" width="18" height="18">
              <circle cx="12" cy="12" r="8" fill="none" stroke="rgba(148,163,184,0.22)" stroke-width="2" />
              <path d="M12 4 A8 8 0 0 1 20 12" fill="none" stroke="var(--accent)" stroke-width="2.2" stroke-linecap="round" />
            </svg>
            <svg class="sb-ok" id="sbOk" viewBox="0 0 24 24" width="20" height="20">
              <defs>
                <linearGradient id="sbOkGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stop-color="#38bdf8" />
                  <stop offset="100%" stop-color="#2563eb" />
                </linearGradient>
              </defs>
              <circle cx="12" cy="12" r="9.5" fill="url(#sbOkGrad)" />
              <path d="M8.3 12.2 L10.9 14.8 L16.0 9.4" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </span>
          <span class="sb-label" id="sbLabel">Syncing</span>
          <span class="sb-pct mono" id="sbPct">1%</span>
        </button>
      </div>
    `,
    css: `
      .sb-wrap {
        width: 340px;
        height: 160px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .sb-pill {
        position: relative;
        width: 248px;
        height: 50px;
        padding: 0 20px 0 15px;
        border-radius: 999px;
        border: 1px solid rgba(148, 163, 184, 0.24);
        background: linear-gradient(168deg, rgba(24, 34, 52, 0.94) 0%, rgba(10, 15, 24, 0.98) 100%);
        color: #f1f5f9;
        display: inline-flex;
        align-items: center;
        gap: 11px;
        font-size: 13.5px;
        font-weight: 600;
        letter-spacing: -0.01em;
        cursor: pointer;
        overflow: hidden;
        outline: none;
        box-shadow: 0 20px 46px rgba(0, 0, 0, 0.72), 0 8px 34px rgba(37, 99, 235, 0.24), inset 0 1px 0 rgba(255, 255, 255, 0.18);
        will-change: width, transform;
      }
      .sb-fill {
        position: absolute;
        left: 0;
        top: 0;
        bottom: 0;
        width: 0%;
        background:
          radial-gradient(ellipse 90% 130% at 18% 50%, rgba(56,189,248,0.28) 0%, rgba(37,99,235,0.16) 55%, transparent 100%),
          linear-gradient(90deg, rgba(56,189,248,0.20) 0%, rgba(37,99,235,0.14) 68%, rgba(56,189,248,0.0) 100%);
        mask-image: linear-gradient(90deg, black 0%, black 70%, transparent 100%);
        -webkit-mask-image: linear-gradient(90deg, black 0%, black 70%, transparent 100%);
        pointer-events: none;
        transition: opacity 260ms ease;
      }
      .sb-laser {
        position: absolute;
        left: 18px;
        bottom: 0;
        height: 1.8px;
        width: 0%;
        border-radius: 99px;
        background: linear-gradient(90deg, transparent 0%, rgba(56,189,248,0.75) 55%, #e0f2fe 96%, transparent 100%);
        box-shadow: 0 0 12px var(--accent);
        pointer-events: none;
        transition: opacity 260ms ease;
      }
      .sb-ico {
        position: relative;
        z-index: 2;
        width: 22px;
        height: 22px;
        flex: 0 0 22px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .sb-spin, .sb-ok {
        position: absolute;
        inset: 2px;
        will-change: transform, opacity;
      }
      .sb-label {
        position: relative;
        z-index: 2;
        white-space: nowrap;
      }
      .sb-pct {
        position: relative;
        z-index: 2;
        margin-left: auto;
        font-size: 11px;
        font-weight: 600;
        color: #7dd3fc;
        white-space: nowrap;
        will-change: opacity;
      }
    `,
    js: `
      const wrap = document.getElementById('sbWrap');
      const pill = document.getElementById('sbPill');
      const fillEl = document.getElementById('sbFill');
      const laserEl = document.getElementById('sbLaser');
      const spinSvg = document.getElementById('sbSpin');
      const okSvg = document.getElementById('sbOk');
      const labelEl = document.getElementById('sbLabel');
      const pctEl = document.getElementById('sbPct');

      const idle = FORMA.createIdleController(wrap, 2800);
      const widthSp = new FORMA.Spring(248, { stiffness: 280, damping: 24 });
      const scaleSp = new FORMA.Spring(1, { stiffness: 340, damping: 20 });

      let synced = false;
      let cycleT = 0.0;
      let spinDeg = 0;

      function setSynced(done) {
        synced = done;
        widthSp.set(synced ? 142 : 248);
        scaleSp.impulse(synced ? 1.1 : -0.7);
        labelEl.textContent = synced ? 'Synced' : 'Syncing';
        pctEl.style.opacity = synced ? '0' : '1';
        spinSvg.style.opacity = synced ? '0' : '1';
        okSvg.style.opacity = synced ? '1' : '0';
        okSvg.style.transform = synced ? 'scale(1)' : 'scale(0.5)';
        if (synced) {
          fillEl.style.opacity = '0';
          laserEl.style.opacity = '0';
        } else {
          fillEl.style.opacity = '1';
          laserEl.style.opacity = '1';
        }
      }

      pill.addEventListener('click', () => {
        idle.markInput();
        setSynced(true);
      });

      FORMA.onUpdate(({ params }) => {
        widthSp.stiffness = Number(params.stiffness) || 280;
      });

      setSynced(false);

      FORMA.createLoop(({ dt }) => {
        const period = Number(FORMA.params.cycleSec) || 4.8;
        if (idle.idle) {
          cycleT = (cycleT + dt) % period;
          // 0..3.15s: Syncing 0% -> 100%; 3.15..4.8s: Synced compact glowing pill
          if (cycleT < 3.15) {
            if (synced) setSynced(false);
            const p = FORMA.clamp(cycleT / 3.05, 0.0, 1);
            const pct = Math.round(p * 100);
            pctEl.textContent = pct + '%';
            fillEl.style.width = Math.min(100, (p * 112 + 10)).toFixed(1) + '%';
            laserEl.style.width = (p * 84).toFixed(1) + '%';
          } else {
            if (!synced) setSynced(true);
          }
        }

        spinDeg = (spinDeg + dt * 330) % 360;
        spinSvg.style.transform = (synced ? 'scale(0.5) ' : 'scale(1) ') + 'rotate(' + spinDeg.toFixed(1) + 'deg)';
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
    summaryZh: '悬浮于纯白舞台的四阶段极简引导进度轨，细线连接轨平滑注满蓝光并伴随节点弹性弹出确认勾选徽章。',
    summaryEn: 'Floating 4-step wizard rail on pure white filling hairline blue connectors smoothly and popping crisp verified check badges.',
    tags: ['微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'stepDelay', labelZh: '推进间隔', labelEn: 'Step Interval', type: 'range', defaultValue: 1.05, min: 0.6, max: 2.6, step: 0.05, unit: 's' },
      { key: 'stiffness', labelZh: '弹出刚度', labelEn: 'Pop Stiffness', type: 'range', defaultValue: 300, min: 160, max: 460, step: 20 },
      { key: 'accent', labelZh: '进度蓝调', labelEn: 'Rail Accent', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
      <div class="wz-stage" id="wzStage">
        <div class="wz-rail-wrap">
          <div class="wz-track"></div>
          <div class="wz-fill" id="wzFill"></div>
          <div class="wz-nodes" id="wzNodes">
            <button class="wz-node" data-i="0" type="button">
              <span class="wz-circle"><span class="wz-num">1</span><svg class="wz-chk" viewBox="0 0 18 18" width="14" height="14"><path d="M4.5 9.4 L7.6 12.5 L13.8 6" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" /></svg></span>
              <span class="wz-lbl">Specs</span>
            </button>
            <button class="wz-node" data-i="1" type="button">
              <span class="wz-circle"><span class="wz-num">2</span><svg class="wz-chk" viewBox="0 0 18 18" width="14" height="14"><path d="M4.5 9.4 L7.6 12.5 L13.8 6" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" /></svg></span>
              <span class="wz-lbl">Style</span>
            </button>
            <button class="wz-node" data-i="2" type="button">
              <span class="wz-circle"><span class="wz-num">3</span><svg class="wz-chk" viewBox="0 0 18 18" width="14" height="14"><path d="M4.5 9.4 L7.6 12.5 L13.8 6" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" /></svg></span>
              <span class="wz-lbl">Bake</span>
            </button>
            <button class="wz-node" data-i="3" type="button">
              <span class="wz-circle"><span class="wz-num">4</span><svg class="wz-chk" viewBox="0 0 18 18" width="14" height="14"><path d="M4.5 9.4 L7.6 12.5 L13.8 6" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" /></svg></span>
              <span class="wz-lbl">Ship</span>
            </button>
          </div>
        </div>
      </div>
    `,
    css: `
      .wz-stage {
        width: min(400px, 92vw);
        height: 150px;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
      }
      .wz-rail-wrap {
        position: relative;
        width: 100%;
      }
      .wz-track, .wz-fill {
        position: absolute;
        top: 18px;
        left: 28px;
        right: 28px;
        height: 2px;
        border-radius: 99px;
        background: rgba(148, 163, 184, 0.25);
      }
      .wz-fill {
        right: auto;
        width: 0;
        background: linear-gradient(90deg, var(--accent), #38bdf8);
        box-shadow: 0 0 8px color-mix(in srgb, var(--accent) 32%, transparent);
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
        gap: 9px;
        cursor: pointer;
        width: 56px;
        outline: none;
      }
      .wz-circle {
        position: relative;
        width: 36px;
        height: 36px;
        border-radius: 50%;
        background: var(--card-bg);
        border: 1.5px solid rgba(148, 163, 184, 0.34);
        color: #94a3b8;
        font-size: 12px;
        font-weight: 700;
        display: flex;
        align-items: center;
        justify-content: center;
        will-change: transform;
        transition: background-color 240ms ease, border-color 240ms ease, color 240ms ease, box-shadow 260ms ease;
      }
      .wz-chk {
        position: absolute;
        opacity: 0;
        transform: scale(0.5);
        transition: opacity 200ms ease, transform 240ms cubic-bezier(0.22, 1, 0.36, 1);
      }
      .wz-num {
        transition: opacity 180ms ease, transform 200ms ease;
      }
      .wz-node.is-current .wz-circle {
        border-color: var(--accent);
        border-width: 2px;
        color: var(--accent);
        box-shadow: 0 0 0 6px color-mix(in srgb, var(--accent) 16%, transparent);
      }
      .wz-node.is-done .wz-circle {
        background: var(--accent);
        border-color: var(--accent);
        color: #ffffff;
        box-shadow: 0 6px 16px color-mix(in srgb, var(--accent) 32%, transparent);
      }
      .wz-node.is-done .wz-num { opacity: 0; transform: scale(0.5); }
      .wz-node.is-done .wz-chk { opacity: 1; transform: scale(1); }
      .wz-lbl {
        font-size: 11px;
        font-weight: 550;
        color: #94a3b8;
        transition: color 220ms ease;
      }
      .wz-node.is-done .wz-lbl { color: #64748b; }
      .wz-node.is-current .wz-lbl { color: var(--ink); font-weight: 700; }
    `,
    js: `
      const stageEl = document.getElementById('wzStage');
      const fill = document.getElementById('wzFill');
      const nodes = Array.from(document.querySelectorAll('.wz-node'));
      const circles = nodes.map(n => n.querySelector('.wz-circle'));

      const idle = FORMA.createIdleController(stageEl, 2600);
      const fillSp = new FORMA.Spring(0, { stiffness: 250, damping: 24 });
      const nodeSps = nodes.map(() => new FORMA.Spring(1, { stiffness: 300, damping: 16 }));

      let step = 0;
      let timer = 0.0;

      function setStep(idx) {
        step = ((idx % 4) + 4) % 4;
        fillSp.set(step / 3);
        nodeSps[step].impulse(2.2);
        nodes.forEach((n, i) => {
          n.classList.toggle('is-done', i < step);
          n.classList.toggle('is-current', i === step);
        });
      }

      nodes.forEach((n, i) => n.addEventListener('click', (e) => {
        e.stopPropagation();
        idle.markInput();
        timer = 0;
        setStep(i);
      }));
      stageEl.addEventListener('click', () => {
        idle.markInput();
        timer = 0;
        setStep(step + 1);
      });

      FORMA.onUpdate(({ params }) => {
        const st = Number(params.stiffness) || 300;
        nodeSps.forEach(sp => { sp.stiffness = st; });
      });

      setStep(0);

      FORMA.createLoop(({ dt }) => {
        const interval = Number(FORMA.params.stepDelay) || 1.05;
        if (idle.idle) {
          timer += dt;
          if (timer >= interval) {
            timer = 0;
            setStep(step + 1);
          }
        }
        const f = FORMA.clamp(fillSp.step(dt), 0, 1);
        fill.style.width = 'calc((100% - 56px) * ' + f.toFixed(4) + ')';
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
    summaryZh: '极简纯白水平下载进度条胶囊，左侧环形下载箭头与右侧百分比在抵达 100% 时优雅变形为钴蓝确认勾选与 Open 按钮。',
    summaryEn: 'Compact white download bar with circular arrow ring and tabular percentage that morphs cleanly into a blue checkmark and Open pill at 100%.',
    tags: ['加载状态', '拖拽传输'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'bandwidth', labelZh: '传输速度', labelEn: 'Download Speed', type: 'range', defaultValue: 6.2, min: 2.0, max: 12.0, step: 0.4, unit: 'MB/s' },
      { key: 'glowEdge', labelZh: '前沿辉光', labelEn: 'Edge Glow', type: 'range', defaultValue: 1, min: 0.2, max: 1.6, step: 0.1 },
      { key: 'accent', labelZh: '进度蓝调', labelEn: 'Bar Accent', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
      <div class="dl-card" id="dlCard">
        <div class="dl-ring-box" id="dlRingBox">
          <svg viewBox="0 0 36 36" width="34" height="34">
            <circle cx="18" cy="18" r="14.5" fill="none" stroke="rgba(148,163,184,0.22)" stroke-width="2" />
            <circle id="dlArc" cx="18" cy="18" r="14.5" fill="none" stroke="var(--accent)" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="91.1" stroke-dashoffset="91.1" transform="rotate(-90 18 18)" />
          </svg>
          <span class="dl-fill-circle"></span>
          <svg class="dl-arrow" viewBox="0 0 18 18" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
            <path d="M9 4.5v8.5M6 10l3 3 3-3" />
          </svg>
          <svg class="dl-chk" viewBox="0 0 18 18" width="15" height="15" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M4.5 9.4 L7.6 12.5 L13.8 6" />
          </svg>
        </div>
        <div class="dl-mid">
          <div class="dl-row">
            <span class="dl-name">forma-pack.zip</span>
            <span class="dl-saved" id="dlSaved">Saved</span>
            <span class="dl-size mono">14.8 MB</span>
          </div>
          <div class="dl-track" id="dlTrack">
            <div class="dl-bar" id="dlBar"><span class="dl-tip" id="dlTip"></span></div>
          </div>
        </div>
        <div class="dl-right">
          <span class="dl-pct mono" id="dlPct">34%</span>
          <button class="dl-open" id="dlOpen" type="button">Open</button>
        </div>
      </div>
    `,
    css: `
      .dl-card {
        width: min(352px, 92vw);
        height: 62px;
        padding: 0 14px;
        border-radius: 18px;
        background: var(--card-bg);
        border: 1px solid rgba(148, 163, 184, 0.22);
        box-shadow: 0 14px 36px rgba(15, 23, 42, 0.07), 0 1px 3px rgba(15, 23, 42, 0.04);
        display: flex;
        align-items: center;
        gap: 12px;
        cursor: pointer;
        user-select: none;
      }
      .dl-ring-box {
        position: relative;
        width: 34px;
        height: 34px;
        flex: 0 0 34px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .dl-fill-circle {
        position: absolute;
        inset: 1px;
        border-radius: 50%;
        background: linear-gradient(135deg, #3b82f6 0%, var(--accent) 100%);
        transform: scale(0.2);
        opacity: 0;
        transition: transform 280ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease;
      }
      .dl-card.is-complete .dl-fill-circle {
        transform: scale(1);
        opacity: 1;
        box-shadow: 0 6px 14px color-mix(in srgb, var(--accent) 34%, transparent);
      }
      .dl-arrow, .dl-chk {
        position: absolute;
        transition: opacity 200ms ease, transform 240ms cubic-bezier(0.22, 1, 0.36, 1);
      }
      .dl-arrow { color: var(--accent); }
      .dl-chk { opacity: 0; transform: scale(0.5); }
      .dl-card.is-complete .dl-arrow { opacity: 0; transform: scale(0.4); }
      .dl-card.is-complete .dl-chk { opacity: 1; transform: scale(1); }
      .dl-mid {
        flex: 1;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 7px;
      }
      .dl-row {
        display: flex;
        align-items: center;
        gap: 6px;
      }
      .dl-name {
        font-size: 12px;
        font-weight: 650;
        color: var(--ink);
        letter-spacing: -0.01em;
      }
      .dl-saved {
        font-size: 10px;
        font-weight: 600;
        color: #38bdf8;
        opacity: 0;
        transition: opacity 240ms ease;
      }
      .dl-card.is-complete .dl-saved { opacity: 1; }
      .dl-size {
        margin-left: auto;
        font-size: 9.5px;
        color: var(--ink-3);
      }
      .dl-track {
        position: relative;
        height: 4px;
        border-radius: 99px;
        background: rgba(148, 163, 184, 0.2);
        overflow: hidden;
      }
      .dl-bar {
        position: relative;
        height: 100%;
        width: 24%;
        border-radius: 99px;
        background: linear-gradient(90deg, var(--accent) 0%, #38bdf8 100%);
      }
      .dl-tip {
        position: absolute;
        right: 0;
        top: 0;
        bottom: 0;
        width: 18px;
        background: linear-gradient(90deg, transparent, rgba(255,255,255,0.9));
      }
      .dl-right {
        position: relative;
        width: 50px;
        height: 26px;
        flex: 0 0 50px;
        display: flex;
        align-items: center;
        justify-content: flex-end;
      }
      .dl-pct {
        font-size: 12px;
        font-weight: 700;
        color: var(--ink);
        transition: opacity 200ms ease, transform 220ms ease;
      }
      .dl-card.is-complete .dl-pct {
        opacity: 0;
        transform: scale(0.7);
        pointer-events: none;
      }
      .dl-open {
        position: absolute;
        right: 0;
        height: 25px;
        padding: 0 12px;
        border-radius: 999px;
        border: none;
        background: linear-gradient(135deg, #3b82f6 0%, var(--accent) 100%);
        color: #ffffff;
        font-size: 10.5px;
        font-weight: 650;
        cursor: pointer;
        opacity: 0;
        transform: scale(0.75);
        pointer-events: none;
        box-shadow: 0 6px 14px color-mix(in srgb, var(--accent) 32%, transparent);
        transition: opacity 240ms ease, transform 280ms cubic-bezier(0.22, 1, 0.36, 1);
      }
      .dl-card.is-complete .dl-open {
        opacity: 1;
        transform: scale(1);
        pointer-events: auto;
      }
    `,
    js: `
      const card = document.getElementById('dlCard');
      const arc = document.getElementById('dlArc');
      const bar = document.getElementById('dlBar');
      const tip = document.getElementById('dlTip');
      const pctEl = document.getElementById('dlPct');
      const openBtn = document.getElementById('dlOpen');

      const TOTAL_MB = 14.8;
      const CIRC = 2 * Math.PI * 14.5;
      let progress = 0.16;
      let holdDone = 0;

      function restart() {
        progress = 0.02;
        holdDone = 0;
      }

      openBtn.addEventListener('click', (e) => { e.stopPropagation(); restart(); });
      card.addEventListener('click', () => {
        if (progress >= 0.999) restart();
        else progress = 1;
      });

      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt, elapsed }) => {
        const bw = Number(FORMA.params.bandwidth) || 6.2;
        const glow = Number(FORMA.params.glowEdge) || 1;
        tip.style.opacity = (glow * 0.85).toFixed(2);

        if (progress < 1) {
          const jitter = 1 + Math.sin(elapsed * 4.5) * 0.08;
          progress = Math.min(1, progress + (dt * bw * jitter) / TOTAL_MB);
        } else {
          holdDone += dt;
          if (holdDone > 2.2) restart();
        }

        const done = progress >= 0.999;
        card.classList.toggle('is-complete', done);
        bar.style.width = (progress * 100).toFixed(2) + '%';
        arc.setAttribute('stroke-dashoffset', (CIRC * (1 - progress)).toFixed(2));
        pctEl.textContent = Math.round(progress * 100) + '%';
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
    summaryZh: '深空悬浮黑曜石玻璃更新提示胶囊，右侧光泽钴蓝 Restart 按钮点击后依次变形为旋转安装态（带底边激光进度）与勾选完成态。',
    summaryEn: 'Floating obsidian glass update capsule whose glowing cobalt Restart pill morphs through a spinning Installing bar into an Updated check badge.',
    tags: ['微交互', '暗黑质感'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'pulseSpeed', labelZh: '动画节奏', labelEn: 'Cycle Pace', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.2, step: 0.1, unit: 'x' },
      { key: 'borderGlow', labelZh: '氛围蓝光', labelEn: 'Blue Bloom', type: 'range', defaultValue: 0.9, min: 0.2, max: 1.4, step: 0.1 },
      { key: 'accent', labelZh: '按钮蓝调', labelEn: 'Button Accent', type: 'color', defaultValue: '#3b82f6' },
    ],
    html: `
      <div class="up-stage" id="upStage">
        <div class="up-bloom" id="upBloom"></div>
        <div class="up-pill" id="upPill">
          <div class="up-laser" id="upLaser"></div>
          <div class="up-ico-well">
            <svg id="upIcoSvg" viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="#7dd3fc" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
              <path d="M15.5 10a5.5 5.5 0 0 1-9.4 3.9M4.5 10a5.5 5.5 0 0 1 9.4-3.9" />
              <path d="M13.8 3.8v2.6h-2.6M6.2 16.2v-2.6h2.6" />
            </svg>
          </div>
          <div class="up-copy">
            <div class="up-title" id="upTitle">Version 2.5 ready</div>
            <div class="up-sub" id="upSub">Performance &amp; polish</div>
          </div>
          <button class="up-btn" id="upBtn" type="button">
            <span class="up-btn-lbl" id="upBtnLbl">Restart</span>
            <svg class="up-spin" id="upSpin" viewBox="0 0 20 20" width="15" height="15">
              <circle cx="10" cy="10" r="6.5" fill="none" stroke="rgba(255,255,255,0.3)" stroke-width="2" />
              <path d="M10 3.5 A6.5 6.5 0 0 1 16.5 10" fill="none" stroke="#ffffff" stroke-width="2.1" stroke-linecap="round" />
            </svg>
            <svg class="up-chk" id="upChk" viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="#ffffff" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
              <path d="M5.2 10.4 L8.5 13.7 L15.2 6.8" />
            </svg>
          </button>
        </div>
      </div>
    `,
    css: `
      .up-stage {
        position: relative;
        width: min(420px, 94vw);
        height: 160px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .up-bloom {
        position: absolute;
        right: 36px;
        width: 150px;
        height: 110px;
        border-radius: 50%;
        background: radial-gradient(circle, color-mix(in srgb, var(--accent) 44%, transparent) 0%, transparent 70%);
        pointer-events: none;
        filter: blur(8px);
      }
      .up-pill {
        position: relative;
        width: min(358px, 90vw);
        height: 54px;
        padding: 0 11px 0 13px;
        border-radius: 18px;
        background: linear-gradient(170deg, rgba(24, 33, 49, 0.94) 0%, rgba(11, 15, 24, 0.98) 100%);
        border: 1px solid rgba(148, 163, 184, 0.22);
        box-shadow: 0 22px 48px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.14);
        display: flex;
        align-items: center;
        gap: 11px;
        overflow: hidden;
        will-change: transform;
      }
      .up-laser {
        position: absolute;
        left: 0;
        bottom: 0;
        height: 2px;
        width: 0%;
        background: linear-gradient(90deg, transparent, #38bdf8, #e0f2fe);
        box-shadow: 0 0 10px #38bdf8;
        opacity: 0;
        pointer-events: none;
      }
      .up-ico-well {
        width: 30px;
        height: 30px;
        border-radius: 50%;
        background: rgba(56, 189, 248, 0.12);
        border: 1px solid rgba(56, 189, 248, 0.26);
        display: flex;
        align-items: center;
        justify-content: center;
        flex: 0 0 30px;
      }
      .up-copy { flex: 1; min-width: 0; }
      .up-title { font-size: 12px; font-weight: 650; color: #f8fafc; letter-spacing: -0.01em; line-height: 1.25; }
      .up-sub { font-size: 9.5px; color: #64748b; margin-top: 1px; }
      .up-btn {
        position: relative;
        width: 86px;
        height: 32px;
        padding: 0;
        border-radius: 999px;
        border: none;
        background: linear-gradient(135deg, #60a5fa 0%, var(--accent) 55%, #2563eb 100%);
        color: #ffffff;
        font-size: 11.5px;
        font-weight: 650;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        flex-shrink: 0;
        box-shadow: 0 8px 22px color-mix(in srgb, var(--accent) 45%, transparent), inset 0 1px 1px rgba(255,255,255,0.35);
        outline: none;
        will-change: transform, width;
      }
      .up-btn-lbl, .up-spin, .up-chk {
        position: absolute;
        transition: opacity 200ms ease, transform 220ms ease;
      }
      .up-spin, .up-chk { opacity: 0; transform: scale(0.5); }
      .up-btn.is-busy .up-btn-lbl { opacity: 0; transform: scale(0.6); }
      .up-btn.is-busy .up-spin { opacity: 1; transform: scale(1); }
      .up-btn.is-done .up-btn-lbl { opacity: 0; transform: scale(0.6); }
      .up-btn.is-done .up-chk { opacity: 1; transform: scale(1); }
    `,
    js: `
      const pill = document.getElementById('upPill');
      const bloom = document.getElementById('upBloom');
      const laser = document.getElementById('upLaser');
      const icoSvg = document.getElementById('upIcoSvg');
      const titleEl = document.getElementById('upTitle');
      const subEl = document.getElementById('upSub');
      const btn = document.getElementById('upBtn');
      const spin = document.getElementById('upSpin');

      const idle = FORMA.createIdleController(pill, 2800);
      const scaleSp = new FORMA.Spring(1, { stiffness: 320, damping: 22 });
      let phase = 'ready'; // ready | busy | done
      let phaseT = 0;
      let spinDeg = 0;
      let icoDeg = 0;

      function setPhase(next) {
        phase = next;
        phaseT = 0;
        btn.classList.toggle('is-busy', phase === 'busy');
        btn.classList.toggle('is-done', phase === 'done');
        scaleSp.impulse(0.9);
        if (phase === 'ready') {
          titleEl.textContent = 'Version 2.5 ready';
          subEl.textContent = 'Performance & polish';
          laser.style.opacity = '0';
          laser.style.width = '0%';
        } else if (phase === 'busy') {
          titleEl.textContent = 'Installing v2.5…';
          subEl.textContent = 'Applying update';
          laser.style.opacity = '1';
        } else {
          titleEl.textContent = 'Updated to v2.5';
          subEl.textContent = 'Up to date';
          laser.style.opacity = '0';
        }
      }

      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        idle.markInput();
        if (phase === 'ready') setPhase('busy');
        else if (phase === 'busy') setPhase('done');
        else setPhase('ready');
      });
      pill.addEventListener('click', () => {
        idle.markInput();
        if (phase === 'ready') setPhase('done');
        else setPhase('ready');
      });

      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt }) => {
        const pace = Number(FORMA.params.pulseSpeed) || 1.0;
        const glow = Number(FORMA.params.borderGlow) || 0.9;
        bloom.style.opacity = FORMA.clamp(glow, 0.15, 1.3).toFixed(2);

        icoDeg = (icoDeg + dt * (phase === 'busy' ? 190 : 32) * pace) % 360;
        icoSvg.style.transform = 'rotate(' + icoDeg.toFixed(1) + 'deg)';

        if (phase === 'busy') {
          spinDeg = (spinDeg + dt * 360) % 360;
          spin.style.transform = 'rotate(' + spinDeg.toFixed(1) + 'deg)';
          phaseT += dt * pace;
          const p = FORMA.clamp(phaseT / 1.15, 0, 1);
          laser.style.width = (p * 100).toFixed(1) + '%';
          if (phaseT >= 1.15) setPhase('done');
        } else if (idle.idle) {
          phaseT += dt * pace;
          // Hold ready until ~2.55s so t=0.45..2.15s show Ready, t=3.00s shows Installing, then Done!
          if (phase === 'ready' && phaseT > 2.55) setPhase('busy');
          else if (phase === 'done' && phaseT > 1.8) setPhase('ready');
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
    summaryZh: '深空路径追踪视窗，带四角白框激光扫描线的 4×3 渲染分块逐块将经纬线框球体收敛为通透蓝宝石光学着色球。',
    summaryEn: 'Dark path-tracing viewport where 4x3 bracketed laser-scanned buckets resolve a wireframe sphere into a photoreal glowing sapphire studio orb.',
    tags: ['加载状态', '设计工具', '暗黑质感'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'renderSpeed', labelZh: '采样速度', labelEn: 'Sample Speed', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.2, step: 0.05, unit: 'x' },
      { key: 'glowBoost', labelZh: '着色辉光', labelEn: 'Shading Glow', type: 'range', defaultValue: 1.0, min: 0.5, max: 1.5, step: 0.1 },
      { key: 'accent', labelZh: '球体蓝调', labelEn: 'Sphere Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="rt-box" id="rtBox">
        <canvas id="rtCanvas"></canvas>
        <div class="rt-foot mono">
          <span class="rt-pct"><i class="rt-dot"></i><span id="rtPct">15%</span></span>
          <div class="rt-bar-wrap"><div class="rt-bar-fill" id="rtBarFill"></div></div>
          <svg class="rt-grid-ico" viewBox="0 0 12 12" width="10" height="10" fill="currentColor">
            <rect x="0.5" y="0.5" width="3" height="3" rx="0.6" /><rect x="4.5" y="0.5" width="3" height="3" rx="0.6" /><rect x="8.5" y="0.5" width="3" height="3" rx="0.6" />
            <rect x="0.5" y="4.5" width="3" height="3" rx="0.6" /><rect x="4.5" y="4.5" width="3" height="3" rx="0.6" /><rect x="8.5" y="4.5" width="3" height="3" rx="0.6" />
            <rect x="0.5" y="8.5" width="3" height="3" rx="0.6" /><rect x="4.5" y="8.5" width="3" height="3" rx="0.6" /><rect x="8.5" y="8.5" width="3" height="3" rx="0.6" />
          </svg>
        </div>
      </div>
    `,
    css: `
      .rt-box {
        width: min(352px, 92vw);
        padding: 10px 10px 9px;
        border-radius: 18px;
        background: linear-gradient(180deg, #0c121e 0%, #070b13 100%);
        border: 1px solid rgba(148, 163, 184, 0.2);
        box-shadow: 0 24px 54px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.08);
        cursor: pointer;
      }
      #rtCanvas {
        width: 100%;
        height: 186px;
        border-radius: 11px;
        display: block;
        background: #060910;
      }
      .rt-foot {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-top: 9px;
        padding: 0 4px;
        font-size: 9px;
        color: #94a3b8;
      }
      .rt-pct {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        min-width: 34px;
        color: #cbd5e1;
        font-weight: 600;
      }
      .rt-dot {
        width: 4.5px;
        height: 4.5px;
        border-radius: 50%;
        background: var(--accent);
        box-shadow: 0 0 6px var(--accent);
        display: inline-block;
      }
      .rt-bar-wrap {
        flex: 1;
        height: 3px;
        border-radius: 99px;
        background: rgba(148, 163, 184, 0.18);
        overflow: hidden;
      }
      .rt-bar-fill {
        height: 100%;
        width: 15%;
        border-radius: 99px;
        background: linear-gradient(90deg, #2563eb, var(--accent));
      }
      .rt-grid-ico {
        color: #64748b;
        flex: 0 0 10px;
      }
    `,
    js: `
      const box = document.getElementById('rtBox');
      const canvas = document.getElementById('rtCanvas');
      const ctx = canvas.getContext('2d');
      const pctEl = document.getElementById('rtPct');
      const barFill = document.getElementById('rtBarFill');

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = 332, H = 186;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.scale(dpr, dpr);

      const COLS = 4, ROWS = 3;
      const TW = W / COLS, TH = H / ROWS;
      const cx = W / 2, cy = H / 2 - 2, SR = 52;

      // Center-outward spiral render bucket order across 4x3 grid
      const order = [5, 6, 1, 2, 7, 10, 9, 4, 0, 3, 11, 8];
      let progressTiles = 1.4;
      let holdDone = 0;

      function hexToRgb(hex) {
        const clean = (hex || '#38bdf8').replace('#', '');
        const n = parseInt(clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean, 16);
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      // Draw unrendered wireframe blueprint sphere scene
      function drawWireScene() {
        ctx.fillStyle = '#060a12';
        ctx.fillRect(0, 0, W, H);

        // Subtle bucket grid lines
        ctx.strokeStyle = 'rgba(148,163,184,0.08)';
        ctx.lineWidth = 1;
        for (let c = 1; c < COLS; c++) {
          ctx.beginPath(); ctx.moveTo(c * TW, 0); ctx.lineTo(c * TW, H); ctx.stroke();
        }
        for (let r = 1; r < ROWS; r++) {
          ctx.beginPath(); ctx.moveTo(0, r * TH); ctx.lineTo(W, r * TH); ctx.stroke();
        }

        // Latitude / longitude wireframe sphere
        ctx.strokeStyle = 'rgba(148,163,184,0.16)';
        ctx.lineWidth = 0.85;
        ctx.beginPath();
        ctx.arc(cx, cy, SR, 0, Math.PI * 2);
        ctx.stroke();
        for (let k = -2; k <= 2; k++) {
          const rx = Math.max(8, Math.abs(k) * 17 + 8);
          ctx.beginPath();
          ctx.ellipse(cx, cy, rx, SR, 0, 0, Math.PI * 2);
          ctx.stroke();
          const ry = Math.max(6, Math.abs(k) * 16 + 6);
          ctx.beginPath();
          ctx.ellipse(cx, cy, SR, ry, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      // Draw photoreal shaded sapphire studio sphere (clipped to completed buckets)
      function drawShadedScene(r, g, b, glow) {
        const bg = ctx.createRadialGradient(cx, cy, 12, cx, cy, 170);
        bg.addColorStop(0, 'rgba(' + r + ',' + g + ',' + b + ',' + (0.24 * glow).toFixed(3) + ')');
        bg.addColorStop(0.55, 'rgba(14,24,44,0.92)');
        bg.addColorStop(1, '#070b14');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, W, H);

        // Subtle floor reflection under sphere
        const floor = ctx.createRadialGradient(cx, cy + SR + 12, 4, cx, cy + SR + 12, 72);
        floor.addColorStop(0, 'rgba(' + r + ',' + g + ',' + b + ',0.36)');
        floor.addColorStop(1, 'rgba(' + r + ',' + g + ',' + b + ',0)');
        ctx.fillStyle = floor;
        ctx.beginPath();
        ctx.ellipse(cx, cy + SR + 10, 68, 14, 0, 0, Math.PI * 2);
        ctx.fill();

        // Ambient sphere outer bloom
        const bloom = ctx.createRadialGradient(cx - 8, cy - 10, SR * 0.45, cx, cy, SR * 1.75);
        bloom.addColorStop(0, 'rgba(' + r + ',' + g + ',' + b + ',' + (0.30 * glow).toFixed(3) + ')');
        bloom.addColorStop(0.55, 'rgba(37,99,235,' + (0.14 * glow).toFixed(3) + ')');
        bloom.addColorStop(1, 'rgba(' + r + ',' + g + ',' + b + ',0)');
        ctx.fillStyle = bloom;
        ctx.beginPath();
        ctx.arc(cx, cy, SR * 1.75, 0, Math.PI * 2);
        ctx.fill();

        // Silky studio sapphire glass sphere body
        const sg = ctx.createRadialGradient(cx - 17, cy - 19, 3, cx, cy, SR);
        sg.addColorStop(0, '#f0f9ff');
        sg.addColorStop(0.24, '#93c5fd');
        sg.addColorStop(0.54, '#3b82f6');
        sg.addColorStop(0.84, '#1e3a8a');
        sg.addColorStop(1, '#0b1533');
        ctx.fillStyle = sg;
        ctx.beginPath();
        ctx.arc(cx, cy, SR, 0, Math.PI * 2);
        ctx.fill();

        // Soft diffused specular dome
        const spec = ctx.createRadialGradient(cx - 19, cy - 21, 1, cx - 19, cy - 21, 22);
        spec.addColorStop(0, 'rgba(255,255,255,0.82)');
        spec.addColorStop(0.45, 'rgba(224,242,254,0.28)');
        spec.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = spec;
        ctx.beginPath();
        ctx.arc(cx, cy, SR, 0, Math.PI * 2);
        ctx.fill();

        // Subtle cool Fresnel rim
        ctx.strokeStyle = 'rgba(147,197,253,0.22)';
        ctx.lineWidth = 1.0;
        ctx.stroke();
      }

      box.addEventListener('click', () => {
        if (progressTiles >= 12) {
          progressTiles = 0;
          holdDone = 0;
        } else {
          progressTiles = 12;
        }
      });

      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt }) => {
        const spd = Number(FORMA.params.renderSpeed) || 1.0;
        const glow = Number(FORMA.params.glowBoost) || 1.0;
        const [r, g, b] = hexToRgb(String(FORMA.params.accent || '#38bdf8'));

        if (progressTiles < 12) {
          progressTiles = Math.min(12, progressTiles + dt * 3.45 * spd);
        } else {
          holdDone += dt;
          if (holdDone > 2.2) {
            progressTiles = 0;
            holdDone = 0;
          }
        }

        drawWireScene();

        const completedCount = Math.floor(progressTiles);
        const partial = progressTiles - completedCount;

        // Clip & render all completed buckets + scanned top portion of active bucket
        ctx.save();
        ctx.beginPath();
        for (let i = 0; i < completedCount; i++) {
          const idx = order[i];
          const c = idx % COLS, row = Math.floor(idx / COLS);
          ctx.rect(c * TW, row * TH, TW + 0.5, TH + 0.5);
        }
        if (completedCount < 12) {
          const idx = order[completedCount];
          const c = idx % COLS, row = Math.floor(idx / COLS);
          ctx.rect(c * TW, row * TH, TW + 0.5, TH * partial);
        }
        ctx.clip();
        drawShadedScene(r, g, b, glow);
        ctx.restore();

        // Active bucket 4 crisp L-brackets + bright cyan horizontal scanline
        if (completedCount < 12) {
          const idx = order[completedCount];
          const bx = (idx % COLS) * TW;
          const by = Math.floor(idx / COLS) * TH;
          const scanY = by + TH * partial;

          // Bright scanline laser
          const lg = ctx.createLinearGradient(bx, scanY - 8, bx, scanY);
          lg.addColorStop(0, 'rgba(' + r + ',' + g + ',' + b + ',0)');
          lg.addColorStop(1, 'rgba(224,242,254,0.85)');
          ctx.fillStyle = lg;
          ctx.fillRect(bx + 1, scanY - 8, TW - 2, 8);

          ctx.strokeStyle = '#e0f2fe';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(bx + 2, scanY);
          ctx.lineTo(bx + TW - 2, scanY);
          ctx.stroke();

          // 4 white/cyan corner L-brackets
          const arm = 9;
          ctx.strokeStyle = '#e0f2fe';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          // TL
          ctx.moveTo(bx + 2, by + 2 + arm); ctx.lineTo(bx + 2, by + 2); ctx.lineTo(bx + 2 + arm, by + 2);
          // TR
          ctx.moveTo(bx + TW - 2 - arm, by + 2); ctx.lineTo(bx + TW - 2, by + 2); ctx.lineTo(bx + TW - 2, by + 2 + arm);
          // BL
          ctx.moveTo(bx + 2, by + TH - 2 - arm); ctx.lineTo(bx + 2, by + TH - 2); ctx.lineTo(bx + 2 + arm, by + TH - 2);
          // BR
          ctx.moveTo(bx + TW - 2 - arm, by + TH - 2); ctx.lineTo(bx + TW - 2, by + TH - 2); ctx.lineTo(bx + TW - 2, by + TH - 2 - arm);
          ctx.stroke();
        }

        const pct = Math.round((progressTiles / 12) * 100);
        pctEl.textContent = pct + '%';
        barFill.style.width = pct + '%';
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
    summaryZh: '极简纯白层级文件树，配备 1px 导引线、可折叠文件夹与平滑滑行的钴蓝左侧选中高亮条。',
    summaryEn: 'Clean light-mode directory tree with hairline guides, elastic folder collapse, and a gliding sky-blue active file highlight bar.',
    tags: ['微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'indentPx', labelZh: '缩进间距', labelEn: 'Indent Size', type: 'range', defaultValue: 18, min: 12, max: 26, step: 2, unit: 'px' },
      { key: 'stiffness', labelZh: '滑行刚度', labelEn: 'Spring Stiffness', type: 'range', defaultValue: 280, min: 160, max: 440, step: 20 },
      { key: 'accent', labelZh: '选中蓝调', labelEn: 'Active Accent', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
      <div class="tr-card" id="trCard">
        <div class="tr-body" id="trBody">
          <div class="tr-active-bg" id="trActiveBg"></div>

          <button class="tr-row tr-folder" id="trRootBtn" type="button">
            <span class="tr-chev is-open" id="trRootChev">›</span>
            <svg class="tr-f-ico" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.4">
              <path d="M2 4.5a1 1 0 0 1 1-1h3.2l1.4 1.5H13a1 1 0 0 1 1 1v5.5a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V4.5Z" />
            </svg>
            <span class="tr-name">src</span>
          </button>

          <div class="tr-branch" id="trRootBranch">
            <button class="tr-row tr-folder" id="trCompBtn" type="button">
              <span class="tr-chev is-open" id="trCompChev">›</span>
              <svg class="tr-f-ico" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.4">
                <path d="M2 4.5a1 1 0 0 1 1-1h3.2l1.4 1.5H13a1 1 0 0 1 1 1v5.5a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V4.5Z" />
              </svg>
              <span class="tr-name">components</span>
            </button>

            <div class="tr-branch" id="trCompBranch">
              <button class="tr-row tr-file" data-f="0" type="button">
                <svg class="tr-doc-ico" viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 2.5h5.2L12 5.3V13.5H4V2.5Z" /><path d="M9 2.5v3h3" /></svg>
                <span class="tr-name">Dock.tsx</span>
                <span class="tr-ext mono">TSX</span>
              </button>
              <button class="tr-row tr-file" data-f="1" type="button">
                <svg class="tr-doc-ico" viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 2.5h5.2L12 5.3V13.5H4V2.5Z" /><path d="M9 2.5v3h3" /></svg>
                <span class="tr-name">Slider.tsx</span>
                <span class="tr-ext mono">TSX</span>
              </button>
              <button class="tr-row tr-file" data-f="2" type="button">
                <svg class="tr-doc-ico" viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 2.5h5.2L12 5.3V13.5H4V2.5Z" /><path d="M9 2.5v3h3" /></svg>
                <span class="tr-name">Lens.tsx</span>
                <span class="tr-ext mono">TSX</span>
              </button>
            </div>

            <button class="tr-row tr-file" data-f="3" type="button">
              <svg class="tr-doc-ico" viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 2.5h5.2L12 5.3V13.5H4V2.5Z" /><path d="M9 2.5v3h3" /></svg>
              <span class="tr-name">tokens.ts</span>
              <span class="tr-ext mono">TS</span>
            </button>
          </div>
        </div>
      </div>
    `,
    css: `
      .tr-card {
        width: min(292px, 90vw);
        padding: 14px 12px;
        border-radius: 18px;
        background: var(--card-bg);
        border: 1px solid rgba(148, 163, 184, 0.2);
        box-shadow: 0 14px 36px rgba(15, 23, 42, 0.06), 0 1px 3px rgba(15, 23, 42, 0.03);
      }
      .tr-body {
        position: relative;
      }
      .tr-active-bg {
        position: absolute;
        left: 2px;
        right: 2px;
        top: 0;
        height: 30px;
        border-radius: 9px;
        background: color-mix(in srgb, var(--accent) 9%, transparent);
        pointer-events: none;
        will-change: transform, opacity;
      }
      .tr-active-bg::before {
        content: '';
        position: absolute;
        left: 0;
        top: 6px;
        bottom: 6px;
        width: 2.5px;
        border-radius: 99px;
        background: var(--accent);
      }
      .tr-row {
        position: relative;
        z-index: 1;
        width: 100%;
        height: 30px;
        padding: 0 10px 0 8px;
        border: none;
        border-radius: 8px;
        background: transparent;
        color: #475569;
        font-size: 12px;
        font-weight: 520;
        display: flex;
        align-items: center;
        gap: 7px;
        cursor: pointer;
        text-align: left;
        outline: none;
        transition: color 180ms ease;
      }
      [data-theme="dark"] .tr-row { color: #cbd5e1; }
      .tr-row.is-selected {
        color: var(--ink);
        font-weight: 650;
      }
      .tr-chev {
        width: 10px;
        font-size: 12px;
        color: #94a3b8;
        display: inline-flex;
        justify-content: center;
        transform-origin: center;
        will-change: transform;
      }
      .tr-f-ico {
        color: #64748b;
        flex-shrink: 0;
      }
      .tr-doc-ico {
        color: #94a3b8;
        flex-shrink: 0;
      }
      .tr-row.is-selected .tr-doc-ico { color: var(--accent); }
      .tr-name { flex: 1; }
      .tr-ext {
        font-size: 8.5px;
        font-weight: 700;
        letter-spacing: 0.06em;
        color: #94a3b8;
        transition: color 180ms ease;
      }
      .tr-row.is-selected .tr-ext { color: var(--accent); }
      .tr-branch {
        overflow: hidden;
        border-left: 1px solid rgba(148, 163, 184, 0.24);
        margin-left: 12px;
        padding-left: 10px;
        will-change: height, opacity;
      }
    `,
    js: `
      const card = document.getElementById('trCard');
      const body = document.getElementById('trBody');
      const activeBg = document.getElementById('trActiveBg');
      const compBtn = document.getElementById('trCompBtn');
      const compChev = document.getElementById('trCompChev');
      const compBranch = document.getElementById('trCompBranch');
      const rootChev = document.getElementById('trRootChev');
      const files = Array.from(document.querySelectorAll('.tr-file'));

      rootChev.style.transform = 'rotate(90deg)';

      const idle = FORMA.createIdleController(card, 2600);
      const ySp = new FORMA.Spring(60, { stiffness: 280, damping: 24 });
      const compSp = new FORMA.Spring(1, { stiffness: 260, damping: 24 });

      let compOpen = true;
      let selIdx = 0;
      let timer = 0.0;

      function getRowY(el) {
        const br = body.getBoundingClientRect();
        const rr = el.getBoundingClientRect();
        return rr.top - br.top;
      }

      function selectFile(idx) {
        selIdx = ((idx % files.length) + files.length) % files.length;
        files.forEach((f, i) => f.classList.toggle('is-selected', i === selIdx));
        ySp.set(getRowY(files[selIdx]));
      }

      compBtn.addEventListener('click', () => {
        idle.markInput();
        compOpen = !compOpen;
        compSp.set(compOpen ? 1 : 0);
        if (!compOpen && selIdx < 3) selectFile(3);
      });

      files.forEach((f, i) => {
        f.addEventListener('click', () => {
          idle.markInput();
          timer = 0;
          selectFile(i);
        });
      });

      FORMA.onUpdate(({ params }) => {
        const st = Number(params.stiffness) || 280;
        const ind = Number(params.indentPx) || 18;
        ySp.stiffness = st;
        compSp.stiffness = st;
        compBranch.style.paddingLeft = Math.round(ind * 0.55) + 'px';
        document.getElementById('trRootBranch').style.paddingLeft = Math.round(ind * 0.55) + 'px';
      });

      selectFile(0);
      ySp.snap(getRowY(files[0]));

      FORMA.createLoop(({ dt }) => {
        if (idle.idle) {
          timer += dt;
          if (timer >= 0.85) {
            timer = 0;
            selectFile(selIdx + 1);
          }
        }

        const ct = FORMA.clamp(compSp.step(dt), 0, 1);
        compBranch.style.height = (ct * 90).toFixed(1) + 'px';
        compBranch.style.opacity = ct.toFixed(3);
        compChev.style.transform = 'rotate(' + (ct * 90).toFixed(1) + 'deg)';

        // Track target row smoothly even if folder collapses/expands
        const targetY = getRowY(files[selIdx]);
        ySp.set(targetY);
        const y = ySp.step(dt);
        activeBg.style.transform = 'translate3d(0,' + y.toFixed(1) + 'px,0)';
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
    summaryZh: '深空暗黑工作室双栏分屏视窗，中央发光蓝调触感手柄支持自由拖拽与中心磁吸，右侧弯曲图表与 Bento 卡片随宽度自适应流式重排。',
    summaryEn: 'Dark studio split-pane window with a glowing cyan tactile resizer pill, top-right ratio badge, and a responsive curve-chart bento pane.',
    tags: ['设计工具', '暗黑质感', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'snapStrength', labelZh: '中心磁吸', labelEn: 'Center Snap', type: 'range', defaultValue: 0.75, min: 0, max: 1.0, step: 0.05 },
      { key: 'handleGlow', labelZh: '手柄辉光', labelEn: 'Handle Glow', type: 'range', defaultValue: 0.95, min: 0.2, max: 1.4, step: 0.05 },
      { key: 'accent', labelZh: '分屏蓝调', labelEn: 'Divider Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="sp-shell" id="spShell">
        <div class="sp-topbar">
          <div class="sp-dots"><i></i><i></i><i></i></div>
          <div class="sp-ratio mono" id="spRatio">64% / 36%</div>
        </div>
        <div class="sp-body" id="spBody">
          <div class="sp-pane sp-left" id="spLeft">
            <div class="sp-list-row"><i></i><span class="sp-bar w60"></span></div>
            <div class="sp-list-row is-active"><i></i><span class="sp-bar w78"></span><span class="sp-chip"></span></div>
            <div class="sp-list-row"><i></i><span class="sp-bar w52"></span></div>
            <div class="sp-list-row"><i></i><span class="sp-bar w68"></span></div>
            <div class="sp-left-foot"><span class="sp-foot-bar"></span></div>
          </div>
          <div class="sp-divider" id="spDivider">
            <div class="sp-pill" id="spPill"></div>
          </div>
          <div class="sp-pane sp-right" id="spRight">
            <div class="sp-bento" id="spBento">
              <div class="sp-tile is-chart">
                <svg viewBox="0 0 110 44" preserveAspectRatio="none" width="100%" height="36">
                  <defs>
                    <linearGradient id="spCurveFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.28" />
                      <stop offset="100%" stop-color="var(--accent)" stop-opacity="0" />
                    </linearGradient>
                  </defs>
                  <path d="M4,30 C26,18 46,36 72,26 C88,20 96,14 104,12 L104,42 L4,42 Z" fill="url(#spCurveFill)" />
                  <path d="M4,30 C26,18 46,36 72,26 C88,20 96,14 104,12" fill="none" stroke="var(--accent)" stroke-width="1.8" stroke-linecap="round" />
                  <circle cx="104" cy="12" r="2.6" fill="#ffffff" />
                </svg>
              </div>
              <div class="sp-tile"><span class="sp-sq"></span><span class="sp-tbar w70"></span><span class="sp-tbar w45"></span></div>
              <div class="sp-tile"><span class="sp-sq"></span><span class="sp-tbar w62"></span><span class="sp-tbar w40"></span></div>
              <div class="sp-tile"><span class="sp-sq"></span><span class="sp-tbar w74"></span><span class="sp-tbar w50"></span></div>
            </div>
          </div>
        </div>
      </div>
    `,
    css: `
      .sp-shell {
        width: min(416px, 94vw);
        height: 238px;
        border-radius: 16px;
        background: linear-gradient(180deg, #0f1624 0%, #090d16 100%);
        border: 1px solid rgba(148, 163, 184, 0.2);
        box-shadow: 0 24px 54px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.08);
        display: flex;
        flex-direction: column;
        overflow: hidden;
        touch-action: none;
      }
      .sp-topbar {
        height: 28px;
        padding: 0 12px;
        border-bottom: 1px solid rgba(148, 163, 184, 0.12);
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex: 0 0 28px;
      }
      .sp-dots { display: flex; gap: 5px; }
      .sp-dots i { width: 5px; height: 5px; border-radius: 50%; background: rgba(148,163,184,0.34); display: block; }
      .sp-ratio {
        font-size: 8.5px;
        font-weight: 600;
        letter-spacing: 0.06em;
        padding: 2px 8px;
        border-radius: 999px;
        background: rgba(56, 189, 248, 0.12);
        border: 1px solid rgba(56, 189, 248, 0.28);
        color: #7dd3fc;
      }
      .sp-body {
        position: relative;
        flex: 1;
        display: flex;
        overflow: hidden;
      }
      .sp-pane {
        height: 100%;
        padding: 10px;
        overflow: hidden;
        display: flex;
        flex-direction: column;
        gap: 7px;
      }
      .sp-left {
        background: rgba(10, 15, 24, 0.8);
      }
      .sp-right {
        flex: 1;
        background: rgba(13, 19, 31, 0.6);
      }
      .sp-list-row {
        height: 28px;
        padding: 0 9px;
        border-radius: 8px;
        background: rgba(255, 255, 255, 0.025);
        border: 1px solid rgba(148, 163, 184, 0.08);
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .sp-list-row i {
        width: 5px;
        height: 5px;
        border-radius: 50%;
        background: rgba(148, 163, 184, 0.35);
        flex-shrink: 0;
      }
      .sp-list-row.is-active {
        background: rgba(56, 189, 248, 0.1);
        border-color: rgba(56, 189, 248, 0.28);
      }
      .sp-list-row.is-active i { background: var(--accent); box-shadow: 0 0 6px var(--accent); }
      .sp-bar {
        height: 4px;
        border-radius: 99px;
        background: rgba(148, 163, 184, 0.28);
      }
      .sp-list-row.is-active .sp-bar { background: #e2e8f0; }
      .sp-chip {
        margin-left: auto;
        width: 16px;
        height: 8px;
        border-radius: 99px;
        background: rgba(56, 189, 248, 0.22);
      }
      .w78 { width: 70%; } .w74 { width: 74%; } .w70 { width: 70%; } .w68 { width: 64%; } .w62 { width: 62%; } .w60 { width: 56%; } .w52 { width: 48%; } .w50 { width: 50%; } .w45 { width: 45%; } .w40 { width: 40%; }
      .sp-left-foot {
        margin-top: auto;
        height: 3px;
        border-radius: 99px;
        background: rgba(148, 163, 184, 0.12);
        overflow: hidden;
      }
      .sp-foot-bar {
        display: block;
        height: 100%;
        width: 58%;
        background: linear-gradient(90deg, #2563eb, var(--accent));
      }
      .sp-divider {
        position: relative;
        width: 14px;
        margin: 0 -7px;
        z-index: 5;
        cursor: col-resize;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .sp-divider::before {
        content: '';
        position: absolute;
        top: 0;
        bottom: 0;
        width: 1px;
        background: rgba(56, 189, 248, 0.35);
      }
      .sp-pill {
        position: relative;
        width: 4.5px;
        height: 34px;
        border-radius: 99px;
        background: linear-gradient(180deg, #e0f2fe 0%, var(--accent) 50%, #2563eb 100%);
        box-shadow: 0 0 14px var(--accent), 0 0 28px rgba(56, 189, 248, 0.45);
      }
      .sp-bento {
        flex: 1;
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 8px;
      }
      .sp-bento.is-narrow {
        grid-template-columns: 1fr;
      }
      .sp-tile {
        border-radius: 10px;
        background: rgba(255, 255, 255, 0.03);
        border: 1px solid rgba(148, 163, 184, 0.12);
        padding: 8px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        overflow: hidden;
      }
      .sp-tile.is-chart {
        border-color: rgba(56, 189, 248, 0.22);
        background: rgba(56, 189, 248, 0.05);
        justify-content: center;
      }
      .sp-sq {
        width: 12px;
        height: 12px;
        border-radius: 4px;
        background: rgba(148, 163, 184, 0.14);
      }
      .sp-tbar {
        display: block;
        height: 3.5px;
        border-radius: 99px;
        background: rgba(148, 163, 184, 0.24);
      }
    `,
    js: `
      const shell = document.getElementById('spShell');
      const bodyEl = document.getElementById('spBody');
      const leftPane = document.getElementById('spLeft');
      const divider = document.getElementById('spDivider');
      const pill = document.getElementById('spPill');
      const bento = document.getElementById('spBento');
      const ratioEl = document.getElementById('spRatio');

      const idle = FORMA.createIdleController(shell, 2400);
      const splitSp = new FORMA.Spring(0.65, { stiffness: 210, damping: 24 });
      let dragging = false;

      function updateFromPointer(clientX) {
        const r = bodyEl.getBoundingClientRect();
        let raw = FORMA.clamp((clientX - r.left) / r.width, 0.28, 0.72);
        const snap = Number(FORMA.params.snapStrength) || 0.75;
        raw = FORMA.magneticSnap(raw, [0.5], 0.045, snap);
        splitSp.set(raw);
      }

      divider.addEventListener('pointerdown', (e) => {
        dragging = true;
        idle.markInput();
        divider.setPointerCapture(e.pointerId);
        updateFromPointer(e.clientX);
      });
      bodyEl.addEventListener('pointerdown', (e) => {
        dragging = true;
        idle.markInput();
        updateFromPointer(e.clientX);
      });
      window.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        updateFromPointer(e.clientX);
      });
      window.addEventListener('pointerup', () => { dragging = false; });

      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt, elapsed }) => {
        const glow = Number(FORMA.params.handleGlow) || 0.95;
        pill.style.boxShadow = '0 0 ' + (14 * glow).toFixed(1) + 'px var(--accent), 0 0 ' + (28 * glow).toFixed(1) + 'px rgba(56,189,248,' + (0.45 * glow).toFixed(2) + ')';

        if (idle.idle && !dragging) {
          // Smooth sweep matching REF: starts ~67% -> sweeps left to ~32% -> glides back to ~50%
          const target = 0.5 + Math.cos(elapsed * 1.45) * 0.18;
          splitSp.set(target);
        }
        const v = FORMA.clamp(splitSp.step(dt), 0.28, 0.72);
        leftPane.style.width = (v * 100).toFixed(2) + '%';
        bento.classList.toggle('is-narrow', v > 0.54);
        const lPct = Math.round(v * 100);
        ratioEl.textContent = lPct + '% / ' + (100 - lPct) + '%';
      });
    `,
  },
];
