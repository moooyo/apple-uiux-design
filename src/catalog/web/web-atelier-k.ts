import type { ComponentItem } from '../../engine/types';

export const WEB_ATELIER_K: ComponentItem[] = [
  {
    slug: 'web-atelier-k',
    section: 'web',
    group: 'web-flagship',
    titleZh: 'Atelier · 空间器物旗舰官网',
    titleEn: 'Atelier · Spatial Objects Flagship',
    summaryZh: 'Apple × Flos 画廊极简风格旗舰整页，内置实时可调光乳白玻璃台灯、色温反射光墙、熄灯全站暗夜切换及三款雕塑感生活器物画廊。',
    summaryEn: 'Apple × Flos gallery minimalism flagship page featuring a live dimming frosted opal lamp, dynamic Kelvin bounce light, full-page Off night mode flip, and a 3-object sculptural collection.',
    tags: ['旗舰官网', '极简画廊', '光影交互', '暗夜切换'],
    isNew: true,
    dateAdded: '2026-12-17',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '色温光晕', labelEn: 'Glow Tint', type: 'color', defaultValue: '#eac191' },
      { key: 'brightness', labelZh: '初始亮度', labelEn: 'Initial Brightness', type: 'range', defaultValue: 90, min: 0, max: 100, step: 1, unit: '%' },
    ],
    designNotes: {
      intentZh: '以极简暖白纸感画廊舞台与真实物理亮度/色温联动，展现空间照明器物的克制美学。',
      intentEn: 'Showcases architectural lighting craft on a warm alabaster gallery stage with live Kelvin and luminance physics.',
      useCasesZh: ['工业设计品牌旗舰官网', '智能照明与家居产品发布页'],
      useCasesEn: ['Industrial design flagship website', 'Smart lighting & object launch page'],
      engineeringZh: ['零外部依赖纯单页 HTML/CSS/Canvas 渲染', '熄灯/零亮度平滑触发全页深色夜间模式'],
      engineeringEn: ['Zero-dependency standalone HTML/CSS/Canvas studio renders', 'Seamless full-page dark mode flip at Off or 0% brightness'],
    },
    html: `
<div class="at-page" id="atPage">
  <header class="at-header">
    <a class="at-brand" href="#lamp">atelier.</a>
    <nav class="at-nav" aria-label="Primary">
      <a href="#lamp">Lamp 01</a>
      <a href="#objects">Objects</a>
    </nav>
    <button type="button" class="at-bag" id="atBagBtn" aria-live="polite">Bag (&nbsp;<span id="atBagCount">0</span>&nbsp;)</button>
  </header>

  <main>
    <section class="at-hero" id="lamp">
      <div class="at-hero-copy">
        <h1 class="at-title">Quiet Light.</h1>
        <p class="at-sub">Opal glass, milled aluminum.</p>
        <div class="at-rule" aria-hidden="true"></div>

        <div class="at-controls">
          <div class="at-seg" role="group" aria-label="Color temperature">
            <button type="button" class="at-seg-btn" data-mode="warm" aria-pressed="false">Warm</button>
            <button type="button" class="at-seg-btn is-active" data-mode="natural" aria-pressed="true">Natural</button>
            <button type="button" class="at-seg-btn" data-mode="cool" aria-pressed="false">Cool</button>
            <button type="button" class="at-seg-btn" data-mode="off" aria-pressed="false">Off</button>
          </div>

          <div class="at-slider-row">
            <div
              class="at-slider"
              id="atSlider"
              role="slider"
              tabindex="0"
              aria-label="Brightness"
              aria-valuemin="0"
              aria-valuemax="100"
              aria-valuenow="90"
            >
              <div class="at-slider-fill" id="atSliderFill">
                <svg class="at-sun" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <circle cx="10" cy="10" r="3.1" stroke="currentColor" stroke-width="1.45" />
                  <path d="M10 2.6v1.8M10 15.6v1.8M2.6 10h1.8M15.6 10h1.8M4.77 4.77l1.28 1.28M13.95 13.95l1.28 1.28M15.23 4.77l-1.28 1.28M6.05 13.95l-1.28 1.28" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
                </svg>
                <span class="at-slider-thumb" aria-hidden="true"></span>
              </div>
            </div>
            <span class="at-readout tabular" id="atReadout">90%</span>
          </div>
        </div>

        <div class="at-cta-row">
          <button type="button" class="at-cta" id="atHeroAdd">Add to Bag</button>
          <span class="at-price tabular">$640</span>
        </div>
      </div>

      <div class="at-stage-wrap">
        <div class="at-stage" id="atLampStage">
          <div class="at-halo" id="atHalo" aria-hidden="true"></div>
          <div class="at-halo-core" id="atHaloCore" aria-hidden="true"></div>
          <canvas class="at-lamp-canvas" id="atLampCanvas" aria-label="Lamp 01 frosted opal glass and milled aluminum table lamp"></canvas>
          <span class="at-kelvin tabular" id="atKelvin">3600K</span>
        </div>
      </div>
    </section>

    <section class="at-objects" id="objects">
      <h2 class="at-section-title">Objects</h2>
      <div class="at-grid">
        <article class="at-card">
          <div class="at-card-media">
            <canvas class="at-obj-canvas" data-object="carafe" aria-label="Carafe 02 matte pale ceramic pitcher"></canvas>
          </div>
          <div class="at-card-meta">
            <span class="at-card-name">Carafe 02</span>
            <div class="at-card-right">
              <span class="at-card-price tabular">$180</span>
              <button type="button" class="at-plus" data-item="Carafe 02" aria-label="Add Carafe 02 to Bag">+</button>
            </div>
          </div>
        </article>

        <article class="at-card">
          <div class="at-card-media">
            <canvas class="at-obj-canvas" data-object="clock" aria-label="Clock 03 milled aluminum square analog desk clock"></canvas>
          </div>
          <div class="at-card-meta">
            <span class="at-card-name">Clock 03</span>
            <div class="at-card-right">
              <span class="at-card-price tabular">$320</span>
              <button type="button" class="at-plus" data-item="Clock 03" aria-label="Add Clock 03 to Bag">+</button>
            </div>
          </div>
        </article>

        <article class="at-card">
          <div class="at-card-media">
            <canvas class="at-obj-canvas" data-object="stool" aria-label="Stool 04 bent light oak seat on brushed steel legs"></canvas>
          </div>
          <div class="at-card-meta">
            <span class="at-card-name">Stool 04</span>
            <div class="at-card-right">
              <span class="at-card-price tabular">$490</span>
              <button type="button" class="at-plus" data-item="Stool 04" aria-label="Add Stool 04 to Bag">+</button>
            </div>
          </div>
        </article>
      </div>
    </section>
  </main>

  <footer class="at-footer">
    <span>atelier.</span>
    <span>Zurich &middot; Tokyo</span>
  </footer>
</div>
`,
    css: `
:root {
  --at-bg: #f6f5f2;
  --at-ink: #111111;
  --at-muted: #6f6e6a;
  --at-track: #e7e5de;
  --at-line: rgba(17, 17, 17, 0.085);
  --at-stage-top: #f2f0ea;
  --at-stage-bot: #eceae3;
  --at-stage-border: rgba(17, 17, 17, 0.09);
  --at-card-bg: #f6f5f2;
  --at-seg-active-bg: #ffffff;
  --at-seg-active-ink: #111111;
  --at-seg-active-shadow: 0 1px 3px rgba(17, 17, 17, 0.08), 0 0 0 0.5px rgba(17, 17, 17, 0.04);
  --at-slider-fill: #111111;
  --at-slider-icon: #f6f5f2;
  --at-slider-thumb: rgba(246, 245, 242, 0.76);
  --at-cta-bg: #111111;
  --at-cta-ink: #f6f5f2;
  --at-plus-active-bg: #111111;
  --at-plus-active-ink: #f6f5f2;
  --at-ease: cubic-bezier(0.22, 1, 0.36, 1);
  --at-theme-dur: 0.52s;
}

html.at-dark,
body.at-dark {
  --at-bg: #111214;
  --at-ink: #f2f2ef;
  --at-muted: #8b8c8f;
  --at-track: #232428;
  --at-line: rgba(255, 255, 255, 0.09);
  --at-stage-top: #1a1b1f;
  --at-stage-bot: #16171a;
  --at-stage-border: rgba(255, 255, 255, 0.085);
  --at-card-bg: #191a1e;
  --at-seg-active-bg: #141518;
  --at-seg-active-ink: #f2f2ef;
  --at-seg-active-shadow: 0 1px 4px rgba(0, 0, 0, 0.4), inset 0 0 0 0.5px rgba(255, 255, 255, 0.08);
  --at-slider-fill: #64666c;
  --at-slider-icon: #151618;
  --at-slider-thumb: rgba(21, 22, 24, 0.52);
  --at-cta-bg: #f5f5f2;
  --at-cta-ink: #111111;
  --at-plus-active-bg: #f5f5f2;
  --at-plus-active-ink: #111111;
}

html {
  scroll-behavior: smooth;
  background: var(--at-bg);
  transition: background-color var(--at-theme-dur) var(--at-ease);
}

body {
  background: var(--at-bg) !important;
  color: var(--at-ink) !important;
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", Inter, "Helvetica Neue", system-ui, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  transition: background-color var(--at-theme-dur) var(--at-ease), color var(--at-theme-dur) var(--at-ease);
}

.at-page {
  width: 100%;
  min-height: 100vh;
  background: var(--at-bg);
  color: var(--at-ink);
  transition: background-color var(--at-theme-dur) var(--at-ease), color var(--at-theme-dur) var(--at-ease);
}

/* Header */
.at-header {
  width: 92vw;
  max-width: 1178px;
  height: 76px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
}

.at-brand {
  justify-self: start;
  font-size: 20px;
  font-weight: 640;
  letter-spacing: -0.04em;
  color: var(--at-ink);
  text-decoration: none;
  transition: color var(--at-theme-dur) var(--at-ease), opacity 0.2s ease;
}

.at-brand:hover {
  opacity: 0.72;
}

.at-nav {
  display: flex;
  align-items: center;
  gap: 32px;
}

.at-nav a {
  font-size: 14px;
  font-weight: 450;
  letter-spacing: -0.01em;
  color: var(--at-muted);
  text-decoration: none;
  transition: color 0.22s ease;
}

.at-nav a:hover {
  color: var(--at-ink);
}

.at-bag {
  justify-self: end;
  height: 36px;
  padding: 0 16px;
  border: 0;
  border-radius: 999px;
  background: var(--at-track);
  color: var(--at-ink);
  font-family: inherit;
  font-size: 13.5px;
  font-weight: 500;
  letter-spacing: -0.01em;
  font-variant-numeric: tabular-nums;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  white-space: nowrap;
  transition: background-color var(--at-theme-dur) var(--at-ease), color var(--at-theme-dur) var(--at-ease), transform 0.26s var(--at-ease);
}

.at-bag:hover {
  filter: brightness(0.96);
}

.at-bag.is-bump {
  transform: scale(1.06);
}

/* Section 1 — Hero */
.at-hero {
  width: 92vw;
  max-width: 1178px;
  min-height: 724px;
  margin: 0 auto;
  padding: 50px 0 74px;
  display: grid;
  grid-template-columns: minmax(348px, 430px) minmax(0, 1fr);
  column-gap: 96px;
  align-items: center;
}

.at-hero-copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding-bottom: 22px;
}

.at-title {
  margin: 0;
  font-size: clamp(44px, 5.4vw, 69.12px);
  font-weight: 560;
  line-height: 0.96;
  letter-spacing: -0.045em;
  color: var(--at-ink);
  transition: color var(--at-theme-dur) var(--at-ease);
}

.at-sub {
  margin: 20px 0 0;
  font-size: 15.5px;
  font-weight: 430;
  line-height: 1.45;
  letter-spacing: -0.008em;
  color: var(--at-muted);
  transition: color var(--at-theme-dur) var(--at-ease);
}

.at-rule {
  width: 368px;
  max-width: 100%;
  height: 1px;
  margin: 34px 0 24px;
  background: var(--at-line);
  transition: background-color var(--at-theme-dur) var(--at-ease);
}

.at-controls {
  width: 368px;
  max-width: 100%;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

/* 4-way Segmented Pill */
.at-seg {
  width: 100%;
  height: 40px;
  padding: 4px;
  border-radius: 999px;
  background: var(--at-track);
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 4px;
  transition: background-color var(--at-theme-dur) var(--at-ease);
}

.at-seg-btn {
  height: 32px;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: var(--at-muted);
  font-family: inherit;
  font-size: 12.5px;
  font-weight: 510;
  letter-spacing: -0.008em;
  cursor: pointer;
  transition: background-color 0.28s var(--at-ease), color 0.28s var(--at-ease), box-shadow 0.28s var(--at-ease);
}

.at-seg-btn:hover {
  color: var(--at-ink);
}

.at-seg-btn.is-active {
  background: var(--at-seg-active-bg);
  color: var(--at-seg-active-ink);
  box-shadow: var(--at-seg-active-shadow);
}

/* Control Center Brightness Slider */
.at-slider-row {
  display: flex;
  align-items: center;
  gap: 20px;
}

.at-slider {
  position: relative;
  width: 308px;
  max-width: calc(100% - 56px);
  height: 38px;
  border-radius: 999px;
  background: var(--at-track);
  overflow: hidden;
  cursor: ew-resize;
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
  outline: none;
  transition: background-color var(--at-theme-dur) var(--at-ease);
}

.at-slider:focus-visible {
  box-shadow: 0 0 0 2px var(--at-bg), 0 0 0 4px var(--at-ink);
}

.at-slider-fill {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 90%;
  min-width: 38px;
  border-radius: 999px;
  background: var(--at-slider-fill);
  color: var(--at-slider-icon);
  transition: background-color var(--at-theme-dur) var(--at-ease), color var(--at-theme-dur) var(--at-ease), width 0.24s var(--at-ease);
}

.at-slider.is-dragging .at-slider-fill {
  transition: background-color var(--at-theme-dur) var(--at-ease), color var(--at-theme-dur) var(--at-ease);
}

.at-sun {
  position: absolute;
  left: 11px;
  top: 50%;
  width: 16px;
  height: 16px;
  transform: translateY(-50%);
  pointer-events: none;
}

.at-slider-thumb {
  position: absolute;
  right: 11px;
  top: 50%;
  width: 2.5px;
  height: 13px;
  border-radius: 2px;
  transform: translateY(-50%);
  background: var(--at-slider-thumb);
  pointer-events: none;
  transition: background-color var(--at-theme-dur) var(--at-ease), right 0.2s ease, opacity 0.2s ease;
}

.at-slider.is-zero .at-slider-thumb {
  right: 7px;
  height: 11px;
  opacity: 0.55;
}

.at-readout {
  min-width: 42px;
  font-size: 14.5px;
  font-weight: 620;
  letter-spacing: -0.015em;
  color: var(--at-ink);
  transition: color var(--at-theme-dur) var(--at-ease);
}

/* CTA Row */
.at-cta-row {
  margin-top: 30px;
  display: flex;
  align-items: center;
  gap: 20px;
}

.at-cta {
  width: 126px;
  height: 48px;
  border: 0;
  border-radius: 999px;
  background: var(--at-cta-bg);
  color: var(--at-cta-ink);
  font-family: inherit;
  font-size: 14.5px;
  font-weight: 560;
  letter-spacing: -0.01em;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: background-color var(--at-theme-dur) var(--at-ease), color var(--at-theme-dur) var(--at-ease), transform 0.22s var(--at-ease), opacity 0.2s ease;
}

.at-cta:hover {
  opacity: 0.88;
}

.at-cta:active {
  transform: scale(0.97);
}

.at-price {
  font-size: 16.5px;
  font-weight: 430;
  letter-spacing: -0.01em;
  color: var(--at-muted);
  transition: color var(--at-theme-dur) var(--at-ease);
}

/* Right Studio Stage */
.at-stage-wrap {
  width: 100%;
  display: flex;
  justify-content: flex-end;
}

.at-stage {
  position: relative;
  width: 100%;
  max-width: 652px;
  height: 592px;
  border-radius: 24px;
  border: 1px solid var(--at-stage-border);
  background: linear-gradient(180deg, var(--at-stage-top) 0%, var(--at-stage-bot) 100%);
  overflow: hidden;
  transition: background var(--at-theme-dur) var(--at-ease), border-color var(--at-theme-dur) var(--at-ease);
}

.at-halo {
  position: absolute;
  left: 50%;
  top: 38%;
  width: 560px;
  height: 500px;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  background: radial-gradient(circle, rgba(234, 193, 145, 0.56) 0%, rgba(234, 193, 145, 0.24) 38%, rgba(234, 193, 145, 0) 72%);
  filter: blur(44px);
  pointer-events: none;
  opacity: 0.88;
  transition: opacity 0.45s var(--at-ease);
}

.at-halo-core {
  position: absolute;
  left: 50%;
  top: 35%;
  width: 320px;
  height: 270px;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 244, 222, 0.68) 0%, rgba(234, 193, 145, 0.28) 52%, rgba(234, 193, 145, 0) 78%);
  filter: blur(34px);
  pointer-events: none;
  opacity: 0.86;
  transition: opacity 0.45s var(--at-ease);
}

.at-lamp-canvas {
  position: relative;
  z-index: 2;
  width: 100%;
  height: 100%;
  display: block;
}

.at-kelvin {
  position: absolute;
  right: 22px;
  bottom: 18px;
  z-index: 3;
  font-size: 13px;
  font-weight: 470;
  letter-spacing: 0.01em;
  color: var(--at-muted);
  pointer-events: none;
  transition: color var(--at-theme-dur) var(--at-ease);
}

/* Section 2 — Collection */
.at-objects {
  width: 92vw;
  max-width: 1178px;
  margin: 0 auto;
  padding: 58px 0 80px;
  border-top: 1px solid var(--at-line);
  transition: border-color var(--at-theme-dur) var(--at-ease);
}

.at-section-title {
  margin: 0 0 34px;
  font-size: 38px;
  font-weight: 560;
  line-height: 1.15;
  letter-spacing: -0.035em;
  color: var(--at-ink);
  transition: color var(--at-theme-dur) var(--at-ease);
}

.at-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 28px;
}

.at-card {
  display: flex;
  flex-direction: column;
}

.at-card-media {
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 3;
  border-radius: 20px;
  border: 1px solid var(--at-line);
  background: var(--at-card-bg);
  overflow: hidden;
  transition: border-color var(--at-theme-dur) var(--at-ease), background-color var(--at-theme-dur) var(--at-ease);
}

.at-obj-canvas {
  width: 100%;
  height: 100%;
  display: block;
  transform: scale(1);
  transition: transform 0.65s var(--at-ease), filter var(--at-theme-dur) var(--at-ease);
}

.at-card:hover .at-obj-canvas {
  transform: scale(1.035);
}

html.at-dark .at-obj-canvas {
  filter: brightness(0.76) contrast(1.04);
}

.at-card-meta {
  margin-top: 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.at-card-name {
  font-size: 15.5px;
  font-weight: 580;
  letter-spacing: -0.015em;
  color: var(--at-ink);
  transition: color var(--at-theme-dur) var(--at-ease);
}

.at-card-right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.at-card-price {
  font-size: 14.5px;
  font-weight: 430;
  color: var(--at-muted);
  transition: color var(--at-theme-dur) var(--at-ease);
}

.at-plus {
  width: 30px;
  height: 30px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: var(--at-track);
  color: var(--at-ink);
  font-family: inherit;
  font-size: 17px;
  font-weight: 420;
  line-height: 1;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.25s var(--at-ease), color 0.25s var(--at-ease), transform 0.2s var(--at-ease);
}

.at-plus:hover {
  transform: scale(1.07);
}

.at-plus:active {
  transform: scale(0.93);
}

.at-plus.is-added {
  background: var(--at-plus-active-bg);
  color: var(--at-plus-active-ink);
  font-size: 13.5px;
  font-weight: 600;
}

/* Footer */
.at-footer {
  width: 92vw;
  max-width: 1178px;
  margin: 0 auto;
  padding: 28px 0 44px;
  border-top: 1px solid var(--at-line);
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 13.5px;
  font-weight: 430;
  letter-spacing: -0.005em;
  color: var(--at-muted);
  transition: border-color var(--at-theme-dur) var(--at-ease), color var(--at-theme-dur) var(--at-ease);
}

/* Responsive <= 960px */
@media (max-width: 960px) {
  .at-hero {
    column-gap: 48px;
    grid-template-columns: minmax(310px, 390px) minmax(0, 1fr);
  }
  .at-stage {
    height: 510px;
  }
}

/* Responsive <= 720px (matches 640x400 flagship cover framing) */
@media (max-width: 720px) {
  .at-header {
    grid-template-columns: 1fr auto;
  }
  .at-nav {
    display: none;
  }
  .at-hero {
    min-height: auto;
    padding: 12px 0 56px;
    grid-template-columns: 1fr;
    row-gap: 38px;
  }
  .at-stage-wrap {
    order: -1;
    justify-content: center;
  }
  .at-stage {
    max-width: none;
    height: 436px;
    border-radius: 22px;
  }
  .at-hero-copy {
    padding-bottom: 0;
  }
  .at-title {
    font-size: 46px;
  }
  .at-rule {
    width: 100%;
    margin: 26px 0 22px;
  }
  .at-controls {
    width: 100%;
  }
  .at-slider {
    flex: 1;
    width: auto;
    max-width: none;
  }
  .at-objects {
    padding: 48px 0 64px;
  }
  .at-section-title {
    font-size: 30px;
    margin-bottom: 24px;
  }
  .at-grid {
    grid-template-columns: 1fr;
    gap: 28px;
  }
}
`,
    js: `
(function initAtelier() {
  const rootEl = document.documentElement;
  const bodyEl = document.body;
  const bagBtn = document.getElementById('atBagBtn');
  const bagCountEl = document.getElementById('atBagCount');
  const segBtns = Array.from(document.querySelectorAll('.at-seg-btn'));
  const sliderEl = document.getElementById('atSlider');
  const sliderFillEl = document.getElementById('atSliderFill');
  const readoutEl = document.getElementById('atReadout');
  const heroAddBtn = document.getElementById('atHeroAdd');
  const haloEl = document.getElementById('atHalo');
  const haloCoreEl = document.getElementById('atHaloCore');
  const kelvinEl = document.getElementById('atKelvin');
  const lampCanvas = document.getElementById('atLampCanvas');
  const objCanvases = Array.from(document.querySelectorAll('.at-obj-canvas'));
  const plusBtns = Array.from(document.querySelectorAll('.at-plus'));

  function hexToRgb(hex) {
    const clean = String(hex || '#eac191').replace('#', '').trim();
    if (clean.length === 3) {
      return {
        r: parseInt(clean[0] + clean[0], 16) || 234,
        g: parseInt(clean[1] + clean[1], 16) || 193,
        b: parseInt(clean[2] + clean[2], 16) || 145,
      };
    }
    const num = parseInt(clean.slice(0, 6), 16);
    if (Number.isNaN(num)) return { r: 234, g: 193, b: 145 };
    return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
  }

  function mix(a, b, t) {
    return a + (b - a) * t;
  }

  function mixRgb(c1, c2, t) {
    return {
      r: Math.round(mix(c1.r, c2.r, t)),
      g: Math.round(mix(c1.g, c2.g, t)),
      b: Math.round(mix(c1.b, c2.b, t)),
    };
  }

  function rgba(c, a) {
    return 'rgba(' + c.r + ',' + c.g + ',' + c.b + ',' + a.toFixed(3) + ')';
  }

  const PRESETS = {
    warm:    { label: '2700K', defaultBrightness: 84, hex: '#ffb05c', domeCore: { r: 255, g: 253, b: 242 }, domeMid: { r: 255, g: 241, b: 204 }, domeEdge: { r: 255, g: 218, b: 154 } },
    natural: { label: '3600K', defaultBrightness: 90, hex: '#eac191', domeCore: { r: 255, g: 255, b: 250 }, domeMid: { r: 255, g: 250, b: 230 }, domeEdge: { r: 255, g: 237, b: 196 } },
    cool:    { label: '5200K', defaultBrightness: 94, hex: '#c6deee', domeCore: { r: 255, g: 255, b: 252 }, domeMid: { r: 255, g: 251, b: 236 }, domeEdge: { r: 255, g: 240, b: 208 } },
    off:     { label: 'Off',   defaultBrightness: 0,  hex: '#eac191', domeCore: { r: 156, g: 151, b: 142 }, domeMid: { r: 140, g: 135, b: 126 }, domeEdge: { r: 118, g: 113, b: 104 } },
  };

  let customAccent = (FORMA && FORMA.params && typeof FORMA.params.accent === 'string') ? FORMA.params.accent : '#eac191';
  let initialBright = (FORMA && FORMA.params && typeof FORMA.params.brightness === 'number') ? Math.max(0, Math.min(100, Math.round(FORMA.params.brightness))) : 90;

  const state = {
    mode: initialBright === 0 ? 'off' : 'natural',
    lastLitMode: 'natural',
    brightness: initialBright,
    bagCount: 0,
    dragging: false,
    curBright: initialBright / 100,
    curTint: hexToRgb(customAccent),
    curDomeCore: { ...PRESETS.natural.domeCore },
    curDomeMid: { ...PRESETS.natural.domeMid },
    curDomeEdge: { ...PRESETS.natural.domeEdge },
    rafId: 0,
  };

  // Pre-generate ultra-fine vertical brushed-aluminum satin micro-fluting
  const verticalGrain = [];
  for (let i = 0; i < 160; i++) {
    const s = Math.sin(i * 19.317) * 43758.5453;
    const f = s - Math.floor(s);
    const s2 = Math.sin((i + 41) * 71.133) * 19341.123;
    const f2 = s2 - Math.floor(s2);
    verticalGrain.push({
      xNorm: i / 160,
      alpha: 0.007 + f * 0.018,
      light: f2 > 0.5,
      thick: 0.55 + f * 0.65,
    });
  }

  function getActiveTintRgb() {
    if (state.mode === 'natural') return hexToRgb(customAccent);
    if (state.mode === 'warm') return hexToRgb(PRESETS.warm.hex);
    if (state.mode === 'cool') return hexToRgb(PRESETS.cool.hex);
    return hexToRgb(customAccent);
  }

  function getTargetPalette() {
    const litKey = state.mode === 'off' ? state.lastLitMode : state.mode;
    const preset = PRESETS[litKey] || PRESETS.natural;
    const tint = state.mode === 'natural' ? hexToRgb(customAccent) : hexToRgb(preset.hex);
    const isCustomNatural = state.mode === 'natural' && customAccent.toLowerCase() !== '#eac191';
    const domeCore = isCustomNatural ? mixRgb(preset.domeCore, tint, 0.14) : preset.domeCore;
    const domeMid = isCustomNatural ? mixRgb(preset.domeMid, tint, 0.28) : preset.domeMid;
    const domeEdge = isCustomNatural ? mixRgb(preset.domeEdge, tint, 0.44) : preset.domeEdge;
    return { tint, domeCore, domeMid, domeEdge };
  }

  // =========================================================================
  // Lamp 01 Photorealistic HiDPI Canvas 2D Studio Renderer
  // =========================================================================
  function renderLamp() {
    if (!lampCanvas) return;
    const rect = lampCanvas.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    const w = Math.round(rect.width * dpr);
    const h = Math.round(rect.height * dpr);
    if (lampCanvas.width !== w || lampCanvas.height !== h) {
      lampCanvas.width = w;
      lampCanvas.height = h;
    }

    const ctx = lampCanvas.getContext('2d');
    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, rect.width, rect.height);

    const W = rect.width;
    const H = rect.height;
    const b = state.curBright;
    const tint = state.curTint;
    const cx = W * 0.5;

    // Unified clean architectural proportion across both 1280x800 and 640x400
    const s = Math.min(W / 650, H / 592);
    const topY = H * 0.148;

    const domeW = 262 * s;
    const domeH = 166 * s;
    const cylW = 136 * s;
    const cylH = 248 * s;
    const cylTop = topY + domeH - 4 * s;
    const cylBot = cylTop + cylH;

    // 1. Subtle inner studio bounce halo right behind opal dome
    if (b > 0.01) {
      const glowR = domeW * 1.44;
      const gGrad = ctx.createRadialGradient(cx, topY + domeH * 0.5, domeW * 0.12, cx, topY + domeH * 0.5, glowR);
      gGrad.addColorStop(0, rgba(tint, 0.22 * b));
      gGrad.addColorStop(0.45, rgba(tint, 0.09 * b));
      gGrad.addColorStop(1, rgba(tint, 0));
      ctx.fillStyle = gGrad;
      ctx.fillRect(0, 0, W, H);
    }

    // 2. Soft elliptical ambient occlusion floor shadow beneath cylinder
    const shadowY = cylBot + 15 * s;
    const shadowRx = cylW * 0.72;
    const shadowRy = 11.5 * s;
    const shadowAlpha = mix(0.62, 0.18, b);
    ctx.save();
    ctx.translate(cx, shadowY);
    ctx.scale(1, shadowRy / shadowRx);
    const shGrad = ctx.createRadialGradient(0, 0, shadowRx * 0.08, 0, 0, shadowRx);
    shGrad.addColorStop(0, 'rgba(10, 10, 12, ' + shadowAlpha.toFixed(3) + ')');
    shGrad.addColorStop(0.55, 'rgba(14, 14, 16, ' + (shadowAlpha * 0.45).toFixed(3) + ')');
    shGrad.addColorStop(1, 'rgba(14, 14, 16, 0)');
    ctx.fillStyle = shGrad;
    ctx.beginPath();
    ctx.arc(0, 0, shadowRx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 3. Milled Vertical-Brushed Aluminum Cylindrical Base
    const cylLeft = cx - cylW * 0.5;
    const cylRight = cx + cylW * 0.5;
    const botCurve = 9 * s;

    function traceCylinder() {
      ctx.beginPath();
      ctx.moveTo(cylLeft, cylTop);
      ctx.lineTo(cylRight, cylTop);
      ctx.lineTo(cylRight, cylBot - botCurve * 0.65);
      ctx.bezierCurveTo(
        cylRight, cylBot + botCurve * 0.45,
        cx + cylW * 0.28, cylBot + botCurve,
        cx, cylBot + botCurve
      );
      ctx.bezierCurveTo(
        cx - cylW * 0.28, cylBot + botCurve,
        cylLeft, cylBot + botCurve * 0.45,
        cylLeft, cylBot - botCurve * 0.65
      );
      ctx.closePath();
    }

    ctx.save();
    traceCylinder();
    ctx.clip();

    // Silky studio cylindrical metallic specular gradient
    const dimFactor = mix(0.62, 1.0, b);
    const mCol = (v) => {
      const c = Math.round(v * dimFactor);
      return 'rgb(' + c + ',' + c + ',' + Math.round(c * 1.005) + ')';
    };
    const metalGrad = ctx.createLinearGradient(cylLeft, cylTop, cylRight, cylTop);
    metalGrad.addColorStop(0.00, mCol(136));
    metalGrad.addColorStop(0.05, mCol(182));
    metalGrad.addColorStop(0.13, mCol(222));
    metalGrad.addColorStop(0.22, mCol(252)); // bright crisp studio softbox highlight
    metalGrad.addColorStop(0.32, mCol(232));
    metalGrad.addColorStop(0.46, mCol(180));
    metalGrad.addColorStop(0.61, mCol(154)); // cool cylindrical shadow core
    metalGrad.addColorStop(0.76, mCol(178)); // secondary gallery fill reflection
    metalGrad.addColorStop(0.89, mCol(182));
    metalGrad.addColorStop(0.96, mCol(142));
    metalGrad.addColorStop(1.00, mCol(114));
    ctx.fillStyle = metalGrad;
    ctx.fillRect(cylLeft - 2, cylTop - 2, cylW + 4, cylH + botCurve + 6);

    // Subtle vertical satin-fluted micro-striations along cylinder axis
    for (let i = 0; i < verticalGrain.length; i++) {
      const g = verticalGrain[i];
      const xx = cylLeft + g.xNorm * cylW;
      ctx.fillStyle = g.light
        ? 'rgba(255,255,255,' + (g.alpha * mix(0.55, 1.0, b)).toFixed(3) + ')'
        : 'rgba(16,18,22,' + (g.alpha * 0.9).toFixed(3) + ')';
      ctx.fillRect(xx, cylTop, g.thick, cylH + botCurve);
    }

    // Gentle vertical grounding gradient on cylinder
    const vShade = ctx.createLinearGradient(cx, cylTop, cx, cylBot + botCurve);
    vShade.addColorStop(0.00, 'rgba(18, 18, 20, 0.24)');
    vShade.addColorStop(0.06, 'rgba(18, 18, 20, 0.04)');
    vShade.addColorStop(0.55, 'rgba(255, 255, 255, 0.03)');
    vShade.addColorStop(0.91, 'rgba(16, 16, 18, 0.12)');
    vShade.addColorStop(1.00, 'rgba(10, 10, 12, 0.36)');
    ctx.fillStyle = vShade;
    ctx.fillRect(cylLeft, cylTop, cylW, cylH + botCurve + 2);

    // Warm/cool Kelvin light bounce spilling from opal underside onto upper aluminum
    if (b > 0.01) {
      const bounceGrad = ctx.createLinearGradient(cx, cylTop, cx, cylTop + cylH * 0.38);
      bounceGrad.addColorStop(0.00, rgba(tint, 0.36 * b));
      bounceGrad.addColorStop(0.32, rgba(tint, 0.13 * b));
      bounceGrad.addColorStop(1.00, rgba(tint, 0));
      ctx.fillStyle = bounceGrad;
      ctx.fillRect(cylLeft, cylTop, cylW, cylH * 0.42);
    }

    // Fine top machined collar lip highlight
    const collarY = cylTop + 4 * s;
    ctx.strokeStyle = 'rgba(255,255,255,' + (0.34 * dimFactor).toFixed(3) + ')';
    ctx.lineWidth = 1.2 * s;
    ctx.beginPath();
    ctx.moveTo(cylLeft + 1, collarY);
    ctx.quadraticCurveTo(cx, collarY + 2.5 * s, cylRight - 1, collarY);
    ctx.stroke();

    // Bottom beveled foot chamfer highlight & dark resting seam
    ctx.strokeStyle = 'rgba(248,248,250,' + (0.45 * dimFactor).toFixed(3) + ')';
    ctx.lineWidth = 1.4 * s;
    ctx.beginPath();
    ctx.moveTo(cylLeft + 2 * s, cylBot - 5 * s);
    ctx.bezierCurveTo(
      cylLeft + cylW * 0.25, cylBot + 2.5 * s,
      cylRight - cylW * 0.25, cylBot + 2.5 * s,
      cylRight - 2 * s, cylBot - 5 * s
    );
    ctx.stroke();

    ctx.strokeStyle = 'rgba(22,22,25,0.58)';
    ctx.lineWidth = 1.8 * s;
    ctx.beginPath();
    ctx.moveTo(cylLeft + 3 * s, cylBot - 1.2 * s);
    ctx.bezierCurveTo(
      cylLeft + cylW * 0.24, cylBot + 7.2 * s,
      cylRight - cylW * 0.24, cylBot + 7.2 * s,
      cylRight - 3 * s, cylBot - 1.2 * s
    );
    ctx.stroke();

    ctx.restore();

    // Delicate crisp contour on cylinder
    ctx.save();
    traceCylinder();
    ctx.strokeStyle = 'rgba(20, 20, 24, 0.14)';
    ctx.lineWidth = 0.8 * s;
    ctx.stroke();
    ctx.restore();

    // Tight recess shadow directly beneath opal glass dome collar
    const neckShadow = ctx.createRadialGradient(cx, cylTop + 1 * s, cylW * 0.18, cx, cylTop + 3 * s, cylW * 0.56);
    neckShadow.addColorStop(0, 'rgba(20, 16, 12, ' + mix(0.48, 0.20, b).toFixed(3) + ')');
    neckShadow.addColorStop(1, 'rgba(20, 16, 12, 0)');
    ctx.fillStyle = neckShadow;
    ctx.fillRect(cylLeft - 4, cylTop - 2, cylW + 8, 14 * s);

    // 4. Sculptural Sleek Frosted Opal Glass Mushroom Dome
    const domeLeft = cx - domeW * 0.5;
    const domeRight = cx + domeW * 0.5;
    const domeBot = topY + domeH;

    function traceDome() {
      ctx.beginPath();
      ctx.moveTo(cx, topY);
      // Right crown -> sleek full shoulder -> crisp tucked bottom cushion
      ctx.bezierCurveTo(
        cx + domeW * 0.36, topY,
        domeRight + domeW * 0.008, topY + domeH * 0.22,
        domeRight, topY + domeH * 0.78
      );
      ctx.bezierCurveTo(
        domeRight - domeW * 0.004, domeBot - domeH * 0.04,
        cx + domeW * 0.42, domeBot - domeH * 0.01,
        cx + cylW * 0.52, domeBot
      );
      ctx.quadraticCurveTo(cx, domeBot + 3.5 * s, cx - cylW * 0.52, domeBot);
      ctx.bezierCurveTo(
        cx - domeW * 0.42, domeBot - domeH * 0.01,
        domeLeft + domeW * 0.004, domeBot - domeH * 0.04,
        domeLeft, topY + domeH * 0.78
      );
      ctx.bezierCurveTo(
        domeLeft - domeW * 0.008, topY + domeH * 0.22,
        cx - domeW * 0.36, topY,
        cx, topY
      );
      ctx.closePath();
    }

    // Soft radiant exterior bloom around opal dome when lit
    if (b > 0.02) {
      ctx.save();
      ctx.shadowColor = rgba(tint, 0.56 * b);
      ctx.shadowBlur = 40 * s;
      traceDome();
      ctx.fillStyle = rgba(tint, 0.16 * b);
      ctx.fill();
      ctx.restore();
    }

    ctx.save();
    traceDome();
    ctx.clip();

    const offCore = PRESETS.off.domeCore;
    const offMid = PRESETS.off.domeMid;
    const offEdge = PRESETS.off.domeEdge;
    const coreC = mixRgb(offCore, state.curDomeCore, Math.pow(b, 0.58));
    const midC = mixRgb(offMid, state.curDomeMid, Math.pow(b, 0.62));
    const edgeC = mixRgb(offEdge, state.curDomeEdge, Math.pow(b, 0.66));

    // Luminous upper-left-biased opal subsurface radial gradient
    const domeGrad = ctx.createRadialGradient(
      cx - domeW * 0.14, topY + domeH * 0.28, domeW * 0.04,
      cx + domeW * 0.05, topY + domeH * 0.56, domeW * 0.68
    );
    domeGrad.addColorStop(0.00, 'rgb(' + coreC.r + ',' + coreC.g + ',' + coreC.b + ')');
    domeGrad.addColorStop(0.52, 'rgb(' + midC.r + ',' + midC.g + ',' + midC.b + ')');
    domeGrad.addColorStop(1.00, 'rgb(' + edgeC.r + ',' + edgeC.g + ',' + edgeC.b + ')');
    ctx.fillStyle = domeGrad;
    ctx.fillRect(domeLeft - 10, topY - 10, domeW + 20, domeH + 20);

    // Internal warm filament glow rising through frosted glass
    if (b > 0.01) {
      const innerBulb = ctx.createRadialGradient(
        cx, topY + domeH * 0.62, domeW * 0.03,
        cx, topY + domeH * 0.62, domeW * 0.54
      );
      innerBulb.addColorStop(0.0, 'rgba(255, 254, 248, ' + (0.58 * b).toFixed(3) + ')');
      innerBulb.addColorStop(0.48, rgba(tint, 0.22 * b));
      innerBulb.addColorStop(1.0, rgba(tint, 0));
      ctx.fillStyle = innerBulb;
      ctx.fillRect(domeLeft - 5, topY - 5, domeW + 10, domeH + 10);
    }

    // Soft studio volumetric shading across matte frosted glass (clean self-lit warmth when on)
    const sideShade = ctx.createLinearGradient(domeLeft, topY + domeH * 0.12, domeRight, domeBot);
    sideShade.addColorStop(0.00, 'rgba(255, 255, 255, ' + mix(0.10, 0.42, b).toFixed(3) + ')');
    sideShade.addColorStop(0.45, 'rgba(255, 255, 255, 0)');
    sideShade.addColorStop(0.86, 'rgba(130, 110, 84, ' + mix(0.16, 0.015, b).toFixed(3) + ')');
    sideShade.addColorStop(1.00, 'rgba(92, 76, 56, ' + mix(0.24, 0.025, b).toFixed(3) + ')');
    ctx.fillStyle = sideShade;
    ctx.fillRect(domeLeft - 4, topY - 4, domeW + 8, domeH + 8);

    // Delicate underside thickness roll-off (subsurface warm when lit, stone shadow when off)
    const underGrad = ctx.createLinearGradient(cx, domeBot - 24 * s, cx, domeBot + 4 * s);
    underGrad.addColorStop(0, 'rgba(110, 94, 72, 0)');
    underGrad.addColorStop(1, b > 0.05
      ? 'rgba(220, 178, 112, ' + (0.14 * b).toFixed(3) + ')'
      : 'rgba(90, 80, 66, 0.22)');
    ctx.fillStyle = underGrad;
    ctx.fillRect(domeLeft - 4, domeBot - 26 * s, domeW + 8, 34 * s);

    // Pure luminous crown highlight on upper-left of opal dome
    const crownSpec = ctx.createRadialGradient(
      cx - domeW * 0.12, topY + domeH * 0.18, 2 * s,
      cx - domeW * 0.12, topY + domeH * 0.18, domeW * 0.42
    );
    crownSpec.addColorStop(0, 'rgba(255, 255, 254, ' + mix(0.12, 0.68, b).toFixed(3) + ')');
    crownSpec.addColorStop(1, 'rgba(255, 255, 254, 0)');
    ctx.fillStyle = crownSpec;
    ctx.fillRect(domeLeft, topY, domeW, domeH * 0.72);

    ctx.restore();

    // Subtle crisp glass rim
    ctx.save();
    traceDome();
    ctx.strokeStyle = b > 0.05
      ? 'rgba(204, 186, 158, ' + (0.14 * (1 - b * 0.35)).toFixed(3) + ')'
      : 'rgba(255, 255, 255, 0.05)';
    ctx.lineWidth = 0.8 * s;
    ctx.stroke();
    ctx.restore();

    ctx.restore();
  }

  function tickLamp() {
    state.rafId = 0;
    const targetB = state.mode === 'off' ? 0 : state.brightness / 100;
    const pal = getTargetPalette();
    const ease = 0.2;

    state.curBright = mix(state.curBright, targetB, ease);
    state.curTint = mixRgb(state.curTint, pal.tint, ease);
    state.curDomeCore = mixRgb(state.curDomeCore, pal.domeCore, ease);
    state.curDomeMid = mixRgb(state.curDomeMid, pal.domeMid, ease);
    state.curDomeEdge = mixRgb(state.curDomeEdge, pal.domeEdge, ease);

    const diff =
      Math.abs(state.curBright - targetB) +
      Math.abs(state.curTint.r - pal.tint.r) / 255 +
      Math.abs(state.curTint.g - pal.tint.g) / 255 +
      Math.abs(state.curTint.b - pal.tint.b) / 255;

    if (diff < 0.004) {
      state.curBright = targetB;
      state.curTint = pal.tint;
      state.curDomeCore = pal.domeCore;
      state.curDomeMid = pal.domeMid;
      state.curDomeEdge = pal.domeEdge;
      renderLamp();
      return;
    }

    renderLamp();
    state.rafId = requestAnimationFrame(tickLamp);
  }

  function scheduleLamp() {
    if (!state.rafId) {
      state.rafId = requestAnimationFrame(tickLamp);
    }
  }

  // =========================================================================
  // Collection Procedural HiDPI Studio Renders (Bright Gallery Cyclorama)
  // =========================================================================
  function drawStudioBackdrop(ctx, W, H, topCol, botCol) {
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, topCol);
    bg.addColorStop(0.75, topCol);
    bg.addColorStop(1, botCol);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Bright clean softbox center glow (pure Apple gallery feel)
    const softbox = ctx.createRadialGradient(W * 0.5, H * 0.44, W * 0.08, W * 0.5, H * 0.48, W * 0.68);
    softbox.addColorStop(0, 'rgba(255, 255, 254, 0.55)');
    softbox.addColorStop(1, 'rgba(255, 255, 254, 0)');
    ctx.fillStyle = softbox;
    ctx.fillRect(0, 0, W, H);
  }

  function renderCarafe(ctx, W, H) {
    drawStudioBackdrop(ctx, W, H, '#f7f6f3', '#f2f1ec');
    const s = Math.min(W / 374, H / 280) * 1.07;
    const cx = W * 0.465;
    const topY = H * 0.16;
    const botY = H * 0.855;
    const topW = 90 * s;
    const botW = 108 * s;

    // 1. Soft directional gallery shadow to bottom-right
    ctx.save();
    ctx.translate(cx + 38 * s, botY - 3 * s);
    ctx.scale(1, 0.24);
    const dirSh = ctx.createRadialGradient(0, 0, 12 * s, 0, 0, 92 * s);
    dirSh.addColorStop(0, 'rgba(60, 54, 44, 0.18)');
    dirSh.addColorStop(0.55, 'rgba(60, 54, 44, 0.06)');
    dirSh.addColorStop(1, 'rgba(60, 54, 44, 0)');
    ctx.fillStyle = dirSh;
    ctx.beginPath();
    ctx.arc(0, 0, 92 * s, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Tight ceramic base AO shadow
    ctx.save();
    ctx.translate(cx + 2 * s, botY + 3 * s);
    ctx.scale(1, 0.20);
    const aoSh = ctx.createRadialGradient(0, 0, 12 * s, 0, 0, 64 * s);
    aoSh.addColorStop(0, 'rgba(32, 28, 22, 0.32)');
    aoSh.addColorStop(0.62, 'rgba(32, 28, 22, 0.11)');
    aoSh.addColorStop(1, 'rgba(32, 28, 22, 0)');
    ctx.fillStyle = aoSh;
    ctx.beginPath();
    ctx.arc(0, 0, 64 * s, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 2. Sculpted ceramic D-strap handle on right
    const hJoinTopX = cx + topW * 0.44;
    const hJoinTopY = topY + 28 * s;
    const hOuterTopX = hJoinTopX + 27 * s;
    const hOuterTopY = hJoinTopY + 1 * s;
    const hOuterBotX = hOuterTopX + 12 * s;
    const hOuterBotY = topY + 106 * s;
    const hJoinBotX = cx + botW * 0.45;
    const hJoinBotY = topY + 134 * s;

    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    function traceHandlePath(dx, dy) {
      ctx.beginPath();
      ctx.moveTo(hJoinTopX + dx, hJoinTopY + dy);
      ctx.lineTo(hOuterTopX - 6 * s + dx, hOuterTopY + dy);
      ctx.quadraticCurveTo(hOuterTopX + 4 * s + dx, hOuterTopY + 1 * s + dy, hOuterTopX + 5 * s + dx, hOuterTopY + 11 * s + dy);
      ctx.lineTo(hOuterBotX - 1 * s + dx, hOuterBotY - 8 * s + dy);
      ctx.quadraticCurveTo(hOuterBotX + 2 * s + dx, hOuterBotY + 4 * s + dy, hOuterBotX - 8 * s + dx, hOuterBotY + 11 * s + dy);
      ctx.lineTo(hJoinBotX - 2 * s + dx, hJoinBotY + dy);
    }

    traceHandlePath(-2 * s, 2.2 * s);
    ctx.strokeStyle = '#c9c3b6';
    ctx.lineWidth = 12 * s;
    ctx.stroke();

    traceHandlePath(0, 0);
    const hGrad = ctx.createLinearGradient(hJoinTopX, hJoinTopY, hOuterBotX, hJoinBotY);
    hGrad.addColorStop(0, '#dfdace');
    hGrad.addColorStop(0.35, '#ebe7dd');
    hGrad.addColorStop(0.7, '#d9d4c7');
    hGrad.addColorStop(1, '#c8c2b4');
    ctx.strokeStyle = hGrad;
    ctx.lineWidth = 10 * s;
    ctx.stroke();

    traceHandlePath(1.2 * s, -1.6 * s);
    ctx.strokeStyle = 'rgba(255, 254, 250, 0.7)';
    ctx.lineWidth = 2.4 * s;
    ctx.stroke();
    ctx.restore();

    // 3. Tapered matte stoneware pitcher body
    const leftTopX = cx - topW * 0.5;
    const rightTopX = cx + topW * 0.5;
    const leftBotX = cx - botW * 0.5;
    const rightBotX = cx + botW * 0.5;
    const spoutX = leftTopX - 11 * s;
    const spoutY = topY + 6 * s;

    function traceBody() {
      ctx.beginPath();
      ctx.moveTo(spoutX, spoutY);
      ctx.quadraticCurveTo(leftTopX - 2 * s, topY + 15 * s, leftTopX + 2 * s, topY + 26 * s);
      ctx.lineTo(leftBotX, botY - 22 * s);
      ctx.bezierCurveTo(
        leftBotX, botY - 3 * s,
        cx - botW * 0.28, botY + 5 * s,
        cx, botY + 5 * s
      );
      ctx.bezierCurveTo(
        cx + botW * 0.28, botY + 5 * s,
        rightBotX, botY - 3 * s,
        rightBotX, botY - 22 * s
      );
      ctx.lineTo(rightTopX, topY + 6 * s);
      ctx.bezierCurveTo(
        rightTopX, topY - 4 * s,
        leftTopX + 6 * s, topY - 4 * s,
        spoutX, spoutY
      );
      ctx.closePath();
    }

    ctx.save();
    traceBody();
    ctx.clip();

    const bodyGrad = ctx.createLinearGradient(leftBotX - 8 * s, topY, rightBotX + 4 * s, topY);
    bodyGrad.addColorStop(0.00, '#f0eee8');
    bodyGrad.addColorStop(0.18, '#f6f4ee');
    bodyGrad.addColorStop(0.45, '#eae7de');
    bodyGrad.addColorStop(0.75, '#d7d2c6');
    bodyGrad.addColorStop(0.91, '#c8c2b4');
    bodyGrad.addColorStop(1.00, '#d3cdc0');
    ctx.fillStyle = bodyGrad;
    ctx.fillRect(spoutX - 6, topY - 12, botW + 30, botY - topY + 26);

    const vBody = ctx.createLinearGradient(cx, topY, cx, botY + 6 * s);
    vBody.addColorStop(0.0, 'rgba(255, 255, 252, 0.24)');
    vBody.addColorStop(0.68, 'rgba(255, 255, 252, 0)');
    vBody.addColorStop(1.0, 'rgba(95, 86, 72, 0.14)');
    ctx.fillStyle = vBody;
    ctx.fillRect(spoutX - 6, topY - 12, botW + 30, botY - topY + 26);

    // Soft cast shadow from handle onto right pitcher wall
    const hShadow = ctx.createRadialGradient(
      rightTopX - 4 * s, topY + 78 * s, 4 * s,
      rightTopX - 4 * s, topY + 86 * s, 32 * s
    );
    hShadow.addColorStop(0, 'rgba(116, 108, 94, 0.14)');
    hShadow.addColorStop(1, 'rgba(116, 108, 94, 0)');
    ctx.fillStyle = hShadow;
    ctx.fillRect(cx, topY + 20 * s, botW * 0.65, 130 * s);

    const spoutSh = ctx.createLinearGradient(spoutX, spoutY + 2 * s, leftTopX + 18 * s, topY + 22 * s);
    spoutSh.addColorStop(0, 'rgba(148, 140, 126, 0.26)');
    spoutSh.addColorStop(1, 'rgba(148, 140, 126, 0)');
    ctx.fillStyle = spoutSh;
    ctx.fillRect(spoutX - 2, spoutY, 34 * s, 26 * s);
    ctx.restore();

    // 4. Elliptical top rim & hollow ceramic interior
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(spoutX, spoutY);
    ctx.bezierCurveTo(
      leftTopX + 2 * s, topY - 7.5 * s,
      rightTopX - 2 * s, topY - 7.5 * s,
      rightTopX, topY + 5.5 * s
    );
    ctx.bezierCurveTo(
      rightTopX - 2 * s, topY + 17 * s,
      leftTopX + 8 * s, topY + 17 * s,
      spoutX, spoutY
    );
    ctx.closePath();
    ctx.fillStyle = '#f4f2ec';
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(spoutX + 8 * s, spoutY + 0.5 * s);
    ctx.bezierCurveTo(
      leftTopX + 8 * s, topY - 3.8 * s,
      rightTopX - 6 * s, topY - 3.8 * s,
      rightTopX - 4.5 * s, topY + 5.5 * s
    );
    ctx.bezierCurveTo(
      rightTopX - 6 * s, topY + 13.2 * s,
      leftTopX + 12 * s, topY + 13.2 * s,
      spoutX + 8 * s, spoutY + 0.5 * s
    );
    ctx.closePath();
    const inGrad = ctx.createLinearGradient(leftTopX, topY, rightTopX, topY);
    inGrad.addColorStop(0.0, '#bdb7a9');
    inGrad.addColorStop(0.55, '#d8d3c7');
    inGrad.addColorStop(1.0, '#e6e2d7');
    ctx.fillStyle = inGrad;
    ctx.fill();
    ctx.restore();

    ctx.save();
    traceBody();
    ctx.strokeStyle = 'rgba(110, 102, 88, 0.13)';
    ctx.lineWidth = 0.8 * s;
    ctx.stroke();
    ctx.restore();
  }

  function renderClock(ctx, W, H) {
    drawStudioBackdrop(ctx, W, H, '#f7f6f3', '#f2f1ec');
    const s = Math.min(W / 374, H / 280);

    // Bold architectural milled-aluminum square block (upright slight 3/4 view)
    const frontW = 148 * s;
    const frontH = 148 * s;
    const x0 = W * 0.5 - frontW * 0.56;
    const y0 = H * 0.5 - frontH * 0.49;
    const depthX = 22 * s;
    const depthY = -6.5 * s;
    const r = 8.5 * s;
    const skewY = 4.2 * s;

    // 1. Directional gallery shadow to right
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(x0 + 8 * s, y0 + frontH + 2 * s);
    ctx.lineTo(x0 + frontW + 2 * s, y0 + frontH + skewY + 3 * s);
    ctx.lineTo(x0 + frontW + depthX + 54 * s, y0 + frontH + skewY + depthY + 8 * s);
    ctx.lineTo(x0 + frontW + depthX + 26 * s, y0 + frontH + skewY + depthY - 14 * s);
    ctx.closePath();
    const shGrad = ctx.createLinearGradient(x0 + frontW - 8 * s, y0 + frontH, x0 + frontW + depthX + 52 * s, y0 + frontH - 4 * s);
    shGrad.addColorStop(0, 'rgba(32, 32, 34, 0.24)');
    shGrad.addColorStop(0.5, 'rgba(32, 32, 34, 0.09)');
    shGrad.addColorStop(1, 'rgba(32, 32, 34, 0)');
    ctx.fillStyle = shGrad;
    ctx.filter = 'blur(' + Math.max(2, 6 * s).toFixed(1) + 'px)';
    ctx.fill();
    ctx.restore();

    // Tight ground AO strip under bottom edges
    ctx.save();
    ctx.strokeStyle = 'rgba(24, 24, 26, 0.28)';
    ctx.lineWidth = 4.8 * s;
    ctx.lineCap = 'round';
    ctx.filter = 'blur(' + Math.max(1.5, 2.8 * s).toFixed(1) + 'px)';
    ctx.beginPath();
    ctx.moveTo(x0 + 6 * s, y0 + frontH + 1 * s);
    ctx.lineTo(x0 + frontW - 1 * s, y0 + frontH + skewY + 2 * s);
    ctx.lineTo(x0 + frontW + depthX - 2 * s, y0 + frontH + skewY + depthY + 1 * s);
    ctx.stroke();
    ctx.restore();

    const fTL = { x: x0, y: y0 };
    const fTR = { x: x0 + frontW, y: y0 + skewY };
    const fBR = { x: x0 + frontW, y: y0 + frontH + skewY };
    const fBL = { x: x0, y: y0 + frontH };

    const bTL = { x: fTL.x + depthX, y: fTL.y + depthY };
    const bTR = { x: fTR.x + depthX, y: fTR.y + depthY };
    const bBR = { x: fBR.x + depthX, y: fBR.y + depthY };

    // 2. Top extruded aluminum bevel face
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(fTL.x + r * 0.5, fTL.y + 1 * s);
    ctx.lineTo(bTL.x + r * 0.6, bTL.y);
    ctx.lineTo(bTR.x - r * 0.4, bTR.y);
    ctx.lineTo(fTR.x - r * 0.4, fTR.y + 1 * s);
    ctx.closePath();
    const topGrad = ctx.createLinearGradient(fTL.x, bTL.y, bTR.x, fTR.y);
    topGrad.addColorStop(0, '#dfdfdf');
    topGrad.addColorStop(0.65, '#d1d1d2');
    topGrad.addColorStop(1, '#c1c2c4');
    ctx.fillStyle = topGrad;
    ctx.fill();
    ctx.restore();

    // 3. Right extruded solid milled-aluminum side
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(fTR.x - 1 * s, fTR.y + r * 0.5);
    ctx.lineTo(bTR.x - 1 * s, bTR.y + r * 0.5);
    ctx.quadraticCurveTo(bTR.x, bTR.y + r * 0.2, bTR.x, bTR.y + r * 1.1);
    ctx.lineTo(bBR.x, bBR.y - r * 0.8);
    ctx.quadraticCurveTo(bBR.x, bBR.y, bBR.x - 4 * s, bBR.y + 2 * s);
    ctx.lineTo(fBR.x - 2 * s, fBR.y);
    ctx.closePath();
    const sideGrad = ctx.createLinearGradient(fTR.x, fTR.y, bBR.x, bBR.y);
    sideGrad.addColorStop(0, '#aeafb1');
    sideGrad.addColorStop(0.45, '#9d9fa1');
    sideGrad.addColorStop(1, '#85878a');
    ctx.fillStyle = sideGrad;
    ctx.fill();
    ctx.restore();

    // 4. Front CNC-milled rounded aluminum face
    function traceFrontFace() {
      ctx.beginPath();
      ctx.moveTo(fTL.x + r, fTL.y + (skewY * r) / frontW);
      ctx.lineTo(fTR.x - r, fTR.y - (skewY * r) / frontW);
      ctx.quadraticCurveTo(fTR.x, fTR.y, fTR.x, fTR.y + r);
      ctx.lineTo(fBR.x, fBR.y - r);
      ctx.quadraticCurveTo(fBR.x, fBR.y, fBR.x - r, fBR.y - (skewY * r) / frontW);
      ctx.lineTo(fBL.x + r, fBL.y + (skewY * r) / frontW);
      ctx.quadraticCurveTo(fBL.x, fBL.y, fBL.x, fBL.y - r);
      ctx.lineTo(fTL.x, fTL.y + r);
      ctx.quadraticCurveTo(fTL.x, fTL.y, fTL.x + r, fTL.y + (skewY * r) / frontW);
      ctx.closePath();
    }

    ctx.save();
    traceFrontFace();
    const frontGrad = ctx.createLinearGradient(fTL.x, fTL.y, fBR.x, fBR.y);
    frontGrad.addColorStop(0, '#e1e1e2');
    frontGrad.addColorStop(0.5, '#d5d5d7');
    frontGrad.addColorStop(1, '#c3c4c6');
    ctx.fillStyle = frontGrad;
    ctx.fill();

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
    ctx.lineWidth = 1.2 * s;
    ctx.stroke();
    ctx.restore();

    ctx.save();
    traceFrontFace();
    ctx.strokeStyle = 'rgba(30, 32, 36, 0.16)';
    ctx.lineWidth = 0.8 * s;
    ctx.stroke();
    ctx.restore();

    // 5. Deep Recessed Minimalist Matte-Black Dial (pure Braun-like minimalism)
    const dcx = x0 + frontW * 0.49;
    const dcy = y0 + frontH * 0.5 + skewY * 0.5;
    const dialRx = frontW * 0.412;
    const dialRy = frontH * 0.425;

    ctx.save();
    ctx.beginPath();
    ctx.ellipse(dcx, dcy, dialRx + 1.8 * s, dialRy + 1.8 * s, 0, 0, Math.PI * 2);
    const bevelGrad = ctx.createLinearGradient(dcx - dialRx, dcy - dialRy, dcx + dialRx, dcy + dialRy);
    bevelGrad.addColorStop(0, '#6a6c70');
    bevelGrad.addColorStop(0.5, '#a6a8ac');
    bevelGrad.addColorStop(1, '#eff0f2');
    ctx.fillStyle = bevelGrad;
    ctx.fill();

    // Recessed inner cylindrical dial wall
    ctx.beginPath();
    ctx.ellipse(dcx, dcy, dialRx, dialRy, 0, 0, Math.PI * 2);
    const wallGrad = ctx.createLinearGradient(dcx - dialRx, dcy - dialRy, dcx + dialRx, dcy + dialRy);
    wallGrad.addColorStop(0, '#0e0f11');
    wallGrad.addColorStop(0.5, '#1d1e21');
    wallGrad.addColorStop(1, '#3d3f43');
    ctx.fillStyle = wallGrad;
    ctx.fill();

    // Matte charcoal-black inner dial
    const innerCx = dcx + 3.8 * s;
    const innerCy = dcy + 1.4 * s;
    ctx.beginPath();
    ctx.ellipse(innerCx, innerCy, dialRx * 0.915, dialRy * 0.925, 0, 0, Math.PI * 2);
    const dialGrad = ctx.createRadialGradient(
      innerCx + dialRx * 0.2, innerCy + dialRy * 0.16, 4 * s,
      innerCx, innerCy, dialRx * 1.05
    );
    dialGrad.addColorStop(0, '#2c2d30');
    dialGrad.addColorStop(0.75, '#1e1f22');
    dialGrad.addColorStop(1, '#161719');
    ctx.fillStyle = dialGrad;
    ctx.fill();
    ctx.clip();

    const drawHand = (angleDeg, len, tail, width, color, shadow) => {
      const rad = ((angleDeg - 90) * Math.PI) / 180;
      ctx.save();
      if (shadow) {
        ctx.shadowColor = 'rgba(0, 0, 0, 0.48)';
        ctx.shadowBlur = 3.2 * s;
        ctx.shadowOffsetX = 1.5 * s;
        ctx.shadowOffsetY = 2.0 * s;
      }
      ctx.strokeStyle = color;
      ctx.lineWidth = width * s;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(innerCx - Math.cos(rad) * tail * s, innerCy - Math.sin(rad) * tail * s);
      ctx.lineTo(innerCx + Math.cos(rad) * len * s, innerCy + Math.sin(rad) * len * s);
      ctx.stroke();
      ctx.restore();
    };

    // Bold crisp matte white hour & minute hands + signature yellow second hand
    drawHand(306, 31, 4, 3.3, '#f0f0ec', true);
    drawHand(57, 46, 5, 2.7, '#f7f7f3', true);
    drawHand(216, 48, 12, 1.45, '#e5cf62', true);

    // Pale-gold machined center cap
    ctx.beginPath();
    ctx.arc(innerCx, innerCy, 4.2 * s, 0, Math.PI * 2);
    ctx.fillStyle = '#dfd8b2';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(innerCx, innerCy, 1.7 * s, 0, Math.PI * 2);
    ctx.fillStyle = '#6d6953';
    ctx.fill();
    ctx.restore();
  }

  function renderStool(ctx, W, H) {
    drawStudioBackdrop(ctx, W, H, '#f5f4f1', '#eff0eb');
    const s = Math.min(W / 374, H / 280) * 1.15;
    const cx = W * 0.50;
    const seatY = H * 0.34;

    const legs = [
      // Back-right leg
      { tx: cx + 33 * s, ty: seatY + 14 * s, bx: cx + 36 * s, by: H * 0.72, w: 6.8 * s, back: true },
      // Front-left leg
      { tx: cx - 54 * s, ty: seatY + 15 * s, bx: cx - 64 * s, by: H * 0.785, w: 7.4 * s, back: false },
      // Front-right leg
      { tx: cx + 68 * s, ty: seatY + 17 * s, bx: cx + 78 * s, by: H * 0.795, w: 7.4 * s, back: false },
      // Center-front leg (closest)
      { tx: cx - 22 * s, ty: seatY + 25 * s, bx: cx - 26 * s, by: H * 0.865, w: 8.2 * s, back: false },
    ];

    // 1. Clean bright studio floor shadow
    ctx.save();
    ctx.translate(cx - 2 * s, H * 0.78);
    ctx.scale(1, 0.22);
    const broadSh = ctx.createRadialGradient(0, 0, 14 * s, 0, 0, 112 * s);
    broadSh.addColorStop(0, 'rgba(38, 36, 32, 0.11)');
    broadSh.addColorStop(0.65, 'rgba(38, 36, 32, 0.04)');
    broadSh.addColorStop(1, 'rgba(38, 36, 32, 0)');
    ctx.fillStyle = broadSh;
    ctx.beginPath();
    ctx.arc(0, 0, 112 * s, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    for (let i = 0; i < legs.length; i++) {
      const L = legs[i];
      ctx.save();
      const cs = ctx.createLinearGradient(L.bx, L.by, L.bx - 22 * s, L.by - 3 * s);
      cs.addColorStop(0, 'rgba(28, 26, 22, 0.22)');
      cs.addColorStop(1, 'rgba(28, 26, 22, 0)');
      ctx.strokeStyle = cs;
      ctx.lineWidth = 5 * s;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(L.bx, L.by + 1 * s);
      ctx.lineTo(L.bx - 22 * s, L.by - 2 * s);
      ctx.stroke();
      ctx.restore();

      ctx.save();
      ctx.beginPath();
      ctx.ellipse(L.bx, L.by + 1 * s, 5.8 * s, 2.3 * s, 0, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(22, 20, 18, 0.30)';
      ctx.fill();
      ctx.restore();
    }

    // 2. Under-seat brushed steel cross-frame
    ctx.save();
    ctx.strokeStyle = '#a0a2a5';
    ctx.lineWidth = 4.6 * s;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(legs[1].tx + 2 * s, legs[1].ty + 6 * s);
    ctx.lineTo(legs[3].tx, legs[3].ty + 7 * s);
    ctx.lineTo(legs[2].tx - 2 * s, legs[2].ty + 6 * s);
    ctx.stroke();
    ctx.restore();

    // 3. Four brushed tubular steel legs
    for (let i = 0; i < legs.length; i++) {
      const L = legs[i];
      const ang = Math.atan2(L.by - L.ty, L.bx - L.tx);
      const nx = -Math.sin(ang);
      const ny = Math.cos(ang);
      const hw = L.w * 0.5;

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(L.tx - nx * hw, L.ty - ny * hw);
      ctx.lineTo(L.tx + nx * hw, L.ty + ny * hw);
      ctx.lineTo(L.bx + nx * hw * 0.9, L.by + ny * hw * 0.9);
      ctx.lineTo(L.bx - nx * hw * 0.9, L.by - ny * hw * 0.9);
      ctx.closePath();

      const legGrad = ctx.createLinearGradient(
        L.tx - nx * hw, L.ty - ny * hw,
        L.tx + nx * hw, L.ty + ny * hw
      );
      if (L.back) {
        legGrad.addColorStop(0.0, '#7c7e80');
        legGrad.addColorStop(0.35, '#bcbfc2');
        legGrad.addColorStop(0.7, '#939598');
        legGrad.addColorStop(1.0, '#727476');
      } else {
        legGrad.addColorStop(0.0, '#888a8d');
        legGrad.addColorStop(0.28, '#e6e7e9');
        legGrad.addColorStop(0.58, '#b5b7ba');
        legGrad.addColorStop(0.85, '#95979a');
        legGrad.addColorStop(1.0, '#76787b');
      }
      ctx.fillStyle = legGrad;
      ctx.fill();

      const topAo = ctx.createLinearGradient(L.tx, L.ty, L.tx + (L.bx - L.tx) * 0.22, L.ty + (L.by - L.ty) * 0.22);
      topAo.addColorStop(0, 'rgba(22, 20, 18, 0.34)');
      topAo.addColorStop(1, 'rgba(22, 20, 18, 0)');
      ctx.fillStyle = topAo;
      ctx.fill();

      ctx.beginPath();
      ctx.ellipse(L.bx, L.by, hw * 0.9, 2.0 * s, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#525456';
      ctx.fill();
      ctx.restore();
    }

    // 4. Sculpted Bent Pale-Oak Saddle Seat (richer thickness & soft natural oak grain)
    const pFL = { x: cx - 76 * s, y: seatY + 1 * s };
    const pFM = { x: cx - 24 * s, y: seatY + 22 * s };
    const pFR = { x: cx + 92 * s, y: seatY + 2 * s };
    const pBR = { x: cx + 44 * s, y: seatY - 14 * s };
    const thick = 14 * s;

    // Left end-grain skirt
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(pFL.x, pFL.y);
    ctx.quadraticCurveTo(cx - 51 * s, seatY + 14 * s, pFM.x, pFM.y);
    ctx.lineTo(pFM.x, pFM.y + thick);
    ctx.quadraticCurveTo(cx - 51 * s, seatY + 14 * s + thick, pFL.x + 1 * s, pFL.y + thick - 1 * s);
    ctx.closePath();
    const leftEdgeGrad = ctx.createLinearGradient(pFL.x, pFL.y, pFM.x, pFM.y + thick);
    leftEdgeGrad.addColorStop(0, '#a27f59');
    leftEdgeGrad.addColorStop(0.55, '#b6926b');
    leftEdgeGrad.addColorStop(1, '#caa882');
    ctx.fillStyle = leftEdgeGrad;
    ctx.fill();
    ctx.restore();

    // Front-right laminated oak skirt
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(pFM.x, pFM.y);
    ctx.bezierCurveTo(
      cx + 12 * s, seatY + 20 * s,
      cx + 58 * s, seatY + 16 * s,
      pFR.x, pFR.y
    );
    ctx.lineTo(pFR.x - 1 * s, pFR.y + thick - 1 * s);
    ctx.bezierCurveTo(
      cx + 58 * s, seatY + 16 * s + thick,
      cx + 12 * s, seatY + 20 * s + thick,
      pFM.x, pFM.y + thick
    );
    ctx.closePath();
    const rightEdgeGrad = ctx.createLinearGradient(pFM.x, pFM.y, pFR.x, pFR.y);
    rightEdgeGrad.addColorStop(0, '#dcc3a1');
    rightEdgeGrad.addColorStop(0.5, '#e6d0af');
    rightEdgeGrad.addColorStop(1, '#cfb28d');
    ctx.fillStyle = rightEdgeGrad;
    ctx.fill();
    ctx.restore();

    function traceSeatTop() {
      ctx.beginPath();
      ctx.moveTo(pFL.x, pFL.y);
      ctx.bezierCurveTo(
        cx - 32 * s, seatY + 3 * s,
        cx + 8 * s, seatY - 7 * s,
        pBR.x, pBR.y
      );
      ctx.quadraticCurveTo(cx + 76 * s, seatY - 8 * s, pFR.x, pFR.y);
      ctx.bezierCurveTo(
        cx + 58 * s, seatY + 16 * s,
        cx + 12 * s, seatY + 20 * s,
        pFM.x, pFM.y
      );
      ctx.quadraticCurveTo(cx - 51 * s, seatY + 14 * s, pFL.x, pFL.y);
      ctx.closePath();
    }

    ctx.save();
    traceSeatTop();
    ctx.clip();

    const oakGrad = ctx.createLinearGradient(pFL.x, seatY - 14 * s, pFR.x, seatY + 22 * s);
    oakGrad.addColorStop(0.00, '#e5ceb0');
    oakGrad.addColorStop(0.28, '#f0ddc2');
    oakGrad.addColorStop(0.54, '#e1c8a6');
    oakGrad.addColorStop(0.80, '#ebd7b9');
    oakGrad.addColorStop(1.00, '#dac09c');
    ctx.fillStyle = oakGrad;
    ctx.fillRect(pFL.x - 4, seatY - 20 * s, 180 * s, 50 * s);

    ctx.strokeStyle = 'rgba(155, 118, 76, 0.13)';
    for (let g = 0; g < 16; g++) {
      const gy = seatY - 14 * s + g * 2.5 * s;
      ctx.lineWidth = (0.55 + (g % 3) * 0.3) * s;
      ctx.beginPath();
      ctx.moveTo(pFL.x - 4 * s, gy + 5 * s);
      ctx.bezierCurveTo(
        cx - 18 * s, gy + 11 * s,
        cx + 32 * s, gy + 4 * s,
        pFR.x + 6 * s, gy - 4 * s
      );
      ctx.stroke();
    }

    ctx.strokeStyle = 'rgba(255, 250, 240, 0.58)';
    ctx.lineWidth = 1.4 * s;
    ctx.beginPath();
    ctx.moveTo(pFL.x + 2 * s, pFL.y + 0.5 * s);
    ctx.quadraticCurveTo(cx - 51 * s, seatY + 14 * s, pFM.x, pFM.y - 0.5 * s);
    ctx.bezierCurveTo(cx + 12 * s, seatY + 19.5 * s, cx + 58 * s, seatY + 15.5 * s, pFR.x - 2 * s, pFR.y);
    ctx.stroke();
    ctx.restore();

    ctx.save();
    traceSeatTop();
    ctx.strokeStyle = 'rgba(128, 96, 62, 0.16)';
    ctx.lineWidth = 0.8 * s;
    ctx.stroke();
    ctx.restore();
  }

  function renderAllObjects() {
    for (let i = 0; i < objCanvases.length; i++) {
      const canvas = objCanvases[i];
      const rect = canvas.getBoundingClientRect();
      if (rect.width < 10 || rect.height < 10) continue;
      const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
      const w = Math.round(rect.width * dpr);
      const h = Math.round(rect.height * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      const ctx = canvas.getContext('2d');
      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, rect.width, rect.height);
      const kind = canvas.getAttribute('data-object');
      if (kind === 'carafe') renderCarafe(ctx, rect.width, rect.height);
      else if (kind === 'clock') renderClock(ctx, rect.width, rect.height);
      else if (kind === 'stool') renderStool(ctx, rect.width, rect.height);
      ctx.restore();
    }
  }

  // =========================================================================
  // UI Sync & Interactions
  // =========================================================================
  function syncUI() {
    const isOff = state.mode === 'off' || state.brightness <= 0;
    const bNorm = isOff ? 0 : state.brightness / 100;

    rootEl.classList.toggle('at-dark', isOff);
    bodyEl.classList.toggle('at-dark', isOff);

    segBtns.forEach((btn) => {
      const active = btn.getAttribute('data-mode') === (isOff ? 'off' : state.mode);
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    sliderEl.setAttribute('aria-valuenow', String(isOff ? 0 : state.brightness));
    sliderEl.classList.toggle('is-zero', isOff);
    sliderFillEl.style.width = isOff
      ? '38px'
      : 'calc(38px + (100% - 38px) * ' + bNorm.toFixed(4) + ')';
    readoutEl.textContent = isOff ? 'Off' : state.brightness + '%';

    const preset = PRESETS[isOff ? 'off' : state.mode] || PRESETS.natural;
    kelvinEl.textContent = preset.label;

    const tint = getActiveTintRgb();
    haloEl.style.background =
      'radial-gradient(circle, ' +
      rgba(tint, 0.42) + ' 0%, ' +
      rgba(tint, 0.18) + ' 38%, ' +
      rgba(tint, 0) + ' 72%)';
    haloCoreEl.style.background =
      'radial-gradient(circle, ' +
      rgba(mixRgb(tint, { r: 255, g: 253, b: 247 }, 0.66), 0.54) + ' 0%, ' +
      rgba(tint, 0.22) + ' 52%, ' +
      rgba(tint, 0) + ' 78%)';

    haloEl.style.opacity = isOff ? '0' : (0.18 + 0.78 * bNorm).toFixed(3);
    haloCoreEl.style.opacity = isOff ? '0' : (0.15 + 0.78 * bNorm).toFixed(3);

    scheduleLamp();
  }

  function setMode(mode) {
    if (!PRESETS[mode]) return;
    if (mode === 'off') {
      state.mode = 'off';
      state.brightness = 0;
    } else {
      state.mode = mode;
      state.lastLitMode = mode;
      state.brightness = PRESETS[mode].defaultBrightness;
    }
    syncUI();
  }

  function setBrightness(val) {
    const clamped = Math.max(0, Math.min(100, Math.round(val)));
    state.brightness = clamped;
    if (clamped === 0) {
      state.mode = 'off';
    } else if (state.mode === 'off') {
      state.mode = state.lastLitMode || 'natural';
    }
    syncUI();
  }

  function incrementBag() {
    state.bagCount += 1;
    bagCountEl.textContent = String(state.bagCount);
    bagBtn.classList.remove('is-bump');
    void bagBtn.offsetWidth;
    bagBtn.classList.add('is-bump');
    setTimeout(() => bagBtn.classList.remove('is-bump'), 240);
  }

  segBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const m = btn.getAttribute('data-mode');
      if (m) setMode(m);
    });
  });

  function valueFromPointer(clientX) {
    const rect = sliderEl.getBoundingClientRect();
    const usable = Math.max(1, rect.width - 38);
    const raw = (clientX - rect.left - 19) / usable;
    return Math.max(0, Math.min(100, Math.round(raw * 100)));
  }

  sliderEl.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    state.dragging = true;
    sliderEl.classList.add('is-dragging');
    sliderEl.setPointerCapture(e.pointerId);
    setBrightness(valueFromPointer(e.clientX));
  });

  sliderEl.addEventListener('pointermove', (e) => {
    if (!state.dragging) return;
    setBrightness(valueFromPointer(e.clientX));
  });

  function endDrag(e) {
    if (!state.dragging) return;
    state.dragging = false;
    sliderEl.classList.remove('is-dragging');
    try { sliderEl.releasePointerCapture(e.pointerId); } catch (_) {}
  }

  sliderEl.addEventListener('pointerup', endDrag);
  sliderEl.addEventListener('pointercancel', endDrag);

  sliderEl.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault();
      setBrightness(state.brightness + 5);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault();
      setBrightness(state.brightness - 5);
    } else if (e.key === 'Home') {
      e.preventDefault();
      setBrightness(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setBrightness(100);
    }
  });

  let heroTimer = 0;
  heroAddBtn.addEventListener('click', () => {
    incrementBag();
    heroAddBtn.textContent = 'Added';
    clearTimeout(heroTimer);
    heroTimer = window.setTimeout(() => {
      heroAddBtn.textContent = 'Add to Bag';
    }, 1500);
  });

  plusBtns.forEach((btn) => {
    let t = 0;
    btn.addEventListener('click', () => {
      incrementBag();
      btn.textContent = '✓';
      btn.classList.add('is-added');
      clearTimeout(t);
      t = window.setTimeout(() => {
        btn.textContent = '+';
        btn.classList.remove('is-added');
      }, 1400);
    });
  });

  bagBtn.addEventListener('click', () => {
    bagBtn.classList.remove('is-bump');
    void bagBtn.offsetWidth;
    bagBtn.classList.add('is-bump');
    setTimeout(() => bagBtn.classList.remove('is-bump'), 220);
  });

  if (FORMA && typeof FORMA.onUpdate === 'function') {
    FORMA.onUpdate(({ params, reason }) => {
      if (!params) return;
      let changed = false;
      if (typeof params.accent === 'string' && params.accent !== customAccent) {
        customAccent = params.accent;
        if (state.mode !== 'off') {
          state.mode = 'natural';
          state.lastLitMode = 'natural';
        }
        changed = true;
      }
      if (typeof params.brightness === 'number') {
        const nextB = Math.max(0, Math.min(100, Math.round(params.brightness)));
        if (reason === 'params' || reason === 'reset') {
          if (nextB !== state.brightness || reason === 'reset') {
            state.brightness = nextB;
            state.mode = nextB === 0 ? 'off' : (state.mode === 'off' ? 'natural' : state.mode);
            changed = true;
          }
        }
      }
      if (changed || reason === 'reset') {
        syncUI();
      }
    });
  }

  let resizeTimer = 0;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      renderLamp();
      renderAllObjects();
    }, 50);
  });

  syncUI();
  renderLamp();
  renderAllObjects();
})();
`,
  },
];
