#!/usr/bin/env node
/**
 * UI/UX Designer — Review Gallery Generator
 * Scans a mockup folder and builds an interactive index.html review gallery with:
 * - Real-time screen switcher
 * - Viewport selector (Desktop 1101x828, Tablet 768x1024, Mobile 390x844)
 * - Light / Dark mode toggle
 * - Visual screenshot comparison drawer
 */

import fs from 'node:fs';
import path from 'node:path';

function parseArgs() {
  const args = process.argv.slice(2);
  let dir = './mock';
  let title = 'UI/UX Design Review';

  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--dir' && args[i + 1]) dir = args[++i];
    else if (args[i] === '--title' && args[i + 1]) title = args[++i];
    else if (!args[i].startsWith('--')) dir = args[i];
  }

  return { dir: path.resolve(dir), title };
}

function buildGallery() {
  const { dir, title } = parseArgs();
  if (!fs.existsSync(dir)) {
    console.error(`Error: Directory not found: ${dir}`);
    process.exit(1);
  }

  const files = fs.readdirSync(dir);
  const htmlFiles = files.filter((f) => f.endsWith('.html') && f !== 'index.html');
  const jpgFiles = files.filter((f) => f.endsWith('.jpg') || f.endsWith('.png'));

  if (htmlFiles.length === 0 && jpgFiles.length === 0) {
    console.warn(`No HTML or image previews found in ${dir}`);
    return;
  }

  // Group files by screen and theme
  const screens = [];
  for (const html of htmlFiles) {
    const isDark = html.includes('-dark');
    const isLight = html.includes('-light');
    const baseName = html.replace(/-(light|dark)\.html$/, '').replace(/\.html$/, '');
    
    let entry = screens.find((s) => s.baseName === baseName);
    if (!entry) {
      entry = { baseName, lightHtml: null, darkHtml: null, desktopShot: null, mobileShot: null };
      screens.push(entry);
    }

    if (isDark) entry.darkHtml = html;
    else if (isLight) entry.lightHtml = html;
    else entry.lightHtml = html;

    // Associate screenshots
    const dShot = jpgFiles.find((j) => j.startsWith(baseName) && (j.includes('desktop') || (!j.includes('mobile') && !j.includes('dark'))));
    const mShot = jpgFiles.find((j) => j.startsWith(baseName) && j.includes('mobile'));
    if (dShot) entry.desktopShot = dShot;
    if (mShot) entry.mobileShot = mShot;
  }

  const defaultScreen = screens[0] ? (screens[0].lightHtml || screens[0].darkHtml) : '';

  const galleryHtml = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <style>
    :root {
      --bg: #0F172A;
      --surface: #1E293B;
      --surface-2: #334155;
      --border: #334155;
      --text: #F8FAFC;
      --text-muted: #94A3B8;
      --accent: #38BDF8;
      --accent-soft: rgba(56, 189, 248, 0.15);
      --font: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: var(--font);
      background: var(--bg);
      color: var(--text);
      display: flex;
      flex-direction: column;
      height: 100vh;
      overflow: hidden;
    }
    header {
      background: var(--surface);
      border-bottom: 1px solid var(--border);
      padding: 12px 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      flex-wrap: wrap;
    }
    .brand {
      display: flex;
      align-items: center;
      gap: 10px;
      font-weight: 600;
      font-size: 16px;
    }
    .badge {
      background: var(--accent-soft);
      color: var(--accent);
      padding: 3px 8px;
      border-radius: 999px;
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 0.03em;
      text-transform: uppercase;
    }
    .controls {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .btn-group {
      display: inline-flex;
      background: var(--bg);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 3px;
      gap: 2px;
    }
    .btn-item {
      background: transparent;
      border: 0;
      color: var(--text-muted);
      padding: 6px 12px;
      font-size: 13px;
      font-weight: 500;
      border-radius: 6px;
      cursor: pointer;
      transition: all 0.15s ease;
    }
    .btn-item:hover { color: var(--text); }
    .btn-item.active {
      background: var(--surface-2);
      color: var(--text);
      font-weight: 600;
    }
    main {
      flex: 1;
      display: flex;
      overflow: hidden;
    }
    nav.screens-sidebar {
      width: 260px;
      background: var(--surface);
      border-right: 1px solid var(--border);
      display: flex;
      flex-direction: column;
      gap: 6px;
      padding: 16px 12px;
      overflow-y: auto;
    }
    .screen-tab {
      display: flex;
      flex-direction: column;
      gap: 4px;
      padding: 10px 14px;
      border-radius: 8px;
      color: var(--text-muted);
      text-decoration: none;
      font-size: 13.5px;
      border: 1px solid transparent;
      cursor: pointer;
      transition: all 0.15s;
    }
    .screen-tab:hover {
      background: var(--surface-2);
      color: var(--text);
    }
    .screen-tab.active {
      background: var(--accent-soft);
      border-color: rgba(56, 189, 248, 0.4);
      color: var(--accent);
      font-weight: 600;
    }
    .screen-tab-meta {
      font-size: 11px;
      color: var(--text-muted);
    }
    .viewport-canvas {
      flex: 1;
      background: #0B0F19;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 24px;
      position: relative;
      overflow: auto;
    }
    .preview-frame-container {
      background: #000;
      border-radius: 12px;
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 0 1px var(--border);
      overflow: hidden;
      display: flex;
      flex-direction: column;
      transition: width 0.25s ease, height 0.25s ease;
    }
    .frame-bar {
      background: var(--surface);
      padding: 8px 14px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-bottom: 1px solid var(--border);
      font-size: 12px;
      color: var(--text-muted);
    }
    iframe {
      border: none;
      width: 100%;
      height: 100%;
      background: #fff;
    }
  </style>
</head>
<body>
  <header>
    <div class="brand">
      <span>${title}</span>
      <span class="badge">Real App UI</span>
    </div>

    <div class="controls">
      <!-- Theme Switcher -->
      <div class="btn-group" id="themeGroup">
        <button class="btn-item active" data-theme="light" onclick="setTheme('light')">Light</button>
        <button class="btn-item" data-theme="dark" onclick="setTheme('dark')">Dark</button>
      </div>

      <!-- Viewport Switcher -->
      <div class="btn-group" id="viewportGroup">
        <button class="btn-item active" data-w="1101" data-h="828" onclick="setViewport(1101, 828, this)">Desktop (1101x828)</button>
        <button class="btn-item" data-w="390" data-h="844" onclick="setViewport(390, 844, this)">Mobile (390x844)</button>
        <button class="btn-item" data-w="100%" data-h="100%" onclick="setViewport('100%', '100%', this)">Full Screen</button>
      </div>
    </div>
  </header>

  <main>
    <nav class="screens-sidebar">
      ${screens
        .map(
          (s, idx) => `
        <div class="screen-tab ${idx === 0 ? 'active' : ''}" 
             data-light="${s.lightHtml || ''}" 
             data-dark="${s.darkHtml || s.lightHtml || ''}"
             onclick="selectScreen(this)">
          <div>${s.baseName}</div>
          <div class="screen-tab-meta">${s.darkHtml ? 'Light + Dark' : 'Light only'}</div>
        </div>
      `
        )
        .join('')}
    </nav>

    <div class="viewport-canvas">
      <div class="preview-frame-container" id="frameContainer" style="width: 1101px; height: 828px;">
        <div class="frame-bar">
          <span id="currentUrlLabel">${defaultScreen}</span>
          <span id="currentDimLabel">1101 x 828</span>
        </div>
        <iframe id="previewIframe" src="${defaultScreen}"></iframe>
      </div>
    </div>
  </main>

  <script>
    let currentTheme = 'light';
    let currentTab = document.querySelector('.screen-tab.active');

    function selectScreen(el) {
      document.querySelectorAll('.screen-tab').forEach(t => t.classList.remove('active'));
      el.classList.add('active');
      currentTab = el;
      updateIframe();
    }

    function setTheme(theme) {
      currentTheme = theme;
      document.querySelectorAll('#themeGroup .btn-item').forEach(b => {
        b.classList.toggle('active', b.dataset.theme === theme);
      });
      updateIframe();
    }

    function updateIframe() {
      if (!currentTab) return;
      const targetSrc = currentTheme === 'dark' ? currentTab.dataset.dark : currentTab.dataset.light;
      const iframe = document.getElementById('previewIframe');
      iframe.src = targetSrc;
      document.getElementById('currentUrlLabel').textContent = targetSrc;
    }

    function setViewport(w, h, btn) {
      document.querySelectorAll('#viewportGroup .btn-item').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const container = document.getElementById('frameContainer');
      container.style.width = typeof w === 'number' ? w + 'px' : w;
      container.style.height = typeof h === 'number' ? h + 'px' : h;
      document.getElementById('currentDimLabel').textContent = w + ' x ' + h;
    }
  </script>
</body>
</html>`;

  const outIndex = path.join(dir, 'index.html');
  fs.writeFileSync(outIndex, galleryHtml, 'utf8');
  console.log(`[UI/UX Designer] Built review gallery at: ${outIndex}`);
}

buildGallery();
