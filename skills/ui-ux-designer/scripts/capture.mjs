#!/usr/bin/env node
/**
 * UI/UX Designer — Screen & DOM Capture Engine
 * Captures real application DOM, CSS tokens, fonts, and screenshots using Playwright.
 * Cross-agent compatible (Node >= 20).
 */

import fs from 'node:fs';
import path from 'node:path';

// Multi-path resolver for Playwright (local node_modules, global, or npx cache)
export async function getPlaywright() {
  try {
    return await import('playwright');
  } catch (err) {
    const appData = process.env.LOCALAPPDATA || '';
    const npxCache = path.join(appData, 'npm-cache', '_npx');
    if (fs.existsSync(npxCache)) {
      const hashes = fs.readdirSync(npxCache);
      for (const hash of hashes) {
        const candidate = path.join(npxCache, hash, 'node_modules', 'playwright', 'index.mjs');
        if (fs.existsSync(candidate)) {
          return await import('file:///' + candidate.replace(/\\/g, '/'));
        }
      }
    }
    throw new Error('Playwright not found. Install with: npm i -g playwright OR npx -y playwright install');
  }
}

// Parse command line arguments
function parseArgs() {
  const args = process.argv.slice(2);
  const options = {
    url: '',
    out: './mock',
    name: '',
    theme: 'both', // 'light', 'dark', 'both'
    viewport: '1101x828',
    mobile: true,
    waitSelector: '',
    channel: 'auto',
  };

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === '--help' || arg === '-h') {
      console.log('UI/UX Designer — Screen & DOM Capture Engine');
      console.log('Usage: node capture.mjs --url <URL> [--out <dir>] [--name <slug>] [--theme both|light|dark] [--viewport WxH] [--mobile] [--wait-selector <css>]');
      process.exit(0);
    }
    if (arg === '--url' && args[i + 1]) options.url = args[++i];
    else if (arg === '--out' && args[i + 1]) options.out = args[++i];
    else if (arg === '--name' && args[i + 1]) options.name = args[++i];
    else if (arg === '--theme' && args[i + 1]) options.theme = args[++i];
    else if (arg === '--viewport' && args[i + 1]) options.viewport = args[++i];
    else if (arg === '--mobile') options.mobile = true;
    else if (arg === '--no-mobile') options.mobile = false;
    else if (arg === '--wait-selector' && args[i + 1]) options.waitSelector = args[++i];
    else if (arg === '--channel' && args[i + 1]) options.channel = args[++i];
    else if (!options.url && !arg.startsWith('--')) options.url = arg;
  }

  if (!options.url) {
    console.error('Error: --url <URL or local file path> is required.');
    console.error('Usage: node capture.mjs --url <URL> [--out <dir>] [--name <slug>] [--theme both|light|dark]');
    process.exit(1);
  }

  if (!options.name) {
    try {
      if (options.url.startsWith('http')) {
        const u = new URL(options.url);
        const pathSlug = u.pathname.replace(/^\/|\/$/g, '').replace(/[\/\\]/g, '-');
        options.name = pathSlug || 'home';
      } else {
        options.name = path.basename(options.url, path.extname(options.url)) || 'screen';
      }
    } catch {
      options.name = 'screen';
    }
  }

  return options;
}

// Launch browser with automatic fallback
async function launchBrowser(pw, channelPref = 'auto') {
  const channels = channelPref === 'auto' ? ['chrome', 'msedge', undefined] : [channelPref];
  for (const channel of channels) {
    try {
      const opts = { headless: true };
      if (channel) opts.channel = channel;
      const browser = await pw.chromium.launch(opts);
      return { browser, channel: channel || 'chromium' };
    } catch {
      continue;
    }
  }
  throw new Error('Failed to launch browser. Ensure Chrome, Edge, or Playwright Chromium is installed.');
}

