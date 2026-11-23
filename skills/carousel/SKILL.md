---
name: carousel
description: Generate professional, conversion-focused LinkedIn carousels (PDF) and Instagram multi-slide carousels (PNG) promoting software product features or updates. Strictly grounded in the product's real design system and authentic application screenshots (zero hallucinated UI). Enforces 4:5 portrait aspect ratio, brand geometric typography, dual-mode split transitions (light/dark wipes), mobile and desktop artboard framing, and ready-to-post SMM copywriting.
---

# SaaS Product Carousel Generator

Software product carousels are the highest-reach format on LinkedIn and Instagram, but standard AI carousels suffer from two fatal flaws:
1. **Hallucinated / Toy Mockups**: Generating synthetic UI graphics that look nothing like the actual product, destroying trust with technical users.
2. **Weak / Corporate Copy**: Dry bullet lists that don't hook the reader or trigger conversation in the comments.

This skill automates the creation of **authentic, design-system-grounded SaaS carousels**:
- **100% Real Application Screenshots**: Sourced directly from the running DOM or validated artboard captures.
- **Design System Typography**: Uses the product's authentic brand fonts (e.g. Montserrat ExtraBold/Regular/Light) and color tokens.
- **Dual-Mode Hero Transition**: Features an eye-catching circular arc wipe displaying Light Mode and Dark Mode side-by-side on the cover slide.
- **Dual-Format Output**: Compiles a lossless **LinkedIn document PDF** and exports individual **4:5 PNG slides (2160 × 2700 px)** for Instagram.
- **SMM-Engineered Copywriting**: Hook lines before the "see more" cutoff, narrative pacing, and algorithmic discussion prompts.

---

## 1. The Core Principles

1. **Zero Hallucinated UI or Synthetic SVG Slop**: Every screen element, table, chart, or mobile view must be captured from the real application running locally, on staging, or from validated design-system HTML artboards. When illustrating real-world context or physical products, pair real app captures with **real photography** (via `image-generator` or real photos)—never hand-coded synthetic SVG diagrams.
2. **Standard 4:5 Portrait Ratio**: All slides are sized at $1080 \times 1350\text{px}$ (rendered at $2\times$ scale: $2160 \times 2700\text{px}$ when using Playwright scale 2). This occupies maximum screen real estate on mobile feeds.
3. **Design System Tokens**: Strictly adhere to the product’s color variables, surface backgrounds, borders, and typography scale.
4. **SMM Middle-Ground Copy & Zero Pill Bloat**: Keep each slide scannable at `15–28` words total (a 6–9 word headline + 1 crisp 10–14 word sentence). Never add floating pill badges, redundant format chips, or decorative labels over photos/UI, and avoid fake/unnecessary CTA or comment buttons on the final slide.
5. **Hero Dual-Mode Wipe (When Applicable)**: On Slide 1 of UI-focused releases, bridge light and dark modes with an organic circular arc mask; for story/problem-led decks, lead with an editorial product photo + dark gradient scrim.
6. **Self-Contained `<agent-embed>` Previews**: When previewing inline in chat, resize images (`640px` wide) and embed them as `data:image/jpeg;base64,...` URIs so sandboxed iframes never show broken relative paths, and bump the HTML filename (`*-v2.html`, `*-v3.html`) on visual iterations to bypass webview caching.
7. **Creator + End-User Critic Loop**: Before delivering, have a second agent inspect the generated slides as a skeptical end user to verify image integrity, word count, spotlight/annotation framing (no overlapping key UI cards or subjects), and zero pill bloat.

---

## 2. The Proven 7-Slide Narrative Pattern

```
[Slide 1: Hook & Hero Transition]
  ↳ [Slide 2: Primary Value Metric / KPIs]
      ↳ [Slide 3: Deep Dive 1 - Analytics / Trendline]
          ↳ [Slide 4: Deep Dive 2 - Live Stream / Workflows]
              ↳ [Slide 5: Mobile Ergonomics (Dual Devices)]
                  ↳ [Slide 6: First-Class Dark Theme]
                      ↳ [Slide 7: Outro & Algorithmic Hook]
```

### Slide Breakdown:
- **Slide 1 — The Hook / Hero Announcement**:
  - Top: Brand logo + Counter `01 / 07`.
  - Category pill: `THIS WEEK IN <PRODUCT>` or `NEW FEATURE`.
  - Scroll-stopping headline: 2 lines max, bold, punchy.
  - Subtitle: Clear summary of the release.
  - Hero visual: Framed container showing the real application in Light Mode transitioning to Dark Mode via a circular arc mask.
  - Micro-CTA: `Swipe to see what shipped →`
  - Bottom: Slide progress dots (`● ○ ○ ○ ○ ○ ○`).

- **Slide 2 — Primary Value Metric (KPIs)**:
  - Category: `<DOMAIN> METRICS` (e.g. `WORKSPACE METRICS`).
  - Headline: *The numbers that actually matter*.
  - Visual: Real application capture of the primary KPI metrics strip or summary cards with sparkline deltas.
  - Supporting boxes: Two concise callouts explaining real-time calculation and trend badges.

