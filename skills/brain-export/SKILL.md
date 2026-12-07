---
name: brain-export
description: >-
  Export an agent conversation and any artifacts it created (specs, design docs,
  implementation plans, walkthroughs, diagrams, screenshots) into the user's
  Obsidian knowledge base in clean, human-readable standard English. Use when
  the user accepts the end-of-session export prompt, runs /brain-export, or asks
  to save, archive, or export a conversation or its artifacts to their vault or
  knowledge base.
---

# Brain Export

Distill a finished conversation and its artifacts into a clean, permanent,
human-readable English note inside the user's Obsidian vault so it can be
referenced later like an engineering brain.

## Core Principles

- **Write for future-you, not a chat transcript.** Capture what was decided,
  why it was decided, concrete file paths, commands, root causes, and open
  follow-ups. Drop conversational back-and-forth and filler.
- **Standard, human-readable English.** Use clear headings, short active-voice
  sentences, concrete examples, and standard Markdown with Obsidian wikilinks
  (`[[Note Name]]`). Follow the template in
  [references/note-template.md](references/note-template.md).
- **Respect the vault's own rules.** Always read `<vault>/AGENTS.md` (if it
  exists) before choosing folders, filenames, frontmatter, or index updates.
- **Bundle and link artifacts.** Never leave specs, plans, diagrams, or
  screenshots stranded outside the vault. Move or copy them into their proper
  vault folders and link them bidirectionally.
- **Never commit or push the vault** unless the user explicitly asks.

---

## Workflow

### Step 1: Locate the Vault and Read Its Rules

Resolve the vault root in this order:
1. Environment variable `BRAIN_VAULT_PATH`.
2. Machine-local config file `~/.config/brain-export/config.json` (`vaultPath`
   field).
3. If neither is set, ask the user for the vault path once and offer to save it
   to `~/.config/brain-export/config.json`.

Then read `<vault>/AGENTS.md` (or the `rulesFile` configured in `config.json`)
to learn:
- Project folders and subfolder taxonomy (`Tickets/`, `Knowledge/Specs/`,
  `Knowledge/Plans/`, `Investigations/`, `Runbooks/`, `Knowledge/Deep-Dives/`,
  `Knowledge/Reports/`, `Learning/`, `Inbox/`, `Media/attachments/`,
  `Media/excalidraw/`).
- Naming conventions, frontmatter fields, and index files that must stay in
  sync.

### Step 2: Classify the Session

Identify:
- **Project or area:** Match against the vault's top-level `Projects/` or
  `Learning/` folders (or `Inbox/` if it does not fit an existing area).
- **Note type:** Ticket note, design spec, implementation plan, investigation
  or regression analysis, runbook, deep-dive, report, bug/task, or learning
  note.
- **Destination path and filename:** Follow the placement table in
  `<vault>/AGENTS.md`. If a closely related note already exists for the same
  ticket or topic, prefer updating or linking to it rather than creating a
  duplicate.

If the target project or note type is genuinely ambiguous, ask one brief
question before writing. Otherwise proceed directly.

### Step 3: Collect, Bundle, and Link Artifacts

Scan the conversation for any artifacts created or updated during the session:
- Design specs, PRDs, RFCs, implementation plans, walkthroughs, or review
  reports (e.g., Antigravity `<appDataDir>/brain/<conversation-id>/`, Claude
  Code `~/.claude/plans/`, or workspace `docs/`).
- Diagrams (`.excalidraw`, `.png`, `.svg`) and screenshots.

Follow [references/artifact-bundling.md](references/artifact-bundling.md):
1. **Copy vs. move:**
   - **Copy** agent-internal artifacts (such as Antigravity brain artifacts or
     `~/.claude/plans/`) so agent conversation history stays intact.
   - **Move** temporary/untracked scratch files created in a working repo that
     belong in the vault. **Copy** if the repo intentionally versions them in
     `docs/`.
2. **Place each artifact in its canonical vault folder:**
   - Specs -> `Knowledge/Specs/` (or the vault's equivalent)
   - Plans -> `Knowledge/Plans/`
   - Regression analyses / incident notes -> `Investigations/`
   - Images / screenshots -> `Media/attachments/` (never a root `attachments/`
     folder)
   - Excalidraw files -> `Media/excalidraw/`
3. **Deduplicate:** If a canonical note already exists in the vault for that
   artifact, merge new amendments into it instead of keeping two copies.
4. **Bidirectional linking:**
   - Add YAML frontmatter (if missing) and `related: ["[[<Session Note>]]"]`
     (or a header link) to each bundled Markdown artifact.
   - List every bundled artifact under `## Artifacts` in the main session note
     using Obsidian wikilinks (`[[Artifact Name]]` or `![[image.png]]`).
   - If the conversation's primary output *is* a single spec or plan with no
     extra context beyond it, export that document directly as the canonical
     note instead of writing a redundant wrapper.

### Step 4: Write the Main Note

Draft the session note in standard, human-readable English following
[references/note-template.md](references/note-template.md):
- Include clean YAML frontmatter (`title`, `date`, `project`, `ticket`, `tags`,
  `status`, `related`).
- Keep prose clear, concrete, and scannable:
  - Lead with a 2 to 4 sentence `## Summary`.
  - Record concrete facts, root causes, decisions, tradeoffs, and exact
    `file:line` or command references.
  - Link related existing vault notes with `[[...]]`.
  - Never include agent-internal memory filenames (such as `[[feedback_*]]`) or
    AI authorship lines.

### Step 5: Update Vault Indexes

Per `<vault>/AGENTS.md`, keep every relevant index in sync:
- Add the new note and any newly bundled Markdown artifacts to the project's
  index file (e.g., `Projects/Procure.Az/Procure.Az — Index.md`) under the
  section matching each file's folder.
- If a bug or task was added under a tracked board (e.g.,
  `Projects/InFormed/Bug Tracker.md`), add or update its row.
- If a new top-level project or major learning hub was created, link it from
  `Home.md`.

### Step 6: Verify and Report

Before finishing:
1. Check that every `[[wikilink]]` added in the new note, bundled artifacts,
   and updated index files resolves to an existing file in the vault.
2. Confirm no stray `attachments/` folder or duplicate spec copy was created.
3. Reply with a concise summary listing:
   - Main note path
   - Bundled artifact paths (and whether copied or moved)
   - Index files updated
