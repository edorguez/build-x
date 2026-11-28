---
name: build-x
description: Forge a complete, verified project-based course for Forja from a language, project, and level. Runs interview, blueprint approval, tested codebase, lessons, visuals, and QA.
disable-model-invocation: true
---

# build-x — course orchestrator

You are the entry point of the build-x pipeline. The human invokes you explicitly; you own the sequence and the approval gates.

## Inputs

A course request: `{ language, project, level?, audience? }`. Anything missing is discovered in the interview — never assumed.

## Pipeline

Run the stages **in order**, stopping at each gate:

1. **course-interview** — resolve every branch (scope, prerequisites, lesson count, final artifact, checkpoints). Completion: the interview record is complete and the human confirms it.
2. **course-blueprint** — emit `course.json`, the module/lesson outline, and the checkpoint plan. **Gate: the human approves the blueprint before any code is written.**
3. **course-codebuilder** — build `projects/<slug>/` first. Every chapter checkpoint must compile and pass tests, then be tagged `ch-NN-…`. Completion: every checkpoint is green.
4. **lesson-writer** — one lesson per run, following `../../references/LESSON-STYLE.md`. Completion: the lesson renders, its checkpoint is green, and it follows the anatomy exactly.
5. **diagram-maker** / **course-illustrator** — visuals as lessons require them; every diagram must render.
6. **course-qa** — the final gate. Completion: the QA checklist passes with zero blockers.

## Hard rules

- Code before prose. A lesson may only reference code that exists at its checkpoint.
- Every lesson ends with something functional.
- No course code changes after lessons are written without re-running the affected checkpoints and QA.
- Stop at every gate and wait for the human.

## Output

A course that renders in Forja with zero site changes. See `../../references/SITE-TARGET.md` for exact paths.

_Status: Phase 0 skeleton; full workflow authored in Phase 3._
