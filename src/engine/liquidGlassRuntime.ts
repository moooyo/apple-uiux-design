/**
 * Clean-room Single-Pass WebGL2 SDF Physical Liquid Glass Optical Engine.
 * Features:
 * - Analytical Capsule / Circle / RoundedBox SDF + Smooth-Min Metaball Fusion
 * - Convex Edge Normal Refraction (pow(edgeT, 2.05)) + Radial Convex Magnification
 * - Restrained RGB Chromatic Dispersion (1.12 / 1.00 / 0.88)
 * - Dual-Direction Fresnel Rim Specular Highlights & Inner Caustic Glow
 * - DPR-aware Offscreen 2D Canvas Texture Baking for razor-sharp vectors & typography
 * - Automatic Canvas 2D optical fallback if WebGL2 is unavailable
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
  uniform float uSmoothK;
  uniform float uRefract;
  uniform float uDispersion;
  uniform float uTintAlpha;
  uniform vec3 uAccent;
  uniform int uCount;
  // Each glass primitive:
  // uPosSize[i] = (cx, cy, halfW, halfH) in normalized aspect-corrected coords
  // uMeta[i]    = (radius, bevelPower, stretchX, type: 0=roundBox/capsule, 1=circle)
  uniform vec4 uPosSize[6];
  uniform vec4 uMeta[6];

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
    for (int i = 0; i < 6; i++) {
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
    vec2 e = vec2(0.0018, 0.0);
    return normalize(vec2(
      mapSDF(p + e.xy) - mapSDF(p - e.xy),
      mapSDF(p + e.yx) - mapSDF(p - e.yx)
    ) + vec2(1e-6));
  }

  vec3 sampleBg(vec2 uv) {
    vec2 clamped = clamp(uv, vec2(0.002), vec2(0.998));
    return texture(uBgTex, vec2(clamped.x, 1.0 - clamped.y)).rgb;
  }

  void main() {
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 p = (vUv - 0.5) * vec2(aspect, 1.0);
    float d = mapSDF(p);

    vec3 baseBg = sampleBg(vUv);

    // Soft physical drop shadow under glass
    float shadowMask = smoothstep(0.055, -0.005, d - 0.012);
    vec3 shadowTint = mix(vec3(0.0, 0.02, 0.06), vec3(0.0), uDark);
    float shadowStrength = mix(0.095, 0.34, uDark);
    vec3 col = mix(baseBg, shadowTint, shadowMask * shadowStrength * smoothstep(-0.006, 0.016, d));

    // Inside liquid glass lens
    float aa = fwidth(d) * 1.15 + 0.0015;
    float inside = 1.0 - smoothstep(-aa, aa, d);

    if (inside > 0.001) {
      vec2 n = calcNormal(p);
      float thickness = clamp(-d / 0.085, 0.0, 1.0);
      float edgeT = 1.0 - thickness;
      float bevel = pow(edgeT, 2.05);

      // Analytical convex edge refraction + subtle center radial magnification
      vec2 refractOffset = n * bevel * uRefract / vec2(aspect, 1.0);
      vec2 centerMag = -n * (1.0 - bevel) * (uRefract * 0.16) / vec2(aspect, 1.0);
      vec2 uvBase = vUv + refractOffset + centerMag;

      // Restrained RGB chromatic dispersion (1.12 / 1.00 / 0.88)
      vec2 disp = n * bevel * uDispersion / vec2(aspect, 1.0);
      float r = sampleBg(uvBase + disp * 1.12).r;
      float g = sampleBg(uvBase + disp * 1.00).g;
      float b = sampleBg(uvBase - disp * 0.88).b;

      // Subtle frosted multi-tap blur near glass interior
      vec2 blurStep = vec2(1.4) / uResolution;
      vec3 blurAvg = (
        sampleBg(uvBase + vec2(blurStep.x, blurStep.y)) +
        sampleBg(uvBase + vec2(-blurStep.x, blurStep.y)) +
        sampleBg(uvBase + vec2(blurStep.x, -blurStep.y)) +
        sampleBg(uvBase + vec2(-blurStep.x, -blurStep.y))
      ) * 0.25;

      vec3 refracted = mix(vec3(r, g, b), blurAvg, 0.22);

      // Glass body tint
      vec3 glassBody = mix(vec3(1.0, 1.0, 1.0), vec3(0.14, 0.16, 0.22), uDark);
      refracted = mix(refracted, glassBody, uTintAlpha);

      // Dual-direction Fresnel specular rims (top-left primary + bottom-right bounce)
      vec2 lightA = normalize(vec2(-0.62, 0.78));
      vec2 lightB = normalize(vec2(0.55, -0.83));
      float rimBand = smoothstep(0.52, 0.99, edgeT);
      float specA = pow(max(dot(n, lightA), 0.0), 2.8) * rimBand;
      float specB = pow(max(dot(n, lightB), 0.0), 3.6) * rimBand * 0.48;

      // Micro inner caustic accent shimmer
      float caustic = pow(edgeT, 4.0) * 0.16;
      vec3 rimCol = mix(vec3(1.0), vec3(0.86, 0.94, 1.0), 0.35);
      refracted += rimCol * (specA * mix(0.82, 0.58, uDark) + specB * 0.42);
      refracted += uAccent * caustic * mix(0.32, 0.48, uDark);

      // Hairline physical glass rim
      float outerRing = smoothstep(0.0055, 0.0, abs(d));
      vec3 ringCol = mix(vec3(0.0, 0.0, 0.0), vec3(1.0, 1.0, 1.0), uDark);
      refracted = mix(refracted, ringCol, outerRing * mix(0.11, 0.22, uDark));

      col = mix(col, refracted, inside);
    }

    fragColor = vec4(col, 1.0);
  }\`;

  function hexToRgbNorm(hex) {
    const clean = String(hex || '#0284c7').replace('#', '');
    const full = clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean;
    const num = parseInt(full, 16) || 0x0284c7;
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
      if (this.isWebGL) {
        this._initGL();
      } else {
        this.ctx2d = canvas.getContext('2d');
      }
      this.resize();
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

      const names = ['uBgTex', 'uResolution', 'uTime', 'uDark', 'uSmoothK', 'uRefract', 'uDispersion', 'uTintAlpha', 'uAccent', 'uCount', 'uPosSize', 'uMeta'];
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

    /**
     * Draw crisp 2D scene behind the glass onto the DPR-scaled offscreen canvas.
     */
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

    /**
     * Render glass lenses.
     * Each item in lenses: { x, y, w, h, r, stretchX, circle } in CSS pixels relative to canvas.
     */
    render(lenses, config = {}) {
      const w = this.width;
      const h = this.height;
      const aspect = w / Math.max(h, 1);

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
          ctx.fillStyle = config.dark ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.42)';
          ctx.fill();
          ctx.lineWidth = 1.25;
          ctx.strokeStyle = config.dark ? 'rgba(255,255,255,0.34)' : 'rgba(255,255,255,0.85)';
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
      gl.uniform1f(this.uniforms.uSmoothK, config.smoothK ?? 0.032);
      gl.uniform1f(this.uniforms.uRefract, config.refract ?? 0.042);
      gl.uniform1f(this.uniforms.uDispersion, config.dispersion ?? 0.0085);
      gl.uniform1f(this.uniforms.uTintAlpha, config.tintAlpha ?? (config.dark ? 0.14 : 0.16));
      const rgb = hexToRgbNorm(config.accent || '#0284c7');
      gl.uniform3f(this.uniforms.uAccent, rgb[0], rgb[1], rgb[2]);

      const count = Math.min(lenses.length, 6);
      gl.uniform1i(this.uniforms.uCount, count);

      const posData = new Float32Array(24);
      const metaData = new Float32Array(24);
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
        metaData[i * 4 + 1] = 2.05;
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
