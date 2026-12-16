import type { ComponentItem } from '../../engine/types';

// Zero-dependency WebGL2 spherical-dome optical liquid glass helper (true convex Snell refraction,
// vivid 5-band Cauchy chromatic dispersion, crystal-clear center, aqua caustic / obsidian Fresnel rim).
const CRYSTAL_GLASS_GL_HELPER = `
function createCrystalGlass(canvas) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const bgCanvas = document.createElement('canvas');
  const bgCtx = bgCanvas.getContext('2d');
  const gl = canvas.getContext('webgl2', { antialias: true, alpha: true, premultipliedAlpha: false });
  const isWebGL = Boolean(gl);
  const ctx2d = isWebGL ? null : canvas.getContext('2d');

  const VS = \`#version 300 es
  precision highp float;
  out vec2 vUv;
  void main() {
    vec2 pos[3] = vec2[](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));
    gl_Position = vec4(pos[gl_VertexID], 0.0, 1.0);
    vUv = pos[gl_VertexID] * 0.5 + 0.5;
  }\`;

  const FS = \`#version 300 es
  precision highp float;
  in vec2 vUv;
  out vec4 fragColor;

  uniform sampler2D uBgTex;
  uniform vec2 uResolution;
  uniform float uDark;
  uniform float uGlassDark;
  uniform float uSmoothK;
  uniform float uDomeDepth;
  uniform float uRefract;
  uniform float uDispersion;
  uniform float uTintAlpha;
  uniform float uRimTint;
  uniform float uRimGlow;
  uniform float uShadowAmt;
  uniform vec3 uTintColor;
  uniform vec3 uAccent;
  uniform vec3 uGlowColor;
  uniform float uGlowStrength;
  uniform int uCount;
  uniform vec4 uPosSize[8];
  uniform vec4 uMeta[8];

  float sdRoundBox(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + vec2(r);
    return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r;
  }

  float sdCircle(vec2 p, float r) {
    return length(p) - r;
  }

  float smin(float a, float b, float k) {
    if (k <= 0.0001) return min(a, b);
    float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
    return mix(b, a, h) - k * h * (1.0 - h);
  }

  float mapSDF(vec2 p) {
    float d = 1e5;
    for (int i = 0; i < 8; i++) {
      if (i >= uCount) break;
      vec4 ps = uPosSize[i];
      vec4 mt = uMeta[i];
      vec2 lp = p - ps.xy;
      lp.x /= max(mt.z, 0.5);
      float di = (mt.w > 0.5) ? sdCircle(lp, mt.x) : sdRoundBox(lp, ps.zw, mt.x);
      d = (i == 0) ? di : smin(d, di, uSmoothK);
    }
    return d;
  }

  vec2 calcNormal(vec2 p) {
    vec2 e = vec2(0.0014, 0.0);
    return normalize(vec2(
      mapSDF(p + e.xy) - mapSDF(p - e.xy),
      mapSDF(p + e.yx) - mapSDF(p - e.yx)
    ) + vec2(1e-6));
  }

  vec3 sampleBg(vec2 uv) {
    vec2 c = clamp(uv, vec2(0.001), vec2(0.999));
    return texture(uBgTex, vec2(c.x, 1.0 - c.y)).rgb;
  }

  // Crisp 5-band Cauchy spectral dispersion: keeps refracted blacks pitch-black and whites pure,
  // adding refined optical cyan/cobalt/amber fringes strictly on high-contrast curved bevels.
  vec3 sampleSpectrum(vec2 uv, vec2 shift, float disp) {
    vec2 ds = shift * disp * 0.46;
    vec3 cR = sampleBg(uv + shift - ds);
    vec3 cO = sampleBg(uv + shift - ds * 0.48);
    vec3 cG = sampleBg(uv + shift);
    vec3 cC = sampleBg(uv + shift + ds * 0.48);
    vec3 cB = sampleBg(uv + shift + ds);
    float r = cR.r * 0.62 + cO.r * 0.30 + cG.r * 0.08;
    float g = cO.g * 0.16 + cG.g * 0.68 + cC.g * 0.16;
    float b = cG.b * 0.08 + cC.b * 0.30 + cB.b * 0.62;
    vec3 res = vec3(r, g, b);
    float luma = dot(res, vec3(0.299, 0.587, 0.114));
    return clamp(mix(vec3(luma), res, 1.0 + disp * 0.14), 0.0, 1.0);
  }

  void main() {
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 p = (vUv - 0.5) * vec2(aspect, 1.0);
    float d = mapSDF(p);
    vec3 col = sampleBg(vUv);

    if (uGlassDark < 0.5) {
      if (uGlowStrength > 0.001) {
        float dAura = mapSDF(p + vec2(0.0, 0.010));
        float auraWide = exp(-max(dAura, 0.0) * 10.5) * uGlowStrength;
        float auraTight = exp(-max(d, 0.0) * 34.0) * uGlowStrength;
        if (uDark < 0.5) {
          col = mix(col, uGlowColor, clamp(auraWide * 0.30 + auraTight * 0.26, 0.0, 0.56));
        } else {
          col += uGlowColor * (auraWide * 0.28 + auraTight * 0.24);
        }
      }
      float dLift = mapSDF(p + vec2(0.0, 0.013));
      float liftSh = exp(-max(dLift, 0.0) * 28.0) * smoothstep(-0.003, 0.006, d);
      vec3 shCol = mix(vec3(0.68, 0.78, 0.90), vec3(0.0), uDark);
      col = mix(col, shCol, clamp(liftSh * uShadowAmt * mix(0.22, 0.42, uDark), 0.0, 0.46));
    } else {
      if (uGlowStrength > 0.001) {
        float tightAura = exp(-max(d, 0.0) * 24.0) * uGlowStrength;
        float softAura = exp(-max(d, 0.0) * 9.0) * uGlowStrength;
        if (uDark > 0.5) {
          col += uGlowColor * (tightAura * 0.24 + softAura * 0.12);
        } else {
          col = mix(col, uGlowColor, clamp(softAura * 0.22, 0.0, 0.34));
        }
      }
    }

    float aa = fwidth(d) * 1.15 + 0.0011;
    float inside = 1.0 - smoothstep(-aa, aa, d);

    if (inside > 0.001) {
      vec2 n = calcNormal(p);
      float depth = clamp(-d / max(uDomeDepth, 0.012), 0.0, 1.0);
      float edge = 1.0 - depth;
      float domeH = sqrt(max(1.0 - edge * edge, 0.02));

      // Smooth convex magnification profile: gentle barrel pull across center, steep Snell bevel at rim (no center inversion)
      float bevelProfile = pow(edge, 1.18) * (0.55 + 1.55 * pow(edge, 2.6));
      vec2 refractShift = -n * bevelProfile * uRefract / vec2(aspect, 1.0);
      vec3 refracted = sampleSpectrum(vUv, refractShift, uDispersion * (0.55 + 0.95 * edge));

      if (uGlassDark < 0.5) {
        float fresnel = pow(edge, 2.5);
        vec3 bodyTint = mix(uTintColor, vec3(0.10, 0.16, 0.24), uDark * 0.72);
        refracted = mix(refracted, bodyTint, clamp(uTintAlpha + fresnel * uRimTint, 0.0, 0.62));

        vec3 N3 = normalize(vec3(n * edge * 0.92, max(domeH, 0.22)));
        float topCatch = pow(max(dot(N3, normalize(vec3(-0.34, 0.66, 0.67))), 0.0), 34.0) * 0.70;
        float rimTop = pow(max(dot(n, normalize(vec2(-0.32, 0.95))), 0.0), 3.0) * pow(edge, 3.6) * 0.62;
        float rimBot = pow(max(dot(n, normalize(vec2(0.36, -0.93))), 0.0), 3.2) * pow(edge, 3.8) * 0.34;
        float causticRim = smoothstep(0.010, 0.001, -d) * uRimGlow;

        refracted += vec3(1.0) * (topCatch + rimTop + rimBot * 0.70);
        refracted += uAccent * (pow(edge, 3.2) * (0.12 + uRimTint * 0.28) + causticRim * 0.68);
        refracted += vec3(0.75, 0.96, 1.0) * causticRim * 0.32;

        float outerLip = smoothstep(0.0038, 0.0, abs(d));
        vec3 lipCol = mix(mix(uAccent, vec3(0.55, 0.86, 1.0), 0.45), vec3(0.85, 0.95, 1.0), uDark);
        refracted = mix(refracted, lipCol, outerLip * (0.28 + uRimGlow * 0.45));
      } else {
        vec3 obsidianBase = vec3(0.020, 0.025, 0.036);
        float topSheen = pow(clamp(n.y * 0.5 + 0.5, 0.0, 1.0), 2.6) * 0.14;
        vec3 obsCol = mix(obsidianBase, vec3(0.06, 0.09, 0.14), topSheen * pow(edge, 0.7));
        refracted = mix(obsCol, refracted * 0.22 + obsidianBase * 0.78, pow(edge, 3.5) * 0.36);

        float rimThin = smoothstep(0.0072, 0.0006, -d);
        float rimSoft = pow(edge, 5.2);
        float topSpec = pow(max(dot(n, normalize(vec2(-0.12, 0.99))), 0.0), 3.2) * pow(edge, 2.8);
        vec3 cyanRim = mix(uAccent, vec3(0.80, 0.94, 1.0), 0.36);
        refracted += cyanRim * (rimThin * (0.48 + uRimGlow * 0.25) + rimSoft * 0.16);
        refracted += vec3(0.88, 0.96, 1.0) * topSpec * 0.24;
      }

      col = mix(col, refracted, inside);
    }
    fragColor = vec4(col, 1.0);
  }\`;

  function hexRgb(hex) {
    const clean = String(hex || '#38bdf8').replace('#', '');
    const full = clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean;
    const n = parseInt(full, 16) || 0x38bdf8;
    return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
  }

  let prog = null, vao = null, tex = null;
  const uni = {};
  if (isWebGL) {
    const compile = (type, src) => {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return gl.getShaderParameter(sh, gl.COMPILE_STATUS) ? sh : null;
    };
    const vs = compile(gl.VERTEX_SHADER, VS);
    const fs = compile(gl.FRAGMENT_SHADER, FS);
    if (vs && fs) {
      prog = gl.createProgram();
      gl.attachShader(prog, vs);
      gl.attachShader(prog, fs);
      gl.linkProgram(prog);
      vao = gl.createVertexArray();
      tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      ['uBgTex','uResolution','uDark','uGlassDark','uSmoothK','uDomeDepth','uRefract','uDispersion',
       'uTintAlpha','uRimTint','uRimGlow','uShadowAmt','uTintColor','uAccent','uGlowColor','uGlowStrength','uCount','uPosSize','uMeta']
        .forEach(k => { uni[k] = gl.getUniformLocation(prog, k); });
    }
  }

  const state = { width: 1, height: 1, dpr, _lenses: [], _hitBoxes: null, _hitPad: 12, _dragging: false };
  const _compCursor = (window.getComputedStyle && window.getComputedStyle(canvas).cursor) || 'pointer';
  const _activeCursor = (_compCursor && _compCursor !== 'auto' && _compCursor !== 'default' && _compCursor !== 'none')
    ? _compCursor
    : 'pointer';
  canvas.style.cursor = 'default';

  state.hitTest = function(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    const px = clientX - rect.left;
    const py = clientY - rect.top;
    const pad = state._hitPad;
    if (state._hitBoxes && state._hitBoxes.length) {
      for (let i = 0; i < state._hitBoxes.length; i++) {
        const b = state._hitBoxes[i];
        if (px >= b.x - pad && px <= b.x + b.w + pad && py >= b.y - pad && py <= b.y + b.h + pad) return true;
      }
    }
    const list = state._lenses;
    for (let i = 0; i < list.length; i++) {
      const l = list[i];
      if (l.circle) {
        const r = (l.r || 20) + pad;
        const dx = px - l.x, dy = py - l.y;
        if (dx * dx + dy * dy <= r * r) return true;
      } else {
        const hw = (l.w || (l.r || 20) * 2) * 0.5 + pad;
        const hh = (l.h || (l.r || 20) * 2) * 0.5 + pad;
        if (Math.abs(px - l.x) <= hw && Math.abs(py - l.y) <= hh) return true;
      }
    }
    return false;
  };

  canvas.addEventListener('pointermove', (e) => {
    if (state._dragging) return;
    const desired = state.hitTest(e.clientX, e.clientY) ? _activeCursor : 'default';
    if (canvas.style.cursor !== desired) canvas.style.cursor = desired;
  }, true);
  canvas.addEventListener('pointerdown', (e) => {
    if (state._lenses.length > 0 && !state.hitTest(e.clientX, e.clientY)) {
      e.stopImmediatePropagation();
      return;
    }
    state._dragging = true;
    if (_activeCursor === 'grab') canvas.style.cursor = 'grabbing';
  }, true);
  canvas.addEventListener('pointerleave', () => { if (!state._dragging) canvas.style.cursor = 'default'; });
  window.addEventListener('pointerup', () => { state._dragging = false; });
  window.addEventListener('pointercancel', () => { state._dragging = false; });

  state.resize = function() {
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(1, Math.round(rect.width * dpr));
    const h = Math.max(1, Math.round(rect.height * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w; canvas.height = h;
      bgCanvas.width = w; bgCanvas.height = h;
    }
    state.width = rect.width || 1;
    state.height = rect.height || 1;
    return state;
  };

  state.bakeBackground = function(drawFn) {
    bgCtx.save();
    bgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    bgCtx.clearRect(0, 0, state.width, state.height);
    drawFn(bgCtx, state.width, state.height);
    bgCtx.restore();
    if (prog) {
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bgCanvas);
    }
  };

  state.render = function(lenses, cfg = {}) {
    state._lenses = Array.isArray(lenses) ? lenses : [];
    if (cfg.hitBoxes) state._hitBoxes = cfg.hitBoxes;
    if (typeof cfg.hitPad === 'number') state._hitPad = cfg.hitPad;
    const w = state.width, h = state.height, aspect = w / Math.max(h, 1);
    if (!prog) {
      if (!ctx2d) return;
      ctx2d.save();
      ctx2d.drawImage(bgCanvas, 0, 0);
      ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
      for (const l of lenses) {
        ctx2d.beginPath();
        if (l.circle) ctx2d.arc(l.x, l.y, l.r, 0, Math.PI * 2);
        else ctx2d.roundRect(l.x - l.w / 2, l.y - l.h / 2, l.w, l.h, l.r);
        ctx2d.fillStyle = cfg.glassDark ? 'rgba(6,8,14,0.92)' : 'rgba(205,236,255,0.28)';
        ctx2d.fill();
        ctx2d.strokeStyle = cfg.glassDark ? 'rgba(56,189,248,0.65)' : 'rgba(125,211,252,0.55)';
        ctx2d.lineWidth = 1.2;
        ctx2d.stroke();
      }
      ctx2d.restore();
      return;
    }
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.useProgram(prog);
    gl.bindVertexArray(vao);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.uniform1i(uni.uBgTex, 0);
    gl.uniform2f(uni.uResolution, canvas.width, canvas.height);
    gl.uniform1f(uni.uDark, cfg.dark ? 1.0 : 0.0);
    gl.uniform1f(uni.uGlassDark, cfg.glassDark ? 1.0 : 0.0);
    gl.uniform1f(uni.uSmoothK, cfg.smoothK ?? 0.028);
    gl.uniform1f(uni.uDomeDepth, cfg.domeDepth ?? 0.11);
    gl.uniform1f(uni.uRefract, cfg.refract ?? 0.065);
    gl.uniform1f(uni.uDispersion, cfg.dispersion ?? 0.34);
    gl.uniform1f(uni.uTintAlpha, cfg.tintAlpha ?? 0.03);
    gl.uniform1f(uni.uRimTint, cfg.rimTint ?? 0.22);
    gl.uniform1f(uni.uRimGlow, cfg.rimGlow ?? 0.20);
    gl.uniform1f(uni.uShadowAmt, cfg.shadowAmt ?? 0.72);
    const tc = hexRgb(cfg.tintColor || '#cceeff');
    gl.uniform3f(uni.uTintColor, tc[0], tc[1], tc[2]);
    const ac = hexRgb(cfg.accent || '#38bdf8');
    gl.uniform3f(uni.uAccent, ac[0], ac[1], ac[2]);
    const gc = hexRgb(cfg.glowColor || cfg.accent || '#7dd3fc');
    gl.uniform3f(uni.uGlowColor, gc[0], gc[1], gc[2]);
    gl.uniform1f(uni.uGlowStrength, cfg.glowStrength ?? 0.45);
    const count = Math.min(lenses.length, 8);
    gl.uniform1i(uni.uCount, count);
    const posData = new Float32Array(32);
    const metaData = new Float32Array(32);
    for (let i = 0; i < count; i++) {
      const l = lenses[i];
      const hw = ((l.w || l.r * 2) * 0.5) / h;
      const hh = ((l.h || l.r * 2) * 0.5) / h;
      posData[i * 4 + 0] = (l.x / w - 0.5) * aspect;
      posData[i * 4 + 1] = 0.5 - l.y / h;
      posData[i * 4 + 2] = hw;
      posData[i * 4 + 3] = hh;
      metaData[i * 4 + 0] = l.circle ? (l.r / h) : Math.min((l.r || 16) / h, Math.min(hw, hh));
      metaData[i * 4 + 1] = 3.0;
      metaData[i * 4 + 2] = l.stretchX || 1.0;
      metaData[i * 4 + 3] = l.circle ? 1.0 : 0.0;
    }
    gl.uniform4fv(uni.uPosSize, posData);
    gl.uniform4fv(uni.uMeta, metaData);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  state.resize();
  return state;
}
`;

