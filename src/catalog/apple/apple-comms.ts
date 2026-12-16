import type { ComponentItem } from '../../engine/types';

export const APPLE_COMMS: ComponentItem[] = [
  // 1. Quick Share Sheet
  {
    slug: 'apple-glass-share-sheet',
    section: 'apple',
    group: 'apple-comms',
    titleZh: '苹果液态玻璃快捷分享栏',
    titleEn: 'Quick Share Sheet',
    summaryZh: 'WebGL2 SDF 水平液态玻璃分享托盘与 4 枚 SF 风格矢量图标，阻尼弹簧驱动速度拉伸凸面透镜平滑掠过，并联动弹出下方磨砂确认胶囊。',
    summaryEn: 'WebGL2 SDF horizontal glass tray with 4 crisp SF-grade action icons; a velocity-stretched convex lens glides with damped spring physics and syncs with a floating frosted confirmation pill.',
    tags: ['液态玻璃', '苹果风', 'WebGL2', '光学透镜'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '主色调', labelEn: 'Accent', type: 'color', defaultValue: '#34c759' },
      { key: 'refract', labelZh: '折射强度', labelEn: 'Refraction', type: 'range', defaultValue: 0.032, min: 0.014, max: 0.07, step: 0.002 },
      { key: 'smoothK', labelZh: '液态融合度', labelEn: 'Metaball Blend', type: 'range', defaultValue: 0.022, min: 0.004, max: 0.05, step: 0.002 },
    ],
    designNotes: {
      intentZh: '以单 Pass WebGL2 SDF 光学透镜与前景矢量分离层重现 iOS 26 快捷分享栏的纯净通透与速度形变质感。',
      intentEn: 'Recreates the iOS 26 quick share sheet with single-pass WebGL2 SDF edge refraction, reactive colored aura, and razor-sharp foreground vector iconography.',
      useCasesZh: ['内容详情页悬浮分享条', '媒体预览快速分发工具栏'],
      useCasesEn: ['Floating share tray on media cards', 'Quick action dock for content previews'],
      engineeringZh: ['WebGL2 光学玻璃底座与 DPR2 前景 2D 矢量层解耦', '弹簧速度驱动透镜水平拉伸与下方确认胶囊同步弹跳'],
      engineeringEn: ['Decoupled WebGL2 Liquid Glass substrate and crisp 2D foreground overlay', 'Spring velocity modulates lens stretchX and confirmation pill spring pop'],
    },
    html: '<canvas id="lg-share" class="lg-canvas"></canvas><canvas id="lg-share-fg" class="lg-fg"></canvas>',
    css: '.lg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; } .lg-fg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; pointer-events: none; }',
    js: `
      const canvas = document.getElementById('lg-share');
      const fgCanvas = document.getElementById('lg-share-fg');
      const fgCtx = fgCanvas.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2400);

      const ACTIONS = [
        { id: 'copy', label: 'Copy', toast: 'Link Copied', check: true, color: '#22c55e' },
        { id: 'airdrop', label: 'AirDrop', toast: 'AirDrop Ready', check: false, color: '#007aff' },
        { id: 'messages', label: 'Messages', toast: 'Messages Sent', check: true, color: '#34c759' },
        { id: 'mail', label: 'Mail', toast: 'Mail Draft Ready', check: false, color: '#5856d6' },
      ];

      let selected = 0;
      let hovered = -1;
      let idleStep = 0;

      const lensX = new FORMA.Spring(0, { stiffness: 300, damping: 23 });
      const lensScale = new FORMA.Spring(1, { stiffness: 380, damping: 20 });
      const toastPop = new FORMA.Spring(1, { stiffness: 300, damping: 20 });

      function getLayout(w, h) {
        const S = Math.min(w / 580, h / 380);
        const trayW = 394 * S;
        const trayH = 86 * S;
        const cx = w * 0.5;
        const cy = h * 0.42;
        const padX = 12 * S;
        const slotW = (trayW - padX * 2) / ACTIONS.length;
        const startX = cx - trayW * 0.5 + padX + slotW * 0.5;
        const toastW = 194 * S;
        const toastH = 44 * S;
        const toastY = cy + trayH * 0.5 + 50 * S;
        return { S, trayW, trayH, cx, cy, padX, slotW, startX, toastW, toastH, toastY };
      }

      function isInCapsule(px, py, cx, cy, w, h) {
        const halfStraight = Math.max(0, (w - h) * 0.5);
        const dx = Math.max(0, Math.abs(px - cx) - halfStraight);
        return Math.hypot(dx, py - cy) <= h * 0.5;
      }

      function drawShareIcon(ctx, id, x, y, S, color, active, isHovered) {
        ctx.save();
        ctx.translate(x, y);
        const sc = (active ? 1.07 : (isHovered ? 1.03 : 1.0)) * S;
        ctx.scale(sc, sc);
        ctx.strokeStyle = color;
        ctx.fillStyle = color;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        if (id === 'copy') {
          ctx.rotate(-Math.PI * 0.25);
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.roundRect(-12, -4.5, 13.5, 9, 4.5);
          ctx.stroke();
          ctx.beginPath();
          ctx.roundRect(-1.5, -4.5, 13.5, 9, 4.5);
          ctx.stroke();
        } else if (id === 'airdrop') {
          ctx.lineWidth = 2.0;
          for (let r = 1; r <= 3; r++) {
            ctx.beginPath();
            ctx.arc(0, 1.5, 3.2 + r * 3.1, Math.PI * 0.78, Math.PI * 2.22);
            ctx.stroke();
          }
          ctx.beginPath();
          ctx.moveTo(0, 1.5);
          ctx.lineTo(-4.8, 10.5);
          ctx.lineTo(4.8, 10.5);
          ctx.closePath();
          ctx.fill();
        } else if (id === 'messages') {
          ctx.beginPath();
          ctx.ellipse(0, -1.5, 11.8, 9.2, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.beginPath();
          ctx.moveTo(-4, 6.2);
          ctx.quadraticCurveTo(-8.5, 9.8, -11.5, 10.5);
          ctx.quadraticCurveTo(-7.2, 6.2, -7.2, 3.5);
          ctx.closePath();
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.roundRect(-12, -8.5, 24, 17, 3.5);
          ctx.fill();
          ctx.strokeStyle = FORMA.theme === 'dark' ? '#18181d' : '#ffffff';
          ctx.lineWidth = 2.0;
          ctx.beginPath();
          ctx.moveTo(-10.5, -7);
          ctx.lineTo(0, 1.5);
          ctx.lineTo(10.5, -7);
          ctx.stroke();
        }
        ctx.restore();
      }

      function selectIndex(idx) {
        const next = FORMA.clamp(idx, 0, ACTIONS.length - 1);
        selected = next;
        lensScale.impulse(1.6);
        toastPop.snap(0.76);
        toastPop.set(1);
      }

      FORMA.onUpdate(({ reason }) => {
        if (reason === 'reset') {
          selected = 0;
          hovered = -1;
          idleStep = 0;
        }
      });

      canvas.addEventListener('pointermove', (e) => {
        const rect = canvas.getBoundingClientRect();
        const px = e.clientX - rect.left;
        const py = e.clientY - rect.top;
        const lay = getLayout(rect.width, rect.height);
        if (isInCapsule(px, py, lay.cx, lay.cy, lay.trayW, lay.trayH)) {
          hovered = FORMA.clamp(Math.floor((px - (lay.cx - lay.trayW * 0.5 + lay.padX)) / lay.slotW), 0, ACTIONS.length - 1);
          idle.markInput();
        } else {
          hovered = -1;
        }
      });

      canvas.addEventListener('pointerleave', () => { hovered = -1; });

      canvas.addEventListener('pointerdown', (e) => {
        const rect = canvas.getBoundingClientRect();
        const px = e.clientX - rect.left;
        const py = e.clientY - rect.top;
        const lay = getLayout(rect.width, rect.height);
        const inTray = isInCapsule(px, py, lay.cx, lay.cy, lay.trayW, lay.trayH);
        const inToast = isInCapsule(px, py, lay.cx, lay.toastY, lay.toastW, lay.toastH);
        if (!inTray && !inToast) return;
        idle.markInput();
        if (inTray) {
          const idx = FORMA.clamp(Math.floor((px - (lay.cx - lay.trayW * 0.5 + lay.padX)) / lay.slotW), 0, ACTIONS.length - 1);
          selectIndex(idx);
        } else {
          selectIndex((selected + 1) % ACTIONS.length);
        }
      });

      let inited = false;

      FORMA.createLoop(({ dt, elapsed }) => {
        const { width: w, height: h, dpr } = surface.resize();
        const fw = Math.max(1, Math.round(w * dpr));
        const fh = Math.max(1, Math.round(h * dpr));
        if (fgCanvas.width !== fw || fgCanvas.height !== fh) {
          fgCanvas.width = fw;
          fgCanvas.height = fh;
        }

        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#34c759');
        const refract = Number(FORMA.params.refract ?? 0.032);
        const smoothK = Number(FORMA.params.smoothK ?? 0.022);
        const lay = getLayout(w, h);
        const S = lay.S;

        if (idle.idle) {
          const step = Math.floor(Math.max(0, elapsed + 0.12) / 0.82) % ACTIONS.length;
          if (step !== idleStep) {
            idleStep = step;
            selectIndex(step);
          }
        }

        const activeIdx = selected;
        const activeAction = ACTIONS[activeIdx];
        const activeCol = activeIdx === 0 ? accent : activeAction.color;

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
        toastPop.set(1);
        toastPop.step(dt);

        const speedRatio = Math.min(0.28, Math.abs(lensX.velocity) * 0.00042 / Math.max(S, 0.5));
        const stretchX = 1 + speedRatio;
        const lw = (lay.slotW - 4 * S) * FORMA.clamp(lensScale.value, 0.95, 1.09);
        const lh = (lay.trayH - 12 * S) / Math.sqrt(stretchX);
        const tp = FORMA.clamp(toastPop.value, 0.72, 1.08);
        const tw = lay.toastW * (0.94 + 0.06 * tp);
        const th = lay.toastH * (0.94 + 0.06 * tp);

        // Background texture for WebGL2 refraction (pure gallery stage + tight localized aura + faint moving icons)
        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#ffffff';
          ctx.fillRect(0, 0, bw, bh);

          // Tight localized colored glow strictly beneath active lens & toast
          const rgbA = FORMA.hexToRgbNorm(activeCol);
          const r8 = Math.round(rgbA[0] * 255);
          const g8 = Math.round(rgbA[1] * 255);
          const b8 = Math.round(rgbA[2] * 255);
          const gLens = ctx.createRadialGradient(lensX.value, lay.cy + 6 * S, 4 * S, lensX.value, lay.cy + 6 * S, 70 * S);
          gLens.addColorStop(0, 'rgba(' + r8 + ',' + g8 + ',' + b8 + ',' + (dark ? 0.24 : 0.14) + ')');
          gLens.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = gLens;
          ctx.fillRect(0, 0, bw, bh);

          const gToast = ctx.createRadialGradient(lay.cx, lay.toastY + 4 * S, 4 * S, lay.cx, lay.toastY + 4 * S, 78 * S);
          gToast.addColorStop(0, 'rgba(' + r8 + ',' + g8 + ',' + b8 + ',' + (dark ? 0.20 : 0.11) + ')');
          gToast.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = gToast;
          ctx.fillRect(0, 0, bw, bh);

          // Faint icon refraction ghosts strictly while lens is moving
          if (speedRatio > 0.015) {
            ctx.save();
            ctx.globalAlpha = Math.min(0.28, speedRatio * 1.25);
            for (let i = 0; i < ACTIONS.length; i++) {
              const ax = lay.startX + i * lay.slotW;
              const col = i === activeIdx ? activeCol : (dark ? '#94a3b8' : '#64748b');
              drawShareIcon(ctx, ACTIONS[i].id, ax, lay.cy - 10 * S, S, col, i === activeIdx);
            }
            ctx.restore();
          }
        });

        surface.render(
          [
            { x: lay.cx, y: lay.cy, w: lay.trayW, h: lay.trayH, r: lay.trayH * 0.5 },
            { x: lensX.value, y: lay.cy, w: lw, h: lh, r: lh * 0.5, stretchX },
            { x: lay.cx, y: lay.toastY, w: tw, h: th, r: th * 0.5 },
          ],
          {
            time: elapsed,
            dark,
            refract,
            smoothK,
            bevelWidth: 0.032,
            dispersion: 0.0046,
            blurRadius: 2.2,
            tintAlpha: dark ? 0.16 : 0.36,
            accent: activeCol,
            glowColor: activeCol,
            glowStrength: dark ? 0.22 : 0.10,
          }
        );

        // Crisp foreground 2D overlay (zero bevel smearing)
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        // Crisp subtle glass outer rim definition for main tray and toast pill
        fgCtx.save();
        fgCtx.beginPath();
        fgCtx.roundRect(lay.cx - lay.trayW * 0.5, lay.cy - lay.trayH * 0.5, lay.trayW, lay.trayH, lay.trayH * 0.5);
        fgCtx.lineWidth = 1.15 * S;
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.16)' : 'rgba(15,23,42,0.085)';
        fgCtx.stroke();

        fgCtx.beginPath();
        fgCtx.roundRect(lay.cx - tw * 0.5, lay.toastY - th * 0.5, tw, th, th * 0.5);
        fgCtx.stroke();
        fgCtx.restore();

        // Subtle hover preview halo on hovered non-selected slot (never moves primary selected lens)
        if (hovered >= 0 && hovered !== activeIdx) {
          const hx = lay.startX + hovered * lay.slotW;
          const hW = lay.slotW - 8 * S;
          const hH = lay.trayH - 16 * S;
          fgCtx.save();
          fgCtx.beginPath();
          fgCtx.roundRect(hx - hW * 0.5, lay.cy - hH * 0.5, hW, hH, hH * 0.5);
          fgCtx.fillStyle = dark ? 'rgba(255,255,255,0.075)' : 'rgba(15,23,42,0.045)';
          fgCtx.fill();
          fgCtx.restore();
        }

        // Elevated sliding glass lens pill with crisp raised bevel, inner highlight & subtle chromatic rim
        const lDrawW = lw * stretchX;
        const lLeft = lensX.value - lDrawW * 0.5;
        const lTop = lay.cy - lh * 0.5;
        fgCtx.save();
        fgCtx.beginPath();
        fgCtx.roundRect(lLeft, lTop, lDrawW, lh, lh * 0.5);
        const lg = fgCtx.createLinearGradient(lensX.value, lTop, lensX.value, lTop + lh);
        if (dark) {
          lg.addColorStop(0, 'rgba(255,255,255,0.22)');
          lg.addColorStop(0.55, 'rgba(255,255,255,0.09)');
          lg.addColorStop(1, 'rgba(255,255,255,0.14)');
        } else {
          lg.addColorStop(0, 'rgba(255,255,255,0.97)');
          lg.addColorStop(0.58, 'rgba(246,249,253,0.82)');
          lg.addColorStop(1, 'rgba(232,238,247,0.92)');
        }
        fgCtx.fillStyle = lg;
        fgCtx.shadowColor = dark ? 'rgba(0,0,0,0.52)' : 'rgba(15,23,42,0.15)';
        fgCtx.shadowBlur = 13 * S;
        fgCtx.shadowOffsetY = 3.5 * S;
        fgCtx.fill();
        fgCtx.shadowColor = 'transparent';

        // Crisp outer glass bevel edge
        fgCtx.lineWidth = 1.25 * S;
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.34)' : 'rgba(15,23,42,0.12)';
        fgCtx.stroke();

        // Inner bright specular highlight rim
        fgCtx.beginPath();
        fgCtx.roundRect(lLeft + 1.2 * S, lTop + 1.2 * S, lDrawW - 2.4 * S, lh - 2.4 * S, Math.max(2, lh * 0.5 - 1.2 * S));
        fgCtx.lineWidth = 1.4 * S;
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.28)' : 'rgba(255,255,255,0.98)';
        fgCtx.stroke();
        fgCtx.restore();

        // 4 crisp action icons + captions
        for (let i = 0; i < ACTIONS.length; i++) {
          const ax = lay.startX + i * lay.slotW;
          const isAct = i === activeIdx;
          const isHov = i === hovered && !isAct;
          const iconCol = isAct
            ? activeCol
            : (isHov ? (dark ? 'rgba(245,245,247,0.90)' : '#3a3a3c') : (dark ? 'rgba(245,245,247,0.68)' : '#6e6e73'));
          drawShareIcon(fgCtx, ACTIONS[i].id, ax, lay.cy - (isHov ? 10.8 : 10) * S, S, iconCol, isAct, isHov);

          fgCtx.fillStyle = isAct
            ? (dark ? '#ffffff' : '#111111')
            : (isHov ? (dark ? 'rgba(245,245,247,0.82)' : '#3a3a3c') : (dark ? 'rgba(245,245,247,0.58)' : '#6e6e73'));
          fgCtx.font = (isAct ? '600 ' : '500 ') + (12 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          fgCtx.textAlign = 'center';
          fgCtx.textBaseline = 'middle';
          fgCtx.fillText(ACTIONS[i].label, ax, lay.cy + 20 * S);
        }

        // Crisp confirmation toast pill contents
        fgCtx.save();
        fgCtx.translate(lay.cx, lay.toastY);
        fgCtx.scale(0.94 + 0.06 * tp, 0.94 + 0.06 * tp);
        fgCtx.font = '600 ' + (13.5 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        const textW = fgCtx.measureText(activeAction.toast).width;
        const badgeSize = activeAction.check ? 18 * S : 8 * S;
        const gap = 9 * S;
        const totalW = badgeSize + gap + textW;
        const startBx = -totalW * 0.5;

        if (activeAction.check) {
          const bx = startBx + 9 * S;
          fgCtx.beginPath();
          fgCtx.arc(bx, 0, 9.5 * S, 0, Math.PI * 2);
          fgCtx.fillStyle = activeCol;
          fgCtx.fill();
          fgCtx.strokeStyle = '#ffffff';
          fgCtx.lineWidth = 2.1 * S;
          fgCtx.lineCap = 'round';
          fgCtx.lineJoin = 'round';
          fgCtx.beginPath();
          fgCtx.moveTo(bx - 4.0 * S, 0.4 * S);
          fgCtx.lineTo(bx - 1.1 * S, 3.3 * S);
          fgCtx.lineTo(bx + 4.3 * S, -3.0 * S);
          fgCtx.stroke();
        } else {
          fgCtx.beginPath();
          fgCtx.arc(startBx + 4 * S, 0, 4.2 * S, 0, Math.PI * 2);
          fgCtx.fillStyle = activeCol;
          fgCtx.fill();
        }

        fgCtx.fillStyle = activeAction.check
          ? (dark ? '#4ade80' : '#15803d')
          : (dark ? '#f5f5f7' : '#111111');
        fgCtx.textAlign = 'left';
        fgCtx.textBaseline = 'middle';
        fgCtx.fillText(activeAction.toast, startBx + badgeSize + gap, 0.5 * S);
        fgCtx.restore();

        fgCtx.restore();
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
    summaryZh: '纯净液态玻璃胶囊左嵌虹彩流体等离子晶球，随 Listening 与 Thinking 语音语义状态自然切换，右侧五段虹彩声波柱实时跳动。',
    summaryEn: 'Crystal Liquid Glass capsule housing a swirling iridescent plasma orb that shifts smoothly across Listening, Thinking, and Responding states with a 5-bar chromatic voice cadence meter.',
    tags: ['液态玻璃', '苹果风', 'WebGL2', '光学晶球'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '虹彩主色', labelEn: 'Orb Accent', type: 'color', defaultValue: '#8b5cf6' },
      { key: 'refract', labelZh: '晶球折射', labelEn: 'Refraction', type: 'range', defaultValue: 0.036, min: 0.015, max: 0.075, step: 0.002 },
      { key: 'promptText', labelZh: '标题文案', labelEn: 'Status Title', type: 'text', defaultValue: 'Listening...' },
    ],
    designNotes: {
      intentZh: '以多轨椭圆等离子光丝与圆形 SDF 晶球呈现 Apple Intelligence 的声场呼吸与虹彩聚焦。',
      intentEn: 'Pairs multi-orbit chromatic plasma ribbons inside a circular SDF crystal lens for Apple Intelligence voice presence.',
      useCasesZh: ['系统级 AI 语音助手入口', '智能摘要与上下文思考浮层胶囊'],
      useCasesEn: ['System-wide AI assistant capsule', 'Smart summary and context synthesis overlay pill'],
      engineeringZh: ['胶囊主体与左侧光学晶球双 SDF 融合', '五色渐变声波条与点击冲击波弹簧联动'],
      engineeringEn: ['Dual SDF primitives (capsule + crystal orb) blended via smooth-min', '5-bar rainbow equalizer coupled to damped pulse spring'],
    },
    html: '<canvas id="lg-ai-orb" class="lg-canvas"></canvas><canvas id="lg-ai-orb-fg" class="lg-fg"></canvas>',
    css: '.lg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; } .lg-fg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; pointer-events: none; }',
    js: `
      const canvas = document.getElementById('lg-ai-orb');
      const fgCanvas = document.getElementById('lg-ai-orb-fg');
      const fgCtx = fgCanvas.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2600);

      const STATES = [
        { title: 'Listening...', sub: 'Voice input active', dot: '#3b82f6', glow: '#6366f1' },
        { title: 'Thinking...', sub: 'Synthesizing context', dot: '#8b5cf6', glow: '#8b5cf6' },
        { title: 'Responding...', sub: 'Drafting reply', dot: '#ec4899', glow: '#ec4899' },
      ];
      const BAR_COLORS = ['#3b82f6', '#6366f1', '#a855f7', '#ec4899', '#f59e0b'];

      let stateIdx = 0;
      let ripple = 0;
      let lastAutoSwitch = 0;

      const pulseSpring = new FORMA.Spring(0, { stiffness: 220, damping: 14 });
      const textFade = new FORMA.Spring(1, { stiffness: 260, damping: 24 });

      function nextState() {
        stateIdx = (stateIdx + 1) % STATES.length;
        pulseSpring.impulse(6.5);
        ripple = 1.0;
        textFade.snap(0.25);
        textFade.set(1);
      }

      FORMA.onUpdate(({ reason }) => {
        if (reason === 'reset') {
          stateIdx = 0;
          ripple = 0;
          lastAutoSwitch = 0;
        }
      });

      canvas.addEventListener('pointerdown', () => {
        idle.markInput();
        nextState();
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const { width: w, height: h, dpr } = surface.resize();
        const fw = Math.max(1, Math.round(w * dpr));
        const fh = Math.max(1, Math.round(h * dpr));
        if (fgCanvas.width !== fw || fgCanvas.height !== fh) {
          fgCanvas.width = fw;
          fgCanvas.height = fh;
        }

        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#8b5cf6');
        const refract = Number(FORMA.params.refract ?? 0.036);
        const customTitle = String(FORMA.params.promptText || '');

        if (idle.idle && elapsed - lastAutoSwitch > 0.78) {
          lastAutoSwitch = elapsed;
          nextState();
        }

        pulseSpring.set(0);
        pulseSpring.step(dt);
        textFade.set(1);
        textFade.step(dt);
        ripple = Math.max(0, ripple - dt * 1.25);

        const S = Math.min(w / 560, h / 360);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const breathe = Math.sin(elapsed * 2.6) * 0.5 + 0.5;
        const energy = FORMA.clamp(0.32 + breathe * 0.25 + Math.abs(pulseSpring.value) * 0.85, 0, 1.4);

        const pillW = (368 + pulseSpring.value * 5) * S;
        const pillH = (86 + Math.abs(pulseSpring.value) * 2.2) * S;
        const orbX = cx - pillW * 0.5 + 45 * S;
        const orbY = cy;
        const orbR = (27.5 + breathe * 1.6 + Math.max(0, pulseSpring.value) * 2.4) * S;
        const st = STATES[stateIdx];

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#ffffff';
          ctx.fillRect(0, 0, bw, bh);

          // Tight multi-chromatic Apple Intelligence aura strictly behind left orb end
          const gBlue = ctx.createRadialGradient(orbX - 10 * S, orbY - 12 * S, 3 * S, orbX - 6 * S, orbY - 8 * S, 68 * S);
          gBlue.addColorStop(0, dark ? 'rgba(56,189,248,0.44)' : 'rgba(56,189,248,0.34)');
          gBlue.addColorStop(0.52, dark ? 'rgba(99,102,241,0.18)' : 'rgba(99,102,241,0.12)');
          gBlue.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = gBlue;
          ctx.fillRect(0, 0, bw, bh);

          const gWarm = ctx.createRadialGradient(orbX + 8 * S, orbY + 14 * S, 3 * S, orbX + 10 * S, orbY + 14 * S, 58 * S);
          gWarm.addColorStop(0, dark ? 'rgba(251,146,60,0.34)' : 'rgba(251,146,60,0.28)');
          gWarm.addColorStop(0.55, dark ? 'rgba(236,72,153,0.14)' : 'rgba(236,72,153,0.10)');
          gWarm.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = gWarm;
          ctx.fillRect(0, 0, bw, bh);

          if (ripple > 0.01) {
            ctx.save();
            ctx.beginPath();
            ctx.arc(orbX, orbY, orbR + (1 - ripple) * 54 * S, 0, Math.PI * 2);
            ctx.strokeStyle = accent;
            ctx.globalAlpha = ripple * 0.28;
            ctx.lineWidth = 2 * S;
            ctx.stroke();
            ctx.restore();
          }
        });

        surface.render(
          [
            { x: cx, y: cy, w: pillW, h: pillH, r: pillH * 0.5 },
            { x: orbX, y: orbY, r: orbR + 4 * S, circle: true },
          ],
          {
            time: elapsed,
            dark,
            refract,
            smoothK: 0.024,
            bevelWidth: 0.032,
            dispersion: 0.006,
            blurRadius: 2.2,
            tintAlpha: dark ? 0.14 : 0.34,
            accent,
            glowColor: stateIdx === 0 ? '#60a5fa' : st.glow,
            glowStrength: dark ? 0.16 : 0.04,
          }
        );

        // Foreground crisp swirling crystal orb + chromatic glass bezel + typography + 5-bar chromatic equalizer
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        // Subtle crisp capsule rim + left-end iridescent chromatic glass bezel
        fgCtx.save();
        fgCtx.beginPath();
        fgCtx.roundRect(cx - pillW * 0.5, cy - pillH * 0.5, pillW, pillH, pillH * 0.5);
        fgCtx.clip();
        const bezelGrad = fgCtx.createLinearGradient(orbX - orbR * 1.4, orbY - orbR * 1.4, orbX + orbR * 1.4, orbY + orbR * 1.4);
        bezelGrad.addColorStop(0, 'rgba(56,189,248,0.42)');
        bezelGrad.addColorStop(0.42, 'rgba(168,85,247,0.34)');
        bezelGrad.addColorStop(0.74, 'rgba(236,72,153,0.36)');
        bezelGrad.addColorStop(1, 'rgba(251,146,60,0.40)');
        fgCtx.beginPath();
        fgCtx.arc(orbX, orbY, orbR + 7.5 * S, 0, Math.PI * 2);
        fgCtx.strokeStyle = bezelGrad;
        fgCtx.lineWidth = 6.5 * S;
        fgCtx.stroke();
        fgCtx.restore();

        fgCtx.save();
        fgCtx.beginPath();
        fgCtx.roundRect(cx - pillW * 0.5, cy - pillH * 0.5, pillW, pillH, pillH * 0.5);
        fgCtx.lineWidth = 1.15 * S;
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.18)' : 'rgba(15,23,42,0.085)';
        fgCtx.stroke();
        fgCtx.restore();

        // Glowing fluid Siri / Apple Intelligence Orb (deep sapphire core + vivid chromatic ribbons)
        fgCtx.save();
        fgCtx.beginPath();
        fgCtx.arc(orbX, orbY, orbR, 0, Math.PI * 2);
        fgCtx.clip();

        const coreBg = fgCtx.createRadialGradient(orbX - 4 * S, orbY - 5 * S, 2 * S, orbX, orbY, orbR * 1.05);
        coreBg.addColorStop(0, '#3b82f6');
        coreBg.addColorStop(0.45, '#1d4ed8');
        coreBg.addColorStop(0.82, '#1e3a8a');
        coreBg.addColorStop(1, '#172554');
        fgCtx.fillStyle = coreBg;
        fgCtx.fillRect(orbX - orbR, orbY - orbR, orbR * 2, orbR * 2);

        // Saturated moving plasma lobes
        const lobes = [
          { col: 'rgba(56,189,248,0.88)', ang: elapsed * 1.9, dist: 10 * S, r: 17 * S },
          { col: 'rgba(236,72,153,0.84)', ang: -elapsed * 1.45 + 2.0, dist: 10 * S, r: 16 * S },
          { col: 'rgba(251,146,60,0.86)', ang: elapsed * 1.25 + 4.2, dist: 11 * S, r: 15 * S },
          { col: 'rgba(167,139,250,0.72)', ang: -elapsed * 2.1 + 0.8, dist: 7 * S, r: 13 * S },
        ];
        fgCtx.globalCompositeOperation = 'screen';
        for (let i = 0; i < lobes.length; i++) {
          const lb = lobes[i];
          const lx = orbX + Math.cos(lb.ang) * lb.dist;
          const ly = orbY + Math.sin(lb.ang) * lb.dist;
          const lg = fgCtx.createRadialGradient(lx, ly, 1, lx, ly, lb.r);
          lg.addColorStop(0, lb.col);
          lg.addColorStop(1, 'rgba(0,0,0,0)');
          fgCtx.fillStyle = lg;
          fgCtx.beginPath();
          fgCtx.arc(lx, ly, lb.r, 0, Math.PI * 2);
          fgCtx.fill();
        }

        // 3 interlocking luminous plasma ribbon rings inside the orb
        const ribbons = [
          { rot: elapsed * 1.35, rx: orbR * 0.84, ry: orbR * 0.42, col: 'rgba(125,211,252,0.96)', lw: 2.8 * S },
          { rot: -elapsed * 1.1 + 1.05, rx: orbR * 0.80, ry: orbR * 0.46, col: 'rgba(244,114,182,0.96)', lw: 2.6 * S },
          { rot: elapsed * 0.85 + 2.15, rx: orbR * 0.76, ry: orbR * 0.38, col: 'rgba(253,186,116,0.94)', lw: 2.4 * S },
        ];
        for (let i = 0; i < ribbons.length; i++) {
          const rb = ribbons[i];
          fgCtx.save();
          fgCtx.translate(orbX, orbY);
          fgCtx.rotate(rb.rot);
          fgCtx.beginPath();
          fgCtx.ellipse(0, 0, rb.rx, rb.ry, 0, 0, Math.PI * 2);
          fgCtx.strokeStyle = rb.col;
          fgCtx.lineWidth = rb.lw;
          fgCtx.stroke();
          fgCtx.restore();
        }

        // Tight top-left crystal specular highlight (keeps core rich & deep)
        fgCtx.globalCompositeOperation = 'source-over';
        const spec = fgCtx.createRadialGradient(orbX - orbR * 0.38, orbY - orbR * 0.42, 0.8 * S, orbX - orbR * 0.30, orbY - orbR * 0.32, orbR * 0.44);
        spec.addColorStop(0, 'rgba(255,255,255,0.95)');
        spec.addColorStop(0.45, 'rgba(255,255,255,0.22)');
        spec.addColorStop(1, 'rgba(255,255,255,0)');
        fgCtx.fillStyle = spec;
        fgCtx.beginPath();
        fgCtx.arc(orbX, orbY, orbR, 0, Math.PI * 2);
        fgCtx.fill();
        fgCtx.restore();

        // Outer glass rim on orb
        fgCtx.beginPath();
        fgCtx.arc(orbX, orbY, orbR, 0, Math.PI * 2);
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.48)' : 'rgba(255,255,255,0.96)';
        fgCtx.lineWidth = 1.8 * S;
        fgCtx.stroke();

        // Text stack
        const tx = orbX + orbR + 18 * S;
        const tf = FORMA.clamp(textFade.value, 0, 1);
        fgCtx.save();
        fgCtx.globalAlpha = tf;
        const titleStr = stateIdx === 0 && customTitle && customTitle !== 'Listening...' ? customTitle : st.title;
        fgCtx.fillStyle = dark ? '#f5f5f7' : '#111111';
        fgCtx.font = '600 ' + (16.5 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
        fgCtx.textAlign = 'left';
        fgCtx.textBaseline = 'middle';
        fgCtx.fillText(titleStr.slice(0, 20), tx, cy - 9 * S);

        // Pulsing small dot + subtitle
        fgCtx.beginPath();
        fgCtx.arc(tx + 3.5 * S, cy + 12 * S, 2.8 * S, 0, Math.PI * 2);
        fgCtx.fillStyle = st.dot;
        fgCtx.fill();

        fgCtx.fillStyle = dark ? 'rgba(245,245,247,0.58)' : '#6e6e73';
        fgCtx.font = '500 ' + (11.5 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        fgCtx.fillText(st.sub, tx + 11 * S, cy + 12 * S);
        fgCtx.restore();

        // 5-bar chromatic voice equalizer on right
        const barsRight = cx + pillW * 0.5 - 24 * S;
        const barStep = 7.4 * S;
        const barsStart = barsRight - 4 * barStep;
        const barSpeed = stateIdx === 1 ? 5.2 : 7.6;
        for (let b = 0; b < 5; b++) {
          const wave = Math.sin(elapsed * barSpeed + b * 1.15) * 0.5 + 0.5;
          const secondary = Math.cos(elapsed * (barSpeed * 0.58) - b * 0.8) * 0.5 + 0.5;
          const bhBar = (8 + (wave * 0.65 + secondary * 0.35) * (17 + energy * 10)) * S;
          fgCtx.fillStyle = BAR_COLORS[b];
          fgCtx.beginPath();
          fgCtx.roundRect(barsStart + b * barStep - 2.1 * S, cy - bhBar * 0.5, 4.2 * S, bhBar, 2.1 * S);
          fgCtx.fill();
        }

        fgCtx.restore();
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
    summaryZh: '悬浮磨砂来电胶囊两侧配猩红挂断与苹果绿接听晶球按钮，绿侧伴随脉冲声波环与红绿双色环境光晕，点击平滑变形为通话计时态。',
    summaryEn: 'Floating crystal call pill with glossy crimson Decline and Apple-green Accept orb buttons, dual-tone ambient halos, pulsing answer sonar rings, and smooth morph into an active call timer.',
    tags: ['液态玻璃', '苹果风', 'WebGL2', 'iOS 交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '接听绿色', labelEn: 'Accept Accent', type: 'color', defaultValue: '#34c759' },
      { key: 'refract', labelZh: '折射强度', labelEn: 'Refraction', type: 'range', defaultValue: 0.032, min: 0.015, max: 0.07, step: 0.002 },
      { key: 'caller', labelZh: '来电人', labelEn: 'Caller Name', type: 'text', defaultValue: 'Maya Lin' },
    ],
    designNotes: {
      intentZh: '将来电双侧对称操作与通话计时状态收束于同一枚纯净液态玻璃胶囊。',
      intentEn: 'Unifies symmetrical Decline/Accept incoming alert and active call timer inside one morphing Liquid Glass pill.',
      useCasesZh: ['桌面/移动顶部悬浮来电条', 'VoIP 与协作语音通话胶囊'],
      useCasesEn: ['Floating top incoming call banner', 'VoIP and team voice call pill'],
      engineeringZh: ['红绿双极环境光晕与同心接听声波脉冲环', '点击或自动演示平滑变形为通话计时与实时声波态'],
      engineeringEn: ['Dual-pole red/green ambient auras with concentric sonar rings', 'Click or idle showcase morphs smoothly into live timer and audio bars'],
    },
    html: '<canvas id="lg-call" class="lg-canvas"></canvas><canvas id="lg-call-fg" class="lg-fg"></canvas>',
    css: '.lg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; } .lg-fg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; pointer-events: none; }',
    js: `
      const canvas = document.getElementById('lg-call');
      const fgCanvas = document.getElementById('lg-call-fg');
      const fgCtx = fgCanvas.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2800);

      let inCall = false;
      let callSec = 0;
      let idleT = 0;
      const morph = new FORMA.Spring(0, { stiffness: 240, damping: 23 });
      const bump = new FORMA.Spring(0, { stiffness: 260, damping: 16 });

      function getLayout(w, h, m) {
        const S = Math.min(w / 560, h / 360);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const pillW = FORMA.lerp(378, 344, m) * S;
        const pillH = 78 * S;
        const btnR = 24 * S;
        const declineX = cx - pillW * 0.5 + 39 * S;
        const acceptX = cx + pillW * 0.5 - 39 * S;
        return { S, cx, cy, pillW, pillH, btnR, declineX, acceptX };
      }

      function drawHandset(ctx, x, y, S, rot) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rot);
        ctx.scale(S, S);
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.moveTo(-10.5, 1.5);
        ctx.bezierCurveTo(-11.2, -3.6, -5.2, -6.2, 0, -6.2);
        ctx.bezierCurveTo(5.2, -6.2, 11.2, -3.6, 10.5, 1.5);
        ctx.bezierCurveTo(10.2, 3.6, 8.2, 4.3, 6.2, 3.6);
        ctx.lineTo(4.2, 2.8);
        ctx.bezierCurveTo(3.2, 2.4, 3.0, 1.0, 2.8, 0.2);
        ctx.bezierCurveTo(1.2, -0.4, -1.2, -0.4, -2.8, 0.2);
        ctx.bezierCurveTo(-3.0, 1.0, -3.2, 2.4, -4.2, 2.8);
        ctx.lineTo(-6.2, 3.6);
        ctx.bezierCurveTo(-8.2, 4.3, -10.2, 3.6, -10.5, 1.5);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      function formatTime(sec) {
        const mm = Math.floor(sec / 60);
        const ss = Math.floor(sec % 60);
        return (mm < 10 ? '0' : '') + mm + ':' + (ss < 10 ? '0' : '') + ss;
      }

      FORMA.onUpdate(({ reason }) => {
        if (reason === 'reset') {
          inCall = false;
          callSec = 0;
          idleT = 0;
        }
      });

      canvas.addEventListener('pointerdown', (e) => {
        const rect = canvas.getBoundingClientRect();
        const px = e.clientX - rect.left;
        const py = e.clientY - rect.top;
        const lay = getLayout(rect.width, rect.height, morph.value);
        idle.markInput();
        if (!inCall) {
          if (Math.hypot(px - lay.declineX, py - lay.cy) < lay.btnR * 1.3) {
            bump.impulse(-6);
          } else {
            inCall = true;
            callSec = 1;
            bump.impulse(5);
          }
        } else {
          inCall = false;
          callSec = 0;
          bump.impulse(-4);
        }
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const { width: w, height: h, dpr } = surface.resize();
        const fw = Math.max(1, Math.round(w * dpr));
        const fh = Math.max(1, Math.round(h * dpr));
        if (fgCanvas.width !== fw || fgCanvas.height !== fh) {
          fgCanvas.width = fw;
          fgCanvas.height = fh;
        }

        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#34c759');
        const refract = Number(FORMA.params.refract ?? 0.032);
        const caller = String(FORMA.params.caller || 'Maya Lin');

        if (idle.idle) {
          idleT += dt;
          const phase = idleT % 5.4;
          const wantCall = phase >= 2.4 && phase < 4.6;
          if (wantCall !== inCall) {
            inCall = wantCall;
            if (inCall) callSec = 4;
          }
        }

        if (inCall) callSec += dt;
        morph.set(inCall ? 1 : 0);
        const m = morph.step(dt);
        bump.set(0);
        const bVal = bump.step(dt);

        const lay = getLayout(w, h, m);
        const S = lay.S;
        const ringPulse = !inCall ? (Math.sin(elapsed * 5.2) * 0.5 + 0.5) : 0;
        const acceptR = lay.btnR + ringPulse * 1.8 * S;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#f5f6fa';
          ctx.fillRect(0, 0, bw, bh);

          // Left crimson ambient aura behind Decline button (same-color alpha=0 stop for pure luminous halo)
          const gRed = ctx.createRadialGradient(lay.declineX, lay.cy + 2 * S, 4 * S, lay.declineX, lay.cy + 2 * S, 68 * S);
          gRed.addColorStop(0, dark ? 'rgba(255,59,48,0.34)' : 'rgba(255,59,48,0.24)');
          gRed.addColorStop(0.55, dark ? 'rgba(255,59,48,0.12)' : 'rgba(255,59,48,0.08)');
          gRed.addColorStop(1, 'rgba(255,59,48,0)');
          ctx.fillStyle = gRed;
          ctx.fillRect(0, 0, bw, bh);

          // Right emerald ambient aura behind Accept button / active call
          const gGreen = ctx.createRadialGradient(lay.acceptX, lay.cy + 2 * S, 4 * S, lay.acceptX, lay.cy + 2 * S, (74 + ringPulse * 10) * S);
          gGreen.addColorStop(0, dark ? 'rgba(52,199,89,0.36)' : 'rgba(52,199,89,0.26)');
          gGreen.addColorStop(0.55, dark ? 'rgba(52,199,89,0.12)' : 'rgba(52,199,89,0.09)');
          gGreen.addColorStop(1, 'rgba(52,199,89,0)');
          ctx.fillStyle = gGreen;
          ctx.fillRect(0, 0, bw, bh);

          // Expanding concentric sonar rings around green accept button while ringing
          if (1 - m > 0.05) {
            for (let k = 0; k < 2; k++) {
              const p = (elapsed * 0.72 + k * 0.5) % 1;
              const rr = lay.btnR + (6 + p * 32) * S;
              ctx.save();
              ctx.beginPath();
              ctx.arc(lay.acceptX, lay.cy, rr, 0, Math.PI * 2);
              ctx.strokeStyle = accent;
              ctx.globalAlpha = (1 - p) * (1 - m) * 0.34;
              ctx.lineWidth = 2.0 * S;
              ctx.stroke();
              ctx.restore();
            }
          }
        });

        const lenses = [
          { x: lay.cx + bVal * S, y: lay.cy, w: lay.pillW, h: lay.pillH, r: lay.pillH * 0.5 },
          { x: lay.declineX + bVal * S, y: lay.cy, r: lay.btnR + 5 * S, circle: true },
        ];
        if (1 - m > 0.1) {
          lenses.push({ x: lay.acceptX + bVal * S, y: lay.cy, r: acceptR + 5 * S, circle: true });
        }

        surface.render(lenses, {
          time: elapsed,
          dark,
          refract,
          smoothK: 0.02,
          bevelWidth: 0.032,
          dispersion: 0.0046,
          blurRadius: 2.2,
          tintAlpha: dark ? 0.16 : 0.34,
          accent: inCall ? accent : '#ff3b30',
          glowColor: inCall ? accent : '#94a3b8',
          glowStrength: inCall ? 0.24 : 0.04,
        });

        // Foreground crisp buttons & caller identity
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        const ox = bVal * S;

        // Crisp subtle outer glass rim on call pill
        fgCtx.save();
        fgCtx.beginPath();
        fgCtx.roundRect(lay.cx + ox - lay.pillW * 0.5, lay.cy - lay.pillH * 0.5, lay.pillW, lay.pillH, lay.pillH * 0.5);
        fgCtx.lineWidth = 1.15 * S;
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.18)' : 'rgba(15,23,42,0.085)';
        fgCtx.stroke();
        fgCtx.restore();

        // Red Decline / Hang-up button
        const redGrad = fgCtx.createLinearGradient(lay.declineX + ox, lay.cy - lay.btnR, lay.declineX + ox, lay.cy + lay.btnR);
        redGrad.addColorStop(0, '#ff5b52');
        redGrad.addColorStop(1, '#e12d24');
        fgCtx.beginPath();
        fgCtx.arc(lay.declineX + ox, lay.cy, lay.btnR, 0, Math.PI * 2);
        fgCtx.fillStyle = redGrad;
        fgCtx.shadowColor = 'rgba(255,59,48,0.34)';
        fgCtx.shadowBlur = 12 * S;
        fgCtx.shadowOffsetY = 4 * S;
        fgCtx.fill();
        fgCtx.shadowColor = 'transparent';
        drawHandset(fgCtx, lay.declineX + ox, lay.cy + 1 * S, S * 0.96, 0);

        // Green Accept button (fades smoothly during active call morph)
        if (1 - m > 0.04) {
          fgCtx.save();
          fgCtx.globalAlpha = FORMA.clamp(1 - m * 1.15, 0, 1);
          const greenGrad = fgCtx.createLinearGradient(lay.acceptX + ox, lay.cy - acceptR, lay.acceptX + ox, lay.cy + acceptR);
          greenGrad.addColorStop(0, '#4ade80');
          greenGrad.addColorStop(1, accent);
          fgCtx.beginPath();
          fgCtx.arc(lay.acceptX + ox, lay.cy, acceptR, 0, Math.PI * 2);
          fgCtx.fillStyle = greenGrad;
          fgCtx.shadowColor = 'rgba(52,199,89,0.38)';
          fgCtx.shadowBlur = 14 * S;
          fgCtx.shadowOffsetY = 4 * S;
          fgCtx.fill();
          fgCtx.shadowColor = 'transparent';
          const wiggle = Math.sin(elapsed * 14) * 0.12 * ringPulse;
          drawHandset(fgCtx, lay.acceptX + ox, lay.cy - 0.5 * S, S * 0.96, -2.35 + wiggle);
          fgCtx.restore();
        }

        // Center caller info
        const initials = caller.split(' ').map((p) => p[0] || '').join('').slice(0, 2).toUpperCase() || 'ML';
        const centerTextX = FORMA.lerp(lay.cx + ox, lay.cx + 12 * S + ox, m);
        fgCtx.textAlign = 'center';
        fgCtx.textBaseline = 'middle';
        fgCtx.fillStyle = dark ? '#f5f5f7' : '#111111';
        fgCtx.font = '600 ' + (15.5 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
        fgCtx.fillText(initials + ' · ' + caller.slice(0, 14), centerTextX, lay.cy - 9 * S);

        // Status subtitle row
        const subText = inCall ? ('Connected · ' + formatTime(callSec)) : 'Incoming Call';
        fgCtx.font = (inCall ? '600 ' : '500 ') + (12 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        const subW = fgCtx.measureText(subText).width;
        const dotX = centerTextX - subW * 0.5 - 8 * S;
        fgCtx.beginPath();
        fgCtx.arc(dotX, lay.cy + 11 * S, (3.1 + ringPulse * 0.8) * S, 0, Math.PI * 2);
        fgCtx.fillStyle = accent;
        fgCtx.fill();

        fgCtx.fillStyle = inCall ? accent : (dark ? 'rgba(245,245,247,0.60)' : '#6e6e73');
        fgCtx.fillText(subText, centerTextX + 4 * S, lay.cy + 11 * S);

        // Live audio bars on the right when call is active
        if (m > 0.15) {
          fgCtx.save();
          fgCtx.globalAlpha = FORMA.smoothstep(0.15, 0.85, m);
          const wfRight = lay.cx + lay.pillW * 0.5 - 26 * S + ox;
          for (let i = 0; i < 5; i++) {
            const amp = Math.sin(elapsed * 8.5 + i * 1.1) * 0.5 + 0.5;
            const bhBar = (6 + amp * 16) * S;
            fgCtx.fillStyle = accent;
            fgCtx.beginPath();
            fgCtx.roundRect(wfRight - (4 - i) * 6.5 * S, lay.cy - bhBar * 0.5, 3.2 * S, bhBar, 1.6 * S);
            fgCtx.fill();
          }
          fgCtx.restore();
        }

        fgCtx.restore();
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
    summaryZh: '上下双层悬浮液态玻璃翻译卡片，中央悬浮苹果蓝麦克风晶球并向两侧辐射实时声纹刻度，自动或点击切换多国实时译文。',
    summaryEn: 'Dual stacked floating Liquid Glass translation cards bridged by a luminous Apple-blue microphone orb flanked by live soundwave ticks, seamlessly cycling target languages.',
    tags: ['液态玻璃', '苹果风', 'WebGL2'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '语种强调色', labelEn: 'Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'refract', labelZh: '玻璃折射率', labelEn: 'Refraction', type: 'range', defaultValue: 0.032, min: 0.015, max: 0.07, step: 0.002 },
      { key: 'autoCycle', labelZh: '自动循环语种', labelEn: 'Auto Cycle', type: 'toggle', defaultValue: true },
    ],
    designNotes: {
      intentZh: '以双卡分离结构与中央悬浮蓝光麦克风晶球演绎 iOS 实时口译的轻盈对话流。',
      intentEn: 'Expresses iOS live conversation translation via dual floating glass cards bridged by a central blue microphone orb.',
      useCasesZh: ['跨语种即时对话翻译卡', '旅行与会议双语字幕浮层'],
      useCasesEn: ['Live conversation translator card', 'Travel and meeting bilingual subtitle overlay'],
      engineeringZh: ['上卡、下卡与中央麦克风晶球三体 WebGL2 SDF 平滑融合', '中缝双侧声纹刻度随语种切换触发波动脉冲'],
      engineeringEn: ['Three-primitive WebGL2 SDF fusion (top card, bottom card, central mic orb)', 'Seam soundwave ticks pulse dynamically during translation swaps'],
    },
    html: '<canvas id="lg-translate" class="lg-canvas"></canvas><canvas id="lg-translate-fg" class="lg-fg"></canvas>',
    css: '.lg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; } .lg-fg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; pointer-events: none; }',
    js: `
      const canvas = document.getElementById('lg-translate');
      const fgCanvas = document.getElementById('lg-translate-fg');
      const fgCtx = fgCanvas.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2500);

      const TARGETS = [
        { code: 'DE', lang: 'German', text: 'Hallo, bereit?' },
        { code: 'FR', lang: 'French', text: 'Bonjour, prêt?' },
        { code: 'ZH', lang: 'Chinese', text: '你好，准备好了吗？' },
        { code: 'ES', lang: 'Spanish', text: 'Hola, ¿listo?' },
      ];

      let targetIdx = 0;
      let lastAuto = 0;
      let waveBoost = 0.25;
      const micPulse = new FORMA.Spring(1, { stiffness: 280, damping: 16 });
      const swapReveal = new FORMA.Spring(1, { stiffness: 260, damping: 24 });

      function triggerNext() {
        targetIdx = (targetIdx + 1) % TARGETS.length;
        waveBoost = 1.0;
        micPulse.impulse(3.8);
        swapReveal.snap(0.0);
        swapReveal.set(1);
      }

      FORMA.onUpdate(({ reason }) => {
        if (reason === 'reset') {
          targetIdx = 0;
          lastAuto = 0;
          waveBoost = 0.25;
        }
      });

      canvas.addEventListener('pointerdown', () => {
        idle.markInput();
        triggerNext();
      });

      function drawSpeaker(ctx, x, y, S, col) {
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(S, S);
        ctx.fillStyle = col;
        ctx.strokeStyle = col;
        ctx.lineWidth = 1.6;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(-6, -2.5);
        ctx.lineTo(-2.5, -2.5);
        ctx.lineTo(1.8, -6);
        ctx.lineTo(1.8, 6);
        ctx.lineTo(-2.5, 2.5);
        ctx.lineTo(-6, 2.5);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.arc(2.5, 0, 3.6, -0.32 * Math.PI, 0.32 * Math.PI);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(2.5, 0, 6.4, -0.34 * Math.PI, 0.34 * Math.PI);
        ctx.stroke();
        ctx.restore();
      }

      FORMA.createLoop(({ dt, elapsed }) => {
        const { width: w, height: h, dpr } = surface.resize();
        const fw = Math.max(1, Math.round(w * dpr));
        const fh = Math.max(1, Math.round(h * dpr));
        if (fgCanvas.width !== fw || fgCanvas.height !== fh) {
          fgCanvas.width = fw;
          fgCanvas.height = fh;
        }

        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#007aff');
        const refract = Number(FORMA.params.refract ?? 0.032);
        const autoCycle = FORMA.params.autoCycle !== false;

        if (idle.idle && autoCycle && elapsed - lastAuto > 0.85) {
          lastAuto = elapsed;
          triggerNext();
        }

        waveBoost = Math.max(0.28, waveBoost - dt * 0.72);
        micPulse.set(1);
        const mp = FORMA.clamp(micPulse.step(dt), 0.9, 1.18);
        swapReveal.set(1);
        const rev = FORMA.clamp(swapReveal.step(dt), 0, 1);

        const S = Math.min(w / 560, h / 360);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const cardW = 372 * S;
        const cardH = 72 * S;
        const gapY = 12 * S;
        const topCy = cy - (cardH + gapY) * 0.5;
        const botCy = cy + (cardH + gapY) * 0.5;
        const micR = 22.5 * S * mp;
        const dst = TARGETS[targetIdx];

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#ffffff';
          ctx.fillRect(0, 0, bw, bh);

          // Tight azure ambient halo strictly behind the central mic orb & seam
          const ag = ctx.createRadialGradient(cx, cy + 4 * S, 6 * S, cx, cy + 4 * S, 86 * S);
          ag.addColorStop(0, dark ? 'rgba(10,132,255,0.34)' : 'rgba(56,189,248,0.24)');
          ag.addColorStop(0.55, dark ? 'rgba(10,132,255,0.12)' : 'rgba(56,189,248,0.08)');
          ag.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = ag;
          ctx.fillRect(0, 0, bw, bh);
        });

        surface.render(
          [
            { x: cx, y: topCy, w: cardW, h: cardH, r: 22 * S },
            { x: cx, y: botCy, w: cardW, h: cardH, r: 22 * S },
            { x: cx, y: cy, r: micR + 6 * S, circle: true },
          ],
          {
            time: elapsed,
            dark,
            refract,
            smoothK: 0.02,
            bevelWidth: 0.032,
            dispersion: 0.0046,
            blurRadius: 2.2,
            tintAlpha: dark ? 0.16 : 0.34,
            accent,
            glowColor: accent,
            glowStrength: dark ? 0.16 : 0.07,
          }
        );

        // Foreground crisp typography, language pills, speaker icons, mic orb, and soundwave ticks
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        // Crisp subtle glass edge rim on both cards
        fgCtx.save();
        fgCtx.lineWidth = 1.15 * S;
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.16)' : 'rgba(15,23,42,0.085)';
        fgCtx.beginPath();
        fgCtx.roundRect(cx - cardW * 0.5, topCy - cardH * 0.5, cardW, cardH, 22 * S);
        fgCtx.stroke();
        fgCtx.beginPath();
        fgCtx.roundRect(cx - cardW * 0.5, botCy - cardH * 0.5, cardW, cardH, 22 * S);
        fgCtx.stroke();
        fgCtx.restore();

        const padLeft = cx - cardW * 0.5 + 22 * S;
        const padRight = cx + cardW * 0.5 - 24 * S;

        // Top Card: EN English
        fgCtx.beginPath();
        fgCtx.roundRect(padLeft, topCy - 22 * S, 24 * S, 15 * S, 5 * S);
        fgCtx.fillStyle = dark ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.06)';
        fgCtx.fill();

        fgCtx.fillStyle = dark ? 'rgba(245,245,247,0.72)' : '#6e6e73';
        fgCtx.font = '700 ' + (9.5 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        fgCtx.textAlign = 'center';
        fgCtx.textBaseline = 'middle';
        fgCtx.fillText('EN', padLeft + 12 * S, topCy - 14.3 * S);

        fgCtx.textAlign = 'left';
        fgCtx.font = '500 ' + (11 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        fgCtx.fillText('English', padLeft + 31 * S, topCy - 14.3 * S);

        fgCtx.fillStyle = dark ? '#f5f5f7' : '#111111';
        fgCtx.font = '600 ' + (17.5 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
        fgCtx.fillText('Hello, ready?', padLeft, topCy + 11 * S);

        drawSpeaker(fgCtx, padRight, topCy - 12 * S, S * 0.92, dark ? 'rgba(245,245,247,0.55)' : '#86868b');

        // Bottom Card: Active target language
        fgCtx.save();
        fgCtx.globalAlpha = 0.25 + 0.75 * rev;
        const slideY = (1 - rev) * 6 * S;

        fgCtx.beginPath();
        fgCtx.roundRect(padLeft, botCy - 22 * S, 24 * S, 15 * S, 5 * S);
        fgCtx.fillStyle = dark ? 'rgba(56,189,248,0.18)' : 'rgba(0,122,255,0.11)';
        fgCtx.fill();

        fgCtx.fillStyle = accent;
        fgCtx.font = '700 ' + (9.5 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        fgCtx.textAlign = 'center';
        fgCtx.fillText(dst.code, padLeft + 12 * S, botCy - 14.3 * S);

        fgCtx.textAlign = 'left';
        fgCtx.font = '500 ' + (11 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        fgCtx.fillText(dst.lang, padLeft + 31 * S, botCy - 14.3 * S);

        fgCtx.fillStyle = accent;
        fgCtx.font = '600 ' + (17.5 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", "PingFang SC", sans-serif';
        fgCtx.fillText(dst.text, padLeft, botCy + 11 * S + slideY);

        drawSpeaker(fgCtx, padRight, botCy - 12 * S, S * 0.92, accent);
        fgCtx.restore();

        // Seam flanking blue soundwave ticks on both sides of the mic orb
        for (let side = -1; side <= 1; side += 2) {
          for (let k = 0; k < 6; k++) {
            const tx = cx + side * (micR + (10 + k * 6.5) * S);
            const env = 1 - k * 0.13;
            const wave = Math.sin(elapsed * 8.5 - k * 0.7) * 0.5 + 0.5;
            const th = (3.5 + wave * 12 * waveBoost * env) * S;
            fgCtx.fillStyle = accent;
            fgCtx.globalAlpha = (0.28 + 0.58 * waveBoost) * env;
            fgCtx.beginPath();
            fgCtx.roundRect(tx - 1.3 * S, cy - th * 0.5, 2.6 * S, th, 1.3 * S);
            fgCtx.fill();
          }
        }
        fgCtx.globalAlpha = 1;

        // Outer frosted glass bezel halo around mic orb
        fgCtx.beginPath();
        fgCtx.arc(cx, cy, micR + 4.5 * S, 0, Math.PI * 2);
        fgCtx.fillStyle = dark ? 'rgba(255,255,255,0.10)' : 'rgba(255,255,255,0.78)';
        fgCtx.shadowColor = dark ? 'rgba(0,0,0,0.4)' : 'rgba(0,122,255,0.16)';
        fgCtx.shadowBlur = 10 * S;
        fgCtx.shadowOffsetY = 3 * S;
        fgCtx.fill();
        fgCtx.shadowColor = 'transparent';
        fgCtx.lineWidth = 1.2 * S;
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.28)' : 'rgba(255,255,255,0.96)';
        fgCtx.stroke();

        // Center glossy Apple-blue Microphone Orb
        const mg = fgCtx.createLinearGradient(cx, cy - micR, cx, cy + micR);
        mg.addColorStop(0, '#38bdf8');
        mg.addColorStop(1, accent);
        fgCtx.beginPath();
        fgCtx.arc(cx, cy, micR, 0, Math.PI * 2);
        fgCtx.fillStyle = mg;
        fgCtx.shadowColor = 'rgba(0,122,255,0.34)';
        fgCtx.shadowBlur = 12 * S;
        fgCtx.shadowOffsetY = 3 * S;
        fgCtx.fill();
        fgCtx.shadowColor = 'transparent';
        fgCtx.lineWidth = 1.8 * S;
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.38)' : 'rgba(255,255,255,0.95)';
        fgCtx.stroke();

        // Crisp white microphone glyph
        fgCtx.save();
        fgCtx.translate(cx, cy);
        fgCtx.scale(S * 0.96, S * 0.96);
        fgCtx.fillStyle = '#ffffff';
        fgCtx.strokeStyle = '#ffffff';
        fgCtx.lineWidth = 2.0;
        fgCtx.lineCap = 'round';
        fgCtx.beginPath();
        fgCtx.roundRect(-3.8, -8.8, 7.6, 11.4, 3.8);
        fgCtx.fill();
        fgCtx.beginPath();
        fgCtx.arc(0, 0.8, 7.2, 0.12 * Math.PI, 0.88 * Math.PI);
        fgCtx.stroke();
        fgCtx.beginPath();
        fgCtx.moveTo(0, 8.0);
        fgCtx.lineTo(0, 11.2);
        fgCtx.stroke();
        fgCtx.restore();

        fgCtx.restore();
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
    summaryZh: '极简雕塑感液态玻璃聊天气泡与双液滴尾迹，内嵌三枚高光蓝宝石玻璃微球按相位差柔和起伏，呈现纯净的物理折射光泽。',
    summaryEn: 'Sculptural floating Liquid Glass typing bubble with dual SDF tail droplets and three glossy sapphire crystal spheres bobbing in fluid phase-offset wave motion.',
    tags: ['液态玻璃', '苹果风', 'WebGL2', 'SDF融合'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '玻璃球主色', labelEn: 'Sphere Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'refract', labelZh: '折射强度', labelEn: 'Refraction', type: 'range', defaultValue: 0.036, min: 0.015, max: 0.075, step: 0.002 },
      { key: 'smoothK', labelZh: '尾迹融合度', labelEn: 'Tail SDF Merge', type: 'range', defaultValue: 0.038, min: 0.01, max: 0.07, step: 0.002 },
    ],
    designNotes: {
      intentZh: '去除冗余干扰元素，以居中雕塑级液态玻璃气泡与三枚 3D 蓝宝石晶球诠释经典输入态。',
      intentEn: 'Distills the iconic typing indicator into a sculptural Liquid Glass bubble with SDF-fused tail droplets and three glossy 3D sapphire spheres.',
      useCasesZh: ['即时通讯对话流输入态', 'AI 对话思考与生成中提示'],
      useCasesEn: ['Messaging stream typing indicator', 'AI assistant thinking & streaming badge'],
      engineeringZh: ['气泡主体与两枚液滴尾迹单 Pass WebGL2 SDF 融合', '三枚 3D 玻璃微球支持指针磁吸与点击涟漪弹跳'],
      engineeringEn: ['Bubble body and dual tail droplets fused via single-pass WebGL2 SDF', '3D crystal spheres respond to pointer attraction and click wave impulse'],
    },
    html: '<canvas id="lg-typing" class="lg-canvas"></canvas><canvas id="lg-typing-fg" class="lg-fg"></canvas>',
    css: '.lg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; } .lg-fg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; pointer-events: none; }',
    js: `
      const canvas = document.getElementById('lg-typing');
      const fgCanvas = document.getElementById('lg-typing-fg');
      const fgCtx = fgCanvas.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2200);

      let ptrX = 0;
      let ptrY = 0;
      let ptrIn = false;
      const bounce = new FORMA.Spring(0, { stiffness: 250, damping: 12 });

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
        bounce.impulse(12);
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const { width: w, height: h, dpr } = surface.resize();
        const fw = Math.max(1, Math.round(w * dpr));
        const fh = Math.max(1, Math.round(h * dpr));
        if (fgCanvas.width !== fw || fgCanvas.height !== fh) {
          fgCanvas.width = fw;
          fgCanvas.height = fh;
        }

        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#007aff');
        const refract = Number(FORMA.params.refract ?? 0.036);
        const smoothK = Number(FORMA.params.smoothK ?? 0.038);

        bounce.set(0);
        const bVal = bounce.step(dt);

        const S = Math.min(w / 560, h / 360);
        const cx = w * 0.5 + 8 * S;
        const cy = h * 0.48;
        const bubW = 184 * S;
        const bubH = 80 * S;

        const tail1X = cx - bubW * 0.5 + 12 * S;
        const tail1Y = cy + bubH * 0.5 - 5 * S;
        const tail1R = 16.5 * S;

        const tailBob = Math.sin(elapsed * 3.2 - 1.4) * 2.0 * S;
        const tail2X = cx - bubW * 0.5 - 15 * S;
        const tail2Y = cy + bubH * 0.5 + 18 * S + tailBob;
        const tail2R = 9.2 * S;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#f4f5f9';
          ctx.fillRect(0, 0, bw, bh);
        });

        surface.render(
          [
            { x: cx, y: cy, w: bubW, h: bubH, r: bubH * 0.5 },
            { x: tail1X, y: tail1Y, r: tail1R, circle: true },
            { x: tail2X, y: tail2Y, r: tail2R, circle: true },
          ],
          {
            time: elapsed,
            dark,
            refract,
            smoothK,
            bevelWidth: 0.034,
            dispersion: 0.005,
            blurRadius: 2.4,
            tintAlpha: dark ? 0.16 : 0.34,
            accent,
            glowColor: '#93a8d8',
            glowStrength: dark ? 0.32 : 0.34,
          }
        );

        // Foreground 3 glossy sapphire 3D spheres
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        for (let i = 0; i < 3; i++) {
          const baseX = cx + (i - 1) * 36 * S;
          const phase = elapsed * 4.6 - i * 0.85;
          const wave = Math.sin(phase);
          let dx = baseX;
          let dy = cy + wave * 7.5 * S - bVal * (i === 1 ? 1.2 : 0.7) * S;

          if (ptrIn) {
            const ox = ptrX - dx;
            const oy = ptrY - dy;
            const dist = Math.hypot(ox, oy) + 1;
            const pull = Math.min(9 * S, (200 * S) / dist);
            dx += (ox / dist) * pull * 0.45;
            dy += (oy / dist) * pull * 0.45;
          }

          const r = (11.2 + wave * 1.1) * S;

          // Grounded soft shadow inside the glass bubble
          const shadowScale = 1 - wave * 0.14;
          fgCtx.save();
          fgCtx.beginPath();
          fgCtx.ellipse(dx, cy + 16.5 * S, r * 0.82 * shadowScale, r * 0.28 * shadowScale, 0, 0, Math.PI * 2);
          fgCtx.fillStyle = dark ? 'rgba(0,0,0,0.42)' : 'rgba(29,78,216,0.16)';
          fgCtx.fill();
          fgCtx.restore();

          // 3D glossy sapphire sphere
          const sg = fgCtx.createRadialGradient(dx - r * 0.32, dy - r * 0.35, r * 0.08, dx, dy, r * 1.05);
          sg.addColorStop(0, '#93c5fd');
          sg.addColorStop(0.32, '#2563eb');
          sg.addColorStop(0.78, accent);
          sg.addColorStop(1, '#1e3a8a');

          fgCtx.beginPath();
          fgCtx.arc(dx, dy, r, 0, Math.PI * 2);
          fgCtx.fillStyle = sg;
          fgCtx.fill();

          // Crisp pure-white top-left specular catchlight
          fgCtx.beginPath();
          fgCtx.ellipse(dx - r * 0.32, dy - r * 0.34, r * 0.28, r * 0.19, -0.55, 0, Math.PI * 2);
          fgCtx.fillStyle = 'rgba(255,255,255,0.88)';
          fgCtx.fill();

          // Subtle lower rim bounce light
          fgCtx.beginPath();
          fgCtx.arc(dx, dy, r * 0.88, 0.22 * Math.PI, 0.78 * Math.PI);
          fgCtx.strokeStyle = 'rgba(147,197,253,0.45)';
          fgCtx.lineWidth = 1.6 * S;
          fgCtx.lineCap = 'round';
          fgCtx.stroke();
        }

        fgCtx.restore();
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
    summaryZh: '居中悬浮圆形液态玻璃目标头像环绕同心雷达波纹，蓝色文件徽章沿轨道靠拢吸附后触发径向液态进度环完成隔空投送。',
    summaryEn: 'Centered floating Liquid Glass recipient avatar encircled by concentric radar rings; a glowing blue photo badge docks into the disc to trigger a smooth radial transfer arc.',
    tags: ['液态玻璃', '苹果风', 'WebGL2', 'iOS 交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '传输光环色', labelEn: 'Transfer Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'refract', labelZh: '透镜折射', labelEn: 'Refraction', type: 'range', defaultValue: 0.032, min: 0.015, max: 0.07, step: 0.002 },
      { key: 'orbitSpeed', labelZh: '传输节奏', labelEn: 'Transfer Speed', type: 'range', defaultValue: 1.0, min: 0.4, max: 2.0, step: 0.1 },
    ],
    designNotes: {
      intentZh: '以极简居中同心雷达、文件吸附瞬间与径向蓝色进度环精准还原 Apple AirDrop 投送仪式感。',
      intentEn: 'Captures the unmistakable AirDrop ritual with concentric radar rings, photo-badge docking, and a crisp radial progress arc.',
      useCasesZh: ['近场文件投送面板', '多设备协同接收确认弹窗'],
      useCasesEn: ['Nearby file transfer sheet', 'Multi-device handoff confirmation modal'],
      engineeringZh: ['居中圆盘与底部文件徽章双圆形 SDF 光学融合', '三阶段状态机（Orbit -> Sending % -> Sent）循环与点击触发'],
      engineeringEn: ['Dual circular SDF lenses for recipient disc and docking file badge', 'Three-phase choreography (Orbit -> Sending % -> Sent) with click replay'],
    },
    html: '<canvas id="lg-airdrop" class="lg-canvas"></canvas><canvas id="lg-airdrop-fg" class="lg-fg"></canvas>',
    css: '.lg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; } .lg-fg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; pointer-events: none; }',
    js: `
      const canvas = document.getElementById('lg-airdrop');
      const fgCanvas = document.getElementById('lg-airdrop-fg');
      const fgCtx = fgCanvas.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2600);

      let cycleT = 0.2;
      const discPop = new FORMA.Spring(1, { stiffness: 300, damping: 18 });

      FORMA.onUpdate(({ reason }) => {
        if (reason === 'reset') {
          cycleT = 0.2;
        }
      });

      canvas.addEventListener('pointerdown', () => {
        idle.markInput();
        cycleT = 1.05;
        discPop.impulse(3.2);
      });

      function drawPhotoIcon(ctx, x, y, S) {
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(S, S);
        ctx.strokeStyle = '#ffffff';
        ctx.fillStyle = '#ffffff';
        ctx.lineWidth = 1.5;
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.roundRect(-7.5, -6, 15, 12, 2.4);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(-3.2, -2.2, 1.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(-5.8, 4.5);
        ctx.lineTo(-1.2, 0.2);
        ctx.lineTo(1.6, 2.6);
        ctx.lineTo(4.0, -0.4);
        ctx.lineTo(6.2, 4.5);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      FORMA.createLoop(({ dt, elapsed }) => {
        const { width: w, height: h, dpr } = surface.resize();
        const fw = Math.max(1, Math.round(w * dpr));
        const fh = Math.max(1, Math.round(h * dpr));
        if (fgCanvas.width !== fw || fgCanvas.height !== fh) {
          fgCanvas.width = fw;
          fgCanvas.height = fh;
        }

        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#007aff');
        const refract = Number(FORMA.params.refract ?? 0.032);
        const speed = Number(FORMA.params.orbitSpeed ?? 1.0);

        cycleT = (cycleT + dt * speed) % 4.4;
        discPop.set(1);
        const dp = FORMA.clamp(discPop.step(dt), 0.92, 1.14);

        const S = Math.min(w / 560, h / 360);
        const cx = w * 0.5;
        const cy = h * 0.44;
        const discR = 46 * S * dp;

        // 3 phases: 0..1.15 orbit & dock | 1.15..3.35 sending 0->100% | 3.35..4.40 sent
        let badgeVisible = 0;
        let badgeX = cx;
        let badgeY = cy + 68 * S;
        let progress = 0;
        let isSent = false;

        if (cycleT < 1.15) {
          const p = cycleT / 1.15;
          const dock = FORMA.smoothstep(0.55, 1.0, p);
          const orbitAngle = Math.PI * 0.5 + Math.sin(p * Math.PI * 1.5) * 0.42 * (1 - dock);
          const orbitR = FORMA.lerp(72 * S, 16 * S, dock);
          badgeX = cx + Math.cos(orbitAngle) * orbitR;
          badgeY = cy + Math.sin(orbitAngle) * orbitR;
          badgeVisible = 1 - FORMA.smoothstep(0.84, 1.0, p);
        } else if (cycleT < 3.35) {
          progress = FORMA.smoothstep(0, 1, (cycleT - 1.15) / 2.2);
        } else {
          progress = 1;
          isSent = true;
        }

        const ringColor = isSent ? '#34c759' : accent;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#ffffff';
          ctx.fillRect(0, 0, bw, bh);

          // Concentric soft radar rings
          const rings = [64, 88, 112];
          for (let i = 0; i < rings.length; i++) {
            const rr = rings[i] * S;
            ctx.beginPath();
            ctx.arc(cx, cy, rr, 0, Math.PI * 2);
            ctx.strokeStyle = dark
              ? 'rgba(56,189,248,' + (0.20 - i * 0.05) + ')'
              : 'rgba(0,122,255,' + (0.16 - i * 0.04) + ')';
            ctx.lineWidth = 1.4 * S;
            ctx.stroke();

            // Subtle translucent fill tint inside inner rings
            ctx.fillStyle = dark
              ? 'rgba(56,189,248,0.028)'
              : 'rgba(0,122,255,0.026)';
            ctx.fill();
          }

          // Expanding soft radar wave pulse
          const pulseP = (elapsed * 0.55) % 1;
          const pulseR = (48 + pulseP * 82) * S;
          ctx.beginPath();
          ctx.arc(cx, cy, pulseR, 0, Math.PI * 2);
          ctx.strokeStyle = ringColor;
          ctx.globalAlpha = (1 - pulseP) * 0.24;
          ctx.lineWidth = 1.8 * S;
          ctx.stroke();
          ctx.globalAlpha = 1;
        });

        const lenses = [{ x: cx, y: cy, r: discR, circle: true }];
        if (badgeVisible > 0.08) {
          lenses.push({ x: badgeX, y: badgeY, r: (17 * badgeVisible + 3) * S, circle: true });
        }

        surface.render(lenses, {
          time: elapsed,
          dark,
          refract,
          smoothK: 0.03,
          bevelWidth: 0.032,
          dispersion: 0.0045,
          blurRadius: 2.2,
          tintAlpha: dark ? 0.16 : 0.34,
          accent: ringColor,
          glowColor: ringColor,
          glowStrength: 0.45 + progress * 0.22,
        });

        // Foreground crisp avatar text, progress arc, docking file badge & labels
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        // Subtle base track ring around disc
        const arcR = discR + 4.5 * S;
        fgCtx.beginPath();
        fgCtx.arc(cx, cy, arcR, 0, Math.PI * 2);
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.09)' : 'rgba(0,122,255,0.10)';
        fgCtx.lineWidth = 3.8 * S;
        fgCtx.stroke();

        // Active radial progress arc
        if (progress > 0.005) {
          fgCtx.beginPath();
          fgCtx.arc(cx, cy, arcR, -Math.PI * 0.5, -Math.PI * 0.5 + Math.PI * 2 * progress);
          fgCtx.strokeStyle = ringColor;
          fgCtx.lineWidth = 4.0 * S;
          fgCtx.lineCap = 'round';
          fgCtx.stroke();
        }

        // Recipient initials inside central crystal disc
        fgCtx.fillStyle = dark ? '#f5f5f7' : '#111111';
        fgCtx.font = '700 ' + (24 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
        fgCtx.textAlign = 'center';
        fgCtx.textBaseline = 'middle';
        fgCtx.fillText('AK', cx, cy + 1 * S);

        // Orbiting / docking blue photo badge
        if (badgeVisible > 0.04) {
          fgCtx.save();
          fgCtx.globalAlpha = badgeVisible;
          const br = 16.5 * S * (0.75 + 0.25 * badgeVisible);
          const bg = fgCtx.createLinearGradient(badgeX, badgeY - br, badgeX, badgeY + br);
          bg.addColorStop(0, '#38bdf8');
          bg.addColorStop(1, accent);
          fgCtx.beginPath();
          fgCtx.arc(badgeX, badgeY, br, 0, Math.PI * 2);
          fgCtx.fillStyle = bg;
          fgCtx.shadowColor = 'rgba(0,122,255,0.40)';
          fgCtx.shadowBlur = 12 * S;
          fgCtx.shadowOffsetY = 3 * S;
          fgCtx.fill();
          fgCtx.shadowColor = 'transparent';
          fgCtx.lineWidth = 1.6 * S;
          fgCtx.strokeStyle = 'rgba(255,255,255,0.88)';
          fgCtx.stroke();
          drawPhotoIcon(fgCtx, badgeX, badgeY, S * 0.9 * (0.75 + 0.25 * badgeVisible));
          fgCtx.restore();
        }

        // Recipient name & live status below
        const textY = cy + 128 * S;
        fgCtx.fillStyle = dark ? '#f5f5f7' : '#111111';
        fgCtx.font = '600 ' + (15 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
        fgCtx.fillText("Alex's MacBook", cx, textY);

        let subLabel = 'AirDrop';
        let subCol = dark ? 'rgba(245,245,247,0.52)' : '#86868b';
        if (isSent) {
          subLabel = 'Sent · 1 Photo';
          subCol = '#34c759';
        } else if (progress > 0.01) {
          subLabel = 'Sending · ' + Math.round(progress * 100) + '%';
          subCol = accent;
        }
        fgCtx.fillStyle = subCol;
        fgCtx.font = (progress > 0.01 ? '600 ' : '500 ') + (12 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        fgCtx.fillText(subLabel, cx, textY + 19 * S);

        fgCtx.restore();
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
    summaryZh: '三行纯净磨砂设备列表（Studio Display / Apple TV 4K / Living Room），配纵向滑移 WebGL2 凸面折射选中胶囊与实时蓝光投屏声波。',
    summaryEn: 'Clean three-row frosted AirPlay device list (Studio Display, Apple TV 4K, Living Room) with a sliding WebGL2 convex selection glass pill and live blue mirroring bars.',
    tags: ['液态玻璃', '苹果风', 'WebGL2', '光学透镜'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '连接强调色', labelEn: 'Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'refract', labelZh: '透镜折射', labelEn: 'Refraction', type: 'range', defaultValue: 0.032, min: 0.015, max: 0.07, step: 0.002 },
      { key: 'smoothK', labelZh: '液态过渡', labelEn: 'Blend', type: 'range', defaultValue: 0.018, min: 0.004, max: 0.04, step: 0.002 },
    ],
    designNotes: {
      intentZh: '以滑动凸面液态玻璃胶囊替代传统扁平高亮条，在行间滑移时自然折射列表细节。',
      intentEn: 'Replaces flat list highlight bars with a sliding convex Liquid Glass pill that physically refracts rows during transitions.',
      useCasesZh: ['AirPlay 投屏目标弹窗', '音频与显示输出设备切换器'],
      useCasesEn: ['AirPlay display picker sheet', 'Audio & display output switcher'],
      engineeringZh: ['纵向阻尼弹簧驱动选中玻璃胶囊滑移与微拉伸', '右侧实时四柱投屏信号波与空心单选圆环状态切换'],
      engineeringEn: ['Vertical damped spring drives selection pill glide with velocity stretch', 'Active row displays animated 4-bar signal meter vs crisp radio rings'],
    },
    html: '<canvas id="lg-mirror" class="lg-canvas"></canvas><canvas id="lg-mirror-fg" class="lg-fg"></canvas>',
    css: '.lg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; } .lg-fg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; pointer-events: none; }',
    js: `
      const canvas = document.getElementById('lg-mirror');
      const fgCanvas = document.getElementById('lg-mirror-fg');
      const fgCtx = fgCanvas.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2500);

      const DISPLAYS = [
        { name: 'Studio Display', activeSub: 'Mirroring · 5K Retina', idleSub: '5K Retina · Extended', icon: 'monitor' },
        { name: 'Apple TV 4K', activeSub: 'Mirroring · 4K HDR', idleSub: '4K HDR · AirPlay', icon: 'tv' },
        { name: 'Living Room', activeSub: 'Mirroring · Spatial', idleSub: 'AirPlay 2 · Spatial', icon: 'speaker' },
      ];

      let selected = 0;
      let hoveredIdx = -1;
      let idleStep = 0;
      const lensY = new FORMA.Spring(0, { stiffness: 270, damping: 23 });
      const lensScale = new FORMA.Spring(1, { stiffness: 360, damping: 20 });
      let inited = false;

      function getLayout(w, h) {
        const S = Math.min(w / 560, h / 360);
        const cardW = 356 * S;
        const padY = 14 * S;
        const rowH = 62 * S;
        const cardH = padY * 2 + rowH * DISPLAYS.length;
        const cx = w * 0.5;
        const cy = h * 0.5;
        const top = cy - cardH * 0.5;
        return { S, cardW, cardH, padY, rowH, cx, cy, top };
      }

      function getHitRow(px, py, lay) {
        const r = 26 * lay.S;
        const qx = Math.max(0, Math.abs(px - lay.cx) - (lay.cardW * 0.5 - r));
        const qy = Math.max(0, Math.abs(py - lay.cy) - (lay.cardH * 0.5 - r));
        if (Math.hypot(qx, qy) > r) return -1;
        const relY = py - (lay.top + lay.padY);
        if (relY < 0 || relY >= lay.rowH * DISPLAYS.length) return -1;
        return FORMA.clamp(Math.floor(relY / lay.rowH), 0, DISPLAYS.length - 1);
      }

      function drawDeviceGlyph(ctx, type, x, y, S, col) {
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(S, S);
        ctx.strokeStyle = col;
        ctx.fillStyle = col;
        ctx.lineWidth = 1.8;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        if (type === 'monitor') {
          ctx.beginPath();
          ctx.roundRect(-8.5, -7.2, 17, 11.2, 2.2);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(0, 4.0);
          ctx.lineTo(0, 7.2);
          ctx.moveTo(-4.2, 7.2);
          ctx.lineTo(4.2, 7.2);
          ctx.stroke();
        } else if (type === 'tv') {
          ctx.beginPath();
          ctx.roundRect(-9.2, -6.5, 18.4, 11.8, 2.6);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(-4.5, 7.8);
          ctx.lineTo(4.5, 7.8);
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.roundRect(-6.5, -7.5, 13, 15, 4.5);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(0, -3.2, 2.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.beginPath();
          ctx.arc(0, 3.0, 2.8, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();
      }

      FORMA.onUpdate(({ reason }) => {
        if (reason === 'reset') {
          selected = 0;
          hoveredIdx = -1;
          idleStep = 0;
        }
      });

      canvas.addEventListener('pointermove', (e) => {
        const rect = canvas.getBoundingClientRect();
        const py = e.clientY - rect.top;
        const px = e.clientX - rect.left;
        const lay = getLayout(rect.width, rect.height);
        const hit = getHitRow(px, py, lay);
        if (hit >= 0) {
          hoveredIdx = hit;
          idle.markInput();
        } else {
          hoveredIdx = -1;
        }
      });
      canvas.addEventListener('pointerleave', () => { hoveredIdx = -1; });
      canvas.addEventListener('pointerdown', (e) => {
        const rect = canvas.getBoundingClientRect();
        const px = e.clientX - rect.left;
        const py = e.clientY - rect.top;
        const lay = getLayout(rect.width, rect.height);
        const hit = getHitRow(px, py, lay);
        if (hit < 0) return;
        selected = hit;
        lensScale.impulse(1.1);
        idle.markInput();
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const { width: w, height: h, dpr } = surface.resize();
        const fw = Math.max(1, Math.round(w * dpr));
        const fh = Math.max(1, Math.round(h * dpr));
        if (fgCanvas.width !== fw || fgCanvas.height !== fh) {
          fgCanvas.width = fw;
          fgCanvas.height = fh;
        }

        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#007aff');
        const refract = Number(FORMA.params.refract ?? 0.032);
        const smoothK = Number(FORMA.params.smoothK ?? 0.018);
        const lay = getLayout(w, h);
        const S = lay.S;

        if (idle.idle) {
          const step = Math.floor(Math.max(0, elapsed) / 1.15) % DISPLAYS.length;
          if (step !== idleStep) {
            idleStep = step;
            selected = step;
            lensScale.impulse(0.75);
          }
        }
        const activeIdx = selected;
        const targetY = lay.top + lay.padY + activeIdx * lay.rowH + lay.rowH * 0.5;
        if (!inited) {
          lensY.snap(targetY);
          inited = true;
        } else {
          lensY.set(targetY);
        }
        lensY.step(dt);
        lensScale.set(1);
        const ls = FORMA.clamp(lensScale.step(dt), 0.96, 1.05);

        const moveRatio = Math.min(1, Math.abs(lensY.velocity) * 0.0022 / Math.max(S, 0.5));
        const pillW = (lay.cardW - 22 * S) * (0.98 + 0.02 * ls);
        const pillH = (lay.rowH - 8 * S) * (1 + moveRatio * 0.08) * ls;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#ffffff';
          ctx.fillRect(0, 0, bw, bh);

          // Faint text ghosts strictly during vertical glide for realistic optical refraction
          if (moveRatio > 0.08) {
            ctx.save();
            ctx.globalAlpha = moveRatio * 0.25;
            for (let i = 0; i < DISPLAYS.length; i++) {
              const ry = lay.top + lay.padY + i * lay.rowH + lay.rowH * 0.5;
              const ix = lay.cx - lay.cardW * 0.5 + 36 * S;
              ctx.fillStyle = accent;
              ctx.beginPath();
              ctx.arc(ix, ry, 15 * S, 0, Math.PI * 2);
              ctx.fill();
            }
            ctx.restore();
          }
        });

        surface.render(
          [
            { x: lay.cx, y: lay.cy, w: lay.cardW, h: lay.cardH, r: 26 * S },
            { x: lay.cx, y: lensY.value, w: pillW, h: pillH, r: 17 * S },
          ],
          {
            time: elapsed,
            dark,
            refract,
            smoothK,
            bevelWidth: 0.028,
            dispersion: 0.0042,
            blurRadius: 2.2,
            tintAlpha: dark ? 0.16 : 0.34,
            accent,
            glowColor: accent,
            glowStrength: dark ? 0.14 : 0.04,
          }
        );

        // Foreground crisp rows & elevated glass selection pill
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        // Crisp subtle outer glass card rim
        fgCtx.save();
        fgCtx.beginPath();
        fgCtx.roundRect(lay.cx - lay.cardW * 0.5, lay.cy - lay.cardH * 0.5, lay.cardW, lay.cardH, 26 * S);
        fgCtx.lineWidth = 1.15 * S;
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.16)' : 'rgba(15,23,42,0.085)';
        fgCtx.stroke();
        fgCtx.restore();

        // Subtle row hairlines
        for (let i = 1; i < DISPLAYS.length; i++) {
          const ly = lay.top + lay.padY + i * lay.rowH;
          fgCtx.beginPath();
          fgCtx.moveTo(lay.cx - lay.cardW * 0.5 + 22 * S, ly);
          fgCtx.lineTo(lay.cx + lay.cardW * 0.5 - 22 * S, ly);
          fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.06)' : 'rgba(15,23,42,0.05)';
          fgCtx.lineWidth = 1;
          fgCtx.stroke();
        }

        // Subtle hover preview tint on hovered non-selected row (never moves primary selected lens)
        if (hoveredIdx >= 0 && hoveredIdx !== activeIdx) {
          const hy = lay.top + lay.padY + hoveredIdx * lay.rowH + lay.rowH * 0.5;
          const hW = lay.cardW - 22 * S;
          const hH = lay.rowH - 8 * S;
          fgCtx.save();
          fgCtx.beginPath();
          fgCtx.roundRect(lay.cx - hW * 0.5, hy - hH * 0.5, hW, hH, 17 * S);
          fgCtx.fillStyle = dark ? 'rgba(255,255,255,0.065)' : 'rgba(15,23,42,0.04)';
          fgCtx.fill();
          fgCtx.restore();
        }

        // Elevated sliding glass pill with crisp raised bevel
        const pLeft = lay.cx - pillW * 0.5;
        const pTop = lensY.value - pillH * 0.5;
        fgCtx.save();
        fgCtx.beginPath();
        fgCtx.roundRect(pLeft, pTop, pillW, pillH, 17 * S);
        const pg = fgCtx.createLinearGradient(lay.cx, pTop, lay.cx, pTop + pillH);
        if (dark) {
          pg.addColorStop(0, 'rgba(255,255,255,0.20)');
          pg.addColorStop(1, 'rgba(255,255,255,0.08)');
        } else {
          pg.addColorStop(0, 'rgba(255,255,255,0.97)');
          pg.addColorStop(0.6, 'rgba(246,249,254,0.86)');
          pg.addColorStop(1, 'rgba(235,241,249,0.92)');
        }
        fgCtx.fillStyle = pg;
        fgCtx.shadowColor = dark ? 'rgba(0,0,0,0.48)' : 'rgba(15,23,42,0.14)';
        fgCtx.shadowBlur = 13 * S;
        fgCtx.shadowOffsetY = 3.5 * S;
        fgCtx.fill();
        fgCtx.shadowColor = 'transparent';
        fgCtx.lineWidth = 1.2 * S;
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.32)' : 'rgba(15,23,42,0.11)';
        fgCtx.stroke();

        fgCtx.beginPath();
        fgCtx.roundRect(pLeft + 1.2 * S, pTop + 1.2 * S, pillW - 2.4 * S, pillH - 2.4 * S, 15.8 * S);
        fgCtx.lineWidth = 1.35 * S;
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.24)' : 'rgba(255,255,255,0.98)';
        fgCtx.stroke();
        fgCtx.restore();

        // Rows content
        for (let i = 0; i < DISPLAYS.length; i++) {
          const d = DISPLAYS[i];
          const ry = lay.top + lay.padY + i * lay.rowH + lay.rowH * 0.5;
          const isAct = i === activeIdx;
          const isHov = i === hoveredIdx && !isAct;
          const ix = lay.cx - lay.cardW * 0.5 + 38 * S;

          // Circular translucent icon badge (light-blue tint + crisp blue glyph when active)
          fgCtx.beginPath();
          fgCtx.arc(ix, ry, (isHov ? 17.5 : 17) * S, 0, Math.PI * 2);
          fgCtx.fillStyle = isAct
            ? (dark ? 'rgba(10,132,255,0.22)' : 'rgba(0,122,255,0.12)')
            : (isHov ? (dark ? 'rgba(255,255,255,0.14)' : 'rgba(15,23,42,0.085)') : (dark ? 'rgba(255,255,255,0.09)' : 'rgba(15,23,42,0.055)'));
          fgCtx.fill();
          drawDeviceGlyph(
            fgCtx,
            d.icon,
            ix,
            ry,
            S * (isHov ? 1.03 : 1.0),
            isAct ? accent : (isHov ? (dark ? 'rgba(245,245,247,0.88)' : '#3a3a3c') : (dark ? 'rgba(245,245,247,0.68)' : '#6e6e73'))
          );

          // Name + subtext
          const tx = ix + 27 * S;
          fgCtx.textAlign = 'left';
          fgCtx.textBaseline = 'middle';
          fgCtx.fillStyle = isAct
            ? (dark ? '#ffffff' : '#111111')
            : (isHov ? (dark ? 'rgba(245,245,247,0.94)' : '#1c1c1e') : (dark ? 'rgba(245,245,247,0.82)' : '#2c2c2e'));
          fgCtx.font = (isAct ? '600 ' : '500 ') + (14.5 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          fgCtx.fillText(d.name, tx, ry - 8 * S);

          fgCtx.fillStyle = isAct
            ? accent
            : (isHov ? (dark ? 'rgba(245,245,247,0.64)' : '#636366') : (dark ? 'rgba(245,245,247,0.48)' : '#86868b'));
          fgCtx.font = '500 ' + (11 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          fgCtx.fillText(isAct ? d.activeSub : d.idleSub, tx, ry + 10 * S);

          // Right indicator: animated blue equalizer bars for active, crisp radio ring for inactive
          const rx = lay.cx + lay.cardW * 0.5 - 32 * S;
          if (isAct) {
            for (let b = 0; b < 4; b++) {
              const wave = Math.sin(elapsed * 7.2 + b * 1.15) * 0.5 + 0.5;
              const bhBar = (5.5 + wave * 11.5) * S;
              fgCtx.fillStyle = accent;
              fgCtx.beginPath();
              fgCtx.roundRect(rx - 10 * S + b * 5.2 * S, ry - bhBar * 0.5, 2.8 * S, bhBar, 1.4 * S);
              fgCtx.fill();
            }
          } else {
            fgCtx.beginPath();
            fgCtx.arc(rx, ry, 7.5 * S, 0, Math.PI * 2);
            fgCtx.strokeStyle = isHov
              ? (dark ? 'rgba(255,255,255,0.38)' : 'rgba(15,23,42,0.30)')
              : (dark ? 'rgba(255,255,255,0.20)' : 'rgba(15,23,42,0.16)');
            fgCtx.lineWidth = 1.6 * S;
            fgCtx.stroke();
          }
        }

        fgCtx.restore();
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
    summaryZh: '悬浮于蓝色 iMessage 气泡上方的晶透液态玻璃回应胶囊，内置 5 枚高饱和度矢量 Tapback 符号，过冲透镜放大选中项并实时贴附至消息气泡右上角。',
    summaryEn: 'Floating crystal Tapback bar above an Apple-blue iMessage bubble featuring 5 crisp vector glyphs (Heart, Thumbs Up, Sparkle, !!, Check) with a spring-overshooting bubble lens and attached message badge.',
    tags: ['液态玻璃', '苹果风', 'WebGL2', 'iOS 交互'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '主强调色', labelEn: 'Accent', type: 'color', defaultValue: '#ff2d55' },
      { key: 'refract', labelZh: '透镜折射', labelEn: 'Refraction', type: 'range', defaultValue: 0.036, min: 0.015, max: 0.075, step: 0.002 },
      { key: 'smoothK', labelZh: '液态融合', labelEn: 'Metaball Blend', type: 'range', defaultValue: 0.028, min: 0.006, max: 0.055, step: 0.002 },
    ],
    designNotes: {
      intentZh: '以纯粹蓝消息气泡与悬浮 5 符号液态玻璃回应胶囊呈现极速、清透的 Tapback 微交互。',
      intentEn: 'Pairs a signature Apple-blue message bubble with a floating 5-symbol Liquid Glass Tapback tray and spring-popped corner badge.',
      useCasesZh: ['消息气泡长按快捷回应', '协作评论轻量情绪反馈条'],
      useCasesEn: ['Long-press message tapback bar', 'Lightweight comment reaction tray'],
      engineeringZh: ['5 枚纯 Canvas2D 矢量符号确保跨平台零字体差异', '选中符号经阻尼过冲弹簧同步贴附至下方气泡右上角'],
      engineeringEn: ['5 custom Canvas2D vector glyphs for pixel-identical rendering', 'Selected tapback pops smoothly onto the top-right corner of the message bubble'],
    },
    html: '<canvas id="lg-tapback" class="lg-canvas"></canvas><canvas id="lg-tapback-fg" class="lg-fg"></canvas>',
    css: '.lg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; } .lg-fg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; pointer-events: none; }',
    js: `
      const canvas = document.getElementById('lg-tapback');
      const fgCanvas = document.getElementById('lg-tapback-fg');
      const fgCtx = fgCanvas.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2300);

      const ITEMS = [
        { id: 'heart', col: '#ff2d55' },
        { id: 'up', col: '#007aff' },
        { id: 'sparkle', col: '#ff9500' },
        { id: 'bang', col: '#af52de' },
        { id: 'check', col: '#34c759' },
      ];

      let selected = 0;
      let hoveredIdx = -1;
      let lastIdle = 0;
      const lensX = new FORMA.Spring(0, { stiffness: 320, damping: 21 });
      const pop = new FORMA.Spring(1, { stiffness: 380, damping: 16 });
      const barEnter = new FORMA.Spring(0.75, { stiffness: 280, damping: 20 });
      let inited = false;

      function getLayout(w, h) {
        const S = Math.min(w / 560, h / 360);
        const pillW = 296 * S;
        const pillH = 58 * S;
        const cx = w * 0.5;
        const cy = h * 0.42;
        const pad = 14 * S;
        const slotW = (pillW - pad * 2) / ITEMS.length;
        const startX = cx - pillW * 0.5 + pad + slotW * 0.5;
        const msgW = 232 * S;
        const msgH = 50 * S;
        const msgY = cy + 68 * S;
        return { S, pillW, pillH, cx, cy, pad, slotW, startX, msgW, msgH, msgY };
      }

      function isInCapsule(px, py, cx, cy, w, h) {
        const halfStraight = Math.max(0, (w - h) * 0.5);
        const dx = Math.max(0, Math.abs(px - cx) - halfStraight);
        return Math.hypot(dx, py - cy) <= h * 0.5;
      }

      function drawGlyph(ctx, id, x, y, col, scale, inverted) {
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(scale, scale);
        ctx.fillStyle = col;
        ctx.strokeStyle = col;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        if (id === 'heart') {
          ctx.beginPath();
          ctx.moveTo(0, 8.2);
          ctx.bezierCurveTo(-11.5, 0.5, -11.5, -8.8, -4.8, -8.8);
          ctx.bezierCurveTo(-1.4, -8.8, 0, -5.8, 0, -4.6);
          ctx.bezierCurveTo(0, -5.8, 1.4, -8.8, 4.8, -8.8);
          ctx.bezierCurveTo(11.5, -8.8, 11.5, 0.5, 0, 8.2);
          ctx.fill();
        } else if (id === 'up') {
          ctx.beginPath();
          ctx.roundRect(-8.8, -1.2, 4.0, 9.0, 1.6);
          ctx.fill();
          ctx.beginPath();
          ctx.moveTo(-3.4, -0.6);
          ctx.lineTo(-0.4, -8.8);
          ctx.quadraticCurveTo(2.4, -9.2, 2.2, -5.2);
          ctx.lineTo(1.6, -2.0);
          ctx.lineTo(6.8, -2.0);
          ctx.quadraticCurveTo(9.4, -2.0, 8.6, 1.0);
          ctx.lineTo(7.4, 5.8);
          ctx.quadraticCurveTo(6.8, 7.8, 4.4, 7.8);
          ctx.lineTo(-3.4, 7.8);
          ctx.closePath();
          ctx.fill();
        } else if (id === 'sparkle') {
          ctx.beginPath();
          ctx.moveTo(0, -10);
          ctx.quadraticCurveTo(1.6, -1.6, 10, 0);
          ctx.quadraticCurveTo(1.6, 1.6, 0, 10);
          ctx.quadraticCurveTo(-1.6, 1.6, -10, 0);
          ctx.quadraticCurveTo(-1.6, -1.6, 0, -10);
          ctx.closePath();
          ctx.fill();
        } else if (id === 'bang') {
          ctx.font = '900 18.5px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('!!', 0, 1);
        } else {
          if (inverted) {
            ctx.strokeStyle = col;
            ctx.lineWidth = 2.6;
            ctx.beginPath();
            ctx.moveTo(-5.0, 0.5);
            ctx.lineTo(-1.4, 4.2);
            ctx.lineTo(5.4, -3.6);
            ctx.stroke();
          } else {
            ctx.beginPath();
            ctx.arc(0, 0, 9.8, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 2.3;
            ctx.beginPath();
            ctx.moveTo(-4.2, 0.4);
            ctx.lineTo(-1.1, 3.5);
            ctx.lineTo(4.6, -3.2);
            ctx.stroke();
          }
        }
        ctx.restore();
      }

      FORMA.onUpdate(({ reason }) => {
        if (reason === 'reset') {
          selected = 0;
          hoveredIdx = -1;
          lastIdle = 0;
        }
      });

      canvas.addEventListener('pointermove', (e) => {
        const r = canvas.getBoundingClientRect();
        const px = e.clientX - r.left;
        const py = e.clientY - r.top;
        const lay = getLayout(r.width, r.height);
        if (isInCapsule(px, py, lay.cx, lay.cy, lay.pillW, lay.pillH)) {
          hoveredIdx = FORMA.clamp(Math.floor((px - (lay.cx - lay.pillW * 0.5 + lay.pad)) / lay.slotW), 0, ITEMS.length - 1);
          idle.markInput();
        } else {
          hoveredIdx = -1;
        }
      });
      canvas.addEventListener('pointerleave', () => { hoveredIdx = -1; });
      canvas.addEventListener('pointerdown', (e) => {
        const r = canvas.getBoundingClientRect();
        const px = e.clientX - r.left;
        const py = e.clientY - r.top;
        const lay = getLayout(r.width, r.height);
        const inPill = isInCapsule(px, py, lay.cx, lay.cy, lay.pillW, lay.pillH);
        const inMsg = isInCapsule(px, py, lay.cx, lay.msgY, lay.msgW, lay.msgH);
        const bx = lay.cx + lay.msgW * 0.5 - 6 * lay.S;
        const by = lay.msgY - lay.msgH * 0.5 + 3 * lay.S;
        const inBadge = Math.hypot(px - bx, py - by) <= 15.5 * lay.S;
        if (!inPill && !inMsg && !inBadge) return;
        if (inPill) {
          const idx = FORMA.clamp(Math.floor((px - (lay.cx - lay.pillW * 0.5 + lay.pad)) / lay.slotW), 0, ITEMS.length - 1);
          selected = idx;
        } else {
          selected = (selected + 1) % ITEMS.length;
        }
        pop.impulse(4.2);
        idle.markInput();
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const { width: w, height: h, dpr } = surface.resize();
        const fw = Math.max(1, Math.round(w * dpr));
        const fh = Math.max(1, Math.round(h * dpr));
        if (fgCanvas.width !== fw || fgCanvas.height !== fh) {
          fgCanvas.width = fw;
          fgCanvas.height = fh;
        }

        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#ff2d55');
        const refract = Number(FORMA.params.refract ?? 0.036);
        const smoothK = Number(FORMA.params.smoothK ?? 0.028);
        const lay = getLayout(w, h);
        const S = lay.S;

        barEnter.set(1);
        const be = FORMA.clamp(barEnter.step(dt), 0.7, 1.06);

        if (idle.idle) {
          const step = Math.floor(Math.max(0, elapsed) / 0.95) % ITEMS.length;
          if (step !== lastIdle) {
            lastIdle = step;
            selected = step;
            pop.impulse(3.6);
          }
        }

        const activeIdx = selected;
        const targetX = lay.startX + activeIdx * lay.slotW;
        if (!inited) {
          lensX.snap(targetX);
          inited = true;
        } else {
          lensX.set(targetX);
        }
        lensX.step(dt);
        pop.set(1);
        const pScale = FORMA.clamp(pop.step(dt), 0.88, 1.26);
        const activeCol = activeIdx === 0 ? accent : ITEMS[activeIdx].col;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#f5f6fa';
          ctx.fillRect(0, 0, bw, bh);
        });

        surface.render(
          [
            { x: lay.cx, y: lay.cy, w: lay.pillW * be, h: lay.pillH * be, r: lay.pillH * 0.5 * be },
            { x: lensX.value, y: lay.cy, r: 24 * S * Math.min(1.16, pScale), circle: true },
          ],
          {
            time: elapsed,
            dark,
            refract,
            smoothK,
            bevelWidth: 0.028,
            dispersion: 0.0048,
            blurRadius: 2.2,
            tintAlpha: dark ? 0.16 : 0.36,
            accent: activeCol,
            glowColor: activeCol,
            glowStrength: dark ? 0.18 : 0.03,
          }
        );

        // Foreground crisp iMessage blue bubble, corner badge, and 5 Tapback symbols
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        // Crisp subtle glass rim on reaction pill
        fgCtx.save();
        fgCtx.beginPath();
        fgCtx.roundRect(lay.cx - lay.pillW * 0.5 * be, lay.cy - lay.pillH * 0.5 * be, lay.pillW * be, lay.pillH * be, lay.pillH * 0.5 * be);
        fgCtx.lineWidth = 1.15 * S;
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.18)' : 'rgba(15,23,42,0.085)';
        fgCtx.stroke();
        fgCtx.restore();

        // Subtle hover preview halo on hovered non-selected Tapback slot (never moves primary lens or badge)
        if (hoveredIdx >= 0 && hoveredIdx !== activeIdx) {
          const hx = lay.startX + hoveredIdx * lay.slotW;
          fgCtx.beginPath();
          fgCtx.arc(hx, lay.cy, 20 * S, 0, Math.PI * 2);
          fgCtx.fillStyle = dark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.05)';
          fgCtx.fill();
        }

        // Active floating circular raised glass lens inside reaction pill
        const bubbleR = 22 * S * Math.min(1.14, pScale);
        fgCtx.beginPath();
        fgCtx.arc(lensX.value, lay.cy, bubbleR, 0, Math.PI * 2);
        fgCtx.fillStyle = dark ? 'rgba(255,255,255,0.16)' : 'rgba(255,255,255,0.94)';
        fgCtx.shadowColor = dark ? 'rgba(0,0,0,0.45)' : 'rgba(15,23,42,0.13)';
        fgCtx.shadowBlur = 11 * S;
        fgCtx.shadowOffsetY = 3 * S;
        fgCtx.fill();
        fgCtx.shadowColor = 'transparent';
        fgCtx.lineWidth = 1.15 * S;
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.32)' : 'rgba(15,23,42,0.11)';
        fgCtx.stroke();

        // 5 Tapback icons
        for (let i = 0; i < ITEMS.length; i++) {
          const ix = lay.startX + i * lay.slotW;
          const isAct = i === activeIdx;
          const isHov = i === hoveredIdx && !isAct;
          const col = i === 0 ? accent : ITEMS[i].col;
          const sc = S * (isAct ? 1.16 * Math.min(1.16, pScale) : (isHov ? 1.03 : 0.94));
          drawGlyph(fgCtx, ITEMS[i].id, ix, lay.cy - (isHov ? 0.9 * S : 0), col, sc, false);
        }

        // Apple-blue iMessage bubble below
        const bgGrad = fgCtx.createLinearGradient(lay.cx, lay.msgY - lay.msgH * 0.5, lay.cx, lay.msgY + lay.msgH * 0.5);
        bgGrad.addColorStop(0, '#1e90ff');
        bgGrad.addColorStop(1, '#007aff');
        fgCtx.beginPath();
        fgCtx.roundRect(lay.cx - lay.msgW * 0.5, lay.msgY - lay.msgH * 0.5, lay.msgW, lay.msgH, lay.msgH * 0.5);
        fgCtx.fillStyle = bgGrad;
        fgCtx.shadowColor = 'rgba(0,122,255,0.28)';
        fgCtx.shadowBlur = 16 * S;
        fgCtx.shadowOffsetY = 6 * S;
        fgCtx.fill();
        fgCtx.shadowColor = 'transparent';

        fgCtx.fillStyle = '#ffffff';
        fgCtx.font = '600 ' + (16 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        fgCtx.textAlign = 'center';
        fgCtx.textBaseline = 'middle';
        fgCtx.fillText('Looks amazing', lay.cx, lay.msgY + 0.5 * S);

        // Attached crisp white frosted reaction badge with colored glyph on top-right corner
        const bx = lay.cx + lay.msgW * 0.5 - 6 * S;
        const by = lay.msgY - lay.msgH * 0.5 + 3 * S;
        fgCtx.save();
        fgCtx.translate(bx, by);
        fgCtx.scale(pScale, pScale);
        fgCtx.beginPath();
        fgCtx.arc(0, 0, 15 * S, 0, Math.PI * 2);
        fgCtx.fillStyle = dark ? '#24242b' : '#ffffff';
        fgCtx.shadowColor = dark ? 'rgba(0,0,0,0.42)' : 'rgba(15,23,42,0.16)';
        fgCtx.shadowBlur = 9 * S;
        fgCtx.shadowOffsetY = 2.5 * S;
        fgCtx.fill();
        fgCtx.shadowColor = 'transparent';
        fgCtx.lineWidth = 1.4 * S;
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.22)' : 'rgba(15,23,42,0.08)';
        fgCtx.stroke();
        drawGlyph(fgCtx, ITEMS[activeIdx].id, 0, 0, activeCol, 0.72 * S, false);
        fgCtx.restore();

        fgCtx.restore();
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
    summaryZh: '圆形液态玻璃麦克风按住展开为录音胶囊，内置红点等宽计时与 17 柱蓝色声纹波，右侧弹出晶透蓝光发送箭头球，并支持弹性左滑取消。',
    summaryEn: 'Circular glass mic orb expanding into a recording capsule with pulsing red timer dot, 17-bar blue audio waveform, spring-popped blue Send orb, and elastic slide-to-cancel.',
    tags: ['液态玻璃', '苹果风', 'WebGL2'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '发送蓝光色', labelEn: 'Send Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'refract', labelZh: '透镜折射', labelEn: 'Refraction', type: 'range', defaultValue: 0.032, min: 0.015, max: 0.07, step: 0.002 },
      { key: 'sensitivity', labelZh: '波形灵敏度', labelEn: 'Wave Gain', type: 'range', defaultValue: 1.0, min: 0.4, max: 1.8, step: 0.1 },
    ],
    designNotes: {
      intentZh: '以圆形麦标、扩张声纹胶囊与独立蓝色发送晶球的三段变形演绎顺滑的 iMessage 语音消息流。',
      intentEn: 'Choreographs the three-stage iMessage voice note flow: compact mic orb, expanded waveform pill, and detached blue Send orb.',
      useCasesZh: ['IM 聊天底栏按住说话', '快速语音备忘录采集条'],
      useCasesEn: ['Messaging composer hold-to-talk', 'Quick voice memo capture bar'],
      engineeringZh: ['主胶囊与右侧蓝光发送球通过 WebGL2 SDF 液态分离与融合', '支持左滑橡皮筋弹性取消与点击切换状态'],
      engineeringEn: ['Main capsule and Send orb separate/fuse via WebGL2 smooth-min', 'Supports rubber-band slide-to-cancel and click state cycling'],
    },
    html: '<canvas id="lg-voice" class="lg-canvas"></canvas><canvas id="lg-voice-fg" class="lg-fg"></canvas>',
    css: '.lg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; } .lg-fg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; pointer-events: none; }',
    js: `
      const canvas = document.getElementById('lg-voice');
      const fgCanvas = document.getElementById('lg-voice-fg');
      const fgCtx = fgCanvas.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2700);

      // mode: 0 = compact mic orb, 1 = recording, 2 = recorded + send orb
      let mode = 0;
      let dragging = false;
      let dragStartX = 0;
      let rawDragX = 0;
      let recTime = 0;
      let idleT = 0;

      const expand = new FORMA.Spring(0, { stiffness: 250, damping: 22 });
      const sendPop = new FORMA.Spring(0, { stiffness: 280, damping: 20 });
      const slideX = new FORMA.Spring(0, { stiffness: 280, damping: 24 });

      FORMA.onUpdate(({ reason }) => {
        if (reason === 'reset') {
          mode = 0;
          recTime = 0;
          idleT = 0;
          expand.snap(0);
          sendPop.snap(0);
        }
      });

      canvas.addEventListener('pointerdown', (e) => {
        canvas.setPointerCapture(e.pointerId);
        idle.markInput();
        dragging = true;
        dragStartX = e.clientX;
        rawDragX = 0;
      });
      canvas.addEventListener('pointermove', (e) => {
        if (!dragging || mode === 0) return;
        rawDragX = Math.min(0, e.clientX - dragStartX);
        slideX.set(FORMA.rubberBand(rawDragX, 88, 0.65));
      });
      canvas.addEventListener('pointerup', () => {
        if (!dragging) return;
        dragging = false;
        if (rawDragX < -58) {
          mode = 0;
          recTime = 0;
        } else if (Math.abs(rawDragX) < 8) {
          mode = (mode + 1) % 3;
          if (mode === 1) recTime = 0.6;
          if (mode === 2 && recTime < 1) recTime = 3.0;
        }
        rawDragX = 0;
        slideX.set(0);
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const { width: w, height: h, dpr } = surface.resize();
        const fw = Math.max(1, Math.round(w * dpr));
        const fh = Math.max(1, Math.round(h * dpr));
        if (fgCanvas.width !== fw || fgCanvas.height !== fh) {
          fgCanvas.width = fw;
          fgCanvas.height = fh;
        }

        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#007aff');
        const refract = Number(FORMA.params.refract ?? 0.032);
        const sens = Number(FORMA.params.sensitivity ?? 1.0);

        if (idle.idle) {
          idleT += dt;
          const cyc = idleT % 3.2;
          if (cyc < 0.62) {
            mode = 0;
            recTime = 0;
          } else if (cyc < 1.85) {
            if (mode !== 1) recTime = 1.0;
            mode = 1;
            recTime += dt;
          } else {
            mode = 2;
            if (recTime < 2.0) recTime = 3.0;
          }
        } else if (mode === 1) {
          recTime += dt;
        }

        expand.set(mode > 0 ? 1 : 0);
        const ex = FORMA.clamp(expand.step(dt), 0, 1.06);
        sendPop.set(mode === 2 ? 1 : 0);
        const sp = FORMA.clamp(sendPop.step(dt), 0, 1.15);
        const sx = slideX.step(dt);

        const S = Math.min(w / 560, h / 360);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const pillH = FORMA.lerp(64, 72, ex) * S;
        const pillW = FORMA.lerp(64, 336, ex) * S;
        const pillCx = cx - sp * 40 * S + sx * 0.5;
        const sendR = 32 * S * Math.max(0.01, sp);
        const sendX = pillCx + pillW * 0.5 + 14 * S + sendR;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#ffffff';
          ctx.fillRect(0, 0, bw, bh);

          // Tight clean red recording aura strictly behind left side of pill
          if (ex > 0.2) {
            const gRed = ctx.createRadialGradient(pillCx - pillW * 0.38, cy + 3 * S, 4 * S, pillCx - pillW * 0.34, cy + 3 * S, 58 * S);
            gRed.addColorStop(0, dark ? 'rgba(255,69,58,' + (0.28 * ex) + ')' : 'rgba(255,59,48,' + (0.18 * ex) + ')');
            gRed.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.fillStyle = gRed;
            ctx.fillRect(0, 0, bw, bh);
          }

          // Tight airy sky-blue glow behind Send button
          if (sp > 0.1) {
            const gBlue = ctx.createRadialGradient(sendX, cy + 3 * S, 4 * S, sendX, cy + 3 * S, 62 * S);
            gBlue.addColorStop(0, dark ? 'rgba(10,132,255,' + (0.34 * sp) + ')' : 'rgba(56,189,248,' + (0.24 * sp) + ')');
            gBlue.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.fillStyle = gBlue;
            ctx.fillRect(0, 0, bw, bh);
          }
        });

        const lenses = [{ x: pillCx, y: cy, w: pillW, h: pillH, r: pillH * 0.5 }];
        if (sp > 0.08) {
          lenses.push({ x: sendX, y: cy, r: sendR + 3 * S, circle: true });
        }

        surface.render(lenses, {
          time: elapsed,
          dark,
          refract,
          smoothK: 0.024,
          bevelWidth: 0.032,
          dispersion: 0.0046,
          blurRadius: 2.2,
          tintAlpha: dark ? 0.16 : 0.36,
          accent,
          glowColor: sp > 0.3 ? '#38bdf8' : '#cbd5e1',
          glowStrength: dark ? 0.16 : (sp > 0.3 ? 0.08 : 0.03),
        });

        // Foreground crisp mic / timer + 17-bar blue waveform + blue Send orb
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        // Crisp subtle outer glass rim on main pill / mic orb
        fgCtx.save();
        fgCtx.beginPath();
        fgCtx.roundRect(pillCx - pillW * 0.5, cy - pillH * 0.5, pillW, pillH, pillH * 0.5);
        fgCtx.lineWidth = 1.15 * S;
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.18)' : 'rgba(15,23,42,0.09)';
        fgCtx.stroke();
        fgCtx.restore();

        // Compact mic icon when collapsed
        if (ex < 0.55) {
          fgCtx.save();
          fgCtx.globalAlpha = FORMA.clamp(1 - ex * 2.1, 0, 1);
          fgCtx.translate(pillCx, cy);
          fgCtx.scale(S * 1.12, S * 1.12);
          fgCtx.fillStyle = dark ? '#f5f5f7' : '#111111';
          fgCtx.strokeStyle = dark ? '#f5f5f7' : '#111111';
          fgCtx.lineWidth = 2.0;
          fgCtx.lineCap = 'round';
          fgCtx.beginPath();
          fgCtx.roundRect(-3.8, -9.2, 7.6, 11.8, 3.8);
          fgCtx.fill();
          fgCtx.beginPath();
          fgCtx.arc(0, 0.8, 7.4, 0.12 * Math.PI, 0.88 * Math.PI);
          fgCtx.stroke();
          fgCtx.beginPath();
          fgCtx.moveTo(0, 8.2);
          fgCtx.lineTo(0, 11.8);
          fgCtx.moveTo(-4, 11.8);
          fgCtx.lineTo(4, 11.8);
          fgCtx.stroke();
          fgCtx.restore();
        }

        // Expanded recording contents (clipped cleanly inside the expanding pill so bars never squish!)
        if (ex > 0.35) {
          const left = pillCx - pillW * 0.5;
          const alpha = FORMA.smoothstep(0.35, 0.85, ex);
          fgCtx.save();
          fgCtx.beginPath();
          fgCtx.roundRect(left + 4 * S, cy - pillH * 0.5, Math.max(1, pillW - 8 * S), pillH, pillH * 0.5);
          fgCtx.clip();
          fgCtx.globalAlpha = alpha;

          // Pulsing red recording dot
          const dotPulse = 0.55 + 0.45 * Math.sin(elapsed * 6.2);
          fgCtx.beginPath();
          fgCtx.arc(left + 30 * S, cy, 5.5 * S, 0, Math.PI * 2);
          fgCtx.fillStyle = '#ff3b30';
          fgCtx.globalAlpha = alpha * (mode === 1 ? dotPulse : 0.92);
          fgCtx.fill();
          fgCtx.globalAlpha = alpha;

          // Tabular-nums timer
          const secs = Math.max(0, Math.floor(recTime));
          fgCtx.fillStyle = dark ? '#f5f5f7' : '#111111';
          fgCtx.font = '600 ' + (16.5 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", monospace';
          fgCtx.textAlign = 'left';
          fgCtx.textBaseline = 'middle';
          fgCtx.fillText('0:' + (secs < 10 ? '0' : '') + secs, left + 47 * S, cy + 0.5 * S);

          // 17-bar blue audio waveform laid out at constant full spacing (clipped cleanly by pill)
          const waveStart = left + 118 * S;
          const waveEnd = left + 306 * S;
          const bars = 17;
          for (let i = 0; i < bars; i++) {
            const u = i / (bars - 1);
            const bx = FORMA.lerp(waveStart, waveEnd, u);
            const env = Math.pow(Math.sin(u * Math.PI), 1.35);
            const motion = mode === 1 ? elapsed * 9.0 : elapsed * 3.8;
            const amp = (Math.sin(motion + i * 0.85) * 0.5 + 0.5) * 0.65 + (Math.cos(motion * 0.55 - i * 1.2) * 0.5 + 0.5) * 0.35;
            const bhBar = (5.0 + env * (6 + amp * 25 * sens)) * S;
            fgCtx.fillStyle = u > 0.68 ? (dark ? 'rgba(125,211,252,0.65)' : '#93c5fd') : accent;
            fgCtx.beginPath();
            fgCtx.roundRect(bx - 1.9 * S, cy - bhBar * 0.5, 3.8 * S, bhBar, 1.9 * S);
            fgCtx.fill();
          }
          fgCtx.restore();
        }

        // Detached glossy blue Send button orb
        if (sp > 0.06) {
          fgCtx.save();
          fgCtx.globalAlpha = FORMA.clamp(sp, 0, 1);
          const sg = fgCtx.createLinearGradient(sendX, cy - sendR, sendX, cy + sendR);
          sg.addColorStop(0, '#38bdf8');
          sg.addColorStop(1, accent);
          fgCtx.beginPath();
          fgCtx.arc(sendX, cy, sendR, 0, Math.PI * 2);
          fgCtx.fillStyle = sg;
          fgCtx.shadowColor = 'rgba(0,122,255,0.38)';
          fgCtx.shadowBlur = 16 * S;
          fgCtx.shadowOffsetY = 5 * S;
          fgCtx.fill();
          fgCtx.shadowColor = 'transparent';
          fgCtx.lineWidth = 2.0 * S;
          fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.38)' : 'rgba(255,255,255,0.92)';
          fgCtx.stroke();

          // Crisp white Up Arrow
          fgCtx.strokeStyle = '#ffffff';
          fgCtx.lineWidth = 3.0 * S * Math.min(1, sp);
          fgCtx.lineCap = 'round';
          fgCtx.lineJoin = 'round';
          const as = S * Math.min(1, sp);
          fgCtx.beginPath();
          fgCtx.moveTo(sendX, cy + 9 * as);
          fgCtx.lineTo(sendX, cy - 8.5 * as);
          fgCtx.moveTo(sendX - 7 * as, cy - 1.5 * as);
          fgCtx.lineTo(sendX, cy - 9 * as);
          fgCtx.lineTo(sendX + 7 * as, cy - 1.5 * as);
          fgCtx.stroke();
          fgCtx.restore();
        }

        fgCtx.restore();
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
    summaryZh: '悬浮液态玻璃响铃/静音状态胶囊，响铃态绽放温暖琥珀光晕与钟摆声波铃铛，静音态切换为珊瑚红光晕与倾斜静音划痕。',
    summaryEn: 'Floating Liquid Glass Ringer/Silent HUD capsule transitioning between warm amber Ring mode (pendulum bell + acoustic waves) and vivid coral-red Silent mode (slashed bell + red aura).',
    tags: ['液态玻璃', '苹果风', 'WebGL2', '苹果灰'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '静音警示色', labelEn: 'Silent Accent', type: 'color', defaultValue: '#ff3b30' },
      { key: 'refract', labelZh: '折射强度', labelEn: 'Refraction', type: 'range', defaultValue: 0.032, min: 0.015, max: 0.07, step: 0.002 },
      { key: 'swingDamping', labelZh: '钟摆阻尼', labelEn: 'Pendulum Damping', type: 'range', defaultValue: 8, min: 4, max: 18, step: 1 },
    ],
    designNotes: {
      intentZh: '以温润琥珀光晕（Ring · Sound On）与锐利珊瑚红光晕（Silent · Muted）重现 iPhone Action Button 触感 HUD。',
      intentEn: 'Captures the tactile pendulum bell impulse and warm-amber to crimson aura transition of the iPhone Action Button HUD.',
      useCasesZh: ['全局通知静音开关 HUD', '音频轨道快速静音状态胶囊'],
      useCasesEn: ['System mute/ringer HUD pill', 'Quick audio mute status capsule'],
      engineeringZh: ['低阻尼角向弹簧模拟铃铛摆动与声波弧淡入', '单 Pass WebGL2 反应式环境光晕实时切换色温'],
      engineeringEn: ['Under-damped angular spring drives bell swing and slash wipe', 'Single-pass WebGL2 reactive ambient aura shifts smoothly between amber and red'],
    },
    html: '<canvas id="lg-ringer" class="lg-canvas"></canvas><canvas id="lg-ringer-fg" class="lg-fg"></canvas>',
    css: '.lg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; } .lg-fg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; pointer-events: none; }',
    js: `
      const canvas = document.getElementById('lg-ringer');
      const fgCanvas = document.getElementById('lg-ringer-fg');
      const fgCtx = fgCanvas.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2500);

      let silent = true;
      let lastIdle = 0;
      const stateSpring = new FORMA.Spring(1, { stiffness: 250, damping: 23 });
      const bellAngle = new FORMA.Spring(0, { stiffness: 260, damping: 8 });
      const pillPop = new FORMA.Spring(1, { stiffness: 320, damping: 18 });

      function toggleState() {
        silent = !silent;
        bellAngle.impulse(silent ? -14 : 16);
        pillPop.impulse(1.6);
      }

      FORMA.onUpdate(({ reason }) => {
        if (reason === 'reset') {
          silent = true;
          lastIdle = 0;
          stateSpring.snap(1);
        }
      });

      canvas.addEventListener('pointerdown', () => {
        idle.markInput();
        toggleState();
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const { width: w, height: h, dpr } = surface.resize();
        const fw = Math.max(1, Math.round(w * dpr));
        const fh = Math.max(1, Math.round(h * dpr));
        if (fgCanvas.width !== fw || fgCanvas.height !== fh) {
          fgCanvas.width = fw;
          fgCanvas.height = fh;
        }

        const dark = FORMA.theme === 'dark';
        const silentCol = String(FORMA.params.accent || '#ff3b30');
        const ringCol = '#ff9500';
        const refract = Number(FORMA.params.refract ?? 0.032);
        bellAngle.damping = Number(FORMA.params.swingDamping ?? 8);

        if (idle.idle && elapsed - lastIdle > 1.05) {
          lastIdle = elapsed;
          toggleState();
        }

        stateSpring.set(silent ? 1 : 0);
        const st = FORMA.clamp(stateSpring.step(dt), 0, 1);
        bellAngle.set(0);
        const ang = bellAngle.step(dt);
        pillPop.set(1);
        const sc = FORMA.clamp(pillPop.step(dt), 0.94, 1.07);

        const S = Math.min(w / 560, h / 360);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const pillW = 336 * S * sc;
        const pillH = 78 * S * sc;
        const iconX = cx - pillW * 0.5 + 42 * S;
        const activeCol = st > 0.5 ? silentCol : ringCol;
        const ambientBellRock = st < 0.5 ? Math.sin(elapsed * 5.2) * 0.08 : 0;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#f6f7fa';
          ctx.fillRect(0, 0, bw, bh);

          // Tight localized semantic aura biased toward bell icon end
          const rgbS = FORMA.hexToRgbNorm(activeCol);
          const gBell = ctx.createRadialGradient(iconX + 14 * S, cy + 3 * S, 6 * S, iconX + 18 * S, cy + 3 * S, 86 * S);
          gBell.addColorStop(0, 'rgba(' + Math.round(rgbS[0] * 255) + ',' + Math.round(rgbS[1] * 255) + ',' + Math.round(rgbS[2] * 255) + ',' + (dark ? 0.30 : 0.22) + ')');
          gBell.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = gBell;
          ctx.fillRect(0, 0, bw, bh);
        });

        surface.render(
          [
            { x: cx, y: cy, w: pillW, h: pillH, r: pillH * 0.5 },
          ],
          {
            time: elapsed,
            dark,
            refract,
            smoothK: 0.02,
            bevelWidth: 0.032,
            dispersion: 0.0046,
            blurRadius: 2.2,
            tintAlpha: dark ? 0.16 : 0.34,
            accent: activeCol,
            glowColor: activeCol,
            glowStrength: dark ? 0.32 : 0.22,
          }
        );

        // Foreground crisp icon badge, pendulum bell, typography & status dot
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        // Crisp subtle outer glass rim
        fgCtx.save();
        fgCtx.beginPath();
        fgCtx.roundRect(cx - pillW * 0.5, cy - pillH * 0.5, pillW, pillH, pillH * 0.5);
        fgCtx.lineWidth = 1.15 * S;
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.18)' : 'rgba(15,23,42,0.085)';
        fgCtx.stroke();
        fgCtx.restore();

        // Soft tinted circle behind bell
        fgCtx.beginPath();
        fgCtx.arc(iconX, cy, 24 * S, 0, Math.PI * 2);
        fgCtx.fillStyle = st > 0.5
          ? (dark ? 'rgba(255,59,48,0.22)' : 'rgba(255,59,48,0.14)')
          : (dark ? 'rgba(255,149,0,0.22)' : 'rgba(255,149,0,0.14)');
        fgCtx.fill();

        // Acoustic vibration arcs in Ring mode
        if (st < 0.65) {
          const waveAlpha = (1 - st / 0.65) * (0.45 + 0.55 * (Math.sin(elapsed * 6.5) * 0.5 + 0.5));
          fgCtx.save();
          fgCtx.strokeStyle = ringCol;
          fgCtx.lineWidth = 2.0 * S;
          fgCtx.lineCap = 'round';
          fgCtx.globalAlpha = waveAlpha * 0.75;
          for (let k = 0; k < 2; k++) {
            const rr = (15.5 + k * 5.2) * S;
            fgCtx.beginPath();
            fgCtx.arc(iconX, cy - 1 * S, rr, -0.22 * Math.PI, 0.22 * Math.PI);
            fgCtx.stroke();
            fgCtx.beginPath();
            fgCtx.arc(iconX, cy - 1 * S, rr, 0.78 * Math.PI, 1.22 * Math.PI);
            fgCtx.stroke();
          }
          fgCtx.restore();
        }

        // Filled pendulum bell
        fgCtx.save();
        fgCtx.translate(iconX, cy - 11 * S);
        fgCtx.rotate(ang * 0.08 + ambientBellRock);
        fgCtx.translate(0, 11 * S);
        fgCtx.scale(S * 1.08, S * 1.08);
        fgCtx.fillStyle = activeCol;
        fgCtx.beginPath();
        fgCtx.moveTo(0, -11.2);
        fgCtx.bezierCurveTo(6.8, -11.2, 8.2, -3.5, 9.2, 4.2);
        fgCtx.lineTo(11.6, 7.0);
        fgCtx.lineTo(-11.6, 7.0);
        fgCtx.lineTo(-9.2, 4.2);
        fgCtx.bezierCurveTo(-8.2, -3.5, -6.8, -11.2, 0, -11.2);
        fgCtx.closePath();
        fgCtx.fill();
        fgCtx.beginPath();
        fgCtx.arc(0, 9.8, 3.0, 0, Math.PI * 2);
        fgCtx.fill();
        fgCtx.restore();

        // Diagonal Silent slash
        if (st > 0.08) {
          const sp = FORMA.smoothstep(0.08, 0.92, st);
          const x0 = iconX - 13 * S;
          const y0 = cy - 13 * S;
          const x1 = x0 + 26 * S * sp;
          const y1 = y0 + 26 * S * sp;
          fgCtx.lineCap = 'round';
          fgCtx.strokeStyle = dark ? '#18181e' : '#ffffff';
          fgCtx.lineWidth = 5.4 * S;
          fgCtx.beginPath();
          fgCtx.moveTo(x0, y0);
          fgCtx.lineTo(x1, y1);
          fgCtx.stroke();

          fgCtx.strokeStyle = silentCol;
          fgCtx.lineWidth = 2.8 * S;
          fgCtx.beginPath();
          fgCtx.moveTo(x0, y0);
          fgCtx.lineTo(x1, y1);
          fgCtx.stroke();
        }

        // Labels
        const tx = iconX + 46 * S;
        fgCtx.textAlign = 'left';
        fgCtx.textBaseline = 'middle';
        fgCtx.fillStyle = dark ? '#f5f5f7' : '#111111';
        fgCtx.font = '700 ' + (20 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
        fgCtx.fillText(st > 0.5 ? 'Silent' : 'Ring', tx, cy - 10 * S);

        fgCtx.fillStyle = st > 0.5 ? silentCol : (dark ? '#fbbf24' : '#d97706');
        fgCtx.font = '500 ' + (13.5 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        fgCtx.fillText(st > 0.5 ? 'Muted' : 'Sound On', tx, cy + 12 * S);

        // Right status dot
        fgCtx.beginPath();
        fgCtx.arc(cx + pillW * 0.5 - 28 * S, cy, 4.4 * S, 0, Math.PI * 2);
        fgCtx.fillStyle = activeCol;
        fgCtx.fill();

        fgCtx.restore();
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
    summaryZh: '晶透磨砂胶囊左侧内嵌双互锁热点链环，右侧配备原生 iOS 液态玻璃拨动开关；开启瞬间双环磁吸咬合、3 柱信号亮起并绽放苹果绿光晕。',
    summaryEn: 'Crystal capsule pairing interlocking twin hotspot chain rings on the left with a tactile iOS glass toggle on the right; switching On magnetically locks the rings with a 3-bar signal icon and Apple-green aura.',
    tags: ['液态玻璃', '苹果风', 'WebGL2'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '连接绿色', labelEn: 'Link Accent', type: 'color', defaultValue: '#34c759' },
      { key: 'refract', labelZh: '折射强度', labelEn: 'Refraction', type: 'range', defaultValue: 0.032, min: 0.015, max: 0.07, step: 0.002 },
      { key: 'smoothK', labelZh: '液态融合度', labelEn: 'Ring Merge', type: 'range', defaultValue: 0.026, min: 0.006, max: 0.055, step: 0.002 },
    ],
    designNotes: {
      intentZh: '以左侧互锁链环、中间连接计数与右侧原生拨动开关完整复现 iOS 个人热点快捷模块。',
      intentEn: 'Combines magnetically interlocking hotspot rings, live device signal readout, and a fluid iOS toggle switch in one floating Liquid Glass pill.',
      useCasesZh: ['控制中心连接模块开关', '网络与协作共享链路状态条'],
      useCasesEn: ['Control Center connectivity tile', 'Network tethering & link status toggle'],
      engineeringZh: ['过冲弹簧同步驱动双环磁吸距与开关滑块速度形变', 'WebGL2 反应式苹果绿环境光晕随开关态柔滑淡入淡出'],
      engineeringEn: ['Overshooting spring synchronizes ring interlock gap and toggle thumb stretch', 'WebGL2 reactive emerald aura fades smoothly with link state'],
    },
    html: '<canvas id="lg-hotspot" class="lg-canvas"></canvas><canvas id="lg-hotspot-fg" class="lg-fg"></canvas>',
    css: '.lg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; } .lg-fg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; pointer-events: none; }',
    js: `
      const canvas = document.getElementById('lg-hotspot');
      const fgCanvas = document.getElementById('lg-hotspot-fg');
      const fgCtx = fgCanvas.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2500);

      let linked = true;
      let lastIdle = 0;
      const linkSpring = new FORMA.Spring(1, { stiffness: 260, damping: 20 });

      FORMA.onUpdate(({ reason }) => {
        if (reason === 'reset') {
          linked = true;
          lastIdle = 0;
        }
      });

      canvas.addEventListener('pointerdown', () => {
        idle.markInput();
        linked = !linked;
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const { width: w, height: h, dpr } = surface.resize();
        const fw = Math.max(1, Math.round(w * dpr));
        const fh = Math.max(1, Math.round(h * dpr));
        if (fgCanvas.width !== fw || fgCanvas.height !== fh) {
          fgCanvas.width = fw;
          fgCanvas.height = fh;
        }

        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#34c759');
        const refract = Number(FORMA.params.refract ?? 0.032);
        const smoothK = Number(FORMA.params.smoothK ?? 0.026);

        if (idle.idle && elapsed - lastIdle > 1.1) {
          lastIdle = elapsed;
          linked = !linked;
        }

        linkSpring.set(linked ? 1 : 0);
        const lk = FORMA.clamp(linkSpring.step(dt), 0, 1);

        const S = Math.min(w / 560, h / 360);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const pillW = 374 * S;
        const pillH = 88 * S;
        const cardR = 24 * S;

        const badgeX = cx - pillW * 0.5 + 52 * S;
        const gap = FORMA.lerp(13.5, 6.2, lk) * S;
        const ringAX = badgeX - gap;
        const ringBX = badgeX + gap;

        const swW = 54 * S;
        const swH = 32 * S;
        const swX = cx + pillW * 0.5 - 48 * S;
        const thumbTravel = (swW - swH) * 0.5;
        const thumbX = swX + FORMA.lerp(-thumbTravel, thumbTravel, lk);
        const thumbStretch = 1 + Math.min(0.22, Math.abs(linkSpring.velocity) * 0.045);

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#ffffff';
          ctx.fillRect(0, 0, bw, bh);

          // Focused Apple-green aura concentrated behind the left chain-link icon when active
          if (lk > 0.05) {
            const rgbH = FORMA.hexToRgbNorm(accent);
            const gHot = ctx.createRadialGradient(badgeX + 6 * S, cy + 4 * S, 6 * S, badgeX + 6 * S, cy + 4 * S, 86 * S);
            gHot.addColorStop(0, 'rgba(' + Math.round(rgbH[0] * 255) + ',' + Math.round(rgbH[1] * 255) + ',' + Math.round(rgbH[2] * 255) + ',' + ((dark ? 0.34 : 0.28) * lk) + ')');
            gHot.addColorStop(0.6, 'rgba(' + Math.round(rgbH[0] * 255) + ',' + Math.round(rgbH[1] * 255) + ',' + Math.round(rgbH[2] * 255) + ',' + ((dark ? 0.12 : 0.10) * lk) + ')');
            gHot.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.fillStyle = gHot;
            ctx.fillRect(0, 0, bw, bh);
          }
        });

        surface.render(
          [
            { x: cx, y: cy, w: pillW, h: pillH, r: cardR },
          ],
          {
            time: elapsed,
            dark,
            refract,
            smoothK,
            bevelWidth: 0.032,
            dispersion: 0.0046,
            blurRadius: 2.2,
            tintAlpha: dark ? 0.16 : 0.34,
            accent: lk > 0.5 ? accent : '#8e8e93',
            glowColor: accent,
            glowStrength: lk * (dark ? 0.28 : 0.16),
          }
        );

        // Foreground crisp interlocking chain-ring pill, text readout & iOS switch
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        // Crisp subtle glass rim on rounded-rect tile
        fgCtx.save();
        fgCtx.beginPath();
        fgCtx.roundRect(cx - pillW * 0.5, cy - pillH * 0.5, pillW, pillH, cardR);
        fgCtx.lineWidth = 1.15 * S;
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.18)' : 'rgba(15,23,42,0.09)';
        fgCtx.stroke();
        fgCtx.restore();

        // Left chain-link translucent capsule badge
        const bwPill = 62 * S;
        const bhPill = 42 * S;
        fgCtx.beginPath();
        fgCtx.roundRect(badgeX - bwPill * 0.5, cy - bhPill * 0.5, bwPill, bhPill, 14 * S);
        fgCtx.fillStyle = lk > 0.5
          ? (dark ? 'rgba(52,199,89,0.22)' : 'rgba(52,199,89,0.14)')
          : (dark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.055)');
        fgCtx.fill();

        // Authentic horizontal interlocking iOS Personal Hotspot chain-link capsules
        const ringCol = lk > 0.5 ? accent : (dark ? 'rgba(245,245,247,0.48)' : '#8e8e93');
        const linkW = 22 * S;
        const linkH = 12 * S;
        fgCtx.strokeStyle = ringCol;
        fgCtx.lineWidth = 2.8 * S;
        fgCtx.lineCap = 'round';
        fgCtx.beginPath();
        fgCtx.roundRect(ringAX - linkW * 0.5, cy - linkH * 0.5, linkW, linkH, linkH * 0.5);
        fgCtx.stroke();
        fgCtx.beginPath();
        fgCtx.roundRect(ringBX - linkW * 0.5, cy - linkH * 0.5, linkW, linkH, linkH * 0.5);
        fgCtx.stroke();

        // Subtle crisp white highlight across interlocked chain center when active
        if (lk > 0.55) {
          const pulse = 0.5 + 0.5 * Math.sin(elapsed * 5.0);
          fgCtx.beginPath();
          fgCtx.moveTo(badgeX - 4.5 * S, cy);
          fgCtx.lineTo(badgeX + 4.5 * S, cy);
          fgCtx.strokeStyle = dark ? '#86efac' : '#ffffff';
          fgCtx.lineWidth = (2.0 + pulse * 0.8) * S;
          fgCtx.globalAlpha = FORMA.clamp((lk - 0.55) * 1.9, 0, 0.92);
          fgCtx.stroke();
          fgCtx.globalAlpha = 1;
        }

        // Middle text stack
        const tx = badgeX + 42 * S;
        fgCtx.textAlign = 'left';
        fgCtx.textBaseline = 'middle';
        fgCtx.fillStyle = dark ? '#f5f5f7' : '#111111';
        fgCtx.font = '600 ' + (15.5 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
        fgCtx.fillText('Personal Hotspot', tx, cy - 9 * S);

        if (lk > 0.5) {
          // 3-bar signal glyph + "2 Devices"
          for (let b = 0; b < 3; b++) {
            const barH = (4.5 + b * 3.0) * S;
            fgCtx.fillStyle = accent;
            fgCtx.beginPath();
            fgCtx.roundRect(tx + b * 4.2 * S, cy + 16 * S - barH, 2.6 * S, barH, 1.3 * S);
            fgCtx.fill();
          }
          fgCtx.fillStyle = dark ? '#4ade80' : '#16a34a';
          fgCtx.font = '600 ' + (12 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          fgCtx.fillText('2 Devices', tx + 17 * S, cy + 11.5 * S);
        } else {
          fgCtx.beginPath();
          fgCtx.arc(tx + 3.2 * S, cy + 11.5 * S, 2.8 * S, 0, Math.PI * 2);
          fgCtx.fillStyle = dark ? 'rgba(245,245,247,0.38)' : '#a1a1aa';
          fgCtx.fill();
          fgCtx.fillStyle = dark ? 'rgba(245,245,247,0.52)' : '#86868b';
          fgCtx.font = '500 ' + (12 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          fgCtx.fillText('Off', tx + 11 * S, cy + 11.5 * S);
        }

        // Right native iOS pill toggle switch
        fgCtx.beginPath();
        fgCtx.roundRect(swX - swW * 0.5, cy - swH * 0.5, swW, swH, swH * 0.5);
        const rOff = dark ? 58 : 216;
        const gOff = dark ? 58 : 220;
        const bOff = dark ? 66 : 228;
        const rgb = FORMA.hexToRgbNorm(accent);
        const tr = Math.round(FORMA.lerp(rOff, rgb[0] * 255, lk));
        const tg = Math.round(FORMA.lerp(gOff, rgb[1] * 255, lk));
        const tb = Math.round(FORMA.lerp(bOff, rgb[2] * 255, lk));
        fgCtx.fillStyle = 'rgb(' + tr + ',' + tg + ',' + tb + ')';
        fgCtx.fill();

        // Glossy white thumb with velocity stretch
        const tW = 26 * S * thumbStretch;
        const tH = 26 * S;
        fgCtx.beginPath();
        fgCtx.roundRect(thumbX - tW * 0.5, cy - tH * 0.5, tW, tH, tH * 0.5);
        fgCtx.fillStyle = '#ffffff';
        fgCtx.shadowColor = 'rgba(0,0,0,0.18)';
        fgCtx.shadowBlur = 8 * S;
        fgCtx.shadowOffsetY = 2.5 * S;
        fgCtx.fill();
        fgCtx.shadowColor = 'transparent';

        fgCtx.restore();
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
    summaryZh: '悬浮水平液态玻璃专注图标栏（勿扰 / 工作 / 个人 / 睡眠），配速度拉伸凸面选中透镜与下方联动状态胶囊，随切换实时变换语义环境光晕。',
    summaryEn: 'Horizontal Liquid Glass Focus bar (Do Not Disturb, Work, Personal, Sleep) with a velocity-stretched convex selection pill, synced floating status capsule, and semantic ambient aura.',
    tags: ['液态玻璃', '苹果风', 'WebGL2', 'SDF融合'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '勿扰强调色', labelEn: 'DND Accent', type: 'color', defaultValue: '#5856d6' },
      { key: 'refract', labelZh: '折射强度', labelEn: 'Refraction', type: 'range', defaultValue: 0.034, min: 0.015, max: 0.075, step: 0.002 },
      { key: 'smoothK', labelZh: 'SDF 融合', labelEn: 'SDF Blend', type: 'range', defaultValue: 0.024, min: 0.006, max: 0.055, step: 0.002 },
    ],
    designNotes: {
      intentZh: '以极简水平四图标玻璃轨与下方状态说明胶囊呈现轻盈的 iOS Focus 模式切换体验。',
      intentEn: 'Distills iOS Focus switching into a sleek horizontal 4-glyph glass track with a velocity-stretched lens and synced status pill.',
      useCasesZh: ['系统专注模式快捷栏', '多工作区/上下文快速切换器'],
      useCasesEn: ['System Focus mode quick dock', 'Multi-workspace context switcher'],
      engineeringZh: ['横向阻尼弹簧驱动选中玻璃胶囊滑移并产生流畅水平形变', '四种专注模式独立映射语义色温光晕'],
      engineeringEn: ['Horizontal damped spring drives lens glide with fluid velocity stretch', 'Each Focus mode maps cleanly to its semantic Apple aura'],
    },
    html: '<canvas id="lg-focus" class="lg-canvas"></canvas><canvas id="lg-focus-fg" class="lg-fg"></canvas>',
    css: '.lg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; } .lg-fg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; pointer-events: none; }',
    js: `
      const canvas = document.getElementById('lg-focus');
      const fgCanvas = document.getElementById('lg-focus-fg');
      const fgCtx = fgCanvas.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const idle = FORMA.createIdleController(canvas, 2500);

      const MODES = [
        { id: 'dnd', label: 'Do Not Disturb', col: '#5856d6' },
        { id: 'work', label: 'Work', col: '#007aff' },
        { id: 'personal', label: 'Personal', col: '#af52de' },
        { id: 'sleep', label: 'Sleep', col: '#0ea5e9' },
      ];

      let selected = 0;
      let hoveredIdx = -1;
      let lastIdle = 0;
      const lensX = new FORMA.Spring(0, { stiffness: 280, damping: 22 });
      const lensScale = new FORMA.Spring(1, { stiffness: 360, damping: 20 });
      const statusPop = new FORMA.Spring(1, { stiffness: 300, damping: 21 });
      let inited = false;

      function getLayout(w, h) {
        const S = Math.min(w / 560, h / 360);
        const barW = 368 * S;
        const barH = 74 * S;
        const cx = w * 0.5;
        const cy = h * 0.43;
        const pad = 12 * S;
        const slotW = (barW - pad * 2) / MODES.length;
        const startX = cx - barW * 0.5 + pad + slotW * 0.5;
        const statusW = 248 * S;
        const statusH = 40 * S;
        const statusY = cy + barH * 0.5 + 42 * S;
        return { S, barW, barH, cx, cy, pad, slotW, startX, statusW, statusH, statusY };
      }

      function isInCapsule(px, py, cx, cy, w, h) {
        const halfStraight = Math.max(0, (w - h) * 0.5);
        const dx = Math.max(0, Math.abs(px - cx) - halfStraight);
        return Math.hypot(dx, py - cy) <= h * 0.5;
      }

      function selectMode(idx) {
        selected = FORMA.clamp(idx, 0, MODES.length - 1);
        lensScale.impulse(1.4);
        statusPop.snap(0.8);
        statusPop.set(1);
      }

      function drawFocusGlyph(ctx, id, x, y, S, col, active, isHovered) {
        ctx.save();
        ctx.translate(x, y);
        const sc = S * (active ? 1.12 : (isHovered ? 1.03 : 1.0));
        ctx.scale(sc, sc);
        ctx.fillStyle = col;
        ctx.strokeStyle = col;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        if (id === 'dnd') {
          ctx.beginPath();
          ctx.arc(1.5, 0, 9.2, 0.34 * Math.PI, 1.72 * Math.PI);
          ctx.bezierCurveTo(-2.4, -4.2, -2.4, 4.2, 1.5 + Math.cos(0.34 * Math.PI) * 9.2, Math.sin(0.34 * Math.PI) * 9.2);
          ctx.closePath();
          ctx.fill();
        } else if (id === 'work') {
          ctx.beginPath();
          ctx.roundRect(-9.5, -5.2, 19, 13.5, 3.0);
          ctx.fill();
          ctx.lineWidth = 2.0;
          ctx.beginPath();
          ctx.roundRect(-4.0, -9.2, 8.0, 4.5, 1.8);
          ctx.stroke();
          ctx.fillStyle = FORMA.theme === 'dark' ? '#18181e' : '#ffffff';
          ctx.beginPath();
          ctx.roundRect(-2.0, -0.4, 4.0, 2.4, 1.0);
          ctx.fill();
        } else if (id === 'personal') {
          ctx.beginPath();
          ctx.arc(0, -5.4, 4.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.beginPath();
          ctx.moveTo(-8.8, 8.5);
          ctx.bezierCurveTo(-8.8, 2.2, -4.5, 0.2, 0, 0.2);
          ctx.bezierCurveTo(4.5, 0.2, 8.8, 2.2, 8.8, 8.5);
          ctx.closePath();
          ctx.fill();
        } else {
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(-10, -3.5);
          ctx.lineTo(-10, 7.5);
          ctx.moveTo(-10, 3.2);
          ctx.lineTo(10, 3.2);
          ctx.moveTo(10, 0.2);
          ctx.lineTo(10, 7.5);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(-5.6, -0.6, 2.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.beginPath();
          ctx.roundRect(-1.5, -2.6, 10.5, 4.6, 2.2);
          ctx.fill();
        }
        ctx.restore();
      }

      FORMA.onUpdate(({ reason }) => {
        if (reason === 'reset') {
          selected = 0;
          hoveredIdx = -1;
          lastIdle = 0;
        }
      });

      canvas.addEventListener('pointermove', (e) => {
        const r = canvas.getBoundingClientRect();
        const px = e.clientX - r.left;
        const py = e.clientY - r.top;
        const lay = getLayout(r.width, r.height);
        if (isInCapsule(px, py, lay.cx, lay.cy, lay.barW, lay.barH)) {
          hoveredIdx = FORMA.clamp(Math.floor((px - (lay.cx - lay.barW * 0.5 + lay.pad)) / lay.slotW), 0, MODES.length - 1);
          idle.markInput();
        } else {
          hoveredIdx = -1;
        }
      });
      canvas.addEventListener('pointerleave', () => { hoveredIdx = -1; });
      canvas.addEventListener('pointerdown', (e) => {
        const r = canvas.getBoundingClientRect();
        const px = e.clientX - r.left;
        const py = e.clientY - r.top;
        const lay = getLayout(r.width, r.height);
        const inBar = isInCapsule(px, py, lay.cx, lay.cy, lay.barW, lay.barH);
        const inStatus = isInCapsule(px, py, lay.cx, lay.statusY, lay.statusW, lay.statusH);
        if (!inBar && !inStatus) return;
        if (inBar) {
          const idx = FORMA.clamp(Math.floor((px - (lay.cx - lay.barW * 0.5 + lay.pad)) / lay.slotW), 0, MODES.length - 1);
          selectMode(idx);
        } else {
          selectMode((selected + 1) % MODES.length);
        }
        idle.markInput();
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        const { width: w, height: h, dpr } = surface.resize();
        const fw = Math.max(1, Math.round(w * dpr));
        const fh = Math.max(1, Math.round(h * dpr));
        if (fgCanvas.width !== fw || fgCanvas.height !== fh) {
          fgCanvas.width = fw;
          fgCanvas.height = fh;
        }

        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#5856d6');
        const refract = Number(FORMA.params.refract ?? 0.034);
        const smoothK = Number(FORMA.params.smoothK ?? 0.024);
        const lay = getLayout(w, h);
        const S = lay.S;

        if (idle.idle) {
          const step = Math.floor(Math.max(0, elapsed) / 1.05) % MODES.length;
          if (step !== lastIdle) {
            lastIdle = step;
            selectMode(step);
          }
        }

        const activeIdx = selected;
        const targetX = lay.startX + activeIdx * lay.slotW;
        if (!inited) {
          lensX.snap(targetX);
          inited = true;
        } else {
          lensX.set(targetX);
        }
        lensX.step(dt);
        lensScale.set(1);
        const ls = FORMA.clamp(lensScale.step(dt), 0.95, 1.09);
        statusPop.set(1);
        const sp = FORMA.clamp(statusPop.step(dt), 0.78, 1.06);

        const activeCol = activeIdx === 0 ? accent : MODES[activeIdx].col;
        const speedRatio = Math.min(0.32, Math.abs(lensX.velocity) * 0.0005 / Math.max(S, 0.5));
        const stretchX = 1 + speedRatio;
        const lw = 64 * S * ls;
        const lh = (lay.barH - 14 * S) / Math.sqrt(stretchX);

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#f5f6fa';
          ctx.fillRect(0, 0, bw, bh);

          // Tight localized semantic aura under the active icon lens & status pill
          const rgbF = FORMA.hexToRgbNorm(activeCol);
          const r8 = Math.round(rgbF[0] * 255);
          const g8 = Math.round(rgbF[1] * 255);
          const b8 = Math.round(rgbF[2] * 255);
          const gIcon = ctx.createRadialGradient(lensX.value, lay.cy + 4 * S, 4 * S, lensX.value, lay.cy + 4 * S, 68 * S);
          gIcon.addColorStop(0, 'rgba(' + r8 + ',' + g8 + ',' + b8 + ',' + (dark ? 0.30 : 0.22) + ')');
          gIcon.addColorStop(1, 'rgba(' + r8 + ',' + g8 + ',' + b8 + ',0)');
          ctx.fillStyle = gIcon;
          ctx.fillRect(0, 0, bw, bh);

          const gSt = ctx.createRadialGradient(lay.cx, lay.statusY + 4 * S, 4 * S, lay.cx, lay.statusY + 4 * S, 76 * S);
          gSt.addColorStop(0, 'rgba(' + r8 + ',' + g8 + ',' + b8 + ',' + (dark ? 0.20 : 0.12) + ')');
          gSt.addColorStop(1, 'rgba(' + r8 + ',' + g8 + ',' + b8 + ',0)');
          ctx.fillStyle = gSt;
          ctx.fillRect(0, 0, bw, bh);
        });

        const stW = lay.statusW * (0.94 + 0.06 * sp);
        const stH = lay.statusH * (0.94 + 0.06 * sp);
        surface.render(
          [
            { x: lay.cx, y: lay.cy, w: lay.barW, h: lay.barH, r: lay.barH * 0.5 },
            { x: lensX.value, y: lay.cy, w: lw, h: lh, r: lh * 0.5, stretchX },
            { x: lay.cx, y: lay.statusY, w: stW, h: stH, r: stH * 0.5 },
          ],
          {
            time: elapsed,
            dark,
            refract,
            smoothK,
            bevelWidth: 0.032,
            dispersion: 0.0048,
            blurRadius: 2.2,
            tintAlpha: dark ? 0.16 : 0.36,
            accent: activeCol,
            glowColor: activeCol,
            glowStrength: dark ? 0.24 : 0.12,
          }
        );

        // Foreground crisp sliding glass lens, 4 SF-style glyphs & status pill label
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        // Crisp subtle outer glass rims for main bar & status capsule
        fgCtx.save();
        fgCtx.lineWidth = 1.15 * S;
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.18)' : 'rgba(15,23,42,0.085)';
        fgCtx.beginPath();
        fgCtx.roundRect(lay.cx - lay.barW * 0.5, lay.cy - lay.barH * 0.5, lay.barW, lay.barH, lay.barH * 0.5);
        fgCtx.stroke();
        fgCtx.beginPath();
        fgCtx.roundRect(lay.cx - stW * 0.5, lay.statusY - stH * 0.5, stW, stH, stH * 0.5);
        fgCtx.stroke();
        fgCtx.restore();

        // Subtle hover preview halo on hovered non-selected mode slot (never moves primary lens or status pill)
        if (hoveredIdx >= 0 && hoveredIdx !== activeIdx) {
          const hx = lay.startX + hoveredIdx * lay.slotW;
          const hW = 60 * S;
          const hH = lay.barH - 18 * S;
          fgCtx.save();
          fgCtx.beginPath();
          fgCtx.roundRect(hx - hW * 0.5, lay.cy - hH * 0.5, hW, hH, hH * 0.5);
          fgCtx.fillStyle = dark ? 'rgba(255,255,255,0.075)' : 'rgba(15,23,42,0.045)';
          fgCtx.fill();
          fgCtx.restore();
        }

        // Elevated sliding glass pill with crisp sculpted bevel
        const lDrawW = lw * stretchX;
        const lLeft = lensX.value - lDrawW * 0.5;
        const lTop = lay.cy - lh * 0.5;
        fgCtx.save();
        fgCtx.beginPath();
        fgCtx.roundRect(lLeft, lTop, lDrawW, lh, lh * 0.5);
        const lg = fgCtx.createLinearGradient(lensX.value, lTop, lensX.value, lTop + lh);
        if (dark) {
          lg.addColorStop(0, 'rgba(255,255,255,0.22)');
          lg.addColorStop(1, 'rgba(255,255,255,0.08)');
        } else {
          lg.addColorStop(0, 'rgba(255,255,255,0.98)');
          lg.addColorStop(0.58, 'rgba(246,249,254,0.85)');
          lg.addColorStop(1, 'rgba(234,240,250,0.92)');
        }
        fgCtx.fillStyle = lg;
        fgCtx.shadowColor = dark ? 'rgba(0,0,0,0.50)' : 'rgba(15,23,42,0.15)';
        fgCtx.shadowBlur = 13 * S;
        fgCtx.shadowOffsetY = 3.5 * S;
        fgCtx.fill();
        fgCtx.shadowColor = 'transparent';
        fgCtx.lineWidth = 1.2 * S;
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.34)' : 'rgba(15,23,42,0.12)';
        fgCtx.stroke();

        fgCtx.beginPath();
        fgCtx.roundRect(lLeft + 1.2 * S, lTop + 1.2 * S, lDrawW - 2.4 * S, lh - 2.4 * S, Math.max(2, lh * 0.5 - 1.2 * S));
        fgCtx.lineWidth = 1.35 * S;
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.26)' : 'rgba(255,255,255,0.98)';
        fgCtx.stroke();
        fgCtx.restore();

        // 4 Focus glyphs
        for (let i = 0; i < MODES.length; i++) {
          const ix = lay.startX + i * lay.slotW;
          const isAct = i === activeIdx;
          const isHov = i === hoveredIdx && !isAct;
          const col = isAct
            ? activeCol
            : (isHov ? (dark ? 'rgba(245,245,247,0.88)' : '#3a3a3c') : (dark ? 'rgba(245,245,247,0.62)' : '#6e6e73'));
          drawFocusGlyph(fgCtx, MODES[i].id, ix, lay.cy - (isHov ? 0.8 * S : 0), S, col, isAct, isHov);
        }

        // Bottom status pill content: dot + bold mode name + " · Focus On"
        fgCtx.save();
        fgCtx.translate(lay.cx, lay.statusY);
        fgCtx.scale(0.94 + 0.06 * sp, 0.94 + 0.06 * sp);
        const namePart = MODES[activeIdx].label;
        const suffixPart = ' · Focus On';
        fgCtx.font = '600 ' + (12.5 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        const w1 = fgCtx.measureText(namePart).width;
        fgCtx.font = '500 ' + (12.5 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        const w2 = fgCtx.measureText(suffixPart).width;
        const dotGap = 13 * S;
        const totalW = dotGap + w1 + w2;
        const sx0 = -totalW * 0.5;

        fgCtx.beginPath();
        fgCtx.arc(sx0 + 3.5 * S, 0, 3.6 * S, 0, Math.PI * 2);
        fgCtx.fillStyle = activeCol;
        fgCtx.fill();

        fgCtx.textAlign = 'left';
        fgCtx.textBaseline = 'middle';
        fgCtx.fillStyle = dark ? '#f5f5f7' : '#111111';
        fgCtx.font = '600 ' + (12.5 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        fgCtx.fillText(namePart, sx0 + dotGap, 0.5 * S);

        fgCtx.fillStyle = dark ? 'rgba(245,245,247,0.52)' : '#6e6e73';
        fgCtx.font = '500 ' + (12.5 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        fgCtx.fillText(suffixPart, sx0 + dotGap + w1, 0.5 * S);
        fgCtx.restore();

        fgCtx.restore();
      });
    `,
  },
];
