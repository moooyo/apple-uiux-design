import type { ComponentItem } from '../../engine/types';

export const WEB_AETHER_LAB: ComponentItem[] = [
  {
    slug: 'web-aether-lab',
    section: 'web',
    group: 'web-flagship',
    titleZh: 'AETHER · 前沿 AI 实验室旗舰官网',
    titleEn: 'AETHER · Frontier AI Lab Flagship',
    summaryZh: '空间光学画布四段式前沿 AI 实验室整页，内置 60fps 实时流动光学丝带画布、三模态实时遥测 Bento、动态基准柱状图、流式 API 终端演练场与按量/批处理定价切换。',
    summaryEn: 'Spatial optical canvas 4-section frontier AI lab flagship featuring 60fps live optical ribbon waves, modality-synced telemetry Bento, animated benchmarks, streaming API playground, and Standard/Batch pricing.',
    tags: ['旗舰官网', 'AI 实验室', '光学丝带', '流式 API'],
    isNew: true,
    dateAdded: '2026-12-17',
    defaultStageTheme: 'dark',
    params: [
      { key: 'accent', labelZh: '光学青色', labelEn: 'Optical Cyan', type: 'color', defaultValue: '#38bdf8' },
    ],
    designNotes: {
      intentZh: '以深邃暗空光学丝带波浪、实时多模态遥测曲线与逐字流式 API 演练场呈现前沿基础模型实验室气质。',
      intentEn: 'Combines a 60fps procedural optical ribbon canvas with synchronized multimodal telemetry, benchmark bars, and a live streaming API terminal.',
      useCasesZh: ['前沿大模型与 AI 研究机构官网', '开发者 API 平台与基准展示页'],
      useCasesEn: ['Frontier AI model & research lab website', 'Developer API platform & benchmark showcase'],
      engineeringZh: ['60fps HiDPI 光学丝带 Canvas 随 Reasoning / Vision / Audio 模态实时变调', 'Hero 代码块与 API 终端均支持逐字流式输出与闪烁光标'],
      engineeringEn: ['60fps HiDPI optical ribbon canvas morphing across Reasoning, Vision, and Audio modalities', 'Live typewriter streaming in both Hero synthesis.ts card and Section 3 API Playground'],
    },
    html: `<div class="aether-page" id="aetherRoot">
  <header class="ae-header">
    <div class="ae-wrap ae-header-inner">
      <a class="ae-brand" href="#01-hero">
        <span class="ae-beacon" aria-hidden="true"></span>
        <span class="ae-brand-text">AETHER</span>
      </a>
      <nav class="ae-nav" aria-label="Primary">
        <a href="#01-hero">Aether-3</a>
        <a href="#02-benchmarks">Benchmarks</a>
        <a href="#03-playground">Live API</a>
        <a href="#04-pricing">Pricing</a>
      </nav>
      <button class="ae-pill-white ae-header-cta" type="button" id="tryAetherBtn">Try Aether</button>
    </div>
  </header>

  <main>
    <!-- Section 1: Hero Bento Stage -->
    <section class="ae-hero" id="01-hero">
      <div class="ae-wrap">
        <div class="ae-hero-grid">
          <article class="ae-optical-card" id="opticalCard">
            <canvas id="opticalCanvas" aria-hidden="true"></canvas>
            <div class="ae-optical-top">
              <h1 class="ae-h1">Intelligence,<br>distilled.</h1>
              <p class="ae-lead">Aether-3 multimodal frontier model.</p>
            </div>
            <div class="ae-optical-bar">
              <button class="ae-pill-white ae-hero-cta" type="button" id="openPlaygroundBtn">Open Playground</button>
              <div class="ae-seg" role="tablist" aria-label="Modality" id="modalityTabs">
                <button class="ae-seg-btn is-active" type="button" role="tab" aria-selected="true" data-modality="reasoning">Reasoning</button>
                <button class="ae-seg-btn" type="button" role="tab" aria-selected="false" data-modality="vision">Vision</button>
                <button class="ae-seg-btn" type="button" role="tab" aria-selected="false" data-modality="audio">Audio</button>
              </div>
            </div>
          </article>

          <div class="ae-bento-stack">
            <!-- Telemetry Card -->
            <article class="ae-card ae-telemetry-card">
              <div class="ae-telemetry-head">
                <div>
                  <div class="ae-telemetry-val tabular" id="teleValue">18 ms</div>
                  <div class="ae-telemetry-sub" id="teleSub">Median first token</div>
                </div>
                <div class="ae-model-tag mono">
                  <span class="ae-dot-sm" aria-hidden="true"></span>
                  <span id="teleModel">aether-3-pro</span>
                </div>
              </div>
              <div class="ae-spark-wrap">
                <svg class="ae-spark" viewBox="0 0 420 68" preserveAspectRatio="none" aria-hidden="true">
                  <defs>
                    <linearGradient id="aeSparkGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.34" />
                      <stop offset="100%" stop-color="var(--accent)" stop-opacity="0" />
                    </linearGradient>
                  </defs>
                  <path id="sparkArea" fill="url(#aeSparkGrad)" d=""></path>
                  <path id="sparkLine" fill="none" stroke="var(--accent)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d=""></path>
                </svg>
              </div>
            </article>

            <!-- Live Code Card -->
            <article class="ae-card ae-code-card">
              <div class="ae-code-head">
                <span class="ae-code-file mono">synthesis.ts</span>
                <button class="ae-run-chip" type="button" id="heroRunBtn">Run &#9656;</button>
              </div>
              <pre class="ae-code-body mono" id="heroCodeBody"></pre>
              <div class="ae-code-foot mono">
                <span class="ae-code-meta">0 external deps</span>
                <span class="ae-code-rate" id="heroCodeRate">168 tok/s</span>
              </div>
            </article>

            <!-- Split KPI Pair -->
            <div class="ae-kpi-pair">
              <article class="ae-card ae-card-featured ae-kpi-card">
                <div class="ae-kpi-top">
                  <div class="ae-kpi-val tabular" id="kpiLeftVal">94.2%</div>
                  <div class="ae-kpi-track" aria-hidden="true">
                    <div class="ae-kpi-fill" id="kpiLeftBar" style="width:94.2%"></div>
                  </div>
                </div>
                <div class="ae-kpi-label" id="kpiLeftLabel">Reasoning SOTA</div>
              </article>
              <article class="ae-card ae-kpi-card">
                <div class="ae-kpi-top">
                  <div class="ae-kpi-val tabular" id="kpiRightVal">1M</div>
                </div>
                <div class="ae-kpi-label" id="kpiRightLabel">Token context</div>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 2: Benchmarks -->
    <section class="ae-section" id="02-benchmarks">
      <div class="ae-wrap">
        <div class="ae-sec-head">
          <h2 class="ae-h2">Measured leap.</h2>
          <div class="ae-seg" role="tablist" aria-label="Benchmark Suite" id="benchTabs">
            <button class="ae-seg-btn is-active" type="button" role="tab" aria-selected="true" data-bench="reasoning">Reasoning</button>
            <button class="ae-seg-btn" type="button" role="tab" aria-selected="false" data-bench="code">Code</button>
            <button class="ae-seg-btn" type="button" role="tab" aria-selected="false" data-bench="math">Math</button>
          </div>
        </div>
        <div class="ae-bench-list" id="benchList">
          <div class="ae-bench-row is-featured" data-row="0">
            <div class="ae-bench-name">Aether-3 Pro</div>
            <div class="ae-bench-track"><div class="ae-bench-fill" style="width:94.2%"></div></div>
            <div class="ae-bench-val tabular">94.2%</div>
          </div>
          <div class="ae-bench-row" data-row="1">
            <div class="ae-bench-name">Aether-3 Flash</div>
            <div class="ae-bench-track"><div class="ae-bench-fill" style="width:87.6%"></div></div>
            <div class="ae-bench-val tabular">87.6%</div>
          </div>
          <div class="ae-bench-row" data-row="2">
            <div class="ae-bench-name">Aether-2.5</div>
            <div class="ae-bench-track"><div class="ae-bench-fill" style="width:79.4%"></div></div>
            <div class="ae-bench-val tabular">79.4%</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 3: Live API Playground -->
    <section class="ae-section" id="03-playground">
      <div class="ae-wrap">
        <div class="ae-pg-grid">
          <div class="ae-pg-left">
            <h2 class="ae-h2 ae-pg-title">One call.<br>Any modality.</h2>
            <div class="ae-pg-presets" id="pgPresets" role="tablist" aria-label="API Presets">
              <button class="ae-preset-btn is-active" type="button" role="tab" aria-selected="true" data-preset="0">
                <span class="ae-preset-name">Verify formal proof</span>
                <span class="ae-preset-tag mono">reason</span>
              </button>
              <button class="ae-preset-btn" type="button" role="tab" aria-selected="false" data-preset="1">
                <span class="ae-preset-name">Synthesize shader</span>
                <span class="ae-preset-tag mono">code</span>
              </button>
              <button class="ae-preset-btn" type="button" role="tab" aria-selected="false" data-preset="2">
                <span class="ae-preset-name">Live audio stream</span>
                <span class="ae-preset-tag mono">audio</span>
              </button>
            </div>
          </div>

          <div class="ae-terminal" aria-live="polite">
            <div class="ae-term-head">
              <span class="ae-term-model mono" id="termModel">aether-3-pro</span>
              <div class="ae-term-right">
                <span class="ae-term-rate mono" id="termRate">168 tok/s</span>
                <button class="ae-pill-white ae-term-run" type="button" id="termRunBtn">Run</button>
              </div>
            </div>
            <div class="ae-term-body mono">
              <div class="ae-term-prompt" id="termPrompt"></div>
              <div class="ae-term-output"><span id="termStream"></span><span class="ae-cursor" aria-hidden="true"></span></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 4: Pricing -->
    <section class="ae-section ae-pricing-sec" id="04-pricing">
      <div class="ae-wrap">
        <div class="ae-sec-head">
          <h2 class="ae-h2">Predictable scale.</h2>
          <div class="ae-seg" role="tablist" aria-label="Billing Mode" id="pricingTabs">
            <button class="ae-seg-btn is-active" type="button" role="tab" aria-selected="true" data-billing="standard">Standard</button>
            <button class="ae-seg-btn" type="button" role="tab" aria-selected="false" data-billing="batch">Batch &middot; &minus;50%</button>
          </div>
        </div>

        <div class="ae-pricing-grid">
          <article class="ae-card ae-price-card">
            <h3 class="ae-price-name">Aether-3 Flash</h3>
            <div class="ae-price-row">
              <span class="ae-price-num tabular" id="priceFlash">$0.40</span>
              <span class="ae-price-unit">/ 1M tokens</span>
            </div>
            <ul class="ae-price-list">
              <li>18 ms median first-token latency</li>
              <li>256K unified multimodal context</li>
              <li>Native low-latency voice streaming</li>
            </ul>
            <button class="ae-btn-dark" type="button" id="flashKeyBtn" data-idle="Get Flash Key" data-done="API key copied">Get Flash Key</button>
          </article>

          <article class="ae-card ae-card-featured ae-price-card">
            <h3 class="ae-price-name">Aether-3 Pro</h3>
            <div class="ae-price-row">
              <span class="ae-price-num tabular" id="pricePro">$2.50</span>
              <span class="ae-price-unit">/ 1M tokens</span>
            </div>
            <ul class="ae-price-list">
              <li>Frontier adaptive deep reasoning</li>
              <li>1M token persistent context cache</li>
              <li>Zero-retention enterprise SLA</li>
            </ul>
            <button class="ae-btn-white" type="button" id="proStartBtn" data-idle="Start Building" data-done="Console ready">Start Building</button>
          </article>
        </div>
      </div>
    </section>
  </main>

  <footer class="ae-footer">
    <div class="ae-wrap ae-footer-inner">
      <span class="ae-footer-brand">AETHER</span>
      <span class="ae-footer-loc">London &middot; San Francisco</span>
    </div>
  </footer>
</div>`,
    css: `:root, [data-theme="dark"], [data-theme="light"] {
  --ae-bg: #050609;
  --ae-stage: #07090f;
  --ae-card: #0b0d13;
  --ae-ink: #f4f6fa;
  --ae-muted: #868d9b;
  --ae-muted-2: #68707e;
  --ae-line: rgba(255, 255, 255, 0.08);
  --ae-line-soft: rgba(255, 255, 255, 0.065);
  --accent: #38bdf8;
  --accent-rgb: 56, 189, 248;
}

html {
  scroll-behavior: smooth;
  background: var(--ae-bg);
}

body, #stage {
  background: var(--ae-bg) !important;
  color: var(--ae-ink);
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Inter", system-ui, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.aether-page {
  min-height: 100vh;
  background: var(--ae-bg);
  color: var(--ae-ink);
}

.ae-wrap {
  max-width: 1236px;
  margin: 0 auto;
  padding: 0 24px;
}

/* Header */
.ae-header {
  height: 70px;
  display: flex;
  align-items: center;
}

.ae-header-inner {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}

.ae-brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  color: var(--ae-ink);
}

.ae-beacon {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 10px rgba(var(--accent-rgb), 0.9), 0 0 20px rgba(var(--accent-rgb), 0.45);
}

.ae-brand-text {
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.22em;
  line-height: 1;
}

.ae-nav {
  display: flex;
  align-items: center;
  gap: 30px;
}

.ae-nav a {
  text-decoration: none;
  color: var(--ae-muted);
  font-size: 13.5px;
  font-weight: 450;
  transition: color 180ms ease;
}

.ae-nav a:hover {
  color: var(--ae-ink);
}

.ae-pill-white {
  appearance: none;
  border: none;
  background: var(--ae-ink);
  color: #050609;
  font-family: inherit;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: -0.01em;
  padding: 10px 21px;
  border-radius: 999px;
  cursor: pointer;
  transition: transform 180ms cubic-bezier(0.22, 1, 0.36, 1), opacity 180ms ease, box-shadow 220ms ease;
}

.ae-pill-white:hover {
  opacity: 0.93;
  box-shadow: 0 6px 24px rgba(244, 246, 250, 0.14);
}

.ae-pill-white:active {
  transform: scale(0.97);
}

/* Section 1: Hero Bento Stage */
.ae-hero {
  padding: 6px 0 56px;
}

.ae-hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.495fr) minmax(0, 1fr);
  gap: 16px;
  min-height: 690px;
}

.ae-optical-card {
  position: relative;
  border-radius: 22px;
  background: var(--ae-stage);
  border: 1px solid var(--ae-line);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 40px 38px 28px;
  min-height: 690px;
}

#opticalCanvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
  pointer-events: none;
  z-index: 0;
}

.ae-optical-top {
  position: relative;
  z-index: 2;
  max-width: 440px;
}

.ae-h1 {
  margin: 0 0 15px;
  font-size: 61.4px;
  font-weight: 630;
  line-height: 1.01;
  letter-spacing: -2.95px;
  color: var(--ae-ink);
}

.ae-lead {
  margin: 0;
  font-size: 15.5px;
  line-height: 1.45;
  color: var(--ae-muted);
  font-weight: 400;
  letter-spacing: -0.01em;
}

.ae-optical-bar {
  position: relative;
  z-index: 2;
  border-top: 1px solid var(--ae-line);
  padding-top: 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}

.ae-hero-cta {
  padding: 12px 24px;
  font-size: 13.5px;
}

/* Segmented Pills */
.ae-seg {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 4px;
  border-radius: 999px;
  background: rgba(11, 13, 19, 0.78);
  border: 1px solid var(--ae-line);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
}

.ae-seg-btn {
  appearance: none;
  border: none;
  background: transparent;
  color: var(--ae-muted);
  font-family: inherit;
  font-size: 12.5px;
  font-weight: 500;
  padding: 7px 14px;
  border-radius: 999px;
  cursor: pointer;
  transition: background-color 200ms ease, color 200ms ease, transform 150ms ease;
  white-space: nowrap;
}

.ae-seg-btn:hover {
  color: var(--ae-ink);
}

.ae-seg-btn.is-active {
  background: var(--ae-ink);
  color: #050609;
  font-weight: 600;
}

.ae-seg-btn:active {
  transform: scale(0.97);
}

/* Right Bento Stack */
.ae-bento-stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
  height: 100%;
}

.ae-card {
  background: var(--ae-card);
  border: 1px solid var(--ae-line);
  border-radius: 20px;
}

.ae-card-featured {
  background:
    radial-gradient(115% 88% at 50% 0%, rgba(var(--accent-rgb), 0.13), transparent 66%),
    var(--ae-card);
  border-color: rgba(var(--accent-rgb), 0.42);
}

/* Telemetry Card */
.ae-telemetry-card {
  flex: 1.12;
  padding: 24px 26px 18px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 206px;
}

.ae-telemetry-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}

.ae-telemetry-val {
  font-size: 40px;
  font-weight: 640;
  line-height: 1.04;
  letter-spacing: -0.04em;
  color: var(--ae-ink);
}

.ae-telemetry-sub {
  margin-top: 6px;
  font-size: 12.5px;
  color: var(--ae-muted);
}

.ae-model-tag {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 12px;
  color: var(--accent);
  padding-top: 14px;
}

.ae-dot-sm {
  width: 5.5px;
  height: 5.5px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 8px rgba(var(--accent-rgb), 0.85);
}

.ae-spark-wrap {
  width: 100%;
  height: 68px;
  margin-top: 10px;
}

.ae-spark {
  width: 100%;
  height: 100%;
  display: block;
  overflow: visible;
}

#sparkLine {
  filter: drop-shadow(0 0 6px rgba(var(--accent-rgb), 0.55));
}

/* Live Code Card */
.ae-code-card {
  flex: 1.38;
  padding: 18px 24px 18px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 248px;
}

.ae-code-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 13px;
  border-bottom: 1px solid var(--ae-line-soft);
}

.ae-code-file {
  font-size: 12.5px;
  color: var(--ae-muted);
}

.ae-run-chip {
  appearance: none;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(255, 255, 255, 0.06);
  color: var(--ae-ink);
  font-family: inherit;
  font-size: 12px;
  font-weight: 500;
  padding: 5px 12px;
  border-radius: 999px;
  cursor: pointer;
  transition: background-color 180ms ease, border-color 180ms ease, transform 150ms ease;
}

.ae-run-chip:hover {
  background: rgba(255, 255, 255, 0.11);
  border-color: rgba(var(--accent-rgb), 0.45);
}

.ae-run-chip:active {
  transform: scale(0.96);
}

.ae-code-body {
  margin: 14px 0;
  font-size: 12.5px;
  line-height: 1.66;
  color: #dce2ec;
  white-space: pre-wrap;
  word-break: break-word;
  flex: 1;
}

.ae-code-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12px;
}

.ae-code-meta {
  color: var(--ae-muted-2);
}

.ae-code-rate {
  color: var(--accent);
}

/* Split KPI Pair */
.ae-kpi-pair {
  flex: 0.94;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  min-height: 164px;
}

.ae-kpi-card {
  padding: 22px 24px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.ae-kpi-val {
  font-size: 32px;
  font-weight: 640;
  line-height: 1.06;
  letter-spacing: -0.035em;
  color: var(--ae-ink);
}

.ae-kpi-track {
  margin-top: 9px;
  width: 100%;
  height: 3px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.09);
  overflow: hidden;
}

.ae-kpi-fill {
  height: 100%;
  border-radius: 999px;
  background: var(--accent);
  box-shadow: 0 0 10px rgba(var(--accent-rgb), 0.55);
  transition: width 480ms cubic-bezier(0.22, 1, 0.36, 1);
}

.ae-kpi-label {
  font-size: 12.5px;
  color: var(--ae-muted);
}

/* Shared Section Rhythm */
.ae-section {
  position: relative;
  padding: 78px 0 82px;
}

.ae-section::before {
  content: "";
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: min(1188px, calc(100% - 48px));
  height: 1px;
  background: var(--ae-line-soft);
}

.ae-sec-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 30px;
  flex-wrap: wrap;
}

.ae-h2 {
  margin: 0;
  font-size: 40px;
  font-weight: 640;
  line-height: 1.06;
  letter-spacing: -0.042em;
  color: var(--ae-ink);
}

/* Section 2: Benchmarks */
.ae-bench-list {
  display: flex;
  flex-direction: column;
  gap: 13px;
}

.ae-bench-row {
  display: grid;
  grid-template-columns: 148px 1fr 72px;
  align-items: center;
  gap: 22px;
  padding: 21px 26px;
  border-radius: 16px;
  background: var(--ae-card);
  border: 1px solid var(--ae-line);
  transition: border-color 220ms ease;
}

.ae-bench-row.is-featured {
  background:
    linear-gradient(180deg, rgba(var(--accent-rgb), 0.08) 0%, rgba(var(--accent-rgb), 0.02) 100%),
    var(--ae-card);
  border-color: rgba(var(--accent-rgb), 0.42);
}

.ae-bench-name {
  font-size: 14.5px;
  font-weight: 500;
  color: var(--ae-muted);
}

.ae-bench-row.is-featured .ae-bench-name {
  color: var(--ae-ink);
  font-weight: 600;
}

.ae-bench-track {
  width: 100%;
  height: 7px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.075);
  overflow: hidden;
}

.ae-bench-fill {
  height: 100%;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.34);
  transition: width 540ms cubic-bezier(0.22, 1, 0.36, 1);
}

.ae-bench-row.is-featured .ae-bench-fill {
  background: linear-gradient(90deg, #e0f2fe 0%, var(--accent) 100%);
  box-shadow: 0 0 14px rgba(var(--accent-rgb), 0.35);
}

.ae-bench-val {
  text-align: right;
  font-size: 16px;
  font-weight: 500;
  color: var(--ae-muted);
}

.ae-bench-row.is-featured .ae-bench-val {
  color: var(--ae-ink);
}

/* Section 3: Live API Playground */
.ae-pg-grid {
  display: grid;
  grid-template-columns: minmax(0, 0.78fr) minmax(0, 1.22fr);
  gap: 56px;
  align-items: start;
}

.ae-pg-title {
  margin-bottom: 28px;
}

.ae-pg-presets {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ae-preset-btn {
  appearance: none;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 17px 20px;
  border-radius: 14px;
  background: var(--ae-card);
  border: 1px solid var(--ae-line);
  color: var(--ae-muted);
  font-family: inherit;
  font-size: 14px;
  font-weight: 480;
  text-align: left;
  cursor: pointer;
  transition: border-color 200ms ease, background-color 200ms ease, color 200ms ease, transform 150ms ease;
}

.ae-preset-btn:hover {
  border-color: rgba(255, 255, 255, 0.16);
  color: var(--ae-ink);
}

.ae-preset-btn.is-active {
  border-color: rgba(var(--accent-rgb), 0.44);
  background:
    radial-gradient(90% 140% at 0% 50%, rgba(var(--accent-rgb), 0.10), transparent 62%),
    var(--ae-card);
  color: var(--ae-ink);
}

.ae-preset-btn:active {
  transform: scale(0.99);
}

.ae-preset-tag {
  font-size: 12.5px;
  color: var(--accent);
}

.ae-terminal {
  background: var(--ae-card);
  border: 1px solid var(--ae-line);
  border-radius: 18px;
  overflow: hidden;
  min-height: 294px;
  display: flex;
  flex-direction: column;
}

.ae-term-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 13px 20px;
  border-bottom: 1px solid var(--ae-line-soft);
}

.ae-term-model {
  font-size: 12.5px;
  color: var(--ae-muted);
}

.ae-term-right {
  display: flex;
  align-items: center;
  gap: 14px;
}

.ae-term-rate {
  font-size: 12.5px;
  color: var(--accent);
}

.ae-term-run {
  padding: 6px 16px;
  font-size: 12.5px;
}

.ae-term-body {
  padding: 24px 24px 28px;
  flex: 1;
  font-size: 13px;
  line-height: 1.72;
}

.ae-term-prompt {
  color: var(--ae-muted);
  margin-bottom: 18px;
}

.ae-term-output {
  color: #e8edf5;
  white-space: pre-wrap;
  word-break: break-word;
}

.ae-cursor {
  display: inline-block;
  width: 7px;
  height: 15px;
  background: var(--accent);
  vertical-align: -2px;
  margin-left: 3px;
  border-radius: 1px;
  animation: ae-blink 1.05s steps(2, start) infinite;
}

@keyframes ae-blink {
  0%, 49% { opacity: 1; }
  50%, 100% { opacity: 0; }
}

/* Section 4: Pricing */
.ae-pricing-sec {
  padding-bottom: 88px;
}

.ae-pricing-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.ae-price-card {
  padding: 34px 36px 32px;
  display: flex;
  flex-direction: column;
}

.ae-price-name {
  margin: 0 0 12px;
  font-size: 15.5px;
  font-weight: 600;
  color: var(--ae-ink);
}

.ae-price-row {
  display: flex;
  align-items: baseline;
  gap: 3px;
}

.ae-price-num {
  font-size: 52px;
  font-weight: 600;
  line-height: 1.04;
  letter-spacing: -0.042em;
  color: var(--ae-ink);
}

.ae-price-unit {
  font-size: 12.5px;
  color: var(--ae-muted);
}

.ae-price-list {
  list-style: none;
  margin: 22px 0 30px;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: 13.5px;
  color: var(--ae-muted);
  flex: 1;
}

.ae-btn-dark,
.ae-btn-white {
  appearance: none;
  width: 100%;
  height: 46px;
  border-radius: 999px;
  font-family: inherit;
  font-size: 13.5px;
  font-weight: 600;
  cursor: pointer;
  transition: transform 170ms cubic-bezier(0.22, 1, 0.36, 1), background-color 180ms ease, border-color 180ms ease, opacity 180ms ease;
}

.ae-btn-dark {
  background: rgba(255, 255, 255, 0.045);
  border: 1px solid rgba(255, 255, 255, 0.12);
  color: var(--ae-ink);
}

.ae-btn-dark:hover {
  background: rgba(255, 255, 255, 0.085);
  border-color: rgba(255, 255, 255, 0.22);
}

.ae-btn-dark.is-done {
  border-color: rgba(var(--accent-rgb), 0.55);
  color: var(--accent);
}

.ae-btn-white {
  background: var(--ae-ink);
  border: 1px solid transparent;
  color: #050609;
}

.ae-btn-white:hover {
  opacity: 0.92;
}

.ae-btn-white.is-done {
  background: var(--accent);
  color: #050609;
}

.ae-btn-dark:active,
.ae-btn-white:active {
  transform: scale(0.985);
}

/* Footer */
.ae-footer {
  position: relative;
  padding: 26px 0 38px;
}

.ae-footer::before {
  content: "";
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: min(1188px, calc(100% - 48px));
  height: 1px;
  background: var(--ae-line-soft);
}

.ae-footer-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.ae-footer-brand {
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.2em;
  color: var(--ae-ink);
}

.ae-footer-loc {
  font-size: 12.5px;
  color: var(--ae-muted-2);
}

/* Responsive */
@media (max-width: 980px) {
  .ae-hero-grid {
    grid-template-columns: 1fr;
    min-height: 0;
  }
  .ae-optical-card {
    min-height: 500px;
  }
  .ae-pg-grid {
    grid-template-columns: 1fr;
    gap: 28px;
  }
  .ae-pricing-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 720px) {
  .ae-header {
    height: 70px;
  }
  .ae-nav {
    display: none;
  }
  .ae-hero {
    padding: 4px 0 44px;
  }
  .ae-optical-card {
    min-height: 418px;
    padding: 28px 26px 22px;
    border-radius: 20px;
  }
  .ae-h1 {
    font-size: 42px;
    font-weight: 660;
    letter-spacing: -2.25px;
    line-height: 1.01;
    margin-bottom: 13px;
  }
  .ae-lead {
    font-size: 14px;
  }
  .ae-optical-bar {
    padding-top: 16px;
  }
  .ae-hero-cta {
    padding: 10px 18px;
    font-size: 13px;
  }
  .ae-seg-btn {
    padding: 6px 11px;
    font-size: 12px;
  }
  .ae-section {
    padding: 56px 0 60px;
  }
  .ae-h2 {
    font-size: 30px;
  }
  .ae-bench-row {
    grid-template-columns: 120px 1fr 62px;
    gap: 14px;
    padding: 16px 18px;
  }
  .ae-price-card {
    padding: 26px 24px;
  }
  .ae-price-num {
    font-size: 44px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ae-cursor {
    animation: none;
  }
}`,
    js: `const root = document.getElementById('aetherRoot');
const canvas = document.getElementById('opticalCanvas');
const ctx = canvas.getContext('2d');
const opticalCard = document.getElementById('opticalCard');

// Parse hex color into [r, g, b] for dynamic accent lighting
function hexToRgb(hex) {
  const clean = String(hex || '#38bdf8').replace('#', '').trim();
  const full = clean.length === 3
    ? clean.split('').map(c => c + c).join('')
    : clean.padEnd(6, '0').slice(0, 6);
  const n = parseInt(full, 16);
  if (Number.isNaN(n)) return [56, 189, 248];
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

let accentHex = (FORMA.params && FORMA.params.accent) || '#38bdf8';
let accentRgb = hexToRgb(accentHex);

function syncAccent(hex) {
  accentHex = hex || '#38bdf8';
  accentRgb = hexToRgb(accentHex);
  document.documentElement.style.setProperty('--accent', accentHex);
  document.documentElement.style.setProperty('--accent-rgb', accentRgb.join(', '));
  if (root) {
    root.style.setProperty('--accent', accentHex);
    root.style.setProperty('--accent-rgb', accentRgb.join(', '));
  }
}
syncAccent(accentHex);

// Data definitions per modality
const MODALITIES = {
  reasoning: {
    teleVal: '18 ms',
    teleSub: 'Median first token',
    teleModel: 'aether-3-pro',
    spark: [56, 48, 35, 31, 33, 27, 25, 29, 26, 24],
    code: 'const res = await aether.reason({\\n  model: "aether-3-pro",\\n  input: "Verify damping \\u03b6 = 0.86"\\n});\\n// \\u2192 M_p = 0.51% \\u00b7 Stable. Verified.',
    rate: '168 tok/s',
    kpiLeftVal: '94.2%',
    kpiLeftPct: 94.2,
    kpiLeftLabel: 'Reasoning SOTA',
    kpiRightVal: '1M',
    kpiRightLabel: 'Token context',
    wave: { freq: 1.55, freq2: 2.85, amp: 56, spread: 146, speed: 0.42 }
  },
  vision: {
    teleVal: '4K',
    teleSub: 'Native spatial frame',
    teleModel: 'aether-3-vision',
    spark: [50, 38, 36, 30, 19, 21, 27, 23, 17, 15],
    code: 'const map = await aether.vision({\\n  frame: "studio_4k.raw",\\n  extract: ["geometry", "lighting"]\\n});\\n// \\u2192 14 objects \\u00b7 0.992 IoU confidence.',
    rate: '60 fps',
    kpiLeftVal: '91.8%',
    kpiLeftPct: 91.8,
    kpiLeftLabel: 'Spatial Vision',
    kpiRightVal: '4,096',
    kpiRightLabel: 'Max frame px',
    wave: { freq: 1.32, freq2: 2.35, amp: 70, spread: 164, speed: 0.36 }
  },
  audio: {
    teleVal: '120 ms',
    teleSub: 'Full-duplex voice',
    teleModel: 'aether-3-flash',
    spark: [36, 28, 38, 22, 34, 19, 27, 33, 30, 21],
    code: 'const stream = aether.voice.connect({\\n  duplex: true,\\n  languages: ["en", "ja", "zh"]\\n});\\n// \\u2192 VAD 14 ms \\u00b7 Interrupt-ready.',
    rate: '24 kHz',
    kpiLeftVal: '98.1%',
    kpiLeftPct: 98.1,
    kpiLeftLabel: 'Prosody Fidelity',
    kpiRightVal: '256K',
    kpiRightLabel: 'Audio window',
    wave: { freq: 2.25, freq2: 4.1, amp: 44, spread: 132, speed: 0.64 }
  }
};

const BENCHMARKS = {
  reasoning: [94.2, 87.6, 79.4],
  code: [91.8, 84.3, 74.1],
  math: [96.4, 89.0, 81.2]
};

const PRESETS = [
  {
    model: 'aether-3-pro',
    rate: '168 tok/s',
    prompt: '\\u203a Verify convergence of harmonic damping ratio \\u03b6 = 0.86',
    response: '\\u03b6 = 0.86 \\u2208 (0, 1) \\u21d2 underdamped stable pole pair.\\nPeak overshoot M_p = exp(\\u2212\\u03c0\\u03b6 / \\u221a(1 \\u2212 \\u03b6\\u00b2)) = 0.51%.\\nSettling time (2% band) \\u2248 4 / (\\u03b6 \\u00b7 \\u03c9_n). Verified.'
  },
  {
    model: 'aether-3-pro',
    rate: '194 tok/s',
    prompt: '\\u203a Synthesize zero-dependency optical ribbon ease curve',
    response: 'const ease = (t) => 1 - Math.pow(1 - t, 3);\\nconst y = baseY + Math.sin(x * 4.2 + phase) * 68 * env;\\n// Deterministic 60fps, 0 external packages.'
  },
  {
    model: 'aether-3-flash',
    rate: '120 ms RTT',
    prompt: '\\u203a Stream full-duplex studio voice in Japanese & English',
    response: "session.open({ modality: ['audio'], latency: 'ultra' });\\n\\u2192 VAD lock: 14 ms \\u00b7 Prosody match: 0.98\\n\\u2192 Ready for live interruption."
  }
];

// DOM references
const teleValueEl = document.getElementById('teleValue');
const teleSubEl = document.getElementById('teleSub');
const teleModelEl = document.getElementById('teleModel');
const sparkLineEl = document.getElementById('sparkLine');
const sparkAreaEl = document.getElementById('sparkArea');
const heroCodeBodyEl = document.getElementById('heroCodeBody');
const heroCodeRateEl = document.getElementById('heroCodeRate');
const heroRunBtn = document.getElementById('heroRunBtn');
const kpiLeftValEl = document.getElementById('kpiLeftVal');
const kpiLeftBarEl = document.getElementById('kpiLeftBar');
const kpiLeftLabelEl = document.getElementById('kpiLeftLabel');
const kpiRightValEl = document.getElementById('kpiRightVal');
const kpiRightLabelEl = document.getElementById('kpiRightLabel');

const benchRows = Array.from(document.querySelectorAll('#benchList .ae-bench-row'));
const termModelEl = document.getElementById('termModel');
const termRateEl = document.getElementById('termRate');
const termPromptEl = document.getElementById('termPrompt');
const termStreamEl = document.getElementById('termStream');
const termRunBtn = document.getElementById('termRunBtn');

const priceFlashEl = document.getElementById('priceFlash');
const priceProEl = document.getElementById('pricePro');

// Sparkline smooth cubic-bezier path builder & morphing state
let currentSpark = MODALITIES.reasoning.spark.slice();
let targetSpark = MODALITIES.reasoning.spark.slice();

function buildSparkPaths(pts) {
  const w = 420;
  const h = 68;
  const n = pts.length;
  const coords = pts.map((y, i) => ({
    x: (i / (n - 1)) * w,
    y
  }));

  let d = 'M ' + coords[0].x.toFixed(1) + ' ' + coords[0].y.toFixed(1);
  for (let i = 0; i < n - 1; i++) {
    const p0 = coords[Math.max(0, i - 1)];
    const p1 = coords[i];
    const p2 = coords[i + 1];
    const p3 = coords[Math.min(n - 1, i + 2)];
    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;
    d += ' C ' + cp1x.toFixed(1) + ' ' + cp1y.toFixed(1) + ', ' + cp2x.toFixed(1) + ' ' + cp2y.toFixed(1) + ', ' + p2.x.toFixed(1) + ' ' + p2.y.toFixed(1);
  }
  const area = d + ' L ' + w + ' ' + h + ' L 0 ' + h + ' Z';
  return { line: d, area };
}

function renderSpark(pts) {
  const paths = buildSparkPaths(pts);
  sparkLineEl.setAttribute('d', paths.line);
  sparkAreaEl.setAttribute('d', paths.area);
}
renderSpark(currentSpark);

// Hero code streaming
let activeModality = 'reasoning';
let heroStreamTimer = null;

function setHeroCodeImmediate(text) {
  if (heroStreamTimer) {
    clearInterval(heroStreamTimer);
    heroStreamTimer = null;
  }
  heroCodeBodyEl.textContent = text;
}

function streamHeroCode(text) {
  if (heroStreamTimer) {
    clearInterval(heroStreamTimer);
    heroStreamTimer = null;
  }
  heroCodeBodyEl.textContent = '';
  let idx = 0;
  const speedMul = Math.max(0.4, FORMA.speed || 1);
  const stepMs = Math.max(8, Math.round(14 / speedMul));
  heroStreamTimer = setInterval(() => {
    idx += 2;
    if (idx >= text.length) {
      heroCodeBodyEl.textContent = text;
      clearInterval(heroStreamTimer);
      heroStreamTimer = null;
    } else {
      heroCodeBodyEl.textContent = text.slice(0, idx);
    }
  }, stepMs);
}

// Optical wave interpolation state
const waveState = {
  freq: MODALITIES.reasoning.wave.freq,
  freq2: MODALITIES.reasoning.wave.freq2,
  amp: MODALITIES.reasoning.wave.amp,
  spread: MODALITIES.reasoning.wave.spread,
  speed: MODALITIES.reasoning.wave.speed
};
let waveTarget = MODALITIES.reasoning.wave;

function applyModality(key, animateCode) {
  const cfg = MODALITIES[key] || MODALITIES.reasoning;
  activeModality = key;
  teleValueEl.textContent = cfg.teleVal;
  teleSubEl.textContent = cfg.teleSub;
  teleModelEl.textContent = cfg.teleModel;
  heroCodeRateEl.textContent = cfg.rate;
  kpiLeftValEl.textContent = cfg.kpiLeftVal;
  kpiLeftBarEl.style.width = cfg.kpiLeftPct + '%';
  kpiLeftLabelEl.textContent = cfg.kpiLeftLabel;
  kpiRightValEl.textContent = cfg.kpiRightVal;
  kpiRightLabelEl.textContent = cfg.kpiRightLabel;
  targetSpark = cfg.spark.slice();
  waveTarget = cfg.wave;

  if (animateCode) {
    streamHeroCode(cfg.code);
  } else {
    setHeroCodeImmediate(cfg.code);
  }

  document.querySelectorAll('#modalityTabs .ae-seg-btn').forEach(btn => {
    const active = btn.dataset.modality === key;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  });
}

applyModality('reasoning', false);

document.getElementById('modalityTabs').addEventListener('click', (e) => {
  const btn = e.target.closest('.ae-seg-btn');
  if (!btn) return;
  applyModality(btn.dataset.modality, false);
});

heroRunBtn.addEventListener('click', () => {
  streamHeroCode(MODALITIES[activeModality].code);
});

// Smooth scroll triggers
function scrollToPlayground(triggerRun) {
  const target = document.getElementById('03-playground');
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  if (triggerRun) {
    streamPreset(activePreset);
  }
}

document.getElementById('openPlaygroundBtn').addEventListener('click', () => scrollToPlayground(false));
document.getElementById('tryAetherBtn').addEventListener('click', () => scrollToPlayground(true));

// Section 2: Benchmarks
function applyBenchmark(suiteKey) {
  const vals = BENCHMARKS[suiteKey] || BENCHMARKS.reasoning;
  benchRows.forEach((row, idx) => {
    const pct = vals[idx];
    const fill = row.querySelector('.ae-bench-fill');
    const label = row.querySelector('.ae-bench-val');
    if (fill) fill.style.width = pct + '%';
    if (label) label.textContent = pct.toFixed(1) + '%';
  });
  document.querySelectorAll('#benchTabs .ae-seg-btn').forEach(btn => {
    const active = btn.dataset.bench === suiteKey;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  });
}

document.getElementById('benchTabs').addEventListener('click', (e) => {
  const btn = e.target.closest('.ae-seg-btn');
  if (!btn) return;
  applyBenchmark(btn.dataset.bench);
});

// Section 3: Live API Playground
let activePreset = 0;
let pgTimer = null;

function streamPreset(index, instant) {
  const p = PRESETS[index] || PRESETS[0];
  activePreset = index;
  termModelEl.textContent = p.model;
  termRateEl.textContent = p.rate;
  termPromptEl.textContent = p.prompt;

  document.querySelectorAll('#pgPresets .ae-preset-btn').forEach((btn, idx) => {
    const active = idx === index;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  });

  if (pgTimer) {
    clearInterval(pgTimer);
    pgTimer = null;
  }

  if (instant) {
    termStreamEl.textContent = p.response;
    return;
  }

  termStreamEl.textContent = '';
  let pos = 0;
  const speedMul = Math.max(0.4, FORMA.speed || 1);
  const interval = Math.max(8, Math.round(14 / speedMul));
  pgTimer = setInterval(() => {
    pos += 2;
    if (pos >= p.response.length) {
      termStreamEl.textContent = p.response;
      clearInterval(pgTimer);
      pgTimer = null;
    } else {
      termStreamEl.textContent = p.response.slice(0, pos);
    }
  }, interval);
}

// Initial state populated cleanly on load, then streams on preset switch or Run click
streamPreset(0, true);

document.getElementById('pgPresets').addEventListener('click', (e) => {
  const btn = e.target.closest('.ae-preset-btn');
  if (!btn) return;
  streamPreset(Number(btn.dataset.preset) || 0, false);
});

termRunBtn.addEventListener('click', () => {
  streamPreset(activePreset, false);
});

// Section 4: Pricing Toggle & Action Feedback
function applyBilling(mode) {
  const isBatch = mode === 'batch';
  priceFlashEl.textContent = isBatch ? '$0.20' : '$0.40';
  priceProEl.textContent = isBatch ? '$1.25' : '$2.50';
  document.querySelectorAll('#pricingTabs .ae-seg-btn').forEach(btn => {
    const active = btn.dataset.billing === mode;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  });
}

document.getElementById('pricingTabs').addEventListener('click', (e) => {
  const btn = e.target.closest('.ae-seg-btn');
  if (!btn) return;
  applyBilling(btn.dataset.billing);
});

function wireActionFeedback(btn) {
  let resetId = null;
  btn.addEventListener('click', () => {
    btn.textContent = btn.dataset.done;
    btn.classList.add('is-done');
    if (resetId) clearTimeout(resetId);
    resetId = setTimeout(() => {
      btn.textContent = btn.dataset.idle;
      btn.classList.remove('is-done');
      resetId = null;
    }, 2400);
  });
}
wireActionFeedback(document.getElementById('flashKeyBtn'));
wireActionFeedback(document.getElementById('proStartBtn'));

// 60fps HiDPI Procedural Optical Ribbon Canvas
const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let cw = 0;
let ch = 0;
let dpr = 1;

function resizeCanvas() {
  const rect = opticalCard.getBoundingClientRect();
  cw = Math.max(1, rect.width);
  ch = Math.max(1, rect.height);
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(cw * dpr);
  canvas.height = Math.round(ch * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
resizeCanvas();

const ro = new ResizeObserver(resizeCanvas);
ro.observe(opticalCard);

// Subtle pointer response on hero optical card
const pointer = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, active: 0, targetActive: 0 };
opticalCard.addEventListener('pointermove', (e) => {
  const r = opticalCard.getBoundingClientRect();
  pointer.tx = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
  pointer.ty = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
  pointer.targetActive = 1;
});
opticalCard.addEventListener('pointerleave', () => {
  pointer.tx = 0.5;
  pointer.ty = 0.5;
  pointer.targetActive = 0;
});

let phase = 0.42;
let lastTime = performance.now();

function drawOpticalFrame(now) {
  const rawDt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
  lastTime = now;
  const speedMul = Math.max(0, FORMA.speed ?? 1);
  const dt = reducedMotion ? 0 : rawDt * speedMul;

  // Smoothly interpolate wave parameters toward active modality
  const lerp = 1 - Math.exp(-rawDt * 5.2);
  waveState.freq += (waveTarget.freq - waveState.freq) * lerp;
  waveState.freq2 += (waveTarget.freq2 - waveState.freq2) * lerp;
  waveState.amp += (waveTarget.amp - waveState.amp) * lerp;
  waveState.spread += (waveTarget.spread - waveState.spread) * lerp;
  waveState.speed += (waveTarget.speed - waveState.speed) * lerp;

  pointer.x += (pointer.tx - pointer.x) * (1 - Math.exp(-rawDt * 6));
  pointer.y += (pointer.ty - pointer.y) * (1 - Math.exp(-rawDt * 6));
  pointer.active += (pointer.targetActive - pointer.active) * (1 - Math.exp(-rawDt * 4));

  // Smoothly morph sparkline SVG when modality changes
  let sparkDirty = false;
  for (let i = 0; i < currentSpark.length; i++) {
    const diff = targetSpark[i] - currentSpark[i];
    if (Math.abs(diff) > 0.06) {
      currentSpark[i] += diff * (1 - Math.exp(-rawDt * 9));
      sparkDirty = true;
    } else if (diff !== 0) {
      currentSpark[i] = targetSpark[i];
      sparkDirty = true;
    }
  }
  if (sparkDirty) renderSpark(currentSpark);

  phase += dt * waveState.speed;

  // Clear stage
  ctx.clearRect(0, 0, cw, ch);

  const [ar, ag, ab] = accentRgb;
  const breath = 0.90 + 0.10 * Math.sin(phase * 0.7);

  // Subtle deep cyan ambient radial glow centered beneath the ribbon arch
  const gx1 = cw * (0.62 + (pointer.x - 0.5) * 0.06 * pointer.active);
  const gy1 = ch * (0.62 + (pointer.y - 0.5) * 0.05 * pointer.active);
  const rad1 = Math.max(cw, ch) * 0.58;
  const g1 = ctx.createRadialGradient(gx1, gy1, 0, gx1, gy1, rad1);
  g1.addColorStop(0, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.145 * breath).toFixed(3) + ')');
  g1.addColorStop(0.45, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (0.055 * breath).toFixed(3) + ')');
  g1.addColorStop(1, 'rgba(' + ar + ',' + ag + ',' + ab + ',0)');
  ctx.fillStyle = g1;
  ctx.fillRect(0, 0, cw, ch);

  // Draw 22 airy parallel optical silk filaments sweeping bottom-left to mid-right
  const filamentCount = 22;
  const segments = 120;
  const isCompact = ch < 480;
  const scaleY = isCompact ? ch / 430 : ch / 690;
  const ampScaled = waveState.amp * scaleY;
  const spreadScaled = waveState.spread * scaleY * (isCompact ? 0.92 : 1.0);
  const pointerPull = (pointer.y - 0.5) * 26 * pointer.active * scaleY;

  for (let i = 0; i < filamentCount; i++) {
    const t = i / (filamentCount - 1); // 0 = upper edge, 1 = lower edge
    const s = (t - 0.5) * 2;           // -1 to +1

    // Volumetric Gaussian luminance bell: bright luminous silver-white core around t ~ 0.62,
    // softly feathered cyan halos toward both top (t -> 0) and bottom (t -> 1) edges
    const coreDist = (t - 0.60) / 0.28;
    const coreBell = Math.exp(-coreDist * coreDist * 0.85);
    const silverMix = Math.min(1, coreBell * 0.92);

    const rMix = Math.round(ar * (1 - silverMix) + 244 * silverMix);
    const gMix = Math.round(ag * (1 - silverMix) + 246 * silverMix);
    const bMix = Math.round(ab * (1 - silverMix) + 250 * silverMix);

    const baseAlpha = 0.055 + coreBell * 0.52;

    const lg = ctx.createLinearGradient(0, ch * 0.8, cw, ch * 0.58);
    lg.addColorStop(0.0, 'rgba(' + ar + ',' + ag + ',' + ab + ',' + (baseAlpha * 0.38).toFixed(3) + ')');
    lg.addColorStop(0.28, 'rgba(' + rMix + ',' + gMix + ',' + bMix + ',' + (baseAlpha * 0.88).toFixed(3) + ')');
    lg.addColorStop(0.68, 'rgba(' + rMix + ',' + gMix + ',' + bMix + ',' + (baseAlpha * 1.02).toFixed(3) + ')');
    lg.addColorStop(1.0, 'rgba(' + rMix + ',' + gMix + ',' + bMix + ',' + (baseAlpha * 0.72).toFixed(3) + ')');

    ctx.beginPath();
    ctx.strokeStyle = lg;
    ctx.lineWidth = 0.7 + coreBell * 0.85;

    for (let j = 0; j <= segments; j++) {
      const u = j / segments;
      const x = -cw * 0.02 + u * cw * 1.04;

      // Sweeping diagonal arch: starts gathered bottom-left, arches gracefully up mid-frame, flows out mid-right
      const startY = isCompact ? 0.85 : 0.75;
      const endY = isCompact ? 0.65 : 0.59;
      const archLift = Math.sin(Math.pow(u, 0.82) * Math.PI) * (isCompact ? 0.25 : 0.18);
      const baseY = ch * (startY + (endY - startY) * u - archLift);

      // Tightly bundled at bottom-left origin (u = 0), fanning out generously across mid & right
      const fanOpen = 0.10 + 0.90 * Math.pow(Math.sin(Math.min(1, u * 0.86) * Math.PI * 0.58), 0.82);
      const ribbonOffset = s * spreadScaled * fanOpen;

      // Graceful traveling harmonic undulation with gentle phase stagger across filaments
      const stagger = s * 0.52;
      const w1 = Math.sin(u * Math.PI * waveState.freq - phase + stagger) * ampScaled * 0.58;
      const w2 = Math.sin(u * Math.PI * waveState.freq2 - phase * 0.72 - stagger * 0.8) * ampScaled * 0.20;
      const waveEnv = Math.pow(Math.sin(Math.min(1, u * 0.96) * Math.PI), 0.65) * 0.85 + 0.15 * u;

      // Localized pointer bend
      const dxp = u - pointer.x;
      const pBend = Math.exp(-dxp * dxp * 9) * pointerPull;

      const y = baseY + ribbonOffset + (w1 + w2) * waveEnv + pBend;

      if (j === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  requestAnimationFrame(drawOpticalFrame);
}

requestAnimationFrame(drawOpticalFrame);

// Wire Forma Studio live parameter updates
if (typeof FORMA.onUpdate === 'function') {
  FORMA.onUpdate(({ params }) => {
    if (params && typeof params.accent === 'string') {
      syncAccent(params.accent);
    }
  });
}
`,
  },
];
