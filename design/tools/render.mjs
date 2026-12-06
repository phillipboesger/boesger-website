// Render design templates to previews (PNG/PDF) with playwright-core.
// Usage: node design/tools/render.mjs [--out <path>] [file ...]
//   Files are HTML paths relative to design/, e.g. templates/social/blog-hero.html.
//   No arguments: every .html under templates/ (email files without bd:size are skipped).
//   Output goes to design/previews/<basename>.png (and .pdf for A4).
//   bd:size "WxH" -> viewport screenshot with overflow check; "A4" -> PDF + first-page PNG;
//   missing -> 1280x900 full-page screenshot.
//   --out <path>: write to that path instead. Needs exactly one input file. An A4 template
//   writes only the PDF, so --out must end in .pdf there. Relative paths resolve from the cwd.
//   Browser: CHROMIUM_PATH (default /usr/bin/chromium). Needs the playwright-core package.
// Exit 0 on success, 1 on OVERFLOW or any error.
import { chromium } from 'playwright-core';
import { readdir, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const DESIGN = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PREVIEWS = path.join(DESIGN, 'previews');
const rel = (p) => path.relative(DESIGN, p).split(path.sep).join('/');

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else if (e.isFile() && e.name.endsWith('.html')) out.push(p);
  }
  return out.sort();
}

const args = process.argv.slice(2);
let outPath = null;
const outIdx = args.indexOf('--out');
if (outIdx !== -1) {
  const value = args[outIdx + 1];
  if (!value || value.startsWith('--')) {
    console.error('--out needs a path');
    process.exit(1);
  }
  outPath = path.resolve(value);
  args.splice(outIdx, 2);
}
const explicit = args.length > 0;
const files = explicit
  ? args.map((a) => path.resolve(DESIGN, a))
  : await walk(path.join(DESIGN, 'templates'));
if (outPath && (!explicit || files.length !== 1)) {
  console.error('--out needs exactly one input file');
  process.exit(1);
}

await mkdir(outPath ? path.dirname(outPath) : PREVIEWS, { recursive: true });
let failed = false;
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium' });
const context = await browser.newContext({ deviceScaleFactor: 2 });

try {
  for (const file of files) {
    const label = rel(file);
    const name = path.basename(file, '.html');
    const page = await context.newPage();
    try {
      await page.goto(pathToFileURL(file).href, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      const size = await page.evaluate(
        () => document.querySelector('meta[name="bd:size"]')?.getAttribute('content') ?? null,
      );

      if (size === null && !explicit && label.startsWith('templates/email/')) {
        console.log(`SKIP ${label} (no bd:size)`);
        continue;
      }

      const outputs = [];
      if (size === null) {
        await page.setViewportSize({ width: 1280, height: 900 });
        const out = outPath ?? path.join(PREVIEWS, `${name}.png`);
        await page.screenshot({ path: out, fullPage: true });
        outputs.push([out, 1280, 900]);
      } else if (size === 'A4') {
        if (outPath && !outPath.endsWith('.pdf')) throw new Error(`${label}: A4 writes a PDF, --out must end in .pdf`);
        const pdf = outPath ?? path.join(PREVIEWS, `${name}.pdf`);
        await page.pdf({ path: pdf, format: 'A4', printBackground: true, preferCSSPageSize: true });
        outputs.push([pdf, 794, 1123]);
        if (!outPath) {
          await page.setViewportSize({ width: 794, height: 1123 });
          const png = path.join(PREVIEWS, `${name}.png`);
          await page.locator('.page').first().screenshot({ path: png });
          outputs.push([png, 794, 1123]);
        }
      } else {
        const m = /^(\d+)x(\d+)$/.exec(size);
        if (!m) throw new Error(`${label}: unsupported bd:size "${size}"`);
        const W = Number(m[1]);
        const H = Number(m[2]);
        await page.setViewportSize({ width: W, height: H });
        const over = await page.evaluate(([w, h]) => {
          const de = document.documentElement;
          // Content must stay inside the canvas; decorative .motif may bleed on purpose.
          // Without .canvas (e.g. email signatures) the declared size itself is the box.
          const canvases = [...document.querySelectorAll('.canvas')];
          const boxes = canvases.length
            ? canvases.map((c) => [c, c.getBoundingClientRect()])
            : [[document.body, { left: 0, top: 0, right: w, bottom: h }]];
          const over = boxes.some(([c, box]) =>
            [...c.querySelectorAll('*')]
              .filter((el) => !el.closest('.motif'))
              .some((el) => {
                const r = el.getBoundingClientRect();
                const clipped = el.scrollHeight > el.clientHeight + 1 && getComputedStyle(el).overflow !== 'visible';
                return clipped || r.left < box.left - 1 || r.top < box.top - 1 || r.right > box.right + 1 || r.bottom > box.bottom + 1;
              }),
          );
          return de.scrollWidth > w || de.scrollHeight > h || over;
        }, [W, H]);
        if (over) {
          console.log(`OVERFLOW ${label}`);
          failed = true;
        }
        const out = outPath ?? path.join(PREVIEWS, `${name}.png`);
        await page.screenshot({ path: out });
        outputs.push([out, W, H]);
      }

      for (const [out, w, h] of outputs) console.log(`${rel(out)}  ${w}x${h}`);
    } catch (err) {
      console.error(`ERROR ${label}: ${err.message}`);
      failed = true;
    } finally {
      await page.close();
    }
  }
} finally {
  await browser.close();
}

process.exitCode = failed ? 1 : 0;
