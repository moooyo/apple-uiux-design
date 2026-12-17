import type { ComponentItem } from '../../engine/types';

export const WEB_FORMA_OS: ComponentItem[] = [
  {
    slug: 'web-forma-os',
    section: 'web',
    group: 'web-flagship',
    titleZh: 'Forma · 本地优先效率软件旗舰官网',
    titleEn: 'Forma · Local-First Software Flagship',
    summaryZh: '纯白原生 macOS 质感四段式软件官网，首屏内嵌可真实操作的桌面工作区（视图切换、任务勾选/新增、⌘K 命令面板）、触感 Bento 矩阵、三步工作流与年/月订阅计费切换。',
    summaryEn: 'Crisp light 4-section software flagship with a working macOS Hero workspace (views, live tasks, embedded ⌘K command palette), tactile Bento grid, 3-step interactive workflow, and Yearly/Monthly pricing.',
    tags: ['旗舰官网', '效率软件', '实时工作台', '命令面板'],
    isNew: true,
    dateAdded: '2026-12-17',
    defaultStageTheme: 'light',
    params: [
      { key: 'accent', labelZh: '主色调', labelEn: 'Accent', type: 'color', defaultValue: '#0284c7' },
    ],
    designNotes: {
      intentZh: '零栅格图纯排版与几何交互，让访客在官网首屏直接体验键盘速度的本地优先笔记与任务流。',
      intentEn: 'Pure typographic and geometric software craft letting visitors use a live local-first macOS workspace right in the Hero.',
      useCasesZh: ['SaaS 与效率工具产品官网', '开发者桌面软件落地页'],
      useCasesEn: ['SaaS & productivity software website', 'Developer desktop app landing page'],
      engineeringZh: ['完整交互状态机：多视图、勾选计数、新建任务、内嵌 ⌘K 弹窗', '响应式 640px 紧凑横排标签栏无缝适配'],
      engineeringEn: ['Complete live state machine for views, task counters, inline composer, and embedded ⌘K palette', 'Responsive 640px horizontal tab-strip collapse for crisp card preview'],
    },
    html: `
<div class="fm-page" id="forma-page">
  <header class="fm-header">
    <div class="fm-container fm-header-inner">
      <a href="#workspace" class="fm-brand" data-scroll="#workspace">forma.</a>
      <nav class="fm-nav" aria-label="Primary">
        <a href="#workspace" class="fm-nav-link" data-scroll="#workspace">Workspace</a>
        <a href="#craft" class="fm-nav-link" data-scroll="#craft">Craft</a>
        <a href="#flow" class="fm-nav-link" data-scroll="#flow">Flow</a>
        <a href="#pricing" class="fm-nav-link" data-scroll="#pricing">Pricing</a>
      </nav>
      <a href="#pricing" class="fm-btn-dark fm-header-cta" data-scroll="#pricing">Download</a>
    </div>
  </header>

  <main>
    <!-- Section 1: Hero & Interactive macOS App Window -->
    <section class="fm-hero" id="workspace">
      <div class="fm-container">
        <div class="fm-hero-head">
          <h1 class="fm-hero-title">Think at keyboard speed.</h1>
          <p class="fm-hero-sub">Local-first notes and tasks.</p>
          <div class="fm-hero-actions">
            <a href="#pricing" class="fm-btn-dark fm-cta-primary" data-scroll="#pricing">Download for Mac</a>
            <button type="button" class="fm-btn-light fm-cta-cmd" id="fm-hero-cmd-btn">
              <span>Try Command</span>
              <kbd class="fm-kbd">⌘K</kbd>
            </button>
          </div>
        </div>

        <div class="fm-window-bezel">
          <div class="fm-window" id="fm-app-window" role="application" aria-label="Forma Desktop Workspace">
            <aside class="fm-sidebar">
              <div class="fm-traffic" aria-hidden="true">
                <span class="fm-dot"></span>
                <span class="fm-dot"></span>
                <span class="fm-dot"></span>
              </div>
              <div class="fm-tabs" role="tablist" aria-label="Workspace views">
                <button type="button" class="fm-tab is-active" role="tab" aria-selected="true" data-view="today">
                  <span class="fm-tab-left">
                    <span class="fm-tab-dot"></span>
                    <span class="fm-tab-label">Today</span>
                  </span>
                  <span class="fm-tab-count tabular" data-count-for="today">2</span>
                </button>
                <button type="button" class="fm-tab" role="tab" aria-selected="false" data-view="inbox">
                  <span class="fm-tab-left">
                    <span class="fm-tab-dot"></span>
                    <span class="fm-tab-label">Inbox</span>
                  </span>
                  <span class="fm-tab-count tabular" data-count-for="inbox">2</span>
                </button>
                <button type="button" class="fm-tab" role="tab" aria-selected="false" data-view="roadmap">
                  <span class="fm-tab-left">
                    <span class="fm-tab-dot"></span>
                    <span class="fm-tab-label">Roadmap</span>
                  </span>
                  <span class="fm-tab-count tabular" data-count-for="roadmap">2</span>
                </button>
              </div>
              <div class="fm-sync-status">
                <span class="fm-sync-dot"></span>
                <span>Synced · 0 ms</span>
              </div>
            </aside>

            <div class="fm-pane">
              <div class="fm-pane-head">
                <h2 class="fm-pane-title" id="fm-pane-title">Today</h2>
                <button type="button" class="fm-quick-btn" id="fm-pane-cmd-btn">
                  <span>Quick Switch</span>
                  <kbd class="fm-kbd-mini">⌘K</kbd>
                </button>
              </div>

              <div class="fm-task-list" id="fm-task-list" role="list"></div>

              <div class="fm-composer" id="fm-composer">
                <input
                  type="text"
                  class="fm-composer-input"
                  id="fm-composer-input"
                  placeholder="Add a note or task..."
                  aria-label="Add a note or task"
                />
                <button type="button" class="fm-composer-submit" id="fm-composer-submit">Add</button>
              </div>
            </div>

            <!-- Embedded Frosted Command Palette -->
            <div class="fm-palette-backdrop" id="fm-palette" aria-hidden="true">
              <div class="fm-palette-dialog" role="dialog" aria-modal="true" aria-label="Command Palette">
                <div class="fm-palette-input-wrap">
                  <input
                    type="text"
                    class="fm-palette-input"
                    id="fm-palette-input"
                    placeholder="Jump to view..."
                    aria-label="Jump to view"
                  />
                </div>
                <div class="fm-palette-list" id="fm-palette-list" role="listbox"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 2: Asymmetric 2x2 Bento Grid -->
    <section class="fm-section" id="craft">
      <div class="fm-container">
        <div class="fm-divider"></div>
        <h2 class="fm-section-title">Built for flow.</h2>

        <div class="fm-bento-grid">
          <!-- Card 1: Instant Command (~60%) -->
          <article class="fm-bento-card fm-span-7">
            <div class="fm-bento-head">
              <h3 class="fm-bento-title">Instant Command</h3>
              <p class="fm-bento-sub">Jump anywhere in two keystrokes.</p>
            </div>
            <div class="fm-cmd-list" id="fm-bento-cmds">
              <button type="button" class="fm-cmd-row is-active" data-cmd="0">
                <span class="fm-cmd-name">Switch to Today</span>
                <span class="fm-cmd-ms mono">2.1 ms</span>
              </button>
              <button type="button" class="fm-cmd-row" data-cmd="1">
                <span class="fm-cmd-name">Create Daily Note</span>
                <span class="fm-cmd-ms mono">1.4 ms</span>
              </button>
              <button type="button" class="fm-cmd-row" data-cmd="2">
                <span class="fm-cmd-name">Export Markdown</span>
                <span class="fm-cmd-ms mono">3.2 ms</span>
              </button>
            </div>
          </article>

          <!-- Card 2: Local-First Engine (~40%) -->
          <article class="fm-bento-card fm-span-5 fm-engine-card">
            <div class="fm-bento-head">
              <h3 class="fm-bento-title">Local-First Engine</h3>
              <p class="fm-bento-sub">Zero spinner waits.</p>
            </div>
            <div class="fm-engine-body">
              <div class="fm-engine-metric tabular" id="fm-engine-metric">0 ms</div>
              <div class="fm-seg fm-engine-seg" id="fm-engine-seg" role="group" aria-label="Engine latency mode">
                <button type="button" class="fm-seg-btn is-active" data-engine="local">Local Write</button>
                <button type="button" class="fm-seg-btn" data-engine="cloud">Cloud Sync</button>
              </div>
            </div>
          </article>

          <!-- Card 3: Tactile Shortcuts (50%) -->
          <article class="fm-bento-card fm-span-6 fm-keys-card">
            <div class="fm-bento-head">
              <h3 class="fm-bento-title">Tactile Shortcuts</h3>
              <p class="fm-bento-sub">Every action under your fingers.</p>
            </div>
            <div class="fm-keys-stage">
              <div class="fm-keycaps" id="fm-keycaps">
                <button type="button" class="fm-keycap" data-status="Opened Quick Switch">⌘K</button>
                <button type="button" class="fm-keycap" data-status="Created Blank Note">⌘N</button>
                <button type="button" class="fm-keycap" data-status="Toggled Focus Mode">⌘.</button>
              </div>
              <div class="fm-key-status" id="fm-key-status">Press any keycap</div>
            </div>
          </article>

          <!-- Card 4: Plain Markdown (50%) -->
          <article class="fm-bento-card fm-span-6 fm-md-card">
            <div class="fm-bento-head">
              <h3 class="fm-bento-title">Plain Markdown</h3>
              <p class="fm-bento-sub">Your files live on your disk forever.</p>
            </div>
            <div class="fm-md-list" id="fm-md-list">
              <button type="button" class="fm-md-row is-active" data-file="daily">
                <span class="fm-md-path mono">~/forma/2026-12-16.md</span>
                <span class="fm-md-size mono">4.2 KB</span>
              </button>
              <button type="button" class="fm-md-row" data-file="roadmap">
                <span class="fm-md-path mono">~/forma/roadmap.md</span>
                <span class="fm-md-size mono">6.8 KB</span>
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Section 3: 3-Step Workflow -->
    <section class="fm-section" id="flow">
      <div class="fm-container">
        <div class="fm-divider"></div>
        <div class="fm-workflow-grid">
          <div class="fm-workflow-left">
            <h2 class="fm-section-title fm-workflow-heading">Three beats.<br />Zero clutter.</h2>
            <div class="fm-steps" id="fm-steps" role="tablist" aria-label="Workflow steps">
              <button type="button" class="fm-step is-active" role="tab" aria-selected="true" data-step="0">
                <span class="fm-step-idx mono">01</span>
                <span class="fm-step-copy">
                  <span class="fm-step-title">Capture</span>
                  <span class="fm-step-desc">Drop thoughts globally without switching apps.</span>
                </span>
              </button>
              <button type="button" class="fm-step" role="tab" aria-selected="false" data-step="1">
                <span class="fm-step-idx mono">02</span>
                <span class="fm-step-copy">
                  <span class="fm-step-title">Focus</span>
                  <span class="fm-step-desc">Pull three priorities into Today.</span>
                </span>
              </button>
              <button type="button" class="fm-step" role="tab" aria-selected="false" data-step="2">
                <span class="fm-step-idx mono">03</span>
                <span class="fm-step-copy">
                  <span class="fm-step-title">Share</span>
                  <span class="fm-step-desc">One clean link when a note is ready.</span>
                </span>
              </button>
            </div>
          </div>

          <div class="fm-workflow-stage">
            <div class="fm-preview-card" id="fm-preview-card"></div>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 4: Pricing -->
    <section class="fm-section fm-pricing-section" id="pricing">
      <div class="fm-container">
        <div class="fm-divider"></div>
        <div class="fm-pricing-head">
          <h2 class="fm-section-title fm-pricing-title">Simple pricing.</h2>
          <div class="fm-seg fm-billing-seg" id="fm-billing-seg" role="group" aria-label="Billing interval">
            <button type="button" class="fm-seg-btn is-active" data-billing="yearly">Yearly</button>
            <button type="button" class="fm-seg-btn" data-billing="monthly">Monthly</button>
          </div>
        </div>

        <div class="fm-pricing-grid">
          <article class="fm-plan-card fm-plan-light">
            <div class="fm-plan-top">
              <div class="fm-plan-name">Personal</div>
              <div class="fm-plan-price">
                <span class="fm-price-num tabular">$0</span>
                <span class="fm-price-unit">/ forever</span>
              </div>
            </div>
            <ul class="fm-plan-list">
              <li>Unlimited local Markdown notes</li>
              <li>Native macOS &amp; iOS apps</li>
              <li>Full keyboard command palette</li>
            </ul>
            <button type="button" class="fm-plan-btn fm-plan-btn-light" id="fm-btn-free" data-default="Download Free" data-done="Download started">Download Free</button>
          </article>

          <article class="fm-plan-card fm-plan-dark">
            <div class="fm-plan-top">
              <div class="fm-plan-name">Pro Sync</div>
              <div class="fm-plan-price">
                <span class="fm-price-num tabular" id="fm-pro-price">$6</span>
                <span class="fm-price-unit">/ mo</span>
              </div>
            </div>
            <ul class="fm-plan-list">
              <li>End-to-end encrypted multi-device sync</li>
              <li>Instant read-only web publishing</li>
              <li>90-day snapshot history</li>
            </ul>
            <button type="button" class="fm-plan-btn fm-plan-btn-dark" id="fm-btn-pro" data-default="Start 14-Day Trial" data-done="Trial ready">Start 14-Day Trial</button>
          </article>
        </div>
      </div>
    </section>
  </main>

  <footer class="fm-footer">
    <div class="fm-container">
      <div class="fm-divider"></div>
      <div class="fm-footer-inner">
        <span class="fm-footer-brand">forma.</span>
        <span class="fm-footer-loc">San Francisco · Copenhagen</span>
      </div>
    </div>
  </footer>
</div>
`,
    css: `
:root {
  --fm-bg: #ffffff;
  --fm-surface: #f6f7f9;
  --fm-ink: #111214;
  --fm-ink-muted: #6e717a;
  --fm-ink-subtle: #9ca0aa;
  --fm-border: rgba(17, 18, 20, 0.086);
  --fm-border-soft: rgba(17, 18, 20, 0.065);
  --fm-accent: #0284c7;
  --fm-accent-soft: #e6f3fa;
  --fm-sync: #10b981;
  --fm-ease: cubic-bezier(0.22, 1, 0.36, 1);
  --fm-dur: 220ms;
}

html, body {
  background: var(--fm-bg);
  color: var(--fm-ink);
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", Inter, "Helvetica Neue", system-ui, sans-serif;
  scroll-behavior: smooth;
}

.fm-page {
  background: var(--fm-bg);
  color: var(--fm-ink);
  min-height: 100%;
  width: 100%;
}

.fm-container {
  width: 100%;
  max-width: 1240px;
  margin: 0 auto;
  padding: 0 48px;
}

@media (min-width: 1280px) {
  .fm-container {
    max-width: 1144px;
    padding: 0;
  }
}

.fm-divider {
  width: 100%;
  height: 1px;
  background: var(--fm-border);
}

/* Header */
.fm-header {
  position: sticky;
  top: 0;
  z-index: 40;
  height: 72px;
  background: rgba(255, 255, 255, 0.88);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
}

.fm-header-inner {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

.fm-brand {
  font-size: 19px;
  font-weight: 640;
  letter-spacing: -0.04em;
  color: var(--fm-ink);
  text-decoration: none;
  line-height: 1;
}

.fm-nav {
  display: flex;
  align-items: center;
  gap: 30px;
}

.fm-nav-link {
  font-size: 14px;
  font-weight: 420;
  color: var(--fm-ink-muted);
  text-decoration: none;
  transition: color var(--fm-dur) var(--fm-ease);
}

.fm-nav-link:hover {
  color: var(--fm-ink);
}

.fm-btn-dark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: var(--fm-ink);
  color: #ffffff;
  border: none;
  border-radius: 999px;
  text-decoration: none;
  cursor: pointer;
  font-family: inherit;
  transition: transform var(--fm-dur) var(--fm-ease), opacity var(--fm-dur) var(--fm-ease), box-shadow var(--fm-dur) var(--fm-ease);
}

.fm-btn-dark:hover {
  opacity: 0.9;
}

.fm-btn-dark:active {
  transform: scale(0.97);
}

.fm-header-cta {
  height: 36px;
  padding: 0 16px;
  font-size: 13px;
  font-weight: 540;
}

/* Section 1: Hero */
.fm-hero {
  padding: 24px 0 44px;
}

.fm-hero-head {
  text-align: center;
  max-width: 680px;
  margin: 0 auto;
}

.fm-hero-title {
  margin: 0;
  font-size: clamp(36px, 4.8vw, 64px);
  font-weight: 580;
  letter-spacing: -0.045em;
  line-height: 1.02;
  color: var(--fm-ink);
}

.fm-hero-sub {
  margin: 13px 0 0;
  font-size: clamp(15px, 1.35vw, 18px);
  font-weight: 420;
  letter-spacing: -0.012em;
  color: var(--fm-ink-muted);
}

.fm-hero-actions {
  margin-top: 22px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  flex-wrap: wrap;
}

.fm-cta-primary {
  height: 44px;
  padding: 0 22px;
  font-size: 14px;
  font-weight: 540;
  letter-spacing: -0.01em;
}

.fm-btn-light {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 44px;
  padding: 0 18px;
  background: var(--fm-surface);
  color: var(--fm-ink);
  border: 1px solid var(--fm-border);
  border-radius: 999px;
  font-family: inherit;
  font-size: 13.5px;
  font-weight: 500;
  cursor: pointer;
  transition: transform var(--fm-dur) var(--fm-ease), background-color var(--fm-dur) var(--fm-ease), border-color var(--fm-dur) var(--fm-ease);
}

.fm-btn-light:hover {
  background: #eff1f5;
  border-color: rgba(17, 18, 20, 0.14);
}

.fm-btn-light:active {
  transform: scale(0.97);
}

.fm-kbd {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 22px;
  padding: 0 6px;
  border-radius: 6px;
  background: #ffffff;
  border: 1px solid rgba(17, 18, 20, 0.1);
  box-shadow: 0 1px 0 rgba(17, 18, 20, 0.05);
  font-family: "SF Mono", "JetBrains Mono", ui-monospace, monospace;
  font-size: 11px;
  font-weight: 500;
  color: var(--fm-ink-muted);
}

/* macOS App Window */
.fm-window-bezel {
  max-width: 1020px;
  margin: 29px auto 0;
  padding: 10px;
  border-radius: 22px;
  border: 1px solid var(--fm-border);
  background: linear-gradient(180deg, rgba(246, 247, 249, 0.85) 0%, rgba(255, 255, 255, 0.96) 100%);
  box-shadow:
    0 32px 72px -30px rgba(17, 18, 20, 0.18),
    0 8px 24px -12px rgba(17, 18, 20, 0.08);
}

.fm-window {
  position: relative;
  display: grid;
  grid-template-columns: 224px 1fr;
  min-height: 430px;
  background: #ffffff;
  border-radius: 18px;
  border: 1px solid rgba(17, 18, 20, 0.075);
  overflow: hidden;
}

.fm-sidebar {
  background: var(--fm-surface);
  border-right: 1px solid rgba(17, 18, 20, 0.075);
  padding: 20px 14px 16px;
  display: flex;
  flex-direction: column;
}

.fm-traffic {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 0 6px;
  margin-bottom: 20px;
}

.fm-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: rgba(17, 18, 20, 0.12);
}

.fm-tabs {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.fm-tab {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
  height: 36px;
  padding: 0 11px;
  border-radius: 10px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--fm-ink-muted);
  font-family: inherit;
  font-size: 13.5px;
  font-weight: 480;
  cursor: pointer;
  transition: background-color var(--fm-dur) var(--fm-ease), color var(--fm-dur) var(--fm-ease), border-color var(--fm-dur) var(--fm-ease), box-shadow var(--fm-dur) var(--fm-ease);
}

.fm-tab:hover {
  color: var(--fm-ink);
  background: rgba(255, 255, 255, 0.55);
}

.fm-tab.is-active {
  background: #ffffff;
  color: var(--fm-ink);
  font-weight: 540;
  border-color: rgba(17, 18, 20, 0.065);
  box-shadow: 0 1px 3px rgba(17, 18, 20, 0.05);
}

.fm-tab-left {
  display: inline-flex;
  align-items: center;
  gap: 9px;
}

.fm-tab-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: rgba(17, 18, 20, 0.2);
  transition: background-color var(--fm-dur) var(--fm-ease), transform var(--fm-dur) var(--fm-ease);
}

.fm-tab.is-active .fm-tab-dot {
  background: var(--fm-accent);
  transform: scale(1.1);
}

.fm-tab-count {
  font-size: 12px;
  font-weight: 460;
  color: var(--fm-ink-subtle);
}

.fm-tab.is-active .fm-tab-count {
  color: var(--fm-ink-muted);
}

.fm-sync-status {
  margin-top: auto;
  padding: 6px 8px 2px;
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 12px;
  color: var(--fm-ink-muted);
}

.fm-sync-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--fm-sync);
  box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.14);
}

/* Main Workspace Pane */
.fm-pane {
  padding: 26px 32px 24px;
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.fm-pane-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 18px;
}

.fm-pane-title {
  margin: 0;
  font-size: 22px;
  font-weight: 600;
  letter-spacing: -0.03em;
  color: var(--fm-ink);
}

.fm-quick-btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 32px;
  padding: 0 9px 0 11px;
  border-radius: 9px;
  background: var(--fm-surface);
  border: 1px solid var(--fm-border);
  color: var(--fm-ink-muted);
  font-family: inherit;
  font-size: 12.5px;
  font-weight: 480;
  cursor: pointer;
  transition: background-color var(--fm-dur) var(--fm-ease), color var(--fm-dur) var(--fm-ease), transform var(--fm-dur) var(--fm-ease);
}

.fm-quick-btn:hover {
  background: #eff1f5;
  color: var(--fm-ink);
}

.fm-quick-btn:active {
  transform: scale(0.97);
}

.fm-kbd-mini {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 20px;
  padding: 0 5px;
  border-radius: 5px;
  background: #ffffff;
  border: 1px solid rgba(17, 18, 20, 0.09);
  font-family: "SF Mono", "JetBrains Mono", ui-monospace, monospace;
  font-size: 10.5px;
  color: var(--fm-ink-muted);
}

.fm-task-list {
  display: flex;
  flex-direction: column;
  flex: 1;
}

.fm-task-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 11px 8px;
  border: none;
  background: transparent;
  width: 100%;
  text-align: left;
  font-family: inherit;
  cursor: pointer;
  border-radius: 9px;
  transition: background-color 160ms var(--fm-ease);
}

.fm-task-row:hover {
  background: rgba(246, 247, 249, 0.85);
}

.fm-check {
  width: 18px;
  height: 18px;
  flex-shrink: 0;
  border-radius: 6px;
  border: 1.5px solid rgba(17, 18, 20, 0.2);
  background: #ffffff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: transparent;
  font-size: 11px;
  font-weight: 700;
  line-height: 1;
  transition: background-color var(--fm-dur) var(--fm-ease), border-color var(--fm-dur) var(--fm-ease), transform 180ms var(--fm-ease), color 160ms var(--fm-ease);
}

.fm-task-row.is-done .fm-check {
  background: var(--fm-accent);
  border-color: var(--fm-accent);
  color: #ffffff;
}

.fm-task-row:active .fm-check {
  transform: scale(0.9);
}

.fm-task-text {
  flex: 1;
  font-size: 14px;
  font-weight: 440;
  color: var(--fm-ink);
  letter-spacing: -0.008em;
  transition: color var(--fm-dur) var(--fm-ease);
}

.fm-task-row.is-done .fm-task-text {
  color: var(--fm-ink-subtle);
  text-decoration: line-through;
}

.fm-task-tag {
  padding: 4px 10px;
  border-radius: 999px;
  background: var(--fm-surface);
  font-size: 11.5px;
  font-weight: 500;
  color: var(--fm-ink-muted);
  flex-shrink: 0;
}

/* Composer */
.fm-composer {
  margin-top: 16px;
  padding-top: 14px;
  border-top: 1px solid rgba(17, 18, 20, 0.065);
  display: flex;
  align-items: center;
  gap: 10px;
}

.fm-composer-input {
  flex: 1;
  height: 38px;
  padding: 0 14px;
  border-radius: 9px;
  background: var(--fm-surface);
  border: 1px solid transparent;
  font-family: inherit;
  font-size: 13.5px;
  color: var(--fm-ink);
  outline: none;
  transition: border-color var(--fm-dur) var(--fm-ease), background-color var(--fm-dur) var(--fm-ease), box-shadow var(--fm-dur) var(--fm-ease);
}

.fm-composer-input::placeholder {
  color: var(--fm-ink-subtle);
}

.fm-composer-input:focus {
  background: #ffffff;
  border-color: var(--fm-accent);
  box-shadow: 0 0 0 3px var(--fm-accent-soft);
}

.fm-composer-submit {
  height: 38px;
  padding: 0 16px;
  border-radius: 9px;
  border: none;
  background: var(--fm-ink);
  color: #ffffff;
  font-family: inherit;
  font-size: 13px;
  font-weight: 540;
  cursor: pointer;
  transition: transform var(--fm-dur) var(--fm-ease), opacity var(--fm-dur) var(--fm-ease);
}

.fm-composer-submit:hover {
  opacity: 0.9;
}

.fm-composer-submit:active {
  transform: scale(0.96);
}

/* Embedded Frosted Command Palette */
.fm-palette-backdrop {
  position: absolute;
  inset: 0;
  z-index: 25;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 64px 20px 20px;
  background: rgba(17, 18, 20, 0.14);
  backdrop-filter: blur(5px);
  -webkit-backdrop-filter: blur(5px);
  opacity: 0;
  pointer-events: none;
  transition: opacity var(--fm-dur) var(--fm-ease);
}

.fm-palette-backdrop.is-open {
  opacity: 1;
  pointer-events: auto;
}

.fm-palette-dialog {
  width: min(440px, 100%);
  background: #ffffff;
  border-radius: 16px;
  border: 1px solid rgba(17, 18, 20, 0.09);
  box-shadow:
    0 24px 60px -16px rgba(17, 18, 20, 0.24),
    0 4px 14px -4px rgba(17, 18, 20, 0.08);
  overflow: hidden;
  transform: scale(0.96) translateY(6px);
  transition: transform var(--fm-dur) var(--fm-ease);
}

.fm-palette-backdrop.is-open .fm-palette-dialog {
  transform: scale(1) translateY(0);
}

.fm-palette-input-wrap {
  border-bottom: 1px solid rgba(17, 18, 20, 0.08);
}

.fm-palette-input {
  width: 100%;
  height: 50px;
  padding: 0 18px;
  border: none;
  background: transparent;
  font-family: inherit;
  font-size: 14.5px;
  color: var(--fm-ink);
  outline: none;
}

.fm-palette-input::placeholder {
  color: var(--fm-ink-subtle);
}

.fm-palette-list {
  padding: 8px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.fm-palette-item {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 11px 12px;
  border-radius: 10px;
  border: none;
  background: transparent;
  font-family: inherit;
  font-size: 13.5px;
  font-weight: 480;
  color: var(--fm-ink);
  cursor: pointer;
  text-align: left;
  transition: background-color 140ms var(--fm-ease), color 140ms var(--fm-ease);
}

.fm-palette-item:hover,
.fm-palette-item.is-selected {
  background: var(--fm-surface);
}

.fm-palette-shortcut {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 22px;
  padding: 0 7px;
  border-radius: 6px;
  background: #ffffff;
  border: 1px solid rgba(17, 18, 20, 0.1);
  font-family: "SF Mono", "JetBrains Mono", ui-monospace, monospace;
  font-size: 11px;
  letter-spacing: 0.06em;
  color: var(--fm-ink-muted);
}

.fm-palette-empty {
  padding: 16px 12px;
  font-size: 13px;
  color: var(--fm-ink-subtle);
  text-align: center;
}

/* Shared Section Typography */
.fm-section {
  padding: 0 0 72px;
}

.fm-section .fm-divider {
  margin-bottom: 72px;
}

.fm-section-title {
  margin: 0 0 36px;
  font-size: clamp(30px, 3.2vw, 44px);
  font-weight: 560;
  letter-spacing: -0.04em;
  line-height: 1.06;
  color: var(--fm-ink);
}

/* Section 2: Asymmetric 2x2 Bento */
.fm-bento-grid {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 20px;
}

.fm-span-7 { grid-column: span 7; }
.fm-span-5 { grid-column: span 5; }
.fm-span-6 { grid-column: span 6; }

.fm-bento-card {
  background: var(--fm-surface);
  border: 1px solid var(--fm-border);
  border-radius: 18px;
  padding: 28px;
  min-height: 290px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 24px;
}

.fm-bento-title {
  margin: 0;
  font-size: 16.5px;
  font-weight: 600;
  letter-spacing: -0.02em;
  color: var(--fm-ink);
}

.fm-bento-sub {
  margin: 5px 0 0;
  font-size: 13.5px;
  color: var(--fm-ink-muted);
}

/* Bento Card 1: Instant Command */
.fm-cmd-list {
  display: flex;
  flex-direction: column;
  gap: 2px;
  background: #ffffff;
  border: 1px solid rgba(17, 18, 20, 0.075);
  border-radius: 14px;
  padding: 8px;
  box-shadow: 0 10px 26px -14px rgba(17, 18, 20, 0.12);
}

.fm-cmd-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  height: 40px;
  padding: 0 13px;
  border-radius: 9px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--fm-ink-muted);
  font-family: inherit;
  font-size: 13.2px;
  font-weight: 460;
  cursor: pointer;
  transition: background-color var(--fm-dur) var(--fm-ease), color var(--fm-dur) var(--fm-ease), transform 160ms var(--fm-ease);
}

.fm-cmd-row:hover {
  background: rgba(246, 247, 249, 0.8);
  color: var(--fm-ink);
}

.fm-cmd-row:active {
  transform: scale(0.99);
}

.fm-cmd-row.is-active {
  background: var(--fm-accent-soft);
  color: var(--fm-ink);
  font-weight: 580;
}

.fm-cmd-ms {
  font-size: 12px;
  font-weight: 520;
  color: var(--fm-accent);
}

/* Bento Card 2: Local-First Engine */
.fm-engine-body {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 18px;
}

.fm-engine-metric {
  font-size: clamp(44px, 4.4vw, 60px);
  font-weight: 560;
  letter-spacing: -0.045em;
  line-height: 1;
  color: var(--fm-ink);
  transition: transform 200ms var(--fm-ease), opacity 200ms var(--fm-ease);
}

.fm-engine-metric.is-pulse {
  transform: translateY(-2px);
  opacity: 0.72;
}

/* Segmented Control */
.fm-seg {
  display: inline-flex;
  align-items: center;
  padding: 4px;
  border-radius: 999px;
  background: #eceef2;
  border: 1px solid rgba(17, 18, 20, 0.06);
  gap: 2px;
}

.fm-engine-seg {
  background: #ffffff;
  border: 1px solid var(--fm-border);
  padding: 3px;
}

.fm-billing-seg {
  background: var(--fm-surface);
  border: 1px solid var(--fm-border);
}

.fm-seg-btn {
  height: 32px;
  padding: 0 14px;
  border-radius: 999px;
  border: none;
  background: transparent;
  color: var(--fm-ink-muted);
  font-family: inherit;
  font-size: 12.5px;
  font-weight: 520;
  cursor: pointer;
  transition: background-color var(--fm-dur) var(--fm-ease), color var(--fm-dur) var(--fm-ease), box-shadow var(--fm-dur) var(--fm-ease), transform 150ms var(--fm-ease);
}

.fm-seg-btn:hover {
  color: var(--fm-ink);
}

.fm-seg-btn.is-active {
  background: #ffffff;
  color: var(--fm-ink);
  font-weight: 580;
  box-shadow: 0 1px 3px rgba(17, 18, 20, 0.09);
}

.fm-engine-seg .fm-seg-btn {
  height: 30px;
  padding: 0 13px;
}

.fm-engine-seg .fm-seg-btn.is-active {
  background: var(--fm-ink);
  color: #ffffff;
  box-shadow: none;
}

/* Bento Card 3: Tactile Shortcuts */
.fm-keys-stage {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}

.fm-keycaps {
  display: flex;
  align-items: center;
  gap: 12px;
}

.fm-keycap {
  min-width: 58px;
  height: 54px;
  padding: 0 16px;
  border-radius: 13px;
  background: linear-gradient(180deg, #ffffff 0%, #fafbfc 100%);
  border: 1px solid rgba(17, 18, 20, 0.14);
  box-shadow:
    0 4px 0 rgba(17, 18, 20, 0.1),
    0 8px 16px -8px rgba(17, 18, 20, 0.14),
    inset 0 1px 0 rgba(255, 255, 255, 0.9);
  color: var(--fm-ink);
  font-family: inherit;
  font-size: 15px;
  font-weight: 540;
  cursor: pointer;
  transition: transform 120ms var(--fm-ease), box-shadow 120ms var(--fm-ease), border-color 140ms var(--fm-ease), color 140ms var(--fm-ease);
}

.fm-keycap:hover {
  border-color: rgba(17, 18, 20, 0.24);
}

.fm-keycap:active,
.fm-keycap.is-pressed {
  transform: translateY(3px);
  box-shadow:
    0 1px 0 rgba(17, 18, 20, 0.12),
    0 2px 6px -2px rgba(17, 18, 20, 0.12);
}

.fm-keycap.is-active {
  border-color: var(--fm-accent);
  color: var(--fm-accent);
}

.fm-key-status {
  font-size: 13px;
  font-weight: 540;
  color: var(--fm-accent);
  min-height: 18px;
  transition: opacity var(--fm-dur) var(--fm-ease);
}

/* Bento Card 4: Plain Markdown */
.fm-md-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
  background: #ffffff;
  border: 1px solid rgba(17, 18, 20, 0.075);
  border-radius: 14px;
  padding: 8px;
  box-shadow: 0 10px 26px -14px rgba(17, 18, 20, 0.12);
}

.fm-md-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  height: 40px;
  padding: 0 13px;
  border-radius: 9px;
  background: transparent;
  border: 1px solid transparent;
  color: var(--fm-ink-muted);
  cursor: pointer;
  transition: background-color var(--fm-dur) var(--fm-ease), color var(--fm-dur) var(--fm-ease), transform 150ms var(--fm-ease);
}

.fm-md-row:hover {
  background: rgba(246, 247, 249, 0.8);
}

.fm-md-row.is-active {
  background: var(--fm-accent-soft);
}

.fm-md-path {
  font-size: 12.6px;
  color: var(--fm-ink-muted);
}

.fm-md-row.is-active .fm-md-path {
  color: var(--fm-ink);
  font-weight: 600;
}

.fm-md-size {
  font-size: 12px;
  font-weight: 520;
  color: var(--fm-accent);
}

/* Section 3: 3-Step Workflow */
.fm-workflow-grid {
  display: grid;
  grid-template-columns: 450px 1fr;
  gap: 64px;
  align-items: center;
}

.fm-workflow-heading {
  margin-bottom: 28px;
}

.fm-steps {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.fm-step {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  width: 100%;
  padding: 18px 20px;
  border-radius: 14px;
  border: 1px solid transparent;
  background: transparent;
  text-align: left;
  font-family: inherit;
  cursor: pointer;
  transition: background-color var(--fm-dur) var(--fm-ease), border-color var(--fm-dur) var(--fm-ease);
}

.fm-step:hover {
  background: rgba(246, 247, 249, 0.6);
}

.fm-step.is-active {
  background: var(--fm-surface);
  border-color: var(--fm-border);
}

.fm-step-idx {
  font-size: 12px;
  font-weight: 560;
  color: var(--fm-ink-subtle);
  padding-top: 3px;
  transition: color var(--fm-dur) var(--fm-ease);
}

.fm-step.is-active .fm-step-idx {
  color: var(--fm-accent);
}

.fm-step-copy {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.fm-step-title {
  font-size: 16px;
  font-weight: 580;
  letter-spacing: -0.02em;
  color: var(--fm-ink);
}

.fm-step-desc {
  font-size: 13.5px;
  color: var(--fm-ink-muted);
  line-height: 1.45;
}

.fm-workflow-stage {
  min-height: 360px;
  background: var(--fm-surface);
  border: 1px solid var(--fm-border);
  border-radius: 18px;
  padding: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.fm-preview-card {
  width: 100%;
  max-width: 458px;
  background: #ffffff;
  border-radius: 16px;
  border: 1px solid rgba(17, 18, 20, 0.075);
  box-shadow:
    0 22px 48px -24px rgba(17, 18, 20, 0.16),
    0 4px 12px -4px rgba(17, 18, 20, 0.06);
  padding: 22px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  transition: opacity 180ms var(--fm-ease), transform 220ms var(--fm-ease);
}

.fm-preview-card.is-switching {
  opacity: 0;
  transform: translateY(6px);
}

.fm-preview-title {
  font-size: 15px;
  font-weight: 600;
  letter-spacing: -0.02em;
  color: var(--fm-ink);
  margin-bottom: 2px;
}

.fm-preview-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 12px 14px;
  border-radius: 10px;
  background: var(--fm-surface);
}

.fm-preview-text {
  font-size: 13.5px;
  color: var(--fm-ink);
  letter-spacing: -0.008em;
}

.fm-preview-text.is-mono {
  font-family: "SF Mono", "JetBrains Mono", ui-monospace, monospace;
  font-size: 12.8px;
}

.fm-preview-badge {
  font-size: 12px;
  font-weight: 580;
  color: var(--fm-accent);
  flex-shrink: 0;
}

/* Section 4: Pricing */
.fm-pricing-section {
  padding-bottom: 72px;
}

.fm-pricing-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 36px;
  flex-wrap: wrap;
}

.fm-pricing-title {
  margin: 0;
}

.fm-pricing-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.fm-plan-card {
  border-radius: 18px;
  padding: 40px;
  min-height: 336px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 28px;
}

.fm-plan-light {
  background: var(--fm-surface);
  border: 1px solid var(--fm-border);
  color: var(--fm-ink);
}

.fm-plan-dark {
  background: var(--fm-ink);
  border: 1px solid var(--fm-ink);
  color: #ffffff;
}

.fm-plan-name {
  font-size: 15.5px;
  font-weight: 600;
  letter-spacing: -0.015em;
}

.fm-plan-price {
  margin-top: 12px;
  display: flex;
  align-items: baseline;
  gap: 3px;
}

.fm-price-num {
  font-size: 52px;
  font-weight: 580;
  letter-spacing: -0.04em;
  line-height: 1;
}

.fm-price-unit {
  font-size: 13.5px;
  color: var(--fm-ink-muted);
}

.fm-plan-dark .fm-price-unit {
  color: rgba(255, 255, 255, 0.56);
}

.fm-plan-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 11px;
  font-size: 14px;
  color: var(--fm-ink-muted);
}

.fm-plan-dark .fm-plan-list {
  color: rgba(255, 255, 255, 0.68);
}

.fm-plan-btn {
  width: 100%;
  height: 46px;
  border-radius: 999px;
  font-family: inherit;
  font-size: 14px;
  font-weight: 560;
  cursor: pointer;
  transition: transform var(--fm-dur) var(--fm-ease), background-color var(--fm-dur) var(--fm-ease), opacity var(--fm-dur) var(--fm-ease), color var(--fm-dur) var(--fm-ease);
}

.fm-plan-btn:active {
  transform: scale(0.98);
}

.fm-plan-btn-light {
  background: #ffffff;
  color: var(--fm-ink);
  border: 1px solid rgba(17, 18, 20, 0.1);
}

.fm-plan-btn-light:hover {
  border-color: rgba(17, 18, 20, 0.22);
}

.fm-plan-btn-dark {
  background: #ffffff;
  color: var(--fm-ink);
  border: none;
}

.fm-plan-btn-dark:hover {
  opacity: 0.92;
}

.fm-plan-btn.is-done {
  color: var(--fm-accent);
}

/* Footer */
.fm-footer {
  padding-bottom: 40px;
}

.fm-footer-inner {
  padding-top: 28px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.fm-footer-brand {
  font-size: 15px;
  font-weight: 620;
  letter-spacing: -0.03em;
  color: var(--fm-ink-muted);
}

.fm-footer-loc {
  font-size: 13.5px;
  color: var(--fm-ink-muted);
}

/* Responsive <= 960px */
@media (max-width: 960px) {
  .fm-container {
    padding: 0 28px;
  }
  .fm-span-7, .fm-span-5, .fm-span-6 {
    grid-column: span 12;
  }
  .fm-workflow-grid {
    grid-template-columns: 1fr;
    gap: 32px;
  }
  .fm-pricing-grid {
    grid-template-columns: 1fr;
  }
}

/* Responsive <= 720px (including 640x400 card cover) */
@media (max-width: 720px) {
  .fm-container {
    padding: 0 24px;
  }
  .fm-header {
    height: 70px;
  }
  .fm-nav {
    display: none;
  }
  .fm-hero {
    padding: 20px 0 36px;
  }
  .fm-hero-title {
    font-size: clamp(32px, 6.4vw, 44px);
  }
  .fm-hero-sub {
    margin-top: 10px;
    font-size: 15.5px;
  }
  .fm-hero-actions {
    margin-top: 18px;
  }
  .fm-window-bezel {
    margin-top: 24px;
    padding: 8px;
    border-radius: 20px;
  }
  .fm-window {
    grid-template-columns: 1fr;
    min-height: 360px;
    border-radius: 15px;
  }
  .fm-sidebar {
    border-right: none;
    border-bottom: 1px solid rgba(17, 18, 20, 0.075);
    padding: 14px 16px 14px;
    gap: 12px;
  }
  .fm-traffic {
    margin-bottom: 0;
    padding: 0 2px;
  }
  .fm-tabs {
    flex-direction: row;
    align-items: center;
    gap: 6px;
    overflow-x: auto;
  }
  .fm-tab {
    width: auto;
    height: 34px;
    padding: 0 12px;
    gap: 6px;
    flex-shrink: 0;
  }
  .fm-sync-status {
    display: none;
  }
  .fm-pane {
    padding: 20px 18px 18px;
  }
  .fm-workflow-stage {
    padding: 24px;
    min-height: 280px;
  }
  .fm-plan-card {
    padding: 28px;
  }
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    transition-duration: 0.01ms !important;
    animation-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
`,
    js: `
const root = stage.querySelector('#forma-page');
if (!root) return;

// Accent color helper: compute crisp soft tint from hex accent
function hexToSoftTint(hex) {
  const clean = String(hex || '#0284c7').replace('#', '').trim();
  const full = clean.length === 3
    ? clean.split('').map((c) => c + c).join('')
    : clean.padEnd(6, '0').slice(0, 6);
  const num = parseInt(full, 16);
  if (Number.isNaN(num)) return '#e6f3fa';
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  // Blend 11% accent over pure white for clean opaque highlight
  const mr = Math.round(r * 0.11 + 255 * 0.89);
  const mg = Math.round(g * 0.11 + 255 * 0.89);
  const mb = Math.round(b * 0.11 + 255 * 0.89);
  return 'rgb(' + mr + ', ' + mg + ', ' + mb + ')';
}

function applyParams() {
  const accent = (FORMA.params && FORMA.params.accent) || '#0284c7';
  const speed = Math.max(0.25, Number(FORMA.speed) || 1);
  document.documentElement.style.setProperty('--fm-accent', accent);
  document.documentElement.style.setProperty('--fm-accent-soft', hexToSoftTint(accent));
  document.documentElement.style.setProperty('--fm-dur', Math.round(220 / speed) + 'ms');
}

applyParams();
if (typeof FORMA.onUpdate === 'function') {
  FORMA.onUpdate(applyParams);
}

// Smooth anchor scrolling
root.querySelectorAll('[data-scroll]').forEach((el) => {
  el.addEventListener('click', (e) => {
    const sel = el.getAttribute('data-scroll');
    const target = sel ? root.querySelector(sel) : null;
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ==========================================
// 1. Live macOS Workspace State Machine
// ==========================================
const VIEW_META = {
  today: { title: 'Today', label: 'Go to Today', shortcut: 'G T' },
  inbox: { title: 'Inbox', label: 'Go to Inbox', shortcut: 'G I' },
  roadmap: { title: 'Roadmap', label: 'Go to Roadmap', shortcut: 'G R' },
};

const state = {
  view: 'today',
  paletteOpen: false,
  paletteQuery: '',
  paletteIndex: 0,
  tasks: {
    today: [
      { id: 't1', text: 'Refine spring easing on command palette', tag: 'Design', done: true },
      { id: 't2', text: 'Verify offline CRDT merge latency under 5ms', tag: 'Engine', done: false },
      { id: 't3', text: 'Write crisp 3-line release note for v2.4', tag: 'Launch', done: false },
    ],
    inbox: [
      { id: 'i1', text: 'Explore monospace tabular alignment for pricing', tag: 'Idea', done: false },
      { id: 'i2', text: 'Test iOS dark mode contrast ratio', tag: 'Mobile', done: false },
    ],
    roadmap: [
      { id: 'r1', text: 'Local SQLite full-text instant index', tag: 'Q1', done: true },
      { id: 'r2', text: 'Encrypted team spaces with zero setup', tag: 'Q2', done: false },
      { id: 'r3', text: 'Native iPad split-pane keyboard nav', tag: 'Q2', done: false },
    ],
  },
};

const paneTitleEl = root.querySelector('#fm-pane-title');
const taskListEl = root.querySelector('#fm-task-list');
const composerInput = root.querySelector('#fm-composer-input');
const composerSubmit = root.querySelector('#fm-composer-submit');
const tabButtons = [...root.querySelectorAll('.fm-tab')];
const paletteEl = root.querySelector('#fm-palette');
const paletteInput = root.querySelector('#fm-palette-input');
const paletteListEl = root.querySelector('#fm-palette-list');

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function updateCounts() {
  Object.keys(state.tasks).forEach((key) => {
    const openCount = state.tasks[key].filter((t) => !t.done).length;
    const badge = root.querySelector('[data-count-for="' + key + '"]');
    if (badge) badge.textContent = String(openCount);
  });
}

function renderWorkspace() {
  paneTitleEl.textContent = VIEW_META[state.view].title;
  tabButtons.forEach((btn) => {
    const active = btn.getAttribute('data-view') === state.view;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', active ? 'true' : 'false');
  });

  const items = state.tasks[state.view] || [];
  taskListEl.innerHTML = items
    .map(
      (item) =>
        '<button type="button" class="fm-task-row' +
        (item.done ? ' is-done' : '') +
        '" role="listitem" data-task-id="' +
        escapeHtml(item.id) +
        '" aria-pressed="' +
        (item.done ? 'true' : 'false') +
        '">' +
        '<span class="fm-check" aria-hidden="true">' +
        (item.done ? '✓' : '') +
        '</span>' +
        '<span class="fm-task-text">' +
        escapeHtml(item.text) +
        '</span>' +
        '<span class="fm-task-tag">' +
        escapeHtml(item.tag) +
        '</span>' +
        '</button>'
    )
    .join('');

  updateCounts();
}

tabButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const next = btn.getAttribute('data-view');
    if (next && VIEW_META[next]) {
      state.view = next;
      renderWorkspace();
    }
  });
});

taskListEl.addEventListener('click', (e) => {
  const row = e.target.closest('.fm-task-row');
  if (!row) return;
  const id = row.getAttribute('data-task-id');
  const item = state.tasks[state.view].find((t) => t.id === id);
  if (item) {
    item.done = !item.done;
    renderWorkspace();
  }
});

function submitComposerTask() {
  const value = composerInput.value.trim();
  if (!value) return;
  state.tasks[state.view].push({
    id: 'n' + Date.now(),
    text: value,
    tag: 'New',
    done: false,
  });
  composerInput.value = '';
  renderWorkspace();
}

composerSubmit.addEventListener('click', submitComposerTask);
composerInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    submitComposerTask();
  }
});

// Embedded Command Palette
const PALETTE_ITEMS = [
  { view: 'today', label: 'Go to Today', shortcut: 'G T' },
  { view: 'inbox', label: 'Go to Inbox', shortcut: 'G I' },
  { view: 'roadmap', label: 'Go to Roadmap', shortcut: 'G R' },
];

function getFilteredPalette() {
  const q = state.paletteQuery.trim().toLowerCase();
  if (!q) return PALETTE_ITEMS;
  return PALETTE_ITEMS.filter(
    (item) =>
      item.label.toLowerCase().includes(q) ||
      item.view.toLowerCase().includes(q) ||
      item.shortcut.toLowerCase().includes(q)
  );
}

function renderPalette() {
  const matches = getFilteredPalette();
  if (state.paletteIndex >= matches.length) state.paletteIndex = 0;

  if (!matches.length) {
    paletteListEl.innerHTML = '<div class="fm-palette-empty">No matching views</div>';
    return;
  }

  paletteListEl.innerHTML = matches
    .map(
      (item, idx) =>
        '<button type="button" class="fm-palette-item' +
        (idx === state.paletteIndex ? ' is-selected' : '') +
        '" role="option" data-palette-view="' +
        item.view +
        '">' +
        '<span>' +
        item.label +
        '</span>' +
        '<kbd class="fm-palette-shortcut">' +
        item.shortcut +
        '</kbd>' +
        '</button>'
    )
    .join('');
}

function openPalette() {
  state.paletteOpen = true;
  state.paletteQuery = '';
  state.paletteIndex = 0;
  paletteInput.value = '';
  renderPalette();
  paletteEl.classList.add('is-open');
  paletteEl.setAttribute('aria-hidden', 'false');
  setTimeout(() => paletteInput.focus(), 40);
}

function closePalette() {
  state.paletteOpen = false;
  paletteEl.classList.remove('is-open');
  paletteEl.setAttribute('aria-hidden', 'true');
}

function selectPaletteView(view) {
  if (view && VIEW_META[view]) {
    state.view = view;
    renderWorkspace();
  }
  closePalette();
}

root.querySelector('#fm-hero-cmd-btn').addEventListener('click', openPalette);
root.querySelector('#fm-pane-cmd-btn').addEventListener('click', openPalette);

paletteEl.addEventListener('click', (e) => {
  if (e.target === paletteEl) closePalette();
});

paletteInput.addEventListener('input', () => {
  state.paletteQuery = paletteInput.value;
  state.paletteIndex = 0;
  renderPalette();
});

paletteInput.addEventListener('keydown', (e) => {
  const matches = getFilteredPalette();
  if (e.key === 'Escape') {
    e.preventDefault();
    closePalette();
  } else if (e.key === 'ArrowDown' && matches.length) {
    e.preventDefault();
    state.paletteIndex = (state.paletteIndex + 1) % matches.length;
    renderPalette();
  } else if (e.key === 'ArrowUp' && matches.length) {
    e.preventDefault();
    state.paletteIndex = (state.paletteIndex - 1 + matches.length) % matches.length;
    renderPalette();
  } else if (e.key === 'Enter' && matches.length) {
    e.preventDefault();
    selectPaletteView(matches[state.paletteIndex].view);
  }
});

paletteListEl.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-palette-view]');
  if (!btn) return;
  selectPaletteView(btn.getAttribute('data-palette-view'));
});

window.addEventListener('keydown', (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    if (state.paletteOpen) closePalette();
    else openPalette();
  } else if (e.key === 'Escape' && state.paletteOpen) {
    e.preventDefault();
    closePalette();
  }
});

renderWorkspace();

// ==========================================
// 2. Bento Grid Interactions
// ==========================================
const bentoCmds = root.querySelector('#fm-bento-cmds');
bentoCmds.addEventListener('click', (e) => {
  const row = e.target.closest('.fm-cmd-row');
  if (!row) return;
  bentoCmds.querySelectorAll('.fm-cmd-row').forEach((r) => r.classList.remove('is-active'));
  row.classList.add('is-active');
});

const engineSeg = root.querySelector('#fm-engine-seg');
const engineMetric = root.querySelector('#fm-engine-metric');
engineSeg.addEventListener('click', (e) => {
  const btn = e.target.closest('.fm-seg-btn');
  if (!btn) return;
  const mode = btn.getAttribute('data-engine');
  engineSeg.querySelectorAll('.fm-seg-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
  engineMetric.classList.add('is-pulse');
  setTimeout(() => {
    engineMetric.textContent = mode === 'cloud' ? '18 ms' : '0 ms';
    engineMetric.classList.remove('is-pulse');
  }, 90);
});

const keycapsWrap = root.querySelector('#fm-keycaps');
const keyStatus = root.querySelector('#fm-key-status');
keycapsWrap.addEventListener('click', (e) => {
  const cap = e.target.closest('.fm-keycap');
  if (!cap) return;
  keycapsWrap.querySelectorAll('.fm-keycap').forEach((c) => c.classList.remove('is-active'));
  cap.classList.add('is-active', 'is-pressed');
  setTimeout(() => cap.classList.remove('is-pressed'), 140);
  keyStatus.textContent = cap.getAttribute('data-status') || 'Press any keycap';
  keyStatus.classList.add('is-triggered');
});

const mdList = root.querySelector('#fm-md-list');
mdList.addEventListener('click', (e) => {
  const row = e.target.closest('.fm-md-row');
  if (!row) return;
  mdList.querySelectorAll('.fm-md-row').forEach((r) => r.classList.remove('is-active'));
  row.classList.add('is-active');
});

// ==========================================
// 3. 3-Step Interactive Workflow
// ==========================================
const WORKFLOW_PREVIEWS = [
  {
    title: 'Quick Capture',
    rows: [
      { text: 'Ship typography polish before Friday', badge: 'Inbox', mono: false },
      { text: 'Draft Q1 design review agenda', badge: 'Today', mono: false },
    ],
  },
  {
    title: 'Today · 3 Priorities',
    rows: [
      { text: '01 · Finalize desktop layout grid', badge: 'Now', mono: false },
      { text: '02 · Review offline sync benchmarks', badge: 'Next', mono: false },
      { text: '03 · Publish v2.4 release notes', badge: 'Done', mono: false },
    ],
  },
  {
    title: 'Shared Page',
    rows: [
      { text: 'forma.app/s/design-spec', badge: 'Live', mono: true },
      { text: 'Clean read-only view · Zero tracking', badge: 'Public', mono: false },
    ],
  },
];

const stepsWrap = root.querySelector('#fm-steps');
const previewCard = root.querySelector('#fm-preview-card');
let currentStep = 0;

function renderWorkflowPreview(index, animate) {
  const data = WORKFLOW_PREVIEWS[index] || WORKFLOW_PREVIEWS[0];
  const markup =
    '<div class="fm-preview-title">' +
    escapeHtml(data.title) +
    '</div>' +
    data.rows
      .map(
        (r) =>
          '<div class="fm-preview-row">' +
          '<span class="fm-preview-text' +
          (r.mono ? ' is-mono' : '') +
          '">' +
          escapeHtml(r.text) +
          '</span>' +
          '<span class="fm-preview-badge">' +
          escapeHtml(r.badge) +
          '</span>' +
          '</div>'
      )
      .join('');

  if (!animate) {
    previewCard.innerHTML = markup;
    return;
  }
  previewCard.classList.add('is-switching');
  setTimeout(() => {
    previewCard.innerHTML = markup;
    previewCard.classList.remove('is-switching');
  }, 110);
}

stepsWrap.addEventListener('click', (e) => {
  const stepBtn = e.target.closest('.fm-step');
  if (!stepBtn) return;
  const idx = Number(stepBtn.getAttribute('data-step'));
  if (Number.isNaN(idx) || idx === currentStep) return;
  currentStep = idx;
  stepsWrap.querySelectorAll('.fm-step').forEach((s) => {
    const active = Number(s.getAttribute('data-step')) === idx;
    s.classList.toggle('is-active', active);
    s.setAttribute('aria-selected', active ? 'true' : 'false');
  });
  renderWorkflowPreview(idx, true);
});

renderWorkflowPreview(0, false);

// ==========================================
// 4. Pricing Billing Toggle & CTA States
// ==========================================
const billingSeg = root.querySelector('#fm-billing-seg');
const proPriceEl = root.querySelector('#fm-pro-price');

billingSeg.addEventListener('click', (e) => {
  const btn = e.target.closest('.fm-seg-btn');
  if (!btn) return;
  const mode = btn.getAttribute('data-billing');
  billingSeg.querySelectorAll('.fm-seg-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
  proPriceEl.textContent = mode === 'monthly' ? '$9' : '$6';
});

['#fm-btn-free', '#fm-btn-pro'].forEach((sel) => {
  const btn = root.querySelector(sel);
  if (!btn) return;
  btn.addEventListener('click', () => {
    const isDone = btn.classList.toggle('is-done');
    btn.textContent = isDone ? btn.getAttribute('data-done') : btn.getAttribute('data-default');
  });
});
`,
  },
];
