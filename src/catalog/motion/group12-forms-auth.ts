import type { ComponentItem } from '../../engine/types';

export const MOTION_GROUP_12: ComponentItem[] = [
  // 296. Liquid Focus 6-Digit OTP
  {
    slug: 'motion-liquid-otp',
    section: 'motion',
    group: 'forms-auth',
    titleZh: '液态聚焦六位验证码框',
    titleEn: 'Liquid Focus 6-Digit OTP',
    summaryZh: '六位安全验证码槽位配备弹簧滑行液态聚焦光环，支持自动键入演示、键盘输入与验证通过后的绿色光晕。',
    summaryEn: '6-digit OTP boxes featuring a spring-gliding liquid focus halo, autonomous typing demo, and verified Apple-green glow.',
    tags: ['微交互', '弹簧动画', '卡片', '交互'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'typeSpeed', labelZh: '键入节奏', labelEn: 'Typing Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.2, step: 0.1, unit: 'x' },
      { key: 'haloStiffness', labelZh: '光环刚度', labelEn: 'Halo Stiffness', type: 'range', defaultValue: 320, min: 160, max: 500, step: 20 },
      { key: 'accent', labelZh: '聚焦光环色', labelEn: 'Focus Color', type: 'color', defaultValue: '#007aff' },
    ],
    html: `
      <div class="lo-card" id="loCard" tabindex="0">
        <div class="lo-head">
          <div class="lo-title">Verify Security Code</div>
          <div class="lo-badge mono" id="loBadge">6-DIGIT OTP</div>
        </div>
        <div class="lo-row" id="loRow">
          <div class="lo-halo" id="loHalo"></div>
          <div class="lo-box tabular" data-i="0"></div>
          <div class="lo-box tabular" data-i="1"></div>
          <div class="lo-box tabular" data-i="2"></div>
          <div class="lo-box tabular" data-i="3"></div>
          <div class="lo-box tabular" data-i="4"></div>
          <div class="lo-box tabular" data-i="5"></div>
        </div>
        <div class="lo-foot">
          <span class="lo-hint" id="loHint">Click any slot or type digits</span>
          <button class="lo-reset" id="loReset" type="button">Replay</button>
        </div>
      </div>
    `,
    css: `
      .lo-card {
        width: 404px;
        padding: 22px 22px 18px;
        border-radius: 24px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 18px 42px rgba(0, 0, 0, 0.08);
        outline: none;
        display: flex;
        flex-direction: column;
        gap: 16px;
      }
      [data-theme="dark"] .lo-card {
        box-shadow: 0 22px 48px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.08);
      }
      .lo-head, .lo-foot {
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .lo-title { font-size: 15px; font-weight: 700; letter-spacing: -0.02em; }
      .lo-badge {
        font-size: 10.5px;
        font-weight: 700;
        padding: 3px 9px;
        border-radius: 999px;
        background: var(--card-surface);
        color: var(--ink-2);
        transition: all 220ms ease;
      }
      .lo-badge.ok {
        background: color-mix(in srgb, var(--apple-green) 16%, transparent);
        color: var(--apple-green);
      }
      .lo-row {
        position: relative;
        display: grid;
        grid-template-columns: repeat(6, 1fr);
        gap: 8px;
      }
      .lo-halo {
        position: absolute;
        top: -3px;
        left: -3px;
        height: calc(100% + 6px);
        border-radius: 16px;
        border: 2px solid var(--accent);
        background: color-mix(in srgb, var(--accent) 8%, transparent);
        box-shadow: 0 0 18px color-mix(in srgb, var(--accent) 26%, transparent);
        pointer-events: none;
        will-change: transform, opacity;
      }
      .lo-box {
        position: relative;
        z-index: 2;
        height: 54px;
        border-radius: 14px;
        background: var(--card-surface);
        border: 1px solid var(--line);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 24px;
        font-weight: 700;
        cursor: pointer;
        transition: border-color 200ms ease, box-shadow 200ms ease, color 200ms ease;
      }
      .lo-box.verified {
        border-color: color-mix(in srgb, var(--apple-green) 60%, transparent);
        box-shadow: 0 0 14px color-mix(in srgb, var(--apple-green) 22%, transparent);
        color: var(--apple-green);
      }
      .lo-hint { font-size: 11.5px; color: var(--ink-2); }
      .lo-reset {
        border: 1px solid var(--line);
        background: var(--card-surface);
        color: var(--ink);
        padding: 5px 11px;
        border-radius: 999px;
        font-size: 11.5px;
        font-weight: 600;
        cursor: pointer;
      }
    `,
    js: `
      const card = document.getElementById('loCard');
      const row = document.getElementById('loRow');
      const halo = document.getElementById('loHalo');
      const badge = document.getElementById('loBadge');
      const hint = document.getElementById('loHint');
      const resetBtn = document.getElementById('loReset');
      const boxes = Array.from(row.querySelectorAll('.lo-box'));

      const demoCode = ['4', '8', '2', '9', '1', '0'];
      const vals = ['', '', '', '', '', ''];
      let cursor = 0;
      let verified = false;

      const idle = FORMA.createIdleController(card, 2600);
      const haloX = new FORMA.Spring(0, { stiffness: 320, damping: 24 });
      const popSprings = boxes.map(() => new FORMA.Spring(1, { stiffness: 420, damping: 18 }));

      function renderBoxes() {
        verified = vals.every((v) => v !== '');
        boxes.forEach((b, i) => {
          b.textContent = vals[i];
          b.classList.toggle('verified', verified);
        });
        badge.textContent = verified ? 'VERIFIED ✓' : '6-DIGIT OTP';
        badge.classList.toggle('ok', verified);
        hint.textContent = verified ? 'Code confirmed · Signing in…' : 'Click any slot or type digits';
        haloX.stiffness = Number(FORMA.params.haloStiffness) || 320;
        haloX.set(Math.min(cursor, 5));
      }

      function clearAll() {
        for (let i = 0; i < 6; i++) vals[i] = '';
        cursor = 0;
        renderBoxes();
      }

      boxes.forEach((b, i) => {
        b.addEventListener('click', () => {
          idle.markInput();
          card.focus();
          cursor = i;
          vals[i] = String((Number(vals[i] || demoCode[i]) + 1) % 10);
          popSprings[i].impulse(3.5);
          cursor = Math.min(5, i + 1);
          renderBoxes();
        });
      });

      card.addEventListener('keydown', (e) => {
        if (e.key >= '0' && e.key <= '9') {
          idle.markInput();
          vals[cursor] = e.key;
          popSprings[cursor].impulse(3.6);
          if (cursor < 5) cursor++;
          renderBoxes();
        } else if (e.key === 'Backspace') {
          idle.markInput();
          if (vals[cursor] === '' && cursor > 0) cursor--;
          vals[cursor] = '';
          renderBoxes();
        }
      });

      resetBtn.addEventListener('click', () => {
        idle.markInput();
        clearAll();
      });

      let demoStep = -1;
      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        const spd = Number(FORMA.params.typeSpeed) || 1.0;

        if (idle.idle) {
          const tick = Math.floor(t * 2.1 * spd) % 10;
          if (tick !== demoStep) {
            demoStep = tick;
            if (tick === 0) {
              clearAll();
            } else if (tick <= 6) {
              const idx = tick - 1;
              vals[idx] = demoCode[idx];
              popSprings[idx].impulse(3.4);
              cursor = Math.min(5, idx + 1);
              renderBoxes();
            }
          }
        }

        const hx = haloX.step(dt);
        const boxW = (row.clientWidth - 40) / 6;
        halo.style.width = (boxW + 6).toFixed(2) + 'px';
        halo.style.transform = 'translate3d(' + (hx * (boxW + 8)).toFixed(2) + 'px, 0, 0)';
        halo.style.opacity = verified ? '0' : '1';

        for (let i = 0; i < 6; i++) {
          const sc = popSprings[i].step(dt);
          boxes[i].style.transform = 'scale(' + sc.toFixed(3) + ')';
        }
      });
    `,
  },

  // 297. Cool-Spectrum Password Strength
  {
    slug: 'motion-strength-meter',
    section: 'motion',
    group: 'forms-auth',
    titleZh: '冷光谱密码强度检测条',
    titleEn: 'Cool-Spectrum Password Strength',
    summaryZh: '密码强度检测条平滑点亮四段冷光谱色阶（弱 → 良 → 强），同步弹性勾选字符长度、数字与符号校验项。',
    summaryEn: 'Password strength meter cycling Weak -> Good -> Strong across cool spectral segments with live rule ticks.',
    tags: ['微交互', '弹簧动画', '卡片', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'cycleSpeed', labelZh: '演示节奏', labelEn: 'Cycle Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1, unit: 'x' },
      { key: 'barStiffness', labelZh: '光谱刚度', labelEn: 'Bar Stiffness', type: 'range', defaultValue: 260, min: 140, max: 420, step: 20 },
      { key: 'accent', labelZh: '强密码绿', labelEn: 'Strong Accent', type: 'color', defaultValue: '#34c759' },
    ],
    html: `
      <div class="pm-card" id="pmCard">
        <div class="pm-head">
          <span class="pm-label">Create Password</span>
          <span class="pm-grade mono" id="pmGrade">STRONG</span>
        </div>
        <div class="pm-input-wrap">
          <input class="pm-input mono" id="pmInput" type="text" value="Nova#2026!Qx" spellcheck="false" autocomplete="off" />
        </div>
        <div class="pm-bars">
          <div class="pm-seg"><i id="pmB0"></i></div>
          <div class="pm-seg"><i id="pmB1"></i></div>
          <div class="pm-seg"><i id="pmB2"></i></div>
          <div class="pm-seg"><i id="pmB3"></i></div>
        </div>
        <div class="pm-rules">
          <span class="pm-rule" id="pmR0"><i>✓</i> 8+ chars</span>
          <span class="pm-rule" id="pmR1"><i>✓</i> Number</span>
          <span class="pm-rule" id="pmR2"><i>✓</i> Symbol</span>
        </div>
      </div>
    `,
    css: `
      .pm-card {
        width: 396px;
        padding: 20px 22px;
        border-radius: 24px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 18px 42px rgba(0, 0, 0, 0.08);
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      [data-theme="dark"] .pm-card {
        box-shadow: 0 22px 48px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255, 255, 255, 0.07);
      }
      .pm-head {
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      .pm-label { font-size: 14px; font-weight: 700; }
      .pm-grade { font-size: 11px; font-weight: 700; letter-spacing: 0.1em; }
      .pm-input {
        width: 100%;
        padding: 11px 14px;
        border-radius: 14px;
        border: 1px solid var(--line-strong);
        background: var(--card-surface);
        color: var(--ink);
        font-size: 15px;
        outline: none;
        user-select: text;
        -webkit-user-select: text;
      }
      .pm-bars {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 6px;
      }
      .pm-seg {
        height: 7px;
        border-radius: 999px;
        background: var(--card-surface);
        overflow: hidden;
      }
      .pm-seg i {
        display: block;
        height: 100%;
        width: 0%;
        border-radius: 999px;
        will-change: width;
      }
      .pm-rules {
        display: flex;
        gap: 12px;
        font-size: 11.5px;
        color: var(--ink-3);
      }
      .pm-rule {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        transition: color 200ms ease;
      }
      .pm-rule i {
        width: 15px;
        height: 15px;
        border-radius: 50%;
        background: var(--card-surface);
        font-style: normal;
        font-size: 9.5px;
        font-weight: 800;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        color: transparent;
        transition: all 200ms ease;
      }
      .pm-rule.ok { color: var(--ink); font-weight: 600; }
      .pm-rule.ok i { background: var(--accent); color: #ffffff; }
    `,
    js: `
      const card = document.getElementById('pmCard');
      const input = document.getElementById('pmInput');
      const gradeEl = document.getElementById('pmGrade');
      const bars = [
        document.getElementById('pmB0'),
        document.getElementById('pmB1'),
        document.getElementById('pmB2'),
        document.getElementById('pmB3')
      ];
      const rules = [
        document.getElementById('pmR0'),
        document.getElementById('pmR1'),
        document.getElementById('pmR2')
      ];

      const samples = ['nova', 'Nova2026', 'Nova#2026!Qx'];
      const idle = FORMA.createIdleController(card, 3200);
      const springs = bars.map(() => new FORMA.Spring(0, { stiffness: 260, damping: 24 }));
      let currentScore = 4;

      function evaluate(val) {
        const hasLen = val.length >= 8;
        const hasNum = /[0-9]/.test(val);
        const hasSym = /[^A-Za-z0-9]/.test(val);
        const hasCase = /[A-Z]/.test(val) && /[a-z]/.test(val);
        rules[0].classList.toggle('ok', hasLen);
        rules[1].classList.toggle('ok', hasNum);
        rules[2].classList.toggle('ok', hasSym);

        let score = 0;
        if (val.length > 0) score = 1;
        if (hasLen) score++;
        if (hasNum && hasCase) score++;
        if (hasSym && hasLen) score = 4;
        currentScore = score;

        const st = Number(FORMA.params.barStiffness) || 260;
        for (let i = 0; i < 4; i++) {
          springs[i].stiffness = st;
          springs[i].set(i < score ? 1 : 0);
        }

        const strongCol = String(FORMA.params.accent || '#34c759');
        const map = [
          { t: 'EMPTY', c: 'var(--ink-3)' },
          { t: 'WEAK', c: '#ff3b30' },
          { t: 'FAIR', c: '#ff9500' },
          { t: 'GOOD', c: '#0284c7' },
          { t: 'STRONG', c: strongCol }
        ];
        gradeEl.textContent = map[score].t;
        gradeEl.style.color = map[score].c;
        bars.forEach((b) => { b.style.background = map[score].c; });
      }

      input.addEventListener('input', () => { idle.markInput(); evaluate(input.value); });
      input.addEventListener('focus', () => idle.markInput());
      FORMA.onUpdate(() => evaluate(input.value));
      evaluate(input.value);

      let lastIdx = -1;
      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        const spd = Number(FORMA.params.cycleSpeed) || 1.0;
        if (idle.idle && document.activeElement !== input) {
          const idx = Math.floor((t * spd) / 1.7) % samples.length;
          if (idx !== lastIdx) {
            lastIdx = idx;
            input.value = samples[idx];
            evaluate(samples[idx]);
          }
        }
        for (let i = 0; i < 4; i++) {
          const v = FORMA.clamp(springs[i].step(dt), 0, 1);
          bars[i].style.width = (v * 100).toFixed(2) + '%';
        }
      });
    `,
  },

  // 298. Elastic Multi-Select Tags
  {
    slug: 'motion-elastic-tags',
    section: 'motion',
    group: 'forms-auth',
    titleZh: '磁吸胶囊多选标签框',
    titleEn: 'Elastic Multi-Select Tags',
    summaryZh: '多选标签在已选区与候选池间弹簧切换，点击胶囊即刻弹跳吸附并同步刷新已选计数徽章。',
    summaryEn: 'Tag selector chips snapping cleanly between selected and available pool states with tactile spring bounce.',
    tags: ['微交互', '弹簧动画', '卡片', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'popStiffness', labelZh: '弹跳刚度', labelEn: 'Pop Stiffness', type: 'range', defaultValue: 360, min: 200, max: 520, step: 20 },
      { key: 'maxTags', labelZh: '上限数量', labelEn: 'Max Selected', type: 'range', defaultValue: 4, min: 2, max: 6, step: 1 },
      { key: 'accent', labelZh: '选中胶囊色', labelEn: 'Tag Color', type: 'color', defaultValue: '#007aff' },
    ],
    html: `
      <div class="et-card" id="etCard">
        <div class="et-head">
          <span class="et-title">Skill Tags</span>
          <span class="et-count mono" id="etCount">2 / 4 selected</span>
        </div>
        <div class="et-well" id="etWell"></div>
        <div class="et-pool-label mono">AVAILABLE POOL</div>
        <div class="et-pool" id="etPool"></div>
      </div>
    `,
    css: `
      .et-card {
        width: 404px;
        padding: 18px 20px;
        border-radius: 24px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 18px 42px rgba(0, 0, 0, 0.08);
        display: flex;
        flex-direction: column;
        gap: 11px;
      }
      [data-theme="dark"] .et-card {
        box-shadow: 0 22px 48px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255, 255, 255, 0.07);
      }
      .et-head {
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      .et-title { font-size: 14.5px; font-weight: 700; }
      .et-count { font-size: 11px; color: var(--accent); font-weight: 700; }
      .et-well {
        min-height: 46px;
        padding: 8px;
        border-radius: 16px;
        background: var(--card-surface);
        border: 1px solid var(--line);
        display: flex;
        flex-wrap: wrap;
        gap: 7px;
        align-items: center;
      }
      .et-pool-label { font-size: 9.5px; letter-spacing: 0.12em; color: var(--ink-3); }
      .et-pool {
        display: flex;
        flex-wrap: wrap;
        gap: 7px;
      }
      .et-chip {
        border: 1px solid var(--line-strong);
        background: var(--card-bg);
        color: var(--ink);
        padding: 6px 12px;
        border-radius: 999px;
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        will-change: transform;
      }
      .et-chip.sel {
        background: var(--accent);
        border-color: transparent;
        color: #ffffff;
        box-shadow: 0 6px 14px color-mix(in srgb, var(--accent) 28%, transparent);
      }
      .et-x { opacity: 0.78; font-size: 11px; }
    `,
    js: `
      const card = document.getElementById('etCard');
      const well = document.getElementById('etWell');
      const pool = document.getElementById('etPool');
      const countEl = document.getElementById('etCount');

      const allTags = ['SwiftUI', 'Motion', 'Metal', 'Spatial', 'Haptics', 'Tokens'];
      const selected = new Set(['SwiftUI', 'Motion']);
      const chipMap = new Map();
      const springs = new Map();

      const idle = FORMA.createIdleController(card, 2300);

      allTags.forEach((name) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'et-chip';
        btn.addEventListener('click', () => {
          idle.markInput();
          toggleTag(name);
        });
        chipMap.set(name, btn);
        springs.set(name, new FORMA.Spring(1, { stiffness: 360, damping: 16 }));
      });

      function render() {
        const max = Math.round(Number(FORMA.params.maxTags) || 4);
        well.textContent = '';
        pool.textContent = '';
        allTags.forEach((name) => {
          const btn = chipMap.get(name);
          const isSel = selected.has(name);
          btn.className = 'et-chip' + (isSel ? ' sel' : '');
          btn.textContent = isSel ? (name + ' ×') : ('+ ' + name);
          (isSel ? well : pool).appendChild(btn);
        });
        countEl.textContent = selected.size + ' / ' + max + ' selected';
      }

      function toggleTag(name) {
        const max = Math.round(Number(FORMA.params.maxTags) || 4);
        const sp = springs.get(name);
        sp.stiffness = Number(FORMA.params.popStiffness) || 360;
        if (selected.has(name)) {
          if (selected.size > 1) selected.delete(name);
        } else if (selected.size < max) {
          selected.add(name);
        }
        sp.snap(0.76);
        sp.set(1);
        sp.impulse(4.2);
        render();
      }

      FORMA.onUpdate(render);
      render();

      const demoOrder = ['Metal', 'Spatial', 'Motion', 'Haptics', 'Metal', 'Tokens'];
      let lastStep = -1;
      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        if (idle.idle) {
          const step = Math.floor(t / 1.35) % demoOrder.length;
          if (step !== lastStep) {
            lastStep = step;
            toggleTag(demoOrder[step]);
          }
        }
        allTags.forEach((name) => {
          const sc = springs.get(name).step(dt);
          chipMap.get(name).style.transform = 'scale(' + sc.toFixed(3) + ')';
        });
      });
    `,
  },

  // 299. Biometric Laser Scan Ring
  {
    slug: 'motion-biometric-ring',
    section: 'motion',
    group: 'forms-auth',
    titleZh: '扫描线生物识别校验环',
    titleEn: 'Biometric Laser Scan Ring',
    summaryZh: '暗黑曜石环形生物识别仪，冷蓝激光扫描线掠过指纹纹路后精准收敛为 Apple-Green 通过对勾。',
    summaryEn: 'Dark circular biometric scanner sweeping a cold-blue laser beam before locking into an Apple-green checkmark.',
    tags: ['微交互', '暗黑质感', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'scanSpeed', labelZh: '扫描速度', labelEn: 'Scan Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1, unit: 'x' },
      { key: 'beamGlow', labelZh: '激光强度', labelEn: 'Laser Glow', type: 'range', defaultValue: 1.0, min: 0.4, max: 1.8, step: 0.1 },
      { key: 'accent', labelZh: '激光主色', labelEn: 'Laser Color', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="br-wrap" id="brWrap">
        <div class="br-orb" id="brOrb">
          <canvas class="br-canvas" id="brCanvas" width="164" height="164"></canvas>
        </div>
        <div class="br-status mono" id="brStatus">SCANNING BIOMETRIC ID…</div>
      </div>
    `,
    css: `
      .br-wrap {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 14px;
        cursor: pointer;
      }
      .br-orb {
        width: 164px;
        height: 164px;
        border-radius: 50%;
        background: radial-gradient(circle at 35% 30%, #1d2029, #0c0d11 72%);
        border: 1px solid rgba(255, 255, 255, 0.12);
        box-shadow: 0 24px 54px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.1);
        display: flex;
        align-items: center;
        justify-content: center;
        will-change: transform;
      }
      .br-canvas { width: 164px; height: 164px; display: block; }
      .br-status {
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.14em;
        color: var(--ink-2);
      }
    `,
    js: `
      const wrap = document.getElementById('brWrap');
      const orb = document.getElementById('brOrb');
      const statusEl = document.getElementById('brStatus');
      const canvas = document.getElementById('brCanvas');
      const ctx = canvas.getContext('2d');

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = 164 * dpr;
      canvas.height = 164 * dpr;
      ctx.scale(dpr, dpr);

      const idle = FORMA.createIdleController(wrap, 2400);
      const pop = new FORMA.Spring(1, { stiffness: 360, damping: 18 });
      let phase = 0;

      wrap.addEventListener('click', () => {
        idle.markInput();
        phase = 0;
        pop.impulse(-1.8);
      });

      FORMA.createLoop(({ dt }) => {
        const spd = Number(FORMA.params.scanSpeed) || 1.0;
        const glow = Number(FORMA.params.beamGlow) || 1.0;
        const accent = String(FORMA.params.accent || '#38bdf8');

        phase += dt * spd * 0.34;
        if (phase > 1.38 && idle.idle) phase = 0;

        const done = phase >= 0.78;
        const scanP = FORMA.clamp(phase / 0.78, 0, 1);
        const checkP = FORMA.smoothstep(0.78, 0.98, phase);

        statusEl.textContent = done ? 'IDENTITY VERIFIED ✓' : 'SCANNING BIOMETRIC ID…';
        statusEl.style.color = done ? '#30d158' : accent;

        const sc = pop.step(dt);
        orb.style.transform = 'scale(' + sc.toFixed(3) + ')';

        ctx.clearRect(0, 0, 164, 164);
        const cx = 82;
        const cy = 82;

        // Outer progress arc
        ctx.beginPath();
        ctx.arc(cx, cy, 66, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255,255,255,0.08)';
        ctx.lineWidth = 3;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(cx, cy, 66, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * scanP);
        ctx.strokeStyle = done ? '#30d158' : accent;
        ctx.lineWidth = 3.2;
        ctx.lineCap = 'round';
        ctx.stroke();

        if (!done) {
          // Concentric biometric print arcs
          for (let r = 12; r <= 40; r += 7) {
            ctx.beginPath();
            ctx.arc(cx, cy, r, -Math.PI * 0.82, Math.PI * 0.42);
            ctx.strokeStyle = 'rgba(255,255,255,0.22)';
            ctx.lineWidth = 2;
            ctx.stroke();

            ctx.beginPath();
            ctx.arc(cx, cy, r, Math.PI * 0.58, Math.PI * 1.04);
            ctx.strokeStyle = 'rgba(255,255,255,0.16)';
            ctx.stroke();
          }

          // Sweeping cold-blue laser beam
          const beamY = 38 + (Math.sin(scanP * Math.PI * 2 - Math.PI / 2) * 0.5 + 0.5) * 88;
          const beamGrad = ctx.createLinearGradient(0, beamY - 18, 0, beamY + 18);
          beamGrad.addColorStop(0, 'transparent');
          beamGrad.addColorStop(0.5, accent);
          beamGrad.addColorStop(1, 'transparent');
          ctx.save();
          ctx.beginPath();
          ctx.arc(cx, cy, 56, 0, Math.PI * 2);
          ctx.clip();
          ctx.globalAlpha = 0.28 * glow;
          ctx.fillStyle = beamGrad;
          ctx.fillRect(24, beamY - 18, 116, 36);
          ctx.globalAlpha = 0.95;
          ctx.strokeStyle = accent;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(28, beamY);
          ctx.lineTo(136, beamY);
          ctx.stroke();
          ctx.restore();
        } else {
          // Verified checkmark
          ctx.beginPath();
          ctx.arc(cx, cy, 42, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(48, 209, 88, 0.14)';
          ctx.fill();

          const x1 = 62, y1 = 83, x2 = 76, y2 = 97, x3 = 104, y3 = 68;
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          if (checkP < 0.42) {
            const u = checkP / 0.42;
            ctx.lineTo(FORMA.lerp(x1, x2, u), FORMA.lerp(y1, y2, u));
          } else {
            const u = (checkP - 0.42) / 0.58;
            ctx.lineTo(x2, y2);
            ctx.lineTo(FORMA.lerp(x2, x3, u), FORMA.lerp(y2, y3, u));
          }
          ctx.strokeStyle = '#30d158';
          ctx.lineWidth = 4.2;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.stroke();
        }
      });
    `,
  },

  // 300. 3D Frosted Date Wheel
  {
    slug: 'motion-frosted-wheel',
    section: 'motion',
    group: 'forms-auth',
    titleZh: '磨砂玻璃滚轮日期选择器',
    titleEn: '3D Frosted Date Wheel',
    summaryZh: '三列透视圆柱体滚轮日期选择器，中央磨砂放大视窗精准卡位月/日/年，支持滚轮与拖拽惯性吸附。',
    summaryEn: 'Perspective 3D cylindrical frosted date picker wheel smoothly snapping across month, day, and year detents.',
    tags: ['微交互', '弹簧动画', '卡片', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'wheelStiffness', labelZh: '吸附刚度', labelEn: 'Detent Stiffness', type: 'range', defaultValue: 220, min: 120, max: 360, step: 20 },
      { key: 'curveDepth', labelZh: '3D 曲率', labelEn: '3D Curvature', type: 'range', defaultValue: 24, min: 10, max: 38, step: 2, unit: '°' },
      { key: 'accent', labelZh: '视窗高光', labelEn: 'Lens Accent', type: 'color', defaultValue: '#007aff' },
    ],
    html: `
      <div class="fw-card" id="fwCard">
        <div class="fw-head">
          <span class="fw-title">Schedule Release</span>
          <span class="fw-readout mono" id="fwReadout">DEC 16, 2026</span>
        </div>
        <div class="fw-wheel-box" id="fwBox">
          <div class="fw-lens"></div>
          <div class="fw-col" data-col="0" id="fwCol0"></div>
          <div class="fw-col" data-col="1" id="fwCol1"></div>
          <div class="fw-col" data-col="2" id="fwCol2"></div>
        </div>
      </div>
    `,
    css: `
      .fw-card {
        width: 392px;
        padding: 18px 22px 20px;
        border-radius: 26px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 18px 42px rgba(0, 0, 0, 0.08);
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      [data-theme="dark"] .fw-card {
        box-shadow: 0 22px 48px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.08);
      }
      .fw-head {
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      .fw-title { font-size: 14.5px; font-weight: 700; }
      .fw-readout { font-size: 11.5px; font-weight: 700; color: var(--accent); }
      .fw-wheel-box {
        position: relative;
        height: 152px;
        display: grid;
        grid-template-columns: 1.2fr 0.8fr 1fr;
        border-radius: 18px;
        background: var(--card-surface);
        overflow: hidden;
        mask-image: linear-gradient(to bottom, transparent, #000 22%, #000 78%, transparent);
        -webkit-mask-image: linear-gradient(to bottom, transparent, #000 22%, #000 78%, transparent);
        perspective: 420px;
        touch-action: none;
      }
      .fw-lens {
        position: absolute;
        left: 8px;
        right: 8px;
        top: 50%;
        height: 36px;
        margin-top: -18px;
        border-radius: 11px;
        background: color-mix(in srgb, var(--accent) 11%, var(--card-bg));
        border: 1px solid color-mix(in srgb, var(--accent) 30%, transparent);
        pointer-events: none;
      }
      .fw-col {
        position: relative;
        height: 100%;
        cursor: ns-resize;
      }
      .fw-item {
        position: absolute;
        left: 0;
        right: 0;
        top: 50%;
        height: 34px;
        margin-top: -17px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 15.5px;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        color: var(--ink);
        pointer-events: none;
        will-change: transform, opacity;
      }
    `,
    js: `
      const card = document.getElementById('fwCard');
      const readout = document.getElementById('fwReadout');
      const colEls = [
        document.getElementById('fwCol0'),
        document.getElementById('fwCol1'),
        document.getElementById('fwCol2')
      ];

      const lists = [
        ['Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'],
        ['12', '13', '14', '15', '16', '17', '18', '19', '20', '21'],
        ['2024', '2025', '2026', '2027', '2028']
      ];
      const springs = [
        new FORMA.Spring(4, { stiffness: 220, damping: 24 }),
        new FORMA.Spring(4, { stiffness: 220, damping: 24 }),
        new FORMA.Spring(2, { stiffness: 220, damping: 24 })
      ];

      const itemEls = lists.map((arr, ci) =>
        arr.map((txt) => {
          const el = document.createElement('div');
          el.className = 'fw-item';
          el.textContent = txt;
          colEls[ci].appendChild(el);
          return el;
        })
      );

      const idle = FORMA.createIdleController(card, 2400);
      let dragCol = -1;
      let startY = 0;
      let startVal = 0;

      colEls.forEach((col, ci) => {
        col.addEventListener('pointerdown', (e) => {
          dragCol = ci;
          startY = e.clientY;
          startVal = springs[ci].target;
          col.setPointerCapture(e.pointerId);
          idle.markInput();
        });
        col.addEventListener('pointermove', (e) => {
          if (dragCol !== ci) return;
          const dy = (startY - e.clientY) / 30;
          springs[ci].set(FORMA.clamp(startVal + dy, 0, lists[ci].length - 1));
        });
        const end = () => {
          if (dragCol !== ci) return;
          dragCol = -1;
          springs[ci].set(Math.round(springs[ci].target));
        };
        col.addEventListener('pointerup', end);
        col.addEventListener('pointercancel', end);
        col.addEventListener('click', (e) => {
          if (Math.abs(e.clientY - startY) < 5) {
            idle.markInput();
            const r = col.getBoundingClientRect();
            const dir = e.clientY < r.top + r.height * 0.5 ? -1 : 1;
            springs[ci].set(FORMA.clamp(Math.round(springs[ci].target) + dir, 0, lists[ci].length - 1));
          }
        });
      });

      const demoTargets = [
        [4, 4, 2],
        [5, 6, 3],
        [2, 2, 2],
        [4, 8, 2]
      ];
      let lastDemo = -1;

      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        const st = Number(FORMA.params.wheelStiffness) || 220;
        const depth = Number(FORMA.params.curveDepth) || 24;

        if (idle.idle && dragCol < 0) {
          const idx = Math.floor(t / 1.9) % demoTargets.length;
          if (idx !== lastDemo) {
            lastDemo = idx;
            for (let c = 0; c < 3; c++) springs[c].set(demoTargets[idx][c]);
          }
        }

        const picked = [];
        for (let c = 0; c < 3; c++) {
          springs[c].stiffness = st;
          const pos = springs[c].step(dt);
          picked.push(lists[c][FORMA.clamp(Math.round(pos), 0, lists[c].length - 1)]);
          for (let i = 0; i < lists[c].length; i++) {
            const diff = i - pos;
            const el = itemEls[c][i];
            if (Math.abs(diff) > 3.1) {
              el.style.opacity = '0';
              continue;
            }
            const y = diff * 32;
            const rx = -diff * depth;
            const sc = 1 - Math.abs(diff) * 0.08;
            const op = FORMA.clamp(1 - Math.abs(diff) * 0.34, 0.12, 1);
            el.style.opacity = op.toFixed(3);
            el.style.transform = 'translate3d(0, ' + y.toFixed(2) + 'px, 0) rotateX(' + rx.toFixed(1) + 'deg) scale(' + sc.toFixed(3) + ')';
          }
        }
        readout.textContent = picked[0].toUpperCase() + ' ' + picked[1] + ', ' + picked[2];
      });
    `,
  },

  // 301. Country Dial-Code Input
  {
    slug: 'motion-phone-country-input',
    section: 'motion',
    group: 'forms-auth',
    titleZh: '区号国别联动输入框',
    titleEn: 'Country Dial-Code Input',
    summaryZh: '切换国别区号（+1 / +86 / +81）时同步弹性重排号码分组掩码与格式示例，输入体验清脆无抖动。',
    summaryEn: 'Country dial-code selector smoothly switching phone formatting masks across +1, +86, and +81.',
    tags: ['微交互', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'cycleSpeed', labelZh: '演示节奏', labelEn: 'Cycle Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1, unit: 'x' },
      { key: 'snapStiffness', labelZh: '切换刚度', labelEn: 'Switch Stiffness', type: 'range', defaultValue: 320, min: 180, max: 480, step: 20 },
      { key: 'accent', labelZh: '聚焦边框色', labelEn: 'Accent', type: 'color', defaultValue: '#007aff' },
    ],
    html: `
      <div class="pc-card" id="pcCard">
        <div class="pc-pills" id="pcPills">
          <div class="pc-thumb" id="pcThumb"></div>
          <button class="pc-tab active" data-i="0" type="button">US +1</button>
          <button class="pc-tab" data-i="1" type="button">CN +86</button>
          <button class="pc-tab" data-i="2" type="button">JP +81</button>
        </div>
        <div class="pc-field">
          <span class="pc-dial mono" id="pcDial">+1</span>
          <span class="pc-sep"></span>
          <div class="pc-num mono" id="pcNum">(415) 890-4210</div>
        </div>
        <div class="pc-mask mono" id="pcMask">MASK: (###) ###-#### · UNITED STATES</div>
      </div>
    `,
    css: `
      .pc-card {
        width: 404px;
        padding: 20px 22px;
        border-radius: 24px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 18px 42px rgba(0, 0, 0, 0.08);
        display: flex;
        flex-direction: column;
        gap: 14px;
      }
      [data-theme="dark"] .pc-card {
        box-shadow: 0 22px 48px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255, 255, 255, 0.07);
      }
      .pc-pills {
        position: relative;
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        padding: 3px;
        border-radius: 12px;
        background: var(--card-surface);
        border: 1px solid var(--line);
      }
      .pc-thumb {
        position: absolute;
        top: 3px;
        left: 3px;
        height: calc(100% - 6px);
        border-radius: 9px;
        background: var(--card-bg);
        box-shadow: 0 3px 10px rgba(0, 0, 0, 0.10);
        will-change: transform;
      }
      .pc-tab {
        position: relative;
        z-index: 2;
        border: 0;
        background: transparent;
        padding: 7px 0;
        font-size: 12px;
        font-weight: 700;
        color: var(--ink-2);
        cursor: pointer;
      }
      .pc-tab.active { color: var(--ink); }
      .pc-field {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 13px 16px;
        border-radius: 16px;
        background: var(--card-surface);
        border: 1.5px solid color-mix(in srgb, var(--accent) 55%, transparent);
        box-shadow: 0 0 0 4px color-mix(in srgb, var(--accent) 10%, transparent);
      }
      .pc-dial {
        font-size: 16px;
        font-weight: 800;
        color: var(--accent);
        min-width: 34px;
      }
      .pc-sep {
        width: 1px;
        height: 22px;
        background: var(--line-strong);
      }
      .pc-num {
        font-size: 18px;
        font-weight: 700;
        letter-spacing: 0.03em;
        will-change: transform, opacity;
      }
      .pc-mask {
        font-size: 10.5px;
        letter-spacing: 0.08em;
        color: var(--ink-3);
      }
    `,
    js: `
      const card = document.getElementById('pcCard');
      const pills = document.getElementById('pcPills');
      const thumb = document.getElementById('pcThumb');
      const dialEl = document.getElementById('pcDial');
      const numEl = document.getElementById('pcNum');
      const maskEl = document.getElementById('pcMask');
      const tabs = Array.from(pills.querySelectorAll('.pc-tab'));

      const regions = [
        { dial: '+1', num: '(415) 890-4210', mask: 'MASK: (###) ###-#### · UNITED STATES' },
        { dial: '+86', num: '138 0013 8000', mask: 'MASK: ### #### #### · CHINA MAINLAND' },
        { dial: '+81', num: '090-4820-1924', mask: 'MASK: ###-####-#### · JAPAN' }
      ];

      const idle = FORMA.createIdleController(card, 2400);
      const slide = new FORMA.Spring(0, { stiffness: 320, damping: 24 });
      const nudge = new FORMA.Spring(0, { stiffness: 360, damping: 20 });
      let idx = 0;
      let lastCycle = -1;

      function pick(i) {
        idx = i;
        slide.stiffness = Number(FORMA.params.snapStiffness) || 320;
        slide.set(i);
        nudge.snap(8);
        nudge.set(0);
        tabs.forEach((t, ti) => t.classList.toggle('active', ti === i));
        dialEl.textContent = regions[i].dial;
        numEl.textContent = regions[i].num;
        maskEl.textContent = regions[i].mask;
      }

      tabs.forEach((t, i) => t.addEventListener('click', () => { idle.markInput(); pick(i); }));
      pick(0);

      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        const spd = Number(FORMA.params.cycleSpeed) || 1.0;
        if (idle.idle) {
          const cyc = Math.floor((t * spd) / 1.9) % 3;
          if (cyc !== lastCycle) {
            lastCycle = cyc;
            pick(cyc);
          }
        }
        const sv = slide.step(dt);
        const ny = nudge.step(dt);
        const w = (pills.clientWidth - 6) / 3;
        thumb.style.width = w.toFixed(2) + 'px';
        thumb.style.transform = 'translate3d(' + (sv * w).toFixed(2) + 'px, 0, 0)';
        numEl.style.transform = 'translate3d(0, ' + ny.toFixed(2) + 'px, 0)';
      });
    `,
  },

  // 302. Optical Puzzle Slider Captcha
  {
    slug: 'motion-slider-captcha-bar',
    section: 'motion',
    group: 'forms-auth',
    titleZh: '光学拼图滑动校验条',
    titleEn: 'Optical Puzzle Slider Captcha',
    summaryZh: '拖拽下方滑块引导光学玻璃拼图块滑入目标虚线槽位，对准瞬间磁吸卡入并扫过 Apple-Green 校验流光。',
    summaryEn: 'Interactive optical puzzle captcha where sliding aligns the frosted tile into its target cutout with green shimmer.',
    tags: ['微交互', '弹簧动画', '卡片', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'targetPos', labelZh: '目标位置', labelEn: 'Target Slot', type: 'range', defaultValue: 0.72, min: 0.42, max: 0.85, step: 0.03 },
      { key: 'snapTolerance', labelZh: '吸附容差', labelEn: 'Snap Radius', type: 'range', defaultValue: 0.06, min: 0.03, max: 0.12, step: 0.01 },
      { key: 'accent', labelZh: '通过绿', labelEn: 'Success Color', type: 'color', defaultValue: '#34c759' },
    ],
    html: `
      <div class="sc-card" id="scCard">
        <div class="sc-scene" id="scScene">
          <div class="sc-target" id="scTarget"></div>
          <div class="sc-piece" id="scPiece"></div>
          <div class="sc-shimmer" id="scShimmer"></div>
          <div class="sc-badge mono" id="scBadge">ALIGN OPTICAL PIECE</div>
        </div>
        <div class="sc-rail" id="scRail">
          <div class="sc-fill" id="scFill"></div>
          <div class="sc-prompt" id="scPrompt">Slide to align →</div>
          <div class="sc-knob" id="scKnob">→</div>
        </div>
      </div>
    `,
    css: `
      .sc-card {
        width: 392px;
        padding: 16px;
        border-radius: 24px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 18px 42px rgba(0, 0, 0, 0.08);
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      [data-theme="dark"] .sc-card {
        box-shadow: 0 22px 48px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.08);
      }
      .sc-scene {
        position: relative;
        height: 112px;
        border-radius: 16px;
        background: radial-gradient(circle at 22% 30%, rgba(56, 189, 248, 0.32), transparent 55%),
                    radial-gradient(circle at 80% 72%, rgba(99, 102, 241, 0.28), transparent 58%),
                    var(--card-surface);
        border: 1px solid var(--line);
        overflow: hidden;
      }
      .sc-target, .sc-piece {
        position: absolute;
        top: 34px;
        width: 46px;
        height: 46px;
        border-radius: 12px;
      }
      .sc-target {
        border: 2px dashed rgba(128, 128, 140, 0.65);
        background: rgba(0, 0, 0, 0.08);
      }
      .sc-piece {
        left: 0;
        background: var(--glass-bg);
        border: 2px solid #007aff;
        backdrop-filter: blur(8px);
        -webkit-backdrop-filter: blur(8px);
        box-shadow: 0 8px 20px rgba(0, 122, 255, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.7);
        will-change: transform;
      }
      .sc-piece.ok {
        border-color: var(--accent);
        box-shadow: 0 0 22px color-mix(in srgb, var(--accent) 48%, transparent);
      }
      .sc-shimmer {
        position: absolute;
        top: 0;
        bottom: 0;
        width: 70px;
        background: linear-gradient(90deg, transparent, rgba(52, 199, 89, 0.38), transparent);
        pointer-events: none;
        will-change: transform, opacity;
      }
      .sc-badge {
        position: absolute;
        top: 9px;
        left: 11px;
        font-size: 9.5px;
        font-weight: 700;
        letter-spacing: 0.12em;
        color: var(--ink-2);
      }
      .sc-rail {
        position: relative;
        height: 42px;
        border-radius: 999px;
        background: var(--card-surface);
        border: 1px solid var(--line);
        overflow: hidden;
        cursor: ew-resize;
        touch-action: none;
      }
      .sc-fill {
        position: absolute;
        left: 0;
        top: 0;
        bottom: 0;
        width: 42px;
        background: color-mix(in srgb, #007aff 16%, transparent);
      }
      .sc-fill.ok {
        background: color-mix(in srgb, var(--accent) 22%, transparent);
      }
      .sc-prompt {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 12.5px;
        font-weight: 600;
        color: var(--ink-2);
        pointer-events: none;
      }
      .sc-knob {
        position: absolute;
        top: 3px;
        left: 3px;
        width: 34px;
        height: 34px;
        border-radius: 50%;
        background: var(--card-bg);
        border: 1px solid var(--line-strong);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.14);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 14px;
        font-weight: 700;
        color: var(--ink);
        will-change: transform;
      }
      .sc-knob.ok {
        background: var(--accent);
        border-color: transparent;
        color: #ffffff;
      }
    `,
    js: `
      const card = document.getElementById('scCard');
      const scene = document.getElementById('scScene');
      const targetEl = document.getElementById('scTarget');
      const pieceEl = document.getElementById('scPiece');
      const shimmerEl = document.getElementById('scShimmer');
      const badgeEl = document.getElementById('scBadge');
      const rail = document.getElementById('scRail');
      const fillEl = document.getElementById('scFill');
      const promptEl = document.getElementById('scPrompt');
      const knobEl = document.getElementById('scKnob');

      const idle = FORMA.createIdleController(card, 2400);
      const posSpring = new FORMA.Spring(0.04, { stiffness: 280, damping: 24 });
      let dragging = false;
      let verified = false;
      let shimmerX = -90;

      function getTarget() {
        return Number(FORMA.params.targetPos) || 0.72;
      }

      rail.addEventListener('pointerdown', (e) => {
        dragging = true;
        verified = false;
        rail.setPointerCapture(e.pointerId);
        idle.markInput();
        const r = rail.getBoundingClientRect();
        posSpring.set(FORMA.clamp((e.clientX - r.left - 18) / Math.max(1, r.width - 40), 0, 1));
      });
      rail.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const r = rail.getBoundingClientRect();
        posSpring.set(FORMA.clamp((e.clientX - r.left - 18) / Math.max(1, r.width - 40), 0, 1));
      });
      const finish = () => {
        if (!dragging) return;
        dragging = false;
        const tol = Number(FORMA.params.snapTolerance) || 0.06;
        const tgt = getTarget();
        if (Math.abs(posSpring.target - tgt) <= tol) {
          posSpring.set(tgt);
          verified = true;
          shimmerX = -80;
        } else {
          posSpring.set(0);
          verified = false;
        }
      };
      rail.addEventListener('pointerup', finish);
      rail.addEventListener('pointercancel', finish);

      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        const tgt = getTarget();

        if (idle.idle && !dragging) {
          const cyc = (t * 0.34) % 1.4;
          if (cyc < 0.75) {
            const u = FORMA.smoothstep(0.05, 0.72, cyc);
            posSpring.set(u * tgt);
            verified = u > 0.96;
          } else if (cyc < 1.2) {
            posSpring.set(tgt);
            verified = true;
          } else {
            posSpring.set(0);
            verified = false;
            shimmerX = -80;
          }
        }

        const p = FORMA.clamp(posSpring.step(dt), 0, 1);
        const maxPieceX = Math.max(1, (scene.clientWidth || 358) - 58);
        const maxKnobX = Math.max(1, (rail.clientWidth || 358) - 42);

        targetEl.style.left = (6 + tgt * maxPieceX).toFixed(2) + 'px';
        pieceEl.style.transform = 'translate3d(' + (6 + p * maxPieceX).toFixed(2) + 'px, 0, 0)';
        knobEl.style.transform = 'translate3d(' + (p * maxKnobX).toFixed(2) + 'px, 0, 0)';
        fillEl.style.width = (22 + p * maxKnobX).toFixed(2) + 'px';

        pieceEl.classList.toggle('ok', verified);
        fillEl.classList.toggle('ok', verified);
        knobEl.classList.toggle('ok', verified);
        knobEl.textContent = verified ? '✓' : '→';
        promptEl.textContent = verified ? 'Human Verified ✓' : 'Slide to align →';
        badgeEl.textContent = verified ? 'OPTICAL MATCH · PASSED' : 'ALIGN OPTICAL PIECE';
        badgeEl.style.color = verified ? 'var(--accent)' : 'var(--ink-2)';

        if (verified) {
          shimmerX = Math.min(440, shimmerX + dt * 420);
          shimmerEl.style.opacity = shimmerX < 410 ? '1' : '0';
          shimmerEl.style.transform = 'translate3d(' + shimmerX.toFixed(1) + 'px, 0, 0)';
        } else {
          shimmerEl.style.opacity = '0';
        }
      });
    `,
  },

  // 303. Magic Link Send Pill
  {
    slug: 'motion-email-magic-link',
    section: 'motion',
    group: 'forms-auth',
    titleZh: '魔法登录邮件发送钮',
    titleEn: 'Magic Link Send Pill',
    summaryZh: '邮箱快捷登录条点击发送后，SVG 纸飞机沿抛物线起飞离场，胶囊无缝形变为 Apple-Green “Check inbox ✓”。',
    summaryEn: 'Magic link email bar launching a crisp SVG paper plane along a curve and morphing into Check inbox ✓.',
    tags: ['微交互', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'flightSpeed', labelZh: '起飞速度', labelEn: 'Flight Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1, unit: 'x' },
      { key: 'emailText', labelZh: '邮箱地址', labelEn: 'Email Address', type: 'text', defaultValue: 'alex@forma.design' },
      { key: 'accent', labelZh: '发送按钮色', labelEn: 'Send Accent', type: 'color', defaultValue: '#007aff' },
    ],
    html: `
      <div class="ml-wrap" id="mlWrap">
        <div class="ml-bar" id="mlBar">
          <div class="ml-email" id="mlEmail">alex@forma.design</div>
          <button class="ml-btn" id="mlBtn" type="button">
            <svg class="ml-plane" id="mlPlane" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M22 2L11 13"/><path d="M22 2L15 22L11 13L2 9L22 2Z"/>
            </svg>
            <span class="ml-txt" id="mlTxt">Send Link</span>
          </button>
        </div>
        <div class="ml-note" id="mlNote">Passwordless sign-in · Expires in 10 min</div>
      </div>
    `,
    css: `
      .ml-wrap {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 11px;
      }
      .ml-bar {
        width: 410px;
        padding: 6px 6px 6px 18px;
        border-radius: 999px;
        background: var(--card-bg);
        border: 1px solid var(--line-strong);
        box-shadow: 0 18px 42px rgba(0, 0, 0, 0.08);
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        overflow: visible;
      }
      [data-theme="dark"] .ml-bar {
        box-shadow: 0 22px 48px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.08);
      }
      .ml-email {
        font-size: 14px;
        font-weight: 500;
        color: var(--ink);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .ml-btn {
        position: relative;
        height: 40px;
        min-width: 132px;
        padding: 0 16px;
        border-radius: 999px;
        border: 0;
        background: var(--accent);
        color: #ffffff;
        font-size: 13px;
        font-weight: 700;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 7px;
        cursor: pointer;
        box-shadow: 0 8px 20px color-mix(in srgb, var(--accent) 30%, transparent);
        transition: background 240ms ease, transform 130ms ease;
      }
      .ml-btn:active { transform: scale(0.96); }
      .ml-btn.sent {
        background: var(--apple-green);
        box-shadow: 0 8px 20px color-mix(in srgb, var(--apple-green) 32%, transparent);
      }
      .ml-plane { will-change: transform, opacity; }
      .ml-note { font-size: 11.5px; color: var(--ink-2); }
    `,
    js: `
      const wrap = document.getElementById('mlWrap');
      const emailEl = document.getElementById('mlEmail');
      const btn = document.getElementById('mlBtn');
      const plane = document.getElementById('mlPlane');
      const txt = document.getElementById('mlTxt');
      const note = document.getElementById('mlNote');

      const idle = FORMA.createIdleController(wrap, 2500);
      let phase = 0;
      let launching = false;

      function launch() {
        launching = true;
        phase = 0.01;
      }

      btn.addEventListener('click', () => { idle.markInput(); launch(); });
      FORMA.onUpdate(() => {
        emailEl.textContent = String(FORMA.params.emailText || 'alex@forma.design');
      });

      FORMA.createLoop(({ dt }) => {
        const spd = Number(FORMA.params.flightSpeed) || 1.0;
        if (idle.idle && !launching) launching = true;

        if (launching) {
          phase += dt * spd * 0.42;
          if (phase > 1.45) {
            if (idle.idle) phase = 0;
            else { launching = false; phase = 0; }
          }
        }

        if (phase < 0.14) {
          btn.classList.remove('sent');
          txt.textContent = 'Send Link';
          plane.style.opacity = '1';
          plane.style.transform = 'translate3d(0, 0, 0) rotate(0deg) scale(1)';
          note.textContent = 'Passwordless sign-in · Expires in 10 min';
        } else if (phase < 0.62) {
          const u = FORMA.smoothstep(0.14, 0.62, phase);
          const x = u * 72;
          const y = -Math.sin(u * Math.PI) * 34 - u * 18;
          const rot = -22 * u;
          btn.classList.remove('sent');
          txt.textContent = 'Sending…';
          plane.style.opacity = (1 - u).toFixed(3);
          plane.style.transform = 'translate3d(' + x.toFixed(1) + 'px, ' + y.toFixed(1) + 'px, 0) rotate(' + rot.toFixed(1) + 'deg) scale(' + (1 - u * 0.25).toFixed(2) + ')';
        } else {
          btn.classList.add('sent');
          txt.textContent = 'Check inbox ✓';
          plane.style.opacity = '0';
          plane.style.transform = 'translate3d(0, 0, 0) scale(0.1)';
          note.textContent = 'Magic link sent to ' + String(FORMA.params.emailText || 'alex@forma.design');
        }
      });
    `,
  },

  // 304. Role Permission Toggle Matrix
  {
    slug: 'motion-permission-matrix',
    section: 'motion',
    group: 'forms-auth',
    titleZh: '角色权限矩阵开关卡',
    titleEn: 'Role Permission Toggle Matrix',
    summaryZh: '角色权限开关矩阵，切换 Admin / Editor / Viewer 主开关时级联驱动子项开关以错峰弹簧动画联动。',
    summaryEn: 'Clean role permission matrix with Admin/Editor/Viewer presets cascading smoothly into child toggle switches.',
    tags: ['微交互', '弹簧动画', '卡片', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'switchStiffness', labelZh: '开关刚度', labelEn: 'Switch Stiffness', type: 'range', defaultValue: 340, min: 180, max: 520, step: 20 },
      { key: 'cycleSpeed', labelZh: '轮换节奏', labelEn: 'Cycle Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1, unit: 'x' },
      { key: 'accent', labelZh: '开启态绿', labelEn: 'Active Color', type: 'color', defaultValue: '#34c759' },
    ],
    html: `
      <div class="px-card" id="pxCard">
        <div class="px-roles" id="pxRoles">
          <button class="px-role active" data-r="0" type="button">Admin</button>
          <button class="px-role" data-r="1" type="button">Editor</button>
          <button class="px-role" data-r="2" type="button">Viewer</button>
        </div>
        <div class="px-list">
          <div class="px-row" data-p="0">
            <span>Billing & Invoices</span>
            <button class="px-sw" type="button"><i></i></button>
          </div>
          <div class="px-row" data-p="1">
            <span>Deploy Production</span>
            <button class="px-sw" type="button"><i></i></button>
          </div>
          <div class="px-row" data-p="2">
            <span>Invite Members</span>
            <button class="px-sw" type="button"><i></i></button>
          </div>
          <div class="px-row" data-p="3">
            <span>Read Analytics</span>
            <button class="px-sw" type="button"><i></i></button>
          </div>
        </div>
      </div>
    `,
    css: `
      .px-card {
        width: 382px;
        padding: 18px 20px;
        border-radius: 24px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 18px 42px rgba(0, 0, 0, 0.08);
        display: flex;
        flex-direction: column;
        gap: 14px;
      }
      [data-theme="dark"] .px-card {
        box-shadow: 0 22px 48px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255, 255, 255, 0.07);
      }
      .px-roles {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 6px;
        padding: 4px;
        border-radius: 13px;
        background: var(--card-surface);
        border: 1px solid var(--line);
      }
      .px-role {
        border: 0;
        background: transparent;
        padding: 7px 0;
        border-radius: 9px;
        font-size: 12px;
        font-weight: 700;
        color: var(--ink-2);
        cursor: pointer;
        transition: all 180ms ease;
      }
      .px-role.active {
        background: var(--card-bg);
        color: var(--ink);
        box-shadow: 0 3px 10px rgba(0, 0, 0, 0.09);
      }
      .px-list {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .px-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 13.5px;
        font-weight: 500;
        color: var(--ink);
      }
      .px-sw {
        position: relative;
        width: 44px;
        height: 26px;
        border-radius: 999px;
        border: 0;
        background: var(--line-strong);
        cursor: pointer;
        padding: 0;
        transition: background 200ms ease;
      }
      .px-sw.on { background: var(--accent); }
      .px-sw i {
        position: absolute;
        top: 3px;
        left: 3px;
        width: 20px;
        height: 20px;
        border-radius: 50%;
        background: #ffffff;
        box-shadow: 0 2px 6px rgba(0, 0, 0, 0.22);
        will-change: transform;
      }
    `,
    js: `
      const card = document.getElementById('pxCard');
      const roleBtns = Array.from(card.querySelectorAll('.px-role'));
      const swBtns = Array.from(card.querySelectorAll('.px-sw'));
      const knobs = swBtns.map((b) => b.querySelector('i'));

      const presets = [
        [true, true, true, true],
        [false, true, true, true],
        [false, false, false, true]
      ];
      const states = [true, true, true, true];
      const springs = states.map((s) => new FORMA.Spring(s ? 1 : 0, { stiffness: 340, damping: 24 }));
      const idle = FORMA.createIdleController(card, 2400);

      function syncSw(i) {
        springs[i].stiffness = Number(FORMA.params.switchStiffness) || 340;
        springs[i].set(states[i] ? 1 : 0);
        swBtns[i].classList.toggle('on', states[i]);
      }

      function applyRole(rIdx) {
        roleBtns.forEach((b, i) => b.classList.toggle('active', i === rIdx));
        presets[rIdx].forEach((val, i) => {
          states[i] = val;
          syncSw(i);
        });
      }

      roleBtns.forEach((b, i) => b.addEventListener('click', () => { idle.markInput(); applyRole(i); }));
      swBtns.forEach((b, i) => b.addEventListener('click', () => {
        idle.markInput();
        states[i] = !states[i];
        syncSw(i);
      }));

      applyRole(0);

      let lastCycle = 0;
      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        const spd = Number(FORMA.params.cycleSpeed) || 1.0;
        if (idle.idle) {
          const cyc = Math.floor(((t + 1.45) * spd) / 1.9) % 3;
          if (cyc !== lastCycle) {
            lastCycle = cyc;
            applyRole(cyc);
          }
        }
        for (let i = 0; i < 4; i++) {
          const v = FORMA.clamp(springs[i].step(dt), 0, 1);
          knobs[i].style.transform = 'translate3d(' + (v * 18).toFixed(2) + 'px, 0, 0)';
        }
      });
    `,
  },

  // 305. Velocity Ink Signature Pad
  {
    slug: 'motion-signature-pad-box',
    section: 'motion',
    group: 'forms-auth',
    titleZh: '压感电子签名书写板',
    titleEn: 'Velocity Ink Signature Pad',
    summaryZh: '速度压感电子签名画板，依据运笔速率实时调制墨水粗细，支持真实手写绘制、自动书法演示与一键清屏。',
    summaryEn: 'Variable-width velocity ink signature canvas supporting real pointer drawing, calligraphic demo loop, and Clear.',
    tags: ['微交互', '卡片', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'inkWidth', labelZh: '基础笔宽', labelEn: 'Base Ink Width', type: 'range', defaultValue: 3.4, min: 1.8, max: 6.0, step: 0.2, unit: 'px' },
      { key: 'demoSpeed', labelZh: '书写速度', labelEn: 'Demo Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1, unit: 'x' },
      { key: 'accent', labelZh: '墨水色调', labelEn: 'Ink Color', type: 'color', defaultValue: '#111111' },
    ],
    html: `
      <div class="sp-card" id="spCard">
        <div class="sp-head">
          <span class="sp-title">Sign Agreement</span>
          <button class="sp-clear" id="spClear" type="button">Clear</button>
        </div>
        <div class="sp-pad">
          <canvas class="sp-canvas" id="spCanvas" width="368" height="148"></canvas>
          <div class="sp-baseline"></div>
          <span class="sp-x mono">×</span>
        </div>
        <div class="sp-foot">
          <span class="sp-hint">Draw with mouse or touch</span>
          <span class="sp-status mono" id="spStatus">SIGNED ✓</span>
        </div>
      </div>
    `,
    css: `
      .sp-card {
        width: 408px;
        padding: 16px 20px;
        border-radius: 24px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 18px 42px rgba(0, 0, 0, 0.08);
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      [data-theme="dark"] .sp-card {
        box-shadow: 0 22px 48px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.08);
      }
      .sp-head, .sp-foot {
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .sp-title { font-size: 14px; font-weight: 700; }
      .sp-clear {
        border: 1px solid var(--line);
        background: var(--card-surface);
        color: var(--ink-2);
        padding: 4px 11px;
        border-radius: 999px;
        font-size: 11.5px;
        font-weight: 600;
        cursor: pointer;
      }
      .sp-pad {
        position: relative;
        height: 148px;
        border-radius: 16px;
        background: var(--card-surface);
        border: 1px dashed var(--line-strong);
        overflow: hidden;
        cursor: crosshair;
        touch-action: none;
      }
      .sp-canvas { width: 100%; height: 100%; display: block; }
      .sp-baseline {
        position: absolute;
        left: 20px;
        right: 20px;
        bottom: 32px;
        height: 1px;
        background: var(--line-strong);
        pointer-events: none;
      }
      .sp-x {
        position: absolute;
        left: 20px;
        bottom: 34px;
        font-size: 14px;
        color: var(--ink-3);
        pointer-events: none;
      }
      .sp-hint { font-size: 11.5px; color: var(--ink-2); }
      .sp-status { font-size: 10.5px; font-weight: 700; color: var(--apple-green); }
    `,
    js: `
      const card = document.getElementById('spCard');
      const canvas = document.getElementById('spCanvas');
      const ctx = canvas.getContext('2d');
      const clearBtn = document.getElementById('spClear');
      const statusEl = document.getElementById('spStatus');

      const W = 368, H = 148;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.scale(dpr, dpr);

      // Smooth calligraphic demo path
      const demoPts = [];
      for (let i = 0; i <= 110; i++) {
        const u = i / 110;
        let x, y;
        if (u < 0.25) {
          const p = u / 0.25;
          x = 46 + p * 44;
          y = 108 - Math.sin(p * Math.PI) * 58 - p * 12;
        } else if (u < 0.65) {
          const p = (u - 0.25) / 0.4;
          x = 90 + p * 136 + Math.sin(p * Math.PI * 3.5) * 14;
          y = 92 + Math.sin(p * Math.PI * 5) * 24 - p * 6;
        } else {
          const p = (u - 0.65) / 0.35;
          x = 226 + p * 98;
          y = 96 - Math.sin(p * Math.PI) * 16 + p * 6;
        }
        demoPts.push({ x, y });
      }

      const idle = FORMA.createIdleController(card, 3200);
      let userStrokes = [];
      let currentStroke = null;
      let userMode = false;
      let demoPhase = 0;

      function inkStrokeColor() {
        const paramCol = String(FORMA.params.accent || '#111111');
        if (FORMA.theme === 'dark' && paramCol.toLowerCase() === '#111111') return '#f5f5f7';
        return paramCol;
      }

      function drawSegmentList(pts, count, baseW, color) {
        if (pts.length < 2) return;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.strokeStyle = color;
        const limit = Math.min(count, pts.length);
        for (let i = 1; i < limit; i++) {
          const a = pts[i - 1];
          const b = pts[i];
          const dist = Math.hypot(b.x - a.x, b.y - a.y);
          const w = FORMA.clamp(baseW * (1.35 - dist * 0.045), baseW * 0.42, baseW * 1.45);
          ctx.lineWidth = w;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      canvas.addEventListener('pointerdown', (e) => {
        userMode = true;
        idle.markInput();
        canvas.setPointerCapture(e.pointerId);
        const r = canvas.getBoundingClientRect();
        currentStroke = [{ x: (e.clientX - r.left) * (W / (r.width || W)), y: (e.clientY - r.top) * (H / (r.height || H)) }];
        userStrokes.push(currentStroke);
        statusEl.textContent = 'SIGNING…';
      });
      canvas.addEventListener('pointermove', (e) => {
        if (!currentStroke) return;
        const r = canvas.getBoundingClientRect();
        currentStroke.push({ x: (e.clientX - r.left) * (W / (r.width || W)), y: (e.clientY - r.top) * (H / (r.height || H)) });
      });
      const endStroke = () => {
        if (!currentStroke) return;
        currentStroke = null;
        statusEl.textContent = 'SIGNED ✓';
      };
      canvas.addEventListener('pointerup', endStroke);
      canvas.addEventListener('pointercancel', endStroke);

      clearBtn.addEventListener('click', () => {
        idle.markInput();
        userMode = true;
        userStrokes = [];
        statusEl.textContent = 'READY TO SIGN';
      });

      FORMA.createLoop(({ dt }) => {
        const baseW = Number(FORMA.params.inkWidth) || 3.4;
        const spd = Number(FORMA.params.demoSpeed) || 1.0;
        const col = inkStrokeColor();

        ctx.clearRect(0, 0, W, H);
        if (idle.idle && !currentStroke) {
          userMode = false;
          demoPhase += dt * spd * 0.45;
          if (demoPhase > 1.45) demoPhase = 0;
          const cnt = Math.floor(FORMA.clamp(demoPhase / 0.85, 0, 1) * demoPts.length);
          drawSegmentList(demoPts, cnt, baseW, col);
          statusEl.textContent = demoPhase > 0.85 ? 'SIGNED ✓' : 'WRITING…';
        } else if (userMode) {
          for (let s = 0; s < userStrokes.length; s++) {
            drawSegmentList(userStrokes[s], userStrokes[s].length, baseW, col);
          }
        } else {
          drawSegmentList(demoPts, demoPts.length, baseW, col);
        }
      });
    `,
  },

  // 306. 4-Dot PIN Unlock Bar
  {
    slug: 'motion-pin-lock-dots',
    section: 'motion',
    group: 'forms-auth',
    titleZh: '四位密码圆点解锁条',
    titleEn: '4-Dot PIN Unlock Bar',
    summaryZh: '暗黑安全四位密码点阵，键入时圆点逐颗弹性跃出，支持错误弹性左右抖动与解锁成功时的绿光横扫。',
    summaryEn: 'Dark 4-dot PIN security bar popping tactile dots on entry, showcasing elastic error shake or Apple-green unlock sweep.',
    tags: ['微交互', '暗黑质感', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'cycleSpeed', labelZh: '演示节奏', labelEn: 'Cycle Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1, unit: 'x' },
      { key: 'shakeAmp', labelZh: '报错振幅', labelEn: 'Error Shake', type: 'range', defaultValue: 14, min: 6, max: 24, step: 2, unit: 'px' },
      { key: 'accent', labelZh: '解锁绿', labelEn: 'Unlock Color', type: 'color', defaultValue: '#30d158' },
    ],
    html: `
      <div class="pl-card" id="plCard">
        <div class="pl-lock mono" id="plStatus">ENTER PASSCODE</div>
        <div class="pl-dots" id="plDots">
          <span class="pl-dot"></span>
          <span class="pl-dot"></span>
          <span class="pl-dot"></span>
          <span class="pl-dot"></span>
        </div>
        <div class="pl-actions">
          <button class="pl-btn" id="plWrong" type="button">Wrong PIN</button>
          <button class="pl-btn pl-ok" id="plUnlock" type="button">Unlock ✓</button>
        </div>
      </div>
    `,
    css: `
      .pl-card {
        width: 344px;
        padding: 24px 22px 20px;
        border-radius: 26px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 24px 52px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.08);
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 18px;
      }
      .pl-lock {
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.14em;
        color: var(--ink-2);
      }
      .pl-dots {
        display: flex;
        gap: 18px;
        padding: 8px 16px;
        will-change: transform;
      }
      .pl-dot {
        width: 18px;
        height: 18px;
        border-radius: 50%;
        border: 2px solid var(--line-strong);
        background: transparent;
        will-change: transform;
        transition: background 160ms ease, border-color 160ms ease, box-shadow 180ms ease;
      }
      .pl-dot.filled {
        background: var(--ink);
        border-color: var(--ink);
      }
      .pl-dot.err {
        background: #ff453a;
        border-color: #ff453a;
        box-shadow: 0 0 14px rgba(255, 69, 58, 0.55);
      }
      .pl-dot.ok {
        background: var(--accent);
        border-color: var(--accent);
        box-shadow: 0 0 16px color-mix(in srgb, var(--accent) 60%, transparent);
      }
      .pl-actions {
        display: flex;
        gap: 10px;
      }
      .pl-btn {
        border: 1px solid var(--line-strong);
        background: var(--card-surface);
        color: var(--ink);
        padding: 7px 14px;
        border-radius: 999px;
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
        transition: transform 120ms ease;
      }
      .pl-btn:active { transform: scale(0.95); }
      .pl-ok {
        border-color: color-mix(in srgb, var(--accent) 50%, transparent);
        color: var(--accent);
      }
    `,
    js: `
      const card = document.getElementById('plCard');
      const dotsWrap = document.getElementById('plDots');
      const statusEl = document.getElementById('plStatus');
      const wrongBtn = document.getElementById('plWrong');
      const unlockBtn = document.getElementById('plUnlock');
      const dots = Array.from(dotsWrap.querySelectorAll('.pl-dot'));

      const idle = FORMA.createIdleController(card, 2600);
      const dotSprings = dots.map(() => new FORMA.Spring(1, { stiffness: 420, damping: 16 }));
      const shakeSpring = new FORMA.Spring(0, { stiffness: 620, damping: 13 });

      let mode = 'idle'; // 'err' | 'ok'
      let stepTimer = 0;
      let demoToggle = 0;
      let triggeredResult = false;
      let prevFilled = 0;

      function clearDots() {
        dots.forEach((d) => { d.className = 'pl-dot'; });
      }

      function runSequence(kind) {
        mode = kind;
        stepTimer = 0;
        prevFilled = 0;
        triggeredResult = false;
        clearDots();
        statusEl.textContent = 'ENTER PASSCODE';
        statusEl.style.color = 'var(--ink-2)';
      }

      wrongBtn.addEventListener('click', () => { idle.markInput(); runSequence('err'); });
      unlockBtn.addEventListener('click', () => { idle.markInput(); runSequence('ok'); });

      runSequence('ok');

      FORMA.createLoop(({ dt }) => {
        const spd = Number(FORMA.params.cycleSpeed) || 1.0;
        const amp = Number(FORMA.params.shakeAmp) || 14;
        stepTimer += dt * spd;

        const filledCount = Math.min(4, Math.floor(stepTimer / 0.24));
        if (filledCount > prevFilled) {
          for (let i = prevFilled; i < filledCount; i++) {
            dots[i].classList.add('filled');
            dotSprings[i].snap(0.6);
            dotSprings[i].set(1);
            dotSprings[i].impulse(5.5);
          }
          prevFilled = filledCount;
        }

        if (stepTimer >= 1.15 && !triggeredResult) {
          triggeredResult = true;
          if (mode === 'err') {
            dots.forEach((d) => { d.className = 'pl-dot err'; });
            shakeSpring.impulse(amp * 22);
            statusEl.textContent = 'INCORRECT PIN · TRY AGAIN';
            statusEl.style.color = '#ff453a';
          } else {
            dots.forEach((d, i) => {
              d.className = 'pl-dot ok';
              dotSprings[i].impulse(4.2 + i * 0.7);
            });
            statusEl.textContent = 'VAULT UNLOCKED ✓';
            statusEl.style.color = 'var(--accent)';
          }
        }

        if (stepTimer >= 2.35 && idle.idle) {
          demoToggle = 1 - demoToggle;
          runSequence(demoToggle === 0 ? 'ok' : 'err');
        }

        const sx = shakeSpring.step(dt);
        dotsWrap.style.transform = 'translate3d(' + sx.toFixed(2) + 'px, 0, 0)';
        for (let i = 0; i < 4; i++) {
          dots[i].style.transform = 'scale(' + dotSprings[i].step(dt).toFixed(3) + ')';
        }
      });
    `,
  },

  // 307. Elastic Floating Label Input
  {
    slug: 'motion-floating-label-input',
    section: 'motion',
    group: 'forms-auth',
    titleZh: '浮动标签弹性输入框',
    titleEn: 'Elastic Floating Label Input',
    summaryZh: '极简浮动标签输入框，聚焦瞬间占位文字沿阻尼弹簧顺滑缩小上浮至顶部边框，并点亮微光焦点描边。',
    summaryEn: 'Crisp Apple-gallery input whose placeholder label glides and shrinks cleanly onto the top hairline border on focus.',
    tags: ['微交互', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'floatStiffness', labelZh: '上浮刚度', labelEn: 'Float Stiffness', type: 'range', defaultValue: 300, min: 160, max: 480, step: 20 },
      { key: 'labelText', labelZh: '标签文案', labelEn: 'Label Text', type: 'text', defaultValue: 'Workspace Domain' },
      { key: 'accent', labelZh: '聚焦高亮', labelEn: 'Focus Accent', type: 'color', defaultValue: '#007aff' },
    ],
    html: `
      <div class="fl-wrap" id="flWrap">
        <div class="fl-box" id="flBox">
          <label class="fl-label" id="flLabel" for="flInput">Workspace Domain</label>
          <input class="fl-input" id="flInput" type="text" value="" autocomplete="off" />
          <span class="fl-suffix mono">.forma.app</span>
        </div>
        <div class="fl-hint" id="flHint">Click input to toggle or type custom value</div>
      </div>
    `,
    css: `
      .fl-wrap {
        width: 392px;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .fl-box {
        position: relative;
        height: 58px;
        border-radius: 16px;
        background: var(--card-bg);
        border: 1.5px solid var(--line-strong);
        box-shadow: 0 14px 34px rgba(0, 0, 0, 0.06);
        display: flex;
        align-items: center;
        padding: 0 16px;
        transition: border-color 180ms ease, box-shadow 180ms ease;
      }
      .fl-box.focused {
        border-color: var(--accent);
        box-shadow: 0 0 0 4px color-mix(in srgb, var(--accent) 14%, transparent), 0 14px 34px rgba(0, 0, 0, 0.06);
      }
      .fl-label {
        position: absolute;
        left: 14px;
        top: 50%;
        padding: 0 5px;
        border-radius: 4px;
        background: var(--card-bg);
        font-size: 15px;
        font-weight: 500;
        color: var(--ink-2);
        pointer-events: none;
        transform-origin: left center;
        will-change: transform;
      }
      .fl-box.focused .fl-label { color: var(--accent); font-weight: 600; }
      .fl-input {
        flex: 1;
        border: 0;
        background: transparent;
        color: var(--ink);
        font-size: 15.5px;
        font-weight: 600;
        outline: none;
        user-select: text;
        -webkit-user-select: text;
      }
      .fl-suffix {
        font-size: 12.5px;
        color: var(--ink-3);
      }
      .fl-hint {
        padding-left: 6px;
        font-size: 11.5px;
        color: var(--ink-2);
      }
    `,
    js: `
      const wrap = document.getElementById('flWrap');
      const box = document.getElementById('flBox');
      const label = document.getElementById('flLabel');
      const input = document.getElementById('flInput');

      const idle = FORMA.createIdleController(wrap, 2800);
      const floatSpring = new FORMA.Spring(0, { stiffness: 300, damping: 24 });
      let focused = false;

      function updateFloat() {
        const up = focused || input.value.length > 0;
        floatSpring.stiffness = Number(FORMA.params.floatStiffness) || 300;
        floatSpring.set(up ? 1 : 0);
        box.classList.toggle('focused', focused);
      }

      input.addEventListener('focus', () => { idle.markInput(); focused = true; updateFloat(); });
      input.addEventListener('blur', () => { focused = false; updateFloat(); });
      input.addEventListener('input', () => { idle.markInput(); updateFloat(); });

      FORMA.onUpdate(() => {
        label.textContent = String(FORMA.params.labelText || 'Workspace Domain');
      });

      const demoWord = 'studio-lab';
      let lastCycle = -1;
      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        if (idle.idle && document.activeElement !== input) {
          const phase = (t * 0.42) % 2;
          if (phase < 1.25) {
            focused = true;
            const chars = Math.floor(FORMA.clamp((phase - 0.22) / 0.72, 0, 1) * demoWord.length);
            input.value = demoWord.slice(0, chars);
          } else {
            focused = false;
            input.value = '';
          }
          const cyc = Math.floor(phase * 10);
          if (cyc !== lastCycle) {
            lastCycle = cyc;
            updateFloat();
          }
        }
        const f = FORMA.clamp(floatSpring.step(dt), 0, 1.15);
        const ty = -50 - f * 156;
        const sc = 1 - f * 0.22;
        label.style.transform = 'translate3d(0, ' + ty.toFixed(1) + '%, 0) scale(' + sc.toFixed(3) + ')';
      });
    `,
  },

  // 308. Passkey Biometric Pulse Card
  {
    slug: 'motion-passkey-pulse-card',
    section: 'motion',
    group: 'forms-auth',
    titleZh: '通行密钥生物验证卡',
    titleEn: 'Passkey Biometric Pulse Card',
    summaryZh: '暗黑硬件级 Passkey 安全验证卡，辐射蓝宝石同心认证脉冲波并在校验完成后点亮已认证状态。',
    summaryEn: 'Dark hardware passkey card radiating concentric sapphire verification waves into an Apple-green Verified state.',
    tags: ['微交互', '暗黑质感', '弹簧动画', '卡片'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'pulseSpeed', labelZh: '波纹速度', labelEn: 'Wave Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1, unit: 'x' },
      { key: 'waveDensity', labelZh: '脉冲波数', labelEn: 'Wave Rings', type: 'range', defaultValue: 3, min: 2, max: 5, step: 1 },
      { key: 'accent', labelZh: '蓝宝石脉冲', labelEn: 'Pulse Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="pk-card" id="pkCard">
        <div class="pk-left">
          <div class="pk-kicker mono">FIDO2 · PASSKEY</div>
          <div class="pk-device">MacBook Pro · Touch ID</div>
          <div class="pk-pill mono" id="pkPill">AWAITING TOUCH…</div>
        </div>
        <div class="pk-radar">
          <canvas class="pk-canvas" id="pkCanvas" width="124" height="124"></canvas>
          <div class="pk-key" id="pkKey">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="8" cy="14" r="4"/>
              <path d="M11.2 11.2L19 3.4M16.5 6l2.5 2.5M14 8.5l2 2"/>
            </svg>
          </div>
        </div>
      </div>
    `,
    css: `
      .pk-card {
        width: 404px;
        padding: 18px 22px;
        border-radius: 26px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 24px 54px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.08);
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 14px;
        cursor: pointer;
      }
      .pk-kicker { font-size: 10px; letter-spacing: 0.14em; color: var(--ink-3); }
      .pk-device { margin-top: 5px; font-size: 16.5px; font-weight: 700; letter-spacing: -0.02em; }
      .pk-pill {
        display: inline-block;
        margin-top: 12px;
        padding: 5px 11px;
        border-radius: 999px;
        font-size: 10.5px;
        font-weight: 700;
        background: color-mix(in srgb, var(--accent) 16%, transparent);
        color: var(--accent);
        transition: all 220ms ease;
      }
      .pk-pill.ok {
        background: rgba(48, 209, 88, 0.18);
        color: #30d158;
      }
      .pk-radar {
        position: relative;
        width: 124px;
        height: 124px;
        flex-shrink: 0;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .pk-canvas { position: absolute; inset: 0; width: 124px; height: 124px; }
      .pk-key {
        position: relative;
        z-index: 2;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: var(--card-surface);
        border: 1.5px solid color-mix(in srgb, var(--accent) 60%, transparent);
        color: var(--accent);
        display: flex;
        align-items: center;
        justify-content: center;
        will-change: transform;
        transition: all 220ms ease;
      }
      .pk-key.ok {
        background: #30d158;
        border-color: transparent;
        color: #ffffff;
        box-shadow: 0 0 24px rgba(48, 209, 88, 0.55);
      }
    `,
    js: `
      const card = document.getElementById('pkCard');
      const pill = document.getElementById('pkPill');
      const keyEl = document.getElementById('pkKey');
      const canvas = document.getElementById('pkCanvas');
      const ctx = canvas.getContext('2d');

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = 124 * dpr;
      canvas.height = 124 * dpr;
      ctx.scale(dpr, dpr);

      const idle = FORMA.createIdleController(card, 2400);
      const pop = new FORMA.Spring(1, { stiffness: 360, damping: 16 });
      let phase = 0;

      card.addEventListener('click', () => {
        idle.markInput();
        phase = 0;
        pop.impulse(-2.4);
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        const spd = Number(FORMA.params.pulseSpeed) || 1.0;
        const count = Math.max(2, Math.round(Number(FORMA.params.waveDensity) || 3));
        const accent = String(FORMA.params.accent || '#38bdf8');

        phase += dt * spd * 0.34;
        if (phase > 1.35 && idle.idle) phase = 0;

        const verified = phase >= 0.78;
        keyEl.classList.toggle('ok', verified);
        pill.classList.toggle('ok', verified);
        pill.textContent = verified ? 'VERIFIED PASSKEY ✓' : 'AWAITING TOUCH…';

        const sc = pop.step(dt);
        keyEl.style.transform = 'scale(' + sc.toFixed(3) + ')';

        ctx.clearRect(0, 0, 124, 124);
        const col = verified ? '#30d158' : accent;
        for (let i = 0; i < count; i++) {
          const p = (t * 0.55 * spd + i / count) % 1;
          const r = 24 + p * 36;
          ctx.beginPath();
          ctx.arc(62, 62, r, 0, Math.PI * 2);
          ctx.strokeStyle = col;
          ctx.globalAlpha = (1 - p) * (verified ? 0.45 : 0.6);
          ctx.lineWidth = 1.8 * (1 - p * 0.5);
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
      });
    `,
  },

  // 309. Smart Grouped Card Input
  {
    slug: 'motion-credit-input-bar',
    section: 'motion',
    group: 'forms-auth',
    titleZh: '银行卡号智能分组输入',
    titleEn: 'Smart Grouped Card Input',
    summaryZh: '银行卡号输入框自动按 4 位分组并插入间隔符，根据首位数即时识别并弹入 VISA / MC / AMEX 卡组织徽章。',
    summaryEn: 'Auto-grouping payment card input formatting 4-digit clusters and dynamically revealing the detected card brand mark.',
    tags: ['微交互', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'cycleSpeed', labelZh: '演示节奏', labelEn: 'Cycle Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1, unit: 'x' },
      { key: 'popStiffness', labelZh: '徽章弹性', labelEn: 'Badge Bounce', type: 'range', defaultValue: 360, min: 200, max: 520, step: 20 },
      { key: 'accent', labelZh: '聚焦边框色', labelEn: 'Focus Accent', type: 'color', defaultValue: '#007aff' },
    ],
    html: `
      <div class="ci-card" id="ciCard">
        <div class="ci-head">
          <span class="ci-label">Card Number</span>
          <span class="ci-valid mono" id="ciValid">LUHN VALID ✓</span>
        </div>
        <div class="ci-bar">
          <div class="ci-brand mono" id="ciBrand">VISA</div>
          <input class="ci-input mono" id="ciInput" type="text" maxlength="25" value="4242 · 4242 · 4242 · 4242" autocomplete="off" />
        </div>
        <div class="ci-presets">
          <button class="ci-p" data-n="4242424242424242" type="button">Visa</button>
          <button class="ci-p" data-n="5355820144129012" type="button">Mastercard</button>
          <button class="ci-p" data-n="378282246310005" type="button">Amex</button>
        </div>
      </div>
    `,
    css: `
      .ci-card {
        width: 422px;
        padding: 18px 20px;
        border-radius: 24px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 18px 42px rgba(0, 0, 0, 0.08);
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      [data-theme="dark"] .ci-card {
        box-shadow: 0 22px 48px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.08);
      }
      .ci-head {
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      .ci-label { font-size: 14px; font-weight: 700; }
      .ci-valid { font-size: 10.5px; font-weight: 700; color: var(--apple-green); }
      .ci-bar {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 10px 12px;
        border-radius: 15px;
        background: var(--card-surface);
        border: 1.5px solid color-mix(in srgb, var(--accent) 52%, transparent);
      }
      .ci-brand {
        min-width: 52px;
        padding: 5px 8px;
        border-radius: 8px;
        text-align: center;
        font-size: 11px;
        font-weight: 800;
        color: #ffffff;
        background: #1a1f71;
        will-change: transform;
      }
      .ci-input {
        flex: 1;
        border: 0;
        background: transparent;
        color: var(--ink);
        font-size: 15px;
        font-weight: 700;
        letter-spacing: 0.03em;
        outline: none;
        user-select: text;
        -webkit-user-select: text;
      }
      .ci-presets {
        display: flex;
        gap: 8px;
      }
      .ci-p {
        border: 1px solid var(--line);
        background: var(--card-surface);
        color: var(--ink-2);
        padding: 5px 11px;
        border-radius: 999px;
        font-size: 11.5px;
        font-weight: 600;
        cursor: pointer;
      }
    `,
    js: `
      const card = document.getElementById('ciCard');
      const brandEl = document.getElementById('ciBrand');
      const input = document.getElementById('ciInput');
      const validEl = document.getElementById('ciValid');
      const presets = Array.from(card.querySelectorAll('.ci-p'));

      const idle = FORMA.createIdleController(card, 3000);
      const badgePop = new FORMA.Spring(1, { stiffness: 360, damping: 16 });
      let lastBrand = 'VISA';

      function formatDigits(raw) {
        const d = raw.replace(/[^0-9]/g, '').slice(0, 16);
        let brand = 'CARD', bg = '#6e6e73';
        if (d.startsWith('4')) { brand = 'VISA'; bg = '#1a1f71'; }
        else if (d.startsWith('5')) { brand = 'MC'; bg = '#eb001b'; }
        else if (d.startsWith('3')) { brand = 'AMEX'; bg = '#006fcf'; }

        let grouped;
        if (brand === 'AMEX') {
          grouped = [d.slice(0, 4), d.slice(4, 10), d.slice(10, 15)].filter(Boolean).join(' · ');
        } else {
          grouped = (d.match(/.{1,4}/g) || []).join(' · ');
        }

        if (brand !== lastBrand) {
          lastBrand = brand;
          badgePop.stiffness = Number(FORMA.params.popStiffness) || 360;
          badgePop.snap(0.72);
          badgePop.set(1);
          badgePop.impulse(4.4);
        }
        brandEl.textContent = brand;
        brandEl.style.background = bg;
        input.value = grouped;
        const ok = (brand === 'AMEX' ? d.length === 15 : d.length === 16);
        validEl.textContent = ok ? 'LUHN VALID ✓' : (d.length + ' DIGITS');
        validEl.style.color = ok ? 'var(--apple-green)' : 'var(--ink-3)';
      }

      input.addEventListener('input', () => { idle.markInput(); formatDigits(input.value); });
      presets.forEach((p) => p.addEventListener('click', () => {
        idle.markInput();
        formatDigits(p.getAttribute('data-n') || '');
      }));

      const demoNums = ['4242424242424242', '5355820144129012', '378282246310005'];
      formatDigits(demoNums[0]);
      let lastDemo = 0;
      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        const spd = Number(FORMA.params.cycleSpeed) || 1.0;
        if (idle.idle && document.activeElement !== input) {
          const idx = Math.floor(((t + 1.65) * spd) / 2.1) % demoNums.length;
          if (idx !== lastDemo) {
            lastDemo = idx;
            formatDigits(demoNums[idx]);
          }
        }
        brandEl.style.transform = 'scale(' + badgePop.step(dt).toFixed(3) + ')';
      });
    `,
  },

  // 310. TOTP 30s Countdown Pill
  {
    slug: 'motion-twofa-timer-pill',
    section: 'motion',
    group: 'forms-auth',
    titleZh: '动态令牌倒计时验证码',
    titleEn: 'TOTP 30s Countdown Pill',
    summaryZh: '6 位动态安全令牌与 30 秒环形倒计时表盘同步衰减，归零瞬间平滑滚换新验证码并支持一键复制。',
    summaryEn: '6-digit TOTP authenticator pill paired with a smoothly draining radial 30s ring and rolling code refresh.',
    tags: ['微交互', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'cycleSeconds', labelZh: '演示周期', labelEn: 'Demo Period', type: 'range', defaultValue: 8, min: 4, max: 30, step: 2, unit: 's' },
      { key: 'warnRatio', labelZh: '预警占比', labelEn: 'Warn Ratio', type: 'range', defaultValue: 0.28, min: 0.15, max: 0.45, step: 0.05 },
      { key: 'accent', labelZh: '令牌主色', labelEn: 'Ring Color', type: 'color', defaultValue: '#007aff' },
    ],
    html: `
      <div class="tf-pill" id="tfPill">
        <div class="tf-ring-box">
          <svg viewBox="0 0 44 44" width="44" height="44">
            <circle cx="22" cy="22" r="18" fill="none" stroke="var(--line-strong)" stroke-width="3.2"/>
            <circle id="tfArc" cx="22" cy="22" r="18" fill="none" stroke="var(--accent)" stroke-width="3.4" stroke-linecap="round" stroke-dasharray="113.1" stroke-dashoffset="0" transform="rotate(-90 22 22)"/>
          </svg>
          <span class="tf-sec mono" id="tfSec">28</span>
        </div>
        <div class="tf-mid">
          <div class="tf-kicker mono">FORMA AUTHENTICATOR</div>
          <div class="tf-code mono" id="tfCode">482 910</div>
        </div>
        <button class="tf-copy" id="tfCopy" type="button">Copy</button>
      </div>
    `,
    css: `
      .tf-pill {
        width: 392px;
        padding: 14px 18px;
        border-radius: 999px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 18px 42px rgba(0, 0, 0, 0.08);
        display: flex;
        align-items: center;
        gap: 15px;
      }
      [data-theme="dark"] .tf-pill {
        box-shadow: 0 22px 48px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.08);
      }
      .tf-ring-box {
        position: relative;
        width: 44px;
        height: 44px;
        flex-shrink: 0;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .tf-sec {
        position: absolute;
        font-size: 11.5px;
        font-weight: 800;
        color: var(--ink);
      }
      .tf-mid { flex: 1; }
      .tf-kicker { font-size: 9.5px; letter-spacing: 0.12em; color: var(--ink-3); font-weight: 700; }
      .tf-code {
        margin-top: 2px;
        font-size: 25px;
        font-weight: 800;
        letter-spacing: 0.08em;
        will-change: transform;
      }
      .tf-copy {
        border: 1px solid var(--line);
        background: var(--card-surface);
        color: var(--ink);
        padding: 8px 15px;
        border-radius: 999px;
        font-size: 12px;
        font-weight: 700;
        cursor: pointer;
        transition: transform 130ms ease, background 180ms ease, color 180ms ease;
      }
      .tf-copy:active { transform: scale(0.95); }
      .tf-copy.ok { background: var(--apple-green); color: #fff; border-color: transparent; }
    `,
    js: `
      const pill = document.getElementById('tfPill');
      const arc = document.getElementById('tfArc');
      const secEl = document.getElementById('tfSec');
      const codeEl = document.getElementById('tfCode');
      const copyBtn = document.getElementById('tfCopy');

      const codes = ['482 910', '731 049', '905 284', '164 827', '590 318'];
      let codeIdx = 0;
      let timer = 0;
      const pop = new FORMA.Spring(1, { stiffness: 360, damping: 18 });

      function nextCode() {
        codeIdx = (codeIdx + 1) % codes.length;
        codeEl.textContent = codes[codeIdx];
        pop.snap(0.86);
        pop.set(1);
        pop.impulse(3.2);
      }

      copyBtn.addEventListener('click', () => {
        copyBtn.textContent = 'Copied ✓';
        copyBtn.classList.add('ok');
        setTimeout(() => {
          copyBtn.textContent = 'Copy';
          copyBtn.classList.remove('ok');
        }, 1000);
      });
      pill.addEventListener('click', (e) => {
        if (e.target !== copyBtn) {
          timer = 0;
          nextCode();
        }
      });

      FORMA.createLoop(({ dt }) => {
        const period = Math.max(4, Number(FORMA.params.cycleSeconds) || 8);
        const warn = Number(FORMA.params.warnRatio) || 0.28;
        const accent = String(FORMA.params.accent || '#007aff');

        timer += dt;
        if (timer >= period) {
          timer = timer % period;
          nextCode();
        }

        const remRatio = 1 - timer / period;
        const displaySec = Math.max(1, Math.ceil(remRatio * 30));
        secEl.textContent = String(displaySec);
        arc.style.strokeDashoffset = (113.1 * (1 - remRatio)).toFixed(2);
        arc.setAttribute('stroke', remRatio < warn ? '#ff9500' : accent);
        codeEl.style.transform = 'scale(' + pop.step(dt).toFixed(3) + ')';
      });
    `,
  },

  // 311. Optical Iris Password Peeker
  {
    slug: 'motion-password-peeker',
    section: 'motion',
    group: 'forms-auth',
    titleZh: '光学虹膜密码视窗',
    titleEn: 'Optical Iris Password Peeker',
    summaryZh: '暗黑密码框右侧虹膜开关触发横向光学扫描光束，随着光束扫过逐字揭开掩码圆点显露真实密码。',
    summaryEn: 'Dark password field whose eye toggle sweeps a horizontal optical reveal beam progressively across masked bullets.',
    tags: ['微交互', '暗黑质感', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    params: [
      { key: 'beamStiffness', labelZh: '光束刚度', labelEn: 'Beam Stiffness', type: 'range', defaultValue: 170, min: 90, max: 320, step: 15 },
      { key: 'secretText', labelZh: '演示密码', labelEn: 'Secret Text', type: 'text', defaultValue: 'Forma#2026!' },
      { key: 'accent', labelZh: '光学扫描色', labelEn: 'Beam Color', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `
      <div class="pp-card" id="ppCard">
        <div class="pp-kicker mono">OPTICAL PASSWORD VAULT</div>
        <div class="pp-field">
          <div class="pp-window mono" id="ppWindow">
            <div class="pp-layer pp-mask" id="ppMask">•••••••••••</div>
            <div class="pp-layer pp-plain" id="ppPlain">Forma#2026!</div>
            <div class="pp-beam" id="ppBeam"></div>
          </div>
          <button class="pp-eye" id="ppEye" type="button" aria-label="Toggle visibility">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12z"/>
              <circle cx="12" cy="12" r="3" id="ppPupil"/>
            </svg>
          </button>
        </div>
      </div>
    `,
    css: `
      .pp-card {
        width: 404px;
        padding: 20px 22px;
        border-radius: 24px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 24px 52px rgba(0, 0, 0, 0.52), inset 0 1px 0 rgba(255, 255, 255, 0.08);
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      .pp-kicker { font-size: 10px; letter-spacing: 0.14em; color: var(--ink-3); }
      .pp-field {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 8px 10px 8px 16px;
        border-radius: 16px;
        background: var(--card-surface);
        border: 1px solid var(--line-strong);
      }
      .pp-window {
        position: relative;
        flex: 1;
        height: 36px;
        overflow: hidden;
      }
      .pp-layer {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        font-size: 18px;
        font-weight: 700;
        letter-spacing: 0.08em;
        white-space: nowrap;
      }
      .pp-mask { color: var(--ink-2); }
      .pp-plain { color: var(--ink); }
      .pp-beam {
        position: absolute;
        top: 2px;
        bottom: 2px;
        left: 0;
        width: 3px;
        border-radius: 99px;
        background: var(--accent);
        box-shadow: 0 0 14px var(--accent), 0 0 24px var(--accent);
        pointer-events: none;
        will-change: transform, opacity;
      }
      .pp-eye {
        width: 38px;
        height: 38px;
        border-radius: 12px;
        border: 1px solid var(--line);
        background: var(--card-bg);
        color: var(--ink-2);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: color 180ms ease, border-color 180ms ease, transform 120ms ease;
      }
      .pp-eye:active { transform: scale(0.93); }
      .pp-eye.open { color: var(--accent); border-color: color-mix(in srgb, var(--accent) 55%, transparent); }
    `,
    js: `
      const card = document.getElementById('ppCard');
      const win = document.getElementById('ppWindow');
      const maskEl = document.getElementById('ppMask');
      const plainEl = document.getElementById('ppPlain');
      const beamEl = document.getElementById('ppBeam');
      const eyeBtn = document.getElementById('ppEye');

      const idle = FORMA.createIdleController(card, 2400);
      const revealSpring = new FORMA.Spring(0, { stiffness: 170, damping: 22 });
      let open = false;
      let lastCycle = 0;

      function syncSecret() {
        const s = String(FORMA.params.secretText || 'Forma#2026!');
        plainEl.textContent = s;
        maskEl.textContent = '•'.repeat(Math.max(6, s.length));
      }

      function setOpen(next) {
        open = next;
        revealSpring.stiffness = Number(FORMA.params.beamStiffness) || 170;
        revealSpring.set(open ? 1 : 0);
        eyeBtn.classList.toggle('open', open);
      }

      eyeBtn.addEventListener('click', () => { idle.markInput(); setOpen(!open); });
      FORMA.onUpdate(syncSecret);
      syncSecret();

      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        if (idle.idle) {
          const cyc = Math.floor((t + 1.75) / 2.2) % 2;
          if (cyc !== lastCycle) {
            lastCycle = cyc;
            setOpen(cyc === 1);
          }
        }
        const r = FORMA.clamp(revealSpring.step(dt), 0, 1);
        const pct = (r * 100).toFixed(2);
        plainEl.style.clipPath = 'inset(0 ' + (100 - r * 100).toFixed(2) + '% 0 0)';
        maskEl.style.clipPath = 'inset(0 0 0 ' + pct + '%)';

        const w = win.clientWidth || 280;
        beamEl.style.transform = 'translate3d(' + (r * w).toFixed(2) + 'px, 0, 0)';
        const moving = Math.sin(r * Math.PI);
        beamEl.style.opacity = Math.min(1, moving * 1.8).toFixed(3);
      });
    `,
  },

  // 312. Elastic Pill Combobox
  {
    slug: 'motion-pill-combobox',
    section: 'motion',
    group: 'forms-auth',
    titleZh: '弹性胶囊下拉选择器',
    titleEn: 'Elastic Pill Combobox',
    summaryZh: '极简胶囊下拉选择器点击以弹簧高度顺滑展开选项列表，高亮当前节点与延迟测速并即时收折回位。',
    summaryEn: 'Searchable pill combobox expanding smoothly with spring height interpolation and active selection check.',
    tags: ['微交互', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'openStiffness', labelZh: '展开刚度', labelEn: 'Expand Stiffness', type: 'range', defaultValue: 260, min: 140, max: 420, step: 20 },
      { key: 'cycleSpeed', labelZh: '演示节奏', labelEn: 'Cycle Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1, unit: 'x' },
      { key: 'accent', labelZh: '选中高亮', labelEn: 'Accent', type: 'color', defaultValue: '#007aff' },
    ],
    html: `
      <div class="cb-wrap" id="cbWrap">
        <button class="cb-trigger" id="cbTrigger" type="button">
          <span class="cb-dot"></span>
          <span class="cb-val" id="cbVal">Tokyo · NRT</span>
          <span class="cb-ping mono" id="cbPing">18ms</span>
          <span class="cb-chev" id="cbChev">⌄</span>
        </button>
        <div class="cb-menu" id="cbMenu">
          <div class="cb-list" id="cbList"></div>
        </div>
      </div>
    `,
    css: `
      .cb-wrap {
        width: 344px;
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .cb-trigger {
        width: 100%;
        height: 46px;
        padding: 0 16px;
        border-radius: 999px;
        border: 1px solid var(--line-strong);
        background: var(--card-bg);
        color: var(--ink);
        box-shadow: 0 12px 30px rgba(0, 0, 0, 0.07);
        display: flex;
        align-items: center;
        gap: 10px;
        cursor: pointer;
      }
      .cb-dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: var(--apple-green);
      }
      .cb-val { font-size: 14px; font-weight: 700; flex: 1; text-align: left; }
      .cb-ping { font-size: 11px; color: var(--ink-3); }
      .cb-chev { font-size: 16px; color: var(--ink-2); will-change: transform; }
      .cb-menu {
        height: 0;
        overflow: hidden;
        border-radius: 20px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 18px 40px rgba(0, 0, 0, 0.10);
        will-change: height, opacity;
      }
      .cb-list {
        padding: 6px;
        display: flex;
        flex-direction: column;
        gap: 3px;
      }
      .cb-opt {
        width: 100%;
        border: 0;
        background: transparent;
        color: var(--ink);
        padding: 9px 12px;
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 13px;
        font-weight: 600;
        cursor: pointer;
        transition: background 140ms ease;
      }
      .cb-opt:hover { background: var(--card-surface); }
      .cb-opt.active {
        background: color-mix(in srgb, var(--accent) 12%, transparent);
        color: var(--accent);
      }
    `,
    js: `
      const wrap = document.getElementById('cbWrap');
      const trigger = document.getElementById('cbTrigger');
      const valEl = document.getElementById('cbVal');
      const pingEl = document.getElementById('cbPing');
      const chev = document.getElementById('cbChev');
      const menu = document.getElementById('cbMenu');
      const listEl = document.getElementById('cbList');

      const items = [
        { name: 'Tokyo · NRT', ping: '18ms' },
        { name: 'San Francisco · SFO', ping: '24ms' },
        { name: 'Frankfurt · FRA', ping: '31ms' },
        { name: 'Singapore · SIN', ping: '22ms' }
      ];

      let activeIdx = 0;
      let isOpen = true;
      const openSpring = new FORMA.Spring(1, { stiffness: 260, damping: 24 });
      const idle = FORMA.createIdleController(wrap, 2400);

      const optEls = items.map((it, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'cb-opt';
        b.addEventListener('click', () => {
          idle.markInput();
          select(i);
          setOpen(false);
        });
        listEl.appendChild(b);
        return b;
      });

      function select(i) {
        activeIdx = i;
        valEl.textContent = items[i].name;
        pingEl.textContent = items[i].ping;
        optEls.forEach((b, bi) => {
          b.classList.toggle('active', bi === i);
          b.innerHTML = '<span>' + items[bi].name + '</span><span class="mono">' + (bi === i ? '✓' : items[bi].ping) + '</span>';
        });
      }

      function setOpen(next) {
        isOpen = next;
        openSpring.stiffness = Number(FORMA.params.openStiffness) || 260;
        openSpring.set(isOpen ? 1 : 0);
      }

      trigger.addEventListener('click', () => { idle.markInput(); setOpen(!isOpen); });
      select(0);

      let lastCycle = -1;
      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        const spd = Number(FORMA.params.cycleSpeed) || 1.0;
        if (idle.idle) {
          const cyc = Math.floor((t * spd) / 1.55) % 6;
          if (cyc !== lastCycle) {
            lastCycle = cyc;
            if (cyc === 0) setOpen(true);
            else if (cyc <= 3) { setOpen(true); select(cyc % items.length); }
            else if (cyc === 4) setOpen(false);
            else { setOpen(true); select(0); }
          }
        }
        const o = FORMA.clamp(openSpring.step(dt), 0, 1);
        menu.style.height = (o * 164).toFixed(2) + 'px';
        menu.style.opacity = o.toFixed(3);
        menu.style.borderWidth = o > 0.05 ? '1px' : '0px';
        chev.style.transform = 'rotate(' + (o * 180).toFixed(1) + 'deg)';
      });
    `,
  },

  // 313. Mini Date Range Picker
  {
    slug: 'motion-date-pill-picker',
    section: 'motion',
    group: 'forms-auth',
    titleZh: '微型日历区间选择器',
    titleEn: 'Mini Date Range Picker',
    summaryZh: '紧凑日历区间选择器，选定起止日期后以蓝宝石色连续胶囊带平滑铺展中间天数并弹跳端点圆钮。',
    summaryEn: 'Compact calendar highlighting a continuous sapphire start-to-end range band with spring-popping endpoints.',
    tags: ['微交互', '弹簧动画', '卡片', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'cycleSpeed', labelZh: '演示节奏', labelEn: 'Cycle Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1, unit: 'x' },
      { key: 'popStiffness', labelZh: '端点弹性', labelEn: 'Pop Stiffness', type: 'range', defaultValue: 360, min: 200, max: 520, step: 20 },
      { key: 'accent', labelZh: '区间高亮色', labelEn: 'Range Color', type: 'color', defaultValue: '#007aff' },
    ],
    html: `
      <div class="dp-card" id="dpCard">
        <div class="dp-head">
          <span class="dp-month">December 2026</span>
          <span class="dp-range mono" id="dpRange">Dec 11 – Dec 17 · 6n</span>
        </div>
        <div class="dp-days mono">
          <span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span>
        </div>
        <div class="dp-grid" id="dpGrid"></div>
      </div>
    `,
    css: `
      .dp-card {
        width: 356px;
        padding: 16px 18px 18px;
        border-radius: 24px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 18px 42px rgba(0, 0, 0, 0.08);
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      [data-theme="dark"] .dp-card {
        box-shadow: 0 22px 48px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.08);
      }
      .dp-head {
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      .dp-month { font-size: 14px; font-weight: 700; }
      .dp-range {
        font-size: 11px;
        font-weight: 700;
        color: var(--accent);
        padding: 3px 9px;
        border-radius: 999px;
        background: color-mix(in srgb, var(--accent) 12%, transparent);
      }
      .dp-days {
        display: grid;
        grid-template-columns: repeat(7, 1fr);
        text-align: center;
        font-size: 10px;
        color: var(--ink-3);
      }
      .dp-grid {
        display: grid;
        grid-template-columns: repeat(7, 1fr);
        row-gap: 5px;
      }
      .dp-cell {
        position: relative;
        height: 34px;
        border: 0;
        background: transparent;
        color: var(--ink);
        font-size: 12.5px;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .dp-cell.in-range {
        background: color-mix(in srgb, var(--accent) 15%, transparent);
      }
      .dp-cell.edge-start {
        border-radius: 999px 0 0 999px;
      }
      .dp-cell.edge-end {
        border-radius: 0 999px 999px 0;
      }
      .dp-cell.edge-single {
        border-radius: 999px;
      }
      .dp-cell span {
        width: 30px;
        height: 30px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        will-change: transform;
      }
      .dp-cell.endpoint span {
        background: var(--accent);
        color: #ffffff;
        box-shadow: 0 4px 12px color-mix(in srgb, var(--accent) 36%, transparent);
      }
    `,
    js: `
      const card = document.getElementById('dpCard');
      const grid = document.getElementById('dpGrid');
      const rangeEl = document.getElementById('dpRange');

      // 21 days: Dec 7 .. Dec 27
      const startDay = 7;
      const cells = [];
      const springs = [];
      for (let i = 0; i < 21; i++) {
        const day = startDay + i;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'dp-cell';
        const sp = document.createElement('span');
        sp.textContent = String(day);
        btn.appendChild(sp);
        grid.appendChild(btn);
        cells.push({ btn, sp, day });
        springs.push(new FORMA.Spring(1, { stiffness: 360, damping: 16 }));
      }

      const idle = FORMA.createIdleController(card, 2500);
      let sDay = 11, eDay = 17;
      let pickingEnd = false;

      function applyRange(a, b) {
        sDay = Math.min(a, b);
        eDay = Math.max(a, b);
        const st = Number(FORMA.params.popStiffness) || 360;
        cells.forEach((c, i) => {
          const inR = c.day >= sDay && c.day <= eDay;
          const isS = c.day === sDay;
          const isE = c.day === eDay;
          c.btn.className = 'dp-cell'
            + (inR ? ' in-range' : '')
            + (isS && isE ? ' edge-single' : isS ? ' edge-start' : isE ? ' edge-end' : '')
            + (isS || isE ? ' endpoint' : '');
          if (isS || isE) {
            springs[i].stiffness = st;
            springs[i].snap(0.74);
            springs[i].set(1);
            springs[i].impulse(4.2);
          }
        });
        const nights = Math.max(1, eDay - sDay);
        rangeEl.textContent = 'Dec ' + sDay + ' – Dec ' + eDay + ' · ' + nights + 'n';
      }

      cells.forEach((c) => {
        c.btn.addEventListener('click', () => {
          idle.markInput();
          if (!pickingEnd) {
            sDay = c.day;
            eDay = c.day;
            pickingEnd = true;
            applyRange(sDay, eDay);
          } else {
            pickingEnd = false;
            applyRange(sDay, c.day);
          }
        });
      });

      applyRange(11, 17);
      const demoRanges = [[11, 17], [9, 13], [15, 22], [18, 25]];
      let lastDemo = -1;

      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        const spd = Number(FORMA.params.cycleSpeed) || 1.0;
        if (idle.idle) {
          const idx = Math.floor((t * spd) / 1.9) % demoRanges.length;
          if (idx !== lastDemo) {
            lastDemo = idx;
            applyRange(demoRanges[idx][0], demoRanges[idx][1]);
          }
        }
        for (let i = 0; i < cells.length; i++) {
          cells[i].sp.style.transform = 'scale(' + springs[i].step(dt).toFixed(3) + ')';
        }
      });
    `,
  },

  // 314. Weekly Magnetic Calendar Strip
  {
    slug: 'motion-mini-calendar-strip',
    section: 'motion',
    group: 'forms-auth',
    titleZh: '周历磁吸切换条',
    titleEn: 'Weekly Magnetic Calendar Strip',
    summaryZh: '七日横向周历选择条，选中日期胶囊沿阻尼弹簧磁吸滑行，并标注每日日程事件点与摘要提示。',
    summaryEn: '7-day horizontal calendar strip with a spring-gliding active day pill, subtle event dots, and live agenda line.',
    tags: ['微交互', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'glideStiffness', labelZh: '滑行刚度', labelEn: 'Glide Stiffness', type: 'range', defaultValue: 320, min: 160, max: 500, step: 20 },
      { key: 'cycleSpeed', labelZh: '演示节奏', labelEn: 'Cycle Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1, unit: 'x' },
      { key: 'accent', labelZh: '选中日期色', labelEn: 'Active Color', type: 'color', defaultValue: '#007aff' },
    ],
    html: `
      <div class="mc-card" id="mcCard">
        <div class="mc-strip" id="mcStrip">
          <div class="mc-pill" id="mcPill"></div>
        </div>
        <div class="mc-agenda" id="mcAgenda">Wed 16 · Design Review at 14:00</div>
      </div>
    `,
    css: `
      .mc-card {
        width: 422px;
        padding: 18px 18px 16px;
        border-radius: 24px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 18px 42px rgba(0, 0, 0, 0.08);
        display: flex;
        flex-direction: column;
        gap: 13px;
      }
      [data-theme="dark"] .mc-card {
        box-shadow: 0 22px 48px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255, 255, 255, 0.07);
      }
      .mc-strip {
        position: relative;
        display: grid;
        grid-template-columns: repeat(7, 1fr);
        padding: 4px;
        border-radius: 18px;
        background: var(--card-surface);
      }
      .mc-pill {
        position: absolute;
        top: 4px;
        left: 4px;
        height: calc(100% - 8px);
        border-radius: 14px;
        background: var(--accent);
        box-shadow: 0 6px 16px color-mix(in srgb, var(--accent) 34%, transparent);
        will-change: transform;
      }
      .mc-day {
        position: relative;
        z-index: 2;
        border: 0;
        background: transparent;
        padding: 8px 0 7px;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 3px;
        color: var(--ink-2);
        cursor: pointer;
        transition: color 180ms ease;
      }
      .mc-day.active { color: #ffffff; }
      .mc-wk { font-size: 10px; font-weight: 600; opacity: 0.78; }
      .mc-num { font-size: 15px; font-weight: 700; font-variant-numeric: tabular-nums; }
      .mc-dot {
        width: 4px;
        height: 4px;
        border-radius: 50%;
        background: var(--accent);
      }
      .mc-day.active .mc-dot { background: #ffffff; }
      .mc-dot.none { opacity: 0; }
      .mc-agenda {
        padding: 0 6px;
        font-size: 12.5px;
        font-weight: 600;
        color: var(--ink-2);
      }
    `,
    js: `
      const card = document.getElementById('mcCard');
      const strip = document.getElementById('mcStrip');
      const pill = document.getElementById('mcPill');
      const agendaEl = document.getElementById('mcAgenda');

      const days = [
        { wk: 'MON', n: 14, ev: true, note: 'Mon 14 · Sprint Kickoff at 10:00' },
        { wk: 'TUE', n: 15, ev: false, note: 'Tue 15 · Deep Focus · No Meetings' },
        { wk: 'WED', n: 16, ev: true, note: 'Wed 16 · Design Review at 14:00' },
        { wk: 'THU', n: 17, ev: true, note: 'Thu 17 · Shader QA Sync at 11:30' },
        { wk: 'FRI', n: 18, ev: true, note: 'Fri 18 · Release Ship at 16:00' },
        { wk: 'SAT', n: 19, ev: false, note: 'Sat 19 · Weekend Rest' },
        { wk: 'SUN', n: 20, ev: false, note: 'Sun 20 · Weekly Planning' }
      ];

      const btns = days.map((d, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'mc-day';
        b.innerHTML = '<span class="mc-wk mono">' + d.wk + '</span><span class="mc-num">' + d.n + '</span><i class="mc-dot' + (d.ev ? '' : ' none') + '"></i>';
        b.addEventListener('click', () => { idle.markInput(); pick(i); });
        strip.appendChild(b);
        return b;
      });

      const idle = FORMA.createIdleController(card, 2300);
      const slide = new FORMA.Spring(2, { stiffness: 320, damping: 24 });
      let activeIdx = 2;
      let lastCycle = -1;

      function pick(i) {
        activeIdx = i;
        slide.stiffness = Number(FORMA.params.glideStiffness) || 320;
        slide.set(i);
        btns.forEach((b, bi) => b.classList.toggle('active', bi === i));
        agendaEl.textContent = days[i].note;
      }
      pick(2);

      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        const spd = Number(FORMA.params.cycleSpeed) || 1.0;
        if (idle.idle) {
          const cyc = Math.floor((t * spd) / 1.3) % days.length;
          if (cyc !== lastCycle) {
            lastCycle = cyc;
            pick(cyc);
          }
        }
        const sv = slide.step(dt);
        const w = (strip.clientWidth - 8) / 7;
        pill.style.width = w.toFixed(2) + 'px';
        pill.style.transform = 'translate3d(' + (sv * w).toFixed(2) + 'px, 0, 0)';
      });
    `,
  },

  // 315. Spring Filter Chip Strip
  {
    slug: 'motion-filter-chip-scroll',
    section: 'motion',
    group: 'forms-auth',
    titleZh: '多选筛选标签弹簧条',
    titleEn: 'Spring Filter Chip Strip',
    summaryZh: '交互式多选筛选标签条，点击切换选中状态时伴随弹性按压回弹与实时结果计数徽章跳动。',
    summaryEn: 'Interactive multi-select filter chip strip with spring-bouncing active picks and live matched count badge.',
    tags: ['微交互', '弹簧动画', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'popStiffness', labelZh: '胶囊弹性', labelEn: 'Chip Bounce', type: 'range', defaultValue: 360, min: 200, max: 520, step: 20 },
      { key: 'cycleSpeed', labelZh: '演示节奏', labelEn: 'Cycle Speed', type: 'range', defaultValue: 1.0, min: 0.5, max: 2.0, step: 0.1, unit: 'x' },
      { key: 'accent', labelZh: '激活高亮色', labelEn: 'Active Accent', type: 'color', defaultValue: '#007aff' },
    ],
    html: `
      <div class="fc-card" id="fcCard">
        <div class="fc-head">
          <span class="fc-title">Filter Components</span>
          <span class="fc-badge tabular" id="fcBadge">3 active · 48 hits</span>
        </div>
        <div class="fc-row" id="fcRow"></div>
      </div>
    `,
    css: `
      .fc-card {
        width: 422px;
        padding: 18px 20px;
        border-radius: 24px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 18px 42px rgba(0, 0, 0, 0.08);
        display: flex;
        flex-direction: column;
        gap: 14px;
      }
      [data-theme="dark"] .fc-card {
        box-shadow: 0 22px 48px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255, 255, 255, 0.07);
      }
      .fc-head {
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      .fc-title { font-size: 14.5px; font-weight: 700; }
      .fc-badge {
        padding: 4px 10px;
        border-radius: 999px;
        font-size: 11px;
        font-weight: 700;
        background: color-mix(in srgb, var(--accent) 13%, transparent);
        color: var(--accent);
        will-change: transform;
      }
      .fc-row {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      .fc-chip {
        border: 1px solid var(--line-strong);
        background: var(--card-surface);
        color: var(--ink-2);
        padding: 8px 14px;
        border-radius: 999px;
        font-size: 12.5px;
        font-weight: 600;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        will-change: transform;
        transition: background 180ms ease, color 180ms ease, border-color 180ms ease;
      }
      .fc-chip.on {
        background: var(--accent);
        border-color: transparent;
        color: #ffffff;
        box-shadow: 0 6px 16px color-mix(in srgb, var(--accent) 30%, transparent);
      }
      .fc-dot {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: currentColor;
        opacity: 0.55;
      }
      .fc-chip.on .fc-dot { opacity: 1; }
    `,
    js: `
      const card = document.getElementById('fcCard');
      const row = document.getElementById('fcRow');
      const badge = document.getElementById('fcBadge');

      const items = [
        { label: 'Motion', hits: 18, on: true },
        { label: 'Liquid Glass', hits: 14, on: true },
        { label: 'Fintech', hits: 16, on: true },
        { label: 'Forms', hits: 12, on: false },
        { label: 'Dark Mode', hits: 22, on: false },
        { label: '3D Spring', hits: 9, on: false }
      ];

      const idle = FORMA.createIdleController(card, 2300);
      const springs = items.map(() => new FORMA.Spring(1, { stiffness: 360, damping: 16 }));
      const badgePop = new FORMA.Spring(1, { stiffness: 400, damping: 18 });

      const btns = items.map((it, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'fc-chip' + (it.on ? ' on' : '');
        b.innerHTML = '<i class="fc-dot"></i><span>' + it.label + '</span>';
        b.addEventListener('click', () => { idle.markInput(); toggle(i); });
        row.appendChild(b);
        return b;
      });

      function updateBadge() {
        let cnt = 0, hits = 0;
        items.forEach((it) => { if (it.on) { cnt++; hits += it.hits; } });
        badge.textContent = cnt === 0 ? 'All · 91 hits' : (cnt + ' active · ' + hits + ' hits');
      }

      function toggle(i) {
        items[i].on = !items[i].on;
        btns[i].classList.toggle('on', items[i].on);
        springs[i].stiffness = Number(FORMA.params.popStiffness) || 360;
        springs[i].snap(0.84);
        springs[i].set(1);
        springs[i].impulse(4.4);
        badgePop.impulse(2.8);
        updateBadge();
      }
      updateBadge();

      const seq = [3, 4, 1, 5, 2, 0];
      let lastStep = -1;
      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        const spd = Number(FORMA.params.cycleSpeed) || 1.0;
        if (idle.idle) {
          const step = Math.floor((t * spd) / 1.35) % seq.length;
          if (step !== lastStep) {
            lastStep = step;
            toggle(seq[step]);
          }
        }
        for (let i = 0; i < btns.length; i++) {
          btns[i].style.transform = 'scale(' + springs[i].step(dt).toFixed(3) + ')';
        }
        badge.style.transform = 'scale(' + badgePop.step(dt).toFixed(3) + ')';
      });
    `,
  },

  // 316. Magnetic Star Rating Arc
  {
    slug: 'motion-star-rating-arc',
    section: 'motion',
    group: 'forms-auth',
    titleZh: '引力磁吸评分星轨',
    titleEn: 'Magnetic Star Rating Arc',
    summaryZh: '弧形排列的五颗评分星在光标掠过或点击时受引力磁吸轻盈浮起，点亮暖金星辉并绽放微星芒。',
    summaryEn: 'Curved 5-star arc lifting magnetically under pointer hover or click with golden fill and sparkle confirmation.',
    tags: ['微交互', '弹簧动画', '卡片', '交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    params: [
      { key: 'arcLift', labelZh: '磁吸浮起', labelEn: 'Magnetic Lift', type: 'range', defaultValue: 10, min: 4, max: 18, step: 1, unit: 'px' },
      { key: 'arcCurve', labelZh: '星轨弧度', labelEn: 'Arc Curvature', type: 'range', defaultValue: 14, min: 4, max: 24, step: 2, unit: 'px' },
      { key: 'accent', labelZh: '星辉金色', labelEn: 'Star Gold', type: 'color', defaultValue: '#ff9500' },
    ],
    html: `
      <div class="sa-card" id="saCard">
        <div class="sa-kicker mono">RATE YOUR EXPERIENCE</div>
        <div class="sa-arc" id="saArc">
          <canvas class="sa-spark" id="saSpark" width="320" height="92"></canvas>
        </div>
        <div class="sa-sentiment" id="saSent">Exceptional · 5.0</div>
      </div>
    `,
    css: `
      .sa-card {
        width: 382px;
        padding: 22px 22px 20px;
        border-radius: 26px;
        background: var(--card-bg);
        border: 1px solid var(--line);
        box-shadow: 0 18px 42px rgba(0, 0, 0, 0.08);
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 10px;
      }
      [data-theme="dark"] .sa-card {
        box-shadow: 0 22px 48px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.08);
      }
      .sa-kicker { font-size: 10px; letter-spacing: 0.14em; color: var(--ink-3); }
      .sa-arc {
        position: relative;
        width: 320px;
        height: 92px;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 14px;
      }
      .sa-spark {
        position: absolute;
        inset: 0;
        width: 320px;
        height: 92px;
        pointer-events: none;
      }
      .sa-star {
        position: relative;
        z-index: 2;
        width: 44px;
        height: 44px;
        border: 0;
        background: transparent;
        padding: 0;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        will-change: transform;
      }
      .sa-star svg {
        width: 36px;
        height: 36px;
        fill: var(--card-surface);
        stroke: var(--line-strong);
        stroke-width: 1.6;
        transition: fill 180ms ease, stroke 180ms ease, filter 200ms ease;
      }
      .sa-star.lit svg {
        fill: var(--accent);
        stroke: var(--accent);
        filter: drop-shadow(0 4px 10px color-mix(in srgb, var(--accent) 42%, transparent));
      }
      .sa-sentiment {
        font-size: 14.5px;
        font-weight: 700;
        color: var(--ink);
      }
    `,
    js: `
      const card = document.getElementById('saCard');
      const arc = document.getElementById('saArc');
      const sentEl = document.getElementById('saSent');
      const canvas = document.getElementById('saSpark');
      const ctx = canvas.getContext('2d');

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = 320 * dpr;
      canvas.height = 92 * dpr;
      ctx.scale(dpr, dpr);

      const labels = [
        'Needs Work · 1.0',
        'Fair · 2.0',
        'Good · 3.0',
        'Great · 4.0',
        'Exceptional · 5.0'
      ];

      const idle = FORMA.createIdleController(card, 2300);
      const liftSprings = [];
      const scaleSprings = [];
      const stars = [];

      let rating = 5;
      let hoverIdx = -1;
      let sparkAge = 2;
      let sparkX = 160;

      for (let i = 0; i < 5; i++) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'sa-star lit';
        b.innerHTML = '<svg viewBox="0 0 24 24"><path d="M12 2.4l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.3l-5.9 3.1 1.2-6.5-4.8-4.6 6.6-.9L12 2.4z"/></svg>';
        b.addEventListener('pointerenter', () => {
          idle.markInput();
          hoverIdx = i;
          updateLit(i + 1, false);
        });
        b.addEventListener('click', () => {
          idle.markInput();
          rating = i + 1;
          updateLit(rating, true);
          sparkX = 44 + i * 58;
          sparkAge = 0;
        });
        arc.appendChild(b);
        stars.push(b);
        liftSprings.push(new FORMA.Spring(0, { stiffness: 320, damping: 18 }));
        scaleSprings.push(new FORMA.Spring(1, { stiffness: 380, damping: 15 }));
      }

      arc.addEventListener('pointerleave', () => {
        hoverIdx = -1;
        updateLit(rating, false);
      });

      function updateLit(count, pop) {
        stars.forEach((s, i) => {
          const lit = i < count;
          s.classList.toggle('lit', lit);
          if (pop && lit) scaleSprings[i].impulse(3.2 + i * 0.45);
        });
        sentEl.textContent = labels[FORMA.clamp(count - 1, 0, 4)];
      }

      const demoSeq = [3, 4, 5, 4, 5];
      let lastDemo = -1;
      FORMA.createLoop(({ dt, elapsed }) => {
        const t = Math.max(0, elapsed);
        const liftMax = Number(FORMA.params.arcLift) || 10;
        const curve = Number(FORMA.params.arcCurve) || 14;
        const accent = String(FORMA.params.accent || '#ff9500');

        if (idle.idle) {
          const step = Math.floor(t / 1.55) % demoSeq.length;
          if (step !== lastDemo) {
            lastDemo = step;
            rating = demoSeq[step];
            updateLit(rating, true);
            sparkX = 44 + (rating - 1) * 58;
            sparkAge = 0;
          }
        }

        const focusIdx = hoverIdx >= 0 ? hoverIdx : (rating - 1);
        for (let i = 0; i < 5; i++) {
          const norm = (i - 2) / 2; // -1 .. 1
          const baseArcY = norm * norm * curve;
          const dist = Math.abs(i - focusIdx);
          const mag = Math.max(0, 1 - dist * 0.45) * liftMax;
          liftSprings[i].set(baseArcY - mag);
          const y = liftSprings[i].step(dt);
          const sc = scaleSprings[i].step(dt);
          stars[i].style.transform = 'translate3d(0, ' + y.toFixed(2) + 'px, 0) scale(' + sc.toFixed(3) + ')';
        }

        ctx.clearRect(0, 0, 320, 92);
        if (sparkAge < 0.65) {
          sparkAge += dt;
          const p = FORMA.clamp(sparkAge / 0.65, 0, 1);
          const ease = 1 - Math.pow(1 - p, 3);
          for (let k = 0; k < 8; k++) {
            const a = (k / 8) * Math.PI * 2;
            const r1 = 10 + ease * 18;
            const r2 = 15 + ease * 28;
            ctx.beginPath();
            ctx.moveTo(sparkX + Math.cos(a) * r1, 40 + Math.sin(a) * r1);
            ctx.lineTo(sparkX + Math.cos(a) * r2, 40 + Math.sin(a) * r2);
            ctx.strokeStyle = accent;
            ctx.globalAlpha = (1 - p) * 0.85;
            ctx.lineWidth = 2;
            ctx.lineCap = 'round';
            ctx.stroke();
          }
          ctx.globalAlpha = 1;
        }
      });
    `,
  },
];
