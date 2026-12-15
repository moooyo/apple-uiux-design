import type { ComponentItem } from '../../engine/types';

export const MOTION_GROUP_10: ComponentItem[] = [
  // 245. Precision Semi-Arc Tachometer
  {
    slug: 'motion-arc-tachometer',
    section: 'motion',
    group: 'dataviz',
    titleZh: '半圆精工弧形表',
    titleEn: 'Precision Semi-Arc Tachometer',
    summaryZh: '半圆形精工仪器刻度表盘，带高光刻度、阻尼扫针与等宽遥测读数。',
    summaryEn: 'Semi-circular precision instrument dial with illuminated ticks, sweeping needle & tabular readout.',
    tags: ['暗黑质感', '弹簧动画', '光学材质'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '主色', labelEn: 'Accent', type: 'color', defaultValue: '#38bdf8' },
      { key: 'redline', labelZh: '红线阈值', labelEn: 'Redline %', type: 'range', defaultValue: 80, min: 65, max: 95, step: 1, unit: '%' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 210, min: 110, max: 360, step: 10 },
    ],
    html: `
      <div class="tacho-shell" id="tachoShell">
        <canvas id="tachoCanvas"></canvas>
        <div class="tacho-center">
          <div class="tacho-kicker">TELEMETRY · RPM</div>
          <div class="tacho-val tabular" id="tachoVal">4,820</div>
          <div class="tacho-sub"><span class="tacho-dot" id="tachoDot"></span><span id="tachoPct" class="tabular">60.3%</span> · <span id="tachoZone">NOMINAL</span></div>
        </div>
        <div class="tacho-hint">Drag or hover dial to rev</div>
      </div>
    `,
    css: `
      .tacho-shell {
        position: relative;
        width: min(440px, calc(100% - 28px));
        height: min(276px, calc(100% - 24px));
        border-radius: 24px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 22px 48px rgba(0, 0, 0, 0.24), inset 0 1px 0 rgba(255, 255, 255, 0.08);
        overflow: hidden;
        cursor: ew-resize;
        touch-action: none;
      }
      [data-theme="light"] .tacho-shell {
        box-shadow: 0 16px 38px rgba(15, 23, 42, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.9);
      }
      #tachoCanvas {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        display: block;
      }
      .tacho-center {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 36px;
        text-align: center;
        pointer-events: none;
      }
      .tacho-kicker {
        font-size: 10px;
        font-weight: 600;
        letter-spacing: 0.14em;
        color: var(--ink-3);
        margin-bottom: 4px;
      }
      .tacho-val {
        font-size: 40px;
        line-height: 1;
        font-weight: 650;
        letter-spacing: -0.03em;
        color: var(--ink);
      }
      .tacho-sub {
        margin-top: 8px;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 3px 10px;
        border-radius: 999px;
        background: var(--card-surface);
        border: 1px solid var(--line);
        font-size: 11px;
        font-weight: 600;
        color: var(--ink-2);
      }
      .tacho-dot {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: var(--accent);
        box-shadow: 0 0 8px var(--accent);
      }
      .tacho-hint {
        position: absolute;
        bottom: 10px;
        left: 0;
        right: 0;
        text-align: center;
        font-size: 10px;
        color: var(--ink-3);
        letter-spacing: 0.02em;
        pointer-events: none;
      }
    `,
    js: `
      const shell = document.getElementById('tachoShell');
      const canvas = document.getElementById('tachoCanvas');
      const ctx = canvas.getContext('2d');
      const valEl = document.getElementById('tachoVal');
      const pctEl = document.getElementById('tachoPct');
      const zoneEl = document.getElementById('tachoZone');
      const dotEl = document.getElementById('tachoDot');

      const idle = FORMA.createIdleController(shell, 2200);
      const spring = new FORMA.Spring(0.54, { stiffness: Number(FORMA.params.stiffness) || 210, damping: 22 });
      let pointerRatio = 0.54;
      let dragging = false;
      let w = 0, h = 0, dpr = 1;

      function syncSize() {
        const r = shell.getBoundingClientRect();
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        if (Math.round(r.width) !== w || Math.round(r.height) !== h) {
          w = Math.max(1, Math.round(r.width));
          h = Math.max(1, Math.round(r.height));
          canvas.width = Math.round(w * dpr);
          canvas.height = Math.round(h * dpr);
        }
      }

      function updateFromEvent(e) {
        const r = shell.getBoundingClientRect();
        const nx = FORMA.clamp((e.clientX - r.left - 34) / Math.max(1, r.width - 68), 0, 1);
        pointerRatio = nx;
        spring.set(pointerRatio);
      }

      shell.addEventListener('pointerdown', (e) => {
        dragging = true;
        idle.markInput();
        updateFromEvent(e);
      });
      shell.addEventListener('pointermove', (e) => {
        if (dragging || e.pointerType === 'mouse') {
          idle.markInput();
          updateFromEvent(e);
        }
      });
      window.addEventListener('pointerup', () => { dragging = false; });
      shell.addEventListener('click', (e) => {
        idle.markInput();
        updateFromEvent(e);
        spring.impulse(0.6);
      });

      FORMA.onUpdate(({ params }) => {
        spring.stiffness = Number(params.stiffness) || 210;
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        syncSize();
        if (idle.idle) {
          const wave = 0.52 + 0.34 * Math.sin(elapsed * 1.15) + 0.1 * Math.sin(elapsed * 2.7 + 0.8);
          spring.set(FORMA.clamp(wave, 0.08, 0.96));
        }
        const ratio = FORMA.clamp(spring.step(dt), 0, 1.03);
        const displayRatio = FORMA.clamp(ratio, 0, 1);
        const redline = (Number(FORMA.params.redline) || 80) / 100;
        const accent = String(FORMA.params.accent || '#38bdf8');
        const dark = FORMA.theme === 'dark';
        const isRed = displayRatio >= redline;
        const activeColor = isRed ? (dark ? '#ff453a' : '#ff3b30') : accent;

        const rpm = Math.round(displayRatio * 8000);
        valEl.textContent = rpm.toLocaleString('en-US');
        pctEl.textContent = (displayRatio * 100).toFixed(1) + '%';
        zoneEl.textContent = isRed ? 'REDLINE' : displayRatio > 0.6 ? 'BOOST' : 'NOMINAL';
        dotEl.style.background = activeColor;
        dotEl.style.boxShadow = '0 0 8px ' + activeColor;

        ctx.save();
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, w, h);

        const cx = w * 0.5;
        const cy = h * 0.78;
        const radius = Math.min(w * 0.4, h * 0.66);
        const startA = Math.PI * 0.92;
        const endA = Math.PI * 2.08;
        const span = endA - startA;

        // Subtle radial ambient glow
        const amb = ctx.createRadialGradient(cx, cy - radius * 0.25, 10, cx, cy - radius * 0.1, radius * 1.15);
        amb.addColorStop(0, isRed ? 'rgba(255,69,58,0.14)' : (dark ? 'rgba(56,189,248,0.12)' : 'rgba(0,122,255,0.08)'));
        amb.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = amb;
        ctx.fillRect(0, 0, w, h);

        // Background track arc
        ctx.beginPath();
        ctx.arc(cx, cy, radius, startA, endA);
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)';
        ctx.lineWidth = 10;
        ctx.lineCap = 'round';
        ctx.stroke();

        // Redline zone subtle arc
        ctx.beginPath();
        ctx.arc(cx, cy, radius, startA + span * redline, endA);
        ctx.strokeStyle = dark ? 'rgba(255,69,58,0.22)' : 'rgba(255,59,48,0.2)';
        ctx.lineWidth = 10;
        ctx.lineCap = 'round';
        ctx.stroke();

        // Illuminated value arc
        const valEnd = startA + span * displayRatio;
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, radius, startA, Math.max(startA + 0.01, valEnd));
        ctx.strokeStyle = activeColor;
        ctx.lineWidth = 10;
        ctx.lineCap = 'round';
        ctx.shadowColor = activeColor;
        ctx.shadowBlur = dark ? 14 : 8;
        ctx.stroke();
        ctx.restore();

        // 49 precision ticks
        const totalTicks = 48;
        for (let i = 0; i <= totalTicks; i++) {
          const t = i / totalTicks;
          const a = startA + span * t;
          const isMajor = i % 6 === 0;
          const innerR = radius - (isMajor ? 22 : 15);
          const outerR = radius - 8;
          const lit = t <= displayRatio + 0.005;
          const redTick = t >= redline;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(a) * innerR, cy + Math.sin(a) * innerR);
          ctx.lineTo(cx + Math.cos(a) * outerR, cy + Math.sin(a) * outerR);
          ctx.lineWidth = isMajor ? 2 : 1.1;
          ctx.lineCap = 'round';
          if (lit) {
            ctx.strokeStyle = redTick ? (dark ? '#ff453a' : '#ff3b30') : activeColor;
          } else {
            ctx.strokeStyle = redTick
              ? (dark ? 'rgba(255,69,58,0.35)' : 'rgba(255,59,48,0.35)')
              : (dark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.18)');
          }
          ctx.stroke();
        }

        // Precision sweeping needle
        const needleA = startA + span * ratio;
        const tipR = radius - 2;
        const tailR = 24;
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(needleA + Math.PI) * tailR, cy + Math.sin(needleA + Math.PI) * tailR);
        ctx.lineTo(cx + Math.cos(needleA) * tipR, cy + Math.sin(needleA) * tipR);
        ctx.strokeStyle = dark ? '#ffffff' : '#111111';
        ctx.lineWidth = 2.6;
        ctx.lineCap = 'round';
        ctx.shadowColor = activeColor;
        ctx.shadowBlur = 10;
        ctx.stroke();
        ctx.restore();

        // Pivot cap
        ctx.beginPath();
        ctx.arc(cx, cy, 7.5, 0, Math.PI * 2);
        ctx.fillStyle = dark ? '#1f1f24' : '#ffffff';
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = activeColor;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(cx, cy, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = dark ? '#ffffff' : '#111111';
        ctx.fill();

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
    summaryZh: '48 条放射状频谱能量柱围绕实时中心遥测读数平滑律动共振。',
    summaryEn: '48 radial bars pulsing smoothly around a live central telemetry number.',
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
        <div class="spec-center">
          <div class="spec-label">RESONANCE</div>
          <div class="spec-readout tabular" id="specVal">64.2</div>
          <div class="spec-unit mono" id="specHz">dB · 440 Hz</div>
        </div>
      </div>
    `,
    css: `
      .spec-stage {
        position: relative;
        width: min(360px, calc(100% - 28px));
        height: min(290px, calc(100% - 24px));
        border-radius: 26px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 22px 48px rgba(0, 0, 0, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.08);
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        cursor: pointer;
      }
      [data-theme="light"] .spec-stage {
        box-shadow: 0 16px 36px rgba(15, 23, 42, 0.08);
      }
      #specCanvas {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        display: block;
      }
      .spec-center {
        position: relative;
        text-align: center;
        pointer-events: none;
      }
      .spec-label {
        font-size: 9px;
        font-weight: 700;
        letter-spacing: 0.16em;
        color: var(--ink-3);
      }
      .spec-readout {
        font-size: 32px;
        font-weight: 650;
        letter-spacing: -0.03em;
        line-height: 1.1;
        margin-top: 2px;
        color: var(--ink);
      }
      .spec-unit {
        margin-top: 3px;
        font-size: 10px;
        color: var(--ink-2);
      }
    `,
    js: `
      const box = document.getElementById('specStage');
      const canvas = document.getElementById('specCanvas');
      const ctx = canvas.getContext('2d');
      const valEl = document.getElementById('specVal');
      const hzEl = document.getElementById('specHz');

      const idle = FORMA.createIdleController(box, 2000);
      let barCount = Number(FORMA.params.bars) || 48;
      let springs = [];
      let pointerAngle = 0;
      let pointerBoost = 0;
      let shockwave = 0;
      let w = 0, h = 0, dpr = 1;

      function rebuildSprings(n) {
        barCount = n;
        springs = Array.from({ length: n }, () => new FORMA.Spring(0.25, { stiffness: 260, damping: 18 }));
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
          springs[i].impulse(3.5 + Math.sin(i * 0.5) * 1.2);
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
        const dark = FORMA.theme === 'dark';

        const cx = w * 0.5;
        const cy = h * 0.5;
        const innerR = Math.min(w, h) * 0.255;
        const maxBar = Math.min(w, h) * 0.195;

        ctx.save();
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, w, h);

        // Ambient halo
        const glow = ctx.createRadialGradient(cx, cy, innerR * 0.6, cx, cy, innerR + maxBar * 1.15);
        glow.addColorStop(0, dark ? 'rgba(56,189,248,0.12)' : 'rgba(0,122,255,0.08)');
        glow.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, w, h);

        // Inner hairline aperture
        ctx.beginPath();
        ctx.arc(cx, cy, innerR - 6, 0, Math.PI * 2);
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)';
        ctx.lineWidth = 1;
        ctx.stroke();

        let sum = 0;
        for (let i = 0; i < barCount; i++) {
          const a = (i / barCount) * Math.PI * 2 - Math.PI / 2;
          const harmonic =
            0.34 +
            0.24 * Math.sin(a * 3 + elapsed * 2.4) +
            0.18 * Math.cos(a * 5 - elapsed * 3.1) +
            0.12 * Math.sin(a * 9 + elapsed * 4.5);

          let directional = 0;
          if (!idle.idle && pointerBoost > 0) {
            let da = Math.abs(Math.atan2(Math.sin(a - pointerAngle), Math.cos(a - pointerAngle)));
            directional = Math.max(0, 1 - da / 1.15) * 0.55;
          }
          const target = FORMA.clamp((harmonic + directional + shockwave * 0.35) * gain, 0.1, 1.18);
          springs[i].set(target);
          const v = FORMA.clamp(springs[i].step(dt), 0.08, 1.2);
          sum += v;

          const len = v * maxBar;
          const x1 = cx + Math.cos(a) * innerR;
          const y1 = cy + Math.sin(a) * innerR;
          const x2 = cx + Math.cos(a) * (innerR + len);
          const y2 = cy + Math.sin(a) * (innerR + len);

          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.lineWidth = Math.max(2, (Math.PI * 2 * innerR) / barCount * 0.48);
          ctx.lineCap = 'round';
          ctx.strokeStyle = accent;
          ctx.globalAlpha = FORMA.clamp(0.32 + v * 0.72, 0.25, 1);
          ctx.stroke();
        }
        ctx.globalAlpha = 1;

        const avg = sum / barCount;
        const db = 42 + avg * 44;
        const freq = Math.round(320 + avg * 480);
        valEl.textContent = db.toFixed(1);
        hzEl.textContent = 'dB · ' + freq + ' Hz';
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
    summaryZh: '16 颗精密陶瓷分段 LED 能量格，带弹簧阻尼峰值保持与平滑逐级点亮。',
    summaryEn: '16 crisp segmented ceramic LED cells illuminating smoothly with spring peak-hold.',
    tags: ['微交互', '弹簧动画', '光学材质'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '主能量色', labelEn: 'Accent', type: 'color', defaultValue: '#34c759' },
      { key: 'peakHold', labelZh: '峰值保持', labelEn: 'Peak Hold', type: 'toggle', defaultValue: true },
      { key: 'damping', labelZh: '弹簧阻尼', labelEn: 'Damping', type: 'range', defaultValue: 20, min: 10, max: 34, step: 2 },
    ],
    html: `
      <div class="meter-card" id="meterCard">
        <div class="meter-head">
          <div>
            <div class="meter-kicker">OUTPUT ENERGY</div>
            <div class="meter-title">Ceramic Cell Bus</div>
          </div>
          <div class="meter-readout">
            <span class="meter-num tabular" id="meterNum">68</span><span class="meter-unit">%</span>
          </div>
        </div>
        <div class="meter-tray" id="meterTray">
          <div class="meter-cells" id="meterCells"></div>
          <div class="meter-peak" id="meterPeak"></div>
        </div>
        <div class="meter-foot">
          <span class="mono">0 dB</span>
          <span class="meter-peak-lbl tabular" id="meterPeakLbl">PEAK 84%</span>
          <span class="mono">+12 dB</span>
        </div>
      </div>
    `,
    css: `
      .meter-card {
        width: min(440px, calc(100% - 28px));
        padding: 22px 22px 18px;
        border-radius: 22px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 18px 40px rgba(15, 23, 42, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.85);
        cursor: ew-resize;
        touch-action: none;
      }
      [data-theme="dark"] .meter-card {
        box-shadow: 0 22px 46px rgba(0, 0, 0, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.07);
      }
      .meter-head {
        display: flex;
        align-items: flex-end;
        justify-content: space-between;
        margin-bottom: 18px;
      }
      .meter-kicker {
        font-size: 10px;
        font-weight: 700;
        letter-spacing: 0.12em;
        color: var(--ink-3);
      }
      .meter-title {
        font-size: 16px;
        font-weight: 600;
        color: var(--ink);
        margin-top: 2px;
      }
      .meter-readout {
        display: flex;
        align-items: baseline;
        gap: 2px;
      }
      .meter-num {
        font-size: 32px;
        font-weight: 680;
        line-height: 1;
        letter-spacing: -0.03em;
        color: var(--ink);
      }
      .meter-unit {
        font-size: 13px;
        font-weight: 600;
        color: var(--ink-2);
      }
      .meter-tray {
        position: relative;
        padding: 8px;
        border-radius: 14px;
        background: var(--card-surface);
        border: 1px solid var(--line);
        box-shadow: inset 0 2px 6px rgba(0, 0, 0, 0.06);
      }
      [data-theme="dark"] .meter-tray {
        box-shadow: inset 0 2px 8px rgba(0, 0, 0, 0.45);
      }
      .meter-cells {
        display: grid;
        grid-template-columns: repeat(16, 1fr);
        gap: 5px;
        height: 54px;
      }
      .meter-cell {
        border-radius: 6px;
        background: rgba(128, 128, 136, 0.16);
        border: 1px solid rgba(128, 128, 136, 0.14);
        transform-origin: center bottom;
        transition: border-color 140ms ease;
        position: relative;
        overflow: hidden;
      }
      .meter-cell::after {
        content: '';
        position: absolute;
        inset: 0;
        background: linear-gradient(180deg, rgba(255, 255, 255, 0.38) 0%, rgba(255, 255, 255, 0) 48%);
        pointer-events: none;
      }
      .meter-peak {
        position: absolute;
        top: 6px;
        bottom: 6px;
        width: 3px;
        border-radius: 2px;
        background: var(--ink);
        box-shadow: 0 0 8px rgba(0, 0, 0, 0.25);
        pointer-events: none;
        will-change: transform, opacity;
      }
      [data-theme="dark"] .meter-peak {
        background: #ffffff;
        box-shadow: 0 0 10px rgba(255, 255, 255, 0.7);
      }
      .meter-foot {
        margin-top: 12px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: 11px;
        color: var(--ink-3);
      }
      .meter-peak-lbl {
        font-weight: 600;
        color: var(--ink-2);
        padding: 2px 8px;
        border-radius: 999px;
        background: var(--card-surface);
        border: 1px solid var(--line);
      }
    `,
    js: `
      const card = document.getElementById('meterCard');
      const tray = document.getElementById('meterTray');
      const cellsWrap = document.getElementById('meterCells');
      const peakEl = document.getElementById('meterPeak');
      const numEl = document.getElementById('meterNum');
      const peakLbl = document.getElementById('meterPeakLbl');

      const COUNT = 16;
      const cells = [];
      for (let i = 0; i < COUNT; i++) {
        const el = document.createElement('div');
        el.className = 'meter-cell';
        cellsWrap.appendChild(el);
        cells.push(el);
      }

      const idle = FORMA.createIdleController(card, 2200);
      const levelSpring = new FORMA.Spring(0.62, { stiffness: 260, damping: Number(FORMA.params.damping) || 20 });
      const peakSpring = new FORMA.Spring(0.76, { stiffness: 120, damping: 18 });
      let peakVal = 0.76;
      let peakTimer = 0;
      let dragging = false;

      function setFromPointer(e) {
        const r = tray.getBoundingClientRect();
        const t = FORMA.clamp((e.clientX - r.left - 8) / Math.max(1, r.width - 16), 0.04, 1);
        levelSpring.set(t);
        if (t > peakVal) {
          peakVal = t;
          peakTimer = 0.9;
        }
      }

      card.addEventListener('pointerdown', (e) => {
        dragging = true;
        idle.markInput();
        setFromPointer(e);
      });
      card.addEventListener('pointermove', (e) => {
        if (dragging || e.pointerType === 'mouse') {
          idle.markInput();
          setFromPointer(e);
        }
      });
      window.addEventListener('pointerup', () => { dragging = false; });
      card.addEventListener('click', (e) => {
        idle.markInput();
        setFromPointer(e);
        levelSpring.impulse(1.8);
      });

      FORMA.onUpdate(({ params }) => {
        levelSpring.damping = Number(params.damping) || 20;
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          const target = 0.54 + 0.34 * Math.sin(elapsed * 1.45) + 0.14 * Math.sin(elapsed * 3.8);
          levelSpring.set(FORMA.clamp(target, 0.1, 0.98));
        }

        const level = FORMA.clamp(levelSpring.step(dt), 0, 1);
        if (level >= peakVal) {
          peakVal = level;
          peakTimer = 0.75;
        } else {
          peakTimer -= dt;
          if (peakTimer <= 0) {
            peakVal = Math.max(level, peakVal - dt * 0.24);
          }
        }
        peakSpring.set(peakVal);
        const smoothPeak = FORMA.clamp(peakSpring.step(dt), 0.02, 1);

        const accent = String(FORMA.params.accent || '#34c759');
        const showPeak = FORMA.params.peakHold !== false;
        const dark = FORMA.theme === 'dark';

        numEl.textContent = String(Math.round(level * 100));
        peakLbl.textContent = 'PEAK ' + Math.round(smoothPeak * 100) + '%';

        const activeFloat = level * COUNT;
        for (let i = 0; i < COUNT; i++) {
          const fill = FORMA.clamp(activeFloat - i, 0, 1);
          const ratio = (i + 1) / COUNT;
          const cellColor = ratio > 0.85 ? (dark ? '#ff453a' : '#ff3b30') : ratio > 0.68 ? (dark ? '#ff9f0a' : '#ff9500') : accent;
          const el = cells[i];
          if (fill > 0.02) {
            el.style.background = cellColor;
            el.style.opacity = String(0.28 + fill * 0.72);
            el.style.transform = 'scaleY(' + (0.94 + fill * 0.06).toFixed(3) + ')';
            el.style.boxShadow = fill > 0.6 ? ('0 4px 12px ' + cellColor + (dark ? '55' : '40')) : 'none';
            el.style.borderColor = cellColor;
          } else {
            el.style.background = dark ? 'rgba(255,255,255,0.06)' : 'rgba(15,23,42,0.06)';
            el.style.opacity = '1';
            el.style.transform = 'scaleY(0.94)';
            el.style.boxShadow = 'none';
            el.style.borderColor = dark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.08)';
          }
        }

        const trayW = Math.max(1, tray.clientWidth - 16);
        const px = 8 + smoothPeak * (trayW - 3);
        peakEl.style.opacity = showPeak ? '1' : '0';
        peakEl.style.transform = 'translate3d(' + px.toFixed(1) + 'px, 0, 0)';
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
    summaryZh: '蓝宝石示波器风格利萨如谐波曲线，按相位与频率比持续平滑调制。',
    summaryEn: 'Glowing sapphire oscilloscope Lissajous curve continuously modulated by phase ratio.',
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
        <div class="liss-hud">
          <span class="liss-badge mono" id="lissRatio">3 : 2 HARMONIC</span>
          <span class="liss-phase mono" id="lissPhase">φ 0.00 rad</span>
        </div>
        <div class="liss-foot">
          <span class="mono">XY PHASE SCOPE</span>
          <span>Click to cycle ratio · Drag to shift φ</span>
        </div>
      </div>
    `,
    css: `
      .liss-frame {
        position: relative;
        width: min(440px, calc(100% - 28px));
        height: min(280px, calc(100% - 24px));
        border-radius: 22px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 22px 48px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.08);
        overflow: hidden;
        cursor: grab;
        touch-action: none;
      }
      .liss-frame:active { cursor: grabbing; }
      [data-theme="light"] .liss-frame {
        box-shadow: 0 16px 36px rgba(15, 23, 42, 0.08);
      }
      #lissCanvas {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        display: block;
      }
      .liss-hud {
        position: absolute;
        top: 14px;
        left: 16px;
        right: 16px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        pointer-events: none;
      }
      .liss-badge {
        font-size: 10px;
        font-weight: 600;
        letter-spacing: 0.08em;
        padding: 4px 9px;
        border-radius: 999px;
        background: var(--card-surface);
        border: 1px solid var(--line);
        color: var(--ink);
      }
      .liss-phase {
        font-size: 11px;
        color: var(--ink-2);
      }
      .liss-foot {
        position: absolute;
        bottom: 12px;
        left: 16px;
        right: 16px;
        display: flex;
        justify-content: space-between;
        font-size: 10px;
        color: var(--ink-3);
        pointer-events: none;
      }
    `,
    js: `
      const frame = document.getElementById('lissFrame');
      const canvas = document.getElementById('lissCanvas');
      const ctx = canvas.getContext('2d');
      const ratioEl = document.getElementById('lissRatio');
      const phaseEl = document.getElementById('lissPhase');

      const idle = FORMA.createIdleController(frame, 2000);
      const presets = [[3, 2], [4, 3], [5, 4], [3, 4], [5, 2]];
      let presetIdx = 0;

      const fxSpring = new FORMA.Spring(Number(FORMA.params.freqX) || 3, { stiffness: 120, damping: 18 });
      const fySpring = new FORMA.Spring(Number(FORMA.params.freqY) || 2, { stiffness: 120, damping: 18 });
      const phaseSpring = new FORMA.Spring(0, { stiffness: 160, damping: 20 });

      let dragging = false;
      let dragStartX = 0;
      let phaseOffset = 0;
      let w = 0, h = 0, dpr = 1;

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
          phaseOffset += dx * 0.015;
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
          phaseSpring.set(elapsed * 0.72);
        }
        const fx = fxSpring.step(dt);
        const fy = fySpring.step(dt);
        const phi = phaseSpring.step(dt);
        const accent = String(FORMA.params.accent || '#38bdf8');
        const dark = FORMA.theme === 'dark';

        ratioEl.textContent = fx.toFixed(1).replace('.0', '') + ' : ' + fy.toFixed(1).replace('.0', '') + ' HARMONIC';
        const modPhi = ((phi % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
        phaseEl.textContent = 'φ ' + modPhi.toFixed(2) + ' rad';

        ctx.save();
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, w, h);

        // Reticle hairline grid
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.055)' : 'rgba(15,23,42,0.06)';
        ctx.lineWidth = 1;
        const step = 32;
        for (let x = (w / 2) % step; x < w; x += step) {
          ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
        }
        for (let y = (h / 2) % step; y < h; y += step) {
          ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
        }

        // Axis center crosshairs
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.12)';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 36); ctx.lineTo(w * 0.5, h - 32);
        ctx.moveTo(32, h * 0.5); ctx.lineTo(w - 32, h * 0.5);
        ctx.stroke();

        const cx = w * 0.5;
        const cy = h * 0.51;
        const rx = Math.min(w * 0.36, 155);
        const ry = Math.min(h * 0.32, 92);

        // Glow under-trace
        const pts = 320;
        ctx.save();
        ctx.beginPath();
        for (let i = 0; i <= pts; i++) {
          const t = (i / pts) * Math.PI * 2;
          const x = cx + Math.sin(fx * t + phi) * rx;
          const y = cy + Math.sin(fy * t) * ry;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = accent;
        ctx.lineWidth = 2.2;
        ctx.shadowColor = accent;
        ctx.shadowBlur = dark ? 16 : 8;
        ctx.stroke();

        // Crisp core trace
        ctx.shadowBlur = 0;
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.75)' : accent;
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.restore();

        // Leading glowing beam head
        const headT = (Math.max(0, elapsed) * 1.4) % (Math.PI * 2);
        const hx = cx + Math.sin(fx * headT + phi) * rx;
        const hy = cy + Math.sin(fy * headT) * ry;
        ctx.save();
        ctx.beginPath();
        ctx.arc(hx, hy, 4.5, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.shadowColor = accent;
        ctx.shadowBlur = 16;
        ctx.fill();
        ctx.restore();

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
    summaryZh: '半透明光学液管内含惯性漂移气泡，归零至 0.0° 时平滑磁吸并亮起翡翠绿。',
    summaryEn: 'Translucent spirit-level vial with inertial drifting air bubble snapping green at 0.0°.',
    tags: ['微交互', '弹簧动画', '光学材质'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'sensitivity', labelZh: '倾斜灵敏度', labelEn: 'Sensitivity', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1 },
      { key: 'damping', labelZh: '液体阻尼', labelEn: 'Fluid Damping', type: 'range', defaultValue: 14, min: 8, max: 26, step: 1 },
      { key: 'snapGreen', labelZh: '归零绿灯锁', labelEn: 'Zero Lock', type: 'toggle', defaultValue: true },
    ],
    html: `
      <div class="level-card" id="levelCard">
        <div class="level-top">
          <div class="level-angle tabular" id="levelAngle">0.0°</div>
          <div class="level-pill" id="levelPill">LEVEL</div>
        </div>
        <div class="vial-wrap" id="vialWrap">
          <div class="vial-glass" id="vialGlass">
            <div class="vial-bubble" id="vialBubble"></div>
            <div class="vial-ticks">
              <span></span><span></span><span class="center-mark"></span><span class="center-mark"></span><span></span><span></span>
            </div>
            <div class="vial-gloss"></div>
          </div>
        </div>
        <div class="level-foot">
          <span class="mono">-15°</span>
          <span>Hover or drag horizontally to tilt</span>
          <span class="mono">+15°</span>
        </div>
      </div>
    `,
    css: `
      .level-card {
        width: min(440px, calc(100% - 28px));
        padding: 22px 24px 18px;
        border-radius: 24px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 18px 40px rgba(15, 23, 42, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.9);
        cursor: ew-resize;
        touch-action: none;
        transition: border-color 200ms ease, box-shadow 200ms ease;
      }
      [data-theme="dark"] .level-card {
        box-shadow: 0 22px 48px rgba(0, 0, 0, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.08);
      }
      .level-card.is-level {
        border-color: rgba(52, 199, 89, 0.55);
      }
      .level-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 18px;
      }
      .level-angle {
        font-size: 40px;
        font-weight: 660;
        letter-spacing: -0.03em;
        line-height: 1;
        color: var(--ink);
        transition: color 180ms ease;
      }
      .level-card.is-level .level-angle {
        color: var(--apple-green);
      }
      .level-pill {
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.1em;
        padding: 5px 12px;
        border-radius: 999px;
        background: var(--card-surface);
        color: var(--ink-2);
        border: 1px solid var(--line);
        transition: background-color 180ms ease, color 180ms ease, border-color 180ms ease;
      }
      .level-card.is-level .level-pill {
        background: rgba(52, 199, 89, 0.14);
        color: var(--apple-green);
        border-color: rgba(52, 199, 89, 0.4);
      }
      .vial-wrap {
        padding: 6px;
        border-radius: 999px;
        background: var(--card-surface);
        border: 1px solid var(--line);
      }
      .vial-glass {
        position: relative;
        height: 52px;
        border-radius: 999px;
        background: linear-gradient(180deg, rgba(16, 185, 129, 0.12) 0%, rgba(16, 185, 129, 0.22) 55%, rgba(6, 95, 70, 0.14) 100%);
        border: 1px solid rgba(52, 199, 89, 0.28);
        box-shadow: inset 0 4px 10px rgba(0, 0, 0, 0.12), inset 0 -2px 6px rgba(255, 255, 255, 0.35);
        overflow: hidden;
        transition: background 200ms ease, border-color 200ms ease;
      }
      [data-theme="dark"] .vial-glass {
        background: linear-gradient(180deg, rgba(48, 209, 88, 0.12) 0%, rgba(48, 209, 88, 0.2) 55%, rgba(5, 46, 22, 0.35) 100%);
        box-shadow: inset 0 4px 12px rgba(0, 0, 0, 0.55);
      }
      .level-card.is-level .vial-glass {
        border-color: rgba(52, 199, 89, 0.65);
        box-shadow: inset 0 4px 10px rgba(0, 0, 0, 0.1), 0 0 18px rgba(52, 199, 89, 0.22);
      }
      .vial-bubble {
        position: absolute;
        top: 6px;
        left: 50%;
        width: 72px;
        height: 38px;
        margin-left: -36px;
        border-radius: 999px;
        background: radial-gradient(ellipse at 50% 30%, rgba(255, 255, 255, 0.96) 0%, rgba(235, 252, 240, 0.85) 55%, rgba(167, 243, 208, 0.65) 100%);
        border: 1px solid rgba(255, 255, 255, 0.95);
        box-shadow: 0 3px 10px rgba(0, 0, 0, 0.16), inset 0 -3px 6px rgba(16, 185, 129, 0.25);
        will-change: transform;
      }
      .vial-ticks {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0 54px;
        pointer-events: none;
      }
      .vial-ticks span {
        width: 1.5px;
        height: 16px;
        background: rgba(15, 23, 42, 0.26);
        border-radius: 1px;
      }
      [data-theme="dark"] .vial-ticks span {
        background: rgba(255, 255, 255, 0.35);
      }
      .vial-ticks span.center-mark {
        height: 52px;
        width: 1.5px;
        background: rgba(15, 23, 42, 0.45);
      }
      [data-theme="dark"] .vial-ticks span.center-mark {
        background: rgba(255, 255, 255, 0.62);
      }
      .vial-gloss {
        position: absolute;
        top: 3px;
        left: 14px;
        right: 14px;
        height: 12px;
        border-radius: 999px;
        background: linear-gradient(180deg, rgba(255, 255, 255, 0.58) 0%, rgba(255, 255, 255, 0) 100%);
        pointer-events: none;
      }
      .level-foot {
        margin-top: 14px;
        display: flex;
        justify-content: space-between;
        font-size: 11px;
        color: var(--ink-3);
      }
    `,
    js: `
      const card = document.getElementById('levelCard');
      const vial = document.getElementById('vialGlass');
      const bubble = document.getElementById('vialBubble');
      const angleEl = document.getElementById('levelAngle');
      const pillEl = document.getElementById('levelPill');

      const idle = FORMA.createIdleController(card, 2000);
      const tiltSpring = new FORMA.Spring(0, { stiffness: 130, damping: Number(FORMA.params.damping) || 14 });
      let dragging = false;

      function updateTilt(e) {
        const r = card.getBoundingClientRect();
        const norm = FORMA.clamp(((e.clientX - r.left) / Math.max(1, r.width) - 0.5) * 2, -1, 1);
        const sens = Number(FORMA.params.sensitivity) || 1.0;
        let deg = FORMA.clamp(norm * 14 * sens, -15, 15);
        if (FORMA.params.snapGreen !== false && Math.abs(deg) < 1.15) {
          deg = FORMA.lerp(deg, 0, 0.85);
        }
        tiltSpring.set(deg);
      }

      card.addEventListener('pointerdown', (e) => { dragging = true; idle.markInput(); updateTilt(e); });
      card.addEventListener('pointermove', (e) => {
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
        tiltSpring.damping = Number(params.damping) || 14;
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          // Smoothly rocks across zero and briefly settles near 0.0°
          const raw = Math.sin(elapsed * 0.95) * 8.5 + Math.sin(elapsed * 2.1) * 1.4;
          const deg = Math.abs(raw) < 1.4 ? 0 : raw;
          tiltSpring.set(deg);
        }

        const deg = tiltSpring.step(dt);
        const vel = tiltSpring.velocity;
        const maxTravel = Math.max(40, vial.clientWidth * 0.5 - 44);
        const offsetPx = FORMA.clamp((deg / 15) * maxTravel, -maxTravel, maxTravel);
        const stretchX = 1 + FORMA.clamp(Math.abs(vel) * 0.0045, 0, 0.14);
        const squashY = 1 / Math.sqrt(stretchX);

        bubble.style.transform = 'translate3d(' + offsetPx.toFixed(2) + 'px, 0, 0) scale(' + stretchX.toFixed(3) + ', ' + squashY.toFixed(3) + ')';

        const snapEnabled = FORMA.params.snapGreen !== false;
        const isLevel = Math.abs(deg) < 0.45 && snapEnabled;
        card.classList.toggle('is-level', isLevel);

        const dispDeg = isLevel ? 0 : deg;
        const sign = dispDeg > 0.05 ? '+' : '';
        angleEl.textContent = sign + dispDeg.toFixed(1) + '°';
        pillEl.textContent = isLevel ? 'LEVEL · 0.0°' : (dispDeg < 0 ? 'TILT LEFT' : 'TILT RIGHT');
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
    summaryZh: '16×8 精密微透镜点阵屏幕，平滑扫过有机谐波亮度脉冲并响应指针涟漪。',
    summaryEn: '16×8 precision dot matrix sweeping organic harmonic luminance waves.',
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
        defaultValue: 'harmonic',
        options: [
          { value: 'harmonic', labelZh: '谐波干涉', labelEn: 'Harmonic' },
          { value: 'radial', labelZh: '中心脉冲', labelEn: 'Radial' },
          { value: 'sweep', labelZh: '斜向扫描', labelEn: 'Sweep' },
        ],
      },
      { key: 'brightness', labelZh: '亮度增益', labelEn: 'Brightness', type: 'range', defaultValue: 1.0, min: 0.6, max: 1.4, step: 0.1 },
    ],
    html: `
      <div class="mat-shell" id="matShell">
        <div class="mat-head">
          <span class="mat-title mono">MATRIX · 16×8</span>
          <span class="mat-stat mono" id="matStat">LUM 68%</span>
        </div>
        <div class="mat-screen" id="matScreen">
          <canvas id="matCanvas"></canvas>
        </div>
      </div>
    `,
    css: `
      .mat-shell {
        width: min(444px, calc(100% - 28px));
        padding: 16px 18px 18px;
        border-radius: 22px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 22px 48px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.08);
      }
      [data-theme="light"] .mat-shell {
        box-shadow: 0 16px 36px rgba(15, 23, 42, 0.08);
      }
      .mat-head {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 12px;
        font-size: 11px;
        color: var(--ink-2);
      }
      .mat-title {
        font-weight: 700;
        letter-spacing: 0.1em;
        color: var(--ink);
      }
      .mat-screen {
        position: relative;
        width: 100%;
        height: 204px;
        border-radius: 14px;
        background: var(--card-surface);
        border: 1px solid var(--line);
        overflow: hidden;
        cursor: crosshair;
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
      const statEl = document.getElementById('matStat');

      const COLS = 16;
      const ROWS = 8;
      const idle = FORMA.createIdleController(screen, 2200);
      let pointer = { x: 0.5, y: 0.5, active: false };
      let shock = { x: 0.5, y: 0.5, r: 99 };
      let w = 0, h = 0, dpr = 1;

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
        pointer.x = FORMA.clamp((e.clientX - r.left) / Math.max(1, r.width), 0, 1);
        pointer.y = FORMA.clamp((e.clientY - r.top) / Math.max(1, r.height), 0, 1);
        pointer.active = true;
        idle.markInput();
      });
      screen.addEventListener('pointerleave', () => { pointer.active = false; });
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

        const accent = String(FORMA.params.accent || '#38bdf8');
        const mode = String(FORMA.params.waveMode || 'harmonic');
        const bright = Number(FORMA.params.brightness) || 1.0;
        const dark = FORMA.theme === 'dark';

        ctx.save();
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, w, h);

        const padX = 18;
        const padY = 16;
        const cellW = (w - padX * 2) / (COLS - 1);
        const cellH = (h - padY * 2) / (ROWS - 1);
        const maxR = Math.min(cellW, cellH) * 0.34;
        let lumSum = 0;

        for (let r = 0; r < ROWS; r++) {
          for (let c = 0; c < COLS; c++) {
            const nx = c / (COLS - 1);
            const ny = r / (ROWS - 1);
            let v = 0;
            if (mode === 'radial') {
              const dist = Math.hypot((nx - 0.5) * 1.8, ny - 0.5);
              v = 0.5 + 0.5 * Math.sin(dist * 9.5 - elapsed * 3.4);
            } else if (mode === 'sweep') {
              v = 0.5 + 0.5 * Math.sin((nx * 4.5 + ny * 2.2) - elapsed * 3.2);
            } else {
              v = 0.48 + 0.32 * Math.sin(nx * 5.2 - elapsed * 2.3) * Math.cos(ny * 3.4 + elapsed * 1.5)
                + 0.2 * Math.sin((nx + ny) * 6.0 + elapsed * 2.0);
            }

            if (pointer.active && !idle.idle) {
              const pd = Math.hypot((nx - pointer.x) * 1.8, ny - pointer.y);
              v += Math.max(0, 1 - pd / 0.52) * 0.7;
            }
            if (shock.r < 2.2) {
              const sd = Math.hypot((nx - shock.x) * 1.8, ny - shock.y);
              const ring = Math.exp(-Math.pow((sd - shock.r) * 7, 2));
              v += ring * 0.9;
            }

            const inten = FORMA.clamp(v * bright, 0.08, 1);
            lumSum += inten;
            const cx = padX + c * cellW;
            const cy = padY + r * cellH;
            const rad = maxR * (0.45 + inten * 0.55);

            // Base housing dot
            ctx.beginPath();
            ctx.arc(cx, cy, maxR * 0.82, 0, Math.PI * 2);
            ctx.fillStyle = dark ? 'rgba(255,255,255,0.045)' : 'rgba(15,23,42,0.06)';
            ctx.fill();

            // Lit LED lens
            ctx.save();
            ctx.beginPath();
            ctx.arc(cx, cy, rad, 0, Math.PI * 2);
            ctx.fillStyle = accent;
            ctx.globalAlpha = FORMA.clamp(0.14 + inten * 0.88, 0.12, 1);
            if (inten > 0.65 && dark) {
              ctx.shadowColor = accent;
              ctx.shadowBlur = 10 * inten;
            }
            ctx.fill();
            ctx.restore();
          }
        }
        const avgLum = Math.round((lumSum / (COLS * ROWS)) * 100);
        statEl.textContent = 'LUM ' + avgLum + '%';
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
    summaryZh: '暗黑遥测屏幕中的发光平滑样条曲线，由光学垂直扫描探针实时追踪读数。',
    summaryEn: 'Smooth glowing spline curve traced by a vertical scanline probe & floating readout.',
    tags: ['暗黑质感', '光学材质', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '光束色', labelEn: 'Beam Color', type: 'color', defaultValue: '#38bdf8' },
      { key: 'scanSpeed', labelZh: '扫描速率', labelEn: 'Scan Speed', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.0, step: 0.1 },
      { key: 'glow', labelZh: '光学辉光', labelEn: 'Bloom', type: 'range', defaultValue: 1.0, min: 0.2, max: 1.5, step: 0.1 },
    ],
    html: `
      <div class="scan-card" id="scanCard">
        <div class="scan-top">
          <div>
            <div class="scan-kicker mono">OPTICAL TELEMETRY</div>
            <div class="scan-title">Thermal Flux Profile</div>
          </div>
          <div class="scan-live mono" id="scanLive">T+04.2s</div>
        </div>
        <div class="scan-plot" id="scanPlot">
          <canvas id="scanCanvas"></canvas>
          <div class="scan-pill mono" id="scanPill">72.4 kW</div>
        </div>
      </div>
    `,
    css: `
      .scan-card {
        width: min(444px, calc(100% - 28px));
        padding: 18px 20px 18px;
        border-radius: 22px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 22px 48px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.08);
      }
      [data-theme="light"] .scan-card {
        box-shadow: 0 16px 36px rgba(15, 23, 42, 0.08);
      }
      .scan-top {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 12px;
      }
      .scan-kicker {
        font-size: 9.5px;
        font-weight: 700;
        letter-spacing: 0.13em;
        color: var(--ink-3);
      }
      .scan-title {
        font-size: 15px;
        font-weight: 600;
        color: var(--ink);
        margin-top: 2px;
      }
      .scan-live {
        font-size: 11px;
        padding: 3px 9px;
        border-radius: 999px;
        background: var(--card-surface);
        border: 1px solid var(--line);
        color: var(--ink-2);
      }
      .scan-plot {
        position: relative;
        width: 100%;
        height: 190px;
        border-radius: 14px;
        background: var(--card-surface);
        border: 1px solid var(--line);
        overflow: hidden;
        cursor: ew-resize;
        touch-action: none;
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
        padding: 4px 9px;
        border-radius: 999px;
        background: var(--card-bg);
        border: 1px solid var(--line-strong);
        color: var(--ink);
        font-size: 11px;
        font-weight: 650;
        pointer-events: none;
        box-shadow: 0 6px 18px rgba(0, 0, 0, 0.28);
        will-change: transform;
      }
    `,
    js: `
      const plot = document.getElementById('scanPlot');
      const canvas = document.getElementById('scanCanvas');
      const ctx = canvas.getContext('2d');
      const pill = document.getElementById('scanPill');
      const liveEl = document.getElementById('scanLive');

      const idle = FORMA.createIdleController(plot, 2000);
      const scanSpring = new FORMA.Spring(0.35, { stiffness: 220, damping: 24 });
      const pillYSpring = new FORMA.Spring(80, { stiffness: 220, damping: 24 });
      let w = 0, h = 0, dpr = 1;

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
        const drift = t * 0.45;
        const val =
          0.5 +
          0.22 * Math.sin(u * 6.2 + drift) +
          0.14 * Math.cos(u * 11.4 - drift * 0.7) +
          0.07 * Math.sin(u * 19.0 + drift * 1.2);
        return FORMA.clamp(val, 0.12, 0.9);
      }

      function setFromPointer(e) {
        const r = plot.getBoundingClientRect();
        const u = FORMA.clamp((e.clientX - r.left) / Math.max(1, r.width), 0.04, 0.96);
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
          const u = 0.5 + 0.42 * Math.sin(elapsed * 0.85 * spd);
          scanSpring.set(u);
        }

        const scanU = FORMA.clamp(scanSpring.step(dt), 0.04, 0.96);
        const accent = String(FORMA.params.accent || '#38bdf8');
        const glowAmt = Number(FORMA.params.glow) || 1.0;
        const dark = FORMA.theme === 'dark';

        ctx.save();
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, w, h);

        // Horizontal hairline guides
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.06)' : 'rgba(15,23,42,0.07)';
        ctx.lineWidth = 1;
        for (let i = 1; i <= 3; i++) {
          const gy = (h / 4) * i;
          ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke();
        }

        // Area fill under spline
        const steps = 120;
        const padY = 22;
        const plotH = h - padY * 2;
        ctx.beginPath();
        for (let i = 0; i <= steps; i++) {
          const u = i / steps;
          const x = u * w;
          const y = padY + (1 - sampleCurve(u, elapsed)) * plotH;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.lineTo(w, h);
        ctx.lineTo(0, h);
        ctx.closePath();
        const grad = ctx.createLinearGradient(0, 0, 0, h);
        grad.addColorStop(0, accent + (dark ? '38' : '28'));
        grad.addColorStop(1, accent + '00');
        ctx.fillStyle = grad;
        ctx.fill();

        // Glowing spline stroke
        ctx.save();
        ctx.beginPath();
        for (let i = 0; i <= steps; i++) {
          const u = i / steps;
          const x = u * w;
          const y = padY + (1 - sampleCurve(u, elapsed)) * plotH;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = accent;
        ctx.lineWidth = 2.4;
        ctx.shadowColor = accent;
        ctx.shadowBlur = (dark ? 14 : 7) * glowAmt;
        ctx.stroke();
        ctx.restore();

        // Vertical optical scanline
        const sx = scanU * w;
        const sv = sampleCurve(scanU, elapsed);
        const sy = padY + (1 - sv) * plotH;

        const beam = ctx.createLinearGradient(sx - 18, 0, sx + 18, 0);
        beam.addColorStop(0, accent + '00');
        beam.addColorStop(0.5, accent + (dark ? '26' : '1a'));
        beam.addColorStop(1, accent + '00');
        ctx.fillStyle = beam;
        ctx.fillRect(sx - 18, 0, 36, h);

        ctx.beginPath();
        ctx.moveTo(sx, 0);
        ctx.lineTo(sx, h);
        ctx.strokeStyle = accent;
        ctx.globalAlpha = 0.7;
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.globalAlpha = 1;

        // Intersection probe halo + core
        ctx.beginPath();
        ctx.arc(sx, sy, 9, 0, Math.PI * 2);
        ctx.fillStyle = accent + '33';
        ctx.fill();

        ctx.beginPath();
        ctx.arc(sx, sy, 4.2, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = accent;
        ctx.lineWidth = 2.2;
        ctx.fill();
        ctx.stroke();

        // Update floating pill
        const kw = 24 + sv * 86;
        pill.textContent = kw.toFixed(1) + ' kW';
        liveEl.textContent = 'T+' + (scanU * 12).toFixed(1).padStart(4, '0') + 's';

        pillYSpring.set(FORMA.clamp(sy - 34, 10, h - 34));
        const py = pillYSpring.step(dt);
        const pillW = pill.offsetWidth || 68;
        const px = FORMA.clamp(sx - pillW / 2, 10, Math.max(10, w - pillW - 10));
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
    summaryZh: '交互式面积折线图表，带丝滑游标探针圆点与跟随弹簧数值胶囊。',
    summaryEn: 'Interactive area line chart with gliding cursor dot probe & floating value capsule.',
    tags: ['卡片', '微交互', '弹簧动画'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '折线主色', labelEn: 'Line Color', type: 'color', defaultValue: '#007aff' },
      { key: 'smoothness', labelZh: '曲率张力', labelEn: 'Smoothness', type: 'range', defaultValue: 0.35, min: 0.15, max: 0.5, step: 0.05 },
      { key: 'showArea', labelZh: '渐变面积', labelEn: 'Area Fill', type: 'toggle', defaultValue: true },
    ],
    html: `
      <div class="bez-card" id="bezCard">
        <div class="bez-head">
          <div>
            <div class="bez-label">Throughput Velocity</div>
            <div class="bez-kpi"><span class="tabular" id="bezKpi">84.2</span><span class="bez-unit">MB/s</span><span class="bez-delta tabular" id="bezDelta">+12.4%</span></div>
          </div>
          <div class="bez-tabs" id="bezTabs">
            <button type="button" class="bez-tab active" data-set="0">1H</button>
            <button type="button" class="bez-tab" data-set="1">24H</button>
            <button type="button" class="bez-tab" data-set="2">7D</button>
          </div>
        </div>
        <div class="bez-stage" id="bezStage">
          <svg id="bezSvg" viewBox="0 0 388 156" preserveAspectRatio="none">
            <defs>
              <linearGradient id="bezGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" id="bezStopTop" stop-color="#007aff" stop-opacity="0.24"/>
                <stop offset="100%" id="bezStopBot" stop-color="#007aff" stop-opacity="0"/>
              </linearGradient>
            </defs>
            <g class="bez-grid">
              <line x1="0" y1="32" x2="388" y2="32"/>
              <line x1="0" y1="78" x2="388" y2="78"/>
              <line x1="0" y1="124" x2="388" y2="124"/>
            </g>
            <path id="bezArea" fill="url(#bezGrad)"/>
            <path id="bezLine" fill="none" stroke-width="2.6" stroke-linecap="round"/>
            <line id="bezRule" y1="10" y2="146" stroke-dasharray="3 3" stroke-width="1.2"/>
            <circle id="bezHalo" r="10" opacity="0.2"/>
            <circle id="bezDot" r="4.6" stroke-width="2.4"/>
          </svg>
          <div class="bez-tip tabular" id="bezTip">84.2 MB/s · 14:20</div>
        </div>
      </div>
    `,
    css: `
      .bez-card {
        width: min(444px, calc(100% - 28px));
        padding: 18px 20px 16px;
        border-radius: 22px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 18px 40px rgba(15, 23, 42, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.85);
      }
      [data-theme="dark"] .bez-card {
        box-shadow: 0 22px 46px rgba(0, 0, 0, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.07);
      }
      .bez-head {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        margin-bottom: 12px;
      }
      .bez-label {
        font-size: 11px;
        font-weight: 600;
        color: var(--ink-2);
      }
      .bez-kpi {
        display: flex;
        align-items: baseline;
        gap: 6px;
        margin-top: 3px;
        font-size: 28px;
        font-weight: 680;
        letter-spacing: -0.03em;
        color: var(--ink);
      }
      .bez-unit {
        font-size: 12px;
        font-weight: 600;
        color: var(--ink-3);
      }
      .bez-delta {
        font-size: 11px;
        font-weight: 650;
        padding: 2px 7px;
        border-radius: 999px;
        background: rgba(52, 199, 89, 0.14);
        color: var(--apple-green);
      }
      .bez-tabs {
        display: inline-flex;
        padding: 3px;
        border-radius: 10px;
        background: var(--card-surface);
        border: 1px solid var(--line);
        gap: 2px;
      }
      .bez-tab {
        border: 0;
        background: transparent;
        color: var(--ink-2);
        font-size: 11px;
        font-weight: 650;
        padding: 4px 9px;
        border-radius: 7px;
        cursor: pointer;
        transition: background-color 160ms ease, color 160ms ease;
      }
      .bez-tab.active {
        background: var(--card-bg);
        color: var(--ink);
        box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);
      }
      .bez-stage {
        position: relative;
        height: 158px;
        cursor: ew-resize;
        touch-action: none;
      }
      #bezSvg {
        width: 100%;
        height: 100%;
        display: block;
        overflow: visible;
      }
      .bez-grid line {
        stroke: var(--line);
        stroke-width: 1;
      }
      #bezRule {
        stroke: var(--line-strong);
      }
      #bezDot {
        fill: var(--card-bg);
      }
      .bez-tip {
        position: absolute;
        top: 0;
        left: 0;
        padding: 4px 9px;
        border-radius: 999px;
        background: var(--ink);
        color: var(--card-bg);
        font-size: 11px;
        font-weight: 600;
        pointer-events: none;
        white-space: nowrap;
        box-shadow: 0 6px 16px rgba(0, 0, 0, 0.16);
        will-change: transform;
      }
    `,
    js: `
      const card = document.getElementById('bezCard');
      const plot = document.getElementById('bezStage');
      const areaEl = document.getElementById('bezArea');
      const lineEl = document.getElementById('bezLine');
      const ruleEl = document.getElementById('bezRule');
      const haloEl = document.getElementById('bezHalo');
      const dotEl = document.getElementById('bezDot');
      const tipEl = document.getElementById('bezTip');
      const kpiEl = document.getElementById('bezKpi');
      const deltaEl = document.getElementById('bezDelta');
      const stopTop = document.getElementById('bezStopTop');
      const stopBot = document.getElementById('bezStopBot');
      const tabBtns = Array.from(document.querySelectorAll('.bez-tab'));

      const datasets = [
        { pts: [42, 54, 49, 68, 62, 81, 76, 92, 86, 96], delta: '+12.4%', labels: ['14:00','14:06','14:12','14:18','14:24','14:30','14:36','14:42','14:48','14:54'] },
        { pts: [58, 46, 62, 74, 69, 55, 78, 84, 72, 89], delta: '+8.9%', labels: ['00:00','02:30','05:00','07:30','10:00','12:30','15:00','17:30','20:00','22:30'] },
        { pts: [36, 48, 56, 52, 69, 77, 72, 88, 94, 91], delta: '+24.1%', labels: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun','Mon','Tue','Wed'] }
      ];
      let activeSet = 0;
      const valSprings = datasets[0].pts.map((v) => new FORMA.Spring(v, { stiffness: 180, damping: 20 }));
      const probeSpring = new FORMA.Spring(0.55, { stiffness: 240, damping: 26 });
      const idle = FORMA.createIdleController(card, 2200);

      function selectSet(idx) {
        activeSet = idx;
        tabBtns.forEach((b, i) => b.classList.toggle('active', i === idx));
        datasets[idx].pts.forEach((v, i) => valSprings[i].set(v));
        deltaEl.textContent = datasets[idx].delta;
      }

      tabBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          idle.markInput();
          selectSet(Number(btn.dataset.set));
        });
      });

      function updateProbe(e) {
        const r = plot.getBoundingClientRect();
        probeSpring.set(FORMA.clamp((e.clientX - r.left) / Math.max(1, r.width), 0.02, 0.98));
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

      const W = 388, H = 156;
      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          probeSpring.set(0.5 + 0.41 * Math.sin(elapsed * 0.9));
        }
        const accent = String(FORMA.params.accent || '#007aff');
        const tension = Number(FORMA.params.smoothness) || 0.35;
        const showArea = FORMA.params.showArea !== false;

        stopTop.setAttribute('stop-color', accent);
        stopBot.setAttribute('stop-color', accent);
        lineEl.setAttribute('stroke', accent);
        dotEl.setAttribute('stroke', accent);
        haloEl.setAttribute('fill', accent);
        areaEl.style.opacity = showArea ? '1' : '0';

        const vals = valSprings.map((s) => s.step(dt));
        const pts = vals.map((v, i) => ({
          x: (i / (vals.length - 1)) * W,
          y: 142 - ((v - 20) / 86) * 122,
          v
        }));

        const d = buildBezier(pts, tension);
        lineEl.setAttribute('d', d);
        areaEl.setAttribute('d', d + ' L ' + W + ' ' + H + ' L 0 ' + H + ' Z');

        const u = FORMA.clamp(probeSpring.step(dt), 0.01, 0.99);
        const fIdx = u * (vals.length - 1);
        const i0 = Math.floor(fIdx);
        const i1 = Math.min(vals.length - 1, i0 + 1);
        const frac = fIdx - i0;
        const smoothFrac = frac * frac * (3 - 2 * frac);
        const val = FORMA.lerp(vals[i0], vals[i1], smoothFrac);
        const px = u * W;
        const py = 142 - ((val - 20) / 86) * 122;

        ruleEl.setAttribute('x1', px.toFixed(1));
        ruleEl.setAttribute('x2', px.toFixed(1));
        dotEl.setAttribute('cx', px.toFixed(1));
        dotEl.setAttribute('cy', py.toFixed(1));
        haloEl.setAttribute('cx', px.toFixed(1));
        haloEl.setAttribute('cy', py.toFixed(1));

        const lbl = datasets[activeSet].labels[Math.round(fIdx)] || '';
        kpiEl.textContent = val.toFixed(1);
        tipEl.textContent = val.toFixed(1) + ' MB/s · ' + lbl;

        const rect = plot.getBoundingClientRect();
        const tipW = tipEl.offsetWidth || 100;
        const domX = FORMA.clamp(u * rect.width - tipW / 2, 4, Math.max(4, rect.width - tipW - 4));
        const domY = FORMA.clamp((py / H) * rect.height - 34, 4, Math.max(4, rect.height - 30));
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
    summaryZh: '六维能力雷达多边形图，借助独立弹簧在 3 套配置预设间丝滑形变。',
    summaryEn: 'Hexagonal capability polygon smoothly morphing between 3 profile presets via springs.',
    tags: ['暗黑质感', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '多边形主色', labelEn: 'Polygon Color', type: 'color', defaultValue: '#38bdf8' },
      { key: 'stiffness', labelZh: '形变刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 200, min: 110, max: 340, step: 10 },
      { key: 'pulse', labelZh: '雷达脉冲', labelEn: 'Radar Pulse', type: 'toggle', defaultValue: true },
    ],
    html: `
      <div class="radar-card" id="radarCard">
        <div class="radar-left">
          <div class="radar-kicker mono">CAPABILITY MATRIX</div>
          <div class="radar-title" id="radarName">Pro Profile</div>
          <div class="radar-score tabular" id="radarAvg">88.4</div>
          <div class="radar-btns" id="radarBtns">
            <button type="button" class="radar-btn active" data-p="0">Balanced</button>
            <button type="button" class="radar-btn" data-p="1">Pro</button>
            <button type="button" class="radar-btn" data-p="2">Ultra</button>
          </div>
          <div class="radar-focus mono" id="radarFocus">OPTICS · 92</div>
        </div>
        <div class="radar-viz">
          <canvas id="radarCanvas"></canvas>
        </div>
      </div>
    `,
    css: `
      .radar-card {
        width: min(456px, calc(100% - 26px));
        height: min(276px, calc(100% - 24px));
        padding: 18px 18px 18px 20px;
        border-radius: 22px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 22px 48px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.08);
        display: grid;
        grid-template-columns: 148px 1fr;
        gap: 12px;
        align-items: center;
      }
      [data-theme="light"] .radar-card {
        box-shadow: 0 16px 36px rgba(15, 23, 42, 0.08);
      }
      .radar-left {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .radar-kicker {
        font-size: 9px;
        font-weight: 700;
        letter-spacing: 0.13em;
        color: var(--ink-3);
      }
      .radar-title {
        font-size: 16px;
        font-weight: 650;
        color: var(--ink);
      }
      .radar-score {
        font-size: 32px;
        font-weight: 680;
        letter-spacing: -0.03em;
        line-height: 1;
        color: var(--accent);
      }
      .radar-btns {
        display: flex;
        flex-direction: column;
        gap: 5px;
        margin-top: 4px;
      }
      .radar-btn {
        text-align: left;
        padding: 6px 10px;
        border-radius: 9px;
        border: 1px solid var(--line);
        background: var(--card-surface);
        color: var(--ink-2);
        font-size: 11px;
        font-weight: 600;
        cursor: pointer;
        transition: all 160ms ease;
      }
      .radar-btn.active {
        border-color: var(--accent);
        color: var(--ink);
        background: rgba(56, 189, 248, 0.14);
      }
      .radar-focus {
        font-size: 10px;
        color: var(--ink-2);
        margin-top: 2px;
      }
      .radar-viz {
        position: relative;
        width: 100%;
        height: 100%;
        cursor: pointer;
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
      const nameEl = document.getElementById('radarName');
      const avgEl = document.getElementById('radarAvg');
      const focusEl = document.getElementById('radarFocus');
      const btns = Array.from(document.querySelectorAll('.radar-btn'));

      const axes = ['SPEED', 'OPTICS', 'PHYSICS', 'CLARITY', 'POWER', 'CRAFT'];
      const profiles = [
        { name: 'Balanced', vals: [0.76, 0.72, 0.80, 0.78, 0.70, 0.82] },
        { name: 'Pro Studio', vals: [0.92, 0.88, 0.74, 0.94, 0.68, 0.90] },
        { name: 'Ultra Core', vals: [0.85, 0.96, 0.95, 0.86, 0.93, 0.97] }
      ];
      let activeIdx = 0;
      let hoverAxis = -1;
      let autoTimer = 0;
      const springs = profiles[0].vals.map((v) => new FORMA.Spring(v, { stiffness: Number(FORMA.params.stiffness) || 200, damping: 18 }));
      const idle = FORMA.createIdleController(card, 2400);
      let w = 0, h = 0, dpr = 1;

      function setProfile(idx) {
        activeIdx = idx;
        btns.forEach((b, i) => b.classList.toggle('active', i === idx));
        nameEl.textContent = profiles[idx].name;
        profiles[idx].vals.forEach((v, i) => springs[i].set(v));
      }

      btns.forEach((b) => {
        b.addEventListener('click', () => {
          idle.markInput();
          setProfile(Number(b.dataset.p));
        });
      });

      canvas.addEventListener('click', () => {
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
        const k = Number(params.stiffness) || 200;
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
        if (idle.idle) {
          autoTimer += dt;
          if (autoTimer > 2.2) {
            autoTimer = 0;
            setProfile((activeIdx + 1) % profiles.length);
          }
        } else {
          autoTimer = 0;
        }

        const accent = String(FORMA.params.accent || '#38bdf8');
        const showPulse = FORMA.params.pulse !== false;
        const dark = FORMA.theme === 'dark';

        const vals = springs.map((s) => FORMA.clamp(s.step(dt), 0.1, 1.05));
        const avg = (vals.reduce((a, b) => a + b, 0) / 6) * 100;
        avgEl.textContent = avg.toFixed(1);
        const hi = hoverAxis >= 0 ? hoverAxis : Math.floor(Math.max(0, elapsed) * 0.8) % 6;
        focusEl.textContent = axes[hi] + ' · ' + Math.round(vals[hi] * 100);

        ctx.save();
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, w, h);

        const cx = w * 0.5;
        const cy = h * 0.5;
        const maxR = Math.min(w, h) * 0.37;

        // Concentric hex rings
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
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.09)' : 'rgba(15,23,42,0.09)';
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        // Radar expanding pulse ring
        if (showPulse) {
          const p = (Math.max(0, elapsed) * 0.55) % 1;
          ctx.beginPath();
          for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
            const x = cx + Math.cos(a) * (maxR * p);
            const y = cy + Math.sin(a) * (maxR * p);
            if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          ctx.closePath();
          ctx.strokeStyle = accent;
          ctx.globalAlpha = (1 - p) * 0.45;
          ctx.lineWidth = 1.4;
          ctx.stroke();
          ctx.globalAlpha = 1;
        }

        // Axis spokes & labels
        ctx.font = '600 9px -apple-system, BlinkMacSystemFont, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(cx + Math.cos(a) * maxR, cy + Math.sin(a) * maxR);
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.08)';
          ctx.lineWidth = 1;
          ctx.stroke();

          const lx = cx + Math.cos(a) * (maxR + 18);
          const ly = cy + Math.sin(a) * (maxR + 15);
          ctx.fillStyle = i === hi ? accent : (dark ? '#8e8e93' : '#6e6e73');
          ctx.fillText(axes[i], lx, ly);
        }

        // Morphed polygon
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
        ctx.fillStyle = accent + (dark ? '30' : '24');
        ctx.fill();
        ctx.strokeStyle = accent;
        ctx.lineWidth = 2.2;
        ctx.shadowColor = accent;
        ctx.shadowBlur = dark ? 14 : 6;
        ctx.stroke();
        ctx.restore();

        // Vertex dots
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
          const rr = vals[i] * maxR;
          const x = cx + Math.cos(a) * rr;
          const y = cy + Math.sin(a) * rr;
          ctx.beginPath();
          ctx.arc(x, y, i === hi ? 4.8 : 3.2, 0, Math.PI * 2);
          ctx.fillStyle = i === hi ? '#ffffff' : accent;
          ctx.strokeStyle = accent;
          ctx.lineWidth = 2;
          ctx.fill();
          ctx.stroke();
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
    summaryZh: '7 条圆角对比柱状图以交错阻尼弹簧物理升起，并带悬停数值气泡。',
    summaryEn: '7 comparison bars rising with staggered damped spring physics & hover tooltip.',
    tags: ['卡片', '弹簧动画', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '主柱色', labelEn: 'Bar Color', type: 'color', defaultValue: '#007aff' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 240, min: 130, max: 360, step: 10 },
      { key: 'damping', labelZh: '弹簧阻尼', labelEn: 'Damping', type: 'range', defaultValue: 19, min: 11, max: 30, step: 1 },
    ],
    html: `
      <div class="sbar-card" id="sbarCard">
        <div class="sbar-head">
          <div>
            <div class="sbar-kicker">WEEKLY THROUGHPUT</div>
            <div class="sbar-title">Daily Build Runs</div>
          </div>
          <div class="sbar-pills" id="sbarPills">
            <button type="button" class="sbar-pill active" data-s="0">Current</button>
            <button type="button" class="sbar-pill" data-s="1">Prior</button>
            <button type="button" class="sbar-pill" data-s="2">Goal</button>
          </div>
        </div>
        <div class="sbar-plot" id="sbarPlot">
          <div class="sbar-grid"><span></span><span></span><span></span></div>
          <div class="sbar-cols" id="sbarCols"></div>
          <div class="sbar-tip tabular" id="sbarTip">Thu · 92 runs</div>
        </div>
      </div>
    `,
    css: `
      .sbar-card {
        width: min(444px, calc(100% - 28px));
        padding: 18px 20px 16px;
        border-radius: 22px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 18px 40px rgba(15, 23, 42, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.85);
      }
      [data-theme="dark"] .sbar-card {
        box-shadow: 0 22px 46px rgba(0, 0, 0, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.07);
      }
      .sbar-head {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 16px;
      }
      .sbar-kicker {
        font-size: 9.5px;
        font-weight: 700;
        letter-spacing: 0.12em;
        color: var(--ink-3);
      }
      .sbar-title {
        font-size: 15px;
        font-weight: 650;
        color: var(--ink);
        margin-top: 2px;
      }
      .sbar-pills {
        display: inline-flex;
        padding: 3px;
        border-radius: 10px;
        background: var(--card-surface);
        border: 1px solid var(--line);
        gap: 2px;
      }
      .sbar-pill {
        border: 0;
        background: transparent;
        color: var(--ink-2);
        font-size: 11px;
        font-weight: 600;
        padding: 4px 9px;
        border-radius: 7px;
        cursor: pointer;
        transition: all 160ms ease;
      }
      .sbar-pill.active {
        background: var(--card-bg);
        color: var(--ink);
        box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);
      }
      .sbar-plot {
        position: relative;
        height: 174px;
        padding-top: 24px;
      }
      .sbar-grid {
        position: absolute;
        left: 0;
        right: 0;
        top: 24px;
        bottom: 24px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        pointer-events: none;
      }
      .sbar-grid span {
        height: 1px;
        background: var(--line);
      }
      .sbar-cols {
        position: relative;
        z-index: 1;
        height: 100%;
        display: grid;
        grid-template-columns: repeat(7, 1fr);
        gap: 10px;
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
        max-width: 34px;
        height: 122px;
        display: flex;
        align-items: flex-end;
        border-radius: 9px;
        background: var(--card-surface);
        padding: 2px;
      }
      .sbar-fill {
        width: 100%;
        height: 100%;
        border-radius: 7px;
        background: var(--accent);
        transform-origin: center bottom;
        will-change: transform, opacity;
        transition: opacity 150ms ease;
      }
      .sbar-lbl {
        margin-top: 7px;
        font-size: 10.5px;
        font-weight: 600;
        color: var(--ink-3);
        transition: color 150ms ease;
      }
      .sbar-col.is-active .sbar-lbl {
        color: var(--ink);
      }
      .sbar-tip {
        position: absolute;
        top: 0;
        left: 0;
        padding: 3px 9px;
        border-radius: 999px;
        background: var(--ink);
        color: var(--card-bg);
        font-size: 11px;
        font-weight: 650;
        pointer-events: none;
        white-space: nowrap;
        box-shadow: 0 6px 14px rgba(0, 0, 0, 0.14);
        will-change: transform;
      }
    `,
    js: `
      const card = document.getElementById('sbarCard');
      const plot = document.getElementById('sbarPlot');
      const colsWrap = document.getElementById('sbarCols');
      const tip = document.getElementById('sbarTip');
      const pills = Array.from(document.querySelectorAll('.sbar-pill'));

      const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
      const sets = [
        [58, 76, 64, 92, 84, 52, 71],
        [44, 62, 71, 68, 79, 48, 56],
        [75, 85, 80, 95, 90, 68, 82]
      ];
      let setIdx = 0;
      let activeCol = 3;
      let hoverCol = -1;
      let cycleTimer = 0;
      const idle = FORMA.createIdleController(card, 2300);

      const cols = [];
      const fills = [];
      const springs = [];
      const delays = days.map((_, i) => i * 0.045);
      let staggerClock = 0;

      days.forEach((d, i) => {
        const col = document.createElement('div');
        col.className = 'sbar-col';
        col.innerHTML = '<div class="sbar-track"><div class="sbar-fill"></div></div><div class="sbar-lbl">' + d + '</div>';
        colsWrap.appendChild(col);
        cols.push(col);
        fills.push(col.querySelector('.sbar-fill'));
        springs.push(new FORMA.Spring(0.18, {
          stiffness: Number(FORMA.params.stiffness) || 240,
          damping: Number(FORMA.params.damping) || 19
        }));
        col.addEventListener('pointerenter', () => {
          hoverCol = i;
          activeCol = i;
          idle.markInput();
          springs[i].impulse(1.4);
        });
        col.addEventListener('click', () => {
          hoverCol = i;
          activeCol = i;
          idle.markInput();
          setDataset((setIdx + 1) % sets.length);
        });
      });

      plot.addEventListener('pointerleave', () => { hoverCol = -1; });

      function setDataset(idx) {
        setIdx = idx;
        staggerClock = 0;
        pills.forEach((p, i) => p.classList.toggle('active', i === idx));
      }

      pills.forEach((p) => {
        p.addEventListener('click', () => {
          idle.markInput();
          setDataset(Number(p.dataset.s));
        });
      });

      FORMA.onUpdate(({ params }) => {
        const k = Number(params.stiffness) || 240;
        const d = Number(params.damping) || 19;
        springs.forEach((s) => { s.stiffness = k; s.damping = d; });
      });

      const tipXSpring = new FORMA.Spring(160, { stiffness: 260, damping: 24 });

      FORMA.createLoop(({ dt, elapsed }) => {
        staggerClock += dt;
        if (idle.idle) {
          cycleTimer += dt;
          if (cycleTimer > 2.3) {
            cycleTimer = 0;
            setDataset((setIdx + 1) % sets.length);
          }
          activeCol = Math.floor(Math.max(0, elapsed) * 1.15) % days.length;
        } else {
          cycleTimer = 0;
        }

        const accent = String(FORMA.params.accent || '#007aff');
        const currentTargets = sets[setIdx];

        for (let i = 0; i < days.length; i++) {
          if (staggerClock >= delays[i]) {
            springs[i].set(currentTargets[i] / 100);
          }
          const v = FORMA.clamp(springs[i].step(dt), 0.06, 1.06);
          const isHi = i === activeCol;
          cols[i].classList.toggle('is-active', isHi);
          fills[i].style.background = accent;
          fills[i].style.opacity = isHi ? '1' : '0.45';
          fills[i].style.transform = 'scaleY(' + v.toFixed(4) + ')';
        }

        const hiIdx = hoverCol >= 0 ? hoverCol : activeCol;
        const colRect = cols[hiIdx].getBoundingClientRect();
        const plotRect = plot.getBoundingClientRect();
        const tipW = tip.offsetWidth || 86;
        const targetX = FORMA.clamp(colRect.left - plotRect.left + colRect.width / 2 - tipW / 2, 0, Math.max(0, plotRect.width - tipW));
        tipXSpring.set(targetX);
        const tx = tipXSpring.step(dt);
        tip.textContent = days[hiIdx] + ' · ' + currentTargets[hiIdx] + ' runs';
        tip.style.transform = 'translate3d(' + tx.toFixed(1) + 'px, 0, 0)';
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
    summaryZh: '磨砂黑曜石屏幕上的双通道实时波形监测器，带精准频率与峰峰值读数。',
    summaryEn: 'Dual-channel real-time waveform monitor on matte obsidian screen with frequency readout.',
    tags: ['暗黑质感', '光学材质', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: 'CH1 通道色', labelEn: 'CH1 Color', type: 'color', defaultValue: '#38bdf8' },
      { key: 'timebase', labelZh: '时基倍率', labelEn: 'Timebase', type: 'range', defaultValue: 1.2, min: 0.5, max: 2.4, step: 0.1 },
      { key: 'dualTrace', labelZh: '双通道叠加', labelEn: 'Dual Trace', type: 'toggle', defaultValue: true },
    ],
    html: `
      <div class="osc-shell" id="oscShell">
        <div class="osc-bar">
          <div class="osc-chs">
            <span class="osc-tag ch1 mono"><i id="ch1Dot"></i>CH1 <b id="ch1Freq">1.42 kHz</b></span>
            <span class="osc-tag ch2 mono"><i></i>CH2 <b id="ch2Vpp">3.28 Vpp</b></span>
          </div>
          <span class="osc-trig mono" id="oscTrig">TRIG AUTO</span>
        </div>
        <div class="osc-screen" id="oscScreen">
          <canvas id="oscCanvas"></canvas>
        </div>
      </div>
    `,
    css: `
      .osc-shell {
        width: min(448px, calc(100% - 28px));
        padding: 15px 17px 17px;
        border-radius: 22px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 22px 48px rgba(0, 0, 0, 0.32), inset 0 1px 0 rgba(255, 255, 255, 0.08);
      }
      [data-theme="light"] .osc-shell {
        box-shadow: 0 16px 36px rgba(15, 23, 42, 0.08);
      }
      .osc-bar {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 11px;
        gap: 8px;
      }
      .osc-chs {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
      }
      .osc-tag {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        font-size: 10.5px;
        color: var(--ink-2);
        padding: 3px 8px;
        border-radius: 8px;
        background: var(--card-surface);
        border: 1px solid var(--line);
      }
      .osc-tag b {
        color: var(--ink);
        font-weight: 650;
      }
      .osc-tag i {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        display: inline-block;
      }
      .osc-tag.ch1 i { background: var(--accent); }
      .osc-tag.ch2 i { background: #30d158; }
      .osc-trig {
        font-size: 9.5px;
        font-weight: 700;
        letter-spacing: 0.08em;
        color: var(--ink-3);
      }
      .osc-screen {
        position: relative;
        width: 100%;
        height: 196px;
        border-radius: 14px;
        background: var(--card-surface);
        border: 1px solid var(--line);
        overflow: hidden;
        cursor: ew-resize;
        touch-action: none;
      }
      #oscCanvas {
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
      const ch2Vpp = document.getElementById('ch2Vpp');
      const trigEl = document.getElementById('oscTrig');
      const ch1Dot = document.getElementById('ch1Dot');

      const idle = FORMA.createIdleController(screen, 2200);
      const freqSpring = new FORMA.Spring(1.4, { stiffness: 180, damping: 20 });
      const ampSpring = new FORMA.Spring(1.0, { stiffness: 180, damping: 20 });
      let paused = false;
      let simTime = 0;
      let w = 0, h = 0, dpr = 1;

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
        freqSpring.set(0.7 + nx * 2.2);
        ampSpring.set(0.65 + (1 - ny) * 0.7);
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
        trigEl.textContent = paused ? 'TRIG HOLD' : 'TRIG AUTO';
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        syncSize();
        if (!paused) simTime += dt;
        if (idle.idle) {
          paused = false;
          trigEl.textContent = 'TRIG AUTO';
          freqSpring.set(1.45 + 0.45 * Math.sin(elapsed * 0.7));
          ampSpring.set(0.95 + 0.18 * Math.cos(elapsed * 1.1));
        }

        const freq = freqSpring.step(dt);
        const amp = ampSpring.step(dt);
        const tb = Number(FORMA.params.timebase) || 1.2;
        const dual = FORMA.params.dualTrace !== false;
        const accent = String(FORMA.params.accent || '#38bdf8');
        const dark = FORMA.theme === 'dark';

        ch1Dot.style.background = accent;
        ch1Freq.textContent = (freq * tb).toFixed(2) + ' kHz';
        ch2Vpp.textContent = (2.4 + amp * 1.1).toFixed(2) + ' Vpp';

        ctx.save();
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, w, h);

        // Precision graticule
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.06)' : 'rgba(15,23,42,0.07)';
        ctx.lineWidth = 1;
        const cols = 10, rows = 6;
        for (let i = 1; i < cols; i++) {
          const x = (w / cols) * i;
          ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
        }
        for (let j = 1; j < rows; j++) {
          const y = (h / rows) * j;
          ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
        }

        // Center axis ticks
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.14)' : 'rgba(15,23,42,0.15)';
        ctx.beginPath();
        ctx.moveTo(0, h * 0.5); ctx.lineTo(w, h * 0.5);
        ctx.stroke();

        const cy = h * 0.5;
        const maxA = h * 0.34;
        const pts = 180;

        // Channel 2 (Emerald)
        if (dual) {
          ctx.save();
          ctx.beginPath();
          for (let i = 0; i <= pts; i++) {
            const u = i / pts;
            const x = u * w;
            const env = 0.68 + 0.32 * Math.sin(u * Math.PI * 2 + simTime * 1.4);
            const y = cy + Math.sin(u * Math.PI * 4 * tb * 0.85 - simTime * 4.2 + 1.1) * maxA * 0.58 * amp * env;
            if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          ctx.strokeStyle = dark ? '#30d158' : '#16a34a';
          ctx.lineWidth = 1.9;
          ctx.shadowColor = '#30d158';
          ctx.shadowBlur = dark ? 10 : 4;
          ctx.stroke();
          ctx.restore();
        }

        // Channel 1 (Accent)
        ctx.save();
        ctx.beginPath();
        for (let i = 0; i <= pts; i++) {
          const u = i / pts;
          const x = u * w;
          const y = cy + (
            Math.sin(u * Math.PI * 5 * freq * tb - simTime * 5.6) * 0.72 +
            Math.sin(u * Math.PI * 11 * tb + simTime * 2.4) * 0.22
          ) * maxA * amp;
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = accent;
        ctx.lineWidth = 2.3;
        ctx.shadowColor = accent;
        ctx.shadowBlur = dark ? 14 : 6;
        ctx.stroke();
        ctx.restore();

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
    summaryZh: '半透明光学质感环形进度仪，带沿弧扫过的镜面高光与中心等宽统计数字。',
    summaryEn: 'Translucent ring sweeping completion percentage with specular glint & tabular center stat.',
    tags: ['光学材质', '弹簧动画', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '折射光色', labelEn: 'Ring Color', type: 'color', defaultValue: '#007aff' },
      { key: 'strokeWidth', labelZh: '环壁厚度', labelEn: 'Thickness', type: 'range', defaultValue: 22, min: 14, max: 28, step: 2, unit: 'px' },
      { key: 'glint', labelZh: '镜面流光', labelEn: 'Specular Glint', type: 'toggle', defaultValue: true },
    ],
    html: `
      <div class="ring-card" id="ringCard">
        <div class="ring-wrap" id="ringWrap">
          <svg class="ring-svg" viewBox="0 0 220 220">
            <defs>
              <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" id="rg0" stop-color="#38bdf8"/>
                <stop offset="55%" id="rg1" stop-color="#007aff"/>
                <stop offset="100%" id="rg2" stop-color="#5856d6"/>
              </linearGradient>
              <filter id="ringGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="4" result="b"/>
                <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
              </filter>
            </defs>
            <circle class="ring-bevel" cx="110" cy="110" r="82" fill="none"/>
            <circle id="ringTrack" cx="110" cy="110" r="82" fill="none"/>
            <circle id="ringProg" cx="110" cy="110" r="82" fill="none" stroke="url(#ringGrad)" stroke-linecap="round" transform="rotate(-90 110 110)" filter="url(#ringGlow)"/>
            <circle id="ringGlint" cx="110" cy="28" r="5.5" fill="#ffffff" opacity="0.9"/>
          </svg>
          <div class="ring-center">
            <div class="ring-pct tabular" id="ringPct">78%</div>
            <div class="ring-sub" id="ringSub">Synced · 4.2 GB</div>
          </div>
        </div>
        <div class="ring-hint">Click or drag around ring</div>
      </div>
    `,
    css: `
      .ring-card {
        width: min(320px, calc(100% - 28px));
        height: min(290px, calc(100% - 22px));
        border-radius: 26px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 20px 44px rgba(15, 23, 42, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.9);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 6px;
        cursor: pointer;
        touch-action: none;
      }
      [data-theme="dark"] .ring-card {
        box-shadow: 0 22px 48px rgba(0, 0, 0, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.08);
      }
      .ring-wrap {
        position: relative;
        width: 214px;
        height: 214px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .ring-svg {
        width: 100%;
        height: 100%;
        overflow: visible;
      }
      .ring-bevel {
        stroke: var(--line);
        stroke-width: 28;
        opacity: 0.45;
      }
      #ringTrack {
        stroke: var(--card-surface);
      }
      .ring-center {
        position: absolute;
        text-align: center;
        pointer-events: none;
      }
      .ring-pct {
        font-size: 40px;
        font-weight: 680;
        letter-spacing: -0.04em;
        line-height: 1;
        color: var(--ink);
      }
      .ring-sub {
        margin-top: 6px;
        font-size: 11px;
        font-weight: 500;
        color: var(--ink-2);
      }
      .ring-hint {
        font-size: 10.5px;
        color: var(--ink-3);
      }
    `,
    js: `
      const card = document.getElementById('ringCard');
      const wrap = document.getElementById('ringWrap');
      const track = document.getElementById('ringTrack');
      const prog = document.getElementById('ringProg');
      const glintEl = document.getElementById('ringGlint');
      const pctEl = document.getElementById('ringPct');
      const subEl = document.getElementById('ringSub');
      const rg0 = document.getElementById('rg0');
      const rg1 = document.getElementById('rg1');

      const R = 82;
      const C = 2 * Math.PI * R;
      prog.setAttribute('stroke-dasharray', C.toFixed(2));

      const idle = FORMA.createIdleController(card, 2200);
      const spring = new FORMA.Spring(0.74, { stiffness: 165, damping: 20 });
      const stops = [0.34, 0.62, 0.84, 0.96];
      let stopIdx = 2;
      let dragging = false;

      function setFromAngle(e) {
        const r = wrap.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        let a = Math.atan2(dy, dx) + Math.PI / 2;
        if (a < 0) a += Math.PI * 2;
        spring.set(FORMA.clamp(a / (Math.PI * 2), 0.05, 0.99));
      }

      card.addEventListener('pointerdown', (e) => { dragging = true; idle.markInput(); setFromAngle(e); });
      card.addEventListener('pointermove', (e) => {
        if (dragging) { idle.markInput(); setFromAngle(e); }
      });
      window.addEventListener('pointerup', () => { dragging = false; });
      card.addEventListener('click', () => {
        idle.markInput();
        stopIdx = (stopIdx + 1) % stops.length;
        spring.set(stops[stopIdx]);
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          const target = 0.56 + 0.36 * Math.sin(elapsed * 0.85);
          spring.set(FORMA.clamp(target, 0.14, 0.96));
        }

        const v = FORMA.clamp(spring.step(dt), 0.02, 1);
        const sw = Number(FORMA.params.strokeWidth) || 22;
        const accent = String(FORMA.params.accent || '#007aff');
        const showGlint = FORMA.params.glint !== false;

        track.setAttribute('stroke-width', String(sw));
        prog.setAttribute('stroke-width', String(sw));
        rg0.setAttribute('stop-color', accent);
        rg1.setAttribute('stop-color', accent);

        const offset = C * (1 - v);
        prog.setAttribute('stroke-dashoffset', offset.toFixed(2));

        // Specular glint riding near the leading cap
        const headA = -Math.PI / 2 + v * Math.PI * 2;
        const gx = 110 + Math.cos(headA) * R;
        const gy = 110 + Math.sin(headA) * R;
        glintEl.setAttribute('cx', gx.toFixed(1));
        glintEl.setAttribute('cy', gy.toFixed(1));
        glintEl.setAttribute('r', (sw * 0.23).toFixed(1));
        glintEl.setAttribute('opacity', showGlint ? (0.65 + 0.3 * Math.sin(elapsed * 4)).toFixed(2) : '0');

        const pct = Math.round(v * 100);
        pctEl.textContent = pct + '%';
        subEl.textContent = (pct >= 92 ? 'Complete · ' : 'Synced · ') + (v * 5.4).toFixed(1) + ' GB';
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
    summaryZh: '12×6 活跃度点阵热力矩阵，呼吸式涟漪明暗变化并在指针扫过时浮现详单。',
    summaryEn: '12×6 activity dot matrix rippling intensity & showing tooltip on pointer sweep.',
    tags: ['暗黑质感', '微交互', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '热力主色', labelEn: 'Heat Color', type: 'color', defaultValue: '#30d158' },
      { key: 'ripple', labelZh: '有机波纹', labelEn: 'Ripple Wave', type: 'toggle', defaultValue: true },
      { key: 'contrast', labelZh: '热力对比度', labelEn: 'Contrast', type: 'range', defaultValue: 1.0, min: 0.7, max: 1.5, step: 0.1 },
    ],
    html: `
      <div class="dhm-card" id="dhmCard">
        <div class="dhm-head">
          <div>
            <div class="dhm-kicker mono">CLUSTER ACTIVITY</div>
            <div class="dhm-title">12×6 Event Density</div>
          </div>
          <div class="dhm-badge mono" id="dhmBadge">THU · 14:00 · 84 ev</div>
        </div>
        <div class="dhm-grid" id="dhmGrid"></div>
        <div class="dhm-foot">
          <span class="mono">00:00</span>
          <div class="dhm-scale"><span>Low</span><i id="sc1"></i><i id="sc2"></i><i id="sc3"></i><i id="sc4"></i><span>Peak</span></div>
          <span class="mono">22:00</span>
        </div>
      </div>
    `,
    css: `
      .dhm-card {
        width: min(448px, calc(100% - 28px));
        padding: 18px 20px 16px;
        border-radius: 22px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 22px 48px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.08);
      }
      [data-theme="light"] .dhm-card {
        box-shadow: 0 16px 36px rgba(15, 23, 42, 0.08);
      }
      .dhm-head {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 14px;
        gap: 8px;
      }
      .dhm-kicker {
        font-size: 9px;
        font-weight: 700;
        letter-spacing: 0.13em;
        color: var(--ink-3);
      }
      .dhm-title {
        font-size: 15px;
        font-weight: 650;
        color: var(--ink);
        margin-top: 2px;
      }
      .dhm-badge {
        font-size: 10.5px;
        font-weight: 600;
        padding: 4px 10px;
        border-radius: 999px;
        background: var(--card-surface);
        border: 1px solid var(--line);
        color: var(--ink);
        white-space: nowrap;
      }
      .dhm-grid {
        display: grid;
        grid-template-columns: repeat(12, 1fr);
        gap: 8px;
        padding: 12px;
        border-radius: 14px;
        background: var(--card-surface);
        border: 1px solid var(--line);
        cursor: crosshair;
      }
      .dhm-cell {
        aspect-ratio: 1;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .dhm-dot {
        width: 100%;
        height: 100%;
        border-radius: 50%;
        will-change: transform, opacity;
        transition: box-shadow 140ms ease;
      }
      .dhm-foot {
        margin-top: 12px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: 10px;
        color: var(--ink-3);
      }
      .dhm-scale {
        display: flex;
        align-items: center;
        gap: 5px;
      }
      .dhm-scale i {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        display: inline-block;
      }
    `,
    js: `
      const card = document.getElementById('dhmCard');
      const grid = document.getElementById('dhmGrid');
      const badge = document.getElementById('dhmBadge');
      const scDots = [1, 2, 3, 4].map((n) => document.getElementById('sc' + n));

      const COLS = 12, ROWS = 6;
      const dayNames = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
      const baseData = [];
      const dots = [];

      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          const v = 0.25 + 0.45 * Math.sin(c * 0.55 + r * 0.9) * Math.cos(r * 0.5 - c * 0.25) + 0.25 * ((r * 7 + c * 13) % 11) / 10;
          baseData.push(FORMA.clamp(v, 0.12, 0.98));
          const cell = document.createElement('div');
          cell.className = 'dhm-cell';
          const dot = document.createElement('div');
          dot.className = 'dhm-dot';
          cell.appendChild(dot);
          grid.appendChild(cell);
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
          baseData[i] = FORMA.clamp(baseData[(i + 5) % baseData.length], 0.12, 0.98);
        }
      });

      FORMA.createLoop(({ elapsed }) => {
        const accent = String(FORMA.params.accent || '#30d158');
        const doRipple = FORMA.params.ripple !== false;
        const contrast = Number(FORMA.params.contrast) || 1.0;
        const dark = FORMA.theme === 'dark';

        scDots.forEach((d, idx) => {
          d.style.background = accent;
          d.style.opacity = String(0.2 + idx * 0.26);
        });

        const activeIdx = hoverIdx >= 0 ? hoverIdx : (Math.floor(Math.max(0, elapsed) * 2.2) % (COLS * ROWS));
        const aRow = Math.floor(activeIdx / COLS);
        const aCol = activeIdx % COLS;

        for (let r = 0; r < ROWS; r++) {
          for (let c = 0; c < COLS; c++) {
            const idx = r * COLS + c;
            const wave = doRipple ? (0.14 * Math.sin(c * 0.65 - elapsed * 2.8 + r * 0.45)) : 0;
            const inten = FORMA.clamp((baseData[idx] + wave) * contrast, 0.1, 1);
            const isFocus = idx === activeIdx;
            const isCross = (r === aRow || c === aCol) && hoverIdx >= 0;
            const scale = isFocus ? 1.24 : (0.48 + inten * 0.52);

            const dot = dots[idx];
            dot.style.background = accent;
            dot.style.opacity = String(isFocus ? 1 : FORMA.clamp(0.14 + inten * 0.8 + (isCross ? 0.12 : 0), 0.12, 0.98));
            dot.style.transform = 'scale(' + scale.toFixed(3) + ')';
            dot.style.boxShadow = isFocus ? ('0 0 12px ' + accent) : (inten > 0.78 && dark ? ('0 0 8px ' + accent + '66') : 'none');
          }
        }

        const events = Math.round(baseData[activeIdx] * 112);
        const hr = String(aCol * 2).padStart(2, '0') + ':00';
        badge.textContent = dayNames[aRow] + ' · ' + hr + ' · ' + events + ' ev';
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
    summaryZh: '横向基准性能对比柱卡，清晰对比方案 A 与方案 B 并带动态 +42% 增益胶囊。',
    summaryEn: 'Clean horizontal benchmark bars comparing Plan A vs Plan B with animated +42% delta pill.',
    tags: ['卡片', '弹簧动画', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '优势柱色', labelEn: 'Primary Color', type: 'color', defaultValue: '#007aff' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 210, min: 130, max: 340, step: 10 },
      { key: 'showDelta', labelZh: '显示增益胶囊', labelEn: 'Delta Pill', type: 'toggle', defaultValue: true },
    ],
    html: `
      <div class="cmp-card" id="cmpCard">
        <div class="cmp-head">
          <div>
            <div class="cmp-kicker">BENCHMARK SUITE</div>
            <div class="cmp-title" id="cmpSuite">GPU Shader Render</div>
          </div>
          <div class="cmp-delta tabular" id="cmpDelta">+42%</div>
        </div>
        <div class="cmp-rows">
          <div class="cmp-row">
            <div class="cmp-row-top">
              <span class="cmp-name">Plan A · Silicon Engine</span>
              <span class="cmp-val tabular" id="valA">142 fps</span>
            </div>
            <div class="cmp-track"><div class="cmp-bar primary" id="barA"></div></div>
          </div>
          <div class="cmp-row">
            <div class="cmp-row-top">
              <span class="cmp-name">Plan B · Baseline</span>
              <span class="cmp-val tabular" id="valB">100 fps</span>
            </div>
            <div class="cmp-track"><div class="cmp-bar secondary" id="barB"></div></div>
          </div>
        </div>
        <div class="cmp-tabs" id="cmpTabs">
          <button type="button" class="cmp-tab active" data-i="0">Render</button>
          <button type="button" class="cmp-tab" data-i="1">Compile</button>
          <button type="button" class="cmp-tab" data-i="2">Export</button>
        </div>
      </div>
    `,
    css: `
      .cmp-card {
        width: min(444px, calc(100% - 28px));
        padding: 20px 22px 18px;
        border-radius: 22px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 18px 40px rgba(15, 23, 42, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.85);
      }
      [data-theme="dark"] .cmp-card {
        box-shadow: 0 22px 46px rgba(0, 0, 0, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.07);
      }
      .cmp-head {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 18px;
      }
      .cmp-kicker {
        font-size: 9.5px;
        font-weight: 700;
        letter-spacing: 0.12em;
        color: var(--ink-3);
      }
      .cmp-title {
        font-size: 16px;
        font-weight: 650;
        color: var(--ink);
        margin-top: 2px;
      }
      .cmp-delta {
        font-size: 14px;
        font-weight: 700;
        padding: 5px 12px;
        border-radius: 999px;
        background: rgba(52, 199, 89, 0.14);
        color: var(--apple-green);
        border: 1px solid rgba(52, 199, 89, 0.28);
        will-change: transform;
      }
      .cmp-rows {
        display: flex;
        flex-direction: column;
        gap: 14px;
      }
      .cmp-row-top {
        display: flex;
        justify-content: space-between;
        align-items: baseline;
        margin-bottom: 6px;
      }
      .cmp-name {
        font-size: 12.5px;
        font-weight: 600;
        color: var(--ink-2);
      }
      .cmp-val {
        font-size: 13px;
        font-weight: 700;
        color: var(--ink);
      }
      .cmp-track {
        height: 16px;
        border-radius: 999px;
        background: var(--card-surface);
        border: 1px solid var(--line);
        padding: 2px;
        overflow: hidden;
      }
      .cmp-bar {
        height: 100%;
        width: 100%;
        border-radius: 999px;
        transform-origin: left center;
        will-change: transform;
      }
      .cmp-bar.primary {
        background: var(--accent);
      }
      .cmp-bar.secondary {
        background: var(--ink-3);
        opacity: 0.42;
      }
      .cmp-tabs {
        margin-top: 18px;
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 6px;
        padding: 4px;
        border-radius: 12px;
        background: var(--card-surface);
        border: 1px solid var(--line);
      }
      .cmp-tab {
        border: 0;
        background: transparent;
        color: var(--ink-2);
        font-size: 11.5px;
        font-weight: 650;
        padding: 6px 0;
        border-radius: 8px;
        cursor: pointer;
        transition: all 160ms ease;
      }
      .cmp-tab.active {
        background: var(--card-bg);
        color: var(--ink);
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
      }
    `,
    js: `
      const card = document.getElementById('cmpCard');
      const suiteEl = document.getElementById('cmpSuite');
      const deltaEl = document.getElementById('cmpDelta');
      const barA = document.getElementById('barA');
      const barB = document.getElementById('barB');
      const valA = document.getElementById('valA');
      const valB = document.getElementById('valB');
      const tabs = Array.from(document.querySelectorAll('.cmp-tab'));

      const suites = [
        { title: 'GPU Shader Render', a: 142, b: 100, max: 160, unit: ' fps' },
        { title: 'Incremental Compile', a: 94, b: 58, max: 110, unit: ' ops/s' },
        { title: 'ProRes 4K Export', a: 186, b: 112, max: 210, unit: ' MB/s' }
      ];
      let idx = 0;
      let timer = 0;
      const idle = FORMA.createIdleController(card, 2400);

      const sprA = new FORMA.Spring(0.88, { stiffness: Number(FORMA.params.stiffness) || 210, damping: 20 });
      const sprB = new FORMA.Spring(0.62, { stiffness: Number(FORMA.params.stiffness) || 210, damping: 22 });
      const sprDelta = new FORMA.Spring(42, { stiffness: 180, damping: 20 });
      const pillPop = new FORMA.Spring(1, { stiffness: 320, damping: 16 });

      function selectSuite(i) {
        idx = i;
        tabs.forEach((t, k) => t.classList.toggle('active', k === i));
        const s = suites[i];
        suiteEl.textContent = s.title;
        sprA.set(s.a / s.max);
        sprB.set(s.b / s.max);
        sprDelta.set(((s.a - s.b) / s.b) * 100);
        pillPop.impulse(1.8);
      }

      tabs.forEach((t) => {
        t.addEventListener('click', (e) => {
          e.stopPropagation();
          idle.markInput();
          selectSuite(Number(t.dataset.i));
        });
      });

      card.addEventListener('click', () => {
        idle.markInput();
        selectSuite((idx + 1) % suites.length);
      });

      FORMA.onUpdate(({ params }) => {
        const k = Number(params.stiffness) || 210;
        sprA.stiffness = k;
        sprB.stiffness = k;
      });

      FORMA.createLoop(({ dt }) => {
        if (idle.idle) {
          timer += dt;
          if (timer > 2.2) {
            timer = 0;
            selectSuite((idx + 1) % suites.length);
          }
        } else {
          timer = 0;
        }

        const s = suites[idx];
        const a = FORMA.clamp(sprA.step(dt), 0.05, 1.04);
        const b = FORMA.clamp(sprB.step(dt), 0.05, 1.04);
        const d = sprDelta.step(dt);
        const pop = FORMA.clamp(pillPop.step(dt), 0.9, 1.15);

        const accent = String(FORMA.params.accent || '#007aff');
        barA.style.background = accent;
        barA.style.transform = 'scaleX(' + a.toFixed(4) + ')';
        barB.style.transform = 'scaleX(' + b.toFixed(4) + ')';

        valA.textContent = Math.round(a * s.max) + s.unit;
        valB.textContent = Math.round(b * s.max) + s.unit;

        deltaEl.style.opacity = FORMA.params.showDelta === false ? '0' : '1';
        deltaEl.textContent = '+' + Math.round(d) + '%';
        deltaEl.style.transform = 'scale(' + pop.toFixed(3) + ')';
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
    summaryZh: '呼吸脉冲 Apple 绿信号点搭配滚动等宽在线用户计数微胶囊。',
    summaryEn: 'Breathing Apple-green signal dot paired with rolling tabular online user count.',
    tags: ['微交互', '弹簧动画', '光学材质'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '呼吸信号色', labelEn: 'Signal Color', type: 'color', defaultValue: '#34c759' },
      { key: 'rate', labelZh: '更新频率', labelEn: 'Tick Rate', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1 },
      { key: 'showRegion', labelZh: '显示节点标签', labelEn: 'Region Tag', type: 'toggle', defaultValue: true },
    ],
    html: `
      <div class="live-wrap">
        <div class="live-pill" id="livePill">
          <span class="live-beacon">
            <span class="live-ring" id="liveRing"></span>
            <span class="live-dot" id="liveDot"></span>
          </span>
          <div class="live-digits tabular" id="liveDigits"></div>
          <span class="live-lbl">online</span>
          <span class="live-region mono" id="liveRegion">GLOBAL</span>
        </div>
        <div class="live-sub tabular" id="liveSub">Peak today 2,140 · Click to surge</div>
      </div>
    `,
    css: `
      .live-wrap {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 14px;
      }
      .live-pill {
        display: inline-flex;
        align-items: center;
        gap: 12px;
        padding: 14px 22px;
        border-radius: 999px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 18px 38px rgba(15, 23, 42, 0.09), inset 0 1px 0 rgba(255, 255, 255, 0.9);
        cursor: pointer;
        will-change: transform;
      }
      [data-theme="dark"] .live-pill {
        box-shadow: 0 22px 44px rgba(0, 0, 0, 0.38), inset 0 1px 0 rgba(255, 255, 255, 0.09);
      }
      .live-beacon {
        position: relative;
        width: 14px;
        height: 14px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }
      .live-ring {
        position: absolute;
        inset: 0;
        border-radius: 50%;
        background: var(--apple-green);
        will-change: transform, opacity;
      }
      .live-dot {
        position: relative;
        width: 9px;
        height: 9px;
        border-radius: 50%;
        background: var(--apple-green);
      }
      .live-digits {
        display: inline-flex;
        align-items: center;
        font-size: 28px;
        font-weight: 680;
        letter-spacing: -0.02em;
        color: var(--ink);
        height: 32px;
        line-height: 32px;
        overflow: hidden;
      }
      .live-slot {
        position: relative;
        width: 0.62em;
        height: 32px;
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
        height: 32px;
        line-height: 32px;
      }
      .live-lbl {
        font-size: 14px;
        font-weight: 550;
        color: var(--ink-2);
        margin-left: -4px;
      }
      .live-region {
        font-size: 10px;
        font-weight: 700;
        letter-spacing: 0.08em;
        padding: 4px 9px;
        border-radius: 999px;
        background: var(--card-surface);
        border: 1px solid var(--line);
        color: var(--ink-2);
      }
      .live-sub {
        font-size: 11.5px;
        color: var(--ink-3);
      }
    `,
    js: `
      const pill = document.getElementById('livePill');
      const digitsWrap = document.getElementById('liveDigits');
      const ring = document.getElementById('liveRing');
      const dot = document.getElementById('liveDot');
      const regionEl = document.getElementById('liveRegion');
      const subEl = document.getElementById('liveSub');

      const idle = FORMA.createIdleController(pill, 1800);
      let count = 1482;
      let peak = 2140;
      let tickAccum = 0;

      // Build 5-char odometer: X , X X X
      const digitSprings = [
        new FORMA.Spring(1, { stiffness: 220, damping: 24 }),
        new FORMA.Spring(4, { stiffness: 220, damping: 24 }),
        new FORMA.Spring(8, { stiffness: 220, damping: 24 }),
        new FORMA.Spring(2, { stiffness: 220, damping: 24 })
      ];
      const strips = [];

      function buildOdometer() {
        digitsWrap.innerHTML = '';
        let dIdx = 0;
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
            dIdx++;
          }
          digitsWrap.appendChild(slot);
        }
      }
      buildOdometer();

      const scaleSpring = new FORMA.Spring(1, { stiffness: 360, damping: 20 });

      function setCount(val) {
        count = FORMA.clamp(Math.round(val), 1000, 9999);
        if (count > peak) peak = count;
        const str = String(count).padStart(4, '0');
        for (let i = 0; i < 4; i++) {
          digitSprings[i].set(Number(str[i]));
        }
        subEl.textContent = 'Peak today ' + peak.toLocaleString('en-US') + ' · Click to surge';
      }

      pill.addEventListener('pointerdown', () => {
        idle.markInput();
        scaleSpring.set(0.96);
      });
      window.addEventListener('pointerup', () => { scaleSpring.set(1); });
      pill.addEventListener('click', () => {
        idle.markInput();
        scaleSpring.impulse(1.1);
        setCount(count + 24 + Math.floor(Math.random() * 48));
      });
      pill.addEventListener('pointerenter', () => {
        idle.markInput();
        setCount(count + 7);
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const rate = Number(FORMA.params.rate) || 1.0;
        tickAccum += dt * rate;
        if (tickAccum > 0.65) {
          tickAccum = 0;
          const delta = Math.round(Math.sin(elapsed * 1.9) * 11 + Math.cos(elapsed * 3.7) * 5);
          setCount(count + (delta === 0 ? 3 : delta));
        }

        const accent = String(FORMA.params.accent || '#34c759');
        dot.style.background = accent;
        ring.style.background = accent;
        regionEl.style.display = FORMA.params.showRegion === false ? 'none' : 'inline-block';

        // Smooth radar pulse
        const p = (Math.max(0, elapsed) * 0.9) % 1;
        ring.style.transform = 'scale(' + (1 + p * 1.9).toFixed(3) + ')';
        ring.style.opacity = ((1 - p) * 0.55).toFixed(3);

        for (let i = 0; i < 4; i++) {
          const d = digitSprings[i].step(dt);
          strips[i].style.transform = 'translate3d(0, ' + (-d * 32).toFixed(2) + 'px, 0)';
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
    summaryZh: '紧凑的 14×5 贡献度微网格热力卡片，支持悬停高亮放大与每日统计摘要。',
    summaryEn: 'Compact 14×5 contribution grid with hover highlight & day count summary.',
    tags: ['卡片', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '热力主色', labelEn: 'Heat Color', type: 'color', defaultValue: '#34c759' },
      { key: 'radius', labelZh: '格角圆度', labelEn: 'Cell Radius', type: 'range', defaultValue: 4, min: 2, max: 7, step: 1, unit: 'px' },
      { key: 'animateWave', labelZh: '自动巡检光波', labelEn: 'Idle Scan', type: 'toggle', defaultValue: true },
    ],
    html: `
      <div class="hwg-card" id="hwgCard">
        <div class="hwg-head">
          <div>
            <div class="hwg-kicker">CONTRIBUTIONS · 14 WEEKS</div>
            <div class="hwg-total"><span class="tabular" id="hwgTotal">418</span> <span>commits</span></div>
          </div>
          <div class="hwg-detail tabular" id="hwgDetail">Week 9 · Wed · 9</div>
        </div>
        <div class="hwg-grid" id="hwgGrid"></div>
        <div class="hwg-foot">
          <span>14 weeks ago</span>
          <div class="hwg-leg"><span>Less</span><i id="l0"></i><i id="l1"></i><i id="l2"></i><i id="l3"></i><i id="l4"></i><span>More</span></div>
          <span>Today</span>
        </div>
      </div>
    `,
    css: `
      .hwg-card {
        width: min(448px, calc(100% - 28px));
        padding: 20px 22px 16px;
        border-radius: 22px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 18px 40px rgba(15, 23, 42, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.85);
      }
      [data-theme="dark"] .hwg-card {
        box-shadow: 0 22px 46px rgba(0, 0, 0, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.07);
      }
      .hwg-head {
        display: flex;
        justify-content: space-between;
        align-items: flex-end;
        margin-bottom: 14px;
        gap: 10px;
      }
      .hwg-kicker {
        font-size: 9.5px;
        font-weight: 700;
        letter-spacing: 0.11em;
        color: var(--ink-3);
      }
      .hwg-total {
        font-size: 24px;
        font-weight: 680;
        letter-spacing: -0.025em;
        color: var(--ink);
        margin-top: 2px;
      }
      .hwg-total span:last-child {
        font-size: 13px;
        font-weight: 500;
        color: var(--ink-2);
      }
      .hwg-detail {
        font-size: 11px;
        font-weight: 600;
        padding: 4px 10px;
        border-radius: 999px;
        background: var(--card-surface);
        border: 1px solid var(--line);
        color: var(--ink);
        white-space: nowrap;
      }
      .hwg-grid {
        display: grid;
        grid-template-columns: repeat(14, 1fr);
        gap: 5px;
        padding: 10px;
        border-radius: 14px;
        background: var(--card-surface);
        border: 1px solid var(--line);
      }
      .hwg-cell {
        aspect-ratio: 1;
        border-radius: 4px;
        cursor: pointer;
        will-change: transform;
        transition: transform 160ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 160ms ease;
      }
      .hwg-foot {
        margin-top: 12px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: 10.5px;
        color: var(--ink-3);
      }
      .hwg-leg {
        display: inline-flex;
        align-items: center;
        gap: 4px;
      }
      .hwg-leg i {
        width: 9px;
        height: 9px;
        border-radius: 2.5px;
        display: inline-block;
      }
    `,
    js: `
      const card = document.getElementById('hwgCard');
      const grid = document.getElementById('hwgGrid');
      const detailEl = document.getElementById('hwgDetail');
      const totalEl = document.getElementById('hwgTotal');
      const legEls = [0, 1, 2, 3, 4].map((i) => document.getElementById('l' + i));

      const COLS = 14, ROWS = 5;
      const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
      const levels = [];
      const cells = [];

      let sum = 0;
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          const seed = Math.abs(Math.sin(c * 1.7 + r * 2.9) * 14);
          const count = Math.floor(seed % 15);
          sum += count;
          levels.push(count);
          const el = document.createElement('div');
          el.className = 'hwg-cell';
          grid.appendChild(el);
          cells.push(el);
        }
      }
      totalEl.textContent = String(sum);

      const idle = FORMA.createIdleController(card, 2000);
      let hoverIdx = -1;

      cells.forEach((el, idx) => {
        el.addEventListener('pointerenter', () => {
          hoverIdx = idx;
          idle.markInput();
        });
        el.addEventListener('click', () => {
          idle.markInput();
          levels[idx] = (levels[idx] + 4) % 15;
          totalEl.textContent = String(levels.reduce((a, b) => a + b, 0));
        });
      });
      grid.addEventListener('pointerleave', () => { hoverIdx = -1; });

      FORMA.createLoop(({ elapsed }) => {
        const accent = String(FORMA.params.accent || '#34c759');
        const radius = Number(FORMA.params.radius) || 4;
        const scan = FORMA.params.animateWave !== false;
        const dark = FORMA.theme === 'dark';
        const emptyBg = dark ? 'rgba(255,255,255,0.06)' : 'rgba(15,23,42,0.06)';
        const alphas = [0, 0.24, 0.48, 0.74, 1.0];

        legEls.forEach((l, i) => {
          l.style.background = i === 0 ? emptyBg : accent;
          l.style.opacity = i === 0 ? '1' : String(alphas[i]);
        });

        const autoCol = Math.floor(Math.max(0, elapsed) * 2.4) % COLS;
        const activeIdx = hoverIdx >= 0 ? hoverIdx : (2 * COLS + autoCol);

        for (let r = 0; r < ROWS; r++) {
          for (let c = 0; c < COLS; c++) {
            const idx = r * COLS + c;
            const cnt = levels[idx];
            const tier = cnt === 0 ? 0 : cnt < 4 ? 1 : cnt < 8 ? 2 : cnt < 12 ? 3 : 4;
            const isHi = idx === activeIdx;
            const waveDist = Math.abs(c - autoCol);
            const wavePop = scan && hoverIdx < 0 && waveDist === 0 ? 1.08 : 1;

            const el = cells[idx];
            el.style.borderRadius = radius + 'px';
            el.style.background = tier === 0 ? emptyBg : accent;
            el.style.opacity = tier === 0 ? '1' : String(alphas[tier]);
            el.style.transform = 'scale(' + (isHi ? 1.24 : wavePop).toFixed(3) + ')';
            el.style.boxShadow = isHi ? ('0 4px 12px ' + accent + '66') : 'none';
            el.style.zIndex = isHi ? '2' : '1';
          }
        }

        const r = Math.floor(activeIdx / COLS);
        const c = activeIdx % COLS;
        detailEl.textContent = 'W' + (c + 1) + ' · ' + days[r] + ' · ' + levels[activeIdx] + ' commits';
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
    summaryZh: '0–100 性能评分半圆弧表盘，搭配丝滑滑动指示球与动态评级胶囊（A+）。',
    summaryEn: '0–100 performance score arc with smooth sweeping indicator & grade pill (A+).',
    tags: ['卡片', '弹簧动画', '光学材质'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '优秀评分色', labelEn: 'Grade Color', type: 'color', defaultValue: '#34c759' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 190, min: 110, max: 320, step: 10 },
      { key: 'showTicks', labelZh: '精密刻度', labelEn: 'Show Ticks', type: 'toggle', defaultValue: true },
    ],
    html: `
      <div class="sg-card" id="sgCard">
        <div class="sg-head">
          <span class="sg-label">Performance Index</span>
          <span class="sg-grade" id="sgGrade">A+</span>
        </div>
        <div class="sg-viz" id="sgViz">
          <svg viewBox="0 0 280 156" class="sg-svg">
            <defs>
              <linearGradient id="sgArcGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stop-color="#ff3b30"/>
                <stop offset="50%" stop-color="#ff9500"/>
                <stop offset="100%" id="sgTopStop" stop-color="#34c759"/>
              </linearGradient>
            </defs>
            <g id="sgTicks"></g>
            <path d="M 32 134 A 108 108 0 0 1 248 134" fill="none" class="sg-track" stroke-width="14" stroke-linecap="round"/>
            <path id="sgFill" d="M 32 134 A 108 108 0 0 1 248 134" fill="none" stroke="url(#sgArcGrad)" stroke-width="14" stroke-linecap="round"/>
            <circle id="sgPuck" cx="140" cy="26" r="10" stroke-width="3"/>
          </svg>
          <div class="sg-center">
            <div class="sg-score tabular" id="sgScore">94</div>
            <div class="sg-cap">OUT OF 100</div>
          </div>
        </div>
        <div class="sg-presets">
          <button type="button" class="sg-chip" data-v="52">52 · C</button>
          <button type="button" class="sg-chip" data-v="78">78 · B+</button>
          <button type="button" class="sg-chip active" data-v="96">96 · A+</button>
        </div>
      </div>
    `,
    css: `
      .sg-card {
        width: min(410px, calc(100% - 28px));
        padding: 18px 22px 16px;
        border-radius: 22px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 18px 40px rgba(15, 23, 42, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.85);
      }
      [data-theme="dark"] .sg-card {
        box-shadow: 0 22px 46px rgba(0, 0, 0, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.07);
      }
      .sg-head {
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      .sg-label {
        font-size: 13px;
        font-weight: 650;
        color: var(--ink);
      }
      .sg-grade {
        font-size: 12px;
        font-weight: 750;
        padding: 3px 11px;
        border-radius: 999px;
        background: rgba(52, 199, 89, 0.14);
        color: var(--apple-green);
        border: 1px solid rgba(52, 199, 89, 0.32);
        transition: all 180ms ease;
      }
      .sg-viz {
        position: relative;
        height: 158px;
        display: flex;
        justify-content: center;
        cursor: ew-resize;
        touch-action: none;
      }
      .sg-svg {
        width: 280px;
        height: 156px;
        overflow: visible;
      }
      .sg-track {
        stroke: var(--card-surface);
      }
      #sgPuck {
        fill: var(--card-bg);
        filter: drop-shadow(0 3px 8px rgba(0, 0, 0, 0.18));
      }
      .sg-center {
        position: absolute;
        bottom: 12px;
        text-align: center;
        pointer-events: none;
      }
      .sg-score {
        font-size: 46px;
        font-weight: 700;
        letter-spacing: -0.04em;
        line-height: 1;
        color: var(--ink);
      }
      .sg-cap {
        margin-top: 4px;
        font-size: 9.5px;
        font-weight: 700;
        letter-spacing: 0.14em;
        color: var(--ink-3);
      }
      .sg-presets {
        margin-top: 8px;
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 6px;
      }
      .sg-chip {
        border: 1px solid var(--line);
        background: var(--card-surface);
        color: var(--ink-2);
        font-size: 11px;
        font-weight: 600;
        padding: 6px 0;
        border-radius: 10px;
        cursor: pointer;
        transition: all 150ms ease;
      }
      .sg-chip.active {
        background: var(--ink);
        color: var(--card-bg);
        border-color: var(--ink);
      }
    `,
    js: `
      const card = document.getElementById('sgCard');
      const viz = document.getElementById('sgViz');
      const fill = document.getElementById('sgFill');
      const puck = document.getElementById('sgPuck');
      const scoreEl = document.getElementById('sgScore');
      const gradeEl = document.getElementById('sgGrade');
      const ticksG = document.getElementById('sgTicks');
      const topStop = document.getElementById('sgTopStop');
      const chips = Array.from(document.querySelectorAll('.sg-chip'));

      const R = 108;
      const ARC_LEN = Math.PI * R;
      fill.setAttribute('stroke-dasharray', ARC_LEN.toFixed(2));

      // Generate 21 precision inner ticks
      let ticksSvg = '';
      for (let i = 0; i <= 20; i++) {
        const a = Math.PI + (i / 20) * Math.PI;
        const r1 = R - (i % 5 === 0 ? 22 : 17);
        const r2 = R - 11;
        ticksSvg += '<line x1="' + (140 + Math.cos(a) * r1).toFixed(1) + '" y1="' + (134 + Math.sin(a) * r1).toFixed(1)
          + '" x2="' + (140 + Math.cos(a) * r2).toFixed(1) + '" y2="' + (134 + Math.sin(a) * r2).toFixed(1)
          + '" stroke="var(--line-strong)" stroke-width="' + (i % 5 === 0 ? 1.6 : 1) + '" stroke-linecap="round"/>';
      }
      ticksG.innerHTML = ticksSvg;

      const idle = FORMA.createIdleController(card, 2300);
      const spring = new FORMA.Spring(92, { stiffness: Number(FORMA.params.stiffness) || 190, damping: 20 });

      function setScore(val) {
        spring.set(FORMA.clamp(val, 4, 100));
        chips.forEach((c) => c.classList.toggle('active', Math.abs(Number(c.dataset.v) - val) < 8));
      }

      chips.forEach((c) => {
        c.addEventListener('click', () => {
          idle.markInput();
          setScore(Number(c.dataset.v));
        });
      });

      function scrub(e) {
        const r = viz.getBoundingClientRect();
        const t = FORMA.clamp((e.clientX - r.left - 24) / Math.max(1, r.width - 48), 0.04, 1);
        setScore(Math.round(t * 100));
      }
      viz.addEventListener('pointerdown', (e) => { idle.markInput(); scrub(e); });
      viz.addEventListener('pointermove', (e) => {
        if (e.buttons > 0 || e.pointerType === 'mouse') { idle.markInput(); scrub(e); }
      });

      FORMA.onUpdate(({ params }) => {
        spring.stiffness = Number(params.stiffness) || 190;
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          const target = 74 + 23 * Math.sin(elapsed * 0.85);
          spring.set(target);
        }

        const val = FORMA.clamp(spring.step(dt), 0, 100);
        const ratio = val / 100;
        const accent = String(FORMA.params.accent || '#34c759');
        topStop.setAttribute('stop-color', accent);
        ticksG.style.opacity = FORMA.params.showTicks === false ? '0' : '0.8';

        fill.setAttribute('stroke-dashoffset', (ARC_LEN * (1 - ratio)).toFixed(2));
        const a = Math.PI + ratio * Math.PI;
        const px = 140 + Math.cos(a) * R;
        const py = 134 + Math.sin(a) * R;
        puck.setAttribute('cx', px.toFixed(1));
        puck.setAttribute('cy', py.toFixed(1));

        const s = Math.round(val);
        scoreEl.textContent = String(s);
        let grade = 'A+';
        let color = accent;
        if (s < 60) { grade = 'C'; color = '#ff3b30'; }
        else if (s < 75) { grade = 'B'; color = '#ff9500'; }
        else if (s < 88) { grade = 'B+'; color = '#ff9500'; }
        else if (s < 93) { grade = 'A'; color = accent; }

        puck.setAttribute('stroke', color);
        gradeEl.textContent = grade;
        gradeEl.style.color = color;
        gradeEl.style.borderColor = color + '55';
        gradeEl.style.background = color + '1f';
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
    summaryZh: '极简编辑风核心指标卡，带滚动里程表金额读数（$84,290）与动态趋势箭头。',
    summaryEn: 'Clean editorial KPI tile with rolling odometer number ($84,290) & animated trend arrow.',
    tags: ['卡片', '弹簧动画', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '趋势主色', labelEn: 'Accent', type: 'color', defaultValue: '#007aff' },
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
          <span class="kpi-cat">NET REVENUE</span>
          <div class="kpi-seg" id="kpiSeg">
            <button type="button" class="kpi-btn active" data-k="0">7D</button>
            <button type="button" class="kpi-btn" data-k="1">30D</button>
            <button type="button" class="kpi-btn" data-k="2">90D</button>
          </div>
        </div>
        <div class="kpi-num-row">
          <span class="kpi-cur" id="kpiCur">$</span>
          <span class="kpi-val tabular" id="kpiVal">84,290</span>
        </div>
        <div class="kpi-delta-row">
          <span class="kpi-badge" id="kpiBadge">
            <svg id="kpiArrow" width="12" height="12" viewBox="0 0 12 12"><path d="M2.5 8.5L9 2M9 2H4.2M9 2V6.8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
            <span class="tabular" id="kpiPct">+18.4%</span>
          </span>
          <span class="kpi-vs" id="kpiVs">vs prior 30 days</span>
        </div>
        <div class="kpi-mini" id="kpiMini"></div>
      </div>
    `,
    css: `
      .kpi-card {
        width: min(390px, calc(100% - 28px));
        padding: 22px 24px 20px;
        border-radius: 24px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 20px 44px rgba(15, 23, 42, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.9);
        cursor: pointer;
      }
      [data-theme="dark"] .kpi-card {
        box-shadow: 0 22px 48px rgba(0, 0, 0, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.08);
      }
      .kpi-top {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 14px;
      }
      .kpi-cat {
        font-size: 10.5px;
        font-weight: 700;
        letter-spacing: 0.12em;
        color: var(--ink-3);
      }
      .kpi-seg {
        display: inline-flex;
        padding: 3px;
        border-radius: 9px;
        background: var(--card-surface);
        border: 1px solid var(--line);
        gap: 2px;
      }
      .kpi-btn {
        border: 0;
        background: transparent;
        color: var(--ink-2);
        font-size: 10.5px;
        font-weight: 650;
        padding: 4px 8px;
        border-radius: 6px;
        cursor: pointer;
      }
      .kpi-btn.active {
        background: var(--card-bg);
        color: var(--ink);
        box-shadow: 0 2px 5px rgba(0, 0, 0, 0.08);
      }
      .kpi-num-row {
        display: flex;
        align-items: baseline;
        gap: 3px;
        color: var(--ink);
      }
      .kpi-cur {
        font-size: 28px;
        font-weight: 600;
        color: var(--ink-2);
      }
      .kpi-val {
        font-size: 44px;
        font-weight: 700;
        letter-spacing: -0.04em;
        line-height: 1.05;
      }
      .kpi-delta-row {
        margin-top: 12px;
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .kpi-badge {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 4px 10px;
        border-radius: 999px;
        font-size: 12px;
        font-weight: 700;
        background: rgba(52, 199, 89, 0.14);
        color: var(--apple-green);
      }
      .kpi-badge.neg {
        background: rgba(255, 59, 48, 0.14);
        color: var(--apple-red);
      }
      #kpiArrow {
        transition: transform 280ms cubic-bezier(0.22, 1, 0.36, 1);
      }
      .kpi-badge.neg #kpiArrow {
        transform: rotate(90deg);
      }
      .kpi-vs {
        font-size: 12px;
        color: var(--ink-3);
      }
      .kpi-mini {
        margin-top: 18px;
        display: grid;
        grid-template-columns: repeat(12, 1fr);
        gap: 5px;
        height: 44px;
        align-items: end;
      }
      .kpi-bar {
        height: 100%;
        border-radius: 4px;
        background: var(--accent);
        transform-origin: center bottom;
        will-change: transform;
      }
    `,
    js: `
      const card = document.getElementById('kpiCard');
      const curEl = document.getElementById('kpiCur');
      const valEl = document.getElementById('kpiVal');
      const badgeEl = document.getElementById('kpiBadge');
      const pctEl = document.getElementById('kpiPct');
      const vsEl = document.getElementById('kpiVs');
      const mini = document.getElementById('kpiMini');
      const btns = Array.from(document.querySelectorAll('.kpi-btn'));

      const periods = [
        { val: 21480, delta: 9.6, vs: 'vs prior 7 days', bars: [0.35,0.48,0.42,0.56,0.62,0.54,0.72,0.68,0.78,0.84,0.80,0.92] },
        { val: 84290, delta: 18.4, vs: 'vs prior 30 days', bars: [0.28,0.40,0.52,0.45,0.64,0.70,0.62,0.82,0.76,0.88,0.94,0.98] },
        { val: 248610, delta: -3.2, vs: 'vs prior quarter', bars: [0.92,0.86,0.80,0.84,0.74,0.78,0.68,0.72,0.64,0.69,0.62,0.66] }
      ];
      let idx = 1;
      let timer = 0;
      const idle = FORMA.createIdleController(card, 2300);

      const valSpring = new FORMA.Spring(periods[1].val, { stiffness: 150, damping: 20 });
      const pctSpring = new FORMA.Spring(periods[1].delta, { stiffness: 180, damping: 20 });
      const barEls = [];
      const barSprings = [];

      for (let i = 0; i < 12; i++) {
        const b = document.createElement('div');
        b.className = 'kpi-bar';
        mini.appendChild(b);
        barEls.push(b);
        barSprings.push(new FORMA.Spring(periods[1].bars[i], { stiffness: 200, damping: 18 }));
      }

      function selectPeriod(i) {
        idx = i;
        btns.forEach((b, k) => b.classList.toggle('active', k === i));
        const p = periods[i];
        valSpring.set(p.val);
        pctSpring.set(p.delta);
        vsEl.textContent = p.vs;
        p.bars.forEach((h, k) => barSprings[k].set(h));
      }
      selectPeriod(1);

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

      FORMA.createLoop(({ dt }) => {
        if (idle.idle && FORMA.params.autoCycle !== false) {
          timer += dt;
          if (timer > 2.2) {
            timer = 0;
            selectPeriod((idx + 1) % periods.length);
          }
        } else {
          timer = 0;
        }

        const accent = String(FORMA.params.accent || '#007aff');
        curEl.textContent = String(FORMA.params.currency || '$');

        const v = valSpring.step(dt);
        const d = pctSpring.step(dt);
        valEl.textContent = Math.round(v).toLocaleString('en-US');

        const isNeg = d < 0;
        badgeEl.classList.toggle('neg', isNeg);
        pctEl.textContent = (isNeg ? '' : '+') + d.toFixed(1) + '%';

        for (let i = 0; i < 12; i++) {
          const bh = FORMA.clamp(barSprings[i].step(dt), 0.08, 1.05);
          barEls[i].style.background = i === 11 ? accent : (isNeg ? 'var(--apple-red)' : accent);
          barEls[i].style.opacity = i === 11 ? '1' : String(0.24 + (i / 11) * 0.56);
          barEls[i].style.transform = 'scaleY(' + bh.toFixed(3) + ')';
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
    summaryZh: 'Apple 风格存储空间分段占比胶囊条，拆分 Apps / Media / System / Free 并带悬停聚焦。',
    summaryEn: 'Apple-style segmented pill bar breaking down Apps / Media / System / Free with hover focus.',
    tags: ['卡片', '微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'radius', labelZh: '分段圆角', labelEn: 'Corner Radius', type: 'range', defaultValue: 10, min: 6, max: 16, step: 1, unit: 'px' },
      { key: 'stiffness', labelZh: '聚焦弹性', labelEn: 'Stiffness', type: 'range', defaultValue: 240, min: 140, max: 340, step: 10 },
      { key: 'showPct', labelZh: '显示百分比', labelEn: 'Show %', type: 'toggle', defaultValue: true },
    ],
    html: `
      <div class="stor-card" id="storCard">
        <div class="stor-head">
          <div>
            <div class="stor-title">Macintosh HD</div>
            <div class="stor-sub tabular" id="storSub">186.4 GB of 256 GB Used</div>
          </div>
          <div class="stor-focus tabular" id="storFocus">Apps · 74.2 GB</div>
        </div>
        <div class="stor-bar" id="storBar"></div>
        <div class="stor-legend" id="storLegend"></div>
      </div>
    `,
    css: `
      .stor-card {
        width: min(448px, calc(100% - 28px));
        padding: 22px 22px 20px;
        border-radius: 22px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 18px 40px rgba(15, 23, 42, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.85);
      }
      [data-theme="dark"] .stor-card {
        box-shadow: 0 22px 46px rgba(0, 0, 0, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.07);
      }
      .stor-head {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        margin-bottom: 18px;
        gap: 10px;
      }
      .stor-title {
        font-size: 16px;
        font-weight: 650;
        color: var(--ink);
      }
      .stor-sub {
        font-size: 12px;
        color: var(--ink-2);
        margin-top: 3px;
      }
      .stor-focus {
        font-size: 11.5px;
        font-weight: 650;
        padding: 5px 11px;
        border-radius: 999px;
        background: var(--card-surface);
        border: 1px solid var(--line);
        color: var(--ink);
        white-space: nowrap;
      }
      .stor-bar {
        display: flex;
        gap: 4px;
        height: 30px;
        padding: 4px;
        border-radius: 14px;
        background: var(--card-surface);
        border: 1px solid var(--line);
        align-items: stretch;
      }
      .stor-seg {
        border-radius: 8px;
        cursor: pointer;
        position: relative;
        overflow: hidden;
        will-change: flex-grow, opacity, transform;
        transition: opacity 180ms ease;
      }
      .stor-seg::after {
        content: '';
        position: absolute;
        inset: 0;
        background: linear-gradient(180deg, rgba(255, 255, 255, 0.3) 0%, rgba(255, 255, 255, 0) 55%);
        pointer-events: none;
      }
      .stor-legend {
        margin-top: 18px;
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 8px;
      }
      .stor-item {
        padding: 9px 10px;
        border-radius: 12px;
        background: var(--card-surface);
        border: 1px solid transparent;
        cursor: pointer;
        transition: all 160ms ease;
      }
      .stor-item.is-active {
        background: var(--card-bg);
        border-color: var(--line-strong);
        box-shadow: 0 6px 16px rgba(0, 0, 0, 0.06);
      }
      .stor-item-top {
        display: flex;
        align-items: center;
        gap: 6px;
        font-size: 11px;
        font-weight: 600;
        color: var(--ink-2);
      }
      .stor-dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        flex-shrink: 0;
      }
      .stor-item-val {
        margin-top: 4px;
        font-size: 13px;
        font-weight: 700;
        color: var(--ink);
      }
    `,
    js: `
      const card = document.getElementById('storCard');
      const barWrap = document.getElementById('storBar');
      const legWrap = document.getElementById('storLegend');
      const focusEl = document.getElementById('storFocus');

      const items = [
        { name: 'Apps', gb: 74.2, color: '#007aff' },
        { name: 'Media', gb: 68.6, color: '#ff9500' },
        { name: 'System', gb: 43.6, color: '#af52de' },
        { name: 'Free', gb: 69.6, color: '#8e8e93' }
      ];
      const totalGb = 256;
      let activeIdx = 0;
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
        seg.style.background = it.color;
        barWrap.appendChild(seg);
        segEls.push(seg);

        const leg = document.createElement('div');
        leg.className = 'stor-item';
        leg.innerHTML = '<div class="stor-item-top"><span class="stor-dot" style="background:' + it.color + '"></span><span>' + it.name + '</span></div><div class="stor-item-val tabular">' + it.gb.toFixed(1) + ' GB</div>';
        legWrap.appendChild(leg);
        legEls.push(leg);
        valEls.push(leg.querySelector('.stor-item-val'));

        const enter = () => { hoverIdx = i; activeIdx = i; idle.markInput(); };
        const click = () => { hoverIdx = i; activeIdx = i; idle.markInput(); scaleSprings[i].impulse(1.1); };
        seg.addEventListener('pointerenter', enter);
        seg.addEventListener('click', click);
        leg.addEventListener('pointerenter', enter);
        leg.addEventListener('click', click);
      });

      card.addEventListener('pointerleave', () => { hoverIdx = -1; });

      FORMA.onUpdate(({ params }) => {
        const k = Number(params.stiffness) || 240;
        weightSprings.forEach((s) => { s.stiffness = k; });
      });

      FORMA.createLoop(({ dt }) => {
        if (idle.idle) {
          timer += dt;
          if (timer > 1.7) {
            timer = 0;
            activeIdx = (activeIdx + 1) % items.length;
          }
        } else {
          timer = 0;
        }

        const focus = hoverIdx >= 0 ? hoverIdx : activeIdx;
        const rad = Number(FORMA.params.radius) || 10;
        const showPct = FORMA.params.showPct !== false;
        const dark = FORMA.theme === 'dark';

        barWrap.style.borderRadius = (rad + 4) + 'px';

        for (let i = 0; i < items.length; i++) {
          const isFocus = i === focus;
          weightSprings[i].set(isFocus ? items[i].gb * 1.38 : items[i].gb * 0.92);
          scaleSprings[i].set(isFocus ? 1.04 : 0.96);

          const w = Math.max(8, weightSprings[i].step(dt));
          const sy = FORMA.clamp(scaleSprings[i].step(dt), 0.9, 1.12);
          segEls[i].style.flex = w.toFixed(2) + ' 1 0%';
          segEls[i].style.borderRadius = Math.max(4, rad - 2) + 'px';
          segEls[i].style.opacity = isFocus ? '1' : '0.45';
          segEls[i].style.transform = 'scaleY(' + sy.toFixed(3) + ')';
          if (i === 3) {
            segEls[i].style.background = dark ? '#3a3a3c' : '#d1d1d6';
          }

          legEls[i].classList.toggle('is-active', isFocus);
          const pct = Math.round((items[i].gb / totalGb) * 100);
          valEls[i].textContent = showPct ? (pct + '% · ' + items[i].gb.toFixed(0) + 'G') : (items[i].gb.toFixed(1) + ' GB');
        }

        const cur = items[focus];
        focusEl.textContent = cur.name + ' · ' + cur.gb.toFixed(1) + ' GB';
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
    summaryZh: '24 根精密垂直服务可用性状态柱（99.98%），悬停时丝滑放大并展示该小时延迟详情。',
    summaryEn: '24 crisp vertical uptime bars (99.98%) highlighting hour details smoothly on hover.',
    tags: ['卡片', '微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '正常状态色', labelEn: 'Healthy Color', type: 'color', defaultValue: '#34c759' },
      { key: 'barRadius', labelZh: '柱体圆角', labelEn: 'Bar Radius', type: 'range', defaultValue: 3, min: 1, max: 6, step: 1, unit: 'px' },
      { key: 'autoScan', labelZh: '自动巡检', labelEn: 'Auto Scan', type: 'toggle', defaultValue: true },
    ],
    html: `
      <div class="up-card" id="upCard">
        <div class="up-head">
          <div class="up-left">
            <span class="up-dot" id="upDot"></span>
            <div>
              <div class="up-title">Edge API Gateway</div>
              <div class="up-sub">All regions operational</div>
            </div>
          </div>
          <div class="up-pct tabular" id="upPct">99.98%</div>
        </div>
        <div class="up-bars" id="upBars"></div>
        <div class="up-foot">
          <span class="mono">24h ago</span>
          <span class="up-detail tabular" id="upDetail">14:00 · 100.0% · 14 ms</span>
          <span class="mono">Now</span>
        </div>
      </div>
    `,
    css: `
      .up-card {
        width: min(448px, calc(100% - 28px));
        padding: 20px 22px 18px;
        border-radius: 22px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 18px 40px rgba(15, 23, 42, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.85);
      }
      [data-theme="dark"] .up-card {
        box-shadow: 0 22px 46px rgba(0, 0, 0, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.07);
      }
      .up-head {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 18px;
      }
      .up-left {
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .up-dot {
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: var(--apple-green);
        box-shadow: 0 0 10px rgba(52, 199, 89, 0.55);
      }
      .up-title {
        font-size: 15px;
        font-weight: 650;
        color: var(--ink);
      }
      .up-sub {
        font-size: 11.5px;
        color: var(--ink-2);
        margin-top: 1px;
      }
      .up-pct {
        font-size: 22px;
        font-weight: 700;
        letter-spacing: -0.03em;
        color: var(--apple-green);
      }
      .up-bars {
        display: grid;
        grid-template-columns: repeat(24, 1fr);
        gap: 4px;
        height: 68px;
        align-items: center;
        padding: 10px 8px;
        border-radius: 14px;
        background: var(--card-surface);
        border: 1px solid var(--line);
        cursor: ew-resize;
      }
      .up-bar {
        height: 100%;
        border-radius: 3px;
        will-change: transform, opacity;
        transform-origin: center center;
      }
      .up-foot {
        margin-top: 13px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: 11px;
        color: var(--ink-3);
      }
      .up-detail {
        font-weight: 650;
        color: var(--ink);
        padding: 3px 10px;
        border-radius: 999px;
        background: var(--card-surface);
        border: 1px solid var(--line);
      }
    `,
    js: `
      const card = document.getElementById('upCard');
      const barsWrap = document.getElementById('upBars');
      const detailEl = document.getElementById('upDetail');
      const dotEl = document.getElementById('upDot');
      const pctEl = document.getElementById('upPct');

      const hours = Array.from({ length: 24 }, (_, i) => {
        const degraded = i === 11 || i === 17;
        return {
          hr: String(i).padStart(2, '0') + ':00',
          uptime: degraded ? (i === 11 ? 99.72 : 99.86) : 100.0,
          ms: degraded ? (i === 11 ? 64 : 42) : Math.round(12 + Math.abs(Math.sin(i * 0.9)) * 9),
          degraded
        };
      });

      const barEls = [];
      const springs = [];
      hours.forEach((h, i) => {
        const el = document.createElement('div');
        el.className = 'up-bar';
        barsWrap.appendChild(el);
        barEls.push(el);
        springs.push(new FORMA.Spring(1, { stiffness: 320, damping: 20 }));
      });

      const idle = FORMA.createIdleController(card, 2000);
      let hoverIdx = -1;

      function updateHover(e) {
        const r = barsWrap.getBoundingClientRect();
        hoverIdx = FORMA.clamp(Math.floor(((e.clientX - r.left) / Math.max(1, r.width)) * 24), 0, 23);
        idle.markInput();
      }

      barsWrap.addEventListener('pointermove', updateHover);
      barsWrap.addEventListener('pointerdown', (e) => {
        updateHover(e);
        if (hoverIdx >= 0) springs[hoverIdx].impulse(2.5);
      });
      barsWrap.addEventListener('pointerleave', () => { hoverIdx = -1; });
      barsWrap.addEventListener('click', (e) => {
        updateHover(e);
        if (hoverIdx >= 0) {
          hours[hoverIdx].degraded = !hours[hoverIdx].degraded;
          hours[hoverIdx].uptime = hours[hoverIdx].degraded ? 99.76 : 100.0;
          hours[hoverIdx].ms = hours[hoverIdx].degraded ? 58 : 14;
        }
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const accent = String(FORMA.params.accent || '#34c759');
        const rad = Number(FORMA.params.barRadius) || 3;
        const autoScan = FORMA.params.autoScan !== false;
        const dark = FORMA.theme === 'dark';

        dotEl.style.background = accent;
        pctEl.style.color = accent;

        const scanIdx = autoScan ? (Math.floor(Math.max(0, elapsed) * 4.5) % 24) : 18;
        const focus = hoverIdx >= 0 ? hoverIdx : scanIdx;

        for (let i = 0; i < 24; i++) {
          const dist = Math.abs(i - focus);
          const targetScale = dist === 0 ? 1.24 : dist === 1 ? 1.09 : dist === 2 ? 1.02 : 0.92;
          springs[i].set(targetScale);
          const sy = FORMA.clamp(springs[i].step(dt), 0.75, 1.38);

          const col = hours[i].degraded ? (dark ? '#ff9f0a' : '#ff9500') : accent;
          const el = barEls[i];
          el.style.borderRadius = rad + 'px';
          el.style.background = col;
          el.style.opacity = dist === 0 ? '1' : dist === 1 ? '0.88' : '0.68';
          el.style.transform = 'scaleY(' + sy.toFixed(3) + ')';
        }

        const cur = hours[focus];
        detailEl.textContent = cur.hr + ' · ' + cur.uptime.toFixed(2) + '% · ' + cur.ms + ' ms';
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
    summaryZh: '紧凑型 14 ms 暗黑遥测微胶囊，内嵌 60fps 持续滚动的微型心电图波形。',
    summaryEn: 'Compact 14 ms telemetry pill with live scrolling micro-ECG sparkline.',
    tags: ['暗黑质感', '微交互', '光学材质'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '心电光色', labelEn: 'ECG Color', type: 'color', defaultValue: '#30d158' },
      { key: 'baseLatency', labelZh: '基准延迟', labelEn: 'Base ms', type: 'range', defaultValue: 14, min: 8, max: 46, step: 1, unit: 'ms' },
      { key: 'scrollSpeed', labelZh: '滚动速率', labelEn: 'Scroll Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1 },
    ],
    html: `
      <div class="ecg-wrap">
        <div class="ecg-pill" id="ecgPill">
          <div class="ecg-left">
            <span class="ecg-dot" id="ecgDot"></span>
            <span class="ecg-ms tabular" id="ecgMs">14 ms</span>
            <span class="ecg-sep"></span>
            <span class="ecg-node mono">TYO-01</span>
          </div>
          <div class="ecg-viz">
            <canvas id="ecgCanvas"></canvas>
          </div>
        </div>
        <div class="ecg-hint">Click pill to inject latency ping spike</div>
      </div>
    `,
    css: `
      .ecg-wrap {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 14px;
      }
      .ecg-pill {
        width: min(392px, calc(100vw - 36px));
        height: 66px;
        padding: 0 18px 0 20px;
        border-radius: 999px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 20px 44px rgba(0, 0, 0, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.09);
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        cursor: pointer;
        will-change: transform;
      }
      [data-theme="light"] .ecg-pill {
        box-shadow: 0 16px 34px rgba(15, 23, 42, 0.09), inset 0 1px 0 rgba(255, 255, 255, 0.9);
      }
      .ecg-left {
        display: flex;
        align-items: center;
        gap: 10px;
        flex-shrink: 0;
      }
      .ecg-dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: #30d158;
        box-shadow: 0 0 10px #30d158;
      }
      .ecg-ms {
        font-size: 20px;
        font-weight: 680;
        letter-spacing: -0.03em;
        color: var(--ink);
        min-width: 60px;
      }
      .ecg-sep {
        width: 1px;
        height: 18px;
        background: var(--line-strong);
      }
      .ecg-node {
        font-size: 10.5px;
        font-weight: 600;
        color: var(--ink-2);
      }
      .ecg-viz {
        flex: 1;
        height: 38px;
        min-width: 120px;
      }
      #ecgCanvas {
        width: 100%;
        height: 100%;
        display: block;
      }
      .ecg-hint {
        font-size: 11px;
        color: var(--ink-3);
      }
    `,
    js: `
      const pill = document.getElementById('ecgPill');
      const canvas = document.getElementById('ecgCanvas');
      const ctx = canvas.getContext('2d');
      const msEl = document.getElementById('ecgMs');
      const dotEl = document.getElementById('ecgDot');

      const idle = FORMA.createIdleController(pill, 1800);
      const scaleSpring = new FORMA.Spring(1, { stiffness: 360, damping: 20 });
      const SAMPLES = 96;
      const buf = new Array(SAMPLES).fill(0);
      let phase = 0;
      let sampleAccum = 0;
      let spikeEnergy = 0;
      let w = 0, h = 0, dpr = 1;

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

      function ecgWave(p) {
        const m = p % 1;
        // Authentic P-QRS-T heartbeat pulse shape
        if (m > 0.12 && m < 0.22) return Math.sin(((m - 0.12) / 0.1) * Math.PI) * 0.18;
        if (m >= 0.28 && m < 0.32) return -0.22;
        if (m >= 0.32 && m < 0.37) return Math.sin(((m - 0.32) / 0.05) * Math.PI) * 0.98;
        if (m >= 0.37 && m < 0.42) return -0.34 * Math.sin(((m - 0.37) / 0.05) * Math.PI);
        if (m >= 0.52 && m < 0.68) return Math.sin(((m - 0.52) / 0.16) * Math.PI) * 0.28;
        return 0;
      }

      pill.addEventListener('pointerdown', () => { idle.markInput(); scaleSpring.set(0.96); });
      window.addEventListener('pointerup', () => { scaleSpring.set(1); });
      pill.addEventListener('click', () => {
        idle.markInput();
        spikeEnergy = 1.0;
        scaleSpring.impulse(1.2);
      });
      pill.addEventListener('pointerenter', () => {
        idle.markInput();
        spikeEnergy = Math.max(spikeEnergy, 0.55);
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        syncSize();
        const spd = Number(FORMA.params.scrollSpeed) || 1.0;
        const base = Number(FORMA.params.baseLatency) || 14;
        const accent = String(FORMA.params.accent || '#30d158');
        const dark = FORMA.theme === 'dark';

        spikeEnergy = Math.max(0, spikeEnergy - dt * 1.1);
        sampleAccum += dt * 44 * spd;
        while (sampleAccum >= 1) {
          sampleAccum -= 1;
          phase += 0.032;
          const v = ecgWave(phase) * (0.85 + spikeEnergy * 0.45) + Math.sin(elapsed * 9) * 0.03;
          buf.push(FORMA.clamp(v, -0.5, 1.15));
          if (buf.length > SAMPLES) buf.shift();
        }

        const liveMs = Math.round(base + spikeEnergy * 24 + Math.sin(elapsed * 3.1) * 1.6);
        const col = spikeEnergy > 0.45 ? (dark ? '#ff9f0a' : '#ff9500') : accent;
        msEl.textContent = liveMs + ' ms';
        dotEl.style.background = col;
        dotEl.style.boxShadow = '0 0 10px ' + col;

        const sc = scaleSpring.step(dt);
        pill.style.transform = 'scale(' + sc.toFixed(4) + ')';

        ctx.save();
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, w, h);

        const baseY = h * 0.64;
        const amp = h * 0.48;

        // Baseline hairline
        ctx.beginPath();
        ctx.moveTo(0, baseY);
        ctx.lineTo(w, baseY);
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.08)';
        ctx.lineWidth = 1;
        ctx.stroke();

        // Fading ECG trail
        const grad = ctx.createLinearGradient(0, 0, w, 0);
        grad.addColorStop(0, col + '08');
        grad.addColorStop(0.5, col + '88');
        grad.addColorStop(1, col);

        ctx.save();
        ctx.beginPath();
        for (let i = 0; i < buf.length; i++) {
          const x = (i / (buf.length - 1)) * (w - 6);
          const y = baseY - buf[i] * amp;
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2;
        ctx.lineJoin = 'round';
        ctx.lineCap = 'round';
        ctx.shadowColor = col;
        ctx.shadowBlur = dark ? 10 : 4;
        ctx.stroke();
        ctx.restore();

        // Leading pulse dot
        const lastY = baseY - buf[buf.length - 1] * amp;
        ctx.beginPath();
        ctx.arc(w - 6, lastY, 3.2, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.fill();
        ctx.lineWidth = 1.6;
        ctx.strokeStyle = col;
        ctx.stroke();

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
    summaryZh: '4 阶段转化漏斗弹性阶梯柱状卡，动态过渡各阶段宽度与留存转化率。',
    summaryEn: '4-stage conversion funnel bars animating widths & stage retention percentages.',
    tags: ['卡片', '弹簧动画', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '漏斗主色', labelEn: 'Funnel Color', type: 'color', defaultValue: '#007aff' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 210, min: 130, max: 320, step: 10 },
      { key: 'centered', labelZh: '居中对称漏斗', labelEn: 'Centered', type: 'toggle', defaultValue: false },
    ],
    html: `
      <div class="fun-card" id="funCard">
        <div class="fun-head">
          <div>
            <div class="fun-kicker">CONVERSION FUNNEL</div>
            <div class="fun-title">Onboarding Flow</div>
          </div>
          <div class="fun-tabs" id="funTabs">
            <button type="button" class="fun-tab active" data-c="0">Organic</button>
            <button type="button" class="fun-tab" data-c="1">Paid</button>
            <button type="button" class="fun-tab" data-c="2">Direct</button>
          </div>
        </div>
        <div class="fun-rows" id="funRows"></div>
      </div>
    `,
    css: `
      .fun-card {
        width: min(444px, calc(100% - 28px));
        padding: 18px 20px 18px;
        border-radius: 22px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 18px 40px rgba(15, 23, 42, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.85);
      }
      [data-theme="dark"] .fun-card {
        box-shadow: 0 22px 46px rgba(0, 0, 0, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.07);
      }
      .fun-head {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 16px;
      }
      .fun-kicker {
        font-size: 9.5px;
        font-weight: 700;
        letter-spacing: 0.12em;
        color: var(--ink-3);
      }
      .fun-title {
        font-size: 15px;
        font-weight: 650;
        color: var(--ink);
        margin-top: 2px;
      }
      .fun-tabs {
        display: inline-flex;
        padding: 3px;
        border-radius: 10px;
        background: var(--card-surface);
        border: 1px solid var(--line);
        gap: 2px;
      }
      .fun-tab {
        border: 0;
        background: transparent;
        color: var(--ink-2);
        font-size: 11px;
        font-weight: 600;
        padding: 4px 9px;
        border-radius: 7px;
        cursor: pointer;
      }
      .fun-tab.active {
        background: var(--card-bg);
        color: var(--ink);
        box-shadow: 0 2px 5px rgba(0, 0, 0, 0.08);
      }
      .fun-rows {
        display: flex;
        flex-direction: column;
        gap: 11px;
      }
      .fun-row {
        cursor: pointer;
        transition: opacity 160ms ease;
      }
      .fun-meta {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 5px;
        font-size: 12px;
      }
      .fun-name {
        font-weight: 600;
        color: var(--ink);
      }
      .fun-nums {
        display: inline-flex;
        align-items: center;
        gap: 8px;
      }
      .fun-cnt {
        font-weight: 650;
        color: var(--ink-2);
      }
      .fun-pct {
        font-size: 10.5px;
        font-weight: 700;
        padding: 1px 7px;
        border-radius: 999px;
        background: var(--card-surface);
        border: 1px solid var(--line);
        color: var(--ink);
        min-width: 46px;
        text-align: center;
      }
      .fun-track {
        height: 18px;
        border-radius: 8px;
        background: var(--card-surface);
        padding: 2px;
        display: flex;
      }
      .fun-bar {
        height: 100%;
        width: 100%;
        border-radius: 6px;
        background: var(--accent);
        will-change: transform;
      }
    `,
    js: `
      const card = document.getElementById('funCard');
      const rowsWrap = document.getElementById('funRows');
      const tabs = Array.from(document.querySelectorAll('.fun-tab'));

      const stages = ['Visited', 'Activated', 'Trial Start', 'Converted'];
      const cohorts = [
        [24800, 16120, 8180, 3920],
        [32400, 18460, 7450, 2910],
        [18200, 13470, 7640, 4180]
      ];
      let cIdx = 0;
      let hoverRow = -1;
      let timer = 0;
      const idle = FORMA.createIdleController(card, 2300);

      const rowEls = [], barEls = [], cntEls = [], pctEls = [];
      const wSprings = [];
      const nSprings = [];

      stages.forEach((name, i) => {
        const row = document.createElement('div');
        row.className = 'fun-row';
        row.innerHTML =
          '<div class="fun-meta"><span class="fun-name">' + name + '</span>' +
          '<span class="fun-nums"><span class="fun-cnt tabular">0</span><span class="fun-pct tabular">100%</span></span></div>' +
          '<div class="fun-track"><div class="fun-bar"></div></div>';
        rowsWrap.appendChild(row);
        rowEls.push(row);
        barEls.push(row.querySelector('.fun-bar'));
        cntEls.push(row.querySelector('.fun-cnt'));
        pctEls.push(row.querySelector('.fun-pct'));

        const r = cohorts[0][i] / cohorts[0][0];
        wSprings.push(new FORMA.Spring(r, { stiffness: Number(FORMA.params.stiffness) || 210, damping: 20 }));
        nSprings.push(new FORMA.Spring(cohorts[0][i], { stiffness: 170, damping: 22 }));

        row.addEventListener('pointerenter', () => { hoverRow = i; idle.markInput(); });
        row.addEventListener('click', () => {
          idle.markInput();
          selectCohort((cIdx + 1) % cohorts.length);
        });
      });

      rowsWrap.addEventListener('pointerleave', () => { hoverRow = -1; });

      function selectCohort(idx) {
        cIdx = idx;
        tabs.forEach((t, i) => t.classList.toggle('active', i === idx));
        const base = cohorts[idx][0];
        cohorts[idx].forEach((val, i) => {
          wSprings[i].set(val / base);
          nSprings[i].set(val);
        });
      }

      tabs.forEach((t) => {
        t.addEventListener('click', () => {
          idle.markInput();
          selectCohort(Number(t.dataset.c));
        });
      });

      FORMA.onUpdate(({ params }) => {
        const k = Number(params.stiffness) || 210;
        wSprings.forEach((s) => { s.stiffness = k; });
      });

      FORMA.createLoop(({ dt }) => {
        if (idle.idle) {
          timer += dt;
          if (timer > 2.2) {
            timer = 0;
            selectCohort((cIdx + 1) % cohorts.length);
          }
        } else {
          timer = 0;
        }

        const accent = String(FORMA.params.accent || '#007aff');
        const centered = Boolean(FORMA.params.centered);
        const topVal = Math.max(1, nSprings[0].value);

        for (let i = 0; i < stages.length; i++) {
          const w = FORMA.clamp(wSprings[i].step(dt), 0.06, 1.03);
          const n = Math.max(0, nSprings[i].step(dt));
          const pct = (n / topVal) * 100;
          const dim = hoverRow >= 0 && hoverRow !== i;

          rowEls[i].style.opacity = dim ? '0.45' : '1';
          barEls[i].style.background = accent;
          barEls[i].style.opacity = String(1 - i * 0.16);
          barEls[i].style.transformOrigin = centered ? 'center center' : 'left center';
          barEls[i].style.transform = 'scaleX(' + w.toFixed(4) + ')';
          cntEls[i].textContent = Math.round(n).toLocaleString('en-US');
          pctEls[i].textContent = pct >= 99.5 ? '100%' : pct.toFixed(1) + '%';
        }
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
    summaryZh: '三条发光同心目标进度环，支持图例悬停隔离与阻尼弹簧同步展开。',
    summaryEn: 'Three luminous concentric goal rings with interactive legend hover isolation.',
    tags: ['暗黑质感', '光学材质', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 175, min: 100, max: 300, step: 10 },
      { key: 'glow', labelZh: '环形辉光', labelEn: 'Ring Glow', type: 'range', defaultValue: 1.0, min: 0.2, max: 1.4, step: 0.1 },
      { key: 'autoCycle', labelZh: '自动展示切换', labelEn: 'Auto Cycle', type: 'toggle', defaultValue: true },
    ],
    html: `
      <div class="gr-card" id="grCard">
        <div class="gr-viz" id="grViz">
          <svg viewBox="0 0 210 210" class="gr-svg">
            <g transform="rotate(-90 105 105)">
              <circle class="gr-track" cx="105" cy="105" r="84" stroke-width="16" stroke="#ff375f"/>
              <circle id="grRing0" cx="105" cy="105" r="84" stroke-width="16" stroke="#ff375f" fill="none" stroke-linecap="round"/>

              <circle class="gr-track" cx="105" cy="105" r="63" stroke-width="16" stroke="#30d158"/>
              <circle id="grRing1" cx="105" cy="105" r="63" stroke-width="16" stroke="#30d158" fill="none" stroke-linecap="round"/>

              <circle class="gr-track" cx="105" cy="105" r="42" stroke-width="16" stroke="#38bdf8"/>
              <circle id="grRing2" cx="105" cy="105" r="42" stroke-width="16" stroke="#38bdf8" fill="none" stroke-linecap="round"/>
            </g>
          </svg>
        </div>
        <div class="gr-legend" id="grLegend"></div>
      </div>
    `,
    css: `
      .gr-card {
        width: min(444px, calc(100% - 28px));
        padding: 20px 22px;
        border-radius: 24px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 22px 48px rgba(0, 0, 0, 0.32), inset 0 1px 0 rgba(255, 255, 255, 0.08);
        display: grid;
        grid-template-columns: 196px 1fr;
        gap: 18px;
        align-items: center;
      }
      [data-theme="light"] .gr-card {
        box-shadow: 0 16px 36px rgba(15, 23, 42, 0.08);
      }
      .gr-viz {
        width: 196px;
        height: 196px;
        cursor: pointer;
      }
      .gr-svg {
        width: 100%;
        height: 100%;
        overflow: visible;
      }
      .gr-track {
        fill: none;
        opacity: 0.16;
      }
      .gr-legend {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .gr-item {
        padding: 10px 12px;
        border-radius: 13px;
        background: var(--card-surface);
        border: 1px solid var(--line);
        cursor: pointer;
        transition: all 170ms ease;
      }
      .gr-item.is-focus {
        border-color: var(--line-strong);
        transform: translateX(3px);
      }
      .gr-item.is-dim {
        opacity: 0.42;
      }
      .gr-item-lbl {
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 10.5px;
        font-weight: 700;
        letter-spacing: 0.08em;
      }
      .gr-item-val {
        margin-top: 4px;
        font-size: 18px;
        font-weight: 700;
        letter-spacing: -0.02em;
        color: var(--ink);
      }
      .gr-item-val span {
        font-size: 11.5px;
        font-weight: 500;
        color: var(--ink-3);
      }
    `,
    js: `
      const card = document.getElementById('grCard');
      const viz = document.getElementById('grViz');
      const legWrap = document.getElementById('grLegend');
      const ringEls = [0, 1, 2].map((i) => document.getElementById('grRing' + i));

      const specs = [
        { name: 'MOVE', unit: 'KCAL', goal: 600, color: '#ff375f', r: 84 },
        { name: 'FOCUS', unit: 'MIN', goal: 90, color: '#30d158', r: 63 },
        { name: 'FLOW', unit: 'HRS', goal: 12, color: '#38bdf8', r: 42 }
      ];
      const sets = [
        [0.86, 0.74, 0.91],
        [0.64, 0.94, 0.72],
        [0.96, 0.82, 0.84]
      ];
      let setIdx = 0;
      let focusIdx = -1;
      let timer = 0;

      const idle = FORMA.createIdleController(card, 2300);
      const springs = sets[0].map((v) => new FORMA.Spring(0.15, { stiffness: Number(FORMA.params.stiffness) || 175, damping: 18 }));
      const itemEls = [];
      const valEls = [];
      const pctEls = [];

      specs.forEach((sp, i) => {
        const C = 2 * Math.PI * sp.r;
        ringEls[i].setAttribute('stroke-dasharray', C.toFixed(2));

        const el = document.createElement('div');
        el.className = 'gr-item';
        el.innerHTML =
          '<div class="gr-item-lbl"><span style="color:' + sp.color + '">' + sp.name + '</span><span class="gr-p tabular" style="color:' + sp.color + '">0%</span></div>' +
          '<div class="gr-item-val tabular"><b class="gr-v">0</b> <span>/ ' + sp.goal + ' ' + sp.unit + '</span></div>';
        legWrap.appendChild(el);
        itemEls.push(el);
        valEls.push(el.querySelector('.gr-v'));
        pctEls.push(el.querySelector('.gr-p'));

        el.addEventListener('pointerenter', () => { focusIdx = i; idle.markInput(); });
        el.addEventListener('click', () => {
          idle.markInput();
          setIdx = (setIdx + 1) % sets.length;
          sets[setIdx].forEach((v, k) => springs[k].set(v));
        });
      });

      card.addEventListener('pointerleave', () => { focusIdx = -1; });
      viz.addEventListener('click', () => {
        idle.markInput();
        setIdx = (setIdx + 1) % sets.length;
        sets[setIdx].forEach((v, k) => springs[k].set(v));
      });

      sets[0].forEach((v, k) => springs[k].set(v));

      FORMA.onUpdate(({ params }) => {
        const k = Number(params.stiffness) || 175;
        springs.forEach((s) => { s.stiffness = k; });
      });

      FORMA.createLoop(({ dt }) => {
        if (idle.idle && FORMA.params.autoCycle !== false) {
          timer += dt;
          if (timer > 2.2) {
            timer = 0;
            setIdx = (setIdx + 1) % sets.length;
            sets[setIdx].forEach((v, k) => springs[k].set(v));
          }
        } else {
          timer = 0;
        }

        const glowAmt = Number(FORMA.params.glow) || 1.0;
        const dark = FORMA.theme === 'dark';

        for (let i = 0; i < 3; i++) {
          const v = FORMA.clamp(springs[i].step(dt), 0.04, 1.02);
          const C = 2 * Math.PI * specs[i].r;
          const isDim = focusIdx >= 0 && focusIdx !== i;
          const isHi = focusIdx === i;

          ringEls[i].setAttribute('stroke-dashoffset', (C * (1 - v)).toFixed(2));
          ringEls[i].style.opacity = isDim ? '0.24' : '1';
          ringEls[i].style.filter = (dark || isHi) ? ('drop-shadow(0 0 ' + ((isHi ? 12 : 6) * glowAmt).toFixed(1) + 'px ' + specs[i].color + '88)') : 'none';

          itemEls[i].classList.toggle('is-focus', isHi);
          itemEls[i].classList.toggle('is-dim', isDim);
          valEls[i].textContent = String(Math.round(v * specs[i].goal));
          pctEls[i].textContent = Math.round(v * 100) + '%';
        }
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
    summaryZh: '精巧指标瓷砖卡片，支持横向拖拽迷你折线图游标实时锁定精确时间点数值。',
    summaryEn: 'Metric tile whose crisp sparkline scrubs exact point values horizontally.',
    tags: ['卡片', '微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '曲线主色', labelEn: 'Line Color', type: 'color', defaultValue: '#007aff' },
      { key: 'strokeWidth', labelZh: '线宽', labelEn: 'Stroke Width', type: 'range', defaultValue: 2.4, min: 1.5, max: 3.6, step: 0.2, unit: 'px' },
      { key: 'fillArea', labelZh: '柔光面积', labelEn: 'Area Fill', type: 'toggle', defaultValue: true },
    ],
    html: `
      <div class="spk-card" id="spkCard">
        <div class="spk-head">
          <div>
            <div class="spk-label">ACTIVE SESSIONS</div>
            <div class="spk-val tabular" id="spkVal">12,840</div>
          </div>
          <div class="spk-right">
            <div class="spk-delta tabular" id="spkDelta">+6.4%</div>
            <div class="spk-time mono" id="spkTime">14:30 UTC</div>
          </div>
        </div>
        <div class="spk-plot" id="spkPlot">
          <svg viewBox="0 0 340 96" class="spk-svg" preserveAspectRatio="none">
            <defs>
              <linearGradient id="spkGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" id="spkTop" stop-color="#007aff" stop-opacity="0.22"/>
                <stop offset="100%" id="spkBot" stop-color="#007aff" stop-opacity="0"/>
              </linearGradient>
            </defs>
            <path id="spkArea" fill="url(#spkGrad)"/>
            <path id="spkLine" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
            <line id="spkCursor" y1="6" y2="90" stroke-width="1.2" stroke-dasharray="2.5 2.5"/>
            <circle id="spkGlow" r="9" opacity="0.22"/>
            <circle id="spkDot" r="4.2" stroke-width="2.2"/>
          </svg>
        </div>
        <div class="spk-foot">
          <span class="mono">09:00</span>
          <span>Scrub horizontally across sparkline</span>
          <span class="mono">18:00</span>
        </div>
      </div>
    `,
    css: `
      .spk-card {
        width: min(404px, calc(100% - 28px));
        padding: 20px 22px 16px;
        border-radius: 24px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 20px 44px rgba(15, 23, 42, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.9);
      }
      [data-theme="dark"] .spk-card {
        box-shadow: 0 22px 46px rgba(0, 0, 0, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.08);
      }
      .spk-head {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        margin-bottom: 14px;
      }
      .spk-label {
        font-size: 10px;
        font-weight: 700;
        letter-spacing: 0.12em;
        color: var(--ink-3);
      }
      .spk-val {
        font-size: 36px;
        font-weight: 700;
        letter-spacing: -0.04em;
        line-height: 1.08;
        color: var(--ink);
        margin-top: 4px;
      }
      .spk-right {
        text-align: right;
      }
      .spk-delta {
        display: inline-block;
        font-size: 11.5px;
        font-weight: 700;
        padding: 3px 9px;
        border-radius: 999px;
        background: rgba(52, 199, 89, 0.14);
        color: var(--apple-green);
      }
      .spk-delta.neg {
        background: rgba(255, 59, 48, 0.14);
        color: var(--apple-red);
      }
      .spk-time {
        margin-top: 6px;
        font-size: 10.5px;
        color: var(--ink-3);
      }
      .spk-plot {
        height: 100px;
        border-radius: 14px;
        background: var(--card-surface);
        border: 1px solid var(--line);
        padding: 4px 6px;
        cursor: ew-resize;
        touch-action: none;
      }
      .spk-svg {
        width: 100%;
        height: 100%;
        display: block;
        overflow: visible;
      }
      #spkCursor { stroke: var(--line-strong); }
      #spkDot { fill: var(--card-bg); }
      .spk-foot {
        margin-top: 12px;
        display: flex;
        justify-content: space-between;
        font-size: 10.5px;
        color: var(--ink-3);
      }
    `,
    js: `
      const plot = document.getElementById('spkPlot');
      const areaEl = document.getElementById('spkArea');
      const lineEl = document.getElementById('spkLine');
      const cursorEl = document.getElementById('spkCursor');
      const glowEl = document.getElementById('spkGlow');
      const dotEl = document.getElementById('spkDot');
      const valEl = document.getElementById('spkVal');
      const deltaEl = document.getElementById('spkDelta');
      const timeEl = document.getElementById('spkTime');
      const topStop = document.getElementById('spkTop');
      const botStop = document.getElementById('spkBot');

      const series = [
        10420, 10880, 10610, 11240, 11920, 11580, 12140, 12680, 12320, 13190,
        13540, 12960, 13820, 14210, 13980, 14640, 14320, 14950, 15280
      ];
      const baseVal = series[0];
      const minV = 9800, maxV = 15800;
      const W = 340, H = 96;

      const pts = series.map((v, i) => ({
        x: (i / (series.length - 1)) * W,
        y: 86 - ((v - minV) / (maxV - minV)) * 74
      }));

      let pathD = 'M ' + pts[0].x.toFixed(1) + ' ' + pts[0].y.toFixed(1);
      for (let i = 0; i < pts.length - 1; i++) {
        const mx = (pts[i].x + pts[i + 1].x) * 0.5;
        const my = (pts[i].y + pts[i + 1].y) * 0.5;
        pathD += ' Q ' + pts[i].x.toFixed(1) + ' ' + pts[i].y.toFixed(1) + ', ' + mx.toFixed(1) + ' ' + my.toFixed(1);
      }
      pathD += ' L ' + pts[pts.length - 1].x.toFixed(1) + ' ' + pts[pts.length - 1].y.toFixed(1);
      lineEl.setAttribute('d', pathD);
      areaEl.setAttribute('d', pathD + ' L ' + W + ' ' + H + ' L 0 ' + H + ' Z');

      const idle = FORMA.createIdleController(plot, 2000);
      const uSpring = new FORMA.Spring(0.62, { stiffness: 260, damping: 26 });

      function scrub(e) {
        const r = plot.getBoundingClientRect();
        uSpring.set(FORMA.clamp((e.clientX - r.left) / Math.max(1, r.width), 0, 1));
      }
      plot.addEventListener('pointerdown', (e) => { idle.markInput(); scrub(e); });
      plot.addEventListener('pointermove', (e) => {
        if (e.buttons > 0 || e.pointerType === 'mouse') { idle.markInput(); scrub(e); }
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle) {
          uSpring.set(0.5 + 0.44 * Math.sin(elapsed * 0.95));
        }
        const accent = String(FORMA.params.accent || '#007aff');
        const sw = Number(FORMA.params.strokeWidth) || 2.4;
        const fillArea = FORMA.params.fillArea !== false;

        lineEl.setAttribute('stroke', accent);
        lineEl.setAttribute('stroke-width', String(sw));
        dotEl.setAttribute('stroke', accent);
        glowEl.setAttribute('fill', accent);
        topStop.setAttribute('stop-color', accent);
        botStop.setAttribute('stop-color', accent);
        areaEl.style.opacity = fillArea ? '1' : '0';

        const u = FORMA.clamp(uSpring.step(dt), 0, 1);
        const fIdx = u * (series.length - 1);
        const i0 = Math.floor(fIdx);
        const i1 = Math.min(series.length - 1, i0 + 1);
        const val = FORMA.lerp(series[i0], series[i1], fIdx - i0);
        const px = u * W;
        const py = 86 - ((val - minV) / (maxV - minV)) * 74;

        cursorEl.setAttribute('x1', px.toFixed(1));
        cursorEl.setAttribute('x2', px.toFixed(1));
        dotEl.setAttribute('cx', px.toFixed(1));
        dotEl.setAttribute('cy', py.toFixed(1));
        glowEl.setAttribute('cx', px.toFixed(1));
        glowEl.setAttribute('cy', py.toFixed(1));

        valEl.textContent = Math.round(val).toLocaleString('en-US');
        const pct = ((val - baseVal) / baseVal) * 100;
        deltaEl.classList.toggle('neg', pct < 0);
        deltaEl.textContent = (pct >= 0 ? '+' : '') + pct.toFixed(1) + '%';

        const totalMin = Math.round(9 * 60 + u * 9 * 60);
        const hh = String(Math.floor(totalMin / 60)).padStart(2, '0');
        const mm = String(totalMin % 60).padStart(2, '0');
        timeEl.textContent = hh + ':' + mm + ' UTC';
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
    summaryZh: '多段环形占比图表与可点击分类标签同步联动，选中分段弹簧加粗凸显。',
    summaryEn: 'Multi-segment donut chart synchronized smoothly with clickable category tabs.',
    tags: ['卡片', '微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'thickness', labelZh: '环宽', labelEn: 'Thickness', type: 'range', defaultValue: 20, min: 14, max: 26, step: 2, unit: 'px' },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 220, min: 130, max: 320, step: 10 },
      { key: 'autoRotate', labelZh: '自动轮播焦点', labelEn: 'Auto Focus', type: 'toggle', defaultValue: true },
    ],
    html: `
      <div class="dnt-card" id="dntCard">
        <div class="dnt-viz">
          <svg viewBox="0 0 190 190" class="dnt-svg" id="dntSvg"></svg>
          <div class="dnt-center">
            <div class="dnt-pct tabular" id="dntPct">38%</div>
            <div class="dnt-cat" id="dntCat">Compute</div>
          </div>
        </div>
        <div class="dnt-side">
          <div class="dnt-kicker">CLOUD SPEND MIX</div>
          <div class="dnt-total tabular" id="dntMoney">$14,820</div>
          <div class="dnt-tabs" id="dntTabs"></div>
        </div>
      </div>
    `,
    css: `
      .dnt-card {
        width: min(448px, calc(100% - 28px));
        padding: 20px 22px;
        border-radius: 24px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 18px 40px rgba(15, 23, 42, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.85);
        display: grid;
        grid-template-columns: 178px 1fr;
        gap: 20px;
        align-items: center;
      }
      [data-theme="dark"] .dnt-card {
        box-shadow: 0 22px 46px rgba(0, 0, 0, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.07);
      }
      .dnt-viz {
        position: relative;
        width: 178px;
        height: 178px;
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
        font-size: 30px;
        font-weight: 700;
        letter-spacing: -0.03em;
        line-height: 1;
        color: var(--ink);
      }
      .dnt-cat {
        margin-top: 4px;
        font-size: 11px;
        font-weight: 600;
        color: var(--ink-2);
      }
      .dnt-kicker {
        font-size: 9.5px;
        font-weight: 700;
        letter-spacing: 0.12em;
        color: var(--ink-3);
      }
      .dnt-total {
        font-size: 26px;
        font-weight: 700;
        letter-spacing: -0.03em;
        color: var(--ink);
        margin: 3px 0 12px;
      }
      .dnt-tabs {
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .dnt-tab {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 7px 11px;
        border-radius: 10px;
        border: 1px solid var(--line);
        background: var(--card-surface);
        color: var(--ink-2);
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
        transition: all 160ms ease;
      }
      .dnt-tab.active {
        background: var(--card-bg);
        color: var(--ink);
        border-color: var(--line-strong);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
      }
      .dnt-tab-l {
        display: inline-flex;
        align-items: center;
        gap: 7px;
      }
      .dnt-dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
      }
    `,
    js: `
      const card = document.getElementById('dntCard');
      const svg = document.getElementById('dntSvg');
      const tabsWrap = document.getElementById('dntTabs');
      const pctEl = document.getElementById('dntPct');
      const catEl = document.getElementById('dntCat');
      const moneyEl = document.getElementById('dntMoney');

      const segs = [
        { name: 'Compute', pct: 38, amt: 14820, color: '#007aff' },
        { name: 'AI Inference', pct: 29, amt: 11310, color: '#af52de' },
        { name: 'Storage', pct: 19, amt: 7410, color: '#34c759' },
        { name: 'Network', pct: 14, amt: 5460, color: '#ff9500' }
      ];
      const R = 70;
      const C = 2 * Math.PI * R;
      const gap = 8;

      const idle = FORMA.createIdleController(card, 2200);
      let activeIdx = 0;
      let timer = 0;

      const arcEls = [];
      const tabEls = [];
      const widthSprings = segs.map((_, i) => new FORMA.Spring(i === 0 ? 1 : 0, { stiffness: Number(FORMA.params.stiffness) || 220, damping: 20 }));
      const pctSpring = new FORMA.Spring(segs[0].pct, { stiffness: 200, damping: 22 });
      const amtSpring = new FORMA.Spring(segs[0].amt, { stiffness: 200, damping: 22 });

      const ns = 'http://www.w3.org/2000/svg';
      let accumDeg = -90;
      segs.forEach((s, i) => {
        const len = Math.max(4, (s.pct / 100) * C - gap);
        const circle = document.createElementNS(ns, 'circle');
        circle.setAttribute('cx', '95');
        circle.setAttribute('cy', '95');
        circle.setAttribute('r', String(R));
        circle.setAttribute('fill', 'none');
        circle.setAttribute('stroke', s.color);
        circle.setAttribute('stroke-linecap', 'round');
        circle.setAttribute('stroke-dasharray', len.toFixed(2) + ' ' + C.toFixed(2));
        circle.setAttribute('transform', 'rotate(' + accumDeg.toFixed(2) + ' 95 95)');
        circle.style.cursor = 'pointer';
        svg.appendChild(circle);
        arcEls.push(circle);
        accumDeg += (s.pct / 100) * 360;

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'dnt-tab';
        btn.innerHTML = '<span class="dnt-tab-l"><span class="dnt-dot" style="background:' + s.color + '"></span>' + s.name + '</span><span class="tabular">' + s.pct + '%</span>';
        tabsWrap.appendChild(btn);
        tabEls.push(btn);

        const pick = () => { idle.markInput(); selectSeg(i); };
        btn.addEventListener('click', pick);
        btn.addEventListener('pointerenter', pick);
        circle.addEventListener('click', pick);
        circle.addEventListener('pointerenter', pick);
      });

      function selectSeg(i) {
        activeIdx = i;
        tabEls.forEach((b, k) => b.classList.toggle('active', k === i));
        segs.forEach((_, k) => widthSprings[k].set(k === i ? 1 : 0));
        pctSpring.set(segs[i].pct);
        amtSpring.set(segs[i].amt);
        catEl.textContent = segs[i].name;
      }
      selectSeg(0);

      FORMA.onUpdate(({ params }) => {
        const k = Number(params.stiffness) || 220;
        widthSprings.forEach((s) => { s.stiffness = k; });
      });

      FORMA.createLoop(({ dt }) => {
        if (idle.idle && FORMA.params.autoRotate !== false) {
          timer += dt;
          if (timer > 1.9) {
            timer = 0;
            selectSeg((activeIdx + 1) % segs.length);
          }
        } else {
          timer = 0;
        }

        const baseW = Number(FORMA.params.thickness) || 20;
        for (let i = 0; i < segs.length; i++) {
          const boost = FORMA.clamp(widthSprings[i].step(dt), -0.1, 1.25);
          const sw = baseW + boost * 7;
          arcEls[i].setAttribute('stroke-width', sw.toFixed(2));
          arcEls[i].style.opacity = String(0.38 + boost * 0.62);
        }

        pctEl.textContent = Math.round(pctSpring.step(dt)) + '%';
        moneyEl.textContent = '$' + Math.round(amtSpring.step(dt)).toLocaleString('en-US');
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
    summaryZh: '极简金融持仓列表行（NVDA、AAPL、MSFT），配实时微型趋势线与涨跌胶囊。',
    summaryEn: 'Clean fintech asset rows (NVDA, AAPL) with live mini trendlines & rolling green/red deltas.',
    tags: ['卡片', '微交互', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'volatility', labelZh: '波动幅度', labelEn: 'Volatility', type: 'range', defaultValue: 1.0, min: 0.3, max: 2.0, step: 0.1 },
      { key: 'showDollar', labelZh: '金额涨跌显示', labelEn: 'Dollar Delta', type: 'toggle', defaultValue: false },
      { key: 'speed', labelZh: '行情刷新速率', labelEn: 'Feed Rate', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1 },
    ],
    html: `
      <div class="pf-card" id="pfCard">
        <div class="pf-head">
          <span class="pf-kicker">WATCHLIST · LIVE</span>
          <span class="pf-mode mono" id="pfMode">CLICK TO TOGGLE % / $</span>
        </div>
        <div class="pf-list" id="pfList"></div>
      </div>
    `,
    css: `
      .pf-card {
        width: min(444px, calc(100% - 28px));
        padding: 16px 18px 16px;
        border-radius: 22px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 18px 40px rgba(15, 23, 42, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.85);
      }
      [data-theme="dark"] .pf-card {
        box-shadow: 0 22px 46px rgba(0, 0, 0, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.07);
      }
      .pf-head {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 10px;
        padding: 0 4px;
      }
      .pf-kicker {
        font-size: 9.5px;
        font-weight: 700;
        letter-spacing: 0.12em;
        color: var(--ink-3);
      }
      .pf-mode {
        font-size: 9.5px;
        color: var(--ink-3);
      }
      .pf-list {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .pf-row {
        display: grid;
        grid-template-columns: 112px 1fr 104px;
        align-items: center;
        gap: 12px;
        padding: 11px 12px;
        border-radius: 14px;
        background: var(--card-surface);
        border: 1px solid transparent;
        cursor: pointer;
        transition: all 170ms cubic-bezier(0.22, 1, 0.36, 1);
      }
      .pf-row:hover, .pf-row.is-hi {
        background: var(--card-bg);
        border-color: var(--line-strong);
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.06);
        transform: translateY(-1px);
      }
      .pf-sym {
        font-size: 14.5px;
        font-weight: 700;
        color: var(--ink);
        letter-spacing: -0.01em;
      }
      .pf-name {
        font-size: 11px;
        color: var(--ink-2);
        margin-top: 1px;
      }
      .pf-spark {
        width: 100%;
        height: 32px;
      }
      .pf-spark svg {
        width: 100%;
        height: 100%;
        display: block;
        overflow: visible;
      }
      .pf-right {
        text-align: right;
      }
      .pf-price {
        font-size: 14.5px;
        font-weight: 700;
        color: var(--ink);
      }
      .pf-delta {
        margin-top: 3px;
        display: inline-block;
        font-size: 11px;
        font-weight: 700;
        padding: 2px 7px;
        border-radius: 6px;
        min-width: 60px;
        text-align: center;
      }
      .pf-delta.pos {
        background: rgba(52, 199, 89, 0.14);
        color: var(--apple-green);
      }
      .pf-delta.neg {
        background: rgba(255, 59, 48, 0.14);
        color: var(--apple-red);
      }
    `,
    js: `
      const card = document.getElementById('pfCard');
      const listEl = document.getElementById('pfList');
      const modeEl = document.getElementById('pfMode');

      const assets = [
        { sym: 'NVDA', name: 'NVIDIA Corp.', open: 136.4, price: 139.82, pts: [136.4, 136.9, 136.7, 137.4, 137.8, 137.5, 138.2, 138.9, 138.6, 139.4, 139.82] },
        { sym: 'AAPL', name: 'Apple Inc.', open: 229.1, price: 231.04, pts: [229.1, 229.4, 229.2, 229.8, 230.1, 229.9, 230.5, 230.3, 230.8, 230.9, 231.04] },
        { sym: 'MSFT', name: 'Microsoft', open: 428.5, price: 426.72, pts: [428.5, 428.1, 428.4, 427.8, 427.9, 427.2, 427.5, 426.9, 427.1, 426.6, 426.72] }
      ];

      let dollarMode = Boolean(FORMA.params.showDollar);
      let hoverRow = -1;
      let tickAccum = 0;
      const idle = FORMA.createIdleController(card, 2000);

      const rows = [];
      assets.forEach((a, i) => {
        const el = document.createElement('div');
        el.className = 'pf-row';
        el.innerHTML =
          '<div><div class="pf-sym">' + a.sym + '</div><div class="pf-name">' + a.name + '</div></div>' +
          '<div class="pf-spark"><svg viewBox="0 0 130 32" preserveAspectRatio="none"><path class="pf-path" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle class="pf-dot" r="2.8"/></svg></div>' +
          '<div class="pf-right"><div class="pf-price tabular"></div><div class="pf-delta tabular"></div></div>';
        listEl.appendChild(el);
        const priceSpring = new FORMA.Spring(a.price, { stiffness: 180, damping: 20 });
        rows.push({
          el,
          path: el.querySelector('.pf-path'),
          dot: el.querySelector('.pf-dot'),
          priceEl: el.querySelector('.pf-price'),
          deltaEl: el.querySelector('.pf-delta'),
          priceSpring
        });
        el.addEventListener('pointerenter', () => { hoverRow = i; idle.markInput(); });
        el.addEventListener('click', () => {
          idle.markInput();
          dollarMode = !dollarMode;
          modeEl.textContent = dollarMode ? 'MODE: $ CHANGE' : 'MODE: % CHANGE';
        });
      });

      listEl.addEventListener('pointerleave', () => { hoverRow = -1; });
      FORMA.onUpdate(({ params }) => {
        dollarMode = Boolean(params.showDollar);
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const vol = Number(FORMA.params.volatility) || 1.0;
        const spd = Number(FORMA.params.speed) || 1.0;
        const dark = FORMA.theme === 'dark';

        tickAccum += dt * spd;
        if (tickAccum >= 0.42) {
          tickAccum = 0;
          assets.forEach((a, i) => {
            const drift = Math.sin(elapsed * (1.7 + i * 0.8) + i * 2.1) * 0.36 + (Math.random() - 0.49) * 0.35;
            a.price = Math.max(a.open * 0.92, a.price + drift * vol * (a.open / 180));
            a.pts.push(a.price);
            if (a.pts.length > 18) a.pts.shift();
            rows[i].priceSpring.set(a.price);
          });
        }

        const autoRow = Math.floor(Math.max(0, elapsed) * 0.7) % assets.length;
        assets.forEach((a, i) => {
          const r = rows[i];
          const p = r.priceSpring.step(dt);
          const diff = p - a.open;
          const pct = (diff / a.open) * 100;
          const pos = diff >= 0;
          const col = pos ? (dark ? '#30d158' : '#34c759') : (dark ? '#ff453a' : '#ff3b30');

          r.el.classList.toggle('is-hi', hoverRow >= 0 ? hoverRow === i : autoRow === i);
          r.priceEl.textContent = '$' + p.toFixed(2);
          r.deltaEl.className = 'pf-delta tabular ' + (pos ? 'pos' : 'neg');
          r.deltaEl.textContent = dollarMode
            ? ((pos ? '+$' : '-$') + Math.abs(diff).toFixed(2))
            : ((pos ? '+' : '') + pct.toFixed(2) + '%');

          // Sparkline SVG path
          let minP = Infinity, maxP = -Infinity;
          for (let k = 0; k < a.pts.length; k++) {
            if (a.pts[k] < minP) minP = a.pts[k];
            if (a.pts[k] > maxP) maxP = a.pts[k];
          }
          const span = Math.max(0.25, maxP - minP);
          let d = '';
          let lx = 0, ly = 16;
          for (let k = 0; k < a.pts.length; k++) {
            const x = (k / (a.pts.length - 1)) * 124;
            const y = 28 - ((a.pts[k] - minP) / span) * 24;
            d += (k === 0 ? 'M ' : ' L ') + x.toFixed(1) + ' ' + y.toFixed(1);
            lx = x; ly = y;
          }
          r.path.setAttribute('d', d);
          r.path.setAttribute('stroke', col);
          r.dot.setAttribute('cx', lx.toFixed(1));
          r.dot.setAttribute('cy', ly.toFixed(1));
          r.dot.setAttribute('fill', col);
        });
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
    summaryZh: '实时波动的买盘（绿）与卖盘（红）横向流动性深度条微件，带价差徽章。',
    summaryEn: 'Real-time fluctuating bid (green) & ask (red) horizontal depth bars with spread badge.',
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
          <span>PRICE (USD)</span>
          <span>SIZE</span>
          <span>TOTAL</span>
        </div>
        <div class="ob-side" id="obAsks"></div>
        <div class="ob-mid">
          <span class="ob-price tabular" id="obPrice">142.84</span>
          <span class="ob-spread mono" id="obSpread">SPREAD 0.02 (0.014%)</span>
        </div>
        <div class="ob-side" id="obBids"></div>
      </div>
    `,
    css: `
      .ob-card {
        width: min(420px, calc(100% - 28px));
        padding: 14px 16px 14px;
        border-radius: 20px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 22px 48px rgba(0, 0, 0, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.08);
      }
      [data-theme="light"] .ob-card {
        box-shadow: 0 16px 36px rgba(15, 23, 42, 0.08);
      }
      .ob-head {
        display: grid;
        grid-template-columns: 1fr 1fr 1fr;
        font-size: 9.5px;
        font-weight: 700;
        letter-spacing: 0.08em;
        color: var(--ink-3);
        padding: 0 8px 8px;
      }
      .ob-head span:nth-child(2) { text-align: right; }
      .ob-head span:nth-child(3) { text-align: right; }
      .ob-side {
        display: flex;
        flex-direction: column;
        gap: 3px;
      }
      .ob-row {
        position: relative;
        display: grid;
        grid-template-columns: 1fr 1fr 1fr;
        align-items: center;
        padding: 4.5px 8px;
        border-radius: 7px;
        overflow: hidden;
        font-size: 11.5px;
        cursor: pointer;
        transition: background-color 140ms ease;
      }
      .ob-row:hover, .ob-row.is-hi {
        background: var(--card-surface);
      }
      .ob-depth {
        position: absolute;
        top: 1px;
        bottom: 1px;
        right: 0;
        width: 100%;
        border-radius: 6px;
        transform-origin: right center;
        pointer-events: none;
        will-change: transform;
      }
      .ob-row.ask .ob-depth {
        background: rgba(255, 69, 58, 0.16);
      }
      .ob-row.bid .ob-depth {
        background: rgba(48, 209, 88, 0.16);
      }
      .ob-row span {
        position: relative;
        z-index: 1;
      }
      .ob-row.ask .ob-p { color: var(--apple-red); font-weight: 650; }
      .ob-row.bid .ob-p { color: var(--apple-green); font-weight: 650; }
      .ob-sz { text-align: right; color: var(--ink); font-weight: 500; }
      .ob-tot { text-align: right; color: var(--ink-2); }
      .ob-mid {
        margin: 8px 0;
        padding: 7px 10px;
        border-radius: 10px;
        background: var(--card-surface);
        border: 1px solid var(--line);
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      .ob-price {
        font-size: 17px;
        font-weight: 700;
        letter-spacing: -0.02em;
        color: var(--ink);
      }
      .ob-spread {
        font-size: 10px;
        font-weight: 600;
        color: var(--ink-2);
      }
    `,
    js: `
      const card = document.getElementById('obCard');
      const asksWrap = document.getElementById('obAsks');
      const bidsWrap = document.getElementById('obBids');
      const priceEl = document.getElementById('obPrice');
      const spreadEl = document.getElementById('obSpread');

      const LEVELS = 4;
      let mid = 142.84;
      let tickAccum = 0;
      let hoverKey = '';
      const idle = FORMA.createIdleController(card, 2000);

      function makeSide(wrap, type, initSizes) {
        const rows = [];
        for (let i = 0; i < LEVELS; i++) {
          const el = document.createElement('div');
          el.className = 'ob-row ' + type + ' mono';
          el.innerHTML = '<div class="ob-depth"></div><span class="ob-p">0</span><span class="ob-sz">0</span><span class="ob-tot">0</span>';
          wrap.appendChild(el);
          const key = type + '-' + i;
          el.addEventListener('pointerenter', () => { hoverKey = key; idle.markInput(); });
          el.addEventListener('click', () => {
            idle.markInput();
            // Inject simulated market sweep impulse
            rows[i].size = Math.min(980, rows[i].size + 280);
            rows[i].spring.impulse(1.8);
          });
          rows.push({
            key,
            el,
            depth: el.querySelector('.ob-depth'),
            pEl: el.querySelector('.ob-p'),
            szEl: el.querySelector('.ob-sz'),
            totEl: el.querySelector('.ob-tot'),
            size: initSizes[i],
            spring: new FORMA.Spring(0.4, { stiffness: 220, damping: Number(FORMA.params.damping) || 20 })
          });
        }
        return rows;
      }

      const asks = makeSide(asksWrap, 'ask', [540, 390, 260, 145]);
      const bids = makeSide(bidsWrap, 'bid', [180, 310, 440, 620]);

      card.addEventListener('pointerleave', () => { hoverKey = ''; });

      FORMA.onUpdate(({ params }) => {
        const d = Number(params.damping) || 20;
        asks.forEach((r) => { r.spring.damping = d; });
        bids.forEach((r) => { r.spring.damping = d; });
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const vol = Number(FORMA.params.volatility) || 1.0;
        const scale = Number(FORMA.params.depthScale) || 1.0;

        tickAccum += dt;
        if (tickAccum >= 0.34) {
          tickAccum = 0;
          mid += (Math.sin(elapsed * 2.1) * 0.015 + (Math.random() - 0.5) * 0.025) * vol;
          asks.forEach((r, i) => {
            r.size = FORMA.clamp(r.size + (Math.random() - 0.48) * 95 * vol, 65, 920);
          });
          bids.forEach((r, i) => {
            r.size = FORMA.clamp(r.size + (Math.random() - 0.48) * 95 * vol, 65, 920);
          });
        }

        // Compute cumulative depth (asks accumulate bottom->top, bids top->bottom)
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

        const spread = 0.02 + Math.abs(Math.sin(elapsed * 1.3)) * 0.01;
        priceEl.textContent = '$' + mid.toFixed(2);
        spreadEl.textContent = 'SPREAD ' + spread.toFixed(2) + ' (' + ((spread / mid) * 100).toFixed(3) + '%)';

        for (let i = 0; i < LEVELS; i++) {
          const a = asks[i];
          const askPrice = mid + spread * 0.5 + (LEVELS - 1 - i) * 0.03;
          a.spring.set(FORMA.clamp((askTotals[i] / maxCum) * scale, 0.06, 1));
          const aw = FORMA.clamp(a.spring.step(dt), 0.04, 1);
          a.depth.style.transform = 'scaleX(' + aw.toFixed(4) + ')';
          a.pEl.textContent = askPrice.toFixed(2);
          a.szEl.textContent = Math.round(a.size).toLocaleString('en-US');
          a.totEl.textContent = Math.round(askTotals[i]).toLocaleString('en-US');
          a.el.classList.toggle('is-hi', hoverKey === a.key);

          const b = bids[i];
          const bidPrice = mid - spread * 0.5 - i * 0.03;
          b.spring.set(FORMA.clamp((bidTotals[i] / maxCum) * scale, 0.06, 1));
          const bw = FORMA.clamp(b.spring.step(dt), 0.04, 1);
          b.depth.style.transform = 'scaleX(' + bw.toFixed(4) + ')';
          b.pEl.textContent = bidPrice.toFixed(2);
          b.szEl.textContent = Math.round(b.size).toLocaleString('en-US');
          b.totEl.textContent = Math.round(bidTotals[i]).toLocaleString('en-US');
          b.el.classList.toggle('is-hi', hoverKey === b.key);
        }
      });
    `,
  },
];
