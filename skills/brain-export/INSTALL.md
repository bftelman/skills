# Brain Export skill - install & setup

Exports finished agent conversations and their created artifacts (specs, design
docs, plans, walkthroughs, diagrams, screenshots) into your Obsidian knowledge
base in clean, human-readable standard English, and prompts you at the end of
every substantive session across any agent.

## 1. Install the skill

- **Via the `skills` CLI (any supported agent):**
  ```bash
  npx skills add bftelman/skills -s brain-export
  ```
- **Manual / local clone (recommended if you edit the repo):**
  Create a symlink or Windows directory junction pointing to
  `skills/brain-export/` in each agent's global skills directory:
  - Cross-agent: `~/.agents/skills/brain-export`
  - Claude Code: `~/.claude/skills/brain-export`
  - Antigravity: `~/.gemini/config/skills/brain-export`

  Keep `references/` alongside `SKILL.md`.

For the `/brain-export` slash command in Claude Code, also copy
`commands/brain-export.md` into `~/.claude/commands/`.

## 2. Point the skill at your Obsidian vault

Create `~/.config/brain-export/config.json` (kept machine-local, outside git):

```json
{
  "vaultPath": "/absolute/path/to/your/Obsidian Vault",
  "defaultInbox": "Inbox",
  "rulesFile": "AGENTS.md",
  "language": "en"
}
```

Alternatively, set the `BRAIN_VAULT_PATH` environment variable.

## 3. Enable the end-of-conversation prompt across all agents

Skills load on demand, so add this short always-on rule to each agent's global
instruction file:
- Cross-agent / Codex / OpenCode: `~/.agents/AGENTS.md`
- Claude Code: `~/.claude/CLAUDE.md`
- Antigravity: `~/.gemini/config/rules/brain-export.md`

```markdown
## Knowledge base export prompt
- At the end of any substantive session (bug fix, feature work, architecture/design, investigation, or learning), end your final reply with a brief one-line question asking if the user wants to export the session (and any created artifacts) to their knowledge base. Skip this prompt for trivial one-off lookups.
- If the user says yes (or invokes `brain-export`), load and follow the `brain-export` skill (`~/.agents/skills/brain-export/SKILL.md`).
```

## 4. First run

Finish any task and reply "yes" when prompted, or invoke `/brain-export` (or
say "export this conversation to my knowledge base"). The agent will read your
vault's `AGENTS.md`, bundle any created artifacts, write a clean English note,
link everything with Obsidian wikilinks, and update your vault indexes.
