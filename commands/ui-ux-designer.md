---
description: Design, mock up, and visually review UI features on real running app screens without hallucinations
argument-hint: <URL or route> [--name <slug>] [--theme light|dark|both]
---

# /ui-ux-designer

Load the `ui-ux-designer` skill and follow it.

Act like Figma directly in the running application:
1. **Capture the real running screen** (DOM, CSS tokens, fonts, SVG icons) via Playwright into a project mock directory (`docs/design/<feature>/` or `mock/`).
2. **Apply cognitive UX psychology** (Jakob's, Fitts's, Hick's, Miller's laws) and **NN/g usability heuristics** (visibility of status, emergency exits, error prevention).
3. **Mutate the real DOM** to produce proposed feature artboards with mandatory state coverage (Desktop $1101\text{px}$, Mobile $390\text{px}$, Light/Dark themes, Empty/Loading states).
4. **Generate an interactive review gallery** (`index.html`) and high-resolution screenshots.
5. **Stop for visual approval** before writing any production application code.
