import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronDown,
  Cpu,
  Eye,
  Layers,
  Moon,
  Move,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  Sun,
} from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { ComponentCard } from '../components/ComponentCard';
import { APPLE_COMPONENTS } from '../catalog';
import { LIQUID_GLASS_RUNTIME_JS } from '../engine/liquidGlassRuntime';
import { SPRING_RUNTIME_JS } from '../engine/springRuntime';
import { STUDIO_BRIDGE_JS } from '../engine/studioBridge';
import { useApp } from '../context/AppContext';
import type { StageTheme } from '../engine/types';

function buildLiveGlassLabHtml(initialDark: boolean): string {
  const initTheme: StageTheme = initialDark ? 'dark' : 'light';
  return `<!DOCTYPE html>
<html lang="zh-CN" data-theme="${initTheme}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <style>
    * { box-sizing: border-box; }
    html, body {
      margin: 0;
      padding: 0;
      width: 100%;
      height: 100%;
      overflow: hidden;
      background: ${initialDark ? '#050507' : '#f5f5f7'};
      user-select: none;
      -webkit-user-select: none;
      touch-action: none;
    }
    canvas {
      display: block;
      width: 100%;
      height: 100%;
      cursor: grab;
    }
    canvas:active { cursor: grabbing; }
  </style>
</head>
<body data-theme="${initTheme}">
  <canvas id="gl"></canvas>
  <script>
    window.FORMA = {
      theme: '${initTheme}',
      speed: 1,
      params: {
        refract: 0.048,
        dispersion: 0.011,
        smoothK: 0.042,
        variant: 'regular',
        dimBrightMedia: true,
        highContrast: false,
        reducedTransparency: false,
        accent: '${initialDark ? '#0091ff' : '#0088ff'}'
      }
    };
  </script>
  <script>${SPRING_RUNTIME_JS}</script>
  <script>${LIQUID_GLASS_RUNTIME_JS}</script>
  <script>${STUDIO_BRIDGE_JS}</script>
  <script>
    (function() {
      const canvas = document.getElementById('gl');
      const FORMA = window.FORMA;
      const surface = new FORMA.LiquidGlassSurface(canvas);
      const sx = new FORMA.Spring(0, { stiffness: 260, damping: 24 });
      const sy = new FORMA.Spring(0, { stiffness: 260, damping: 24 });
      let dragging = false;
      let userMoved = false;
      let initialized = false;
      let lastT = performance.now();

      function bakeScene() {
        const dark = FORMA.theme === 'dark';
        surface.bakeBackground((ctx, w, h) => {
          ctx.fillStyle = dark ? '#08090d' : '#f5f5f7';
          ctx.fillRect(0, 0, w, h);

          // Subtle architectural grid
          ctx.strokeStyle = dark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.05)';
          ctx.lineWidth = 1;
          const step = 28;
          for (let x = 0; x < w; x += step) {
            ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
          }
          for (let y = 0; y < h; y += step) {
            ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
          }

          // Official Apple iOS 26 HIG optical reference pills to reveal refraction & RGB dispersion
          const swatches = dark
            ? ['#0091ff', '#30d158', '#ff9230', '#ff4245', '#db34f2', '#3cd3fe']
            : ['#0088ff', '#34c759', '#ff8d28', '#ff383c', '#cb30e0', '#00c0e8'];
          const pillW = Math.min(48, (w - 80) / swatches.length - 8);
          const startX = (w - (swatches.length * (pillW + 10) - 10)) / 2;
          swatches.forEach((col, i) => {
            ctx.fillStyle = col;
            ctx.beginPath();
            ctx.roundRect(startX + i * (pillW + 10), h * 0.16, pillW, 14, 7);
            ctx.fill();
          });

          // Crisp Retina Display Typography
          ctx.fillStyle = dark ? '#f5f5f7' : '#111111';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.font = '700 ' + Math.round(Math.min(54, w * 0.11)) + 'px -apple-system, BlinkMacSystemFont, "SF Pro Display", Inter, sans-serif';
          ctx.fillText('Liquid Glass', w / 2, h * 0.48);

          ctx.fillStyle = dark ? 'rgba(245,245,247,0.62)' : 'rgba(17,17,17,0.58)';
          ctx.font = '500 13px "JetBrains Mono", ui-monospace, Menlo, monospace';
          ctx.fillText('SDF NORMAL · 1.12 / 1.00 / 0.88 RGB · FRESNEL RIM', w / 2, h * 0.66);

          // High-contrast barcode strips at bottom to showcase convex bevel bending
          const bars = 24;
          const bw = Math.min(260, w * 0.64);
          const bx0 = (w - bw) / 2;
          for (let i = 0; i < bars; i++) {
            ctx.fillStyle = i % 2 === 0
              ? (dark ? 'rgba(255,255,255,0.22)' : 'rgba(0,0,0,0.16)')
              : (dark ? 'rgba(0,145,255,0.36)' : 'rgba(0,136,255,0.30)');
            ctx.fillRect(bx0 + (i / bars) * bw, h * 0.78, (bw / bars) * 0.56, 20);
          }
        });
      }

      function onResize() {
        const { width, height } = surface.resize();
        if (!initialized) {
          sx.snap(width * 0.44);
          sy.snap(height * 0.5);
          initialized = true;
        }
        bakeScene();
      }

      window.addEventListener('resize', onResize);
      onResize();

      FORMA.onUpdate(({ reason }) => {
        if (reason === 'theme' || reason === 'reset') {
          bakeScene();
        }
      });

      function setTargetFromEvent(e) {
        const rect = canvas.getBoundingClientRect();
        sx.set(Math.max(54, Math.min(rect.width - 54, e.clientX - rect.left)));
        sy.set(Math.max(38, Math.min(rect.height - 38, e.clientY - rect.top)));
      }

      canvas.addEventListener('pointerdown', (e) => {
        dragging = true;
        userMoved = true;
        canvas.setPointerCapture(e.pointerId);
        setTargetFromEvent(e);
      });
      canvas.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        setTargetFromEvent(e);
      });
      canvas.addEventListener('pointerup', () => { dragging = false; });
      canvas.addEventListener('pointercancel', () => { dragging = false; });

      function tick(now) {
        const dt = Math.min(0.032, (now - lastT) / 1000);
        lastT = now;

        const w = surface.width;
        const h = surface.height;
        if (!userMoved) {
          const t = now * 0.0012;
          sx.set(w * 0.5 + Math.cos(t) * Math.min(110, w * 0.24));
          sy.set(h * 0.5 + Math.sin(t * 1.4) * Math.min(48, h * 0.16));
        }

        const lx = sx.step(dt);
        const ly = sy.step(dt);
        const stretchX = 1 + Math.min(0.18, Math.abs(sx.velocity) * 0.00022);
        const anchorX = w * 0.64;
        const anchorY = h * 0.49;

        const p = FORMA.params || {};
        const isDark = FORMA.theme === 'dark';
        const hc = Boolean(p.highContrast);
        const defaultAccent = hc ? (isDark ? '#5cb8ff' : '#1e6ef4') : (isDark ? '#0091ff' : '#0088ff');
        surface.render(
          [
            { x: lx, y: ly, w: 148, h: 68, r: 34, stretchX, circle: false },
            { x: anchorX, y: anchorY, r: 26, circle: true }
          ],
          {
            time: now * 0.001,
            dark: isDark,
            variant: String(p.variant || 'regular'),
            dimBrightMedia: p.dimBrightMedia !== false,
            highContrast: hc,
            reducedTransparency: Boolean(p.reducedTransparency),
            refract: Number(p.refract ?? 0.048),
            dispersion: Number(p.dispersion ?? 0.011),
            smoothK: Number(p.smoothK ?? 0.042),
            accent: String(p.accent || defaultAccent)
          }
        );
        requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    })();
  </script>
</body>
</html>`;
}

