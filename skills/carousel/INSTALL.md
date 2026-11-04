# Installing the `carousel` Skill

## Prerequisites

1. **Node.js $\ge$ 20** with Playwright:
   ```bash
   npm install -g playwright
   npx playwright install chromium
   ```
2. **Python 3** with Pillow and ReportLab:
   ```bash
   pip install pillow reportlab
   ```

## Fonts
The carousel renderer uses your application's brand fonts or standard geometric sans (e.g. **Montserrat** ExtraBold, Regular, and Light). Ensure the TTF font files are accessible locally or referenced in the CSS `@font-face` rules.

## Quick Test
Verify scripts are runnable:
```bash
python scripts/transition.py --help
node scripts/render.js --help
python scripts/export_pdf.py --help
```
