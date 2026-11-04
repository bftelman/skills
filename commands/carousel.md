---
description: Generate an authentic, design-system-grounded SaaS product carousel (LinkedIn PDF + Instagram PNGs) with real application screenshots and SMM copywriting.
---

# /carousel

Invoke the `carousel` skill to create a high-converting 7-slide product release carousel.

## Workflow

1. **Verify Baseline Application**: Confirm the local app or staging build is running, or locate validated design-system HTML artboards in `docs/design/`.
2. **Screen Capture**: Use Playwright to capture authentic high-resolution desktop and mobile screens in Light Mode and Dark Mode.
3. **Hero Wipe**: Run `scripts/transition.py` to create the circular arc light/dark mode split transition image.
4. **Slide Assembly**: Populate the 7-slide HTML template respecting Montserrat typography, brand color pills, and spacing tokens.
5. **Render & Export**:
   - Render 4:5 PNG slides at $2160 \times 2700\text{px}$ via `scripts/render.js`.
   - Compile the LinkedIn document PDF via `scripts/export_pdf.py`.
6. **SMM Captions**: Deliver publish-ready LinkedIn and Instagram captions tailored for algorithmic engagement.
