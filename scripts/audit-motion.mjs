#!/usr/bin/env node
/**
 * Local Headless Chrome Motion & Visual Audit + Cover Generator.
 *
 * Usage:
 *   node scripts/audit-motion.mjs --section=apple --covers --sheet=/tmp/audit-apple.png
 *   node scripts/audit-motion.mjs --prefix=apple-glass- --concurrency=6
 *   node scripts/audit-motion.mjs --slugs=apple-glass-share-sheet,motion-liquid-dock
 *   node scripts/audit-motion.mjs --all --covers
 */
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';
import sharp from 'sharp';

const CHROME_PATH = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const BASE_URL = process.env.AUDIT_URL || 'http://127.0.0.1:5173';

function parseArgs(argv) {
  const opts = {
    all: false,
    section: '',
    group: '',
    prefix: '',
    slugs: [],
    covers: false,
    sheet: '',
    concurrency: 6,
    limit: 0,
  };
  for (const arg of argv.slice(2)) {
    if (arg === '--all') opts.all = true;
    else if (arg === '--covers') opts.covers = true;
    else if (arg.startsWith('--section=')) opts.section = arg.slice(10);
    else if (arg.startsWith('--group=')) opts.group = arg.slice(8);
    else if (arg.startsWith('--prefix=')) opts.prefix = arg.slice(9);
    else if (arg.startsWith('--slugs=')) opts.slugs = arg.slice(8).split(',').filter(Boolean);
    else if (arg.startsWith('--sheet=')) opts.sheet = arg.slice(8);
    else if (arg.startsWith('--concurrency=')) opts.concurrency = Math.max(1, Number(arg.slice(14)) || 6);
    else if (arg.startsWith('--limit=')) opts.limit = Math.max(0, Number(arg.slice(8)) || 0);
  }
  return opts;
}

async function analyzeBufferStats(buf) {
  const { data, info } = await sharp(buf).raw().toBuffer({ resolveWithObject: true });
  const pixels = info.width * info.height;
  const ch = info.channels;
  let sumR = 0, sumG = 0, sumB = 0;
  for (let i = 0; i < data.length; i += ch) {
    sumR += data[i];
    sumG += data[i + 1];
    sumB += data[i + 2];
  }
  const meanR = sumR / pixels;
  const meanG = sumG / pixels;
  const meanB = sumB / pixels;
  let varSum = 0;
  for (let i = 0; i < data.length; i += ch) {
    const dr = data[i] - meanR;
    const dg = data[i + 1] - meanG;
    const db = data[i + 2] - meanB;
    varSum += (dr * dr + dg * dg + db * db) / 3;
  }
  const stdDev = Math.sqrt(varSum / pixels);
  return { raw: data, width: info.width, height: info.height, channels: ch, stdDev };
}

function diffPercent(rawA, rawB, channels) {
  const len = Math.min(rawA.length, rawB.length);
  let changed = 0;
  let total = 0;
  for (let i = 0; i < len; i += channels) {
    total++;
    const delta =
      Math.abs(rawA[i] - rawB[i]) +
      Math.abs(rawA[i + 1] - rawB[i + 1]) +
      Math.abs(rawA[i + 2] - rawB[i + 2]);
    if (delta > 12) changed++;
  }
  return total > 0 ? (changed / total) * 100 : 0;
}

async function auditItem(context, item, opts) {
  const page = await context.newPage();
  const errors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(`console.error: ${msg.text()}`);
  });
  page.on('pageerror', (err) => {
    errors.push(`pageerror: ${err.message}`);
  });

  try {
    await page.setViewportSize({ width: 540, height: 338 });
    await page.goto(`${BASE_URL}/__sandbox/${encodeURIComponent(item.slug)}`, {
      waitUntil: 'domcontentloaded',
      timeout: 15000,
    });
    await page.waitForSelector('iframe[data-sandbox-ready="true"]', { timeout: 10000 });
    await page.waitForTimeout(320);

    const frame0 = await page.screenshot({ type: 'png' });
    await page.waitForTimeout(480);
    const frame1 = await page.screenshot({ type: 'png' });

    // Simulate natural pointer hover + press + drag across center stage
    await page.mouse.move(190, 170, { steps: 5 });
    await page.waitForTimeout(120);
    await page.mouse.down();
    await page.mouse.move(340, 165, { steps: 8 });
    await page.mouse.up();
    await page.mouse.click(270, 169);
    await page.waitForTimeout(220);
    const frame2 = await page.screenshot({ type: 'png' });

    const s0 = await analyzeBufferStats(frame0);
    const s1 = await analyzeBufferStats(frame1);
    const s2 = await analyzeBufferStats(frame2);

    const idleDiff = diffPercent(s0.raw, s1.raw, s0.channels);
    const interactDiff = diffPercent(s1.raw, s2.raw, s1.channels);
    const maxMotion = Math.max(idleDiff, interactDiff);

    if (opts.covers) {
      const coverDir = path.resolve(process.cwd(), 'public/covers');
      fs.mkdirSync(coverDir, { recursive: true });
      await sharp(frame1).webp({ quality: 84 }).toFile(path.join(coverDir, `${item.slug}.webp`));
    }

    const blank = s1.stdDev < 3.5;
    const staticWarn = maxMotion < 0.04;

    return {
      slug: item.slug,
      titleZh: item.titleZh,
      section: item.section,
      group: item.group || '',
      ok: errors.length === 0 && !blank,
      blank,
      staticWarn,
      stdDev: Number(s1.stdDev.toFixed(2)),
      idleDiff: Number(idleDiff.toFixed(3)),
      interactDiff: Number(interactDiff.toFixed(3)),
      errors,
      thumbBuf: opts.sheet ? frame1 : null,
    };
  } catch (err) {
    return {
      slug: item.slug,
      titleZh: item.titleZh,
      section: item.section,
      group: item.group || '',
      ok: false,
      blank: true,
      staticWarn: true,
      stdDev: 0,
      idleDiff: 0,
      interactDiff: 0,
      errors: [`exception: ${err.message}`],
      thumbBuf: null,
    };
  } finally {
    await page.close();
  }
}

