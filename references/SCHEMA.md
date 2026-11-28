# Course schema contract — v1

The single contract between **build-x** (producer) and **Forja** (consumer). Versioned; a course built for one version must render without site code changes.

Canonical machine-readable files: `forja/schema/course.schema.json` and `forja/schema/lesson.schema.json` (JSON Schema 2020-12) + `forja/src/lib/schema.ts` (Zod, runtime). This document explains the shape.

## Design rule: lessons are the source of truth

`course.json` holds course + module metadata **only**. Lesson metadata lives in each lesson's MDX **frontmatter**, which declares its `module` and `order`. This removes the drift risk of keeping a lesson list in two places — a critical failure mode for generated content.

## Course (`content/courses/<slug>/course.json`)

```jsonc
{
  "schemaVersion": 1,
  "slug": "interpreter-in-rust",
  "title": "Build an Interpreter in Rust",
  "tagline": "…",
  "description": "…",                       // optional, max 1000 chars
  "language": { "id": "rust", "label": "Rust", "icon": "/icons/rust.svg", "accent": "#DE6E2E" },
  "level": "intermediate",                  // beginner | intermediate | advanced
  "prerequisites": ["Ownership and borrowing", "Traits"],
  "outcomes": ["A working tree-walk interpreter for Lox"],
  "topics": ["parsing", "AST", "closures"],
  "project": { "repo": "projects/interpreter-in-rust", "checkpointPrefix": "ch-", "testCommand": "cargo test" },
  "theme": { "accent": "#DE6E2E" },
  "modules": [
    { "slug": "scanning", "title": "Scanning", "summary": "Turn source text into tokens." }
  ]
}
```

Notes:
- `project.repo` MUST be `projects/<slug>`; `checkpointPrefix` defaults to `ch-`.
- **Checkpoint prefixes must be unique across the whole repo.** Tags are repo-wide; use a short course code, e.g. `interp-ch-`. Lesson `checkpoint` values must start with the course prefix.
- Module order is array order. Module slugs must be unique.
- `theme.accent` is the only course-level color; everything else comes from site tokens.
- `hero` is optional: a local image under `/courses/<slug>/` used as the course banner and default social image.

## Lesson (`content/courses/<slug>/lessons/<order>-<slug>.mdx`)

```mdx
---
title: The Token Stream
module: scanning
order: 1
estMinutes: 25
checkpoint: ch-01-scanner
objectives:
  - Define the token types a Lox scanner must emit
---

# The Token Stream
…
```

- `module` MUST match a module slug in `course.json`.
- `order` is unique and contiguous across the whole course (1..N).
- `checkpoint` MUST exist as a git tag in `projects/<slug>` that compiles and passes tests.
- `objectives`: 1–6 observable statements, rendered automatically by the site — do not duplicate them in the body.
- The body MUST NOT repeat the lesson title as an `h1`; the page renders `frontmatter.title`.

## MDX component vocabulary

| Component | Purpose |
|---|---|
| `<Objectives/>` | Renders the lesson's objectives (from frontmatter) |
| `<Why>` | Design rationale before code |
| `<CodeBlock file="…" highlight="4-7" diff>` | Shiki block: line highlights, annotations, diffs |
| `<Diagram type="mermaid\|svg">` | Mermaid inline (`code=...`) or SVG asset (`src=...`); D2 is exported to SVG first |
| `<Callout type="hint\|gotcha\|definition\|worth-knowing">` | Hint / trap / definition / extra knowledge |
| `<Challenge>` | Predict-then-explain mini-challenge |
| `<Checkpoint/>` | Green checkpoint badge + link to the tag |
| `<Summary>` | What was learned + why the design works |

## Bundle invariants (validated by the content loader)

1. Every lesson's `module` resolves; every module has at least one lesson.
2. `order` values are unique and contiguous; no gaps.
3. Every referenced asset exists under the course's `assets/` or `public/`.
4. Every `checkpoint` matches the course's prefix and is tagged in the project repo.
5. Language icons are vendored locally under `public/icons/`.
6. Adding `content/courses/<slug>/` is the only step needed to publish a course.

## Versioning

Breaking changes bump `schemaVersion` and the JSON Schema `$id`. Additive optional fields do not. build-x and Forja must agree on the version before generation starts.
