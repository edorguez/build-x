---
name: lesson-writer
description: Write one lesson at a time following the strict lesson anatomy, using only code verified at the lesson's checkpoint.
---

# lesson-writer

Write **one** lesson per run. Never batch lessons.

## Preflight

- Read the blueprint row for this lesson and `docs/courses/<slug>/checkpoints.md`.
- Confirm the checkpoint tag exists and its manifest row is green. If the working tree is not at that tag, read the code with `git show <tag>:<path>`; do not invent APIs from the current tree.
- Read `../../references/LESSON-STYLE.md` and `../../references/LESSON-TEMPLATE.mdx`.

Stop and report if the checkpoint is missing or failing.

## Steps

1. **Write the frontmatter**: `title, module, order, estMinutes, checkpoint, objectives`. `order` is the blueprint order; `module` is a declared module slug; 1–6 observable objectives.
2. **Write the body** in the mandatory anatomy: intro → why → explained code → diagram (if planned) → hints → gotchas → mini-challenge → summary. The page renders the title, objectives, and checkpoint badge — **do not repeat them in the body**.
3. **Use verified code only.** Copy snippets from the checkpoint files, keep them exact, and label them with `title="src/file.rs"`. Use `{n-m}` line highlights only on the lines the prose discusses.
4. **Explain what and why.** Each significant block gets a sentence on what it does and a sentence on why this approach; annotate individual lines only where they carry meaning.
5. **Place gotchas before the trap.** A language gotcha belongs immediately before the code that would trip the reader.
6. **Write the mini-challenge as predict-then-explain**: change something, ask the reader to predict the result, then run it. Add a collapsible hint.
7. **Close with a summary** of what was learned, why the design works, and the green checkpoint. Tease the next lesson without teaching it.
8. **Verify** (all must pass):
   - `node ../../scripts/verify-anatomy.mjs <slug>`
   - `node ../../scripts/verify-snippets.mjs <slug>`
   - `npm run validate:content` and `npm run build`
   - render the lesson route and confirm the diagram/callouts appear.

## Rules

- One new major concept per lesson; split instead of cramming.
- No body `h1`; no duplicated objectives; no `TODO`, placeholders, or "we'll implement this later".
- No reference to a checkpoint or API that does not exist yet.
- Code snippets must match the checkpoint exactly; if the code needs a change, fix the project, re-tag the checkpoint, then rewrite the lesson.
- Diagrams and images are produced by `diagram-maker` and `course-illustrator`, not improvised here.

## Completion criterion

The lesson renders in Forja, follows every anatomy section, its snippets match the green checkpoint, `verify-anatomy` and `verify-snippets` pass, and the site build is green.
