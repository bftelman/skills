---
name: ui-ux-designer
description: Use when the user asks to design, mockup, prototype, or visually review a UI feature or screen ("generate UI mockup", "design a screen for X", "mock up the new layout", "review UI proposal", "how should this UI look"). Operates like Figma directly on the real application: captures running app DOM, CSS variables, fonts, and assets into a project mock folder, iterates on real HTML/CSS, generates light/dark and mobile/desktop artboards, enforces cognitive UX laws (Jakob's, Fitts's, Hick's) and NN/g usability heuristics, and builds an interactive review gallery before touching production code. Never generates hallucinated or synthetic UI.
---

# UI/UX Designer

Agents over-hallucinate interfaces: asked to "mock up a feature", they produce synthetic, toy HTML/CSS that loosely copies a few fonts and colors but discards the application's actual DOM, responsive layout, component styles, and accessibility tree. The resulting mockup cannot be verified against reality and cannot be cleanly implemented.

Every rule below exists to ensure UI proposals are **grounded in the real application**, follow **cognitive UX psychology**, and undergo **visual review before code is written**.

---

## 1. The Core Principle: Zero Hallucinated UI

1. **The running application is the sole baseline.** Never invent a screen from an empty HTML template. Always capture or mount the real running DOM, fonts, SVG icons, and CSS custom properties (`--tokens`).
2. **Act like Figma in code.** A mockup is an artboard built by modifying the captured real DOM in a dedicated mock folder (`docs/design/<feature>/` or `mock/`). You edit the actual elements, classes, and styles, rather than generating an artistic approximation.
3. **Keep mocks non-destructive.** Forms on mock artboards carry `onsubmit="return false;"`. Mocks never write to live production databases or dispatch destructive API calls.
4. **Visual review precedes production code.** Never write production Angular, React, Vue, or backend code until the user has reviewed and approved the mockup in the browser.

---

## 2. The 5-Phase Design Process

```
[1. Capture Base] ──> [2. UX & Heuristics Audit] ──> [3. Real DOM Mutation] ──> [4. Generate Gallery] ──> [5. User Visual Gate]
```

### Phase 1: Capture the Live Base Screen
Before designing, obtain the real running application screen.
- Verify the app is running locally (e.g. `http://localhost:4200`) or at a target URL.
- Run the bundled capture engine:
  ```bash
  node <skill-dir>/scripts/capture.mjs --url "http://localhost:4200/<route>" --out "./docs/design/<feature>" --name "<slug>"
  ```
- This captures:
  - `<slug>-<theme>-dom.json`: Exact DOM tree, computed stylesheets, and all `--tokens`.
  - `<slug>-<theme>.html`: Standalone, runnable artboard preview.
  - `<slug>-<theme>-desktop.jpg` ($1101 \times 828$) & `<slug>-<theme>-mobile.jpg` ($390 \times 844$).

### Phase 2: Ground in UX Principles
Before altering markup, evaluate the proposed change against UX psychology and usability heuristics. Every design proposal must cite the principle it addresses:
- **Jakob’s Law**: Follow standard industry conventions for search, navigation, filter pills, and action bars. Never invent novel paradigms for standard controls.
- **Hick’s Law**: Simplify decisions. Use progressive disclosure; highlight exactly one primary action button per container; keep secondary actions ghost or soft.
- **Fitts’s Law**: Click and touch targets must be $\ge 44 \times 44\text{px}$ on touch and $\ge 32 \times 32\text{px}$ on desktop. Adjacent controls need adequate gutter spacing.
- **Miller’s Law**: Chunk information into 5–9 manageable units (cards, sections, metric tiles).
- **NN/g Heuristics**: Verify system status visibility (loading/empty states), user emergency exits (Cancel/Close), error prevention, and recognition over recall.
*(See detailed rules in `references/laws-of-ux.md` and `references/ux-heuristics.md`).*

### Phase 3: Mutate the Real DOM (Create Artboards)
Copy the captured `<slug>-light.html` to `<slug>-proposed-light.html` and modify:
1. **Reuse existing tokens & classes**: Use the exact button classes (`.btn--primary`, `.btn--ghost`), input frames (`.input-frame`), cards, and badges found in `<slug>-dom.json`.
2. **Never introduce off-system values**: Do not hardcode arbitrary hex colors, arbitrary border radii, or non-grid spacing values. Everything maps to an existing CSS variable.
3. **Mandatory State Coverage**:
   - **Light & Dark modes**: Deliver both `<slug>-proposed-light.html` and `<slug>-proposed-dark.html`.
   - **Desktop & Mobile viewports**: Verify responsive layout at $1101\text{px}$ desktop and $390\text{px}$ mobile.
   - **Data States**: Provide Empty, Loading (skeletons), and Error states where applicable.

### Phase 4: Build the Review Gallery
Assemble the artboards into a single interactive reviewer:
```bash
node <skill-dir>/scripts/gallery.mjs --dir "./docs/design/<feature>" --title "<Feature Name> Design Review"
```
Take high-resolution screenshots of the proposed changes:
```bash
npx playwright screenshot --viewport-size "1101,828" ./docs/design/<feature>/<slug>-proposed-light.html ./docs/design/<feature>/<slug>-proposed-light.jpg
npx playwright screenshot --viewport-size "390,844" ./docs/design/<feature>/<slug>-proposed-light.html ./docs/design/<feature>/<slug>-proposed-mobile.jpg
```

### Phase 5: The User Visual Approval Gate
Present the proposed mockup to the user before writing any application source code:
1. Embed the desktop and mobile screenshots (or provide the direct file link to `index.html`).
2. List the exact UX heuristics and cognitive laws applied.
3. Highlight decisions requiring feedback.
4. **Stop and wait.** Do not open files in `src/` or `client/` until the visual mockup is approved.

---

## 3. The "Never Do" List

- **Never create synthetic mockups**: Do not generate standalone HTML files using generic Bootstrap/Tailwind CDN links if the project has its own running app or design system.
- **Never guess colors or fonts**: Always extract them from the running application or design token definitions.
- **Never design for desktop only**: Touch devices account for over 50% of web usage. A mockup missing mobile view ($390\text{px}$) is incomplete.
- **Never skip the empty state**: Interfaces with zero data are the first thing a user sees. Always specify the empty illustration and call-to-action.
- **Never introduce unlabelled icons**: An icon button without an accessible label (`aria-label` or visible text) fails WCAG 2.2 AA.
- **Never jump straight to implementation code**: The user requested a mockup to align on visual direction and UX flow. Jumping straight to production components creates rework and violates git hygiene.

---

## 4. Figma MCP Companion Usage

When the team maintains an active Figma cloud workspace:
- Use Figma MCP to read design tokens and auto-layout ASTs into the project.
- Use Figma MCP to push approved frames back to the team canvas.
*(See `references/figma-mcp.md` for tool configuration and setup).*