async function captureScreen() {
  const options = parseArgs();
  const pw = await getPlaywright();
  const { browser, channel } = await launchBrowser(pw, options.channel);

  const outDir = path.resolve(options.out);
  fs.mkdirSync(outDir, { recursive: true });

  const [vwStr, vhStr] = options.viewport.split('x');
  const desktopWidth = parseInt(vwStr || '1101', 10);
  const desktopHeight = parseInt(vhStr || '828', 10);
  const mobileWidth = 390;
  const mobileHeight = 844;

  const themes = options.theme === 'both' ? ['light', 'dark'] : [options.theme];

  console.log(`[UI/UX Designer] Capturing: ${options.url}`);
  console.log(`[UI/UX Designer] Target directory: ${outDir}`);
  console.log(`[UI/UX Designer] Browser channel: ${channel}`);

  for (const theme of themes) {
    console.log(`[UI/UX Designer] Processing theme: ${theme}`);
    const context = await browser.newContext({
      viewport: { width: desktopWidth, height: desktopHeight },
      colorScheme: theme,
    });
    const page = await context.newPage();

    let targetUrl = options.url;
    if (!targetUrl.startsWith('http://') && !targetUrl.startsWith('https://') && !targetUrl.startsWith('file://')) {
      targetUrl = 'file:///' + path.resolve(targetUrl).replace(/\\/g, '/');
    }

    await page.goto(targetUrl, { waitUntil: 'networkidle', timeout: 30000 }).catch(() => {
      console.log('Networkidle timeout; proceeding with DOM capture...');
    });

    if (options.waitSelector) {
      await page.waitForSelector(options.waitSelector, { timeout: 10000 }).catch(() => {
        console.warn(`Warning: selector ${options.waitSelector} not found within timeout.`);
      });
    }

    // Force theme attribute on documentElement if app uses data-theme or class
    await page.evaluate((t) => {
      document.documentElement.setAttribute('data-theme', t);
      if (t === 'dark') {
        document.documentElement.classList.add('dark');
        document.documentElement.classList.remove('light');
      } else {
        document.documentElement.classList.add('light');
        document.documentElement.classList.remove('dark');
      }
    }, theme);

    // Extract DOM, CSS, custom properties, and structure
    const captureData = await page.evaluate(() => {
      // Collect all CSS rules
      let aggregatedStyles = '';
      for (const sheet of Array.from(document.styleSheets)) {
        try {
          const rules = sheet.cssRules || sheet.rules;
          if (rules) {
            for (const rule of Array.from(rules)) {
              aggregatedStyles += rule.cssText + '\n';
            }
          }
        } catch (e) {
          // Cross-origin stylesheet access restriction fallback
        }
      }

      // Collect all root CSS custom properties
      const rootStyles = getComputedStyle(document.documentElement);
      const tokens = {};
      for (let i = 0; i < rootStyles.length; i++) {
        const prop = rootStyles[i];
        if (prop.startsWith('--')) {
          tokens[prop] = rootStyles.getPropertyValue(prop).trim();
        }
      }

      // Clone DOM and sanitize for standalone preview
      const clone = document.documentElement.cloneNode(true);

      // Disable scripts and tracking
      clone.querySelectorAll('script').forEach((el) => el.remove());
      // Prevent form submissions
      clone.querySelectorAll('form').forEach((el) => {
        el.setAttribute('onsubmit', 'return false;');
      });
      // Neutralize live links that navigate away
      clone.querySelectorAll('a').forEach((el) => {
        const href = el.getAttribute('href');
        if (href && !href.startsWith('#') && !href.startsWith('javascript:')) {
          el.setAttribute('data-original-href', href);
          el.setAttribute('href', '#');
        }
      });

      return {
        title: document.title,
        outerHtml: clone.outerHTML,
        styles: aggregatedStyles,
        tokens,
        width: window.innerWidth,
        height: window.innerHeight,
        scrollWidth: document.documentElement.scrollWidth,
        scrollHeight: document.documentElement.scrollHeight,
      };
    });

    // Save Desktop Screenshot
    const desktopScreenshotPath = path.join(outDir, `${options.name}-${theme}-desktop.jpg`);
    await page.screenshot({ path: desktopScreenshotPath, fullPage: false, type: 'jpeg', quality: 90 });
    console.log(`[UI/UX Designer] Saved desktop screenshot: ${path.basename(desktopScreenshotPath)}`);

    // Save Mobile Screenshot if enabled
    if (options.mobile) {
      await page.setViewportSize({ width: mobileWidth, height: mobileHeight });
      await page.waitForTimeout(300); // Allow responsive CSS transitions to settle
      const mobileScreenshotPath = path.join(outDir, `${options.name}-${theme}-mobile.jpg`);
      await page.screenshot({ path: mobileScreenshotPath, fullPage: false, type: 'jpeg', quality: 90 });
      console.log(`[UI/UX Designer] Saved mobile screenshot: ${path.basename(mobileScreenshotPath)}`);
    }

    // Save JSON DOM snapshot
    const domJsonPath = path.join(outDir, `${options.name}-${theme}-dom.json`);
    fs.writeFileSync(
      domJsonPath,
      JSON.stringify(
        {
          name: options.name,
          url: options.url,
          theme,
          timestamp: new Date().toISOString(),
          viewport: { width: desktopWidth, height: desktopHeight },
          scrollDimensions: { width: captureData.scrollWidth, height: captureData.scrollHeight },
          tokens: captureData.tokens,
          styles: captureData.styles,
          html: captureData.outerHtml,
        },
        null,
        2
      ),
      'utf8'
    );
    console.log(`[UI/UX Designer] Saved DOM snapshot: ${path.basename(domJsonPath)}`);

    // Save standalone runnable HTML preview
    const standaloneHtmlPath = path.join(outDir, `${options.name}-${theme}.html`);
    const previewHtml = `<!doctype html>
<html lang="en" data-theme="${theme}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${captureData.title || options.name} (${theme} preview)</title>
  <style>
    /* Captured Application Styles */
    ${captureData.styles}
  </style>
</head>
${captureData.outerHtml.substring(captureData.outerHtml.indexOf('<body'), captureData.outerHtml.indexOf('</html>'))}
</html>`;

    fs.writeFileSync(standaloneHtmlPath, previewHtml, 'utf8');
    console.log(`[UI/UX Designer] Saved standalone preview: ${path.basename(standaloneHtmlPath)}`);

    await context.close();
  }

  // Save manifest
  const manifestPath = path.join(outDir, `${options.name}-capture.json`);
  fs.writeFileSync(
    manifestPath,
    JSON.stringify(
      {
        name: options.name,
        sourceUrl: options.url,
        capturedAt: new Date().toISOString(),
        themes,
        desktopViewport: `${desktopWidth}x${desktopHeight}`,
        mobileViewport: options.mobile ? `${mobileWidth}x${mobileHeight}` : null,
      },
      null,
      2
    ),
    'utf8'
  );

  await browser.close();
  console.log(`[UI/UX Designer] Capture completed successfully. Output in: ${outDir}`);
}

captureScreen().catch((err) => {
  console.error('[UI/UX Designer] Capture failed:', err);
  process.exit(1);
});
