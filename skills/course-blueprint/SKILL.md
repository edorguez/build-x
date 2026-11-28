---
name: course-blueprint
description: Turn an approved course interview into course.json, a module and lesson outline, a checkpoint plan, and a theme accent — the blueprint the human approves before generation.
---

# course-blueprint

Produce the plan every later stage is held to.

## Inputs

- `docs/courses/<slug>/interview.md` with `Status: confirmed`.
- `../../references/SCHEMA.md` and the Forja schema files.

If the interview is not confirmed, stop and return to `course-interview`.

## Steps

1. **Choose the slug and checkpoint prefix.** Slug: lowercase kebab-case. Prefix: a short course code plus `ch-`, unique across the repo (e.g., `interp-ch-`). Tags are repo-wide; collisions are forbidden.
2. **Order the modules by dependency**, not chronology. Each module has one outcome.
3. **Write the lesson plan.** One new concept per lesson; every lesson ends at a checkpoint. Use this table in `docs/courses/<slug>/blueprint.md`:

   | # | Lesson | Module | Concept | Checkpoint | Min | Test | Visual |
   |---|---|---|---|---|---|---|---|
   | 1 | The token stream | scanning | characters → tokens | interp-ch-01-scanner | 25 | cargo test | Mermaid pipeline |

4. **Fix the checkpoint plan.** Tag names, exact test command, and the public surface each lesson may reference (files, types, functions).
5. **Write `course.json`** with course + module metadata only (lesson metadata lives in frontmatter). Include language icon/accent, topics, prerequisites, observable outcomes.
6. **Plan the course bookends.** Add `content/courses/<slug>/intro.mdx` (what the reader is building, why it matters, how the course works) and `content/courses/<slug>/conclusion.mdx` (recap, interesting design decisions, and a required **Next steps** section with concrete extensions and follow-up projects).
7. **Plan the visuals.** Which lessons need diagrams, which need images, and the language logo.
8. **Validate.** Run `npm run validate:content` in the Forja repo; the course will fail until lessons exist — that is expected at this stage. Validate `course.json` shape with the schema tests instead (`npm run test -- src/lib/schema.test.ts` if available) and check the JSON against `schema/course.schema.json`.

## Constraints

- Outcomes are observable, not internal states: "parses a recursive-descent grammar", not "understands parsing".
- Every module ends on a green checkpoint; the last lesson of the course proves the final artifact.
- Estimate 15–60 minutes per lesson; if a lesson exceeds that, split it.
- Do not include lessons that only set up tooling without a runnable result.

## Approval gate

Present: title, level, lesson count, estimated hours, module list, checkpoint list, and the visual plan. **Stop and wait for explicit approval.** Gate B closes only on approval; then `course-codebuilder` may run.

## Completion criterion

`course.json` is written, the blueprint table is complete, every checkpoint has a unique tag and test command, and the human approves.
