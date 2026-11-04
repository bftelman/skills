# UI/UX Designer — Installation & Prerequisites

## Prerequisites

- **Node.js**: $\ge 20.0.0$ (Node 22 / 24 recommended).
- **Playwright**: Installed locally or run via `npx`.
- **Browser**: Google Chrome, Microsoft Edge, or Playwright Chromium installed on the host.

---

## Quick Install via Skills CLI

```bash
npx skills add bftelman/skills -s ui-ux-designer
```

## Manual Install

Copy the `skills/ui-ux-designer/` folder into your agent's skills directory:
- **Claude Code**: `~/.claude/skills/ui-ux-designer/`
- **Antigravity**: `.gemini/antigravity/builtin/skills/` or workspace skills
- **Cursor / Copilot / OpenCode**: Point to the skill folder in agent settings.

---

## Verifying the Setup

Verify that Playwright can launch headless Chrome:

```bash
node scripts/capture.mjs --help
```

If browser binaries are missing, run:
```bash
npx playwright install chromium
```
