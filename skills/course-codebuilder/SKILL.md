---
name: course-codebuilder
description: Build and test the complete course project first — scaffold, implement chapter by chapter, run the build and tests at every checkpoint, and tag each one.
---

# course-codebuilder

Build the finished project **before** lessons exist.

## Workflow

1. Scaffold `projects/<slug>/` in the Forja repo with the language's standard tooling (cargo, go mod, etc.).
2. Implement the project checkpoint by checkpoint, in the order of the approved blueprint.
3. At each checkpoint: run the build **and** the test suite. Fix until green.
4. Commit and tag the checkpoint (`ch-01-…`, `ch-02-…`).
5. Record, per checkpoint, the exact test command and the public surface a lesson may reference.

## Hard rules

- A checkpoint that does not compile is not a checkpoint.
- Tests are required, not optional: each checkpoint has at least one test proving its capability.
- Never leave the project in a state a learner cannot reproduce with the documented commands.
- Do not write lesson prose; that is `lesson-writer`'s job.

## Completion criterion

Every checkpoint in the blueprint compiles, passes its tests, and is tagged.

_Status: Phase 0 skeleton; full workflow authored in Phase 3._
