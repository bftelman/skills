# Artifact Bundling and Linking Guide

When a conversation produces standalone files (specs, implementation plans,
walkthroughs, diagrams, screenshots), bundle them cleanly into the vault so
knowledge stays connected instead of scattered across agent cache directories.

## 1. Where Artifacts Commonly Live

| Agent / Source | Typical Artifact Location | Action |
|---|---|---|
| Antigravity | `<appDataDir>/brain/<conversation-id>/*.md` (plans, walkthroughs, reports) | **Copy** to vault |
| Claude Code | `~/.claude/plans/*.md` | **Copy** to vault |
| Working repo (untracked scratch) | Untracked `.md`, `.sql`, `.png`, `.excalidraw` created only for the session | **Move** to vault |
| Working repo (tracked docs) | Versioned `docs/` files that stay in the repo | **Copy** to vault and note `Repo copy: <path>` |
| Screenshots / images | Pasted PNG/JPG/WebP or generated visuals | **Copy** (or move if scratch) to `Media/attachments/` |
| Excalidraw | `.excalidraw` and exported `.png` | **Copy** (or move if scratch) to `Media/excalidraw/` |

Never delete files inside an agent's own conversation directory (such as
Antigravity's `brain/<conversation-id>/` or `~/.claude/plans/`); always copy
from there so the agent's transcript and UI references do not break.

## 2. Canonical Vault Destinations

Read `<vault>/AGENTS.md` first. When following the standard layout:

| Artifact Kind | Vault Folder |
|---|---|
| Design spec / RFC / PRD | `Projects/<Project>/Knowledge/Specs/` |
| Phased implementation or remediation plan | `Projects/<Project>/Knowledge/Plans/` |
| Regression analysis / incident write-up | `Projects/<Project>/Investigations/` |
| Post-deploy / completion walkthrough or report | `Projects/<Project>/Knowledge/Reports/` |
| Operational / QA recipe | `Projects/<Project>/Runbooks/` |
| Deep technical analysis | `Projects/<Project>/Knowledge/Deep-Dives/` |
| Images and screenshots | `Media/attachments/` |
| Excalidraw diagrams | `Media/excalidraw/` |

For projects without `Knowledge/` subfolders (such as smaller side projects),
place the artifact directly under `Projects/<Project>/` and link it from the
project's main tracker or index.

## 3. Deduplication Rules

Before writing a bundled artifact:
1. Search the target vault folder for an existing note covering the same ticket
   or topic.
2. If an older version exists, merge the new decisions or amendments into the
   canonical note (with a dated amendment note if appropriate) rather than
   creating a second copy.
3. Never keep two copies of the same spec in both `Plans/` and `Specs/`.

## 4. Bidirectional Linking

To keep the Obsidian graph connected:
1. **From the main session note -> artifacts:** List every bundled artifact in
   `## Artifacts` with `[[Artifact Name]]` (and `![[image.png]]` for embedded
   images), and include them in the main note's `related:` frontmatter.
2. **From each Markdown artifact -> main session note:** Add (or append to)
   `related: ["[[<Main Session Note>]]"]` in the artifact's YAML frontmatter.
   If the artifact has no frontmatter, add minimal frontmatter (`title`, `date`,
   `tags`, `status`, `related`) at the top.
3. **Update any embedded media links inside copied artifacts:** If a copied
   Markdown artifact referenced an absolute path to a screenshot or diagram,
   copy that image into `Media/attachments/` and rewrite the link to
   `![[<filename.png>]]` so Obsidian renders it natively.