export const MOTION_GROUP_01: ComponentItem[] = [
  // 1. motion-liquid-dock
  {
    slug: 'motion-liquid-dock',
    section: 'motion',
    group: 'webgl-glass',
    titleZh: '液态玻璃悬浮 Dock',
    titleEn: 'Liquid Glass Floating Dock',
    summaryZh: '纯白画廊舞台上的极简半透明 Dock 胶囊，内置四枚精致线框图标，WebGL2 水滴形光学透镜随指针丝滑游走并呈现清晰色散折射。',
    summaryEn: 'Pure white gallery floating dock pill with 4 crisp wireframe icons and a gliding WebGL2 spherical water-drop lens.',
    tags: ['WebGL2', '液态玻璃', '光学材质'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'refract', labelZh: '折射强度', labelEn: 'Refraction', type: 'range', defaultValue: 0.064, min: 0.02, max: 0.12, step: 0.002 },
      { key: 'dispersion', labelZh: '色散边缘', labelEn: 'Dispersion', type: 'range', defaultValue: 0.28, min: 0.04, max: 0.50, step: 0.02 },
      { key: 'stiffness', labelZh: '弹簧刚度', labelEn: 'Stiffness', type: 'range', defaultValue: 230, min: 120, max: 420, step: 10 },
    ],
    html: `<canvas id="cv" class="dock-cv"></canvas>`,
    css: `.dock-cv { width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; }`,
    js: `${CRYSTAL_GLASS_GL_HELPER}
      const canvas = document.getElementById('cv');
      const surface = createCrystalGlass(canvas);
      const idle = FORMA.createIdleController(canvas, 2800);

      const icons = ['compass', 'layers', 'sliders', 'sparkle'];
      const posSpring = new FORMA.Spring(0, { stiffness: 230, damping: 20 });
      let autoClock = -1.6;
      let autoIdx = 0;

      function updateIdx(e) {
        const rect = canvas.getBoundingClientRect();
        const scale = FORMA.clamp(Math.min(rect.width / 600, rect.height / 390), 0.76, 1.38);
        const dockW = Math.min(rect.width * 0.78, 444 * scale);
        const padX = dockW * 0.085;
        const left = (rect.width - dockW) * 0.5 + padX;
        const inner = dockW - padX * 2;
        const t = FORMA.clamp((e.clientX - rect.left - left) / inner, 0, 1);
        posSpring.set(t * (icons.length - 1));
        idle.markInput();
      }
      canvas.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' || e.buttons > 0) updateIdx(e); });
      canvas.addEventListener('pointerdown', updateIdx);
      window.addEventListener('resize', () => surface.resize());
      FORMA.onUpdate(({ params }) => { posSpring.stiffness = Number(params.stiffness) || 230; });

      function drawWireIcon(ctx, type, cx, cy, s, strokeCol) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.strokeStyle = strokeCol;
        ctx.fillStyle = strokeCol;
        ctx.lineWidth = Math.max(1.5, 1.95 * s);
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        if (type === 'compass') {
          ctx.beginPath();
          ctx.arc(0, 0, 12.6 * s, 0, Math.PI * 2);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(5.8 * s, -5.8 * s);
          ctx.lineTo(1.9 * s, 1.9 * s);
          ctx.lineTo(-5.8 * s, 5.8 * s);
          ctx.lineTo(-1.9 * s, -1.9 * s);
          ctx.closePath();
          ctx.stroke();
        } else if (type === 'layers') {
          ctx.beginPath();
          ctx.moveTo(0, -10.8 * s);
          ctx.lineTo(12.2 * s, -4.6 * s);
          ctx.lineTo(0, 1.5 * s);
          ctx.lineTo(-12.2 * s, -4.6 * s);
          ctx.closePath();
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(-12.2 * s, 1.6 * s);
          ctx.lineTo(0, 7.6 * s);
          ctx.lineTo(12.2 * s, 1.6 * s);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(-12.2 * s, 7.0 * s);
          ctx.lineTo(0, 13.0 * s);
          ctx.lineTo(12.2 * s, 7.0 * s);
          ctx.stroke();
        } else if (type === 'sliders') {
          const ys = [-7.6 * s, 0, 7.6 * s];
          const ks = [-3.6 * s, 4.6 * s, -2.0 * s];
          for (let i = 0; i < 3; i++) {
            const y = ys[i], kx = ks[i], kr = 2.6 * s;
            ctx.beginPath();
            ctx.moveTo(-11.8 * s, y);
            ctx.lineTo(kx - kr, y);
            ctx.moveTo(kx + kr, y);
            ctx.lineTo(11.8 * s, y);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(kx, y, kr, 0, Math.PI * 2);
            ctx.stroke();
          }
        } else if (type === 'sparkle') {
          ctx.beginPath();
          const rOut = 11.6 * s, rIn = 3.2 * s;
          ctx.moveTo(0, -rOut);
          ctx.quadraticCurveTo(rIn * 0.4, -rIn * 0.4, rOut, 0);
          ctx.quadraticCurveTo(rIn * 0.4, rIn * 0.4, 0, rOut);
          ctx.quadraticCurveTo(-rIn * 0.4, rIn * 0.4, -rOut, 0);
          ctx.quadraticCurveTo(-rIn * 0.4, -rIn * 0.4, 0, -rOut);
          ctx.closePath();
          ctx.fill();
          ctx.beginPath();
          ctx.arc(9.6 * s, -8.5 * s, 1.8 * s, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      FORMA.createLoop(({ dt, elapsed }) => {
        surface.resize();
        const w = surface.width, h = surface.height;
        const dark = FORMA.theme === 'dark';

        if (idle.idle) {
          autoClock += Math.max(0, dt);
          if (autoClock >= 1.25) {
            autoClock = 0;
            autoIdx = (autoIdx + 1) % icons.length;
            posSpring.set(autoIdx);
          }
        }
        const p = posSpring.step(dt);
        const s = FORMA.clamp(Math.min(w / 600, h / 390), 0.76, 1.38);
        const cx = w * 0.5;
        const cy = h * 0.52;
        const dockW = Math.min(w * 0.78, 444 * s);
        const dockH = 88 * s;
        const left = cx - dockW * 0.5;
        const padX = dockW * 0.085;
        const slotW = (dockW - padX * 2) / icons.length;
        const lensX = left + padX + slotW * (p + 0.5);

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#05070c' : '#ffffff';
          ctx.fillRect(0, 0, bw, bh);

          // Luminous aqua-sky gallery aura following active water drop
          const aura = ctx.createRadialGradient(lensX, cy + 4 * s, 10 * s, lensX, cy + 4 * s, 168 * s);
          if (dark) {
            aura.addColorStop(0, 'rgba(34, 211, 238, 0.28)');
            aura.addColorStop(0.55, 'rgba(56, 189, 248, 0.08)');
            aura.addColorStop(1, 'rgba(0, 0, 0, 0)');
          } else {
            aura.addColorStop(0, 'rgba(56, 189, 248, 0.36)');
            aura.addColorStop(0.45, 'rgba(186, 230, 253, 0.20)');
            aura.addColorStop(1, 'rgba(255, 255, 255, 0)');
          }
          ctx.fillStyle = aura;
          ctx.fillRect(0, 0, bw, bh);

          // Micro header: DOCK · 60FPS
          ctx.fillStyle = dark ? 'rgba(203, 213, 225, 0.48)' : 'rgba(100, 116, 139, 0.68)';
          ctx.font = '600 ' + Math.round(10.5 * s) + 'px "SF Mono", ui-monospace, monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('D O C K   ·   6 0 F P S', cx, cy - dockH * 0.5 - 30 * s);

          // Airy translucent dock capsule
          ctx.save();
          ctx.shadowColor = dark ? 'rgba(0, 0, 0, 0.48)' : 'rgba(148, 163, 184, 0.16)';
          ctx.shadowBlur = 24 * s;
          ctx.shadowOffsetY = 8 * s;
          ctx.beginPath();
          ctx.roundRect(left, cy - dockH * 0.5, dockW, dockH, dockH * 0.5);
          ctx.fillStyle = dark ? 'rgba(22, 26, 36, 0.76)' : 'rgba(245, 248, 252, 0.90)';
          ctx.fill();
          ctx.restore();

          ctx.beginPath();
          ctx.roundRect(left, cy - dockH * 0.5, dockW, dockH, dockH * 0.5);
          ctx.strokeStyle = dark ? 'rgba(255, 255, 255, 0.12)' : 'rgba(15, 23, 42, 0.06)';
          ctx.lineWidth = 1;
          ctx.stroke();

          // 4 crisp wireframe icons
          const iconCol = dark ? '#f1f5f9' : '#0c1018';
          icons.forEach((ic, i) => {
            const ix = left + padX + slotW * (i + 0.5);
            const prox = Math.max(0, 1 - Math.abs(i - p) * 1.15);
            drawWireIcon(ctx, ic, ix, cy, s * 1.10 * (1 + prox * 0.08), iconCol);
          });
        });

        const lensR = 46 * s;
        const stretch = 1 + Math.min(Math.abs(posSpring.velocity) * 0.032, 0.24);
        surface.render(
          [{ x: lensX, y: cy, r: lensR, stretchX: stretch, circle: true }],
          {
            dark,
            hitBoxes: [{ x: left, y: cy - dockH * 0.5, w: dockW, h: dockH }],
            domeDepth: (lensR / Math.max(h, 1)) * 0.86,
            refract: Number(FORMA.params.refract) || 0.064,
            dispersion: Number(FORMA.params.dispersion) || 0.28,
            tintAlpha: dark ? 0.04 : 0.025,
            rimTint: dark ? 0.20 : 0.24,
            rimGlow: 0.56,
            shadowAmt: 0.50,
            tintColor: '#bae6fd',
            accent: '#06b6d4',
            glowColor: '#38bdf8',
            glowStrength: dark ? 0.54 : 0.62,
          }
        );
      });
    `,
  },

  // 2. motion-segmented-capsule
  {
    slug: 'motion-segmented-capsule',
    section: 'motion',
    group: 'webgl-glass',
    titleZh: '液态玻璃分段胶囊',
    titleEn: 'Liquid Glass Segmented Capsule',
    summaryZh: '极简纯白画廊舞台上的三段液态玻璃控制胶囊，滑块带柔和冰蓝光晕与边缘物理 RGB 色散。',
    summaryEn: 'Minimalist gallery 3-tab segmented control with an ice-blue backlit WebGL2 refractive glass pill.',
    tags: ['WebGL2', '液态玻璃', '微交互'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'refract', labelZh: '折射强度', labelEn: 'Refraction', type: 'range', defaultValue: 0.052, min: 0.015, max: 0.10, step: 0.002 },
      { key: 'dispersion', labelZh: 'RGB 色散', labelEn: 'RGB Dispersion', type: 'range', defaultValue: 0.34, min: 0.04, max: 0.55, step: 0.02 },
      { key: 'accent', labelZh: '光晕色调', labelEn: 'Glow Hue', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `<canvas id="cv" class="seg-cv"></canvas>`,
    css: `.seg-cv { width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; }`,
    js: `${CRYSTAL_GLASS_GL_HELPER}
      const canvas = document.getElementById('cv');
      const surface = createCrystalGlass(canvas);
      const idle = FORMA.createIdleController(canvas, 3200);

      const labels = ['Optics', 'Motion', 'Spatial'];
      let active = 0;
      const spring = new FORMA.Spring(0, { stiffness: 220, damping: 19 });
      let autoClock = -1.8;

      function pick(e) {
        const rect = canvas.getBoundingClientRect();
        const s = FORMA.clamp(Math.min(rect.width / 600, rect.height / 390), 0.76, 1.38);
        const barW = Math.min(rect.width * 0.84, 492 * s);
        const left = (rect.width - barW) * 0.5;
        const idx = Math.floor(FORMA.clamp((e.clientX - rect.left - left) / barW, 0, 0.999) * labels.length);
        active = idx;
        spring.set(active);
        autoClock = 0;
        idle.markInput();
      }
      canvas.addEventListener('pointerdown', pick);
      canvas.addEventListener('pointermove', (e) => { if (e.buttons > 0) pick(e); });
      window.addEventListener('resize', () => surface.resize());
      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt, elapsed }) => {
        surface.resize();
        const w = surface.width, h = surface.height;
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#38bdf8');

        if (idle.idle) {
          autoClock += Math.max(0, dt);
          if (autoClock >= 1.55) {
            autoClock = 0;
            active = (active + 1) % labels.length;
            spring.set(active);
          }
        }
        const p = spring.step(dt);
        const s = FORMA.clamp(Math.min(w / 600, h / 390), 0.76, 1.38);
        const cx = w * 0.5, cy = h * 0.5;
        const barW = Math.min(w * 0.84, 492 * s);
        const barH = 78 * s;
        const left = cx - barW * 0.5;
        const segW = barW / labels.length;
        const lensX = left + segW * (p + 0.5);

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#05070c' : '#ffffff';
          ctx.fillRect(0, 0, bw, bh);

          // Luminous icy sky-blue ambient glow following active glass pill
          const g = ctx.createRadialGradient(lensX, cy + 3 * s, 10 * s, lensX, cy + 3 * s, 142 * s);
          if (dark) {
            g.addColorStop(0, accent + '48');
            g.addColorStop(0.55, accent + '16');
            g.addColorStop(1, 'rgba(0,0,0,0)');
          } else {
            g.addColorStop(0, 'rgba(125, 211, 252, 0.52)');
            g.addColorStop(0.48, 'rgba(186, 230, 253, 0.24)');
            g.addColorStop(1, 'rgba(255,255,255,0)');
          }
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, bw, bh);

          // Minimalist capsule track
          ctx.beginPath();
          ctx.roundRect(left, cy - barH * 0.5, barW, barH, barH * 0.5);
          ctx.fillStyle = dark ? 'rgba(22, 26, 36, 0.82)' : 'rgba(243, 246, 251, 0.94)';
          ctx.fill();
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.10)' : 'rgba(15,23,42,0.055)';
          ctx.lineWidth = 1;
          ctx.stroke();

          // Clean bold labels
          labels.forEach((txt, i) => {
            const x = left + segW * (i + 0.5);
            const isSel = Math.abs(i - p) < 0.45;
            ctx.fillStyle = isSel
              ? (dark ? '#ffffff' : '#080b12')
              : (dark ? 'rgba(226,232,240,0.72)' : '#1a202c');
            ctx.font = (isSel ? '600 ' : '500 ') + Math.round(19 * s) + 'px "SF Pro Text", -apple-system, sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(txt, x, cy + 0.5);
          });
        });

        const pillH = barH - 6 * s;
        const speed = Math.abs(spring.velocity);
        const stretch = 1 + Math.min(speed * 0.042, 0.30);
        surface.render(
          [{ x: lensX, y: cy, w: segW - 2 * s, h: pillH, r: pillH * 0.5, stretchX: stretch, circle: false }],
          {
            dark,
            hitBoxes: [{ x: left, y: cy - barH * 0.5, w: barW, h: barH }],
            domeDepth: (pillH * 0.32) / Math.max(h, 1),
            refract: (Number(FORMA.params.refract) || 0.052) * (1 + Math.min(speed * 0.14, 0.45)),
            dispersion: (Number(FORMA.params.dispersion) || 0.34) * (1 + Math.min(speed * 0.16, 0.55)),
            tintAlpha: dark ? 0.10 : 0.18,
            rimTint: dark ? 0.30 : 0.42,
            rimGlow: 0.42,
            shadowAmt: 0.65,
            tintColor: '#c7ecff',
            accent,
            glowColor: '#7dd3fc',
            glowStrength: dark ? 0.58 : 0.74,
          }
        );
      });
    `,
  },

  // 3. motion-liquid-magnifier
  {
    slug: 'motion-liquid-magnifier',
    section: 'motion',
    group: 'webgl-glass',
    titleZh: '液态玻璃轨道放大镜',
    titleEn: 'Orbital Liquid Magnifier',
    summaryZh: '纯白画廊舞台上绕轨滑行的球面 WebGL2 光学透镜，掠过居中排版与冷蓝光晕时展现通透放大与边缘色散。',
    summaryEn: 'Orbital spherical WebGL2 optical lens sweeping over clean editorial Optics typography with chromatic rim refraction.',
    tags: ['WebGL2', '液态玻璃', '光学材质'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'radius', labelZh: '透镜半径', labelEn: 'Lens Radius', type: 'range', defaultValue: 68, min: 40, max: 96, step: 2, unit: 'px' },
      { key: 'refract', labelZh: '折射倍率', labelEn: 'Refraction', type: 'range', defaultValue: 0.095, min: 0.03, max: 0.15, step: 0.002 },
      { key: 'dispersion', labelZh: '色散边缘', labelEn: 'Dispersion', type: 'range', defaultValue: 0.48, min: 0.05, max: 0.70, step: 0.02 },
    ],
    html: `<canvas id="cv" class="mag-cv"></canvas>`,
    css: `.mag-cv { width: 100%; height: 100%; display: block; cursor: grab; touch-action: none; } .mag-cv:active { cursor: grabbing; }`,
    js: `${CRYSTAL_GLASS_GL_HELPER}
      const canvas = document.getElementById('cv');
      const surface = createCrystalGlass(canvas);
      const idle = FORMA.createIdleController(canvas, 2200);

      const xSpring = new FORMA.Spring(0.55, { stiffness: 170, damping: 20 });
      const ySpring = new FORMA.Spring(0.47, { stiffness: 170, damping: 20 });

      function move(e) {
        const rect = canvas.getBoundingClientRect();
        xSpring.set(FORMA.clamp((e.clientX - rect.left) / rect.width, 0.14, 0.86));
        ySpring.set(FORMA.clamp((e.clientY - rect.top) / rect.height, 0.18, 0.82));
        idle.markInput();
      }
      canvas.addEventListener('pointerdown', move);
      canvas.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' || e.buttons > 0) move(e); });
      window.addEventListener('resize', () => surface.resize());
      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt, elapsed }) => {
        surface.resize();
        const w = surface.width, h = surface.height;
        const dark = FORMA.theme === 'dark';
        const s = FORMA.clamp(Math.min(w / 600, h / 400), 0.74, 1.38);

        if (idle.idle) {
          const orbitRx = Math.min(0.18, (96 * s) / Math.max(w, 1));
          const orbitRy = Math.min(0.12, (42 * s) / Math.max(h, 1));
          xSpring.set(0.5 + Math.cos(elapsed * 1.1 - 0.65) * orbitRx);
          ySpring.set(0.5 + Math.sin(elapsed * 1.1 - 0.65) * orbitRy);
        }
        const lx = xSpring.step(dt) * w;
        const ly = ySpring.step(dt) * h;
        const cx = w * 0.5, cy = h * 0.5;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#05070c' : '#ffffff';
          ctx.fillRect(0, 0, bw, bh);

          // Ultra-delicate concentric optical calibration rings & crosshairs
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.065)' : 'rgba(15,23,42,0.05)';
          ctx.lineWidth = 1;
          [134 * s, 194 * s].forEach((rad) => {
            ctx.beginPath();
            ctx.arc(cx, cy, rad, 0, Math.PI * 2);
            ctx.stroke();
          });
          ctx.beginPath();
          ctx.moveTo(cx - 220 * s, cy); ctx.lineTo(cx + 220 * s, cy);
          ctx.moveTo(cx, cy - 220 * s); ctx.lineTo(cx, cy + 220 * s);
          ctx.stroke();

          // Rich luminous cobalt-periwinkle orb centered behind "Optics"
          const orbX = cx + 16 * s, orbY = cy - 4 * s;
          const orb = ctx.createRadialGradient(orbX, orbY, 10 * s, orbX, orbY, 124 * s);
          if (dark) {
            orb.addColorStop(0, 'rgba(59, 130, 246, 0.58)');
            orb.addColorStop(0.52, 'rgba(96, 165, 250, 0.22)');
            orb.addColorStop(1, 'rgba(0, 0, 0, 0)');
          } else {
            orb.addColorStop(0, 'rgba(79, 146, 255, 0.56)');
            orb.addColorStop(0.48, 'rgba(147, 197, 253, 0.28)');
            orb.addColorStop(1, 'rgba(255, 255, 255, 0)');
          }
          ctx.fillStyle = orb;
          ctx.fillRect(0, 0, bw, bh);

          // Centered bold editorial wordmark: Optics
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = dark ? '#f8fafc' : '#080a0f';
          ctx.font = '800 ' + Math.round(78 * s) + 'px "SF Pro Display", -apple-system, sans-serif';
          ctx.fillText('Optics', cx, cy - 6 * s);

          // Micro technical subtitle
          ctx.fillStyle = dark ? 'rgba(148,163,184,0.72)' : 'rgba(100,116,139,0.76)';
          ctx.font = '600 ' + Math.round(10.5 * s) + 'px "SF Mono", ui-monospace, monospace';
          ctx.fillText('R E F R A C T I O N   ·   1 . 5 2   I O R', cx, cy + 68 * s);
        });

        const baseR = (Number(FORMA.params.radius) || 64) * s;
        surface.render(
          [{ x: lx, y: ly, r: baseR, circle: true }],
          {
            dark,
            domeDepth: (baseR / Math.max(h, 1)) * 1.15,
            refract: (Number(FORMA.params.refract) || 0.095) * 0.72,
            dispersion: (Number(FORMA.params.dispersion) || 0.48) * 0.72,
            tintAlpha: dark ? 0.04 : 0.015,
            rimTint: dark ? 0.16 : 0.18,
            rimGlow: 0.22,
            shadowAmt: 0.55,
            tintColor: '#dbeafe',
            accent: '#3b82f6',
            glowColor: '#93c5fd',
            glowStrength: dark ? 0.42 : 0.34,
          }
        );
      });
    `,
  },

  // 4. motion-dynamic-island
  {
    slug: 'motion-dynamic-island',
    section: 'motion',
    group: 'webgl-glass',
    titleZh: '灵动岛液态融合',
    titleEn: 'Dynamic Island Metaball Fusion',
    summaryZh: '暗黑 OLED 黑曜液态灵动岛与伴生圆环通过 WebGL2 SDF 融球算法丝滑分离与合体，呈现冰蓝高光轮廓与实时波形。',
    summaryEn: 'Dark OLED obsidian Dynamic Island splitting and fusing smoothly with a satellite ring via WebGL2 SDF smooth-min.',
    tags: ['WebGL2', '液态玻璃', '暗黑质感'],
    isNew: true,
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    usesWebGL: true,
    params: [
      { key: 'smoothK', labelZh: '融合黏度', labelEn: 'Fusion SmoothK', type: 'range', defaultValue: 0.046, min: 0.018, max: 0.085, step: 0.002 },
      { key: 'refract', labelZh: '折射强度', labelEn: 'Refraction', type: 'range', defaultValue: 0.042, min: 0.015, max: 0.085, step: 0.002 },
      { key: 'accent', labelZh: '轮廓光色', labelEn: 'Rim Glow', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `<div class="di-wrap"><canvas id="cv" class="di-cv"></canvas><canvas id="hud" class="di-hud"></canvas></div>`,
    css: `
      .di-wrap { position: relative; width: 100%; height: 100%; overflow: hidden; background: #050608; }
      .di-cv { width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; }
      .di-hud { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; display: block; }
    `,
    js: `${CRYSTAL_GLASS_GL_HELPER}
      const canvas = document.getElementById('cv');
      const hud = document.getElementById('hud');
      const hctx = hud.getContext('2d');
      const surface = createCrystalGlass(canvas);
      const idle = FORMA.createIdleController(canvas, 3400);

      let pinnedSplit = false;
      let hovered = false;
      const splitSpring = new FORMA.Spring(0, { stiffness: 175, damping: 19 });
      let autoClock = -2.2;

      canvas.addEventListener('pointermove', (e) => {
        const rect = canvas.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width;
        const ny = (e.clientY - rect.top) / rect.height;
        const isOver = Math.abs(nx - 0.5) < 0.34 && Math.abs(ny - 0.5) < 0.24;
        if (isOver !== hovered) {
          hovered = isOver;
          if (!pinnedSplit) splitSpring.set(hovered ? 0.85 : 0);
        }
        idle.markInput();
      });
      canvas.addEventListener('pointerleave', () => {
        hovered = false;
        if (!pinnedSplit) splitSpring.set(0);
      });
      canvas.addEventListener('click', () => {
        pinnedSplit = !pinnedSplit;
        splitSpring.set(pinnedSplit ? 1 : 0);
        autoClock = 0;
        idle.markInput();
      });
      window.addEventListener('resize', () => surface.resize());
      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt, elapsed }) => {
        surface.resize();
        const w = surface.width, h = surface.height, dpr = surface.dpr;
        if (hud.width !== Math.round(w * dpr) || hud.height !== Math.round(h * dpr)) {
          hud.width = Math.round(w * dpr);
          hud.height = Math.round(h * dpr);
        }
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#38bdf8');
        const s = FORMA.clamp(Math.min(w / 600, h / 390), 0.74, 1.38);

        if (idle.idle) {
          autoClock += Math.max(0, dt);
          if (autoClock >= 2.2) {
            autoClock = 0;
            pinnedSplit = !pinnedSplit;
            splitSpring.set(pinnedSplit ? 1 : 0);
          }
        }
        const sp = FORMA.clamp(splitSpring.step(dt), -0.06, 1.08);
        const cx = w * 0.5, cy = h * 0.5;
        const mainW = FORMA.lerp(248, 258, Math.max(0, sp)) * s;
        const pillH = 56 * s;
        const mainX = cx - sp * 32 * s;
        const satX = mainX + mainW * 0.5 + FORMA.lerp(-28, 44, sp) * s;
        const satR = FORMA.lerp(21, 26, FORMA.clamp(sp, 0, 1)) * s;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#050608' : '#f1f5f9';
          ctx.fillRect(0, 0, bw, bh);

          // Restrained focused cold-cyan OLED halo closely hugging island & satellite
          const g1 = ctx.createRadialGradient(mainX, cy, 8 * s, mainX, cy, 148 * s);
          g1.addColorStop(0, accent + (dark ? '1c' : '1a'));
          g1.addColorStop(0.55, accent + (dark ? '07' : '05'));
          g1.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = g1;
          ctx.fillRect(0, 0, bw, bh);

          if (sp > 0.12) {
            const g2 = ctx.createRadialGradient(satX, cy, 3 * s, satX, cy, 66 * s);
            g2.addColorStop(0, accent + (dark ? '20' : '16'));
            g2.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.fillStyle = g2;
            ctx.fillRect(0, 0, bw, bh);
          }
        });

        surface.render(
          [
            { x: mainX, y: cy, w: mainW, h: pillH, r: pillH * 0.5, circle: false },
            { x: satX, y: cy, r: satR, circle: true },
          ],
          {
            dark,
            glassDark: true,
            smoothK: Number(FORMA.params.smoothK) || 0.046,
            domeDepth: (pillH * 0.52) / Math.max(h, 1),
            refract: Number(FORMA.params.refract) || 0.042,
            dispersion: 0.18,
            rimGlow: 0.15,
            accent,
            glowColor: accent,
            glowStrength: dark ? 0.42 : 0.35,
          }
        );

        // Crisp luminous OLED HUD overlay inside the obsidian metaball
        hctx.save();
        hctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        hctx.clearRect(0, 0, w, h);

        const leftEdge = mainX - mainW * 0.5;
        const dotX = leftEdge + 24 * s;
        const dotG = hctx.createRadialGradient(dotX, cy, 1, dotX, cy, 9 * s);
        dotG.addColorStop(0, '#ffffff');
        dotG.addColorStop(0.38, accent);
        dotG.addColorStop(1, 'rgba(0,0,0,0)');
        hctx.fillStyle = dotG;
        hctx.beginPath();
        hctx.arc(dotX, cy, 9 * s, 0, Math.PI * 2);
        hctx.fill();

        hctx.fillStyle = '#e0f2fe';
        hctx.beginPath();
        hctx.arc(dotX, cy, 3.0 * s, 0, Math.PI * 2);
        hctx.fill();

        hctx.textAlign = 'left';
        hctx.textBaseline = 'middle';
        hctx.fillStyle = 'rgba(240, 249, 255, 0.90)';
        hctx.font = '600 ' + Math.round(12 * s) + 'px "SF Mono", ui-monospace, monospace';
        hctx.fillText('LIVE', dotX + 11 * s, cy + 0.5);

        const waveX = mainX + mainW * 0.5 - 38 * s;
        const barCount = 7;
        for (let i = 0; i < barCount; i++) {
          const offset = i - (barCount - 1) * 0.5;
          const env = 1 - Math.abs(offset) / 4.2;
          const bhBar = (5.0 + (Math.sin(elapsed * 5.6 + i * 1.15) * 0.5 + 0.5) * 15 * env) * s;
          hctx.fillStyle = i % 2 === 0 ? 'rgba(224, 242, 254, 0.92)' : accent;
          hctx.beginPath();
          hctx.roundRect(waveX + offset * 4.8 * s - 1.2 * s, cy - bhBar * 0.5, 2.4 * s, bhBar, 1.2 * s);
          hctx.fill();
        }

        const satAlpha = FORMA.clamp((sp - 0.30) / 0.50, 0, 1);
        if (satAlpha > 0.02) {
          hctx.save();
          hctx.globalAlpha = satAlpha;
          hctx.strokeStyle = 'rgba(186, 230, 253, 0.84)';
          hctx.lineWidth = Math.max(1.2, 1.45 * s);
          hctx.beginPath();
          hctx.arc(satX, cy, 8.0 * s, 0, Math.PI * 2);
          hctx.stroke();

          hctx.fillStyle = '#e0f2fe';
          hctx.beginPath();
          hctx.arc(satX, cy, 2.5 * s, 0, Math.PI * 2);
          hctx.fill();
          hctx.restore();
        }

        hctx.restore();
      });
    `,
  },

  // 5. motion-dual-droplet
  {
    slug: 'motion-dual-droplet',
    section: 'motion',
    group: 'webgl-glass',
    titleZh: '双液滴光学透镜',
    titleEn: 'Dual Droplet Optical Lens',
    summaryZh: '纯白画廊舞台上两颗澄澈 WebGL2 水滴在精致排版之上绕轨融合与分裂，边缘呈现通透折射与 RGB 色散。',
    summaryEn: 'Two crystal-clear WebGL2 water droplets orbiting and fusing via smooth-min over clean Liquid typography.',
    tags: ['WebGL2', '液态玻璃', '光学材质'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'smoothK', labelZh: '融球融合度', labelEn: 'Smooth-Min K', type: 'range', defaultValue: 0.038, min: 0.012, max: 0.085, step: 0.002 },
      { key: 'refract', labelZh: '折射强度', labelEn: 'Refraction', type: 'range', defaultValue: 0.098, min: 0.03, max: 0.15, step: 0.002 },
      { key: 'dispersion', labelZh: '色散边缘', labelEn: 'Dispersion', type: 'range', defaultValue: 0.48, min: 0.05, max: 0.70, step: 0.02 },
    ],
    html: `<canvas id="cv" class="dd-cv"></canvas>`,
    css: `.dd-cv { width: 100%; height: 100%; display: block; cursor: grab; touch-action: none; } .dd-cv:active { cursor: grabbing; }`,
    js: `${CRYSTAL_GLASS_GL_HELPER}
      const canvas = document.getElementById('cv');
      const surface = createCrystalGlass(canvas);
      const idle = FORMA.createIdleController(canvas, 2200);

      const px = new FORMA.Spring(0.48, { stiffness: 165, damping: 18 });
      const py = new FORMA.Spring(0.49, { stiffness: 165, damping: 18 });

      function onMove(e) {
        const rect = canvas.getBoundingClientRect();
        px.set(FORMA.clamp((e.clientX - rect.left) / rect.width, 0.16, 0.84));
        py.set(FORMA.clamp((e.clientY - rect.top) / rect.height, 0.20, 0.80));
        idle.markInput();
      }
      canvas.addEventListener('pointerdown', onMove);
      canvas.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' || e.buttons > 0) onMove(e); });
      window.addEventListener('resize', () => surface.resize());
      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt, elapsed }) => {
        surface.resize();
        const w = surface.width, h = surface.height;
        const dark = FORMA.theme === 'dark';
        const s = FORMA.clamp(Math.min(w / 600, h / 400), 0.74, 1.38);

        if (idle.idle) {
          px.set(0.5 + Math.cos(elapsed * 0.92 - 0.5) * Math.min(0.06, (34 * s) / Math.max(w, 1)));
          py.set(0.5 + Math.sin(elapsed * 1.15 - 0.5) * Math.min(0.04, (18 * s) / Math.max(h, 1)));
        }
        const x1 = px.step(dt) * w;
        const y1 = py.step(dt) * h;
        const orbDist = (78 + Math.sin(elapsed * 1.55 - 0.4) * 38) * s;
        const ang = elapsed * 0.95 - 0.15;
        const x2 = x1 + Math.cos(ang) * orbDist;
        const y2 = y1 + Math.sin(ang) * orbDist * 0.48;
        const cx = w * 0.5, cy = h * 0.5;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#05070c' : '#ffffff';
          ctx.fillRect(0, 0, bw, bh);

          // Rich ambient cobalt-periwinkle radial glow behind typography
          const orb = ctx.createRadialGradient(cx, cy, 12 * s, cx, cy, 152 * s);
          if (dark) {
            orb.addColorStop(0, 'rgba(56, 189, 248, 0.40)');
            orb.addColorStop(0.55, 'rgba(59, 130, 246, 0.16)');
            orb.addColorStop(1, 'rgba(0,0,0,0)');
          } else {
            orb.addColorStop(0, 'rgba(92, 158, 255, 0.52)');
            orb.addColorStop(0.50, 'rgba(156, 206, 255, 0.24)');
            orb.addColorStop(1, 'rgba(255,255,255,0)');
          }
          ctx.fillStyle = orb;
          ctx.fillRect(0, 0, bw, bh);

          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = dark ? '#f8fafc' : '#080a0f';
          ctx.font = '800 ' + Math.round(82 * s) + 'px "SF Pro Display", -apple-system, sans-serif';
          ctx.fillText('Liquid', cx, cy - 6 * s);

          ctx.fillStyle = dark ? 'rgba(148,163,184,0.72)' : 'rgba(100,116,139,0.76)';
          ctx.font = '600 ' + Math.round(10.5 * s) + 'px "SF Mono", ui-monospace, monospace';
          ctx.fillText('O P T I C A L   S D F', cx, cy + 60 * s);
        });

        const r1 = 62 * s;
        const r2 = 34 * s;
        surface.render(
          [
            { x: x1, y: y1, r: r1, circle: true },
            { x: x2, y: y2, r: r2, circle: true },
          ],
          {
            dark,
            smoothK: Number(FORMA.params.smoothK) || 0.038,
            domeDepth: (r1 / Math.max(h, 1)) * 1.15,
            refract: (Number(FORMA.params.refract) || 0.098) * 0.68,
            dispersion: (Number(FORMA.params.dispersion) || 0.48) * 0.68,
            tintAlpha: dark ? 0.04 : 0.015,
            rimTint: dark ? 0.18 : 0.20,
            rimGlow: 0.22,
            shadowAmt: 0.52,
            tintColor: '#d0eaff',
            accent: '#38bdf8',
            glowColor: '#93c5fd',
            glowStrength: dark ? 0.44 : 0.38,
          }
        );
      });
    `,
  },

  // 6. motion-fluid-toggle
  {
    slug: 'motion-fluid-toggle',
    section: 'motion',
    group: 'webgl-glass',
    titleZh: '液态玻璃流体开关',
    titleEn: 'Fluid Glass Toggle',
    summaryZh: '纯白画廊舞台上的精密刻度液态玻璃拨动开关，透明折射玻璃滑块随速度果冻拉伸，开启时涌现钴蓝辉光。',
    summaryEn: 'Precision vernier-ticked fluid glass toggle switch with transparent refractive thumb & cobalt glow.',
    tags: ['WebGL2', '液态玻璃', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'stiffness', labelZh: '果冻弹力', labelEn: 'Jelly Stiffness', type: 'range', defaultValue: 250, min: 140, max: 420, step: 10 },
      { key: 'refract', labelZh: '折射强度', labelEn: 'Refraction', type: 'range', defaultValue: 0.084, min: 0.02, max: 0.13, step: 0.002 },
      { key: 'accent', labelZh: '开启配色', labelEn: 'Active Color', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `<canvas id="cv" class="tg-cv"></canvas>`,
    css: `.tg-cv { width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; }`,
    js: `${CRYSTAL_GLASS_GL_HELPER}
      const canvas = document.getElementById('cv');
      const surface = createCrystalGlass(canvas);
      const idle = FORMA.createIdleController(canvas, 3200);

      let on = false;
      let hoverPreview = false;
      const spring = new FORMA.Spring(0, { stiffness: 250, damping: 16 });
      let autoClock = -1.9;

      canvas.addEventListener('pointermove', (e) => {
        const rect = canvas.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width;
        const ny = (e.clientY - rect.top) / rect.height;
        const overRight = nx > 0.50 && nx < 0.72 && Math.abs(ny - 0.5) < 0.22;
        if (overRight && !on && !hoverPreview) {
          hoverPreview = true;
          spring.set(1);
          idle.markInput();
        } else if (!overRight && hoverPreview && !on) {
          hoverPreview = false;
          spring.set(0);
        }
      });
      canvas.addEventListener('pointerleave', () => {
        if (hoverPreview && !on) {
          hoverPreview = false;
          spring.set(0);
        }
      });
      canvas.addEventListener('pointerdown', () => {
        if (hoverPreview && !on) {
          hoverPreview = false;
          on = false;
          spring.set(0);
        } else {
          on = !on;
          hoverPreview = false;
          spring.set(on ? 1 : 0);
        }
        autoClock = 0;
        idle.markInput();
      });
      window.addEventListener('resize', () => surface.resize());
      FORMA.onUpdate(({ params }) => { spring.stiffness = Number(params.stiffness) || 250; });

      FORMA.createLoop(({ dt, elapsed }) => {
        surface.resize();
        const w = surface.width, h = surface.height;
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#2563eb');
        const s = FORMA.clamp(Math.min(w / 600, h / 390), 0.74, 1.36);

        if (idle.idle) {
          autoClock += Math.max(0, dt);
          if (autoClock >= 1.6) {
            autoClock = 0;
            on = !on;
            spring.set(on ? 1 : 0);
          }
        }
        const t = FORMA.clamp(spring.step(dt), -0.14, 1.14);
        const fillAlpha = FORMA.clamp(t, 0, 1);
        const cx = w * 0.5, cy = h * 0.5;
        const trackW = 226 * s, trackH = 86 * s;
        const travel = (trackW - trackH) * 0.5;
        const thumbX = cx - travel + t * travel * 2;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#05070c' : '#f8f9fb';
          ctx.fillRect(0, 0, bw, bh);

          // Luminous cobalt-ice radial halo when ON
          if (fillAlpha > 0.02) {
            const halo = ctx.createRadialGradient(cx, cy + 4 * s, 14 * s, cx, cy + 4 * s, 168 * s);
            halo.addColorStop(0, accent + (dark ? '46' : '38'));
            halo.addColorStop(0.52, '#60a5fa' + (dark ? '18' : '18'));
            halo.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.save();
            ctx.globalAlpha = fillAlpha;
            ctx.fillStyle = halo;
            ctx.fillRect(0, 0, bw, bh);
            ctx.restore();
          }

          // External OFF / ON micro labels flanking track
          ctx.font = '600 ' + Math.round(10.5 * s) + 'px "SF Mono", ui-monospace, monospace';
          ctx.textBaseline = 'middle';
          ctx.textAlign = 'right';
          ctx.fillStyle = fillAlpha < 0.5
            ? (dark ? 'rgba(226,232,240,0.75)' : 'rgba(71,85,105,0.75)')
            : (dark ? 'rgba(148,163,184,0.34)' : 'rgba(148,163,184,0.52)');
          ctx.fillText('OFF', cx - trackW * 0.5 - 38 * s, cy + 0.5);

          ctx.textAlign = 'left';
          ctx.fillStyle = fillAlpha >= 0.5
            ? accent
            : (dark ? 'rgba(148,163,184,0.34)' : 'rgba(148,163,184,0.55)');
          ctx.fillText('ON', cx + trackW * 0.5 + 38 * s, cy + 0.5);

          // Base OFF track
          ctx.beginPath();
          ctx.roundRect(cx - trackW * 0.5, cy - trackH * 0.5, trackW, trackH, trackH * 0.5);
          ctx.fillStyle = dark ? '#171b26' : '#eef1f6';
          ctx.fill();
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.08)';
          ctx.lineWidth = 1.1;
          ctx.stroke();

          // Active royal-cobalt gradient fill
          if (fillAlpha > 0.01) {
            ctx.save();
            ctx.globalAlpha = fillAlpha;
            const fg = ctx.createLinearGradient(cx - trackW * 0.5, cy, cx + trackW * 0.5, cy);
            fg.addColorStop(0, accent);
            fg.addColorStop(0.62, '#3b82f6');
            fg.addColorStop(1, '#38bdf8');
            ctx.beginPath();
            ctx.roundRect(cx - trackW * 0.5, cy - trackH * 0.5, trackW, trackH, trackH * 0.5);
            ctx.fillStyle = fg;
            ctx.fill();
            ctx.restore();
          }

          // Precision vertical vernier ticks inside the track (refracted cleanly through glass thumb)
          const tickCount = 15;
          const span = trackW - 44 * s;
          const startX = cx - span * 0.5;
          for (let i = 0; i < tickCount; i++) {
            const tx = startX + (i / (tickCount - 1)) * span;
            const major = i % 3 === 0;
            const th = (major ? 24 : 13) * s;
            ctx.fillStyle = fillAlpha > 0.5
              ? 'rgba(255, 255, 255, ' + (major ? 0.62 : 0.32) + ')'
              : (dark ? 'rgba(255,255,255,' + (major ? 0.20 : 0.11) + ')' : 'rgba(100,116,139,' + (major ? 0.34 : 0.18) + ')');
            ctx.beginPath();
            ctx.roundRect(tx - 1 * s, cy - th * 0.5, 2 * s, th, 1 * s);
            ctx.fill();
          }
        });

        const thumbR = (trackH - 10 * s) * 0.5;
        const stretch = 1 + Math.min(Math.abs(spring.velocity) * 0.085, 0.34);
        surface.render(
          [{ x: thumbX, y: cy, r: thumbR, stretchX: stretch, circle: true }],
          {
            dark,
            hitBoxes: [{ x: cx - trackW * 0.5, y: cy - trackH * 0.5, w: trackW, h: trackH }],
            domeDepth: (thumbR / Math.max(h, 1)) * 1.12,
            refract: Number(FORMA.params.refract) || 0.084,
            dispersion: 0.24,
            tintAlpha: fillAlpha > 0.5 ? 0.08 : 0.06,
            rimTint: fillAlpha > 0.5 ? 0.26 : 0.20,
            rimGlow: 0.22 + fillAlpha * 0.24,
            shadowAmt: 0.68,
            tintColor: fillAlpha > 0.5 ? '#bae6fd' : '#e2effc',
            accent: '#38bdf8',
            glowColor: fillAlpha > 0.5 ? '#38bdf8' : '#93c5fd',
            glowStrength: 0.22 + fillAlpha * 0.34,
          }
        );
      });
    `,
  },

  // 7. motion-liquid-pill
  {
    slug: 'motion-liquid-pill',
    section: 'motion',
    group: 'webgl-glass',
    titleZh: '液态玻璃形变操作胶囊',
    titleEn: 'Morphing Action Pill',
    summaryZh: '三态弹簧形变 WebGL2 液态玻璃操作胶囊：从紧凑 Deploy 按钮平滑延展为冰蓝进度条 Syncing，完成后优雅收拢为 Complete。',
    summaryEn: '3-state morphing WebGL2 glass pill smoothly expanding from Deploy into a Syncing progress bar and settling into Complete.',
    tags: ['WebGL2', '液态玻璃', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'refract', labelZh: '折射强度', labelEn: 'Refraction', type: 'range', defaultValue: 0.056, min: 0.02, max: 0.10, step: 0.002 },
      { key: 'dispersion', labelZh: '色散边缘', labelEn: 'Dispersion', type: 'range', defaultValue: 0.36, min: 0.05, max: 0.55, step: 0.02 },
      { key: 'accent', labelZh: '进度色调', labelEn: 'Accent', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `<canvas id="cv" class="lp-cv"></canvas>`,
    css: `.lp-cv { width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; }`,
    js: `${CRYSTAL_GLASS_GL_HELPER}
      const canvas = document.getElementById('cv');
      const surface = createCrystalGlass(canvas);
      const idle = FORMA.createIdleController(canvas, 3400);

      // states: 0 = Deploy, 1 = Syncing, 2 = Complete
      let state = 0;
      let phaseTime = -1.6;
      let progress = 0.0;
      let hoveredStarted = false;
      const widthSpring = new FORMA.Spring(184, { stiffness: 215, damping: 20 });

      function advanceState() {
        state = (state + 1) % 3;
        phaseTime = 0;
        hoveredStarted = false;
        if (state === 1) progress = 0.02;
        if (state === 2) progress = 1.0;
        idle.markInput();
      }
      canvas.addEventListener('pointermove', (e) => {
        const rect = canvas.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width;
        const ny = (e.clientY - rect.top) / rect.height;
        const over = Math.abs(nx - 0.5) < 0.24 && Math.abs(ny - 0.5) < 0.16;
        if (over && state === 0 && !hoveredStarted) {
          hoveredStarted = true;
          state = 1;
          phaseTime = 0;
          progress = 0.02;
          idle.markInput();
        }
      });
      canvas.addEventListener('click', () => {
        if (hoveredStarted && state === 1 && progress < 0.35) {
          hoveredStarted = false;
          state = 0;
          phaseTime = 0;
          progress = 0;
          idle.markInput();
          return;
        }
        advanceState();
      });
      window.addEventListener('resize', () => surface.resize());
      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt, elapsed }) => {
        surface.resize();
        const w = surface.width, h = surface.height;
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#2563eb');
        const s = FORMA.clamp(Math.min(w / 600, h / 390), 0.72, 1.36);

        phaseTime += Math.max(0, dt);
        if (state === 0) {
          widthSpring.set(184);
          if (idle.idle && phaseTime > 1.45) {
            state = 1;
            phaseTime = 0;
            progress = 0.02;
          }
        } else if (state === 1) {
          widthSpring.set(374);
          progress = FORMA.clamp(progress + dt * 0.52, 0, 1);
          if (progress >= 1.0) {
            state = 2;
            phaseTime = 0;
          }
        } else {
          widthSpring.set(198);
          if (idle.idle && phaseTime > 1.45) {
            state = 0;
            phaseTime = 0;
          }
        }

        const pillW = Math.min(w * 0.84, widthSpring.step(dt) * s);
        const pillH = 66 * s;
        const cx = w * 0.5, cy = h * 0.5;
        const left = cx - pillW * 0.5;
        const top = cy - pillH * 0.5;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#05070c' : '#f8f9fb';
          ctx.fillRect(0, 0, bw, bh);

          // Soft luminous sky-blue gallery aura beneath pill
          const aura = ctx.createRadialGradient(cx, cy + 5 * s, 10 * s, cx, cy + 5 * s, Math.max(pillW * 0.55, 134 * s));
          if (dark) {
            aura.addColorStop(0, 'rgba(56, 189, 248, 0.30)');
            aura.addColorStop(0.55, 'rgba(37, 99, 235, 0.10)');
            aura.addColorStop(1, 'rgba(0,0,0,0)');
          } else {
            aura.addColorStop(0, 'rgba(147, 197, 253, 0.34)');
            aura.addColorStop(0.52, 'rgba(191, 219, 254, 0.14)');
            aura.addColorStop(1, 'rgba(248,249,251,0)');
          }
          ctx.fillStyle = aura;
          ctx.fillRect(0, 0, bw, bh);

          // Pill base interior clipped
          ctx.save();
          ctx.beginPath();
          ctx.roundRect(left, top, pillW, pillH, pillH * 0.5);
          ctx.fillStyle = dark ? 'rgba(18, 22, 32, 0.88)' : 'rgba(255, 255, 255, 0.96)';
          ctx.fill();
          ctx.clip();

          // Luminous sky-blue liquid glass progress fill during Syncing
          if (state === 1) {
            const fillW = pillW * progress;
            const pg = ctx.createLinearGradient(left, top, left + Math.max(fillW, 2), top + pillH);
            pg.addColorStop(0, dark ? 'rgba(56, 189, 248, 0.36)' : 'rgba(191, 219, 254, 0.58)');
            pg.addColorStop(0.65, dark ? 'rgba(14, 165, 233, 0.28)' : 'rgba(147, 197, 253, 0.46)');
            pg.addColorStop(1, dark ? 'rgba(125, 211, 252, 0.46)' : 'rgba(96, 165, 250, 0.40)');
            ctx.fillStyle = pg;
            ctx.fillRect(left, top, fillW, pillH);

            if (fillW > 2) {
              ctx.fillStyle = dark ? 'rgba(224,242,254,0.72)' : 'rgba(59,130,246,0.42)';
              ctx.fillRect(left + fillW - 1.5, top, 2.0, pillH);
            }
          } else if (state === 2) {
            ctx.strokeStyle = dark ? 'rgba(56, 189, 248, 0.42)' : 'rgba(125, 211, 252, 0.48)';
            ctx.lineWidth = 3.5 * s;
            ctx.beginPath();
            ctx.roundRect(left + 2 * s, top + 2 * s, pillW - 4 * s, pillH - 4 * s, (pillH - 4 * s) * 0.5);
            ctx.stroke();
          }

          // Pill labels
          ctx.textBaseline = 'middle';
          const ink = dark ? '#f8fafc' : '#0f1218';

          if (state === 0) {
            const iconX = cx - 34 * s;
            ctx.strokeStyle = ink;
            ctx.lineWidth = 1.9 * s;
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            ctx.beginPath();
            ctx.moveTo(iconX, cy + 5.5 * s);
            ctx.lineTo(iconX, cy - 5.5 * s);
            ctx.moveTo(iconX - 4.4 * s, cy - 1 * s);
            ctx.lineTo(iconX, cy - 5.5 * s);
            ctx.lineTo(iconX + 4.4 * s, cy - 1 * s);
            ctx.stroke();

            ctx.fillStyle = ink;
            ctx.font = '600 ' + Math.round(16.5 * s) + 'px "SF Pro Text", -apple-system, sans-serif';
            ctx.textAlign = 'left';
            ctx.fillText('Deploy', iconX + 12 * s, cy + 0.5);
          } else if (state === 1) {
            ctx.fillStyle = ink;
            ctx.font = '600 ' + Math.round(16.5 * s) + 'px "SF Pro Text", -apple-system, sans-serif';
            ctx.textAlign = 'left';
            ctx.fillText('Syncing', left + 28 * s, cy + 0.5);

            ctx.fillStyle = accent;
            ctx.font = '600 ' + Math.round(15.5 * s) + 'px "SF Mono", ui-monospace, monospace';
            ctx.textAlign = 'right';
            ctx.fillText(Math.round(progress * 100) + '%', left + pillW - 26 * s, cy + 0.5);
          } else {
            const checkX = cx - 44 * s;
            ctx.strokeStyle = accent;
            ctx.lineWidth = 2.1 * s;
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            ctx.beginPath();
            ctx.moveTo(checkX - 5.0 * s, cy + 0.5 * s);
            ctx.lineTo(checkX - 1 * s, cy + 4.4 * s);
            ctx.lineTo(checkX + 6.0 * s, cy - 4.4 * s);
            ctx.stroke();

            ctx.fillStyle = ink;
            ctx.font = '600 ' + Math.round(16.5 * s) + 'px "SF Pro Text", -apple-system, sans-serif';
            ctx.textAlign = 'left';
            ctx.fillText('Complete', checkX + 12 * s, cy + 0.5);
          }
          ctx.restore();
        });

        const morphVel = Math.abs(widthSpring.velocity);
        surface.render(
          [{ x: cx, y: cy, w: pillW, h: pillH, r: pillH * 0.5, circle: false }],
          {
            dark,
            domeDepth: (pillH * 0.28) / Math.max(h, 1),
            refract: (Number(FORMA.params.refract) || 0.056) * (0.55 + Math.min(morphVel * 0.0012, 0.45)),
            dispersion: (Number(FORMA.params.dispersion) || 0.36) * (0.65 + Math.min(morphVel * 0.0018, 0.65)),
            tintAlpha: state === 1 ? 0.05 : 0.04,
            rimTint: state === 1 ? 0.26 : 0.20,
            rimGlow: 0.22,
            shadowAmt: 0.78,
            tintColor: '#dbeafe',
            accent: '#3b82f6',
            glowColor: '#93c5fd',
            glowStrength: dark ? 0.46 : 0.40,
          }
        );
      });
    `,
  },

  // 8. motion-convex-drop
  {
    slug: 'motion-convex-drop',
    section: 'motion',
    group: 'webgl-glass',
    titleZh: '凸面水滴折射镜',
    titleEn: 'Convex Water Drop Refractor',
    summaryZh: '纯白画廊点阵网格上滑行的澄澈冰蓝球面水滴，对内部点阵产生物理凸面放大与边缘弯曲折射。',
    summaryEn: 'Clear sky-tinted convex water droplet gliding over a precision dot matrix with spherical radial magnification.',
    tags: ['WebGL2', '光学材质', '液态玻璃'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'radius', labelZh: '水滴尺寸', labelEn: 'Drop Radius', type: 'range', defaultValue: 102, min: 56, max: 130, step: 2, unit: 'px' },
      { key: 'refract', labelZh: '弯曲折射率', labelEn: 'Refraction', type: 'range', defaultValue: 0.088, min: 0.025, max: 0.13, step: 0.002 },
    ],
    html: `<canvas id="cv" class="drop-cv"></canvas>`,
    css: `.drop-cv { width: 100%; height: 100%; display: block; cursor: crosshair; touch-action: none; }`,
    js: `${CRYSTAL_GLASS_GL_HELPER}
      const canvas = document.getElementById('cv');
      const surface = createCrystalGlass(canvas);
      const idle = FORMA.createIdleController(canvas, 2200);

      const sx = new FORMA.Spring(0.5, { stiffness: 150, damping: 17 });
      const sy = new FORMA.Spring(0.5, { stiffness: 150, damping: 17 });

      function track(e) {
        const rect = canvas.getBoundingClientRect();
        sx.set(FORMA.clamp((e.clientX - rect.left) / rect.width, 0.18, 0.82));
        sy.set(FORMA.clamp((e.clientY - rect.top) / rect.height, 0.20, 0.80));
        idle.markInput();
      }
      canvas.addEventListener('pointerdown', track);
      canvas.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' || e.buttons > 0) track(e); });
      window.addEventListener('resize', () => surface.resize());
      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt, elapsed }) => {
        surface.resize();
        const w = surface.width, h = surface.height;
        const dark = FORMA.theme === 'dark';
        const s = FORMA.clamp(Math.min(w / 600, h / 400), 0.74, 1.36);

        if (idle.idle) {
          const rx = Math.min(0.18, (88 * s) / Math.max(w, 1));
          const ry = Math.min(0.16, (52 * s) / Math.max(h, 1));
          sx.set(0.5 + Math.sin(elapsed * 1.15) * rx);
          sy.set(0.5 + Math.sin(elapsed * 2.3) * ry * 0.65);
        }
        const dx = sx.step(dt) * w;
        const dy = sy.step(dt) * h;
        const dropR = (Number(FORMA.params.radius) || 102) * s;
        const refractGain = (Number(FORMA.params.refract) || 0.088) / 0.088;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#05070c' : '#ffffff';
          ctx.fillRect(0, 0, bw, bh);

          // Centered precision dot matrix (15 x 10)
          const cols = 15, rows = 10;
          const step = 25 * s;
          const gridW = (cols - 1) * step;
          const gridH = (rows - 1) * step;
          const startX = bw * 0.5 - gridW * 0.5;
          const startY = bh * 0.5 - gridH * 0.5;

          // Rich royal-periwinkle spherical meniscus dome wash (cool blue, zero greenish aqua)
          const dome = ctx.createRadialGradient(dx - dropR * 0.24, dy - dropR * 0.26, dropR * 0.05, dx, dy, dropR);
          if (dark) {
            dome.addColorStop(0, 'rgba(191, 219, 254, 0.26)');
            dome.addColorStop(0.56, 'rgba(59, 130, 246, 0.32)');
            dome.addColorStop(1, 'rgba(37, 99, 235, 0.58)');
          } else {
            dome.addColorStop(0, 'rgba(248, 251, 255, 0.94)');
            dome.addColorStop(0.46, 'rgba(208, 228, 255, 0.72)');
            dome.addColorStop(0.82, 'rgba(140, 186, 255, 0.84)');
            dome.addColorStop(1, 'rgba(79, 134, 247, 0.90)');
          }
          ctx.beginPath();
          ctx.arc(dx, dy, dropR * 0.995, 0, Math.PI * 2);
          ctx.fillStyle = dome;
          ctx.fill();

          // Render dots with spherical convex magnification + meniscus rim bulge
          for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
              const gx = startX + c * step;
              const gy = startY + r * step;
              const vx = gx - dx;
              const vy = gy - dy;
              const dist = Math.hypot(vx, vy);

              if (dist < dropR * 1.12) {
                const u = FORMA.clamp(dist / dropR, 0, 1.12);
                const push = 1 + (1 - Math.min(u, 1) * Math.min(u, 1)) * 0.42 * refractGain;
                const clampedR = Math.min(dist * push, dropR * 1.015);
                const ang = Math.atan2(vy, vx);
                const rxPos = dx + Math.cos(ang) * clampedR;
                const ryPos = dy + Math.sin(ang) * clampedR;
                const dotSize = (2.8 + (1 - Math.min(u, 1) * 0.30) * 2.2 * refractGain) * s;

                ctx.save();
                ctx.translate(rxPos, ryPos);
                ctx.rotate(ang);
                const stretchR = u > 0.78 ? 1 + (u - 0.78) * 2.4 : 1;
                const squashT = u > 0.78 ? Math.max(0.56, 1 - (u - 0.78) * 1.1) : 1;
                ctx.beginPath();
                ctx.ellipse(0, 0, dotSize * stretchR, dotSize * squashT, 0, 0, Math.PI * 2);
                ctx.fillStyle = dark
                  ? 'rgba(191, 219, 254, ' + (0.72 + Math.min(u, 1) * 0.24) + ')'
                  : 'rgba(37, 99, 235, ' + (0.58 + Math.min(u, 1) * 0.34) + ')';
                ctx.fill();
                ctx.restore();
              } else {
                ctx.beginPath();
                ctx.arc(gx, gy, 1.75 * s, 0, Math.PI * 2);
                ctx.fillStyle = dark ? 'rgba(148, 163, 184, 0.30)' : 'rgba(100, 116, 139, 0.46)';
                ctx.fill();
              }
            }
          }

          // Crisp upper-left studio catchlight inside dome
          const spec = ctx.createRadialGradient(dx - dropR * 0.32, dy - dropR * 0.32, 1, dx - dropR * 0.32, dy - dropR * 0.32, dropR * 0.44);
          spec.addColorStop(0, 'rgba(255,255,255,0.88)');
          spec.addColorStop(1, 'rgba(255,255,255,0)');
          ctx.fillStyle = spec;
          ctx.beginPath();
          ctx.arc(dx, dy, dropR * 0.96, 0, Math.PI * 2);
          ctx.fill();
        });

        surface.render(
          [{ x: dx, y: dy, r: dropR, circle: true }],
          {
            dark,
            domeDepth: (dropR / Math.max(h, 1)) * 0.96,
            refract: (Number(FORMA.params.refract) || 0.088) * 0.30,
            dispersion: 0.14,
            tintAlpha: 0.02,
            rimTint: 0.18,
            rimGlow: 0.16,
            shadowAmt: 0.72,
            tintColor: '#bfdbfe',
            accent: '#3b82f6',
            glowColor: '#93c5fd',
            glowStrength: dark ? 0.40 : 0.34,
          }
        );
      });
    `,
  },

  // 9. motion-caustic-ribbon
  {
    slug: 'motion-caustic-ribbon',
    section: 'motion',
    group: 'webgl-glass',
    titleZh: '蓝宝石焦散光带',
    titleEn: 'Sapphire Caustic Ribbon',
    summaryZh: '暗黑舞台中央优雅起伏的蓝宝石焦散光丝缎带，多股冰白与钴蓝相移光曲线编织流动干涉波峰。',
    summaryEn: 'Dark stage sculpted sapphire optical caustic silk ribbon braided from phase-shifted luminous strands.',
    tags: ['WebGL2', '光学材质', '暗黑质感'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    usesWebGL: false,
    params: [
      { key: 'strands', labelZh: '焦散丝数', labelEn: 'Caustic Strands', type: 'range', defaultValue: 11, min: 4, max: 16, step: 1 },
      { key: 'amp', labelZh: '干涉振幅', labelEn: 'Wave Amplitude', type: 'range', defaultValue: 102, min: 32, max: 136, step: 2 },
      { key: 'accent', labelZh: '主焦散色', labelEn: 'Caustic Hue', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `<canvas id="cv" class="cau-cv"></canvas>`,
    css: `.cau-cv { width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; }`,
    js: `
      const cv = document.getElementById('cv');
      const ctx = cv.getContext('2d');
      const idle = FORMA.createIdleController(cv, 2200);
      const tiltX = new FORMA.Spring(0, { stiffness: 110, damping: 18 });
      const tiltY = new FORMA.Spring(0, { stiffness: 110, damping: 18 });

      function onMove(e) {
        const rect = cv.getBoundingClientRect();
        tiltX.set(((e.clientX - rect.left) / rect.width - 0.5) * 2);
        tiltY.set(((e.clientY - rect.top) / rect.height - 0.5) * 2);
        idle.markInput();
      }
      cv.addEventListener('pointerdown', onMove);
      cv.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' || e.buttons > 0) onMove(e); });
      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt, elapsed }) => {
        const rect = cv.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, Math.round(rect.width));
        const h = Math.max(1, Math.round(rect.height));
        if (cv.width !== w * dpr || cv.height !== h * dpr) { cv.width = w * dpr; cv.height = h * dpr; }

        if (idle.idle) {
          tiltX.set(Math.sin(elapsed * 0.58) * 0.42);
          tiltY.set(Math.cos(elapsed * 0.48) * 0.42);
        }
        const tx = tiltX.step(dt);
        const ty = tiltY.step(dt);
        const dark = FORMA.theme === 'dark';
        const strands = Math.round(Number(FORMA.params.strands) || 11);
        const s = FORMA.clamp(Math.min(w / 600, h / 390), 0.72, 1.38);
        const amp = (Number(FORMA.params.amp) || 102) * s;
        const accent = String(FORMA.params.accent || '#38bdf8');
        const cx = w * 0.5, cy = h * 0.5;
        const spanW = Math.min(w * 0.88, 534 * s);
        const startX = cx - spanW * 0.5;

        ctx.save();
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        ctx.fillStyle = dark ? '#040507' : '#f1f5f9';
        ctx.fillRect(0, 0, w, h);

        // Deep sapphire volumetric caustic pool behind the primary wave crest
        const glow = ctx.createRadialGradient(cx, cy, 10 * s, cx, cy, 188 * s);
        if (dark) {
          glow.addColorStop(0, accent + '30');
          glow.addColorStop(0.48, 'rgba(29, 78, 216, 0.16)');
          glow.addColorStop(1, 'rgba(0,0,0,0)');
        } else {
          glow.addColorStop(0, accent + '26');
          glow.addColorStop(1, 'rgba(255,255,255,0)');
        }
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, w, h);

        ctx.globalCompositeOperation = dark ? 'lighter' : 'source-over';
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        const steps = 124;

        for (let st = 0; st < strands; st++) {
          const f = strands > 1 ? st / (strands - 1) : 0.5;
          const centered = f - 0.5; // -0.5..+0.5
          // Wide sculptural phase fan so strands open gracefully at crests and pinch cleanly at inflection nodes
          const phase = centered * 1.48 + tx * 0.72;
          ctx.beginPath();
          for (let i = 0; i <= steps; i++) {
            const u = i / steps;
            const x = startX + u * spanW;
            const env = Math.pow(Math.sin(u * Math.PI), 1.22);
            const mainWave = Math.sin(u * Math.PI * 2.45 - elapsed * 1.65 + phase) * amp * env;
            const subWave = Math.cos(u * Math.PI * 1.35 + elapsed * 0.98 - phase * 0.8) * (amp * 0.28) * env;
            const twist = Math.sin(u * Math.PI * 2.0 - elapsed * 0.9 + tx) * centered * (34 + ty * 18) * s * env;
            const y = cy + mainWave + subWave + twist;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }

          const edgeFocus = 1 - f;
          const strokeGrad = ctx.createLinearGradient(startX, cy, startX + spanW, cy);
          if (dark) {
            if (edgeFocus > 0.76) {
              strokeGrad.addColorStop(0, 'rgba(186,230,253,0.0)');
              strokeGrad.addColorStop(0.16, 'rgba(224,244,255,0.88)');
              strokeGrad.addColorStop(0.5, 'rgba(255,255,255,0.98)');
              strokeGrad.addColorStop(0.84, 'rgba(186,230,253,0.80)');
              strokeGrad.addColorStop(1, 'rgba(56,189,248,0.0)');
              ctx.lineWidth = 2.0 * s;
            } else {
              const a = (0.28 + edgeFocus * 0.56).toFixed(2);
              strokeGrad.addColorStop(0, 'rgba(37,99,235,0.0)');
              strokeGrad.addColorStop(0.18, 'rgba(96,165,250,' + a + ')');
              strokeGrad.addColorStop(0.5, 'rgba(147,197,253,' + a + ')');
              strokeGrad.addColorStop(0.82, 'rgba(59,130,246,' + a + ')');
              strokeGrad.addColorStop(1, 'rgba(37,99,235,0.0)');
              ctx.lineWidth = (1.1 + edgeFocus * 0.75) * s;
            }
          } else {
            strokeGrad.addColorStop(0, accent + '00');
            strokeGrad.addColorStop(0.5, accent);
            strokeGrad.addColorStop(1, accent + '00');
            ctx.lineWidth = (1.2 + edgeFocus * 0.9) * s;
          }
          ctx.strokeStyle = strokeGrad;
          ctx.stroke();
        }
        ctx.restore();
      });
    `,
  },

  // 10. motion-glass-loupe-bars
  {
    slug: 'motion-glass-loupe-bars',
    section: 'motion',
    group: 'webgl-glass',
    titleZh: '柱面玻璃波纹栅',
    titleEn: 'Cylindrical Glass Loupe Bars',
    summaryZh: '纯白画廊中悬浮的圆角柱面折射玻璃面板，密集垂直圆柱条柱将后方游走的钴蓝光晕柔和折射成建筑级竖向光栅。',
    summaryEn: 'Floating rounded architectural fluted glass panel refracting a drifting cobalt light orb into crisp vertical ribs.',
    tags: ['WebGL2', '光学材质'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: false,
    params: [
      { key: 'ribs', labelZh: '玻璃条数', labelEn: 'Rib Count', type: 'range', defaultValue: 32, min: 14, max: 44, step: 2 },
      { key: 'refract', labelZh: '柱面折射率', labelEn: 'Bar Refraction', type: 'range', defaultValue: 1.1, min: 0.3, max: 1.8, step: 0.1 },
      { key: 'accent', labelZh: '光晕色相', labelEn: 'Orb Hue', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `<canvas id="cv" class="loupe-cv"></canvas>`,
    css: `.loupe-cv { width: 100%; height: 100%; display: block; cursor: ew-resize; touch-action: none; }`,
    js: `
      const cv = document.getElementById('cv');
      const ctx = cv.getContext('2d');
      const src = document.createElement('canvas');
      const sctx = src.getContext('2d');
      const idle = FORMA.createIdleController(cv, 2200);
      const orbX = new FORMA.Spring(0.46, { stiffness: 130, damping: 18 });
      const orbY = new FORMA.Spring(0.5, { stiffness: 130, damping: 18 });

      function move(e) {
        const rect = cv.getBoundingClientRect();
        orbX.set(FORMA.clamp((e.clientX - rect.left) / rect.width, 0.16, 0.84));
        orbY.set(FORMA.clamp((e.clientY - rect.top) / rect.height, 0.28, 0.72));
        idle.markInput();
      }
      cv.addEventListener('pointerdown', move);
      cv.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' || e.buttons > 0) move(e); });
      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt, elapsed }) => {
        const rect = cv.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, Math.round(rect.width));
        const h = Math.max(1, Math.round(rect.height));
        if (cv.width !== w * dpr || cv.height !== h * dpr) {
          cv.width = w * dpr; cv.height = h * dpr;
          src.width = w * dpr; src.height = h * dpr;
        }
        const dark = FORMA.theme === 'dark';
        const s = FORMA.clamp(Math.min(w / 600, h / 390), 0.72, 1.38);
        const ribs = Math.round(Number(FORMA.params.ribs) || 32);
        const refGain = Number(FORMA.params.refract) || 1.1;
        const accent = String(FORMA.params.accent || '#2563eb');

        if (idle.idle) {
          orbX.set(0.5 + Math.sin(elapsed * 0.95 - 0.8) * 0.19);
          orbY.set(0.5 + Math.sin(elapsed * 0.65) * 0.025);
        }
        const ox = orbX.step(dt) * w;
        const oy = orbY.step(dt) * h;

        const panelW = Math.min(w * 0.78, 412 * s);
        const panelH = Math.min(h * 0.58, 220 * s);
        const px = (w - panelW) * 0.5;
        const py = (h - panelH) * 0.5;
        const rad = 24 * s;

        // 1) Bake horizontal cobalt-azure glowing ribbon onto offscreen canvas (matching gallery fluted light band)
        sctx.save();
        sctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        sctx.fillStyle = dark ? '#0c101a' : '#fafcff';
        sctx.fillRect(0, 0, w, h);

        // Wide horizontal sky-blue aura spanning smoothly across vertical flutes
        sctx.save();
        sctx.translate(ox, oy);
        sctx.scale(2.05, 0.58);
        const gOuter = sctx.createRadialGradient(0, 0, 8 * s, 0, 0, 128 * s);
        gOuter.addColorStop(0, '#60a5fa');
        gOuter.addColorStop(0.45, dark ? 'rgba(56,189,248,0.28)' : 'rgba(147,197,253,0.48)');
        gOuter.addColorStop(1, 'rgba(255,255,255,0)');
        sctx.fillStyle = gOuter;
        sctx.beginPath();
        sctx.arc(0, 0, 128 * s, 0, Math.PI * 2);
        sctx.fill();
        sctx.restore();

        // Focused horizontal royal-cobalt core band
        sctx.save();
        sctx.translate(ox, oy);
        sctx.scale(1.85, 0.44);
        const gCore = sctx.createRadialGradient(0, 0, 4 * s, 0, 0, 82 * s);
        gCore.addColorStop(0, accent);
        gCore.addColorStop(0.46, '#3b82f6');
        gCore.addColorStop(0.80, 'rgba(96, 165, 250, 0.20)');
        gCore.addColorStop(1, 'rgba(96, 165, 250, 0)');
        sctx.fillStyle = gCore;
        sctx.beginPath();
        sctx.arc(0, 0, 82 * s, 0, Math.PI * 2);
        sctx.fill();
        sctx.restore();
        sctx.restore();

        // 2) Draw clean soft gallery stage + soft panel drop shadow
        ctx.save();
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.fillStyle = dark ? '#05070c' : '#f8f9fb';
        ctx.fillRect(0, 0, w, h);

        ctx.save();
        ctx.shadowColor = dark ? 'rgba(0,0,0,0.58)' : 'rgba(15, 23, 42, 0.09)';
        ctx.shadowBlur = 32 * s;
        ctx.shadowOffsetY = 12 * s;
        ctx.beginPath();
        ctx.roundRect(px, py, panelW, panelH, rad);
        ctx.fillStyle = dark ? '#0c101a' : '#ffffff';
        ctx.fill();
        ctx.restore();

        // 3) Clip to rounded glass panel & render crisp architectural fluted glass columns
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(px, py, panelW, panelH, rad);
        ctx.clip();

        const ribW = panelW / ribs;
        for (let i = 0; i < ribs; i++) {
          const rx = px + i * ribW;
          const ribCenter = rx + ribW * 0.5;
          const sampleW = ribW * (1.35 + 1.15 * refGain);
          const sampleX = FORMA.clamp(ribCenter - sampleW * 0.5, 0, Math.max(0, w - sampleW));
          ctx.drawImage(
            src,
            sampleX * dpr, py * dpr, sampleW * dpr, panelH * dpr,
            rx, py, ribW + 0.6, panelH
          );

          const fg = ctx.createLinearGradient(rx, 0, rx + ribW, 0);
          if (dark) {
            fg.addColorStop(0.0, 'rgba(255,255,255,0.24)');
            fg.addColorStop(0.22, 'rgba(255,255,255,0.04)');
            fg.addColorStop(0.78, 'rgba(0,0,0,0.08)');
            fg.addColorStop(1.0, 'rgba(0,0,0,0.38)');
          } else {
            fg.addColorStop(0.0, 'rgba(255,255,255,0.88)');
            fg.addColorStop(0.20, 'rgba(255,255,255,0.18)');
            fg.addColorStop(0.76, 'rgba(148,163,184,0.06)');
            fg.addColorStop(1.0, 'rgba(100,116,139,0.24)');
          }
          ctx.fillStyle = fg;
          ctx.fillRect(rx, py, ribW, panelH);
        }

        // Top subtle studio highlight sheen
        const topSheen = ctx.createLinearGradient(px, py, px, py + panelH * 0.24);
        topSheen.addColorStop(0, dark ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.52)');
        topSheen.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = topSheen;
        ctx.fillRect(px, py, panelW, panelH * 0.24);
        ctx.restore();

        // Crisp hairline glass border
        ctx.beginPath();
        ctx.roundRect(px, py, panelW, panelH, rad);
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.12)' : 'rgba(15, 23, 42, 0.07)';
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.restore();
      });
    `,
  },

  // 11. motion-prism-orbit
  {
    slug: 'motion-prism-orbit',
    section: 'motion',
    group: 'webgl-glass',
    titleZh: '折光棱镜轨道',
    titleEn: 'Refractive Prism Orbit',
    summaryZh: '暗黑虚空中自转的 3D 透明蓝宝石八面体棱镜，核心汇聚入射白光并向右色散出轻盈的冷蓝光学折射扇束。',
    summaryEn: 'Dark stage rotating 3D translucent glass octahedron dispersing a fine collimated beam into cold sapphire fans.',
    tags: ['WebGL2', '光学材质', '3D 动效'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    usesWebGL: false,
    params: [
      { key: 'spread', labelZh: '光谱张角', labelEn: 'Spectral Spread', type: 'range', defaultValue: 1.0, min: 0.4, max: 1.8, step: 0.1 },
      { key: 'orbitSpeed', labelZh: '旋转速度', labelEn: 'Rotation Speed', type: 'range', defaultValue: 1.0, min: 0.3, max: 2.2, step: 0.1 },
    ],
    html: `<canvas id="cv" class="pr-cv"></canvas>`,
    css: `.pr-cv { width: 100%; height: 100%; display: block; cursor: grab; touch-action: none; } .pr-cv:active { cursor: grabbing; }`,
    js: `
      const cv = document.getElementById('cv');
      const ctx = cv.getContext('2d');
      const idle = FORMA.createIdleController(cv, 2200);
      const rotY = new FORMA.Spring(0.45, { stiffness: 100, damping: 16 });
      const rotX = new FORMA.Spring(0.24, { stiffness: 100, damping: 16 });

      function move(e) {
        const rect = cv.getBoundingClientRect();
        rotY.set(((e.clientX - rect.left) / rect.width - 0.5) * 3.4);
        rotX.set(((e.clientY - rect.top) / rect.height - 0.5) * 1.4);
        idle.markInput();
      }
      cv.addEventListener('pointerdown', move);
      cv.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' || e.buttons > 0) move(e); });
      FORMA.onUpdate(() => {});

      const beams = [
        { ang: -0.15, col: 'rgba(210, 238, 255, 0.32)', w: 1.4 },
        { ang: -0.06, col: 'rgba(147, 215, 255, 0.40)', w: 2.3 },
        { ang: 0.03, col: 'rgba(96, 165, 250, 0.38)', w: 3.1 },
        { ang: 0.13, col: 'rgba(59, 130, 246, 0.32)', w: 4.4 },
        { ang: 0.25, col: 'rgba(37, 99, 235, 0.22)', w: 6.2 },
      ];

      FORMA.createLoop(({ dt, elapsed }) => {
        const rect = cv.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, Math.round(rect.width));
        const h = Math.max(1, Math.round(rect.height));
        if (cv.width !== w * dpr || cv.height !== h * dpr) { cv.width = w * dpr; cv.height = h * dpr; }

        const spd = Number(FORMA.params.orbitSpeed) || 1.0;
        const spread = Number(FORMA.params.spread) || 1.0;
        if (idle.idle) {
          rotY.set(elapsed * 0.65 * spd);
          rotX.set(0.22 + Math.sin(elapsed * 0.5) * 0.16);
        }
        const ry = rotY.step(dt);
        const rx = rotX.step(dt);
        const dark = FORMA.theme === 'dark';
        const s = FORMA.clamp(Math.min(w / 600, h / 390), 0.74, 1.38);
        const cx = w * 0.5, cy = h * 0.5;

        ctx.save();
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.fillStyle = dark ? '#050608' : '#eef3fa';
        ctx.fillRect(0, 0, w, h);

        // Soft sapphire ambient glow behind octahedron
        const aura = ctx.createRadialGradient(cx, cy, 8 * s, cx, cy, 178 * s);
        aura.addColorStop(0, dark ? 'rgba(59, 130, 246, 0.22)' : 'rgba(59, 130, 246, 0.14)');
        aura.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = aura;
        ctx.fillRect(0, 0, w, h);

        // Incoming ultra-fine collimated white ray from upper-left to crystal core
        ctx.save();
        ctx.globalCompositeOperation = dark ? 'lighter' : 'source-over';
        const inX = cx - 285 * s, inY = cy - 72 * s;
        const inG = ctx.createLinearGradient(inX, inY, cx, cy);
        inG.addColorStop(0, dark ? 'rgba(224,242,254,0.0)' : 'rgba(15,23,42,0.0)');
        inG.addColorStop(0.7, dark ? 'rgba(224,242,254,0.36)' : 'rgba(37,99,235,0.35)');
        inG.addColorStop(1, dark ? 'rgba(255,255,255,0.92)' : 'rgba(15,23,42,0.85)');
        ctx.strokeStyle = inG;
        ctx.lineWidth = 1.45 * s;
        ctx.beginPath();
        ctx.moveTo(inX, inY);
        ctx.lineTo(cx, cy);
        ctx.stroke();

        // Crisp fanned cold sapphire refracted rays exiting right
        const rayLen = 320 * s;
        beams.forEach((b) => {
          const a = b.ang * spread + Math.sin(ry * 2) * 0.03;
          const ex = cx + Math.cos(a) * rayLen;
          const ey = cy + Math.sin(a) * rayLen;
          const perpX = -Math.sin(a) * b.w * 3.6 * s;
          const perpY = Math.cos(a) * b.w * 3.6 * s;

          const bg = ctx.createLinearGradient(cx, cy, ex, ey);
          bg.addColorStop(0, b.col);
          bg.addColorStop(0.72, b.col.replace(/0\\.[0-9]+\\)/, '0.10)'));
          bg.addColorStop(1, 'rgba(0,0,0,0)');

          ctx.fillStyle = bg;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(ex + perpX, ey + perpY);
          ctx.lineTo(ex - perpX, ey - perpY);
          ctx.closePath();
          ctx.fill();
        });
        ctx.restore();

        // Monumental 3D Octahedron (6 vertices: top, bottom, 4 equatorial)
        const R = 98 * s, H = 124 * s;
        const raw = [
          { x: 0, y: -H, z: 0 },
          { x: 0, y: H, z: 0 },
        ];
        for (let k = 0; k < 4; k++) {
          const a = (k / 4) * Math.PI * 2 + ry;
          raw.push({ x: Math.cos(a) * R, y: 0, z: Math.sin(a) * R });
        }
        const verts = raw.map((v) => {
          const y2 = v.y * Math.cos(rx) - v.z * Math.sin(rx);
          const z2 = v.y * Math.sin(rx) + v.z * Math.cos(rx);
          const persp = (500 * s) / (500 * s + z2);
          return { x: cx + v.x * persp, y: cy + y2 * persp, z: z2 };
        });

        const faces = [
          [0, 2, 3], [0, 3, 4], [0, 4, 5], [0, 5, 2],
          [1, 3, 2], [1, 4, 3], [1, 5, 4], [1, 2, 5],
        ];
        faces.sort((fa, fb) => {
          const za = (verts[fa[0]].z + verts[fa[1]].z + verts[fa[2]].z) / 3;
          const zb = (verts[fb[0]].z + verts[fb[1]].z + verts[fb[2]].z) / 3;
          return zb - za;
        });

        faces.forEach((f, idx) => {
          const v0 = verts[f[0]], v1 = verts[f[1]], v2 = verts[f[2]];
          ctx.beginPath();
          ctx.moveTo(v0.x, v0.y);
          ctx.lineTo(v1.x, v1.y);
          ctx.lineTo(v2.x, v2.y);
          ctx.closePath();

          const fg = ctx.createLinearGradient(v0.x, v0.y, (v1.x + v2.x) * 0.5, (v1.y + v2.y) * 0.5);
          if (dark) {
            fg.addColorStop(0, 'rgba(186, 230, 253, ' + (0.055 + idx * 0.020).toFixed(3) + ')');
            fg.addColorStop(1, 'rgba(37, 99, 235, ' + (0.045 + idx * 0.014).toFixed(3) + ')');
          } else {
            fg.addColorStop(0, 'rgba(255, 255, 255, 0.52)');
            fg.addColorStop(1, 'rgba(59, 130, 246, 0.16)');
          }
          ctx.fillStyle = fg;
          ctx.fill();
          ctx.strokeStyle = dark
            ? 'rgba(191, 219, 254, ' + (0.24 + idx * 0.055).toFixed(2) + ')'
            : 'rgba(37, 99, 235, 0.34)';
          ctx.lineWidth = 1.05 * s;
          ctx.stroke();
        });

        // Tight pinpoint internal optical focal spark
        ctx.save();
        ctx.globalCompositeOperation = dark ? 'lighter' : 'source-over';
        const spark = ctx.createRadialGradient(cx, cy, 0.4, cx, cy, 11 * s);
        spark.addColorStop(0, '#ffffff');
        spark.addColorStop(0.24, 'rgba(186, 230, 253, 0.78)');
        spark.addColorStop(1, 'rgba(56, 189, 248, 0)');
        ctx.fillStyle = spark;
        ctx.beginPath();
        ctx.arc(cx, cy, 11 * s, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        ctx.restore();
      });
    `,
  },

  // 12. motion-ripple-basin
  {
    slug: 'motion-ripple-basin',
    section: 'motion',
    group: 'webgl-glass',
    titleZh: '静态水波干涉池',
    titleEn: 'Optical Ripple Interference Basin',
    summaryZh: '纯白画廊舞台上的圆形水晶静水池，钴蓝微珠绕轨滑行或随点击跃动，激发出层叠通透的冰蓝同心水波环。',
    summaryEn: 'Serene circular crystal water basin on a pure white stage with an orbiting cobalt droplet radiating soft sky-blue ripple rings.',
    tags: ['WebGL2', '光学材质', '背景材质'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: false,
    params: [
      { key: 'rings', labelZh: '波纹密度', labelEn: 'Ripple Rings', type: 'range', defaultValue: 8, min: 4, max: 14, step: 1 },
      { key: 'accent', labelZh: '波峰光色', labelEn: 'Crest Tint', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `<canvas id="cv" class="rip-cv"></canvas>`,
    css: `.rip-cv { width: 100%; height: 100%; display: block; cursor: crosshair; touch-action: none; }`,
    js: `
      const cv = document.getElementById('cv');
      const ctx = cv.getContext('2d');
      const idle = FORMA.createIdleController(cv, 2600);
      const sx = new FORMA.Spring(0.24, { stiffness: 115, damping: 16 });
      const sy = new FORMA.Spring(0, { stiffness: 115, damping: 16 });
      const pulses = [];

      function interact(e, spawnPulse) {
        const rect = cv.getBoundingClientRect();
        const cx = rect.width * 0.5, cy = rect.height * 0.5;
        const R = Math.min(rect.width, rect.height) * 0.36;
        const dx = FORMA.clamp((e.clientX - rect.left - cx) / R, -0.52, 0.52);
        const dy = FORMA.clamp((e.clientY - rect.top - cy) / R, -0.52, 0.52);
        sx.set(dx);
        sy.set(dy);
        if (spawnPulse) {
          pulses.push({ x: dx, y: dy, born: performance.now() / 1000 });
          if (pulses.length > 5) pulses.shift();
        }
        idle.markInput();
      }
      cv.addEventListener('pointerdown', (e) => interact(e, true));
      cv.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' || e.buttons > 0) interact(e, false); });
      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt, elapsed }) => {
        const rect = cv.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, Math.round(rect.width));
        const h = Math.max(1, Math.round(rect.height));
        if (cv.width !== w * dpr || cv.height !== h * dpr) { cv.width = w * dpr; cv.height = h * dpr; }

        const dark = FORMA.theme === 'dark';
        const s = FORMA.clamp(Math.min(w / 600, h / 400), 0.74, 1.38);
        const ringCount = Math.round(Number(FORMA.params.rings) || 8);
        const accent = String(FORMA.params.accent || '#38bdf8');
        const cx = w * 0.5, cy = h * 0.5;
        const R = Math.min(w * 0.37, h * 0.39, 148 * s);

        if (idle.idle) {
          sx.set(Math.cos(elapsed * 0.92) * 0.24);
          sy.set(Math.sin(elapsed * 0.92) * 0.24);
        }
        const curX = sx.step(dt);
        const curY = sy.step(dt);
        const ox = cx + curX * R;
        const oy = cy + curY * R;
        const nowSec = performance.now() / 1000;

        ctx.save();
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.fillStyle = dark ? '#05070c' : '#ffffff';
        ctx.fillRect(0, 0, w, h);

        // Soft diffused shadow under circular porcelain/glass water dish
        ctx.save();
        ctx.shadowColor = dark ? 'rgba(0,0,0,0.58)' : 'rgba(148, 163, 184, 0.24)';
        ctx.shadowBlur = 34 * s;
        ctx.shadowOffsetY = 12 * s;
        ctx.beginPath();
        ctx.arc(cx, cy, R, 0, Math.PI * 2);
        ctx.fillStyle = dark ? '#0b101b' : '#fbfdff';
        ctx.fill();
        ctx.restore();

        // Clip interior of circular water basin
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, R, 0, Math.PI * 2);
        ctx.clip();

        // Serene ice-water basin fill
        const basinG = ctx.createRadialGradient(ox, oy, 4 * s, cx, cy, R * 1.15);
        if (dark) {
          basinG.addColorStop(0, 'rgba(56, 189, 248, 0.24)');
          basinG.addColorStop(0.55, 'rgba(14, 165, 233, 0.09)');
          basinG.addColorStop(1, '#090e18');
        } else {
          basinG.addColorStop(0, 'rgba(186, 230, 253, 0.56)');
          basinG.addColorStop(0.45, 'rgba(224, 242, 254, 0.36)');
          basinG.addColorStop(1, '#ffffff');
        }
        ctx.fillStyle = basinG;
        ctx.fillRect(cx - R, cy - R, R * 2, R * 2);

        // Authentic Doppler-shifted moving-source wave rings (each ring centered at its emission point!)
        const waveSpeed = 0.42;
        for (let i = 0; i < ringCount; i++) {
          const prog = ((elapsed * waveSpeed + i / ringCount) % 1);
          const emitTime = elapsed - prog / waveSpeed;
          const ex = idle.idle ? cx + Math.cos(emitTime * 0.92) * 0.24 * R : ox - (ox - cx) * prog * 0.45;
          const ey = idle.idle ? cy + Math.sin(emitTime * 0.92) * 0.24 * R : oy - (oy - cy) * prog * 0.45;
          const rad = prog * R * 1.42;
          const alpha = Math.sin(prog * Math.PI) * (dark ? 0.54 : 0.46);

          // Soft translucent liquid wave band
          ctx.beginPath();
          ctx.arc(ex, ey, rad, 0, Math.PI * 2);
          ctx.strokeStyle = dark
            ? 'rgba(125, 211, 252, ' + (alpha * 0.34).toFixed(3) + ')'
            : 'rgba(125, 211, 252, ' + (alpha * 0.48).toFixed(3) + ')';
          ctx.lineWidth = (5.5 + (1 - prog) * 5.0) * s;
          ctx.stroke();

          // Crisp sky-blue crest line
          ctx.beginPath();
          ctx.arc(ex, ey, rad, 0, Math.PI * 2);
          ctx.strokeStyle = dark
            ? 'rgba(125, 211, 252, ' + alpha.toFixed(3) + ')'
            : 'rgba(56, 189, 248, ' + alpha.toFixed(3) + ')';
          ctx.lineWidth = (1.1 + (1 - prog) * 1.4) * s;
          ctx.stroke();

          if (rad > 8 * s) {
            ctx.beginPath();
            ctx.arc(ex, ey, rad - 2.6 * s, 0, Math.PI * 2);
            ctx.strokeStyle = dark
              ? 'rgba(224, 242, 254, ' + (alpha * 0.45).toFixed(3) + ')'
              : 'rgba(255, 255, 255, ' + (alpha * 0.88).toFixed(3) + ')';
            ctx.lineWidth = 1.1 * s;
            ctx.stroke();
          }
        }

        // Click-spawned transient ripples
        for (let p = pulses.length - 1; p >= 0; p--) {
          const age = nowSec - pulses[p].born;
          if (age > 2.4) { pulses.splice(p, 1); continue; }
          const pr = (age / 2.4) * R * 1.5;
          const pa = (1 - age / 2.4) * 0.72;
          ctx.beginPath();
          ctx.arc(cx + pulses[p].x * R, cy + pulses[p].y * R, pr, 0, Math.PI * 2);
          ctx.strokeStyle = accent;
          ctx.globalAlpha = pa;
          ctx.lineWidth = 1.8 * s;
          ctx.stroke();
          ctx.globalAlpha = 1;
        }

        // Crisp glowing cobalt droplet at wave source
        const beadG = ctx.createRadialGradient(ox - 1.5 * s, oy - 1.5 * s, 0.5, ox, oy, 8.5 * s);
        beadG.addColorStop(0, '#93c5fd');
        beadG.addColorStop(0.55, '#2563eb');
        beadG.addColorStop(1, 'rgba(37, 99, 235, 0)');
        ctx.fillStyle = beadG;
        ctx.beginPath();
        ctx.arc(ox, oy, 8.5 * s, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.arc(ox, oy, 4.0 * s, 0, Math.PI * 2);
        ctx.fillStyle = '#2563eb';
        ctx.fill();

        ctx.beginPath();
        ctx.arc(ox - 1.2 * s, oy - 1.2 * s, 1.35 * s, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.fill();

        // Inner circular rim bevel
        const rimG = ctx.createLinearGradient(cx - R, cy - R, cx + R, cy + R);
        rimG.addColorStop(0, dark ? 'rgba(255,255,255,0.16)' : 'rgba(255,255,255,0.95)');
        rimG.addColorStop(1, dark ? 'rgba(56,189,248,0.12)' : 'rgba(148,163,184,0.22)');
        ctx.strokeStyle = rimG;
        ctx.lineWidth = 2.4 * s;
        ctx.beginPath();
        ctx.arc(cx, cy, R - 1 * s, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        // Outer hairline contour
        ctx.beginPath();
        ctx.arc(cx, cy, R, 0, Math.PI * 2);
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.10)' : 'rgba(15,23,42,0.065)';
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.restore();
      });
    `,
  },

  // 13. motion-eclipse-corona
  {
    slug: 'motion-eclipse-corona',
    section: 'motion',
    group: 'webgl-glass',
    titleZh: '日冕冷蓝光环',
    titleEn: 'Eclipse Cold-Blue Corona',
    summaryZh: '深邃暗黑 OLED 舞台上的黑曜日全食圆盘，边缘环绕柔和蓝宝石日冕辉光与绕环滑行的纯净冰白钻石环耀斑。',
    summaryEn: 'Pure dark OLED obsidian eclipse disc rimmed by a silky cold-sapphire corona and orbiting white-cyan diamond-ring flare.',
    tags: ['WebGL2', '暗黑质感', '光学材质'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    usesWebGL: false,
    params: [
      { key: 'intensity', labelZh: '日冕辉度', labelEn: 'Corona Intensity', type: 'range', defaultValue: 1.18, min: 0.5, max: 1.8, step: 0.05 },
      { key: 'accent', labelZh: '冷蓝光色', labelEn: 'Corona Hue', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `<canvas id="cv" class="ec-cv"></canvas>`,
    css: `.ec-cv { width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; }`,
    js: `
      const cv = document.getElementById('cv');
      const ctx = cv.getContext('2d');
      const idle = FORMA.createIdleController(cv, 2200);
      let targetAngle = -2.25;
      let currentAngle = -2.25;

      function point(e) {
        const rect = cv.getBoundingClientRect();
        targetAngle = Math.atan2(e.clientY - rect.top - rect.height * 0.5, e.clientX - rect.left - rect.width * 0.5);
        idle.markInput();
      }
      cv.addEventListener('pointerdown', point);
      cv.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' || e.buttons > 0) point(e); });
      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt, elapsed }) => {
        const rect = cv.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, Math.round(rect.width));
        const h = Math.max(1, Math.round(rect.height));
        if (cv.width !== w * dpr || cv.height !== h * dpr) { cv.width = w * dpr; cv.height = h * dpr; }

        if (idle.idle) {
          targetAngle = -2.35 + elapsed * 0.92;
        }
        let diff = targetAngle - currentAngle;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        currentAngle += diff * Math.min(1, dt * 8.5);
        const fa = currentAngle;

        const dark = FORMA.theme === 'dark';
        const intensity = (Number(FORMA.params.intensity) || 1.18) * 0.80;
        const accent = String(FORMA.params.accent || '#38bdf8');
        const s = FORMA.clamp(Math.min(w / 600, h / 400), 0.74, 1.36);
        const cx = w * 0.5, cy = h * 0.5;
        const R = Math.min(w, h) * 0.275;

        ctx.save();
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.fillStyle = dark ? '#040507' : '#080c16';
        ctx.fillRect(0, 0, w, h);

        const fx = cx + Math.cos(fa) * R;
        const fy = cy + Math.sin(fa) * R;

        // 1) Silky focused sapphire coronal aura around the obsidian disc
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        const baseCorona = ctx.createRadialGradient(cx, cy, R * 0.90, cx, cy, R * 1.48);
        baseCorona.addColorStop(0.0, 'rgba(125, 211, 252, ' + Math.min(0.42, 0.30 * intensity).toFixed(3) + ')');
        baseCorona.addColorStop(0.32, 'rgba(37, 99, 235, ' + Math.min(0.28, 0.18 * intensity).toFixed(3) + ')');
        baseCorona.addColorStop(0.70, 'rgba(15, 23, 42, 0.03)');
        baseCorona.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = baseCorona;
        ctx.fillRect(0, 0, w, h);

        // 2) Focused atmospheric coronal plume behind diamond-ring flare
        const plumeX = cx + Math.cos(fa) * (R * 1.14);
        const plumeY = cy + Math.sin(fa) * (R * 1.14);
        const plume = ctx.createRadialGradient(plumeX, plumeY, 3 * s, plumeX, plumeY, R * 1.08 * intensity);
        plume.addColorStop(0.0, 'rgba(186, 230, 253, ' + Math.min(0.56, 0.44 * intensity).toFixed(3) + ')');
        plume.addColorStop(0.32, accent + '44');
        plume.addColorStop(0.68, 'rgba(29, 78, 216, 0.14)');
        plume.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = plume;
        ctx.fillRect(0, 0, w, h);
        ctx.restore();

        // 3) Obsidian pure black solar disc
        ctx.beginPath();
        ctx.arc(cx, cy, R, 0, Math.PI * 2);
        ctx.fillStyle = '#040509';
        ctx.fill();

        // 4) Fine cold-blue full Fresnel rim + glowing directional diamond-ring crescent
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.beginPath();
        ctx.arc(cx, cy, R + 0.8 * s, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(125, 211, 252, 0.44)';
        ctx.lineWidth = 1.7 * s;
        ctx.stroke();

        for (let k = 0; k < 3; k++) {
          const span = (0.64 - k * 0.18);
          const alpha = (0.40 + k * 0.28);
          ctx.beginPath();
          ctx.arc(cx, cy, R + 0.8 * s, fa - span, fa + span);
          ctx.strokeStyle = k === 2 ? 'rgba(255, 255, 255, 0.98)' : 'rgba(186, 230, 253, ' + alpha.toFixed(2) + ')';
          ctx.lineWidth = (3.8 - k * 0.9) * s;
          ctx.lineCap = 'round';
          ctx.stroke();
        }

        // Pure dazzling diamond-ring hot spot bloom
        const hot = ctx.createRadialGradient(fx, fy, 0.5, fx, fy, 40 * s * intensity);
        hot.addColorStop(0.0, '#ffffff');
        hot.addColorStop(0.22, 'rgba(224, 244, 255, 0.92)');
        hot.addColorStop(0.48, accent + '66');
        hot.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = hot;
        ctx.beginPath();
        ctx.arc(fx, fy, 40 * s * intensity, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        ctx.restore();
      });
    `,
  },

  // 14. motion-orbital-lens
  {
    slug: 'motion-orbital-lens',
    section: 'motion',
    group: 'webgl-glass',
    titleZh: '精密光学光圈环',
    titleEn: 'Precision Optical Aperture Ring',
    summaryZh: '纯黑舞台上精密阳极氧化金属镜头桶与呼吸式九边形机械光圈，中央呈现多层蓝宝石光学镀膜与柔光折射反光。',
    summaryEn: 'Dark anodized precision lens barrel with breathing polygonal iris blades framing a glowing sapphire multi-coated glass core.',
    tags: ['WebGL2', '光学材质', '暗黑质感'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    usesWebGL: false,
    params: [
      { key: 'blades', labelZh: '叶片数量', labelEn: 'Blade Count', type: 'range', defaultValue: 9, min: 6, max: 12, step: 1 },
      { key: 'accent', labelZh: '镀膜反光色', labelEn: 'Coating Tint', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `<canvas id="cv" class="ap-cv"></canvas>`,
    css: `.ap-cv { width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; }`,
    js: `
      const cv = document.getElementById('cv');
      const ctx = cv.getContext('2d');
      const idle = FORMA.createIdleController(cv, 2200);
      const openSpring = new FORMA.Spring(0.58, { stiffness: 155, damping: 19 });
      const glintX = new FORMA.Spring(0, { stiffness: 120, damping: 18 });
      const glintY = new FORMA.Spring(0, { stiffness: 120, damping: 18 });
      let clickStop = 0;

      function updateOpen(e) {
        const rect = cv.getBoundingClientRect();
        const nx = (e.clientX - rect.left - rect.width * 0.5) / (Math.min(rect.width, rect.height) * 0.48);
        const ny = (e.clientY - rect.top - rect.height * 0.5) / (Math.min(rect.width, rect.height) * 0.48);
        const dist = Math.hypot(nx, ny);
        openSpring.set(FORMA.clamp(1.05 - dist * 0.82, 0.20, 0.96));
        glintX.set(FORMA.clamp(nx, -1, 1));
        glintY.set(FORMA.clamp(ny, -1, 1));
        idle.markInput();
      }
      cv.addEventListener('pointerdown', (e) => {
        clickStop = (clickStop + 1) % 3;
        const stops = [0.88, 0.34, 0.62];
        openSpring.set(stops[clickStop]);
        const rect = cv.getBoundingClientRect();
        glintX.set(FORMA.clamp((e.clientX - rect.left) / rect.width * 2 - 1, -1, 1));
        glintY.set(FORMA.clamp((e.clientY - rect.top) / rect.height * 2 - 1, -1, 1));
        idle.markInput();
      });
      cv.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' || e.buttons > 0) updateOpen(e); });
      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt, elapsed }) => {
        const rect = cv.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, Math.round(rect.width));
        const h = Math.max(1, Math.round(rect.height));
        if (cv.width !== w * dpr || cv.height !== h * dpr) { cv.width = w * dpr; cv.height = h * dpr; }

        if (idle.idle) {
          openSpring.set(0.62 + Math.sin(elapsed * 1.15 - 0.6) * 0.32);
          glintX.set(Math.cos(elapsed * 0.75) * 0.35);
          glintY.set(Math.sin(elapsed * 0.75) * 0.35);
        }
        const open = FORMA.clamp(openSpring.step(dt), 0.18, 0.98);
        const gx = glintX.step(dt);
        const gy = glintY.step(dt);
        const dark = FORMA.theme === 'dark';
        const blades = Math.round(Number(FORMA.params.blades) || 9);
        const accent = String(FORMA.params.accent || '#38bdf8');
        const s = FORMA.clamp(Math.min(w / 600, h / 400), 0.74, 1.36);
        const cx = w * 0.5, cy = h * 0.5;
        const barrelR = Math.min(w, h) * 0.355;
        const innerR = barrelR * 0.80;
        const irisR = innerR * (0.44 + open * 0.44);

        ctx.save();
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.fillStyle = dark ? '#040507' : '#0b101b';
        ctx.fillRect(0, 0, w, h);

        // Subtle cool teal-sapphire ambient spill behind anodized barrel
        const spill = ctx.createRadialGradient(cx, cy, barrelR * 0.65, cx, cy, barrelR * 1.55);
        spill.addColorStop(0, accent + (open > 0.5 ? '20' : '12'));
        spill.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = spill;
        ctx.fillRect(0, 0, w, h);

        // Multi-stepped anodized metallic precision lens barrel
        const ringDefs = [
          { r: barrelR, fill: '#11141c', stroke: 'rgba(255,255,255,0.13)' },
          { r: barrelR * 0.94, fill: '#090c11', stroke: 'rgba(255,255,255,0.08)' },
          { r: barrelR * 0.87, fill: '#131822', stroke: 'rgba(148,163,184,0.14)' },
        ];
        ringDefs.forEach((rd) => {
          ctx.beginPath();
          ctx.arc(cx, cy, rd.r, 0, Math.PI * 2);
          ctx.fillStyle = rd.fill;
          ctx.fill();
          ctx.strokeStyle = rd.stroke;
          ctx.lineWidth = 1.1 * s;
          ctx.stroke();
        });

        // Clip interior to inner lens barrel
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, innerR, 0, Math.PI * 2);
        ctx.clip();

        // Deep photorealistic multi-coated teal-cyan-sapphire glass optical element
        const optX = cx + gx * innerR * 0.16;
        const optY = cy + gy * innerR * 0.16;
        const glassG = ctx.createRadialGradient(optX, optY, 1 * s, cx, cy, innerR * 1.02);
        glassG.addColorStop(0.0, 'rgba(220, 248, 255, ' + (0.42 + open * 0.36).toFixed(3) + ')');
        glassG.addColorStop(0.20, 'rgba(72, 186, 224, ' + (0.48 + open * 0.30).toFixed(3) + ')');
        glassG.addColorStop(0.46, 'rgba(29, 98, 198, ' + (0.42 + open * 0.24).toFixed(3) + ')');
        glassG.addColorStop(0.76, '#091930');
        glassG.addColorStop(1.0, '#04070e');
        ctx.fillStyle = glassG;
        ctx.fillRect(cx - innerR, cy - innerR, innerR * 2, innerR * 2);

        // Soft concentric multi-coating lens element reflections
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        const coatR = irisR * 0.72;
        ctx.strokeStyle = 'rgba(165, 232, 252, ' + (0.16 + open * 0.18).toFixed(3) + ')';
        ctx.lineWidth = 2.0 * s;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(cx - gx * 4 * s, cy - gy * 4 * s, coatR, -2.25 + gx * 0.3, -0.85 + gx * 0.3);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(56, 189, 248, ' + (0.14 + open * 0.14).toFixed(3) + ')';
        ctx.lineWidth = 1.4 * s;
        ctx.beginPath();
        ctx.arc(cx + gx * 5 * s, cy + gy * 5 * s, irisR * 0.86, 0.70 - gy * 0.25, 1.95 - gy * 0.25);
        ctx.stroke();
        ctx.restore();

        // Curved overlapping matte-anodized mechanical diaphragm blades (smooth rounded iris!)
        const rot = open * 0.44 + gx * 0.18;
        for (let i = 0; i < blades; i++) {
          const a1 = (i / blades) * Math.PI * 2 + rot;
          const a2 = ((i + 1) / blades) * Math.PI * 2 + rot;
          const am = (a1 + a2) * 0.5;
          const p1x = cx + Math.cos(a1) * irisR;
          const p1y = cy + Math.sin(a1) * irisR;
          const p2x = cx + Math.cos(a2) * irisR;
          const p2y = cy + Math.sin(a2) * irisR;
          const ctrlX = cx + Math.cos(am) * (irisR * 1.03);
          const ctrlY = cy + Math.sin(am) * (irisR * 1.03);
          const o1x = cx + Math.cos(a1 + 0.58) * (innerR * 1.44);
          const o1y = cy + Math.sin(a1 + 0.58) * (innerR * 1.44);
          const o2x = cx + Math.cos(a2 + 0.58) * (innerR * 1.44);
          const o2y = cy + Math.sin(a2 + 0.58) * (innerR * 1.44);

          ctx.beginPath();
          ctx.moveTo(p1x, p1y);
          ctx.quadraticCurveTo(ctrlX, ctrlY, p2x, p2y);
          ctx.lineTo(o2x, o2y);
          ctx.lineTo(o1x, o1y);
          ctx.closePath();

          const bg = ctx.createLinearGradient(p1x, p1y, o1x, o1y);
          bg.addColorStop(0, '#121620');
          bg.addColorStop(1, '#07090e');
          ctx.fillStyle = bg;
          ctx.fill();
          ctx.strokeStyle = 'rgba(148, 163, 184, 0.11)';
          ctx.lineWidth = 0.85 * s;
          ctx.stroke();
        }
        ctx.restore();

        // Top subtle specular rim catchlight on outer lens barrel
        ctx.beginPath();
        ctx.arc(cx, cy, barrelR - 1 * s, -2.4, -0.75);
        ctx.strokeStyle = 'rgba(226, 232, 240, 0.24)';
        ctx.lineWidth = 1.4 * s;
        ctx.stroke();

        ctx.restore();
      });
    `,
  },

  // 15. motion-liquid-slider
  {
    slug: 'motion-liquid-slider',
    section: 'motion',
    group: 'webgl-glass',
    titleZh: '液态玻璃精密滑块',
    titleEn: 'Liquid Glass Precision Slider',
    summaryZh: '纯白画廊舞台上的精密内刻度胶囊滑轨，搭配 WebGL2 透明折射水滴胶囊滑块与顶部 INTENSITY 实时百分比读数。',
    summaryEn: 'Pure white gallery precision ticked capsule track with a refractive WebGL2 glass pill thumb and live INTENSITY readout.',
    tags: ['WebGL2', '液态玻璃', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'refract', labelZh: '透镜折射', labelEn: 'Lens Refraction', type: 'range', defaultValue: 0.068, min: 0.02, max: 0.10, step: 0.002 },
      { key: 'accent', labelZh: '滑轨强调色', labelEn: 'Track Accent', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `<canvas id="cv" class="sl-cv"></canvas>`,
    css: `.sl-cv { width: 100%; height: 100%; display: block; cursor: ew-resize; touch-action: none; }`,
    js: `${CRYSTAL_GLASS_GL_HELPER}
      const canvas = document.getElementById('cv');
      const surface = createCrystalGlass(canvas);
      const idle = FORMA.createIdleController(canvas, 2200);
      const valSpring = new FORMA.Spring(0.28, { stiffness: 220, damping: 22 });
      let dragging = false;

      function updateVal(e) {
        const rect = canvas.getBoundingClientRect();
        const s = FORMA.clamp(Math.min(rect.width / 600, rect.height / 390), 0.74, 1.38);
        const trackW = Math.min(rect.width * 0.84, 512 * s);
        const left = (rect.width - trackW) * 0.5;
        const t = FORMA.clamp((e.clientX - rect.left - left) / trackW, 0.04, 0.96);
        valSpring.set(t);
        idle.markInput();
      }
      canvas.addEventListener('pointerdown', (e) => { dragging = true; canvas.setPointerCapture(e.pointerId); updateVal(e); });
      canvas.addEventListener('pointermove', (e) => {
        if (dragging || e.buttons > 0 || e.pointerType === 'mouse') {
          const rect = canvas.getBoundingClientRect();
          if (dragging || Math.abs(e.clientY - rect.top - rect.height * 0.52) < 62) updateVal(e);
        }
      });
      window.addEventListener('pointerup', () => { dragging = false; });
      window.addEventListener('resize', () => surface.resize());
      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt, elapsed }) => {
        surface.resize();
        const w = surface.width, h = surface.height;
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#2563eb');
        const s = FORMA.clamp(Math.min(w / 600, h / 390), 0.74, 1.38);

        if (idle.idle && !dragging) {
          valSpring.set(0.50 + Math.sin(elapsed * 1.15 - 1.1) * 0.35);
        }
        const v = FORMA.clamp(valSpring.step(dt), 0.03, 0.97);
        const cx = w * 0.5, cy = h * 0.53;
        const trackW = Math.min(w * 0.84, 512 * s);
        const trackH = 34 * s;
        const left = cx - trackW * 0.5;
        const thumbX = left + v * trackW;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#05070c' : '#ffffff';
          ctx.fillRect(0, 0, bw, bh);

          // Soft ambient sky-blue glow following the glass thumb
          const glow = ctx.createRadialGradient(thumbX, cy + 4 * s, 10 * s, thumbX, cy + 4 * s, 138 * s);
          if (dark) {
            glow.addColorStop(0, accent + '48');
            glow.addColorStop(0.55, accent + '16');
            glow.addColorStop(1, 'rgba(0,0,0,0)');
          } else {
            glow.addColorStop(0, 'rgba(96, 165, 250, 0.44)');
            glow.addColorStop(0.50, 'rgba(186, 230, 253, 0.22)');
            glow.addColorStop(1, 'rgba(255,255,255,0)');
          }
          ctx.fillStyle = glow;
          ctx.fillRect(0, 0, bw, bh);

          // Top header row: INTENSITY (left) and 63% (right)
          ctx.textBaseline = 'middle';
          ctx.textAlign = 'left';
          ctx.fillStyle = dark ? 'rgba(148,163,184,0.68)' : 'rgba(100,116,139,0.74)';
          ctx.font = '600 ' + Math.round(10.5 * s) + 'px "SF Mono", ui-monospace, monospace';
          ctx.fillText('I N T E N S I T Y', left + 2 * s, cy - 42 * s);

          ctx.textAlign = 'right';
          ctx.fillStyle = dark ? '#f8fafc' : '#0f1218';
          ctx.font = '700 ' + Math.round(18 * s) + 'px "SF Pro Text", -apple-system, sans-serif';
          ctx.fillText(Math.round(v * 100) + '%', left + trackW - 2 * s, cy - 42 * s);

          // Capsule track base + active cobalt fill clipped inside
          ctx.save();
          ctx.beginPath();
          ctx.roundRect(left, cy - trackH * 0.5, trackW, trackH, trackH * 0.5);
          ctx.fillStyle = dark ? '#161a24' : '#f1f4f9';
          ctx.fill();
          ctx.clip();

          // Vibrant cobalt active fill
          const fg = ctx.createLinearGradient(left, cy, left + trackW, cy);
          fg.addColorStop(0, accent);
          fg.addColorStop(0.65, '#3b82f6');
          fg.addColorStop(1, '#60a5fa');
          ctx.fillStyle = fg;
          ctx.fillRect(left, cy - trackH * 0.5, v * trackW, trackH);

          // Crisp vertical ruler ticks embedded INSIDE the capsule track
          const tickCount = 21;
          const padIn = 18 * s;
          const innerW = trackW - padIn * 2;
          for (let i = 0; i < tickCount; i++) {
            const tx = left + padIn + (i / (tickCount - 1)) * innerW;
            const major = i % 5 === 0;
            const th = (major ? 16 : 9) * s;
            const filled = tx <= thumbX;
            ctx.fillStyle = filled
              ? 'rgba(255, 255, 255, ' + (major ? 0.56 : 0.32) + ')'
              : (dark ? 'rgba(255,255,255,' + (major ? 0.20 : 0.12) + ')' : 'rgba(148,163,184,' + (major ? 0.40 : 0.24) + ')');
            ctx.fillRect(tx - 0.85 * s, cy - th * 0.5, 1.7 * s, th);
          }
          ctx.restore();

          // Subtle hairline border around track
          ctx.beginPath();
          ctx.roundRect(left, cy - trackH * 0.5, trackW, trackH, trackH * 0.5);
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.10)' : 'rgba(15,23,42,0.07)';
          ctx.lineWidth = 1;
          ctx.stroke();

          // Bottom scale labels: 00  25  50  75  100
          const stops = ['00', '25', '50', '75', '100'];
          ctx.textAlign = 'center';
          ctx.font = '600 ' + Math.round(10 * s) + 'px "SF Mono", ui-monospace, monospace';
          stops.forEach((lbl, idx) => {
            const sx = left + 18 * s + (idx / 4) * (trackW - 36 * s);
            const active = Math.abs(idx * 0.25 - v) < 0.14;
            ctx.fillStyle = active
              ? accent
              : (dark ? 'rgba(148,163,184,0.45)' : 'rgba(148,163,184,0.75)');
            ctx.fillText(lbl, sx, cy + 35 * s);
          });
        });

        const thumbH = 52 * s;
        const stretch = 1 + Math.min(Math.abs(valSpring.velocity) * 0.14, 0.26);
        surface.render(
          [{ x: thumbX, y: cy, w: 86 * s, h: thumbH, r: thumbH * 0.5, stretchX: stretch, circle: false }],
          {
            dark,
            hitBoxes: [{ x: left, y: cy - 30 * s, w: trackW, h: 60 * s }],
            domeDepth: (thumbH * 0.44) / Math.max(h, 1),
            refract: Number(FORMA.params.refract) || 0.068,
            dispersion: 0.22,
            tintAlpha: dark ? 0.06 : 0.04,
            rimTint: dark ? 0.22 : 0.26,
            rimGlow: 0.30,
            shadowAmt: 0.64,
            tintColor: '#bae6fd',
            accent,
            glowColor: '#60a5fa',
            glowStrength: dark ? 0.58 : 0.62,
          }
        );
      });
    `,
  },

  // 16. motion-haptic-matrix
  {
    slug: 'motion-haptic-matrix',
    section: 'motion',
    group: 'webgl-glass',
    titleZh: '3×3 液态玻璃触感矩阵',
    titleEn: '3×3 Haptic Glass Matrix',
    summaryZh: '纯白画廊上的 3×3 磨砂玻璃触感微光按键矩阵，左上角带极细编号，按压或划过时向邻近按键传递冰蓝中心光点弹簧波纹。',
    summaryEn: 'Airy 3×3 frosted white glass pad matrix with corner micro-indices and coupled cobalt center haptic light ripples.',
    tags: ['WebGL2', '液态玻璃', '微交互'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: false,
    params: [
      { key: 'coupling', labelZh: '波纹耦合', labelEn: 'Wave Coupling', type: 'range', defaultValue: 0.62, min: 0.2, max: 0.9, step: 0.05 },
      { key: 'accent', labelZh: '触感高亮色', labelEn: 'Ripple Accent', type: 'color', defaultValue: '#2563eb' },
    ],
    html: `<canvas id="cv" class="hm-cv"></canvas>`,
    css: `.hm-cv { width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; }`,
    js: `
      const cv = document.getElementById('cv');
      const ctx = cv.getContext('2d');
      const idle = FORMA.createIdleController(cv, 2200);

      const springs = [];
      const glowSprings = [];
      const delays = [];
      for (let i = 0; i < 9; i++) {
        springs.push(new FORMA.Spring(1, { stiffness: 290, damping: 18 }));
        glowSprings.push(new FORMA.Spring(0, { stiffness: 120, damping: 16 }));
        delays.push([]);
      }

      function triggerPad(index, strength) {
        const r0 = Math.floor(index / 3), c0 = index % 3;
        const coupling = Number(FORMA.params.coupling) || 0.62;
        const now = performance.now();
        for (let i = 0; i < 9; i++) {
          const r = Math.floor(i / 3), c = i % 3;
          const dist = Math.hypot(r - r0, c - c0);
          const falloff = Math.exp(-dist * (1.12 - coupling * 0.56));
          delays[i].push({ fireAt: now + dist * 65, offAt: now + dist * 65 + 520, strength: strength * falloff, glow: falloff, fired: false });
        }
      }

      function hitPad(e) {
        const rect = cv.getBoundingClientRect();
        const s = FORMA.clamp(Math.min(rect.width / 600, rect.height / 400), 0.72, 1.38);
        const padSize = 68 * s;
        const gap = 10 * s;
        const gridW = padSize * 3 + gap * 2;
        const startX = (rect.width - gridW) * 0.5;
        const startY = (rect.height - gridW) * 0.5;
        const px = e.clientX - rect.left - startX;
        const py = e.clientY - rect.top - startY;
        const col = Math.floor(px / (padSize + gap));
        const row = Math.floor(py / (padSize + gap));
        if (col >= 0 && col < 3 && row >= 0 && row < 3) return row * 3 + col;
        return -1;
      }

      let lastHover = -1;
      cv.addEventListener('pointermove', (e) => {
        const idx = hitPad(e);
        if (idx >= 0 && idx !== lastHover) {
          lastHover = idx;
          triggerPad(idx, 1.8);
          idle.markInput();
        } else if (idx < 0) {
          lastHover = -1;
        }
      });
      cv.addEventListener('pointerdown', (e) => {
        const idx = hitPad(e);
        triggerPad(idx >= 0 ? idx : 4, 3.4);
        idle.markInput();
      });

      const pattern = [4, 5, 8, 7, 3, 0, 1, 2, 6];
      let pIdx = 1;
      let autoClock = 0.25;
      triggerPad(4, 3.0);
      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt }) => {
        const rect = cv.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, Math.round(rect.width));
        const h = Math.max(1, Math.round(rect.height));
        if (cv.width !== w * dpr || cv.height !== h * dpr) { cv.width = w * dpr; cv.height = h * dpr; }

        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#2563eb');
        const s = FORMA.clamp(Math.min(w / 600, h / 400), 0.72, 1.38);

        if (idle.idle) {
          autoClock += Math.max(0, dt);
          if (autoClock >= 0.85) {
            autoClock = 0;
            triggerPad(pattern[pIdx % pattern.length], 2.8);
            pIdx++;
          }
        }

        const now = performance.now();
        for (let i = 0; i < 9; i++) {
          const q = delays[i];
          for (let j = q.length - 1; j >= 0; j--) {
            if (!q[j].fired && now >= q[j].fireAt) {
              q[j].fired = true;
              springs[i].impulse(-q[j].strength);
              glowSprings[i].set(Math.max(glowSprings[i].target, q[j].glow));
            }
            if (now >= q[j].offAt) {
              glowSprings[i].set(0);
              q.splice(j, 1);
            }
          }
        }

        ctx.save();
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.fillStyle = dark ? '#05070c' : '#ffffff';
        ctx.fillRect(0, 0, w, h);

        const padSize = 68 * s;
        const gap = 10 * s;
        const padIn = 14 * s;
        const gridW = padSize * 3 + gap * 2;
        const trayW = gridW + padIn * 2;
        const trayX = (w - trayW) * 0.5;
        const trayY = (h - trayW) * 0.5;

        // Compact jewel-like frosted outer tray with soft sky-blue elevation shadow
        ctx.save();
        ctx.shadowColor = dark ? 'rgba(0,0,0,0.55)' : 'rgba(148, 163, 184, 0.22)';
        ctx.shadowBlur = 32 * s;
        ctx.shadowOffsetY = 12 * s;
        ctx.beginPath();
        ctx.roundRect(trayX, trayY, trayW, trayW, 24 * s);
        ctx.fillStyle = dark ? 'rgba(16, 20, 30, 0.90)' : 'rgba(244, 247, 252, 0.96)';
        ctx.fill();
        ctx.restore();

        ctx.beginPath();
        ctx.roundRect(trayX, trayY, trayW, trayW, 24 * s);
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.09)' : 'rgba(148, 163, 184, 0.20)';
        ctx.lineWidth = 1;
        ctx.stroke();

        const startX = trayX + padIn;
        const startY = trayY + padIn;

        for (let i = 0; i < 9; i++) {
          const r = Math.floor(i / 3), c = i % 3;
          const sc = FORMA.clamp(springs[i].step(dt), 0.88, 1.05);
          const gl = FORMA.clamp(glowSprings[i].step(dt), 0, 1);
          const cx = startX + c * (padSize + gap) + padSize * 0.5;
          const cy = startY + r * (padSize + gap) + padSize * 0.5;
          const pw = padSize * sc;
          const px = cx - pw * 0.5;
          const py = cy - pw * 0.5;
          const rad = 14 * s * sc;

          // Pad drop shadow / active cobalt glow
          ctx.save();
          if (gl > 0.03) {
            ctx.shadowColor = 'rgba(59, 130, 246, ' + (gl * 0.36).toFixed(3) + ')';
            ctx.shadowBlur = (10 + gl * 16) * s;
            ctx.shadowOffsetY = 4 * s;
          } else {
            ctx.shadowColor = dark ? 'rgba(0,0,0,0.42)' : 'rgba(148, 163, 184, 0.16)';
            ctx.shadowBlur = 10 * s;
            ctx.shadowOffsetY = 3 * s;
          }
          ctx.beginPath();
          ctx.roundRect(px, py, pw, pw, rad);
          const pg = ctx.createLinearGradient(px, py, px + pw, py + pw);
          if (dark) {
            pg.addColorStop(0, 'rgba(32, 37, 48, 0.94)');
            pg.addColorStop(1, 'rgba(18, 21, 30, 0.96)');
          } else {
            pg.addColorStop(0, '#ffffff');
            pg.addColorStop(1, '#f3f7fc');
          }
          ctx.fillStyle = pg;
          ctx.fill();
          ctx.restore();

          // Active velvety cobalt-sky radial haptic bloom inside pad
          if (gl > 0.02) {
            ctx.save();
            ctx.beginPath();
            ctx.roundRect(px, py, pw, pw, rad);
            ctx.clip();
            const bg = ctx.createRadialGradient(cx, cy, 1, cx, cy, pw * 0.72);
            bg.addColorStop(0, accent + Math.round(gl * 115).toString(16).padStart(2, '0'));
            bg.addColorStop(0.5, 'rgba(56, 189, 248, ' + (gl * 0.34).toFixed(3) + ')');
            bg.addColorStop(1, 'rgba(186, 230, 253, ' + (gl * 0.12).toFixed(3) + ')');
            ctx.fillStyle = bg;
            ctx.fillRect(px, py, pw, pw);
            ctx.restore();
          }

          // Pad hairline border
          ctx.beginPath();
          ctx.roundRect(px, py, pw, pw, rad);
          ctx.strokeStyle = gl > 0.04
            ? 'rgba(59, 130, 246, ' + (0.24 + gl * 0.56).toFixed(3) + ')'
            : (dark ? 'rgba(255,255,255,0.08)' : 'rgba(148, 163, 184, 0.24)');
          ctx.lineWidth = 1;
          ctx.stroke();

          // Corner micro index 01..09
          ctx.fillStyle = dark ? 'rgba(148,163,184,0.62)' : 'rgba(100,116,139,0.68)';
          ctx.font = '600 ' + Math.round(8.5 * s * sc) + 'px "SF Mono", ui-monospace, monospace';
          ctx.textAlign = 'left';
          ctx.textBaseline = 'top';
          ctx.fillText('0' + (i + 1), px + 8 * s * sc, py + 7 * s * sc);

          // Centered haptic micro dot with cobalt bloom
          const dotR = (2.4 + gl * 2.2) * s * sc;
          if (gl > 0.04) {
            const dg = ctx.createRadialGradient(cx, cy, 0.5, cx, cy, (8 + gl * 10) * s);
            dg.addColorStop(0, accent);
            dg.addColorStop(1, 'rgba(37, 99, 235, 0)');
            ctx.fillStyle = dg;
            ctx.beginPath();
            ctx.arc(cx, cy, (8 + gl * 10) * s, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.beginPath();
          ctx.arc(cx, cy, dotR, 0, Math.PI * 2);
          ctx.fillStyle = gl > 0.04 ? accent : (dark ? 'rgba(148,163,184,0.45)' : 'rgba(148,163,184,0.52)');
          ctx.fill();
        }
        ctx.restore();
      });
    `,
  },

  // 17. motion-annular-lens
  {
    slug: 'motion-annular-lens',
    section: 'motion',
    group: 'webgl-glass',
    titleZh: '液态玻璃环形光学透镜',
    titleEn: 'Annular Optical Lens',
    summaryZh: '纯白画廊精密角度刻度盘上悬浮的连续 WebGL2 圆环玻璃透镜（甜甜圈 SDF），绕轨滑行并实时折射下方方位刻度与冰蓝光晕。',
    summaryEn: 'Continuous WebGL2 torus/annular SDF glass lens gliding over a crisp 360° azimuth dial with refractive bevel optics.',
    tags: ['WebGL2', '光学材质', '液态玻璃'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'refract', labelZh: '环形折射', labelEn: 'Ring Refraction', type: 'range', defaultValue: 0.068, min: 0.02, max: 0.11, step: 0.002 },
      { key: 'tubeWidth', labelZh: '环带厚度', labelEn: 'Ring Thickness', type: 'range', defaultValue: 24, min: 14, max: 36, step: 2, unit: 'px' },
    ],
    html: `<canvas id="cv" class="an-cv"></canvas>`,
    css: `.an-cv { width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; }`,
    js: `
      const canvas = document.getElementById('cv');
      const gl = canvas.getContext('webgl2', { antialias: true, alpha: false });
      const bgCv = document.createElement('canvas');
      const bctx = bgCv.getContext('2d');
      const idle = FORMA.createIdleController(canvas, 2200);
      const cxSpring = new FORMA.Spring(0.54, { stiffness: 135, damping: 18 });
      const cySpring = new FORMA.Spring(0.46, { stiffness: 135, damping: 18 });

      function move(e) {
        const rect = canvas.getBoundingClientRect();
        cxSpring.set(FORMA.clamp((e.clientX - rect.left) / rect.width, 0.25, 0.75));
        cySpring.set(FORMA.clamp((e.clientY - rect.top) / rect.height, 0.25, 0.75));
        idle.markInput();
      }
      canvas.addEventListener('pointerdown', move);
      canvas.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' || e.buttons > 0) move(e); });
      FORMA.onUpdate(() => {});

      const VS = \`#version 300 es
        precision highp float;
        out vec2 vUv;
        void main() {
          vec2 pos[3] = vec2[](vec2(-1.0,-1.0), vec2(3.0,-1.0), vec2(-1.0,3.0));
          gl_Position = vec4(pos[gl_VertexID], 0.0, 1.0);
          vUv = pos[gl_VertexID] * 0.5 + 0.5;
        }\`;

      const FS = \`#version 300 es
        precision highp float;
        in vec2 vUv;
        out vec4 fragColor;
        uniform sampler2D uTex;
        uniform vec2 uRes;
        uniform vec2 uCenter;
        uniform float uRingR;
        uniform float uTube;
        uniform float uRefract;
        uniform float uDark;

        float sdAnnulus(vec2 p) {
          return abs(length(p - uCenter) - uRingR) - uTube;
        }

        vec3 sampleBg(vec2 uv) {
          vec2 c = clamp(uv, vec2(0.001), vec2(0.999));
          return texture(uTex, vec2(c.x, 1.0 - c.y)).rgb;
        }

        void main() {
          float aspect = uRes.x / max(uRes.y, 1.0);
          vec2 p = (vUv - 0.5) * vec2(aspect, 1.0);
          float d = sdAnnulus(p);
          vec3 col = sampleBg(vUv);

          // Soft cool elevation shadow + luminous sky-blue gallery aura
          float dSh = sdAnnulus(p + vec2(0.0, 0.015));
          float sh = exp(-max(dSh, 0.0) * 26.0) * mix(0.22, 0.42, uDark);
          float aura = exp(-max(dSh, 0.0) * 11.0) * 0.28;
          if (uDark < 0.5) {
            col = mix(col, vec3(0.54, 0.78, 0.99), aura * smoothstep(-0.004, 0.01, d));
            col = mix(col, vec3(0.72, 0.80, 0.92), sh * smoothstep(-0.002, 0.01, d));
          } else {
            col += vec3(0.22, 0.72, 0.98) * aura * smoothstep(-0.004, 0.01, d);
          }

          float aa = fwidth(d) * 1.15 + 0.0011;
          float inside = 1.0 - smoothstep(-aa, aa, d);
          if (inside > 0.001) {
            vec2 rel = p - uCenter;
            float dist = max(length(rel), 1e-4);
            vec2 radialDir = rel / dist;
            float signedOff = (dist - uRingR) / max(uTube, 0.001);
            float domeZ = sqrt(max(0.03, 1.0 - signedOff * signedOff));
            vec2 n = radialDir * signedOff;

            // True crystal-clear torus Snell refraction + vivid chromatic fringe on refracted dial ticks
            float curve = signedOff * (0.65 + 0.85 * signedOff * signedOff);
            vec2 refUv = vUv - (radialDir * curve * uRefract * 0.65) / vec2(aspect, 1.0);
            vec2 disp = (radialDir * curve * uRefract * 0.34) / vec2(aspect, 1.0);
            float r = sampleBg(refUv - disp).r;
            float g = sampleBg(refUv).g;
            float b = sampleBg(refUv + disp).b;
            vec3 glass = vec3(r, g, b);
            float luma = dot(glass, vec3(0.299, 0.587, 0.114));
            glass = clamp(mix(vec3(luma), glass, 1.32), 0.0, 1.0);

            // Crystal-clear icy-blue glass body (ticks & labels stay razor-sharp inside!)
            float edgeRim = smoothstep(0.62, 0.98, abs(signedOff));
            vec3 bodyTint = mix(vec3(0.76, 0.90, 1.0), vec3(0.10, 0.17, 0.28), uDark);
            glass = mix(glass, bodyTint, mix(0.035 + edgeRim * 0.16, 0.18, uDark));

            // Focused specular torus highlights (crisp top-left catchlight + cobalt bottom caustic)
            vec3 norm3 = normalize(vec3(n, domeZ * 0.85));
            float spec1 = pow(max(dot(norm3, normalize(vec3(-0.36, 0.74, 0.56))), 0.0), 28.0);
            float spec2 = pow(max(dot(norm3, normalize(vec3(0.42, -0.68, 0.60))), 0.0), 16.0);
            glass += vec3(1.0) * (spec1 * 0.66 + edgeRim * 0.14);
            glass += vec3(0.32, 0.70, 1.0) * (spec2 * 0.42 + edgeRim * 0.24);

            // Crisp translucent glass rim contour
            float outline = smoothstep(0.0032, 0.0, abs(d));
            glass = mix(glass, mix(vec3(0.45, 0.72, 0.95), vec3(0.75, 0.90, 1.0), uDark), outline * 0.36);
            col = mix(col, glass, inside);
          }

          fragColor = vec4(col, 1.0);
        }\`;

      let prog = null, vao = null, tex = null, uni = {};
      if (gl) {
        const comp = (t, s) => { const sh = gl.createShader(t); gl.shaderSource(sh, s); gl.compileShader(sh); return sh; };
        prog = gl.createProgram();
        gl.attachShader(prog, comp(gl.VERTEX_SHADER, VS));
        gl.attachShader(prog, comp(gl.FRAGMENT_SHADER, FS));
        gl.linkProgram(prog);
        vao = gl.createVertexArray();
        tex = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        ['uTex','uRes','uCenter','uRingR','uTube','uRefract','uDark'].forEach(k => { uni[k] = gl.getUniformLocation(prog, k); });
      }
      const ctx2d = !gl ? canvas.getContext('2d') : null;

      FORMA.createLoop(({ dt, elapsed }) => {
        const rect = canvas.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, rect.width);
        const h = Math.max(1, rect.height);
        const pw = Math.round(w * dpr), ph = Math.round(h * dpr);
        if (canvas.width !== pw || canvas.height !== ph) {
          canvas.width = pw; canvas.height = ph;
          bgCv.width = pw; bgCv.height = ph;
        }
        const dark = FORMA.theme === 'dark';
        const s = FORMA.clamp(Math.min(w / 600, h / 400), 0.74, 1.38);

        if (idle.idle) {
          const rx = Math.min(0.10, (52 * s) / Math.max(w, 1));
          const ry = Math.min(0.10, (42 * s) / Math.max(h, 1));
          cxSpring.set(0.5 + Math.cos(elapsed * 0.95) * rx);
          cySpring.set(0.5 + Math.sin(elapsed * 0.95) * ry);
        }
        const lx = cxSpring.step(dt) * w;
        const ly = cySpring.step(dt) * h;
        const cx = w * 0.5, cy = h * 0.5;
        const dialR = 136 * s;

        // Bake crisp optical azimuth protractor dial
        bctx.save();
        bctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        bctx.fillStyle = dark ? '#05070c' : '#f8f9fb';
        bctx.fillRect(0, 0, w, h);

        // Rich cobalt-sky atmospheric orb centered inside the azimuth dial
        const orb = bctx.createRadialGradient(cx, cy, 10 * s, cx, cy, dialR * 1.18);
        if (dark) {
          orb.addColorStop(0, 'rgba(56, 189, 248, 0.44)');
          orb.addColorStop(0.55, 'rgba(37, 99, 235, 0.16)');
          orb.addColorStop(1, 'rgba(0,0,0,0)');
        } else {
          orb.addColorStop(0, 'rgba(96, 165, 250, 0.54)');
          orb.addColorStop(0.50, 'rgba(147, 197, 253, 0.26)');
          orb.addColorStop(1, 'rgba(248,249,251,0)');
        }
        bctx.fillStyle = orb;
        bctx.fillRect(0, 0, w, h);

        // Concentric dial rings
        [dialR * 0.44, dialR * 0.76, dialR].forEach((rad) => {
          bctx.beginPath();
          bctx.arc(cx, cy, rad, 0, Math.PI * 2);
          bctx.strokeStyle = dark ? 'rgba(255,255,255,0.14)' : 'rgba(15,23,42,0.11)';
          bctx.lineWidth = 1;
          bctx.stroke();
        });

        // 72 radial degree ticks
        for (let i = 0; i < 72; i++) {
          const a = (i / 72) * Math.PI * 2 - Math.PI * 0.5;
          const card = i % 18 === 0;
          const major = i % 6 === 0;
          const rIn = dialR - (card ? 15 : major ? 10 : 5) * s;
          bctx.beginPath();
          bctx.moveTo(cx + Math.cos(a) * rIn, cy + Math.sin(a) * rIn);
          bctx.lineTo(cx + Math.cos(a) * dialR, cy + Math.sin(a) * dialR);
          bctx.strokeStyle = card
            ? (dark ? 'rgba(226,232,240,0.72)' : 'rgba(15,23,42,0.62)')
            : (dark ? 'rgba(255,255,255,0.18)' : 'rgba(15,23,42,0.20)');
          bctx.lineWidth = card ? 1.5 : 0.95;
          bctx.stroke();
        }

        // Center micro crosshair
        bctx.strokeStyle = dark ? 'rgba(125,211,252,0.48)' : 'rgba(2,132,199,0.42)';
        bctx.lineWidth = 1;
        bctx.beginPath();
        bctx.moveTo(cx - 10 * s, cy); bctx.lineTo(cx + 10 * s, cy);
        bctx.moveTo(cx, cy - 10 * s); bctx.lineTo(cx, cy + 10 * s);
        bctx.stroke();

        // Cardinal azimuth degree labels: 0°, 90°, 180°, 270°
        bctx.fillStyle = dark ? '#cbd5e1' : '#0f172a';
        bctx.font = '700 ' + Math.round(13 * s) + 'px "SF Mono", ui-monospace, monospace';
        bctx.textAlign = 'center';
        bctx.textBaseline = 'middle';
        bctx.fillText('0°', cx, cy - dialR - 18 * s);
        bctx.fillText('180°', cx, cy + dialR + 18 * s);
        bctx.textAlign = 'left';
        bctx.fillText('90°', cx + dialR + 14 * s, cy);
        bctx.textAlign = 'right';
        bctx.fillText('270°', cx - dialR - 14 * s, cy);
        bctx.restore();

        const tubePx = (Number(FORMA.params.tubeWidth) || 24) * s;
        const ringMidPx = 88 * s;

        if (gl && prog) {
          const aspect = w / Math.max(h, 1);
          gl.viewport(0, 0, pw, ph);
          gl.useProgram(prog);
          gl.bindVertexArray(vao);
          gl.activeTexture(gl.TEXTURE0);
          gl.bindTexture(gl.TEXTURE_2D, tex);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bgCv);
          gl.uniform1i(uni.uTex, 0);
          gl.uniform2f(uni.uRes, pw, ph);
          gl.uniform2f(uni.uCenter, (lx / w - 0.5) * aspect, 0.5 - ly / h);
          gl.uniform1f(uni.uRingR, ringMidPx / h);
          gl.uniform1f(uni.uTube, tubePx / h);
          gl.uniform1f(uni.uRefract, Number(FORMA.params.refract) || 0.068);
          gl.uniform1f(uni.uDark, dark ? 1.0 : 0.0);
          gl.drawArrays(gl.TRIANGLES, 0, 3);
        } else if (ctx2d) {
          ctx2d.drawImage(bgCv, 0, 0);
          ctx2d.save();
          ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
          ctx2d.beginPath();
          ctx2d.arc(lx, ly, ringMidPx, 0, Math.PI * 2);
          ctx2d.strokeStyle = 'rgba(255,255,255,0.65)';
          ctx2d.lineWidth = tubePx * 2;
          ctx2d.stroke();
          ctx2d.restore();
        }
      });
    `,
  },

  // 18. motion-fresnel-lens
  {
    slug: 'motion-fresnel-lens',
    section: 'motion',
    group: 'webgl-glass',
    titleZh: '菲涅尔同心圆透镜折射',
    titleEn: 'Fresnel Concentric Lens Refraction',
    summaryZh: '纯白精密微网格画廊上水平游走的大型同心菲涅尔阶梯透镜，将下方 FRESNEL · 07 排版精准切割并呈现通透同心环带折射。',
    summaryEn: 'Large concentric stepped Fresnel lens gliding across crisp FRESNEL · 07 typography with sawtooth optical ring slicing.',
    tags: ['WebGL2', '光学材质'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: false,
    params: [
      { key: 'rings', labelZh: '菲涅尔环数', labelEn: 'Fresnel Rings', type: 'range', defaultValue: 13, min: 6, max: 18, step: 1 },
      { key: 'mag', labelZh: '环带折射差', labelEn: 'Step Refraction', type: 'range', defaultValue: 0.075, min: 0.01, max: 0.16, step: 0.005 },
    ],
    html: `<canvas id="cv" class="fr-cv"></canvas>`,
    css: `.fr-cv { width: 100%; height: 100%; display: block; cursor: crosshair; touch-action: none; }`,
    js: `
      const cv = document.getElementById('cv');
      const ctx = cv.getContext('2d');
      const bg = document.createElement('canvas');
      const bctx = bg.getContext('2d');
      const idle = FORMA.createIdleController(cv, 2200);
      const lx = new FORMA.Spring(0.36, { stiffness: 155, damping: 18 });
      const ly = new FORMA.Spring(0.5, { stiffness: 155, damping: 18 });

      function move(e) {
        const rect = cv.getBoundingClientRect();
        lx.set(FORMA.clamp((e.clientX - rect.left) / rect.width, 0.16, 0.84));
        ly.set(FORMA.clamp((e.clientY - rect.top) / rect.height, 0.20, 0.80));
        idle.markInput();
      }
      cv.addEventListener('pointerdown', move);
      cv.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' || e.buttons > 0) move(e); });
      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt, elapsed }) => {
        const rect = cv.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, Math.round(rect.width));
        const h = Math.max(1, Math.round(rect.height));
        if (cv.width !== w * dpr || cv.height !== h * dpr) {
          cv.width = w * dpr; cv.height = h * dpr;
          bg.width = w * dpr; bg.height = h * dpr;
        }
        const dark = FORMA.theme === 'dark';
        const s = FORMA.clamp(Math.min(w / 600, h / 400), 0.72, 1.38);

        if (idle.idle) {
          const rx = Math.min(0.24, (132 * s) / Math.max(w, 1));
          lx.set(0.5 + Math.sin(elapsed * 0.95 - 0.9) * rx);
          ly.set(0.5 + Math.sin(elapsed * 0.65) * 0.04);
        }
        const cx = lx.step(dt) * w;
        const cy = ly.step(dt) * h;

        // Bake bold gallery editorial poster offscreen
        bctx.save();
        bctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        bctx.fillStyle = dark ? '#05070c' : '#f8f9fb';
        bctx.fillRect(0, 0, w, h);

        // Ultra-faint architectural square grid
        bctx.strokeStyle = dark ? 'rgba(255,255,255,0.04)' : 'rgba(15,23,42,0.038)';
        bctx.lineWidth = 1;
        const step = 26 * s;
        for (let x = (w % step) * 0.5; x < w; x += step) {
          bctx.beginPath(); bctx.moveTo(x, 0); bctx.lineTo(x, h); bctx.stroke();
        }
        for (let y = (h % step) * 0.5; y < h; y += step) {
          bctx.beginPath(); bctx.moveTo(0, y); bctx.lineTo(w, y); bctx.stroke();
        }

        bctx.textAlign = 'center';
        bctx.textBaseline = 'middle';
        bctx.fillStyle = dark ? '#f8fafc' : '#0b1220';
        bctx.font = '800 ' + Math.round(52 * s) + 'px "SF Pro Display", -apple-system, sans-serif';
        bctx.fillText('FRESNEL · 07', w * 0.5, h * 0.48);

        bctx.fillStyle = dark ? 'rgba(148,163,184,0.75)' : 'rgba(71,85,105,0.82)';
        bctx.font = '600 ' + Math.round(11 * s) + 'px "SF Mono", ui-monospace, monospace';
        bctx.fillText('C O N C E N T R I C   O P T I C S', w * 0.5, h * 0.48 + 38 * s);
        bctx.restore();

        // Draw crisp base poster
        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.drawImage(bg, 0, 0);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const rings = Math.round(Number(FORMA.params.rings) || 13);
        const mag = Number(FORMA.params.mag) || 0.075;
        const maxR = Math.min(w * 0.36, h * 0.40, 148 * s);

        // Soft diffused elevation shadow beneath circular Fresnel glass plate
        ctx.save();
        ctx.shadowColor = dark ? 'rgba(0,0,0,0.58)' : 'rgba(100, 116, 139, 0.20)';
        ctx.shadowBlur = 26 * s;
        ctx.shadowOffsetY = 9 * s;
        ctx.beginPath();
        ctx.arc(cx, cy, maxR, 0, Math.PI * 2);
        ctx.fillStyle = dark ? '#05070c' : '#f8f9fb';
        ctx.fill();
        ctx.restore();

        // Refined stepped concentric Fresnel annular zones keeping typography sharp & legible
        for (let i = rings; i >= 1; i--) {
          const rOuter = (i / rings) * maxR;
          const rInner = ((i - 1) / rings) * maxR;
          const radialT = i / rings;
          const stepPhase = (i % 2 === 0 ? 1 : -1);
          const zoom = 1.03 + (1 - radialT) * 0.045 + stepPhase * mag * 0.24;
          const shiftX = stepPhase * mag * 4.4 * s * (0.45 + 0.55 * radialT);

          ctx.save();
          ctx.beginPath();
          ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
          if (rInner > 0) ctx.arc(cx, cy, rInner, 0, Math.PI * 2, true);
          ctx.clip('evenodd');

          ctx.translate(cx + shiftX, cy);
          ctx.scale(zoom, zoom);
          ctx.translate(-cx, -cy);
          ctx.drawImage(bg, 0, 0, w, h);
          ctx.restore();

          // Pure silver-white acrylic Fresnel ridge highlight & hairline groove
          ctx.beginPath();
          ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
          ctx.strokeStyle = dark ? 'rgba(226,232,240,0.16)' : 'rgba(255,255,255,0.92)';
          ctx.lineWidth = 1.05;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(cx, cy, rOuter - 0.95, 0, Math.PI * 2);
          ctx.strokeStyle = dark ? 'rgba(148,163,184,0.14)' : 'rgba(148,163,184,0.16)';
          ctx.lineWidth = 0.75;
          ctx.stroke();
        }

        // Pure neutral crystal-white studio sheen (zero blue tint)
        const sheen = ctx.createRadialGradient(cx - maxR * 0.34, cy - maxR * 0.34, 4, cx, cy, maxR);
        sheen.addColorStop(0, dark ? 'rgba(255,255,255,0.09)' : 'rgba(255,255,255,0.34)');
        sheen.addColorStop(0.74, 'rgba(255,255,255,0.03)');
        sheen.addColorStop(1, dark ? 'rgba(148,163,184,0.14)' : 'rgba(203,213,225,0.18)');
        ctx.beginPath();
        ctx.arc(cx, cy, maxR, 0, Math.PI * 2);
        ctx.fillStyle = sheen;
        ctx.fill();

        // Crisp neutral optical rim
        ctx.beginPath();
        ctx.arc(cx, cy, maxR, 0, Math.PI * 2);
        ctx.strokeStyle = dark ? 'rgba(226,232,240,0.26)' : 'rgba(148,163,184,0.26)';
        ctx.lineWidth = 1.1;
        ctx.stroke();

        ctx.restore();
      });
    `,
  },

  // 19. motion-chromatic-prism
  {
    slug: 'motion-chromatic-prism',
    section: 'motion',
    group: 'webgl-glass',
    titleZh: '三棱镜色散光束分离器',
    titleEn: 'Chromatic Prism Ray Splitter',
    summaryZh: '暗黑光学实验台上的发光等边玻璃三棱镜，入射准直白光经镜面微弱反射后，在棱镜右翼色散出如丝般渐变的冷白至深钴蓝体积光扇。',
    summaryEn: 'Dark stage glowing equilateral glass prism splitting an incident white ray into a silky volumetric white-to-sapphire dispersion fan.',
    tags: ['WebGL2', '光学材质', '暗黑质感'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    usesWebGL: true,
    params: [
      { key: 'ior', labelZh: '玻璃折射率', labelEn: 'Glass IOR', type: 'range', defaultValue: 1.54, min: 1.25, max: 1.9, step: 0.02 },
      { key: 'spread', labelZh: '色散张角', labelEn: 'Fan Spread', type: 'range', defaultValue: 1.0, min: 0.4, max: 1.7, step: 0.05 },
    ],
    html: `<canvas id="cv" class="cp-cv"></canvas>`,
    css: `.cp-cv { width: 100%; height: 100%; display: block; cursor: ns-resize; touch-action: none; }`,
    js: `
      const cv = document.getElementById('cv');
      const gl = cv.getContext('webgl2', { antialias: true, alpha: false });
      const idle = FORMA.createIdleController(cv, 2200);
      const beamSpring = new FORMA.Spring(0.54, { stiffness: 165, damping: 17 });

      function move(e) {
        const rect = cv.getBoundingClientRect();
        const ny = FORMA.clamp((e.clientY - rect.top) / rect.height, 0.14, 0.86);
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        beamSpring.set(FORMA.clamp(ny + nx * 0.88, 0.10, 0.90));
        idle.markInput();
      }
      cv.addEventListener('pointerdown', move);
      cv.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' || e.buttons > 0) move(e); });
      FORMA.onUpdate(() => {});

      const VS = \`#version 300 es
        precision highp float;
        out vec2 vUv;
        void main() {
          vec2 pos[3] = vec2[](vec2(-1.0,-1.0), vec2(3.0,-1.0), vec2(-1.0,3.0));
          gl_Position = vec4(pos[gl_VertexID], 0.0, 1.0);
          vUv = pos[gl_VertexID] * 0.5 + 0.5;
        }\`;

      const FS = \`#version 300 es
        precision highp float;
        in vec2 vUv;
        out vec4 fragColor;
        uniform vec2 uRes;
        uniform float uBeamY;
        uniform float uIor;
        uniform float uSpread;
        uniform float uDark;

        float sdSegment(vec2 p, vec2 a, vec2 b) {
          vec2 pa = p - a, ba = b - a;
          float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);
          return length(pa - ba * h);
        }

        float sdEquilateralTriangle(vec2 p, vec2 p0, vec2 p1, vec2 p2) {
          vec2 e0 = p1 - p0, e1 = p2 - p1, e2 = p0 - p2;
          vec2 v0 = p - p0, v1 = p - p1, v2 = p - p2;
          vec2 pq0 = v0 - e0 * clamp(dot(v0, e0) / dot(e0, e0), 0.0, 1.0);
          vec2 pq1 = v1 - e1 * clamp(dot(v1, e1) / dot(e1, e1), 0.0, 1.0);
          vec2 pq2 = v2 - e2 * clamp(dot(v2, e2) / dot(e2, e2), 0.0, 1.0);
          float s = sign(e0.x * e2.y - e0.y * e2.x);
          vec2 d = min(
            min(vec2(dot(pq0, pq0), s * (v0.x * e0.y - v0.y * e0.x)),
                vec2(dot(pq1, pq1), s * (v1.x * e1.y - v1.y * e1.x))),
            vec2(dot(pq2, pq2), s * (v2.x * e2.y - v2.y * e2.x))
          );
          return -sqrt(d.x) * sign(d.y);
        }

        void main() {
          float aspect = uRes.x / max(uRes.y, 1.0);
          vec2 p = (vUv - 0.5) * vec2(aspect, 1.0);

          // Compact crisp equilateral glass prism neatly centered-left
          vec2 c = vec2(-0.04 * aspect, -0.04);
          float triH = 0.44;
          float halfB = triH / 1.7320508;
          vec2 pTop = c + vec2(0.0, triH * 0.62);
          vec2 pLeft = c + vec2(-halfB, -triH * 0.38);
          vec2 pRight = c + vec2(halfB, -triH * 0.38);

          // Entry & exit points along the upper-mid prism faces
          float tEdge = 0.37;
          vec2 entryP = mix(pTop, pLeft, tEdge);
          vec2 exitP = mix(pTop, pRight, tEdge);

          // Deep pure OLED obsidian backdrop with localized royal-blue scatter only near dispersion cone
          vec3 bgDark = vec3(0.014, 0.018, 0.028) + vec3(0.022, 0.052, 0.115) * exp(-length(p - (exitP + vec2(0.28, -0.14))) * 1.85);
          vec3 bgLight = vec3(0.90, 0.93, 0.98) - vec3(0.06, 0.04, 0.02) * length(p);
          vec3 col = mix(bgLight, bgDark, uDark);

          // 1) Razor-sharp collimated incident white ray from left edge -> entryP
          float incY = entryP.y - (uBeamY - 0.5) * 0.55 - 0.14;
          vec2 incStart = vec2(-aspect * 0.56, incY);
          float dInc = sdSegment(p, incStart, entryP);
          vec3 beamCol = vec3(0.0);
          beamCol += vec3(0.98, 0.99, 1.0) * exp(-dInc * 280.0) * 1.15;
          beamCol += vec3(0.62, 0.86, 1.0) * exp(-dInc * 68.0) * 0.24;

          // 2) Ultra-subtle Fresnel whisper reflection
          vec2 refEnd = entryP + vec2(-0.18, 0.48);
          float dRef = sdSegment(p, entryP, refEnd);
          float refFade = clamp(1.0 - length(p - entryP) / 0.52, 0.0, 1.0);
          beamCol += vec3(0.68, 0.86, 1.0) * exp(-dRef * 170.0) * 0.10 * refFade;

          // 3) Luminous internal refracted beam crossing the glass prism
          float dInt = sdSegment(p, entryP, exitP);
          float progInt = clamp((p.x - entryP.x) / max(exitP.x - entryP.x, 1e-4), 0.0, 1.0);
          float intWidth = mix(170.0, 92.0, progInt);
          beamCol += vec3(0.98, 0.995, 1.0) * exp(-dInt * intWidth) * 1.25;
          beamCol += vec3(0.42, 0.82, 1.0) * exp(-dInt * 36.0) * 0.48;

          // Crisp optical caustics at entry & exit glass interfaces
          beamCol += vec3(0.86, 0.96, 1.0) * exp(-length(p - entryP) * 34.0) * 0.34;
          beamCol += vec3(0.90, 0.98, 1.0) * exp(-length(p - exitP) * 24.0) * 0.62;

          // 4) Focused, vibrant volumetric electric-white -> cyan -> royal-cobalt dispersion fan
          vec2 rel = p - exitP;
          float dist = length(rel);
          float fwd = smoothstep(-0.012, 0.028, rel.x);
          if (fwd > 0.001) {
            float ang = atan(rel.y, max(rel.x, 1e-4));
            float baseTilt = -0.18 - (uIor - 1.54) * 0.34 + (entryP.y - incY) * 0.34;
            float fanSpan = 0.40 * uSpread;
            float aTop = baseTilt + 0.03;
            float aBot = baseTilt - fanSpan;

            float u = (aTop - ang) / max(aTop - aBot, 0.05);
            float edgeSoft = 0.05 + dist * 0.09;
            float topMask = smoothstep(-edgeSoft * 1.3, edgeSoft * 0.75, u);
            float botMask = 1.0 - smoothstep(0.60, 1.18 + dist * 0.22, u);
            float fanEnv = topMask * botMask * fwd;

            float whiteCore = exp(-pow((u - 0.06) / (0.10 + dist * 0.08), 2.0)) * fwd;
            float cyanBand = exp(-pow((u - 0.26) / (0.20 + dist * 0.14), 2.0)) * fwd;
            float blueBand = exp(-pow((u - 0.56) / (0.28 + dist * 0.18), 2.0)) * fwd;
            float deepSpill = exp(-pow((u - 0.84) / (0.38 + dist * 0.22), 2.0)) * fwd;

            float axialFade = exp(-dist * 0.54);
            vec3 fanLight =
              vec3(1.00, 1.00, 1.00) * whiteCore * 1.24 +
              vec3(0.32, 0.84, 1.00) * cyanBand * 0.96 +
              vec3(0.14, 0.48, 0.98) * blueBand * 0.78 +
              vec3(0.06, 0.22, 0.74) * deepSpill * 0.42;

            vec3 specTint = mix(vec3(0.74, 0.94, 1.0), vec3(0.12, 0.40, 0.95), clamp(u, 0.0, 1.0));
            fanLight += specTint * fanEnv * 0.24;

            beamCol += fanLight * axialFade;
          }

          // 5) Crisp glowing equilateral glass prism silhouette
          float dTri = sdEquilateralTriangle(p, pTop, pRight, pLeft);
          float insideTri = 1.0 - smoothstep(-0.002, 0.002, dTri);
          float edgeCore = exp(-abs(dTri) * 260.0);
          float edgeGlow = exp(-abs(dTri) * 44.0);

          vec3 glassBody = mix(vec3(0.14, 0.38, 0.82) * 0.10, vec3(0.42, 0.78, 1.0) * 0.11, smoothstep(-0.18, 0.20, p.y - c.y));
          vec3 prismEdge = vec3(0.70, 0.92, 1.0) * edgeCore * 0.92 + vec3(0.24, 0.66, 0.98) * edgeGlow * 0.32;

          if (uDark > 0.5) {
            col += glassBody * insideTri + beamCol + prismEdge;
            col = 1.0 - exp(-col * 1.20);
          } else {
            col -= (beamCol * 0.55 + prismEdge * 0.60) * vec3(0.75, 0.48, 0.12);
            col = mix(col, vec3(0.22, 0.48, 0.92), edgeCore * 0.75);
          }

          fragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
        }\`;

      let prog = null, vao = null, uni = {};
      if (gl) {
        const comp = (t, s) => { const sh = gl.createShader(t); gl.shaderSource(sh, s); gl.compileShader(sh); return sh; };
        prog = gl.createProgram();
        gl.attachShader(prog, comp(gl.VERTEX_SHADER, VS));
        gl.attachShader(prog, comp(gl.FRAGMENT_SHADER, FS));
        gl.linkProgram(prog);
        vao = gl.createVertexArray();
        ['uRes','uBeamY','uIor','uSpread','uDark'].forEach(k => { uni[k] = gl.getUniformLocation(prog, k); });
      }
      const ctx2d = !gl ? cv.getContext('2d') : null;

      FORMA.createLoop(({ dt, elapsed }) => {
        const rect = cv.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const pw = Math.max(1, Math.round(rect.width * dpr));
        const ph = Math.max(1, Math.round(rect.height * dpr));
        if (cv.width !== pw || cv.height !== ph) { cv.width = pw; cv.height = ph; }

        if (idle.idle) {
          beamSpring.set(0.52 + Math.sin(elapsed * 1.35) * 0.28);
        }
        const by = beamSpring.step(dt);
        const dark = FORMA.theme === 'dark';

        if (gl && prog) {
          gl.viewport(0, 0, pw, ph);
          gl.useProgram(prog);
          gl.bindVertexArray(vao);
          gl.uniform2f(uni.uRes, pw, ph);
          gl.uniform1f(uni.uBeamY, by);
          gl.uniform1f(uni.uIor, Number(FORMA.params.ior) || 1.54);
          gl.uniform1f(uni.uSpread, Number(FORMA.params.spread) || 1.0);
          gl.uniform1f(uni.uDark, dark ? 1.0 : 0.0);
          gl.drawArrays(gl.TRIANGLES, 0, 3);
        } else if (ctx2d) {
          ctx2d.fillStyle = dark ? '#050608' : '#e8eff9';
          ctx2d.fillRect(0, 0, pw, ph);
        }
      });
    `,
  },

  // 20. motion-raindrop-glass
  {
    slug: 'motion-raindrop-glass',
    section: 'motion',
    group: 'webgl-glass',
    titleZh: '雨滴水波磨砂玻璃幕',
    titleEn: 'Raindrop Frosted Glass Pane',
    summaryZh: '纯白画廊凝露玻璃幕上的多颗 WebGL2 融球水珠，随重力沿 CONDENSATION 排版缓缓滑落并动态聚合分裂，呈现逼真透镜放大与微距折射。',
    summaryEn: 'Pure white condensation pane with WebGL2 SDF metaball droplets coalescing and sliding down over CONDENSATION typography.',
    tags: ['WebGL2', '光学材质', '液态玻璃'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'gravity', labelZh: '重力流速', labelEn: 'Gravity Flow', type: 'range', defaultValue: 1.0, min: 0.3, max: 2.0, step: 0.1 },
      { key: 'refract', labelZh: '水珠折射', labelEn: 'Drop Refraction', type: 'range', defaultValue: 0.092, min: 0.03, max: 0.15, step: 0.002 },
    ],
    html: `<canvas id="cv" class="rain-cv"></canvas>`,
    css: `.rain-cv { width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; }`,
    js: `${CRYSTAL_GLASS_GL_HELPER}
      const canvas = document.getElementById('cv');
      const surface = createCrystalGlass(canvas);

      // 8 crystal-clear macro water beads actively sliding & coalescing across bold CONDENSATION
      const beads = [
        { rx: -0.32, ry: 0.16, r: 22, slide: false, vy: 0, phase: 0.4 },
        { rx: -0.11, ry: 0.18, r: 24, slide: false, vy: 0, phase: 1.7 },
        { rx: 0.13, ry: 0.17, r: 23, slide: false, vy: 0, phase: 2.6 },
        { rx: 0.32, ry: 0.15, r: 22, slide: false, vy: 0, phase: 3.9 },
        { rx: -0.24, ry: -0.04, r: 36, slide: true, vy: 0.095, phase: 0.0 },
        { rx: 0.03, ry: -0.14, r: 40, slide: true, vy: 0.112, phase: 1.2 },
        { rx: 0.25, ry: 0.02, r: 35, slide: true, vy: 0.102, phase: 2.5 },
        { rx: -0.09, ry: -0.22, r: 28, slide: true, vy: 0.088, phase: 4.1 },
      ];

      function nudgeBead(e) {
        const rect = canvas.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        beads[5].rx = FORMA.clamp(nx, -0.36, 0.36);
        beads[5].ry = FORMA.clamp(ny, -0.32, 0.32);
      }
      canvas.addEventListener('pointerdown', nudgeBead);
      canvas.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' || e.buttons > 0) nudgeBead(e); });
      window.addEventListener('resize', () => surface.resize());
      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt, elapsed }) => {
        surface.resize();
        const w = surface.width, h = surface.height;
        const dark = FORMA.theme === 'dark';
        const s = FORMA.clamp(Math.min(w / 600, h / 400), 0.74, 1.38);
        const grav = Number(FORMA.params.gravity) || 1.0;

        for (let i = 0; i < beads.length; i++) {
          const b = beads[i];
          if (b.slide) {
            b.ry += b.vy * grav * dt;
            b.rx += Math.sin(elapsed * 1.15 + b.phase) * 0.015 * dt;
            if (b.ry > 0.32) {
              b.ry = -0.32;
              b.rx = -0.28 + ((i * 0.17 + elapsed * 0.06) % 0.56);
            }
          }
        }

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#05070c' : '#f8f9fb';
          ctx.fillRect(0, 0, bw, bh);

          // Centered bold CONDENSATION typography (high contrast magnified inside clear macro droplets)
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = dark ? '#f1f5f9' : '#1e293b';
          ctx.font = '800 ' + Math.round(54 * s) + 'px "SF Pro Display", -apple-system, sans-serif';
          ctx.fillText('CONDENSATION', bw * 0.5, bh * 0.5);
        });

        const cx = w * 0.5, cy = h * 0.5;
        const spanW = Math.min(w * 0.80, 480 * s);
        const spanH = Math.min(h * 0.76, 304 * s);
        const lenses = beads.map((b) => ({
          x: cx + b.rx * spanW + Math.cos(elapsed * 0.65 + b.phase) * 4 * s,
          y: cy + b.ry * spanH,
          r: b.r * s,
          circle: true,
        }));

        surface.render(lenses, {
          dark,
          smoothK: 0.028,
          domeDepth: (44 * s) / Math.max(h, 1),
          refract: (Number(FORMA.params.refract) || 0.092) * 0.56,
          dispersion: 0.01,
          tintAlpha: dark ? 0.02 : 0.005,
          rimTint: dark ? 0.10 : 0.09,
          rimGlow: 0.02,
          shadowAmt: 0.72,
          tintColor: '#f1f5f9',
          accent: '#94a3b8',
          glowColor: '#cbd5e1',
          glowStrength: dark ? 0.10 : 0.08,
        });
      });
    `,
  },

  // 21. motion-liquid-mercury
  {
    slug: 'motion-liquid-mercury',
    section: 'motion',
    group: 'webgl-glass',
    titleZh: '液态汞柱金属表面张力',
    titleEn: 'Liquid Mercury Surface Tension',
    summaryZh: '暗黑虚空中由 WebGL2 实时渲染的高反射液态铬银水银融球，呈现镜面摄影棚软箱高光、纯黑地平线反射带与冷蓝菲涅尔边缘。',
    summaryEn: 'Real-time WebGL2 high-reflectance liquid chrome mercury metaball with studio softbox highlights & razor-sharp dark horizon reflection.',
    tags: ['WebGL2', '光学材质', '暗黑质感'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    usesWebGL: true,
    params: [
      { key: 'tension', labelZh: '表面张力', labelEn: 'Surface Tension', type: 'range', defaultValue: 0.14, min: 0.06, max: 0.24, step: 0.01 },
      { key: 'chrome', labelZh: '冷铬色温', labelEn: 'Chrome Tint', type: 'color', defaultValue: '#7dd3fc' },
    ],
    html: `<canvas id="cv" class="hg-cv"></canvas>`,
    css: `.hg-cv { width: 100%; height: 100%; display: block; cursor: grab; touch-action: none; } .hg-cv:active { cursor: grabbing; }`,
    js: `
      const cv = document.getElementById('cv');
      const gl = cv.getContext('webgl2', { antialias: true, alpha: false });
      const idle = FORMA.createIdleController(cv, 2200);
      const px = new FORMA.Spring(0, { stiffness: 130, damping: 16 });
      const py = new FORMA.Spring(0, { stiffness: 130, damping: 16 });

      function move(e) {
        const rect = cv.getBoundingClientRect();
        px.set(FORMA.clamp(((e.clientX - rect.left) / rect.width - 0.5) * 0.36, -0.20, 0.20));
        py.set(FORMA.clamp((0.5 - (e.clientY - rect.top) / rect.height) * 0.36, -0.18, 0.18));
        idle.markInput();
      }
      cv.addEventListener('pointerdown', move);
      cv.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' || e.buttons > 0) move(e); });
      FORMA.onUpdate(() => {});

      const VS = \`#version 300 es
        precision highp float;
        out vec2 vUv;
        void main() {
          vec2 pos[3] = vec2[](vec2(-1.0,-1.0), vec2(3.0,-1.0), vec2(-1.0,3.0));
          gl_Position = vec4(pos[gl_VertexID], 0.0, 1.0);
          vUv = pos[gl_VertexID] * 0.5 + 0.5;
        }\`;

      const FS = \`#version 300 es
        precision highp float;
        in vec2 vUv;
        out vec4 fragColor;
        uniform vec2 uRes;
        uniform float uTime;
        uniform float uK;
        uniform vec2 uPtr;
        uniform vec3 uChrome;
        uniform float uDark;

        // Sculptural multi-lobed liquid mercury potential field matching cinema gallery scale
        float potential(vec2 p) {
          float t = uTime;
          float soft = 0.0062 + uK * 0.022;
          vec2 c0 = vec2(-0.132 + cos(t * 0.95) * 0.095, 0.072 + sin(t * 1.18) * 0.068);
          vec2 c1 = vec2(0.128 + cos(t * 0.82 + 1.5) * 0.102, 0.058 + sin(t * 1.05 + 0.9) * 0.072);
          vec2 c2 = vec2(0.062 + sin(t * 1.12 + 2.3) * 0.110, -0.105 + cos(t * 0.88 + 0.6) * 0.068);
          vec2 c3 = vec2(-0.098 + sin(t * 0.74 - 1.2) * 0.095, -0.088 + cos(t * 1.22 + 2.0) * 0.070);
          vec2 c4 = uPtr * 1.25;

          float f = 0.0;
          f += 0.027 / (dot(p - c0, p - c0) + soft);
          f += 0.025 / (dot(p - c1, p - c1) + soft);
          f += 0.024 / (dot(p - c2, p - c2) + soft);
          f += 0.022 / (dot(p - c3, p - c3) + soft);
          f += 0.022 / (dot(p - c4, p - c4) + soft);
          return f;
        }

        float domeHeight(vec2 p, float thr) {
          float excess = max(potential(p) - thr, 0.0);
          return sqrt(excess / (excess + 1.05));
        }

        void main() {
          float aspect = uRes.x / max(uRes.y, 1.0);
          vec2 p = (vUv - 0.5) * vec2(aspect, 1.0);
          float thr = 1.28;
          float f = potential(p);
          float sd = thr - f;

          vec3 bg = mix(vec3(0.94, 0.96, 0.99), vec3(0.016, 0.020, 0.028), uDark);
          float aura = exp(-max(sd, 0.0) * 5.2) * mix(0.14, 0.24, uDark);
          vec3 col = bg + uChrome * aura * mix(-0.15, 1.0, uDark);

          float aa = fwidth(sd) * 1.3 + 0.011;
          float mask = 1.0 - smoothstep(-aa, aa, sd);

          if (mask > 0.001) {
            vec2 e = vec2(0.0030, 0.0);
            float hL = domeHeight(p - e.xy, thr);
            float hR = domeHeight(p + e.xy, thr);
            float hD = domeHeight(p - e.yx, thr);
            float hU = domeHeight(p + e.yx, thr);
            vec3 N = normalize(vec3((hL - hR) / (2.0 * e.x) * 0.30, (hD - hU) / (2.0 * e.x) * 0.30, 1.0));
            vec3 V = vec3(0.0, 0.0, 1.0);
            vec3 R = reflect(-V, N);

            // Silky sculptural studio chrome HDR reflection with rich steel-blue midtones
            float topSoftbox = smoothstep(0.14, 0.52, R.y - R.x * 0.20);
            float horizonBand = exp(-pow((R.y + 0.02 - R.x * 0.14) * 5.2, 2.0));
            float lowerSky = smoothstep(-0.04, -0.52, R.y) * smoothstep(-0.38, 0.62, R.x + 0.16);

            vec3 env = vec3(0.045, 0.072, 0.125);
            env = mix(env, vec3(0.96, 0.98, 1.0), topSoftbox);
            env = mix(env, vec3(0.010, 0.016, 0.030), horizonBand * 0.92);
            env += uChrome * lowerSky * 0.62;

            float spec1 = pow(max(dot(N, normalize(vec3(-0.30, 0.66, 0.68))), 0.0), 26.0);
            float spec2 = pow(max(dot(N, normalize(vec3(0.56, -0.28, 0.78))), 0.0), 18.0);
            float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.0);

            vec3 merc = env + vec3(1.0) * spec1 * 0.52 + uChrome * (spec2 * 0.38 + fresnel * 0.64);
            col = mix(col, clamp(merc, 0.0, 1.0), mask);
          }

          fragColor = vec4(col, 1.0);
        }\`;

      let prog = null, vao = null, uni = {};
      if (gl) {
        const comp = (t, s) => { const sh = gl.createShader(t); gl.shaderSource(sh, s); gl.compileShader(sh); return sh; };
        prog = gl.createProgram();
        gl.attachShader(prog, comp(gl.VERTEX_SHADER, VS));
        gl.attachShader(prog, comp(gl.FRAGMENT_SHADER, FS));
        gl.linkProgram(prog);
        vao = gl.createVertexArray();
        ['uRes','uTime','uK','uPtr','uChrome','uDark'].forEach(k => { uni[k] = gl.getUniformLocation(prog, k); });
      }
      const ctx2d = !gl ? cv.getContext('2d') : null;

      FORMA.createLoop(({ dt, elapsed }) => {
        const rect = cv.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, rect.width);
        const h = Math.max(1, rect.height);
        const pw = Math.round(w * dpr), ph = Math.round(h * dpr);
        if (cv.width !== pw || cv.height !== ph) { cv.width = pw; cv.height = ph; }

        if (idle.idle) {
          px.set(Math.cos(elapsed * 1.15 + 0.5) * 0.095);
          py.set(Math.sin(elapsed * 1.48) * 0.078);
        }
        const ux = px.step(dt);
        const uy = py.step(dt);
        const dark = FORMA.theme === 'dark';
        const rgb = FORMA.hexToRgbNorm ? FORMA.hexToRgbNorm(FORMA.params.chrome || '#7dd3fc') : [0.49, 0.83, 0.99];

        if (gl && prog) {
          gl.viewport(0, 0, pw, ph);
          gl.useProgram(prog);
          gl.bindVertexArray(vao);
          gl.uniform2f(uni.uRes, pw, ph);
          gl.uniform1f(uni.uTime, elapsed);
          gl.uniform1f(uni.uK, Number(FORMA.params.tension) || 0.14);
          gl.uniform2f(uni.uPtr, ux, uy);
          gl.uniform3f(uni.uChrome, rgb[0], rgb[1], rgb[2]);
          gl.uniform1f(uni.uDark, dark ? 1.0 : 0.0);
          gl.drawArrays(gl.TRIANGLES, 0, 3);
        } else if (ctx2d) {
          ctx2d.fillStyle = dark ? '#050608' : '#f1f5f9';
          ctx2d.fillRect(0, 0, pw, ph);
        }
      });
    `,
  },

  // 22. motion-frost-melt
  {
    slug: 'motion-frost-melt',
    section: 'motion',
    group: 'webgl-glass',
    titleZh: '冰霜玻璃热力融化遮罩',
    titleEn: 'Frost Glass Thermal Melt Mask',
    summaryZh: '纯白精密光学网格上覆以淡冰蓝结晶雪霜层，游走热源或指针轻轻融开柔和冰缘窗口，令下方 CLARITY / PURE OPTICS 排版瞬间澄澈显现。',
    summaryEn: 'Delicate ice-blue crystalline frost overlay melting smoothly around an orbiting or pointer-guided thermal window over CLARITY typography.',
    tags: ['WebGL2', '光学材质'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: false,
    params: [
      { key: 'brush', labelZh: '融冰视窗', labelEn: 'Melt Window', type: 'range', defaultValue: 146, min: 70, max: 196, step: 4, unit: 'px' },
      { key: 'refreeze', labelZh: '重结速率', labelEn: 'Refreeze Rate', type: 'range', defaultValue: 0.45, min: 0.1, max: 1.0, step: 0.05 },
    ],
    html: `<canvas id="cv" class="fm-cv"></canvas>`,
    css: `.fm-cv { width: 100%; height: 100%; display: block; cursor: crosshair; touch-action: none; }`,
    js: `
      const cv = document.getElementById('cv');
      const ctx = cv.getContext('2d');
      const clearBg = document.createElement('canvas');
      const cctx = clearBg.getContext('2d');
      const frostLayer = document.createElement('canvas');
      const fctx = frostLayer.getContext('2d');
      const maskCv = document.createElement('canvas');
      const mctx = maskCv.getContext('2d');
      const tempCv = document.createElement('canvas');
      const tctx = tempCv.getContext('2d');
      const idle = FORMA.createIdleController(cv, 2200);

      let bw = 0, bh = 0, bTheme = '';
      const sx = new FORMA.Spring(0.44, { stiffness: 175, damping: 18 });
      const sy = new FORMA.Spring(0.50, { stiffness: 175, damping: 18 });

      function hash2(x, y) {
        const v = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
        return v - Math.floor(v);
      }

      function bakeScene(w, h, dark, dpr) {
        const pw = Math.round(w * dpr), ph = Math.round(h * dpr);
        clearBg.width = pw; clearBg.height = ph;
        frostLayer.width = pw; frostLayer.height = ph;
        maskCv.width = pw; maskCv.height = ph;
        tempCv.width = pw; tempCv.height = ph;

        const s = FORMA.clamp(Math.min(w / 600, h / 400), 0.74, 1.38);
        const cx = w * 0.5, cy = h * 0.5;

        // 1) Razor-sharp bold gallery editorial poster
        cctx.save();
        cctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        cctx.fillStyle = dark ? '#050810' : '#f8f9fb';
        cctx.fillRect(0, 0, w, h);

        // Ultra-faint square hairline grid & concentric optical circles
        cctx.strokeStyle = dark ? 'rgba(255,255,255,0.048)' : 'rgba(15,23,42,0.040)';
        cctx.lineWidth = 1;
        const step = 28 * s;
        for (let x = (w % step) * 0.5; x < w; x += step) {
          cctx.beginPath(); cctx.moveTo(x, 0); cctx.lineTo(x, h); cctx.stroke();
        }
        for (let y = (h % step) * 0.5; y < h; y += step) {
          cctx.beginPath(); cctx.moveTo(0, y); cctx.lineTo(w, y); cctx.stroke();
        }
        [108 * s, 162 * s].forEach((r) => {
          cctx.beginPath(); cctx.arc(cx, cy, r, 0, Math.PI * 2); cctx.stroke();
        });

        // Centered bold typography: CLARITY / PURE OPTICS + sky-blue rule
        cctx.textAlign = 'center';
        cctx.textBaseline = 'middle';
        cctx.fillStyle = dark ? '#f8fafc' : '#090c12';
        cctx.font = '800 ' + Math.round(62 * s) + 'px "SF Pro Display", -apple-system, sans-serif';
        cctx.fillText('CLARITY', cx, cy - 10 * s);

        cctx.fillStyle = dark ? 'rgba(148,163,184,0.82)' : 'rgba(71,85,105,0.86)';
        cctx.font = '600 ' + Math.round(11.5 * s) + 'px "SF Mono", ui-monospace, monospace';
        cctx.fillText('P U R E   O P T I C S', cx, cy + 30 * s);

        cctx.fillStyle = '#38bdf8';
        cctx.fillRect(cx - 32 * s, cy + 50 * s, 64 * s, 1.8 * s);
        cctx.restore();

        // 2) Authentic airy pale-ice crystalline frost pane (soft frosted blur + delicate bright ice facets)
        fctx.save();
        fctx.setTransform(1, 0, 0, 1, 0, 0);
        fctx.filter = 'blur(' + Math.round(7.5 * dpr) + 'px)';
        fctx.drawImage(clearBg, 0, 0);
        fctx.restore();

        fctx.save();
        fctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fctx.fillStyle = dark ? 'rgba(148, 197, 255, 0.14)' : 'rgba(244, 249, 255, 0.66)';
        fctx.fillRect(0, 0, w, h);

        // Multi-scale delicate pale-white & faint-ice crystalline frost shards
        const cell = 14 * s;
        const cols = Math.ceil(w / cell) + 1;
        const rows = Math.ceil(h / cell) + 1;
        for (let gy = 0; gy < rows; gy++) {
          for (let gx = 0; gx < cols; gx++) {
            const r1 = hash2(gx, gy);
            const r2 = hash2(gx + 19.3, gy + 7.1);
            const r3 = hash2(gx + 3.7, gy + 41.9);
            const px = (gx + r1) * cell;
            const py = (gy + r2) * cell;
            const size = (4.5 + r3 * 11.5) * s;
            const ang = r1 * Math.PI * 2;

            fctx.save();
            fctx.translate(px, py);
            fctx.rotate(ang);
            fctx.beginPath();
            const sides = r2 > 0.5 ? 6 : 5;
            for (let k = 0; k < sides; k++) {
              const ka = (k / sides) * Math.PI * 2;
              const kr = size * (0.55 + 0.45 * hash2(gx * 3 + k, gy * 5 + k));
              const kx = Math.cos(ka) * kr;
              const ky = Math.sin(ka) * kr;
              if (k === 0) fctx.moveTo(kx, ky);
              else fctx.lineTo(kx, ky);
            }
            fctx.closePath();
            if (r3 > 0.56) {
              fctx.fillStyle = dark ? 'rgba(186, 230, 253, 0.11)' : 'rgba(222, 238, 252, 0.28)';
            } else if (r3 > 0.24) {
              fctx.fillStyle = dark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(255, 255, 255, 0.62)';
            } else {
              fctx.fillStyle = dark ? 'rgba(125, 211, 252, 0.09)' : 'rgba(210, 232, 250, 0.22)';
            }
            fctx.fill();

            if (r2 > 0.44) {
              fctx.strokeStyle = dark ? 'rgba(224, 244, 255, 0.14)' : 'rgba(255, 255, 255, 0.68)';
              fctx.lineWidth = 0.8 * s;
              fctx.beginPath();
              fctx.moveTo(-size * 0.68, 0);
              fctx.lineTo(size * 0.68, 0);
              fctx.moveTo(0, -size * 0.52);
              fctx.lineTo(0, size * 0.52);
              fctx.stroke();
            }
            fctx.restore();
          }
        }
        fctx.restore();

        mctx.save();
        mctx.setTransform(1, 0, 0, 1, 0, 0);
        mctx.fillStyle = '#ffffff';
        mctx.fillRect(0, 0, pw, ph);
        mctx.restore();
      }

      function meltAt(x, y, radius, dpr) {
        mctx.save();
        mctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        mctx.globalCompositeOperation = 'destination-out';
        const g = mctx.createRadialGradient(x, y, radius * 0.46, x, y, radius);
        g.addColorStop(0.0, 'rgba(0,0,0,1.0)');
        g.addColorStop(0.68, 'rgba(0,0,0,0.92)');
        g.addColorStop(0.88, 'rgba(0,0,0,0.36)');
        g.addColorStop(1.0, 'rgba(0,0,0,0.0)');
        mctx.fillStyle = g;
        mctx.beginPath();
        mctx.arc(x, y, radius, 0, Math.PI * 2);
        mctx.fill();
        mctx.restore();
      }

      function onMove(e) {
        const rect = cv.getBoundingClientRect();
        sx.set(FORMA.clamp((e.clientX - rect.left) / rect.width, 0.08, 0.92));
        sy.set(FORMA.clamp((e.clientY - rect.top) / rect.height, 0.10, 0.90));
        idle.markInput();
      }
      cv.addEventListener('pointerdown', onMove);
      cv.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' || e.buttons > 0) onMove(e); });
      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt, elapsed }) => {
        const rect = cv.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, Math.round(rect.width));
        const h = Math.max(1, Math.round(rect.height));
        const pw = Math.round(w * dpr), ph = Math.round(h * dpr);
        const dark = FORMA.theme === 'dark';
        if (cv.width !== pw || cv.height !== ph) { cv.width = pw; cv.height = ph; }
        if (bw !== w || bh !== h || bTheme !== FORMA.theme) {
          bw = w; bh = h; bTheme = FORMA.theme;
          bakeScene(w, h, dark, dpr);
        }

        const s = FORMA.clamp(Math.min(w / 600, h / 400), 0.74, 1.38);
        const brush = (Number(FORMA.params.brush) || 146) * s;
        const refreeze = Number(FORMA.params.refreeze) || 0.45;

        mctx.save();
        mctx.setTransform(1, 0, 0, 1, 0, 0);
        mctx.globalCompositeOperation = 'source-over';
        mctx.fillStyle = 'rgba(255,255,255,' + Math.min(0.32, refreeze * dt * 2.6).toFixed(4) + ')';
        mctx.fillRect(0, 0, pw, ph);
        mctx.restore();

        if (idle.idle) {
          const rx = Math.min(0.24, (124 * s) / Math.max(w, 1));
          sx.set(0.5 + Math.sin(elapsed * 1.05 - 0.7) * rx);
          sy.set(0.5 + Math.sin(elapsed * 0.68) * 0.05);
        }
        const tx = sx.step(dt) * w;
        const ty = sy.step(dt) * h;
        meltAt(tx, ty, brush, dpr);

        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.drawImage(clearBg, 0, 0);

        tctx.save();
        tctx.setTransform(1, 0, 0, 1, 0, 0);
        tctx.globalCompositeOperation = 'source-over';
        tctx.clearRect(0, 0, pw, ph);
        tctx.drawImage(frostLayer, 0, 0);
        tctx.globalCompositeOperation = 'destination-in';
        tctx.drawImage(maskCv, 0, 0);
        tctx.restore();

        ctx.drawImage(tempCv, 0, 0);

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const rim = ctx.createRadialGradient(tx, ty, brush * 0.72, tx, ty, brush * 1.05);
        rim.addColorStop(0.0, 'rgba(255,255,255,0)');
        rim.addColorStop(0.55, dark ? 'rgba(186,230,253,0.16)' : 'rgba(255,255,255,0.68)');
        rim.addColorStop(1.0, 'rgba(255,255,255,0)');
        ctx.fillStyle = rim;
        ctx.beginPath();
        ctx.arc(tx, ty, brush * 1.05, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
    `,
  },

  // 23. motion-polarized-reveal
  {
    slug: 'motion-polarized-reveal',
    section: 'motion',
    group: 'webgl-glass',
    titleZh: '偏光镜双视角隐藏文字',
    titleEn: 'Polarized Dual-View Text Reveal',
    summaryZh: '暗黑斜纹偏振幕上滑行的发光圆形偏光透镜，唯独在偏振镜视窗之内透现隐藏的冰蓝精密网格与 POLARIZED 光学遥测排版。',
    summaryEn: 'Dark diagonal polarizing field where a gliding glowing circular polarizer lens unveils hidden cyan optical HUD typography strictly inside its aperture.',
    tags: ['WebGL2', '光学材质', '暗黑质感'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    usesWebGL: false,
    params: [
      { key: 'radius', labelZh: '偏光镜半径', labelEn: 'Lens Radius', type: 'range', defaultValue: 164, min: 90, max: 205, step: 4, unit: 'px' },
      { key: 'accent', labelZh: '偏振光色', labelEn: 'Polarizer Hue', type: 'color', defaultValue: '#38bdf8' },
    ],
    html: `<canvas id="cv" class="pol-cv"></canvas>`,
    css: `.pol-cv { width: 100%; height: 100%; display: block; cursor: grab; touch-action: none; } .pol-cv:active { cursor: grabbing; }`,
    js: `
      const cv = document.getElementById('cv');
      const ctx = cv.getContext('2d');
      const idle = FORMA.createIdleController(cv, 2200);
      const lx = new FORMA.Spring(0.36, { stiffness: 165, damping: 18 });
      const ly = new FORMA.Spring(0.50, { stiffness: 165, damping: 18 });

      function move(e) {
        const rect = cv.getBoundingClientRect();
        lx.set(FORMA.clamp((e.clientX - rect.left) / rect.width, 0.14, 0.86));
        ly.set(FORMA.clamp((e.clientY - rect.top) / rect.height, 0.18, 0.82));
        idle.markInput();
      }
      cv.addEventListener('pointerdown', move);
      cv.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' || e.buttons > 0) move(e); });
      FORMA.onUpdate(() => {});

      FORMA.createLoop(({ dt, elapsed }) => {
        const rect = cv.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, Math.round(rect.width));
        const h = Math.max(1, Math.round(rect.height));
        if (cv.width !== w * dpr || cv.height !== h * dpr) { cv.width = w * dpr; cv.height = h * dpr; }

        const dark = FORMA.theme === 'dark';
        const s = FORMA.clamp(Math.min(w / 600, h / 400), 0.74, 1.38);
        const accent = String(FORMA.params.accent || '#38bdf8');
        const R = Math.min(w * 0.39, h * 0.44, (Number(FORMA.params.radius) || 164) * s);

        if (idle.idle) {
          const rx = Math.min(0.28, (152 * s) / Math.max(w, 1));
          lx.set(0.5 + Math.sin(elapsed * 1.15 - 0.8) * rx);
          ly.set(0.5 + Math.sin(elapsed * 0.65) * 0.04);
        }
        const cx = w * 0.5, cy = h * 0.5;
        const px = lx.step(dt) * w;
        const py = ly.step(dt) * h;

        ctx.save();
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        // 1) Cross-polarized pure OLED dark matte field with fine 45° diagonal polarizer grating
        ctx.fillStyle = dark ? '#050608' : '#0b101b';
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = 'rgba(148, 163, 184, 0.042)';
        ctx.lineWidth = 1;
        const diagGap = 9 * s;
        for (let d = -h; d < w + h; d += diagGap) {
          ctx.beginPath();
          ctx.moveTo(d, 0);
          ctx.lineTo(d + h, h);
          ctx.stroke();
        }

        // 2) Hidden optical blueprint strictly clipped INSIDE the large circular polarizer lens
        ctx.save();
        ctx.beginPath();
        ctx.arc(px, py, R, 0, Math.PI * 2);
        ctx.clip();

        // Deep obsidian-sapphire polarized aperture interior (high OLED contrast for cyan HUD)
        const lensBg = ctx.createRadialGradient(px, py, R * 0.10, px, py, R);
        lensBg.addColorStop(0.0, 'rgba(5, 16, 34, 0.96)');
        lensBg.addColorStop(0.76, 'rgba(7, 26, 52, 0.96)');
        lensBg.addColorStop(1.0, 'rgba(38, 152, 232, 0.36)');
        ctx.fillStyle = lensBg;
        ctx.fillRect(px - R, py - R, R * 2, R * 2);

        // Crisp cyan optical coordinate grid
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.18)';
        ctx.lineWidth = 0.9;
        const gStep = 24 * s;
        for (let gx = (w % gStep) * 0.5; gx < w; gx += gStep) {
          ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke();
        }
        for (let gy = (h % gStep) * 0.5; gy < h; gy += gStep) {
          ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke();
        }

        // Revealed hidden telemetry copy centered on stage (crisp & proportional inside lens)
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        ctx.fillStyle = 'rgba(186, 230, 253, 0.78)';
        ctx.font = '600 ' + Math.round(9.5 * s) + 'px "SF Mono", ui-monospace, monospace';
        ctx.fillText('MALUS LAW · I = I₀ COS²(θ)', cx, cy - 32 * s);

        ctx.save();
        ctx.shadowColor = accent;
        ctx.shadowBlur = 16 * s;
        ctx.fillStyle = '#ffffff';
        ctx.font = '800 ' + Math.round(38 * s) + 'px "SF Pro Display", -apple-system, sans-serif';
        ctx.fillText('POLARIZED', cx, cy);
        ctx.restore();

        ctx.fillStyle = 'rgba(125, 211, 252, 0.90)';
        ctx.font = '600 ' + Math.round(9.8 * s) + 'px "SF Mono", ui-monospace, monospace';
        ctx.fillText('OPTICAL PHASE · 90.0°', cx, cy + 28 * s);

        // Micro vertical optical scale bar beneath subtitle
        const barW = 122 * s;
        for (let i = 0; i <= 20; i++) {
          const bx = cx - barW * 0.5 + (i / 20) * barW;
          const maj = i % 5 === 0;
          ctx.fillStyle = maj ? '#38bdf8' : 'rgba(125, 211, 252, 0.48)';
          ctx.fillRect(bx, cy + 44 * s, 1.4 * s, (maj ? 9 : 5) * s);
        }

        // Flanking telemetry annotations
        ctx.fillStyle = 'rgba(148, 197, 255, 0.62)';
        ctx.font = '600 ' + Math.round(8.8 * s) + 'px "SF Mono", ui-monospace, monospace';
        ctx.textAlign = 'right';
        ctx.fillText('CH.A // 450nm', cx - 118 * s, cy);
        ctx.textAlign = 'left';
        ctx.fillText('REF.1808.A', cx + 118 * s, cy);

        // Subtle curved studio glass sheen inside lens
        const sheen = ctx.createLinearGradient(px - R, py - R, px + R * 0.6, py + R * 0.6);
        sheen.addColorStop(0, 'rgba(255,255,255,0.12)');
        sheen.addColorStop(0.45, 'rgba(255,255,255,0.0)');
        sheen.addColorStop(1, 'rgba(56,189,248,0.14)');
        ctx.fillStyle = sheen;
        ctx.fillRect(px - R, py - R, R * 2, R * 2);
        ctx.restore();

        // 3) Glowing polarizer bezel ring & precision azimuth dial markings
        ctx.save();
        ctx.shadowColor = accent;
        ctx.shadowBlur = 18 * s;
        ctx.beginPath();
        ctx.arc(px, py, R, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(186, 230, 253, 0.92)';
        ctx.lineWidth = 2.2 * s;
        ctx.stroke();
        ctx.restore();

        // Outer subtle polarizer degree ticks
        ctx.save();
        ctx.translate(px, py);
        const dialRot = (px - cx) * 0.005;
        ctx.rotate(dialRot);
        for (let i = 0; i < 48; i++) {
          const a = (i / 48) * Math.PI * 2 - Math.PI * 0.5;
          const maj = i % 12 === 0;
          ctx.beginPath();
          ctx.moveTo(Math.cos(a) * (R + 3 * s), Math.sin(a) * (R + 3 * s));
          ctx.lineTo(Math.cos(a) * (R + (maj ? 11 : 6) * s), Math.sin(a) * (R + (maj ? 11 : 6) * s));
          ctx.strokeStyle = maj ? 'rgba(186,230,253,0.78)' : 'rgba(125,211,252,0.30)';
          ctx.lineWidth = maj ? 1.5 : 0.95;
          ctx.stroke();
        }
        ctx.restore();

        ctx.restore();
      });
    `,
  },

  // 24. motion-fluted-glass
  {
    slug: 'motion-fluted-glass',
    section: 'motion',
    group: 'webgl-glass',
    titleZh: '长虹压纹玻璃折射幕',
    titleEn: 'Fluted Ribbed Glass Curtain',
    summaryZh: '暗黑舞台上可左右滑动对比的 WebGL2 垂直长虹压纹玻璃幕帘，左侧呈现清晰 FLUTED 排版与冷蓝暖琥珀双色光斑，右侧经柱面透镜条柱实时折射色散。',
    summaryEn: 'Interactive WebGL2 sliding vertical fluted ribbed glass curtain contrasting crisp FLUTED typography & blue/amber orbs on the left against cylindrical lenticular glass refraction on the right.',
    tags: ['WebGL2', '光学材质', '背景材质'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'dark',
    usesWebGL: true,
    params: [
      { key: 'ribs', labelZh: '压纹条数', labelEn: 'Flute Ribs', type: 'range', defaultValue: 22, min: 14, max: 52, step: 2 },
      { key: 'refract', labelZh: '柱面折射', labelEn: 'Rib Refraction', type: 'range', defaultValue: 1.0, min: 0.3, max: 2.0, step: 0.1 },
    ],
    html: `<canvas id="cv" class="fl-cv"></canvas>`,
    css: `.fl-cv { width: 100%; height: 100%; display: block; cursor: ew-resize; touch-action: none; }`,
    js: `
      const cv = document.getElementById('cv');
      const gl = cv.getContext('webgl2', { antialias: true, alpha: false });
      const src = document.createElement('canvas');
      const sctx = src.getContext('2d');
      const idle = FORMA.createIdleController(cv, 2200);
      const splitSpring = new FORMA.Spring(0.28, { stiffness: 155, damping: 18 });

      function move(e) {
        const rect = cv.getBoundingClientRect();
        splitSpring.set(FORMA.clamp((e.clientX - rect.left) / rect.width, 0.10, 0.90));
        idle.markInput();
      }
      cv.addEventListener('pointerdown', move);
      cv.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' || e.buttons > 0) move(e); });
      FORMA.onUpdate(() => {});

      const VS = \`#version 300 es
        precision highp float;
        out vec2 vUv;
        void main() {
          vec2 pos[3] = vec2[](vec2(-1.0,-1.0), vec2(3.0,-1.0), vec2(-1.0,3.0));
          gl_Position = vec4(pos[gl_VertexID], 0.0, 1.0);
          vUv = pos[gl_VertexID] * 0.5 + 0.5;
        }\`;

      const FS = \`#version 300 es
        precision highp float;
        in vec2 vUv;
        out vec4 fragColor;
        uniform sampler2D uScene;
        uniform vec2 uRes;
        uniform float uSplit;
        uniform float uRibs;
        uniform float uRefract;
        uniform float uDark;

        float sdRoundedBox(vec2 p, vec2 b, float r) {
          vec2 q = abs(p) - b + r;
          return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
        }

        void main() {
          vec2 uv = vUv;
          vec3 col = texture(uScene, uv).rgb;

          if (uv.x >= uSplit) {
            float ribCoord = uv.x * uRibs;
            float phase = fract(ribCoord);
            float centered = phase * 2.0 - 1.0;

            // Architectural cylindrical lenticular flute refraction (bold chunky readable glass blocks!)
            float lensCurve = sin(centered * 1.5707963);
            float ribStep = 1.0 / max(uRibs, 1.0);
            float refractOffset = -lensCurve * ribStep * 0.62 * uRefract;
            float disp = ribStep * 0.10 * uRefract;

            vec2 uvR = vec2(clamp(uv.x + refractOffset + disp, 0.001, 0.999), uv.y);
            vec2 uvG = vec2(clamp(uv.x + refractOffset, 0.001, 0.999), uv.y);
            vec2 uvB = vec2(clamp(uv.x + refractOffset - disp, 0.001, 0.999), uv.y);

            vec3 refr;
            refr.r = texture(uScene, uvR).r;
            refr.g = texture(uScene, uvG).g;
            refr.b = texture(uScene, uvB).b;

            vec2 uvBlur = vec2(clamp(uv.x + refractOffset * 0.40, 0.001, 0.999), uv.y);
            refr = mix(refr, texture(uScene, uvBlur).rgb, 0.14);

            float leftSpec = pow(max(0.0, 1.0 - abs(phase - 0.13) * 5.8), 2.4);
            float rightRim = pow(max(0.0, 1.0 - abs(phase - 0.88) * 7.8), 2.5);
            float groove = smoothstep(0.0, 0.07, phase) * smoothstep(1.0, 0.91, phase);
            float domeShade = 0.80 + 0.20 * cos(centered * 1.35);

            vec3 glassTint = mix(vec3(0.92, 0.96, 1.0), vec3(0.018, 0.032, 0.056), uDark);
            col = refr * domeShade * mix(0.62, 1.0, groove) + glassTint * 0.45;
            col += vec3(0.76, 0.89, 1.0) * (leftSpec * 0.13 + rightRim * 0.05);
          }

          // Crisp icy vertical divider seam + sleek centered pill handle
          float pxDist = abs(uv.x - uSplit) * uRes.x;
          float seam = exp(-pxDist * 0.85);
          col = mix(col, vec3(0.76, 0.90, 1.0), seam * 0.65);

          vec2 hp = (uv - vec2(uSplit, 0.5)) * vec2(uRes.x, uRes.y);
          float sc = clamp(min(uRes.x / 1000.0, uRes.y / 700.0), 0.85, 1.8);
          float dHandle = sdRoundedBox(hp, vec2(5.4, 18.0) * sc, 5.4 * sc);
          float hFill = 1.0 - smoothstep(-1.0, 1.0, dHandle);
          float hEdge = exp(-abs(dHandle) * 1.15);
          col = mix(col, vec3(0.06, 0.10, 0.16), hFill * 0.92);
          col = mix(col, vec3(0.78, 0.92, 1.0), hEdge * 0.84);

          float g1 = 1.0 - smoothstep(0.4, 1.1, sdRoundedBox(hp - vec2(-1.6 * sc, 0.0), vec2(0.65, 6.0) * sc, 0.45 * sc));
          float g2 = 1.0 - smoothstep(0.4, 1.1, sdRoundedBox(hp - vec2(1.6 * sc, 0.0), vec2(0.65, 6.0) * sc, 0.45 * sc));
          col = mix(col, vec3(0.85, 0.95, 1.0), max(g1, g2) * 0.72);

          fragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
        }\`;

      let prog = null, vao = null, tex = null, uni = {};
      if (gl) {
        const comp = (t, s) => { const sh = gl.createShader(t); gl.shaderSource(sh, s); gl.compileShader(sh); return sh; };
        prog = gl.createProgram();
        gl.attachShader(prog, comp(gl.VERTEX_SHADER, VS));
        gl.attachShader(prog, comp(gl.FRAGMENT_SHADER, FS));
        gl.linkProgram(prog);
        vao = gl.createVertexArray();
        tex = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        ['uScene','uRes','uSplit','uRibs','uRefract','uDark'].forEach(k => { uni[k] = gl.getUniformLocation(prog, k); });
      }
      const ctx2d = !gl ? cv.getContext('2d') : null;

      FORMA.createLoop(({ dt, elapsed }) => {
        const rect = cv.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, Math.round(rect.width));
        const h = Math.max(1, Math.round(rect.height));
        const pw = Math.round(w * dpr), ph = Math.round(h * dpr);
        if (cv.width !== pw || cv.height !== ph) {
          cv.width = pw; cv.height = ph;
          src.width = pw; src.height = ph;
        }
        const dark = FORMA.theme === 'dark';
        const s = FORMA.clamp(Math.min(w / 600, h / 400), 0.74, 1.40);
        const ribs = Math.round(Number(FORMA.params.ribs) || 22);
        const refGain = Number(FORMA.params.refract) || 1.0;

        if (idle.idle) {
          // Wide dramatic curtain sweep revealing crisp scene vs chunkier fluted refraction
          splitSpring.set(0.50 - Math.cos(elapsed * 1.35) * 0.32);
        }
        const splitNorm = FORMA.clamp(splitSpring.step(dt), 0.08, 0.92);
        const cx = w * 0.5, cy = h * 0.5;

        // 1) Bake sharp dark optical scene (luminous blue & warm amber bokeh orbs + bold FLUTED typography)
        sctx.save();
        sctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        sctx.fillStyle = dark ? '#050608' : '#0b101b';
        sctx.fillRect(0, 0, w, h);

        const driftX = Math.sin(elapsed * 0.72) * 14 * s;
        const driftY = Math.cos(elapsed * 0.58) * 10 * s;

        // Left vivid cyan-cobalt bokeh orb
        const gBlue = sctx.createRadialGradient(cx - 148 * s + driftX, cy - 4 * s + driftY, 12 * s, cx - 148 * s + driftX, cy - 4 * s + driftY, 168 * s);
        gBlue.addColorStop(0.0, 'rgba(92, 200, 255, 0.90)');
        gBlue.addColorStop(0.40, 'rgba(37, 99, 235, 0.52)');
        gBlue.addColorStop(0.76, 'rgba(15, 35, 92, 0.16)');
        gBlue.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
        sctx.fillStyle = gBlue;
        sctx.fillRect(0, 0, w, h);

        // Lower-center rich cobalt under-glow
        const gLow = sctx.createRadialGradient(cx - 14 * s, cy + 62 * s, 8 * s, cx - 14 * s, cy + 62 * s, 118 * s);
        gLow.addColorStop(0.0, 'rgba(37, 99, 235, 0.56)');
        gLow.addColorStop(0.55, 'rgba(29, 78, 216, 0.18)');
        gLow.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
        sctx.fillStyle = gLow;
        sctx.fillRect(0, 0, w, h);

        // Upper-right pale silver-ice bokeh orb
        const gMid = sctx.createRadialGradient(cx + 52 * s - driftX * 0.5, cy - 60 * s, 6 * s, cx + 52 * s - driftX * 0.5, cy - 60 * s, 108 * s);
        gMid.addColorStop(0.0, 'rgba(202, 232, 250, 0.52)');
        gMid.addColorStop(0.55, 'rgba(148, 197, 235, 0.18)');
        gMid.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
        sctx.fillStyle = gMid;
        sctx.fillRect(0, 0, w, h);

        // Right warm amber-copper bokeh orb
        const gWarm = sctx.createRadialGradient(cx + 144 * s - driftX, cy - 6 * s - driftY, 12 * s, cx + 144 * s - driftX, cy - 6 * s - driftY, 154 * s);
        gWarm.addColorStop(0.0, 'rgba(251, 146, 52, 0.86)');
        gWarm.addColorStop(0.45, 'rgba(202, 94, 18, 0.40)');
        gWarm.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
        sctx.fillStyle = gWarm;
        sctx.fillRect(0, 0, w, h);

        // Bold centered white editorial headline & subtitle
        sctx.textAlign = 'center';
        sctx.textBaseline = 'middle';
        sctx.fillStyle = '#ffffff';
        sctx.font = '800 ' + Math.round(74 * s) + 'px "SF Pro Display", -apple-system, sans-serif';
        sctx.fillText('FLUTED', cx, cy - 8 * s);

        sctx.fillStyle = 'rgba(226, 234, 246, 0.88)';
        sctx.font = '600 ' + Math.round(14 * s) + 'px "SF Pro Text", -apple-system, sans-serif';
        if ('letterSpacing' in sctx) sctx.letterSpacing = (2.4 * s).toFixed(1) + 'px';
        sctx.fillText('OPTICAL GLASS', cx, cy + 44 * s);
        if ('letterSpacing' in sctx) sctx.letterSpacing = '0px';
        sctx.restore();

        // 2) Render WebGL2 cylindrical fluted glass curtain over the scene
        if (gl && prog && tex) {
          gl.viewport(0, 0, pw, ph);
          gl.useProgram(prog);
          gl.bindVertexArray(vao);
          gl.activeTexture(gl.TEXTURE0);
          gl.bindTexture(gl.TEXTURE_2D, tex);
          gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);

          gl.uniform1i(uni.uScene, 0);
          gl.uniform2f(uni.uRes, pw, ph);
          gl.uniform1f(uni.uSplit, splitNorm);
          gl.uniform1f(uni.uRibs, ribs);
          gl.uniform1f(uni.uRefract, refGain);
          gl.uniform1f(uni.uDark, dark ? 1.0 : 0.0);
          gl.drawArrays(gl.TRIANGLES, 0, 3);
        } else if (ctx2d) {
          ctx2d.setTransform(1, 0, 0, 1, 0, 0);
          ctx2d.drawImage(src, 0, 0);
        }
      });
    `,
  },

  // 25. motion-liquid-counter
  {
    slug: 'motion-liquid-counter',
    section: 'motion',
    group: 'webgl-glass',
    titleZh: '液态玻璃弹簧数字翻牌器',
    titleEn: 'Liquid Glass Spring Counter',
    summaryZh: '纯白画廊中极简悬浮的 WebGL2 液态玻璃计数器胶囊，内置 ¥ 货币标与四位弹簧滚轮数字，高速滚动时触发鲜明垂直 RGB 光学色散。',
    summaryEn: 'Minimalist pure white gallery WebGL2 liquid-glass counter pill with ¥ prefix and 4 spring rolling digits exhibiting vivid RGB motion dispersion while spinning.',
    tags: ['WebGL2', '液态玻璃', '弹簧动画'],
    dateAdded: '2026-12-16',
    defaultStageTheme: 'light',
    usesWebGL: true,
    params: [
      { key: 'refract', labelZh: '玻璃折射', labelEn: 'Lens Refraction', type: 'range', defaultValue: 0.036, min: 0.012, max: 0.075, step: 0.002 },
      { key: 'stiffness', labelZh: '翻牌弹力', labelEn: 'Spring Stiffness', type: 'range', defaultValue: 165, min: 90, max: 320, step: 10 },
      { key: 'accent', labelZh: '符号色调', labelEn: 'Accent', type: 'color', defaultValue: '#3b82f6' },
    ],
    html: `<canvas id="cv" class="cnt-cv"></canvas>`,
    css: `.cnt-cv { width: 100%; height: 100%; display: block; cursor: pointer; touch-action: none; }`,
    js: `${CRYSTAL_GLASS_GL_HELPER}
      const canvas = document.getElementById('cv');
      const surface = createCrystalGlass(canvas);
      const idle = FORMA.createIdleController(canvas, 2800);

      const presets = [1280, 2980, 8390, 4650, 6120];
      let pIdx = 0;
      const digitSprings = [
        new FORMA.Spring(0, { stiffness: 155, damping: 17 }),
        new FORMA.Spring(4, { stiffness: 142, damping: 16 }),
        new FORMA.Spring(9, { stiffness: 132, damping: 15 }),
        new FORMA.Spring(9, { stiffness: 155, damping: 17 }),
      ];
      digitSprings[0].set(1);
      digitSprings[1].set(12);
      digitSprings[2].set(18);
      digitSprings[3].set(10);
      let autoClock = -0.35;
      let hovered = false;

      function setNumber(num) {
        const str = String(FORMA.clamp(Math.round(num), 0, 9999)).padStart(4, '0');
        for (let i = 0; i < 4; i++) {
          const d = Number(str[i]);
          const cur = digitSprings[i].value;
          const curMod = ((Math.round(cur) % 10) + 10) % 10;
          let delta = d - curMod;
          if (delta < 0) delta += 10;
          digitSprings[i].set(Math.round(cur) + delta);
        }
      }

      canvas.addEventListener('pointermove', (e) => {
        const rect = canvas.getBoundingClientRect();
        const over = Math.abs((e.clientX - rect.left) / rect.width - 0.5) < 0.30 && Math.abs((e.clientY - rect.top) / rect.height - 0.5) < 0.22;
        if (over && !hovered) {
          hovered = true;
          // Nudge middle reel with crisp spring impulse on hover so RGB dispersion glints
          digitSprings[1].impulse(16);
          idle.markInput();
        } else if (!over) {
          hovered = false;
        }
      });
      canvas.addEventListener('click', () => {
        pIdx = (pIdx + 1) % presets.length;
        setNumber(presets[pIdx]);
        autoClock = 0;
        idle.markInput();
      });
      window.addEventListener('resize', () => surface.resize());
      FORMA.onUpdate(({ params }) => {
        const k = Number(params.stiffness) || 165;
        digitSprings.forEach((sp, i) => { sp.stiffness = Math.max(70, k - i * 10); });
      });

      FORMA.createLoop(({ dt, elapsed }) => {
        surface.resize();
        const w = surface.width, h = surface.height;
        const dark = FORMA.theme === 'dark';
        const accent = String(FORMA.params.accent || '#3b82f6');
        const s = FORMA.clamp(Math.min(w / 600, h / 390), 0.76, 1.38);

        if (idle.idle) {
          autoClock += Math.max(0, dt);
          if (autoClock >= 1.65) {
            autoClock = 0;
            pIdx = (pIdx + 1) % presets.length;
            setNumber(presets[pIdx]);
          }
        }

        const vals = digitSprings.map((sp) => sp.step(dt));
        const vels = digitSprings.map((sp) => sp.velocity);
        const maxVel = Math.max(...vels.map((v) => Math.abs(v)));

        const cx = w * 0.5, cy = h * 0.5;
        const pillW = Math.min(w * 0.78, 338 * s);
        const pillH = 94 * s;
        const left = cx - pillW * 0.5;
        const top = cy - pillH * 0.5;
        const cornerR = 24 * s;

        surface.bakeBackground((ctx, bw, bh) => {
          ctx.fillStyle = dark ? '#05070c' : '#f8f9fb';
          ctx.fillRect(0, 0, bw, bh);

          // Delicate cool sky-blue ambient shadow glow beneath floating capsule
          const aura = ctx.createRadialGradient(cx, cy + 8 * s, 14 * s, cx, cy + 8 * s, 185 * s);
          if (dark) {
            aura.addColorStop(0, 'rgba(56, 189, 248, 0.26)');
            aura.addColorStop(0.55, 'rgba(37, 99, 235, 0.08)');
            aura.addColorStop(1, 'rgba(0,0,0,0)');
          } else {
            aura.addColorStop(0, 'rgba(147, 197, 253, 0.30)');
            aura.addColorStop(0.55, 'rgba(191, 219, 254, 0.12)');
            aura.addColorStop(1, 'rgba(248,249,251,0)');
          }
          ctx.fillStyle = aura;
          ctx.fillRect(0, 0, bw, bh);

          // Monumental frosted liquid-glass capsule body
          ctx.save();
          ctx.shadowColor = dark ? 'rgba(0,0,0,0.52)' : 'rgba(147, 197, 253, 0.28)';
          ctx.shadowBlur = 24 * s;
          ctx.shadowOffsetY = 9 * s;
          ctx.beginPath();
          ctx.roundRect(left, top, pillW, pillH, cornerR);
          ctx.fillStyle = dark ? 'rgba(18, 22, 32, 0.92)' : 'rgba(255, 255, 255, 0.98)';
          ctx.fill();
          ctx.restore();

          // Clip digit rolling window inside pill
          ctx.save();
          ctx.beginPath();
          ctx.roundRect(left, top, pillW, pillH, cornerR);
          ctx.clip();

          // Left currency symbol: ¥
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = accent;
          ctx.font = '700 ' + Math.round(24 * s) + 'px "SF Pro Text", -apple-system, sans-serif';
          ctx.fillText('¥', left + 48 * s, cy + 2 * s);

          // 4 large tabular spring rolling reels with velocity-reactive vertical RGB chromatic dispersion
          const digitStep = 48 * s;
          const firstDigitX = left + 112 * s;
          const rowH = 62 * s;
          ctx.font = '800 ' + Math.round(48 * s) + 'px "SF Pro Display", -apple-system, sans-serif';

          for (let col = 0; col < 4; col++) {
            const x = firstDigitX + col * digitStep;
            const continuous = vals[col];
            const vel = vels[col];
            const baseDigit = Math.floor(continuous);
            const frac = continuous - baseDigit;
            const absVel = Math.abs(vel);
            const dir = vel >= 0 ? 1 : -1;
            const chromaShift = FORMA.clamp(absVel * 1.55, 0, 13.0) * s;

            for (let off = -1; off <= 2; off++) {
              const d = ((baseDigit + off) % 10 + 10) % 10;
              const y = cy + (off - frac) * rowH + 2 * s;
              const dist = Math.abs(y - cy) / rowH;
              if (dist > 1.25) continue;
              const alpha = FORMA.clamp(1 - dist * 0.65, 0, 1);

              if (chromaShift > 0.5 * s) {
                ctx.save();
                ctx.globalCompositeOperation = dark ? 'lighter' : 'multiply';
                ctx.globalAlpha = alpha * FORMA.clamp(0.48 + absVel * 0.09, 0.48, 0.90);
                ctx.fillStyle = '#06b6d4';
                ctx.fillText(String(d), x - chromaShift * 0.14, y + dir * chromaShift * 0.95);
                ctx.fillStyle = '#f43f5e';
                ctx.fillText(String(d), x + chromaShift * 0.14, y - dir * chromaShift * 0.95);
                ctx.fillStyle = '#f59e0b';
                ctx.globalAlpha = alpha * 0.34;
                ctx.fillText(String(d), x, y - dir * chromaShift * 0.45);
                ctx.restore();
              }

              ctx.save();
              ctx.globalAlpha = alpha * (chromaShift > 1.8 * s ? 0.88 : 1.0);
              ctx.fillStyle = dark ? '#f8fafc' : '#111827';
              ctx.fillText(String(d), x, y);
              ctx.restore();
            }
          }

          // Smooth top & bottom frosted glass aperture mask
          const edgeBg = dark ? 'rgba(18, 22, 32, ' : 'rgba(255, 255, 255, ';
          const maskTop = ctx.createLinearGradient(0, top, 0, top + 20 * s);
          maskTop.addColorStop(0, edgeBg + '1)');
          maskTop.addColorStop(1, edgeBg + '0)');
          ctx.fillStyle = maskTop;
          ctx.fillRect(left, top, pillW, 20 * s);

          const maskBot = ctx.createLinearGradient(0, top + pillH - 20 * s, 0, top + pillH);
          maskBot.addColorStop(0, edgeBg + '0)');
          maskBot.addColorStop(1, edgeBg + '1)');
          ctx.fillStyle = maskBot;
          ctx.fillRect(left, top + pillH - 20 * s, pillW, 20 * s);
          ctx.restore();

          // Subtle crisp outer hairline rim on pill
          ctx.beginPath();
          ctx.roundRect(left, top, pillW, pillH, cornerR);
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.12)' : 'rgba(226, 232, 240, 0.90)';
          ctx.lineWidth = 1.1;
          ctx.stroke();
        });

        const dynDisp = 0.08 + Math.min(maxVel * 0.032, 0.24);
        surface.render(
          [{ x: cx, y: cy, w: pillW, h: pillH, r: cornerR, circle: false }],
          {
            dark,
            domeDepth: (pillH * 0.22) / Math.max(h, 1),
            refract: (Number(FORMA.params.refract) || 0.036) * 0.78,
            dispersion: dynDisp,
            tintAlpha: dark ? 0.04 : 0.02,
            rimTint: dark ? 0.16 : 0.18,
            rimGlow: 0.16,
            shadowAmt: 0.62,
            tintColor: '#dbeafe',
            accent: '#60a5fa',
            glowColor: '#bfdbfe',
            glowStrength: dark ? 0.34 : 0.36,
          }
        );
      });
    `,
  },
];
