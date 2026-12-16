/**
 * Single-Pass WebGL2 SDF Physical Liquid Glass Optical Engine (v2).
 * Upgrades:
 * - Decoupled stage theme (uDark) vs glass body material (uGlassDark: crystal light or obsidian dark)
 * - Gravity-offset 3-layer physical shadows (tight contact + soft drop + reactive colored ambient aura)
 * - Precision narrow bevel refraction (uBevelWidth default 0.032, pow 3.2) keeping interior crisp & legible
 * - True radial convex magnification for circular lenses (zero diagonal gradient tearing on boxes)
 * - 9-tap radial smooth frosted sampling + crisp specular white inner rim (zero dark muddy border on light glass)
 * - Up to 8 smooth-min metaball SDF primitives + DPR-aware 2x texture baking + Canvas 2D fallback
 */
export const LIQUID_GLASS_RUNTIME_JS = `
(function(global) {
  const FORMA = global.FORMA || (global.FORMA = {});

  const VERT_SRC = \`#version 300 es
  precision highp float;
  out vec2 vUv;
  void main() {
    vec2 pos[3] = vec2[](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));
    gl_Position = vec4(pos[gl_VertexID], 0.0, 1.0);
    vUv = pos[gl_VertexID] * 0.5 + 0.5;
  }\`;

  const FRAG_SRC = \`#version 300 es
  precision highp float;
  in vec2 vUv;
  out vec4 fragColor;

  uniform sampler2D uBgTex;
  uniform vec2 uResolution;
  uniform float uTime;
  uniform float uDark;
  uniform float uGlassDark;
  uniform float uSmoothK;
  uniform float uBevelWidth;
  uniform float uRefract;
  uniform float uDispersion;
  uniform float uBlurRadius;
  uniform float uTintAlpha;
  uniform float uDimAlpha;
  uniform float uProminent;
  uniform float uHighContrast;
  uniform float uRimStrength;
  uniform vec3 uAccent;
  uniform vec3 uGlowColor;
  uniform float uGlowStrength;
  uniform int uCount;
  // uPosSize[i] = (cx, cy, halfW, halfH) in aspect-corrected centered coords
  // uMeta[i]    = (radius, bevelPower, stretchX, type: 0=roundBox/capsule, 1=circle)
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
      float di = (mt.w > 0.5)
        ? sdCircle(lp, mt.x)
        : sdRoundBox(lp, ps.zw, mt.x);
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
    vec2 clamped = clamp(uv, vec2(0.001), vec2(0.999));
    return texture(uBgTex, vec2(clamped.x, 1.0 - clamped.y)).rgb;
  }

  vec3 sampleFrosted(vec2 uv, float pxRadius) {
    if (pxRadius <= 0.1) return sampleBg(uv);
    vec2 stepUv = vec2(pxRadius) / uResolution;
    vec3 acc = sampleBg(uv) * 0.24;
    acc += sampleBg(uv + vec2(stepUv.x, 0.0)) * 0.10;
    acc += sampleBg(uv - vec2(stepUv.x, 0.0)) * 0.10;
    acc += sampleBg(uv + vec2(0.0, stepUv.y)) * 0.10;
    acc += sampleBg(uv - vec2(0.0, stepUv.y)) * 0.10;
    vec2 diag = stepUv * 0.7071;
    acc += sampleBg(uv + vec2(diag.x, diag.y)) * 0.09;
    acc += sampleBg(uv + vec2(-diag.x, diag.y)) * 0.09;
    acc += sampleBg(uv + vec2(diag.x, -diag.y)) * 0.09;
    acc += sampleBg(uv + vec2(-diag.x, -diag.y)) * 0.09;
    return acc;
  }

  // Smooth radial magnification vector for circular water-drop lenses only
  vec2 calcCircleMag(vec2 p, float aspect) {
    vec2 total = vec2(0.0);
    for (int i = 0; i < 8; i++) {
      if (i >= uCount) break;
      vec4 mt = uMeta[i];
      if (mt.w > 0.5) {
        vec4 ps = uPosSize[i];
        vec2 rel = p - ps.xy;
        float r = max(mt.x, 0.001);
        float dist = length(rel);
        float w = smoothstep(r * 1.15, 0.0, dist);
        total += (-rel * 0.14 * w) / vec2(aspect, 1.0);
      }
    }
    return total;
  }

  void main() {
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 p = (vUv - 0.5) * vec2(aspect, 1.0);
    float d = mapSDF(p);

    vec3 baseBg = sampleBg(vUv);
    vec3 col = baseBg;

    // 1) Restrained reactive ambient aura (Uncolored by Default discipline: subtle infusion only)
    if (uGlowStrength > 0.001) {
      float dAura = mapSDF(p + vec2(0.0, 0.018));
      float aura = exp(-max(dAura, 0.0) * 11.5) * uGlowStrength;
      if (uDark < 0.5) {
        col = mix(col, uGlowColor, clamp(aura * 0.24, 0.0, 0.30));
      } else {
        col += uGlowColor * aura * 0.22;
      }
    }

    // 2) Gravity-offset physical 2-tier drop shadow (tight contact + soft elevation shadow)
    float dTight = mapSDF(p + vec2(0.0, 0.007));
    float dDrop = mapSDF(p + vec2(0.0, 0.024));
    float tightSh = exp(-max(dTight, 0.0) * 72.0);
    float softSh = exp(-max(dDrop, 0.0) * 18.5);
    float outsideMask = smoothstep(-0.004, 0.008, d);
    float shAlpha = (tightSh * 0.085 + softSh * 0.075) * mix(1.0, 1.85, uDark) * mix(1.0, 1.45, uGlassDark * (1.0 - uDark));
    vec3 shColor = mix(vec3(0.04, 0.06, 0.12), vec3(0.0), uDark);
    col = mix(col, shColor, clamp(shAlpha * outsideMask, 0.0, 0.55));

    // 3) Inside liquid glass body
    float aa = fwidth(d) * 1.1 + 0.0012;
    float inside = 1.0 - smoothstep(-aa, aa, d);

    if (inside > 0.001) {
      vec2 n = calcNormal(p);
      float bw = max(uBevelWidth, 0.008);
      float thickness = clamp(-d / bw, 0.0, 1.0);
      float edgeT = 1.0 - thickness;
      float bevel = pow(edgeT, 3.15);

      // Analytical edge-bevel refraction + safe circular lens magnification
      vec2 refractOffset = n * bevel * uRefract / vec2(aspect, 1.0);
      vec2 magOffset = calcCircleMag(p, aspect);
      vec2 uvBase = vUv + refractOffset + magOffset;

      // Restrained RGB chromatic dispersion strictly along outer bevel
      vec2 disp = n * bevel * uDispersion / vec2(aspect, 1.0);
      float r = sampleBg(uvBase + disp * 1.12).r;
      float g = sampleBg(uvBase + disp * 1.00).g;
      float b = sampleBg(uvBase - disp * 0.88).b;

      vec3 sharpRefract = vec3(r, g, b);
      vec3 frosted = sampleFrosted(uvBase, uBlurRadius);
      vec3 refracted = mix(sharpRefract, frosted, uBlurRadius > 0.1 ? 0.48 : 0.0);

      if (uGlassDark < 0.5) {
        // Crystal Light Liquid Glass (Uncolored by Default; optional Prominent tint or 35% clear-media dim)
        vec3 glassBody = mix(vec3(0.992, 0.996, 1.0), vec3(0.15, 0.16, 0.20), uDark * 0.72);
        if (uProminent > 0.5) {
          glassBody = uAccent;
        }
        refracted = mix(refracted, glassBody, uTintAlpha);

        // Apple HIG Clear variant 35% dark dimming layer over bright media
        if (uDimAlpha > 0.001) {
          refracted = mix(refracted, vec3(0.02, 0.02, 0.03), uDimAlpha);
        }

        // Dual-direction Fresnel specular rim (pure crisp white optics, minimal color bleed)
        vec2 lightA = normalize(vec2(-0.35, 0.94));
        vec2 lightB = normalize(vec2(0.42, -0.91));
        float rimBand = smoothstep(0.42, 0.98, edgeT);
        float specA = pow(max(dot(n, lightA), 0.0), 2.4) * rimBand;
        float specB = pow(max(dot(n, lightB), 0.0), 3.4) * rimBand * 0.45;
        float innerWhiteRim = smoothstep(0.008, 0.001, -d) * 0.72;

        refracted += vec3(1.0) * (specA * 0.76 + specB * 0.34 + innerWhiteRim * 0.42) * uRimStrength;
        refracted += uAccent * pow(edgeT, 4.8) * mix(0.03, 0.12, uProminent) * uRimStrength;

        // Ultra-delicate outer physical contour (strengthened automatically in Increased Contrast mode)
        float outerRing = smoothstep(mix(0.0038, 0.0062, uHighContrast), 0.0, abs(d));
        vec3 ringCol = mix(vec3(0.10, 0.12, 0.16), vec3(1.0), uDark);
        refracted = mix(refracted, ringCol, outerRing * mix(mix(0.065, 0.22, uDark), mix(0.36, 0.56, uDark), uHighContrast));
      } else {
        // Obsidian Hardware Liquid Glass (deep mirror black + crisp ice-white top catchlight)
        vec3 obsidianBase = vec3(0.035, 0.04, 0.055);
        float topLight = clamp(n.y * 0.5 + 0.5, 0.0, 1.0);
        vec3 obsidianGrad = mix(obsidianBase, vec3(0.10, 0.11, 0.14), pow(topLight, 2.2) * 0.45);
        refracted = mix(obsidianGrad, refracted * 0.45 + obsidianBase * 0.55, bevel * 0.55);

        float rimBand = smoothstep(0.45, 0.99, edgeT);
        float topSpec = pow(max(dot(n, normalize(vec2(-0.18, 0.98))), 0.0), 2.6) * rimBand;
        float botBounce = pow(max(dot(n, normalize(vec2(0.25, -0.96))), 0.0), 3.5) * rimBand;
        float innerRim = smoothstep(mix(0.006, 0.009, uHighContrast), 0.001, -d);

        refracted += vec3(0.94, 0.97, 1.0) * (topSpec * 0.62 + innerRim * mix(0.14, 0.34, uHighContrast));
        refracted += mix(vec3(0.45, 0.58, 0.78), uAccent, 0.25) * botBounce * 0.22;
      }

      col = mix(col, refracted, inside);
    }

    fragColor = vec4(col, 1.0);
  }\`;

  function hexToRgbNorm(hex) {
    const clean = String(hex || '#0088ff').replace('#', '');
    const full = clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean;
    const num = parseInt(full, 16) || 0x0088ff;
    return [((num >> 16) & 255) / 255, ((num >> 8) & 255) / 255, (num & 255) / 255];
  }

  class LiquidGlassSurface {
    constructor(canvas, opts = {}) {
      this.canvas = canvas;
      this.opts = opts;
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.bgCanvas = document.createElement('canvas');
      this.bgCtx = this.bgCanvas.getContext('2d');
      this.gl = canvas.getContext('webgl2', { antialias: true, alpha: true, premultipliedAlpha: false });
      this.isWebGL = Boolean(this.gl);
      this.primitives = [];
      this.uniforms = {};
      this._lenses = [];
      this._hitBoxes = null;
      this._hitPad = opts.hitPad ?? 12;
      this._allowFullStageClick = Boolean(opts.fullStageInteractive);
      this._dragging = false;

      // Capture the component's intended interactive cursor, then default blank stage to arrow
      const computedCursor = (window.getComputedStyle && window.getComputedStyle(canvas).cursor) || 'pointer';
      this._activeCursor = (computedCursor && computedCursor !== 'auto' && computedCursor !== 'default' && computedCursor !== 'none')
        ? computedCursor
        : 'pointer';
      canvas.style.cursor = 'default';
      this._bindPrecisionHitTest();

      if (this.isWebGL) {
        this._initGL();
      } else {
        this.ctx2d = canvas.getContext('2d');
      }
      this.resize();
    }

    hitTest(clientX, clientY, extraPad) {
      const rect = this.canvas.getBoundingClientRect();
      const px = clientX - rect.left;
      const py = clientY - rect.top;
      const pad = extraPad ?? this._hitPad;

      if (this._hitBoxes && this._hitBoxes.length) {
        for (let i = 0; i < this._hitBoxes.length; i++) {
          const b = this._hitBoxes[i];
          if (px >= b.x - pad && px <= b.x + b.w + pad && py >= b.y - pad && py <= b.y + b.h + pad) {
            return true;
          }
        }
      }

      const list = this._lenses;
      if (!list || !list.length) return false;
      for (let i = 0; i < list.length; i++) {
        const l = list[i];
        if (l.circle) {
          const r = (l.r || 20) + pad;
          const dx = px - l.x;
          const dy = py - l.y;
          if (dx * dx + dy * dy <= r * r) return true;
        } else {
          const hw = (l.w || (l.r || 20) * 2) * 0.5 + pad;
          const hh = (l.h || (l.r || 20) * 2) * 0.5 + pad;
          if (Math.abs(px - l.x) <= hw && Math.abs(py - l.y) <= hh) return true;
        }
      }
      return false;
    }

    _bindPrecisionHitTest() {
      const cv = this.canvas;
      const onMove = (e) => {
        if (this._dragging || this._allowFullStageClick) return;
        const hit = this.hitTest(e.clientX, e.clientY);
        const desired = hit ? this._activeCursor : 'default';
        if (cv.style.cursor !== desired) {
          cv.style.cursor = desired;
        }
      };
      const onDown = (e) => {
        if (this._allowFullStageClick) return;
        if (this._lenses.length > 0 && !this.hitTest(e.clientX, e.clientY)) {
          e.stopImmediatePropagation();
          return;
        }
        this._dragging = true;
        if (this._activeCursor === 'grab') {
          cv.style.cursor = 'grabbing';
        }
      };
      const onUp = () => {
        this._dragging = false;
      };
      const onLeave = () => {
        if (!this._dragging) cv.style.cursor = 'default';
      };
      cv.addEventListener('pointermove', onMove, true);
      cv.addEventListener('pointerdown', onDown, true);
      cv.addEventListener('pointerleave', onLeave);
      window.addEventListener('pointerup', onUp);
      window.addEventListener('pointercancel', onUp);
    }

    _compile(type, src) {
      const gl = this.gl;
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        console.warn('LiquidGlass shader error:', gl.getShaderInfoLog(sh));
        return null;
      }
      return sh;
    }

    _initGL() {
      const gl = this.gl;
      const vs = this._compile(gl.VERTEX_SHADER, VERT_SRC);
      const fs = this._compile(gl.FRAGMENT_SHADER, FRAG_SRC);
      if (!vs || !fs) {
        this.isWebGL = false;
        this.ctx2d = this.canvas.getContext('2d');
        return;
      }
      const prog = gl.createProgram();
      gl.attachShader(prog, vs);
      gl.attachShader(prog, fs);
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
        console.warn('LiquidGlass program link error:', gl.getProgramInfoLog(prog));
        this.isWebGL = false;
        this.ctx2d = this.canvas.getContext('2d');
        return;
      }
      this.program = prog;
      this.vao = gl.createVertexArray();
      this.bgTex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, this.bgTex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

      const names = [
        'uBgTex', 'uResolution', 'uTime', 'uDark', 'uGlassDark',
        'uSmoothK', 'uBevelWidth', 'uRefract', 'uDispersion', 'uBlurRadius',
        'uTintAlpha', 'uDimAlpha', 'uProminent', 'uHighContrast', 'uRimStrength',
        'uAccent', 'uGlowColor', 'uGlowStrength',
        'uCount', 'uPosSize', 'uMeta'
      ];
      names.forEach(n => {
        this.uniforms[n] = gl.getUniformLocation(prog, n);
      });
    }

    resize() {
      const rect = this.canvas.getBoundingClientRect();
      const w = Math.max(1, Math.round(rect.width * this.dpr));
      const h = Math.max(1, Math.round(rect.height * this.dpr));
      if (this.canvas.width !== w || this.canvas.height !== h) {
        this.canvas.width = w;
        this.canvas.height = h;
        this.bgCanvas.width = w;
        this.bgCanvas.height = h;
      }
      this.width = rect.width || 1;
      this.height = rect.height || 1;
      return { width: this.width, height: this.height, dpr: this.dpr };
    }

    bakeBackground(drawFn) {
      const ctx = this.bgCtx;
      ctx.save();
      ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      ctx.clearRect(0, 0, this.width, this.height);
      drawFn(ctx, this.width, this.height);
      ctx.restore();

      if (this.isWebGL) {
        const gl = this.gl;
        gl.bindTexture(gl.TEXTURE_2D, this.bgTex);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, this.bgCanvas);
      }
    }

    render(lenses, config = {}) {
      this._lenses = Array.isArray(lenses) ? lenses : [];
      if (config.hitBoxes) this._hitBoxes = config.hitBoxes;
      if (typeof config.hitPad === 'number') this._hitPad = config.hitPad;
      const w = this.width;
      const h = this.height;
      const aspect = w / Math.max(h, 1);

      // Accessibility detection: system prefers-reduced-transparency & prefers-contrast: more
      const sysReducedTransparency = typeof window.matchMedia === 'function'
        && window.matchMedia('(prefers-reduced-transparency: reduce)').matches;
      const sysHighContrast = typeof window.matchMedia === 'function'
        && window.matchMedia('(prefers-contrast: more)').matches;
      const reducedTransparency = typeof config.reducedTransparency === 'boolean'
        ? config.reducedTransparency
        : sysReducedTransparency;
      const highContrast = typeof config.highContrast === 'boolean'
        ? config.highContrast
        : sysHighContrast;

      // Official Apple HIG 3-Tier Liquid Glass variants: 'regular' | 'clear' | 'prominent'
      const variant = config.variant || 'regular';
      const isClear = variant === 'clear';
      const isProminent = variant === 'prominent';
      const defaultTint = isProminent
        ? (config.dark ? 0.86 : 0.88)
        : isClear
          ? (config.dark ? 0.08 : 0.14)
          : (config.dark ? 0.16 : 0.24);
      const effectiveTint = reducedTransparency
        ? (isProminent ? 0.96 : 0.94)
        : (config.tintAlpha ?? defaultTint);
      const effectiveBlur = reducedTransparency
        ? 0.0
        : (config.blurRadius ?? (isClear ? 0.9 : 2.2));
      const effectiveRefract = reducedTransparency
        ? 0.0
        : (config.refract ?? (isClear ? 0.026 : 0.022));
      const effectiveDispersion = reducedTransparency
        ? 0.0
        : (config.dispersion ?? 0.0038);
      // Apple HIG Clear variant 35% dimming layer over bright media
      const effectiveDim = reducedTransparency
        ? 0.0
        : (typeof config.dimAlpha === 'number'
            ? config.dimAlpha
            : (isClear && config.dimBrightMedia ? 0.35 : 0.0));

      const defaultAccentHex = highContrast
        ? (config.dark ? '#5cb8ff' : '#1e6ef4')
        : (config.dark ? '#0091ff' : '#0088ff');
      const resolvedAccent = config.accent || defaultAccentHex;

      if (!this.isWebGL) {
        const ctx = this.ctx2d;
        ctx.save();
        ctx.drawImage(this.bgCanvas, 0, 0);
        ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
        for (const l of lenses) {
          ctx.save();
          ctx.beginPath();
          if (l.circle) {
            ctx.arc(l.x, l.y, l.r, 0, Math.PI * 2);
          } else {
            ctx.roundRect(l.x - l.w / 2, l.y - l.h / 2, l.w, l.h, l.r);
          }
          if (isProminent) {
            ctx.fillStyle = resolvedAccent;
          } else if (config.glassDark) {
            ctx.fillStyle = reducedTransparency ? '#141418' : 'rgba(12,14,18,0.92)';
          } else if (reducedTransparency) {
            ctx.fillStyle = config.dark ? '#1c1c1e' : '#ffffff';
          } else if (effectiveDim > 0) {
            ctx.fillStyle = 'rgba(0,0,0,0.35)';
          } else {
            ctx.fillStyle = config.dark
              ? (isClear ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.14)')
              : (isClear ? 'rgba(255,255,255,0.32)' : 'rgba(255,255,255,0.62)');
          }
          ctx.fill();
          ctx.lineWidth = highContrast ? 1.5 : 1;
          ctx.strokeStyle = config.glassDark || config.dark
            ? (highContrast ? 'rgba(255,255,255,0.52)' : 'rgba(255,255,255,0.22)')
            : (highContrast ? 'rgba(0,0,0,0.36)' : 'rgba(0,0,0,0.07)');
          ctx.stroke();
          ctx.restore();
        }
        ctx.restore();
        return;
      }

      const gl = this.gl;
      gl.viewport(0, 0, this.canvas.width, this.canvas.height);
      gl.useProgram(this.program);
      gl.bindVertexArray(this.vao);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, this.bgTex);
      gl.uniform1i(this.uniforms.uBgTex, 0);
      gl.uniform2f(this.uniforms.uResolution, this.canvas.width, this.canvas.height);
      gl.uniform1f(this.uniforms.uTime, config.time || 0);
      gl.uniform1f(this.uniforms.uDark, config.dark ? 1.0 : 0.0);
      gl.uniform1f(this.uniforms.uGlassDark, config.glassDark ? 1.0 : 0.0);
      gl.uniform1f(this.uniforms.uSmoothK, config.smoothK ?? 0.026);
      gl.uniform1f(this.uniforms.uBevelWidth, config.bevelWidth ?? 0.032);
      gl.uniform1f(this.uniforms.uRefract, effectiveRefract);
      gl.uniform1f(this.uniforms.uDispersion, effectiveDispersion);
      gl.uniform1f(this.uniforms.uBlurRadius, effectiveBlur);
      gl.uniform1f(this.uniforms.uTintAlpha, effectiveTint);
      gl.uniform1f(this.uniforms.uDimAlpha, effectiveDim);
      gl.uniform1f(this.uniforms.uProminent, isProminent ? 1.0 : 0.0);
      gl.uniform1f(this.uniforms.uHighContrast, highContrast ? 1.0 : 0.0);
      gl.uniform1f(this.uniforms.uRimStrength, config.rimStrength ?? 1.0);

      const rgb = hexToRgbNorm(resolvedAccent);
      gl.uniform3f(this.uniforms.uAccent, rgb[0], rgb[1], rgb[2]);

      const glowRgb = hexToRgbNorm(config.glowColor || resolvedAccent);
      gl.uniform3f(this.uniforms.uGlowColor, glowRgb[0], glowRgb[1], glowRgb[2]);
      gl.uniform1f(this.uniforms.uGlowStrength, reducedTransparency ? 0.0 : (config.glowStrength ?? 0.0));

      const count = Math.min(lenses.length, 8);
      gl.uniform1i(this.uniforms.uCount, count);

      const posData = new Float32Array(32);
      const metaData = new Float32Array(32);
      for (let i = 0; i < count; i++) {
        const l = lenses[i];
        const nx = (l.x / w - 0.5) * aspect;
        const ny = (0.5 - l.y / h);
        const hw = ((l.w || (l.r * 2)) * 0.5) / h;
        const hh = ((l.h || (l.r * 2)) * 0.5) / h;
        const nr = Math.min((l.r || 16) / h, Math.min(hw, hh));
        posData[i * 4 + 0] = nx;
        posData[i * 4 + 1] = ny;
        posData[i * 4 + 2] = hw;
        posData[i * 4 + 3] = hh;
        metaData[i * 4 + 0] = l.circle ? (l.r / h) : nr;
        metaData[i * 4 + 1] = 3.15;
        metaData[i * 4 + 2] = l.stretchX || 1.0;
        metaData[i * 4 + 3] = l.circle ? 1.0 : 0.0;
      }
      gl.uniform4fv(this.uniforms.uPosSize, posData);
      gl.uniform4fv(this.uniforms.uMeta, metaData);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
  }

  FORMA.LiquidGlassSurface = LiquidGlassSurface;
  FORMA.hexToRgbNorm = hexToRgbNorm;
})(window);
`;
