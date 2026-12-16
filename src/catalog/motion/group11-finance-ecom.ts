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
      <canvas class="bt-bg-canvas" id="btCanvas"></canvas>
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
          <div class="bt-glare" id="btGlare"></div>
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
      body {
        background: #f8f9fb;
      }
      [data-theme="dark"] body, body[data-theme="dark"] {
        background: #050608;
      }
      .bt-bg-canvas {
        position: fixed;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 0;
      }
      .bt-shell {
        position: relative;
        z-index: 2;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 12px;
        width: 326px;
        max-width: 92vw;
        perspective: 900px;
      }
      .bt-seg {
        position: relative;
        display: grid;
        grid-template-columns: 1fr 1.26fr;
        padding: 3.5px;
        border-radius: 999px;
        background: rgba(235, 240, 247, 0.92);
        border: 1px solid rgba(203, 213, 225, 0.72);
        width: 228px;
        box-shadow: inset 0 1px 2px rgba(15, 23, 42, 0.05), 0 4px 12px rgba(15, 23, 42, 0.04);
        backdrop-filter: blur(10px);
      }
      [data-theme="dark"] .bt-seg {
        background: rgba(255, 255, 255, 0.08);
        border-color: rgba(255, 255, 255, 0.12);
      }
      .bt-thumb {
        position: absolute;
        top: 3.5px;
        left: 3.5px;
        height: calc(100% - 7px);
        border-radius: 999px;
        background: linear-gradient(180deg, #ffffff 0%, #f8fafc 100%);
        box-shadow: 0 3px 10px rgba(15, 23, 42, 0.11), 0 0 0 0.5px rgba(15, 23, 42, 0.06), inset 0 1px 0 #ffffff;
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
        padding: 6.5px 11px;
        font-size: 12px;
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
        padding: 1.5px 6px;
        border-radius: 999px;
        background: color-mix(in srgb, var(--accent) 14%, transparent);
        color: var(--accent);
        font-variant-numeric: tabular-nums;
      }
      .bt-card {
        position: relative;
        width: 100%;
        border-radius: 24px;
        background: rgba(255, 255, 255, 0.94);
        border: 1px solid rgba(226, 232, 240, 0.95);
        box-shadow: 0 22px 48px rgba(15, 23, 42, 0.08), 0 2px 8px rgba(15, 23, 42, 0.03), inset 0 1px 0 rgba(255, 255, 255, 0.95);
        overflow: hidden;
        transform-style: preserve-3d;
        will-change: transform, box-shadow, border-color;
        transition: border-color 280ms ease, box-shadow 280ms ease;
      }
      .bt-card.yearly {
        border-color: color-mix(in srgb, var(--accent) 34%, #e2e8f0);
        box-shadow: 0 24px 52px rgba(15, 23, 42, 0.09), 0 6px 24px color-mix(in srgb, var(--accent) 15%, transparent), inset 0 1px 0 rgba(255, 255, 255, 0.98);
      }
      [data-theme="dark"] .bt-card {
        background: rgba(13, 18, 28, 0.92);
        border-color: rgba(255, 255, 255, 0.12);
        box-shadow: 0 24px 52px rgba(0, 0, 0, 0.55);
      }
      .bt-wash {
        position: absolute;
        inset: 0;
        background: radial-gradient(circle at 86% 12%, color-mix(in srgb, var(--accent) 16%, transparent) 0%, color-mix(in srgb, var(--accent) 5%, transparent) 38%, transparent 66%);
        opacity: 0;
        pointer-events: none;
        will-change: opacity;
      }
      .bt-glare {
        position: absolute;
        inset: 0;
        pointer-events: none;
        opacity: 0;
        background: radial-gradient(240px circle at var(--mx, 50%) var(--my, 50%), color-mix(in srgb, var(--accent) 12%, rgba(255,255,255,0.6)), transparent 65%);
        transition: opacity 220ms ease;
      }
      .bt-inner {
        position: relative;
        z-index: 2;
        padding: 20px 23px 20px;
        display: flex;
        flex-direction: column;
      }
      .bt-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        height: 24px;
        margin-bottom: 10px;
      }
      .bt-brand {
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.1em;
        color: #334155;
      }
      [data-theme="dark"] .bt-brand { color: #cbd5e1; }
      .bt-flex {
        font-size: 9.5px;
        font-weight: 600;
        letter-spacing: 0.12em;
        color: #94a3b8;
        position: absolute;
        right: 23px;
        transition: opacity 200ms ease, transform 220ms ease;
      }
      .bt-card.yearly .bt-flex {
        opacity: 0;
        transform: translateY(-4px);
      }
      .bt-save {
        font-size: 10px;
        font-weight: 700;
        letter-spacing: 0.06em;
        padding: 4px 10px;
        border-radius: 999px;
        background: color-mix(in srgb, var(--accent) 12%, #ffffff);
        color: var(--accent);
        border: 1px solid color-mix(in srgb, var(--accent) 28%, transparent);
        box-shadow: 0 4px 14px color-mix(in srgb, var(--accent) 16%, transparent);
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
        font-size: 21px;
        font-weight: 700;
        margin-top: 4px;
        margin-right: 1px;
        color: #334155;
      }
      [data-theme="dark"] .bt-curr { color: #cbd5e1; }
      .bt-digits {
        display: inline-flex;
        height: 48px;
        overflow: hidden;
        mask-image: linear-gradient(to bottom, transparent 0%, #000 10%, #000 90%, transparent 100%);
        -webkit-mask-image: linear-gradient(to bottom, transparent 0%, #000 10%, #000 90%, transparent 100%);
      }
      .bt-col {
        width: 26px;
        height: 48px;
        overflow: hidden;
        position: relative;
      }
      .bt-strip {
        display: flex;
        flex-direction: column;
        will-change: transform;
      }
      .bt-cell {
        height: 48px;
        line-height: 48px;
        font-size: 42px;
        font-weight: 800;
        letter-spacing: -0.04em;
        text-align: center;
      }
      .bt-unit-col {
        display: flex;
        flex-direction: column;
        justify-content: flex-end;
        margin-left: 6px;
        margin-top: 10px;
        line-height: 1.1;
      }
      .bt-strike {
        font-size: 11px;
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
        font-size: 12px;
        font-weight: 600;
        color: #64748b;
      }
      .bt-note {
        margin-top: 5px;
        font-size: 11.5px;
        color: #64748b;
        min-height: 17px;
      }
      .bt-note-hl {
        color: var(--accent);
        font-weight: 700;
      }
      .bt-divider {
        height: 1px;
        background: #f1f5f9;
        margin: 13px 0 12px;
      }
      [data-theme="dark"] .bt-divider { background: rgba(255, 255, 255, 0.08); }
      .bt-list {
        list-style: none;
        margin: 0 0 16px;
        padding: 0;
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .bt-list li {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 12px;
        color: #334155;
      }
      [data-theme="dark"] .bt-list li { color: #cbd5e1; }
      .bt-ck {
        font-size: 11.5px;
        font-weight: 800;
        color: #64748b;
        transition: color 240ms ease;
      }
      .bt-card.yearly .bt-ck { color: var(--accent); }
      .bt-ft { flex: 1; }
      .bt-tag {
        font-size: 10px;
        color: #94a3b8;
        font-weight: 600;
      }
      .bt-cta {
        border: 0;
        border-radius: 999px;
        padding: 11.5px 18px;
        background: linear-gradient(180deg, #1e293b 0%, #0f172a 100%);
        color: #ffffff;
        font-size: 12.5px;
        font-weight: 600;
        letter-spacing: 0.01em;
        cursor: pointer;
        box-shadow: 0 10px 22px rgba(15, 23, 42, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.14);
        transition: transform 140ms cubic-bezier(0.2, 0.8, 0.2, 1), background 180ms ease, box-shadow 180ms ease;
      }
      .bt-card.yearly .bt-cta {
        box-shadow: 0 12px 26px color-mix(in srgb, var(--accent) 24%, rgba(15, 23, 42, 0.22)), inset 0 1px 0 rgba(255, 255, 255, 0.18);
      }
      [data-theme="dark"] .bt-cta {
        background: var(--accent);
      }
      .bt-cta:active { transform: scale(0.97); }
    `,
    js: `
      const canvas = document.getElementById('btCanvas');
      const ctx = canvas.getContext('2d');
      const shell = document.getElementById('btShell');
      const card = document.getElementById('btCard');
      const wash = document.getElementById('btWash');
      const glare = document.getElementById('btGlare');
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

      const idle = FORMA.createIdleController(shell, 2800);
      const thumbSpring = new FORMA.Spring(0, { stiffness: 260, damping: 24 });
      const badgeSpring = new FORMA.Spring(0, { stiffness: 320, damping: 20 });
      const rxSpring = new FORMA.Spring(0, { stiffness: 220, damping: 22 });
      const rySpring = new FORMA.Spring(0, { stiffness: 220, damping: 22 });
      const hoverSpring = new FORMA.Spring(0, { stiffness: 210, damping: 22 });
      let annual = false;
      let lastPhase = 0;
      let mx = 0.5, my = 0.5, cw = 0, ch = 0, dpr = 1;
      const sparks = [];

      function hexToRgb(hex) {
        const m = /^#?([a-f\\d]{2})([a-f\\d]{2})([a-f\\d]{2})$/i.exec(hex || '#0284c7');
        return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [2, 132, 199];
      }

      function syncCanvas() {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, window.innerWidth);
        const h = Math.max(1, window.innerHeight);
        if (w !== cw || h !== ch) {
          cw = w; ch = h;
          canvas.width = Math.round(w * dpr);
          canvas.height = Math.round(h * dpr);
        }
      }

      function spawnSparks() {
        for (let i = 0; i < 14; i++) {
          const ang = (i / 14) * Math.PI * 2 + Math.random() * 0.4;
          const spd = 48 + Math.random() * 88;
          sparks.push({
            x: cw * 0.5 + (Math.random() - 0.5) * 140,
            y: ch * 0.44 + (Math.random() - 0.5) * 70,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd - 16,
            life: 1,
            r: 1.5 + Math.random() * 2.2
          });
        }
      }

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
        if (animateBadge && annual) {
          badgeSpring.impulse(3.2);
          spawnSparks();
        }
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

      window.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        mx = FORMA.clamp(e.clientX / Math.max(1, window.innerWidth), 0, 1);
        my = FORMA.clamp(e.clientY / Math.max(1, window.innerHeight), 0, 1);
        const nx = FORMA.clamp((e.clientX - r.left) / Math.max(1, r.width), 0, 1);
        const ny = FORMA.clamp((e.clientY - r.top) / Math.max(1, r.height), 0, 1);
        const inside = e.clientX >= r.left - 36 && e.clientX <= r.right + 36 && e.clientY >= r.top - 56 && e.clientY <= r.bottom + 24;
        if (inside) {
          idle.markInput();
          hoverSpring.set(1);
          rySpring.set((nx - 0.5) * 3.5);
          rxSpring.set((0.5 - ny) * 2.5);
          glare.style.setProperty('--mx', (nx * 100).toFixed(1) + '%');
          glare.style.setProperty('--my', (ny * 100).toFixed(1) + '%');
          glare.style.opacity = '0.7';
          if (nx > 0.54 && !annual) {
            annual = true;
            syncTargets(true);
          }
        } else {
          hoverSpring.set(0);
          rxSpring.set(0);
          rySpring.set(0);
          glare.style.opacity = '0';
        }
      });

      btnM.addEventListener('click', () => { annual = false; idle.markInput(); syncTargets(true); });
      btnA.addEventListener('click', () => { annual = true; idle.markInput(); syncTargets(true); });
      let downX = 0;
      let downY = 0;
      card.addEventListener('pointerdown', (e) => { downX = e.clientX; downY = e.clientY; idle.markInput(); });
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
        spawnSparks();
        setTimeout(() => { ctaEl.textContent = annual ? 'Start Yearly Pro →' : 'Start Monthly Pro →'; }, 1300);
      });

      FORMA.onUpdate(() => syncTargets(false));
      syncTargets(false);
      const initP = computePrice();
      const initS = String(initP.active).padStart(2, '0');
      digitSprings[0].snap(Number(initS[0]));
      digitSprings[1].snap(Number(initS[1]));

      FORMA.createLoop(({ dt, elapsed }) => {
        syncCanvas();
        const t = Math.max(0, elapsed);
        if (idle.idle) {
          const cyc = t % 5.4;
          const phase = cyc >= 2.0 && cyc < 4.4 ? 1 : 0;
          if (phase !== lastPhase) {
            lastPhase = phase;
            annual = phase === 1;
            syncTargets(true);
          }
        }

        const tv = FORMA.clamp(thumbSpring.step(dt), -0.05, 1.05);
        const mW = btnM.offsetWidth || 98;
        const aW = btnA.offsetWidth || 122;
        const w = FORMA.lerp(mW, aW, FORMA.clamp(tv, 0, 1));
        const x = tv * mW;
        thumb.style.width = w.toFixed(2) + 'px';
        thumb.style.transform = 'translate3d(' + x.toFixed(2) + 'px, 0, 0)';

        const bs = badgeSpring.step(dt);
        const bc = FORMA.clamp(bs, 0, 1.25);
        saveEl.style.opacity = FORMA.clamp(bs, 0, 1).toFixed(3);
        saveEl.style.transform = 'scale(' + (0.76 + bc * 0.24).toFixed(3) + ')';
        wash.style.opacity = FORMA.clamp(bs, 0, 1).toFixed(3);

        const rx = rxSpring.step(dt);
        const ry = rySpring.step(dt);
        const hv = hoverSpring.step(dt);
        const floatY = Math.sin(t * 1.4) * 1.4 - hv * 2.5;
        card.style.transform = 'translate3d(0,' + floatY.toFixed(2) + 'px,0) rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg)';

        for (let i = 0; i < 2; i++) {
          const dv = digitSprings[i].step(dt);
          cols[i].style.transform = 'translate3d(0, ' + (-dv * 48).toFixed(2) + 'px, 0)';
        }

        // Ambient refraction aura + sparks on background canvas
        ctx.save();
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, cw, ch);
        const rgb = hexToRgb(String(FORMA.params.accent || '#0284c7'));
        const auraAmt = 0.045 + FORMA.clamp(bs, 0, 1) * 0.085 + hv * 0.04;
        const ax = cw * (0.5 + Math.sin(t * 0.7) * 0.05 + (mx - 0.5) * 0.14 * hv);
        const ay = ch * (0.52 + Math.cos(t * 0.6) * 0.04 + (my - 0.5) * 0.12 * hv);
        const g = ctx.createRadialGradient(ax, ay, 24, ax, ay, Math.max(cw, ch) * 0.44);
        g.addColorStop(0, 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',' + auraAmt.toFixed(3) + ')');
        g.addColorStop(0.55, 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',' + (auraAmt * 0.35).toFixed(3) + ')');
        g.addColorStop(1, 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, cw, ch);

        for (let i = sparks.length - 1; i >= 0; i--) {
          const sp = sparks[i];
          sp.x += sp.vx * dt;
          sp.y += sp.vy * dt;
          sp.vx *= 0.94;
          sp.vy *= 0.94;
          sp.life -= dt * 1.45;
          if (sp.life <= 0) { sparks.splice(i, 1); continue; }
          ctx.fillStyle = 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',' + (sp.life * 0.45).toFixed(3) + ')';
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, sp.r * sp.life, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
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
      <canvas class="qs-bg-canvas" id="qsCanvas"></canvas>
      <div class="qs-card" id="qsCard">
        <div class="qs-glare" id="qsGlare"></div>
        <div class="qs-head">
          <div class="qs-left">
            <div class="qs-kicker mono">API &amp; COMPUTE QUOTA ESTIMATOR</div>
            <div class="qs-val-line">
              <span class="qs-quota tabular" id="qsQuota">65K</span>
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
          <div class="qs-tip mono" id="qsTip">65K</div>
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
          <span id="qsEff">EFFECTIVE RATE  $0.97 / 1K REQ</span>
          <span><em class="qs-vol" id="qsVol">BASELINE RATE</em> · ZERO LOCK-IN</span>
        </div>
      </div>
    `,
    css: `
      body {
        background: #f8f9fb;
      }
      [data-theme="dark"] body, body[data-theme="dark"] {
        background: #050608;
      }
      .qs-bg-canvas {
        position: fixed;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 0;
      }
      .qs-card {
        position: relative;
        z-index: 2;
        width: 516px;
        max-width: 94vw;
        padding: 26px 28px 22px;
        border-radius: 26px;
        background: rgba(255, 255, 255, 0.94);
        border: 1px solid rgba(226, 232, 240, 0.95);
        box-shadow: 0 24px 54px rgba(15, 23, 42, 0.08), 0 2px 10px rgba(15, 23, 42, 0.03), inset 0 1px 0 rgba(255, 255, 255, 0.96);
        cursor: ew-resize;
        touch-action: none;
        user-select: none;
        overflow: hidden;
        will-change: transform;
      }
      [data-theme="dark"] .qs-card {
        background: rgba(13, 18, 28, 0.92);
        border-color: rgba(255, 255, 255, 0.12);
        box-shadow: 0 24px 52px rgba(0, 0, 0, 0.55);
      }
      .qs-glare {
        position: absolute;
        inset: 0;
        pointer-events: none;
        opacity: 0;
        background: radial-gradient(280px circle at var(--mx, 50%) var(--my, 50%), color-mix(in srgb, var(--accent) 11%, rgba(255,255,255,0.45)), transparent 65%);
        transition: opacity 220ms ease;
      }
      .qs-head {
        position: relative;
        z-index: 2;
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        margin-bottom: 22px;
      }
      .qs-kicker {
        font-size: 9.5px;
        font-weight: 700;
        letter-spacing: 0.12em;
        color: #94a3b8;
        margin-bottom: 7px;
      }
      .qs-val-line {
        display: flex;
        align-items: baseline;
        gap: 7px;
      }
      .qs-quota {
        font-size: 36px;
        font-weight: 800;
        letter-spacing: -0.035em;
        color: var(--ink, #0f172a);
        line-height: 1;
      }
      .qs-unit {
        font-size: 10px;
        font-weight: 600;
        letter-spacing: 0.08em;
        color: #94a3b8;
      }
      .qs-right {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: 7px;
      }
      .qs-badge {
        font-size: 9.5px;
        font-weight: 700;
        letter-spacing: 0.08em;
        padding: 3.5px 10px;
        border-radius: 999px;
        background: color-mix(in srgb, var(--accent) 12%, #ffffff);
        color: var(--accent);
        border: 1px solid color-mix(in srgb, var(--accent) 26%, transparent);
      }
      .qs-cost-val {
        font-size: 32px;
        font-weight: 800;
        letter-spacing: -0.03em;
        color: var(--ink, #0f172a);
        line-height: 1;
      }
      .qs-cost-sub {
        font-size: 12px;
        font-weight: 600;
        color: #94a3b8;
        margin-left: 2px;
      }
      .qs-ruler-area {
        position: relative;
        z-index: 2;
        padding-top: 30px;
      }
      .qs-tip {
        position: absolute;
        top: 0;
        left: 0;
        padding: 4px 10px;
        border-radius: 8px;
        background: #0f172a;
        color: #ffffff;
        font-size: 10.5px;
        font-weight: 700;
        letter-spacing: 0.04em;
        white-space: nowrap;
        pointer-events: none;
        box-shadow: 0 8px 18px rgba(15, 23, 42, 0.24);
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
        top: 32px;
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
        height: 12px;
        background: #94a3b8;
      }
      [data-theme="dark"] .qs-tick { background: rgba(255, 255, 255, 0.16); }
      [data-theme="dark"] .qs-tick.major { background: rgba(255, 255, 255, 0.34); }
      .qs-rail-wrap {
        position: relative;
        height: 34px;
        margin-top: 10px;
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
        background: #e2e8f0;
        overflow: hidden;
      }
      [data-theme="dark"] .qs-track { background: rgba(255, 255, 255, 0.12); }
      .qs-fill {
        height: 100%;
        width: 12%;
        border-radius: 999px;
        background: linear-gradient(90deg, #38bdf8, var(--accent));
        box-shadow: 0 0 12px color-mix(in srgb, var(--accent) 45%, transparent);
        will-change: width;
      }
      .qs-thumb {
        position: absolute;
        top: 50%;
        left: 0;
        width: 22px;
        height: 22px;
        border-radius: 50%;
        background: #ffffff;
        border: 2.5px solid var(--accent);
        box-shadow: 0 0 0 5px color-mix(in srgb, var(--accent) 18%, transparent), 0 6px 16px rgba(15, 23, 42, 0.2);
        display: flex;
        align-items: center;
        justify-content: center;
        will-change: transform;
      }
      .qs-thumb-dot {
        width: 6.5px;
        height: 6.5px;
        border-radius: 50%;
        background: var(--accent);
      }
      .qs-stops-row {
        position: relative;
        z-index: 2;
        display: flex;
        justify-content: space-between;
        margin-top: 6px;
        margin-bottom: 16px;
      }
      .qs-stop {
        display: flex;
        flex-direction: column;
        gap: 2px;
        font-size: 11px;
        font-weight: 600;
        color: #94a3b8;
        cursor: pointer;
        transition: color 180ms ease;
      }
      .qs-stop:nth-child(2), .qs-stop:nth-child(3) { text-align: center; }
      .qs-stop:last-child { text-align: right; }
      .qs-stop em {
        font-style: normal;
        font-size: 9.5px;
        font-weight: 600;
        color: #cbd5e1;
      }
      .qs-stop.active { color: var(--ink, #0f172a); }
      .qs-stop.active em { color: var(--accent); }
      .qs-foot {
        position: relative;
        z-index: 2;
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding-top: 13px;
        border-top: 1px solid #f1f5f9;
        font-size: 9px;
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
      const canvas = document.getElementById('qsCanvas');
      const ctx = canvas.getContext('2d');
      const card = document.getElementById('qsCard');
      const glare = document.getElementById('qsGlare');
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

      function hexToRgb(hex) {
        const m = /^#?([a-f\\d]{2})([a-f\\d]{2})([a-f\\d]{2})$/i.exec(hex || '#0284c7');
        return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [2, 132, 199];
      }

      const idle = FORMA.createIdleController(card, 2600);
      const pos = new FORMA.Spring(0.03, { stiffness: 190, damping: 24 });
      const costSpring = new FORMA.Spring(65, { stiffness: 190, damping: 23 });
      const pressSpring = new FORMA.Spring(1, { stiffness: 420, damping: 24 });
      const hoverSpring = new FORMA.Spring(0, { stiffness: 200, damping: 22 });
      let dragging = false;
      let cw = 0, ch = 0, dpr = 1;

      function syncCanvas() {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, window.innerWidth);
        const h = Math.max(1, window.innerHeight);
        if (w !== cw || h !== ch) {
          cw = w; ch = h;
          canvas.width = Math.round(w * dpr);
          canvas.height = Math.round(h * dpr);
        }
      }

      function setFromClientX(clientX) {
        const r = rail.getBoundingClientRect();
        const raw = FORMA.clamp((clientX - r.left) / (r.width || 1), 0, 1);
        const mag = Number(FORMA.params.magnetism) || 0.78;
        pos.set(FORMA.magneticSnap(raw, stops, 0.065, mag));
      }

      card.addEventListener('pointerdown', (e) => {
        if (e.target.closest('.qs-stop')) return;
        dragging = true;
        idle.markInput();
        card.setPointerCapture(e.pointerId);
        pressSpring.set(1.18);
        setFromClientX(e.clientX);
      });
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const nx = FORMA.clamp((e.clientX - r.left) / Math.max(1, r.width), 0, 1);
        const ny = FORMA.clamp((e.clientY - r.top) / Math.max(1, r.height), 0, 1);
        glare.style.setProperty('--mx', (nx * 100).toFixed(1) + '%');
        glare.style.setProperty('--my', (ny * 100).toFixed(1) + '%');
        glare.style.opacity = '0.85';
        hoverSpring.set(1);
        if (dragging) {
          idle.markInput();
          setFromClientX(e.clientX);
        }
      });
      card.addEventListener('pointerleave', () => {
        if (!dragging) {
          glare.style.opacity = '0';
          hoverSpring.set(0);
        }
      });
      const endDrag = () => {
        if (!dragging) return;
        dragging = false;
        pressSpring.set(1);
      };
      card.addEventListener('pointerup', endDrag);
      card.addEventListener('pointercancel', endDrag);

      stopNodes.forEach((node, idx) => {
        node.addEventListener('click', (e) => {
          e.stopPropagation();
          idle.markInput();
          pos.set(stops[idx]);
        });
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        syncCanvas();
        const t = Math.max(0, elapsed);
        if (idle.idle && !dragging) {
          const cyc = t % 6.0;
          let target = 0.03;
          if (cyc < 1.1) target = 0.03;
          else if (cyc < 2.4) target = 0.085;
          else if (cyc < 3.7) target = 0.333;
          else if (cyc < 4.9) target = 0.68;
          else target = 0.92;
          pos.set(target);
        }

        const v = FORMA.clamp(pos.step(dt), 0, 1);
        const ps = pressSpring.step(dt);
        const hv = hoverSpring.step(dt);
        const segF = v * 3;
        const i0 = Math.min(2, Math.floor(segF));
        const frac = segF - i0;
        const reqK = FORMA.lerp(tiers[i0].reqK, tiers[i0 + 1].reqK, frac);
        const mult = Number(FORMA.params.unitRate) || 1.0;
        const rawPrice = FORMA.lerp(tiers[i0].price, tiers[i0 + 1].price, frac) * mult;
        costSpring.set(rawPrice);
        const dispCost = costSpring.step(dt);
        const tierIdx = FORMA.clamp(Math.round(v * 3), 0, 3);

        const rw = rail.clientWidth || 460;
        const x = v * rw;
        fillEl.style.width = (v * 100).toFixed(2) + '%';
        thumbEl.style.transform = 'translate3d(' + (x - 11).toFixed(2) + 'px, -50%, 0) scale(' + ps.toFixed(3) + ')';

        const qStr = fmtReq(reqK);
        tipEl.textContent = qStr;
        const tw = tipEl.offsetWidth || 42;
        const tx = FORMA.clamp(x - tw * 0.5, 0, Math.max(0, rw - tw));
        tipEl.style.transform = 'translate3d(' + tx.toFixed(2) + 'px, 0, 0)';

        quotaEl.textContent = qStr;
        tierEl.textContent = '• ' + tiers[tierIdx].name;
        costEl.textContent = fmtMoney(dispCost);
        const perK = dispCost / Math.max(1, reqK);
        effEl.textContent = 'EFFECTIVE RATE  $' + perK.toFixed(2) + ' / 1K REQ';
        volEl.textContent = tiers[tierIdx].vol;
        card.style.transform = 'translate3d(0,' + (-hv * 2).toFixed(2) + 'px,0)';

        for (let i = 0; i < stopNodes.length; i++) {
          stopNodes[i].classList.toggle('active', i === tierIdx);
        }

        // Dynamic sky-blue ambient halo tracking slider position
        ctx.save();
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, cw, ch);
        const rgb = hexToRgb(String(FORMA.params.accent || '#0284c7'));
        const gx = cw * (0.24 + v * 0.52);
        const gy = ch * 0.54;
        const a = 0.06 + v * 0.07 + hv * 0.04;
        const g = ctx.createRadialGradient(gx, gy, 24, gx, gy, Math.max(cw, ch) * 0.42);
        g.addColorStop(0, 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',' + a.toFixed(3) + ')');
        g.addColorStop(0.55, 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',' + (a * 0.35).toFixed(3) + ')');
        g.addColorStop(1, 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, cw, ch);
        ctx.restore();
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
      <canvas class="ps-bg-canvas" id="psBgCanvas"></canvas>
      <div class="ps-wrap" id="psWrap">
        <div class="ps-seal-zone" id="psZone">
          <canvas class="ps-canvas" id="psCanvas"></canvas>
          <div class="ps-center">
            <span class="ps-pct mono tabular" id="psPct">26%</span>
            <svg class="ps-svg" id="psSvg" viewBox="0 0 64 64" width="64" height="64" fill="none">
              <path id="psCheck" d="M17 33.5L27.5 43.5L47.5 21.5" stroke="#f8fafc" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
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
      body {
        background: #050608;
      }
      .ps-bg-canvas {
        position: fixed;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 0;
      }
      .ps-wrap {
        position: relative;
        z-index: 2;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 14px;
        cursor: pointer;
        user-select: none;
        perspective: 900px;
      }
      .ps-seal-zone {
        position: relative;
        width: 288px;
        height: 288px;
        display: flex;
        align-items: center;
        justify-content: center;
        will-change: transform;
      }
      .ps-canvas {
        position: absolute;
        inset: 0;
        width: 288px;
        height: 288px;
        pointer-events: none;
      }
      .ps-center {
        position: relative;
        z-index: 2;
        width: 144px;
        height: 144px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .ps-pct {
        position: absolute;
        font-size: 13.5px;
        font-weight: 600;
        letter-spacing: 0.1em;
        color: rgba(203, 213, 225, 0.85);
        will-change: opacity, transform;
      }
      .ps-svg {
        position: relative;
        filter: drop-shadow(0 0 14px color-mix(in srgb, var(--accent) 85%, transparent));
        will-change: opacity, transform;
      }
      .ps-pill {
        display: inline-flex;
        align-items: center;
        gap: 9px;
        padding: 7px 16px;
        border-radius: 999px;
        background: rgba(9, 14, 24, 0.9);
        border: 1px solid color-mix(in srgb, var(--accent) 42%, rgba(255, 255, 255, 0.12));
        box-shadow: 0 12px 30px rgba(0, 0, 0, 0.55), 0 0 22px color-mix(in srgb, var(--accent) 22%, transparent);
        font-size: 10.5px;
        letter-spacing: 0.1em;
        color: #94a3b8;
        will-change: opacity, transform;
      }
      .ps-dot {
        width: 6.5px;
        height: 6.5px;
        border-radius: 50%;
        background: var(--accent);
        box-shadow: 0 0 10px var(--accent);
      }
      .ps-amt {
        color: #f8fafc;
        font-weight: 700;
        font-size: 11px;
        letter-spacing: 0.04em;
      }
      .ps-sep {
        width: 1px;
        height: 11px;
        background: rgba(148, 163, 184, 0.28);
      }
      .ps-lbl {
        color: #cbd5e1;
        font-weight: 600;
      }
    `,
    js: `
      const bgCanvas = document.getElementById('psBgCanvas');
      const bgCtx = bgCanvas.getContext('2d');
      const wrap = document.getElementById('psWrap');
      const zone = document.getElementById('psZone');
      const canvas = document.getElementById('psCanvas');
      const ctx = canvas.getContext('2d');
      const pctEl = document.getElementById('psPct');
      const svgEl = document.getElementById('psSvg');
      const checkPath = document.getElementById('psCheck');
      const pillEl = document.getElementById('psPill');

      const S = 288;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = S * dpr;
      canvas.height = S * dpr;
      ctx.scale(dpr, dpr);

      const pathLen = 54;
      checkPath.style.strokeDasharray = String(pathLen);

      let manualClock = -1;
      let bw = 0, bh = 0;
      let mx = 0.5, my = 0.5;
      const hoverSpring = new FORMA.Spring(0, { stiffness: 220, damping: 22 });
      const rxSpring = new FORMA.Spring(0, { stiffness: 210, damping: 20 });
      const rySpring = new FORMA.Spring(0, { stiffness: 210, damping: 20 });

      function syncBg() {
        const w = Math.max(1, window.innerWidth);
        const h = Math.max(1, window.innerHeight);
        if (w !== bw || h !== bh) {
          bw = w; bh = h;
          bgCanvas.width = Math.round(w * dpr);
          bgCanvas.height = Math.round(h * dpr);
        }
      }

      window.addEventListener('pointermove', (e) => {
        mx = FORMA.clamp(e.clientX / Math.max(1, window.innerWidth), 0, 1);
        my = FORMA.clamp(e.clientY / Math.max(1, window.innerHeight), 0, 1);
        const r = zone.getBoundingClientRect();
        const nx = FORMA.clamp((e.clientX - r.left) / Math.max(1, r.width), 0, 1);
        const ny = FORMA.clamp((e.clientY - r.top) / Math.max(1, r.height), 0, 1);
        const dist = Math.hypot(nx - 0.5, ny - 0.5);
        if (dist < 0.72) {
          hoverSpring.set(1);
          rySpring.set((nx - 0.5) * 14);
          rxSpring.set((0.5 - ny) * 14);
        } else {
          hoverSpring.set(0);
          rxSpring.set(0);
          rySpring.set(0);
        }
      });

      wrap.addEventListener('click', () => {
        manualClock = manualClock >= 0 && manualClock < 1.0 ? 1.15 : 0.02;
      });
      wrap.addEventListener('pointerdown', () => {
        hoverSpring.impulse(2.5);
      });

      function hexToRgb(hex) {
        const c = (hex || '#38bdf8').replace('#', '');
        const n = parseInt(c.length === 3 ? c.split('').map((x) => x + x).join('') : c, 16);
        if (Number.isNaN(n)) return [56, 189, 248];
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }

      FORMA.createLoop(({ dt, elapsed }) => {
        syncBg();
        const spd = Number(FORMA.params.rippleSpeed) || 1.0;
        const rings = Math.max(2, Math.round(Number(FORMA.params.ringCount) || 3));
        const rgb = hexToRgb(String(FORMA.params.accent || '#38bdf8'));
        const rgba = (a) => 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',' + FORMA.clamp(a, 0, 1).toFixed(3) + ')';

        let localT;
        if (manualClock >= 0) {
          manualClock += dt * spd;
          if (manualClock >= 4.9) manualClock = -1;
          localT = manualClock >= 0 ? manualClock : ((elapsed * spd) % 4.9);
        } else {
          localT = (Math.max(0, elapsed) * spd) % 4.9;
        }

        const scanDur = 1.15;
        const scanDone = localT >= scanDur;
        const scanP = FORMA.clamp(localT / scanDur, 0, 1);
        const postT = Math.max(0, localT - scanDur);

        const checkP = scanDone ? FORMA.clamp((postT - 0.02) / 0.42, 0, 1) : 0;
        const easeCheck = 1 - Math.pow(1 - checkP, 3);
        const pillP = scanDone ? FORMA.clamp((postT - 0.14) / 0.45, 0, 1) : 0;
        const easePill = 1 - Math.pow(1 - pillP, 3);

        const hv = hoverSpring.step(dt);
        const rx = rxSpring.step(dt);
        const ry = rySpring.step(dt);
        zone.style.transform = 'rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg) scale(' + (1 + hv * 0.03).toFixed(3) + ')';

        pctEl.textContent = Math.max(1, Math.min(99, Math.round(scanP * 100))) + '%';
        pctEl.style.opacity = scanDone ? '0' : (0.55 + scanP * 0.45).toFixed(3);
        pctEl.style.transform = 'scale(' + (0.94 + scanP * 0.08).toFixed(3) + ')';

        svgEl.style.opacity = scanDone ? '1' : '0';
        const cScale = scanDone ? (0.94 + 0.12 * easeCheck + Math.exp(-postT * 5.0) * 0.15) : 0.78;
        svgEl.style.transform = 'scale(' + cScale.toFixed(3) + ')';
        checkPath.style.strokeDashoffset = (pathLen * (1 - easeCheck)).toFixed(2);

        pillEl.style.opacity = easePill.toFixed(3);
        pillEl.style.transform = 'translate3d(0, ' + ((1 - easePill) * 10).toFixed(2) + 'px, 0)';

        const flashBoost = scanDone ? Math.exp(-postT * 1.9) * 0.65 : 0;

        // Background atmospheric bloom canvas
        bgCtx.save();
        bgCtx.scale(dpr, dpr);
        bgCtx.clearRect(0, 0, bw, bh);
        const bgx = bw * (0.5 + (mx - 0.5) * 0.08 * hv);
        const bgy = bh * (0.47 + (my - 0.5) * 0.08 * hv);
        const bgR = Math.max(bw, bh) * 0.44;
        const bgG = bgCtx.createRadialGradient(bgx, bgy, 18, bgx, bgy, bgR);
        bgG.addColorStop(0, rgba(0.14 + flashBoost * 0.24 + hv * 0.07));
        bgG.addColorStop(0.45, rgba(0.05 + flashBoost * 0.1));
        bgG.addColorStop(1, rgba(0));
        bgCtx.fillStyle = bgG;
        bgCtx.fillRect(0, 0, bw, bh);
        bgCtx.restore();

        // Main optical seal canvas
        ctx.clearRect(0, 0, S, S);
        const cx = S * 0.5;
        const cy = S * 0.5;
        const rBase = 74;

        const halo = ctx.createRadialGradient(cx, cy, 22, cx, cy, 142);
        halo.addColorStop(0, rgba(0.28 + flashBoost + hv * 0.1));
        halo.addColorStop(0.54, rgba(0.1 + flashBoost * 0.55));
        halo.addColorStop(1, rgba(0));
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(cx, cy, 154, 0, Math.PI * 2);
        ctx.fill();

        // Outer concentric architectural ring
        ctx.beginPath();
        ctx.arc(cx, cy, rBase + 20, 0, Math.PI * 2);
        ctx.strokeStyle = scanDone ? rgba(0.28 + flashBoost * 0.4 + hv * 0.12) : 'rgba(148, 163, 184, 0.12)';
        ctx.lineWidth = 1.1;
        ctx.stroke();

        // Brushed obsidian inner disc with top-left specular bevel
        const discGrad = ctx.createRadialGradient(cx - 20, cy - 26, 6, cx, cy, rBase);
        discGrad.addColorStop(0, 'rgba(54, 78, 114, 0.56)');
        discGrad.addColorStop(0.52, 'rgba(16, 25, 42, 0.90)');
        discGrad.addColorStop(1, 'rgba(7, 11, 20, 0.97)');
        ctx.fillStyle = discGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, rBase, 0, Math.PI * 2);
        ctx.fill();

        // Top specular rim arc
        ctx.beginPath();
        ctx.arc(cx, cy, rBase - 1.5, -Math.PI * 0.85, -Math.PI * 0.15);
        ctx.strokeStyle = 'rgba(226, 232, 240, 0.28)';
        ctx.lineWidth = 1.3;
        ctx.stroke();

        // Inner mechanical dial bezel ring
        ctx.beginPath();
        ctx.arc(cx, cy, rBase - 18, 0, Math.PI * 2);
        ctx.strokeStyle = scanDone ? rgba(0.38 + flashBoost * 0.45) : 'rgba(148, 163, 184, 0.18)';
        ctx.lineWidth = 1.15;
        ctx.stroke();

        // 64 precision radar ticks
        const tickCount = 64;
        for (let i = 0; i < tickCount; i++) {
          const ang = (i / tickCount) * Math.PI * 2 - Math.PI * 0.5;
          const activeTick = scanDone || (i / tickCount) <= scanP;
          const major = i % 4 === 0;
          const len = major ? 9.5 : 5;
          const r1 = rBase - 15.5;
          const r2 = r1 + len;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
          ctx.lineTo(cx + Math.cos(ang) * r2, cy + Math.sin(ang) * r2);
          ctx.strokeStyle = activeTick ? rgba(scanDone ? 0.62 + flashBoost * 0.35 : 0.78) : 'rgba(148, 163, 184, 0.16)';
          ctx.lineWidth = major ? 1.45 : 0.95;
          ctx.stroke();
        }

        // Base perimeter track
        ctx.beginPath();
        ctx.arc(cx, cy, rBase, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.24)';
        ctx.lineWidth = 1.6;
        ctx.stroke();

        // Luminous progress / confirmation arc + plasma comet head
        const endAng = -Math.PI * 0.5 + (scanDone ? Math.PI * 2 : scanP * Math.PI * 2);
        ctx.save();
        ctx.shadowColor = rgba(1);
        ctx.shadowBlur = scanDone ? (26 + flashBoost * 46 + hv * 12) : 16;
        ctx.beginPath();
        ctx.arc(cx, cy, rBase, -Math.PI * 0.5, endAng);
        ctx.strokeStyle = scanDone ? 'rgba(240, 249, 255, ' + Math.min(1, 0.92 + flashBoost).toFixed(3) + ')' : rgba(0.96);
        ctx.lineWidth = scanDone ? (3.2 + flashBoost * 3.8) : 2.8;
        ctx.lineCap = 'round';
        ctx.stroke();
        ctx.restore();

        if (!scanDone) {
          const hx = cx + Math.cos(endAng) * rBase;
          const hy = cy + Math.sin(endAng) * rBase;
          const headG = ctx.createRadialGradient(hx, hy, 1, hx, hy, 18);
          headG.addColorStop(0, 'rgba(255, 255, 255, 0.98)');
          headG.addColorStop(0.35, rgba(0.8));
          headG.addColorStop(1, rgba(0));
          ctx.fillStyle = headG;
          ctx.beginPath();
          ctx.arc(hx, hy, 18, 0, Math.PI * 2);
          ctx.fill();
        }

        if (scanDone) {
          for (let i = 0; i < rings; i++) {
            const delay = i * 0.22;
            const rp = (postT - delay) / 1.8;
            if (rp > 0 && rp < 1.12) {
              const ep = 1 - Math.pow(1 - Math.min(1, rp), 2.1);
              const rr = rBase + 8 + ep * 66;
              const alpha = Math.max(0, Math.sin(Math.min(1, rp) * Math.PI) * (i === 0 ? 1.0 : 0.78));
              ctx.save();
              ctx.shadowColor = rgba(Math.min(1, alpha * 1.1));
              ctx.shadowBlur = 22;
              ctx.beginPath();
              ctx.arc(cx, cy, rr, 0, Math.PI * 2);
              ctx.strokeStyle = i === 0 ? 'rgba(224, 242, 254, ' + alpha.toFixed(3) + ')' : rgba(alpha);
              ctx.lineWidth = (3.1 - i * 0.4) * (1 - rp * 0.28);
              ctx.stroke();
              ctx.restore();
            }
          }
          // Persistent luminous double resonance halo
          const breath = 0.5 + 0.5 * Math.sin(postT * 2.4);
          ctx.save();
          ctx.shadowColor = rgba(0.8);
          ctx.shadowBlur = 18;
          ctx.beginPath();
          ctx.arc(cx, cy, rBase + 26 + breath * 3.5, 0, Math.PI * 2);
          ctx.strokeStyle = rgba(0.38 + breath * 0.22 + hv * 0.14);
          ctx.lineWidth = 1.6;
          ctx.stroke();
          ctx.restore();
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
      <canvas class="tb-bg-canvas" id="tbBgCanvas"></canvas>
      <div class="tb-wrap" id="tbWrap">
        <div class="tb-stage" id="tbStage">
          <canvas class="tb-fx-canvas" id="tbFxCanvas"></canvas>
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
      body {
        background: #f8f9fb;
      }
      [data-theme="dark"] body, body[data-theme="dark"] {
        background: #050608;
      }
      .tb-bg-canvas {
        position: fixed;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 0;
      }
      .tb-wrap {
        position: relative;
        z-index: 2;
        width: 528px;
        max-width: 94vw;
        display: flex;
        flex-direction: column;
        align-items: center;
      }
      .tb-stage {
        position: relative;
        width: 100%;
        height: 204px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .tb-fx-canvas {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 1;
      }
      .tb-bubbles {
        position: relative;
        z-index: 2;
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0 20px;
      }
      .tb-bub {
        position: relative;
        border-radius: 50%;
        border: 1.5px solid rgba(203, 213, 225, 0.78);
        background: radial-gradient(circle at 32% 22%, #ffffff 0%, #f8fafc 54%, #eef3f9 100%);
        box-shadow: 0 14px 32px rgba(15, 23, 42, 0.06), inset 0 3px 6px rgba(255, 255, 255, 0.96), inset 0 -6px 14px rgba(148, 163, 184, 0.08);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 3px;
        cursor: pointer;
        color: #0f172a;
        will-change: transform;
        transition: border-color 240ms ease, box-shadow 240ms ease, background 240ms ease;
      }
      .tb-bub::before {
        content: "";
        position: absolute;
        top: 8%;
        left: 16%;
        width: 44%;
        height: 22%;
        border-radius: 50%;
        background: linear-gradient(180deg, rgba(255, 255, 255, 0.92), rgba(255, 255, 255, 0));
        transform: rotate(-18deg);
        pointer-events: none;
      }
      [data-theme="dark"] .tb-bub {
        border-color: rgba(255, 255, 255, 0.14);
        background: radial-gradient(circle at 34% 24%, rgba(255, 255, 255, 0.14), rgba(255, 255, 255, 0.04));
        color: #f8fafc;
      }
      .tb-b0 { width: 108px; height: 108px; }
      .tb-b1 { width: 140px; height: 140px; }
      .tb-b2 { width: 158px; height: 158px; }
      .tb-bub.active {
        border: 2px solid color-mix(in srgb, var(--accent) 82%, #38bdf8);
        background: radial-gradient(circle at 50% 85%, color-mix(in srgb, var(--accent) 28%, #ffffff) 0%, color-mix(in srgb, var(--accent) 9%, #ffffff) 50%, #ffffff 100%);
        box-shadow: 0 20px 44px color-mix(in srgb, var(--accent) 28%, transparent), 0 0 0 4px color-mix(in srgb, var(--accent) 12%, transparent), inset 0 -14px 28px color-mix(in srgb, var(--accent) 22%, transparent), inset 0 3px 8px rgba(255, 255, 255, 0.98);
      }
      .tb-tier {
        font-size: 9px;
        font-weight: 700;
        letter-spacing: 0.14em;
        color: #94a3b8;
        transition: color 220ms ease;
      }
      .tb-bub.active .tb-tier { color: var(--accent); }
      .tb-num {
        font-size: 27px;
        font-weight: 800;
        letter-spacing: -0.04em;
        line-height: 1.04;
      }
      .tb-b1 .tb-num { font-size: 34px; }
      .tb-b2 .tb-num { font-size: 40px; line-height: 0.92; }
      .tb-sub {
        font-size: 8px;
        font-weight: 600;
        letter-spacing: 0.11em;
        color: #94a3b8;
      }
      .tb-anchor {
        position: absolute;
        bottom: 10px;
        width: 5.5px;
        height: 5.5px;
        border-radius: 50%;
        background: #cbd5e1;
        transition: background 220ms ease, box-shadow 220ms ease, transform 220ms ease;
      }
      .tb-bub.active .tb-anchor {
        background: var(--accent);
        box-shadow: 0 0 0 4px color-mix(in srgb, var(--accent) 24%, transparent);
        transform: scale(1.2);
      }
      .tb-callout-track {
        position: relative;
        width: 100%;
        height: 74px;
      }
      .tb-stem {
        position: absolute;
        top: -8px;
        left: 0;
        width: 1.5px;
        height: 36px;
        background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 82%, transparent), color-mix(in srgb, var(--accent) 24%, transparent));
        pointer-events: none;
        will-change: transform;
      }
      .tb-pill {
        position: absolute;
        top: 28px;
        left: 0;
        display: inline-flex;
        align-items: center;
        gap: 10px;
        padding: 7px 16px 7px 8px;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.96);
        border: 1px solid rgba(203, 213, 225, 0.85);
        box-shadow: 0 14px 32px rgba(15, 23, 42, 0.08), 0 0 0 1px rgba(255, 255, 255, 0.9) inset;
        white-space: nowrap;
        will-change: transform;
      }
      [data-theme="dark"] .tb-pill {
        background: rgba(15, 23, 42, 0.92);
        border-color: rgba(255, 255, 255, 0.12);
      }
      .tb-price {
        font-size: 10.5px;
        font-weight: 700;
        padding: 3.5px 9px;
        border-radius: 999px;
        background: color-mix(in srgb, var(--accent) 13%, #ffffff);
        color: var(--accent);
      }
      .tb-desc {
        font-size: 11.5px;
        font-weight: 500;
        color: #475569;
      }
      [data-theme="dark"] .tb-desc { color: #cbd5e1; }
    `,
    js: `
      const bgCanvas = document.getElementById('tbBgCanvas');
      const bgCtx = bgCanvas.getContext('2d');
      const fxCanvas = document.getElementById('tbFxCanvas');
      const fxCtx = fxCanvas.getContext('2d');
      const wrap = document.getElementById('tbWrap');
      const tbStageEl = document.getElementById('tbStage');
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

      const idle = FORMA.createIdleController(wrap, 2600);
      const springs = btns.map((_, i) => new FORMA.Spring(i === 0 ? 1.12 : 0.94, { stiffness: 230, damping: 19 }));
      const stemX = new FORMA.Spring(80, { stiffness: 230, damping: 23 });
      let activeIdx = 0;
      let lastCycle = 0;
      let bw = 0, bh = 0, fw = 0, fh = 0, dpr = 1;

      function hexToRgb(hex) {
        const m = /^#?([a-f\\d]{2})([a-f\\d]{2})([a-f\\d]{2})$/i.exec(hex || '#0284c7');
        return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [2, 132, 199];
      }

      function syncCanvases() {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, window.innerWidth);
        const h = Math.max(1, window.innerHeight);
        if (w !== bw || h !== bh) {
          bw = w; bh = h;
          bgCanvas.width = Math.round(w * dpr);
          bgCanvas.height = Math.round(h * dpr);
        }
        const sr = tbStageEl.getBoundingClientRect();
        const sw = Math.max(1, Math.round(sr.width));
        const sh = Math.max(1, Math.round(sr.height));
        if (sw !== fw || sh !== fh) {
          fw = sw; fh = sh;
          fxCanvas.width = Math.round(sw * dpr);
          fxCanvas.height = Math.round(sh * dpr);
        }
      }

      function getBubbleCenterX(idx) {
        const wr = wrap.getBoundingClientRect();
        const br = btns[idx].getBoundingClientRect();
        if (!wr.width || !br.width) return [76, 260, 428][idx];
        return (br.left + br.width * 0.5) - wr.left;
      }

      function select(idx, impulse) {
        activeIdx = idx;
        const pop = Number(FORMA.params.scaleGap) || 1.12;
        btns.forEach((b, i) => {
          b.classList.toggle('active', i === idx);
          springs[i].set(i === idx ? pop : 0.93);
          if (impulse && i === idx) springs[i].impulse(1.8);
        });
        priceEl.textContent = specs[idx].price;
        descEl.textContent = specs[idx].desc;
        stemX.set(getBubbleCenterX(idx));
      }

      btns.forEach((b, i) => {
        b.addEventListener('click', () => { idle.markInput(); select(i, true); });
        b.addEventListener('pointerenter', () => { idle.markInput(); select(i, true); });
      });

      tbStageEl.addEventListener('pointermove', (e) => {
        const wr = wrap.getBoundingClientRect();
        const rx = e.clientX - wr.left;
        let best = activeIdx;
        let bestD = Infinity;
        for (let i = 0; i < btns.length; i++) {
          const d = Math.abs(rx - getBubbleCenterX(i));
          if (d < bestD) { bestD = d; best = i; }
        }
        if (best !== activeIdx) {
          idle.markInput();
          select(best, true);
        }
      });

      FORMA.onUpdate(() => select(activeIdx, false));
      select(0, false);
      stemX.snap(getBubbleCenterX(0));

      FORMA.createLoop(({ dt, elapsed }) => {
        syncCanvases();
        const t = Math.max(0, elapsed);
        const amp = Number(FORMA.params.floatAmp) || 4.5;

        if (idle.idle) {
          const cyc = t % 5.4;
          const idx = cyc < 1.85 ? 0 : (cyc < 3.7 ? 1 : 2);
          if (idx !== lastCycle) {
            lastCycle = idx;
            select(idx, true);
          }
        }

        const cx = stemX.step(dt);
        stemEl.style.transform = 'translate3d(' + cx.toFixed(2) + 'px, 0, 0)';
        const wrapW = wrap.clientWidth || 528;
        const pillW = pillEl.offsetWidth || 256;
        const px = FORMA.clamp(cx - pillW * 0.5, 4, Math.max(4, wrapW - pillW - 4));
        pillEl.style.transform = 'translate3d(' + px.toFixed(2) + 'px, 0, 0)';

        btns.forEach((b, i) => {
          const sc = springs[i].step(dt);
          const y = Math.sin(t * 1.55 + i * 1.9) * amp;
          b.style.transform = 'translate3d(0, ' + y.toFixed(2) + 'px, 0) scale(' + sc.toFixed(3) + ')';
        });

        const rgb = hexToRgb(String(FORMA.params.accent || '#0284c7'));
        // Background caustic aura tracking active orb
        bgCtx.save();
        bgCtx.scale(dpr, dpr);
        bgCtx.clearRect(0, 0, bw, bh);
        const wr = wrap.getBoundingClientRect();
        const gx = wr.left + cx;
        const gy = wr.top + 104;
        const g = bgCtx.createRadialGradient(gx, gy, 18, gx, gy, 240);
        g.addColorStop(0, 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',0.11)');
        g.addColorStop(0.55, 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',0.035)');
        g.addColorStop(1, 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',0)');
        bgCtx.fillStyle = g;
        bgCtx.fillRect(0, 0, bw, bh);
        bgCtx.restore();

        // Precision orbital axis + luminous active pulse on stage canvas
        fxCtx.save();
        fxCtx.scale(dpr, dpr);
        fxCtx.clearRect(0, 0, fw, fh);
        const midY = fh * 0.5;
        const lg = fxCtx.createLinearGradient(16, 0, fw - 16, 0);
        lg.addColorStop(0, 'rgba(148,163,184,0)');
        lg.addColorStop(0.15, 'rgba(148,163,184,0.28)');
        lg.addColorStop(0.5, 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',0.32)');
        lg.addColorStop(0.85, 'rgba(148,163,184,0.28)');
        lg.addColorStop(1, 'rgba(148,163,184,0)');
        fxCtx.strokeStyle = lg;
        fxCtx.lineWidth = 1;
        fxCtx.beginPath();
        fxCtx.moveTo(16, midY);
        fxCtx.lineTo(fw - 16, midY);
        fxCtx.stroke();
        fxCtx.restore();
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
      <canvas class="rt-bg-canvas" id="rtCanvas"></canvas>
      <div class="rt-board" id="rtBoard">
        <div class="rt-glow"></div>
        <div class="rt-glare" id="rtGlare"></div>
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
      body {
        background: #050608;
      }
      .rt-bg-canvas {
        position: fixed;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 0;
      }
      .rt-board {
        position: relative;
        z-index: 2;
        width: 544px;
        max-width: 94vw;
        padding: 22px 26px 20px;
        border-radius: 24px;
        background: linear-gradient(180deg, #131926 0%, #090d14 100%);
        border: 1px solid rgba(148, 163, 184, 0.2);
        box-shadow: 0 32px 68px rgba(0, 0, 0, 0.68), inset 0 1px 0 rgba(255, 255, 255, 0.12);
        display: flex;
        flex-direction: column;
        gap: 20px;
        cursor: pointer;
        color: #f8fafc;
        overflow: hidden;
        user-select: none;
        will-change: transform;
      }
      .rt-glow {
        position: absolute;
        top: -58px;
        left: 50%;
        transform: translateX(-50%);
        width: 340px;
        height: 130px;
        background: radial-gradient(ellipse at center, color-mix(in srgb, var(--accent) 30%, transparent), transparent 72%);
        pointer-events: none;
      }
      .rt-glare {
        position: absolute;
        inset: 0;
        pointer-events: none;
        opacity: 0;
        background: radial-gradient(280px circle at var(--mx, 50%) var(--my, 50%), color-mix(in srgb, var(--accent) 16%, rgba(255, 255, 255, 0.08)), transparent 65%);
        transition: opacity 220ms ease;
      }
      .rt-head {
        position: relative;
        z-index: 2;
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 10px;
        letter-spacing: 0.1em;
      }
      .rt-title-grp {
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .rt-sq {
        width: 6.5px;
        height: 6.5px;
        border-radius: 2px;
        background: var(--accent);
        box-shadow: 0 0 10px var(--accent);
      }
      .rt-brand {
        font-weight: 700;
        color: #f1f5f9;
      }
      .rt-sub {
        color: #64748b;
        font-size: 9px;
      }
      .rt-delta {
        padding: 4px 11px;
        border-radius: 999px;
        background: color-mix(in srgb, var(--accent) 16%, rgba(15, 23, 42, 0.85));
        border: 1px solid color-mix(in srgb, var(--accent) 42%, transparent);
        color: var(--accent);
        font-weight: 700;
        font-size: 10.5px;
        font-variant-numeric: tabular-nums;
        box-shadow: 0 0 16px color-mix(in srgb, var(--accent) 18%, transparent);
      }
      .rt-flaps {
        position: relative;
        z-index: 2;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
      }
      .rt-slot {
        position: relative;
        width: 66px;
        height: 84px;
        border-radius: 11px;
        background: #0c1019;
        box-shadow: 0 14px 28px rgba(0, 0, 0, 0.62), 0 0 0 1px rgba(148, 163, 184, 0.16);
        perspective: 420px;
      }
      .rt-half, .rt-leaf, .rt-leaf-bot {
        position: absolute;
        left: 0;
        right: 0;
        height: 42px;
        overflow: hidden;
        backface-visibility: hidden;
        -webkit-backface-visibility: hidden;
      }
      .rt-glyph {
        position: absolute;
        left: 0;
        right: 0;
        height: 84px;
        line-height: 84px;
        text-align: center;
        font-size: 46px;
        font-weight: 700;
        color: #f8fafc;
        text-shadow: 0 2px 10px rgba(0, 0, 0, 0.45);
      }
      .rt-top {
        top: 0;
        border-radius: 11px 11px 0 0;
        background: linear-gradient(180deg, #222b3e 0%, #171e2d 100%);
      }
      .rt-top .rt-glyph, .rt-leaf .rt-glyph { top: 0; }
      .rt-bot {
        bottom: 0;
        border-radius: 0 0 11px 11px;
        background: linear-gradient(180deg, #131926 0%, #1c2436 100%);
      }
      .rt-bot .rt-glyph, .rt-leaf-bot .rt-glyph { top: -42px; }
      .rt-leaf {
        top: 0;
        transform-origin: bottom center;
        border-radius: 11px 11px 0 0;
        background: linear-gradient(180deg, #283348 0%, #1a2233 100%);
        z-index: 4;
        will-change: transform;
      }
      .rt-leaf-bot {
        bottom: 0;
        transform-origin: top center;
        border-radius: 0 0 11px 11px;
        background: linear-gradient(180deg, #151c2a 0%, #212a3d 100%);
        z-index: 5;
        will-change: transform;
      }
      .rt-hinge {
        position: absolute;
        left: 0;
        right: 0;
        top: 50%;
        height: 2.5px;
        margin-top: -1.25px;
        background: rgba(4, 7, 13, 0.92);
        z-index: 6;
        box-shadow: 0 1px 0 rgba(255, 255, 255, 0.08);
      }
      .rt-punct {
        width: 16px;
        height: 84px;
        display: flex;
        align-items: flex-end;
        justify-content: center;
        padding-bottom: 14px;
        font-size: 34px;
        font-weight: 700;
        color: #64748b;
      }
      .rt-punct.dot { color: var(--accent); text-shadow: 0 0 14px var(--accent); }
      .rt-foot {
        position: relative;
        z-index: 2;
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding-top: 13px;
        border-top: 1px solid rgba(148, 163, 184, 0.12);
        font-size: 9px;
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
      const canvas = document.getElementById('rtCanvas');
      const ctx = canvas.getContext('2d');
      const board = document.getElementById('rtBoard');
      const glare = document.getElementById('rtGlare');
      const flapsEl = document.getElementById('rtFlaps');
      const deltaEl = document.getElementById('rtDelta');
      const fxEl = document.getElementById('rtFx');
      const volEl = document.getElementById('rtVol');

      const quotes = [
        { str: '4,829.60', delta: '+1.42%', fx: '7.2418', vol: '$14.82B' },
        { str: '4,840.60', delta: '+1.65%', fx: '7.2402', vol: '$15.04B' },
        { str: '4,842.11', delta: '+1.68%', fx: '7.2394', vol: '$15.14B' },
        { str: '4,851.31', delta: '+1.88%', fx: '7.2371', vol: '$15.49B' }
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
      let pulseAmt = 0;
      let cw = 0, ch = 0, dpr = 1;
      const rxSpring = new FORMA.Spring(0, { stiffness: 200, damping: 22 });
      const rySpring = new FORMA.Spring(0, { stiffness: 200, damping: 22 });
      const hvSpring = new FORMA.Spring(0, { stiffness: 200, damping: 22 });

      function hexToRgb(hex) {
        const m = /^#?([a-f\\d]{2})([a-f\\d]{2})([a-f\\d]{2})$/i.exec(hex || '#38bdf8');
        return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [56, 189, 248];
      }

      function syncCanvas() {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, window.innerWidth);
        const h = Math.max(1, window.innerHeight);
        if (w !== cw || h !== ch) {
          cw = w; ch = h;
          canvas.width = Math.round(w * dpr);
          canvas.height = Math.round(h * dpr);
        }
      }

      function applyQuote(idx) {
        const q = quotes[idx % quotes.length];
        deltaEl.textContent = q.delta;
        fxEl.textContent = q.fx;
        volEl.textContent = q.vol;
        pulseAmt = 1;
        let stagger = 0;
        for (let i = 0; i < slots.length; i++) {
          const s = slots[i];
          if (s.punct) continue;
          const nextCh = q.str[i] || '0';
          if (s.target !== nextCh) {
            s.prev = s.cur;
            s.target = nextCh;
            s.prog = 0;
            s.delay = stagger * 0.08;
            stagger++;
          }
        }
      }

      const idle = FORMA.createIdleController(board, 2400);
      let dragging = false;
      let dragStartX = 0;
      board.addEventListener('pointermove', (e) => {
        const r = board.getBoundingClientRect();
        const nx = FORMA.clamp((e.clientX - r.left) / Math.max(1, r.width), 0, 1);
        const ny = FORMA.clamp((e.clientY - r.top) / Math.max(1, r.height), 0, 1);
        glare.style.setProperty('--mx', (nx * 100).toFixed(1) + '%');
        glare.style.setProperty('--my', (ny * 100).toFixed(1) + '%');
        glare.style.opacity = '0.7';
        hvSpring.set(1);
        rySpring.set((nx - 0.5) * 3.2);
        rxSpring.set((0.5 - ny) * 2.2);
        if (dragging && Math.abs(e.clientX - dragStartX) > 48) {
          dragStartX = e.clientX;
          qIdx = (qIdx + 1) % quotes.length;
          applyQuote(qIdx);
        }
      });
      board.addEventListener('pointerleave', () => {
        glare.style.opacity = '0';
        hvSpring.set(0);
        rxSpring.set(0);
        rySpring.set(0);
        dragging = false;
      });
      board.addEventListener('pointerdown', (e) => {
        dragging = true;
        dragStartX = e.clientX;
        idle.markInput();
      });
      window.addEventListener('pointerup', () => { dragging = false; });
      board.addEventListener('click', () => {
        idle.markInput();
        qIdx = (qIdx + 1) % quotes.length;
        applyQuote(qIdx);
      });

      let lastPhase = 0;
      FORMA.createLoop(({ dt, elapsed }) => {
        syncCanvas();
        const t = Math.max(0, elapsed);
        const spd = Number(FORMA.params.tickRate) || 1.0;

        if (idle.idle) {
          const cyc = (t * spd) % 6.2;
          let phase = 0;
          if (cyc >= 1.2 && cyc < 2.8) phase = 1;
          else if (cyc >= 2.8 && cyc < 4.5) phase = 2;
          else if (cyc >= 4.5) phase = 3;
          if (phase !== lastPhase) {
            lastPhase = phase;
            qIdx = phase;
            applyQuote(qIdx);
          }
        }

        pulseAmt = Math.max(0, pulseAmt - dt * 1.4);
        const rx = rxSpring.step(dt);
        const ry = rySpring.step(dt);
        const hv = hvSpring.step(dt);
        board.style.transform = 'perspective(900px) rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg) scale(' + (1 + hv * 0.014).toFixed(3) + ')';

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

        // Atmospheric board back-glow canvas
        ctx.save();
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, cw, ch);
        const rgb = hexToRgb(String(FORMA.params.accent || '#38bdf8'));
        const a = 0.08 + pulseAmt * 0.08 + hv * 0.06;
        const g = ctx.createRadialGradient(cw * 0.5, ch * 0.44, 24, cw * 0.5, ch * 0.48, Math.max(cw, ch) * 0.48);
        g.addColorStop(0, 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',' + a.toFixed(3) + ')');
        g.addColorStop(0.55, 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',' + (a * 0.35).toFixed(3) + ')');
        g.addColorStop(1, 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, cw, ch);
        ctx.restore();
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
      <canvas class="ss-bg-canvas" id="ssCanvas"></canvas>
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
      body {
        background: #f8f9fb;
      }
      [data-theme="dark"] body, body[data-theme="dark"] {
        background: #050608;
      }
      .ss-bg-canvas {
        position: fixed;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 0;
      }
      .ss-pill {
        position: relative;
        z-index: 2;
        width: 444px;
        max-width: 93vw;
        padding: 20px 26px 21px 22px;
        border-radius: 26px;
        background: rgba(255, 255, 255, 0.96);
        border: 1.5px solid #e2e8f0;
        box-shadow: 0 18px 42px rgba(15, 23, 42, 0.08), 0 2px 8px rgba(15, 23, 42, 0.03), inset 0 1px 0 #ffffff;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 22px;
        overflow: hidden;
        cursor: pointer;
        user-select: none;
        will-change: transform;
        transition: box-shadow 260ms ease, border-color 260ms ease;
      }
      .ss-pill.flashing {
        border-color: color-mix(in srgb, var(--accent) 44%, #bae6fd);
        box-shadow: 0 22px 48px color-mix(in srgb, var(--accent) 20%, rgba(15, 23, 42, 0.06)), 0 0 0 3px color-mix(in srgb, var(--accent) 10%, transparent);
      }
      [data-theme="dark"] .ss-pill {
        background: rgba(15, 23, 42, 0.92);
        border-color: rgba(255, 255, 255, 0.12);
        box-shadow: 0 24px 50px rgba(0, 0, 0, 0.55);
      }
      .ss-aura {
        position: absolute;
        right: -16px;
        top: -28px;
        width: 220px;
        height: 140px;
        background: radial-gradient(circle at center, color-mix(in srgb, var(--accent) 24%, transparent), transparent 70%);
        opacity: 0.45;
        pointer-events: none;
        will-change: opacity;
      }
      .ss-left {
        position: relative;
        z-index: 2;
        display: flex;
        flex-direction: column;
        gap: 12px;
        width: 190px;
      }
      .ss-ctrl {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
      }
      .ss-btn {
        width: 36px;
        height: 36px;
        border-radius: 50%;
        border: 1px solid #e2e8f0;
        background: #ffffff;
        color: #475569;
        font-size: 18px;
        font-weight: 600;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 3px 8px rgba(15, 23, 42, 0.06);
        transition: transform 140ms ease, background 180ms ease, border-color 180ms ease, color 180ms ease, box-shadow 180ms ease;
      }
      [data-theme="dark"] .ss-btn {
        background: rgba(255, 255, 255, 0.08);
        border-color: rgba(255, 255, 255, 0.14);
        color: #cbd5e1;
      }
      .ss-btn.lit {
        background: color-mix(in srgb, var(--accent) 14%, #ffffff);
        border-color: color-mix(in srgb, var(--accent) 52%, transparent);
        color: var(--accent);
        box-shadow: 0 0 0 4px color-mix(in srgb, var(--accent) 16%, transparent);
      }
      .ss-btn:active { transform: scale(0.9); }
      .ss-seat-readout {
        display: inline-flex;
        align-items: baseline;
        gap: 6px;
      }
      .ss-count {
        font-size: 22px;
        font-weight: 800;
        letter-spacing: -0.03em;
        color: var(--ink, #0f172a);
        will-change: transform;
      }
      .ss-word {
        font-size: 12.5px;
        font-weight: 600;
        color: #94a3b8;
      }
      .ss-bar {
        width: 100%;
        height: 4.5px;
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
        height: 52px;
        background: #eef2f6;
        flex-shrink: 0;
      }
      [data-theme="dark"] .ss-sep { background: rgba(255, 255, 255, 0.1); }
      .ss-right {
        position: relative;
        z-index: 2;
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 5px;
      }
      .ss-price-line {
        display: inline-flex;
        align-items: baseline;
        gap: 2px;
      }
      .ss-curr {
        font-size: 16px;
        font-weight: 700;
        color: var(--ink, #0f172a);
        transition: color 240ms ease;
      }
      .ss-total-num {
        font-size: 31px;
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
        font-size: 12.5px;
        font-weight: 600;
        color: #94a3b8;
        margin-left: 3px;
      }
      .ss-sub {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-size: 10.5px;
        font-weight: 500;
        color: #94a3b8;
        white-space: nowrap;
      }
      .ss-dot {
        width: 5px;
        height: 5px;
        border-radius: 50%;
        background: var(--accent);
      }
    `,
    js: `
      const canvas = document.getElementById('ssCanvas');
      const ctx = canvas.getContext('2d');
      const card = document.getElementById('ssCard');
      const aura = document.getElementById('ssAura');
      const countEl = document.getElementById('ssCount');
      const totalEl = document.getElementById('ssTotal');
      const priceLine = totalEl.parentElement;
      const subEl = document.getElementById('ssSub');
      const barFill = document.getElementById('ssBarFill');
      const btnM = document.getElementById('ssMinus');
      const btnP = document.getElementById('ssPlus');

      const idle = FORMA.createIdleController(card, 2600);
      let seats = Math.round(Number(FORMA.params.initialSeats) || 4);
      const rate0 = Number(FORMA.params.seatPrice) || 9;
      const totalSpring = new FORMA.Spring(seats * rate0, { stiffness: 190, damping: 22 });
      const barSpring = new FORMA.Spring(seats / 10, { stiffness: 200, damping: 24 });
      const popSpring = new FORMA.Spring(1, { stiffness: 400, damping: 18 });
      const hoverSpring = new FORMA.Spring(0, { stiffness: 220, damping: 22 });
      let flashTimer = 0;
      let litBtn = '';
      let hovered = false;
      let cw = 0, ch = 0, dpr = 1;

      function hexToRgb(hex) {
        const m = /^#?([a-f\\d]{2})([a-f\\d]{2})([a-f\\d]{2})$/i.exec(hex || '#0284c7');
        return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [2, 132, 199];
      }

      function syncCanvas() {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, window.innerWidth);
        const h = Math.max(1, window.innerHeight);
        if (w !== cw || h !== ch) {
          cw = w; ch = h;
          canvas.width = Math.round(w * dpr);
          canvas.height = Math.round(h * dpr);
        }
      }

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

      btnM.addEventListener('click', (e) => { e.stopPropagation(); idle.markInput(); setSeats(seats - 1, -1); });
      btnP.addEventListener('click', (e) => { e.stopPropagation(); idle.markInput(); setSeats(seats + 1, 1); });

      let dragging = false;
      let dragStartX = 0;
      card.addEventListener('pointerenter', () => { hovered = true; hoverSpring.set(1); litBtn = 'plus'; });
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const nx = (e.clientX - r.left) / Math.max(1, r.width);
        hovered = true;
        hoverSpring.set(1);
        litBtn = nx < 0.25 ? 'minus' : 'plus';
        if (dragging && Math.abs(e.clientX - dragStartX) > 36) {
          const step = e.clientX > dragStartX ? 1 : -1;
          dragStartX = e.clientX;
          idle.markInput();
          setSeats(seats + step, step);
        }
      });
      card.addEventListener('pointerleave', () => { hovered = false; hoverSpring.set(0); dragging = false; });
      card.addEventListener('pointerdown', (e) => { dragging = true; dragStartX = e.clientX; idle.markInput(); });
      window.addEventListener('pointerup', () => { dragging = false; });
      card.addEventListener('click', (e) => {
        const r = card.getBoundingClientRect();
        const nx = (e.clientX - r.left) / Math.max(1, r.width);
        idle.markInput();
        setSeats(seats + (nx < 0.28 ? -1 : 1), nx < 0.28 ? -1 : 1);
      });

      FORMA.onUpdate(({ reason }) => {
        if (reason === 'reset') seats = Math.round(Number(FORMA.params.initialSeats) || 4);
        setSeats(seats, 0);
      });
      setSeats(seats, 0);
      totalSpring.snap(seats * rate0);
      barSpring.snap(FORMA.clamp(seats / 10, 0.1, 1));

      let lastPhase = 0;
      FORMA.createLoop(({ dt, elapsed }) => {
        syncCanvas();
        const t = Math.max(0, elapsed);
        if (idle.idle) {
          const cyc = t % 5.6;
          let phase = 0;
          if (cyc < 1.3) phase = 0;
          else if (cyc < 2.9) phase = 1;
          else if (cyc < 4.4) phase = 2;
          else phase = 3;
          if (phase !== lastPhase) {
            lastPhase = phase;
            const base = Math.round(Number(FORMA.params.initialSeats) || 4);
            if (phase === 0) setSeats(base, -1);
            else if (phase === 1) setSeats(base + 1, 1);
            else if (phase === 2) setSeats(base + 2, 1);
            else setSeats(Math.max(2, base - 1), -1);
          }
        }

        if (flashTimer > 0) flashTimer = Math.max(0, flashTimer - dt);
        const hv = hoverSpring.step(dt);
        const isLit = flashTimer > 0.05 || hovered;
        card.classList.toggle('flashing', isLit);
        priceLine.classList.toggle('flash', isLit);
        btnP.classList.toggle('lit', isLit && litBtn === 'plus');
        btnM.classList.toggle('lit', isLit && litBtn === 'minus');
        aura.style.opacity = Math.min(0.85, Math.max(flashTimer * 0.65, hv * 0.65)).toFixed(3);
        card.style.transform = 'translate3d(0,' + (-hv * 2.5).toFixed(2) + 'px,0)';

        const tv = Math.round(totalSpring.step(dt));
        const bv = FORMA.clamp(barSpring.step(dt), 0.08, 1);
        const pv = popSpring.step(dt);
        totalEl.textContent = String(tv);
        barFill.style.width = (bv * 100).toFixed(2) + '%';
        countEl.style.transform = 'scale(' + FORMA.clamp(pv, 0.85, 1.2).toFixed(3) + ')';

        ctx.save();
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, cw, ch);
        const rgb = hexToRgb(String(FORMA.params.accent || '#0284c7'));
        const glow = 0.02 + Math.max(flashTimer * 0.035, hv * 0.035);
        const g = ctx.createRadialGradient(cw * 0.54, ch * 0.5, 16, cw * 0.52, ch * 0.5, 175);
        g.addColorStop(0, 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',' + glow.toFixed(3) + ')');
        g.addColorStop(1, 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, cw, ch);
        ctx.restore();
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
      <canvas class="is-bg-canvas" id="isCanvas"></canvas>
      <div class="is-row" id="isRow">
        <div class="is-glare" id="isGlare"></div>
        <div class="is-ico" id="isIco">
          <svg viewBox="0 0 20 20" width="18" height="18" fill="none">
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
      body {
        background: #f8f9fb;
      }
      [data-theme="dark"] body, body[data-theme="dark"] {
        background: #050608;
      }
      .is-bg-canvas {
        position: fixed;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 0;
      }
      .is-row {
        position: relative;
        z-index: 2;
        width: 444px;
        max-width: 93vw;
        padding: 19px 23px;
        border-radius: 24px;
        background: rgba(255, 255, 255, 0.96);
        border: 1.5px solid #e2e8f0;
        box-shadow: 0 16px 38px rgba(15, 23, 42, 0.07), 0 2px 8px rgba(15, 23, 42, 0.03), inset 0 1px 0 #ffffff;
        display: flex;
        align-items: center;
        gap: 16px;
        cursor: pointer;
        overflow: hidden;
        user-select: none;
        will-change: transform;
        transition: border-color 260ms ease, box-shadow 280ms ease;
      }
      .is-row.sent {
        border-color: color-mix(in srgb, var(--accent) 34%, #bae6fd);
        box-shadow: 0 18px 40px color-mix(in srgb, var(--accent) 12%, rgba(15, 23, 42, 0.05));
      }
      .is-row.paid {
        border-color: color-mix(in srgb, var(--accent) 78%, #93c5fd);
        box-shadow: 0 18px 44px color-mix(in srgb, var(--accent) 22%, transparent), 0 0 0 3.5px color-mix(in srgb, var(--accent) 11%, transparent);
      }
      [data-theme="dark"] .is-row {
        background: rgba(15, 23, 42, 0.92);
        border-color: rgba(255, 255, 255, 0.12);
      }
      .is-glare {
        position: absolute;
        inset: 0;
        pointer-events: none;
        opacity: 0;
        background: radial-gradient(220px circle at var(--mx, 50%) var(--my, 50%), color-mix(in srgb, var(--accent) 12%, rgba(255,255,255,0.5)), transparent 65%);
        transition: opacity 220ms ease;
      }
      .is-ico {
        position: relative;
        z-index: 2;
        width: 42px;
        height: 42px;
        border-radius: 13px;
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
        background: color-mix(in srgb, var(--accent) 12%, #ffffff);
        border-color: color-mix(in srgb, var(--accent) 28%, transparent);
        color: var(--accent);
      }
      .is-mid {
        position: relative;
        z-index: 2;
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .is-title-line {
        display: flex;
        align-items: baseline;
        gap: 9px;
        color: var(--ink, #0f172a);
      }
      .is-inv {
        font-size: 14.5px;
        font-weight: 700;
        letter-spacing: -0.01em;
      }
      .is-amt {
        font-size: 14.5px;
        font-weight: 700;
        color: var(--ink, #0f172a);
      }
      .is-chain {
        display: flex;
        align-items: center;
        gap: 3.5px;
      }
      .is-dot {
        width: 5.5px;
        height: 5.5px;
        border-radius: 50%;
        background: #cbd5e1;
        transition: background 220ms ease, transform 220ms ease;
      }
      .is-dot.on {
        background: var(--accent);
        transform: scale(1.12);
      }
      .is-link {
        width: 13px;
        height: 1.8px;
        background: #e2e8f0;
        border-radius: 1px;
        transition: background 240ms ease;
      }
      .is-link.on { background: color-mix(in srgb, var(--accent) 68%, #93c5fd); }
      .is-net {
        margin-left: 7px;
        font-size: 10.5px;
        font-weight: 500;
        color: #94a3b8;
      }
      .is-pill {
        position: relative;
        z-index: 2;
        min-width: 104px;
        height: 36px;
        padding: 0 16px;
        border-radius: 999px;
        border: 1px solid #e2e8f0;
        background: #f8fafc;
        color: #64748b;
        font-size: 12.5px;
        font-weight: 600;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        cursor: pointer;
        will-change: transform;
        transition: background 240ms ease, color 240ms ease, border-color 240ms ease, box-shadow 240ms ease;
      }
      .is-pill.sent {
        background: color-mix(in srgb, var(--accent) 11%, #ffffff);
        border-color: color-mix(in srgb, var(--accent) 36%, transparent);
        color: var(--accent);
      }
      .is-pill.paid {
        background: linear-gradient(135deg, color-mix(in srgb, var(--accent) 82%, #60a5fa), var(--accent));
        border-color: transparent;
        color: #ffffff;
        box-shadow: 0 8px 22px color-mix(in srgb, var(--accent) 42%, transparent);
      }
      .is-pill-ico {
        font-size: 12px;
        line-height: 1;
        font-weight: 700;
      }
    `,
    js: `
      const canvas = document.getElementById('isCanvas');
      const ctx = canvas.getContext('2d');
      const row = document.getElementById('isRow');
      const glare = document.getElementById('isGlare');
      const pill = document.getElementById('isPill');
      const pillIco = document.getElementById('isPillIco');
      const pillTxt = document.getElementById('isPillTxt');
      const dots = Array.from(row.querySelectorAll('.is-dot'));
      const links = Array.from(row.querySelectorAll('.is-link'));

      const idle = FORMA.createIdleController(row, 2600);
      const pillSpring = new FORMA.Spring(1, { stiffness: 380, damping: 18 });
      const rowSpring = new FORMA.Spring(1, { stiffness: 420, damping: 22 });
      const hoverSpring = new FORMA.Spring(0, { stiffness: 220, damping: 22 });

      let stageIdx = 0;
      let lastPhase = -1;
      let cw = 0, ch = 0, dpr = 1;

      function hexToRgb(hex) {
        const m = /^#?([a-f\\d]{2})([a-f\\d]{2})([a-f\\d]{2})$/i.exec(hex || '#2563eb');
        return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [37, 99, 235];
      }

      function syncCanvas() {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, window.innerWidth);
        const h = Math.max(1, window.innerHeight);
        if (w !== cw || h !== ch) {
          cw = w; ch = h;
          canvas.width = Math.round(w * dpr);
          canvas.height = Math.round(h * dpr);
        }
      }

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

      row.addEventListener('pointermove', (e) => {
        const r = row.getBoundingClientRect();
        const nx = FORMA.clamp((e.clientX - r.left) / Math.max(1, r.width), 0, 1);
        const ny = FORMA.clamp((e.clientY - r.top) / Math.max(1, r.height), 0, 1);
        glare.style.setProperty('--mx', (nx * 100).toFixed(1) + '%');
        glare.style.setProperty('--my', (ny * 100).toFixed(1) + '%');
        glare.style.opacity = '1';
        hoverSpring.set(1);
      });
      row.addEventListener('pointerleave', () => {
        glare.style.opacity = '0';
        hoverSpring.set(0);
      });
      row.addEventListener('click', () => {
        idle.markInput();
        applyStage((stageIdx + 1) % 3, true);
      });

      applyStage(0, false);

      FORMA.createLoop(({ dt, elapsed }) => {
        syncCanvas();
        const t = Math.max(0, elapsed);
        const spd = Number(FORMA.params.cycleSpeed) || 1.0;
        if (idle.idle) {
          const cyc = (t * spd) % 5.1;
          let phase = 0;
          if (cyc < 1.55) phase = 0;
          else if (cyc < 3.25) phase = 1;
          else phase = 2;
          if (phase !== lastPhase) {
            lastPhase = phase;
            applyStage(phase, true);
          }
        }
        const ps = pillSpring.step(dt);
        const rs = rowSpring.step(dt);
        const hv = hoverSpring.step(dt);
        pill.style.transform = 'scale(' + FORMA.clamp(ps + hv * 0.03, 0.88, 1.16).toFixed(3) + ')';
        row.style.transform = 'translate3d(0,' + (-hv * 2.5).toFixed(2) + 'px,0) scale(' + FORMA.clamp(rs, 0.96, 1.03).toFixed(4) + ')';

        ctx.save();
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, cw, ch);
        const rgb = hexToRgb(String(FORMA.params.accent || '#2563eb'));
        const glow = (stageIdx === 0 ? 0.015 : stageIdx === 1 ? 0.035 : 0.065) + hv * 0.025;
        const g = ctx.createRadialGradient(cw * 0.56, ch * 0.5, 16, cw * 0.54, ch * 0.5, 175);
        g.addColorStop(0, 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',' + glow.toFixed(3) + ')');
        g.addColorStop(1, 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, cw, ch);
        ctx.restore();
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
      <canvas class="tp-bg-canvas" id="tpCanvas"></canvas>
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
      body {
        background: #040507;
      }
      .tp-bg-canvas {
        position: fixed;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 0;
      }
      .tp-wrap {
        position: relative;
        z-index: 2;
        width: 396px;
        max-width: 92vw;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 8px;
        user-select: none;
      }
      .tp-sub {
        position: relative;
        z-index: 1;
        font-size: 10.5px;
        font-weight: 600;
        letter-spacing: 0.13em;
        color: #64748b;
        text-transform: uppercase;
      }
      .tp-sub em {
        font-style: normal;
        color: color-mix(in srgb, var(--accent) 85%, #93c5fd);
      }
      .tp-total {
        position: relative;
        z-index: 1;
        font-size: 50px;
        font-weight: 700;
        letter-spacing: -0.035em;
        color: #f8fafc;
        line-height: 1.04;
        margin-bottom: 16px;
        text-shadow: 0 0 38px color-mix(in srgb, var(--accent) 42%, transparent);
      }
      [data-theme="light"] .tp-total { color: #0f172a; }
      .tp-bar {
        position: relative;
        z-index: 1;
        width: 100%;
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        padding: 6px;
        border-radius: 20px;
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid rgba(148, 163, 184, 0.18);
        box-shadow: 0 24px 54px rgba(0, 0, 0, 0.62), inset 0 1px 0 rgba(255, 255, 255, 0.1);
        touch-action: none;
      }
      [data-theme="light"] .tp-bar {
        background: #eef2f6;
        border-color: #e2e8f0;
        box-shadow: inset 0 1px 2px rgba(15, 23, 42, 0.05);
      }
      .tp-pill {
        position: absolute;
        top: 6px;
        left: 6px;
        height: calc(100% - 12px);
        border-radius: 14px;
        background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 65%, #bae6fd) 0%, var(--accent) 52%, color-mix(in srgb, var(--accent) 88%, #1d4ed8) 100%);
        box-shadow: 0 0 40px color-mix(in srgb, var(--accent) 82%, transparent), 0 10px 28px color-mix(in srgb, var(--accent) 48%, transparent), inset 0 1.5px 1.5px rgba(255, 255, 255, 0.6);
        will-change: transform;
      }
      .tp-opt {
        position: relative;
        z-index: 2;
        border: 0;
        background: transparent;
        padding: 16px 0;
        font-size: 14.5px;
        font-weight: 700;
        font-variant-numeric: tabular-nums;
        color: #64748b;
        cursor: pointer;
        transition: color 180ms ease;
      }
      .tp-opt.active { color: #ffffff; }
    `,
    js: `
      const canvas = document.getElementById('tpCanvas');
      const ctx = canvas.getContext('2d');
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
      let cw = 0, ch = 0, dpr = 1;

      function hexToRgb(hex) {
        const m = /^#?([a-f\\d]{2})([a-f\\d]{2})([a-f\\d]{2})$/i.exec(hex || '#3b82f6');
        return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [59, 130, 246];
      }

      function syncCanvas() {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, window.innerWidth);
        const h = Math.max(1, window.innerHeight);
        if (w !== cw || h !== ch) {
          cw = w; ch = h;
          canvas.width = Math.round(w * dpr);
          canvas.height = Math.round(h * dpr);
        }
      }

      function pick(idx) {
        activeIdx = FORMA.clamp(idx, 0, 3);
        opts.forEach((o, i) => o.classList.toggle('active', i === activeIdx));
        slide.stiffness = Number(FORMA.params.springStiffness) || 260;
        slide.set(activeIdx);
        const sub = Number(FORMA.params.subtotal) || 40;
        tipSpring.set(sub * rates[activeIdx]);
      }

      function pickFromX(clientX) {
        const r = bar.getBoundingClientRect();
        const nx = FORMA.clamp((clientX - r.left) / Math.max(1, r.width), 0, 0.999);
        const idx = Math.floor(nx * 4);
        if (idx !== activeIdx) pick(idx);
      }

      opts.forEach((o, i) => {
        o.addEventListener('click', (e) => { e.stopPropagation(); idle.markInput(); pick(i); });
        o.addEventListener('pointerenter', () => { idle.markInput(); pick(i); });
      });
      window.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        if (e.clientX >= r.left - 24 && e.clientX <= r.right + 24 && e.clientY >= r.top - 24 && e.clientY <= r.bottom + 24) {
          idle.markInput();
          pickFromX(e.clientX);
        }
      });
      card.addEventListener('click', (e) => { idle.markInput(); pickFromX(e.clientX); });
      FORMA.onUpdate(() => pick(activeIdx));
      pick(1);
      tipSpring.snap((Number(FORMA.params.subtotal) || 40) * rates[1]);

      FORMA.createLoop(({ dt, elapsed }) => {
        syncCanvas();
        const t = Math.max(0, elapsed);
        if (idle.idle) {
          const cyc = t % 4.8;
          let phase = 1;
          if (cyc < 1.1) phase = 1;
          else if (cyc < 2.5) phase = 2;
          else if (cyc < 3.8) phase = 3;
          else phase = 0;
          if (phase !== lastPhase) {
            lastPhase = phase;
            pick(phase);
          }
        }
        const sv = slide.step(dt);
        const tv = tipSpring.step(dt);
        const sub = Number(FORMA.params.subtotal) || 40;
        const slotW = (bar.clientWidth - 12) / 4;
        const stretch = 1 + Math.min(0.15, Math.abs(slide.velocity) * 0.015);
        pill.style.width = slotW.toFixed(2) + 'px';
        pill.style.transform = 'translate3d(' + (sv * slotW).toFixed(2) + 'px, 0, 0) scaleX(' + stretch.toFixed(3) + ')';
        subEl.innerHTML = '$' + Math.round(sub) + ' + <em>$' + tv.toFixed(2) + '</em> TIP';
        totEl.textContent = '$' + (sub + tv).toFixed(2);

        // Luminous sapphire radial aura tracking gliding pill
        ctx.save();
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, cw, ch);
        const rgb = hexToRgb(String(FORMA.params.accent || '#3b82f6'));
        const gx = cw * (0.34 + (sv / 3) * 0.32);
        const gy = ch * 0.56;
        const g = ctx.createRadialGradient(gx, gy, 18, gx, gy, Math.max(cw, ch) * 0.36);
        g.addColorStop(0, 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',0.14)');
        g.addColorStop(0.5, 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',0.045)');
        g.addColorStop(1, 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, cw, ch);
        ctx.restore();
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
      <canvas class="bm-bg-canvas" id="bmCanvas"></canvas>
      <div class="bm-card" id="bmCard">
        <div class="bm-glare" id="bmGlare"></div>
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
      .bm-bg-canvas {
        position: fixed;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 0;
      }
      .bm-card {
        position: relative;
        z-index: 2;
        width: 444px;
        max-width: 93vw;
        padding: 24px 26px 22px;
        border-radius: 24px;
        background: var(--card-bg, #ffffff);
        border: 1px solid #e2e8f0;
        box-shadow: 0 22px 52px rgba(15, 23, 42, 0.08), 0 2px 8px rgba(15, 23, 42, 0.03);
        display: flex;
        flex-direction: column;
        gap: 16px;
        overflow: hidden;
        cursor: ew-resize;
        touch-action: none;
        user-select: none;
        will-change: transform;
      }
      [data-theme="dark"] .bm-card {
        border-color: rgba(255, 255, 255, 0.12);
      }
      .bm-glare {
        position: absolute;
        inset: 0;
        pointer-events: none;
        opacity: 0;
        background: radial-gradient(240px circle at var(--mx, 50%) var(--my, 50%), color-mix(in srgb, var(--accent) 10%, rgba(255,255,255,0.45)), transparent 65%);
        transition: opacity 220ms ease;
      }
      .bm-head {
        position: relative;
        z-index: 2;
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: 12px;
      }
      .bm-top-line {
        font-size: 11px;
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
        margin-top: 5px;
        display: flex;
        align-items: baseline;
        gap: 7px;
      }
      .bm-spent {
        font-size: 26px;
        font-weight: 800;
        letter-spacing: -0.03em;
        color: var(--ink, #0f172a);
        line-height: 1.05;
      }
      .bm-of {
        font-size: 12px;
        font-weight: 500;
        color: #94a3b8;
      }
      .bm-badge {
        padding: 4.5px 11px;
        border-radius: 999px;
        font-size: 11.5px;
        font-weight: 700;
        background: color-mix(in srgb, var(--accent) 12%, #ffffff);
        color: var(--accent);
        border: 1px solid color-mix(in srgb, var(--accent) 26%, transparent);
        transition: box-shadow 220ms ease, background 220ms ease;
      }
      .bm-badge.capped {
        box-shadow: 0 0 0 3.5px color-mix(in srgb, var(--accent) 16%, transparent);
      }
      .bm-meter-zone {
        position: relative;
        z-index: 2;
        height: 36px;
        display: flex;
        align-items: center;
        cursor: ew-resize;
        touch-action: none;
      }
      .bm-track {
        position: relative;
        width: 100%;
        height: 20px;
        border-radius: 10px;
        background: #f1f5f9;
        border: 1px solid #e2e8f0;
        overflow: hidden;
        transition: box-shadow 260ms ease, border-color 260ms ease;
      }
      .bm-meter-zone.hit .bm-track {
        border-color: color-mix(in srgb, var(--accent) 34%, #cbd5e1);
        box-shadow: 0 0 28px color-mix(in srgb, var(--accent) 28%, transparent), 0 4px 16px color-mix(in srgb, var(--accent) 20%, transparent);
      }
      [data-theme="dark"] .bm-track {
        background: rgba(255, 255, 255, 0.08);
        border-color: rgba(255, 255, 255, 0.12);
      }
      .bm-bar {
        height: 100%;
        width: 63%;
        border-radius: 9px;
        background: linear-gradient(90deg, #60a5fa 0%, color-mix(in srgb, var(--accent) 86%, #3b82f6) 62%, var(--accent) 100%);
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.45);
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
        width: 9px;
        height: 9px;
        border-radius: 50%;
        background: #ffffff;
        border: 2px solid #64748b;
        transition: border-color 220ms ease, box-shadow 220ms ease;
      }
      .bm-pin-stem {
        width: 1.8px;
        flex: 1;
        background: #64748b;
        transition: background 220ms ease, box-shadow 220ms ease;
      }
      .bm-pin.hit .bm-pin-head {
        border-color: var(--accent);
        box-shadow: 0 0 0 4.5px color-mix(in srgb, var(--accent) 28%, transparent), 0 0 16px color-mix(in srgb, var(--accent) 70%, transparent);
      }
      .bm-pin.hit .bm-pin-stem {
        background: var(--accent);
        box-shadow: 0 0 16px color-mix(in srgb, var(--accent) 82%, transparent);
      }
      .bm-axis {
        position: relative;
        z-index: 2;
        height: 15px;
        font-size: 9.5px;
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
      const canvas = document.getElementById('bmCanvas');
      const ctx = canvas.getContext('2d');
      const card = document.getElementById('bmCard');
      const glare = document.getElementById('bmGlare');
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
      const ratioSpring = new FORMA.Spring(0.32, { stiffness: 170, damping: 24 });
      const hoverSpring = new FORMA.Spring(0, { stiffness: 220, damping: 22 });
      let dragging = false;
      let cw = 0, ch = 0, dpr = 1;

      function hexToRgb(hex) {
        const m = /^#?([a-f\\d]{2})([a-f\\d]{2})([a-f\\d]{2})$/i.exec(hex || '#2563eb');
        return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [37, 99, 235];
      }

      function syncCanvas() {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, window.innerWidth);
        const h = Math.max(1, window.innerHeight);
        if (w !== cw || h !== ch) {
          cw = w; ch = h;
          canvas.width = Math.round(w * dpr);
          canvas.height = Math.round(h * dpr);
        }
      }

      function setFromX(clientX) {
        const r = meter.getBoundingClientRect();
        const u = FORMA.clamp((clientX - r.left) / (r.width || 1), 0.05, 0.98);
        const warn = (Number(FORMA.params.warnThreshold) || 70) / 100;
        const snapped = Math.abs(u - warn) < 0.03 ? warn : u;
        ratioSpring.set(snapped);
      }

      card.addEventListener('pointerdown', (e) => {
        dragging = true;
        card.setPointerCapture(e.pointerId);
        idle.markInput();
        setFromX(e.clientX);
      });
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const nx = FORMA.clamp((e.clientX - r.left) / Math.max(1, r.width), 0, 1);
        const ny = FORMA.clamp((e.clientY - r.top) / Math.max(1, r.height), 0, 1);
        glare.style.setProperty('--mx', (nx * 100).toFixed(1) + '%');
        glare.style.setProperty('--my', (ny * 100).toFixed(1) + '%');
        glare.style.opacity = '1';
        hoverSpring.set(1);
        if (dragging) {
          idle.markInput();
          setFromX(e.clientX);
        }
      });
      card.addEventListener('pointerleave', () => {
        if (!dragging) {
          glare.style.opacity = '0';
          hoverSpring.set(0);
        }
      });
      const stopDrag = () => { dragging = false; };
      card.addEventListener('pointerup', stopDrag);
      card.addEventListener('pointercancel', stopDrag);

      FORMA.createLoop(({ dt, elapsed }) => {
        syncCanvas();
        const t = Math.max(0, elapsed);
        const cap = Number(FORMA.params.budgetCap) || 2400;
        const warnPct = Number(FORMA.params.warnThreshold) || 70;
        const warn = warnPct / 100;

        if (idle.idle && !dragging) {
          const cyc = t % 4.8;
          let target = 0.30;
          if (cyc < 0.95) target = 0.30;
          else if (cyc < 2.65) target = warn - 0.01;
          else if (cyc < 3.65) target = warn;
          else target = 0.31;
          ratioSpring.set(target);
        }

        const r = FORMA.clamp(ratioSpring.step(dt), 0.04, 1);
        const hv = hoverSpring.step(dt);
        const pct = Math.round(r * 100);
        const spent = Math.round(r * cap);
        const hitCap = r >= warn - 0.012;

        barEl.style.width = (r * 100).toFixed(2) + '%';
        pinEl.style.left = warnPct + '%';
        capLbl.style.left = warnPct + '%';
        capLbl.textContent = warnPct + '% CAP';
        pinEl.classList.toggle('hit', hitCap);
        meter.classList.toggle('hit', hitCap);
        capLbl.classList.toggle('hit', hitCap);
        pctEl.classList.toggle('capped', hitCap);
        card.style.transform = 'translate3d(0,0,0)';

        const sStr = '$' + spent.toLocaleString('en-US');
        const cStr = '$' + cap.toLocaleString('en-US');
        miniEl.textContent = sStr;
        miniOf.textContent = '/ ' + cStr;
        spentEl.textContent = sStr;
        ofEl.textContent = 'spent of ' + cStr + ' limit';
        midEl.textContent = '$' + Math.round(cap * 0.5).toLocaleString('en-US');
        maxEl.textContent = cStr;
        pctEl.textContent = pct + '%';

        ctx.save();
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, cw, ch);
        const rgb = hexToRgb(String(FORMA.params.accent || '#2563eb'));
        const glow = (hitCap ? 0.035 : 0.012) + hv * 0.018;
        const g = ctx.createRadialGradient(cw * (0.3 + r * 0.4), ch * 0.52, 16, cw * 0.5, ch * 0.52, 155);
        g.addColorStop(0, 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',' + glow.toFixed(3) + ')');
        g.addColorStop(1, 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, cw, ch);
        ctx.restore();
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
        <div class="ya-glare" id="yaGlare"></div>
        <div class="ya-apy mono" id="yaApy"><span class="ya-dot"></span>4.85% APY</div>
        <div class="ya-bal tabular">
          <span class="ya-curr">$</span>
          <span class="ya-main" id="yaMain">12,480.</span>
          <div class="ya-cents" id="yaCents"></div>
        </div>
        <div class="ya-pulse-rail" id="yaRail">
          <div class="ya-rail-fill" id="yaRailFill"></div>
          <div class="ya-comet" id="yaComet"></div>
        </div>
        <canvas class="ya-spark" id="yaSpark"></canvas>
      </div>
    `,
    css: `
      body {
        background: #050608;
      }
      .ya-card {
        position: relative;
        width: 454px;
        max-width: 93vw;
        padding: 28px 30px 22px;
        border-radius: 26px;
        background: linear-gradient(180deg, #111827 0%, #080b12 100%);
        border: 1px solid rgba(148, 163, 184, 0.18);
        box-shadow: 0 32px 68px rgba(0, 0, 0, 0.72), inset 0 1px 0 rgba(255, 255, 255, 0.1);
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 16px;
        overflow: hidden;
        cursor: ew-resize;
        touch-action: none;
        user-select: none;
        will-change: transform;
      }
      .ya-aura {
        position: absolute;
        top: -54px;
        left: 50%;
        transform: translateX(-50%);
        width: 300px;
        height: 140px;
        background: radial-gradient(ellipse at center, color-mix(in srgb, var(--accent) 28%, transparent), transparent 72%);
        pointer-events: none;
      }
      .ya-glare {
        position: absolute;
        inset: 0;
        pointer-events: none;
        opacity: 0;
        background: radial-gradient(260px circle at var(--mx, 50%) var(--my, 50%), color-mix(in srgb, var(--accent) 18%, rgba(255,255,255,0.08)), transparent 65%);
        transition: opacity 220ms ease;
      }
      .ya-apy {
        position: relative;
        z-index: 2;
        display: inline-flex;
        align-items: center;
        gap: 7px;
        padding: 4.5px 13px;
        border-radius: 999px;
        font-size: 10.5px;
        font-weight: 700;
        letter-spacing: 0.1em;
        background: color-mix(in srgb, var(--accent) 14%, rgba(15, 23, 42, 0.85));
        color: color-mix(in srgb, var(--accent) 78%, #e0f2fe);
        border: 1px solid color-mix(in srgb, var(--accent) 32%, transparent);
        box-shadow: 0 0 18px color-mix(in srgb, var(--accent) 18%, transparent);
      }
      .ya-dot {
        width: 5.5px;
        height: 5.5px;
        border-radius: 50%;
        background: var(--accent);
        box-shadow: 0 0 10px var(--accent);
      }
      .ya-bal {
        position: relative;
        z-index: 2;
        display: inline-flex;
        align-items: center;
        line-height: 1;
        margin: 4px 0 6px;
      }
      .ya-curr {
        font-size: 26px;
        font-weight: 600;
        color: #64748b;
        margin-right: 4px;
        transform: translateY(-6px);
      }
      .ya-main {
        font-size: 46px;
        font-weight: 700;
        letter-spacing: -0.035em;
        color: #f8fafc;
      }
      .ya-cents {
        display: inline-flex;
        height: 52px;
        overflow: hidden;
        mask-image: linear-gradient(to bottom, transparent, #000 18%, #000 82%, transparent);
        -webkit-mask-image: linear-gradient(to bottom, transparent, #000 18%, #000 82%, transparent);
      }
      .ya-col {
        width: 28px;
        height: 52px;
        overflow: hidden;
      }
      .ya-strip {
        display: flex;
        flex-direction: column;
        will-change: transform;
      }
      .ya-cell {
        height: 52px;
        line-height: 52px;
        font-size: 46px;
        font-weight: 700;
        letter-spacing: -0.03em;
        text-align: center;
        color: var(--accent);
        text-shadow: 0 0 24px color-mix(in srgb, var(--accent) 62%, transparent);
      }
      .ya-pulse-rail {
        position: relative;
        z-index: 2;
        width: 100%;
        height: 3.5px;
        border-radius: 999px;
        background: rgba(148, 163, 184, 0.16);
        overflow: visible;
      }
      .ya-rail-fill {
        position: absolute;
        left: 0;
        top: 0;
        height: 100%;
        width: 40%;
        border-radius: 999px;
        background: linear-gradient(90deg, transparent, color-mix(in srgb, var(--accent) 75%, #38bdf8));
      }
      .ya-comet {
        position: absolute;
        top: 50%;
        left: 0;
        width: 16px;
        height: 8px;
        margin-top: -4px;
        border-radius: 999px;
        background: #f0f9ff;
        box-shadow: 0 0 18px 4px var(--accent), 0 0 32px 6px color-mix(in srgb, var(--accent) 65%, transparent);
        will-change: transform;
      }
      .ya-spark {
        position: relative;
        z-index: 2;
        width: 100%;
        height: 56px;
        display: block;
      }
    `,
    js: `
      const card = document.getElementById('yaCard');
      const glare = document.getElementById('yaGlare');
      const apyEl = document.getElementById('yaApy');
      const mainEl = document.getElementById('yaMain');
      const centsWrap = document.getElementById('yaCents');
      const railFill = document.getElementById('yaRailFill');
      const cometEl = document.getElementById('yaComet');
      const canvas = document.getElementById('yaSpark');
      const ctx = canvas.getContext('2d');

      const W = 394;
      const H = 56;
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
        springs.push(new FORMA.Spring(c === 0 ? 9 : 2, { stiffness: 145, damping: 20 }));
      }

      const idle = FORMA.createIdleController(card, 2400);
      const orbSpring = new FORMA.Spring(0.84, { stiffness: 180, damping: 22 });
      const hoverSpring = new FORMA.Spring(0, { stiffness: 210, damping: 22 });
      let totalCents = 1248092;
      let accumCents = 0;
      let lastInt = 1248092;
      let dragging = false;

      function syncDigits(centsInt) {
        if (centsInt === lastInt) return;
        lastInt = centsInt;
        const whole = Math.floor(centsInt / 100);
        const rem = centsInt % 100;
        mainEl.textContent = whole.toLocaleString('en-US') + '.';
        springs[0].set(Math.floor(rem / 10));
        springs[1].set(rem % 10);
      }

      function scrubFromX(clientX) {
        const r = card.getBoundingClientRect();
        const nx = FORMA.clamp((clientX - r.left - 30) / Math.max(1, r.width - 60), 0.06, 0.96);
        orbSpring.set(nx);
        return nx;
      }

      card.addEventListener('pointerdown', (e) => {
        dragging = true;
        idle.markInput();
        card.setPointerCapture(e.pointerId);
        const nx = scrubFromX(e.clientX);
        accumCents += Math.round(14 + (1 - nx) * 24);
      });
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const nx = FORMA.clamp((e.clientX - r.left) / Math.max(1, r.width), 0, 1);
        const ny = FORMA.clamp((e.clientY - r.top) / Math.max(1, r.height), 0, 1);
        glare.style.setProperty('--mx', (nx * 100).toFixed(1) + '%');
        glare.style.setProperty('--my', (ny * 100).toFixed(1) + '%');
        glare.style.opacity = '1';
        hoverSpring.set(1);
        idle.markInput();
        scrubFromX(e.clientX);
        if (dragging) accumCents += 1.4;
      });
      card.addEventListener('pointerleave', () => {
        if (!dragging) {
          glare.style.opacity = '0';
          hoverSpring.set(0);
        }
      });
      const stopDrag = () => { dragging = false; };
      card.addEventListener('pointerup', stopDrag);
      card.addEventListener('pointercancel', stopDrag);
      card.addEventListener('click', () => {
        idle.markInput();
        accumCents += 8;
      });

      FORMA.onUpdate(({ reason }) => {
        if (reason === 'reset') {
          accumCents = 0;
          syncDigits(totalCents);
        }
      });

      mainEl.textContent = '12,480.';
      springs[0].snap(9);
      springs[1].snap(2);

      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        const apy = Number(FORMA.params.apyRate) || 4.85;
        const spd = Number(FORMA.params.tickBoost) || 1.0;
        const accent = String(FORMA.params.accent || '#38bdf8');

        apyEl.innerHTML = '<span class="ya-dot"></span>' + apy.toFixed(2) + '% APY';

        if (idle.idle && !dragging) {
          const cyc = (t * 0.45 * spd) % 1;
          orbSpring.set(0.12 + cyc * 0.82);
        }

        const orb = FORMA.clamp(orbSpring.step(dt), 0.04, 0.96);
        const hv = hoverSpring.step(dt);
        const rateBoost = 1 + hv * 4.5 + (dragging ? 12 : 0);
        accumCents += dt * 0.95 * spd * rateBoost;
        syncDigits(totalCents + Math.floor(accumCents));

        const railW = Math.max(120, card.clientWidth - 60);
        const cx = orb * (railW - 16);
        railFill.style.width = (orb * 100).toFixed(2) + '%';
        cometEl.style.transform = 'translate3d(' + cx.toFixed(2) + 'px, 0, 0)';
        card.style.transform = 'translate3d(0,' + (-hv * 2).toFixed(2) + 'px,0)';

        for (let i = 0; i < 2; i++) {
          const dv = springs[i].step(dt);
          strips[i].style.transform = 'translate3d(0, ' + (-dv * 52).toFixed(2) + 'px, 0)';
        }

        ctx.clearRect(0, 0, W, H);
        const pts = 48;
        ctx.beginPath();
        let endY = 18;
        const curveGain = 22 + orb * 14 + hv * 5;
        for (let i = 0; i <= pts; i++) {
          const u = i / pts;
          const x = u * (W - 10) + 4;
          const y = 48 - Math.pow(u, 1.45) * curveGain - Math.sin(u * 5.2 + t * 1.1) * 1.8;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
          if (i === pts) endY = y;
        }
        ctx.strokeStyle = accent;
        ctx.lineWidth = 1.9;
        ctx.stroke();

        ctx.lineTo(W - 6, H);
        ctx.lineTo(4, H);
        ctx.closePath();
        const grad = ctx.createLinearGradient(0, 8, 0, H);
        grad.addColorStop(0, accent);
        grad.addColorStop(1, 'transparent');
        ctx.globalAlpha = 0.22;
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.globalAlpha = 1;

        ctx.beginPath();
        ctx.arc(W - 6, endY, 3.2, 0, Math.PI * 2);
        ctx.fillStyle = '#f0f9ff';
        ctx.shadowColor = accent;
        ctx.shadowBlur = 12;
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
      <canvas class="sb-bg-canvas" id="sbCanvas"></canvas>
      <div class="sb-card" id="sbCard">
        <div class="sb-glare" id="sbGlare"></div>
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
              <span class="sb-pct a" id="sbP0">51%</span>
            </div>
            <div class="sb-amt tabular" id="sbA0">$51.17</div>
          </div>
          <div class="sb-tile b">
            <div class="sb-t-top mono">
              <span><i class="sb-dot b"></i>SHARE B</span>
              <span class="sb-pct b" id="sbP1">49%</span>
            </div>
            <div class="sb-amt tabular" id="sbA1">$48.83</div>
          </div>
        </div>
        <div class="sb-track-wrap" id="sbWrap">
          <div class="sb-track">
            <div class="sb-fill" id="sbFill"></div>
          </div>
          <div class="sb-knob" id="sbKnob"><span></span><em class="sb-knob-lbl mono" id="sbKnobLbl">51%</em></div>
        </div>
        <div class="sb-axis mono">
          <span>25%</span><span>50%</span><span>75%</span>
        </div>
      </div>
    `,
    css: `
      body {
        background: #050608;
      }
      .sb-bg-canvas {
        position: fixed;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 0;
      }
      .sb-card {
        position: relative;
        z-index: 2;
        width: 464px;
        max-width: 93vw;
        padding: 22px 24px 20px;
        border-radius: 24px;
        background: linear-gradient(180deg, #121827 0%, #090d16 100%);
        border: 1px solid rgba(148, 163, 184, 0.18);
        box-shadow: 0 30px 66px rgba(0, 0, 0, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.1);
        display: flex;
        flex-direction: column;
        gap: 16px;
        color: #f8fafc;
        overflow: hidden;
        cursor: ew-resize;
        touch-action: none;
        user-select: none;
        will-change: transform;
      }
      .sb-glare {
        position: absolute;
        inset: 0;
        pointer-events: none;
        opacity: 0;
        background: radial-gradient(260px circle at var(--mx, 50%) var(--my, 50%), color-mix(in srgb, var(--accent) 16%, rgba(255,255,255,0.06)), transparent 65%);
        transition: opacity 220ms ease;
      }
      .sb-head {
        position: relative;
        z-index: 2;
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 10px;
        letter-spacing: 0.1em;
        color: #64748b;
      }
      .sb-h-left {
        display: flex;
        align-items: center;
        gap: 7px;
      }
      .sb-ico {
        color: var(--accent);
        font-size: 12px;
      }
      .sb-title {
        color: #e2e8f0;
        font-weight: 700;
      }
      .sb-way {
        padding: 2.5px 7px;
        border-radius: 999px;
        font-size: 9px;
        font-weight: 700;
        background: color-mix(in srgb, var(--accent) 16%, transparent);
        color: color-mix(in srgb, var(--accent) 75%, #e0f2fe);
        border: 1px solid color-mix(in srgb, var(--accent) 30%, transparent);
      }
      .sb-h-right strong {
        color: #f8fafc;
        font-size: 11px;
        margin-left: 4px;
      }
      .sb-grid {
        position: relative;
        z-index: 2;
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 12px;
      }
      .sb-tile {
        padding: 15px 16px;
        border-radius: 16px;
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .sb-tile.a {
        background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 26%, rgba(15, 23, 42, 0.8)) 0%, color-mix(in srgb, var(--accent) 12%, rgba(11, 16, 28, 0.86)) 100%);
        border: 1px solid color-mix(in srgb, var(--accent) 48%, transparent);
        box-shadow: inset 0 1px 0 color-mix(in srgb, var(--accent) 36%, transparent), 0 10px 26px color-mix(in srgb, var(--accent) 16%, transparent);
      }
      .sb-tile.b {
        background: rgba(255, 255, 255, 0.045);
        border: 1px solid rgba(148, 163, 184, 0.16);
      }
      .sb-t-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 9px;
        font-weight: 700;
        letter-spacing: 0.09em;
        color: #94a3b8;
      }
      .sb-dot {
        display: inline-block;
        width: 5.5px;
        height: 5.5px;
        border-radius: 50%;
        margin-right: 5px;
        vertical-align: middle;
      }
      .sb-dot.a { background: var(--accent); box-shadow: 0 0 8px var(--accent); }
      .sb-dot.b { background: #94a3b8; }
      .sb-pct {
        padding: 2.5px 7px;
        border-radius: 999px;
        font-size: 9px;
        font-weight: 700;
      }
      .sb-pct.a {
        background: color-mix(in srgb, var(--accent) 24%, transparent);
        color: #93c5fd;
      }
      .sb-pct.b {
        background: rgba(255, 255, 255, 0.09);
        color: #cbd5e1;
      }
      .sb-amt {
        font-size: 29px;
        font-weight: 700;
        letter-spacing: -0.03em;
        color: #f8fafc;
        line-height: 1.05;
      }
      .sb-track-wrap {
        position: relative;
        z-index: 2;
        height: 36px;
        display: flex;
        align-items: center;
        cursor: ew-resize;
        touch-action: none;
        margin-top: 2px;
      }
      .sb-track {
        width: 100%;
        height: 9px;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.09);
        overflow: hidden;
      }
      .sb-fill {
        height: 100%;
        width: 51%;
        border-radius: 999px;
        background: linear-gradient(90deg, var(--accent), #38bdf8);
        box-shadow: 0 0 20px color-mix(in srgb, var(--accent) 62%, transparent);
        will-change: width;
      }
      .sb-knob {
        position: absolute;
        top: 50%;
        left: 0;
        width: 30px;
        height: 30px;
        border-radius: 50%;
        background: radial-gradient(circle at 35% 30%, #1e293b 0%, #0b1120 100%);
        border: 2.5px solid #93c5fd;
        box-shadow: 0 0 30px 6px color-mix(in srgb, var(--accent) 82%, transparent), 0 0 60px 14px color-mix(in srgb, var(--accent) 36%, transparent), 0 4px 14px rgba(0, 0, 0, 0.6);
        display: flex;
        align-items: center;
        justify-content: center;
        will-change: transform;
      }
      .sb-knob span {
        width: 2.5px;
        height: 10px;
        border-radius: 999px;
        background: #e0f2fe;
      }
      .sb-knob-lbl {
        position: absolute;
        top: 32px;
        font-style: normal;
        font-size: 8.5px;
        font-weight: 700;
        color: #93c5fd;
        background: rgba(15, 23, 42, 0.92);
        border: 1px solid color-mix(in srgb, var(--accent) 42%, transparent);
        padding: 1.5px 5.5px;
        border-radius: 999px;
        white-space: nowrap;
      }
      .sb-axis {
        position: relative;
        z-index: 2;
        display: flex;
        justify-content: space-around;
        font-size: 9px;
        color: #475569;
        margin-top: 2px;
      }
    `,
    js: `
      const canvas = document.getElementById('sbCanvas');
      const ctx = canvas.getContext('2d');
      const card = document.getElementById('sbCard');
      const glare = document.getElementById('sbGlare');
      const wrap = document.getElementById('sbWrap');
      const totalEl = document.getElementById('sbTotal');
      const fillEl = document.getElementById('sbFill');
      const knobEl = document.getElementById('sbKnob');
      const knobLbl = document.getElementById('sbKnobLbl');
      const a0 = document.getElementById('sbA0');
      const a1 = document.getElementById('sbA1');
      const p0 = document.getElementById('sbP0');
      const p1 = document.getElementById('sbP1');

      const idle = FORMA.createIdleController(card, 2300);
      const sp = new FORMA.Spring(0.5117, { stiffness: 220, damping: 24 });
      const hoverSpring = new FORMA.Spring(0, { stiffness: 210, damping: 22 });
      let dragging = false;
      let cw = 0, ch = 0, dpr = 1;

      function hexToRgb(hex) {
        const m = /^#?([a-f\\d]{2})([a-f\\d]{2})([a-f\\d]{2})$/i.exec(hex || '#3b82f6');
        return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [59, 130, 246];
      }

      function syncCanvas() {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, window.innerWidth);
        const h = Math.max(1, window.innerHeight);
        if (w !== cw || h !== ch) {
          cw = w; ch = h;
          canvas.width = Math.round(w * dpr);
          canvas.height = Math.round(h * dpr);
        }
      }

      function setFromX(clientX) {
        const r = wrap.getBoundingClientRect();
        const u = FORMA.clamp((clientX - r.left) / (r.width || 1), 0.12, 0.88);
        sp.set(u);
      }

      card.addEventListener('pointerdown', (e) => {
        dragging = true;
        card.setPointerCapture(e.pointerId);
        idle.markInput();
        setFromX(e.clientX);
      });
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const nx = FORMA.clamp((e.clientX - r.left) / Math.max(1, r.width), 0, 1);
        const ny = FORMA.clamp((e.clientY - r.top) / Math.max(1, r.height), 0, 1);
        glare.style.setProperty('--mx', (nx * 100).toFixed(1) + '%');
        glare.style.setProperty('--my', (ny * 100).toFixed(1) + '%');
        glare.style.opacity = '1';
        hoverSpring.set(1);
        if (dragging) {
          idle.markInput();
          setFromX(e.clientX);
        }
      });
      card.addEventListener('pointerleave', () => {
        if (!dragging) {
          glare.style.opacity = '0';
          hoverSpring.set(0);
        }
      });
      const stopDrag = () => { dragging = false; };
      card.addEventListener('pointerup', stopDrag);
      card.addEventListener('pointercancel', stopDrag);

      FORMA.onUpdate(() => {
        sp.stiffness = Number(FORMA.params.handleSnappy) || 220;
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        syncCanvas();
        const t = Math.max(0, elapsed);
        if (idle.idle && !dragging) {
          const cyc = t % 5.0;
          let target = 0.5117;
          if (cyc < 1.1) target = 0.5117;
          else if (cyc < 2.2) target = 0.4948;
          else if (cyc < 3.4) target = 0.655;
          else target = 0.3413;
          sp.set(target);
        }

        const v = FORMA.clamp(sp.step(dt), 0.1, 0.9);
        const hv = hoverSpring.step(dt);
        const rw = wrap.clientWidth || 416;
        fillEl.style.width = (v * 100).toFixed(2) + '%';
        knobEl.style.transform = 'translate3d(' + (v * rw - 15).toFixed(2) + 'px, -50%, 0) scale(' + (1 + hv * 0.06).toFixed(3) + ')';
        card.style.transform = 'translate3d(0,' + (-hv * 2).toFixed(2) + 'px,0)';

        const total = Number(FORMA.params.billTotal) || 100;
        totalEl.textContent = '$' + total.toFixed(2);
        const amtA = total * v;
        const amtB = total - amtA;
        const pctA = Math.round(v * 100);
        a0.textContent = '$' + amtA.toFixed(2);
        a1.textContent = '$' + amtB.toFixed(2);
        p0.textContent = pctA + '%';
        p1.textContent = (100 - pctA) + '%';
        knobLbl.textContent = pctA + '%';

        ctx.save();
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, cw, ch);
        const rgb = hexToRgb(String(FORMA.params.accent || '#3b82f6'));
        const gx = cw * (0.24 + v * 0.52);
        const gy = ch * 0.62;
        const g = ctx.createRadialGradient(gx, gy, 18, gx, gy, Math.max(cw, ch) * 0.42);
        g.addColorStop(0, 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',' + (0.18 + hv * 0.07).toFixed(3) + ')');
        g.addColorStop(0.5, 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',0.05)');
        g.addColorStop(1, 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, cw, ch);
        ctx.restore();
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
        <div class="cf-card" id="cfCard">
          <div class="cf-top">
            <div class="cf-chip-row">
              <div class="cf-chip"></div>
              <svg class="cf-nfc" viewBox="0 0 18 18" width="16" height="16" fill="none">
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
        <button class="cf-toggle" id="cfBtn" type="button">
          <span class="cf-flake">❄</span>
          <span class="cf-tgl-lbl">Freeze</span>
          <span class="cf-sw"><i class="cf-sw-knob"></i></span>
        </button>
      </div>
    `,
    css: `
      body {
        background: #f8f9fb;
      }
      [data-theme="dark"] body, body[data-theme="dark"] {
        background: #050608;
      }
      .cf-stage {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 16px;
        perspective: 900px;
        user-select: none;
      }
      .cf-card {
        position: relative;
        width: 342px;
        height: 208px;
        padding: 20px 23px;
        border-radius: 22px;
        background: linear-gradient(145deg, #ffffff 0%, #f1f5f9 55%, #e5ecf4 100%);
        border: 1.5px solid #e2e8f0;
        box-shadow: 0 18px 42px rgba(15, 23, 42, 0.07), inset 0 1px 0 #ffffff;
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
        border-color: color-mix(in srgb, var(--accent) 52%, #7dd3fc);
        box-shadow: 0 18px 42px color-mix(in srgb, var(--accent) 22%, transparent), 0 0 0 3px color-mix(in srgb, var(--accent) 10%, transparent), inset 0 1px 0 rgba(255, 255, 255, 0.96);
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
        gap: 10px;
      }
      .cf-chip {
        width: 42px;
        height: 30px;
        border-radius: 6px;
        background: linear-gradient(135deg, #e2e8f0, #cbd5e1);
        border: 1px solid rgba(148, 163, 184, 0.48);
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.78);
      }
      .cf-nfc { color: #94a3b8; }
      .cf-net {
        display: flex;
        align-items: center;
      }
      .cf-net span {
        width: 21px;
        height: 21px;
        border-radius: 50%;
        border: 1.5px solid #cbd5e1;
      }
      .cf-net span:last-child { margin-left: -8px; }
      .cf-num {
        position: relative;
        z-index: 2;
        font-size: 17.5px;
        letter-spacing: 0.11em;
        color: #94a3b8;
      }
      .cf-num strong {
        color: #1e293b;
        font-weight: 700;
      }
      .cf-holder-grp {
        display: flex;
        flex-direction: column;
        gap: 3px;
      }
      .cf-meta {
        font-size: 8.5px;
        letter-spacing: 0.12em;
        color: #94a3b8;
      }
      .cf-holder {
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.08em;
        color: #475569;
      }
      .cf-exp {
        font-size: 11.5px;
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
        border-radius: 23px;
      }
      .cf-toggle {
        display: inline-flex;
        align-items: center;
        gap: 9px;
        padding: 7px 9px 7px 15px;
        border-radius: 999px;
        background: #ffffff;
        border: 1px solid #e2e8f0;
        box-shadow: 0 12px 28px rgba(15, 23, 42, 0.08);
        cursor: pointer;
        color: #475569;
        font-size: 12.5px;
        font-weight: 600;
        transition: border-color 240ms ease, box-shadow 240ms ease, color 240ms ease;
      }
      .cf-toggle.frozen {
        border-color: color-mix(in srgb, var(--accent) 42%, #bae6fd);
        color: var(--accent);
        box-shadow: 0 12px 28px color-mix(in srgb, var(--accent) 18%, transparent);
      }
      .cf-flake { font-size: 13px; }
      .cf-sw {
        position: relative;
        width: 38px;
        height: 21px;
        border-radius: 999px;
        background: #e2e8f0;
        transition: background 240ms ease;
      }
      .cf-toggle.frozen .cf-sw { background: var(--accent); }
      .cf-sw-knob {
        position: absolute;
        top: 2px;
        left: 2px;
        width: 17px;
        height: 17px;
        border-radius: 50%;
        background: #ffffff;
        box-shadow: 0 2px 5px rgba(15, 23, 42, 0.2);
        transition: transform 240ms cubic-bezier(0.2, 0.9, 0.3, 1.2);
      }
      .cf-toggle.frozen .cf-sw-knob { transform: translateX(17px); }
    `,
    js: `
      const stageEl = document.getElementById('cfStage');
      const card = document.getElementById('cfCard');
      const btn = document.getElementById('cfBtn');
      const canvas = document.getElementById('cfFrost');
      const ctx = canvas.getContext('2d');

      const W = 342;
      const H = 208;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.scale(dpr, dpr);

      const flakes = [
        { x: 60, y: 48, r: 11 }, { x: 164, y: 40, r: 8.5 }, { x: 278, y: 62, r: 12 },
        { x: 108, y: 144, r: 9.5 }, { x: 238, y: 152, r: 10.5 }, { x: 298, y: 164, r: 7.5 },
        { x: 44, y: 166, r: 8.5 }
      ];

      function drawSnowflake(x, y, r, alpha) {
        ctx.save();
        ctx.translate(x, y);
        ctx.strokeStyle = 'rgba(255, 255, 255, ' + alpha.toFixed(3) + ')';
        ctx.lineWidth = 1.25;
        for (let i = 0; i < 6; i++) {
          ctx.rotate(Math.PI / 3);
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(0, -r);
          ctx.moveTo(0, -r * 0.55);
          ctx.lineTo(-r * 0.25, -r * 0.78);
          ctx.moveTo(0, -r * 0.55);
          ctx.lineTo(r * 0.25, -r * 0.78);
          ctx.stroke();
        }
        ctx.restore();
      }

      const idle = FORMA.createIdleController(stageEl, 2600);
      const freezeSpring = new FORMA.Spring(0, { stiffness: 150, damping: 22 });
      const bumpSpring = new FORMA.Spring(1, { stiffness: 360, damping: 18 });
      const rxSpring = new FORMA.Spring(0, { stiffness: 210, damping: 22 });
      const rySpring = new FORMA.Spring(0, { stiffness: 210, damping: 22 });
      let frozen = false;
      let lastPhase = 0;
      let sheenBias = 0;

      function setFrozen(next) {
        frozen = next;
        freezeSpring.set(frozen ? 1 : 0);
        bumpSpring.impulse(frozen ? -1.2 : 1.2);
        card.classList.toggle('frozen', frozen);
        btn.classList.toggle('frozen', frozen);
      }

      setFrozen(false);
      freezeSpring.snap(0);

      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const nx = FORMA.clamp((e.clientX - r.left) / Math.max(1, r.width), 0, 1);
        const ny = FORMA.clamp((e.clientY - r.top) / Math.max(1, r.height), 0, 1);
        rySpring.set((nx - 0.5) * 9);
        rxSpring.set((0.5 - ny) * 7);
        sheenBias = (nx - 0.5) * 140;
      });
      card.addEventListener('pointerleave', () => {
        rxSpring.set(0);
        rySpring.set(0);
        sheenBias = 0;
      });
      btn.addEventListener('click', () => { idle.markInput(); setFrozen(!frozen); });
      card.addEventListener('click', () => { idle.markInput(); setFrozen(!frozen); });

      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        const density = Number(FORMA.params.frostIntensity) || 0.88;
        const spd = Number(FORMA.params.shimmerSpeed) || 1.0;

        if (idle.idle) {
          const cyc = t % 5.2;
          const phase = cyc >= 0.85 && cyc < 4.2 ? 1 : 0;
          if (phase !== lastPhase) {
            lastPhase = phase;
            setFrozen(phase === 1);
          }
        }

        const f = FORMA.clamp(freezeSpring.step(dt), 0, 1);
        const sc = bumpSpring.step(dt);
        const rx = rxSpring.step(dt);
        const ry = rySpring.step(dt);
        card.style.transform = 'rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg) scale(' + sc.toFixed(4) + ')';

        ctx.clearRect(0, 0, W, H);
        if (f > 0.005) {
          const g = ctx.createLinearGradient(0, 0, W, H);
          g.addColorStop(0, 'rgba(224, 242, 254, ' + (0.42 * f * density).toFixed(3) + ')');
          g.addColorStop(0.5, 'rgba(186, 230, 253, ' + (0.52 * f * density).toFixed(3) + ')');
          g.addColorStop(1, 'rgba(125, 211, 252, ' + (0.48 * f * density).toFixed(3) + ')');
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, W, H);

          const edge = ctx.createRadialGradient(W * 0.5, H * 0.5, 56, W * 0.5, H * 0.5, 240);
          edge.addColorStop(0, 'rgba(255, 255, 255, 0)');
          edge.addColorStop(1, 'rgba(125, 211, 252, ' + (0.46 * f * density).toFixed(3) + ')');
          ctx.fillStyle = edge;
          ctx.fillRect(0, 0, W, H);

          for (let i = 0; i < flakes.length; i++) {
            const fl = flakes[i];
            drawSnowflake(fl.x, fl.y, fl.r, 0.78 * f * density);
          }

          const sweepPhase = ((t * spd * 0.48) + 0.16) % 1.45;
          const sx = (sweepPhase - 0.2) * (W + 220) - 70 + sheenBias;
          const sheen = ctx.createLinearGradient(sx - 68, 0, sx + 68, H);
          sheen.addColorStop(0, 'rgba(255, 255, 255, 0)');
          sheen.addColorStop(0.5, 'rgba(255, 255, 255, ' + (0.72 * f).toFixed(3) + ')');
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
        <div class="sj-inner-frame"></div>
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
          <div class="sj-amt tabular" id="sjAmt">$4,930</div>
          <div class="sj-pill mono" id="sjPill"><span class="sj-p-dot"></span>49% FUNDED</div>
        </div>
      </div>
    `,
    css: `
      body {
        background: #040507;
      }
      .sj-vault {
        position: relative;
        width: 368px;
        height: 248px;
        border-radius: 32px;
        background: linear-gradient(180deg, #0e1422 0%, #060911 100%);
        border: 1.5px solid rgba(148, 163, 184, 0.22);
        box-shadow: 0 32px 68px rgba(0, 0, 0, 0.72), 0 0 42px color-mix(in srgb, var(--accent) 18%, transparent), inset 0 1px 0 rgba(255, 255, 255, 0.14);
        overflow: hidden;
        cursor: pointer;
        user-select: none;
        will-change: transform;
      }
      .sj-inner-frame {
        position: absolute;
        inset: 8px;
        border-radius: 24px;
        border: 1px solid rgba(148, 163, 184, 0.12);
        pointer-events: none;
        z-index: 5;
      }
      .sj-canvas {
        position: absolute;
        inset: 8px;
        width: 352px;
        height: 232px;
        border-radius: 24px;
        display: block;
      }
      .sj-top {
        position: relative;
        z-index: 6;
        padding: 20px 22px 0;
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
      }
      .sj-tag {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-size: 9px;
        font-weight: 700;
        letter-spacing: 0.12em;
        color: #94a3b8;
      }
      .sj-dot {
        width: 5.5px;
        height: 5.5px;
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
        font-size: 8px;
        letter-spacing: 0.12em;
        color: #475569;
      }
      .sj-goal strong {
        font-size: 10px;
        color: #cbd5e1;
        font-weight: 700;
      }
      .sj-goal-line {
        position: relative;
        z-index: 6;
        margin: 12px 22px 0;
        border-top: 1px dashed rgba(148, 163, 184, 0.2);
      }
      .sj-center {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 46px;
        z-index: 6;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 10px;
        pointer-events: none;
      }
      .sj-amt {
        font-size: 36px;
        font-weight: 800;
        letter-spacing: -0.035em;
        color: #ffffff;
        line-height: 1;
        text-shadow: 0 4px 20px rgba(4, 10, 26, 0.65);
      }
      .sj-pill {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 4.5px 12px;
        border-radius: 999px;
        background: rgba(7, 13, 28, 0.62);
        border: 1px solid rgba(125, 211, 252, 0.3);
        font-size: 9px;
        font-weight: 700;
        letter-spacing: 0.1em;
        color: #e0f2fe;
        backdrop-filter: blur(8px);
      }
      .sj-p-dot {
        width: 5px;
        height: 5px;
        border-radius: 50%;
        background: #38bdf8;
        box-shadow: 0 0 8px #38bdf8;
      }
    `,
    js: `
      const card = document.getElementById('sjCard');
      const canvas = document.getElementById('sjCanvas');
      const ctx = canvas.getContext('2d');
      const amtEl = document.getElementById('sjAmt');
      const pillEl = document.getElementById('sjPill');
      const goalEl = document.getElementById('sjGoal');

      const W = 352;
      const H = 232;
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
      const fillSpring = new FORMA.Spring(0.493, { stiffness: 95, damping: 16 });
      const sloshSpring = new FORMA.Spring(0, { stiffness: 150, damping: 9 });
      const hoverSpring = new FORMA.Spring(0, { stiffness: 200, damping: 22 });
      let targetFill = 0.493;

      card.addEventListener('pointerenter', () => {
        hoverSpring.set(1);
        sloshSpring.impulse(4.5);
      });
      card.addEventListener('pointerleave', () => {
        hoverSpring.set(0);
      });
      card.addEventListener('click', () => {
        idle.markInput();
        targetFill += 0.11;
        if (targetFill > 0.86) targetFill = 0.42;
        fillSpring.set(targetFill);
        sloshSpring.impulse(10);
      });

      const bubbles = [];
      for (let i = 0; i < 18; i++) {
        bubbles.push({
          x: 20 + ((i * 59) % (W - 40)),
          speed: 0.16 + (i % 5) * 0.05,
          phase: (i * 0.17) % 1,
          r: 1.2 + (i % 3) * 0.7
        });
      }

      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        const amp = Number(FORMA.params.waveAmp) || 5.0;
        const goal = Number(FORMA.params.goalAmount) || 10000;
        const rgb = hexToRgb(String(FORMA.params.accent || '#2563eb'));

        if (idle.idle) {
          const cyc = t % 5.6;
          if (cyc < 1.0) targetFill = 0.493;
          else if (cyc < 2.2) targetFill = 0.577;
          else if (cyc < 3.4) targetFill = 0.625;
          else if (cyc < 4.6) targetFill = 0.684;
          else targetFill = 0.51;
          fillSpring.set(targetFill);
        }

        const f = FORMA.clamp(fillSpring.step(dt), 0.18, 0.88);
        const slosh = sloshSpring.step(dt);
        const hv = hoverSpring.step(dt);
        card.style.transform = 'translate3d(0,' + (-hv * 2.5).toFixed(2) + 'px,0)';
        const baseY = H * (1 - f * 0.82);

        ctx.clearRect(0, 0, W, H);

        // Subtle recessed inner chamber ambient glow
        const topG = ctx.createRadialGradient(W * 0.5, baseY, 10, W * 0.5, baseY, 140);
        topG.addColorStop(0, 'rgba(56, 189, 248, ' + (0.14 + hv * 0.07).toFixed(3) + ')');
        topG.addColorStop(1, 'rgba(56, 189, 248, 0)');
        ctx.fillStyle = topG;
        ctx.fillRect(0, 0, W, H);

        // Back wave layer
        ctx.beginPath();
        ctx.moveTo(0, H);
        for (let x = 0; x <= W; x += 6) {
          const y = baseY - 3.5 + Math.sin(x * 0.028 - t * 2.1) * (amp * 0.68 + Math.abs(slosh) * 0.28);
          ctx.lineTo(x, y);
        }
        ctx.lineTo(W, H);
        ctx.closePath();
        ctx.fillStyle = 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',0.32)';
        ctx.fill();

        // Front deep liquid gradient
        const liqGrad = ctx.createLinearGradient(0, baseY - 10, 0, H);
        liqGrad.addColorStop(0, 'rgba(56, 189, 248, 0.90)');
        liqGrad.addColorStop(0.24, 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',0.92)');
        liqGrad.addColorStop(1, 'rgba(10, 22, 58, 0.98)');

        ctx.beginPath();
        ctx.moveTo(0, H);
        const crestPts = [];
        for (let x = 0; x <= W; x += 4) {
          const y = baseY + Math.sin(x * 0.025 + t * 2.6) * (amp + Math.abs(slosh) * 0.38) + Math.cos(x * 0.046 - t * 1.5) * (amp * 0.34);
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
        ctx.strokeStyle = 'rgba(204, 241, 255, 0.94)';
        ctx.lineWidth = 1.8;
        ctx.shadowColor = 'rgba(56, 189, 248, 0.95)';
        ctx.shadowBlur = 12;
        ctx.stroke();
        ctx.restore();

        // Rising micro-bubbles
        ctx.fillStyle = '#e0f2fe';
        for (let i = 0; i < bubbles.length; i++) {
          const b = bubbles[i];
          const p = (t * b.speed + b.phase) % 1;
          const by = H - 8 - p * (H - baseY - 14);
          const bx = b.x + Math.sin(t * 2.1 + i) * 4;
          if (by > baseY + 10) {
            ctx.globalAlpha = Math.sin(p * Math.PI) * 0.5;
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
      <canvas class="wt-bg-canvas" id="wtCanvas"></canvas>
      <div class="wt-pill" id="wtPill">
        <div class="wt-node" id="wtSrc">
          <svg class="wt-ico" viewBox="0 0 18 18" width="15" height="15" fill="none">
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
          <svg class="wt-ico" viewBox="0 0 18 18" width="15" height="15" fill="none">
            <rect x="2.8" y="3.2" width="12.4" height="11.6" rx="2.4" stroke="currentColor" stroke-width="1.4"/>
            <circle cx="9" cy="9" r="2.1" stroke="currentColor" stroke-width="1.3"/>
          </svg>
          <span class="wt-name">Savings</span>
          <span class="wt-acc mono" id="wtDstSub">•• 9042</span>
        </div>
      </div>
    `,
    css: `
      .wt-bg-canvas {
        position: fixed;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 0;
      }
      .wt-pill {
        position: relative;
        z-index: 2;
        width: 444px;
        max-width: 93vw;
        height: 84px;
        padding: 8px 10px;
        border-radius: 999px;
        background: var(--card-bg, #ffffff);
        border: 1px solid #e2e8f0;
        box-shadow: 0 20px 48px rgba(15, 23, 42, 0.08), 0 2px 8px rgba(15, 23, 42, 0.03);
        display: flex;
        align-items: center;
        gap: 10px;
        cursor: pointer;
        user-select: none;
        will-change: transform;
      }
      [data-theme="dark"] .wt-pill {
        border-color: rgba(255, 255, 255, 0.12);
      }
      .wt-node {
        width: 108px;
        height: 100%;
        border-radius: 999px;
        background: #f8fafc;
        border: 1px solid #e2e8f0;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 2px;
        flex-shrink: 0;
        transition: border-color 240ms ease, background 240ms ease, box-shadow 240ms ease;
      }
      [data-theme="dark"] .wt-node {
        background: rgba(255, 255, 255, 0.06);
        border-color: rgba(255, 255, 255, 0.1);
      }
      .wt-node.lit {
        background: color-mix(in srgb, var(--accent) 10%, #ffffff);
        border-color: color-mix(in srgb, var(--accent) 56%, #93c5fd);
        box-shadow: 0 0 0 3.5px color-mix(in srgb, var(--accent) 11%, transparent);
      }
      .wt-ico { color: #64748b; margin-bottom: 1px; }
      .wt-node.lit .wt-ico { color: var(--accent); }
      .wt-name {
        font-size: 11.5px;
        font-weight: 700;
        color: var(--ink, #0f172a);
        line-height: 1.1;
      }
      .wt-acc {
        font-size: 8.5px;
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
        height: 2.5px;
        width: 0;
        margin-top: -1.25px;
        border-radius: 999px;
        background: linear-gradient(90deg, transparent, color-mix(in srgb, var(--accent) 70%, #38bdf8));
        pointer-events: none;
      }
      .wt-chevrons {
        display: flex;
        align-items: center;
        gap: 13px;
        font-size: 14px;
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
        padding: 7px 14px;
        border-radius: 999px;
        background: #ffffff;
        border: 1px solid #e2e8f0;
        color: #0f172a;
        font-size: 12px;
        font-weight: 700;
        display: inline-flex;
        align-items: center;
        gap: 5px;
        box-shadow: 0 6px 18px rgba(15, 23, 42, 0.08);
        will-change: transform;
        transition: background 240ms ease, color 240ms ease, border-color 240ms ease, box-shadow 240ms ease;
      }
      .wt-packet.active {
        background: linear-gradient(135deg, #38bdf8 0%, color-mix(in srgb, var(--accent) 82%, #3b82f6) 55%, var(--accent) 100%);
        border-color: transparent;
        color: #ffffff;
        box-shadow: 0 0 32px 8px color-mix(in srgb, var(--accent) 36%, transparent), 0 10px 30px color-mix(in srgb, var(--accent) 52%, transparent), inset 0 1px 1px rgba(255, 255, 255, 0.45);
      }
      .wt-ck {
        display: none;
        font-size: 10.5px;
        font-weight: 800;
      }
      .wt-packet.done .wt-ck { display: inline; }
    `,
    js: `
      const canvas = document.getElementById('wtCanvas');
      const ctx = canvas.getContext('2d');
      const pill = document.getElementById('wtPill');
      const lane = document.getElementById('wtLane');
      const trail = document.getElementById('wtTrail');
      const packet = document.getElementById('wtPacket');
      const amtEl = document.getElementById('wtAmt');
      const srcEl = document.getElementById('wtSrc');
      const dstEl = document.getElementById('wtDst');
      const dstSub = document.getElementById('wtDstSub');
      const chevs = Array.from(document.querySelectorAll('#wtChevs span'));

      const hoverSpring = new FORMA.Spring(0, { stiffness: 220, damping: 22 });
      let manualClock = -1;
      let cw = 0, ch = 0, dpr = 1;

      function hexToRgb(hex) {
        const m = /^#?([a-f\\d]{2})([a-f\\d]{2})([a-f\\d]{2})$/i.exec(hex || '#2563eb');
        return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [37, 99, 235];
      }

      function syncCanvas() {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, window.innerWidth);
        const h = Math.max(1, window.innerHeight);
        if (w !== cw || h !== ch) {
          cw = w; ch = h;
          canvas.width = Math.round(w * dpr);
          canvas.height = Math.round(h * dpr);
        }
      }

      pill.addEventListener('pointerenter', () => { hoverSpring.set(1); });
      pill.addEventListener('pointerleave', () => { hoverSpring.set(0); });
      pill.addEventListener('click', () => { manualClock = 0.9; });

      FORMA.createLoop(({ dt, elapsed }) => {
        syncCanvas();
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

        const active = lt >= 0.9;
        const rawP = FORMA.clamp((lt - 1.15) / 1.9, 0, 1);
        const eased = rawP < 0.5 ? 2 * rawP * rawP : 1 - Math.pow(-2 * rawP + 2, 2) / 2;
        const done = lt >= 3.02;
        const hv = hoverSpring.step(dt);

        const laneW = lane.clientWidth || 198;
        const pktW = packet.offsetWidth || 74;
        const maxX = Math.max(0, laneW - pktW);
        const x = eased * maxX;

        packet.classList.toggle('active', active);
        packet.classList.toggle('done', done);
        packet.style.transform = 'translate3d(' + x.toFixed(2) + 'px, -50%, 0)';
        pill.style.transform = 'translate3d(0,' + (-hv * 2).toFixed(2) + 'px,0)';

        trail.style.width = (active ? (x + pktW * 0.35) : 0).toFixed(2) + 'px';
        trail.style.opacity = active ? '0.9' : '0';

        srcEl.classList.toggle('lit', !done && active && rawP < 0.25);
        dstEl.classList.toggle('lit', done);
        dstSub.textContent = done ? 'Credited' : '•• 9042';

        for (let i = 0; i < chevs.length; i++) {
          const u = (i + 0.5) / chevs.length;
          chevs[i].classList.toggle('on', active && u <= eased + 0.14);
        }

        ctx.save();
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, cw, ch);
        const rgb = hexToRgb(String(FORMA.params.accent || '#2563eb'));
        const gx = cw * (0.36 + eased * 0.28);
        const a = (active ? 0.12 : 0.025) + hv * 0.04;
        const g = ctx.createRadialGradient(gx, ch * 0.5, 14, gx, ch * 0.5, 140);
        g.addColorStop(0, 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',' + a.toFixed(3) + ')');
        g.addColorStop(1, 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, cw, ch);
        ctx.restore();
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
      <canvas class="cs-bg-canvas" id="csCanvas"></canvas>
      <div class="cs-stack" id="csCard">
        <div class="cs-slot" id="csSlotEur">
          <div class="cs-left">
            <span class="cs-badge" id="csBadgeEur">€</span>
            <span class="cs-code">EUR</span>
          </div>
          <span class="cs-num tabular" id="csValEur">€45.20</span>
        </div>
        <div class="cs-slot top-focus" id="csSlotUsd">
          <div class="cs-left">
            <span class="cs-badge" id="csBadgeUsd">$</span>
            <span class="cs-code">USD</span>
          </div>
          <span class="cs-num tabular" id="csValUsd">$49.00</span>
        </div>
        <button class="cs-swap" id="csSwap" type="button" aria-label="Swap currencies">
          <svg viewBox="0 0 20 20" width="21" height="21" fill="none">
            <path d="M5.2 8.4A5.1 5.1 0 0 1 14.3 6.5M14.8 11.6A5.1 5.1 0 0 1 5.7 13.5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>
            <path d="M12.1 6.7h2.5V4.2M7.9 13.3H5.4v2.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
      </div>
    `,
    css: `
      body {
        background: #040507;
      }
      .cs-bg-canvas {
        position: fixed;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 0;
      }
      .cs-stack {
        position: relative;
        z-index: 2;
        width: 404px;
        max-width: 93vw;
        height: 164px;
        cursor: pointer;
        user-select: none;
        will-change: transform;
      }
      .cs-slot {
        position: absolute;
        left: 0;
        right: 0;
        height: 74px;
        padding: 0 24px;
        border-radius: 20px;
        background: linear-gradient(180deg, #141c2c 0%, #0d121e 100%);
        border: 1px solid rgba(148, 163, 184, 0.18);
        box-shadow: 0 16px 34px rgba(0, 0, 0, 0.52), inset 0 1px 0 rgba(255, 255, 255, 0.08);
        display: flex;
        align-items: center;
        justify-content: space-between;
        color: #cbd5e1;
        will-change: transform;
        transition: border-color 240ms ease, box-shadow 240ms ease;
      }
      .cs-slot.top-focus {
        border-color: color-mix(in srgb, var(--accent) 42%, rgba(148, 163, 184, 0.22));
        box-shadow: 0 18px 38px rgba(0, 0, 0, 0.56), 0 0 28px color-mix(in srgb, var(--accent) 16%, transparent), inset 0 1px 0 rgba(255, 255, 255, 0.12);
        color: #f8fafc;
      }
      .cs-left {
        display: flex;
        align-items: center;
        gap: 12px;
      }
      .cs-badge {
        width: 30px;
        height: 30px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.08);
        border: 1px solid rgba(148, 163, 184, 0.2);
        color: #94a3b8;
        font-size: 13px;
        font-weight: 700;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: background 240ms ease, color 240ms ease, border-color 240ms ease;
      }
      .cs-slot.top-focus .cs-badge {
        background: color-mix(in srgb, var(--accent) 20%, rgba(15, 23, 42, 0.85));
        border-color: color-mix(in srgb, var(--accent) 52%, transparent);
        color: var(--accent);
      }
      .cs-code {
        font-size: 13.5px;
        font-weight: 700;
        letter-spacing: 0.08em;
      }
      .cs-num {
        font-size: 21px;
        font-weight: 700;
        letter-spacing: -0.02em;
      }
      .cs-swap {
        position: absolute;
        left: 50%;
        top: 50%;
        z-index: 5;
        width: 52px;
        height: 52px;
        margin-left: -26px;
        margin-top: -26px;
        border-radius: 50%;
        border: 2px solid color-mix(in srgb, var(--accent) 86%, #bae6fd);
        background: radial-gradient(circle at 35% 30%, #192842 0%, #090f1d 100%);
        color: #f0f9ff;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        box-shadow: 0 0 36px 6px color-mix(in srgb, var(--accent) 68%, transparent), 0 0 64px color-mix(in srgb, var(--accent) 32%, transparent), 0 8px 22px rgba(0, 0, 0, 0.72), inset 0 1px 1px rgba(255, 255, 255, 0.28);
        will-change: transform;
      }
    `,
    js: `
      const canvas = document.getElementById('csCanvas');
      const ctx = canvas.getContext('2d');
      const card = document.getElementById('csCard');
      const swapBtn = document.getElementById('csSwap');
      const slotEur = document.getElementById('csSlotEur');
      const slotUsd = document.getElementById('csSlotUsd');
      const valEur = document.getElementById('csValEur');
      const valUsd = document.getElementById('csValUsd');

      const idle = FORMA.createIdleController(card, 2400);
      const swapSpring = new FORMA.Spring(1, { stiffness: 210, damping: 21 });
      const rotSpring = new FORMA.Spring(0, { stiffness: 230, damping: 19 });
      const hoverSpring = new FORMA.Spring(0, { stiffness: 220, damping: 22 });
      let swapped = true; // true = USD on top, false = EUR on top
      let turns = 0;
      let lastPhase = 1;
      let burst = 0;
      let cw = 0, ch = 0, dpr = 1;

      function hexToRgb(hex) {
        const m = /^#?([a-f\\d]{2})([a-f\\d]{2})([a-f\\d]{2})$/i.exec(hex || '#38bdf8');
        return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [56, 189, 248];
      }

      function syncCanvas() {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, window.innerWidth);
        const h = Math.max(1, window.innerHeight);
        if (w !== cw || h !== ch) {
          cw = w; ch = h;
          canvas.width = Math.round(w * dpr);
          canvas.height = Math.round(h * dpr);
        }
      }

      function syncAmounts() {
        const usd = Number(FORMA.params.usdAmount) || 49;
        const fx = Number(FORMA.params.fxRate) || 0.9224;
        valUsd.textContent = '$' + usd.toFixed(2);
        valEur.textContent = '€' + (usd * fx).toFixed(2);
      }

      function applySwap(next) {
        swapped = next;
        turns += 180;
        burst = 1;
        swapSpring.set(swapped ? 1 : 0);
        rotSpring.set(turns);
        slotEur.classList.toggle('top-focus', !swapped);
        slotUsd.classList.toggle('top-focus', swapped);
      }

      card.addEventListener('pointerenter', () => {
        hoverSpring.set(1);
        burst = Math.max(burst, 0.7);
      });
      card.addEventListener('pointerleave', () => {
        hoverSpring.set(0);
      });
      swapBtn.addEventListener('click', (e) => { e.stopPropagation(); idle.markInput(); applySwap(!swapped); });
      card.addEventListener('click', () => { idle.markInput(); applySwap(!swapped); });

      FORMA.onUpdate(syncAmounts);
      syncAmounts();
      swapSpring.snap(1);

      FORMA.createLoop(({ dt, elapsed }) => {
        syncCanvas();
        const t = Math.max(0, elapsed);
        if (idle.idle) {
          const cyc = t % 4.0;
          const phase = cyc < 1.1 ? 1 : (cyc < 3.0 ? 0 : 1);
          if (phase !== lastPhase) {
            lastPhase = phase;
            applySwap(phase === 1);
          }
        }
        burst = Math.max(0, burst - dt * 1.6);
        const s = swapSpring.step(dt);
        const deg = rotSpring.step(dt);
        const hv = hoverSpring.step(dt);
        const yEur = s * 90;
        const yUsd = (1 - s) * 90;
        slotEur.style.transform = 'translate3d(0, ' + yEur.toFixed(2) + 'px, 0)';
        slotUsd.style.transform = 'translate3d(0, ' + yUsd.toFixed(2) + 'px, 0)';
        swapBtn.style.transform = 'rotate(' + (deg + hv * 24).toFixed(1) + 'deg) scale(' + (1 + hv * 0.08 + burst * 0.08).toFixed(3) + ')';
        card.style.transform = 'translate3d(0,' + (-hv * 2).toFixed(2) + 'px,0)';

        ctx.save();
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, cw, ch);
        const rgb = hexToRgb(String(FORMA.params.accent || '#38bdf8'));
        const a = 0.14 + burst * 0.16 + hv * 0.1;
        const g = ctx.createRadialGradient(cw * 0.5, ch * 0.5, 16, cw * 0.5, ch * 0.5, Math.max(cw, ch) * 0.36);
        g.addColorStop(0, 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',' + a.toFixed(3) + ')');
        g.addColorStop(0.5, 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',' + (a * 0.34).toFixed(3) + ')');
        g.addColorStop(1, 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, cw, ch);
        ctx.restore();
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
      <canvas class="cp-bg-canvas" id="cpCanvas"></canvas>
      <div class="cp-stage" id="cpStage">
        <div class="cp-ticket" id="cpTicket">
          <div class="cp-body" id="cpBody">
            <span class="cp-notch left"></span>
            <span class="cp-tag-ico">
              <svg viewBox="0 0 16 16" width="15" height="15" fill="none">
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
      body {
        background: #f8f9fb;
      }
      [data-theme="dark"] body, body[data-theme="dark"] {
        background: #050608;
      }
      .cp-bg-canvas {
        position: fixed;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 0;
      }
      .cp-stage {
        position: relative;
        z-index: 2;
        perspective: 760px;
        cursor: pointer;
        user-select: none;
      }
      .cp-ticket {
        position: relative;
        width: 406px;
        max-width: 92vw;
        height: 100px;
        display: flex;
        align-items: stretch;
        filter: drop-shadow(0 16px 32px rgba(15, 23, 42, 0.08));
        will-change: transform;
      }
      .cp-body {
        position: relative;
        flex: 1;
        padding: 0 24px 0 30px;
        border-radius: 18px 6px 6px 18px;
        background: var(--card-bg, #ffffff);
        border: 1.5px solid #e2e8f0;
        border-right: 1.5px dashed #cbd5e1;
        display: flex;
        align-items: center;
        gap: 13px;
        transition: border-color 240ms ease, box-shadow 240ms ease;
      }
      .cp-body.redeemed {
        border-color: color-mix(in srgb, var(--accent) 62%, #93c5fd);
        border-right-color: color-mix(in srgb, var(--accent) 44%, #93c5fd);
        box-shadow: 0 12px 28px color-mix(in srgb, var(--accent) 16%, transparent);
      }
      .cp-tag-ico {
        width: 32px;
        height: 32px;
        border-radius: 50%;
        background: color-mix(in srgb, var(--accent) 11%, #ffffff);
        color: var(--accent);
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }
      .cp-code {
        font-size: 21px;
        font-weight: 800;
        letter-spacing: 0.08em;
        color: var(--ink, #0f172a);
      }
      .cp-stub {
        position: relative;
        width: 136px;
        border-radius: 6px 18px 18px 6px;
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
        background: linear-gradient(135deg, color-mix(in srgb, var(--accent) 26%, #e0f2fe), color-mix(in srgb, var(--accent) 42%, #bfdbfe));
        border-color: color-mix(in srgb, var(--accent) 34%, transparent);
        color: color-mix(in srgb, var(--accent) 88%, #1e3a8a);
      }
      .cp-stub.redeemed {
        background: linear-gradient(135deg, #38bdf8 0%, color-mix(in srgb, var(--accent) 84%, #3b82f6) 52%, var(--accent) 100%);
        border-color: transparent;
        color: #ffffff;
        box-shadow: 0 14px 34px color-mix(in srgb, var(--accent) 48%, transparent);
      }
      .cp-stub-txt {
        font-size: 16px;
        font-weight: 700;
        letter-spacing: 0.02em;
      }
      .cp-notch {
        position: absolute;
        top: 50%;
        width: 16px;
        height: 16px;
        margin-top: -8px;
        border-radius: 50%;
        background: #f8f9fb;
      }
      [data-theme="dark"] .cp-notch { background: #050608; }
      .cp-notch.left { left: -9px; border-right: 1.5px solid #e2e8f0; }
      .cp-body.redeemed .cp-notch.left { border-right-color: color-mix(in srgb, var(--accent) 62%, #93c5fd); }
      .cp-notch.right { right: -9px; border-left: 1.5px solid #e2e8f0; }
      .cp-stub.redeemed .cp-notch.right { border-left-color: transparent; }
    `,
    js: `
      const canvas = document.getElementById('cpCanvas');
      const ctx = canvas.getContext('2d');
      const stageEl = document.getElementById('cpStage');
      const ticket = document.getElementById('cpTicket');
      const bodyEl = document.getElementById('cpBody');
      const stub = document.getElementById('cpStub');
      const stubTxt = document.getElementById('cpStubTxt');
      const codeEl = document.getElementById('cpCode');

      const idle = FORMA.createIdleController(stageEl, 2400);
      const peelSpring = new FORMA.Spring(0, { stiffness: 220, damping: 20 });
      const hoverSpring = new FORMA.Spring(0, { stiffness: 210, damping: 22 });
      let mode = 0; // 0 = resting white, 1 = primed blue-tint, 2 = peeled -20% ✓
      let lastPhase = 0;
      let cw = 0, ch = 0, dpr = 1;

      function hexToRgb(hex) {
        const m = /^#?([a-f\\d]{2})([a-f\\d]{2})([a-f\\d]{2})$/i.exec(hex || '#2563eb');
        return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [37, 99, 235];
      }

      function syncCanvas() {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, window.innerWidth);
        const h = Math.max(1, window.innerHeight);
        if (w !== cw || h !== ch) {
          cw = w; ch = h;
          canvas.width = Math.round(w * dpr);
          canvas.height = Math.round(h * dpr);
        }
      }

      function setMode(next) {
        mode = next;
        peelSpring.stiffness = Number(FORMA.params.peelTension) || 220;
        peelSpring.set(mode === 2 ? 1 : (mode === 1 ? 0.34 : 0));
        bodyEl.classList.toggle('redeemed', mode === 2);
        stub.classList.toggle('primed', mode === 1);
        stub.classList.toggle('redeemed', mode === 2);
        stubTxt.textContent = mode === 2 ? '-20% ✓' : 'Apply';
      }

      stageEl.addEventListener('pointerenter', () => {
        hoverSpring.set(1);
        idle.markInput();
        if (mode === 0) setMode(2);
      });
      stageEl.addEventListener('pointerleave', () => {
        hoverSpring.set(0);
      });
      stageEl.addEventListener('click', () => {
        idle.markInput();
        setMode(mode === 2 ? 0 : 2);
      });

      FORMA.onUpdate(() => {
        codeEl.textContent = String(FORMA.params.discountLabel || 'SAVE20');
      });
      setMode(0);
      peelSpring.snap(0);

      FORMA.createLoop(({ dt, elapsed }) => {
        syncCanvas();
        const t = Math.max(0, elapsed);
        if (idle.idle) {
          const cyc = t % 4.6;
          let phase = 0;
          if (cyc < 1.0) phase = 0;
          else if (cyc < 3.1) phase = 2;
          else phase = 0;
          if (phase !== lastPhase) {
            lastPhase = phase;
            setMode(phase);
          }
        }
        const p = FORMA.clamp(peelSpring.step(dt), 0, 1.25);
        const hv = hoverSpring.step(dt);
        const tx = p * 16 + hv * 3;
        const ty = p * 7;
        const rotZ = p * 7.5 + hv * 1.5;
        const rotY = -p * 15;
        stub.style.transform = 'translate3d(' + tx.toFixed(2) + 'px, ' + ty.toFixed(2) + 'px, 0) rotateY(' + rotY.toFixed(1) + 'deg) rotateZ(' + rotZ.toFixed(1) + 'deg)';
        ticket.style.transform = 'translate3d(0,' + (-hv * 2.5).toFixed(2) + 'px,0)';

        ctx.save();
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, cw, ch);
        const rgb = hexToRgb(String(FORMA.params.accent || '#2563eb'));
        const a = 0.02 + p * 0.12 + hv * 0.04;
        const g = ctx.createRadialGradient(cw * 0.62, ch * 0.52, 16, cw * 0.58, ch * 0.52, 180);
        g.addColorStop(0, 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',' + a.toFixed(3) + ')');
        g.addColorStop(1, 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, cw, ch);
        ctx.restore();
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
      <canvas class="cv-bg-canvas" id="cvCanvas"></canvas>
      <div class="cv-scene" id="cvWrap">
        <div class="cv-card" id="cvCard">
          <div class="cv-face cv-front">
            <div class="cv-sheen"></div>
            <div class="cv-f-top">
              <div class="cv-brand-mark"><span></span><span></span></div>
              <svg class="cv-nfc" viewBox="0 0 18 18" width="16" height="16" fill="none">
                <path d="M5.5 6.5a4 4 0 0 1 0 5M8.5 4.5a7 7 0 0 1 0 9M11.5 2.8a9.5 9.5 0 0 1 0 12.4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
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
                <svg viewBox="0 0 160 28" width="144" height="24" fill="none">
                  <path d="M6 18c12-14 22 7 34-5s20 9 34-4 22 8 40-5 22 7 36-3" stroke="rgba(255,255,255,0.22)" stroke-width="1.4" stroke-linecap="round"/>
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
      body {
        background: #040507;
      }
      .cv-bg-canvas {
        position: fixed;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 0;
      }
      .cv-scene {
        position: relative;
        z-index: 2;
        width: 392px;
        max-width: 92vw;
        height: 242px;
        perspective: 1100px;
        cursor: pointer;
        user-select: none;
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
        border-radius: 22px;
        backface-visibility: hidden;
        -webkit-backface-visibility: hidden;
        background: linear-gradient(145deg, #2a3346 0%, #141a26 48%, #0a0d15 100%);
        border: 1px solid rgba(255, 255, 255, 0.16);
        box-shadow: 0 32px 68px rgba(0, 0, 0, 0.72), inset 0 1px 0 rgba(255, 255, 255, 0.18);
        color: #f8fafc;
        overflow: hidden;
      }
      .cv-sheen {
        position: absolute;
        inset: 0;
        background: linear-gradient(120deg, rgba(255, 255, 255, 0.08) 0%, transparent 45%, rgba(255, 255, 255, 0.04) 100%);
        pointer-events: none;
      }
      .cv-front {
        padding: 24px 26px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
      }
      .cv-f-top, .cv-f-bot {
        position: relative;
        z-index: 2;
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      .cv-brand-mark {
        display: flex;
        align-items: center;
      }
      .cv-brand-mark span {
        width: 21px;
        height: 21px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.18);
        border: 1px solid rgba(255, 255, 255, 0.24);
      }
      .cv-brand-mark span:last-child { margin-left: -8px; background: rgba(255, 255, 255, 0.08); }
      .cv-nfc { color: rgba(255, 255, 255, 0.42); }
      .cv-chip {
        position: relative;
        z-index: 2;
        width: 44px;
        height: 32px;
        border-radius: 6px;
        background: linear-gradient(135deg, #d8e0ea 0%, #94a3b8 52%, #64748b 100%);
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.75);
      }
      .cv-num {
        font-size: 16.5px;
        letter-spacing: 0.11em;
        color: #94a3b8;
      }
      .cv-num strong { color: #f8fafc; font-weight: 700; }
      .cv-exp { font-size: 11.5px; color: #64748b; }
      .cv-back {
        transform: rotateY(180deg);
        padding: 24px 0 26px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
      }
      .cv-back-glow {
        position: absolute;
        right: -12px;
        top: 50%;
        width: 190px;
        height: 150px;
        transform: translateY(-45%);
        background: radial-gradient(circle at center, color-mix(in srgb, var(--accent) 32%, transparent), transparent 72%);
        pointer-events: none;
      }
      .cv-mag {
        position: relative;
        z-index: 2;
        height: 42px;
        background: #04060a;
        border-top: 1px solid rgba(255, 255, 255, 0.06);
        border-bottom: 1px solid rgba(255, 255, 255, 0.07);
      }
      .cv-sig-row {
        position: relative;
        z-index: 2;
        display: flex;
        align-items: center;
        gap: 15px;
        padding: 0 26px;
      }
      .cv-sig {
        flex: 1;
        height: 46px;
        border-radius: 9px;
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid rgba(255, 255, 255, 0.09);
        display: flex;
        align-items: center;
        padding-left: 10px;
      }
      .cv-cvv {
        padding: 10px 18px;
        border-radius: 10px;
        background: #0b1426;
        color: #ffffff;
        font-size: 17px;
        font-weight: 800;
        letter-spacing: 0.1em;
        border: 1.8px solid var(--accent);
        box-shadow: 0 0 28px color-mix(in srgb, var(--accent) 72%, transparent), inset 0 0 12px color-mix(in srgb, var(--accent) 30%, transparent);
      }
      .cv-lines {
        position: relative;
        z-index: 2;
        padding: 0 26px;
        display: flex;
        flex-direction: column;
        gap: 7px;
      }
      .cv-lines span {
        height: 3.5px;
        width: 118px;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.1);
      }
      .cv-lines span:last-child { width: 74px; }
    `,
    js: `
      const canvas = document.getElementById('cvCanvas');
      const ctx = canvas.getContext('2d');
      const wrap = document.getElementById('cvWrap');
      const card = document.getElementById('cvCard');

      const idle = FORMA.createIdleController(wrap, 2400);
      const flipSpring = new FORMA.Spring(0, { stiffness: 135, damping: 18 });
      const tiltX = new FORMA.Spring(0, { stiffness: 180, damping: 22 });
      const tiltY = new FORMA.Spring(0, { stiffness: 180, damping: 22 });
      let showBack = false;
      let lastPhase = 0;
      let cw = 0, ch = 0, dpr = 1;

      function hexToRgb(hex) {
        const m = /^#?([a-f\\d]{2})([a-f\\d]{2})([a-f\\d]{2})$/i.exec(hex || '#38bdf8');
        return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [56, 189, 248];
      }

      function syncCanvas() {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, window.innerWidth);
        const h = Math.max(1, window.innerHeight);
        if (w !== cw || h !== ch) {
          cw = w; ch = h;
          canvas.width = Math.round(w * dpr);
          canvas.height = Math.round(h * dpr);
        }
      }

      function setSide(back) {
        showBack = back;
        flipSpring.stiffness = Number(FORMA.params.flipStiffness) || 135;
        flipSpring.set(back ? 180 : 0);
      }

      wrap.addEventListener('pointerenter', () => {
        idle.markInput();
        setSide(true);
      });
      wrap.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const nx = ((e.clientX - r.left) / (r.width || 1) - 0.5) * 2;
        const ny = ((e.clientY - r.top) / (r.height || 1) - 0.5) * -2;
        const depth = Number(FORMA.params.tiltDepth) || 10;
        tiltX.set(ny * depth);
        tiltY.set(nx * depth * 0.8);
      });
      wrap.addEventListener('pointerleave', () => {
        tiltX.set(0);
        tiltY.set(0);
      });
      wrap.addEventListener('click', () => { idle.markInput(); setSide(!showBack); });

      FORMA.createLoop(({ dt, elapsed }) => {
        syncCanvas();
        const t = Math.max(0, elapsed);
        if (idle.idle) {
          const cyc = t % 4.8;
          const phase = cyc >= 1.15 && cyc < 3.65 ? 1 : 0;
          if (phase !== lastPhase) {
            lastPhase = phase;
            setSide(phase === 1);
          }
          tiltX.set(Math.sin(t * 1.3) * 3.5);
          tiltY.set(Math.cos(t * 1.1) * 4);
        }
        const ry = flipSpring.step(dt) + tiltY.step(dt);
        const rx = tiltX.step(dt);
        card.style.transform = 'rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg)';

        const backAmt = FORMA.clamp((Math.abs(ry % 360) - 90) / 90, 0, 1);
        ctx.save();
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, cw, ch);
        const rgb = hexToRgb(String(FORMA.params.accent || '#38bdf8'));
        const a = 0.05 + backAmt * 0.16;
        const g = ctx.createRadialGradient(cw * 0.58, ch * 0.52, 18, cw * 0.54, ch * 0.52, Math.max(cw, ch) * 0.44);
        g.addColorStop(0, 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',' + a.toFixed(3) + ')');
        g.addColorStop(1, 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, cw, ch);
        ctx.restore();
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
      <canvas class="ep-bg-canvas" id="epCanvas"></canvas>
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
            <svg class="ep-ring" id="epRing" viewBox="0 0 80 80" width="80" height="80">
              <circle cx="40" cy="40" r="32" fill="none" stroke="#e2e8f0" stroke-width="2.6"/>
              <circle id="epArc" cx="40" cy="40" r="32" fill="none" stroke="var(--accent)" stroke-width="3" stroke-linecap="round" stroke-dasharray="201" stroke-dashoffset="128"/>
            </svg>
            <div class="ep-orb" id="epOrb">
              <svg viewBox="0 0 34 34" width="34" height="34" fill="none">
                <path id="epCheck" d="M8.5 17.6L14.5 23.4L25.8 11.4" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="30" stroke-dashoffset="30"/>
              </svg>
            </div>
          </div>
          <div class="ep-label" id="epLabel">Confirm</div>
        </div>
      </div>
    `,
    css: `
      .ep-bg-canvas {
        position: fixed;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 0;
      }
      .ep-sheet {
        position: relative;
        z-index: 2;
        width: 344px;
        max-width: 90vw;
        padding: 24px 28px 34px;
        border-radius: 28px;
        background: var(--card-bg, #ffffff);
        border: 1px solid #e2e8f0;
        box-shadow: 0 26px 58px rgba(15, 23, 42, 0.08), 0 4px 14px rgba(15, 23, 42, 0.03);
        display: flex;
        flex-direction: column;
        gap: 34px;
        cursor: pointer;
        user-select: none;
        will-change: transform;
        transition: box-shadow 260ms ease, border-color 260ms ease;
      }
      .ep-sheet.paid {
        border-color: color-mix(in srgb, var(--accent) 26%, #e2e8f0);
        box-shadow: 0 28px 64px color-mix(in srgb, var(--accent) 16%, rgba(15, 23, 42, 0.07)), 0 4px 14px rgba(15, 23, 42, 0.03);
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
        gap: 10px;
      }
      .ep-app-ico {
        width: 22px;
        height: 22px;
        border-radius: 6px;
        background: #0f172a;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .ep-app-ico i {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: #ffffff;
      }
      .ep-brand {
        font-size: 14px;
        font-weight: 700;
        color: var(--ink, #0f172a);
      }
      .ep-amt {
        font-size: 14.5px;
        font-weight: 700;
        color: var(--ink, #0f172a);
      }
      .ep-body {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 16px;
        padding-bottom: 6px;
      }
      .ep-orb-zone {
        position: relative;
        width: 96px;
        height: 96px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .ep-halo {
        position: absolute;
        inset: -4px;
        border-radius: 50%;
        background: radial-gradient(circle, color-mix(in srgb, var(--accent) 22%, transparent) 40%, color-mix(in srgb, var(--accent) 7%, transparent) 72%, transparent 100%);
        border: 1.5px solid color-mix(in srgb, var(--accent) 24%, transparent);
        box-shadow: 0 0 28px color-mix(in srgb, var(--accent) 22%, transparent);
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
        width: 70px;
        height: 70px;
        border-radius: 50%;
        background: radial-gradient(circle at 34% 26%, color-mix(in srgb, var(--accent) 70%, #93c5fd), var(--accent));
        box-shadow: 0 14px 36px color-mix(in srgb, var(--accent) 52%, transparent), inset 0 1.5px 1.5px rgba(255, 255, 255, 0.55);
        display: flex;
        align-items: center;
        justify-content: center;
        opacity: 0;
        transform: scale(0.3);
        will-change: transform, opacity;
      }
      .ep-label {
        font-size: 13px;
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
      const canvas = document.getElementById('epCanvas');
      const ctx = canvas.getContext('2d');
      const sheet = document.getElementById('epSheet');
      const amtEl = document.getElementById('epAmt');
      const halo = document.getElementById('epHalo');
      const ring = document.getElementById('epRing');
      const orb = document.getElementById('epOrb');
      const check = document.getElementById('epCheck');
      const label = document.getElementById('epLabel');

      const orbSpring = new FORMA.Spring(0, { stiffness: 320, damping: 18 });
      const hoverSpring = new FORMA.Spring(0, { stiffness: 220, damping: 22 });
      let manualClock = -1;
      let cw = 0, ch = 0, dpr = 1;

      function hexToRgb(hex) {
        const m = /^#?([a-f\\d]{2})([a-f\\d]{2})([a-f\\d]{2})$/i.exec(hex || '#2563eb');
        return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [37, 99, 235];
      }

      function syncCanvas() {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, window.innerWidth);
        const h = Math.max(1, window.innerHeight);
        if (w !== cw || h !== ch) {
          cw = w; ch = h;
          canvas.width = Math.round(w * dpr);
          canvas.height = Math.round(h * dpr);
        }
      }

      sheet.addEventListener('pointerenter', () => {
        hoverSpring.set(1);
        if (manualClock < 0) manualClock = 1.9;
      });
      sheet.addEventListener('pointerleave', () => {
        hoverSpring.set(0);
      });
      sheet.addEventListener('click', () => {
        manualClock = 0.05;
        orbSpring.snap(0);
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        syncCanvas();
        const spd = Number(FORMA.params.paySpeed) || 1.0;
        const amt = Number(FORMA.params.amount) || 49;
        amtEl.textContent = '$' + amt.toFixed(2);

        let lt;
        if (manualClock >= 0) {
          manualClock += dt * spd;
          if (manualClock >= 4.8) manualClock = -1;
          lt = manualClock >= 0 ? manualClock : ((elapsed * spd) % 4.8);
        } else {
          lt = (Math.max(0, elapsed) * spd) % 4.8;
        }

        const verifying = lt >= 0.85 && lt < 1.85;
        const paid = lt >= 1.85;
        orbSpring.set(paid ? 1 : 0);
        const ov = FORMA.clamp(orbSpring.step(dt), 0, 1.25);
        const hv = hoverSpring.step(dt);

        ring.style.transform = 'rotate(' + (lt * 340).toFixed(1) + 'deg) scale(' + (1 - Math.min(1, ov) * 0.15).toFixed(3) + ')';
        ring.style.opacity = (1 - Math.min(1, ov)).toFixed(3);

        orb.style.opacity = Math.min(1, ov * 1.4).toFixed(3);
        orb.style.transform = 'scale(' + (0.35 + ov * 0.65).toFixed(3) + ')';

        halo.style.opacity = (Math.min(1, ov) * 0.95).toFixed(3);
        halo.style.transform = 'scale(' + (0.72 + ov * 0.28).toFixed(3) + ')';

        const ckP = paid ? FORMA.clamp((lt - 1.9) / 0.34, 0, 1) : 0;
        const eCk = 1 - Math.pow(1 - ckP, 3);
        check.style.strokeDashoffset = (30 * (1 - eCk)).toFixed(2);

        sheet.classList.toggle('paid', paid);
        sheet.style.transform = 'translate3d(0,' + (-hv * 3).toFixed(2) + 'px,0)';
        label.textContent = paid ? 'Paid' : (verifying ? 'Verifying' : 'Confirm');
        label.classList.toggle('done', paid);

        ctx.save();
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, cw, ch);
        const rgb = hexToRgb(String(FORMA.params.accent || '#2563eb'));
        const a = 0.02 + Math.min(1, ov) * 0.08 + hv * 0.03;
        const g = ctx.createRadialGradient(cw * 0.5, ch * 0.52, 24, cw * 0.5, ch * 0.52, 210);
        g.addColorStop(0, 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',' + a.toFixed(3) + ')');
        g.addColorStop(1, 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, cw, ch);
        ctx.restore();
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
      <canvas class="sr-bg-canvas" id="srCanvas"></canvas>
      <div class="sr-card" id="srCard">
        <div class="sr-glare" id="srGlare"></div>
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
      body {
        background: #050608;
      }
      .sr-bg-canvas {
        position: fixed;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 0;
      }
      .sr-card {
        position: relative;
        z-index: 2;
        width: 454px;
        max-width: 93vw;
        padding: 26px 30px 26px;
        border-radius: 24px;
        background: linear-gradient(180deg, #121827 0%, #090c15 100%);
        border: 1px solid rgba(148, 163, 184, 0.18);
        box-shadow: 0 30px 66px rgba(0, 0, 0, 0.72), inset 0 1px 0 rgba(255, 255, 255, 0.1);
        color: #f8fafc;
        cursor: ew-resize;
        touch-action: none;
        user-select: none;
        overflow: hidden;
        will-change: transform;
      }
      .sr-glare {
        position: absolute;
        inset: 0;
        pointer-events: none;
        opacity: 0;
        background: radial-gradient(240px circle at var(--mx, 50%) var(--my, 50%), color-mix(in srgb, var(--accent) 16%, rgba(255,255,255,0.06)), transparent 65%);
        transition: opacity 220ms ease;
      }
      .sr-head {
        position: relative;
        z-index: 2;
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 34px;
      }
      .sr-status {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        font-size: 13px;
        font-weight: 700;
        color: #f1f5f9;
      }
      .sr-sdot {
        width: 6.5px;
        height: 6.5px;
        border-radius: 50%;
        background: var(--accent);
        box-shadow: 0 0 10px var(--accent);
      }
      .sr-eta {
        font-size: 11px;
        font-weight: 600;
        color: #64748b;
      }
      .sr-rail {
        position: relative;
        z-index: 2;
        height: 28px;
        margin: 0 8px;
      }
      .sr-bg, .sr-fill {
        position: absolute;
        top: 50%;
        left: 0;
        height: 3px;
        margin-top: -1.5px;
        border-radius: 999px;
      }
      .sr-bg { width: 100%; background: rgba(148, 163, 184, 0.2); }
      .sr-fill {
        width: 0%;
        background: linear-gradient(90deg, #2563eb, var(--accent));
        box-shadow: 0 0 16px color-mix(in srgb, var(--accent) 82%, transparent);
        will-change: width;
      }
      .sr-node {
        position: absolute;
        top: 50%;
        width: 11px;
        height: 11px;
        transform: translate(-50%, -50%);
        border-radius: 50%;
        border: 1.8px solid rgba(148, 163, 184, 0.36);
        background: #0c111e;
        cursor: pointer;
        padding: 0;
        transition: border-color 220ms ease, background 220ms ease, box-shadow 220ms ease;
      }
      .sr-node.done {
        border-color: var(--accent);
        background: color-mix(in srgb, var(--accent) 42%, #0c111e);
        box-shadow: 0 0 10px color-mix(in srgb, var(--accent) 68%, transparent);
      }
      .sr-pin {
        position: absolute;
        top: 50%;
        left: 0;
        z-index: 4;
        width: 14px;
        height: 14px;
        pointer-events: none;
        will-change: transform;
      }
      .sr-pin i {
        position: absolute;
        inset: 0;
        border-radius: 50%;
        background: #f0f9ff;
        box-shadow: 0 0 0 2.5px color-mix(in srgb, var(--accent) 88%, #ffffff), 0 0 22px var(--accent), 0 0 38px color-mix(in srgb, var(--accent) 82%, transparent);
      }
      .sr-halo {
        position: absolute;
        inset: -14px;
        border-radius: 50%;
        background: radial-gradient(circle, color-mix(in srgb, var(--accent) 60%, transparent), transparent 72%);
        will-change: transform, opacity;
      }
      .sr-labels {
        position: relative;
        z-index: 2;
        display: flex;
        justify-content: space-between;
        margin-top: 12px;
        font-size: 11px;
        font-weight: 600;
        color: #475569;
      }
      .sr-labels span { transition: color 220ms ease; }
      .sr-labels span.active { color: #e2e8f0; }
    `,
    js: `
      const canvas = document.getElementById('srCanvas');
      const ctx = canvas.getContext('2d');
      const card = document.getElementById('srCard');
      const glare = document.getElementById('srGlare');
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
      const progSpring = new FORMA.Spring(0, { stiffness: 155, damping: 21 });
      const hoverSpring = new FORMA.Spring(0, { stiffness: 210, damping: 22 });
      let stepIdx = 0;
      let lastPhase = 0;
      let dragging = false;
      let cw = 0, ch = 0, dpr = 1;

      function hexToRgb(hex) {
        const m = /^#?([a-f\\d]{2})([a-f\\d]{2})([a-f\\d]{2})$/i.exec(hex || '#38bdf8');
        return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [56, 189, 248];
      }

      function syncCanvas() {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, window.innerWidth);
        const h = Math.max(1, window.innerHeight);
        if (w !== cw || h !== ch) {
          cw = w; ch = h;
          canvas.width = Math.round(w * dpr);
          canvas.height = Math.round(h * dpr);
        }
      }

      function setStep(idx) {
        stepIdx = FORMA.clamp(idx, 0, 3);
        progSpring.set(stops[stepIdx]);
      }

      function setFromX(clientX) {
        const r = rail.getBoundingClientRect();
        const u = FORMA.clamp((clientX - r.left) / Math.max(1, r.width), 0, 1);
        const nearest = Math.round(u * 3);
        setStep(nearest);
      }

      nodes.forEach((n, i) => {
        n.addEventListener('click', (e) => {
          e.stopPropagation();
          idle.markInput();
          setStep(i);
        });
      });
      card.addEventListener('pointerdown', (e) => {
        dragging = true;
        idle.markInput();
        card.setPointerCapture(e.pointerId);
        setFromX(e.clientX);
      });
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const nx = FORMA.clamp((e.clientX - r.left) / Math.max(1, r.width), 0, 1);
        const ny = FORMA.clamp((e.clientY - r.top) / Math.max(1, r.height), 0, 1);
        glare.style.setProperty('--mx', (nx * 100).toFixed(1) + '%');
        glare.style.setProperty('--my', (ny * 100).toFixed(1) + '%');
        glare.style.opacity = '1';
        hoverSpring.set(1);
        idle.markInput();
        setFromX(e.clientX);
      });
      card.addEventListener('pointerleave', () => {
        if (!dragging) {
          glare.style.opacity = '0';
          hoverSpring.set(0);
        }
      });
      const stopDrag = () => { dragging = false; };
      card.addEventListener('pointerup', stopDrag);
      card.addEventListener('pointercancel', stopDrag);

      FORMA.createLoop(({ dt, elapsed }) => {
        syncCanvas();
        const t = Math.max(0, elapsed);
        const spd = Number(FORMA.params.transitSpeed) || 1.0;
        const glow = Number(FORMA.params.pulseGlow) || 1.0;

        if (idle.idle && !dragging) {
          const cyc = (t * spd) % 5.0;
          let phase = 0;
          if (cyc < 1.0) phase = 0;
          else if (cyc < 2.2) phase = 2;
          else if (cyc < 3.6) phase = 3;
          else phase = 1;
          if (phase !== lastPhase) {
            lastPhase = phase;
            setStep(phase);
          }
        }

        const p = FORMA.clamp(progSpring.step(dt), 0, 1);
        const hv = hoverSpring.step(dt);
        const rw = rail.clientWidth || 378;
        fill.style.width = (p * 100).toFixed(2) + '%';
        pin.style.transform = 'translate3d(' + (p * rw - 7).toFixed(2) + 'px, -50%, 0)';
        card.style.transform = 'translate3d(0,' + (-hv * 2).toFixed(2) + 'px,0)';

        const breath = 0.85 + Math.sin(t * 3.2) * 0.2;
        halo.style.transform = 'scale(' + (breath * glow * (1 + hv * 0.15)).toFixed(3) + ')';
        halo.style.opacity = Math.min(1, 0.8 * glow).toFixed(3);

        const active = Math.min(3, Math.round(p * 3));
        const delivered = active === 3 && p > 0.94;
        titleEl.textContent = delivered ? 'Delivered' : 'In Transit';
        etaEl.textContent = delivered ? 'Signed' : 'ETA Today';
        nodes.forEach((n, i) => n.classList.toggle('done', p >= stops[i] - 0.02));
        lbls.forEach((l, i) => l.classList.toggle('active', i === active));

        ctx.save();
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, cw, ch);
        const rgb = hexToRgb(String(FORMA.params.accent || '#38bdf8'));
        const gx = cw * (0.24 + p * 0.52);
        const gy = ch * 0.54;
        const a = 0.14 + hv * 0.08;
        const g = ctx.createRadialGradient(gx, gy, 16, gx, gy, Math.max(cw, ch) * 0.42);
        g.addColorStop(0, 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',' + a.toFixed(3) + ')');
        g.addColorStop(0.5, 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',0.04)');
        g.addColorStop(1, 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, cw, ch);
        ctx.restore();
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
      { key: 'sparkRadius', labelZh: '火花半径', labelEn: 'Spark Radius', type: 'range', defaultValue: 34, min: 18, max: 52, step: 2, unit: 'px' },
      { key: 'bounceStiffness', labelZh: '爱心回弹', labelEn: 'Bounce Stiffness', type: 'range', defaultValue: 360, min: 200, max: 540, step: 20 },
      { key: 'accent', labelZh: '爱心主色', labelEn: 'Heart Color', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `
      <div class="wh-wrap" id="whWrap">
        <button class="wh-chip" id="whChip" type="button">
          <span class="wh-icon-box">
            <canvas class="wh-fx" id="whFx"></canvas>
            <svg class="wh-heart" id="whHeart" viewBox="0 0 24 24" width="38" height="38">
              <defs>
                <linearGradient id="whGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stop-color="#38bdf8"/>
                  <stop offset="55%" stop-color="#2563eb"/>
                  <stop offset="100%" stop-color="#1d4ed8"/>
                </linearGradient>
              </defs>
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
      body {
        background: #f8f9fb;
      }
      [data-theme="dark"] body, body[data-theme="dark"] {
        background: #050608;
      }
      .wh-wrap {
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .wh-chip {
        position: relative;
        height: 102px;
        padding: 0 46px 0 36px;
        border-radius: 999px;
        background: var(--card-bg, #ffffff);
        border: 1.5px solid #e2e8f0;
        box-shadow: 0 22px 48px rgba(15, 23, 42, 0.08), 0 4px 12px rgba(15, 23, 42, 0.03), inset 0 1px 0 #ffffff;
        display: inline-flex;
        align-items: center;
        gap: 30px;
        color: var(--ink, #0f172a);
        cursor: pointer;
        user-select: none;
        will-change: transform;
        transition: border-color 220ms ease, box-shadow 240ms ease;
      }
      .wh-chip.liked {
        border-color: color-mix(in srgb, var(--accent) 44%, #bae6fd);
        box-shadow: 0 24px 54px color-mix(in srgb, var(--accent) 24%, rgba(15, 23, 42, 0.06)), 0 0 0 4px color-mix(in srgb, var(--accent) 10%, transparent);
      }
      .wh-icon-box {
        position: relative;
        width: 42px;
        height: 42px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .wh-fx {
        position: absolute;
        left: 50%;
        top: 50%;
        width: 170px;
        height: 170px;
        transform: translate(-50%, -50%);
        pointer-events: none;
      }
      .wh-heart {
        position: relative;
        z-index: 2;
        fill: transparent;
        stroke: #475569;
        stroke-width: 1.65;
        will-change: transform;
        transition: fill 180ms ease, stroke 180ms ease, filter 200ms ease;
      }
      .wh-chip.liked .wh-heart {
        fill: url(#whGrad);
        stroke: var(--accent);
        filter: drop-shadow(0 8px 18px color-mix(in srgb, var(--accent) 55%, transparent));
      }
      .wh-sep {
        width: 1.5px;
        height: 40px;
        background: #eef2f6;
      }
      [data-theme="dark"] .wh-sep { background: rgba(255, 255, 255, 0.12); }
      .wh-count {
        display: inline-flex;
        align-items: center;
        font-size: 30px;
        font-weight: 700;
        letter-spacing: -0.02em;
        line-height: 40px;
      }
      .wh-roll-win {
        display: inline-block;
        height: 40px;
        overflow: hidden;
      }
      .wh-roll-strip {
        display: flex;
        flex-direction: column;
        will-change: transform;
      }
      .wh-roll-strip span {
        height: 40px;
        line-height: 40px;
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

      const S = 170;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = S * dpr;
      canvas.height = S * dpr;
      ctx.scale(dpr, dpr);

      const idle = FORMA.createIdleController(wrap, 2400);
      const heartSpring = new FORMA.Spring(1, { stiffness: 360, damping: 14 });
      const rollSpring = new FORMA.Spring(0, { stiffness: 260, damping: 22 });
      const hoverSpring = new FORMA.Spring(0, { stiffness: 240, damping: 20 });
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
          heartSpring.impulse(7.4);
          sparkAge = 0;
        } else {
          heartSpring.impulse(-2.2);
        }
      }

      chip.addEventListener('pointerenter', () => {
        hoverSpring.set(1);
        heartSpring.impulse(3.0);
        idle.markInput();
        if (!liked) toggle(true);
      });
      chip.addEventListener('pointerleave', () => {
        hoverSpring.set(0);
      });
      chip.addEventListener('click', () => { idle.markInput(); toggle(!liked); });

      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        if (idle.idle) {
          const cyc = t % 4.6;
          const phase = cyc >= 1.1 && cyc < 3.65 ? 1 : 0;
          if (phase !== lastPhase) {
            lastPhase = phase;
            toggle(phase === 1);
          }
        }

        const sc = heartSpring.step(dt);
        const rv = rollSpring.step(dt);
        const hv = hoverSpring.step(dt);
        heart.style.transform = 'scale(' + sc.toFixed(3) + ')';
        chip.style.transform = 'translate3d(0,' + (-hv * 3).toFixed(2) + 'px,0) scale(' + (1 + hv * 0.025).toFixed(3) + ')';
        strip.style.transform = 'translate3d(0, ' + (-rv * 40).toFixed(2) + 'px, 0)';

        ctx.clearRect(0, 0, S, S);
        if (sparkAge < 0.72) {
          sparkAge += dt;
          const p = FORMA.clamp(sparkAge / 0.72, 0, 1);
          const ease = 1 - Math.pow(1 - p, 2.5);
          const rad = Number(FORMA.params.sparkRadius) || 34;
          const accent = String(FORMA.params.accent || '#2563eb');
          const cx = S * 0.5;
          const cy = S * 0.5;

          ctx.beginPath();
          ctx.arc(cx, cy, 12 + ease * rad * 0.85, 0, Math.PI * 2);
          ctx.strokeStyle = accent;
          ctx.globalAlpha = (1 - p) * 0.5;
          ctx.lineWidth = 2.1 * (1 - p * 0.5);
          ctx.stroke();

          for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
            const r1 = 13 + ease * rad * 0.56;
            const r2 = 18 + ease * rad * 1.12;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
            ctx.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2);
            ctx.strokeStyle = i % 2 === 0 ? accent : '#38bdf8';
            ctx.globalAlpha = (1 - p) * 0.92;
            ctx.lineWidth = 2.1;
            ctx.lineCap = 'round';
            ctx.stroke();

            ctx.beginPath();
            ctx.arc(cx + Math.cos(a + 0.26) * (r2 + 3), cy + Math.sin(a + 0.26) * (r2 + 3), 1.8 * (1 - p * 0.4), 0, Math.PI * 2);
            ctx.fillStyle = '#60a5fa';
            ctx.globalAlpha = (1 - p) * 0.8;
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
      <canvas class="ab-bg-canvas" id="abCanvas"></canvas>
      <div class="ab-morph" id="abMorph">
        <button class="ab-add" id="abAdd" type="button">
          <svg viewBox="0 0 18 18" width="21" height="21" fill="none">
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
      .ab-bg-canvas {
        position: fixed;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 0;
      }
      .ab-morph {
        position: relative;
        z-index: 2;
        height: 92px;
        width: 288px;
        border-radius: 999px;
        background: #ffffff;
        border: 1.5px solid rgba(15, 23, 42, 0.14);
        box-shadow: 0 22px 48px rgba(15, 23, 42, 0.24);
        overflow: hidden;
        user-select: none;
        will-change: transform;
        transition: border-color 240ms ease, box-shadow 240ms ease;
      }
      .ab-morph.active {
        border-color: #e2e8f0;
        box-shadow: 0 22px 52px color-mix(in srgb, var(--accent) 22%, rgba(15, 23, 42, 0.08)), 0 4px 12px rgba(15, 23, 42, 0.04);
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
        background: linear-gradient(180deg, #1e293b 0%, #0b1120 100%);
        color: #ffffff;
        font-size: 19px;
        font-weight: 600;
        gap: 11px;
        cursor: pointer;
        white-space: nowrap;
        z-index: 2;
      }
      .ab-step {
        justify-content: space-between;
        padding: 0 14px;
        pointer-events: none;
      }
      .ab-step.active { pointer-events: auto; }
      .ab-sbtn {
        width: 54px;
        height: 54px;
        border-radius: 50%;
        border: 0;
        background: transparent;
        color: #475569;
        font-size: 26px;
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
        min-width: 78px;
        height: 52px;
        padding: 0 22px;
        border-radius: 999px;
        background: linear-gradient(135deg, #38bdf8 0%, color-mix(in srgb, var(--accent) 82%, #3b82f6) 52%, var(--accent) 100%);
        color: #ffffff;
        font-size: 22px;
        font-weight: 700;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 8px 26px color-mix(in srgb, var(--accent) 52%, transparent), inset 0 1.5px 1px rgba(255, 255, 255, 0.45);
        will-change: transform;
      }
    `,
    js: `
      const canvas = document.getElementById('abCanvas');
      const ctx = canvas.getContext('2d');
      const morph = document.getElementById('abMorph');
      const addBtn = document.getElementById('abAdd');
      const stepBox = document.getElementById('abStep');
      const minusBtn = document.getElementById('abMinus');
      const plusBtn = document.getElementById('abPlus');
      const qtyEl = document.getElementById('abQty');

      const idle = FORMA.createIdleController(morph, 2400);
      const morphSpring = new FORMA.Spring(0, { stiffness: 240, damping: 22 });
      const qtyPop = new FORMA.Spring(1, { stiffness: 420, damping: 18 });
      const hoverSpring = new FORMA.Spring(0, { stiffness: 220, damping: 22 });
      let qty = 0;
      let lastPhase = 0;
      let rippleAge = 2;
      let cw = 0, ch = 0, dpr = 1;

      function hexToRgb(hex) {
        const m = /^#?([a-f\\d]{2})([a-f\\d]{2})([a-f\\d]{2})$/i.exec(hex || '#2563eb');
        return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [37, 99, 235];
      }

      function syncCanvas() {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, window.innerWidth);
        const h = Math.max(1, window.innerHeight);
        if (w !== cw || h !== ch) {
          cw = w; ch = h;
          canvas.width = Math.round(w * dpr);
          canvas.height = Math.round(h * dpr);
        }
      }

      function setQty(next) {
        const clamped = FORMA.clamp(next, 0, 9);
        if (clamped !== qty) rippleAge = 0;
        qty = clamped;
        morphSpring.stiffness = Number(FORMA.params.morphStiffness) || 240;
        morphSpring.set(qty > 0 ? 1 : 0);
        morph.classList.toggle('active', qty > 0);
        stepBox.classList.toggle('active', qty > 0);
        if (qty > 0) {
          qtyEl.textContent = String(qty);
          qtyPop.impulse(3.2);
        }
      }

      morph.addEventListener('pointerenter', () => {
        hoverSpring.set(1);
        idle.markInput();
        if (qty === 0) setQty(1);
      });
      morph.addEventListener('pointerleave', () => {
        hoverSpring.set(0);
      });
      addBtn.addEventListener('click', (e) => { e.stopPropagation(); idle.markInput(); setQty(1); });
      plusBtn.addEventListener('click', (e) => { e.stopPropagation(); idle.markInput(); setQty(qty + 1); });
      minusBtn.addEventListener('click', (e) => { e.stopPropagation(); idle.markInput(); setQty(qty - 1); });
      morph.addEventListener('click', () => { idle.markInput(); setQty(qty === 0 ? 1 : (qty >= 3 ? 1 : qty + 1)); });

      FORMA.onUpdate(() => setQty(qty));
      setQty(0);

      FORMA.createLoop(({ dt, elapsed }) => {
        syncCanvas();
        const t = Math.max(0, elapsed);
        if (idle.idle) {
          const cyc = t % 6.0;
          let phase = 0;
          if (cyc < 2.45) phase = 0;
          else if (cyc < 4.1) phase = 1;
          else if (cyc < 5.3) phase = 2;
          else phase = 0;
          if (phase !== lastPhase) {
            lastPhase = phase;
            setQty(phase);
          }
        }
        const m = FORMA.clamp(morphSpring.step(dt), 0, 1);
        const qp = qtyPop.step(dt);
        const hv = hoverSpring.step(dt);
        addBtn.style.opacity = FORMA.clamp(1 - m * 1.15, 0, 1).toFixed(3);
        addBtn.style.transform = 'scale(' + (1 - m * 0.08).toFixed(3) + ')';
        addBtn.style.pointerEvents = m < 0.5 ? 'auto' : 'none';
        stepBox.style.opacity = FORMA.clamp(m * 1.25, 0, 1).toFixed(3);
        stepBox.style.transform = 'scale(' + (0.9 + m * 0.1).toFixed(3) + ')';
        qtyEl.style.transform = 'scale(' + FORMA.clamp(qp, 0.85, 1.22).toFixed(3) + ')';
        morph.style.transform = 'translate3d(0,' + (-hv * 2.5).toFixed(2) + 'px,0) scale(' + (1 + hv * 0.02).toFixed(3) + ')';

        ctx.save();
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, cw, ch);
        const rgb = hexToRgb(String(FORMA.params.accent || '#2563eb'));
        const a = 0.015 + m * 0.055 + hv * 0.02;
        const g = ctx.createRadialGradient(cw * 0.5, ch * 0.5, 16, cw * 0.5, ch * 0.5, 148);
        g.addColorStop(0, 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',' + a.toFixed(3) + ')');
        g.addColorStop(1, 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, cw, ch);

        if (rippleAge < 0.7) {
          rippleAge += dt;
          const rp = rippleAge / 0.7;
          ctx.beginPath();
          ctx.arc(cw * 0.5, ch * 0.5, 36 + rp * 92, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',' + ((1 - rp) * 0.28).toFixed(3) + ')';
          ctx.lineWidth = 2;
          ctx.stroke();
        }
        ctx.restore();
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
      <canvas class="sm-bg-canvas" id="smCanvas"></canvas>
      <div class="sm-bar" id="smBar">
        <div class="sm-active" id="smActive"></div>
        <button class="sm-btn active" data-i="0" type="button">XS</button>
        <button class="sm-btn" data-i="1" type="button">S</button>
        <button class="sm-btn" data-i="2" type="button">M</button>
        <button class="sm-btn" data-i="3" type="button">L</button>
        <button class="sm-btn sold" data-i="4" type="button">XL</button>
      </div>
    `,
    css: `
      body {
        background: #050608;
      }
      .sm-bg-canvas {
        position: fixed;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 0;
      }
      .sm-bar {
        position: relative;
        z-index: 2;
        width: 396px;
        max-width: 92vw;
        height: 80px;
        display: grid;
        grid-template-columns: repeat(5, 1fr);
        padding: 8px;
        border-radius: 22px;
        background: linear-gradient(180deg, #141b2a 0%, #0b0f18 100%);
        border: 1px solid rgba(148, 163, 184, 0.18);
        box-shadow: 0 28px 60px rgba(0, 0, 0, 0.72), inset 0 1px 0 rgba(255, 255, 255, 0.09);
        touch-action: none;
        user-select: none;
      }
      .sm-active {
        position: absolute;
        top: 8px;
        left: 8px;
        height: calc(100% - 16px);
        border-radius: 15px;
        background: linear-gradient(135deg, color-mix(in srgb, var(--accent) 68%, #bae6fd), var(--accent));
        box-shadow: 0 0 38px 4px color-mix(in srgb, var(--accent) 78%, transparent), 0 8px 26px color-mix(in srgb, var(--accent) 48%, transparent), inset 0 1.5px 1.5px rgba(255, 255, 255, 0.58);
        will-change: transform;
      }
      .sm-btn {
        position: relative;
        z-index: 2;
        border: 0;
        background: transparent;
        font-size: 16px;
        font-weight: 700;
        letter-spacing: 0.03em;
        color: #64748b;
        cursor: pointer;
        border-radius: 15px;
        transition: color 180ms ease;
      }
      .sm-btn.active { color: #ffffff; }
      .sm-btn.sold {
        color: #334155;
        cursor: not-allowed;
        border: 1px solid rgba(148, 163, 184, 0.1);
        background: rgba(255, 255, 255, 0.02);
      }
      .sm-btn.sold::after {
        content: "";
        position: absolute;
        left: 16%;
        right: 16%;
        top: 50%;
        height: 1.2px;
        background: rgba(148, 163, 184, 0.28);
        transform: rotate(-28deg);
      }
    `,
    js: `
      const canvas = document.getElementById('smCanvas');
      const ctx = canvas.getContext('2d');
      const bar = document.getElementById('smBar');
      const pill = document.getElementById('smActive');
      const btns = Array.from(bar.querySelectorAll('.sm-btn'));

      const idle = FORMA.createIdleController(bar, 2400);
      const slide = new FORMA.Spring(0, { stiffness: 300, damping: 24 });
      let activeIdx = 0;
      let lastPhase = 0;
      let cw = 0, ch = 0, dpr = 1;

      function hexToRgb(hex) {
        const m = /^#?([a-f\\d]{2})([a-f\\d]{2})([a-f\\d]{2})$/i.exec(hex || '#3b82f6');
        return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [59, 130, 246];
      }

      function syncCanvas() {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, window.innerWidth);
        const h = Math.max(1, window.innerHeight);
        if (w !== cw || h !== ch) {
          cw = w; ch = h;
          canvas.width = Math.round(w * dpr);
          canvas.height = Math.round(h * dpr);
        }
      }

      function syncSold() {
        const sold = Boolean(FORMA.params.soldOutXL);
        btns[4].classList.toggle('sold', sold);
        if (sold && activeIdx === 4) select(3);
      }

      function select(idx) {
        const clamped = FORMA.clamp(idx, 0, Boolean(FORMA.params.soldOutXL) ? 3 : 4);
        activeIdx = clamped;
        slide.stiffness = Number(FORMA.params.glideStiffness) || 300;
        slide.set(clamped);
        btns.forEach((b, i) => b.classList.toggle('active', i === clamped));
      }

      function selectFromX(clientX) {
        const r = bar.getBoundingClientRect();
        const nx = FORMA.clamp((clientX - r.left) / Math.max(1, r.width), 0, 0.999);
        const idx = Math.floor(nx * 5);
        const maxIdx = Boolean(FORMA.params.soldOutXL) ? 3 : 4;
        const clamped = Math.min(maxIdx, idx);
        if (clamped !== activeIdx) select(clamped);
      }

      btns.forEach((b, i) => {
        b.addEventListener('click', (e) => { e.stopPropagation(); idle.markInput(); select(i); });
        b.addEventListener('pointerenter', () => { idle.markInput(); select(i); });
      });
      bar.addEventListener('pointermove', (e) => {
        idle.markInput();
        selectFromX(e.clientX);
      });
      bar.addEventListener('pointerdown', (e) => {
        idle.markInput();
        selectFromX(e.clientX);
      });

      FORMA.onUpdate(syncSold);
      syncSold();
      select(0);
      slide.snap(0);

      FORMA.createLoop(({ dt, elapsed }) => {
        syncCanvas();
        const t = Math.max(0, elapsed);
        if (idle.idle) {
          const cyc = t % 4.8;
          let phase = 0;
          if (cyc < 1.1) phase = 0;
          else if (cyc < 2.4) phase = 1;
          else if (cyc < 3.6) phase = 2;
          else phase = 3;
          if (phase !== lastPhase) {
            lastPhase = phase;
            select(phase);
          }
        }
        const sv = slide.step(dt);
        const w = (bar.clientWidth - 16) / 5;
        const stretch = 1 + Math.min(0.16, Math.abs(slide.velocity) * 0.015);
        pill.style.width = w.toFixed(2) + 'px';
        pill.style.transform = 'translate3d(' + (sv * w).toFixed(2) + 'px, 0, 0) scaleX(' + stretch.toFixed(3) + ')';

        ctx.save();
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, cw, ch);
        const rgb = hexToRgb(String(FORMA.params.accent || '#3b82f6'));
        const gx = cw * (0.28 + (sv / 4) * 0.44);
        const gy = ch * 0.5;
        const g = ctx.createRadialGradient(gx, gy, 16, gx, gy, 185);
        g.addColorStop(0, 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',0.28)');
        g.addColorStop(0.5, 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',0.08)');
        g.addColorStop(1, 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, cw, ch);
        ctx.restore();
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
      <canvas class="qr-bg-canvas" id="qrCanvas"></canvas>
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
      .qr-bg-canvas {
        position: fixed;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 0;
      }
      .qr-box {
        position: relative;
        z-index: 2;
        display: inline-flex;
        align-items: center;
        gap: 18px;
        padding: 13px 16px;
        border-radius: 999px;
        background: var(--card-bg, #ffffff);
        border: 1.5px solid #e2e8f0;
        box-shadow: 0 20px 46px rgba(15, 23, 42, 0.08), 0 4px 12px rgba(15, 23, 42, 0.03), inset 0 1px 0 #ffffff;
        cursor: pointer;
        user-select: none;
        will-change: transform;
      }
      [data-theme="dark"] .qr-box {
        border-color: rgba(255, 255, 255, 0.12);
      }
      .qr-btn {
        width: 56px;
        height: 56px;
        border-radius: 50%;
        border: 1.5px solid #e2e8f0;
        background: #f8fafc;
        color: #475569;
        font-size: 26px;
        font-weight: 500;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: transform 120ms ease, background 180ms ease, border-color 180ms ease, color 180ms ease, box-shadow 180ms ease;
      }
      .qr-btn:active { transform: scale(0.9); }
      .qr-btn.lit {
        background: color-mix(in srgb, var(--accent) 13%, #ffffff);
        border-color: color-mix(in srgb, var(--accent) 62%, #93c5fd);
        color: var(--accent);
        box-shadow: 0 0 0 5px color-mix(in srgb, var(--accent) 14%, transparent), 0 6px 18px color-mix(in srgb, var(--accent) 20%, transparent);
      }
      .qr-window {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        height: 56px;
        width: 98px;
        border-radius: 15px;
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
      .qr-col { width: 22px; height: 56px; overflow: hidden; }
      .qr-strip { display: flex; flex-direction: column; will-change: transform; }
      .qr-cell {
        height: 56px;
        line-height: 56px;
        text-align: center;
        font-size: 32px;
        font-weight: 700;
        color: var(--ink, #0f172a);
      }
    `,
    js: `
      const canvas = document.getElementById('qrCanvas');
      const ctx = canvas.getContext('2d');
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
      const hoverSpring = new FORMA.Spring(0, { stiffness: 220, damping: 22 });
      let litDir = 1;
      let litTimer = 0.7;
      let hovered = false;
      let cw = 0, ch = 0, dpr = 1;

      function hexToRgb(hex) {
        const m = /^#?([a-f\\d]{2})([a-f\\d]{2})([a-f\\d]{2})$/i.exec(hex || '#2563eb');
        return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [37, 99, 235];
      }

      function syncCanvas() {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, window.innerWidth);
        const h = Math.max(1, window.innerHeight);
        if (w !== cw || h !== ch) {
          cw = w; ch = h;
          canvas.width = Math.round(w * dpr);
          canvas.height = Math.round(h * dpr);
        }
      }

      function setVal(next, dir) {
        val = FORMA.clamp(next, 1, 99);
        const st = Number(FORMA.params.rollStiffness) || 220;
        spT.stiffness = st;
        spO.stiffness = st;
        spT.set(Math.floor(val / 10));
        spO.set(val % 10);
        if (dir !== 0) {
          litDir = dir;
          litTimer = 0.75;
        }
      }

      decBtn.addEventListener('click', (e) => { e.stopPropagation(); idle.markInput(); setVal(val - 1, -1); });
      incBtn.addEventListener('click', (e) => { e.stopPropagation(); idle.markInput(); setVal(val + 1, 1); });
      wrap.addEventListener('pointerenter', () => { hovered = true; hoverSpring.set(1); litDir = 1; });
      wrap.addEventListener('pointermove', (e) => {
        const r = wrap.getBoundingClientRect();
        const nx = (e.clientX - r.left) / Math.max(1, r.width);
        litDir = nx < 0.36 ? -1 : 1;
      });
      wrap.addEventListener('pointerleave', () => { hovered = false; hoverSpring.set(0); });
      wrap.addEventListener('click', (e) => {
        const r = wrap.getBoundingClientRect();
        const nx = (e.clientX - r.left) / Math.max(1, r.width);
        idle.markInput();
        setVal(val + (nx < 0.36 ? -1 : 1), nx < 0.36 ? -1 : 1);
      });

      FORMA.onUpdate(({ reason }) => {
        if (reason === 'reset') val = Math.round(Number(FORMA.params.unitPrice) || 2);
        setVal(val, 0);
      });
      setVal(val, 0);
      spT.snap(Math.floor(val / 10));
      spO.snap(val % 10);

      let lastPhase = 0;
      FORMA.createLoop(({ dt, elapsed }) => {
        syncCanvas();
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
        const hv = hoverSpring.step(dt);
        const activeLit = litTimer > 0.04 || hovered;
        incBtn.classList.toggle('lit', activeLit && litDir > 0);
        decBtn.classList.toggle('lit', activeLit && litDir < 0);
        wrap.style.transform = 'translate3d(0,' + (-hv * 2.5).toFixed(2) + 'px,0)';
        tensEl.style.transform = 'translate3d(0, ' + (-spT.step(dt) * 56).toFixed(2) + 'px, 0)';
        onesEl.style.transform = 'translate3d(0, ' + (-spO.step(dt) * 56).toFixed(2) + 'px, 0)';

        ctx.save();
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, cw, ch);
        const rgb = hexToRgb(String(FORMA.params.accent || '#2563eb'));
        const gx = cw * (0.5 + litDir * 0.14);
        const a = (activeLit ? 0.04 : 0.01) + hv * 0.02;
        const g = ctx.createRadialGradient(gx, ch * 0.5, 12, gx, ch * 0.5, 120);
        g.addColorStop(0, 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',' + a.toFixed(3) + ')');
        g.addColorStop(1, 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, cw, ch);
        ctx.restore();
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
    summaryZh: '暗黑限量席位稀缺进度胶囊，发光冰蓝进度条随剩余名额滚动递减并伴随斜向流光扫过。',
    summaryEn: 'Dark obsidian Limited Drop scarcity pill decrementing rolling remaining slots with a glowing cobalt-cyan progress bar and diagonal sheen.',
    tags: ['微交互', '暗黑质感', '弹簧动画', '卡片', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'totalSlots', labelZh: '总名额数', labelEn: 'Total Slots', type: 'range', defaultValue: 100, min: 50, max: 200, step: 10 },
      { key: 'pulseSpeed', labelZh: '节奏速率', labelEn: 'Pulse Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.2, step: 0.1, unit: 'x' },
      { key: 'accent', labelZh: '光带色调', labelEn: 'Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <canvas class="fd-bg-canvas" id="fdCanvas"></canvas>
      <div class="fd-card" id="fdCard">
        <div class="fd-glare" id="fdGlare"></div>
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
        <div class="fd-track" id="fdTrack">
          <div class="fd-fill" id="fdFill">
            <div class="fd-sheen" id="fdSheen"></div>
          </div>
        </div>
      </div>
    `,
    css: `
      body {
        background: #050608;
      }
      .fd-bg-canvas {
        position: fixed;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 0;
      }
      .fd-card {
        position: relative;
        z-index: 2;
        width: 408px;
        max-width: 93vw;
        padding: 22px 26px 24px;
        border-radius: 24px;
        background: linear-gradient(180deg, #121827 0%, #090c15 100%);
        border: 1px solid rgba(148, 163, 184, 0.18);
        box-shadow: 0 28px 60px rgba(0, 0, 0, 0.72), 0 0 38px color-mix(in srgb, var(--accent) 14%, transparent), inset 0 1px 0 rgba(255, 255, 255, 0.1);
        display: flex;
        flex-direction: column;
        gap: 16px;
        color: #f8fafc;
        cursor: ew-resize;
        touch-action: none;
        user-select: none;
        overflow: hidden;
        will-change: transform;
      }
      .fd-glare {
        position: absolute;
        inset: 0;
        pointer-events: none;
        opacity: 0;
        background: radial-gradient(240px circle at var(--mx, 50%) var(--my, 50%), color-mix(in srgb, var(--accent) 16%, rgba(255,255,255,0.06)), transparent 65%);
        transition: opacity 220ms ease;
      }
      .fd-top {
        position: relative;
        z-index: 2;
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .fd-badge {
        display: inline-flex;
        align-items: center;
        gap: 9px;
        font-size: 14px;
        font-weight: 700;
        color: #f1f5f9;
      }
      .fd-dot {
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: var(--accent);
        box-shadow: 0 0 12px var(--accent);
        will-change: transform;
      }
      .fd-left {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        font-size: 13px;
        color: #64748b;
      }
      .fd-roll-box {
        display: inline-flex;
        height: 20px;
        overflow: hidden;
        color: #f8fafc;
        font-weight: 700;
      }
      .fd-col { width: 9.5px; height: 20px; overflow: hidden; }
      .fd-strip { display: flex; flex-direction: column; will-change: transform; }
      .fd-cell {
        height: 20px;
        line-height: 20px;
        font-size: 14.5px;
        text-align: center;
      }
      .fd-track {
        position: relative;
        z-index: 2;
        height: 12px;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.08);
        overflow: hidden;
        box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.55);
      }
      .fd-fill {
        position: relative;
        height: 100%;
        width: 77%;
        border-radius: 999px;
        background: linear-gradient(90deg, #2563eb 0%, #3b82f6 52%, var(--accent) 100%);
        box-shadow: 0 0 22px color-mix(in srgb, var(--accent) 68%, transparent);
        overflow: hidden;
        will-change: width;
      }
      .fd-sheen {
        position: absolute;
        top: 0;
        bottom: 0;
        width: 68px;
        background: linear-gradient(105deg, transparent 0%, rgba(255, 255, 255, 0.72) 50%, transparent 100%);
        will-change: transform;
      }
    `,
    js: `
      const canvas = document.getElementById('fdCanvas');
      const ctx = canvas.getContext('2d');
      const card = document.getElementById('fdCard');
      const glare = document.getElementById('fdGlare');
      const track = document.getElementById('fdTrack');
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
      const fillSpring = new FORMA.Spring(0.77, { stiffness: 180, damping: 24 });
      const spT = new FORMA.Spring(2, { stiffness: 300, damping: 28 });
      const spO = new FORMA.Spring(3, { stiffness: 300, damping: 28 });
      const hoverSpring = new FORMA.Spring(0, { stiffness: 210, damping: 22 });
      let remaining = 23;
      let lastPhase = 0;
      let dragging = false;
      let cw = 0, ch = 0, dpr = 1;

      function hexToRgb(hex) {
        const m = /^#?([a-f\\d]{2})([a-f\\d]{2})([a-f\\d]{2})$/i.exec(hex || '#38bdf8');
        return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [56, 189, 248];
      }

      function syncCanvas() {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, window.innerWidth);
        const h = Math.max(1, window.innerHeight);
        if (w !== cw || h !== ch) {
          cw = w; ch = h;
          canvas.width = Math.round(w * dpr);
          canvas.height = Math.round(h * dpr);
        }
      }

      function setRemaining(next) {
        const total = Math.max(20, Number(FORMA.params.totalSlots) || 100);
        remaining = FORMA.clamp(Math.round(next), 2, Math.min(96, total - 4));
        fillSpring.set((total - remaining) / total);
        spT.set(Math.floor(remaining / 10));
        spO.set(remaining % 10);
        ofEl.textContent = '/ ' + total + ' left';
      }

      function scrubFromX(clientX) {
        const r = track.getBoundingClientRect();
        const u = FORMA.clamp((clientX - r.left) / Math.max(1, r.width), 0.08, 0.96);
        const total = Math.max(20, Number(FORMA.params.totalSlots) || 100);
        setRemaining(Math.round((1 - u) * total));
      }

      card.addEventListener('pointerdown', (e) => {
        dragging = true;
        idle.markInput();
        card.setPointerCapture(e.pointerId);
        scrubFromX(e.clientX);
      });
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const nx = FORMA.clamp((e.clientX - r.left) / Math.max(1, r.width), 0, 1);
        const ny = FORMA.clamp((e.clientY - r.top) / Math.max(1, r.height), 0, 1);
        glare.style.setProperty('--mx', (nx * 100).toFixed(1) + '%');
        glare.style.setProperty('--my', (ny * 100).toFixed(1) + '%');
        glare.style.opacity = '1';
        hoverSpring.set(1);
        if (dragging) {
          idle.markInput();
          scrubFromX(e.clientX);
        }
      });
      card.addEventListener('pointerleave', () => {
        if (!dragging) {
          glare.style.opacity = '0';
          hoverSpring.set(0);
        }
      });
      const stopDrag = () => { dragging = false; };
      card.addEventListener('pointerup', stopDrag);
      card.addEventListener('pointercancel', stopDrag);

      FORMA.onUpdate(() => setRemaining(remaining));
      setRemaining(23);
      spT.snap(2);
      spO.snap(3);

      const seq = [23, 18, 15, 11];
      FORMA.createLoop(({ dt, elapsed }) => {
        syncCanvas();
        const t = Math.max(0, elapsed);
        const spd = Number(FORMA.params.pulseSpeed) || 1.0;

        if (idle.idle && !dragging) {
          const cyc = (t * spd) % 5.4;
          let phase = 0;
          if (cyc < 1.2) phase = 0;
          else if (cyc < 2.65) phase = 1;
          else if (cyc < 3.95) phase = 2;
          else phase = 3;
          if (phase !== lastPhase) {
            lastPhase = phase;
            setRemaining(seq[phase]);
          }
        }

        const f = FORMA.clamp(fillSpring.step(dt), 0.08, 0.96);
        const hv = hoverSpring.step(dt);
        fillEl.style.width = (f * 100).toFixed(2) + '%';
        card.style.transform = 'translate3d(0,' + (-hv * 2).toFixed(2) + 'px,0)';
        tStrip.style.transform = 'translate3d(0, ' + (-spT.step(dt) * 20).toFixed(2) + 'px, 0)';
        oStrip.style.transform = 'translate3d(0, ' + (-spO.step(dt) * 20).toFixed(2) + 'px, 0)';

        const sx = (((t * 165 * spd) + 120) % 420) - 70;
        sheenEl.style.transform = 'translate3d(' + sx.toFixed(1) + 'px, 0, 0)';

        const pulse = 0.85 + Math.sin(t * 3.8 * spd) * 0.22;
        dot.style.transform = 'scale(' + pulse.toFixed(3) + ')';

        ctx.save();
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, cw, ch);
        const rgb = hexToRgb(String(FORMA.params.accent || '#38bdf8'));
        const gx = cw * (0.28 + f * 0.44);
        const gy = ch * 0.56;
        const a = 0.14 + hv * 0.08;
        const g = ctx.createRadialGradient(gx, gy, 14, gx, gy, 195);
        g.addColorStop(0, 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',' + a.toFixed(3) + ')');
        g.addColorStop(0.5, 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',0.04)');
        g.addColorStop(1, 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, cw, ch);
        ctx.restore();
      });
    `,
  },
];
