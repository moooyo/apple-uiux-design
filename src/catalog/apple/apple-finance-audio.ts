import type { ComponentItem } from '../../engine/types';

export const APPLE_FINANCE_AUDIO: ComponentItem[] = [
  // 51. apple-glass-tip-wheel
  {
    slug: 'apple-glass-tip-wheel',
    section: 'apple',
    group: 'apple-finance-audio',
    titleZh: '苹果液态玻璃小费计算卡',
    titleEn: 'Apple Pay Tip Calculator Card',
    summaryZh: '纯白液态玻璃 Apple Pay 账单总计卡搭配悬浮分段小费滑块（15%–25%），实时滚动等宽总额与分色标签。',
    summaryEn: 'Crystal liquid-glass Apple Pay total card with floating magnetic tip pill selector (15%–25%) and rolling tabular digits.',
    tags: ['液态玻璃', '苹果风', 'WebGL2', 'Apple Pay'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'bill', labelZh: '账单金额', labelEn: 'Subtotal', type: 'range', defaultValue: 40, min: 10, max: 300, step: 5, unit: '$' },
      { key: 'split', labelZh: '分摊人数', labelEn: 'Split Ways', type: 'range', defaultValue: 1, min: 1, max: 6, step: 1 },
      { key: 'refract', labelZh: '折射强度', labelEn: 'Refraction', type: 'range', defaultValue: 0.028, min: 0.012, max: 0.06, step: 0.002 },
    ],
    html: `<div class="lg-wrap"><canvas id="cv" class="lg-cv"></canvas><canvas id="fg" class="lg-fg"></canvas></div>`,
    css: `
      .lg-wrap { position: relative; width: 100%; height: 100%; overflow: hidden; }
      .lg-cv, .lg-fg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
      .lg-cv { cursor: pointer; touch-action: none; }
      .lg-fg { pointer-events: none; }
    `,
    js: `
      const canvas = document.getElementById('cv');
      const fg = document.getElementById('fg');
      const fgCtx = fg.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2400);

      const tiers = [
        { pct: 15, tag: 'Standard', color: '#6155f5', glow: '#7c7aff', bgLight: 'rgba(97,85,245,0.12)', bgDark: 'rgba(124,122,255,0.22)' },
        { pct: 18, tag: 'Good',     color: '#0088ff', glow: '#0091ff', bgLight: 'rgba(0,136,255,0.12)', bgDark: 'rgba(0,145,255,0.22)' },
        { pct: 20, tag: 'Popular',  color: '#0088ff', glow: '#2997ff', bgLight: 'rgba(0,136,255,0.13)', bgDark: 'rgba(0,145,255,0.24)' },
        { pct: 25, tag: 'Generous', color: '#248a3d', glow: '#34c759', bgLight: 'rgba(52,199,89,0.14)', bgDark: 'rgba(48,209,88,0.22)' },
      ];
      const cycleOrder = [2, 0, 1, 3];
      let cyclePos = 0;
      let sel = 2;

      const idxSpring = new FORMA.Spring(2, { stiffness: 270, damping: 23 });
      const totalSpring = new FORMA.Spring(48, { stiffness: 210, damping: 24 });
      const tipSpring = new FORMA.Spring(8, { stiffness: 210, damping: 24 });
      let dragging = false;
      let lastAuto = -0.45;

      function getLayout(w, h) {
        const sc = Math.min(w / 485, h / 308, 1.85);
        const cx = w * 0.5, cy = h * 0.5;
        const cardW = 342 * sc, cardH = 152 * sc;
        const barW = 342 * sc, barH = 58 * sc;
        const gap = 22 * sc;
        const totalH = cardH + gap + barH;
        const cardY = cy - totalH * 0.5 + cardH * 0.5;
        const barY = cardY + cardH * 0.5 + gap + barH * 0.5;
        return { sc, cx, cy, cardW, cardH, cardY, barW, barH, barY };
      }

      function pickFromX(clientX) {
        const rect = canvas.getBoundingClientRect();
        const L = getLayout(rect.width, rect.height);
        const left = L.cx - L.barW * 0.5;
        const t = FORMA.clamp((clientX - rect.left - left) / L.barW, 0, 0.999);
        sel = Math.floor(t * tiers.length);
        idxSpring.set(sel);
        idle.markInput();
      }

      canvas.addEventListener('pointerdown', (e) => {
        dragging = true;
        canvas.setPointerCapture(e.pointerId);
        pickFromX(e.clientX);
      });
      canvas.addEventListener('pointermove', (e) => {
        if (dragging) pickFromX(e.clientX);
      });
      window.addEventListener('pointerup', () => { dragging = false; });
      window.addEventListener('resize', () => surface.resize());
      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt, elapsed }) => {
        surface.resize();
        const w = surface.width, h = surface.height, dpr = surface.dpr;
        if (fg.width !== canvas.width || fg.height !== canvas.height) {
          fg.width = canvas.width; fg.height = canvas.height;
        }
        const dark = FORMA.theme === 'dark';

        if (idle.idle && !dragging && elapsed - lastAuto > 1.25) {
          lastAuto = elapsed;
          cyclePos = (cyclePos + 1) % cycleOrder.length;
          sel = cycleOrder[cyclePos];
          idxSpring.set(sel);
        }

        const idx = idxSpring.step(dt);
        const bill = Number(FORMA.params.bill) || 40;
        const split = Math.max(1, Math.round(Number(FORMA.params.split) || 1));
        const activeIdx = Math.round(FORMA.clamp(idx, 0, tiers.length - 1));
        const tier = tiers[activeIdx];

        const tipTarget = bill * (tier.pct / 100);
        const totalTarget = (bill + tipTarget) / split;
        tipSpring.set(tipTarget);
        totalSpring.set(totalTarget);
        const dispTip = tipSpring.step(dt);
        const dispTotal = totalSpring.step(dt);

        const L = getLayout(w, h);
        const { sc, cx, cardW, cardH, cardY, barW, barH, barY } = L;
        const segW = barW / tiers.length;
        const barL = cx - barW * 0.5;
        const lensX = barL + segW * (idx + 0.5);
        const breathe = Math.sin(elapsed * 2.2) * 0.04;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#040406' : '#ffffff';
          ctx.fillRect(0, 0, bw, bh);

          // Tight crisp sky glow behind card footprint for luminous glass bevel
          const g = ctx.createRadialGradient(cx, cardY + 6 * sc, 8 * sc, cx, cardY + 6 * sc, cardW * 0.50);
          g.addColorStop(0, dark ? tier.glow + '22' : tier.glow + '10');
          g.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, bw, bh);

          // Bottom segmented pill track (baked so WebGL2 glass pill refracts its borders)
          ctx.save();
          ctx.shadowColor = dark ? 'rgba(0,0,0,0.45)' : 'rgba(15,23,42,0.07)';
          ctx.shadowBlur = 16 * sc;
          ctx.shadowOffsetY = 6 * sc;
          ctx.beginPath();
          ctx.roundRect(barL, barY - barH * 0.5, barW, barH, barH * 0.5);
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.06)' : '#f4f5f9';
          ctx.fill();
          ctx.restore();

          ctx.beginPath();
          ctx.roundRect(barL, barY - barH * 0.5, barW, barH, barH * 0.5);
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.11)' : 'rgba(15,23,42,0.075)';
          ctx.lineWidth = 1;
          ctx.stroke();
        });

        const stretch = 1 + Math.min(Math.abs(idxSpring.velocity) * 0.022, 0.20);
        surface.render(
          [
            { x: cx, y: cardY, w: cardW, h: cardH, r: 28 * sc, circle: false },
            { x: lensX, y: barY, w: segW - 10 * sc, h: barH - 10 * sc, r: (barH - 10 * sc) * 0.5, stretchX: stretch, circle: false },
          ],
          {
            time: elapsed,
            dark,
            glassDark: false,
            smoothK: 0.001,
            bevelWidth: 0.034,
            refract: Number(FORMA.params.refract) || 0.028,
            dispersion: 0.0040,
            blurRadius: 2.2,
            tintAlpha: dark ? 0.18 : 0.74,
            accent: tier.color,
            glowColor: tier.glow,
            glowStrength: 0.21 + breathe,
          }
        );

        // Crisp foreground typography & icons (zero bevel distortion)
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        const cL = cx - cardW * 0.5;
        const cT = cardY - cardH * 0.5;

        // Crisp inner glass rim & subtle cool optical bottom sheen on card
        fgCtx.save();
        fgCtx.beginPath();
        fgCtx.roundRect(cL + 1.5, cT + 1.5, cardW - 3, cardH - 3, 27 * sc);
        fgCtx.clip();
        const innerSheen = fgCtx.createLinearGradient(0, cT, 0, cT + cardH);
        innerSheen.addColorStop(0, dark ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.45)');
        innerSheen.addColorStop(0.7, 'rgba(255,255,255,0)');
        innerSheen.addColorStop(1, dark ? tier.glow + '18' : tier.glow + '12');
        fgCtx.fillStyle = innerSheen;
        fgCtx.fillRect(cL, cT, cardW, cardH);
        fgCtx.restore();

        fgCtx.beginPath();
        fgCtx.roundRect(cL + 0.75, cT + 0.75, cardW - 1.5, cardH - 1.5, 27.5 * sc);
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.16)' : 'rgba(255,255,255,0.92)';
        fgCtx.lineWidth = 1.4;
        fgCtx.stroke();

        // Top-left card glyph + APPLE PAY · TOTAL
        const iconX = cL + 22 * sc;
        const iconY = cT + 27 * sc;
        fgCtx.strokeStyle = dark ? '#a1a1a6' : '#86868b';
        fgCtx.lineWidth = 1.45 * sc;
        fgCtx.beginPath();
        fgCtx.roundRect(iconX, iconY - 6 * sc, 16 * sc, 12 * sc, 2.5 * sc);
        fgCtx.stroke();
        fgCtx.beginPath();
        fgCtx.moveTo(iconX, iconY - 2 * sc);
        fgCtx.lineTo(iconX + 16 * sc, iconY - 2 * sc);
        fgCtx.stroke();

        fgCtx.fillStyle = dark ? '#a1a1a6' : '#71717a';
        fgCtx.font = '600 ' + (10.8 * sc) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        fgCtx.textAlign = 'left';
        fgCtx.textBaseline = 'middle';
        fgCtx.fillText(split > 1 ? 'APPLE PAY · PER PERSON' : 'APPLE PAY · TOTAL', iconX + 23 * sc, iconY + 0.5 * sc);

        // Top-right badge pill (e.g., 20% · Popular)
        const badgeText = tier.pct + '% · ' + tier.tag;
        fgCtx.font = '600 ' + (10.8 * sc) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        const bwText = fgCtx.measureText(badgeText).width;
        const bpW = bwText + 18 * sc, bpH = 22.5 * sc;
        const bpX = cL + cardW - 20 * sc - bpW;
        const bpY = iconY - bpH * 0.5;
        fgCtx.beginPath();
        fgCtx.roundRect(bpX, bpY, bpW, bpH, bpH * 0.5);
        fgCtx.fillStyle = dark ? tier.bgDark : tier.bgLight;
        fgCtx.fill();
        fgCtx.fillStyle = dark ? tier.glow : tier.color;
        fgCtx.textAlign = 'center';
        fgCtx.fillText(badgeText, bpX + bpW * 0.5, iconY + 0.5 * sc);

        // Center large crisp tabular total
        fgCtx.fillStyle = dark ? '#f5f5f7' : '#111114';
        fgCtx.font = '700 ' + (44 * sc) + 'px "SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif';
        fgCtx.textAlign = 'center';
        fgCtx.textBaseline = 'middle';
        fgCtx.fillText('$' + dispTotal.toFixed(2), cx, cardY - 1 * sc);

        // Subtle horizontal hairline divider above subtotal row
        const divY = cT + cardH - 41 * sc;
        fgCtx.beginPath();
        fgCtx.moveTo(cL + 22 * sc, divY);
        fgCtx.lineTo(cL + cardW - 22 * sc, divY);
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.065)';
        fgCtx.lineWidth = 1;
        fgCtx.stroke();

        // Bottom subtotal & colored tip readout
        const subY = cT + cardH - 22 * sc;
        const leftStr = 'Subtotal $' + bill.toFixed(0) + (split > 1 ? ' (' + split + '×)' : '') + '  ·  Tip ';
        const rightStr = '$' + dispTip.toFixed(2);
        fgCtx.font = '500 ' + (12.5 * sc) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        const w1 = fgCtx.measureText(leftStr).width;
        fgCtx.font = '700 ' + (12.5 * sc) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        const w2 = fgCtx.measureText(rightStr).width;
        const startX = cx - (w1 + w2) * 0.5;

        fgCtx.textAlign = 'left';
        fgCtx.fillStyle = dark ? '#a1a1a6' : '#6e6e73';
        fgCtx.font = '500 ' + (12.5 * sc) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        fgCtx.fillText(leftStr, startX, subY);
        fgCtx.fillStyle = dark ? tier.glow : tier.color;
        fgCtx.font = '700 ' + (12.5 * sc) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        fgCtx.fillText(rightStr, startX + w1, subY);

        // Sculpted floating glass thumb rim on bottom segmented bar
        const pillW = (segW - 10 * sc) * stretch;
        const pillH = barH - 10 * sc;
        fgCtx.save();
        fgCtx.shadowColor = dark ? 'rgba(0,0,0,0.45)' : tier.glow + '30';
        fgCtx.shadowBlur = 12 * sc;
        fgCtx.shadowOffsetY = 4 * sc;
        fgCtx.beginPath();
        fgCtx.roundRect(lensX - pillW * 0.5, barY - pillH * 0.5, pillW, pillH, pillH * 0.5);
        fgCtx.fillStyle = dark ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.82)';
        fgCtx.fill();
        fgCtx.restore();

        fgCtx.beginPath();
        fgCtx.roundRect(lensX - pillW * 0.5 + 0.5, barY - pillH * 0.5 + 0.5, pillW - 1, pillH - 1, pillH * 0.5);
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.24)' : 'rgba(255,255,255,0.96)';
        fgCtx.lineWidth = 1.4;
        fgCtx.stroke();

        // Smoothly interpolated percentage labels in fixed segment slots (zero snapping/ghosting)
        tiers.forEach((t, i) => {
          const ox = barL + segW * (i + 0.5);
          const focus = Math.max(0, 1 - Math.abs(i - idx) * 1.6);
          fgCtx.fillStyle = focus > 0.5
            ? (dark ? t.glow : t.color)
            : (dark ? 'rgba(245,245,247,0.52)' : '#52525b');
          fgCtx.font = (focus > 0.5 ? '700 ' : '600 ') + ((15 + focus * 0.8) * sc) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
          fgCtx.textAlign = 'center';
          fgCtx.textBaseline = 'middle';
          fgCtx.fillText(t.pct + '%', ox, barY + 0.5 * sc);
        });

        fgCtx.restore();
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
    summaryZh: '悬浮液态玻璃股市行情卡（AAPL），支持 1D/1W/1M/1Y 滑动玻璃时间胶囊、平滑曲线变形与红绿环境光晕。',
    summaryEn: 'Floating frosted stock card (AAPL) with sliding glass timeframe pill (1D/1W/1M/1Y), morphing sparkline & reactive aura.',
    tags: ['液态玻璃', '苹果风', 'WebGL2'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'volatility', labelZh: '波动幅度', labelEn: 'Volatility', type: 'range', defaultValue: 1.0, min: 0.4, max: 1.8, step: 0.1 },
      { key: 'refract', labelZh: '透镜折射', labelEn: 'Lens Refraction', type: 'range', defaultValue: 0.028, min: 0.012, max: 0.06, step: 0.002 },
    ],
    html: `<div class="lg-wrap"><canvas id="cv" class="lg-cv"></canvas><canvas id="fg" class="lg-fg"></canvas></div>`,
    css: `
      .lg-wrap { position: relative; width: 100%; height: 100%; overflow: hidden; }
      .lg-cv, .lg-fg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
      .lg-cv { cursor: pointer; touch-action: none; }
      .lg-fg { pointer-events: none; }
    `,
    js: `
      const canvas = document.getElementById('cv');
      const fg = document.getElementById('fg');
      const fgCtx = fg.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2500);

      const ranges = [
        {
          label: '1D', price: 226.18, delta: 1.98, pct: 0.88,
          pts: [0.36, 0.40, 0.38, 0.44, 0.46, 0.49, 0.47, 0.55, 0.58, 0.56, 0.62, 0.65, 0.68, 0.72, 0.76],
        },
        {
          label: '1W', price: 221.87, delta: -3.55, pct: -1.58,
          pts: [0.76, 0.74, 0.68, 0.64, 0.66, 0.56, 0.52, 0.55, 0.44, 0.41, 0.36, 0.39, 0.31, 0.27, 0.30],
        },
        {
          label: '1M', price: 228.45, delta: 5.38, pct: 2.41,
          pts: [0.28, 0.34, 0.31, 0.42, 0.48, 0.45, 0.52, 0.59, 0.57, 0.64, 0.69, 0.67, 0.74, 0.80, 0.85],
        },
        {
          label: '1Y', price: 234.90, delta: 36.92, pct: 18.64,
          pts: [0.18, 0.24, 0.29, 0.26, 0.36, 0.44, 0.49, 0.46, 0.58, 0.63, 0.70, 0.68, 0.77, 0.84, 0.90],
        },
      ];

      const cycleOrder = [2, 0, 1, 3];
      let cyclePos = 0;
      let sel = 2;
      const tabSpring = new FORMA.Spring(2, { stiffness: 260, damping: 23 });
      const priceSpring = new FORMA.Spring(ranges[2].price, { stiffness: 190, damping: 22 });
      const pctSpring = new FORMA.Spring(ranges[2].pct, { stiffness: 190, damping: 22 });
      const deltaSpring = new FORMA.Spring(ranges[2].delta, { stiffness: 190, damping: 22 });
      const ptSprings = ranges[2].pts.map((v) => new FORMA.Spring(v, { stiffness: 165, damping: 20 }));
      let scrubT = -1;
      let lastAuto = -0.35;

      function getLayout(w, h) {
        const sc = Math.min(w / 480, h / 302, 1.85);
        const cx = w * 0.5, cy = h * 0.5;
        const cardW = 344 * sc, cardH = 216 * sc;
        const left = cx - cardW * 0.5, top = cy - cardH * 0.5;
        const barW = cardW - 36 * sc, barH = 36 * sc;
        const barL = cx - barW * 0.5, barY = top + cardH - 31 * sc;
        const chartL = left + 22 * sc, chartR = left + cardW - 22 * sc;
        const chartT = top + 82 * sc, chartB = barY - 26 * sc;
        return { sc, cx, cy, cardW, cardH, left, top, barW, barH, barL, barY, chartL, chartR, chartT, chartB };
      }

      function selectTab(i) {
        sel = FORMA.clamp(i, 0, ranges.length - 1);
        tabSpring.set(sel);
        priceSpring.set(ranges[sel].price);
        pctSpring.set(ranges[sel].pct);
        deltaSpring.set(ranges[sel].delta);
        ranges[sel].pts.forEach((v, idx) => ptSprings[idx].set(v));
      }

      canvas.addEventListener('pointerdown', (e) => {
        const rect = canvas.getBoundingClientRect();
        const L = getLayout(rect.width, rect.height);
        const x = e.clientX - rect.left, y = e.clientY - rect.top;
        idle.markInput();
        if (y >= L.barY - L.barH * 0.8) {
          const i = Math.floor(FORMA.clamp((x - L.barL) / L.barW, 0, 0.999) * ranges.length);
          scrubT = -1;
          selectTab(i);
        } else {
          scrubT = FORMA.clamp((x - L.chartL) / (L.chartR - L.chartL), 0, 1);
        }
      });
      canvas.addEventListener('pointermove', (e) => {
        if (e.buttons > 0 && scrubT >= 0) {
          const rect = canvas.getBoundingClientRect();
          const L = getLayout(rect.width, rect.height);
          scrubT = FORMA.clamp((e.clientX - rect.left - L.chartL) / (L.chartR - L.chartL), 0, 1);
          idle.markInput();
        }
      });
      window.addEventListener('pointerup', () => { scrubT = -1; });
      window.addEventListener('resize', () => surface.resize());
      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt, elapsed }) => {
        surface.resize();
        const w = surface.width, h = surface.height, dpr = surface.dpr;
        if (fg.width !== canvas.width || fg.height !== canvas.height) {
          fg.width = canvas.width; fg.height = canvas.height;
        }
        const dark = FORMA.theme === 'dark';
        const vol = Number(FORMA.params.volatility) || 1.0;

        if (idle.idle && scrubT < 0 && elapsed - lastAuto > 1.35) {
          lastAuto = elapsed;
          cyclePos = (cyclePos + 1) % cycleOrder.length;
          selectTab(cycleOrder[cyclePos]);
        }

        const tabPos = tabSpring.step(dt);
        const curPrice = priceSpring.step(dt);
        const curPct = pctSpring.step(dt);
        const curDelta = deltaSpring.step(dt);
        const pts = ptSprings.map((s, i) => {
          const base = s.step(dt);
          const wave = Math.sin(elapsed * 2.1 + i * 0.45) * 0.012;
          return FORMA.clamp(0.5 + (base - 0.5) * vol + wave, 0.1, 0.94);
        });

        const up = curPct >= 0;
        const sigColor = up ? (dark ? '#30d158' : '#1fa647') : (dark ? '#ff4245' : '#ef4444');
        const glowHex = up ? '#34c759' : '#ff383c';

        const L = getLayout(w, h);
        const { sc, cx, cy, cardW, cardH, left, top, barW, barH, barL, barY, chartL, chartR, chartT, chartB } = L;
        const chartW = chartR - chartL, chartH = chartB - chartT;
        const segW = barW / ranges.length;
        const lensX = barL + segW * (tabPos + 0.5);

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#040406' : '#f4f5f9';
          ctx.fillRect(0, 0, bw, bh);

          // Tight inner tint wash inside card footprint (zero wide cloudy fog)
          const g = ctx.createRadialGradient(cx, cy - 6 * sc, 8 * sc, cx, cy, cardW * 0.50);
          g.addColorStop(0, glowHex + (dark ? '24' : '0e'));
          g.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, bw, bh);
        });

        const stretch = 1 + Math.min(Math.abs(tabSpring.velocity) * 0.025, 0.20);
        surface.render(
          [
            { x: cx, y: cy, w: cardW, h: cardH, r: 28 * sc, circle: false },
            { x: lensX, y: barY, w: segW - 8 * sc, h: barH - 6 * sc, r: (barH - 6 * sc) * 0.5, stretchX: stretch, circle: false },
          ],
          {
            time: elapsed,
            dark,
            glassDark: false,
            smoothK: 0.001,
            bevelWidth: 0.034,
            refract: Number(FORMA.params.refract) || 0.028,
            dispersion: 0.0040,
            blurRadius: 2.2,
            tintAlpha: dark ? 0.20 : 0.78,
            accent: sigColor,
            glowColor: glowHex,
            glowStrength: 0.21,
          }
        );

        // Crisp foreground layer
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        // Subtle soft-tinted top-right wash + crisp glass rim inside card
        fgCtx.save();
        fgCtx.beginPath();
        fgCtx.roundRect(left + 1.5, top + 1.5, cardW - 3, cardH - 3, 27 * sc);
        fgCtx.clip();
        const tintG = fgCtx.createLinearGradient(left, top, left, chartB);
        tintG.addColorStop(0, up ? (dark ? 'rgba(48,209,88,0.08)' : 'rgba(52,199,89,0.05)') : (dark ? 'rgba(255,66,69,0.08)' : 'rgba(255,56,60,0.05)'));
        tintG.addColorStop(1, 'rgba(0,0,0,0)');
        fgCtx.fillStyle = tintG;
        fgCtx.fillRect(left, top, cardW, cardH);
        fgCtx.restore();

        fgCtx.beginPath();
        fgCtx.roundRect(left + 0.75, top + 0.75, cardW - 1.5, cardH - 1.5, 27.5 * sc);
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.16)' : 'rgba(255,255,255,0.92)';
        fgCtx.lineWidth = 1.4;
        fgCtx.stroke();

        // Header: AAPL Apple Inc.
        fgCtx.textAlign = 'left';
        fgCtx.textBaseline = 'alphabetic';
        fgCtx.fillStyle = dark ? '#f5f5f7' : '#111114';
        fgCtx.font = '700 ' + (15.5 * sc) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        fgCtx.fillText('AAPL', left + 22 * sc, top + 32 * sc);
        const symW = fgCtx.measureText('AAPL').width;
        fgCtx.fillStyle = dark ? '#8e8e93' : '#86868b';
        fgCtx.font = '500 ' + (12 * sc) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        fgCtx.fillText('Apple Inc.', left + 22 * sc + symW + 6 * sc, top + 32 * sc);

        // Price readout
        const dispPrice = scrubT >= 0
          ? curPrice + (pts[Math.round(scrubT * (pts.length - 1))] - pts[pts.length - 1]) * 12
          : curPrice;
        fgCtx.fillStyle = dark ? '#f5f5f7' : '#111114';
        fgCtx.font = '700 ' + (30 * sc) + 'px "SF Pro Display", -apple-system, sans-serif';
        fgCtx.fillText('$' + dispPrice.toFixed(2), left + 22 * sc, top + 64 * sc);

        // Top-right delta pill
        const pctStr = (up ? '▲+' : '▼') + curPct.toFixed(2) + '%';
        fgCtx.font = '700 ' + (11.8 * sc) + 'px "SF Mono", ui-monospace, monospace';
        const pillTextW = fgCtx.measureText(pctStr).width;
        const pW = pillTextW + 20 * sc, pH = 24 * sc;
        const pX = left + cardW - 22 * sc - pW;
        const pY = top + 18 * sc;
        fgCtx.beginPath();
        fgCtx.roundRect(pX, pY, pW, pH, pH * 0.5);
        fgCtx.fillStyle = up
          ? (dark ? 'rgba(48,209,88,0.20)' : 'rgba(52,199,89,0.16)')
          : (dark ? 'rgba(255,66,69,0.20)' : 'rgba(255,56,60,0.15)');
        fgCtx.fill();
        fgCtx.fillStyle = up ? (dark ? '#30d158' : '#15803d') : (dark ? '#ff4245' : '#dc2626');
        fgCtx.textAlign = 'center';
        fgCtx.textBaseline = 'middle';
        fgCtx.fillText(pctStr, pX + pW * 0.5, pY + pH * 0.5 + 0.5 * sc);

        // Dollar delta below pill
        fgCtx.textAlign = 'right';
        fgCtx.textBaseline = 'alphabetic';
        fgCtx.fillStyle = dark ? '#8e8e93' : '#71717a';
        fgCtx.font = '600 ' + (11 * sc) + 'px "SF Mono", ui-monospace, monospace';
        fgCtx.fillText((curDelta >= 0 ? '+$' : '-$') + Math.abs(curDelta).toFixed(2), left + cardW - 24 * sc, pY + pH + 15 * sc);

        // Sparkline coordinates
        const coords = pts.map((v, i) => ({
          x: chartL + (i / (pts.length - 1)) * chartW,
          y: chartB - v * chartH,
        }));

        // Area fill under smooth curve
        const areaGrad = fgCtx.createLinearGradient(0, chartT, 0, chartB);
        areaGrad.addColorStop(0, up ? 'rgba(52,199,89,0.22)' : 'rgba(255,56,60,0.20)');
        areaGrad.addColorStop(1, 'rgba(52,199,89,0.0)');
        fgCtx.beginPath();
        fgCtx.moveTo(coords[0].x, coords[0].y);
        for (let i = 0; i < coords.length - 1; i++) {
          const mx = (coords[i].x + coords[i + 1].x) * 0.5;
          const my = (coords[i].y + coords[i + 1].y) * 0.5;
          fgCtx.quadraticCurveTo(coords[i].x, coords[i].y, mx, my);
        }
        fgCtx.lineTo(coords[coords.length - 1].x, coords[coords.length - 1].y);
        fgCtx.lineTo(chartR, chartB);
        fgCtx.lineTo(chartL, chartB);
        fgCtx.closePath();
        fgCtx.fillStyle = areaGrad;
        fgCtx.fill();

        // Smooth sparkline stroke
        fgCtx.beginPath();
        fgCtx.moveTo(coords[0].x, coords[0].y);
        for (let i = 0; i < coords.length - 1; i++) {
          const mx = (coords[i].x + coords[i + 1].x) * 0.5;
          const my = (coords[i].y + coords[i + 1].y) * 0.5;
          fgCtx.quadraticCurveTo(coords[i].x, coords[i].y, mx, my);
        }
        fgCtx.lineTo(coords[coords.length - 1].x, coords[coords.length - 1].y);
        fgCtx.strokeStyle = sigColor;
        fgCtx.lineWidth = 2.6 * sc;
        fgCtx.lineCap = 'round';
        fgCtx.lineJoin = 'round';
        fgCtx.stroke();

        // Live endpoint dot (white-ringed glowing point matching REF)
        const activePt = scrubT >= 0
          ? coords[Math.round(scrubT * (coords.length - 1))]
          : coords[coords.length - 1];
        if (scrubT >= 0) {
          fgCtx.beginPath();
          fgCtx.moveTo(activePt.x, chartT);
          fgCtx.lineTo(activePt.x, chartB);
          fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.22)' : 'rgba(0,0,0,0.16)';
          fgCtx.lineWidth = 1;
          fgCtx.stroke();
        }
        fgCtx.beginPath();
        fgCtx.arc(activePt.x, activePt.y, 7.5 * sc, 0, Math.PI * 2);
        fgCtx.fillStyle = up ? 'rgba(52,199,89,0.22)' : 'rgba(255,56,60,0.22)';
        fgCtx.fill();
        fgCtx.beginPath();
        fgCtx.arc(activePt.x, activePt.y, 4.2 * sc, 0, Math.PI * 2);
        fgCtx.fillStyle = '#ffffff';
        fgCtx.fill();
        fgCtx.beginPath();
        fgCtx.arc(activePt.x, activePt.y, 2.7 * sc, 0, Math.PI * 2);
        fgCtx.fillStyle = sigColor;
        fgCtx.fill();

        // Segmented timeframe track
        fgCtx.beginPath();
        fgCtx.roundRect(barL, barY - barH * 0.5, barW, barH, barH * 0.5);
        fgCtx.fillStyle = dark ? 'rgba(255,255,255,0.055)' : 'rgba(118,118,128,0.075)';
        fgCtx.fill();

        // Sculpted floating Liquid Glass pill thumb with tinted lower bevel reflection
        const pillW = (segW - 6 * sc) * stretch, pillH = barH - 6 * sc;
        const pLeft = lensX - pillW * 0.5, pTop = barY - pillH * 0.5;
        fgCtx.save();
        fgCtx.shadowColor = dark ? 'rgba(0,0,0,0.45)' : (up ? 'rgba(31,166,71,0.22)' : 'rgba(239,68,68,0.22)');
        fgCtx.shadowBlur = 12 * sc;
        fgCtx.shadowOffsetY = 4 * sc;
        fgCtx.beginPath();
        fgCtx.roundRect(pLeft, pTop, pillW, pillH, pillH * 0.5);
        const pillGrad = fgCtx.createLinearGradient(0, pTop, 0, pTop + pillH);
        pillGrad.addColorStop(0, dark ? 'rgba(255,255,255,0.18)' : 'rgba(255,255,255,0.96)');
        pillGrad.addColorStop(0.75, dark ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.88)');
        pillGrad.addColorStop(1, up ? (dark ? 'rgba(48,209,88,0.22)' : 'rgba(52,199,89,0.16)') : (dark ? 'rgba(255,66,69,0.22)' : 'rgba(255,56,60,0.16)'));
        fgCtx.fillStyle = pillGrad;
        fgCtx.fill();
        fgCtx.restore();

        fgCtx.beginPath();
        fgCtx.roundRect(pLeft + 0.5, pTop + 0.5, pillW - 1, pillH - 1, pillH * 0.5);
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.24)' : 'rgba(255,255,255,0.98)';
        fgCtx.lineWidth = 1.3;
        fgCtx.stroke();

        ranges.forEach((r, i) => {
          const rx = barL + segW * (i + 0.5);
          const focus = Math.max(0, 1 - Math.abs(i - tabPos) * 1.6);
          const isActive = focus > 0.5;
          fgCtx.fillStyle = isActive
            ? (dark ? '#ffffff' : '#111114')
            : (dark ? 'rgba(245,245,247,0.48)' : '#71717a');
          fgCtx.font = (isActive ? '700 ' : '600 ') + (12 * sc) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
          fgCtx.textAlign = 'center';
          fgCtx.textBaseline = 'middle';
          fgCtx.fillText(r.label, rx, barY + 0.5 * sc);
        });

        fgCtx.restore();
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
    summaryZh: '双层悬浮液态玻璃币种胶囊（USD ⇄ EUR/JPY/CNY），配有中央圆形光学互换镜与 180° 空间对调动效。',
    summaryEn: 'Twin stacked liquid-glass currency capsules (USD ⇄ EUR/JPY/CNY) with center circular optical swap lens & 180° flip.',
    tags: ['液态玻璃', '苹果风', 'WebGL2'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'amount', labelZh: '输入金额', labelEn: 'Amount', type: 'range', defaultValue: 100, min: 20, max: 2000, step: 10 },
      {
        key: 'pair',
        labelZh: '目标币种',
        labelEn: 'Target Pair',
        type: 'select',
        defaultValue: 'EUR',
        options: [
          { value: 'EUR', labelZh: '欧元 EUR', labelEn: 'EUR' },
          { value: 'JPY', labelZh: '日元 JPY', labelEn: 'JPY' },
          { value: 'CNY', labelZh: '人民币 CNY', labelEn: 'CNY' },
        ],
      },
      { key: 'refract', labelZh: '折射强度', labelEn: 'Refraction', type: 'range', defaultValue: 0.028, min: 0.012, max: 0.06, step: 0.002 },
    ],
    html: `<div class="lg-wrap"><canvas id="cv" class="lg-cv"></canvas><canvas id="fg" class="lg-fg"></canvas></div>`,
    css: `
      .lg-wrap { position: relative; width: 100%; height: 100%; overflow: hidden; }
      .lg-cv, .lg-fg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
      .lg-cv { cursor: pointer; touch-action: none; }
      .lg-fg { pointer-events: none; }
    `,
    js: `
      const canvas = document.getElementById('cv');
      const fg = document.getElementById('fg');
      const fgCtx = fg.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2500);

      const meta = {
        USD: { sym: '$', name: 'US Dollar', bgLight: '#dbeeff', bgDark: 'rgba(0,145,255,0.25)', col: '#0088ff', colDark: '#0091ff' },
        EUR: { sym: '€', name: 'Euro',      bgLight: '#e3e4ff', bgDark: 'rgba(109,124,255,0.28)',  col: '#6155f5', colDark: '#818cf8' },
        JPY: { sym: '¥', name: 'Japanese Yen', bgLight: '#ffedd5', bgDark: 'rgba(255,146,48,0.25)', col: '#ea580c', colDark: '#fb923c' },
        CNY: { sym: '¥', name: 'Chinese Yuan', bgLight: '#fee2e2', bgDark: 'rgba(255,66,69,0.25)',  col: '#e11d48', colDark: '#fb7185' },
      };
      const rates = { EUR: 0.924, JPY: 152.4, CNY: 7.24 };

      let flipped = false;
      const flipSpring = new FORMA.Spring(0, { stiffness: 240, damping: 22 });
      const amtSpring = new FORMA.Spring(100, { stiffness: 180, damping: 22 });
      let lastAuto = -0.95;

      canvas.addEventListener('pointerdown', () => {
        flipped = !flipped;
        flipSpring.set(flipped ? 1 : 0);
        idle.markInput();
      });
      window.addEventListener('resize', () => surface.resize());
      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt, elapsed }) => {
        surface.resize();
        const w = surface.width, h = surface.height, dpr = surface.dpr;
        if (fg.width !== canvas.width || fg.height !== canvas.height) {
          fg.width = canvas.width; fg.height = canvas.height;
        }
        const dark = FORMA.theme === 'dark';

        if (idle.idle && elapsed - lastAuto > 1.45) {
          lastAuto = elapsed;
          flipped = !flipped;
          flipSpring.set(flipped ? 1 : 0);
        }

        const f = flipSpring.step(dt);
        const pair = String(FORMA.params.pair || 'EUR');
        const rate = rates[pair] || 0.924;
        const targetAmt = Number(FORMA.params.amount) || 100;
        amtSpring.set(targetAmt);
        const baseAmt = amtSpring.step(dt);

        const sc = Math.min(w / 492, h / 312, 1.82);
        const cx = w * 0.5, cy = h * 0.5;
        const cardW = 344 * sc, rowH = 76 * sc, gap = 10 * sc;
        const slotTop = cy - (rowH + gap) * 0.5;
        const slotBot = cy + (rowH + gap) * 0.5;

        const floatShift = Math.sin(elapsed * 2.2) * 1.4 * sc;
        const usdY = FORMA.lerp(slotTop, slotBot, f) + floatShift;
        const pairY = FORMA.lerp(slotBot, slotTop, f) - floatShift;
        const swapPulse = Math.sin(FORMA.clamp(f, 0, 1) * Math.PI);
        const orbR = (23.5 + swapPulse * 3.2 + Math.sin(elapsed * 2.6) * 0.5) * sc;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#040406' : '#ffffff';
          ctx.fillRect(0, 0, bw, bh);

          // Tight studio light behind twin pills
          const g = ctx.createRadialGradient(cx, cy, 10 * sc, cx, cy, cardW * 0.52);
          g.addColorStop(0, dark ? 'rgba(0,145,255,0.18)' : 'rgba(59,130,246,0.09)');
          g.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, bw, bh);
        });

        surface.render(
          [
            { x: cx, y: usdY, w: cardW, h: rowH, r: rowH * 0.44, circle: false },
            { x: cx, y: pairY, w: cardW, h: rowH, r: rowH * 0.44, circle: false },
          ],
          {
            time: elapsed,
            dark,
            glassDark: false,
            smoothK: 0.001,
            bevelWidth: 0.034,
            refract: Number(FORMA.params.refract) || 0.028,
            dispersion: 0.0040,
            blurRadius: 2.2,
            tintAlpha: dark ? 0.20 : 0.76,
            accent: '#0088ff',
            glowColor: f > 0.5 ? '#6366f1' : '#3b82f6',
            glowStrength: 0.21 + swapPulse * 0.12,
          }
        );

        // Crisp foreground typography & badges
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        function drawRowContent(y, code, val, subRight, depthScale) {
          const m = meta[code] || meta.USD;
          const left = cx - cardW * 0.5;
          fgCtx.save();
          fgCtx.translate(cx, y);
          fgCtx.scale(depthScale, depthScale);
          fgCtx.translate(-cx, -y);

          // Crisp inner specular hairline rim on each glass capsule
          fgCtx.beginPath();
          fgCtx.roundRect(left + 0.75, y - rowH * 0.5 + 0.75, cardW - 1.5, rowH - 1.5, rowH * 0.435);
          fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.16)' : 'rgba(255,255,255,0.92)';
          fgCtx.lineWidth = 1.4;
          fgCtx.stroke();

          // Circular currency symbol badge
          const bx = left + 36 * sc;
          fgCtx.beginPath();
          fgCtx.arc(bx, y, 19.5 * sc, 0, Math.PI * 2);
          fgCtx.fillStyle = dark ? m.bgDark : m.bgLight;
          fgCtx.fill();
          fgCtx.fillStyle = dark ? m.colDark : m.col;
          fgCtx.font = '700 ' + (16 * sc) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
          fgCtx.textAlign = 'center';
          fgCtx.textBaseline = 'middle';
          fgCtx.fillText(m.sym, bx, y + 0.5 * sc);

          // Code + name
          fgCtx.textAlign = 'left';
          fgCtx.fillStyle = dark ? '#f5f5f7' : '#111114';
          fgCtx.font = '700 ' + (16.5 * sc) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
          fgCtx.fillText(code, left + 66 * sc, y - 9 * sc);
          fgCtx.fillStyle = dark ? '#8e8e93' : '#86868b';
          fgCtx.font = '500 ' + (11.5 * sc) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
          fgCtx.fillText(m.name, left + 66 * sc, y + 10.5 * sc);

          // Right-aligned tabular amount + subtitle
          const dec = code === 'JPY' ? 0 : 2;
          const formatted = val.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec });
          fgCtx.textAlign = 'right';
          fgCtx.fillStyle = dark ? '#f5f5f7' : '#111114';
          fgCtx.font = '700 ' + (23.5 * sc) + 'px "SF Pro Display", -apple-system, sans-serif';
          fgCtx.fillText(m.sym + formatted, left + cardW - 24 * sc, y - 8 * sc);
          fgCtx.fillStyle = dark ? '#8e8e93' : '#86868b';
          fgCtx.font = '500 ' + (11 * sc) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
          fgCtx.fillText(subRight, left + cardW - 24 * sc, y + 12 * sc);

          fgCtx.restore();
        }

        const usdScale = 1 + swapPulse * 0.025;
        const pairScale = 1 - swapPulse * 0.02;
        const rateStr = '1 USD = ' + (pair === 'JPY' ? rate.toFixed(1) : rate.toFixed(3)) + ' ' + pair;
        drawRowContent(pairY, pair, baseAmt * rate, rateStr, pairScale);
        drawRowContent(usdY, 'USD', baseAmt, f > 0.5 ? 'Converted' : 'You Send', usdScale);

        // Center circular sculpted glass swap orb overlapping capsule seam
        fgCtx.save();
        fgCtx.shadowColor = dark ? 'rgba(0,0,0,0.55)' : 'rgba(15,23,42,0.16)';
        fgCtx.shadowBlur = 16 * sc;
        fgCtx.shadowOffsetY = 5 * sc;
        fgCtx.beginPath();
        fgCtx.arc(cx, cy, orbR, 0, Math.PI * 2);
        const orbGrad = fgCtx.createLinearGradient(cx, cy - orbR, cx, cy + orbR);
        orbGrad.addColorStop(0, dark ? 'rgba(46,48,58,0.96)' : 'rgba(255,255,255,0.98)');
        orbGrad.addColorStop(1, dark ? 'rgba(28,30,38,0.94)' : 'rgba(241,245,251,0.95)');
        fgCtx.fillStyle = orbGrad;
        fgCtx.fill();
        fgCtx.restore();

        fgCtx.beginPath();
        fgCtx.arc(cx, cy, orbR - 0.8, 0, Math.PI * 2);
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.98)';
        fgCtx.lineWidth = 1.6;
        fgCtx.stroke();

        fgCtx.beginPath();
        fgCtx.arc(cx, cy, orbR, 0, Math.PI * 2);
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.07)';
        fgCtx.lineWidth = 1;
        fgCtx.stroke();

        fgCtx.save();
        fgCtx.translate(cx, cy);
        fgCtx.rotate(f * Math.PI);
        fgCtx.strokeStyle = dark ? '#0091ff' : '#0088ff';
        fgCtx.lineWidth = 2.1 * sc;
        fgCtx.lineCap = 'round';
        fgCtx.lineJoin = 'round';
        const s = sc;
        fgCtx.beginPath();
        fgCtx.moveTo(-4.2 * s, 6.5 * s); fgCtx.lineTo(-4.2 * s, -6.5 * s);
        fgCtx.moveTo(-7.8 * s, -3.0 * s); fgCtx.lineTo(-4.2 * s, -6.5 * s); fgCtx.lineTo(-0.6 * s, -3.0 * s);
        fgCtx.moveTo(4.2 * s, -6.5 * s); fgCtx.lineTo(4.2 * s, 6.5 * s);
        fgCtx.moveTo(0.6 * s, 3.0 * s); fgCtx.lineTo(4.2 * s, 6.5 * s); fgCtx.lineTo(7.8 * s, 3.0 * s);
        fgCtx.stroke();
        fgCtx.restore();

        fgCtx.restore();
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
    summaryZh: '悬浮圆形液态玻璃三环预算表盘搭配底部磁吸分类胶囊，分色光晕与圆环高亮随类别切换流畅跃迁。',
    summaryEn: 'Floating circular liquid-glass three-ring budget dial with sliding category pill & reactive category aura.',
    tags: ['液态玻璃', '苹果风', 'WebGL2'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'dining', labelZh: '餐饮占比', labelEn: 'Dining %', type: 'range', defaultValue: 80, min: 15, max: 100, step: 1, unit: '%' },
      { key: 'travel', labelZh: '出行占比', labelEn: 'Travel %', type: 'range', defaultValue: 80, min: 15, max: 100, step: 1, unit: '%' },
      { key: 'tech', labelZh: '数码占比', labelEn: 'Tech %', type: 'range', defaultValue: 58, min: 15, max: 100, step: 1, unit: '%' },
    ],
    html: `<div class="lg-wrap"><canvas id="cv" class="lg-cv"></canvas><canvas id="fg" class="lg-fg"></canvas></div>`,
    css: `
      .lg-wrap { position: relative; width: 100%; height: 100%; overflow: hidden; }
      .lg-cv, .lg-fg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
      .lg-cv { cursor: pointer; touch-action: none; }
      .lg-fg { pointer-events: none; }
    `,
    js: `
      const canvas = document.getElementById('cv');
      const fg = document.getElementById('fg');
      const fgCtx = fg.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2500);

      const cats = [
        { key: 'dining', name: 'Dining', budget: 600, color: '#ff8d28', colorDark: '#ff9230', rFrac: 0.81 },
        { key: 'travel', name: 'Travel', budget: 800, color: '#0088ff', colorDark: '#0091ff', rFrac: 0.695 },
        { key: 'tech',   name: 'Tech',   budget: 650, color: '#34c759', colorDark: '#30d158', rFrac: 0.58 },
      ];

      const cycleOrder = [1, 0, 2];
      let cyclePos = 0;
      let activeIdx = 1;
      const tabSpring = new FORMA.Spring(1, { stiffness: 250, damping: 23 });
      const spentSpring = new FORMA.Spring(640, { stiffness: 180, damping: 22 });
      const budgetSpring = new FORMA.Spring(800, { stiffness: 180, damping: 22 });
      const ringSprings = cats.map((c) => new FORMA.Spring(Number(FORMA.params[c.key]) || 70, { stiffness: 145, damping: 20 }));
      const hlSprings = cats.map((_, i) => new FORMA.Spring(i === 1 ? 1 : 0, { stiffness: 220, damping: 22 }));
      let lastAuto = -0.35;

      function getLayout(w, h) {
        const sc = Math.min(w / 505, h / 320, 1.78);
        const cx = w * 0.5, cy = h * 0.5;
        const dialR = 104 * sc;
        const dialY = cy - 28 * sc;
        const barW = 286 * sc, barH = 44 * sc;
        const barY = dialY + dialR + 34 * sc;
        return { sc, cx, cy, dialR, dialY, barW, barH, barY };
      }

      function selectCat(i) {
        activeIdx = FORMA.clamp(i, 0, cats.length - 1);
        tabSpring.set(activeIdx);
      }

      canvas.addEventListener('pointerdown', (e) => {
        const rect = canvas.getBoundingClientRect();
        const L = getLayout(rect.width, rect.height);
        const barL = L.cx - L.barW * 0.5;
        if (e.clientY - rect.top > L.dialY + L.dialR * 0.85) {
          const i = Math.floor(FORMA.clamp((e.clientX - rect.left - barL) / L.barW, 0, 0.999) * cats.length);
          selectCat(i);
        } else {
          selectCat((activeIdx + 1) % cats.length);
        }
        idle.markInput();
      });
      window.addEventListener('resize', () => surface.resize());
      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt, elapsed }) => {
        surface.resize();
        const w = surface.width, h = surface.height, dpr = surface.dpr;
        if (fg.width !== canvas.width || fg.height !== canvas.height) {
          fg.width = canvas.width; fg.height = canvas.height;
        }
        const dark = FORMA.theme === 'dark';

        if (idle.idle && elapsed - lastAuto > 1.35) {
          lastAuto = elapsed;
          cyclePos = (cyclePos + 1) % cycleOrder.length;
          selectCat(cycleOrder[cyclePos]);
        }

        const tabPos = tabSpring.step(dt);
        const activeCat = cats[activeIdx];
        const activePct = Number(FORMA.params[activeCat.key]) || 70;
        spentSpring.set((activePct / 100) * activeCat.budget);
        budgetSpring.set(activeCat.budget);
        const dispSpent = spentSpring.step(dt);
        const dispBudget = budgetSpring.step(dt);

        const L = getLayout(w, h);
        const { sc, cx, dialR, dialY, barW, barH, barY } = L;
        const barL = cx - barW * 0.5;
        const segW = barW / cats.length;
        const lensX = barL + segW * (tabPos + 0.5);

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#040406' : '#f4f5f9';
          ctx.fillRect(0, 0, bw, bh);

          // Tight luminous category halo hugging the circular dial
          const g = ctx.createRadialGradient(cx, dialY, dialR * 0.35, cx, dialY, dialR * 1.48);
          g.addColorStop(0, activeCat.color + (dark ? '2c' : '15'));
          g.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, bw, bh);

          // Bottom segmented pill track
          ctx.save();
          ctx.shadowColor = dark ? 'rgba(0,0,0,0.45)' : 'rgba(15,23,42,0.06)';
          ctx.shadowBlur = 14 * sc;
          ctx.shadowOffsetY = 5 * sc;
          ctx.beginPath();
          ctx.roundRect(barL, barY - barH * 0.5, barW, barH, barH * 0.5);
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.06)' : '#f0f1f6';
          ctx.fill();
          ctx.restore();
        });

        const stretch = 1 + Math.min(Math.abs(tabSpring.velocity) * 0.024, 0.20);
        surface.render(
          [
            { x: cx, y: dialY, r: dialR, circle: true },
            { x: lensX, y: barY, w: segW - 8 * sc, h: barH - 8 * sc, r: (barH - 8 * sc) * 0.5, stretchX: stretch, circle: false },
          ],
          {
            time: elapsed,
            dark,
            glassDark: false,
            smoothK: 0.001,
            bevelWidth: 0.032,
            refract: 0.026,
            dispersion: 0.0038,
            blurRadius: 2.0,
            tintAlpha: dark ? 0.22 : 0.78,
            accent: activeCat.color,
            glowColor: activeCat.color,
            glowStrength: 0.21,
          }
        );

        // Foreground concentric precision rings & crisp labels
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        // Crisp circular glass rim highlight
        fgCtx.beginPath();
        fgCtx.arc(cx, dialY, dialR - 0.8, 0, Math.PI * 2);
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.16)' : 'rgba(255,255,255,0.92)';
        fgCtx.lineWidth = 1.4;
        fgCtx.stroke();

        const breathe = Math.sin(elapsed * 2.2) * 1.1;
        cats.forEach((c, i) => {
          const targetPct = Number(FORMA.params[c.key]) || 60;
          ringSprings[i].set(targetPct + (i === activeIdx ? breathe : 0));
          hlSprings[i].set(i === activeIdx ? 1 : 0);
          const pct = FORMA.clamp(ringSprings[i].step(dt), 4, 100);
          const hl = hlSprings[i].step(dt);
          const r = dialR * c.rFrac;
          const lw = (8.0 + hl * 1.8) * sc;
          const col = dark ? c.colorDark : c.color;

          // Recessed track ring
          fgCtx.beginPath();
          fgCtx.arc(cx, dialY, r, 0, Math.PI * 2);
          fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.055)';
          fgCtx.lineWidth = lw;
          fgCtx.stroke();

          // Active arc
          const startA = -Math.PI * 0.5;
          const endA = startA + (pct / 100) * Math.PI * 2;
          fgCtx.save();
          if (hl > 0.15) {
            fgCtx.shadowColor = col;
            fgCtx.shadowBlur = 11 * sc * hl;
          }
          fgCtx.beginPath();
          fgCtx.arc(cx, dialY, r, startA, endA);
          fgCtx.strokeStyle = col;
          fgCtx.globalAlpha = 0.36 + hl * 0.64;
          fgCtx.lineWidth = lw;
          fgCtx.lineCap = 'round';
          fgCtx.stroke();
          fgCtx.restore();
        });

        // Center dial readout
        fgCtx.textAlign = 'center';
        fgCtx.textBaseline = 'middle';
        fgCtx.fillStyle = dark ? '#f5f5f7' : '#111114';
        fgCtx.font = '700 ' + (24.5 * sc) + 'px "SF Pro Display", -apple-system, sans-serif';
        fgCtx.fillText('$' + Math.round(dispSpent), cx, dialY - 12 * sc);

        fgCtx.fillStyle = dark ? '#8e8e93' : '#71717a';
        fgCtx.font = '500 ' + (11.5 * sc) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        fgCtx.fillText('/ $' + Math.round(dispBudget), cx, dialY + 8 * sc);

        const activeCol = dark ? activeCat.colorDark : activeCat.color;
        fgCtx.font = '600 ' + (12 * sc) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        const catW = fgCtx.measureText(activeCat.name).width;
        const dotX = cx - catW * 0.5 - 6 * sc;
        fgCtx.beginPath();
        fgCtx.arc(dotX, dialY + 25.5 * sc, 2.8 * sc, 0, Math.PI * 2);
        fgCtx.fillStyle = activeCol;
        fgCtx.fill();
        fgCtx.fillStyle = activeCol;
        fgCtx.textAlign = 'left';
        fgCtx.fillText(activeCat.name, dotX + 6 * sc, dialY + 26 * sc);

        // Bottom pill track hairline + sculpted floating pill rim
        fgCtx.beginPath();
        fgCtx.roundRect(barL, barY - barH * 0.5, barW, barH, barH * 0.5);
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.10)' : 'rgba(15,23,42,0.06)';
        fgCtx.lineWidth = 1;
        fgCtx.stroke();

        const thumbW = (segW - 8 * sc) * stretch, thumbH = barH - 8 * sc;
        fgCtx.save();
        fgCtx.shadowColor = dark ? 'rgba(0,0,0,0.45)' : activeCat.color + '2c';
        fgCtx.shadowBlur = 11 * sc;
        fgCtx.shadowOffsetY = 3.5 * sc;
        fgCtx.beginPath();
        fgCtx.roundRect(lensX - thumbW * 0.5, barY - thumbH * 0.5, thumbW, thumbH, thumbH * 0.5);
        fgCtx.fillStyle = dark ? 'rgba(255,255,255,0.13)' : 'rgba(255,255,255,0.88)';
        fgCtx.fill();
        fgCtx.restore();

        fgCtx.beginPath();
        fgCtx.roundRect(lensX - thumbW * 0.5 + 0.5, barY - thumbH * 0.5 + 0.5, thumbW - 1, thumbH - 1, thumbH * 0.5);
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.96)';
        fgCtx.lineWidth = 1.3;
        fgCtx.stroke();

        cats.forEach((c, i) => {
          const rx = barL + segW * (i + 0.5);
          const focus = Math.max(0, 1 - Math.abs(i - tabPos) * 1.6);
          const isActive = focus > 0.5;
          const col = dark ? c.colorDark : c.color;
          fgCtx.font = (isActive ? '700 ' : '500 ') + (12 * sc) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
          const tw = fgCtx.measureText(c.name).width;
          const totalW = tw + 11 * sc;
          const sx = rx - totalW * 0.5;
          fgCtx.beginPath();
          fgCtx.arc(sx + 3 * sc, barY, 3 * sc, 0, Math.PI * 2);
          fgCtx.fillStyle = col;
          fgCtx.fill();
          fgCtx.fillStyle = isActive ? (dark ? '#ffffff' : '#111114') : (dark ? '#8e8e93' : '#71717a');
          fgCtx.textAlign = 'left';
          fgCtx.textBaseline = 'middle';
          fgCtx.fillText(c.name, sx + 10 * sc, barY + 0.5 * sc);
        });

        fgCtx.restore();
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
    summaryZh: '极简 Apple Cash 液态玻璃步进卡片，配备机械垂直翻滚金额数字、圆玻步进键与黑曜石高光发送胶囊。',
    summaryEn: 'Minimalist Apple Cash liquid-glass card with vertical rolling odometer amount, frosted circular steppers & obsidian sheen send pill.',
    tags: ['液态玻璃', '苹果风', 'WebGL2', 'Apple Pay'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'step', labelZh: '步进面额', labelEn: 'Step Increment', type: 'range', defaultValue: 5, min: 1, max: 25, step: 1, unit: '$' },
      { key: 'refract', labelZh: '折射强度', labelEn: 'Refraction', type: 'range', defaultValue: 0.028, min: 0.012, max: 0.06, step: 0.002 },
      { key: 'accent', labelZh: '确认强调色', labelEn: 'Confirm Color', type: 'color', defaultValue: '#34c759' },
    ],
    html: `<div class="lg-wrap"><canvas id="cv" class="lg-cv"></canvas><canvas id="fg" class="lg-fg"></canvas></div>`,
    css: `
      .lg-wrap { position: relative; width: 100%; height: 100%; overflow: hidden; }
      .lg-cv, .lg-fg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
      .lg-cv { cursor: pointer; touch-action: none; }
      .lg-fg { pointer-events: none; }
    `,
    js: `
      const canvas = document.getElementById('cv');
      const fg = document.getElementById('fg');
      const fgCtx = fg.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2600);

      let amount = 50;
      let sent = false;
      const amtSpring = new FORMA.Spring(50, { stiffness: 170, damping: 21 });
      const minusScale = new FORMA.Spring(1, { stiffness: 360, damping: 18 });
      const plusScale = new FORMA.Spring(1, { stiffness: 360, damping: 18 });
      const sendSpring = new FORMA.Spring(0, { stiffness: 210, damping: 22 });
      let sheenT = -1;
      let lastAuto = -0.30;
      let autoPhase = 0;
      const autoSeq = [50, 25, 35, 50];

      function getLayout(w, h) {
        const sc = Math.min(w / 480, h / 302, 1.85);
        const cx = w * 0.5, cy = h * 0.5;
        const cardW = 316 * sc, cardH = 176 * sc;
        const stepY = cy - 7 * sc;
        const btnOff = 98 * sc, btnR = 21.5 * sc;
        const pillW = cardW - 44 * sc, pillH = 42 * sc;
        const pillY = cy + cardH * 0.5 - 34 * sc;
        return { sc, cx, cy, cardW, cardH, stepY, btnOff, btnR, pillW, pillH, pillY };
      }

      canvas.addEventListener('pointerdown', (e) => {
        const rect = canvas.getBoundingClientRect();
        const L = getLayout(rect.width, rect.height);
        const x = e.clientX - rect.left, y = e.clientY - rect.top;
        const step = Number(FORMA.params.step) || 5;
        idle.markInput();

        if (y > L.pillY - L.pillH * 0.6) {
          sent = !sent;
          sendSpring.set(sent ? 1 : 0);
          sheenT = 0;
        } else if (x < L.cx) {
          sent = false; sendSpring.set(0);
          amount = Math.max(5, amount - step);
          amtSpring.set(amount);
          minusScale.impulse(-3.2);
        } else {
          sent = false; sendSpring.set(0);
          amount = Math.min(995, amount + step);
          amtSpring.set(amount);
          plusScale.impulse(-3.2);
        }
      });
      window.addEventListener('resize', () => surface.resize());
      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt, elapsed }) => {
        surface.resize();
        const w = surface.width, h = surface.height, dpr = surface.dpr;
        if (fg.width !== canvas.width || fg.height !== canvas.height) {
          fg.width = canvas.width; fg.height = canvas.height;
        }
        const dark = FORMA.theme === 'dark';
        const confirmCol = String(FORMA.params.accent || '#34c759');

        if (idle.idle && elapsed - lastAuto > 1.35) {
          lastAuto = elapsed;
          autoPhase = (autoPhase + 1) % 6;
          if (autoPhase < autoSeq.length) {
            sent = false;
            sendSpring.set(0);
            const prev = amount;
            amount = autoSeq[autoPhase];
            amtSpring.set(amount);
            if (amount > prev) plusScale.impulse(-2.8);
            else if (amount < prev) minusScale.impulse(-2.8);
          } else if (autoPhase === 4) {
            sheenT = 0;
            sent = true;
            sendSpring.set(1);
          } else {
            sent = false;
            sendSpring.set(0);
            amount = 50;
            amtSpring.set(amount);
          }
        }

        if (sheenT >= 0) {
          sheenT += dt * 1.45;
          if (sheenT > 1.4) sheenT = -1;
        }

        const curAmt = Math.max(0, amtSpring.step(dt));
        const mSc = minusScale.step(dt);
        const pSc = plusScale.step(dt);
        const sM = sendSpring.step(dt);

        const L = getLayout(w, h);
        const { sc, cx, cy, cardW, cardH, stepY, btnOff, btnR, pillW, pillH, pillY } = L;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#040406' : '#f4f5f9';
          ctx.fillRect(0, 0, bw, bh);
        });

        surface.render(
          [
            { x: cx, y: cy, w: cardW, h: cardH, r: 28 * sc, circle: false },
            { x: cx - btnOff, y: stepY, r: btnR * FORMA.clamp(mSc, 0.85, 1.12), circle: true },
            { x: cx + btnOff, y: stepY, r: btnR * FORMA.clamp(pSc, 0.85, 1.12), circle: true },
          ],
          {
            time: elapsed,
            dark,
            glassDark: false,
            smoothK: 0.001,
            bevelWidth: 0.035,
            refract: Number(FORMA.params.refract) || 0.028,
            dispersion: 0.0040,
            blurRadius: 2.2,
            tintAlpha: dark ? 0.22 : 0.78,
            accent: sM > 0.5 ? confirmCol : '#64748b',
            glowColor: sM > 0.5 ? confirmCol : '#94a3b8',
            glowStrength: 0.22 + sM * 0.16,
          }
        );

        // Foreground crisp UI
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        const left = cx - cardW * 0.5;
        const top = cy - cardH * 0.5;

        // Crisp Liquid Glass outer inner-bevel highlight on card
        fgCtx.beginPath();
        fgCtx.roundRect(left + 0.75, top + 0.75, cardW - 1.5, cardH - 1.5, 27.5 * sc);
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.16)' : 'rgba(255,255,255,0.94)';
        fgCtx.lineWidth = 1.4;
        fgCtx.stroke();

        // Top Apple Cash badge + label (turns emerald green when Sent)
        const headY = top + 25 * sc;
        fgCtx.fillStyle = sM > 0.5 ? confirmCol : (dark ? '#f5f5f7' : '#18181b');
        fgCtx.beginPath();
        fgCtx.roundRect(cx - 45 * sc, headY - 6.5 * sc, 15.5 * sc, 12.5 * sc, 3 * sc);
        fgCtx.fill();
        fgCtx.fillStyle = sM > 0.5 ? '#ffffff' : (dark ? '#111114' : '#ffffff');
        fgCtx.font = '700 ' + (8 * sc) + 'px -apple-system, sans-serif';
        fgCtx.textAlign = 'center';
        fgCtx.textBaseline = 'middle';
        fgCtx.fillText('$', cx - 37.25 * sc, headY - 0.1 * sc);

        fgCtx.fillStyle = dark ? '#a1a1a6' : '#6e6e73';
        fgCtx.font = '600 ' + (11.5 * sc) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        fgCtx.textAlign = 'left';
        fgCtx.fillText('Apple Cash', cx - 24 * sc, headY);

        // Circular − / + sculpted Liquid Glass buttons
        [[-1, mSc], [1, pSc]].forEach(([dir, bs]) => {
          const bx = cx + dir * btnOff;
          const r = btnR * FORMA.clamp(bs, 0.85, 1.12);
          fgCtx.save();
          fgCtx.shadowColor = dark ? 'rgba(0,0,0,0.48)' : 'rgba(15,23,42,0.13)';
          fgCtx.shadowBlur = 12 * sc;
          fgCtx.shadowOffsetY = 4 * sc;
          fgCtx.beginPath();
          fgCtx.arc(bx, stepY, r, 0, Math.PI * 2);
          const bGrad = fgCtx.createLinearGradient(bx, stepY - r, bx, stepY + r);
          bGrad.addColorStop(0, dark ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.96)');
          bGrad.addColorStop(1, dark ? 'rgba(255,255,255,0.06)' : 'rgba(241,243,248,0.90)');
          fgCtx.fillStyle = bGrad;
          fgCtx.fill();
          fgCtx.restore();

          fgCtx.beginPath();
          fgCtx.arc(bx, stepY, r - 0.6, 0, Math.PI * 2);
          fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.18)' : 'rgba(255,255,255,0.96)';
          fgCtx.lineWidth = 1.4;
          fgCtx.stroke();

          fgCtx.beginPath();
          fgCtx.arc(bx, stepY, r, 0, Math.PI * 2);
          fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.06)';
          fgCtx.lineWidth = 1;
          fgCtx.stroke();

          fgCtx.strokeStyle = dark ? '#f5f5f7' : '#27272a';
          fgCtx.lineWidth = 2.15 * sc;
          fgCtx.lineCap = 'round';
          fgCtx.beginPath();
          fgCtx.moveTo(bx - 5.8 * sc, stepY); fgCtx.lineTo(bx + 5.8 * sc, stepY);
          if (dir > 0) {
            fgCtx.moveTo(bx, stepY - 5.8 * sc); fgCtx.lineTo(bx, stepY + 5.8 * sc);
          }
          fgCtx.stroke();
        });

        // Clean vertical mechanical odometer digits (smooth alpha feathering, zero slivers)
        const floorVal = Math.floor(curAmt);
        const frac = curAmt - floorVal;
        const s0 = String(floorVal);
        const s1 = String(floorVal + 1);
        const maxLen = Math.max(s0.length, s1.length);
        const p0 = s0.padStart(maxLen, ' ');
        const p1 = s1.padStart(maxLen, ' ');

        const digitW = 24 * sc;
        const clipH = 44 * sc;
        const reelStep = 50 * sc;
        const totalNumW = maxLen * digitW;
        const startNumX = cx - totalNumW * 0.5 + 8 * sc;

        // Bold muted $ prefix
        fgCtx.fillStyle = dark ? '#8e8e93' : '#6e6e73';
        fgCtx.font = '700 ' + (24 * sc) + 'px "SF Pro Display", -apple-system, sans-serif';
        fgCtx.textAlign = 'right';
        fgCtx.textBaseline = 'middle';
        fgCtx.fillText('$', startNumX - 3 * sc, stepY - 3 * sc);

        // Clipped digit reels
        fgCtx.save();
        fgCtx.beginPath();
        fgCtx.rect(startNumX - 4 * sc, stepY - clipH * 0.5, totalNumW + 8 * sc, clipH);
        fgCtx.clip();

        fgCtx.font = '700 ' + (42 * sc) + 'px "SF Pro Display", -apple-system, sans-serif';
        fgCtx.textAlign = 'center';
        fgCtx.textBaseline = 'middle';
        fgCtx.fillStyle = dark ? '#f5f5f7' : '#111114';

        for (let i = 0; i < maxLen; i++) {
          const dx = startNumX + (i + 0.5) * digitW;
          const c0 = p0[i], c1 = p1[i];
          if (c0 === c1 || frac < 0.005) {
            fgCtx.globalAlpha = 1;
            fgCtx.fillText(c0, dx, stepY + 1 * sc);
          } else if (frac > 0.995) {
            fgCtx.globalAlpha = 1;
            fgCtx.fillText(c1, dx, stepY + 1 * sc);
          } else {
            const off = frac * reelStep;
            const a0 = Math.max(0, 1 - frac * 1.45);
            const a1 = Math.max(0, (frac - 0.15) * 1.18);
            if (a0 > 0.01) {
              fgCtx.globalAlpha = a0;
              fgCtx.fillText(c0, dx, stepY + 1 * sc - off);
            }
            if (a1 > 0.01) {
              fgCtx.globalAlpha = a1;
              fgCtx.fillText(c1, dx, stepY + 1 * sc + reelStep - off);
            }
            fgCtx.globalAlpha = 1;
          }
        }
        fgCtx.restore();

        // Bottom Luminous Smoked Liquid-Glass Obsidian Action Pill
        const pL = cx - pillW * 0.5, pT = pillY - pillH * 0.5;
        fgCtx.save();
        fgCtx.shadowColor = sM > 0.5 ? (confirmCol + '55') : 'rgba(15,23,42,0.26)';
        fgCtx.shadowBlur = 16 * sc;
        fgCtx.shadowOffsetY = 6 * sc;
        fgCtx.beginPath();
        fgCtx.roundRect(pL, pT, pillW, pillH, pillH * 0.5);
        if (sM > 0.5) {
          const gBtn = fgCtx.createLinearGradient(0, pT, 0, pT + pillH);
          gBtn.addColorStop(0, '#34d366');
          gBtn.addColorStop(1, '#1fa647');
          fgCtx.fillStyle = gBtn;
        } else {
          // Deep smoked obsidian base with luminous liquid-glass horizontal light core
          const gBtn = fgCtx.createLinearGradient(pL, pT, pL + pillW, pT);
          gBtn.addColorStop(0, '#2a2c34');
          gBtn.addColorStop(0.22, '#5a5d68');
          gBtn.addColorStop(0.50, '#7c808c');
          gBtn.addColorStop(0.78, '#555863');
          gBtn.addColorStop(1, '#262830');
          fgCtx.fillStyle = gBtn;
        }
        fgCtx.fill();
        fgCtx.restore();

        // Layered smoked-glass bevel refraction & animated sheen sweep inside pill
        fgCtx.save();
        fgCtx.beginPath();
        fgCtx.roundRect(pL, pT, pillW, pillH, pillH * 0.5);
        fgCtx.clip();

        if (sM <= 0.5) {
          // Subtle dark outer smoked rim vignette + bright center liquid luminosity
          const vGrad = fgCtx.createLinearGradient(0, pT, 0, pT + pillH);
          vGrad.addColorStop(0, 'rgba(255,255,255,0.28)');
          vGrad.addColorStop(0.22, 'rgba(255,255,255,0.06)');
          vGrad.addColorStop(0.78, 'rgba(10,12,18,0.22)');
          vGrad.addColorStop(1, 'rgba(255,255,255,0.20)');
          fgCtx.fillStyle = vGrad;
          fgCtx.fillRect(pL, pT, pillW, pillH);

          // Soft luminous center dome glow behind "Send $50"
          const coreG = fgCtx.createRadialGradient(cx, pillY - 3 * sc, 6 * sc, cx, pillY, pillW * 0.44);
          coreG.addColorStop(0, 'rgba(255,255,255,0.32)');
          coreG.addColorStop(0.65, 'rgba(255,255,255,0.08)');
          coreG.addColorStop(1, 'rgba(0,0,0,0.24)');
          fgCtx.fillStyle = coreG;
          fgCtx.fillRect(pL, pT, pillW, pillH);
        }

        if (sheenT >= 0) {
          const sx = pL + (sheenT - 0.2) * pillW;
          const sg = fgCtx.createLinearGradient(sx - 55 * sc, pT, sx + 55 * sc, pT + pillH);
          sg.addColorStop(0, 'rgba(255,255,255,0)');
          sg.addColorStop(0.5, 'rgba(255,255,255,0.38)');
          sg.addColorStop(1, 'rgba(255,255,255,0)');
          fgCtx.fillStyle = sg;
          fgCtx.fillRect(pL, pT, pillW, pillH);
        }

        // Crisp inner bevel stroke
        fgCtx.beginPath();
        fgCtx.roundRect(pL + 1.5, pT + 1.5, pillW - 3, pillH - 3, (pillH - 3) * 0.5);
        fgCtx.strokeStyle = 'rgba(255,255,255,0.34)';
        fgCtx.lineWidth = 1.5;
        fgCtx.stroke();
        fgCtx.restore();

        // Outer frosted chrome halo ring around smoked obsidian pill
        fgCtx.beginPath();
        fgCtx.roundRect(pL - 1.5, pT - 1.5, pillW + 3, pillH + 3, (pillH + 3) * 0.5);
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.12)';
        fgCtx.lineWidth = 1.5;
        fgCtx.stroke();

        // Action pill label
        fgCtx.save();
        fgCtx.shadowColor = 'rgba(0,0,0,0.28)';
        fgCtx.shadowBlur = 4 * sc;
        fgCtx.fillStyle = '#ffffff';
        fgCtx.font = '600 ' + (14.5 * sc) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        fgCtx.textAlign = 'center';
        fgCtx.textBaseline = 'middle';
        fgCtx.fillText(sM > 0.5 ? '✓  Sent $' + Math.round(curAmt) : 'Send $' + Math.round(curAmt), cx, pillY + 0.5 * sc);
        fgCtx.restore();

        fgCtx.restore();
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
    summaryZh: '悬浮液态玻璃分段旗标栏（None / ! / !! / !!!）搭配底部旗标状态胶囊与分色漫射环境光晕。',
    summaryEn: 'Floating liquid-glass priority bar (None / ! / !! / !!!) paired with a live colored flag pill & reactive ambient aura.',
    tags: ['液态玻璃', '苹果风', 'WebGL2'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'refract', labelZh: '折射强度', labelEn: 'Refraction', type: 'range', defaultValue: 0.03, min: 0.012, max: 0.06, step: 0.002 },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Spring Stiffness', type: 'range', defaultValue: 290, min: 150, max: 460, step: 10 },
    ],
    html: `<div class="lg-wrap"><canvas id="cv" class="lg-cv"></canvas><canvas id="fg" class="lg-fg"></canvas></div>`,
    css: `
      .lg-wrap { position: relative; width: 100%; height: 100%; overflow: hidden; }
      .lg-cv, .lg-fg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
      .lg-cv { cursor: pointer; touch-action: none; }
      .lg-fg { pointer-events: none; }
    `,
    js: `
      const canvas = document.getElementById('cv');
      const fg = document.getElementById('fg');
      const fgCtx = fg.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2400);

      const opts = [
        { label: 'None', name: 'No Priority',     color: '#71717a', glow: '#94a3b8' },
        { label: '!',    name: 'Low Priority',    color: '#0088ff', glow: '#3b82f6' },
        { label: '!!',   name: 'Medium Priority', color: '#ff8d28', glow: '#f59e0b' },
        { label: '!!!',  name: 'High Priority',   color: '#ff383c', glow: '#ef4444' },
      ];
      const seq = [3, 1, 2, 0];
      let seqIdx = 0;
      let sel = 3;
      const posSpring = new FORMA.Spring(3, { stiffness: 290, damping: 22 });
      const badgePop = new FORMA.Spring(1, { stiffness: 320, damping: 18 });
      let lastAuto = -0.45;

      function getLayout(w, h) {
        const sc = Math.min(w / 500, h / 315, 1.80);
        const cx = w * 0.5, cy = h * 0.5;
        const barW = 368 * sc, barH = 68 * sc;
        const barY = cy - 28 * sc;
        const pillW = 194 * sc, pillH = 44 * sc;
        const pillY = barY + barH * 0.5 + 40 * sc;
        return { sc, cx, cy, barW, barH, barY, pillW, pillH, pillY };
      }

      function pickFromEvent(e) {
        const rect = canvas.getBoundingClientRect();
        const L = getLayout(rect.width, rect.height);
        const barL = L.cx - L.barW * 0.5;
        const idx = Math.floor(FORMA.clamp((e.clientX - rect.left - barL) / L.barW, 0, 0.999) * opts.length);
        if (idx !== sel) {
          sel = idx;
          posSpring.set(sel);
          badgePop.impulse(1.8);
        }
        idle.markInput();
      }

      canvas.addEventListener('pointerdown', pickFromEvent);
      canvas.addEventListener('pointermove', (e) => { if (e.buttons > 0) pickFromEvent(e); });
      window.addEventListener('resize', () => surface.resize());
      FORMA.onUpdate(({ params }) => {
        posSpring.stiffness = Number(params.stiffness) || 290;
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        surface.resize();
        const w = surface.width, h = surface.height, dpr = surface.dpr;
        if (fg.width !== canvas.width || fg.height !== canvas.height) {
          fg.width = canvas.width; fg.height = canvas.height;
        }
        const dark = FORMA.theme === 'dark';

        if (idle.idle && elapsed - lastAuto > 1.2) {
          lastAuto = elapsed;
          seqIdx = (seqIdx + 1) % seq.length;
          sel = seq[seqIdx];
          posSpring.set(sel);
          badgePop.impulse(1.6);
        }

        const p = posSpring.step(dt);
        const bPop = FORMA.clamp(badgePop.step(dt), 0.92, 1.12);
        const activeIdx = Math.round(FORMA.clamp(p, 0, 3));
        const active = opts[activeIdx];

        const L = getLayout(w, h);
        const { sc, cx, cy, barW, barH, barY, pillW, pillH, pillY } = L;
        const barL = cx - barW * 0.5;
        const segW = barW / opts.length;
        const lensX = barL + segW * (p + 0.5);

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#040406' : '#f5f6fa';
          ctx.fillRect(0, 0, bw, bh);

          // Soft airy reactive colored ambient aura behind the pills
          const g = ctx.createRadialGradient(cx, cy - 6 * sc, 16 * sc, cx, cy, barW * 0.60);
          g.addColorStop(0, active.glow + (dark ? '30' : '1a'));
          g.addColorStop(0.6, active.glow + (dark ? '12' : '08'));
          g.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, bw, bh);

          // Track container glass base
          ctx.save();
          ctx.shadowColor = dark ? 'rgba(0,0,0,0.46)' : 'rgba(15,23,42,0.08)';
          ctx.shadowBlur = 20 * sc;
          ctx.shadowOffsetY = 7 * sc;
          ctx.beginPath();
          ctx.roundRect(barL, barY - barH * 0.5, barW, barH, barH * 0.5);
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.07)' : 'rgba(255,255,255,0.74)';
          ctx.fill();
          ctx.restore();

          ctx.beginPath();
          ctx.roundRect(barL, barY - barH * 0.5, barW, barH, barH * 0.5);
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.15)' : 'rgba(255,255,255,0.96)';
          ctx.lineWidth = 1.4;
          ctx.stroke();
        });

        const stretch = 1 + Math.min(Math.abs(posSpring.velocity) * 0.024, 0.22);
        const thumbW = (segW - 14 * sc) * stretch;
        const thumbH = barH - 12 * sc;
        surface.render(
          [
            { x: lensX, y: barY, w: segW - 14 * sc, h: thumbH, r: thumbH * 0.5, stretchX: stretch, circle: false },
            { x: cx, y: pillY, w: pillW * bPop, h: pillH * bPop, r: pillH * 0.5 * bPop, circle: false },
          ],
          {
            time: elapsed,
            dark,
            glassDark: false,
            smoothK: 0.001,
            bevelWidth: 0.034,
            refract: Number(FORMA.params.refract) || 0.03,
            dispersion: 0.0044,
            blurRadius: 2.0,
            tintAlpha: dark ? 0.22 : 0.78,
            accent: active.color,
            glowColor: active.glow,
            glowStrength: 0.30,
          }
        );

        // Foreground sculpted rims, smooth-blended labels & bottom flag status pill content
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        // Sculpted floating glass thumb rim with active bottom reflection
        fgCtx.save();
        fgCtx.shadowColor = dark ? 'rgba(0,0,0,0.45)' : active.glow + '36';
        fgCtx.shadowBlur = 12 * sc;
        fgCtx.shadowOffsetY = 4 * sc;
        fgCtx.beginPath();
        fgCtx.roundRect(lensX - thumbW * 0.5, barY - thumbH * 0.5, thumbW, thumbH, thumbH * 0.5);
        const thG = fgCtx.createLinearGradient(0, barY - thumbH * 0.5, 0, barY + thumbH * 0.5);
        thG.addColorStop(0, dark ? 'rgba(255,255,255,0.18)' : 'rgba(255,255,255,0.95)');
        thG.addColorStop(0.76, dark ? 'rgba(255,255,255,0.11)' : 'rgba(255,255,255,0.88)');
        thG.addColorStop(1, active.glow + (dark ? '2c' : '1d'));
        fgCtx.fillStyle = thG;
        fgCtx.fill();
        fgCtx.restore();

        fgCtx.beginPath();
        fgCtx.roundRect(lensX - thumbW * 0.5 + 0.5, barY - thumbH * 0.5 + 0.5, thumbW - 1, thumbH - 1, thumbH * 0.5);
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.24)' : 'rgba(255,255,255,0.98)';
        fgCtx.lineWidth = 1.4;
        fgCtx.stroke();

        // All 4 option labels rendered smoothly at fixed slots (bold SF exclamation marks)
        opts.forEach((o, i) => {
          const ox = barL + segW * (i + 0.5);
          const focus = Math.max(0, 1 - Math.abs(i - p) * 1.6);
          const isAct = focus > 0.5;
          fgCtx.fillStyle = isAct
            ? o.color
            : (dark ? 'rgba(245,245,247,0.48)' : '#71717a');
          fgCtx.font = i === 0
            ? ((isAct ? '700 ' : '600 ') + (14.5 * sc) + 'px -apple-system, BlinkMacSystemFont, sans-serif')
            : ('700 ' + ((22.5 + focus * 2.0) * sc) + 'px -apple-system, BlinkMacSystemFont, sans-serif');
          fgCtx.textAlign = 'center';
          fgCtx.textBaseline = 'middle';
          fgCtx.fillText(o.label, ox, barY + 1 * sc);
        });

        // Crisp specular rim on bottom status pill
        const bpW = pillW * bPop, bpH = pillH * bPop;
        fgCtx.beginPath();
        fgCtx.roundRect(cx - bpW * 0.5 + 0.75, pillY - bpH * 0.5 + 0.75, bpW - 1.5, bpH - 1.5, bpH * 0.5);
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.20)' : 'rgba(255,255,255,0.96)';
        fgCtx.lineWidth = 1.4;
        fgCtx.stroke();

        // Bottom pill flag icon + priority name
        fgCtx.save();
        fgCtx.translate(cx, pillY);
        fgCtx.scale(bPop, bPop);
        fgCtx.font = '600 ' + (13.5 * sc) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        const tw = fgCtx.measureText(active.name).width;
        const totalW = tw + 22 * sc;
        const fx = -totalW * 0.5;

        // Crisp SF-style flag glyph
        fgCtx.strokeStyle = active.color;
        fgCtx.fillStyle = active.color;
        fgCtx.lineWidth = 1.8 * sc;
        fgCtx.lineCap = 'round';
        fgCtx.beginPath();
        fgCtx.moveTo(fx + 2 * sc, -6.5 * sc);
        fgCtx.lineTo(fx + 2 * sc, 7.2 * sc);
        fgCtx.stroke();

        fgCtx.beginPath();
        fgCtx.moveTo(fx + 2.5 * sc, -6.2 * sc);
        fgCtx.lineTo(fx + 12.5 * sc, -6.2 * sc);
        fgCtx.lineTo(fx + 10.5 * sc, -2.0 * sc);
        fgCtx.lineTo(fx + 12.5 * sc, 2.2 * sc);
        fgCtx.lineTo(fx + 2.5 * sc, 2.2 * sc);
        fgCtx.closePath();
        fgCtx.fill();

        fgCtx.fillStyle = dark ? '#f5f5f7' : '#18181b';
        fgCtx.textAlign = 'left';
        fgCtx.textBaseline = 'middle';
        fgCtx.fillText(active.name, fx + 20 * sc, 0.5 * sc);
        fgCtx.restore();

        fgCtx.restore();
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
    summaryZh: '悬浮磨砂托盘内的 2×2 液态玻璃标签气泡，支持多选切换、冰蓝折射激活态与圆形数量徽章。',
    summaryEn: '2×2 floating liquid-glass tag bubble cluster inside a frosted tray with ice-blue refractive selection & count badges.',
    tags: ['液态玻璃', '苹果风', 'WebGL2'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Spring Stiffness', type: 'range', defaultValue: 290, min: 150, max: 450, step: 10 },
      { key: 'accent', labelZh: '激活强调色', labelEn: 'Active Accent', type: 'color', defaultValue: '#0088ff' },
    ],
    html: `<div class="lg-wrap"><canvas id="cv" class="lg-cv"></canvas><canvas id="fg" class="lg-fg"></canvas></div>`,
    css: `
      .lg-wrap { position: relative; width: 100%; height: 100%; overflow: hidden; }
      .lg-cv, .lg-fg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
      .lg-cv { cursor: pointer; touch-action: none; }
      .lg-fg { pointer-events: none; }
    `,
    js: `
      const canvas = document.getElementById('cv');
      const fg = document.getElementById('fg');
      const fgCtx = fg.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2500);

      const tags = [
        { label: '#Design', count: 12, on: true,  wBase: 144, col: '#0088ff', colDark: '#60a5fa' },
        { label: '#Swift',  count: 8,  on: false, wBase: 122, col: '#cb30e0', colDark: '#c084fc' },
        { label: '#Optics', count: 15, on: false, wBase: 142, col: '#0088ff', colDark: '#0091ff' },
        { label: '#Audio',  count: 6,  on: false, wBase: 124, col: '#28cd41', colDark: '#4ade80' },
      ];

      const onSprings = tags.map((t) => new FORMA.Spring(t.on ? 1 : 0, { stiffness: 260, damping: 22 }));
      const popSprings = tags.map(() => new FORMA.Spring(1, { stiffness: 320, damping: 18 }));
      let lastAuto = -0.35;
      let autoStep = 0;
      const autoSeq = [2, 1, 3, 2, 1, 3];

      function getPillRects(w, h, onVals) {
        const sc = Math.min(w / 515, h / 325, 1.76);
        const cx = w * 0.5, cy = h * 0.5;
        const pH = 46 * sc;
        const gapX = 12 * sc, gapY = 12 * sc;
        const trayW = 342 * sc, trayH = 136 * sc;
        const v = onVals || tags.map((t) => (t.on ? 1 : 0));

        const w0 = (tags[0].wBase + v[0] * 16) * sc;
        const w1 = (tags[1].wBase + v[1] * 16) * sc;
        const row0W = w0 + gapX + w1;
        const row0L = cx - row0W * 0.5;
        const row0Y = cy - (pH + gapY) * 0.5;

        const w2 = (tags[2].wBase + v[2] * 16) * sc;
        const w3 = (tags[3].wBase + v[3] * 16) * sc;
        const row1W = w2 + gapX + w3;
        const row1L = cx - row1W * 0.5;
        const row1Y = cy + (pH + gapY) * 0.5;

        const pills = [
          { x: row0L + w0 * 0.5, y: row0Y, w: w0, h: pH },
          { x: row0L + w0 + gapX + w1 * 0.5, y: row0Y, w: w1, h: pH },
          { x: row1L + w2 * 0.5, y: row1Y, w: w2, h: pH },
          { x: row1L + w2 + gapX + w3 * 0.5, y: row1Y, w: w3, h: pH },
        ];
        return { sc, cx, cy, trayW, trayH, pills };
      }

      function toggleTag(i) {
        tags[i].on = !tags[i].on;
        onSprings[i].set(tags[i].on ? 1 : 0);
        popSprings[i].impulse(tags[i].on ? 2.4 : -1.8);
      }

      canvas.addEventListener('pointerdown', (e) => {
        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left, y = e.clientY - rect.top;
        const L = getPillRects(rect.width, rect.height);
        for (let i = 0; i < L.pills.length; i++) {
          const p = L.pills[i];
          if (Math.abs(x - p.x) <= p.w * 0.52 && Math.abs(y - p.y) <= p.h * 0.55) {
            toggleTag(i);
            idle.markInput();
            return;
          }
        }
      });
      window.addEventListener('resize', () => surface.resize());
      FORMA.onUpdate(({ params }) => {
        const k = Number(params.stiffness) || 290;
        popSprings.forEach((s) => { s.stiffness = k; });
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        surface.resize();
        const w = surface.width, h = surface.height, dpr = surface.dpr;
        if (fg.width !== canvas.width || fg.height !== canvas.height) {
          fg.width = canvas.width; fg.height = canvas.height;
        }
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#0088ff');

        if (idle.idle && elapsed - lastAuto > 1.1) {
          lastAuto = elapsed;
          toggleTag(autoSeq[autoStep % autoSeq.length]);
          autoStep++;
        }

        const onVals = onSprings.map((s) => FORMA.clamp(s.step(dt), 0, 1));
        const popVals = popSprings.map((s) => FORMA.clamp(s.step(dt), 0.88, 1.14));
        const L = getPillRects(w, h, onVals);
        const { sc, cx, cy, trayW, trayH, pills } = L;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#040406' : '#ffffff';
          ctx.fillRect(0, 0, bw, bh);

          // Airy frosted tray shell behind the 2x2 glass tag cluster
          ctx.save();
          ctx.shadowColor = dark ? 'rgba(0,0,0,0.45)' : 'rgba(15,23,42,0.05)';
          ctx.shadowBlur = 18 * sc;
          ctx.shadowOffsetY = 6 * sc;
          ctx.beginPath();
          ctx.roundRect(cx - trayW * 0.5, cy - trayH * 0.5, trayW, trayH, 26 * sc);
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.045)' : '#f5f6fa';
          ctx.fill();
          ctx.restore();

          ctx.beginPath();
          ctx.roundRect(cx - trayW * 0.5, cy - trayH * 0.5, trayW, trayH, 26 * sc);
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.055)';
          ctx.lineWidth = 1;
          ctx.stroke();

          // Tight local signature color glow directly beneath each selected pill
          pills.forEach((p, i) => {
            if (onVals[i] <= 0.02) return;
            const tCol = i === 0 ? accent : tags[i].col;
            const g = ctx.createRadialGradient(p.x, p.y, 4 * sc, p.x, p.y, p.w * 0.50);
            g.addColorStop(0, tCol + (dark ? '38' : '1a'));
            g.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.save();
            ctx.globalAlpha = onVals[i];
            ctx.fillStyle = g;
            ctx.fillRect(p.x - p.w, p.y - p.h * 1.2, p.w * 2, p.h * 2.4);
            ctx.restore();
          });
        });

        const lenses = pills.map((p, i) => {
          const floatY = Math.sin(elapsed * 2.0 + i * 1.15) * 1.5 * sc;
          return {
            x: p.x,
            y: p.y + floatY,
            w: p.w * popVals[i],
            h: p.h * popVals[i],
            r: (p.h * popVals[i]) * 0.5,
            circle: false,
          };
        });

        surface.render(lenses, {
          time: elapsed,
          dark,
          glassDark: false,
          smoothK: 0.002,
          bevelWidth: 0.032,
          refract: 0.026,
          dispersion: 0.0036,
          blurRadius: 1.8,
          tintAlpha: dark ? 0.22 : 0.82,
          accent,
          glowColor: accent,
          glowStrength: 0.14,
        });

        // Foreground active icy tint, crisp glass rims, checkmarks, labels & count badges
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        pills.forEach((p, i) => {
          const onT = onVals[i];
          const scP = popVals[i];
          const floatY = Math.sin(elapsed * 2.0 + i * 1.15) * 1.5 * sc;
          const pw = p.w * scP, ph = p.h * scP;
          const px = p.x, py = p.y + floatY;
          const tCol = i === 0 ? accent : tags[i].col;
          const tColDark = tags[i].colDark;

          // Clean white glass rim on every pill
          fgCtx.beginPath();
          fgCtx.roundRect(px - pw * 0.5 + 0.5, py - ph * 0.5 + 0.5, pw - 1, ph - 1, ph * 0.5);
          fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.16)' : 'rgba(255,255,255,0.95)';
          fgCtx.lineWidth = 1.3;
          fgCtx.stroke();

          // Active signature glass fill wash & rim
          if (onT > 0.02) {
            fgCtx.save();
            fgCtx.globalAlpha = onT;
            fgCtx.beginPath();
            fgCtx.roundRect(px - pw * 0.5, py - ph * 0.5, pw, ph, ph * 0.5);
            fgCtx.fillStyle = tCol + (dark ? '34' : '1c');
            fgCtx.fill();
            fgCtx.strokeStyle = tCol + (dark ? '85' : '50');
            fgCtx.lineWidth = 1.2 * sc;
            fgCtx.stroke();
            fgCtx.restore();
          }

          const leftEdge = px - pw * 0.5;
          const checkSlot = onT * 20 * sc;

          // Colored circular checkmark icon when selected
          if (onT > 0.05) {
            const cxDot = leftEdge + 20 * sc;
            fgCtx.save();
            fgCtx.globalAlpha = onT;
            fgCtx.translate(cxDot, py);
            fgCtx.scale(onT, onT);
            fgCtx.beginPath();
            fgCtx.arc(0, 0, 8 * sc, 0, Math.PI * 2);
            fgCtx.fillStyle = tCol;
            fgCtx.fill();

            fgCtx.strokeStyle = '#ffffff';
            fgCtx.lineWidth = 1.8 * sc;
            fgCtx.lineCap = 'round';
            fgCtx.lineJoin = 'round';
            fgCtx.beginPath();
            fgCtx.moveTo(-3.2 * sc, 0.2 * sc);
            fgCtx.lineTo(-0.8 * sc, 2.8 * sc);
            fgCtx.lineTo(3.6 * sc, -2.5 * sc);
            fgCtx.stroke();
            fgCtx.restore();
          }

          // Tag text
          fgCtx.textAlign = 'left';
          fgCtx.textBaseline = 'middle';
          fgCtx.font = '600 ' + (13.5 * sc) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
          fgCtx.fillStyle = onT > 0.5
            ? (dark ? tColDark : tCol)
            : (dark ? '#e5e5ea' : '#27272a');
          fgCtx.fillText(tags[i].label, leftEdge + 16 * sc + checkSlot, py + 0.5 * sc);

          // Right-side tiny count pill
          const cntX = px + pw * 0.5 - 20 * sc;
          fgCtx.beginPath();
          fgCtx.arc(cntX, py, 11 * sc, 0, Math.PI * 2);
          fgCtx.fillStyle = onT > 0.5
            ? (tCol + (dark ? '38' : '24'))
            : (dark ? 'rgba(255,255,255,0.09)' : 'rgba(15,23,42,0.06)');
          fgCtx.fill();
          fgCtx.fillStyle = onT > 0.5
            ? (dark ? tColDark : tCol)
            : (dark ? '#a1a1a6' : '#71717a');
          fgCtx.font = '700 ' + (10 * sc) + 'px "SF Mono", ui-monospace, monospace';
          fgCtx.textAlign = 'center';
          fgCtx.fillText(String(tags[i].count), cntX, py + 0.5 * sc);
        });

        fgCtx.restore();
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
    summaryZh: '悬浮液态玻璃倍速读数胶囊搭配底部五档磁吸刻度轨道（0.75×–2.0×）与 WebGL2 凸面光学放大滑块。',
    summaryEn: 'Floating speed badge pill paired with a 5-detent magnetic tick rail (0.75×–2.0×) and WebGL2 magnifying glass lens.',
    tags: ['液态玻璃', '苹果风', 'WebGL2', '光学透镜'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'refract', labelZh: '透镜放大折射', labelEn: 'Lens Refraction', type: 'range', defaultValue: 0.036, min: 0.015, max: 0.07, step: 0.002 },
      { key: 'dispersion', labelZh: '色散强度', labelEn: 'Dispersion', type: 'range', defaultValue: 0.005, min: 0.001, max: 0.014, step: 0.001 },
    ],
    html: `<div class="lg-wrap"><canvas id="cv" class="lg-cv"></canvas><canvas id="fg" class="lg-fg"></canvas></div>`,
    css: `
      .lg-wrap { position: relative; width: 100%; height: 100%; overflow: hidden; }
      .lg-cv, .lg-fg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
      .lg-cv { cursor: ew-resize; touch-action: none; }
      .lg-fg { pointer-events: none; }
    `,
    js: `
      const canvas = document.getElementById('cv');
      const fg = document.getElementById('fg');
      const fgCtx = fg.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2400);

      const detents = [
        { val: 0.75, label: '0.75×', color: '#0088ff', glow: '#0091ff' },
        { val: 1.0,  label: '1.0×',  color: '#0088ff', glow: '#3b82f6' },
        { val: 1.25, label: '1.25×', color: '#4f46e5', glow: '#6366f1' },
        { val: 1.5,  label: '1.5×',  color: '#7c3aed', glow: '#8b5cf6' },
        { val: 2.0,  label: '2.0×',  color: '#c026d3', glow: '#d946ef' },
      ];
      const seq = [3, 4, 1, 2, 0];
      let seqPos = 0;
      let sel = 3;
      const idxSpring = new FORMA.Spring(3, { stiffness: 250, damping: 23 });
      let dragging = false;
      let lastAuto = -0.30;

      function getLayout(w, h) {
        const sc = Math.min(w / 515, h / 325, 1.76);
        const cx = w * 0.5, cy = h * 0.5;
        const badgeW = 166 * sc, badgeH = 42 * sc;
        const badgeY = cy - 44 * sc;
        const barW = 374 * sc, barH = 66 * sc;
        const barY = cy + 26 * sc;
        return { sc, cx, cy, badgeW, badgeH, badgeY, barW, barH, barY };
      }

      function pickFromX(clientX) {
        const rect = canvas.getBoundingClientRect();
        const L = getLayout(rect.width, rect.height);
        const barL = L.cx - L.barW * 0.5 + 28 * L.sc;
        const span = L.barW - 56 * L.sc;
        const t = FORMA.clamp((clientX - rect.left - barL) / span, 0, 1);
        sel = Math.round(t * (detents.length - 1));
        idxSpring.set(sel);
        idle.markInput();
      }

      canvas.addEventListener('pointerdown', (e) => {
        dragging = true;
        canvas.setPointerCapture(e.pointerId);
        pickFromX(e.clientX);
      });
      canvas.addEventListener('pointermove', (e) => { if (dragging) pickFromX(e.clientX); });
      window.addEventListener('pointerup', () => { dragging = false; });
      window.addEventListener('resize', () => surface.resize());
      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt, elapsed }) => {
        surface.resize();
        const w = surface.width, h = surface.height, dpr = surface.dpr;
        if (fg.width !== canvas.width || fg.height !== canvas.height) {
          fg.width = canvas.width; fg.height = canvas.height;
        }
        const dark = FORMA.theme === 'dark';

        if (idle.idle && !dragging && elapsed - lastAuto > 1.2) {
          lastAuto = elapsed;
          seqPos = (seqPos + 1) % seq.length;
          sel = seq[seqPos];
          idxSpring.set(sel);
        }

        const idx = idxSpring.step(dt);
        const activeIdx = Math.round(FORMA.clamp(idx, 0, detents.length - 1));
        const active = detents[activeIdx];

        const L = getLayout(w, h);
        const { sc, cx, badgeW, badgeH, badgeY, barW, barH, barY } = L;
        const barL = cx - barW * 0.5;
        const padX = 36 * sc;
        const span = barW - padX * 2;
        const xFor = (i) => barL + padX + (i / (detents.length - 1)) * span;
        const lensX = barL + padX + (idx / (detents.length - 1)) * span;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#040406' : '#f5f6fa';
          ctx.fillRect(0, 0, bw, bh);

          // Tight luminous color aura hugging track & pill
          const g = ctx.createRadialGradient(cx, barY - 12 * sc, 12 * sc, cx, barY, barW * 0.50);
          g.addColorStop(0, active.glow + (dark ? '30' : '16'));
          g.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, bw, bh);

          // Bottom ruler glass track
          ctx.save();
          ctx.shadowColor = dark ? 'rgba(0,0,0,0.48)' : 'rgba(15,23,42,0.08)';
          ctx.shadowBlur = 20 * sc;
          ctx.shadowOffsetY = 7 * sc;
          ctx.beginPath();
          ctx.roundRect(barL, barY - barH * 0.5, barW, barH, barH * 0.5);
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.065)' : 'rgba(255,255,255,0.80)';
          ctx.fill();
          ctx.restore();

          ctx.beginPath();
          ctx.roundRect(barL, barY - barH * 0.5, barW, barH, barH * 0.5);
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.96)';
          ctx.lineWidth = 1.4;
          ctx.stroke();

          // Precision tick marks along lower half of track (optically refracted by lens!)
          const totalTicks = 24;
          for (let t = 0; t <= totalTicks; t++) {
            const tx = barL + padX + (t / totalTicks) * span;
            const isMajor = t % 6 === 0;
            const th = (isMajor ? 10 : 5) * sc;
            ctx.fillStyle = isMajor
              ? (dark ? 'rgba(255,255,255,0.34)' : 'rgba(15,23,42,0.28)')
              : (dark ? 'rgba(255,255,255,0.16)' : 'rgba(15,23,42,0.14)');
            ctx.fillRect(tx - 0.75 * sc, barY + barH * 0.5 - th - 6 * sc, 1.5 * sc, th);
          }
        });

        const stretch = 1 + Math.min(Math.abs(idxSpring.velocity) * 0.025, 0.20);
        const thumbW = 78 * sc * stretch, thumbH = barH - 8 * sc;
        surface.render(
          [
            { x: cx, y: badgeY, w: badgeW, h: badgeH, r: badgeH * 0.5, circle: false },
            { x: lensX, y: barY, w: 78 * sc, h: thumbH, r: thumbH * 0.5, stretchX: stretch, circle: false },
          ],
          {
            time: elapsed,
            dark,
            glassDark: false,
            smoothK: 0.001,
            bevelWidth: 0.034,
            refract: Number(FORMA.params.refract) || 0.036,
            dispersion: Number(FORMA.params.dispersion) || 0.005,
            blurRadius: 1.8,
            tintAlpha: dark ? 0.20 : 0.76,
            accent: active.color,
            glowColor: active.glow,
            glowStrength: 0.24,
          }
        );

        // Foreground top badge content + sculpted glass rims + smooth-blended speed labels
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        // Crisp white specular rim on top speed badge pill
        fgCtx.beginPath();
        fgCtx.roundRect(cx - badgeW * 0.5 + 0.75, badgeY - badgeH * 0.5 + 0.75, badgeW - 1.5, badgeH - 1.5, badgeH * 0.5);
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.20)' : 'rgba(255,255,255,0.96)';
        fgCtx.lineWidth = 1.4;
        fgCtx.stroke();

        // Sculpted floating glass thumb rim with active bottom reflection
        fgCtx.save();
        fgCtx.shadowColor = dark ? 'rgba(0,0,0,0.45)' : active.glow + '34';
        fgCtx.shadowBlur = 12 * sc;
        fgCtx.shadowOffsetY = 4 * sc;
        fgCtx.beginPath();
        fgCtx.roundRect(lensX - thumbW * 0.5, barY - thumbH * 0.5, thumbW, thumbH, thumbH * 0.5);
        const thG = fgCtx.createLinearGradient(0, barY - thumbH * 0.5, 0, barY + thumbH * 0.5);
        thG.addColorStop(0, dark ? 'rgba(255,255,255,0.18)' : 'rgba(255,255,255,0.94)');
        thG.addColorStop(0.75, dark ? 'rgba(255,255,255,0.11)' : 'rgba(255,255,255,0.86)');
        thG.addColorStop(1, active.glow + (dark ? '2c' : '1d'));
        fgCtx.fillStyle = thG;
        fgCtx.fill();
        fgCtx.restore();

        fgCtx.beginPath();
        fgCtx.roundRect(lensX - thumbW * 0.5 + 0.5, barY - thumbH * 0.5 + 0.5, thumbW - 1, thumbH - 1, thumbH * 0.5);
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.24)' : 'rgba(255,255,255,0.98)';
        fgCtx.lineWidth = 1.4;
        fgCtx.stroke();

        // Mini live equalizer bars inside top pill pulsing at active playback speed
        const eqStartX = cx - 52 * sc;
        const speedRate = active.val * 5.2;
        for (let b = 0; b < 4; b++) {
          const bh = (5 + Math.abs(Math.sin(elapsed * speedRate + b * 1.1)) * 9) * sc;
          fgCtx.fillStyle = active.color;
          fgCtx.beginPath();
          fgCtx.roundRect(eqStartX + b * 4.6 * sc, badgeY - bh * 0.5, 2.5 * sc, bh, 1.5 * sc);
          fgCtx.fill();
        }

        // Bold speed figure + subtle 'Speed' caption
        fgCtx.textAlign = 'left';
        fgCtx.textBaseline = 'middle';
        fgCtx.fillStyle = dark ? '#f5f5f7' : '#111114';
        fgCtx.font = '700 ' + (14.5 * sc) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        fgCtx.fillText(active.label, eqStartX + 24 * sc, badgeY + 0.5 * sc);
        const lw = fgCtx.measureText(active.label).width;
        fgCtx.fillStyle = dark ? '#8e8e93' : '#71717a';
        fgCtx.font = '500 ' + (12 * sc) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        fgCtx.fillText('Speed', eqStartX + 24 * sc + lw + 6 * sc, badgeY + 0.5 * sc);

        // Smoothly blended speed labels in fixed slots (zero ghosting during slide)
        detents.forEach((d, i) => {
          const dx = xFor(i);
          const focus = Math.max(0, 1 - Math.abs(i - idx) * 1.6);
          const isAct = focus > 0.5;
          fgCtx.fillStyle = isAct
            ? (dark ? d.glow : d.color)
            : (dark ? 'rgba(245,245,247,0.48)' : '#71717a');
          fgCtx.font = (isAct ? '700 ' : '600 ') + ((12.2 + focus * 2.4) * sc) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
          fgCtx.textAlign = 'center';
          fgCtx.textBaseline = 'middle';
          fgCtx.fillText(d.label, dx, barY - (3.5 - focus * 1.5) * sc);
        });

        fgCtx.restore();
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
    summaryZh: '蓝橙渐变高清晰音频波形搭配左右 WebGL2 光学折射双柄滑块与顶部悬浮裁切时长胶囊。',
    summaryEn: 'Blue-to-amber audio waveform with draggable WebGL2 optical refractive bracket handles & floating range pill.',
    tags: ['液态玻璃', '苹果风', 'WebGL2', '双柄滑块'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'bars', labelZh: '波形密度', labelEn: 'Bar Density', type: 'range', defaultValue: 46, min: 28, max: 64, step: 2 },
      { key: 'refract', labelZh: '双柄折射', labelEn: 'Handle Refraction', type: 'range', defaultValue: 0.038, min: 0.015, max: 0.07, step: 0.002 },
    ],
    html: `<div class="lg-wrap"><canvas id="cv" class="lg-cv"></canvas><canvas id="fg" class="lg-fg"></canvas></div>`,
    css: `
      .lg-wrap { position: relative; width: 100%; height: 100%; overflow: hidden; }
      .lg-cv, .lg-fg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
      .lg-cv { cursor: ew-resize; touch-action: none; }
      .lg-fg { pointer-events: none; }
    `,
    js: `
      const canvas = document.getElementById('cv');
      const fg = document.getElementById('fg');
      const fgCtx = fg.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2500);

      const totalSec = 24;
      const leftSpring = new FORMA.Spring(4 / 24, { stiffness: 240, damping: 24 });
      const rightSpring = new FORMA.Spring(18 / 24, { stiffness: 240, damping: 24 });
      let dragMode = null;
      let playPos = 0.45;
      let lastAuto = -0.45;
      let autoIdx = 0;
      const presets = [[4/24, 18/24], [2/24, 22/24], [4/24, 20/24], [6/24, 19/24]];

      function fmtMMSS(sec) {
        const s = Math.max(0, Math.round(sec));
        return '0:' + String(s).padStart(2, '0');
      }

      function getLayout(w, h) {
        const sc = Math.min(w / 495, h / 312, 1.82);
        const cx = w * 0.5, cy = h * 0.5;
        const pillW = 172 * sc, pillH = 44 * sc;
        const pillY = cy - 94 * sc;
        const cardW = 418 * sc, cardH = 152 * sc;
        const cardY = cy + 28 * sc;
        const waveL = cx - cardW * 0.5 + 26 * sc;
        const waveR = cx + cardW * 0.5 - 26 * sc;
        const waveY = cardY - 7 * sc;
        const waveH = 88 * sc;
        return { sc, cx, cy, pillW, pillH, pillY, cardW, cardH, cardY, waveL, waveR, waveY, waveH };
      }

      canvas.addEventListener('pointerdown', (e) => {
        const rect = canvas.getBoundingClientRect();
        const L = getLayout(rect.width, rect.height);
        const t = FORMA.clamp((e.clientX - rect.left - L.waveL) / (L.waveR - L.waveL), 0.04, 0.96);
        const dL = Math.abs(t - leftSpring.value);
        const dR = Math.abs(t - rightSpring.value);
        dragMode = dL < dR ? 'left' : 'right';
        canvas.setPointerCapture(e.pointerId);
        idle.markInput();
      });
      canvas.addEventListener('pointermove', (e) => {
        if (!dragMode) return;
        const rect = canvas.getBoundingClientRect();
        const L = getLayout(rect.width, rect.height);
        const t = FORMA.clamp((e.clientX - rect.left - L.waveL) / (L.waveR - L.waveL), 0.04, 0.96);
        if (dragMode === 'left') leftSpring.set(Math.min(t, rightSpring.target - 0.16));
        else rightSpring.set(Math.max(t, leftSpring.target + 0.16));
        idle.markInput();
      });
      window.addEventListener('pointerup', () => { dragMode = null; });
      window.addEventListener('resize', () => surface.resize());
      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt, elapsed }) => {
        surface.resize();
        const w = surface.width, h = surface.height, dpr = surface.dpr;
        if (fg.width !== canvas.width || fg.height !== canvas.height) {
          fg.width = canvas.width; fg.height = canvas.height;
        }
        const dark = FORMA.theme === 'dark';

        if (idle.idle && !dragMode && elapsed - lastAuto > 1.2) {
          lastAuto = elapsed;
          autoIdx = (autoIdx + 1) % presets.length;
          leftSpring.set(presets[autoIdx][0]);
          rightSpring.set(presets[autoIdx][1]);
        }

        const l = leftSpring.step(dt);
        const r = rightSpring.step(dt);
        playPos += dt * 0.18;
        if (playPos < l || playPos > r) playPos = l;

        const L = getLayout(w, h);
        const { sc, cx, pillW, pillH, pillY, cardW, cardH, cardY, waveL, waveR, waveY, waveH } = L;
        const waveW = waveR - waveL;
        const lx = waveL + l * waveW;
        const rx = waveL + r * waveW;
        const px = waveL + playPos * waveW;
        const bars = Math.round(Number(FORMA.params.bars) || 46);

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#040406' : '#ffffff';
          ctx.fillRect(0, 0, bw, bh);

          // Tight dual-tone ambient aura (blue left, amber right)
          const gL = ctx.createRadialGradient(lx, cardY, 8 * sc, lx, cardY, 118 * sc);
          gL.addColorStop(0, dark ? 'rgba(0,145,255,0.20)' : 'rgba(0,136,255,0.09)');
          gL.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = gL;
          ctx.fillRect(0, 0, bw, bh);

          const gR = ctx.createRadialGradient(rx, cardY, 8 * sc, rx, cardY, 118 * sc);
          gR.addColorStop(0, dark ? 'rgba(255,146,48,0.20)' : 'rgba(255,141,40,0.09)');
          gR.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = gR;
          ctx.fillRect(0, 0, bw, bh);

          // Main frosted waveform card base
          ctx.save();
          ctx.shadowColor = dark ? 'rgba(0,0,0,0.52)' : 'rgba(15,23,42,0.08)';
          ctx.shadowBlur = 24 * sc;
          ctx.shadowOffsetY = 9 * sc;
          ctx.beginPath();
          ctx.roundRect(cx - cardW * 0.5, cardY - cardH * 0.5, cardW, cardH, 26 * sc);
          ctx.fillStyle = dark ? '#121318' : '#ffffff';
          ctx.fill();
          ctx.restore();

          ctx.beginPath();
          ctx.roundRect(cx - cardW * 0.5, cardY - cardH * 0.5, cardW, cardH, 26 * sc);
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.11)' : 'rgba(15,23,42,0.075)';
          ctx.lineWidth = 1.2;
          ctx.stroke();

          // Horizontal top & bottom blue->amber selection bracket rails
          const railGrad = ctx.createLinearGradient(lx, 0, rx, 0);
          railGrad.addColorStop(0, '#0088ff');
          railGrad.addColorStop(0.55, '#3b9eff');
          railGrad.addColorStop(1, '#ff8d28');
          ctx.strokeStyle = railGrad;
          ctx.lineWidth = 1.8 * sc;
          ctx.beginPath();
          ctx.moveTo(lx, waveY - waveH * 0.5); ctx.lineTo(rx, waveY - waveH * 0.5);
          ctx.moveTo(lx, waveY + waveH * 0.5); ctx.lineTo(rx, waveY + waveH * 0.5);
          ctx.stroke();

          // Lush full-height audio waveform bars (optically refracted by WebGL2 glass handles!)
          const step = waveW / bars;
          const barW = Math.min(3.9 * sc, step * 0.56);
          const barGrad = ctx.createLinearGradient(lx, 0, rx, 0);
          barGrad.addColorStop(0, '#0088ff');
          barGrad.addColorStop(0.42, '#0ea5e9');
          barGrad.addColorStop(0.72, '#5aa389');
          barGrad.addColorStop(1, '#f59e0b');

          for (let i = 0; i < bars; i++) {
            const u = (i + 0.5) / bars;
            const centerEnv = 0.28 + 0.72 * Math.sin(u * Math.PI);
            const pattern = 0.30 + 0.70 * Math.abs(Math.sin(i * 0.48) * Math.cos(i * 0.21) + Math.sin(i * 1.12) * 0.30);
            const inSel = u >= l - 0.01 && u <= r + 0.01;
            const pulse = inSel ? 1 + Math.sin(elapsed * 4.2 + i * 0.5) * 0.05 : 0.78;
            const bhBar = FORMA.clamp(centerEnv * pattern * pulse * (waveH * 0.90), 6 * sc, waveH * 0.88);
            const bx = waveL + i * step + step * 0.5;
            ctx.fillStyle = inSel ? barGrad : (dark ? 'rgba(255,255,255,0.18)' : 'rgba(142,142,147,0.34)');
            ctx.beginPath();
            ctx.roundRect(bx - barW * 0.5, waveY - bhBar * 0.5, barW, bhBar, barW * 0.5);
            ctx.fill();
          }

          // Luminous blue vertical playhead line + glowing cap dot (matching REF)
          ctx.save();
          ctx.shadowColor = 'rgba(0,136,255,0.45)';
          ctx.shadowBlur = 6 * sc;
          ctx.fillStyle = '#0088ff';
          ctx.fillRect(px - 1.0 * sc, waveY - waveH * 0.5, 2.0 * sc, waveH);
          ctx.beginPath();
          ctx.arc(px, waveY - waveH * 0.5, 3.6 * sc, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();

          // Bottom time axis labels
          const axisY = cardY + cardH * 0.5 - 15 * sc;
          ctx.fillStyle = dark ? '#6e6e73' : '#9ca3af';
          ctx.font = '500 ' + (10.5 * sc) + 'px "SF Mono", ui-monospace, monospace';
          ctx.textBaseline = 'middle';
          ['0:00', '0:06', '0:12', '0:18', '0:24'].forEach((lbl, idx) => {
            const tx = waveL + (idx / 4) * waveW;
            ctx.textAlign = idx === 0 ? 'left' : idx === 4 ? 'right' : 'center';
            ctx.fillText(lbl, tx, axisY);
          });
        });

        const handleW = 24 * sc, handleH = waveH + 14 * sc;
        surface.render(
          [
            { x: cx, y: pillY, w: pillW, h: pillH, r: pillH * 0.5, circle: false },
            { x: lx, y: waveY, w: handleW, h: handleH, r: handleW * 0.5, circle: false },
            { x: rx, y: waveY, w: handleW, h: handleH, r: handleW * 0.5, circle: false },
          ],
          {
            time: elapsed,
            dark,
            glassDark: false,
            smoothK: 0.001,
            bevelWidth: 0.034,
            refract: Number(FORMA.params.refract) || 0.038,
            dispersion: 0.0055,
            blurRadius: 1.4,
            tintAlpha: dark ? 0.14 : 0.34,
            accent: '#0088ff',
            glowColor: '#0091ff',
            glowStrength: 0.18,
          }
        );

        // Foreground: top time-range pill typography + tinted translucent glass handles & grip bars
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        // Crisp rim on top time-range pill
        fgCtx.beginPath();
        fgCtx.roundRect(cx - pillW * 0.5 + 0.75, pillY - pillH * 0.5 + 0.75, pillW - 1.5, pillH - 1.5, pillH * 0.5);
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.20)' : 'rgba(255,255,255,0.96)';
        fgCtx.lineWidth = 1.4;
        fgCtx.stroke();

        // Top pill content: • 0:04 — 0:18 •
        const rangeStr = fmtMMSS(l * totalSec) + ' — ' + fmtMMSS(r * totalSec);
        fgCtx.font = '700 ' + (15 * sc) + 'px "SF Pro Display", -apple-system, sans-serif';
        const rw = fgCtx.measureText(rangeStr).width;
        fgCtx.fillStyle = dark ? '#f5f5f7' : '#111114';
        fgCtx.textAlign = 'center';
        fgCtx.textBaseline = 'middle';
        fgCtx.fillText(rangeStr, cx, pillY + 0.5 * sc);

        fgCtx.beginPath();
        fgCtx.arc(cx - rw * 0.5 - 12 * sc, pillY, 3.6 * sc, 0, Math.PI * 2);
        fgCtx.fillStyle = '#0088ff';
        fgCtx.fill();

        fgCtx.beginPath();
        fgCtx.arc(cx + rw * 0.5 + 12 * sc, pillY, 3.6 * sc, 0, Math.PI * 2);
        fgCtx.fillStyle = '#ff8d28';
        fgCtx.fill();

        // Translucent color-tinted Liquid Glass overlays + crisp grip bars on left (blue) & right (amber) handles
        [[lx, '#0088ff', 'rgba(0,136,255,0.16)', 'rgba(0,136,255,0.34)'], [rx, '#ff8d28', 'rgba(255,141,40,0.16)', 'rgba(255,141,40,0.34)']].forEach(([hx, col, wash, rim]) => {
          fgCtx.save();
          fgCtx.beginPath();
          fgCtx.roundRect(hx - handleW * 0.5, waveY - handleH * 0.5, handleW, handleH, handleW * 0.5);
          fgCtx.fillStyle = wash;
          fgCtx.fill();
          fgCtx.strokeStyle = rim;
          fgCtx.lineWidth = 1.2;
          fgCtx.stroke();
          fgCtx.restore();

          fgCtx.beginPath();
          fgCtx.roundRect(hx - handleW * 0.5 + 1.2, waveY - handleH * 0.5 + 1.2, handleW - 2.4, handleH - 2.4, (handleW - 2.4) * 0.5);
          fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.88)';
          fgCtx.lineWidth = 1.2;
          fgCtx.stroke();

          fgCtx.fillStyle = col;
          fgCtx.beginPath();
          fgCtx.roundRect(hx - 1.8 * sc, waveY - 14 * sc, 3.6 * sc, 28 * sc, 1.8 * sc);
          fgCtx.fill();
        });

        fgCtx.restore();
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
    summaryZh: '极简磨砂玻璃五段均衡器，配备发光平滑频响曲线与五颗 WebGL2 水滴状光学折射玻璃推子珠。',
    summaryEn: 'Minimalist frosted 5-band EQ card with glowing spline response curve and five WebGL2 liquid-droplet refractive knobs.',
    tags: ['液态玻璃', '苹果风', 'WebGL2'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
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
      { key: 'accent', labelZh: '曲线强调色', labelEn: 'Curve Accent', type: 'color', defaultValue: '#00a8ff' },
    ],
    html: `<div class="lg-wrap"><canvas id="cv" class="lg-cv"></canvas><canvas id="fg" class="lg-fg"></canvas></div>`,
    css: `
      .lg-wrap { position: relative; width: 100%; height: 100%; overflow: hidden; }
      .lg-cv, .lg-fg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
      .lg-cv { cursor: ns-resize; touch-action: none; }
      .lg-fg { pointer-events: none; }
    `,
    js: `
      const canvas = document.getElementById('cv');
      const fg = document.getElementById('fg');
      const fgCtx = fg.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2500);

      const freqs = ['60Hz', '250Hz', '1kHz', '4kHz', '16kHz'];
      const presets = {
        spatial: [0.76, 0.56, 0.34, 0.70, 0.80],
        flat:    [0.56, 0.46, 0.54, 0.60, 0.52],
        vocal:   [0.36, 0.58, 0.82, 0.72, 0.48],
        bass:    [0.86, 0.74, 0.44, 0.54, 0.68],
      };
      const cycleKeys = ['spatial', 'flat', 'bass', 'vocal'];
      let cycleIdx = 0;

      const springs = presets.spatial.map((v) => new FORMA.Spring(v, { stiffness: 190, damping: 19 }));
      let activeBand = -1;
      let lastAuto = -0.45;

      function getLayout(w, h) {
        const sc = Math.min(w / 500, h / 315, 1.80);
        const cx = w * 0.5, cy = h * 0.5;
        const cardW = 388 * sc, cardH = 232 * sc;
        const left = cx - cardW * 0.5, top = cy - cardH * 0.5;
        const padX = 52 * sc, padT = 30 * sc, padB = 52 * sc;
        const trackT = top + padT, trackB = top + cardH - padB;
        const trackH = trackB - trackT;
        return { sc, cx, cy, cardW, cardH, left, top, padX, trackT, trackB, trackH };
      }

      function applyPreset(name) {
        const arr = presets[name] || presets.spatial;
        arr.forEach((v, i) => springs[i].set(v));
      }

      FORMA.onUpdate(({ params }) => {
        applyPreset(String(params.preset || 'spatial'));
      });

      function updateFromPointer(e) {
        const rect = canvas.getBoundingClientRect();
        const L = getLayout(rect.width, rect.height);
        const x = e.clientX - rect.left, y = e.clientY - rect.top;
        const span = L.cardW - L.padX * 2;
        const band = activeBand >= 0 ? activeBand : FORMA.clamp(Math.round(((x - (L.left + L.padX)) / span) * 4), 0, 4);
        const v = FORMA.clamp(1 - (y - L.trackT) / L.trackH, 0.08, 0.94);
        springs[band].set(v);
        idle.markInput();
      }

      canvas.addEventListener('pointerdown', (e) => {
        const rect = canvas.getBoundingClientRect();
        const L = getLayout(rect.width, rect.height);
        const span = L.cardW - L.padX * 2;
        activeBand = FORMA.clamp(Math.round(((e.clientX - rect.left - (L.left + L.padX)) / span) * 4), 0, 4);
        canvas.setPointerCapture(e.pointerId);
        updateFromPointer(e);
      });
      canvas.addEventListener('pointermove', (e) => { if (activeBand >= 0) updateFromPointer(e); });
      window.addEventListener('pointerup', () => { activeBand = -1; });
      window.addEventListener('resize', () => surface.resize());

      FORMA.createLoop(({ dt, elapsed }) => {
        surface.resize();
        const w = surface.width, h = surface.height, dpr = surface.dpr;
        if (fg.width !== canvas.width || fg.height !== canvas.height) {
          fg.width = canvas.width; fg.height = canvas.height;
        }
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#00a8ff');

        if (idle.idle && activeBand < 0 && elapsed - lastAuto > 1.25) {
          lastAuto = elapsed;
          cycleIdx = (cycleIdx + 1) % cycleKeys.length;
          applyPreset(cycleKeys[cycleIdx]);
        }

        const L = getLayout(w, h);
        const { sc, cx, cy, cardW, cardH, left, top, padX, trackT, trackB, trackH } = L;
        const span = cardW - padX * 2;
        const vals = springs.map((s, i) => {
          const base = s.step(dt);
          const wave = activeBand < 0 ? Math.sin(elapsed * 2.2 + i * 0.85) * 0.025 : 0;
          return FORMA.clamp(base + wave, 0.08, 0.94);
        });
        const pts = vals.map((v, i) => ({
          x: left + padX + (i / 4) * span,
          y: trackT + (1 - v) * trackH,
          v,
        }));

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#040406' : '#f5f6fa';
          ctx.fillRect(0, 0, bw, bh);

          // Tight clean icy blue ambient glow hugging EQ card
          const g = ctx.createRadialGradient(cx, cy, 12 * sc, cx, cy, cardW * 0.50);
          g.addColorStop(0, accent + (dark ? '22' : '0e'));
          g.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, bw, bh);

          // Frosted white EQ card with crisp Liquid Glass double-bevel border
          ctx.save();
          ctx.shadowColor = dark ? 'rgba(0,0,0,0.52)' : 'rgba(15,23,42,0.09)';
          ctx.shadowBlur = 24 * sc;
          ctx.shadowOffsetY = 10 * sc;
          ctx.beginPath();
          ctx.roundRect(left, top, cardW, cardH, 28 * sc);
          ctx.fillStyle = dark ? '#12141a' : '#ffffff';
          ctx.fill();
          ctx.restore();

          ctx.beginPath();
          ctx.roundRect(left, top, cardW, cardH, 28 * sc);
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.14)' : 'rgba(15,23,42,0.08)';
          ctx.lineWidth = 1.2;
          ctx.stroke();

          ctx.beginPath();
          ctx.roundRect(left + 1.5, top + 1.5, cardW - 3, cardH - 3, 26.8 * sc);
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.96)';
          ctx.lineWidth = 1.5;
          ctx.stroke();

          // 0dB dashed center reference line (clearly legible like REF)
          const midY = trackT + trackH * 0.5;
          ctx.save();
          ctx.setLineDash([4 * sc, 4 * sc]);
          ctx.beginPath();
          ctx.moveTo(left + 20 * sc, midY);
          ctx.lineTo(left + cardW - 20 * sc, midY);
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.16)' : 'rgba(15,23,42,0.13)';
          ctx.lineWidth = 1.1;
          ctx.stroke();
          ctx.restore();

          // 5 crisp recessed vertical fader channels with subtle cyan lower fill
          pts.forEach((p) => {
            ctx.beginPath();
            ctx.roundRect(p.x - 4.5 * sc, trackT, 9 * sc, trackH, 4.5 * sc);
            ctx.fillStyle = dark ? 'rgba(255,255,255,0.07)' : 'rgba(15,23,42,0.085)';
            ctx.fill();

            const fillH = Math.max(0, trackB - p.y);
            if (fillH > 2) {
              ctx.beginPath();
              ctx.roundRect(p.x - 3.5 * sc, p.y, 7 * sc, fillH, 3.5 * sc);
              ctx.fillStyle = accent + (dark ? '34' : '24');
              ctx.fill();
            }
          });

          // Smooth glowing frequency response spline + vertical area wash
          const startX = left + 16 * sc, endX = left + cardW - 16 * sc;
          const curvePath = () => {
            ctx.beginPath();
            ctx.moveTo(startX, pts[0].y + 8 * sc);
            ctx.quadraticCurveTo((startX + pts[0].x) * 0.5, pts[0].y + 4 * sc, pts[0].x, pts[0].y);
            for (let i = 0; i < pts.length - 1; i++) {
              const p0 = pts[i], p1 = pts[i + 1];
              const mx = (p0.x + p1.x) * 0.5;
              ctx.bezierCurveTo(mx, p0.y, mx, p1.y, p1.x, p1.y);
            }
            ctx.quadraticCurveTo((pts[4].x + endX) * 0.5, pts[4].y + 4 * sc, endX, pts[4].y + 10 * sc);
          };

          // Area wash under curve
          ctx.save();
          curvePath();
          ctx.lineTo(endX, trackB);
          ctx.lineTo(startX, trackB);
          ctx.closePath();
          const fillG = ctx.createLinearGradient(0, trackT, 0, trackB);
          fillG.addColorStop(0, accent + (dark ? '30' : '22'));
          fillG.addColorStop(1, accent + '00');
          ctx.fillStyle = fillG;
          ctx.fill();
          ctx.restore();

          // Outer glow stroke + crisp inner highlight stroke
          ctx.save();
          ctx.shadowColor = accent;
          ctx.shadowBlur = 14 * sc;
          curvePath();
          ctx.strokeStyle = accent;
          ctx.lineWidth = 3.2 * sc;
          ctx.lineCap = 'round';
          ctx.stroke();
          ctx.restore();

          curvePath();
          ctx.strokeStyle = 'rgba(255,255,255,0.58)';
          ctx.lineWidth = 1.1 * sc;
          ctx.stroke();

          // Bottom frequency labels
          ctx.fillStyle = dark ? '#8e8e93' : '#71717a';
          ctx.font = '600 ' + (11.5 * sc) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          pts.forEach((p, i) => {
            ctx.fillText(freqs[i], p.x, top + cardH - 24 * sc);
          });
        });

        // 5 luminous WebGL2 circular liquid-glass droplet knobs
        const knobR = 16.5 * sc;
        const lenses = pts.map((p, i) => ({
          x: p.x,
          y: p.y,
          r: activeBand === i ? knobR * 1.12 : knobR,
          circle: true,
        }));

        surface.render(lenses, {
          time: elapsed,
          dark,
          glassDark: false,
          smoothK: 0.001,
          bevelWidth: 0.034,
          refract: 0.034,
          dispersion: 0.0046,
          blurRadius: 1.2,
          tintAlpha: dark ? 0.16 : 0.30,
          accent,
          glowColor: accent,
          glowStrength: 0.24,
        });

        // Crisp luminous inner cyan ring, soft shadow & top catchlight on each droplet knob
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        pts.forEach((p, i) => {
          const r = activeBand === i ? knobR * 1.12 : knobR;
          fgCtx.save();
          fgCtx.shadowColor = dark ? 'rgba(0,0,0,0.45)' : accent + '48';
          fgCtx.shadowBlur = 10 * sc;
          fgCtx.shadowOffsetY = 3.5 * sc;
          const gOrb = fgCtx.createRadialGradient(p.x - 4 * sc, p.y - 5 * sc, 1 * sc, p.x, p.y, r);
          gOrb.addColorStop(0, 'rgba(255,255,255,0.95)');
          gOrb.addColorStop(0.36, 'rgba(125,211,252,0.58)');
          gOrb.addColorStop(0.76, accent + '74');
          gOrb.addColorStop(1, 'rgba(255,255,255,0.90)');
          fgCtx.beginPath();
          fgCtx.arc(p.x, p.y, r * 0.88, 0, Math.PI * 2);
          fgCtx.fillStyle = gOrb;
          fgCtx.fill();
          fgCtx.restore();

          fgCtx.beginPath();
          fgCtx.arc(p.x, p.y, r * 0.88, 0, Math.PI * 2);
          fgCtx.strokeStyle = 'rgba(255,255,255,0.88)';
          fgCtx.lineWidth = 1.3;
          fgCtx.stroke();

          // Overhead specular catchlight
          fgCtx.beginPath();
          fgCtx.ellipse(p.x - 3 * sc, p.y - 6 * sc, 5.2 * sc, 2.7 * sc, -0.35, 0, Math.PI * 2);
          fgCtx.fillStyle = 'rgba(255,255,255,0.92)';
          fgCtx.fill();
        });

        fgCtx.restore();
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
    summaryZh: '悬浮四节点流程管线（Cart / Ship / Pay / Done），配备发光蓝玻球、WebGL2 融球液态桥与滑行蓝底线。',
    summaryEn: 'Floating 4-step pipeline (Cart / Ship / Pay / Done) with glowing blue glass orbs, WebGL2 SDF liquid bridge & sliding indicator.',
    tags: ['液态玻璃', '苹果风', 'WebGL2', 'SDF 融合'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'smoothK', labelZh: '融合黏度', labelEn: 'Metaball Fusion', type: 'range', defaultValue: 0.036, min: 0.012, max: 0.075, step: 0.002 },
      { key: 'refract', labelZh: '折射强度', labelEn: 'Refraction', type: 'range', defaultValue: 0.03, min: 0.012, max: 0.06, step: 0.002 },
      { key: 'accent', labelZh: '主强调色', labelEn: 'Accent', type: 'color', defaultValue: '#0088ff' },
    ],
    html: `<div class="lg-wrap"><canvas id="cv" class="lg-cv"></canvas><canvas id="fg" class="lg-fg"></canvas></div>`,
    css: `
      .lg-wrap { position: relative; width: 100%; height: 100%; overflow: hidden; }
      .lg-cv, .lg-fg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
      .lg-cv { cursor: pointer; touch-action: none; }
      .lg-fg { pointer-events: none; }
    `,
    js: `
      const canvas = document.getElementById('cv');
      const fg = document.getElementById('fg');
      const fgCtx = fg.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2500);

      const steps = ['Cart', 'Ship', 'Pay', 'Done'];
      let targetStep = 2;
      const headSpring = new FORMA.Spring(2, { stiffness: 185, damping: 20 });
      const tailSpring = new FORMA.Spring(2, { stiffness: 115, damping: 18 });
      let lastAuto = -0.15;

      function getLayout(w, h) {
        const sc = Math.min(w / 520, h / 330, 1.74);
        const cx = w * 0.5, cy = h * 0.5;
        const span = 342 * sc;
        const lineL = cx - span * 0.5;
        const nodeY = cy - 12 * sc;
        const xFor = (i) => lineL + (i / (steps.length - 1)) * span;
        return { sc, cx, cy, span, lineL, nodeY, xFor };
      }

      canvas.addEventListener('pointerdown', (e) => {
        const rect = canvas.getBoundingClientRect();
        const L = getLayout(rect.width, rect.height);
        const t = FORMA.clamp((e.clientX - rect.left - L.lineL) / L.span, 0, 1);
        targetStep = Math.round(t * (steps.length - 1));
        headSpring.set(targetStep);
        tailSpring.set(targetStep);
        idle.markInput();
      });
      window.addEventListener('resize', () => surface.resize());
      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt, elapsed }) => {
        surface.resize();
        const w = surface.width, h = surface.height, dpr = surface.dpr;
        if (fg.width !== canvas.width || fg.height !== canvas.height) {
          fg.width = canvas.width; fg.height = canvas.height;
        }
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#0088ff');

        if (idle.idle && elapsed - lastAuto > 0.92) {
          lastAuto = elapsed;
          targetStep = (targetStep + 1) % steps.length;
          headSpring.set(targetStep);
          tailSpring.set(targetStep);
        }

        const head = headSpring.step(dt);
        const tail = tailSpring.step(dt);
        const activeIdx = Math.round(FORMA.clamp(head, 0, steps.length - 1));
        const isDone = activeIdx === 3 && head > 2.6;
        const doneGreen = '#34c759';
        const activeCol = isDone ? doneGreen : accent;

        const L = getLayout(w, h);
        const { sc, lineL, span, nodeY, xFor } = L;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#040406' : '#ffffff';
          ctx.fillRect(0, 0, bw, bh);

          // Tight clean ambient halo under active step (emerald green when Done)
          const hx = xFor(head);
          const g = ctx.createRadialGradient(hx, nodeY, 6 * sc, hx, nodeY, 68 * sc);
          g.addColorStop(0, activeCol + (dark ? '34' : '18'));
          g.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, bw, bh);

          // Recessed background rail
          ctx.beginPath();
          ctx.roundRect(lineL, nodeY - 4 * sc, span, 8 * sc, 4 * sc);
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.10)' : '#e8eaef';
          ctx.fill();

          // Vivid blue liquid progress bar (blending smoothly into green at Done)
          const fillW = Math.max(0, xFor(head) - lineL);
          if (fillW > 0.5) {
            const barG = ctx.createLinearGradient(lineL, 0, lineL + fillW, 0);
            barG.addColorStop(0, accent);
            barG.addColorStop(isDone ? 0.72 : 1, '#0091ff');
            if (isDone) barG.addColorStop(1, doneGreen);
            ctx.beginPath();
            ctx.roundRect(lineL, nodeY - 4 * sc, fillW, 8 * sc, 4 * sc);
            ctx.fillStyle = barG;
            ctx.fill();
          }

          // Orb base colors baked underneath WebGL2 glass domes
          steps.forEach((_, i) => {
            const nx = xFor(i);
            const passed = head >= i - 0.2;
            const isCur = Math.abs(head - i) < 0.45;
            const r = (isCur ? 26.5 : 23.5) * sc;
            if (passed) {
              const greenOrb = i === 3 && head > 2.6;
              const og = ctx.createRadialGradient(nx - 6 * sc, nodeY - 7 * sc, 2 * sc, nx, nodeY, r);
              if (greenOrb) {
                og.addColorStop(0, '#6ee787');
                og.addColorStop(0.45, doneGreen);
                og.addColorStop(1, '#1e8e3e');
              } else {
                og.addColorStop(0, '#00c3d0');
                og.addColorStop(0.45, accent);
                og.addColorStop(1, '#0056d6');
              }
              ctx.beginPath();
              ctx.arc(nx, nodeY, r, 0, Math.PI * 2);
              ctx.fillStyle = og;
              ctx.fill();
            } else {
              ctx.save();
              ctx.shadowColor = dark ? 'rgba(0,0,0,0.4)' : 'rgba(15,23,42,0.08)';
              ctx.shadowBlur = 10 * sc;
              ctx.shadowOffsetY = 3 * sc;
              ctx.beginPath();
              ctx.arc(nx, nodeY, r, 0, Math.PI * 2);
              ctx.fillStyle = dark ? '#1d1f26' : '#ffffff';
              ctx.fill();
              ctx.restore();
            }
          });
        });

        // 4 node orbs + refined forward traveling metaball liquid droplet
        const lenses = steps.map((_, i) => {
          const isCur = Math.abs(head - i) < 0.45;
          return { x: xFor(i), y: nodeY, r: (isCur ? 27 : 24) * sc, circle: true };
        });
        const distHT = head - tail;
        if (distHT > 0.05 && distHT < 1.35) {
          lenses.push({
            x: xFor((head + tail) * 0.5),
            y: nodeY,
            r: (8.5 + Math.min(distHT * 6.5, 4.5)) * sc,
            circle: true,
          });
        }

        surface.render(lenses, {
          time: elapsed,
          dark,
          glassDark: false,
          smoothK: Number(FORMA.params.smoothK) || 0.032,
          bevelWidth: 0.030,
          refract: Number(FORMA.params.refract) || 0.03,
          dispersion: 0.004,
          blurRadius: 1.0,
          tintAlpha: dark ? 0.12 : 0.18,
          accent: activeCol,
          glowColor: activeCol,
          glowStrength: 0.14,
        });

        // Crisp foreground glass rims, checkmarks, numbers, labels & sliding active underline
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        steps.forEach((name, i) => {
          const nx = xFor(i);
          const passed = head >= i - 0.2;
          const isCur = i === activeIdx;
          const r = (isCur ? 26.5 : 23.5) * sc;

          // Subtle crisp outer rim on pearly white inactive orbs
          if (!passed) {
            fgCtx.beginPath();
            fgCtx.arc(nx, nodeY, r, 0, Math.PI * 2);
            fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.14)' : 'rgba(15,23,42,0.07)';
            fgCtx.lineWidth = 1.1;
            fgCtx.stroke();
          }

          if (passed) {
            // Crisp white checkmark
            fgCtx.strokeStyle = '#ffffff';
            fgCtx.lineWidth = 2.6 * sc;
            fgCtx.lineCap = 'round';
            fgCtx.lineJoin = 'round';
            fgCtx.beginPath();
            fgCtx.moveTo(nx - 6.5 * sc, nodeY + 0.5 * sc);
            fgCtx.lineTo(nx - 1.5 * sc, nodeY + 5.5 * sc);
            fgCtx.lineTo(nx + 7.2 * sc, nodeY - 5.2 * sc);
            fgCtx.stroke();
          } else {
            fgCtx.fillStyle = dark ? '#8e8e93' : '#71717a';
            fgCtx.font = '600 ' + (14 * sc) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
            fgCtx.textAlign = 'center';
            fgCtx.textBaseline = 'middle';
            fgCtx.fillText(String(i + 1), nx, nodeY + 0.5 * sc);
          }

          fgCtx.fillStyle = isCur
            ? (dark ? (isDone ? '#4ade80' : '#0091ff') : activeCol)
            : (dark ? '#8e8e93' : '#71717a');
          fgCtx.font = (isCur ? '700 ' : '500 ') + (13.5 * sc) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
          fgCtx.textAlign = 'center';
          fgCtx.textBaseline = 'middle';
          fgCtx.fillText(name, nx, nodeY + 42 * sc);
        });

        // Sliding crisp underline bar beneath active label (turns green at Done)
        const ux = xFor(head);
        fgCtx.beginPath();
        fgCtx.roundRect(ux - 22 * sc, nodeY + 56 * sc, 44 * sc, 3.2 * sc, 1.6 * sc);
        fgCtx.fillStyle = dark ? (isDone ? '#4ade80' : '#0091ff') : activeCol;
        fgCtx.fill();

        fgCtx.restore();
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
    summaryZh: '悬浮白玻邮件胶囊弹性左滑，顺次弹现橙色旗标与蓝色归档圆形气泡，深滑融合为蓝玻归档确认胶囊。',
    summaryEn: 'Floating frosted mail pill revealing staggered orange Flag & blue Archive circles, morphing into a blue Archive confirmation pill on deep swipe.',
    tags: ['液态玻璃', '苹果风', 'iOS 交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: false,
    params: [
      { key: 'resistance', labelZh: '橡皮筋阻尼', labelEn: 'Rubber Resistance', type: 'range', defaultValue: 0.55, min: 0.25, max: 0.85, step: 0.05 },
      { key: 'stiffness', labelZh: '回弹刚度', labelEn: 'Spring Stiffness', type: 'range', defaultValue: 260, min: 140, max: 420, step: 10 },
    ],
    html: `
      <div class="ms-stage" id="msStage">
        <div class="ms-cluster" id="cluster">
          <div class="ms-card" id="card">
            <div class="ms-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="5" width="18" height="14" rx="3"></rect>
                <polyline points="4 7 12 13 20 7"></polyline>
              </svg>
            </div>
            <div class="ms-meta">
              <div class="ms-title">Design Review</div>
              <div class="ms-sub" id="subText">Ready to ship</div>
            </div>
          </div>

          <div class="ms-tray" id="tray">
            <button type="button" class="ms-orb ms-flag" id="btnFlag" aria-label="Flag">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M5 4a1 1 0 0 1 1 1v14a1 1 0 1 1-2 0V5a1 1 0 0 1 1-1zm2 1h11l-2.2 4.5L18 14H7V5z"/>
              </svg>
            </button>
            <button type="button" class="ms-orb ms-arch" id="btnArch" aria-label="Archive">
              <svg class="ms-arch-ico" id="archIco" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="4" width="18" height="4" rx="1"></rect>
                <path d="M5 8v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8"></path>
                <line x1="10" y1="12" x2="14" y2="12"></line>
              </svg>
              <span class="ms-arch-lbl" id="archLbl">✓ Archive</span>
            </button>
          </div>
        </div>
      </div>
    `,
    css: `
      .ms-stage {
        width: 100%; height: 100%;
        display: flex; align-items: center; justify-content: center;
        background: #f6f7fa;
        touch-action: none;
      }
      [data-theme="dark"] .ms-stage { background: #040406; }
      .ms-cluster {
        position: relative;
        width: min(560px, 90vw);
        height: 94px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .ms-card {
        position: relative;
        z-index: 2;
        width: clamp(270px, 44vw, 396px);
        height: clamp(72px, 12vh, 88px);
        border-radius: 26px;
        padding: 0 24px 0 20px;
        display: flex;
        align-items: center;
        gap: 16px;
        background: linear-gradient(180deg, rgba(255,255,255,0.97), rgba(248,250,254,0.90));
        border: 1.5px solid rgba(255,255,255,0.98);
        box-shadow: 0 18px 40px rgba(15,23,42,0.10), 0 2px 6px rgba(15,23,42,0.05), inset 0 1.5px 1px #ffffff;
        cursor: grab;
        will-change: transform;
      }
      .ms-card:active { cursor: grabbing; }
      [data-theme="dark"] .ms-card {
        background: linear-gradient(180deg, rgba(34,36,44,0.92), rgba(22,24,30,0.88));
        border-color: rgba(255,255,255,0.15);
        box-shadow: 0 18px 38px rgba(0,0,0,0.52), inset 0 1px 0 rgba(255,255,255,0.16);
      }
      .ms-icon {
        width: 46px; height: 46px; border-radius: 50%; flex-shrink: 0;
        background: linear-gradient(145deg, #0091ff, #0088ff);
        color: #ffffff;
        display: flex; align-items: center; justify-content: center;
        box-shadow: 0 6px 14px rgba(0,136,255,0.28), inset 0 1px 1px rgba(255,255,255,0.45);
      }
      .ms-icon svg { width: 22px; height: 22px; }
      .ms-meta { min-width: 0; }
      .ms-title { font-size: 17px; font-weight: 700; color: var(--ink); letter-spacing: -0.015em; line-height: 1.25; }
      .ms-sub { font-size: 14px; font-weight: 500; color: var(--ink-2); margin-top: 2px; }
      .ms-tray {
        position: absolute;
        right: calc(50% - clamp(135px, 22vw, 198px));
        top: 50%;
        transform: translateY(-50%);
        display: flex;
        align-items: center;
        gap: 12px;
        z-index: 1;
        pointer-events: auto;
      }
      .ms-orb {
        height: 52px;
        border-radius: 999px;
        border: 1.5px solid rgba(255,255,255,0.52);
        color: #ffffff;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        padding: 0;
        will-change: transform, opacity, width;
        overflow: hidden;
      }
      .ms-flag {
        width: 52px;
        background: linear-gradient(145deg, #ffb340, #ff8d28);
        box-shadow: 0 12px 26px rgba(255,141,40,0.34), inset 0 1.5px 1px rgba(255,255,255,0.5);
      }
      .ms-flag svg { width: 20px; height: 20px; }
      .ms-arch {
        width: 52px;
        background: linear-gradient(145deg, #0091ff, #0088ff);
        box-shadow: 0 12px 26px rgba(0,136,255,0.34), inset 0 1.5px 1px rgba(255,255,255,0.5);
        font-size: 14.5px;
        font-weight: 700;
        letter-spacing: -0.01em;
        white-space: nowrap;
      }
      .ms-arch-ico { width: 20px; height: 20px; flex-shrink: 0; }
      .ms-arch-lbl { display: none; padding: 0 18px; }
    `,
    js: `
      const stageEl = document.getElementById('msStage');
      const card = document.getElementById('card');
      const subText = document.getElementById('subText');
      const btnFlag = document.getElementById('btnFlag');
      const btnArch = document.getElementById('btnArch');
      const archIco = document.getElementById('archIco');
      const archLbl = document.getElementById('archLbl');
      const idle = FORMA.createIdleController(stageEl, 2400);

      const SWIPE_HALF = -92;
      const SWIPE_DEEP = -118;
      const xSpring = new FORMA.Spring(0, { stiffness: 260, damping: 23 });
      const morphSpring = new FORMA.Spring(0, { stiffness: 240, damping: 22 });

      let dragging = false;
      let startX = 0;
      let baseX = 0;
      let archived = false;
      let lastAuto = 0.05;
      let phase = 0;

      card.addEventListener('pointerdown', (e) => {
        dragging = true;
        startX = e.clientX;
        baseX = xSpring.value;
        card.setPointerCapture(e.pointerId);
        idle.markInput();
      });

      card.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const dx = e.clientX - startX;
        let raw = baseX + dx;
        const resist = Number(FORMA.params.resistance) || 0.55;
        if (raw > 0) raw = FORMA.rubberBand(raw, 50, resist);
        if (raw < SWIPE_DEEP) raw = SWIPE_DEEP + FORMA.rubberBand(raw - SWIPE_DEEP, 60, resist);
        xSpring.snap(raw);
        morphSpring.set(raw < SWIPE_HALF - 16 ? 1 : 0);
        idle.markInput();
      });

      window.addEventListener('pointerup', () => {
        if (!dragging) return;
        dragging = false;
        if (xSpring.value < SWIPE_HALF - 16) {
          archived = true;
          xSpring.set(SWIPE_DEEP);
          morphSpring.set(1);
        } else if (xSpring.value < -30) {
          archived = false;
          xSpring.set(SWIPE_HALF);
          morphSpring.set(0);
        } else {
          archived = false;
          xSpring.set(0);
          morphSpring.set(0);
        }
      });

      card.addEventListener('click', (e) => {
        if (Math.abs(e.clientX - startX) < 6) {
          phase = (phase + 1) % 3;
          if (phase === 0) { xSpring.set(0); morphSpring.set(0); }
          else if (phase === 1) { xSpring.set(SWIPE_HALF); morphSpring.set(0); }
          else { xSpring.set(SWIPE_DEEP); morphSpring.set(1); }
          idle.markInput();
        }
      });

      btnFlag.addEventListener('click', () => {
        subText.textContent = 'Flagged · Ready to ship';
        xSpring.set(0);
        morphSpring.set(0);
        idle.markInput();
      });

      btnArch.addEventListener('click', () => {
        archived = !archived;
        subText.textContent = archived ? 'Archived · Tap to undo' : 'Ready to ship';
        xSpring.set(archived ? SWIPE_DEEP : 0);
        morphSpring.set(archived ? 1 : 0);
        idle.markInput();
      });

      FORMA.onUpdate(({ params }) => {
        xSpring.stiffness = Number(params.stiffness) || 260;
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        if (idle.idle && !dragging && elapsed - lastAuto > 1.1) {
          lastAuto = elapsed;
          phase = (phase + 1) % 4;
          if (phase === 0) {
            subText.textContent = 'Ready to ship';
            xSpring.set(0); morphSpring.set(0);
          } else if (phase === 1 || phase === 2) {
            subText.textContent = 'Ready to ship';
            xSpring.set(SWIPE_HALF); morphSpring.set(0);
          } else {
            xSpring.set(SWIPE_DEEP); morphSpring.set(1);
          }
        }

        const x = dragging ? xSpring.value : xSpring.step(dt);
        const m = FORMA.clamp(morphSpring.step(dt), 0, 1);

        card.style.transform = 'translate3d(' + x.toFixed(2) + 'px, 0, 0)';

        const reveal = FORMA.clamp(-x / Math.abs(SWIPE_HALF), 0, 1.3);

        // Keep Flag perfectly circular (uniform scale fade + slide into Archive pill, zero vertical squish)
        const flagVis = FORMA.clamp((reveal - 0.10) / 0.60, 0, 1) * FORMA.clamp(1 - m * 1.45, 0, 1);
        const flagSc = 0.55 + flagVis * 0.45;
        const flagTx = 48 + (1 - reveal) * 20 + m * 36;
        btnFlag.style.opacity = flagVis.toFixed(3);
        btnFlag.style.width = '52px';
        btnFlag.style.marginRight = (-64 * m).toFixed(1) + 'px';
        btnFlag.style.transform = 'translate3d(' + flagTx.toFixed(1) + 'px,0,0) scale(' + flagSc.toFixed(3) + ')';

        const archVis = FORMA.clamp((reveal - 0.18) / 0.58, 0, 1);
        const archW = FORMA.lerp(52, 130, m);
        const archTx = 48 + (1 - reveal) * 26;
        btnArch.style.opacity = archVis.toFixed(3);
        btnArch.style.width = archW.toFixed(1) + 'px';
        btnArch.style.transform = 'translate3d(' + archTx.toFixed(1) + 'px,0,0) scale(' + (0.55 + archVis * 0.45).toFixed(3) + ')';

        const showLbl = m > 0.45;
        archIco.style.display = showLbl ? 'none' : 'block';
        archLbl.style.display = showLbl ? 'inline' : 'none';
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
    summaryZh: '悬浮白玻 Upload 胶囊平滑变形为圆形液态玻璃球，内置波动蓝玻水位、外环进度弧与 0%–100% 实时百分比。',
    summaryEn: 'Floating Upload glass pill morphing into a circular liquid-glass orb filling with animated blue wave water & progress ring.',
    tags: ['液态玻璃', '苹果风', 'WebGL2', 'SDF 融合'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'flowRate', labelZh: '传输流速', labelEn: 'Flow Rate', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.2, step: 0.1 },
      { key: 'refract', labelZh: '折射强度', labelEn: 'Refraction', type: 'range', defaultValue: 0.034, min: 0.015, max: 0.065, step: 0.002 },
      { key: 'accent', labelZh: '主强调色', labelEn: 'Accent', type: 'color', defaultValue: '#0088ff' },
    ],
    html: `<div class="lg-wrap"><canvas id="cv" class="lg-cv"></canvas><canvas id="fg" class="lg-fg"></canvas></div>`,
    css: `
      .lg-wrap { position: relative; width: 100%; height: 100%; overflow: hidden; }
      .lg-cv, .lg-fg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
      .lg-cv { cursor: pointer; touch-action: none; }
      .lg-fg { pointer-events: none; }
    `,
    js: `
      const canvas = document.getElementById('cv');
      const fg = document.getElementById('fg');
      const fgCtx = fg.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 3200);

      // State: 'idle' -> 'uploading' -> 'done' -> 'idle'
      let mode = 'idle';
      let progress = 0;
      let stateTimer = 0;
      const orbSpring = new FORMA.Spring(0, { stiffness: 195, damping: 20 });
      const doneSpring = new FORMA.Spring(0, { stiffness: 200, damping: 21 });
      const progSpring = new FORMA.Spring(0, { stiffness: 140, damping: 20 });

      function startUpload() {
        mode = 'uploading';
        progress = 0;
        stateTimer = 0;
        orbSpring.set(1);
        doneSpring.set(0);
        progSpring.snap(0);
      }

      function finishUpload() {
        mode = 'done';
        progress = 1;
        stateTimer = 0;
        progSpring.set(1);
        orbSpring.set(0);
        doneSpring.set(1);
      }

      canvas.addEventListener('click', () => {
        if (mode === 'idle') startUpload();
        else if (mode === 'uploading') finishUpload();
        else {
          mode = 'idle';
          orbSpring.set(0);
          doneSpring.set(0);
          progSpring.set(0);
          progress = 0;
          stateTimer = 0;
        }
        idle.markInput();
      });
      window.addEventListener('resize', () => surface.resize());
      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt, elapsed }) => {
        surface.resize();
        const w = surface.width, h = surface.height, dpr = surface.dpr;
        if (fg.width !== canvas.width || fg.height !== canvas.height) {
          fg.width = canvas.width; fg.height = canvas.height;
        }
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#0088ff');
        const rate = Number(FORMA.params.flowRate) || 1.0;

        stateTimer += dt;
        if (mode === 'idle') {
          if (idle.idle && stateTimer > 0.55) startUpload();
        } else if (mode === 'uploading') {
          progress = Math.min(1, progress + dt * 0.72 * rate);
          progSpring.set(progress);
          if (progress >= 1) finishUpload();
        } else if (mode === 'done') {
          if (idle.idle && stateTimer > 1.5) {
            mode = 'idle';
            orbSpring.set(0);
            doneSpring.set(0);
            progSpring.set(0);
            progress = 0;
            stateTimer = 0;
          }
        }

        const mOrb = FORMA.clamp(orbSpring.step(dt), 0, 1);
        const mDone = FORMA.clamp(doneSpring.step(dt), 0, 1);
        const p = FORMA.clamp(progSpring.step(dt), 0, 1);

        const sc = Math.min(w / 560, h / 350, 1.60);
        const cx = w * 0.5, cy = h * 0.5;
        const shiftX = -mDone * 34 * sc;
        const mainX = cx + shiftX;
        const curW = FORMA.lerp(208, 128, mOrb) * sc;
        const curH = FORMA.lerp(62, 128, mOrb) * sc;
        const curR = curH * 0.5;
        const orbR = 64 * sc;

        // Detached circular open/replay droplet budding cleanly from inside pill when Uploaded!
        const budR = 26 * sc * mDone;
        const budX = FORMA.lerp(mainX, mainX + curW * 0.5 + 40 * sc, mDone);

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#040406' : '#f5f6fa';
          ctx.fillRect(0, 0, bw, bh);

          // Tight airy reactive ambient glow (clean subtle blue/mint, zero muddy fog)
          if (mOrb > 0.04 || mDone > 0.04) {
            const glowHex = mDone > 0.4 ? '#34c759' : accent;
            const g = ctx.createRadialGradient(cx, cy, 10 * sc, cx, cy, 94 * sc);
            g.addColorStop(0, glowHex + (dark ? '2c' : '14'));
            g.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.save();
            ctx.globalAlpha = Math.max(mOrb * (0.30 + p * 0.60), mDone * 0.65);
            ctx.fillStyle = g;
            ctx.fillRect(0, 0, bw, bh);
            ctx.restore();
          }

          // Rising animated translucent liquid wave inside the circular orb
          if (mOrb > 0.25 && p > 0.005) {
            ctx.save();
            ctx.beginPath();
            ctx.arc(mainX, cy, orbR - 3 * sc, 0, Math.PI * 2);
            ctx.clip();

            const waterTop = cy + orbR - p * (orbR * 2.02);
            const waveAmp = (1 - Math.abs(p - 0.5) * 1.6) * 7 * sc + 1.5 * sc;

            ctx.beginPath();
            ctx.moveTo(mainX - orbR, cy + orbR + 10);
            for (let x = -orbR; x <= orbR; x += 4) {
              const wy = waterTop + Math.sin(x * 0.055 + elapsed * 4.4) * waveAmp;
              ctx.lineTo(mainX + x, wy);
            }
            ctx.lineTo(mainX + orbR, cy + orbR + 10);
            ctx.closePath();
            const wg1 = ctx.createLinearGradient(0, waterTop - 10, 0, cy + orbR);
            wg1.addColorStop(0, '#0091ff');
            wg1.addColorStop(0.50, '#0ea5e9');
            wg1.addColorStop(1, accent);
            ctx.fillStyle = wg1;
            ctx.fill();

            ctx.beginPath();
            ctx.moveTo(mainX - orbR, cy + orbR + 10);
            for (let x = -orbR; x <= orbR; x += 4) {
              const wy = waterTop + 2 * sc + Math.cos(x * 0.06 - elapsed * 3.4) * (waveAmp * 0.7);
              ctx.lineTo(mainX + x, wy);
            }
            ctx.lineTo(mainX + orbR, cy + orbR + 10);
            ctx.closePath();
            ctx.fillStyle = 'rgba(255,255,255,0.22)';
            ctx.fill();

            for (let b = 0; b < 4; b++) {
              const bu = (elapsed * 0.7 + b * 0.27) % 1;
              const bx = mainX + Math.sin(b * 2.4 + elapsed * 2) * (orbR * 0.48);
              const by = FORMA.lerp(cy + orbR, waterTop + 6 * sc, bu);
              if (by > waterTop + 4 * sc) {
                ctx.beginPath();
                ctx.arc(bx, by, (2.2 + (b % 2) * 1.4) * sc, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(255,255,255,0.45)';
                ctx.fill();
              }
            }
            ctx.restore();
          }
        });

        const isOrb = mOrb > 0.96;
        const lenses = [
          isOrb
            ? { x: mainX, y: cy, r: orbR, circle: true }
            : { x: mainX, y: cy, w: curW, h: curH, r: curR, circle: false },
        ];
        if (mDone > 0.18 && budR > 6 * sc) {
          lenses.push({ x: budX, y: cy, r: budR, circle: true });
        }

        surface.render(lenses, {
          time: elapsed,
          dark,
          glassDark: false,
          smoothK: 0.014,
          bevelWidth: 0.032,
          refract: Number(FORMA.params.refract) || 0.034,
          dispersion: 0.0044,
          blurRadius: 1.5,
          tintAlpha: dark ? 0.16 : FORMA.lerp(0.78, 0.24, mOrb),
          accent: mDone > 0.45 ? '#34c759' : accent,
          glowColor: mDone > 0.45 ? '#34c759' : (p > 0.85 ? '#0091ff' : accent),
          glowStrength: 0.10 + mOrb * (0.10 + p * 0.16) + mDone * 0.12,
        });

        // Foreground: '↑ Upload' pill OR circular progress orb OR '✓ Uploaded' + detached '↗' circle
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        // 1) Idle '↑ Upload' label
        const idleAlpha = FORMA.clamp(1 - mOrb * 1.9 - mDone * 1.9, 0, 1);
        if (idleAlpha > 0.02) {
          fgCtx.save();
          fgCtx.globalAlpha = idleAlpha;
          const ax = mainX - 34 * sc;
          fgCtx.strokeStyle = dark ? '#0091ff' : accent;
          fgCtx.lineWidth = 2.4 * sc;
          fgCtx.lineCap = 'round';
          fgCtx.lineJoin = 'round';
          fgCtx.beginPath();
          fgCtx.moveTo(ax, cy + 7 * sc); fgCtx.lineTo(ax, cy - 7 * sc);
          fgCtx.moveTo(ax - 5 * sc, cy - 2 * sc); fgCtx.lineTo(ax, cy - 7 * sc); fgCtx.lineTo(ax + 5 * sc, cy - 2 * sc);
          fgCtx.stroke();

          fgCtx.fillStyle = dark ? '#f5f5f7' : '#18181b';
          fgCtx.font = '600 ' + (17 * sc) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
          fgCtx.textAlign = 'left';
          fgCtx.textBaseline = 'middle';
          fgCtx.fillText('Upload', ax + 14 * sc, cy + 0.5 * sc);
          fgCtx.restore();
        }

        // 2) Uploading circular progress ring & crisp % readout
        if (mOrb > 0.35) {
          const alpha = FORMA.clamp((mOrb - 0.35) / 0.65, 0, 1);
          fgCtx.save();
          fgCtx.globalAlpha = alpha;

          const ringR = orbR - 2.5 * sc;
          fgCtx.beginPath();
          fgCtx.arc(mainX, cy, ringR, 0, Math.PI * 2);
          fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.08)';
          fgCtx.lineWidth = 3.2 * sc;
          fgCtx.stroke();

          if (p > 0.004) {
            const startA = -Math.PI * 0.5;
            const endA = startA + p * Math.PI * 2;
            fgCtx.beginPath();
            fgCtx.arc(mainX, cy, ringR, startA, endA);
            fgCtx.strokeStyle = p > 0.96 ? '#0ea5e9' : accent;
            fgCtx.lineWidth = 3.6 * sc;
            fgCtx.lineCap = 'round';
            fgCtx.stroke();
          }

          const pctInt = Math.round(p * 100);
          fgCtx.fillStyle = p > 0.52 ? '#ffffff' : (dark ? '#f5f5f7' : '#18181b');
          fgCtx.font = '700 ' + (21 * sc) + 'px "SF Pro Display", -apple-system, sans-serif';
          fgCtx.textAlign = 'center';
          fgCtx.textBaseline = 'middle';
          if (p > 0.52) {
            fgCtx.shadowColor = 'rgba(0,60,140,0.28)';
            fgCtx.shadowBlur = 6 * sc;
          }
          fgCtx.fillText(pctInt + '%', mainX, cy + 1 * sc);
          fgCtx.restore();
        }

        // 3) Completed mint-green '✓ Uploaded' pill + detached circular '↗' action orb
        if (mDone > 0.25) {
          const alpha = FORMA.clamp((mDone - 0.25) / 0.75, 0, 1);
          fgCtx.save();
          fgCtx.globalAlpha = alpha;

          // Crisp bright white glass pill with delicate mint accent border
          fgCtx.beginPath();
          fgCtx.roundRect(mainX - curW * 0.5, cy - curH * 0.5, curW, curH, curR);
          fgCtx.fillStyle = dark ? 'rgba(48,209,88,0.14)' : 'rgba(52,199,89,0.045)';
          fgCtx.fill();
          fgCtx.strokeStyle = dark ? 'rgba(48,209,88,0.36)' : 'rgba(255,255,255,0.96)';
          fgCtx.lineWidth = 1.4;
          fgCtx.stroke();

          // Green checkmark + 'Uploaded'
          const gx = mainX - 46 * sc;
          fgCtx.strokeStyle = dark ? '#30d158' : '#248a3d';
          fgCtx.lineWidth = 2.4 * sc;
          fgCtx.lineCap = 'round';
          fgCtx.lineJoin = 'round';
          fgCtx.beginPath();
          fgCtx.moveTo(gx - 5 * sc, cy + 0.5 * sc);
          fgCtx.lineTo(gx - 1 * sc, cy + 4.8 * sc);
          fgCtx.lineTo(gx + 6 * sc, cy - 4.5 * sc);
          fgCtx.stroke();

          fgCtx.fillStyle = dark ? '#4ade80' : '#1f7a36';
          fgCtx.font = '700 ' + (16.5 * sc) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
          fgCtx.textAlign = 'left';
          fgCtx.textBaseline = 'middle';
          fgCtx.fillText('Uploaded', gx + 14 * sc, cy + 0.5 * sc);

          // Detached circular '↗' glyph
          fgCtx.strokeStyle = dark ? '#0091ff' : accent;
          fgCtx.lineWidth = 2.1 * sc;
          fgCtx.beginPath();
          fgCtx.moveTo(budX - 4.5 * sc, cy + 4.5 * sc);
          fgCtx.lineTo(budX + 4.5 * sc, cy - 4.5 * sc);
          fgCtx.moveTo(budX - 2.5 * sc, cy - 4.5 * sc);
          fgCtx.lineTo(budX + 4.5 * sc, cy - 4.5 * sc);
          fgCtx.lineTo(budX + 4.5 * sc, cy + 2.5 * sc);
          fgCtx.stroke();

          fgCtx.restore();
        }

        fgCtx.restore();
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
    summaryZh: '极简白玻点赞胶囊，触发心动时涌现玫瑰粉液态光晕、微粒烟花迸发与机械垂直翻滚里程表数字。',
    summaryEn: 'Minimalist liquid-glass like pill bursting with rose-pink ambient aura, micro-particles & vertical rolling odometer digits.',
    tags: ['液态玻璃', '苹果风', 'WebGL2'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'refract', labelZh: '折射强度', labelEn: 'Refraction', type: 'range', defaultValue: 0.03, min: 0.012, max: 0.06, step: 0.002 },
      { key: 'accent', labelZh: '心动配色', labelEn: 'Heart Color', type: 'color', defaultValue: '#ff2d55' },
    ],
    html: `<div class="lg-wrap"><canvas id="cv" class="lg-cv"></canvas><canvas id="fg" class="lg-fg"></canvas></div>`,
    css: `
      .lg-wrap { position: relative; width: 100%; height: 100%; overflow: hidden; }
      .lg-cv, .lg-fg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
      .lg-cv { cursor: pointer; touch-action: none; }
      .lg-fg { pointer-events: none; }
    `,
    js: `
      const canvas = document.getElementById('cv');
      const fg = document.getElementById('fg');
      const fgCtx = fg.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2600);

      let count = 128;
      let liked = false;
      const numSpring = new FORMA.Spring(128, { stiffness: 175, damping: 20 });
      const likeSpring = new FORMA.Spring(0, { stiffness: 240, damping: 22 });
      const heartSpring = new FORMA.Spring(1, { stiffness: 380, damping: 14 });
      const pillSpring = new FORMA.Spring(1, { stiffness: 320, damping: 18 });
      const particles = [];
      let lastAuto = -0.35;

      function spawnBurst(cx, cy, pillW, pillH, accent, sc) {
        for (let i = 0; i < 12; i++) {
          const a = (i / 12) * Math.PI * 2 + (Math.random() - 0.5) * 0.25;
          const rx = Math.cos(a) * (pillW * 0.54);
          const ry = Math.sin(a) * (pillH * 0.54);
          const spd = (48 + Math.random() * 52) * sc;
          particles.push({
            x: cx + rx,
            y: cy + ry,
            vx: Math.cos(a) * spd,
            vy: Math.sin(a) * spd - 6 * sc,
            life: 1,
            size: (2.2 + Math.random() * 2.0) * sc,
            color: i % 3 === 0 ? '#ff6b8b' : accent,
          });
        }
      }

      function toggleLike() {
        const w = surface.width || 540, h = surface.height || 350;
        const sc = Math.min(w / 560, h / 350, 1.52);
        const accent = String(FORMA.params.accent || '#ff2d55');
        liked = !liked;
        count = liked ? 129 : 128;
        numSpring.set(count);
        likeSpring.set(liked ? 1 : 0);
        pillSpring.impulse(liked ? 1.4 : -1.0);
        if (liked) {
          heartSpring.impulse(7.2);
          spawnBurst(w * 0.5, h * 0.5, 198 * sc, 76 * sc, accent, sc);
        } else {
          heartSpring.impulse(-3.0);
        }
      }

      canvas.addEventListener('click', () => {
        toggleLike();
        idle.markInput();
      });
      window.addEventListener('resize', () => surface.resize());
      FORMA.onUpdate(() => {});

      function traceHeart(ctx, x, y, size) {
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(size, size);
        ctx.beginPath();
        ctx.moveTo(0, 0.36);
        ctx.bezierCurveTo(-0.56, -0.02, -0.64, -0.56, -0.26, -0.56);
        ctx.bezierCurveTo(-0.08, -0.56, 0, -0.40, 0, -0.30);
        ctx.bezierCurveTo(0, -0.40, 0.08, -0.56, 0.26, -0.56);
        ctx.bezierCurveTo(0.64, -0.56, 0.56, -0.02, 0, 0.36);
        ctx.closePath();
        ctx.restore();
      }

      FORMA.createLoop(({ dt, elapsed }) => {
        surface.resize();
        const w = surface.width, h = surface.height, dpr = surface.dpr;
        if (fg.width !== canvas.width || fg.height !== canvas.height) {
          fg.width = canvas.width; fg.height = canvas.height;
        }
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#ff2d55');

        if (idle.idle && elapsed - lastAuto > 1.35) {
          lastAuto = elapsed;
          toggleLike();
        }

        const val = numSpring.step(dt);
        const lk = FORMA.clamp(likeSpring.step(dt), 0, 1);
        const hSc = FORMA.clamp(heartSpring.step(dt), 0.72, 1.48);
        const pSc = FORMA.clamp(pillSpring.step(dt), 0.94, 1.08);

        for (let i = particles.length - 1; i >= 0; i--) {
          const pt = particles[i];
          pt.x += pt.vx * dt;
          pt.y += pt.vy * dt;
          pt.vx *= Math.pow(0.28, dt);
          pt.vy *= Math.pow(0.28, dt);
          pt.life -= dt * 1.35;
          if (pt.life <= 0) particles.splice(i, 1);
        }

        const sc = Math.min(w / 560, h / 350, 1.52);
        const cx = w * 0.5, cy = h * 0.5;
        const pillW = 198 * sc * pSc;
        const pillH = 76 * sc * pSc;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#040406' : '#f5f6fa';
          ctx.fillRect(0, 0, bw, bh);

          // Tight luminous rose ambient halo radiating smoothly when liked
          if (lk > 0.01) {
            const g = ctx.createRadialGradient(cx, cy, 10 * sc, cx, cy, 102 * sc);
            g.addColorStop(0, accent + (dark ? '34' : '1d'));
            g.addColorStop(0.55, accent + (dark ? '10' : '08'));
            g.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.save();
            ctx.globalAlpha = lk;
            ctx.fillStyle = g;
            ctx.fillRect(0, 0, bw, bh);
            ctx.restore();
          }
        });

        surface.render(
          [{ x: cx, y: cy, w: pillW, h: pillH, r: pillH * 0.5, circle: false }],
          {
            time: elapsed,
            dark,
            glassDark: false,
            smoothK: 0.001,
            bevelWidth: 0.034,
            refract: Number(FORMA.params.refract) || 0.03,
            dispersion: 0.004,
            blurRadius: 1.8,
            tintAlpha: dark ? 0.22 : 0.80,
            accent: lk > 0.4 ? accent : '#94a3b8',
            glowColor: accent,
            glowStrength: lk * 0.24,
          }
        );

        // Foreground: crisp rim, blush tint, radial burst particles, heart glyph & mechanical vertical odometer
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        // Crisp white Liquid Glass rim
        fgCtx.beginPath();
        fgCtx.roundRect(cx - pillW * 0.5 + 0.75, cy - pillH * 0.5 + 0.75, pillW - 1.5, pillH - 1.5, pillH * 0.5);
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.18)' : 'rgba(255,255,255,0.96)';
        fgCtx.lineWidth = 1.4;
        fgCtx.stroke();

        // Delicate luminous rose blush inside pill when liked
        if (lk > 0.02) {
          fgCtx.save();
          fgCtx.globalAlpha = lk;
          fgCtx.beginPath();
          fgCtx.roundRect(cx - pillW * 0.5, cy - pillH * 0.5, pillW, pillH, pillH * 0.5);
          fgCtx.fillStyle = dark ? 'rgba(255,45,85,0.18)' : 'rgba(255,45,85,0.07)';
          fgCtx.fill();
          fgCtx.strokeStyle = dark ? 'rgba(255,45,85,0.42)' : 'rgba(255,45,85,0.28)';
          fgCtx.lineWidth = 1.2 * sc;
          fgCtx.stroke();
          fgCtx.restore();
        }

        // Radial burst micro-particles outside pill
        for (const pt of particles) {
          fgCtx.save();
          fgCtx.globalAlpha = FORMA.clamp(pt.life, 0, 1);
          fgCtx.fillStyle = pt.color;
          fgCtx.beginPath();
          fgCtx.arc(pt.x, pt.y, pt.size * (0.4 + pt.life * 0.6), 0, Math.PI * 2);
          fgCtx.fill();
          fgCtx.restore();
        }

        // Heart icon (smooth crossfade between crisp outline & solid rose heart)
        const hx = cx - 44 * sc, hy = cy + 3 * sc;
        const heartSize = 23 * sc * hSc;
        if (lk < 0.98) {
          fgCtx.save();
          fgCtx.globalAlpha = 1 - lk;
          traceHeart(fgCtx, hx, hy, heartSize);
          fgCtx.strokeStyle = dark ? '#a1a1a6' : '#52525b';
          fgCtx.lineWidth = 2.1 * sc;
          fgCtx.lineJoin = 'round';
          fgCtx.stroke();
          fgCtx.restore();
        }
        if (lk > 0.02) {
          fgCtx.save();
          fgCtx.globalAlpha = lk;
          traceHeart(fgCtx, hx, hy, heartSize);
          fgCtx.fillStyle = accent;
          fgCtx.fill();
          fgCtx.restore();
        }

        // Mechanical vertical rolling odometer digits
        const floorVal = Math.floor(val);
        const frac = val - floorVal;
        const str0 = String(floorVal);
        const str1 = String(floorVal + 1);
        const maxLen = Math.max(str0.length, str1.length);
        const s0 = str0.padStart(maxLen, ' ');
        const s1 = str1.padStart(maxLen, ' ');

        const digitW = 16.5 * sc;
        const clipH = 34 * sc;
        const reelStep = 40 * sc;
        const startX = cx - 8 * sc;

        fgCtx.save();
        fgCtx.beginPath();
        fgCtx.rect(startX - 4 * sc, cy - clipH * 0.5, maxLen * digitW + 10 * sc, clipH);
        fgCtx.clip();

        fgCtx.font = '700 ' + (25 * sc) + 'px "SF Pro Display", -apple-system, sans-serif';
        fgCtx.textAlign = 'center';
        fgCtx.textBaseline = 'middle';
        fgCtx.fillStyle = lk > 0.5 ? accent : (dark ? '#f5f5f7' : '#18181b');

        for (let d = 0; d < maxLen; d++) {
          const dx = startX + (d + 0.5) * digitW;
          const c0 = s0[d], c1 = s1[d];
          if (c0 === c1 || frac < 0.005) {
            fgCtx.globalAlpha = 1;
            fgCtx.fillText(c0, dx, cy + 1 * sc);
          } else if (frac > 0.995) {
            fgCtx.globalAlpha = 1;
            fgCtx.fillText(c1, dx, cy + 1 * sc);
          } else {
            const off = frac * reelStep;
            const a0 = Math.max(0, 1 - frac * 1.45);
            const a1 = Math.max(0, (frac - 0.15) * 1.18);
            if (a0 > 0.01) {
              fgCtx.globalAlpha = a0;
              fgCtx.fillText(c0, dx, cy + 1 * sc - off);
            }
            if (a1 > 0.01) {
              fgCtx.globalAlpha = a1;
              fgCtx.fillText(c1, dx, cy + 1 * sc + reelStep - off);
            }
            fgCtx.globalAlpha = 1;
          }
        }
        fgCtx.restore();

        fgCtx.restore();
      });
    `,
  },
];
