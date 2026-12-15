import type { ComponentItem } from '../../engine/types';

export const MOTION_GROUP_11: ComponentItem[] = [
  // 272. Monthly/Annual Billing Card
  {
    slug: 'motion-billing-toggle',
    section: 'motion',
    group: 'finance-ecom',
    titleZh: '月付/年付液态切换价格卡',
    titleEn: 'Monthly/Annual Billing Card',
    summaryZh: '月付/年付液态胶囊平滑切换，驱动等宽数字滚轮在 $29 与 $19 间精准滚动并弹跳呈现 -34% 省钱徽章。',
    summaryEn: 'Liquid monthly/annual billing switch smoothly rolling tabular price digits ($29 <-> $19) and popping a -34% savings pill.',
    tags: ['微交互', '弹簧动画', '卡片', '交互'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'monthlyPrice', labelZh: '月付价格', labelEn: 'Monthly Price', type: 'range', defaultValue: 29, min: 15, max: 99, step: 1, unit: '$' },
      { key: 'discountPct', labelZh: '年付折扣', labelEn: 'Annual Discount', type: 'range', defaultValue: 34, min: 10, max: 50, step: 2, unit: '%' },
      { key: 'accent', labelZh: '主题强调色', labelEn: 'Accent', type: 'color', defaultValue: '#007aff' },
    ],
    html: `
      <div class="bt-card" id="btCard">
        <div class="bt-top">
          <div class="bt-seg" id="btSeg" role="tablist">
            <div class="bt-thumb" id="btThumb"></div>
            <button class="bt-tab" id="btMonthly" type="button">Monthly</button>
            <button class="bt-tab" id="btAnnual" type="button">Annual</button>
          </div>
          <span class="bt-save" id="btSave">-34%</span>
        </div>
        <div class="bt-plan-row">
          <div>
            <div class="bt-plan-name">Forma Pro</div>
            <div class="bt-plan-note" id="btNote">Billed $228 yearly</div>
          </div>
          <div class="bt-price-wrap tabular">
            <span class="bt-curr">$</span>
            <div class="bt-digits" id="btDigits"></div>
            <span class="bt-per">/mo</span>
          </div>
        </div>
        <button class="bt-cta" id="btCta" type="button">Start 14-day Trial</button>
      </div>
    `,
    css: `
      .bt-card {
        width: 372px;
        padding: 22px 22px 20px;
        border-radius: 24px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 18px 44px rgba(0, 0, 0, 0.08);
        display: flex;
        flex-direction: column;
        gap: 18px;
      }
      [data-theme="dark"] .bt-card {
        box-shadow: 0 22px 48px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.08);
      }
      .bt-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
      }
      .bt-seg {
        position: relative;
        display: grid;
        grid-template-columns: 1fr 1fr;
        padding: 3px;
        border-radius: 999px;
        background: var(--card-surface);
        border: 1px solid var(--line);
        width: 214px;
      }
      .bt-thumb {
        position: absolute;
        top: 3px;
        left: 3px;
        width: calc(50% - 3px);
        height: calc(100% - 6px);
        border-radius: 999px;
        background: var(--card-bg);
        box-shadow: 0 3px 10px rgba(0, 0, 0, 0.10), 0 0 0 0.5px var(--line);
        will-change: transform;
      }
      .bt-tab {
        position: relative;
        z-index: 2;
        border: 0;
        background: transparent;
        padding: 7px 0;
        font-size: 12.5px;
        font-weight: 600;
        color: var(--ink-2);
        cursor: pointer;
        transition: color 180ms ease;
      }
      .bt-tab.active { color: var(--ink); }
      .bt-save {
        padding: 5px 10px;
        border-radius: 999px;
        font-size: 11.5px;
        font-weight: 700;
        font-variant-numeric: tabular-nums;
        background: color-mix(in srgb, var(--apple-green) 16%, transparent);
        color: var(--apple-green);
        border: 1px solid color-mix(in srgb, var(--apple-green) 34%, transparent);
        will-change: transform, opacity;
      }
      .bt-plan-row {
        display: flex;
        align-items: flex-end;
        justify-content: space-between;
        gap: 12px;
      }
      .bt-plan-name {
        font-size: 17px;
        font-weight: 700;
        letter-spacing: -0.02em;
        color: var(--ink);
      }
      .bt-plan-note {
        margin-top: 3px;
        font-size: 12px;
        color: var(--ink-2);
      }
      .bt-price-wrap {
        display: inline-flex;
        align-items: baseline;
        gap: 1px;
        color: var(--ink);
      }
      .bt-curr {
        font-size: 18px;
        font-weight: 600;
        color: var(--ink-2);
        transform: translateY(-10px);
      }
      .bt-digits {
        display: inline-flex;
        height: 44px;
        overflow: hidden;
        mask-image: linear-gradient(to bottom, transparent, #000 18%, #000 82%, transparent);
        -webkit-mask-image: linear-gradient(to bottom, transparent, #000 18%, #000 82%, transparent);
      }
      .bt-col {
        width: 24px;
        height: 44px;
        overflow: hidden;
        position: relative;
      }
      .bt-strip {
        display: flex;
        flex-direction: column;
        will-change: transform;
      }
      .bt-cell {
        height: 44px;
        line-height: 44px;
        font-size: 38px;
        font-weight: 700;
        letter-spacing: -0.04em;
        text-align: center;
      }
      .bt-per {
        font-size: 13px;
        font-weight: 500;
        color: var(--ink-2);
        margin-left: 2px;
      }
      .bt-cta {
        border: 0;
        border-radius: 14px;
        padding: 11px 16px;
        background: var(--accent);
        color: #ffffff;
        font-size: 13.5px;
        font-weight: 600;
        cursor: pointer;
        box-shadow: 0 8px 20px color-mix(in srgb, var(--accent) 28%, transparent);
        transition: transform 140ms cubic-bezier(0.2, 0.8, 0.2, 1), filter 160ms ease;
      }
      .bt-cta:active { transform: scale(0.97); }
    `,
    js: `
      const card = document.getElementById('btCard');
      const seg = document.getElementById('btSeg');
      const thumb = document.getElementById('btThumb');
      const btnM = document.getElementById('btMonthly');
      const btnA = document.getElementById('btAnnual');
      const saveEl = document.getElementById('btSave');
      const noteEl = document.getElementById('btNote');
      const digitsEl = document.getElementById('btDigits');
      const ctaEl = document.getElementById('btCta');

      const cols = [];
      const digitSprings = [];
      for (let c = 0; c < 2; c++) {
        const col = document.createElement('div');
        col.className = 'bt-col';
        const strip = document.createElement('div');
        strip.className = 'bt-strip';
        for (let d = 0; d <= 9; d++) {
          const cell = document.createElement('div');
          cell.className = 'bt-cell';
          cell.textContent = String(d);
          strip.appendChild(cell);
        }
        col.appendChild(strip);
        digitsEl.appendChild(col);
        cols.push(strip);
        digitSprings.push(new FORMA.Spring(0, { stiffness: 220, damping: 24 }));
      }

      const idle = FORMA.createIdleController(card, 2400);
      const thumbSpring = new FORMA.Spring(1, { stiffness: 320, damping: 26 });
      const badgeScale = new FORMA.Spring(1, { stiffness: 380, damping: 18 });
      let annual = true;
      let lastCycle = -1;

      function computePrice() {
        const m = Math.round(Number(FORMA.params.monthlyPrice) || 29);
        const pct = Math.round(Number(FORMA.params.discountPct) || 34);
        const a = Math.max(1, Math.round(m * (1 - pct / 100)));
        return { m, a, pct, active: annual ? a : m };
      }

      function syncTargets(animateBadge) {
        const p = computePrice();
        btnM.classList.toggle('active', !annual);
        btnA.classList.toggle('active', annual);
        thumbSpring.set(annual ? 1 : 0);
        badgeScale.set(annual ? 1 : 0.72);
        if (animateBadge && annual) badgeScale.impulse(4.2);
        saveEl.textContent = '-' + p.pct + '%';
        noteEl.textContent = annual ? ('Billed $' + (p.a * 12) + ' yearly') : 'Billed monthly · Cancel anytime';
        const s = String(p.active).padStart(2, '0');
        digitSprings[0].set(Number(s[0]));
        digitSprings[1].set(Number(s[1]));
      }

      btnM.addEventListener('click', () => { annual = false; idle.markInput(); syncTargets(true); });
      btnA.addEventListener('click', () => { annual = true; idle.markInput(); syncTargets(true); });
      ctaEl.addEventListener('click', () => {
        ctaEl.textContent = annual ? 'Annual Trial Active ✓' : 'Monthly Trial Active ✓';
        idle.markInput();
        setTimeout(() => { ctaEl.textContent = 'Start 14-day Trial'; }, 1400);
      });

      FORMA.onUpdate(() => syncTargets(false));
      syncTargets(false);
      const initP = computePrice();
      const initS = String(initP.active).padStart(2, '0');
      digitSprings[0].snap(Number(initS[0]));
      digitSprings[1].snap(Number(initS[1]));

      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        if (idle.idle) {
          const cycle = Math.floor(t / 2.2) % 2;
          if (cycle !== lastCycle) {
            lastCycle = cycle;
            annual = cycle === 0;
            syncTargets(true);
          }
        }
        const tv = thumbSpring.step(dt);
        const halfW = (seg.clientWidth - 6) * 0.5;
        thumb.style.transform = 'translate3d(' + (tv * halfW).toFixed(2) + 'px, 0, 0)';

        const bs = Math.max(0.5, badgeScale.step(dt));
        saveEl.style.transform = 'scale(' + bs.toFixed(3) + ')';
        saveEl.style.opacity = annual ? '1' : '0.42';

        for (let i = 0; i < 2; i++) {
          const dv = digitSprings[i].step(dt);
          cols[i].style.transform = 'translate3d(0, ' + (-dv * 44).toFixed(2) + 'px, 0)';
        }
      });
    `,
  },

  // 273. Elastic Usage Quota Pricing Slider
  {
    slug: 'motion-quota-slider',
    section: 'motion',
    group: 'finance-ecom',
    titleZh: '弹性用量实时算费标尺',
    titleEn: 'Elastic Usage Quota Pricing Slider',
    summaryZh: '磁吸档位刻度尺实时联动算费，拖拽或点击刻度时阻尼滑块吸附至档位并平滑滚动月费总额。',
    summaryEn: 'Interactive usage tier slider with magnetic detent stops calculating live pricing and rolling tabular monthly cost.',
    tags: ['微交互', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'unitRate', labelZh: '费率系数', labelEn: 'Rate Multiplier', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1, unit: 'x' },
      { key: 'magnetism', labelZh: '磁吸强度', labelEn: 'Magnetism', type: 'range', defaultValue: 0.78, min: 0.2, max: 1.0, step: 0.05 },
      { key: 'accent', labelZh: '轨道高光', labelEn: 'Accent', type: 'color', defaultValue: '#007aff' },
    ],
    html: `
      <div class="qs-card" id="qsCard">
        <div class="qs-head">
          <div>
            <div class="qs-kicker mono">API REQUEST QUOTA</div>
            <div class="qs-tier-row">
              <span class="qs-quota tabular" id="qsQuota">100k</span>
              <span class="qs-badge" id="qsTier">Pro Tier</span>
            </div>
          </div>
          <div class="qs-cost tabular">
            <span class="qs-cost-val" id="qsCost">$89</span>
            <span class="qs-cost-sub">/month</span>
          </div>
        </div>
        <div class="qs-rail-wrap" id="qsRail">
          <div class="qs-track">
            <div class="qs-fill" id="qsFill"></div>
          </div>
          <div class="qs-stops" id="qsStops"></div>
          <div class="qs-thumb" id="qsThumb"></div>
        </div>
        <div class="qs-labels mono" id="qsLabels">
          <span>10k</span><span>50k</span><span>100k</span><span>250k</span><span>500k</span>
        </div>
      </div>
    `,
    css: `
      .qs-card {
        width: 410px;
        padding: 22px 24px 20px;
        border-radius: 24px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 18px 42px rgba(0, 0, 0, 0.07);
      }
      [data-theme="dark"] .qs-card {
        box-shadow: 0 22px 48px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.07);
      }
      .qs-head {
        display: flex;
        justify-content: space-between;
        align-items: flex-end;
        margin-bottom: 22px;
      }
      .qs-kicker {
        font-size: 10px;
        letter-spacing: 0.12em;
        color: var(--ink-3);
        margin-bottom: 6px;
      }
      .qs-tier-row {
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .qs-quota {
        font-size: 26px;
        font-weight: 700;
        letter-spacing: -0.03em;
        color: var(--ink);
      }
      .qs-badge {
        font-size: 11px;
        font-weight: 600;
        padding: 3px 9px;
        border-radius: 999px;
        background: color-mix(in srgb, var(--accent) 13%, transparent);
        color: var(--accent);
      }
      .qs-cost { text-align: right; }
      .qs-cost-val {
        font-size: 30px;
        font-weight: 700;
        letter-spacing: -0.03em;
        color: var(--ink);
      }
      .qs-cost-sub {
        font-size: 12px;
        color: var(--ink-2);
        margin-left: 2px;
      }
      .qs-rail-wrap {
        position: relative;
        height: 36px;
        display: flex;
        align-items: center;
        cursor: ew-resize;
        touch-action: none;
      }
      .qs-track {
        position: relative;
        width: 100%;
        height: 7px;
        border-radius: 999px;
        background: var(--card-surface);
        overflow: hidden;
      }
      .qs-fill {
        height: 100%;
        width: 50%;
        border-radius: 999px;
        background: linear-gradient(90deg, color-mix(in srgb, var(--accent) 72%, #38bdf8), var(--accent));
        will-change: width;
      }
      .qs-stops {
        position: absolute;
        inset: 0;
        pointer-events: none;
      }
      .qs-dot {
        position: absolute;
        top: 50%;
        width: 7px;
        height: 7px;
        border-radius: 50%;
        transform: translate(-50%, -50%);
        background: var(--line-strong);
        transition: background 180ms ease, transform 180ms ease;
      }
      .qs-dot.passed {
        background: var(--card-bg);
        box-shadow: 0 0 0 2px var(--accent);
      }
      .qs-thumb {
        position: absolute;
        top: 50%;
        left: 0;
        width: 24px;
        height: 24px;
        border-radius: 50%;
        background: #ffffff;
        border: 2.5px solid var(--accent);
        box-shadow: 0 5px 14px rgba(0, 0, 0, 0.18);
        will-change: transform;
      }
      .qs-labels {
        display: flex;
        justify-content: space-between;
        margin-top: 6px;
        font-size: 10.5px;
        color: var(--ink-3);
      }
    `,
    js: `
      const card = document.getElementById('qsCard');
      const rail = document.getElementById('qsRail');
      const fillEl = document.getElementById('qsFill');
      const thumbEl = document.getElementById('qsThumb');
      const stopsEl = document.getElementById('qsStops');
      const quotaEl = document.getElementById('qsQuota');
      const tierEl = document.getElementById('qsTier');
      const costEl = document.getElementById('qsCost');

      const stops = [0, 0.25, 0.5, 0.75, 1];
      const tiers = [
        { q: '10k', name: 'Starter', base: 19 },
        { q: '50k', name: 'Growth', base: 49 },
        { q: '100k', name: 'Pro Tier', base: 89 },
        { q: '250k', name: 'Scale', base: 179 },
        { q: '500k', name: 'Enterprise', base: 299 }
      ];

      const dots = stops.map((s) => {
        const d = document.createElement('div');
        d.className = 'qs-dot';
        d.style.left = (s * 100) + '%';
        stopsEl.appendChild(d);
        return d;
      });

      const idle = FORMA.createIdleController(card, 2200);
      const pos = new FORMA.Spring(0.5, { stiffness: 280, damping: 26 });
      const costSpring = new FORMA.Spring(89, { stiffness: 210, damping: 24 });
      const pressSpring = new FORMA.Spring(1, { stiffness: 420, damping: 24 });
      let dragging = false;

      function setFromClientX(clientX) {
        const r = rail.getBoundingClientRect();
        const raw = FORMA.clamp((clientX - r.left) / (r.width || 1), 0, 1);
        const mag = Number(FORMA.params.magnetism) || 0.78;
        const snapped = FORMA.magneticSnap(raw, stops, 0.085, mag);
        pos.set(snapped);
      }

      rail.addEventListener('pointerdown', (e) => {
        dragging = true;
        rail.setPointerCapture(e.pointerId);
        pressSpring.set(1.16);
        setFromClientX(e.clientX);
      });
      rail.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        setFromClientX(e.clientX);
      });
      const endDrag = () => {
        if (!dragging) return;
        dragging = false;
        pressSpring.set(1);
        const idx = Math.round(pos.target * 4);
        pos.set(stops[idx]);
      };
      rail.addEventListener('pointerup', endDrag);
      rail.addEventListener('pointercancel', endDrag);

      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        if (idle.idle && !dragging) {
          const stepIdx = Math.floor(t / 1.45) % stops.length;
          pos.set(stops[stepIdx]);
        }

        const v = FORMA.clamp(pos.step(dt), 0, 1);
        const ps = pressSpring.step(dt);
        const idx = FORMA.clamp(Math.round(v * 4), 0, 4);
        const mult = Number(FORMA.params.unitRate) || 1.0;

        // Interpolate base cost smoothly along stops
        const segF = v * 4;
        const i0 = Math.min(3, Math.floor(segF));
        const frac = segF - i0;
        const interpBase = FORMA.lerp(tiers[i0].base, tiers[i0 + 1].base, frac) * mult;
        costSpring.set(interpBase);
        const dispCost = Math.round(costSpring.step(dt));

        const rw = rail.clientWidth || 360;
        fillEl.style.width = (v * 100).toFixed(2) + '%';
        thumbEl.style.transform = 'translate3d(' + (v * rw - 12).toFixed(2) + 'px, -50%, 0) scale(' + ps.toFixed(3) + ')';
        quotaEl.textContent = tiers[idx].q;
        tierEl.textContent = tiers[idx].name;
        costEl.textContent = '$' + dispCost;
        for (let i = 0; i < dots.length; i++) {
          dots[i].classList.toggle('passed', v >= stops[i] - 0.01);
        }
      });
    `,
  },

  // 274. Optical Payment Verification Seal
  {
    slug: 'motion-payment-seal',
    section: 'motion',
    group: 'finance-ecom',
    titleZh: '支付核验光学涟漪印章',
    titleEn: 'Optical Payment Verification Seal',
    summaryZh: '暗黑曜石支付回执中的核验印章，逐帧扩散多层光学同心涟漪并弹性绘出 Apple-Green 核验对勾。',
    summaryEn: 'Verified obsidian payment stamp emitting concentric optical ripples and an Apple-green spring check seal.',
    tags: ['微交互', '暗黑质感', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'rippleSpeed', labelZh: '涟漪速度', labelEn: 'Ripple Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1, unit: 'x' },
      { key: 'ringCount', labelZh: '涟漪层数', labelEn: 'Ripple Rings', type: 'range', defaultValue: 3, min: 2, max: 5, step: 1 },
      { key: 'accent', labelZh: '核验光色', labelEn: 'Seal Accent', type: 'color', defaultValue: '#30d158' },
    ],
    html: `
      <div class="ps-card" id="psCard">
        <div class="ps-seal-zone" id="psZone">
          <canvas class="ps-canvas" id="psCanvas" width="220" height="220"></canvas>
          <div class="ps-core" id="psCore">
            <svg viewBox="0 0 36 36" width="36" height="36" fill="none">
              <path id="psCheck" d="M9.5 18.5L15.4 24.4L26.8 12.6" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
        </div>
        <div class="ps-meta">
          <div class="ps-status mono" id="psStatus">VERIFIED · SETTLED</div>
          <div class="ps-amount tabular">$248.00</div>
          <div class="ps-sub">Click seal to re-verify optical signature</div>
        </div>
      </div>
    `,
    css: `
      .ps-card {
        width: 396px;
        padding: 18px 24px;
        border-radius: 26px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 24px 54px rgba(0, 0, 0, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.08);
        display: flex;
        align-items: center;
        gap: 18px;
        cursor: pointer;
      }
      .ps-seal-zone {
        position: relative;
        width: 148px;
        height: 148px;
        flex-shrink: 0;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .ps-canvas {
        position: absolute;
        inset: 0;
        width: 148px;
        height: 148px;
        pointer-events: none;
      }
      .ps-core {
        position: relative;
        z-index: 2;
        width: 64px;
        height: 64px;
        border-radius: 50%;
        background: radial-gradient(circle at 30% 25%, color-mix(in srgb, var(--accent) 82%, #ffffff), var(--accent));
        box-shadow: 0 10px 28px color-mix(in srgb, var(--accent) 45%, transparent), inset 0 1px 1px rgba(255, 255, 255, 0.55);
        display: flex;
        align-items: center;
        justify-content: center;
        will-change: transform;
      }
      .ps-meta { flex: 1; }
      .ps-status {
        font-size: 10.5px;
        font-weight: 700;
        letter-spacing: 0.12em;
        color: var(--accent);
        margin-bottom: 6px;
      }
      .ps-amount {
        font-size: 32px;
        font-weight: 700;
        letter-spacing: -0.03em;
        color: var(--ink);
        line-height: 1.05;
      }
      .ps-sub {
        margin-top: 7px;
        font-size: 11.5px;
        color: var(--ink-2);
        line-height: 1.35;
      }
    `,
    js: `
      const card = document.getElementById('psCard');
      const canvas = document.getElementById('psCanvas');
      const ctx = canvas.getContext('2d');
      const core = document.getElementById('psCore');
      const checkPath = document.getElementById('psCheck');
      const statusEl = document.getElementById('psStatus');

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = 148 * dpr;
      canvas.height = 148 * dpr;
      ctx.scale(dpr, dpr);

      const pathLen = 30;
      checkPath.style.strokeDasharray = String(pathLen);

      const idle = FORMA.createIdleController(card, 2400);
      const scaleSpring = new FORMA.Spring(1, { stiffness: 320, damping: 16 });
      const checkSpring = new FORMA.Spring(1, { stiffness: 180, damping: 20 });
      let burstPhase = 0;

      function triggerStamp() {
        burstPhase = 0.001;
        scaleSpring.snap(0.76);
        scaleSpring.set(1);
        scaleSpring.impulse(3.2);
        checkSpring.snap(0);
        checkSpring.set(1);
        statusEl.textContent = 'VERIFIED · SETTLED';
      }

      card.addEventListener('click', () => {
        idle.markInput();
        triggerStamp();
      });

      let lastCycle = -1;
      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        const spd = Number(FORMA.params.rippleSpeed) || 1.0;
        const rings = Math.max(2, Math.round(Number(FORMA.params.ringCount) || 3));
        const accent = String(FORMA.params.accent || '#30d158');

        if (idle.idle) {
          const cycle = Math.floor((t * spd) / 2.6);
          if (cycle !== lastCycle) {
            lastCycle = cycle;
            triggerStamp();
          }
        }

        burstPhase += dt * spd * 0.72;
        const sc = scaleSpring.step(dt);
        const ch = FORMA.clamp(checkSpring.step(dt), 0, 1);

        core.style.transform = 'scale(' + sc.toFixed(3) + ')';
        checkPath.style.strokeDashoffset = (pathLen * (1 - ch)).toFixed(2);

        ctx.clearRect(0, 0, 148, 148);
        const cx = 74;
        const cy = 74;

        for (let i = 0; i < rings; i++) {
          const p = (t * 0.42 * spd + i / rings) % 1;
          const r = 32 + p * 40;
          const alpha = (1 - p) * (1 - p) * 0.55;
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.strokeStyle = accent;
          ctx.globalAlpha = alpha;
          ctx.lineWidth = 1.6 * (1 - p * 0.5);
          ctx.stroke();
        }

        if (burstPhase > 0 && burstPhase < 1.15) {
          const bp = Math.min(1, burstPhase);
          const br = 30 + bp * 42;
          ctx.beginPath();
          ctx.arc(cx, cy, br, 0, Math.PI * 2);
          ctx.strokeStyle = '#ffffff';
          ctx.globalAlpha = (1 - bp) * 0.55;
          ctx.lineWidth = 2.2 * (1 - bp * 0.6);
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
      });
    `,
  },

  // 275. Proportional Plan Tier Bubbles
  {
    slug: 'motion-tier-bubbles',
    section: 'motion',
    group: 'finance-ecom',
    titleZh: '阶梯套餐悬浮气泡对照',
    titleEn: 'Proportional Plan Tier Bubbles',
    summaryZh: '三颗按配额面积比例缩放的磨砂玻璃悬浮气泡，柔缓呼吸起伏并支持点击切换选中态与配额摘要。',
    summaryEn: 'Three smoothly bobbing proportional frosted glass bubbles comparing Starter, Pro, and Scale plan quotas.',
    tags: ['微交互', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'floatAmp', labelZh: '悬浮振幅', labelEn: 'Float Amplitude', type: 'range', defaultValue: 6.5, min: 2, max: 12, step: 0.5, unit: 'px' },
      { key: 'scaleGap', labelZh: '选中放大', labelEn: 'Active Pop', type: 'range', defaultValue: 1.09, min: 1.02, max: 1.18, step: 0.01, unit: 'x' },
      { key: 'accent', labelZh: '气泡主色', labelEn: 'Accent', type: 'color', defaultValue: '#0284c7' },
    ],
    html: `
      <div class="tb-wrap" id="tbWrap">
        <div class="tb-bubbles" id="tbBubbles">
          <button class="tb-bub tb-b0" data-idx="0" type="button">
            <span class="tb-name">Starter</span>
            <span class="tb-cap tabular">20 GB</span>
            <span class="tb-pr mono">$12</span>
          </button>
          <button class="tb-bub tb-b1 active" data-idx="1" type="button">
            <span class="tb-name">Pro</span>
            <span class="tb-cap tabular">120 GB</span>
            <span class="tb-pr mono">$39</span>
          </button>
          <button class="tb-bub tb-b2" data-idx="2" type="button">
            <span class="tb-name">Scale</span>
            <span class="tb-cap tabular">500 GB</span>
            <span class="tb-pr mono">$99</span>
          </button>
        </div>
        <div class="tb-foot" id="tbFoot">Pro · 120 GB NVMe · 8 team seats included</div>
      </div>
    `,
    css: `
      .tb-wrap {
        width: 432px;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 16px;
      }
      .tb-bubbles {
        width: 100%;
        height: 176px;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 18px;
      }
      .tb-bub {
        border-radius: 50%;
        border: 1px solid var(--line-strong);
        background: radial-gradient(circle at 30% 24%, var(--glass-border), var(--glass-bg));
        backdrop-filter: blur(14px);
        -webkit-backdrop-filter: blur(14px);
        box-shadow: 0 14px 32px rgba(0, 0, 0, 0.08), inset 0 1px 1px rgba(255, 255, 255, 0.6);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 2px;
        cursor: pointer;
        color: var(--ink);
        will-change: transform;
        transition: border-color 220ms ease, box-shadow 220ms ease;
      }
      .tb-b0 { width: 92px; height: 92px; }
      .tb-b1 { width: 120px; height: 120px; }
      .tb-b2 { width: 148px; height: 148px; }
      .tb-bub.active {
        border-color: color-mix(in srgb, var(--accent) 65%, transparent);
        background: radial-gradient(circle at 30% 24%, color-mix(in srgb, var(--accent) 22%, var(--card-bg)), color-mix(in srgb, var(--accent) 9%, var(--card-bg)));
        box-shadow: 0 18px 38px color-mix(in srgb, var(--accent) 22%, transparent), inset 0 1px 1px rgba(255, 255, 255, 0.7);
      }
      .tb-name { font-size: 11px; font-weight: 600; color: var(--ink-2); }
      .tb-cap { font-size: 16px; font-weight: 700; letter-spacing: -0.02em; }
      .tb-b2 .tb-cap { font-size: 19px; }
      .tb-pr { font-size: 11.5px; color: var(--accent); font-weight: 600; }
      .tb-foot {
        padding: 8px 16px;
        border-radius: 999px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        font-size: 12px;
        color: var(--ink-2);
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.05);
      }
    `,
    js: `
      const wrap = document.getElementById('tbWrap');
      const foot = document.getElementById('tbFoot');
      const btns = Array.from(wrap.querySelectorAll('.tb-bub'));
      const notes = [
        'Starter · 20 GB NVMe · Ideal for solo builders',
        'Pro · 120 GB NVMe · 8 team seats included',
        'Scale · 500 GB NVMe · Dedicated SLA & audit logs'
      ];

      const idle = FORMA.createIdleController(wrap, 2400);
      const springs = btns.map((_, i) => new FORMA.Spring(i === 1 ? 1.09 : 1, { stiffness: 260, damping: 18 }));
      let activeIdx = 1;
      let lastCycle = -1;

      function select(idx) {
        activeIdx = idx;
        const pop = Number(FORMA.params.scaleGap) || 1.09;
        btns.forEach((b, i) => {
          b.classList.toggle('active', i === idx);
          springs[i].set(i === idx ? pop : 0.96);
          if (i === idx) springs[i].impulse(1.8);
        });
        foot.textContent = notes[idx];
      }

      btns.forEach((b, i) => {
        b.addEventListener('click', () => { idle.markInput(); select(i); });
        b.addEventListener('pointerenter', () => { idle.markInput(); select(i); });
      });

      FORMA.onUpdate(() => select(activeIdx));

      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        const amp = Number(FORMA.params.floatAmp) || 6.5;

        if (idle.idle) {
          const cycle = Math.floor(t / 2.2) % 3;
          if (cycle !== lastCycle) {
            lastCycle = cycle;
            select(cycle);
          }
        }

        btns.forEach((b, i) => {
          const sc = springs[i].step(dt);
          const y = Math.sin(t * 1.65 + i * 2.1) * amp;
          b.style.transform = 'translate3d(0, ' + y.toFixed(2) + 'px, 0) scale(' + sc.toFixed(3) + ')';
        });
      });
    `,
  },

  // 276. Split-Flap Live Quote Ticker
  {
    slug: 'motion-rate-ticker',
    section: 'motion',
    group: 'finance-ecom',
    titleZh: '实时报价机械翻牌屏',
    titleEn: 'Split-Flap Live Quote Ticker',
    summaryZh: '暗黑机械机场翻牌质感报价屏，USD/EUR 与 BTC 汇率实时跳动时触发逐位 3D 翻页与涨跌徽章。',
    summaryEn: 'Dark mechanical split-flap ticker smoothly flipping live USD/EUR and BTC quotes with 3D hinged digits.',
    tags: ['微交互', '暗黑质感', '卡片', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'tickRate', labelZh: '刷新频率', labelEn: 'Tick Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.2, step: 0.1, unit: 'x' },
      { key: 'volatility', labelZh: '波动幅度', labelEn: 'Volatility', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.0, step: 0.2, unit: 'x' },
      { key: 'accent', labelZh: '上涨高亮', labelEn: 'Up Accent', type: 'color', defaultValue: '#30d158' },
    ],
    html: `
      <div class="rt-board" id="rtBoard">
        <div class="rt-head mono">
          <span><i class="rt-live"></i>LIVE MARKET FLAP</span>
          <span>CLICK TO TICK</span>
        </div>
        <div class="rt-row">
          <div class="rt-pair">
            <div class="rt-sym">USD / EUR</div>
            <div class="rt-delta up mono" id="rtD0">+0.18%</div>
          </div>
          <div class="rt-flaps mono" id="rtF0"></div>
        </div>
        <div class="rt-row">
          <div class="rt-pair">
            <div class="rt-sym">BTC / USD</div>
            <div class="rt-delta up mono" id="rtD1">+2.41%</div>
          </div>
          <div class="rt-flaps mono" id="rtF1"></div>
        </div>
      </div>
    `,
    css: `
      .rt-board {
        width: 424px;
        padding: 18px 20px;
        border-radius: 22px;
        background: #0d0d10;
        border: 1px solid rgba(255, 255, 255, 0.12);
        box-shadow: 0 24px 52px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.08);
        display: flex;
        flex-direction: column;
        gap: 12px;
        cursor: pointer;
        color: #f5f5f7;
      }
      .rt-head {
        display: flex;
        justify-content: space-between;
        font-size: 10px;
        letter-spacing: 0.13em;
        color: #8e8e93;
      }
      .rt-live {
        display: inline-block;
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: var(--accent);
        margin-right: 6px;
        vertical-align: middle;
        box-shadow: 0 0 8px var(--accent);
      }
      .rt-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 10px 12px;
        border-radius: 14px;
        background: #16161a;
        border: 1px solid rgba(255, 255, 255, 0.07);
      }
      .rt-sym {
        font-size: 13px;
        font-weight: 700;
        letter-spacing: 0.02em;
      }
      .rt-delta {
        margin-top: 3px;
        font-size: 11px;
        font-weight: 600;
      }
      .rt-delta.up { color: var(--accent); }
      .rt-delta.down { color: var(--apple-red); }
      .rt-flaps {
        display: flex;
        gap: 4px;
        perspective: 360px;
      }
      .rt-tile {
        position: relative;
        width: 26px;
        height: 36px;
        border-radius: 6px;
        background: linear-gradient(180deg, #25252b 0%, #1c1c21 49%, #141418 51%, #1f1f25 100%);
        border: 1px solid rgba(255, 255, 255, 0.1);
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.45);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 18px;
        font-weight: 700;
        color: #f5f5f7;
        transform-style: preserve-3d;
        will-change: transform;
      }
      .rt-tile::after {
        content: "";
        position: absolute;
        left: 0;
        right: 0;
        top: 50%;
        height: 1px;
        background: rgba(0, 0, 0, 0.65);
      }
      .rt-tile.punct {
        width: 12px;
        background: transparent;
        border-color: transparent;
        box-shadow: none;
        color: #8e8e93;
      }
      .rt-tile.punct::after { display: none; }
    `,
    js: `
      const board = document.getElementById('rtBoard');
      const f0 = document.getElementById('rtF0');
      const f1 = document.getElementById('rtF1');
      const d0 = document.getElementById('rtD0');
      const d1 = document.getElementById('rtD1');

      function makeRow(container, initialStr) {
        const tiles = [];
        for (let i = 0; i < initialStr.length; i++) {
          const ch = initialStr[i];
          const el = document.createElement('div');
          el.className = 'rt-tile' + (ch === '.' || ch === ',' ? ' punct' : '');
          el.textContent = ch;
          container.appendChild(el);
          tiles.push({ el, ch, flip: 0 });
        }
        return tiles;
      }

      const row0 = makeRow(f0, '0.9241');
      const row1 = makeRow(f1, '94,280');
      let eurVal = 0.9241;
      let btcVal = 94280;
      let stepCount = 0;

      function updateRow(tiles, nextStr) {
        for (let i = 0; i < tiles.length; i++) {
          const ch = nextStr[i] || ' ';
          if (tiles[i].ch !== ch) {
            tiles[i].ch = ch;
            tiles[i].el.textContent = ch;
            tiles[i].flip = 1;
          }
        }
      }

      function tickQuote() {
        stepCount++;
        const vol = Number(FORMA.params.volatility) || 1.0;
        const eDelta = (Math.sin(stepCount * 1.7) * 0.0018 + Math.cos(stepCount * 0.9) * 0.0009) * vol;
        eurVal = FORMA.clamp(eurVal + eDelta, 0.8800, 0.9799);
        const bDelta = Math.round((Math.cos(stepCount * 1.3) * 140 + Math.sin(stepCount * 2.1) * 85) * vol);
        btcVal = FORMA.clamp(btcVal + bDelta, 86000, 99850);

        updateRow(row0, eurVal.toFixed(4));
        const bStr = String(Math.round(btcVal));
        updateRow(row1, bStr.slice(0, 2) + ',' + bStr.slice(2));

        const ePct = ((eurVal - 0.9224) / 0.9224 * 100);
        d0.textContent = (ePct >= 0 ? '+' : '') + ePct.toFixed(2) + '%';
        d0.className = 'rt-delta mono ' + (ePct >= 0 ? 'up' : 'down');

        const bPct = ((btcVal - 92060) / 92060 * 100);
        d1.textContent = (bPct >= 0 ? '+' : '') + bPct.toFixed(2) + '%';
        d1.className = 'rt-delta mono ' + (bPct >= 0 ? 'up' : 'down');
      }

      const idle = FORMA.createIdleController(board, 2000);
      board.addEventListener('click', () => { idle.markInput(); tickQuote(); });

      let lastTick = -1;
      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        const spd = Number(FORMA.params.tickRate) || 1.0;
        if (idle.idle) {
          const idx = Math.floor(t * spd * 0.72);
          if (idx !== lastTick) {
            lastTick = idx;
            tickQuote();
          }
        }
        const all = row0.concat(row1);
        for (let i = 0; i < all.length; i++) {
          const tile = all[i];
          if (tile.flip > 0.001) {
            tile.flip = Math.max(0, tile.flip - dt * 4.6);
            const deg = Math.sin(tile.flip * Math.PI) * -58;
            tile.el.style.transform = 'rotateX(' + deg.toFixed(1) + 'deg)';
          } else {
            tile.el.style.transform = 'rotateX(0deg)';
          }
        }
      });
    `,
  },

  // 277. Team Seat Pricing Stepper
  {
    slug: 'motion-plan-seat-stepper',
    section: 'motion',
    group: 'finance-ecom',
    titleZh: '团队席位计价步进器',
    titleEn: 'Team Seat Pricing Stepper',
    summaryZh: '团队席位 +/- 步进器联动成员头像胶囊弹入弹出，实时计算并平滑滚动等宽月付总价。',
    summaryEn: 'Team seat +/- stepper dynamically popping member badges and smoothly rolling tabular total seat pricing.',
    tags: ['微交互', '弹簧动画', '卡片', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'seatPrice', labelZh: '单席位价', labelEn: 'Price per Seat', type: 'range', defaultValue: 18, min: 8, max: 48, step: 2, unit: '$' },
      { key: 'initialSeats', labelZh: '初始席位', labelEn: 'Base Seats', type: 'range', defaultValue: 5, min: 1, max: 16, step: 1 },
      { key: 'accent', labelZh: '步进强调色', labelEn: 'Accent', type: 'color', defaultValue: '#007aff' },
    ],
    html: `
      <div class="ss-card" id="ssCard">
        <div class="ss-top">
          <div>
            <div class="ss-title">Workspace Seats</div>
            <div class="ss-sub tabular" id="ssSub">$18 per member / month</div>
          </div>
          <div class="ss-avatars" id="ssAvatars"></div>
        </div>
        <div class="ss-bottom">
          <div class="ss-stepper">
            <button class="ss-btn" id="ssMinus" type="button" aria-label="Remove seat">−</button>
            <div class="ss-count tabular" id="ssCount">5</div>
            <button class="ss-btn" id="ssPlus" type="button" aria-label="Add seat">+</button>
          </div>
          <div class="ss-total tabular">
            <div class="ss-total-label">Monthly Total</div>
            <div class="ss-total-num" id="ssTotal">$90</div>
          </div>
        </div>
      </div>
    `,
    css: `
      .ss-card {
        width: 392px;
        padding: 22px;
        border-radius: 24px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 18px 42px rgba(0, 0, 0, 0.07);
        display: flex;
        flex-direction: column;
        gap: 20px;
      }
      [data-theme="dark"] .ss-card {
        box-shadow: 0 22px 48px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255, 255, 255, 0.07);
      }
      .ss-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
      }
      .ss-title {
        font-size: 16px;
        font-weight: 700;
        letter-spacing: -0.02em;
      }
      .ss-sub {
        margin-top: 3px;
        font-size: 12px;
        color: var(--ink-2);
      }
      .ss-avatars {
        display: flex;
        align-items: center;
      }
      .ss-av {
        width: 28px;
        height: 28px;
        border-radius: 50%;
        border: 2px solid var(--card-bg);
        margin-left: -8px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 10.5px;
        font-weight: 700;
        color: #fff;
        transition: transform 220ms cubic-bezier(0.2, 0.9, 0.3, 1.2), opacity 180ms ease;
      }
      .ss-av:first-child { margin-left: 0; }
      .ss-bottom {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding-top: 16px;
        border-top: 1px solid var(--line);
      }
      .ss-stepper {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        padding: 4px;
        border-radius: 999px;
        background: var(--card-surface);
        border: 1px solid var(--line);
      }
      .ss-btn {
        width: 34px;
        height: 34px;
        border-radius: 50%;
        border: 0;
        background: var(--card-bg);
        color: var(--ink);
        font-size: 18px;
        font-weight: 600;
        cursor: pointer;
        box-shadow: 0 3px 8px rgba(0, 0, 0, 0.08);
        transition: transform 130ms ease, background 150ms ease;
      }
      .ss-btn:active { transform: scale(0.92); }
      .ss-count {
        min-width: 28px;
        text-align: center;
        font-size: 17px;
        font-weight: 700;
        will-change: transform;
      }
      .ss-total { text-align: right; }
      .ss-total-label {
        font-size: 11px;
        color: var(--ink-3);
      }
      .ss-total-num {
        font-size: 28px;
        font-weight: 700;
        letter-spacing: -0.03em;
        color: var(--accent);
        line-height: 1.1;
      }
    `,
    js: `
      const card = document.getElementById('ssCard');
      const avWrap = document.getElementById('ssAvatars');
      const countEl = document.getElementById('ssCount');
      const totalEl = document.getElementById('ssTotal');
      const subEl = document.getElementById('ssSub');
      const btnM = document.getElementById('ssMinus');
      const btnP = document.getElementById('ssPlus');

      const palette = ['#007aff', '#34c759', '#5856d6', '#ff9500', '#0284c7', '#af52de'];
      const letters = ['A', 'M', 'K', 'L', 'S', 'J'];
      const idle = FORMA.createIdleController(card, 2300);

      let seats = Math.round(Number(FORMA.params.initialSeats) || 5);
      const totalSpring = new FORMA.Spring(seats * 18, { stiffness: 200, damping: 22 });
      const popSpring = new FORMA.Spring(1, { stiffness: 420, damping: 18 });

      function renderAvatars() {
        avWrap.textContent = '';
        const visible = Math.min(seats, 5);
        for (let i = 0; i < visible; i++) {
          const el = document.createElement('div');
          el.className = 'ss-av';
          el.style.background = palette[i % palette.length];
          el.textContent = letters[i % letters.length];
          avWrap.appendChild(el);
        }
        if (seats > 5) {
          const extra = document.createElement('div');
          extra.className = 'ss-av';
          extra.style.background = 'var(--ink-2)';
          extra.textContent = '+' + (seats - 5);
          avWrap.appendChild(extra);
        }
      }

      function setSeats(next, impulse) {
        seats = FORMA.clamp(next, 1, 24);
        const rate = Number(FORMA.params.seatPrice) || 18;
        subEl.textContent = '$' + rate + ' per member / month';
        countEl.textContent = String(seats);
        totalSpring.set(seats * rate);
        if (impulse) popSpring.impulse(3.2);
        renderAvatars();
      }

      btnM.addEventListener('click', () => { idle.markInput(); setSeats(seats - 1, true); });
      btnP.addEventListener('click', () => { idle.markInput(); setSeats(seats + 1, true); });

      FORMA.onUpdate(({ reason }) => {
        if (reason === 'reset') seats = Math.round(Number(FORMA.params.initialSeats) || 5);
        setSeats(seats, false);
      });
      setSeats(seats, false);
      totalSpring.snap(seats * (Number(FORMA.params.seatPrice) || 18));

      const demoSeq = [5, 7, 10, 8, 4, 6];
      let lastIdx = 0;
      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        if (idle.idle) {
          const idx = Math.floor((t + 1.05) / 1.5) % demoSeq.length;
          if (idx !== lastIdx) {
            lastIdx = idx;
            setSeats(demoSeq[idx], true);
          }
        }
        const tv = Math.round(totalSpring.step(dt));
        const pv = popSpring.step(dt);
        totalEl.textContent = '$' + tv;
        countEl.style.transform = 'scale(' + pv.toFixed(3) + ')';
      });
    `,
  },

  // 278. Invoice Status Stamp Row
  {
    slug: 'motion-invoice-status-row',
    section: 'motion',
    group: 'finance-ecom',
    titleZh: '电子发票流转盖章行',
    titleEn: 'Invoice Status Stamp Row',
    summaryZh: '极简电子发票条目按 Draft → Sent → Paid 流转，结算完成瞬间以弹性阻尼压下 Apple-Green 已支付印章。',
    summaryEn: 'Clean invoice row cycling Draft -> Sent -> Paid with a tactile green Paid stamp seal and subtle card recoil.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'cycleSpeed', labelZh: '流转节奏', labelEn: 'Cycle Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1, unit: 'x' },
      { key: 'stampTilt', labelZh: '印章倾角', labelEn: 'Stamp Angle', type: 'range', defaultValue: -10, min: -18, max: 0, step: 1, unit: '°' },
      { key: 'accent', labelZh: '印章色', labelEn: 'Stamp Color', type: 'color', defaultValue: '#34c759' },
    ],
    html: `
      <div class="is-row" id="isRow">
        <div class="is-left">
          <div class="is-inv mono">INV-2048</div>
          <div class="is-client">Studio Design Retainer</div>
          <div class="is-steps" id="isSteps">
            <span class="is-st" data-s="0">Draft</span>
            <span class="is-sep">→</span>
            <span class="is-st" data-s="1">Sent</span>
            <span class="is-sep">→</span>
            <span class="is-st" data-s="2">Paid</span>
          </div>
        </div>
        <div class="is-right">
          <div class="is-amt tabular">$4,200.00</div>
          <div class="is-pill" id="isPill">Draft</div>
        </div>
        <div class="is-stamp mono" id="isStamp">PAID ✓</div>
      </div>
    `,
    css: `
      .is-row {
        position: relative;
        width: 428px;
        padding: 20px 22px;
        border-radius: 22px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 18px 42px rgba(0, 0, 0, 0.07);
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 14px;
        cursor: pointer;
        will-change: transform;
      }
      [data-theme="dark"] .is-row {
        box-shadow: 0 22px 48px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255, 255, 255, 0.07);
      }
      .is-inv {
        font-size: 11px;
        font-weight: 600;
        letter-spacing: 0.08em;
        color: var(--ink-3);
      }
      .is-client {
        margin-top: 3px;
        font-size: 15.5px;
        font-weight: 700;
        letter-spacing: -0.02em;
      }
      .is-steps {
        margin-top: 10px;
        display: flex;
        align-items: center;
        gap: 6px;
        font-size: 11.5px;
        color: var(--ink-3);
      }
      .is-st {
        padding: 2px 7px;
        border-radius: 6px;
        transition: background 180ms ease, color 180ms ease;
      }
      .is-st.active {
        background: var(--card-surface);
        color: var(--ink);
        font-weight: 600;
      }
      .is-st.done { color: var(--accent); font-weight: 600; }
      .is-right { text-align: right; }
      .is-amt {
        font-size: 20px;
        font-weight: 700;
        letter-spacing: -0.02em;
      }
      .is-pill {
        display: inline-block;
        margin-top: 7px;
        padding: 4px 10px;
        border-radius: 999px;
        font-size: 11px;
        font-weight: 600;
        background: var(--card-surface);
        color: var(--ink-2);
        transition: background 200ms ease, color 200ms ease;
      }
      .is-pill.sent {
        background: color-mix(in srgb, var(--apple-blue) 14%, transparent);
        color: var(--apple-blue);
      }
      .is-pill.paid {
        background: color-mix(in srgb, var(--accent) 16%, transparent);
        color: var(--accent);
      }
      .is-stamp {
        position: absolute;
        right: 112px;
        top: 50%;
        padding: 5px 12px;
        border-radius: 8px;
        border: 2px solid var(--accent);
        color: var(--accent);
        background: color-mix(in srgb, var(--accent) 10%, var(--card-bg));
        font-size: 13px;
        font-weight: 800;
        letter-spacing: 0.14em;
        pointer-events: none;
        will-change: transform, opacity;
      }
    `,
    js: `
      const row = document.getElementById('isRow');
      const pill = document.getElementById('isPill');
      const stamp = document.getElementById('isStamp');
      const stepEls = Array.from(row.querySelectorAll('.is-st'));

      const idle = FORMA.createIdleController(row, 2400);
      const stampScale = new FORMA.Spring(1.9, { stiffness: 360, damping: 18 });
      const stampOpacity = new FORMA.Spring(0, { stiffness: 280, damping: 24 });
      const recoil = new FORMA.Spring(1, { stiffness: 420, damping: 20 });

      let stageIdx = 0;
      let lastCycle = -1;

      function applyStage(idx) {
        stageIdx = idx % 3;
        stepEls.forEach((el, i) => {
          el.classList.toggle('active', i === stageIdx);
          el.classList.toggle('done', i < stageIdx || (stageIdx === 2 && i === 2));
        });
        if (stageIdx === 0) {
          pill.textContent = 'Draft';
          pill.className = 'is-pill';
          stampScale.set(1.75);
          stampOpacity.set(0);
        } else if (stageIdx === 1) {
          pill.textContent = 'Sent · Due 7d';
          pill.className = 'is-pill sent';
          stampScale.set(1.75);
          stampOpacity.set(0);
        } else {
          pill.textContent = 'Settled';
          pill.className = 'is-pill paid';
          stampScale.snap(1.85);
          stampScale.set(1);
          stampOpacity.set(1);
          recoil.impulse(-1.4);
        }
      }

      row.addEventListener('click', () => {
        idle.markInput();
        applyStage((stageIdx + 1) % 3);
      });

      applyStage(0);

      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        const spd = Number(FORMA.params.cycleSpeed) || 1.0;
        if (idle.idle) {
          const cyc = Math.floor((t * spd) / 1.55) % 3;
          if (cyc !== lastCycle) {
            lastCycle = cyc;
            applyStage(cyc);
          }
        }
        const sc = stampScale.step(dt);
        const op = FORMA.clamp(stampOpacity.step(dt), 0, 1);
        const rc = recoil.step(dt);
        const tilt = Number(FORMA.params.stampTilt);
        const deg = Number.isFinite(tilt) ? tilt : -10;
        stamp.style.opacity = op.toFixed(3);
        stamp.style.transform = 'translate3d(0, -50%, 0) rotate(' + deg + 'deg) scale(' + sc.toFixed(3) + ')';
        row.style.transform = 'scale(' + rc.toFixed(4) + ')';
      });
    `,
  },

  // 279. Magnetic Tip Percentage Bar
  {
    slug: 'motion-tip-percent-pills',
    section: 'motion',
    group: 'finance-ecom',
    titleZh: '小费比例磁吸选择条',
    titleEn: 'Magnetic Tip Percentage Bar',
    summaryZh: '15% / 18% / 20% / 25% 磁吸弹簧滑块选择条，切换瞬间平滑重算小费与实付总额。',
    summaryEn: 'Magnetic 15% / 18% / 20% / 25% tip selector bar with gliding spring indicator and live subtotal recalculation.',
    tags: ['微交互', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'subtotal', labelZh: '账单小计', labelEn: 'Subtotal', type: 'range', defaultValue: 64, min: 20, max: 240, step: 4, unit: '$' },
      { key: 'springStiffness', labelZh: '磁吸刚度', labelEn: 'Spring Stiffness', type: 'range', defaultValue: 320, min: 160, max: 480, step: 20 },
      { key: 'accent', labelZh: '胶囊高亮', labelEn: 'Accent', type: 'color', defaultValue: '#007aff' },
    ],
    html: `
      <div class="tp-card" id="tpCard">
        <div class="tp-row">
          <span class="tp-label">Add a tip</span>
          <span class="tp-tip tabular" id="tpTip">+$11.52</span>
        </div>
        <div class="tp-bar" id="tpBar">
          <div class="tp-pill" id="tpPill"></div>
          <button class="tp-opt" data-idx="0" type="button">15%</button>
          <button class="tp-opt active" data-idx="1" type="button">18%</button>
          <button class="tp-opt" data-idx="2" type="button">20%</button>
          <button class="tp-opt" data-idx="3" type="button">25%</button>
        </div>
        <div class="tp-foot">
          <span class="tp-sub tabular" id="tpSub">Subtotal $64.00</span>
          <span class="tp-total tabular" id="tpTotal">Total $75.52</span>
        </div>
      </div>
    `,
    css: `
      .tp-card {
        width: 388px;
        padding: 20px 22px;
        border-radius: 24px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 18px 42px rgba(0, 0, 0, 0.07);
        display: flex;
        flex-direction: column;
        gap: 14px;
      }
      [data-theme="dark"] .tp-card {
        box-shadow: 0 22px 48px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255, 255, 255, 0.07);
      }
      .tp-row, .tp-foot {
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .tp-label { font-size: 14.5px; font-weight: 700; }
      .tp-tip { font-size: 14px; font-weight: 700; color: var(--accent); }
      .tp-bar {
        position: relative;
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        padding: 4px;
        border-radius: 16px;
        background: var(--card-surface);
        border: 1px solid var(--line);
      }
      .tp-pill {
        position: absolute;
        top: 4px;
        left: 4px;
        width: calc(25% - 2px);
        height: calc(100% - 8px);
        border-radius: 12px;
        background: var(--accent);
        box-shadow: 0 6px 16px color-mix(in srgb, var(--accent) 32%, transparent);
        will-change: transform;
      }
      .tp-opt {
        position: relative;
        z-index: 2;
        border: 0;
        background: transparent;
        padding: 10px 0;
        font-size: 13.5px;
        font-weight: 700;
        font-variant-numeric: tabular-nums;
        color: var(--ink-2);
        cursor: pointer;
        transition: color 180ms ease;
      }
      .tp-opt.active { color: #ffffff; }
      .tp-sub { font-size: 12px; color: var(--ink-2); }
      .tp-total { font-size: 17px; font-weight: 700; letter-spacing: -0.02em; }
    `,
    js: `
      const card = document.getElementById('tpCard');
      const bar = document.getElementById('tpBar');
      const pill = document.getElementById('tpPill');
      const tipEl = document.getElementById('tpTip');
      const subEl = document.getElementById('tpSub');
      const totEl = document.getElementById('tpTotal');
      const opts = Array.from(bar.querySelectorAll('.tp-opt'));
      const rates = [0.15, 0.18, 0.20, 0.25];

      const idle = FORMA.createIdleController(card, 2300);
      const slide = new FORMA.Spring(1, { stiffness: 320, damping: 24 });
      const tipSpring = new FORMA.Spring(64 * 0.18, { stiffness: 220, damping: 24 });
      let activeIdx = 1;
      let lastCycle = -1;

      function pick(idx) {
        activeIdx = idx;
        opts.forEach((o, i) => o.classList.toggle('active', i === idx));
        slide.stiffness = Number(FORMA.params.springStiffness) || 320;
        slide.set(idx);
        const sub = Number(FORMA.params.subtotal) || 64;
        tipSpring.set(sub * rates[idx]);
      }

      opts.forEach((o, i) => o.addEventListener('click', () => { idle.markInput(); pick(i); }));
      FORMA.onUpdate(() => pick(activeIdx));
      pick(1);

      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        if (idle.idle) {
          const cyc = Math.floor(t / 1.6) % 4;
          if (cyc !== lastCycle) {
            lastCycle = cyc;
            pick(cyc);
          }
        }
        const sv = slide.step(dt);
        const tv = tipSpring.step(dt);
        const sub = Number(FORMA.params.subtotal) || 64;
        const slotW = (bar.clientWidth - 8) / 4;
        pill.style.width = slotW.toFixed(2) + 'px';
        pill.style.transform = 'translate3d(' + (sv * slotW).toFixed(2) + 'px, 0, 0)';
        tipEl.textContent = '+$' + tv.toFixed(2);
        subEl.textContent = 'Subtotal $' + sub.toFixed(2);
        totEl.textContent = 'Total $' + (sub + tv).toFixed(2);
      });
    `,
  },

  // 280. Monthly Budget Cap Meter
  {
    slug: 'motion-budget-cap-meter',
    section: 'motion',
    group: 'finance-ecom',
    titleZh: '月度预算刻度进度卡',
    titleEn: 'Monthly Budget Cap Meter',
    summaryZh: '精密标尺月度消费进度卡，随花费逼近预算上限平滑由冷蓝过渡为暖琥珀与警示红，支持快捷记账。',
    summaryEn: 'Calibrated monthly spend meter smoothly shifting from cool sapphire to warm amber near the cap.',
    tags: ['微交互', '弹簧动画', '卡片', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'budgetCap', labelZh: '预算上限', labelEn: 'Budget Cap', type: 'range', defaultValue: 2400, min: 1000, max: 5000, step: 200, unit: '$' },
      { key: 'warnThreshold', labelZh: '预警阈值', labelEn: 'Amber Threshold', type: 'range', defaultValue: 72, min: 50, max: 90, step: 5, unit: '%' },
      { key: 'accent', labelZh: '安全冷色', labelEn: 'Safe Color', type: 'color', defaultValue: '#007aff' },
    ],
    html: `
      <div class="bm-card" id="bmCard">
        <div class="bm-head">
          <div>
            <div class="bm-kicker mono">MONTHLY SPEND CAP</div>
            <div class="bm-val tabular"><span id="bmSpent">$1,420</span> <span class="bm-of" id="bmOf">/ $2,400</span></div>
          </div>
          <div class="bm-badge mono" id="bmPct">59%</div>
        </div>
        <div class="bm-meter">
          <div class="bm-bar" id="bmBar"></div>
          <div class="bm-ticks">
            <i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i>
          </div>
        </div>
        <div class="bm-actions">
          <button class="bm-chip" id="bmAdd1" type="button">+$220 Dining</button>
          <button class="bm-chip" id="bmAdd2" type="button">+$440 Travel</button>
          <button class="bm-chip bm-reset" id="bmReset" type="button">Reset</button>
        </div>
      </div>
    `,
    css: `
      .bm-card {
        width: 410px;
        padding: 20px 22px;
        border-radius: 24px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 18px 42px rgba(0, 0, 0, 0.07);
        display: flex;
        flex-direction: column;
        gap: 16px;
      }
      [data-theme="dark"] .bm-card {
        box-shadow: 0 22px 48px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255, 255, 255, 0.07);
      }
      .bm-head {
        display: flex;
        justify-content: space-between;
        align-items: flex-end;
      }
      .bm-kicker { font-size: 10px; letter-spacing: 0.12em; color: var(--ink-3); }
      .bm-val { margin-top: 4px; font-size: 26px; font-weight: 700; letter-spacing: -0.03em; }
      .bm-of { font-size: 14px; font-weight: 500; color: var(--ink-2); }
      .bm-badge {
        padding: 5px 10px;
        border-radius: 999px;
        font-size: 12px;
        font-weight: 700;
        transition: background 220ms ease, color 220ms ease;
      }
      .bm-meter {
        position: relative;
        height: 18px;
        border-radius: 999px;
        background: var(--card-surface);
        overflow: hidden;
        border: 1px solid var(--line);
      }
      .bm-bar {
        height: 100%;
        width: 50%;
        border-radius: 999px;
        will-change: width;
      }
      .bm-ticks {
        position: absolute;
        inset: 0;
        display: flex;
        justify-content: space-evenly;
        align-items: center;
        pointer-events: none;
      }
      .bm-ticks i {
        width: 1px;
        height: 8px;
        background: rgba(128, 128, 128, 0.28);
      }
      .bm-actions {
        display: flex;
        gap: 8px;
      }
      .bm-chip {
        border: 1px solid var(--line);
        background: var(--card-surface);
        color: var(--ink);
        padding: 6px 11px;
        border-radius: 10px;
        font-size: 11.5px;
        font-weight: 600;
        cursor: pointer;
        transition: transform 130ms ease;
      }
      .bm-chip:active { transform: scale(0.96); }
      .bm-reset { margin-left: auto; color: var(--ink-2); }
    `,
    js: `
      const card = document.getElementById('bmCard');
      const spentEl = document.getElementById('bmSpent');
      const ofEl = document.getElementById('bmOf');
      const pctEl = document.getElementById('bmPct');
      const barEl = document.getElementById('bmBar');
      const add1 = document.getElementById('bmAdd1');
      const add2 = document.getElementById('bmAdd2');
      const resetBtn = document.getElementById('bmReset');

      const idle = FORMA.createIdleController(card, 2400);
      const ratioSpring = new FORMA.Spring(0.55, { stiffness: 180, damping: 24 });
      let targetRatio = 0.55;

      function addSpend(delta) {
        const cap = Number(FORMA.params.budgetCap) || 2400;
        targetRatio = FORMA.clamp(targetRatio + delta / cap, 0.08, 1.0);
        ratioSpring.set(targetRatio);
      }

      add1.addEventListener('click', () => { idle.markInput(); addSpend(220); });
      add2.addEventListener('click', () => { idle.markInput(); addSpend(440); });
      resetBtn.addEventListener('click', () => { idle.markInput(); targetRatio = 0.32; ratioSpring.set(targetRatio); });

      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        const cap = Number(FORMA.params.budgetCap) || 2400;
        const warn = (Number(FORMA.params.warnThreshold) || 72) / 100;

        if (idle.idle) {
          targetRatio = 0.34 + (Math.sin(t * 0.9 - 0.6) * 0.5 + 0.5) * 0.61;
          ratioSpring.set(targetRatio);
        }

        const r = FORMA.clamp(ratioSpring.step(dt), 0, 1);
        const pct = Math.round(r * 100);
        const spent = Math.round(r * cap);

        let barColor = 'var(--accent)';
        let pillBg = 'color-mix(in srgb, var(--accent) 14%, transparent)';
        if (r >= 0.9) {
          barColor = 'var(--apple-red)';
          pillBg = 'color-mix(in srgb, var(--apple-red) 16%, transparent)';
        } else if (r >= warn) {
          barColor = 'var(--apple-amber)';
          pillBg = 'color-mix(in srgb, var(--apple-amber) 16%, transparent)';
        }

        barEl.style.width = (r * 100).toFixed(2) + '%';
        barEl.style.background = barColor;
        spentEl.textContent = '$' + spent.toLocaleString('en-US');
        ofEl.textContent = '/ $' + cap.toLocaleString('en-US');
        pctEl.textContent = pct + '%';
        pctEl.style.background = pillBg;
        pctEl.style.color = barColor;
      });
    `,
  },

  // 281. Compound APY Yield Ticker
  {
    slug: 'motion-yield-apy-ticker',
    section: 'motion',
    group: 'finance-ecom',
    titleZh: '年化收益实时复利卡',
    titleEn: 'Compound APY Yield Ticker',
    summaryZh: '暗黑金库高息复利卡片，等宽微美分实时向上跳动累计收益（4.85% APY），并配以流动收益波形。',
    summaryEn: 'Dark high-yield treasury vault ticking micro-cents smoothly upward at 4.85% APY with an animated compound sparkline.',
    tags: ['微交互', '暗黑质感', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'apyRate', labelZh: '年化收益率', labelEn: 'APY Rate', type: 'range', defaultValue: 4.85, min: 2.0, max: 8.5, step: 0.05, unit: '%' },
      { key: 'tickBoost', labelZh: '演示倍率', labelEn: 'Tick Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 3.0, step: 0.25, unit: 'x' },
      { key: 'accent', labelZh: '收益荧光', labelEn: 'Yield Accent', type: 'color', defaultValue: '#30d158' },
    ],
    html: `
      <div class="ya-card" id="yaCard">
        <div class="ya-top">
          <div class="ya-name">Treasury Vault</div>
          <div class="ya-apy mono" id="yaApy">4.85% APY</div>
        </div>
        <div class="ya-bal tabular">
          <span class="ya-main" id="yaMain">$48,250.</span><span class="ya-frac" id="yaFrac">1482</span>
        </div>
        <canvas class="ya-spark" id="yaSpark" width="356" height="46"></canvas>
        <div class="ya-foot">
          <span class="ya-earned mono" id="yaEarned">+$194.82 this month</span>
          <button class="ya-btn" id="yaBoost" type="button">+$5,000</button>
        </div>
      </div>
    `,
    css: `
      .ya-card {
        width: 404px;
        padding: 20px 22px 18px;
        border-radius: 24px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 24px 52px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.08);
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      .ya-top, .ya-foot {
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .ya-name { font-size: 14px; font-weight: 600; color: var(--ink-2); }
      .ya-apy {
        padding: 4px 10px;
        border-radius: 999px;
        font-size: 11.5px;
        font-weight: 700;
        background: color-mix(in srgb, var(--accent) 16%, transparent);
        color: var(--accent);
        border: 1px solid color-mix(in srgb, var(--accent) 32%, transparent);
      }
      .ya-bal {
        font-size: 34px;
        font-weight: 700;
        letter-spacing: -0.03em;
        line-height: 1.05;
      }
      .ya-frac { color: var(--accent); opacity: 0.9; font-size: 26px; }
      .ya-spark { width: 100%; height: 46px; display: block; }
      .ya-earned { font-size: 11.5px; color: var(--accent); }
      .ya-btn {
        border: 1px solid var(--line-strong);
        background: var(--card-surface);
        color: var(--ink);
        padding: 5px 11px;
        border-radius: 999px;
        font-size: 11.5px;
        font-weight: 600;
        cursor: pointer;
        transition: transform 130ms ease;
      }
      .ya-btn:active { transform: scale(0.95); }
    `,
    js: `
      const card = document.getElementById('yaCard');
      const apyEl = document.getElementById('yaApy');
      const mainEl = document.getElementById('yaMain');
      const fracEl = document.getElementById('yaFrac');
      const earnedEl = document.getElementById('yaEarned');
      const boostBtn = document.getElementById('yaBoost');
      const canvas = document.getElementById('yaSpark');
      const ctx = canvas.getContext('2d');

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = 360 * dpr;
      canvas.height = 46 * dpr;
      ctx.scale(dpr, dpr);

      let principal = 48250.1482;
      const principalSpring = new FORMA.Spring(principal, { stiffness: 140, damping: 22 });

      boostBtn.addEventListener('click', () => {
        principal += 5000;
        if (principal > 98000) principal = 48250.1482;
        principalSpring.set(principal);
      });

      FORMA.onUpdate(({ reason }) => {
        if (reason === 'reset') {
          principal = 48250.1482;
          principalSpring.snap(principal);
        }
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        const apy = Number(FORMA.params.apyRate) || 4.85;
        const spd = Number(FORMA.params.tickBoost) || 1.0;
        const accent = String(FORMA.params.accent || '#30d158');

        // Smooth accelerated micro-cent yield for visual clarity
        principal += dt * spd * (principal * (apy / 100) / 365 / 24) * 14;
        principalSpring.set(principal);
        const disp = principalSpring.step(dt);

        apyEl.textContent = apy.toFixed(2) + '% APY';
        const whole = Math.floor(disp);
        const frac = (disp - whole).toFixed(4).slice(2);
        mainEl.textContent = '$' + whole.toLocaleString('en-US') + '.';
        fracEl.textContent = frac;
        const monthly = disp * (apy / 100) / 12;
        earnedEl.textContent = '+$' + monthly.toFixed(2) + ' / mo est.';

        ctx.clearRect(0, 0, 360, 46);
        const pts = 42;
        ctx.beginPath();
        for (let i = 0; i <= pts; i++) {
          const u = i / pts;
          const x = u * 356 + 2;
          const trend = 38 - u * 24 - Math.sin(u * 5 + t * 1.4) * 2.4 - Math.cos(u * 9 - t * 0.9) * 1.3;
          if (i === 0) ctx.moveTo(x, trend);
          else ctx.lineTo(x, trend);
        }
        ctx.strokeStyle = accent;
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.lineTo(358, 46);
        ctx.lineTo(2, 46);
        ctx.closePath();
        const grad = ctx.createLinearGradient(0, 8, 0, 46);
        grad.addColorStop(0, accent);
        grad.addColorStop(1, 'transparent');
        ctx.globalAlpha = 0.2;
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.globalAlpha = 1;

        const endY = 38 - 24 - Math.sin(5 + t * 1.4) * 2.4 - Math.cos(9 - t * 0.9) * 1.3;
        ctx.beginPath();
        ctx.arc(356, endY, 3.5, 0, Math.PI * 2);
        ctx.fillStyle = accent;
        ctx.fill();
      });
    `,
  },

  // 282. Multi-Person Bill Split Slider
  {
    slug: 'motion-split-bill-slider',
    section: 'motion',
    group: 'finance-ecom',
    titleZh: 'AA 分账比例分配滑轨',
    titleEn: 'Multi-Person Bill Split Slider',
    summaryZh: '双节点交互滑轨实时重分配三位好友的账单份额，三色进度条与等宽金额联动平衡。',
    summaryEn: 'Interactive dual-handle divider rebalancing 3 friends’ bill shares smoothly with crisp tabular amounts.',
    tags: ['微交互', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'billTotal', labelZh: '账单总额', labelEn: 'Total Bill', type: 'range', defaultValue: 180, min: 60, max: 600, step: 15, unit: '$' },
      { key: 'handleSnappy', labelZh: '滑块刚度', labelEn: 'Handle Stiffness', type: 'range', defaultValue: 280, min: 150, max: 440, step: 20 },
      { key: 'accent', labelZh: '主分账色', labelEn: 'Primary Share', type: 'color', defaultValue: '#007aff' },
    ],
    html: `
      <div class="sb-card" id="sbCard">
        <div class="sb-head">
          <span class="sb-title">Split Dinner Bill</span>
          <span class="sb-total tabular" id="sbTotal">$180.00</span>
        </div>
        <div class="sb-track-wrap" id="sbWrap">
          <div class="sb-segs">
            <div class="sb-seg s0" id="sbS0"></div>
            <div class="sb-seg s1" id="sbS1"></div>
            <div class="sb-seg s2" id="sbS2"></div>
          </div>
          <div class="sb-knob" id="sbK0" data-k="0"></div>
          <div class="sb-knob" id="sbK1" data-k="1"></div>
        </div>
        <div class="sb-grid">
          <div class="sb-person">
            <span class="sb-dot d0"></span>
            <span class="sb-name">Alex</span>
            <span class="sb-amt tabular" id="sbA0">$60</span>
            <span class="sb-pct mono" id="sbP0">33%</span>
          </div>
          <div class="sb-person">
            <span class="sb-dot d1"></span>
            <span class="sb-name">Maya</span>
            <span class="sb-amt tabular" id="sbA1">$60</span>
            <span class="sb-pct mono" id="sbP1">34%</span>
          </div>
          <div class="sb-person">
            <span class="sb-dot d2"></span>
            <span class="sb-name">Liam</span>
            <span class="sb-amt tabular" id="sbA2">$60</span>
            <span class="sb-pct mono" id="sbP2">33%</span>
          </div>
        </div>
      </div>
    `,
    css: `
      .sb-card {
        width: 416px;
        padding: 20px 22px;
        border-radius: 24px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 18px 42px rgba(0, 0, 0, 0.07);
        display: flex;
        flex-direction: column;
        gap: 16px;
      }
      [data-theme="dark"] .sb-card {
        box-shadow: 0 22px 48px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255, 255, 255, 0.07);
      }
      .sb-head {
        display: flex;
        justify-content: space-between;
        align-items: baseline;
      }
      .sb-title { font-size: 15px; font-weight: 700; }
      .sb-total { font-size: 19px; font-weight: 700; color: var(--ink); }
      .sb-track-wrap {
        position: relative;
        height: 30px;
        display: flex;
        align-items: center;
        touch-action: none;
      }
      .sb-segs {
        width: 100%;
        height: 12px;
        border-radius: 999px;
        overflow: hidden;
        display: flex;
        gap: 3px;
      }
      .sb-seg { height: 100%; border-radius: 4px; }
      .sb-seg.s0 { background: var(--accent); }
      .sb-seg.s1 { background: #34c759; }
      .sb-seg.s2 { background: #ff9500; }
      .sb-knob {
        position: absolute;
        top: 50%;
        left: 0;
        width: 22px;
        height: 22px;
        border-radius: 50%;
        background: #ffffff;
        border: 2px solid var(--ink);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        cursor: ew-resize;
        will-change: transform;
      }
      .sb-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 8px;
      }
      .sb-person {
        padding: 10px;
        border-radius: 14px;
        background: var(--card-surface);
        border: 1px solid var(--line);
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      .sb-dot { width: 8px; height: 8px; border-radius: 50%; margin-bottom: 3px; }
      .sb-dot.d0 { background: var(--accent); }
      .sb-dot.d1 { background: #34c759; }
      .sb-dot.d2 { background: #ff9500; }
      .sb-name { font-size: 11px; color: var(--ink-2); font-weight: 600; }
      .sb-amt { font-size: 16px; font-weight: 700; }
      .sb-pct { font-size: 10.5px; color: var(--ink-3); }
    `,
    js: `
      const card = document.getElementById('sbCard');
      const wrap = document.getElementById('sbWrap');
      const totalEl = document.getElementById('sbTotal');
      const s0 = document.getElementById('sbS0');
      const s1 = document.getElementById('sbS1');
      const s2 = document.getElementById('sbS2');
      const k0 = document.getElementById('sbK0');
      const k1 = document.getElementById('sbK1');
      const amts = [document.getElementById('sbA0'), document.getElementById('sbA1'), document.getElementById('sbA2')];
      const pcts = [document.getElementById('sbP0'), document.getElementById('sbP1'), document.getElementById('sbP2')];

      const idle = FORMA.createIdleController(card, 2300);
      const sp0 = new FORMA.Spring(0.33, { stiffness: 280, damping: 26 });
      const sp1 = new FORMA.Spring(0.67, { stiffness: 280, damping: 26 });
      let activeKnob = -1;

      function startDrag(idx, e) {
        activeKnob = idx;
        wrap.setPointerCapture(e.pointerId);
        idle.markInput();
      }
      k0.addEventListener('pointerdown', (e) => startDrag(0, e));
      k1.addEventListener('pointerdown', (e) => startDrag(1, e));

      wrap.addEventListener('pointermove', (e) => {
        if (activeKnob < 0) return;
        const r = wrap.getBoundingClientRect();
        const u = FORMA.clamp((e.clientX - r.left) / (r.width || 1), 0.12, 0.88);
        if (activeKnob === 0) sp0.set(Math.min(u, sp1.target - 0.14));
        else sp1.set(Math.max(u, sp0.target + 0.14));
      });
      const stopDrag = () => { activeKnob = -1; };
      wrap.addEventListener('pointerup', stopDrag);
      wrap.addEventListener('pointercancel', stopDrag);

      FORMA.onUpdate(() => {
        const st = Number(FORMA.params.handleSnappy) || 280;
        sp0.stiffness = st;
        sp1.stiffness = st;
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        if (idle.idle && activeKnob < 0) {
          sp0.set(0.32 + Math.sin(t * 1.15) * 0.12);
          sp1.set(0.67 + Math.cos(t * 0.92) * 0.11);
        }
        const v0 = FORMA.clamp(sp0.step(dt), 0.1, 0.78);
        const v1 = FORMA.clamp(sp1.step(dt), v0 + 0.12, 0.92);
        const w0 = v0;
        const w1 = v1 - v0;
        const w2 = 1 - v1;

        s0.style.width = (w0 * 100).toFixed(2) + '%';
        s1.style.width = (w1 * 100).toFixed(2) + '%';
        s2.style.width = (w2 * 100).toFixed(2) + '%';

        const rw = wrap.clientWidth || 360;
        k0.style.transform = 'translate3d(' + (v0 * rw - 11).toFixed(2) + 'px, -50%, 0)';
        k1.style.transform = 'translate3d(' + (v1 * rw - 11).toFixed(2) + 'px, -50%, 0)';

        const total = Number(FORMA.params.billTotal) || 180;
        totalEl.textContent = '$' + total.toFixed(2);
        const p0 = Math.round(w0 * 100);
        const p1 = Math.round(w1 * 100);
        const p2 = Math.max(0, 100 - p0 - p1);
        const pArr = [p0, p1, p2];
        for (let i = 0; i < 3; i++) {
          pcts[i].textContent = pArr[i] + '%';
          amts[i].textContent = '$' + (total * pArr[i] / 100).toFixed(2);
        }
      });
    `,
  },

  // 283. Card One-Tap Frost Freeze
  {
    slug: 'motion-card-freeze-toggle',
    section: 'motion',
    group: 'finance-ecom',
    titleZh: '银行卡一键冰封冻结卡',
    titleEn: 'Card One-Tap Frost Freeze',
    summaryZh: '暗黑金属虚拟卡一键冰封，点击冻结后半透明冰晶霜层与寒光折射扫过卡面并锁定卡片状态。',
    summaryEn: 'Sleek dark payment card crystallizing with a translucent icy frost overlay and frost shimmer when frozen.',
    tags: ['微交互', '暗黑质感', '弹簧动画', '卡片', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'frostIntensity', labelZh: '冰霜浓度', labelEn: 'Frost Density', type: 'range', defaultValue: 0.85, min: 0.35, max: 1.0, step: 0.05 },
      { key: 'shimmerSpeed', labelZh: '寒光流速', labelEn: 'Shimmer Speed', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.0, step: 0.1, unit: 'x' },
      { key: 'accent', labelZh: '冰晶色', labelEn: 'Frost Tint', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="cf-stage" id="cfStage">
        <div class="cf-card" id="cfCard">
          <div class="cf-top">
            <span class="cf-brand mono">FORMA BLACK</span>
            <span class="cf-state mono" id="cfState">ACTIVE</span>
          </div>
          <div class="cf-chip"></div>
          <div class="cf-num mono">••••  ••••  ••••  4829</div>
          <div class="cf-bottom">
            <span class="cf-holder">ALEX CHEN</span>
            <span class="cf-exp mono">09/29</span>
          </div>
          <canvas class="cf-frost" id="cfFrost" width="324" height="190"></canvas>
        </div>
        <button class="cf-btn" id="cfBtn" type="button">❄ Freeze Card</button>
      </div>
    `,
    css: `
      .cf-stage {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 14px;
      }
      .cf-card {
        position: relative;
        width: 324px;
        height: 190px;
        padding: 20px 22px;
        border-radius: 22px;
        background: linear-gradient(135deg, #20222a 0%, #101116 62%, #181a22 100%);
        border: 1px solid rgba(255, 255, 255, 0.14);
        box-shadow: 0 24px 52px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.14);
        color: #f5f5f7;
        overflow: hidden;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        will-change: transform;
      }
      .cf-top, .cf-bottom {
        position: relative;
        z-index: 2;
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      .cf-brand { font-size: 11px; letter-spacing: 0.18em; color: rgba(255, 255, 255, 0.72); }
      .cf-state {
        padding: 3px 8px;
        border-radius: 999px;
        font-size: 10px;
        font-weight: 700;
        background: rgba(48, 209, 88, 0.16);
        color: #30d158;
        transition: all 240ms ease;
      }
      .cf-state.frozen {
        background: color-mix(in srgb, var(--accent) 26%, transparent);
        color: #e0f2fe;
      }
      .cf-chip {
        position: relative;
        z-index: 2;
        width: 38px;
        height: 28px;
        border-radius: 6px;
        background: linear-gradient(135deg, #d8ccb8, #8d7f68);
        opacity: 0.9;
      }
      .cf-num {
        position: relative;
        z-index: 2;
        font-size: 17px;
        letter-spacing: 0.12em;
      }
      .cf-holder { font-size: 11px; letter-spacing: 0.12em; color: rgba(255, 255, 255, 0.7); }
      .cf-exp { font-size: 12px; color: rgba(255, 255, 255, 0.8); }
      .cf-frost {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        z-index: 4;
        pointer-events: none;
        border-radius: 22px;
      }
      .cf-btn {
        border: 1px solid var(--line-strong);
        background: var(--card-bg);
        color: var(--ink);
        padding: 9px 18px;
        border-radius: 999px;
        font-size: 12.5px;
        font-weight: 600;
        cursor: pointer;
        box-shadow: 0 10px 24px rgba(0, 0, 0, 0.25);
        transition: transform 130ms ease, border-color 200ms ease;
      }
      .cf-btn:active { transform: scale(0.96); }
      .cf-btn.frozen {
        border-color: color-mix(in srgb, var(--accent) 60%, transparent);
        color: var(--accent);
      }
    `,
    js: `
      const stageEl = document.getElementById('cfStage');
      const card = document.getElementById('cfCard');
      const stateEl = document.getElementById('cfState');
      const btn = document.getElementById('cfBtn');
      const canvas = document.getElementById('cfFrost');
      const ctx = canvas.getContext('2d');

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = 324 * dpr;
      canvas.height = 190 * dpr;
      ctx.scale(dpr, dpr);

      // Precompute crystalline ice facets
      const shards = [];
      for (let i = 0; i < 26; i++) {
        const angle = (i / 26) * Math.PI * 2;
        const dist = 0.2 + ((i * 37) % 100) / 115;
        shards.push({
          x: 162 + Math.cos(angle) * 155 * dist,
          y: 95 + Math.sin(angle) * 90 * dist,
          r: 16 + (i % 5) * 9,
          rot: (i * 0.7) % Math.PI,
          delay: (1 - dist) * 0.45
        });
      }

      const idle = FORMA.createIdleController(stageEl, 2400);
      const freezeSpring = new FORMA.Spring(0, { stiffness: 160, damping: 22 });
      const bumpSpring = new FORMA.Spring(1, { stiffness: 360, damping: 18 });
      let frozen = false;
      let lastCycle = -1;

      function setFrozen(next) {
        frozen = next;
        freezeSpring.set(frozen ? 1 : 0);
        bumpSpring.impulse(frozen ? -1.5 : 1.5);
        stateEl.textContent = frozen ? 'FROZEN' : 'ACTIVE';
        stateEl.classList.toggle('frozen', frozen);
        btn.textContent = frozen ? '☀ Unfreeze Card' : '❄ Freeze Card';
        btn.classList.toggle('frozen', frozen);
      }

      btn.addEventListener('click', () => { idle.markInput(); setFrozen(!frozen); });
      card.addEventListener('click', () => { idle.markInput(); setFrozen(!frozen); });

      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        const density = Number(FORMA.params.frostIntensity) || 0.85;
        const spd = Number(FORMA.params.shimmerSpeed) || 1.0;
        const accent = String(FORMA.params.accent || '#38bdf8');

        if (idle.idle) {
          const cyc = Math.floor(t / 2.4) % 2;
          if (cyc !== lastCycle) {
            lastCycle = cyc;
            setFrozen(cyc === 1);
          }
        }

        const f = FORMA.clamp(freezeSpring.step(dt), 0, 1);
        const sc = bumpSpring.step(dt);
        card.style.transform = 'scale(' + sc.toFixed(4) + ')';

        ctx.clearRect(0, 0, 324, 190);
        if (f > 0.005) {
          // Icy frosted wash
          const grad = ctx.createRadialGradient(162, 95, 18, 162, 95, 190);
          grad.addColorStop(0, 'rgba(224, 242, 254, ' + (f * 0.22 * density).toFixed(3) + ')');
          grad.addColorStop(1, 'rgba(56, 189, 248, ' + (f * 0.44 * density).toFixed(3) + ')');
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, 324, 190);

          // Crystalline hexagonal ice facets
          for (let i = 0; i < shards.length; i++) {
            const s = shards[i];
            const local = FORMA.clamp((f - s.delay) / 0.55, 0, 1);
            if (local <= 0) continue;
            ctx.save();
            ctx.translate(s.x, s.y);
            ctx.rotate(s.rot);
            ctx.beginPath();
            const rr = s.r * local;
            for (let k = 0; k < 6; k++) {
              const a = (k / 6) * Math.PI * 2;
              const px = Math.cos(a) * rr;
              const py = Math.sin(a) * rr;
              if (k === 0) ctx.moveTo(px, py);
              else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.fillStyle = 'rgba(240, 249, 255, ' + (local * 0.16 * density).toFixed(3) + ')';
            ctx.fill();
            ctx.strokeStyle = accent;
            ctx.globalAlpha = local * 0.42 * density;
            ctx.lineWidth = 1;
            ctx.stroke();
            ctx.restore();
          }

          // Diagonal ice sheen sweep
          const sweepX = ((t * 110 * spd) % 480) - 90;
          const sheen = ctx.createLinearGradient(sweepX - 45, 0, sweepX + 45, 190);
          sheen.addColorStop(0, 'rgba(255,255,255,0)');
          sheen.addColorStop(0.5, 'rgba(255,255,255,' + (0.28 * f).toFixed(3) + ')');
          sheen.addColorStop(1, 'rgba(255,255,255,0)');
          ctx.globalAlpha = 1;
          ctx.fillStyle = sheen;
          ctx.fillRect(0, 0, 324, 190);
        }
      });
    `,
  },

  // 284. Liquid Savings Vault Jar
  {
    slug: 'motion-savings-vault-jar',
    section: 'motion',
    group: 'finance-ecom',
    titleZh: '目标储蓄罐液态进度卡',
    titleEn: 'Liquid Savings Vault Jar',
    summaryZh: '半透明玻璃目标储蓄罐内含双层晃动液态波浪与微气泡，点击存钱触发液面涌动并升高百分比。',
    summaryEn: 'Translucent glass savings jar filling with sloshing liquid waves, rising bubbles, and live progress percentage.',
    tags: ['微交互', '弹簧动画', '卡片', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'waveAmp', labelZh: '液面波幅', labelEn: 'Wave Amplitude', type: 'range', defaultValue: 5.5, min: 2, max: 10, step: 0.5, unit: 'px' },
      { key: 'goalAmount', labelZh: '目标金额', labelEn: 'Goal Amount', type: 'range', defaultValue: 3000, min: 1000, max: 8000, step: 500, unit: '$' },
      { key: 'accent', labelZh: '液体色调', labelEn: 'Liquid Color', type: 'color', defaultValue: '#0284c7' },
    ],
    html: `
      <div class="sj-card" id="sjCard">
        <div class="sj-jar-box">
          <div class="sj-lid"></div>
          <div class="sj-jar">
            <canvas class="sj-canvas" id="sjCanvas" width="116" height="148"></canvas>
            <div class="sj-pct tabular" id="sjPct">64%</div>
          </div>
        </div>
        <div class="sj-info">
          <div class="sj-kicker mono">SAVINGS GOAL</div>
          <div class="sj-title">Tokyo Autumn Trip</div>
          <div class="sj-saved tabular" id="sjSaved">$1,920 <span class="sj-of" id="sjOf">/ $3,000</span></div>
          <button class="sj-btn" id="sjBtn" type="button">+ Deposit $250</button>
        </div>
      </div>
    `,
    css: `
      .sj-card {
        width: 400px;
        padding: 20px 24px;
        border-radius: 26px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 18px 42px rgba(0, 0, 0, 0.08);
        display: flex;
        align-items: center;
        gap: 22px;
      }
      [data-theme="dark"] .sj-card {
        box-shadow: 0 22px 48px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255, 255, 255, 0.07);
      }
      .sj-jar-box {
        display: flex;
        flex-direction: column;
        align-items: center;
        flex-shrink: 0;
      }
      .sj-lid {
        width: 66px;
        height: 11px;
        border-radius: 6px 6px 2px 2px;
        background: var(--line-strong);
        margin-bottom: 3px;
      }
      .sj-jar {
        position: relative;
        width: 116px;
        height: 148px;
        border-radius: 24px 24px 30px 30px;
        border: 1.5px solid var(--line-strong);
        background: var(--card-surface);
        overflow: hidden;
        box-shadow: inset 0 0 18px rgba(255, 255, 255, 0.35);
      }
      .sj-canvas { width: 116px; height: 148px; display: block; }
      .sj-pct {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 22px;
        font-weight: 800;
        color: var(--ink);
        text-shadow: 0 1px 8px rgba(255, 255, 255, 0.5);
        pointer-events: none;
      }
      [data-theme="dark"] .sj-pct { text-shadow: 0 2px 10px rgba(0, 0, 0, 0.6); }
      .sj-info { flex: 1; }
      .sj-kicker { font-size: 10px; letter-spacing: 0.12em; color: var(--ink-3); }
      .sj-title { margin-top: 4px; font-size: 17px; font-weight: 700; letter-spacing: -0.02em; }
      .sj-saved { margin-top: 8px; font-size: 22px; font-weight: 700; }
      .sj-of { font-size: 13px; font-weight: 500; color: var(--ink-2); }
      .sj-btn {
        margin-top: 14px;
        border: 0;
        border-radius: 12px;
        padding: 9px 14px;
        background: var(--accent);
        color: #fff;
        font-size: 12.5px;
        font-weight: 600;
        cursor: pointer;
        box-shadow: 0 8px 18px color-mix(in srgb, var(--accent) 28%, transparent);
        transition: transform 130ms ease;
      }
      .sj-btn:active { transform: scale(0.96); }
    `,
    js: `
      const card = document.getElementById('sjCard');
      const canvas = document.getElementById('sjCanvas');
      const ctx = canvas.getContext('2d');
      const pctEl = document.getElementById('sjPct');
      const savedEl = document.getElementById('sjSaved');
      const ofEl = document.getElementById('sjOf');
      const btn = document.getElementById('sjBtn');

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = 116 * dpr;
      canvas.height = 148 * dpr;
      ctx.scale(dpr, dpr);

      const idle = FORMA.createIdleController(card, 2400);
      const fillSpring = new FORMA.Spring(0.62, { stiffness: 120, damping: 16 });
      const sloshSpring = new FORMA.Spring(0, { stiffness: 160, damping: 10 });
      let targetFill = 0.62;

      btn.addEventListener('click', () => {
        idle.markInput();
        const goal = Number(FORMA.params.goalAmount) || 3000;
        targetFill += 250 / goal;
        if (targetFill > 0.96) targetFill = 0.28;
        fillSpring.set(targetFill);
        sloshSpring.impulse(14);
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        const amp = Number(FORMA.params.waveAmp) || 5.5;
        const goal = Number(FORMA.params.goalAmount) || 3000;
        const accent = String(FORMA.params.accent || '#0284c7');

        if (idle.idle) {
          targetFill = 0.34 + (Math.sin(t * 0.72) * 0.5 + 0.5) * 0.52;
          fillSpring.set(targetFill);
        }

        const f = FORMA.clamp(fillSpring.step(dt), 0.08, 0.96);
        const slosh = sloshSpring.step(dt);
        const baseY = 148 * (1 - f);

        ctx.clearRect(0, 0, 116, 148);

        // Back wave
        ctx.beginPath();
        ctx.moveTo(0, 148);
        for (let x = 0; x <= 116; x += 4) {
          const y = baseY + Math.sin(x * 0.065 - t * 2.6) * (amp * 0.75 + Math.abs(slosh) * 0.35);
          ctx.lineTo(x, y);
        }
        ctx.lineTo(116, 148);
        ctx.closePath();
        ctx.fillStyle = accent;
        ctx.globalAlpha = 0.36;
        ctx.fill();

        // Front wave
        ctx.beginPath();
        ctx.moveTo(0, 148);
        for (let x = 0; x <= 116; x += 4) {
          const y = baseY + Math.sin(x * 0.055 + t * 3.1) * (amp + Math.abs(slosh) * 0.45);
          ctx.lineTo(x, y);
        }
        ctx.lineTo(116, 148);
        ctx.closePath();
        ctx.globalAlpha = 0.72;
        ctx.fill();

        // Rising bubbles
        ctx.fillStyle = '#ffffff';
        for (let b = 0; b < 5; b++) {
          const bx = 20 + b * 20 + Math.sin(t * 2 + b) * 4;
          const progress = (t * 0.45 + b * 0.21) % 1;
          const by = 146 - progress * (146 - baseY - 4);
          if (by > baseY + 6) {
            ctx.globalAlpha = (1 - progress) * 0.55;
            ctx.beginPath();
            ctx.arc(bx, by, 2 + (b % 2), 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.globalAlpha = 1;

        const pct = Math.round(f * 100);
        const saved = Math.round(f * goal);
        pctEl.textContent = pct + '%';
        savedEl.childNodes[0].textContent = '$' + saved.toLocaleString('en-US') + ' ';
        ofEl.textContent = '/ $' + goal.toLocaleString('en-US');
      });
    `,
  },

  // 285. Cross-Border Wire Stream Pill
  {
    slug: 'motion-wire-transfer-pill',
    section: 'motion',
    group: 'finance-ecom',
    titleZh: '跨境汇款流光确认条',
    titleEn: 'Cross-Border Wire Stream Pill',
    summaryZh: '暗黑跨境汇款胶囊，定向光流由 USD 通道高速射向 EUR 节点并在到账瞬间转为 Apple-Green 确认徽章。',
    summaryEn: 'Dark cross-border transfer pill animating a directional light stream from USD to EUR into a confirmed checkmark.',
    tags: ['微交互', '暗黑质感', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'streamSpeed', labelZh: '汇款流速', labelEn: 'Stream Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.2, step: 0.1, unit: 'x' },
      { key: 'amountUsd', labelZh: '汇出美元', labelEn: 'USD Amount', type: 'range', defaultValue: 1250, min: 250, max: 5000, step: 250, unit: '$' },
      { key: 'accent', labelZh: '流光色', labelEn: 'Stream Color', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="wt-wrap" id="wtWrap">
        <div class="wt-pill" id="wtPill">
          <div class="wt-node">
            <span class="wt-code mono">USD</span>
            <span class="wt-val tabular" id="wtUsd">$1,250</span>
          </div>
          <div class="wt-channel">
            <canvas class="wt-canvas" id="wtCanvas" width="144" height="36"></canvas>
            <div class="wt-check" id="wtCheck">✓</div>
          </div>
          <div class="wt-node wt-right">
            <span class="wt-code mono">EUR</span>
            <span class="wt-val tabular" id="wtEur">€1,155</span>
          </div>
        </div>
        <div class="wt-status mono" id="wtStatus">ROUTING SWIFT · SEPA INSTANT</div>
      </div>
    `,
    css: `
      .wt-wrap {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 12px;
      }
      .wt-pill {
        width: 422px;
        padding: 14px 20px;
        border-radius: 999px;
        background: var(--card-bg);
        border: 1px solid var(--line-strong);
        box-shadow: 0 22px 48px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.08);
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 14px;
        cursor: pointer;
        transition: transform 130ms ease;
      }
      .wt-pill:active { transform: scale(0.98); }
      .wt-node { display: flex; flex-direction: column; gap: 2px; min-width: 82px; }
      .wt-right { text-align: right; }
      .wt-code { font-size: 10px; letter-spacing: 0.14em; color: var(--ink-3); font-weight: 700; }
      .wt-val { font-size: 18px; font-weight: 700; }
      .wt-channel {
        position: relative;
        flex: 1;
        height: 36px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .wt-canvas { width: 100%; height: 36px; display: block; }
      .wt-check {
        position: absolute;
        width: 28px;
        height: 28px;
        border-radius: 50%;
        background: var(--apple-green);
        color: #ffffff;
        font-size: 15px;
        font-weight: 800;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 0 18px rgba(48, 209, 88, 0.55);
        will-change: transform, opacity;
      }
      .wt-status {
        font-size: 10.5px;
        letter-spacing: 0.12em;
        color: var(--ink-2);
      }
    `,
    js: `
      const wrap = document.getElementById('wtWrap');
      const pill = document.getElementById('wtPill');
      const usdEl = document.getElementById('wtUsd');
      const eurEl = document.getElementById('wtEur');
      const checkEl = document.getElementById('wtCheck');
      const statusEl = document.getElementById('wtStatus');
      const canvas = document.getElementById('wtCanvas');
      const ctx = canvas.getContext('2d');

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = 180 * dpr;
      canvas.height = 36 * dpr;
      ctx.scale(dpr, dpr);

      const idle = FORMA.createIdleController(wrap, 2400);
      const checkSpring = new FORMA.Spring(0, { stiffness: 360, damping: 18 });
      let phase = 0;

      function restart() {
        phase = 0;
        checkSpring.snap(0);
      }

      pill.addEventListener('click', () => { idle.markInput(); restart(); });

      FORMA.createLoop(({ dt, elapsed }) => {
        const spd = Number(FORMA.params.streamSpeed) || 1.0;
        const usd = Number(FORMA.params.amountUsd) || 1250;
        const eur = Math.round(usd * 0.924);
        const accent = String(FORMA.params.accent || '#38bdf8');

        usdEl.textContent = '$' + usd.toLocaleString('en-US');
        eurEl.textContent = '€' + eur.toLocaleString('en-US');

        phase += dt * spd * 0.36;
        if (phase > 1.35 && idle.idle) phase = 0;

        const settled = phase >= 0.78;
        checkSpring.set(settled ? 1 : 0);
        const cs = FORMA.clamp(checkSpring.step(dt), 0, 1.3);
        checkEl.style.transform = 'scale(' + cs.toFixed(3) + ')';
        checkEl.style.opacity = settled ? '1' : '0';
        statusEl.textContent = settled ? 'SETTLED · €' + eur.toLocaleString('en-US') + ' RECEIVED' : 'STREAMING FX · 0.9240 MID-MARKET';
        statusEl.style.color = settled ? 'var(--apple-green)' : 'var(--ink-2)';

        ctx.clearRect(0, 0, 180, 36);
        // Base rail
        ctx.strokeStyle = 'rgba(255,255,255,0.14)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(6, 18);
        ctx.lineTo(174, 18);
        ctx.stroke();

        const prog = FORMA.clamp(phase / 0.78, 0, 1);
        const headX = 6 + prog * 168;
        const grad = ctx.createLinearGradient(Math.max(6, headX - 72), 18, headX, 18);
        grad.addColorStop(0, 'transparent');
        grad.addColorStop(1, settled ? '#30d158' : accent);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(6, 18);
        ctx.lineTo(headX, 18);
        ctx.stroke();

        // Directional photon beads
        if (!settled) {
          for (let i = 0; i < 4; i++) {
            const u = (Math.max(0, elapsed) * 1.1 * spd + i * 0.25) % 1;
            const bx = 10 + u * 160;
            ctx.fillStyle = accent;
            ctx.globalAlpha = Math.sin(u * Math.PI) * 0.9;
            ctx.beginPath();
            ctx.arc(bx, 18, 2.4, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.globalAlpha = 1;
        }
      });
    `,
  },

  // 286. Dual-Currency Swap Pill
  {
    slug: 'motion-currency-swap-pill',
    section: 'motion',
    group: 'finance-ecom',
    titleZh: '汇率双币翻转转换条',
    titleEn: 'Dual-Currency Swap Pill',
    summaryZh: '中置转换按钮弹性旋转 180°，上下双币槽位平滑互换并实时滚动重算兑换汇率与结果。',
    summaryEn: 'Quick dual-currency swap button rotating 180° with spring physics to flip currencies and recalculate live FX rate.',
    tags: ['微交互', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'usdAmount', labelZh: '基准金额', labelEn: 'Base Amount', type: 'range', defaultValue: 1000, min: 100, max: 5000, step: 100 },
      { key: 'fxRate', labelZh: 'USD→JPY汇率', labelEn: 'FX Rate', type: 'range', defaultValue: 153.4, min: 120, max: 175, step: 0.2 },
      { key: 'accent', labelZh: '翻转钮色', labelEn: 'Accent', type: 'color', defaultValue: '#007aff' },
    ],
    html: `
      <div class="cs-card" id="csCard">
        <div class="cs-stack">
          <div class="cs-slot" id="csTop">
            <span class="cs-cur mono" id="csCodeA">USD</span>
            <span class="cs-num tabular" id="csValA">1,000.00</span>
          </div>
          <button class="cs-swap" id="csSwap" type="button" aria-label="Swap currencies">⇅</button>
          <div class="cs-slot" id="csBot">
            <span class="cs-cur mono" id="csCodeB">JPY</span>
            <span class="cs-num tabular" id="csValB">153,400</span>
          </div>
        </div>
        <div class="cs-rate mono" id="csRate">1 USD = 153.40 JPY · Zero Fee</div>
      </div>
    `,
    css: `
      .cs-card {
        width: 376px;
        padding: 20px;
        border-radius: 24px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 18px 42px rgba(0, 0, 0, 0.07);
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      [data-theme="dark"] .cs-card {
        box-shadow: 0 22px 48px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255, 255, 255, 0.07);
      }
      .cs-stack {
        position: relative;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .cs-slot {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 14px 16px;
        border-radius: 16px;
        background: var(--card-surface);
        border: 1px solid var(--line);
        will-change: transform;
      }
      .cs-cur {
        padding: 4px 10px;
        border-radius: 999px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        font-size: 12px;
        font-weight: 700;
      }
      .cs-num {
        font-size: 22px;
        font-weight: 700;
        letter-spacing: -0.02em;
      }
      .cs-swap {
        position: absolute;
        left: 50%;
        top: 50%;
        z-index: 3;
        width: 38px;
        height: 38px;
        margin-left: -19px;
        margin-top: -19px;
        border-radius: 50%;
        border: 3px solid var(--card-bg);
        background: var(--accent);
        color: #ffffff;
        font-size: 16px;
        font-weight: 700;
        cursor: pointer;
        box-shadow: 0 8px 18px color-mix(in srgb, var(--accent) 34%, transparent);
        will-change: transform;
      }
      .cs-rate {
        text-align: center;
        font-size: 11px;
        color: var(--ink-2);
      }
    `,
    js: `
      const card = document.getElementById('csCard');
      const swapBtn = document.getElementById('csSwap');
      const slotTop = document.getElementById('csTop');
      const slotBot = document.getElementById('csBot');
      const codeA = document.getElementById('csCodeA');
      const codeB = document.getElementById('csCodeB');
      const valA = document.getElementById('csValA');
      const valB = document.getElementById('csValB');
      const rateEl = document.getElementById('csRate');

      const idle = FORMA.createIdleController(card, 2400);
      const rotSpring = new FORMA.Spring(0, { stiffness: 260, damping: 20 });
      const nudgeSpring = new FORMA.Spring(0, { stiffness: 320, damping: 20 });
      let swapped = false;
      let turns = 0;
      let lastCycle = -1;

      function syncDisplay() {
        const amt = Number(FORMA.params.usdAmount) || 1000;
        const fx = Number(FORMA.params.fxRate) || 153.4;
        if (!swapped) {
          codeA.textContent = 'USD';
          codeB.textContent = 'JPY';
          valA.textContent = '$' + amt.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
          valB.textContent = '¥' + Math.round(amt * fx).toLocaleString('en-US');
          rateEl.textContent = '1 USD = ' + fx.toFixed(2) + ' JPY · Zero Fee';
        } else {
          codeA.textContent = 'JPY';
          codeB.textContent = 'USD';
          const jpyAmt = Math.round(amt * 100);
          valA.textContent = '¥' + jpyAmt.toLocaleString('en-US');
          valB.textContent = '$' + (jpyAmt / fx).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
          rateEl.textContent = '100 JPY = $' + (100 / fx).toFixed(4) + ' USD · Zero Fee';
        }
      }

      function doSwap() {
        swapped = !swapped;
        turns += 180;
        rotSpring.set(turns);
        nudgeSpring.impulse(7.5);
        syncDisplay();
      }

      swapBtn.addEventListener('click', () => { idle.markInput(); doSwap(); });
      FORMA.onUpdate(syncDisplay);
      syncDisplay();

      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        if (idle.idle) {
          const cyc = Math.floor(t / 2.2);
          if (cyc !== lastCycle && cyc > 0) {
            lastCycle = cyc;
            doSwap();
          }
        }
        const deg = rotSpring.step(dt);
        const n = nudgeSpring.step(dt);
        swapBtn.style.transform = 'rotate(' + deg.toFixed(1) + 'deg)';
        slotTop.style.transform = 'translate3d(0, ' + (n * 1.4).toFixed(2) + 'px, 0)';
        slotBot.style.transform = 'translate3d(0, ' + (-n * 1.4).toFixed(2) + 'px, 0)';
      });
    `,
  },

  // 287. Peel-to-Redeem Coupon Ticket
  {
    slug: 'motion-coupon-peel-ticket',
    section: 'motion',
    group: 'finance-ecom',
    titleZh: '撕票优惠券兑换胶囊',
    titleEn: 'Peel-to-Redeem Coupon Ticket',
    summaryZh: '虚线打孔优惠券票根支持点击撕离并 3D 翻起，顺滑显露 FORMA25 优惠码与已复制绿色提示。',
    summaryEn: 'Perforated coupon ticket smoothly peeling its right stub edge to reveal and copy the FORMA25 promo code.',
    tags: ['微交互', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'peelTension', labelZh: '撕票弹性', labelEn: 'Peel Stiffness', type: 'range', defaultValue: 220, min: 130, max: 360, step: 15 },
      { key: 'discountLabel', labelZh: '折扣标签', labelEn: 'Discount Label', type: 'text', defaultValue: '25% OFF' },
      { key: 'accent', labelZh: '票根强调色', labelEn: 'Accent', type: 'color', defaultValue: '#007aff' },
    ],
    html: `
      <div class="cp-stage" id="cpStage">
        <div class="cp-ticket">
          <div class="cp-body">
            <div class="cp-kicker mono" id="cpDisc">25% OFF</div>
            <div class="cp-code mono" id="cpCode">FORMA25</div>
            <div class="cp-hint" id="cpHint">Click stub to peel & redeem</div>
          </div>
          <div class="cp-perf"></div>
          <button class="cp-stub" id="cpStub" type="button">
            <span class="cp-stub-txt mono">PEEL</span>
            <span class="cp-stub-ic">↗</span>
          </button>
        </div>
      </div>
    `,
    css: `
      .cp-stage {
        perspective: 600px;
      }
      .cp-ticket {
        position: relative;
        width: 396px;
        height: 122px;
        display: flex;
        align-items: stretch;
        filter: drop-shadow(0 16px 32px rgba(0, 0, 0, 0.09));
      }
      .cp-body {
        flex: 1;
        padding: 18px 22px;
        border-radius: 20px 8px 8px 20px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        border-right: 0;
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 4px;
      }
      .cp-kicker {
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.12em;
        color: var(--accent);
      }
      .cp-code {
        font-size: 26px;
        font-weight: 800;
        letter-spacing: 0.08em;
        color: var(--ink);
      }
      .cp-hint {
        font-size: 11.5px;
        color: var(--ink-2);
      }
      .cp-hint.ok { color: var(--apple-green); font-weight: 600; }
      .cp-perf {
        width: 2px;
        background: repeating-linear-gradient(to bottom, var(--line-strong) 0 6px, transparent 6px 12px);
      }
      .cp-stub {
        width: 102px;
        border-radius: 8px 20px 20px 8px;
        border: 1px solid color-mix(in srgb, var(--accent) 36%, transparent);
        border-left: 0;
        background: linear-gradient(135deg, var(--accent), color-mix(in srgb, var(--accent) 76%, #000));
        color: #ffffff;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 4px;
        cursor: pointer;
        transform-origin: left center;
        will-change: transform, opacity;
      }
      .cp-stub-txt { font-size: 11px; font-weight: 700; letter-spacing: 0.14em; }
      .cp-stub-ic { font-size: 18px; }
    `,
    js: `
      const stageEl = document.getElementById('cpStage');
      const stub = document.getElementById('cpStub');
      const discEl = document.getElementById('cpDisc');
      const hintEl = document.getElementById('cpHint');

      const idle = FORMA.createIdleController(stageEl, 2400);
      const peelSpring = new FORMA.Spring(0, { stiffness: 220, damping: 20 });
      let peeled = false;
      let lastCycle = 0;

      function setPeeled(next) {
        peeled = next;
        peelSpring.stiffness = Number(FORMA.params.peelTension) || 220;
        peelSpring.set(peeled ? 1 : 0);
        hintEl.textContent = peeled ? 'Code FORMA25 copied ✓' : 'Click stub to peel & redeem';
        hintEl.classList.toggle('ok', peeled);
      }

      stub.addEventListener('click', () => { idle.markInput(); setPeeled(!peeled); });
      stageEl.addEventListener('click', (e) => {
        if (e.target !== stub) { idle.markInput(); setPeeled(!peeled); }
      });

      FORMA.onUpdate(() => {
        discEl.textContent = String(FORMA.params.discountLabel || '25% OFF');
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        if (idle.idle) {
          const cyc = Math.floor((t + 1.75) / 2.2) % 2;
          if (cyc !== lastCycle) {
            lastCycle = cyc;
            setPeeled(cyc === 1);
          }
        }
        const p = FORMA.clamp(peelSpring.step(dt), 0, 1.2);
        const tx = p * 26;
        const ty = p * 12;
        const rotZ = p * 16;
        const rotY = -p * 32;
        stub.style.transform = 'translate3d(' + tx.toFixed(2) + 'px, ' + ty.toFixed(2) + 'px, 0) rotateY(' + rotY.toFixed(1) + 'deg) rotateZ(' + rotZ.toFixed(1) + 'deg)';
        stub.style.opacity = (1 - p * 0.28).toFixed(3);
      });
    `,
  },

  // 288. 3D CVV Card Flip Verifier
  {
    slug: 'motion-cvv-card-flip',
    section: 'motion',
    group: 'finance-ecom',
    titleZh: '安全码翻转验卡模块',
    titleEn: '3D CVV Card Flip Verifier',
    summaryZh: '暗黑银行卡支持 3D 空间 180° 翻转，聚焦安全码时聚光灯环精准锁亮背面磁条下方的 CVV 区域。',
    summaryEn: 'Dark payment card flipping 180° in 3D perspective to spotlight the CVV security strip on focus or toggle.',
    tags: ['微交互', '暗黑质感', '弹簧动画', '卡片', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'flipStiffness', labelZh: '翻转刚度', labelEn: 'Flip Stiffness', type: 'range', defaultValue: 180, min: 100, max: 320, step: 20 },
      { key: 'tiltDepth', labelZh: '悬浮倾角', labelEn: 'Hover Tilt', type: 'range', defaultValue: 10, min: 4, max: 20, step: 2, unit: '°' },
      { key: 'accent', labelZh: '聚光环色', labelEn: 'Spotlight Color', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="cv-wrap" id="cvWrap">
        <div class="cv-scene">
          <div class="cv-card" id="cvCard">
            <div class="cv-face cv-front">
              <div class="cv-f-top">
                <span class="mono cv-bank">TITANIUM</span>
                <span class="cv-dot"></span>
              </div>
              <div class="cv-num mono">4242  ••••  ••••  9018</div>
              <div class="cv-f-bot">
                <span>S. NAKAMOTO</span>
                <span class="mono">11/28</span>
              </div>
            </div>
            <div class="cv-face cv-back">
              <div class="cv-mag"></div>
              <div class="cv-sig-row">
                <div class="cv-sig">Authorized Signature</div>
                <div class="cv-cvv mono" id="cvSpot">842</div>
              </div>
              <div class="cv-b-note mono">3-DIGIT SECURITY CODE</div>
            </div>
          </div>
        </div>
        <div class="cv-controls">
          <button class="cv-pill active" id="cvBtnFront" type="button">Card Front</button>
          <button class="cv-pill" id="cvBtnBack" type="button">Focus CVV</button>
        </div>
      </div>
    `,
    css: `
      .cv-wrap {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 14px;
      }
      .cv-scene {
        width: 322px;
        height: 186px;
        perspective: 900px;
      }
      .cv-card {
        position: relative;
        width: 100%;
        height: 100%;
        transform-style: preserve-3d;
        cursor: pointer;
        will-change: transform;
      }
      .cv-face {
        position: absolute;
        inset: 0;
        border-radius: 22px;
        backface-visibility: hidden;
        -webkit-backface-visibility: hidden;
        background: linear-gradient(135deg, #21232d 0%, #101117 68%, #1a1d27 100%);
        border: 1px solid rgba(255, 255, 255, 0.14);
        box-shadow: 0 22px 48px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.12);
        color: #f5f5f7;
      }
      .cv-front {
        padding: 20px 22px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
      }
      .cv-f-top, .cv-f-bot {
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: 11px;
        letter-spacing: 0.12em;
        color: rgba(255, 255, 255, 0.72);
      }
      .cv-dot {
        width: 24px;
        height: 16px;
        border-radius: 999px;
        background: linear-gradient(90deg, var(--accent), #a855f7);
      }
      .cv-num { font-size: 17px; letter-spacing: 0.12em; }
      .cv-back {
        transform: rotateY(180deg);
        padding: 22px 0;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
      }
      .cv-mag {
        height: 36px;
        background: #060608;
        border-top: 1px solid rgba(255, 255, 255, 0.06);
        border-bottom: 1px solid rgba(255, 255, 255, 0.06);
      }
      .cv-sig-row {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 0 22px;
      }
      .cv-sig {
        flex: 1;
        height: 34px;
        border-radius: 6px;
        background: repeating-linear-gradient(45deg, #27272f 0 6px, #202028 6px 12px);
        display: flex;
        align-items: center;
        padding-left: 10px;
        font-size: 10px;
        color: rgba(255, 255, 255, 0.45);
      }
      .cv-cvv {
        padding: 7px 14px;
        border-radius: 8px;
        background: #ffffff;
        color: #111111;
        font-size: 16px;
        font-weight: 800;
        letter-spacing: 0.1em;
        box-shadow: 0 0 0 3px var(--accent), 0 0 20px var(--accent);
      }
      .cv-b-note {
        padding: 0 22px;
        font-size: 10px;
        letter-spacing: 0.14em;
        color: var(--accent);
      }
      .cv-controls {
        display: flex;
        gap: 8px;
      }
      .cv-pill {
        border: 1px solid var(--line);
        background: var(--card-bg);
        color: var(--ink-2);
        padding: 6px 14px;
        border-radius: 999px;
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
      }
      .cv-pill.active {
        border-color: var(--accent);
        color: var(--accent);
      }
    `,
    js: `
      const wrap = document.getElementById('cvWrap');
      const card = document.getElementById('cvCard');
      const btnF = document.getElementById('cvBtnFront');
      const btnB = document.getElementById('cvBtnBack');

      const idle = FORMA.createIdleController(wrap, 2400);
      const flipSpring = new FORMA.Spring(0, { stiffness: 180, damping: 20 });
      const tiltX = new FORMA.Spring(0, { stiffness: 180, damping: 22 });
      let showBack = false;
      let lastCycle = -1;

      function setSide(back) {
        showBack = back;
        flipSpring.stiffness = Number(FORMA.params.flipStiffness) || 180;
        flipSpring.set(back ? 180 : 0);
        btnF.classList.toggle('active', !back);
        btnB.classList.toggle('active', back);
      }

      btnF.addEventListener('click', () => { idle.markInput(); setSide(false); });
      btnB.addEventListener('click', () => { idle.markInput(); setSide(true); });
      card.addEventListener('click', () => { idle.markInput(); setSide(!showBack); });
      wrap.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const ny = ((e.clientY - r.top) / (r.height || 1) - 0.5) * -2;
        const depth = Number(FORMA.params.tiltDepth) || 10;
        tiltX.set(ny * depth);
      });
      wrap.addEventListener('pointerleave', () => tiltX.set(0));

      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        if (idle.idle) {
          const cyc = Math.floor(t / 2.3) % 2;
          if (cyc !== lastCycle) {
            lastCycle = cyc;
            setSide(cyc === 1);
          }
          tiltX.set(Math.sin(t * 1.4) * 4);
        }
        const ry = flipSpring.step(dt);
        const rx = tiltX.step(dt);
        card.style.transform = 'rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg)';
      });
    `,
  },

  // 289. Express Pay Confirmation Sheet
  {
    slug: 'motion-express-pay-sheet',
    section: 'motion',
    group: 'finance-ecom',
    titleZh: '极速支付确认浮层卡',
    titleEn: 'Express Pay Confirmation Sheet',
    summaryZh: '紧凑 Apple 风格极速结账浮层，点击支付触发蓝色生物识别扫描环并丝滑形变为 Apple-Green 已支付对勾。',
    summaryEn: 'Compact checkout sheet animating a biometric scan ring smoothly into an Apple-green Paid checkmark.',
    tags: ['微交互', '弹簧动画', '卡片', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'paySpeed', labelZh: '验证速度', labelEn: 'Verify Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1, unit: 'x' },
      { key: 'amount', labelZh: '支付金额', labelEn: 'Amount', type: 'range', defaultValue: 49, min: 9, max: 299, step: 10, unit: '$' },
      { key: 'accent', labelZh: '成功绿', labelEn: 'Confirm Color', type: 'color', defaultValue: '#34c759' },
    ],
    html: `
      <div class="ep-sheet" id="epSheet">
        <div class="ep-head">
          <span class="ep-brand">Express Pay</span>
          <span class="ep-card-tag mono">•••• 4829</span>
        </div>
        <div class="ep-line">
          <span>Forma Studio License</span>
          <strong class="tabular" id="epAmt">$49.00</strong>
        </div>
        <button class="ep-trigger" id="epBtn" type="button">
          <svg class="ep-ring" viewBox="0 0 48 48" width="48" height="48">
            <circle cx="24" cy="24" r="20" fill="none" stroke="var(--line-strong)" stroke-width="3"/>
            <circle id="epArc" cx="24" cy="24" r="20" fill="none" stroke="#007aff" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="126" stroke-dashoffset="126" transform="rotate(-90 24 24)"/>
            <path id="epCheck" d="M15.5 24.5L21.5 30.2L33 18.5" fill="none" stroke="var(--accent)" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="28" stroke-dashoffset="28"/>
          </svg>
          <span class="ep-label" id="epLabel">Confirm with Touch ID</span>
        </button>
      </div>
    `,
    css: `
      .ep-sheet {
        width: 354px;
        padding: 20px 22px;
        border-radius: 26px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 22px 48px rgba(0, 0, 0, 0.10);
        display: flex;
        flex-direction: column;
        gap: 14px;
      }
      [data-theme="dark"] .ep-sheet {
        box-shadow: 0 24px 52px rgba(0, 0, 0, 0.52), inset 0 1px 0 rgba(255, 255, 255, 0.08);
      }
      .ep-head, .ep-line {
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      .ep-brand { font-size: 14px; font-weight: 700; }
      .ep-card-tag {
        font-size: 11px;
        padding: 3px 8px;
        border-radius: 8px;
        background: var(--card-surface);
        color: var(--ink-2);
      }
      .ep-line {
        padding: 12px 0;
        border-top: 1px solid var(--line);
        border-bottom: 1px solid var(--line);
        font-size: 13.5px;
        color: var(--ink-2);
      }
      .ep-line strong { font-size: 19px; color: var(--ink); }
      .ep-trigger {
        border: 0;
        background: transparent;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 8px;
        padding: 4px 0 0;
        cursor: pointer;
        color: var(--ink);
      }
      .ep-ring { will-change: transform; }
      .ep-label { font-size: 12.5px; font-weight: 600; color: var(--ink-2); }
      .ep-label.done { color: var(--accent); }
    `,
    js: `
      const sheet = document.getElementById('epSheet');
      const btn = document.getElementById('epBtn');
      const amtEl = document.getElementById('epAmt');
      const arc = document.getElementById('epArc');
      const check = document.getElementById('epCheck');
      const label = document.getElementById('epLabel');

      const idle = FORMA.createIdleController(sheet, 2500);
      const pop = new FORMA.Spring(1, { stiffness: 380, damping: 18 });
      let phase = 0;

      function triggerPay() {
        phase = 0.01;
        pop.impulse(-1.4);
      }
      btn.addEventListener('click', () => { idle.markInput(); triggerPay(); });

      FORMA.createLoop(({ dt }) => {
        const spd = Number(FORMA.params.paySpeed) || 1.0;
        const amt = Number(FORMA.params.amount) || 49;
        const accent = String(FORMA.params.accent || '#34c759');
        amtEl.textContent = '$' + amt.toFixed(2);

        phase += dt * spd * 0.44;
        if (phase > 1.45 && idle.idle) phase = 0;

        if (phase < 0.65) {
          const p = FORMA.smoothstep(0, 0.65, phase);
          arc.setAttribute('stroke', '#007aff');
          arc.style.strokeDashoffset = (126 * (1 - p)).toFixed(2);
          check.style.strokeDashoffset = '28';
          label.textContent = p > 0.08 ? 'Authenticating…' : 'Confirm with Touch ID';
          label.className = 'ep-label';
        } else {
          const cp = FORMA.smoothstep(0.65, 0.92, phase);
          arc.setAttribute('stroke', accent);
          arc.style.strokeDashoffset = '0';
          check.style.strokeDashoffset = (28 * (1 - cp)).toFixed(2);
          label.textContent = 'Paid ✓';
          label.className = 'ep-label done';
        }

        const sc = pop.step(dt);
        btn.querySelector('.ep-ring').style.transform = 'scale(' + sc.toFixed(3) + ')';
      });
    `,
  },

  // 290. Live Package Route Rail
  {
    slug: 'motion-shipping-route-bar',
    section: 'motion',
    group: 'finance-ecom',
    titleZh: '包裹物流实时轨迹条',
    titleEn: 'Live Package Route Rail',
    summaryZh: '四节点快递轨迹条，实时追踪图标沿已点亮路线平滑滑行，点击任意节点即刻查看物流时间与 ETA。',
    summaryEn: '4-milestone package courier rail with smoothly gliding transit marker, illuminated progress, and live ETA badge.',
    tags: ['微交互', '弹簧动画', '卡片', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'transitSpeed', labelZh: '滑行速度', labelEn: 'Transit Speed', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.2, step: 0.1, unit: 'x' },
      { key: 'pulseGlow', labelZh: '呼吸光晕', labelEn: 'Beacon Glow', type: 'range', defaultValue: 1.0, min: 0.3, max: 1.8, step: 0.1 },
      { key: 'accent', labelZh: '轨迹色', labelEn: 'Route Color', type: 'color', defaultValue: '#007aff' },
    ],
    html: `
      <div class="sr-card" id="srCard">
        <div class="sr-head">
          <div>
            <div class="sr-kicker mono">TRACKING · FX-90418</div>
            <div class="sr-title" id="srTitle">In Transit to Local Hub</div>
          </div>
          <div class="sr-eta mono" id="srEta">ETA 14:30</div>
        </div>
        <div class="sr-rail" id="srRail">
          <div class="sr-bg"></div>
          <div class="sr-fill" id="srFill"></div>
          <div class="sr-pin" id="srPin"><i></i></div>
          <button class="sr-node" data-i="0" style="left:0%" type="button"></button>
          <button class="sr-node" data-i="1" style="left:33.33%" type="button"></button>
          <button class="sr-node" data-i="2" style="left:66.66%" type="button"></button>
          <button class="sr-node" data-i="3" style="left:100%" type="button"></button>
        </div>
        <div class="sr-labels">
          <span>Packed</span><span>Transit</span><span>Local Hub</span><span>Delivered</span>
        </div>
      </div>
    `,
    css: `
      .sr-card {
        width: 424px;
        padding: 20px 24px;
        border-radius: 24px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 18px 42px rgba(0, 0, 0, 0.07);
      }
      [data-theme="dark"] .sr-card {
        box-shadow: 0 22px 48px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255, 255, 255, 0.07);
      }
      .sr-head {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        margin-bottom: 24px;
      }
      .sr-kicker { font-size: 10px; letter-spacing: 0.12em; color: var(--ink-3); }
      .sr-title { margin-top: 4px; font-size: 15.5px; font-weight: 700; }
      .sr-eta {
        padding: 4px 10px;
        border-radius: 999px;
        font-size: 11px;
        font-weight: 700;
        background: color-mix(in srgb, var(--accent) 14%, transparent);
        color: var(--accent);
      }
      .sr-rail {
        position: relative;
        height: 28px;
        margin: 0 8px;
      }
      .sr-bg, .sr-fill {
        position: absolute;
        top: 50%;
        left: 0;
        height: 4px;
        margin-top: -2px;
        border-radius: 999px;
      }
      .sr-bg { width: 100%; background: var(--card-surface); }
      .sr-fill { width: 40%; background: var(--accent); }
      .sr-node {
        position: absolute;
        top: 50%;
        width: 14px;
        height: 14px;
        transform: translate(-50%, -50%);
        border-radius: 50%;
        border: 2.5px solid var(--line-strong);
        background: var(--card-bg);
        cursor: pointer;
        padding: 0;
      }
      .sr-node.done { border-color: var(--accent); background: var(--accent); }
      .sr-pin {
        position: absolute;
        top: 50%;
        left: 0;
        z-index: 3;
        width: 22px;
        height: 22px;
        border-radius: 50%;
        background: var(--accent);
        border: 3px solid var(--card-bg);
        box-shadow: 0 4px 14px color-mix(in srgb, var(--accent) 45%, transparent);
        pointer-events: none;
        will-change: transform;
      }
      .sr-pin i {
        position: absolute;
        inset: -7px;
        border-radius: 50%;
        border: 2px solid var(--accent);
        will-change: transform, opacity;
      }
      .sr-labels {
        display: flex;
        justify-content: space-between;
        margin-top: 8px;
        font-size: 11px;
        color: var(--ink-2);
        font-weight: 500;
      }
    `,
    js: `
      const card = document.getElementById('srCard');
      const rail = document.getElementById('srRail');
      const fill = document.getElementById('srFill');
      const pin = document.getElementById('srPin');
      const halo = pin.querySelector('i');
      const titleEl = document.getElementById('srTitle');
      const etaEl = document.getElementById('srEta');
      const nodes = Array.from(rail.querySelectorAll('.sr-node'));

      const meta = [
        { t: 'Order Packed at Studio', e: 'ETA Tomorrow' },
        { t: 'In Transit · Air Freight', e: 'ETA Today 18:00' },
        { t: 'Out for Local Delivery', e: 'ETA 14:30' },
        { t: 'Delivered at Front Desk', e: 'Signed ✓' }
      ];

      const idle = FORMA.createIdleController(card, 2400);
      const progSpring = new FORMA.Spring(0.5, { stiffness: 140, damping: 22 });

      nodes.forEach((n, i) => {
        n.addEventListener('click', () => {
          idle.markInput();
          progSpring.set(i / 3);
        });
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        const spd = Number(FORMA.params.transitSpeed) || 1.0;
        const glow = Number(FORMA.params.pulseGlow) || 1.0;

        if (idle.idle) {
          const u = ((t * 0.24 * spd) % 1.25);
          progSpring.set(Math.min(1, u));
        }

        const p = FORMA.clamp(progSpring.step(dt), 0, 1);
        const rw = rail.clientWidth || 350;
        fill.style.width = (p * 100).toFixed(2) + '%';
        pin.style.transform = 'translate3d(' + (p * rw - 11).toFixed(2) + 'px, -50%, 0)';

        const pulse = (t * 1.4) % 1;
        halo.style.transform = 'scale(' + (0.7 + pulse * 0.9 * glow).toFixed(3) + ')';
        halo.style.opacity = ((1 - pulse) * 0.6).toFixed(3);

        const idx = Math.min(3, Math.floor(p * 3 + 0.15));
        titleEl.textContent = meta[idx].t;
        etaEl.textContent = meta[idx].e;
        nodes.forEach((n, i) => n.classList.toggle('done', p >= i / 3 - 0.02));
      });
    `,
  },

  // 291. Crystalline Wishlist Heart Chip
  {
    slug: 'motion-wishlist-heart-chip',
    section: 'motion',
    group: 'finance-ecom',
    titleZh: '晶体心愿单收藏胶囊',
    titleEn: 'Crystalline Wishlist Heart Chip',
    summaryZh: '磨砂晶体心愿单胶囊，点击收藏时爱心弹性回弹并迸发十道微火花与冲击波纹，计数平滑跳增。',
    summaryEn: 'Frosted wishlist chip bursting crisp radial micro-sparks and elastic heart bounce with live count toggle.',
    tags: ['微交互', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'sparkRadius', labelZh: '火花半径', labelEn: 'Spark Radius', type: 'range', defaultValue: 30, min: 18, max: 46, step: 2, unit: 'px' },
      { key: 'bounceStiffness', labelZh: '爱心回弹', labelEn: 'Bounce Stiffness', type: 'range', defaultValue: 380, min: 200, max: 560, step: 20 },
      { key: 'accent', labelZh: '红心主色', labelEn: 'Heart Color', type: 'color', defaultValue: '#ff3b30' },
    ],
    html: `
      <div class="wh-wrap" id="whWrap">
        <button class="wh-chip" id="whChip" type="button">
          <span class="wh-icon-box">
            <canvas class="wh-fx" id="whFx" width="110" height="110"></canvas>
            <svg class="wh-heart" id="whHeart" viewBox="0 0 24 24" width="24" height="24">
              <path d="M12 20.6l-1.4-1.3C5.6 14.8 2.4 11.9 2.4 8.3 2.4 5.4 4.7 3.2 7.6 3.2c1.6 0 3.2.8 4.4 2 1.2-1.2 2.8-2 4.4-2 2.9 0 5.2 2.2 5.2 5.1 0 3.6-3.2 6.5-8.2 11l-1.4 1.3z"/>
            </svg>
          </span>
          <span class="wh-text" id="whText">Save to Wishlist</span>
          <span class="wh-count tabular" id="whCount">128</span>
        </button>
      </div>
    `,
    css: `
      .wh-wrap {
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .wh-chip {
        position: relative;
        display: inline-flex;
        align-items: center;
        gap: 12px;
        padding: 12px 18px 12px 14px;
        border-radius: 999px;
        background: var(--glass-bg);
        border: 1px solid var(--line-strong);
        backdrop-filter: blur(18px);
        -webkit-backdrop-filter: blur(18px);
        box-shadow: 0 14px 34px rgba(0, 0, 0, 0.08), inset 0 1px 0 var(--glass-border);
        color: var(--ink);
        cursor: pointer;
        transition: transform 130ms ease, border-color 200ms ease;
      }
      .wh-chip:active { transform: scale(0.96); }
      .wh-chip.liked {
        border-color: color-mix(in srgb, var(--accent) 42%, transparent);
        box-shadow: 0 16px 36px color-mix(in srgb, var(--accent) 18%, transparent), inset 0 1px 0 var(--glass-border);
      }
      .wh-icon-box {
        position: relative;
        width: 28px;
        height: 28px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .wh-fx {
        position: absolute;
        left: 50%;
        top: 50%;
        width: 110px;
        height: 110px;
        transform: translate(-50%, -50%);
        pointer-events: none;
      }
      .wh-heart {
        position: relative;
        z-index: 2;
        fill: transparent;
        stroke: var(--ink-2);
        stroke-width: 1.9;
        will-change: transform;
        transition: fill 160ms ease, stroke 160ms ease;
      }
      .wh-chip.liked .wh-heart {
        fill: var(--accent);
        stroke: var(--accent);
      }
      .wh-text { font-size: 14px; font-weight: 600; }
      .wh-count {
        padding: 3px 9px;
        border-radius: 999px;
        background: var(--card-surface);
        font-size: 12.5px;
        font-weight: 700;
        color: var(--ink-2);
      }
      .wh-chip.liked .wh-count {
        background: color-mix(in srgb, var(--accent) 14%, transparent);
        color: var(--accent);
      }
    `,
    js: `
      const wrap = document.getElementById('whWrap');
      const chip = document.getElementById('whChip');
      const heart = document.getElementById('whHeart');
      const textEl = document.getElementById('whText');
      const countEl = document.getElementById('whCount');
      const canvas = document.getElementById('whFx');
      const ctx = canvas.getContext('2d');

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = 110 * dpr;
      canvas.height = 110 * dpr;
      ctx.scale(dpr, dpr);

      const idle = FORMA.createIdleController(wrap, 2300);
      const heartSpring = new FORMA.Spring(1, { stiffness: 380, damping: 14 });
      let liked = false;
      let sparkAge = 2;
      let lastCycle = -1;

      function toggle(next) {
        liked = next;
        chip.classList.toggle('liked', liked);
        textEl.textContent = liked ? 'Saved to Wishlist' : 'Save to Wishlist';
        countEl.textContent = liked ? '129' : '128';
        heartSpring.stiffness = Number(FORMA.params.bounceStiffness) || 380;
        if (liked) {
          heartSpring.snap(0.65);
          heartSpring.set(1);
          heartSpring.impulse(7.5);
          sparkAge = 0;
        } else {
          heartSpring.impulse(-2.5);
        }
      }

      chip.addEventListener('click', () => { idle.markInput(); toggle(!liked); });

      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        if (idle.idle) {
          const cyc = Math.floor(t / 1.9) % 2;
          if (cyc !== lastCycle) {
            lastCycle = cyc;
            toggle(cyc === 1);
          }
        }

        const sc = heartSpring.step(dt);
        heart.style.transform = 'scale(' + sc.toFixed(3) + ')';

        ctx.clearRect(0, 0, 110, 110);
        if (sparkAge < 0.72) {
          sparkAge += dt;
          const p = FORMA.clamp(sparkAge / 0.72, 0, 1);
          const ease = 1 - Math.pow(1 - p, 3);
          const rad = Number(FORMA.params.sparkRadius) || 30;
          const accent = String(FORMA.params.accent || '#ff3b30');

          // Shockwave ring
          ctx.beginPath();
          ctx.arc(55, 55, 8 + ease * (rad * 0.9), 0, Math.PI * 2);
          ctx.strokeStyle = accent;
          ctx.globalAlpha = (1 - p) * 0.55;
          ctx.lineWidth = 2 * (1 - p * 0.7);
          ctx.stroke();

          // 10 crisp radial sparks
          for (let i = 0; i < 10; i++) {
            const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
            const r1 = 10 + ease * rad * 0.72;
            const r2 = 14 + ease * rad * 1.12;
            ctx.beginPath();
            ctx.moveTo(55 + Math.cos(a) * r1, 55 + Math.sin(a) * r1);
            ctx.lineTo(55 + Math.cos(a) * r2, 55 + Math.sin(a) * r2);
            ctx.strokeStyle = i % 2 === 0 ? accent : '#ff9500';
            ctx.globalAlpha = (1 - p) * 0.9;
            ctx.lineWidth = 2;
            ctx.lineCap = 'round';
            ctx.stroke();
          }
          ctx.globalAlpha = 1;
        }
      });
    `,
  },

  // 292. Add-to-Bag Morph Stepper
  {
    slug: 'motion-add-to-bag-pill',
    section: 'motion',
    group: 'finance-ecom',
    titleZh: '加入购物袋形变按钮',
    titleEn: 'Add-to-Bag Morph Stepper',
    summaryZh: '点击 Add to Bag 胶囊无缝弹变形变为 - 1 + 数量步进器，同步更新小计并在归零时优雅收折复原。',
    summaryEn: 'Add to Bag pill seamlessly morphing into a tactile - 1 + quantity stepper and folding back when decremented to zero.',
    tags: ['微交互', '弹簧动画', '卡片', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'unitPrice', labelZh: '商品单价', labelEn: 'Unit Price', type: 'range', defaultValue: 39, min: 12, max: 199, step: 1, unit: '$' },
      { key: 'morphStiffness', labelZh: '形变刚度', labelEn: 'Morph Stiffness', type: 'range', defaultValue: 280, min: 160, max: 420, step: 20 },
      { key: 'accent', labelZh: '按钮主色', labelEn: 'Accent', type: 'color', defaultValue: '#007aff' },
    ],
    html: `
      <div class="ab-card" id="abCard">
        <div class="ab-info">
          <div class="ab-name">MagSafe Woven Case</div>
          <div class="ab-price tabular" id="abPrice">$39.00 · In Stock</div>
        </div>
        <div class="ab-morph" id="abMorph">
          <button class="ab-add" id="abAdd" type="button">Add to Bag</button>
          <div class="ab-step" id="abStep">
            <button class="ab-sbtn" id="abMinus" type="button">−</button>
            <span class="ab-qty tabular" id="abQty">1</span>
            <button class="ab-sbtn" id="abPlus" type="button">+</button>
          </div>
        </div>
      </div>
    `,
    css: `
      .ab-card {
        width: 404px;
        padding: 18px 20px;
        border-radius: 24px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 18px 42px rgba(0, 0, 0, 0.08);
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 14px;
      }
      [data-theme="dark"] .ab-card {
        box-shadow: 0 22px 48px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255, 255, 255, 0.07);
      }
      .ab-name { font-size: 15px; font-weight: 700; letter-spacing: -0.02em; }
      .ab-price { margin-top: 3px; font-size: 12px; color: var(--ink-2); }
      .ab-morph {
        position: relative;
        height: 42px;
        width: 132px;
        border-radius: 999px;
        overflow: hidden;
        background: var(--accent);
        box-shadow: 0 8px 20px color-mix(in srgb, var(--accent) 28%, transparent);
        will-change: width;
      }
      .ab-add, .ab-step {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        will-change: transform, opacity;
      }
      .ab-add {
        border: 0;
        background: transparent;
        color: #ffffff;
        font-size: 13px;
        font-weight: 700;
        cursor: pointer;
        white-space: nowrap;
      }
      .ab-step {
        justify-content: space-between;
        padding: 4px;
        color: #ffffff;
        pointer-events: none;
      }
      .ab-step.active { pointer-events: auto; }
      .ab-sbtn {
        width: 34px;
        height: 34px;
        border-radius: 50%;
        border: 0;
        background: rgba(255, 255, 255, 0.22);
        color: #ffffff;
        font-size: 17px;
        font-weight: 700;
        cursor: pointer;
        transition: transform 120ms ease, background 150ms ease;
      }
      .ab-sbtn:active { transform: scale(0.9); }
      .ab-qty { font-size: 15px; font-weight: 700; }
    `,
    js: `
      const card = document.getElementById('abCard');
      const morph = document.getElementById('abMorph');
      const addBtn = document.getElementById('abAdd');
      const stepBox = document.getElementById('abStep');
      const minusBtn = document.getElementById('abMinus');
      const plusBtn = document.getElementById('abPlus');
      const qtyEl = document.getElementById('abQty');
      const priceEl = document.getElementById('abPrice');

      const idle = FORMA.createIdleController(card, 2400);
      const morphSpring = new FORMA.Spring(0, { stiffness: 280, damping: 24 });
      const qtyPop = new FORMA.Spring(1, { stiffness: 420, damping: 18 });
      let qty = 0;

      function setQty(next) {
        qty = FORMA.clamp(next, 0, 9);
        morphSpring.stiffness = Number(FORMA.params.morphStiffness) || 280;
        morphSpring.set(qty > 0 ? 1 : 0);
        stepBox.classList.toggle('active', qty > 0);
        if (qty > 0) {
          qtyEl.textContent = String(qty);
          qtyPop.impulse(3.2);
        }
        const unit = Number(FORMA.params.unitPrice) || 39;
        priceEl.textContent = qty > 0 ? ('$' + (unit * qty).toFixed(2) + ' · ' + qty + ' in bag') : ('$' + unit.toFixed(2) + ' · In Stock');
      }

      addBtn.addEventListener('click', () => { idle.markInput(); setQty(1); });
      plusBtn.addEventListener('click', () => { idle.markInput(); setQty(qty + 1); });
      minusBtn.addEventListener('click', () => { idle.markInput(); setQty(qty - 1); });

      FORMA.onUpdate(() => setQty(qty));
      setQty(0);

      const seq = [0, 1, 2, 3, 1, 0];
      let lastStep = 0;
      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        if (idle.idle) {
          const idx = Math.floor((t + 0.9) / 1.35) % seq.length;
          if (idx !== lastStep) {
            lastStep = idx;
            setQty(seq[idx]);
          }
        }
        const m = FORMA.clamp(morphSpring.step(dt), 0, 1);
        const qp = qtyPop.step(dt);
        morph.style.width = (128 + m * 14).toFixed(2) + 'px';
        addBtn.style.opacity = (1 - m).toFixed(3);
        addBtn.style.transform = 'scale(' + (1 - m * 0.16).toFixed(3) + ')';
        addBtn.style.pointerEvents = m < 0.5 ? 'auto' : 'none';
        stepBox.style.opacity = m.toFixed(3);
        stepBox.style.transform = 'scale(' + (0.84 + m * 0.16).toFixed(3) + ')';
        qtyEl.style.transform = 'scale(' + qp.toFixed(3) + ')';
      });
    `,
  },

  // 293. Apparel Size Matrix Pill
  {
    slug: 'motion-size-matrix-pill',
    section: 'motion',
    group: 'finance-ecom',
    titleZh: '尺码磁吸矩阵选择条',
    titleEn: 'Apparel Size Matrix Pill',
    summaryZh: 'XS / S / M / L / XL 尺码选择器，选中态以阻尼弹簧滑行贴合，并标注缺货尺码斜线与胸围尺码提示。',
    summaryEn: 'XS / S / M / L / XL apparel size selector with spring-gliding active pill, sold-out strike, and live fit readout.',
    tags: ['微交互', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'glideStiffness', labelZh: '滑行刚度', labelEn: 'Glide Stiffness', type: 'range', defaultValue: 340, min: 180, max: 520, step: 20 },
      { key: 'soldOutXL', labelZh: 'XL 缺货态', labelEn: 'XL Sold Out', type: 'toggle', defaultValue: true },
      { key: 'accent', labelZh: '选中胶囊色', labelEn: 'Active Color', type: 'color', defaultValue: '#007aff' },
    ],
    html: `
      <div class="sm-card" id="smCard">
        <div class="sm-head">
          <span class="sm-title">Select Size</span>
          <span class="sm-fit mono" id="smFit">M · Chest 104 cm</span>
        </div>
        <div class="sm-bar" id="smBar">
          <div class="sm-active" id="smActive"></div>
          <button class="sm-btn" data-i="0" type="button">XS</button>
          <button class="sm-btn" data-i="1" type="button">S</button>
          <button class="sm-btn active" data-i="2" type="button">M</button>
          <button class="sm-btn" data-i="3" type="button">L</button>
          <button class="sm-btn sold" data-i="4" type="button">XL</button>
        </div>
      </div>
    `,
    css: `
      .sm-card {
        width: 394px;
        padding: 20px 22px;
        border-radius: 24px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 18px 42px rgba(0, 0, 0, 0.07);
        display: flex;
        flex-direction: column;
        gap: 14px;
      }
      [data-theme="dark"] .sm-card {
        box-shadow: 0 22px 48px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255, 255, 255, 0.07);
      }
      .sm-head {
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      .sm-title { font-size: 14.5px; font-weight: 700; }
      .sm-fit { font-size: 11.5px; color: var(--ink-2); }
      .sm-bar {
        position: relative;
        display: grid;
        grid-template-columns: repeat(5, 1fr);
        padding: 4px;
        border-radius: 16px;
        background: var(--card-surface);
        border: 1px solid var(--line);
      }
      .sm-active {
        position: absolute;
        top: 4px;
        left: 4px;
        height: calc(100% - 8px);
        border-radius: 12px;
        background: var(--accent);
        box-shadow: 0 6px 16px color-mix(in srgb, var(--accent) 30%, transparent);
        will-change: transform;
      }
      .sm-btn {
        position: relative;
        z-index: 2;
        border: 0;
        background: transparent;
        padding: 11px 0;
        font-size: 13px;
        font-weight: 700;
        color: var(--ink-2);
        cursor: pointer;
        transition: color 180ms ease;
      }
      .sm-btn.active { color: #ffffff; }
      .sm-btn.sold {
        color: var(--ink-3);
        opacity: 0.55;
        cursor: not-allowed;
      }
      .sm-btn.sold::after {
        content: "";
        position: absolute;
        left: 22%;
        right: 22%;
        top: 50%;
        height: 1.5px;
        background: currentColor;
        transform: rotate(-18deg);
      }
    `,
    js: `
      const card = document.getElementById('smCard');
      const bar = document.getElementById('smBar');
      const pill = document.getElementById('smActive');
      const fitEl = document.getElementById('smFit');
      const btns = Array.from(bar.querySelectorAll('.sm-btn'));
      const fits = [
        'XS · Chest 92 cm',
        'S · Chest 98 cm',
        'M · Chest 104 cm',
        'L · Chest 110 cm',
        'XL · Chest 116 cm'
      ];

      const idle = FORMA.createIdleController(card, 2300);
      const slide = new FORMA.Spring(2, { stiffness: 340, damping: 24 });
      let activeIdx = 2;
      let lastCycle = -1;

      function syncSold() {
        const sold = Boolean(FORMA.params.soldOutXL);
        btns[4].classList.toggle('sold', sold);
        if (sold && activeIdx === 4) select(3);
      }

      function select(idx) {
        if (idx === 4 && Boolean(FORMA.params.soldOutXL)) return;
        activeIdx = idx;
        slide.stiffness = Number(FORMA.params.glideStiffness) || 340;
        slide.set(idx);
        btns.forEach((b, i) => b.classList.toggle('active', i === idx));
        fitEl.textContent = fits[idx];
      }

      btns.forEach((b, i) => b.addEventListener('click', () => { idle.markInput(); select(i); }));
      FORMA.onUpdate(syncSold);
      syncSold();
      select(2);

      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        if (idle.idle) {
          const maxCount = Boolean(FORMA.params.soldOutXL) ? 4 : 5;
          const cyc = Math.floor(t / 1.4) % maxCount;
          if (cyc !== lastCycle) {
            lastCycle = cyc;
            select(cyc);
          }
        }
        const sv = slide.step(dt);
        const w = (bar.clientWidth - 8) / 5;
        pill.style.width = w.toFixed(2) + 'px';
        pill.style.transform = 'translate3d(' + (sv * w).toFixed(2) + 'px, 0, 0)';
      });
    `,
  },

  // 294. Damped Quantity Roller Box
  {
    slug: 'motion-quantity-roller-box',
    section: 'motion',
    group: 'finance-ecom',
    titleZh: '阻尼数字步进数量框',
    titleEn: 'Damped Quantity Roller Box',
    summaryZh: '精密阻尼数量选择器，加减按钮驱动中央视窗数字呈真实滚筒式上下平滑翻滚，带柔焦上下遮罩。',
    summaryEn: 'Tactile - / + counter featuring a vertical spring-damped drum-rolling digit transition window.',
    tags: ['微交互', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'rollStiffness', labelZh: '滚筒刚度', labelEn: 'Roll Stiffness', type: 'range', defaultValue: 250, min: 140, max: 420, step: 20 },
      { key: 'unitPrice', labelZh: '单品价格', labelEn: 'Unit Price', type: 'range', defaultValue: 24, min: 5, max: 120, step: 1, unit: '$' },
      { key: 'accent', labelZh: '按钮强调色', labelEn: 'Accent', type: 'color', defaultValue: '#007aff' },
    ],
    html: `
      <div class="qr-wrap" id="qrWrap">
        <div class="qr-box">
          <button class="qr-btn" id="qrDec" type="button" aria-label="Decrease">−</button>
          <div class="qr-window tabular" id="qrWin">
            <div class="qr-col"><div class="qr-strip" id="qrTens"></div></div>
            <div class="qr-col"><div class="qr-strip" id="qrOnes"></div></div>
          </div>
          <button class="qr-btn qr-plus" id="qrInc" type="button" aria-label="Increase">+</button>
        </div>
        <div class="qr-sub tabular" id="qrSub">Subtotal · $144.00</div>
      </div>
    `,
    css: `
      .qr-wrap {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 14px;
      }
      .qr-box {
        display: inline-flex;
        align-items: center;
        gap: 16px;
        padding: 12px 16px;
        border-radius: 26px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 18px 42px rgba(0, 0, 0, 0.08);
      }
      [data-theme="dark"] .qr-box {
        box-shadow: 0 22px 48px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.08);
      }
      .qr-btn {
        width: 48px;
        height: 48px;
        border-radius: 16px;
        border: 1px solid var(--line);
        background: var(--card-surface);
        color: var(--ink);
        font-size: 22px;
        font-weight: 600;
        cursor: pointer;
        transition: transform 120ms ease;
      }
      .qr-btn:active { transform: scale(0.93); }
      .qr-plus {
        background: var(--accent);
        border-color: transparent;
        color: #ffffff;
        box-shadow: 0 8px 18px color-mix(in srgb, var(--accent) 30%, transparent);
      }
      .qr-window {
        display: inline-flex;
        height: 54px;
        padding: 0 8px;
        border-radius: 14px;
        background: var(--card-surface);
        overflow: hidden;
        mask-image: linear-gradient(to bottom, transparent, #000 22%, #000 78%, transparent);
        -webkit-mask-image: linear-gradient(to bottom, transparent, #000 22%, #000 78%, transparent);
      }
      .qr-col { width: 26px; height: 54px; overflow: hidden; }
      .qr-strip { display: flex; flex-direction: column; will-change: transform; }
      .qr-cell {
        height: 54px;
        line-height: 54px;
        text-align: center;
        font-size: 34px;
        font-weight: 800;
        letter-spacing: -0.03em;
      }
      .qr-sub { font-size: 12.5px; color: var(--ink-2); font-weight: 600; }
    `,
    js: `
      const wrap = document.getElementById('qrWrap');
      const tensEl = document.getElementById('qrTens');
      const onesEl = document.getElementById('qrOnes');
      const decBtn = document.getElementById('qrDec');
      const incBtn = document.getElementById('qrInc');
      const subEl = document.getElementById('qrSub');

      function fillStrip(el) {
        for (let d = 0; d <= 9; d++) {
          const cell = document.createElement('div');
          cell.className = 'qr-cell';
          cell.textContent = String(d);
          el.appendChild(cell);
        }
      }
      fillStrip(tensEl);
      fillStrip(onesEl);

      const idle = FORMA.createIdleController(wrap, 2300);
      const spT = new FORMA.Spring(0, { stiffness: 250, damping: 24 });
      const spO = new FORMA.Spring(6, { stiffness: 250, damping: 24 });
      let val = 6;

      function setVal(next) {
        val = FORMA.clamp(next, 1, 99);
        const st = Number(FORMA.params.rollStiffness) || 250;
        spT.stiffness = st;
        spO.stiffness = st;
        spT.set(Math.floor(val / 10));
        spO.set(val % 10);
        const unit = Number(FORMA.params.unitPrice) || 24;
        subEl.textContent = 'Subtotal · $' + (val * unit).toFixed(2);
      }

      decBtn.addEventListener('click', () => { idle.markInput(); setVal(val - 1); });
      incBtn.addEventListener('click', () => { idle.markInput(); setVal(val + 1); });
      FORMA.onUpdate(() => setVal(val));
      setVal(6);
      spT.snap(0);
      spO.snap(6);

      const seq = [6, 7, 8, 12, 11, 9, 6];
      let lastIdx = 0;
      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        if (idle.idle) {
          const idx = Math.floor((t + 0.85) / 1.3) % seq.length;
          if (idx !== lastIdx) {
            lastIdx = idx;
            setVal(seq[idx]);
          }
        }
        tensEl.style.transform = 'translate3d(0, ' + (-spT.step(dt) * 54).toFixed(2) + 'px, 0)';
        onesEl.style.transform = 'translate3d(0, ' + (-spO.step(dt) * 54).toFixed(2) + 'px, 0)';
      });
    `,
  },

  // 295. Limited Slot Countdown Bar
  {
    slug: 'motion-flash-deal-bar',
    section: 'motion',
    group: 'finance-ecom',
    titleZh: '限量名额递减进度胶囊',
    titleEn: 'Limited Slot Countdown Bar',
    summaryZh: '限量抢购名额稀缺进度胶囊，剩余席位平滑递减并伴随温润光带扫过与一键锁定名额反馈。',
    summaryEn: 'Scarcity progress pill smoothly decrementing remaining drop slots with subtle shimmer sweep and instant claim feedback.',
    tags: ['微交互', '弹簧动画', '卡片', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'totalSlots', labelZh: '总名额数', labelEn: 'Total Slots', type: 'range', defaultValue: 50, min: 20, max: 100, step: 10 },
      { key: 'pulseSpeed', labelZh: '节奏速率', labelEn: 'Pulse Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.2, step: 0.1, unit: 'x' },
      { key: 'accent', labelZh: '稀缺警示色', labelEn: 'Accent', type: 'color', defaultValue: '#ff9500' },
    ],
    html: `
      <div class="fd-card" id="fdCard">
        <div class="fd-top">
          <div class="fd-badge">
            <span class="fd-dot" id="fdDot"></span>
            <span>FOUNDERS BATCH</span>
          </div>
          <div class="fd-left tabular" id="fdLeft">14 / 50 left</div>
        </div>
        <div class="fd-track">
          <div class="fd-fill" id="fdFill">
            <div class="fd-sheen" id="fdSheen"></div>
          </div>
        </div>
        <div class="fd-foot">
          <span class="fd-timer mono" id="fdTimer">Closes in 04:19</span>
          <button class="fd-btn" id="fdBtn" type="button">Claim Spot</button>
        </div>
      </div>
    `,
    css: `
      .fd-card {
        width: 406px;
        padding: 18px 22px;
        border-radius: 24px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 18px 42px rgba(0, 0, 0, 0.08);
        display: flex;
        flex-direction: column;
        gap: 13px;
      }
      [data-theme="dark"] .fd-card {
        box-shadow: 0 22px 48px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255, 255, 255, 0.07);
      }
      .fd-top, .fd-foot {
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .fd-badge {
        display: inline-flex;
        align-items: center;
        gap: 7px;
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.1em;
        color: var(--ink-2);
      }
      .fd-dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: var(--accent);
        will-change: transform, opacity;
      }
      .fd-left {
        font-size: 13.5px;
        font-weight: 700;
        color: var(--accent);
      }
      .fd-track {
        height: 12px;
        border-radius: 999px;
        background: var(--card-surface);
        overflow: hidden;
        border: 1px solid var(--line);
      }
      .fd-fill {
        position: relative;
        height: 100%;
        width: 72%;
        border-radius: 999px;
        background: linear-gradient(90deg, var(--accent), #ff3b30);
        overflow: hidden;
        will-change: width;
      }
      .fd-sheen {
        position: absolute;
        top: 0;
        bottom: 0;
        width: 60px;
        background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.48), transparent);
        will-change: transform;
      }
      .fd-timer { font-size: 11.5px; color: var(--ink-3); }
      .fd-btn {
        border: 0;
        border-radius: 999px;
        padding: 7px 14px;
        background: var(--ink);
        color: var(--card-bg);
        font-size: 12px;
        font-weight: 700;
        cursor: pointer;
        transition: transform 130ms ease, background 180ms ease;
      }
      .fd-btn:active { transform: scale(0.95); }
      .fd-btn.ok { background: var(--apple-green); color: #ffffff; }
    `,
    js: `
      const card = document.getElementById('fdCard');
      const dot = document.getElementById('fdDot');
      const leftEl = document.getElementById('fdLeft');
      const fillEl = document.getElementById('fdFill');
      const sheenEl = document.getElementById('fdSheen');
      const timerEl = document.getElementById('fdTimer');
      const btn = document.getElementById('fdBtn');

      const idle = FORMA.createIdleController(card, 2600);
      const fillSpring = new FORMA.Spring(0.72, { stiffness: 180, damping: 24 });
      let remaining = 14;
      let lastTick = -1;

      function sync() {
        const total = Math.max(10, Number(FORMA.params.totalSlots) || 50);
        remaining = FORMA.clamp(remaining, 2, total - 1);
        fillSpring.set((total - remaining) / total);
        leftEl.textContent = remaining + ' / ' + total + ' left';
      }

      btn.addEventListener('click', () => {
        idle.markInput();
        const total = Math.max(10, Number(FORMA.params.totalSlots) || 50);
        remaining = remaining <= 3 ? Math.round(total * 0.34) : remaining - 1;
        sync();
        btn.textContent = 'Reserved ✓';
        btn.classList.add('ok');
        setTimeout(() => {
          btn.textContent = 'Claim Spot';
          btn.classList.remove('ok');
        }, 900);
      });

      FORMA.onUpdate(sync);
      sync();

      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        const spd = Number(FORMA.params.pulseSpeed) || 1.0;
        const total = Math.max(10, Number(FORMA.params.totalSlots) || 50);

        if (idle.idle) {
          const tick = Math.floor(t * spd * 0.55);
          if (tick !== lastTick) {
            lastTick = tick;
            remaining = remaining <= 4 ? Math.round(total * 0.36) : remaining - 1;
            sync();
          }
        }

        const f = FORMA.clamp(fillSpring.step(dt), 0.1, 0.98);
        fillEl.style.width = (f * 100).toFixed(2) + '%';

        const sx = ((t * 140 * spd) % 420) - 70;
        sheenEl.style.transform = 'translate3d(' + sx.toFixed(1) + 'px, 0, 0)';

        const pulse = 0.85 + Math.sin(t * 4.2 * spd) * 0.25;
        dot.style.transform = 'scale(' + pulse.toFixed(3) + ')';

        const secLeft = Math.max(0, 259 - Math.floor(t) % 240);
        const mm = String(Math.floor(secLeft / 60)).padStart(2, '0');
        const ss = String(secLeft % 60).padStart(2, '0');
        timerEl.textContent = 'Closes in ' + mm + ':' + ss;
      });
    `,
  },
];