const PILLARS = [
  {
    index: '01',
    titleZh: '解析 SDF 凸面法线折射',
    titleEn: 'Analytical SDF Convex Refraction',
    descZh:
      '不依赖多 Pass 屏幕拷贝或近似高斯模糊：在片元着色器中用 Capsule / Circle 解析有向距离场（SDF）求梯度法线，并通过 pow(edgeT, 2.05) 模拟真实物理凸透镜边缘的剧烈光线弯折与中心轻度径向放大。',
    descEn:
      'Zero multi-pass blurs: evaluate analytical Capsule/Circle signed distance gradients directly in the fragment shader, applying pow(edgeT, 2.05) bevel refraction plus gentle radial center magnification.',
    code: `float thickness = clamp(-d / 0.085, 0.0, 1.0);
float bevel = pow(1.0 - thickness, 2.05);
vec2 refractOffset = n * bevel * uRefract / vec2(aspect, 1.0);
vec2 centerMag = -n * (1.0 - bevel) * (uRefract * 0.16) / vec2(aspect, 1.0);`,
  },
  {
    index: '02',
    titleZh: '1.12 / 1.00 / 0.88 克制三通道色散',
    titleEn: '1.12 / 1.00 / 0.88 Restrained RGB Dispersion',
    descZh:
      '过度彩虹光晕会破坏可读性。Forma 仅在高曲率斜角边缘按 R(1.12) / G(1.00) / B(-0.88) 的物理波长系数微偏移采样背景纹理，呈现类似精密相机镀膜玻璃的细腻色散。',
    descEn:
      'Overblown rainbows ruin legibility. Forma restricts chromatic split strictly to high-curvature bevel edges using balanced R(+1.12), G(+1.00), and B(-0.88) spectral offsets.',
    code: `vec2 disp = n * bevel * uDispersion / vec2(aspect, 1.0);
float r = sampleBg(uvBase + disp * 1.12).r;
float g = sampleBg(uvBase + disp * 1.00).g;
float b = sampleBg(uvBase - disp * 0.88).b;`,
  },
  {
    index: '03',
    titleZh: '双方向 Fresnel 边缘高光与焦散微光',
    titleEn: 'Dual-Direction Fresnel Rim & Inner Caustics',
    descZh:
      '通过左上主光源 (-0.62, 0.78) 与右下环境反光 (0.55, -0.83) 对 SDF 法线做点积幂次高光，叠加 1px 物理玻璃描边与 Smooth-Min 液滴桥接，形成极具立体感的苹果工业硬件倒角。',
    descEn:
      'Dot-product SDF normals against a top-left key light (-0.62, 0.78) and bottom-right bounce (0.55, -0.83), paired with smooth-min metaball fusion and a 1px physical rim.',
    code: `float specA = pow(max(dot(n, normalize(vec2(-0.62, 0.78))), 0.0), 2.8) * rimBand;
float specB = pow(max(dot(n, normalize(vec2(0.55, -0.83))), 0.0), 3.6) * rimBand * 0.48;
float caustic = pow(edgeT, 4.0) * 0.16;`,
  },
  {
    index: '04',
    titleZh: '宽高比安全 UV 与 2× DPR 纹理烘焙',
    titleEn: 'Aspect-Safe UV & 2× DPR Texture Baking',
    descZh:
      '所有 SDF 坐标系均按 viewport 宽高比严格归一化，杜绝竖屏椭圆变形；文字与矢量图标预先烘焙至 DPR-aware 离屏 2D Canvas 纹理，确保 Retina 屏 60fps 锐利渲染并自带 Canvas 2D 降级。',
    descEn:
      'Normalize SDF space by viewport aspect ratio to avoid portrait distortion, bake crisp typography onto DPR-scaled offscreen 2D canvases, and fall back gracefully to Canvas 2D when WebGL2 is unavailable.',
    code: `float aspect = uResolution.x / max(uResolution.y, 1.0);
vec2 p = (vUv - 0.5) * vec2(aspect, 1.0);
// Offscreen DPR-aware canvas -> gl.texImage2D(..., this.bgCanvas)`,
  },
];

