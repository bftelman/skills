# Standard English Note Template

Use this template for exported conversation notes. Omit empty sections rather
than leaving placeholder text. Write in clear, plain, active-voice English that
remains easy to scan months later.

## Base Template

```markdown
---
title: <Clear, descriptive title>
date: YYYY-MM-DD
project: <Project name or learning>
ticket: <Optional ticket ID, e.g. NPS-1234>
repos:
  - <repo-name>
tags:
  - <project-tag>
  - <topic-tag>
status: current
related:
  - "[[<Bundled Artifact or Related Note>]]"
---

# <Clear, descriptive title>

## Summary

Two to four plain sentences stating what problem was tackled, what was decided
or built, and why it matters later.

## Context

- **Repository / Branch:** `<repo>` (`<branch>`)
- **Ticket / Trigger:** <Ticket ID, incident, or user goal>
- **Constraints:** <Key constraints, environment, or scope boundaries>

## Key Findings and Decisions

- **<Finding or Decision 1>:** Concrete explanation with exact `path/to/file.cs:42`
  or command output. State *why* this option was chosen over alternatives.
- **<Finding or Decision 2>:** ...

## Changes Made

- `path/to/file`: Short description of what changed and why.
- (Or write: *Research and design only; no repository files modified.*)

## Artifacts

- [[<Artifact 1 Title>]] - Short one-line description of what this artifact covers.
- [[<Artifact 2 Title>]] - Short one-line description.

## Follow-ups

- [ ] Concrete next action or open question.

## References

- Related vault notes: [[<Existing Note>]]
- External links: <PR, Jira ticket, commit hash, or doc URL>
```

---

## Adaptation by Session Type

- **Bug Fix or Investigation:** Rename `## Key Findings and Decisions` to
  `## Root Cause` and add `## Reproduction / Verification` with the exact
  command, query, or request that confirmed the fix.
- **Design or Planning Session:** Keep the main note brief (summary, key
  tradeoffs, open questions) and put the full specification or phased plan in
  the bundled artifact(s) linked under `## Artifacts`. If the entire session
  produced only a single spec or plan with no extra discussion worth keeping,
  export that spec or plan directly as the sole note.
- **Learning or Research Session:** Focus on `## Summary`, `## Core Concepts`
  (with short code examples or mental models), `## Pitfalls`, and
  `## References`.

## Writing Style Checklist

- Plain, standard English with short sentences and active voice.
- Concrete details over vague summaries (include actual file paths, symbol
  names, SQL/CLI commands, error messages, and config keys).
- In Markdown tables, escape wikilink aliases as `[[Note Title\|Alias]]`.
- No chat transcripts, filler phrases, or AI authorship footers.
- Never leak agent-internal memory filenames (e.g. `[[feedback_*]]`) into
  Obsidian links.
