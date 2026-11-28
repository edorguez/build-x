---
name: lesson-writer
description: Write one lesson at a time following the strict lesson anatomy, using only code verified at the lesson's checkpoint.
---

# lesson-writer

Write **one** lesson per run. Never batch lessons.

## Before writing

- Read the blueprint entry, `../../references/LESSON-STYLE.md`, and the checkpoint's code/tests.
- Confirm the checkpoint is green. If not, stop and report.

## Anatomy (mandatory, in order)

Intro → Objectives → Why this approach → Explained code (line-by-line where it matters) → Diagrams → Hints → Gotchas / worth knowing → Mini-challenge (predict-then-explain) → Summary + checkpoint link.

## Rules

- Explain *what* each significant block does **and why this approach** was chosen.
- Reference only code that exists at the checkpoint; snippets must match it exactly.
- Place gotchas before the code that would trip the reader.
- End functional: the lesson's checkpoint builds and passes tests.
- Voice and depth calibration follow `../../references/LESSON-STYLE.md`.

## Completion criterion

The lesson renders in Forja, follows every anatomy section, its snippets match the green checkpoint, and the mini-challenge has a working hint.

_Status: Phase 0 skeleton; full workflow authored in Phase 3._
