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
      [data-theme="light"] body { background: #ffffff; }
      .inf-wrap {
        position: relative;
        width: min(460px, 94vw);
        height: min(260px, 84vh);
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
      const W = 460, H = 260;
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
          y: H / 2 + oy + (a * s * c * 1.24) / denom
        };
      }

      wrap.addEventListener('pointermove', (e) => {
        const r = wrap.getBoundingClientRect();
        tiltX.set(((e.clientX - r.left) / r.width - 0.5) * 20);
        tiltY.set(((e.clientY - r.top) / r.height - 0.5) * 14);
      });
      wrap.addEventListener('pointerleave', () => {
        tiltX.set(0);
        tiltY.set(0);
      });
      wrap.addEventListener('click', () => {
        dir *= -1;
        burst.impulse(12);
        phase += Math.PI * 0.42;
      });

      FORMA.onUpdate(() => {});

      function drawComet(headPhase, trailN, scaleA, ox, oy, r, g, b, isDark) {
        for (let i = trailN; i >= 1; i -= 2) {
          const u = 1 - i / trailN;
          const t0 = headPhase - dir * (i * 0.026);
          const t1 = headPhase - dir * (Math.max(0, i - 2) * 0.026);
          const p0 = lemniscate(t0, scaleA, ox, oy);
          const p1 = lemniscate(t1, scaleA, ox, oy);
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.strokeStyle = 'rgba(' + r + ',' + g + ',' + b + ',' + (Math.pow(u, 1.7) * (isDark ? 0.34 : 0.22)).toFixed(3) + ')';
          ctx.lineWidth = 7 + Math.pow(u, 1.2) * 9.5;
          ctx.lineCap = 'round';
          ctx.stroke();
        }

        for (let i = trailN; i >= 1; i--) {
          const u = 1 - i / trailN;
          const t0 = headPhase - dir * (i * 0.026);
          const t1 = headPhase - dir * ((i - 1) * 0.026);
          const p0 = lemniscate(t0, scaleA, ox, oy);
          const p1 = lemniscate(t1, scaleA, ox, oy);
          const rr = Math.round(r * (0.38 + 0.62 * u));
          const gg = Math.round(g * (0.56 + 0.44 * u));
          const bb = Math.min(255, Math.round(b * 1.08));
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.strokeStyle = 'rgba(' + rr + ',' + gg + ',' + bb + ',' + (Math.pow(u, 1.38) * 0.98).toFixed(3) + ')';
          ctx.lineWidth = 1.8 + Math.pow(u, 1.22) * 5.2;
          ctx.lineCap = 'round';
          ctx.stroke();
        }

        const head = lemniscate(headPhase, scaleA, ox, oy);
        const halo = ctx.createRadialGradient(head.x, head.y, 1, head.x, head.y, 22);
        halo.addColorStop(0, 'rgba(' + r + ',' + g + ',' + b + ',' + (isDark ? '0.72' : '0.48') + ')');
        halo.addColorStop(0.45, 'rgba(' + r + ',' + g + ',' + b + ',0.16)');
        halo.addColorStop(1, 'rgba(' + r + ',' + g + ',' + b + ',0)');
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(head.x, head.y, 22, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.arc(head.x, head.y, 5.2, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.fill();
        ctx.lineWidth = 2.6;
        ctx.strokeStyle = 'rgb(' + Math.max(0, r - 20) + ',' + Math.max(0, g - 32) + ',' + Math.min(255, b + 14) + ')';
        ctx.stroke();
      }

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          tiltX.set(Math.sin(elapsed * 0.72) * 3.2);
          tiltY.set(Math.cos(elapsed * 0.88) * 2.2);
        }
        const ox = tiltX.step(dt) * 0.35;
        const oy = tiltY.step(dt) * 0.35;
        const bPulse = burst.step(dt);

        const spd = Number(FORMA.params.orbitSpeed) || 1.0;
        const trailN = Math.round(Number(FORMA.params.trailLen) || 48);
        const [r, g, b] = hexToRgb(String(FORMA.params.accent || '#0ea5e9'));
        const isDark = FORMA.theme === 'dark';

        phase += dt * spd * 1.58 * dir;
        ctx.clearRect(0, 0, W, H);
        const scaleA = 160 + bPulse * 1.8;

        ctx.save();
        ctx.beginPath();
        for (let i = 0; i <= 180; i++) {
          const t = (i / 180) * Math.PI * 2;
          const p = lemniscate(t, scaleA, ox, oy);
          if (i === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.closePath();

        ctx.shadowColor = isDark ? 'rgba(0,0,0,0.65)' : 'rgba(148,163,184,0.36)';
        ctx.shadowBlur = 22;
        ctx.shadowOffsetY = 7;
        ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.10)' : 'rgba(216,225,238,0.84)';
        ctx.lineWidth = 20;
        ctx.lineJoin = 'round';
        ctx.stroke();
        ctx.restore();

        ctx.save();
        ctx.beginPath();
        for (let i = 0; i <= 180; i++) {
          const t = (i / 180) * Math.PI * 2;
          const p = lemniscate(t, scaleA, ox, oy - 0.6);
          if (i === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.closePath();
        ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(241,245,251,0.94)';
        ctx.lineWidth = 15;
        ctx.stroke();

        ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.98)';
        ctx.lineWidth = 9;
        ctx.stroke();
        ctx.restore();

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
      { key: 'arcSpan', labelZh: '拖尾弧长', labelEn: 'Tail Span', type: 'range', defaultValue: 0.82, min: 0.3, max: 1.2, step: 0.05 },
      { key: 'accent', labelZh: '核心光色', labelEn: 'Core Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="q-stage" id="qStage">
        <canvas id="qCanvas"></canvas>
      </div>
    `,
    css: `
      [data-theme="dark"] body { background: #050608; }
      .q-stage {
        width: min(380px, 92vw);
        height: min(340px, 90vh);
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
      const W = 380, H = 340;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.scale(dpr, dpr);

      const idle = FORMA.createIdleController(qStage, 2200);
      const oxSp = new FORMA.Spring(0, { stiffness: 160, damping: 20 });
      const oySp = new FORMA.Spring(0, { stiffness: 160, damping: 20 });
      const pulse = new FORMA.Spring(0, { stiffness: 240, damping: 16 });

      const orbits = [
        { r: 122, angle: -2.1, speed: 1.32, dir: 1, tail: 2.35, width: 2.35, headR: 3.1 },
        { r: 84, angle: 2.2, speed: 1.85, dir: -1, tail: 2.45, width: 2.1, headR: 2.85 },
        { r: 48, angle: 0.9, speed: 2.52, dir: 1, tail: 2.05, width: 1.9, headR: 2.55 },
      ];

      function hexToRgb(hex) {
        const clean = (hex || '#38bdf8').replace('#', '');
        const n = parseInt(clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean, 16);
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      qStage.addEventListener('pointermove', (e) => {
        const r = qStage.getBoundingClientRect();
        oxSp.set(((e.clientX - r.left) / r.width - 0.5) * 18);
        oySp.set(((e.clientY - r.top) / r.height - 0.5) * 18);
      });
      qStage.addEventListener('pointerleave', () => { oxSp.set(0); oySp.set(0); });
      qStage.addEventListener('click', () => {
        pulse.impulse(14);
        orbits.forEach((o, i) => { o.angle += (i % 2 === 0 ? 1.15 : -1.15); });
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
        const span = Number(FORMA.params.arcSpan) || 0.82;
        const [r, g, b] = hexToRgb(String(FORMA.params.accent || '#38bdf8'));
        const isDark = FORMA.theme === 'dark';

        ctx.clearRect(0, 0, W, H);

        // Deep-space radial atmospheric bloom around the orbital core
        const amb = ctx.createRadialGradient(cx, cy, 4, cx, cy, 146 + p);
        amb.addColorStop(0, 'rgba(' + r + ',' + g + ',' + b + ',' + (isDark ? '0.26' : '0.16') + ')');
        amb.addColorStop(0.32, 'rgba(' + Math.max(0, r - 20) + ',' + Math.max(0, g - 35) + ',' + b + ',' + (isDark ? '0.11' : '0.06') + ')');
        amb.addColorStop(0.68, 'rgba(30,90,210,' + (isDark ? '0.04' : '0.02') + ')');
        amb.addColorStop(1, 'rgba(' + r + ',' + g + ',' + b + ',0)');
        ctx.fillStyle = amb;
        ctx.beginPath();
        ctx.arc(cx, cy, 146 + p, 0, Math.PI * 2);
        ctx.fill();

        for (let k = 0; k < orbits.length; k++) {
          const o = orbits[k];
          o.angle += dt * o.speed * spd * o.dir;
          const rad = o.r + p * (0.3 + k * 0.1);

          // Crisp concentric hairline orbital ring
          ctx.beginPath();
          ctx.arc(cx, cy, rad, 0, Math.PI * 2);
          ctx.strokeStyle = isDark ? 'rgba(130,192,255,0.20)' : 'rgba(15,23,42,0.12)';
          ctx.lineWidth = 1.05;
          ctx.stroke();

          // Soft outer bloom along comet arc
          const segs = 48;
          const totalArc = o.tail * span;
          for (let i = segs; i >= 1; i -= 2) {
            const u = 1 - i / segs;
            const a0 = o.angle - o.dir * (i / segs) * totalArc;
            const a1 = o.angle - o.dir * (Math.max(0, i - 2) / segs) * totalArc;
            ctx.beginPath();
            ctx.arc(cx, cy, rad, a0, a1, o.dir < 0);
            ctx.strokeStyle = 'rgba(' + r + ',' + g + ',' + b + ',' + (Math.pow(u, 2.0) * 0.34).toFixed(3) + ')';
            ctx.lineWidth = 4.5 + Math.pow(u, 1.4) * 5.2;
            ctx.lineCap = 'round';
            ctx.stroke();
          }

          // Sharp luminous starlight tail
          for (let i = segs; i >= 1; i--) {
            const u = 1 - i / segs;
            const a0 = o.angle - o.dir * (i / segs) * totalArc;
            const a1 = o.angle - o.dir * ((i - 1) / segs) * totalArc;
            const cr = Math.round(r + (255 - r) * (0.42 + 0.58 * u));
            const cg = Math.round(g + (255 - g) * (0.38 + 0.62 * u));
            const cb = Math.round(b + (255 - b) * (0.2 + 0.8 * u));
            ctx.beginPath();
            ctx.arc(cx, cy, rad, a0, a1, o.dir < 0);
            ctx.strokeStyle = 'rgba(' + cr + ',' + cg + ',' + cb + ',' + (Math.pow(u, 1.65) * 0.98).toFixed(3) + ')';
            ctx.lineWidth = 0.75 + Math.pow(u, 1.45) * o.width;
            ctx.lineCap = 'round';
            ctx.stroke();
          }

          // Radiant starlight comet head
          const hx = cx + Math.cos(o.angle) * rad;
          const hy = cy + Math.sin(o.angle) * rad;
          const hg = ctx.createRadialGradient(hx, hy, 0.4, hx, hy, 13.5);
          hg.addColorStop(0, 'rgba(255,255,255,1)');
          hg.addColorStop(0.28, 'rgba(191,232,255,0.92)');
          hg.addColorStop(0.55, 'rgba(' + r + ',' + g + ',' + b + ',0.45)');
          hg.addColorStop(1, 'rgba(' + r + ',' + g + ',' + b + ',0)');
          ctx.fillStyle = hg;
          ctx.beginPath();
          ctx.arc(hx, hy, 13.5, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(hx, hy, o.headR, 0, Math.PI * 2);
          ctx.fill();
        }

        // Radiant electric-blue central nucleus orb
        const coreR = 16.5 + Math.sin(elapsed * 3.1) * 1.4 + p * 0.4;
        const cg = ctx.createRadialGradient(cx, cy, 0.8, cx, cy, coreR * 2.25);
        cg.addColorStop(0, '#ffffff');
        cg.addColorStop(0.18, 'rgba(219,242,255,0.96)');
        cg.addColorStop(0.42, 'rgba(' + r + ',' + g + ',' + b + ',0.56)');
        cg.addColorStop(0.72, 'rgba(37,99,235,0.16)');
        cg.addColorStop(1, 'rgba(' + r + ',' + g + ',' + b + ',0)');
        ctx.fillStyle = cg;
        ctx.beginPath();
        ctx.arc(cx, cy, coreR * 2.25, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(cx, cy, 4.4, 0, Math.PI * 2);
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
    summaryZh: '黑曜石交互胶囊在待机滑条箭头、圆形旋转加载环与深海蓝发光对勾徽标三态之间流畅弹簧变形。',
    summaryEn: 'Obsidian action capsule spring-morphing smoothly across idle arrow pill, circular cyan spinner, and luminous cobalt verified checkmark.',
    tags: ['加载状态', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'cycleSec', labelZh: '切换周期', labelEn: 'Cycle Duration', type: 'range', defaultValue: 5.4, min: 3.0, max: 8.0, step: 0.2, unit: 's' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Spring Stiffness', type: 'range', defaultValue: 260, min: 140, max: 460, step: 20 },
      { key: 'accent', labelZh: '确认蓝调', labelEn: 'Verified Color', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
      <div class="cap-wrap" id="capWrap">
        <canvas id="capCanvas"></canvas>
      </div>
    `,
    css: `
      [data-theme="light"] body { background: #f8f9fb; }
      .cap-wrap {
        position: relative;
        width: min(360px, 92vw);
        height: min(220px, 80vh);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        user-select: none;
      }
      #capCanvas {
        width: 100%;
        height: 100%;
        display: block;
      }
    `,
    js: `
      const wrap = document.getElementById('capWrap');
      const canvas = document.getElementById('capCanvas');
      const ctx = canvas.getContext('2d');
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = 360, H = 220;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.scale(dpr, dpr);

      const idle = FORMA.createIdleController(wrap, 2800);
      const widthSp = new FORMA.Spring(226, { stiffness: 260, damping: 24 });
      const blueSp = new FORMA.Spring(0, { stiffness: 220, damping: 24 });
      const scaleSp = new FORMA.Spring(1, { stiffness: 360, damping: 20 });
      const hoverSp = new FORMA.Spring(0, { stiffness: 220, damping: 22 });
      const arrowSp = new FORMA.Spring(0, { stiffness: 260, damping: 22 });

      // States: 0 = idle obsidian pill (bar + arrow), 1 = circular cyan spinner, 2 = glowing cobalt check capsule
      let state = 0;
      let stateClock = 0.55;
      let spinAngle = -0.8;
      let checkProg = 0;
      let haloProg = 1;
      let hovered = false;

      function hexToRgb(hex) {
        const clean = (hex || '#2563eb').replace('#', '');
        const n = parseInt(clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean, 16);
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      function mix(a, b, t) { return a + (b - a) * t; }

      function setState(next) {
        state = next;
        stateClock = 0;
        if (state === 0) {
          widthSp.set(226);
          blueSp.set(0);
          checkProg = 0;
          scaleSp.impulse(0.45);
        } else if (state === 1) {
          widthSp.set(74);
          blueSp.set(0);
          checkProg = 0;
          scaleSp.impulse(-0.55);
        } else {
          widthSp.set(118);
          blueSp.set(1);
          checkProg = 0;
          haloProg = 0;
          scaleSp.impulse(0.95);
        }
      }

      function roundRectPath(x, y, w, h, r) {
        const rr = Math.min(r, w / 2, h / 2);
        ctx.beginPath();
        ctx.moveTo(x + rr, y);
        ctx.arcTo(x + w, y, x + w, y + h, rr);
        ctx.arcTo(x + w, y + h, x, y + h, rr);
        ctx.arcTo(x, y + h, x, y, rr);
        ctx.arcTo(x, y, x + w, y, rr);
        ctx.closePath();
      }

      FORMA.onUpdate(({ params }) => {
        const st = Number(params.stiffness) || 260;
        widthSp.stiffness = st;
      });

      wrap.addEventListener('pointerenter', () => {
        hovered = true;
        hoverSp.set(1);
        arrowSp.set(5);
      });
      wrap.addEventListener('pointerleave', () => {
        hovered = false;
        hoverSp.set(0);
        arrowSp.set(0);
      });
      wrap.addEventListener('pointerdown', () => scaleSp.set(0.94));
      window.addEventListener('pointerup', () => scaleSp.set(1));
      wrap.addEventListener('click', () => {
        idle.markInput();
        setState((state + 1) % 3);
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const cycle = Number(FORMA.params.cycleSec) || 5.4;
        const d0 = cycle * 0.30;
        const d1 = cycle * 0.34;
        const d2 = cycle * 0.36;

        stateClock += dt;
        if (idle.idle || hovered) {
          const limit = state === 0 ? d0 : state === 1 ? d1 : d2;
          if (stateClock >= limit) {
            setState((state + 1) % 3);
          }
        }

        spinAngle += dt * 5.2;
        if (state === 2) checkProg = Math.min(1, checkProg + dt * 2.8);
        else checkProg = Math.max(0, checkProg - dt * 5.0);

        const w = widthSp.step(dt);
        const h = 74;
        const bm = FORMA.clamp(blueSp.step(dt), 0, 1);
        const sc = scaleSp.step(dt) + hoverSp.step(dt) * 0.03;
        const arrOff = arrowSp.step(dt);

        const [ar, ag, ab] = hexToRgb(String(FORMA.params.accent || '#2563eb'));
        const cx = W / 2;
        const cy = H / 2;

        ctx.clearRect(0, 0, W, H);
        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(sc, sc);

        // Expanding verification ring halo
        if (haloProg < 1) {
          haloProg = Math.min(1, haloProg + dt * 1.25);
          const hp = haloProg;
          const hw = w + hp * 40;
          const hh = h + hp * 32;
          roundRectPath(-hw / 2, -hh / 2, hw, hh, hh / 2);
          ctx.strokeStyle = 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (Math.pow(1 - hp, 1.5) * 0.42).toFixed(3) + ')';
          ctx.lineWidth = 1.6;
          ctx.stroke();
        }

        // Luminous blue ambient glow under verified state
        if (bm > 0.02) {
          const glow = ctx.createRadialGradient(0, 4, 8, 0, 4, Math.max(w * 0.85, 76));
          glow.addColorStop(0, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (bm * 0.44).toFixed(3) + ')');
          glow.addColorStop(0.55, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (bm * 0.14).toFixed(3) + ')');
          glow.addColorStop(1, 'rgba(' + ar + ',' + ag + ',' + ab + ',0)');
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(0, 4, Math.max(w * 0.85, 76), 0, Math.PI * 2);
          ctx.fill();
        }

        // Pill body with sculpted obsidian-to-cobalt gradient & elevation shadow
        ctx.save();
        ctx.shadowColor = bm > 0.35
          ? 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.32 + bm * 0.22).toFixed(3) + ')'
          : 'rgba(15,23,42,0.28)';
        ctx.shadowBlur = mix(24, 34, bm);
        ctx.shadowOffsetY = mix(10, 12, bm);

        const bodyGrad = ctx.createLinearGradient(0, -h / 2, 0, h / 2);
        const tR = Math.round(mix(28, Math.max(18, ar * 0.42), bm));
        const tG = Math.round(mix(32, Math.max(46, ag * 0.72), bm));
        const tB = Math.round(mix(40, Math.min(255, ab * 0.82), bm));
        const bR = Math.round(mix(12, Math.max(8, ar * 0.22), bm));
        const bG = Math.round(mix(15, Math.max(24, ag * 0.42), bm));
        const bB = Math.round(mix(21, Math.min(220, ab * 0.56), bm));
        bodyGrad.addColorStop(0, 'rgb(' + tR + ',' + tG + ',' + tB + ')');
        bodyGrad.addColorStop(1, 'rgb(' + bR + ',' + bG + ',' + bB + ')');

        roundRectPath(-w / 2, -h / 2, w, h, h / 2);
        ctx.fillStyle = bodyGrad;
        ctx.fill();
        ctx.restore();

        // Top glass specular bevel rim
        ctx.save();
        roundRectPath(-w / 2 + 0.75, -h / 2 + 0.75, w - 1.5, h - 1.5, (h - 1.5) / 2);
        const rimGrad = ctx.createLinearGradient(0, -h / 2, 0, h / 2);
        rimGrad.addColorStop(0, 'rgba(255,255,255,' + mix(0.24, 0.42, bm).toFixed(3) + ')');
        rimGrad.addColorStop(0.45, 'rgba(255,255,255,0.04)');
        rimGrad.addColorStop(1, 'rgba(56,189,248,' + (bm * 0.35).toFixed(3) + ')');
        ctx.strokeStyle = rimGrad;
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.restore();

        // State 0 glyph: white pill dash + cyan right arrow
        const idleAlpha = FORMA.clamp((w - 134) / 72, 0, 1);
        if (idleAlpha > 0.01) {
          ctx.save();
          ctx.globalAlpha = idleAlpha;
          const pulseX = Math.sin(elapsed * 2.8) * 2.0 + arrOff;
          // White horizontal bar
          ctx.strokeStyle = 'rgba(255,255,255,0.92)';
          ctx.lineWidth = 3.6;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(-38, 0);
          ctx.lineTo(6, 0);
          ctx.stroke();

          // Cyan arrow ->
          ctx.strokeStyle = '#38bdf8';
          ctx.lineWidth = 2.6;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          const ax = 18 + pulseX;
          ctx.beginPath();
          ctx.moveTo(ax, 0);
          ctx.lineTo(ax + 15, 0);
          ctx.moveTo(ax + 10, -5.5);
          ctx.lineTo(ax + 15, 0);
          ctx.lineTo(ax + 10, 5.5);
          ctx.stroke();
          ctx.restore();
        }

        // State 1 glyph: circular cyan orbital spinner
        const spinAlpha = FORMA.clamp(1 - Math.abs(w - 74) / 40, 0, 1) * (1 - bm);
        if (spinAlpha > 0.01) {
          ctx.save();
          ctx.globalAlpha = spinAlpha;
          ctx.beginPath();
          ctx.arc(0, 0, 16.5, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(148,163,184,0.22)';
          ctx.lineWidth = 2.6;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(0, 0, 16.5, spinAngle, spinAngle + Math.PI * 1.28);
          ctx.strokeStyle = '#38bdf8';
          ctx.lineWidth = 2.8;
          ctx.lineCap = 'round';
          ctx.stroke();
          ctx.restore();
        }

        // State 2 glyph: crisp animated white checkmark
        if (bm > 0.15 && checkProg > 0.01) {
          ctx.save();
          ctx.globalAlpha = FORMA.clamp(bm * 1.15, 0, 1);
          const p0 = { x: -12, y: 1 };
          const p1 = { x: -3.5, y: 9.5 };
          const p2 = { x: 13.5, y: -8.5 };
          const dA = Math.hypot(p1.x - p0.x, p1.y - p0.y);
          const dB = Math.hypot(p2.x - p1.x, p2.y - p1.y);
          const drawn = (dA + dB) * checkProg;

          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 3.2;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          if (drawn <= dA) {
            const u = drawn / dA;
            ctx.lineTo(mix(p0.x, p1.x, u), mix(p0.y, p1.y, u));
          } else {
            const u = (drawn - dA) / dB;
            ctx.lineTo(p1.x, p1.y);
            ctx.lineTo(mix(p1.x, p2.x, u), mix(p1.y, p2.y, u));
          }
          ctx.stroke();
          ctx.restore();
        }

        ctx.restore();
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
      { key: 'pulseRate', labelZh: '脉冲频率', labelEn: 'Pulse Rate', type: 'range', defaultValue: 0.9, min: 0.4, max: 2.0, step: 0.05, unit: 'Hz' },
      { key: 'accent', labelZh: '信标光色', labelEn: 'Beacon Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="bcn-wrap" id="bcnWrap">
        <canvas id="bcnCanvas"></canvas>
      </div>
    `,
    css: `
      [data-theme="dark"] body { background: #040507; }
      .bcn-wrap {
        position: relative;
        width: min(390px, 94vw);
        height: min(350px, 92vh);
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
      const W = 390, H = 350;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.scale(dpr, dpr);

      const idle = FORMA.createIdleController(wrap, 2400);
      const ox = new FORMA.Spring(0, { stiffness: 160, damping: 20 });
      const oy = new FORMA.Spring(0, { stiffness: 160, damping: 20 });
      const manualWaves = [];
      let clock = 0.14;

      function hexToRgb(hex) {
        const clean = (hex || '#38bdf8').replace('#', '');
        const n = parseInt(clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean, 16);
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      wrap.addEventListener('pointermove', (e) => {
        const r = wrap.getBoundingClientRect();
        ox.set(((e.clientX - r.left) / r.width - 0.5) * 20);
        oy.set(((e.clientY - r.top) / r.height - 0.5) * 20);
      });
      wrap.addEventListener('pointerleave', () => { ox.set(0); oy.set(0); });
      wrap.addEventListener('click', () => {
        manualWaves.push({ p: 0 });
        manualWaves.push({ p: -0.07 });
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
        const rate = Number(FORMA.params.pulseRate) || 0.9;
        const [r, g, b] = hexToRgb(String(FORMA.params.accent || '#38bdf8'));

        clock += dt * rate * 0.46;
        ctx.clearRect(0, 0, W, H);

        // Luminous deep-blue ambient radar field
        const amb = ctx.createRadialGradient(cx, cy, 4, cx, cy, 164);
        amb.addColorStop(0, 'rgba(' + r + ',' + g + ',' + b + ',0.30)');
        amb.addColorStop(0.32, 'rgba(37,118,235,0.14)');
        amb.addColorStop(0.68, 'rgba(24,68,160,0.05)');
        amb.addColorStop(1, 'rgba(' + r + ',' + g + ',' + b + ',0)');
        ctx.fillStyle = amb;
        ctx.beginPath();
        ctx.arc(cx, cy, 164, 0, Math.PI * 2);
        ctx.fill();

        // Concentric expanding optical sonar rings with atmospheric band fill
        for (let i = 0; i < count; i++) {
          const p = (clock + i / count) % 1;
          const rad = 20 + p * 144;
          const fade = Math.pow(1 - p, 1.05) * Math.min(1, p * 6.5);

          const bandGrad = ctx.createRadialGradient(cx, cy, Math.max(4, rad - 22), cx, cy, rad);
          bandGrad.addColorStop(0, 'rgba(' + r + ',' + g + ',' + b + ',0)');
          bandGrad.addColorStop(1, 'rgba(' + r + ',' + g + ',' + b + ',' + (fade * 0.16).toFixed(3) + ')');
          ctx.fillStyle = bandGrad;
          ctx.beginPath();
          ctx.arc(cx, cy, rad, 0, Math.PI * 2);
          ctx.fill();

          ctx.beginPath();
          ctx.arc(cx, cy, rad, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(' + Math.min(255, r + 95) + ',' + Math.min(255, g + 42) + ',255,' + (fade * 0.88).toFixed(3) + ')';
          ctx.lineWidth = 1.65 - p * 0.45;
          ctx.stroke();
        }

        // Click-triggered double sonar ping ripples
        for (let i = manualWaves.length - 1; i >= 0; i--) {
          manualWaves[i].p += dt * 0.92;
          const p = manualWaves[i].p;
          if (p < 0) continue;
          if (p >= 1) { manualWaves.splice(i, 1); continue; }
          const rad = 20 + p * 150;
          const fade = Math.pow(1 - p, 1.15);
          ctx.beginPath();
          ctx.arc(cx, cy, rad, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(219,242,255,' + (fade * 0.88).toFixed(3) + ')';
          ctx.lineWidth = 1.9 - p * 0.8;
          ctx.stroke();
        }

        // Inner anchor beacon ring
        ctx.beginPath();
        ctx.arc(cx, cy, 18.5 + Math.sin(elapsed * 3.4) * 1.1, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(186,230,253,0.42)';
        ctx.lineWidth = 1.1;
        ctx.stroke();

        // Radiant pinpoint white core with intense electric-blue bloom
        const coreR = 11.5 + Math.sin(elapsed * 3.6) * 1.0;
        const cg = ctx.createRadialGradient(cx, cy, 0.6, cx, cy, coreR * 3.1);
        cg.addColorStop(0, '#ffffff');
        cg.addColorStop(0.20, 'rgba(224,242,254,0.96)');
        cg.addColorStop(0.45, 'rgba(' + r + ',' + g + ',' + b + ',0.66)');
        cg.addColorStop(0.75, 'rgba(37,99,235,0.18)');
        cg.addColorStop(1, 'rgba(' + r + ',' + g + ',' + b + ',0)');
        ctx.fillStyle = cg;
        ctx.beginPath();
        ctx.arc(cx, cy, coreR * 3.1, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(cx, cy, 4.8, 0, Math.PI * 2);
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
      [data-theme="light"] body { background: #ffffff; }
      .pb-stage {
        width: min(460px, 96vw);
        height: min(300px, 90vh);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: grab;
        user-select: none;
        touch-action: none;
      }
      .pb-stage:active { cursor: grabbing; }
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
      const W = 460, H = 300;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.scale(dpr, dpr);

      const N = 5;
      const R = 21.5;
      const L = 176;
      const topY = 24;
      const groundY = topY + L + R + 28;
      const spacing = R * 2 + 1.2;
      const startX = W / 2 - ((N - 1) * spacing) / 2;

      let phase = 0.65;
      let boost = 0;
      let dragging = false;
      let dragNorm = 0;
      let impactPulse = 0;
      let lastSign = 1;

      function hexToRgb(hex) {
        const clean = (hex || '#0ea5e9').replace('#', '');
        const n = parseInt(clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean, 16);
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      stageEl.addEventListener('pointerdown', (e) => {
        dragging = true;
        const r = stageEl.getBoundingClientRect();
        dragNorm = FORMA.clamp(((e.clientX - r.left) / r.width - 0.5) * 2.2, -1.1, 1.1);
      });
      stageEl.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const r = stageEl.getBoundingClientRect();
        dragNorm = FORMA.clamp(((e.clientX - r.left) / r.width - 0.5) * 2.2, -1.1, 1.1);
      });
      window.addEventListener('pointerup', () => {
        if (!dragging) return;
        dragging = false;
        phase = dragNorm < 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        boost = Math.min(0.28, Math.abs(dragNorm) * 0.22);
        impactPulse = 0.85;
      });
      stageEl.addEventListener('click', () => {
        boost = 0.26;
        impactPulse = 0.9;
      });

      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt }) => {
        const maxDeg = Number(FORMA.params.amplitude) || 44;
        const maxRad = (maxDeg * Math.PI) / 180 + boost;
        const spd = Number(FORMA.params.cadence) || 1.0;
        const [ar, ag, ab] = hexToRgb(String(FORMA.params.accent || '#0ea5e9'));
        const isDark = FORMA.theme === 'dark';

        if (!dragging) phase += dt * 3.35 * spd;
        boost = Math.max(0, boost - dt * 0.6);

        const s = dragging ? dragNorm : Math.sin(phase);
        const curSign = s >= 0 ? 1 : -1;
        if (!dragging && curSign !== lastSign) {
          impactPulse = 1.0;
          lastSign = curSign;
        }
        impactPulse = Math.max(0, impactPulse - dt * 3.5);

        ctx.clearRect(0, 0, W, H);

        // Minimal hairline top suspension rail
        const railLeft = startX - 44;
        const railRight = startX + (N - 1) * spacing + 44;
        const railGrad = ctx.createLinearGradient(railLeft, topY, railRight, topY);
        railGrad.addColorStop(0, isDark ? 'rgba(255,255,255,0)' : 'rgba(203,213,225,0)');
        railGrad.addColorStop(0.14, isDark ? 'rgba(255,255,255,0.26)' : 'rgba(203,213,225,0.85)');
        railGrad.addColorStop(0.86, isDark ? 'rgba(255,255,255,0.26)' : 'rgba(203,213,225,0.85)');
        railGrad.addColorStop(1, isDark ? 'rgba(255,255,255,0)' : 'rgba(203,213,225,0)');
        ctx.strokeStyle = railGrad;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(railLeft, topY);
        ctx.lineTo(railRight, topY);
        ctx.stroke();

        for (let i = 0; i < N; i++) {
          const ax = startX + i * spacing;
          let ang = 0;
          if (i === 0 && s < 0) ang = s * maxRad;
          else if (i === N - 1 && s > 0) ang = s * maxRad;
          else ang = s * 0.011;

          const bx = ax + Math.sin(ang) * L;
          const by = topY + Math.cos(ang) * L;
          const isOuter = (i === 0 || i === N - 1);

          // Precision anchor pin
          ctx.fillStyle = isDark ? 'rgba(255,255,255,0.45)' : 'rgba(148,163,184,0.82)';
          ctx.beginPath();
          ctx.arc(ax, topY, 2.0, 0, Math.PI * 2);
          ctx.fill();

          // Tall slender suspension string
          ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.18)' : 'rgba(203,213,225,0.78)';
          ctx.lineWidth = 1.05;
          ctx.beginPath();
          ctx.moveTo(ax, topY);
          ctx.lineTo(bx, by - R + 2);
          ctx.stroke();

          // Ground shadow + blue caustic bounce directly beneath each bead
          const lift = Math.max(0, (topY + L) - by);
          const shScale = FORMA.clamp(1 - lift / 78, 0.34, 1);
          const shAlpha = FORMA.clamp(0.18 - lift / 360, 0.03, 0.18);
          ctx.save();
          ctx.translate(bx, groundY);
          ctx.scale(shScale, shScale * 0.24);
          ctx.beginPath();
          ctx.arc(0, 0, R * 0.96, 0, Math.PI * 2);
          ctx.fillStyle = isOuter
            ? 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (shAlpha * 1.25).toFixed(3) + ')'
            : (isDark ? 'rgba(0,0,0,' + (shAlpha * 2.4).toFixed(3) + ')' : 'rgba(148,163,184,' + (shAlpha * 1.1).toFixed(3) + ')');
          ctx.fill();
          ctx.restore();

          // Luminous outer glass halo for the two blue outer beads
          if (isOuter) {
            const halo = ctx.createRadialGradient(bx, by, R * 0.55, bx, by, R * 1.85);
            halo.addColorStop(0, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.28 + impactPulse * 0.14).toFixed(3) + ')');
            halo.addColorStop(0.55, 'rgba(' + ar + ',' + ag + ',' + ab + ',0.09)');
            halo.addColorStop(1, 'rgba(' + ar + ',' + ag + ',' + ab + ',0)');
            ctx.fillStyle = halo;
            ctx.beginPath();
            ctx.arc(bx, by, R * 1.85, 0, Math.PI * 2);
            ctx.fill();
          }

          // Glossy spherical bead body
          ctx.beginPath();
          ctx.arc(bx, by, R, 0, Math.PI * 2);
          if (isOuter) {
            const bg = ctx.createRadialGradient(bx - 5.5, by - 6.5, 1.8, bx, by, R);
            bg.addColorStop(0, '#ffffff');
            bg.addColorStop(0.26, 'rgba(' + Math.min(255, ar + 105) + ',' + Math.min(255, ag + 86) + ',255,0.98)');
            bg.addColorStop(0.68, 'rgb(' + Math.max(0, ar - 10) + ',' + Math.max(0, ag - 18) + ',' + Math.min(255, ab + 12) + ')');
            bg.addColorStop(1, 'rgb(' + Math.max(0, ar - 24) + ',' + Math.max(0, ag - 62) + ',' + Math.min(255, ab + 22) + ')');
            ctx.fillStyle = bg;
            ctx.fill();

            // Internal bottom cyan caustic bounce inside glass marble
            const caust = ctx.createRadialGradient(bx + 3, by + R * 0.58, 1, bx + 2, by + R * 0.52, R * 0.55);
            caust.addColorStop(0, 'rgba(186,230,253,0.72)');
            caust.addColorStop(1, 'rgba(56,189,248,0)');
            ctx.fillStyle = caust;
            ctx.beginPath();
            ctx.arc(bx, by, R - 0.5, 0, Math.PI * 2);
            ctx.fill();
          } else {
            const wg = ctx.createRadialGradient(bx - 5, by - 6, 2, bx, by, R);
            if (isDark) {
              wg.addColorStop(0, '#ffffff');
              wg.addColorStop(0.55, '#cbd5e1');
              wg.addColorStop(1, '#64748b');
            } else {
              wg.addColorStop(0, '#ffffff');
              wg.addColorStop(0.58, '#f5f8fc');
              wg.addColorStop(0.88, '#dde5f1');
              wg.addColorStop(1, '#cbd6e6');
            }
            ctx.fillStyle = wg;
            ctx.fill();
            ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.18)' : 'rgba(186,200,218,0.62)';
            ctx.lineWidth = 1.0;
            ctx.stroke();
          }

          // Crisp upper-left glass specular highlight
          ctx.fillStyle = 'rgba(255,255,255,0.92)';
          ctx.beginPath();
          ctx.ellipse(bx - 6.6, by - 7.4, 4.6, 2.7, -0.62, 0, Math.PI * 2);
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
    summaryZh: '编辑级内容卡片骨架屏，表面由高对比青蓝棱镜色散光学折射带连续扫过，悬停可偏折光束、点击发射额外色散扫描。',
    summaryEn: 'Editorial card skeleton swept by a high-contrast diagonal chromatic prism refraction band with hover tilt and click pulse sweeps.',
    tags: ['加载状态', '光学材质'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'sweepSpeed', labelZh: '扫光速度', labelEn: 'Sweep Speed', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.2, step: 0.1, unit: 'x' },
      { key: 'gleamWidth', labelZh: '光带宽度', labelEn: 'Gleam Width', type: 'range', defaultValue: 120, min: 60, max: 180, step: 8, unit: 'px' },
      { key: 'accent', labelZh: '棱镜色散', labelEn: 'Prism Tint', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="sk-stage" id="skCard">
        <canvas class="sk-layer" id="skBaseCanvas"></canvas>
        <canvas class="sk-layer" id="skPrismCanvas"></canvas>
      </div>
    `,
    css: `
      [data-theme="light"] body { background: #f8f9fb; }
      .sk-stage {
        position: relative;
        width: min(360px, 92vw);
        height: min(296px, 88vh);
        cursor: pointer;
        user-select: none;
      }
      .sk-layer {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        display: block;
      }
    `,
    js: `
      const skStage = document.getElementById('skCard');
      const baseCanvas = document.getElementById('skBaseCanvas');
      const prismCanvas = document.getElementById('skPrismCanvas');
      const bctx = baseCanvas.getContext('2d');
      const pctx = prismCanvas.getContext('2d');

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = 360, H = 296;
      baseCanvas.width = prismCanvas.width = W * dpr;
      baseCanvas.height = prismCanvas.height = H * dpr;
      bctx.scale(dpr, dpr);
      pctx.scale(dpr, dpr);

      const cardX = 22, cardY = 16, cardW = 316, cardH = 264, cardR = 18;
      const tiltSp = new FORMA.Spring(0, { stiffness: 180, damping: 22 });
      const hoverSp = new FORMA.Spring(0, { stiffness: 200, damping: 22 });
      let autoPos = -40;
      const extraBeams = [];

      function hexToRgb(hex) {
        const clean = (hex || '#38bdf8').replace('#', '');
        const n = parseInt(clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean, 16);
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      function rrect(ctx, x, y, w, h, r) {
        const rr = Math.min(r, w / 2, h / 2);
        ctx.beginPath();
        ctx.moveTo(x + rr, y);
        ctx.arcTo(x + w, y, x + w, y + h, rr);
        ctx.arcTo(x + w, y + h, x, y + h, rr);
        ctx.arcTo(x, y + h, x, y, rr);
        ctx.arcTo(x, y, x + w, y, rr);
        ctx.closePath();
      }

      function drawSkeletonBones(ctx, isDark, contrastBoost) {
        const ix = cardX + 14;
        const iy = cardY + 14;
        const iw = cardW - 28;
        const mediaFill = isDark
          ? (contrastBoost ? '#323c4e' : '#1e2430')
          : (contrastBoost ? '#d4dee9' : '#e8eef5');
        const boneFill = isDark
          ? (contrastBoost ? '#3a465c' : '#262d3a')
          : (contrastBoost ? '#ccd7e6' : '#e4ebf3');
        const softBone = isDark
          ? (contrastBoost ? '#323c4f' : '#222834')
          : (contrastBoost ? '#d8e2ee' : '#edf2f8');

        // Top media placeholder
        rrect(ctx, ix, iy, iw, 114, 12);
        ctx.fillStyle = mediaFill;
        ctx.fill();

        // Centered subtle circular plus icon inside media block
        const mx = ix + iw / 2;
        const my = iy + 57;
        ctx.strokeStyle = isDark ? 'rgba(203,213,225,0.28)' : 'rgba(148,163,184,0.42)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(mx, my, 8.5, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(mx - 3.5, my); ctx.lineTo(mx + 3.5, my);
        ctx.moveTo(mx, my - 3.5); ctx.lineTo(mx, my + 3.5);
        ctx.stroke();

        // Media corner dots
        ctx.fillStyle = isDark ? 'rgba(203,213,225,0.24)' : 'rgba(148,163,184,0.38)';
        ctx.beginPath();
        ctx.arc(ix + iw - 18, iy + 102, 2.2, 0, Math.PI * 2);
        ctx.arc(ix + iw - 10, iy + 102, 2.2, 0, Math.PI * 2);
        ctx.fill();

        // Author meta row: avatar + 2 lines + right pill tag
        const rowY = iy + 128;
        ctx.beginPath();
        ctx.arc(ix + 14, rowY + 14, 14, 0, Math.PI * 2);
        ctx.fillStyle = boneFill;
        ctx.fill();

        rrect(ctx, ix + 38, rowY + 4, iw * 0.44, 8.5, 4.25);
        ctx.fillStyle = boneFill;
        ctx.fill();

        rrect(ctx, ix + 38, rowY + 18, iw * 0.28, 6.5, 3.25);
        ctx.fillStyle = softBone;
        ctx.fill();

        rrect(ctx, ix + iw - 52, rowY + 5, 52, 18, 9);
        ctx.fillStyle = softBone;
        ctx.fill();

        // 3 editorial skeleton text bars
        const lY = rowY + 42;
        rrect(ctx, ix, lY, iw * 0.78, 9.5, 4.75);
        ctx.fillStyle = boneFill;
        ctx.fill();

        rrect(ctx, ix, lY + 17, iw * 0.96, 7.5, 3.75);
        ctx.fillStyle = softBone;
        ctx.fill();

        rrect(ctx, ix, lY + 31, iw * 0.82, 7.5, 3.75);
        ctx.fillStyle = softBone;
        ctx.fill();

        // Footer row: short bar + CTA pill
        const fY = lY + 51;
        rrect(ctx, ix, fY + 7, iw * 0.28, 7.5, 3.75);
        ctx.fillStyle = softBone;
        ctx.fill();

        rrect(ctx, ix + iw - 74, fY, 74, 22, 11);
        ctx.fillStyle = boneFill;
        ctx.fill();
      }

      function renderBase(isDark) {
        bctx.clearRect(0, 0, W, H);
        bctx.save();
        bctx.shadowColor = isDark ? 'rgba(0,0,0,0.52)' : 'rgba(15,23,42,0.08)';
        bctx.shadowBlur = 24;
        bctx.shadowOffsetY = 8;
        rrect(bctx, cardX, cardY, cardW, cardH, cardR);
        bctx.fillStyle = isDark ? '#141821' : '#ffffff';
        bctx.fill();
        bctx.restore();

        rrect(bctx, cardX + 0.5, cardY + 0.5, cardW - 1, cardH - 1, cardR);
        bctx.strokeStyle = isDark ? 'rgba(255,255,255,0.10)' : 'rgba(203,213,225,0.58)';
        bctx.lineWidth = 1;
        bctx.stroke();

        drawSkeletonBones(bctx, isDark, false);
      }

      function drawRefractiveBeam(posX, bw, skewRad, r, g, b, isDark, alphaMul) {
        pctx.save();
        rrect(pctx, cardX, cardY, cardW, cardH, cardR);
        pctx.clip();

        // 1. Subtle refracted bone contrast band right inside the prism window
        pctx.save();
        pctx.translate(posX, cardY + cardH / 2);
        pctx.rotate(skewRad);
        pctx.beginPath();
        pctx.rect(-bw * 0.42, -cardH, bw * 0.84, cardH * 2);
        pctx.clip();
        pctx.rotate(-skewRad);
        pctx.translate(-posX, -(cardY + cardH / 2));
        pctx.globalAlpha = 0.55 * alphaMul;
        drawSkeletonBones(pctx, isDark, true);
        pctx.restore();

        // 2. Chromatic optical dispersion beam (cool blue edge + razor white specular + cyan/violet dispersion)
        pctx.save();
        pctx.translate(posX, cardY + cardH / 2);
        pctx.rotate(skewRad);

        const grad = pctx.createLinearGradient(-bw * 0.72, 0, bw * 0.72, 0);
        grad.addColorStop(0.00, 'rgba(' + r + ',' + g + ',' + b + ',0)');
        grad.addColorStop(0.18, 'rgba(' + Math.max(0, r - 25) + ',' + Math.max(0, g - 25) + ',255,' + (0.20 * alphaMul).toFixed(3) + ')');
        grad.addColorStop(0.34, 'rgba(' + r + ',' + g + ',' + b + ',' + (0.38 * alphaMul).toFixed(3) + ')');
        grad.addColorStop(0.47, 'rgba(255,255,255,' + (0.94 * alphaMul).toFixed(3) + ')');
        grad.addColorStop(0.54, 'rgba(255,255,255,' + (0.96 * alphaMul).toFixed(3) + ')');
        grad.addColorStop(0.66, 'rgba(' + r + ',' + g + ',' + b + ',' + (0.34 * alphaMul).toFixed(3) + ')');
        grad.addColorStop(0.80, 'rgba(139,92,246,' + (0.14 * alphaMul).toFixed(3) + ')');
        grad.addColorStop(1.00, 'rgba(' + r + ',' + g + ',' + b + ',0)');

        pctx.fillStyle = grad;
        pctx.fillRect(-bw * 0.72, -cardH, bw * 1.44, cardH * 2);

        // Razor-sharp inner glass specular caustic line
        const core = pctx.createLinearGradient(-bw * 0.14, 0, bw * 0.14, 0);
        core.addColorStop(0, 'rgba(255,255,255,0)');
        core.addColorStop(0.5, 'rgba(255,255,255,' + (0.85 * alphaMul).toFixed(3) + ')');
        core.addColorStop(1, 'rgba(255,255,255,0)');
        pctx.fillStyle = core;
        pctx.fillRect(-bw * 0.14, -cardH, bw * 0.28, cardH * 2);

        pctx.restore();
        pctx.restore();
      }

      skStage.addEventListener('pointermove', (e) => {
        const rect = skStage.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        tiltSp.set(nx * 0.16);
        hoverSp.set(1);
      });
      skStage.addEventListener('pointerleave', () => {
        tiltSp.set(0);
        hoverSp.set(0);
      });
      skStage.addEventListener('click', () => {
        extraBeams.push({ x: cardX - 90, speed: 430, alpha: 1.0 });
      });

      FORMA.onUpdate(() => {});

      let lastTheme = '';
      FORMA.createLoop(({ dt }) => {
        const isDark = FORMA.theme === 'dark';
        if (lastTheme !== FORMA.theme) {
          lastTheme = FORMA.theme;
          renderBase(isDark);
        }

        const spd = Number(FORMA.params.sweepSpeed) || 1.0;
        const bw = Number(FORMA.params.gleamWidth) || 120;
        const [r, g, b] = hexToRgb(String(FORMA.params.accent || '#38bdf8'));
        const skew = 0.54 + tiltSp.step(dt);
        const hov = hoverSp.step(dt);

        autoPos += dt * 265 * spd;
        if (autoPos > W + bw + 90) autoPos = -bw - 60;

        pctx.clearRect(0, 0, W, H);
        drawRefractiveBeam(autoPos, bw, skew, r, g, b, isDark, 0.92 + hov * 0.08);

        // Secondary trailing prism harmonic
        const harmonicPos = autoPos - 115;
        if (harmonicPos > -bw && harmonicPos < W + bw) {
          drawRefractiveBeam(harmonicPos, bw * 0.58, skew, r, g, b, isDark, 0.34);
        }

        // Click-spawned dispersion bursts
        for (let i = extraBeams.length - 1; i >= 0; i--) {
          const eb = extraBeams[i];
          eb.x += dt * eb.speed * spd;
          if (eb.x > W + bw + 80) {
            extraBeams.splice(i, 1);
            continue;
          }
          drawRefractiveBeam(eb.x, bw * 0.85, skew, r, g, b, isDark, eb.alpha);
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
      [data-theme="dark"] body { background: #050608; }
      .nc-wrap {
        width: min(450px, 94vw);
        height: min(300px, 90vh);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: grab;
        user-select: none;
        touch-action: none;
      }
      .nc-wrap:active { cursor: grabbing; }
      #ncCanvas { width: 100%; height: 100%; display: block; }
    `,
    js: `
      const wrap = document.getElementById('ncWrap');
      const canvas = document.getElementById('ncCanvas');
      const ctx = canvas.getContext('2d');
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = 450, H = 300;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.scale(dpr, dpr);

      const N = 5;
      const R = 20.5;
      const L = 152;
      const topY = 44;
      const baseY = 238;
      const startX = W / 2 - ((N - 1) * R * 2) / 2;

      let phase = 0.72;
      let dragging = false;
      let manualAngle = 0;
      let impactGlow = 0.4;
      let impactSide = -1;
      let lastSign = 1;

      function hexToRgb(hex) {
        const clean = (hex || '#38bdf8').replace('#', '');
        const n = parseInt(clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean, 16);
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      wrap.addEventListener('pointerdown', (e) => {
        dragging = true;
        const r = wrap.getBoundingClientRect();
        manualAngle = FORMA.clamp(((e.clientX - r.left) / r.width - 0.5) * 1.6, -0.95, 0.95);
      });
      wrap.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const r = wrap.getBoundingClientRect();
        manualAngle = FORMA.clamp(((e.clientX - r.left) / r.width - 0.5) * 1.6, -0.95, 0.95);
      });
      window.addEventListener('pointerup', () => {
        if (!dragging) return;
        dragging = false;
        phase = manualAngle < 0 ? -Math.PI / 2 : Math.PI / 2;
        impactSide = manualAngle < 0 ? 0 : N - 1;
        impactGlow = 1.0;
      });
      wrap.addEventListener('click', () => {
        impactGlow = 1.0;
      });

      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt }) => {
        const maxRad = ((Number(FORMA.params.swingDeg) || 40) * Math.PI) / 180;
        const spd = Number(FORMA.params.speedMul) || 1.0;
        const [ar, ag, ab] = hexToRgb(String(FORMA.params.accent || '#38bdf8'));
        const isDark = FORMA.theme === 'dark';

        if (!dragging) phase += dt * 3.15 * spd;
        const wave = dragging ? manualAngle / Math.max(0.2, maxRad) : Math.sin(phase);
        const curSign = wave >= 0 ? 1 : -1;
        if (!dragging && curSign !== lastSign) {
          impactGlow = 1.0;
          impactSide = curSign > 0 ? N - 1 : 0;
          lastSign = curSign;
        }
        impactGlow = Math.max(0, impactGlow - dt * 2.4);

        ctx.clearRect(0, 0, W, H);

        // Architectural frame geometry: top bar + left/right posts + glossy base platform
        const postL = startX - 58;
        const postR = startX + (N - 1) * R * 2 + 58;
        const baseL = postL - 26;
        const baseR = postR + 26;

        // Vertical dark-chrome side posts
        for (const px of [postL, postR]) {
          const pg = ctx.createLinearGradient(px, topY, px, baseY);
          pg.addColorStop(0, isDark ? 'rgba(203,213,225,0.42)' : 'rgba(100,116,139,0.5)');
          pg.addColorStop(0.5, isDark ? 'rgba(148,163,184,0.22)' : 'rgba(100,116,139,0.3)');
          pg.addColorStop(1, isDark ? 'rgba(100,116,139,0.38)' : 'rgba(71,85,105,0.48)');
          ctx.strokeStyle = pg;
          ctx.lineWidth = 2.0;
          ctx.beginPath();
          ctx.moveTo(px, topY);
          ctx.lineTo(px, baseY);
          ctx.stroke();
        }

        // Precision machined top beam
        const barGrad = ctx.createLinearGradient(postL - 10, topY, postR + 10, topY);
        barGrad.addColorStop(0, isDark ? 'rgba(148,163,184,0.35)' : 'rgba(100,116,139,0.45)');
        barGrad.addColorStop(0.5, isDark ? 'rgba(226,232,240,0.72)' : 'rgba(51,65,85,0.7)');
        barGrad.addColorStop(1, isDark ? 'rgba(148,163,184,0.35)' : 'rgba(100,116,139,0.45)');
        ctx.strokeStyle = barGrad;
        ctx.lineWidth = 2.8;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(postL - 8, topY);
        ctx.lineTo(postR + 8, topY);
        ctx.stroke();

        // Reflective dark-glass base platform
        const baseGrad = ctx.createLinearGradient(0, baseY, 0, baseY + 14);
        baseGrad.addColorStop(0, isDark ? 'rgba(30,41,59,0.75)' : 'rgba(203,213,225,0.7)');
        baseGrad.addColorStop(1, isDark ? 'rgba(9,13,22,0.1)' : 'rgba(148,163,184,0.1)');
        ctx.fillStyle = baseGrad;
        ctx.fillRect(baseL, baseY, baseR - baseL, 14);

        const baseTop = ctx.createLinearGradient(baseL, baseY, baseR, baseY);
        baseTop.addColorStop(0, 'rgba(148,163,184,0.08)');
        baseTop.addColorStop(0.25, isDark ? 'rgba(186,230,253,0.42)' : 'rgba(71,85,105,0.45)');
        baseTop.addColorStop(0.5, isDark ? 'rgba(224,242,254,0.58)' : 'rgba(51,65,85,0.55)');
        baseTop.addColorStop(0.75, isDark ? 'rgba(186,230,253,0.42)' : 'rgba(71,85,105,0.45)');
        baseTop.addColorStop(1, 'rgba(148,163,184,0.08)');
        ctx.strokeStyle = baseTop;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(baseL, baseY);
        ctx.lineTo(baseR, baseY);
        ctx.stroke();

        const angles = [0, 0, 0, 0, 0];
        if (wave < 0) {
          angles[0] = wave * maxRad;
          angles[1] = wave * maxRad * 0.022;
        } else {
          angles[4] = wave * maxRad;
          angles[3] = wave * maxRad * 0.022;
        }

        for (let i = 0; i < N; i++) {
          const ax = startX + i * R * 2;
          const ang = angles[i];
          const bx = ax + Math.sin(ang) * L;
          const by = topY + Math.cos(ang) * L;
          const isStruck = (i === impactSide && impactGlow > 0.02) || (Math.abs(ang) > 0.05);
          const localGlow = i === impactSide ? impactGlow : (Math.abs(ang) > 0.08 ? Math.min(0.65, Math.abs(ang) * 0.85) : impactGlow * 0.25);

          // Anchor rivet on top rail
          ctx.fillStyle = isDark ? 'rgba(226,232,240,0.55)' : 'rgba(71,85,105,0.6)';
          ctx.beginPath();
          ctx.arc(ax, topY, 1.8, 0, Math.PI * 2);
          ctx.fill();

          // Suspension wire
          ctx.beginPath();
          ctx.moveTo(ax, topY + 2);
          ctx.lineTo(bx, by - R + 2);
          ctx.strokeStyle = isDark ? 'rgba(148,163,184,0.34)' : 'rgba(100,116,139,0.4)';
          ctx.lineWidth = 1.05;
          ctx.stroke();

          // Specular reflection on glossy base platform
          const lift = Math.max(0, (topY + L) - by);
          const refOp = FORMA.clamp(0.24 - lift / 280, 0.03, 0.24);
          ctx.fillStyle = 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (refOp * (0.65 + localGlow * 0.9)).toFixed(3) + ')';
          ctx.beginPath();
          ctx.ellipse(bx, baseY + 4, Math.max(6, 17 - lift * 0.14), 3.2, 0, 0, Math.PI * 2);
          ctx.fill();

          // Cyan Fresnel halo around energized/struck orb
          if (localGlow > 0.03) {
            const ig = ctx.createRadialGradient(bx, by, R * 0.65, bx, by, R * 1.95);
            ig.addColorStop(0, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (localGlow * 0.48).toFixed(3) + ')');
            ig.addColorStop(0.55, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (localGlow * 0.14).toFixed(3) + ')');
            ig.addColorStop(1, 'rgba(' + ar + ',' + ag + ',' + ab + ',0)');
            ctx.fillStyle = ig;
            ctx.beginPath();
            ctx.arc(bx, by, R * 1.95, 0, Math.PI * 2);
            ctx.fill();
          }

          // Smoky translucent dark crystal sphere
          const sg = ctx.createRadialGradient(bx - 6.5, by - 7.5, 1.5, bx, by, R);
          if (isDark) {
            sg.addColorStop(0, 'rgba(226,240,255,0.88)');
            sg.addColorStop(0.18, 'rgba(148,178,214,0.48)');
            sg.addColorStop(0.52, 'rgba(22,34,54,0.82)');
            sg.addColorStop(0.84, 'rgba(10,16,28,0.92)');
            sg.addColorStop(1, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.34 + localGlow * 0.55).toFixed(3) + ')');
          } else {
            sg.addColorStop(0, '#ffffff');
            sg.addColorStop(0.32, '#e2e8f0');
            sg.addColorStop(0.75, '#64748b');
            sg.addColorStop(1, '#1e293b');
          }
          ctx.fillStyle = sg;
          ctx.beginPath();
          ctx.arc(bx, by, R - 0.4, 0, Math.PI * 2);
          ctx.fill();

          // Crisp Fresnel crystal rim stroke
          ctx.strokeStyle = isStruck
            ? 'rgba(' + Math.min(255, ar + 75) + ',' + Math.min(255, ag + 35) + ',255,' + (0.48 + localGlow * 0.5).toFixed(3) + ')'
            : (isDark ? 'rgba(148,186,230,0.34)' : 'rgba(100,116,139,0.45)');
          ctx.lineWidth = isStruck ? 1.65 : 1.15;
          ctx.stroke();

          // Glassy top-left specular crescent
          ctx.fillStyle = 'rgba(255,255,255,0.68)';
          ctx.beginPath();
          ctx.ellipse(bx - 6.8, by - 7.6, 4.4, 2.2, -0.65, 0, Math.PI * 2);
          ctx.fill();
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
    summaryZh: '冷灰舞台上晶莹剔透的双壁玻璃莫比乌斯管道，一束发光液态蔚蓝流体与亮白液滴沿无限拓扑回路持续流动。',
    summaryEn: 'A luminous cyan-azure liquid ribbon and bright leading droplet gliding through a wide hollow translucent glass infinity loop.',
    tags: ['加载状态', '光学材质'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'flowSpeed', labelZh: '液滴流速', labelEn: 'Liquid Speed', type: 'range', defaultValue: 1.05, min: 0.4, max: 2.4, step: 0.05, unit: 'x' },
      { key: 'streamLen', labelZh: '液带长度', labelEn: 'Stream Arc', type: 'range', defaultValue: 0.44, min: 0.18, max: 0.68, step: 0.02 },
      { key: 'accent', labelZh: '流体色调', labelEn: 'Liquid Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="mob-wrap" id="mobWrap">
        <canvas id="mobCanvas"></canvas>
      </div>
    `,
    css: `
      [data-theme="light"] body { background: #f8f9fb; }
      .mob-wrap {
        width: min(490px, 96vw);
        height: min(290px, 88vh);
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
      const W = 490, H = 290;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.scale(dpr, dpr);

      const idle = FORMA.createIdleController(wrap, 2400);
      const oxSp = new FORMA.Spring(0, { stiffness: 170, damping: 20 });
      const oySp = new FORMA.Spring(0, { stiffness: 170, damping: 20 });
      const burstSp = new FORMA.Spring(0, { stiffness: 220, damping: 18 });
      let phase = 1.45;
      let dir = 1;

      function hexToRgb(hex) {
        const clean = (hex || '#38bdf8').replace('#', '');
        const n = parseInt(clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean, 16);
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      function fig8(t, rx, ry, ox, oy) {
        const s = Math.sin(t);
        const c = Math.cos(t);
        const d = 1 + 0.68 * s * s;
        return {
          x: W / 2 + ox + (rx * c) / d,
          y: H / 2 + oy + (ry * s * c) / d
        };
      }

      wrap.addEventListener('pointermove', (e) => {
        const r = wrap.getBoundingClientRect();
        oxSp.set(((e.clientX - r.left) / r.width - 0.5) * 18);
        oySp.set(((e.clientY - r.top) / r.height - 0.5) * 12);
      });
      wrap.addEventListener('pointerleave', () => { oxSp.set(0); oySp.set(0); });
      wrap.addEventListener('click', () => {
        dir *= -1;
        burstSp.impulse(10);
        phase += 0.75;
      });

      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          oxSp.set(Math.sin(elapsed * 0.65) * 2.5);
          oySp.set(Math.cos(elapsed * 0.8) * 2);
        }
        const ox = oxSp.step(dt) * 0.4;
        const oy = oySp.step(dt) * 0.4;
        const bPulse = burstSp.step(dt);
        const spd = Number(FORMA.params.flowSpeed) || 1.05;
        const streamFrac = Number(FORMA.params.streamLen) || 0.44;
        const [r, g, b] = hexToRgb(String(FORMA.params.accent || '#38bdf8'));
        const isDark = FORMA.theme === 'dark';

        phase += dt * 1.48 * spd * dir;
        ctx.clearRect(0, 0, W, H);

        const rx = 178 + bPulse * 1.2;
        const ry = 172 + bPulse * 1.2;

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

        // 1. Wide sculpted translucent glass tube outer wall & shadow
        ctx.save();
        buildPath(0);
        ctx.shadowColor = isDark ? 'rgba(0,0,0,0.65)' : 'rgba(148,163,184,0.26)';
        ctx.shadowBlur = 20;
        ctx.shadowOffsetY = 6;
        ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.18)' : 'rgba(203,213,225,0.88)';
        ctx.lineWidth = 28;
        ctx.lineJoin = 'round';
        ctx.stroke();
        ctx.restore();

        // 2. Hollow frosted glass interior
        buildPath(0);
        ctx.strokeStyle = isDark ? 'rgba(16,20,28,0.92)' : 'rgba(246,248,252,0.96)';
        ctx.lineWidth = 24.5;
        ctx.stroke();

        // 3. Crisp inner double-wall specular glass edge
        buildPath(-0.4);
        ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.12)' : 'rgba(218,226,238,0.82)';
        ctx.lineWidth = 14.5;
        ctx.stroke();

        buildPath(-0.4);
        ctx.strokeStyle = isDark ? 'rgba(12,16,24,0.94)' : 'rgba(248,250,253,0.98)';
        ctx.lineWidth = 12;
        ctx.stroke();

        // 4. Flowing luminous cyan-azure liquid ribbon + soft ambient aura
        const segs = 78;
        const arcRad = Math.PI * 2 * streamFrac;

        for (let i = segs; i >= 1; i -= 2) {
          const u = 1 - i / segs;
          const t0 = phase - dir * (i / segs) * arcRad;
          const t1 = phase - dir * (Math.max(0, i - 2) / segs) * arcRad;
          const p0 = fig8(t0, rx, ry, ox, oy);
          const p1 = fig8(t1, rx, ry, ox, oy);
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.strokeStyle = 'rgba(' + r + ',' + g + ',' + b + ',' + (Math.pow(u, 1.3) * 0.24).toFixed(3) + ')';
          ctx.lineWidth = 14 + Math.sin(u * Math.PI) * 10;
          ctx.lineCap = 'round';
          ctx.stroke();
        }

        for (let i = segs; i >= 1; i--) {
          const u = 1 - i / segs;
          const t0 = phase - dir * (i / segs) * arcRad;
          const t1 = phase - dir * ((i - 1) / segs) * arcRad;
          const p0 = fig8(t0, rx, ry, ox, oy);
          const p1 = fig8(t1, rx, ry, ox, oy);

          const cr = Math.round(r * (0.25 + 0.75 * u) + (u > 0.72 ? (u - 0.72) * 340 : 0));
          const cg = Math.round(g * (0.62 + 0.38 * u) + (u > 0.72 ? (u - 0.72) * 210 : 0));
          const cb = Math.min(255, Math.round(b * 1.06));
          const alpha = Math.pow(u, 0.72) * 0.94;
          const lw = 3.5 + Math.sin(Math.pow(u, 0.68) * Math.PI * 0.88) * 10.5;

          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.strokeStyle = 'rgba(' + Math.min(255, cr) + ',' + Math.min(255, cg) + ',' + cb + ',' + alpha.toFixed(3) + ')';
          ctx.lineWidth = lw;
          ctx.lineCap = 'round';
          ctx.stroke();
        }

        // Specular liquid core highlight along leading half of droplet
        for (let i = Math.floor(segs * 0.58); i >= 1; i--) {
          const u = 1 - i / (segs * 0.58);
          const t0 = phase - dir * (i / segs) * arcRad;
          const t1 = phase - dir * ((i - 1) / segs) * arcRad;
          const p0 = fig8(t0, rx, ry, ox, oy - 1.6);
          const p1 = fig8(t1, rx, ry, ox, oy - 1.6);
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.strokeStyle = 'rgba(255,255,255,' + (u * 0.68).toFixed(3) + ')';
          ctx.lineWidth = 1.6 + u * 3.0;
          ctx.lineCap = 'round';
          ctx.stroke();
        }

        // Glowing leading liquid droplet head
        const head = fig8(phase, rx, ry, ox, oy);
        const glow = ctx.createRadialGradient(head.x, head.y, 1, head.x, head.y, 24);
        glow.addColorStop(0, 'rgba(255,255,255,0.98)');
        glow.addColorStop(0.28, 'rgba(' + Math.min(255, r + 90) + ',' + Math.min(255, g + 45) + ',255,0.82)');
        glow.addColorStop(0.65, 'rgba(' + r + ',' + g + ',' + b + ',0.24)');
        glow.addColorStop(1, 'rgba(' + r + ',' + g + ',' + b + ',0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(head.x, head.y, 24, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(head.x, head.y, 4.8, 0, Math.PI * 2);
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
      { key: 'orbitR', labelZh: '轨道半径', labelEn: 'Orbit Radius', type: 'range', defaultValue: 124, min: 76, max: 142, step: 2, unit: 'px' },
      { key: 'syncPace', labelZh: '同步节奏', labelEn: 'Sync Pace', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.05, unit: 'x' },
      { key: 'accent', labelZh: '节点光色', labelEn: 'Node Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="os-wrap" id="osWrap">
        <canvas id="osCanvas"></canvas>
      </div>
    `,
    css: `
      [data-theme="dark"] body { background: #050608; }
      .os-wrap {
        width: min(400px, 94vw);
        height: min(350px, 92vh);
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
      const W = 400, H = 350;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.scale(dpr, dpr);

      const idle = FORMA.createIdleController(wrap, 2600);
      const syncSp = new FORMA.Spring(0, { stiffness: 150, damping: 18 });
      const hoverSp = new FORMA.Spring(0, { stiffness: 180, damping: 20 });
      const oxSp = new FORMA.Spring(0, { stiffness: 160, damping: 20 });
      const oySp = new FORMA.Spring(0, { stiffness: 160, damping: 20 });
      let forceSync = false;
      let syncPulse = 1;

      const electrons = [
        { tilt: 0.15, phase: 0.35, speed: 1.72 },
        { tilt: Math.PI / 3 + 0.15, phase: 2.45, speed: 2.02 },
        { tilt: (Math.PI * 2) / 3 + 0.15, phase: 4.55, speed: 1.56 },
      ];

      function hexToRgb(hex) {
        const clean = (hex || '#38bdf8').replace('#', '');
        const n = parseInt(clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean, 16);
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      wrap.addEventListener('pointerenter', () => { hoverSp.set(1); });
      wrap.addEventListener('pointermove', (e) => {
        const r = wrap.getBoundingClientRect();
        oxSp.set(((e.clientX - r.left) / r.width - 0.5) * 16);
        oySp.set(((e.clientY - r.top) / r.height - 0.5) * 16);
      });
      wrap.addEventListener('pointerleave', () => {
        hoverSp.set(0);
        oxSp.set(0);
        oySp.set(0);
      });
      wrap.addEventListener('click', () => {
        idle.markInput();
        forceSync = !forceSync;
        syncSp.set(forceSync ? 1 : 0);
        syncPulse = 0;
      });

      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt, elapsed }) => {
        const baseR = Number(FORMA.params.orbitR) || 124;
        const pace = Number(FORMA.params.syncPace) || 1.0;
        const [r, g, b] = hexToRgb(String(FORMA.params.accent || '#38bdf8'));
        const isDark = FORMA.theme === 'dark';

        if (idle.idle && !forceSync) {
          syncSp.set(0);
        }

        const sy = FORMA.clamp(syncSp.step(dt), 0, 1);
        const hv = FORMA.clamp(hoverSp.step(dt), 0, 1);
        const cx = W / 2 + oxSp.step(dt) * 0.4;
        const cy = H / 2 + oySp.step(dt) * 0.4;
        ctx.clearRect(0, 0, W, H);

        // Deep-space radial core atmospheric halo
        const amb = ctx.createRadialGradient(cx, cy, 4, cx, cy, baseR * 1.28);
        amb.addColorStop(0, 'rgba(' + r + ',' + g + ',' + b + ',' + (0.22 + hv * 0.08 + sy * 0.14).toFixed(3) + ')');
        amb.addColorStop(0.42, 'rgba(30,96,215,' + (0.08 + sy * 0.08).toFixed(3) + ')');
        amb.addColorStop(1, 'rgba(' + r + ',' + g + ',' + b + ',0)');
        ctx.fillStyle = amb;
        ctx.beginPath();
        ctx.arc(cx, cy, baseR * 1.28, 0, Math.PI * 2);
        ctx.fill();

        // Outer dotted calibration ring
        ctx.save();
        ctx.setLineDash([1.6, 8]);
        ctx.beginPath();
        ctx.arc(cx, cy, baseR * 1.12, 0, Math.PI * 2);
        ctx.strokeStyle = isDark ? 'rgba(147,197,253,0.16)' : 'rgba(15,23,42,0.12)';
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.restore();

        // Click sync expanding resonance pulse wave
        if (syncPulse < 1) {
          syncPulse = Math.min(1, syncPulse + dt * 1.15);
          const pr = baseR * (0.35 + syncPulse * 0.85);
          ctx.beginPath();
          ctx.arc(cx, cy, pr, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(186,230,253,' + (Math.pow(1 - syncPulse, 1.4) * 0.65).toFixed(3) + ')';
          ctx.lineWidth = 1.6;
          ctx.stroke();
        }

        // Outer & inner resonant concentric alignment rings (brighten on click sync)
        if (sy > 0.01) {
          ctx.beginPath();
          ctx.arc(cx, cy, baseR * (0.98 - sy * 0.04), 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(' + Math.min(255, r + 90) + ',' + Math.min(255, g + 50) + ',255,' + (sy * 0.62).toFixed(3) + ')';
          ctx.lineWidth = 1.0 + sy * 0.85;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(cx, cy, baseR * (0.64 - sy * 0.02), 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(' + Math.min(255, r + 80) + ',' + Math.min(255, g + 45) + ',255,' + (sy * 0.42).toFixed(3) + ')';
          ctx.lineWidth = 1.0;
          ctx.stroke();
        }

        // 3 tilted atomic elliptical orbits + glowing electron comet arcs
        const rx = baseR * (0.98 - sy * 0.08);
        const ry = baseR * (0.38 + sy * 0.50);

        for (let i = 0; i < electrons.length; i++) {
          const el = electrons[i];
          el.phase += dt * el.speed * pace * (1 + hv * 0.25 + sy * 0.55);
          const tilt = el.tilt + elapsed * 0.14 * pace;

          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(tilt);

          ctx.beginPath();
          ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
          ctx.strokeStyle = isDark
            ? 'rgba(' + Math.min(255, r + 85) + ',' + Math.min(255, g + 45) + ',255,' + (0.28 + hv * 0.12 + sy * 0.34).toFixed(3) + ')'
            : 'rgba(15,23,42,0.18)';
          ctx.lineWidth = 1.1 + sy * 0.3;
          ctx.stroke();

          // Luminous tapered comet tail along ellipse
          const tailSegs = 26;
          for (let s = tailSegs; s >= 1; s--) {
            const u = 1 - s / tailSegs;
            const a0 = el.phase - s * 0.055;
            const a1 = el.phase - (s - 1) * 0.055;
            ctx.beginPath();
            ctx.moveTo(Math.cos(a0) * rx, Math.sin(a0) * ry);
            ctx.lineTo(Math.cos(a1) * rx, Math.sin(a1) * ry);
            ctx.strokeStyle = 'rgba(' + Math.min(255, r + 95) + ',' + Math.min(255, g + 65) + ',255,' + (u * u * (0.78 + hv * 0.15)).toFixed(3) + ')';
            ctx.lineWidth = 0.75 + u * 2.1;
            ctx.lineCap = 'round';
            ctx.stroke();
          }

          // Bright starlight electron orb
          const ex = Math.cos(el.phase) * rx;
          const ey = Math.sin(el.phase) * ry;
          const eg = ctx.createRadialGradient(ex, ey, 0.5, ex, ey, 11.5 + sy * 3);
          eg.addColorStop(0, '#ffffff');
          eg.addColorStop(0.32, 'rgba(' + r + ',' + g + ',' + b + ',0.85)');
          eg.addColorStop(1, 'rgba(' + r + ',' + g + ',' + b + ',0)');
          ctx.fillStyle = eg;
          ctx.beginPath();
          ctx.arc(ex, ey, 11.5 + sy * 3, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(ex, ey, 2.8 + sy * 0.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // Radiant ringed center nucleus orb
        const nucHalo = 26 + Math.sin(elapsed * 3.2) * 1.8 + sy * 5;
        const ng = ctx.createRadialGradient(cx, cy, 0.8, cx, cy, nucHalo);
        ng.addColorStop(0, '#ffffff');
        ng.addColorStop(0.22, 'rgba(219,242,255,0.95)');
        ng.addColorStop(0.48, 'rgba(' + r + ',' + g + ',' + b + ',0.52)');
        ng.addColorStop(1, 'rgba(' + r + ',' + g + ',' + b + ',0)');
        ctx.fillStyle = ng;
        ctx.beginPath();
        ctx.arc(cx, cy, nucHalo, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.arc(cx, cy, 16.5 + sy * 2.5, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(' + Math.min(255, r + 90) + ',' + Math.min(255, g + 55) + ',255,' + (0.48 + sy * 0.36).toFixed(3) + ')';
        ctx.lineWidth = 1.25;
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(cx, cy, 4.2 + sy * 0.5, 0, Math.PI * 2);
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
    summaryZh: '冷灰舞台上的编辑级纯白空状态卡片，上方三层轻盈磨砂叠卡围绕呼吸发光的天蓝星芒玻璃徽标舒缓浮动，底部配黑曜石胶囊按钮。',
    summaryEn: 'Serene editorial empty-state card featuring softly fanning translucent cards behind a breathing sky-blue sparkle glass badge and obsidian pill CTA.',
    tags: ['加载状态', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'breathAmp', labelZh: '呼吸幅度', labelEn: 'Breath Depth', type: 'range', defaultValue: 1.0, min: 0.4, max: 1.8, step: 0.1, unit: 'x' },
      { key: 'haloGlow', labelZh: '光晕强度', labelEn: 'Halo Glow', type: 'range', defaultValue: 1.0, min: 0.3, max: 1.5, step: 0.1 },
      { key: 'accent', labelZh: '徽标蓝调', labelEn: 'Badge Accent', type: 'color', defaultValue: '#0ea5e9' },
    ],
    html: `
      <div class="em-stage" id="emCard">
        <canvas id="emCanvas"></canvas>
      </div>
    `,
    css: `
      [data-theme="light"] body { background: #f8f9fb; }
      .em-stage {
        width: min(360px, 92vw);
        height: min(330px, 92vh);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        user-select: none;
      }
      #emCanvas { width: 100%; height: 100%; display: block; }
    `,
    js: `
      const emStage = document.getElementById('emCard');
      const canvas = document.getElementById('emCanvas');
      const ctx = canvas.getContext('2d');
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = 360, H = 330;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.scale(dpr, dpr);

      const hoverSp = new FORMA.Spring(0, { stiffness: 190, damping: 20 });
      const btnScale = new FORMA.Spring(1, { stiffness: 360, damping: 20 });
      let clickPulse = 1;
      let boardCount = 0;
      let feedbackTimer = 0;

      function hexToRgb(hex) {
        const clean = (hex || '#0ea5e9').replace('#', '');
        const n = parseInt(clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean, 16);
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      function rrect(x, y, w, h, r) {
        const rr = Math.min(r, w / 2, h / 2);
        ctx.beginPath();
        ctx.moveTo(x + rr, y);
        ctx.arcTo(x + w, y, x + w, y + h, rr);
        ctx.arcTo(x + w, y + h, x, y + h, rr);
        ctx.arcTo(x, y + h, x, y, rr);
        ctx.arcTo(x, y, x + w, y, rr);
        ctx.closePath();
      }

      emStage.addEventListener('pointerenter', () => hoverSp.set(1));
      emStage.addEventListener('pointerleave', () => { hoverSp.set(0); btnScale.set(1); });
      emStage.addEventListener('pointerdown', () => btnScale.set(0.95));
      window.addEventListener('pointerup', () => btnScale.set(1));
      emStage.addEventListener('click', () => {
        boardCount++;
        clickPulse = 0;
        btnScale.impulse(1.8);
        feedbackTimer = 1.6;
      });

      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt, elapsed }) => {
        const amp = Number(FORMA.params.breathAmp) || 1.0;
        const glow = Number(FORMA.params.haloGlow) || 1.0;
        const [ar, ag, ab] = hexToRgb(String(FORMA.params.accent || '#0ea5e9'));
        const isDark = FORMA.theme === 'dark';

        if (feedbackTimer > 0) feedbackTimer = Math.max(0, feedbackTimer - dt);
        const hv = hoverSp.step(dt);
        const bs = btnScale.step(dt);

        const breath = Math.sin(elapsed * 2.2);
        const b01 = breath * 0.5 + 0.5;
        const floatY = breath * 5.2 * amp;

        ctx.clearRect(0, 0, W, H);

        // Tall clean editorial white card
        const cx = W / 2;
        const cardW = 286, cardH = 296;
        const cardX = cx - cardW / 2, cardY = (H - cardH) / 2;

        ctx.save();
        ctx.shadowColor = isDark ? 'rgba(0,0,0,0.48)' : 'rgba(15,23,42,0.065)';
        ctx.shadowBlur = 28;
        ctx.shadowOffsetY = 10;
        rrect(cardX, cardY, cardW, cardH, 22);
        ctx.fillStyle = isDark ? '#141821' : '#ffffff';
        ctx.fill();
        ctx.restore();

        rrect(cardX + 0.5, cardY + 0.5, cardW - 1, cardH - 1, 22);
        ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.10)' : 'rgba(203,213,225,0.45)';
        ctx.lineWidth = 1;
        ctx.stroke();

        // Breathing luminous sky-blue aura behind icon cluster
        const iconY = cardY + 102;
        const auraR = (68 + b01 * 18 * amp + hv * 12);
        const agd = ctx.createRadialGradient(cx, iconY, 4, cx, iconY, auraR);
        agd.addColorStop(0, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + FORMA.clamp((0.34 + b01 * 0.16 + hv * 0.10) * glow, 0, 0.75).toFixed(3) + ')');
        agd.addColorStop(0.45, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.12 * glow).toFixed(3) + ')');
        agd.addColorStop(1, 'rgba(' + ar + ',' + ag + ',' + ab + ',0)');
        ctx.fillStyle = agd;
        ctx.beginPath();
        ctx.arc(cx, iconY, auraR, 0, Math.PI * 2);
        ctx.fill();

        // Click pulse halo ring
        if (clickPulse < 1) {
          clickPulse = Math.min(1, clickPulse + dt * 1.4);
          ctx.beginPath();
          ctx.arc(cx, iconY, 34 + clickPulse * 48, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(' + ar + ',' + ag + ',' + ab + ',' + ((1 - clickPulse) * 0.52).toFixed(3) + ')';
          ctx.lineWidth = 1.6;
          ctx.stroke();
        }

        // Two fanned frosted translucent backing cards
        const fan = (1 + breath * 0.12 * amp) + hv * 0.34;
        for (const side of [-1, 1]) {
          ctx.save();
          ctx.translate(cx + side * 26 * fan, iconY + 4 + floatY * 0.45);
          ctx.rotate(side * (0.20 + hv * 0.10));
          rrect(-25, -25, 50, 50, 13);
          ctx.fillStyle = isDark ? 'rgba(30,41,59,0.72)' : 'rgba(248,250,254,0.88)';
          ctx.fill();
          ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.14)' : 'rgba(186,204,224,0.45)';
          ctx.lineWidth = 1;
          ctx.stroke();

          // Micro wireframe bars on backing cards
          ctx.fillStyle = isDark ? 'rgba(148,163,184,0.22)' : 'rgba(148,163,184,0.24)';
          rrect(-15, -12, 24, 3, 1.5); ctx.fill();
          rrect(-15, -5, 18, 3, 1.5); ctx.fill();
          rrect(-15, 2, 21, 3, 1.5); ctx.fill();
          ctx.restore();
        }

        // Front luminous sky-blue frosted glass sparkle badge
        ctx.save();
        ctx.translate(cx, iconY + floatY);
        const bSc = 1 + breath * 0.03 * amp + hv * 0.05;
        ctx.scale(bSc, bSc);

        ctx.save();
        ctx.shadowColor = 'rgba(' + ar + ',' + ag + ',' + ab + ',0.30)';
        ctx.shadowBlur = 22;
        ctx.shadowOffsetY = 8;
        const bgGrad = ctx.createLinearGradient(-29, -29, 29, 29);
        if (isDark) {
          bgGrad.addColorStop(0, 'rgba(30,52,78,0.95)');
          bgGrad.addColorStop(1, 'rgba(15,28,48,0.95)');
        } else {
          bgGrad.addColorStop(0, 'rgba(255,255,255,0.98)');
          bgGrad.addColorStop(1, 'rgba(219,240,255,0.96)');
        }
        rrect(-29, -29, 58, 58, 16);
        ctx.fillStyle = bgGrad;
        ctx.fill();
        ctx.restore();

        rrect(-28.5, -28.5, 57, 57, 15.5);
        ctx.strokeStyle = 'rgba(' + ar + ',' + ag + ',' + ab + ',0.36)';
        ctx.lineWidth = 1.15;
        ctx.stroke();

        // Crisp 4-point sparkle glyph
        ctx.beginPath();
        ctx.moveTo(0, -11);
        ctx.quadraticCurveTo(1.6, -1.6, 11, 0);
        ctx.quadraticCurveTo(1.6, 1.6, 0, 11);
        ctx.quadraticCurveTo(-1.6, 1.6, -11, 0);
        ctx.quadraticCurveTo(-1.6, -1.6, 0, -11);
        ctx.closePath();
        ctx.fillStyle = 'rgba(' + ar + ',' + ag + ',' + ab + ',0.20)';
        ctx.fill();
        ctx.strokeStyle = 'rgb(' + ar + ',' + ag + ',' + ab + ')';
        ctx.lineWidth = 1.95;
        ctx.lineJoin = 'round';
        ctx.stroke();
        ctx.restore();

        // Crisp typography
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
        ctx.font = '680 15.5px -apple-system, BlinkMacSystemFont, "SF Pro Display", Inter, sans-serif';
        ctx.fillText(feedbackTimer > 0 ? 'Board #' + boardCount + ' Created' : 'No Collections Yet', cx, cardY + 186);

        ctx.fillStyle = isDark ? 'rgba(203,213,225,0.68)' : '#64748b';
        ctx.font = '450 11.5px -apple-system, BlinkMacSystemFont, "SF Pro Text", Inter, sans-serif';
        ctx.fillText('Create your first curated motion board.', cx, cardY + 208);

        // Sleek obsidian pill CTA button "+ New Board"
        ctx.save();
        const btnY = cardY + 248;
        ctx.translate(cx, btnY - hv * 1.5);
        ctx.scale(bs + hv * 0.025, bs + hv * 0.025);
        ctx.shadowColor = isDark ? 'rgba(255,255,255,0.16)' : 'rgba(15,23,42,0.22)';
        ctx.shadowBlur = 16;
        ctx.shadowOffsetY = 6;
        rrect(-56, -17, 112, 34, 17);
        ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.shadowOffsetY = 0;

        ctx.fillStyle = isDark ? '#0f172a' : '#ffffff';
        ctx.font = '600 11.5px -apple-system, BlinkMacSystemFont, "SF Pro Text", Inter, sans-serif';
        ctx.fillText(feedbackTimer > 0 ? '✓ Opened' : '+ New Board', 0, 0.5);
        ctx.restore();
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
      [data-theme="dark"] body { background: #050608; }
      .chip-stage {
        width: min(520px, 96vw);
        height: min(350px, 92vh);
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
      const W = 520, H = 350;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.scale(dpr, dpr);

      const cx = W / 2, cy = H / 2;
      const die = 48; // 96x96 processor die

      const traces = [];
      const pins = [];
      function addTrace(pts, pinPos) {
        let total = 0;
        const segs = [];
        for (let i = 0; i < pts.length - 1; i++) {
          const len = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
          segs.push({ x0: pts[i][0], y0: pts[i][1], x1: pts[i + 1][0], y1: pts[i + 1][1], len, acc: total });
          total += len;
        }
        traces.push({ pts, segs, total, end: pts[pts.length - 1], seed: traces.length * 0.37 });
        pins.push(pinPos);
      }

      // Left & Right 7-channel 45-degree chamfered PCB buses
      const sideOff = [-33, -22, -11, 0, 11, 22, 33];
      const sideSpread = [-108, -72, -36, 0, 36, 72, 108];
      const sideReach = [184, 206, 224, 236, 224, 206, 184];
      for (const side of [-1, 1]) {
        for (let i = 0; i < sideOff.length; i++) {
          const y0 = cy + sideOff[i];
          const y1 = cy + sideSpread[i];
          const xStart = cx + side * die;
          const xBend1 = cx + side * (die + 22 + Math.abs(3 - i) * 7);
          const dy = Math.abs(y1 - y0);
          const xBend2 = xBend1 + side * dy;
          const xEnd = cx + side * sideReach[i];
          if (dy < 1) addTrace([[xStart, y0], [xEnd, y0]], [xStart, y0]);
          else addTrace([[xStart, y0], [xBend1, y0], [xBend2, y1], [xEnd, y1]], [xStart, y0]);
        }
      }

      // Top & Bottom 7-channel 45-degree chamfered PCB buses (sleek horizontal-oval envelope)
      const tbOff = [-30, -20, -10, 0, 10, 20, 30];
      const tbSpread = [-102, -68, -34, 0, 34, 68, 102];
      const tbReach = [110, 122, 130, 134, 130, 122, 110];
      for (const side of [-1, 1]) {
        for (let i = 0; i < tbOff.length; i++) {
          const x0 = cx + tbOff[i];
          const x1 = cx + tbSpread[i];
          const yStart = cy + side * die;
          const yBend1 = cy + side * (die + 16 + Math.abs(3 - i) * 5);
          const dx = Math.abs(x1 - x0);
          const yBend2 = yBend1 + side * dx;
          const yEnd = cy + side * tbReach[i];
          if (dx < 1) addTrace([[x0, yStart], [x0, yEnd]], [x0, yStart]);
          else addTrace([[x0, yStart], [x0, yBend1], [x1, yBend2], [x1, yEnd]], [x0, yStart]);
        }
      }

      const hoverSp = new FORMA.Spring(0, { stiffness: 180, damping: 20 });
      let surgeActive = false;
      let surgeT = 0;
      let idleClock = 0.4;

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

      chipStage.addEventListener('pointerenter', () => hoverSp.set(1));
      chipStage.addEventListener('pointerleave', () => hoverSp.set(0));
      chipStage.addEventListener('click', () => {
        surgeActive = true;
        surgeT = 0.01;
      });

      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt, elapsed }) => {
        const spd = Number(FORMA.params.waveSpeed) || 1.0;
        const glow = Number(FORMA.params.glowBoost) || 1.0;
        const [r, g, b] = hexToRgb(String(FORMA.params.accent || '#38bdf8'));
        const isDark = FORMA.theme === 'dark';

        const hv = FORMA.clamp(hoverSp.step(dt), 0, 1);
        idleClock = (idleClock + dt * spd * 0.45) % 1;

        if (surgeActive) {
          surgeT += dt * spd * 1.15;
          if (surgeT > 1.85) {
            surgeActive = false;
            surgeT = 0;
          }
        }

        const surgeWave = surgeActive ? FORMA.clamp(surgeT / 0.85, 0, 1) : 0;
        const surgeHold = surgeActive ? (surgeT < 1.25 ? 1 : 1 - FORMA.clamp((surgeT - 1.25) / 0.6, 0, 1)) : 0;
        const breath = 0.55 + Math.sin(elapsed * 2.2) * 0.2;
        const diePower = Math.min(1.4, breath + hv * 0.55 + surgeHold * 0.65);

        ctx.clearRect(0, 0, W, H);

        // Deep-space radial chip energy bloom
        const amb = ctx.createRadialGradient(cx, cy, 18, cx, cy, 225);
        amb.addColorStop(0, 'rgba(' + r + ',' + g + ',' + b + ',' + (0.16 * diePower * glow).toFixed(3) + ')');
        amb.addColorStop(0.45, 'rgba(30,90,210,' + ((0.04 + hv * 0.06 + surgeHold * 0.10) * glow).toFixed(3) + ')');
        amb.addColorStop(1, 'rgba(' + r + ',' + g + ',' + b + ',0)');
        ctx.fillStyle = amb;
        ctx.beginPath();
        ctx.arc(cx, cy, 225, 0, Math.PI * 2);
        ctx.fill();

        // Draw all 28 PCB traces + hover/click electrical surges + terminal vias
        for (let i = 0; i < traces.length; i++) {
          const tr = traces[i];

          // Base dormant etched copper-slate PCB trace
          ctx.beginPath();
          ctx.moveTo(tr.pts[0][0], tr.pts[0][1]);
          for (let k = 1; k < tr.pts.length; k++) ctx.lineTo(tr.pts[k][0], tr.pts[k][1]);
          ctx.strokeStyle = isDark
            ? 'rgba(130,185,250,' + (0.13 + hv * 0.12 + surgeHold * 0.28).toFixed(3) + ')'
            : 'rgba(15,23,42,0.14)';
          ctx.lineWidth = 1.05 + surgeHold * 0.45;
          ctx.lineJoin = 'round';
          ctx.stroke();

          // Continuous subtle idle / bright hover traveling signal pulse
          const pFrac = (idleClock + (i % 7) * 0.14) % 1;
          const hoverPulseAlpha = (0.18 + hv * 0.72) * (1 - pFrac * 0.35);
          if (hoverPulseAlpha > 0.05) {
            const t0 = Math.max(0, pFrac - (0.16 + hv * 0.22));
            const steps = 10;
            for (let s = 0; s < steps; s++) {
              const u = (s + 1) / steps;
              const f0 = t0 + (s / steps) * (pFrac - t0);
              const f1 = t0 + u * (pFrac - t0);
              const [x0, y0] = sampleTrace(tr, f0);
              const [x1, y1] = sampleTrace(tr, f1);
              ctx.beginPath();
              ctx.moveTo(x0, y0);
              ctx.lineTo(x1, y1);
              ctx.strokeStyle = 'rgba(' + Math.round(r + (255 - r) * u * 0.7) + ',' + Math.round(g + (255 - g) * u * 0.7) + ',255,' + (u * hoverPulseAlpha).toFixed(3) + ')';
              ctx.lineWidth = 1.1 + u * (0.9 + hv * 1.1);
              ctx.lineCap = 'round';
              ctx.stroke();
            }
          }

          // Click-triggered full-matrix high-voltage boot cascade
          if (surgeHold > 0.02 && surgeWave > 0.01) {
            const tailStart = Math.max(0, surgeWave - 0.85);
            const steps = 16;
            for (let s = 0; s < steps; s++) {
              const u = (s + 1) / steps;
              const f0 = tailStart + (s / steps) * (surgeWave - tailStart);
              const f1 = tailStart + u * (surgeWave - tailStart);
              const [x0, y0] = sampleTrace(tr, f0);
              const [x1, y1] = sampleTrace(tr, f1);
              ctx.beginPath();
              ctx.moveTo(x0, y0);
              ctx.lineTo(x1, y1);
              ctx.strokeStyle = 'rgba(' + Math.round(r + (255 - r) * Math.pow(u, 1.2)) + ',' + Math.round(g + (255 - g) * Math.pow(u, 1.2)) + ',255,' + (Math.pow(u, 0.9) * 0.96 * surgeHold).toFixed(3) + ')';
              ctx.lineWidth = 1.4 + u * 2.0;
              ctx.lineCap = 'round';
              ctx.stroke();
            }
          }

          // Terminal circular via pad
          const [ex, ey] = tr.end;
          const padLit = Math.min(1, hv * 0.45 + (surgeWave > 0.82 ? surgeHold : 0));
          if (padLit > 0.05) {
            const pg = ctx.createRadialGradient(ex, ey, 0.5, ex, ey, 9 * glow);
            pg.addColorStop(0, 'rgba(255,255,255,' + (0.95 * padLit).toFixed(3) + ')');
            pg.addColorStop(0.45, 'rgba(' + r + ',' + g + ',' + b + ',' + (0.55 * padLit).toFixed(3) + ')');
            pg.addColorStop(1, 'rgba(' + r + ',' + g + ',' + b + ',0)');
            ctx.fillStyle = pg;
            ctx.beginPath();
            ctx.arc(ex, ey, 9 * glow, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.beginPath();
          ctx.arc(ex, ey, 2.3, 0, Math.PI * 2);
          ctx.fillStyle = padLit > 0.12
            ? 'rgba(224,242,254,' + (0.42 + padLit * 0.58).toFixed(3) + ')'
            : (isDark ? 'rgba(130,185,250,0.22)' : 'rgba(15,23,42,0.22)');
          ctx.fill();
        }

        // Center silicon processor die
        ctx.save();
        ctx.shadowColor = 'rgba(' + r + ',' + g + ',' + b + ',' + (0.65 * diePower * glow).toFixed(3) + ')';
        ctx.shadowBlur = (14 + 22 * diePower) * glow;
        ctx.beginPath();
        ctx.roundRect(cx - die, cy - die, die * 2, die * 2, 15);
        const dieGrad = ctx.createLinearGradient(cx - die, cy - die, cx + die, cy + die);
        dieGrad.addColorStop(0, '#182438');
        dieGrad.addColorStop(0.5, '#0a101c');
        dieGrad.addColorStop(1, '#111b2e');
        ctx.fillStyle = dieGrad;
        ctx.fill();
        ctx.restore();

        // Luminous die perimeter border
        ctx.beginPath();
        ctx.roundRect(cx - die, cy - die, die * 2, die * 2, 15);
        ctx.strokeStyle = 'rgba(' + Math.min(255, r + 65) + ',' + Math.min(255, g + 50) + ',255,' + Math.min(1, 0.34 + diePower * 0.52).toFixed(3) + ')';
        ctx.lineWidth = 1.65;
        ctx.stroke();

        // Inner etched silicon frame
        ctx.beginPath();
        ctx.roundRect(cx - die + 8, cy - die + 8, (die - 8) * 2, (die - 8) * 2, 9);
        ctx.strokeStyle = 'rgba(' + r + ',' + g + ',' + b + ',' + (0.16 + diePower * 0.22).toFixed(3) + ')';
        ctx.lineWidth = 0.95;
        ctx.stroke();

        // Perimeter glowing contact pin LEDs (ignite brightly on hover & click surge!)
        const pinGlow = Math.min(1, hv * 0.95 + surgeHold * 1.0);
        if (pinGlow > 0.04) {
          for (let i = 0; i < pins.length; i++) {
            const [px, py] = pins[i];
            const lg = ctx.createRadialGradient(px, py, 0.4, px, py, 8.5);
            lg.addColorStop(0, 'rgba(255,255,255,' + (0.95 * pinGlow).toFixed(3) + ')');
            lg.addColorStop(0.42, 'rgba(' + r + ',' + g + ',' + b + ',' + (0.65 * pinGlow).toFixed(3) + ')');
            lg.addColorStop(1, 'rgba(' + r + ',' + g + ',' + b + ',0)');
            ctx.fillStyle = lg;
            ctx.beginPath();
            ctx.arc(px, py, 8.5, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(px, py, 1.8, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        // Crisp die typography
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = 'rgba(241,245,249,' + Math.min(1, 0.62 + diePower * 0.38).toFixed(3) + ')';
        ctx.font = '700 12px ui-monospace, SFMono-Regular, Menlo, monospace';
        ctx.fillText('CORE · M4', cx, cy - 6);

        ctx.fillStyle = 'rgba(' + Math.min(255, r + 65) + ',' + Math.min(255, g + 50) + ',255,' + Math.min(1, 0.42 + diePower * 0.5).toFixed(3) + ')';
        ctx.font = '600 7.5px ui-monospace, SFMono-Regular, Menlo, monospace';
        ctx.fillText(surgeHold > 0.25 ? 'MATRIX ONLINE' : (hv > 0.4 ? 'BUS ARMED' : 'BOOTING MATRIX'), cx, cy + 10);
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
    summaryZh: '冷灰技术网格舞台上的液态拖放上传区：悬停移入时四边呈磁性凹陷吸附形变并泛起水波，点击吞噬文件展开实时蓝色进度条。',
    summaryEn: 'Technical blueprint dropzone warping concavely with magnetic surface tension on hover and absorbing the file into a live blue upload progress bar on click.',
    tags: ['拖拽传输', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'magnetPull', labelZh: '磁力凹陷', labelEn: 'Magnet Warp', type: 'range', defaultValue: 22, min: 8, max: 32, step: 2, unit: 'px' },
      { key: 'cycleSec', labelZh: '上传时长', labelEn: 'Upload Speed', type: 'range', defaultValue: 2.8, min: 1.4, max: 5.0, step: 0.2, unit: 's' },
      { key: 'accent', labelZh: '吸附光色', labelEn: 'Zone Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="dz-stage" id="dzStage">
        <canvas id="dzCanvas"></canvas>
      </div>
    `,
    css: `
      [data-theme="light"] body { background: #f8f9fb; }
      .dz-stage {
        position: relative;
        width: min(460px, 96vw);
        height: min(310px, 92vh);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        user-select: none;
        touch-action: none;
      }
      #dzCanvas { width: 100%; height: 100%; display: block; }
    `,
    js: `
      const stageEl = document.getElementById('dzStage');
      const canvas = document.getElementById('dzCanvas');
      const ctx = canvas.getContext('2d');
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = 460, H = 310;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.scale(dpr, dpr);

      const boxW = 356, boxH = 204;
      const boxX = (W - boxW) / 2;
      const boxY = (H - boxH) / 2 + 4;

      const fx = new FORMA.Spring(-122, { stiffness: 185, damping: 21 });
      const fy = new FORMA.Spring(-78, { stiffness: 185, damping: 21 });
      const fRot = new FORMA.Spring(-7.5, { stiffness: 185, damping: 21 });
      const fScale = new FORMA.Spring(1, { stiffness: 220, damping: 21 });
      const warpSp = new FORMA.Spring(0, { stiffness: 170, damping: 16 });
      const washSp = new FORMA.Spring(0, { stiffness: 180, damping: 22 });

      // mode: 'idle' | 'lock' | 'upload' | 'done'
      let mode = 'idle';
      let hovered = false;
      let dragging = false;
      let uploadPct = 0;
      let doneTimer = 0;
      let rippleT = 0;

      function hexToRgb(hex) {
        const clean = (hex || '#38bdf8').replace('#', '');
        const n = parseInt(clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean, 16);
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      function rrect(x, y, w, h, r) {
        const rr = Math.min(r, w / 2, h / 2);
        ctx.beginPath();
        ctx.moveTo(x + rr, y);
        ctx.arcTo(x + w, y, x + w, y + h, rr);
        ctx.arcTo(x + w, y + h, x, y + h, rr);
        ctx.arcTo(x, y + h, x, y, rr);
        ctx.arcTo(x, y, x + w, y, rr);
        ctx.closePath();
      }

      function buildDropzonePath(w) {
        const r = 20;
        const x0 = boxX, y0 = boxY, x1 = boxX + boxW, y1 = boxY + boxH;
        const mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
        ctx.beginPath();
        ctx.moveTo(x0 + r, y0);
        ctx.quadraticCurveTo(mx, y0 + w * 0.92, x1 - r, y0);
        ctx.quadraticCurveTo(x1, y0, x1, y0 + r);
        ctx.quadraticCurveTo(x1 - w * 0.72, my, x1, y1 - r);
        ctx.quadraticCurveTo(x1, y1, x1 - r, y1);
        ctx.quadraticCurveTo(mx, y1 - w * 0.92, x0 + r, y1);
        ctx.quadraticCurveTo(x0, y1, x0, y1 - r);
        ctx.quadraticCurveTo(x0 + w * 0.72, my, x0, y0 + r);
        ctx.quadraticCurveTo(x0, y0, x0 + r, y0);
        ctx.closePath();
      }

      function enterLock() {
        mode = 'lock';
        const pull = Number(FORMA.params.magnetPull) || 22;
        fx.set(0);
        fy.set(-22);
        fRot.set(-1.5);
        fScale.set(0.96);
        warpSp.set(pull);
        washSp.set(1);
      }

      function startUpload() {
        mode = 'upload';
        uploadPct = 9;
        fx.set(0);
        fy.set(0);
        fRot.set(0);
        fScale.set(0.01);
        warpSp.set(0);
        washSp.set(1);
      }

      function resetIdle() {
        mode = 'idle';
        fx.set(-122);
        fy.set(-78);
        fRot.set(-7.5);
        fScale.set(1);
        warpSp.set(0);
        washSp.set(0);
      }

      stageEl.addEventListener('pointerenter', () => {
        hovered = true;
        if (mode === 'idle') enterLock();
      });
      stageEl.addEventListener('pointerleave', () => {
        hovered = false;
        dragging = false;
        if (mode === 'lock') resetIdle();
      });
      stageEl.addEventListener('pointerdown', (e) => {
        dragging = true;
        const rect = stageEl.getBoundingClientRect();
        const px = ((e.clientX - rect.left) / rect.width) * W - W / 2;
        const py = ((e.clientY - rect.top) / rect.height) * H - H / 2;
        if (mode === 'idle' || mode === 'lock') {
          fx.set(FORMA.clamp(px, -145, 145));
          fy.set(FORMA.clamp(py, -90, 90));
        }
      });
      stageEl.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const rect = stageEl.getBoundingClientRect();
        const px = ((e.clientX - rect.left) / rect.width) * W - W / 2;
        const py = ((e.clientY - rect.top) / rect.height) * H - H / 2;
        fx.set(FORMA.clamp(px, -145, 145));
        fy.set(FORMA.clamp(py, -90, 90));
        fRot.set(FORMA.clamp(px * 0.06, -9, 9));
        if (Math.hypot(px, py) < 115) {
          mode = 'lock';
          warpSp.set(Number(FORMA.params.magnetPull) || 22);
          washSp.set(1);
        }
      });
      window.addEventListener('pointerup', () => {
        if (!dragging) return;
        dragging = false;
        if (mode === 'lock' || mode === 'idle') startUpload();
      });
      stageEl.addEventListener('click', () => {
        if (mode === 'done') resetIdle();
        else if (mode !== 'upload') startUpload();
      });

      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt, elapsed }) => {
        const isDark = FORMA.theme === 'dark';
        const [ar, ag, ab] = hexToRgb(String(FORMA.params.accent || '#38bdf8'));
        const upSec = Number(FORMA.params.cycleSec) || 2.8;

        if (mode === 'idle' && !hovered && !dragging) {
          // Gentle calm idle hover of floating motion.html card in upper-left
          fx.set(-116 + Math.sin(elapsed * 1.15) * 14);
          fy.set(-74 + Math.cos(elapsed * 1.35) * 8);
          fRot.set(-7 + Math.sin(elapsed * 1.1) * 2.2);
          fScale.set(1);
          warpSp.set(0);
          washSp.set(0);
        } else if (mode === 'upload') {
          uploadPct += (dt / upSec) * 100;
          if (uploadPct >= 100) {
            uploadPct = 100;
            mode = 'done';
            doneTimer = 1.6;
          }
        } else if (mode === 'done') {
          doneTimer -= dt;
          if (doneTimer <= 0) {
            if (hovered) enterLock();
            else resetIdle();
          }
        }

        rippleT = (rippleT + dt * 0.72) % 1;
        const x = fx.step(dt);
        const y = fy.step(dt);
        const rot = fRot.step(dt);
        const sc = fScale.step(dt);
        const w = warpSp.step(dt);
        const wash = FORMA.clamp(washSp.step(dt), 0, 1);

        ctx.clearRect(0, 0, W, H);

        // Subtle technical blueprint micro-grid
        ctx.save();
        ctx.strokeStyle = isDark ? 'rgba(148,163,184,0.06)' : 'rgba(148,163,184,0.09)';
        ctx.lineWidth = 1;
        const step = 18;
        for (let gx = 10; gx < W; gx += step) {
          ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, H); ctx.stroke();
        }
        for (let gy = 10; gy < H; gy += step) {
          ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke();
        }
        ctx.restore();

        // Dropzone card fill + magnetic cyan liquid wash
        const cx = boxX + boxW / 2;
        const cy = boxY + boxH / 2;

        ctx.save();
        ctx.shadowColor = wash > 0.2
          ? 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.22 * wash).toFixed(3) + ')'
          : (isDark ? 'rgba(0,0,0,0.45)' : 'rgba(15,23,42,0.05)');
        ctx.shadowBlur = 24;
        ctx.shadowOffsetY = 8;
        buildDropzonePath(w);
        ctx.fillStyle = isDark ? '#131823' : '#ffffff';
        ctx.fill();
        ctx.restore();

        if (wash > 0.01) {
          ctx.save();
          buildDropzonePath(w);
          ctx.clip();
          const wg = ctx.createRadialGradient(cx, cy - 8, 8, cx, cy, 210);
          wg.addColorStop(0, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.34 * wash).toFixed(3) + ')');
          wg.addColorStop(0.55, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.12 * wash).toFixed(3) + ')');
          wg.addColorStop(1, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.03 * wash).toFixed(3) + ')');
          ctx.fillStyle = wg;
          ctx.fillRect(boxX, boxY, boxW, boxH);

          // Concentric magnetic absorption ripple rings inside concave lock
          if (mode === 'lock') {
            for (let k = 0; k < 2; k++) {
              const rp = (rippleT + k * 0.5) % 1;
              const rr = 34 + rp * 76;
              ctx.beginPath();
              ctx.arc(cx, cy - 12, rr, 0, Math.PI * 2);
              ctx.strokeStyle = 'rgba(' + ar + ',' + ag + ',' + ab + ',' + ((1 - rp) * 0.42).toFixed(3) + ')';
              ctx.lineWidth = 1.3;
              ctx.stroke();
            }
          }
          ctx.restore();
        }

        // Dropzone border (dashed in idle, glowing solid azure in lock/upload/done)
        ctx.save();
        buildDropzonePath(w);
        if (mode === 'idle') {
          ctx.setLineDash([6, 5]);
          ctx.strokeStyle = isDark ? 'rgba(148,163,184,0.34)' : 'rgba(148,163,184,0.48)';
          ctx.lineWidth = 1.5;
        } else {
          ctx.strokeStyle = 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.72 + wash * 0.25).toFixed(3) + ')';
          ctx.lineWidth = 1.75;
        }
        ctx.stroke();
        ctx.restore();

        // Dropzone inner UI content
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        if (mode === 'idle') {
          // Upload circle badge
          ctx.beginPath();
          ctx.arc(cx, cy - 26, 17, 0, Math.PI * 2);
          ctx.fillStyle = isDark ? 'rgba(56,189,248,0.14)' : 'rgba(56,189,248,0.10)';
          ctx.fill();
          ctx.strokeStyle = 'rgba(' + ar + ',' + ag + ',' + ab + ',0.28)';
          ctx.lineWidth = 1;
          ctx.stroke();

          ctx.strokeStyle = '#0284c7';
          ctx.lineWidth = 1.9;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.beginPath();
          ctx.moveTo(cx, cy - 21); ctx.lineTo(cx, cy - 31);
          ctx.moveTo(cx - 4, cy - 27); ctx.lineTo(cx, cy - 31); ctx.lineTo(cx + 4, cy - 27);
          ctx.moveTo(cx - 6, cy - 19); ctx.lineTo(cx + 6, cy - 19);
          ctx.stroke();

          ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
          ctx.font = '650 14px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          ctx.fillText('Drop preview.html here', cx, cy + 8);

          ctx.fillStyle = isDark ? 'rgba(203,213,225,0.58)' : '#94a3b8';
          ctx.font = '500 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
          ctx.fillText('HTML · GLSL · SVG · UP TO 25 MB', cx, cy + 29);
        } else if (mode === 'lock') {
          ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
          ctx.font = '650 14px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          ctx.fillText('Release to absorb file', cx, cy + 24);

          ctx.fillStyle = '#0284c7';
          ctx.font = '600 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
          ctx.fillText('MAGNETIC LOCK · READY', cx, cy + 44);
        } else if (mode === 'upload') {
          // Upload circle badge
          ctx.beginPath();
          ctx.arc(cx, cy - 30, 17, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(' + ar + ',' + ag + ',' + ab + ',0.16)';
          ctx.fill();
          ctx.strokeStyle = '#0284c7';
          ctx.lineWidth = 1.9;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(cx, cy - 25); ctx.lineTo(cx, cy - 35);
          ctx.moveTo(cx - 4, cy - 31); ctx.lineTo(cx, cy - 35); ctx.lineTo(cx + 4, cy - 31);
          ctx.stroke();

          ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
          ctx.font = '650 14px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          ctx.fillText('Uploading motion.html...', cx, cy + 2);

          // Live blue progress bar
          const bw = 188, bh = 5;
          rrect(cx - bw / 2, cy + 20, bw, bh, 2.5);
          ctx.fillStyle = isDark ? 'rgba(148,163,184,0.22)' : 'rgba(148,163,184,0.24)';
          ctx.fill();

          const pct = Math.round(FORMA.clamp(uploadPct, 0, 100));
          const fw = Math.max(8, (bw * pct) / 100);
          rrect(cx - bw / 2, cy + 20, fw, bh, 2.5);
          const bg = ctx.createLinearGradient(cx - bw / 2, 0, cx + bw / 2, 0);
          bg.addColorStop(0, '#0284c7');
          bg.addColorStop(1, 'rgb(' + ar + ',' + ag + ',' + ab + ')');
          ctx.fillStyle = bg;
          ctx.fill();

          ctx.fillStyle = isDark ? 'rgba(203,213,225,0.68)' : '#64748b';
          ctx.font = '500 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
          ctx.fillText(((18.4 * pct) / 100).toFixed(1) + ' / 18.4 KB · ' + pct + '%', cx, cy + 39);
        } else {
          ctx.beginPath();
          ctx.arc(cx, cy - 26, 18, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(' + ar + ',' + ag + ',' + ab + ',0.18)';
          ctx.fill();
          ctx.strokeStyle = '#0284c7';
          ctx.lineWidth = 2.2;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.beginPath();
          ctx.moveTo(cx - 5.5, cy - 26); ctx.lineTo(cx - 1.5, cy - 22); ctx.lineTo(cx + 6, cy - 30.5);
          ctx.stroke();

          ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
          ctx.font = '680 14.5px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          ctx.fillText('Uploaded ✓', cx, cy + 8);

          rrect(cx - 64, cy + 22, 128, 22, 11);
          ctx.fillStyle = 'rgba(' + ar + ',' + ag + ',' + ab + ',0.12)';
          ctx.fill();
          ctx.fillStyle = '#0284c7';
          ctx.font = '600 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
          ctx.fillText('motion.html · 18.4 KB', cx, cy + 33);
        }

        // Floating draggable motion.html file pill card
        const fileAlpha = FORMA.clamp((sc - 0.08) * 1.35, 0, 1);
        if (fileAlpha > 0.01) {
          ctx.save();
          ctx.globalAlpha = fileAlpha;
          ctx.translate(W / 2 + x, H / 2 + y);
          ctx.rotate((rot * Math.PI) / 180);
          ctx.scale(sc, sc);

          const fw = 138, fh = 46;
          ctx.save();
          ctx.shadowColor = mode === 'lock'
            ? 'rgba(' + ar + ',' + ag + ',' + ab + ',0.32)'
            : 'rgba(15,23,42,0.12)';
          ctx.shadowBlur = 20;
          ctx.shadowOffsetY = 8;
          rrect(-fw / 2, -fh / 2, fw, fh, 13);
          ctx.fillStyle = isDark ? 'rgba(24,30,42,0.96)' : 'rgba(255,255,255,0.97)';
          ctx.fill();
          ctx.restore();

          rrect(-fw / 2, -fh / 2, fw, fh, 13);
          ctx.strokeStyle = mode === 'lock'
            ? 'rgba(' + ar + ',' + ag + ',' + ab + ',0.68)'
            : (isDark ? 'rgba(255,255,255,0.14)' : 'rgba(148,163,184,0.32)');
          ctx.lineWidth = 1.2;
          ctx.stroke();

          // Document icon square
          rrect(-fw / 2 + 10, -13, 26, 26, 8);
          ctx.fillStyle = 'rgba(' + ar + ',' + ag + ',' + ab + ',0.16)';
          ctx.fill();
          ctx.strokeStyle = '#0284c7';
          ctx.lineWidth = 1.4;
          rrect(-fw / 2 + 17, -7, 12, 14, 2);
          ctx.stroke();

          ctx.textAlign = 'left';
          ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
          ctx.font = '650 11.5px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          ctx.fillText('motion.html', -fw / 2 + 44, -4);

          ctx.fillStyle = isDark ? 'rgba(203,213,225,0.6)' : '#64748b';
          ctx.font = '500 8.5px ui-monospace, SFMono-Regular, Menlo, monospace';
          ctx.fillText('18.4 KB · UTF-8', -fw / 2 + 44, 10);

          ctx.restore();
        }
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
        <canvas id="pcCanvas"></canvas>
      </div>
    `,
    css: `
      [data-theme="dark"] body { background: #050608; }
      .pc-stage {
        position: relative;
        width: min(520px, 96vw);
        height: min(320px, 90vh);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        user-select: none;
      }
      #pcCanvas {
        width: 100%;
        height: 100%;
        display: block;
      }
    `,
    js: `
      const stageEl = document.getElementById('pcStage');
      const canvas = document.getElementById('pcCanvas');
      const ctx = canvas.getContext('2d');

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = 520, H = 320;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.scale(dpr, dpr);

      const hoverSp = new FORMA.Spring(0, { stiffness: 170, damping: 20 });
      const burstSp = new FORMA.Spring(0, { stiffness: 200, damping: 16 });
      const particles = Array.from({ length: 130 }, (_, i) => ({
        t: i / 130,
        off: Math.sin(i * 19.3) * 6.5,
        size: 1.0 + (i % 4) * 0.58,
        spd: 0.72 + (i % 7) * 0.1
      }));

      function hexToRgb(hex) {
        const clean = (hex || '#38bdf8').replace('#', '');
        const n = parseInt(clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean, 16);
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      function rrect(x, y, w, h, r) {
        const rr = Math.min(r, w / 2, h / 2);
        ctx.beginPath();
        ctx.moveTo(x + rr, y);
        ctx.arcTo(x + w, y, x + w, y + h, rr);
        ctx.arcTo(x + w, y + h, x, y + h, rr);
        ctx.arcTo(x, y + h, x, y, rr);
        ctx.arcTo(x, y, x + w, y, rr);
        ctx.closePath();
      }

      function streamPt(t, phase, yOff) {
        const x0 = 148, x1 = 356;
        const x = x0 + (x1 - x0) * t;
        const env = Math.sin(t * Math.PI);
        const sWave = Math.sin(t * Math.PI * 2 - phase * 0.8) * 10.5 * env;
        const y = H / 2 + 8 + sWave + yOff * (0.28 + 0.72 * env);
        return { x, y };
      }

      stageEl.addEventListener('pointerenter', () => hoverSp.set(1));
      stageEl.addEventListener('pointerleave', () => hoverSp.set(0));
      stageEl.addEventListener('click', () => { burstSp.impulse(4.2); });
      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt, elapsed }) => {
        const hv = FORMA.clamp(hoverSp.step(dt), 0, 1);
        const burst = Math.max(0, burstSp.step(dt));
        const flow = (Number(FORMA.params.flowSpeed) || 1.15) * (1 + hv * 0.95 + burst * 0.55);
        const count = Math.round(Number(FORMA.params.density) || 64);
        const [r, g, b] = hexToRgb(String(FORMA.params.accent || '#38bdf8'));

        ctx.clearRect(0, 0, W, H);

        // Subtle technical blueprint micro-grid
        ctx.save();
        ctx.strokeStyle = 'rgba(' + r + ',' + g + ',' + b + ',0.045)';
        ctx.lineWidth = 1;
        for (let gx = 10; gx < W; gx += 22) {
          ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, H); ctx.stroke();
        }
        for (let gy = 10; gy < H; gy += 22) {
          ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke();
        }
        ctx.restore();

        // Ambient luminous blue glow along central conduit
        const amb = ctx.createRadialGradient(252, H / 2 + 8, 12, 252, H / 2 + 8, 155);
        amb.addColorStop(0, 'rgba(' + r + ',' + g + ',' + b + ',' + (0.24 + hv * 0.16 + burst * 0.08).toFixed(3) + ')');
        amb.addColorStop(0.55, 'rgba(30,90,210,' + (0.07 + hv * 0.07).toFixed(3) + ')');
        amb.addColorStop(1, 'rgba(' + r + ',' + g + ',' + b + ',0)');
        ctx.fillStyle = amb;
        ctx.beginPath();
        ctx.arc(252, H / 2 + 8, 155, 0, Math.PI * 2);
        ctx.fill();

        // S-curve glowing conduit beam
        ctx.beginPath();
        for (let i = 0; i <= 64; i++) {
          const p = streamPt(i / 64, elapsed, 0);
          if (i === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.strokeStyle = 'rgba(' + r + ',' + g + ',' + b + ',' + (0.24 + hv * 0.18).toFixed(3) + ')';
        ctx.lineWidth = 12 + hv * 5;
        ctx.lineCap = 'round';
        ctx.stroke();

        ctx.strokeStyle = 'rgba(' + Math.min(255, r + 75) + ',' + Math.min(255, g + 60) + ',255,' + (0.68 + hv * 0.25).toFixed(3) + ')';
        ctx.lineWidth = 2.2 + hv * 1.1;
        ctx.stroke();

        // High-density sparkling data stream particles
        const activeCount = Math.min(particles.length, Math.round(count * (1 + hv * 0.45)));
        for (let i = 0; i < activeCount; i++) {
          const p = particles[i];
          p.t = (p.t + dt * 0.54 * flow * p.spd) % 1;
          const pt = streamPt(p.t, elapsed, p.off * (1 - hv * 0.25));
          const prev = streamPt(Math.max(0, p.t - (0.055 + hv * 0.035)), elapsed, p.off * (1 - hv * 0.25));
          const fade = Math.sin(p.t * Math.PI);

          ctx.beginPath();
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(pt.x, pt.y);
          ctx.strokeStyle = 'rgba(' + r + ',' + g + ',' + b + ',' + (fade * (0.85 + hv * 0.15)).toFixed(3) + ')';
          ctx.lineWidth = p.size * (1 + hv * 0.25);
          ctx.lineCap = 'round';
          ctx.stroke();

          ctx.fillStyle = 'rgba(255,255,255,' + (fade * 0.98).toFixed(3) + ')';
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, p.size * 0.58, 0, Math.PI * 2);
          ctx.fill();
        }

        // Dynamic telemetry numbers (calm ~38 MB/s & ~81% idle -> overdrive ~69 MB/s & ~94% hover)
        const basePct = 77 + (Math.sin(elapsed * 0.9) * 0.5 + 0.5) * 9;
        const pct = Math.min(99, basePct + hv * 12 + burst * 2);
        const ipct = Math.round(pct);
        const mb = (33.8 + (basePct - 77) * 0.72 + hv * 31.5 + burst * 6.4).toFixed(1);

        // Top floating telemetry pill
        const pillW = 148, pillH = 26, pillX = 252 - pillW / 2, pillY = 64;
        rrect(pillX, pillY, pillW, pillH, 13);
        ctx.fillStyle = 'rgba(12,19,32,0.92)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(' + r + ',' + g + ',' + b + ',' + (0.28 + hv * 0.35).toFixed(3) + ')';
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.fillStyle = 'rgb(' + r + ',' + g + ',' + b + ')';
        ctx.beginPath();
        ctx.arc(pillX + 14, pillY + pillH / 2, 2.8, 0, Math.PI * 2);
        ctx.fill();

        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#e2e8f0';
        ctx.font = '600 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
        ctx.fillText(mb + ' MB/s · ' + ipct + '%', pillX + 24, pillY + pillH / 2 + 0.5);

        // Left Endpoint Card: LOCAL (TX · SOURCE)
        const lx = 22, ly = H / 2 - 58, lw = 126, lh = 132;
        ctx.save();
        ctx.shadowColor = 'rgba(0,0,0,0.62)';
        ctx.shadowBlur = 28;
        ctx.shadowOffsetY = 12;
        const lGrad = ctx.createLinearGradient(lx, ly, lx + lw, ly + lh);
        lGrad.addColorStop(0, 'rgba(22,31,46,0.96)');
        lGrad.addColorStop(1, 'rgba(10,14,23,0.98)');
        rrect(lx, ly, lw, lh, 18);
        ctx.fillStyle = lGrad;
        ctx.fill();
        ctx.restore();

        rrect(lx + 0.5, ly + 0.5, lw - 1, lh - 1, 17.5);
        ctx.strokeStyle = 'rgba(148,163,184,0.26)';
        ctx.lineWidth = 1;
        ctx.stroke();

        const lcx = lx + lw / 2;
        ctx.fillStyle = 'rgb(' + r + ',' + g + ',' + b + ')';
        ctx.beginPath();
        ctx.arc(lcx - 32, ly + 22, 2.4, 0, Math.PI * 2);
        ctx.fill();

        ctx.textAlign = 'center';
        ctx.fillStyle = 'rgba(148,163,184,0.82)';
        ctx.font = '600 8px ui-monospace, SFMono-Regular, Menlo, monospace';
        ctx.fillText('TX · SOURCE', lcx + 5, ly + 22.5);

        // Source drive icon tile
        rrect(lcx - 19, ly + 40, 38, 36, 10);
        ctx.fillStyle = 'rgba(' + r + ',' + g + ',' + b + ',0.12)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(' + r + ',' + g + ',' + b + ',0.28)';
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 1.6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(lcx - 8, ly + 52); ctx.lineTo(lcx + 8, ly + 52);
        ctx.moveTo(lcx - 8, ly + 58); ctx.lineTo(lcx + 8, ly + 58);
        ctx.moveTo(lcx - 8, ly + 64); ctx.lineTo(lcx + 2, ly + 64);
        ctx.stroke();

        ctx.fillStyle = '#f8fafc';
        ctx.font = '700 11.5px ui-monospace, SFMono-Regular, Menlo, monospace';
        ctx.fillText('LOCAL', lcx, ly + 96);

        ctx.fillStyle = '#64748b';
        ctx.font = '600 8px ui-monospace, SFMono-Regular, Menlo, monospace';
        ctx.fillText('STUDIO · NVME', lcx, ly + 112);

        // Right Endpoint Card: EDGE CDN with large glowing circular progress gauge
        const rx = 356, ry = H / 2 - 72, rw = 142, rh = 160;
        ctx.save();
        ctx.shadowColor = hv > 0.2 ? 'rgba(' + r + ',' + g + ',' + b + ',0.28)' : 'rgba(0,0,0,0.65)';
        ctx.shadowBlur = 32;
        ctx.shadowOffsetY = 12;
        const rGrad = ctx.createLinearGradient(rx, ry, rx + rw, ry + rh);
        rGrad.addColorStop(0, 'rgba(22,32,48,0.96)');
        rGrad.addColorStop(1, 'rgba(9,14,23,0.98)');
        rrect(rx, ry, rw, rh, 20);
        ctx.fillStyle = rGrad;
        ctx.fill();
        ctx.restore();

        rrect(rx + 0.5, ry + 0.5, rw - 1, rh - 1, 19.5);
        ctx.strokeStyle = 'rgba(' + r + ',' + g + ',' + b + ',' + (0.30 + hv * 0.42).toFixed(3) + ')';
        ctx.lineWidth = 1.2;
        ctx.stroke();

        // Large glowing cyan ring gauge inside right card
        const rcx = rx + rw / 2;
        const rcy = ry + 62;
        const ringR = 36;

        // Ambient glow behind progress ring
        const rgGlow = ctx.createRadialGradient(rcx, rcy, 12, rcx, rcy, ringR + 24);
        rgGlow.addColorStop(0, 'rgba(' + r + ',' + g + ',' + b + ',' + (0.14 + hv * 0.16).toFixed(3) + ')');
        rgGlow.addColorStop(1, 'rgba(' + r + ',' + g + ',' + b + ',0)');
        ctx.fillStyle = rgGlow;
        ctx.beginPath();
        ctx.arc(rcx, rcy, ringR + 24, 0, Math.PI * 2);
        ctx.fill();

        // Track ring
        ctx.beginPath();
        ctx.arc(rcx, rcy, ringR, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(148,163,184,0.18)';
        ctx.lineWidth = 4.2;
        ctx.stroke();

        // Progress arc + outer bloom
        const startA = -Math.PI / 2;
        const endA = startA + (ipct / 100) * Math.PI * 2;
        ctx.beginPath();
        ctx.arc(rcx, rcy, ringR, startA, endA);
        ctx.strokeStyle = 'rgba(' + r + ',' + g + ',' + b + ',' + (0.34 + hv * 0.28).toFixed(3) + ')';
        ctx.lineWidth = 9.5;
        ctx.lineCap = 'round';
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(rcx, rcy, ringR, startA, endA);
        ctx.strokeStyle = 'rgb(' + Math.min(255, r + 40) + ',' + Math.min(255, g + 30) + ',255)';
        ctx.lineWidth = 4.0;
        ctx.lineCap = 'round';
        ctx.stroke();

        ctx.fillStyle = '#f8fafc';
        ctx.font = '700 15.5px ui-monospace, SFMono-Regular, Menlo, monospace';
        ctx.fillText(ipct + '%', rcx, rcy - 3);

        ctx.fillStyle = 'rgb(' + r + ',' + g + ',' + b + ')';
        ctx.font = '700 7.2px ui-monospace, SFMono-Regular, Menlo, monospace';
        ctx.fillText(hv > 0.5 ? 'OVERDRIVE' : 'SYNCING', rcx, rcy + 12);

        ctx.fillStyle = '#f8fafc';
        ctx.font = '700 11.5px ui-monospace, SFMono-Regular, Menlo, monospace';
        ctx.fillText('EDGE CDN', rcx, ry + 122);

        ctx.fillStyle = '#64748b';
        ctx.font = '600 8.5px ui-monospace, SFMono-Regular, Menlo, monospace';
        ctx.fillText(mb + ' MB/s · ' + ipct + '%', rcx, ry + 139);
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
    summaryZh: '冷灰舞台上的双列极简白瓷看板，悬停或拖拽时高亮蓝框任务卡微倾浮空跨列滑行，目标列弹性撑开虚线落位槽并同步计数。',
    summaryEn: 'Clean 2-column kanban board on Canvas where the sky-highlighted card lifts with tilt on hover or drag into an elastic dashed drop slot.',
    tags: ['拖拽传输', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'stiffness', labelZh: '重排刚度', labelEn: 'Spring Stiffness', type: 'range', defaultValue: 230, min: 130, max: 420, step: 20 },
      { key: 'tiltDeg', labelZh: '抬升倾角', labelEn: 'Lift Tilt', type: 'range', defaultValue: 3.8, min: 0, max: 8, step: 0.5, unit: '°' },
      { key: 'accent', labelZh: '高亮蓝调', labelEn: 'Highlight Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="kb-stage" id="kbBoard">
        <canvas id="kbCanvas"></canvas>
      </div>
    `,
    css: `
      [data-theme="light"] body { background: #f8f9fb; }
      .kb-stage {
        position: relative;
        width: min(490px, 96vw);
        height: min(334px, 92vh);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: grab;
        user-select: none;
        touch-action: none;
      }
      .kb-stage:active { cursor: grabbing; }
      #kbCanvas { width: 100%; height: 100%; display: block; }
    `,
    js: `
      const board = document.getElementById('kbBoard');
      const canvas = document.getElementById('kbCanvas');
      const ctx = canvas.getContext('2d');
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = 490, H = 334;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.scale(dpr, dpr);

      const colW = 208, colH = 304;
      const colXs = [26, 256];
      const colY = 15;
      const cardW = 184, cardH = 66;
      const cardPadX = 12;
      const baseY = colY + 46;
      const rowH = 78;

      const items = [
        { id: 0, code: 'DG-104', tag: 'MOTION', title: 'Magnetic Dock Spring', meta: '0.9ms', col: 0, row: 0 },
        { id: 1, code: 'DG-108', tag: 'WEBGL', title: 'Optical Caustic Shader', meta: '60fps', col: 0, row: 1, hero: true },
        { id: 2, code: 'DG-112', tag: 'EXPORT', title: 'Retina Cover Baker', meta: '1240px', col: 0, row: 2 },
        { id: 3, code: 'DG-099', tag: 'PRG', title: 'Liquid Dropzone UI', meta: '14KB', col: 1, row: 0 },
        { id: 4, code: 'DG-102', tag: 'PRG', title: 'Particle Conduit', meta: '41MB/s', col: 1, row: 1 },
      ];

      const cards = items.map((it) => {
        const x0 = colXs[it.col] + cardPadX;
        const y0 = baseY + it.row * rowH;
        return {
          it,
          x: new FORMA.Spring(x0, { stiffness: 230, damping: 24 }),
          y: new FORMA.Spring(y0, { stiffness: 230, damping: 24 }),
          tilt: new FORMA.Spring(0, { stiffness: 220, damping: 20 }),
          scale: new FORMA.Spring(1, { stiffness: 260, damping: 22 }),
        };
      });

      const heroCard = cards[1];
      const slotOp = new FORMA.Spring(0, { stiffness: 220, damping: 24 });
      let heroInRight = false;
      let hovered = false;
      let dragging = false;
      let dragTargetRight = true;

      function hexToRgb(hex) {
        const clean = (hex || '#38bdf8').replace('#', '');
        const n = parseInt(clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean, 16);
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      function rrect(x, y, w, h, r) {
        const rr = Math.min(r, w / 2, h / 2);
        ctx.beginPath();
        ctx.moveTo(x + rr, y);
        ctx.arcTo(x + w, y, x + w, y + h, rr);
        ctx.arcTo(x + w, y + h, x, y + h, rr);
        ctx.arcTo(x, y + h, x, y, rr);
        ctx.arcTo(x, y, x + w, y, rr);
        ctx.closePath();
      }

      function applyTargets(rightSide, previewMid) {
        const maxTilt = Number(FORMA.params.tiltDeg) || 3.8;
        cards[0].x.set(colXs[0] + cardPadX); cards[0].y.set(baseY);
        cards[2].x.set(colXs[0] + cardPadX); cards[2].y.set(baseY + (rightSide || previewMid ? 1 : 2) * rowH);
        cards[3].x.set(colXs[1] + cardPadX); cards[3].y.set(baseY);
        cards[4].x.set(colXs[1] + cardPadX); cards[4].y.set(baseY + (rightSide || previewMid ? 2 : 1) * rowH);

        if (previewMid) {
          heroCard.x.set(colXs[1] + cardPadX - 42);
          heroCard.y.set(baseY + rowH - 8);
          heroCard.tilt.set(maxTilt);
          heroCard.scale.set(1.045);
          slotOp.set(1);
        } else {
          heroCard.x.set(colXs[rightSide ? 1 : 0] + cardPadX);
          heroCard.y.set(baseY + rowH);
          heroCard.tilt.set(0);
          heroCard.scale.set(1);
          slotOp.set(0);
        }
      }

      board.addEventListener('pointerenter', () => {
        hovered = true;
        if (!dragging) applyTargets(heroInRight, true);
      });
      board.addEventListener('pointerleave', () => {
        hovered = false;
        if (!dragging) applyTargets(heroInRight, false);
      });
      board.addEventListener('pointerdown', (e) => {
        dragging = true;
        const rect = board.getBoundingClientRect();
        const px = ((e.clientX - rect.left) / rect.width) * W;
        const py = ((e.clientY - rect.top) / rect.height) * H;
        dragTargetRight = px > W * 0.5;
        heroCard.x.set(FORMA.clamp(px - cardW / 2, 18, W - cardW - 18));
        heroCard.y.set(FORMA.clamp(py - cardH / 2, 48, H - cardH - 18));
        heroCard.tilt.set(dragTargetRight ? 4.2 : -4.2);
        heroCard.scale.set(1.06);
        slotOp.set(1);
      });
      board.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const rect = board.getBoundingClientRect();
        const px = ((e.clientX - rect.left) / rect.width) * W;
        const py = ((e.clientY - rect.top) / rect.height) * H;
        dragTargetRight = px > W * 0.48;
        heroCard.x.set(FORMA.clamp(px - cardW / 2, 18, W - cardW - 18));
        heroCard.y.set(FORMA.clamp(py - cardH / 2, 48, H - cardH - 18));
        heroCard.tilt.set(FORMA.clamp((px - W * 0.5) * 0.04, -6, 6));
        cards[2].y.set(baseY + (dragTargetRight ? 1 : 2) * rowH);
        cards[4].y.set(baseY + (dragTargetRight ? 2 : 1) * rowH);
      });
      window.addEventListener('pointerup', () => {
        if (!dragging) return;
        dragging = false;
        heroInRight = dragTargetRight;
        applyTargets(heroInRight, false);
      });
      board.addEventListener('click', () => {
        heroInRight = !heroInRight;
        applyTargets(heroInRight, hovered);
        heroCard.tilt.impulse(heroInRight ? 14 : -14);
      });

      FORMA.onUpdate(({ params }) => {
        const st = Number(params.stiffness) || 230;
        cards.forEach(c => { c.x.stiffness = st; c.y.stiffness = st; });
      });

      applyTargets(false, false);

      function drawCard(c, x, y, tilt, sc, isDark, ar, ag, ab, breath) {
        ctx.save();
        ctx.translate(x + cardW / 2, y + cardH / 2);
        ctx.rotate((tilt * Math.PI) / 180);
        ctx.scale(sc, sc);

        ctx.save();
        if (c.it.hero) {
          ctx.shadowColor = 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.24 + (sc - 1) * 2.2 + breath * 0.06).toFixed(3) + ')';
          ctx.shadowBlur = 18 + (sc - 1) * 180;
          ctx.shadowOffsetY = 7 + (sc - 1) * 90;
        } else {
          ctx.shadowColor = isDark ? 'rgba(0,0,0,0.35)' : 'rgba(15,23,42,0.05)';
          ctx.shadowBlur = 10;
          ctx.shadowOffsetY = 4;
        }
        rrect(-cardW / 2, -cardH / 2, cardW, cardH, 13);
        ctx.fillStyle = isDark ? '#182030' : '#ffffff';
        ctx.fill();
        ctx.restore();

        rrect(-cardW / 2 + 0.5, -cardH / 2 + 0.5, cardW - 1, cardH - 1, 12.5);
        ctx.strokeStyle = c.it.hero
          ? 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.78 + breath * 0.2).toFixed(3) + ')'
          : (isDark ? 'rgba(255,255,255,0.10)' : 'rgba(203,213,225,0.62)');
        ctx.lineWidth = c.it.hero ? 1.6 : 1.0;
        ctx.stroke();

        const tx = -cardW / 2 + 12;
        const ty = -cardH / 2;

        // Top row: code + tag pill
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = isDark ? '#94a3b8' : '#94a3b8';
        ctx.font = '600 8.5px ui-monospace, SFMono-Regular, Menlo, monospace';
        ctx.fillText(c.it.code, tx, ty + 14);

        const tagW = c.it.tag.length * 5.6 + 12;
        rrect(cardW / 2 - 12 - tagW, ty + 7, tagW, 14, 7);
        ctx.fillStyle = c.it.hero
          ? 'rgba(' + ar + ',' + ag + ',' + ab + ',0.16)'
          : (isDark ? 'rgba(148,163,184,0.16)' : 'rgba(148,163,184,0.14)');
        ctx.fill();
        ctx.textAlign = 'center';
        ctx.fillStyle = c.it.hero ? '#0284c7' : (isDark ? '#cbd5e1' : '#64748b');
        ctx.font = '700 7.5px ui-monospace, SFMono-Regular, Menlo, monospace';
        ctx.fillText(c.it.tag, cardW / 2 - 12 - tagW / 2, ty + 14.5);

        // Title
        ctx.textAlign = 'left';
        ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
        ctx.font = '650 12px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        ctx.fillText(c.it.title, tx, ty + 34);

        // Footer meta
        ctx.fillStyle = isDark ? '#64748b' : '#94a3b8';
        ctx.font = '500 8.5px ui-monospace, SFMono-Regular, Menlo, monospace';
        ctx.fillText(c.it.meta, tx, ty + 53);

        ctx.restore();
      }

      FORMA.createLoop(({ dt, elapsed }) => {
        const isDark = FORMA.theme === 'dark';
        const [ar, ag, ab] = hexToRgb(String(FORMA.params.accent || '#38bdf8'));
        const breath = Math.sin(elapsed * 2.4) * 0.5 + 0.5;
        const sop = FORMA.clamp(slotOp.step(dt), 0, 1);

        ctx.clearRect(0, 0, W, H);

        // Draw 2 Kanban columns
        const activeRight = dragging ? dragTargetRight : (hovered ? true : heroInRight);
        const cols = [
          { title: 'IN PROGRESS', count: activeRight ? '02' : '03', dot: 'rgb(' + ar + ',' + ag + ',' + ab + ')', lit: !activeRight && sop > 0.2 },
          { title: 'SHIPPED', count: activeRight ? '03' : '02', dot: '#64748b', lit: activeRight && sop > 0.2 },
        ];

        for (let i = 0; i < 2; i++) {
          const cx = colXs[i];
          rrect(cx, colY, colW, colH, 18);
          ctx.fillStyle = isDark ? 'rgba(20,27,39,0.84)' : 'rgba(241,245,249,0.78)';
          ctx.fill();
          ctx.strokeStyle = cols[i].lit
            ? 'rgba(' + ar + ',' + ag + ',' + ab + ',0.45)'
            : (isDark ? 'rgba(255,255,255,0.08)' : 'rgba(203,213,225,0.52)');
          ctx.lineWidth = cols[i].lit ? 1.4 : 1;
          ctx.stroke();

          // Column header dot + title + count badge
          ctx.fillStyle = cols[i].dot;
          ctx.beginPath();
          ctx.arc(cx + 16, colY + 22, 3, 0, Math.PI * 2);
          ctx.fill();

          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
          ctx.font = '700 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
          ctx.fillText(cols[i].title, cx + 25, colY + 22.5);

          rrect(cx + colW - 36, colY + 13, 24, 18, 9);
          ctx.fillStyle = 'rgba(' + ar + ',' + ag + ',' + ab + ',0.14)';
          ctx.fill();
          ctx.textAlign = 'center';
          ctx.fillStyle = '#0284c7';
          ctx.font = '700 9px ui-monospace, SFMono-Regular, Menlo, monospace';
          ctx.fillText(cols[i].count, cx + colW - 24, colY + 22.5);
        }

        // Elastic dashed DROP HERE slot
        if (sop > 0.02) {
          const slotCol = dragging ? (dragTargetRight ? 1 : 0) : 1;
          const sx = colXs[slotCol] + cardPadX;
          const sy = baseY + rowH;
          ctx.save();
          ctx.globalAlpha = sop;
          rrect(sx, sy, cardW, cardH, 13);
          ctx.fillStyle = 'rgba(' + ar + ',' + ag + ',' + ab + ',0.10)';
          ctx.fill();
          ctx.setLineDash([5, 4]);
          ctx.strokeStyle = 'rgba(' + ar + ',' + ag + ',' + ab + ',0.85)';
          ctx.lineWidth = 1.5;
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.textAlign = 'right';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = '#0284c7';
          ctx.font = '700 8.5px ui-monospace, SFMono-Regular, Menlo, monospace';
          ctx.fillText('DROP HERE', sx + cardW - 14, sy + cardH / 2);
          ctx.restore();
        }

        // Draw non-hero cards first, then floating hero card on top
        const states = cards.map(c => ({
          c,
          x: c.x.step(dt),
          y: c.y.step(dt),
          tilt: c.tilt.step(dt),
          sc: c.scale.step(dt)
        }));
        for (const st of states) {
          if (!st.c.it.hero) drawCard(st.c, st.x, st.y, st.tilt, st.sc, isDark, ar, ag, ab, breath);
        }
        const hst = states[1];
        const idleFloatY = (!hovered && !dragging) ? Math.sin(elapsed * 2.2) * 1.5 : 0;
        drawCard(hst.c, hst.x, hst.y + idleFloatY, hst.tilt, hst.sc, isDark, ar, ag, ab, breath);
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
        <canvas id="ffCanvas"></canvas>
      </div>
    `,
    css: `
      [data-theme="dark"] body { background: #050608; }
      .ff-stage {
        position: relative;
        width: min(490px, 96vw);
        height: min(340px, 92vh);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        user-select: none;
      }
      #ffCanvas { width: 100%; height: 100%; display: block; }
    `,
    js: `
      const stageEl = document.getElementById('ffStage');
      const canvas = document.getElementById('ffCanvas');
      const ctx = canvas.getContext('2d');
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = 490, H = 340;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.scale(dpr, dpr);

      const openSp = new FORMA.Spring(0, { stiffness: 220, damping: 21 });
      const biasSp = new FORMA.Spring(0, { stiffness: 185, damping: 22 });
      let hovered = false;
      let lockedOpen = false;

      function hexToRgb(hex) {
        const clean = (hex || '#38bdf8').replace('#', '');
        const n = parseInt(clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean, 16);
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      function rrect(x, y, w, h, r) {
        const rr = Math.min(r, w / 2, h / 2);
        ctx.beginPath();
        ctx.moveTo(x + rr, y);
        ctx.arcTo(x + w, y, x + w, y + h, rr);
        ctx.arcTo(x + w, y + h, x, y + h, rr);
        ctx.arcTo(x, y + h, x, y, rr);
        ctx.arcTo(x, y, x + w, y, rr);
        ctx.closePath();
      }

      stageEl.addEventListener('pointerenter', () => {
        hovered = true;
        openSp.set(1);
      });
      stageEl.addEventListener('pointermove', (e) => {
        const r = stageEl.getBoundingClientRect();
        biasSp.set(((e.clientX - r.left) / r.width - 0.5) * 1.8);
      });
      stageEl.addEventListener('pointerleave', () => {
        hovered = false;
        biasSp.set(0);
        openSp.set(lockedOpen ? 1 : 0);
      });
      stageEl.addEventListener('click', () => {
        lockedOpen = !lockedOpen;
        openSp.set(lockedOpen || hovered ? 1 : 0);
        openSp.impulse(lockedOpen ? 1.8 : -1.2);
      });

      FORMA.onUpdate(() => {});

      function drawShaderCard(idx, cx, cy, rot, sc, ar, ag, ab, alpha) {
        const cw = 128, ch = 138;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(cx, cy);
        ctx.rotate(rot);
        ctx.scale(sc, sc);

        // Card drop shadow & obsidian glass body
        ctx.save();
        ctx.shadowColor = idx === 1 ? 'rgba(' + ar + ',' + ag + ',' + ab + ',0.24)' : 'rgba(0,0,0,0.65)';
        ctx.shadowBlur = 24;
        ctx.shadowOffsetY = 10;
        const grad = ctx.createLinearGradient(-cw / 2, -ch / 2, cw / 2, ch / 2);
        grad.addColorStop(0, 'rgba(24,36,54,0.98)');
        grad.addColorStop(1, 'rgba(10,16,26,0.99)');
        rrect(-cw / 2, -ch / 2, cw, ch, 15);
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.restore();

        rrect(-cw / 2 + 0.5, -ch / 2 + 0.5, cw - 1, ch - 1, 14.5);
        ctx.strokeStyle = idx === 1
          ? 'rgba(' + ar + ',' + ag + ',' + ab + ',0.62)'
          : 'rgba(148,163,184,0.32)';
        ctx.lineWidth = idx === 1 ? 1.35 : 1.05;
        ctx.stroke();

        // Top label
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#cbd5e1';
        ctx.font = '700 8.5px ui-monospace, SFMono-Regular, Menlo, monospace';
        const titles = ['PRISM.GLSL', 'CAUSTICS · 4K', 'GRID.JS'];
        const foots = ['1.8 KB · FRAG', '52.4 MB · EXR', '4.1 KB · ESM'];
        ctx.fillText(titles[idx], -cw / 2 + 12, -ch / 2 + 16);

        // Center luminous shader preview graphic
        if (idx === 0) {
          // Glowing optical prism triangle + incident/dispersed beams
          ctx.strokeStyle = 'rgba(255,255,255,0.65)';
          ctx.lineWidth = 1.4;
          ctx.beginPath(); ctx.moveTo(-48, 8); ctx.lineTo(-10, -2); ctx.stroke();

          ctx.beginPath();
          ctx.moveTo(0, -28); ctx.lineTo(24, 22); ctx.lineTo(-24, 22); ctx.closePath();
          ctx.fillStyle = 'rgba(' + ar + ',' + ag + ',' + ab + ',0.14)';
          ctx.fill();
          ctx.strokeStyle = 'rgba(224,242,254,0.85)';
          ctx.lineWidth = 1.35;
          ctx.stroke();

          ctx.strokeStyle = 'rgb(' + ar + ',' + ag + ',' + ab + ')';
          ctx.lineWidth = 1.6;
          ctx.beginPath(); ctx.moveTo(12, -2); ctx.lineTo(48, -12); ctx.stroke();
          ctx.strokeStyle = 'rgba(96,165,250,0.75)';
          ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.moveTo(13, 2); ctx.lineTo(48, 4); ctx.stroke();
        } else if (idx === 1) {
          // Luminous concentric caustic orb
          const og = ctx.createRadialGradient(0, 0, 2, 0, 0, 32);
          og.addColorStop(0, 'rgba(224,242,254,0.96)');
          og.addColorStop(0.28, 'rgba(' + ar + ',' + ag + ',' + ab + ',0.55)');
          og.addColorStop(0.7, 'rgba(' + ar + ',' + ag + ',' + ab + ',0.14)');
          og.addColorStop(1, 'rgba(' + ar + ',' + ag + ',' + ab + ',0)');
          ctx.fillStyle = og;
          ctx.beginPath(); ctx.arc(0, 0, 32, 0, Math.PI * 2); ctx.fill();

          ctx.strokeStyle = 'rgba(' + ar + ',' + ag + ',' + ab + ',0.45)';
          ctx.lineWidth = 1.1;
          ctx.beginPath(); ctx.arc(0, 0, 28, 0, Math.PI * 2); ctx.stroke();
          ctx.strokeStyle = 'rgba(186,230,253,0.75)';
          ctx.beginPath(); ctx.arc(0, 0, 17, 0, Math.PI * 2); ctx.stroke();
          ctx.fillStyle = '#e0f2fe';
          ctx.beginPath(); ctx.arc(0, 0, 6.5, 0, Math.PI * 2); ctx.fill();
        } else {
          // Precision luminous grid wireframe matrix
          ctx.strokeStyle = 'rgba(' + ar + ',' + ag + ',' + ab + ',0.42)';
          ctx.lineWidth = 1;
          for (let gx = -32; gx <= 32; gx += 16) {
            ctx.beginPath(); ctx.moveTo(gx, -24); ctx.lineTo(gx, 24); ctx.stroke();
          }
          for (let gy = -24; gy <= 24; gy += 12) {
            ctx.beginPath(); ctx.moveTo(-32, gy); ctx.lineTo(32, gy); ctx.stroke();
          }
          ctx.fillStyle = 'rgb(' + ar + ',' + ag + ',' + ab + ')';
          for (let gx = -16; gx <= 16; gx += 16) {
            ctx.beginPath(); ctx.arc(gx, 0, 2.2, 0, Math.PI * 2); ctx.fill();
          }
        }

        // Bottom foot meta
        ctx.fillStyle = '#64748b';
        ctx.font = '600 7.5px ui-monospace, SFMono-Regular, Menlo, monospace';
        ctx.fillText(foots[idx], -cw / 2 + 12, ch / 2 - 14);

        ctx.restore();
      }

      FORMA.createLoop(({ dt, elapsed }) => {
        const t = FORMA.clamp(openSp.step(dt), 0, 1.15);
        const bias = biasSp.step(dt);
        const spread = ((Number(FORMA.params.fanSpread) || 16) * Math.PI) / 180;
        const lift = Number(FORMA.params.liftY) || 64;
        const [ar, ag, ab] = hexToRgb(String(FORMA.params.accent || '#38bdf8'));

        ctx.clearRect(0, 0, W, H);

        // Subtle dark technical grid
        ctx.save();
        ctx.strokeStyle = 'rgba(' + ar + ',' + ag + ',' + ab + ',0.045)';
        ctx.lineWidth = 1;
        for (let gx = 10; gx < W; gx += 22) {
          ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, H); ctx.stroke();
        }
        for (let gy = 10; gy < H; gy += 22) {
          ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke();
        }
        ctx.restore();

        const cx = W / 2;
        const fW = 266, fH = 148;
        const fX = cx - fW / 2;
        const fY = H - 186;
        const idleBreath = Math.sin(elapsed * 2.0) * 0.5 + 0.5;
        const openAmt = Math.max(t, idleBreath * 0.08);

        // Ambient luminous backlight behind folder
        const aura = ctx.createRadialGradient(cx, fY + 42, 14, cx, fY + 42, 195);
        aura.addColorStop(0, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.14 + openAmt * 0.24).toFixed(3) + ')');
        aura.addColorStop(0.6, 'rgba(30,90,210,' + (0.04 + openAmt * 0.08).toFixed(3) + ')');
        aura.addColorStop(1, 'rgba(' + ar + ',' + ag + ',' + ab + ',0)');
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(cx, fY + 42, 195, 0, Math.PI * 2);
        ctx.fill();

        // 1. Folder backplate + top tab ("• OPTICS · 18")
        ctx.save();
        ctx.shadowColor = 'rgba(0,0,0,0.68)';
        ctx.shadowBlur = 32;
        ctx.shadowOffsetY = 14;
        const backGrad = ctx.createLinearGradient(fX, fY - 22, fX, fY + fH);
        backGrad.addColorStop(0, '#162133');
        backGrad.addColorStop(1, '#090e18');
        rrect(fX, fY, fW, fH, 18);
        ctx.fillStyle = backGrad;
        ctx.fill();
        ctx.restore();

        // Top folder tab
        ctx.beginPath();
        ctx.moveTo(fX, fY + 12);
        ctx.lineTo(fX, fY - 14);
        ctx.quadraticCurveTo(fX, fY - 24, fX + 12, fY - 24);
        ctx.lineTo(fX + 102, fY - 24);
        ctx.quadraticCurveTo(fX + 112, fY - 24, fX + 118, fY - 12);
        ctx.lineTo(fX + 124, fY);
        ctx.closePath();
        ctx.fillStyle = '#162133';
        ctx.fill();
        ctx.strokeStyle = 'rgba(148,163,184,0.28)';
        ctx.lineWidth = 1;
        ctx.stroke();

        rrect(fX + 0.5, fY + 0.5, fW - 1, fH - 1, 17.5);
        ctx.strokeStyle = 'rgba(148,163,184,0.26)';
        ctx.lineWidth = 1;
        ctx.stroke();

        // Tab dot + label
        ctx.fillStyle = 'rgb(' + ar + ',' + ag + ',' + ab + ')';
        ctx.beginPath(); ctx.arc(fX + 16, fY - 11, 2.5, 0, Math.PI * 2); ctx.fill();
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#94a3b8';
        ctx.font = '700 8.5px ui-monospace, SFMono-Regular, Menlo, monospace';
        ctx.fillText('OPTICS · 18', fX + 25, fY - 10.5);

        // 2. Three fanned dark-glass shader preview cards
        const cardOrder = [0, 2, 1]; // draw side cards behind center card
        for (const i of cardOrder) {
          const offset = i - 1; // -1, 0, 1
          const x = cx + offset * (84 * openAmt) + bias * 14 * openAmt;
          const y = fY + 26 - (lift * 1.18) * openAmt - (1 - Math.abs(offset)) * 16 * openAmt;
          const rot = offset * spread * 1.15 * openAmt + bias * 0.08 * openAmt;
          const sc = 0.88 + openAmt * 0.14;
          const alpha = FORMA.clamp(0.45 + openAmt * 0.65, 0, 1);
          drawShaderCard(i, x, y, rot, sc, ar, ag, ab, alpha);
        }

        // 3. Sculpted translucent dark-glass front folder flap
        const frontH = 122 - openAmt * 8;
        const frontY = fY + fH - frontH;
        const flare = openAmt * 10;

        ctx.save();
        ctx.shadowColor = 'rgba(0,0,0,0.72)';
        ctx.shadowBlur = 28;
        ctx.shadowOffsetY = 12;
        const fGrad = ctx.createLinearGradient(0, frontY, 0, fY + fH);
        fGrad.addColorStop(0, 'rgba(24,38,58,0.94)');
        fGrad.addColorStop(1, 'rgba(10,15,24,0.99)');

        ctx.beginPath();
        ctx.moveTo(fX - flare + 16, frontY);
        ctx.lineTo(fX + fW + flare - 16, frontY);
        ctx.quadraticCurveTo(fX + fW + flare, frontY, fX + fW + flare, frontY + 16);
        ctx.lineTo(fX + fW, fY + fH - 16);
        ctx.quadraticCurveTo(fX + fW, fY + fH, fX + fW - 16, fY + fH);
        ctx.lineTo(fX + 16, fY + fH);
        ctx.quadraticCurveTo(fX, fY + fH, fX, fY + fH - 16);
        ctx.lineTo(fX - flare, frontY + 16);
        ctx.quadraticCurveTo(fX - flare, frontY, fX - flare + 16, frontY);
        ctx.closePath();
        ctx.fillStyle = fGrad;
        ctx.fill();
        ctx.restore();

        ctx.strokeStyle = 'rgba(148,163,184,' + (0.28 + openAmt * 0.2).toFixed(3) + ')';
        ctx.lineWidth = 1.1;
        ctx.stroke();

        // Luminous cyan specular rim along top edge of front flap
        const rimG = ctx.createLinearGradient(fX + 20, frontY, fX + fW - 20, frontY);
        rimG.addColorStop(0, 'rgba(56,189,248,0)');
        rimG.addColorStop(0.5, 'rgba(' + Math.min(255, ar + 75) + ',' + Math.min(255, ag + 55) + ',255,' + (0.65 + openAmt * 0.35).toFixed(3) + ')');
        rimG.addColorStop(1, 'rgba(56,189,248,0)');
        ctx.strokeStyle = rimG;
        ctx.lineWidth = 1.7;
        ctx.beginPath();
        ctx.moveTo(fX + 18, frontY + 0.8);
        ctx.lineTo(fX + fW - 18, frontY + 0.8);
        ctx.stroke();

        // Bottom folder typography + status pill
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#f8fafc';
        ctx.font = '650 13.5px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        ctx.fillText('Optical Shaders', fX + 18, fY + fH - 36);

        ctx.fillStyle = '#64748b';
        ctx.font = '600 8.5px ui-monospace, SFMono-Regular, Menlo, monospace';
        ctx.fillText('18 ASSETS · 6.8 MB', fX + 18, fY + fH - 18);

        const isPreview = openAmt > 0.35;
        const badgeText = isPreview ? 'PREVIEWING' : 'LOCKED';
        const bw = isPreview ? 78 : 58;
        rrect(fX + fW - 18 - bw, fY + fH - 36, bw, 22, 11);
        ctx.fillStyle = isPreview
          ? 'rgba(' + ar + ',' + ag + ',' + ab + ',0.20)'
          : 'rgba(148,163,184,0.12)';
        ctx.fill();
        ctx.strokeStyle = isPreview
          ? 'rgba(' + ar + ',' + ag + ',' + ab + ',0.62)'
          : 'rgba(148,163,184,0.28)';
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.textAlign = 'center';
        ctx.fillStyle = isPreview ? '#7dd3fc' : '#94a3b8';
        ctx.font = '700 8px ui-monospace, SFMono-Regular, Menlo, monospace';
        ctx.fillText(badgeText, fX + fW - 18 - bw / 2, fY + fH - 25);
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
    summaryZh: '五张暗调玻璃文件卡在深空舞台上优雅聚拢折叠为带发光电光蓝封带与轨道标注的 3D 等轴测 .ZIP 压缩立方体。',
    summaryEn: 'Five dark glass file cards folding into a large luminous 3D isometric obsidian-and-cobalt sealed .ZIP cube with blueprint rings and live compression delta.',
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
        <canvas id="afCanvas"></canvas>
      </div>
    `,
    css: `
      [data-theme="dark"] body { background: #050608; }
      .af-stage {
        position: relative;
        width: min(520px, 96vw);
        height: min(350px, 92vh);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        user-select: none;
      }
      #afCanvas {
        width: 100%;
        height: 100%;
        display: block;
      }
    `,
    js: `
      const stageEl = document.getElementById('afStage');
      const canvas = document.getElementById('afCanvas');
      const ctx = canvas.getContext('2d');

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = 520, H = 350;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.scale(dpr, dpr);

      const files = [
        { tag: 'HTML', size: '6.4 MB', cx: -102, cy: -18 },
        { tag: 'GLSL', size: '2.1 MB', cx: -60, cy: -68 },
        { tag: 'META', size: '0.2 MB', cx: 0, cy: -86 },
        { tag: 'NOTES', size: '1.3 MB', cx: 60, cy: -68 },
        { tag: 'MP4', size: '4.2 MB', cx: 102, cy: -18 },
      ];

      const foldSp = new FORMA.Spring(0, { stiffness: 220, damping: 22 });
      let hovered = false;
      let lockedSealed = false;
      let pulseRing = 1;

      function hexToRgb(hex) {
        const clean = (hex || '#38bdf8').replace('#', '');
        const n = parseInt(clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean, 16);
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      function rrect(x, y, w, h, r) {
        const rr = Math.min(r, w / 2, h / 2);
        ctx.beginPath();
        ctx.moveTo(x + rr, y);
        ctx.arcTo(x + w, y, x + w, y + h, rr);
        ctx.arcTo(x + w, y + h, x, y + h, rr);
        ctx.arcTo(x, y + h, x, y, rr);
        ctx.arcTo(x, y, x + w, y, rr);
        ctx.closePath();
      }

      stageEl.addEventListener('pointerenter', () => {
        hovered = true;
        foldSp.set(1);
      });
      stageEl.addEventListener('pointerleave', () => {
        hovered = false;
        foldSp.set(lockedSealed ? 1 : 0);
      });
      stageEl.addEventListener('click', () => {
        lockedSealed = !lockedSealed;
        foldSp.set(lockedSealed || hovered ? 1 : 0);
        pulseRing = 0;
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

        // Luminous atmospheric glow + concentric blueprint calibration rings
        if (solidAlpha > 0.05) {
          const ag = ctx.createRadialGradient(cx, cy, 12, cx, cy, s * 2.25);
          ag.addColorStop(0, 'rgba(' + r + ',' + g + ',' + b + ',' + (0.28 * solidAlpha).toFixed(3) + ')');
          ag.addColorStop(0.5, 'rgba(37,99,235,' + (0.12 * solidAlpha).toFixed(3) + ')');
          ag.addColorStop(1, 'rgba(' + r + ',' + g + ',' + b + ',0)');
          ctx.fillStyle = ag;
          ctx.beginPath();
          ctx.arc(cx, cy, s * 2.25, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = 'rgba(' + r + ',' + g + ',' + b + ',' + (0.20 * solidAlpha).toFixed(3) + ')';
          ctx.lineWidth = 1.0;
          ctx.beginPath(); ctx.arc(cx, cy, s * 1.48, 0, Math.PI * 2); ctx.stroke();

          ctx.save();
          ctx.setLineDash([2, 6]);
          ctx.strokeStyle = 'rgba(' + r + ',' + g + ',' + b + ',' + (0.14 * solidAlpha).toFixed(3) + ')';
          ctx.beginPath(); ctx.arc(cx, cy, s * 1.82, 0, Math.PI * 2); ctx.stroke();
          ctx.restore();
        }

        if (solidAlpha > 0.05) {
          ctx.save();
          ctx.globalAlpha = solidAlpha;

          // Top face
          const topG = ctx.createLinearGradient(top[0], top[1], center[0], center[1]);
          topG.addColorStop(0, '#223350');
          topG.addColorStop(1, '#121d30');
          ctx.beginPath();
          ctx.moveTo(top[0], top[1]); ctx.lineTo(right[0], right[1]); ctx.lineTo(center[0], center[1]); ctx.lineTo(left[0], left[1]);
          ctx.closePath();
          ctx.fillStyle = topG;
          ctx.fill();

          // Left face
          const leftG = ctx.createLinearGradient(left[0], left[1], bot[0], bot[1]);
          leftG.addColorStop(0, '#142238');
          leftG.addColorStop(1, '#09111f');
          ctx.beginPath();
          ctx.moveTo(left[0], left[1]); ctx.lineTo(center[0], center[1]); ctx.lineTo(bot[0], bot[1]); ctx.lineTo(botL[0], botL[1]);
          ctx.closePath();
          ctx.fillStyle = leftG;
          ctx.fill();

          // Right face
          const rightG = ctx.createLinearGradient(right[0], right[1], bot[0], bot[1]);
          rightG.addColorStop(0, '#0f192b');
          rightG.addColorStop(1, '#060a14');
          ctx.beginPath();
          ctx.moveTo(center[0], center[1]); ctx.lineTo(right[0], right[1]); ctx.lineTo(botR[0], botR[1]); ctx.lineTo(bot[0], bot[1]);
          ctx.closePath();
          ctx.fillStyle = rightG;
          ctx.fill();

          // Luminous glowing cobalt-cyan crossed ribbon straps
          const bw = 0.088;
          const lerp2 = (a, b2, t) => [a[0] + (b2[0] - a[0]) * t, a[1] + (b2[1] - a[1]) * t];

          const t1a = lerp2(top, left, 0.5 - bw), t1b = lerp2(top, left, 0.5 + bw);
          const t1c = lerp2(right, center, 0.5 + bw), t1d = lerp2(right, center, 0.5 - bw);
          const tg1 = ctx.createLinearGradient(t1a[0], t1a[1], t1c[0], t1c[1]);
          tg1.addColorStop(0, 'rgba(224,242,254,0.98)');
          tg1.addColorStop(0.5, 'rgba(' + r + ',' + g + ',' + b + ',0.98)');
          tg1.addColorStop(1, 'rgba(59,130,246,0.94)');
          ctx.beginPath();
          ctx.moveTo(t1a[0], t1a[1]); ctx.lineTo(t1b[0], t1b[1]); ctx.lineTo(t1c[0], t1c[1]); ctx.lineTo(t1d[0], t1d[1]);
          ctx.closePath();
          ctx.fillStyle = tg1;
          ctx.fill();

          const r1c = lerp2(botR, bot, 0.5 + bw), r1d = lerp2(botR, bot, 0.5 - bw);
          const rg = ctx.createLinearGradient(t1c[0], t1c[1], r1c[0], r1c[1]);
          rg.addColorStop(0, 'rgba(186,230,253,0.96)');
          rg.addColorStop(0.45, 'rgba(' + r + ',' + g + ',' + b + ',0.88)');
          rg.addColorStop(1, 'rgba(37,99,235,0.62)');
          ctx.beginPath();
          ctx.moveTo(t1c[0], t1c[1]); ctx.lineTo(t1d[0], t1d[1]); ctx.lineTo(r1d[0], r1d[1]); ctx.lineTo(r1c[0], r1c[1]);
          ctx.closePath();
          ctx.fillStyle = rg;
          ctx.fill();

          const t2a = lerp2(top, right, 0.5 - bw), t2b = lerp2(top, right, 0.5 + bw);
          const t2c = lerp2(left, center, 0.5 + bw), t2d = lerp2(left, center, 0.5 - bw);
          ctx.beginPath();
          ctx.moveTo(t2a[0], t2a[1]); ctx.lineTo(t2b[0], t2b[1]); ctx.lineTo(t2c[0], t2c[1]); ctx.lineTo(t2d[0], t2d[1]);
          ctx.closePath();
          ctx.fillStyle = tg1;
          ctx.fill();

          const l1c = lerp2(botL, bot, 0.5 + bw), l1d = lerp2(botL, bot, 0.5 - bw);
          ctx.beginPath();
          ctx.moveTo(t2c[0], t2c[1]); ctx.lineTo(t2d[0], t2d[1]); ctx.lineTo(l1d[0], l1d[1]); ctx.lineTo(l1c[0], l1c[1]);
          ctx.closePath();
          ctx.fillStyle = rg;
          ctx.fill();

          ctx.restore();
        }

        // Crisp illuminated glass cube edges
        ctx.strokeStyle = 'rgba(' + Math.min(255, r + 80) + ',' + Math.min(255, g + 55) + ',255,' + (0.34 + solidAlpha * 0.34).toFixed(3) + ')';
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.moveTo(top[0], top[1]); ctx.lineTo(right[0], right[1]); ctx.lineTo(botR[0], botR[1]); ctx.lineTo(bot[0], bot[1]); ctx.lineTo(botL[0], botL[1]); ctx.lineTo(left[0], left[1]); ctx.closePath();
        ctx.moveTo(left[0], left[1]); ctx.lineTo(center[0], center[1]); ctx.lineTo(right[0], right[1]);
        ctx.moveTo(center[0], center[1]); ctx.lineTo(bot[0], bot[1]);
        ctx.stroke();
      }

      FORMA.createLoop(({ dt, elapsed }) => {
        const period = Number(FORMA.params.cycleSec) || 4.8;
        const [r, g, b] = hexToRgb(String(FORMA.params.accent || '#38bdf8'));

        if (!hovered && !lockedSealed) {
          // Gentle idle accordion fold preview (0 -> 0.32 -> 0) matching remote idle choreography
          const wave = (Math.sin((elapsed / period) * Math.PI * 2 - 0.9) * 0.5 + 0.5);
          foldSp.set(wave * 0.34);
        }

        const f = FORMA.clamp(foldSp.step(dt), 0, 1);
        const cx = W / 2, cy = H / 2 - 20;
        ctx.clearRect(0, 0, W, H);

        // Subtle dark blueprint micro-grid
        ctx.save();
        ctx.strokeStyle = 'rgba(' + r + ',' + g + ',' + b + ',0.045)';
        ctx.lineWidth = 1;
        for (let gx = 10; gx < W; gx += 22) {
          ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, H); ctx.stroke();
        }
        for (let gy = 10; gy < H; gy += 22) {
          ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke();
        }
        ctx.restore();

        // Click expanding pulse ring
        if (pulseRing < 1) {
          pulseRing = Math.min(1, pulseRing + dt * 1.3);
          ctx.beginPath();
          ctx.arc(cx, cy, 48 + pulseRing * 104, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(' + r + ',' + g + ',' + b + ',' + ((1 - pulseRing) * 0.55).toFixed(3) + ')';
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }

        // 5 LARGE fanned dark-glass file cards folding smoothly inward
        const fanAlpha = FORMA.clamp(1 - (f - 0.38) * 3.2, 0, 1);
        if (fanAlpha > 0.02) {
          for (let i = 0; i < files.length; i++) {
            const fl = files[i];
            const idxOff = i - 2;
            const spread = Math.max(0.18, 1 - f * 1.35);
            const hoverY = Math.sin(elapsed * 2.2 + i * 0.65) * 4.5 * spread;
            const x = cx + idxOff * 74 * spread;
            const y = cy + Math.abs(idxOff) * 16 * spread - 6 + hoverY;
            const rot = idxOff * 0.17 * spread;

            ctx.save();
            ctx.globalAlpha = fanAlpha;
            ctx.translate(x, y);
            ctx.rotate(rot);

            ctx.save();
            ctx.shadowColor = 'rgba(0,0,0,0.62)';
            ctx.shadowBlur = 20;
            ctx.shadowOffsetY = 8;
            rrect(-36, -48, 72, 96, 12);
            const cg = ctx.createLinearGradient(-36, -48, 36, 48);
            cg.addColorStop(0, '#182438');
            cg.addColorStop(1, '#0b111d');
            ctx.fillStyle = cg;
            ctx.fill();
            ctx.restore();

            rrect(-35.5, -47.5, 71, 95, 11.5);
            ctx.strokeStyle = 'rgba(148,163,184,0.32)';
            ctx.lineWidth = 1.05;
            ctx.stroke();

            // Tag pill
            rrect(-22, -36, 44, 16, 6);
            ctx.fillStyle = 'rgba(' + r + ',' + g + ',' + b + ',0.16)';
            ctx.fill();
            ctx.fillStyle = '#7dd3fc';
            ctx.font = '700 8.5px ui-monospace, Menlo, monospace';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(fl.tag, 0, -28);

            // Micro skeleton lines
            ctx.fillStyle = 'rgba(148,163,184,0.30)';
            rrect(-22, -6, 44, 3.5, 1.75); ctx.fill();
            rrect(-22, 3, 32, 3.5, 1.75); ctx.fill();

            ctx.fillStyle = '#64748b';
            ctx.font = '600 8.5px ui-monospace, Menlo, monospace';
            ctx.fillText(fl.size, 0, 32);
            ctx.restore();
          }
        }

        // Large 3D isometric sealed .ZIP cube when folded
        if (f > 0.36) {
          const cubeScale = 48 + FORMA.smoothstep(0.36, 1.0, f) * 38;
          const solidAlpha = FORMA.smoothstep(0.48, 0.94, f);
          const floatY = Math.sin(elapsed * 2.2) * 3.5 * solidAlpha;
          drawIsoCube(cx, cy + floatY, cubeScale, solidAlpha, r, g, b);

          if (solidAlpha > 0.35) {
            ctx.save();
            ctx.globalAlpha = solidAlpha * 0.88;
            ctx.font = '700 7.5px ui-monospace, Menlo, monospace';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            for (let i = 0; i < files.length; i++) {
              const fl = files[i];
              const tx = cx + fl.cx;
              const ty = cy + fl.cy + floatY * 0.5;
              ctx.strokeStyle = 'rgba(' + r + ',' + g + ',' + b + ',0.24)';
              ctx.lineWidth = 0.9;
              ctx.beginPath();
              ctx.moveTo(tx, ty + 9);
              ctx.lineTo(cx + fl.cx * 0.52, cy + fl.cy * 0.52 + floatY);
              ctx.stroke();

              rrect(tx - 19, ty - 8, 38, 16, 8);
              ctx.fillStyle = 'rgba(11,17,29,0.92)';
              ctx.fill();
              ctx.strokeStyle = 'rgba(' + r + ',' + g + ',' + b + ',0.40)';
              ctx.stroke();

              ctx.fillStyle = '#bae6fd';
              ctx.fillText(fl.tag, tx, ty + 0.5);
            }
            ctx.restore();
          }
        }

        // Bottom live compression telemetry pill
        const frac = FORMA.smoothstep(0.08, 0.92, f);
        const sizeMb = FORMA.lerp(14.2, 1.8, frac).toFixed(1);
        const pctDrop = Math.round(FORMA.lerp(0, 87, frac));
        const deltaText = pctDrop <= 2 ? 'RAW' : '-' + pctDrop + '%';

        const pillW = 246, pillH = 28, pillX = cx - pillW / 2, pillY = H - 46;
        rrect(pillX, pillY, pillW, pillH, 14);
        ctx.fillStyle = 'rgba(11,17,29,0.94)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(' + r + ',' + g + ',' + b + ',' + (0.26 + frac * 0.34).toFixed(3) + ')';
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.fillStyle = 'rgb(' + r + ',' + g + ',' + b + ')';
        ctx.beginPath();
        ctx.arc(pillX + 15, pillY + pillH / 2, 2.8, 0, Math.PI * 2);
        ctx.fill();

        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#cbd5e1';
        ctx.font = '600 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
        ctx.fillText('14.2 MB → ' + sizeMb + ' MB · .ZIP', pillX + 26, pillY + pillH / 2 + 0.5);

        rrect(pillX + pillW - 48, pillY + 5, 42, 18, 9);
        ctx.fillStyle = 'rgba(' + r + ',' + g + ',' + b + ',0.18)';
        ctx.fill();
        ctx.textAlign = 'center';
        ctx.fillStyle = '#7dd3fc';
        ctx.font = '700 8.5px ui-monospace, SFMono-Regular, Menlo, monospace';
        ctx.fillText(deltaText, pillX + pillW - 27, pillY + pillH / 2 + 0.5);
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
      <div class="ptr-stage" id="ptrPhone">
        <canvas id="ptrCanvas"></canvas>
      </div>
    `,
    css: `
      [data-theme="light"] body { background: #f8f9fb; }
      .ptr-stage {
        width: min(340px, 92vw);
        height: min(334px, 92vh);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: grab;
        user-select: none;
        touch-action: none;
      }
      .ptr-stage:active { cursor: grabbing; }
      #ptrCanvas { width: 100%; height: 100%; display: block; }
    `,
    js: `
      const stageEl = document.getElementById('ptrPhone');
      const canvas = document.getElementById('ptrCanvas');
      const ctx = canvas.getContext('2d');
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = 340, H = 334;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.scale(dpr, dpr);

      const cardW = 242, cardH = 304, cardR = 26;
      const cardX = (W - cardW) / 2, cardY = (H - cardH) / 2;
      const headH = 38;

      const pullSp = new FORMA.Spring(0, { stiffness: 220, damping: 22 });
      let hovered = false;
      let dragging = false;
      let startY = 0;
      let snapped = false;
      let fresh = false;
      let spin = 0;
      let demoT = 0.85;
      let manualTimer = 0;

      function hexToRgb(hex) {
        const clean = (hex || '#0ea5e9').replace('#', '');
        const n = parseInt(clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean, 16);
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      function rrect(x, y, w, h, r) {
        const rr = Math.min(r, w / 2, h / 2);
        ctx.beginPath();
        ctx.moveTo(x + rr, y);
        ctx.arcTo(x + w, y, x + w, y + h, rr);
        ctx.arcTo(x + w, y + h, x, y + h, rr);
        ctx.arcTo(x, y + h, x, y, rr);
        ctx.arcTo(x, y, x + w, y, rr);
        ctx.closePath();
      }

      stageEl.addEventListener('pointerenter', () => {
        hovered = true;
        if (!dragging && manualTimer <= 0) {
          snapped = false;
          fresh = false;
          pullSp.set(64);
        }
      });
      stageEl.addEventListener('pointerleave', () => {
        hovered = false;
        dragging = false;
        if (manualTimer <= 0) {
          snapped = false;
          pullSp.set(0);
        }
      });
      stageEl.addEventListener('pointerdown', (e) => {
        dragging = true;
        snapped = false;
        fresh = false;
        manualTimer = 0;
        startY = e.clientY;
      });
      stageEl.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const dy = Math.max(0, e.clientY - startY);
        const k = Number(FORMA.params.resistance) || 0.55;
        pullSp.set(FORMA.rubberBand(dy + 42, 136, k));
      });
      window.addEventListener('pointerup', () => {
        if (!dragging) return;
        dragging = false;
        const thresh = Number(FORMA.params.threshold) || 56;
        if (pullSp.value >= thresh * 0.6) {
          snapped = true;
          manualTimer = 1.6;
          pullSp.set(48);
        } else {
          pullSp.set(hovered ? 62 : 0);
        }
      });
      stageEl.addEventListener('click', () => {
        snapped = true;
        fresh = false;
        manualTimer = 1.6;
        pullSp.set(46);
      });

      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt }) => {
        const thresh = Number(FORMA.params.threshold) || 56;
        const [ar, ag, ab] = hexToRgb(String(FORMA.params.accent || '#0ea5e9'));
        const isDark = FORMA.theme === 'dark';

        if (manualTimer > 0) {
          manualTimer -= dt;
          if (manualTimer < 0.75) {
            snapped = false;
            fresh = true;
            pullSp.set(0);
          }
          if (manualTimer <= 0) {
            fresh = false;
            if (hovered) pullSp.set(62);
          }
        } else if (!dragging && !hovered) {
          demoT = (demoT + dt) % 4.6;
          if (demoT < 1.3) {
            snapped = false; fresh = false;
            pullSp.set(0);
          } else if (demoT < 2.6) {
            snapped = false; fresh = false;
            const p = FORMA.smoothstep(1.3, 2.45, demoT);
            pullSp.set(p * 34);
          } else if (demoT < 3.45) {
            snapped = true; fresh = false;
            pullSp.set(46);
          } else {
            snapped = false; fresh = true;
            pullSp.set(0);
          }
        }

        const y = Math.max(0, pullSp.step(dt));
        spin += dt * 6.5;

        ctx.clearRect(0, 0, W, H);

        // Phone card outer shell
        ctx.save();
        ctx.shadowColor = isDark ? 'rgba(0,0,0,0.55)' : 'rgba(15,23,42,0.085)';
        ctx.shadowBlur = 32;
        ctx.shadowOffsetY = 12;
        rrect(cardX, cardY, cardW, cardH, cardR);
        ctx.fillStyle = isDark ? '#121824' : '#ffffff';
        ctx.fill();
        ctx.restore();

        rrect(cardX + 0.5, cardY + 0.5, cardW - 1, cardH - 1, cardR - 0.5);
        ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.10)' : 'rgba(203,213,225,0.58)';
        ctx.lineWidth = 1;
        ctx.stroke();

        // Clip interior viewport
        ctx.save();
        rrect(cardX + 1, cardY + 1, cardW - 2, cardH - 2, cardR - 1);
        ctx.clip();

        // Viewport tint below header
        ctx.fillStyle = isDark ? '#0e131e' : '#fafcff';
        ctx.fillRect(cardX, cardY + headH, cardW, cardH - headH);

        // Activity feed rows shifted down by pull distance y
        const listX = cardX + 14;
        const listW = cardW - 28;
        const baseListY = cardY + headH + 14 + y;

        for (let i = 0; i < 3; i++) {
          const ry = baseListY + i * 74;
          const rh = 62;
          rrect(listX, ry, listW, rh, 15);
          ctx.fillStyle = isDark ? '#161e2e' : '#ffffff';
          ctx.fill();
          ctx.strokeStyle = (i === 0 && fresh)
            ? 'rgba(' + ar + ',' + ag + ',' + ab + ',0.38)'
            : (isDark ? 'rgba(255,255,255,0.08)' : 'rgba(203,213,225,0.45)');
          ctx.lineWidth = 1;
          ctx.stroke();

          // Avatar square icon
          rrect(listX + 12, ry + 16, 30, 30, 10);
          ctx.fillStyle = i === 0
            ? 'rgba(' + ar + ',' + ag + ',' + ab + ',0.16)'
            : (isDark ? 'rgba(148,163,184,0.14)' : 'rgba(148,163,184,0.14)');
          ctx.fill();

          ctx.fillStyle = i === 0 ? '#2563eb' : 'rgba(148,163,184,0.6)';
          ctx.beginPath();
          ctx.arc(listX + 27, ry + 31, 4, 0, Math.PI * 2);
          ctx.fill();

          // Two skeleton bars
          rrect(listX + 52, ry + 21, i === 0 ? 86 : 74, 6.5, 3.25);
          ctx.fillStyle = i === 0 ? (isDark ? '#e2e8f0' : '#1e293b') : (isDark ? 'rgba(148,163,184,0.28)' : 'rgba(148,163,184,0.34)');
          ctx.fill();

          rrect(listX + 52, ry + 35, i === 0 ? 58 : 64, 5, 2.5);
          ctx.fillStyle = isDark ? 'rgba(148,163,184,0.18)' : 'rgba(148,163,184,0.22)';
          ctx.fill();

          // Right micro pill
          rrect(listX + listW - 32, ry + 28, 20, 5.5, 2.75);
          ctx.fillStyle = (i === 0 && fresh)
            ? 'rgb(' + ar + ',' + ag + ',' + ab + ')'
            : (isDark ? 'rgba(148,163,184,0.22)' : 'rgba(148,163,184,0.26)');
          ctx.fill();
        }

        // Liquid blue teardrop meniscus neck & floating spinner orb
        const cx = cardX + cardW / 2;
        const neckTop = cardY + headH;
        const ratio = FORMA.clamp(y / thresh, 0, 1.25);

        if (y > 4) {
          const dropGrad = ctx.createLinearGradient(cx, neckTop, cx, neckTop + Math.max(28, y));
          dropGrad.addColorStop(0, '#1d4ed8');
          dropGrad.addColorStop(1, 'rgb(' + ar + ',' + ag + ',' + ab + ')');

          if (!snapped) {
            const bulbY = neckTop + Math.min(54, y * 0.68);
            const neckW = Math.max(3.5, 19 - ratio * 13.5);
            const topW = 26 + (1 - Math.min(1, ratio)) * 12;
            const bulbR = 13.5;

            ctx.fillStyle = dropGrad;
            ctx.beginPath();
            ctx.moveTo(cx - topW, neckTop);
            ctx.quadraticCurveTo(cx - neckW, neckTop + (bulbY - neckTop) * 0.48, cx - bulbR, bulbY);
            ctx.arc(cx, bulbY, bulbR, Math.PI, 0, true);
            ctx.quadraticCurveTo(cx + neckW, neckTop + (bulbY - neckTop) * 0.48, cx + topW, neckTop);
            ctx.closePath();
            ctx.fill();

            // Rotating white refresh arc inside droplet head
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 2.1;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.arc(cx, bulbY, 6.2, ratio * 3.8, ratio * 3.8 + Math.PI * 1.35);
            ctx.stroke();
          } else {
            const orbY = neckTop + y * 0.54;
            ctx.save();
            ctx.shadowColor = 'rgba(' + ar + ',' + ag + ',' + ab + ',0.38)';
            ctx.shadowBlur = 14;
            ctx.fillStyle = dropGrad;
            ctx.beginPath();
            ctx.arc(cx, orbY, 13.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();

            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 2.1;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.arc(cx, orbY, 6.2, spin, spin + Math.PI * 1.35);
            ctx.stroke();
          }
        }

        // Top Activity Header bar
        ctx.fillStyle = isDark ? '#121824' : '#ffffff';
        ctx.fillRect(cardX, cardY, cardW, headH);
        ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(203,213,225,0.45)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(cardX, cardY + headH);
        ctx.lineTo(cardX + cardW, cardY + headH);
        ctx.stroke();

        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
        ctx.font = '700 12px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        ctx.fillText('Activity', cardX + 18, cardY + headH / 2 + 1);

        // Top-right header status dots
        ctx.fillStyle = '#2563eb';
        ctx.beginPath(); ctx.arc(cardX + cardW - 34, cardY + headH / 2 + 1, 2.4, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(148,163,184,0.45)';
        ctx.beginPath();
        ctx.arc(cardX + cardW - 25, cardY + headH / 2 + 1, 2.2, 0, Math.PI * 2);
        ctx.arc(cardX + cardW - 17, cardY + headH / 2 + 1, 2.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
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
    summaryZh: '深空暗黑玻璃同步胶囊，由极简云端 Idle 态悬停展开为带实时激光进度与百分比的 Syncing 态，点击确认收拢为蓝勾 Synced 徽章。',
    summaryEn: 'Dark obsidian glass pill morphing from a calm Idle cloud badge on hover into a wide Syncing laser-progress capsule and on click into a verified Synced pill.',
    tags: ['加载状态', '暗黑质感', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'cycleSec', labelZh: '同步时长', labelEn: 'Sync Duration', type: 'range', defaultValue: 3.2, min: 1.8, max: 6.0, step: 0.2, unit: 's' },
      { key: 'stiffness', labelZh: '形变刚度', labelEn: 'Morph Spring', type: 'range', defaultValue: 260, min: 150, max: 440, step: 20 },
      { key: 'accent', labelZh: '同步蓝调', labelEn: 'Sync Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="sb-wrap" id="sbWrap">
        <canvas id="sbCanvas"></canvas>
      </div>
    `,
    css: `
      [data-theme="dark"] body { background: #050608; }
      .sb-wrap {
        width: min(410px, 94vw);
        height: min(210px, 84vh);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        user-select: none;
      }
      #sbCanvas { width: 100%; height: 100%; display: block; }
    `,
    js: `
      const wrap = document.getElementById('sbWrap');
      const canvas = document.getElementById('sbCanvas');
      const ctx = canvas.getContext('2d');
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = 410, H = 210;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.scale(dpr, dpr);

      const widthSp = new FORMA.Spring(174, { stiffness: 260, damping: 24 });
      const glowSp = new FORMA.Spring(0, { stiffness: 200, damping: 22 });
      const scaleSp = new FORMA.Spring(1, { stiffness: 340, damping: 20 });

      // state: 'idle' | 'syncing' | 'synced'
      let state = 'idle';
      let syncPct = 0;
      let spinAngle = 0;
      let hovered = false;
      let idleClock = 0;

      function hexToRgb(hex) {
        const clean = (hex || '#38bdf8').replace('#', '');
        const n = parseInt(clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean, 16);
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      function rrect(x, y, w, h, r) {
        const rr = Math.min(r, w / 2, h / 2);
        ctx.beginPath();
        ctx.moveTo(x + rr, y);
        ctx.arcTo(x + w, y, x + w, y + h, rr);
        ctx.arcTo(x + w, y + h, x, y + h, rr);
        ctx.arcTo(x, y + h, x, y, rr);
        ctx.arcTo(x, y, x + w, y, rr);
        ctx.closePath();
      }

      function setState(next) {
        state = next;
        if (state === 'idle') {
          widthSp.set(174);
          glowSp.set(0);
          syncPct = 0;
        } else if (state === 'syncing') {
          widthSp.set(314);
          glowSp.set(1);
          if (syncPct < 10 || syncPct >= 99) syncPct = 14;
          scaleSp.impulse(0.6);
        } else {
          widthSp.set(196);
          glowSp.set(0.85);
          scaleSp.impulse(1.1);
        }
      }

      wrap.addEventListener('pointerenter', () => {
        hovered = true;
        if (state === 'idle') setState('syncing');
      });
      wrap.addEventListener('pointerleave', () => {
        hovered = false;
        if (state === 'syncing') setState('idle');
      });
      wrap.addEventListener('click', () => {
        if (state === 'synced') setState(hovered ? 'syncing' : 'idle');
        else setState('synced');
      });

      FORMA.onUpdate(({ params }) => {
        widthSp.stiffness = Number(params.stiffness) || 260;
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const dur = Number(FORMA.params.cycleSec) || 3.2;
        const [ar, ag, ab] = hexToRgb(String(FORMA.params.accent || '#38bdf8'));

        if (!hovered && state === 'idle') {
          idleClock += dt;
          if (idleClock > 0.95) {
            idleClock = 0;
            setState('syncing');
          }
        }
        if (state === 'syncing') {
          syncPct += (dt / dur) * 100;
          if (syncPct >= 100) {
            syncPct = 100;
            setState('synced');
          }
        }

        spinAngle += dt * 5.6;
        const w = widthSp.step(dt);
        const h = 72;
        const gl = FORMA.clamp(glowSp.step(dt), 0, 1);
        const sc = scaleSp.step(dt);
        const cx = W / 2, cy = H / 2;

        ctx.clearRect(0, 0, W, H);
        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(sc, sc);

        // Ambient cobalt-cyan aura beneath pill when syncing/synced
        if (gl > 0.02) {
          const agd = ctx.createRadialGradient(0, 6, 12, 0, 6, w * 0.72);
          agd.addColorStop(0, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.24 * gl).toFixed(3) + ')');
          agd.addColorStop(0.55, 'rgba(37,99,235,' + (0.10 * gl).toFixed(3) + ')');
          agd.addColorStop(1, 'rgba(' + ar + ',' + ag + ',' + ab + ',0)');
          ctx.fillStyle = agd;
          ctx.beginPath();
          ctx.arc(0, 6, w * 0.72, 0, Math.PI * 2);
          ctx.fill();
        }

        // Sculpted obsidian-glass pill body
        ctx.save();
        ctx.shadowColor = 'rgba(0,0,0,0.75)';
        ctx.shadowBlur = 32;
        ctx.shadowOffsetY = 14;
        const bodyGrad = ctx.createLinearGradient(0, -h / 2, 0, h / 2);
        bodyGrad.addColorStop(0, 'rgba(26,34,48,0.96)');
        bodyGrad.addColorStop(1, 'rgba(11,15,23,0.99)');
        rrect(-w / 2, -h / 2, w, h, h / 2);
        ctx.fillStyle = bodyGrad;
        ctx.fill();
        ctx.restore();

        // Inner subtle cyan progress wash + bottom laser progress bar while syncing
        if (state === 'syncing') {
          const frac = FORMA.clamp(syncPct / 100, 0.08, 1);
          ctx.save();
          rrect(-w / 2, -h / 2, w, h, h / 2);
          ctx.clip();

          const fillW = w * (0.18 + frac * 0.75);
          const wash = ctx.createLinearGradient(-w / 2, 0, -w / 2 + fillW, 0);
          wash.addColorStop(0, 'rgba(' + ar + ',' + ag + ',' + ab + ',0.24)');
          wash.addColorStop(0.7, 'rgba(37,99,235,0.10)');
          wash.addColorStop(1, 'rgba(' + ar + ',' + ag + ',' + ab + ',0)');
          ctx.fillStyle = wash;
          ctx.fillRect(-w / 2, -h / 2, fillW, h);

          // Bottom luminous cyan laser underline + leading spark
          const laserStart = -w / 2 + 24;
          const laserLen = (w - 48) * frac;
          const lg = ctx.createLinearGradient(laserStart, 0, laserStart + laserLen, 0);
          lg.addColorStop(0, 'rgba(' + ar + ',' + ag + ',' + ab + ',0.1)');
          lg.addColorStop(0.75, 'rgba(' + ar + ',' + ag + ',' + ab + ',0.92)');
          lg.addColorStop(1, '#ffffff');
          ctx.strokeStyle = lg;
          ctx.lineWidth = 2.4;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(laserStart, h / 2 - 1.5);
          ctx.lineTo(laserStart + laserLen, h / 2 - 1.5);
          ctx.stroke();

          const sparkX = laserStart + laserLen;
          const sg = ctx.createRadialGradient(sparkX, h / 2 - 1.5, 0.5, sparkX, h / 2 - 1.5, 14);
          sg.addColorStop(0, 'rgba(255,255,255,0.95)');
          sg.addColorStop(0.4, 'rgba(' + ar + ',' + ag + ',' + ab + ',0.65)');
          sg.addColorStop(1, 'rgba(' + ar + ',' + ag + ',' + ab + ',0)');
          ctx.fillStyle = sg;
          ctx.beginPath();
          ctx.arc(sparkX, h / 2 - 1.5, 14, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // Glass top specular rim border
        rrect(-w / 2 + 0.6, -h / 2 + 0.6, w - 1.2, h - 1.2, (h - 1.2) / 2);
        const rimGrad = ctx.createLinearGradient(0, -h / 2, 0, h / 2);
        const breathRim = 0.20 + Math.sin(elapsed * 2.2) * 0.04;
        rimGrad.addColorStop(0, 'rgba(255,255,255,' + (breathRim + gl * 0.14).toFixed(3) + ')');
        rimGrad.addColorStop(0.5, 'rgba(148,163,184,0.14)');
        rimGrad.addColorStop(1, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.14 + gl * 0.36).toFixed(3) + ')');
        ctx.strokeStyle = rimGrad;
        ctx.lineWidth = 1.2;
        ctx.stroke();

        // Icon + Label + Percentage
        const icoX = -w / 2 + 30;
        ctx.textBaseline = 'middle';

        if (state === 'idle') {
          // Crisp minimalist cloud outline icon
          ctx.strokeStyle = '#94a3b8';
          ctx.lineWidth = 1.75;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.beginPath();
          ctx.arc(icoX - 4, 2, 4.5, Math.PI * 0.5, Math.PI * 1.48);
          ctx.arc(icoX + 1.5, -2, 5.2, Math.PI * 1.05, Math.PI * 1.92);
          ctx.arc(icoX + 6.2, 2.2, 3.8, Math.PI * 1.55, Math.PI * 0.5);
          ctx.closePath();
          ctx.stroke();

          ctx.textAlign = 'left';
          ctx.fillStyle = '#e2e8f0';
          ctx.font = '600 15.5px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          ctx.fillText('Idle', icoX + 19, 1);
        } else if (state === 'syncing') {
          // Rotating cyan sync arc
          ctx.beginPath();
          ctx.arc(icoX, 0, 9.5, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(148,163,184,0.24)';
          ctx.lineWidth = 2.2;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(icoX, 0, 9.5, spinAngle, spinAngle + Math.PI * 1.15);
          ctx.strokeStyle = 'rgb(' + ar + ',' + ag + ',' + ab + ')';
          ctx.lineWidth = 2.4;
          ctx.lineCap = 'round';
          ctx.stroke();

          ctx.textAlign = 'left';
          ctx.fillStyle = '#f8fafc';
          ctx.font = '600 15.5px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          ctx.fillText('Syncing', icoX + 20, 1);

          ctx.textAlign = 'right';
          ctx.fillStyle = '#7dd3fc';
          ctx.font = '600 13.5px ui-monospace, SFMono-Regular, Menlo, monospace';
          ctx.fillText(Math.round(syncPct) + '%', w / 2 - 24, 1);
        } else {
          // Verified cyan circle checkmark
          const cg = ctx.createLinearGradient(icoX - 10, -10, icoX + 10, 10);
          cg.addColorStop(0, '#38bdf8');
          cg.addColorStop(1, '#2563eb');
          ctx.fillStyle = cg;
          ctx.beginPath();
          ctx.arc(icoX, 0, 10.5, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 2.2;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.beginPath();
          ctx.moveTo(icoX - 4.2, 0.4);
          ctx.lineTo(icoX - 1.2, 3.4);
          ctx.lineTo(icoX + 4.8, -3.2);
          ctx.stroke();

          ctx.textAlign = 'left';
          ctx.fillStyle = '#f8fafc';
          ctx.font = '600 15.5px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          ctx.fillText('Synced', icoX + 20, 1);
        }

        ctx.restore();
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
        <canvas id="wzCanvas"></canvas>
      </div>
    `,
    css: `
      [data-theme="light"] body { background: #ffffff; }
      .wz-stage {
        width: min(460px, 94vw);
        height: min(190px, 78vh);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        user-select: none;
      }
      #wzCanvas { width: 100%; height: 100%; display: block; }
    `,
    js: `
      const stageEl = document.getElementById('wzStage');
      const canvas = document.getElementById('wzCanvas');
      const ctx = canvas.getContext('2d');
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = 460, H = 190;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.scale(dpr, dpr);

      const labels = ['Specs', 'Style', 'Bake', 'Ship'];
      const nodeXs = [68, 176, 284, 392];
      const railY = 82;

      const idle = FORMA.createIdleController(stageEl, 2600);
      const fillSp = new FORMA.Spring(1 / 3, { stiffness: 250, damping: 24 });
      const nodeSps = labels.map(() => new FORMA.Spring(1, { stiffness: 300, damping: 16 }));

      let step = 1;
      let timer = 0.0;
      let hoverIdx = -1;

      function hexToRgb(hex) {
        const clean = (hex || '#2563eb').replace('#', '');
        const n = parseInt(clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean, 16);
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      function setStep(idx) {
        step = ((idx % 4) + 4) % 4;
        fillSp.set(step / 3);
        nodeSps[step].impulse(2.0);
      }

      stageEl.addEventListener('pointermove', (e) => {
        const r = stageEl.getBoundingClientRect();
        const px = ((e.clientX - r.left) / r.width) * W;
        let best = -1, bestD = 42;
        for (let i = 0; i < 4; i++) {
          const d = Math.abs(px - nodeXs[i]);
          if (d < bestD) { bestD = d; best = i; }
        }
        hoverIdx = best;
      });
      stageEl.addEventListener('pointerleave', () => { hoverIdx = -1; });
      stageEl.addEventListener('click', (e) => {
        idle.markInput();
        timer = 0;
        const r = stageEl.getBoundingClientRect();
        const px = ((e.clientX - r.left) / r.width) * W;
        let clicked = -1, bestD = 42;
        for (let i = 0; i < 4; i++) {
          const d = Math.abs(px - nodeXs[i]);
          if (d < bestD) { bestD = d; clicked = i; }
        }
        setStep(clicked >= 0 ? clicked : step + 1);
      });

      FORMA.onUpdate(({ params }) => {
        const st = Number(params.stiffness) || 300;
        nodeSps.forEach(sp => { sp.stiffness = st; });
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const interval = Number(FORMA.params.stepDelay) || 1.05;
        const [ar, ag, ab] = hexToRgb(String(FORMA.params.accent || '#2563eb'));
        const isDark = FORMA.theme === 'dark';

        if (idle.idle) {
          timer += dt;
          if (timer >= interval) {
            timer = 0;
            setStep(step + 1);
          }
        }

        const f = FORMA.clamp(fillSp.step(dt), 0, 1);
        ctx.clearRect(0, 0, W, H);

        // Background track rail
        ctx.strokeStyle = isDark ? 'rgba(148,163,184,0.22)' : 'rgba(203,213,225,0.75)';
        ctx.lineWidth = 2.6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(nodeXs[0], railY);
        ctx.lineTo(nodeXs[3], railY);
        ctx.stroke();

        // Active glowing blue fill rail
        const fillEndX = nodeXs[0] + (nodeXs[3] - nodeXs[0]) * f;
        if (fillEndX > nodeXs[0] + 1) {
          const fg = ctx.createLinearGradient(nodeXs[0], railY, fillEndX, railY);
          fg.addColorStop(0, 'rgb(' + ar + ',' + ag + ',' + ab + ')');
          fg.addColorStop(1, '#38bdf8');
          ctx.strokeStyle = fg;
          ctx.lineWidth = 2.8;
          ctx.beginPath();
          ctx.moveTo(nodeXs[0], railY);
          ctx.lineTo(fillEndX, railY);
          ctx.stroke();
        }

        // 4 step nodes
        for (let i = 0; i < 4; i++) {
          const nx = nodeXs[i];
          const sc = nodeSps[i].step(dt) + (hoverIdx === i ? 0.05 : 0);
          const isDone = i < step;
          const isCur = i === step;
          const rad = 21;

          ctx.save();
          ctx.translate(nx, railY);
          ctx.scale(sc, sc);

          // Soft concentric breathing halo on active step
          if (isCur) {
            const pulse = 1 + Math.sin(elapsed * 3.0) * 0.07;
            ctx.beginPath();
            ctx.arc(0, 0, (rad + 7.5) * pulse, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(' + ar + ',' + ag + ',' + ab + ',0.13)';
            ctx.fill();
            ctx.strokeStyle = 'rgba(' + ar + ',' + ag + ',' + ab + ',0.22)';
            ctx.lineWidth = 1.2;
            ctx.stroke();
          }

          // Node circle body
          ctx.beginPath();
          ctx.arc(0, 0, rad, 0, Math.PI * 2);
          if (isDone) {
            ctx.save();
            ctx.shadowColor = 'rgba(' + ar + ',' + ag + ',' + ab + ',0.32)';
            ctx.shadowBlur = 14;
            ctx.shadowOffsetY = 5;
            const cg = ctx.createLinearGradient(-rad, -rad, rad, rad);
            cg.addColorStop(0, '#3b82f6');
            cg.addColorStop(1, 'rgb(' + ar + ',' + ag + ',' + ab + ')');
            ctx.fillStyle = cg;
            ctx.fill();
            ctx.restore();
          } else {
            ctx.fillStyle = isDark ? '#141925' : '#ffffff';
            ctx.fill();
            ctx.strokeStyle = isCur
              ? 'rgb(' + ar + ',' + ag + ',' + ab + ')'
              : (isDark ? 'rgba(148,163,184,0.28)' : 'rgba(203,213,225,0.82)');
            ctx.lineWidth = isCur ? 2.4 : 1.6;
            ctx.stroke();
          }

          // Checkmark or step number
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          if (isDone) {
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 2.6;
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            ctx.beginPath();
            ctx.moveTo(-6, 0.5);
            ctx.lineTo(-1.5, 5);
            ctx.lineTo(6.8, -4.8);
            ctx.stroke();
          } else {
            ctx.fillStyle = isCur ? 'rgb(' + ar + ',' + ag + ',' + ab + ')' : '#94a3b8';
            ctx.font = '700 13.5px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
            ctx.fillText(String(i + 1), 0, 1);
          }

          ctx.restore();

          // Step caption label below circle
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = isCur
            ? (isDark ? '#f8fafc' : '#0f172a')
            : (isDone ? '#64748b' : '#94a3b8');
          ctx.font = (isCur ? '700' : '550') + ' 12px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          ctx.fillText(labels[i], nx, railY + 38);
        }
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
    summaryZh: '纯白舞台上的水平下载进度条胶囊，左侧环形下载箭头与右侧百分比在抵达 100% 时优雅变形为钴蓝确认勾选与 Open 按钮。',
    summaryEn: 'Crisp white download capsule on Canvas with circular arrow ring, glowing progress bar, and tabular percentage morphing into a blue checkmark and Open pill at 100%.',
    tags: ['加载状态', '拖拽传输'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'bandwidth', labelZh: '传输速度', labelEn: 'Download Speed', type: 'range', defaultValue: 5.8, min: 2.0, max: 12.0, step: 0.4, unit: 'MB/s' },
      { key: 'glowEdge', labelZh: '前沿辉光', labelEn: 'Edge Glow', type: 'range', defaultValue: 1.0, min: 0.2, max: 1.6, step: 0.1 },
      { key: 'accent', labelZh: '进度蓝调', labelEn: 'Bar Accent', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
      <div class="dl-stage" id="dlCard">
        <canvas id="dlCanvas"></canvas>
      </div>
    `,
    css: `
      [data-theme="light"] body { background: #ffffff; }
      .dl-stage {
        width: min(440px, 94vw);
        height: min(170px, 76vh);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        user-select: none;
      }
      #dlCanvas { width: 100%; height: 100%; display: block; }
    `,
    js: `
      const stageEl = document.getElementById('dlCard');
      const canvas = document.getElementById('dlCanvas');
      const ctx = canvas.getContext('2d');
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = 440, H = 170;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.scale(dpr, dpr);

      const TOTAL_MB = 14.8;
      const hoverSp = new FORMA.Spring(0, { stiffness: 200, damping: 22 });
      const doneSp = new FORMA.Spring(0, { stiffness: 260, damping: 22 });
      const scaleSp = new FORMA.Spring(1, { stiffness: 340, damping: 20 });

      let progress = 0.14;
      let holdDone = 0;

      function hexToRgb(hex) {
        const clean = (hex || '#2563eb').replace('#', '');
        const n = parseInt(clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean, 16);
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      function rrect(x, y, w, h, r) {
        const rr = Math.min(r, w / 2, h / 2);
        ctx.beginPath();
        ctx.moveTo(x + rr, y);
        ctx.arcTo(x + w, y, x + w, y + h, rr);
        ctx.arcTo(x + w, y + h, x, y + h, rr);
        ctx.arcTo(x, y + h, x, y, rr);
        ctx.arcTo(x, y, x + w, y, rr);
        ctx.closePath();
      }

      function restart() {
        progress = 0.04;
        holdDone = 0;
        doneSp.set(0);
      }

      stageEl.addEventListener('pointerenter', () => hoverSp.set(1));
      stageEl.addEventListener('pointerleave', () => { hoverSp.set(0); scaleSp.set(1); });
      stageEl.addEventListener('pointerdown', () => scaleSp.set(0.985));
      window.addEventListener('pointerup', () => scaleSp.set(1));
      stageEl.addEventListener('click', () => {
        scaleSp.impulse(0.6);
        if (progress >= 0.999) restart();
        else progress = 0.22;
      });

      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt, elapsed }) => {
        const bw = Number(FORMA.params.bandwidth) || 5.8;
        const glow = Number(FORMA.params.glowEdge) || 1.0;
        const [ar, ag, ab] = hexToRgb(String(FORMA.params.accent || '#2563eb'));
        const isDark = FORMA.theme === 'dark';

        const hv = FORMA.clamp(hoverSp.step(dt), 0, 1);
        const sc = scaleSp.step(dt);

        if (progress < 1) {
          const jitter = 1 + Math.sin(elapsed * 4.2) * 0.08 + hv * 0.35;
          progress = Math.min(1, progress + (dt * bw * jitter) / TOTAL_MB);
          doneSp.set(progress >= 0.999 ? 1 : 0);
        } else {
          doneSp.set(1);
          holdDone += dt;
          if (holdDone > 2.0) restart();
        }

        const dn = FORMA.clamp(doneSp.step(dt), 0, 1);

        ctx.clearRect(0, 0, W, H);
        ctx.save();
        ctx.translate(W / 2, H / 2 - hv * 1.5);
        ctx.scale(sc, sc);

        const cw = 396, ch = 74;
        ctx.save();
        ctx.shadowColor = isDark ? 'rgba(0,0,0,0.48)' : 'rgba(15,23,42,0.085)';
        ctx.shadowBlur = 30;
        ctx.shadowOffsetY = 12;
        rrect(-cw / 2, -ch / 2, cw, ch, 20);
        ctx.fillStyle = isDark ? '#141925' : '#ffffff';
        ctx.fill();
        ctx.restore();

        rrect(-cw / 2 + 0.5, -ch / 2 + 0.5, cw - 1, ch - 1, 19.5);
        ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.10)' : 'rgba(203,213,225,0.58)';
        ctx.lineWidth = 1;
        ctx.stroke();

        // Left circular download ring / completed blue badge
        const rx = -cw / 2 + 34, ry = 0, rr = 17.5;
        ctx.beginPath();
        ctx.arc(rx, ry, rr, 0, Math.PI * 2);
        ctx.strokeStyle = isDark ? 'rgba(148,163,184,0.20)' : 'rgba(203,213,225,0.65)';
        ctx.lineWidth = 2.2;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(rx, ry, rr, -Math.PI / 2, -Math.PI / 2 + progress * Math.PI * 2);
        ctx.strokeStyle = 'rgb(' + ar + ',' + ag + ',' + ab + ')';
        ctx.lineWidth = 2.4;
        ctx.lineCap = 'round';
        ctx.stroke();

        if (dn > 0.02) {
          ctx.save();
          ctx.globalAlpha = dn;
          const cg = ctx.createLinearGradient(rx - rr, ry - rr, rx + rr, ry + rr);
          cg.addColorStop(0, '#3b82f6');
          cg.addColorStop(1, 'rgb(' + ar + ',' + ag + ',' + ab + ')');
          ctx.fillStyle = cg;
          ctx.beginPath();
          ctx.arc(rx, ry, rr * (0.65 + dn * 0.35), 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 2.3;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.beginPath();
          ctx.moveTo(rx - 5.5, ry + 0.5);
          ctx.lineTo(rx - 1.5, ry + 4.5);
          ctx.lineTo(rx + 6, ry - 4.2);
          ctx.stroke();
          ctx.restore();
        }

        if (dn < 0.95) {
          ctx.save();
          ctx.globalAlpha = 1 - dn;
          ctx.strokeStyle = 'rgb(' + ar + ',' + ag + ',' + ab + ')';
          ctx.lineWidth = 2.0;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.beginPath();
          ctx.moveTo(rx, ry - 6); ctx.lineTo(rx, ry + 5.5);
          ctx.moveTo(rx - 4, ry + 1.5); ctx.lineTo(rx, ry + 5.5); ctx.lineTo(rx + 4, ry + 1.5);
          ctx.stroke();
          ctx.restore();
        }

        // Middle: filename + size + glowing progress bar
        const mx = -cw / 2 + 66;
        const mw = 240;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
        ctx.font = '650 13.5px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        ctx.fillText('forma-pack.zip', mx, -10);

        if (dn > 0.2) {
          ctx.save();
          ctx.globalAlpha = dn;
          ctx.fillStyle = '#38bdf8';
          ctx.font = '600 11px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          ctx.fillText('Saved', mx + 106, -9.5);
          ctx.restore();
        }

        ctx.textAlign = 'right';
        ctx.fillStyle = '#94a3b8';
        ctx.font = '500 10.5px ui-monospace, SFMono-Regular, Menlo, monospace';
        ctx.fillText('14.8 MB', mx + mw, -9.5);

        // Progress track
        const barY = 10, barH = 5;
        rrect(mx, barY, mw, barH, 2.5);
        ctx.fillStyle = isDark ? 'rgba(148,163,184,0.22)' : 'rgba(203,213,225,0.52)';
        ctx.fill();

        const fw = Math.max(8, mw * progress);
        const bg = ctx.createLinearGradient(mx, 0, mx + fw, 0);
        bg.addColorStop(0, 'rgb(' + ar + ',' + ag + ',' + ab + ')');
        bg.addColorStop(1, '#38bdf8');
        rrect(mx, barY, fw, barH, 2.5);
        ctx.fillStyle = bg;
        ctx.fill();

        // Luminous leading orb glow at progress tip
        if (progress < 0.995) {
          const tipX = mx + fw;
          const tg = ctx.createRadialGradient(tipX, barY + barH / 2, 0.5, tipX, barY + barH / 2, 16 * glow);
          tg.addColorStop(0, 'rgba(255,255,255,0.95)');
          tg.addColorStop(0.35, 'rgba(56,189,248,' + (0.68 * glow).toFixed(3) + ')');
          tg.addColorStop(1, 'rgba(56,189,248,0)');
          ctx.fillStyle = tg;
          ctx.beginPath();
          ctx.arc(tipX, barY + barH / 2, 16 * glow, 0, Math.PI * 2);
          ctx.fill();
        }

        // Right: live percentage or Open pill
        const rightX = cw / 2 - 20;
        if (dn < 0.95) {
          ctx.save();
          ctx.globalAlpha = 1 - dn;
          ctx.textAlign = 'right';
          ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
          ctx.font = '700 14px ui-monospace, SFMono-Regular, Menlo, monospace';
          ctx.fillText(Math.round(progress * 100) + '%', rightX, 1);
          ctx.restore();
        }

        if (dn > 0.05) {
          ctx.save();
          ctx.globalAlpha = dn;
          const bw = 56, bh = 28;
          ctx.translate(rightX - bw / 2, 0);
          ctx.scale(0.8 + dn * 0.2, 0.8 + dn * 0.2);
          const og = ctx.createLinearGradient(-bw / 2, -bh / 2, bw / 2, bh / 2);
          og.addColorStop(0, '#3b82f6');
          og.addColorStop(1, 'rgb(' + ar + ',' + ag + ',' + ab + ')');
          rrect(-bw / 2, -bh / 2, bw, bh, bh / 2);
          ctx.fillStyle = og;
          ctx.fill();

          ctx.textAlign = 'center';
          ctx.fillStyle = '#ffffff';
          ctx.font = '650 11.5px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          ctx.fillText('Open', 0, 0.5);
          ctx.restore();
        }

        ctx.restore();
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
        <canvas id="upCanvas"></canvas>
      </div>
    `,
    css: `
      [data-theme="dark"] body { background: #050608; }
      .up-stage {
        position: relative;
        width: min(470px, 96vw);
        height: min(210px, 84vh);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        user-select: none;
      }
      #upCanvas { width: 100%; height: 100%; display: block; }
    `,
    js: `
      const stageEl = document.getElementById('upStage');
      const canvas = document.getElementById('upCanvas');
      const ctx = canvas.getContext('2d');
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = 470, H = 210;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.scale(dpr, dpr);

      const hoverSp = new FORMA.Spring(0, { stiffness: 200, damping: 22 });
      const scaleSp = new FORMA.Spring(1, { stiffness: 320, damping: 22 });
      let phase = 'ready'; // 'ready' | 'busy' | 'done'
      let phaseT = 0;
      let spinAngle = 0;
      let icoAngle = 0;

      function hexToRgb(hex) {
        const clean = (hex || '#3b82f6').replace('#', '');
        const n = parseInt(clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean, 16);
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      function rrect(x, y, w, h, r) {
        const rr = Math.min(r, w / 2, h / 2);
        ctx.beginPath();
        ctx.moveTo(x + rr, y);
        ctx.arcTo(x + w, y, x + w, y + h, rr);
        ctx.arcTo(x + w, y + h, x, y + h, rr);
        ctx.arcTo(x, y + h, x, y, rr);
        ctx.arcTo(x, y, x + w, y, rr);
        ctx.closePath();
      }

      function setPhase(next) {
        phase = next;
        phaseT = 0;
        scaleSp.impulse(0.7);
      }

      stageEl.addEventListener('pointerenter', () => hoverSp.set(1));
      stageEl.addEventListener('pointerleave', () => { hoverSp.set(0); scaleSp.set(1); });
      stageEl.addEventListener('pointerdown', () => scaleSp.set(0.98));
      window.addEventListener('pointerup', () => scaleSp.set(1));
      stageEl.addEventListener('click', () => {
        if (phase === 'ready') setPhase('busy');
        else if (phase === 'busy') setPhase('done');
        else setPhase('ready');
      });

      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt, elapsed }) => {
        const pace = Number(FORMA.params.pulseSpeed) || 1.0;
        const glow = Number(FORMA.params.borderGlow) || 0.9;
        const [ar, ag, ab] = hexToRgb(String(FORMA.params.accent || '#3b82f6'));

        const hv = FORMA.clamp(hoverSp.step(dt), 0, 1);
        const sc = scaleSp.step(dt);

        icoAngle += dt * (phase === 'busy' ? 3.8 : 0.65) * pace;
        spinAngle += dt * 6.2;

        if (phase === 'busy') {
          phaseT += dt * pace;
          if (phaseT >= 1.9) setPhase('done');
        } else if (phase === 'done') {
          phaseT += dt * pace;
          if (phaseT >= 1.6) setPhase('ready');
        }

        const cx = W / 2, cy = H / 2;
        const pw = 406, ph = 66, pr = 22;
        const breath = 0.55 + Math.sin(elapsed * 2.1 * pace) * 0.45;

        ctx.clearRect(0, 0, W, H);
        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(sc, sc);

        // Rich breathing radial cobalt-blue bloom behind Restart button
        const btnCx = pw / 2 - 58;
        const bloomR = 96 + breath * 22 + hv * 16;
        const bgd = ctx.createRadialGradient(btnCx, 2, 10, btnCx, 2, bloomR);
        bgd.addColorStop(0, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + FORMA.clamp((0.36 + breath * 0.22 + hv * 0.14) * glow, 0, 0.85).toFixed(3) + ')');
        bgd.addColorStop(0.5, 'rgba(37,99,235,' + ((0.14 + breath * 0.08) * glow).toFixed(3) + ')');
        bgd.addColorStop(1, 'rgba(' + ar + ',' + ag + ',' + ab + ',0)');
        ctx.fillStyle = bgd;
        ctx.beginPath();
        ctx.arc(btnCx, 2, bloomR, 0, Math.PI * 2);
        ctx.fill();

        // Main obsidian glass banner shell
        ctx.save();
        ctx.shadowColor = 'rgba(0,0,0,0.72)';
        ctx.shadowBlur = 36;
        ctx.shadowOffsetY = 16;
        const shellG = ctx.createLinearGradient(0, -ph / 2, 0, ph / 2);
        shellG.addColorStop(0, 'rgba(25,35,52,0.96)');
        shellG.addColorStop(1, 'rgba(11,16,25,0.99)');
        rrect(-pw / 2, -ph / 2, pw, ph, pr);
        ctx.fillStyle = shellG;
        ctx.fill();
        ctx.restore();

        // Bottom cyan laser progress bar during Installing phase
        if (phase === 'busy') {
          const frac = FORMA.clamp(phaseT / 1.85, 0.05, 1);
          ctx.save();
          rrect(-pw / 2, -ph / 2, pw, ph, pr);
          ctx.clip();
          const lg = ctx.createLinearGradient(-pw / 2, 0, -pw / 2 + pw * frac, 0);
          lg.addColorStop(0, 'rgba(56,189,248,0)');
          lg.addColorStop(0.75, '#38bdf8');
          lg.addColorStop(1, '#e0f2fe');
          ctx.strokeStyle = lg;
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.moveTo(-pw / 2 + 12, ph / 2 - 1.5);
          ctx.lineTo(-pw / 2 + pw * frac, ph / 2 - 1.5);
          ctx.stroke();
          ctx.restore();
        }

        // Glass bevel border
        rrect(-pw / 2 + 0.6, -ph / 2 + 0.6, pw - 1.2, ph - 1.2, pr - 0.6);
        const rimG = ctx.createLinearGradient(0, -ph / 2, 0, ph / 2);
        rimG.addColorStop(0, 'rgba(255,255,255,' + (0.18 + hv * 0.08).toFixed(3) + ')');
        rimG.addColorStop(0.55, 'rgba(148,163,184,0.16)');
        rimG.addColorStop(1, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.18 + breath * 0.14).toFixed(3) + ')');
        ctx.strokeStyle = rimG;
        ctx.lineWidth = 1.15;
        ctx.stroke();

        // Left circular refresh icon well
        const icoX = -pw / 2 + 34;
        ctx.beginPath();
        ctx.arc(icoX, 0, 18, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(56,189,248,0.12)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(56,189,248,0.28)';
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.save();
        ctx.translate(icoX, 0);
        ctx.rotate(icoAngle);
        ctx.strokeStyle = '#7dd3fc';
        ctx.lineWidth = 1.8;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(0, 0, 6.8, 0.25, Math.PI - 0.35);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, 0, 6.8, Math.PI + 0.25, Math.PI * 2 - 0.35);
        ctx.stroke();
        ctx.restore();

        // Title & Subtitle copy
        const textX = -pw / 2 + 66;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#f8fafc';
        ctx.font = '650 14px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        const titleTxt = phase === 'ready' ? 'Version 2.5 ready' : (phase === 'busy' ? 'Installing v2.5...' : 'Updated to v2.5');
        const subTxt = phase === 'ready' ? 'Performance & polish' : (phase === 'busy' ? 'Applying update' : 'Up to date');
        ctx.fillText(titleTxt, textX, -8);

        ctx.fillStyle = '#64748b';
        ctx.font = '500 11px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        ctx.fillText(subTxt, textX, 11);

        // Right glossy cobalt pill button (Restart / Spinner / Check)
        const bw = 96, bh = 38;
        const bx = pw / 2 - 14 - bw;
        const by = -bh / 2;

        ctx.save();
        ctx.shadowColor = 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.48 + breath * 0.22 + hv * 0.16).toFixed(3) + ')';
        ctx.shadowBlur = 22 + breath * 8;
        ctx.shadowOffsetY = 6;
        const btnG = ctx.createLinearGradient(bx, by, bx + bw, by + bh);
        btnG.addColorStop(0, '#60a5fa');
        btnG.addColorStop(0.55, 'rgb(' + ar + ',' + ag + ',' + ab + ')');
        btnG.addColorStop(1, '#2563eb');
        rrect(bx, by, bw, bh, bh / 2);
        ctx.fillStyle = btnG;
        ctx.fill();
        ctx.restore();

        rrect(bx + 0.5, by + 0.5, bw - 1, bh - 1, (bh - 1) / 2);
        ctx.strokeStyle = 'rgba(255,255,255,0.34)';
        ctx.lineWidth = 1;
        ctx.stroke();

        const bMidX = bx + bw / 2;
        if (phase === 'ready') {
          ctx.textAlign = 'center';
          ctx.fillStyle = '#ffffff';
          ctx.font = '650 13px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          ctx.fillText('Restart', bMidX, 0.5);
        } else if (phase === 'busy') {
          ctx.strokeStyle = 'rgba(255,255,255,0.32)';
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.arc(bMidX, 0, 7.5, 0, Math.PI * 2);
          ctx.stroke();
          ctx.strokeStyle = '#ffffff';
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.arc(bMidX, 0, 7.5, spinAngle, spinAngle + Math.PI * 1.25);
          ctx.stroke();
        } else {
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 2.5;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.beginPath();
          ctx.moveTo(bMidX - 6, 0.5);
          ctx.lineTo(bMidX - 1.5, 5);
          ctx.lineTo(bMidX + 6.5, -4.5);
          ctx.stroke();
        }

        ctx.restore();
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
    summaryZh: '深空路径追踪视窗，双并发四角白框激光扫描分块逐块将经纬线框球体收敛为高对比蓝宝石光学着色球。',
    summaryEn: 'Dark path-tracing viewport where twin concurrent bracketed laser-scanned buckets resolve a wireframe sphere into a photoreal glowing sapphire studio orb.',
    tags: ['加载状态', '设计工具', '暗黑质感'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'renderSpeed', labelZh: '采样速度', labelEn: 'Sample Speed', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.2, step: 0.05, unit: 'x' },
      { key: 'glowBoost', labelZh: '着色辉光', labelEn: 'Shading Glow', type: 'range', defaultValue: 1.1, min: 0.5, max: 1.5, step: 0.1 },
      { key: 'accent', labelZh: '球体蓝调', labelEn: 'Sphere Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="rt-stage" id="rtBox">
        <canvas id="rtCanvas"></canvas>
      </div>
    `,
    css: `
      [data-theme="dark"] body { background: #040507; }
      .rt-stage {
        width: min(460px, 96vw);
        height: min(326px, 92vh);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        user-select: none;
      }
      #rtCanvas { width: 100%; height: 100%; display: block; }
    `,
    js: `
      const box = document.getElementById('rtBox');
      const canvas = document.getElementById('rtCanvas');
      const ctx = canvas.getContext('2d');

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = 460, H = 326;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.scale(dpr, dpr);

      const frameX = 42, frameY = 30, frameW = 376, frameH = 266, frameR = 20;
      const vpX = frameX + 12, vpY = frameY + 12, vpW = frameW - 24, vpH = 208;
      const COLS = 4, ROWS = 3;
      const TW = vpW / COLS, TH = vpH / ROWS;
      const cx = vpX + vpW / 2, cy = vpY + vpH / 2 - 4, SR = 60;

      // Center-outward bucket order across 4x3 grid
      const order = [5, 6, 1, 2, 7, 10, 9, 4, 0, 3, 11, 8];
      const hoverSp = new FORMA.Spring(0, { stiffness: 180, damping: 22 });
      let progressTiles = 0.12;
      let holdDone = 0;

      function hexToRgb(hex) {
        const clean = (hex || '#38bdf8').replace('#', '');
        const n = parseInt(clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean, 16);
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      function rrect(x, y, w, h, r) {
        const rr = Math.min(r, w / 2, h / 2);
        ctx.beginPath();
        ctx.moveTo(x + rr, y);
        ctx.arcTo(x + w, y, x + w, y + h, rr);
        ctx.arcTo(x + w, y + h, x, y + h, rr);
        ctx.arcTo(x, y + h, x, y, rr);
        ctx.arcTo(x, y, x + w, y, rr);
        ctx.closePath();
      }

      function drawWireScene() {
        ctx.fillStyle = '#060a13';
        ctx.fillRect(vpX, vpY, vpW, vpH);

        // Bucket grid lines
        ctx.strokeStyle = 'rgba(148,163,184,0.10)';
        ctx.lineWidth = 1;
        for (let c = 1; c < COLS; c++) {
          ctx.beginPath(); ctx.moveTo(vpX + c * TW, vpY); ctx.lineTo(vpX + c * TW, vpY + vpH); ctx.stroke();
        }
        for (let r = 1; r < ROWS; r++) {
          ctx.beginPath(); ctx.moveTo(vpX, vpY + r * TH); ctx.lineTo(vpX + vpW, vpY + r * TH); ctx.stroke();
        }

        // Crisp 3D latitude/longitude wireframe sphere underlay
        ctx.strokeStyle = 'rgba(148,180,225,0.22)';
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.arc(cx, cy, SR, 0, Math.PI * 2);
        ctx.stroke();
        for (let k = -2; k <= 2; k++) {
          const rx = Math.max(10, Math.abs(k) * 21 + 10);
          ctx.beginPath();
          ctx.ellipse(cx, cy, rx, SR, 0, 0, Math.PI * 2);
          ctx.stroke();
          const ry = Math.max(8, Math.abs(k) * 20 + 8);
          ctx.beginPath();
          ctx.ellipse(cx, cy, SR, ry, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      function drawShadedScene(r, g, b, glow) {
        const bg = ctx.createRadialGradient(cx, cy, 14, cx, cy, 210);
        bg.addColorStop(0, 'rgba(' + r + ',' + g + ',' + b + ',' + (0.28 * glow).toFixed(3) + ')');
        bg.addColorStop(0.5, 'rgba(16,32,62,0.92)');
        bg.addColorStop(1, '#060a14');
        ctx.fillStyle = bg;
        ctx.fillRect(vpX, vpY, vpW, vpH);

        // Floor specular reflection under sphere
        const floor = ctx.createRadialGradient(cx, cy + SR + 16, 4, cx, cy + SR + 16, 88);
        floor.addColorStop(0, 'rgba(' + r + ',' + g + ',' + b + ',0.45)');
        floor.addColorStop(1, 'rgba(' + r + ',' + g + ',' + b + ',0)');
        ctx.fillStyle = floor;
        ctx.beginPath();
        ctx.ellipse(cx, cy + SR + 14, 84, 16, 0, 0, Math.PI * 2);
        ctx.fill();

        // Ambient sapphire outer bloom
        const bloom = ctx.createRadialGradient(cx - 10, cy - 12, SR * 0.45, cx, cy, SR * 1.85);
        bloom.addColorStop(0, 'rgba(' + r + ',' + g + ',' + b + ',' + (0.36 * glow).toFixed(3) + ')');
        bloom.addColorStop(0.5, 'rgba(37,99,235,' + (0.18 * glow).toFixed(3) + ')');
        bloom.addColorStop(1, 'rgba(' + r + ',' + g + ',' + b + ',0)');
        ctx.fillStyle = bloom;
        ctx.beginPath();
        ctx.arc(cx, cy, SR * 1.85, 0, Math.PI * 2);
        ctx.fill();

        // Vivid high-contrast glossy electric-blue 3D sphere
        const sg = ctx.createRadialGradient(cx - 22, cy - 24, 4, cx, cy, SR);
        sg.addColorStop(0, '#ffffff');
        sg.addColorStop(0.18, '#bae6fd');
        sg.addColorStop(0.46, '#38bdf8');
        sg.addColorStop(0.76, '#1d4ed8');
        sg.addColorStop(1, '#091436');
        ctx.fillStyle = sg;
        ctx.beginPath();
        ctx.arc(cx, cy, SR, 0, Math.PI * 2);
        ctx.fill();

        // Crisp upper-left studio softbox specular highlight
        const spec = ctx.createRadialGradient(cx - 24, cy - 26, 1, cx - 24, cy - 26, 28);
        spec.addColorStop(0, 'rgba(255,255,255,0.92)');
        spec.addColorStop(0.45, 'rgba(224,242,254,0.34)');
        spec.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = spec;
        ctx.beginPath();
        ctx.arc(cx, cy, SR, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = 'rgba(186,230,253,0.32)';
        ctx.lineWidth = 1.1;
        ctx.stroke();
      }

      function drawBucketReticle(idx, partial, r, g, b) {
        const bx = vpX + (idx % COLS) * TW;
        const by = vpY + Math.floor(idx / COLS) * TH;
        const scanY = by + TH * partial;

        // Glowing scanline laser
        const lg = ctx.createLinearGradient(bx, scanY - 10, bx, scanY);
        lg.addColorStop(0, 'rgba(' + r + ',' + g + ',' + b + ',0)');
        lg.addColorStop(1, 'rgba(224,242,254,0.88)');
        ctx.fillStyle = lg;
        ctx.fillRect(bx + 1, scanY - 10, TW - 2, 10);

        ctx.strokeStyle = '#e0f2fe';
        ctx.lineWidth = 1.7;
        ctx.beginPath();
        ctx.moveTo(bx + 2, scanY);
        ctx.lineTo(bx + TW - 2, scanY);
        ctx.stroke();

        // 4 crisp white corner L-brackets
        const arm = 11;
        ctx.strokeStyle = '#f0f9ff';
        ctx.lineWidth = 1.7;
        ctx.beginPath();
        ctx.moveTo(bx + 2, by + 2 + arm); ctx.lineTo(bx + 2, by + 2); ctx.lineTo(bx + 2 + arm, by + 2);
        ctx.moveTo(bx + TW - 2 - arm, by + 2); ctx.lineTo(bx + TW - 2, by + 2); ctx.lineTo(bx + TW - 2, by + 2 + arm);
        ctx.moveTo(bx + 2, by + TH - 2 - arm); ctx.lineTo(bx + 2, by + TH - 2); ctx.lineTo(bx + 2 + arm, by + TH - 2);
        ctx.moveTo(bx + TW - 2 - arm, by + TH - 2); ctx.lineTo(bx + TW - 2, by + TH - 2); ctx.lineTo(bx + TW - 2, by + TH - 2 - arm);
        ctx.stroke();
      }

      box.addEventListener('pointerenter', () => hoverSp.set(1));
      box.addEventListener('pointerleave', () => hoverSp.set(0));
      box.addEventListener('click', () => {
        progressTiles = 0.2;
        holdDone = 0;
      });

      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt }) => {
        const hv = FORMA.clamp(hoverSp.step(dt), 0, 1);
        const spd = (Number(FORMA.params.renderSpeed) || 1.0) * (1 + hv * 0.45);
        const glow = Number(FORMA.params.glowBoost) || 1.1;
        const [r, g, b] = hexToRgb(String(FORMA.params.accent || '#38bdf8'));

        if (progressTiles < 12) {
          progressTiles = Math.min(12, progressTiles + dt * 2.85 * spd);
        } else {
          holdDone += dt;
          if (holdDone > 2.0) {
            progressTiles = 0.2;
            holdDone = 0;
          }
        }

        ctx.clearRect(0, 0, W, H);

        // Outer hardware render viewport bezel
        ctx.save();
        ctx.shadowColor = 'rgba(0,0,0,0.72)';
        ctx.shadowBlur = 36;
        ctx.shadowOffsetY = 14;
        const fGrad = ctx.createLinearGradient(0, frameY, 0, frameY + frameH);
        fGrad.addColorStop(0, '#0f1625');
        fGrad.addColorStop(1, '#070b14');
        rrect(frameX, frameY, frameW, frameH, frameR);
        ctx.fillStyle = fGrad;
        ctx.fill();
        ctx.restore();

        rrect(frameX + 0.5, frameY + 0.5, frameW - 1, frameH - 1, frameR - 0.5);
        ctx.strokeStyle = 'rgba(148,163,184,0.24)';
        ctx.lineWidth = 1.1;
        ctx.stroke();

        // Clipped 4x3 render viewport
        ctx.save();
        rrect(vpX, vpY, vpW, vpH, 12);
        ctx.clip();

        drawWireScene();

        const completedCount = Math.floor(progressTiles);
        const partialA = progressTiles - completedCount;
        const hasSecond = completedCount + 1 < 12 && partialA > 0.25;
        const partialB = hasSecond ? FORMA.clamp((partialA - 0.25) / 0.75, 0, 1) : 0;

        // Clip completed + twin active scanned bucket regions to photoreal sphere
        ctx.save();
        ctx.beginPath();
        for (let i = 0; i < completedCount; i++) {
          const idx = order[i];
          ctx.rect(vpX + (idx % COLS) * TW, vpY + Math.floor(idx / COLS) * TH, TW + 0.5, TH + 0.5);
        }
        if (completedCount < 12) {
          const idxA = order[completedCount];
          ctx.rect(vpX + (idxA % COLS) * TW, vpY + Math.floor(idxA / COLS) * TH, TW + 0.5, TH * partialA);
        }
        if (hasSecond) {
          const idxB = order[completedCount + 1];
          ctx.rect(vpX + (idxB % COLS) * TW, vpY + Math.floor(idxB / COLS) * TH, TW + 0.5, TH * partialB);
        }
        ctx.clip();
        drawShadedScene(r, g, b, glow);
        ctx.restore();

        // Draw active concurrent render bucket reticles
        if (completedCount < 12) drawBucketReticle(order[completedCount], partialA, r, g, b);
        if (hasSecond) drawBucketReticle(order[completedCount + 1], partialB, r, g, b);

        ctx.restore();

        // Bottom status footer: dot + percentage + progress rail + mini grid icon
        const footY = vpY + vpH + 24;
        const pct = Math.round((progressTiles / 12) * 100);

        ctx.fillStyle = 'rgb(' + r + ',' + g + ',' + b + ')';
        ctx.beginPath();
        ctx.arc(vpX + 6, footY, 2.6, 0, Math.PI * 2);
        ctx.fill();

        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#cbd5e1';
        ctx.font = '600 10.5px ui-monospace, SFMono-Regular, Menlo, monospace';
        ctx.fillText(pct + '%', vpX + 15, footY + 0.5);

        const barX = vpX + 54, barW = vpW - 84, barH = 3.5;
        rrect(barX, footY - barH / 2, barW, barH, 1.75);
        ctx.fillStyle = 'rgba(148,163,184,0.20)';
        ctx.fill();

        const fw = Math.max(4, (barW * pct) / 100);
        const bg = ctx.createLinearGradient(barX, 0, barX + fw, 0);
        bg.addColorStop(0, '#2563eb');
        bg.addColorStop(1, 'rgb(' + r + ',' + g + ',' + b + ')');
        rrect(barX, footY - barH / 2, fw, barH, 1.75);
        ctx.fillStyle = bg;
        ctx.fill();

        // Mini 3x3 grid glyph on bottom right
        const gx0 = vpX + vpW - 14, gy0 = footY - 5.5;
        ctx.fillStyle = '#64748b';
        for (let rr = 0; rr < 3; rr++) {
          for (let cc = 0; cc < 3; cc++) {
            ctx.fillRect(gx0 + cc * 4, gy0 + rr * 4, 2.6, 2.6);
          }
        }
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
      <div class="tr-stage" id="trCard">
        <canvas id="trCanvas"></canvas>
      </div>
    `,
    css: `
      [data-theme="light"] body { background: #f8f9fb; }
      .tr-stage {
        width: min(380px, 94vw);
        height: min(334px, 92vh);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        user-select: none;
      }
      #trCanvas { width: 100%; height: 100%; display: block; }
    `,
    js: `
      const stageEl = document.getElementById('trCard');
      const canvas = document.getElementById('trCanvas');
      const ctx = canvas.getContext('2d');
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = 380, H = 334;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.scale(dpr, dpr);

      const cardW = 296, cardH = 294, cardR = 20;
      const cardX = (W - cardW) / 2, cardY = (H - cardH) / 2;
      const rowH = 40;
      const startY = cardY + 22;

      const idle = FORMA.createIdleController(stageEl, 2600);
      const compSp = new FORMA.Spring(0, { stiffness: 240, damping: 24 });
      const activeYSp = new FORMA.Spring(startY + rowH, { stiffness: 280, damping: 24 });

      let compOpen = false;
      let selRow = 1; // 0=src, 1=components, 2=Dock, 3=Slider, 4=Lens, 5=tokens
      let hoveredRow = -1;
      let demoT = 0;

      function hexToRgb(hex) {
        const clean = (hex || '#2563eb').replace('#', '');
        const n = parseInt(clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean, 16);
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      function rrect(x, y, w, h, r) {
        const rr = Math.min(r, w / 2, h / 2);
        ctx.beginPath();
        ctx.moveTo(x + rr, y);
        ctx.arcTo(x + w, y, x + w, y + h, rr);
        ctx.arcTo(x + w, y + h, x, y + h, rr);
        ctx.arcTo(x, y + h, x, y, rr);
        ctx.arcTo(x, y, x + w, y, rr);
        ctx.closePath();
      }

      function rowYForIndex(idx, ct) {
        if (idx <= 1) return startY + idx * rowH;
        if (idx <= 4) return startY + (2 + (idx - 2) * ct) * rowH;
        return startY + (2 + 3 * ct) * rowH;
      }

      function hitRow(py, ct) {
        const candidates = compOpen ? [0, 1, 2, 3, 4, 5] : [0, 1, 5];
        for (const i of candidates) {
          const ry = rowYForIndex(i, ct);
          if (py >= ry && py <= ry + rowH) return i;
        }
        return -1;
      }

      stageEl.addEventListener('pointermove', (e) => {
        const r = stageEl.getBoundingClientRect();
        const py = ((e.clientY - r.top) / r.height) * H;
        const h = hitRow(py, compSp.value);
        hoveredRow = h;
        if (h >= 1) selRow = h;
      });
      stageEl.addEventListener('pointerleave', () => { hoveredRow = -1; });
      stageEl.addEventListener('click', (e) => {
        idle.markInput();
        const r = stageEl.getBoundingClientRect();
        const py = ((e.clientY - r.top) / r.height) * H;
        const h = hitRow(py, compSp.value);
        if (h === 1 || h === -1) {
          compOpen = !compOpen;
          compSp.set(compOpen ? 1 : 0);
          selRow = compOpen ? 3 : 1;
        } else {
          selRow = h;
        }
      });

      FORMA.onUpdate(({ params }) => {
        const st = Number(params.stiffness) || 280;
        activeYSp.stiffness = st;
        compSp.stiffness = st;
      });

      function drawFolderIcon(x, y, color) {
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.45;
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(x - 6, y - 4);
        ctx.lineTo(x - 2, y - 4);
        ctx.lineTo(x, y - 2);
        ctx.lineTo(x + 6, y - 2);
        ctx.lineTo(x + 6, y + 5);
        ctx.lineTo(x - 6, y + 5);
        ctx.closePath();
        ctx.stroke();
      }

      function drawDocIcon(x, y, color) {
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.4;
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(x - 4.5, y - 5.5);
        ctx.lineTo(x + 1.2, y - 5.5);
        ctx.lineTo(x + 4.5, y - 2.2);
        ctx.lineTo(x + 4.5, y + 5.5);
        ctx.lineTo(x - 4.5, y + 5.5);
        ctx.closePath();
        ctx.stroke();
      }

      function drawChevron(x, y, rotRad, color) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rotRad);
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.5;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(-2, -3.5);
        ctx.lineTo(2, 0);
        ctx.lineTo(-2, 3.5);
        ctx.stroke();
        ctx.restore();
      }

      FORMA.createLoop(({ dt }) => {
        const ind = Number(FORMA.params.indentPx) || 18;
        const [ar, ag, ab] = hexToRgb(String(FORMA.params.accent || '#2563eb'));
        const isDark = FORMA.theme === 'dark';

        if (idle.idle) {
          demoT = (demoT + dt) % 4.6;
          if (demoT < 0.75) {
            compOpen = false;
            compSp.set(0);
            selRow = 1;
          } else {
            compOpen = true;
            compSp.set(1);
            if (demoT < 2.1) selRow = 3;
            else if (demoT < 3.4) selRow = 2;
            else selRow = 4;
          }
        }

        const ct = FORMA.clamp(compSp.step(dt), 0, 1);
        const targetRow = (!compOpen && selRow >= 2 && selRow <= 4) ? 1 : selRow;
        activeYSp.set(rowYForIndex(targetRow, ct));
        const ay = activeYSp.step(dt);

        ctx.clearRect(0, 0, W, H);

        // Card container
        ctx.save();
        ctx.shadowColor = isDark ? 'rgba(0,0,0,0.52)' : 'rgba(15,23,42,0.065)';
        ctx.shadowBlur = 28;
        ctx.shadowOffsetY = 10;
        rrect(cardX, cardY, cardW, cardH, cardR);
        ctx.fillStyle = isDark ? '#141925' : '#ffffff';
        ctx.fill();
        ctx.restore();

        rrect(cardX + 0.5, cardY + 0.5, cardW - 1, cardH - 1, cardR - 0.5);
        ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.10)' : 'rgba(203,213,225,0.55)';
        ctx.lineWidth = 1;
        ctx.stroke();

        // Gliding icy-blue active selection highlight row + cobalt accent bar
        rrect(cardX + 12, ay + 2, cardW - 24, rowH - 4, 10);
        ctx.fillStyle = 'rgba(' + ar + ',' + ag + ',' + ab + ',0.09)';
        ctx.fill();

        rrect(cardX + 12, ay + 9, 3, rowH - 18, 1.5);
        ctx.fillStyle = 'rgb(' + ar + ',' + ag + ',' + ab + ')';
        ctx.fill();

        // Subtle hover secondary tint
        if (hoveredRow >= 0 && hoveredRow !== targetRow) {
          const hy = rowYForIndex(hoveredRow, ct);
          rrect(cardX + 12, hy + 2, cardW - 24, rowH - 4, 10);
          ctx.fillStyle = isDark ? 'rgba(255,255,255,0.04)' : 'rgba(148,163,184,0.07)';
          ctx.fill();
        }

        // Hairline vertical tree indent guide lines
        const baseX = cardX + 28;
        ctx.strokeStyle = isDark ? 'rgba(148,163,184,0.20)' : 'rgba(203,213,225,0.72)';
        ctx.lineWidth = 1;
        const tokensY = rowYForIndex(5, ct);
        ctx.beginPath();
        ctx.moveTo(baseX + 3, startY + rowH - 6);
        ctx.lineTo(baseX + 3, tokensY + rowH / 2);
        ctx.stroke();

        if (ct > 0.05) {
          ctx.save();
          ctx.globalAlpha = ct;
          ctx.beginPath();
          ctx.moveTo(baseX + ind + 3, startY + rowH * 2 - 6);
          ctx.lineTo(baseX + ind + 3, rowYForIndex(4, ct) + rowH / 2);
          ctx.stroke();
          ctx.restore();
        }

        const rows = [
          { idx: 0, depth: 0, type: 'folder', name: 'src', open: 1 },
          { idx: 1, depth: 1, type: 'folder', name: 'components', open: ct },
          { idx: 2, depth: 2, type: 'file', name: 'Dock.tsx', ext: 'TSX', alpha: ct },
          { idx: 3, depth: 2, type: 'file', name: 'Slider.tsx', ext: 'TSX', alpha: ct },
          { idx: 4, depth: 2, type: 'file', name: 'Lens.tsx', ext: 'TSX', alpha: ct },
          { idx: 5, depth: 1, type: 'file', name: 'tokens.ts', ext: 'TS', alpha: 1 },
        ];

        ctx.textBaseline = 'middle';
        for (const r of rows) {
          const alpha = r.alpha !== undefined ? r.alpha : 1;
          if (alpha < 0.03) continue;
          const ry = rowYForIndex(r.idx, ct) + rowH / 2;
          const rx = baseX + r.depth * ind;
          const isSel = r.idx === targetRow;

          ctx.save();
          ctx.globalAlpha = alpha;
          if (r.type === 'folder') {
            drawChevron(rx, ry, (r.open || 0) * Math.PI * 0.5, isSel ? 'rgb(' + ar + ',' + ag + ',' + ab + ')' : '#94a3b8');
            drawFolderIcon(rx + 17, ry, isSel ? 'rgb(' + ar + ',' + ag + ',' + ab + ')' : '#64748b');
            ctx.textAlign = 'left';
            ctx.fillStyle = isSel ? (isDark ? '#f8fafc' : '#0f172a') : (isDark ? '#cbd5e1' : '#334155');
            ctx.font = (isSel ? '650' : '550') + ' 13.5px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
            ctx.fillText(r.name, rx + 31, ry + 0.5);
          } else {
            drawDocIcon(rx + 8, ry, isSel ? 'rgb(' + ar + ',' + ag + ',' + ab + ')' : '#94a3b8');
            ctx.textAlign = 'left';
            ctx.fillStyle = isSel ? (isDark ? '#f8fafc' : '#0f172a') : (isDark ? '#cbd5e1' : '#475569');
            ctx.font = (isSel ? '650' : '520') + ' 13.5px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
            ctx.fillText(r.name, rx + 22, ry + 0.5);

            ctx.textAlign = 'right';
            ctx.fillStyle = isSel ? 'rgb(' + ar + ',' + ag + ',' + ab + ')' : '#94a3b8';
            ctx.font = '700 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
            ctx.fillText(r.ext, cardX + cardW - 22, ry + 0.5);
          }
          ctx.restore();
        }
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
    summaryZh: '深空暗黑工作室双栏分屏视窗，中央发光蓝调触感手柄支持自由拖拽与中心磁吸，右侧弯曲图表与 2×2 Bento 卡片随宽度自适应流式重排。',
    summaryEn: 'Dark studio split-pane window on Canvas with a glowing cyan tactile resizer pill, top-right ratio badge, and responsive curve-chart bento pane.',
    tags: ['设计工具', '暗黑质感', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'snapStrength', labelZh: '中心磁吸', labelEn: 'Center Snap', type: 'range', defaultValue: 0.75, min: 0, max: 1.0, step: 0.05 },
      { key: 'handleGlow', labelZh: '手柄辉光', labelEn: 'Handle Glow', type: 'range', defaultValue: 1.0, min: 0.2, max: 1.4, step: 0.05 },
      { key: 'accent', labelZh: '分屏蓝调', labelEn: 'Divider Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="sp-stage" id="spShell">
        <canvas id="spCanvas"></canvas>
      </div>
    `,
    css: `
      [data-theme="dark"] body { background: #050608; }
      .sp-stage {
        width: min(520px, 96vw);
        height: min(334px, 92vh);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: col-resize;
        user-select: none;
        touch-action: none;
      }
      #spCanvas { width: 100%; height: 100%; display: block; }
    `,
    js: `
      const shell = document.getElementById('spShell');
      const canvas = document.getElementById('spCanvas');
      const ctx = canvas.getContext('2d');
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = 520, H = 334;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.scale(dpr, dpr);

      const winX = 42, winY = 34, winW = 436, winH = 266, winR = 16;
      const topH = 30;

      const idle = FORMA.createIdleController(shell, 2400);
      const splitSp = new FORMA.Spring(0.50, { stiffness: 210, damping: 24 });
      const hoverSp = new FORMA.Spring(0, { stiffness: 200, damping: 22 });
      let dragging = false;

      function hexToRgb(hex) {
        const clean = (hex || '#38bdf8').replace('#', '');
        const n = parseInt(clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean, 16);
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      function rrect(x, y, w, h, r) {
        const rr = Math.min(r, w / 2, h / 2);
        ctx.beginPath();
        ctx.moveTo(x + rr, y);
        ctx.arcTo(x + w, y, x + w, y + h, rr);
        ctx.arcTo(x + w, y + h, x, y + h, rr);
        ctx.arcTo(x, y + h, x, y, rr);
        ctx.arcTo(x, y, x + w, y, rr);
        ctx.closePath();
      }

      function updateFromPointer(clientX) {
        const rect = shell.getBoundingClientRect();
        const px = ((clientX - rect.left) / rect.width) * W;
        let raw = FORMA.clamp((px - winX) / winW, 0.28, 0.72);
        const snap = Number(FORMA.params.snapStrength) || 0.75;
        raw = FORMA.magneticSnap(raw, [0.5], 0.045, snap);
        splitSp.set(raw);
      }

      shell.addEventListener('pointerenter', () => hoverSp.set(1));
      shell.addEventListener('pointerleave', () => { hoverSp.set(0); });
      shell.addEventListener('pointerdown', (e) => {
        dragging = true;
        idle.markInput();
        updateFromPointer(e.clientX);
      });
      window.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        updateFromPointer(e.clientX);
      });
      window.addEventListener('pointerup', () => { dragging = false; });
      shell.addEventListener('click', (e) => {
        idle.markInput();
        updateFromPointer(e.clientX);
      });

      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt, elapsed }) => {
        const glow = Number(FORMA.params.handleGlow) || 1.0;
        const [ar, ag, ab] = hexToRgb(String(FORMA.params.accent || '#38bdf8'));
        const hv = FORMA.clamp(hoverSp.step(dt), 0, 1);

        if (idle.idle && !dragging) {
          splitSp.set(0.50 + Math.sin(elapsed * 1.65) * 0.17);
        }

        const v = FORMA.clamp(splitSp.step(dt), 0.28, 0.72);
        const divX = winX + winW * v;
        const lPct = Math.round(v * 100);
        const rPct = 100 - lPct;

        ctx.clearRect(0, 0, W, H);

        // Outer dark studio window frame
        ctx.save();
        ctx.shadowColor = 'rgba(0,0,0,0.72)';
        ctx.shadowBlur = 38;
        ctx.shadowOffsetY = 16;
        const bgG = ctx.createLinearGradient(0, winY, 0, winY + winH);
        bgG.addColorStop(0, '#101726');
        bgG.addColorStop(1, '#080c15');
        rrect(winX, winY, winW, winH, winR);
        ctx.fillStyle = bgG;
        ctx.fill();
        ctx.restore();

        rrect(winX + 0.5, winY + 0.5, winW - 1, winH - 1, winR - 0.5);
        ctx.strokeStyle = 'rgba(148,163,184,0.22)';
        ctx.lineWidth = 1.05;
        ctx.stroke();

        // Clip window interior
        ctx.save();
        rrect(winX + 1, winY + 1, winW - 2, winH - 2, winR - 1);
        ctx.clip();

        // Top window bar: 3 dots + right ratio pill
        ctx.strokeStyle = 'rgba(148,163,184,0.14)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(winX, winY + topH);
        ctx.lineTo(winX + winW, winY + topH);
        ctx.stroke();

        ctx.fillStyle = 'rgba(148,163,184,0.34)';
        for (let d = 0; d < 3; d++) {
          ctx.beginPath();
          ctx.arc(winX + 16 + d * 11, winY + topH / 2, 2.8, 0, Math.PI * 2);
          ctx.fill();
        }

        const pillW = 74, pillH = 20;
        const pillX = winX + winW - 12 - pillW, pillY = winY + (topH - pillH) / 2;
        rrect(pillX, pillY, pillW, pillH, 10);
        ctx.fillStyle = 'rgba(' + ar + ',' + ag + ',' + ab + ',0.12)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(' + ar + ',' + ag + ',' + ab + ',0.32)';
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#7dd3fc';
        ctx.font = '600 9px ui-monospace, SFMono-Regular, Menlo, monospace';
        ctx.fillText(lPct + '% / ' + rPct + '%', pillX + pillW / 2, pillY + pillH / 2 + 0.5);

        const bodyY = winY + topH;
        const bodyH = winH - topH;

        // Left Pane: 4 sleek dark list rows + bottom blue accent track
        const lpX = winX + 12, lpW = Math.max(40, divX - winX - 24);
        const rowWidths = [0.60, 0.74, 0.52, 0.66];
        for (let i = 0; i < 4; i++) {
          const ry = bodyY + 12 + i * 44;
          const rh = 34;
          const isAct = i === 1;
          rrect(lpX, ry, lpW, rh, 10);
          ctx.fillStyle = isAct ? 'rgba(' + ar + ',' + ag + ',' + ab + ',0.10)' : 'rgba(255,255,255,0.025)';
          ctx.fill();
          ctx.strokeStyle = isAct ? 'rgba(' + ar + ',' + ag + ',' + ab + ',0.32)' : 'rgba(148,163,184,0.09)';
          ctx.lineWidth = 1;
          ctx.stroke();

          ctx.fillStyle = isAct ? 'rgb(' + ar + ',' + ag + ',' + ab + ')' : 'rgba(148,163,184,0.36)';
          ctx.beginPath();
          ctx.arc(lpX + 14, ry + rh / 2, 3, 0, Math.PI * 2);
          ctx.fill();

          const bw = Math.max(18, (lpW - 44) * rowWidths[i]);
          rrect(lpX + 26, ry + rh / 2 - 2.5, bw, 5, 2.5);
          ctx.fillStyle = isAct ? '#e2e8f0' : 'rgba(148,163,184,0.28)';
          ctx.fill();
        }

        // Left pane bottom progress rail
        rrect(lpX, bodyY + bodyH - 18, lpW, 4, 2);
        ctx.fillStyle = 'rgba(148,163,184,0.14)';
        ctx.fill();
        const fbg = ctx.createLinearGradient(lpX, 0, lpX + lpW * 0.6, 0);
        fbg.addColorStop(0, '#2563eb');
        fbg.addColorStop(1, 'rgb(' + ar + ',' + ag + ',' + ab + ')');
        rrect(lpX, bodyY + bodyH - 18, lpW * 0.58, 4, 2);
        ctx.fillStyle = fbg;
        ctx.fill();

        // Right Pane: Top glowing cyan waveform card + responsive 2x2 Bento stat grid
        const rpX = divX + 12, rpW = Math.max(40, winX + winW - divX - 24);
        const chartH = 58;
        const chartY = bodyY + 12;

        rrect(rpX, chartY, rpW, chartH, 12);
        ctx.fillStyle = 'rgba(' + ar + ',' + ag + ',' + ab + ',0.05)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(' + ar + ',' + ag + ',' + ab + ',0.24)';
        ctx.lineWidth = 1;
        ctx.stroke();

        // Glowing cyan curve sparkline inside top right tile
        const cx0 = rpX + 12, cw = Math.max(20, rpW - 24);
        const cyBase = chartY + chartH - 12;
        const pts = [
          [cx0, cyBase - 14],
          [cx0 + cw * 0.30, cyBase - 26],
          [cx0 + cw * 0.58, cyBase - 10],
          [cx0 + cw * 0.82, cyBase - 28],
          [cx0 + cw, cyBase - 42]
        ];

        const areaG = ctx.createLinearGradient(0, chartY + 12, 0, cyBase);
        areaG.addColorStop(0, 'rgba(' + ar + ',' + ag + ',' + ab + ',0.28)');
        areaG.addColorStop(1, 'rgba(' + ar + ',' + ag + ',' + ab + ',0)');
        ctx.beginPath();
        ctx.moveTo(pts[0][0], pts[0][1]);
        ctx.bezierCurveTo(pts[1][0], pts[1][1], pts[2][0], pts[2][1], pts[4][0], pts[4][1]);
        ctx.lineTo(pts[4][0], cyBase);
        ctx.lineTo(pts[0][0], cyBase);
        ctx.closePath();
        ctx.fillStyle = areaG;
        ctx.fill();

        ctx.strokeStyle = 'rgb(' + ar + ',' + ag + ',' + ab + ')';
        ctx.lineWidth = 2.0;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(pts[0][0], pts[0][1]);
        ctx.bezierCurveTo(pts[1][0], pts[1][1], pts[2][0], pts[2][1], pts[4][0], pts[4][1]);
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(pts[4][0], pts[4][1], 3.0, 0, Math.PI * 2);
        ctx.fill();

        // 2x2 Bento stat tiles below waveform
        const gridY = chartY + chartH + 10;
        const gridH = bodyY + bodyH - gridY - 12;
        const cols = rpW > 145 ? 2 : 1;
        const rowsN = 2;
        const gap = 8;
        const tileW = (rpW - (cols - 1) * gap) / cols;
        const tileH = (gridH - (rowsN - 1) * gap) / rowsN;

        for (let rr = 0; rr < rowsN; rr++) {
          for (let cc = 0; cc < cols; cc++) {
            const tx = rpX + cc * (tileW + gap);
            const ty = gridY + rr * (tileH + gap);
            rrect(tx, ty, tileW, tileH, 10);
            ctx.fillStyle = 'rgba(255,255,255,0.028)';
            ctx.fill();
            ctx.strokeStyle = 'rgba(148,163,184,0.12)';
            ctx.lineWidth = 1;
            ctx.stroke();

            rrect(tx + 10, ty + 10, 14, 14, 4);
            ctx.fillStyle = 'rgba(148,163,184,0.16)';
            ctx.fill();

            rrect(tx + 10, ty + tileH - 22, Math.max(16, (tileW - 22) * 0.68), 4, 2);
            ctx.fillStyle = 'rgba(148,163,184,0.26)';
            ctx.fill();
            rrect(tx + 10, ty + tileH - 13, Math.max(12, (tileW - 22) * 0.44), 3.5, 1.75);
            ctx.fillStyle = 'rgba(148,163,184,0.16)';
            ctx.fill();
          }
        }

        // Center divider hairline + glowing cyan tactile handle pill
        ctx.strokeStyle = 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.34 + hv * 0.25 + (dragging ? 0.3 : 0)).toFixed(3) + ')';
        ctx.lineWidth = 1.15;
        ctx.beginPath();
        ctx.moveTo(divX, bodyY);
        ctx.lineTo(divX, winY + winH);
        ctx.stroke();

        const hMidY = bodyY + bodyH / 2;
        const hBloom = ctx.createRadialGradient(divX, hMidY, 2, divX, hMidY, 34 * glow);
        hBloom.addColorStop(0, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + ((0.44 + hv * 0.22 + (dragging ? 0.24 : 0)) * glow).toFixed(3) + ')');
        hBloom.addColorStop(1, 'rgba(' + ar + ',' + ag + ',' + ab + ',0)');
        ctx.fillStyle = hBloom;
        ctx.beginPath();
        ctx.arc(divX, hMidY, 34 * glow, 0, Math.PI * 2);
        ctx.fill();

        const pillGrad = ctx.createLinearGradient(0, hMidY - 22, 0, hMidY + 22);
        pillGrad.addColorStop(0, '#e0f2fe');
        pillGrad.addColorStop(0.5, 'rgb(' + ar + ',' + ag + ',' + ab + ')');
        pillGrad.addColorStop(1, '#2563eb');
        rrect(divX - 2.6, hMidY - 22, 5.2, 44, 2.6);
        ctx.fillStyle = pillGrad;
        ctx.fill();

        ctx.restore();
      });
    `,
  },
];
