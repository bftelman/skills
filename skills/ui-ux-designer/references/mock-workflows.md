# Real-Screen Mockup Workflows & Recipes

This guide provides step-by-step recipes for creating, mutating, and presenting real-application UI mockups. **Never create synthetic, isolated HTML prototypes from scratch.** Always build upon real application captures.

---

## Recipe 1: Capturing the Base Screen

When the user asks to add or redesign a feature on an existing screen:

1. **Verify or launch the local app**:
   - Ensure the application is running (e.g. `http://localhost:4200` or a preview route).
2. **Execute the capture script**:
   ```bash
   node <skill-dir>/scripts/capture.mjs --url "http://localhost:4200/forms" --out "./docs/design/<feature-name>" --name "forms-list"
   ```
   *Output produced in `./docs/design/<feature-name>/`:*
   - `forms-list-light.html` & `forms-list-dark.html` (runnable previews)
   - `forms-list-light-desktop.jpg` & `forms-list-light-mobile.jpg`
   - `forms-list-light-dom.json` & `forms-list-dark-dom.json`

---

## Recipe 2: Mutating the Real DOM (The Figma In-Code Technique)

Treat the captured HTML/CSS as your Figma canvas artboard.

1. **Inspect Tokens & Layout**:
   - Open `<slug>-dom.json`. Check the existing class names, container hierarchy, and CSS variables (e.g., `--space-6`, `--surface-2`, `--radius-md`).
2. **Create the Feature Artboard**:
   - Copy `<slug>-light.html` to `<slug>-proposed-light.html`.
3. **Inject / Modify Real Components**:
   - Inject proposed UI components directly into the target slot within `<main>` or the layout grid.
   - Reuse existing button styles (`.btn`, `.btn--primary`, `.btn--ghost`), input frames (`.input-frame`), cards (`.card`), and icons (`<svg>` from the app).
   - Add new scoped styling in an inline `<style>` block or companion `feature-design.css`.
4. **Wire Mock Interactivity (Zero Backend Mutation)**:
   - Wire preview-only click toggles (e.g. dropdown expand, filter pill active toggle) using simple vanilla JavaScript within `<script>` tags on the artboard.
   - Forms keep `onsubmit="return false;"`.

---

## Recipe 3: Generating Mandatory UI Variants

Every UI proposal is incomplete without all its critical states:

| Variant | Requirement | Why |
|---|---|---|
| **Light & Dark Themes** | Generate both `<slug>-proposed-light.html` and `<slug>-proposed-dark.html` | Contrast, token verification, dark mode legibility. |
| **Desktop & Mobile Viewports** | Test at **$1101 \times 828$** (Desktop) and **$390 \times 844$** (Mobile) | Verifies responsive wrapping, touch targets, and drawer transitions. |
| **Empty State** | When data is empty, display an illustrative motif + guidance copy + primary CTA | First-time user onboarding (NN/g Heuristic #10). |
| **Loading State** | Skeleton loaders or busy spinners matching component geometry | System status visibility (NN/g Heuristic #1). |
| **Error / Edge State** | Field validation red border + inline error text; retry action | Error recovery (NN/g Heuristic #9). |

---

## Recipe 4: Review Gallery & Visual Verification Gate

1. **Build the Interactive Gallery**:
   ```bash
   node <skill-dir>/scripts/gallery.mjs --dir "./docs/design/<feature-name>" --title "Feature Proposal Review"
   ```
2. **Capture Fresh Screenshots**:
   ```bash
   npx playwright screenshot --viewport-size "1101,828" ./docs/design/<feature-name>/forms-list-proposed-light.html ./docs/design/<feature-name>/forms-list-proposed-light.jpg
   npx playwright screenshot --viewport-size "390,844" ./docs/design/<feature-name>/forms-list-proposed-light.html ./docs/design/<feature-name>/forms-list-proposed-mobile.jpg
   ```
3. **Present for User Review**:
   - Provide the user a direct link to `index.html` and embed the side-by-side screenshots.
   - Explain the UX rationale and which heuristics were applied.
   - **Wait for user approval** before writing any production Angular/React/Vue code.
