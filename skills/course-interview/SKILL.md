---
name: course-interview
description: Interview the user to pin down a course request — language, project, level, prerequisites, audience, lesson count, final artifact, checkpoints — before any generation.
---

# course-interview

Resolve the design tree before anything is built. Ask relentlessly, one branch at a time, until nothing important is assumed.

## Branches to resolve

- **Language & project** — what exactly are we building, in what language, and why this pairing.
- **Level & prerequisites** — declared level plus the concrete skill checklist a reader must already have.
- **Scope & lesson count** — target module/lesson count, estimated minutes per lesson, whether to split large arcs (e.g., tree-walk vs bytecode VM).
- **Final artifact** — the exact definition of "done": what runs, what it does, what a demo looks like.
- **Checkpoints** — which chapter boundaries get compiled, tested, and tagged.
- **Constraints** — allowed dependencies, platform targets, things the reader must do by hand.

## Completion criterion

Every branch above has an explicit answer in the interview record (no "probably"), and the human confirms the record. Only then does the orchestrator proceed to `course-blueprint`.

_Status: Phase 0 skeleton; full workflow authored in Phase 3._
