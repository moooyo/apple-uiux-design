import type { ComponentItem } from '../../engine/types';

export const APPLE_COMMS: ComponentItem[] = [
  // 1. Quick Share Sheet
  {
    slug: 'apple-glass-share-sheet',
    section: 'apple',
    group: 'apple-comms',
    titleZh: '苹果液态玻璃快捷分享栏',
    titleEn: 'Quick Share Sheet',
    summaryZh: 'WebGL2 SDF 水平液态玻璃托盘与 4 枚矢量分享图标，阻尼弹簧驱动速度拉伸凸面透镜平滑掠过，并弹出磨砂苹果绿确认胶囊。',
    summaryEn: 'WebGL2 SDF horizontal glass tray with 4 crisp vector action icons; a velocity-stretched convex lens glides with damped spring physics and pops a frosted Apple-green confirmation pill.',
    tags: ['液态玻璃', '苹果风', 'WebGL2', '光学透镜'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '主色调', labelEn: 'Accent', type: 'color', defaultValue: '#34c759' },
      { key: 'refract', labelZh: '折射强度', labelEn: 'Refraction', type: 'range', defaultValue: 0.048, min: 0.02, max: 0.08, step: 0.002 },
      { key: 'smoothK', labelZh: '液态融合度', labelEn: 'Metaball Blend', type: 'range', defaultValue: 0.024, min: 0.005, max: 0.05, step: 0.002 },
    ],
    designNotes: {
      intentZh: '以单 Pass WebGL2 SDF 光学透镜重现 iOS 26 快捷分享栏的折射放大与速度拉伸质感。',
      intentEn: 'Recreates the iOS 26 quick share sheet with single-pass WebGL2 SDF edge refraction and velocity-coupled lens stretch.',
      useCasesZh: ['内容详情页悬浮分享条', '媒体预览快速分发工具栏'],
      useCasesEn: ['Floating share tray on media cards', 'Quick action dock for content previews'],
      engineeringZh: ['Canvas2D 高 DPR 烘焙矢量图标层', '弹簧速度驱动透镜水平形变与确认胶囊弹跳'],
      engineeringEn: ['DPR-aware Canvas2D vector baking', 'Spring velocity modulates lens stretchX and confirmation pill pop'],
    },
    html: '<canvas id="lg-share" class="lg-canvas"></canvas>',
    css: '.lg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; }',
    js: `
      const canvas = document.getElementById('lg-share');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2400);

      const ACTIONS = [
        { id: 'copy', label: 'Copy Link', toast: 'Link Copied to Clipboard', color: '#007aff' },
        { id: 'airdrop', label: 'AirDrop', toast: 'AirDrop Ready · Nearby', color: '#0a84ff' },
        { id: 'messages', label: 'Messages', toast: 'Shared via Messages', color: '#34c759' },
        { id: 'mail', label: 'Mail', toast: 'Draft Opened in Mail', color: '#5856d6' },
      ];

      let selected = 1;
      let hovered = -1;
      let toastTimer = 1.6;
      let toastText = ACTIONS[selected].toast;
      let idleStep = 0;

      const lensX = new FORMA.Spring(0, { stiffness: 300, damping: 24 });
      const lensScale = new FORMA.Spring(1, { stiffness: 360, damping: 22 });
      const toastSpring = new FORMA.Spring(1, { stiffness: 280, damping: 22 });

      function getLayout(w, h) {
        const trayW = Math.min(352, w - 44);
        const trayH = 74;
        const cx = w * 0.5;
        const cy = h * 0.45;
        const slotW = (trayW - 20) / ACTIONS.length;
        const startX = cx - (trayW - 20) * 0.5 + slotW * 0.5;
        return { trayW, trayH, cx, cy, slotW, startX };
      }

      function drawIcon(ctx, id, x, y, color, active) {
        ctx.save();
        ctx.translate(x, y);
        const s = active ? 1.08 : 1.0;
        ctx.scale(s, s);
        ctx.strokeStyle = color;
        ctx.fillStyle = color;
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        if (id === 'copy') {
          ctx.beginPath();
          ctx.roundRect(-9, -6, 12, 14, 3);
          ctx.stroke();
          ctx.beginPath();
          ctx.roundRect(-3, -11, 12, 14, 3);
          ctx.stroke();
        } else if (id === 'airdrop') {
          for (let r = 1; r <= 3; r++) {
            ctx.beginPath();
            ctx.arc(0, 1, r * 3.8, Math.PI * 0.78, Math.PI * 2.22);
            ctx.stroke();
          }
          ctx.beginPath();
          ctx.arc(0, 1, 2, 0, Math.PI * 2);
          ctx.fill();
        } else if (id === 'messages') {
          ctx.beginPath();
          ctx.ellipse(0, -1, 11, 8.5, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(-4, 6.5);
          ctx.lineTo(-9, 10.5);
          ctx.lineTo(-1, 7.5);
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.roundRect(-11, -7.5, 22, 15, 3.5);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(-10, -6.5);
          ctx.lineTo(0, 1.5);
          ctx.lineTo(10, -6.5);
          ctx.stroke();
        }
        ctx.restore();
      }

      function triggerAction(idx) {
        selected = FORMA.clamp(idx, 0, ACTIONS.length - 1);
        toastText = ACTIONS[selected].toast;
        toastTimer = 2.0;
        lensScale.impulse(1.8);
        toastSpring.snap(0.4);
        toastSpring.set(1);
      }

      canvas.addEventListener('pointermove', (e) => {
        const rect = canvas.getBoundingClientRect();
        const px = e.clientX - rect.left;
        const py = e.clientY - rect.top;
        const lay = getLayout(rect.width, rect.height);
        if (Math.abs(py - lay.cy) < 52 && Math.abs(px - lay.cx) < lay.trayW * 0.55) {
          const idx = FORMA.clamp(Math.floor((px - (lay.cx - lay.trayW * 0.5 + 10)) / lay.slotW), 0, ACTIONS.length - 1);
          hovered = idx;
          idle.markInput();
        } else {
          hovered = -1;
        }
      });

      canvas.addEventListener('pointerdown', (e) => {
        const rect = canvas.getBoundingClientRect();
        const px = e.clientX - rect.left;
        const lay = getLayout(rect.width, rect.height);
        const idx = FORMA.clamp(Math.floor((px - (lay.cx - lay.trayW * 0.5 + 10)) / lay.slotW), 0, ACTIONS.length - 1);
        idle.markInput();
        triggerAction(idx);
      });

      let inited = false;

      FORMA.createLoop(({ dt, elapsed }) => {
        const { width: w, height: h } = surface.resize();
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#34c759');
        const refract = Number(FORMA.params.refract ?? 0.048);
        const smoothK = Number(FORMA.params.smoothK ?? 0.024);
        const lay = getLayout(w, h);

        if (idle.idle) {
          const step = Math.floor(Math.max(0, elapsed) / 1.55) % ACTIONS.length;
          if (step !== idleStep) {
            idleStep = step;
            triggerAction(step);
          }
        }

        const activeIdx = hovered >= 0 ? hovered : selected;
        const targetX = lay.startX + activeIdx * lay.slotW;
        if (!inited) {
          lensX.snap(targetX);
          inited = true;
        } else {
          lensX.set(targetX);
        }
        lensX.step(dt);
        lensScale.set(1);
        lensScale.step(dt);

        toastTimer = Math.max(0, toastTimer - dt);
        toastSpring.set(toastTimer > 0 ? 1 : 0);
        toastSpring.step(dt);

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#f4f5f8';
          ctx.fillRect(0, 0, bw, bh);

          // Soft ambient optical wallpaper blobs for rich glass refraction
          const g1 = ctx.createRadialGradient(bw * 0.28, bh * 0.34, 10, bw * 0.28, bh * 0.34, bw * 0.42);
          g1.addColorStop(0, dark ? 'rgba(56,189,248,0.22)' : 'rgba(0,122,255,0.16)');
          g1.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = g1;
          ctx.fillRect(0, 0, bw, bh);

          const g2 = ctx.createRadialGradient(bw * 0.74, bh * 0.62, 10, bw * 0.74, bh * 0.62, bw * 0.42);
          g2.addColorStop(0, dark ? 'rgba(48,209,88,0.20)' : 'rgba(52,199,89,0.16)');
          g2.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = g2;
          ctx.fillRect(0, 0, bw, bh);

          // Subtle micro optical dot grid
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.06)' : 'rgba(17,17,17,0.05)';
          const step = 22;
          for (let gx = (bw % step) * 0.5; gx < bw; gx += step) {
            for (let gy = (bh % step) * 0.5; gy < bh; gy += step) {
              ctx.beginPath();
              ctx.arc(gx, gy, 1, 0, Math.PI * 2);
              ctx.fill();
            }
          }

          // Top subtle title caption
          ctx.fillStyle = dark ? 'rgba(245,245,247,0.52)' : 'rgba(17,17,17,0.45)';
          ctx.font = '600 11px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('QUICK SHARE', lay.cx, lay.cy - lay.trayH * 0.5 - 22);

          // Tray base surface
          ctx.save();
          ctx.beginPath();
          ctx.roundRect(lay.cx - lay.trayW * 0.5, lay.cy - lay.trayH * 0.5, lay.trayW, lay.trayH, lay.trayH * 0.5);
          ctx.fillStyle = dark ? 'rgba(28,28,34,0.72)' : 'rgba(255,255,255,0.72)';
          ctx.fill();
          ctx.lineWidth = 1;
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.14)' : 'rgba(0,0,0,0.08)';
          ctx.stroke();
          ctx.restore();

          // 4 action icons + captions
          for (let i = 0; i < ACTIONS.length; i++) {
            const ax = lay.startX + i * lay.slotW;
            const isActive = i === activeIdx;
            const col = isActive ? ACTIONS[i].color : (dark ? 'rgba(245,245,247,0.74)' : 'rgba(28,28,30,0.68)');
            drawIcon(ctx, ACTIONS[i].id, ax, lay.cy - 6, col, isActive);
            ctx.fillStyle = isActive ? (dark ? '#ffffff' : '#111111') : (dark ? 'rgba(245,245,247,0.55)' : 'rgba(60,60,67,0.62)');
            ctx.font = (isActive ? '600' : '500') + ' 10.5px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(ACTIONS[i].label, ax, lay.cy + 19);
          }

          // Frosted Apple-green confirmation pill below
          const tp = FORMA.clamp(toastSpring.value, 0, 1.2);
          if (tp > 0.02) {
            const pillW = 204;
            const pillH = 34;
            const py = lay.cy + lay.trayH * 0.5 + 32 + (1 - tp) * 10;
            ctx.save();
            ctx.globalAlpha = FORMA.clamp(tp, 0, 1);
            ctx.translate(lay.cx, py);
            const sc = 0.92 + 0.08 * tp;
            ctx.scale(sc, sc);
            ctx.beginPath();
            ctx.roundRect(-pillW * 0.5, -pillH * 0.5, pillW, pillH, pillH * 0.5);
            ctx.fillStyle = dark ? 'rgba(24,38,28,0.82)' : 'rgba(255,255,255,0.86)';
            ctx.fill();
            ctx.lineWidth = 1;
            ctx.strokeStyle = accent;
            ctx.stroke();

            // Check badge
            ctx.beginPath();
            ctx.arc(-pillW * 0.5 + 19, 0, 8.5, 0, Math.PI * 2);
            ctx.fillStyle = accent;
            ctx.fill();
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            ctx.moveTo(-pillW * 0.5 + 15.5, 0.5);
            ctx.lineTo(-pillW * 0.5 + 18, 3);
            ctx.lineTo(-pillW * 0.5 + 22.8, -2.5);
            ctx.stroke();

            ctx.fillStyle = dark ? '#f5f5f7' : '#111111';
            ctx.font = '600 11.5px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
            ctx.textAlign = 'left';
            ctx.textBaseline = 'middle';
            ctx.fillText(toastText, -pillW * 0.5 + 35, 0.5);
            ctx.restore();
          }
        });

        const stretchX = 1 + Math.min(0.26, Math.abs(lensX.velocity) * 0.00055);
        const lw = (lay.slotW - 6) * lensScale.value;
        const lh = (lay.trayH - 12) * (1 / Math.sqrt(stretchX));

        surface.render(
          [
            { x: lensX.value, y: lay.cy, w: lw, h: lh, r: lh * 0.5, stretchX },
          ],
          {
            time: elapsed,
            dark,
            refract,
            smoothK,
            dispersion: 0.0095,
            tintAlpha: dark ? 0.13 : 0.14,
            accent,
          }
        );
      });
    `,
  },

  // 2. Apple Intelligence Resonance Orb Pill
  {
    slug: 'apple-glass-ai-orb',
    section: 'apple',
    group: 'apple-comms',
    titleZh: '苹果智能液态玻璃共鸣球胶囊',
    titleEn: 'Apple Intelligence Resonance Orb Pill',
    summaryZh: '磨砂玻璃胶囊内嵌流体虹彩共鸣晶球，随语音指令节奏呼吸、荡漾与扩张，点击即可触发声波共鸣脉冲。',
    summaryEn: 'Frosted glass capsule housing a glowing fluid iridescent orb that breathes, ripples, and expands with voice prompt cadence; click to trigger a prompt pulse.',
    tags: ['液态玻璃', '苹果风', 'WebGL2', '光学晶球'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '虹彩主色', labelEn: 'Orb Accent', type: 'color', defaultValue: '#a855f7' },
      { key: 'refract', labelZh: '晶球折射', labelEn: 'Refraction', type: 'range', defaultValue: 0.052, min: 0.02, max: 0.085, step: 0.002 },
      { key: 'promptText', labelZh: '提示文案', labelEn: 'Prompt Text', type: 'text', defaultValue: 'Summarize unread mail' },
    ],
    designNotes: {
      intentZh: '以多叶虹彩梯度与圆形 SDF 光学晶球演绎 Apple Intelligence 的语音呼吸与声场共鸣。',
      intentEn: 'Combines multi-lobe iridescent fluid gradients with a circular SDF optical orb for Apple Intelligence voice presence.',
      useCasesZh: ['系统级 AI 语音助手入口', '智能摘要与写作浮层胶囊'],
      useCasesEn: ['System-wide AI assistant capsule', 'Smart summary and writing overlay pill'],
      engineeringZh: ['双 SDF 实体（胶囊 + 晶球）平滑融合', '点击触发冲击波弹簧脉冲与语料切换'],
      engineeringEn: ['Dual SDF primitives (capsule + crystal orb) blended via smooth-min', 'Click triggers damped shockwave impulse and cadence boost'],
    },
    html: '<canvas id="lg-ai-orb" class="lg-canvas"></canvas>',
    css: '.lg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; }',
    js: `
      const canvas = document.getElementById('lg-ai-orb');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2500);

      const PHRASES = [
        'Summarize unread mail',
        'Schedule sync at 3:30 PM',
        'Draft polite follow-up',
        'Compare flight options',
      ];
      let phraseIdx = 0;
      let ripplePhase = 0;
      let lastAutoPulse = 0;

      const pulseSpring = new FORMA.Spring(0, { stiffness: 210, damping: 14 });
      const pillExpand = new FORMA.Spring(0, { stiffness: 240, damping: 20 });

      function triggerPulse() {
        pulseSpring.impulse(7.5);
        pillExpand.impulse(3.5);
        ripplePhase = 1.0;
        phraseIdx = (phraseIdx + 1) % PHRASES.length;
      }

      canvas.addEventListener('pointerdown', () => {
        idle.markInput();
        triggerPulse();
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const { width: w, height: h } = surface.resize();
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#a855f7');
        const refract = Number(FORMA.params.refract ?? 0.052);
        const customPrompt = String(FORMA.params.promptText || '');

        if (idle.idle && elapsed - lastAutoPulse > 2.4) {
          lastAutoPulse = elapsed;
          triggerPulse();
        }

        pulseSpring.set(0);
        pulseSpring.step(dt);
        pillExpand.set(0);
        pillExpand.step(dt);
        ripplePhase = Math.max(0, ripplePhase - Math.max(0, dt) * 1.15);

        const cx = w * 0.5;
        const cy = h * 0.5;
        const breathe = Math.sin(elapsed * 2.4) * 0.5 + 0.5;
        const energy = FORMA.clamp(0.28 + breathe * 0.25 + Math.abs(pulseSpring.value) * 0.9, 0, 1.4);
        const pillW = Math.min(344, w - 48) + pillExpand.value * 14;
        const pillH = 74 + Math.abs(pulseSpring.value) * 5;
        const orbX = cx - pillW * 0.5 + 39;
        const orbY = cy;
        const orbR = 23 + breathe * 2.2 + Math.max(0, pulseSpring.value) * 6;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#f4f5f8';
          ctx.fillRect(0, 0, bw, bh);

          // Iridescent ambient aura behind capsule
          const auraR = 135 + energy * 35;
          const ag = ctx.createRadialGradient(orbX + 26, orbY, 8, cx, cy, auraR);
          ag.addColorStop(0, dark ? 'rgba(168,85,247,0.34)' : 'rgba(168,85,247,0.22)');
          ag.addColorStop(0.5, dark ? 'rgba(56,189,248,0.18)' : 'rgba(56,189,248,0.14)');
          ag.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = ag;
          ctx.fillRect(0, 0, bw, bh);

          // Expanding resonance ripple ring
          if (ripplePhase > 0.01) {
            const rr = orbR + (1 - ripplePhase) * 95;
            ctx.save();
            ctx.beginPath();
            ctx.arc(orbX, orbY, rr, 0, Math.PI * 2);
            ctx.strokeStyle = accent;
            ctx.globalAlpha = ripplePhase * 0.42;
            ctx.lineWidth = 2;
            ctx.stroke();
            ctx.restore();
          }

          // Capsule backdrop
          ctx.save();
          ctx.beginPath();
          ctx.roundRect(cx - pillW * 0.5, cy - pillH * 0.5, pillW, pillH, pillH * 0.5);
          ctx.fillStyle = dark ? 'rgba(22,22,28,0.78)' : 'rgba(255,255,255,0.78)';
          ctx.fill();
          ctx.lineWidth = 1.1;
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.16)' : 'rgba(0,0,0,0.08)';
          ctx.stroke();
          ctx.restore();

          // Fluid iridescent orb inside capsule
          ctx.save();
          ctx.beginPath();
          ctx.arc(orbX, orbY, orbR, 0, Math.PI * 2);
          ctx.clip();

          const baseGrad = ctx.createRadialGradient(orbX - 6, orbY - 7, 2, orbX, orbY, orbR * 1.15);
          baseGrad.addColorStop(0, '#ffffff');
          baseGrad.addColorStop(0.32, '#38bdf8');
          baseGrad.addColorStop(0.68, accent);
          baseGrad.addColorStop(1, '#fb7185');
          ctx.fillStyle = baseGrad;
          ctx.fillRect(orbX - orbR - 2, orbY - orbR - 2, orbR * 2 + 4, orbR * 2 + 4);

          const lobes = [
            { col: 'rgba(56,189,248,0.85)', ang: elapsed * 1.7, dist: 7, r: 15 },
            { col: 'rgba(251,113,133,0.82)', ang: -elapsed * 1.35 + 2.1, dist: 8, r: 14 },
            { col: 'rgba(250,204,21,0.65)', ang: elapsed * 2.1 + 4.0, dist: 6, r: 11 },
          ];
          for (let i = 0; i < lobes.length; i++) {
            const lb = lobes[i];
            const lx = orbX + Math.cos(lb.ang) * lb.dist;
            const ly = orbY + Math.sin(lb.ang) * lb.dist;
            const lg = ctx.createRadialGradient(lx, ly, 1, lx, ly, lb.r);
            lg.addColorStop(0, lb.col);
            lg.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.fillStyle = lg;
            ctx.beginPath();
            ctx.arc(lx, ly, lb.r, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();

          // Prompt text + live voice cadence bars
          const textX = orbX + 36;
          const displayText = phraseIdx === 0 && customPrompt ? customPrompt : PHRASES[phraseIdx];
          ctx.fillStyle = dark ? '#f5f5f7' : '#111111';
          ctx.font = '600 13px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.fillText(displayText.slice(0, 24), textX, cy - 8);

          ctx.fillStyle = dark ? 'rgba(245,245,247,0.56)' : 'rgba(60,60,67,0.62)';
          ctx.font = '500 10.5px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          ctx.fillText('Apple Intelligence · Listening', textX, cy + 12);

          // Cadence bars on right edge
          const barsX = cx + pillW * 0.5 - 56;
          for (let b = 0; b < 5; b++) {
            const wave = Math.sin(elapsed * 6.5 + b * 1.15) * 0.5 + 0.5;
            const bhBar = 6 + wave * (14 + energy * 10);
            ctx.fillStyle = b % 2 === 0 ? accent : '#38bdf8';
            ctx.beginPath();
            ctx.roundRect(barsX + b * 7, cy - bhBar * 0.5, 3.6, bhBar, 2);
            ctx.fill();
          }
        });

        surface.render(
          [
            { x: cx, y: cy, w: pillW, h: pillH, r: pillH * 0.5 },
            { x: orbX, y: orbY, r: orbR + 3, circle: true },
          ],
          {
            time: elapsed,
            dark,
            refract,
            smoothK: 0.028,
            dispersion: 0.011,
            tintAlpha: dark ? 0.11 : 0.12,
            accent,
          }
        );
      });
    `,
  },

  // 3. Incoming Call Answer Pill
  {
    slug: 'apple-glass-call-pill',
    section: 'apple',
    group: 'apple-comms',
    titleZh: '苹果液态玻璃来电接听胶囊',
    titleEn: 'Incoming Call Answer Pill',
    summaryZh: '紧凑磨砂来电胶囊内置实时语音波形与可交互绿/红液态玻璃接听挂断按钮，点击平滑变形为通话计时态。',
    summaryEn: 'Compact frosted incoming call pill with animated caller waveform and interactive Accept (green) / Decline (red) liquid glass buttons that morph into an active call timer.',
    tags: ['液态玻璃', '苹果风', 'WebGL2', 'iOS 交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '接听高光', labelEn: 'Accept Accent', type: 'color', defaultValue: '#34c759' },
      { key: 'refract', labelZh: '折射强度', labelEn: 'Refraction', type: 'range', defaultValue: 0.044, min: 0.02, max: 0.08, step: 0.002 },
      { key: 'caller', labelZh: '来电人', labelEn: 'Caller Name', type: 'text', defaultValue: 'Elena Lin' },
    ],
    designNotes: {
      intentZh: '将来电提醒与通话中状态收束于一枚连续变形的液态玻璃胶囊，避免页面跳跃。',
      intentEn: 'Unifies incoming alert and active call controls inside one continuously morphing Liquid Glass pill.',
      useCasesZh: ['桌面/移动顶部悬浮来电条', 'VoIP 与协作语音通话胶囊'],
      useCasesEn: ['Floating top incoming call banner', 'VoIP and team voice call pill'],
      engineeringZh: ['弹簧插值驱动胶囊宽度与按钮位移', '等宽数字通话计时器与实时声波可视化'],
      engineeringEn: ['Spring-interpolated pill width and button choreography', 'Tabular-nums live call timer with animated audio waveform'],
    },
    html: '<canvas id="lg-call" class="lg-canvas"></canvas>',
    css: '.lg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; }',
    js: `
      const canvas = document.getElementById('lg-call');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2600);

      let inCall = false;
      let callSec = 0;
      let idleCycleT = 0;
      const morph = new FORMA.Spring(0, { stiffness: 250, damping: 23 });
      const ringPulse = new FORMA.Spring(0, { stiffness: 220, damping: 14 });

      function getButtons(w, h, m) {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const pillW = FORMA.lerp(Math.min(362, w - 38), Math.min(324, w - 50), m);
        const pillH = 76;
        const rightX = cx + pillW * 0.5 - 36;
        const declineX = FORMA.lerp(rightX - 52, rightX, m);
        const acceptX = rightX;
        return { cx, cy, pillW, pillH, declineX, acceptX };
      }

      canvas.addEventListener('pointerdown', (e) => {
        const rect = canvas.getBoundingClientRect();
        const px = e.clientX - rect.left;
        const py = e.clientY - rect.top;
        const lay = getButtons(rect.width, rect.height, morph.value);
        idle.markInput();
        if (!inCall) {
          if (Math.hypot(px - lay.acceptX, py - lay.cy) < 28) {
            inCall = true;
            callSec = 0;
            ringPulse.impulse(4);
          } else if (Math.hypot(px - lay.declineX, py - lay.cy) < 28) {
            ringPulse.impulse(-5);
          } else {
            inCall = true;
            callSec = 0;
          }
        } else {
          inCall = false;
          callSec = 0;
          ringPulse.impulse(-3);
        }
      });

      function formatTime(sec) {
        const m = Math.floor(sec / 60);
        const s = Math.floor(sec % 60);
        return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
      }

      function drawPhoneGlyph(ctx, x, y, rot) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rot);
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2.2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(0, 4, 8, Math.PI * 1.18, Math.PI * 1.82);
        ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.roundRect(-9.5, -1.5, 4.5, 5, 1.8);
        ctx.roundRect(5, -1.5, 4.5, 5, 1.8);
        ctx.fill();
        ctx.restore();
      }

      FORMA.createLoop(({ dt, elapsed }) => {
        const { width: w, height: h } = surface.resize();
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#34c759');
        const refract = Number(FORMA.params.refract ?? 0.044);
        const caller = String(FORMA.params.caller || 'Elena Lin');

        if (idle.idle) {
          idleCycleT += dt;
          const phase = idleCycleT % 6.0;
          const wantCall = phase >= 2.3 && phase < 5.3;
          if (wantCall !== inCall) {
            inCall = wantCall;
            if (inCall) callSec = 12;
          }
        }

        if (inCall) callSec += dt;
        morph.set(inCall ? 1 : 0);
        const m = morph.step(dt);
        ringPulse.set(0);
        ringPulse.step(dt);

        const lay = getButtons(w, h, m);
        const ringWave = !inCall ? (Math.sin(elapsed * 5.2) * 0.5 + 0.5) : 0;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#f4f5f8';
          ctx.fillRect(0, 0, bw, bh);

          // Ambient soft glow
          const glowCol = inCall
            ? (dark ? 'rgba(48,209,88,0.22)' : 'rgba(52,199,89,0.18)')
            : (dark ? 'rgba(10,132,255,0.20)' : 'rgba(0,122,255,0.14)');
          const ag = ctx.createRadialGradient(lay.cx, lay.cy, 12, lay.cx, lay.cy, 180);
          ag.addColorStop(0, glowCol);
          ag.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = ag;
          ctx.fillRect(0, 0, bw, bh);

          // Pill shell
          ctx.save();
          ctx.beginPath();
          ctx.roundRect(lay.cx - lay.pillW * 0.5, lay.cy - lay.pillH * 0.5, lay.pillW, lay.pillH, lay.pillH * 0.5);
          ctx.fillStyle = dark ? 'rgba(26,26,32,0.82)' : 'rgba(255,255,255,0.82)';
          ctx.fill();
          ctx.lineWidth = 1;
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.08)';
          ctx.stroke();
          ctx.restore();

          // Avatar badge
          const avX = lay.cx - lay.pillW * 0.5 + 38;
          const avGrad = ctx.createLinearGradient(avX - 20, lay.cy - 20, avX + 20, lay.cy + 20);
          avGrad.addColorStop(0, '#38bdf8');
          avGrad.addColorStop(1, '#6366f1');
          ctx.beginPath();
          ctx.arc(avX, lay.cy, 22, 0, Math.PI * 2);
          ctx.fillStyle = avGrad;
          ctx.fill();

          const initials = caller.split(' ').map((s) => s[0] || '').join('').slice(0, 2).toUpperCase() || 'EL';
          ctx.fillStyle = '#ffffff';
          ctx.font = '700 13px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(initials, avX, lay.cy + 0.5);

          // Caller text & live status
          const infoX = avX + 34;
          ctx.textAlign = 'left';
          ctx.fillStyle = dark ? '#f5f5f7' : '#111111';
          ctx.font = '600 14px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          ctx.fillText(caller.slice(0, 14), infoX, lay.cy - 9);

          ctx.fillStyle = inCall ? accent : (dark ? 'rgba(245,245,247,0.58)' : 'rgba(60,60,67,0.65)');
          ctx.font = '600 11.5px "SF Mono", ui-monospace, monospace';
          ctx.fillText(inCall ? ('HD · ' + formatTime(callSec)) : 'iPhone Audio', infoX, lay.cy + 11);

          // Waveform bars
          const wfX = lay.cx + 12;
          for (let i = 0; i < 6; i++) {
            const amp = inCall ? (0.3 + 0.7 * (Math.sin(elapsed * 8 + i * 1.1) * 0.5 + 0.5)) : (0.2 + 0.45 * (Math.sin(elapsed * 4 + i * 0.9) * 0.5 + 0.5));
            const bhBar = 5 + amp * 16;
            ctx.fillStyle = inCall ? accent : (dark ? 'rgba(255,255,255,0.34)' : 'rgba(17,17,17,0.24)');
            ctx.beginPath();
            ctx.roundRect(wfX + i * 6, lay.cy - bhBar * 0.5, 3, bhBar, 1.5);
            ctx.fill();
          }

          // Decline / End Call button (red)
          ctx.beginPath();
          ctx.arc(lay.declineX, lay.cy, 21, 0, Math.PI * 2);
          ctx.fillStyle = '#ff3b30';
          ctx.fill();
          drawPhoneGlyph(ctx, lay.declineX, lay.cy + 1, Math.PI);

          // Accept button (green) fades out smoothly as morph -> 1
          if (1 - m > 0.04) {
            ctx.save();
            ctx.globalAlpha = FORMA.clamp(1 - m * 1.2, 0, 1);
            const ar = 21 + ringWave * 2.2;
            ctx.beginPath();
            ctx.arc(lay.acceptX, lay.cy, ar, 0, Math.PI * 2);
            ctx.fillStyle = accent;
            ctx.fill();
            drawPhoneGlyph(ctx, lay.acceptX, lay.cy - 1, -0.45);
            ctx.restore();
          }
        });

        const lenses = [
          { x: lay.cx, y: lay.cy, w: lay.pillW, h: lay.pillH, r: lay.pillH * 0.5 },
          { x: lay.declineX, y: lay.cy, r: 22, circle: true },
        ];
        if (1 - m > 0.15) {
          lenses.push({ x: lay.acceptX, y: lay.cy, r: 22 + ringWave * 2, circle: true });
        }

        surface.render(lenses, {
          time: elapsed,
          dark,
          refract,
          smoothK: 0.018,
          dispersion: 0.0085,
          tintAlpha: dark ? 0.12 : 0.13,
          accent: inCall ? accent : '#007aff',
        });
      });
    `,
  },

  // 4. Bilingual Live Translate Card
  {
    slug: 'apple-glass-translate-bar',
    section: 'apple',
    group: 'apple-comms',
    titleZh: '苹果液态玻璃双语实时翻译卡片',
    titleEn: 'Bilingual Live Translate Card',
    summaryZh: '双窗格磨砂玻璃卡片实时呈现中英双语对照，点击或自动循环时触发折射光学透镜横向扫光切换语种。',
    summaryEn: 'Dual-pane frosted glass card translating EN <-> ZH live with an animated language-swap refraction lens sweep on click or cycle.',
    tags: ['液态玻璃', '苹果风', 'WebGL2'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '语种强调色', labelEn: 'Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'refract', labelZh: '扫光折射率', labelEn: 'Sweep Refraction', type: 'range', defaultValue: 0.05, min: 0.02, max: 0.085, step: 0.002 },
      { key: 'autoCycle', labelZh: '自动循环语料', labelEn: 'Auto Cycle', type: 'toggle', defaultValue: true },
    ],
    designNotes: {
      intentZh: '用一枚横扫双语文本区的凸面折射透镜表达实时翻译的光学转译过程。',
      intentEn: 'Visualizes real-time translation through a convex refraction lens sweeping across bilingual typography.',
      useCasesZh: ['跨语种即时对话翻译卡', '旅行与会议双语字幕浮层'],
      useCasesEn: ['Live conversation translator card', 'Travel and meeting bilingual subtitle overlay'],
      engineeringZh: ['透镜扫过中点瞬间平滑替换译文与语向', '双层卡片与中央交换胶囊共享统一光学舞台'],
      engineeringEn: ['Swaps active phrase cleanly at mid-sweep', 'Unified optical canvas for dual panes and swap badge'],
    },
    html: '<canvas id="lg-translate" class="lg-canvas"></canvas>',
    css: '.lg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; }',
    js: `
      const canvas = document.getElementById('lg-translate');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2500);

      const PAIRS = [
        { en: 'Where is the boarding gate?', zh: '请问登机口在哪里？' },
        { en: 'Two iced oat lattes, please.', zh: '请给我两杯冰燕麦拿铁。' },
        { en: 'Meet me by the glass pavilion.', zh: '我们在玻璃展馆旁见。' },
        { en: 'Light bends through liquid glass.', zh: '光线在液态玻璃中折射。' },
      ];

      let pairIdx = 0;
      let reversed = false;
      let sweepT = 0;
      let swappedMid = false;
      let lastAuto = 0;

      function triggerSwap(nextPhrase) {
        sweepT = 0.001;
        swappedMid = false;
        if (nextPhrase) {
          pairIdx = (pairIdx + 1) % PAIRS.length;
        } else {
          reversed = !reversed;
        }
      }

      canvas.addEventListener('pointerdown', () => {
        idle.markInput();
        triggerSwap(false);
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const { width: w, height: h } = surface.resize();
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#007aff');
        const refract = Number(FORMA.params.refract ?? 0.05);
        const autoCycle = FORMA.params.autoCycle !== false;

        if (idle.idle && autoCycle && elapsed - lastAuto > 2.35) {
          lastAuto = elapsed;
          triggerSwap(true);
        }

        if (sweepT > 0) {
          sweepT += dt * 1.35;
          if (sweepT >= 0.5 && !swappedMid) {
            swappedMid = true;
          }
          if (sweepT >= 1.0) {
            sweepT = 0;
          }
        }

        const cx = w * 0.5;
        const cy = h * 0.5;
        const cardW = Math.min(378, w - 40);
        const cardH = 152;
        const topY = cy - cardH * 0.5;
        const pair = PAIRS[pairIdx];
        const srcLang = reversed ? 'ZH · 简体中文' : 'EN · ENGLISH';
        const dstLang = reversed ? 'EN · ENGLISH' : 'ZH · 简体中文';
        const srcText = reversed ? pair.zh : pair.en;
        const dstText = reversed ? pair.en : pair.zh;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#f4f5f8';
          ctx.fillRect(0, 0, bw, bh);

          const g1 = ctx.createRadialGradient(cx - 110, cy - 45, 8, cx - 110, cy - 45, 190);
          g1.addColorStop(0, dark ? 'rgba(10,132,255,0.22)' : 'rgba(0,122,255,0.16)');
          g1.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = g1;
          ctx.fillRect(0, 0, bw, bh);

          const g2 = ctx.createRadialGradient(cx + 120, cy + 50, 8, cx + 120, cy + 50, 180);
          g2.addColorStop(0, dark ? 'rgba(94,92,230,0.22)' : 'rgba(88,86,214,0.14)');
          g2.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = g2;
          ctx.fillRect(0, 0, bw, bh);

          // Card surface
          ctx.save();
          ctx.beginPath();
          ctx.roundRect(cx - cardW * 0.5, topY, cardW, cardH, 24);
          ctx.fillStyle = dark ? 'rgba(24,24,30,0.82)' : 'rgba(255,255,255,0.84)';
          ctx.fill();
          ctx.lineWidth = 1;
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.08)';
          ctx.stroke();

          // Divider hairline
          ctx.beginPath();
          ctx.moveTo(cx - cardW * 0.5 + 20, cy);
          ctx.lineTo(cx + cardW * 0.5 - 20, cy);
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.07)';
          ctx.stroke();

          // Top pane text
          const padX = cx - cardW * 0.5 + 24;
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = dark ? 'rgba(245,245,247,0.52)' : 'rgba(60,60,67,0.56)';
          ctx.font = '700 10px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          ctx.fillText(srcLang, padX, topY + 24);

          ctx.fillStyle = dark ? '#f5f5f7' : '#111111';
          ctx.font = '600 15.5px -apple-system, BlinkMacSystemFont, "SF Pro Display", "PingFang SC", sans-serif';
          ctx.fillText(srcText, padX, topY + 50);

          // Bottom pane translated text
          ctx.fillStyle = accent;
          ctx.font = '700 10px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          ctx.fillText(dstLang, padX, cy + 24);

          ctx.fillStyle = accent;
          ctx.font = '600 16.5px -apple-system, BlinkMacSystemFont, "SF Pro Display", "PingFang SC", sans-serif';
          ctx.fillText(dstText, padX, cy + 51);

          // Swap badge on right side of divider
          const bx = cx + cardW * 0.5 - 42;
          ctx.beginPath();
          ctx.arc(bx, cy, 16, 0, Math.PI * 2);
          ctx.fillStyle = accent;
          ctx.fill();
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 1.8;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(bx - 5, cy - 3);
          ctx.lineTo(bx + 5, cy - 3);
          ctx.lineTo(bx + 2.5, cy - 5.8);
          ctx.moveTo(bx + 5, cy + 3);
          ctx.lineTo(bx - 5, cy + 3);
          ctx.lineTo(bx - 2.5, cy + 5.8);
          ctx.stroke();
          ctx.restore();
        });

        const sweepEased = sweepT > 0 ? FORMA.smoothstep(0, 1, sweepT) : (0.5 + Math.sin(elapsed * 0.9) * 0.36);
        const lensX = FORMA.lerp(cx - cardW * 0.44, cx + cardW * 0.44, sweepEased);
        const lensW = sweepT > 0 ? 74 : 58;
        const lensH = cardH - 18;

        surface.render(
          [
            { x: lensX, y: cy, w: lensW, h: lensH, r: 24, stretchX: sweepT > 0 ? 1.16 : 1.0 },
          ],
          {
            time: elapsed,
            dark,
            refract,
            smoothK: 0.02,
            dispersion: 0.011,
            tintAlpha: dark ? 0.1 : 0.11,
            accent,
          }
        );
      });
    `,
  },

  // 5. Typing Indicator Bubble
  {
    slug: 'apple-glass-typing-bubble',
    section: 'apple',
    group: 'apple-comms',
    titleZh: '苹果液态玻璃输入态气泡',
    titleEn: 'Typing Indicator Bubble',
    summaryZh: '圆润磨砂聊天气泡内嵌三枚相位错落的折射玻璃球，借助 WebGL2 SDF 平滑最小函数呈现液态融合光泽。',
    summaryEn: 'Rounded frosted chat tail bubble with three phase-offset refractive glass spheres bobbing smoothly with SDF smooth-min merge sheen.',
    tags: ['液态玻璃', '苹果风', 'WebGL2', 'SDF融合'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '气泡主色', labelEn: 'Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'refract', labelZh: '折射强度', labelEn: 'Refraction', type: 'range', defaultValue: 0.055, min: 0.02, max: 0.09, step: 0.002 },
      { key: 'smoothK', labelZh: 'SDF 融合系数', labelEn: 'SDF Merge', type: 'range', defaultValue: 0.042, min: 0.01, max: 0.075, step: 0.002 },
    ],
    designNotes: {
      intentZh: '把经典的 iMessage 三点输入态升级为物理折射与 SDF 液态融合的玻璃微粒。',
      intentEn: 'Elevates the iconic three-dot typing bubble with physical refraction and SDF metaball fusion.',
      useCasesZh: ['即时通讯对话流输入态', 'AI 对话思考与生成中提示'],
      useCasesEn: ['Messaging stream typing indicator', 'AI assistant thinking & streaming badge'],
      engineeringZh: ['四枚 SDF 图元（气泡主体 + 三颗波动球）实时平滑求并', '指针靠近时施加柔和磁吸扰动'],
      engineeringEn: ['Four SDF primitives (bubble + three phase-offset spheres) fused via smin', 'Pointer proximity introduces soft spring attraction'],
    },
    html: '<canvas id="lg-typing" class="lg-canvas"></canvas>',
    css: '.lg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; }',
    js: `
      const canvas = document.getElementById('lg-typing');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2200);

      let ptrX = 0;
      let ptrY = 0;
      let ptrIn = false;
      const bounce = new FORMA.Spring(0, { stiffness: 260, damping: 12 });

      canvas.addEventListener('pointermove', (e) => {
        const r = canvas.getBoundingClientRect();
        ptrX = e.clientX - r.left;
        ptrY = e.clientY - r.top;
        ptrIn = true;
        idle.markInput();
      });
      canvas.addEventListener('pointerleave', () => { ptrIn = false; });
      canvas.addEventListener('pointerdown', () => {
        idle.markInput();
        bounce.impulse(14);
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const { width: w, height: h } = surface.resize();
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#007aff');
        const refract = Number(FORMA.params.refract ?? 0.055);
        const smoothK = Number(FORMA.params.smoothK ?? 0.042);

        bounce.set(0);
        const bVal = bounce.step(dt);

        const cx = w * 0.5;
        const cy = h * 0.56;
        const bubW = 166;
        const bubH = 74;

        const dots = [];
        for (let i = 0; i < 3; i++) {
          const baseX = cx + (i - 1) * 38;
          const phase = elapsed * 4.4 - i * 0.72;
          let dx = baseX;
          let dy = cy + Math.sin(phase) * 9.5 + bVal * (i === 1 ? -1.4 : -0.8);
          if (ptrIn) {
            const ox = ptrX - dx;
            const oy = ptrY - dy;
            const dist = Math.hypot(ox, oy) + 1;
            const pull = Math.min(10, 260 / dist);
            dx += (ox / dist) * pull * 0.4;
            dy += (oy / dist) * pull * 0.4;
          }
          dots.push({ x: dx, y: dy, r: 12.5 + Math.sin(phase) * 1.8 });
        }

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#f4f5f8';
          ctx.fillRect(0, 0, bw, bh);

          // Soft ambient color field
          const ag = ctx.createRadialGradient(cx, cy - 10, 12, cx, cy, 175);
          ag.addColorStop(0, dark ? 'rgba(10,132,255,0.22)' : 'rgba(0,122,255,0.16)');
          ag.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = ag;
          ctx.fillRect(0, 0, bw, bh);

          // Context outgoing message bubble above for iMessage authenticity
          const msgW = 210;
          const msgH = 38;
          const msgX = cx + 48 - msgW * 0.5;
          const msgY = cy - bubH * 0.5 - 56;
          ctx.beginPath();
          ctx.roundRect(msgX, msgY, msgW, msgH, 19);
          ctx.fillStyle = accent;
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.font = '500 12.5px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('On my way to the studio!', msgX + msgW * 0.5, msgY + msgH * 0.5 + 0.5);

          // Chat bubble tail droplets
          ctx.fillStyle = dark ? 'rgba(44,44,52,0.85)' : 'rgba(255,255,255,0.9)';
          ctx.beginPath();
          ctx.arc(cx - bubW * 0.5 + 14, cy + bubH * 0.5 - 4, 10, 0, Math.PI * 2);
          ctx.fill();
          ctx.beginPath();
          ctx.arc(cx - bubW * 0.5 + 2, cy + bubH * 0.5 + 9, 5.5, 0, Math.PI * 2);
          ctx.fill();

          // Main frosted bubble container
          ctx.beginPath();
          ctx.roundRect(cx - bubW * 0.5, cy - bubH * 0.5, bubW, bubH, bubH * 0.5);
          ctx.fillStyle = dark ? 'rgba(34,34,42,0.82)' : 'rgba(255,255,255,0.84)';
          ctx.fill();
          ctx.lineWidth = 1;
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.16)' : 'rgba(0,0,0,0.08)';
          ctx.stroke();

          // Subtle colored cores inside each sphere for refractive color richness
          for (let i = 0; i < dots.length; i++) {
            const d = dots[i];
            const dg = ctx.createRadialGradient(d.x - 3, d.y - 3, 1, d.x, d.y, d.r);
            dg.addColorStop(0, dark ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.95)');
            dg.addColorStop(0.55, accent);
            dg.addColorStop(1, dark ? 'rgba(10,132,255,0.2)' : 'rgba(0,122,255,0.18)');
            ctx.beginPath();
            ctx.arc(d.x, d.y, d.r * 0.78, 0, Math.PI * 2);
            ctx.fillStyle = dg;
            ctx.fill();
          }
        });

        surface.render(
          [
            { x: cx, y: cy, w: bubW, h: bubH, r: bubH * 0.5 },
            { x: dots[0].x, y: dots[0].y, r: dots[0].r, circle: true },
            { x: dots[1].x, y: dots[1].y, r: dots[1].r, circle: true },
            { x: dots[2].x, y: dots[2].y, r: dots[2].r, circle: true },
          ],
          {
            time: elapsed,
            dark,
            refract,
            smoothK,
            dispersion: 0.011,
            tintAlpha: dark ? 0.14 : 0.15,
            accent,
          }
        );
      });
    `,
  },

  // 6. AirDrop Orbit Transfer
  {
    slug: 'apple-glass-airdrop-orbit',
    section: 'apple',
    group: 'apple-comms',
    titleZh: '苹果液态玻璃 AirDrop 隔空投送轨道',
    titleEn: 'AirDrop Orbit Transfer',
    summaryZh: '同心玻璃雷达轨道环绕多台 Apple 设备徽章，点击任意设备即启动径向液态进度环完成隔空投送。',
    summaryEn: 'Concentric radar glass rings with orbiting device badges and a radial liquid transfer fill ring on selection.',
    tags: ['液态玻璃', '苹果风', 'WebGL2', 'iOS 交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '传输光环色', labelEn: 'Transfer Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'refract', labelZh: '透镜折射', labelEn: 'Refraction', type: 'range', defaultValue: 0.046, min: 0.02, max: 0.08, step: 0.002 },
      { key: 'orbitSpeed', labelZh: '轨道转速', labelEn: 'Orbit Speed', type: 'range', defaultValue: 1.0, min: 0.2, max: 2.2, step: 0.1 },
    ],
    designNotes: {
      intentZh: '以雷达波纹、公转设备节点和径向进度环呈现 AirDrop 近场互联的空间直觉。',
      intentEn: 'Expresses AirDrop spatial proximity with concentric radar rings, orbiting device nodes, and radial transfer fill.',
      useCasesZh: ['近场文件投送面板', '多设备协同发现雷达'],
      useCasesEn: ['Nearby file transfer sheet', 'Multi-device discovery radar'],
      engineeringZh: ['中心源节点与选中目标节点双圆形 SDF 晶球', '点击命中检测支持随时切换投送目标'],
      engineeringEn: ['Dual circular SDF lenses on sender hub and selected receiver', 'Hit-tested orbiting badges trigger fresh radial liquid transfer'],
    },
    html: '<canvas id="lg-airdrop" class="lg-canvas"></canvas>',
    css: '.lg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; }',
    js: `
      const canvas = document.getElementById('lg-airdrop');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2600);

      const DEVICES = [
        { name: 'MacBook Pro', short: 'MBP', offset: 0.1, ring: 92 },
        { name: 'iPad Air', short: 'iPad', offset: 2.25, ring: 104 },
        { name: 'Studio Display', short: 'Mac', offset: 4.35, ring: 96 },
      ];

      let activeIdx = 0;
      let progress = 0.25;
      let sentHold = 0;
      let angleBase = 0;
      const lensX = new FORMA.Spring(0, { stiffness: 200, damping: 22 });
      const lensY = new FORMA.Spring(0, { stiffness: 200, damping: 22 });
      let inited = false;

      function getPositions(w, h) {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const scale = Math.min(1, (Math.min(w, h) - 32) / 270);
        return {
          cx,
          cy,
          scale,
          nodes: DEVICES.map((d) => {
            const a = angleBase + d.offset;
            const r = d.ring * scale;
            return {
              x: cx + Math.cos(a) * r * 1.18,
              y: cy + Math.sin(a) * r * 0.86,
              name: d.name,
              short: d.short,
            };
          }),
        };
      }

      canvas.addEventListener('pointerdown', (e) => {
        const rect = canvas.getBoundingClientRect();
        const px = e.clientX - rect.left;
        const py = e.clientY - rect.top;
        const pos = getPositions(rect.width, rect.height);
        idle.markInput();
        let best = (activeIdx + 1) % DEVICES.length;
        let bestDist = 48;
        for (let i = 0; i < pos.nodes.length; i++) {
          const d = Math.hypot(px - pos.nodes[i].x, py - pos.nodes[i].y);
          if (d < bestDist) {
            bestDist = d;
            best = i;
          }
        }
        activeIdx = best;
        progress = 0.02;
        sentHold = 0;
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const { width: w, height: h } = surface.resize();
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#007aff');
        const refract = Number(FORMA.params.refract ?? 0.046);
        const orbitSpeed = Number(FORMA.params.orbitSpeed ?? 1.0);

        angleBase += dt * 0.42 * orbitSpeed;
        if (progress < 1) {
          progress = Math.min(1, progress + dt * 0.44);
        } else {
          sentHold += dt;
          if (idle.idle && sentHold > 1.0) {
            activeIdx = (activeIdx + 1) % DEVICES.length;
            progress = 0;
            sentHold = 0;
          }
        }

        const pos = getPositions(w, h);
        const target = pos.nodes[activeIdx];
        if (!inited) {
          lensX.snap(target.x);
          lensY.snap(target.y);
          inited = true;
        } else {
          lensX.set(target.x);
          lensY.set(target.y);
        }
        lensX.step(dt);
        lensY.step(dt);

        const isSent = progress >= 0.999;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#f4f5f8';
          ctx.fillRect(0, 0, bw, bh);

          // Concentric radar waves
          for (let r = 1; r <= 3; r++) {
            const rad = (r * 44 + ((elapsed * 22) % 44)) * pos.scale;
            const alpha = Math.max(0, 1 - rad / (165 * pos.scale));
            ctx.beginPath();
            ctx.ellipse(pos.cx, pos.cy, rad * 1.18, rad * 0.86, 0, 0, Math.PI * 2);
            ctx.strokeStyle = dark ? 'rgba(56,189,248,' + (alpha * 0.25) + ')' : 'rgba(0,122,255,' + (alpha * 0.22) + ')';
            ctx.lineWidth = 1.2;
            ctx.stroke();
          }

          // Static orbital guide rings
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.09)' : 'rgba(17,17,17,0.07)';
          ctx.lineWidth = 1;
          [56, 98].forEach((rr) => {
            ctx.beginPath();
            ctx.ellipse(pos.cx, pos.cy, rr * pos.scale * 1.18, rr * pos.scale * 0.86, 0, 0, Math.PI * 2);
            ctx.stroke();
          });

          // Beam line to active device
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(pos.cx, pos.cy);
          ctx.lineTo(target.x, target.y);
          ctx.strokeStyle = isSent ? '#34c759' : accent;
          ctx.globalAlpha = 0.45;
          ctx.lineWidth = 2;
          ctx.setLineDash([4, 5]);
          ctx.lineDashOffset = -elapsed * 28;
          ctx.stroke();
          ctx.restore();

          // Central AirDrop hub
          const hubR = 34 * pos.scale;
          ctx.beginPath();
          ctx.arc(pos.cx, pos.cy, hubR, 0, Math.PI * 2);
          ctx.fillStyle = dark ? 'rgba(28,28,36,0.86)' : 'rgba(255,255,255,0.88)';
          ctx.fill();

          // AirDrop arcs inside hub
          ctx.strokeStyle = accent;
          ctx.lineWidth = 2.1;
          ctx.lineCap = 'round';
          for (let a = 1; a <= 3; a++) {
            ctx.beginPath();
            ctx.arc(pos.cx, pos.cy + 1, a * 5.2 * pos.scale, Math.PI * 0.78, Math.PI * 2.22);
            ctx.stroke();
          }
          ctx.beginPath();
          ctx.arc(pos.cx, pos.cy + 1, 2.3 * pos.scale, 0, Math.PI * 2);
          ctx.fillStyle = accent;
          ctx.fill();

          // Orbiting device badges
          for (let i = 0; i < pos.nodes.length; i++) {
            const n = pos.nodes[i];
            const isAct = i === activeIdx;
            const nr = (isAct ? 28 : 23) * pos.scale;

            ctx.beginPath();
            ctx.arc(n.x, n.y, nr, 0, Math.PI * 2);
            ctx.fillStyle = dark ? 'rgba(28,28,36,0.88)' : 'rgba(255,255,255,0.9)';
            ctx.fill();
            ctx.lineWidth = 1;
            ctx.strokeStyle = dark ? 'rgba(255,255,255,0.16)' : 'rgba(0,0,0,0.09)';
            ctx.stroke();

            if (isAct) {
              // Radial liquid progress ring
              ctx.beginPath();
              ctx.arc(n.x, n.y, nr + 4, -Math.PI * 0.5, -Math.PI * 0.5 + Math.PI * 2 * progress);
              ctx.strokeStyle = isSent ? '#34c759' : accent;
              ctx.lineWidth = 3.2;
              ctx.lineCap = 'round';
              ctx.stroke();
            }

            ctx.fillStyle = isAct ? (isSent ? '#34c759' : accent) : (dark ? '#f5f5f7' : '#111111');
            ctx.font = '700 ' + Math.round(10.5 * pos.scale) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(n.short, n.x, n.y - 2);

            ctx.fillStyle = dark ? 'rgba(245,245,247,0.62)' : 'rgba(60,60,67,0.68)';
            ctx.font = '600 ' + Math.round(9 * pos.scale) + 'px "SF Mono", ui-monospace, monospace';
            ctx.fillText(isAct ? (isSent ? 'SENT' : Math.round(progress * 100) + '%') : 'NEAR', n.x, n.y + 10 * pos.scale);
          }
        });

        surface.render(
          [
            { x: pos.cx, y: pos.cy, r: 35 * pos.scale, circle: true },
            { x: lensX.value, y: lensY.value, r: 31 * pos.scale, circle: true },
          ],
          {
            time: elapsed,
            dark,
            refract,
            smoothK: 0.022,
            dispersion: 0.0095,
            tintAlpha: dark ? 0.12 : 0.13,
            accent: isSent ? '#34c759' : accent,
          }
        );
      });
    `,
  },

  // 7. Screen Mirroring Selector
  {
    slug: 'apple-glass-screen-mirror',
    section: 'apple',
    group: 'apple-comms',
    titleZh: '苹果液态玻璃隔空投屏选择器',
    titleEn: 'Screen Mirroring Selector',
    summaryZh: '磨砂设备目标列表（Studio Display / Apple TV / iPad Pro）配滑动 WebGL2 凸面选中透镜与动态投屏信号波。',
    summaryEn: 'Frosted target-device list (Studio Display, Apple TV, iPad Pro) with a sliding WebGL2 convex selection lens and animated mirroring wave icon.',
    tags: ['液态玻璃', '苹果风', 'WebGL2', '光学透镜'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '连接强调色', labelEn: 'Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'refract', labelZh: '透镜折射', labelEn: 'Refraction', type: 'range', defaultValue: 0.045, min: 0.02, max: 0.08, step: 0.002 },
      { key: 'smoothK', labelZh: '液态过渡', labelEn: 'Blend', type: 'range', defaultValue: 0.018, min: 0.004, max: 0.04, step: 0.002 },
    ],
    designNotes: {
      intentZh: '以滑动凸面光学透镜替代传统实心列表高亮条，让控制中心投屏选择更具材质深度。',
      intentEn: 'Replaces flat list highlight bars with a sliding convex optical lens for Control Center screen mirroring.',
      useCasesZh: ['AirPlay 投屏目标弹窗', '音频与显示输出设备切换器'],
      useCasesEn: ['AirPlay display picker sheet', 'Audio & display output switcher'],
      engineeringZh: ['纵向阻尼弹簧驱动选中透镜平滑滑移', '动态 AirPlay 三层信号波指示活跃连接'],
      engineeringEn: ['Vertical damped spring drives selection lens glide', 'Animated three-arc signal wave indicates active stream'],
    },
    html: '<canvas id="lg-mirror" class="lg-canvas"></canvas>',
    css: '.lg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; }',
    js: `
      const canvas = document.getElementById('lg-mirror');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2400);

      const DISPLAYS = [
        { name: 'Studio Display', sub: '5K Retina · Desk', icon: 'monitor' },
        { name: 'Apple TV 4K', sub: 'Living Room · HDR', icon: 'tv' },
        { name: 'iPad Pro M4', sub: 'Sidecar · Wireless', icon: 'ipad' },
      ];

      let activeIdx = 0;
      let hoveredIdx = -1;
      const lensY = new FORMA.Spring(0, { stiffness: 300, damping: 25 });
      let inited = false;

      function getLayout(w, h) {
        const cardW = Math.min(312, w - 48);
        const rowH = 52;
        const headerH = 38;
        const cardH = headerH + rowH * DISPLAYS.length + 14;
        const cx = w * 0.5;
        const cy = h * 0.5;
        const top = cy - cardH * 0.5;
        return { cardW, cardH, rowH, headerH, cx, cy, top };
      }

      function drawDisplayIcon(ctx, type, x, y, col) {
        ctx.save();
        ctx.translate(x, y);
        ctx.strokeStyle = col;
        ctx.lineWidth = 1.8;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        if (type === 'monitor') {
          ctx.beginPath();
          ctx.roundRect(-11, -9, 22, 14, 2.5);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(0, 5);
          ctx.lineTo(0, 9);
          ctx.moveTo(-5, 9);
          ctx.lineTo(5, 9);
          ctx.stroke();
        } else if (type === 'tv') {
          ctx.beginPath();
          ctx.roundRect(-12, -8, 24, 15, 3);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(-6, 10);
          ctx.lineTo(6, 10);
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.roundRect(-10, -8, 20, 16, 3);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(7, 0, 1, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();
      }

      canvas.addEventListener('pointermove', (e) => {
        const rect = canvas.getBoundingClientRect();
        const py = e.clientY - rect.top;
        const px = e.clientX - rect.left;
        const lay = getLayout(rect.width, rect.height);
        if (Math.abs(px - lay.cx) < lay.cardW * 0.5) {
          const relY = py - (lay.top + lay.headerH);
          if (relY >= 0 && relY < lay.rowH * DISPLAYS.length) {
            hoveredIdx = FORMA.clamp(Math.floor(relY / lay.rowH), 0, DISPLAYS.length - 1);
            idle.markInput();
            return;
          }
        }
        hoveredIdx = -1;
      });

      canvas.addEventListener('pointerdown', (e) => {
        const rect = canvas.getBoundingClientRect();
        const py = e.clientY - rect.top;
        const lay = getLayout(rect.width, rect.height);
        const relY = py - (lay.top + lay.headerH);
        const idx = FORMA.clamp(Math.floor(relY / lay.rowH), 0, DISPLAYS.length - 1);
        activeIdx = idx;
        idle.markInput();
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const { width: w, height: h } = surface.resize();
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#007aff');
        const refract = Number(FORMA.params.refract ?? 0.045);
        const smoothK = Number(FORMA.params.smoothK ?? 0.018);
        const lay = getLayout(w, h);

        if (idle.idle) {
          activeIdx = Math.floor(Math.max(0, elapsed) / 1.8) % DISPLAYS.length;
        }
        const focusIdx = hoveredIdx >= 0 ? hoveredIdx : activeIdx;
        const targetY = lay.top + lay.headerH + focusIdx * lay.rowH + lay.rowH * 0.5;
        if (!inited) {
          lensY.snap(targetY);
          inited = true;
        } else {
          lensY.set(targetY);
        }
        lensY.step(dt);

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#f4f5f8';
          ctx.fillRect(0, 0, bw, bh);

          const ag = ctx.createRadialGradient(lay.cx + 50, lay.cy - 30, 10, lay.cx, lay.cy, 210);
          ag.addColorStop(0, dark ? 'rgba(10,132,255,0.22)' : 'rgba(0,122,255,0.16)');
          ag.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = ag;
          ctx.fillRect(0, 0, bw, bh);

          // Main frosted card
          ctx.beginPath();
          ctx.roundRect(lay.cx - lay.cardW * 0.5, lay.top, lay.cardW, lay.cardH, 24);
          ctx.fillStyle = dark ? 'rgba(24,24,30,0.82)' : 'rgba(255,255,255,0.84)';
          ctx.fill();
          ctx.lineWidth = 1;
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.14)' : 'rgba(0,0,0,0.08)';
          ctx.stroke();

          // Header
          ctx.fillStyle = dark ? 'rgba(245,245,247,0.56)' : 'rgba(60,60,67,0.6)';
          ctx.font = '700 10.5px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.fillText('SCREEN MIRRORING', lay.cx - lay.cardW * 0.5 + 20, lay.top + 21);

          // Rows
          for (let i = 0; i < DISPLAYS.length; i++) {
            const ry = lay.top + lay.headerH + i * lay.rowH + lay.rowH * 0.5;
            const isAct = i === focusIdx;
            const leftX = lay.cx - lay.cardW * 0.5 + 32;
            const col = isAct ? accent : (dark ? 'rgba(245,245,247,0.75)' : 'rgba(28,28,30,0.72)');
            drawDisplayIcon(ctx, DISPLAYS[i].icon, leftX, ry, col);

            ctx.textAlign = 'left';
            ctx.fillStyle = isAct ? (dark ? '#ffffff' : '#111111') : (dark ? 'rgba(245,245,247,0.82)' : '#1d1d1f');
            ctx.font = (isAct ? '600' : '500') + ' 13px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
            ctx.fillText(DISPLAYS[i].name, leftX + 24, ry - 7);

            ctx.fillStyle = isAct ? accent : (dark ? 'rgba(245,245,247,0.48)' : 'rgba(60,60,67,0.55)');
            ctx.font = '500 10.5px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
            ctx.fillText(isAct ? 'Mirroring Active' : DISPLAYS[i].sub, leftX + 24, ry + 10);

            // Animated mirroring signal waves on active row
            if (isAct) {
              const wx = lay.cx + lay.cardW * 0.5 - 28;
              for (let k = 0; k < 3; k++) {
                const waveAlpha = 0.25 + 0.75 * (Math.sin(elapsed * 5.2 - k * 0.9) * 0.5 + 0.5);
                ctx.beginPath();
                ctx.arc(wx, ry + 4, 4 + k * 4.2, Math.PI * 1.18, Math.PI * 1.82);
                ctx.strokeStyle = accent;
                ctx.globalAlpha = waveAlpha;
                ctx.lineWidth = 1.8;
                ctx.lineCap = 'round';
                ctx.stroke();
              }
              ctx.globalAlpha = 1;
            }
          }
        });

        surface.render(
          [
            { x: lay.cx, y: lensY.value, w: lay.cardW - 18, h: lay.rowH - 6, r: 15 },
          ],
          {
            time: elapsed,
            dark,
            refract,
            smoothK,
            dispersion: 0.0085,
            tintAlpha: dark ? 0.13 : 0.14,
            accent,
          }
        );
      });
    `,
  },

  // 8. iMessage Reaction Bar
  {
    slug: 'apple-glass-imessage-react',
    section: 'apple',
    group: 'apple-comms',
    titleZh: 'iMessage 液态玻璃表情回应栏',
    titleEn: 'iMessage Reaction Bar',
    summaryZh: '悬浮磨砂玻璃胶囊内置 6 枚矢量 Tapback 符号，悬停或点击时液态气泡透镜带弹簧过冲放大目标图标。',
    summaryEn: 'Floating glass pill of 6 crisp tapback symbols (Heart, ThumbsUp, Haha, !!, ?, Star); hovering or clicking magnifies the chosen glyph via a liquid bubble lens with spring overshoot.',
    tags: ['液态玻璃', '苹果风', 'WebGL2', 'iOS 交互'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '主强调色', labelEn: 'Accent', type: 'color', defaultValue: '#ff2d55' },
      { key: 'refract', labelZh: '透镜折射', labelEn: 'Refraction', type: 'range', defaultValue: 0.052, min: 0.02, max: 0.085, step: 0.002 },
      { key: 'smoothK', labelZh: '液态融合', labelEn: 'Metaball Blend', type: 'range', defaultValue: 0.03, min: 0.008, max: 0.055, step: 0.002 },
    ],
    designNotes: {
      intentZh: '以纯矢量 Tapback 符号与圆形过冲折射气泡重现 iOS 26 iMessage 表情回应体验。',
      intentEn: 'Reimagines iMessage Tapbacks with vector glyphs and a spring-overshooting circular refraction lens.',
      useCasesZh: ['消息气泡长按快捷回应', '协作评论轻量情绪反馈条'],
      useCasesEn: ['Long-press message tapback bar', 'Lightweight comment reaction tray'],
      engineeringZh: ['6 枚纯 Canvas2D 矢量符号零系统字体差异', '选中符号同步贴附至下方消息气泡右上角'],
      engineeringEn: ['6 custom Canvas2D vector glyphs ensure pixel-consistent rendering', 'Selected tapback attaches smoothly to the message badge below'],
    },
    html: '<canvas id="lg-tapback" class="lg-canvas"></canvas>',
    css: '.lg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; }',
    js: `
      const canvas = document.getElementById('lg-tapback');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2300);

      const ITEMS = [
        { id: 'heart', col: '#ff2d55' },
        { id: 'up', col: '#007aff' },
        { id: 'haha', col: '#ff9500' },
        { id: 'bang', col: '#ff3b30' },
        { id: 'q', col: '#5856d6' },
        { id: 'star', col: '#34c759' },
      ];

      let activeIdx = 0;
      let hoveredIdx = -1;
      const lensX = new FORMA.Spring(0, { stiffness: 320, damping: 21 });
      const pop = new FORMA.Spring(1, { stiffness: 380, damping: 16 });
      let inited = false;

      function getLayout(w, h) {
        const pillW = Math.min(352, w - 42);
        const pillH = 62;
        const cx = w * 0.5;
        const cy = h * 0.39;
        const slotW = (pillW - 22) / ITEMS.length;
        const startX = cx - (pillW - 22) * 0.5 + slotW * 0.5;
        return { pillW, pillH, cx, cy, slotW, startX };
      }

      function drawTapbackGlyph(ctx, id, x, y, col, scale) {
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(scale, scale);
        ctx.fillStyle = col;
        ctx.strokeStyle = col;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        if (id === 'heart') {
          ctx.beginPath();
          ctx.moveTo(0, 7.5);
          ctx.bezierCurveTo(-11, 0, -11, -9, -4.5, -9);
          ctx.bezierCurveTo(-1.2, -9, 0, -6.2, 0, -5);
          ctx.bezierCurveTo(0, -6.2, 1.2, -9, 4.5, -9);
          ctx.bezierCurveTo(11, -9, 11, 0, 0, 7.5);
          ctx.fill();
        } else if (id === 'up') {
          ctx.lineWidth = 2.1;
          ctx.beginPath();
          ctx.roundRect(-8, -1, 4.2, 8.5, 1.5);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(-3.8, -1);
          ctx.lineTo(-0.5, -8.5);
          ctx.quadraticCurveTo(2.5, -8.5, 2, -4);
          ctx.lineTo(1.5, -1.5);
          ctx.lineTo(7, -1.5);
          ctx.quadraticCurveTo(9, -1.5, 8.2, 1.5);
          ctx.lineTo(7, 6.2);
          ctx.quadraticCurveTo(6.5, 7.5, 4.5, 7.5);
          ctx.lineTo(-3.8, 7.5);
          ctx.closePath();
          ctx.stroke();
        } else if (id === 'haha') {
          ctx.font = '800 11.5px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('HA', 0, -3.5);
          ctx.fillText('HA', 0, 6);
        } else if (id === 'bang') {
          ctx.font = '900 18px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('!!', 0, 1);
        } else if (id === 'q') {
          ctx.font = '900 19px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('?', 0, 1);
        } else {
          ctx.beginPath();
          for (let i = 0; i < 10; i++) {
            const r = i % 2 === 0 ? 9.5 : 4.2;
            const a = -Math.PI * 0.5 + (i * Math.PI) / 5;
            const px = Math.cos(a) * r;
            const py = Math.sin(a) * r;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      }

      canvas.addEventListener('pointermove', (e) => {
        const r = canvas.getBoundingClientRect();
        const px = e.clientX - r.left;
        const py = e.clientY - r.top;
        const lay = getLayout(r.width, r.height);
        if (Math.abs(py - lay.cy) < 46 && Math.abs(px - lay.cx) < lay.pillW * 0.54) {
          hoveredIdx = FORMA.clamp(Math.floor((px - (lay.cx - lay.pillW * 0.5 + 11)) / lay.slotW), 0, ITEMS.length - 1);
          idle.markInput();
        } else {
          hoveredIdx = -1;
        }
      });

      canvas.addEventListener('pointerdown', (e) => {
        const r = canvas.getBoundingClientRect();
        const px = e.clientX - r.left;
        const lay = getLayout(r.width, r.height);
        activeIdx = FORMA.clamp(Math.floor((px - (lay.cx - lay.pillW * 0.5 + 11)) / lay.slotW), 0, ITEMS.length - 1);
        pop.impulse(4.2);
        idle.markInput();
      });

      let lastIdle = 0;

      FORMA.createLoop(({ dt, elapsed }) => {
        const { width: w, height: h } = surface.resize();
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#ff2d55');
        const refract = Number(FORMA.params.refract ?? 0.052);
        const smoothK = Number(FORMA.params.smoothK ?? 0.03);
        const lay = getLayout(w, h);

        if (idle.idle) {
          const step = Math.floor(Math.max(0, elapsed) / 1.25) % ITEMS.length;
          if (step !== lastIdle) {
            lastIdle = step;
            activeIdx = step;
            pop.impulse(3.2);
          }
        }

        const focusIdx = hoveredIdx >= 0 ? hoveredIdx : activeIdx;
        const targetX = lay.startX + focusIdx * lay.slotW;
        if (!inited) {
          lensX.snap(targetX);
          inited = true;
        } else {
          lensX.set(targetX);
        }
        lensX.step(dt);
        pop.set(1);
        const pScale = pop.step(dt);

        const activeCol = focusIdx === 0 ? accent : ITEMS[focusIdx].col;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#f4f5f8';
          ctx.fillRect(0, 0, bw, bh);

          const ag = ctx.createRadialGradient(lensX.value, lay.cy, 8, lay.cx, lay.cy + 20, 190);
          ag.addColorStop(0, dark ? 'rgba(255,45,85,0.22)' : 'rgba(255,45,85,0.14)');
          ag.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = ag;
          ctx.fillRect(0, 0, bw, bh);

          // Context chat message below
          const msgW = 248;
          const msgH = 44;
          const msgY = lay.cy + 78;
          ctx.beginPath();
          ctx.roundRect(lay.cx - msgW * 0.5, msgY - msgH * 0.5, msgW, msgH, 22);
          ctx.fillStyle = dark ? '#1c1c22' : '#e5e5ea';
          ctx.fill();
          ctx.fillStyle = dark ? '#f5f5f7' : '#111111';
          ctx.font = '500 13px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('See you at Apple Park at 4?', lay.cx, msgY + 0.5);

          // Attached tapback badge on message corner
          const badgeX = lay.cx + msgW * 0.5 - 8;
          const badgeY = msgY - msgH * 0.5 + 2;
          ctx.save();
          ctx.translate(badgeX, badgeY);
          const bs = FORMA.clamp(pScale, 0.8, 1.3);
          ctx.scale(bs, bs);
          ctx.beginPath();
          ctx.arc(0, 0, 14, 0, Math.PI * 2);
          ctx.fillStyle = activeCol;
          ctx.fill();
          ctx.lineWidth = 2;
          ctx.strokeStyle = dark ? '#050507' : '#f4f5f8';
          ctx.stroke();
          drawTapbackGlyph(ctx, ITEMS[focusIdx].id, 0, 0, '#ffffff', 0.65);
          ctx.restore();

          // Reaction pill tray
          ctx.beginPath();
          ctx.roundRect(lay.cx - lay.pillW * 0.5, lay.cy - lay.pillH * 0.5, lay.pillW, lay.pillH, lay.pillH * 0.5);
          ctx.fillStyle = dark ? 'rgba(28,28,34,0.82)' : 'rgba(255,255,255,0.85)';
          ctx.fill();
          ctx.lineWidth = 1;
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.16)' : 'rgba(0,0,0,0.08)';
          ctx.stroke();

          for (let i = 0; i < ITEMS.length; i++) {
            const ix = lay.startX + i * lay.slotW;
            const isAct = i === focusIdx;
            const col = isAct ? (i === 0 ? accent : ITEMS[i].col) : (dark ? 'rgba(245,245,247,0.64)' : 'rgba(60,60,67,0.62)');
            const sc = isAct ? 1.18 * FORMA.clamp(pScale, 0.9, 1.28) : 0.94;
            drawTapbackGlyph(ctx, ITEMS[i].id, ix, lay.cy, col, sc);
          }
        });

        const bubbleR = 26 * FORMA.clamp(pScale, 0.9, 1.22);
        surface.render(
          [
            { x: lay.cx, y: lay.cy, w: lay.pillW, h: lay.pillH, r: lay.pillH * 0.5 },
            { x: lensX.value, y: lay.cy - 2, r: bubbleR, circle: true },
          ],
          {
            time: elapsed,
            dark,
            refract,
            smoothK,
            dispersion: 0.0105,
            tintAlpha: dark ? 0.12 : 0.13,
            accent: activeCol,
          }
        );
      });
    `,
  },

  // 9. Hold-to-Record Voice Note Bubble
  {
    slug: 'apple-glass-voice-note',
    section: 'apple',
    group: 'apple-comms',
    titleZh: '液态玻璃按住录音发送气泡',
    titleEn: 'Hold-to-Record Voice Note Bubble',
    summaryZh: '按住或点击展开磨砂胶囊，实时跳动多柱音频波形与等宽计时器，向左滑动触发弹性橡皮筋取消拉绳。',
    summaryEn: 'Press-and-hold (or click) frosted capsule expanding into a live multi-bar audio waveform with slide-to-cancel elastic tether and tabular timer.',
    tags: ['液态玻璃', '苹果风', 'WebGL2'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '录音红点色', labelEn: 'Record Accent', type: 'color', defaultValue: '#ff3b30' },
      { key: 'refract', labelZh: '透镜折射', labelEn: 'Refraction', type: 'range', defaultValue: 0.046, min: 0.02, max: 0.08, step: 0.002 },
      { key: 'sensitivity', labelZh: '波形灵敏度', labelEn: 'Wave Gain', type: 'range', defaultValue: 1.0, min: 0.4, max: 1.8, step: 0.1 },
    ],
    designNotes: {
      intentZh: '用液态胶囊扩张、弹性左滑取消阻尼与实时声纹柱组合出顺手的语音发送微交互。',
      intentEn: 'Pairs liquid capsule expansion, rubber-band slide-to-cancel resistance, and live audio bars for effortless voice notes.',
      useCasesZh: ['IM 聊天底栏按住说话', '快速语音备忘录采集条'],
      useCasesEn: ['Messaging composer hold-to-talk', 'Quick voice memo capture bar'],
      engineeringZh: ['FORMA.rubberBand 提供左滑取消的物理阻尼手感', '主波形胶囊与圆形麦克风晶球 SDF 平滑融合'],
      engineeringEn: ['FORMA.rubberBand provides authentic slide-to-cancel resistance', 'Waveform pill and mic orb fuse cleanly via WebGL2 smooth-min'],
    },
    html: '<canvas id="lg-voice" class="lg-canvas"></canvas>',
    css: '.lg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; }',
    js: `
      const canvas = document.getElementById('lg-voice');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2500);

      let recording = true;
      let dragging = false;
      let dragStartX = 0;
      let rawDragX = 0;
      let recTime = 1.4;
      let idleT = 0;

      const expand = new FORMA.Spring(1, { stiffness: 250, damping: 22 });
      const slideX = new FORMA.Spring(0, { stiffness: 280, damping: 24 });

      canvas.addEventListener('pointerdown', (e) => {
        canvas.setPointerCapture(e.pointerId);
        idle.markInput();
        dragging = true;
        dragStartX = e.clientX;
        rawDragX = 0;
        recording = true;
      });
      canvas.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        rawDragX = Math.min(0, e.clientX - dragStartX);
        slideX.set(FORMA.rubberBand(rawDragX, 95, 0.65));
      });
      canvas.addEventListener('pointerup', () => {
        if (!dragging) return;
        dragging = false;
        if (rawDragX < -70) {
          recording = false;
          recTime = 0;
        }
        rawDragX = 0;
        slideX.set(0);
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const { width: w, height: h } = surface.resize();
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#ff3b30');
        const refract = Number(FORMA.params.refract ?? 0.046);
        const sens = Number(FORMA.params.sensitivity ?? 1.0);

        if (idle.idle) {
          idleT += dt;
          const cyc = idleT % 6.2;
          recording = cyc < 4.8;
          if (cyc > 3.1 && cyc < 4.3) {
            const tug = -Math.sin(((cyc - 3.1) / 1.2) * Math.PI) * 58;
            slideX.set(FORMA.rubberBand(tug, 95, 0.65));
          } else {
            slideX.set(0);
          }
          if (!recording) recTime = 0;
        }

        if (recording) recTime += dt;
        expand.set(recording ? 1 : 0);
        const ex = expand.step(dt);
        const sx = slideX.step(dt);

        const cx = w * 0.5;
        const cy = h * 0.5;
        const pillW = FORMA.lerp(186, Math.min(368, w - 40), ex);
        const pillH = 64;
        const micX = cx + pillW * 0.5 - 32 + sx;
        const cancelRatio = FORMA.clamp(-sx / 42, 0, 1);

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#f4f5f8';
          ctx.fillRect(0, 0, bw, bh);

          const ag = ctx.createRadialGradient(micX, cy, 8, cx, cy, 185);
          ag.addColorStop(0, dark ? 'rgba(255,59,48,0.22)' : 'rgba(255,59,48,0.14)');
          ag.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = ag;
          ctx.fillRect(0, 0, bw, bh);

          // Main frosted capsule
          const left = cx - pillW * 0.5;
          ctx.beginPath();
          ctx.roundRect(left, cy - pillH * 0.5, pillW, pillH, pillH * 0.5);
          ctx.fillStyle = dark ? 'rgba(26,26,32,0.84)' : 'rgba(255,255,255,0.86)';
          ctx.fill();
          ctx.lineWidth = 1;
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.08)';
          ctx.stroke();

          if (ex > 0.25) {
            ctx.save();
            ctx.globalAlpha = FORMA.smoothstep(0.25, 0.85, ex);

            // Recording pulse dot
            const dotPulse = 0.55 + 0.45 * Math.sin(elapsed * 6.0);
            ctx.beginPath();
            ctx.arc(left + 26, cy, 5.2, 0, Math.PI * 2);
            ctx.fillStyle = accent;
            ctx.globalAlpha *= dotPulse;
            ctx.fill();
            ctx.globalAlpha = FORMA.smoothstep(0.25, 0.85, ex);

            // Timer
            const secs = Math.floor(recTime);
            const tenths = Math.floor((recTime % 1) * 10);
            ctx.fillStyle = dark ? '#f5f5f7' : '#111111';
            ctx.font = '600 13px "SF Mono", ui-monospace, monospace';
            ctx.textAlign = 'left';
            ctx.textBaseline = 'middle';
            ctx.fillText('0:' + (secs < 10 ? '0' : '') + secs + '.' + tenths, left + 40, cy + 0.5);

            // Live 18-bar audio waveform
            const waveStart = left + 96;
            const waveEnd = micX - 38;
            const bars = 18;
            const span = Math.max(40, waveEnd - waveStart);
            for (let i = 0; i < bars; i++) {
              const bx = waveStart + (i / (bars - 1)) * span;
              const env = Math.sin((i / (bars - 1)) * Math.PI);
              const val = (Math.sin(elapsed * 9.5 + i * 0.85) * 0.5 + 0.5) * 0.65 + (Math.cos(elapsed * 5.2 - i * 1.3) * 0.5 + 0.5) * 0.35;
              const bhBar = 5 + val * env * 28 * sens;
              ctx.fillStyle = i > bars * 0.7 ? accent : (dark ? 'rgba(245,245,247,0.72)' : 'rgba(28,28,30,0.68)');
              ctx.beginPath();
              ctx.roundRect(bx - 1.5, cy - bhBar * 0.5, 3, bhBar, 1.5);
              ctx.fill();
            }

            // Slide to cancel hint below
            ctx.fillStyle = cancelRatio > 0.35 ? accent : (dark ? 'rgba(245,245,247,0.48)' : 'rgba(60,60,67,0.52)');
            ctx.font = '600 11px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(cancelRatio > 0.55 ? 'Release to Cancel' : '‹  Slide left to cancel', cx + sx * 0.35, cy + pillH * 0.5 + 24);
            ctx.restore();
          } else {
            ctx.fillStyle = dark ? 'rgba(245,245,247,0.75)' : 'rgba(28,28,30,0.74)';
            ctx.font = '600 13px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
            ctx.textAlign = 'left';
            ctx.textBaseline = 'middle';
            ctx.fillText('Hold to Record', left + 22, cy + 0.5);
          }

          // Mic orb button
          ctx.beginPath();
          ctx.arc(micX, cy, 24, 0, Math.PI * 2);
          ctx.fillStyle = recording ? accent : '#007aff';
          ctx.fill();

          // Mic glyph
          ctx.strokeStyle = '#ffffff';
          ctx.fillStyle = '#ffffff';
          ctx.lineWidth = 2;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.roundRect(micX - 4, cy - 9, 8, 12, 4);
          ctx.fill();
          ctx.beginPath();
          ctx.arc(micX, cy + 1, 7.5, 0.15 * Math.PI, 0.85 * Math.PI);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(micX, cy + 8.5);
          ctx.lineTo(micX, cy + 12);
          ctx.stroke();
        });

        surface.render(
          [
            { x: cx, y: cy, w: pillW, h: pillH, r: pillH * 0.5 },
            { x: micX, y: cy, r: 25 + ex * 2, circle: true },
          ],
          {
            time: elapsed,
            dark,
            refract,
            smoothK: 0.032,
            dispersion: 0.009,
            tintAlpha: dark ? 0.12 : 0.13,
            accent: recording ? accent : '#007aff',
          }
        );
      });
    `,
  },

  // 10. Silent / Ringer Action Capsule
  {
    slug: 'apple-glass-silent-ringer',
    section: 'apple',
    group: 'apple-comms',
    titleZh: '苹果液态玻璃响铃静音胶囊',
    titleEn: 'Silent / Ringer Action Capsule',
    summaryZh: '顶部磨砂操作胶囊一键切换响铃与静音态，内置阻尼钟摆铃铛晃动物理与猩红/中性液态玻璃色温过渡。',
    summaryEn: 'Top frosted pill toggling Bell / Silent state with damped pendulum bell swing and crisp red/neutral glass tint morph.',
    tags: ['液态玻璃', '苹果风', 'WebGL2', '苹果灰'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '静音警示色', labelEn: 'Silent Accent', type: 'color', defaultValue: '#ff3b30' },
      { key: 'refract', labelZh: '折射强度', labelEn: 'Refraction', type: 'range', defaultValue: 0.046, min: 0.02, max: 0.08, step: 0.002 },
      { key: 'swingDamping', labelZh: '钟摆阻尼', labelEn: 'Pendulum Damping', type: 'range', defaultValue: 9, min: 4, max: 18, step: 1 },
    ],
    designNotes: {
      intentZh: '还原 iPhone Action Button 切换响铃/静音时铃铛受物理冲量摇晃的微交互反馈。',
      intentEn: 'Captures the tactile pendulum bell impulse of the iPhone Action Button Silent/Ringer HUD.',
      useCasesZh: ['全局通知静音开关 HUD', '音频轨道快速静音状态胶囊'],
      useCasesEn: ['System mute/ringer HUD pill', 'Quick audio mute status capsule'],
      engineeringZh: ['低阻尼角向弹簧模拟铃铛摆动与静音斜线划入', '圆形玻璃透镜随状态在胶囊两侧滑动'],
      engineeringEn: ['Under-damped angular spring drives realistic bell swing and slash wipe', 'Circular SDF lens slides smoothly across the capsule'],
    },
    html: '<canvas id="lg-ringer" class="lg-canvas"></canvas>',
    css: '.lg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; }',
    js: `
      const canvas = document.getElementById('lg-ringer');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2500);

      let silent = false;
      let lastIdle = 0;
      const stateSpring = new FORMA.Spring(0, { stiffness: 260, damping: 24 });
      const bellAngle = new FORMA.Spring(0, { stiffness: 240, damping: 9 });
      const pillPop = new FORMA.Spring(1, { stiffness: 320, damping: 20 });

      function toggleState() {
        silent = !silent;
        bellAngle.impulse(silent ? -12 : 14);
        pillPop.impulse(1.8);
      }

      canvas.addEventListener('pointerdown', () => {
        idle.markInput();
        toggleState();
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const { width: w, height: h } = surface.resize();
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#ff3b30');
        const refract = Number(FORMA.params.refract ?? 0.046);
        bellAngle.damping = Number(FORMA.params.swingDamping ?? 9);

        if (idle.idle && elapsed - lastIdle > 2.2) {
          lastIdle = elapsed;
          toggleState();
        }

        stateSpring.set(silent ? 1 : 0);
        const st = stateSpring.step(dt);
        bellAngle.set(0);
        const ang = bellAngle.step(dt);
        pillPop.set(1);
        const sc = pillPop.step(dt);

        const cx = w * 0.5;
        const cy = h * 0.5;
        const pillW = 248 * FORMA.clamp(sc, 0.94, 1.08);
        const pillH = 66 * FORMA.clamp(sc, 0.94, 1.08);
        const iconX = cx - pillW * 0.5 + 36;
        const knobX = FORMA.lerp(cx + pillW * 0.5 - 32, iconX, st);

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#f4f5f8';
          ctx.fillRect(0, 0, bw, bh);

          // Subtle ambient glow
          const ag = ctx.createRadialGradient(cx, cy, 10, cx, cy, 170);
          ag.addColorStop(0, st > 0.5 ? 'rgba(255,59,48,0.22)' : (dark ? 'rgba(255,255,255,0.12)' : 'rgba(142,142,147,0.16)'));
          ag.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = ag;
          ctx.fillRect(0, 0, bw, bh);

          // Pill shell
          ctx.beginPath();
          ctx.roundRect(cx - pillW * 0.5, cy - pillH * 0.5, pillW, pillH, pillH * 0.5);
          ctx.fillStyle = dark ? 'rgba(28,28,34,0.84)' : 'rgba(255,255,255,0.88)';
          ctx.fill();
          ctx.lineWidth = 1;
          ctx.strokeStyle = st > 0.5 ? accent : (dark ? 'rgba(255,255,255,0.16)' : 'rgba(0,0,0,0.09)');
          ctx.stroke();

          // Tinted status badge behind bell
          ctx.beginPath();
          ctx.arc(iconX, cy, 21, 0, Math.PI * 2);
          ctx.fillStyle = st > 0.5 ? accent : (dark ? 'rgba(255,255,255,0.14)' : 'rgba(142,142,147,0.16)');
          ctx.fill();

          // Pendulum bell vector
          ctx.save();
          ctx.translate(iconX, cy - 10);
          ctx.rotate(ang * 0.09);
          ctx.translate(0, 10);
          const bellCol = st > 0.5 ? '#ffffff' : (dark ? '#f5f5f7' : '#1d1d1f');
          ctx.fillStyle = bellCol;
          ctx.strokeStyle = bellCol;
          ctx.beginPath();
          ctx.moveTo(0, -10);
          ctx.bezierCurveTo(6.5, -10, 7.5, -3, 8.5, 4);
          ctx.lineTo(10.5, 6.5);
          ctx.lineTo(-10.5, 6.5);
          ctx.lineTo(-8.5, 4);
          ctx.bezierCurveTo(-7.5, -3, -6.5, -10, 0, -10);
          ctx.closePath();
          ctx.fill();
          ctx.beginPath();
          ctx.arc(0, 8.8, 2.6, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();

          // Animated silent slash
          if (st > 0.04) {
            const len = 24 * FORMA.clamp(st, 0, 1);
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 2.4;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(iconX - 10, cy - 10);
            ctx.lineTo(iconX - 10 + len * 0.85, cy - 10 + len * 0.85);
            ctx.stroke();
          }

          // Labels
          const tx = iconX + 34;
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = st > 0.5 ? accent : (dark ? '#f5f5f7' : '#111111');
          ctx.font = '700 14.5px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
          ctx.fillText(st > 0.5 ? 'Silent Mode' : 'Ring Mode', tx, cy - 8);

          ctx.fillStyle = dark ? 'rgba(245,245,247,0.54)' : 'rgba(60,60,67,0.6)';
          ctx.font = '500 11px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          ctx.fillText(st > 0.5 ? 'Haptics Only' : 'Alerts & Calls Active', tx, cy + 11);
        });

        surface.render(
          [
            { x: cx, y: cy, w: pillW, h: pillH, r: pillH * 0.5 },
            { x: knobX, y: cy, r: 23, circle: true },
          ],
          {
            time: elapsed,
            dark,
            refract,
            smoothK: 0.024,
            dispersion: 0.009,
            tintAlpha: dark ? 0.12 : 0.13,
            accent: st > 0.5 ? accent : '#8e8e93',
          }
        );
      });
    `,
  },

  // 11. Personal Hotspot Link Toggle
  {
    slug: 'apple-glass-hotspot-tether',
    section: 'apple',
    group: 'apple-comms',
    titleZh: '苹果液态玻璃个人热点链环开关',
    titleEn: 'Personal Hotspot Link Toggle',
    summaryZh: '磨砂胶囊内嵌双互锁链环图标，开启时双圆形液态玻璃透镜磁吸靠拢并绽放苹果绿光学焦散。',
    summaryEn: 'Interlocking twin chain-ring glyph inside a frosted capsule that magnetically snaps together with Apple-green optical glow.',
    tags: ['液态玻璃', '苹果风', 'WebGL2'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '连接绿色', labelEn: 'Link Accent', type: 'color', defaultValue: '#34c759' },
      { key: 'refract', labelZh: '折射强度', labelEn: 'Refraction', type: 'range', defaultValue: 0.05, min: 0.02, max: 0.085, step: 0.002 },
      { key: 'smoothK', labelZh: '链环融合度', labelEn: 'Ring Merge', type: 'range', defaultValue: 0.038, min: 0.01, max: 0.065, step: 0.002 },
    ],
    designNotes: {
      intentZh: '用双环靠拢与 SDF 融合形象表达个人热点设备间建立链路的瞬间。',
      intentEn: 'Expresses Personal Hotspot tethering through twin rings that magnetically interlock and fuse optically.',
      useCasesZh: ['控制中心连接模块开关', '网络与协作共享链路状态条'],
      useCasesEn: ['Control Center connectivity tile', 'Network tethering & link status toggle'],
      engineeringZh: ['两枚圆形 SDF 透镜随开关状态分离或平滑融合', '过冲弹簧赋予磁吸锁紧手感'],
      engineeringEn: ['Twin circular SDF lenses separate or fuse with smooth-min', 'Overshooting spring conveys magnetic snap-lock'],
    },
    html: '<canvas id="lg-hotspot" class="lg-canvas"></canvas>',
    css: '.lg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; }',
    js: `
      const canvas = document.getElementById('lg-hotspot');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2400);

      let linked = true;
      let lastIdle = 0;
      const linkSpring = new FORMA.Spring(1, { stiffness: 250, damping: 18 });

      canvas.addEventListener('pointerdown', () => {
        idle.markInput();
        linked = !linked;
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const { width: w, height: h } = surface.resize();
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#34c759');
        const refract = Number(FORMA.params.refract ?? 0.05);
        const smoothK = Number(FORMA.params.smoothK ?? 0.038);

        if (idle.idle && elapsed - lastIdle > 2.3) {
          lastIdle = elapsed;
          linked = !linked;
        }

        linkSpring.set(linked ? 1 : 0);
        const lk = linkSpring.step(dt);

        const cx = w * 0.5;
        const cy = h * 0.5;
        const pillW = Math.min(312, w - 44);
        const pillH = 82;
        const iconCenter = cx - pillW * 0.5 + 52;
        const gap = FORMA.lerp(15, 6.5, lk);
        const ringAX = iconCenter - gap;
        const ringBX = iconCenter + gap;
        const pulse = linked ? (0.5 + 0.5 * Math.sin(elapsed * 4.2)) : 0;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#f4f5f8';
          ctx.fillRect(0, 0, bw, bh);

          // Emerald optical halo when linked
          const ag = ctx.createRadialGradient(iconCenter, cy, 8, iconCenter, cy, 155);
          ag.addColorStop(0, linked ? 'rgba(52,199,89,' + (0.18 + pulse * 0.1) + ')' : 'rgba(142,142,147,0.10)');
          ag.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = ag;
          ctx.fillRect(0, 0, bw, bh);

          // Capsule surface
          ctx.beginPath();
          ctx.roundRect(cx - pillW * 0.5, cy - pillH * 0.5, pillW, pillH, pillH * 0.5);
          ctx.fillStyle = dark ? 'rgba(26,26,32,0.84)' : 'rgba(255,255,255,0.86)';
          ctx.fill();
          ctx.lineWidth = 1;
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.08)';
          ctx.stroke();

          // Interlocking twin chain rings
          const ringCol = lk > 0.5 ? accent : (dark ? 'rgba(245,245,247,0.5)' : 'rgba(110,110,115,0.6)');
          ctx.lineWidth = 3.2;
          ctx.strokeStyle = ringCol;
          ctx.beginPath();
          ctx.arc(ringAX, cy, 12.5, 0, Math.PI * 2);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(ringBX, cy, 12.5, 0, Math.PI * 2);
          ctx.stroke();

          // Subtle center energy bridge when interlocked
          if (lk > 0.45) {
            ctx.beginPath();
            ctx.arc(iconCenter, cy, 4 + pulse * 2.5, 0, Math.PI * 2);
            ctx.fillStyle = accent;
            ctx.globalAlpha = FORMA.clamp((lk - 0.45) * 1.4, 0, 0.85);
            ctx.fill();
            ctx.globalAlpha = 1;
          }

          // Text labels
          const tx = iconCenter + 44;
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = dark ? '#f5f5f7' : '#111111';
          ctx.font = '600 14.5px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
          ctx.fillText('Personal Hotspot', tx, cy - 9);

          ctx.fillStyle = lk > 0.5 ? accent : (dark ? 'rgba(245,245,247,0.52)' : 'rgba(60,60,67,0.58)');
          ctx.font = '600 11.5px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          ctx.fillText(lk > 0.5 ? 'Connected · 2 Devices' : 'Discoverable Off', tx, cy + 11);

          // Right status indicator dot
          ctx.beginPath();
          ctx.arc(cx + pillW * 0.5 - 24, cy, 5, 0, Math.PI * 2);
          ctx.fillStyle = lk > 0.5 ? accent : (dark ? 'rgba(255,255,255,0.22)' : 'rgba(0,0,0,0.16)');
          ctx.fill();
        });

        surface.render(
          [
            { x: cx, y: cy, w: pillW, h: pillH, r: pillH * 0.5 },
            { x: ringAX, y: cy, r: 19, circle: true },
            { x: ringBX, y: cy, r: 19, circle: true },
          ],
          {
            time: elapsed,
            dark,
            refract,
            smoothK,
            dispersion: 0.01,
            tintAlpha: dark ? 0.12 : 0.13,
            accent: lk > 0.5 ? accent : '#8e8e93',
          }
        );
      });
    `,
  },

  // 12. Focus Mode Switcher
  {
    slug: 'apple-glass-focus-modes',
    section: 'apple',
    group: 'apple-comms',
    titleZh: '苹果液态玻璃专注模式切换器',
    titleEn: 'Focus Mode Switcher',
    summaryZh: '多模式磨砂胶囊矩阵（工作 / 睡眠 / 个人 / 勿扰），WebGL2 SDF 液态玻璃高亮胶囊随选择流畅形变滑移。',
    summaryEn: 'Multi-mode frosted pill selector (Work, Sleep, Personal, DND) with an SDF liquid glass highlight pill morphing fluidly across tiles.',
    tags: ['液态玻璃', '苹果风', 'WebGL2', 'SDF融合'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '主焦点色', labelEn: 'Accent', type: 'color', defaultValue: '#5856d6' },
      { key: 'refract', labelZh: '折射强度', labelEn: 'Refraction', type: 'range', defaultValue: 0.046, min: 0.02, max: 0.08, step: 0.002 },
      { key: 'smoothK', labelZh: 'SDF 融合', labelEn: 'SDF Blend', type: 'range', defaultValue: 0.032, min: 0.008, max: 0.055, step: 0.002 },
    ],
    designNotes: {
      intentZh: '让四项 Focus 场景以统一的液态玻璃折射体承接切换动作，呈现柔润的跨格形变。',
      intentEn: 'Bridges four Focus modes with a single spring-driven SDF Liquid Glass highlight pill.',
      useCasesZh: ['系统专注模式面板', '多工作区/上下文快速切换器'],
      useCasesEn: ['System Focus mode selector', 'Multi-workspace context switcher'],
      engineeringZh: ['二维弹簧同步控制透镜 X/Y 位置与速度拉伸', '每种专注模式独立映射语义色温'],
      engineeringEn: ['2D damped springs control lens X/Y motion and velocity stretch', 'Each Focus mode maps cleanly to its semantic Apple tint'],
    },
    html: '<canvas id="lg-focus" class="lg-canvas"></canvas>',
    css: '.lg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; }',
    js: `
      const canvas = document.getElementById('lg-focus');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2400);

      const MODES = [
        { id: 'work', label: 'Work', sub: 'Slack & Mail', col: '#007aff' },
        { id: 'sleep', label: 'Sleep', sub: 'Until 7:00 AM', col: '#38bdf8' },
        { id: 'personal', label: 'Personal', sub: 'Friends Only', col: '#34c759' },
        { id: 'dnd', label: 'Do Not Disturb', sub: 'Silenced', col: '#5856d6' },
      ];

      let activeIdx = 3;
      const lensX = new FORMA.Spring(0, { stiffness: 280, damping: 23 });
      const lensY = new FORMA.Spring(0, { stiffness: 280, damping: 23 });
      let inited = false;

      function getLayout(w, h) {
        const panelW = Math.min(352, w - 40);
        const panelH = 166;
        const cx = w * 0.5;
        const cy = h * 0.5;
        const pad = 12;
        const gap = 10;
        const cellW = (panelW - pad * 2 - gap) * 0.5;
        const cellH = (panelH - pad * 2 - gap) * 0.5;
        const cells = MODES.map((m, i) => {
          const col = i % 2;
          const row = Math.floor(i / 2);
          return {
            x: cx - panelW * 0.5 + pad + col * (cellW + gap) + cellW * 0.5,
            y: cy - panelH * 0.5 + pad + row * (cellH + gap) + cellH * 0.5,
            w: cellW,
            h: cellH,
          };
        });
        return { panelW, panelH, cx, cy, cells };
      }

      function drawFocusIcon(ctx, id, x, y, col) {
        ctx.save();
        ctx.translate(x, y);
        ctx.strokeStyle = col;
        ctx.fillStyle = col;
        ctx.lineWidth = 1.9;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        if (id === 'work') {
          ctx.beginPath();
          ctx.roundRect(-8.5, -5, 17, 12, 2.5);
          ctx.stroke();
          ctx.beginPath();
          ctx.roundRect(-3.5, -8.5, 7, 3.5, 1.5);
          ctx.stroke();
        } else if (id === 'sleep') {
          ctx.beginPath();
          ctx.moveTo(-9, 4);
          ctx.lineTo(9, 4);
          ctx.moveTo(-9, -2);
          ctx.lineTo(-9, 7);
          ctx.moveTo(9, 1);
          ctx.lineTo(9, 7);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(-5, 0.5, 2.2, 0, Math.PI * 2);
          ctx.fill();
        } else if (id === 'personal') {
          ctx.beginPath();
          ctx.arc(0, -4.5, 3.8, 0, Math.PI * 2);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(0, 8.5, 7.5, Math.PI * 1.15, Math.PI * 1.85);
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(1, 0, 7.5, 0.35 * Math.PI, 1.75 * Math.PI);
          ctx.quadraticCurveTo(-1.5, -1, 1 + Math.cos(0.35 * Math.PI) * 7.5, Math.sin(0.35 * Math.PI) * 7.5);
          ctx.fill();
        }
        ctx.restore();
      }

      canvas.addEventListener('pointerdown', (e) => {
        const r = canvas.getBoundingClientRect();
        const px = e.clientX - r.left;
        const py = e.clientY - r.top;
        const lay = getLayout(r.width, r.height);
        idle.markInput();
        for (let i = 0; i < lay.cells.length; i++) {
          const c = lay.cells[i];
          if (Math.abs(px - c.x) <= c.w * 0.52 && Math.abs(py - c.y) <= c.h * 0.52) {
            activeIdx = i;
            return;
          }
        }
        activeIdx = (activeIdx + 1) % MODES.length;
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const { width: w, height: h } = surface.resize();
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#5856d6');
        const refract = Number(FORMA.params.refract ?? 0.046);
        const smoothK = Number(FORMA.params.smoothK ?? 0.032);
        const lay = getLayout(w, h);

        if (idle.idle) {
          activeIdx = Math.floor(Math.max(0, elapsed) / 1.65) % MODES.length;
        }

        const tc = lay.cells[activeIdx];
        if (!inited) {
          lensX.snap(tc.x);
          lensY.snap(tc.y);
          inited = true;
        } else {
          lensX.set(tc.x);
          lensY.set(tc.y);
        }
        lensX.step(dt);
        lensY.step(dt);

        const activeCol = activeIdx === 3 ? accent : MODES[activeIdx].col;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#f4f5f8';
          ctx.fillRect(0, 0, bw, bh);

          const ag = ctx.createRadialGradient(lensX.value, lensY.value, 12, lay.cx, lay.cy, 210);
          ag.addColorStop(0, dark ? 'rgba(88,86,214,0.24)' : 'rgba(88,86,214,0.16)');
          ag.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = ag;
          ctx.fillRect(0, 0, bw, bh);

          // Outer frosted deck
          ctx.beginPath();
          ctx.roundRect(lay.cx - lay.panelW * 0.5, lay.cy - lay.panelH * 0.5, lay.panelW, lay.panelH, 26);
          ctx.fillStyle = dark ? 'rgba(24,24,30,0.82)' : 'rgba(255,255,255,0.82)';
          ctx.fill();
          ctx.lineWidth = 1;
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.14)' : 'rgba(0,0,0,0.08)';
          ctx.stroke();

          for (let i = 0; i < MODES.length; i++) {
            const c = lay.cells[i];
            const m = MODES[i];
            const isAct = i === activeIdx;
            const col = i === 3 ? accent : m.col;

            ctx.beginPath();
            ctx.roundRect(c.x - c.w * 0.5, c.y - c.h * 0.5, c.w, c.h, 18);
            ctx.fillStyle = isAct
              ? (dark ? 'rgba(255,255,255,0.09)' : 'rgba(255,255,255,0.92)')
              : (dark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.025)');
            ctx.fill();

            // Icon circle
            const ix = c.x - c.w * 0.5 + 26;
            ctx.beginPath();
            ctx.arc(ix, c.y, 16, 0, Math.PI * 2);
            ctx.fillStyle = isAct ? col : (dark ? 'rgba(255,255,255,0.10)' : 'rgba(0,0,0,0.06)');
            ctx.fill();
            drawFocusIcon(ctx, m.id, ix, c.y, isAct ? '#ffffff' : col);

            ctx.textAlign = 'left';
            ctx.textBaseline = 'middle';
            ctx.fillStyle = isAct ? (dark ? '#ffffff' : '#111111') : (dark ? 'rgba(245,245,247,0.78)' : '#2c2c2e');
            ctx.font = '600 12.5px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
            ctx.fillText(m.label, ix + 24, c.y - 7);

            ctx.fillStyle = isAct ? col : (dark ? 'rgba(245,245,247,0.46)' : 'rgba(60,60,67,0.55)');
            ctx.font = '500 10px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
            ctx.fillText(isAct ? 'On · ' + m.sub : m.sub, ix + 24, c.y + 10);
          }
        });

        const stretchX = 1 + Math.min(0.18, Math.abs(lensX.velocity) * 0.00035);
        surface.render(
          [
            { x: lensX.value, y: lensY.value, w: tc.w, h: tc.h, r: 18, stretchX },
          ],
          {
            time: elapsed,
            dark,
            refract,
            smoothK,
            dispersion: 0.009,
            tintAlpha: dark ? 0.13 : 0.14,
            accent: activeCol,
          }
        );
      });
    `,
  },
];
