# skills — agent skills by @bftelman

Personal, cross-agent skills for coding agents. Each folder under [`skills/`](skills/) is one skill
family, packaged for the [`skills` CLI](https://skills.sh/) (`npx skills`) and usable as a plain copy
into any agent's skills directory.

| Family | Skills | What it gives your agent |
|---|---|---|
| [`skills/brain-export/`](skills/brain-export/) | `brain-export` | Export finished conversations and their created artifacts (specs, plans, diagrams, screenshots) into your Obsidian knowledge base in clean standard English, with bidirectional wikilinks and index updates. |
| [`skills/carousel/`](skills/carousel/) | `carousel` | Generate professional, design-system-grounded SaaS product carousels (LinkedIn PDF + Instagram PNGs) with authentic real-app screenshots, dual-mode circular arc wipes, and SMM copywriting. |
| [`skills/coordinate/`](skills/coordinate/) | `coordinate` | Delegate implementation to cheap `opencode` agents and act as the reviewing tech lead — contract-first parallel work, verification gates, and a hard commit/push approval gate. |
| [`skills/teams/`](skills/teams/) | `teams`, `setup-teams` | Drive Microsoft Teams (new web client) via the Playwright MCP and a real Chrome — read, catch up, send, quote-reply, react, @mention. No Microsoft Graph / API. |
| [`skills/ui-ux-designer/`](skills/ui-ux-designer/) | `ui-ux-designer` | Design and mock up real-app UI without hallucinations: captures running app DOM and CSS tokens via Playwright, acts like Figma on real HTML/CSS, generates light/dark and mobile artboards, and enforces cognitive UX laws and NN/g heuristics. |
| [`skills/unit-tests/`](skills/unit-tests/) | `unit-tests` | Write, review and prune unit tests that catch real bugs: one exit point per test, one mock, every test names its bug, a never-write list, prune on touch. Stops agent test bloat. Language agnostic. |

Cross-agent (Claude Code, Cursor, Copilot / VS Code, Codex, Windsurf, OpenCode) and cross-platform
(Windows, macOS, Linux).

## Install

```bash
npx skills add bftelman/skills                    # everything
npx skills add bftelman/skills -s brain-export    # one skill
npx skills add bftelman/skills -s carousel
npx skills add bftelman/skills -s coordinate
npx skills add bftelman/skills -s teams
npx skills add bftelman/skills -s ui-ux-designer
npx skills add bftelman/skills -s unit-tests
```

Needs Node ≥ 22.20. **Manual alternative:** copy the individual skill folder (the one containing
`SKILL.md`) into your agent's skills directory — Claude Code `~/.claude/skills/<name>/`, other agents
use their own path.

Each family has its own `INSTALL.md` with prerequisites and first-run steps. Read it before first use:

- **[skills/brain-export/INSTALL.md](skills/brain-export/INSTALL.md)** - point at your Obsidian vault
  and enable the cross-agent end-of-conversation prompt rule.
- **[skills/carousel/INSTALL.md](skills/carousel/INSTALL.md)** — needs Playwright, Pillow, and ReportLab.
- **[skills/coordinate/INSTALL.md](skills/coordinate/INSTALL.md)** — needs the `opencode` CLI and a
  model provider.
- **[skills/teams/INSTALL.md](skills/teams/INSTALL.md)** — needs the Playwright MCP pointed at a debug
  Chrome, plus a one-time Teams login.
- **[skills/ui-ux-designer/INSTALL.md](skills/ui-ux-designer/INSTALL.md)** — needs Playwright and Chrome/Edge.

Claude Code slash-command variants live in [`commands/`](commands/); copy them into `~/.claude/commands/`
if you want `/brain-export`, `/carousel`, `/coordinate`, and `/setup-teams` as native commands.

## Layout

```
skills/
  brain-export/
    SKILL.md            # the skill
    INSTALL.md
    references/         # standard English note template, artifact bundling guide
  carousel/
    SKILL.md            # the skill
    INSTALL.md
    scripts/            # transition wipe, Playwright slide renderer, PDF compiler
    references/         # SMM copywriting guide, layout tokens & safe zones
  coordinate/
    SKILL.md            # the skill
    INSTALL.md
    references/         # dispatch recipe, review gates, SDLC delegation, self-improvement
  teams/
    teams/SKILL.md      # the capability
    setup-teams/SKILL.md# one-shot installer
    INSTALL.md
  ui-ux-designer/
    SKILL.md            # the skill
    INSTALL.md
    scripts/            # DOM capture and review gallery generators
    references/         # laws of UX, NN/g heuristics, Figma MCP, accessibility
  unit-tests/
    SKILL.md            # the skill
    references/         # grading and prune procedure, per-stack notes
commands/               # optional native Claude Code slash commands
```

Families live under `skills/` rather than at the repo root on purpose: the `skills` CLI walks two levels
deep inside a `skills/` container, so a family folder holding several skills (`teams/teams`,
`teams/setup-teams`) is discovered. At the repo root it does not descend, and grouped skills would be
silently skipped.

## Safety

All families gate actions that reach the outside world. `teams` confirms before every send, react, and
@mention, because they notify real people. `coordinate` never lets a delegate commit, push, or open a
merge request without explicit approval, and never accepts a delegate's self-reported test results as
verification.
