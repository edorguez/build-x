---
name: course-interview
description: Interview the user to pin down a course request — language, project, level, prerequisites, audience, lesson count, final artifact, checkpoints — before any generation.
---

# course-interview

Resolve the design tree before anything is built. Ask until nothing important is assumed.

## Rules

- Ask in rounds of at most five questions, using the `question` tool when available.
- Offer 2–4 concrete options per question; put your recommendation first.
- Never propose "you decide" as an answer. If the human delegates, record `delegated: <choice + why>`.
- Prefer specifics over adjectives: "a tree-walk interpreter that evaluates closures" beats "learn interpreters".
- Stop asking when every field below has an explicit answer or a recorded delegation.

## Branches to resolve

### 1. Identity and scope
- Language and exact toolchain version (e.g., Rust 2024 / cargo 1.94).
- Project: what exactly are we building, and why this language?
- Working title and one-line promise.
- Level: beginner / intermediate / advanced — with a one-sentence justification.

### 2. Audience and prerequisites
- Who is the reader in one sentence (situation + goal)?
- The concrete skill checklist they must already have.
- Explicit non-goals: what this course will not teach.

### 3. Final artifact
- The definition of done: what runs, what it does, and a demo command.
- Platform constraints (OS, runtime, dependencies).
- Allowed third-party crates/packages; anything forbidden.

### 4. Shape
- Target lesson count (range) and minutes per lesson.
- Module sketch: 4–8 modules, dependency-ordered.
- Whether a large arc splits into a second course (e.g., tree-walk vs bytecode VM).
- Checkpoint cadence: every lesson or every N lessons.

### 5. Verification
- Test strategy per checkpoint (unit/integration/golden files).
- The exact test command.
- How the demo is proven (command + expected output).

### 6. Presentation
- Language accent color (suggest the official brand color).
- Topics tags for the catalog card.
- Required visuals: diagrams, hero image, language logo.

## Interview record

Write `docs/courses/<slug>/interview.md` using this template and show it to the human:

```md
# Course interview — <title>

- Status: unconfirmed | confirmed
- Language / toolchain:
- Project:
- Level (+ why):
- Audience:
- Prerequisites:
- Non-goals:
- Final artifact (definition of done):
- Demo command + expected output:
- Lesson count target / minutes per lesson:
- Modules sketch:
- Checkpoint cadence:
- Test command:
- Dependencies allowed / forbidden:
- Language accent / icon:
- Topics:
- Visuals required:
- Delegated decisions (choice + why):
```

## Completion criterion

Every field is filled (no `TBD`), the record says `Status: confirmed`, and the human has explicitly confirmed it. Gate A is then closed; the orchestrator may run `course-blueprint`.
