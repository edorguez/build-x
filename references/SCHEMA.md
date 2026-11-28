# Course schema contract (v0.1 — Phase 1 finalizes)

The single contract between **build-x** (producer) and **Forja** (consumer). Versioned; a course built for one version must render without site code changes.

Canonical machine-readable file: `forja/schema/course.schema.json` (JSON Schema) + `forja/src/lib/content.ts` (Zod). This document explains the shape.

## Course (`content/courses/<slug>/course.json`)

```jsonc
{
  "schemaVersion": 1,
  "slug": "interpreter-in-rust",
  "title": "Build an Interpreter in Rust",
  "tagline": "…",
  "language": { "id": "rust", "label": "Rust", "icon": "/icons/rust.svg" },
  "level": "intermediate",
  "prerequisites": ["Ownership", "Enums & pattern matching", "Traits"],
  "outcomes": ["A working tree-walk interpreter for Lox"],
  "topics": ["parsing", "AST", "closures"],
  "project": { "repo": "projects/interpreter-in-rust", "checkpointPrefix": "ch-" },
  "theme": { "accent": "#DE6E2E" },
  "modules": [
    {
      "title": "Scanning",
      "lessons": [
        {
          "slug": "the-token-stream",
          "title": "The Token Stream",
          "order": 1,
          "estMinutes": 25,
          "checkpoint": "ch-01-scanner",
          "objectives": ["…"]
        }
      ]
    }
  ]
}
```

## Lesson (`content/courses/<slug>/lessons/<order>-<slug>.mdx`)

Frontmatter: `title, module, order, estMinutes, checkpoint, objectives[]`.

Body components: `<Objectives/> <Why/> <CodeBlock/> <Diagram/> <Callout type="hint|gotcha|definition|worth-knowing"/> <Challenge/> <Checkpoint/> <Summary/>`.

## Invariants

- Every lesson declares a checkpoint that exists, is tagged, compiles, and passes tests.
- `order` is unique and contiguous within a course; module order is explicit.
- `theme.accent` is the only course-level color; all other colors come from site tokens.
- Language icons are vendored locally under `public/icons/`.
