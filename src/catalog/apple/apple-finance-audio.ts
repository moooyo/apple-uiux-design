import type { ComponentItem } from '../../engine/types';

export const APPLE_FINANCE_AUDIO: ComponentItem[] = [
  // 51. apple-glass-tip-wheel
  {
    slug: 'apple-glass-tip-wheel',
    section: 'apple',
    group: 'apple-finance-audio',
    titleZh: '苹果液态玻璃小费计算卡',
    titleEn: 'Apple Pay Tip Calculator Card',
    summaryZh: '磨砂账单分摊卡搭配磁吸小费比例滚轮（10%–25%），实时滚动等宽总额与人均金额。',
    summaryEn: 'Frosted bill-splitting card with magnetic tip-percentage wheel (10%–25%) and live rolling tabular total.',
    tags: ['液态玻璃', '苹果风', 'WebGL2', 'Apple Pay'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'bill', labelZh: '账单金额', labelEn: 'Bill Amount', type: 'range', defaultValue: 84, min: 20, max: 300, step: 2, unit: '$' },
      { key: 'split', labelZh: '分摊人数', labelEn: 'Split Ways', type: 'range', defaultValue: 2, min: 1, max: 6, step: 1 },
      { key: 'refract', labelZh: '折射强度', labelEn: 'Refraction', type: 'range', defaultValue: 0.048, min: 0.02, max: 0.08, step: 0.002 },
    ],
    html: `<canvas id="cv" class="glass-cv"></canvas>`,
    css: `
      .glass-cv { width: 100%; height: 100%; display: block; cursor: ew-resize; touch-action: none; }
    `,
    js: `
      const canvas = document.getElementById('cv');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2400);

      const tips = [10, 12, 15, 18, 20, 22, 25];
      const idxSpring = new FORMA.Spring(3, { stiffness: 260, damping: 24 });
      const totalSpring = new FORMA.Spring(99.12, { stiffness: 200, damping: 22 });
      const eachSpring = new FORMA.Spring(49.56, { stiffness: 200, damping: 22 });
      let dragging = false;
      let startX = 0;
      let startIdx = 3;

      function getBill() { return Number(FORMA.params.bill) || 84; }
      function getSplit() { return Math.max(1, Math.round(Number(FORMA.params.split) || 2)); }

      function setTargetIndex(i) {
        const clamped = FORMA.clamp(i, 0, tips.length - 1);
        idxSpring.set(clamped);
      }

      canvas.addEventListener('pointerdown', (e) => {
        dragging = true;
        startX = e.clientX;
        startIdx = idxSpring.target;
        canvas.setPointerCapture(e.pointerId);
        idle.markInput();
      });

      canvas.addEventListener('pointermove', (e) => {
        const rect = canvas.getBoundingClientRect();
        if (dragging) {
          const dx = e.clientX - startX;
          setTargetIndex(startIdx - dx / 44);
        } else if (e.pointerType === 'mouse') {
          const nx = FORMA.clamp((e.clientX - rect.left) / rect.width, 0, 1);
          const wheelLeft = 0.16, wheelRight = 0.84;
          if (nx >= wheelLeft && nx <= wheelRight && e.clientY - rect.top > rect.height * 0.56) {
            const t = (nx - wheelLeft) / (wheelRight - wheelLeft);
            setTargetIndex(Math.round(t * (tips.length - 1)));
          }
        }
      });

      window.addEventListener('pointerup', () => {
        if (dragging) {
          dragging = false;
          setTargetIndex(Math.round(idxSpring.target));
        }
      });

      canvas.addEventListener('click', (e) => {
        if (Math.abs(e.clientX - startX) < 6) {
          const next = (Math.round(idxSpring.target) + 1) % tips.length;
          setTargetIndex(next);
          idle.markInput();
        }
      });

      window.addEventListener('resize', () => surface.resize());
      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt, elapsed }) => {
        surface.resize();
        const w = surface.width, h = surface.height;
        const dark = FORMA.theme === 'dark';

        if (idle.idle && !dragging) {
          const wave = (Math.sin(elapsed * 0.85) * 0.5 + 0.5) * (tips.length - 1);
          const snapped = FORMA.magneticSnap(wave, [0, 1, 2, 3, 4, 5, 6], 0.32, 0.82);
          idxSpring.set(snapped);
        }

        const idx = idxSpring.step(dt);
        const low = Math.floor(FORMA.clamp(idx, 0, tips.length - 1));
        const high = Math.min(tips.length - 1, low + 1);
        const frac = idx - low;
        const tipPct = FORMA.lerp(tips[low], tips[high], frac);
        const bill = getBill();
        const split = getSplit();
        const tipAmt = bill * (tipPct / 100);
        const total = bill + tipAmt;
        const each = total / split;

        totalSpring.set(total);
        eachSpring.set(each);
        const dispTotal = totalSpring.step(dt);
        const dispEach = eachSpring.step(dt);

        const cardW = Math.min(392, w * 0.84);
        const cardH = Math.min(256, h * 0.82);
        const cx = w * 0.5, cy = h * 0.5;
        const left = cx - cardW * 0.5, top = cy - cardH * 0.5;
        const wheelY = top + cardH * 0.76;
        const wheelW = cardW - 44;

        surface.bakeBackground((ctx, bw, bh) => {
          const bgGrad = ctx.createLinearGradient(0, 0, bw, bh);
          if (dark) {
            bgGrad.addColorStop(0, '#07080d');
            bgGrad.addColorStop(1, '#10141f');
          } else {
            bgGrad.addColorStop(0, '#eef1f6');
            bgGrad.addColorStop(1, '#e5e9f2');
          }
          ctx.fillStyle = bgGrad;
          ctx.fillRect(0, 0, bw, bh);

          // Subtle ambient radial glow behind card
          const glow = ctx.createRadialGradient(cx, cy - 30, 12, cx, cy, cardW * 0.75);
          glow.addColorStop(0, dark ? 'rgba(10,132,255,0.22)' : 'rgba(0,122,255,0.12)');
          glow.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = glow;
          ctx.fillRect(0, 0, bw, bh);

          // Main frosted card
          ctx.save();
          ctx.shadowColor = dark ? 'rgba(0,0,0,0.48)' : 'rgba(15,23,42,0.10)';
          ctx.shadowBlur = 28;
          ctx.shadowOffsetY = 12;
          ctx.beginPath();
          ctx.roundRect(left, top, cardW, cardH, 24);
          ctx.fillStyle = dark ? 'rgba(24,25,30,0.92)' : 'rgba(255,255,255,0.92)';
          ctx.fill();
          ctx.restore();

          ctx.beginPath();
          ctx.roundRect(left, top, cardW, cardH, 24);
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.07)';
          ctx.lineWidth = 1;
          ctx.stroke();

          // Header row
          ctx.fillStyle = dark ? '#0a84ff' : '#007aff';
          ctx.beginPath();
          ctx.roundRect(left + 22, top + 20, 68, 22, 11);
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.font = '600 11px -apple-system, BlinkMacSystemFont, sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('Apple Pay', left + 56, top + 31.5);

          ctx.fillStyle = dark ? '#a1a1a6' : '#6e6e73';
          ctx.font = '500 12px -apple-system, BlinkMacSystemFont, sans-serif';
          ctx.textAlign = 'right';
          ctx.fillText('Bill $' + bill.toFixed(0) + '  ·  Split ' + split + '×', left + cardW - 22, top + 31.5);

          // Main total & per person
          ctx.textAlign = 'left';
          ctx.fillStyle = dark ? '#8e8e93' : '#86868b';
          ctx.font = '500 11px -apple-system, BlinkMacSystemFont, sans-serif';
          ctx.fillText('TOTAL WITH TIP', left + 24, top + 68);

          ctx.fillStyle = dark ? '#f5f5f7' : '#111111';
          ctx.font = '700 34px "SF Pro Display", -apple-system, sans-serif';
          ctx.fillText('$' + dispTotal.toFixed(2), left + 22, top + 100);

          ctx.textAlign = 'right';
          ctx.fillStyle = dark ? '#30d158' : '#248a3d';
          ctx.font = '600 12px -apple-system, BlinkMacSystemFont, sans-serif';
          ctx.fillText('+$' + tipAmt.toFixed(2) + ' (' + Math.round(tipPct) + '%)', left + cardW - 22, top + 84);
          ctx.fillStyle = dark ? '#a1a1a6' : '#6e6e73';
          ctx.font = '600 14px "SF Pro Display", -apple-system, sans-serif';
          ctx.fillText('$' + dispEach.toFixed(2) + ' / ea', left + cardW - 22, top + 106);

          // Divider
          ctx.beginPath();
          ctx.moveTo(left + 22, top + 132);
          ctx.lineTo(left + cardW - 22, top + 132);
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.07)';
          ctx.stroke();

          // Tip wheel track
          const trackLeft = cx - wheelW * 0.5;
          ctx.beginPath();
          ctx.roundRect(trackLeft, wheelY - 24, wheelW, 48, 24);
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.05)' : 'rgba(118,118,128,0.09)';
          ctx.fill();

          // Ticks & percentages
          const stepPx = (wheelW - 56) / (tips.length - 1);
          for (let i = 0; i < tips.length; i++) {
            const x = trackLeft + 28 + i * stepPx;
            const dist = Math.abs(i - idx);
            const active = Math.max(0, 1 - dist);
            ctx.fillStyle = active > 0.45
              ? (dark ? '#ffffff' : '#007aff')
              : (dark ? 'rgba(245,245,247,0.48)' : 'rgba(17,17,17,0.45)');
            ctx.font = (active > 0.45 ? '700 14px' : '500 12px') + ' -apple-system, BlinkMacSystemFont, sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(tips[i] + '%', x, wheelY - 2);

            ctx.fillStyle = active > 0.45
              ? (dark ? '#0a84ff' : '#007aff')
              : (dark ? 'rgba(255,255,255,0.18)' : 'rgba(0,0,0,0.16)');
            ctx.fillRect(x - 0.75, wheelY + 12, 1.5, active > 0.45 ? 7 : 4);
          }
        });

        const stepPx = (wheelW - 56) / (tips.length - 1);
        const lensX = (cx - wheelW * 0.5) + 28 + idx * stepPx;
        const stretch = 1 + Math.min(Math.abs(idxSpring.velocity) * 0.03, 0.24);

        surface.render(
          [{ x: lensX, y: wheelY, w: 62, h: 42, r: 21, stretchX: stretch, circle: false }],
          {
            time: elapsed,
            dark,
            refract: Number(FORMA.params.refract) || 0.048,
            dispersion: 0.009,
            tintAlpha: dark ? 0.14 : 0.12,
            accent: dark ? '#0a84ff' : '#007aff',
          }
        );
      });
    `,
  },

  // 52. apple-glass-stock-ticker
  {
    slug: 'apple-glass-stock-ticker',
    section: 'apple',
    group: 'apple-finance-audio',
    titleZh: '苹果液态玻璃股市行情卡',
    titleEn: 'Stock Ticker Card',
    summaryZh: '迷你液态玻璃走势卡（AAPL），支持指针滑动光学探针查价与苹果绿/红涨跌胶囊。',
    summaryEn: 'Mini frosted glass sparkline card (AAPL) with scrubbable price probe and Apple-green/red delta pill.',
    tags: ['液态玻璃', '苹果风', 'WebGL2'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'volatility', labelZh: '波动幅度', labelEn: 'Volatility', type: 'range', defaultValue: 1.0, min: 0.4, max: 1.8, step: 0.1 },
      { key: 'refract', labelZh: '透镜折射', labelEn: 'Lens Refraction', type: 'range', defaultValue: 0.046, min: 0.02, max: 0.08, step: 0.002 },
    ],
    html: `<canvas id="cv" class="stock-cv"></canvas>`,
    css: `.stock-cv { width: 100%; height: 100%; display: block; cursor: crosshair; touch-action: none; }`,
    js: `
      const canvas = document.getElementById('cv');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2200);

      const baseSeries = [
        221.4, 222.1, 221.8, 223.0, 224.2, 223.5, 222.9, 224.8,
        225.6, 224.9, 226.4, 227.1, 226.2, 225.4, 226.9, 228.1,
        227.6, 229.2, 228.5, 230.4, 229.8, 231.2, 230.7, 232.1,
        231.5, 233.0, 232.4, 231.8, 233.6, 234.4
      ];
      const probeSpring = new FORMA.Spring(0.72, { stiffness: 240, damping: 24 });

      function sampleSeries(t, vol) {
        const f = FORMA.clamp(t, 0, 1) * (baseSeries.length - 1);
        const i = Math.floor(f);
        const j = Math.min(baseSeries.length - 1, i + 1);
        const raw = FORMA.lerp(baseSeries[i], baseSeries[j], f - i);
        const base = baseSeries[0];
        return base + (raw - base) * vol;
      }

      function handlePointer(e) {
        const rect = canvas.getBoundingClientRect();
        const cardW = Math.min(392, rect.width * 0.84);
        const left = (rect.width - cardW) * 0.5 + 24;
        const chartW = cardW - 48;
        const t = FORMA.clamp((e.clientX - rect.left - left) / chartW, 0, 1);
        probeSpring.set(t);
        idle.markInput();
      }

      canvas.addEventListener('pointerdown', handlePointer);
      canvas.addEventListener('pointermove', (e) => {
        if (e.buttons > 0 || e.pointerType === 'mouse') handlePointer(e);
      });
      window.addEventListener('resize', () => surface.resize());
      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt, elapsed }) => {
        surface.resize();
        const w = surface.width, h = surface.height;
        const dark = FORMA.theme === 'dark';
        const vol = Number(FORMA.params.volatility) || 1.0;

        if (idle.idle) {
          probeSpring.set(0.5 + Math.sin(elapsed * 0.95) * 0.42);
        }
        const t = FORMA.clamp(probeSpring.step(dt), 0, 1);
        const price = sampleSeries(t, vol);
        const openPrice = baseSeries[0];
        const delta = price - openPrice;
        const deltaPct = (delta / openPrice) * 100;
        const up = delta >= 0;
        const sigColor = up ? (dark ? '#30d158' : '#28cd41') : (dark ? '#ff453a' : '#ff3b30');

        const cardW = Math.min(396, w * 0.84);
        const cardH = Math.min(252, h * 0.82);
        const cx = w * 0.5, cy = h * 0.5;
        const left = cx - cardW * 0.5, top = cy - cardH * 0.5;
        const chartL = left + 24, chartR = left + cardW - 24;
        const chartT = top + 112, chartB = top + cardH - 36;
        const chartW = chartR - chartL, chartH = chartB - chartT;

        const vals = baseSeries.map((v) => openPrice + (v - openPrice) * vol);
        const minV = Math.min(...vals) - 1.5;
        const maxV = Math.max(...vals) + 1.5;
        const yFor = (v) => chartB - ((v - minV) / (maxV - minV)) * chartH;

        const probeX = chartL + t * chartW;
        const probeY = yFor(price);

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#06070a' : '#f0f2f6';
          ctx.fillRect(0, 0, bw, bh);

          ctx.save();
          ctx.shadowColor = dark ? 'rgba(0,0,0,0.5)' : 'rgba(15,23,42,0.09)';
          ctx.shadowBlur = 28;
          ctx.shadowOffsetY = 12;
          ctx.beginPath();
          ctx.roundRect(left, top, cardW, cardH, 24);
          ctx.fillStyle = dark ? '#141519' : '#ffffff';
          ctx.fill();
          ctx.restore();

          ctx.beginPath();
          ctx.roundRect(left, top, cardW, cardH, 24);
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.11)' : 'rgba(0,0,0,0.07)';
          ctx.lineWidth = 1;
          ctx.stroke();

          // Symbol & company
          ctx.fillStyle = dark ? '#f5f5f7' : '#111111';
          ctx.font = '700 20px "SF Pro Display", -apple-system, sans-serif';
          ctx.textAlign = 'left';
          ctx.textBaseline = 'alphabetic';
          ctx.fillText('AAPL', left + 24, top + 40);

          ctx.fillStyle = dark ? '#8e8e93' : '#6e6e73';
          ctx.font = '500 12px -apple-system, sans-serif';
          ctx.fillText('Apple Inc. · NASDAQ', left + 24, top + 57);

          // Price & Delta Pill
          ctx.textAlign = 'right';
          ctx.fillStyle = dark ? '#f5f5f7' : '#111111';
          ctx.font = '700 26px "SF Pro Display", -apple-system, sans-serif';
          ctx.fillText('$' + price.toFixed(2), left + cardW - 24, top + 42);

          const pillW = 78, pillH = 22;
          ctx.beginPath();
          ctx.roundRect(left + cardW - 24 - pillW, top + 50, pillW, pillH, 11);
          ctx.fillStyle = up
            ? (dark ? 'rgba(48,209,88,0.18)' : 'rgba(40,205,65,0.14)')
            : (dark ? 'rgba(255,69,58,0.18)' : 'rgba(255,59,48,0.14)');
          ctx.fill();
          ctx.fillStyle = sigColor;
          ctx.font = '700 11px "SF Mono", ui-monospace, monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText((up ? '+' : '') + deltaPct.toFixed(2) + '%', left + cardW - 24 - pillW * 0.5, top + 61.5);

          // Baseline dotted
          const baseY = yFor(openPrice);
          ctx.save();
          ctx.setLineDash([3, 4]);
          ctx.beginPath();
          ctx.moveTo(chartL, baseY);
          ctx.lineTo(chartR, baseY);
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.14)' : 'rgba(0,0,0,0.13)';
          ctx.lineWidth = 1;
          ctx.stroke();
          ctx.restore();

          // Area fill
          const areaGrad = ctx.createLinearGradient(0, chartT, 0, chartB);
          areaGrad.addColorStop(0, up ? 'rgba(52,199,89,0.28)' : 'rgba(255,59,48,0.26)');
          areaGrad.addColorStop(1, 'rgba(52,199,89,0.0)');
          ctx.beginPath();
          for (let i = 0; i < vals.length; i++) {
            const x = chartL + (i / (vals.length - 1)) * chartW;
            const y = yFor(vals[i]);
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.lineTo(chartR, chartB);
          ctx.lineTo(chartL, chartB);
          ctx.closePath();
          ctx.fillStyle = areaGrad;
          ctx.fill();

          // Sparkline stroke
          ctx.beginPath();
          for (let i = 0; i < vals.length; i++) {
            const x = chartL + (i / (vals.length - 1)) * chartW;
            const y = yFor(vals[i]);
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.strokeStyle = sigColor;
          ctx.lineWidth = 2.4;
          ctx.lineJoin = 'round';
          ctx.stroke();

          // Probe vertical hairline & dot
          ctx.beginPath();
          ctx.moveTo(probeX, chartT - 8);
          ctx.lineTo(probeX, chartB);
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.26)' : 'rgba(0,0,0,0.18)';
          ctx.lineWidth = 1;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(probeX, probeY, 4.5, 0, Math.PI * 2);
          ctx.fillStyle = sigColor;
          ctx.fill();
          ctx.strokeStyle = dark ? '#141519' : '#ffffff';
          ctx.lineWidth = 2;
          ctx.stroke();

          // Time axis labels
          ctx.fillStyle = dark ? '#6e6e73' : '#86868b';
          ctx.font = '500 10px "SF Mono", ui-monospace, monospace';
          ctx.textAlign = 'left';
          ctx.fillText('09:30', chartL, chartB + 16);
          ctx.textAlign = 'center';
          const mins = Math.round(t * 390);
          const hh = 9 + Math.floor((30 + mins) / 60);
          const mm = (30 + mins) % 60;
          ctx.fillText(String(hh).padStart(2, '0') + ':' + String(mm).padStart(2, '0'), probeX, chartB + 16);
          ctx.textAlign = 'right';
          ctx.fillText('16:00', chartR, chartB + 16);
        });

        surface.render(
          [{ x: probeX, y: probeY, r: 28, circle: true }],
          {
            time: elapsed,
            dark,
            refract: Number(FORMA.params.refract) || 0.046,
            dispersion: 0.008,
            tintAlpha: dark ? 0.1 : 0.09,
            accent: sigColor,
          }
        );
      });
    `,
  },

  // 53. apple-glass-currency-flip
  {
    slug: 'apple-glass-currency-flip',
    section: 'apple',
    group: 'apple-finance-audio',
    titleZh: '苹果液态玻璃双币翻转汇率卡',
    titleEn: 'Dual-Currency Flip Card',
    summaryZh: '玻璃质感双币实时换算卡（USD ⇄ JPY/CNY），支持 180° 翻转互换与等宽数字顺滑滚动。',
    summaryEn: 'Glass FX converter swapping USD <-> JPY/CNY with 180° swap spin and rolling tabular digits.',
    tags: ['液态玻璃', '苹果风', 'WebGL2'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'amount', labelZh: '输入金额', labelEn: 'Amount', type: 'range', defaultValue: 420, min: 50, max: 2000, step: 10 },
      {
        key: 'pair',
        labelZh: '目标币种',
        labelEn: 'Target Pair',
        type: 'select',
        defaultValue: 'JPY',
        options: [
          { value: 'JPY', labelZh: '日元 JPY', labelEn: 'JPY' },
          { value: 'CNY', labelZh: '人民币 CNY', labelEn: 'CNY' },
          { value: 'EUR', labelZh: '欧元 EUR', labelEn: 'EUR' },
        ],
      },
      { key: 'refract', labelZh: '折射强度', labelEn: 'Refraction', type: 'range', defaultValue: 0.048, min: 0.02, max: 0.08, step: 0.002 },
    ],
    html: `<canvas id="cv" class="fx-cv"></canvas>`,
    css: `.fx-cv { width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; }`,
    js: `
      const canvas = document.getElementById('cv');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2500);

      const rates = { JPY: 152.4, CNY: 7.24, EUR: 0.92 };
      const symbols = { USD: '$', JPY: '¥', CNY: '¥', EUR: '€' };
      const names = { USD: 'US Dollar', JPY: 'Japanese Yen', CNY: 'Chinese Yuan', EUR: 'Euro' };

      let flipped = false;
      const flipSpring = new FORMA.Spring(0, { stiffness: 220, damping: 20 });
      const topValSpring = new FORMA.Spring(420, { stiffness: 180, damping: 22 });
      const botValSpring = new FORMA.Spring(64008, { stiffness: 180, damping: 22 });
      let lastAutoSwap = 0;

      function triggerFlip() {
        flipped = !flipped;
        flipSpring.set(flipped ? 1 : 0);
        idle.markInput();
      }

      canvas.addEventListener('click', triggerFlip);
      canvas.addEventListener('pointerdown', () => idle.markInput());
      window.addEventListener('resize', () => surface.resize());
      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt, elapsed }) => {
        surface.resize();
        const w = surface.width, h = surface.height;
        const dark = FORMA.theme === 'dark';

        if (idle.idle && elapsed - lastAutoSwap > 2.4) {
          lastAutoSwap = elapsed;
          flipped = !flipped;
          flipSpring.set(flipped ? 1 : 0);
        }

        const f = flipSpring.step(dt);
        const pair = String(FORMA.params.pair || 'JPY');
        const rate = rates[pair] || 152.4;
        const baseAmt = Number(FORMA.params.amount) || 420;

        const topCode = f < 0.5 ? 'USD' : pair;
        const botCode = f < 0.5 ? pair : 'USD';
        const targetTop = f < 0.5 ? baseAmt : baseAmt * rate;
        const targetBot = f < 0.5 ? baseAmt * rate : baseAmt;

        topValSpring.set(targetTop);
        botValSpring.set(targetBot);
        const vTop = topValSpring.step(dt);
        const vBot = botValSpring.step(dt);

        const cardW = Math.min(388, w * 0.84);
        const rowH = 92;
        const gap = 14;
        const cx = w * 0.5, cy = h * 0.5;
        const left = cx - cardW * 0.5;
        const topY = cy - rowH - gap * 0.5;
        const botY = cy + gap * 0.5;
        const swapOffset = Math.sin(f * Math.PI) * 14;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#06070b' : '#eff2f7';
          ctx.fillRect(0, 0, bw, bh);

          // Decorative ambient gradient
          const g = ctx.createRadialGradient(cx, cy, 10, cx, cy, 220);
          g.addColorStop(0, dark ? 'rgba(56,189,248,0.18)' : 'rgba(2,132,199,0.11)');
          g.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, bw, bh);

          function drawRow(y, code, val, badgeCol) {
            ctx.save();
            ctx.shadowColor = dark ? 'rgba(0,0,0,0.42)' : 'rgba(15,23,42,0.08)';
            ctx.shadowBlur = 22;
            ctx.shadowOffsetY = 8;
            ctx.beginPath();
            ctx.roundRect(left, y, cardW, rowH, 22);
            ctx.fillStyle = dark ? '#15171d' : '#ffffff';
            ctx.fill();
            ctx.restore();

            ctx.beginPath();
            ctx.roundRect(left, y, cardW, rowH, 22);
            ctx.strokeStyle = dark ? 'rgba(255,255,255,0.11)' : 'rgba(0,0,0,0.07)';
            ctx.lineWidth = 1;
            ctx.stroke();

            // Currency badge
            ctx.beginPath();
            ctx.arc(left + 36, y + rowH * 0.5, 18, 0, Math.PI * 2);
            ctx.fillStyle = badgeCol;
            ctx.fill();
            ctx.fillStyle = '#ffffff';
            ctx.font = '700 14px -apple-system, sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(symbols[code] || '$', left + 36, y + rowH * 0.5 + 1);

            ctx.textAlign = 'left';
            ctx.fillStyle = dark ? '#f5f5f7' : '#111111';
            ctx.font = '700 16px -apple-system, sans-serif';
            ctx.fillText(code, left + 64, y + rowH * 0.5 - 8);
            ctx.fillStyle = dark ? '#8e8e93' : '#6e6e73';
            ctx.font = '500 11px -apple-system, sans-serif';
            ctx.fillText(names[code] || code, left + 64, y + rowH * 0.5 + 10);

            // Amount
            ctx.textAlign = 'right';
            ctx.fillStyle = dark ? '#f5f5f7' : '#111111';
            ctx.font = '700 26px "SF Pro Display", -apple-system, sans-serif';
            const decimals = code === 'JPY' ? 0 : 2;
            const formatted = val.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
            ctx.fillText((symbols[code] || '') + formatted, left + cardW - 22, y + rowH * 0.5 + 1);
          }

          drawRow(topY + swapOffset, topCode, vTop, topCode === 'USD' ? '#007aff' : '#ff9500');
          drawRow(botY - swapOffset, botCode, vBot, botCode === 'USD' ? '#007aff' : '#ff9500');

          // Swap icon glyph at center (will be refracted by circular glass lens)
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(f * Math.PI);
          ctx.strokeStyle = dark ? '#38bdf8' : '#007aff';
          ctx.lineWidth = 2.4;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          // Up-down arrows
          ctx.beginPath();
          ctx.moveTo(-5, -8); ctx.lineTo(-5, 8);
          ctx.moveTo(-9, -4); ctx.lineTo(-5, -8); ctx.lineTo(-1, -4);
          ctx.moveTo(5, 8); ctx.lineTo(5, -8);
          ctx.moveTo(1, 4); ctx.lineTo(5, 8); ctx.lineTo(9, 4);
          ctx.stroke();
          ctx.restore();

          // Live FX rate caption
          ctx.textAlign = 'center';
          ctx.fillStyle = dark ? '#8e8e93' : '#6e6e73';
          ctx.font = '500 11px "SF Mono", ui-monospace, monospace';
          ctx.fillText('1 USD = ' + rate.toFixed(2) + ' ' + pair + '  ·  Tap to Flip', cx, botY + rowH + 22);
        });

        const sweepX = cx + Math.sin(elapsed * 1.1) * (cardW * 0.34);
        const sweepY = f < 0.5 ? (topY + rowH * 0.5) : (botY + rowH * 0.5);

        surface.render(
          [
            { x: cx, y: cy, r: 24 + Math.sin(f * Math.PI) * 5, circle: true },
            { x: sweepX, y: sweepY, w: 72, h: 36, r: 18, circle: false },
          ],
          {
            time: elapsed,
            dark,
            smoothK: 0.045,
            refract: Number(FORMA.params.refract) || 0.048,
            dispersion: 0.009,
            tintAlpha: dark ? 0.14 : 0.15,
            accent: '#0284c7',
          }
        );
      });
    `,
  },

  // 54. apple-glass-budget-rings
  {
    slug: 'apple-glass-budget-rings',
    section: 'apple',
    group: 'apple-finance-audio',
    titleZh: '苹果液态玻璃月度预算三环仪表',
    titleEn: 'Monthly Budget Three-Ring Meter',
    summaryZh: '三层同心磨砂预算圆环，悬停或自动轮播高亮消费分类与剩余额度。',
    summaryEn: 'Three concentric frosted budget rings highlighting category spend on hover/cycle.',
    tags: ['液态玻璃', '苹果风'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: false,
    params: [
      { key: 'dining', labelZh: '餐饮占比', labelEn: 'Dining %', type: 'range', defaultValue: 78, min: 15, max: 100, step: 1, unit: '%' },
      { key: 'travel', labelZh: '出行占比', labelEn: 'Travel %', type: 'range', defaultValue: 62, min: 15, max: 100, step: 1, unit: '%' },
      { key: 'tech', labelZh: '数码占比', labelEn: 'Tech %', type: 'range', defaultValue: 46, min: 15, max: 100, step: 1, unit: '%' },
    ],
    html: `
      <div class="br-card" id="card">
        <div class="br-left">
          <canvas id="ringsCv" width="200" height="200"></canvas>
          <div class="br-center">
            <span class="br-pct tabular" id="pctText">78%</span>
            <span class="br-cat" id="catText">Dining</span>
          </div>
        </div>
        <div class="br-right" id="legend"></div>
      </div>
    `,
    css: `
      .br-card {
        width: min(410px, 88vw);
        height: min(232px, 76vh);
        border-radius: 26px;
        background: var(--glass-bg);
        border: 1px solid var(--glass-border);
        backdrop-filter: blur(22px) saturate(160%);
        -webkit-backdrop-filter: blur(22px) saturate(160%);
        box-shadow: 0 18px 42px rgba(15, 23, 42, 0.10), inset 0 1px 0 rgba(255,255,255,0.6);
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 18px 22px;
        gap: 16px;
      }
      [data-theme="dark"] .br-card {
        box-shadow: 0 20px 44px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255,255,255,0.12);
      }
      .br-left {
        position: relative;
        width: 176px;
        height: 176px;
        flex-shrink: 0;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      #ringsCv { width: 176px; height: 176px; display: block; }
      .br-center {
        position: absolute;
        inset: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        pointer-events: none;
      }
      .br-pct { font-size: 22px; font-weight: 700; letter-spacing: -0.02em; color: var(--ink); line-height: 1.1; }
      .br-cat { font-size: 11px; font-weight: 600; color: var(--ink-2); margin-top: 2px; }
      .br-right {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .br-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 9px 12px;
        border-radius: 14px;
        border: 1px solid transparent;
        background: transparent;
        cursor: pointer;
        transition: transform 200ms ease, background-color 200ms ease, border-color 200ms ease;
      }
      .br-row.active {
        background: rgba(120, 120, 128, 0.12);
        border-color: var(--line-strong);
        transform: translateX(-3px);
      }
      .br-row-l { display: flex; align-items: center; gap: 9px; }
      .br-dot { width: 9px; height: 9px; border-radius: 50%; flex-shrink: 0; }
      .br-name { font-size: 13px; font-weight: 600; color: var(--ink); }
      .br-sub { font-size: 11px; color: var(--ink-2); }
      .br-amt { font-size: 13px; font-weight: 700; color: var(--ink); }
    `,
    js: `
      const cv = document.getElementById('ringsCv');
      const ctx = cv.getContext('2d');
      const pctText = document.getElementById('pctText');
      const catText = document.getElementById('catText');
      const legend = document.getElementById('legend');
      const card = document.getElementById('card');
      const idle = FORMA.createIdleController(card, 2600);

      const categories = [
        { key: 'dining', name: 'Dining', budget: 600, color: '#ff3b30', colorDark: '#ff453a', r: 74 },
        { key: 'travel', name: 'Travel', budget: 480, color: '#007aff', colorDark: '#0a84ff', r: 57 },
        { key: 'tech', name: 'Tech', budget: 850, color: '#34c759', colorDark: '#30d158', r: 40 },
      ];

      let activeIdx = 0;
      const springs = categories.map((c) => new FORMA.Spring(0, { stiffness: 150, damping: 20 }));
      const scaleSprings = categories.map((_, i) => new FORMA.Spring(i === 0 ? 1 : 0, { stiffness: 220, damping: 22 }));
      const rows = [];

      categories.forEach((c, i) => {
        const row = document.createElement('div');
        row.className = 'br-row' + (i === 0 ? ' active' : '');
        row.innerHTML =
          '<div class="br-row-l"><span class="br-dot" style="background:' + c.color + '"></span>' +
          '<div><div class="br-name">' + c.name + '</div><div class="br-sub tabular" data-sub></div></div></div>' +
          '<div class="br-amt tabular" data-amt></div>';
        row.addEventListener('pointerenter', () => { activeIdx = i; idle.markInput(); });
        row.addEventListener('click', () => { activeIdx = i; idle.markInput(); });
        legend.appendChild(row);
        rows.push(row);
      });

      let lastCycle = 0;
      FORMA.createLoop(({ dt, elapsed }) => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const size = 176;
        if (cv.width !== size * dpr) { cv.width = size * dpr; cv.height = size * dpr; }
        const dark = FORMA.theme === 'dark';

        if (idle.idle && elapsed - lastCycle > 1.9) {
          lastCycle = elapsed;
          activeIdx = (activeIdx + 1) % categories.length;
        }

        ctx.save();
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, size, size);

        const cx = size * 0.5, cy = size * 0.5;
        const breathe = Math.sin(elapsed * 2.1) * 1.4;

        categories.forEach((c, i) => {
          const targetPct = Number(FORMA.params[c.key]) || 50;
          springs[i].set(targetPct + (i === activeIdx ? breathe : 0));
          scaleSprings[i].set(i === activeIdx ? 1 : 0);
          const pct = FORMA.clamp(springs[i].step(dt), 0, 100);
          const hl = scaleSprings[i].step(dt);
          const col = dark ? c.colorDark : c.color;
          const lw = 11.5 + hl * 2.5;

          // Track
          ctx.beginPath();
          ctx.arc(cx, cy, c.r, 0, Math.PI * 2);
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.07)';
          ctx.lineWidth = lw;
          ctx.stroke();

          // Active arc
          const startA = -Math.PI * 0.5;
          const endA = startA + (pct / 100) * Math.PI * 2;
          ctx.save();
          if (hl > 0.2) {
            ctx.shadowColor = col;
            ctx.shadowBlur = 12 * hl;
          }
          ctx.beginPath();
          ctx.arc(cx, cy, c.r, startA, endA);
          ctx.strokeStyle = col;
          ctx.globalAlpha = 0.48 + hl * 0.52;
          ctx.lineWidth = lw;
          ctx.lineCap = 'round';
          ctx.stroke();
          ctx.restore();

          // End cap specular dot
          const ex = cx + Math.cos(endA) * c.r;
          const ey = cy + Math.sin(endA) * c.r;
          ctx.beginPath();
          ctx.arc(ex, ey, 2.5, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(255,255,255,0.72)';
          ctx.fill();

          // Update row DOM
          const spent = Math.round((targetPct / 100) * c.budget);
          rows[i].classList.toggle('active', i === activeIdx);
          rows[i].querySelector('[data-sub]').textContent = Math.round(targetPct) + '% of $' + c.budget;
          rows[i].querySelector('[data-amt]').textContent = '$' + spent;
        });

        ctx.restore();
        const activeCat = categories[activeIdx];
        const activePct = Math.round(Number(FORMA.params[activeCat.key]) || 50);
        pctText.textContent = activePct + '%';
        catText.textContent = activeCat.name;
      });
    `,
  },

  // 55. apple-glass-applecash-send
  {
    slug: 'apple-glass-applecash-send',
    section: 'apple',
    group: 'apple-finance-audio',
    titleZh: '苹果零钱液态玻璃金额步进与发送胶囊',
    titleEn: 'Apple Cash Amount Stepper & Send Pill',
    summaryZh: 'Apple Cash 交互式金额步进器搭配等宽滚动数字，点击后液态融合形变为已发送确认胶囊。',
    summaryEn: 'Interactive $ stepper with rolling digits and morphing Pay/Sent confirmation glass pill.',
    tags: ['液态玻璃', '苹果风', 'WebGL2', 'Apple Pay'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'step', labelZh: '步进面额', labelEn: 'Step Increment', type: 'range', defaultValue: 10, min: 5, max: 50, step: 5, unit: '$' },
      { key: 'refract', labelZh: '折射强度', labelEn: 'Refraction', type: 'range', defaultValue: 0.048, min: 0.02, max: 0.08, step: 0.002 },
      { key: 'accent', labelZh: '主强调色', labelEn: 'Accent', type: 'color', defaultValue: '#007aff' },
    ],
    html: `<canvas id="cv" class="cash-cv"></canvas>`,
    css: `.cash-cv { width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; }`,
    js: `
      const canvas = document.getElementById('cv');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2800);

      let amount = 120;
      let sent = false;
      const amtSpring = new FORMA.Spring(120, { stiffness: 220, damping: 22 });
      const morphSpring = new FORMA.Spring(0, { stiffness: 190, damping: 20 });
      const pulseSpring = new FORMA.Spring(0, { stiffness: 320, damping: 18 });
      let lastAuto = 0;
      let phase = 0;

      canvas.addEventListener('click', (e) => {
        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const step = Number(FORMA.params.step) || 10;
        idle.markInput();
        if (y < rect.height * 0.56) {
          sent = false;
          morphSpring.set(0);
          if (x < rect.width * 0.5) amount = Math.max(10, amount - step);
          else amount = Math.min(990, amount + step);
          amtSpring.set(amount);
          pulseSpring.impulse(12);
        } else {
          sent = !sent;
          morphSpring.set(sent ? 1 : 0);
        }
      });

      window.addEventListener('resize', () => surface.resize());
      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt, elapsed }) => {
        surface.resize();
        const w = surface.width, h = surface.height;
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#007aff');

        if (idle.idle && elapsed - lastAuto > 1.7) {
          lastAuto = elapsed;
          phase = (phase + 1) % 4;
          const step = Number(FORMA.params.step) || 10;
          if (phase === 0) { sent = false; morphSpring.set(0); amount = 120; amtSpring.set(amount); }
          else if (phase === 1) { amount += step; amtSpring.set(amount); pulseSpring.impulse(10); }
          else if (phase === 2) { sent = true; morphSpring.set(1); }
          else { sent = false; morphSpring.set(0); }
        }

        const curAmt = amtSpring.step(dt);
        const m = morphSpring.step(dt);
        const pulse = pulseSpring.step(dt);

        const cx = w * 0.5, cy = h * 0.5;
        const cardW = Math.min(360, w * 0.82);
        const cardH = Math.min(238, h * 0.80);
        const left = cx - cardW * 0.5, top = cy - cardH * 0.5;
        const stepY = top + 96;
        const pillY = top + cardH - 52;
        const pillW = FORMA.lerp(220, 152, m);

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050609' : '#eff2f7';
          ctx.fillRect(0, 0, bw, bh);

          // Card base
          ctx.save();
          ctx.shadowColor = dark ? 'rgba(0,0,0,0.48)' : 'rgba(15,23,42,0.09)';
          ctx.shadowBlur = 28;
          ctx.shadowOffsetY = 12;
          ctx.beginPath();
          ctx.roundRect(left, top, cardW, cardH, 26);
          ctx.fillStyle = dark ? '#14151a' : '#ffffff';
          ctx.fill();
          ctx.restore();

          ctx.beginPath();
          ctx.roundRect(left, top, cardW, cardH, 26);
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.11)' : 'rgba(0,0,0,0.07)';
          ctx.lineWidth = 1;
          ctx.stroke();

          // Apple Cash header
          ctx.fillStyle = dark ? '#8e8e93' : '#6e6e73';
          ctx.font = '600 12px -apple-system, sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('Apple Cash  ·  To Maya Lin', cx, top + 30);

          // Minus & Plus circles
          const btnOff = 114;
          [-1, 1].forEach((dir) => {
            const bx = cx + dir * btnOff;
            ctx.beginPath();
            ctx.arc(bx, stepY, 20, 0, Math.PI * 2);
            ctx.fillStyle = dark ? 'rgba(255,255,255,0.09)' : 'rgba(120,120,128,0.11)';
            ctx.fill();
            ctx.strokeStyle = dark ? '#f5f5f7' : '#111111';
            ctx.lineWidth = 2.2;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(bx - 6, stepY); ctx.lineTo(bx + 6, stepY);
            if (dir > 0) { ctx.moveTo(bx, stepY - 6); ctx.lineTo(bx, stepY + 6); }
            ctx.stroke();
          });

          // Rolling dollar amount
          ctx.save();
          const sc = 1 + Math.abs(pulse) * 0.012;
          ctx.translate(cx, stepY);
          ctx.scale(sc, sc);
          ctx.fillStyle = dark ? '#f5f5f7' : '#111111';
          ctx.font = '700 44px "SF Pro Display", -apple-system, sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('$' + Math.round(curAmt), 0, 2);
          ctx.restore();

          // Pill background
          const pillCol = m > 0.5 ? (dark ? '#30d158' : '#28cd41') : accent;
          ctx.beginPath();
          ctx.roundRect(cx - pillW * 0.5, pillY - 23, pillW, 46, 23);
          ctx.fillStyle = pillCol;
          ctx.fill();

          ctx.fillStyle = '#ffffff';
          ctx.font = '600 15px -apple-system, sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(m > 0.5 ? '✓  Sent $' + Math.round(curAmt) : 'Send with Apple Cash', cx, pillY + 1);
        });

        const dropProgress = Math.sin(m * Math.PI);
        const lenses = [
          { x: cx, y: pillY, w: pillW + 8, h: 50, r: 25, stretchX: 1 + dropProgress * 0.14, circle: false },
          { x: cx + Math.sin(elapsed * 1.4) * 54 * (1 - m), y: FORMA.lerp(stepY, pillY, m), r: 16 + dropProgress * 8, circle: true },
        ];

        surface.render(lenses, {
          time: elapsed,
          dark,
          smoothK: 0.055,
          refract: Number(FORMA.params.refract) || 0.048,
          dispersion: 0.009,
          tintAlpha: dark ? 0.14 : 0.13,
          accent: m > 0.5 ? '#34c759' : accent,
        });
      });
    `,
  },

  // 56. apple-glass-priority-flags
  {
    slug: 'apple-glass-priority-flags',
    section: 'apple',
    group: 'apple-finance-audio',
    titleZh: '苹果提醒事项优先级旗标选择器',
    titleEn: 'Reminders Priority Flag Selector',
    summaryZh: '磨砂分段优先级选择器（None / ! / !! / !!!），配备分色物理折射液态玻璃滑块弹跳。',
    summaryEn: 'Frosted segmented flag bar (None / ! / !! / !!!) with color-coded refractive glass lens bounce.',
    tags: ['液态玻璃', '苹果风', 'WebGL2'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'refract', labelZh: '折射强度', labelEn: 'Refraction', type: 'range', defaultValue: 0.048, min: 0.02, max: 0.08, step: 0.002 },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Spring Stiffness', type: 'range', defaultValue: 310, min: 150, max: 460, step: 10 },
    ],
    html: `<canvas id="cv" class="flag-cv"></canvas>`,
    css: `.flag-cv { width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; }`,
    js: `
      const canvas = document.getElementById('cv');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2400);

      const opts = [
        { label: 'None', name: 'Standard', color: '#8e8e93' },
        { label: '!', name: 'Low Priority', color: '#007aff' },
        { label: '!!', name: 'Medium Priority', color: '#ff9500' },
        { label: '!!!', name: 'High Priority', color: '#ff3b30' },
      ];
      let sel = 2;
      const posSpring = new FORMA.Spring(2, { stiffness: 310, damping: 22 });
      let lastAuto = 0;

      function pickFromEvent(e) {
        const rect = canvas.getBoundingClientRect();
        const barW = Math.min(364, rect.width * 0.8);
        const left = (rect.width - barW) * 0.5;
        const idx = Math.floor(FORMA.clamp((e.clientX - rect.left - left) / barW, 0, 0.999) * opts.length);
        sel = idx;
        posSpring.set(sel);
        idle.markInput();
      }

      canvas.addEventListener('pointerdown', pickFromEvent);
      canvas.addEventListener('pointermove', (e) => { if (e.buttons > 0) pickFromEvent(e); });
      window.addEventListener('resize', () => surface.resize());
      FORMA.onUpdate(({ params }) => {
        posSpring.stiffness = Number(params.stiffness) || 310;
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        surface.resize();
        const w = surface.width, h = surface.height;
        const dark = FORMA.theme === 'dark';

        if (idle.idle && elapsed - lastAuto > 1.55) {
          lastAuto = elapsed;
          sel = (sel + 1) % opts.length;
          posSpring.set(sel);
        }

        const p = posSpring.step(dt);
        const active = opts[Math.round(FORMA.clamp(p, 0, 3))];

        const cardW = Math.min(404, w * 0.86);
        const cardH = Math.min(182, h * 0.62);
        const cx = w * 0.5, cy = h * 0.5;
        const left = cx - cardW * 0.5, top = cy - cardH * 0.5;
        const barW = cardW - 40;
        const barH = 54;
        const barL = cx - barW * 0.5;
        const barY = top + cardH - 52;
        const segW = barW / opts.length;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#06070a' : '#f1f3f8';
          ctx.fillRect(0, 0, bw, bh);

          // Card
          ctx.save();
          ctx.shadowColor = dark ? 'rgba(0,0,0,0.48)' : 'rgba(15,23,42,0.09)';
          ctx.shadowBlur = 26;
          ctx.shadowOffsetY = 10;
          ctx.beginPath();
          ctx.roundRect(left, top, cardW, cardH, 24);
          ctx.fillStyle = dark ? '#14151a' : '#ffffff';
          ctx.fill();
          ctx.restore();

          ctx.beginPath();
          ctx.roundRect(left, top, cardW, cardH, 24);
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.11)' : 'rgba(0,0,0,0.07)';
          ctx.stroke();

          // Reminder task preview
          ctx.beginPath();
          ctx.arc(left + 32, top + 40, 9, 0, Math.PI * 2);
          ctx.strokeStyle = active.color;
          ctx.lineWidth = 2.2;
          ctx.stroke();

          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = dark ? '#f5f5f7' : '#111111';
          ctx.font = '600 15px -apple-system, sans-serif';
          ctx.fillText('Finalize Liquid Glass Spec', left + 52, top + 34);
          ctx.fillStyle = dark ? '#8e8e93' : '#6e6e73';
          ctx.font = '500 12px -apple-system, sans-serif';
          ctx.fillText('Today · 16:00  ·  ' + active.name, left + 52, top + 53);

          // Priority badge pill top right
          ctx.beginPath();
          ctx.roundRect(left + cardW - 64, top + 28, 42, 24, 12);
          ctx.fillStyle = active.color + '24';
          ctx.fill();
          ctx.fillStyle = active.color;
          ctx.font = '700 12px -apple-system, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(active.label === 'None' ? '—' : active.label, left + cardW - 43, top + 40.5);

          // Segmented track
          ctx.beginPath();
          ctx.roundRect(barL, barY - barH * 0.5, barW, barH, 18);
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.06)' : 'rgba(118,118,128,0.11)';
          ctx.fill();

          opts.forEach((o, i) => {
            const ox = barL + segW * (i + 0.5);
            const isSel = Math.abs(i - p) < 0.45;
            ctx.fillStyle = isSel ? o.color : (dark ? 'rgba(245,245,247,0.52)' : 'rgba(17,17,17,0.48)');
            ctx.font = (isSel ? '700 15px' : '600 13px') + ' -apple-system, sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(o.label, ox, barY + 1);
          });
        });

        const lensX = barL + segW * (p + 0.5);
        const stretch = 1 + Math.min(Math.abs(posSpring.velocity) * 0.025, 0.25);

        surface.render(
          [{ x: lensX, y: barY, w: segW - 6, h: barH - 8, r: 14, stretchX: stretch, circle: false }],
          {
            time: elapsed,
            dark,
            refract: Number(FORMA.params.refract) || 0.048,
            dispersion: 0.01,
            tintAlpha: dark ? 0.14 : 0.13,
            accent: active.color,
          }
        );
      });
    `,
  },

  // 57. apple-glass-tag-bubbles
  {
    slug: 'apple-glass-tag-bubbles',
    section: 'apple',
    group: 'apple-finance-audio',
    titleZh: '苹果液态玻璃标签气泡群',
    titleEn: 'Tag Filter Bubble Cluster',
    summaryZh: '有机排布的多选磨砂玻璃标签气泡群，点击触发弹簧缩放与激活态折射高光填充。',
    summaryEn: 'Organic multi-select frosted pill cluster with spring scale & active refractive glass fill.',
    tags: ['液态玻璃', '苹果风'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: false,
    params: [
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Spring Stiffness', type: 'range', defaultValue: 290, min: 150, max: 450, step: 10 },
      { key: 'accent', labelZh: '激活强调色', labelEn: 'Active Accent', type: 'color', defaultValue: '#007aff' },
    ],
    html: `
      <div class="tb-wrap" id="wrap">
        <div class="tb-head">
          <span class="tb-title">Filter Topics</span>
          <span class="tb-count tabular" id="cnt">3 selected</span>
        </div>
        <div class="tb-grid" id="grid"></div>
      </div>
    `,
    css: `
      .tb-wrap {
        width: min(426px, 90vw);
        padding: 20px 22px 22px;
        border-radius: 26px;
        background: var(--glass-bg);
        border: 1px solid var(--glass-border);
        backdrop-filter: blur(20px) saturate(160%);
        -webkit-backdrop-filter: blur(20px) saturate(160%);
        box-shadow: 0 18px 42px rgba(15,23,42,0.09), inset 0 1px 0 rgba(255,255,255,0.65);
      }
      [data-theme="dark"] .tb-wrap {
        box-shadow: 0 22px 46px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.12);
      }
      .tb-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 14px;
      }
      .tb-title { font-size: 14px; font-weight: 700; color: var(--ink); letter-spacing: -0.01em; }
      .tb-count { font-size: 12px; font-weight: 600; color: var(--accent); }
      .tb-grid {
        display: flex;
        flex-wrap: wrap;
        gap: 9px;
      }
      .tb-pill {
        position: relative;
        padding: 9px 14px;
        border-radius: 999px;
        font-size: 13px;
        font-weight: 600;
        color: var(--ink);
        background: rgba(120, 120, 128, 0.10);
        border: 1px solid var(--line);
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        will-change: transform;
        transition: background-color 220ms ease, color 220ms ease, border-color 220ms ease, box-shadow 220ms ease;
      }
      .tb-pill.on {
        background: var(--accent);
        color: #ffffff;
        border-color: rgba(255,255,255,0.45);
        box-shadow: 0 8px 20px -4px rgba(0, 122, 255, 0.42), inset 0 1.5px 1px rgba(255,255,255,0.55);
      }
      .tb-check {
        width: 14px;
        height: 14px;
        border-radius: 50%;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        font-size: 9px;
        background: rgba(255,255,255,0.24);
        opacity: 0;
        transform: scale(0.4);
        transition: opacity 180ms ease, transform 220ms cubic-bezier(0.34,1.56,0.64,1);
      }
      .tb-pill.on .tb-check { opacity: 1; transform: scale(1); }
    `,
    js: `
      const wrap = document.getElementById('wrap');
      const grid = document.getElementById('grid');
      const cnt = document.getElementById('cnt');
      const idle = FORMA.createIdleController(wrap, 2400);

      const tags = [
        { label: 'Liquid Glass', on: true },
        { label: 'Spatial UI', on: true },
        { label: 'SwiftUI', on: false },
        { label: '60fps Springs', on: true },
        { label: 'SF Pro', on: false },
        { label: 'Haptics', on: false },
        { label: 'Metal Shader', on: false },
        { label: 'VisionOS', on: false },
      ];

      const els = [];
      const springs = [];

      function updateCount() {
        const n = tags.filter((t) => t.on).length;
        cnt.textContent = n + ' selected';
      }

      function toggleTag(i) {
        tags[i].on = !tags[i].on;
        els[i].classList.toggle('on', tags[i].on);
        springs[i].impulse(tags[i].on ? 2.6 : -2.2);
        updateCount();
      }

      tags.forEach((t, i) => {
        const el = document.createElement('button');
        el.type = 'button';
        el.className = 'tb-pill' + (t.on ? ' on' : '');
        el.innerHTML = '<span>' + t.label + '</span><span class="tb-check">✓</span>';
        el.addEventListener('click', () => {
          toggleTag(i);
          idle.markInput();
        });
        grid.appendChild(el);
        els.push(el);
        springs.push(new FORMA.Spring(1, { stiffness: 290, damping: 18 }));
      });
      updateCount();

      FORMA.onUpdate(({ params }) => {
        const k = Number(params.stiffness) || 290;
        springs.forEach((s) => { s.stiffness = k; });
      });

      let lastAuto = 0;
      let cursor = 2;
      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle && elapsed - lastAuto > 1.25) {
          lastAuto = elapsed;
          toggleTag(cursor % tags.length);
          cursor++;
        }
        for (let i = 0; i < els.length; i++) {
          const s = springs[i].step(dt);
          const floatY = Math.sin(elapsed * 2.0 + i * 0.85) * 2.4;
          els[i].style.transform = 'translate3d(0,' + floatY.toFixed(2) + 'px,0) scale(' + s.toFixed(4) + ')';
        }
      });
    `,
  },

  // 58. apple-glass-podcast-speed
  {
    slug: 'apple-glass-podcast-speed',
    section: 'apple',
    group: 'apple-finance-audio',
    titleZh: '苹果播客倍速磁吸液态拨盘',
    titleEn: 'Podcast Magnetic Speed Dial',
    summaryZh: '横向精密刻度尺（0.5×–3.0×），带磁吸档位吸附与中央 WebGL2 凸面玻璃放大镜窗口。',
    summaryEn: 'Horizontal tick ruler (0.5×–3.0×) with magnetic snap ticks and magnified center WebGL2 glass window.',
    tags: ['液态玻璃', '苹果风', 'WebGL2', '光学透镜'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'refract', labelZh: '透镜放大折射', labelEn: 'Lens Refraction', type: 'range', defaultValue: 0.056, min: 0.02, max: 0.09, step: 0.002 },
      { key: 'dispersion', labelZh: '色散强度', labelEn: 'Dispersion', type: 'range', defaultValue: 0.01, min: 0.002, max: 0.02, step: 0.001 },
    ],
    html: `<canvas id="cv" class="pod-cv"></canvas>`,
    css: `.pod-cv { width: 100%; height: 100%; display: block; cursor: ew-resize; touch-action: none; }`,
    js: `
      const canvas = document.getElementById('cv');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2200);

      const detents = [0.5, 0.75, 1.0, 1.25, 1.5, 1.75, 2.0, 2.5, 3.0];
      const speedSpring = new FORMA.Spring(1.25, { stiffness: 220, damping: 24 });
      let dragging = false;
      let startX = 0;
      let startVal = 1.25;

      canvas.addEventListener('pointerdown', (e) => {
        dragging = true;
        startX = e.clientX;
        startVal = speedSpring.target;
        canvas.setPointerCapture(e.pointerId);
        idle.markInput();
      });

      canvas.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const dx = e.clientX - startX;
        const raw = FORMA.clamp(startVal - dx / 130, 0.5, 3.0);
        speedSpring.set(FORMA.magneticSnap(raw, detents, 0.08, 0.65));
        idle.markInput();
      });

      window.addEventListener('pointerup', () => {
        if (dragging) {
          dragging = false;
          const snapped = Math.round(speedSpring.target * 20) / 20;
          speedSpring.set(FORMA.magneticSnap(snapped, detents, 0.12, 1.0));
        }
      });

      canvas.addEventListener('click', (e) => {
        if (Math.abs(e.clientX - startX) < 5) {
          let next = detents.find((d) => d > speedSpring.target + 0.04) || detents[0];
          speedSpring.set(next);
          idle.markInput();
        }
      });

      window.addEventListener('resize', () => surface.resize());
      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt, elapsed }) => {
        surface.resize();
        const w = surface.width, h = surface.height;
        const dark = FORMA.theme === 'dark';

        if (idle.idle && !dragging) {
          const wave = 1.5 + Math.sin(elapsed * 0.72) * 0.95;
          speedSpring.set(FORMA.magneticSnap(wave, detents, 0.15, 0.78));
        }

        const spd = speedSpring.step(dt);
        const cx = w * 0.5, cy = h * 0.5;
        const cardW = Math.min(416, w * 0.88);
        const cardH = Math.min(206, h * 0.68);
        const left = cx - cardW * 0.5, top = cy - cardH * 0.5;
        const rulerY = top + cardH * 0.66;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#06070b' : '#f0f1f6';
          ctx.fillRect(0, 0, bw, bh);

          ctx.save();
          ctx.shadowColor = dark ? 'rgba(0,0,0,0.5)' : 'rgba(15,23,42,0.09)';
          ctx.shadowBlur = 28;
          ctx.shadowOffsetY = 12;
          ctx.beginPath();
          ctx.roundRect(left, top, cardW, cardH, 26);
          ctx.fillStyle = dark ? '#14141a' : '#ffffff';
          ctx.fill();
          ctx.restore();

          ctx.beginPath();
          ctx.roundRect(left, top, cardW, cardH, 26);
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.11)' : 'rgba(0,0,0,0.07)';
          ctx.stroke();

          // Podcast badge + readout
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = '#af52de';
          ctx.font = '700 11px -apple-system, sans-serif';
          ctx.fillText('APPLE PODCASTS · PLAYBACK SPEED', left + 24, top + 34);

          ctx.textAlign = 'right';
          ctx.fillStyle = dark ? '#f5f5f7' : '#111111';
          ctx.font = '700 32px "SF Pro Display", -apple-system, sans-serif';
          ctx.fillText(spd.toFixed(2).replace(/0$/, '') + '×', left + cardW - 24, top + 52);

          ctx.textAlign = 'left';
          ctx.fillStyle = dark ? '#a1a1a6' : '#6e6e73';
          ctx.font = '500 13px -apple-system, sans-serif';
          ctx.fillText('Design Details · Ep. 412', left + 24, top + 56);

          // Ruler clip area
          ctx.save();
          ctx.beginPath();
          ctx.roundRect(left + 16, rulerY - 36, cardW - 32, 72, 16);
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.04)' : 'rgba(118,118,128,0.08)';
          ctx.fill();
          ctx.clip();

          const pxPerUnit = 150;
          for (let step = 5; step <= 30; step++) {
            const val = step / 10;
            const x = cx + (val - spd) * pxPerUnit;
            if (x < left || x > left + cardW) continue;
            const isMajor = step % 5 === 0;
            const dist = Math.abs(x - cx);
            const alpha = FORMA.clamp(1 - dist / (cardW * 0.48), 0.12, 1);

            ctx.fillStyle = isMajor
              ? (dark ? 'rgba(255,255,255,' + (0.85 * alpha) + ')' : 'rgba(17,17,17,' + (0.82 * alpha) + ')')
              : (dark ? 'rgba(255,255,255,' + (0.28 * alpha) + ')' : 'rgba(17,17,17,' + (0.26 * alpha) + ')');
            const tickH = isMajor ? 24 : 13;
            ctx.fillRect(x - 0.9, rulerY - tickH * 0.5 - 6, 1.8, tickH);

            if (isMajor) {
              ctx.font = '600 11px "SF Mono", ui-monospace, monospace';
              ctx.textAlign = 'center';
              ctx.fillText(val.toFixed(1) + '×', x, rulerY + 20);
            }
          }

          // Center purple indicator needle
          ctx.fillStyle = '#af52de';
          ctx.fillRect(cx - 1.25, rulerY - 28, 2.5, 56);
          ctx.restore();
        });

        const stretch = 1 + Math.min(Math.abs(speedSpring.velocity) * 0.05, 0.18);
        surface.render(
          [{ x: cx, y: rulerY, w: 74, h: 66, r: 22, stretchX: stretch, circle: false }],
          {
            time: elapsed,
            dark,
            refract: Number(FORMA.params.refract) || 0.056,
            dispersion: Number(FORMA.params.dispersion) || 0.01,
            tintAlpha: dark ? 0.12 : 0.10,
            accent: '#af52de',
          }
        );
      });
    `,
  },

  // 59. apple-glass-waveform-trim
  {
    slug: 'apple-glass-waveform-trim',
    section: 'apple',
    group: 'apple-finance-audio',
    titleZh: '苹果语音备忘录双柄液态音频裁剪器',
    titleEn: 'Voice Memo Dual-Handle Waveform Trimmer',
    summaryZh: '高清晰音频波形搭配可拖拽左右磨砂玻璃双柄滑块与实时裁切时长读数。',
    summaryEn: 'Crisp audio waveform with draggable left/right frosted bracket handles and live selected duration.',
    tags: ['液态玻璃', '苹果风', '双柄滑块'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: false,
    params: [
      { key: 'accent', labelZh: '波形主色', labelEn: 'Waveform Color', type: 'color', defaultValue: '#ff3b30' },
      { key: 'bars', labelZh: '波形密度', labelEn: 'Bar Density', type: 'range', defaultValue: 48, min: 28, max: 68, step: 4 },
    ],
    html: `
      <div class="wm-card" id="card">
        <div class="wm-head">
          <div>
            <div class="wm-title">Studio Voice Note #08</div>
            <div class="wm-sub">Trim Selection · 48kHz Lossless</div>
          </div>
          <div class="wm-dur tabular" id="dur">14.4s</div>
        </div>
        <div class="wm-track" id="track">
          <canvas id="waveCv"></canvas>
          <div class="wm-sel" id="selBox">
            <div class="wm-handle wm-l" id="hLeft"><span></span></div>
            <div class="wm-handle wm-r" id="hRight"><span></span></div>
          </div>
          <div class="wm-playhead" id="playhead"></div>
        </div>
        <div class="wm-foot tabular">
          <span id="tStart">00:04.2</span>
          <span id="tEnd">00:18.6</span>
        </div>
      </div>
    `,
    css: `
      .wm-card {
        width: min(426px, 90vw);
        padding: 18px 20px;
        border-radius: 26px;
        background: var(--glass-bg);
        border: 1px solid var(--glass-border);
        backdrop-filter: blur(22px) saturate(160%);
        -webkit-backdrop-filter: blur(22px) saturate(160%);
        box-shadow: 0 18px 42px rgba(15,23,42,0.10), inset 0 1px 0 rgba(255,255,255,0.65);
      }
      [data-theme="dark"] .wm-card {
        box-shadow: 0 22px 46px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.12);
      }
      .wm-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px; }
      .wm-title { font-size: 14px; font-weight: 700; color: var(--ink); }
      .wm-sub { font-size: 11px; color: var(--ink-2); margin-top: 2px; }
      .wm-dur {
        font-size: 13px;
        font-weight: 700;
        color: var(--accent);
        background: rgba(255, 59, 48, 0.12);
        padding: 5px 11px;
        border-radius: 999px;
      }
      .wm-track {
        position: relative;
        height: 92px;
        border-radius: 16px;
        background: rgba(120,120,128,0.08);
        overflow: hidden;
        touch-action: none;
        cursor: ew-resize;
      }
      #waveCv { width: 100%; height: 100%; display: block; }
      .wm-sel {
        position: absolute;
        top: 0; bottom: 0;
        border-top: 2.5px solid var(--accent);
        border-bottom: 2.5px solid var(--accent);
        background: rgba(255, 59, 48, 0.08);
        pointer-events: none;
      }
      .wm-handle {
        position: absolute;
        top: -2px; bottom: -2px;
        width: 18px;
        background: rgba(255,255,255,0.82);
        backdrop-filter: blur(8px);
        -webkit-backdrop-filter: blur(8px);
        border: 1.5px solid var(--accent);
        display: flex;
        align-items: center;
        justify-content: center;
        pointer-events: auto;
        cursor: ew-resize;
        box-shadow: 0 4px 12px rgba(0,0,0,0.14);
      }
      [data-theme="dark"] .wm-handle { background: rgba(44,44,48,0.88); }
      .wm-l { left: -2px; border-radius: 10px 4px 4px 10px; }
      .wm-r { right: -2px; border-radius: 4px 10px 10px 4px; }
      .wm-handle span { width: 2.5px; height: 22px; border-radius: 2px; background: var(--accent); }
      .wm-playhead {
        position: absolute;
        top: 4px; bottom: 4px;
        width: 2px;
        border-radius: 2px;
        background: var(--ink);
        pointer-events: none;
        box-shadow: 0 0 8px rgba(0,0,0,0.25);
      }
      .wm-foot {
        display: flex;
        justify-content: space-between;
        margin-top: 10px;
        font-size: 11px;
        font-weight: 600;
        color: var(--ink-2);
      }
    `,
    js: `
      const track = document.getElementById('track');
      const cv = document.getElementById('waveCv');
      const ctx = cv.getContext('2d');
      const selBox = document.getElementById('selBox');
      const hLeft = document.getElementById('hLeft');
      const hRight = document.getElementById('hRight');
      const playhead = document.getElementById('playhead');
      const durEl = document.getElementById('dur');
      const tStartEl = document.getElementById('tStart');
      const tEndEl = document.getElementById('tEnd');
      const idle = FORMA.createIdleController(track, 2400);

      const totalSec = 24.0;
      const leftSpring = new FORMA.Spring(0.18, { stiffness: 260, damping: 24 });
      const rightSpring = new FORMA.Spring(0.78, { stiffness: 260, damping: 24 });
      let dragMode = null;
      let playPos = 0.18;

      function fmtTime(s) {
        const sec = Math.floor(s);
        const tenths = Math.floor((s - sec) * 10);
        return '00:' + String(sec).padStart(2, '0') + '.' + tenths;
      }

      function onDown(mode, e) {
        dragMode = mode;
        track.setPointerCapture(e.pointerId);
        idle.markInput();
      }
      hLeft.addEventListener('pointerdown', (e) => { e.stopPropagation(); onDown('left', e); });
      hRight.addEventListener('pointerdown', (e) => { e.stopPropagation(); onDown('right', e); });
      track.addEventListener('pointerdown', (e) => {
        const rect = track.getBoundingClientRect();
        const t = FORMA.clamp((e.clientX - rect.left) / rect.width, 0, 1);
        const dL = Math.abs(t - leftSpring.value);
        const dR = Math.abs(t - rightSpring.value);
        onDown(dL < dR ? 'left' : 'right', e);
      });

      track.addEventListener('pointermove', (e) => {
        if (!dragMode) return;
        const rect = track.getBoundingClientRect();
        const t = FORMA.clamp((e.clientX - rect.left) / rect.width, 0.02, 0.98);
        if (dragMode === 'left') leftSpring.set(Math.min(t, rightSpring.target - 0.16));
        else rightSpring.set(Math.max(t, leftSpring.target + 0.16));
        idle.markInput();
      });
      window.addEventListener('pointerup', () => { dragMode = null; });

      FORMA.createLoop(({ dt, elapsed }) => {
        const rect = track.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, Math.round(rect.width));
        const h = Math.max(1, Math.round(rect.height));
        if (cv.width !== w * dpr || cv.height !== h * dpr) { cv.width = w * dpr; cv.height = h * dpr; }

        if (idle.idle && !dragMode) {
          leftSpring.set(0.18 + Math.sin(elapsed * 0.7) * 0.08);
          rightSpring.set(0.78 + Math.cos(elapsed * 0.62) * 0.09);
        }
        const l = leftSpring.step(dt);
        const r = rightSpring.step(dt);

        playPos += dt * 0.16;
        if (playPos < l || playPos > r) playPos = l;

        selBox.style.left = (l * 100).toFixed(2) + '%';
        selBox.style.width = ((r - l) * 100).toFixed(2) + '%';
        playhead.style.left = (playPos * 100).toFixed(2) + '%';

        const sSec = l * totalSec;
        const eSec = r * totalSec;
        durEl.textContent = (eSec - sSec).toFixed(1) + 's';
        tStartEl.textContent = fmtTime(sSec);
        tEndEl.textContent = fmtTime(eSec);

        const accent = String(FORMA.params.accent || '#ff3b30');
        const dark = FORMA.theme === 'dark';
        const bars = Math.round(Number(FORMA.params.bars) || 48);

        ctx.save();
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);

        const step = w / bars;
        for (let i = 0; i < bars; i++) {
          const u = (i + 0.5) / bars;
          const env = 0.25 + 0.75 * Math.abs(Math.sin(i * 0.42) * Math.cos(i * 0.17) + Math.sin(i * 0.91) * 0.32);
          const live = u >= l && u <= r ? 1 + Math.sin(elapsed * 5 + i * 0.6) * 0.08 : 0.85;
          const bh = FORMA.clamp(env * live * (h * 0.72), 6, h * 0.78);
          const x = i * step + step * 0.5;
          const inSel = u >= l && u <= r;
          ctx.fillStyle = inSel ? accent : (dark ? 'rgba(255,255,255,0.22)' : 'rgba(0,0,0,0.18)');
          ctx.beginPath();
          ctx.roundRect(x - 1.7, (h - bh) * 0.5, 3.4, bh, 2);
          ctx.fill();
        }
        ctx.restore();
      });
    `,
  },

  // 60. apple-glass-eq-faders
  {
    slug: 'apple-glass-eq-faders',
    section: 'apple',
    group: 'apple-finance-audio',
    titleZh: '空间音频五段液态玻璃均衡器推子',
    titleEn: 'Spatial Audio 5-Band EQ Faders',
    summaryZh: '五段垂直磨砂均衡器推子，由实时插值频响曲线平滑串联，支持拖拽与预设切换。',
    summaryEn: 'Five vertical frosted fader channels connected by a live interpolated frequency response curve.',
    tags: ['液态玻璃', '苹果风'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: false,
    params: [
      {
        key: 'preset',
        labelZh: '空间预设',
        labelEn: 'EQ Preset',
        type: 'select',
        defaultValue: 'spatial',
        options: [
          { value: 'spatial', labelZh: '空间音频', labelEn: 'Spatial' },
          { value: 'vocal', labelZh: '人声清澈', labelEn: 'Vocal' },
          { value: 'bass', labelZh: '深沉低频', labelEn: 'Deep Bass' },
        ],
      },
      { key: 'accent', labelZh: '曲线强调色', labelEn: 'Curve Accent', type: 'color', defaultValue: '#007aff' },
    ],
    html: `
      <div class="eq-card" id="card">
        <div class="eq-top">
          <span class="eq-title">Spatial Audio EQ</span>
          <span class="eq-badge" id="presetBadge">Spatial</span>
        </div>
        <div class="eq-stage" id="eqStage">
          <canvas id="eqCv"></canvas>
        </div>
      </div>
    `,
    css: `
      .eq-card {
        width: min(416px, 88vw);
        height: min(246px, 80vh);
        padding: 16px 20px 14px;
        border-radius: 26px;
        background: var(--glass-bg);
        border: 1px solid var(--glass-border);
        backdrop-filter: blur(22px) saturate(160%);
        -webkit-backdrop-filter: blur(22px) saturate(160%);
        box-shadow: 0 18px 42px rgba(15,23,42,0.10), inset 0 1px 0 rgba(255,255,255,0.65);
        display: flex;
        flex-direction: column;
      }
      [data-theme="dark"] .eq-card {
        box-shadow: 0 22px 46px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.12);
      }
      .eq-top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px; }
      .eq-title { font-size: 14px; font-weight: 700; color: var(--ink); }
      .eq-badge {
        font-size: 11px; font-weight: 600; color: var(--accent);
        background: rgba(0,122,255,0.12); padding: 4px 10px; border-radius: 999px;
      }
      .eq-stage { flex: 1; position: relative; touch-action: none; cursor: ns-resize; }
      #eqCv { width: 100%; height: 100%; display: block; }
    `,
    js: `
      const eqStage = document.getElementById('eqStage');
      const cv = document.getElementById('eqCv');
      const ctx = cv.getContext('2d');
      const presetBadge = document.getElementById('presetBadge');
      const idle = FORMA.createIdleController(eqStage, 2400);

      const freqs = ['60Hz', '230Hz', '910Hz', '3.6k', '14k'];
      const presets = {
        spatial: [0.68, 0.48, 0.56, 0.78, 0.72],
        vocal: [0.36, 0.54, 0.82, 0.74, 0.52],
        bass: [0.88, 0.76, 0.48, 0.52, 0.62],
      };

      const springs = presets.spatial.map((v) => new FORMA.Spring(v, { stiffness: 220, damping: 20 }));
      let activeBand = -1;

      function applyPreset(name) {
        const vals = presets[name] || presets.spatial;
        vals.forEach((v, i) => springs[i].set(v));
        presetBadge.textContent = name === 'vocal' ? 'Vocal' : name === 'bass' ? 'Deep Bass' : 'Spatial';
      }

      FORMA.onUpdate(({ params }) => {
        applyPreset(String(params.preset || 'spatial'));
      });

      function updateFromPointer(e) {
        const rect = eqStage.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const band = activeBand >= 0 ? activeBand : FORMA.clamp(Math.floor((x / rect.width) * 5), 0, 4);
        const padT = 18, padB = 34;
        const v = FORMA.clamp(1 - (y - padT) / (rect.height - padT - padB), 0.06, 0.94);
        springs[band].set(v);
        idle.markInput();
      }

      eqStage.addEventListener('pointerdown', (e) => {
        const rect = eqStage.getBoundingClientRect();
        activeBand = FORMA.clamp(Math.floor(((e.clientX - rect.left) / rect.width) * 5), 0, 4);
        eqStage.setPointerCapture(e.pointerId);
        updateFromPointer(e);
      });
      eqStage.addEventListener('pointermove', (e) => {
        if (activeBand >= 0) updateFromPointer(e);
      });
      window.addEventListener('pointerup', () => { activeBand = -1; });

      FORMA.createLoop(({ dt, elapsed }) => {
        const rect = eqStage.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, Math.round(rect.width));
        const h = Math.max(1, Math.round(rect.height));
        if (cv.width !== w * dpr || cv.height !== h * dpr) { cv.width = w * dpr; cv.height = h * dpr; }

        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#007aff');
        const presetName = String(FORMA.params.preset || 'spatial');
        const base = presets[presetName] || presets.spatial;

        if (idle.idle && activeBand < 0) {
          for (let i = 0; i < 5; i++) {
            const mod = Math.sin(elapsed * 1.45 + i * 0.9) * 0.14;
            springs[i].set(FORMA.clamp(base[i] + mod, 0.14, 0.9));
          }
        }

        const vals = springs.map((s) => s.step(dt));
        const padT = 18, padB = 34;
        const trackH = h - padT - padB;
        const pts = vals.map((v, i) => ({
          x: ((i + 0.5) / 5) * w,
          y: padT + (1 - v) * trackH,
          v,
        }));

        ctx.save();
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);

        // 0dB reference line
        const zeroY = padT + trackH * 0.5;
        ctx.save();
        ctx.setLineDash([3, 4]);
        ctx.beginPath();
        ctx.moveTo(12, zeroY);
        ctx.lineTo(w - 12, zeroY);
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.10)';
        ctx.stroke();
        ctx.restore();

        // Smooth interpolated frequency curve
        ctx.beginPath();
        ctx.moveTo(0, pts[0].y);
        for (let i = 0; i < pts.length; i++) {
          const p0 = pts[i];
          const p1 = pts[Math.min(pts.length - 1, i + 1)];
          const mx = (p0.x + p1.x) * 0.5;
          ctx.bezierCurveTo(mx, p0.y, mx, p1.y, p1.x, p1.y);
        }
        ctx.lineTo(w, pts[pts.length - 1].y);

        // Fill under curve
        const fillGrad = ctx.createLinearGradient(0, padT, 0, padT + trackH);
        fillGrad.addColorStop(0, accent + '44');
        fillGrad.addColorStop(1, accent + '00');
        ctx.save();
        ctx.lineTo(w, padT + trackH);
        ctx.lineTo(0, padT + trackH);
        ctx.closePath();
        ctx.fillStyle = fillGrad;
        ctx.fill();
        ctx.restore();

        ctx.strokeStyle = accent;
        ctx.lineWidth = 2.4;
        ctx.stroke();

        // Fader channels & frosted glass thumbs
        pts.forEach((p, i) => {
          // Vertical track
          ctx.beginPath();
          ctx.roundRect(p.x - 3, padT, 6, trackH, 3);
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)';
          ctx.fill();

          // Filled lower segment
          ctx.beginPath();
          ctx.roundRect(p.x - 3, p.y, 6, padT + trackH - p.y, 3);
          ctx.fillStyle = accent;
          ctx.fill();

          // Frosted thumb pill
          ctx.save();
          ctx.shadowColor = dark ? 'rgba(0,0,0,0.5)' : 'rgba(15,23,42,0.18)';
          ctx.shadowBlur = 10;
          ctx.shadowOffsetY = 3;
          ctx.beginPath();
          ctx.roundRect(p.x - 14, p.y - 8, 28, 16, 8);
          ctx.fillStyle = dark ? 'rgba(46,48,56,0.92)' : 'rgba(255,255,255,0.95)';
          ctx.fill();
          ctx.restore();

          ctx.beginPath();
          ctx.roundRect(p.x - 14, p.y - 8, 28, 16, 8);
          ctx.strokeStyle = activeBand === i ? accent : (dark ? 'rgba(255,255,255,0.28)' : 'rgba(0,0,0,0.12)');
          ctx.lineWidth = activeBand === i ? 1.8 : 1;
          ctx.stroke();

          // Center grip line
          ctx.fillStyle = accent;
          ctx.fillRect(p.x - 5, p.y - 1, 10, 2);

          // dB & freq labels
          const db = Math.round((p.v - 0.5) * 24);
          ctx.font = '600 10px "SF Mono", ui-monospace, monospace';
          ctx.textAlign = 'center';
          ctx.fillStyle = dark ? '#8e8e93' : '#6e6e73';
          ctx.fillText(freqs[i], p.x, h - 14);
          ctx.fillStyle = dark ? '#d1d1d6' : '#3a3a3c';
          ctx.fillText((db >= 0 ? '+' : '') + db + 'dB', p.x, h - 2);
        });

        ctx.restore();
      });
    `,
  },

  // 61. apple-glass-liquid-stepper
  {
    slug: 'apple-glass-liquid-stepper',
    section: 'apple',
    group: 'apple-finance-audio',
    titleZh: '苹果液态玻璃流体步骤管线',
    titleEn: 'Fluid Stepper Pipeline',
    summaryZh: '4 节点进度管线通过 WebGL2 SDF 融球液态桥流畅连接，随步骤推进产生水滴拉伸与融合。',
    summaryEn: '4-step progress nodes connected by WebGL2 SDF metaball liquid bridges flowing smoothly as steps advance.',
    tags: ['液态玻璃', '苹果风', 'WebGL2', 'SDF 融合'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'smoothK', labelZh: '融合黏度', labelEn: 'Metaball Fusion', type: 'range', defaultValue: 0.056, min: 0.02, max: 0.09, step: 0.002 },
      { key: 'refract', labelZh: '折射强度', labelEn: 'Refraction', type: 'range', defaultValue: 0.048, min: 0.02, max: 0.08, step: 0.002 },
      { key: 'accent', labelZh: '主强调色', labelEn: 'Accent', type: 'color', defaultValue: '#007aff' },
    ],
    html: `<canvas id="cv" class="step-cv"></canvas>`,
    css: `.step-cv { width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; }`,
    js: `
      const canvas = document.getElementById('cv');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2400);

      const steps = ['Draft', 'Review', 'Verify', 'Ship'];
      let targetStep = 1;
      const headSpring = new FORMA.Spring(1, { stiffness: 150, damping: 18 });
      const tailSpring = new FORMA.Spring(1, { stiffness: 95, damping: 16 });
      let lastAuto = 0;

      canvas.addEventListener('click', (e) => {
        const rect = canvas.getBoundingClientRect();
        const pad = Math.max(58, rect.width * 0.16);
        const t = FORMA.clamp((e.clientX - rect.left - pad) / (rect.width - pad * 2), 0, 1);
        targetStep = Math.round(t * (steps.length - 1));
        headSpring.set(targetStep);
        tailSpring.set(targetStep);
        idle.markInput();
      });

      window.addEventListener('resize', () => surface.resize());
      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt, elapsed }) => {
        surface.resize();
        const w = surface.width, h = surface.height;
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#007aff');

        if (idle.idle && elapsed - lastAuto > 1.55) {
          lastAuto = elapsed;
          targetStep = (targetStep + 1) % steps.length;
          headSpring.set(targetStep);
          tailSpring.set(targetStep);
        }

        const head = headSpring.step(dt);
        const tail = tailSpring.step(dt);

        const cardW = Math.min(424, w * 0.88);
        const cardH = Math.min(184, h * 0.62);
        const cx = w * 0.5, cy = h * 0.5;
        const left = cx - cardW * 0.5, top = cy - cardH * 0.5;
        const lineL = left + 52, lineR = left + cardW - 52;
        const nodeY = cy - 4;
        const xFor = (i) => lineL + (i / (steps.length - 1)) * (lineR - lineL);

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#06070a' : '#f1f3f8';
          ctx.fillRect(0, 0, bw, bh);

          ctx.save();
          ctx.shadowColor = dark ? 'rgba(0,0,0,0.48)' : 'rgba(15,23,42,0.09)';
          ctx.shadowBlur = 26;
          ctx.shadowOffsetY = 10;
          ctx.beginPath();
          ctx.roundRect(left, top, cardW, cardH, 26);
          ctx.fillStyle = dark ? '#14151b' : '#ffffff';
          ctx.fill();
          ctx.restore();

          ctx.beginPath();
          ctx.roundRect(left, top, cardW, cardH, 26);
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.11)' : 'rgba(0,0,0,0.07)';
          ctx.stroke();

          // Title
          ctx.fillStyle = dark ? '#8e8e93' : '#6e6e73';
          ctx.font = '600 11px -apple-system, sans-serif';
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.fillText('RELEASE PIPELINE', left + 24, top + 28);
          ctx.textAlign = 'right';
          ctx.fillStyle = accent;
          ctx.fillText('Step ' + (Math.round(head) + 1) + ' of 4', left + cardW - 24, top + 28);

          // Connecting rail
          ctx.beginPath();
          ctx.roundRect(lineL, nodeY - 3, lineR - lineL, 6, 3);
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.09)' : 'rgba(0,0,0,0.08)';
          ctx.fill();

          const fillW = Math.max(0, xFor(head) - lineL);
          ctx.beginPath();
          ctx.roundRect(lineL, nodeY - 3, fillW, 6, 3);
          ctx.fillStyle = accent;
          ctx.fill();

          // Step nodes & labels
          steps.forEach((name, i) => {
            const nx = xFor(i);
            const passed = head >= i - 0.18;
            ctx.beginPath();
            ctx.arc(nx, nodeY, 15, 0, Math.PI * 2);
            ctx.fillStyle = passed ? accent : (dark ? '#23242b' : '#e8eaf0');
            ctx.fill();

            ctx.fillStyle = passed ? '#ffffff' : (dark ? '#8e8e93' : '#6e6e73');
            ctx.font = '700 12px "SF Mono", ui-monospace, monospace';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(passed && i < Math.round(head) ? '✓' : String(i + 1), nx, nodeY + 0.5);

            ctx.fillStyle = Math.abs(head - i) < 0.45 ? (dark ? '#f5f5f7' : '#111111') : (dark ? '#6e6e73' : '#86868b');
            ctx.font = (Math.abs(head - i) < 0.45 ? '700 12px' : '500 11px') + ' -apple-system, sans-serif';
            ctx.fillText(name, nx, nodeY + 34);
          });
        });

        const lenses = [
          { x: xFor(head), y: nodeY, r: 23, circle: true },
          { x: xFor(tail), y: nodeY, r: 17, circle: true },
          { x: xFor((head + tail) * 0.5), y: nodeY, r: 14 + Math.min(Math.abs(head - tail) * 10, 8), circle: true },
        ];

        surface.render(lenses, {
          time: elapsed,
          dark,
          smoothK: Number(FORMA.params.smoothK) || 0.056,
          refract: Number(FORMA.params.refract) || 0.048,
          dispersion: 0.009,
          tintAlpha: dark ? 0.13 : 0.12,
          accent,
        });
      });
    `,
  },

  // 62. apple-glass-mail-swipe
  {
    slug: 'apple-glass-mail-swipe',
    section: 'apple',
    group: 'apple-finance-audio',
    titleZh: 'iOS 液态玻璃邮件磁吸左滑',
    titleEn: 'Mail Magnetic Left-Swipe',
    summaryZh: '邮件列表项支持弹性左滑，依次展露磨砂归档、标旗与删除胶囊，带阻尼回弹与阈值吸附。',
    summaryEn: 'Mail row revealing frosted Archive / Flag / Trash pills with elastic threshold snap and smooth bounce-back.',
    tags: ['液态玻璃', '苹果风', 'iOS 交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: false,
    params: [
      { key: 'resistance', labelZh: '橡皮筋阻尼', labelEn: 'Rubber Resistance', type: 'range', defaultValue: 0.55, min: 0.25, max: 0.85, step: 0.05 },
      { key: 'stiffness', labelZh: '回弹刚度', labelEn: 'Spring Stiffness', type: 'range', defaultValue: 260, min: 140, max: 420, step: 10 },
    ],
    html: `
      <div class="ms-shell" id="shell">
        <div class="ms-actions" id="actions">
          <button class="ms-act ms-arch" data-act="Archived"><span>Archive</span></button>
          <button class="ms-act ms-flag" data-act="Flagged"><span>Flag</span></button>
          <button class="ms-act ms-del" data-act="Trashed"><span>Trash</span></button>
        </div>
        <div class="ms-row" id="row">
          <div class="ms-unread" id="dot"></div>
          <div class="ms-avatar">AD</div>
          <div class="ms-body">
            <div class="ms-top">
              <span class="ms-sender">Apple Design Team</span>
              <span class="ms-time tabular">09:41</span>
            </div>
            <div class="ms-subj">Liquid Glass Optical Spec v2.4</div>
            <div class="ms-prev" id="status">Updated refraction bevels and specular rim curves…</div>
          </div>
        </div>
      </div>
    `,
    css: `
      .ms-shell {
        position: relative;
        width: min(426px, 90vw);
        height: 106px;
        border-radius: 24px;
        overflow: hidden;
        background: rgba(120,120,128,0.10);
        border: 1px solid var(--line);
        box-shadow: 0 18px 42px rgba(15,23,42,0.10);
        touch-action: none;
      }
      [data-theme="dark"] .ms-shell { box-shadow: 0 20px 44px rgba(0,0,0,0.45); }
      .ms-actions {
        position: absolute;
        inset: 8px 8px 8px auto;
        display: flex;
        align-items: stretch;
        gap: 6px;
      }
      .ms-act {
        width: 62px;
        border: 1px solid rgba(255,255,255,0.35);
        border-radius: 16px;
        color: #ffffff;
        font-size: 11px;
        font-weight: 700;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
        will-change: transform, opacity;
      }
      .ms-arch { background: rgba(0, 122, 255, 0.90); }
      .ms-flag { background: rgba(255, 149, 0, 0.90); }
      .ms-del  { background: rgba(255, 59, 48, 0.90); }
      .ms-row {
        position: absolute;
        inset: 0;
        background: var(--glass-bg);
        backdrop-filter: blur(22px) saturate(160%);
        -webkit-backdrop-filter: blur(22px) saturate(160%);
        border-radius: 23px;
        padding: 16px 18px 16px 14px;
        display: flex;
        align-items: center;
        gap: 12px;
        cursor: grab;
        will-change: transform;
        box-shadow: 0 4px 18px rgba(0,0,0,0.06), inset 0 1px 0 rgba(255,255,255,0.65);
      }
      .ms-row:active { cursor: grabbing; }
      .ms-unread { width: 8px; height: 8px; border-radius: 50%; background: var(--apple-blue); flex-shrink: 0; }
      .ms-avatar {
        width: 42px; height: 42px; border-radius: 50%; flex-shrink: 0;
        background: linear-gradient(135deg, #007aff, #5ac8fa);
        color: #fff; font-weight: 700; font-size: 14px;
        display: flex; align-items: center; justify-content: center;
      }
      .ms-body { flex: 1; min-width: 0; }
      .ms-top { display: flex; justify-content: space-between; align-items: baseline; }
      .ms-sender { font-size: 14px; font-weight: 700; color: var(--ink); }
      .ms-time { font-size: 11px; color: var(--ink-3); }
      .ms-subj { font-size: 13px; font-weight: 600; color: var(--ink); margin-top: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .ms-prev { font-size: 12px; color: var(--ink-2); margin-top: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    `,
    js: `
      const shell = document.getElementById('shell');
      const row = document.getElementById('row');
      const status = document.getElementById('status');
      const dot = document.getElementById('dot');
      const actBtns = Array.from(shell.querySelectorAll('.ms-act'));
      const idle = FORMA.createIdleController(shell, 2500);

      const OPEN_X = -210;
      const xSpring = new FORMA.Spring(0, { stiffness: 260, damping: 24 });
      let dragging = false;
      let startX = 0;
      let baseX = 0;
      let lastAuto = 0;
      let autoOpen = false;

      row.addEventListener('pointerdown', (e) => {
        dragging = true;
        startX = e.clientX;
        baseX = xSpring.value;
        row.setPointerCapture(e.pointerId);
        idle.markInput();
      });

      row.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const dx = e.clientX - startX;
        let raw = baseX + dx;
        const resist = Number(FORMA.params.resistance) || 0.55;
        if (raw > 0) raw = FORMA.rubberBand(raw, 80, resist);
        if (raw < OPEN_X) raw = OPEN_X + FORMA.rubberBand(raw - OPEN_X, 90, resist);
        xSpring.snap(raw);
        idle.markInput();
      });

      window.addEventListener('pointerup', () => {
        if (!dragging) return;
        dragging = false;
        xSpring.set(xSpring.value < OPEN_X * 0.42 ? OPEN_X : 0);
      });

      row.addEventListener('click', (e) => {
        if (Math.abs(e.clientX - startX) < 5) {
          xSpring.set(xSpring.target < -40 ? 0 : OPEN_X);
          idle.markInput();
        }
      });

      actBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          const act = btn.getAttribute('data-act');
          status.textContent = act + ' · Tap row to reset swipe';
          if (act === 'Archived') dot.style.opacity = '0';
          else dot.style.opacity = '1';
          xSpring.set(0);
          idle.markInput();
        });
      });

      FORMA.onUpdate(({ params }) => {
        xSpring.stiffness = Number(params.stiffness) || 260;
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle && !dragging && elapsed - lastAuto > 2.0) {
          lastAuto = elapsed;
          autoOpen = !autoOpen;
          xSpring.set(autoOpen ? OPEN_X : 0);
        }
        const x = dragging ? xSpring.value : xSpring.step(dt);
        row.style.transform = 'translate3d(' + x.toFixed(2) + 'px, 0, 0)';
        const reveal = FORMA.clamp(-x / Math.abs(OPEN_X), 0, 1.15);
        actBtns.forEach((btn, i) => {
          const stagger = FORMA.clamp((reveal - i * 0.12) / 0.72, 0, 1.1);
          const sc = 0.72 + stagger * 0.28;
          btn.style.opacity = String(FORMA.clamp(stagger * 1.2, 0, 1));
          btn.style.transform = 'scale(' + sc.toFixed(3) + ')';
        });
      });
    `,
  },

  // 63. apple-glass-upload-pipeline
  {
    slug: 'apple-glass-upload-pipeline',
    section: 'apple',
    group: 'apple-finance-audio',
    titleZh: 'iOS 液态玻璃文件上传水滴管线',
    titleEn: 'File Upload Droplet Pipeline',
    summaryZh: '连续液态水滴从文件图标脱离并经由 WebGL2 SDF 融球算法汇入上传进度胶囊。',
    summaryEn: 'Continuous liquid droplets detaching and merging into a progress capsule via WebGL2 SDF smooth-min fusion.',
    tags: ['液态玻璃', '苹果风', 'WebGL2', 'SDF 融合'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'smoothK', labelZh: '水滴融合黏度', labelEn: 'Droplet Fusion', type: 'range', defaultValue: 0.06, min: 0.02, max: 0.095, step: 0.002 },
      { key: 'flowRate', labelZh: '传输流速', labelEn: 'Flow Rate', type: 'range', defaultValue: 1.1, min: 0.4, max: 2.2, step: 0.1 },
      { key: 'accent', labelZh: '主强调色', labelEn: 'Accent', type: 'color', defaultValue: '#007aff' },
    ],
    html: `<canvas id="cv" class="up-cv"></canvas>`,
    css: `.up-cv { width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; }`,
    js: `
      const canvas = document.getElementById('cv');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2400);

      let progress = 0.42;
      const progSpring = new FORMA.Spring(0.42, { stiffness: 120, damping: 18 });
      const drops = [0.0, 0.34, 0.68];

      canvas.addEventListener('click', () => {
        progress = progress >= 0.95 ? 0.15 : Math.min(1, progress + 0.14);
        progSpring.set(progress);
        idle.markInput();
      });

      window.addEventListener('resize', () => surface.resize());
      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt, elapsed }) => {
        surface.resize();
        const w = surface.width, h = surface.height;
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#007aff');
        const rate = Number(FORMA.params.flowRate) || 1.1;

        for (let i = 0; i < drops.length; i++) {
          drops[i] += dt * 0.46 * rate;
          if (drops[i] >= 1) {
            drops[i] -= 1;
            progress = progress >= 0.98 ? 0.14 : Math.min(1, progress + 0.06);
            progSpring.set(progress);
          }
        }
        const p = progSpring.step(dt);

        const cardW = Math.min(420, w * 0.88);
        const cardH = Math.min(176, h * 0.60);
        const cx = w * 0.5, cy = h * 0.5;
        const left = cx - cardW * 0.5, top = cy - cardH * 0.5;
        const pipeY = cy + 16;
        const srcX = left + 52;
        const capL = left + 166;
        const capR = left + cardW - 28;
        const capW = capR - capL;
        const fillW = Math.max(46, capW * p);

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#06070b' : '#f0f2f7';
          ctx.fillRect(0, 0, bw, bh);

          ctx.save();
          ctx.shadowColor = dark ? 'rgba(0,0,0,0.48)' : 'rgba(15,23,42,0.09)';
          ctx.shadowBlur = 26;
          ctx.shadowOffsetY = 10;
          ctx.beginPath();
          ctx.roundRect(left, top, cardW, cardH, 26);
          ctx.fillStyle = dark ? '#14151b' : '#ffffff';
          ctx.fill();
          ctx.restore();

          ctx.beginPath();
          ctx.roundRect(left, top, cardW, cardH, 26);
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.11)' : 'rgba(0,0,0,0.07)';
          ctx.stroke();

          // Header
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = dark ? '#f5f5f7' : '#111111';
          ctx.font = '700 14px -apple-system, sans-serif';
          ctx.fillText('Keynote_Launch_2026.key', left + 24, top + 34);
          ctx.fillStyle = dark ? '#8e8e93' : '#6e6e73';
          ctx.font = '500 11px -apple-system, sans-serif';
          ctx.fillText('iCloud Drive · 184 MB · Tap to boost', left + 24, top + 53);

          ctx.textAlign = 'right';
          ctx.fillStyle = accent;
          ctx.font = '700 18px "SF Mono", ui-monospace, monospace';
          ctx.fillText(Math.round(p * 100) + '%', left + cardW - 24, top + 40);

          // Source badge
          ctx.beginPath();
          ctx.arc(srcX, pipeY, 22, 0, Math.PI * 2);
          ctx.fillStyle = accent + '22';
          ctx.fill();
          ctx.strokeStyle = accent;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(srcX, pipeY + 7); ctx.lineTo(srcX, pipeY - 7);
          ctx.moveTo(srcX - 5, pipeY - 2); ctx.lineTo(srcX, pipeY - 7); ctx.lineTo(srcX + 5, pipeY - 2);
          ctx.stroke();

          // Dotted stream guide
          ctx.save();
          ctx.setLineDash([3, 5]);
          ctx.beginPath();
          ctx.moveTo(srcX + 24, pipeY);
          ctx.lineTo(capL - 6, pipeY);
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.16)' : 'rgba(0,0,0,0.14)';
          ctx.lineWidth = 1.5;
          ctx.stroke();
          ctx.restore();

          // Capsule track & active liquid fill
          ctx.beginPath();
          ctx.roundRect(capL, pipeY - 21, capW, 42, 21);
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.06)' : 'rgba(118,118,128,0.11)';
          ctx.fill();

          ctx.beginPath();
          ctx.roundRect(capL, pipeY - 21, fillW, 42, 21);
          ctx.fillStyle = accent;
          ctx.fill();

          ctx.fillStyle = '#ffffff';
          ctx.font = '600 12px -apple-system, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(p > 0.94 ? 'Uploaded' : 'Syncing…', capL + fillW * 0.5, pipeY + 0.5);
        });

        const lenses = [
          { x: srcX, y: pipeY, r: 22, circle: true },
          { x: capL + fillW * 0.5, y: pipeY, w: fillW + 4, h: 44, r: 22, circle: false },
        ];
        for (let i = 0; i < drops.length; i++) {
          const u = drops[i];
          const ease = u * u * (3 - 2 * u);
          const dx = FORMA.lerp(srcX + 10, capL + 16, ease);
          const dr = 11 + Math.sin(u * Math.PI) * 3;
          lenses.push({ x: dx, y: pipeY, r: dr, circle: true });
        }

        surface.render(lenses, {
          time: elapsed,
          dark,
          smoothK: Number(FORMA.params.smoothK) || 0.06,
          refract: 0.048,
          dispersion: 0.009,
          tintAlpha: dark ? 0.14 : 0.13,
          accent,
        });
      });
    `,
  },

  // 64. apple-glass-heart-odometer
  {
    slug: 'apple-glass-heart-odometer',
    section: 'apple',
    group: 'apple-finance-audio',
    titleZh: '液态玻璃心动点赞计数器',
    titleEn: 'Heart Like Odometer Counter',
    summaryZh: '磨砂液态玻璃点赞胶囊，点击触发心形微粒爆发与机械垂直翻滚里程表数字。',
    summaryEn: 'Frosted glass pill with bursting heart micro-particles and mechanical vertical rolling odometer digits.',
    tags: ['液态玻璃', '苹果风', 'WebGL2'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'refract', labelZh: '折射强度', labelEn: 'Refraction', type: 'range', defaultValue: 0.048, min: 0.02, max: 0.08, step: 0.002 },
      { key: 'accent', labelZh: '心动配色', labelEn: 'Heart Color', type: 'color', defaultValue: '#ff3b30' },
    ],
    html: `<canvas id="cv" class="like-cv"></canvas>`,
    css: `.like-cv { width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; }`,
    js: `
      const canvas = document.getElementById('cv');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2200);

      let count = 1284;
      let liked = true;
      const numSpring = new FORMA.Spring(count, { stiffness: 180, damping: 20 });
      const heartSpring = new FORMA.Spring(1, { stiffness: 360, damping: 14 });
      const particles = [];
      let lastAuto = 0;

      function spawnBurst(cx, cy, accent) {
        for (let i = 0; i < 14; i++) {
          const a = (i / 14) * Math.PI * 2 + (Math.random() - 0.5) * 0.25;
          const spd = 75 + Math.random() * 85;
          particles.push({
            x: cx, y: cy,
            vx: Math.cos(a) * spd,
            vy: Math.sin(a) * spd - 18,
            life: 1,
            size: 3 + Math.random() * 3.5,
            color: i % 3 === 0 ? '#ff9500' : accent,
          });
        }
      }

      function triggerLike() {
        liked = true;
        count += 1;
        numSpring.set(count);
        heartSpring.impulse(6.8);
        spawnBurst(surface.width * 0.5 - 64, surface.height * 0.5, String(FORMA.params.accent || '#ff3b30'));
        idle.markInput();
      }

      canvas.addEventListener('click', triggerLike);
      window.addEventListener('resize', () => surface.resize());
      FORMA.onUpdate(() => {});

      function drawHeart(ctx, x, y, size) {
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(size, size);
        ctx.beginPath();
        ctx.moveTo(0, 0.32);
        ctx.bezierCurveTo(-0.55, -0.05, -0.62, -0.58, -0.25, -0.58);
        ctx.bezierCurveTo(-0.08, -0.58, 0, -0.42, 0, -0.34);
        ctx.bezierCurveTo(0, -0.42, 0.08, -0.58, 0.25, -0.58);
        ctx.bezierCurveTo(0.62, -0.58, 0.55, -0.05, 0, 0.32);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      FORMA.createLoop(({ dt, elapsed }) => {
        surface.resize();
        const w = surface.width, h = surface.height;
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#ff3b30');

        if (idle.idle && elapsed - lastAuto > 1.45) {
          lastAuto = elapsed;
          count += 1;
          numSpring.set(count);
          heartSpring.impulse(6.0);
          spawnBurst(w * 0.5 - 64, h * 0.5, accent);
        }

        const val = numSpring.step(dt);
        const hScale = heartSpring.step(dt);

        for (let i = particles.length - 1; i >= 0; i--) {
          const pt = particles[i];
          pt.x += pt.vx * dt;
          pt.y += pt.vy * dt;
          pt.vy += 120 * dt;
          pt.life -= dt * 1.45;
          if (pt.life <= 0) particles.splice(i, 1);
        }

        const cx = w * 0.5, cy = h * 0.5;
        const pillW = 224, pillH = 78;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#06070a' : '#f2f3f8';
          ctx.fillRect(0, 0, bw, bh);

          // Soft ambient halo
          const g = ctx.createRadialGradient(cx - 50, cy, 8, cx, cy, 175);
          g.addColorStop(0, accent + (dark ? '38' : '22'));
          g.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, bw, bh);

          // Burst particles
          for (const pt of particles) {
            ctx.save();
            ctx.globalAlpha = FORMA.clamp(pt.life, 0, 1);
            ctx.fillStyle = pt.color;
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, pt.size * pt.life, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }

          // Pill base
          ctx.save();
          ctx.shadowColor = dark ? 'rgba(0,0,0,0.52)' : 'rgba(15,23,42,0.11)';
          ctx.shadowBlur = 28;
          ctx.shadowOffsetY = 12;
          ctx.beginPath();
          ctx.roundRect(cx - pillW * 0.5, cy - pillH * 0.5, pillW, pillH, pillH * 0.5);
          ctx.fillStyle = dark ? '#16171d' : '#ffffff';
          ctx.fill();
          ctx.restore();

          ctx.beginPath();
          ctx.roundRect(cx - pillW * 0.5, cy - pillH * 0.5, pillW, pillH, pillH * 0.5);
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.08)';
          ctx.stroke();

          // Heart icon
          ctx.fillStyle = liked ? accent : (dark ? '#6e6e73' : '#aeaeb2');
          drawHeart(ctx, cx - 64, cy + 4, 28 * FORMA.clamp(hScale, 0.75, 1.45));

          // Mechanical rolling odometer digits
          const floorVal = Math.floor(val);
          const frac = val - floorVal;
          const strCur = String(floorVal).padStart(4, '0');
          const strNext = String(floorVal + 1).padStart(4, '0');

          ctx.save();
          ctx.beginPath();
          ctx.roundRect(cx - 28, cy - 22, 124, 44, 10);
          ctx.clip();

          ctx.font = '700 32px "SF Mono", "SF Pro Display", monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = dark ? '#f5f5f7' : '#111111';

          for (let d = 0; d < 4; d++) {
            const dx = cx - 8 + d * 24 + (d >= 1 ? 7 : 0);
            if (d === 1) {
              ctx.fillStyle = dark ? '#6e6e73' : '#86868b';
              ctx.fillText(',', cx + 6, cy + 3);
              ctx.fillStyle = dark ? '#f5f5f7' : '#111111';
            }
            const c0 = strCur[d], c1 = strNext[d];
            if (c0 === c1) {
              ctx.fillText(c0, dx, cy + 1);
            } else {
              const offset = frac * 38;
              ctx.fillText(c0, dx, cy + 1 - offset);
              ctx.fillText(c1, dx, cy + 1 + 38 - offset);
            }
          }
          ctx.restore();

          ctx.fillStyle = dark ? '#6e6e73' : '#86868b';
          ctx.font = '500 11px -apple-system, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('Tap pill to send heart', cx, cy + pillH * 0.5 + 24);
        });

        surface.render(
          [
            { x: cx + 26, y: cy, w: 122, h: 52, r: 26, circle: false },
            { x: cx - 64, y: cy, r: 24 * FORMA.clamp(hScale, 0.85, 1.25), circle: true },
          ],
          {
            time: elapsed,
            dark,
            smoothK: 0.036,
            refract: Number(FORMA.params.refract) || 0.048,
            dispersion: 0.009,
            tintAlpha: dark ? 0.12 : 0.11,
            accent,
          }
        );
      });
    `,
  },
];
