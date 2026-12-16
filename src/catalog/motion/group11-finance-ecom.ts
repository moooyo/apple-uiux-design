import type { ComponentItem } from '../../engine/types';

export const MOTION_GROUP_11: ComponentItem[] = [
  // 272. Monthly/Annual Billing Card
  {
    slug: 'motion-billing-toggle',
    section: 'motion',
    group: 'finance-ecom',
    titleZh: '月付/年付液态切换价格卡',
    titleEn: 'Monthly/Annual Billing Card',
    summaryZh: '月付/年付液态胶囊平滑切换，驱动等宽数字滚轮在 $39 与 $29 间精准滚动并点亮冰蓝光晕与省钱徽章。',
    summaryEn: 'Liquid monthly/yearly billing switch rolling tabular price digits ($39 <-> $29) with ice-blue savings wash and feature check highlights.',
    tags: ['微交互', '弹簧动画', '卡片', '交互'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'monthlyPrice', labelZh: '月付价格', labelEn: 'Monthly Price', type: 'range', defaultValue: 39, min: 15, max: 99, step: 1, unit: '$' },
      { key: 'discountPct', labelZh: '年付折扣', labelEn: 'Annual Discount', type: 'range', defaultValue: 25, min: 10, max: 50, step: 1, unit: '%' },
      { key: 'accent', labelZh: '主题强调色', labelEn: 'Accent', type: 'color', defaultValue: '#0284c7' },
    ],
    html: `
      <div class="bt-shell" id="btShell">
        <div class="bt-seg" id="btSeg" role="tablist">
          <div class="bt-thumb" id="btThumb"></div>
          <button class="bt-tab" id="btMonthly" type="button">Monthly</button>
          <button class="bt-tab" id="btAnnual" type="button">
            <span>Yearly</span>
            <span class="bt-inline-pct" id="btInlinePct">-25%</span>
          </button>
        </div>
        <div class="bt-card" id="btCard">
          <div class="bt-wash" id="btWash"></div>
          <div class="bt-inner">
            <div class="bt-head">
              <span class="bt-brand mono">FORMA PRO</span>
              <span class="bt-flex mono" id="btFlex">FLEXIBLE</span>
              <span class="bt-save mono" id="btSave">★ SAVE 25%</span>
            </div>
            <div class="bt-price-row">
              <div class="bt-price-wrap tabular">
                <span class="bt-curr">$</span>
                <div class="bt-digits" id="btDigits"></div>
                <div class="bt-unit-col">
                  <span class="bt-strike tabular" id="btStrike">$39</span>
                  <span class="bt-per">/mo</span>
                </div>
              </div>
            </div>
            <div class="bt-note" id="btNote">Billed monthly · Cancel anytime</div>
            <div class="bt-divider"></div>
            <ul class="bt-list" id="btList">
              <li><span class="bt-ck">✓</span><span class="bt-ft">Unlimited production workspaces</span><span class="bt-tag mono">Team</span></li>
              <li><span class="bt-ck">✓</span><span class="bt-ft">Real-time usage &amp; audit telemetry</span><span class="bt-tag mono">Live</span></li>
              <li><span class="bt-ck">✓</span><span class="bt-ft">Priority SLA &amp; dedicated SSO</span><span class="bt-tag mono">99.99%</span></li>
            </ul>
            <button class="bt-cta" id="btCta" type="button">Start Monthly Pro →</button>
          </div>
        </div>
      </div>
    `,
    css: `
      .bt-shell {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 12px;
        width: 312px;
        max-width: 92vw;
      }
      .bt-seg {
        position: relative;
        display: grid;
        grid-template-columns: 1fr 1.24fr;
        padding: 3px;
        border-radius: 999px;
        background: #eef2f6;
        border: 1px solid #e2e8f0;
        width: 214px;
        box-shadow: inset 0 1px 2px rgba(15, 23, 42, 0.04);
      }
      [data-theme="dark"] .bt-seg {
        background: rgba(255, 255, 255, 0.08);
        border-color: rgba(255, 255, 255, 0.12);
      }
      .bt-thumb {
        position: absolute;
        top: 3px;
        left: 3px;
        height: calc(100% - 6px);
        border-radius: 999px;
        background: #ffffff;
        box-shadow: 0 3px 10px rgba(15, 23, 42, 0.10), 0 0 0 0.5px rgba(15, 23, 42, 0.06);
        will-change: transform, width;
      }
      [data-theme="dark"] .bt-thumb {
        background: rgba(255, 255, 255, 0.16);
      }
      .bt-tab {
        position: relative;
        z-index: 2;
        border: 0;
        background: transparent;
        padding: 6px 10px;
        font-size: 11.5px;
        font-weight: 600;
        color: #64748b;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 5px;
        transition: color 180ms ease;
      }
      .bt-tab.active { color: #0f172a; }
      [data-theme="dark"] .bt-tab.active { color: #f8fafc; }
      .bt-inline-pct {
        font-size: 9.5px;
        font-weight: 700;
        padding: 1.5px 5.5px;
        border-radius: 999px;
        background: color-mix(in srgb, var(--accent) 14%, transparent);
        color: var(--accent);
        font-variant-numeric: tabular-nums;
      }
      .bt-card {
        position: relative;
        width: 100%;
        border-radius: 22px;
        background: var(--card-bg, #ffffff);
        border: 1px solid #e2e8f0;
        box-shadow: 0 20px 44px rgba(15, 23, 42, 0.08), 0 2px 8px rgba(15, 23, 42, 0.04);
        overflow: hidden;
        transition: border-color 280ms ease, box-shadow 280ms ease;
      }
      .bt-card.yearly {
        border-color: color-mix(in srgb, var(--accent) 26%, #e2e8f0);
        box-shadow: 0 20px 44px rgba(15, 23, 42, 0.08), 0 4px 16px color-mix(in srgb, var(--accent) 9%, transparent);
      }
      [data-theme="dark"] .bt-card {
        border-color: rgba(255, 255, 255, 0.12);
        box-shadow: 0 24px 52px rgba(0, 0, 0, 0.55);
      }
      .bt-wash {
        position: absolute;
        inset: 0;
        background: radial-gradient(circle at 86% 10%, color-mix(in srgb, var(--accent) 11%, transparent) 0%, color-mix(in srgb, var(--accent) 3%, transparent) 36%, transparent 64%);
        opacity: 0;
        pointer-events: none;
        will-change: opacity;
      }
      .bt-inner {
        position: relative;
        z-index: 2;
        padding: 18px 20px 18px;
        display: flex;
        flex-direction: column;
      }
      .bt-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        height: 22px;
        margin-bottom: 10px;
      }
      .bt-brand {
        font-size: 10.5px;
        font-weight: 700;
        letter-spacing: 0.1em;
        color: #334155;
      }
      [data-theme="dark"] .bt-brand { color: #cbd5e1; }
      .bt-flex {
        font-size: 9px;
        font-weight: 600;
        letter-spacing: 0.12em;
        color: #94a3b8;
        position: absolute;
        right: 20px;
        transition: opacity 200ms ease, transform 220ms ease;
      }
      .bt-card.yearly .bt-flex {
        opacity: 0;
        transform: translateY(-4px);
      }
      .bt-save {
        font-size: 9.5px;
        font-weight: 700;
        letter-spacing: 0.06em;
        padding: 3.5px 9px;
        border-radius: 999px;
        background: color-mix(in srgb, var(--accent) 12%, #ffffff);
        color: var(--accent);
        border: 1px solid color-mix(in srgb, var(--accent) 28%, transparent);
        box-shadow: 0 4px 12px color-mix(in srgb, var(--accent) 14%, transparent);
        will-change: transform, opacity;
      }
      .bt-price-row {
        display: flex;
        align-items: baseline;
      }
      .bt-price-wrap {
        display: inline-flex;
        align-items: flex-start;
        color: var(--ink, #0f172a);
      }
      .bt-curr {
        font-size: 19px;
        font-weight: 700;
        margin-top: 4px;
        margin-right: 1px;
        color: #334155;
      }
      [data-theme="dark"] .bt-curr { color: #cbd5e1; }
      .bt-digits {
        display: inline-flex;
        height: 44px;
        overflow: hidden;
        mask-image: linear-gradient(to bottom, transparent 0%, #000 10%, #000 90%, transparent 100%);
        -webkit-mask-image: linear-gradient(to bottom, transparent 0%, #000 10%, #000 90%, transparent 100%);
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
        font-weight: 800;
        letter-spacing: -0.04em;
        text-align: center;
      }
      .bt-unit-col {
        display: flex;
        flex-direction: column;
        justify-content: flex-end;
        margin-left: 5px;
        margin-top: 9px;
        line-height: 1.1;
      }
      .bt-strike {
        font-size: 10.5px;
        font-weight: 600;
        color: #94a3b8;
        text-decoration: line-through;
        opacity: 0;
        transform: translateY(3px);
        transition: opacity 220ms ease, transform 220ms ease;
      }
      .bt-card.yearly .bt-strike {
        opacity: 1;
        transform: translateY(0);
      }
      .bt-per {
        font-size: 11.5px;
        font-weight: 600;
        color: #64748b;
      }
      .bt-note {
        margin-top: 4px;
        font-size: 11px;
        color: #64748b;
        min-height: 16px;
      }
      .bt-note-hl {
        color: var(--accent);
        font-weight: 700;
      }
      .bt-divider {
        height: 1px;
        background: #f1f5f9;
        margin: 12px 0 11px;
      }
      [data-theme="dark"] .bt-divider { background: rgba(255, 255, 255, 0.08); }
      .bt-list {
        list-style: none;
        margin: 0 0 14px;
        padding: 0;
        display: flex;
        flex-direction: column;
        gap: 7px;
      }
      .bt-list li {
        display: flex;
        align-items: center;
        gap: 7px;
        font-size: 11.5px;
        color: #334155;
      }
      [data-theme="dark"] .bt-list li { color: #cbd5e1; }
      .bt-ck {
        font-size: 11px;
        font-weight: 800;
        color: #64748b;
        transition: color 240ms ease;
      }
      .bt-card.yearly .bt-ck { color: var(--accent); }
      .bt-ft { flex: 1; }
      .bt-tag {
        font-size: 9.5px;
        color: #94a3b8;
        font-weight: 600;
      }
      .bt-cta {
        border: 0;
        border-radius: 999px;
        padding: 10.5px 16px;
        background: #0f172a;
        color: #ffffff;
        font-size: 12px;
        font-weight: 600;
        letter-spacing: 0.01em;
        cursor: pointer;
        box-shadow: 0 8px 20px rgba(15, 23, 42, 0.18);
        transition: transform 140ms cubic-bezier(0.2, 0.8, 0.2, 1), background 180ms ease;
      }
      [data-theme="dark"] .bt-cta {
        background: var(--accent);
      }
      .bt-cta:active { transform: scale(0.97); }
    `,
    js: `
      const shell = document.getElementById('btShell');
      const card = document.getElementById('btCard');
      const wash = document.getElementById('btWash');
      const seg = document.getElementById('btSeg');
      const thumb = document.getElementById('btThumb');
      const btnM = document.getElementById('btMonthly');
      const btnA = document.getElementById('btAnnual');
      const inlinePct = document.getElementById('btInlinePct');
      const saveEl = document.getElementById('btSave');
      const strikeEl = document.getElementById('btStrike');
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
        digitSprings.push(new FORMA.Spring(0, { stiffness: 230, damping: 27 }));
      }

      const idle = FORMA.createIdleController(shell, 2600);
      const thumbSpring = new FORMA.Spring(0, { stiffness: 260, damping: 24 });
      const badgeSpring = new FORMA.Spring(0, { stiffness: 320, damping: 20 });
      let annual = false;
      let lastPhase = 0;

      function computePrice() {
        const m = Math.round(Number(FORMA.params.monthlyPrice) || 39);
        const pct = Math.round(Number(FORMA.params.discountPct) || 25);
        const a = Math.max(1, Math.round(m * (1 - pct / 100)));
        const saveYr = Math.max(0, (m - a) * 12);
        return { m, a, pct, saveYr, active: annual ? a : m };
      }

      function syncTargets(animateBadge) {
        const p = computePrice();
        btnM.classList.toggle('active', !annual);
        btnA.classList.toggle('active', annual);
        card.classList.toggle('yearly', annual);
        thumbSpring.set(annual ? 1 : 0);
        badgeSpring.set(annual ? 1 : 0);
        if (animateBadge && annual) badgeSpring.impulse(3.2);
        inlinePct.textContent = '-' + p.pct + '%';
        saveEl.textContent = '★ SAVE ' + p.pct + '%';
        strikeEl.textContent = '$' + p.m;
        if (annual) {
          noteEl.innerHTML = 'Billed $' + (p.a * 12) + ' annually · <span class="bt-note-hl">Save $' + p.saveYr + '/yr</span>';
        } else {
          noteEl.textContent = 'Billed monthly · Cancel anytime';
        }
        ctaEl.textContent = annual ? 'Start Yearly Pro →' : 'Start Monthly Pro →';
        const s = String(p.active).padStart(2, '0');
        digitSprings[0].set(Number(s[0]));
        digitSprings[1].set(Number(s[1]));
      }

      btnM.addEventListener('click', () => { annual = false; idle.markInput(); syncTargets(true); });
      btnA.addEventListener('click', () => { annual = true; idle.markInput(); syncTargets(true); });
      let downX = 0;
      let downY = 0;
      card.addEventListener('pointerdown', (e) => { downX = e.clientX; downY = e.clientY; });
      card.addEventListener('click', (e) => {
        if (e.target === ctaEl || ctaEl.contains(e.target)) return;
        if (Math.hypot(e.clientX - downX, e.clientY - downY) > 10) return;
        annual = !annual;
        idle.markInput();
        syncTargets(true);
      });
      ctaEl.addEventListener('click', () => {
        ctaEl.textContent = annual ? 'Yearly Pro Activated ✓' : 'Monthly Pro Activated ✓';
        idle.markInput();
        setTimeout(() => { ctaEl.textContent = annual ? 'Start Yearly Pro →' : 'Start Monthly Pro →'; }, 1300);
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
          const cyc = t % 4.8;
          const phase = cyc >= 0.65 && cyc < 3.65 ? 1 : 0;
          if (phase !== lastPhase) {
            lastPhase = phase;
            annual = phase === 1;
            syncTargets(true);
          }
        }

        const tv = FORMA.clamp(thumbSpring.step(dt), -0.05, 1.05);
        const mW = btnM.offsetWidth || 92;
        const aW = btnA.offsetWidth || 114;
        const w = FORMA.lerp(mW, aW, FORMA.clamp(tv, 0, 1));
        const x = tv * mW;
        thumb.style.width = w.toFixed(2) + 'px';
        thumb.style.transform = 'translate3d(' + x.toFixed(2) + 'px, 0, 0)';

        const bs = badgeSpring.step(dt);
        const bc = FORMA.clamp(bs, 0, 1.25);
        saveEl.style.opacity = FORMA.clamp(bs, 0, 1).toFixed(3);
        saveEl.style.transform = 'scale(' + (0.76 + bc * 0.24).toFixed(3) + ')';
        wash.style.opacity = FORMA.clamp(bs, 0, 1).toFixed(3);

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
    summaryZh: '磁吸档位刻度标尺与悬浮黑色读数气泡实时联动算费，拖拽或滑动时动态更新请求量、阶梯折扣与月付总额。',
    summaryEn: 'Interactive API & compute quota ruler with floating dark callout pill, magnetic tier detents, live unit rate, and volume discounts.',
    tags: ['微交互', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'unitRate', labelZh: '费率系数', labelEn: 'Rate Multiplier', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1, unit: 'x' },
      { key: 'magnetism', labelZh: '磁吸强度', labelEn: 'Magnetism', type: 'range', defaultValue: 0.78, min: 0.2, max: 1.0, step: 0.05 },
      { key: 'accent', labelZh: '轨道高光', labelEn: 'Accent', type: 'color', defaultValue: '#0284c7' },
    ],
    html: `
      <div class="qs-card" id="qsCard">
        <div class="qs-head">
          <div class="qs-left">
            <div class="qs-kicker mono">API &amp; COMPUTE QUOTA ESTIMATOR</div>
            <div class="qs-val-line">
              <span class="qs-quota tabular" id="qsQuota">70K</span>
              <span class="qs-unit mono">REQ / MO</span>
            </div>
          </div>
          <div class="qs-right">
            <div class="qs-badge mono" id="qsTier">• STARTER TIER</div>
            <div class="qs-cost tabular">
              <span class="qs-cost-val" id="qsCost">$65</span><span class="qs-cost-sub">/mo</span>
            </div>
          </div>
        </div>
        <div class="qs-ruler-area">
          <div class="qs-tip mono" id="qsTip">70K</div>
          <div class="qs-ticks" id="qsTicks"></div>
          <div class="qs-rail-wrap" id="qsRail">
            <div class="qs-track">
              <div class="qs-fill" id="qsFill"></div>
            </div>
            <div class="qs-thumb" id="qsThumb"><span class="qs-thumb-dot"></span></div>
          </div>
        </div>
        <div class="qs-stops-row" id="qsLabels">
          <div class="qs-stop" data-i="0"><span>Starter</span><em class="mono">50K</em></div>
          <div class="qs-stop" data-i="1"><span>Growth</span><em class="mono">250K</em></div>
          <div class="qs-stop" data-i="2"><span>Scale</span><em class="mono">1M</em></div>
          <div class="qs-stop" data-i="3"><span>Enterprise</span><em class="mono">3.5M</em></div>
        </div>
        <div class="qs-foot mono">
          <span id="qsEff">EFFECTIVE RATE  $0.93 / 1K REQ</span>
          <span><em class="qs-vol" id="qsVol">BASELINE RATE</em> · ZERO LOCK-IN</span>
        </div>
      </div>
    `,
    css: `
      .qs-card {
        width: 468px;
        max-width: 93vw;
        padding: 20px 24px 16px;
        border-radius: 24px;
        background: var(--card-bg, #ffffff);
        border: 1px solid #e2e8f0;
        box-shadow: 0 22px 48px rgba(15, 23, 42, 0.08), 0 2px 8px rgba(15, 23, 42, 0.03);
      }
      [data-theme="dark"] .qs-card {
        border-color: rgba(255, 255, 255, 0.12);
        box-shadow: 0 24px 52px rgba(0, 0, 0, 0.55);
      }
      .qs-head {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        margin-bottom: 18px;
      }
      .qs-kicker {
        font-size: 9px;
        font-weight: 700;
        letter-spacing: 0.12em;
        color: #94a3b8;
        margin-bottom: 6px;
      }
      .qs-val-line {
        display: flex;
        align-items: baseline;
        gap: 6px;
      }
      .qs-quota {
        font-size: 30px;
        font-weight: 800;
        letter-spacing: -0.035em;
        color: var(--ink, #0f172a);
        line-height: 1;
      }
      .qs-unit {
        font-size: 9.5px;
        font-weight: 600;
        letter-spacing: 0.08em;
        color: #94a3b8;
      }
      .qs-right {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: 5px;
      }
      .qs-badge {
        font-size: 9px;
        font-weight: 700;
        letter-spacing: 0.08em;
        padding: 3px 9px;
        border-radius: 999px;
        background: color-mix(in srgb, var(--accent) 12%, #ffffff);
        color: var(--accent);
        border: 1px solid color-mix(in srgb, var(--accent) 26%, transparent);
      }
      .qs-cost-val {
        font-size: 27px;
        font-weight: 800;
        letter-spacing: -0.03em;
        color: var(--ink, #0f172a);
        line-height: 1;
      }
      .qs-cost-sub {
        font-size: 11px;
        font-weight: 600;
        color: #94a3b8;
        margin-left: 2px;
      }
      .qs-ruler-area {
        position: relative;
        padding-top: 28px;
      }
      .qs-tip {
        position: absolute;
        top: 0;
        left: 0;
        padding: 3.5px 9px;
        border-radius: 7px;
        background: #0f172a;
        color: #ffffff;
        font-size: 10px;
        font-weight: 700;
        letter-spacing: 0.04em;
        white-space: nowrap;
        pointer-events: none;
        box-shadow: 0 6px 14px rgba(15, 23, 42, 0.22);
        will-change: transform;
      }
      .qs-tip::after {
        content: "";
        position: absolute;
        left: 50%;
        bottom: -4px;
        width: 8px;
        height: 8px;
        background: #0f172a;
        transform: translateX(-50%) rotate(45deg);
        border-radius: 1px;
      }
      .qs-ticks {
        position: absolute;
        left: 0;
        right: 0;
        top: 30px;
        height: 14px;
        display: flex;
        justify-content: space-between;
        align-items: flex-end;
        pointer-events: none;
      }
      .qs-tick {
        width: 1px;
        height: 6px;
        background: #cbd5e1;
        border-radius: 1px;
      }
      .qs-tick.major {
        height: 11px;
        background: #94a3b8;
      }
      [data-theme="dark"] .qs-tick { background: rgba(255, 255, 255, 0.16); }
      [data-theme="dark"] .qs-tick.major { background: rgba(255, 255, 255, 0.34); }
      .qs-rail-wrap {
        position: relative;
        height: 30px;
        margin-top: 10px;
        display: flex;
        align-items: center;
        cursor: ew-resize;
        touch-action: none;
      }
      .qs-track {
        position: relative;
        width: 100%;
        height: 6px;
        border-radius: 999px;
        background: #e2e8f0;
        overflow: hidden;
      }
      [data-theme="dark"] .qs-track { background: rgba(255, 255, 255, 0.12); }
      .qs-fill {
        height: 100%;
        width: 12%;
        border-radius: 999px;
        background: linear-gradient(90deg, #38bdf8, var(--accent));
        will-change: width;
      }
      .qs-thumb {
        position: absolute;
        top: 50%;
        left: 0;
        width: 20px;
        height: 20px;
        border-radius: 50%;
        background: #ffffff;
        border: 2.5px solid var(--accent);
        box-shadow: 0 0 0 4px color-mix(in srgb, var(--accent) 16%, transparent), 0 4px 12px rgba(15, 23, 42, 0.18);
        display: flex;
        align-items: center;
        justify-content: center;
        will-change: transform;
      }
      .qs-thumb-dot {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: var(--accent);
      }
      .qs-stops-row {
        display: flex;
        justify-content: space-between;
        margin-top: 4px;
        margin-bottom: 14px;
      }
      .qs-stop {
        display: flex;
        flex-direction: column;
        gap: 1px;
        font-size: 10.5px;
        font-weight: 600;
        color: #94a3b8;
        cursor: pointer;
        transition: color 180ms ease;
      }
      .qs-stop:nth-child(2), .qs-stop:nth-child(3) { text-align: center; }
      .qs-stop:last-child { text-align: right; }
      .qs-stop em {
        font-style: normal;
        font-size: 9px;
        font-weight: 600;
        color: #cbd5e1;
      }
      .qs-stop.active { color: var(--ink, #0f172a); }
      .qs-stop.active em { color: var(--accent); }
      .qs-foot {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding-top: 11px;
        border-top: 1px solid #f1f5f9;
        font-size: 8.5px;
        font-weight: 700;
        letter-spacing: 0.08em;
        color: #94a3b8;
      }
      [data-theme="dark"] .qs-foot { border-top-color: rgba(255, 255, 255, 0.08); }
      .qs-vol {
        font-style: normal;
        color: var(--accent);
      }
    `,
    js: `
      const card = document.getElementById('qsCard');
      const rail = document.getElementById('qsRail');
      const fillEl = document.getElementById('qsFill');
      const thumbEl = document.getElementById('qsThumb');
      const tipEl = document.getElementById('qsTip');
      const ticksEl = document.getElementById('qsTicks');
      const quotaEl = document.getElementById('qsQuota');
      const tierEl = document.getElementById('qsTier');
      const costEl = document.getElementById('qsCost');
      const effEl = document.getElementById('qsEff');
      const volEl = document.getElementById('qsVol');
      const stopNodes = Array.from(card.querySelectorAll('.qs-stop'));

      for (let i = 0; i <= 36; i++) {
        const tk = document.createElement('div');
        tk.className = 'qs-tick' + (i % 12 === 0 ? ' major' : '');
        ticksEl.appendChild(tk);
      }

      const stops = [0, 0.333, 0.667, 1];
      const waypoints = [0.06, 0.333, 0.345, 0.70, 0.94];
      const tiers = [
        { name: 'STARTER TIER', vol: 'BASELINE RATE', reqK: 50, price: 49 },
        { name: 'GROWTH TIER', vol: 'VOLUME -19%', reqK: 250, price: 149 },
        { name: 'SCALE TIER', vol: 'VOLUME -35%', reqK: 1000, price: 419 },
        { name: 'ENTERPRISE TIER', vol: 'CUSTOM SLA -52%', reqK: 3800, price: 1065 }
      ];

      function fmtReq(reqK) {
        if (reqK >= 1000) {
          const m = reqK / 1000;
          return m >= 3 ? m.toFixed(1) + 'M' : m.toFixed(2) + 'M';
        }
        return Math.round(reqK / 5) * 5 + 'K';
      }

      function fmtMoney(v) {
        return '$' + Math.round(v).toLocaleString('en-US');
      }

      const idle = FORMA.createIdleController(card, 2400);
      const pos = new FORMA.Spring(0.06, { stiffness: 180, damping: 24 });
      const costSpring = new FORMA.Spring(65, { stiffness: 190, damping: 23 });
      const pressSpring = new FORMA.Spring(1, { stiffness: 420, damping: 24 });
      let dragging = false;

      function setFromClientX(clientX) {
        const r = rail.getBoundingClientRect();
        const raw = FORMA.clamp((clientX - r.left) / (r.width || 1), 0, 1);
        const mag = Number(FORMA.params.magnetism) || 0.78;
        pos.set(FORMA.magneticSnap(raw, stops, 0.065, mag));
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
      };
      rail.addEventListener('pointerup', endDrag);
      rail.addEventListener('pointercancel', endDrag);

      stopNodes.forEach((node, idx) => {
        node.addEventListener('click', () => {
          idle.markInput();
          pos.set(stops[idx]);
        });
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        if (idle.idle && !dragging) {
          const cyc = t % 5.2;
          let target = waypoints[0];
          if (cyc < 0.85) target = 0.06;
          else if (cyc < 1.85) target = 0.333;
          else if (cyc < 2.55) target = 0.345;
          else if (cyc < 3.65) target = 0.705;
          else target = 0.94;
          pos.set(target);
        }

        const v = FORMA.clamp(pos.step(dt), 0, 1);
        const ps = pressSpring.step(dt);
        const segF = v * 3;
        const i0 = Math.min(2, Math.floor(segF));
        const frac = segF - i0;
        const reqK = FORMA.lerp(tiers[i0].reqK, tiers[i0 + 1].reqK, frac);
        const mult = Number(FORMA.params.unitRate) || 1.0;
        const rawPrice = FORMA.lerp(tiers[i0].price, tiers[i0 + 1].price, frac) * mult;
        costSpring.set(rawPrice);
        const dispCost = costSpring.step(dt);
        const tierIdx = FORMA.clamp(Math.round(v * 3), 0, 3);

        const rw = rail.clientWidth || 420;
        const x = v * rw;
        fillEl.style.width = (v * 100).toFixed(2) + '%';
        thumbEl.style.transform = 'translate3d(' + (x - 10).toFixed(2) + 'px, -50%, 0) scale(' + ps.toFixed(3) + ')';

        const qStr = fmtReq(reqK);
        tipEl.textContent = qStr;
        const tw = tipEl.offsetWidth || 40;
        const tx = FORMA.clamp(x - tw * 0.5, 0, Math.max(0, rw - tw));
        tipEl.style.transform = 'translate3d(' + tx.toFixed(2) + 'px, 0, 0)';

        quotaEl.textContent = qStr;
        tierEl.textContent = '• ' + tiers[tierIdx].name;
        costEl.textContent = fmtMoney(dispCost);
        const perK = dispCost / Math.max(1, reqK);
        effEl.textContent = 'EFFECTIVE RATE  $' + perK.toFixed(2) + ' / 1K REQ';
        volEl.textContent = tiers[tierIdx].vol;

        for (let i = 0; i < stopNodes.length; i++) {
          stopNodes[i].classList.toggle('active', i === tierIdx);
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
    summaryZh: '暗黑曜石光学核验印章，先以精密刻度圆环扫描至 100%，随后爆发双层光学涟漪并绘出确认对勾与金额回执胶囊。',
    summaryEn: 'Obsidian optical verification dial scanning 0-100%, bursting concentric luminous shockwave rings, drawing a crisp check, and revealing a confirmed receipt pill.',
    tags: ['微交互', '暗黑质感', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'rippleSpeed', labelZh: '涟漪速度', labelEn: 'Ripple Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1, unit: 'x' },
      { key: 'ringCount', labelZh: '涟漪层数', labelEn: 'Ripple Rings', type: 'range', defaultValue: 3, min: 2, max: 5, step: 1 },
      { key: 'accent', labelZh: '核验光色', labelEn: 'Seal Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="ps-wrap" id="psWrap">
        <div class="ps-seal-zone">
          <canvas class="ps-canvas" id="psCanvas"></canvas>
          <div class="ps-center">
            <svg class="ps-svg" id="psSvg" viewBox="0 0 56 56" width="56" height="56" fill="none">
              <path id="psCheck" d="M15.5 29.2L24.2 37.8L41.2 19.6" stroke="#ffffff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
        </div>
        <div class="ps-pill mono" id="psPill">
          <span class="ps-dot"></span>
          <span class="ps-amt tabular">$249.00</span>
          <span class="ps-sep"></span>
          <span class="ps-lbl">CONFIRMED</span>
        </div>
      </div>
    `,
    css: `
      .ps-wrap {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 14px;
        cursor: pointer;
        user-select: none;
      }
      .ps-seal-zone {
        position: relative;
        width: 264px;
        height: 264px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .ps-canvas {
        position: absolute;
        inset: 0;
        width: 264px;
        height: 264px;
        pointer-events: none;
      }
      .ps-center {
        position: relative;
        z-index: 2;
        width: 120px;
        height: 120px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .ps-pct {
        position: absolute;
        font-size: 13px;
        font-weight: 600;
        letter-spacing: 0.08em;
        color: #cbd5e1;
        will-change: opacity, transform;
      }
      .ps-svg {
        position: relative;
        filter: drop-shadow(0 0 10px color-mix(in srgb, var(--accent) 75%, transparent));
        will-change: opacity, transform;
      }
      .ps-pill {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 6px 14px;
        border-radius: 999px;
        background: rgba(10, 16, 28, 0.88);
        border: 1px solid color-mix(in srgb, var(--accent) 36%, rgba(255, 255, 255, 0.1));
        box-shadow: 0 10px 28px rgba(0, 0, 0, 0.45), 0 0 18px color-mix(in srgb, var(--accent) 18%, transparent);
        font-size: 10px;
        letter-spacing: 0.1em;
        color: #94a3b8;
        will-change: opacity, transform;
      }
      .ps-dot {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: var(--accent);
        box-shadow: 0 0 8px var(--accent);
      }
      .ps-amt {
        color: #f8fafc;
        font-weight: 700;
        font-size: 10.5px;
        letter-spacing: 0.04em;
      }
      .ps-sep {
        width: 1px;
        height: 10px;
        background: rgba(148, 163, 184, 0.25);
      }
      .ps-lbl {
        color: #cbd5e1;
        font-weight: 600;
      }
    `,
    js: `
      const wrap = document.getElementById('psWrap');
      const canvas = document.getElementById('psCanvas');
      const ctx = canvas.getContext('2d');
      const svgEl = document.getElementById('psSvg');
      const checkPath = document.getElementById('psCheck');
      const pillEl = document.getElementById('psPill');

      const S = 264;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = S * dpr;
      canvas.height = S * dpr;
      ctx.scale(dpr, dpr);

      const pathLen = 46;
      checkPath.style.strokeDasharray = String(pathLen);

      let manualClock = -1;

      wrap.addEventListener('click', () => {
        manualClock = 1.05;
      });

      function hexToRgb(hex) {
        const c = (hex || '#38bdf8').replace('#', '');
        const n = parseInt(c.length === 3 ? c.split('').map((x) => x + x).join('') : c, 16);
        if (Number.isNaN(n)) return [56, 189, 248];
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      FORMA.createLoop(({ dt, elapsed }) => {
        const spd = Number(FORMA.params.rippleSpeed) || 1.0;
        const rings = Math.max(2, Math.round(Number(FORMA.params.ringCount) || 3));
        const rgb = hexToRgb(String(FORMA.params.accent || '#38bdf8'));
        const rgba = (a) => 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',' + a.toFixed(3) + ')';

        let localT;
        if (manualClock >= 0) {
          manualClock += dt * spd;
          if (manualClock >= 4.8) manualClock = -1;
          localT = manualClock >= 0 ? manualClock : ((elapsed * spd) % 4.8);
        } else {
          localT = (Math.max(0, elapsed) * spd) % 4.8;
        }

        const scanDone = localT >= 0.96;
        const scanP = FORMA.clamp(localT / 0.96, 0, 1);
        const postT = Math.max(0, localT - 0.96);

        const checkP = scanDone ? FORMA.clamp((postT - 0.02) / 0.42, 0, 1) : 0;
        const easeCheck = 1 - Math.pow(1 - checkP, 3);
        const pillP = scanDone ? FORMA.clamp((postT - 0.14) / 0.45, 0, 1) : 0;
        const easePill = 1 - Math.pow(1 - pillP, 3);

        svgEl.style.opacity = scanDone ? '1' : '0';
        const cScale = scanDone ? (0.94 + 0.12 * easeCheck + Math.exp(-postT * 5.2) * 0.12) : 0.82;
        svgEl.style.transform = 'scale(' + cScale.toFixed(3) + ')';
        checkPath.style.strokeDashoffset = (pathLen * (1 - easeCheck)).toFixed(2);

        pillEl.style.opacity = easePill.toFixed(3);
        pillEl.style.transform = 'translate3d(0, ' + ((1 - easePill) * 8).toFixed(2) + 'px, 0)';

        ctx.clearRect(0, 0, S, S);
        const cx = S * 0.5;
        const cy = S * 0.5;
        const rBase = 64;

        const flashBoost = scanDone ? Math.exp(-postT * 2.0) * 0.52 : 0;
        const halo = ctx.createRadialGradient(cx, cy, 18, cx, cy, 130);
        halo.addColorStop(0, rgba(0.24 + flashBoost));
        halo.addColorStop(0.52, rgba(0.09 + flashBoost * 0.5));
        halo.addColorStop(1, rgba(0));
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(cx, cy, 130, 0, Math.PI * 2);
        ctx.fill();

        const discGrad = ctx.createRadialGradient(cx - 12, cy - 16, 4, cx, cy, rBase);
        discGrad.addColorStop(0, 'rgba(38, 60, 96, 0.62)');
        discGrad.addColorStop(0.75, 'rgba(12, 20, 36, 0.90)');
        discGrad.addColorStop(1, 'rgba(6, 10, 18, 0.96)');
        ctx.fillStyle = discGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, rBase, 0, Math.PI * 2);
        ctx.fill();

        // Inner mechanical dial bezel ring
        ctx.beginPath();
        ctx.arc(cx, cy, rBase - 14, 0, Math.PI * 2);
        ctx.strokeStyle = scanDone ? rgba(0.32 + flashBoost * 0.45) : 'rgba(148, 163, 184, 0.16)';
        ctx.lineWidth = 1.1;
        ctx.stroke();

        const tickCount = 56;
        for (let i = 0; i < tickCount; i++) {
          const ang = (i / tickCount) * Math.PI * 2 - Math.PI * 0.5;
          const activeTick = scanDone || (i / tickCount) <= scanP;
          const len = i % 4 === 0 ? 7.5 : 4.2;
          const r1 = rBase - 12.5;
          const r2 = r1 + len;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
          ctx.lineTo(cx + Math.cos(ang) * r2, cy + Math.sin(ang) * r2);
          ctx.strokeStyle = activeTick ? rgba(scanDone ? 0.56 + flashBoost * 0.35 : 0.72) : 'rgba(148, 163, 184, 0.16)';
          ctx.lineWidth = i % 4 === 0 ? 1.35 : 0.95;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(cx, cy, rBase, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.24)';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        if (!scanDone) {
          // Orbiting luminous optical scanner bead inside the dial
          const orbitAng = scanP * Math.PI * 3.2 - Math.PI * 0.8;
          const orbitR = 24 * (1 - scanP * 0.35);
          const bx = cx + Math.cos(orbitAng) * orbitR;
          const by = cy + Math.sin(orbitAng) * orbitR;
          const beadHalo = ctx.createRadialGradient(bx, by, 1, bx, by, 18);
          beadHalo.addColorStop(0, 'rgba(240, 249, 255, 0.95)');
          beadHalo.addColorStop(0.35, rgba(0.65));
          beadHalo.addColorStop(1, rgba(0));
          ctx.fillStyle = beadHalo;
          ctx.beginPath();
          ctx.arc(bx, by, 18, 0, Math.PI * 2);
          ctx.fill();

          ctx.beginPath();
          ctx.arc(cx, cy, orbitR, orbitAng - 1.15, orbitAng);
          ctx.strokeStyle = rgba(0.45);
          ctx.lineWidth = 1.5;
          ctx.lineCap = 'round';
          ctx.stroke();
        }

        ctx.save();
        ctx.shadowColor = rgba(0.98);
        ctx.shadowBlur = scanDone ? (22 + flashBoost * 42) : 14;
        ctx.beginPath();
        const endAng = -Math.PI * 0.5 + (scanDone ? Math.PI * 2 : scanP * Math.PI * 2);
        ctx.arc(cx, cy, rBase, -Math.PI * 0.5, endAng);
        ctx.strokeStyle = scanDone ? 'rgba(240, 249, 255, ' + Math.min(1, 0.90 + flashBoost).toFixed(3) + ')' : rgba(0.95);
        ctx.lineWidth = scanDone ? (2.8 + flashBoost * 3.6) : 2.5;
        ctx.lineCap = 'round';
        ctx.stroke();
        ctx.restore();

        if (scanDone) {
          for (let i = 0; i < rings; i++) {
            const delay = i * 0.24;
            const rp = (postT - delay) / 1.85;
            if (rp > 0 && rp < 1.12) {
              const ep = 1 - Math.pow(1 - Math.min(1, rp), 2.0);
              const rr = rBase + 7 + ep * 58;
              const alpha = Math.max(0, Math.sin(Math.min(1, rp) * Math.PI) * (i === 0 ? 0.98 : 0.78));
              ctx.save();
              ctx.shadowColor = rgba(Math.min(1, alpha * 1.1));
              ctx.shadowBlur = 18;
              ctx.beginPath();
              ctx.arc(cx, cy, rr, 0, Math.PI * 2);
              ctx.strokeStyle = i === 0 ? 'rgba(224, 242, 254, ' + alpha.toFixed(3) + ')' : rgba(alpha);
              ctx.lineWidth = (2.8 - i * 0.35) * (1 - rp * 0.3);
              ctx.stroke();
              ctx.restore();
            }
          }
          const breath = 0.5 + 0.5 * Math.sin(postT * 2.2);
          ctx.beginPath();
          ctx.arc(cx, cy, rBase + 22 + breath * 3, 0, Math.PI * 2);
          ctx.strokeStyle = rgba(0.22 + breath * 0.12);
          ctx.lineWidth = 1.25;
          ctx.stroke();
        }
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
    summaryZh: '三颗按配额面积比例缩放的通透磨砂玻璃气泡，选中时以冰蓝折光高光膨胀并牵引底部参数胶囊丝滑对齐。',
    summaryEn: 'Three proportional pearlescent glass bubbles (Free 12, Pro 108, Studio ∞) inflating with sky-blue caustic glow and gliding a stemmed spec pill underneath.',
    tags: ['微交互', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'floatAmp', labelZh: '悬浮振幅', labelEn: 'Float Amplitude', type: 'range', defaultValue: 4.5, min: 1, max: 10, step: 0.5, unit: 'px' },
      { key: 'scaleGap', labelZh: '选中放大', labelEn: 'Active Pop', type: 'range', defaultValue: 1.12, min: 1.04, max: 1.2, step: 0.01, unit: 'x' },
      { key: 'accent', labelZh: '气泡主色', labelEn: 'Accent', type: 'color', defaultValue: '#0284c7' },
    ],
    html: `
      <div class="tb-wrap" id="tbWrap">
        <div class="tb-stage" id="tbStage">
          <div class="tb-axis"></div>
          <div class="tb-bubbles" id="tbBubbles">
            <button class="tb-bub tb-b0" data-idx="0" type="button">
              <span class="tb-tier mono">FREE</span>
              <span class="tb-num tabular">12</span>
              <span class="tb-sub mono">PROJECTS</span>
              <span class="tb-anchor"></span>
            </button>
            <button class="tb-bub tb-b1" data-idx="1" type="button">
              <span class="tb-tier mono">PRO</span>
              <span class="tb-num tabular">108</span>
              <span class="tb-sub mono">PROJECTS</span>
              <span class="tb-anchor"></span>
            </button>
            <button class="tb-bub tb-b2" data-idx="2" type="button">
              <span class="tb-tier mono">STUDIO</span>
              <span class="tb-num tabular">∞</span>
              <span class="tb-sub mono">UNLIMITED</span>
              <span class="tb-anchor"></span>
            </button>
          </div>
        </div>
        <div class="tb-callout-track">
          <div class="tb-stem" id="tbStem"></div>
          <div class="tb-pill" id="tbPill">
            <span class="tb-price mono" id="tbPrice">$0 /mo</span>
            <span class="tb-desc" id="tbDesc">2 GB Cloud · Community Support</span>
          </div>
        </div>
      </div>
    `,
    css: `
      .tb-wrap {
        width: 472px;
        max-width: 94vw;
        display: flex;
        flex-direction: column;
        align-items: center;
      }
      .tb-stage {
        position: relative;
        width: 100%;
        height: 176px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .tb-axis {
        position: absolute;
        left: 28px;
        right: 28px;
        top: 50%;
        height: 1px;
        background: linear-gradient(90deg, transparent, #e2e8f0 16%, #e2e8f0 84%, transparent);
        pointer-events: none;
      }
      [data-theme="dark"] .tb-axis {
        background: linear-gradient(90deg, transparent, rgba(255,255,255,0.12) 16%, rgba(255,255,255,0.12) 84%, transparent);
      }
      .tb-bubbles {
        position: relative;
        z-index: 2;
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0 22px;
      }
      .tb-bub {
        position: relative;
        border-radius: 50%;
        border: 1.5px solid #e2e8f0;
        background: radial-gradient(circle at 34% 24%, #ffffff 0%, #f8fafc 58%, #f1f5f9 100%);
        box-shadow: 0 12px 28px rgba(15, 23, 42, 0.06), inset 0 2px 4px rgba(255, 255, 255, 0.9);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 2px;
        cursor: pointer;
        color: #0f172a;
        will-change: transform;
        transition: border-color 240ms ease, box-shadow 240ms ease, background 240ms ease;
      }
      [data-theme="dark"] .tb-bub {
        border-color: rgba(255, 255, 255, 0.14);
        background: radial-gradient(circle at 34% 24%, rgba(255, 255, 255, 0.14), rgba(255, 255, 255, 0.04));
        color: #f8fafc;
      }
      .tb-bub:hover:not(.active) {
        border-color: color-mix(in srgb, var(--accent) 42%, #cbd5e1);
        box-shadow: 0 14px 30px rgba(15, 23, 42, 0.09), inset 0 2px 5px rgba(255, 255, 255, 0.96);
      }
      [data-theme="dark"] .tb-bub:hover:not(.active) {
        border-color: color-mix(in srgb, var(--accent) 48%, rgba(255, 255, 255, 0.24));
        background: radial-gradient(circle at 34% 24%, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.06));
      }
      .tb-b0 { width: 96px; height: 96px; }
      .tb-b1 { width: 122px; height: 122px; }
      .tb-b2 { width: 142px; height: 142px; }
      .tb-bub.active {
        border-color: color-mix(in srgb, var(--accent) 72%, #7dd3fc);
        background: radial-gradient(circle at 50% 82%, color-mix(in srgb, var(--accent) 26%, #ffffff) 0%, color-mix(in srgb, var(--accent) 8%, #ffffff) 48%, #ffffff 100%);
        box-shadow: 0 16px 36px color-mix(in srgb, var(--accent) 24%, transparent), inset 0 -10px 22px color-mix(in srgb, var(--accent) 18%, transparent), inset 0 2px 6px rgba(255, 255, 255, 0.95);
      }
      .tb-tier {
        font-size: 8.5px;
        font-weight: 700;
        letter-spacing: 0.14em;
        color: #94a3b8;
        transition: color 220ms ease;
      }
      .tb-bub.active .tb-tier { color: var(--accent); }
      .tb-num {
        font-size: 24px;
        font-weight: 800;
        letter-spacing: -0.04em;
        line-height: 1.05;
      }
      .tb-b1 .tb-num { font-size: 28px; }
      .tb-b2 .tb-num { font-size: 34px; line-height: 0.92; }
      .tb-sub {
        font-size: 7.5px;
        font-weight: 600;
        letter-spacing: 0.1em;
        color: #94a3b8;
      }
      .tb-anchor {
        position: absolute;
        bottom: 9px;
        width: 5px;
        height: 5px;
        border-radius: 50%;
        background: #cbd5e1;
        transition: background 220ms ease, box-shadow 220ms ease, transform 220ms ease;
      }
      .tb-bub.active .tb-anchor {
        background: var(--accent);
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 22%, transparent);
        transform: scale(1.15);
      }
      .tb-callout-track {
        position: relative;
        width: 100%;
        height: 68px;
      }
      .tb-stem {
        position: absolute;
        top: -8px;
        left: 0;
        width: 1.5px;
        height: 36px;
        background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 75%, transparent), color-mix(in srgb, var(--accent) 22%, transparent));
        pointer-events: none;
        will-change: transform;
      }
      .tb-pill {
        position: absolute;
        top: 28px;
        left: 0;
        display: inline-flex;
        align-items: center;
        gap: 9px;
        padding: 6px 14px 6px 7px;
        border-radius: 999px;
        background: var(--card-bg, #ffffff);
        border: 1px solid #e2e8f0;
        box-shadow: 0 12px 28px rgba(15, 23, 42, 0.08);
        white-space: nowrap;
        will-change: transform;
      }
      [data-theme="dark"] .tb-pill {
        border-color: rgba(255, 255, 255, 0.12);
      }
      .tb-price {
        font-size: 10px;
        font-weight: 700;
        padding: 3px 8px;
        border-radius: 999px;
        background: color-mix(in srgb, var(--accent) 13%, #ffffff);
        color: var(--accent);
      }
      .tb-desc {
        font-size: 11px;
        font-weight: 500;
        color: #475569;
      }
      [data-theme="dark"] .tb-desc { color: #cbd5e1; }
    `,
    js: `
      const wrap = document.getElementById('tbWrap');
      const stemEl = document.getElementById('tbStem');
      const pillEl = document.getElementById('tbPill');
      const priceEl = document.getElementById('tbPrice');
      const descEl = document.getElementById('tbDesc');
      const btns = Array.from(wrap.querySelectorAll('.tb-bub'));
      const specs = [
        { price: '$0 /mo', desc: '2 GB Cloud · Community Support' },
        { price: '$29 /mo', desc: 'Priority GPU · Live Audit · 99.9% SLA' },
        { price: '$99 /mo', desc: 'Dedicated Cluster · Custom SSO' }
      ];

      const idle = FORMA.createIdleController(wrap, 2400);
      const springs = btns.map((_, i) => new FORMA.Spring(i === 1 ? 1.12 : 0.94, { stiffness: 230, damping: 19 }));
      const hoverSprings = btns.map(() => new FORMA.Spring(0, { stiffness: 260, damping: 22 }));
      const stemX = new FORMA.Spring(232, { stiffness: 220, damping: 24 });
      let activeIdx = 1;
      let lastCycle = 1;

      function getBubbleCenterX(idx) {
        const wr = wrap.getBoundingClientRect();
        const br = btns[idx].getBoundingClientRect();
        if (!wr.width || !br.width) return [70, 232, 380][idx];
        return (br.left + br.width * 0.5) - wr.left;
      }

      function select(idx, impulse) {
        activeIdx = idx;
        const pop = Number(FORMA.params.scaleGap) || 1.12;
        btns.forEach((b, i) => {
          b.classList.toggle('active', i === idx);
          springs[i].set(i === idx ? pop : 0.94);
          if (impulse && i === idx) springs[i].impulse(1.6);
        });
        priceEl.textContent = specs[idx].price;
        descEl.textContent = specs[idx].desc;
        stemX.set(getBubbleCenterX(idx));
      }

      btns.forEach((b, i) => {
        b.addEventListener('click', () => { idle.markInput(); select(i, true); });
        b.addEventListener('pointerenter', () => { idle.markInput(); hoverSprings[i].set(1); });
        b.addEventListener('pointerleave', () => { hoverSprings[i].set(0); });
      });

      FORMA.onUpdate(() => select(activeIdx, false));
      select(1, false);
      stemX.snap(getBubbleCenterX(1));

      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        const amp = Number(FORMA.params.floatAmp) || 4.5;

        if (idle.idle) {
          const cyc = t % 4.8;
          const idx = cyc < 2.35 ? 1 : (cyc < 3.7 ? 2 : 0);
          if (idx !== lastCycle) {
            lastCycle = idx;
            select(idx, true);
          }
        }

        const cx = stemX.step(dt);
        stemEl.style.transform = 'translate3d(' + cx.toFixed(2) + 'px, 0, 0)';
        const wrapW = wrap.clientWidth || 472;
        const pillW = pillEl.offsetWidth || 240;
        const px = FORMA.clamp(cx - pillW * 0.5, 4, Math.max(4, wrapW - pillW - 4));
        pillEl.style.transform = 'translate3d(' + px.toFixed(2) + 'px, 0, 0)';

        btns.forEach((b, i) => {
          const h = hoverSprings[i].step(dt);
          const sc = springs[i].step(dt) + (i === activeIdx ? 0 : h * 0.035);
          const y = Math.sin(t * 1.55 + i * 1.9) * amp - (i === activeIdx ? 0 : h * 4);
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
    summaryZh: '暗黑机械机场翻牌质感指数屏，六位独立上下铰链叶片在报价跳动时逐位 3D 折叠翻转并更新涨跌胶囊与底栏行情。',
    summaryEn: 'Dark mechanical split-flap index quotation board flipping six hinged 3D digit leaves with live delta pill and market footer.',
    tags: ['微交互', '暗黑质感', '卡片', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'tickRate', labelZh: '刷新频率', labelEn: 'Tick Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.2, step: 0.1, unit: 'x' },
      { key: 'volatility', labelZh: '波动幅度', labelEn: 'Volatility', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.0, step: 0.2, unit: 'x' },
      { key: 'accent', labelZh: '高亮光色', labelEn: 'Index Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="rt-board" id="rtBoard">
        <div class="rt-glow"></div>
        <div class="rt-head mono">
          <div class="rt-title-grp">
            <span class="rt-sq"></span>
            <span class="rt-brand">FORMA INDEX</span>
            <span class="rt-sub">LIVE QUOTATION BOARD</span>
          </div>
          <div class="rt-delta" id="rtDelta">+1.42%</div>
        </div>
        <div class="rt-flaps mono" id="rtFlaps"></div>
        <div class="rt-foot mono">
          <span>USD / CNY <strong id="rtFx">7.2418</strong></span>
          <span>24H VOL <strong id="rtVol">$14.82B</strong></span>
          <span>SPLIT-FLAP · 180-01</span>
        </div>
      </div>
    `,
    css: `
      .rt-board {
        position: relative;
        width: 454px;
        max-width: 93vw;
        padding: 18px 22px 16px;
        border-radius: 22px;
        background: linear-gradient(180deg, #121722 0%, #0a0d14 100%);
        border: 1px solid rgba(148, 163, 184, 0.18);
        box-shadow: 0 28px 60px rgba(0, 0, 0, 0.62), inset 0 1px 0 rgba(255, 255, 255, 0.09);
        display: flex;
        flex-direction: column;
        gap: 16px;
        cursor: pointer;
        color: #f8fafc;
        overflow: hidden;
      }
      .rt-glow {
        position: absolute;
        top: -54px;
        left: 50%;
        transform: translateX(-50%);
        width: 280px;
        height: 110px;
        background: radial-gradient(ellipse at center, color-mix(in srgb, var(--accent) 26%, transparent), transparent 72%);
        pointer-events: none;
      }
      .rt-head {
        position: relative;
        z-index: 2;
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 9.5px;
        letter-spacing: 0.1em;
      }
      .rt-title-grp {
        display: flex;
        align-items: center;
        gap: 7px;
      }
      .rt-sq {
        width: 6px;
        height: 6px;
        border-radius: 2px;
        background: var(--accent);
        box-shadow: 0 0 8px var(--accent);
      }
      .rt-brand {
        font-weight: 700;
        color: #f1f5f9;
      }
      .rt-sub {
        color: #64748b;
        font-size: 8.5px;
      }
      .rt-delta {
        padding: 3.5px 9px;
        border-radius: 999px;
        background: color-mix(in srgb, var(--accent) 14%, rgba(15, 23, 42, 0.8));
        border: 1px solid color-mix(in srgb, var(--accent) 36%, transparent);
        color: var(--accent);
        font-weight: 700;
        font-size: 10px;
        font-variant-numeric: tabular-nums;
      }
      .rt-flaps {
        position: relative;
        z-index: 2;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
      }
      .rt-slot {
        position: relative;
        width: 54px;
        height: 68px;
        border-radius: 9px;
        background: #0d111a;
        box-shadow: 0 10px 22px rgba(0, 0, 0, 0.55), 0 0 0 1px rgba(148, 163, 184, 0.14);
        perspective: 360px;
      }
      .rt-half, .rt-leaf, .rt-leaf-bot {
        position: absolute;
        left: 0;
        right: 0;
        height: 34px;
        overflow: hidden;
        backface-visibility: hidden;
        -webkit-backface-visibility: hidden;
      }
      .rt-glyph {
        position: absolute;
        left: 0;
        right: 0;
        height: 68px;
        line-height: 68px;
        text-align: center;
        font-size: 36px;
        font-weight: 700;
        color: #f8fafc;
      }
      .rt-top {
        top: 0;
        border-radius: 9px 9px 0 0;
        background: linear-gradient(180deg, #21293a 0%, #171d2a 100%);
      }
      .rt-top .rt-glyph, .rt-leaf .rt-glyph { top: 0; }
      .rt-bot {
        bottom: 0;
        border-radius: 0 0 9px 9px;
        background: linear-gradient(180deg, #131824 0%, #1c2332 100%);
      }
      .rt-bot .rt-glyph, .rt-leaf-bot .rt-glyph { top: -34px; }
      .rt-leaf {
        top: 0;
        transform-origin: bottom center;
        border-radius: 9px 9px 0 0;
        background: linear-gradient(180deg, #263044 0%, #192030 100%);
        z-index: 4;
        will-change: transform;
      }
      .rt-leaf-bot {
        bottom: 0;
        transform-origin: top center;
        border-radius: 0 0 9px 9px;
        background: linear-gradient(180deg, #151b28 0%, #1f2738 100%);
        z-index: 5;
        will-change: transform;
      }
      .rt-hinge {
        position: absolute;
        left: 0;
        right: 0;
        top: 50%;
        height: 2px;
        margin-top: -1px;
        background: rgba(5, 8, 14, 0.88);
        z-index: 6;
        box-shadow: 0 1px 0 rgba(255, 255, 255, 0.06);
      }
      .rt-punct {
        width: 14px;
        height: 68px;
        display: flex;
        align-items: flex-end;
        justify-content: center;
        padding-bottom: 11px;
        font-size: 28px;
        font-weight: 700;
        color: #64748b;
      }
      .rt-punct.dot { color: var(--accent); text-shadow: 0 0 10px var(--accent); }
      .rt-foot {
        position: relative;
        z-index: 2;
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding-top: 11px;
        border-top: 1px solid rgba(148, 163, 184, 0.10);
        font-size: 8.5px;
        letter-spacing: 0.09em;
        color: #64748b;
      }
      .rt-foot strong {
        color: #cbd5e1;
        font-weight: 600;
        margin-left: 4px;
      }
    `,
    js: `
      const board = document.getElementById('rtBoard');
      const flapsEl = document.getElementById('rtFlaps');
      const deltaEl = document.getElementById('rtDelta');
      const fxEl = document.getElementById('rtFx');
      const volEl = document.getElementById('rtVol');

      const quotes = [
        { str: '4,829.60', delta: '+1.42%', fx: '7.2418', vol: '$14.82B' },
        { str: '4,842.15', delta: '+1.68%', fx: '7.2394', vol: '$15.14B' },
        { str: '4,857.40', delta: '+2.01%', fx: '7.2361', vol: '$15.49B' },
        { str: '4,836.85', delta: '+1.56%', fx: '7.2402', vol: '$15.02B' }
      ];

      const slots = [];
      const initStr = quotes[0].str;
      for (let i = 0; i < initStr.length; i++) {
        const ch = initStr[i];
        if (ch === ',' || ch === '.') {
          const p = document.createElement('div');
          p.className = 'rt-punct' + (ch === '.' ? ' dot' : '');
          p.textContent = ch;
          flapsEl.appendChild(p);
          slots.push({ punct: true });
        } else {
          const el = document.createElement('div');
          el.className = 'rt-slot';
          const mkHalf = (cls) => {
            const box = document.createElement('div');
            box.className = cls;
            const g = document.createElement('span');
            g.className = 'rt-glyph';
            g.textContent = ch;
            box.appendChild(g);
            return { box, g };
          };
          const top = mkHalf('rt-half rt-top');
          const bot = mkHalf('rt-half rt-bot');
          const leafTop = mkHalf('rt-leaf');
          leafTop.box.style.display = 'none';
          const leafBot = mkHalf('rt-leaf-bot');
          leafBot.box.style.display = 'none';
          const hinge = document.createElement('div');
          hinge.className = 'rt-hinge';
          el.append(top.box, bot.box, leafTop.box, leafBot.box, hinge);
          flapsEl.appendChild(el);
          slots.push({ punct: false, cur: ch, prev: ch, target: ch, prog: 1, delay: 0, top, bot, leafTop, leafBot });
        }
      }

      let qIdx = 0;
      function applyQuote(idx) {
        const q = quotes[idx % quotes.length];
        deltaEl.textContent = q.delta;
        fxEl.textContent = q.fx;
        volEl.textContent = q.vol;
        let stagger = 0;
        for (let i = 0; i < slots.length; i++) {
          const s = slots[i];
          if (s.punct) continue;
          const nextCh = q.str[i] || '0';
          if (s.target !== nextCh) {
            s.prev = s.cur;
            s.target = nextCh;
            s.prog = 0;
            s.delay = stagger * 0.085;
            stagger++;
          }
        }
      }

      const idle = FORMA.createIdleController(board, 2400);
      board.addEventListener('click', () => {
        idle.markInput();
        qIdx = (qIdx + 1) % quotes.length;
        applyQuote(qIdx);
      });

      let lastPhase = 0;
      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        const spd = Number(FORMA.params.tickRate) || 1.0;

        if (idle.idle) {
          const cyc = (t * spd) % 6.8;
          let phase = 0;
          if (cyc >= 1.55 && cyc < 3.45) phase = 1;
          else if (cyc >= 3.45 && cyc < 5.15) phase = 2;
          else if (cyc >= 5.15) phase = 3;
          if (phase !== lastPhase) {
            lastPhase = phase;
            qIdx = phase;
            applyQuote(qIdx);
          }
        }

        for (let i = 0; i < slots.length; i++) {
          const s = slots[i];
          if (s.punct) continue;
          if (s.prog < 1) {
            if (s.delay > 0) {
              s.delay = Math.max(0, s.delay - dt);
              continue;
            }
            s.prog = Math.min(1, s.prog + dt * 2.8 * spd);
            s.top.g.textContent = s.target;
            s.bot.g.textContent = s.prev;
            s.leafTop.g.textContent = s.prev;
            s.leafBot.g.textContent = s.target;

            if (s.prog < 0.5) {
              const p1 = s.prog * 2;
              const ang = -p1 * 89.5;
              s.leafTop.box.style.display = 'block';
              s.leafTop.box.style.transform = 'rotateX(' + ang.toFixed(1) + 'deg)';
              s.leafTop.box.style.filter = 'brightness(' + (1 - p1 * 0.42).toFixed(2) + ')';
              s.leafBot.box.style.display = 'none';
            } else {
              const p2 = (s.prog - 0.5) * 2;
              const ang = (1 - p2) * 89.5;
              s.leafTop.box.style.display = 'none';
              s.leafBot.box.style.display = 'block';
              s.leafBot.box.style.transform = 'rotateX(' + ang.toFixed(1) + 'deg)';
              s.leafBot.box.style.filter = 'brightness(' + (0.68 + p2 * 0.32).toFixed(2) + ')';
            }

            if (s.prog >= 1) {
              s.cur = s.target;
              s.prev = s.target;
              s.top.g.textContent = s.cur;
              s.bot.g.textContent = s.cur;
              s.leafTop.box.style.display = 'none';
              s.leafBot.box.style.display = 'none';
            }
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
    summaryZh: '极简横向玻璃药丸席位步进器，点击 +/- 触发席位容量进度条伸缩与总价蓝色高亮弹性滚动。',
    summaryEn: 'Sleek horizontal pill seat stepper with tactile +/- glow, bottom capacity progress bar, and blue-accented rolling monthly pricing.',
    tags: ['微交互', '弹簧动画', '卡片', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'seatPrice', labelZh: '单席位价', labelEn: 'Price per Seat', type: 'range', defaultValue: 9, min: 5, max: 39, step: 1, unit: '$' },
      { key: 'initialSeats', labelZh: '初始席位', labelEn: 'Base Seats', type: 'range', defaultValue: 4, min: 1, max: 12, step: 1 },
      { key: 'accent', labelZh: '步进强调色', labelEn: 'Accent', type: 'color', defaultValue: '#0284c7' },
    ],
    html: `
      <div class="ss-pill" id="ssCard">
        <div class="ss-aura" id="ssAura"></div>
        <div class="ss-left">
          <div class="ss-ctrl">
            <button class="ss-btn" id="ssMinus" type="button" aria-label="Remove seat">−</button>
            <div class="ss-seat-readout">
              <span class="ss-count tabular" id="ssCount">4</span>
              <span class="ss-word">Seats</span>
            </div>
            <button class="ss-btn" id="ssPlus" type="button" aria-label="Add seat">+</button>
          </div>
          <div class="ss-bar">
            <div class="ss-bar-fill" id="ssBarFill"></div>
          </div>
        </div>
        <div class="ss-sep"></div>
        <div class="ss-right">
          <div class="ss-price-line tabular">
            <span class="ss-curr" id="ssCurr">$</span>
            <span class="ss-total-num" id="ssTotal">36</span>
            <span class="ss-per">/mo</span>
          </div>
          <div class="ss-sub" id="ssSub"><span class="ss-dot"></span>$9 / seat · Billed monthly</div>
        </div>
      </div>
    `,
    css: `
      .ss-pill {
        position: relative;
        width: 392px;
        max-width: 92vw;
        padding: 15px 22px 16px 18px;
        border-radius: 22px;
        background: var(--card-bg, #ffffff);
        border: 1px solid #e2e8f0;
        box-shadow: 0 14px 34px rgba(15, 23, 42, 0.08), 0 2px 8px rgba(15, 23, 42, 0.04);
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 18px;
        overflow: hidden;
        transition: box-shadow 260ms ease, border-color 260ms ease;
      }
      .ss-pill.flashing {
        border-color: color-mix(in srgb, var(--accent) 28%, #e2e8f0);
        box-shadow: 0 18px 42px color-mix(in srgb, var(--accent) 16%, rgba(15, 23, 42, 0.06)), 0 2px 8px rgba(15, 23, 42, 0.04);
      }
      [data-theme="dark"] .ss-pill {
        border-color: rgba(255, 255, 255, 0.12);
        box-shadow: 0 24px 50px rgba(0, 0, 0, 0.55);
      }
      .ss-aura {
        position: absolute;
        right: -20px;
        top: -28px;
        width: 190px;
        height: 120px;
        background: radial-gradient(circle at center, color-mix(in srgb, var(--accent) 20%, transparent), transparent 70%);
        opacity: 0.45;
        pointer-events: none;
        will-change: opacity;
      }
      .ss-left {
        position: relative;
        z-index: 2;
        display: flex;
        flex-direction: column;
        gap: 10px;
        width: 168px;
      }
      .ss-ctrl {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
      }
      .ss-btn {
        width: 32px;
        height: 32px;
        border-radius: 50%;
        border: 1px solid #e2e8f0;
        background: #ffffff;
        color: #475569;
        font-size: 16px;
        font-weight: 600;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 2px 6px rgba(15, 23, 42, 0.06);
        transition: transform 140ms ease, background 180ms ease, border-color 180ms ease, color 180ms ease, box-shadow 180ms ease;
      }
      [data-theme="dark"] .ss-btn {
        background: rgba(255, 255, 255, 0.08);
        border-color: rgba(255, 255, 255, 0.14);
        color: #cbd5e1;
      }
      .ss-btn.lit {
        background: color-mix(in srgb, var(--accent) 14%, #ffffff);
        border-color: color-mix(in srgb, var(--accent) 45%, transparent);
        color: var(--accent);
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 14%, transparent);
      }
      .ss-btn:active { transform: scale(0.9); }
      .ss-seat-readout {
        display: inline-flex;
        align-items: baseline;
        gap: 5px;
      }
      .ss-count {
        font-size: 19px;
        font-weight: 800;
        letter-spacing: -0.03em;
        color: var(--ink, #0f172a);
        will-change: transform;
      }
      .ss-word {
        font-size: 11.5px;
        font-weight: 600;
        color: #94a3b8;
      }
      .ss-bar {
        width: 100%;
        height: 3.5px;
        border-radius: 999px;
        background: #e2e8f0;
        overflow: hidden;
      }
      [data-theme="dark"] .ss-bar { background: rgba(255, 255, 255, 0.12); }
      .ss-bar-fill {
        height: 100%;
        width: 40%;
        border-radius: 999px;
        background: linear-gradient(90deg, #38bdf8, var(--accent));
        will-change: width;
      }
      .ss-sep {
        width: 1px;
        height: 44px;
        background: #f1f5f9;
        flex-shrink: 0;
      }
      [data-theme="dark"] .ss-sep { background: rgba(255, 255, 255, 0.1); }
      .ss-right {
        position: relative;
        z-index: 2;
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      .ss-price-line {
        display: inline-flex;
        align-items: baseline;
        gap: 2px;
      }
      .ss-curr {
        font-size: 14px;
        font-weight: 700;
        color: var(--ink, #0f172a);
        transition: color 240ms ease;
      }
      .ss-total-num {
        font-size: 26px;
        font-weight: 800;
        letter-spacing: -0.035em;
        color: var(--ink, #0f172a);
        line-height: 1;
        transition: color 240ms ease;
      }
      .ss-price-line.flash .ss-curr,
      .ss-price-line.flash .ss-total-num {
        color: var(--accent);
      }
      .ss-per {
        font-size: 11.5px;
        font-weight: 600;
        color: #94a3b8;
        margin-left: 2px;
      }
      .ss-sub {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        font-size: 10px;
        font-weight: 500;
        color: #94a3b8;
        white-space: nowrap;
      }
      .ss-dot {
        width: 4.5px;
        height: 4.5px;
        border-radius: 50%;
        background: var(--accent);
      }
    `,
    js: `
      const card = document.getElementById('ssCard');
      const aura = document.getElementById('ssAura');
      const countEl = document.getElementById('ssCount');
      const totalEl = document.getElementById('ssTotal');
      const priceLine = totalEl.parentElement;
      const subEl = document.getElementById('ssSub');
      const barFill = document.getElementById('ssBarFill');
      const btnM = document.getElementById('ssMinus');
      const btnP = document.getElementById('ssPlus');

      const idle = FORMA.createIdleController(card, 2400);
      let seats = Math.round(Number(FORMA.params.initialSeats) || 4);
      const rate0 = Number(FORMA.params.seatPrice) || 9;
      const totalSpring = new FORMA.Spring(seats * rate0, { stiffness: 190, damping: 22 });
      const barSpring = new FORMA.Spring(seats / 10, { stiffness: 200, damping: 24 });
      const popSpring = new FORMA.Spring(1, { stiffness: 400, damping: 18 });
      let flashTimer = 0;
      let litBtn = '';

      function setSeats(next, dir) {
        const clamped = FORMA.clamp(next, 1, 12);
        const rate = Number(FORMA.params.seatPrice) || 9;
        seats = clamped;
        subEl.innerHTML = '<span class="ss-dot"></span>$' + rate + ' / seat · Billed monthly';
        countEl.textContent = String(seats);
        totalSpring.set(seats * rate);
        barSpring.set(FORMA.clamp(seats / 10, 0.1, 1));
        if (dir !== 0) {
          popSpring.impulse(dir > 0 ? 2.6 : -2.2);
          flashTimer = 1.05;
          litBtn = dir > 0 ? 'plus' : 'minus';
        }
      }

      btnM.addEventListener('click', () => { idle.markInput(); setSeats(seats - 1, -1); });
      btnP.addEventListener('click', () => { idle.markInput(); setSeats(seats + 1, 1); });

      FORMA.onUpdate(({ reason }) => {
        if (reason === 'reset') seats = Math.round(Number(FORMA.params.initialSeats) || 4);
        setSeats(seats, 0);
      });
      setSeats(seats, 0);
      totalSpring.snap(seats * rate0);
      barSpring.snap(FORMA.clamp(seats / 10, 0.1, 1));

      let lastPhase = 0;
      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        if (idle.idle) {
          const cyc = t % 5.0;
          let phase = 0;
          if (cyc < 0.95) phase = 0;
          else if (cyc < 2.35) phase = 1;
          else if (cyc < 3.95) phase = 2;
          else phase = 3;
          if (phase !== lastPhase) {
            lastPhase = phase;
            const base = Math.round(Number(FORMA.params.initialSeats) || 4);
            if (phase === 0) setSeats(base, -1);
            else if (phase === 1) setSeats(base + 1, 1);
            else if (phase === 2) setSeats(base + 2, 1);
            else setSeats(base, -1);
          }
        }

        if (flashTimer > 0) flashTimer = Math.max(0, flashTimer - dt);
        const isFlashing = flashTimer > 0.05;
        card.classList.toggle('flashing', isFlashing);
        priceLine.classList.toggle('flash', isFlashing);
        btnP.classList.toggle('lit', isFlashing && litBtn === 'plus');
        btnM.classList.toggle('lit', isFlashing && litBtn === 'minus');
        aura.style.opacity = (Math.min(1, flashTimer * 1.1) * 0.65).toFixed(3);

        const tv = Math.round(totalSpring.step(dt));
        const bv = FORMA.clamp(barSpring.step(dt), 0.08, 1);
        const pv = popSpring.step(dt);
        totalEl.textContent = String(tv);
        barFill.style.width = (bv * 100).toFixed(2) + '%';
        countEl.style.transform = 'scale(' + FORMA.clamp(pv, 0.85, 1.2).toFixed(3) + ')';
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
    summaryZh: '极简白色电子发票单行卡片按 Draft → Sent → Paid 平滑流转，三点进度链与右侧胶囊同步切换至高亮蓝已支付态。',
    summaryEn: 'Refined light invoice row cycling Draft -> Sent -> Paid with a 3-dot progress chain, morphing status pill, and luminous blue settled border.',
    tags: ['微交互', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'cycleSpeed', labelZh: '流转节奏', labelEn: 'Cycle Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1, unit: 'x' },
      { key: 'recoilPower', labelZh: '盖章弹性', labelEn: 'Stamp Recoil', type: 'range', defaultValue: 1.0, min: 0.4, max: 1.8, step: 0.1, unit: 'x' },
      { key: 'accent', labelZh: '状态蓝', labelEn: 'Settled Blue', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
      <div class="is-row" id="isRow">
        <div class="is-ico" id="isIco">
          <svg viewBox="0 0 20 20" width="16" height="16" fill="none">
            <rect x="4" y="2.8" width="12" height="14.4" rx="2.2" stroke="currentColor" stroke-width="1.5"/>
            <path d="M7 7.2H13M7 10.2H13M7 13.2H10.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
          </svg>
        </div>
        <div class="is-mid">
          <div class="is-title-line tabular">
            <span class="is-inv">INV-2048</span>
            <span class="is-amt">$1,200</span>
          </div>
          <div class="is-chain">
            <span class="is-dot" data-d="0"></span>
            <span class="is-link" data-l="0"></span>
            <span class="is-dot" data-d="1"></span>
            <span class="is-link" data-l="1"></span>
            <span class="is-dot" data-d="2"></span>
            <span class="is-net">Net 15</span>
          </div>
        </div>
        <button class="is-pill" id="isPill" type="button">
          <span class="is-pill-ico" id="isPillIco">○</span>
          <span id="isPillTxt">Draft</span>
        </button>
      </div>
    `,
    css: `
      .is-row {
        position: relative;
        width: 392px;
        max-width: 92vw;
        padding: 14px 18px;
        border-radius: 18px;
        background: var(--card-bg, #ffffff);
        border: 1.5px solid #e2e8f0;
        box-shadow: 0 14px 34px rgba(15, 23, 42, 0.06), 0 2px 6px rgba(15, 23, 42, 0.03);
        display: flex;
        align-items: center;
        gap: 14px;
        cursor: pointer;
        will-change: transform;
        transition: border-color 260ms ease, box-shadow 280ms ease;
      }
      .is-row.sent {
        border-color: color-mix(in srgb, var(--accent) 28%, #e2e8f0);
      }
      .is-row.paid {
        border-color: color-mix(in srgb, var(--accent) 72%, #93c5fd);
        box-shadow: 0 16px 38px color-mix(in srgb, var(--accent) 18%, transparent), 0 0 0 3px color-mix(in srgb, var(--accent) 10%, transparent);
      }
      [data-theme="dark"] .is-row {
        border-color: rgba(255, 255, 255, 0.12);
      }
      .is-ico {
        width: 36px;
        height: 36px;
        border-radius: 11px;
        background: #f1f5f9;
        border: 1px solid #e2e8f0;
        color: #64748b;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        transition: background 240ms ease, color 240ms ease, border-color 240ms ease;
      }
      [data-theme="dark"] .is-ico {
        background: rgba(255, 255, 255, 0.07);
        border-color: rgba(255, 255, 255, 0.1);
      }
      .is-row.sent .is-ico,
      .is-row.paid .is-ico {
        background: color-mix(in srgb, var(--accent) 11%, #ffffff);
        border-color: color-mix(in srgb, var(--accent) 26%, transparent);
        color: var(--accent);
      }
      .is-mid {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 5px;
      }
      .is-title-line {
        display: flex;
        align-items: baseline;
        gap: 8px;
        color: var(--ink, #0f172a);
      }
      .is-inv {
        font-size: 13px;
        font-weight: 700;
        letter-spacing: -0.01em;
      }
      .is-amt {
        font-size: 13px;
        font-weight: 700;
        color: var(--ink, #0f172a);
      }
      .is-chain {
        display: flex;
        align-items: center;
        gap: 3px;
      }
      .is-dot {
        width: 5px;
        height: 5px;
        border-radius: 50%;
        background: #cbd5e1;
        transition: background 220ms ease, transform 220ms ease;
      }
      .is-dot.on {
        background: var(--accent);
        transform: scale(1.1);
      }
      .is-link {
        width: 11px;
        height: 1.5px;
        background: #e2e8f0;
        border-radius: 1px;
        transition: background 240ms ease;
      }
      .is-link.on { background: color-mix(in srgb, var(--accent) 65%, #93c5fd); }
      .is-net {
        margin-left: 6px;
        font-size: 10px;
        font-weight: 500;
        color: #94a3b8;
      }
      .is-pill {
        min-width: 92px;
        height: 32px;
        padding: 0 14px;
        border-radius: 999px;
        border: 1px solid #e2e8f0;
        background: #f8fafc;
        color: #64748b;
        font-size: 11.5px;
        font-weight: 600;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 5px;
        cursor: pointer;
        will-change: transform;
        transition: background 240ms ease, color 240ms ease, border-color 240ms ease, box-shadow 240ms ease;
      }
      .is-pill.sent {
        background: color-mix(in srgb, var(--accent) 10%, #ffffff);
        border-color: color-mix(in srgb, var(--accent) 34%, transparent);
        color: var(--accent);
      }
      .is-pill.paid {
        background: linear-gradient(135deg, color-mix(in srgb, var(--accent) 82%, #60a5fa), var(--accent));
        border-color: transparent;
        color: #ffffff;
        box-shadow: 0 6px 18px color-mix(in srgb, var(--accent) 38%, transparent);
      }
      .is-pill-ico {
        font-size: 11px;
        line-height: 1;
        font-weight: 700;
      }
    `,
    js: `
      const row = document.getElementById('isRow');
      const pill = document.getElementById('isPill');
      const pillIco = document.getElementById('isPillIco');
      const pillTxt = document.getElementById('isPillTxt');
      const dots = Array.from(row.querySelectorAll('.is-dot'));
      const links = Array.from(row.querySelectorAll('.is-link'));

      const idle = FORMA.createIdleController(row, 2600);
      const pillSpring = new FORMA.Spring(1, { stiffness: 380, damping: 18 });
      const rowSpring = new FORMA.Spring(1, { stiffness: 420, damping: 22 });

      let stageIdx = 0;
      let lastPhase = -1;

      function applyStage(idx, animate) {
        stageIdx = idx % 3;
        row.classList.toggle('sent', stageIdx === 1);
        row.classList.toggle('paid', stageIdx === 2);
        dots.forEach((d, i) => d.classList.toggle('on', i <= stageIdx));
        links.forEach((l, i) => l.classList.toggle('on', i < stageIdx));

        const pwr = Number(FORMA.params.recoilPower) || 1.0;
        if (stageIdx === 0) {
          pill.className = 'is-pill';
          pillIco.textContent = '○';
          pillTxt.textContent = 'Draft';
        } else if (stageIdx === 1) {
          pill.className = 'is-pill sent';
          pillIco.textContent = '↗';
          pillTxt.textContent = 'Sent';
          if (animate) pillSpring.impulse(2.2 * pwr);
        } else {
          pill.className = 'is-pill paid';
          pillIco.textContent = '✓';
          pillTxt.textContent = 'Paid';
          if (animate) {
            pillSpring.impulse(3.2 * pwr);
            rowSpring.impulse(-1.15 * pwr);
          }
        }
      }

      row.addEventListener('click', () => {
        idle.markInput();
        applyStage((stageIdx + 1) % 3, true);
      });

      applyStage(0, false);

      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        const spd = Number(FORMA.params.cycleSpeed) || 1.0;
        if (idle.idle) {
          const cyc = (t * spd) % 4.6;
          let phase = 0;
          if (cyc < 0.95) phase = 0;
          else if (cyc < 1.85) phase = 1;
          else phase = 2;
          if (phase !== lastPhase) {
            lastPhase = phase;
            applyStage(phase, true);
          }
        }
        const ps = pillSpring.step(dt);
        const rs = rowSpring.step(dt);
        pill.style.transform = 'scale(' + FORMA.clamp(ps, 0.88, 1.16).toFixed(3) + ')';
        row.style.transform = 'scale(' + FORMA.clamp(rs, 0.96, 1.03).toFixed(4) + ')';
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
    summaryZh: '深邃暗黑台面上的 10% / 15% / 20% / 25% 发光磁吸选择条，滑动瞬间平滑滚动小费与实付总额。',
    summaryEn: 'Dark obsidian 10% / 15% / 20% / 25% luminous magnetic tip selector bar with elastic gliding indicator and smooth live total.',
    tags: ['微交互', '暗黑质感', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'subtotal', labelZh: '账单小计', labelEn: 'Subtotal', type: 'range', defaultValue: 40, min: 20, max: 200, step: 5, unit: '$' },
      { key: 'springStiffness', labelZh: '磁吸刚度', labelEn: 'Spring Stiffness', type: 'range', defaultValue: 260, min: 140, max: 460, step: 20 },
      { key: 'accent', labelZh: '胶囊高亮', labelEn: 'Accent', type: 'color', defaultValue: '#3b82f6' },
    ],
    html: `
      <div class="tp-wrap" id="tpCard">
        <div class="tp-sub mono" id="tpSub">$40 + $6.00 TIP</div>
        <div class="tp-total tabular" id="tpTotal">$46.00</div>
        <div class="tp-bar" id="tpBar">
          <div class="tp-pill" id="tpPill"></div>
          <button class="tp-opt" data-idx="0" type="button">10%</button>
          <button class="tp-opt active" data-idx="1" type="button">15%</button>
          <button class="tp-opt" data-idx="2" type="button">20%</button>
          <button class="tp-opt" data-idx="3" type="button">25%</button>
        </div>
      </div>
    `,
    css: `
      .tp-wrap {
        position: relative;
        width: 344px;
        max-width: 92vw;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 6px;
      }
      .tp-wrap::before {
        content: "";
        position: absolute;
        top: -28px;
        left: 50%;
        transform: translateX(-50%);
        width: 240px;
        height: 140px;
        background: radial-gradient(ellipse at center, color-mix(in srgb, var(--accent) 22%, transparent) 0%, color-mix(in srgb, var(--accent) 7%, transparent) 48%, transparent 74%);
        pointer-events: none;
        z-index: 0;
      }
      [data-theme="light"] .tp-wrap::before { opacity: 0.45; }
      .tp-sub {
        position: relative;
        z-index: 1;
        font-size: 9.5px;
        font-weight: 600;
        letter-spacing: 0.12em;
        color: #64748b;
        text-transform: uppercase;
      }
      .tp-sub em {
        font-style: normal;
        color: color-mix(in srgb, var(--accent) 82%, #93c5fd);
      }
      .tp-total {
        position: relative;
        z-index: 1;
        font-size: 38px;
        font-weight: 700;
        letter-spacing: -0.03em;
        color: #f8fafc;
        line-height: 1.08;
        margin-bottom: 12px;
        text-shadow: 0 0 32px color-mix(in srgb, var(--accent) 34%, transparent);
      }
      [data-theme="light"] .tp-total { color: #0f172a; }
      .tp-bar {
        position: relative;
        z-index: 1;
        width: 100%;
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        padding: 5px;
        border-radius: 17px;
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid rgba(148, 163, 184, 0.16);
        box-shadow: 0 20px 46px rgba(0, 0, 0, 0.58), inset 0 1px 0 rgba(255, 255, 255, 0.08);
      }
      [data-theme="light"] .tp-bar {
        background: #eef2f6;
        border-color: #e2e8f0;
        box-shadow: inset 0 1px 2px rgba(15, 23, 42, 0.05);
      }
      .tp-pill {
        position: absolute;
        top: 5px;
        left: 5px;
        height: calc(100% - 10px);
        border-radius: 12px;
        background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 68%, #bae6fd) 0%, var(--accent) 55%, color-mix(in srgb, var(--accent) 88%, #1d4ed8) 100%);
        box-shadow: 0 0 34px color-mix(in srgb, var(--accent) 76%, transparent), 0 8px 24px color-mix(in srgb, var(--accent) 44%, transparent), inset 0 1.5px 1px rgba(255, 255, 255, 0.55);
        will-change: transform;
      }
      .tp-opt {
        position: relative;
        z-index: 2;
        border: 0;
        background: transparent;
        padding: 13px 0;
        font-size: 13px;
        font-weight: 700;
        font-variant-numeric: tabular-nums;
        color: #64748b;
        cursor: pointer;
        transition: color 180ms ease;
      }
      .tp-opt.active { color: #ffffff; }
    `,
    js: `
      const card = document.getElementById('tpCard');
      const bar = document.getElementById('tpBar');
      const pill = document.getElementById('tpPill');
      const subEl = document.getElementById('tpSub');
      const totEl = document.getElementById('tpTotal');
      const opts = Array.from(bar.querySelectorAll('.tp-opt'));
      const rates = [0.10, 0.15, 0.20, 0.25];

      const idle = FORMA.createIdleController(card, 2400);
      const slide = new FORMA.Spring(1, { stiffness: 260, damping: 24 });
      const tipSpring = new FORMA.Spring(40 * 0.15, { stiffness: 170, damping: 22 });
      let activeIdx = 1;
      let lastPhase = -1;

      function pick(idx) {
        activeIdx = idx;
        opts.forEach((o, i) => o.classList.toggle('active', i === idx));
        slide.stiffness = Number(FORMA.params.springStiffness) || 260;
        slide.set(idx);
        const sub = Number(FORMA.params.subtotal) || 40;
        tipSpring.set(sub * rates[idx]);
      }

      opts.forEach((o, i) => o.addEventListener('click', (e) => { e.stopPropagation(); idle.markInput(); pick(i); }));
      card.addEventListener('click', () => { idle.markInput(); pick((activeIdx + 1) % 4); });
      FORMA.onUpdate(() => pick(activeIdx));
      pick(1);
      tipSpring.snap((Number(FORMA.params.subtotal) || 40) * rates[1]);

      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        if (idle.idle) {
          const cyc = t % 4.6;
          let phase = 1;
          if (cyc < 0.65) phase = 1;
          else if (cyc < 2.45) phase = 2;
          else if (cyc < 3.75) phase = 3;
          else phase = 0;
          if (phase !== lastPhase) {
            lastPhase = phase;
            pick(phase);
          }
        }
        const sv = slide.step(dt);
        const tv = tipSpring.step(dt);
        const sub = Number(FORMA.params.subtotal) || 40;
        const slotW = (bar.clientWidth - 10) / 4;
        const stretch = 1 + Math.min(0.14, Math.abs(slide.velocity) * 0.014);
        pill.style.width = slotW.toFixed(2) + 'px';
        pill.style.transform = 'translate3d(' + (sv * slotW).toFixed(2) + 'px, 0, 0) scaleX(' + stretch.toFixed(3) + ')';
        subEl.innerHTML = '$' + Math.round(sub) + ' + <em>$' + tv.toFixed(2) + '</em> TIP';
        totEl.textContent = '$' + (sub + tv).toFixed(2);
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
    summaryZh: '精密标尺月度消费进度卡，内置可拖拽进度条与 70% CAP 阈值标针，触碰预算上限时标针点亮蓝光。',
    summaryEn: 'Calibrated light monthly budget meter with interactive scrubbed bar and a glowing 70% CAP threshold pin.',
    tags: ['微交互', '弹簧动画', '卡片', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'budgetCap', labelZh: '预算上限', labelEn: 'Budget Cap', type: 'range', defaultValue: 2400, min: 1000, max: 5000, step: 200, unit: '$' },
      { key: 'warnThreshold', labelZh: '上限标针', labelEn: 'Cap Pin', type: 'range', defaultValue: 70, min: 50, max: 90, step: 5, unit: '%' },
      { key: 'accent', labelZh: '进度高亮', labelEn: 'Accent', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
      <div class="bm-card" id="bmCard">
        <div class="bm-head">
          <div>
            <div class="bm-top-line tabular">
              <strong>Monthly Budget</strong>
              <span class="bm-mini-spent" id="bmMini">$1,524</span>
              <span class="bm-mini-of" id="bmMiniOf">/ $2,400</span>
            </div>
            <div class="bm-val-line tabular">
              <span class="bm-spent" id="bmSpent">$1,524</span>
              <span class="bm-of" id="bmOf">spent of $2,400 limit</span>
            </div>
          </div>
          <div class="bm-badge tabular" id="bmPct">63%</div>
        </div>
        <div class="bm-meter-zone" id="bmMeter">
          <div class="bm-track">
            <div class="bm-bar" id="bmBar"></div>
          </div>
          <div class="bm-pin" id="bmPin">
            <span class="bm-pin-head"></span>
            <span class="bm-pin-stem"></span>
          </div>
        </div>
        <div class="bm-axis mono">
          <span>$0</span>
          <span class="bm-mid-lbl" id="bmMid">$1,200</span>
          <span class="bm-cap-lbl" id="bmCapLbl">70% CAP</span>
          <span id="bmMax">$2,400</span>
        </div>
      </div>
    `,
    css: `
      .bm-card {
        width: 404px;
        max-width: 92vw;
        padding: 20px 22px 18px;
        border-radius: 22px;
        background: var(--card-bg, #ffffff);
        border: 1px solid #e2e8f0;
        box-shadow: 0 20px 46px rgba(15, 23, 42, 0.07), 0 2px 6px rgba(15, 23, 42, 0.03);
        display: flex;
        flex-direction: column;
        gap: 14px;
      }
      [data-theme="dark"] .bm-card {
        border-color: rgba(255, 255, 255, 0.12);
      }
      .bm-head {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: 12px;
      }
      .bm-top-line {
        font-size: 10.5px;
        color: #64748b;
        display: flex;
        align-items: baseline;
        gap: 5px;
      }
      .bm-top-line strong {
        color: var(--ink, #0f172a);
        font-weight: 700;
      }
      .bm-mini-spent {
        color: var(--ink, #0f172a);
        font-weight: 700;
      }
      .bm-mini-of { color: #94a3b8; }
      .bm-val-line {
        margin-top: 4px;
        display: flex;
        align-items: baseline;
        gap: 6px;
      }
      .bm-spent {
        font-size: 22px;
        font-weight: 800;
        letter-spacing: -0.03em;
        color: var(--ink, #0f172a);
        line-height: 1.05;
      }
      .bm-of {
        font-size: 11px;
        font-weight: 500;
        color: #94a3b8;
      }
      .bm-badge {
        padding: 4px 10px;
        border-radius: 999px;
        font-size: 11px;
        font-weight: 700;
        background: color-mix(in srgb, var(--accent) 12%, #ffffff);
        color: var(--accent);
        border: 1px solid color-mix(in srgb, var(--accent) 26%, transparent);
        transition: box-shadow 220ms ease, background 220ms ease;
      }
      .bm-badge.capped {
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 14%, transparent);
      }
      .bm-meter-zone {
        position: relative;
        height: 32px;
        display: flex;
        align-items: center;
        cursor: ew-resize;
        touch-action: none;
      }
      .bm-track {
        position: relative;
        width: 100%;
        height: 18px;
        border-radius: 9px;
        background: #f1f5f9;
        border: 1px solid #e2e8f0;
        overflow: hidden;
        transition: box-shadow 260ms ease, border-color 260ms ease;
      }
      .bm-meter-zone.hit .bm-track {
        border-color: color-mix(in srgb, var(--accent) 32%, #cbd5e1);
        box-shadow: 0 0 24px color-mix(in srgb, var(--accent) 26%, transparent), 0 4px 14px color-mix(in srgb, var(--accent) 18%, transparent);
      }
      [data-theme="dark"] .bm-track {
        background: rgba(255, 255, 255, 0.08);
        border-color: rgba(255, 255, 255, 0.12);
      }
      .bm-bar {
        height: 100%;
        width: 63%;
        border-radius: 8px;
        background: linear-gradient(90deg, #60a5fa 0%, color-mix(in srgb, var(--accent) 86%, #3b82f6) 62%, var(--accent) 100%);
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.42);
        will-change: width;
      }
      .bm-pin {
        position: absolute;
        top: 0;
        bottom: 0;
        left: 70%;
        transform: translateX(-50%);
        display: flex;
        flex-direction: column;
        align-items: center;
        pointer-events: none;
      }
      .bm-pin-head {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: #ffffff;
        border: 2px solid #64748b;
        transition: border-color 220ms ease, box-shadow 220ms ease;
      }
      .bm-pin-stem {
        width: 1.5px;
        flex: 1;
        background: #64748b;
        transition: background 220ms ease, box-shadow 220ms ease;
      }
      .bm-pin.hit .bm-pin-head {
        border-color: var(--accent);
        box-shadow: 0 0 0 4px color-mix(in srgb, var(--accent) 26%, transparent), 0 0 14px color-mix(in srgb, var(--accent) 65%, transparent);
      }
      .bm-pin.hit .bm-pin-stem {
        background: var(--accent);
        box-shadow: 0 0 14px color-mix(in srgb, var(--accent) 78%, transparent);
      }
      .bm-axis {
        position: relative;
        height: 14px;
        font-size: 9px;
        font-weight: 600;
        color: #94a3b8;
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      .bm-mid-lbl {
        position: absolute;
        left: 50%;
        transform: translateX(-50%);
      }
      .bm-cap-lbl {
        position: absolute;
        left: 70%;
        transform: translateX(-50%);
        color: #475569;
        font-weight: 700;
        transition: color 220ms ease;
      }
      .bm-cap-lbl.hit { color: var(--accent); }
    `,
    js: `
      const card = document.getElementById('bmCard');
      const meter = document.getElementById('bmMeter');
      const miniEl = document.getElementById('bmMini');
      const miniOf = document.getElementById('bmMiniOf');
      const spentEl = document.getElementById('bmSpent');
      const ofEl = document.getElementById('bmOf');
      const pctEl = document.getElementById('bmPct');
      const barEl = document.getElementById('bmBar');
      const pinEl = document.getElementById('bmPin');
      const midEl = document.getElementById('bmMid');
      const capLbl = document.getElementById('bmCapLbl');
      const maxEl = document.getElementById('bmMax');

      const idle = FORMA.createIdleController(card, 2400);
      const ratioSpring = new FORMA.Spring(0.635, { stiffness: 170, damping: 24 });
      let dragging = false;

      function setFromX(clientX) {
        const r = meter.getBoundingClientRect();
        const u = FORMA.clamp((clientX - r.left) / (r.width || 1), 0.05, 0.98);
        const warn = (Number(FORMA.params.warnThreshold) || 70) / 100;
        const snapped = Math.abs(u - warn) < 0.03 ? warn : u;
        ratioSpring.set(snapped);
      }

      meter.addEventListener('pointerdown', (e) => {
        dragging = true;
        meter.setPointerCapture(e.pointerId);
        idle.markInput();
        setFromX(e.clientX);
      });
      meter.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        setFromX(e.clientX);
      });
      const stopDrag = () => { dragging = false; };
      meter.addEventListener('pointerup', stopDrag);
      meter.addEventListener('pointercancel', stopDrag);

      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        const cap = Number(FORMA.params.budgetCap) || 2400;
        const warnPct = Number(FORMA.params.warnThreshold) || 70;
        const warn = warnPct / 100;

        if (idle.idle && !dragging) {
          const cyc = t % 4.6;
          let target = 0.635;
          if (cyc < 0.85) target = 0.635;
          else if (cyc < 2.65) target = warn;
          else if (cyc < 3.65) target = 0.624;
          else target = 0.34;
          ratioSpring.set(target);
        }

        const r = FORMA.clamp(ratioSpring.step(dt), 0.04, 1);
        const pct = Math.round(r * 100);
        const spent = Math.round(r * cap);
        const hitCap = r >= warn - 0.008;

        barEl.style.width = (r * 100).toFixed(2) + '%';
        pinEl.style.left = warnPct + '%';
        capLbl.style.left = warnPct + '%';
        capLbl.textContent = warnPct + '% CAP';
        pinEl.classList.toggle('hit', hitCap);
        meter.classList.toggle('hit', hitCap);
        capLbl.classList.toggle('hit', hitCap);
        pctEl.classList.toggle('capped', hitCap);

        const sStr = '$' + spent.toLocaleString('en-US');
        const cStr = '$' + cap.toLocaleString('en-US');
        miniEl.textContent = sStr;
        miniOf.textContent = '/ ' + cStr;
        spentEl.textContent = sStr;
        ofEl.textContent = 'spent of ' + cStr + ' limit';
        midEl.textContent = '$' + Math.round(cap * 0.5).toLocaleString('en-US');
        maxEl.textContent = cStr;
        pctEl.textContent = pct + '%';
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
    summaryZh: '暗黑金库复利收益卡，蓝色等宽美分滚轮逐帧向上滚动，同步发射彗星光脉并绘制平滑复合收益曲线。',
    summaryEn: 'Dark treasury APY card rolling luminous sky-blue cent digits upward with a horizontal comet pulse bar and smooth compound sparkline.',
    tags: ['微交互', '暗黑质感', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'apyRate', labelZh: '年化收益率', labelEn: 'APY Rate', type: 'range', defaultValue: 4.85, min: 2.0, max: 8.5, step: 0.05, unit: '%' },
      { key: 'tickBoost', labelZh: '演示倍率', labelEn: 'Tick Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.5, step: 0.25, unit: 'x' },
      { key: 'accent', labelZh: '收益光色', labelEn: 'Yield Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="ya-card" id="yaCard">
        <div class="ya-aura"></div>
        <div class="ya-apy mono" id="yaApy"><span class="ya-dot"></span>4.85% APY</div>
        <div class="ya-bal tabular">
          <span class="ya-curr">$</span>
          <span class="ya-main" id="yaMain">12,480.</span>
          <div class="ya-cents" id="yaCents"></div>
        </div>
        <div class="ya-pulse-rail">
          <div class="ya-comet" id="yaComet"></div>
        </div>
        <canvas class="ya-spark" id="yaSpark"></canvas>
      </div>
    `,
    css: `
      .ya-card {
        position: relative;
        width: 372px;
        max-width: 92vw;
        padding: 20px 24px 16px;
        border-radius: 22px;
        background: linear-gradient(180deg, #101622 0%, #090c14 100%);
        border: 1px solid rgba(148, 163, 184, 0.16);
        box-shadow: 0 28px 60px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.08);
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 12px;
        overflow: hidden;
        cursor: pointer;
      }
      .ya-aura {
        position: absolute;
        top: -46px;
        left: 50%;
        transform: translateX(-50%);
        width: 240px;
        height: 110px;
        background: radial-gradient(ellipse at center, color-mix(in srgb, var(--accent) 24%, transparent), transparent 72%);
        pointer-events: none;
      }
      .ya-apy {
        position: relative;
        z-index: 2;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 3.5px 11px;
        border-radius: 999px;
        font-size: 9.5px;
        font-weight: 700;
        letter-spacing: 0.1em;
        background: color-mix(in srgb, var(--accent) 12%, rgba(15, 23, 42, 0.8));
        color: color-mix(in srgb, var(--accent) 75%, #e0f2fe);
        border: 1px solid color-mix(in srgb, var(--accent) 28%, transparent);
      }
      .ya-dot {
        width: 5px;
        height: 5px;
        border-radius: 50%;
        background: var(--accent);
        box-shadow: 0 0 8px var(--accent);
      }
      .ya-bal {
        position: relative;
        z-index: 2;
        display: inline-flex;
        align-items: center;
        line-height: 1;
        margin: 2px 0 4px;
      }
      .ya-curr {
        font-size: 20px;
        font-weight: 600;
        color: #64748b;
        margin-right: 3px;
        transform: translateY(-4px);
      }
      .ya-main {
        font-size: 34px;
        font-weight: 700;
        letter-spacing: -0.035em;
        color: #f8fafc;
      }
      .ya-cents {
        display: inline-flex;
        height: 40px;
        overflow: hidden;
        mask-image: linear-gradient(to bottom, transparent, #000 18%, #000 82%, transparent);
        -webkit-mask-image: linear-gradient(to bottom, transparent, #000 18%, #000 82%, transparent);
      }
      .ya-col {
        width: 21px;
        height: 40px;
        overflow: hidden;
      }
      .ya-strip {
        display: flex;
        flex-direction: column;
        will-change: transform;
      }
      .ya-cell {
        height: 40px;
        line-height: 40px;
        font-size: 34px;
        font-weight: 700;
        letter-spacing: -0.03em;
        text-align: center;
        color: var(--accent);
        text-shadow: 0 0 18px color-mix(in srgb, var(--accent) 55%, transparent);
      }
      .ya-pulse-rail {
        position: relative;
        z-index: 2;
        width: 100%;
        height: 2px;
        border-radius: 999px;
        background: rgba(148, 163, 184, 0.14);
        overflow: visible;
      }
      .ya-comet {
        position: absolute;
        top: -1px;
        left: 0;
        width: 56px;
        height: 4px;
        border-radius: 999px;
        background: linear-gradient(90deg, transparent, color-mix(in srgb, var(--accent) 85%, #ffffff));
        box-shadow: 0 0 14px var(--accent);
        will-change: transform, opacity;
      }
      .ya-spark {
        position: relative;
        z-index: 2;
        width: 100%;
        height: 36px;
        display: block;
      }
    `,
    js: `
      const card = document.getElementById('yaCard');
      const apyEl = document.getElementById('yaApy');
      const mainEl = document.getElementById('yaMain');
      const centsWrap = document.getElementById('yaCents');
      const cometEl = document.getElementById('yaComet');
      const canvas = document.getElementById('yaSpark');
      const ctx = canvas.getContext('2d');

      const W = 324;
      const H = 36;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.scale(dpr, dpr);

      const strips = [];
      const springs = [];
      for (let c = 0; c < 2; c++) {
        const col = document.createElement('div');
        col.className = 'ya-col';
        const strip = document.createElement('div');
        strip.className = 'ya-strip';
        for (let d = 0; d <= 9; d++) {
          const cell = document.createElement('div');
          cell.className = 'ya-cell';
          cell.textContent = String(d);
          strip.appendChild(cell);
        }
        col.appendChild(strip);
        centsWrap.appendChild(col);
        strips.push(strip);
        springs.push(new FORMA.Spring(c === 0 ? 9 : 3, { stiffness: 135, damping: 20 }));
      }

      let totalCents = 1248093;
      let manualBump = 0;
      let lastTick = 0;

      function syncDigits(centsInt) {
        const whole = Math.floor(centsInt / 100);
        const rem = centsInt % 100;
        mainEl.textContent = whole.toLocaleString('en-US') + '.';
        springs[0].set(Math.floor(rem / 10));
        springs[1].set(rem % 10);
      }

      card.addEventListener('click', () => {
        manualBump += 1;
        syncDigits(totalCents + manualBump);
      });

      FORMA.onUpdate(({ reason }) => {
        if (reason === 'reset') {
          manualBump = 0;
          lastTick = 0;
          syncDigits(totalCents);
        }
      });

      syncDigits(totalCents);
      springs[0].snap(9);
      springs[1].snap(3);

      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        const apy = Number(FORMA.params.apyRate) || 4.85;
        const spd = Number(FORMA.params.tickBoost) || 1.0;
        const accent = String(FORMA.params.accent || '#38bdf8');

        apyEl.innerHTML = '<span class="ya-dot"></span>' + apy.toFixed(2) + '% APY';

        const tickPeriod = 1.25 / spd;
        const tickIdx = Math.floor(t / tickPeriod);
        if (tickIdx !== lastTick) {
          lastTick = tickIdx;
          syncDigits(totalCents + tickIdx + manualBump);
        }

        const railW = card.clientWidth - 48;
        const phase = (t % tickPeriod) / tickPeriod;
        const cx = phase * Math.max(120, railW - 56);
        cometEl.style.transform = 'translate3d(' + cx.toFixed(2) + 'px, 0, 0)';
        cometEl.style.opacity = Math.sin(phase * Math.PI).toFixed(3);

        for (let i = 0; i < 2; i++) {
          const dv = springs[i].step(dt);
          strips[i].style.transform = 'translate3d(0, ' + (-dv * 40).toFixed(2) + 'px, 0)';
        }

        ctx.clearRect(0, 0, W, H);
        const pts = 40;
        ctx.beginPath();
        let endY = 12;
        for (let i = 0; i <= pts; i++) {
          const u = i / pts;
          const x = u * (W - 8) + 2;
          const y = 30 - Math.pow(u, 1.35) * 20 - Math.sin(u * 4.5 + t * 0.9) * 1.4;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
          if (i === pts) endY = y;
        }
        ctx.strokeStyle = accent;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.lineTo(W - 6, H);
        ctx.lineTo(2, H);
        ctx.closePath();
        const grad = ctx.createLinearGradient(0, 6, 0, H);
        grad.addColorStop(0, accent);
        grad.addColorStop(1, 'transparent');
        ctx.globalAlpha = 0.16;
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.globalAlpha = 1;

        ctx.beginPath();
        ctx.arc(W - 6, endY, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = '#e0f2fe';
        ctx.shadowColor = accent;
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowBlur = 0;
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
    summaryZh: '暗黑金融质感双向分账卡片，拖拽发光中心滑钮实时重分配 Share A / Share B 占比徽章与精确金额。',
    summaryEn: 'Dark obsidian 2-way split bill card with glowing center slider rebalancing Share A and Share B percentage pills and live tabular amounts.',
    tags: ['微交互', '暗黑质感', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'billTotal', labelZh: '账单总额', labelEn: 'Total Bill', type: 'range', defaultValue: 100, min: 40, max: 500, step: 10, unit: '$' },
      { key: 'handleSnappy', labelZh: '滑块刚度', labelEn: 'Handle Stiffness', type: 'range', defaultValue: 220, min: 120, max: 420, step: 20 },
      { key: 'accent', labelZh: '主分账色', labelEn: 'Primary Share', type: 'color', defaultValue: '#3b82f6' },
    ],
    html: `
      <div class="sb-card" id="sbCard">
        <div class="sb-head mono">
          <div class="sb-h-left">
            <span class="sb-ico">◐</span>
            <span class="sb-title">SPLIT BILL</span>
            <span class="sb-way">2-WAY</span>
          </div>
          <div class="sb-h-right">TOTAL <strong class="tabular" id="sbTotal">$100.00</strong></div>
        </div>
        <div class="sb-grid">
          <div class="sb-tile a">
            <div class="sb-t-top mono">
              <span><i class="sb-dot a"></i>SHARE A</span>
              <span class="sb-pct a" id="sbP0">48%</span>
            </div>
            <div class="sb-amt tabular" id="sbA0">$48.17</div>
          </div>
          <div class="sb-tile b">
            <div class="sb-t-top mono">
              <span><i class="sb-dot b"></i>SHARE B</span>
              <span class="sb-pct b" id="sbP1">52%</span>
            </div>
            <div class="sb-amt tabular" id="sbA1">$51.83</div>
          </div>
        </div>
        <div class="sb-track-wrap" id="sbWrap">
          <div class="sb-track">
            <div class="sb-fill" id="sbFill"></div>
          </div>
          <div class="sb-knob" id="sbKnob"><span></span></div>
        </div>
        <div class="sb-axis mono">
          <span>25%</span><span>50%</span><span>75%</span>
        </div>
      </div>
    `,
    css: `
      .sb-card {
        width: 396px;
        max-width: 92vw;
        padding: 18px 20px 15px;
        border-radius: 22px;
        background: linear-gradient(180deg, #111623 0%, #0a0d16 100%);
        border: 1px solid rgba(148, 163, 184, 0.16);
        box-shadow: 0 26px 58px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.08);
        display: flex;
        flex-direction: column;
        gap: 13px;
        color: #f8fafc;
      }
      .sb-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 9.5px;
        letter-spacing: 0.1em;
        color: #64748b;
      }
      .sb-h-left {
        display: flex;
        align-items: center;
        gap: 6px;
      }
      .sb-ico {
        color: var(--accent);
        font-size: 11px;
      }
      .sb-title {
        color: #e2e8f0;
        font-weight: 700;
      }
      .sb-way {
        padding: 2px 6px;
        border-radius: 999px;
        font-size: 8.5px;
        font-weight: 700;
        background: color-mix(in srgb, var(--accent) 16%, transparent);
        color: color-mix(in srgb, var(--accent) 75%, #e0f2fe);
        border: 1px solid color-mix(in srgb, var(--accent) 28%, transparent);
      }
      .sb-h-right strong {
        color: #f8fafc;
        font-size: 10.5px;
        margin-left: 4px;
      }
      .sb-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 10px;
      }
      .sb-tile {
        padding: 12px 13px;
        border-radius: 14px;
        display: flex;
        flex-direction: column;
        gap: 7px;
      }
      .sb-tile.a {
        background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 24%, rgba(15, 23, 42, 0.78)) 0%, color-mix(in srgb, var(--accent) 12%, rgba(11, 16, 28, 0.84)) 100%);
        border: 1px solid color-mix(in srgb, var(--accent) 44%, transparent);
        box-shadow: inset 0 1px 0 color-mix(in srgb, var(--accent) 32%, transparent), 0 8px 22px color-mix(in srgb, var(--accent) 14%, transparent);
      }
      .sb-tile.b {
        background: rgba(255, 255, 255, 0.04);
        border: 1px solid rgba(148, 163, 184, 0.14);
      }
      .sb-t-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 8.5px;
        font-weight: 700;
        letter-spacing: 0.09em;
        color: #94a3b8;
      }
      .sb-dot {
        display: inline-block;
        width: 5px;
        height: 5px;
        border-radius: 50%;
        margin-right: 5px;
        vertical-align: middle;
      }
      .sb-dot.a { background: var(--accent); box-shadow: 0 0 6px var(--accent); }
      .sb-dot.b { background: #94a3b8; }
      .sb-pct {
        padding: 2px 6px;
        border-radius: 999px;
        font-size: 8.5px;
        font-weight: 700;
      }
      .sb-pct.a {
        background: color-mix(in srgb, var(--accent) 22%, transparent);
        color: #93c5fd;
      }
      .sb-pct.b {
        background: rgba(255, 255, 255, 0.08);
        color: #cbd5e1;
      }
      .sb-amt {
        font-size: 24px;
        font-weight: 700;
        letter-spacing: -0.03em;
        color: #f8fafc;
        line-height: 1.05;
      }
      .sb-track-wrap {
        position: relative;
        height: 28px;
        display: flex;
        align-items: center;
        cursor: ew-resize;
        touch-action: none;
        margin-top: 2px;
      }
      .sb-track {
        width: 100%;
        height: 7px;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.09);
        overflow: hidden;
      }
      .sb-fill {
        height: 100%;
        width: 48%;
        border-radius: 999px;
        background: linear-gradient(90deg, var(--accent), #38bdf8);
        box-shadow: 0 0 16px color-mix(in srgb, var(--accent) 55%, transparent);
        will-change: width;
      }
      .sb-knob {
        position: absolute;
        top: 50%;
        left: 0;
        width: 24px;
        height: 24px;
        border-radius: 50%;
        background: radial-gradient(circle at 35% 30%, #1e293b 0%, #0b1120 100%);
        border: 2.5px solid #93c5fd;
        box-shadow: 0 0 26px 4px color-mix(in srgb, var(--accent) 76%, transparent), 0 0 54px 10px color-mix(in srgb, var(--accent) 32%, transparent), 0 4px 12px rgba(0, 0, 0, 0.55);
        display: flex;
        align-items: center;
        justify-content: center;
        will-change: transform;
      }
      .sb-knob span {
        width: 2px;
        height: 8px;
        border-radius: 999px;
        background: #e0f2fe;
      }
      .sb-axis {
        display: flex;
        justify-content: space-around;
        font-size: 8.5px;
        color: #475569;
        margin-top: -5px;
      }
    `,
    js: `
      const card = document.getElementById('sbCard');
      const wrap = document.getElementById('sbWrap');
      const totalEl = document.getElementById('sbTotal');
      const fillEl = document.getElementById('sbFill');
      const knobEl = document.getElementById('sbKnob');
      const a0 = document.getElementById('sbA0');
      const a1 = document.getElementById('sbA1');
      const p0 = document.getElementById('sbP0');
      const p1 = document.getElementById('sbP1');

      const idle = FORMA.createIdleController(card, 2300);
      const sp = new FORMA.Spring(0.4817, { stiffness: 220, damping: 24 });
      let dragging = false;

      function setFromX(clientX) {
        const r = wrap.getBoundingClientRect();
        const u = FORMA.clamp((clientX - r.left) / (r.width || 1), 0.12, 0.88);
        sp.set(u);
      }

      wrap.addEventListener('pointerdown', (e) => {
        dragging = true;
        wrap.setPointerCapture(e.pointerId);
        idle.markInput();
        setFromX(e.clientX);
      });
      wrap.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        setFromX(e.clientX);
      });
      const stopDrag = () => { dragging = false; };
      wrap.addEventListener('pointerup', stopDrag);
      wrap.addEventListener('pointercancel', stopDrag);

      FORMA.onUpdate(() => {
        sp.stiffness = Number(FORMA.params.handleSnappy) || 220;
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        if (idle.idle && !dragging) {
          const cyc = t % 4.6;
          let target = 0.4817;
          if (cyc < 0.85) target = 0.4817;
          else if (cyc < 1.65) target = 0.6006;
          else if (cyc < 2.55) target = 0.6612;
          else if (cyc < 3.55) target = 0.3968;
          else target = 0.3413;
          sp.set(target);
        }

        const v = FORMA.clamp(sp.step(dt), 0.1, 0.9);
        const rw = wrap.clientWidth || 356;
        fillEl.style.width = (v * 100).toFixed(2) + '%';
        knobEl.style.transform = 'translate3d(' + (v * rw - 12).toFixed(2) + 'px, -50%, 0)';

        const total = Number(FORMA.params.billTotal) || 100;
        totalEl.textContent = '$' + total.toFixed(2);
        const amtA = total * v;
        const amtB = total - amtA;
        const pctA = Math.round(v * 100);
        a0.textContent = '$' + amtA.toFixed(2);
        a1.textContent = '$' + amtB.toFixed(2);
        p0.textContent = pctA + '%';
        p1.textContent = (100 - pctA) + '%';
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
    summaryZh: '浅色拉丝钛金属卡一键冰封，冰晶霜面与斜向寒光扫过卡面，搭配底部极简冰封拨动开关。',
    summaryEn: 'Brushed light titanium card crystallizing under an icy frost glaze with crystalline flakes, diagonal specular sheen, and a sleek Freeze pill switch.',
    tags: ['微交互', '弹簧动画', '卡片', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'frostIntensity', labelZh: '冰霜浓度', labelEn: 'Frost Density', type: 'range', defaultValue: 0.88, min: 0.35, max: 1.0, step: 0.05 },
      { key: 'shimmerSpeed', labelZh: '寒光流速', labelEn: 'Shimmer Speed', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.0, step: 0.1, unit: 'x' },
      { key: 'accent', labelZh: '冰晶色', labelEn: 'Frost Tint', type: 'color', defaultValue: '#0284c7' },
    ],
    html: `
      <div class="cf-stage" id="cfStage">
        <div class="cf-card frozen" id="cfCard">
          <div class="cf-top">
            <div class="cf-chip-row">
              <div class="cf-chip"></div>
              <svg class="cf-nfc" viewBox="0 0 18 18" width="14" height="14" fill="none">
                <path d="M5.5 6.5a4 4 0 0 1 0 5M8.5 4.5a7 7 0 0 1 0 9M11.5 2.8a9.5 9.5 0 0 1 0 12.4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
              </svg>
            </div>
            <div class="cf-net"><span></span><span></span></div>
          </div>
          <div class="cf-num mono">•••• &nbsp;•••• &nbsp;•••• &nbsp;<strong>4829</strong></div>
          <div class="cf-bottom">
            <div class="cf-holder-grp">
              <span class="cf-meta mono">METAL CARD</span>
              <span class="cf-holder">FORMA STUDIO</span>
            </div>
            <span class="cf-exp mono">09 / 29</span>
          </div>
          <canvas class="cf-frost" id="cfFrost"></canvas>
        </div>
        <button class="cf-toggle frozen" id="cfBtn" type="button">
          <span class="cf-flake">❄</span>
          <span class="cf-tgl-lbl">Freeze</span>
          <span class="cf-sw"><i class="cf-sw-knob"></i></span>
        </button>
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
        width: 304px;
        height: 184px;
        padding: 18px 20px;
        border-radius: 20px;
        background: linear-gradient(145deg, #ffffff 0%, #f1f5f9 55%, #e6edf5 100%);
        border: 1.5px solid #e2e8f0;
        box-shadow: 0 18px 42px rgba(15, 23, 42, 0.08), inset 0 1px 0 #ffffff;
        color: #1e293b;
        overflow: hidden;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        cursor: pointer;
        will-change: transform;
        transition: border-color 300ms ease, box-shadow 300ms ease;
      }
      .cf-card.frozen {
        border-color: color-mix(in srgb, var(--accent) 52%, #bae6fd);
        box-shadow: 0 20px 46px color-mix(in srgb, var(--accent) 24%, transparent), 0 0 0 3px color-mix(in srgb, var(--accent) 10%, transparent), inset 0 1px 0 rgba(255, 255, 255, 0.9);
      }
      .cf-top, .cf-bottom {
        position: relative;
        z-index: 2;
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      .cf-chip-row {
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .cf-chip {
        width: 34px;
        height: 24px;
        border-radius: 5px;
        background: linear-gradient(135deg, #e2e8f0, #cbd5e1);
        border: 1px solid rgba(148, 163, 184, 0.45);
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.7);
      }
      .cf-nfc { color: #94a3b8; }
      .cf-net {
        display: flex;
        align-items: center;
      }
      .cf-net span {
        width: 17px;
        height: 17px;
        border-radius: 50%;
        border: 1.4px solid #cbd5e1;
      }
      .cf-net span:last-child { margin-left: -7px; }
      .cf-num {
        position: relative;
        z-index: 2;
        font-size: 14.5px;
        letter-spacing: 0.1em;
        color: #94a3b8;
      }
      .cf-num strong {
        color: #1e293b;
        font-weight: 700;
      }
      .cf-holder-grp {
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      .cf-meta {
        font-size: 7.5px;
        letter-spacing: 0.12em;
        color: #94a3b8;
      }
      .cf-holder {
        font-size: 9.5px;
        font-weight: 700;
        letter-spacing: 0.08em;
        color: #475569;
      }
      .cf-exp {
        font-size: 10px;
        font-weight: 600;
        color: #64748b;
      }
      .cf-frost {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        z-index: 4;
        pointer-events: none;
        border-radius: 19px;
      }
      .cf-toggle {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 6px 8px 6px 13px;
        border-radius: 999px;
        background: #ffffff;
        border: 1px solid #e2e8f0;
        box-shadow: 0 10px 24px rgba(15, 23, 42, 0.07);
        cursor: pointer;
        color: #475569;
        font-size: 11.5px;
        font-weight: 600;
        transition: border-color 240ms ease, box-shadow 240ms ease, color 240ms ease;
      }
      .cf-toggle.frozen {
        border-color: color-mix(in srgb, var(--accent) 36%, #bae6fd);
        color: var(--accent);
        box-shadow: 0 10px 24px color-mix(in srgb, var(--accent) 16%, transparent);
      }
      .cf-flake { font-size: 12px; }
      .cf-sw {
        position: relative;
        width: 34px;
        height: 19px;
        border-radius: 999px;
        background: #e2e8f0;
        transition: background 240ms ease;
      }
      .cf-toggle.frozen .cf-sw { background: var(--accent); }
      .cf-sw-knob {
        position: absolute;
        top: 2px;
        left: 2px;
        width: 15px;
        height: 15px;
        border-radius: 50%;
        background: #ffffff;
        box-shadow: 0 2px 4px rgba(15, 23, 42, 0.2);
        transition: transform 240ms cubic-bezier(0.2, 0.9, 0.3, 1.2);
      }
      .cf-toggle.frozen .cf-sw-knob { transform: translateX(15px); }
    `,
    js: `
      const stageEl = document.getElementById('cfStage');
      const card = document.getElementById('cfCard');
      const btn = document.getElementById('cfBtn');
      const canvas = document.getElementById('cfFrost');
      const ctx = canvas.getContext('2d');

      const W = 304;
      const H = 184;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.scale(dpr, dpr);

      const flakes = [
        { x: 54, y: 42, r: 9 }, { x: 146, y: 36, r: 7 }, { x: 248, y: 58, r: 10 },
        { x: 96, y: 128, r: 8 }, { x: 212, y: 136, r: 9 }, { x: 266, y: 146, r: 6 },
        { x: 38, y: 148, r: 7 }
      ];

      function drawSnowflake(x, y, r, alpha) {
        ctx.save();
        ctx.translate(x, y);
        ctx.strokeStyle = 'rgba(255, 255, 255, ' + alpha.toFixed(3) + ')';
        ctx.lineWidth = 1.1;
        for (let i = 0; i < 6; i++) {
          ctx.rotate(Math.PI / 3);
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(0, -r);
          ctx.moveTo(0, -r * 0.55);
          ctx.lineTo(-r * 0.24, -r * 0.78);
          ctx.moveTo(0, -r * 0.55);
          ctx.lineTo(r * 0.24, -r * 0.78);
          ctx.stroke();
        }
        ctx.restore();
      }

      const idle = FORMA.createIdleController(stageEl, 2400);
      const freezeSpring = new FORMA.Spring(0, { stiffness: 150, damping: 22 });
      const bumpSpring = new FORMA.Spring(1, { stiffness: 360, damping: 18 });
      let frozen = false;
      let lastPhase = 0;

      function setFrozen(next) {
        frozen = next;
        freezeSpring.set(frozen ? 1 : 0);
        bumpSpring.impulse(frozen ? -1.2 : 1.2);
        card.classList.toggle('frozen', frozen);
        btn.classList.toggle('frozen', frozen);
      }

      setFrozen(false);
      freezeSpring.snap(0);

      btn.addEventListener('click', () => { idle.markInput(); setFrozen(!frozen); });
      card.addEventListener('click', () => { idle.markInput(); setFrozen(!frozen); });

      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        const density = Number(FORMA.params.frostIntensity) || 0.88;
        const spd = Number(FORMA.params.shimmerSpeed) || 1.0;

        if (idle.idle) {
          const cyc = t % 4.8;
          const phase = cyc >= 0.85 && cyc < 3.9 ? 1 : 0;
          if (phase !== lastPhase) {
            lastPhase = phase;
            setFrozen(phase === 1);
          }
        }

        const f = FORMA.clamp(freezeSpring.step(dt), 0, 1);
        const sc = bumpSpring.step(dt);
        card.style.transform = 'scale(' + sc.toFixed(4) + ')';

        ctx.clearRect(0, 0, W, H);
        if (f > 0.005) {
          // Pale luminous ice glaze
          const g = ctx.createLinearGradient(0, 0, W, H);
          g.addColorStop(0, 'rgba(224, 242, 254, ' + (0.38 * f * density).toFixed(3) + ')');
          g.addColorStop(0.5, 'rgba(186, 230, 253, ' + (0.48 * f * density).toFixed(3) + ')');
          g.addColorStop(1, 'rgba(125, 211, 252, ' + (0.44 * f * density).toFixed(3) + ')');
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, W, H);

          // Corner frost vignette
          const edge = ctx.createRadialGradient(W * 0.5, H * 0.5, 44, W * 0.5, H * 0.5, 195);
          edge.addColorStop(0, 'rgba(255, 255, 255, 0)');
          edge.addColorStop(1, 'rgba(125, 211, 252, ' + (0.42 * f * density).toFixed(3) + ')');
          ctx.fillStyle = edge;
          ctx.fillRect(0, 0, W, H);

          // Delicate snowflakes
          for (let i = 0; i < flakes.length; i++) {
            const fl = flakes[i];
            drawSnowflake(fl.x, fl.y, fl.r, 0.72 * f * density);
          }

          // Diagonal specular frost sweep peaking around t=1.30s
          const sweepPhase = ((t * spd * 0.52) + 0.16) % 1.4;
          const sx = (sweepPhase - 0.2) * (W + 180) - 60;
          const sheen = ctx.createLinearGradient(sx - 55, 0, sx + 55, H);
          sheen.addColorStop(0, 'rgba(255, 255, 255, 0)');
          sheen.addColorStop(0.5, 'rgba(255, 255, 255, ' + (0.62 * f).toFixed(3) + ')');
          sheen.addColorStop(1, 'rgba(255, 255, 255, 0)');
          ctx.fillStyle = sheen;
          ctx.fillRect(0, 0, W, H);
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
    summaryZh: '暗黑玻璃储蓄金库容器，内部双层钴蓝液态波浪与悬浮气泡随进度实时起伏，点击金库注资触发涌浪。',
    summaryEn: 'Dark obsidian glass reserve vault filling with dual-layer glowing cobalt waves, rising micro-bubbles, and live funded pill.',
    tags: ['微交互', '暗黑质感', '弹簧动画', '卡片', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'waveAmp', labelZh: '液面波幅', labelEn: 'Wave Amplitude', type: 'range', defaultValue: 5.0, min: 2, max: 10, step: 0.5, unit: 'px' },
      { key: 'goalAmount', labelZh: '目标金额', labelEn: 'Goal Amount', type: 'range', defaultValue: 10000, min: 2000, max: 25000, step: 1000, unit: '$' },
      { key: 'accent', labelZh: '液体色调', labelEn: 'Liquid Color', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
      <div class="sj-vault" id="sjCard">
        <canvas class="sj-canvas" id="sjCanvas"></canvas>
        <div class="sj-top mono">
          <div class="sj-tag"><span class="sj-dot"></span>RESERVE VAULT</div>
          <div class="sj-goal">
            <span class="sj-g-lbl">GOAL</span>
            <strong class="tabular" id="sjGoal">$10,000</strong>
          </div>
        </div>
        <div class="sj-goal-line"></div>
        <div class="sj-center">
          <div class="sj-amt tabular" id="sjAmt">$5,330</div>
          <div class="sj-pill mono" id="sjPill"><span class="sj-p-dot"></span>53% FUNDED</div>
        </div>
      </div>
    `,
    css: `
      .sj-vault {
        position: relative;
        width: 316px;
        height: 208px;
        border-radius: 24px;
        background: linear-gradient(180deg, #0d1320 0%, #070a12 100%);
        border: 1.5px solid rgba(148, 163, 184, 0.18);
        box-shadow: 0 28px 60px rgba(0, 0, 0, 0.65), 0 0 36px color-mix(in srgb, var(--accent) 16%, transparent), inset 0 1px 0 rgba(255, 255, 255, 0.1);
        overflow: hidden;
        cursor: pointer;
        user-select: none;
        will-change: transform;
      }
      .sj-canvas {
        position: absolute;
        inset: 0;
        width: 316px;
        height: 208px;
        display: block;
      }
      .sj-top {
        position: relative;
        z-index: 3;
        padding: 14px 16px 0;
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
      }
      .sj-tag {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-size: 8.5px;
        font-weight: 700;
        letter-spacing: 0.12em;
        color: #94a3b8;
      }
      .sj-dot {
        width: 5px;
        height: 5px;
        border-radius: 50%;
        background: #38bdf8;
        box-shadow: 0 0 8px #38bdf8;
      }
      .sj-goal {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: 2px;
      }
      .sj-g-lbl {
        font-size: 7.5px;
        letter-spacing: 0.12em;
        color: #475569;
      }
      .sj-goal strong {
        font-size: 9.5px;
        color: #cbd5e1;
        font-weight: 700;
      }
      .sj-goal-line {
        position: relative;
        z-index: 2;
        margin: 10px 16px 0;
        border-top: 1px dashed rgba(148, 163, 184, 0.18);
      }
      .sj-center {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 34px;
        z-index: 4;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 8px;
        pointer-events: none;
      }
      .sj-amt {
        font-size: 31px;
        font-weight: 800;
        letter-spacing: -0.035em;
        color: #ffffff;
        line-height: 1;
        text-shadow: 0 4px 18px rgba(4, 10, 26, 0.55);
      }
      .sj-pill {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 3.5px 10px;
        border-radius: 999px;
        background: rgba(7, 13, 28, 0.56);
        border: 1px solid rgba(125, 211, 252, 0.28);
        font-size: 8.5px;
        font-weight: 700;
        letter-spacing: 0.1em;
        color: #e0f2fe;
        backdrop-filter: blur(6px);
      }
      .sj-p-dot {
        width: 4.5px;
        height: 4.5px;
        border-radius: 50%;
        background: #38bdf8;
        box-shadow: 0 0 6px #38bdf8;
      }
    `,
    js: `
      const card = document.getElementById('sjCard');
      const canvas = document.getElementById('sjCanvas');
      const ctx = canvas.getContext('2d');
      const amtEl = document.getElementById('sjAmt');
      const pillEl = document.getElementById('sjPill');
      const goalEl = document.getElementById('sjGoal');

      const W = 316;
      const H = 208;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.scale(dpr, dpr);

      function hexToRgb(hex) {
        const c = (hex || '#2563eb').replace('#', '');
        const n = parseInt(c.length === 3 ? c.split('').map((x) => x + x).join('') : c, 16);
        if (Number.isNaN(n)) return [37, 99, 235];
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      const idle = FORMA.createIdleController(card, 2400);
      const fillSpring = new FORMA.Spring(0.533, { stiffness: 110, damping: 16 });
      const sloshSpring = new FORMA.Spring(0, { stiffness: 150, damping: 9 });
      let targetFill = 0.533;

      card.addEventListener('click', () => {
        idle.markInput();
        targetFill += 0.14;
        if (targetFill > 0.88) targetFill = 0.36;
        fillSpring.set(targetFill);
        sloshSpring.impulse(12);
      });

      const bubbles = [];
      for (let i = 0; i < 14; i++) {
        bubbles.push({
          x: 24 + ((i * 67) % (W - 48)),
          speed: 0.18 + (i % 5) * 0.055,
          phase: (i * 0.19) % 1,
          r: 1.2 + (i % 3) * 0.75
        });
      }

      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        const amp = Number(FORMA.params.waveAmp) || 5.0;
        const goal = Number(FORMA.params.goalAmount) || 10000;
        const rgb = hexToRgb(String(FORMA.params.accent || '#2563eb'));

        if (idle.idle) {
          const cyc = t % 4.6;
          if (cyc < 0.75) targetFill = 0.533;
          else if (cyc < 1.55) targetFill = 0.660;
          else if (cyc < 2.55) targetFill = 0.791;
          else if (cyc < 3.45) targetFill = 0.777;
          else targetFill = 0.58;
          fillSpring.set(targetFill);
        }

        const f = FORMA.clamp(fillSpring.step(dt), 0.15, 0.90);
        const slosh = sloshSpring.step(dt);
        const baseY = H * (1 - f * 0.86);

        ctx.clearRect(0, 0, W, H);

        // Back wave layer
        ctx.beginPath();
        ctx.moveTo(0, H);
        for (let x = 0; x <= W; x += 6) {
          const y = baseY - 3 + Math.sin(x * 0.028 - t * 2.2) * (amp * 0.7 + Math.abs(slosh) * 0.3);
          ctx.lineTo(x, y);
        }
        ctx.lineTo(W, H);
        ctx.closePath();
        ctx.fillStyle = 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',0.32)';
        ctx.fill();

        // Front deep liquid gradient
        const liqGrad = ctx.createLinearGradient(0, baseY - 8, 0, H);
        liqGrad.addColorStop(0, 'rgba(56, 189, 248, 0.92)');
        liqGrad.addColorStop(0.28, 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',0.92)');
        liqGrad.addColorStop(1, 'rgba(11, 26, 66, 0.98)');

        ctx.beginPath();
        ctx.moveTo(0, H);
        const crestPts = [];
        for (let x = 0; x <= W; x += 4) {
          const y = baseY + Math.sin(x * 0.024 + t * 2.7) * (amp + Math.abs(slosh) * 0.42) + Math.cos(x * 0.045 - t * 1.6) * (amp * 0.35);
          ctx.lineTo(x, y);
          crestPts.push([x, y]);
        }
        ctx.lineTo(W, H);
        ctx.closePath();
        ctx.fillStyle = liqGrad;
        ctx.fill();

        // Bright luminous meniscus rim along crest
        ctx.save();
        ctx.beginPath();
        for (let i = 0; i < crestPts.length; i++) {
          if (i === 0) ctx.moveTo(crestPts[i][0], crestPts[i][1]);
          else ctx.lineTo(crestPts[i][0], crestPts[i][1]);
        }
        ctx.strokeStyle = 'rgba(186, 230, 253, 0.9)';
        ctx.lineWidth = 1.6;
        ctx.shadowColor = 'rgba(56, 189, 248, 0.9)';
        ctx.shadowBlur = 10;
        ctx.stroke();
        ctx.restore();

        // Rising micro-bubbles
        ctx.fillStyle = '#e0f2fe';
        for (let i = 0; i < bubbles.length; i++) {
          const b = bubbles[i];
          const p = (t * b.speed + b.phase) % 1;
          const by = H - 6 - p * (H - baseY - 12);
          const bx = b.x + Math.sin(t * 2.1 + i) * 4;
          if (by > baseY + 10) {
            ctx.globalAlpha = Math.sin(p * Math.PI) * 0.48;
            ctx.beginPath();
            ctx.arc(bx, by, b.r, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.globalAlpha = 1;

        const saved = Math.round((f * goal) / 10) * 10;
        const pct = Math.round(f * 100);
        amtEl.textContent = '$' + saved.toLocaleString('en-US');
        pillEl.innerHTML = '<span class="sj-p-dot"></span>' + pct + '% FUNDED';
        goalEl.textContent = '$' + goal.toLocaleString('en-US');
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
    summaryZh: '极简纯白双向账户汇款胶囊，发光蓝金额胶囊携流光尾迹由 Checking 滑向 Savings 并在入账瞬间点亮确认。',
    summaryEn: 'Crisp light Checking -> Savings transfer pill gliding a luminous blue $2,500 packet across directional chevrons into Credited confirmation.',
    tags: ['微交互', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'streamSpeed', labelZh: '汇款流速', labelEn: 'Stream Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1, unit: 'x' },
      { key: 'amountUsd', labelZh: '转账金额', labelEn: 'Amount', type: 'range', defaultValue: 2500, min: 500, max: 9500, step: 500, unit: '$' },
      { key: 'accent', labelZh: '流光色', labelEn: 'Stream Color', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
      <div class="wt-pill" id="wtPill">
        <div class="wt-node" id="wtSrc">
          <svg class="wt-ico" viewBox="0 0 18 18" width="13" height="13" fill="none">
            <rect x="2.2" y="4.2" width="13.6" height="9.6" rx="2" stroke="currentColor" stroke-width="1.4"/>
            <path d="M2.2 7.4h13.6" stroke="currentColor" stroke-width="1.3"/>
          </svg>
          <span class="wt-name">Checking</span>
          <span class="wt-acc mono">•• 4821</span>
        </div>
        <div class="wt-lane" id="wtLane">
          <div class="wt-trail" id="wtTrail"></div>
          <div class="wt-chevrons" id="wtChevs">
            <span>›</span><span>›</span><span>›</span><span>›</span><span>›</span>
          </div>
          <div class="wt-packet tabular" id="wtPacket">
            <span class="wt-ck" id="wtCk">✓</span>
            <span id="wtAmt">$2,500</span>
          </div>
        </div>
        <div class="wt-node" id="wtDst">
          <svg class="wt-ico" viewBox="0 0 18 18" width="13" height="13" fill="none">
            <rect x="2.8" y="3.2" width="12.4" height="11.6" rx="2.4" stroke="currentColor" stroke-width="1.4"/>
            <circle cx="9" cy="9" r="2.1" stroke="currentColor" stroke-width="1.3"/>
          </svg>
          <span class="wt-name">Savings</span>
          <span class="wt-acc mono" id="wtDstSub">•• 9042</span>
        </div>
      </div>
    `,
    css: `
      .wt-pill {
        width: 404px;
        max-width: 93vw;
        height: 72px;
        padding: 7px 9px;
        border-radius: 999px;
        background: var(--card-bg, #ffffff);
        border: 1px solid #e2e8f0;
        box-shadow: 0 18px 44px rgba(15, 23, 42, 0.08), 0 2px 6px rgba(15, 23, 42, 0.03);
        display: flex;
        align-items: center;
        gap: 8px;
        cursor: pointer;
        user-select: none;
      }
      [data-theme="dark"] .wt-pill {
        border-color: rgba(255, 255, 255, 0.12);
      }
      .wt-node {
        width: 96px;
        height: 100%;
        border-radius: 999px;
        background: #f8fafc;
        border: 1px solid #e2e8f0;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 1px;
        flex-shrink: 0;
        transition: border-color 240ms ease, background 240ms ease, box-shadow 240ms ease;
      }
      [data-theme="dark"] .wt-node {
        background: rgba(255, 255, 255, 0.06);
        border-color: rgba(255, 255, 255, 0.1);
      }
      .wt-node.lit {
        background: color-mix(in srgb, var(--accent) 9%, #ffffff);
        border-color: color-mix(in srgb, var(--accent) 52%, #93c5fd);
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 10%, transparent);
      }
      .wt-ico { color: #64748b; margin-bottom: 1px; }
      .wt-node.lit .wt-ico { color: var(--accent); }
      .wt-name {
        font-size: 10.5px;
        font-weight: 700;
        color: var(--ink, #0f172a);
        line-height: 1.1;
      }
      .wt-acc {
        font-size: 8px;
        font-weight: 600;
        color: #94a3b8;
        letter-spacing: 0.04em;
      }
      .wt-node.lit .wt-acc { color: var(--accent); }
      .wt-lane {
        position: relative;
        flex: 1;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .wt-trail {
        position: absolute;
        left: 2px;
        top: 50%;
        height: 2px;
        width: 0;
        margin-top: -1px;
        border-radius: 999px;
        background: linear-gradient(90deg, transparent, color-mix(in srgb, var(--accent) 65%, #38bdf8));
        pointer-events: none;
      }
      .wt-chevrons {
        display: flex;
        align-items: center;
        gap: 11px;
        font-size: 13px;
        font-weight: 700;
        color: #cbd5e1;
        pointer-events: none;
      }
      .wt-chevrons span {
        transition: color 180ms ease, opacity 180ms ease;
      }
      .wt-chevrons span.on {
        color: var(--accent);
        opacity: 1;
      }
      .wt-packet {
        position: absolute;
        left: 0;
        top: 50%;
        padding: 6px 12px;
        border-radius: 999px;
        background: #ffffff;
        border: 1px solid #e2e8f0;
        color: #0f172a;
        font-size: 11px;
        font-weight: 700;
        display: inline-flex;
        align-items: center;
        gap: 4px;
        box-shadow: 0 6px 16px rgba(15, 23, 42, 0.08);
        will-change: transform;
        transition: background 240ms ease, color 240ms ease, border-color 240ms ease, box-shadow 240ms ease;
      }
      .wt-packet.active {
        background: linear-gradient(135deg, #38bdf8 0%, color-mix(in srgb, var(--accent) 82%, #3b82f6) 55%, var(--accent) 100%);
        border-color: transparent;
        color: #ffffff;
        box-shadow: 0 0 28px 6px color-mix(in srgb, var(--accent) 36%, transparent), 0 10px 28px color-mix(in srgb, var(--accent) 52%, transparent), inset 0 1px 1px rgba(255, 255, 255, 0.45);
      }
      .wt-ck {
        display: none;
        font-size: 10px;
        font-weight: 800;
      }
      .wt-packet.done .wt-ck { display: inline; }
    `,
    js: `
      const pill = document.getElementById('wtPill');
      const lane = document.getElementById('wtLane');
      const trail = document.getElementById('wtTrail');
      const packet = document.getElementById('wtPacket');
      const amtEl = document.getElementById('wtAmt');
      const srcEl = document.getElementById('wtSrc');
      const dstEl = document.getElementById('wtDst');
      const dstSub = document.getElementById('wtDstSub');
      const chevs = Array.from(document.querySelectorAll('#wtChevs span'));

      let manualClock = -1;
      pill.addEventListener('click', () => { manualClock = 0.9; });

      FORMA.createLoop(({ dt, elapsed }) => {
        const spd = Number(FORMA.params.streamSpeed) || 1.0;
        const usd = Number(FORMA.params.amountUsd) || 2500;
        amtEl.textContent = '$' + usd.toLocaleString('en-US');

        let lt;
        if (manualClock >= 0) {
          manualClock += dt * spd;
          if (manualClock >= 4.4) manualClock = -1;
          lt = manualClock >= 0 ? manualClock : ((elapsed * spd) % 4.4);
        } else {
          lt = (Math.max(0, elapsed) * spd) % 4.4;
        }

        // 0..0.9s: idle at left white
        // 0.9..1.55s: ignite blue & start launch
        // 1.55..3.05s: glide smoothly to right
        // 3.05..4.4s: landed with checkmark + Credited
        const active = lt >= 0.9;
        const rawP = FORMA.clamp((lt - 1.15) / 1.9, 0, 1);
        const eased = rawP < 0.5 ? 2 * rawP * rawP : 1 - Math.pow(-2 * rawP + 2, 2) / 2;
        const done = lt >= 3.02;

        const laneW = lane.clientWidth || 184;
        const pktW = packet.offsetWidth || 68;
        const maxX = Math.max(0, laneW - pktW);
        const x = eased * maxX;

        packet.classList.toggle('active', active);
        packet.classList.toggle('done', done);
        packet.style.transform = 'translate3d(' + x.toFixed(2) + 'px, -50%, 0)';

        trail.style.width = (active ? (x + pktW * 0.35) : 0).toFixed(2) + 'px';
        trail.style.opacity = active ? '0.9' : '0';

        srcEl.classList.toggle('lit', !done && active && rawP < 0.25);
        dstEl.classList.toggle('lit', done);
        dstSub.textContent = done ? 'Credited' : '•• 9042';

        for (let i = 0; i < chevs.length; i++) {
          const u = (i + 0.5) / chevs.length;
          chevs[i].classList.toggle('on', active && u <= eased + 0.14);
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
    summaryZh: '暗黑悬浮双币胶囊槽位，中置发光翻转圆钮旋转 180° 并驱动 EUR 与 USD 槽位物理交叉互换。',
    summaryEn: 'Dark obsidian dual-currency pill pair with a glowing center swap orb rotating 180° and physically cross-swapping EUR and USD slots.',
    tags: ['微交互', '暗黑质感', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'usdAmount', labelZh: '基准美元', labelEn: 'USD Amount', type: 'range', defaultValue: 49, min: 10, max: 500, step: 1, unit: '$' },
      { key: 'fxRate', labelZh: 'USD→EUR汇率', labelEn: 'FX Rate', type: 'range', defaultValue: 0.9224, min: 0.75, max: 1.15, step: 0.01 },
      { key: 'accent', labelZh: '翻转光色', labelEn: 'Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="cs-stack" id="csCard">
        <div class="cs-slot top-focus" id="csSlotEur">
          <div class="cs-left">
            <span class="cs-badge" id="csBadgeEur">€</span>
            <span class="cs-code">EUR</span>
          </div>
          <span class="cs-num tabular" id="csValEur">€45.20</span>
        </div>
        <div class="cs-slot" id="csSlotUsd">
          <div class="cs-left">
            <span class="cs-badge" id="csBadgeUsd">$</span>
            <span class="cs-code">USD</span>
          </div>
          <span class="cs-num tabular" id="csValUsd">$49.00</span>
        </div>
        <button class="cs-swap" id="csSwap" type="button" aria-label="Swap currencies">
          <svg viewBox="0 0 20 20" width="19" height="19" fill="none">
            <path d="M5.2 8.4A5.1 5.1 0 0 1 14.3 6.5M14.8 11.6A5.1 5.1 0 0 1 5.7 13.5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>
            <path d="M12.1 6.7h2.5V4.2M7.9 13.3H5.4v2.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
      </div>
    `,
    css: `
      .cs-stack {
        position: relative;
        width: 332px;
        max-width: 92vw;
        height: 120px;
      }
      .cs-stack::before {
        content: "";
        position: absolute;
        left: 50%;
        top: 50%;
        transform: translate(-50%, -50%);
        width: 184px;
        height: 144px;
        background: radial-gradient(ellipse at center, color-mix(in srgb, var(--accent) 34%, transparent) 0%, color-mix(in srgb, var(--accent) 12%, transparent) 46%, transparent 74%);
        pointer-events: none;
        z-index: 3;
      }
      .cs-slot {
        position: absolute;
        left: 0;
        right: 0;
        height: 54px;
        padding: 0 18px;
        border-radius: 15px;
        background: linear-gradient(180deg, #131a28 0%, #0d121d 100%);
        border: 1px solid rgba(148, 163, 184, 0.16);
        box-shadow: 0 12px 26px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.06);
        display: flex;
        align-items: center;
        justify-content: space-between;
        color: #cbd5e1;
        will-change: transform;
        transition: border-color 240ms ease, box-shadow 240ms ease;
      }
      .cs-slot.top-focus {
        border-color: color-mix(in srgb, var(--accent) 34%, rgba(148, 163, 184, 0.2));
        box-shadow: 0 14px 30px rgba(0, 0, 0, 0.5), 0 0 22px color-mix(in srgb, var(--accent) 12%, transparent), inset 0 1px 0 rgba(255, 255, 255, 0.09);
        color: #f8fafc;
      }
      .cs-left {
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .cs-badge {
        width: 24px;
        height: 24px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.07);
        border: 1px solid rgba(148, 163, 184, 0.18);
        color: #94a3b8;
        font-size: 11px;
        font-weight: 700;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: background 240ms ease, color 240ms ease, border-color 240ms ease;
      }
      .cs-slot.top-focus .cs-badge {
        background: color-mix(in srgb, var(--accent) 18%, rgba(15, 23, 42, 0.8));
        border-color: color-mix(in srgb, var(--accent) 46%, transparent);
        color: var(--accent);
      }
      .cs-code {
        font-size: 11.5px;
        font-weight: 700;
        letter-spacing: 0.08em;
      }
      .cs-num {
        font-size: 14.5px;
        font-weight: 700;
        letter-spacing: -0.01em;
      }
      .cs-swap {
        position: absolute;
        left: 50%;
        top: 50%;
        z-index: 5;
        width: 42px;
        height: 42px;
        margin-left: -21px;
        margin-top: -21px;
        border-radius: 50%;
        border: 1.8px solid color-mix(in srgb, var(--accent) 82%, #bae6fd);
        background: radial-gradient(circle at 35% 30%, #162238 0%, #090f1c 100%);
        color: #f0f9ff;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        box-shadow: 0 0 30px 4px color-mix(in srgb, var(--accent) 62%, transparent), 0 0 56px color-mix(in srgb, var(--accent) 28%, transparent), 0 6px 18px rgba(0, 0, 0, 0.7), inset 0 1px 1px rgba(255, 255, 255, 0.25);
        will-change: transform;
      }
    `,
    js: `
      const card = document.getElementById('csCard');
      const swapBtn = document.getElementById('csSwap');
      const slotEur = document.getElementById('csSlotEur');
      const slotUsd = document.getElementById('csSlotUsd');
      const valEur = document.getElementById('csValEur');
      const valUsd = document.getElementById('csValUsd');

      const idle = FORMA.createIdleController(card, 2400);
      const swapSpring = new FORMA.Spring(0, { stiffness: 220, damping: 22 });
      const rotSpring = new FORMA.Spring(0, { stiffness: 240, damping: 20 });
      let swapped = false;
      let turns = 0;
      let lastPhase = 0;

      function syncAmounts() {
        const usd = Number(FORMA.params.usdAmount) || 49;
        const fx = Number(FORMA.params.fxRate) || 0.9224;
        valUsd.textContent = '$' + usd.toFixed(2);
        valEur.textContent = '€' + (usd * fx).toFixed(2);
      }

      function applySwap(next) {
        swapped = next;
        turns += 180;
        swapSpring.set(swapped ? 1 : 0);
        rotSpring.set(turns);
        slotEur.classList.toggle('top-focus', !swapped);
        slotUsd.classList.toggle('top-focus', swapped);
      }

      swapBtn.addEventListener('click', () => { idle.markInput(); applySwap(!swapped); });
      card.addEventListener('click', (e) => {
        if (e.target !== swapBtn) { idle.markInput(); applySwap(!swapped); }
      });

      FORMA.onUpdate(syncAmounts);
      syncAmounts();

      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        if (idle.idle) {
          const cyc = t % 4.8;
          const phase = cyc >= 2.4 ? 1 : 0;
          if (phase !== lastPhase) {
            lastPhase = phase;
            applySwap(phase === 1);
          }
        }
        const s = swapSpring.step(dt);
        const deg = rotSpring.step(dt);
        const yEur = s * 64;
        const yUsd = (1 - s) * 64;
        slotEur.style.transform = 'translate3d(0, ' + yEur.toFixed(2) + 'px, 0)';
        slotUsd.style.transform = 'translate3d(0, ' + yUsd.toFixed(2) + 'px, 0)';
        swapBtn.style.transform = 'rotate(' + deg.toFixed(1) + 'deg)';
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
    summaryZh: '极简纯白打孔优惠券胶囊，右侧票根沿虚线撕离偏转并点亮钴蓝 -20% ✓ 兑换态。',
    summaryEn: 'Clean notched SAVE20 coupon ticket peeling its right stub into a luminous cobalt -20% ✓ redeemed badge.',
    tags: ['微交互', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'peelTension', labelZh: '撕票弹性', labelEn: 'Peel Stiffness', type: 'range', defaultValue: 220, min: 130, max: 360, step: 15 },
      { key: 'discountLabel', labelZh: '优惠码', labelEn: 'Coupon Code', type: 'text', defaultValue: 'SAVE20' },
      { key: 'accent', labelZh: '票根高亮', labelEn: 'Accent', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
      <div class="cp-stage" id="cpStage">
        <div class="cp-ticket" id="cpTicket">
          <div class="cp-body" id="cpBody">
            <span class="cp-notch left"></span>
            <span class="cp-tag-ico">
              <svg viewBox="0 0 16 16" width="12" height="12" fill="none">
                <path d="M2.5 8.5V3.5a1 1 0 0 1 1-1h5l5 5-5 5-5-5Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/>
                <circle cx="5.7" cy="5.7" r="1" fill="currentColor"/>
              </svg>
            </span>
            <span class="cp-code mono" id="cpCode">SAVE20</span>
          </div>
          <button class="cp-stub" id="cpStub" type="button">
            <span class="cp-notch right"></span>
            <span class="cp-stub-txt" id="cpStubTxt">Apply</span>
          </button>
        </div>
      </div>
    `,
    css: `
      .cp-stage {
        perspective: 640px;
        cursor: pointer;
      }
      .cp-ticket {
        position: relative;
        width: 316px;
        height: 62px;
        display: flex;
        align-items: stretch;
        filter: drop-shadow(0 12px 24px rgba(15, 23, 42, 0.07));
      }
      .cp-body {
        position: relative;
        flex: 1;
        padding: 0 18px 0 22px;
        border-radius: 13px 4px 4px 13px;
        background: var(--card-bg, #ffffff);
        border: 1.5px solid #e2e8f0;
        border-right: 1.5px dashed #cbd5e1;
        display: flex;
        align-items: center;
        gap: 9px;
        transition: border-color 240ms ease, box-shadow 240ms ease;
      }
      .cp-body.redeemed {
        border-color: color-mix(in srgb, var(--accent) 56%, #93c5fd);
        border-right-color: color-mix(in srgb, var(--accent) 42%, #93c5fd);
        box-shadow: 0 8px 22px color-mix(in srgb, var(--accent) 14%, transparent);
      }
      .cp-tag-ico {
        width: 24px;
        height: 24px;
        border-radius: 50%;
        background: color-mix(in srgb, var(--accent) 11%, #ffffff);
        color: var(--accent);
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }
      .cp-code {
        font-size: 14.5px;
        font-weight: 800;
        letter-spacing: 0.08em;
        color: var(--ink, #0f172a);
      }
      .cp-stub {
        position: relative;
        width: 108px;
        border-radius: 4px 13px 13px 4px;
        border: 1.5px solid #e2e8f0;
        border-left: 0;
        background: #ffffff;
        color: #334155;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transform-origin: left center;
        will-change: transform;
        transition: background 260ms ease, border-color 260ms ease, color 260ms ease, box-shadow 260ms ease;
      }
      .cp-stub.primed {
        background: linear-gradient(135deg, color-mix(in srgb, var(--accent) 28%, #e0f2fe), color-mix(in srgb, var(--accent) 42%, #bfdbfe));
        border-color: color-mix(in srgb, var(--accent) 32%, transparent);
        color: color-mix(in srgb, var(--accent) 85%, #1e3a8a);
      }
      .cp-stub.redeemed {
        background: linear-gradient(135deg, #38bdf8 0%, color-mix(in srgb, var(--accent) 84%, #3b82f6) 52%, var(--accent) 100%);
        border-color: transparent;
        color: #ffffff;
        box-shadow: 0 10px 26px color-mix(in srgb, var(--accent) 42%, transparent);
      }
      .cp-stub-txt {
        font-size: 12px;
        font-weight: 700;
        letter-spacing: 0.02em;
      }
      .cp-notch {
        position: absolute;
        top: 50%;
        width: 12px;
        height: 12px;
        margin-top: -6px;
        border-radius: 50%;
        background: var(--stage-bg, #ffffff);
      }
      .cp-notch.left { left: -7px; border-right: 1.5px solid #e2e8f0; }
      .cp-body.redeemed .cp-notch.left { border-right-color: color-mix(in srgb, var(--accent) 56%, #93c5fd); }
      .cp-notch.right { right: -7px; border-left: 1.5px solid #e2e8f0; }
      .cp-stub.redeemed .cp-notch.right { border-left-color: transparent; }
    `,
    js: `
      const stageEl = document.getElementById('cpStage');
      const bodyEl = document.getElementById('cpBody');
      const stub = document.getElementById('cpStub');
      const stubTxt = document.getElementById('cpStubTxt');
      const codeEl = document.getElementById('cpCode');

      const idle = FORMA.createIdleController(stageEl, 2400);
      const peelSpring = new FORMA.Spring(0.28, { stiffness: 220, damping: 20 });
      let mode = 1; // 0 = resting, 1 = primed blue-tint, 2 = peeled -20% ✓
      let lastPhase = 1;

      function setMode(next) {
        mode = next;
        peelSpring.stiffness = Number(FORMA.params.peelTension) || 220;
        peelSpring.set(mode === 2 ? 1 : (mode === 1 ? 0.28 : 0));
        bodyEl.classList.toggle('redeemed', mode === 2);
        stub.classList.toggle('primed', mode === 1);
        stub.classList.toggle('redeemed', mode === 2);
        stubTxt.textContent = mode === 2 ? '-20% ✓' : 'Apply';
      }

      stageEl.addEventListener('click', () => {
        idle.markInput();
        setMode(mode === 2 ? 0 : 2);
      });

      FORMA.onUpdate(() => {
        codeEl.textContent = String(FORMA.params.discountLabel || 'SAVE20');
      });
      setMode(1);
      peelSpring.snap(0.28);

      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        if (idle.idle) {
          const cyc = t % 4.4;
          let phase = 1;
          if (cyc < 0.85) phase = 1;
          else if (cyc < 2.65) phase = 2;
          else if (cyc < 3.55) phase = 1;
          else phase = 0;
          if (phase !== lastPhase) {
            lastPhase = phase;
            setMode(phase);
          }
        }
        const p = FORMA.clamp(peelSpring.step(dt), 0, 1.25);
        const tx = p * 12;
        const ty = p * 5;
        const rotZ = p * 6.5;
        const rotY = -p * 14;
        stub.style.transform = 'translate3d(' + tx.toFixed(2) + 'px, ' + ty.toFixed(2) + 'px, 0) rotateY(' + rotY.toFixed(1) + 'deg) rotateZ(' + rotZ.toFixed(1) + 'deg)';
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
    summaryZh: '悬浮暗黑钛金属银行卡在 3D 空间优雅翻转 180°，背面磁条下方 CVV 842 区域点亮冰蓝聚光框。',
    summaryEn: 'Floating dark titanium payment card flipping 180° in 3D space to spotlight the glowing blue 842 CVV security box on the back.',
    tags: ['微交互', '暗黑质感', '弹簧动画', '卡片', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'flipStiffness', labelZh: '翻转刚度', labelEn: 'Flip Stiffness', type: 'range', defaultValue: 135, min: 80, max: 280, step: 15 },
      { key: 'tiltDepth', labelZh: '悬浮倾角', labelEn: 'Hover Tilt', type: 'range', defaultValue: 10, min: 4, max: 18, step: 2, unit: '°' },
      { key: 'accent', labelZh: '聚光环色', labelEn: 'Spotlight Color', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="cv-scene" id="cvWrap">
        <div class="cv-card" id="cvCard">
          <div class="cv-face cv-front">
            <div class="cv-f-top">
              <div class="cv-brand-mark"><span></span><span></span></div>
              <svg class="cv-nfc" viewBox="0 0 18 18" width="14" height="14" fill="none">
                <path d="M5.5 6.5a4 4 0 0 1 0 5M8.5 4.5a7 7 0 0 1 0 9M11.5 2.8a9.5 9.5 0 0 1 0 12.4" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>
              </svg>
            </div>
            <div class="cv-chip"></div>
            <div class="cv-f-bot mono">
              <span class="cv-num">•••• &nbsp;<strong>8492</strong></span>
              <span class="cv-exp">08/29</span>
            </div>
          </div>
          <div class="cv-face cv-back">
            <div class="cv-back-glow"></div>
            <div class="cv-mag"></div>
            <div class="cv-sig-row">
              <div class="cv-sig">
                <svg viewBox="0 0 130 24" width="110" height="20" fill="none">
                  <path d="M6 16c10-12 18 6 28-4s16 8 28-3 18 7 32-4 18 6 28-2" stroke="rgba(255,255,255,0.22)" stroke-width="1.3" stroke-linecap="round"/>
                </svg>
              </div>
              <div class="cv-cvv mono">842</div>
            </div>
            <div class="cv-lines">
              <span></span><span></span>
            </div>
          </div>
        </div>
      </div>
    `,
    css: `
      .cv-scene {
        width: 304px;
        height: 188px;
        perspective: 1000px;
        cursor: pointer;
      }
      .cv-card {
        position: relative;
        width: 100%;
        height: 100%;
        transform-style: preserve-3d;
        will-change: transform;
      }
      .cv-face {
        position: absolute;
        inset: 0;
        border-radius: 18px;
        backface-visibility: hidden;
        -webkit-backface-visibility: hidden;
        background: linear-gradient(145deg, #272f40 0%, #141924 48%, #0b0e16 100%);
        border: 1px solid rgba(255, 255, 255, 0.14);
        box-shadow: 0 26px 56px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.14);
        color: #f8fafc;
        overflow: hidden;
      }
      .cv-front {
        padding: 18px 20px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
      }
      .cv-f-top, .cv-f-bot {
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      .cv-brand-mark {
        display: flex;
        align-items: center;
      }
      .cv-brand-mark span {
        width: 16px;
        height: 16px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.16);
        border: 1px solid rgba(255, 255, 255, 0.22);
      }
      .cv-brand-mark span:last-child { margin-left: -6px; background: rgba(255, 255, 255, 0.08); }
      .cv-nfc { color: rgba(255, 255, 255, 0.36); }
      .cv-chip {
        width: 34px;
        height: 24px;
        border-radius: 5px;
        background: linear-gradient(135deg, #cbd5e1 0%, #94a3b8 55%, #64748b 100%);
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.65);
      }
      .cv-num {
        font-size: 13px;
        letter-spacing: 0.1em;
        color: #94a3b8;
      }
      .cv-num strong { color: #f8fafc; font-weight: 700; }
      .cv-exp { font-size: 9.5px; color: #64748b; }
      .cv-back {
        transform: rotateY(180deg);
        padding: 18px 0 20px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
      }
      .cv-back-glow {
        position: absolute;
        right: -12px;
        top: 50%;
        width: 150px;
        height: 110px;
        transform: translateY(-45%);
        background: radial-gradient(circle at center, color-mix(in srgb, var(--accent) 26%, transparent), transparent 72%);
        pointer-events: none;
      }
      .cv-mag {
        position: relative;
        z-index: 2;
        height: 32px;
        background: #05070c;
        border-top: 1px solid rgba(255, 255, 255, 0.05);
        border-bottom: 1px solid rgba(255, 255, 255, 0.06);
      }
      .cv-sig-row {
        position: relative;
        z-index: 2;
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 0 20px;
      }
      .cv-sig {
        flex: 1;
        height: 36px;
        border-radius: 7px;
        background: rgba(255, 255, 255, 0.045);
        border: 1px solid rgba(255, 255, 255, 0.08);
        display: flex;
        align-items: center;
        padding-left: 8px;
      }
      .cv-cvv {
        padding: 7px 14px;
        border-radius: 8px;
        background: #0c1424;
        color: #ffffff;
        font-size: 13.5px;
        font-weight: 800;
        letter-spacing: 0.1em;
        border: 1.5px solid var(--accent);
        box-shadow: 0 0 22px color-mix(in srgb, var(--accent) 62%, transparent), inset 0 0 10px color-mix(in srgb, var(--accent) 25%, transparent);
      }
      .cv-lines {
        position: relative;
        z-index: 2;
        padding: 0 20px;
        display: flex;
        flex-direction: column;
        gap: 5px;
      }
      .cv-lines span {
        height: 3px;
        width: 92px;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.09);
      }
      .cv-lines span:last-child { width: 58px; }
    `,
    js: `
      const wrap = document.getElementById('cvWrap');
      const card = document.getElementById('cvCard');

      const idle = FORMA.createIdleController(wrap, 2400);
      const flipSpring = new FORMA.Spring(0, { stiffness: 135, damping: 18 });
      const tiltX = new FORMA.Spring(0, { stiffness: 180, damping: 22 });
      let showBack = false;
      let lastPhase = -1;

      function setSide(back) {
        showBack = back;
        flipSpring.stiffness = Number(FORMA.params.flipStiffness) || 135;
        flipSpring.set(back ? 180 : 0);
      }

      wrap.addEventListener('click', () => { idle.markInput(); setSide(!showBack); });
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
          const cyc = t % 4.8;
          const phase = cyc >= 0.72 && cyc < 3.65 ? 1 : 0;
          if (phase !== lastPhase) {
            lastPhase = phase;
            setSide(phase === 1);
          }
          tiltX.set(Math.sin(t * 1.3) * 3.5);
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
    summaryZh: '纯白紧凑 Apple 风格极速结账浮层，蓝色验证扫描环顺滑形变为光晕实心蓝对勾与 Paid 确认态。',
    summaryEn: 'Minimal white Express Pay checkout sheet morphing a spinning blue verification ring into a luminous blue checkmark orb and Paid status.',
    tags: ['微交互', '弹簧动画', '卡片', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'paySpeed', labelZh: '验证速度', labelEn: 'Verify Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1, unit: 'x' },
      { key: 'amount', labelZh: '支付金额', labelEn: 'Amount', type: 'range', defaultValue: 49, min: 9, max: 299, step: 10, unit: '$' },
      { key: 'accent', labelZh: '确认蓝', labelEn: 'Confirm Color', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
      <div class="ep-sheet" id="epSheet">
        <div class="ep-head">
          <div class="ep-brand-grp">
            <span class="ep-app-ico"><i></i></span>
            <span class="ep-brand">Forma Pro</span>
          </div>
          <span class="ep-amt tabular" id="epAmt">$49.00</span>
        </div>
        <div class="ep-body">
          <div class="ep-orb-zone" id="epOrbZone">
            <div class="ep-halo" id="epHalo"></div>
            <svg class="ep-ring" id="epRing" viewBox="0 0 64 64" width="64" height="64">
              <circle cx="32" cy="32" r="26" fill="none" stroke="#e2e8f0" stroke-width="2.4"/>
              <circle id="epArc" cx="32" cy="32" r="26" fill="none" stroke="var(--accent)" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="163.36" stroke-dashoffset="104"/>
            </svg>
            <div class="ep-orb" id="epOrb">
              <svg viewBox="0 0 28 28" width="28" height="28" fill="none">
                <path id="epCheck" d="M7.2 14.6L12 19.2L21 9.5" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="24" stroke-dashoffset="24"/>
              </svg>
            </div>
          </div>
          <div class="ep-label" id="epLabel">Verifying</div>
        </div>
      </div>
    `,
    css: `
      .ep-sheet {
        width: 266px;
        max-width: 90vw;
        padding: 18px 20px 26px;
        border-radius: 22px;
        background: var(--card-bg, #ffffff);
        border: 1px solid #e2e8f0;
        box-shadow: 0 24px 52px rgba(15, 23, 42, 0.08), 0 4px 12px rgba(15, 23, 42, 0.03);
        display: flex;
        flex-direction: column;
        gap: 26px;
        cursor: pointer;
        user-select: none;
        transition: box-shadow 260ms ease;
      }
      .ep-sheet.paid {
        box-shadow: 0 26px 56px color-mix(in srgb, var(--accent) 13%, rgba(15, 23, 42, 0.07)), 0 4px 12px rgba(15, 23, 42, 0.03);
      }
      [data-theme="dark"] .ep-sheet {
        border-color: rgba(255, 255, 255, 0.12);
      }
      .ep-head {
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      .ep-brand-grp {
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .ep-app-ico {
        width: 18px;
        height: 18px;
        border-radius: 5px;
        background: #0f172a;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .ep-app-ico i {
        width: 5px;
        height: 5px;
        border-radius: 50%;
        background: #ffffff;
      }
      .ep-brand {
        font-size: 11.5px;
        font-weight: 700;
        color: var(--ink, #0f172a);
      }
      .ep-amt {
        font-size: 12px;
        font-weight: 700;
        color: var(--ink, #0f172a);
      }
      .ep-body {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 12px;
        padding-bottom: 4px;
      }
      .ep-orb-zone {
        position: relative;
        width: 78px;
        height: 78px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .ep-halo {
        position: absolute;
        inset: -2px;
        border-radius: 50%;
        background: radial-gradient(circle, color-mix(in srgb, var(--accent) 18%, transparent) 40%, color-mix(in srgb, var(--accent) 6%, transparent) 72%, transparent 100%);
        border: 1.5px solid color-mix(in srgb, var(--accent) 22%, transparent);
        box-shadow: 0 0 24px color-mix(in srgb, var(--accent) 18%, transparent);
        opacity: 0;
        transform: scale(0.7);
        will-change: transform, opacity;
      }
      .ep-ring {
        position: absolute;
        will-change: transform, opacity;
      }
      .ep-orb {
        position: relative;
        z-index: 2;
        width: 56px;
        height: 56px;
        border-radius: 50%;
        background: radial-gradient(circle at 34% 26%, color-mix(in srgb, var(--accent) 70%, #93c5fd), var(--accent));
        box-shadow: 0 12px 30px color-mix(in srgb, var(--accent) 50%, transparent), inset 0 1.5px 1px rgba(255, 255, 255, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        opacity: 0;
        transform: scale(0.3);
        will-change: transform, opacity;
      }
      .ep-label {
        font-size: 10.5px;
        font-weight: 600;
        color: var(--accent);
        transition: color 220ms ease;
      }
      .ep-label.done {
        color: var(--ink, #0f172a);
        font-weight: 700;
      }
    `,
    js: `
      const sheet = document.getElementById('epSheet');
      const amtEl = document.getElementById('epAmt');
      const halo = document.getElementById('epHalo');
      const ring = document.getElementById('epRing');
      const orb = document.getElementById('epOrb');
      const check = document.getElementById('epCheck');
      const label = document.getElementById('epLabel');

      const orbSpring = new FORMA.Spring(0, { stiffness: 320, damping: 18 });
      let manualClock = -1;

      sheet.addEventListener('click', () => {
        manualClock = 0;
        orbSpring.snap(0);
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const spd = Number(FORMA.params.paySpeed) || 1.0;
        const amt = Number(FORMA.params.amount) || 49;
        amtEl.textContent = '$' + amt.toFixed(2);

        let lt;
        if (manualClock >= 0) {
          manualClock += dt * spd;
          if (manualClock >= 4.4) manualClock = -1;
          lt = manualClock >= 0 ? manualClock : ((elapsed * spd) % 4.4);
        } else {
          lt = (Math.max(0, elapsed) * spd) % 4.4;
        }

        const paid = lt >= 1.15;
        orbSpring.set(paid ? 1 : 0);
        const ov = FORMA.clamp(orbSpring.step(dt), 0, 1.25);

        ring.style.transform = 'rotate(' + (lt * 340).toFixed(1) + 'deg) scale(' + (1 - Math.min(1, ov) * 0.15).toFixed(3) + ')';
        ring.style.opacity = (1 - Math.min(1, ov)).toFixed(3);

        orb.style.opacity = Math.min(1, ov * 1.4).toFixed(3);
        orb.style.transform = 'scale(' + (0.35 + ov * 0.65).toFixed(3) + ')';

        halo.style.opacity = (Math.min(1, ov) * 0.95).toFixed(3);
        halo.style.transform = 'scale(' + (0.72 + ov * 0.28).toFixed(3) + ')';

        const ckP = paid ? FORMA.clamp((lt - 1.2) / 0.34, 0, 1) : 0;
        const eCk = 1 - Math.pow(1 - ckP, 3);
        check.style.strokeDashoffset = (24 * (1 - eCk)).toFixed(2);

        sheet.classList.toggle('paid', paid);
        label.textContent = paid ? 'Paid' : 'Verifying';
        label.classList.toggle('done', paid);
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
    summaryZh: '暗黑曜石四节点快递轨迹卡片，白芯冰蓝信标沿流光路线平滑滑行并逐节点点亮状态与送达签收。',
    summaryEn: 'Dark obsidian 4-milestone courier rail gliding a luminous cyan-core beacon across Packed, Hub, Out, and Done.',
    tags: ['微交互', '暗黑质感', '弹簧动画', '卡片', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'transitSpeed', labelZh: '滑行速度', labelEn: 'Transit Speed', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.2, step: 0.1, unit: 'x' },
      { key: 'pulseGlow', labelZh: '信标光晕', labelEn: 'Beacon Glow', type: 'range', defaultValue: 1.0, min: 0.4, max: 1.8, step: 0.1 },
      { key: 'accent', labelZh: '轨迹光色', labelEn: 'Route Color', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="sr-card" id="srCard">
        <div class="sr-head">
          <div class="sr-status"><span class="sr-sdot"></span><span id="srTitle">In Transit</span></div>
          <div class="sr-eta mono" id="srEta">ETA Today</div>
        </div>
        <div class="sr-rail" id="srRail">
          <div class="sr-bg"></div>
          <div class="sr-fill" id="srFill"></div>
          <button class="sr-node" data-i="0" style="left:0%" type="button"></button>
          <button class="sr-node" data-i="1" style="left:33.33%" type="button"></button>
          <button class="sr-node" data-i="2" style="left:66.66%" type="button"></button>
          <button class="sr-node" data-i="3" style="left:100%" type="button"></button>
          <div class="sr-pin" id="srPin"><span class="sr-halo" id="srHalo"></span><i></i></div>
        </div>
        <div class="sr-labels" id="srLabels">
          <span>Packed</span><span>Hub</span><span>Out</span><span>Done</span>
        </div>
      </div>
    `,
    css: `
      .sr-card {
        width: 348px;
        max-width: 92vw;
        padding: 16px 22px 17px;
        border-radius: 18px;
        background: linear-gradient(180deg, #111623 0%, #090c14 100%);
        border: 1px solid rgba(148, 163, 184, 0.16);
        box-shadow: 0 24px 56px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.08);
        color: #f8fafc;
        cursor: pointer;
        user-select: none;
      }
      .sr-head {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 22px;
      }
      .sr-status {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-size: 10.5px;
        font-weight: 700;
        color: #f1f5f9;
      }
      .sr-sdot {
        width: 5px;
        height: 5px;
        border-radius: 50%;
        background: var(--accent);
        box-shadow: 0 0 8px var(--accent);
      }
      .sr-eta {
        font-size: 9.5px;
        font-weight: 600;
        color: #64748b;
      }
      .sr-rail {
        position: relative;
        height: 22px;
        margin: 0 6px;
      }
      .sr-bg, .sr-fill {
        position: absolute;
        top: 50%;
        left: 0;
        height: 2px;
        margin-top: -1px;
        border-radius: 999px;
      }
      .sr-bg { width: 100%; background: rgba(148, 163, 184, 0.18); }
      .sr-fill {
        width: 0%;
        background: linear-gradient(90deg, #2563eb, var(--accent));
        box-shadow: 0 0 12px color-mix(in srgb, var(--accent) 75%, transparent);
        will-change: width;
      }
      .sr-node {
        position: absolute;
        top: 50%;
        width: 8px;
        height: 8px;
        transform: translate(-50%, -50%);
        border-radius: 50%;
        border: 1.5px solid rgba(148, 163, 184, 0.35);
        background: #0c101b;
        cursor: pointer;
        padding: 0;
        transition: border-color 220ms ease, background 220ms ease, box-shadow 220ms ease;
      }
      .sr-node.done {
        border-color: var(--accent);
        background: color-mix(in srgb, var(--accent) 35%, #0c101b);
        box-shadow: 0 0 8px color-mix(in srgb, var(--accent) 60%, transparent);
      }
      .sr-pin {
        position: absolute;
        top: 50%;
        left: 0;
        z-index: 4;
        width: 10px;
        height: 10px;
        pointer-events: none;
        will-change: transform;
      }
      .sr-pin i {
        position: absolute;
        inset: 0;
        border-radius: 50%;
        background: #f0f9ff;
        box-shadow: 0 0 0 2px color-mix(in srgb, var(--accent) 85%, #ffffff), 0 0 16px var(--accent), 0 0 28px color-mix(in srgb, var(--accent) 75%, transparent);
      }
      .sr-halo {
        position: absolute;
        inset: -10px;
        border-radius: 50%;
        background: radial-gradient(circle, color-mix(in srgb, var(--accent) 52%, transparent), transparent 72%);
        will-change: transform, opacity;
      }
      .sr-labels {
        display: flex;
        justify-content: space-between;
        margin-top: 8px;
        font-size: 9px;
        font-weight: 600;
        color: #475569;
      }
      .sr-labels span { transition: color 220ms ease; }
      .sr-labels span.active { color: #e2e8f0; }
    `,
    js: `
      const card = document.getElementById('srCard');
      const rail = document.getElementById('srRail');
      const fill = document.getElementById('srFill');
      const pin = document.getElementById('srPin');
      const halo = document.getElementById('srHalo');
      const titleEl = document.getElementById('srTitle');
      const etaEl = document.getElementById('srEta');
      const nodes = Array.from(rail.querySelectorAll('.sr-node'));
      const lbls = Array.from(document.querySelectorAll('#srLabels span'));

      const stops = [0, 0.3333, 0.6666, 1];
      const idle = FORMA.createIdleController(card, 2400);
      const progSpring = new FORMA.Spring(0, { stiffness: 145, damping: 21 });
      let stepIdx = 0;
      let lastPhase = 0;

      function setStep(idx) {
        stepIdx = idx % 4;
        progSpring.set(stops[stepIdx]);
      }

      nodes.forEach((n, i) => {
        n.addEventListener('click', (e) => {
          e.stopPropagation();
          idle.markInput();
          setStep(i);
        });
      });
      card.addEventListener('click', () => {
        idle.markInput();
        setStep((stepIdx + 1) % 4);
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        const spd = Number(FORMA.params.transitSpeed) || 1.0;
        const glow = Number(FORMA.params.pulseGlow) || 1.0;

        if (idle.idle) {
          const cyc = (t * spd) % 4.6;
          let phase = 0;
          if (cyc < 0.85) phase = 0;
          else if (cyc < 1.75) phase = 1;
          else if (cyc < 2.65) phase = 2;
          else phase = 3;
          if (phase !== lastPhase) {
            lastPhase = phase;
            setStep(phase);
          }
        }

        const p = FORMA.clamp(progSpring.step(dt), 0, 1);
        const rw = rail.clientWidth || 292;
        fill.style.width = (p * 100).toFixed(2) + '%';
        pin.style.transform = 'translate3d(' + (p * rw - 5).toFixed(2) + 'px, -50%, 0)';

        const breath = 0.85 + Math.sin(t * 3.2) * 0.18;
        halo.style.transform = 'scale(' + (breath * glow).toFixed(3) + ')';
        halo.style.opacity = Math.min(1, 0.72 * glow).toFixed(3);

        const active = Math.min(3, Math.round(p * 3));
        const delivered = active === 3 && p > 0.94;
        titleEl.textContent = delivered ? 'Delivered' : 'In Transit';
        etaEl.textContent = delivered ? 'Signed' : 'ETA Today';
        nodes.forEach((n, i) => n.classList.toggle('done', p >= stops[i] - 0.02));
        lbls.forEach((l, i) => l.classList.toggle('active', i === active));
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
    summaryZh: '极简纯白心愿单收藏胶囊，点击收藏时钴蓝爱心弹性迸发晶体火花并驱动末位数字向上滚翻点亮。',
    summaryEn: 'Minimal white wishlist chip bursting crystalline cobalt micro-sparks on like and vertically rolling the final digit 128 -> 129 in blue.',
    tags: ['微交互', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'sparkRadius', labelZh: '火花半径', labelEn: 'Spark Radius', type: 'range', defaultValue: 26, min: 16, max: 42, step: 2, unit: 'px' },
      { key: 'bounceStiffness', labelZh: '爱心回弹', labelEn: 'Bounce Stiffness', type: 'range', defaultValue: 360, min: 200, max: 540, step: 20 },
      { key: 'accent', labelZh: '爱心主色', labelEn: 'Heart Color', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
      <div class="wh-wrap" id="whWrap">
        <button class="wh-chip" id="whChip" type="button">
          <span class="wh-icon-box">
            <canvas class="wh-fx" id="whFx"></canvas>
            <svg class="wh-heart" id="whHeart" viewBox="0 0 24 24" width="26" height="26">
              <path d="M12 20.4l-1.3-1.2C5.9 14.9 2.8 12.1 2.8 8.6 2.8 5.8 5 3.6 7.8 3.6c1.6 0 3.1.8 4.2 2 1.1-1.2 2.6-2 4.2-2 2.8 0 5 2.2 5 5 0 3.5-3.1 6.3-7.9 10.6L12 20.4z"/>
            </svg>
          </span>
          <span class="wh-sep"></span>
          <span class="wh-count tabular">
            <span class="wh-prefix">12</span>
            <span class="wh-roll-win">
              <span class="wh-roll-strip" id="whStrip">
                <span>8</span>
                <span class="wh-nine">9</span>
              </span>
            </span>
          </span>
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
        height: 62px;
        padding: 0 28px 0 22px;
        border-radius: 999px;
        background: var(--card-bg, #ffffff);
        border: 1px solid #e2e8f0;
        box-shadow: 0 16px 36px rgba(15, 23, 42, 0.08), 0 2px 8px rgba(15, 23, 42, 0.03);
        display: inline-flex;
        align-items: center;
        gap: 18px;
        color: var(--ink, #0f172a);
        cursor: pointer;
        transition: transform 130ms ease, border-color 220ms ease, box-shadow 240ms ease;
      }
      .wh-chip:active { transform: scale(0.96); }
      .wh-chip.liked {
        border-color: color-mix(in srgb, var(--accent) 32%, #e2e8f0);
        box-shadow: 0 16px 38px color-mix(in srgb, var(--accent) 18%, rgba(15, 23, 42, 0.06)), 0 2px 8px rgba(15, 23, 42, 0.03);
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
        width: 120px;
        height: 120px;
        transform: translate(-50%, -50%);
        pointer-events: none;
      }
      .wh-heart {
        position: relative;
        z-index: 2;
        fill: transparent;
        stroke: #475569;
        stroke-width: 1.7;
        will-change: transform;
        transition: fill 180ms ease, stroke 180ms ease, filter 200ms ease;
      }
      .wh-chip.liked .wh-heart {
        fill: var(--accent);
        stroke: var(--accent);
        filter: drop-shadow(0 5px 12px color-mix(in srgb, var(--accent) 48%, transparent));
      }
      .wh-sep {
        width: 1px;
        height: 24px;
        background: #f1f5f9;
      }
      [data-theme="dark"] .wh-sep { background: rgba(255, 255, 255, 0.12); }
      .wh-count {
        display: inline-flex;
        align-items: center;
        font-size: 18px;
        font-weight: 700;
        letter-spacing: -0.01em;
        line-height: 26px;
      }
      .wh-roll-win {
        display: inline-block;
        height: 26px;
        overflow: hidden;
      }
      .wh-roll-strip {
        display: flex;
        flex-direction: column;
        will-change: transform;
      }
      .wh-roll-strip span {
        height: 26px;
        line-height: 26px;
      }
      .wh-nine {
        color: var(--accent);
      }
    `,
    js: `
      const wrap = document.getElementById('whWrap');
      const chip = document.getElementById('whChip');
      const heart = document.getElementById('whHeart');
      const strip = document.getElementById('whStrip');
      const canvas = document.getElementById('whFx');
      const ctx = canvas.getContext('2d');

      const S = 120;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = S * dpr;
      canvas.height = S * dpr;
      ctx.scale(dpr, dpr);

      const idle = FORMA.createIdleController(wrap, 2400);
      const heartSpring = new FORMA.Spring(1, { stiffness: 360, damping: 14 });
      const rollSpring = new FORMA.Spring(0, { stiffness: 260, damping: 22 });
      let liked = false;
      let sparkAge = 2;
      let lastPhase = 0;

      function toggle(next) {
        liked = next;
        chip.classList.toggle('liked', liked);
        heartSpring.stiffness = Number(FORMA.params.bounceStiffness) || 360;
        rollSpring.set(liked ? 1 : 0);
        if (liked) {
          heartSpring.snap(0.7);
          heartSpring.set(1);
          heartSpring.impulse(7.2);
          sparkAge = 0;
        } else {
          heartSpring.impulse(-2.2);
        }
      }

      chip.addEventListener('click', () => { idle.markInput(); toggle(!liked); });

      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        if (idle.idle) {
          const cyc = t % 4.6;
          const phase = cyc >= 1.12 && cyc < 3.65 ? 1 : 0;
          if (phase !== lastPhase) {
            lastPhase = phase;
            toggle(phase === 1);
          }
        }

        const sc = heartSpring.step(dt);
        const rv = rollSpring.step(dt);
        heart.style.transform = 'scale(' + sc.toFixed(3) + ')';
        strip.style.transform = 'translate3d(0, ' + (-rv * 26).toFixed(2) + 'px, 0)';

        ctx.clearRect(0, 0, S, S);
        if (sparkAge < 0.65) {
          sparkAge += dt;
          const p = FORMA.clamp(sparkAge / 0.65, 0, 1);
          const ease = 1 - Math.pow(1 - p, 2.6);
          const rad = Number(FORMA.params.sparkRadius) || 26;
          const accent = String(FORMA.params.accent || '#2563eb');
          const cx = S * 0.5;
          const cy = S * 0.5;

          ctx.beginPath();
          ctx.arc(cx, cy, 8 + ease * rad * 0.78, 0, Math.PI * 2);
          ctx.strokeStyle = accent;
          ctx.globalAlpha = (1 - p) * 0.45;
          ctx.lineWidth = 1.6 * (1 - p * 0.5);
          ctx.stroke();

          for (let i = 0; i < 10; i++) {
            const a = (i / 10) * Math.PI * 2 - Math.PI * 0.5;
            const r1 = 9 + ease * rad * 0.55;
            const r2 = 13 + ease * rad * 1.05;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
            ctx.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2);
            ctx.strokeStyle = i % 2 === 0 ? accent : '#38bdf8';
            ctx.globalAlpha = (1 - p) * 0.9;
            ctx.lineWidth = 1.7;
            ctx.lineCap = 'round';
            ctx.stroke();

            ctx.beginPath();
            ctx.arc(cx + Math.cos(a + 0.3) * (r2 + 2), cy + Math.sin(a + 0.3) * (r2 + 2), 1.3 * (1 - p * 0.4), 0, Math.PI * 2);
            ctx.fillStyle = '#60a5fa';
            ctx.globalAlpha = (1 - p) * 0.75;
            ctx.fill();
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
    summaryZh: '曜石黑 Add to Bag 胶囊点击后无缝弹变为纯白玻璃步进条，中央发光钴蓝数量胶囊支持平滑增减。',
    summaryEn: 'Obsidian Add to Bag pill seamlessly morphing into a crisp white stepper pill with a luminous cobalt center count badge.',
    tags: ['微交互', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'unitPrice', labelZh: '商品单价', labelEn: 'Unit Price', type: 'range', defaultValue: 39, min: 12, max: 199, step: 1, unit: '$' },
      { key: 'morphStiffness', labelZh: '形变刚度', labelEn: 'Morph Stiffness', type: 'range', defaultValue: 260, min: 150, max: 420, step: 20 },
      { key: 'accent', labelZh: '数量胶囊色', labelEn: 'Badge Color', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
      <div class="ab-morph" id="abMorph">
        <button class="ab-add" id="abAdd" type="button">
          <svg viewBox="0 0 18 18" width="17" height="17" fill="none">
            <path d="M4.2 6.5h9.6l-.8 7.8a1.5 1.5 0 0 1-1.5 1.3H6.5A1.5 1.5 0 0 1 5 14.3l-.8-7.8Z" fill="currentColor"/>
            <path d="M6.8 6.5V5.2a2.2 2.2 0 0 1 4.4 0v1.3" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
          </svg>
          <span>Add to Bag</span>
        </button>
        <div class="ab-step" id="abStep">
          <button class="ab-sbtn" id="abMinus" type="button" aria-label="Decrease">−</button>
          <span class="ab-qty tabular" id="abQty">1</span>
          <button class="ab-sbtn" id="abPlus" type="button" aria-label="Increase">+</button>
        </div>
      </div>
    `,
    css: `
      .ab-morph {
        position: relative;
        height: 60px;
        width: 212px;
        border-radius: 999px;
        background: #ffffff;
        border: 1px solid rgba(15, 23, 42, 0.14);
        box-shadow: 0 16px 36px rgba(15, 23, 42, 0.24);
        overflow: hidden;
        will-change: transform;
        transition: border-color 240ms ease, box-shadow 240ms ease;
      }
      .ab-morph.active {
        border-color: #e2e8f0;
        box-shadow: 0 16px 38px color-mix(in srgb, var(--accent) 18%, rgba(15, 23, 42, 0.06)), 0 2px 8px rgba(15, 23, 42, 0.03);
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
        border-radius: 999px;
        background: linear-gradient(180deg, #1e293b 0%, #0f172a 100%);
        color: #ffffff;
        font-size: 15.5px;
        font-weight: 600;
        gap: 9px;
        cursor: pointer;
        white-space: nowrap;
        z-index: 2;
      }
      .ab-step {
        justify-content: space-between;
        padding: 0 9px;
        pointer-events: none;
      }
      .ab-step.active { pointer-events: auto; }
      .ab-sbtn {
        width: 44px;
        height: 44px;
        border-radius: 50%;
        border: 0;
        background: transparent;
        color: #475569;
        font-size: 21px;
        font-weight: 600;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: transform 120ms ease, color 150ms ease, background 150ms ease;
      }
      .ab-sbtn:hover { background: #f1f5f9; color: #0f172a; }
      .ab-sbtn:active { transform: scale(0.88); }
      .ab-qty {
        min-width: 62px;
        height: 38px;
        padding: 0 16px;
        border-radius: 999px;
        background: linear-gradient(135deg, #38bdf8 0%, color-mix(in srgb, var(--accent) 82%, #3b82f6) 52%, var(--accent) 100%);
        color: #ffffff;
        font-size: 16px;
        font-weight: 700;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 6px 20px color-mix(in srgb, var(--accent) 46%, transparent);
        will-change: transform;
      }
    `,
    js: `
      const morph = document.getElementById('abMorph');
      const addBtn = document.getElementById('abAdd');
      const stepBox = document.getElementById('abStep');
      const minusBtn = document.getElementById('abMinus');
      const plusBtn = document.getElementById('abPlus');
      const qtyEl = document.getElementById('abQty');

      const idle = FORMA.createIdleController(morph, 2400);
      const morphSpring = new FORMA.Spring(0, { stiffness: 260, damping: 23 });
      const qtyPop = new FORMA.Spring(1, { stiffness: 420, damping: 18 });
      let qty = 0;
      let lastPhase = 0;

      function setQty(next) {
        qty = FORMA.clamp(next, 0, 9);
        morphSpring.stiffness = Number(FORMA.params.morphStiffness) || 260;
        morphSpring.set(qty > 0 ? 1 : 0);
        morph.classList.toggle('active', qty > 0);
        stepBox.classList.toggle('active', qty > 0);
        if (qty > 0) {
          qtyEl.textContent = String(qty);
          qtyPop.impulse(3.0);
        }
      }

      addBtn.addEventListener('click', () => { idle.markInput(); setQty(1); });
      plusBtn.addEventListener('click', () => { idle.markInput(); setQty(qty + 1); });
      minusBtn.addEventListener('click', () => { idle.markInput(); setQty(qty - 1); });

      FORMA.onUpdate(() => setQty(qty));
      setQty(0);

      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        if (idle.idle) {
          const cyc = t % 5.4;
          let phase = 0;
          if (cyc < 1.35) phase = 0;
          else if (cyc < 3.05) phase = 1;
          else if (cyc < 4.55) phase = 2;
          else phase = 0;
          if (phase !== lastPhase) {
            lastPhase = phase;
            setQty(phase);
          }
        }
        const m = FORMA.clamp(morphSpring.step(dt), 0, 1);
        const qp = qtyPop.step(dt);
        addBtn.style.opacity = FORMA.clamp(1 - m * 1.15, 0, 1).toFixed(3);
        addBtn.style.transform = 'scale(' + (1 - m * 0.08).toFixed(3) + ')';
        addBtn.style.pointerEvents = m < 0.5 ? 'auto' : 'none';
        stepBox.style.opacity = FORMA.clamp(m * 1.25, 0, 1).toFixed(3);
        stepBox.style.transform = 'scale(' + (0.9 + m * 0.1).toFixed(3) + ')';
        qtyEl.style.transform = 'scale(' + FORMA.clamp(qp, 0.85, 1.2).toFixed(3) + ')';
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
    summaryZh: '暗黑悬浮 XS / S / M / L / XL 五格尺码矩阵条，发光钴蓝胶囊弹性滑行贴合，XL 带缺货斜线标识。',
    summaryEn: 'Dark obsidian XS / S / M / L / XL segmented matrix pill with a glowing blue spring-gliding active tile and slashed sold-out XL.',
    tags: ['微交互', '暗黑质感', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'glideStiffness', labelZh: '滑行刚度', labelEn: 'Glide Stiffness', type: 'range', defaultValue: 300, min: 160, max: 480, step: 20 },
      { key: 'soldOutXL', labelZh: 'XL 缺货态', labelEn: 'XL Sold Out', type: 'toggle', defaultValue: true },
      { key: 'accent', labelZh: '选中胶囊色', labelEn: 'Active Color', type: 'color', defaultValue: '#3b82f6' },
    ],
    html: `
      <div class="sm-bar" id="smBar">
        <div class="sm-active" id="smActive"></div>
        <button class="sm-btn" data-i="0" type="button">XS</button>
        <button class="sm-btn active" data-i="1" type="button">S</button>
        <button class="sm-btn" data-i="2" type="button">M</button>
        <button class="sm-btn" data-i="3" type="button">L</button>
        <button class="sm-btn sold" data-i="4" type="button">XL</button>
      </div>
    `,
    css: `
      .sm-bar {
        position: relative;
        width: 342px;
        max-width: 92vw;
        height: 58px;
        display: grid;
        grid-template-columns: repeat(5, 1fr);
        padding: 6px;
        border-radius: 16px;
        background: linear-gradient(180deg, #131825 0%, #0b0f18 100%);
        border: 1px solid rgba(148, 163, 184, 0.16);
        box-shadow: 0 22px 50px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.07);
      }
      .sm-active {
        position: absolute;
        top: 6px;
        left: 6px;
        height: calc(100% - 12px);
        border-radius: 11px;
        background: linear-gradient(135deg, color-mix(in srgb, var(--accent) 72%, #93c5fd), var(--accent));
        box-shadow: 0 0 28px color-mix(in srgb, var(--accent) 68%, transparent), inset 0 1px 1px rgba(255, 255, 255, 0.45);
        will-change: transform;
      }
      .sm-btn {
        position: relative;
        z-index: 2;
        border: 0;
        background: transparent;
        font-size: 13px;
        font-weight: 700;
        letter-spacing: 0.03em;
        color: #64748b;
        cursor: pointer;
        border-radius: 11px;
        transition: color 180ms ease;
      }
      .sm-btn.active { color: #ffffff; }
      .sm-btn.sold {
        color: #334155;
        cursor: not-allowed;
        border: 1px solid rgba(148, 163, 184, 0.09);
        background: rgba(255, 255, 255, 0.02);
      }
      .sm-btn.sold::after {
        content: "";
        position: absolute;
        left: 16%;
        right: 16%;
        top: 50%;
        height: 1px;
        background: rgba(148, 163, 184, 0.25);
        transform: rotate(-28deg);
      }
    `,
    js: `
      const bar = document.getElementById('smBar');
      const pill = document.getElementById('smActive');
      const btns = Array.from(bar.querySelectorAll('.sm-btn'));

      const idle = FORMA.createIdleController(bar, 2400);
      const slide = new FORMA.Spring(1, { stiffness: 300, damping: 24 });
      let activeIdx = 1;
      let lastPhase = 1;

      function syncSold() {
        const sold = Boolean(FORMA.params.soldOutXL);
        btns[4].classList.toggle('sold', sold);
        if (sold && activeIdx === 4) select(3);
      }

      function select(idx) {
        if (idx === 4 && Boolean(FORMA.params.soldOutXL)) return;
        activeIdx = idx;
        slide.stiffness = Number(FORMA.params.glideStiffness) || 300;
        slide.set(idx);
        btns.forEach((b, i) => b.classList.toggle('active', i === idx));
      }

      btns.forEach((b, i) => b.addEventListener('click', () => { idle.markInput(); select(i); }));
      FORMA.onUpdate(syncSold);
      syncSold();
      select(1);
      slide.snap(1);

      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        if (idle.idle) {
          const cyc = t % 4.8;
          let phase = 1;
          if (cyc < 1.0) phase = 1;
          else if (cyc < 2.55) phase = 2;
          else if (cyc < 3.8) phase = 3;
          else phase = 0;
          if (phase !== lastPhase) {
            lastPhase = phase;
            select(phase);
          }
        }
        const sv = slide.step(dt);
        const w = (bar.clientWidth - 12) / 5;
        const stretch = 1 + Math.min(0.14, Math.abs(slide.velocity) * 0.014);
        pill.style.width = w.toFixed(2) + 'px';
        pill.style.transform = 'translate3d(' + (sv * w).toFixed(2) + 'px, 0, 0) scaleX(' + stretch.toFixed(3) + ')';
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
    summaryZh: '极简纯白胶囊数量滚轮框，加减圆钮触发蓝色点亮反馈并驱动双位补零数字呈垂直滚筒式平滑翻滚。',
    summaryEn: 'Compact white pill quantity stepper with luminous blue +/- feedback and a recessed vertical drum-rolling 02 -> 03 -> 04 window.',
    tags: ['微交互', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'rollStiffness', labelZh: '滚筒刚度', labelEn: 'Roll Stiffness', type: 'range', defaultValue: 220, min: 130, max: 400, step: 20 },
      { key: 'unitPrice', labelZh: '初始数量', labelEn: 'Base Qty', type: 'range', defaultValue: 2, min: 1, max: 20, step: 1 },
      { key: 'accent', labelZh: '按钮高亮色', labelEn: 'Accent', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
      <div class="qr-box" id="qrWrap">
        <button class="qr-btn" id="qrDec" type="button" aria-label="Decrease">−</button>
        <div class="qr-window tabular">
          <div class="qr-col"><div class="qr-strip" id="qrTens"></div></div>
          <div class="qr-col"><div class="qr-strip" id="qrOnes"></div></div>
        </div>
        <button class="qr-btn" id="qrInc" type="button" aria-label="Increase">+</button>
      </div>
    `,
    css: `
      .qr-box {
        display: inline-flex;
        align-items: center;
        gap: 14px;
        padding: 8px;
        border-radius: 999px;
        background: var(--card-bg, #ffffff);
        border: 1px solid #e2e8f0;
        box-shadow: 0 16px 36px rgba(15, 23, 42, 0.08), 0 2px 8px rgba(15, 23, 42, 0.03);
      }
      [data-theme="dark"] .qr-box {
        border-color: rgba(255, 255, 255, 0.12);
      }
      .qr-btn {
        width: 46px;
        height: 46px;
        border-radius: 50%;
        border: 1px solid #e2e8f0;
        background: #f8fafc;
        color: #475569;
        font-size: 20px;
        font-weight: 600;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: transform 120ms ease, background 180ms ease, border-color 180ms ease, color 180ms ease, box-shadow 180ms ease;
      }
      .qr-btn:active { transform: scale(0.9); }
      .qr-btn.lit {
        background: color-mix(in srgb, var(--accent) 12%, #ffffff);
        border-color: color-mix(in srgb, var(--accent) 55%, #93c5fd);
        color: var(--accent);
        box-shadow: 0 0 0 4px color-mix(in srgb, var(--accent) 12%, transparent);
      }
      .qr-window {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        height: 44px;
        width: 78px;
        border-radius: 12px;
        background: #f8fafc;
        border: 1px solid #eef2f6;
        overflow: hidden;
        mask-image: linear-gradient(to bottom, transparent, #000 20%, #000 80%, transparent);
        -webkit-mask-image: linear-gradient(to bottom, transparent, #000 20%, #000 80%, transparent);
      }
      [data-theme="dark"] .qr-window {
        background: rgba(255, 255, 255, 0.06);
        border-color: rgba(255, 255, 255, 0.1);
      }
      .qr-col { width: 16px; height: 44px; overflow: hidden; }
      .qr-strip { display: flex; flex-direction: column; will-change: transform; }
      .qr-cell {
        height: 44px;
        line-height: 44px;
        text-align: center;
        font-size: 23px;
        font-weight: 700;
        color: var(--ink, #0f172a);
      }
    `,
    js: `
      const wrap = document.getElementById('qrWrap');
      const tensEl = document.getElementById('qrTens');
      const onesEl = document.getElementById('qrOnes');
      const decBtn = document.getElementById('qrDec');
      const incBtn = document.getElementById('qrInc');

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

      const idle = FORMA.createIdleController(wrap, 2400);
      let val = Math.round(Number(FORMA.params.unitPrice) || 2);
      const spT = new FORMA.Spring(Math.floor(val / 10), { stiffness: 220, damping: 22 });
      const spO = new FORMA.Spring(val % 10, { stiffness: 220, damping: 22 });
      let litDir = 1;
      let litTimer = 0.7;

      function setVal(next, dir) {
        val = FORMA.clamp(next, 1, 99);
        const st = Number(FORMA.params.rollStiffness) || 220;
        spT.stiffness = st;
        spO.stiffness = st;
        spT.set(Math.floor(val / 10));
        spO.set(val % 10);
        if (dir !== 0) {
          litDir = dir;
          litTimer = 0.65;
        }
      }

      decBtn.addEventListener('click', () => { idle.markInput(); setVal(val - 1, -1); });
      incBtn.addEventListener('click', () => { idle.markInput(); setVal(val + 1, 1); });
      FORMA.onUpdate(({ reason }) => {
        if (reason === 'reset') val = Math.round(Number(FORMA.params.unitPrice) || 2);
        setVal(val, 0);
      });
      setVal(val, 0);
      spT.snap(Math.floor(val / 10));
      spO.snap(val % 10);

      let lastPhase = 0;
      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        if (idle.idle) {
          const cyc = t % 4.8;
          let phase = 0;
          if (cyc < 1.0) phase = 0;
          else if (cyc < 2.65) phase = 1;
          else if (cyc < 3.85) phase = 2;
          else phase = 3;
          if (phase !== lastPhase) {
            lastPhase = phase;
            const base = Math.round(Number(FORMA.params.unitPrice) || 2);
            if (phase === 0) setVal(base, -1);
            else if (phase === 1) setVal(base + 1, 1);
            else if (phase === 2) setVal(base + 2, 1);
            else setVal(base, -1);
          }
        }
        if (litTimer > 0) litTimer = Math.max(0, litTimer - dt);
        incBtn.classList.toggle('lit', litTimer > 0.04 && litDir > 0);
        decBtn.classList.toggle('lit', litTimer > 0.04 && litDir < 0);
        tensEl.style.transform = 'translate3d(0, ' + (-spT.step(dt) * 44).toFixed(2) + 'px, 0)';
        onesEl.style.transform = 'translate3d(0, ' + (-spO.step(dt) * 44).toFixed(2) + 'px, 0)';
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
    summaryZh: '暗黑限量通行证名额稀缺进度胶囊，发光冰蓝进度条随剩余名额滚动递减并伴随斜向流光扫过。',
    summaryEn: 'Dark obsidian Founding Pass scarcity pill decrementing rolling remaining slots with a glowing cobalt-cyan progress bar and diagonal sheen.',
    tags: ['微交互', '暗黑质感', '弹簧动画', '卡片', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'totalSlots', labelZh: '总名额数', labelEn: 'Total Slots', type: 'range', defaultValue: 100, min: 50, max: 200, step: 10 },
      { key: 'pulseSpeed', labelZh: '节奏速率', labelEn: 'Pulse Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.2, step: 0.1, unit: 'x' },
      { key: 'accent', labelZh: '光带色调', labelEn: 'Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="fd-card" id="fdCard">
        <div class="fd-top">
          <div class="fd-badge">
            <span class="fd-dot" id="fdDot"></span>
            <span>Founding Pass</span>
          </div>
          <div class="fd-left tabular">
            <span class="fd-roll-box">
              <span class="fd-col"><span class="fd-strip" id="fdT"></span></span>
              <span class="fd-col"><span class="fd-strip" id="fdO"></span></span>
            </span>
            <span class="fd-of" id="fdOf">/ 100 left</span>
          </div>
        </div>
        <div class="fd-track">
          <div class="fd-fill" id="fdFill">
            <div class="fd-sheen" id="fdSheen"></div>
          </div>
        </div>
      </div>
    `,
    css: `
      .fd-card {
        position: relative;
        width: 332px;
        max-width: 92vw;
        padding: 16px 20px 18px;
        border-radius: 18px;
        background: linear-gradient(180deg, #111623 0%, #090c14 100%);
        border: 1px solid rgba(148, 163, 184, 0.16);
        box-shadow: 0 22px 50px rgba(0, 0, 0, 0.65), 0 0 32px color-mix(in srgb, var(--accent) 12%, transparent), inset 0 1px 0 rgba(255, 255, 255, 0.08);
        display: flex;
        flex-direction: column;
        gap: 12px;
        color: #f8fafc;
        cursor: pointer;
        user-select: none;
      }
      .fd-card::after {
        content: "";
        position: absolute;
        left: 20px;
        right: 48px;
        bottom: 6px;
        height: 28px;
        background: radial-gradient(ellipse at 55% 60%, color-mix(in srgb, var(--accent) 26%, transparent) 0%, transparent 72%);
        pointer-events: none;
      }
      .fd-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .fd-badge {
        display: inline-flex;
        align-items: center;
        gap: 7px;
        font-size: 11.5px;
        font-weight: 700;
        color: #e2e8f0;
      }
      .fd-dot {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: var(--accent);
        box-shadow: 0 0 9px var(--accent);
        will-change: transform;
      }
      .fd-left {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        font-size: 11px;
        color: #64748b;
      }
      .fd-roll-box {
        display: inline-flex;
        height: 16px;
        overflow: hidden;
        color: #f8fafc;
        font-weight: 700;
      }
      .fd-col { width: 7.5px; height: 16px; overflow: hidden; }
      .fd-strip { display: flex; flex-direction: column; will-change: transform; }
      .fd-cell {
        height: 16px;
        line-height: 16px;
        font-size: 11.5px;
        text-align: center;
      }
      .fd-track {
        height: 9px;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.08);
        overflow: hidden;
        box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.5);
      }
      .fd-fill {
        position: relative;
        height: 100%;
        width: 81%;
        border-radius: 999px;
        background: linear-gradient(90deg, #2563eb 0%, #3b82f6 52%, var(--accent) 100%);
        box-shadow: 0 0 16px color-mix(in srgb, var(--accent) 55%, transparent);
        overflow: hidden;
        will-change: width;
      }
      .fd-sheen {
        position: absolute;
        top: 0;
        bottom: 0;
        width: 54px;
        background: linear-gradient(105deg, transparent 0%, rgba(255, 255, 255, 0.65) 50%, transparent 100%);
        will-change: transform;
      }
    `,
    js: `
      const card = document.getElementById('fdCard');
      const dot = document.getElementById('fdDot');
      const tStrip = document.getElementById('fdT');
      const oStrip = document.getElementById('fdO');
      const ofEl = document.getElementById('fdOf');
      const fillEl = document.getElementById('fdFill');
      const sheenEl = document.getElementById('fdSheen');

      function makeCells(el) {
        for (let d = 0; d <= 9; d++) {
          const c = document.createElement('span');
          c.className = 'fd-cell';
          c.textContent = String(d);
          el.appendChild(c);
        }
      }
      makeCells(tStrip);
      makeCells(oStrip);

      const idle = FORMA.createIdleController(card, 2400);
      const fillSpring = new FORMA.Spring(0.81, { stiffness: 180, damping: 25 });
      const spT = new FORMA.Spring(1, { stiffness: 300, damping: 28 });
      const spO = new FORMA.Spring(9, { stiffness: 300, damping: 28 });
      let remaining = 19;
      let lastPhase = 0;

      function setRemaining(next) {
        const total = Math.max(20, Number(FORMA.params.totalSlots) || 100);
        remaining = FORMA.clamp(next, 2, Math.min(99, total - 1));
        fillSpring.set((total - remaining) / total);
        spT.set(Math.floor(remaining / 10));
        spO.set(remaining % 10);
        ofEl.textContent = '/ ' + total + ' left';
      }

      card.addEventListener('click', () => {
        idle.markInput();
        setRemaining(remaining <= 6 ? 19 : remaining - 1);
      });

      FORMA.onUpdate(() => setRemaining(remaining));
      setRemaining(19);
      spT.snap(1);
      spO.snap(9);

      const seq = [19, 18, 16, 12];
      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        const spd = Number(FORMA.params.pulseSpeed) || 1.0;

        if (idle.idle) {
          const cyc = (t * spd) % 5.4;
          let phase = 0;
          if (cyc < 1.4) phase = 0;
          else if (cyc < 2.65) phase = 1;
          else if (cyc < 3.85) phase = 2;
          else phase = 3;
          if (phase !== lastPhase) {
            lastPhase = phase;
            setRemaining(seq[phase]);
          }
        }

        const f = FORMA.clamp(fillSpring.step(dt), 0.15, 0.96);
        fillEl.style.width = (f * 100).toFixed(2) + '%';
        tStrip.style.transform = 'translate3d(0, ' + (-spT.step(dt) * 16).toFixed(2) + 'px, 0)';
        oStrip.style.transform = 'translate3d(0, ' + (-spO.step(dt) * 16).toFixed(2) + 'px, 0)';

        const sx = (((t * 145 * spd) + 120) % 340) - 60;
        sheenEl.style.transform = 'translate3d(' + sx.toFixed(1) + 'px, 0, 0)';

        const pulse = 0.85 + Math.sin(t * 3.8 * spd) * 0.22;
        dot.style.transform = 'scale(' + pulse.toFixed(3) + ')';
      });
    `,
  },
];
