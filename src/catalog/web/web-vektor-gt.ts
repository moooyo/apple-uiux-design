import type { ComponentItem } from '../../engine/types';

export const WEB_VEKTOR_GT: ComponentItem[] = [
  {
    slug: 'web-vektor-gt',
    section: 'web',
    group: 'web-flagship',
    titleZh: 'VEKTOR · 800V 电动 GT 旗舰官网',
    titleEn: 'VEKTOR · Electric GT Flagship',
    summaryZh: '黑曜石暗房四段式电动超跑旗舰整页，涵盖液态银 GT 轿跑、驾驶模式与车漆双向联动、三大微距工艺特写、800V 底盘透视与实时选配预订器。',
    summaryEn: 'Obsidian darkroom 4-section electric GT flagship featuring a liquid-silver fastback coupe, live drive modes and bi-directional paint swatches, 3 macro plates, 800V chassis cutaway, and interactive configurator.',
    tags: ['旗舰官网', '汽车暗房', '800V 选配', '深空美学'],
    isNew: true,
    dateAdded: '2026-12-17',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '主色调', labelEn: 'Accent', type: 'color', defaultValue: '#38bdf8' },
    ],
    designNotes: {
      intentZh: '以深邃黑曜石暗房与冰蓝精密仪态还原旗舰电动 GT 的雕塑速度感与实时选配体验。',
      intentEn: 'Captures obsidian darkroom automotive drama with synchronized hero finishes, dynamic telemetry, and real-time build configuration.',
      useCasesZh: ['新能源旗舰车型发布官网', '硬件工业产品暗黑展示整页'],
      useCasesEn: ['Flagship EV launch website', 'Darkroom hardware showcase landing page'],
      engineeringZh: ['Hero 与 Reserve 选配器车漆状态双向同步', '全程序化 HiDPI Canvas 汽车与底盘光影渲染，零外链'],
      engineeringEn: ['Bi-directional paint finish sync between Hero and Reserve configurator', 'Procedural HiDPI Canvas vehicle, macro plates, and 800V chassis renders with zero external assets'],
    },
    html: `
<div class="vk-page" id="vk-top">
  <header class="vk-header vk-container">
    <a class="vk-brand" href="#vk-hero">VEKTOR</a>
    <nav class="vk-nav" aria-label="Primary">
      <a href="#vk-hero">GT-01</a>
      <a href="#vk-details">Details</a>
      <a href="#vk-dynamics">Dynamics</a>
    </nav>
    <a class="vk-pill-cta vk-header-cta" href="#vk-reserve">Reserve</a>
  </header>

  <main>
    <!-- Section 1: Hero -->
    <section class="vk-hero vk-container" id="vk-hero">
      <div class="vk-hero-head">
        <h1 class="vk-h1">Pure Velocity.</h1>
        <p class="vk-subtitle">Dual-motor electric GT.</p>
      </div>

      <div class="vk-hero-stage" id="vk-hero-stage" data-mode="drive">
        <canvas id="vk-hero-canvas" class="vk-car-canvas" aria-label="VEKTOR GT-01 studio render"></canvas>
      </div>

      <div class="vk-hero-bar">
        <div class="vk-metrics" aria-live="polite">
          <div class="vk-metric">
            <div class="vk-metric-val"><span id="vk-m-range">580</span><span class="vk-metric-unit">km</span></div>
            <div class="vk-metric-label">Range</div>
          </div>
          <div class="vk-metric">
            <div class="vk-metric-val"><span id="vk-m-accel">2.4</span><span class="vk-metric-unit">s</span></div>
            <div class="vk-metric-label">0–100</div>
          </div>
          <div class="vk-metric">
            <div class="vk-metric-val"><span id="vk-m-power">920</span><span class="vk-metric-unit">hp</span></div>
            <div class="vk-metric-label">Power</div>
          </div>
        </div>

        <div class="vk-hero-controls">
          <div class="vk-seg" role="tablist" aria-label="Drive Mode" id="vk-mode-seg">
            <button type="button" class="vk-seg-btn is-active" data-mode="drive" role="tab" aria-selected="true">Drive</button>
            <button type="button" class="vk-seg-btn" data-mode="track" role="tab" aria-selected="false">Track</button>
            <button type="button" class="vk-seg-btn" data-mode="stealth" role="tab" aria-selected="false">Stealth</button>
          </div>
          <div class="vk-swatches" role="radiogroup" aria-label="Exterior Finish" id="vk-hero-swatches">
            <button type="button" class="vk-swatch vk-swatch--silver is-active" data-finish="silver" title="Liquid Silver" aria-label="Liquid Silver" aria-checked="true" role="radio"></button>
            <button type="button" class="vk-swatch vk-swatch--glacier" data-finish="glacier" title="Glacier Blue" aria-label="Glacier Blue" aria-checked="false" role="radio"></button>
            <button type="button" class="vk-swatch vk-swatch--obsidian" data-finish="obsidian" title="Obsidian Matte" aria-label="Obsidian Matte" aria-checked="false" role="radio"></button>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 2: Details -->
    <section class="vk-section vk-details vk-container" id="vk-details">
      <h2 class="vk-h2">Details</h2>
      <div class="vk-details-grid">
        <article class="vk-detail-card">
          <div class="vk-detail-frame">
            <canvas id="vk-detail-light" class="vk-detail-canvas" aria-label="Matrix Light macro"></canvas>
          </div>
          <div class="vk-detail-caption">Matrix Light</div>
        </article>
        <article class="vk-detail-card">
          <div class="vk-detail-frame">
            <canvas id="vk-detail-brake" class="vk-detail-canvas" aria-label="Ceramic Brake macro"></canvas>
          </div>
          <div class="vk-detail-caption">Ceramic Brake</div>
        </article>
        <article class="vk-detail-card">
          <div class="vk-detail-frame">
            <canvas id="vk-detail-cockpit" class="vk-detail-canvas" aria-label="Cockpit interior macro"></canvas>
          </div>
          <div class="vk-detail-caption">Cockpit</div>
        </article>
      </div>
    </section>

    <!-- Section 3: Dynamics -->
    <section class="vk-section vk-dynamics vk-container" id="vk-dynamics">
      <div class="vk-dynamics-grid">
        <div class="vk-dynamics-copy">
          <h2 class="vk-h2 vk-h2-stack">Built low.<br />Balanced.</h2>
          <div class="vk-seg vk-dyn-seg" role="tablist" aria-label="Architecture" id="vk-dyn-seg">
            <button type="button" class="vk-seg-btn is-active" data-dyn="v800" role="tab" aria-selected="true">800V</button>
            <button type="button" class="vk-seg-btn" data-dyn="charge" role="tab" aria-selected="false">Charge</button>
            <button type="button" class="vk-seg-btn" data-dyn="chassis" role="tab" aria-selected="false">Chassis</button>
          </div>
          <div class="vk-dyn-readout" aria-live="polite">
            <div class="vk-dyn-stat" id="vk-dyn-stat">800V</div>
            <p class="vk-dyn-desc" id="vk-dyn-desc">Dual silicon-carbide inverters.</p>
            <div class="vk-gauge" aria-hidden="true">
              <div class="vk-gauge-fill" id="vk-dyn-gauge" style="width: 88%"></div>
            </div>
          </div>
        </div>
        <div class="vk-dynamics-stage">
          <canvas id="vk-chassis-canvas" class="vk-chassis-canvas" aria-label="800V skateboard EV chassis cutaway"></canvas>
        </div>
      </div>
    </section>

    <!-- Section 4: Reserve Configurator -->
    <section class="vk-section vk-reserve vk-container" id="vk-reserve">
      <div class="vk-reserve-grid">
        <div class="vk-preview-card">
          <div class="vk-preview-stage">
            <canvas id="vk-preview-canvas" class="vk-car-canvas" aria-label="Configured VEKTOR GT-01 preview"></canvas>
          </div>
          <div class="vk-preview-caption" id="vk-preview-caption">Liquid Silver · 21" Forged</div>
        </div>

        <div class="vk-config">
          <h2 class="vk-h2">Reserve GT-01</h2>

          <div class="vk-cfg-group">
            <div class="vk-cfg-label">Edition</div>
            <div class="vk-cfg-row vk-cfg-row--2" id="vk-cfg-edition">
              <button type="button" class="vk-opt-card is-active" data-edition="dual">
                <span class="vk-opt-name">Dual</span>
                <span class="vk-opt-price">$118k</span>
              </button>
              <button type="button" class="vk-opt-card" data-edition="track">
                <span class="vk-opt-name">Track</span>
                <span class="vk-opt-price">$138k</span>
              </button>
            </div>
          </div>

          <div class="vk-cfg-group">
            <div class="vk-cfg-label">Finish</div>
            <div class="vk-cfg-pills" id="vk-cfg-finish">
              <button type="button" class="vk-finish-pill is-active" data-finish="silver">
                <span class="vk-dot vk-dot--silver"></span>
                <span>Silver</span>
              </button>
              <button type="button" class="vk-finish-pill" data-finish="glacier">
                <span class="vk-dot vk-dot--glacier"></span>
                <span>Glacier</span>
              </button>
              <button type="button" class="vk-finish-pill" data-finish="obsidian">
                <span class="vk-dot vk-dot--obsidian"></span>
                <span>Obsidian</span>
              </button>
            </div>
          </div>

          <div class="vk-cfg-group">
            <div class="vk-cfg-label">Wheels</div>
            <div class="vk-cfg-row vk-cfg-row--2" id="vk-cfg-wheels">
              <button type="button" class="vk-opt-card is-active" data-wheels="forged">
                <span class="vk-opt-name">21" Forged</span>
                <span class="vk-opt-price">Included</span>
              </button>
              <button type="button" class="vk-opt-card" data-wheels="carbon">
                <span class="vk-opt-name">22" Carbon</span>
                <span class="vk-opt-price">+$6.5k</span>
              </button>
            </div>
          </div>

          <div class="vk-cfg-footer">
            <div class="vk-total" id="vk-total">$118,000</div>
            <button type="button" class="vk-pill-cta vk-reserve-btn" id="vk-reserve-btn">Reserve Build</button>
          </div>
        </div>
      </div>
    </section>
  </main>

  <footer class="vk-footer vk-container">
    <span class="vk-brand vk-brand--sm">VEKTOR</span>
    <span class="vk-footer-loc">Munich · Gothenburg</span>
  </footer>
</div>
`,
    css: `
:root, [data-theme="dark"], [data-theme="light"] {
  --vk-bg: #030304;
  --vk-panel: #0b0d11;
  --vk-card: #06070a;
  --vk-ink: #f5f7fa;
  --vk-muted: #848a96;
  --vk-line: rgba(255, 255, 255, 0.085);
  --vk-line-strong: rgba(255, 255, 255, 0.14);
  --vk-accent: var(--accent, #38bdf8);
  --vk-accent-tint: color-mix(in srgb, var(--vk-accent) 13%, #06070a);
}

html, body {
  background: var(--vk-bg) !important;
  color: var(--vk-ink) !important;
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", Inter, "Helvetica Neue", system-ui, sans-serif;
  scroll-behavior: smooth;
}

.vk-page {
  min-height: 100%;
  background: var(--vk-bg);
  color: var(--vk-ink);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.vk-container {
  width: min(1178px, calc(100% - 102px));
  margin: 0 auto;
}

/* Header */
.vk-header {
  height: 76px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: relative;
  z-index: 5;
}

.vk-brand {
  color: var(--vk-ink);
  text-decoration: none;
  font-size: 13.5px;
  font-weight: 600;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  white-space: nowrap;
}

.vk-brand--sm {
  font-size: 12.5px;
  letter-spacing: 0.26em;
}

.vk-nav {
  display: flex;
  align-items: center;
  gap: 32px;
}

.vk-nav a {
  color: var(--vk-muted);
  text-decoration: none;
  font-size: 13.5px;
  font-weight: 450;
  letter-spacing: -0.01em;
  transition: color 180ms ease;
}

.vk-nav a:hover {
  color: var(--vk-ink);
}

.vk-pill-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 36px;
  padding: 0 21px;
  border-radius: 999px;
  background: var(--vk-ink);
  color: #050608;
  text-decoration: none;
  border: none;
  font-size: 13.5px;
  font-weight: 600;
  letter-spacing: -0.01em;
  cursor: pointer;
  transition: transform 200ms cubic-bezier(0.22, 1, 0.36, 1), background-color 220ms ease, color 220ms ease, opacity 180ms ease;
}

.vk-pill-cta:hover {
  opacity: 0.92;
  transform: translateY(-0.5px);
}

.vk-pill-cta:active {
  transform: scale(0.975);
}

/* Section 1: Hero */
.vk-hero {
  min-height: 724px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding-top: 18px;
}

.vk-hero-head {
  text-align: center;
}

.vk-h1 {
  margin: 0;
  font-size: 66.56px;
  font-weight: 540;
  letter-spacing: -0.045em;
  line-height: 1.02;
  color: var(--vk-ink);
}

.vk-subtitle {
  margin: 13px 0 0;
  font-size: 16.5px;
  font-weight: 400;
  letter-spacing: -0.01em;
  color: var(--vk-muted);
}

.vk-hero-stage {
  position: relative;
  width: min(100%, 1020px);
  aspect-ratio: 1020 / 416;
  margin: 16px auto 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 520ms cubic-bezier(0.22, 1, 0.36, 1), filter 420ms cubic-bezier(0.22, 1, 0.36, 1);
  will-change: transform, filter;
}

.vk-hero-stage[data-mode="drive"] {
  transform: scale(1);
  filter: brightness(1);
}

.vk-hero-stage[data-mode="track"] {
  transform: scale(1.017);
  filter: brightness(1.04) contrast(1.03);
}

.vk-hero-stage[data-mode="stealth"] {
  transform: scale(0.996);
  filter: brightness(0.84) contrast(1.04);
}

.vk-car-canvas {
  display: block;
  width: 100%;
  height: 100%;
}

.vk-hero-bar {
  border-top: 1px solid var(--vk-line);
  padding: 20px 0 26px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

.vk-metrics {
  display: flex;
  align-items: baseline;
  gap: 48px;
}

.vk-metric-val {
  font-size: 27px;
  font-weight: 540;
  letter-spacing: -0.03em;
  line-height: 1.1;
  color: var(--vk-ink);
  font-variant-numeric: tabular-nums;
}

.vk-metric-unit {
  font-size: 13.5px;
  font-weight: 450;
  color: var(--vk-muted);
  margin-left: 4px;
  letter-spacing: 0;
}

.vk-metric-label {
  margin-top: 4px;
  font-size: 12px;
  color: var(--vk-muted);
  letter-spacing: 0.01em;
}

.vk-hero-controls {
  display: flex;
  align-items: center;
  gap: 18px;
}

/* Segmented Pill */
.vk-seg {
  display: inline-flex;
  align-items: center;
  padding: 4px;
  border-radius: 999px;
  background: #090b0f;
  border: 1px solid rgba(255, 255, 255, 0.11);
  gap: 2px;
}

.vk-seg-btn {
  appearance: none;
  border: none;
  background: transparent;
  color: var(--vk-muted);
  font-family: inherit;
  font-size: 12.5px;
  font-weight: 520;
  padding: 8px 16px;
  border-radius: 999px;
  cursor: pointer;
  transition: background-color 220ms cubic-bezier(0.22, 1, 0.36, 1), color 200ms ease;
  white-space: nowrap;
}

.vk-seg-btn:hover {
  color: var(--vk-ink);
}

.vk-seg-btn.is-active {
  background: var(--vk-ink);
  color: #050608;
  font-weight: 600;
}

/* Swatches */
.vk-swatches {
  display: inline-flex;
  align-items: center;
  gap: 11px;
}

.vk-swatch {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.22);
  padding: 0;
  cursor: pointer;
  transition: transform 200ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 220ms ease, border-color 220ms ease;
}

.vk-swatch:hover {
  transform: scale(1.08);
}

.vk-swatch.is-active {
  border-color: rgba(255, 255, 255, 0.55);
  box-shadow: 0 0 0 2px var(--vk-bg), 0 0 0 3.6px var(--vk-accent);
}

.vk-swatch--silver, .vk-dot--silver {
  background: radial-gradient(circle at 34% 30%, #ffffff 0%, #cfd6e0 44%, #7a8391 100%);
}

.vk-swatch--glacier, .vk-dot--glacier {
  background: radial-gradient(circle at 34% 30%, #d9edff 0%, #8eb8d9 48%, #476885 100%);
}

.vk-swatch--obsidian, .vk-dot--obsidian {
  background: radial-gradient(circle at 34% 30%, #585e6b 0%, #242832 52%, #0c0e12 100%);
}

/* Shared Section Chrome */
.vk-section {
  border-top: 1px solid var(--vk-line);
}

.vk-h2 {
  margin: 0;
  font-size: 40.96px;
  font-weight: 540;
  letter-spacing: -0.038em;
  line-height: 1.06;
  color: var(--vk-ink);
}

/* Section 2: Details */
.vk-details {
  padding: 73px 0 92px;
}

.vk-details-grid {
  margin-top: 34px;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
}

.vk-detail-card {
  display: flex;
  flex-direction: column;
}

.vk-detail-frame {
  position: relative;
  width: 100%;
  aspect-ratio: 378 / 252;
  border-radius: 16px;
  overflow: hidden;
  background: var(--vk-card);
  border: 1px solid rgba(255, 255, 255, 0.09);
}

.vk-detail-canvas {
  display: block;
  width: 100%;
  height: 100%;
  transition: transform 560ms cubic-bezier(0.22, 1, 0.36, 1);
  will-change: transform;
}

.vk-detail-card:hover .vk-detail-canvas {
  transform: scale(1.045);
}

.vk-detail-caption {
  margin-top: 14px;
  font-size: 14px;
  font-weight: 500;
  color: #e6e9ef;
  letter-spacing: -0.01em;
}

/* Section 3: Dynamics */
.vk-dynamics {
  padding: 72px 0;
}

.vk-dynamics-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 650px;
  gap: 48px;
  align-items: center;
}

.vk-dyn-seg {
  margin-top: 28px;
}

.vk-dyn-readout {
  margin-top: 36px;
}

.vk-dyn-stat {
  font-size: 64px;
  font-weight: 650;
  letter-spacing: -0.045em;
  line-height: 1.02;
  color: var(--vk-ink);
  font-variant-numeric: tabular-nums;
}

.vk-dyn-desc {
  margin: 12px 0 0;
  font-size: 14.5px;
  color: var(--vk-muted);
  letter-spacing: -0.005em;
}

.vk-gauge {
  margin-top: 24px;
  width: 100%;
  max-width: 340px;
  height: 3px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.12);
  overflow: hidden;
}

.vk-gauge-fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, rgba(245, 247, 250, 0.9) 0%, var(--vk-accent) 100%);
  transition: width 520ms cubic-bezier(0.22, 1, 0.36, 1);
}

.vk-dynamics-stage {
  width: 100%;
  aspect-ratio: 650 / 487;
  display: flex;
  align-items: center;
  justify-content: center;
}

.vk-chassis-canvas {
  display: block;
  width: 100%;
  height: 100%;
}

/* Section 4: Reserve Configurator */
.vk-reserve {
  padding: 82px 0 106px;
}

.vk-reserve-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 464px;
  gap: 64px;
  align-items: center;
}

.vk-preview-card {
  background: #06070a;
  border: 1px solid var(--vk-line);
  border-radius: 20px;
  padding: 52px 24px 36px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 446px;
}

.vk-preview-stage {
  width: 100%;
  aspect-ratio: 600 / 312;
  display: flex;
  align-items: center;
  justify-content: center;
}

.vk-preview-caption {
  margin-top: 18px;
  font-size: 13px;
  color: var(--vk-muted);
  letter-spacing: -0.005em;
}

.vk-cfg-group {
  margin-top: 22px;
}

.vk-cfg-label {
  font-size: 12.5px;
  color: var(--vk-muted);
  margin-bottom: 10px;
  letter-spacing: 0.005em;
}

.vk-cfg-row--2 {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.vk-opt-card {
  appearance: none;
  font-family: inherit;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 15px 16px;
  border-radius: 12px;
  background: var(--vk-panel);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: var(--vk-ink);
  cursor: pointer;
  transition: border-color 200ms ease, background-color 220ms ease, transform 180ms ease;
}

.vk-opt-card:hover {
  border-color: rgba(255, 255, 255, 0.22);
}

.vk-opt-card.is-active {
  border-color: var(--vk-accent);
  background: var(--vk-accent-tint);
}

.vk-opt-name {
  font-size: 14px;
  font-weight: 560;
  color: var(--vk-ink);
}

.vk-opt-price {
  font-size: 13px;
  color: var(--vk-muted);
  font-variant-numeric: tabular-nums;
}

.vk-cfg-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.vk-finish-pill {
  appearance: none;
  font-family: inherit;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 36px;
  padding: 0 15px 0 11px;
  border-radius: 999px;
  background: var(--vk-panel);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: var(--vk-muted);
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: border-color 200ms ease, background-color 220ms ease, color 180ms ease;
}

.vk-finish-pill:hover {
  border-color: rgba(255, 255, 255, 0.22);
  color: var(--vk-ink);
}

.vk-finish-pill.is-active {
  border-color: var(--vk-accent);
  background: var(--vk-accent-tint);
  color: var(--vk-ink);
}

.vk-dot {
  width: 13px;
  height: 13px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.22);
  flex-shrink: 0;
}

.vk-cfg-footer {
  margin-top: 32px;
  padding-top: 24px;
  border-top: 1px solid var(--vk-line);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.vk-total {
  font-size: 32px;
  font-weight: 560;
  letter-spacing: -0.03em;
  color: var(--vk-ink);
  font-variant-numeric: tabular-nums;
}

.vk-reserve-btn {
  height: 44px;
  padding: 0 26px;
  font-size: 14px;
}

.vk-reserve-btn.is-reserved {
  background: var(--vk-accent);
  color: #030304;
}

/* Footer */
.vk-footer {
  border-top: 1px solid var(--vk-line);
  padding: 26px 0 36px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.vk-footer-loc {
  font-size: 13px;
  color: var(--vk-muted);
}

/* Responsive */
@media (max-width: 1080px) {
  .vk-container {
    width: calc(100% - 56px);
  }
  .vk-dynamics-grid {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.25fr);
    gap: 32px;
  }
  .vk-reserve-grid {
    grid-template-columns: minmax(0, 1fr) 400px;
    gap: 36px;
  }
}

@media (max-width: 720px) {
  .vk-container {
    width: calc(100% - 48px);
  }
  .vk-nav {
    display: none;
  }
  .vk-header {
    height: 76px;
  }
  .vk-brand {
    font-size: 15px;
    letter-spacing: 0.24em;
  }
  .vk-header-cta {
    height: 36px;
    padding: 0 18px;
    font-size: 13.5px;
  }
  .vk-hero {
    min-height: auto;
    padding-top: 24px;
  }
  .vk-h1 {
    font-size: 44px;
    letter-spacing: -0.042em;
  }
  .vk-subtitle {
    margin-top: 10px;
    font-size: 15px;
  }
  .vk-hero-stage {
    width: calc(100% + 92px);
    margin: 22px -46px 6px;
    aspect-ratio: 640 / 264;
  }
  .vk-hero-bar {
    flex-direction: column;
    align-items: flex-start;
    gap: 18px;
  }
  .vk-metrics {
    gap: 28px;
  }
  .vk-details-grid,
  .vk-dynamics-grid,
  .vk-reserve-grid {
    grid-template-columns: 1fr;
    gap: 28px;
  }
  .vk-h2 {
    font-size: 32px;
  }
  .vk-dyn-stat {
    font-size: 48px;
  }
}
`,
    js: `
const root = stage.querySelector('.vk-page');
if (!root) return;

/* --------------------------------------------------------------------------
 * State & Data
 * ------------------------------------------------------------------------ */
const MODES = {
  drive:   { range: '580', accel: '2.4', power: '920' },
  track:   { range: '490', accel: '2.1', power: '1,080' },
  stealth: { range: '620', accel: '3.1', power: '640' },
};

const FINISHES = {
  silver: {
    name: 'Liquid Silver',
    spec: '#ffffff',
    hi: '#dfe4ec',
    bright: '#b7c0cc',
    mid: '#7c8593',
    horizon: '#2d323b',
    dark: '#181b21',
    deep: '#0b0d11',
    rim: 'rgba(244, 248, 255, 0.9)',
    tint: 'rgba(180, 195, 215, 0.04)',
  },
  glacier: {
    name: 'Glacier Blue',
    spec: '#f2f9ff',
    hi: '#c4def5',
    bright: '#8eb5d6',
    mid: '#527ba0',
    horizon: '#1e3247',
    dark: '#111f2e',
    deep: '#081019',
    rim: 'rgba(196, 232, 255, 0.92)',
    tint: 'rgba(56, 189, 248, 0.12)',
  },
  obsidian: {
    name: 'Obsidian Matte',
    spec: '#9ba3b2',
    hi: '#5d6472',
    bright: '#3a404c',
    mid: '#22262f',
    horizon: '#111318',
    dark: '#090b0f',
    deep: '#040507',
    rim: 'rgba(195, 206, 224, 0.55)',
    tint: 'rgba(110, 122, 140, 0.05)',
  },
};

const DYNAMICS = {
  v800:    { stat: '800V',   desc: 'Dual silicon-carbide inverters.', gauge: 88 },
  charge:  { stat: '14 min', desc: '10 to 80% at 380 kW peak.',       gauge: 96 },
  chassis: { stat: '50:50',  desc: 'Carbon floor, rear-axle steer.',  gauge: 77 },
};

const EDITIONS = {
  dual:  { price: 118000 },
  track: { price: 138000 },
};

const WHEELS = {
  forged: { label: '21" Forged', price: 0 },
  carbon: { label: '22" Carbon', price: 6500 },
};

const state = {
  mode: 'drive',
  finish: 'silver',
  dyn: 'v800',
  edition: 'dual',
  wheels: 'forged',
  reserved: false,
  accent: (FORMA && FORMA.params && FORMA.params.accent) || '#38bdf8',
};

/* --------------------------------------------------------------------------
 * Color & HiDPI Canvas Utilities
 * ------------------------------------------------------------------------ */
function hexToRgb(hex) {
  const m = /^#?([a-f\\d]{2})([a-f\\d]{2})([a-f\\d]{2})$/i.exec(String(hex || '#38bdf8').trim());
  if (!m) return { r: 56, g: 189, b: 248 };
  return { r: parseInt(m[1], 16), g: parseInt(m[2], 16), b: parseInt(m[3], 16) };
}

function rgbaAccent(alpha) {
  const c = hexToRgb(state.accent);
  return 'rgba(' + c.r + ',' + c.g + ',' + c.b + ',' + alpha + ')';
}

function setupCanvas(canvas, logicalW, logicalH) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.round(logicalW * dpr);
  const h = Math.round(logicalH * dpr);
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w;
    canvas.height = h;
  }
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.filter = 'none';
  return ctx;
}

/* --------------------------------------------------------------------------
 * Renderer 1: VEKTOR GT-01 3/4 Darkroom Studio Render (1020 x 416)
 * Low-slung, razor-sleek liquid-silver fastback EV coupe with softbox ribbons
 * ------------------------------------------------------------------------ */
function drawDarkroomWheel(ctx, cx, cy, rx, ry, isCarbon, accentBoost) {
  ctx.save();

  // Tire outer body (deep dark rubber planted low)
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx * 1.11, ry * 1.07, 0, 0, Math.PI * 2);
  const tireG = ctx.createRadialGradient(cx - rx * 0.14, cy - ry * 0.24, rx * 0.56, cx, cy, rx * 1.12);
  tireG.addColorStop(0, '#07080b');
  tireG.addColorStop(0.76, '#101217');
  tireG.addColorStop(0.92, '#22262e');
  tireG.addColorStop(1, '#06070a');
  ctx.fillStyle = tireG;
  ctx.fill();

  // Subtle top-shoulder tire tread specular
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx * 1.06, ry * 1.03, 0, Math.PI * 1.16, Math.PI * 1.84);
  ctx.strokeStyle = 'rgba(200, 212, 228, 0.16)';
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // Deep concave wheel barrel
  const ox = cx + rx * 0.04;
  ctx.beginPath();
  ctx.ellipse(ox, cy, rx * 0.89, ry * 0.89, 0, 0, Math.PI * 2);
  const barG = ctx.createRadialGradient(ox, cy, rx * 0.1, ox, cy, rx * 0.9);
  barG.addColorStop(0, '#040507');
  barG.addColorStop(0.68, '#090b0f');
  barG.addColorStop(0.93, '#171b22');
  barG.addColorStop(1, isCarbon ? '#191d26' : '#2e3440');
  ctx.fillStyle = barG;
  ctx.fill();

  // Drilled carbon-ceramic brake rotor behind spokes
  ctx.beginPath();
  ctx.ellipse(ox + rx * 0.03, cy, rx * 0.67, ry * 0.67, 0, 0, Math.PI * 2);
  const discG = ctx.createLinearGradient(ox - rx * 0.5, cy - ry * 0.6, ox + rx * 0.5, cy + ry * 0.6);
  discG.addColorStop(0, '#242932');
  discG.addColorStop(0.5, '#13161c');
  discG.addColorStop(1, '#2b303a');
  ctx.fillStyle = discG;
  ctx.fill();

  // Caliper on rear-inner arc
  ctx.beginPath();
  ctx.ellipse(ox + rx * 0.03, cy, rx * 0.56, ry * 0.56, 0, -0.58, 0.58);
  ctx.strokeStyle = isCarbon ? rgbaAccent(0.52) : '#303641';
  ctx.lineWidth = Math.max(5.5, rx * 0.16);
  ctx.lineCap = 'round';
  ctx.stroke();

  // Sculpted dark anthracite concave fan/Y spokes (beefier, deeper, automotive studio look)
  const n = isCarbon ? 5 : 10;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + 0.14;
    const x0 = ox + Math.cos(a) * rx * 0.18;
    const y0 = cy + Math.sin(a) * ry * 0.18;

    if (isCarbon) {
      for (const sgn of [-1, 1]) {
        const xm = ox + Math.cos(a + sgn * 0.09) * rx * 0.48;
        const ym = cy + Math.sin(a + sgn * 0.09) * ry * 0.48;
        const xe = ox + Math.cos(a + sgn * 0.24) * rx * 0.87;
        const ye = cy + Math.sin(a + sgn * 0.24) * ry * 0.87;
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(xm, ym);
        ctx.lineTo(xe, ye);
        ctx.strokeStyle = '#12151c';
        ctx.lineWidth = Math.max(5.2, rx * 0.15);
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(xm, ym);
        ctx.lineTo(xe, ye);
        ctx.strokeStyle = 'rgba(155, 168, 188, 0.36)';
        ctx.lineWidth = Math.max(1.1, rx * 0.03);
        ctx.stroke();
      }
    } else {
      // Wide dark forged turbine blade with subtle directional bevel sheen
      const aLead = a + 0.21;
      const aTrail = a - 0.14;
      const xl = ox + Math.cos(aLead) * rx * 0.87;
      const yl = cy + Math.sin(aLead) * ry * 0.87;
      const xt = ox + Math.cos(aTrail) * rx * 0.85;
      const yt = cy + Math.sin(aTrail) * ry * 0.85;

      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(xl, yl);
      ctx.lineTo(xt, yt);
      ctx.closePath();
      const sg = ctx.createLinearGradient(x0, y0, xl, yl);
      sg.addColorStop(0, '#2c313b');
      sg.addColorStop(0.45, '#12151b');
      sg.addColorStop(1, '#323845');
      ctx.fillStyle = sg;
      ctx.fill();

      // Subtle crisp highlight only along upper/leading bevel edge
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(xl, yl);
      ctx.strokeStyle = 'rgba(175, 188, 206, 0.38)';
      ctx.lineWidth = Math.max(1.1, rx * 0.032);
      ctx.lineCap = 'round';
      ctx.stroke();
    }
  }

  // Directional dark-titanium outer rim lip (subtle, not bright white circle!)
  ctx.beginPath();
  ctx.ellipse(ox, cy, rx * 0.88, ry * 0.88, 0, 0, Math.PI * 2);
  const lipG = ctx.createLinearGradient(ox - rx, cy - ry, ox + rx, cy + ry);
  lipG.addColorStop(0, 'rgba(190, 200, 215, 0.55)');
  lipG.addColorStop(0.35, 'rgba(65, 72, 85, 0.45)');
  lipG.addColorStop(0.7, 'rgba(155, 166, 182, 0.45)');
  lipG.addColorStop(1, 'rgba(40, 45, 55, 0.35)');
  ctx.strokeStyle = lipG;
  ctx.lineWidth = 2.0;
  ctx.stroke();

  if (accentBoost) {
    ctx.beginPath();
    ctx.ellipse(ox, cy, rx * 0.9, ry * 0.9, 0, Math.PI * 1.15, Math.PI * 1.78);
    ctx.strokeStyle = rgbaAccent(0.3);
    ctx.lineWidth = 1.2;
    ctx.stroke();
  }

  // Deep recessed center hub
  ctx.beginPath();
  ctx.ellipse(ox, cy, rx * 0.21, ry * 0.21, 0, 0, Math.PI * 2);
  const hb = ctx.createRadialGradient(ox - rx * 0.04, cy - ry * 0.05, 1, ox, cy, rx * 0.22);
  hb.addColorStop(0, '#4c5462');
  hb.addColorStop(0.6, '#1a1e25');
  hb.addColorStop(1, '#090b0f');
  ctx.fillStyle = hb;
  ctx.fill();

  ctx.beginPath();
  ctx.ellipse(ox, cy, rx * 0.11, ry * 0.11, 0, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(190, 202, 220, 0.32)';
  ctx.lineWidth = 0.9;
  ctx.stroke();

  ctx.restore();
}

function renderGT01(canvas, opts) {
  const W = 1020;
  const H = 416;
  const ctx = setupCanvas(canvas, W, H);
  const pal = FINISHES[opts.finish] || FINISHES.silver;
  const isTrack = opts.mode === 'track' || opts.edition === 'track';
  const isStealth = opts.mode === 'stealth';
  const isCarbon = opts.wheels === 'carbon';
  const bgHex = opts.bgHex || '#030304';

  // Pure obsidian studio void
  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, W, H);

  // 1. Subtle Reflective Darkroom Floor ONLY beneath lower chassis
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(520, 336, 440, 56, 0, 0, Math.PI * 2);
  const floorG = ctx.createRadialGradient(485, 326, 30, 520, 336, 440);
  floorG.addColorStop(0, 'rgba(66, 74, 88, 0.34)');
  floorG.addColorStop(0.45, 'rgba(30, 34, 42, 0.24)');
  floorG.addColorStop(0.8, 'rgba(12, 14, 18, 0.08)');
  floorG.addColorStop(1, 'rgba(3, 3, 4, 0)');
  ctx.fillStyle = floorG;
  ctx.fill();

  // Floor reflection under nose & lightbar
  const noseFloor = ctx.createRadialGradient(255, 322, 8, 265, 328, 175);
  noseFloor.addColorStop(0, isTrack ? rgbaAccent(0.24) : 'rgba(180, 212, 238, 0.12)');
  noseFloor.addColorStop(0.5, isTrack ? rgbaAccent(0.07) : 'rgba(120, 145, 175, 0.03)');
  noseFloor.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = noseFloor;
  ctx.fillRect(80, 260, 380, 130);

  // Tight ground contact shadow hugging tires & splitter
  ctx.beginPath();
  ctx.ellipse(518, 326, 372, 26, -0.035, 0, Math.PI * 2);
  const shG = ctx.createRadialGradient(490, 324, 85, 518, 326, 372);
  shG.addColorStop(0, 'rgba(0, 0, 0, 0.99)');
  shG.addColorStop(0.76, 'rgba(0, 0, 0, 0.88)');
  shG.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = shG;
  ctx.fill();
  ctx.restore();

  // 2. Underbody dark core & far-side rear wheel hint
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(184, 294);
  ctx.lineTo(418, 324);
  ctx.lineTo(824, 270);
  ctx.lineTo(862, 236);
  ctx.lineTo(192, 248);
  ctx.closePath();
  ctx.fillStyle = '#040507';
  ctx.fill();
  ctx.restore();

  // 3. Long, Low-Slung, Planted Sculpted Fastback GT Body Silhouette
  function traceGTBody() {
    ctx.beginPath();
    // Low sharp nose tip
    ctx.moveTo(154, 226);
    // Sculpted far-side fender crown -> flat sweeping hood
    ctx.bezierCurveTo(164, 194, 208, 172, 272, 163);
    ctx.bezierCurveTo(322, 156, 356, 154, 390, 152);
    // Shallow raked A-pillar -> fastback roof apex
    ctx.bezierCurveTo(446, 112, 516, 88, 610, 88);
    ctx.bezierCurveTo(684, 88, 744, 112, 798, 146);
    // Muscular rear haunch & subtle ducktail
    ctx.bezierCurveTo(828, 156, 858, 164, 876, 176);
    ctx.bezierCurveTo(885, 190, 887, 218, 883, 244);
    ctx.bezierCurveTo(880, 256, 870, 263, 854, 266);
    // Rear wheel arch cutout (tight, low stance)
    ctx.lineTo(846, 265);
    ctx.bezierCurveTo(846, 204, 828, 174, 800, 179);
    ctx.bezierCurveTo(772, 184, 754, 220, 752, 276);
    // Low planted side rocker sill
    ctx.lineTo(546, 314);
    // Front wheel arch cutout (tight tire-to-fender gap!)
    ctx.bezierCurveTo(550, 226, 524, 186, 480, 190);
    ctx.bezierCurveTo(436, 194, 412, 240, 410, 322);
    // Front aero winglet & low recessed splitter chin (flush with lower wheel)
    ctx.lineTo(354, 322);
    ctx.bezierCurveTo(304, 318, 226, 308, 166, 294);
    ctx.bezierCurveTo(154, 289, 150, 278, 153, 260);
    ctx.bezierCurveTo(153, 245, 152, 234, 154, 226);
    ctx.closePath();
  }

  ctx.save();
  traceGTBody();
  // Continuous base metallic coat
  const bodyBase = ctx.createLinearGradient(500, 88, 510, 324);
  bodyBase.addColorStop(0, pal.hi);
  bodyBase.addColorStop(0.24, pal.bright);
  bodyBase.addColorStop(0.46, pal.mid);
  bodyBase.addColorStop(0.68, pal.horizon);
  bodyBase.addColorStop(0.86, pal.dark);
  bodyBase.addColorStop(1, pal.deep);
  ctx.fillStyle = bodyBase;
  ctx.fill();
  ctx.clip();

  // --- Softbox Pass A: Feathered Studio Overhead Key Light across Hood & Shoulder ---
  ctx.save();
  ctx.filter = 'blur(13px)';
  const softHood = ctx.createLinearGradient(170, 148, 520, 228);
  softHood.addColorStop(0, pal.horizon);
  softHood.addColorStop(0.28, pal.hi);
  softHood.addColorStop(0.54, pal.spec);
  softHood.addColorStop(0.82, pal.bright);
  softHood.addColorStop(1, pal.mid);
  ctx.fillStyle = softHood;
  ctx.beginPath();
  ctx.moveTo(154, 222);
  ctx.bezierCurveTo(186, 178, 256, 158, 394, 154);
  ctx.bezierCurveTo(512, 156, 652, 150, 868, 172);
  ctx.bezierCurveTo(792, 196, 622, 206, 446, 212);
  ctx.bezierCurveTo(324, 232, 212, 236, 154, 222);
  ctx.closePath();
  ctx.fill();

  // --- Softbox Pass B: Dark Automotive Studio Horizon Reflection along Mid-Flank ---
  ctx.filter = 'blur(11px)';
  ctx.beginPath();
  ctx.moveTo(148, 238);
  ctx.bezierCurveTo(255, 250, 360, 246, 460, 222);
  ctx.bezierCurveTo(585, 212, 725, 204, 886, 208);
  ctx.lineTo(890, 260);
  ctx.bezierCurveTo(745, 266, 610, 286, 470, 302);
  ctx.bezierCurveTo(335, 312, 220, 302, 148, 286);
  ctx.closePath();
  const horG = ctx.createLinearGradient(520, 208, 520, 296);
  horG.addColorStop(0, pal.horizon);
  horG.addColorStop(0.45, pal.dark);
  horG.addColorStop(0.78, pal.mid);
  horG.addColorStop(1, pal.deep);
  ctx.fillStyle = horG;
  ctx.fill();

  // --- Softbox Pass C: Bright Lower Door Concavity & Muscular Fender Highlights ---
  ctx.filter = 'blur(9px)';
  ctx.beginPath();
  ctx.moveTo(548, 254);
  ctx.bezierCurveTo(632, 240, 710, 226, 760, 212);
  ctx.lineTo(752, 250);
  ctx.bezierCurveTo(690, 266, 616, 284, 546, 296);
  ctx.closePath();
  ctx.fillStyle = pal.bright;
  ctx.fill();

  // Sculpted front fender crown highlight
  ctx.beginPath();
  ctx.ellipse(478, 176, 98, 14, -0.05, 0, Math.PI * 2);
  ctx.fillStyle = pal.spec;
  ctx.fill();

  // Muscular rear haunch highlight
  ctx.beginPath();
  ctx.ellipse(800, 162, 66, 13, 0.14, 0, Math.PI * 2);
  ctx.fillStyle = pal.spec;
  ctx.fill();

  // Far-side front fender subtle sculpted crown
  ctx.beginPath();
  ctx.ellipse(244, 174, 62, 10, -0.32, 0, Math.PI * 2);
  ctx.fillStyle = pal.hi;
  ctx.fill();

  // Concave hood valley shadow between left and right fenders
  ctx.beginPath();
  ctx.moveTo(212, 210);
  ctx.bezierCurveTo(268, 184, 338, 168, 412, 162);
  ctx.lineTo(432, 176);
  ctx.bezierCurveTo(352, 186, 284, 204, 224, 220);
  ctx.closePath();
  ctx.fillStyle = 'rgba(18, 22, 30, 0.32)';
  ctx.fill();

  // Crisp bright nose-lip reflection just below lightbar
  ctx.filter = 'blur(5px)';
  ctx.beginPath();
  ctx.moveTo(162, 236);
  ctx.bezierCurveTo(240, 246, 326, 242, 404, 224);
  ctx.lineTo(392, 242);
  ctx.bezierCurveTo(318, 256, 236, 258, 164, 248);
  ctx.closePath();
  ctx.fillStyle = pal.bright;
  ctx.fill();
  ctx.restore(); // End blur passes

  // --- Crisp Sculpted Architectural Edges ---
  // Subtle hood clamshell shutline above lightbar
  ctx.beginPath();
  ctx.moveTo(162, 218);
  ctx.bezierCurveTo(234, 228, 326, 226, 416, 205);
  ctx.strokeStyle = 'rgba(6, 8, 12, 0.36)';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Front lower dark recessed aero intake mouth & carbon splitter
  ctx.beginPath();
  ctx.moveTo(158, 294);
  ctx.bezierCurveTo(186, 278, 282, 286, 344, 312);
  ctx.lineTo(368, 324);
  ctx.lineTo(154, 312);
  ctx.closePath();
  ctx.fillStyle = '#050609';
  ctx.fill();

  // Thin bright lower splitter blade catch-light
  ctx.beginPath();
  ctx.moveTo(164, 294);
  ctx.bezierCurveTo(214, 304, 284, 314, 348, 318);
  ctx.strokeStyle = pal.mid;
  ctx.lineWidth = 1.6;
  ctx.stroke();

  // Sculpted front-right aero chin winglet
  ctx.beginPath();
  ctx.moveTo(312, 302);
  ctx.bezierCurveTo(346, 293, 378, 291, 398, 313);
  ctx.bezierCurveTo(372, 319, 338, 317, 312, 302);
  ctx.closePath();
  const wg = ctx.createLinearGradient(312, 291, 398, 317);
  wg.addColorStop(0, pal.hi);
  wg.addColorStop(0.55, pal.bright);
  wg.addColorStop(1, pal.horizon);
  ctx.fillStyle = wg;
  ctx.fill();

  // Front air-curtain vertical crease sculpting into wheel arch
  ctx.beginPath();
  ctx.moveTo(356, 232);
  ctx.bezierCurveTo(376, 254, 392, 280, 404, 314);
  ctx.strokeStyle = 'rgba(6, 8, 12, 0.56)';
  ctx.lineWidth = 2.6;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(359, 232);
  ctx.bezierCurveTo(379, 254, 395, 280, 407, 314);
  ctx.strokeStyle = 'rgba(240, 246, 255, 0.24)';
  ctx.lineWidth = 1.1;
  ctx.stroke();

  // Sculpted lower side rocker carbon blade
  ctx.beginPath();
  ctx.moveTo(548, 298);
  ctx.lineTo(752, 256);
  ctx.lineTo(750, 278);
  ctx.lineTo(544, 316);
  ctx.closePath();
  ctx.fillStyle = '#08090d';
  ctx.fill();

  // Crisp bright highlight line above carbon rocker blade
  ctx.beginPath();
  ctx.moveTo(550, 296);
  ctx.bezierCurveTo(618, 282, 692, 266, 750, 252);
  ctx.strokeStyle = pal.bright;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Front fender side aero vent strake
  ctx.beginPath();
  ctx.moveTo(554, 206);
  ctx.lineTo(616, 198);
  ctx.lineTo(610, 205);
  ctx.lineTo(560, 212);
  ctx.closePath();
  ctx.fillStyle = '#07090d';
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(552, 206);
  ctx.lineTo(626, 197);
  ctx.strokeStyle = pal.rim;
  ctx.lineWidth = 1.3;
  ctx.stroke();

  // Fine hairline door panel seams & recessed flush handle
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.42)';
  ctx.lineWidth = 1.0;
  ctx.beginPath();
  ctx.moveTo(588, 160);
  ctx.bezierCurveTo(586, 204, 594, 254, 604, 296);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(732, 152);
  ctx.bezierCurveTo(740, 190, 740, 230, 732, 262);
  ctx.stroke();

  ctx.fillStyle = 'rgba(8, 10, 14, 0.52)';
  ctx.beginPath();
  ctx.roundRect(688, 182, 24, 3.8, 2);
  ctx.fill();

  // Rear haunch vignette shadow
  const rShad = ctx.createLinearGradient(826, 168, 886, 246);
  rShad.addColorStop(0, 'rgba(0,0,0,0)');
  rShad.addColorStop(1, 'rgba(0,0,0,0.62)');
  ctx.fillStyle = rShad;
  ctx.fillRect(820, 152, 70, 130);

  // Subtle finish tint
  ctx.fillStyle = pal.tint;
  ctx.fillRect(140, 80, 760, 260);
  ctx.restore(); // End body clip

  // 4. Sleek Low-Slung Smoked Greenhouse with Solid Brushed-Metal A-Pillar & Roof Cant Rail
  ctx.save();
  // Panoramic smoked windshield & dark glass roof
  ctx.beginPath();
  ctx.moveTo(396, 152);
  ctx.bezierCurveTo(450, 114, 518, 91, 610, 90);
  ctx.bezierCurveTo(634, 90, 650, 93, 660, 98);
  ctx.bezierCurveTo(622, 120, 602, 140, 592, 158);
  ctx.bezierCurveTo(522, 158, 456, 156, 396, 152);
  ctx.closePath();
  const wsG = ctx.createLinearGradient(440, 90, 590, 160);
  wsG.addColorStop(0, '#07090d');
  wsG.addColorStop(0.28, '#282f3a');
  wsG.addColorStop(0.5, '#4f5866');
  wsG.addColorStop(0.74, '#13171f');
  wsG.addColorStop(1, '#06080b');
  ctx.fillStyle = wsG;
  ctx.fill();

  // Subtle interior headrest silhouette through windshield
  ctx.fillStyle = 'rgba(6, 7, 10, 0.72)';
  ctx.beginPath();
  ctx.ellipse(562, 145, 18, 11, -0.08, 0, Math.PI * 2);
  ctx.fill();

  // Solid sculpted metallic A-pillar & fastback roof cant rail (eliminates double-line gap!)
  ctx.beginPath();
  ctx.moveTo(586, 158);
  ctx.bezierCurveTo(604, 124, 636, 94, 682, 91);
  ctx.bezierCurveTo(732, 90, 774, 114, 804, 144);
  ctx.lineTo(790, 144);
  ctx.bezierCurveTo(766, 122, 728, 102, 684, 102);
  ctx.bezierCurveTo(648, 103, 622, 127, 606, 156);
  ctx.closePath();
  const cantG = ctx.createLinearGradient(600, 92, 780, 150);
  cantG.addColorStop(0, pal.hi);
  cantG.addColorStop(0.45, pal.spec);
  cantG.addColorStop(1, pal.bright);
  ctx.fillStyle = cantG;
  ctx.fill();

  // Narrow, low-slung side teardrop DLO window nestled cleanly inside cant rail
  ctx.beginPath();
  ctx.moveTo(608, 154);
  ctx.bezierCurveTo(622, 128, 648, 104, 684, 103);
  ctx.bezierCurveTo(728, 102, 766, 120, 788, 138);
  ctx.bezierCurveTo(788, 144, 776, 149, 756, 151);
  ctx.bezierCurveTo(706, 154, 654, 156, 608, 154);
  ctx.closePath();
  const dloG = ctx.createLinearGradient(680, 102, 706, 156);
  dloG.addColorStop(0, '#464f5d');
  dloG.addColorStop(0.32, '#202630');
  dloG.addColorStop(0.64, '#090c11');
  dloG.addColorStop(1, '#141820');
  ctx.fillStyle = dloG;
  ctx.fill();

  // Dark B-pillar divider inside DLO
  ctx.beginPath();
  ctx.moveTo(698, 104);
  ctx.lineTo(710, 153);
  ctx.strokeStyle = 'rgba(5, 6, 9, 0.86)';
  ctx.lineWidth = 6.5;
  ctx.stroke();

  // Thin crisp lower window beltline trim
  ctx.beginPath();
  ctx.moveTo(606, 155);
  ctx.bezierCurveTo(654, 157, 706, 155, 760, 151);
  ctx.strokeStyle = pal.hi;
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // Sleek horizontal aero wing mirror blade
  ctx.beginPath();
  ctx.moveTo(614, 154);
  ctx.lineTo(658, 148);
  ctx.lineTo(661, 152);
  ctx.lineTo(614, 158);
  ctx.closePath();
  ctx.fillStyle = pal.hi;
  ctx.fill();
  ctx.restore();

  // 5. Tight Dark Wheel Arches + Planted Forged Dark-Gunmetal Wheels
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(480, 270, 68, 76, 0.04, Math.PI * 0.92, Math.PI * 2.08);
  ctx.fillStyle = '#030406';
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(801, 238, 48, 55, 0.04, Math.PI * 0.9, Math.PI * 2.1);
  ctx.fillStyle = '#030406';
  ctx.fill();
  ctx.restore();

  drawDarkroomWheel(ctx, 804, 244, 42, 50, isCarbon, isTrack);
  drawDarkroomWheel(ctx, 483, 274, 59, 69, isCarbon, isTrack);

  // Subtle metallic fender lip bevel over arches
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(480, 272, 68, 76, 0.04, Math.PI * 1.06, Math.PI * 1.92);
  ctx.strokeStyle = pal.rim;
  ctx.lineWidth = 1.3;
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(801, 240, 48, 54, 0.04, Math.PI * 1.06, Math.PI * 1.92);
  ctx.strokeStyle = pal.rim;
  ctx.lineWidth = 1.0;
  ctx.stroke();
  ctx.restore();

  // 6. Signature Crisp White-Cyan Continuous Matrix LED Lightbar
  ctx.save();
  const glowA = isTrack ? 1.0 : isStealth ? 0.55 : 0.92;

  // Recessed black headlamp slot
  ctx.beginPath();
  ctx.moveTo(152, 227);
  ctx.bezierCurveTo(222, 239, 318, 235, 418, 213);
  ctx.lineTo(410, 224);
  ctx.bezierCurveTo(316, 242, 222, 243, 153, 232);
  ctx.closePath();
  ctx.fillStyle = '#06080c';
  ctx.fill();

  ctx.globalCompositeOperation = 'screen';
  ctx.filter = 'blur(7px)';
  ctx.beginPath();
  ctx.moveTo(155, 228);
  ctx.bezierCurveTo(224, 240, 318, 236, 414, 214);
  ctx.strokeStyle = isTrack ? rgbaAccent(0.58 * glowA) : 'rgba(200, 232, 255, ' + (0.34 * glowA) + ')';
  ctx.lineWidth = isTrack ? 13 : 8;
  ctx.lineCap = 'round';
  ctx.stroke();

  ctx.filter = 'none';
  ctx.beginPath();
  ctx.moveTo(155, 228);
  ctx.bezierCurveTo(224, 240, 318, 236, 414, 214);
  ctx.strokeStyle = isTrack ? rgbaAccent(0.68 * glowA) : 'rgba(218, 242, 255, ' + (0.55 * glowA) + ')';
  ctx.lineWidth = 4.4;
  ctx.stroke();

  // Razor-sharp incandescent white LED blade
  ctx.beginPath();
  ctx.moveTo(156, 228);
  ctx.bezierCurveTo(224, 240, 318, 236, 413, 214);
  ctx.strokeStyle = 'rgba(252, 254, 255, ' + (0.98 * glowA) + ')';
  ctx.lineWidth = 2.3;
  ctx.stroke();

  // Outer-right matrix twin optical segments
  ctx.beginPath();
  ctx.moveTo(324, 226);
  ctx.lineTo(364, 219);
  ctx.moveTo(372, 218);
  ctx.lineTo(408, 211);
  ctx.strokeStyle = 'rgba(250, 253, 255, ' + (0.92 * glowA) + ')';
  ctx.lineWidth = 1.9;
  ctx.stroke();

  // Left nose specular glint
  const gl = ctx.createRadialGradient(159, 228, 0.5, 159, 228, isTrack ? 28 : 18);
  gl.addColorStop(0, 'rgba(255, 255, 255, ' + (0.85 * glowA) + ')');
  gl.addColorStop(0.4, isTrack ? rgbaAccent(0.35 * glowA) : 'rgba(200, 230, 255, 0.2)');
  gl.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(128, 196, 70, 70);

  // Subtle rear taillight ruby sliver
  ctx.beginPath();
  ctx.moveTo(872, 178);
  ctx.lineTo(881, 183);
  ctx.strokeStyle = 'rgba(255, 68, 78, 0.65)';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();
}

/* --------------------------------------------------------------------------
 * Renderer 2: Macro Plate 1 — Matrix Light (378 x 252)
 * Angular tapered laser-matrix blade in obsidian fender & woven carbon bumper
 * ------------------------------------------------------------------------ */
function renderMatrixLight(canvas) {
  const W = 378;
  const H = 252;
  const ctx = setupCanvas(canvas, W, H);

  // Base obsidian fender
  ctx.fillStyle = '#06070a';
  ctx.fillRect(0, 0, W, H);

  // Upper sculpted glossy obsidian hood & fender panel (with bright studio softbox highlight)
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(W, 0);
  ctx.lineTo(W, 182);
  ctx.lineTo(44, 64);
  ctx.lineTo(0, 140);
  ctx.closePath();
  const upG = ctx.createLinearGradient(0, 0, 260, 150);
  upG.addColorStop(0, '#5a616e');
  upG.addColorStop(0.16, '#232832');
  upG.addColorStop(0.42, '#0b0d12');
  upG.addColorStop(0.75, '#151921');
  upG.addColorStop(1, '#07080c');
  ctx.fillStyle = upG;
  ctx.fill();

  // Sharp fender character crease sweeping diagonally across upper right
  ctx.beginPath();
  ctx.moveTo(86, 0);
  ctx.bezierCurveTo(175, 42, 275, 86, 378, 128);
  ctx.strokeStyle = 'rgba(180, 194, 214, 0.25)';
  ctx.lineWidth = 1.6;
  ctx.stroke();
  ctx.restore();

  // Lower bumper panel with fine woven carbon-fiber twill texture
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(0, 118);
  ctx.lineTo(68, 142);
  ctx.lineTo(378, 206);
  ctx.lineTo(378, H);
  ctx.lineTo(0, H);
  ctx.closePath();
  const lowG = ctx.createLinearGradient(40, 130, 320, 252);
  lowG.addColorStop(0, '#181c24');
  lowG.addColorStop(0.45, '#0e1116');
  lowG.addColorStop(1, '#050609');
  ctx.fillStyle = lowG;
  ctx.fill();
  ctx.clip();

  // Fine micro carbon-fiber weave pattern
  ctx.globalAlpha = 0.34;
  for (let i = -H; i < W + H; i += 5) {
    ctx.beginPath();
    ctx.moveTo(i, 110);
    ctx.lineTo(i - 140, H);
    ctx.strokeStyle = (i % 10 === 0) ? '#2f3542' : '#050608';
    ctx.lineWidth = 2.0;
    ctx.stroke();
  }
  for (let y = 115; y < H; y += 6) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y + 48);
    ctx.strokeStyle = 'rgba(255,255,255,0.04)';
    ctx.lineWidth = 1;
    ctx.stroke();
  }
  ctx.restore();

  // Angular Sculpted Headlamp Outer Chamfered Chrome/Titanium Bezel
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(42, 66);
  ctx.bezierCurveTo(46, 56, 58, 54, 74, 59);
  ctx.bezierCurveTo(186, 92, 294, 134, 378, 178);
  ctx.lineTo(378, 198);
  ctx.bezierCurveTo(342, 206, 268, 194, 168, 168);
  ctx.bezierCurveTo(116, 154, 76, 144, 62, 128);
  ctx.bezierCurveTo(51, 114, 44, 86, 42, 66);
  ctx.closePath();
  const bezG = ctx.createLinearGradient(40, 56, 360, 202);
  bezG.addColorStop(0, '#eef4fc');
  bezG.addColorStop(0.28, '#7a8496');
  bezG.addColorStop(0.62, '#c8d4e4');
  bezG.addColorStop(1, '#4c5464');
  ctx.fillStyle = bezG;
  ctx.fill();

  // Inner dark recessed headlamp optical chamber
  ctx.beginPath();
  ctx.moveTo(50, 72);
  ctx.bezierCurveTo(53, 64, 62, 63, 76, 68);
  ctx.bezierCurveTo(182, 99, 286, 138, 368, 180);
  ctx.bezierCurveTo(352, 194, 276, 188, 174, 162);
  ctx.bezierCurveTo(122, 148, 84, 138, 70, 122);
  ctx.bezierCurveTo(59, 108, 52, 86, 50, 72);
  ctx.closePath();
  const recG = ctx.createLinearGradient(55, 68, 340, 188);
  recG.addColorStop(0, '#070a0f');
  recG.addColorStop(0.45, '#121720');
  recG.addColorStop(0.8, '#283342');
  recG.addColorStop(1, '#586678');
  ctx.fillStyle = recG;
  ctx.fill();
  ctx.clip();

  // Sculpted frosted metallic lower optical reflector tray inside lens
  ctx.beginPath();
  ctx.moveTo(68, 114);
  ctx.bezierCurveTo(156, 146, 258, 170, 368, 182);
  ctx.lineTo(372, 202);
  ctx.lineTo(64, 148);
  ctx.closePath();
  const refG = ctx.createLinearGradient(75, 118, 340, 188);
  refG.addColorStop(0, 'rgba(130, 146, 168, 0.42)');
  refG.addColorStop(0.55, 'rgba(195, 214, 236, 0.56)');
  refG.addColorStop(1, 'rgba(225, 238, 252, 0.72)');
  ctx.fillStyle = refG;
  ctx.fill();

  // Fine horizontal & vertical micro-prism crystal ribs along the LED matrix bar
  for (let i = 0; i < 42; i++) {
    const t = i / 41;
    const x = 58 + t * 276;
    const y = 84 + t * 88;
    ctx.beginPath();
    ctx.moveTo(x, y - 9);
    ctx.lineTo(x - 4, y + 11);
    ctx.strokeStyle = i % 2 === 0 ? 'rgba(230, 245, 255, 0.55)' : 'rgba(110, 165, 215, 0.25)';
    ctx.lineWidth = 1.4;
    ctx.stroke();
  }

  // Crisp upper angular segmented matrix blocks
  for (let i = 0; i < 12; i++) {
    const t = i / 11;
    const x = 66 + t * 238;
    const y = 78 + t * 76;
    ctx.fillStyle = 'rgba(215, 235, 252, 0.28)';
    ctx.fillRect(x, y, 11, 4);
  }

  // Volumetric cool-white + subtle ice-cyan LED bloom (screen composite)
  ctx.globalCompositeOperation = 'screen';
  ctx.filter = 'blur(8px)';
  ctx.beginPath();
  ctx.moveTo(58, 86);
  ctx.bezierCurveTo(148, 116, 242, 146, 336, 174);
  ctx.strokeStyle = rgbaAccent(0.52);
  ctx.lineWidth = 18;
  ctx.lineCap = 'round';
  ctx.stroke();

  ctx.filter = 'none';
  ctx.beginPath();
  ctx.moveTo(58, 86);
  ctx.bezierCurveTo(148, 116, 242, 146, 334, 174);
  ctx.strokeStyle = 'rgba(215, 242, 255, 0.85)';
  ctx.lineWidth = 7.5;
  ctx.stroke();

  // Razor-sharp crystalline white laser filament
  ctx.beginPath();
  ctx.moveTo(58, 86);
  ctx.bezierCurveTo(148, 116, 242, 146, 332, 174);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3.2;
  ctx.stroke();

  // Secondary parallel crisp specular edge
  ctx.beginPath();
  ctx.moveTo(64, 96);
  ctx.bezierCurveTo(154, 125, 246, 154, 326, 178);
  ctx.strokeStyle = 'rgba(235, 248, 255, 0.85)';
  ctx.lineWidth = 1.3;
  ctx.stroke();

  // Bright optical crystal glint at inner-left corner
  const gl = ctx.createRadialGradient(66, 86, 1, 66, 86, 28);
  gl.addColorStop(0, 'rgba(255,255,255,0.95)');
  gl.addColorStop(0.35, rgbaAccent(0.45));
  gl.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(36, 56, 62, 62);
  ctx.restore();

  // Glossy polycarbonate cover top edge highlight
  ctx.beginPath();
  ctx.moveTo(46, 64);
  ctx.bezierCurveTo(50, 56, 60, 55, 76, 60);
  ctx.bezierCurveTo(186, 93, 294, 134, 376, 178);
  ctx.strokeStyle = 'rgba(244, 249, 255, 0.72)';
  ctx.lineWidth = 1.3;
  ctx.stroke();
}

/* --------------------------------------------------------------------------
 * Renderer 3: Macro Plate 2 — Ceramic Brake (378 x 252)
 * Dramatic tight macro: forged 5-twin-spoke Y-wheel, cross-drilled rotor & 6-piston caliper
 * ------------------------------------------------------------------------ */
function renderCeramicBrake(canvas) {
  const W = 378;
  const H = 252;
  const ctx = setupCanvas(canvas, W, H);
  const cx = W * 0.5;
  const cy = H * 0.5;
  const R = 132; // Slightly crops top/bottom for authentic automotive macro scale!

  ctx.fillStyle = '#050609';
  ctx.fillRect(0, 0, W, H);

  // Subtle darkroom backdrop glow
  const bg = ctx.createRadialGradient(cx, cy, 45, cx, cy, 200);
  bg.addColorStop(0, 'rgba(58, 66, 78, 0.3)');
  bg.addColorStop(1, 'rgba(4, 5, 8, 1)');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Outer low-profile tire sidewall (dramatically cropped at top & bottom)
  ctx.beginPath();
  ctx.arc(cx, cy, R * 1.18, 0, Math.PI * 2);
  const tireG = ctx.createRadialGradient(cx, cy, R * 0.9, cx, cy, R * 1.18);
  tireG.addColorStop(0, '#07080b');
  tireG.addColorStop(0.32, '#22262f');
  tireG.addColorStop(0.68, '#171a21');
  tireG.addColorStop(0.92, '#262b34');
  tireG.addColorStop(1, '#08090c');
  ctx.fillStyle = tireG;
  ctx.fill();

  // Subtle tire sidewall contour grooves
  for (const mult of [1.04, 1.11]) {
    ctx.beginPath();
    ctx.arc(cx, cy, R * mult, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,255,255,0.065)';
    ctx.lineWidth = 1.1;
    ctx.stroke();
  }

  // Deep inner wheel barrel
  ctx.beginPath();
  ctx.arc(cx, cy, R * 0.94, 0, Math.PI * 2);
  ctx.fillStyle = '#080a0e';
  ctx.fill();

  // Carbon-Ceramic Brake Rotor (dense matte graphite texture)
  const rDisc = R * 0.78;
  ctx.beginPath();
  ctx.arc(cx, cy, rDisc, 0, Math.PI * 2);
  const rotorG = ctx.createRadialGradient(cx - 20, cy - 24, 14, cx, cy, rDisc);
  rotorG.addColorStop(0, '#3e444f');
  rotorG.addColorStop(0.55, '#2b3038');
  rotorG.addColorStop(0.88, '#363c46');
  rotorG.addColorStop(1, '#1c2027');
  ctx.fillStyle = rotorG;
  ctx.fill();

  // Concentric brushed rotor wear rings
  for (let rr = 42; rr < rDisc - 3; rr += 5) {
    ctx.beginPath();
    ctx.arc(cx, cy, rr, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,255,255,0.032)';
    ctx.lineWidth = 0.8;
    ctx.stroke();
  }

  // Dense spiral cross-drilled cooling holes (24 radial groups x 5 holes)
  for (let i = 0; i < 24; i++) {
    const baseA = (i / 24) * Math.PI * 2;
    for (let j = 0; j < 4; j++) {
      const rr = 48 + j * 13;
      const a = baseA + j * 0.085;
      const hx = cx + Math.cos(a) * rr;
      const hy = cy + Math.sin(a) * rr;
      ctx.beginPath();
      ctx.arc(hx, hy, 1.9, 0, Math.PI * 2);
      ctx.fillStyle = '#07080c';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(hx - 0.35, hy - 0.35, 1.9, Math.PI * 0.9, Math.PI * 1.8);
      ctx.strokeStyle = 'rgba(210, 222, 240, 0.22)';
      ctx.lineWidth = 0.6;
      ctx.stroke();
    }
  }

  // Rotor floating hat & bobbin ring
  ctx.beginPath();
  ctx.arc(cx, cy, 42, 0, Math.PI * 2);
  ctx.fillStyle = '#181c23';
  ctx.fill();
  ctx.strokeStyle = 'rgba(200,212,230,0.16)';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Chunky Sculpted 6-Piston Monoblock Brake Caliper on Right Arc
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, rDisc + 8, -0.86, 0.86);
  ctx.arc(cx, cy, rDisc - 32, 0.78, -0.78, true);
  ctx.closePath();
  const calG = ctx.createLinearGradient(cx + 55, cy - 75, cx + 108, cy + 75);
  calG.addColorStop(0, '#5d6574');
  calG.addColorStop(0.28, '#383e4a');
  calG.addColorStop(0.62, '#22262f');
  calG.addColorStop(1, '#4a5260');
  ctx.fillStyle = calG;
  ctx.fill();
  ctx.strokeStyle = 'rgba(220, 232, 248, 0.3)';
  ctx.lineWidth = 1.3;
  ctx.stroke();

  // Sculpted piston bosses & caliper bridge ribs
  for (const ang of [-0.46, 0, 0.46]) {
    const px = cx + Math.cos(ang) * (rDisc - 12);
    const py = cy + Math.sin(ang) * (rDisc - 12);
    ctx.beginPath();
    ctx.arc(px, py, 7.5, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(12, 14, 19, 0.45)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(210, 224, 242, 0.2)';
    ctx.lineWidth = 1;
    ctx.stroke();
  }
  ctx.restore();

  // Forged 5-Twin-Spoke Architectural Y-Wheel (Machined Faceted Polygon Spokes!)
  ctx.save();
  // Outer forged rim barrel lip
  ctx.beginPath();
  ctx.arc(cx, cy, R * 0.94, 0, Math.PI * 2);
  ctx.arc(cx, cy, R * 0.85, 0, Math.PI * 2, true);
  const rimG = ctx.createLinearGradient(cx, cy - R, cx, cy + R);
  rimG.addColorStop(0, '#d0d8e4');
  rimG.addColorStop(0.35, '#6b7382');
  rimG.addColorStop(0.7, '#9ba4b2');
  rimG.addColorStop(1, '#393f4b');
  ctx.fillStyle = rimG;
  ctx.fill('evenodd');

  // Inner lip specular ring
  ctx.beginPath();
  ctx.arc(cx, cy, R * 0.935, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(240, 247, 255, 0.42)';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // 5 Architectural Split Y-Spokes (drawn as crisp tapered polygons)
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2 + Math.PI / 5;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(a);

    // Draw symmetric Y-spoke pointing along +X axis
    // Dark chamfer backing
    ctx.beginPath();
    ctx.moveTo(22, -7.5);
    ctx.lineTo(54, -7.5);
    ctx.lineTo(106, -34);
    ctx.lineTo(116, -24);
    ctx.lineTo(66, 0);
    ctx.lineTo(116, 24);
    ctx.lineTo(106, 34);
    ctx.lineTo(54, 7.5);
    ctx.lineTo(22, 7.5);
    ctx.closePath();
    ctx.fillStyle = '#222630';
    ctx.fill();

    // Brushed titanium front spoke face
    ctx.beginPath();
    ctx.moveTo(24, -5.5);
    ctx.lineTo(55, -5.8);
    ctx.lineTo(108, -31.5);
    ctx.lineTo(114, -25.5);
    ctx.lineTo(63, 0);
    ctx.lineTo(114, 25.5);
    ctx.lineTo(108, 31.5);
    ctx.lineTo(55, 5.8);
    ctx.lineTo(24, 5.5);
    ctx.closePath();
    const spG = ctx.createLinearGradient(24, -26, 114, 26);
    spG.addColorStop(0, '#a6b0bf');
    spG.addColorStop(0.45, '#727b8b');
    spG.addColorStop(0.75, '#c4cddb');
    spG.addColorStop(1, '#5d6574');
    ctx.fillStyle = spG;
    ctx.fill();
    ctx.strokeStyle = 'rgba(240, 246, 255, 0.36)';
    ctx.lineWidth = 0.9;
    ctx.stroke();

    // Weight-saving machined center channel groove in stem
    ctx.beginPath();
    ctx.moveTo(32, -2);
    ctx.lineTo(56, -2);
    ctx.lineTo(56, 2);
    ctx.lineTo(32, 2);
    ctx.closePath();
    ctx.fillStyle = '#141820';
    ctx.fill();

    ctx.restore();
  }

  // Sculpted Center Hub with 5 Recessed Lug Pockets
  ctx.beginPath();
  ctx.arc(cx, cy, 34, 0, Math.PI * 2);
  const hubG = ctx.createRadialGradient(cx - 10, cy - 10, 4, cx, cy, 34);
  hubG.addColorStop(0, '#96a0b0');
  hubG.addColorStop(0.6, '#484f5d');
  hubG.addColorStop(1, '#20242d');
  ctx.fillStyle = hubG;
  ctx.fill();
  ctx.strokeStyle = 'rgba(230, 240, 252, 0.25)';
  ctx.lineWidth = 1;
  ctx.stroke();

  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    const lx = cx + Math.cos(a) * 24;
    const ly = cy + Math.sin(a) * 24;
    ctx.beginPath();
    ctx.arc(lx, ly, 5.6, 0, Math.PI * 2);
    ctx.fillStyle = '#0c0e14';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(lx, ly, 3.0, 0, Math.PI * 2);
    ctx.fillStyle = '#7e8898';
    ctx.fill();
  }

  // Machined Center Cap
  ctx.beginPath();
  ctx.arc(cx, cy, 16.5, 0, Math.PI * 2);
  const capG = ctx.createLinearGradient(cx - 14, cy - 14, cx + 14, cy + 14);
  capG.addColorStop(0, '#8d96a6');
  capG.addColorStop(0.5, '#464d5a');
  capG.addColorStop(1, '#1d212a');
  ctx.fillStyle = capG;
  ctx.fill();
  ctx.strokeStyle = 'rgba(235, 244, 255, 0.45)';
  ctx.lineWidth = 1.1;
  ctx.stroke();

  // Tire valve stem at 6 o'clock
  ctx.fillStyle = '#9aa4b4';
  ctx.fillRect(cx - 2, cy + R * 0.85, 4, 9);
  ctx.restore();
}

/* --------------------------------------------------------------------------
 * Renderer 4: Macro Plate 3 — Minimalist Cockpit (378 x 252)
 * Rich cylindrical leather steering wheel, panoramic HUD, sculpted center console
 * ------------------------------------------------------------------------ */
function renderCockpit(canvas) {
  const W = 378;
  const H = 252;
  const ctx = setupCanvas(canvas, W, H);

  ctx.fillStyle = '#06070a';
  ctx.fillRect(0, 0, W, H);

  // Smoked Windshield with subtle soft studio skylight
  ctx.beginPath();
  ctx.moveTo(46, 0);
  ctx.lineTo(378, 0);
  ctx.lineTo(378, 86);
  ctx.lineTo(74, 84);
  ctx.closePath();
  const glG = ctx.createRadialGradient(210, 42, 16, 210, 42, 190);
  glG.addColorStop(0, '#2a313e');
  glG.addColorStop(0.6, '#161b23');
  glG.addColorStop(1, '#090b10');
  ctx.fillStyle = glG;
  ctx.fill();

  // Left A-pillar & side window glass
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(52, 0);
  ctx.lineTo(78, 90);
  ctx.lineTo(52, 134);
  ctx.lineTo(0, 142);
  ctx.closePath();
  const apG = ctx.createLinearGradient(0, 0, 74, 120);
  apG.addColorStop(0, '#0d1016');
  apG.addColorStop(0.55, '#252b36');
  apG.addColorStop(1, '#0c0e14');
  ctx.fillStyle = apG;
  ctx.fill();

  // Sculpted Left Door Panel & Armrest
  ctx.beginPath();
  ctx.moveTo(0, 134);
  ctx.lineTo(58, 124);
  ctx.lineTo(66, 206);
  ctx.lineTo(24, 252);
  ctx.lineTo(0, 252);
  ctx.closePath();
  const dpG = ctx.createLinearGradient(0, 130, 62, 220);
  dpG.addColorStop(0, '#363d4b');
  dpG.addColorStop(0.42, '#1b2028');
  dpG.addColorStop(1, '#090b0f');
  ctx.fillStyle = dpG;
  ctx.fill();

  // Upper Wrapped-Leather Dashboard Wing
  ctx.beginPath();
  ctx.moveTo(60, 92);
  ctx.bezierCurveTo(154, 80, 286, 80, 378, 86);
  ctx.lineTo(378, 114);
  ctx.lineTo(54, 114);
  ctx.closePath();
  const dtG = ctx.createLinearGradient(200, 80, 200, 116);
  dtG.addColorStop(0, '#535c6b');
  dtG.addColorStop(0.32, '#2d333f');
  dtG.addColorStop(0.85, '#12161d');
  dtG.addColorStop(1, '#080a0e');
  ctx.fillStyle = dtG;
  ctx.fill();

  // Recessed Panoramic Horizon Cluster Display
  ctx.fillStyle = '#04060a';
  ctx.fillRect(62, 110, 316, 21);
  // Subtle micro-instrument line & glowing horizon ticks
  const hudG = ctx.createLinearGradient(112, 120, 344, 120);
  hudG.addColorStop(0, 'rgba(0,0,0,0)');
  hudG.addColorStop(0.24, rgbaAccent(0.6));
  hudG.addColorStop(0.5, 'rgba(225, 244, 255, 0.8)');
  hudG.addColorStop(0.78, rgbaAccent(0.38));
  hudG.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = hudG;
  ctx.fillRect(112, 120, 232, 2.2);

  // Subtle cove ambient glow
  const cove = ctx.createRadialGradient(178, 120, 4, 178, 120, 88);
  cove.addColorStop(0, rgbaAccent(0.24));
  cove.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = cove;
  ctx.fillRect(88, 108, 185, 24);

  // Sculpted Brushed-Metal Dashboard Trim Bar + Lower Dash
  ctx.beginPath();
  ctx.moveTo(54, 131);
  ctx.lineTo(378, 131);
  ctx.lineTo(378, 158);
  ctx.lineTo(60, 160);
  ctx.closePath();
  const dbG = ctx.createLinearGradient(200, 131, 200, 160);
  dbG.addColorStop(0, '#6a7485');
  dbG.addColorStop(0.16, '#363d4a');
  dbG.addColorStop(0.65, '#151921');
  dbG.addColorStop(1, '#08090d');
  ctx.fillStyle = dbG;
  ctx.fill();

  // Center roof headliner & slim rearview mirror silhouette at top of windshield
  ctx.beginPath();
  ctx.moveTo(46, 0);
  ctx.lineTo(378, 0);
  ctx.lineTo(378, 12);
  ctx.bezierCurveTo(280, 18, 140, 18, 52, 10);
  ctx.closePath();
  ctx.fillStyle = '#07090d';
  ctx.fill();

  // Flowing Center Console Tunnel + Recessed Wireless Tray + Leather Armrest
  ctx.beginPath();
  ctx.moveTo(246, 158);
  ctx.lineTo(312, 158);
  ctx.lineTo(378, 224);
  ctx.lineTo(378, 252);
  ctx.lineTo(270, 252);
  ctx.closePath();
  const ccG = ctx.createLinearGradient(258, 158, 354, 252);
  ccG.addColorStop(0, '#2e3440');
  ccG.addColorStop(0.35, '#1b1f28');
  ccG.addColorStop(0.75, '#3b4250');
  ccG.addColorStop(1, '#20242e');
  ctx.fillStyle = ccG;
  ctx.fill();

  // Recessed console tray
  ctx.beginPath();
  ctx.moveTo(262, 170);
  ctx.lineTo(304, 170);
  ctx.lineTo(334, 212);
  ctx.lineTo(282, 212);
  ctx.closePath();
  ctx.fillStyle = '#0d1016';
  ctx.fill();
  ctx.strokeStyle = 'rgba(210, 224, 242, 0.28)';
  ctx.lineWidth = 1.1;
  ctx.stroke();

  // Padded center armrest cushion bottom-right
  ctx.beginPath();
  ctx.moveTo(286, 218);
  ctx.lineTo(342, 218);
  ctx.lineTo(372, 252);
  ctx.lineTo(298, 252);
  ctx.closePath();
  const armG = ctx.createLinearGradient(286, 218, 348, 252);
  armG.addColorStop(0, '#444c5a');
  armG.addColorStop(0.5, '#252a34');
  armG.addColorStop(1, '#14181f');
  ctx.fillStyle = armG;
  ctx.fill();
  ctx.strokeStyle = 'rgba(220, 232, 248, 0.22)';
  ctx.lineWidth = 1;
  ctx.stroke();

  // --- Center Foreground: 3D Padded Leather GT Steering Wheel ---
  const wx = 178;
  const wy = 142;
  const wR = 71;

  // Ambient shadow cast behind wheel
  ctx.save();
  ctx.filter = 'blur(8px)';
  ctx.beginPath();
  ctx.arc(wx, wy + 7, wR + 4, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(0,0,0,0.75)';
  ctx.lineWidth = 16;
  ctx.stroke();
  ctx.restore();

  // Lower vertical brushed-metal twin-spoke
  ctx.beginPath();
  ctx.moveTo(wx - 19, wy + 20);
  ctx.lineTo(wx - 13, wy + wR - 2);
  ctx.lineTo(wx + 13, wy + wR - 2);
  ctx.lineTo(wx + 19, wy + 20);
  ctx.closePath();
  const lowSp = ctx.createLinearGradient(wx - 18, wy + 20, wx + 18, wy + wR);
  lowSp.addColorStop(0, '#6a7484');
  lowSp.addColorStop(0.5, '#2f3542');
  lowSp.addColorStop(1, '#586170');
  ctx.fillStyle = lowSp;
  ctx.fill();

  // Trapezoid cutout inside lower spoke
  ctx.beginPath();
  ctx.moveTo(wx - 9, wy + 34);
  ctx.lineTo(wx - 6, wy + wR - 10);
  ctx.lineTo(wx + 6, wy + wR - 10);
  ctx.lineTo(wx + 9, wy + 34);
  ctx.closePath();
  ctx.fillStyle = '#07090d';
  ctx.fill();
  ctx.strokeStyle = 'rgba(215, 228, 244, 0.25)';
  ctx.lineWidth = 0.9;
  ctx.stroke();

  // Horizontal sculpted thumb-bolster spokes
  for (const dir of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(wx + dir * 24, wy - 10);
    ctx.lineTo(wx + dir * (wR - 3), wy - 13);
    ctx.lineTo(wx + dir * (wR - 3), wy + 9);
    ctx.lineTo(wx + dir * 24, wy + 13);
    ctx.closePath();
    const hsG = ctx.createLinearGradient(wx, wy - 13, wx, wy + 13);
    hsG.addColorStop(0, '#545d6c');
    hsG.addColorStop(0.45, '#1e222b');
    hsG.addColorStop(1, '#313744');
    ctx.fillStyle = hsG;
    ctx.fill();

    // Machined metallic haptic scroll roller
    ctx.fillStyle = 'rgba(210, 224, 240, 0.45)';
    ctx.beginPath();
    ctx.roundRect(wx + (dir > 0 ? 36 : -54), wy - 3, 18, 4.5, 2.2);
    ctx.fill();
  }

  // Cylindrical 3D Leather Rim (layered strokes for genuine tubular lighting!)
  ctx.beginPath();
  ctx.arc(wx, wy, wR, 0, Math.PI * 2);
  const rimBase = ctx.createLinearGradient(wx, wy - wR, wx, wy + wR);
  rimBase.addColorStop(0, '#4e5665');
  rimBase.addColorStop(0.35, '#212630');
  rimBase.addColorStop(0.75, '#12161c');
  rimBase.addColorStop(1, '#2b313d');
  ctx.strokeStyle = rimBase;
  ctx.lineWidth = 15;
  ctx.stroke();

  // Tubular leather mid-sheen
  ctx.beginPath();
  ctx.arc(wx, wy - 1.5, wR, Math.PI * 1.05, Math.PI * 1.95);
  ctx.strokeStyle = 'rgba(175, 188, 208, 0.32)';
  ctx.lineWidth = 6.5;
  ctx.lineCap = 'round';
  ctx.stroke();

  // Crisp top specular highlight along leather crown
  ctx.beginPath();
  ctx.arc(wx, wy - 3.2, wR, Math.PI * 1.18, Math.PI * 1.82);
  ctx.strokeStyle = 'rgba(235, 244, 255, 0.52)';
  ctx.lineWidth = 2.0;
  ctx.stroke();

  // Subtle lower rim bounce catch-light
  ctx.beginPath();
  ctx.arc(wx, wy + 2.5, wR, Math.PI * 0.2, Math.PI * 0.8);
  ctx.strokeStyle = 'rgba(165, 178, 198, 0.22)';
  ctx.lineWidth = 2.2;
  ctx.stroke();

  // Minimalist Circular Steering Hub / Airbag Boss
  ctx.beginPath();
  ctx.arc(wx, wy + 2, 26.5, 0, Math.PI * 2);
  const bossG = ctx.createRadialGradient(wx - 7, wy - 7, 3, wx, wy + 2, 28);
  bossG.addColorStop(0, '#464e5d');
  bossG.addColorStop(0.55, '#1c2028');
  bossG.addColorStop(1, '#0c0e13');
  ctx.fillStyle = bossG;
  ctx.fill();

  // Satin titanium boss bezel ring
  ctx.beginPath();
  ctx.arc(wx, wy + 2, 23.5, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(218, 228, 244, 0.45)';
  ctx.lineWidth = 1.4;
  ctx.stroke();
}

/* --------------------------------------------------------------------------
 * Renderer 5: 3D 800V Skateboard EV Chassis Cutaway (650 x 487)
 * Precision-framed, cast-aluminum dual motors, helical coilovers, ribbed deck & glowing HV spine
 * ------------------------------------------------------------------------ */
function renderChassis(canvas, dynMode) {
  const W = 650;
  const H = 487;
  const ctx = setupCanvas(canvas, W, H);

  ctx.fillStyle = '#030304';
  ctx.fillRect(0, 0, W, H);

  // Subtle studio floor softbox reflection beneath skateboard
  ctx.save();
  ctx.translate(332, 266);
  ctx.rotate(-0.46);
  ctx.beginPath();
  ctx.ellipse(0, 0, 290, 128, 0, 0, Math.PI * 2);
  const flPool = ctx.createRadialGradient(0, 0, 35, 0, 0, 290);
  flPool.addColorStop(0, 'rgba(62, 70, 84, 0.36)');
  flPool.addColorStop(0.55, 'rgba(24, 28, 36, 0.22)');
  flPool.addColorStop(1, 'rgba(3, 3, 4, 0)');
  ctx.fillStyle = flPool;
  ctx.fill();

  // Tight contact shadow directly beneath chassis
  ctx.beginPath();
  ctx.ellipse(0, 12, 242, 92, 0, 0, Math.PI * 2);
  const sh = ctx.createRadialGradient(0, 12, 40, 0, 12, 242);
  sh.addColorStop(0, 'rgba(0,0,0,0.92)');
  sh.addColorStop(0.7, 'rgba(0,0,0,0.65)');
  sh.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = sh;
  ctx.fill();
  ctx.restore();

  // Well-framed isometric projection so entire front-to-rear skateboard sits cleanly inside 650x487 with darkroom margin!
  const ox = 332;
  const oy = 250;
  function iso(x, y, z) {
    const px = ox + x * 114 + y * 78;
    const py = oy - x * 62 + y * 46 - z * 34;
    return [px, py];
  }

  function poly(pts, fill, stroke, lw) {
    ctx.beginPath();
    pts.forEach((p, idx) => {
      const [x, y] = iso(p[0], p[1], p[2]);
      if (idx === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 0.9; ctx.stroke(); }
  }

  function isoBox(x0, x1, y0, y1, z0, z1, cTop, cLeft, cRight, edge) {
    poly([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], cRight, edge, 0.75);
    poly([[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]], cLeft, edge, 0.75);
    poly([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], cTop, edge, 0.85);
  }

  function isoLine(p1, p2, color, lw) {
    const [x1, y1] = iso(p1[0], p1[1], p1[2]);
    const [x2, y2] = iso(p2[0], p2[1], p2[2]);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = color;
    ctx.lineWidth = lw;
    ctx.lineCap = 'round';
    ctx.stroke();
  }

  function drawSuspensionCorner(cx, cy, isFront) {
    const sgn = cy > 0 ? 1 : -1;
    const inY = cy - sgn * 0.42;
    const isCh = dynMode === 'chassis';
    const armCol = isCh ? rgbaAccent(0.85) : '#8b95a5';

    // Lower & upper double-wishbone A-arms
    isoLine([cx - 0.16, inY, -0.08], [cx, cy, -0.04], '#4b5362', 4.4);
    isoLine([cx + 0.16, inY, -0.08], [cx, cy, -0.04], '#4b5362', 4.4);
    isoLine([cx - 0.14, inY, 0.18], [cx, cy - sgn * 0.05, 0.22], armCol, 3.0);
    isoLine([cx + 0.14, inY, 0.18], [cx, cy - sgn * 0.05, 0.22], armCol, 3.0);

    // Half-shaft drive axle to electric motor
    isoLine([cx, inY - sgn * 0.12, 0.04], [cx, cy, 0.04], '#677080', 3.4);

    // Cast aluminum shock tower & helical coilover damper
    const [bx, by] = iso(cx, cy - sgn * 0.08, 0.08);
    const [tx, ty] = iso(cx, cy - sgn * 0.22, 0.72);
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.lineTo(tx, ty);
    ctx.strokeStyle = '#363d49';
    ctx.lineWidth = 7;
    ctx.stroke();
    // Drawn helical coil rings
    for (let k = 1; k <= 5; k++) {
      const t = k / 6;
      const sx = bx + (tx - bx) * t;
      const sy = by + (ty - by) * t;
      ctx.beginPath();
      ctx.moveTo(sx - 5.5, sy - 2);
      ctx.lineTo(sx + 5.5, sy + 2);
      ctx.strokeStyle = '#a8b2c2';
      ctx.lineWidth = 2.0;
      ctx.stroke();
    }
    // Top strut mount ring
    ctx.beginPath();
    ctx.ellipse(tx, ty, 11, 6.5, -0.2, 0, Math.PI * 2);
    ctx.fillStyle = '#9aa4b4';
    ctx.fill();
    ctx.strokeStyle = '#252a34';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(tx, ty, 5, 3, -0.2, 0, Math.PI * 2);
    ctx.fillStyle = '#181c24';
    ctx.fill();

    // Brake Rotor + Caliper Upright Assembly (3D Perspective Ellipse)
    const [hx, hy] = iso(cx, cy + sgn * 0.04, 0.02);
    ctx.save();
    ctx.translate(hx, hy);
    ctx.rotate(0.42);

    // Rotor dark backing
    ctx.beginPath();
    ctx.ellipse(2, 2, isFront ? 23 : 20, isFront ? 33 : 29, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#12151c';
    ctx.fill();

    // Machined cross-drilled rotor face
    ctx.beginPath();
    ctx.ellipse(0, 0, isFront ? 22 : 19, isFront ? 32 : 28, 0, 0, Math.PI * 2);
    const rg = ctx.createLinearGradient(-18, -28, 18, 28);
    rg.addColorStop(0, '#727b8a');
    rg.addColorStop(0.45, '#303642');
    rg.addColorStop(0.85, '#596170');
    rg.addColorStop(1, '#1e222b');
    ctx.fillStyle = rg;
    ctx.fill();
    ctx.strokeStyle = isCh ? rgbaAccent(0.8) : 'rgba(220,232,248,0.4)';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Caliper hugging front-upper arc
    ctx.beginPath();
    ctx.ellipse(0, 0, isFront ? 21 : 18, isFront ? 30 : 26, 0, -1.1, 0.35);
    ctx.strokeStyle = '#6c7585';
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.stroke();

    // Center wheel hub + 5 lug studs
    ctx.beginPath();
    ctx.ellipse(0, 0, 9, 13, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#252a34';
    ctx.fill();
    ctx.strokeStyle = '#9aa4b4';
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.restore();
  }

  function drawCastMotor(mx) {
    const is800 = dynMode === 'v800';
    // Cylindrical concentric cast-aluminum electric drive drum (layered ellipses along Y axis!)
    for (let i = -8; i <= 8; i++) {
      const yy = i * 0.042;
      const [px, py] = iso(mx, yy, 0.14);
      const radX = (Math.abs(i) === 8) ? 14 : 21;
      const radY = (Math.abs(i) === 8) ? 18 : 26;
      ctx.beginPath();
      ctx.ellipse(px, py, radX, radY, 0.45, 0, Math.PI * 2);
      const isFin = (i % 2 === 0);
      const mg = ctx.createLinearGradient(px - 18, py - 24, px + 18, py + 24);
      mg.addColorStop(0, isFin ? '#c0c9d6' : '#737c8c');
      mg.addColorStop(0.5, isFin ? '#646d7d' : '#393f4b');
      mg.addColorStop(1, '#1e222b');
      ctx.fillStyle = mg;
      ctx.fill();
      if (isFin) {
        ctx.strokeStyle = 'rgba(235, 244, 255, 0.28)';
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }
    }

    // Precision SiC Power Inverter Housing atop motor
    isoBox(
      mx - 0.13, mx + 0.13, -0.22, 0.22, 0.36, 0.50,
      is800 ? '#cddbf0' : '#aeb7c6',
      '#586170', '#353c48',
      is800 ? rgbaAccent(0.8) : 'rgba(235, 244, 255, 0.35)'
    );
  }

  // 1. Far-side corners (painter's order: y < 0)
  drawSuspensionCorner(1.20, -0.82, false);
  drawSuspensionCorner(-1.12, -0.82, true);

  // 2. Rear Aluminum Subframe Rails & Rear Extruded Crash Bar
  isoBox(0.84, 1.44, -0.64, -0.46, -0.06, 0.20, '#9ea8b8', '#4d5564', '#2c323d', 'rgba(230,240,255,0.28)');
  isoBox(0.84, 1.44, 0.46, 0.64, -0.06, 0.20, '#adb7c6', '#565f6e', '#323845', 'rgba(230,240,255,0.3)');
  isoBox(1.36, 1.52, -0.74, 0.74, -0.02, 0.24, '#bcc6d4', '#636d7c', '#3a414e', 'rgba(240,248,255,0.35)');
  drawCastMotor(1.12);

  // 3. Structural Carbon-Fiber Perimeter Skateboard Tub
  const isCh = dynMode === 'chassis';
  const tubEdge = isCh ? rgbaAccent(0.85) : 'rgba(215, 228, 244, 0.24)';
  isoBox(-0.88, 0.88, -0.82, 0.82, -0.22, 0.14, '#272c36', '#151820', '#0c0f14', tubEdge);

  // Side extruded rocker sill flanges (matte satin metallic edge)
  isoBox(-0.86, 0.86, 0.76, 0.86, -0.14, 0.18, '#666f7f', '#323844', '#1d2129', tubEdge);
  isoBox(-0.86, 0.86, -0.86, -0.76, -0.14, 0.18, '#5a6270', '#2b303b', '#171b22', tubEdge);

  // 4. Brushed Satin-Silver Ribbed Battery Pack Deck Modules (7 segmented ribbed covers)
  const isCharge = dynMode === 'charge';
  const deckGrad = ctx.createLinearGradient(180, 140, 480, 320);
  deckGrad.addColorStop(0, isCharge ? '#cce4f8' : '#c8d1de');
  deckGrad.addColorStop(0.5, isCharge ? '#a6cde8' : '#a8b2c0');
  deckGrad.addColorStop(1, isCharge ? '#8cb9dc' : '#8e98a6');

  for (let i = 0; i < 7; i++) {
    const x0 = -0.82 + i * 0.236;
    const x1 = x0 + 0.214;
    // Left deck module
    isoBox(x0, x1, -0.70, -0.12, 0.14, 0.23, deckGrad, '#636c7b', '#444b58', 'rgba(242,248,255,0.34)');
    // Right deck module
    isoBox(x0, x1, 0.12, 0.70, 0.14, 0.23, deckGrad, '#6d7787', '#4b5362', 'rgba(242,248,255,0.38)');

    // Transverse machined stiffening rib on top of each module
    const xm = (x0 + x1) * 0.5;
    isoLine([xm, -0.66, 0.24], [xm, -0.16, 0.24], 'rgba(255,255,255,0.28)', 1.2);
    isoLine([xm, 0.16, 0.24], [xm, 0.66, 0.24], 'rgba(255,255,255,0.32)', 1.2);

    // Perimeter flange micro-fasteners
    for (const fy of [-0.81, 0.81]) {
      const [bx, by] = iso(xm, fy, 0.19);
      ctx.beginPath();
      ctx.arc(bx, by, 1.3, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(230, 240, 255, 0.55)';
      ctx.fill();
    }
  }

  // 5. Recessed Luminous 800V Central High-Voltage Spine Busbar
  const spBoost = dynMode === 'v800' ? 1.0 : dynMode === 'charge' ? 0.94 : 0.65;
  isoBox(-0.88, 0.88, -0.10, 0.10, 0.14, 0.27, '#e2eef8', '#79889c', '#4b5768', rgbaAccent(0.75));

  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  const [s1x, s1y] = iso(-0.88, 0, 0.28);
  const [s2x, s2y] = iso(0.90, 0, 0.28);

  // Soft wide cyan illumination over adjacent aluminum ribs
  ctx.filter = 'blur(9px)';
  ctx.beginPath();
  ctx.moveTo(s1x, s1y);
  ctx.lineTo(s2x, s2y);
  ctx.strokeStyle = rgbaAccent(0.5 * spBoost);
  ctx.lineWidth = 22;
  ctx.lineCap = 'round';
  ctx.stroke();

  ctx.filter = 'none';
  ctx.beginPath();
  ctx.moveTo(s1x, s1y);
  ctx.lineTo(s2x, s2y);
  ctx.strokeStyle = rgbaAccent(0.78 * spBoost);
  ctx.lineWidth = 7;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(s1x, s1y);
  ctx.lineTo(s2x, s2y);
  ctx.strokeStyle = 'rgba(246, 252, 255, ' + (0.96 * spBoost) + ')';
  ctx.lineWidth = 2.6;
  ctx.stroke();

  // High-voltage bus cables into front & rear SiC inverters
  const [fIx, fIy] = iso(-1.08, 0, 0.44);
  const [rIx, rIy] = iso(1.12, 0, 0.44);
  ctx.beginPath();
  ctx.moveTo(s1x, s1y);
  ctx.lineTo(fIx, fIy);
  ctx.moveTo(s2x, s2y);
  ctx.lineTo(rIx, rIy);
  ctx.strokeStyle = rgbaAccent(0.7 * spBoost);
  ctx.lineWidth = 2.8;
  ctx.stroke();
  ctx.restore();

  // 6. Front Cast Aluminum Subframe, Front Motor & Curved Extruded Front Crash Bar
  isoBox(-1.40, -0.86, -0.64, -0.46, -0.06, 0.22, '#a3adb9', '#525b6a', '#303642', 'rgba(232,242,255,0.28)');
  isoBox(-1.40, -0.86, 0.46, 0.64, -0.06, 0.22, '#b0bac8', '#5c6575', '#363d4a', 'rgba(232,242,255,0.32)');
  drawCastMotor(-1.08);

  // Curved multi-segment extruded aluminum front crash bar (swept bow!)
  const bowSegs = [
    [-0.86, -0.48, -1.48, -1.56],
    [-0.48, 0.0,   -1.56, -1.62],
    [0.0,   0.48,  -1.62, -1.56],
    [0.48,  0.86,  -1.56, -1.48],
  ];
  for (const [ya, yb, xa, xb] of bowSegs) {
    // Top face of swept bumper
    poly(
      [[xa, ya, 0.22], [xa + 0.14, ya, 0.22], [xb + 0.14, yb, 0.22], [xb, yb, 0.22]],
      '#c5cedb', 'rgba(245,250,255,0.42)', 0.9
    );
    // Front swept vertical face
    poly(
      [[xa, ya, -0.04], [xb, yb, -0.04], [xb, yb, 0.22], [xa, ya, 0.22]],
      '#717b8a', 'rgba(230,240,255,0.3)', 0.8
    );
  }

  // 7. Near-side corners (y > 0)
  drawSuspensionCorner(1.20, 0.84, false);
  drawSuspensionCorner(-1.12, 0.84, true);

  // Seamless vignette fade into #030304
  const vig = ctx.createRadialGradient(W * 0.52, H * 0.5, W * 0.36, W * 0.52, H * 0.5, W * 0.54);
  vig.addColorStop(0, 'rgba(3,3,4,0)');
  vig.addColorStop(0.86, 'rgba(3,3,4,0.45)');
  vig.addColorStop(1, 'rgba(3,3,4,1)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, W, H);
}

/* --------------------------------------------------------------------------
 * DOM Wiring & Bi-Directional Sync
 * ------------------------------------------------------------------------ */
const heroStage = root.querySelector('#vk-hero-stage');
const heroCanvas = root.querySelector('#vk-hero-canvas');
const previewCanvas = root.querySelector('#vk-preview-canvas');
const detailLight = root.querySelector('#vk-detail-light');
const detailBrake = root.querySelector('#vk-detail-brake');
const detailCockpit = root.querySelector('#vk-detail-cockpit');
const chassisCanvas = root.querySelector('#vk-chassis-canvas');

const elRange = root.querySelector('#vk-m-range');
const elAccel = root.querySelector('#vk-m-accel');
const elPower = root.querySelector('#vk-m-power');
const elDynStat = root.querySelector('#vk-dyn-stat');
const elDynDesc = root.querySelector('#vk-dyn-desc');
const elDynGauge = root.querySelector('#vk-dyn-gauge');
const elPreviewCaption = root.querySelector('#vk-preview-caption');
const elTotal = root.querySelector('#vk-total');
const elReserveBtn = root.querySelector('#vk-reserve-btn');

function formatUsd(n) {
  return '$' + Number(n).toLocaleString('en-US');
}

function renderHeroCar() {
  renderGT01(heroCanvas, {
    finish: state.finish,
    mode: state.mode,
    edition: state.mode === 'track' ? 'track' : 'dual',
    wheels: state.wheels,
    bgHex: '#030304',
  });
}

function renderPreviewCar() {
  renderGT01(previewCanvas, {
    finish: state.finish,
    mode: state.edition === 'track' ? 'track' : 'drive',
    edition: state.edition,
    wheels: state.wheels,
    bgHex: '#06070a',
  });
}

function renderAllMacro() {
  renderMatrixLight(detailLight);
  renderCeramicBrake(detailBrake);
  renderCockpit(detailCockpit);
}

function renderAll() {
  renderHeroCar();
  renderAllMacro();
  renderChassis(chassisCanvas, state.dyn);
  renderPreviewCar();
}

function resetReserveIfNeeded() {
  if (state.reserved) {
    state.reserved = false;
    elReserveBtn.classList.remove('is-reserved');
    elReserveBtn.textContent = 'Reserve Build';
  }
}

function setMode(mode) {
  if (!MODES[mode]) return;
  state.mode = mode;
  heroStage.setAttribute('data-mode', mode);
  elRange.textContent = MODES[mode].range;
  elAccel.textContent = MODES[mode].accel;
  elPower.textContent = MODES[mode].power;
  root.querySelectorAll('#vk-mode-seg .vk-seg-btn').forEach((btn) => {
    const active = btn.getAttribute('data-mode') === mode;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  });
  renderHeroCar();
}

function setFinish(finish, fromConfig) {
  if (!FINISHES[finish]) return;
  state.finish = finish;
  if (fromConfig) resetReserveIfNeeded();
  root.querySelectorAll('#vk-hero-swatches .vk-swatch').forEach((sw) => {
    const active = sw.getAttribute('data-finish') === finish;
    sw.classList.toggle('is-active', active);
    sw.setAttribute('aria-checked', String(active));
  });
  root.querySelectorAll('#vk-cfg-finish .vk-finish-pill').forEach((pill) => {
    pill.classList.toggle('is-active', pill.getAttribute('data-finish') === finish);
  });
  updateConfiguratorSummary();
  renderHeroCar();
  renderPreviewCar();
}

function setDynamics(dyn) {
  if (!DYNAMICS[dyn]) return;
  state.dyn = dyn;
  elDynStat.textContent = DYNAMICS[dyn].stat;
  elDynDesc.textContent = DYNAMICS[dyn].desc;
  elDynGauge.style.width = DYNAMICS[dyn].gauge + '%';
  root.querySelectorAll('#vk-dyn-seg .vk-seg-btn').forEach((btn) => {
    const active = btn.getAttribute('data-dyn') === dyn;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  });
  renderChassis(chassisCanvas, dyn);
}

function updateConfiguratorSummary() {
  const total = EDITIONS[state.edition].price + WHEELS[state.wheels].price;
  elTotal.textContent = formatUsd(total);
  elPreviewCaption.textContent = FINISHES[state.finish].name + ' · ' + WHEELS[state.wheels].label;
}

// Event Listeners
root.querySelector('#vk-mode-seg').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-mode]');
  if (btn) setMode(btn.getAttribute('data-mode'));
});

root.querySelector('#vk-hero-swatches').addEventListener('click', (e) => {
  const sw = e.target.closest('[data-finish]');
  if (sw) setFinish(sw.getAttribute('data-finish'), false);
});

root.querySelector('#vk-dyn-seg').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-dyn]');
  if (btn) setDynamics(btn.getAttribute('data-dyn'));
});

root.querySelector('#vk-cfg-edition').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-edition]');
  if (!btn) return;
  state.edition = btn.getAttribute('data-edition');
  resetReserveIfNeeded();
  root.querySelectorAll('#vk-cfg-edition .vk-opt-card').forEach((el) => {
    el.classList.toggle('is-active', el.getAttribute('data-edition') === state.edition);
  });
  updateConfiguratorSummary();
  renderPreviewCar();
});

root.querySelector('#vk-cfg-finish').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-finish]');
  if (btn) setFinish(btn.getAttribute('data-finish'), true);
});

root.querySelector('#vk-cfg-wheels').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-wheels]');
  if (!btn) return;
  state.wheels = btn.getAttribute('data-wheels');
  resetReserveIfNeeded();
  root.querySelectorAll('#vk-cfg-wheels .vk-opt-card').forEach((el) => {
    el.classList.toggle('is-active', el.getAttribute('data-wheels') === state.wheels);
  });
  updateConfiguratorSummary();
  renderHeroCar();
  renderPreviewCar();
});

elReserveBtn.addEventListener('click', () => {
  state.reserved = true;
  elReserveBtn.classList.add('is-reserved');
  elReserveBtn.textContent = 'Reserved ✓';
});

// Smooth anchor navigation inside sandbox
root.querySelectorAll('a[href^="#vk-"]').forEach((a) => {
  a.addEventListener('click', (e) => {
    const id = a.getAttribute('href');
    const target = root.querySelector(id);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Wire FORMA live parameter updates (accent color)
function applyAccent(hex) {
  if (typeof hex !== 'string' || !hex) return;
  state.accent = hex;
  root.style.setProperty('--vk-accent', hex);
  root.style.setProperty('--accent', hex);
  renderAll();
}

if (FORMA && typeof FORMA.onUpdate === 'function') {
  FORMA.onUpdate((payload) => {
    const nextAccent = payload && payload.params && payload.params.accent;
    if (nextAccent && nextAccent !== state.accent) {
      applyAccent(nextAccent);
    }
  });
}

// Initial render
applyAccent(state.accent);
updateConfiguratorSummary();
`,
  },
];
