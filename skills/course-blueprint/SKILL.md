---
name: course-blueprint
description: Turn an approved course interview into course.json, a module and lesson outline, a checkpoint plan, and a theme accent — the blueprint the human approves before generation.
---

# course-blueprint

Produce the plan the whole course will be held to.

## Outputs

- `course.json` conforming to `../../references/SCHEMA.md` (course + module metadata only — lesson metadata lives in each lesson's frontmatter).
- Module and lesson outline: for each lesson, title, one-line promise, module slug, order, the checkpoint it ends on, and estimated minutes (this becomes the lesson frontmatter plan).
- Checkpoint plan: the exact tag names and the test command each must pass.
- Theme accent for the course (derived from the language, e.g., Rust orange, Go cyan).

## Rules

- Outcomes are observable ("a working tree-walk interpreter that evaluates closures"), not vague ("understand parsing").
- Every module's last lesson ends on a green checkpoint.
- Order modules by dependency, not by chronology.
- **Approval gate:** present the blueprint and stop. No code until the human approves.

_Status: Phase 0 skeleton; full workflow authored in Phase 3._
