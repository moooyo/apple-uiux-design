import type { ComponentItem } from '../../engine/types';

export const APPLE_COMMS: ComponentItem[] = [
  // 1. Quick Share Sheet
  {
    slug: 'apple-glass-share-sheet',
    section: 'apple',
    group: 'apple-comms',
    titleZh: '苹果液态玻璃快捷分享栏',
    titleEn: 'Quick Share Sheet',
    summaryZh: 'WebGL2 多层 SDF 水平液态玻璃分享托盘与 4 枚 SF 风格矢量图标，悬停滑移与连续拖拽驱动高折射色散凸面透镜掠过，并联动弹出下方磨砂确认胶囊。',
    summaryEn: 'Multi-layer WebGL2 SDF horizontal glass tray with 4 crisp SF-grade action icons; hover-glide and continuous drag drive a chromatic-dispersive convex crystal lens synced with a floating frosted confirmation pill.',
    tags: ['液态玻璃', '苹果风', 'WebGL2', '光学透镜'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '主色调', labelEn: 'Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'refract', labelZh: '折射强度', labelEn: 'Refraction', type: 'range', defaultValue: 0.032, min: 0.014, max: 0.07, step: 0.002 },
      { key: 'smoothK', labelZh: '液态融合度', labelEn: 'Metaball Blend', type: 'range', defaultValue: 0.022, min: 0.004, max: 0.05, step: 0.002 },
    ],
    designNotes: {
      intentZh: '以多层 WebGL2 SDF 光学透镜重现 iOS 26 快捷分享栏的纯净通透、边缘色散折射与连续拖拽阻尼手感。',
      intentEn: 'Recreates the iOS 26 quick share sheet with multi-layer WebGL2 SDF edge refraction, vivid RGB chromatic dispersion, reactive colored aura, and continuous hover/drag lens physics.',
      useCasesZh: ['内容详情页悬浮分享条', '媒体预览快速分发工具栏'],
      useCasesEn: ['Floating share tray on media cards', 'Quick action dock for content previews'],
      engineeringZh: ['底层磨砂托盘与顶层凸面晶透透镜双 Slot 分离着色，真实折射底层矢量图标', '悬停滑移与指针拖拽连续追踪，弹簧速度驱动透镜水平拉伸与确认胶囊弹跳'],
      engineeringEn: ['Dual-slot WebGL2 optical stack refracts baked icons through a crystal convex lens', 'Supports hover-glide and continuous drag with velocity stretch and synced toast pop'],
    },
    html: '<canvas id="lg-share" class="lg-canvas"></canvas><canvas id="lg-share-fg" class="lg-fg"></canvas>',
    css: 'body { background: #ffffff; } .lg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; } .lg-fg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; pointer-events: none; }',
    js: `
      const canvas = document.getElementById('lg-share');
      const fgCanvas = document.getElementById('lg-share-fg');
      const fgCtx = fgCanvas.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(canvas);

      const ACTIONS = [
        { id: 'copy', label: 'Copy', toast: 'Link Copied', check: true, color: '#34c759' },
        { id: 'airdrop', label: 'AirDrop', toast: 'AirDrop Ready', check: false, color: '#007aff' },
        { id: 'messages', label: 'Messages', toast: 'Messages Sent', check: true, color: '#34c759' },
        { id: 'mail', label: 'Mail', toast: 'Mail Drafted', check: false, color: '#007aff' },
      ];

      let selected = 1;
      let hovered = -1;
      let dragging = false;
      let dragX = 0;
      let lastDisplayed = 1;

      const lensX = new FORMA.Spring(0, { stiffness: 320, damping: 24 });
      const lensScale = new FORMA.Spring(1, { stiffness: 380, damping: 20 });
      const toastPop = new FORMA.Spring(1, { stiffness: 320, damping: 20 });
      const glowR = new FORMA.Spring(0, { stiffness: 180, damping: 24 });
      const glowG = new FORMA.Spring(122 / 255, { stiffness: 180, damping: 24 });
      const glowB = new FORMA.Spring(1, { stiffness: 180, damping: 24 });

      function getLayout(w, h) {
        const S = Math.min(w / 560, h / 360);
        const trayW = 352 * S;
        const trayH = 76 * S;
        const cx = w * 0.5;
        const cy = h * 0.43;
        const padX = 12 * S;
        const slotW = (trayW - padX * 2) / ACTIONS.length;
        const startX = cx - trayW * 0.5 + padX + slotW * 0.5;
        const toastW = 172 * S;
        const toastH = 38 * S;
        const toastY = cy + trayH * 0.5 + 42 * S;
        return { S, trayW, trayH, cx, cy, padX, slotW, startX, toastW, toastH, toastY };
      }

      function isInCapsule(px, py, cx, cy, w, h) {
        const halfStraight = Math.max(0, (w - h) * 0.5);
        const dx = Math.max(0, Math.abs(px - cx) - halfStraight);
        return Math.hypot(dx, py - cy) <= h * 0.5;
      }

      function xToSlot(px, lay) {
        return FORMA.clamp(Math.floor((px - (lay.cx - lay.trayW * 0.5 + lay.padX)) / lay.slotW), 0, ACTIONS.length - 1);
      }

      function drawShareIcon(ctx, id, x, y, S, color, active, dark) {
        ctx.save();
        ctx.translate(x, y);
        const sc = (active ? 1.06 : 0.96) * S;
        ctx.scale(sc, sc);
        ctx.strokeStyle = color;
        ctx.fillStyle = color;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        if (id === 'copy') {
          ctx.rotate(-Math.PI * 0.25);
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.roundRect(-10.5, -4.0, 12.0, 8.0, 4.0);
          ctx.stroke();
          ctx.beginPath();
          ctx.roundRect(-1.5, -4.0, 12.0, 8.0, 4.0);
          ctx.stroke();
        } else if (id === 'airdrop') {
          ctx.lineWidth = 1.85;
          for (let r = 1; r <= 3; r++) {
            ctx.beginPath();
            ctx.arc(0, 1.2, 2.8 + r * 2.8, Math.PI * 0.78, Math.PI * 2.22);
            ctx.stroke();
          }
          ctx.beginPath();
          ctx.moveTo(0, 1.2);
          ctx.lineTo(-4.3, 9.4);
          ctx.lineTo(4.3, 9.4);
          ctx.closePath();
          ctx.fill();
        } else if (id === 'messages') {
          ctx.beginPath();
          ctx.ellipse(0, -1.2, 10.6, 8.2, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.beginPath();
          ctx.moveTo(-3.6, 5.6);
          ctx.quadraticCurveTo(-7.6, 8.8, -10.2, 9.4);
          ctx.quadraticCurveTo(-6.4, 5.6, -6.4, 3.2);
          ctx.closePath();
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.roundRect(-10.8, -7.6, 21.6, 15.2, 3.0);
          ctx.fill();
          ctx.strokeStyle = dark ? '#18181d' : '#ffffff';
          ctx.lineWidth = 1.85;
          ctx.beginPath();
          ctx.moveTo(-9.4, -6.2);
          ctx.lineTo(0, 1.4);
          ctx.lineTo(9.4, -6.2);
          ctx.stroke();
        }
        ctx.restore();
      }

      function triggerChange(idx) {
        if (idx !== lastDisplayed) {
          lastDisplayed = idx;
          lensScale.impulse(1.4);
          toastPop.snap(0.84);
          toastPop.set(1);
        }
      }

      FORMA.onUpdate(({ reason }) => {
        if (reason === 'reset') {
          selected = 1;
          hovered = -1;
          dragging = false;
          lastDisplayed = 1;
        }
      });

      canvas.addEventListener('pointermove', (e) => {
        const rect = canvas.getBoundingClientRect();
        const px = e.clientX - rect.left;
        const py = e.clientY - rect.top;
        const lay = getLayout(rect.width, rect.height);
        if (dragging) {
          const minX = lay.startX - 8 * lay.S;
          const maxX = lay.startX + (ACTIONS.length - 1) * lay.slotW + 8 * lay.S;
          dragX = FORMA.clamp(px, minX, maxX);
          const idx = xToSlot(px, lay);
          selected = idx;
          hovered = idx;
          triggerChange(idx);
          return;
        }
        if (isInCapsule(px, py, lay.cx, lay.cy, lay.trayW, lay.trayH)) {
          const idx = xToSlot(px, lay);
          hovered = idx;
          triggerChange(idx);
        } else {
          if (hovered !== -1) {
            hovered = -1;
            triggerChange(selected);
          }
        }
      });

      canvas.addEventListener('pointerleave', () => {
        if (!dragging) {
          hovered = -1;
          triggerChange(selected);
        }
      });

      canvas.addEventListener('pointerdown', (e) => {
        const rect = canvas.getBoundingClientRect();
        const px = e.clientX - rect.left;
        const py = e.clientY - rect.top;
        const lay = getLayout(rect.width, rect.height);
        const inTray = isInCapsule(px, py, lay.cx, lay.cy, lay.trayW, lay.trayH);
        const inToast = isInCapsule(px, py, lay.cx, lay.toastY, lay.toastW, lay.toastH);
        if (!inTray && !inToast) return;
        if (inTray) {
          canvas.setPointerCapture(e.pointerId);
          dragging = true;
          const minX = lay.startX - 8 * lay.S;
          const maxX = lay.startX + (ACTIONS.length - 1) * lay.slotW + 8 * lay.S;
          dragX = FORMA.clamp(px, minX, maxX);
          const idx = xToSlot(px, lay);
          selected = idx;
          hovered = idx;
          triggerChange(idx);
          lensScale.impulse(1.6);
        } else {
          selected = (selected + 1) % ACTIONS.length;
          hovered = -1;
          triggerChange(selected);
          lensScale.impulse(1.5);
        }
      });

      window.addEventListener('pointerup', () => {
        if (!dragging) return;
        dragging = false;
        lensScale.impulse(0.9);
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
        document.body.style.background = dark ? '#050507' : '#ffffff';
        const accent = String(FORMA.params.accent || '#007aff');
        const refractMul = Number(FORMA.params.refract ?? 0.032) / 0.032;
        const lay = getLayout(w, h);
        const S = lay.S;

        const activeIdx = dragging ? selected : (hovered >= 0 ? hovered : selected);
        const activeAction = ACTIONS[activeIdx];
        const activeCol = activeIdx === 1 ? accent : activeAction.color;

        const targetX = dragging ? dragX : (lay.startX + activeIdx * lay.slotW);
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

        const cRgb = FORMA.hexToRgbNorm(activeCol);
        glowR.set(cRgb[0]); glowG.set(cRgb[1]); glowB.set(cRgb[2]);
        const gr = Math.round(FORMA.clamp(glowR.step(dt), 0, 1) * 255);
        const gg = Math.round(FORMA.clamp(glowG.step(dt), 0, 1) * 255);
        const gb = Math.round(FORMA.clamp(glowB.step(dt), 0, 1) * 255);

        const speedRatio = Math.min(0.30, Math.abs(lensX.velocity) * 0.00046 / Math.max(S, 0.5));
        const moveFactor = FORMA.clamp(speedRatio * 4.5 + (dragging ? 0.55 : 0), 0, 1);
        const stretchX = 1 + speedRatio;
        const stretchY = 1 / Math.sqrt(1 + speedRatio * 0.65);
        const lw = (lay.slotW - 2 * S) * FORMA.clamp(lensScale.value, 0.94, 1.12);
        const lh = (lay.trayH - 8 * S);
        const tp = FORMA.clamp(toastPop.value, 0.78, 1.06);
        const tw = lay.toastW * (0.94 + 0.06 * tp);
        const th = lay.toastH * (0.94 + 0.06 * tp);

        // Bake stage + localized colored aura + all 4 share icons so the convex WebGL2 crystal lens optically refracts & RGB-disperses them
        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#ffffff';
          ctx.fillRect(0, 0, bw, bh);

          // Soft ambient bloom behind active lens & toast
          const gLens = ctx.createRadialGradient(lensX.value, lay.cy + 6 * S, 6 * S, lensX.value, lay.cy + 6 * S, 86 * S);
          gLens.addColorStop(0, 'rgba(' + gr + ',' + gg + ',' + gb + ',' + (dark ? 0.30 : 0.22) + ')');
          gLens.addColorStop(0.55, 'rgba(' + gr + ',' + gg + ',' + gb + ',' + (dark ? 0.11 : 0.07) + ')');
          gLens.addColorStop(1, 'rgba(' + gr + ',' + gg + ',' + gb + ',0)');
          ctx.fillStyle = gLens;
          ctx.fillRect(0, 0, bw, bh);

          const gToast = ctx.createRadialGradient(lay.cx, lay.toastY + 4 * S, 4 * S, lay.cx, lay.toastY + 4 * S, 78 * S);
          gToast.addColorStop(0, 'rgba(' + gr + ',' + gg + ',' + gb + ',' + (dark ? 0.22 : 0.15) + ')');
          gToast.addColorStop(1, 'rgba(' + gr + ',' + gg + ',' + gb + ',0)');
          ctx.fillStyle = gToast;
          ctx.fillRect(0, 0, bw, bh);

          // Draw all 4 action icons & labels into background so slot 0 lens refracts & magnifies them natively
          for (let i = 0; i < ACTIONS.length; i++) {
            const ax = lay.startX + i * lay.slotW;
            const dist = Math.abs(ax - lensX.value);
            const isAct = i === activeIdx || dist < lay.slotW * 0.42;
            const col = i === activeIdx
              ? activeCol
              : (dark ? 'rgba(245,245,247,0.68)' : '#525257');
            drawShareIcon(ctx, ACTIONS[i].id, ax, lay.cy - 9.5 * S, S, col, isAct, dark);

            ctx.fillStyle = i === activeIdx
              ? (dark ? '#ffffff' : activeCol)
              : (dark ? 'rgba(245,245,247,0.56)' : '#6e6e73');
            ctx.font = (i === activeIdx ? '600 ' : '500 ') + (10.5 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(ACTIONS[i].label, ax, lay.cy + 17.5 * S);
          }
        });

        surface.renderLayers(
          [
            // Slot 0: Topmost crystal convex magnifying lens (razor-sharp interior at rest, vivid Snell bending & RGB prism in motion)
            {
              x: lensX.value,
              y: lay.cy,
              w: lw,
              h: lh,
              r: lh * 0.5,
              sx: stretchX,
              sy: stretchY,
              refract: (8 + moveFactor * 18) * refractMul,
              dispersion: 0.14 + moveFactor * 0.24,
              frost: 0.0,
              bevel: (10 + moveFactor * 10) * S,
              tintAlpha: dark ? 0.10 : 0.10,
              rimOutline: 0.34,
              shadowScale: 0.85,
              convexMag: 0.015 + moveFactor * 0.14,
              glowColor: activeCol,
              glowStrength: dark ? 0.55 : 0.42,
              sheenOffset: Math.sin(elapsed * 0.85) * 38 * S,
              sheenAlpha: 0.22,
            },
            // Slot 1: Main horizontal crystal tray (zero frost in center so icons stay razor sharp, rich rim refraction)
            {
              x: lay.cx,
              y: lay.cy,
              w: lay.trayW,
              h: lay.trayH,
              r: lay.trayH * 0.5,
              refract: 11 * refractMul,
              dispersion: 0.09,
              frost: 0.0,
              bevel: 13 * S,
              tintAlpha: dark ? 0.16 : 0.14,
              rimOutline: 0.36,
              shadowScale: 1.0,
            },
            // Slot 2: Lower frosted confirmation toast pill
            {
              x: lay.cx,
              y: lay.toastY,
              w: tw,
              h: th,
              r: th * 0.5,
              refract: 12 * refractMul,
              dispersion: 0.10,
              frost: 2.2,
              bevel: 14 * S,
              tintAlpha: dark ? 0.22 : 0.56,
              rimOutline: 0.34,
              shadowScale: 0.9,
              glowColor: activeCol,
              glowStrength: dark ? 0.40 : 0.32,
            },
          ],
          { dark, shadowMul: 1.0, shadowY: 10 * S }
        );

        // Foreground: crisp confirmation toast badge & text only (tray icons live inside WebGL optical stack!)
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        fgCtx.save();
        fgCtx.translate(lay.cx, lay.toastY);
        fgCtx.scale(0.94 + 0.06 * tp, 0.94 + 0.06 * tp);
        fgCtx.font = '600 ' + (12 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        const textW = fgCtx.measureText(activeAction.toast).width;
        const badgeSize = activeAction.check ? 15.5 * S : 7 * S;
        const gap = 7.5 * S;
        const totalW = badgeSize + gap + textW;
        const startBx = -totalW * 0.5;

        if (activeAction.check) {
          const bx = startBx + 7.8 * S;
          fgCtx.beginPath();
          fgCtx.arc(bx, 0, 7.8 * S, 0, Math.PI * 2);
          fgCtx.fillStyle = activeCol;
          fgCtx.fill();
          fgCtx.strokeStyle = '#ffffff';
          fgCtx.lineWidth = 1.85 * S;
          fgCtx.lineCap = 'round';
          fgCtx.lineJoin = 'round';
          fgCtx.beginPath();
          fgCtx.moveTo(bx - 3.3 * S, 0.3 * S);
          fgCtx.lineTo(bx - 0.9 * S, 2.7 * S);
          fgCtx.lineTo(bx + 3.6 * S, -2.5 * S);
          fgCtx.stroke();
        } else {
          fgCtx.beginPath();
          fgCtx.arc(startBx + 3.5 * S, 0, 3.4 * S, 0, Math.PI * 2);
          fgCtx.fillStyle = activeCol;
          fgCtx.fill();
        }

        fgCtx.fillStyle = activeAction.check
          ? (dark ? '#4ade80' : '#166534')
          : (dark ? '#f5f5f7' : '#1c1c1e');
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
    summaryZh: '纯净液态玻璃胶囊左嵌虹彩流体等离子晶球，点击在 Listening / Thinking / Ready 三态间流转，右侧五段虹彩声波柱与就绪绿点阵列实时响应。',
    summaryEn: 'Crystal Liquid Glass capsule housing an optically refracted iridescent plasma orb cycling across Listening, Thinking, and Ready states with a 5-bar chromatic voice cadence meter and green ready dots.',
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
      intentZh: '以多轨流体等离子光丝与多层 WebGL2 SDF 光学晶球呈现 Apple Intelligence 的声场呼吸与虹彩聚焦。',
      intentEn: 'Pairs multi-orbit chromatic plasma ribbons refracted through a circular WebGL2 crystal lens for Apple Intelligence voice presence.',
      useCasesZh: ['系统级 AI 语音助手入口', '智能摘要与上下文思考浮层胶囊'],
      useCasesEn: ['System-wide AI assistant capsule', 'Smart summary and context synthesis overlay pill'],
      engineeringZh: ['底层磨砂胶囊与左侧凸面晶球双 Slot 光学叠加，真实折射色散等离子环', 'Listening / Thinking 五色声波与 Ready 绿色五点阵列平滑形变'],
      engineeringEn: ['Layered WebGL2 crystal orb refracts swirling plasma ribbons with chromatic rim dispersion', 'Smoothly morphs between 5-bar chromatic voice equalizer and 5 green Ready dots'],
    },
    html: '<canvas id="lg-ai-orb" class="lg-canvas"></canvas><canvas id="lg-ai-orb-fg" class="lg-fg"></canvas>',
    css: 'body { background: #ffffff; } .lg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; } .lg-fg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; pointer-events: none; }',
    js: `
      const canvas = document.getElementById('lg-ai-orb');
      const fgCanvas = document.getElementById('lg-ai-orb-fg');
      const fgCtx = fgCanvas.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(canvas);

      const STATES = [
        { title: 'Listening...', sub: 'Voice input active', dot: '#007aff', glow: '#3b82f6', ready: false },
        { title: 'Thinking...', sub: 'Synthesizing context', dot: '#8b5cf6', glow: '#8b5cf6', ready: false },
        { title: 'Ready', sub: 'Response prepared', dot: '#34c759', glow: '#6366f1', ready: true },
      ];
      const BAR_COLORS = ['#007aff', '#5856d6', '#af52de', '#ff2d55', '#ff9500'];

      let stateIdx = 0;
      let ripple = 0;
      let ptrX = 0;
      let ptrY = 0;
      let ptrIn = false;

      const pulseSpring = new FORMA.Spring(0, { stiffness: 240, damping: 15 });
      const textFade = new FORMA.Spring(1, { stiffness: 260, damping: 24 });
      const readyMorph = new FORMA.Spring(0, { stiffness: 260, damping: 22 });

      function nextState() {
        stateIdx = (stateIdx + 1) % STATES.length;
        pulseSpring.impulse(5.5);
        ripple = 1.0;
        textFade.snap(0.25);
        textFade.set(1);
      }

      FORMA.onUpdate(({ reason }) => {
        if (reason === 'reset') {
          stateIdx = 0;
          ripple = 0;
          readyMorph.snap(0);
        }
      });

      canvas.addEventListener('pointermove', (e) => {
        const r = canvas.getBoundingClientRect();
        ptrX = e.clientX - r.left;
        ptrY = e.clientY - r.top;
        ptrIn = true;
      });
      canvas.addEventListener('pointerleave', () => { ptrIn = false; });

      canvas.addEventListener('pointerdown', () => {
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
        document.body.style.background = dark ? '#050507' : '#ffffff';
        const accent = String(FORMA.params.accent || '#8b5cf6');
        const refractMul = Number(FORMA.params.refract ?? 0.036) / 0.036;
        const customTitle = String(FORMA.params.promptText || '');

        pulseSpring.set(0);
        pulseSpring.step(dt);
        textFade.set(1);
        textFade.step(dt);
        readyMorph.set(STATES[stateIdx].ready ? 1 : 0);
        const rm = FORMA.clamp(readyMorph.step(dt), 0, 1);
        ripple = Math.max(0, ripple - dt * 1.3);

        const S = Math.min(w / 560, h / 360);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const breathe = Math.sin(elapsed * 2.6) * 0.5 + 0.5;
        const energy = FORMA.clamp(0.32 + breathe * 0.22 + Math.abs(pulseSpring.value) * 0.8 + (ptrIn ? 0.14 : 0), 0, 1.4);

        const pillW = (340 + pulseSpring.value * 4.5) * S;
        const pillH = (72 + Math.abs(pulseSpring.value) * 1.8) * S;
        const orbX = cx - pillW * 0.5 + 37 * S;
        const orbY = cy;
        const orbR = (23.5 + breathe * 1.1 + Math.max(0, pulseSpring.value) * 1.8) * S;
        const st = STATES[stateIdx];

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#ffffff';
          ctx.fillRect(0, 0, bw, bh);

          // Lush multi-chromatic Apple Intelligence halo radiating behind the left orb end
          const gBlue = ctx.createRadialGradient(orbX - 10 * S, orbY - 12 * S, 4 * S, orbX - 4 * S, orbY - 6 * S, 78 * S);
          gBlue.addColorStop(0, dark ? 'rgba(0,145,255,0.48)' : 'rgba(0,145,255,0.34)');
          gBlue.addColorStop(0.5, dark ? 'rgba(99,102,241,0.22)' : 'rgba(99,102,241,0.14)');
          gBlue.addColorStop(1, 'rgba(99,102,241,0)');
          ctx.fillStyle = gBlue;
          ctx.fillRect(0, 0, bw, bh);

          const gMag = ctx.createRadialGradient(orbX + 10 * S, orbY + 12 * S, 3 * S, orbX + 12 * S, orbY + 12 * S, 68 * S);
          gMag.addColorStop(0, dark ? 'rgba(236,72,153,0.38)' : 'rgba(236,72,153,0.24)');
          gMag.addColorStop(0.52, dark ? 'rgba(251,146,60,0.18)' : 'rgba(251,146,60,0.12)');
          gMag.addColorStop(1, 'rgba(251,146,60,0)');
          ctx.fillStyle = gMag;
          ctx.fillRect(0, 0, bw, bh);

          if (ripple > 0.01) {
            ctx.save();
            ctx.beginPath();
            ctx.arc(orbX, orbY, orbR + (1 - ripple) * 48 * S, 0, Math.PI * 2);
            ctx.strokeStyle = st.dot;
            ctx.globalAlpha = ripple * 0.30;
            ctx.lineWidth = 2 * S;
            ctx.stroke();
            ctx.restore();
          }

          // Bake luminous fluid plasma core + ribbons into background so the circular WebGL2 crystal orb lens refracts & RGB-disperses them!
          ctx.save();
          ctx.beginPath();
          ctx.arc(orbX, orbY, orbR * 1.18, 0, Math.PI * 2);
          ctx.clip();

          const coreBg = ctx.createRadialGradient(orbX - 3 * S, orbY - 4 * S, 2 * S, orbX, orbY, orbR * 1.15);
          coreBg.addColorStop(0, '#3b82f6');
          coreBg.addColorStop(0.42, '#2563eb');
          coreBg.addColorStop(0.78, '#3730a3');
          coreBg.addColorStop(1, '#1e1b4b');
          ctx.fillStyle = coreBg;
          ctx.fillRect(orbX - orbR * 1.2, orbY - orbR * 1.2, orbR * 2.4, orbR * 2.4);

          const speedMul = stateIdx === 1 ? 1.55 : (stateIdx === 2 ? 0.65 : 1.0);
          const lobes = [
            { col: 'rgba(56,189,248,0.88)', ang: elapsed * 1.8 * speedMul, dist: 9 * S, r: 15 * S },
            { col: 'rgba(244,114,182,0.86)', ang: -elapsed * 1.4 * speedMul + 2.0, dist: 9.5 * S, r: 14.5 * S },
            { col: 'rgba(251,146,60,0.85)', ang: elapsed * 1.2 * speedMul + 4.1, dist: 10 * S, r: 13.5 * S },
            { col: 'rgba(168,85,247,0.80)', ang: -elapsed * 2.0 * speedMul + 0.8, dist: 7 * S, r: 12.5 * S },
          ];
          ctx.globalCompositeOperation = 'screen';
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

          const ribbons = [
            { rot: elapsed * 1.35 * speedMul, rx: orbR * 0.86, ry: orbR * 0.42, col: 'rgba(186,230,253,0.98)', lw: 2.6 * S },
            { rot: -elapsed * 1.1 * speedMul + 1.05, rx: orbR * 0.82, ry: orbR * 0.46, col: 'rgba(249,168,212,0.96)', lw: 2.4 * S },
            { rot: elapsed * 0.85 * speedMul + 2.15, rx: orbR * 0.76, ry: orbR * 0.36, col: 'rgba(253,186,116,0.94)', lw: 2.2 * S },
          ];
          for (let i = 0; i < ribbons.length; i++) {
            const rb = ribbons[i];
            ctx.save();
            ctx.translate(orbX, orbY);
            ctx.rotate(rb.rot);
            ctx.beginPath();
            ctx.ellipse(0, 0, rb.rx, rb.ry, 0, 0, Math.PI * 2);
            ctx.strokeStyle = rb.col;
            ctx.lineWidth = rb.lw;
            ctx.stroke();
            ctx.restore();
          }
          ctx.restore();
        });

        surface.renderLayers(
          [
            // Slot 0: Crystal convex magnifying orb lens refracting the swirling plasma ribbons
            {
              x: orbX,
              y: orbY,
              r: orbR + 2.5 * S,
              circle: true,
              refract: 14 * refractMul,
              dispersion: 0.32,
              frost: 0.0,
              bevel: 11 * S,
              tintAlpha: 0.02,
              rimOutline: 0.28,
              shadowScale: 0.65,
              convexMag: 0.08,
              glowColor: st.glow,
              glowStrength: 0.52,
              sheenOffset: Math.sin(elapsed * 1.1) * 18 * S,
              sheenAlpha: 0.26,
            },
            // Slot 1: Main frosted Apple Intelligence capsule
            {
              x: cx,
              y: cy,
              w: pillW,
              h: pillH,
              r: pillH * 0.5,
              refract: 13 * refractMul,
              dispersion: 0.12,
              frost: 2.0,
              bevel: 16 * S,
              tintAlpha: dark ? 0.22 : 0.62,
              rimOutline: 0.34,
              shadowScale: 1.0,
              lightX: ptrX,
              lightY: ptrY,
              lightR: 60 * S,
              lightAlpha: ptrIn ? 0.45 : 0.0,
            },
          ],
          { dark, shadowMul: 1.0, shadowY: 11 * S }
        );

        // Foreground: crisp orb specular catchlight + typography + 5-bar chromatic voice meter / 5 green Ready dots
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        // Delicate chromatic glass ring & specular catchlight over the crystal orb
        fgCtx.save();
        const spec = fgCtx.createRadialGradient(orbX - orbR * 0.36, orbY - orbR * 0.38, 0.8 * S, orbX - orbR * 0.28, orbY - orbR * 0.30, orbR * 0.46);
        spec.addColorStop(0, 'rgba(255,255,255,0.92)');
        spec.addColorStop(0.48, 'rgba(255,255,255,0.20)');
        spec.addColorStop(1, 'rgba(255,255,255,0)');
        fgCtx.fillStyle = spec;
        fgCtx.beginPath();
        fgCtx.arc(orbX, orbY, orbR, 0, Math.PI * 2);
        fgCtx.fill();
        fgCtx.restore();

        // Text stack
        const tx = orbX + orbR + 18 * S;
        const tf = FORMA.clamp(textFade.value, 0, 1);
        fgCtx.save();
        fgCtx.globalAlpha = tf;
        const titleStr = stateIdx === 0 && customTitle && customTitle !== 'Listening...' ? customTitle : st.title;
        fgCtx.fillStyle = dark ? '#f5f5f7' : '#111111';
        fgCtx.font = '600 ' + (14.5 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
        fgCtx.textAlign = 'left';
        fgCtx.textBaseline = 'middle';
        fgCtx.fillText(titleStr.slice(0, 20), tx, cy - 7.5 * S);

        fgCtx.beginPath();
        fgCtx.arc(tx + 3.0 * S, cy + 9.5 * S, 2.5 * S, 0, Math.PI * 2);
        fgCtx.fillStyle = st.dot;
        fgCtx.fill();

        fgCtx.fillStyle = dark ? 'rgba(245,245,247,0.58)' : '#86868b';
        fgCtx.font = '500 ' + (10.5 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        fgCtx.fillText(st.sub, tx + 9.5 * S, cy + 9.5 * S);
        fgCtx.restore();

        // Right indicator: 5-bar rainbow cadence smoothly morphing into 5 crisp green Ready dots
        const barsRight = cx + pillW * 0.5 - 22 * S;
        const barStep = 6.2 * S;
        const barsStart = barsRight - 4 * barStep;
        const barSpeed = stateIdx === 1 ? 6.2 : 7.8;
        const greenRgb = FORMA.hexToRgbNorm('#34c759');
        for (let b = 0; b < 5; b++) {
          const wave = Math.sin(elapsed * barSpeed + b * 1.15) * 0.5 + 0.5;
          const secondary = Math.cos(elapsed * (barSpeed * 0.58) - b * 0.8) * 0.5 + 0.5;
          const centerWeight = 1.0 - Math.abs(b - 2) * 0.18;
          const activeH = (7.5 + (wave * 0.65 + secondary * 0.35) * (15 + energy * 9) * centerWeight) * S;
          const dotH = 4.0 * S;
          const bhBar = FORMA.lerp(activeH, dotH, rm);
          const bwBar = FORMA.lerp(3.4, 4.0, rm) * S;

          const bRgb = FORMA.hexToRgbNorm(BAR_COLORS[b]);
          const cr = Math.round(FORMA.lerp(bRgb[0], greenRgb[0], rm) * 255);
          const cg = Math.round(FORMA.lerp(bRgb[1], greenRgb[1], rm) * 255);
          const cb = Math.round(FORMA.lerp(bRgb[2], greenRgb[2], rm) * 255);
          fgCtx.fillStyle = 'rgb(' + cr + ',' + cg + ',' + cb + ')';
          fgCtx.beginPath();
          fgCtx.roundRect(barsStart + b * barStep - bwBar * 0.5, cy - bhBar * 0.5, bwBar, bhBar, bwBar * 0.5);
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
    summaryZh: '悬浮磨砂来电胶囊两侧配猩红挂断与苹果绿接听晶球按钮，绿侧伴随脉冲声波环与红绿双色环境光晕；点击接听平滑收束为左侧绿标、等宽计时与 7 柱实时通话声波。',
    summaryEn: 'Floating crystal call pill with gemstone crimson Decline and Apple-green Accept glass orb buttons, dual-tone ambient halos, and pulsing sonar rings that smoothly collapse into a connected timer pill with a 7-bar live waveform.',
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
      intentZh: '将来电双侧对称宝石玻璃操作按钮与收束通话计时态融于一枚纯净液态玻璃胶囊。',
      intentEn: 'Unifies symmetrical Decline/Accept gemstone glass orbs and a compact connected call timer inside one morphing Liquid Glass pill.',
      useCasesZh: ['桌面/移动顶部悬浮来电条', 'VoIP 与协作语音通话胶囊'],
      useCasesEn: ['Floating top incoming call banner', 'VoIP and team voice call pill'],
      engineeringZh: ['红绿宝石玻璃按钮独立 WebGL2 Slot 着色并释放红绿双极环境光晕', '点击接听平滑收束胶囊宽度，左侧切换为绿标通话图标并呈现 7 柱绿色实时声波'],
      engineeringEn: ['Independent crimson/emerald gemstone glass WebGL2 slots with dual ambient bleed', 'Accepting collapses the pill cleanly with a left green badge, left-aligned timer, and 7-bar live audio wave'],
    },
    html: '<canvas id="lg-call" class="lg-canvas"></canvas><canvas id="lg-call-fg" class="lg-fg"></canvas>',
    css: 'body { background: #efeff4; } .lg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; } .lg-fg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; pointer-events: none; }',
    js: `
      const canvas = document.getElementById('lg-call');
      const fgCanvas = document.getElementById('lg-call-fg');
      const fgCtx = fgCanvas.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(canvas);

      let inCall = false;
      let callSec = 12;
      let hoverBtn = 0; // -1 = decline, 1 = accept, 0 = none
      const morph = new FORMA.Spring(0, { stiffness: 250, damping: 23 });
      const bump = new FORMA.Spring(0, { stiffness: 260, damping: 16 });
      const hoverDecline = new FORMA.Spring(0, { stiffness: 320, damping: 22 });
      const hoverAccept = new FORMA.Spring(0, { stiffness: 320, damping: 22 });

      function getLayout(w, h, m) {
        const S = Math.min(w / 560, h / 360);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const pillW = FORMA.lerp(336, 286, m) * S;
        const pillH = FORMA.lerp(68, 62, m) * S;
        const btnR = FORMA.lerp(22, 19.5, m) * S;
        const leftX = cx - pillW * 0.5 + FORMA.lerp(34, 31, m) * S;
        const rightX = cx + pillW * 0.5 - 34 * S;
        const greenX = FORMA.lerp(rightX, leftX, m);
        return { S, cx, cy, pillW, pillH, btnR, leftX, rightX, greenX };
      }

      function drawHandset(ctx, x, y, S, rot) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rot);
        ctx.scale(S, S);
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.moveTo(-9.6, 1.4);
        ctx.bezierCurveTo(-10.2, -3.4, -4.8, -5.8, 0, -5.8);
        ctx.bezierCurveTo(4.8, -5.8, 10.2, -3.4, 9.6, 1.4);
        ctx.bezierCurveTo(9.3, 3.3, 7.5, 4.0, 5.7, 3.3);
        ctx.lineTo(3.8, 2.5);
        ctx.bezierCurveTo(2.9, 2.2, 2.7, 0.9, 2.5, 0.2);
        ctx.bezierCurveTo(1.1, -0.35, -1.1, -0.35, -2.5, 0.2);
        ctx.bezierCurveTo(-2.7, 0.9, -2.9, 2.2, -3.8, 2.5);
        ctx.lineTo(-5.7, 3.3);
        ctx.bezierCurveTo(-7.5, 4.0, -9.3, 3.3, -9.6, 1.4);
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
          callSec = 12;
          hoverBtn = 0;
          morph.snap(0);
        }
      });

      canvas.addEventListener('pointermove', (e) => {
        const rect = canvas.getBoundingClientRect();
        const px = e.clientX - rect.left;
        const py = e.clientY - rect.top;
        const lay = getLayout(rect.width, rect.height, morph.value);
        if (!inCall) {
          if (Math.hypot(px - lay.leftX, py - lay.cy) <= lay.btnR * 1.45) hoverBtn = -1;
          else if (Math.hypot(px - lay.rightX, py - lay.cy) <= lay.btnR * 1.45) hoverBtn = 1;
          else hoverBtn = 0;
        } else {
          hoverBtn = Math.hypot(px - lay.leftX, py - lay.cy) <= lay.btnR * 1.45 ? 1 : 0;
        }
      });
      canvas.addEventListener('pointerleave', () => { hoverBtn = 0; });

      canvas.addEventListener('pointerdown', (e) => {
        const rect = canvas.getBoundingClientRect();
        const px = e.clientX - rect.left;
        const py = e.clientY - rect.top;
        const lay = getLayout(rect.width, rect.height, morph.value);
        if (!inCall) {
          if (Math.hypot(px - lay.leftX, py - lay.cy) < lay.btnR * 1.45) {
            bump.impulse(-6.5);
          } else {
            inCall = true;
            callSec = 12;
            bump.impulse(4.5);
          }
        } else {
          inCall = false;
          callSec = 12;
          bump.impulse(-4.5);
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
        document.body.style.background = dark ? '#050507' : '#efeff4';
        const accent = String(FORMA.params.accent || '#34c759');
        const refractMul = Number(FORMA.params.refract ?? 0.032) / 0.032;
        const caller = String(FORMA.params.caller || 'Maya Lin');

        if (inCall) callSec += dt;
        morph.set(inCall ? 1 : 0);
        const m = FORMA.clamp(morph.step(dt), 0, 1);
        bump.set(0);
        const bVal = bump.step(dt);
        hoverDecline.set(hoverBtn === -1 ? 1 : 0);
        hoverAccept.set(hoverBtn === 1 ? 1 : 0);
        const hd = hoverDecline.step(dt);
        const ha = hoverAccept.step(dt);

        const lay = getLayout(w, h, m);
        const S = lay.S;
        const ox = bVal * S;
        const ringPulse = (1 - m) * (Math.sin(elapsed * 5.0) * 0.5 + 0.5);
        const redR = lay.btnR * (1 + hd * 0.07);
        const greenR = lay.btnR * (1 + ha * 0.07) + ringPulse * 1.4 * S;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#efeff4';
          ctx.fillRect(0, 0, bw, bh);

          // Left crimson ambient halo when incoming
          if (1 - m > 0.02) {
            const gRed = ctx.createRadialGradient(lay.leftX + ox, lay.cy + 3 * S, 4 * S, lay.leftX + ox, lay.cy + 3 * S, (76 + hd * 10) * S);
            gRed.addColorStop(0, 'rgba(255,56,60,' + ((dark ? 0.36 : 0.24) * (1 - m)) + ')');
            gRed.addColorStop(0.55, 'rgba(255,56,60,' + ((dark ? 0.14 : 0.09) * (1 - m)) + ')');
            gRed.addColorStop(1, 'rgba(255,56,60,0)');
            ctx.fillStyle = gRed;
            ctx.fillRect(0, 0, bw, bh);
          }

          // Emerald ambient halo following the green orb (right while incoming, left when connected)
          const rgbG = FORMA.hexToRgbNorm(accent);
          const gR8 = Math.round(rgbG[0] * 255);
          const gG8 = Math.round(rgbG[1] * 255);
          const gB8 = Math.round(rgbG[2] * 255);
          const gGreen = ctx.createRadialGradient(lay.greenX + ox, lay.cy + 3 * S, 4 * S, lay.greenX + ox, lay.cy + 3 * S, (82 + ringPulse * 12 + ha * 10) * S);
          gGreen.addColorStop(0, 'rgba(' + gR8 + ',' + gG8 + ',' + gB8 + ',' + (dark ? 0.38 : 0.26) + ')');
          gGreen.addColorStop(0.55, 'rgba(' + gR8 + ',' + gG8 + ',' + gB8 + ',' + (dark ? 0.14 : 0.10) + ')');
          gGreen.addColorStop(1, 'rgba(' + gR8 + ',' + gG8 + ',' + gB8 + ',0)');
          ctx.fillStyle = gGreen;
          ctx.fillRect(0, 0, bw, bh);

          // Concentric sonar pulse rings around right Accept button while ringing
          if (1 - m > 0.04) {
            for (let k = 0; k < 2; k++) {
              const p = (elapsed * 0.68 + k * 0.5) % 1;
              const rr = lay.btnR + (5 + p * 34) * S;
              ctx.save();
              ctx.beginPath();
              ctx.arc(lay.rightX + ox, lay.cy, rr, 0, Math.PI * 2);
              ctx.strokeStyle = accent;
              ctx.globalAlpha = (1 - p) * (1 - m) * 0.48;
              ctx.lineWidth = 2.2 * S;
              ctx.stroke();
              ctx.restore();
            }
          }
        });

        // Layered WebGL2 gemstone glass slots on top of frosted pill body
        const slots = [
          // Slot 0: Emerald Accept / Active Call gemstone glass orb
          {
            x: lay.greenX + ox,
            y: lay.cy,
            r: greenR,
            circle: true,
            refract: 14 * refractMul,
            dispersion: 0.14,
            frost: 0.3,
            bevel: 11 * S,
            tintColor: accent,
            tintMix: 1.0,
            tintAlpha: 0.88,
            rimOutline: 0.18,
            shadowScale: 0.82,
            glowColor: accent,
            glowStrength: 0.82 + ha * 0.22,
          },
          // Slot 1: Crimson Decline gemstone glass orb (smoothly fades out when connected)
          {
            x: lay.leftX + ox,
            y: lay.cy,
            r: redR * Math.max(0.1, 1 - m * 0.65),
            circle: true,
            opacity: FORMA.clamp(1 - m * 1.4, 0, 1),
            refract: 14 * refractMul,
            dispersion: 0.14,
            frost: 0.3,
            bevel: 11 * S,
            tintColor: '#ff383c',
            tintMix: 1.0,
            tintAlpha: 0.88,
            rimOutline: 0.18,
            shadowScale: 0.82,
            glowColor: '#ff383c',
            glowStrength: (0.76 + hd * 0.22) * (1 - m),
          },
          // Slot 2: Main frosted Liquid Glass call capsule
          {
            x: lay.cx + ox,
            y: lay.cy,
            w: lay.pillW,
            h: lay.pillH,
            r: lay.pillH * 0.5,
            refract: 14 * refractMul,
            dispersion: 0.12,
            frost: 2.2,
            bevel: 18 * S,
            tintAlpha: dark ? 0.22 : 0.60,
            rimOutline: 0.34,
            shadowScale: 1.05,
          },
        ];

        surface.renderLayers(slots, { dark, shadowMul: 1.0, shadowY: 11 * S });

        // Foreground: crisp white handset glyphs, caller identity, connected timer & 7-bar live waveform
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        // Decline white handset
        if (1 - m > 0.04) {
          fgCtx.save();
          fgCtx.globalAlpha = FORMA.clamp(1 - m * 1.4, 0, 1);
          drawHandset(fgCtx, lay.leftX + ox, lay.cy + 0.8 * S, S * (0.90 + hd * 0.06), 0);
          fgCtx.restore();
        }

        // Accept / Connected white handset
        const wiggle = (1 - m) * Math.sin(elapsed * 14) * 0.13 * ringPulse;
        drawHandset(fgCtx, lay.greenX + ox, lay.cy - 0.3 * S, S * (0.90 + ha * 0.06), -2.35 + wiggle);

        // Incoming state centered caller identity
        const initials = caller.split(' ').map((p) => p[0] || '').join('').slice(0, 2).toUpperCase() || 'ML';
        if (1 - m > 0.02) {
          fgCtx.save();
          fgCtx.globalAlpha = FORMA.clamp(1 - m * 1.6, 0, 1);
          fgCtx.textAlign = 'center';
          fgCtx.textBaseline = 'middle';
          fgCtx.fillStyle = dark ? '#f5f5f7' : '#111111';
          fgCtx.font = '600 ' + (14 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
          fgCtx.fillText(initials + ' · ' + caller.slice(0, 14), lay.cx + ox, lay.cy - 7.5 * S);

          const subText = 'Incoming Call';
          fgCtx.font = '500 ' + (10.5 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          const subW = fgCtx.measureText(subText).width;
          const dotX = lay.cx + ox - subW * 0.5 - 6.5 * S;
          fgCtx.beginPath();
          fgCtx.arc(dotX, lay.cy + 9.5 * S, (2.6 + ringPulse * 0.7) * S, 0, Math.PI * 2);
          fgCtx.fillStyle = accent;
          fgCtx.fill();

          fgCtx.fillStyle = dark ? 'rgba(245,245,247,0.58)' : '#86868b';
          fgCtx.fillText(subText, lay.cx + ox + 3.5 * S, lay.cy + 9.5 * S);
          fgCtx.restore();
        }

        // Connected state: left-aligned timer + "· Connected" + caller name + 7-bar live green waveform
        if (m > 0.12) {
          fgCtx.save();
          fgCtx.globalAlpha = FORMA.smoothstep(0.12, 0.88, m);
          const tx = lay.leftX + lay.btnR + 13 * S + ox;
          fgCtx.textAlign = 'left';
          fgCtx.textBaseline = 'middle';

          const timeStr = formatTime(callSec);
          fgCtx.fillStyle = dark ? '#f5f5f7' : '#111111';
          fgCtx.font = '700 ' + (13 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", monospace';
          fgCtx.fillText(timeStr, tx, lay.cy - 7 * S);
          const twStr = fgCtx.measureText(timeStr).width;

          fgCtx.fillStyle = accent;
          fgCtx.font = '600 ' + (11.5 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          fgCtx.fillText(' · Connected', tx + twStr, lay.cy - 7 * S);

          fgCtx.fillStyle = dark ? 'rgba(245,245,247,0.58)' : '#86868b';
          fgCtx.font = '500 ' + (10.5 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          fgCtx.fillText(caller.slice(0, 14), tx, lay.cy + 9.5 * S);

          // 7-bar live emerald waveform on the right
          const wfRight = lay.cx + lay.pillW * 0.5 - 22 * S + ox;
          for (let i = 0; i < 7; i++) {
            const env = 1.0 - Math.abs(i - 3) * 0.18;
            const amp = Math.sin(elapsed * 8.6 + i * 1.1) * 0.5 + 0.5;
            const bhBar = (4.5 + amp * 13.5 * env) * S;
            fgCtx.fillStyle = accent;
            fgCtx.beginPath();
            fgCtx.roundRect(wfRight - (6 - i) * 5.0 * S, lay.cy - bhBar * 0.5, 2.5 * S, bhBar, 1.25 * S);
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
    summaryZh: '上下双层悬浮液态玻璃翻译卡片，中央悬浮晶透苹果蓝麦克风宝石球并向两侧辐射声纹刻度，点击实时切换德 / 法 / 西多国译文。',
    summaryEn: 'Dual stacked floating Liquid Glass translation cards bridged by a luminous Apple-blue gemstone microphone orb flanked by reactive soundwave ticks cycling German, French, and Spanish translations.',
    tags: ['液态玻璃', '苹果风', 'WebGL2'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '语种强调色', labelEn: 'Accent', type: 'color', defaultValue: '#007aff' },
      { key: 'refract', labelZh: '玻璃折射率', labelEn: 'Refraction', type: 'range', defaultValue: 0.032, min: 0.015, max: 0.07, step: 0.002 },
      { key: 'autoCycle', labelZh: '自动循环语种', labelEn: 'Auto Cycle', type: 'toggle', defaultValue: false },
    ],
    designNotes: {
      intentZh: '以双卡分离结构与中央悬浮蓝宝石玻璃麦克风晶球演绎 iOS 实时口译的轻盈对话流。',
      intentEn: 'Expresses iOS live conversation translation via dual frosted glass cards bridged by a central Apple-blue gemstone microphone orb.',
      useCasesZh: ['跨语种即时对话翻译卡', '旅行与会议双语字幕浮层'],
      useCasesEn: ['Live conversation translator card', 'Travel and meeting bilingual subtitle overlay'],
      engineeringZh: ['顶层蓝宝石麦克风晶球与双层磨砂翻译卡三 Slot 独立 WebGL2 光学渲染', '点击切换语种瞬间触发中缝双侧 6 柱声纹波形跃动与平滑衰减'],
      engineeringEn: ['Three-slot WebGL2 optical stack pairing two frosted cards with a sky-blue gemstone mic orb', 'Clicking swaps target language and excites bilateral 6-tick seam waveform bars'],
    },
    html: '<canvas id="lg-translate" class="lg-canvas"></canvas><canvas id="lg-translate-fg" class="lg-fg"></canvas>',
    css: 'body { background: #ffffff; } .lg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; } .lg-fg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; pointer-events: none; }',
    js: `
      const canvas = document.getElementById('lg-translate');
      const fgCanvas = document.getElementById('lg-translate-fg');
      const fgCtx = fgCanvas.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(canvas);

      const TARGETS = [
        { code: 'DE', lang: 'German', text: 'Hallo, bereit?' },
        { code: 'FR', lang: 'French', text: 'Bonjour, prêt?' },
        { code: 'ES', lang: 'Spanish', text: 'Hola, listo?' },
      ];

      let targetIdx = 0;
      let lastAuto = 0;
      let waveBoost = 0.0;
      const micPulse = new FORMA.Spring(1, { stiffness: 280, damping: 16 });
      const swapReveal = new FORMA.Spring(1, { stiffness: 260, damping: 24 });

      function triggerNext() {
        targetIdx = (targetIdx + 1) % TARGETS.length;
        waveBoost = 1.0;
        micPulse.impulse(3.6);
        swapReveal.snap(0.0);
        swapReveal.set(1);
      }

      FORMA.onUpdate(({ reason }) => {
        if (reason === 'reset') {
          targetIdx = 0;
          lastAuto = 0;
          waveBoost = 0.0;
        }
      });

      canvas.addEventListener('pointerdown', () => {
        triggerNext();
      });

      function drawSpeaker(ctx, x, y, S, col) {
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(S, S);
        ctx.fillStyle = col;
        ctx.strokeStyle = col;
        ctx.lineWidth = 1.5;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(-5.5, -2.2);
        ctx.lineTo(-2.2, -2.2);
        ctx.lineTo(1.6, -5.4);
        ctx.lineTo(1.6, 5.4);
        ctx.lineTo(-2.2, 2.2);
        ctx.lineTo(-5.5, 2.2);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.arc(2.2, 0, 3.3, -0.32 * Math.PI, 0.32 * Math.PI);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(2.2, 0, 5.8, -0.34 * Math.PI, 0.34 * Math.PI);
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
        document.body.style.background = dark ? '#050507' : '#ffffff';
        const accent = String(FORMA.params.accent || '#007aff');
        const refractMul = Number(FORMA.params.refract ?? 0.032) / 0.032;
        const autoCycle = FORMA.params.autoCycle === true;

        if (autoCycle && elapsed - lastAuto > 2.2) {
          lastAuto = elapsed;
          triggerNext();
        }

        waveBoost = Math.max(0.0, waveBoost - dt * 0.55);
        micPulse.set(1);
        const mp = FORMA.clamp(micPulse.step(dt), 0.9, 1.18);
        swapReveal.set(1);
        const rev = FORMA.clamp(swapReveal.step(dt), 0, 1);

        const S = Math.min(w / 560, h / 360);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const cardW = 342 * S;
        const cardH = 78 * S;
        const gapY = 10 * S;
        const topCy = cy - (cardH + gapY) * 0.5;
        const botCy = cy + (cardH + gapY) * 0.5;
        const micR = 21 * S * mp;
        const dst = TARGETS[targetIdx];

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#ffffff';
          ctx.fillRect(0, 0, bw, bh);

          // Tight airy azure ambient halo concentrated behind central mic orb so cards stay snow-white
          const rgbA = FORMA.hexToRgbNorm(accent);
          const r8 = Math.round(rgbA[0] * 255);
          const g8 = Math.round(rgbA[1] * 255);
          const b8 = Math.round(rgbA[2] * 255);
          const ag = ctx.createRadialGradient(cx, cy + 4 * S, 4 * S, cx, cy + 4 * S, (70 + waveBoost * 16) * S);
          ag.addColorStop(0, 'rgba(' + r8 + ',' + g8 + ',' + b8 + ',' + ((dark ? 0.34 : 0.20) + waveBoost * 0.12) + ')');
          ag.addColorStop(0.55, 'rgba(' + r8 + ',' + g8 + ',' + b8 + ',' + (dark ? 0.10 : 0.06) + ')');
          ag.addColorStop(1, 'rgba(' + r8 + ',' + g8 + ',' + b8 + ',0)');
          ctx.fillStyle = ag;
          ctx.fillRect(0, 0, bw, bh);
        });

        surface.renderLayers(
          [
            // Slot 0: Translucent Apple-blue gemstone Microphone Orb
            {
              x: cx,
              y: cy,
              r: micR,
              circle: true,
              refract: 16 * refractMul,
              dispersion: 0.18,
              frost: 0.2,
              bevel: 12 * S,
              tintColor: '#1e90ff',
              tintMix: 0.96,
              tintAlpha: 0.84,
              rimOutline: 0.22,
              shadowScale: 0.85,
              glowColor: accent,
              glowStrength: 0.72 + waveBoost * 0.30,
            },
            // Slot 1: Top snow-white frosted English card
            {
              x: cx,
              y: topCy,
              w: cardW,
              h: cardH,
              r: 22 * S,
              refract: 12 * refractMul,
              dispersion: 0.10,
              frost: 2.2,
              bevel: 16 * S,
              tintAlpha: dark ? 0.22 : 0.72,
              rimOutline: 0.34,
              shadowScale: 0.95,
            },
            // Slot 2: Bottom snow-white frosted target-language card
            {
              x: cx,
              y: botCy,
              w: cardW,
              h: cardH,
              r: 22 * S,
              refract: 12 * refractMul,
              dispersion: 0.10,
              frost: 2.2,
              bevel: 16 * S,
              tintAlpha: dark ? 0.22 : 0.72,
              rimOutline: 0.34,
              shadowScale: 0.95,
              glowColor: accent,
              glowStrength: 0.12 + waveBoost * 0.18,
            },
          ],
          { dark, shadowMul: 1.0, shadowY: 12 * S }
        );

        // Foreground: crisp language tags, typography, speakers, seam waveform ticks & white mic glyph
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        const padLeft = cx - cardW * 0.5 + 20 * S;
        const padRight = cx + cardW * 0.5 - 20 * S;

        // Top Card: EN English
        fgCtx.beginPath();
        fgCtx.roundRect(padLeft, topCy - 21 * S, 22 * S, 13.5 * S, 4.5 * S);
        fgCtx.fillStyle = dark ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.06)';
        fgCtx.fill();

        fgCtx.fillStyle = dark ? 'rgba(245,245,247,0.72)' : '#6e6e73';
        fgCtx.font = '700 ' + (8.8 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        fgCtx.textAlign = 'center';
        fgCtx.textBaseline = 'middle';
        fgCtx.fillText('EN', padLeft + 11 * S, topCy - 14.0 * S);

        fgCtx.textAlign = 'left';
        fgCtx.font = '500 ' + (10 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        fgCtx.fillText('English', padLeft + 28 * S, topCy - 14.0 * S);

        fgCtx.fillStyle = dark ? '#f5f5f7' : '#111111';
        fgCtx.font = '600 ' + (16 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
        fgCtx.fillText('Hello, ready?', padLeft, topCy + 9.5 * S);

        drawSpeaker(fgCtx, padRight, topCy - 12 * S, S * 0.85, dark ? 'rgba(245,245,247,0.52)' : '#86868b');

        // Bottom Card: Active target language
        fgCtx.save();
        fgCtx.globalAlpha = 0.25 + 0.75 * rev;
        const slideY = (1 - rev) * 5 * S;

        fgCtx.beginPath();
        fgCtx.roundRect(padLeft, botCy - 21 * S, 22 * S, 13.5 * S, 4.5 * S);
        fgCtx.fillStyle = dark ? 'rgba(0,145,255,0.20)' : 'rgba(0,122,255,0.11)';
        fgCtx.fill();

        fgCtx.fillStyle = accent;
        fgCtx.font = '700 ' + (8.8 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        fgCtx.textAlign = 'center';
        fgCtx.fillText(dst.code, padLeft + 11 * S, botCy - 14.0 * S);

        fgCtx.textAlign = 'left';
        fgCtx.font = '500 ' + (10 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        fgCtx.fillText(dst.lang, padLeft + 28 * S, botCy - 14.0 * S);

        fgCtx.fillStyle = accent;
        fgCtx.font = '600 ' + (16 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
        fgCtx.fillText(dst.text, padLeft, botCy + 9.5 * S + slideY);

        drawSpeaker(fgCtx, padRight, botCy - 12 * S, S * 0.85, accent);
        fgCtx.restore();

        // Seam flanking soundwave ticks (delicate dots at rest, crisp live bars during translation swap)
        for (let side = -1; side <= 1; side += 2) {
          for (let k = 0; k < 6; k++) {
            const tx = cx + side * (micR + (10 + k * 6.0) * S);
            const env = 1 - k * 0.13;
            const wave = Math.sin(elapsed * 9.5 - k * 0.75) * 0.5 + 0.5;
            const th = (2.4 + wave * 12.5 * waveBoost * env) * S;
            fgCtx.fillStyle = waveBoost > 0.1 ? '#1e3a5f' : accent;
            fgCtx.globalAlpha = (0.34 + 0.58 * waveBoost) * env;
            fgCtx.beginPath();
            fgCtx.roundRect(tx - 1.2 * S, cy - th * 0.5, 2.4 * S, th, 1.2 * S);
            fgCtx.fill();
          }
        }
        fgCtx.globalAlpha = 1;

        // Crisp white microphone glyph inside central gemstone orb
        fgCtx.save();
        fgCtx.translate(cx, cy);
        fgCtx.scale(S * 0.88 * mp, S * 0.88 * mp);
        fgCtx.fillStyle = '#ffffff';
        fgCtx.strokeStyle = '#ffffff';
        fgCtx.lineWidth = 1.9;
        fgCtx.lineCap = 'round';
        fgCtx.beginPath();
        fgCtx.roundRect(-3.6, -8.4, 7.2, 10.8, 3.6);
        fgCtx.fill();
        fgCtx.beginPath();
        fgCtx.arc(0, 0.8, 6.8, 0.12 * Math.PI, 0.88 * Math.PI);
        fgCtx.stroke();
        fgCtx.beginPath();
        fgCtx.moveTo(0, 7.6);
        fgCtx.lineTo(0, 10.8);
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
    summaryZh: '雕塑感液态玻璃聊天气泡与双液滴尾迹，内嵌三枚高光蓝宝石微球按相位起伏；点击气泡无缝液态变形为苹果蓝宝石玻璃已发送消息「On my way!」。',
    summaryEn: 'Sculptural floating Liquid Glass typing bubble with dual tail droplets and three glossy sapphire spheres bobbing in phase; clicking morphs smoothly into a luminous Apple-blue gemstone message pill ("On my way!").',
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
      intentZh: '以居中雕塑级液态玻璃气泡、三枚 3D 蓝宝石晶球与点击发送变形体验诠释经典 iMessage 输入态。',
      intentEn: 'Distills the iconic iMessage typing indicator into a sculptural Liquid Glass bubble that morphs on click into a vibrant Apple-blue sent message capsule.',
      useCasesZh: ['即时通讯对话流输入态与发送态变形', 'AI 对话思考与生成回复胶囊'],
      useCasesEn: ['Messaging stream typing-to-sent morph', 'AI assistant thinking-to-reply capsule'],
      engineeringZh: ['多层 WebGL2 SDF 气泡主体与液滴尾迹随弹簧进度无缝收拢并染蓝', '三枚 3D 玻璃微球支持指针磁吸，点击平滑淡出并揭示「On my way!」'],
      engineeringEn: ['Multi-slot WebGL2 glass bubble retracts tail droplets and shifts from frosted crystal to Apple-blue gemstone on click', '3D sapphire spheres respond to pointer pull and crossfade cleanly into sent text'],
    },
    html: '<canvas id="lg-typing" class="lg-canvas"></canvas><canvas id="lg-typing-fg" class="lg-fg"></canvas>',
    css: 'body { background: #efeff4; } .lg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; } .lg-fg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; pointer-events: none; }',
    js: `
      const canvas = document.getElementById('lg-typing');
      const fgCanvas = document.getElementById('lg-typing-fg');
      const fgCtx = fgCanvas.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(canvas);

      let sent = false;
      let ptrX = 0;
      let ptrY = 0;
      let ptrIn = false;
      const bounce = new FORMA.Spring(0, { stiffness: 250, damping: 14 });
      const sentMorph = new FORMA.Spring(0, { stiffness: 220, damping: 22 });

      FORMA.onUpdate(({ reason }) => {
        if (reason === 'reset') {
          sent = false;
          sentMorph.snap(0);
        }
      });

      canvas.addEventListener('pointermove', (e) => {
        const r = canvas.getBoundingClientRect();
        ptrX = e.clientX - r.left;
        ptrY = e.clientY - r.top;
        ptrIn = true;
      });
      canvas.addEventListener('pointerleave', () => { ptrIn = false; });
      canvas.addEventListener('pointerdown', () => {
        sent = !sent;
        bounce.impulse(sent ? 8 : -6);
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
        document.body.style.background = dark ? '#050507' : '#efeff4';
        const accent = String(FORMA.params.accent || '#007aff');
        const refractMul = Number(FORMA.params.refract ?? 0.036) / 0.036;

        bounce.set(0);
        const bVal = bounce.step(dt);
        sentMorph.set(sent ? 1 : 0);
        const m = FORMA.clamp(sentMorph.step(dt), 0, 1);

        const S = Math.min(w / 560, h / 360);
        const cx = w * 0.5 + (1 - m) * 5 * S;
        const cy = h * 0.5;
        const bubW = FORMA.lerp(136, 186, m) * S;
        const bubH = FORMA.lerp(62, 54, m) * S;

        const tailVis = FORMA.clamp(1 - m * 1.45, 0, 1);
        const tail1X = FORMA.lerp(cx - bubW * 0.5 + 10 * S, cx - bubW * 0.25, m);
        const tail1Y = FORMA.lerp(cy + bubH * 0.5 - 3 * S, cy, m);
        const tail1R = 13.5 * S * tailVis;

        const tailBob = Math.sin(elapsed * 3.2 - 1.4) * 1.5 * S;
        const tail2X = FORMA.lerp(cx - bubW * 0.5 - 11 * S, cx - bubW * 0.3, m);
        const tail2Y = FORMA.lerp(cy + bubH * 0.5 + 13 * S + tailBob, cy, m);
        const tail2R = 7.4 * S * tailVis;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#efeff4';
          ctx.fillRect(0, 0, bw, bh);

          // Soft ambient blue bloom that intensifies when morphed to sent Apple-blue pill
          const rgbA = FORMA.hexToRgbNorm(accent);
          const r8 = Math.round(rgbA[0] * 255);
          const g8 = Math.round(rgbA[1] * 255);
          const b8 = Math.round(rgbA[2] * 255);
          const glowRad = FORMA.lerp(82, 124, m) * S;
          const ag = ctx.createRadialGradient(cx, cy + 4 * S, 6 * S, cx, cy + 4 * S, glowRad);
          ag.addColorStop(0, 'rgba(' + r8 + ',' + g8 + ',' + b8 + ',' + FORMA.lerp(dark ? 0.14 : 0.08, dark ? 0.42 : 0.28, m) + ')');
          ag.addColorStop(0.55, 'rgba(' + r8 + ',' + g8 + ',' + b8 + ',' + FORMA.lerp(0.03, dark ? 0.16 : 0.10, m) + ')');
          ag.addColorStop(1, 'rgba(' + r8 + ',' + g8 + ',' + b8 + ',0)');
          ctx.fillStyle = ag;
          ctx.fillRect(0, 0, bw, bh);
        });

        const slots = [
          // Slot 0: Main sculptural bubble morphing smoothly from frosted crystal to Apple-blue gemstone glass
          {
            x: cx,
            y: cy,
            w: bubW,
            h: bubH,
            r: bubH * 0.5,
            refract: 16 * refractMul,
            dispersion: FORMA.lerp(0.14, 0.18, m),
            frost: FORMA.lerp(2.2, 0.45, m),
            bevel: 18 * S,
            tintColor: accent,
            tintMix: m,
            tintAlpha: FORMA.lerp(dark ? 0.22 : 0.68, 0.88, m),
            rimOutline: FORMA.lerp(0.34, 0.24, m),
            shadowScale: 1.05,
            glowColor: accent,
            glowStrength: FORMA.lerp(0.10, 0.90, m),
          },
        ];

        if (tailVis > 0.03) {
          slots.push(
            {
              x: tail1X,
              y: tail1Y,
              r: Math.max(1, tail1R),
              circle: true,
              opacity: tailVis,
              refract: 14 * refractMul,
              dispersion: 0.12,
              frost: 1.8,
              bevel: 10 * S,
              tintAlpha: dark ? 0.22 : 0.68,
              rimOutline: 0.32,
              shadowScale: 0.85,
            },
            {
              x: tail2X,
              y: tail2Y,
              r: Math.max(1, tail2R),
              circle: true,
              opacity: tailVis,
              refract: 12 * refractMul,
              dispersion: 0.10,
              frost: 1.5,
              bevel: 8 * S,
              tintAlpha: dark ? 0.22 : 0.68,
              rimOutline: 0.32,
              shadowScale: 0.72,
            }
          );
        }

        surface.renderLayers(slots, { dark, shadowMul: 1.05, shadowY: 11 * S });

        // Foreground: 3 glossy 3D sapphire spheres crossfading smoothly into crisp white "On my way!"
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        if (1 - m > 0.04) {
          fgCtx.save();
          fgCtx.globalAlpha = FORMA.clamp(1 - m * 1.45, 0, 1);
          for (let i = 0; i < 3; i++) {
            const baseX = cx + (i - 1) * 26 * S;
            const phase = elapsed * 4.6 - i * 0.85;
            const wave = Math.sin(phase);
            let dx = baseX;
            let dy = cy + wave * 5.8 * S - bVal * (i === 1 ? 0.8 : 0.45) * S;

            if (ptrIn) {
              const ox = ptrX - dx;
              const oy = ptrY - dy;
              const dist = Math.hypot(ox, oy) + 1;
              const pull = Math.min(7 * S, (160 * S) / dist);
              dx += (ox / dist) * pull * 0.42;
              dy += (oy / dist) * pull * 0.42;
            }

            const r = (8.6 + wave * 0.85) * S * (1 - m * 0.35);

            // Soft grounded shadow inside the glass bubble
            const shadowScale = 1 - wave * 0.14;
            fgCtx.beginPath();
            fgCtx.ellipse(dx, cy + 13.5 * S, r * 0.80 * shadowScale, r * 0.26 * shadowScale, 0, 0, Math.PI * 2);
            fgCtx.fillStyle = dark ? 'rgba(0,0,0,0.42)' : 'rgba(29,78,216,0.16)';
            fgCtx.fill();

            // 3D glossy sapphire sphere
            const sg = fgCtx.createRadialGradient(dx - r * 0.32, dy - r * 0.35, r * 0.08, dx, dy, r * 1.06);
            sg.addColorStop(0, '#93c5fd');
            sg.addColorStop(0.32, '#2563eb');
            sg.addColorStop(0.78, accent);
            sg.addColorStop(1, '#1e3a8a');

            fgCtx.beginPath();
            fgCtx.arc(dx, dy, r, 0, Math.PI * 2);
            fgCtx.fillStyle = sg;
            fgCtx.fill();

            // Crisp top-left specular catchlight
            fgCtx.beginPath();
            fgCtx.ellipse(dx - r * 0.32, dy - r * 0.34, r * 0.28, r * 0.19, -0.55, 0, Math.PI * 2);
            fgCtx.fillStyle = 'rgba(255,255,255,0.90)';
            fgCtx.fill();
          }
          fgCtx.restore();
        }

        // Sent state crisp white "On my way!" message
        if (m > 0.18) {
          const textAlpha = FORMA.smoothstep(0.18, 0.88, m);
          fgCtx.save();
          fgCtx.globalAlpha = textAlpha;
          fgCtx.translate(cx, cy);
          const ts = 0.86 + 0.14 * textAlpha;
          fgCtx.scale(ts, ts);
          fgCtx.fillStyle = '#ffffff';
          fgCtx.font = '600 ' + (15 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          fgCtx.textAlign = 'center';
          fgCtx.textBaseline = 'middle';
          fgCtx.fillText('On my way!', 0, 0.5 * S);
          fgCtx.restore();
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
    summaryZh: '居中悬浮圆形液态玻璃目标头像环绕同心雷达波纹，蓝色文件徽章沿轨道液态融合吸附后触发径向蓝色进度环，投送完成绽放苹果绿雷达波与绿色完成对勾。',
    summaryEn: 'Centered floating Liquid Glass recipient avatar encircled by concentric radar rings; a glowing blue photo badge liquid-docks via SDF fusion, sweeps a crisp blue radial progress arc, and resolves into a vivid Apple-green Sent checkmark state.',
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
      intentZh: '以极简居中同心雷达、文件液态吸附融合、径向蓝光进度环与绿色完成态对勾完整还原 AirDrop 投送仪式。',
      intentEn: 'Captures the complete AirDrop ritual with concentric radar rings, SDF liquid photo-badge docking, radial blue transfer arc, and green checkmark Sent confirmation.',
      useCasesZh: ['近场文件投送面板', '多设备协同接收确认弹窗'],
      useCasesEn: ['Nearby file transfer sheet', 'Multi-device handoff confirmation modal'],
      engineeringZh: ['居中圆盘与底部文件徽章通过单 Pass WebGL2 smooth-min SDF 液态融合', '四阶段状态机（Orbit -> Liquid Dock -> Sending % -> Sent Checkmark）丝滑循环'],
      engineeringEn: ['Recipient disc and docking file badge fuse organically via WebGL2 smooth-min SDF', 'Four-phase choreography (Orbit -> Dock -> Sending % -> Green Sent Checkmark) with click control'],
    },
    html: '<canvas id="lg-airdrop" class="lg-canvas"></canvas><canvas id="lg-airdrop-fg" class="lg-fg"></canvas>',
    css: 'body { background: #ffffff; } .lg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; } .lg-fg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; pointer-events: none; }',
    js: `
      const canvas = document.getElementById('lg-airdrop');
      const fgCanvas = document.getElementById('lg-airdrop-fg');
      const fgCtx = fgCanvas.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(canvas);

      let cycleT = 0.25;
      const discPop = new FORMA.Spring(1, { stiffness: 300, damping: 18 });
      const sentSpring = new FORMA.Spring(0, { stiffness: 280, damping: 20 });

      FORMA.onUpdate(({ reason }) => {
        if (reason === 'reset') {
          cycleT = 0.25;
          sentSpring.snap(0);
        }
      });

      canvas.addEventListener('pointerdown', () => {
        if (cycleT < 1.9) cycleT = 2.05;
        else if (cycleT < 4.5) cycleT = 4.6;
        else cycleT = 0.1;
        discPop.impulse(3.0);
      });

      function drawPhotoIcon(ctx, x, y, S) {
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(S, S);
        ctx.strokeStyle = '#ffffff';
        ctx.fillStyle = '#ffffff';
        ctx.lineWidth = 1.45;
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.roundRect(-7.0, -5.6, 14, 11.2, 2.2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(-3.0, -2.0, 1.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(-5.4, 4.2);
        ctx.lineTo(-1.1, 0.2);
        ctx.lineTo(1.5, 2.4);
        ctx.lineTo(3.8, -0.4);
        ctx.lineTo(5.8, 4.2);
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
        document.body.style.background = dark ? '#050507' : '#ffffff';
        const accent = String(FORMA.params.accent || '#007aff');
        const refract = Number(FORMA.params.refract ?? 0.032);
        const speed = Number(FORMA.params.orbitSpeed ?? 1.0);

        cycleT = (cycleT + dt * speed) % 6.2;
        discPop.set(1);
        const dp = FORMA.clamp(discPop.step(dt), 0.92, 1.14);

        const S = Math.min(w / 560, h / 360);
        const cx = w * 0.5;
        const cy = h * 0.42;
        const discR = 44 * S * dp;

        // 4 phases: 0..1.85 approach & liquid SDF dock | 1.85..2.20 settle | 2.20..4.55 sending 0->100% | 4.55..6.20 Sent green checkmark
        let badgeVisible = 0;
        let badgeX = cx;
        let badgeY = cy + 66 * S;
        let progress = 0;
        let isSent = false;

        if (cycleT < 1.85) {
          const p = cycleT / 1.85;
          const dock = FORMA.smoothstep(0.42, 1.0, p);
          const orbitAngle = Math.PI * 0.5 + Math.sin(p * Math.PI * 1.4) * 0.20 * (1 - dock);
          const orbitR = FORMA.lerp(66 * S, 16 * S, dock);
          badgeX = cx + Math.cos(orbitAngle) * orbitR;
          badgeY = cy + Math.sin(orbitAngle) * orbitR;
          badgeVisible = 1 - FORMA.smoothstep(0.84, 1.0, p);
        } else if (cycleT < 2.20) {
          progress = 0;
        } else if (cycleT < 4.55) {
          progress = FORMA.smoothstep(0, 1, (cycleT - 2.20) / 2.35);
        } else {
          progress = 1;
          isSent = true;
        }

        sentSpring.set(isSent ? 1 : 0);
        const sv = FORMA.clamp(sentSpring.step(dt), 0, 1);

        const blueRgb = FORMA.hexToRgbNorm(accent);
        const greenRgb = FORMA.hexToRgbNorm('#34c759');
        const rr8 = Math.round(FORMA.lerp(blueRgb[0], greenRgb[0], sv) * 255);
        const rg8 = Math.round(FORMA.lerp(blueRgb[1], greenRgb[1], sv) * 255);
        const rb8 = Math.round(FORMA.lerp(blueRgb[2], greenRgb[2], sv) * 255);
        const ringColor = sv > 0.5 ? '#34c759' : accent;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#ffffff';
          ctx.fillRect(0, 0, bw, bh);

          // Concentric soft radar rings (shifting smoothly from Apple blue to Apple green on Sent)
          const rings = [64, 88, 112];
          for (let i = 0; i < rings.length; i++) {
            const rr = rings[i] * S;
            ctx.beginPath();
            ctx.arc(cx, cy, rr, 0, Math.PI * 2);
            ctx.strokeStyle = 'rgba(' + rr8 + ',' + rg8 + ',' + rb8 + ',' + ((dark ? 0.24 : 0.20) - i * 0.05) + ')';
            ctx.lineWidth = 1.45 * S;
            ctx.stroke();

            ctx.fillStyle = 'rgba(' + rr8 + ',' + rg8 + ',' + rb8 + ',' + (dark ? 0.032 : 0.028) + ')';
            ctx.fill();
          }

          // Expanding soft radar wave pulse
          const pulseP = (elapsed * 0.52) % 1;
          const pulseR = (48 + pulseP * 82) * S;
          ctx.beginPath();
          ctx.arc(cx, cy, pulseR, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(' + rr8 + ',' + rg8 + ',' + rb8 + ',' + ((1 - pulseP) * 0.26) + ')';
          ctx.lineWidth = 1.8 * S;
          ctx.stroke();

          // Soft ambient glow behind docking badge or progress ring
          if (badgeVisible > 0.05) {
            const gb = ctx.createRadialGradient(badgeX, badgeY, 2 * S, badgeX, badgeY, 44 * S);
            gb.addColorStop(0, 'rgba(' + rr8 + ',' + rg8 + ',' + rb8 + ',' + (0.38 * badgeVisible) + ')');
            gb.addColorStop(1, 'rgba(' + rr8 + ',' + rg8 + ',' + rb8 + ',0)');
            ctx.fillStyle = gb;
            ctx.fillRect(0, 0, bw, bh);
          }
        });

        // Use smooth-min SDF surface.render so the docking badge organically liquid-fuses into the central disc
        const lenses = [{ x: cx, y: cy, r: discR, circle: true }];
        if (badgeVisible > 0.06) {
          lenses.push({ x: badgeX, y: badgeY, r: (16 * badgeVisible + 3.5) * S, circle: true });
        }

        surface.render(lenses, {
          time: elapsed,
          dark,
          refract,
          smoothK: 0.038,
          bevelWidth: 0.032,
          dispersion: 0.0052,
          blurRadius: 2.2,
          tintAlpha: dark ? 0.16 : 0.36,
          accent: ringColor,
          glowColor: ringColor,
          glowStrength: 0.24 + progress * 0.14 + sv * 0.12,
        });

        // Foreground: progress ring, AK <-> Green Checkmark disc content, docking blue photo badge & labels
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        // Subtle base track ring around disc
        const arcR = discR + 4.5 * S;
        fgCtx.beginPath();
        fgCtx.arc(cx, cy, arcR, 0, Math.PI * 2);
        fgCtx.strokeStyle = 'rgba(' + rr8 + ',' + rg8 + ',' + rb8 + ',' + (dark ? 0.14 : 0.12) + ')';
        fgCtx.lineWidth = 3.8 * S;
        fgCtx.stroke();

        // Active radial progress arc
        if (progress > 0.005) {
          fgCtx.beginPath();
          fgCtx.arc(cx, cy, arcR, -Math.PI * 0.5, -Math.PI * 0.5 + Math.PI * 2 * progress);
          fgCtx.strokeStyle = 'rgb(' + rr8 + ',' + rg8 + ',' + rb8 + ')';
          fgCtx.lineWidth = 4.2 * S;
          fgCtx.lineCap = 'round';
          fgCtx.stroke();
        }

        // Recipient initials "AK" (fades out cleanly as Sent green checkmark pops in)
        if (1 - sv > 0.02) {
          fgCtx.save();
          fgCtx.globalAlpha = 1 - sv;
          fgCtx.fillStyle = dark ? '#f5f5f7' : '#111111';
          fgCtx.font = '700 ' + (23 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
          fgCtx.textAlign = 'center';
          fgCtx.textBaseline = 'middle';
          fgCtx.fillText('AK', cx, cy + 1 * S);
          fgCtx.restore();
        }

        // Sent state: glossy Apple-Green circular checkmark badge inside the central disc
        if (sv > 0.02) {
          fgCtx.save();
          fgCtx.translate(cx, cy);
          const sc = 0.65 + 0.35 * sv;
          fgCtx.scale(sc, sc);
          fgCtx.globalAlpha = sv;
          const cg = fgCtx.createLinearGradient(0, -28 * S, 0, 28 * S);
          cg.addColorStop(0, '#4ade80');
          cg.addColorStop(1, '#22c55e');
          fgCtx.beginPath();
          fgCtx.arc(0, 0, 26 * S, 0, Math.PI * 2);
          fgCtx.fillStyle = cg;
          fgCtx.shadowColor = 'rgba(52,199,89,0.38)';
          fgCtx.shadowBlur = 14 * S;
          fgCtx.shadowOffsetY = 4 * S;
          fgCtx.fill();
          fgCtx.shadowColor = 'transparent';

          fgCtx.strokeStyle = '#ffffff';
          fgCtx.lineWidth = 4.2 * S;
          fgCtx.lineCap = 'round';
          fgCtx.lineJoin = 'round';
          fgCtx.beginPath();
          fgCtx.moveTo(-10.5 * S, 0.8 * S);
          fgCtx.lineTo(-2.8 * S, 8.6 * S);
          fgCtx.lineTo(11.5 * S, -7.8 * S);
          fgCtx.stroke();
          fgCtx.restore();
        }

        // Orbiting / liquid-docking blue photo badge
        if (badgeVisible > 0.04) {
          fgCtx.save();
          fgCtx.globalAlpha = badgeVisible;
          const br = 15.5 * S * (0.76 + 0.24 * badgeVisible);
          const bg = fgCtx.createLinearGradient(badgeX, badgeY - br, badgeX, badgeY + br);
          bg.addColorStop(0, '#38bdf8');
          bg.addColorStop(1, accent);
          fgCtx.beginPath();
          fgCtx.arc(badgeX, badgeY, br, 0, Math.PI * 2);
          fgCtx.fillStyle = bg;
          fgCtx.shadowColor = 'rgba(0,122,255,0.42)';
          fgCtx.shadowBlur = 12 * S;
          fgCtx.shadowOffsetY = 3 * S;
          fgCtx.fill();
          fgCtx.shadowColor = 'transparent';
          fgCtx.lineWidth = 1.6 * S;
          fgCtx.strokeStyle = 'rgba(255,255,255,0.92)';
          fgCtx.stroke();
          drawPhotoIcon(fgCtx, badgeX, badgeY, S * 0.86 * (0.76 + 0.24 * badgeVisible));
          fgCtx.restore();
        }

        // Recipient name & live status positioned cleanly below the docking photo badge
        const textY = cy + 106 * S;
        fgCtx.textAlign = 'center';
        fgCtx.textBaseline = 'middle';
        fgCtx.fillStyle = dark ? '#f5f5f7' : '#111111';
        fgCtx.font = '600 ' + (13.5 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
        fgCtx.fillText("Alex's MacBook", cx, textY);

        let subLabel = 'AirDrop';
        let subCol = dark ? 'rgba(245,245,247,0.52)' : '#86868b';
        if (isSent) {
          subLabel = 'Sent';
          subCol = '#34c759';
        } else if (progress > 0.01) {
          subLabel = 'Sending · ' + Math.round(progress * 100) + '%';
          subCol = accent;
        }
        fgCtx.fillStyle = subCol;
        fgCtx.font = (progress > 0.01 ? '600 ' : '500 ') + (11 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        fgCtx.fillText(subLabel, cx, textY + 17 * S);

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
    summaryZh: '三行纯净磨砂设备列表（Studio Display / Apple TV 4K / Living Room），悬停滑移与纵向拖拽驱动 WebGL2 凸面折射色散选中胶囊，实时折射设备图标与蓝光投屏声波。',
    summaryEn: 'Clean three-row frosted AirPlay device list (Studio Display, Apple TV 4K, Living Room) with a hover-gliding, draggable WebGL2 convex crystal selection pill that optically refracts row icons and live blue mirroring bars.',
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
      intentZh: '以真折射滑动凸面液态玻璃胶囊替代扁平高亮条，在悬停与拖拽滑移时物理弯曲并色散行内细节。',
      intentEn: 'Replaces flat list highlights with a true-refracting WebGL2 convex Liquid Glass pill that bends and RGB-disperses rows on hover and drag.',
      useCasesZh: ['AirPlay 投屏目标弹窗', '音频与显示输出设备切换器'],
      useCasesEn: ['AirPlay display picker sheet', 'Audio & display output switcher'],
      engineeringZh: ['双 Slot WebGL2 分层渲染：底层列表烘焙至折射背景，顶层凸面玻璃胶囊实时产生边缘折射与色散', '悬停即时滑移预览，点击锁定目标，支持连续纵向拖拽'],
      engineeringEn: ['Dual-slot WebGL2 stack refracts baked list rows through a gliding convex crystal pill', 'Instant hover-glide preview, click-to-lock selection, and smooth vertical drag'],
    },
    html: '<canvas id="lg-mirror" class="lg-canvas"></canvas><canvas id="lg-mirror-fg" class="lg-fg"></canvas>',
    css: 'body { background: #ffffff; } .lg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; } .lg-fg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; pointer-events: none; }',
    js: `
      const canvas = document.getElementById('lg-mirror');
      const fgCanvas = document.getElementById('lg-mirror-fg');
      const fgCtx = fgCanvas.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(canvas);

      const DISPLAYS = [
        { name: 'Studio Display', activeSub: 'Mirroring · 5K Retina', idleSub: '5K Retina · Extended', icon: 'monitor' },
        { name: 'Apple TV 4K', activeSub: 'Mirroring · 4K HDR', idleSub: '4K HDR · AirPlay', icon: 'tv' },
        { name: 'Living Room', activeSub: 'Mirroring · Spatial', idleSub: 'AirPlay 2 · Spatial', icon: 'speaker' },
      ];

      let selected = 0;
      let hoveredIdx = -1;
      let dragging = false;
      let dragY = 0;
      let lastShown = 0;
      const lensY = new FORMA.Spring(0, { stiffness: 290, damping: 24 });
      const lensScale = new FORMA.Spring(1, { stiffness: 360, damping: 20 });
      let inited = false;

      function getLayout(w, h) {
        const S = Math.min(w / 560, h / 360);
        const cardW = 336 * S;
        const padY = 12 * S;
        const rowH = 58 * S;
        const cardH = padY * 2 + rowH * DISPLAYS.length;
        const cx = w * 0.5;
        const cy = h * 0.5;
        const top = cy - cardH * 0.5;
        return { S, cardW, cardH, padY, rowH, cx, cy, top };
      }

      function getHitRow(px, py, lay) {
        const r = 24 * lay.S;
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
        ctx.lineWidth = 1.75;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        if (type === 'monitor') {
          ctx.beginPath();
          ctx.roundRect(-8.0, -6.8, 16, 10.6, 2.0);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(0, 3.8);
          ctx.lineTo(0, 6.8);
          ctx.moveTo(-4.0, 6.8);
          ctx.lineTo(4.0, 6.8);
          ctx.stroke();
        } else if (type === 'tv') {
          ctx.beginPath();
          ctx.roundRect(-8.6, -6.0, 17.2, 11.0, 2.4);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(-4.2, 7.2);
          ctx.lineTo(4.2, 7.2);
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.roundRect(-6.0, -7.0, 12, 14, 4.2);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(0, -3.0, 2.0, 0, Math.PI * 2);
          ctx.fill();
          ctx.beginPath();
          ctx.arc(0, 2.8, 2.6, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();
      }

      FORMA.onUpdate(({ reason }) => {
        if (reason === 'reset') {
          selected = 0;
          hoveredIdx = -1;
          dragging = false;
          lastShown = 0;
        }
      });

      canvas.addEventListener('pointermove', (e) => {
        const rect = canvas.getBoundingClientRect();
        const px = e.clientX - rect.left;
        const py = e.clientY - rect.top;
        const lay = getLayout(rect.width, rect.height);
        if (dragging) {
          const minY = lay.top + lay.padY + lay.rowH * 0.5;
          const maxY = lay.top + lay.padY + (DISPLAYS.length - 0.5) * lay.rowH;
          dragY = FORMA.clamp(py, minY, maxY);
          const idx = FORMA.clamp(Math.floor((dragY - (lay.top + lay.padY)) / lay.rowH), 0, DISPLAYS.length - 1);
          selected = idx;
          hoveredIdx = idx;
          return;
        }
        const hit = getHitRow(px, py, lay);
        hoveredIdx = hit;
        const nextShown = hit >= 0 ? hit : selected;
        if (nextShown !== lastShown) {
          lastShown = nextShown;
          lensScale.impulse(0.85);
        }
      });
      canvas.addEventListener('pointerleave', () => {
        if (!dragging) hoveredIdx = -1;
      });
      canvas.addEventListener('pointerdown', (e) => {
        const rect = canvas.getBoundingClientRect();
        const px = e.clientX - rect.left;
        const py = e.clientY - rect.top;
        const lay = getLayout(rect.width, rect.height);
        const hit = getHitRow(px, py, lay);
        if (hit < 0) return;
        canvas.setPointerCapture(e.pointerId);
        dragging = true;
        selected = hit;
        hoveredIdx = hit;
        dragY = lay.top + lay.padY + hit * lay.rowH + lay.rowH * 0.5;
        lensScale.impulse(1.2);
      });
      window.addEventListener('pointerup', () => {
        if (!dragging) return;
        dragging = false;
        lensScale.impulse(0.6);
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
        document.body.style.background = dark ? '#050507' : '#ffffff';
        const accent = String(FORMA.params.accent || '#007aff');
        const refractMul = Number(FORMA.params.refract ?? 0.032) / 0.032;
        const lay = getLayout(w, h);
        const S = lay.S;

        const activeIdx = dragging ? selected : (hoveredIdx >= 0 ? hoveredIdx : selected);
        const targetY = dragging ? dragY : (lay.top + lay.padY + activeIdx * lay.rowH + lay.rowH * 0.5);
        if (!inited) {
          lensY.snap(targetY);
          inited = true;
        } else {
          lensY.set(targetY);
        }
        lensY.step(dt);
        lensScale.set(1);
        const ls = FORMA.clamp(lensScale.step(dt), 0.96, 1.06);

        const moveRatio = Math.min(0.28, Math.abs(lensY.velocity) * 0.00055 / Math.max(S, 0.5));
        const moveFactor = FORMA.clamp(moveRatio * 5.0 + (dragging ? 0.45 : 0), 0, 1);
        const pillW = (lay.cardW - 20 * S) * (0.985 + 0.015 * ls);
        const pillH = (lay.rowH - 8 * S) * ls;

        // Bake clean stage + subtle blue aura + device icons/bars & inactive text so the gliding WebGL2 convex lens optically refracts & RGB-disperses them
        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#ffffff';
          ctx.fillRect(0, 0, bw, bh);

          // Localized azure ambient glow following the sliding lens
          const rgbA = FORMA.hexToRgbNorm(accent);
          const r8 = Math.round(rgbA[0] * 255);
          const g8 = Math.round(rgbA[1] * 255);
          const b8 = Math.round(rgbA[2] * 255);
          const gRow = ctx.createRadialGradient(lay.cx, lensY.value, 10 * S, lay.cx, lensY.value, 118 * S);
          gRow.addColorStop(0, 'rgba(' + r8 + ',' + g8 + ',' + b8 + ',' + (dark ? 0.22 : 0.12) + ')');
          gRow.addColorStop(1, 'rgba(' + r8 + ',' + g8 + ',' + b8 + ',0)');
          ctx.fillStyle = gRow;
          ctx.fillRect(0, 0, bw, bh);

          // Subtle row hairlines
          for (let i = 1; i < DISPLAYS.length; i++) {
            const ly = lay.top + lay.padY + i * lay.rowH;
            ctx.beginPath();
            ctx.moveTo(lay.cx - lay.cardW * 0.5 + 22 * S, ly);
            ctx.lineTo(lay.cx + lay.cardW * 0.5 - 22 * S, ly);
            ctx.strokeStyle = dark ? 'rgba(255,255,255,0.07)' : 'rgba(15,23,42,0.05)';
            ctx.lineWidth = 1;
            ctx.stroke();
          }

          // Bake rows so slot 0 crystal lens physically bends & RGB-splits icons/bars during vertical glide
          for (let i = 0; i < DISPLAYS.length; i++) {
            const d = DISPLAYS[i];
            const ry = lay.top + lay.padY + i * lay.rowH + lay.rowH * 0.5;
            const isAct = i === activeIdx;
            const ix = lay.cx - lay.cardW * 0.5 + 36 * S;

            ctx.beginPath();
            ctx.arc(ix, ry, 16 * S, 0, Math.PI * 2);
            ctx.fillStyle = isAct
              ? (dark ? 'rgba(0,145,255,0.24)' : 'rgba(0,122,255,0.13)')
              : (dark ? 'rgba(255,255,255,0.09)' : 'rgba(15,23,42,0.055)');
            ctx.fill();
            drawDeviceGlyph(ctx, d.icon, ix, ry, S * 0.96, isAct ? accent : (dark ? 'rgba(245,245,247,0.68)' : '#6e6e73'));

            // Draw inactive row text into bg; draw active row text into bg only during fast glide so settled text is razor-sharp on fgCanvas
            if (!isAct || moveFactor > 0.12) {
              const tx = ix + 25 * S;
              ctx.save();
              ctx.globalAlpha = isAct ? moveFactor : 1.0;
              ctx.textAlign = 'left';
              ctx.textBaseline = 'middle';
              ctx.fillStyle = isAct
                ? (dark ? '#ffffff' : '#111111')
                : (dark ? 'rgba(245,245,247,0.82)' : '#2c2c2e');
              ctx.font = (isAct ? '600 ' : '500 ') + (13.5 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
              ctx.fillText(d.name, tx, ry - 7.5 * S);

              ctx.fillStyle = isAct ? accent : (dark ? 'rgba(245,245,247,0.48)' : '#86868b');
              ctx.font = '500 ' + (10.2 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
              ctx.fillText(isAct ? d.activeSub : d.idleSub, tx, ry + 9.0 * S);
              ctx.restore();
            }

            const rx = lay.cx + lay.cardW * 0.5 - 30 * S;
            if (isAct) {
              for (let b = 0; b < 4; b++) {
                const wave = Math.sin(elapsed * 7.2 + b * 1.15) * 0.5 + 0.5;
                const bhBar = (5.0 + wave * 11.0) * S;
                ctx.fillStyle = accent;
                ctx.beginPath();
                ctx.roundRect(rx - 9.5 * S + b * 4.8 * S, ry - bhBar * 0.5, 2.6 * S, bhBar, 1.3 * S);
                ctx.fill();
              }
            } else {
              ctx.beginPath();
              ctx.arc(rx, ry, 7.0 * S, 0, Math.PI * 2);
              ctx.strokeStyle = dark ? 'rgba(255,255,255,0.22)' : 'rgba(15,23,42,0.16)';
              ctx.lineWidth = 1.5 * S;
              ctx.stroke();
            }
          }
        });

        surface.renderLayers(
          [
            // Slot 0: Gliding convex crystal selection pill (razor-clean settled interior, vivid edge Snell refraction & RGB dispersion on glide)
            {
              x: lay.cx,
              y: lensY.value,
              w: pillW,
              h: pillH,
              r: 15 * S,
              sx: 1 / Math.sqrt(1 + moveRatio * 0.45),
              sy: 1 + moveRatio * 0.85,
              refract: (6 + moveFactor * 18) * refractMul,
              dispersion: 0.14 + moveFactor * 0.28,
              frost: 0.0,
              bevel: (9 + moveFactor * 8) * S,
              tintAlpha: dark ? 0.14 : 0.14,
              rimOutline: 0.34,
              shadowScale: 0.85,
              convexMag: moveFactor * 0.08,
              glowColor: accent,
              glowStrength: dark ? 0.44 : 0.28,
              sheenOffset: Math.sin(elapsed * 0.9) * 44 * S,
              sheenAlpha: 0.20,
            },
            // Slot 1: Outer crystal device list card
            {
              x: lay.cx,
              y: lay.cy,
              w: lay.cardW,
              h: lay.cardH,
              r: 24 * S,
              refract: 11 * refractMul,
              dispersion: 0.09,
              frost: 0.0,
              bevel: 14 * S,
              tintAlpha: dark ? 0.16 : 0.18,
              rimOutline: 0.34,
              shadowScale: 1.0,
            },
          ],
          { dark, shadowMul: 1.0, shadowY: 11 * S }
        );

        // Foreground: razor-sharp active row typography when settled inside the crystal pill
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        if (moveFactor < 0.92) {
          const d = DISPLAYS[activeIdx];
          const ry = lay.top + lay.padY + activeIdx * lay.rowH + lay.rowH * 0.5;
          const ix = lay.cx - lay.cardW * 0.5 + 36 * S;
          const tx = ix + 25 * S;
          fgCtx.save();
          fgCtx.globalAlpha = 1 - moveFactor;
          fgCtx.textAlign = 'left';
          fgCtx.textBaseline = 'middle';
          fgCtx.fillStyle = dark ? '#ffffff' : '#111111';
          fgCtx.font = '600 ' + (13.5 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          fgCtx.fillText(d.name, tx, ry - 7.5 * S);

          fgCtx.fillStyle = accent;
          fgCtx.font = '500 ' + (10.2 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          fgCtx.fillText(d.activeSub, tx, ry + 9.0 * S);
          fgCtx.restore();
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
    summaryZh: '初始呈现纯净苹果蓝「Looks amazing」消息气泡，悬停或点击后上方弹浮晶透液态玻璃 5 符号 Tapback 栏，凸面圆镜随指针滑移折射放大符号并贴附至气泡右上角。',
    summaryEn: 'Starts as a clean Apple-blue "Looks amazing" iMessage pill; hovering or clicking springs open a floating 5-symbol Liquid Glass Tapback tray above with a chromatic convex magnifying lens and corner badge.',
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
      intentZh: '精准还原 iMessage 长按/悬停呼出 Tapback 回应栏的递进层次与凸面晶镜放大微交互。',
      intentEn: 'Captures the progressive reveal of the iMessage Tapback tray above a blue message pill, paired with a true-refracting convex magnifying lens.',
      useCasesZh: ['消息气泡长按快捷回应', '协作评论轻量情绪反馈条'],
      useCasesEn: ['Long-press message tapback bar', 'Lightweight comment reaction tray'],
      engineeringZh: ['三 Slot WebGL2 分层：顶层凸面圆镜折射色散 5 枚矢量符号，中层回应胶囊弹性弹出，底层蓝宝石消息气泡', '悬停呼出回应栏、滑移实时放大预览、点击贴附右上角表情徽章'],
      engineeringEn: ['Three-slot WebGL2 stack: convex magnifying lens, springing frosted Tapback bar, and Apple-blue gemstone message pill', 'Hover reveals tray, pointer glide magnifies glyphs, and click pins corner reaction badge'],
    },
    html: '<canvas id="lg-tapback" class="lg-canvas"></canvas><canvas id="lg-tapback-fg" class="lg-fg"></canvas>',
    css: 'body { background: #efeff4; } .lg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; } .lg-fg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; pointer-events: none; }',
    js: `
      const canvas = document.getElementById('lg-tapback');
      const fgCanvas = document.getElementById('lg-tapback-fg');
      const fgCtx = fgCanvas.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(canvas);

      const ITEMS = [
        { id: 'heart', col: '#ff2d55' },
        { id: 'up', col: '#007aff' },
        { id: 'sparkle', col: '#ff9500' },
        { id: 'bang', col: '#af52de' },
        { id: 'check', col: '#34c759' },
      ];

      let barOpen = false;
      let pinned = false;
      let selected = -1; // -1 = no corner badge yet until clicked
      let hoveredIdx = -1;
      let dragging = false;
      let dragX = 0;

      const barSpring = new FORMA.Spring(0, { stiffness: 300, damping: 21 });
      const lensX = new FORMA.Spring(0, { stiffness: 340, damping: 22 });
      const lensVis = new FORMA.Spring(0, { stiffness: 320, damping: 22 });
      const badgePop = new FORMA.Spring(0, { stiffness: 380, damping: 17 });
      let inited = false;

      function getLayout(w, h) {
        const S = Math.min(w / 560, h / 360);
        const cx = w * 0.5;
        const msgW = 204 * S;
        const msgH = 48 * S;
        const msgY = h * 0.54;
        const pillW = 274 * S;
        const pillH = 52 * S;
        const cy = msgY - 62 * S;
        const pad = 14 * S;
        const slotW = (pillW - pad * 2) / ITEMS.length;
        const startX = cx - pillW * 0.5 + pad + slotW * 0.5;
        return { S, pillW, pillH, cx, cy, pad, slotW, startX, msgW, msgH, msgY };
      }

      function isInCapsule(px, py, cx, cy, w, h, padExtra = 0) {
        const ew = w + padExtra * 2;
        const eh = h + padExtra * 2;
        const halfStraight = Math.max(0, (ew - eh) * 0.5);
        const dx = Math.max(0, Math.abs(px - cx) - halfStraight);
        return Math.hypot(dx, py - cy) <= eh * 0.5;
      }

      function xToSlot(px, lay) {
        return FORMA.clamp(Math.floor((px - (lay.cx - lay.pillW * 0.5 + lay.pad)) / lay.slotW), 0, ITEMS.length - 1);
      }

      function drawGlyph(ctx, id, x, y, col, scale) {
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(scale, scale);
        ctx.fillStyle = col;
        ctx.strokeStyle = col;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        if (id === 'heart') {
          ctx.beginPath();
          ctx.moveTo(0, 7.6);
          ctx.bezierCurveTo(-10.8, 0.4, -10.8, -8.2, -4.5, -8.2);
          ctx.bezierCurveTo(-1.3, -8.2, 0, -5.4, 0, -4.2);
          ctx.bezierCurveTo(0, -5.4, 1.3, -8.2, 4.5, -8.2);
          ctx.bezierCurveTo(10.8, -8.2, 10.8, 0.4, 0, 7.6);
          ctx.fill();
        } else if (id === 'up') {
          ctx.beginPath();
          ctx.roundRect(-8.2, -1.0, 3.8, 8.4, 1.5);
          ctx.fill();
          ctx.beginPath();
          ctx.moveTo(-3.2, -0.5);
          ctx.lineTo(-0.3, -8.2);
          ctx.quadraticCurveTo(2.2, -8.6, 2.0, -4.8);
          ctx.lineTo(1.5, -1.8);
          ctx.lineTo(6.4, -1.8);
          ctx.quadraticCurveTo(8.8, -1.8, 8.0, 1.0);
          ctx.lineTo(6.9, 5.4);
          ctx.quadraticCurveTo(6.3, 7.2, 4.1, 7.2);
          ctx.lineTo(-3.2, 7.2);
          ctx.closePath();
          ctx.fill();
        } else if (id === 'sparkle') {
          ctx.beginPath();
          ctx.moveTo(0, -9.4);
          ctx.quadraticCurveTo(1.5, -1.5, 9.4, 0);
          ctx.quadraticCurveTo(1.5, 1.5, 0, 9.4);
          ctx.quadraticCurveTo(-1.5, 1.5, -9.4, 0);
          ctx.quadraticCurveTo(-1.5, -1.5, 0, -9.4);
          ctx.closePath();
          ctx.fill();
        } else if (id === 'bang') {
          ctx.font = '900 17.5px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('!!', 0, 0.8);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, 9.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(-4.0, 0.4);
          ctx.lineTo(-1.0, 3.3);
          ctx.lineTo(4.3, -3.0);
          ctx.stroke();
        }
        ctx.restore();
      }

      FORMA.onUpdate(({ reason }) => {
        if (reason === 'reset') {
          barOpen = false;
          pinned = false;
          selected = -1;
          hoveredIdx = -1;
          dragging = false;
          barSpring.snap(0);
          lensVis.snap(0);
          badgePop.snap(0);
        }
      });

      canvas.addEventListener('pointermove', (e) => {
        const r = canvas.getBoundingClientRect();
        const px = e.clientX - r.left;
        const py = e.clientY - r.top;
        const lay = getLayout(r.width, r.height);

        if (dragging) {
          barOpen = true;
          const minX = lay.startX - 8 * lay.S;
          const maxX = lay.startX + (ITEMS.length - 1) * lay.slotW + 8 * lay.S;
          dragX = FORMA.clamp(px, minX, maxX);
          hoveredIdx = xToSlot(px, lay);
          selected = hoveredIdx;
          badgePop.set(1);
          return;
        }

        const inMsg = isInCapsule(px, py, lay.cx, lay.msgY, lay.msgW, lay.msgH, 10 * lay.S);
        const inPill = isInCapsule(px, py, lay.cx, lay.cy, lay.pillW, lay.pillH, 8 * lay.S);
        const inBridge = barOpen && px >= lay.cx - lay.pillW * 0.5 && px <= lay.cx + lay.pillW * 0.5 && py >= lay.cy - lay.pillH * 0.5 && py <= lay.msgY + lay.msgH * 0.5;

        if (inMsg || inPill || inBridge) {
          barOpen = true;
          if (inPill) {
            hoveredIdx = xToSlot(px, lay);
          } else {
            hoveredIdx = -1;
          }
        } else {
          hoveredIdx = -1;
          if (!pinned) barOpen = false;
        }
      });

      canvas.addEventListener('pointerleave', () => {
        if (!dragging) {
          hoveredIdx = -1;
          if (!pinned) barOpen = false;
        }
      });

      canvas.addEventListener('pointerdown', (e) => {
        const r = canvas.getBoundingClientRect();
        const px = e.clientX - r.left;
        const py = e.clientY - r.top;
        const lay = getLayout(r.width, r.height);
        const inPill = barOpen && isInCapsule(px, py, lay.cx, lay.cy, lay.pillW, lay.pillH, 8 * lay.S);
        const inMsg = isInCapsule(px, py, lay.cx, lay.msgY, lay.msgW, lay.msgH, 10 * lay.S);
        if (!inPill && !inMsg) {
          pinned = false;
          barOpen = false;
          return;
        }
        canvas.setPointerCapture(e.pointerId);
        barOpen = true;
        pinned = true;
        if (inPill) {
          dragging = true;
          dragX = FORMA.clamp(px, lay.startX, lay.startX + (ITEMS.length - 1) * lay.slotW);
          const idx = xToSlot(px, lay);
          selected = idx;
          hoveredIdx = idx;
          badgePop.snap(0.45);
          badgePop.set(1);
        } else {
          // Clicking the message bubble opens/pins the bar and enables dragging across glyphs
          dragging = true;
          dragX = FORMA.clamp(px, lay.startX, lay.startX + (ITEMS.length - 1) * lay.slotW);
        }
      });

      window.addEventListener('pointerup', () => {
        dragging = false;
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
        document.body.style.background = dark ? '#050507' : '#efeff4';
        const accent = String(FORMA.params.accent || '#ff2d55');
        const refractMul = Number(FORMA.params.refract ?? 0.036) / 0.036;
        const lay = getLayout(w, h);
        const S = lay.S;

        barSpring.set(barOpen ? 1 : 0);
        const bo = FORMA.clamp(barSpring.step(dt), 0, 1.08);
        const boClamped = FORMA.clamp(bo, 0, 1);

        const activeLensIdx = hoveredIdx >= 0 ? hoveredIdx : selected;
        const showLens = barOpen && activeLensIdx >= 0;
        lensVis.set(showLens ? 1 : 0);
        const lv = FORMA.clamp(lensVis.step(dt), 0, 1);

        const targetX = dragging && hoveredIdx >= 0
          ? dragX
          : (activeLensIdx >= 0 ? lay.startX + activeLensIdx * lay.slotW : lay.cx);
        if (!inited) {
          lensX.snap(targetX);
          inited = true;
        } else {
          lensX.set(targetX);
        }
        lensX.step(dt);

        badgePop.set(selected >= 0 ? 1 : 0);
        const bp = FORMA.clamp(badgePop.step(dt), 0, 1.24);

        const focusIdx = activeLensIdx >= 0 ? activeLensIdx : 0;
        const focusCol = focusIdx === 0 ? accent : ITEMS[focusIdx].col;
        const pillCy = FORMA.lerp(lay.msgY - 22 * S, lay.cy, bo);

        // Bake stage + 5 Tapback glyphs (when bar open) so the circular convex WebGL2 lens optically magnifies & RGB-disperses them
        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#efeff4';
          ctx.fillRect(0, 0, bw, bh);

          // Soft colored glow under active Tapback lens
          if (lv > 0.03 && boClamped > 0.1) {
            const rgbL = FORMA.hexToRgbNorm(focusCol);
            const gL = ctx.createRadialGradient(lensX.value, pillCy, 2 * S, lensX.value, pillCy, 44 * S);
            gL.addColorStop(0, 'rgba(' + Math.round(rgbL[0] * 255) + ',' + Math.round(rgbL[1] * 255) + ',' + Math.round(rgbL[2] * 255) + ',' + (0.28 * lv * boClamped) + ')');
            gL.addColorStop(1, 'rgba(' + Math.round(rgbL[0] * 255) + ',' + Math.round(rgbL[1] * 255) + ',' + Math.round(rgbL[2] * 255) + ',0)');
            ctx.fillStyle = gL;
            ctx.fillRect(0, 0, bw, bh);
          }

          // Bake 5 Tapback glyphs inside bar region so slot 0 lens refracts & magnifies them cleanly
          if (boClamped > 0.04) {
            ctx.save();
            ctx.globalAlpha = boClamped;
            for (let i = 0; i < ITEMS.length; i++) {
              const ix = lay.cx + (lay.startX + i * lay.slotW - lay.cx) * (0.78 + 0.22 * bo);
              const isAct = i === activeLensIdx;
              const col = i === 0 ? accent : ITEMS[i].col;
              const sc = S * (0.76 + 0.24 * bo) * (isAct ? 1.12 : 0.92);
              drawGlyph(ctx, ITEMS[i].id, ix, pillCy, col, sc);
            }
            ctx.restore();
          }
        });

        const slots = [];
        // Slot 0: Circular crystal convex magnifying lens over active/hovered glyph
        if (lv > 0.02 && boClamped > 0.1) {
          slots.push({
            x: lensX.value,
            y: pillCy,
            r: 22 * S * (0.75 + 0.25 * lv),
            circle: true,
            opacity: lv * boClamped,
            refract: 16 * refractMul,
            dispersion: 0.30,
            frost: 0.0,
            bevel: 11 * S,
            tintAlpha: 0.06,
            rimOutline: 0.32,
            shadowScale: 0.78,
            convexMag: 0.10,
            glowColor: focusCol,
            glowStrength: 0.54 * lv,
          });
        }
        // Slot 1: Floating Tapback bar capsule
        if (boClamped > 0.02) {
          slots.push({
            x: lay.cx,
            y: pillCy,
            w: lay.pillW * (0.78 + 0.22 * bo),
            h: lay.pillH * (0.78 + 0.22 * bo),
            r: lay.pillH * 0.5 * (0.78 + 0.22 * bo),
            opacity: boClamped,
            refract: 11 * refractMul,
            dispersion: 0.09,
            frost: 0.0,
            bevel: 13 * S,
            tintAlpha: dark ? 0.18 : 0.20,
            rimOutline: 0.34,
            shadowScale: 0.95,
          });
        }
        // Slot 2: Crisp vivid Apple-blue iMessage bubble ("Looks amazing")
        slots.push({
          x: lay.cx,
          y: lay.msgY,
          w: lay.msgW,
          h: lay.msgH,
          r: lay.msgH * 0.5,
          refract: 6 * refractMul,
          dispersion: 0.05,
          frost: 0.0,
          bevel: 7 * S,
          tintColor: '#007aff',
          tintMix: 1.0,
          tintAlpha: 0.98,
          rimOutline: 0.12,
          shadowScale: 0.9,
          glowColor: '#007aff',
          glowStrength: 0.22,
        });

        surface.renderLayers(slots, {
          dark,
          shadowMul: 1.0,
          shadowY: 10 * S,
          hitBoxes: [
            { x: lay.cx - lay.msgW * 0.5, y: lay.msgY - lay.msgH * 0.5, w: lay.msgW, h: lay.msgH },
            ...(barOpen ? [{ x: lay.cx - lay.pillW * 0.5, y: lay.cy - lay.pillH * 0.5, w: lay.pillW, h: lay.pillH }] : []),
          ],
        });

        // Foreground: crisp white "Looks amazing" text + spring-popped corner reaction badge
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        fgCtx.fillStyle = '#ffffff';
        fgCtx.font = '600 ' + (15 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        fgCtx.textAlign = 'center';
        fgCtx.textBaseline = 'middle';
        fgCtx.fillText('Looks amazing', lay.cx, lay.msgY + 0.5 * S);

        if (selected >= 0 && bp > 0.03) {
          const bx = lay.cx + lay.msgW * 0.5 - 6 * S;
          const by = lay.msgY - lay.msgH * 0.5 + 3 * S;
          const selCol = selected === 0 ? accent : ITEMS[selected].col;
          fgCtx.save();
          fgCtx.translate(bx, by);
          fgCtx.scale(bp, bp);
          fgCtx.beginPath();
          fgCtx.arc(0, 0, 14 * S, 0, Math.PI * 2);
          fgCtx.fillStyle = dark ? '#24242b' : '#ffffff';
          fgCtx.shadowColor = dark ? 'rgba(0,0,0,0.45)' : 'rgba(15,23,42,0.16)';
          fgCtx.shadowBlur = 9 * S;
          fgCtx.shadowOffsetY = 2.5 * S;
          fgCtx.fill();
          fgCtx.shadowColor = 'transparent';
          fgCtx.lineWidth = 1.4 * S;
          fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.22)' : 'rgba(15,23,42,0.08)';
          fgCtx.stroke();
          drawGlyph(fgCtx, ITEMS[selected].id, 0, 0, selCol, 0.68 * S);
          fgCtx.restore();
        }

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
    summaryZh: '圆形液态玻璃麦克风按住展开为录音胶囊，内置红点等宽计时与 17 柱蓝色声纹波，右侧液态拉丝分离出蓝宝石发送箭头球与确认涟漪环，并支持弹性左滑取消。',
    summaryEn: 'Circular glass mic orb expanding into a recording capsule with pulsing red timer dot, 17-bar blue audio waveform, SDF liquid-separated blue Send orb with sonar ring, and elastic slide-to-cancel.',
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
      intentZh: '以圆形麦标、扩张声纹胶囊与液态分离的蓝色发送晶球三段变形演绎顺滑的 iMessage 语音消息流。',
      intentEn: 'Choreographs the three-stage iMessage voice note flow: compact mic orb, expanded waveform pill, and liquid-detached blue Send orb.',
      useCasesZh: ['IM 聊天底栏按住说话', '快速语音备忘录采集条'],
      useCasesEn: ['Messaging composer hold-to-talk', 'Quick voice memo capture bar'],
      engineeringZh: ['主胶囊与右侧蓝光发送球通过 WebGL2 smooth-min SDF 液态拉丝分离并触发确认涟漪', '支持按住录音、左滑橡皮筋弹性取消与点击切换'],
      engineeringEn: ['Main capsule and Send orb separate organically via WebGL2 smooth-min with expanding send ripple', 'Supports hold-to-record, rubber-band slide-to-cancel, and click cycling'],
    },
    html: '<canvas id="lg-voice" class="lg-canvas"></canvas><canvas id="lg-voice-fg" class="lg-fg"></canvas>',
    css: 'body { background: #ffffff; } .lg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; } .lg-fg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; pointer-events: none; }',
    js: `
      const canvas = document.getElementById('lg-voice');
      const fgCanvas = document.getElementById('lg-voice-fg');
      const fgCtx = fgCanvas.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(canvas);

      // mode: 0 = compact mic orb, 1 = recording, 2 = recorded + liquid-detached send orb
      let mode = 0;
      let dragging = false;
      let dragStartX = 0;
      let rawDragX = 0;
      let recTime = 0.0;
      let idleT = 0.0;
      let sendRipple = 0.0;
      let manualHoldUntil = -1;

      const expand = new FORMA.Spring(0, { stiffness: 250, damping: 22 });
      const sendPop = new FORMA.Spring(0, { stiffness: 260, damping: 20 });
      const slideX = new FORMA.Spring(0, { stiffness: 280, damping: 24 });

      FORMA.onUpdate(({ reason }) => {
        if (reason === 'reset') {
          mode = 0;
          recTime = 0.0;
          idleT = 0.0;
          sendRipple = 0.0;
          manualHoldUntil = -1;
          expand.snap(0);
          sendPop.snap(0);
        }
      });

      canvas.addEventListener('pointerdown', (e) => {
        canvas.setPointerCapture(e.pointerId);
        manualHoldUntil = performance.now() + 3600;
        dragging = true;
        dragStartX = e.clientX;
        rawDragX = 0;
        if (mode === 0) {
          mode = 1;
          recTime = 0.2;
        }
      });
      canvas.addEventListener('pointermove', (e) => {
        if (!dragging || mode === 0) return;
        manualHoldUntil = performance.now() + 3600;
        rawDragX = Math.min(0, e.clientX - dragStartX);
        slideX.set(FORMA.rubberBand(rawDragX, 86, 0.62));
      });
      canvas.addEventListener('pointerup', () => {
        if (!dragging) return;
        dragging = false;
        manualHoldUntil = performance.now() + 3600;
        if (rawDragX < -58) {
          mode = 0;
          recTime = 0;
        } else if (Math.abs(rawDragX) < 10) {
          mode = (mode + 1) % 3;
          if (mode === 1) recTime = 0.5;
          if (mode === 2) {
            if (recTime < 1.2) recTime = 2.6;
            sendRipple = 1.0;
          }
        } else if (mode === 1) {
          mode = 2;
          sendRipple = 1.0;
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
        document.body.style.background = dark ? '#050507' : '#ffffff';
        const accent = String(FORMA.params.accent || '#007aff');
        const refract = Number(FORMA.params.refract ?? 0.032);
        const sens = Number(FORMA.params.sensitivity ?? 1.0);

        const autoShowcase = !dragging && performance.now() > manualHoldUntil;
        if (autoShowcase) {
          idleT = (idleT + dt) % 4.0;
          // 0..0.95 compact mic orb, 0.95..1.55 recording 0:01, 1.55..3.45 liquid Send orb + sonar ring, 3.45..4.00 compact
          if (idleT < 0.95 || idleT >= 3.45) {
            mode = 0;
            recTime = 0;
          } else if (idleT < 1.55) {
            if (mode !== 1) recTime = 1.0;
            mode = 1;
            recTime += dt;
          } else {
            if (mode !== 2) { mode = 2; sendRipple = 1.0; }
            if (recTime < 1.0) recTime = 1.4;
          }
        } else if (mode === 1) {
          recTime += dt;
        }

        expand.set(mode > 0 ? 1 : 0);
        const ex = FORMA.clamp(expand.step(dt), 0, 1.06);
        sendPop.set(mode === 2 ? 1 : 0);
        const sp = FORMA.clamp(sendPop.step(dt), 0, 1.16);
        const sx = slideX.step(dt);
        sendRipple = Math.max(0, sendRipple - dt * 0.95);

        const S = Math.min(w / 560, h / 360);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const pillH = FORMA.lerp(58, 60, ex) * S;
        const pillW = FORMA.lerp(58, 286, ex) * S;
        const pillCx = cx - sp * 34 * S + sx * 0.5;
        const sendR = 27.5 * S * Math.max(0.01, sp);
        // Liquid emerge offset: starts nestled inside right cap and detaches outward cleanly
        const sendGap = FORMA.lerp(-14, 14, FORMA.clamp(sp, 0, 1)) * S;
        const sendX = pillCx + pillW * 0.5 + sendGap + sendR;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#ffffff';
          ctx.fillRect(0, 0, bw, bh);

          // Warm crimson recording aura strictly behind left timer end
          if (ex > 0.2) {
            const gRed = ctx.createRadialGradient(pillCx - pillW * 0.40, cy + 3 * S, 4 * S, pillCx - pillW * 0.36, cy + 3 * S, 64 * S);
            gRed.addColorStop(0, 'rgba(255,56,60,' + ((dark ? 0.30 : 0.20) * ex) + ')');
            gRed.addColorStop(1, 'rgba(255,56,60,0)');
            ctx.fillStyle = gRed;
            ctx.fillRect(0, 0, bw, bh);
          }

          // Luminous sky-blue glow + delicate expanding confirmation ring behind Send button
          if (sp > 0.1) {
            const rgbA = FORMA.hexToRgbNorm(accent);
            const r8 = Math.round(rgbA[0] * 255);
            const g8 = Math.round(rgbA[1] * 255);
            const b8 = Math.round(rgbA[2] * 255);
            const gBlue = ctx.createRadialGradient(sendX, cy + 3 * S, 4 * S, sendX, cy + 3 * S, 72 * S);
            gBlue.addColorStop(0, 'rgba(' + r8 + ',' + g8 + ',' + b8 + ',' + ((dark ? 0.38 : 0.28) * sp) + ')');
            gBlue.addColorStop(0.55, 'rgba(' + r8 + ',' + g8 + ',' + b8 + ',' + ((dark ? 0.14 : 0.10) * sp) + ')');
            gBlue.addColorStop(1, 'rgba(' + r8 + ',' + g8 + ',' + b8 + ',0)');
            ctx.fillStyle = gBlue;
            ctx.fillRect(0, 0, bw, bh);

            if (sendRipple > 0.02) {
              ctx.save();
              ctx.beginPath();
              ctx.arc(sendX, cy, sendR + (1 - sendRipple) * 44 * S, 0, Math.PI * 2);
              ctx.strokeStyle = 'rgba(' + r8 + ',' + g8 + ',' + b8 + ',' + (sendRipple * 0.32) + ')';
              ctx.lineWidth = 1.4 * S;
              ctx.stroke();
              ctx.restore();
            }
          }
        });

        const lenses = [{ x: pillCx, y: cy, w: pillW, h: pillH, r: pillH * 0.5 }];
        if (sp > 0.06) {
          lenses.push({ x: sendX, y: cy, r: sendR + 2.5 * S, circle: true });
        }

        surface.render(lenses, {
          time: elapsed,
          dark,
          refract,
          smoothK: 0.032,
          bevelWidth: 0.032,
          dispersion: 0.0052,
          blurRadius: 2.2,
          tintAlpha: dark ? 0.16 : 0.38,
          accent,
          glowColor: sp > 0.3 ? '#0088ff' : '#cbd5e1',
          glowStrength: dark ? 0.18 : (sp > 0.3 ? 0.10 : 0.03),
        });

        // Foreground: compact mic / timer + 17-bar blue waveform + glowing blue Send orb
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        // Subtle crisp outer glass rim on main capsule
        fgCtx.save();
        fgCtx.beginPath();
        fgCtx.roundRect(pillCx - pillW * 0.5, cy - pillH * 0.5, pillW, pillH, pillH * 0.5);
        fgCtx.lineWidth = 1.1 * S;
        fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.18)' : 'rgba(15,23,42,0.085)';
        fgCtx.stroke();
        fgCtx.restore();

        // Compact mic icon when collapsed
        if (ex < 0.55) {
          fgCtx.save();
          fgCtx.globalAlpha = FORMA.clamp(1 - ex * 2.1, 0, 1);
          fgCtx.translate(pillCx, cy);
          fgCtx.scale(S * 1.04, S * 1.04);
          fgCtx.fillStyle = dark ? '#f5f5f7' : '#1c1c1e';
          fgCtx.strokeStyle = dark ? '#f5f5f7' : '#1c1c1e';
          fgCtx.lineWidth = 1.9;
          fgCtx.lineCap = 'round';
          fgCtx.beginPath();
          fgCtx.roundRect(-3.6, -8.8, 7.2, 11.2, 3.6);
          fgCtx.fill();
          fgCtx.beginPath();
          fgCtx.arc(0, 0.8, 7.0, 0.12 * Math.PI, 0.88 * Math.PI);
          fgCtx.stroke();
          fgCtx.beginPath();
          fgCtx.moveTo(0, 7.8);
          fgCtx.lineTo(0, 11.2);
          fgCtx.moveTo(-3.8, 11.2);
          fgCtx.lineTo(3.8, 11.2);
          fgCtx.stroke();
          fgCtx.restore();
        }

        // Expanded recording contents clipped cleanly inside the pill
        if (ex > 0.35) {
          const left = pillCx - pillW * 0.5;
          const alpha = FORMA.smoothstep(0.35, 0.85, ex);
          fgCtx.save();
          fgCtx.beginPath();
          fgCtx.roundRect(left + 4 * S, cy - pillH * 0.5, Math.max(1, pillW - 8 * S), pillH, pillH * 0.5);
          fgCtx.clip();
          fgCtx.globalAlpha = alpha;

          // Pulsing red recording dot
          const dotPulse = 0.55 + 0.45 * Math.sin(elapsed * 6.4);
          fgCtx.beginPath();
          fgCtx.arc(left + 25 * S, cy, 4.6 * S, 0, Math.PI * 2);
          fgCtx.fillStyle = '#ff383c';
          fgCtx.globalAlpha = alpha * (mode === 1 ? dotPulse : 0.94);
          fgCtx.fill();
          fgCtx.globalAlpha = alpha;

          // Tabular-nums timer
          const secs = Math.max(0, Math.floor(recTime));
          fgCtx.fillStyle = dark ? '#f5f5f7' : '#111111';
          fgCtx.font = '600 ' + (14 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", monospace';
          fgCtx.textAlign = 'left';
          fgCtx.textBaseline = 'middle';
          fgCtx.fillText('0:' + (secs < 10 ? '0' : '') + secs, left + 38 * S, cy + 0.5 * S);

          // 17-bar blue audio waveform laid out at constant spacing
          const waveStart = left + 98 * S;
          const waveEnd = left + 260 * S;
          const bars = 17;
          for (let i = 0; i < bars; i++) {
            const u = i / (bars - 1);
            const bx = FORMA.lerp(waveStart, waveEnd, u);
            const env = Math.pow(Math.sin(u * Math.PI), 1.25);
            const motion = mode === 1 ? elapsed * 9.2 : elapsed * 3.6;
            const amp = (Math.sin(motion + i * 0.85) * 0.5 + 0.5) * 0.65 + (Math.cos(motion * 0.55 - i * 1.2) * 0.5 + 0.5) * 0.35;
            const bhBar = (4.2 + env * (5.5 + amp * 21 * sens)) * S;
            fgCtx.fillStyle = u > 0.68 ? (dark ? 'rgba(125,211,252,0.65)' : '#93c5fd') : accent;
            fgCtx.beginPath();
            fgCtx.roundRect(bx - 1.65 * S, cy - bhBar * 0.5, 3.3 * S, bhBar, 1.65 * S);
            fgCtx.fill();
          }
          fgCtx.restore();
        }

        // Detached glossy gemstone blue Send orb
        if (sp > 0.06) {
          fgCtx.save();
          fgCtx.globalAlpha = FORMA.clamp(sp, 0, 1);
          const sg = fgCtx.createRadialGradient(sendX - sendR * 0.25, cy - sendR * 0.35, 2 * S, sendX, cy, sendR * 1.1);
          sg.addColorStop(0, '#60a5fa');
          sg.addColorStop(0.45, '#0088ff');
          sg.addColorStop(1, '#0066e6');
          fgCtx.beginPath();
          fgCtx.arc(sendX, cy, sendR, 0, Math.PI * 2);
          fgCtx.fillStyle = sg;
          fgCtx.shadowColor = 'rgba(0,122,255,0.40)';
          fgCtx.shadowBlur = 16 * S;
          fgCtx.shadowOffsetY = 5 * S;
          fgCtx.fill();
          fgCtx.shadowColor = 'transparent';
          fgCtx.lineWidth = 1.8 * S;
          fgCtx.strokeStyle = dark ? 'rgba(255,255,255,0.42)' : 'rgba(255,255,255,0.92)';
          fgCtx.stroke();

          // Crisp white Up Arrow
          const as = S * Math.min(1, sp) * 0.88;
          fgCtx.strokeStyle = '#ffffff';
          fgCtx.lineWidth = 2.8 * as;
          fgCtx.lineCap = 'round';
          fgCtx.lineJoin = 'round';
          fgCtx.beginPath();
          fgCtx.moveTo(sendX, cy + 8.5 * as);
          fgCtx.lineTo(sendX, cy - 8.0 * as);
          fgCtx.moveTo(sendX - 6.5 * as, cy - 1.4 * as);
          fgCtx.lineTo(sendX, cy - 8.5 * as);
          fgCtx.lineTo(sendX + 6.5 * as, cy - 1.4 * as);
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
    summaryZh: '紧凑悬浮液态玻璃响铃/静音胶囊，静音态呈现浓郁珊瑚红环境光晕与倾斜划痕铃铛，点击无缝切换为温暖琥珀光晕与钟摆声波响铃，并支持弹性拖拽拉扯。',
    summaryEn: 'Compact floating Liquid Glass Ringer/Silent HUD capsule transitioning smoothly between vivid coral-red Silent mode and warm golden-amber Ring mode with pendulum bell physics and elastic drag pull.',
    tags: ['液态玻璃', '苹果风', 'WebGL2', '苹果灰'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'accent', labelZh: '静音警示色', labelEn: 'Silent Accent', type: 'color', defaultValue: '#ff383c' },
      { key: 'refract', labelZh: '折射强度', labelEn: 'Refraction', type: 'range', defaultValue: 0.032, min: 0.015, max: 0.07, step: 0.002 },
      { key: 'swingDamping', labelZh: '钟摆阻尼', labelEn: 'Pendulum Damping', type: 'range', defaultValue: 8, min: 4, max: 18, step: 1 },
    ],
    designNotes: {
      intentZh: '以浓郁珊瑚红光晕（Silent · Muted）与温润琥珀光晕（Ring · Sound On）精准复现 iPhone Action Button 触感 HUD。',
      intentEn: 'Captures the lush crimson-to-amber ambient bloom, pendulum bell swing, and tactile elastic drag response of the iPhone Action Button HUD.',
      useCasesZh: ['全局通知静音开关 HUD', '音频轨道快速静音状态胶囊'],
      useCasesEn: ['System mute/ringer HUD pill', 'Quick audio mute status capsule'],
      engineeringZh: ['低阻尼角向弹簧模拟铃铛钟摆与声波弧淡入', '多层 WebGL2 光学胶囊支持弹性拖拽形变与实时色温光晕渐变'],
      engineeringEn: ['Under-damped angular spring drives bell swing and diagonal slash wipe', 'WebGL2 layered glass capsule supports elastic drag squash/stretch and reactive ambient bloom'],
    },
    html: '<canvas id="lg-ringer" class="lg-canvas"></canvas><canvas id="lg-ringer-fg" class="lg-fg"></canvas>',
    css: 'body { background: #efeff4; } .lg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; } .lg-fg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; pointer-events: none; }',
    js: `
      const canvas = document.getElementById('lg-ringer');
      const fgCanvas = document.getElementById('lg-ringer-fg');
      const fgCtx = fgCanvas.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(canvas);

      let silent = true;
      let dragging = false;
      let dragStartX = 0;
      let rawDragX = 0;

      const stateSpring = new FORMA.Spring(1, { stiffness: 250, damping: 23 });
      const bellAngle = new FORMA.Spring(0, { stiffness: 260, damping: 8 });
      const pillPop = new FORMA.Spring(1, { stiffness: 320, damping: 18 });
      const pullX = new FORMA.Spring(0, { stiffness: 280, damping: 22 });

      function toggleState() {
        silent = !silent;
        bellAngle.impulse(silent ? -15 : 17);
        pillPop.impulse(1.8);
      }

      FORMA.onUpdate(({ reason }) => {
        if (reason === 'reset') {
          silent = true;
          dragging = false;
          rawDragX = 0;
          stateSpring.snap(1);
          pullX.snap(0);
        }
      });

      canvas.addEventListener('pointerdown', (e) => {
        canvas.setPointerCapture(e.pointerId);
        dragging = true;
        dragStartX = e.clientX;
        rawDragX = 0;
      });
      canvas.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        rawDragX = e.clientX - dragStartX;
        pullX.set(FORMA.rubberBand(rawDragX, 54, 0.55));
      });
      window.addEventListener('pointerup', () => {
        if (!dragging) return;
        dragging = false;
        if (Math.abs(rawDragX) < 12 || Math.abs(rawDragX) > 32) {
          toggleState();
        }
        rawDragX = 0;
        pullX.set(0);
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
        document.body.style.background = dark ? '#050507' : '#efeff4';
        const silentCol = String(FORMA.params.accent || '#ff383c');
        const ringCol = '#ff9500';
        const refractMul = Number(FORMA.params.refract ?? 0.032) / 0.032;
        bellAngle.damping = Number(FORMA.params.swingDamping ?? 8);

        stateSpring.set(silent ? 1 : 0);
        const st = FORMA.clamp(stateSpring.step(dt), 0, 1);
        bellAngle.set(0);
        const ang = bellAngle.step(dt);
        pillPop.set(1);
        const sc = FORMA.clamp(pillPop.step(dt), 0.94, 1.07);
        const pxPull = pullX.step(dt);

        const S = Math.min(w / 560, h / 360);
        const cx = w * 0.5 + pxPull * 0.42;
        const cy = h * 0.5;
        const dragStretch = 1 + Math.min(0.18, Math.abs(pxPull) * 0.0038);
        const dragSquash = 1 / Math.sqrt(1 + Math.min(0.18, Math.abs(pxPull) * 0.0032));
        const pillW = 248 * S * sc;
        const pillH = 66 * S * sc;
        const iconX = cx - (pillW * dragStretch) * 0.5 + 34 * S;

        const rgbRed = FORMA.hexToRgbNorm(silentCol);
        const rgbAmb = FORMA.hexToRgbNorm(ringCol);
        const ar = Math.round(FORMA.lerp(rgbAmb[0], rgbRed[0], st) * 255);
        const ag = Math.round(FORMA.lerp(rgbAmb[1], rgbRed[1], st) * 255);
        const ab = Math.round(FORMA.lerp(rgbAmb[2], rgbRed[2], st) * 255);
        const activeCol = st > 0.5 ? silentCol : ringCol;
        const ambientBellRock = st < 0.5 ? Math.sin(elapsed * 5.2) * 0.08 : 0;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#efeff4';
          ctx.fillRect(0, 0, bw, bh);

          // Lush wide semantic ambient bloom around the entire pill
          const gBloom = ctx.createRadialGradient(cx - 10 * S, cy + 4 * S, 10 * S, cx - 6 * S, cy + 4 * S, 146 * S);
          gBloom.addColorStop(0, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (dark ? 0.36 : 0.28) + ')');
          gBloom.addColorStop(0.48, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (dark ? 0.16 : 0.13) + ')');
          gBloom.addColorStop(1, 'rgba(' + ar + ',' + ag + ',' + ab + ',0)');
          ctx.fillStyle = gBloom;
          ctx.fillRect(0, 0, bw, bh);
        });

        surface.renderLayers(
          [
            {
              x: cx,
              y: cy,
              w: pillW,
              h: pillH,
              r: pillH * 0.5,
              sx: dragStretch,
              sy: dragSquash,
              refract: 16 * refractMul,
              dispersion: 0.14,
              frost: 2.4,
              bevel: 18 * S,
              tintAlpha: dark ? 0.22 : 0.70,
              rimOutline: 0.34,
              shadowScale: 1.05,
              glowColor: activeCol,
              glowStrength: dark ? 0.90 : 0.86,
            },
          ],
          { dark, shadowMul: 1.0, shadowY: 11 * S }
        );

        // Foreground: tinted bell badge, pendulum bell, typography & status dot
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        // Soft semantic tinted circle behind bell
        fgCtx.beginPath();
        fgCtx.arc(iconX, cy, 20.5 * S, 0, Math.PI * 2);
        fgCtx.fillStyle = 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (dark ? 0.24 : 0.15) + ')';
        fgCtx.fill();

        // Acoustic vibration arcs (strong in Ring mode, faint ghost brackets in Silent)
        const waveAlpha = st < 0.65
          ? (1 - st / 0.65) * (0.50 + 0.50 * (Math.sin(elapsed * 6.5) * 0.5 + 0.5)) * 0.80
          : 0.22;
        fgCtx.save();
        fgCtx.strokeStyle = 'rgb(' + ar + ',' + ag + ',' + ab + ')';
        fgCtx.lineWidth = 1.75 * S;
        fgCtx.lineCap = 'round';
        fgCtx.globalAlpha = waveAlpha;
        for (let k = 0; k < 2; k++) {
          const rr = (13.2 + k * 4.4) * S;
          fgCtx.beginPath();
          fgCtx.arc(iconX, cy - 0.8 * S, rr, -0.22 * Math.PI, 0.22 * Math.PI);
          fgCtx.stroke();
          fgCtx.beginPath();
          fgCtx.arc(iconX, cy - 0.8 * S, rr, 0.78 * Math.PI, 1.22 * Math.PI);
          fgCtx.stroke();
        }
        fgCtx.restore();

        // Filled pendulum bell
        fgCtx.save();
        fgCtx.translate(iconX, cy - 9.5 * S);
        fgCtx.rotate(ang * 0.08 + ambientBellRock);
        fgCtx.translate(0, 9.5 * S);
        fgCtx.scale(S * 0.94, S * 0.94);
        fgCtx.fillStyle = 'rgb(' + ar + ',' + ag + ',' + ab + ')';
        fgCtx.beginPath();
        fgCtx.moveTo(0, -10.6);
        fgCtx.bezierCurveTo(6.4, -10.6, 7.8, -3.2, 8.6, 4.0);
        fgCtx.lineTo(10.8, 6.6);
        fgCtx.lineTo(-10.8, 6.6);
        fgCtx.lineTo(-8.6, 4.0);
        fgCtx.bezierCurveTo(-7.8, -3.2, -6.4, -10.6, 0, -10.6);
        fgCtx.closePath();
        fgCtx.fill();
        fgCtx.beginPath();
        fgCtx.arc(0, 9.2, 2.8, 0, Math.PI * 2);
        fgCtx.fill();
        fgCtx.restore();

        // Diagonal Silent slash
        if (st > 0.08) {
          const sp = FORMA.smoothstep(0.08, 0.92, st);
          const x0 = iconX - 11.2 * S;
          const y0 = cy - 11.2 * S;
          const x1 = x0 + 22.4 * S * sp;
          const y1 = y0 + 22.4 * S * sp;
          fgCtx.lineCap = 'round';
          fgCtx.strokeStyle = dark ? '#18181e' : '#ffffff';
          fgCtx.lineWidth = 4.8 * S;
          fgCtx.beginPath();
          fgCtx.moveTo(x0, y0);
          fgCtx.lineTo(x1, y1);
          fgCtx.stroke();

          fgCtx.strokeStyle = silentCol;
          fgCtx.lineWidth = 2.4 * S;
          fgCtx.beginPath();
          fgCtx.moveTo(x0, y0);
          fgCtx.lineTo(x1, y1);
          fgCtx.stroke();
        }

        // Labels
        const tx = iconX + 36 * S;
        fgCtx.textAlign = 'left';
        fgCtx.textBaseline = 'middle';
        fgCtx.fillStyle = dark ? '#f5f5f7' : '#111111';
        fgCtx.font = '700 ' + (16.5 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
        fgCtx.fillText(st > 0.5 ? 'Silent' : 'Ring', tx, cy - 8 * S);

        fgCtx.fillStyle = st > 0.5 ? silentCol : (dark ? '#fbbf24' : '#d97706');
        fgCtx.font = '500 ' + (11.5 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        fgCtx.fillText(st > 0.5 ? 'Muted' : 'Sound On', tx, cy + 10 * S);

        // Right semantic status dot
        fgCtx.beginPath();
        fgCtx.arc(cx + (pillW * dragStretch) * 0.5 - 24 * S, cy, 3.8 * S, 0, Math.PI * 2);
        fgCtx.fillStyle = 'rgb(' + ar + ',' + ag + ',' + ab + ')';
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
    summaryZh: '晶透磨砂圆角模块左侧内嵌双互锁热点链环，右侧配备原生 iOS 液态玻璃拨动开关；默认关闭态清透克制，点击开启瞬间双环磁吸咬合、3 柱信号亮起并绽放苹果绿光晕。',
    summaryEn: 'Crystal rounded-rect tile pairing twin hotspot chain rings on the left with a tactile iOS glass toggle on the right; starts calmly Off and magnetically interlocks on click with a 3-bar signal icon and lush Apple-green aura.',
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
      intentEn: 'Combines magnetically interlocking hotspot rings, live device signal readout, and a fluid iOS toggle switch in one floating Liquid Glass tile.',
      useCasesZh: ['控制中心连接模块开关', '网络与协作共享链路状态条'],
      useCasesEn: ['Control Center connectivity tile', 'Network tethering & link status toggle'],
      engineeringZh: ['过冲弹簧同步驱动双环磁吸咬合与开关滑块速度形变', '多层 WebGL2 反应式苹果绿环境光晕随开关态柔滑绽放'],
      engineeringEn: ['Overshooting spring synchronizes ring interlock gap and toggle thumb stretch', 'WebGL2 reactive emerald aura blooms smoothly with link state'],
    },
    html: '<canvas id="lg-hotspot" class="lg-canvas"></canvas><canvas id="lg-hotspot-fg" class="lg-fg"></canvas>',
    css: 'body { background: #ffffff; } .lg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; } .lg-fg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; pointer-events: none; }',
    js: `
      const canvas = document.getElementById('lg-hotspot');
      const fgCanvas = document.getElementById('lg-hotspot-fg');
      const fgCtx = fgCanvas.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(canvas);

      let linked = false;
      let dragging = false;
      let dragOnSwitch = false;
      let dragStartX = 0;
      let rawDx = 0;
      const linkSpring = new FORMA.Spring(0, { stiffness: 260, damping: 20 });

      FORMA.onUpdate(({ reason }) => {
        if (reason === 'reset') {
          linked = false;
          dragging = false;
          dragOnSwitch = false;
          linkSpring.snap(0);
        }
      });

      canvas.addEventListener('pointerdown', (e) => {
        canvas.setPointerCapture(e.pointerId);
        const rect = canvas.getBoundingClientRect();
        const S = Math.min(rect.width / 560, rect.height / 360);
        const swCenter = rect.width * 0.5 + 318 * 0.5 * S - 42 * S;
        const px = e.clientX - rect.left;
        dragging = true;
        dragOnSwitch = Math.abs(px - swCenter) <= 34 * S;
        dragStartX = e.clientX;
        rawDx = 0;
      });
      canvas.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        rawDx = e.clientX - dragStartX;
        if (dragOnSwitch) {
          if (rawDx > 16 && !linked) linked = true;
          else if (rawDx < -16 && linked) linked = false;
        }
      });
      window.addEventListener('pointerup', () => {
        if (!dragging) return;
        dragging = false;
        if (Math.abs(rawDx) < 18) {
          linked = !linked;
        }
        dragOnSwitch = false;
        rawDx = 0;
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
        document.body.style.background = dark ? '#050507' : '#ffffff';
        const accent = String(FORMA.params.accent || '#34c759');
        const refractMul = Number(FORMA.params.refract ?? 0.032) / 0.032;

        linkSpring.set(linked ? 1 : 0);
        const lk = FORMA.clamp(linkSpring.step(dt), 0, 1);

        const S = Math.min(w / 560, h / 360);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const pillW = 318 * S;
        const pillH = 78 * S;
        const cardR = 23 * S;

        const badgeX = cx - pillW * 0.5 + 46 * S;
        const gap = FORMA.lerp(11.5, 5.2, lk) * S;
        const ringAX = badgeX - gap;
        const ringBX = badgeX + gap;

        const swW = 48 * S;
        const swH = 28 * S;
        const swX = cx + pillW * 0.5 - 42 * S;
        const thumbTravel = (swW - swH) * 0.5;
        const thumbX = swX + FORMA.lerp(-thumbTravel, thumbTravel, lk);
        const thumbStretch = 1 + Math.min(0.24, Math.abs(linkSpring.velocity) * 0.048);

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#ffffff';
          ctx.fillRect(0, 0, bw, bh);

          // Lush Apple-green aura blooming around the entire tile when enabled
          if (lk > 0.02) {
            const rgbH = FORMA.hexToRgbNorm(accent);
            const r8 = Math.round(rgbH[0] * 255);
            const g8 = Math.round(rgbH[1] * 255);
            const b8 = Math.round(rgbH[2] * 255);
            const gHot = ctx.createRadialGradient(cx - 14 * S, cy + 4 * S, 12 * S, cx - 10 * S, cy + 4 * S, 168 * S);
            gHot.addColorStop(0, 'rgba(' + r8 + ',' + g8 + ',' + b8 + ',' + ((dark ? 0.34 : 0.24) * lk) + ')');
            gHot.addColorStop(0.55, 'rgba(' + r8 + ',' + g8 + ',' + b8 + ',' + ((dark ? 0.14 : 0.10) * lk) + ')');
            gHot.addColorStop(1, 'rgba(' + r8 + ',' + g8 + ',' + b8 + ',0)');
            ctx.fillStyle = gHot;
            ctx.fillRect(0, 0, bw, bh);
          }
        });

        surface.renderLayers(
          [
            {
              x: cx,
              y: cy,
              w: pillW,
              h: pillH,
              r: cardR,
              refract: 14 * refractMul,
              dispersion: 0.12,
              frost: 2.2,
              bevel: 18 * S,
              tintAlpha: dark ? 0.22 : 0.68,
              rimOutline: 0.34,
              shadowScale: 1.05,
              glowColor: accent,
              glowStrength: lk * (dark ? 0.85 : 0.80),
            },
          ],
          { dark, shadowMul: 1.0, shadowY: 11 * S }
        );

        // Foreground: crisp interlocking chain-ring badge, text readout & iOS switch
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        // Left chain-link translucent capsule badge
        const bwPill = 54 * S;
        const bhPill = 36 * S;
        fgCtx.beginPath();
        fgCtx.roundRect(badgeX - bwPill * 0.5, cy - bhPill * 0.5, bwPill, bhPill, 13 * S);
        fgCtx.fillStyle = lk > 0.5
          ? (dark ? 'rgba(52,199,89,0.24)' : 'rgba(52,199,89,0.16)')
          : (dark ? 'rgba(255,255,255,0.09)' : 'rgba(15,23,42,0.055)');
        fgCtx.fill();

        // Authentic horizontal interlocking iOS Personal Hotspot chain-link capsules
        const ringCol = lk > 0.5 ? accent : (dark ? 'rgba(245,245,247,0.48)' : '#94949c');
        const linkW = 19 * S;
        const linkH = 10.5 * S;
        fgCtx.strokeStyle = ringCol;
        fgCtx.lineWidth = 2.5 * S;
        fgCtx.lineCap = 'round';
        fgCtx.beginPath();
        fgCtx.roundRect(ringAX - linkW * 0.5, cy - linkH * 0.5, linkW, linkH, linkH * 0.5);
        fgCtx.stroke();
        fgCtx.beginPath();
        fgCtx.roundRect(ringBX - linkW * 0.5, cy - linkH * 0.5, linkW, linkH, linkH * 0.5);
        fgCtx.stroke();

        // Crisp white highlight across interlocked chain center when active
        if (lk > 0.55) {
          const pulse = 0.5 + 0.5 * Math.sin(elapsed * 5.0);
          fgCtx.beginPath();
          fgCtx.moveTo(badgeX - 4.0 * S, cy);
          fgCtx.lineTo(badgeX + 4.0 * S, cy);
          fgCtx.strokeStyle = dark ? '#86efac' : '#ffffff';
          fgCtx.lineWidth = (1.8 + pulse * 0.7) * S;
          fgCtx.globalAlpha = FORMA.clamp((lk - 0.55) * 1.9, 0, 0.92);
          fgCtx.stroke();
          fgCtx.globalAlpha = 1;
        }

        // Middle text stack
        const tx = badgeX + 38 * S;
        fgCtx.textAlign = 'left';
        fgCtx.textBaseline = 'middle';
        fgCtx.fillStyle = dark ? '#f5f5f7' : '#111111';
        fgCtx.font = '600 ' + (13.8 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';
        fgCtx.fillText('Personal Hotspot', tx, cy - 7.5 * S);

        if (lk > 0.5) {
          // 3-bar signal glyph + "2 Devices"
          for (let b = 0; b < 3; b++) {
            const barH = (4.0 + b * 2.6) * S;
            fgCtx.fillStyle = accent;
            fgCtx.beginPath();
            fgCtx.roundRect(tx + b * 3.8 * S, cy + 14 * S - barH, 2.3 * S, barH, 1.15 * S);
            fgCtx.fill();
          }
          fgCtx.fillStyle = dark ? '#4ade80' : '#16a34a';
          fgCtx.font = '600 ' + (10.8 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          fgCtx.fillText('2 Devices', tx + 15 * S, cy + 10.0 * S);
        } else {
          fgCtx.beginPath();
          fgCtx.arc(tx + 2.8 * S, cy + 10.0 * S, 2.4 * S, 0, Math.PI * 2);
          fgCtx.fillStyle = dark ? 'rgba(245,245,247,0.38)' : '#a1a1aa';
          fgCtx.fill();
          fgCtx.fillStyle = dark ? 'rgba(245,245,247,0.52)' : '#86868b';
          fgCtx.font = '500 ' + (10.8 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
          fgCtx.fillText('Off', tx + 9.5 * S, cy + 10.0 * S);
        }

        // Right native iOS pill toggle switch
        fgCtx.beginPath();
        fgCtx.roundRect(swX - swW * 0.5, cy - swH * 0.5, swW, swH, swH * 0.5);
        const rOff = dark ? 58 : 204;
        const gOff = dark ? 58 : 208;
        const bOff = dark ? 66 : 216;
        const rgb = FORMA.hexToRgbNorm(accent);
        const tr = Math.round(FORMA.lerp(rOff, rgb[0] * 255, lk));
        const tg = Math.round(FORMA.lerp(gOff, rgb[1] * 255, lk));
        const tb = Math.round(FORMA.lerp(bOff, rgb[2] * 255, lk));
        fgCtx.fillStyle = 'rgb(' + tr + ',' + tg + ',' + tb + ')';
        fgCtx.fill();

        // Glossy white thumb with velocity stretch
        const tW = 22.5 * S * thumbStretch;
        const tH = 22.5 * S;
        fgCtx.beginPath();
        fgCtx.roundRect(thumbX - tW * 0.5, cy - tH * 0.5, tW, tH, tH * 0.5);
        fgCtx.fillStyle = '#ffffff';
        fgCtx.shadowColor = 'rgba(0,0,0,0.18)';
        fgCtx.shadowBlur = 7 * S;
        fgCtx.shadowOffsetY = 2.2 * S;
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
    summaryZh: '悬浮水平液态玻璃专注图标栏（勿扰 / 工作 / 个人 / 睡眠），悬停滑移与连续拖拽驱动高折射色散凸面透镜掠过，联动下方状态胶囊并变换浓郁语义环境光晕。',
    summaryEn: 'Horizontal Liquid Glass Focus bar (Do Not Disturb, Work, Personal, Sleep) with a hover-gliding, draggable chromatic convex crystal lens, synced floating status capsule, and rich semantic ambient aura.',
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
      intentZh: '以极简水平四图标玻璃轨、真折射色散凸面晶镜与下方状态说明胶囊呈现 iOS Focus 模式切换体验。',
      intentEn: 'Distills iOS Focus switching into a sleek 4-glyph glass track with a chromatic-dispersive convex lens, continuous drag/hover glide, and synced status pill.',
      useCasesZh: ['系统专注模式快捷栏', '多工作区/上下文快速切换器'],
      useCasesEn: ['System Focus mode quick dock', 'Multi-workspace context switcher'],
      engineeringZh: ['三 Slot WebGL2 光学分层：顶层凸面晶镜折射底层 4 枚矢量图标，中层托盘与下层状态胶囊同步发光', '支持悬停即时预览、连续水平拖拽与点击锁定'],
      engineeringEn: ['Three-slot WebGL2 optical stack refracts baked Focus glyphs through a gliding convex lens', 'Supports instant hover-glide, continuous horizontal drag, and click lock'],
    },
    html: '<canvas id="lg-focus" class="lg-canvas"></canvas><canvas id="lg-focus-fg" class="lg-fg"></canvas>',
    css: 'body { background: #efeff4; } .lg-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; } .lg-fg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; pointer-events: none; }',
    js: `
      const canvas = document.getElementById('lg-focus');
      const fgCanvas = document.getElementById('lg-focus-fg');
      const fgCtx = fgCanvas.getContext('2d');
      const surface = new FORMA.LiquidGlassSurface(canvas);

      const MODES = [
        { id: 'dnd', label: 'Do Not Disturb', col: '#5856d6' },
        { id: 'work', label: 'Work', col: '#007aff' },
        { id: 'personal', label: 'Personal', col: '#af52de' },
        { id: 'sleep', label: 'Sleep', col: '#0ea5e9' },
      ];

      let selected = 0;
      let hoveredIdx = -1;
      let dragging = false;
      let dragX = 0;
      let lastShown = 0;
      const lensX = new FORMA.Spring(0, { stiffness: 300, damping: 23 });
      const lensScale = new FORMA.Spring(1, { stiffness: 360, damping: 20 });
      const statusPop = new FORMA.Spring(1, { stiffness: 300, damping: 21 });
      const auraR = new FORMA.Spring(88 / 255, { stiffness: 180, damping: 24 });
      const auraG = new FORMA.Spring(86 / 255, { stiffness: 180, damping: 24 });
      const auraB = new FORMA.Spring(214 / 255, { stiffness: 180, damping: 24 });
      let inited = false;

      function getLayout(w, h) {
        const S = Math.min(w / 560, h / 360);
        const barW = 324 * S;
        const barH = 66 * S;
        const cx = w * 0.5;
        const cy = h * 0.43;
        const pad = 12 * S;
        const slotW = (barW - pad * 2) / MODES.length;
        const startX = cx - barW * 0.5 + pad + slotW * 0.5;
        const statusW = 214 * S;
        const statusH = 36 * S;
        const statusY = cy + barH * 0.5 + 38 * S;
        return { S, barW, barH, cx, cy, pad, slotW, startX, statusW, statusH, statusY };
      }

      function isInCapsule(px, py, cx, cy, w, h) {
        const halfStraight = Math.max(0, (w - h) * 0.5);
        const dx = Math.max(0, Math.abs(px - cx) - halfStraight);
        return Math.hypot(dx, py - cy) <= h * 0.5;
      }

      function xToSlot(px, lay) {
        return FORMA.clamp(Math.floor((px - (lay.cx - lay.barW * 0.5 + lay.pad)) / lay.slotW), 0, MODES.length - 1);
      }

      function triggerChange(idx) {
        if (idx !== lastShown) {
          lastShown = idx;
          lensScale.impulse(1.3);
          statusPop.snap(0.84);
          statusPop.set(1);
        }
      }

      function drawFocusGlyph(ctx, id, x, y, S, col, active, dark) {
        ctx.save();
        ctx.translate(x, y);
        const sc = S * (active ? 1.08 : 0.94);
        ctx.scale(sc, sc);
        ctx.fillStyle = col;
        ctx.strokeStyle = col;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        if (id === 'dnd') {
          ctx.beginPath();
          ctx.arc(1.4, 0, 8.6, 0.34 * Math.PI, 1.72 * Math.PI);
          ctx.bezierCurveTo(-2.2, -4.0, -2.2, 4.0, 1.4 + Math.cos(0.34 * Math.PI) * 8.6, Math.sin(0.34 * Math.PI) * 8.6);
          ctx.closePath();
          ctx.fill();
        } else if (id === 'work') {
          ctx.beginPath();
          ctx.roundRect(-8.8, -4.8, 17.6, 12.6, 2.8);
          ctx.fill();
          ctx.lineWidth = 1.9;
          ctx.beginPath();
          ctx.roundRect(-3.8, -8.6, 7.6, 4.2, 1.6);
          ctx.stroke();
          ctx.fillStyle = dark ? '#18181e' : '#ffffff';
          ctx.beginPath();
          ctx.roundRect(-1.8, -0.3, 3.6, 2.2, 0.9);
          ctx.fill();
        } else if (id === 'personal') {
          ctx.beginPath();
          ctx.arc(0, -5.0, 3.9, 0, Math.PI * 2);
          ctx.fill();
          ctx.beginPath();
          ctx.moveTo(-8.2, 8.0);
          ctx.bezierCurveTo(-8.2, 2.0, -4.2, 0.2, 0, 0.2);
          ctx.bezierCurveTo(4.2, 0.2, 8.2, 2.0, 8.2, 8.0);
          ctx.closePath();
          ctx.fill();
        } else {
          ctx.lineWidth = 2.0;
          ctx.beginPath();
          ctx.moveTo(-9.4, -3.2);
          ctx.lineTo(-9.4, 7.0);
          ctx.moveTo(-9.4, 3.0);
          ctx.lineTo(9.4, 3.0);
          ctx.moveTo(9.4, 0.2);
          ctx.lineTo(9.4, 7.0);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(-5.2, -0.5, 2.3, 0, Math.PI * 2);
          ctx.fill();
          ctx.beginPath();
          ctx.roundRect(-1.4, -2.4, 9.8, 4.3, 2.0);
          ctx.fill();
        }
        ctx.restore();
      }

      FORMA.onUpdate(({ reason }) => {
        if (reason === 'reset') {
          selected = 0;
          hoveredIdx = -1;
          dragging = false;
          lastShown = 0;
        }
      });

      canvas.addEventListener('pointermove', (e) => {
        const r = canvas.getBoundingClientRect();
        const px = e.clientX - r.left;
        const py = e.clientY - r.top;
        const lay = getLayout(r.width, r.height);
        if (dragging) {
          const minX = lay.startX - 8 * lay.S;
          const maxX = lay.startX + (MODES.length - 1) * lay.slotW + 8 * lay.S;
          dragX = FORMA.clamp(px, minX, maxX);
          const idx = xToSlot(px, lay);
          selected = idx;
          hoveredIdx = idx;
          triggerChange(idx);
          return;
        }
        if (isInCapsule(px, py, lay.cx, lay.cy, lay.barW, lay.barH)) {
          const idx = xToSlot(px, lay);
          hoveredIdx = idx;
          triggerChange(idx);
        } else {
          if (hoveredIdx !== -1) {
            hoveredIdx = -1;
            triggerChange(selected);
          }
        }
      });
      canvas.addEventListener('pointerleave', () => {
        if (!dragging) {
          hoveredIdx = -1;
          triggerChange(selected);
        }
      });
      canvas.addEventListener('pointerdown', (e) => {
        const r = canvas.getBoundingClientRect();
        const px = e.clientX - r.left;
        const py = e.clientY - r.top;
        const lay = getLayout(r.width, r.height);
        const inBar = isInCapsule(px, py, lay.cx, lay.cy, lay.barW, lay.barH);
        const inStatus = isInCapsule(px, py, lay.cx, lay.statusY, lay.statusW, lay.statusH);
        if (!inBar && !inStatus) return;
        if (inBar) {
          canvas.setPointerCapture(e.pointerId);
          dragging = true;
          const minX = lay.startX - 8 * lay.S;
          const maxX = lay.startX + (MODES.length - 1) * lay.slotW + 8 * lay.S;
          dragX = FORMA.clamp(px, minX, maxX);
          const idx = xToSlot(px, lay);
          selected = idx;
          hoveredIdx = idx;
          triggerChange(idx);
          lensScale.impulse(1.5);
        } else {
          selected = (selected + 1) % MODES.length;
          hoveredIdx = -1;
          triggerChange(selected);
        }
      });
      window.addEventListener('pointerup', () => {
        if (!dragging) return;
        dragging = false;
        lensScale.impulse(0.8);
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
        document.body.style.background = dark ? '#050507' : '#efeff4';
        const accent = String(FORMA.params.accent || '#5856d6');
        const refractMul = Number(FORMA.params.refract ?? 0.034) / 0.034;
        const lay = getLayout(w, h);
        const S = lay.S;

        const activeIdx = dragging ? selected : (hoveredIdx >= 0 ? hoveredIdx : selected);
        const targetX = dragging ? dragX : (lay.startX + activeIdx * lay.slotW);
        if (!inited) {
          lensX.snap(targetX);
          inited = true;
        } else {
          lensX.set(targetX);
        }
        lensX.step(dt);
        lensScale.set(1);
        const ls = FORMA.clamp(lensScale.step(dt), 0.94, 1.12);
        statusPop.set(1);
        const sp = FORMA.clamp(statusPop.step(dt), 0.78, 1.06);

        const activeCol = activeIdx === 0 ? accent : MODES[activeIdx].col;
        const rgbF = FORMA.hexToRgbNorm(activeCol);
        auraR.set(rgbF[0]); auraG.set(rgbF[1]); auraB.set(rgbF[2]);
        const r8 = Math.round(FORMA.clamp(auraR.step(dt), 0, 1) * 255);
        const g8 = Math.round(FORMA.clamp(auraG.step(dt), 0, 1) * 255);
        const b8 = Math.round(FORMA.clamp(auraB.step(dt), 0, 1) * 255);

        const speedRatio = Math.min(0.32, Math.abs(lensX.velocity) * 0.00050 / Math.max(S, 0.5));
        const moveFactor = FORMA.clamp(speedRatio * 4.5 + (dragging ? 0.55 : 0), 0, 1);
        const stretchX = 1 + speedRatio;
        const stretchY = 1 / Math.sqrt(1 + speedRatio * 0.65);
        const lw = 54 * S * ls;
        const lh = (lay.barH - 12 * S);
        const stW = lay.statusW * (0.94 + 0.06 * sp);
        const stH = lay.statusH * (0.94 + 0.06 * sp);

        // Bake stage + lush semantic aura + all 4 Focus glyphs so the gliding WebGL2 convex lens optically refracts & RGB-disperses them
        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050507' : '#efeff4';
          ctx.fillRect(0, 0, bw, bh);

          const gIcon = ctx.createRadialGradient(lensX.value, lay.cy + 4 * S, 6 * S, lensX.value, lay.cy + 4 * S, 102 * S);
          gIcon.addColorStop(0, 'rgba(' + r8 + ',' + g8 + ',' + b8 + ',' + (dark ? 0.36 : 0.28) + ')');
          gIcon.addColorStop(0.55, 'rgba(' + r8 + ',' + g8 + ',' + b8 + ',' + (dark ? 0.14 : 0.10) + ')');
          gIcon.addColorStop(1, 'rgba(' + r8 + ',' + g8 + ',' + b8 + ',0)');
          ctx.fillStyle = gIcon;
          ctx.fillRect(0, 0, bw, bh);

          const gSt = ctx.createRadialGradient(lay.cx, lay.statusY + 4 * S, 4 * S, lay.cx, lay.statusY + 4 * S, 86 * S);
          gSt.addColorStop(0, 'rgba(' + r8 + ',' + g8 + ',' + b8 + ',' + (dark ? 0.22 : 0.16) + ')');
          gSt.addColorStop(1, 'rgba(' + r8 + ',' + g8 + ',' + b8 + ',0)');
          ctx.fillStyle = gSt;
          ctx.fillRect(0, 0, bw, bh);

          // Bake 4 Focus glyphs directly inside background so slot 0 convex lens bends & magnifies them in motion
          for (let i = 0; i < MODES.length; i++) {
            const ix = lay.startX + i * lay.slotW;
            const isAct = i === activeIdx;
            const col = isAct ? activeCol : (dark ? 'rgba(245,245,247,0.62)' : '#68686e');
            drawFocusGlyph(ctx, MODES[i].id, ix, lay.cy, S, col, isAct, dark);
          }
        });

        surface.renderLayers(
          [
            // Slot 0: Crystal convex magnifying lens (razor-sharp icon at rest, vivid Snell refraction & RGB prism in motion)
            {
              x: lensX.value,
              y: lay.cy,
              w: lw,
              h: lh,
              r: lh * 0.5,
              sx: stretchX,
              sy: stretchY,
              refract: (7 + moveFactor * 19) * refractMul,
              dispersion: 0.12 + moveFactor * 0.28,
              frost: 0.0,
              bevel: (9 + moveFactor * 10) * S,
              tintAlpha: dark ? 0.10 : 0.12,
              rimOutline: 0.34,
              shadowScale: 0.85,
              convexMag: 0.015 + moveFactor * 0.16,
              glowColor: activeCol,
              glowStrength: dark ? 0.68 : 0.58,
              sheenOffset: Math.sin(elapsed * 0.9) * 32 * S,
              sheenAlpha: 0.22,
            },
            // Slot 1: Main horizontal Focus bar
            {
              x: lay.cx,
              y: lay.cy,
              w: lay.barW,
              h: lay.barH,
              r: lay.barH * 0.5,
              refract: 11 * refractMul,
              dispersion: 0.09,
              frost: 0.0,
              bevel: 13 * S,
              tintAlpha: dark ? 0.16 : 0.16,
              rimOutline: 0.34,
              shadowScale: 1.0,
            },
            // Slot 2: Lower frosted status pill
            {
              x: lay.cx,
              y: lay.statusY,
              w: stW,
              h: stH,
              r: stH * 0.5,
              refract: 12 * refractMul,
              dispersion: 0.10,
              frost: 2.0,
              bevel: 14 * S,
              tintAlpha: dark ? 0.22 : 0.62,
              rimOutline: 0.34,
              shadowScale: 0.9,
              glowColor: activeCol,
              glowStrength: dark ? 0.42 : 0.34,
            },
          ],
          { dark, shadowMul: 1.0, shadowY: 10 * S }
        );

        // Foreground: crisp status pill content only (4 glyphs live inside WebGL optical stack!)
        fgCtx.save();
        fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fgCtx.clearRect(0, 0, w, h);

        fgCtx.save();
        fgCtx.translate(lay.cx, lay.statusY);
        fgCtx.scale(0.94 + 0.06 * sp, 0.94 + 0.06 * sp);
        const namePart = MODES[activeIdx].label;
        const suffixPart = ' · Focus On';
        fgCtx.font = '600 ' + (11.5 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        const w1 = fgCtx.measureText(namePart).width;
        fgCtx.font = '500 ' + (11.5 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        const w2 = fgCtx.measureText(suffixPart).width;
        const dotGap = 11.5 * S;
        const totalW = dotGap + w1 + w2;
        const sx0 = -totalW * 0.5;

        fgCtx.beginPath();
        fgCtx.arc(sx0 + 3.2 * S, 0, 3.2 * S, 0, Math.PI * 2);
        fgCtx.fillStyle = activeCol;
        fgCtx.fill();

        fgCtx.textAlign = 'left';
        fgCtx.textBaseline = 'middle';
        fgCtx.fillStyle = dark ? '#f5f5f7' : '#111111';
        fgCtx.font = '600 ' + (11.5 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        fgCtx.fillText(namePart, sx0 + dotGap, 0.5 * S);

        fgCtx.fillStyle = dark ? 'rgba(245,245,247,0.52)' : '#6e6e73';
        fgCtx.font = '500 ' + (11.5 * S).toFixed(1) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
        fgCtx.fillText(suffixPart, sx0 + dotGap + w1, 0.5 * S);
        fgCtx.restore();

        fgCtx.restore();
      });
    `,
  },
];
