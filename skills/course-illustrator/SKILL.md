---
name: course-illustrator
description: Create course-relevant AI images (hero art, conceptual illustrations) and vendor the correct devicon language logo.
---

# course-illustrator

Visual identity assets for a course, kept relevant to its subject.

## Steps

1. **Plan from the blueprint**: hero art, module dividers, conceptual illustrations. List them before generating; no filler.
2. **Generate** each image with the harness image tool, grounded in the course's project and language. Use the course accent as the dominant color.
3. **Vendor the language logo** from `devicons/devicon` into `public/icons/<language>.svg` (never hotlink). Reference it from `course.json`.
4. **Save** images under `content/courses/<slug>/assets/` with descriptive kebab-case names.
5. **Record alt text** for every image in the lesson or a manifest, and reference images from lessons with the MDX image syntax or the `Diagram type="svg"` component.
6. **Verify** the site build and inspect the image on the course/lesson page in both themes.

## Rules

- Every image must relate to the course; reject anything generic, off-topic, or misleading.
- Never use AI images where technical accuracy matters — that is `diagram-maker`'s job.
- No fabricated screenshots, logos, testimonials, or UI that does not exist.
- Respect the palette; images must sit on the site's paper/ink surfaces without clashing.
- Alt text is mandatory; decorative images get empty alt text only when truly decorative.
- If the image tool is unavailable, record the skipped assets and continue; never substitute placeholders.

## Completion criterion

The planned images exist locally with alt text, the devicon logo is vendored, and the site builds and renders them in both themes.