const FAQS = [
  {
    qZh: '为什么不直接用 CSS backdrop-filter: blur()？',
    qEn: 'Why not just use CSS backdrop-filter: blur()?',
    aZh: 'CSS backdrop-filter 仅做平面均匀模糊，无法模拟玻璃边缘的凸透镜光学折射、三通道波长色散、多液滴 Smooth-Min 物理融合以及沿曲面法线流动的 Fresnel 镜面高光。单 Pass WebGL2 SDF 仅需一个全屏三角形即可在 1ms 内完成全部真实光学计算。',
    aEn: 'CSS backdrop-filter only computes flat uniform blur. It cannot bend light along curved convex bevel normals, split RGB wavelengths, fuse liquid droplets via smooth-min SDF, or render directional Fresnel specular rims.',
  },
  {
    qZh: '如果用户的设备不支持 WebGL2 会黑屏吗？',
    qEn: 'What happens if a browser or environment lacks WebGL2?',
    aZh: '不会。LiquidGlassSurface 内置自动降级通道：当 getContext("webgl2") 不可用或着色器编译失败时，会无缝切换到高保真 Canvas 2D 半透明高光描边渲染，确保组件依然可交互且绝不报错。',
    aEn: 'LiquidGlassSurface automatically falls back to a crisp Canvas 2D translucent glass renderer with specular rims if WebGL2 context creation or shader compilation is unavailable.',
  },
  {
    qZh: '单文件零依赖源码如何迁移到 React / Vue / Next.js？',
    qEn: 'How do I migrate the standalone HTML into React / Vue / Next.js?',
    aZh: '进入任意组件的 Studio 工作台，在右侧「AI 提示词包」一键复制，或在「单文件源码」直接下载 .html。由于引擎完全基于原生 WebGL2 与 2D Canvas API，没有任何外部 npm 包依赖，只需将 <canvas> 挂到 ref 并在 useEffect 中初始化即可。',
    aEn: 'Open any component in Studio and copy its AI Prompt Bundle or Standalone HTML. Because the runtime uses pure browser WebGL2 + Canvas 2D APIs with zero npm dependencies, mounting it inside a React useEffect or Vue onMounted takes only a few lines.',
  },
  {
    qZh: '移动端 Retina 屏和高刷屏的性能开销如何？',
    qEn: 'What is the performance budget on mobile Retina displays?',
    aZh: '纹理分辨率自动封顶在 min(devicePixelRatio, 2)，单 Pass 仅绘制 1 个全屏裁剪三角形（3 个顶点）与最多 6 个解析 SDF 图元；在现代桌面与移动端 GPU 上单帧渲染耗时稳定低于 1.2ms，轻松维持 60fps–120fps。',
    aEn: 'Texture baking caps DPR at 2x, and each frame draws a single fullscreen triangle (3 vertices) evaluating at most 6 analytical SDF primitives—staying comfortably under ~1.2ms/frame on modern desktop and mobile GPUs.',
  },
];

