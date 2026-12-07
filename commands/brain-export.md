---
description: Export this conversation and its artifacts (specs, plans, diagrams) to your Obsidian knowledge base
argument-hint: [optional project, ticket ID, or target folder]
---

# /brain-export

Export the current session to the user's Obsidian knowledge base. Optional target hint: **$ARGUMENTS**

Load the `brain-export` skill and follow it end to end:

- Resolve the vault path from `BRAIN_VAULT_PATH` or `~/.config/brain-export/config.json`, then read `<vault>/AGENTS.md`.
- Classify the session (honoring `$ARGUMENTS` if provided) and avoid duplicating existing vault notes.
- Bundle any specs, design docs, plans, walkthroughs, diagrams, or screenshots created in this conversation into their canonical vault folders and link them bidirectionally with Obsidian wikilinks (`[[...]]`).
- Write the exported note in clear, human-readable standard English following `references/note-template.md`.
- Update the vault's relevant index files (`Procure.Az — Index.md`, `Bug Tracker.md`, `Home.md`) and verify all links resolve.
- Do not commit or push the vault unless the user explicitly asks.
