#!/usr/bin/env node
/**
 * Renders HTML carousel slides into high-DPI 4:5 PNG images (2160x2700) using Playwright.
 */

const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

async function main() {
  const args = process.argv.slice(2);
  let templatePath = '';
  let outDir = './instagram';
  let totalSlides = 7;

  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--template' && args[i + 1]) templatePath = args[++i];
    if (args[i] === '--out' && args[i + 1]) outDir = args[++i];
    if (args[i] === '--slides' && args[i + 1]) totalSlides = parseInt(args[++i], 10);
    if (args[i] === '--help') {
      console.log('Usage: node render.js --template <slides.html> [--out <dir>] [--slides <count>]');
      process.exit(0);
    }
  }

  if (!templatePath) {
    console.error('Error: --template <path-to-slides.html> is required');
    process.exit(1);
  }

  const resolvedOutDir = path.resolve(outDir);
  if (!fs.existsSync(resolvedOutDir)) fs.mkdirSync(resolvedOutDir, { recursive: true });

  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({
    viewport: { width: 1200, height: 1500 },
    deviceScaleFactor: 2
  });

  const absoluteTemplate = path.resolve(templatePath);
  const fileUrl = 'file:///' + absoluteTemplate.replace(/\\/g, '/');
  console.log(`Loading template: ${fileUrl}`);

  await page.goto(fileUrl, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);

  for (let i = 1; i <= totalSlides; i++) {
    const slideId = `#slide-${i}`;
    const slideElem = page.locator(slideId);
    if (await slideElem.count() === 0) {
      console.warn(`Warning: Element ${slideId} not found, skipping.`);
      continue;
    }
    const outPath = path.join(resolvedOutDir, `slide-${String(i).padStart(2, '0')}.png`);
    await slideElem.screenshot({ path: outPath });
    console.log(`Rendered ${slideId} -> ${outPath}`);
  }

  await browser.close();
  console.log('All slides rendered to PNG successfully!');
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