export const LiquidGlassPage: React.FC = () => {
  const { lang, shellTheme } = useApp();
  const [labTheme, setLabTheme] = useState<StageTheme>(shellTheme === 'dark' ? 'dark' : 'light');
  const [labVariant, setLabVariant] = useState<'regular' | 'clear' | 'prominent'>('regular');
  const [labHighContrast, setLabHighContrast] = useState(false);
  const [labReducedTransp, setLabReducedTransp] = useState(false);
  const [refract, setRefract] = useState(0.048);
  const [dispersion, setDispersion] = useState(0.011);
  const [smoothK, setSmoothK] = useState(0.042);
  const [openFaq, setOpenFaq] = useState<number>(0);

  // Interactive CSS backdrop-filter comparison lens drag state
  const cssStageRef = useRef<HTMLDivElement | null>(null);
  const [cssPos, setCssPos] = useState({ x: 50, y: 50 }); // percentage
  const [cssDragging, setCssDragging] = useState(false);

  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const initialLabHtml = useMemo(() => buildLiveGlassLabHtml(shellTheme === 'dark'), []);

  const resolvedLabAccent = useMemo(() => {
    if (labHighContrast) return labTheme === 'dark' ? '#5cb8ff' : '#1e6ef4';
    return labTheme === 'dark' ? '#0091ff' : '#0088ff';
  }, [labTheme, labHighContrast]);

  const syncLabIframe = useCallback(
    (
      nextTheme: StageTheme,
      nextParams: {
        refract: number;
        dispersion: number;
        smoothK: number;
        variant: 'regular' | 'clear' | 'prominent';
        highContrast: boolean;
        reducedTransparency: boolean;
        accent: string;
      }
    ) => {
      try {
        iframeRef.current?.contentWindow?.postMessage(
          {
            source: 'forma-studio',
            type: 'RESET',
            theme: nextTheme,
            params: { ...nextParams, dimBrightMedia: true },
            speed: 1,
          },
          '*'
        );
      } catch {
        // ignore pre-load race
      }
    },
    []
  );

  useEffect(() => {
    syncLabIframe(labTheme, {
      refract,
      dispersion,
      smoothK,
      variant: labVariant,
      highContrast: labHighContrast,
      reducedTransparency: labReducedTransp,
      accent: resolvedLabAccent,
    });
  }, [
    labTheme,
    refract,
    dispersion,
    smoothK,
    labVariant,
    labHighContrast,
    labReducedTransp,
    resolvedLabAccent,
    syncLabIframe,
  ]);

  const updateCssLensFromPointer = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = cssStageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = Math.max(18, Math.min(82, ((e.clientX - rect.left) / rect.width) * 100));
    const py = Math.max(18, Math.min(82, ((e.clientY - rect.top) / rect.height) * 100));
    setCssPos({ x: px, y: py });
  };

  const resetLab = () => {
    setLabVariant('regular');
    setLabHighContrast(false);
    setLabReducedTransp(false);
    setRefract(0.048);
    setDispersion(0.011);
    setSmoothK(0.042);
    setCssPos({ x: 50, y: 50 });
  };

  const featuredAppleItems = useMemo(() => APPLE_COMPONENTS.slice(0, 8), []);
  const isLabDark = labTheme === 'dark';

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--ink)]">
      <Navbar />

      <main className="flex-1 mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8 pt-10 pb-20 space-y-20">
        {/* Hero */}
        <section className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-[var(--accent-soft)] text-[var(--accent)]">
            <Cpu className="w-3.5 h-3.5" />
            <span>
              {lang === 'zh'
                ? '单 Pass WebGL2 SDF 光学引擎 · 技术白皮书'
                : 'Single-Pass WebGL2 SDF Optical Engine · Deep Dive'}
            </span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08]">
            {lang === 'zh'
              ? '超越 CSS 毛玻璃：物理级 Liquid Glass 光学折射'
              : 'Beyond CSS Blur: Physical WebGL2 SDF Liquid Glass'}
          </h1>
          <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
            {lang === 'zh'
              ? '标准 CSS backdrop-filter 只能制造平坦的磨砂遮罩。Forma 从零构建了零依赖单 Pass WebGL2 有向距离场（SDF）玻璃渲染器——在浏览器内以 60fps 实时计算凸透镜折射、1.12/1.00/0.88 三通道色散、液滴融合与双方向 Fresnel 镜面高光。'
              : 'Standard CSS backdrop-filter produces only flat uniform haze. Forma ships a zero-dependency single-pass WebGL2 SDF optical engine computing convex bevel refraction, restrained RGB dispersion, smooth-min droplet fusion, and dual Fresnel specular rims at 60fps.'}
          </p>
        </section>

        {/* Live Interactive Comparison Widget */}
        <section className="rounded-[28px] border border-[var(--hairline)] bg-[var(--surface)]/50 p-5 sm:p-7 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Eye className="w-4 h-4 text-[var(--accent)]" />
                <h2 className="text-lg font-semibold tracking-[-0.015em]">
                  {lang === 'zh'
                    ? '实时光学对比实验室（直接拖拽两侧玻璃透镜）'
                    : 'Live Optical Comparison Lab (Drag Both Lenses)'}
                </h2>
              </div>
              <p className="text-xs text-[var(--ink-secondary)]">
                {lang === 'zh'
                  ? '右侧 WebGL2 SDF 玻璃支持拖动靠近锚点液滴触发 Smooth-Min 液态桥接，并实时响应下方折射/色散/融合滑杆。'
                  : 'Drag the WebGL2 SDF lens on the right near the anchor droplet to trigger smooth-min liquid fusion while tuning optical sliders below.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* Official Apple 3-Tier Glass Variant Switcher */}
              <div className="flex items-center p-0.5 rounded-full border border-[var(--hairline)] bg-[var(--bg)]">
                {(
                  [
                    { id: 'regular', labelZh: 'Regular 常规', labelEn: 'Regular' },
                    { id: 'clear', labelZh: 'Clear +35%压暗', labelEn: 'Clear +35%' },
                    { id: 'prominent', labelZh: 'Prominent 主操作', labelEn: 'Prominent' },
                  ] as const
                ).map((v) => {
                  const active = labVariant === v.id;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setLabVariant(v.id)}
                      className={`press-tactile inline-flex items-center h-7 px-2.5 rounded-full text-xs font-medium cursor-pointer ${
                        active
                          ? v.id === 'prominent'
                            ? 'glass-prominent'
                            : 'bg-[var(--ink)] text-[var(--bg)]'
                          : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                      }`}
                    >
                      <span>{lang === 'zh' ? v.labelZh : v.labelEn}</span>
                    </button>
                  );
                })}
              </div>

              {/* Accessibility State Simulators */}
              <button
                type="button"
                onClick={() => setLabHighContrast((v) => !v)}
                className={`press-tactile inline-flex items-center gap-1 h-8 px-3 rounded-full text-xs font-medium border cursor-pointer ${
                  labHighContrast
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                    : 'border-[var(--hairline)] bg-[var(--bg)] text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                }`}
              >
                <span>{lang === 'zh' ? '高对比四态' : 'High Contrast'}</span>
              </button>

              <button
                type="button"
                onClick={() => setLabReducedTransp((v) => !v)}
                className={`press-tactile inline-flex items-center gap-1 h-8 px-3 rounded-full text-xs font-medium border cursor-pointer ${
                  labReducedTransp
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                    : 'border-[var(--hairline)] bg-[var(--bg)] text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                }`}
              >
                <span>{lang === 'zh' ? '降低透明度' : 'Reduce Transparency'}</span>
              </button>

              <div className="flex items-center p-0.5 rounded-full border border-[var(--hairline)] bg-[var(--bg)]">
                <button
                  type="button"
                  onClick={() => setLabTheme('light')}
                  className={`press-tactile inline-flex items-center gap-1 h-7 px-3 rounded-full text-xs font-medium cursor-pointer ${
                    !isLabDark
                      ? 'bg-[var(--ink)] text-[var(--bg)]'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                  }`}
                >
                  <Sun className="w-3 h-3" />
                  <span>{lang === 'zh' ? '浅底' : 'Light'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setLabTheme('dark')}
                  className={`press-tactile inline-flex items-center gap-1 h-7 px-3 rounded-full text-xs font-medium cursor-pointer ${
                    isLabDark
                      ? 'bg-[var(--ink)] text-[var(--bg)]'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                  }`}
                >
                  <Moon className="w-3 h-3" />
                  <span>{lang === 'zh' ? '深底' : 'Dark'}</span>
                </button>
              </div>

              <button
                type="button"
                onClick={resetLab}
                className="press-tactile inline-flex items-center gap-1 h-8 px-3 rounded-full text-xs font-medium border border-[var(--hairline)] bg-[var(--bg)] text-[var(--ink-secondary)] hover:text-[var(--ink)] cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>{lang === 'zh' ? '重置参数' : 'Reset'}</span>
              </button>
            </div>
          </div>

          {/* Two Side-by-Side Interactive Stages */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Left: Standard CSS backdrop-filter */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between px-1">
                <span className="text-xs font-semibold text-[var(--ink-secondary)]">
                  {lang === 'zh' ? '传统 CSS backdrop-filter: blur(18px)' : 'Standard CSS backdrop-filter'}
                </span>
                <span className="text-[11px] font-mono-code text-[var(--ink-muted)]">
                  {lang === 'zh' ? '平面模糊 · 无折射 / 无色散' : 'Flat blur · No refraction'}
                </span>
              </div>
              <div
                ref={cssStageRef}
                onPointerDown={(e) => {
                  setCssDragging(true);
                  e.currentTarget.setPointerCapture(e.pointerId);
                  updateCssLensFromPointer(e);
                }}
                onPointerMove={(e) => {
                  if (!cssDragging) return;
                  updateCssLensFromPointer(e);
                }}
                onPointerUp={() => setCssDragging(false)}
                onPointerCancel={() => setCssDragging(false)}
                className="relative h-[320px] rounded-[20px] overflow-hidden border border-[var(--hairline-strong)] select-none cursor-grab active:cursor-grabbing flex flex-col items-center justify-center"
                style={{
                  backgroundColor: isLabDark ? '#08090d' : '#f5f5f7',
                  backgroundImage: isLabDark
                    ? 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)'
                    : 'linear-gradient(rgba(0,0,0,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.045) 1px, transparent 1px)',
                  backgroundSize: '28px 28px',
                }}
              >
                {/* Identical Official iOS 26 Swatches & Typography */}
                <div className="flex items-center gap-2.5 mb-7 pointer-events-none">
                  {(isLabDark
                    ? ['#0091ff', '#30d158', '#ff9230', '#ff4245', '#db34f2', '#3cd3fe']
                    : ['#0088ff', '#34c759', '#ff8d28', '#ff383c', '#cb30e0', '#00c0e8']
                  ).map((c) => (
                    <span
                      key={c}
                      className="w-10 h-3.5 rounded-full"
                      style={{ backgroundColor: c }}
                    />
                  ))}
                </div>
                <div
                  className="text-4xl sm:text-5xl font-bold tracking-tight pointer-events-none"
                  style={{ color: isLabDark ? '#f5f5f7' : '#111111' }}
                >
                  Liquid Glass
                </div>
                <div
                  className="mt-3 text-[11px] font-mono-code pointer-events-none"
                  style={{ color: isLabDark ? 'rgba(245,245,247,0.6)' : 'rgba(17,17,17,0.55)' }}
                >
                  CSS BACKDROP-FILTER · {labVariant.toUpperCase()}
                  {labReducedTransp ? ' · OPAQUE FALLBACK' : ''}
                </div>
                <div className="mt-5 flex items-center gap-1.5 pointer-events-none">
                  {Array.from({ length: 16 }).map((_, i) => (
                    <span
                      key={i}
                      className="w-2.5 h-5"
                      style={{
                        backgroundColor:
                          i % 2 === 0
                            ? isLabDark
                              ? 'rgba(255,255,255,0.22)'
                              : 'rgba(0,0,0,0.15)'
                            : isLabDark
                              ? 'rgba(0,145,255,0.36)'
                              : 'rgba(0,136,255,0.30)',
                      }}
                    />
                  ))}
                </div>

                {/* Draggable CSS Frosted Pill matching Variant + Accessibility State */}
                <div
                  className="absolute w-[148px] h-[68px] rounded-full pointer-events-none flex items-center justify-center"
                  style={{
                    left: `${cssPos.x}%`,
                    top: `${cssPos.y}%`,
                    transform: 'translate(-50%, -50%)',
                    backdropFilter: labReducedTransp
                      ? 'none'
                      : labVariant === 'clear'
                        ? 'blur(10px)'
                        : 'blur(20px)',
                    WebkitBackdropFilter: labReducedTransp
                      ? 'none'
                      : labVariant === 'clear'
                        ? 'blur(10px)'
                        : 'blur(20px)',
                    backgroundColor:
                      labVariant === 'prominent'
                        ? resolvedLabAccent
                        : labReducedTransp
                          ? isLabDark
                            ? '#1c1c1e'
                            : '#ffffff'
                          : labVariant === 'clear'
                            ? 'rgba(0,0,0,0.35)'
                            : isLabDark
                              ? 'rgba(28,28,32,0.74)'
                              : 'rgba(255,255,255,0.74)',
                    border: labHighContrast
                      ? isLabDark
                        ? '1.5px solid rgba(255,255,255,0.55)'
                        : '1.5px solid rgba(0,0,0,0.38)'
                      : isLabDark || labVariant === 'clear' || labVariant === 'prominent'
                        ? '1px solid rgba(255,255,255,0.28)'
                        : '1px solid rgba(255,255,255,0.9)',
                    boxShadow:
                      labVariant === 'prominent'
                        ? '0 10px 26px rgba(0,136,255,0.34)'
                        : '0 10px 28px rgba(0,0,0,0.14)',
                  }}
                >
                  <Move
                    className="w-4 h-4 opacity-50"
                    style={{
                      color:
                        labVariant === 'prominent'
                          ? labHighContrast && isLabDark
                            ? '#04060a'
                            : '#ffffff'
                          : isLabDark || labVariant === 'clear'
                            ? '#fff'
                            : '#000',
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Right: Single-Pass WebGL2 SDF Liquid Glass */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between px-1">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--ink)]">
                  <Sparkles className="w-3.5 h-3.5 text-[var(--accent)]" />
                  {lang === 'zh'
                    ? 'Forma 单 Pass WebGL2 SDF 液态玻璃'
                    : 'Forma Single-Pass WebGL2 SDF Liquid Glass'}
                </span>
                <span className="text-[11px] font-mono-code text-[var(--accent)]">
                  {lang === 'zh' ? '实时折射 · 色散 · 液滴融合' : 'Refraction · RGB · Smooth-Min'}
                </span>
              </div>
              <div
                className="relative h-[320px] rounded-[20px] overflow-hidden border border-[var(--accent)]/40"
                style={{ boxShadow: 'var(--shadow-studio)' }}
              >
                <iframe
                  ref={iframeRef}
                  title="WebGL2 SDF Liquid Glass Interactive Lab"
                  srcDoc={initialLabHtml}
                  onLoad={() =>
                    syncLabIframe(labTheme, {
                      refract,
                      dispersion,
                      smoothK,
                      variant: labVariant,
                      highContrast: labHighContrast,
                      reducedTransparency: labReducedTransp,
                      accent: resolvedLabAccent,
                    })
                  }
                  sandbox="allow-scripts allow-same-origin"
                  className="w-full h-full border-0 block"
                />
              </div>
            </div>
          </div>

          {/* Live Optical Parameter Controls */}
          <div className="p-4 rounded-2xl bg-[var(--bg)] border border-[var(--hairline)] grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <SlidersHorizontal className="w-3 h-3 text-[var(--accent)]" />
                  {lang === 'zh' ? '凸面折射强度 (uRefract)' : 'Convex Refraction (uRefract)'}
                </span>
                <span className="font-mono-code tabular-nums text-[var(--ink-secondary)]">
                  {refract.toFixed(3)}
                </span>
              </div>
              <input
                type="range"
                min={0.008}
                max={0.095}
                step={0.002}
                value={refract}
                onChange={(e) => setRefract(Number(e.target.value))}
                className="w-full accent-[var(--accent)] cursor-pointer h-1.5"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium">
                  {lang === 'zh' ? 'RGB 色散系数 (uDispersion)' : 'RGB Dispersion (uDispersion)'}
                </span>
                <span className="font-mono-code tabular-nums text-[var(--ink-secondary)]">
                  {dispersion.toFixed(4)}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={0.026}
                step={0.0005}
                value={dispersion}
                onChange={(e) => setDispersion(Number(e.target.value))}
                className="w-full accent-[var(--accent)] cursor-pointer h-1.5"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium">
                  {lang === 'zh' ? '液滴融合系数 (uSmoothK)' : 'Smooth-Min Fusion (uSmoothK)'}
                </span>
                <span className="font-mono-code tabular-nums text-[var(--ink-secondary)]">
                  {smoothK.toFixed(3)}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={0.085}
                step={0.002}
                value={smoothK}
                onChange={(e) => setSmoothK(Number(e.target.value))}
                className="w-full accent-[var(--accent)] cursor-pointer h-1.5"
              />
            </div>
          </div>
        </section>

        {/* 4 Optical Pillars Breakdown */}
        <section className="space-y-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
              <Layers className="w-3.5 h-3.5" />
              <span>{lang === 'zh' ? '核心光学架构' : 'Core Optical Architecture'}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.025em]">
              {lang === 'zh'
                ? '单 Pass WebGL2 SDF 四大工程支柱'
                : 'Four Engineering Pillars of Single-Pass SDF Optics'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PILLARS.map((pillar) => (
              <article
                key={pillar.index}
                className="rounded-[24px] border border-[var(--hairline)] bg-[var(--bg)] p-6 flex flex-col justify-between gap-4"
                style={{ boxShadow: 'var(--shadow-card)' }}
              >
                <div className="space-y-2.5">
                  <span className="inline-block text-xs font-mono-code font-semibold px-2.5 py-0.5 rounded-full bg-[var(--surface)] text-[var(--accent)] border border-[var(--hairline)] tabular-nums">
                    PILLAR {pillar.index}
                  </span>
                  <h3 className="text-lg font-semibold tracking-[-0.015em]">
                    {lang === 'zh' ? pillar.titleZh : pillar.titleEn}
                  </h3>
                  <p className="text-[13px] leading-relaxed text-[var(--ink-secondary)]">
                    {lang === 'zh' ? pillar.descZh : pillar.descEn}
                  </p>
                </div>

                <pre className="p-3.5 rounded-2xl bg-[#141413] text-[#e7e6e0] font-mono-code text-[11px] leading-relaxed overflow-x-auto border border-white/10">
                  <code>{pillar.code}</code>
                </pre>
              </article>
            ))}
          </div>
        </section>

        {/* Live Try-It Cards from APPLE_COMPONENTS */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.025em]">
                {lang === 'zh'
                  ? '精选 Liquid Glass 实景体验'
                  : 'Try Live Liquid Glass Components'}
              </h2>
              <p className="text-sm text-[var(--ink-secondary)]">
                {lang === 'zh'
                  ? '点击任意卡片进入 Studio 工作台，实时调节折射率、色散与阻尼弹簧并一键导出源码。'
                  : 'Click any card to open the interactive Studio workbench, tune refraction live, and export zero-dependency HTML.'}
              </p>
            </div>
            <Link
              to="/zh/library?section=apple"
              className="press-tactile inline-flex items-center gap-1.5 h-9 px-4 rounded-full text-xs font-medium border border-[var(--hairline-strong)] bg-[var(--surface)] hover:bg-[var(--surface-hover)] text-[var(--ink)] shrink-0 self-start sm:self-end"
            >
              <span>
                {lang === 'zh'
                  ? `浏览全部 ${APPLE_COMPONENTS.length} 件 Apple UI`
                  : `Browse All ${APPLE_COMPONENTS.length} Apple UI`}
              </span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredAppleItems.map((item) => (
              <ComponentCard key={item.slug} item={item} />
            ))}
          </div>
        </section>

        {/* Technical FAQ */}
        <section className="max-w-3xl space-y-5">
          <h2 className="text-2xl font-semibold tracking-[-0.02em]">
            {lang === 'zh' ? '工程常见问题 (FAQ)' : 'Technical FAQ'}
          </h2>
          <div className="space-y-2.5">
            {FAQS.map((faq, idx) => {
              const open = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-[var(--hairline)] bg-[var(--surface)]/45 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? -1 : idx)}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-[var(--surface)] transition-colors"
                  >
                    <span className="text-sm font-semibold text-[var(--ink)]">
                      {lang === 'zh' ? faq.qZh : faq.qEn}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[var(--ink-secondary)] shrink-0 transition-transform duration-200 ${
                        open ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {open && (
                    <div className="px-5 pb-4 text-[13px] leading-relaxed text-[var(--ink-secondary)]">
                      {lang === 'zh' ? faq.aZh : faq.aEn}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default LiquidGlassPage;
