---
name: course-qa
description: Final gate for a generated course — validate the schema, test every checkpoint, diff lesson snippets against code, check links and rendering, and confirm every lesson ends functional.
---

# course-qa

The last gate before a course ships. Run every check; a course passes only with zero blockers.

## Static checks (run from the Forja repo)

```sh
node ../../scripts/checkpoint-status.mjs <slug>
node ../../scripts/verify-anatomy.mjs <slug>
node ../../scripts/verify-snippets.mjs <slug>
npm run validate:content
npm run check
```

Expected: every checkpoint tag exists with a green manifest row; every lesson passes the anatomy and snippet checks; content validates; lint, tests, and build are green.

## Runtime checks

1. Start the dev server (`npm run dev`) and capture screenshots (`npm run screenshots`).
2. Run the design detector on the catalog, the course, and at least three lessons:
   ```sh
   npx impeccable detect http://localhost:5173
   npx impeccable detect http://localhost:5173/courses/<slug>
   npx impeccable detect http://localhost:5173/courses/<slug>/lessons/<lesson>
   ```
   Zero anti-patterns required.
3. Visit the lesson routes and confirm: sidebar navigation, progress toggling, previous/next, diagram rendering, and dark mode.

## Review checklist

- [ ] `course.json` + every lesson frontmatter validate against the schema.
- [ ] Module slugs resolve; lesson order is unique and contiguous.
- [ ] Every checkpoint exists as a tag, compiles, and passes tests (manifest).
- [ ] Every lesson snippet appears verbatim in the checkpoint file.
- [ ] Every lesson follows the anatomy and ends functional.
- [ ] No body `h1`, no duplicated objectives, no `TODO`/placeholders.
- [ ] Every diagram renders; every image has alt text; devicon logo present.
- [ ] Internal links resolve; the site builds with the course included.
- [ ] No fabricated testimonials, benchmarks, screenshots, or claims.
- [ ] Detector clean on catalog, course, and lessons; dark mode checked.

## Report

Write `docs/courses/<slug>/qa.md`:

```md
# QA — <course title>

| Check | Result | Notes |
|---|---|---|
| Schema | pass | |
| Checkpoints | pass | 6/6 green |
| Snippets | pass | 14 blocks verified |
| Anatomy | pass | 6/6 lessons |
| Site build | pass | |
| Detector | pass | 0 findings |
| Dark mode | pass | |

## Blockers
None.

## Verdict
Pass — ready to publish.
```

## Completion criterion

Every checklist item is pass, the report lists no blockers, and Gate C is closed. Any failure returns to the responsible stage (blueprint → codebuilder → lesson-writer → visuals) and the full QA pass is re-run.
