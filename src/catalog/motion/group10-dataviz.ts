import type { ComponentItem } from '../../engine/types';

export const MOTION_GROUP_10: ComponentItem[] = [
  // 245. Precision Semi-Arc Tachometer
  {
    slug: 'motion-arc-tachometer',
    section: 'motion',
    group: 'dataviz',
    titleZh: '半圆精工弧形表',
    titleEn: 'Precision Semi-Arc Tachometer',
    summaryZh: '纯净半圆形精工光学刻度表盘，带冰蓝渐层能量弧、外圈精工刻度与阻尼扫针。',
    summaryEn: 'Pure semi-circular precision instrument dial with luminous gradient arc, outer ticks & damped needle.',
    tags: ['光学材质', '弹簧动画', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '主色', labelEn: 'Accent', type: 'color', defaultValue: '#0ea5e9' },
      { key: 'redline', labelZh: '红线阈值', labelEn: 'Redline %', type: 'range', defaultValue: 92, min: 70, max: 100, step: 1, unit: '%' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 190, min: 100, max: 360, step: 10 },
    ],
    html: `
      <div class="tacho-stage" id="tachoStage">
        <canvas id="tachoCanvas"></canvas>
      </div>
    `,
    css: `
      .tacho-stage {
        position: relative;
        width: min(460px, calc(100% - 24px));
        height: min(300px, calc(100% - 20px));
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: ew-resize;
        touch-action: none;
        user-select: none;
      }
      #tachoCanvas {
        width: 100%;
        height: 100%;
        display: block;
      }
    `,
    js: `
      const box = document.getElementById('tachoStage');
      const canvas = document.getElementById('tachoCanvas');
      const ctx = canvas.getContext('2d');

      const idle = FORMA.createIdleController(box, 2200);
      const spring = new FORMA.Spring(0.36, { stiffness: Number(FORMA.params.stiffness) || 190, damping: 20 });
      let dragging = false;
      let w = 0, h = 0, dpr = 1;

      function hexToRgb(hex) {
        const m = /^#?([a-f\\d]{2})([a-f\\d]{2})([a-f\\d]{2})$/i.exec(hex || '#0ea5e9');
        return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [14, 165, 233];
      }

      function syncSize() {
        const r = box.getBoundingClientRect();
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        if (Math.round(r.width) !== w || Math.round(r.height) !== h) {
          w = Math.max(1, Math.round(r.width));
          h = Math.max(1, Math.round(r.height));
          canvas.width = Math.round(w * dpr);
          canvas.height = Math.round(h * dpr);
        }
      }

      function updateFromEvent(e) {
        const r = box.getBoundingClientRect();
        const nx = FORMA.clamp((e.clientX - r.left - r.width * 0.16) / Math.max(1, r.width * 0.68), 0.04, 0.98);
        spring.set(nx);
      }

      box.addEventListener('pointerdown', (e) => {
        dragging = true;
        idle.markInput();
        updateFromEvent(e);
      });
      box.addEventListener('pointermove', (e) => {
        if (dragging || e.pointerType === 'mouse') {
          idle.markInput();
          updateFromEvent(e);
        }
      });
      window.addEventListener('pointerup', () => { dragging = false; });
      box.addEventListener('click', (e) => {
        idle.markInput();
        updateFromEvent(e);
        spring.impulse(0.75);
      });

      FORMA.onUpdate(({ params }) => {
        spring.stiffness = Number(params.stiffness) || 190;
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        syncSize();
        if (idle.idle) {
          // Smooth instrument sweep: rises to ~0.78 then settles around ~0.52 and revs organically
          const wave = 0.54 + 0.25 * Math.sin(elapsed * 1.55 - 0.8) + 0.09 * Math.sin(elapsed * 3.1 + 0.4);
          spring.set(FORMA.clamp(wave, 0.12, 0.88));
        }
        const ratio = FORMA.clamp(spring.step(dt), 0.02, 1.0);
        const redline = (Number(FORMA.params.redline) || 92) / 100;
        const accent = String(FORMA.params.accent || '#0ea5e9');
        const dark = FORMA.theme === 'dark';
        const isRed = ratio >= redline;
        const [ar, ag, ab] = isRed ? [239, 68, 68] : hexToRgb(accent);
        const deepR = Math.max(0, Math.round(ar * 0.72));
        const deepG = Math.max(0, Math.round(ag * 0.8));
        const deepB = Math.min(255, Math.round(ab * 1.04));
        const paleR = Math.min(255, Math.round(ar + (255 - ar) * 0.74));
        const paleG = Math.min(255, Math.round(ag + (255 - ag) * 0.74));
        const paleB = Math.min(255, Math.round(ab + (255 - ab) * 0.74));

        ctx.save();
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, w, h);

        const radius = Math.min(w * 0.31, h * 0.48);
        const cx = w * 0.5;
        const cy = h * 0.69;
        const startA = Math.PI * 1.07;
        const endA = Math.PI * 1.93;
        const span = endA - startA;
        const valA = startA + span * ratio;
        const trackW = Math.max(10.5, radius * 0.112);

        // Subtle localized ambient glow beneath active arc
        const tipGlowX = cx + Math.cos(valA) * radius;
        const tipGlowY = cy + Math.sin(valA) * radius;
        const halo = ctx.createRadialGradient(tipGlowX, tipGlowY, 2, tipGlowX, tipGlowY, radius * 0.58);
        halo.addColorStop(0, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (dark ? 0.2 : 0.11) + ')');
        halo.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(tipGlowX, tipGlowY, radius * 0.58, 0, Math.PI * 2);
        ctx.fill();

        // Outer precision ticks (16 crisp ticks protruding around outer perimeter)
        const tickCount = 16;
        for (let i = 0; i <= tickCount; i++) {
          const t = i / tickCount;
          const a = startA + span * t;
          const major = i % 4 === 0;
          const r0 = radius + trackW * 0.72 + 4;
          const r1 = r0 + (major ? 10 : 6);
          const lit = t <= ratio + 0.015;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
          ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
          ctx.lineWidth = major ? 1.85 : 1.2;
          ctx.lineCap = 'round';
          ctx.strokeStyle = lit
            ? 'rgba(' + ar + ',' + ag + ',' + ab + ',0.88)'
            : (dark ? 'rgba(255,255,255,0.2)' : 'rgba(148,163,184,0.48)');
          ctx.stroke();
        }

        // Recessed background track groove
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, radius, startA, endA);
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.08)' : '#e6edf5';
        ctx.lineWidth = trackW + 2;
        ctx.lineCap = 'round';
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(cx, cy, radius, startA, endA);
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.04)' : '#f1f5f9';
        ctx.lineWidth = trackW - 1.5;
        ctx.lineCap = 'round';
        ctx.stroke();
        ctx.restore();

        // Luminous gradient value arc
        const grad = ctx.createLinearGradient(
          cx + Math.cos(startA) * radius,
          cy + Math.sin(startA) * radius,
          cx + Math.cos(valA) * radius,
          cy + Math.sin(valA) * radius
        );
        grad.addColorStop(0, 'rgba(' + paleR + ',' + paleG + ',' + paleB + ',0.95)');
        grad.addColorStop(0.5, 'rgba(' + ar + ',' + ag + ',' + ab + ',0.98)');
        grad.addColorStop(1, 'rgb(' + deepR + ',' + deepG + ',' + deepB + ')');

        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, radius, startA, Math.max(startA + 0.01, valA));
        ctx.strokeStyle = grad;
        ctx.lineWidth = trackW;
        ctx.lineCap = 'round';
        ctx.shadowColor = 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (dark ? 0.55 : 0.36) + ')';
        ctx.shadowBlur = 14;
        ctx.shadowOffsetY = 3;
        ctx.stroke();
        ctx.restore();

        // Tip beacon ring on the arc
        const tipX = cx + Math.cos(valA) * radius;
        const tipY = cy + Math.sin(valA) * radius;
        ctx.save();
        ctx.beginPath();
        ctx.arc(tipX, tipY, trackW * 0.48, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.shadowColor = 'rgba(' + ar + ',' + ag + ',' + ab + ',0.55)';
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.lineWidth = 2.0;
        ctx.strokeStyle = 'rgb(' + deepR + ',' + deepG + ',' + deepB + ')';
        ctx.stroke();
        ctx.restore();

        // Razor-sharp tapered instrument needle
        const needleTipR = radius - trackW * 1.18;
        const needleBaseR = 11;
        const nx = Math.cos(valA);
        const ny = Math.sin(valA);
        const px = -ny;
        const py = nx;

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(cx + nx * needleBaseR + px * 2.6, cy + ny * needleBaseR + py * 2.6);
        ctx.lineTo(cx + nx * needleTipR + px * 0.85, cy + ny * needleTipR + py * 0.85);
        ctx.lineTo(cx + nx * needleTipR - px * 0.85, cy + ny * needleTipR - py * 0.85);
        ctx.lineTo(cx + nx * needleBaseR - px * 2.6, cy + ny * needleBaseR - py * 2.6);
        ctx.closePath();
        ctx.fillStyle = dark ? '#e2e8f0' : '#1e293b';
        ctx.shadowColor = dark ? 'rgba(0,0,0,0.45)' : 'rgba(15,23,42,0.18)';
        ctx.shadowBlur = 6;
        ctx.shadowOffsetY = 2;
        ctx.fill();
        ctx.restore();

        // Ceramic 3D center pivot cap
        const hubR = Math.max(17, radius * 0.165);
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, hubR, 0, Math.PI * 2);
        const hubGrad = ctx.createLinearGradient(cx, cy - hubR, cx, cy + hubR);
        if (dark) {
          hubGrad.addColorStop(0, '#2a2f3a');
          hubGrad.addColorStop(1, '#161920');
        } else {
          hubGrad.addColorStop(0, '#ffffff');
          hubGrad.addColorStop(1, '#eef3f8');
        }
        ctx.fillStyle = hubGrad;
        ctx.shadowColor = dark ? 'rgba(0,0,0,0.55)' : 'rgba(15,23,42,0.14)';
        ctx.shadowBlur = 14;
        ctx.shadowOffsetY = 4;
        ctx.fill();
        ctx.lineWidth = 1.2;
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.95)';
        ctx.stroke();
        ctx.restore();

        // Glossy center sapphire gem
        const gemR = hubR * 0.28;
        ctx.save();
        const gemGrad = ctx.createRadialGradient(cx - gemR * 0.3, cy - gemR * 0.35, gemR * 0.1, cx, cy, gemR);
        gemGrad.addColorStop(0, '#ffffff');
        gemGrad.addColorStop(0.35, 'rgb(' + ar + ',' + ag + ',' + ab + ')');
        gemGrad.addColorStop(1, 'rgb(' + deepR + ',' + deepG + ',' + deepB + ')');
        ctx.beginPath();
        ctx.arc(cx, cy, gemR, 0, Math.PI * 2);
        ctx.fillStyle = gemGrad;
        ctx.shadowColor = 'rgba(' + ar + ',' + ag + ',' + ab + ',0.6)';
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.restore();

        ctx.restore();
      });
    `,
  },

  // 246. Radial Spectrum Ring
  {
    slug: 'motion-spectrum-ring',
    section: 'motion',
    group: 'dataviz',
    titleZh: '环形频谱共振圈',
    titleEn: 'Radial Spectrum Ring',
    summaryZh: '48 条光纤渐层放射状频谱能量柱围绕中心蓝宝石微光核有机律动共振。',
    summaryEn: '48 luminous radial fiber-optic spectrum bars undulating smoothly around a glowing plasma core.',
    tags: ['暗黑质感', '弹簧动画', '光学材质'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '主色', labelEn: 'Accent', type: 'color', defaultValue: '#38bdf8' },
      { key: 'bars', labelZh: '频段数量', labelEn: 'Bars', type: 'range', defaultValue: 48, min: 32, max: 64, step: 4 },
      { key: 'gain', labelZh: '共振增益', labelEn: 'Gain', type: 'range', defaultValue: 1.0, min: 0.5, max: 1.6, step: 0.1 },
    ],
    html: `
      <div class="spec-stage" id="specStage">
        <canvas id="specCanvas"></canvas>
      </div>
    `,
    css: `
      .spec-stage {
        position: relative;
        width: min(374px, calc(100% - 20px));
        height: min(330px, calc(100% - 16px));
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        user-select: none;
      }
      #specCanvas {
        width: 100%;
        height: 100%;
        display: block;
      }
    `,
    js: `
      const box = document.getElementById('specStage');
      const canvas = document.getElementById('specCanvas');
      const ctx = canvas.getContext('2d');

      const idle = FORMA.createIdleController(box, 2000);
      let barCount = Number(FORMA.params.bars) || 48;
      let springs = [];
      let pointerAngle = 0;
      let pointerBoost = 0;
      let shockwave = 0;
      let w = 0, h = 0, dpr = 1;

      function hexToRgb(hex) {
        const m = /^#?([a-f\\d]{2})([a-f\\d]{2})([a-f\\d]{2})$/i.exec(hex || '#38bdf8');
        return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [56, 189, 248];
      }

      function rebuildSprings(n) {
        barCount = n;
        springs = Array.from({ length: n }, () => new FORMA.Spring(0.45, { stiffness: 240, damping: 18 }));
      }
      rebuildSprings(barCount);

      function syncSize() {
        const r = box.getBoundingClientRect();
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        if (Math.round(r.width) !== w || Math.round(r.height) !== h) {
          w = Math.max(1, Math.round(r.width));
          h = Math.max(1, Math.round(r.height));
          canvas.width = Math.round(w * dpr);
          canvas.height = Math.round(h * dpr);
        }
      }

      box.addEventListener('pointermove', (e) => {
        const r = box.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        pointerAngle = Math.atan2(dy, dx);
        pointerBoost = 1;
        idle.markInput();
      });
      box.addEventListener('pointerleave', () => { pointerBoost = 0; });
      box.addEventListener('click', () => {
        idle.markInput();
        shockwave = 1.0;
        for (let i = 0; i < springs.length; i++) {
          springs[i].impulse(3.2 + Math.sin(i * 0.45) * 1.1);
        }
      });

      FORMA.onUpdate(({ params }) => {
        const nextBars = Number(params.bars) || 48;
        if (nextBars !== barCount) rebuildSprings(nextBars);
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        syncSize();
        shockwave = Math.max(0, shockwave - dt * 1.9);
        const gain = Number(FORMA.params.gain) || 1.0;
        const accent = String(FORMA.params.accent || '#38bdf8');
        const [ar, ag, ab] = hexToRgb(accent);
        const dark = FORMA.theme === 'dark';

        const cx = w * 0.5;
        const cy = h * 0.5;
        const minDim = Math.min(w, h);
        const innerR = minDim * 0.175;
        const maxBar = minDim * 0.228;

        ctx.save();
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, w, h);

        // Outer ambient atmospheric halo
        const outerHalo = ctx.createRadialGradient(cx, cy, innerR * 0.3, cx, cy, innerR + maxBar * 1.15);
        outerHalo.addColorStop(0, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (dark ? 0.26 : 0.14) + ')');
        outerHalo.addColorStop(0.54, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (dark ? 0.08 : 0.04) + ')');
        outerHalo.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = outerHalo;
        ctx.fillRect(0, 0, w, h);

        let sum = 0;
        const barW = Math.max(2.2, (Math.PI * 2 * innerR) / barCount * 0.45);

        for (let i = 0; i < barCount; i++) {
          const a = (i / barCount) * Math.PI * 2 - Math.PI / 2;
          const harmonic =
            0.55 +
            0.22 * Math.sin(a * 2 + elapsed * 2.1) +
            0.16 * Math.cos(a * 3 - elapsed * 2.55) +
            0.09 * Math.sin(a * 4 + elapsed * 3.05);

          let directional = 0;
          if (!idle.idle && pointerBoost > 0) {
            const da = Math.abs(Math.atan2(Math.sin(a - pointerAngle), Math.cos(a - pointerAngle)));
            directional = Math.max(0, 1 - da / 1.15) * 0.52;
          }
          const target = FORMA.clamp((harmonic + directional + shockwave * 0.36) * gain, 0.2, 1.15);
          springs[i].set(target);
          const v = FORMA.clamp(springs[i].step(dt), 0.18, 1.18);
          sum += v;

          const len = v * maxBar;
          const x1 = cx + Math.cos(a) * innerR;
          const y1 = cy + Math.sin(a) * innerR;
          const x2 = cx + Math.cos(a) * (innerR + len);
          const y2 = cy + Math.sin(a) * (innerR + len);

          // Fiber-optic radial gradient: faint deep base -> luminous ice-cyan tip
          const bGrad = ctx.createLinearGradient(x1, y1, x2, y2);
          bGrad.addColorStop(0, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (dark ? 0.14 : 0.22) + ')');
          bGrad.addColorStop(0.5, 'rgba(' + ar + ',' + ag + ',' + ab + ',0.78)');
          bGrad.addColorStop(1, dark ? 'rgba(218,244,255,0.98)' : 'rgb(' + ar + ',' + ag + ',' + ab + ')');

          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.lineWidth = barW;
          ctx.lineCap = 'round';
          ctx.strokeStyle = bGrad;
          ctx.stroke();
        }

        // Luminous central sapphire plasma core
        const avg = sum / barCount;
        const coreR = innerR * (0.64 + avg * 0.1);
        const coreGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, coreR * 1.25);
        coreGrad.addColorStop(0, '#ffffff');
        coreGrad.addColorStop(0.22, 'rgba(224,246,255,0.95)');
        coreGrad.addColorStop(0.46, 'rgba(' + ar + ',' + ag + ',' + ab + ',0.66)');
        coreGrad.addColorStop(0.78, 'rgba(' + Math.round(ar * 0.35) + ',' + Math.round(ag * 0.45) + ',' + ab + ',0.2)');
        coreGrad.addColorStop(1, 'rgba(0,0,0,0)');

        ctx.beginPath();
        ctx.arc(cx, cy, coreR * 1.25, 0, Math.PI * 2);
        ctx.fillStyle = coreGrad;
        ctx.fill();

        ctx.restore();
      });
    `,
  },

  // 247. Ceramic Stepped Energy Meter
  {
    slug: 'motion-stepped-meter',
    section: 'motion',
    group: 'dataviz',
    titleZh: '陶瓷阶梯能量条',
    titleEn: 'Ceramic Stepped Energy Meter',
    summaryZh: '12 颗精密白瓷嵌槽 LED 能量格，带冰蓝光晕投射与弹簧平滑逐级点亮。',
    summaryEn: '12 crisp segmented ceramic LED cells illuminating smoothly in a floating porcelain capsule.',
    tags: ['微交互', '弹簧动画', '光学材质'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '主能量色', labelEn: 'Accent', type: 'color', defaultValue: '#0ea5e9' },
      { key: 'peakHold', labelZh: '微光余韵', labelEn: 'Peak Trail', type: 'toggle', defaultValue: false },
      { key: 'damping', labelZh: '弹簧阻尼', labelEn: 'Damping', type: 'range', defaultValue: 20, min: 10, max: 34, step: 2 },
    ],
    html: `
      <div class="meter-wrap" id="meterCard">
        <div class="meter-glow" id="meterGlow"></div>
        <div class="meter-tray" id="meterTray">
          <div class="meter-cells" id="meterCells"></div>
        </div>
      </div>
    `,
    css: `
      body { background: #f8f9fb; }
      [data-theme="dark"] body, body[data-theme="dark"] { background: #040406; }
      .meter-wrap {
        position: relative;
        width: min(392px, calc(100% - 32px));
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: ew-resize;
        touch-action: none;
        user-select: none;
      }
      .meter-glow {
        position: absolute;
        left: 5%;
        bottom: -20px;
        width: 60%;
        height: 52px;
        border-radius: 999px;
        filter: blur(24px);
        opacity: 0.48;
        pointer-events: none;
        will-change: width, background;
      }
      .meter-tray {
        position: relative;
        width: 100%;
        padding: 11px 12px;
        border-radius: 19px;
        background: linear-gradient(180deg, #ffffff 0%, #f7f9fc 100%);
        border: 1px solid rgba(15, 23, 42, 0.08);
        box-shadow:
          0 18px 38px rgba(15, 23, 42, 0.09),
          0 4px 12px rgba(15, 23, 42, 0.05),
          inset 0 1px 0 rgba(255, 255, 255, 0.98);
      }
      [data-theme="dark"] .meter-tray {
        background: linear-gradient(180deg, #1b1f29 0%, #12151c 100%);
        border-color: rgba(255, 255, 255, 0.1);
        box-shadow: 0 18px 40px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255, 255, 255, 0.08);
      }
      .meter-cells {
        display: grid;
        grid-template-columns: repeat(12, 1fr);
        gap: 6.5px;
        height: 50px;
      }
      .meter-cell {
        border-radius: 7.5px;
        background: #eef2f7;
        box-shadow: inset 0 1.5px 3px rgba(15, 23, 42, 0.07);
        position: relative;
        overflow: hidden;
        will-change: transform, opacity;
      }
      [data-theme="dark"] .meter-cell {
        background: rgba(255, 255, 255, 0.07);
        box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.4);
      }
      .meter-cell-fill {
        position: absolute;
        inset: 0;
        border-radius: 7.5px;
        opacity: 0;
      }
      .meter-cell-fill::after {
        content: '';
        position: absolute;
        top: 1px;
        left: 2px;
        right: 2px;
        height: 44%;
        border-radius: 5px 5px 4px 4px;
        background: linear-gradient(180deg, rgba(255, 255, 255, 0.48) 0%, rgba(255, 255, 255, 0) 100%);
        pointer-events: none;
      }
    `,
    js: `
      const card = document.getElementById('meterCard');
      const tray = document.getElementById('meterTray');
      const cellsWrap = document.getElementById('meterCells');
      const glowEl = document.getElementById('meterGlow');

      const COUNT = 12;
      const fills = [];
      const cells = [];
      for (let i = 0; i < COUNT; i++) {
        const el = document.createElement('div');
        el.className = 'meter-cell';
        const fill = document.createElement('div');
        fill.className = 'meter-cell-fill';
        el.appendChild(fill);
        cellsWrap.appendChild(el);
        cells.push(el);
        fills.push(fill);
      }

      function hexToRgb(hex) {
        const m = /^#?([a-f\\d]{2})([a-f\\d]{2})([a-f\\d]{2})$/i.exec(hex || '#2563eb');
        return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [37, 99, 235];
      }

      const idle = FORMA.createIdleController(card, 2200);
      const levelSpring = new FORMA.Spring(0.56, { stiffness: 260, damping: Number(FORMA.params.damping) || 20 });
      let peakVal = 0.65;
      let peakTimer = 0;
      let dragging = false;

      function setFromPointer(e) {
        const r = tray.getBoundingClientRect();
        const t = FORMA.clamp((e.clientX - r.left - 14) / Math.max(1, r.width - 28), 0.08, 1);
        levelSpring.set(t);
        if (t > peakVal) { peakVal = t; peakTimer = 0.6; }
      }

      window.addEventListener('pointerdown', (e) => { dragging = true; idle.markInput(); setFromPointer(e); });
      window.addEventListener('pointermove', (e) => {
        if (dragging || e.pointerType === 'mouse') {
          idle.markInput();
          setFromPointer(e);
        }
      });
      window.addEventListener('pointerup', () => { dragging = false; });
      card.addEventListener('click', (e) => {
        idle.markInput();
        setFromPointer(e);
        levelSpring.impulse(1.6);
      });

      FORMA.onUpdate(({ params }) => {
        levelSpring.damping = Number(params.damping) || 20;
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          const target = 0.6 + 0.24 * Math.sin(elapsed * 1.5 - 0.5) + 0.08 * Math.sin(elapsed * 3.1 + 0.6);
          levelSpring.set(FORMA.clamp(target, 0.24, 0.94));
        }

        const level = FORMA.clamp(levelSpring.step(dt), 0.04, 1);
        if (level >= peakVal) {
          peakVal = level;
          peakTimer = 0.45;
        } else {
          peakTimer -= dt;
          if (peakTimer <= 0) peakVal = Math.max(level, peakVal - dt * 0.32);
        }

        const accent = String(FORMA.params.accent || '#0ea5e9');
        const [r, g, b] = hexToRgb(accent);
        const topR = Math.min(255, Math.round(r + (186 - r) * 0.55));
        const topG = Math.min(255, Math.round(g + (234 - g) * 0.55));
        const topB = Math.min(255, Math.round(b + (255 - b) * 0.65));
        const botR = Math.max(0, Math.round(r * 0.52));
        const botG = Math.max(0, Math.round(g * 0.62));
        const botB = Math.min(255, Math.round(b * 1.04));
        const gradCss = 'linear-gradient(180deg, rgb(' + topR + ',' + topG + ',' + topB + ') 0%, rgb(' + r + ',' + g + ',' + b + ') 52%, rgb(' + botR + ',' + botG + ',' + botB + ') 100%)';

        const showPeak = Boolean(FORMA.params.peakHold);
        const activeFloat = level * COUNT;
        const peakIdx = Math.min(COUNT - 1, Math.floor(peakVal * COUNT));

        for (let i = 0; i < COUNT; i++) {
          const f = FORMA.clamp(activeFloat - i, 0, 1);
          const isPeakGhost = showPeak && i === peakIdx && f < 0.2 && peakVal - level > 0.06;
          const op = isPeakGhost ? 0.26 : f;
          fills[i].style.background = gradCss;
          fills[i].style.opacity = op.toFixed(3);
          cells[i].style.boxShadow = f > 0.55
            ? '0 3px 10px rgba(' + r + ',' + g + ',' + b + ',0.32)'
            : '';
          cells[i].style.transform = f > 0.05 ? 'scaleY(' + (0.97 + f * 0.03).toFixed(3) + ')' : 'scaleY(0.97)';
        }

        glowEl.style.width = Math.max(18, Math.round(level * 88)) + '%';
        glowEl.style.background = 'radial-gradient(ellipse at center, rgba(' + topR + ',' + topG + ',' + topB + ',0.72) 0%, rgba(' + r + ',' + g + ',' + b + ',0) 75%)';
      });
    `,
  },

  // 248. Phase Lissajous Trace
  {
    slug: 'motion-phase-lissajous',
    section: 'motion',
    group: 'dataviz',
    titleZh: '相位利萨如光迹',
    titleEn: 'Phase Lissajous Trace',
    summaryZh: '蓝宝石示波器风格利萨如谐波轨道，高能光彗星沿谐波轨迹持续扫掠并相位调制。',
    summaryEn: 'Sapphire oscilloscope viewport tracing a glowing Lissajous comet along a delicate harmonic orbit.',
    tags: ['暗黑质感', '光学材质', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '光迹主色', labelEn: 'Trace Color', type: 'color', defaultValue: '#38bdf8' },
      { key: 'freqX', labelZh: 'X 谐波比', labelEn: 'Freq X', type: 'range', defaultValue: 3, min: 1, max: 6, step: 1 },
      { key: 'freqY', labelZh: 'Y 谐波比', labelEn: 'Freq Y', type: 'range', defaultValue: 2, min: 1, max: 6, step: 1 },
    ],
    html: `
      <div class="liss-frame" id="lissFrame">
        <canvas id="lissCanvas"></canvas>
      </div>
    `,
    css: `
      .liss-frame {
        position: relative;
        width: min(362px, calc(100% - 28px));
        height: min(272px, calc(100% - 24px));
        border-radius: 24px;
        background: radial-gradient(ellipse at 50% 45%, #0c101b 0%, #070a11 72%, #05070c 100%);
        border: 1px solid rgba(148, 163, 184, 0.13);
        box-shadow: 0 26px 56px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.06);
        overflow: hidden;
        cursor: grab;
        touch-action: none;
        user-select: none;
      }
      .liss-frame:active { cursor: grabbing; }
      [data-theme="light"] .liss-frame {
        background: radial-gradient(ellipse at 50% 45%, #f8fafc 0%, #eef2f7 100%);
        border-color: rgba(15, 23, 42, 0.1);
        box-shadow: 0 18px 40px rgba(15, 23, 42, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.9);
      }
      #lissCanvas {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        display: block;
      }
    `,
    js: `
      const frame = document.getElementById('lissFrame');
      const canvas = document.getElementById('lissCanvas');
      const ctx = canvas.getContext('2d');

      const idle = FORMA.createIdleController(frame, 2000);
      const presets = [[3, 2], [4, 3], [5, 4], [2, 3], [5, 2]];
      let presetIdx = 0;

      const fxSpring = new FORMA.Spring(Number(FORMA.params.freqX) || 3, { stiffness: 120, damping: 18 });
      const fySpring = new FORMA.Spring(Number(FORMA.params.freqY) || 2, { stiffness: 120, damping: 18 });
      const phaseSpring = new FORMA.Spring(0.75, { stiffness: 150, damping: 20 });

      let dragging = false;
      let dragStartX = 0;
      let phaseOffset = 0.75;
      let w = 0, h = 0, dpr = 1;

      function hexToRgb(hex) {
        const m = /^#?([a-f\\d]{2})([a-f\\d]{2})([a-f\\d]{2})$/i.exec(hex || '#38bdf8');
        return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [56, 189, 248];
      }

      function syncSize() {
        const r = frame.getBoundingClientRect();
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        if (Math.round(r.width) !== w || Math.round(r.height) !== h) {
          w = Math.max(1, Math.round(r.width));
          h = Math.max(1, Math.round(r.height));
          canvas.width = Math.round(w * dpr);
          canvas.height = Math.round(h * dpr);
        }
      }

      frame.addEventListener('pointerdown', (e) => {
        dragging = true;
        dragStartX = e.clientX;
        idle.markInput();
      });
      frame.addEventListener('pointermove', (e) => {
        if (dragging) {
          const dx = e.clientX - dragStartX;
          dragStartX = e.clientX;
          phaseOffset += dx * 0.014;
          phaseSpring.set(phaseOffset);
          idle.markInput();
        } else if (e.pointerType === 'mouse') {
          const r = frame.getBoundingClientRect();
          const nx = (e.clientX - r.left) / Math.max(1, r.width);
          phaseSpring.set(phaseOffset + (nx - 0.5) * Math.PI);
          idle.markInput();
        }
      });
      window.addEventListener('pointerup', () => { dragging = false; });
      frame.addEventListener('click', () => {
        idle.markInput();
        presetIdx = (presetIdx + 1) % presets.length;
        fxSpring.set(presets[presetIdx][0]);
        fySpring.set(presets[presetIdx][1]);
      });

      FORMA.onUpdate(({ params }) => {
        fxSpring.set(Number(params.freqX) || 3);
        fySpring.set(Number(params.freqY) || 2);
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        syncSize();
        if (idle.idle) {
          phaseSpring.set(0.65 + elapsed * 0.55);
        }
        const fx = fxSpring.step(dt);
        const fy = fySpring.step(dt);
        const phi = phaseSpring.step(dt);
        const accent = String(FORMA.params.accent || '#38bdf8');
        const [ar, ag, ab] = hexToRgb(accent);
        const dark = FORMA.theme === 'dark';

        ctx.save();
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, w, h);

        const cx = w * 0.5;
        const cy = h * 0.5;
        const rx = w * 0.39;
        const ry = h * 0.36;

        // Delicate recessed center crosshair
        ctx.strokeStyle = dark ? 'rgba(148,163,184,0.075)' : 'rgba(15,23,42,0.065)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(cx, 18); ctx.lineTo(cx, h - 18);
        ctx.moveTo(18, cy); ctx.lineTo(w - 18, cy);
        ctx.stroke();

        // Subtle ghostly full harmonic orbit
        const fullPts = 280;
        ctx.beginPath();
        for (let i = 0; i <= fullPts; i++) {
          const t = (i / fullPts) * Math.PI * 2;
          const x = cx + Math.sin(fx * t + phi) * rx;
          const y = cy + Math.sin(fy * t) * ry;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (dark ? 0.24 : 0.24) + ')';
        ctx.lineWidth = 1.45;
        ctx.stroke();

        // Luminous sweeping phosphor comet trail
        const headT = elapsed * 2.85;
        const trailSpan = Math.PI * 0.88;
        const segs = 84;
        for (let i = 0; i < segs; i++) {
          const u0 = i / segs;
          const u1 = (i + 1) / segs;
          const t0 = headT - (1 - u0) * trailSpan;
          const t1 = headT - (1 - u1) * trailSpan;
          const x0 = cx + Math.sin(fx * t0 + phi) * rx;
          const y0 = cy + Math.sin(fy * t0) * ry;
          const x1 = cx + Math.sin(fx * t1 + phi) * rx;
          const y1 = cy + Math.sin(fy * t1) * ry;
          const power = Math.pow(u1, 1.65);

          ctx.beginPath();
          ctx.moveTo(x0, y0);
          ctx.lineTo(x1, y1);
          ctx.lineCap = 'round';
          ctx.lineWidth = 1.4 + power * 2.6;
          if (dark) {
            const cr = Math.round(ar + (255 - ar) * Math.pow(u1, 2.0));
            const cg = Math.round(ag + (255 - ag) * Math.pow(u1, 2.0));
            const cb = Math.round(ab + (255 - ab) * Math.pow(u1, 2.0));
            ctx.strokeStyle = 'rgba(' + cr + ',' + cg + ',' + cb + ',' + (power * 0.98).toFixed(3) + ')';
          } else {
            ctx.strokeStyle = 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (power * 0.94).toFixed(3) + ')';
          }
          ctx.stroke();
        }

        // Incandescent leading beam head with soft sapphire halo
        const hx = cx + Math.sin(fx * headT + phi) * rx;
        const hy = cy + Math.sin(fy * headT) * ry;

        const bloom = ctx.createRadialGradient(hx, hy, 1, hx, hy, 28);
        bloom.addColorStop(0, dark ? 'rgba(255,255,255,1)' : 'rgba(' + ar + ',' + ag + ',' + ab + ',1)');
        bloom.addColorStop(0.26, 'rgba(' + ar + ',' + ag + ',' + ab + ',0.9)');
        bloom.addColorStop(0.6, 'rgba(' + ar + ',' + ag + ',' + ab + ',0.26)');
        bloom.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = bloom;
        ctx.beginPath();
        ctx.arc(hx, hy, 28, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.arc(hx, hy, 4.2, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.fill();

        ctx.restore();
      });
    `,
  },

  // 249. Precision Bubble Level
  {
    slug: 'motion-bubble-balance',
    section: 'motion',
    group: 'dataviz',
    titleZh: '精密气泡水平仪',
    titleEn: 'Precision Bubble Level',
    summaryZh: '悬浮立体光学玻璃水平管，整体随倾角倾斜并驱动高光冰蓝液泡惯性滑移与归零发光。',
    summaryEn: 'Floating 3D tilting optical glass spirit vial with inertial luminous cyan bubble & zero-level aura.',
    tags: ['微交互', '弹簧动画', '光学材质'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'sensitivity', labelZh: '倾斜灵敏度', labelEn: 'Sensitivity', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1 },
      { key: 'damping', labelZh: '液体阻尼', labelEn: 'Fluid Damping', type: 'range', defaultValue: 14, min: 8, max: 26, step: 1 },
      { key: 'snapGreen', labelZh: '归零绿灯锁', labelEn: 'Green Zero Lock', type: 'toggle', defaultValue: false },
    ],
    html: `
      <div class="level-stage" id="levelCard">
        <div class="vial-aura" id="vialAura"></div>
        <div class="vial-body" id="vialBody">
          <div class="vial-glass" id="vialGlass">
            <div class="vial-bubble" id="vialBubble"></div>
            <div class="vial-rings">
              <span class="vial-ring"></span>
              <span class="vial-ring"></span>
            </div>
            <div class="vial-gloss"></div>
          </div>
        </div>
      </div>
    `,
    css: `
      .level-stage {
        position: relative;
        width: min(440px, calc(100% - 24px));
        height: 220px;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: ew-resize;
        touch-action: none;
        user-select: none;
      }
      .vial-aura {
        position: absolute;
        width: 156px;
        height: 86px;
        border-radius: 999px;
        background: radial-gradient(ellipse at center, rgba(14, 165, 233, 0.52) 0%, rgba(56, 189, 248, 0) 74%);
        filter: blur(22px);
        opacity: 0.45;
        pointer-events: none;
        will-change: transform, opacity;
      }
      .level-stage.is-green-level .vial-aura {
        background: radial-gradient(ellipse at center, rgba(52, 199, 89, 0.5) 0%, rgba(52, 199, 89, 0) 74%);
      }
      .vial-body {
        position: relative;
        width: min(376px, 100%);
        height: 84px;
        border-radius: 999px;
        will-change: transform;
      }
      .vial-glass {
        position: relative;
        width: 100%;
        height: 100%;
        border-radius: 999px;
        background: linear-gradient(180deg, #ffffff 0%, #f1f5fa 44%, #e2ebf5 82%, #f4f8fc 100%);
        border: 1px solid rgba(148, 163, 184, 0.28);
        box-shadow:
          0 20px 44px rgba(15, 23, 42, 0.11),
          0 5px 14px rgba(15, 23, 42, 0.05),
          inset 0 3px 7px rgba(255, 255, 255, 0.96),
          inset 0 -6px 12px rgba(148, 163, 184, 0.24);
        overflow: hidden;
      }
      [data-theme="dark"] .vial-glass {
        background: linear-gradient(180deg, #272d3b 0%, #171c26 48%, #10141c 85%, #1d2330 100%);
        border-color: rgba(255, 255, 255, 0.16);
        box-shadow:
          0 20px 44px rgba(0, 0, 0, 0.55),
          inset 0 2px 6px rgba(255, 255, 255, 0.14),
          inset 0 -5px 12px rgba(0, 0, 0, 0.55);
      }
      .vial-bubble {
        position: absolute;
        top: 12px;
        left: 50%;
        width: 96px;
        height: 58px;
        margin-left: -48px;
        border-radius: 999px;
        background:
          radial-gradient(ellipse at 50% 20%, rgba(255, 255, 255, 0.98) 0%, rgba(224, 246, 255, 0.94) 36%, rgba(125, 211, 252, 0.86) 68%, rgba(14, 165, 233, 0.96) 100%);
        border: 1.2px solid rgba(56, 189, 248, 0.72);
        box-shadow:
          0 8px 24px rgba(56, 189, 248, 0.48),
          inset 0 5px 9px rgba(255, 255, 255, 0.98),
          inset 0 -6px 11px rgba(2, 132, 199, 0.52);
        will-change: transform;
      }
      .level-stage.is-green-level .vial-bubble {
        background:
          radial-gradient(ellipse at 50% 24%, rgba(255, 255, 255, 0.98) 0%, rgba(220, 252, 231, 0.92) 34%, rgba(52, 211, 153, 0.88) 72%, rgba(22, 163, 74, 0.96) 100%);
        border-color: rgba(34, 197, 94, 0.65);
        box-shadow:
          0 6px 20px rgba(34, 197, 94, 0.42),
          inset 0 4px 7px rgba(255, 255, 255, 0.92),
          inset 0 -5px 10px rgba(21, 128, 61, 0.5);
      }
      .vial-rings {
        position: absolute;
        inset: 0;
        z-index: 2;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 100px;
        pointer-events: none;
      }
      .vial-ring {
        width: 1.5px;
        height: 100%;
        background: linear-gradient(180deg, rgba(100, 116, 139, 0.24) 0%, rgba(51, 65, 85, 0.56) 50%, rgba(100, 116, 139, 0.24) 100%);
      }
      [data-theme="dark"] .vial-ring {
        background: linear-gradient(180deg, rgba(255, 255, 255, 0.14) 0%, rgba(255, 255, 255, 0.44) 50%, rgba(255, 255, 255, 0.14) 100%);
      }
      .vial-gloss {
        position: absolute;
        top: 5px;
        left: 20px;
        right: 20px;
        height: 15px;
        border-radius: 999px;
        background: linear-gradient(180deg, rgba(255, 255, 255, 0.85) 0%, rgba(255, 255, 255, 0) 100%);
        pointer-events: none;
      }
      [data-theme="dark"] .vial-gloss {
        background: linear-gradient(180deg, rgba(255, 255, 255, 0.24) 0%, rgba(255, 255, 255, 0) 100%);
      }
    `,
    js: `
      const card = document.getElementById('levelCard');
      const body = document.getElementById('vialBody');
      const vial = document.getElementById('vialGlass');
      const bubble = document.getElementById('vialBubble');
      const aura = document.getElementById('vialAura');

      const idle = FORMA.createIdleController(card, 2000);
      const tiltSpring = new FORMA.Spring(-2.2, { stiffness: 150, damping: Number(FORMA.params.damping) || 15 });
      const bubbleSpring = new FORMA.Spring(-2.2, { stiffness: 120, damping: 13 });
      let dragging = false;

      function updateTilt(e) {
        const r = vial.getBoundingClientRect();
        const norm = FORMA.clamp(((e.clientX - r.left) / Math.max(1, r.width) - 0.5) * 2.2, -1, 1);
        const sens = Number(FORMA.params.sensitivity) || 1.0;
        let deg = FORMA.clamp(norm * 8.0 * sens, -10, 10);
        if (Math.abs(deg) < 0.55) deg = FORMA.lerp(deg, 0, 0.85);
        tiltSpring.set(deg);
      }

      window.addEventListener('pointerdown', (e) => { dragging = true; idle.markInput(); updateTilt(e); });
      window.addEventListener('pointermove', (e) => {
        if (dragging || e.pointerType === 'mouse') {
          idle.markInput();
          updateTilt(e);
        }
      });
      window.addEventListener('pointerup', () => { dragging = false; });
      card.addEventListener('click', () => {
        idle.markInput();
        tiltSpring.set(0);
      });

      FORMA.onUpdate(({ params }) => {
        const d = Number(params.damping) || 15;
        tiltSpring.damping = d;
        bubbleSpring.damping = Math.max(8, d - 2);
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          const raw = Math.sin(elapsed * 0.92 - 0.8) * 2.8;
          const deg = Math.abs(raw) < 0.6 ? 0 : raw;
          tiltSpring.set(deg);
        }

        const deg = tiltSpring.step(dt);
        bubbleSpring.set(deg);
        const bDeg = bubbleSpring.step(dt);
        const bVel = bubbleSpring.velocity;

        const maxTravel = Math.max(48, vial.clientWidth * 0.5 - 58);
        const offsetPx = FORMA.clamp((bDeg / 7.5) * maxTravel, -maxTravel, maxTravel);
        const stretchX = 1 + FORMA.clamp(Math.abs(bVel) * 0.008, 0, 0.14);
        const squashY = 1 / Math.sqrt(stretchX);

        body.style.transform = 'rotate(' + (deg * 0.62).toFixed(2) + 'deg)';
        bubble.style.transform = 'translate3d(' + offsetPx.toFixed(2) + 'px, 0, 0) scale(' + stretchX.toFixed(3) + ', ' + squashY.toFixed(3) + ')';

        const isLevel = Math.abs(bDeg) < 0.65;
        const greenLock = Boolean(FORMA.params.snapGreen);
        card.classList.toggle('is-green-level', isLevel && greenLock);

        const glowIntensity = isLevel ? 0.92 : 0.34;
        aura.style.opacity = glowIntensity.toFixed(2);
        aura.style.transform = 'translate3d(' + (offsetPx * 0.85).toFixed(1) + 'px, 12px, 0) scale(' + (isLevel ? 1.25 : 0.95) + ')';
      });
    `,
  },

  // 250. LED Dot Matrix Pulse
  {
    slug: 'motion-matrix-pulse',
    section: 'motion',
    group: 'dataviz',
    titleZh: '脉冲点阵微光屏',
    titleEn: 'LED Dot Matrix Pulse',
    summaryZh: '10×5 精密阳极黑微孔点阵模块，高能蓝宝石焦点光斑沿阵列平滑扫掠并响应涟漪。',
    summaryEn: '10×5 precision dark anodized dot matrix swept by a focused luminous sapphire pulse.',
    tags: ['暗黑质感', '微交互', '光学材质'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '点阵光色', labelEn: 'LED Color', type: 'color', defaultValue: '#38bdf8' },
      {
        key: 'waveMode',
        labelZh: '波纹模式',
        labelEn: 'Wave Mode',
        type: 'select',
        defaultValue: 'spotlight',
        options: [
          { value: 'spotlight', labelZh: '焦点巡航', labelEn: 'Spotlight' },
          { value: 'radial', labelZh: '中心脉冲', labelEn: 'Radial' },
          { value: 'sweep', labelZh: '斜向扫描', labelEn: 'Sweep' },
        ],
      },
      { key: 'brightness', labelZh: '亮度增益', labelEn: 'Brightness', type: 'range', defaultValue: 1.0, min: 0.6, max: 1.4, step: 0.1 },
    ],
    html: `
      <div class="mat-pad" id="matScreen">
        <canvas id="matCanvas"></canvas>
      </div>
    `,
    css: `
      .mat-pad {
        position: relative;
        width: min(366px, calc(100% - 28px));
        height: min(200px, calc(100% - 28px));
        border-radius: 22px;
        background: linear-gradient(180deg, #0d1018 0%, #07090e 100%);
        border: 1px solid rgba(255, 255, 255, 0.075);
        box-shadow: 0 26px 58px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.08);
        overflow: hidden;
        cursor: crosshair;
        user-select: none;
      }
      [data-theme="light"] .mat-pad {
        background: linear-gradient(180deg, #1b202d 0%, #10131c 100%);
        box-shadow: 0 20px 44px rgba(15, 23, 42, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.12);
      }
      #matCanvas {
        width: 100%;
        height: 100%;
        display: block;
      }
    `,
    js: `
      const screen = document.getElementById('matScreen');
      const canvas = document.getElementById('matCanvas');
      const ctx = canvas.getContext('2d');

      const COLS = 10;
      const ROWS = 5;
      const idle = FORMA.createIdleController(screen, 2200);
      const pxSpring = new FORMA.Spring(0.32, { stiffness: 120, damping: 20 });
      const pySpring = new FORMA.Spring(0.48, { stiffness: 120, damping: 20 });
      let shock = { x: 0.5, y: 0.5, r: 99 };
      let w = 0, h = 0, dpr = 1;

      function hexToRgb(hex) {
        const m = /^#?([a-f\\d]{2})([a-f\\d]{2})([a-f\\d]{2})$/i.exec(hex || '#38bdf8');
        return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [56, 189, 248];
      }

      function syncSize() {
        const r = screen.getBoundingClientRect();
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        if (Math.round(r.width) !== w || Math.round(r.height) !== h) {
          w = Math.max(1, Math.round(r.width));
          h = Math.max(1, Math.round(r.height));
          canvas.width = Math.round(w * dpr);
          canvas.height = Math.round(h * dpr);
        }
      }

      screen.addEventListener('pointermove', (e) => {
        const r = screen.getBoundingClientRect();
        pxSpring.set(FORMA.clamp((e.clientX - r.left) / Math.max(1, r.width), 0, 1));
        pySpring.set(FORMA.clamp((e.clientY - r.top) / Math.max(1, r.height), 0, 1));
        idle.markInput();
      });
      screen.addEventListener('click', (e) => {
        const r = screen.getBoundingClientRect();
        shock.x = FORMA.clamp((e.clientX - r.left) / Math.max(1, r.width), 0, 1);
        shock.y = FORMA.clamp((e.clientY - r.top) / Math.max(1, r.height), 0, 1);
        shock.r = 0;
        idle.markInput();
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        syncSize();
        if (shock.r < 3) shock.r += dt * 1.9;

        if (idle.idle) {
          pxSpring.set(0.5 + 0.3 * Math.sin(elapsed * 0.62 - 0.8));
          pySpring.set(0.5 + 0.2 * Math.sin(elapsed * 0.95 + 0.3));
        }

        const sx = pxSpring.step(dt);
        const sy = pySpring.step(dt);
        const accent = String(FORMA.params.accent || '#38bdf8');
        const [ar, ag, ab] = hexToRgb(accent);
        const mode = String(FORMA.params.waveMode || 'spotlight');
        const bright = Number(FORMA.params.brightness) || 1.0;

        ctx.save();
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, w, h);

        const padX = 32;
        const padY = 30;
        const cellW = (w - padX * 2) / (COLS - 1);
        const cellH = (h - padY * 2) / (ROWS - 1);
        const holeR = Math.min(cellW, cellH) * 0.24;

        // Ambient glow behind spotlight on the anodized housing
        const gx = padX + sx * (w - padX * 2);
        const gy = padY + sy * (h - padY * 2);
        const amb = ctx.createRadialGradient(gx, gy, 4, gx, gy, Math.max(w, h) * 0.38);
        amb.addColorStop(0, 'rgba(' + ar + ',' + ag + ',' + ab + ',0.16)');
        amb.addColorStop(0.55, 'rgba(' + ar + ',' + ag + ',' + ab + ',0.04)');
        amb.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = amb;
        ctx.fillRect(0, 0, w, h);

        for (let r = 0; r < ROWS; r++) {
          for (let c = 0; c < COLS; c++) {
            const nx = c / (COLS - 1);
            const ny = r / (ROWS - 1);
            let v = 0;
            if (mode === 'radial') {
              const dist = Math.hypot((nx - 0.5) * 1.8, ny - 0.5);
              v = Math.pow(Math.max(0, Math.sin(dist * 6.5 - elapsed * 2.2)), 2);
            } else if (mode === 'sweep') {
              const wave = Math.sin((nx * 4.0 + ny * 1.3) - elapsed * 2.0);
              v = Math.pow(Math.max(0, wave), 2.2);
            } else {
              const dist = Math.hypot((nx - sx) * 1.75, (ny - sy) * 1.05);
              v = Math.exp(-dist * dist * 4.6);
            }

            if (shock.r < 2.2) {
              const sd = Math.hypot((nx - shock.x) * 1.9, ny - shock.y);
              v += Math.exp(-Math.pow((sd - shock.r) * 7, 2)) * 0.95;
            }

            const inten = FORMA.clamp(v * bright, 0, 1);
            const cx = padX + c * cellW;
            const cy = padY + r * cellH;

            // Machined dark circular recess ring
            ctx.beginPath();
            ctx.arc(cx, cy, holeR, 0, Math.PI * 2);
            ctx.fillStyle = '#07090e';
            ctx.fill();
            ctx.lineWidth = 1.1;
            ctx.strokeStyle = 'rgba(148,163,184,0.16)';
            ctx.stroke();

            if (inten > 0.03) {
              // Soft halo bloom for lit micro-LED
              if (inten > 0.16) {
                const haloR = holeR * (1.8 + inten * 1.7);
                const halo = ctx.createRadialGradient(cx, cy, holeR * 0.2, cx, cy, haloR);
                halo.addColorStop(0, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (inten * 0.55).toFixed(3) + ')');
                halo.addColorStop(1, 'rgba(0,0,0,0)');
                ctx.fillStyle = halo;
                ctx.beginPath();
                ctx.arc(cx, cy, haloR, 0, Math.PI * 2);
                ctx.fill();
              }

              // Crisp LED lens with incandescent white-hot core
              const lr = holeR * (0.62 + inten * 0.34);
              const core = ctx.createRadialGradient(cx, cy, 0, cx, cy, lr);
              const wr = Math.round(ar + (255 - ar) * Math.pow(inten, 1.4));
              const wg = Math.round(ag + (255 - ag) * Math.pow(inten, 1.4));
              const wb = Math.round(ab + (255 - ab) * Math.pow(inten, 1.4));
              core.addColorStop(0, 'rgba(' + wr + ',' + wg + ',' + wb + ',' + FORMA.clamp(0.35 + inten * 0.65, 0, 1).toFixed(3) + ')');
              core.addColorStop(0.65, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + FORMA.clamp(inten * 0.9, 0, 1).toFixed(3) + ')');
              core.addColorStop(1, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (inten * 0.2).toFixed(3) + ')');
              ctx.fillStyle = core;
              ctx.beginPath();
              ctx.arc(cx, cy, lr, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
        ctx.restore();
      });
    `,
  },

  // 251. Optical Spline Telemetry Scanner
  {
    slug: 'motion-spline-scanner',
    section: 'motion',
    group: 'dataviz',
    titleZh: '光学样条遥测扫描仪',
    titleEn: 'Optical Spline Telemetry Scanner',
    summaryZh: '悬浮于深黑舞台的发光平滑样条波形，由垂直蓝宝石光学扫描束实时追踪并浮现频率读数。',
    summaryEn: 'Frameless luminous spline waveform traced by a vertical optical scanner beam & floating readout pill.',
    tags: ['暗黑质感', '光学材质', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '光束色', labelEn: 'Beam Color', type: 'color', defaultValue: '#38bdf8' },
      { key: 'scanSpeed', labelZh: '扫描速率', labelEn: 'Scan Speed', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.0, step: 0.1 },
      { key: 'glow', labelZh: '光学辉光', labelEn: 'Bloom', type: 'range', defaultValue: 1.0, min: 0.2, max: 1.5, step: 0.1 },
    ],
    html: `
      <div class="scan-stage" id="scanPlot">
        <canvas id="scanCanvas"></canvas>
        <div class="scan-pill mono" id="scanPill"><i class="scan-dot" id="scanDot"></i><span id="scanVal">97.5 Hz</span></div>
      </div>
    `,
    css: `
      .scan-stage {
        position: relative;
        width: min(490px, calc(100% - 24px));
        height: min(232px, calc(100% - 24px));
        cursor: ew-resize;
        touch-action: none;
        user-select: none;
      }
      #scanCanvas {
        width: 100%;
        height: 100%;
        display: block;
      }
      .scan-pill {
        position: absolute;
        top: 0;
        left: 0;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 4px 10px;
        border-radius: 999px;
        background: rgba(11, 15, 25, 0.88);
        border: 1px solid rgba(56, 189, 248, 0.32);
        color: #f1f5f9;
        font-size: 11px;
        font-weight: 600;
        letter-spacing: 0.01em;
        pointer-events: none;
        white-space: nowrap;
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.48), 0 0 14px rgba(56, 189, 248, 0.18);
        will-change: transform;
      }
      [data-theme="light"] .scan-pill {
        background: rgba(255, 255, 255, 0.94);
        border-color: rgba(14, 165, 233, 0.35);
        color: #0f172a;
        box-shadow: 0 8px 20px rgba(15, 23, 42, 0.12);
      }
      .scan-dot {
        width: 5px;
        height: 5px;
        border-radius: 50%;
        background: #38bdf8;
        box-shadow: 0 0 8px #38bdf8;
        display: inline-block;
      }
    `,
    js: `
      const plot = document.getElementById('scanPlot');
      const canvas = document.getElementById('scanCanvas');
      const ctx = canvas.getContext('2d');
      const pill = document.getElementById('scanPill');
      const valEl = document.getElementById('scanVal');
      const dotEl = document.getElementById('scanDot');

      const idle = FORMA.createIdleController(plot, 2000);
      const scanSpring = new FORMA.Spring(0.18, { stiffness: 180, damping: 22 });
      const pillYSpring = new FORMA.Spring(70, { stiffness: 210, damping: 24 });
      let w = 0, h = 0, dpr = 1;

      function hexToRgb(hex) {
        const m = /^#?([a-f\\d]{2})([a-f\\d]{2})([a-f\\d]{2})$/i.exec(hex || '#38bdf8');
        return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [56, 189, 248];
      }

      function syncSize() {
        const r = plot.getBoundingClientRect();
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        if (Math.round(r.width) !== w || Math.round(r.height) !== h) {
          w = Math.max(1, Math.round(r.width));
          h = Math.max(1, Math.round(r.height));
          canvas.width = Math.round(w * dpr);
          canvas.height = Math.round(h * dpr);
        }
      }

      function sampleCurve(u, t) {
        const drift = t * 0.72;
        const val =
          0.5 +
          0.22 * Math.sin(u * 6.8 + drift) +
          0.14 * Math.cos(u * 11.2 - drift * 0.85) +
          0.07 * Math.sin(u * 17.5 + drift * 1.15);
        return FORMA.clamp(val, 0.14, 0.88);
      }

      function setFromPointer(e) {
        const r = plot.getBoundingClientRect();
        const u = FORMA.clamp((e.clientX - r.left) / Math.max(1, r.width), 0.06, 0.94);
        scanSpring.set(u);
      }

      plot.addEventListener('pointerdown', (e) => { idle.markInput(); setFromPointer(e); });
      plot.addEventListener('pointermove', (e) => {
        if (e.buttons > 0 || e.pointerType === 'mouse') {
          idle.markInput();
          setFromPointer(e);
        }
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        syncSize();
        const spd = Number(FORMA.params.scanSpeed) || 1.0;
        if (idle.idle) {
          const u = 0.5 + 0.39 * Math.sin(elapsed * 0.95 * spd - 1.35);
          scanSpring.set(u);
        }

        const scanU = FORMA.clamp(scanSpring.step(dt), 0.05, 0.95);
        const accent = String(FORMA.params.accent || '#38bdf8');
        const [ar, ag, ab] = hexToRgb(accent);
        const glowAmt = Number(FORMA.params.glow) || 1.0;
        const dark = FORMA.theme === 'dark';

        dotEl.style.background = accent;
        dotEl.style.boxShadow = '0 0 8px ' + accent;

        ctx.save();
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, w, h);

        const padY = 26;
        const plotH = h - padY * 2;

        // Delicate fading horizontal hairlines
        for (let i = 0; i < 4; i++) {
          const gy = padY + (plotH / 3) * i;
          const lg = ctx.createLinearGradient(0, gy, w, gy);
          const col = dark ? 'rgba(148,163,184,0.09)' : 'rgba(15,23,42,0.08)';
          lg.addColorStop(0, 'rgba(0,0,0,0)');
          lg.addColorStop(0.12, col);
          lg.addColorStop(0.88, col);
          lg.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.strokeStyle = lg;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(0, gy);
          ctx.lineTo(w, gy);
          ctx.stroke();
        }

        // Soft vertical optical scanner curtain behind spline
        const sx = scanU * w;
        const sv = sampleCurve(scanU, elapsed);
        const sy = padY + (1 - sv) * plotH;

        const beamW = 34;
        const hBeam = ctx.createLinearGradient(sx - beamW, 0, sx + beamW, 0);
        hBeam.addColorStop(0, 'rgba(' + ar + ',' + ag + ',' + ab + ',0)');
        hBeam.addColorStop(0.5, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (dark ? 0.24 : 0.16) * glowAmt + ')');
        hBeam.addColorStop(1, 'rgba(' + ar + ',' + ag + ',' + ab + ',0)');

        ctx.save();
        ctx.fillStyle = hBeam;
        ctx.fillRect(sx - beamW, 10, beamW * 2, h - 20);

        // Crisp vertical hairline beam with top/bottom fade
        const vLine = ctx.createLinearGradient(sx, 8, sx, h - 8);
        vLine.addColorStop(0, 'rgba(' + ar + ',' + ag + ',' + ab + ',0)');
        vLine.addColorStop(0.2, 'rgba(' + ar + ',' + ag + ',' + ab + ',0.45)');
        vLine.addColorStop(0.5, 'rgba(224,244,255,0.85)');
        vLine.addColorStop(0.8, 'rgba(' + ar + ',' + ag + ',' + ab + ',0.45)');
        vLine.addColorStop(1, 'rgba(' + ar + ',' + ag + ',' + ab + ',0)');
        ctx.strokeStyle = vLine;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(sx, 8);
        ctx.lineTo(sx, h - 8);
        ctx.stroke();
        ctx.restore();

        // Translucent area under spline
        const steps = 140;
        ctx.beginPath();
        for (let i = 0; i <= steps; i++) {
          const u = i / steps;
          const x = u * w;
          const y = padY + (1 - sampleCurve(u, elapsed)) * plotH;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.lineTo(w, h - 10);
        ctx.lineTo(0, h - 10);
        ctx.closePath();
        const aGrad = ctx.createLinearGradient(0, padY, 0, h - 10);
        aGrad.addColorStop(0, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (dark ? 0.18 : 0.14) + ')');
        aGrad.addColorStop(1, 'rgba(' + ar + ',' + ag + ',' + ab + ',0)');
        ctx.fillStyle = aGrad;
        ctx.fill();

        // Luminous spline stroke + crisp bright core
        ctx.save();
        ctx.beginPath();
        for (let i = 0; i <= steps; i++) {
          const u = i / steps;
          const x = u * w;
          const y = padY + (1 - sampleCurve(u, elapsed)) * plotH;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = 'rgb(' + ar + ',' + ag + ',' + ab + ')';
        ctx.lineWidth = 2.2;
        ctx.shadowColor = 'rgb(' + ar + ',' + ag + ',' + ab + ')';
        ctx.shadowBlur = (dark ? 14 : 6) * glowAmt;
        ctx.stroke();

        ctx.shadowBlur = 0;
        ctx.strokeStyle = dark ? 'rgba(224,244,255,0.68)' : 'rgb(' + ar + ',' + ag + ',' + ab + ')';
        ctx.lineWidth = 1.0;
        ctx.stroke();
        ctx.restore();

        // Incandescent intersection probe node
        const bloom = ctx.createRadialGradient(sx, sy, 1, sx, sy, 20 * glowAmt);
        bloom.addColorStop(0, '#ffffff');
        bloom.addColorStop(0.28, 'rgba(' + ar + ',' + ag + ',' + ab + ',0.9)');
        bloom.addColorStop(0.65, 'rgba(' + ar + ',' + ag + ',' + ab + ',0.2)');
        bloom.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = bloom;
        ctx.beginPath();
        ctx.arc(sx, sy, 20 * glowAmt, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.arc(sx, sy, 3.6, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.fill();

        // Update floating readout pill above probe
        const hz = 48 + sv * 72;
        valEl.textContent = hz.toFixed(1) + ' Hz';

        pillYSpring.set(FORMA.clamp(sy - 38, 6, h - 34));
        const py = pillYSpring.step(dt);
        const pillW = pill.offsetWidth || 76;
        const px = FORMA.clamp(sx - pillW / 2, 6, Math.max(6, w - pillW - 6));
        pill.style.transform = 'translate3d(' + px.toFixed(1) + 'px, ' + py.toFixed(1) + 'px, 0)';

        ctx.restore();
      });
    `,
  },

  // 252. Smooth Bezier Probe Chart
  {
    slug: 'motion-bezier-chart',
    section: 'motion',
    group: 'dataviz',
    titleZh: '液态平滑贝塞尔探针折线',
    titleEn: 'Smooth Bezier Probe Chart',
    summaryZh: '极简白瓷遥测面积折线图，双层平滑曲线配实时游标探针与悬浮玻璃数值胶囊。',
    summaryEn: 'Refined telemetry area chart with gliding probe dot, dynamic date readout & glass value capsule.',
    tags: ['卡片', '微交互', '弹簧动画'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '折线主色', labelEn: 'Line Color', type: 'color', defaultValue: '#2563eb' },
      { key: 'smoothness', labelZh: '曲率张力', labelEn: 'Smoothness', type: 'range', defaultValue: 0.35, min: 0.15, max: 0.5, step: 0.05 },
      { key: 'showArea', labelZh: '渐变面积', labelEn: 'Area Fill', type: 'toggle', defaultValue: true },
    ],
    html: `
      <div class="bez-card" id="bezCard">
        <div class="bez-head">
          <div>
            <div class="bez-kicker">NET VOLUME TELEMETRY</div>
            <div class="bez-kpi-row">
              <span class="bez-kpi tabular" id="bezKpi">+$30,683</span>
              <span class="bez-delta tabular" id="bezDelta">+11.4%</span>
            </div>
          </div>
          <div class="bez-date mono" id="bezDate">2026 · MAR 01</div>
        </div>
        <div class="bez-body">
          <div class="bez-yaxis mono">
            <span>$50K</span>
            <span>$40K</span>
            <span>$30K</span>
            <span>$20K</span>
            <span>$10K</span>
          </div>
          <div class="bez-stage" id="bezStage">
            <svg id="bezSvg" viewBox="0 0 360 176" preserveAspectRatio="none">
              <defs>
                <linearGradient id="bezGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" id="bezStopTop" stop-color="#2563eb" stop-opacity="0.18"/>
                  <stop offset="100%" id="bezStopBot" stop-color="#2563eb" stop-opacity="0"/>
                </linearGradient>
              </defs>
              <g class="bez-grid">
                <line x1="0" y1="12" x2="360" y2="12"/>
                <line x1="0" y1="49" x2="360" y2="49"/>
                <line x1="0" y1="86" x2="360" y2="86"/>
                <line x1="0" y1="123" x2="360" y2="123"/>
                <line x1="0" y1="160" x2="360" y2="160"/>
              </g>
              <path id="bezBaseLine" fill="none" stroke-width="1.35" stroke-linecap="round"/>
              <path id="bezArea" fill="url(#bezGrad)"/>
              <path id="bezLine" fill="none" stroke-width="2.5" stroke-linecap="round"/>
              <line id="bezRule" y1="12" y2="164" stroke-dasharray="2.5 3" stroke-width="1.2"/>
              <circle id="bezFootDot" cy="164" r="2.8"/>
              <circle id="bezHalo" r="11" opacity="0.18"/>
              <circle id="bezDot" r="4.8" stroke-width="2.5"/>
            </svg>
            <div class="bez-tip tabular" id="bezTip">
              <strong id="bezTipVal">+$30,683</strong>
              <span id="bezTipPct">+11.4%</span>
            </div>
            <div class="bez-xaxis mono" id="bezXaxis">
              <span>JAN</span><span>APR</span><span>JUL</span><span>OCT</span><span>DEC</span>
            </div>
          </div>
        </div>
      </div>
    `,
    css: `
      body { background: #f8f9fb; }
      [data-theme="dark"] body, body[data-theme="dark"] { background: #040406; }
      .bez-card {
        width: min(512px, calc(100% - 26px));
        padding: 22px 24px 18px;
        border-radius: 22px;
        background: #ffffff;
        border: 1px solid rgba(15, 23, 42, 0.06);
        box-shadow: 0 20px 48px rgba(15, 23, 42, 0.075), 0 4px 12px rgba(15, 23, 42, 0.035);
        user-select: none;
      }
      [data-theme="dark"] .bez-card {
        background: #12151e;
        border-color: rgba(255, 255, 255, 0.08);
        box-shadow: 0 22px 48px rgba(0, 0, 0, 0.46);
      }
      .bez-head {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        margin-bottom: 12px;
      }
      .bez-kicker {
        font-size: 9px;
        font-weight: 700;
        letter-spacing: 0.11em;
        color: #94a3b8;
      }
      .bez-kpi-row {
        display: flex;
        align-items: center;
        gap: 8px;
        margin-top: 3px;
      }
      .bez-kpi {
        font-size: 22px;
        font-weight: 700;
        letter-spacing: -0.03em;
        color: #0f172a;
      }
      [data-theme="dark"] .bez-kpi { color: #f8fafc; }
      .bez-delta {
        font-size: 10.5px;
        font-weight: 650;
        padding: 2px 7px;
        border-radius: 999px;
        background: rgba(37, 99, 235, 0.1);
        color: #2563eb;
      }
      [data-theme="dark"] .bez-delta {
        background: rgba(56, 189, 248, 0.16);
        color: #38bdf8;
      }
      .bez-date {
        font-size: 9.5px;
        font-weight: 600;
        letter-spacing: 0.06em;
        color: #94a3b8;
        margin-top: 2px;
      }
      .bez-body {
        display: grid;
        grid-template-columns: 32px 1fr;
        gap: 8px;
        align-items: stretch;
      }
      .bez-yaxis {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        padding: 6px 0 24px;
        font-size: 9px;
        color: #94a3b8;
        text-align: right;
      }
      .bez-stage {
        position: relative;
        cursor: ew-resize;
        touch-action: none;
      }
      #bezSvg {
        width: 100%;
        height: 176px;
        display: block;
        overflow: visible;
      }
      .bez-grid line {
        stroke: rgba(15, 23, 42, 0.055);
        stroke-width: 1;
      }
      [data-theme="dark"] .bez-grid line {
        stroke: rgba(255, 255, 255, 0.06);
      }
      #bezBaseLine {
        stroke: rgba(148, 163, 184, 0.32);
      }
      #bezRule {
        stroke: rgba(37, 99, 235, 0.34);
      }
      #bezDot {
        fill: #ffffff;
      }
      [data-theme="dark"] #bezDot {
        fill: #12151e;
      }
      .bez-tip {
        position: absolute;
        top: 0;
        left: 0;
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 4px 9px;
        border-radius: 999px;
        background: #ffffff;
        border: 1px solid rgba(15, 23, 42, 0.08);
        font-size: 10.5px;
        pointer-events: none;
        white-space: nowrap;
        box-shadow: 0 8px 20px rgba(15, 23, 42, 0.11);
        will-change: transform;
      }
      [data-theme="dark"] .bez-tip {
        background: #1b202e;
        border-color: rgba(255, 255, 255, 0.12);
        box-shadow: 0 8px 22px rgba(0, 0, 0, 0.45);
      }
      .bez-tip strong {
        color: #0f172a;
        font-weight: 700;
      }
      [data-theme="dark"] .bez-tip strong { color: #f8fafc; }
      .bez-tip span {
        font-size: 9.5px;
        font-weight: 650;
        padding: 1px 5px;
        border-radius: 999px;
        background: rgba(37, 99, 235, 0.1);
        color: #2563eb;
      }
      [data-theme="dark"] .bez-tip span {
        background: rgba(56, 189, 248, 0.18);
        color: #38bdf8;
      }
      .bez-xaxis {
        display: flex;
        justify-content: space-between;
        padding-top: 6px;
        font-size: 9px;
        font-weight: 600;
        color: #94a3b8;
      }
      .bez-xaxis span.active {
        color: #2563eb;
      }
      [data-theme="dark"] .bez-xaxis span.active {
        color: #38bdf8;
      }
    `,
    js: `
      const card = document.getElementById('bezCard');
      const plot = document.getElementById('bezStage');
      const baseLineEl = document.getElementById('bezBaseLine');
      const areaEl = document.getElementById('bezArea');
      const lineEl = document.getElementById('bezLine');
      const ruleEl = document.getElementById('bezRule');
      const footDotEl = document.getElementById('bezFootDot');
      const haloEl = document.getElementById('bezHalo');
      const dotEl = document.getElementById('bezDot');
      const tipEl = document.getElementById('bezTip');
      const tipValEl = document.getElementById('bezTipVal');
      const tipPctEl = document.getElementById('bezTipPct');
      const kpiEl = document.getElementById('bezKpi');
      const deltaEl = document.getElementById('bezDelta');
      const dateEl = document.getElementById('bezDate');
      const stopTop = document.getElementById('bezStopTop');
      const stopBot = document.getElementById('bezStopBot');
      const xSpans = Array.from(document.querySelectorAll('#bezXaxis span'));

      const primaryPts = [26.2, 31.4, 29.8, 35.6, 34.4, 41.8, 45.9, 43.2, 48.6];
      const basePts = [24.0, 27.2, 26.8, 30.2, 31.5, 34.8, 36.2, 37.5, 39.8];
      const months = ['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];

      const probeSpring = new FORMA.Spring(0.22, { stiffness: 190, damping: 24 });
      const idle = FORMA.createIdleController(card, 2200);

      function updateProbe(e) {
        const r = plot.getBoundingClientRect();
        probeSpring.set(FORMA.clamp((e.clientX - r.left) / Math.max(1, r.width), 0.04, 0.96));
      }
      plot.addEventListener('pointerdown', (e) => { idle.markInput(); updateProbe(e); });
      plot.addEventListener('pointermove', (e) => {
        if (e.buttons > 0 || e.pointerType === 'mouse') {
          idle.markInput();
          updateProbe(e);
        }
      });

      function buildBezier(points, tension) {
        let d = 'M ' + points[0].x.toFixed(1) + ' ' + points[0].y.toFixed(1);
        for (let i = 0; i < points.length - 1; i++) {
          const p0 = points[Math.max(0, i - 1)];
          const p1 = points[i];
          const p2 = points[i + 1];
          const p3 = points[Math.min(points.length - 1, i + 2)];
          const cp1x = p1.x + (p2.x - p0.x) * tension * 0.5;
          const cp1y = p1.y + (p2.y - p0.y) * tension * 0.5;
          const cp2x = p2.x - (p3.x - p1.x) * tension * 0.5;
          const cp2y = p2.y - (p3.y - p1.y) * tension * 0.5;
          d += ' C ' + cp1x.toFixed(1) + ' ' + cp1y.toFixed(1) + ', ' + cp2x.toFixed(1) + ' ' + cp2y.toFixed(1) + ', ' + p2.x.toFixed(1) + ' ' + p2.y.toFixed(1);
        }
        return d;
      }

      function valToY(v) {
        return 160 - ((v - 10) / 42) * 148;
      }

      const W = 360, H = 176;
      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          probeSpring.set(0.5 + 0.36 * Math.sin(elapsed * 0.95 - 1.1));
        }
        const accent = String(FORMA.params.accent || '#2563eb');
        const tension = Number(FORMA.params.smoothness) || 0.35;
        const showArea = FORMA.params.showArea !== false;

        stopTop.setAttribute('stop-color', accent);
        stopBot.setAttribute('stop-color', accent);
        lineEl.setAttribute('stroke', accent);
        dotEl.setAttribute('stroke', accent);
        haloEl.setAttribute('fill', accent);
        footDotEl.setAttribute('fill', accent);
        areaEl.style.opacity = showArea ? '1' : '0';

        const pts = primaryPts.map((v, i) => ({
          x: (i / (primaryPts.length - 1)) * W,
          y: valToY(v + Math.sin(elapsed * 0.8 + i * 0.7) * 0.45),
          v: v + Math.sin(elapsed * 0.8 + i * 0.7) * 0.45
        }));
        const bPts = basePts.map((v, i) => ({
          x: (i / (basePts.length - 1)) * W,
          y: valToY(v)
        }));

        const d = buildBezier(pts, tension);
        baseLineEl.setAttribute('d', buildBezier(bPts, tension));
        lineEl.setAttribute('d', d);
        areaEl.setAttribute('d', d + ' L ' + W + ' 164 L 0 164 Z');

        const u = FORMA.clamp(probeSpring.step(dt), 0.03, 0.97);
        const fIdx = u * (pts.length - 1);
        const i0 = Math.floor(fIdx);
        const i1 = Math.min(pts.length - 1, i0 + 1);
        const frac = fIdx - i0;
        const sFrac = frac * frac * (3 - 2 * frac);
        const valK = FORMA.lerp(pts[i0].v, pts[i1].v, sFrac);
        const baseK = FORMA.lerp(basePts[i0], basePts[i1], sFrac);
        const pct = ((valK - baseK) / Math.max(1, baseK)) * 100;

        const px = u * W;
        const py = valToY(valK);

        ruleEl.setAttribute('x1', px.toFixed(1));
        ruleEl.setAttribute('x2', px.toFixed(1));
        ruleEl.setAttribute('y1', py.toFixed(1));
        footDotEl.setAttribute('cx', px.toFixed(1));
        dotEl.setAttribute('cx', px.toFixed(1));
        dotEl.setAttribute('cy', py.toFixed(1));
        haloEl.setAttribute('cx', px.toFixed(1));
        haloEl.setAttribute('cy', py.toFixed(1));

        const dollars = Math.round(valK * 1000);
        const formatted = '+$' + dollars.toLocaleString('en-US');
        const pctText = '+' + pct.toFixed(1) + '%';
        kpiEl.textContent = formatted;
        deltaEl.textContent = pctText;
        tipValEl.textContent = formatted;
        tipPctEl.textContent = pctText;

        const mFloat = u * 11.4;
        const mIdx = Math.min(11, Math.floor(mFloat));
        const day = Math.max(1, Math.min(28, Math.round((mFloat - mIdx) * 28) + 1));
        dateEl.textContent = '2026 · ' + months[mIdx] + ' ' + String(day).padStart(2, '0');

        const activeX = Math.round(u * 4);
        xSpans.forEach((s, idx) => s.classList.toggle('active', idx === activeX));

        const rect = plot.getBoundingClientRect();
        const tipW = tipEl.offsetWidth || 106;
        const domX = FORMA.clamp(u * rect.width - tipW / 2, 2, Math.max(2, rect.width - tipW - 2));
        const domY = FORMA.clamp((py / H) * 176 - 36, 2, 132);
        tipEl.style.transform = 'translate3d(' + domX.toFixed(1) + 'px, ' + domY.toFixed(1) + 'px, 0)';
      });
    `,
  },

  // 253. 6-Axis Radar Metrics
  {
    slug: 'motion-radar-metrics',
    section: 'motion',
    group: 'dataviz',
    titleZh: '雷达脉冲能力六边形图',
    titleEn: '6-Axis Radar Metrics',
    summaryZh: '深邃黑曜石六维雷达仪表，带顺时针蓝宝石扫描扇束、顶点点亮高光与弹簧预设形变。',
    summaryEn: 'Obsidian hexagonal capability radar with rotating sapphire sweep beam, vertex glints & spring morphing.',
    tags: ['暗黑质感', '弹簧动画', '光学材质'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '多边形主色', labelEn: 'Polygon Color', type: 'color', defaultValue: '#38bdf8' },
      { key: 'stiffness', labelZh: '形变刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 180, min: 100, max: 340, step: 10 },
      { key: 'pulse', labelZh: '雷达扫束', labelEn: 'Radar Sweep', type: 'toggle', defaultValue: true },
    ],
    html: `
      <div class="radar-panel" id="radarCard">
        <canvas id="radarCanvas"></canvas>
      </div>
    `,
    css: `
      .radar-panel {
        position: relative;
        width: min(446px, calc(100% - 24px));
        height: min(326px, calc(100% - 20px));
        border-radius: 24px;
        background: radial-gradient(ellipse at 50% 48%, #0d121d 0%, #070a11 72%, #05070c 100%);
        border: 1px solid rgba(148, 163, 184, 0.13);
        box-shadow: 0 26px 58px rgba(0, 0, 0, 0.56), inset 0 1px 0 rgba(255, 255, 255, 0.06);
        overflow: hidden;
        cursor: pointer;
        user-select: none;
      }
      [data-theme="light"] .radar-panel {
        background: radial-gradient(ellipse at 50% 48%, #ffffff 0%, #f1f5f9 100%);
        border-color: rgba(15, 23, 42, 0.09);
        box-shadow: 0 18px 40px rgba(15, 23, 42, 0.08);
      }
      #radarCanvas {
        width: 100%;
        height: 100%;
        display: block;
      }
    `,
    js: `
      const card = document.getElementById('radarCard');
      const canvas = document.getElementById('radarCanvas');
      const ctx = canvas.getContext('2d');

      const axes = ['OPTICS', 'MOTION', 'CRAFT', 'SPEED', 'GRID', 'SCALE'];
      const profiles = [
        [0.88, 0.85, 0.90, 0.84, 0.86, 0.82],
        [0.94, 0.78, 0.95, 0.88, 0.79, 0.91],
        [0.82, 0.93, 0.86, 0.92, 0.90, 0.85]
      ];
      let activeIdx = 0;
      let hoverAxis = -1;
      const springs = profiles[0].map((v) => new FORMA.Spring(v, { stiffness: Number(FORMA.params.stiffness) || 180, damping: 18 }));
      const idle = FORMA.createIdleController(card, 2400);
      let w = 0, h = 0, dpr = 1;

      function hexToRgb(hex) {
        const m = /^#?([a-f\\d]{2})([a-f\\d]{2})([a-f\\d]{2})$/i.exec(hex || '#38bdf8');
        return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [56, 189, 248];
      }

      function setProfile(idx) {
        activeIdx = idx;
        profiles[idx].forEach((v, i) => springs[i].set(v));
      }

      card.addEventListener('click', () => {
        idle.markInput();
        setProfile((activeIdx + 1) % profiles.length);
      });

      canvas.addEventListener('pointermove', (e) => {
        const r = canvas.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        let ang = Math.atan2(dy, dx) + Math.PI / 2;
        if (ang < 0) ang += Math.PI * 2;
        hoverAxis = Math.round((ang / (Math.PI * 2)) * 6) % 6;
        idle.markInput();
      });
      canvas.addEventListener('pointerleave', () => { hoverAxis = -1; });

      FORMA.onUpdate(({ params }) => {
        const k = Number(params.stiffness) || 180;
        springs.forEach((s) => { s.stiffness = k; });
      });

      function syncSize() {
        const r = canvas.getBoundingClientRect();
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        if (Math.round(r.width) !== w || Math.round(r.height) !== h) {
          w = Math.max(1, Math.round(r.width));
          h = Math.max(1, Math.round(r.height));
          canvas.width = Math.round(w * dpr);
          canvas.height = Math.round(h * dpr);
        }
      }

      FORMA.createLoop(({ dt, elapsed }) => {
        syncSize();
        const accent = String(FORMA.params.accent || '#38bdf8');
        const [ar, ag, ab] = hexToRgb(accent);
        const showSweep = FORMA.params.pulse !== false;
        const dark = FORMA.theme === 'dark';

        const vals = springs.map((s, i) => {
          const breathe = idle.idle ? Math.sin(elapsed * 1.35 + i * 1.15) * 0.075 : (hoverAxis === i ? 0.06 : 0);
          return FORMA.clamp(s.step(dt) + breathe, 0.25, 1.0);
        });

        ctx.save();
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, w, h);

        const cx = w * 0.5;
        const cy = h * 0.51;
        const maxR = Math.min(w * 0.315, h * 0.355);

        // Ambient central sapphire glow
        const amb = ctx.createRadialGradient(cx, cy, 4, cx, cy, maxR * 1.35);
        amb.addColorStop(0, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (dark ? 0.14 : 0.08) + ')');
        amb.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = amb;
        ctx.fillRect(0, 0, w, h);

        // 4 concentric hexagonal grid webs
        for (let ring = 1; ring <= 4; ring++) {
          const rr = (maxR * ring) / 4;
          ctx.beginPath();
          for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
            const x = cx + Math.cos(a) * rr;
            const y = cy + Math.sin(a) * rr;
            if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          ctx.closePath();
          ctx.strokeStyle = dark ? 'rgba(148,163,184,0.11)' : 'rgba(15,23,42,0.09)';
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        // Spokes
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(cx + Math.cos(a) * maxR, cy + Math.sin(a) * maxR);
          ctx.strokeStyle = dark ? 'rgba(148,163,184,0.09)' : 'rgba(15,23,42,0.08)';
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        // Morphed translucent sapphire polygon
        ctx.save();
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
          const rr = vals[i] * maxR;
          const x = cx + Math.cos(a) * rr;
          const y = cy + Math.sin(a) * rr;
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.closePath();
        const polyFill = ctx.createRadialGradient(cx, cy, 4, cx, cy, maxR);
        polyFill.addColorStop(0, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (dark ? 0.22 : 0.16) + ')');
        polyFill.addColorStop(1, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (dark ? 0.06 : 0.05) + ')');
        ctx.fillStyle = polyFill;
        ctx.fill();

        ctx.strokeStyle = 'rgb(' + ar + ',' + ag + ',' + ab + ')';
        ctx.lineWidth = 1.9;
        ctx.shadowColor = 'rgb(' + ar + ',' + ag + ',' + ab + ')';
        ctx.shadowBlur = dark ? 12 : 5;
        ctx.stroke();
        ctx.restore();

        // Clockwise rotating optical radar sweep sector
        const sweepAngle = -Math.PI / 2 + ((elapsed * 1.38) % (Math.PI * 2));
        const activeAxis = hoverAxis >= 0
          ? hoverAxis
          : (Math.round((((sweepAngle + Math.PI / 2) % (Math.PI * 2)) / (Math.PI * 2)) * 6) % 6);

        if (showSweep) {
          const wedgeSpan = 0.68;
          const segs = 18;
          for (let s = 0; s < segs; s++) {
            const u0 = s / segs;
            const u1 = (s + 1) / segs;
            const a0 = sweepAngle - (1 - u0) * wedgeSpan;
            const a1 = sweepAngle - (1 - u1) * wedgeSpan;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.arc(cx, cy, maxR * 0.92, a0, a1);
            ctx.closePath();
            ctx.fillStyle = 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (Math.pow(u1, 2.1) * (dark ? 0.24 : 0.16)).toFixed(3) + ')';
            ctx.fill();
          }
          // Crisp leading sweep ray
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(cx + Math.cos(sweepAngle) * (maxR * 0.92), cy + Math.sin(sweepAngle) * (maxR * 0.92));
          ctx.strokeStyle = dark ? 'rgba(224,244,255,0.62)' : 'rgba(' + ar + ',' + ag + ',' + ab + ',0.7)';
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }

        // Vertices & dual-line micro labels (AXIS + SCORE)
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
          const rr = vals[i] * maxR;
          const vx = cx + Math.cos(a) * rr;
          const vy = cy + Math.sin(a) * rr;
          const isHi = i === activeAxis;

          if (isHi) {
            const glint = ctx.createRadialGradient(vx, vy, 1, vx, vy, 14);
            glint.addColorStop(0, '#ffffff');
            glint.addColorStop(0.35, 'rgba(' + ar + ',' + ag + ',' + ab + ',0.85)');
            glint.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.fillStyle = glint;
            ctx.beginPath();
            ctx.arc(vx, vy, 14, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.beginPath();
          ctx.arc(vx, vy, isHi ? 3.5 : 2.3, 0, Math.PI * 2);
          ctx.fillStyle = isHi ? '#ffffff' : 'rgb(' + ar + ',' + ag + ',' + ab + ')';
          ctx.fill();

          const labelR = maxR + 24;
          const lx = cx + Math.cos(a) * (labelR + (Math.abs(Math.cos(a)) > 0.5 ? 10 : 0));
          const ly = cy + Math.sin(a) * (labelR - 2);
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.font = '700 8.5px -apple-system, BlinkMacSystemFont, sans-serif';
          ctx.fillStyle = isHi ? (dark ? '#ffffff' : '#0f172a') : (dark ? 'rgba(148,163,184,0.68)' : 'rgba(71,85,105,0.75)');
          ctx.fillText(axes[i], lx, ly - 5);

          ctx.font = '600 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
          ctx.fillStyle = isHi ? 'rgb(' + ar + ',' + ag + ',' + ab + ')' : (dark ? 'rgba(148,163,184,0.42)' : 'rgba(100,116,139,0.55)');
          ctx.fillText(String(Math.round(vals[i] * 100)), lx, ly + 6);
        }

        ctx.restore();
      });
    `,
  },

  // 254. Spring Comparison Bar Chart
  {
    slug: 'motion-spring-bars',
    section: 'motion',
    group: 'dataviz',
    titleZh: '弹簧阻尼对比柱状图',
    titleEn: 'Spring Comparison Bar Chart',
    summaryZh: '12 列柔和珠灰与高亮蓝宝石对比柱状图，带 7D/30D 弹簧切换与深色气泡数值浮标。',
    summaryEn: '12-bar comparison distribution card with 7D/30D spring transitions & gliding obsidian value pill.',
    tags: ['卡片', '弹簧动画', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '主柱色', labelEn: 'Bar Color', type: 'color', defaultValue: '#2563eb' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 230, min: 130, max: 360, step: 10 },
      { key: 'damping', labelZh: '弹簧阻尼', labelEn: 'Damping', type: 'range', defaultValue: 20, min: 11, max: 30, step: 1 },
    ],
    html: `
      <div class="sbar-card" id="sbarCard">
        <div class="sbar-head">
          <div>
            <div class="sbar-kicker">THROUGHPUT DISTRIBUTION</div>
            <div class="sbar-kpi-row">
              <span class="sbar-kpi tabular" id="sbarTotal">142.8K</span>
              <span class="sbar-delta tabular" id="sbarDelta">+14.2% vs prior</span>
            </div>
          </div>
          <div class="sbar-pills" id="sbarPills">
            <button type="button" class="sbar-pill" data-s="1">7D</button>
            <button type="button" class="sbar-pill active" data-s="0">30D</button>
          </div>
        </div>
        <div class="sbar-plot" id="sbarPlot">
          <div class="sbar-cols" id="sbarCols"></div>
          <div class="sbar-tip tabular" id="sbarTip">15.2K</div>
        </div>
      </div>
    `,
    css: `
      body { background: #f8f9fb; }
      [data-theme="dark"] body, body[data-theme="dark"] { background: #040406; }
      .sbar-card {
        width: min(474px, calc(100% - 26px));
        padding: 20px 22px 16px;
        border-radius: 21px;
        background: #ffffff;
        border: 1px solid rgba(15, 23, 42, 0.06);
        box-shadow: 0 20px 48px rgba(15, 23, 42, 0.075), 0 4px 12px rgba(15, 23, 42, 0.035);
        user-select: none;
      }
      [data-theme="dark"] .sbar-card {
        background: #12151e;
        border-color: rgba(255, 255, 255, 0.08);
        box-shadow: 0 22px 48px rgba(0, 0, 0, 0.46);
      }
      .sbar-head {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        margin-bottom: 16px;
      }
      .sbar-kicker {
        font-size: 8.5px;
        font-weight: 700;
        letter-spacing: 0.12em;
        color: #94a3b8;
      }
      .sbar-kpi-row {
        display: flex;
        align-items: baseline;
        gap: 8px;
        margin-top: 3px;
      }
      .sbar-kpi {
        font-size: 22px;
        font-weight: 700;
        letter-spacing: -0.03em;
        color: #0f172a;
      }
      [data-theme="dark"] .sbar-kpi { color: #f8fafc; }
      .sbar-delta {
        font-size: 10px;
        font-weight: 600;
        color: #2563eb;
      }
      [data-theme="dark"] .sbar-delta { color: #38bdf8; }
      .sbar-pills {
        display: inline-flex;
        padding: 3px;
        border-radius: 999px;
        background: #f1f5f9;
        border: 1px solid rgba(15, 23, 42, 0.05);
        gap: 2px;
      }
      [data-theme="dark"] .sbar-pills {
        background: rgba(255, 255, 255, 0.06);
        border-color: rgba(255, 255, 255, 0.08);
      }
      .sbar-pill {
        border: 0;
        background: transparent;
        color: #64748b;
        font-size: 10px;
        font-weight: 700;
        padding: 4px 10px;
        border-radius: 999px;
        cursor: pointer;
        transition: all 160ms ease;
      }
      .sbar-pill.active {
        background: #ffffff;
        color: #2563eb;
        box-shadow: 0 2px 6px rgba(15, 23, 42, 0.08);
      }
      [data-theme="dark"] .sbar-pill.active {
        background: #1f2535;
        color: #38bdf8;
      }
      .sbar-plot {
        position: relative;
        height: 202px;
        padding-top: 28px;
      }
      .sbar-cols {
        position: relative;
        height: 100%;
        display: grid;
        grid-template-columns: repeat(12, 1fr);
        gap: 9px;
        align-items: end;
      }
      .sbar-col {
        height: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: flex-end;
        cursor: pointer;
      }
      .sbar-track {
        width: 100%;
        max-width: 22px;
        height: 152px;
        display: flex;
        align-items: flex-end;
        border-radius: 7px;
        background: #f4f6fa;
        overflow: visible;
      }
      [data-theme="dark"] .sbar-track {
        background: rgba(255, 255, 255, 0.045);
      }
      .sbar-fill {
        width: 100%;
        height: 100%;
        border-radius: 6px;
        background: linear-gradient(180deg, #dce3ee 0%, #eaedf4 100%);
        transform-origin: center bottom;
        will-change: transform;
        transition: box-shadow 180ms ease;
      }
      [data-theme="dark"] .sbar-fill {
        background: linear-gradient(180deg, rgba(148, 163, 184, 0.28) 0%, rgba(148, 163, 184, 0.14) 100%);
      }
      .sbar-lbl {
        margin-top: 7px;
        font-size: 9px;
        font-weight: 600;
        color: #94a3b8;
        font-variant-numeric: tabular-nums;
      }
      .sbar-col.is-active .sbar-lbl {
        color: #2563eb;
        font-weight: 700;
      }
      [data-theme="dark"] .sbar-col.is-active .sbar-lbl { color: #38bdf8; }
      .sbar-tip {
        position: absolute;
        top: 0;
        left: 0;
        padding: 3px 8px;
        border-radius: 7px;
        background: #0f172a;
        color: #ffffff;
        font-size: 10px;
        font-weight: 700;
        pointer-events: none;
        white-space: nowrap;
        box-shadow: 0 6px 14px rgba(15, 23, 42, 0.22);
        will-change: transform;
      }
      .sbar-tip::after {
        content: '';
        position: absolute;
        left: 50%;
        bottom: -4px;
        transform: translateX(-50%);
        border-left: 4px solid transparent;
        border-right: 4px solid transparent;
        border-top: 4px solid #0f172a;
      }
      [data-theme="dark"] .sbar-tip {
        background: #f8fafc;
        color: #0f172a;
      }
      [data-theme="dark"] .sbar-tip::after {
        border-top-color: #f8fafc;
      }
    `,
    js: `
      const card = document.getElementById('sbarCard');
      const plot = document.getElementById('sbarPlot');
      const colsWrap = document.getElementById('sbarCols');
      const tip = document.getElementById('sbarTip');
      const totalEl = document.getElementById('sbarTotal');
      const deltaEl = document.getElementById('sbarDelta');
      const pills = Array.from(document.querySelectorAll('.sbar-pill'));

      const labels = ['01','02','03','04','05','06','07','08','09','10','11','12'];
      const sets = [
        { total: '142.8K', delta: '+14.2% vs prior', unit: 'K', vals: [7.4, 10.2, 8.8, 12.1, 10.6, 13.8, 15.2, 18.4, 14.5, 12.6, 10.4, 8.8], max: 20 },
        { total: '40.1K', delta: '+6.8% vs prior', unit: 'K', vals: [2.4, 3.1, 4.2, 5.8, 4.9, 3.6, 3.2, 3.9, 3.4, 2.6, 1.8, 1.2], max: 6.8 }
      ];
      let setIdx = 0;
      let activeCol = 6;
      let hoverCol = -1;
      let cycleTimer = 0;
      const idle = FORMA.createIdleController(card, 2300);

      function hexToRgb(hex) {
        const m = /^#?([a-f\\d]{2})([a-f\\d]{2})([a-f\\d]{2})$/i.exec(hex || '#2563eb');
        return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [37, 99, 235];
      }

      const cols = [];
      const fills = [];
      const springs = [];
      const delays = labels.map((_, i) => i * 0.025);
      let staggerClock = 1;

      labels.forEach((lbl, i) => {
        const col = document.createElement('div');
        col.className = 'sbar-col';
        col.innerHTML = '<div class="sbar-track"><div class="sbar-fill"></div></div><div class="sbar-lbl">' + lbl + '</div>';
        colsWrap.appendChild(col);
        cols.push(col);
        fills.push(col.querySelector('.sbar-fill'));
        springs.push(new FORMA.Spring(sets[0].vals[i] / sets[0].max, {
          stiffness: Number(FORMA.params.stiffness) || 230,
          damping: Number(FORMA.params.damping) || 20
        }));
        col.addEventListener('pointerenter', () => {
          hoverCol = i;
          activeCol = i;
          idle.markInput();
          springs[i].impulse(1.1);
        });
        col.addEventListener('click', () => {
          hoverCol = i;
          activeCol = i;
          idle.markInput();
          setDataset((setIdx + 1) % sets.length);
        });
      });

      plot.addEventListener('pointermove', (e) => {
        const r = colsWrap.getBoundingClientRect();
        const idx = FORMA.clamp(Math.floor(((e.clientX - r.left) / Math.max(1, r.width)) * labels.length), 0, labels.length - 1);
        if (idx !== hoverCol) {
          hoverCol = idx;
          activeCol = idx;
          springs[idx].impulse(0.95);
        }
        idle.markInput();
      });
      plot.addEventListener('pointerleave', () => { hoverCol = -1; });

      function setDataset(idx) {
        setIdx = idx;
        staggerClock = 0;
        pills.forEach((p) => p.classList.toggle('active', Number(p.dataset.s) === idx));
        totalEl.textContent = sets[idx].total;
        deltaEl.textContent = sets[idx].delta;
      }

      pills.forEach((p) => {
        p.addEventListener('click', () => {
          idle.markInput();
          setDataset(Number(p.dataset.s));
        });
      });

      FORMA.onUpdate(({ params }) => {
        const k = Number(params.stiffness) || 230;
        const d = Number(params.damping) || 20;
        springs.forEach((s) => { s.stiffness = k; s.damping = d; });
      });

      const tipXSpring = new FORMA.Spring(180, { stiffness: 260, damping: 24 });
      const tipYSpring = new FORMA.Spring(14, { stiffness: 260, damping: 24 });

      FORMA.createLoop(({ dt, elapsed }) => {
        staggerClock += dt;
        if (idle.idle) {
          cycleTimer += dt;
          if (cycleTimer > 2.55) {
            cycleTimer = 0;
            setDataset((setIdx + 1) % sets.length);
          }
          activeCol = setIdx === 0
            ? (6 + (Math.floor(elapsed * 1.15) % 4))
            : (2 + (Math.floor(elapsed * 1.15) % 5));
        } else {
          cycleTimer = 0;
        }

        const accent = String(FORMA.params.accent || '#2563eb');
        const [ar, ag, ab] = hexToRgb(accent);
        const topR = Math.min(255, Math.round(ar + (120 - ar) * 0.52));
        const topG = Math.min(255, Math.round(ag + (210 - ag) * 0.55));
        const topB = Math.min(255, Math.round(ab + (255 - ab) * 0.6));
        const activeGrad = 'linear-gradient(180deg, rgb(' + topR + ',' + topG + ',' + topB + ') 0%, rgb(' + ar + ',' + ag + ',' + ab + ') 62%, rgb(' + Math.round(ar * 0.72) + ',' + Math.round(ag * 0.78) + ',' + ab + ') 100%)';

        const cur = sets[setIdx];
        const hiIdx = hoverCol >= 0 ? hoverCol : activeCol;
        let hiValNorm = 0.5;

        for (let i = 0; i < labels.length; i++) {
          if (staggerClock >= delays[i]) {
            springs[i].set(cur.vals[i] / cur.max);
          }
          const v = FORMA.clamp(springs[i].step(dt), 0.1, 1.05);
          const isHi = i === hiIdx;
          if (isHi) hiValNorm = v;
          cols[i].classList.toggle('is-active', isHi);
          fills[i].style.background = isHi ? activeGrad : '';
          fills[i].style.boxShadow = isHi ? ('0 6px 16px rgba(' + ar + ',' + ag + ',' + ab + ',0.32)') : 'none';
          fills[i].style.transform = 'scaleY(' + v.toFixed(4) + ')';
        }

        const colRect = cols[hiIdx].getBoundingClientRect();
        const plotRect = plot.getBoundingClientRect();
        const tipW = tip.offsetWidth || 46;
        const targetX = FORMA.clamp(colRect.left - plotRect.left + colRect.width / 2 - tipW / 2, 0, Math.max(0, plotRect.width - tipW));
        const barTopY = 28 + (1 - Math.min(1, hiValNorm)) * 152;
        const targetY = FORMA.clamp(barTopY - 28, 0, 134);

        tipXSpring.set(targetX);
        tipYSpring.set(targetY);
        const tx = tipXSpring.step(dt);
        const ty = tipYSpring.step(dt);
        tip.textContent = cur.vals[hiIdx].toFixed(1) + cur.unit;
        tip.style.transform = 'translate3d(' + tx.toFixed(1) + 'px, ' + ty.toFixed(1) + 'px, 0)';
      });
    `,
  },

  // 255. Real-Time Multi-Trace Oscilloscope
  {
    slug: 'motion-oscilloscope',
    section: 'motion',
    group: 'dataviz',
    titleZh: '实时遥测频谱示波器',
    titleEn: 'Real-Time Multi-Trace Oscilloscope',
    summaryZh: '黑曜石玻璃屏幕上的双通道蓝宝石磷光波形示波器，内置精密网格与顶部微距读数。',
    summaryEn: 'Dual-channel sapphire phosphor waveform monitor on obsidian glass with precision graticule & micro-HUD.',
    tags: ['暗黑质感', '光学材质', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: 'CH1 通道色', labelEn: 'CH1 Color', type: 'color', defaultValue: '#38bdf8' },
      { key: 'timebase', labelZh: '时基倍率', labelEn: 'Timebase', type: 'range', defaultValue: 1.1, min: 0.5, max: 2.2, step: 0.1 },
      { key: 'dualTrace', labelZh: '双通道叠加', labelEn: 'Dual Trace', type: 'toggle', defaultValue: true },
    ],
    html: `
      <div class="osc-bezel" id="oscScreen">
        <div class="osc-hud mono">
          <div class="osc-left">
            <span class="osc-ch1">CH1: <b id="ch1Freq">60.0Hz</b></span>
            <span class="osc-ch2">CH2: <b id="ch2Freq">30.0Hz</b></span>
          </div>
          <div class="osc-right">
            <span id="oscDiv">5.0ms/DIV</span>
            <span id="ch2Vpp">Vpp: 3.30V</span>
          </div>
        </div>
        <canvas id="oscCanvas"></canvas>
      </div>
    `,
    css: `
      .osc-bezel {
        position: relative;
        width: min(464px, calc(100% - 26px));
        height: min(268px, calc(100% - 24px));
        border-radius: 21px;
        background: radial-gradient(ellipse at 50% 45%, #0c101b 0%, #070a11 76%, #05070c 100%);
        border: 1px solid rgba(148, 163, 184, 0.14);
        box-shadow: 0 26px 58px rgba(0, 0, 0, 0.58), inset 0 1px 0 rgba(255, 255, 255, 0.07);
        overflow: hidden;
        cursor: ew-resize;
        touch-action: none;
        user-select: none;
      }
      [data-theme="light"] .osc-bezel {
        background: radial-gradient(ellipse at 50% 45%, #161c2c 0%, #0c101b 100%);
        box-shadow: 0 20px 44px rgba(15, 23, 42, 0.22);
      }
      .osc-hud {
        position: absolute;
        top: 11px;
        left: 15px;
        right: 15px;
        z-index: 2;
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: 9.5px;
        letter-spacing: 0.04em;
        pointer-events: none;
      }
      .osc-left, .osc-right {
        display: flex;
        align-items: center;
        gap: 11px;
      }
      .osc-ch1 { color: #e0f2fe; }
      .osc-ch1 b { color: #ffffff; font-weight: 700; }
      .osc-ch2 { color: #60a5fa; }
      .osc-ch2 b { color: #93c5fd; font-weight: 600; }
      .osc-right { color: rgba(148, 163, 184, 0.65); }
      #oscCanvas {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        display: block;
      }
    `,
    js: `
      const screen = document.getElementById('oscScreen');
      const canvas = document.getElementById('oscCanvas');
      const ctx = canvas.getContext('2d');
      const ch1Freq = document.getElementById('ch1Freq');
      const ch2Freq = document.getElementById('ch2Freq');
      const ch2Vpp = document.getElementById('ch2Vpp');
      const divEl = document.getElementById('oscDiv');

      const idle = FORMA.createIdleController(screen, 2200);
      const freqSpring = new FORMA.Spring(1.0, { stiffness: 170, damping: 20 });
      const ampSpring = new FORMA.Spring(1.0, { stiffness: 170, damping: 20 });
      let paused = false;
      let simTime = 0;
      let w = 0, h = 0, dpr = 1;

      function hexToRgb(hex) {
        const m = /^#?([a-f\\d]{2})([a-f\\d]{2})([a-f\\d]{2})$/i.exec(hex || '#38bdf8');
        return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [56, 189, 248];
      }

      function syncSize() {
        const r = screen.getBoundingClientRect();
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        if (Math.round(r.width) !== w || Math.round(r.height) !== h) {
          w = Math.max(1, Math.round(r.width));
          h = Math.max(1, Math.round(r.height));
          canvas.width = Math.round(w * dpr);
          canvas.height = Math.round(h * dpr);
        }
      }

      function handlePointer(e) {
        const r = screen.getBoundingClientRect();
        const nx = FORMA.clamp((e.clientX - r.left) / Math.max(1, r.width), 0, 1);
        const ny = FORMA.clamp((e.clientY - r.top) / Math.max(1, r.height), 0, 1);
        freqSpring.set(0.65 + nx * 1.15);
        ampSpring.set(0.68 + (1 - ny) * 0.55);
      }

      screen.addEventListener('pointerdown', (e) => { idle.markInput(); handlePointer(e); });
      screen.addEventListener('pointermove', (e) => {
        if (e.buttons > 0 || e.pointerType === 'mouse') {
          idle.markInput();
          handlePointer(e);
        }
      });
      screen.addEventListener('click', () => {
        idle.markInput();
        paused = !paused;
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        syncSize();
        if (!paused) simTime += dt;
        if (idle.idle) {
          paused = false;
          freqSpring.set(1.0 + 0.14 * Math.sin(elapsed * 0.65));
          ampSpring.set(0.95 + 0.12 * Math.cos(elapsed * 0.95));
        }

        const freq = freqSpring.step(dt);
        const amp = ampSpring.step(dt);
        const tb = Number(FORMA.params.timebase) || 1.1;
        const dual = FORMA.params.dualTrace !== false;
        const accent = String(FORMA.params.accent || '#38bdf8');
        const [ar, ag, ab] = hexToRgb(accent);

        ch1Freq.textContent = (54.5 * freq * tb).toFixed(1) + 'Hz';
        ch2Freq.textContent = (27.3 * tb).toFixed(1) + 'Hz';
        ch2Vpp.textContent = 'Vpp: ' + (2.3 + amp * 1.0).toFixed(2) + 'V';
        divEl.textContent = (5.5 / tb).toFixed(1) + 'ms/DIV';

        ctx.save();
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, w, h);

        const topPad = 32;
        const botPad = 14;
        const sidePad = 14;
        const gw = w - sidePad * 2;
        const gh = h - topPad - botPad;
        const cy = topPad + gh * 0.5;
        const maxA = gh * 0.285;

        // Precision 10x6 graticule
        ctx.strokeStyle = 'rgba(148,163,184,0.065)';
        ctx.lineWidth = 1;
        for (let i = 0; i <= 10; i++) {
          const x = sidePad + (gw / 10) * i;
          ctx.beginPath(); ctx.moveTo(x, topPad); ctx.lineTo(x, topPad + gh); ctx.stroke();
        }
        for (let j = 0; j <= 6; j++) {
          const y = topPad + (gh / 6) * j;
          ctx.beginPath(); ctx.moveTo(sidePad, y); ctx.lineTo(sidePad + gw, y); ctx.stroke();
        }

        // Center axis dotted crosshairs
        ctx.strokeStyle = 'rgba(148,163,184,0.16)';
        ctx.setLineDash([2, 4]);
        ctx.beginPath();
        ctx.moveTo(sidePad, cy); ctx.lineTo(sidePad + gw, cy);
        ctx.moveTo(sidePad + gw * 0.5, topPad); ctx.lineTo(sidePad + gw * 0.5, topPad + gh);
        ctx.stroke();
        ctx.setLineDash([]);

        const pts = 200;

        // Secondary CH2 (Cool translucent sapphire)
        if (dual) {
          ctx.save();
          ctx.beginPath();
          for (let i = 0; i <= pts; i++) {
            const u = i / pts;
            const x = sidePad + u * gw;
            const y = cy + Math.sin(u * Math.PI * 3.8 * tb - simTime * 2.5 + 0.9) * maxA * 0.64 * amp;
            if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          ctx.strokeStyle = 'rgba(' + Math.round(ar * 0.55) + ',' + Math.round(ag * 0.72) + ',' + Math.min(255, Math.round(ab * 1.05)) + ',0.68)';
          ctx.lineWidth = 2.0;
          ctx.shadowColor = 'rgba(' + ar + ',' + ag + ',' + ab + ',0.45)';
          ctx.shadowBlur = 8;
          ctx.stroke();
          ctx.restore();
        }

        // Primary CH1 (Luminous cyan-white phosphor)
        const sampleY = (u) => {
          return cy + (
            Math.sin(u * Math.PI * 5.2 * freq * tb - simTime * 3.6) * 0.68 +
            Math.sin(u * Math.PI * 9.8 * tb + simTime * 1.9) * 0.28
          ) * maxA * amp;
        };

        ctx.save();
        ctx.beginPath();
        for (let i = 0; i <= pts; i++) {
          const u = i / pts;
          const x = sidePad + u * gw;
          const y = sampleY(u);
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = 'rgb(' + ar + ',' + ag + ',' + ab + ')';
        ctx.lineWidth = 2.6;
        ctx.shadowColor = 'rgb(' + ar + ',' + ag + ',' + ab + ')';
        ctx.shadowBlur = 14;
        ctx.stroke();

        // Incandescent white-cyan inner filament
        ctx.shadowBlur = 0;
        ctx.strokeStyle = 'rgba(235, 248, 255, 0.85)';
        ctx.lineWidth = 1.1;
        ctx.stroke();
        ctx.restore();

        // 2 subtle bright sample glints riding the waveform
        [0.28, 0.72].forEach((offset, k) => {
          const gu = (offset + simTime * (0.14 + k * 0.05)) % 0.92 + 0.04;
          const gx = sidePad + gu * gw;
          const gy = sampleY(gu);
          const g = ctx.createRadialGradient(gx, gy, 0.5, gx, gy, 9);
          g.addColorStop(0, '#ffffff');
          g.addColorStop(0.4, 'rgba(' + ar + ',' + ag + ',' + ab + ',0.7)');
          g.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(gx, gy, 9, 0, Math.PI * 2);
          ctx.fill();
        });

        ctx.restore();
      });
    `,
  },

  // 256. Refractive Glass Progress Donut
  {
    slug: 'motion-refractive-ring',
    section: 'motion',
    group: 'dataviz',
    titleZh: '折射玻璃环形进度仪',
    titleEn: 'Refractive Glass Progress Donut',
    summaryZh: '悬浮白瓷凹槽光学环形仪表，前缘配有折射玻璃水珠球沿蓝宝石能量弧顺滑巡航。',
    summaryEn: 'Floating porcelain recessed donut gauge with an orbiting 3D refractive glass bead & tabular readout.',
    tags: ['光学材质', '弹簧动画', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '折射光色', labelEn: 'Ring Color', type: 'color', defaultValue: '#2563eb' },
      { key: 'strokeWidth', labelZh: '环壁厚度', labelEn: 'Thickness', type: 'range', defaultValue: 16, min: 12, max: 22, step: 2, unit: 'px' },
      { key: 'glint', labelZh: '折射水珠', labelEn: 'Glass Bead', type: 'toggle', defaultValue: true },
    ],
    html: `
      <div class="ring-stage" id="ringCard">
        <div class="ring-wrap" id="ringWrap">
          <svg class="ring-svg" viewBox="0 0 240 240">
            <defs>
              <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" id="rg0" stop-color="#38bdf8"/>
                <stop offset="52%" id="rg1" stop-color="#0ea5e9"/>
                <stop offset="100%" id="rg2" stop-color="#2563eb"/>
              </linearGradient>
              <radialGradient id="beadGrad" cx="36%" cy="30%" r="68%">
                <stop offset="0%" stop-color="#ffffff"/>
                <stop offset="32%" stop-color="#e0f2fe"/>
                <stop offset="68%" id="bgMid" stop-color="#38bdf8"/>
                <stop offset="100%" id="bgEdge" stop-color="#1d4ed8"/>
              </radialGradient>
              <filter id="ringShadow" x="-25%" y="-25%" width="150%" height="150%">
                <feDropShadow dx="0" dy="10" stdDeviation="12" flood-color="#0f172a" flood-opacity="0.1"/>
              </filter>
              <filter id="arcGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="#0ea5e9" flood-opacity="0.35"/>
              </filter>
            </defs>
            <circle class="ring-housing" cx="120" cy="120" r="102" filter="url(#ringShadow)"/>
            <circle class="ring-groove" id="ringTrack" cx="120" cy="120" r="82" fill="none"/>
            <circle class="ring-dial" cx="120" cy="120" r="68"/>
            <g class="ring-ticks" id="ringTicks"></g>
            <circle id="ringProg" cx="120" cy="120" r="82" fill="none" stroke="url(#ringGrad)" stroke-linecap="round" transform="rotate(-90 120 120)" filter="url(#arcGlow)"/>
            <g id="ringBeadGroup">
              <circle id="ringBeadShadow" cx="120" cy="40" r="11" fill="rgba(2,132,199,0.28)" filter="url(#arcGlow)"/>
              <circle id="ringGlint" cx="120" cy="38" r="10.5" fill="url(#beadGrad)" stroke="rgba(255,255,255,0.92)" stroke-width="1.2"/>
              <ellipse id="ringSpec" cx="117" cy="34.5" rx="3.8" ry="2.1" fill="#ffffff" opacity="0.92"/>
            </g>
          </svg>
          <div class="ring-center">
            <div class="ring-pct-row tabular"><span id="ringPct">64</span><span class="ring-pct-sym">%</span></div>
            <div class="ring-kicker">COMPLETION</div>
            <div class="ring-sub mono" id="ringSub">3.46 GB</div>
          </div>
        </div>
      </div>
    `,
    css: `
      body { background: #f8f9fb; }
      [data-theme="dark"] body, body[data-theme="dark"] { background: #040406; }
      .ring-stage {
        position: relative;
        width: min(358px, calc(100% - 12px));
        height: min(358px, calc(100% - 12px));
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        touch-action: none;
        user-select: none;
      }
      .ring-wrap {
        position: relative;
        width: min(344px, 100%);
        height: min(344px, 100%);
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .ring-svg {
        width: 100%;
        height: 100%;
        overflow: visible;
      }
      .ring-housing {
        fill: #f8fafd;
        stroke: rgba(255, 255, 255, 0.96);
        stroke-width: 1.5;
      }
      [data-theme="dark"] .ring-housing {
        fill: #151923;
        stroke: rgba(255, 255, 255, 0.08);
      }
      .ring-groove {
        stroke: #e9eef5;
      }
      [data-theme="dark"] .ring-groove {
        stroke: rgba(255, 255, 255, 0.06);
      }
      .ring-dial {
        fill: #ffffff;
        stroke: rgba(15, 23, 42, 0.045);
        stroke-width: 1;
      }
      [data-theme="dark"] .ring-dial {
        fill: #10131c;
        stroke: rgba(255, 255, 255, 0.06);
      }
      .ring-ticks line {
        stroke: rgba(148, 163, 184, 0.42);
        stroke-width: 1.2;
        stroke-linecap: round;
      }
      .ring-center {
        position: absolute;
        text-align: center;
        pointer-events: none;
      }
      .ring-pct-row {
        display: inline-flex;
        align-items: flex-start;
        justify-content: center;
        color: #0f172a;
        line-height: 1;
      }
      [data-theme="dark"] .ring-pct-row { color: #f8fafc; }
      #ringPct {
        font-size: 42px;
        font-weight: 600;
        letter-spacing: -0.04em;
      }
      .ring-pct-sym {
        font-size: 15px;
        font-weight: 600;
        color: #64748b;
        margin-top: 5px;
        margin-left: 2px;
      }
      .ring-kicker {
        margin-top: 5px;
        font-size: 7.5px;
        font-weight: 700;
        letter-spacing: 0.15em;
        color: #94a3b8;
      }
      .ring-sub {
        margin-top: 2px;
        font-size: 9px;
        color: #94a3b8;
      }
    `,
    js: `
      const card = document.getElementById('ringCard');
      const wrap = document.getElementById('ringWrap');
      const track = document.getElementById('ringTrack');
      const prog = document.getElementById('ringProg');
      const beadGroup = document.getElementById('ringBeadGroup');
      const beadShadow = document.getElementById('ringBeadShadow');
      const glintEl = document.getElementById('ringGlint');
      const specEl = document.getElementById('ringSpec');
      const ticksG = document.getElementById('ringTicks');
      const pctEl = document.getElementById('ringPct');
      const subEl = document.getElementById('ringSub');
      const rg0 = document.getElementById('rg0');
      const rg1 = document.getElementById('rg1');
      const rg2 = document.getElementById('rg2');
      const bgMid = document.getElementById('bgMid');
      const bgEdge = document.getElementById('bgEdge');

      // Build 12 delicate inner dial ticks
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
        const r0 = 56;
        const r1 = i % 3 === 0 ? 62 : 60;
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('x1', (120 + Math.cos(a) * r0).toFixed(1));
        line.setAttribute('y1', (120 + Math.sin(a) * r0).toFixed(1));
        line.setAttribute('x2', (120 + Math.cos(a) * r1).toFixed(1));
        line.setAttribute('y2', (120 + Math.sin(a) * r1).toFixed(1));
        ticksG.appendChild(line);
      }

      function hexToRgb(hex) {
        const m = /^#?([a-f\\d]{2})([a-f\\d]{2})([a-f\\d]{2})$/i.exec(hex || '#2563eb');
        return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [37, 99, 235];
      }

      const R = 82;
      const C = 2 * Math.PI * R;
      prog.setAttribute('stroke-dasharray', C.toFixed(2));

      const idle = FORMA.createIdleController(card, 2200);
      const spring = new FORMA.Spring(0.32, { stiffness: 145, damping: 19 });
      const stops = [0.33, 0.64, 0.89, 0.53];
      let stopIdx = 0;
      let dragging = false;

      function setFromAngle(e) {
        const r = wrap.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        let a = Math.atan2(dy, dx) + Math.PI / 2;
        if (a < 0) a += Math.PI * 2;
        spring.set(FORMA.clamp(a / (Math.PI * 2), 0.06, 0.98));
      }

      card.addEventListener('pointerdown', (e) => { dragging = true; idle.markInput(); setFromAngle(e); });
      window.addEventListener('pointermove', (e) => {
        if (dragging || e.pointerType === 'mouse') { idle.markInput(); setFromAngle(e); }
      });
      window.addEventListener('pointerup', () => { dragging = false; });
      card.addEventListener('click', () => {
        idle.markInput();
        stopIdx = (stopIdx + 1) % stops.length;
        spring.set(stops[stopIdx]);
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          const target = 0.56 + 0.36 * Math.sin(elapsed * 1.28 - 0.9);
          spring.set(FORMA.clamp(target, 0.14, 0.94));
        }

        const v = FORMA.clamp(spring.step(dt), 0.04, 0.99);
        const sw = Number(FORMA.params.strokeWidth) || 18;
        const accent = String(FORMA.params.accent || '#2563eb');
        const [ar, ag, ab] = hexToRgb(accent);
        const iceHex = 'rgb(' + Math.min(255, Math.round(ar + (186 - ar) * 0.78)) + ',' + Math.min(255, Math.round(ag + (234 - ag) * 0.78)) + ',' + Math.min(255, Math.round(ab + (255 - ab) * 0.85)) + ')';
        const cyanHex = 'rgb(' + Math.min(255, Math.round(ar + (56 - ar) * 0.65)) + ',' + Math.min(255, Math.round(ag + (189 - ag) * 0.72)) + ',' + Math.min(255, Math.round(ab + (248 - ab) * 0.75)) + ')';
        const showGlint = FORMA.params.glint !== false;

        track.setAttribute('stroke-width', String(sw + 4));
        prog.setAttribute('stroke-width', String(sw));
        rg0.setAttribute('stop-color', iceHex);
        rg1.setAttribute('stop-color', cyanHex);
        rg2.setAttribute('stop-color', accent);
        bgMid.setAttribute('stop-color', iceHex);
        bgEdge.setAttribute('stop-color', cyanHex);

        const offset = C * (1 - v);
        prog.setAttribute('stroke-dashoffset', offset.toFixed(2));

        // 3D refractive glass bead orbiting at the leading arc tip
        const headA = -Math.PI / 2 + v * Math.PI * 2;
        const gx = 120 + Math.cos(headA) * R;
        const gy = 120 + Math.sin(headA) * R;
        const br = Math.max(10, sw * 0.8);
        beadGroup.setAttribute('opacity', showGlint ? '1' : '0');
        beadShadow.setAttribute('cx', gx.toFixed(1));
        beadShadow.setAttribute('cy', (gy + 2.5).toFixed(1));
        beadShadow.setAttribute('r', (br * 1.15).toFixed(1));
        glintEl.setAttribute('cx', gx.toFixed(1));
        glintEl.setAttribute('cy', gy.toFixed(1));
        glintEl.setAttribute('r', br.toFixed(1));
        specEl.setAttribute('cx', (gx - br * 0.28).toFixed(1));
        specEl.setAttribute('cy', (gy - br * 0.34).toFixed(1));
        specEl.setAttribute('rx', (br * 0.42).toFixed(1));
        specEl.setAttribute('ry', (br * 0.22).toFixed(1));

        const pct = Math.round(v * 100);
        pctEl.textContent = String(pct);
        subEl.textContent = (v * 5.4).toFixed(2) + ' GB';
      });
    `,
  },

  // 257. Dot Matrix Activity Heatmap
  {
    slug: 'motion-dot-heatmap',
    section: 'motion',
    group: 'dataviz',
    titleZh: '点阵矩阵热力活跃图',
    titleEn: 'Dot Matrix Activity Heatmap',
    summaryZh: '20×6 深黑蓝宝石年度活跃度热力矩阵，冰蓝光波斜向呼吸扫过并实时更新悬浮读数。',
    summaryEn: '20×6 dark sapphire annual activity matrix swept by an incandescent diagonal wave with live event badge.',
    tags: ['暗黑质感', '微交互', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '热力主色', labelEn: 'Heat Color', type: 'color', defaultValue: '#38bdf8' },
      { key: 'ripple', labelZh: '斜向光波', labelEn: 'Diagonal Wave', type: 'toggle', defaultValue: true },
      { key: 'contrast', labelZh: '热力对比度', labelEn: 'Contrast', type: 'range', defaultValue: 1.0, min: 0.7, max: 1.5, step: 0.1 },
    ],
    html: `
      <div class="dhm-card" id="dhmCard">
        <div class="dhm-head mono">
          <div class="dhm-title-row">
            <span class="dhm-kicker">ANNUAL ACTIVITY</span>
            <strong class="dhm-total" id="dhmTotal">1,842 COMMITS</strong>
          </div>
          <div class="dhm-badge" id="dhmBadge">W06 · TUE · 12 EVT</div>
        </div>
        <div class="dhm-months mono">
          <span>JAN</span><span>MAR</span><span>MAY</span><span>JUL</span><span>SEP</span><span>NOV</span>
        </div>
        <div class="dhm-body">
          <div class="dhm-days mono">
            <span>MON</span><span>WED</span><span>FRI</span>
          </div>
          <div class="dhm-grid" id="dhmGrid"></div>
        </div>
        <div class="dhm-foot mono">
          <span class="dhm-meta">DAYS ACTIVE <b>312</b> · PEAK <b>28/DAY</b> · STREAK <b>18D</b></span>
          <div class="dhm-scale"><span>LESS</span><i id="sc0"></i><i id="sc1"></i><i id="sc2"></i><i id="sc3"></i><i id="sc4"></i><span>MORE</span></div>
        </div>
      </div>
    `,
    css: `
      .dhm-card {
        width: min(504px, calc(100% - 24px));
        padding: 18px 20px 16px;
        border-radius: 22px;
        background: radial-gradient(ellipse at 50% 42%, #0c1220 0%, #070b14 75%, #05080f 100%);
        border: 1px solid rgba(148, 163, 184, 0.14);
        box-shadow: 0 28px 60px rgba(0, 0, 0, 0.62), inset 0 1px 0 rgba(255, 255, 255, 0.07);
        user-select: none;
      }
      [data-theme="light"] .dhm-card {
        background: radial-gradient(ellipse at 50% 40%, #182032 0%, #0d121e 100%);
        box-shadow: 0 18px 40px rgba(15, 23, 42, 0.22);
      }
      .dhm-head {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 10px;
        gap: 8px;
      }
      .dhm-title-row {
        display: flex;
        align-items: baseline;
        gap: 8px;
      }
      .dhm-kicker {
        font-size: 8.5px;
        font-weight: 600;
        letter-spacing: 0.11em;
        color: rgba(148, 163, 184, 0.65);
      }
      .dhm-total {
        font-size: 10px;
        font-weight: 700;
        letter-spacing: 0.04em;
        color: #f1f5f9;
      }
      .dhm-badge {
        font-size: 8.5px;
        font-weight: 650;
        letter-spacing: 0.06em;
        padding: 3px 8px;
        border-radius: 999px;
        background: rgba(15, 23, 42, 0.78);
        border: 1px solid rgba(56, 189, 248, 0.22);
        color: #bae6fd;
        white-space: nowrap;
      }
      .dhm-months {
        display: flex;
        justify-content: space-between;
        padding: 0 4px 5px 30px;
        font-size: 7.5px;
        letter-spacing: 0.08em;
        color: rgba(148, 163, 184, 0.45);
      }
      .dhm-body {
        display: grid;
        grid-template-columns: 24px 1fr;
        gap: 6px;
        align-items: center;
      }
      .dhm-days {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        height: 82%;
        font-size: 7.5px;
        letter-spacing: 0.05em;
        color: rgba(148, 163, 184, 0.48);
      }
      .dhm-grid {
        display: grid;
        grid-template-columns: repeat(20, 1fr);
        gap: 4.5px;
        cursor: crosshair;
      }
      .dhm-dot {
        aspect-ratio: 1;
        border-radius: 4.5px;
        will-change: transform, background-color, box-shadow;
      }
      .dhm-foot {
        margin-top: 11px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: 7.5px;
        letter-spacing: 0.06em;
        color: rgba(148, 163, 184, 0.5);
        gap: 8px;
      }
      .dhm-meta b {
        color: rgba(226, 232, 240, 0.78);
        font-weight: 600;
      }
      .dhm-scale {
        display: flex;
        align-items: center;
        gap: 4px;
      }
      .dhm-scale i {
        width: 7px;
        height: 7px;
        border-radius: 2px;
        display: inline-block;
      }
    `,
    js: `
      const card = document.getElementById('dhmCard');
      const grid = document.getElementById('dhmGrid');
      const badge = document.getElementById('dhmBadge');
      const scDots = [0, 1, 2, 3, 4].map((n) => document.getElementById('sc' + n));

      const COLS = 20, ROWS = 7;
      const dayNames = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
      const baseData = [];
      const dots = [];

      function hexToRgb(hex) {
        const m = /^#?([a-f\\d]{2})([a-f\\d]{2})([a-f\\d]{2})$/i.exec(hex || '#38bdf8');
        return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [56, 189, 248];
      }

      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          const cluster =
            0.34 +
            0.28 * Math.sin(c * 0.42 + r * 0.75) +
            0.22 * Math.cos(r * 0.85 - c * 0.31) +
            0.22 * (((r * 11 + c * 7 + r * c * 3) % 13) / 12);
          baseData.push(FORMA.clamp(cluster, 0.08, 0.96));
          const dot = document.createElement('div');
          dot.className = 'dhm-dot';
          grid.appendChild(dot);
          dots.push(dot);
        }
      }

      const idle = FORMA.createIdleController(card, 2000);
      let hoverIdx = -1;

      grid.addEventListener('pointermove', (e) => {
        const r = grid.getBoundingClientRect();
        const col = FORMA.clamp(Math.floor(((e.clientX - r.left) / Math.max(1, r.width)) * COLS), 0, COLS - 1);
        const row = FORMA.clamp(Math.floor(((e.clientY - r.top) / Math.max(1, r.height)) * ROWS), 0, ROWS - 1);
        hoverIdx = row * COLS + col;
        idle.markInput();
      });
      grid.addEventListener('pointerleave', () => { hoverIdx = -1; });
      grid.addEventListener('click', () => {
        idle.markInput();
        for (let i = 0; i < baseData.length; i++) {
          baseData[i] = baseData[(i + 7) % baseData.length];
        }
      });

      function tierColor(val, ar, ag, ab) {
        const deepR = Math.round(ar * 0.34);
        const deepG = Math.round(ag * 0.42);
        const deepB = Math.min(255, Math.round(ab * 0.82));
        if (val < 0.2) return 'rgba(22, 34, 58, 0.56)';
        if (val < 0.38) return 'rgba(' + deepR + ',' + deepG + ',' + deepB + ',0.84)';
        if (val < 0.6) return 'rgba(' + Math.round(ar * 0.74) + ',' + Math.round(ag * 0.84) + ',' + ab + ',0.95)';
        if (val < 0.8) return 'rgb(' + Math.min(255, Math.round(ar + (210 - ar) * 0.54)) + ',' + Math.min(255, Math.round(ag + (242 - ag) * 0.54)) + ',' + Math.min(255, Math.round(ab + (255 - ab) * 0.58)) + ')';
        return '#f4fbff';
      }

      FORMA.createLoop(({ elapsed }) => {
        const accent = String(FORMA.params.accent || '#38bdf8');
        const [ar, ag, ab] = hexToRgb(accent);
        const doRipple = FORMA.params.ripple !== false;
        const contrast = Number(FORMA.params.contrast) || 1.0;

        const legVals = [0.1, 0.3, 0.5, 0.72, 0.94];
        scDots.forEach((d, i) => {
          d.style.background = tierColor(legVals[i], ar, ag, ab);
        });

        // Dramatic sweeping diagonal sapphire spotlight ribbon
        const waveFront = ((elapsed * 7.8) % (COLS + 12)) - 4;
        const autoCol = FORMA.clamp(Math.floor(((elapsed * 4.5) % COLS)), 0, COLS - 1);
        const autoRow = Math.floor(elapsed * 1.8) % ROWS;
        const activeIdx = hoverIdx >= 0 ? hoverIdx : (autoRow * COLS + autoCol);
        const aRow = Math.floor(activeIdx / COLS);
        const aCol = activeIdx % COLS;

        for (let r = 0; r < ROWS; r++) {
          for (let c = 0; c < COLS; c++) {
            const idx = r * COLS + c;
            const diagPos = c + r * 0.7;
            const dist = Math.abs(diagPos - waveFront);
            const waveBoost = doRipple ? Math.exp(-dist * dist * 0.1) * 0.72 : 0;
            const hoverDist = hoverIdx >= 0 ? Math.hypot(c - aCol, r - aRow) : 99;
            const hoverBoost = hoverIdx >= 0 ? Math.exp(-hoverDist * hoverDist * 0.16) * 0.68 : 0;
            const boost = Math.max(waveBoost, hoverBoost);
            const inten = FORMA.clamp((baseData[idx] * 0.56 + boost) * contrast, 0.05, 1);
            const isFocus = idx === activeIdx && hoverIdx >= 0;

            const dot = dots[idx];
            dot.style.background = tierColor(isFocus ? 0.98 : inten, ar, ag, ab);
            dot.style.transform = isFocus
              ? 'scale(1.22)'
              : (boost > 0.2 ? 'scale(' + (1 + boost * 0.16).toFixed(3) + ')' : 'scale(1)');
            dot.style.boxShadow = (inten > 0.68 || isFocus)
              ? ('0 0 ' + (isFocus ? 16 : Math.round(8 + inten * 8)) + 'px rgba(' + ar + ',' + ag + ',' + ab + ',' + (isFocus ? 0.92 : (inten * 0.78).toFixed(2)) + ')')
              : 'none';
          }
        }

        const events = Math.max(2, Math.round(baseData[activeIdx] * 28));
        badge.textContent = 'W' + String(aCol + 1).padStart(2, '0') + ' · ' + dayNames[aRow] + ' · ' + events + ' EVT';
      });
    `,
  },

  // 258. Dual Benchmark Comparison Bars
  {
    slug: 'motion-comparison-bars',
    section: 'motion',
    group: 'dataviz',
    titleZh: '双方案基准对比柱卡',
    titleEn: 'Dual Benchmark Comparison Bars',
    summaryZh: '三组纵向成对基准性能柱图（FPS / Load / Size），v1 珠灰与 v2 蓝宝石渐变柱体弹簧对比并浮现倍率胶囊。',
    summaryEn: '3 vertical paired benchmark bar groups (FPS / Load / Size) comparing v1 vs v2 with spring multiplier pills.',
    tags: ['卡片', '弹簧动画', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: 'v2 柱色', labelEn: 'v2 Color', type: 'color', defaultValue: '#2563eb' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 185, min: 110, max: 320, step: 10 },
      { key: 'showDelta', labelZh: '倍率胶囊', labelEn: 'Multiplier Pill', type: 'toggle', defaultValue: true },
    ],
    html: `
      <div class="cmp-card" id="cmpCard">
        <div class="cmp-head">
          <span class="cmp-title">FPS / Load / Size</span>
          <div class="cmp-legend">
            <span class="cmp-leg"><i class="dot-v1"></i>v1</span>
            <span class="cmp-leg"><i class="dot-v2" id="cmpLegDot"></i>v2</span>
          </div>
        </div>
        <div class="cmp-plot" id="cmpPlot">
          <div class="cmp-group" data-g="0">
            <div class="cmp-bars-wrap">
              <div class="cmp-pill tabular" id="cmpPill0">2.4x</div>
              <div class="cmp-pair">
                <div class="cmp-bar v1" id="cmpA0"></div>
                <div class="cmp-bar v2" id="cmpB0"></div>
              </div>
            </div>
            <div class="cmp-lbl">FPS</div>
          </div>
          <div class="cmp-group" data-g="1">
            <div class="cmp-bars-wrap">
              <div class="cmp-pill tabular" id="cmpPill1">2.5x</div>
              <div class="cmp-pair">
                <div class="cmp-bar v1" id="cmpA1"></div>
                <div class="cmp-bar v2" id="cmpB1"></div>
              </div>
            </div>
            <div class="cmp-lbl">Load</div>
          </div>
          <div class="cmp-group" data-g="2">
            <div class="cmp-bars-wrap">
              <div class="cmp-pill tabular" id="cmpPill2">1.7x</div>
              <div class="cmp-pair">
                <div class="cmp-bar v1" id="cmpA2"></div>
                <div class="cmp-bar v2" id="cmpB2"></div>
              </div>
            </div>
            <div class="cmp-lbl">Size</div>
          </div>
        </div>
      </div>
    `,
    css: `
      body { background: #f8f9fb; }
      [data-theme="dark"] body, body[data-theme="dark"] { background: #040406; }
      .cmp-card {
        width: min(418px, calc(100% - 26px));
        padding: 18px 22px 16px;
        border-radius: 20px;
        background: #ffffff;
        border: 1px solid rgba(15, 23, 42, 0.06);
        box-shadow: 0 20px 48px rgba(15, 23, 42, 0.075), 0 4px 12px rgba(15, 23, 42, 0.035);
        cursor: pointer;
        user-select: none;
      }
      [data-theme="dark"] .cmp-card {
        background: #12151e;
        border-color: rgba(255, 255, 255, 0.08);
        box-shadow: 0 22px 48px rgba(0, 0, 0, 0.46);
      }
      .cmp-head {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 18px;
      }
      .cmp-title {
        font-size: 13px;
        font-weight: 700;
        letter-spacing: -0.01em;
        color: #0f172a;
      }
      [data-theme="dark"] .cmp-title { color: #f8fafc; }
      .cmp-legend {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        padding: 4px 10px;
        border-radius: 999px;
        background: #f8fafc;
        border: 1px solid rgba(15, 23, 42, 0.06);
        font-size: 10px;
        font-weight: 600;
        color: #64748b;
      }
      [data-theme="dark"] .cmp-legend {
        background: rgba(255, 255, 255, 0.05);
        border-color: rgba(255, 255, 255, 0.08);
        color: #94a3b8;
      }
      .cmp-leg {
        display: inline-flex;
        align-items: center;
        gap: 4px;
      }
      .cmp-leg i {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        display: inline-block;
      }
      .dot-v1 { background: #cbd5e1; }
      .dot-v2 { background: #2563eb; }
      .cmp-plot {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 18px;
        align-items: end;
      }
      .cmp-group {
        display: flex;
        flex-direction: column;
        align-items: center;
      }
      .cmp-bars-wrap {
        position: relative;
        width: 100%;
        height: 132px;
        display: flex;
        align-items: flex-end;
        justify-content: center;
      }
      .cmp-pair {
        display: flex;
        align-items: flex-end;
        gap: 6.5px;
        height: 102px;
      }
      .cmp-bar {
        width: 26px;
        height: 102px;
        border-radius: 7.5px 7.5px 4px 4px;
        transform-origin: center bottom;
        will-change: transform;
      }
      .cmp-bar.v1 {
        background: linear-gradient(180deg, #cfd7e3 0%, #e4e9f1 100%);
      }
      [data-theme="dark"] .cmp-bar.v1 {
        background: linear-gradient(180deg, rgba(148, 163, 184, 0.34) 0%, rgba(148, 163, 184, 0.16) 100%);
      }
      .cmp-bar.v2 {
        background: linear-gradient(180deg, #38bdf8 0%, #2563eb 65%, #1d4ed8 100%);
      }
      .cmp-pill {
        position: absolute;
        left: 50%;
        bottom: 0;
        padding: 2.5px 8px;
        border-radius: 999px;
        background: #eff6ff;
        border: 1px solid rgba(37, 99, 235, 0.14);
        color: #2563eb;
        font-size: 10px;
        font-weight: 700;
        white-space: nowrap;
        pointer-events: none;
        will-change: transform, opacity;
      }
      [data-theme="dark"] .cmp-pill {
        background: rgba(56, 189, 248, 0.16);
        border-color: rgba(56, 189, 248, 0.28);
        color: #38bdf8;
      }
      .cmp-lbl {
        margin-top: 9px;
        font-size: 10.5px;
        font-weight: 600;
        color: #64748b;
      }
      [data-theme="dark"] .cmp-lbl { color: #94a3b8; }
    `,
    js: `
      const card = document.getElementById('cmpCard');
      const legDot = document.getElementById('cmpLegDot');
      const barA = [0, 1, 2].map((i) => document.getElementById('cmpA' + i));
      const barB = [0, 1, 2].map((i) => document.getElementById('cmpB' + i));
      const pills = [0, 1, 2].map((i) => document.getElementById('cmpPill' + i));

      function hexToRgb(hex) {
        const m = /^#?([a-f\\d]{2})([a-f\\d]{2})([a-f\\d]{2})$/i.exec(hex || '#2563eb');
        return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [37, 99, 235];
      }

      const stages = [
        { v1: [0.46, 0.44, 0.56], v2: [0.70, 0.58, 0.68], mult: [1.5, 1.3, 1.2] },
        { v1: [0.38, 0.34, 0.46], v2: [0.92, 0.85, 0.78], mult: [2.4, 2.5, 1.7] },
        { v1: [0.35, 0.34, 0.44], v2: [0.91, 0.88, 0.76], mult: [2.6, 2.6, 1.7] }
      ];
      let idx = 0;
      let timer = 0;
      const idle = FORMA.createIdleController(card, 2300);

      const sprA = stages[0].v1.map((v) => new FORMA.Spring(v, { stiffness: Number(FORMA.params.stiffness) || 185, damping: 18 }));
      const sprB = stages[0].v2.map((v) => new FORMA.Spring(v, { stiffness: Number(FORMA.params.stiffness) || 185, damping: 18 }));
      const sprM = stages[0].mult.map((v) => new FORMA.Spring(v, { stiffness: 160, damping: 20 }));

      const groups = Array.from(card.querySelectorAll('.cmp-group'));
      let hoverGroup = -1;

      function applyStage(i) {
        idx = i;
        const st = stages[i];
        for (let k = 0; k < 3; k++) {
          sprA[k].set(st.v1[k]);
          sprB[k].set(st.v2[k]);
          sprM[k].set(st.mult[k]);
        }
      }

      groups.forEach((g, k) => {
        g.addEventListener('pointerenter', () => {
          hoverGroup = k;
          idle.markInput();
          applyStage((k + 1) % stages.length);
          sprB[k].impulse(1.6);
        });
      });
      card.addEventListener('pointerleave', () => { hoverGroup = -1; });
      card.addEventListener('click', () => {
        idle.markInput();
        applyStage((idx + 1) % stages.length);
      });

      FORMA.onUpdate(({ params }) => {
        const s = Number(params.stiffness) || 185;
        for (let k = 0; k < 3; k++) {
          sprA[k].stiffness = s;
          sprB[k].stiffness = s;
        }
      });

      FORMA.createLoop(({ dt }) => {
        if (idle.idle) {
          timer += dt;
          if (timer > 1.05) {
            timer = 0;
            applyStage((idx + 1) % stages.length);
          }
        } else {
          timer = 0;
        }

        const accent = String(FORMA.params.accent || '#2563eb');
        const [ar, ag, ab] = hexToRgb(accent);
        const topR = Math.min(255, Math.round(ar + (120 - ar) * 0.56));
        const topG = Math.min(255, Math.round(ag + (215 - ag) * 0.58));
        const topB = Math.min(255, Math.round(ab + (255 - ab) * 0.62));
        const grad = 'linear-gradient(180deg, rgb(' + topR + ',' + topG + ',' + topB + ') 0%, rgb(' + ar + ',' + ag + ',' + ab + ') 64%, rgb(' + Math.round(ar * 0.72) + ',' + Math.round(ag * 0.78) + ',' + ab + ') 100%)';
        legDot.style.background = accent;

        const showDelta = FORMA.params.showDelta !== false;
        for (let k = 0; k < 3; k++) {
          const isFocus = hoverGroup === k;
          const dim = hoverGroup >= 0 && !isFocus;
          const a = FORMA.clamp(sprA[k].step(dt), 0.14, 1.04);
          const b = FORMA.clamp(sprB[k].step(dt) + (isFocus ? 0.05 : 0), 0.18, 1.06);
          const m = Math.max(1.0, sprM[k].step(dt));
          groups[k].style.opacity = dim ? '0.52' : '1';
          barA[k].style.transform = 'scaleY(' + a.toFixed(4) + ')';
          barB[k].style.background = grad;
          barB[k].style.boxShadow = isFocus
            ? ('0 10px 22px rgba(' + ar + ',' + ag + ',' + ab + ',0.38)')
            : ('0 6px 14px rgba(' + ar + ',' + ag + ',' + ab + ',0.24)');
          barB[k].style.transform = 'scaleY(' + b.toFixed(4) + ')';

          const topH = Math.max(a, b) * 102;
          pills[k].textContent = m.toFixed(1) + 'x';
          pills[k].style.color = accent;
          pills[k].style.opacity = showDelta ? '1' : '0';
          pills[k].style.transform = 'translate3d(-50%, ' + (-(topH + 10)).toFixed(1) + 'px, 0) scale(' + (isFocus ? 1.08 : 1) + ')';
        }
      });
    `,
  },

  // 259. Live Online Counter Pill
  {
    slug: 'motion-live-counter-badge',
    section: 'motion',
    group: 'dataviz',
    titleZh: '在线人数呼吸计数胶囊',
    titleEn: 'Live Online Counter Pill',
    summaryZh: '深邃黑曜石玻璃胶囊内嵌蓝宝石声呐脉冲光点与丝滑翻滚等宽在线计数。',
    summaryEn: 'Dark obsidian glass pill pairing a glowing sapphire sonar beacon with a rolling tabular online odometer.',
    tags: ['暗黑质感', '微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '呼吸信号色', labelEn: 'Signal Color', type: 'color', defaultValue: '#38bdf8' },
      { key: 'rate', labelZh: '更新频率', labelEn: 'Tick Rate', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1 },
      { key: 'showRegion', labelZh: '显示节点标签', labelEn: 'Region Tag', type: 'toggle', defaultValue: false },
    ],
    html: `
      <div class="live-stage">
        <div class="live-pill" id="livePill">
          <div class="live-halo" id="liveHalo"></div>
          <span class="live-beacon">
            <span class="live-ring" id="liveRing"></span>
            <span class="live-dot" id="liveDot"></span>
          </span>
          <div class="live-digits tabular" id="liveDigits"></div>
          <span class="live-lbl">online</span>
          <span class="live-region mono" id="liveRegion">GLOBAL</span>
        </div>
      </div>
    `,
    css: `
      .live-stage {
        display: flex;
        align-items: center;
        justify-content: center;
        user-select: none;
      }
      .live-pill {
        position: relative;
        display: inline-flex;
        align-items: center;
        gap: 15px;
        padding: 16px 32px 16px 24px;
        border-radius: 999px;
        background: linear-gradient(180deg, #161b27 0%, #0b0e16 100%);
        border: 1px solid rgba(255, 255, 255, 0.12);
        box-shadow:
          0 22px 50px rgba(0, 0, 0, 0.68),
          -8px 0 36px rgba(56, 189, 248, 0.18),
          inset 0 1px 0 rgba(255, 255, 255, 0.14);
        cursor: pointer;
        will-change: transform;
      }
      [data-theme="light"] .live-pill {
        background: linear-gradient(180deg, #ffffff 0%, #f4f7fb 100%);
        border-color: rgba(15, 23, 42, 0.09);
        box-shadow: 0 16px 36px rgba(15, 23, 42, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.96);
      }
      .live-halo {
        position: absolute;
        left: -8px;
        top: 50%;
        width: 90px;
        height: 90px;
        margin-top: -45px;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(56, 189, 248, 0.58) 0%, rgba(14, 165, 233, 0.2) 42%, rgba(14, 165, 233, 0) 74%);
        filter: blur(13px);
        pointer-events: none;
      }
      .live-beacon {
        position: relative;
        width: 20px;
        height: 20px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }
      .live-ring {
        position: absolute;
        inset: 0;
        border-radius: 50%;
        border: 1.6px solid #38bdf8;
        will-change: transform, opacity;
      }
      .live-dot {
        position: relative;
        width: 8.5px;
        height: 8.5px;
        border-radius: 50%;
        background: #ffffff;
        box-shadow: 0 0 10px #38bdf8, 0 0 18px #0ea5e9;
      }
      .live-digits {
        display: inline-flex;
        align-items: center;
        font-size: 28px;
        font-weight: 700;
        letter-spacing: -0.02em;
        color: #f8fafc;
        height: 34px;
        line-height: 34px;
        overflow: hidden;
      }
      [data-theme="light"] .live-digits { color: #0f172a; }
      .live-slot {
        position: relative;
        width: 0.62em;
        height: 34px;
        overflow: hidden;
      }
      .live-slot.is-comma {
        width: 0.3em;
        text-align: center;
      }
      .live-strip {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        will-change: transform;
      }
      .live-strip span {
        height: 34px;
        line-height: 34px;
      }
      .live-lbl {
        font-size: 15px;
        font-weight: 500;
        color: #64748b;
        margin-left: -3px;
      }
      .live-region {
        font-size: 9px;
        font-weight: 700;
        letter-spacing: 0.08em;
        padding: 3px 8px;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.07);
        border: 1px solid rgba(255, 255, 255, 0.1);
        color: #94a3b8;
      }
    `,
    js: `
      const pill = document.getElementById('livePill');
      const digitsWrap = document.getElementById('liveDigits');
      const ring = document.getElementById('liveRing');
      const dot = document.getElementById('liveDot');
      const halo = document.getElementById('liveHalo');
      const regionEl = document.getElementById('liveRegion');

      function hexToRgb(hex) {
        const m = /^#?([a-f\\d]{2})([a-f\\d]{2})([a-f\\d]{2})$/i.exec(hex || '#38bdf8');
        return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [56, 189, 248];
      }

      const idle = FORMA.createIdleController(pill, 1800);
      let count = 1284;
      let tickAccum = 0;
      const steps = [1284, 1286, 1291, 1285, 1289, 1294];
      let stepIdx = 0;
      let hovered = false;

      const digitSprings = [
        new FORMA.Spring(1, { stiffness: 260, damping: 26 }),
        new FORMA.Spring(2, { stiffness: 260, damping: 26 }),
        new FORMA.Spring(8, { stiffness: 260, damping: 26 }),
        new FORMA.Spring(4, { stiffness: 260, damping: 26 })
      ];
      const strips = [];

      for (let pos = 0; pos < 5; pos++) {
        const slot = document.createElement('div');
        if (pos === 1) {
          slot.className = 'live-slot is-comma';
          slot.textContent = ',';
        } else {
          slot.className = 'live-slot';
          const strip = document.createElement('div');
          strip.className = 'live-strip';
          for (let n = 0; n < 10; n++) {
            const s = document.createElement('span');
            s.textContent = String(n);
            strip.appendChild(s);
          }
          slot.appendChild(strip);
          strips.push(strip);
        }
        digitsWrap.appendChild(slot);
      }

      const scaleSpring = new FORMA.Spring(1, { stiffness: 360, damping: 20 });

      function setCount(val) {
        count = FORMA.clamp(Math.round(val), 1000, 9999);
        const str = String(count).padStart(4, '0');
        for (let i = 0; i < 4; i++) {
          digitSprings[i].set(Number(str[i]));
        }
      }

      pill.addEventListener('pointerenter', () => {
        hovered = true;
        idle.markInput();
        scaleSpring.set(1.018);
        setCount(count + 2);
      });
      pill.addEventListener('pointerleave', () => {
        hovered = false;
        scaleSpring.set(1);
      });
      pill.addEventListener('pointerdown', () => { idle.markInput(); scaleSpring.set(0.96); });
      window.addEventListener('pointerup', () => { scaleSpring.set(hovered ? 1.018 : 1); });
      pill.addEventListener('click', () => {
        idle.markInput();
        scaleSpring.impulse(1.1);
        setCount(count + 7);
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const rate = Number(FORMA.params.rate) || 1.0;
        tickAccum += dt * rate;
        if (tickAccum > 0.85) {
          tickAccum = 0;
          stepIdx = (stepIdx + 1) % steps.length;
          setCount(steps[stepIdx]);
        }

        const accent = String(FORMA.params.accent || '#38bdf8');
        const [ar, ag, ab] = hexToRgb(accent);
        ring.style.borderColor = accent;
        dot.style.boxShadow = '0 0 10px ' + accent + ', 0 0 22px rgba(' + ar + ',' + ag + ',' + ab + ',' + (hovered ? '0.95' : '0.78') + ')';
        halo.style.background = 'radial-gradient(circle, rgba(' + ar + ',' + ag + ',' + ab + ',' + (hovered ? '0.82' : '0.56') + ') 0%, rgba(' + ar + ',' + ag + ',' + ab + ',0) 72%)';
        regionEl.style.display = Boolean(FORMA.params.showRegion) ? 'inline-block' : 'none';

        // Sonar pulse ring
        const p = (Math.max(0, elapsed) * 0.92) % 1;
        ring.style.transform = 'scale(' + (0.85 + p * (hovered ? 1.85 : 1.5)).toFixed(3) + ')';
        ring.style.opacity = ((1 - p) * (hovered ? 0.9 : 0.75)).toFixed(3);

        for (let i = 0; i < 4; i++) {
          const d = FORMA.clamp(digitSprings[i].step(dt), 0, 9);
          strips[i].style.transform = 'translate3d(0, ' + (-d * 34).toFixed(2) + 'px, 0)';
        }

        const sc = scaleSpring.step(dt);
        pill.style.transform = 'scale(' + sc.toFixed(4) + ')';
      });
    `,
  },

  // 260. Weekly Contribution Heatmap
  {
    slug: 'motion-heatmap-week-grid',
    section: 'motion',
    group: 'dataviz',
    titleZh: '贡献度微网格热力卡',
    titleEn: 'Weekly Contribution Heatmap',
    summaryZh: '极简白瓷 12×4 蓝宝石贡献度微网格卡片，配弹簧巡游焦点光框与实时提交数胶囊。',
    summaryEn: 'Crisp porcelain 12×4 sapphire contribution grid with a spring-gliding focus ring & live commit pill.',
    tags: ['卡片', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '热力主色', labelEn: 'Heat Color', type: 'color', defaultValue: '#2563eb' },
      { key: 'radius', labelZh: '格角圆度', labelEn: 'Cell Radius', type: 'range', defaultValue: 5, min: 2, max: 8, step: 1, unit: 'px' },
      { key: 'animateWave', labelZh: '自动巡游焦点', labelEn: 'Idle Focus', type: 'toggle', defaultValue: true },
    ],
    html: `
      <div class="hwg-card" id="hwgCard">
        <div class="hwg-head">
          <span class="hwg-title">Contributions</span>
          <span class="hwg-pill tabular" id="hwgDetail"><i id="hwgDot"></i><span id="hwgText">14 commits</span></span>
        </div>
        <div class="hwg-grid-wrap" id="hwgWrap">
          <div class="hwg-grid" id="hwgGrid"></div>
          <div class="hwg-ring" id="hwgRing"></div>
        </div>
      </div>
    `,
    css: `
      .hwg-card {
        width: min(408px, calc(100% - 26px));
        padding: 18px 20px 18px;
        border-radius: 20px;
        background: #ffffff;
        border: 1px solid rgba(15, 23, 42, 0.06);
        box-shadow: 0 18px 42px rgba(15, 23, 42, 0.075), 0 3px 10px rgba(15, 23, 42, 0.03);
        user-select: none;
      }
      [data-theme="dark"] .hwg-card {
        background: #12151e;
        border-color: rgba(255, 255, 255, 0.08);
        box-shadow: 0 22px 48px rgba(0, 0, 0, 0.46);
      }
      .hwg-head {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 14px;
      }
      .hwg-title {
        font-size: 13px;
        font-weight: 700;
        color: #0f172a;
      }
      [data-theme="dark"] .hwg-title { color: #f8fafc; }
      .hwg-pill {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        font-size: 10.5px;
        font-weight: 650;
        padding: 3.5px 10px;
        border-radius: 999px;
        background: #eff6ff;
        border: 1px solid rgba(37, 99, 235, 0.14);
        color: #2563eb;
      }
      [data-theme="dark"] .hwg-pill {
        background: rgba(56, 189, 248, 0.15);
        border-color: rgba(56, 189, 248, 0.25);
        color: #38bdf8;
      }
      .hwg-pill i {
        width: 5px;
        height: 5px;
        border-radius: 50%;
        background: #2563eb;
        display: inline-block;
      }
      .hwg-grid-wrap {
        position: relative;
      }
      .hwg-grid {
        display: grid;
        grid-template-columns: repeat(12, 1fr);
        gap: 6px;
      }
      .hwg-cell {
        aspect-ratio: 1;
        border-radius: 5px;
        cursor: pointer;
        will-change: transform;
        transition: transform 160ms cubic-bezier(0.22, 1, 0.36, 1);
      }
      .hwg-ring {
        position: absolute;
        top: 0;
        left: 0;
        border-radius: 7px;
        border: 2px solid #2563eb;
        box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.9), 0 4px 12px rgba(37, 99, 235, 0.28);
        pointer-events: none;
        will-change: transform, width, height;
      }
      [data-theme="dark"] .hwg-ring {
        box-shadow: 0 0 0 2px rgba(18, 21, 30, 0.9), 0 4px 14px rgba(56, 189, 248, 0.36);
      }
    `,
    js: `
      const card = document.getElementById('hwgCard');
      const wrap = document.getElementById('hwgWrap');
      const grid = document.getElementById('hwgGrid');
      const ringEl = document.getElementById('hwgRing');
      const textEl = document.getElementById('hwgText');
      const dotEl = document.getElementById('hwgDot');
      const detailEl = document.getElementById('hwgDetail');

      const COLS = 12, ROWS = 5;
      const levels = [
        1, 2, 5, 11, 14, 4, 13, 2, 1, 12, 6, 2,
        4, 6, 15, 2, 5, 11, 14, 8, 13, 2, 15, 7,
        2, 12, 7, 1, 10, 6, 14, 16, 8, 18, 12, 4,
        1, 4, 9, 11, 2, 8, 12, 5, 14, 7, 10, 2,
        3, 8, 2, 13, 7, 1, 10, 15, 4, 9, 6, 11
      ];
      const cells = [];

      function hexToRgb(hex) {
        const m = /^#?([a-f\\d]{2})([a-f\\d]{2})([a-f\\d]{2})$/i.exec(hex || '#2563eb');
        return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [37, 99, 235];
      }

      for (let i = 0; i < COLS * ROWS; i++) {
        const el = document.createElement('div');
        el.className = 'hwg-cell';
        grid.appendChild(el);
        cells.push(el);
      }

      const idle = FORMA.createIdleController(card, 2000);
      const tour = [18, 33, 45, 20, 38, 14, 53];
      let hoverIdx = -1;
      const rxSpring = new FORMA.Spring(0, { stiffness: 240, damping: 24 });
      const rySpring = new FORMA.Spring(0, { stiffness: 240, damping: 24 });
      let inited = false;

      cells.forEach((el, idx) => {
        el.addEventListener('pointerenter', () => {
          hoverIdx = idx;
          idle.markInput();
        });
        el.addEventListener('click', () => {
          idle.markInput();
          levels[idx] = ((levels[idx] + 5) % 19) + 1;
        });
      });
      grid.addEventListener('pointerleave', () => { hoverIdx = -1; });

      FORMA.createLoop(({ dt, elapsed }) => {
        const accent = String(FORMA.params.accent || '#2563eb');
        const [ar, ag, ab] = hexToRgb(accent);
        const radius = Number(FORMA.params.radius) || 5;
        const scan = FORMA.params.animateWave !== false;
        const dark = FORMA.theme === 'dark';

        dotEl.style.background = accent;
        detailEl.style.color = accent;
        ringEl.style.borderColor = accent;
        ringEl.style.borderRadius = (radius + 2) + 'px';

        const activeIdx = hoverIdx >= 0
          ? hoverIdx
          : (scan ? tour[Math.floor(elapsed * 1.15) % tour.length] : 18);

        for (let i = 0; i < cells.length; i++) {
          const cnt = levels[i];
          const el = cells[i];
          el.style.borderRadius = radius + 'px';
          if (cnt <= 2) {
            el.style.background = dark ? 'rgba(255,255,255,0.06)' : '#eef2f7';
          } else if (cnt <= 5) {
            el.style.background = 'rgba(' + ar + ',' + ag + ',' + ab + ',0.2)';
          } else if (cnt <= 9) {
            el.style.background = 'rgba(' + Math.min(255, Math.round(ar + (56 - ar) * 0.5)) + ',' + Math.min(255, Math.round(ag + (189 - ag) * 0.5)) + ',' + Math.min(255, Math.round(ab + (248 - ab) * 0.5)) + ',0.58)';
          } else if (cnt <= 13) {
            el.style.background = 'rgba(' + Math.min(255, Math.round(ar + (56 - ar) * 0.35)) + ',' + Math.min(255, Math.round(ag + (189 - ag) * 0.35)) + ',' + ab + ',0.85)';
          } else {
            el.style.background = 'rgb(' + ar + ',' + ag + ',' + ab + ')';
          }
          el.style.transform = i === activeIdx ? 'scale(1.06)' : 'scale(1)';
        }

        const targetEl = cells[activeIdx];
        const wRect = wrap.getBoundingClientRect();
        const cRect = targetEl.getBoundingClientRect();
        const tx = cRect.left - wRect.left - 3;
        const ty = cRect.top - wRect.top - 3;
        if (!inited && cRect.width > 0) {
          rxSpring.value = tx; rxSpring.target = tx;
          rySpring.value = ty; rySpring.target = ty;
          inited = true;
        }
        rxSpring.set(tx);
        rySpring.set(ty);
        const rx = rxSpring.step(dt);
        const ry = rySpring.step(dt);

        ringEl.style.width = (cRect.width + 6).toFixed(1) + 'px';
        ringEl.style.height = (cRect.height + 6).toFixed(1) + 'px';
        ringEl.style.transform = 'translate3d(' + rx.toFixed(1) + 'px, ' + ry.toFixed(1) + 'px, 0)';

        textEl.textContent = levels[activeIdx] + ' commits';
      });
    `,
  },

  // 261. Precision Score Semi-Gauge
  {
    slug: 'motion-gauge-semi-meter',
    section: 'motion',
    group: 'dataviz',
    titleZh: '半圆弧精密评分仪表',
    titleEn: 'Precision Score Semi-Gauge',
    summaryZh: '悬浮深黑舞台的 29 格放射状蓝宝石光栅半圆评分仪，带高亮前沿白炽光条与动态状态胶囊。',
    summaryEn: 'Frameless dark semi-circular LED tick gauge with an incandescent sweeping beacon & status badge.',
    tags: ['暗黑质感', '弹簧动画', '光学材质'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '刻度主色', labelEn: 'Tick Color', type: 'color', defaultValue: '#38bdf8' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 185, min: 100, max: 320, step: 10 },
      { key: 'showTicks', labelZh: '光晕辉光', labelEn: 'Bloom Glow', type: 'toggle', defaultValue: true },
    ],
    html: `
      <div class="sg-stage" id="sgCard">
        <canvas id="sgCanvas"></canvas>
        <div class="sg-center">
          <div class="sg-score tabular" id="sgScore">54</div>
          <div class="sg-pill" id="sgGrade"><i id="sgDot"></i><span id="sgStatus">Balanced</span></div>
        </div>
      </div>
    `,
    css: `
      .sg-stage {
        position: relative;
        width: min(378px, calc(100% - 24px));
        height: min(274px, calc(100% - 20px));
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: ew-resize;
        touch-action: none;
        user-select: none;
      }
      #sgCanvas {
        width: 100%;
        height: 100%;
        display: block;
      }
      .sg-center {
        position: absolute;
        left: 0;
        right: 0;
        top: 50%;
        transform: translateY(-18%);
        display: flex;
        flex-direction: column;
        align-items: center;
        pointer-events: none;
      }
      .sg-score {
        font-size: 50px;
        font-weight: 700;
        letter-spacing: -0.04em;
        line-height: 1;
        color: #ffffff;
      }
      [data-theme="light"] .sg-score { color: #0f172a; }
      .sg-pill {
        margin-top: 10px;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 3.5px 11px;
        border-radius: 999px;
        background: rgba(15, 23, 42, 0.78);
        border: 1px solid rgba(56, 189, 248, 0.22);
        font-size: 10.5px;
        font-weight: 600;
        color: #cbd5e1;
      }
      [data-theme="light"] .sg-pill {
        background: rgba(241, 245, 249, 0.92);
        border-color: rgba(14, 165, 233, 0.28);
        color: #334155;
      }
      .sg-pill i {
        width: 5px;
        height: 5px;
        border-radius: 50%;
        background: #38bdf8;
        box-shadow: 0 0 8px #38bdf8;
        display: inline-block;
      }
    `,
    js: `
      const card = document.getElementById('sgCard');
      const canvas = document.getElementById('sgCanvas');
      const ctx = canvas.getContext('2d');
      const scoreEl = document.getElementById('sgScore');
      const statusEl = document.getElementById('sgStatus');
      const dotEl = document.getElementById('sgDot');

      function hexToRgb(hex) {
        const m = /^#?([a-f\\d]{2})([a-f\\d]{2})([a-f\\d]{2})$/i.exec(hex || '#38bdf8');
        return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [56, 189, 248];
      }

      const idle = FORMA.createIdleController(card, 2200);
      const spring = new FORMA.Spring(54, { stiffness: Number(FORMA.params.stiffness) || 185, damping: 20 });
      let w = 0, h = 0, dpr = 1;

      function syncSize() {
        const r = card.getBoundingClientRect();
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        if (Math.round(r.width) !== w || Math.round(r.height) !== h) {
          w = Math.max(1, Math.round(r.width));
          h = Math.max(1, Math.round(r.height));
          canvas.width = Math.round(w * dpr);
          canvas.height = Math.round(h * dpr);
        }
      }

      function scrub(e) {
        const r = card.getBoundingClientRect();
        const t = FORMA.clamp((e.clientX - r.left - r.width * 0.16) / Math.max(1, r.width * 0.68), 0.06, 0.99);
        spring.set(Math.round(t * 100));
      }
      card.addEventListener('pointerdown', (e) => { idle.markInput(); scrub(e); });
      card.addEventListener('pointermove', (e) => {
        if (e.buttons > 0 || e.pointerType === 'mouse') { idle.markInput(); scrub(e); }
      });
      card.addEventListener('click', () => {
        idle.markInput();
        const next = spring.target > 80 ? 34 : (spring.target < 50 ? 68 : 92);
        spring.set(next);
      });

      FORMA.onUpdate(({ params }) => {
        spring.stiffness = Number(params.stiffness) || 185;
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        syncSize();
        if (idle.idle) {
          const wave = 58 + 36 * Math.sin(elapsed * 1.48 - 0.55);
          spring.set(FORMA.clamp(wave, 20, 96));
        }

        const val = FORMA.clamp(spring.step(dt), 4, 100);
        const ratio = val / 100;
        const accent = String(FORMA.params.accent || '#38bdf8');
        const [ar, ag, ab] = hexToRgb(accent);
        const bloomOn = FORMA.params.showTicks !== false;
        const dark = FORMA.theme === 'dark';

        const s = Math.round(val);
        scoreEl.textContent = String(s);
        statusEl.textContent = s >= 84 ? 'Optimal' : s >= 45 ? 'Balanced' : 'Nominal';
        dotEl.style.background = accent;
        dotEl.style.boxShadow = '0 0 8px ' + accent;

        ctx.save();
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, w, h);

        const cx = w * 0.5;
        const cy = h * 0.62;
        const radius = Math.min(w * 0.34, h * 0.49);
        const startA = Math.PI * 0.96;
        const endA = Math.PI * 2.04;
        const span = endA - startA;

        // Ambient sapphire core glow
        if (bloomOn) {
          const amb = ctx.createRadialGradient(cx, cy - radius * 0.15, 8, cx, cy, radius * 1.25);
          amb.addColorStop(0, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (dark ? 0.18 : 0.08) + ')');
          amb.addColorStop(0.65, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (dark ? 0.04 : 0.02) + ')');
          amb.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = amb;
          ctx.fillRect(0, 0, w, h);
        }

        const TICKS = 28;
        const activeTick = Math.round(ratio * TICKS);

        for (let i = 0; i <= TICKS; i++) {
          const t = i / TICKS;
          const a = startA + span * t;
          const isLead = i === activeTick;
          const isLit = i <= activeTick;
          const rIn = radius - (isLead ? 16 : 12);
          const rOut = radius + (isLead ? 14 : 9);

          const x1 = cx + Math.cos(a) * rIn;
          const y1 = cy + Math.sin(a) * rIn;
          const x2 = cx + Math.cos(a) * rOut;
          const y2 = cy + Math.sin(a) * rOut;

          if (isLead && bloomOn) {
            const mx = (x1 + x2) * 0.5;
            const my = (y1 + y2) * 0.5;
            const flare = ctx.createRadialGradient(mx, my, 1, mx, my, 28);
            flare.addColorStop(0, 'rgba(255,255,255,0.95)');
            flare.addColorStop(0.32, 'rgba(' + ar + ',' + ag + ',' + ab + ',0.78)');
            flare.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.fillStyle = flare;
            ctx.beginPath();
            ctx.arc(mx, my, 28, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.lineCap = 'round';
          ctx.lineWidth = isLead ? 4.8 : 3.6;

          if (isLead) {
            ctx.strokeStyle = dark ? '#ffffff' : 'rgb(' + ar + ',' + ag + ',' + ab + ')';
          } else if (isLit) {
            const prog = activeTick > 0 ? i / activeTick : 1;
            const cr = Math.round(ar * (0.55 + prog * 0.45) + (255 - ar) * Math.pow(prog, 2.4) * 0.5);
            const cg = Math.round(ag * (0.65 + prog * 0.35) + (255 - ag) * Math.pow(prog, 2.4) * 0.5);
            const cb = Math.min(255, Math.round(ab + (255 - ab) * Math.pow(prog, 2.4) * 0.35));
            ctx.strokeStyle = 'rgb(' + cr + ',' + cg + ',' + cb + ')';
          } else {
            ctx.strokeStyle = dark ? 'rgba(148,163,184,0.16)' : 'rgba(148,163,184,0.34)';
          }
          ctx.stroke();
        }

        ctx.restore();
      });
    `,
  },

  // 262. KPI Rolling Delta Card
  {
    slug: 'motion-kpi-delta-card',
    section: 'motion',
    group: 'dataviz',
    titleZh: '同比增速翻滚指标卡',
    titleEn: 'KPI Rolling Delta Card',
    summaryZh: '极简白瓷核心指标卡，配备垂直翻滚里程表金额读数、7D/30D 切换胶囊与对比进度条。',
    summaryEn: 'Editorial porcelain KPI card with vertical rolling odometer digits, 7D/30D pill toggle & comparison bar.',
    tags: ['卡片', '弹簧动画', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '趋势主色', labelEn: 'Accent', type: 'color', defaultValue: '#2563eb' },
      {
        key: 'currency',
        labelZh: '币种符号',
        labelEn: 'Currency',
        type: 'select',
        defaultValue: '$',
        options: [
          { value: '$', labelZh: '美元 ($)', labelEn: 'USD ($)' },
          { value: '¥', labelZh: '人民币 (¥)', labelEn: 'CNY (¥)' },
          { value: '€', labelZh: '欧元 (€)', labelEn: 'EUR (€)' },
        ],
      },
      { key: 'autoCycle', labelZh: '自动轮换周期', labelEn: 'Auto Cycle', type: 'toggle', defaultValue: true },
    ],
    html: `
      <div class="kpi-card" id="kpiCard">
        <div class="kpi-top">
          <span class="kpi-cat">Net Volume</span>
          <div class="kpi-seg" id="kpiSeg">
            <button type="button" class="kpi-btn active" data-k="0">7D</button>
            <button type="button" class="kpi-btn" data-k="1">30D</button>
          </div>
        </div>
        <div class="kpi-mid">
          <div class="kpi-num-row">
            <span class="kpi-cur" id="kpiCur">$</span>
            <div class="kpi-odo tabular" id="kpiOdo"></div>
          </div>
          <span class="kpi-badge" id="kpiBadge">
            <svg width="10" height="10" viewBox="0 0 12 12"><path d="M2.5 8.5L9 2M9 2H4.2M9 2V6.8" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>
            <span class="tabular" id="kpiPct">+8.4%</span>
          </span>
        </div>
        <div class="kpi-foot">
          <div class="kpi-foot-meta">
            <span>vs. prior period</span>
            <span class="tabular" id="kpiPrior">Prior $45.1k</span>
          </div>
          <div class="kpi-bar-track">
            <div class="kpi-bar-fill" id="kpiBarFill"></div>
          </div>
        </div>
      </div>
    `,
    css: `
      .kpi-card {
        width: min(386px, calc(100% - 26px));
        padding: 20px 22px 20px;
        border-radius: 20px;
        background: #ffffff;
        border: 1px solid rgba(15, 23, 42, 0.06);
        box-shadow: 0 18px 42px rgba(15, 23, 42, 0.075), 0 3px 10px rgba(15, 23, 42, 0.03);
        cursor: pointer;
        user-select: none;
      }
      [data-theme="dark"] .kpi-card {
        background: #12151e;
        border-color: rgba(255, 255, 255, 0.08);
        box-shadow: 0 22px 48px rgba(0, 0, 0, 0.46);
      }
      .kpi-top {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 18px;
      }
      .kpi-cat {
        font-size: 11.5px;
        font-weight: 600;
        color: #64748b;
      }
      [data-theme="dark"] .kpi-cat { color: #94a3b8; }
      .kpi-seg {
        display: inline-flex;
        padding: 2.5px;
        border-radius: 999px;
        background: #f1f5f9;
        border: 1px solid rgba(15, 23, 42, 0.05);
        gap: 2px;
      }
      [data-theme="dark"] .kpi-seg {
        background: rgba(255, 255, 255, 0.06);
        border-color: rgba(255, 255, 255, 0.08);
      }
      .kpi-btn {
        border: 0;
        background: transparent;
        color: #64748b;
        font-size: 9.5px;
        font-weight: 700;
        padding: 3.5px 9px;
        border-radius: 999px;
        cursor: pointer;
        transition: all 160ms ease;
      }
      .kpi-btn.active {
        background: #ffffff;
        color: #2563eb;
        box-shadow: 0 2px 5px rgba(15, 23, 42, 0.08);
      }
      [data-theme="dark"] .kpi-btn.active {
        background: #1f2535;
        color: #38bdf8;
      }
      .kpi-mid {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 10px;
        margin-bottom: 20px;
      }
      .kpi-num-row {
        display: inline-flex;
        align-items: center;
        gap: 2px;
        color: #0f172a;
      }
      [data-theme="dark"] .kpi-num-row { color: #f8fafc; }
      .kpi-cur {
        font-size: 22px;
        font-weight: 600;
        color: #94a3b8;
      }
      .kpi-odo {
        display: inline-flex;
        align-items: center;
        font-size: 30px;
        font-weight: 700;
        letter-spacing: -0.025em;
        height: 36px;
        line-height: 36px;
        overflow: hidden;
      }
      .kpi-slot {
        position: relative;
        width: 0.61em;
        height: 36px;
        overflow: hidden;
        transition: width 220ms cubic-bezier(0.22, 1, 0.36, 1), opacity 180ms ease;
      }
      .kpi-slot.is-hidden {
        width: 0;
        opacity: 0;
      }
      .kpi-slot.is-comma {
        width: 0.28em;
        text-align: center;
      }
      .kpi-strip {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        will-change: transform;
      }
      .kpi-strip span {
        height: 36px;
        line-height: 36px;
      }
      .kpi-badge {
        display: inline-flex;
        align-items: center;
        gap: 3px;
        padding: 4px 10px;
        border-radius: 999px;
        font-size: 10.5px;
        font-weight: 700;
        background: #eff6ff;
        border: 1px solid rgba(37, 99, 235, 0.14);
        color: #2563eb;
        white-space: nowrap;
      }
      [data-theme="dark"] .kpi-badge {
        background: rgba(56, 189, 248, 0.16);
        border-color: rgba(56, 189, 248, 0.28);
        color: #38bdf8;
      }
      .kpi-foot-meta {
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: 9.5px;
        color: #94a3b8;
        margin-bottom: 7px;
      }
      .kpi-bar-track {
        height: 4.5px;
        border-radius: 999px;
        background: #eef2f7;
        overflow: hidden;
      }
      [data-theme="dark"] .kpi-bar-track {
        background: rgba(255, 255, 255, 0.08);
      }
      .kpi-bar-fill {
        height: 100%;
        width: 100%;
        border-radius: 999px;
        transform-origin: left center;
        will-change: transform;
      }
    `,
    js: `
      const card = document.getElementById('kpiCard');
      const curEl = document.getElementById('kpiCur');
      const odoEl = document.getElementById('kpiOdo');
      const badgeEl = document.getElementById('kpiBadge');
      const pctEl = document.getElementById('kpiPct');
      const priorEl = document.getElementById('kpiPrior');
      const barFill = document.getElementById('kpiBarFill');
      const btns = Array.from(document.querySelectorAll('.kpi-btn'));

      function hexToRgb(hex) {
        const m = /^#?([a-f\\d]{2})([a-f\\d]{2})([a-f\\d]{2})$/i.exec(hex || '#2563eb');
        return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [37, 99, 235];
      }

      const periods = [
        { digits: [0, 4, 8, 9, 2, 0], hasLead: false, delta: 8.4, prior: '45.1k', bar: 0.44 },
        { digits: [1, 2, 8, 4, 5, 0], hasLead: true, delta: 18.6, prior: '108.3k', bar: 0.78 }
      ];
      let idx = 0;
      let timer = 0;
      const idle = FORMA.createIdleController(card, 1800);

      // 6 digit slots + 1 comma (X X X , X X X)
      const digitSlots = [];
      const strips = [];
      const digitSprings = periods[0].digits.map((d) => new FORMA.Spring(d, { stiffness: 240, damping: 26 }));
      const pctSpring = new FORMA.Spring(periods[0].delta, { stiffness: 220, damping: 24 });
      const barSpring = new FORMA.Spring(periods[0].bar, { stiffness: 190, damping: 22 });

      for (let pos = 0; pos < 7; pos++) {
        const slot = document.createElement('div');
        if (pos === 3) {
          slot.className = 'kpi-slot is-comma';
          slot.textContent = ',';
        } else {
          slot.className = 'kpi-slot';
          const strip = document.createElement('div');
          strip.className = 'kpi-strip';
          for (let n = 0; n < 10; n++) {
            const s = document.createElement('span');
            s.textContent = String(n);
            strip.appendChild(s);
          }
          slot.appendChild(strip);
          digitSlots.push(slot);
          strips.push(strip);
        }
        odoEl.appendChild(slot);
      }

      function selectPeriod(i) {
        idx = i;
        btns.forEach((b, k) => b.classList.toggle('active', k === i));
        const p = periods[i];
        digitSlots[0].classList.toggle('is-hidden', !p.hasLead);
        p.digits.forEach((d, k) => digitSprings[k].set(d));
        pctSpring.set(p.delta);
        barSpring.set(p.bar);
      }
      selectPeriod(0);

      btns.forEach((b) => {
        b.addEventListener('click', (e) => {
          e.stopPropagation();
          idle.markInput();
          selectPeriod(Number(b.dataset.k));
        });
      });
      card.addEventListener('click', () => {
        idle.markInput();
        selectPeriod((idx + 1) % periods.length);
      });
      card.addEventListener('pointermove', () => {
        idle.markInput();
        barSpring.set(FORMA.clamp(periods[idx].bar + 0.06, 0.2, 0.96));
      });
      card.addEventListener('pointerleave', () => {
        barSpring.set(periods[idx].bar);
      });

      FORMA.createLoop(({ dt }) => {
        if (idle.idle && FORMA.params.autoCycle !== false) {
          timer += dt;
          if (timer > 1.15) {
            timer = 0;
            selectPeriod((idx + 1) % periods.length);
          }
        } else {
          timer = 0;
        }

        const accent = String(FORMA.params.accent || '#2563eb');
        const [ar, ag, ab] = hexToRgb(accent);
        const curSym = String(FORMA.params.currency || '$');
        curEl.textContent = curSym;
        priorEl.textContent = 'Prior ' + curSym + periods[idx].prior;

        const d = pctSpring.step(dt);
        pctEl.textContent = '+' + d.toFixed(1) + '%';
        badgeEl.style.color = accent;

        const bw = FORMA.clamp(barSpring.step(dt), 0.1, 1);
        const lightR = Math.min(255, Math.round(ar + (56 - ar) * 0.55));
        const lightG = Math.min(255, Math.round(ag + (189 - ag) * 0.55));
        const lightB = Math.min(255, Math.round(ab + (248 - ab) * 0.65));
        barFill.style.background = 'linear-gradient(90deg, rgb(' + ar + ',' + ag + ',' + ab + ') 0%, rgb(' + lightR + ',' + lightG + ',' + lightB + ') 100%)';
        barFill.style.transform = 'scaleX(' + bw.toFixed(4) + ')';

        for (let i = 0; i < 6; i++) {
          const v = FORMA.clamp(digitSprings[i].step(dt), 0, 9);
          strips[i].style.transform = 'translate3d(0, ' + (-v * 36).toFixed(2) + 'px, 0)';
        }
      });
    `,
  },

  // 263. Segmented Storage Bar Pill
  {
    slug: 'motion-stacked-bar-pill',
    section: 'motion',
    group: 'dataviz',
    titleZh: '存储空间分段占比条',
    titleEn: 'Segmented Storage Bar Pill',
    summaryZh: '深邃黑曜石云存储分段占比胶囊卡，拆分 Media / Code / Cache / Free 并带蓝宝石聚焦发光。',
    summaryEn: 'Obsidian cloud storage segmented pill bar with sapphire focus glow & highlighted legend cards.',
    tags: ['暗黑质感', '微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'radius', labelZh: '分段圆角', labelEn: 'Corner Radius', type: 'range', defaultValue: 6, min: 4, max: 12, step: 1, unit: 'px' },
      { key: 'stiffness', labelZh: '聚焦弹性', labelEn: 'Stiffness', type: 'range', defaultValue: 240, min: 140, max: 340, step: 10 },
      { key: 'showPct', labelZh: '显示百分比', labelEn: 'Show %', type: 'toggle', defaultValue: false },
    ],
    html: `
      <div class="stor-card" id="storCard">
        <div class="stor-head">
          <span class="stor-title">Cloud Storage</span>
          <span class="stor-usage tabular"><strong>184</strong> / 256 GB</span>
        </div>
        <div class="stor-bar-wrap">
          <div class="stor-bar" id="storBar"></div>
        </div>
        <div class="stor-legend" id="storLegend"></div>
      </div>
    `,
    css: `
      .stor-card {
        width: min(432px, calc(100% - 26px));
        padding: 19px 22px 18px;
        border-radius: 20px;
        background: linear-gradient(180deg, #131822 0%, #090c13 100%);
        border: 1px solid rgba(255, 255, 255, 0.09);
        box-shadow: 0 26px 58px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.08);
        user-select: none;
      }
      [data-theme="light"] .stor-card {
        background: linear-gradient(180deg, #1a202e 0%, #10141e 100%);
        box-shadow: 0 18px 40px rgba(15, 23, 42, 0.22);
      }
      .stor-head {
        display: flex;
        justify-content: space-between;
        align-items: baseline;
        margin-bottom: 15px;
      }
      .stor-title {
        font-size: 13px;
        font-weight: 650;
        color: #f1f5f9;
      }
      .stor-usage {
        font-size: 11.5px;
        color: #64748b;
      }
      .stor-usage strong {
        color: #f8fafc;
        font-weight: 700;
      }
      .stor-bar-wrap {
        padding: 4px 0;
        margin-bottom: 15px;
      }
      .stor-bar {
        display: flex;
        gap: 5px;
        height: 18px;
        align-items: center;
      }
      .stor-seg {
        height: 13px;
        border-radius: 6px;
        cursor: pointer;
        position: relative;
        will-change: flex-grow, opacity, transform, box-shadow;
        transition: opacity 180ms ease, box-shadow 200ms ease;
      }
      .stor-seg::after {
        content: '';
        position: absolute;
        inset: 0;
        border-radius: inherit;
        background: linear-gradient(180deg, rgba(255, 255, 255, 0.34) 0%, rgba(255, 255, 255, 0) 60%);
        pointer-events: none;
      }
      .stor-legend {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 6px;
      }
      .stor-item {
        padding: 7px 9px;
        border-radius: 10px;
        background: transparent;
        border: 1px solid transparent;
        cursor: pointer;
        transition: background-color 180ms ease, border-color 180ms ease;
      }
      .stor-item.is-active {
        background: rgba(255, 255, 255, 0.07);
        border-color: rgba(255, 255, 255, 0.14);
      }
      .stor-item.is-hover:not(.is-active) {
        background: rgba(255, 255, 255, 0.035);
        border-color: rgba(255, 255, 255, 0.07);
      }
      .stor-item.is-hover:not(.is-active) .stor-item-top {
        color: #cbd5e1;
      }
      .stor-item-top {
        display: flex;
        align-items: center;
        gap: 5px;
        font-size: 10px;
        font-weight: 600;
        color: #64748b;
        transition: color 160ms ease;
      }
      .stor-item.is-active .stor-item-top {
        color: #f8fafc;
      }
      .stor-dot {
        width: 5.5px;
        height: 5.5px;
        border-radius: 50%;
        flex-shrink: 0;
      }
      .stor-item-val {
        margin-top: 3px;
        padding-left: 10.5px;
        font-size: 9.5px;
        font-weight: 600;
        color: #475569;
        transition: color 160ms ease;
      }
      .stor-item.is-active .stor-item-val {
        color: #cbd5e1;
      }
    `,
    js: `
      const card = document.getElementById('storCard');
      const barWrap = document.getElementById('storBar');
      const legWrap = document.getElementById('storLegend');

      const items = [
        { name: 'Media', gb: 92, color: '#38bdf8', hiColor: '#7dd3fc', glow: 'rgba(56,189,248,0.62)' },
        { name: 'Code', gb: 58, color: '#3b82f6', hiColor: '#60a5fa', glow: 'rgba(59,130,246,0.62)' },
        { name: 'Cache', gb: 34, color: '#94a3b8', hiColor: '#e2e8f0', glow: 'rgba(203,213,225,0.48)' },
        { name: 'Free', gb: 72, color: '#334155', hiColor: '#64748b', glow: 'rgba(148,163,184,0.38)' }
      ];
      const totalGb = 256;
      let activeIdx = 1;
      let hoverIdx = -1;
      let timer = 0;

      const idle = FORMA.createIdleController(card, 2300);
      const segEls = [];
      const legEls = [];
      const valEls = [];
      const weightSprings = items.map((it) => new FORMA.Spring(it.gb, { stiffness: Number(FORMA.params.stiffness) || 240, damping: 22 }));
      const scaleSprings = items.map(() => new FORMA.Spring(1, { stiffness: 300, damping: 20 }));

      items.forEach((it, i) => {
        const seg = document.createElement('div');
        seg.className = 'stor-seg';
        barWrap.appendChild(seg);
        segEls.push(seg);

        const leg = document.createElement('div');
        leg.className = 'stor-item';
        leg.innerHTML = '<div class="stor-item-top"><span class="stor-dot" style="background:' + it.color + '"></span><span>' + it.name + '</span></div><div class="stor-item-val tabular">' + it.gb + ' GB</div>';
        legWrap.appendChild(leg);
        legEls.push(leg);
        valEls.push(leg.querySelector('.stor-item-val'));

        const enter = () => { hoverIdx = i; idle.markInput(); };
        const leave = () => { if (hoverIdx === i) hoverIdx = -1; };
        const click = () => { activeIdx = i; idle.markInput(); scaleSprings[i].impulse(1.4); };
        seg.addEventListener('pointerenter', enter);
        seg.addEventListener('pointerleave', leave);
        seg.addEventListener('click', click);
        leg.addEventListener('pointerenter', enter);
        leg.addEventListener('pointerleave', leave);
        leg.addEventListener('click', click);
      });

      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const nx = FORMA.clamp((e.clientX - r.left) / Math.max(1, r.width), 0, 0.999);
        hoverIdx = Math.floor(nx * items.length);
        idle.markInput();
      });
      card.addEventListener('click', (e) => {
        const r = card.getBoundingClientRect();
        const nx = FORMA.clamp((e.clientX - r.left) / Math.max(1, r.width), 0, 0.999);
        activeIdx = Math.floor(nx * items.length);
        idle.markInput();
        scaleSprings[activeIdx].impulse(1.6);
      });
      card.addEventListener('pointerleave', () => { hoverIdx = -1; });

      FORMA.onUpdate(({ params }) => {
        const k = Number(params.stiffness) || 240;
        weightSprings.forEach((s) => { s.stiffness = k; });
      });

      FORMA.createLoop(({ dt }) => {
        if (idle.idle) {
          timer += dt;
          if (timer > 0.88) {
            timer = 0;
            activeIdx = (activeIdx + 1) % items.length;
          }
        } else {
          timer = 0;
        }

        const focus = hoverIdx >= 0 ? hoverIdx : activeIdx;
        const rad = Number(FORMA.params.radius) || 6;
        const showPct = Boolean(FORMA.params.showPct);

        for (let i = 0; i < items.length; i++) {
          const isFocus = i === focus;
          const isHover = hoverIdx === i && !isFocus;
          weightSprings[i].set(isFocus ? items[i].gb * 1.18 : (isHover ? items[i].gb * 1.03 : items[i].gb * 0.95));
          scaleSprings[i].set(isFocus ? 1.42 : (isHover ? 1.12 : 0.96));

          const w = Math.max(12, weightSprings[i].step(dt));
          const sy = FORMA.clamp(scaleSprings[i].step(dt), 0.85, 1.55);
          segEls[i].style.flex = w.toFixed(2) + ' 1 0%';
          segEls[i].style.borderRadius = rad + 'px';
          segEls[i].style.background = isFocus
            ? ('linear-gradient(90deg, ' + items[i].hiColor + ' 0%, ' + items[i].color + ' 100%)')
            : items[i].color;
          segEls[i].style.opacity = isFocus ? '1' : (isHover ? '0.72' : '0.42');
          segEls[i].style.transform = 'scaleY(' + sy.toFixed(3) + ')';
          segEls[i].style.boxShadow = isFocus ? ('0 0 18px ' + items[i].glow) : 'none';

          legEls[i].classList.toggle('is-active', isFocus);
          legEls[i].classList.toggle('is-hover', isHover);
          const pct = Math.round((items[i].gb / totalGb) * 100);
          valEls[i].textContent = showPct ? (pct + '%') : (items[i].gb + ' GB');
        }
      });
    `,
  },

  // 264. 24-Hour Uptime Status Bars
  {
    slug: 'motion-uptime-bars-card',
    section: 'motion',
    group: 'dataviz',
    titleZh: '服务可用性 24 柱状条',
    titleEn: '24-Hour Uptime Status Bars',
    summaryZh: '24 根蓝宝石胶囊可用性状态柱（99.98%），巡检时呈 Dock 式波浪拱起并附悬浮白瓷气泡。',
    summaryEn: '24 sleek sapphire uptime capsules (99.98%) rippling in a Dock magnification wave with gliding tooltip.',
    tags: ['卡片', '微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '主柱色', labelEn: 'Bar Color', type: 'color', defaultValue: '#38bdf8' },
      { key: 'barRadius', labelZh: '柱体圆角', labelEn: 'Bar Radius', type: 'range', defaultValue: 4, min: 2, max: 6, step: 1, unit: 'px' },
      { key: 'autoScan', labelZh: '自动巡检', labelEn: 'Auto Scan', type: 'toggle', defaultValue: true },
    ],
    html: `
      <div class="up-card" id="upCard">
        <div class="up-head">
          <div class="up-left">
            <span class="up-dot" id="upDot"></span>
            <span class="up-title">API Uptime</span>
          </div>
          <div class="up-pct tabular" id="upPct">99.98%</div>
        </div>
        <div class="up-plot" id="upPlot">
          <div class="up-tip tabular" id="upTip"><i id="upTipDot"></i><span id="upTipText">Day 7 · 100%</span></div>
          <div class="up-bars" id="upBars"></div>
        </div>
      </div>
    `,
    css: `
      body { background: #f8f9fb; }
      [data-theme="dark"] body, body[data-theme="dark"] { background: #040406; }
      .up-card {
        width: min(452px, calc(100% - 26px));
        padding: 18px 20px 20px;
        border-radius: 20px;
        background: #ffffff;
        border: 1px solid rgba(15, 23, 42, 0.06);
        box-shadow: 0 18px 44px rgba(15, 23, 42, 0.075), 0 3px 10px rgba(15, 23, 42, 0.03);
        user-select: none;
      }
      [data-theme="dark"] .up-card {
        background: #12151e;
        border-color: rgba(255, 255, 255, 0.08);
        box-shadow: 0 22px 48px rgba(0, 0, 0, 0.46);
      }
      .up-head {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 10px;
      }
      .up-left {
        display: flex;
        align-items: center;
        gap: 7px;
      }
      .up-dot {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: #2563eb;
      }
      .up-title {
        font-size: 12px;
        font-weight: 700;
        color: #0f172a;
      }
      [data-theme="dark"] .up-title { color: #f8fafc; }
      .up-pct {
        font-size: 12.5px;
        font-weight: 750;
        letter-spacing: -0.02em;
        color: #0f172a;
      }
      [data-theme="dark"] .up-pct { color: #f8fafc; }
      .up-plot {
        position: relative;
        padding-top: 34px;
      }
      .up-tip {
        position: absolute;
        top: 0;
        left: 0;
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 3.5px 9px;
        border-radius: 999px;
        background: #ffffff;
        border: 1px solid rgba(15, 23, 42, 0.08);
        color: #0f172a;
        font-size: 10px;
        font-weight: 650;
        white-space: nowrap;
        pointer-events: none;
        box-shadow: 0 6px 16px rgba(15, 23, 42, 0.1);
        will-change: transform;
      }
      [data-theme="dark"] .up-tip {
        background: #1b202e;
        border-color: rgba(255, 255, 255, 0.12);
        color: #f8fafc;
      }
      .up-tip i {
        width: 5px;
        height: 5px;
        border-radius: 50%;
        background: #2563eb;
        display: inline-block;
      }
      .up-bars {
        display: grid;
        grid-template-columns: repeat(24, 1fr);
        gap: 5px;
        height: 50px;
        align-items: end;
        cursor: ew-resize;
      }
      .up-bar {
        height: 36px;
        border-radius: 4.5px;
        will-change: transform, background;
        transform-origin: center bottom;
      }
    `,
    js: `
      const card = document.getElementById('upCard');
      const plot = document.getElementById('upPlot');
      const barsWrap = document.getElementById('upBars');
      const tipEl = document.getElementById('upTip');
      const tipText = document.getElementById('upTipText');
      const tipDot = document.getElementById('upTipDot');
      const dotEl = document.getElementById('upDot');

      function hexToRgb(hex) {
        const m = /^#?([a-f\\d]{2})([a-f\\d]{2})([a-f\\d]{2})$/i.exec(hex || '#38bdf8');
        return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [56, 189, 248];
      }

      const days = Array.from({ length: 24 }, (_, i) => ({
        day: i + 1,
        uptime: i === 18 ? '99.4%' : '100%',
        degraded: i === 18
      }));

      const barEls = [];
      const liftSprings = [];
      days.forEach(() => {
        const el = document.createElement('div');
        el.className = 'up-bar';
        barsWrap.appendChild(el);
        barEls.push(el);
        liftSprings.push(new FORMA.Spring(0, { stiffness: 280, damping: 22 }));
      });

      const idle = FORMA.createIdleController(card, 2000);
      const tipXSpring = new FORMA.Spring(90, { stiffness: 240, damping: 24 });
      let hoverIdx = -1;

      function updateHover(e) {
        const r = barsWrap.getBoundingClientRect();
        hoverIdx = FORMA.clamp(Math.floor(((e.clientX - r.left) / Math.max(1, r.width)) * 24), 0, 23);
        idle.markInput();
      }

      card.addEventListener('pointermove', updateHover);
      card.addEventListener('pointerdown', (e) => { updateHover(e); });
      card.addEventListener('pointerleave', () => { hoverIdx = -1; });
      card.addEventListener('click', (e) => {
        updateHover(e);
        if (hoverIdx >= 0) {
          days[hoverIdx].degraded = !days[hoverIdx].degraded;
          days[hoverIdx].uptime = days[hoverIdx].degraded ? '99.4%' : '100%';
        }
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const accent = String(FORMA.params.accent || '#38bdf8');
        const [ar, ag, ab] = hexToRgb(accent);
        const deepR = Math.max(0, Math.round(ar * 0.52));
        const deepG = Math.max(0, Math.round(ag * 0.58));
        const deepB = Math.min(255, Math.round(ab * 1.04));
        const rad = Number(FORMA.params.barRadius) || 4;
        const autoScan = FORMA.params.autoScan !== false;

        dotEl.style.background = 'rgb(' + deepR + ',' + deepG + ',' + deepB + ')';

        // Smooth ping-pong scan index across the 24 bars
        const scanFloat = autoScan ? (11.5 + 10.5 * Math.sin(elapsed * 1.05 - 0.9)) : 12;
        const focusFloat = hoverIdx >= 0 ? hoverIdx : scanFloat;
        const focusIdx = FORMA.clamp(Math.round(focusFloat), 0, 23);

        for (let i = 0; i < 24; i++) {
          const dist = Math.abs(i - focusFloat);
          const wave = Math.exp(-dist * dist * 0.24);
          liftSprings[i].set(wave);
          const w = FORMA.clamp(liftSprings[i].step(dt), 0, 1.2);

          const isDegraded = days[i].degraded;
          const el = barEls[i];
          el.style.borderRadius = rad + 'px';
          if (isDegraded) {
            el.style.background = w > 0.45
              ? 'linear-gradient(180deg, #94a3b8 0%, #64748b 100%)'
              : 'linear-gradient(180deg, #cbd5e1 0%, #94a3b8 100%)';
          } else {
            const mr = Math.round(ar + (deepR - ar) * w);
            const mg = Math.round(ag + (deepG - ag) * w);
            const mb = Math.round(ab + (deepB - ab) * w);
            const topR = Math.min(255, Math.round(mr + (140 - mr) * 0.4));
            const topG = Math.min(255, Math.round(mg + (220 - mg) * 0.4));
            const topB = Math.min(255, Math.round(mb + (255 - mb) * 0.45));
            el.style.background = 'linear-gradient(180deg, rgb(' + topR + ',' + topG + ',' + topB + ') 0%, rgb(' + mr + ',' + mg + ',' + mb + ') 100%)';
          }
          const liftY = -w * 12.5;
          const scaleY = (isDegraded ? 0.86 : 1) + w * 0.2;
          el.style.transform = 'translate3d(0, ' + liftY.toFixed(2) + 'px, 0) scaleY(' + scaleY.toFixed(3) + ')';
          el.style.boxShadow = w > 0.65 && !isDegraded
            ? ('0 4px 10px rgba(' + deepR + ',' + deepG + ',' + deepB + ',0.32)')
            : 'none';
        }

        const cur = days[focusIdx];
        tipText.textContent = 'Day ' + cur.day + ' · ' + cur.uptime;
        tipDot.style.background = cur.degraded ? '#64748b' : 'rgb(' + deepR + ',' + deepG + ',' + deepB + ')';

        const bRect = barEls[focusIdx].getBoundingClientRect();
        const pRect = plot.getBoundingClientRect();
        const tipW = tipEl.offsetWidth || 86;
        const txTarget = FORMA.clamp(bRect.left - pRect.left + bRect.width / 2 - tipW / 2, 0, Math.max(0, pRect.width - tipW));
        tipXSpring.set(txTarget);
        const tx = tipXSpring.step(dt);
        tipEl.style.transform = 'translate3d(' + tx.toFixed(1) + 'px, 0, 0)';
      });
    `,
  },

  // 265. Live Latency ECG Pill
  {
    slug: 'motion-latency-spark-pill',
    section: 'motion',
    group: 'dataviz',
    titleZh: '实时延迟心电微胶囊',
    titleEn: 'Live Latency ECG Pill',
    summaryZh: '极简黑曜石玻璃遥测微胶囊，内嵌 60fps 持续滚动蓝宝石心电波形与白炽前沿光珠。',
    summaryEn: 'Minimal obsidian glass telemetry pill with live scrolling sapphire micro-ECG & incandescent lead orb.',
    tags: ['暗黑质感', '微交互', '光学材质'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '心电光色', labelEn: 'ECG Color', type: 'color', defaultValue: '#38bdf8' },
      { key: 'baseLatency', labelZh: '基准延迟', labelEn: 'Base ms', type: 'range', defaultValue: 12, min: 8, max: 46, step: 1, unit: 'ms' },
      { key: 'scrollSpeed', labelZh: '滚动速率', labelEn: 'Scroll Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1 },
    ],
    html: `
      <div class="ecg-stage">
        <div class="ecg-pill" id="ecgPill">
          <span class="ecg-dot" id="ecgDot"></span>
          <div class="ecg-viz">
            <canvas id="ecgCanvas"></canvas>
          </div>
          <div class="ecg-readout tabular">
            <strong id="ecgMs">12</strong><span>ms</span>
          </div>
        </div>
      </div>
    `,
    css: `
      .ecg-stage {
        display: flex;
        align-items: center;
        justify-content: center;
        user-select: none;
      }
      .ecg-pill {
        width: min(408px, calc(100vw - 28px));
        height: 76px;
        padding: 0 26px 0 24px;
        border-radius: 999px;
        background: linear-gradient(180deg, #161b26 0%, #0a0d15 100%);
        border: 1px solid rgba(255, 255, 255, 0.11);
        box-shadow: 0 24px 54px rgba(0, 0, 0, 0.66), inset 0 1px 0 rgba(255, 255, 255, 0.13);
        display: flex;
        align-items: center;
        gap: 18px;
        cursor: pointer;
        will-change: transform;
      }
      [data-theme="light"] .ecg-pill {
        background: linear-gradient(180deg, #ffffff 0%, #f4f7fb 100%);
        border-color: rgba(15, 23, 42, 0.09);
        box-shadow: 0 16px 36px rgba(15, 23, 42, 0.1);
      }
      .ecg-dot {
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: #ffffff;
        box-shadow: 0 0 10px #38bdf8, 0 0 18px #0ea5e9;
        flex-shrink: 0;
      }
      .ecg-viz {
        flex: 1;
        height: 48px;
        min-width: 160px;
      }
      #ecgCanvas {
        width: 100%;
        height: 100%;
        display: block;
      }
      .ecg-readout {
        display: inline-flex;
        align-items: baseline;
        gap: 3px;
        flex-shrink: 0;
        min-width: 48px;
        justify-content: flex-end;
      }
      .ecg-readout strong {
        font-size: 18px;
        font-weight: 700;
        letter-spacing: -0.02em;
        color: #f8fafc;
      }
      [data-theme="light"] .ecg-readout strong { color: #0f172a; }
      .ecg-readout span {
        font-size: 11px;
        font-weight: 600;
        color: #64748b;
      }
    `,
    js: `
      const pill = document.getElementById('ecgPill');
      const canvas = document.getElementById('ecgCanvas');
      const ctx = canvas.getContext('2d');
      const msEl = document.getElementById('ecgMs');
      const dotEl = document.getElementById('ecgDot');

      function hexToRgb(hex) {
        const m = /^#?([a-f\\d]{2})([a-f\\d]{2})([a-f\\d]{2})$/i.exec(hex || '#38bdf8');
        return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [56, 189, 248];
      }

      const idle = FORMA.createIdleController(pill, 1800);
      const scaleSpring = new FORMA.Spring(1, { stiffness: 360, damping: 20 });
      const SAMPLES = 90;
      const buf = [];
      let phase = 0.25;
      let sampleAccum = 0;
      let spikeEnergy = 0;
      let w = 0, h = 0, dpr = 1;

      function ecgWave(p) {
        const m = ((p % 1) + 1) % 1;
        // Smooth organic latency telemetry wave
        const swell = Math.sin(p * Math.PI * 2) * 0.24 + Math.sin(p * Math.PI * 4.3 + 0.8) * 0.14;
        const crest = Math.exp(-Math.pow((m - 0.52) / 0.13, 2)) * 0.54;
        const trough = -Math.exp(-Math.pow((m - 0.24) / 0.11, 2)) * 0.26;
        return swell + crest + trough;
      }

      // Pre-fill buffer so t=0.45s already has a full elegant wave
      for (let i = 0; i < SAMPLES; i++) {
        phase += 0.017;
        buf.push(ecgWave(phase));
      }

      function syncSize() {
        const r = canvas.getBoundingClientRect();
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        if (Math.round(r.width) !== w || Math.round(r.height) !== h) {
          w = Math.max(1, Math.round(r.width));
          h = Math.max(1, Math.round(r.height));
          canvas.width = Math.round(w * dpr);
          canvas.height = Math.round(h * dpr);
        }
      }

      let hovered = false;
      pill.addEventListener('pointerenter', () => {
        hovered = true;
        idle.markInput();
        spikeEnergy = 0.52;
        scaleSpring.set(1.016);
      });
      pill.addEventListener('pointerleave', () => {
        hovered = false;
        scaleSpring.set(1);
      });
      pill.addEventListener('pointerdown', () => { idle.markInput(); scaleSpring.set(0.96); });
      window.addEventListener('pointerup', () => { scaleSpring.set(hovered ? 1.016 : 1); });
      pill.addEventListener('click', () => {
        idle.markInput();
        spikeEnergy = 0.95;
        scaleSpring.impulse(1.0);
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        syncSize();
        const spd = Number(FORMA.params.scrollSpeed) || 1.0;
        const base = Number(FORMA.params.baseLatency) || 12;
        const accent = String(FORMA.params.accent || '#38bdf8');
        const [ar, ag, ab] = hexToRgb(accent);
        const dark = FORMA.theme === 'dark';

        spikeEnergy = Math.max(0, spikeEnergy - dt * 1.15);
        sampleAccum += dt * 42 * spd;
        while (sampleAccum >= 1) {
          sampleAccum -= 1;
          phase += 0.021;
          const v = ecgWave(phase) * (0.88 + spikeEnergy * 0.35) + Math.sin(elapsed * 5.2) * 0.04;
          buf.push(FORMA.clamp(v, -0.45, 1.08));
          if (buf.length > SAMPLES) buf.shift();
        }

        const latest = buf[buf.length - 1];
        const liveMs = Math.round(base + latest * 3.5 + spikeEnergy * 12);
        msEl.textContent = String(liveMs);
        dotEl.style.boxShadow = '0 0 8px ' + accent + ', 0 0 14px rgba(' + ar + ',' + ag + ',' + ab + ',0.75)';

        const sc = scaleSpring.step(dt);
        pill.style.transform = 'scale(' + sc.toFixed(4) + ')';

        ctx.save();
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, w, h);

        const baseY = h * 0.64;
        const amp = h * 0.46;
        const endX = w - 10;

        // Soft ambient glow behind active sparkline
        const amb = ctx.createRadialGradient(endX * 0.72, baseY - 2, 2, endX * 0.72, baseY, w * 0.45);
        amb.addColorStop(0, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (dark ? 0.18 : 0.1) + ')');
        amb.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = amb;
        ctx.fillRect(0, 0, w, h);

        // Smooth fading phosphor trail
        const grad = ctx.createLinearGradient(0, 0, endX, 0);
        grad.addColorStop(0, 'rgba(' + ar + ',' + ag + ',' + ab + ',0)');
        grad.addColorStop(0.28, 'rgba(' + ar + ',' + ag + ',' + ab + ',0.38)');
        grad.addColorStop(0.76, 'rgba(' + ar + ',' + ag + ',' + ab + ',0.95)');
        grad.addColorStop(1, dark ? '#ffffff' : 'rgb(' + ar + ',' + ag + ',' + ab + ')');

        ctx.save();
        ctx.beginPath();
        for (let i = 0; i < buf.length; i++) {
          const x = (i / (buf.length - 1)) * endX;
          const y = baseY - buf[i] * amp;
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.9;
        ctx.lineJoin = 'round';
        ctx.lineCap = 'round';
        ctx.shadowColor = 'rgb(' + ar + ',' + ag + ',' + ab + ')';
        ctx.shadowBlur = dark ? 10 : 4;
        ctx.stroke();
        ctx.restore();

        // Incandescent leading beacon orb
        const lastY = baseY - latest * amp;
        const bloom = ctx.createRadialGradient(endX, lastY, 0.5, endX, lastY, 12);
        bloom.addColorStop(0, '#ffffff');
        bloom.addColorStop(0.32, 'rgba(' + ar + ',' + ag + ',' + ab + ',0.85)');
        bloom.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = bloom;
        ctx.beginPath();
        ctx.arc(endX, lastY, 12, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.arc(endX, lastY, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.fill();

        ctx.restore();
      });
    `,
  },

  // 266. Conversion Funnel Step Bars
  {
    slug: 'motion-funnel-step-bars',
    section: 'motion',
    group: 'dataviz',
    titleZh: '转化漏斗弹性阶梯卡',
    titleEn: 'Conversion Funnel Step Bars',
    summaryZh: '极简白瓷 4 阶段单行转化漏斗卡，配弹簧滑动冰蓝行焦点衬底与渐层蓝宝石比例条。',
    summaryEn: 'Minimal porcelain 4-stage conversion funnel list with a spring-gliding highlight pill & gradient bars.',
    tags: ['卡片', '弹簧动画', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '漏斗主色', labelEn: 'Funnel Color', type: 'color', defaultValue: '#2563eb' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 220, min: 130, max: 320, step: 10 },
      { key: 'centered', labelZh: '居中对称漏斗', labelEn: 'Centered', type: 'toggle', defaultValue: false },
    ],
    html: `
      <div class="fun-card" id="funCard">
        <div class="fun-list" id="funList">
          <div class="fun-hl" id="funHl"></div>
          <div class="fun-rows" id="funRows"></div>
        </div>
      </div>
    `,
    css: `
      .fun-card {
        width: min(414px, calc(100% - 26px));
        padding: 15px 17px;
        border-radius: 20px;
        background: #ffffff;
        border: 1px solid rgba(15, 23, 42, 0.06);
        box-shadow: 0 18px 42px rgba(15, 23, 42, 0.075), 0 3px 10px rgba(15, 23, 42, 0.03);
        user-select: none;
      }
      [data-theme="dark"] .fun-card {
        background: #12151e;
        border-color: rgba(255, 255, 255, 0.08);
        box-shadow: 0 22px 48px rgba(0, 0, 0, 0.46);
      }
      .fun-list {
        position: relative;
      }
      .fun-hl {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: 38px;
        border-radius: 12px;
        background: rgba(59, 130, 246, 0.08);
        border: 1px solid rgba(37, 99, 235, 0.13);
        pointer-events: none;
        will-change: transform, height;
      }
      [data-theme="dark"] .fun-hl {
        background: rgba(56, 189, 248, 0.1);
        border-color: rgba(56, 189, 248, 0.18);
      }
      .fun-rows {
        position: relative;
        z-index: 1;
        display: flex;
        flex-direction: column;
        gap: 5px;
      }
      .fun-row {
        display: grid;
        grid-template-columns: 64px 1fr 44px;
        align-items: center;
        gap: 12px;
        height: 38px;
        padding: 0 12px;
        cursor: pointer;
      }
      .fun-name {
        font-size: 12px;
        font-weight: 550;
        color: #64748b;
        transition: color 160ms ease, font-weight 160ms ease;
      }
      .fun-row.is-active .fun-name {
        color: #0f172a;
        font-weight: 700;
      }
      [data-theme="dark"] .fun-name { color: #94a3b8; }
      [data-theme="dark"] .fun-row.is-active .fun-name { color: #f8fafc; }
      .fun-track {
        height: 9.5px;
        border-radius: 999px;
        background: #f1f5f9;
        overflow: hidden;
        display: flex;
      }
      [data-theme="dark"] .fun-track {
        background: rgba(255, 255, 255, 0.06);
      }
      .fun-bar {
        height: 100%;
        width: 100%;
        border-radius: 999px;
        will-change: transform, box-shadow;
      }
      .fun-pct {
        font-size: 11px;
        font-weight: 600;
        color: #64748b;
        text-align: right;
        transition: color 160ms ease;
      }
      .fun-row.is-active .fun-pct {
        font-weight: 750;
      }
    `,
    js: `
      const card = document.getElementById('funCard');
      const list = document.getElementById('funList');
      const rowsWrap = document.getElementById('funRows');
      const hlEl = document.getElementById('funHl');

      function hexToRgb(hex) {
        const m = /^#?([a-f\\d]{2})([a-f\\d]{2})([a-f\\d]{2})$/i.exec(hex || '#2563eb');
        return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [37, 99, 235];
      }

      const stages = ['Visit', 'Explore', 'Preview', 'Upgrade'];
      const cohorts = [
        [100, 64, 38, 14],
        [100, 72, 44, 19],
        [100, 58, 32, 12]
      ];
      let cIdx = 0;
      let activeRow = 0;
      let hoverRow = -1;
      let timer = 0;
      const idle = FORMA.createIdleController(card, 2200);

      const rowEls = [], barEls = [], pctEls = [];
      const wSprings = [];
      const nSprings = [];
      const hlYSpring = new FORMA.Spring(0, { stiffness: 250, damping: 24 });

      stages.forEach((name, i) => {
        const row = document.createElement('div');
        row.className = 'fun-row';
        row.innerHTML =
          '<span class="fun-name">' + name + '</span>' +
          '<div class="fun-track"><div class="fun-bar"></div></div>' +
          '<span class="fun-pct tabular">' + cohorts[0][i] + '%</span>';
        rowsWrap.appendChild(row);
        rowEls.push(row);
        barEls.push(row.querySelector('.fun-bar'));
        pctEls.push(row.querySelector('.fun-pct'));

        wSprings.push(new FORMA.Spring(cohorts[0][i] / 100, { stiffness: Number(FORMA.params.stiffness) || 220, damping: 20 }));
        nSprings.push(new FORMA.Spring(cohorts[0][i], { stiffness: 180, damping: 22 }));

        row.addEventListener('pointerenter', () => { hoverRow = i; activeRow = i; idle.markInput(); });
        row.addEventListener('click', () => {
          idle.markInput();
          cIdx = (cIdx + 1) % cohorts.length;
          cohorts[cIdx].forEach((val, k) => {
            wSprings[k].set(val / 100);
            nSprings[k].set(val);
          });
        });
      });

      card.addEventListener('pointermove', (e) => {
        const r = rowsWrap.getBoundingClientRect();
        const ny = FORMA.clamp((e.clientY - r.top) / Math.max(1, r.height), 0, 0.999);
        const idx = Math.floor(ny * stages.length);
        hoverRow = idx;
        activeRow = idx;
        idle.markInput();
      });
      rowsWrap.addEventListener('pointerleave', () => { hoverRow = -1; });

      FORMA.onUpdate(({ params }) => {
        const k = Number(params.stiffness) || 220;
        wSprings.forEach((s) => { s.stiffness = k; });
      });

      FORMA.createLoop(({ dt }) => {
        if (idle.idle) {
          timer += dt;
          if (timer > 1.35) {
            timer = 0;
            activeRow = (activeRow + 1) % stages.length;
          }
        } else {
          timer = 0;
        }

        const accent = String(FORMA.params.accent || '#2563eb');
        const [ar, ag, ab] = hexToRgb(accent);
        const paleR = Math.min(255, Math.round(ar + (165 - ar) * 0.62));
        const paleG = Math.min(255, Math.round(ag + (225 - ag) * 0.62));
        const paleB = Math.min(255, Math.round(ab + (255 - ab) * 0.68));
        const barGrad = 'linear-gradient(90deg, rgb(' + paleR + ',' + paleG + ',' + paleB + ') 0%, rgb(' + ar + ',' + ag + ',' + ab + ') 100%)';
        const centered = Boolean(FORMA.params.centered);
        const focus = hoverRow >= 0 ? hoverRow : activeRow;

        for (let i = 0; i < stages.length; i++) {
          const w = FORMA.clamp(wSprings[i].step(dt), 0.06, 1.03);
          const n = Math.max(0, nSprings[i].step(dt));
          const isHi = i === focus;

          rowEls[i].classList.toggle('is-active', isHi);
          barEls[i].style.background = barGrad;
          barEls[i].style.opacity = isHi ? '1' : '0.82';
          barEls[i].style.boxShadow = isHi ? ('0 2px 10px rgba(' + ar + ',' + ag + ',' + ab + ',0.32)') : 'none';
          barEls[i].style.transformOrigin = centered ? 'center center' : 'left center';
          barEls[i].style.transform = 'scaleX(' + w.toFixed(4) + ')';
          pctEls[i].textContent = Math.round(n) + '%';
          pctEls[i].style.color = isHi ? accent : '';
        }

        const lRect = list.getBoundingClientRect();
        const rRect = rowEls[focus].getBoundingClientRect();
        hlYSpring.set(rRect.top - lRect.top);
        const hy = hlYSpring.step(dt);
        hlEl.style.height = rRect.height.toFixed(1) + 'px';
        hlEl.style.transform = 'translate3d(0, ' + hy.toFixed(1) + 'px, 0)';
      });
    `,
  },

  // 267. Concentric 3-Ring Goal Card
  {
    slug: 'motion-radial-goal-rings',
    section: 'motion',
    group: 'dataviz',
    titleZh: '三环同心目标进度卡',
    titleEn: 'Concentric 3-Ring Goal Card',
    summaryZh: '深黑方瓷微件内嵌三条同心蓝宝石发光目标环，以弹簧阻尼同步展开并联动中心综合达成率。',
    summaryEn: 'Square obsidian glass tile with 3 concentric luminous sapphire goal rings & central spring percentage.',
    tags: ['暗黑质感', '光学材质', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 135, min: 80, max: 280, step: 10 },
      { key: 'glow', labelZh: '环形辉光', labelEn: 'Ring Glow', type: 'range', defaultValue: 1.0, min: 0.2, max: 1.4, step: 0.1 },
      { key: 'autoCycle', labelZh: '自动展示切换', labelEn: 'Auto Cycle', type: 'toggle', defaultValue: true },
    ],
    html: `
      <div class="gr-tile" id="grCard">
        <svg viewBox="0 0 220 220" class="gr-svg">
          <defs>
            <linearGradient id="grG0" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#60a5fa"/>
              <stop offset="100%" stop-color="#2563eb"/>
            </linearGradient>
            <linearGradient id="grG1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#7dd3fc"/>
              <stop offset="100%" stop-color="#0ea5e9"/>
            </linearGradient>
            <linearGradient id="grG2" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#f0f9ff"/>
              <stop offset="100%" stop-color="#7dd3fc"/>
            </linearGradient>
          </defs>
          <g transform="rotate(-90 110 110)">
            <circle class="gr-track" cx="110" cy="110" r="84" stroke-width="13"/>
            <circle id="grRing0" cx="110" cy="110" r="84" stroke-width="13" stroke="url(#grG0)" fill="none" stroke-linecap="round"/>

            <circle class="gr-track" cx="110" cy="110" r="65" stroke-width="13"/>
            <circle id="grRing1" cx="110" cy="110" r="65" stroke-width="13" stroke="url(#grG1)" fill="none" stroke-linecap="round"/>

            <circle class="gr-track" cx="110" cy="110" r="46" stroke-width="13"/>
            <circle id="grRing2" cx="110" cy="110" r="46" stroke-width="13" stroke="url(#grG2)" fill="none" stroke-linecap="round"/>
          </g>
        </svg>
        <div class="gr-center">
          <div class="gr-pct tabular"><span id="grPct">84</span><span class="gr-sym">%</span></div>
          <span class="gr-dot"></span>
        </div>
      </div>
    `,
    css: `
      .gr-tile {
        position: relative;
        width: min(252px, calc(100% - 28px));
        height: min(252px, calc(100% - 24px));
        border-radius: 30px;
        background: linear-gradient(180deg, #131823 0%, #090c13 100%);
        border: 1px solid rgba(255, 255, 255, 0.09);
        box-shadow: 0 26px 56px rgba(0, 0, 0, 0.62), inset 0 1px 0 rgba(255, 255, 255, 0.09);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        user-select: none;
      }
      [data-theme="light"] .gr-tile {
        background: linear-gradient(180deg, #1c2231 0%, #10141e 100%);
        box-shadow: 0 20px 44px rgba(15, 23, 42, 0.22);
      }
      .gr-svg {
        width: 85%;
        height: 85%;
        overflow: visible;
      }
      .gr-track {
        fill: none;
        stroke: rgba(148, 163, 184, 0.1);
      }
      .gr-center {
        position: absolute;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 5px;
        pointer-events: none;
      }
      .gr-pct {
        display: inline-flex;
        align-items: baseline;
        color: #f8fafc;
        line-height: 1;
      }
      #grPct {
        font-size: 26px;
        font-weight: 700;
        letter-spacing: -0.03em;
      }
      .gr-sym {
        font-size: 11.5px;
        font-weight: 600;
        color: #94a3b8;
        margin-left: 1px;
      }
      .gr-dot {
        width: 4.5px;
        height: 4.5px;
        border-radius: 50%;
        background: #38bdf8;
        box-shadow: 0 0 8px #38bdf8;
      }
    `,
    js: `
      const card = document.getElementById('grCard');
      const pctEl = document.getElementById('grPct');
      const ringEls = [0, 1, 2].map((i) => document.getElementById('grRing' + i));

      const radii = [84, 65, 46];
      const glows = ['rgba(59,130,246,0.62)', 'rgba(56,189,248,0.62)', 'rgba(186,230,253,0.5)'];
      const sets = [
        [0.92, 0.84, 0.76],
        [0.72, 0.66, 0.58],
        [0.96, 0.88, 0.82]
      ];
      let setIdx = 0;
      let timer = 0;

      const idle = FORMA.createIdleController(card, 2300);
      const springs = radii.map((_, i) => new FORMA.Spring(0.22 - i * 0.04, { stiffness: (Number(FORMA.params.stiffness) || 135) - i * 12, damping: 18 }));

      radii.forEach((r, i) => {
        ringEls[i].setAttribute('stroke-dasharray', (2 * Math.PI * r).toFixed(2));
        springs[i].set(sets[0][i]);
      });

      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const nx = FORMA.clamp((e.clientX - r.left) / Math.max(1, r.width), 0, 1);
        const ny = FORMA.clamp((e.clientY - r.top) / Math.max(1, r.height), 0, 1);
        springs[0].set(FORMA.clamp(0.45 + nx * 0.5, 0.3, 0.98));
        springs[1].set(FORMA.clamp(0.4 + (1 - ny) * 0.5, 0.28, 0.95));
        springs[2].set(FORMA.clamp(0.35 + ((nx + 1 - ny) * 0.5) * 0.52, 0.22, 0.92));
        idle.markInput();
      });
      card.addEventListener('click', () => {
        idle.markInput();
        setIdx = (setIdx + 1) % sets.length;
        sets[setIdx].forEach((v, k) => springs[k].set(v));
      });

      FORMA.onUpdate(({ params }) => {
        const k = Number(params.stiffness) || 135;
        springs.forEach((s, i) => { s.stiffness = Math.max(60, k - i * 12); });
      });

      FORMA.createLoop(({ dt }) => {
        if (idle.idle && FORMA.params.autoCycle !== false) {
          timer += dt;
          if (timer > 1.25) {
            timer = 0;
            setIdx = (setIdx + 1) % sets.length;
            sets[setIdx].forEach((v, k) => springs[k].set(v));
          }
        } else {
          timer = 0;
        }

        const glowAmt = Number(FORMA.params.glow) || 1.0;
        let sum = 0;
        for (let i = 0; i < 3; i++) {
          const v = FORMA.clamp(springs[i].step(dt), 0.04, 1.0);
          sum += v;
          const C = 2 * Math.PI * radii[i];
          ringEls[i].setAttribute('stroke-dashoffset', (C * (1 - v)).toFixed(2));
          ringEls[i].style.filter = 'drop-shadow(0 0 ' + (7 * glowAmt).toFixed(1) + 'px ' + glows[i] + ')';
        }
        pctEl.textContent = String(Math.round((sum / 3) * 100));
      });
    `,
  },

  // 268. Scrubbable Sparkline Metric Card
  {
    slug: 'motion-sparkline-scrub-card',
    section: 'motion',
    group: 'dataviz',
    titleZh: '迷你折线图游标卡片',
    titleEn: 'Scrubbable Sparkline Metric Card',
    summaryZh: '极简白瓷速度指标卡，支持横向拖拽双色迷你曲线游标实时锁定精确日期与增速。',
    summaryEn: 'Porcelain Velocity metric card with dual-tone scrubbable sparkline, date readout & delta pill.',
    tags: ['卡片', '微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '曲线主色', labelEn: 'Line Color', type: 'color', defaultValue: '#2563eb' },
      { key: 'strokeWidth', labelZh: '线宽', labelEn: 'Stroke Width', type: 'range', defaultValue: 2.1, min: 1.5, max: 3.4, step: 0.2, unit: 'px' },
      { key: 'fillArea', labelZh: '柔光面积', labelEn: 'Area Fill', type: 'toggle', defaultValue: true },
    ],
    html: `
      <div class="spk-card" id="spkCard">
        <div class="spk-head">
          <div>
            <div class="spk-label">Velocity</div>
            <div class="spk-val-row tabular"><span id="spkVal">83.5</span><span class="spk-sym">%</span></div>
          </div>
          <div class="spk-right">
            <div class="spk-time" id="spkTime">May 08</div>
            <div class="spk-delta tabular" id="spkDelta">↗ +6.1%</div>
          </div>
        </div>
        <div class="spk-plot" id="spkPlot">
          <svg viewBox="0 0 330 116" class="spk-svg" preserveAspectRatio="none">
            <defs>
              <linearGradient id="spkGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" id="spkTop" stop-color="#2563eb" stop-opacity="0.18"/>
                <stop offset="100%" id="spkBot" stop-color="#2563eb" stop-opacity="0"/>
              </linearGradient>
              <clipPath id="spkClipLeft">
                <rect id="spkClipRect" x="0" y="0" width="140" height="116"/>
              </clipPath>
            </defs>
            <path id="spkBgLine" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
            <g clip-path="url(#spkClipLeft)">
              <path id="spkArea" fill="url(#spkGrad)"/>
              <path id="spkLine" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
            </g>
            <line id="spkCursor" y1="12" y2="108" stroke-width="1.2" stroke-dasharray="2.5 2.5"/>
            <circle id="spkFoot" cy="108" r="2.2"/>
            <circle id="spkGlow" r="9.5" opacity="0.22"/>
            <circle id="spkDot" r="4.4" stroke-width="2.4"/>
          </svg>
        </div>
      </div>
    `,
    css: `
      .spk-card {
        width: min(404px, calc(100% - 26px));
        padding: 20px 22px 16px;
        border-radius: 20px;
        background: #ffffff;
        border: 1px solid rgba(15, 23, 42, 0.06);
        box-shadow: 0 18px 42px rgba(15, 23, 42, 0.075), 0 3px 10px rgba(15, 23, 42, 0.03);
        user-select: none;
      }
      [data-theme="dark"] .spk-card {
        background: #12151e;
        border-color: rgba(255, 255, 255, 0.08);
        box-shadow: 0 22px 48px rgba(0, 0, 0, 0.46);
      }
      .spk-head {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        margin-bottom: 14px;
      }
      .spk-label {
        font-size: 11px;
        font-weight: 600;
        color: #94a3b8;
      }
      .spk-val-row {
        display: inline-flex;
        align-items: baseline;
        gap: 2px;
        margin-top: 2px;
        color: #0f172a;
      }
      [data-theme="dark"] .spk-val-row { color: #f8fafc; }
      #spkVal {
        font-size: 28px;
        font-weight: 700;
        letter-spacing: -0.03em;
        line-height: 1.05;
      }
      .spk-sym {
        font-size: 14px;
        font-weight: 600;
        color: #94a3b8;
      }
      .spk-right {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: 5px;
      }
      .spk-time {
        font-size: 9.5px;
        font-weight: 600;
        color: #94a3b8;
      }
      .spk-delta {
        font-size: 10px;
        font-weight: 700;
        padding: 3px 8px;
        border-radius: 999px;
        background: #eff6ff;
        border: 1px solid rgba(37, 99, 235, 0.14);
        color: #2563eb;
      }
      [data-theme="dark"] .spk-delta {
        background: rgba(56, 189, 248, 0.16);
        border-color: rgba(56, 189, 248, 0.28);
        color: #38bdf8;
      }
      .spk-plot {
        height: 94px;
        cursor: ew-resize;
        touch-action: none;
      }
      .spk-svg {
        width: 100%;
        height: 100%;
        display: block;
        overflow: visible;
      }
      #spkBgLine { stroke: rgba(148, 163, 184, 0.36); }
      #spkCursor { stroke: rgba(37, 99, 235, 0.35); }
      #spkDot { fill: #ffffff; }
      [data-theme="dark"] #spkDot { fill: #12151e; }
    `,
    js: `
      const card = document.getElementById('spkCard');
      const plot = document.getElementById('spkPlot');
      const bgLineEl = document.getElementById('spkBgLine');
      const areaEl = document.getElementById('spkArea');
      const lineEl = document.getElementById('spkLine');
      const clipRect = document.getElementById('spkClipRect');
      const cursorEl = document.getElementById('spkCursor');
      const footEl = document.getElementById('spkFoot');
      const glowEl = document.getElementById('spkGlow');
      const dotEl = document.getElementById('spkDot');
      const valEl = document.getElementById('spkVal');
      const deltaEl = document.getElementById('spkDelta');
      const timeEl = document.getElementById('spkTime');
      const topStop = document.getElementById('spkTop');
      const botStop = document.getElementById('spkBot');

      const series = [
        79.2, 81.4, 80.1, 83.5, 82.8, 86.2, 91.5, 94.2, 93.1, 91.2, 92.4, 91.4, 90.6
      ];
      const minV = 74, maxV = 98;
      const W = 330, H = 116;

      const pts = series.map((v, i) => ({
        x: (i / (series.length - 1)) * W,
        y: 102 - ((v - minV) / (maxV - minV)) * 86
      }));

      let pathD = 'M ' + pts[0].x.toFixed(1) + ' ' + pts[0].y.toFixed(1);
      for (let i = 0; i < pts.length - 1; i++) {
        const p0 = pts[Math.max(0, i - 1)];
        const p1 = pts[i];
        const p2 = pts[i + 1];
        const p3 = pts[Math.min(pts.length - 1, i + 2)];
        const cp1x = p1.x + (p2.x - p0.x) * 0.18;
        const cp1y = p1.y + (p2.y - p0.y) * 0.18;
        const cp2x = p2.x - (p3.x - p1.x) * 0.18;
        const cp2y = p2.y - (p3.y - p1.y) * 0.18;
        pathD += ' C ' + cp1x.toFixed(1) + ' ' + cp1y.toFixed(1) + ', ' + cp2x.toFixed(1) + ' ' + cp2y.toFixed(1) + ', ' + p2.x.toFixed(1) + ' ' + p2.y.toFixed(1);
      }
      bgLineEl.setAttribute('d', pathD);
      lineEl.setAttribute('d', pathD);
      areaEl.setAttribute('d', pathD + ' L ' + W + ' ' + H + ' L 0 ' + H + ' Z');

      const idle = FORMA.createIdleController(card, 2000);
      const uSpring = new FORMA.Spring(0.3, { stiffness: 200, damping: 24 });

      function scrub(e) {
        const r = plot.getBoundingClientRect();
        uSpring.set(FORMA.clamp((e.clientX - r.left) / Math.max(1, r.width), 0.04, 0.96));
      }
      card.addEventListener('pointerdown', (e) => { idle.markInput(); scrub(e); });
      card.addEventListener('pointermove', (e) => {
        if (e.buttons > 0 || e.pointerType === 'mouse') { idle.markInput(); scrub(e); }
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          uSpring.set(0.56 + 0.34 * Math.sin(elapsed * 0.95 - 1.25));
        }
        const accent = String(FORMA.params.accent || '#2563eb');
        const sw = Number(FORMA.params.strokeWidth) || 2.1;
        const fillArea = FORMA.params.fillArea !== false;

        bgLineEl.setAttribute('stroke-width', String(Math.max(1.4, sw - 0.5)));
        lineEl.setAttribute('stroke', accent);
        lineEl.setAttribute('stroke-width', String(sw));
        dotEl.setAttribute('stroke', accent);
        glowEl.setAttribute('fill', accent);
        footEl.setAttribute('fill', accent);
        topStop.setAttribute('stop-color', accent);
        botStop.setAttribute('stop-color', accent);
        areaEl.style.opacity = fillArea ? '1' : '0';

        const u = FORMA.clamp(uSpring.step(dt), 0.02, 0.98);
        const fIdx = u * (series.length - 1);
        const i0 = Math.floor(fIdx);
        const i1 = Math.min(series.length - 1, i0 + 1);
        const frac = fIdx - i0;
        const sf = frac * frac * (3 - 2 * frac);
        const val = FORMA.lerp(series[i0], series[i1], sf);
        const px = u * W;
        const py = 102 - ((val - minV) / (maxV - minV)) * 86;

        clipRect.setAttribute('width', px.toFixed(1));
        cursorEl.setAttribute('x1', px.toFixed(1));
        cursorEl.setAttribute('x2', px.toFixed(1));
        cursorEl.setAttribute('y1', py.toFixed(1));
        footEl.setAttribute('cx', px.toFixed(1));
        dotEl.setAttribute('cx', px.toFixed(1));
        dotEl.setAttribute('cy', py.toFixed(1));
        glowEl.setAttribute('cx', px.toFixed(1));
        glowEl.setAttribute('cy', py.toFixed(1));

        valEl.textContent = val.toFixed(1);
        const delta = (val - 73.5) * 0.6;
        deltaEl.textContent = '↗ +' + delta.toFixed(1) + '%';
        deltaEl.style.color = accent;

        const day = Math.round(3 + u * 18);
        timeEl.textContent = 'May ' + String(day).padStart(2, '0');
      });
    `,
  },

  // 269. Interactive Multi-Segment Donut
  {
    slug: 'motion-progress-donut-tabs',
    section: 'motion',
    group: 'dataviz',
    titleZh: '多段环形占比交互卡',
    titleEn: 'Interactive Multi-Segment Donut',
    summaryZh: '深邃黑曜石三段蓝宝石占比环形卡，左侧发光环段与右侧玻璃胶囊分类标签实时弹簧联动。',
    summaryEn: 'Dark obsidian 3-segment sapphire donut synchronized with luminous glass category tab pills.',
    tags: ['暗黑质感', '微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'thickness', labelZh: '环宽', labelEn: 'Thickness', type: 'range', defaultValue: 13, min: 9, max: 18, step: 1, unit: 'px' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 200, min: 120, max: 320, step: 10 },
      { key: 'autoRotate', labelZh: '自动轮播焦点', labelEn: 'Auto Focus', type: 'toggle', defaultValue: true },
    ],
    html: `
      <div class="dnt-card" id="dntCard">
        <div class="dnt-viz">
          <svg viewBox="0 0 160 160" class="dnt-svg" id="dntSvg"></svg>
          <div class="dnt-center">
            <div class="dnt-pct tabular" id="dntPct">52%</div>
            <div class="dnt-cat" id="dntCat">OPTICS</div>
          </div>
        </div>
        <div class="dnt-tabs" id="dntTabs"></div>
      </div>
    `,
    css: `
      .dnt-card {
        width: min(408px, calc(100% - 26px));
        padding: 20px 22px;
        border-radius: 22px;
        background: linear-gradient(180deg, #121722 0%, #090c13 100%);
        border: 1px solid rgba(255, 255, 255, 0.09);
        box-shadow: 0 24px 54px rgba(0, 0, 0, 0.58), inset 0 1px 0 rgba(255, 255, 255, 0.08);
        display: grid;
        grid-template-columns: 152px 1fr;
        gap: 18px;
        align-items: center;
        user-select: none;
      }
      [data-theme="light"] .dnt-card {
        background: linear-gradient(180deg, #1b2231 0%, #10141f 100%);
        box-shadow: 0 18px 40px rgba(15, 23, 42, 0.22);
      }
      .dnt-viz {
        position: relative;
        width: 152px;
        height: 152px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .dnt-svg {
        width: 100%;
        height: 100%;
        overflow: visible;
      }
      .dnt-center {
        position: absolute;
        text-align: center;
        pointer-events: none;
      }
      .dnt-pct {
        font-size: 26px;
        font-weight: 700;
        letter-spacing: -0.03em;
        line-height: 1;
        color: #f8fafc;
      }
      .dnt-cat {
        margin-top: 4px;
        font-size: 8.5px;
        font-weight: 700;
        letter-spacing: 0.14em;
        color: #64748b;
      }
      .dnt-tabs {
        display: flex;
        flex-direction: column;
        gap: 7px;
      }
      .dnt-tab {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 9.5px 12px;
        border-radius: 11px;
        border: 1px solid transparent;
        background: transparent;
        color: #64748b;
        font-size: 11.5px;
        font-weight: 600;
        cursor: pointer;
        transition: all 180ms ease;
      }
      .dnt-tab.active {
        background: rgba(56, 189, 248, 0.11);
        border-color: rgba(56, 189, 248, 0.34);
        color: #f8fafc;
        box-shadow: 0 4px 16px rgba(14, 165, 233, 0.14);
      }
      .dnt-tab:hover:not(.active),
      .dnt-tab.is-hover:not(.active) {
        background: rgba(255, 255, 255, 0.05);
        border-color: rgba(255, 255, 255, 0.12);
        color: #cbd5e1;
      }
      .dnt-tab-l {
        display: inline-flex;
        align-items: center;
        gap: 8px;
      }
      .dnt-dot {
        width: 6px;
        height: 6px;
        border-radius: 50%;
      }
      .dnt-tab.active .dnt-tab-pct {
        color: #7dd3fc;
        font-weight: 700;
      }
    `,
    js: `
      const card = document.getElementById('dntCard');
      const svg = document.getElementById('dntSvg');
      const tabsWrap = document.getElementById('dntTabs');
      const pctEl = document.getElementById('dntPct');
      const catEl = document.getElementById('dntCat');

      const segs = [
        { name: 'Optics', pct: 52, color: '#38bdf8', glow: 'rgba(56,189,248,0.68)' },
        { name: 'Physics', pct: 31, color: '#60a5fa', glow: 'rgba(96,165,250,0.68)' },
        { name: 'Layout', pct: 17, color: '#94a3b8', glow: 'rgba(148,163,184,0.5)' }
      ];
      const R = 56;
      const C = 2 * Math.PI * R;
      const gap = 8;

      const idle = FORMA.createIdleController(card, 2200);
      let activeIdx = 2;
      let hoverIdx = -1;
      let timer = 0;

      const arcEls = [];
      const tabEls = [];
      const widthSprings = segs.map((_, i) => new FORMA.Spring(i === activeIdx ? 1 : 0, { stiffness: Number(FORMA.params.stiffness) || 200, damping: 20 }));
      const pctSpring = new FORMA.Spring(segs[activeIdx].pct, { stiffness: 180, damping: 22 });

      const ns = 'http://www.w3.org/2000/svg';
      // Base subtle recessed track
      const bgCircle = document.createElementNS(ns, 'circle');
      bgCircle.setAttribute('cx', '80');
      bgCircle.setAttribute('cy', '80');
      bgCircle.setAttribute('r', String(R));
      bgCircle.setAttribute('fill', 'none');
      bgCircle.setAttribute('stroke', 'rgba(148,163,184,0.1)');
      bgCircle.setAttribute('stroke-width', '12');
      svg.appendChild(bgCircle);

      let accumDeg = -90;
      segs.forEach((s, i) => {
        const len = Math.max(4, (s.pct / 100) * C - gap);
        const circle = document.createElementNS(ns, 'circle');
        circle.setAttribute('cx', '80');
        circle.setAttribute('cy', '80');
        circle.setAttribute('r', String(R));
        circle.setAttribute('fill', 'none');
        circle.setAttribute('stroke', s.color);
        circle.setAttribute('stroke-linecap', 'round');
        circle.setAttribute('stroke-dasharray', len.toFixed(2) + ' ' + C.toFixed(2));
        circle.setAttribute('transform', 'rotate(' + accumDeg.toFixed(2) + ' 80 80)');
        circle.style.cursor = 'pointer';
        svg.appendChild(circle);
        arcEls.push(circle);
        accumDeg += (s.pct / 100) * 360;

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'dnt-tab';
        btn.innerHTML = '<span class="dnt-tab-l"><span class="dnt-dot" style="background:' + s.color + '"></span>' + s.name + '</span><span class="dnt-tab-pct tabular">' + s.pct + '%</span>';
        tabsWrap.appendChild(btn);
        tabEls.push(btn);

        const pick = () => { idle.markInput(); selectSeg(i); };
        const enter = () => {
          idle.markInput();
          hoverIdx = i;
          selectSeg(i);
        };
        const leave = () => {
          if (hoverIdx === i) {
            hoverIdx = -1;
            tabEls.forEach((b) => b.classList.remove('is-hover'));
          }
        };
        btn.addEventListener('click', pick);
        btn.addEventListener('pointerenter', enter);
        btn.addEventListener('pointerleave', leave);
        circle.addEventListener('click', pick);
        circle.addEventListener('pointerenter', enter);
        circle.addEventListener('pointerleave', leave);
      });
      card.addEventListener('pointerleave', () => {
        hoverIdx = -1;
        tabEls.forEach((b) => b.classList.remove('is-hover'));
      });

      function selectSeg(i) {
        activeIdx = i;
        tabEls.forEach((b, k) => b.classList.toggle('active', k === i));
        segs.forEach((_, k) => widthSprings[k].set(k === i ? 1 : 0));
        pctSpring.set(segs[i].pct);
        catEl.textContent = segs[i].name.toUpperCase();
      }
      selectSeg(2);

      FORMA.onUpdate(({ params }) => {
        const k = Number(params.stiffness) || 200;
        widthSprings.forEach((s) => { s.stiffness = k; });
      });

      FORMA.createLoop(({ dt }) => {
        if (idle.idle && FORMA.params.autoRotate !== false) {
          timer += dt;
          if (timer > 1.25) {
            timer = 0;
            selectSeg((activeIdx + 1) % segs.length);
          }
        } else {
          timer = 0;
        }

        const baseW = (Number(FORMA.params.thickness) || 13) + 2;
        for (let i = 0; i < segs.length; i++) {
          const boost = FORMA.clamp(widthSprings[i].step(dt), -0.05, 1.2);
          const isHover = i === hoverIdx && i !== activeIdx;
          const sw = baseW - 2 + boost * 6.5 + (isHover ? 1.4 : 0);
          arcEls[i].setAttribute('stroke-width', sw.toFixed(2));
          arcEls[i].style.opacity = String(isHover ? Math.max(0.28 + boost * 0.72, 0.58) : (0.28 + boost * 0.72));
          arcEls[i].style.filter = boost > 0.3 ? ('drop-shadow(0 0 ' + (13 * boost).toFixed(1) + 'px ' + segs[i].glow + ')') : 'none';
        }

        pctEl.textContent = Math.round(pctSpring.step(dt)) + '%';
      });
    `,
  },

  // 270. Portfolio Holding Spark Row
  {
    slug: 'motion-portfolio-spark-row',
    section: 'motion',
    group: 'dataviz',
    titleZh: '资产持仓微型走势行',
    titleEn: 'Portfolio Holding Spark Row',
    summaryZh: '极简白瓷单行金融持仓微件（NVDA），配黑曜石徽标、双色游标迷你走势线与冰蓝涨跌胶囊。',
    summaryEn: 'Refined single-row porcelain fintech holding pill (NVDA) with scrubbable dual-tone sparkline & live delta.',
    tags: ['卡片', '微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'volatility', labelZh: '波动幅度', labelEn: 'Volatility', type: 'range', defaultValue: 1.0, min: 0.3, max: 2.0, step: 0.1 },
      { key: 'showDollar', labelZh: '金额涨跌显示', labelEn: 'Dollar Delta', type: 'toggle', defaultValue: false },
      { key: 'speed', labelZh: '游标速率', labelEn: 'Scrub Rate', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1 },
    ],
    html: `
      <div class="pf-row-card" id="pfCard">
        <div class="pf-icon">
          <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
            <path d="M3 12.5L7.2 8.2L10.2 10.6L15 5.5M15 5.5H11.5M15 5.5V9" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <div class="pf-id">
          <div class="pf-sym">NVDA</div>
          <div class="pf-name">NVIDIA CORP</div>
        </div>
        <div class="pf-spark" id="pfSpark">
          <svg viewBox="0 0 132 34" preserveAspectRatio="none">
            <defs>
              <linearGradient id="pfGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#2563eb" stop-opacity="0.18"/>
                <stop offset="100%" stop-color="#2563eb" stop-opacity="0"/>
              </linearGradient>
              <clipPath id="pfClip">
                <rect id="pfClipRect" x="0" y="0" width="76" height="34"/>
              </clipPath>
            </defs>
            <path id="pfBgPath" fill="none" stroke="rgba(148,163,184,0.42)" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
            <g clip-path="url(#pfClip)">
              <path id="pfArea" fill="url(#pfGrad)"/>
              <path id="pfPath" fill="none" stroke="#2563eb" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
            </g>
            <line id="pfRule" y1="6" y2="32" stroke="rgba(37,99,235,0.28)" stroke-width="1" stroke-dasharray="2 2"/>
            <circle id="pfHalo" r="6" fill="#2563eb" opacity="0.2"/>
            <circle id="pfDot" r="3" fill="#ffffff" stroke="#2563eb" stroke-width="1.9"/>
          </svg>
        </div>
        <div class="pf-right">
          <div class="pf-price tabular" id="pfPrice">$142.38</div>
          <div class="pf-delta tabular" id="pfDelta">+3.1%</div>
        </div>
      </div>
    `,
    css: `
      .pf-row-card {
        width: min(426px, calc(100% - 26px));
        height: 80px;
        padding: 0 19px 0 17px;
        border-radius: 19px;
        background: #ffffff;
        border: 1px solid rgba(15, 23, 42, 0.06);
        box-shadow: 0 16px 38px rgba(15, 23, 42, 0.075), 0 3px 10px rgba(15, 23, 42, 0.03);
        display: grid;
        grid-template-columns: 38px 88px 1fr 80px;
        align-items: center;
        gap: 12px;
        cursor: ew-resize;
        touch-action: none;
        user-select: none;
      }
      [data-theme="dark"] .pf-row-card {
        background: #12151e;
        border-color: rgba(255, 255, 255, 0.08);
        box-shadow: 0 22px 48px rgba(0, 0, 0, 0.46);
      }
      .pf-icon {
        width: 36px;
        height: 36px;
        border-radius: 50%;
        background: #0f172a;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 4px 10px rgba(15, 23, 42, 0.22);
      }
      [data-theme="dark"] .pf-icon {
        background: #1f2738;
        border: 1px solid rgba(255, 255, 255, 0.1);
      }
      .pf-sym {
        font-size: 13.5px;
        font-weight: 750;
        color: #0f172a;
        letter-spacing: -0.01em;
      }
      [data-theme="dark"] .pf-sym { color: #f8fafc; }
      .pf-name {
        font-size: 8.5px;
        font-weight: 600;
        letter-spacing: 0.04em;
        color: #94a3b8;
        margin-top: 2px;
      }
      .pf-spark {
        width: 100%;
        height: 38px;
      }
      .pf-spark svg {
        width: 100%;
        height: 100%;
        display: block;
        overflow: visible;
      }
      [data-theme="dark"] #pfDot { fill: #12151e; }
      .pf-right {
        text-align: right;
      }
      .pf-price {
        font-size: 14px;
        font-weight: 750;
        color: #0f172a;
      }
      [data-theme="dark"] .pf-price { color: #f8fafc; }
      .pf-delta {
        margin-top: 4px;
        display: inline-block;
        font-size: 10.5px;
        font-weight: 700;
        padding: 2.5px 8px;
        border-radius: 999px;
        background: #eff6ff;
        border: 1px solid rgba(37, 99, 235, 0.14);
        color: #2563eb;
      }
      [data-theme="dark"] .pf-delta {
        background: rgba(56, 189, 248, 0.16);
        border-color: rgba(56, 189, 248, 0.28);
        color: #38bdf8;
      }
    `,
    js: `
      const card = document.getElementById('pfCard');
      const spark = document.getElementById('pfSpark');
      const bgPath = document.getElementById('pfBgPath');
      const pathEl = document.getElementById('pfPath');
      const areaEl = document.getElementById('pfArea');
      const clipRect = document.getElementById('pfClipRect');
      const ruleEl = document.getElementById('pfRule');
      const haloEl = document.getElementById('pfHalo');
      const dotEl = document.getElementById('pfDot');
      const priceEl = document.getElementById('pfPrice');
      const deltaEl = document.getElementById('pfDelta');

      const baseSeries = [138.2, 138.9, 138.4, 139.2, 138.7, 139.9, 140.5, 139.8, 140.9, 141.8, 141.2, 142.4, 141.9, 142.2, 142.8, 142.3, 142.6, 142.9];
      const openPrice = 138.05;
      const W = 132, H = 34;

      let dollarMode = Boolean(FORMA.params.showDollar);
      const idle = FORMA.createIdleController(card, 2000);
      const uSpring = new FORMA.Spring(0.42, { stiffness: 220, damping: 24 });

      function scrub(e) {
        const r = card.getBoundingClientRect();
        uSpring.set(FORMA.clamp((e.clientX - r.left - r.width * 0.28) / Math.max(1, r.width * 0.5), 0.06, 0.94));
      }

      card.addEventListener('pointerdown', (e) => { idle.markInput(); scrub(e); });
      card.addEventListener('pointermove', (e) => {
        if (e.buttons > 0 || e.pointerType === 'mouse') { idle.markInput(); scrub(e); }
      });
      card.addEventListener('click', () => {
        idle.markInput();
        dollarMode = !dollarMode;
      });

      FORMA.onUpdate(({ params }) => {
        dollarMode = Boolean(params.showDollar);
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const vol = Number(FORMA.params.volatility) || 1.0;
        const spd = Number(FORMA.params.speed) || 1.0;
        if (idle.idle) {
          uSpring.set(0.56 + 0.34 * Math.sin(elapsed * 0.95 * spd - 0.8));
        }

        const series = baseSeries.map((v, i) => openPrice + (v - openPrice) * vol + Math.sin(elapsed * 0.9 + i * 0.6) * 0.14 * vol);
        let minP = Infinity, maxP = -Infinity;
        for (let i = 0; i < series.length; i++) {
          if (series[i] < minP) minP = series[i];
          if (series[i] > maxP) maxP = series[i];
        }
        const span = Math.max(0.5, maxP - minP);

        const pts = series.map((v, i) => ({
          x: (i / (series.length - 1)) * W,
          y: 28 - ((v - minP) / span) * 22
        }));
        let d = 'M ' + pts[0].x.toFixed(1) + ' ' + pts[0].y.toFixed(1);
        for (let i = 1; i < pts.length; i++) {
          const mx = (pts[i - 1].x + pts[i].x) * 0.5;
          const my = (pts[i - 1].y + pts[i].y) * 0.5;
          d += ' Q ' + pts[i - 1].x.toFixed(1) + ' ' + pts[i - 1].y.toFixed(1) + ', ' + mx.toFixed(1) + ' ' + my.toFixed(1);
        }
        d += ' L ' + pts[pts.length - 1].x.toFixed(1) + ' ' + pts[pts.length - 1].y.toFixed(1);

        bgPath.setAttribute('d', d);
        pathEl.setAttribute('d', d);
        areaEl.setAttribute('d', d + ' L ' + W + ' ' + H + ' L 0 ' + H + ' Z');

        const u = FORMA.clamp(uSpring.step(dt), 0.04, 0.96);
        const fIdx = u * (series.length - 1);
        const i0 = Math.floor(fIdx);
        const i1 = Math.min(series.length - 1, i0 + 1);
        const p = FORMA.lerp(series[i0], series[i1], fIdx - i0);
        const px = u * W;
        const py = 28 - ((p - minP) / span) * 22;

        clipRect.setAttribute('width', px.toFixed(1));
        ruleEl.setAttribute('x1', px.toFixed(1));
        ruleEl.setAttribute('x2', px.toFixed(1));
        ruleEl.setAttribute('y1', py.toFixed(1));
        dotEl.setAttribute('cx', px.toFixed(1));
        dotEl.setAttribute('cy', py.toFixed(1));
        haloEl.setAttribute('cx', px.toFixed(1));
        haloEl.setAttribute('cy', py.toFixed(1));

        const diff = p - openPrice;
        const pct = (diff / openPrice) * 100;
        priceEl.textContent = '$' + p.toFixed(2);
        deltaEl.textContent = dollarMode
          ? ('+$' + Math.abs(diff).toFixed(2))
          : ('+' + Math.max(0.1, pct).toFixed(1) + '%');
      });
    `,
  },

  // 271. Live Order Book Depth Bars
  {
    slug: 'motion-order-book-depth',
    section: 'motion',
    group: 'dataviz',
    titleZh: '盘口买卖深度条微件',
    titleEn: 'Live Order Book Depth Bars',
    summaryZh: '黑曜石交易盘口深度微件，采用铂金灰卖盘与蓝宝石买盘横向流动性条及居中价差胶囊。',
    summaryEn: 'Obsidian order book widget with silver ask & sapphire bid depth bars flanking a centered spread pill.',
    tags: ['暗黑质感', '微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'volatility', labelZh: '流动性波动', labelEn: 'Volatility', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.0, step: 0.1 },
      { key: 'depthScale', labelZh: '深度条缩放', labelEn: 'Depth Scale', type: 'range', defaultValue: 1.0, min: 0.6, max: 1.4, step: 0.1 },
      { key: 'damping', labelZh: '弹簧阻尼', labelEn: 'Damping', type: 'range', defaultValue: 20, min: 12, max: 30, step: 1 },
    ],
    html: `
      <div class="ob-card" id="obCard">
        <div class="ob-head mono">
          <span>PRICE</span>
          <span>SIZE</span>
          <span>TOTAL</span>
        </div>
        <div class="ob-side" id="obAsks"></div>
        <div class="ob-mid">
          <span class="ob-line"></span>
          <span class="ob-spread mono"><i class="ob-dot"></i>SPREAD <strong id="obSpread">0.02%</strong></span>
          <span class="ob-line"></span>
        </div>
        <div class="ob-side" id="obBids"></div>
      </div>
    `,
    css: `
      .ob-card {
        width: min(418px, calc(100% - 26px));
        padding: 16px 18px 16px;
        border-radius: 20px;
        background: linear-gradient(180deg, #121722 0%, #080b12 100%);
        border: 1px solid rgba(255, 255, 255, 0.09);
        box-shadow: 0 24px 54px rgba(0, 0, 0, 0.58), inset 0 1px 0 rgba(255, 255, 255, 0.08);
        user-select: none;
      }
      [data-theme="light"] .ob-card {
        background: linear-gradient(180deg, #1b2231 0%, #10141f 100%);
        box-shadow: 0 18px 40px rgba(15, 23, 42, 0.22);
      }
      .ob-head {
        display: grid;
        grid-template-columns: 1fr 1fr 1fr;
        font-size: 8.5px;
        font-weight: 700;
        letter-spacing: 0.1em;
        color: rgba(148, 163, 184, 0.55);
        padding: 0 8px 8px;
      }
      .ob-head span:nth-child(2) { text-align: center; }
      .ob-head span:nth-child(3) { text-align: right; }
      .ob-side {
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      .ob-row {
        position: relative;
        display: grid;
        grid-template-columns: 1fr 1fr 1fr;
        align-items: center;
        padding: 5.5px 8px;
        border-radius: 6px;
        overflow: hidden;
        font-size: 10.5px;
        cursor: pointer;
      }
      .ob-depth {
        position: absolute;
        top: 1px;
        bottom: 1px;
        right: 0;
        width: 72%;
        border-radius: 5px;
        transform-origin: right center;
        pointer-events: none;
        will-change: transform;
      }
      .ob-row.ask .ob-depth {
        background: linear-gradient(270deg, rgba(148, 163, 184, 0.24) 0%, rgba(148, 163, 184, 0.07) 100%);
        border-left: 1.5px solid rgba(203, 213, 225, 0.45);
      }
      .ob-row.bid .ob-depth {
        background: linear-gradient(270deg, rgba(56, 189, 248, 0.34) 0%, rgba(37, 99, 235, 0.12) 100%);
        border-left: 1.5px solid rgba(56, 189, 248, 0.72);
      }
      .ob-row span {
        position: relative;
        z-index: 1;
      }
      .ob-row.ask .ob-p { color: #cbd5e1; font-weight: 600; }
      .ob-row.bid .ob-p { color: #38bdf8; font-weight: 650; }
      .ob-sz { text-align: center; color: #94a3b8; font-weight: 500; }
      .ob-tot { text-align: right; color: #e2e8f0; font-weight: 600; }
      .ob-mid {
        margin: 10px 0;
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .ob-line {
        flex: 1;
        height: 1px;
        background: rgba(148, 163, 184, 0.12);
      }
      .ob-spread {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 3px 10px;
        border-radius: 999px;
        background: rgba(15, 23, 42, 0.8);
        border: 1px solid rgba(148, 163, 184, 0.16);
        font-size: 8.5px;
        letter-spacing: 0.08em;
        color: #64748b;
      }
      .ob-spread strong {
        color: #e2e8f0;
        font-weight: 700;
      }
      .ob-dot {
        width: 4.5px;
        height: 4.5px;
        border-radius: 50%;
        background: #38bdf8;
        box-shadow: 0 0 6px #38bdf8;
        display: inline-block;
      }
    `,
    js: `
      const card = document.getElementById('obCard');
      const asksWrap = document.getElementById('obAsks');
      const bidsWrap = document.getElementById('obBids');
      const spreadEl = document.getElementById('obSpread');

      const LEVELS = 4;
      const askPrices = [142.86, 142.85, 142.84, 142.83];
      const bidPrices = [142.80, 142.79, 142.78, 142.77];
      let tickAccum = 0;
      const idle = FORMA.createIdleController(card, 2000);

      function makeSide(wrap, type, initSizes, prices) {
        const rows = [];
        for (let i = 0; i < LEVELS; i++) {
          const el = document.createElement('div');
          el.className = 'ob-row ' + type + ' mono';
          el.innerHTML = '<div class="ob-depth"></div><span class="ob-p">' + prices[i].toFixed(2) + '</span><span class="ob-sz">0</span><span class="ob-tot">0</span>';
          wrap.appendChild(el);
          el.addEventListener('click', () => {
            idle.markInput();
            rows[i].size = Math.min(4.8, rows[i].size + 1.4);
            rows[i].spring.impulse(1.6);
          });
          rows.push({
            el,
            depth: el.querySelector('.ob-depth'),
            szEl: el.querySelector('.ob-sz'),
            totEl: el.querySelector('.ob-tot'),
            size: initSizes[i],
            base: initSizes[i],
            spring: new FORMA.Spring(0.45, { stiffness: 210, damping: Number(FORMA.params.damping) || 20 })
          });
        }
        return rows;
      }

      const asks = makeSide(asksWrap, 'ask', [3.20, 2.25, 2.02, 1.41], askPrices);
      const bids = makeSide(bidsWrap, 'bid', [1.75, 2.00, 2.62, 2.91], bidPrices);

      FORMA.onUpdate(({ params }) => {
        const d = Number(params.damping) || 20;
        asks.forEach((r) => { r.spring.damping = d; });
        bids.forEach((r) => { r.spring.damping = d; });
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const vol = Number(FORMA.params.volatility) || 1.0;
        const scale = Number(FORMA.params.depthScale) || 1.0;

        tickAccum += dt;
        if (tickAccum >= 0.48) {
          tickAccum = 0;
          asks.forEach((r, i) => {
            const target = r.base + Math.sin(elapsed * (1.1 + i * 0.35) + i * 1.3) * 0.42 * vol;
            r.size = FORMA.clamp(FORMA.lerp(r.size, target, 0.45), 0.85, 4.6);
          });
          bids.forEach((r, i) => {
            const target = r.base + Math.cos(elapsed * (1.0 + i * 0.4) + i * 1.1) * 0.45 * vol;
            r.size = FORMA.clamp(FORMA.lerp(r.size, target, 0.45), 0.85, 4.8);
          });
        }

        let askCum = 0;
        const askTotals = new Array(LEVELS);
        for (let i = LEVELS - 1; i >= 0; i--) {
          askCum += asks[i].size;
          askTotals[i] = askCum;
        }
        let bidCum = 0;
        const bidTotals = new Array(LEVELS);
        for (let i = 0; i < LEVELS; i++) {
          bidCum += bids[i].size;
          bidTotals[i] = bidCum;
        }
        const maxCum = Math.max(askCum, bidCum, 1);

        const spreadPct = 0.02 + Math.abs(Math.sin(elapsed * 0.9)) * 0.005;
        spreadEl.textContent = spreadPct.toFixed(2) + '%';

        for (let i = 0; i < LEVELS; i++) {
          const a = asks[i];
          a.spring.set(FORMA.clamp((askTotals[i] / maxCum) * scale, 0.1, 1));
          const aw = FORMA.clamp(a.spring.step(dt), 0.08, 1);
          a.depth.style.transform = 'scaleX(' + aw.toFixed(4) + ')';
          a.szEl.textContent = a.size.toFixed(2);
          a.totEl.textContent = askTotals[i].toFixed(2);

          const b = bids[i];
          b.spring.set(FORMA.clamp((bidTotals[i] / maxCum) * scale, 0.1, 1));
          const bw = FORMA.clamp(b.spring.step(dt), 0.08, 1);
          b.depth.style.transform = 'scaleX(' + bw.toFixed(4) + ')';
          b.szEl.textContent = b.size.toFixed(2);
          b.totEl.textContent = bidTotals[i].toFixed(2);
        }
      });
    `,
  },
];
