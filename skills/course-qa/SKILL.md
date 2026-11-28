---
name: course-qa
description: Final gate for a generated course — validate the schema, test every checkpoint, diff lesson snippets against code, check links and rendering, and confirm every lesson ends functional.
---

# course-qa

The last gate before a course ships.

## Checklist (all mandatory)

- [ ] `course.json` and every lesson frontmatter validate against the schema.
- [ ] Every checkpoint builds, passes tests, and is tagged.
- [ ] Every lesson snippet matches the code at its checkpoint (diff, not eyeball).
- [ ] Every lesson follows the anatomy and ends functional.
- [ ] Every diagram renders; every image has alt text; devicon logo present.
- [ ] Every internal link resolves; the site builds with the course included.
- [ ] No dead references to unfinished or future chapters.

## Output

A QA report listing each check, its result, and any blockers. **Zero blockers required to pass.**

_Status: Phase 0 skeleton; full workflow authored in Phase 3._
