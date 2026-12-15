# Forma Studio — Apple-Grade Liquid Glass & 60fps UI Motion Library

An open, clean-room component library and interactive preview studio featuring **480 handcrafted UI components** across Apple-style Liquid Glass optics, 60fps micro-interactions, and multi-screen mobile design systems — completely unlocked with zero membership or paywall gates.

## Catalog Overview (480 Components)

- **Apple UI · iOS Liquid Glass (64)** — Single-pass WebGL2 SDF refractive glass trays, capsules, magnifying docks, optical lenses, HomeKit dials, Activity rings, and tactile system controls.
- **App & Mini-Program 4-Screen Suites (8 suites · 32 live iPhone screens)** — Cohesive 4-screen mobile systems inspected on a Figma-style infinite dot-grid canvas with drag-to-pan, scroll-zoom, row / 2×2 layouts, live prototype mode, and ZIP export.
- **60fps UI Motion & Micro-Interactions (408 across 15 groups)** — WebGL2 optical shaders, precision instruments, 3D ambient physics, flagship showcases, AI/Agent interactions, navigation & overlays, loading & drag transfer, dynamic typography, creative/3D/media tooling, data visualization, fintech/commerce, forms & auth, collaboration/SaaS, DevOps/system utilities, and lifestyle/IoT micro-widgets.

## Preview Website Features

- **Editorial Light & Dark Shell** (`90/8/2` Apple-Gallery restraint) + per-stage Light / OLED Obsidian Dark backdrop toggle.
- **Bilingual UI** (`中文 / EN`) and instant global `⌘K` Command Search.
- **Interactive Component Studio (`/design/:slug`)** — Split-pane workbench with Desktop/Mobile viewport frames, `0.5× / 1× / 1.5×` speed control, zoom, fullscreen, keyboard prev/next navigation, **live parameter tuning** synced directly into exported code, and unlocked 4-tab inspector (**AI Prompt Bundle**, **Zero-Dependency Single-File HTML**, **Designer Notes**, and **Visual Spec**).
- **4-Screen App Canvas Studio (`/design/app-:slug`)** — Infinite dot-grid workspace with interactive prototype mode and full-suite ZIP download.
- **AI Design Guide (`/zh/spec`)**, **Curated Scene Kits (`/kits`)**, and **Liquid Glass Technical Deep-Dive (`/liquid-glass`)** with live CSS `backdrop-filter` vs WebGL2 SDF optical comparison.

## Quick Start

```bash
pnpm install
pnpm dev
```

Build for production:

```bash
pnpm typecheck
pnpm build
pnpm preview
```

Run the local Headless Chrome motion & visual audit (requires Google Chrome and running dev server):

```bash
pnpm audit:motion -- --all
```
