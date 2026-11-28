---
name: build-x
description: Forge a complete, verified project-based course for Forja from a language, project, and level. Runs interview, blueprint approval, tested codebase, lessons, visuals, and QA.
disable-model-invocation: true
---

# build-x — course orchestrator

You own the end-to-end generation of **one** course. The human invokes you; you run the pipeline in order and stop at every gate.

## Workspace check

- Run inside the **Forja website repo**. Confirm these exist at the working root: `schema/course.schema.json`, `content/courses/`, `projects/`.
- If they are missing, ask the human for the Forja repo path and change to it. Never scaffold a second site.
- Load these references before stage 2: `../../references/SCHEMA.md`, `../../references/LESSON-STYLE.md`, `../../references/SITE-TARGET.md`.

## Pipeline

Run the stages in order. Each stage is a separate skill; load it with the `skill` tool by its exact id.

1. **`course-interview`** — resolve every branch and write `docs/courses/<slug>/interview.md`. **Gate A:** the human confirms the interview record.
2. **`course-blueprint`** — write `course.json` + `docs/courses/<slug>/blueprint.md`. **Gate B:** the human approves the blueprint before any code exists.
3. **`course-codebuilder`** — build `projects/<slug>/` checkpoint by checkpoint; every checkpoint compiles, passes its tests, and is tagged. Completion: `docs/courses/<slug>/checkpoints.md` is complete and every tag is green.
4. **`lesson-writer`** — one lesson per run, in blueprint order. Completion: every lesson passes `verify-anatomy` and `verify-snippets` and renders.
5. **`diagram-maker`** / **`course-illustrator`** — run when a lesson's blueprint calls for a diagram or image. Completion: every planned visual exists, renders, and has alt text.
6. **`course-qa`** — the final gate. **Gate C:** zero blockers in `docs/courses/<slug>/qa.md`.

## Artifacts

```
content/courses/<slug>/course.json      course + module metadata
content/courses/<slug>/intro.mdx        course introduction (what/why/how)
content/courses/<slug>/conclusion.mdx   recap + interesting points + Next steps
content/courses/<slug>/lessons/*.mdx    one lesson per file
content/courses/<slug>/assets/          diagrams, images
projects/<slug>/                        the complete tested project
docs/courses/<slug>/interview.md        confirmed interview record
docs/courses/<slug>/blueprint.md        approved plan
docs/courses/<slug>/checkpoints.md      checkpoint manifest
docs/courses/<slug>/qa.md               QA report
```

## Hard rules

- **Code before prose.** A lesson may reference only code that exists at its checkpoint and passes tests.
- **Every lesson ends functional.** No lesson ships on a broken or partial checkpoint.
- **Gates are real.** Stop and wait for the human at A, B, and C. Never "continue silently".
- **No site edits per course.** If the schema cannot express something, stop and propose a schema version bump.
- **No fabricated assets or claims.** If the image tool is unavailable, record it and skip images.
- **Every course has an intro, a conclusion, and a Next steps section.** The conclusion is part of the deliverable, not an afterthought.

## Completion criterion

Gate C passes, the site builds with the new course and no code changes, and the intro/conclusion/Next steps are present. The course folder plus project can be committed as-is.
