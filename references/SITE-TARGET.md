# Site target — where build-x output lands in Forja

All paths are relative to the Forja repo root.

```
content/courses/<course-slug>/
├── course.json                 schema-conformant metadata (see SCHEMA.md)
├── lessons/<order>-<slug>.mdx  one lesson per file, frontmatter + anatomy
└── assets/                     diagrams (.mmd/.d2/.svg), images, generated art

projects/<course-slug>/         complete finished project, buildable + tested
                                checkpoint tags: ch-01-…, ch-02-…

public/icons/<language>.svg     vendored devicons language logo
schema/course.schema.json       the versioned contract (shared with build-x)
```

## Integration rules

- Dropping a new `content/courses/<slug>/` folder in is the **only** step needed to publish a course; the site discovers it and validates it with Zod.
- Lesson **frontmatter** is exposed by a small Vite plugin (`vite-plugins/lesson-meta.ts`) as `virtual:lesson-meta`. This keeps navigation metadata tiny while each lesson **body** is dynamically imported as its own chunk. A dev server restart picks up new lesson files.
- Never edit site code to accommodate a single course. If the schema cannot express something, bump the schema version first.
- The project directory uses the language's own tooling and standard commands (`cargo test`, `go test ./...`); CI runs them for every checkpoint tag.
- Assets are referenced relatively from the lesson file; no absolute paths, no hotlinks.

## Verification commands (from the Forja repo)

```sh
npm run build                  # validates content + renders the site
git tag --list 'ch-*'          # checkpoints that must be green in CI
```