- **Slide 3 — Deep Dive 1 (Velocity & Analytics)**:
  - Category: `VELOCITY & TRENDS`.
  - Headline: *Know when your <activity> peaks*.
  - Visual: Authentic capture of the primary chart/visualization with time-range switcher (7d / 30d / All Time) and response area curve.

- **Slide 4 — Deep Dive 2 (Live Workflows / Feeds)**:
  - Category: `LIVE ACTIVITY`.
  - Headline: *Watch <activity> roll in live*.
  - Visual: Real capture of the activity stream, table entries, and leaderboard cards.

- **Slide 5 — Mobile Ergonomics**:
  - Category: `MOBILE WORKSPACE`.
  - Headline: *The <feature> fits in your hand*.
  - Visual: Side-by-side authentic mobile phone frames (Light Mode & Dark Mode) at $390 \times 844\text{px}$ aspect ratio.

- **Slide 6 — First-Class Dark Theme**:
  - Category: `FIRST-CLASS THEME`.
  - Headline: *Easy on the eyes. Day or night.*
  - Visual: Full high-contrast Dark Mode desktop capture showcasing deep slates and luminous accent colors.

- **Slide 7 — Outro & SMM Discussion Hook**:
  - Category: `BUILDING <PRODUCT>`.
  - Headline: *Now live in your workspace*.
  - Value checklist: 4 bullet points recapping the key capabilities.
  - Discussion Call-Out Box: A high-contrast card with a direct question:
    *"What metric do you check first thing in the morning? Tell us in the comments below 👇"*

---

## 3. Automation Workflow & Toolchain

The skill ships with battle-tested scripts under `scripts/`:

### Step 1: Capture Authentic App Screens
Use Playwright to capture high-DPI desktop ($1360 \times 900$, scale 2) and mobile ($390 \times 844$, scale 2) views of the application in both light and dark themes:
- Desktop light full: `desktop-light-full.png`
- Desktop dark full: `desktop-dark-full.png`
- Element closeups: KPI strip, velocity chart, activity table
- Mobile light & dark views: `mobile-light.png`, `mobile-dark.png`

### Step 2: Generate Dual-Mode Transition Hero
Run `scripts/transition.py`:
```bash
python <skill-dir>/scripts/transition.py --light <path-to-light> --dark <path-to-dark> --out <path-to-hero>
```
Applies a circular arc mask curving from top ($\approx 44\%$) to bottom right ($\approx 68\%$) with an anti-aliased hairline divider.

### Step 3: Render Slides via Playwright
Run `scripts/render.js`:
```bash
node <skill-dir>/scripts/render.js --template <path-to-slides.html> --out <path-to-output-dir>
```
Renders all 7 slides at $2160 \times 2700\text{px}$ (4:5 ratio, scale 2) with hardware antialiasing and true font-face rendering.

### Step 4: Compile LinkedIn PDF
Run `scripts/export_pdf.py`:
```bash
python <skill-dir>/scripts/export_pdf.py --slides-dir <path-to-pngs> --out <path-to-pdf>
```
Uses ReportLab to package the slides into a lossless 4:5 presentation PDF with embedded document metadata.

**Headless Edge / Pillow Fallback (Windows / When Playwright Chromium or ReportLab Is Missing):**
1. Isolate each `<section class="slide">` and render `1080×1350` PNGs via `msedge.exe --headless --disable-gpu --hide-scrollbars --window-size=1080,1350 --screenshot="slide-<n>.png" "<slide-url>"`.
2. **Never rely on `msedge --print-to-pdf` for the final LinkedIn PDF** (it can produce malformed/non-parsing PDFs). Always compile the multi-page PDF from the verified `slide-*.png` files using `scripts/export_pdf.py` (ReportLab) or Pillow (`imgs[0].save(out_pdf, "PDF", resolution=96.0, save_all=True, append_images=imgs[1:])`), and verify the resulting PDF parses cleanly before delivering.

---

## 4. Social Media Copywriting Framework

Always deliver ready-to-publish social captions alongside the image assets:

### LinkedIn Formula:
1. **The Hook** (lines 1–2): State the core problem and how the new release solves it before the "...see more" fold.
2. **The "What Just Shipped" Stack**: 3–4 bullet points with emoji anchors describing concrete user capabilities.
3. **Zero Fluff**: Focus on real-world utility, responsiveness, and ergonomics.
4. **The Discussion Trigger**: End with a direct question encouraging replies.
5. **Targeted Hashtags**: 4–6 relevant tags (`#buildinpublic`, `#saas`, `#productdesign`, `#webdev`).

### Instagram Formula:
1. Visual hook highlighting the swipe action.
2. Slide-by-slide index (`01/07` to `07/07`).
3. Comment callout prompt.