async function generateContactSheet(results, outPath) {
  const valid = results.filter((r) => r.thumbBuf);
  if (!valid.length) return;
  const cols = 4;
  const thumbW = 270;
  const thumbH = 169;
  const labelH = 26;
  const pad = 10;
  const rows = Math.ceil(valid.length / cols);
  const sheetW = cols * (thumbW + pad) + pad;
  const sheetH = rows * (thumbH + labelH + pad) + pad;

  const composites = [];
  for (let i = 0; i < valid.length; i++) {
    const r = valid[i];
    const col = i % cols;
    const row = Math.floor(i / cols);
    const left = pad + col * (thumbW + pad);
    const top = pad + row * (thumbH + labelH + pad);
    const resized = await sharp(r.thumbBuf).resize(thumbW, thumbH).png().toBuffer();
    composites.push({ input: resized, left, top });

    const statusColor = !r.ok ? '#ef4444' : r.staticWarn ? '#f59e0b' : '#22c55e';
    const safeSlug = r.slug.replace(/[<>&"']/g, '');
    const svg = Buffer.from(
      `<svg width="${thumbW}" height="${labelH}" xmlns="http://www.w3.org/2000/svg">
        <rect width="${thumbW}" height="${labelH}" fill="#141416"/>
        <circle cx="10" cy="13" r="4" fill="${statusColor}"/>
        <text x="20" y="17" font-family="monospace" font-size="11" fill="#f5f5f7">${safeSlug.slice(0, 34)}</text>
      </svg>`
    );
    composites.push({ input: svg, left, top: top + thumbH });
  }

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  await sharp({
    create: {
      width: sheetW,
      height: sheetH,
      channels: 4,
      background: { r: 24, g: 24, b: 27, alpha: 1 },
    },
  })
    .composite(composites)
    .png()
    .toFile(outPath);
}

async function main() {
  const opts = parseArgs(process.argv);
  const browser = await chromium.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'],
  });

  try {
    const context = await browser.newContext({ deviceScaleFactor: 2 });
    const indexPage = await context.newPage();
    await indexPage.goto(`${BASE_URL}/__sandbox-manifest`, { waitUntil: 'networkidle', timeout: 20000 });
    const manifestJson = await indexPage.locator('#manifest-json').textContent();
    await indexPage.close();

    let items = JSON.parse(manifestJson || '[]');
    if (opts.slugs.length > 0) {
      const set = new Set(opts.slugs);
      items = items.filter((i) => set.has(i.slug));
    } else if (!opts.all) {
      if (opts.section) items = items.filter((i) => i.section === opts.section);
      if (opts.group) items = items.filter((i) => i.group === opts.group);
      if (opts.prefix) items = items.filter((i) => i.slug.startsWith(opts.prefix));
    }
    if (opts.limit > 0) items = items.slice(0, opts.limit);

    console.log(`Auditing ${items.length} components (concurrency=${opts.concurrency}, covers=${opts.covers})...`);
    const results = new Array(items.length);
    let cursor = 0;

    async function worker() {
      while (cursor < items.length) {
        const idx = cursor++;
        results[idx] = await auditItem(context, items[idx], opts);
      }
    }

    await Promise.all(Array.from({ length: Math.min(opts.concurrency, Math.max(1, items.length)) }, () => worker()));

    if (opts.sheet) {
      await generateContactSheet(results, opts.sheet);
      console.log(`Contact sheet saved: ${opts.sheet}`);
    }

    const failed = results.filter((r) => !r.ok);
    const staticWarns = results.filter((r) => r.ok && r.staticWarn);
    const passed = results.filter((r) => r.ok && !r.staticWarn);

    console.log(`\n=== AUDIT SUMMARY ===`);
    console.log(`Total: ${results.length} | Passed (animated): ${passed.length} | Static warnings: ${staticWarns.length} | Failed: ${failed.length}`);

    if (failed.length > 0) {
      console.log('\n--- FAILED ---');
      for (const f of failed) {
        console.log(`  [FAIL] ${f.slug} (stdDev=${f.stdDev}, blank=${f.blank}) -> ${f.errors.join('; ')}`);
      }
    }
    if (staticWarns.length > 0) {
      console.log('\n--- STATIC WARNINGS (low motion delta) ---');
      for (const w of staticWarns) {
        console.log(`  [WARN] ${w.slug} (idleDiff=${w.idleDiff}%, interactDiff=${w.interactDiff}%, stdDev=${w.stdDev})`);
      }
    }

    process.exitCode = failed.length > 0 ? 1 : 0;
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
