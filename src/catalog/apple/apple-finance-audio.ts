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
      const idle = FORMA.createIdleController(canvas, 2600);

      const tiers = [
        { pct: 15, tag: 'Standard', color: '#6155f5', glow: '#7c7aff', bgLight: 'rgba(97,85,245,0.12)', bgDark: 'rgba(124,122,255,0.22)' },
        { pct: 18, tag: 'Good',     color: '#0088ff', glow: '#2997ff', bgLight: 'rgba(0,136,255,0.12)', bgDark: 'rgba(0,145,255,0.22)' },
        { pct: 20, tag: 'Popular',  color: '#0088ff', glow: '#38bdf8', bgLight: 'rgba(0,136,255,0.13)', bgDark: 'rgba(0,145,255,0.24)' },
        { pct: 25, tag: 'Generous', color: '#248a3d', glow: '#34c759', bgLight: 'rgba(52,199,89,0.14)', bgDark: 'rgba(48,209,88,0.22)' },
      ];
      let sel = 0;
      const idxSpring = new FORMA.Spring(0, { stiffness: 280, damping: 24 });
      const totalSpring = new FORMA.Spring(46, { stiffness: 210, damping: 24 });
      const tipSpring = new FORMA.Spring(6, { stiffness: 210, damping: 24 });
      const hoverSpring = new FORMA.Spring(0, { stiffness: 220, damping: 24 });
      let ptr = { x: 0, y: 0, inside: false };
      let dragging = false;
      let nextAutoAt = 1.9;

      function hexToRgb(hex) {
        const c = hex.replace('#', '');
        const n = parseInt(c, 16);
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }
      function rgbToHex(r, g, b) {
        const to2 = (v) => Math.round(FORMA.clamp(v, 0, 255)).toString(16).padStart(2, '0');
        return '#' + to2(r) + to2(g) + to2(b);
      }
      const glowR = new FORMA.Spring(hexToRgb(tiers[0].glow)[0], { stiffness: 120, damping: 20 });
      const glowG = new FORMA.Spring(hexToRgb(tiers[0].glow)[1], { stiffness: 120, damping: 20 });
      const glowB = new FORMA.Spring(hexToRgb(tiers[0].glow)[2], { stiffness: 120, damping: 20 });

      function getLayout(w, h) {
        const sc = Math.min(w / 525, h / 328, 1.85);
        const cx = w * 0.5, cy = h * 0.5;
        const cardW = 278 * sc, cardH = 128 * sc;
        const barW = 278 * sc, barH = 46 * sc;
        const gap = 16 * sc;
        const totalH = cardH + gap + barH;
        const cardY = cy - totalH * 0.5 + cardH * 0.5;
        const barY = cardY + cardH * 0.5 + gap + barH * 0.5;
        return { sc, cx, cy, cardW, cardH, cardY, barW, barH, barY };
      }

      function setTier(i) {
        sel = FORMA.clamp(i, 0, tiers.length - 1);
        idxSpring.set(sel);
        const rgb = hexToRgb(tiers[sel].glow);
        glowR.set(rgb[0]); glowG.set(rgb[1]); glowB.set(rgb[2]);
      }

      function pickFromX(clientX) {
        const rect = canvas.getBoundingClientRect();
        const L = getLayout(rect.width, rect.height);
        const left = L.cx - L.barW * 0.5;
        const t = FORMA.clamp((clientX - rect.left - left) / L.barW, 0, 0.999);
        setTier(Math.floor(t * tiers.length));
        idle.markInput();
      }

      canvas.addEventListener('pointerdown', (e) => {
        dragging = true;
        canvas.setPointerCapture(e.pointerId);
        const rect = canvas.getBoundingClientRect();
        ptr.x = e.clientX - rect.left;
        ptr.y = e.clientY - rect.top;
        ptr.inside = true;
        hoverSpring.set(1);
        pickFromX(e.clientX);
      });
      canvas.addEventListener('pointermove', (e) => {
        const rect = canvas.getBoundingClientRect();
        ptr.x = e.clientX - rect.left;
        ptr.y = e.clientY - rect.top;
        ptr.inside = true;
        hoverSpring.set(1);
        if (dragging) pickFromX(e.clientX);
      });
      canvas.addEventListener('pointerleave', () => {
        ptr.inside = false;
        hoverSpring.set(0);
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

        if (idle.idle && !dragging && elapsed >= nextAutoAt) {
          nextAutoAt = elapsed + 2.05;
          setTier((sel + 1) % tiers.length);
        }

        const idx = idxSpring.step(dt);
        const hov = hoverSpring.step(dt);
        const curGlowHex = rgbToHex(glowR.step(dt), glowG.step(dt), glowB.step(dt));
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
        const stretch = 1 + Math.min(Math.abs(idxSpring.velocity) * 0.024, 0.22);
        const refractPx = (Number(FORMA.params.refract) || 0.028) * 620 * sc;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#040406' : '#ffffff';
          ctx.fillRect(0, 0, bw, bh);

          // Soft reactive aura behind card and active segment
          const g = ctx.createRadialGradient(cx, cardY + 10 * sc, 10 * sc, cx, cardY + 12 * sc, cardW * 0.62);
          g.addColorStop(0, curGlowHex + (dark ? '26' : '15'));
          g.addColorStop(0.65, curGlowHex + (dark ? '0c' : '06'));
          g.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, bw, bh);

          // Subtle recessed segmented pill track
          ctx.beginPath();
          ctx.roundRect(barL, barY - barH * 0.5, barW, barH, barH * 0.5);
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.065)' : '#f2f3f7';
          ctx.fill();
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.10)' : 'rgba(15,23,42,0.055)';
          ctx.lineWidth = 1;
          ctx.stroke();

          // Percentage labels baked in track so crystal WebGL2 thumb optically refracts & magnifies them
          tiers.forEach((t, i) => {
            const ox = barL + segW * (i + 0.5);
            const focus = Math.max(0, 1 - Math.abs(i - idx) * 1.45);
            ctx.fillStyle = focus > 0.45
              ? (dark ? t.glow : t.color)
              : (dark ? 'rgba(245,245,247,0.52)' : '#6e6e73');
            ctx.font = (focus > 0.45 ? '700 ' : '600 ') + ((12.5 + focus * 1.0) * sc) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(t.pct + '%', ox, barY + 0.5 * sc);
          });
        });

        const thumbW = segW - 7 * sc;
        const thumbH = barH - 7 * sc;
        const motion = Math.min(Math.abs(idxSpring.velocity) * 0.42, 1);
        surface.renderLayers(
          [
            {
              x: lensX, y: barY, w: thumbW, h: thumbH, r: thumbH * 0.5,
              sx: stretch, sy: 1 / Math.sqrt(stretch),
              refract: (6 + motion * 16) * sc, dispersion: 0.14 + motion * 0.26, frost: 0.0, bevel: (7.5 + motion * 5.5) * sc,
              tintColor: curGlowHex, tintMix: 0.04 + motion * 0.08, tintAlpha: dark ? 0.18 : (0.62 - motion * 0.48),
              glowColor: curGlowHex, glowStrength: 0.28 + motion * 0.18,
              convexMag: 0.02 + motion * 0.22, rimOutline: 0.26, shadowScale: 0.72,
              lightX: ptr.x, lightY: ptr.y, lightR: 52 * sc, lightAlpha: hov * 0.55,
            },
            {
              x: cx, y: cardY, w: cardW, h: cardH, r: 24 * sc,
              refract: refractPx * 0.85, dispersion: 0.15, frost: 1.8, bevel: 16 * sc,
              tintAlpha: dark ? 0.22 : 0.78,
              glowColor: curGlowHex, glowStrength: 0.24,
              rimOutline: 0.28, shadowScale: 0.90,
              lightX: ptr.x, lightY: ptr.y, lightR: 72 * sc, lightAlpha: hov * 0.45,
            },
          ],
          {
            dark,
            shadowMul: 1.05,
            shadowY: 10 * sc,
            hitBoxes: [
              { x: cx - cardW * 0.5, y: cardY - cardH * 0.5, w: cardW, h: cardH },
              { x: barL, y: barY - barH * 0.5, w: barW, h: barH },
            ],
          }
        );

        // Crisp foreground typography & card header
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        const cL = cx - cardW * 0.5;
        const cT = cardY - cardH * 0.5;

        // Top-left card glyph + APPLE PAY · TOTAL
        const iconX = cL + 18 * sc;
        const iconY = cT + 23 * sc;
        fgCtx.strokeStyle = dark ? '#98989d' : '#86868b';
        fgCtx.lineWidth = 1.25 * sc;
        fgCtx.beginPath();
        fgCtx.roundRect(iconX, iconY - 4.8 * sc, 13 * sc, 9.6 * sc, 2 * sc);
        fgCtx.stroke();
        fgCtx.beginPath();
        fgCtx.moveTo(iconX, iconY - 1.5 * sc);
        fgCtx.lineTo(iconX + 13 * sc, iconY - 1.5 * sc);
        fgCtx.stroke();

        fgCtx.fillStyle = dark ? '#98989d' : '#71717a';
        fgCtx.font = '600 ' + (8.8 * sc) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        fgCtx.textAlign = 'left';
        fgCtx.textBaseline = 'middle';
        fgCtx.fillText(split > 1 ? 'APPLE PAY · PER PERSON' : 'APPLE PAY · TOTAL', iconX + 18 * sc, iconY + 0.5 * sc);

        // Top-right badge pill
        const badgeText = tier.pct + '% · ' + tier.tag;
        fgCtx.font = '600 ' + (8.8 * sc) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        const bwText = fgCtx.measureText(badgeText).width;
        const bpW = bwText + 15 * sc, bpH = 18.5 * sc;
        const bpX = cL + cardW - 16 * sc - bpW;
        const bpY = iconY - bpH * 0.5;
        fgCtx.beginPath();
        fgCtx.roundRect(bpX, bpY, bpW, bpH, bpH * 0.5);
        fgCtx.fillStyle = dark ? tier.bgDark : tier.bgLight;
        fgCtx.fill();
        fgCtx.fillStyle = dark ? tier.glow : tier.color;
        fgCtx.textAlign = 'center';
        fgCtx.fillText(badgeText, bpX + bpW * 0.5, iconY + 0.4 * sc);

        // Center bold tabular total
        fgCtx.fillStyle = dark ? '#f5f5f7' : '#111114';
        fgCtx.font = '700 ' + (35 * sc) + 'px "SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif';
        fgCtx.textAlign = 'center';
        fgCtx.textBaseline = 'middle';
        fgCtx.fillText('$' + dispTotal.toFixed(2), cx, cardY + 2 * sc);

        // Bottom subtotal & colored tip readout (clean, no divider line)
        const subY = cT + cardH - 22 * sc;
        const leftStr = 'Subtotal $' + bill.toFixed(0) + (split > 1 ? ' (' + split + '×)' : '') + ' · Tip ';
        const rightStr = '$' + dispTip.toFixed(2);
        fgCtx.font = '500 ' + (10.5 * sc) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        const w1 = fgCtx.measureText(leftStr).width;
        fgCtx.font = '700 ' + (10.5 * sc) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        const w2 = fgCtx.measureText(rightStr).width;
        const startX = cx - (w1 + w2) * 0.5;

        fgCtx.textAlign = 'left';
        fgCtx.fillStyle = dark ? '#98989d' : '#71717a';
        fgCtx.font = '500 ' + (10.5 * sc) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        fgCtx.fillText(leftStr, startX, subY);
        fgCtx.fillStyle = dark ? tier.glow : tier.color;
        fgCtx.font = '700 ' + (10.5 * sc) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        fgCtx.fillText(rightStr, startX + w1, subY);

        // Delicate colored specular rim ring on active crystal thumb
        const pW = thumbW * stretch;
        const pH = thumbH / Math.sqrt(stretch);
        fgCtx.beginPath();
        fgCtx.roundRect(lensX - pW * 0.5 + 0.5, barY - pH * 0.5 + 0.5, pW - 1, pH - 1, pH * 0.5);
        fgCtx.strokeStyle = curGlowHex + (dark ? '58' : '44');
        fgCtx.lineWidth = 1.2 * sc;
        fgCtx.stroke();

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
      const idle = FORMA.createIdleController(canvas, 2800);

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

      let sel = 0;
      const tabSpring = new FORMA.Spring(0, { stiffness: 270, damping: 24 });
      const priceSpring = new FORMA.Spring(ranges[0].price, { stiffness: 195, damping: 23 });
      const pctSpring = new FORMA.Spring(ranges[0].pct, { stiffness: 195, damping: 23 });
      const deltaSpring = new FORMA.Spring(ranges[0].delta, { stiffness: 195, damping: 23 });
      const ptSprings = ranges[0].pts.map((v) => new FORMA.Spring(v, { stiffness: 170, damping: 21 }));
      const hoverSpring = new FORMA.Spring(0, { stiffness: 220, damping: 24 });
      let ptr = { x: 0, y: 0, inside: false };
      let scrubT = -1;
      let dragging = false;
      let nextAutoAt = 2.8;

      function getLayout(w, h) {
        const sc = Math.min(w / 518, h / 324, 1.85);
        const cx = w * 0.5, cy = h * 0.5;
        const cardW = 276 * sc, cardH = 178 * sc;
        const left = cx - cardW * 0.5, top = cy - cardH * 0.5;
        const barW = cardW - 30 * sc, barH = 29 * sc;
        const barL = cx - barW * 0.5, barY = top + cardH - 25 * sc;
        const chartL = left + 18 * sc, chartR = left + cardW - 18 * sc;
        const chartT = top + 68 * sc, chartB = barY - 21 * sc;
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

      function handlePointerScrub(x, y, L) {
        const inCard = x >= L.left && x <= L.left + L.cardW && y >= L.top && y <= L.top + L.cardH;
        const inChart = x >= L.chartL - 6 * L.sc && x <= L.chartR + 6 * L.sc && y >= L.top + 36 * L.sc && y <= L.barY - L.barH * 0.6;
        if (inChart) {
          scrubT = FORMA.clamp((x - L.chartL) / (L.chartR - L.chartL), 0, 1);
        } else if (!dragging && !inCard) {
          scrubT = -1;
        }
      }

      canvas.addEventListener('pointerdown', (e) => {
        const rect = canvas.getBoundingClientRect();
        const L = getLayout(rect.width, rect.height);
        const x = e.clientX - rect.left, y = e.clientY - rect.top;
        ptr.x = x; ptr.y = y; ptr.inside = true;
        hoverSpring.set(1);
        idle.markInput();
        if (y >= L.barY - L.barH * 0.7) {
          const i = Math.floor(FORMA.clamp((x - L.barL) / L.barW, 0, 0.999) * ranges.length);
          scrubT = -1;
          selectTab(i);
        } else {
          dragging = true;
          canvas.setPointerCapture(e.pointerId);
          scrubT = FORMA.clamp((x - L.chartL) / (L.chartR - L.chartL), 0, 1);
        }
      });
      canvas.addEventListener('pointermove', (e) => {
        const rect = canvas.getBoundingClientRect();
        const L = getLayout(rect.width, rect.height);
        const x = e.clientX - rect.left, y = e.clientY - rect.top;
        ptr.x = x; ptr.y = y; ptr.inside = true;
        hoverSpring.set(1);
        if (dragging) {
          scrubT = FORMA.clamp((x - L.chartL) / (L.chartR - L.chartL), 0, 1);
          idle.markInput();
        } else {
          handlePointerScrub(x, y, L);
        }
      });
      canvas.addEventListener('pointerleave', () => {
        ptr.inside = false;
        hoverSpring.set(0);
        if (!dragging) scrubT = -1;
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
        const vol = Number(FORMA.params.volatility) || 1.0;

        if (idle.idle && !dragging && scrubT < 0 && elapsed >= nextAutoAt) {
          nextAutoAt = elapsed + 2.5;
          selectTab((sel + 1) % ranges.length);
        }

        const tabPos = tabSpring.step(dt);
        const curPrice = priceSpring.step(dt);
        const curPct = pctSpring.step(dt);
        const curDelta = deltaSpring.step(dt);
        const hov = hoverSpring.step(dt);
        const pts = ptSprings.map((s) => {
          const base = s.step(dt);
          return FORMA.clamp(0.5 + (base - 0.5) * vol, 0.1, 0.94);
        });

        // Sample smooth interpolated value along curve when scrubbing
        function samplePt(t) {
          const fIdx = t * (pts.length - 1);
          const i0 = Math.floor(fIdx);
          const i1 = Math.min(pts.length - 1, i0 + 1);
          return FORMA.lerp(pts[i0], pts[i1], fIdx - i0);
        }

        const scrubVal = scrubT >= 0 ? samplePt(scrubT) : pts[pts.length - 1];
        const endVal = pts[pts.length - 1];
        const priceOffset = scrubT >= 0 ? (scrubVal - endVal) * 3.8 : 0;
        const dispPrice = curPrice + priceOffset;
        const dispDelta = curDelta + priceOffset;
        const basePrice = Math.max(1, curPrice - curDelta);
        const dispPct = (dispDelta / basePrice) * 100;

        const up = dispPct >= 0;
        const sigColor = up ? (dark ? '#30d158' : '#1fa647') : (dark ? '#ff4245' : '#ef4444');
        const glowHex = up ? '#34c759' : '#ff383c';

        const L = getLayout(w, h);
        const { sc, cx, cy, cardW, cardH, left, top, barW, barH, barL, barY, chartL, chartR, chartT, chartB } = L;
        const chartW = chartR - chartL, chartH = chartB - chartT;
        const segW = barW / ranges.length;
        const lensX = barL + segW * (tabPos + 0.5);
        const stretch = 1 + Math.min(Math.abs(tabSpring.velocity) * 0.024, 0.20);
        const refractPx = (Number(FORMA.params.refract) || 0.028) * 620 * sc;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#040406' : '#efeff4';
          ctx.fillRect(0, 0, bw, bh);

          // Luminous emerald/coral ambient aura cradling the glass card
          const g = ctx.createRadialGradient(cx, cy, 12 * sc, cx, cy, cardW * 0.68);
          g.addColorStop(0, glowHex + (dark ? '2c' : '1d'));
          g.addColorStop(0.65, glowHex + (dark ? '10' : '08'));
          g.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, bw, bh);
        });

        const pillW = segW - 6 * sc;
        const pillH = barH - 6 * sc;
        surface.renderLayers(
          [
            {
              x: lensX, y: barY, w: pillW, h: pillH, r: pillH * 0.5,
              sx: stretch, sy: 1 / Math.sqrt(stretch),
              refract: refractPx * 0.85, dispersion: 0.20, frost: 0.0, bevel: 10 * sc,
              tintColor: glowHex, tintMix: 0.14, tintAlpha: dark ? 0.20 : 0.72,
              glowColor: glowHex, glowStrength: 0.28,
              convexMag: 0.14, rimOutline: 0.26, shadowScale: 0.55,
              lightX: ptr.x, lightY: ptr.y, lightR: 45 * sc, lightAlpha: hov * 0.45,
            },
            {
              x: cx, y: cy, w: cardW, h: cardH, r: 24 * sc,
              refract: refractPx, dispersion: 0.18, frost: 2.0, bevel: 18 * sc,
              tintAlpha: dark ? 0.22 : 0.78,
              glowColor: glowHex, glowStrength: 0.46,
              rimOutline: 0.30, shadowScale: 0.95,
              lightX: ptr.x, lightY: ptr.y, lightR: 78 * sc, lightAlpha: hov * 0.42,
            },
          ],
          {
            dark,
            shadowMul: 1.08,
            shadowY: 10 * sc,
            hitBoxes: [{ x: left, y: top, w: cardW, h: cardH }],
          }
        );

        // Crisp foreground layer
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        // Subtle tinted upper wash inside card
        fgCtx.save();
        fgCtx.beginPath();
        fgCtx.roundRect(left + 1.5, top + 1.5, cardW - 3, cardH - 3, 23 * sc);
        fgCtx.clip();
        const tintG = fgCtx.createLinearGradient(left, top, left, chartB);
        tintG.addColorStop(0, up ? (dark ? 'rgba(48,209,88,0.08)' : 'rgba(52,199,89,0.055)') : (dark ? 'rgba(255,66,69,0.08)' : 'rgba(255,56,60,0.055)'));
        tintG.addColorStop(1, 'rgba(0,0,0,0)');
        fgCtx.fillStyle = tintG;
        fgCtx.fillRect(left, top, cardW, cardH);
        fgCtx.restore();

        // Header: AAPL Apple Inc.
        fgCtx.textAlign = 'left';
        fgCtx.textBaseline = 'alphabetic';
        fgCtx.fillStyle = dark ? '#f5f5f7' : '#111114';
        fgCtx.font = '700 ' + (12.5 * sc) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        fgCtx.fillText('AAPL', left + 18 * sc, top + 27 * sc);
        const symW = fgCtx.measureText('AAPL').width;
        fgCtx.fillStyle = dark ? '#8e8e93' : '#86868b';
        fgCtx.font = '500 ' + (9.8 * sc) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        fgCtx.fillText('Apple Inc.', left + 18 * sc + symW + 5 * sc, top + 27 * sc);

        // Price readout
        fgCtx.fillStyle = dark ? '#f5f5f7' : '#111114';
        fgCtx.font = '700 ' + (23.5 * sc) + 'px "SF Pro Display", -apple-system, sans-serif';
        fgCtx.fillText('$' + dispPrice.toFixed(2), left + 18 * sc, top + 53 * sc);

        // Top-right delta pill
        const pctStr = (up ? '▲+' : '▼') + dispPct.toFixed(2) + '%';
        fgCtx.font = '700 ' + (9.6 * sc) + 'px "SF Mono", ui-monospace, monospace';
        const pillTextW = fgCtx.measureText(pctStr).width;
        const pW = pillTextW + 16 * sc, pH = 19.5 * sc;
        const pX = left + cardW - 18 * sc - pW;
        const pY = top + 15 * sc;
        fgCtx.beginPath();
        fgCtx.roundRect(pX, pY, pW, pH, pH * 0.5);
        fgCtx.fillStyle = up
          ? (dark ? 'rgba(48,209,88,0.20)' : 'rgba(52,199,89,0.16)')
          : (dark ? 'rgba(255,66,69,0.20)' : 'rgba(255,56,60,0.15)');
        fgCtx.fill();
        fgCtx.fillStyle = up ? (dark ? '#30d158' : '#15803d') : (dark ? '#ff4245' : '#dc2626');
        fgCtx.textAlign = 'center';
        fgCtx.textBaseline = 'middle';
        fgCtx.fillText(pctStr, pX + pW * 0.5, pY + pH * 0.5 + 0.4 * sc);

        // Dollar delta below pill
        fgCtx.textAlign = 'right';
        fgCtx.textBaseline = 'alphabetic';
        fgCtx.fillStyle = dark ? '#8e8e93' : '#71717a';
        fgCtx.font = '600 ' + (9 * sc) + 'px "SF Mono", ui-monospace, monospace';
        fgCtx.fillText((dispDelta >= 0 ? '+$' : '-$') + Math.abs(dispDelta).toFixed(2), left + cardW - 19 * sc, pY + pH + 12.5 * sc);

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
        fgCtx.lineWidth = 2.1 * sc;
        fgCtx.lineCap = 'round';
        fgCtx.lineJoin = 'round';
        fgCtx.stroke();

        // Live endpoint or active scrub dot + vertical hairline
        const activePt = scrubT >= 0
          ? { x: chartL + scrubT * chartW, y: chartB - scrubVal * chartH }
          : coords[coords.length - 1];
        if (scrubT >= 0) {
          fgCtx.beginPath();
          fgCtx.moveTo(activePt.x, chartT - 2 * sc);
          fgCtx.lineTo(activePt.x, chartB);
          fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.20)' : 'rgba(15,23,42,0.16)';
          fgCtx.lineWidth = 1;
          fgCtx.stroke();
        }
        fgCtx.beginPath();
        fgCtx.arc(activePt.x, activePt.y, 6.2 * sc, 0, Math.PI * 2);
        fgCtx.fillStyle = up ? 'rgba(52,199,89,0.22)' : 'rgba(255,56,60,0.22)';
        fgCtx.fill();
        fgCtx.beginPath();
        fgCtx.arc(activePt.x, activePt.y, 3.4 * sc, 0, Math.PI * 2);
        fgCtx.fillStyle = '#ffffff';
        fgCtx.fill();
        fgCtx.beginPath();
        fgCtx.arc(activePt.x, activePt.y, 2.2 * sc, 0, Math.PI * 2);
        fgCtx.fillStyle = sigColor;
        fgCtx.fill();

        // Segmented timeframe track (cutout around active thumb so WebGL2 glass pill shines cleanly)
        const tW = pillW * stretch, tH = pillH / Math.sqrt(stretch);
        fgCtx.save();
        fgCtx.beginPath();
        fgCtx.roundRect(barL, barY - barH * 0.5, barW, barH, barH * 0.5);
        fgCtx.roundRect(lensX - tW * 0.5, barY - tH * 0.5, tW, tH, tH * 0.5);
        fgCtx.fillStyle = dark ? 'rgba(255,255,255,0.06)' : 'rgba(118,118,128,0.08)';
        fgCtx.fill('evenodd');
        fgCtx.restore();

        // Crisp luminous rim highlight around active glass thumb
        fgCtx.beginPath();
        fgCtx.roundRect(lensX - tW * 0.5 + 0.5, barY - tH * 0.5 + 0.5, tW - 1, tH - 1, tH * 0.5);
        fgCtx.strokeStyle = up ? (dark ? 'rgba(48,209,88,0.42)' : 'rgba(52,199,89,0.34)') : (dark ? 'rgba(255,66,69,0.42)' : 'rgba(255,56,60,0.34)');
        fgCtx.lineWidth = 1.1 * sc;
        fgCtx.stroke();

        ranges.forEach((r, i) => {
          const rx = barL + segW * (i + 0.5);
          const focus = Math.max(0, 1 - Math.abs(i - tabPos) * 1.5);
          const isActive = focus > 0.5;
          fgCtx.fillStyle = isActive
            ? (dark ? '#ffffff' : '#111114')
            : (dark ? 'rgba(245,245,247,0.48)' : '#71717a');
          fgCtx.font = (isActive ? '700 ' : '600 ') + (9.8 * sc) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
          fgCtx.textAlign = 'center';
          fgCtx.textBaseline = 'middle';
          fgCtx.fillText(r.label, rx, barY + 0.4 * sc);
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
      const idle = FORMA.createIdleController(canvas, 2600);

      const meta = {
        USD: { sym: '$', name: 'US Dollar',    bgLight: '#dbeeff', bgDark: 'rgba(0,145,255,0.25)',  col: '#0088ff', colDark: '#0091ff' },
        EUR: { sym: '€', name: 'Euro',         bgLight: '#e3e4ff', bgDark: 'rgba(109,124,255,0.28)', col: '#6155f5', colDark: '#818cf8' },
        JPY: { sym: '¥', name: 'Japanese Yen', bgLight: '#ffedd5', bgDark: 'rgba(255,146,48,0.25)', col: '#ea580c', colDark: '#fb923c' },
        CNY: { sym: '¥', name: 'Chinese Yuan', bgLight: '#fee2e2', bgDark: 'rgba(255,66,69,0.25)',  col: '#e11d48', colDark: '#fb7185' },
      };
      const rates = { EUR: 0.924, JPY: 152.4, CNY: 7.24 };

      let flipped = true;
      const flipSpring = new FORMA.Spring(1, { stiffness: 250, damping: 23 });
      const amtSpring = new FORMA.Spring(100, { stiffness: 185, damping: 22 });
      const hoverSpring = new FORMA.Spring(0, { stiffness: 220, damping: 24 });
      let ptr = { x: 0, y: 0, inside: false };
      let downPt = { x: 0, y: 0 };
      let nextAutoAt = 1.9;

      canvas.addEventListener('pointerdown', (e) => {
        const rect = canvas.getBoundingClientRect();
        ptr.x = e.clientX - rect.left; ptr.y = e.clientY - rect.top; ptr.inside = true;
        downPt.x = e.clientX; downPt.y = e.clientY;
        hoverSpring.set(1);
      });
      canvas.addEventListener('click', (e) => {
        if (Math.hypot(e.clientX - downPt.x, e.clientY - downPt.y) > 14) return;
        flipped = !flipped;
        flipSpring.set(flipped ? 1 : 0);
        idle.markInput();
      });
      canvas.addEventListener('pointermove', (e) => {
        const rect = canvas.getBoundingClientRect();
        ptr.x = e.clientX - rect.left; ptr.y = e.clientY - rect.top; ptr.inside = true;
        hoverSpring.set(1);
      });
      canvas.addEventListener('pointerleave', () => {
        ptr.inside = false;
        hoverSpring.set(0);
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

        if (idle.idle && elapsed >= nextAutoAt) {
          nextAutoAt = elapsed + 2.2;
          flipped = !flipped;
          flipSpring.set(flipped ? 1 : 0);
        }

        const f = flipSpring.step(dt);
        const hov = hoverSpring.step(dt);
        const pair = String(FORMA.params.pair || 'EUR');
        const rate = rates[pair] || 0.924;
        const targetAmt = Number(FORMA.params.amount) || 100;
        amtSpring.set(targetAmt);
        const baseAmt = amtSpring.step(dt);

        const sc = Math.min(w / 525, h / 328, 1.85);
        const cx = w * 0.5, cy = h * 0.5;
        const cardW = 248 * sc, rowH = 60 * sc, gap = 8 * sc;
        const slotTop = cy - (rowH + gap) * 0.5;
        const slotBot = cy + (rowH + gap) * 0.5;

        const usdY = FORMA.lerp(slotTop, slotBot, f);
        const pairY = FORMA.lerp(slotBot, slotTop, f);
        const swapPulse = Math.sin(FORMA.clamp(f, 0, 1) * Math.PI);
        const orbR = (18.5 + swapPulse * 2.4 + hov * 0.8) * sc;
        const refractPx = (Number(FORMA.params.refract) || 0.028) * 620 * sc;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#040406' : '#ffffff';
          ctx.fillRect(0, 0, bw, bh);

          // Soft ambient studio light behind twin glass capsules
          const g = ctx.createRadialGradient(cx, cy, 10 * sc, cx, cy, cardW * 0.62);
          g.addColorStop(0, dark ? 'rgba(97,85,245,0.22)' : 'rgba(97,85,245,0.10)');
          g.addColorStop(0.65, dark ? 'rgba(0,145,255,0.10)' : 'rgba(0,136,255,0.05)');
          g.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, bw, bh);
        });

        const glowHex = f > 0.5 ? '#6155f5' : '#0088ff';
        surface.renderLayers(
          [
            {
              x: cx, y: cy, r: orbR, circle: true,
              refract: refractPx * 1.05, dispersion: 0.24, frost: 0.0, bevel: 10 * sc,
              tintAlpha: dark ? 0.28 : 0.72,
              glowColor: glowHex, glowStrength: 0.22 + swapPulse * 0.20,
              convexMag: 0.16, rimOutline: 0.30, shadowScale: 0.82,
              lightX: ptr.x, lightY: ptr.y, lightR: 42 * sc, lightAlpha: hov * 0.55,
            },
            {
              x: cx, y: usdY, w: cardW, h: rowH, r: 22 * sc,
              sx: 1 + swapPulse * 0.02, sy: 1 + swapPulse * 0.02,
              refract: refractPx * 0.92, dispersion: 0.16, frost: 1.8, bevel: 16 * sc,
              tintAlpha: dark ? 0.22 : 0.78,
              glowColor: '#0088ff', glowStrength: 0.22,
              rimOutline: 0.30, shadowScale: 0.88,
              lightX: ptr.x, lightY: ptr.y, lightR: 64 * sc, lightAlpha: hov * 0.42,
            },
            {
              x: cx, y: pairY, w: cardW, h: rowH, r: 22 * sc,
              sx: 1 - swapPulse * 0.018, sy: 1 - swapPulse * 0.018,
              refract: refractPx * 0.92, dispersion: 0.16, frost: 1.8, bevel: 16 * sc,
              tintAlpha: dark ? 0.22 : 0.78,
              glowColor: '#6155f5', glowStrength: 0.22,
              rimOutline: 0.30, shadowScale: 0.88,
              lightX: ptr.x, lightY: ptr.y, lightR: 64 * sc, lightAlpha: hov * 0.42,
            },
          ],
          {
            dark,
            shadowMul: 1.05,
            shadowY: 9 * sc,
            hitBoxes: [{ x: cx - cardW * 0.5, y: slotTop - rowH * 0.5, w: cardW, h: rowH * 2 + gap }],
          }
        );

        // Crisp foreground typography, currency badges & center swap arrows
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

          // Circular currency symbol badge
          const bx = left + 27 * sc;
          fgCtx.beginPath();
          fgCtx.arc(bx, y, 14.5 * sc, 0, Math.PI * 2);
          fgCtx.fillStyle = dark ? m.bgDark : m.bgLight;
          fgCtx.fill();
          fgCtx.fillStyle = dark ? m.colDark : m.col;
          fgCtx.font = '700 ' + (12 * sc) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
          fgCtx.textAlign = 'center';
          fgCtx.textBaseline = 'middle';
          fgCtx.fillText(m.sym, bx, y + 0.5 * sc);

          // Code + name
          fgCtx.textAlign = 'left';
          fgCtx.fillStyle = dark ? '#f5f5f7' : '#111114';
          fgCtx.font = '700 ' + (12.5 * sc) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
          fgCtx.fillText(code, left + 49 * sc, y - 6.5 * sc);
          fgCtx.fillStyle = dark ? '#8e8e93' : '#86868b';
          fgCtx.font = '500 ' + (8.8 * sc) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
          fgCtx.fillText(m.name, left + 49 * sc, y + 8 * sc);

          // Right-aligned tabular amount + subtitle
          const dec = code === 'JPY' ? 0 : 2;
          const formatted = val.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec });
          fgCtx.textAlign = 'right';
          fgCtx.fillStyle = dark ? '#f5f5f7' : '#111114';
          fgCtx.font = '700 ' + (17.5 * sc) + 'px "SF Pro Display", -apple-system, sans-serif';
          fgCtx.fillText(m.sym + formatted, left + cardW - 18 * sc, y - 6 * sc);
          fgCtx.fillStyle = dark ? '#8e8e93' : '#86868b';
          fgCtx.font = '500 ' + (8.5 * sc) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
          fgCtx.fillText(subRight, left + cardW - 18 * sc, y + 9 * sc);

          fgCtx.restore();
        }

        const usdScale = 1 + swapPulse * 0.02;
        const pairScale = 1 - swapPulse * 0.018;
        const rateStr = '1 USD = ' + (pair === 'JPY' ? rate.toFixed(1) : rate.toFixed(3)) + ' ' + pair;
        drawRowContent(pairY, pair, baseAmt * rate, rateStr, pairScale);
        drawRowContent(usdY, 'USD', baseAmt, f > 0.5 ? 'Converted' : 'You Send', usdScale);

        // Center swap arrows rotated smoothly over the WebGL2 circular glass orb
        fgCtx.save();
        fgCtx.translate(cx, cy);
        fgCtx.rotate(f * Math.PI);
        fgCtx.strokeStyle = dark ? '#0091ff' : '#0088ff';
        fgCtx.lineWidth = 1.75 * sc;
        fgCtx.lineCap = 'round';
        fgCtx.lineJoin = 'round';
        const s = sc * 0.80;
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
      const idle = FORMA.createIdleController(canvas, 2600);

      const cats = [
        { key: 'dining', name: 'Dining', budget: 600, color: '#ff8d28', colorDark: '#ff9230', rFrac: 0.815 },
        { key: 'travel', name: 'Travel', budget: 800, color: '#0088ff', colorDark: '#0091ff', rFrac: 0.70 },
        { key: 'tech',   name: 'Tech',   budget: 650, color: '#34c759', colorDark: '#30d158', rFrac: 0.585 },
      ];

      function hexToRgb(hex) {
        const n = parseInt(hex.replace('#', ''), 16);
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }
      function rgbToHex(r, g, b) {
        const to2 = (v) => Math.round(FORMA.clamp(v, 0, 255)).toString(16).padStart(2, '0');
        return '#' + to2(r) + to2(g) + to2(b);
      }

      let activeIdx = 0;
      const tabSpring = new FORMA.Spring(0, { stiffness: 260, damping: 24 });
      const spentSpring = new FORMA.Spring(480, { stiffness: 185, damping: 23 });
      const budgetSpring = new FORMA.Spring(600, { stiffness: 185, damping: 23 });
      const ringSprings = cats.map((c) => new FORMA.Spring(Number(FORMA.params[c.key]) || 70, { stiffness: 155, damping: 21 }));
      const hlSprings = cats.map((_, i) => new FORMA.Spring(i === 0 ? 1 : 0, { stiffness: 220, damping: 22 }));
      const glowR = new FORMA.Spring(hexToRgb(cats[0].color)[0], { stiffness: 115, damping: 20 });
      const glowG = new FORMA.Spring(hexToRgb(cats[0].color)[1], { stiffness: 115, damping: 20 });
      const glowB = new FORMA.Spring(hexToRgb(cats[0].color)[2], { stiffness: 115, damping: 20 });
      const hoverSpring = new FORMA.Spring(0, { stiffness: 220, damping: 24 });
      let ptr = { x: 0, y: 0, inside: false };
      let nextAutoAt = 1.9;

      function getLayout(w, h) {
        const sc = Math.min(w / 508, h / 318, 1.85);
        const cx = w * 0.5, cy = h * 0.5;
        const dialR = 76 * sc;
        const dialY = cy - 22 * sc;
        const barW = 228 * sc, barH = 36 * sc;
        const barY = dialY + dialR + 28 * sc;
        return { sc, cx, cy, dialR, dialY, barW, barH, barY };
      }

      function selectCat(i) {
        activeIdx = FORMA.clamp(i, 0, cats.length - 1);
        tabSpring.set(activeIdx);
        const rgb = hexToRgb(cats[activeIdx].color);
        glowR.set(rgb[0]); glowG.set(rgb[1]); glowB.set(rgb[2]);
      }

      let downPt = { x: 0, y: 0 };
      canvas.addEventListener('pointerdown', (e) => {
        const rect = canvas.getBoundingClientRect();
        ptr.x = e.clientX - rect.left; ptr.y = e.clientY - rect.top; ptr.inside = true;
        downPt.x = e.clientX; downPt.y = e.clientY;
        hoverSpring.set(1);
      });
      canvas.addEventListener('click', (e) => {
        if (Math.hypot(e.clientX - downPt.x, e.clientY - downPt.y) > 14) return;
        const rect = canvas.getBoundingClientRect();
        const L = getLayout(rect.width, rect.height);
        const x = e.clientX - rect.left, y = e.clientY - rect.top;
        const barL = L.cx - L.barW * 0.5;
        if (y > L.dialY + L.dialR * 0.78) {
          const i = Math.floor(FORMA.clamp((x - barL) / L.barW, 0, 0.999) * cats.length);
          selectCat(i);
        } else {
          selectCat((activeIdx + 1) % cats.length);
        }
        idle.markInput();
      });
      canvas.addEventListener('pointermove', (e) => {
        const rect = canvas.getBoundingClientRect();
        ptr.x = e.clientX - rect.left; ptr.y = e.clientY - rect.top; ptr.inside = true;
        hoverSpring.set(1);
      });
      canvas.addEventListener('pointerleave', () => {
        ptr.inside = false;
        hoverSpring.set(0);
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

        if (idle.idle && elapsed >= nextAutoAt) {
          nextAutoAt = elapsed + 2.15;
          selectCat((activeIdx + 1) % cats.length);
        }

        const tabPos = tabSpring.step(dt);
        const hov = hoverSpring.step(dt);
        const curGlowHex = rgbToHex(glowR.step(dt), glowG.step(dt), glowB.step(dt));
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
        const stretch = 1 + Math.min(Math.abs(tabSpring.velocity) * 0.024, 0.20);

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#040406' : '#efeff4';
          ctx.fillRect(0, 0, bw, bh);

          // Rich category-colored radial halo hugging the circular dial
          const g = ctx.createRadialGradient(cx, dialY, dialR * 0.30, cx, dialY, dialR * 1.72);
          g.addColorStop(0, curGlowHex + (dark ? '3c' : '2c'));
          g.addColorStop(0.60, curGlowHex + (dark ? '16' : '11'));
          g.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, bw, bh);

          // Bottom segmented pill track + labels (baked so WebGL2 thumb optically refracts them!)
          ctx.beginPath();
          ctx.roundRect(barL, barY - barH * 0.5, barW, barH, barH * 0.5);
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.065)' : '#e6e7ee';
          ctx.fill();
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.10)' : 'rgba(15,23,42,0.055)';
          ctx.lineWidth = 1;
          ctx.stroke();

          cats.forEach((c, i) => {
            const rx = barL + segW * (i + 0.5);
            const focus = Math.max(0, 1 - Math.abs(i - tabPos) * 1.45);
            const isActive = focus > 0.45;
            const col = dark ? c.colorDark : c.color;
            ctx.font = (isActive ? '700 ' : '500 ') + (9.6 * sc) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
            const tw = ctx.measureText(c.name).width;
            const totalW = tw + 9.5 * sc;
            const sx = rx - totalW * 0.5;
            ctx.beginPath();
            ctx.arc(sx + 2.4 * sc, barY, 2.3 * sc, 0, Math.PI * 2);
            ctx.fillStyle = col;
            ctx.fill();
            ctx.fillStyle = isActive ? (dark ? '#ffffff' : '#111114') : (dark ? '#8e8e93' : '#71717a');
            ctx.textAlign = 'left';
            ctx.textBaseline = 'middle';
            ctx.fillText(c.name, sx + 8 * sc, barY + 0.4 * sc);
          });
        });

        const thumbW = segW - 6 * sc;
        const thumbH = barH - 6 * sc;
        const motion = Math.min(Math.abs(tabSpring.velocity) * 0.42, 1);
        surface.renderLayers(
          [
            {
              x: lensX, y: barY, w: thumbW, h: thumbH, r: thumbH * 0.5,
              sx: stretch, sy: 1 / Math.sqrt(stretch),
              refract: (6 + motion * 16) * sc, dispersion: 0.14 + motion * 0.28, frost: 0.0, bevel: (7.5 + motion * 4.5) * sc,
              tintColor: curGlowHex, tintMix: 0.08, tintAlpha: dark ? 0.16 : (0.50 - motion * 0.36),
              glowColor: curGlowHex, glowStrength: 0.26 + motion * 0.16,
              convexMag: 0.03 + motion * 0.20, rimOutline: 0.26, shadowScale: 0.62,
              lightX: ptr.x, lightY: ptr.y, lightR: 46 * sc, lightAlpha: hov * 0.5,
            },
            {
              x: cx, y: dialY, r: dialR, circle: true,
              refract: 18 * sc, dispersion: 0.18, frost: 1.8, bevel: 18 * sc,
              tintAlpha: dark ? 0.24 : 0.78,
              glowColor: curGlowHex, glowStrength: 0.55,
              rimOutline: 0.30, shadowScale: 0.95,
              lightX: ptr.x, lightY: ptr.y, lightR: 72 * sc, lightAlpha: hov * 0.45,
            },
          ],
          {
            dark,
            shadowMul: 1.08,
            shadowY: 10 * sc,
            hitBoxes: [
              { x: cx - dialR, y: dialY - dialR, w: dialR * 2, h: dialR * 2 },
              { x: barL, y: barY - barH * 0.5, w: barW, h: barH },
            ],
          }
        );

        // Foreground concentric precision rings & crisp readout
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        cats.forEach((c, i) => {
          const targetPct = Number(FORMA.params[c.key]) || 60;
          ringSprings[i].set(targetPct);
          hlSprings[i].set(i === activeIdx ? 1 : 0);
          const pct = FORMA.clamp(ringSprings[i].step(dt), 4, 100);
          const hl = hlSprings[i].step(dt);
          const r = dialR * c.rFrac;
          const lw = (6.0 + hl * 1.4) * sc;
          const col = dark ? c.colorDark : c.color;

          // Recessed track ring
          fgCtx.beginPath();
          fgCtx.arc(cx, dialY, r, 0, Math.PI * 2);
          fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.06)';
          fgCtx.lineWidth = lw;
          fgCtx.stroke();

          // Active arc
          const startA = -Math.PI * 0.5;
          const endA = startA + (pct / 100) * Math.PI * 2;
          fgCtx.save();
          if (hl > 0.15) {
            fgCtx.shadowColor = col;
            fgCtx.shadowBlur = 9 * sc * hl;
          }
          fgCtx.beginPath();
          fgCtx.arc(cx, dialY, r, startA, endA);
          fgCtx.strokeStyle = col;
          fgCtx.globalAlpha = 0.38 + hl * 0.62;
          fgCtx.lineWidth = lw;
          fgCtx.lineCap = 'round';
          fgCtx.stroke();
          fgCtx.restore();
        });

        // Center dial readout
        fgCtx.textAlign = 'center';
        fgCtx.textBaseline = 'middle';
        fgCtx.fillStyle = dark ? '#f5f5f7' : '#111114';
        fgCtx.font = '700 ' + (18.5 * sc) + 'px "SF Pro Display", -apple-system, sans-serif';
        fgCtx.fillText('$' + Math.round(dispSpent), cx, dialY - 9 * sc);

        fgCtx.fillStyle = dark ? '#8e8e93' : '#71717a';
        fgCtx.font = '500 ' + (9.2 * sc) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        fgCtx.fillText('/ $' + Math.round(dispBudget), cx, dialY + 6 * sc);

        const activeCol = dark ? activeCat.colorDark : activeCat.color;
        fgCtx.font = '600 ' + (9.5 * sc) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        const catW = fgCtx.measureText(activeCat.name).width;
        const dotX = cx - catW * 0.5 - 4.5 * sc;
        fgCtx.beginPath();
        fgCtx.arc(dotX, dialY + 19.5 * sc, 2.2 * sc, 0, Math.PI * 2);
        fgCtx.fillStyle = activeCol;
        fgCtx.fill();
        fgCtx.fillStyle = activeCol;
        fgCtx.textAlign = 'left';
        fgCtx.fillText(activeCat.name, dotX + 5 * sc, dialY + 20 * sc);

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
      const idle = FORMA.createIdleController(canvas, 2700);

      let amount = 25;
      let sent = false;
      const amtSpring = new FORMA.Spring(25, { stiffness: 185, damping: 23 });
      const minusScale = new FORMA.Spring(1, { stiffness: 360, damping: 18 });
      const plusScale = new FORMA.Spring(1, { stiffness: 360, damping: 18 });
      const sendSpring = new FORMA.Spring(0, { stiffness: 210, damping: 22 });
      const hoverSpring = new FORMA.Spring(0, { stiffness: 220, damping: 24 });
      let ptr = { x: 0, y: 0, inside: false };
      let sheenT = -1;
      let nextAutoAt = 1.9;
      let autoPhase = 0;
      const autoSeq = [25, 35, 50];

      function getLayout(w, h) {
        const sc = Math.min(w / 500, h / 312, 1.85);
        const cx = w * 0.5, cy = h * 0.5;
        const cardW = 252 * sc, cardH = 144 * sc;
        const stepY = cy - 5 * sc;
        const btnOff = 81 * sc, btnR = 17.5 * sc;
        const pillW = cardW - 36 * sc, pillH = 34 * sc;
        const pillY = cy + cardH * 0.5 - 28 * sc;
        return { sc, cx, cy, cardW, cardH, stepY, btnOff, btnR, pillW, pillH, pillY };
      }

      let downPt = { x: 0, y: 0 };
      canvas.addEventListener('pointerdown', (e) => {
        const rect = canvas.getBoundingClientRect();
        ptr.x = e.clientX - rect.left; ptr.y = e.clientY - rect.top; ptr.inside = true;
        downPt.x = e.clientX; downPt.y = e.clientY;
        hoverSpring.set(1);
      });
      canvas.addEventListener('click', (e) => {
        if (Math.hypot(e.clientX - downPt.x, e.clientY - downPt.y) > 14) return;
        const rect = canvas.getBoundingClientRect();
        const L = getLayout(rect.width, rect.height);
        const x = e.clientX - rect.left, y = e.clientY - rect.top;
        const step = Number(FORMA.params.step) || 5;
        idle.markInput();

        if (y > L.pillY - L.pillH * 0.65) {
          sent = !sent;
          sendSpring.set(sent ? 1 : 0);
          sheenT = 0;
        } else if (x < L.cx) {
          sent = false; sendSpring.set(0);
          amount = Math.max(5, amount - step);
          amtSpring.set(amount);
          minusScale.impulse(-3.0);
        } else {
          sent = false; sendSpring.set(0);
          amount = Math.min(995, amount + step);
          amtSpring.set(amount);
          plusScale.impulse(-3.0);
          sheenT = 0;
        }
      });
      canvas.addEventListener('pointermove', (e) => {
        const rect = canvas.getBoundingClientRect();
        ptr.x = e.clientX - rect.left; ptr.y = e.clientY - rect.top; ptr.inside = true;
        hoverSpring.set(1);
      });
      canvas.addEventListener('pointerleave', () => {
        ptr.inside = false;
        hoverSpring.set(0);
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

        if (idle.idle && elapsed >= nextAutoAt) {
          nextAutoAt = elapsed + 2.05;
          autoPhase = (autoPhase + 1) % 5;
          if (autoPhase < autoSeq.length) {
            sent = false;
            sendSpring.set(0);
            const prev = amount;
            amount = autoSeq[autoPhase];
            amtSpring.set(amount);
            if (amount > prev) plusScale.impulse(-2.6);
            else if (amount < prev) minusScale.impulse(-2.6);
          } else if (autoPhase === 3) {
            sheenT = 0;
            sent = true;
            sendSpring.set(1);
          } else {
            sent = false;
            sendSpring.set(0);
            amount = 25;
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
        const sM = FORMA.clamp(sendSpring.step(dt), 0, 1);
        const hov = hoverSpring.step(dt);

        const L = getLayout(w, h);
        const { sc, cx, cy, cardW, cardH, stepY, btnOff, btnR, pillW, pillH, pillY } = L;
        const left = cx - cardW * 0.5;
        const top = cy - cardH * 0.5;
        const refractPx = (Number(FORMA.params.refract) || 0.028) * 620 * sc;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#040406' : '#efeff4';
          ctx.fillRect(0, 0, bw, bh);

          if (sM > 0.02) {
            const g = ctx.createRadialGradient(cx, cy + 12 * sc, 10 * sc, cx, cy + 12 * sc, cardW * 0.65);
            g.addColorStop(0, confirmCol + (dark ? '2c' : '1d'));
            g.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.save();
            ctx.globalAlpha = sM;
            ctx.fillStyle = g;
            ctx.fillRect(0, 0, bw, bh);
            ctx.restore();
          }
        });

        const sheenPos = sheenT >= 0 ? (sheenT - 0.5) * pillW * 1.5 : 0;
        const sheenA = sheenT >= 0 ? Math.sin(FORMA.clamp(sheenT, 0, 1) * Math.PI) * 0.85 : 0;

        surface.renderLayers(
          [
            {
              x: cx, y: pillY, w: pillW, h: pillH, r: pillH * 0.5,
              glassDark: sM < 0.5,
              refract: refractPx * 0.9, dispersion: 0.16, frost: 0.5, bevel: 12 * sc,
              tintColor: sM >= 0.5 ? confirmCol : '#3e4250', tintMix: sM >= 0.5 ? sM : 0.72, tintAlpha: sM >= 0.5 ? 0.86 : 0.52,
              glowColor: sM >= 0.5 ? confirmCol : '#1c1c22', glowStrength: sM >= 0.5 ? 0.45 : 0.10,
              sheenOffset: sheenPos, sheenAlpha: sheenA,
              rimOutline: 0.34, shadowScale: 0.82,
              lightX: ptr.x, lightY: ptr.y, lightR: 56 * sc, lightAlpha: hov * 0.55,
            },
            {
              x: cx - btnOff, y: stepY, r: btnR * FORMA.clamp(mSc, 0.86, 1.12), circle: true,
              refract: 14 * sc, dispersion: 0.16, frost: 0.8, bevel: 9 * sc,
              tintAlpha: dark ? 0.22 : 0.74,
              rimOutline: 0.30, shadowScale: 0.58,
              lightX: ptr.x, lightY: ptr.y, lightR: 38 * sc, lightAlpha: hov * 0.45,
            },
            {
              x: cx + btnOff, y: stepY, r: btnR * FORMA.clamp(pSc, 0.86, 1.12), circle: true,
              refract: 14 * sc, dispersion: 0.16, frost: 0.8, bevel: 9 * sc,
              tintAlpha: dark ? 0.22 : 0.74,
              rimOutline: 0.30, shadowScale: 0.58,
              lightX: ptr.x, lightY: ptr.y, lightR: 38 * sc, lightAlpha: hov * 0.45,
            },
            {
              x: cx, y: cy, w: cardW, h: cardH, r: 24 * sc,
              refract: refractPx, dispersion: 0.15, frost: 2.0, bevel: 18 * sc,
              tintAlpha: dark ? 0.24 : 0.82,
              glowColor: sM > 0.5 ? confirmCol : '#94a3b8', glowStrength: 0.10 + sM * 0.32,
              rimOutline: 0.32, shadowScale: 0.96,
              lightX: ptr.x, lightY: ptr.y, lightR: 72 * sc, lightAlpha: hov * 0.40,
            },
          ],
          {
            dark,
            shadowMul: 1.08,
            shadowY: 10 * sc,
            hitBoxes: [{ x: left, y: top, w: cardW, h: cardH }],
          }
        );

        // Foreground crisp typography, icons & clean odometer
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        // Top Apple Cash badge + label
        const headY = top + 21 * sc;
        fgCtx.fillStyle = sM > 0.5 ? confirmCol : (dark ? '#f5f5f7' : '#18181b');
        fgCtx.beginPath();
        fgCtx.roundRect(cx - 35 * sc, headY - 5.2 * sc, 12.2 * sc, 10 * sc, 2.4 * sc);
        fgCtx.fill();
        fgCtx.fillStyle = sM > 0.5 ? '#ffffff' : (dark ? '#111114' : '#ffffff');
        fgCtx.font = '700 ' + (6.6 * sc) + 'px -apple-system, sans-serif';
        fgCtx.textAlign = 'center';
        fgCtx.textBaseline = 'middle';
        fgCtx.fillText('$', cx - 28.9 * sc, headY + 0.1 * sc);

        fgCtx.fillStyle = dark ? '#a1a1a6' : '#6e6e73';
        fgCtx.font = '600 ' + (9.2 * sc) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        fgCtx.textAlign = 'left';
        fgCtx.fillText('Apple Cash', cx - 18.5 * sc, headY + 0.2 * sc);

        // Minus & Plus strokes on circular glass buttons
        [[-1, mSc], [1, pSc]].forEach(([dir, bs]) => {
          const bx = cx + dir * btnOff;
          const k = FORMA.clamp(bs, 0.86, 1.12);
          fgCtx.strokeStyle = dark ? '#f5f5f7' : '#27272a';
          fgCtx.lineWidth = 1.8 * sc;
          fgCtx.lineCap = 'round';
          fgCtx.beginPath();
          fgCtx.moveTo(bx - 4.4 * sc * k, stepY); fgCtx.lineTo(bx + 4.4 * sc * k, stepY);
          if (dir > 0) {
            fgCtx.moveTo(bx, stepY - 4.4 * sc * k); fgCtx.lineTo(bx, stepY + 4.4 * sc * k);
          }
          fgCtx.stroke();
        });

        // Clean vertical mechanical odometer digits (crisp reel clipping, zero overlap)
        const floorVal = Math.floor(curAmt);
        const frac = curAmt - floorVal;
        const s0 = String(floorVal);
        const s1 = String(floorVal + 1);
        const maxLen = Math.max(s0.length, s1.length);
        const p0 = s0.padStart(maxLen, ' ');
        const p1 = s1.padStart(maxLen, ' ');

        const digitW = 19 * sc;
        const clipH = 34 * sc;
        const reelStep = 38 * sc;
        const totalNumW = maxLen * digitW;
        const startNumX = cx - totalNumW * 0.5 + 6 * sc;

        // Muted $ prefix
        fgCtx.fillStyle = dark ? '#8e8e93' : '#6e6e73';
        fgCtx.font = '700 ' + (18 * sc) + 'px "SF Pro Display", -apple-system, sans-serif';
        fgCtx.textAlign = 'right';
        fgCtx.textBaseline = 'middle';
        fgCtx.fillText('$', startNumX - 2.5 * sc, stepY - 2.5 * sc);

        fgCtx.save();
        fgCtx.beginPath();
        fgCtx.rect(startNumX - 4 * sc, stepY - clipH * 0.5, totalNumW + 8 * sc, clipH);
        fgCtx.clip();

        fgCtx.font = '700 ' + (32 * sc) + 'px "SF Pro Display", -apple-system, sans-serif';
        fgCtx.textAlign = 'center';
        fgCtx.textBaseline = 'middle';
        fgCtx.fillStyle = dark ? '#f5f5f7' : '#111114';

        for (let i = 0; i < maxLen; i++) {
          const dx = startNumX + (i + 0.5) * digitW;
          const c0 = p0[i], c1 = p1[i];
          if (c0 === c1 || frac < 0.01) {
            fgCtx.globalAlpha = 1;
            fgCtx.fillText(c0, dx, stepY + 0.8 * sc);
          } else if (frac > 0.99) {
            fgCtx.globalAlpha = 1;
            fgCtx.fillText(c1, dx, stepY + 0.8 * sc);
          } else {
            const off = frac * reelStep;
            const a0 = Math.max(0, 1 - frac * 1.6);
            const a1 = Math.max(0, (frac - 0.25) * 1.35);
            if (a0 > 0.01) {
              fgCtx.globalAlpha = a0;
              fgCtx.fillText(c0, dx, stepY + 0.8 * sc - off);
            }
            if (a1 > 0.01) {
              fgCtx.globalAlpha = a1;
              fgCtx.fillText(c1, dx, stepY + 0.8 * sc + reelStep - off);
            }
            fgCtx.globalAlpha = 1;
          }
        }
        fgCtx.restore();

        // Action pill label over WebGL2 obsidian glass pill
        fgCtx.fillStyle = '#ffffff';
        fgCtx.font = '600 ' + (11.5 * sc) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        fgCtx.textAlign = 'center';
        fgCtx.textBaseline = 'middle';
        fgCtx.fillText(sM > 0.5 ? '✓  Sent $' + Math.round(curAmt) : 'Send $' + Math.round(curAmt), cx, pillY + 0.5 * sc);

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
      const idle = FORMA.createIdleController(canvas, 2500);

      const opts = [
        { label: 'None', name: 'No Priority',     color: '#71717a', glow: '#94a3b8' },
        { label: '!',    name: 'Low Priority',    color: '#0088ff', glow: '#2997ff' },
        { label: '!!',   name: 'Medium Priority', color: '#ff8d28', glow: '#ff9f1c' },
        { label: '!!!',  name: 'High Priority',   color: '#ff383c', glow: '#ff453a' },
      ];
      function hexToRgb(hex) {
        const n = parseInt(hex.replace('#', ''), 16);
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }
      function rgbToHex(r, g, b) {
        const to2 = (v) => Math.round(FORMA.clamp(v, 0, 255)).toString(16).padStart(2, '0');
        return '#' + to2(r) + to2(g) + to2(b);
      }

      const seq = [1, 2, 3, 0];
      let seqIdx = 0;
      let sel = 1;
      const posSpring = new FORMA.Spring(1, { stiffness: 280, damping: 23 });
      const badgePop = new FORMA.Spring(1, { stiffness: 320, damping: 18 });
      const glowR = new FORMA.Spring(hexToRgb(opts[1].glow)[0], { stiffness: 120, damping: 20 });
      const glowG = new FORMA.Spring(hexToRgb(opts[1].glow)[1], { stiffness: 120, damping: 20 });
      const glowB = new FORMA.Spring(hexToRgb(opts[1].glow)[2], { stiffness: 120, damping: 20 });
      const hoverSpring = new FORMA.Spring(0, { stiffness: 220, damping: 24 });
      let ptr = { x: 0, y: 0, inside: false };
      let nextAutoAt = 1.05;

      function getLayout(w, h) {
        const sc = Math.min(w / 518, h / 324, 1.85);
        const cx = w * 0.5, cy = h * 0.5;
        const barW = 272 * sc, barH = 50 * sc;
        const barY = cy - 22 * sc;
        const pillW = 148 * sc, pillH = 34 * sc;
        const pillY = barY + barH * 0.5 + 30 * sc;
        return { sc, cx, cy, barW, barH, barY, pillW, pillH, pillY };
      }

      function selectOpt(idx) {
        if (idx === sel) return;
        sel = idx;
        posSpring.set(sel);
        badgePop.impulse(1.8);
        const rgb = hexToRgb(opts[sel].glow);
        glowR.set(rgb[0]); glowG.set(rgb[1]); glowB.set(rgb[2]);
      }

      function pickFromEvent(e) {
        const rect = canvas.getBoundingClientRect();
        const L = getLayout(rect.width, rect.height);
        ptr.x = e.clientX - rect.left; ptr.y = e.clientY - rect.top; ptr.inside = true;
        hoverSpring.set(1);
        const barL = L.cx - L.barW * 0.5;
        const idx = Math.floor(FORMA.clamp((ptr.x - barL) / L.barW, 0, 0.999) * opts.length);
        selectOpt(idx);
        idle.markInput();
      }

      canvas.addEventListener('pointerdown', pickFromEvent);
      canvas.addEventListener('pointermove', (e) => {
        const rect = canvas.getBoundingClientRect();
        ptr.x = e.clientX - rect.left; ptr.y = e.clientY - rect.top; ptr.inside = true;
        hoverSpring.set(1);
        if (e.buttons > 0) pickFromEvent(e);
      });
      canvas.addEventListener('pointerleave', () => {
        ptr.inside = false;
        hoverSpring.set(0);
      });
      window.addEventListener('resize', () => surface.resize());
      FORMA.onUpdate(({ params }) => {
        posSpring.stiffness = Number(params.stiffness) || 280;
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        surface.resize();
        const w = surface.width, h = surface.height, dpr = surface.dpr;
        if (fg.width !== canvas.width || fg.height !== canvas.height) {
          fg.width = canvas.width; fg.height = canvas.height;
        }
        const dark = FORMA.theme === 'dark';

        if (idle.idle && elapsed >= nextAutoAt) {
          nextAutoAt = elapsed + 1.45;
          seqIdx = (seqIdx + 1) % seq.length;
          selectOpt(seq[seqIdx]);
        }

        const p = posSpring.step(dt);
        const bPop = FORMA.clamp(badgePop.step(dt), 0.92, 1.12);
        const hov = hoverSpring.step(dt);
        const curGlowHex = rgbToHex(glowR.step(dt), glowG.step(dt), glowB.step(dt));
        const activeIdx = Math.round(FORMA.clamp(p, 0, 3));
        const active = opts[activeIdx];
        const moveVel = Math.abs(posSpring.velocity);

        const L = getLayout(w, h);
        const { sc, cx, cy, barW, barH, barY, pillW, pillH, pillY } = L;
        const barL = cx - barW * 0.5;
        const segW = barW / opts.length;
        const lensX = barL + segW * (p + 0.5);
        const stretch = 1 + Math.min(moveVel * 0.026, 0.24);
        const refractPx = (Number(FORMA.params.refract) || 0.03) * 740 * sc;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#040406' : '#efeff4';
          ctx.fillRect(0, 0, bw, bh);

          // Lush airy reactive colored ambient radial aura behind bar & status pill
          const g = ctx.createRadialGradient(cx, cy - 6 * sc, 14 * sc, cx, cy, barW * 0.72);
          g.addColorStop(0, curGlowHex + (dark ? '3c' : '2c'));
          g.addColorStop(0.55, curGlowHex + (dark ? '16' : '12'));
          g.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, bw, bh);

          // Frosted track pill base
          ctx.save();
          ctx.shadowColor = dark ? 'rgba(0,0,0,0.42)' : 'rgba(15,23,42,0.07)';
          ctx.shadowBlur = 16 * sc;
          ctx.shadowOffsetY = 6 * sc;
          ctx.beginPath();
          ctx.roundRect(barL, barY - barH * 0.5, barW, barH, barH * 0.5);
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.07)' : 'rgba(255,255,255,0.68)';
          ctx.fill();
          ctx.restore();

          ctx.beginPath();
          ctx.roundRect(barL, barY - barH * 0.5, barW, barH, barH * 0.5);
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.92)';
          ctx.lineWidth = 1.2;
          ctx.stroke();

          // Option labels baked in track so crystal WebGL2 thumb optically refracts & RGB-disperses them!
          opts.forEach((o, i) => {
            const ox = barL + segW * (i + 0.5);
            const focus = Math.max(0, 1 - Math.abs(i - p) * 1.45);
            const isAct = focus > 0.45;
            ctx.fillStyle = isAct
              ? o.color
              : (dark ? 'rgba(245,245,247,0.48)' : '#71717a');
            ctx.font = i === 0
              ? ((isAct ? '700 ' : '600 ') + (11 * sc) + 'px -apple-system, BlinkMacSystemFont, sans-serif')
              : ('700 ' + ((17.5 + focus * 1.6) * sc) + 'px -apple-system, BlinkMacSystemFont, sans-serif');
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(o.label, ox, barY + 0.8 * sc);
          });
        });

        const thumbW = segW - 10 * sc;
        const thumbH = barH - 8 * sc;
        const motion = Math.min(moveVel * 0.42, 1);
        surface.renderLayers(
          [
            {
              x: lensX, y: barY, w: thumbW, h: thumbH, r: thumbH * 0.5,
              sx: stretch, sy: 1 / Math.sqrt(stretch),
              refract: (7 + motion * 18) * sc, dispersion: 0.14 + motion * 0.32, frost: 0.0, bevel: (8 + motion * 5) * sc,
              tintColor: curGlowHex, tintMix: 0.10, tintAlpha: dark ? 0.16 : (0.48 - motion * 0.36),
              glowColor: curGlowHex, glowStrength: 0.38 + motion * 0.16,
              convexMag: 0.03 + motion * 0.22, rimOutline: 0.26, shadowScale: 0.78,
              lightX: ptr.x, lightY: ptr.y, lightR: 50 * sc, lightAlpha: hov * 0.55,
            },
            {
              x: cx, y: pillY, w: pillW * bPop, h: pillH * bPop, r: pillH * 0.5 * bPop,
              refract: refractPx * 0.72, dispersion: 0.18, frost: 1.4, bevel: 12 * sc,
              tintAlpha: dark ? 0.22 : 0.78,
              glowColor: curGlowHex, glowStrength: 0.34,
              rimOutline: 0.30, shadowScale: 0.82,
              lightX: ptr.x, lightY: ptr.y, lightR: 52 * sc, lightAlpha: hov * 0.45,
            },
          ],
          {
            dark,
            shadowMul: 1.08,
            shadowY: 9 * sc,
            hitBoxes: [
              { x: barL, y: barY - barH * 0.5, w: barW, h: barH },
              { x: cx - pillW * 0.5, y: pillY - pillH * 0.5, w: pillW, h: pillH },
            ],
          }
        );

        // Foreground bottom flag status pill content (smoothly crossfades during rapid slide)
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        const settleAlpha = FORMA.clamp(1 - moveVel * 0.16, 0.15, 1);
        fgCtx.save();
        fgCtx.globalAlpha = settleAlpha;
        fgCtx.translate(cx, pillY);
        fgCtx.scale(bPop, bPop);
        fgCtx.font = '600 ' + (10.8 * sc) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        const tw = fgCtx.measureText(active.name).width;
        const totalW = tw + 17 * sc;
        const fx = -totalW * 0.5;

        // Crisp SF-style flag glyph
        fgCtx.strokeStyle = active.color;
        fgCtx.fillStyle = active.color;
        fgCtx.lineWidth = 1.45 * sc;
        fgCtx.lineCap = 'round';
        fgCtx.beginPath();
        fgCtx.moveTo(fx + 1.5 * sc, -5.0 * sc);
        fgCtx.lineTo(fx + 1.5 * sc, 5.5 * sc);
        fgCtx.stroke();

        fgCtx.beginPath();
        fgCtx.moveTo(fx + 2 * sc, -4.8 * sc);
        fgCtx.lineTo(fx + 9.8 * sc, -4.8 * sc);
        fgCtx.lineTo(fx + 8.2 * sc, -1.5 * sc);
        fgCtx.lineTo(fx + 9.8 * sc, 1.8 * sc);
        fgCtx.lineTo(fx + 2 * sc, 1.8 * sc);
        fgCtx.closePath();
        fgCtx.fill();

        fgCtx.fillStyle = dark ? '#f5f5f7' : '#18181b';
        fgCtx.textAlign = 'left';
        fgCtx.textBaseline = 'middle';
        fgCtx.fillText(active.name, fx + 15.5 * sc, 0.4 * sc);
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
      const idle = FORMA.createIdleController(canvas, 2600);

      const tags = [
        { label: '#Design', count: 12, on: true,  wBase: 122, col: '#0088ff', colDark: '#60a5fa' },
        { label: '#Swift',  count: 8,  on: false, wBase: 106, col: '#0088ff', colDark: '#60a5fa' },
        { label: '#Optics', count: 15, on: false, wBase: 120, col: '#0088ff', colDark: '#60a5fa' },
        { label: '#Audio',  count: 6,  on: false, wBase: 108, col: '#0088ff', colDark: '#60a5fa' },
      ];

      const onSprings = tags.map((t) => new FORMA.Spring(t.on ? 1 : 0, { stiffness: 270, damping: 23 }));
      const popSprings = tags.map(() => new FORMA.Spring(1, { stiffness: 320, damping: 18 }));
      const hoverSpring = new FORMA.Spring(0, { stiffness: 220, damping: 24 });
      let ptr = { x: 0, y: 0, inside: false };
      let nextAutoAt = 1.35;
      let autoStep = 0;
      const autoSeq = [2, 1, 3, 2, 1, 3];

      function getPillRects(w, h, onVals) {
        const sc = Math.min(w / 525, h / 328, 1.85);
        const cx = w * 0.5, cy = h * 0.5;
        const pH = 38 * sc;
        const gapX = 10 * sc, gapY = 10 * sc;
        const trayW = 286 * sc, trayH = 114 * sc;
        const v = onVals || tags.map((t) => (t.on ? 1 : 0));

        const w0 = (tags[0].wBase + v[0] * 14) * sc;
        const w1 = (tags[1].wBase + v[1] * 14) * sc;
        const row0W = w0 + gapX + w1;
        const row0L = cx - row0W * 0.5;
        const row0Y = cy - (pH + gapY) * 0.5;

        const w2 = (tags[2].wBase + v[2] * 14) * sc;
        const w3 = (tags[3].wBase + v[3] * 14) * sc;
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
        popSprings[i].impulse(tags[i].on ? 2.2 : -1.6);
      }

      canvas.addEventListener('pointerdown', (e) => {
        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left, y = e.clientY - rect.top;
        ptr.x = x; ptr.y = y; ptr.inside = true;
        hoverSpring.set(1);
        const L = getPillRects(rect.width, rect.height);
        for (let i = 0; i < L.pills.length; i++) {
          const p = L.pills[i];
          if (Math.abs(x - p.x) <= p.w * 0.54 && Math.abs(y - p.y) <= p.h * 0.58) {
            toggleTag(i);
            idle.markInput();
            return;
          }
        }
      });
      canvas.addEventListener('pointermove', (e) => {
        const rect = canvas.getBoundingClientRect();
        ptr.x = e.clientX - rect.left; ptr.y = e.clientY - rect.top; ptr.inside = true;
        hoverSpring.set(1);
      });
      canvas.addEventListener('pointerleave', () => {
        ptr.inside = false;
        hoverSpring.set(0);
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

        if (idle.idle && elapsed >= nextAutoAt) {
          nextAutoAt = elapsed + 1.55;
          toggleTag(autoSeq[autoStep % autoSeq.length]);
          autoStep++;
        }

        const onVals = onSprings.map((s) => FORMA.clamp(s.step(dt), 0, 1));
        const popVals = popSprings.map((s) => FORMA.clamp(s.step(dt), 0.88, 1.14));
        const hov = hoverSpring.step(dt);
        const L = getPillRects(w, h, onVals);
        const { sc, cx, cy, trayW, trayH, pills } = L;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#040406' : '#ffffff';
          ctx.fillRect(0, 0, bw, bh);

          // Soft icy blue ambient glow behind selected pills
          pills.forEach((p, i) => {
            if (onVals[i] <= 0.02) return;
            const g = ctx.createRadialGradient(p.x, p.y, 4 * sc, p.x, p.y, p.w * 0.65);
            g.addColorStop(0, accent + (dark ? '38' : '22'));
            g.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.save();
            ctx.globalAlpha = onVals[i];
            ctx.fillStyle = g;
            ctx.fillRect(p.x - p.w, p.y - p.h * 1.4, p.w * 2, p.h * 2.8);
            ctx.restore();
          });
        });

        const slots = pills.map((p, i) => {
          const onT = onVals[i];
          const scP = popVals[i];
          return {
            x: p.x,
            y: p.y,
            w: p.w * scP,
            h: p.h * scP,
            r: (p.h * scP) * 0.5,
            refract: 15 * sc,
            dispersion: 0.20,
            frost: 0.4,
            bevel: 12 * sc,
            tintColor: accent,
            tintMix: onT * 0.26,
            tintAlpha: dark ? 0.26 : FORMA.lerp(0.80, 0.58, onT),
            glowColor: accent,
            glowStrength: onT * 0.44,
            rimOutline: 0.28,
            shadowScale: 0.72,
            lightX: ptr.x, lightY: ptr.y, lightR: 52 * sc, lightAlpha: hov * 0.48,
          };
        });
        slots.push({
          x: cx, y: cy, w: trayW, h: trayH, r: 24 * sc,
          refract: 10 * sc, dispersion: 0.10, frost: 3.0, bevel: 16 * sc,
          tintAlpha: dark ? 0.16 : 0.60,
          rimOutline: 0.22, shadowScale: 0.72,
          lightX: ptr.x, lightY: ptr.y, lightR: 80 * sc, lightAlpha: hov * 0.25,
        });

        surface.renderLayers(slots, {
          dark,
          shadowMul: 1.0,
          shadowY: 8 * sc,
          hitBoxes: [{ x: cx - trayW * 0.5, y: cy - trayH * 0.5, w: trayW, h: trayH }],
        });

        // Foreground checkmarks, crisp tag labels & count badges
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        pills.forEach((p, i) => {
          const onT = onVals[i];
          const scP = popVals[i];
          const pw = p.w * scP, ph = p.h * scP;
          const px = p.x, py = p.y;
          const tCol = accent;
          const tColDark = tags[i].colDark;

          if (onT > 0.02) {
            fgCtx.save();
            fgCtx.globalAlpha = onT;
            fgCtx.beginPath();
            fgCtx.roundRect(px - pw * 0.5 + 0.5, py - ph * 0.5 + 0.5, pw - 1, ph - 1, ph * 0.5);
            fgCtx.strokeStyle = tCol + (dark ? '85' : '58');
            fgCtx.lineWidth = 1.15 * sc;
            fgCtx.stroke();
            fgCtx.restore();
          }

          const leftEdge = px - pw * 0.5;
          const checkSlot = onT * 16.5 * sc;

          // Colored circular checkmark icon when selected
          if (onT > 0.05) {
            const cxDot = leftEdge + 16.5 * sc;
            fgCtx.save();
            fgCtx.globalAlpha = onT;
            fgCtx.translate(cxDot, py);
            fgCtx.scale(onT, onT);
            fgCtx.beginPath();
            fgCtx.arc(0, 0, 6.6 * sc, 0, Math.PI * 2);
            fgCtx.fillStyle = tCol;
            fgCtx.fill();

            fgCtx.strokeStyle = '#ffffff';
            fgCtx.lineWidth = 1.5 * sc;
            fgCtx.lineCap = 'round';
            fgCtx.lineJoin = 'round';
            fgCtx.beginPath();
            fgCtx.moveTo(-2.6 * sc, 0.2 * sc);
            fgCtx.lineTo(-0.6 * sc, 2.3 * sc);
            fgCtx.lineTo(3.0 * sc, -2.0 * sc);
            fgCtx.stroke();
            fgCtx.restore();
          }

          // Tag text
          fgCtx.textAlign = 'left';
          fgCtx.textBaseline = 'middle';
          fgCtx.font = '600 ' + (11.2 * sc) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
          fgCtx.fillStyle = onT > 0.5
            ? (dark ? tColDark : tCol)
            : (dark ? '#e5e5ea' : '#27272a');
          fgCtx.fillText(tags[i].label, leftEdge + 13 * sc + checkSlot, py + 0.4 * sc);

          // Right-side tiny count pill
          const cntX = px + pw * 0.5 - 16.5 * sc;
          fgCtx.beginPath();
          fgCtx.arc(cntX, py, 9.2 * sc, 0, Math.PI * 2);
          fgCtx.fillStyle = onT > 0.5
            ? (tCol + (dark ? '38' : '24'))
            : (dark ? 'rgba(255,255,255,0.09)' : 'rgba(15,23,42,0.065)');
          fgCtx.fill();
          fgCtx.fillStyle = onT > 0.5
            ? (dark ? tColDark : tCol)
            : (dark ? '#a1a1a6' : '#71717a');
          fgCtx.font = '700 ' + (8.4 * sc) + 'px "SF Mono", ui-monospace, monospace';
          fgCtx.textAlign = 'center';
          fgCtx.fillText(String(tags[i].count), cntX, py + 0.4 * sc);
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
      const idle = FORMA.createIdleController(canvas, 2600);

      const detents = [
        { val: 0.75, label: '0.75×', color: '#0088ff', glow: '#2997ff' },
        { val: 1.0,  label: '1.0×',  color: '#0088ff', glow: '#3b82f6' },
        { val: 1.25, label: '1.25×', color: '#4f46e5', glow: '#6366f1' },
        { val: 1.5,  label: '1.5×',  color: '#7c3aed', glow: '#8b5cf6' },
        { val: 2.0,  label: '2.0×',  color: '#c026d3', glow: '#d946ef' },
      ];
      function hexToRgb(hex) {
        const n = parseInt(hex.replace('#', ''), 16);
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }
      function rgbToHex(r, g, b) {
        const to2 = (v) => Math.round(FORMA.clamp(v, 0, 255)).toString(16).padStart(2, '0');
        return '#' + to2(r) + to2(g) + to2(b);
      }

      const seq = [1, 2, 3, 4, 0];
      let seqPos = 0;
      let sel = 1;
      const idxSpring = new FORMA.Spring(1, { stiffness: 260, damping: 24 });
      const glowR = new FORMA.Spring(hexToRgb(detents[1].glow)[0], { stiffness: 120, damping: 20 });
      const glowG = new FORMA.Spring(hexToRgb(detents[1].glow)[1], { stiffness: 120, damping: 20 });
      const glowB = new FORMA.Spring(hexToRgb(detents[1].glow)[2], { stiffness: 120, damping: 20 });
      const hoverSpring = new FORMA.Spring(0, { stiffness: 220, damping: 24 });
      let ptr = { x: 0, y: 0, inside: false };
      let dragging = false;
      let nextAutoAt = 2.25;

      function getLayout(w, h) {
        const sc = Math.min(w / 518, h / 324, 1.85);
        const cx = w * 0.5, cy = h * 0.5;
        const badgeW = 140 * sc, badgeH = 34 * sc;
        const badgeY = cy - 35 * sc;
        const barW = 296 * sc, barH = 50 * sc;
        const barY = cy + 20 * sc;
        return { sc, cx, cy, badgeW, badgeH, badgeY, barW, barH, barY };
      }

      function setDetent(i) {
        sel = FORMA.clamp(i, 0, detents.length - 1);
        idxSpring.set(sel);
        const rgb = hexToRgb(detents[sel].glow);
        glowR.set(rgb[0]); glowG.set(rgb[1]); glowB.set(rgb[2]);
      }

      function pickFromX(clientX, continuous) {
        const rect = canvas.getBoundingClientRect();
        const L = getLayout(rect.width, rect.height);
        const padX = 28 * L.sc;
        const barL = L.cx - L.barW * 0.5 + padX;
        const span = L.barW - padX * 2;
        const t = FORMA.clamp((clientX - rect.left - barL) / span, 0, 1);
        const fIdx = t * (detents.length - 1);
        sel = Math.round(fIdx);
        idxSpring.set(continuous ? fIdx : sel);
        const rgb = hexToRgb(detents[sel].glow);
        glowR.set(rgb[0]); glowG.set(rgb[1]); glowB.set(rgb[2]);
        idle.markInput();
      }

      canvas.addEventListener('pointerdown', (e) => {
        dragging = true;
        canvas.setPointerCapture(e.pointerId);
        const rect = canvas.getBoundingClientRect();
        ptr.x = e.clientX - rect.left; ptr.y = e.clientY - rect.top; ptr.inside = true;
        hoverSpring.set(1);
        pickFromX(e.clientX, false);
      });
      canvas.addEventListener('pointermove', (e) => {
        const rect = canvas.getBoundingClientRect();
        ptr.x = e.clientX - rect.left; ptr.y = e.clientY - rect.top; ptr.inside = true;
        hoverSpring.set(1);
        if (dragging) pickFromX(e.clientX, true);
      });
      canvas.addEventListener('pointerleave', () => {
        ptr.inside = false;
        hoverSpring.set(0);
      });
      window.addEventListener('pointerup', () => {
        if (dragging) {
          dragging = false;
          idxSpring.set(sel);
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

        if (idle.idle && !dragging && elapsed >= nextAutoAt) {
          nextAutoAt = elapsed + 2.05;
          seqPos = (seqPos + 1) % seq.length;
          setDetent(seq[seqPos]);
        }

        const idx = idxSpring.step(dt);
        const hov = hoverSpring.step(dt);
        const curGlowHex = rgbToHex(glowR.step(dt), glowG.step(dt), glowB.step(dt));
        const activeIdx = Math.round(FORMA.clamp(idx, 0, detents.length - 1));
        const active = detents[activeIdx];

        const L = getLayout(w, h);
        const { sc, cx, badgeW, badgeH, badgeY, barW, barH, barY } = L;
        const barL = cx - barW * 0.5;
        const padX = 28 * sc;
        const span = barW - padX * 2;
        const xFor = (i) => barL + padX + (i / (detents.length - 1)) * span;
        const lensX = barL + padX + (idx / (detents.length - 1)) * span;
        const stretch = 1 + Math.min(Math.abs(idxSpring.velocity) * 0.025, 0.22);
        const refractPx = (Number(FORMA.params.refract) || 0.036) * 620 * sc;
        const dispAmt = (Number(FORMA.params.dispersion) || 0.005) * 62;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#040406' : '#efeff4';
          ctx.fillRect(0, 0, bw, bh);

          // Lush radial color aura centered behind top pill & speed rail
          const g = ctx.createRadialGradient(cx, barY - 20 * sc, 14 * sc, cx, barY - 12 * sc, barW * 0.66);
          g.addColorStop(0, curGlowHex + (dark ? '38' : '26'));
          g.addColorStop(0.60, curGlowHex + (dark ? '14' : '0e'));
          g.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, bw, bh);

          // Bottom frosted ruler track
          ctx.save();
          ctx.shadowColor = dark ? 'rgba(0,0,0,0.44)' : 'rgba(15,23,42,0.07)';
          ctx.shadowBlur = 16 * sc;
          ctx.shadowOffsetY = 6 * sc;
          ctx.beginPath();
          ctx.roundRect(barL, barY - barH * 0.5, barW, barH, barH * 0.5);
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.065)' : 'rgba(255,255,255,0.72)';
          ctx.fill();
          ctx.restore();

          ctx.beginPath();
          ctx.roundRect(barL, barY - barH * 0.5, barW, barH, barH * 0.5);
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.92)';
          ctx.lineWidth = 1.2;
          ctx.stroke();

          // Precision tick marks along lower half of track (optically magnified by convex lens!)
          const totalTicks = 24;
          for (let t = 0; t <= totalTicks; t++) {
            const tx = barL + padX + (t / totalTicks) * span;
            const isMajor = t % 6 === 0;
            const th = (isMajor ? 7.5 : 4) * sc;
            ctx.fillStyle = isMajor
              ? (dark ? 'rgba(255,255,255,0.34)' : 'rgba(15,23,42,0.28)')
              : (dark ? 'rgba(255,255,255,0.16)' : 'rgba(15,23,42,0.14)');
            ctx.fillRect(tx - 0.6 * sc, barY + barH * 0.5 - th - 5 * sc, 1.2 * sc, th);
          }

          // Speed labels baked directly in track so convex WebGL2 thumb genuinely magnifies & RGB-refracts them!
          detents.forEach((d, i) => {
            const dx = xFor(i);
            const focus = Math.max(0, 1 - Math.abs(i - idx) * 1.45);
            const isAct = focus > 0.45;
            ctx.fillStyle = isAct
              ? (dark ? d.glow : d.color)
              : (dark ? 'rgba(245,245,247,0.48)' : '#71717a');
            ctx.font = (isAct ? '700 ' : '600 ') + ((9.8 + focus * 1.6) * sc) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(d.label, dx, barY - (3 - focus * 1.2) * sc);
          });
        });

        const thumbW = 62 * sc, thumbH = barH - 6 * sc;
        const motion = Math.min(Math.abs(idxSpring.velocity) * 0.42, 1);
        surface.renderLayers(
          [
            {
              x: lensX, y: barY, w: thumbW, h: thumbH, r: thumbH * 0.5,
              sx: stretch, sy: 1 / Math.sqrt(stretch),
              refract: (7 + motion * 18) * sc, dispersion: 0.14 + motion * dispAmt, frost: 0.0, bevel: (8 + motion * 5) * sc,
              tintColor: curGlowHex, tintMix: 0.10, tintAlpha: dark ? 0.16 : (0.50 - motion * 0.38),
              glowColor: curGlowHex, glowStrength: 0.34 + motion * 0.18,
              convexMag: 0.04 + motion * 0.24, rimOutline: 0.26, shadowScale: 0.78,
              lightX: ptr.x, lightY: ptr.y, lightR: 50 * sc, lightAlpha: hov * 0.55,
            },
            {
              x: cx, y: badgeY, w: badgeW, h: badgeH, r: badgeH * 0.5,
              refract: refractPx * 0.7, dispersion: 0.18, frost: 1.5, bevel: 12 * sc,
              tintAlpha: dark ? 0.22 : 0.78,
              glowColor: curGlowHex, glowStrength: 0.32,
              rimOutline: 0.30, shadowScale: 0.80,
              lightX: ptr.x, lightY: ptr.y, lightR: 52 * sc, lightAlpha: hov * 0.45,
            },
          ],
          {
            dark,
            shadowMul: 1.08,
            shadowY: 9 * sc,
            hitBoxes: [
              { x: cx - badgeW * 0.5, y: badgeY - badgeH * 0.5, w: badgeW, h: badgeH },
              { x: barL, y: barY - barH * 0.5, w: barW, h: barH },
            ],
          }
        );

        // Foreground top badge content: live animated equalizer bars + bold speed readout
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        const eqStartX = cx - 44 * sc;
        const speedRate = active.val * 5.2;
        for (let b = 0; b < 4; b++) {
          const bh = (4.2 + Math.abs(Math.sin(elapsed * speedRate + b * 1.1)) * 7.2) * sc;
          fgCtx.fillStyle = active.color;
          fgCtx.beginPath();
          fgCtx.roundRect(eqStartX + b * 3.8 * sc, badgeY - bh * 0.5, 2.0 * sc, bh, 1.0 * sc);
          fgCtx.fill();
        }

        fgCtx.textAlign = 'left';
        fgCtx.textBaseline = 'middle';
        fgCtx.fillStyle = dark ? '#f5f5f7' : '#111114';
        fgCtx.font = '700 ' + (11.8 * sc) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        fgCtx.fillText(active.label, eqStartX + 20 * sc, badgeY + 0.4 * sc);
        const lw = fgCtx.measureText(active.label).width;
        fgCtx.fillStyle = dark ? '#8e8e93' : '#71717a';
        fgCtx.font = '500 ' + (9.8 * sc) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        fgCtx.fillText('Speed', eqStartX + 20 * sc + lw + 5 * sc, badgeY + 0.4 * sc);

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
      const idle = FORMA.createIdleController(canvas, 2800);

      const totalSec = 24;
      const leftSpring = new FORMA.Spring(2 / 24, { stiffness: 250, damping: 24 });
      const rightSpring = new FORMA.Spring(22 / 24, { stiffness: 250, damping: 24 });
      const hoverSpring = new FORMA.Spring(0, { stiffness: 220, damping: 24 });
      let ptr = { x: 0, y: 0, inside: false };
      let dragMode = null;
      let playPos = 14 / 24;
      let nextAutoAt = 2.8;
      let autoIdx = 0;
      const presets = [[2/24, 22/24], [4/24, 18/24], [2/24, 15/24], [6/24, 20/24]];

      function fmtMMSS(sec) {
        const s = Math.max(0, Math.round(sec));
        return '0:' + String(s).padStart(2, '0');
      }

      function getLayout(w, h) {
        const sc = Math.min(w / 542, h / 338, 1.85);
        const cx = w * 0.5, cy = h * 0.5;
        const pillW = 136 * sc, pillH = 34 * sc;
        const pillY = cy - 75 * sc;
        const cardW = 324 * sc, cardH = 114 * sc;
        const cardY = cy + 20 * sc;
        const waveL = cx - cardW * 0.5 + 22 * sc;
        const waveR = cx + cardW * 0.5 - 22 * sc;
        const waveY = cardY - 6 * sc;
        const waveH = 66 * sc;
        return { sc, cx, cy, pillW, pillH, pillY, cardW, cardH, cardY, waveL, waveR, waveY, waveH };
      }

      function applyDrag(t) {
        if (dragMode === 'left') leftSpring.set(Math.min(t, rightSpring.target - 0.12));
        else rightSpring.set(Math.max(t, leftSpring.target + 0.12));
      }

      canvas.addEventListener('pointerdown', (e) => {
        const rect = canvas.getBoundingClientRect();
        const L = getLayout(rect.width, rect.height);
        ptr.x = e.clientX - rect.left; ptr.y = e.clientY - rect.top; ptr.inside = true;
        hoverSpring.set(1);
        const t = FORMA.clamp((ptr.x - L.waveL) / (L.waveR - L.waveL), 0.04, 0.96);
        const dL = Math.abs(t - leftSpring.value);
        const dR = Math.abs(t - rightSpring.value);
        dragMode = dL < dR ? 'left' : 'right';
        canvas.setPointerCapture(e.pointerId);
        applyDrag(t);
        idle.markInput();
      });
      canvas.addEventListener('pointermove', (e) => {
        const rect = canvas.getBoundingClientRect();
        ptr.x = e.clientX - rect.left; ptr.y = e.clientY - rect.top; ptr.inside = true;
        hoverSpring.set(1);
        if (!dragMode) return;
        const L = getLayout(rect.width, rect.height);
        const t = FORMA.clamp((ptr.x - L.waveL) / (L.waveR - L.waveL), 0.04, 0.96);
        applyDrag(t);
        idle.markInput();
      });
      canvas.addEventListener('pointerleave', () => {
        ptr.inside = false;
        hoverSpring.set(0);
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

        if (idle.idle && !dragMode && elapsed >= nextAutoAt) {
          nextAutoAt = elapsed + 2.2;
          autoIdx = (autoIdx + 1) % presets.length;
          leftSpring.set(presets[autoIdx][0]);
          rightSpring.set(presets[autoIdx][1]);
        }

        const l = leftSpring.step(dt);
        const r = rightSpring.step(dt);
        const hov = hoverSpring.step(dt);
        playPos += dt * 0.14;
        if (playPos < l || playPos > r) playPos = l;

        const L = getLayout(w, h);
        const { sc, cx, pillW, pillH, pillY, cardW, cardH, cardY, waveL, waveR, waveY, waveH } = L;
        const waveW = waveR - waveL;
        const lx = waveL + l * waveW;
        const rx = waveL + r * waveW;
        const px = waveL + playPos * waveW;
        const bars = Math.round(Number(FORMA.params.bars) || 46);
        const refractPx = (Number(FORMA.params.refract) || 0.038) * 580 * sc;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#040406' : '#ffffff';
          ctx.fillRect(0, 0, bw, bh);

          // Dual-tone ambient aura (cool blue left, warm amber right)
          const gL = ctx.createRadialGradient(lx, cardY, 6 * sc, lx, cardY, 96 * sc);
          gL.addColorStop(0, dark ? 'rgba(0,145,255,0.22)' : 'rgba(0,136,255,0.12)');
          gL.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = gL;
          ctx.fillRect(0, 0, bw, bh);

          const gR = ctx.createRadialGradient(rx, cardY, 6 * sc, rx, cardY, 96 * sc);
          gR.addColorStop(0, dark ? 'rgba(255,146,48,0.22)' : 'rgba(255,141,40,0.12)');
          gR.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = gR;
          ctx.fillRect(0, 0, bw, bh);

          // Main frosted waveform card base
          ctx.save();
          ctx.shadowColor = dark ? 'rgba(0,0,0,0.52)' : 'rgba(15,23,42,0.08)';
          ctx.shadowBlur = 22 * sc;
          ctx.shadowOffsetY = 8 * sc;
          ctx.beginPath();
          ctx.roundRect(cx - cardW * 0.5, cardY - cardH * 0.5, cardW, cardH, 22 * sc);
          ctx.fillStyle = dark ? '#121318' : '#ffffff';
          ctx.fill();
          ctx.restore();

          ctx.beginPath();
          ctx.roundRect(cx - cardW * 0.5, cardY - cardH * 0.5, cardW, cardH, 22 * sc);
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.11)' : 'rgba(15,23,42,0.075)';
          ctx.lineWidth = 1.1;
          ctx.stroke();

          // Horizontal top & bottom blue->amber selection bracket rails
          const railGrad = ctx.createLinearGradient(lx, 0, rx, 0);
          railGrad.addColorStop(0, '#0088ff');
          railGrad.addColorStop(0.55, '#3b9eff');
          railGrad.addColorStop(1, '#ff8d28');
          ctx.strokeStyle = railGrad;
          ctx.lineWidth = 1.5 * sc;
          ctx.beginPath();
          ctx.moveTo(lx, waveY - waveH * 0.5); ctx.lineTo(rx, waveY - waveH * 0.5);
          ctx.moveTo(lx, waveY + waveH * 0.5); ctx.lineTo(rx, waveY + waveH * 0.5);
          ctx.stroke();

          // High-precision audio waveform bars (optically refracted by WebGL2 glass handles)
          const step = waveW / bars;
          const barW = Math.min(2.9 * sc, step * 0.54);
          const barGrad = ctx.createLinearGradient(lx, 0, rx, 0);
          barGrad.addColorStop(0, '#0088ff');
          barGrad.addColorStop(0.42, '#0ea5e9');
          barGrad.addColorStop(0.72, '#5aa389');
          barGrad.addColorStop(1, '#f59e0b');

          for (let i = 0; i < bars; i++) {
            const u = (i + 0.5) / bars;
            const centerEnv = 0.28 + 0.72 * Math.sin(u * Math.PI);
            const pattern = 0.30 + 0.70 * Math.abs(Math.sin(i * 0.48) * Math.cos(i * 0.21) + Math.sin(i * 1.12) * 0.30);
            const inSel = u >= l - 0.008 && u <= r + 0.008;
            const pulse = inSel ? 1 + Math.sin(elapsed * 3.8 + i * 0.5) * 0.04 : 0.76;
            const bhBar = FORMA.clamp(centerEnv * pattern * pulse * (waveH * 0.88), 4.5 * sc, waveH * 0.86);
            const bx = waveL + i * step + step * 0.5;
            ctx.fillStyle = inSel ? barGrad : (dark ? 'rgba(255,255,255,0.18)' : 'rgba(142,142,147,0.34)');
            ctx.beginPath();
            ctx.roundRect(bx - barW * 0.5, waveY - bhBar * 0.5, barW, bhBar, barW * 0.5);
            ctx.fill();
          }

          // Luminous blue vertical playhead line + glowing cap dot
          ctx.save();
          ctx.shadowColor = 'rgba(0,136,255,0.45)';
          ctx.shadowBlur = 5 * sc;
          ctx.fillStyle = '#0088ff';
          ctx.fillRect(px - 0.8 * sc, waveY - waveH * 0.5, 1.6 * sc, waveH);
          ctx.beginPath();
          ctx.arc(px, waveY - waveH * 0.5, 2.8 * sc, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();

          // Bottom time axis labels
          const axisY = cardY + cardH * 0.5 - 12 * sc;
          ctx.fillStyle = dark ? '#6e6e73' : '#9ca3af';
          ctx.font = '500 ' + (8.4 * sc) + 'px "SF Mono", ui-monospace, monospace';
          ctx.textBaseline = 'middle';
          ['0:00', '0:06', '0:12', '0:18', '0:24'].forEach((lbl, idx) => {
            const tx = waveL + (idx / 4) * waveW;
            ctx.textAlign = idx === 0 ? 'left' : idx === 4 ? 'right' : 'center';
            ctx.fillText(lbl, tx, axisY);
          });
        });

        const handleW = 19 * sc, handleH = waveH + 10 * sc;
        surface.renderLayers(
          [
            {
              x: lx, y: waveY, w: handleW, h: handleH, r: handleW * 0.5,
              refract: refractPx, dispersion: 0.28, frost: 0.0, bevel: 9 * sc,
              tintColor: '#0088ff', tintMix: 0.24, tintAlpha: dark ? 0.22 : 0.24,
              glowColor: '#0088ff', glowStrength: 0.36,
              convexMag: 0.16, rimOutline: 0.28, shadowScale: 0.65,
              lightX: ptr.x, lightY: ptr.y, lightR: 42 * sc, lightAlpha: hov * 0.5,
            },
            {
              x: rx, y: waveY, w: handleW, h: handleH, r: handleW * 0.5,
              refract: refractPx, dispersion: 0.28, frost: 0.0, bevel: 9 * sc,
              tintColor: '#ff8d28', tintMix: 0.24, tintAlpha: dark ? 0.22 : 0.24,
              glowColor: '#ff8d28', glowStrength: 0.36,
              convexMag: 0.16, rimOutline: 0.28, shadowScale: 0.65,
              lightX: ptr.x, lightY: ptr.y, lightR: 42 * sc, lightAlpha: hov * 0.5,
            },
            {
              x: cx, y: pillY, w: pillW, h: pillH, r: pillH * 0.5,
              refract: refractPx * 0.65, dispersion: 0.16, frost: 1.5, bevel: 11 * sc,
              tintAlpha: dark ? 0.22 : 0.78,
              rimOutline: 0.30, shadowScale: 0.78,
              lightX: ptr.x, lightY: ptr.y, lightR: 48 * sc, lightAlpha: hov * 0.42,
            },
          ],
          {
            dark,
            shadowMul: 1.05,
            shadowY: 8 * sc,
            hitBoxes: [
              { x: cx - cardW * 0.5 - 8 * sc, y: cardY - cardH * 0.5 - 8 * sc, w: cardW + 16 * sc, h: cardH + 16 * sc },
              { x: cx - pillW * 0.5, y: pillY - pillH * 0.5, w: pillW, h: pillH },
            ],
          }
        );

        // Foreground: top time-range pill typography + crisp grip bars on both glass handles
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        const rangeStr = fmtMMSS(l * totalSec) + ' — ' + fmtMMSS(r * totalSec);
        fgCtx.font = '700 ' + (11.8 * sc) + 'px "SF Pro Display", -apple-system, sans-serif';
        const rw = fgCtx.measureText(rangeStr).width;
        fgCtx.fillStyle = dark ? '#f5f5f7' : '#111114';
        fgCtx.textAlign = 'center';
        fgCtx.textBaseline = 'middle';
        fgCtx.fillText(rangeStr, cx, pillY + 0.4 * sc);

        fgCtx.beginPath();
        fgCtx.arc(cx - rw * 0.5 - 9.5 * sc, pillY, 2.8 * sc, 0, Math.PI * 2);
        fgCtx.fillStyle = '#0088ff';
        fgCtx.fill();

        fgCtx.beginPath();
        fgCtx.arc(cx + rw * 0.5 + 9.5 * sc, pillY, 2.8 * sc, 0, Math.PI * 2);
        fgCtx.fillStyle = '#ff8d28';
        fgCtx.fill();

        // Crisp colored center grip bars inside each crystal bracket handle
        [[lx, '#0088ff'], [rx, '#ff8d28']].forEach(([hx, col]) => {
          fgCtx.fillStyle = col;
          fgCtx.beginPath();
          fgCtx.roundRect(hx - 1.4 * sc, waveY - 11 * sc, 2.8 * sc, 22 * sc, 1.4 * sc);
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
      const idle = FORMA.createIdleController(canvas, 2600);

      const freqs = ['60Hz', '250Hz', '1kHz', '4kHz', '16kHz'];
      const presets = {
        flat:    [0.52, 0.46, 0.50, 0.53, 0.49],
        spatial: [0.74, 0.56, 0.34, 0.68, 0.78],
        vocal:   [0.36, 0.58, 0.80, 0.70, 0.48],
        bass:    [0.84, 0.72, 0.44, 0.54, 0.66],
      };
      const cycleKeys = ['flat', 'spatial', 'vocal', 'bass'];
      let cycleIdx = 0;

      const springs = presets.flat.map((v) => new FORMA.Spring(v, { stiffness: 195, damping: 20 }));
      const hoverSpring = new FORMA.Spring(0, { stiffness: 220, damping: 24 });
      let ptr = { x: 0, y: 0, inside: false };
      let activeBand = -1;
      let hoverBand = -1;
      let nextAutoAt = 1.78;

      function getLayout(w, h) {
        const sc = Math.min(w / 542, h / 338, 1.85);
        const cx = w * 0.5, cy = h * 0.5;
        const cardW = 300 * sc, cardH = 182 * sc;
        const left = cx - cardW * 0.5, top = cy - cardH * 0.5;
        const padX = 40 * sc, padT = 26 * sc, padB = 40 * sc;
        const trackT = top + padT, trackB = top + cardH - padB;
        const trackH = trackB - trackT;
        return { sc, cx, cy, cardW, cardH, left, top, padX, trackT, trackB, trackH };
      }

      function applyPreset(name) {
        const arr = presets[name] || presets.spatial;
        arr.forEach((v, i) => springs[i].set(v));
      }

      FORMA.onUpdate(({ params }) => {
        if (params.preset && params.preset !== 'spatial') {
          applyPreset(String(params.preset));
        }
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
        ptr.x = e.clientX - rect.left; ptr.y = e.clientY - rect.top; ptr.inside = true;
        hoverSpring.set(1);
        const span = L.cardW - L.padX * 2;
        activeBand = FORMA.clamp(Math.round(((ptr.x - (L.left + L.padX)) / span) * 4), 0, 4);
        hoverBand = activeBand;
        canvas.setPointerCapture(e.pointerId);
        updateFromPointer(e);
      });
      canvas.addEventListener('pointermove', (e) => {
        const rect = canvas.getBoundingClientRect();
        const L = getLayout(rect.width, rect.height);
        ptr.x = e.clientX - rect.left; ptr.y = e.clientY - rect.top; ptr.inside = true;
        hoverSpring.set(1);
        const inCard = ptr.x >= L.left && ptr.x <= L.left + L.cardW && ptr.y >= L.top && ptr.y <= L.top + L.cardH;
        if (inCard) {
          const span = L.cardW - L.padX * 2;
          hoverBand = FORMA.clamp(Math.round(((ptr.x - (L.left + L.padX)) / span) * 4), 0, 4);
        } else if (activeBand < 0) {
          hoverBand = -1;
        }
        if (activeBand >= 0) updateFromPointer(e);
      });
      canvas.addEventListener('pointerleave', () => {
        ptr.inside = false;
        hoverSpring.set(0);
        if (activeBand < 0) hoverBand = -1;
      });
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

        if (idle.idle && activeBand < 0 && elapsed >= nextAutoAt) {
          nextAutoAt = elapsed + 2.2;
          cycleIdx = (cycleIdx + 1) % cycleKeys.length;
          applyPreset(cycleKeys[cycleIdx]);
        }

        const L = getLayout(w, h);
        const { sc, cx, cy, cardW, cardH, left, top, padX, trackT, trackB, trackH } = L;
        const span = cardW - padX * 2;
        const hov = hoverSpring.step(dt);
        const vals = springs.map((s) => FORMA.clamp(s.step(dt), 0.08, 0.94));
        const pts = vals.map((v, i) => ({
          x: left + padX + (i / 4) * span,
          y: trackT + (1 - v) * trackH,
          v,
        }));
        const focusBand = activeBand >= 0 ? activeBand : hoverBand;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#040406' : '#efeff4';
          ctx.fillRect(0, 0, bw, bh);

          // Soft icy cyan ambient glow hugging EQ card
          const g = ctx.createRadialGradient(cx, cy, 12 * sc, cx, cy, cardW * 0.65);
          g.addColorStop(0, accent + (dark ? '2a' : '1d'));
          g.addColorStop(0.65, accent + (dark ? '0e' : '08'));
          g.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, bw, bh);

          // Frosted white EQ card
          ctx.save();
          ctx.shadowColor = dark ? 'rgba(0,0,0,0.52)' : 'rgba(15,23,42,0.09)';
          ctx.shadowBlur = 22 * sc;
          ctx.shadowOffsetY = 9 * sc;
          ctx.beginPath();
          ctx.roundRect(left, top, cardW, cardH, 22 * sc);
          ctx.fillStyle = dark ? '#12141a' : '#ffffff';
          ctx.fill();
          ctx.restore();

          ctx.beginPath();
          ctx.roundRect(left, top, cardW, cardH, 22 * sc);
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.14)' : 'rgba(15,23,42,0.075)';
          ctx.lineWidth = 1.1;
          ctx.stroke();

          // 0dB dashed center reference line
          const midY = trackT + trackH * 0.5;
          ctx.save();
          ctx.setLineDash([3.5 * sc, 3.5 * sc]);
          ctx.beginPath();
          ctx.moveTo(left + 16 * sc, midY);
          ctx.lineTo(left + cardW - 16 * sc, midY);
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.16)' : 'rgba(15,23,42,0.13)';
          ctx.lineWidth = 1;
          ctx.stroke();
          ctx.restore();

          // 5 recessed vertical fader channels with cyan lower fill
          pts.forEach((p) => {
            ctx.beginPath();
            ctx.roundRect(p.x - 3.6 * sc, trackT, 7.2 * sc, trackH, 3.6 * sc);
            ctx.fillStyle = dark ? 'rgba(255,255,255,0.07)' : 'rgba(15,23,42,0.08)';
            ctx.fill();

            const fillH = Math.max(0, trackB - p.y);
            if (fillH > 2) {
              ctx.beginPath();
              ctx.roundRect(p.x - 2.8 * sc, p.y, 5.6 * sc, fillH, 2.8 * sc);
              ctx.fillStyle = accent + (dark ? '38' : '28');
              ctx.fill();
            }
          });

          // Smooth glowing frequency response spline + vertical area wash
          const startX = left + 14 * sc, endX = left + cardW - 14 * sc;
          const curvePath = () => {
            ctx.beginPath();
            ctx.moveTo(startX, pts[0].y + 6 * sc);
            ctx.quadraticCurveTo((startX + pts[0].x) * 0.5, pts[0].y + 3 * sc, pts[0].x, pts[0].y);
            for (let i = 0; i < pts.length - 1; i++) {
              const p0 = pts[i], p1 = pts[i + 1];
              const mx = (p0.x + p1.x) * 0.5;
              ctx.bezierCurveTo(mx, p0.y, mx, p1.y, p1.x, p1.y);
            }
            ctx.quadraticCurveTo((pts[4].x + endX) * 0.5, pts[4].y + 3 * sc, endX, pts[4].y + 8 * sc);
          };

          ctx.save();
          curvePath();
          ctx.lineTo(endX, trackB);
          ctx.lineTo(startX, trackB);
          ctx.closePath();
          const fillG = ctx.createLinearGradient(0, trackT, 0, trackB);
          fillG.addColorStop(0, accent + (dark ? '32' : '24'));
          fillG.addColorStop(1, accent + '00');
          ctx.fillStyle = fillG;
          ctx.fill();
          ctx.restore();

          ctx.save();
          ctx.shadowColor = accent;
          ctx.shadowBlur = 11 * sc;
          curvePath();
          ctx.strokeStyle = accent;
          ctx.lineWidth = 2.6 * sc;
          ctx.lineCap = 'round';
          ctx.stroke();
          ctx.restore();

          curvePath();
          ctx.strokeStyle = 'rgba(255,255,255,0.60)';
          ctx.lineWidth = 0.95 * sc;
          ctx.stroke();

          // Bottom frequency labels (highlight active/hovered band in cyan)
          pts.forEach((p, i) => {
            const isFocus = i === focusBand;
            ctx.fillStyle = isFocus ? accent : (dark ? '#8e8e93' : '#71717a');
            ctx.font = (isFocus ? '700 ' : '600 ') + (9.2 * sc) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(freqs[i], p.x, top + cardH - 18 * sc);
          });
        });

        // 5 crystal WebGL2 circular liquid-droplet knobs optically refracting the curve & channels
        const knobR = 13.5 * sc;
        const slots = pts.map((p, i) => {
          const isAct = i === activeBand;
          const isHov = i === focusBand;
          const r = isAct ? knobR * 1.14 : (isHov ? knobR * 1.06 : knobR);
          return {
            x: p.x, y: p.y, r, circle: true,
            refract: 22 * sc, dispersion: 0.30, frost: 0.0, bevel: 10 * sc,
            tintColor: accent, tintMix: 0.28, tintAlpha: dark ? 0.24 : 0.24,
            glowColor: accent, glowStrength: isAct ? 0.56 : 0.38,
            convexMag: 0.28, rimOutline: 0.26, shadowScale: 0.65,
            lightX: ptr.x, lightY: ptr.y, lightR: 40 * sc, lightAlpha: hov * 0.55,
          };
        });

        surface.renderLayers(slots, {
          dark,
          shadowMul: 1.0,
          shadowY: 6 * sc,
          hitBoxes: [{ x: left, y: top, w: cardW, h: cardH }],
        });

        // Foreground: crisp overhead droplet catchlight + floating dB badge when actively dragging a band
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        pts.forEach((p, i) => {
          const r = i === activeBand ? knobR * 1.14 : (i === focusBand ? knobR * 1.06 : knobR);
          fgCtx.beginPath();
          fgCtx.ellipse(p.x - 2.4 * sc, p.y - 4.8 * sc, 4.2 * sc, 2.2 * sc, -0.35, 0, Math.PI * 2);
          fgCtx.fillStyle = 'rgba(255,255,255,0.88)';
          fgCtx.fill();

          fgCtx.beginPath();
          fgCtx.arc(p.x, p.y, r - 0.8, 0, Math.PI * 2);
          fgCtx.strokeStyle = 'rgba(255,255,255,0.72)';
          fgCtx.lineWidth = 1.1;
          fgCtx.stroke();
        });

        // Floating dB readout pill when dragging a band
        if (activeBand >= 0) {
          const ap = pts[activeBand];
          const db = Math.round((ap.v - 0.5) * 24);
          const dbStr = (db > 0 ? '+' : '') + db + ' dB';
          fgCtx.font = '700 ' + (9 * sc) + 'px "SF Mono", ui-monospace, monospace';
          const tw = fgCtx.measureText(dbStr).width;
          const bw = tw + 14 * sc, bh = 18 * sc;
          const bx = ap.x - bw * 0.5;
          const by = top + 6 * sc;
          fgCtx.save();
          fgCtx.shadowColor = dark ? 'rgba(0,0,0,0.45)' : 'rgba(15,23,42,0.12)';
          fgCtx.shadowBlur = 8 * sc;
          fgCtx.shadowOffsetY = 2 * sc;
          fgCtx.beginPath();
          fgCtx.roundRect(bx, by, bw, bh, bh * 0.5);
          fgCtx.fillStyle = dark ? 'rgba(32,34,42,0.92)' : 'rgba(255,255,255,0.96)';
          fgCtx.fill();
          fgCtx.restore();
          fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.16)' : 'rgba(15,23,42,0.08)';
          fgCtx.lineWidth = 1;
          fgCtx.stroke();

          fgCtx.fillStyle = dark ? '#f5f5f7' : '#18181b';
          fgCtx.textAlign = 'center';
          fgCtx.textBaseline = 'middle';
          fgCtx.fillText(dbStr, ap.x, by + bh * 0.5 + 0.3 * sc);
        }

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
      const idle = FORMA.createIdleController(canvas, 2600);

      const steps = ['Cart', 'Ship', 'Pay', 'Done'];
      let targetStep = 0;
      const headSpring = new FORMA.Spring(0, { stiffness: 190, damping: 21 });
      const tailSpring = new FORMA.Spring(0, { stiffness: 118, damping: 18 });
      const hoverSpring = new FORMA.Spring(0, { stiffness: 220, damping: 24 });
      let ptr = { x: 0, y: 0, inside: false };
      let nextAutoAt = 1.45;

      function getLayout(w, h) {
        const sc = Math.min(w / 540, h / 338, 1.85);
        const cx = w * 0.5, cy = h * 0.5;
        const span = 296 * sc;
        const lineL = cx - span * 0.5;
        const nodeY = cy - 10 * sc;
        const xFor = (i) => lineL + (i / (steps.length - 1)) * span;
        return { sc, cx, cy, span, lineL, nodeY, xFor };
      }

      canvas.addEventListener('pointerdown', (e) => {
        const rect = canvas.getBoundingClientRect();
        const L = getLayout(rect.width, rect.height);
        ptr.x = e.clientX - rect.left; ptr.y = e.clientY - rect.top; ptr.inside = true;
        hoverSpring.set(1);
        const t = FORMA.clamp((ptr.x - L.lineL) / L.span, 0, 1);
        targetStep = Math.round(t * (steps.length - 1));
        headSpring.set(targetStep);
        tailSpring.set(targetStep);
        idle.markInput();
      });
      canvas.addEventListener('pointermove', (e) => {
        const rect = canvas.getBoundingClientRect();
        ptr.x = e.clientX - rect.left; ptr.y = e.clientY - rect.top; ptr.inside = true;
        hoverSpring.set(1);
      });
      canvas.addEventListener('pointerleave', () => {
        ptr.inside = false;
        hoverSpring.set(0);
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

        if (idle.idle && elapsed >= nextAutoAt) {
          nextAutoAt = elapsed + 1.55;
          targetStep = (targetStep + 1) % steps.length;
          headSpring.set(targetStep);
          tailSpring.set(targetStep);
        }

        const head = headSpring.step(dt);
        const tail = tailSpring.step(dt);
        const hov = hoverSpring.step(dt);
        const activeIdx = Math.round(FORMA.clamp(head, 0, steps.length - 1));
        const isDone = activeIdx === 3 && head > 2.6;
        const doneGreen = '#34c759';
        const activeCol = isDone ? doneGreen : accent;

        const L = getLayout(w, h);
        const { sc, lineL, span, nodeY, xFor } = L;
        const refractPx = (Number(FORMA.params.refract) || 0.03) * 580 * sc;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#040406' : '#ffffff';
          ctx.fillRect(0, 0, bw, bh);

          // Tight luminous ambient halo under active step
          const hx = xFor(head);
          const g = ctx.createRadialGradient(hx, nodeY, 6 * sc, hx, nodeY, 58 * sc);
          g.addColorStop(0, activeCol + (dark ? '34' : '1d'));
          g.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, bw, bh);

          // Recessed background rail
          ctx.beginPath();
          ctx.roundRect(lineL, nodeY - 3.2 * sc, span, 6.4 * sc, 3.2 * sc);
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.10)' : '#e6e8ee';
          ctx.fill();

          // Vivid blue liquid progress bar (blending smoothly into green at Done)
          const fillW = Math.max(0, xFor(head) - lineL);
          if (fillW > 0.5) {
            const barG = ctx.createLinearGradient(lineL, 0, lineL + fillW, 0);
            barG.addColorStop(0, accent);
            barG.addColorStop(isDone ? 0.72 : 1, '#0091ff');
            if (isDone) barG.addColorStop(1, doneGreen);
            ctx.beginPath();
            ctx.roundRect(lineL, nodeY - 3.2 * sc, fillW, 6.4 * sc, 3.2 * sc);
            ctx.fillStyle = barG;
            ctx.fill();
          }
        });

        // 4 gemstone/crystal liquid-glass step orbs + optional traveling droplet
        const slots = steps.map((_, i) => {
          const passed = head >= i - 0.18;
          const isCur = Math.abs(head - i) < 0.45;
          const greenOrb = i === 3 && head > 2.6;
          const r = (isCur ? 21.5 : 19) * sc;
          const orbCol = greenOrb ? doneGreen : accent;
          return {
            x: xFor(i), y: nodeY, r, circle: true,
            refract: refractPx, dispersion: 0.20, frost: passed ? 0.0 : 1.0, bevel: 11 * sc,
            tintColor: passed ? orbCol : undefined,
            tintMix: passed ? 0.88 : 0.0,
            tintAlpha: passed ? 0.84 : (dark ? 0.24 : 0.82),
            glowColor: passed ? orbCol : '#94a3b8',
            glowStrength: isCur ? 0.56 : (passed ? 0.28 : 0.06),
            convexMag: 0.18, rimOutline: 0.28, shadowScale: isCur ? 0.86 : 0.74,
            lightX: ptr.x, lightY: ptr.y, lightR: 44 * sc, lightAlpha: hov * 0.50,
          };
        });

        const distHT = head - tail;
        if (distHT > 0.05 && distHT < 1.35) {
          slots.unshift({
            x: xFor((head + tail) * 0.5),
            y: nodeY,
            r: (7 + Math.min(distHT * 5.2, 3.8)) * sc,
            circle: true,
            refract: 14 * sc, dispersion: 0.22, frost: 0.0, bevel: 6 * sc,
            tintColor: activeCol, tintMix: 0.90, tintAlpha: 0.76,
            glowColor: activeCol, glowStrength: 0.45,
            shadowScale: 0.5,
          });
        }

        surface.renderLayers(slots, {
          dark,
          shadowMul: 1.05,
          shadowY: 8 * sc,
          hitBoxes: [{ x: lineL - 26 * sc, y: nodeY - 30 * sc, w: span + 52 * sc, h: 86 * sc }],
        });

        // Crisp foreground checkmarks, numbers, labels & sliding active underline
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        steps.forEach((name, i) => {
          const nx = xFor(i);
          const passed = head >= i - 0.18;
          const isCur = i === activeIdx;

          if (passed) {
            fgCtx.strokeStyle = '#ffffff';
            fgCtx.lineWidth = 2.1 * sc;
            fgCtx.lineCap = 'round';
            fgCtx.lineJoin = 'round';
            fgCtx.beginPath();
            fgCtx.moveTo(nx - 5.2 * sc, nodeY + 0.4 * sc);
            fgCtx.lineTo(nx - 1.2 * sc, nodeY + 4.4 * sc);
            fgCtx.lineTo(nx + 5.8 * sc, nodeY - 4.2 * sc);
            fgCtx.stroke();
          } else {
            fgCtx.fillStyle = dark ? '#8e8e93' : '#71717a';
            fgCtx.font = '600 ' + (11.2 * sc) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
            fgCtx.textAlign = 'center';
            fgCtx.textBaseline = 'middle';
            fgCtx.fillText(String(i + 1), nx, nodeY + 0.4 * sc);
          }

          fgCtx.fillStyle = isCur
            ? (dark ? (isDone ? '#4ade80' : '#0091ff') : activeCol)
            : (dark ? '#8e8e93' : '#71717a');
          fgCtx.font = (isCur ? '700 ' : '500 ') + (10.8 * sc) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
          fgCtx.textAlign = 'center';
          fgCtx.textBaseline = 'middle';
          fgCtx.fillText(name, nx, nodeY + 34 * sc);
        });

        // Sliding crisp underline bar beneath active label
        const ux = xFor(head);
        fgCtx.beginPath();
        fgCtx.roundRect(ux - 18 * sc, nodeY + 46 * sc, 36 * sc, 2.6 * sc, 1.3 * sc);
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
    usesWebGL: true,
    params: [
      { key: 'resistance', labelZh: '橡皮筋阻尼', labelEn: 'Rubber Resistance', type: 'range', defaultValue: 0.55, min: 0.25, max: 0.85, step: 0.05 },
      { key: 'stiffness', labelZh: '回弹刚度', labelEn: 'Spring Stiffness', type: 'range', defaultValue: 260, min: 140, max: 420, step: 10 },
    ],
    html: `<div class="lg-wrap"><canvas id="cv" class="lg-cv"></canvas><canvas id="fg" class="lg-fg"></canvas></div>`,
    css: `
      .lg-wrap { position: relative; width: 100%; height: 100%; overflow: hidden; }
      .lg-cv, .lg-fg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
      .lg-cv { cursor: grab; touch-action: none; }
      .lg-fg { pointer-events: none; }
    `,
    js: `
      const canvas = document.getElementById('cv');
      const fg = document.getElementById('fg');
      const fgCtx = fg.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2800);

      const xSpring = new FORMA.Spring(0, { stiffness: 260, damping: 24 });
      const morphSpring = new FORMA.Spring(0, { stiffness: 240, damping: 22 });
      const hoverSpring = new FORMA.Spring(0, { stiffness: 220, damping: 24 });
      let ptr = { x: 0, y: 0, inside: false };

      let dragging = false;
      let startX = 0;
      let baseX = 0;
      let flagged = false;
      let archived = false;
      let nextAutoAt = 2.75;
      let phase = 0;

      function getLayout(w, h) {
        const sc = Math.min(w / 524, h / 328, 1.85);
        const cx = w * 0.5, cy = h * 0.5;
        const cardW = 264 * sc, cardH = 66 * sc;
        const orbR = 20.5 * sc;
        const swipeHalf = -98 * sc;
        const swipeDeep = -114 * sc;
        return { sc, cx, cy, cardW, cardH, orbR, swipeHalf, swipeDeep };
      }

      canvas.addEventListener('pointerdown', (e) => {
        const rect = canvas.getBoundingClientRect();
        const L = getLayout(rect.width, rect.height);
        const px = e.clientX - rect.left, py = e.clientY - rect.top;
        ptr.x = px; ptr.y = py; ptr.inside = true;
        hoverSpring.set(1);

        // Check if user tapped Flag or Archive orb while open
        const x = xSpring.value;
        const m = morphSpring.value;
        const reveal = FORMA.clamp(-x / Math.abs(L.swipeHalf), 0, 1.3);
        if (reveal > 0.35) {
          const rightBase = L.cx + L.cardW * 0.5;
          const flagX = rightBase - 68 * L.sc;
          const archX = m > 0.45 ? rightBase - 42 * L.sc : rightBase - 14 * L.sc;
          if (m < 0.45 && Math.hypot(px - flagX, py - L.cy) <= L.orbR * 1.25) {
            flagged = !flagged;
            xSpring.set(0);
            morphSpring.set(0);
            idle.markInput();
            return;
          }
          if (Math.abs(px - archX) <= (m > 0.45 ? 56 * L.sc : L.orbR * 1.25) && Math.abs(py - L.cy) <= L.orbR * 1.25) {
            archived = !archived;
            xSpring.set(archived ? L.swipeDeep : 0);
            morphSpring.set(archived ? 1 : 0);
            idle.markInput();
            return;
          }
        }

        dragging = true;
        startX = e.clientX;
        baseX = xSpring.value;
        canvas.setPointerCapture(e.pointerId);
        idle.markInput();
      });

      canvas.addEventListener('pointermove', (e) => {
        const rect = canvas.getBoundingClientRect();
        const L = getLayout(rect.width, rect.height);
        ptr.x = e.clientX - rect.left; ptr.y = e.clientY - rect.top; ptr.inside = true;
        hoverSpring.set(1);

        if (dragging) {
          const dx = e.clientX - startX;
          let raw = baseX + dx;
          const resist = Number(FORMA.params.resistance) || 0.55;
          if (raw > 0) raw = FORMA.rubberBand(raw, 40 * L.sc, resist);
          if (raw < L.swipeDeep) raw = L.swipeDeep + FORMA.rubberBand(raw - L.swipeDeep, 50 * L.sc, resist);
          xSpring.snap(raw);
          const deep = raw < L.swipeHalf - 12 * L.sc;
          morphSpring.set(deep ? 1 : 0);
          if (deep) flagged = true;
          idle.markInput();
        } else {
          // Hover over card gently peeks open the Flag & Archive glass orbs
          const inCard = Math.abs(ptr.x - (L.cx + xSpring.value)) <= L.cardW * 0.55 && Math.abs(ptr.y - L.cy) <= L.cardH * 0.7;
          if (inCard && xSpring.target === 0 && !archived) {
            xSpring.set(L.swipeHalf);
            morphSpring.set(0);
          }
        }
      });

      canvas.addEventListener('pointerleave', () => {
        ptr.inside = false;
        hoverSpring.set(0);
        if (!dragging && !archived && morphSpring.target < 0.5) {
          xSpring.set(0);
        }
      });

      window.addEventListener('pointerup', () => {
        if (!dragging) return;
        dragging = false;
        const rect = canvas.getBoundingClientRect();
        const L = getLayout(rect.width, rect.height);
        if (xSpring.value < L.swipeHalf - 12 * L.sc) {
          archived = true;
          flagged = true;
          xSpring.set(L.swipeDeep);
          morphSpring.set(1);
        } else if (xSpring.value < -24 * L.sc) {
          archived = false;
          xSpring.set(L.swipeHalf);
          morphSpring.set(0);
        } else {
          archived = false;
          xSpring.set(0);
          morphSpring.set(0);
        }
      });

      window.addEventListener('resize', () => surface.resize());
      FORMA.onUpdate(({ params }) => {
        xSpring.stiffness = Number(params.stiffness) || 260;
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        surface.resize();
        const w = surface.width, h = surface.height, dpr = surface.dpr;
        if (fg.width !== canvas.width || fg.height !== canvas.height) {
          fg.width = canvas.width; fg.height = canvas.height;
        }
        const dark = FORMA.theme === 'dark';
        const L = getLayout(w, h);
        const { sc, cx, cy, cardW, cardH, orbR, swipeHalf, swipeDeep } = L;

        if (idle.idle && !dragging && !ptr.inside && elapsed >= nextAutoAt) {
          nextAutoAt = elapsed + 2.0;
          phase = (phase + 1) % 3;
          if (phase === 0) {
            archived = false; flagged = false;
            xSpring.set(0); morphSpring.set(0);
          } else if (phase === 1) {
            archived = false;
            xSpring.set(swipeHalf); morphSpring.set(0);
          } else {
            archived = true; flagged = true;
            xSpring.set(swipeDeep); morphSpring.set(1);
          }
        }

        const x = dragging ? xSpring.value : xSpring.step(dt);
        const m = FORMA.clamp(morphSpring.step(dt), 0, 1);
        const hov = hoverSpring.step(dt);
        const reveal = FORMA.clamp(-x / Math.abs(swipeHalf), 0, 1.35);

        const cardX = cx + x;
        const rightBase = cx + cardW * 0.5;
        const flagVis = FORMA.clamp((reveal - 0.12) / 0.55, 0, 1) * FORMA.clamp(1 - m * 1.6, 0, 1);
        const archVis = FORMA.clamp((reveal - 0.18) / 0.55, 0, 1);

        const flagSc = 0.55 + flagVis * 0.45;
        const flagX = rightBase - 68 * sc + (1 - Math.min(reveal, 1)) * 24 * sc + m * 28 * sc;
        const archW = FORMA.lerp(orbR * 2, 102 * sc, m);
        const archH = orbR * 2;
        const archSc = 0.55 + archVis * 0.45;
        const archX = FORMA.lerp(rightBase - 14 * sc + (1 - Math.min(reveal, 1)) * 26 * sc, rightBase - 42 * sc, m);

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#040406' : '#efeff4';
          ctx.fillRect(0, 0, bw, bh);

          // Subtle colored aura behind revealed action orbs
          if (archVis > 0.04) {
            const gA = ctx.createRadialGradient(archX, cy, 4 * sc, archX, cy, 56 * sc);
            gA.addColorStop(0, dark ? 'rgba(0,136,255,0.28)' : 'rgba(0,136,255,0.16)');
            gA.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.save();
            ctx.globalAlpha = archVis;
            ctx.fillStyle = gA;
            ctx.fillRect(0, 0, bw, bh);
            ctx.restore();
          }
          if (flagVis > 0.04) {
            const gF = ctx.createRadialGradient(flagX, cy, 4 * sc, flagX, cy, 48 * sc);
            gF.addColorStop(0, dark ? 'rgba(255,149,0,0.28)' : 'rgba(255,149,0,0.16)');
            gF.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.save();
            ctx.globalAlpha = flagVis;
            ctx.fillStyle = gF;
            ctx.fillRect(0, 0, bw, bh);
            ctx.restore();
          }
        });

        const slots = [
          {
            x: cardX, y: cy, w: cardW, h: cardH, r: 21 * sc,
            refract: 18 * sc, dispersion: 0.16, frost: 2.0, bevel: 16 * sc,
            tintAlpha: dark ? 0.24 : 0.82,
            rimOutline: 0.30, shadowScale: 0.94,
            lightX: ptr.x, lightY: ptr.y, lightR: 72 * sc, lightAlpha: hov * 0.45,
          },
        ];

        if (flagVis > 0.02) {
          slots.push({
            x: flagX, y: cy, r: orbR * flagSc, circle: true,
            refract: 14 * sc, dispersion: 0.16, frost: 0.2, bevel: 9 * sc,
            tintColor: '#ee7a00', tintMix: 0.96, tintAlpha: 0.94,
            glowColor: '#ff9500', glowStrength: 0.28 * flagVis,
            opacity: flagVis, rimOutline: 0.28, shadowScale: 0.78,
            lightX: ptr.x, lightY: ptr.y, lightR: 42 * sc, lightAlpha: hov * 0.5,
          });
        }
        if (archVis > 0.02) {
          slots.push({
            x: archX, y: cy, w: archW * archSc, h: archH * archSc, r: (archH * archSc) * 0.5,
            refract: 14 * sc, dispersion: 0.16, frost: 0.2, bevel: 9 * sc,
            tintColor: '#0070f3', tintMix: 0.96, tintAlpha: 0.94,
            glowColor: '#0088ff', glowStrength: 0.28 * archVis,
            opacity: archVis, rimOutline: 0.28, shadowScale: 0.80,
            lightX: ptr.x, lightY: ptr.y, lightR: 48 * sc, lightAlpha: hov * 0.5,
          });
        }

        surface.renderLayers(slots, {
          dark,
          shadowMul: 1.06,
          shadowY: 9 * sc,
          hitBoxes: [{ x: cx - cardW * 0.75, y: cy - cardH * 0.7, w: cardW * 1.5, h: cardH * 1.4 }],
        });

        // Foreground icons & crisp mail typography
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        // 1) Action orb glyphs (drawn behind card clip region so they never bleed over card)
        if (flagVis > 0.05) {
          fgCtx.save();
          fgCtx.globalAlpha = flagVis;
          fgCtx.translate(flagX, cy);
          fgCtx.scale(flagSc, flagSc);
          fgCtx.strokeStyle = '#ffffff';
          fgCtx.fillStyle = '#ffffff';
          fgCtx.lineWidth = 1.6 * sc;
          fgCtx.lineCap = 'round';
          fgCtx.lineJoin = 'round';
          fgCtx.beginPath();
          fgCtx.moveTo(-4 * sc, -6 * sc);
          fgCtx.lineTo(-4 * sc, 6.5 * sc);
          fgCtx.stroke();
          fgCtx.beginPath();
          fgCtx.moveTo(-3.5 * sc, -5.8 * sc);
          fgCtx.lineTo(5.8 * sc, -5.8 * sc);
          fgCtx.lineTo(3.8 * sc, -2.0 * sc);
          fgCtx.lineTo(5.8 * sc, 1.8 * sc);
          fgCtx.lineTo(-3.5 * sc, 1.8 * sc);
          fgCtx.closePath();
          fgCtx.fill();
          fgCtx.restore();
        }

        if (archVis > 0.05) {
          fgCtx.save();
          fgCtx.globalAlpha = archVis;
          fgCtx.translate(archX, cy);
          fgCtx.scale(archSc, archSc);
          if (m > 0.45) {
            fgCtx.fillStyle = '#ffffff';
            fgCtx.font = '700 ' + (11 * sc) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
            fgCtx.textAlign = 'center';
            fgCtx.textBaseline = 'middle';
            fgCtx.fillText('✓  Archive', 0, 0.5 * sc);
          } else {
            fgCtx.strokeStyle = '#ffffff';
            fgCtx.lineWidth = 1.65 * sc;
            fgCtx.lineCap = 'round';
            fgCtx.lineJoin = 'round';
            fgCtx.beginPath();
            fgCtx.roundRect(-6.5 * sc, -6 * sc, 13 * sc, 3.4 * sc, 1 * sc);
            fgCtx.stroke();
            fgCtx.beginPath();
            fgCtx.moveTo(-5.2 * sc, -2.6 * sc);
            fgCtx.lineTo(-5.2 * sc, 4.6 * sc);
            fgCtx.quadraticCurveTo(-5.2 * sc, 6 * sc, -3.8 * sc, 6 * sc);
            fgCtx.lineTo(3.8 * sc, 6 * sc);
            fgCtx.quadraticCurveTo(5.2 * sc, 6 * sc, 5.2 * sc, 4.6 * sc);
            fgCtx.lineTo(5.2 * sc, -2.6 * sc);
            fgCtx.moveTo(-1.8 * sc, 1.2 * sc);
            fgCtx.lineTo(1.8 * sc, 1.2 * sc);
            fgCtx.stroke();
          }
          fgCtx.restore();
        }

        // 2) Mail card foreground content
        const cL = cardX - cardW * 0.5;
        const icoX = cL + 31 * sc;
        const icoR = 16.5 * sc;
        const icoG = fgCtx.createLinearGradient(icoX - icoR, cy - icoR, icoX + icoR, cy + icoR);
        icoG.addColorStop(0, '#0091ff');
        icoG.addColorStop(1, '#007aff');
        fgCtx.beginPath();
        fgCtx.arc(icoX, cy, icoR, 0, Math.PI * 2);
        fgCtx.fillStyle = icoG;
        fgCtx.fill();

        // Envelope glyph
        fgCtx.strokeStyle = '#ffffff';
        fgCtx.lineWidth = 1.5 * sc;
        fgCtx.lineCap = 'round';
        fgCtx.lineJoin = 'round';
        fgCtx.beginPath();
        fgCtx.roundRect(icoX - 6.8 * sc, cy - 4.8 * sc, 13.6 * sc, 9.6 * sc, 2 * sc);
        fgCtx.stroke();
        fgCtx.beginPath();
        fgCtx.moveTo(icoX - 6.0 * sc, cy - 3.6 * sc);
        fgCtx.lineTo(icoX, cy + 0.8 * sc);
        fgCtx.lineTo(icoX + 6.0 * sc, cy - 3.6 * sc);
        fgCtx.stroke();

        // Title & subtitle
        fgCtx.textAlign = 'left';
        fgCtx.textBaseline = 'middle';
        fgCtx.fillStyle = dark ? '#f5f5f7' : '#111114';
        fgCtx.font = '700 ' + (12.8 * sc) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        fgCtx.fillText('Design Review', cL + 58 * sc, cy - 7 * sc);

        fgCtx.fillStyle = dark ? '#8e8e93' : '#71717a';
        fgCtx.font = '500 ' + (10.2 * sc) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        fgCtx.fillText('Ready to ship', cL + 58 * sc, cy + 8.5 * sc);

        // Orange flagged dot indicator inside right edge of card
        if (flagged) {
          fgCtx.beginPath();
          fgCtx.arc(cL + cardW - 18 * sc, cy, 3.6 * sc, 0, Math.PI * 2);
          fgCtx.fillStyle = '#ff9500';
          fgCtx.fill();
        }

        fgCtx.restore();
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
      const idle = FORMA.createIdleController(canvas, 3000);

      // State: 'idle' -> 'uploading' -> 'done' -> 'idle'
      let mode = 'idle';
      let progress = 0;
      let stateTimer = 0;
      const orbSpring = new FORMA.Spring(0, { stiffness: 195, damping: 21 });
      const doneSpring = new FORMA.Spring(0, { stiffness: 205, damping: 21 });
      const progSpring = new FORMA.Spring(0, { stiffness: 145, damping: 20 });
      const hoverSpring = new FORMA.Spring(0, { stiffness: 220, damping: 24 });
      let ptr = { x: 0, y: 0, inside: false };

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

      canvas.addEventListener('pointerdown', (e) => {
        const rect = canvas.getBoundingClientRect();
        ptr.x = e.clientX - rect.left; ptr.y = e.clientY - rect.top; ptr.inside = true;
        hoverSpring.set(1);
        if (mode === 'idle') startUpload();
        else if (mode === 'uploading') {
          progress = 1;
          progSpring.set(1);
        } else {
          mode = 'idle';
          orbSpring.set(0);
          doneSpring.set(0);
          progSpring.set(0);
          progress = 0;
          stateTimer = 0;
        }
        idle.markInput();
      });
      canvas.addEventListener('pointermove', (e) => {
        const rect = canvas.getBoundingClientRect();
        ptr.x = e.clientX - rect.left; ptr.y = e.clientY - rect.top; ptr.inside = true;
        hoverSpring.set(1);
      });
      canvas.addEventListener('pointerleave', () => {
        ptr.inside = false;
        hoverSpring.set(0);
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
          if (idle.idle && stateTimer > 1.45) startUpload();
        } else if (mode === 'uploading') {
          progress = Math.min(1, progress + dt * 0.78 * rate);
          progSpring.set(progress);
          if (progress >= 1 && stateTimer > 1.55) finishUpload();
        } else if (mode === 'done') {
          if (idle.idle && stateTimer > 1.7) {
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
        const hov = hoverSpring.step(dt);

        const sc = Math.min(w / 516, h / 322, 1.85);
        const cx = w * 0.5, cy = h * 0.5;
        const shiftX = -mDone * 24 * sc;
        const mainX = cx + shiftX;
        const curW = FORMA.lerp(156, 94, mOrb) * sc;
        const curH = FORMA.lerp(48, 94, mOrb) * sc;
        const curR = curH * 0.5;
        const orbR = 47 * sc;

        const budR = 19 * sc * mDone;
        const budX = FORMA.lerp(mainX, mainX + curW * 0.5 + 30 * sc, mDone);
        const refractPx = (Number(FORMA.params.refract) || 0.034) * 580 * sc;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#040406' : '#efeff4';
          ctx.fillRect(0, 0, bw, bh);

          // Soft ambient glow during uploading or completion
          if (mOrb > 0.04 || mDone > 0.04) {
            const glowHex = mDone > 0.4 ? '#34c759' : accent;
            const g = ctx.createRadialGradient(cx, cy, 8 * sc, cx, cy, 88 * sc);
            g.addColorStop(0, glowHex + (dark ? '34' : '22'));
            g.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.save();
            ctx.globalAlpha = Math.max(mOrb * (0.35 + p * 0.60), mDone * 0.72);
            ctx.fillStyle = g;
            ctx.fillRect(0, 0, bw, bh);
            ctx.restore();
          }

          // Rising animated translucent liquid wave inside the circular orb
          if (mOrb > 0.25 && p > 0.005) {
            ctx.save();
            ctx.beginPath();
            ctx.arc(mainX, cy, orbR - 2 * sc, 0, Math.PI * 2);
            ctx.clip();

            const waterTop = cy + orbR - p * (orbR * 2.04);
            const waveAmp = (1 - Math.abs(p - 0.5) * 1.6) * 5.2 * sc + 1.2 * sc;

            ctx.beginPath();
            ctx.moveTo(mainX - orbR, cy + orbR + 10);
            for (let x = -orbR; x <= orbR; x += 3) {
              const wy = waterTop + Math.sin(x * 0.07 + elapsed * 4.4) * waveAmp;
              ctx.lineTo(mainX + x, wy);
            }
            ctx.lineTo(mainX + orbR, cy + orbR + 10);
            ctx.closePath();
            const wg1 = ctx.createLinearGradient(0, waterTop - 10, 0, cy + orbR);
            wg1.addColorStop(0, '#38bdf8');
            wg1.addColorStop(0.50, '#0088ff');
            wg1.addColorStop(1, '#0062e0');
            ctx.fillStyle = wg1;
            ctx.fill();

            ctx.beginPath();
            ctx.moveTo(mainX - orbR, cy + orbR + 10);
            for (let x = -orbR; x <= orbR; x += 3) {
              const wy = waterTop + 1.8 * sc + Math.cos(x * 0.08 - elapsed * 3.4) * (waveAmp * 0.7);
              ctx.lineTo(mainX + x, wy);
            }
            ctx.lineTo(mainX + orbR, cy + orbR + 10);
            ctx.closePath();
            ctx.fillStyle = 'rgba(255,255,255,0.24)';
            ctx.fill();

            for (let b = 0; b < 4; b++) {
              const bu = (elapsed * 0.7 + b * 0.27) % 1;
              const bx = mainX + Math.sin(b * 2.4 + elapsed * 2) * (orbR * 0.46);
              const by = FORMA.lerp(cy + orbR, waterTop + 5 * sc, bu);
              if (by > waterTop + 3 * sc) {
                ctx.beginPath();
                ctx.arc(bx, by, (1.8 + (b % 2) * 1.1) * sc, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(255,255,255,0.48)';
                ctx.fill();
              }
            }
            ctx.restore();
          }
        });

        const isOrb = mOrb > 0.94;
        const slots = [
          {
            x: mainX, y: cy,
            w: isOrb ? orbR * 2 : curW,
            h: isOrb ? orbR * 2 : curH,
            r: isOrb ? orbR : curR,
            circle: isOrb,
            refract: refractPx, dispersion: 0.22,
            frost: FORMA.lerp(1.4, 0.0, mOrb),
            bevel: 15 * sc,
            tintColor: mDone > 0.45 ? '#34c759' : undefined,
            tintMix: mDone > 0.45 ? 0.14 : 0.0,
            tintAlpha: dark ? 0.20 : FORMA.lerp(0.80, 0.16, mOrb),
            glowColor: mDone > 0.45 ? '#34c759' : accent,
            glowStrength: 0.08 + mOrb * (0.28 + p * 0.30) + mDone * 0.32,
            convexMag: mOrb * 0.22,
            rimOutline: 0.30, shadowScale: 0.92,
            lightX: ptr.x, lightY: ptr.y, lightR: 58 * sc, lightAlpha: hov * 0.50,
          },
        ];

        if (mDone > 0.15 && budR > 5 * sc) {
          slots.push({
            x: budX, y: cy, r: budR, circle: true,
            refract: 14 * sc, dispersion: 0.18, frost: 1.0, bevel: 10 * sc,
            tintAlpha: dark ? 0.24 : 0.80,
            glowColor: accent, glowStrength: 0.22 * mDone,
            rimOutline: 0.28, shadowScale: 0.78,
            lightX: ptr.x, lightY: ptr.y, lightR: 40 * sc, lightAlpha: hov * 0.45,
          });
        }

        surface.renderLayers(slots, {
          dark,
          shadowMul: 1.08,
          shadowY: 9 * sc,
          hitBoxes: [{ x: cx - 120 * sc, y: cy - 60 * sc, w: 240 * sc, h: 120 * sc }],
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
          const ax = mainX - 26 * sc;
          fgCtx.strokeStyle = dark ? '#0091ff' : accent;
          fgCtx.lineWidth = 1.9 * sc;
          fgCtx.lineCap = 'round';
          fgCtx.lineJoin = 'round';
          fgCtx.beginPath();
          fgCtx.moveTo(ax, cy + 5.4 * sc); fgCtx.lineTo(ax, cy - 5.4 * sc);
          fgCtx.moveTo(ax - 3.8 * sc, cy - 1.6 * sc); fgCtx.lineTo(ax, cy - 5.4 * sc); fgCtx.lineTo(ax + 3.8 * sc, cy - 1.6 * sc);
          fgCtx.stroke();

          fgCtx.fillStyle = dark ? '#f5f5f7' : '#18181b';
          fgCtx.font = '600 ' + (13.2 * sc) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
          fgCtx.textAlign = 'left';
          fgCtx.textBaseline = 'middle';
          fgCtx.fillText('Upload', ax + 11 * sc, cy + 0.4 * sc);
          fgCtx.restore();
        }

        // 2) Uploading circular progress ring & crisp % readout
        if (mOrb > 0.35) {
          const alpha = FORMA.clamp((mOrb - 0.35) / 0.65, 0, 1);
          fgCtx.save();
          fgCtx.globalAlpha = alpha;

          const ringR = orbR - 2.0 * sc;
          fgCtx.beginPath();
          fgCtx.arc(mainX, cy, ringR, 0, Math.PI * 2);
          fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.08)';
          fgCtx.lineWidth = 2.6 * sc;
          fgCtx.stroke();

          if (p > 0.004) {
            const startA = -Math.PI * 0.5;
            const endA = startA + p * Math.PI * 2;
            fgCtx.beginPath();
            fgCtx.arc(mainX, cy, ringR, startA, endA);
            fgCtx.strokeStyle = p > 0.96 ? '#38bdf8' : accent;
            fgCtx.lineWidth = 3.0 * sc;
            fgCtx.lineCap = 'round';
            fgCtx.stroke();
          }

          const pctInt = Math.round(p * 100);
          fgCtx.fillStyle = p > 0.50 ? '#ffffff' : (dark ? '#f5f5f7' : '#18181b');
          fgCtx.font = '700 ' + (15.5 * sc) + 'px "SF Pro Display", -apple-system, sans-serif';
          fgCtx.textAlign = 'center';
          fgCtx.textBaseline = 'middle';
          if (p > 0.50) {
            fgCtx.shadowColor = 'rgba(0,60,140,0.32)';
            fgCtx.shadowBlur = 5 * sc;
          }
          fgCtx.fillText(pctInt + '%', mainX, cy + 0.6 * sc);
          fgCtx.restore();
        }

        // 3) Completed mint-green '✓ Uploaded' pill + detached circular '↗' action orb
        if (mDone > 0.25) {
          const alpha = FORMA.clamp((mDone - 0.25) / 0.75, 0, 1);
          fgCtx.save();
          fgCtx.globalAlpha = alpha;

          const gx = mainX - 36 * sc;
          fgCtx.strokeStyle = dark ? '#30d158' : '#248a3d';
          fgCtx.lineWidth = 1.9 * sc;
          fgCtx.lineCap = 'round';
          fgCtx.lineJoin = 'round';
          fgCtx.beginPath();
          fgCtx.moveTo(gx - 4 * sc, cy + 0.4 * sc);
          fgCtx.lineTo(gx - 0.8 * sc, cy + 3.8 * sc);
          fgCtx.lineTo(gx + 4.8 * sc, cy - 3.6 * sc);
          fgCtx.stroke();

          fgCtx.fillStyle = dark ? '#4ade80' : '#1f7a36';
          fgCtx.font = '700 ' + (12.8 * sc) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
          fgCtx.textAlign = 'left';
          fgCtx.textBaseline = 'middle';
          fgCtx.fillText('Uploaded', gx + 11 * sc, cy + 0.4 * sc);

          // Detached circular '↗' glyph
          fgCtx.strokeStyle = dark ? '#0091ff' : accent;
          fgCtx.lineWidth = 1.75 * sc;
          fgCtx.beginPath();
          fgCtx.moveTo(budX - 3.6 * sc, cy + 3.6 * sc);
          fgCtx.lineTo(budX + 3.6 * sc, cy - 3.6 * sc);
          fgCtx.moveTo(budX - 2.0 * sc, cy - 3.6 * sc);
          fgCtx.lineTo(budX + 3.6 * sc, cy - 3.6 * sc);
          fgCtx.lineTo(budX + 3.6 * sc, cy + 2.0 * sc);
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
      const idle = FORMA.createIdleController(canvas, 2800);

      let count = 128;
      let liked = false;
      const numSpring = new FORMA.Spring(128, { stiffness: 185, damping: 21 });
      const likeSpring = new FORMA.Spring(0, { stiffness: 250, damping: 22 });
      const heartSpring = new FORMA.Spring(1, { stiffness: 380, damping: 14 });
      const pillSpring = new FORMA.Spring(1, { stiffness: 320, damping: 18 });
      const hoverSpring = new FORMA.Spring(0, { stiffness: 220, damping: 24 });
      let ptr = { x: 0, y: 0, inside: false };
      const particles = [];
      let nextAutoAt = 2.75;

      function spawnBurst(cx, cy, pillW, pillH, accent, sc) {
        for (let i = 0; i < 12; i++) {
          const a = (i / 12) * Math.PI * 2 + (Math.random() - 0.5) * 0.25;
          const rx = Math.cos(a) * (pillW * 0.54);
          const ry = Math.sin(a) * (pillH * 0.54);
          const spd = (40 + Math.random() * 44) * sc;
          particles.push({
            x: cx + rx,
            y: cy + ry,
            vx: Math.cos(a) * spd,
            vy: Math.sin(a) * spd - 5 * sc,
            life: 1,
            size: (1.8 + Math.random() * 1.6) * sc,
            color: i % 3 === 0 ? '#ff6b8b' : accent,
          });
        }
      }

      function toggleLike() {
        const w = surface.width || 640, h = surface.height || 400;
        const sc = Math.min(w / 508, h / 318, 1.85);
        const accent = String(FORMA.params.accent || '#ff2d55');
        liked = !liked;
        count = liked ? 129 : 128;
        numSpring.set(count);
        likeSpring.set(liked ? 1 : 0);
        pillSpring.impulse(liked ? 1.4 : -1.0);
        if (liked) {
          heartSpring.impulse(7.0);
          spawnBurst(w * 0.5, h * 0.5, 152 * sc, 56 * sc, accent, sc);
        } else {
          heartSpring.impulse(-3.0);
        }
      }

      let downPt = { x: 0, y: 0 };
      canvas.addEventListener('pointerdown', (e) => {
        const rect = canvas.getBoundingClientRect();
        ptr.x = e.clientX - rect.left; ptr.y = e.clientY - rect.top; ptr.inside = true;
        downPt.x = e.clientX; downPt.y = e.clientY;
        hoverSpring.set(1);
      });
      canvas.addEventListener('click', (e) => {
        if (Math.hypot(e.clientX - downPt.x, e.clientY - downPt.y) > 14) return;
        toggleLike();
        idle.markInput();
      });
      canvas.addEventListener('pointermove', (e) => {
        const rect = canvas.getBoundingClientRect();
        ptr.x = e.clientX - rect.left; ptr.y = e.clientY - rect.top; ptr.inside = true;
        hoverSpring.set(1);
      });
      canvas.addEventListener('pointerleave', () => {
        ptr.inside = false;
        hoverSpring.set(0);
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

        if (idle.idle && elapsed >= nextAutoAt) {
          nextAutoAt = elapsed + 2.1;
          toggleLike();
        }

        const val = numSpring.step(dt);
        const lk = FORMA.clamp(likeSpring.step(dt), 0, 1);
        const hSc = FORMA.clamp(heartSpring.step(dt), 0.74, 1.44);
        const hov = hoverSpring.step(dt);
        const pSc = FORMA.clamp(pillSpring.step(dt), 0.94, 1.08) * (1 + hov * 0.025);

        for (let i = particles.length - 1; i >= 0; i--) {
          const pt = particles[i];
          pt.x += pt.vx * dt;
          pt.y += pt.vy * dt;
          pt.vx *= Math.pow(0.28, dt);
          pt.vy *= Math.pow(0.28, dt);
          pt.life -= dt * 1.35;
          if (pt.life <= 0) particles.splice(i, 1);
        }

        const sc = Math.min(w / 508, h / 318, 1.85);
        const cx = w * 0.5, cy = h * 0.5;
        const pillW = 152 * sc * pSc;
        const pillH = 56 * sc * pSc;
        const refractPx = (Number(FORMA.params.refract) || 0.03) * 600 * sc;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#040406' : '#efeff4';
          ctx.fillRect(0, 0, bw, bh);

          // Luminous rose ambient halo radiating smoothly when liked
          if (lk > 0.01) {
            const g = ctx.createRadialGradient(cx, cy, 8 * sc, cx, cy, 94 * sc);
            g.addColorStop(0, accent + (dark ? '3c' : '24'));
            g.addColorStop(0.55, accent + (dark ? '14' : '0c'));
            g.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.save();
            ctx.globalAlpha = lk;
            ctx.fillStyle = g;
            ctx.fillRect(0, 0, bw, bh);
            ctx.restore();
          }
        });

        surface.renderLayers(
          [
            {
              x: cx, y: cy, w: pillW, h: pillH, r: pillH * 0.5,
              refract: refractPx, dispersion: 0.22, frost: 1.4, bevel: 15 * sc,
              tintColor: accent, tintMix: lk * 0.07, tintAlpha: dark ? 0.24 : 0.84,
              glowColor: accent, glowStrength: lk * 0.62,
              rimOutline: 0.30, shadowScale: 0.92,
              lightX: ptr.x, lightY: ptr.y, lightR: 56 * sc, lightAlpha: hov * 0.55,
            },
          ],
          {
            dark,
            shadowMul: 1.08,
            shadowY: 9 * sc,
            hitBoxes: [{ x: cx - pillW * 0.65, y: cy - pillH * 0.75, w: pillW * 1.3, h: pillH * 1.5 }],
          }
        );

        // Foreground: blush rim, radial burst particles, heart glyph & mechanical vertical odometer
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        if (lk > 0.02) {
          fgCtx.save();
          fgCtx.globalAlpha = lk;
          fgCtx.beginPath();
          fgCtx.roundRect(cx - pillW * 0.5 + 0.6, cy - pillH * 0.5 + 0.6, pillW - 1.2, pillH - 1.2, pillH * 0.5);
          fgCtx.strokeStyle = dark ? 'rgba(255,45,85,0.44)' : 'rgba(255,45,85,0.30)';
          fgCtx.lineWidth = 1.15 * sc;
          fgCtx.stroke();
          fgCtx.restore();
        }

        for (const pt of particles) {
          fgCtx.save();
          fgCtx.globalAlpha = FORMA.clamp(pt.life, 0, 1);
          fgCtx.fillStyle = pt.color;
          fgCtx.beginPath();
          fgCtx.arc(pt.x, pt.y, pt.size * (0.4 + pt.life * 0.6), 0, Math.PI * 2);
          fgCtx.fill();
          fgCtx.restore();
        }

        // Heart icon
        const hx = cx - 32 * sc, hy = cy + 2.2 * sc;
        const heartSize = 18 * sc * hSc;
        if (lk < 0.98) {
          fgCtx.save();
          fgCtx.globalAlpha = 1 - lk;
          traceHeart(fgCtx, hx, hy, heartSize);
          fgCtx.strokeStyle = dark ? '#a1a1a6' : '#52525b';
          fgCtx.lineWidth = 1.75 * sc;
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

        const digitW = 13 * sc;
        const clipH = 26 * sc;
        const reelStep = 30 * sc;
        const startX = cx - 6 * sc;

        fgCtx.save();
        fgCtx.beginPath();
        fgCtx.rect(startX - 4 * sc, cy - clipH * 0.5, maxLen * digitW + 8 * sc, clipH);
        fgCtx.clip();

        fgCtx.font = '700 ' + (19.5 * sc) + 'px "SF Pro Display", -apple-system, sans-serif';
        fgCtx.textAlign = 'center';
        fgCtx.textBaseline = 'middle';
        fgCtx.fillStyle = lk > 0.5 ? accent : (dark ? '#f5f5f7' : '#18181b');

        for (let d = 0; d < maxLen; d++) {
          const dx = startX + (d + 0.5) * digitW;
          const c0 = s0[d], c1 = s1[d];
          if (c0 === c1 || frac < 0.008) {
            fgCtx.globalAlpha = 1;
            fgCtx.fillText(c0, dx, cy + 0.6 * sc);
          } else if (frac > 0.992) {
            fgCtx.globalAlpha = 1;
            fgCtx.fillText(c1, dx, cy + 0.6 * sc);
          } else {
            const off = frac * reelStep;
            const a0 = Math.max(0, 1 - frac * 1.55);
            const a1 = Math.max(0, (frac - 0.20) * 1.28);
            if (a0 > 0.01) {
              fgCtx.globalAlpha = a0;
              fgCtx.fillText(c0, dx, cy + 0.6 * sc - off);
            }
            if (a1 > 0.01) {
              fgCtx.globalAlpha = a1;
              fgCtx.fillText(c1, dx, cy + 0.6 * sc + reelStep - off);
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
