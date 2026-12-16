#!/usr/bin/env node
/**
 * Clean-room Side-by-Side Visual & Motion Comparison Tool.
 * Opens two Chrome tabs (reference site vs local dev server) at matching geometry,
 * captures 4 synchronized motion keyframes + 1 pointer-interaction frame strictly via
 * visual screenshots (never reads reference source code), and composes a high-res
 * side-by-side PNG for frame-by-frame designer QC.
 *
 * Usage:
 *   node scripts/compare-side-by-side.mjs --ref-only --slugs=apple-glass-share-sheet --out=/tmp/cmp-1
 *   LOCAL_URL=http://127.0.0.1:5181 node scripts/compare-side-by-side.mjs --slugs=apple-glass-share-sheet --out=/tmp/cmp-1
 */
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';
import sharp from 'sharp';

const CHROME_PATH = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const REF_BASE = 'https://dinggao.design/design';
const LOCAL_BASE = process.env.LOCAL_URL || 'http://127.0.0.1:5173';

function parseArgs(argv) {
  const opts = {
    refOnly: false,
    slugs: [],
    outDir: '/tmp/compare',
    stageW: 720,
    stageH: 480,
  };
  for (const arg of argv.slice(2)) {
    if (arg === '--ref-only') opts.refOnly = true;
    else if (arg.startsWith('--slugs=')) opts.slugs = arg.slice(8).split(',').filter(Boolean);
    else if (arg.startsWith('--out=')) opts.outDir = arg.slice(6);
  }
  return opts;
}

async function captureRefFrames(context, slug) {
  const page = await context.newPage();
  await page.setViewportSize({ width: 1440, height: 900 });
  try {
    await page.goto(`${REF_BASE}/${encodeURIComponent(slug)}`, {
      waitUntil: 'networkidle',
      timeout: 35000,
    });
    const iframe = page.locator('iframe').first();
    await iframe.waitFor({ state: 'visible', timeout: 15000 });
    const box = await iframe.boundingBox();
    if (!box || box.width < 100 || box.height < 100) {
      throw new Error(`Reference iframe bounding box invalid for ${slug}`);
    }

    const frames = [];
    const delays = [450, 850, 850, 850];
    for (let i = 0; i < delays.length; i++) {
      await page.waitForTimeout(delays[i]);
      frames.push(await iframe.screenshot({ type: 'png' }));
    }

    // Interactive pointer hover + press + drag across center of reference stage
    const cx = box.x + box.width * 0.5;
    const cy = box.y + box.height * 0.5;
    await page.mouse.move(box.x + box.width * 0.35, cy, { steps: 6 });
    await page.waitForTimeout(180);
    await page.mouse.down();
    await page.mouse.move(box.x + box.width * 0.65, cy, { steps: 10 });
    await page.mouse.up();
    await page.mouse.click(cx, cy);
    await page.waitForTimeout(320);
    frames.push(await iframe.screenshot({ type: 'png' }));

    return { frames, box };
  } finally {
    await page.close();
  }
}

async function captureLocalFrames(context, slug, w, h) {
  const page = await context.newPage();
  const errors = [];
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text());
  });
  page.on('pageerror', (e) => errors.push(e.message));
  await page.setViewportSize({ width: Math.round(w), height: Math.round(h) });
  try {
    await page.goto(`${LOCAL_BASE}/__sandbox/${encodeURIComponent(slug)}`, {
      waitUntil: 'domcontentloaded',
      timeout: 20000,
    });
    await page.waitForSelector('iframe[data-sandbox-ready="true"]', { timeout: 12000 });

    const frames = [];
    const delays = [450, 850, 850, 850];
    for (let i = 0; i < delays.length; i++) {
      await page.waitForTimeout(delays[i]);
      frames.push(await page.screenshot({ type: 'png' }));
    }

    const cx = w * 0.5;
    const cy = h * 0.5;
    await page.mouse.move(w * 0.35, cy, { steps: 6 });
    await page.waitForTimeout(180);
    await page.mouse.down();
    await page.mouse.move(w * 0.65, cy, { steps: 10 });
    await page.mouse.up();
    await page.mouse.click(cx, cy);
    await page.waitForTimeout(320);
    frames.push(await page.screenshot({ type: 'png' }));

    return { frames, errors };
  } finally {
    await page.close();
  }
}

async function composeGrid(slug, refFrames, localFrames, outFile) {
  const labels = ['t = 0.45s', 't = 1.30s', 't = 2.15s', 't = 3.00s', 'Interactive'];
  const cellW = 480;
  const cellH = 360;
  const headerH = 30;
  const pad = 10;
  const cols = localFrames ? 2 : 1;
  const rows = labels.length;
  const totalW = cols * (cellW + pad) + pad;
  const totalH = rows * (cellH + headerH + pad) + pad;

  const composites = [];
  for (let r = 0; r < rows; r++) {
    const top = pad + r * (cellH + headerH + pad);
    const leftRef = pad;
    const refResized = await sharp(refFrames[r]).resize(cellW, cellH, { fit: 'contain', background: { r: 24, g: 24, b: 27, alpha: 1 } }).png().toBuffer();
    composites.push({ input: refResized, left: leftRef, top: top + headerH });

    const refSvg = Buffer.from(
      `<svg width="${cellW}" height="${headerH}" xmlns="http://www.w3.org/2000/svg">
        <rect width="${cellW}" height="${headerH}" fill="#18181b"/>
        <text x="10" y="19" font-family="monospace" font-size="12" fill="#38bdf8">REF (${slug}) · ${labels[r]}</text>
      </svg>`
    );
    composites.push({ input: refSvg, left: leftRef, top });

    if (localFrames) {
      const leftLoc = pad + cellW + pad;
      const locResized = await sharp(localFrames[r]).resize(cellW, cellH, { fit: 'contain', background: { r: 24, g: 24, b: 27, alpha: 1 } }).png().toBuffer();
      composites.push({ input: locResized, left: leftLoc, top: top + headerH });

      const locSvg = Buffer.from(
        `<svg width="${cellW}" height="${headerH}" xmlns="http://www.w3.org/2000/svg">
          <rect width="${cellW}" height="${headerH}" fill="#18181b"/>
          <text x="10" y="19" font-family="monospace" font-size="12" fill="#34c759">LOCAL (${slug}) · ${labels[r]}</text>
        </svg>`
      );
      composites.push({ input: locSvg, left: leftLoc, top });
    }
  }

  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  await sharp({
    create: {
      width: totalW,
      height: totalH,
      channels: 4,
      background: { r: 15, g: 15, b: 18, alpha: 1 },
    },
  })
    .composite(composites)
    .png()
    .toFile(outFile);
}

async function main() {
  const opts = parseArgs(process.argv);
  if (!opts.slugs.length) {
    console.error('Usage: node scripts/compare-side-by-side.mjs --slugs=slug1,slug2 [--ref-only] [--out=/tmp/compare]');
    process.exit(1);
  }

  const browser = await chromium.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'],
  });

  try {
    const context = await browser.newContext({ deviceScaleFactor: 2 });
    for (const slug of opts.slugs) {
      try {
        const ref = await captureRefFrames(context, slug);
        if (opts.refOnly) {
          const outFile = path.join(opts.outDir, `${slug}-ref.png`);
          await composeGrid(slug, ref.frames, null, outFile);
          console.log(`[REF OK] ${slug} (${Math.round(ref.box.width)}x${Math.round(ref.box.height)}) -> ${outFile}`);
        } else {
          const loc = await captureLocalFrames(context, slug, ref.box.width, ref.box.height);
          const outFile = path.join(opts.outDir, `${slug}-compare.png`);
          await composeGrid(slug, ref.frames, loc.frames, outFile);
          console.log(`[COMPARE OK] ${slug} errors=${loc.errors.length} -> ${outFile}`);
          if (loc.errors.length) {
            console.log(`  LOCAL ERRORS: ${loc.errors.join(' | ')}`);
          }
        }
      } catch (err) {
        console.error(`[ERROR] ${slug}: ${err.message}`);
      }
    }
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
